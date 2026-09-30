import assert from 'node:assert/strict';
import { Client, StreamableHTTPClientTransport, type FetchLike } from '@modelcontextprotocol/client';
import { POST, GET, DELETE } from '../app/mcp/route';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { blueprints, codeTargets, searchBlueprints } from '../lib/blueprints';

const remoteUrl = process.env.MOTION_BLUEPRINT_MCP_URL;
const useHttp = process.argv.includes('--http') || Boolean(remoteUrl);
const endpoint = new URL(remoteUrl ?? 'http://127.0.0.1/mcp');
const routeFetch: FetchLike = async (input, init) => {
  const request = new Request(input, init);
  if (request.method === 'POST') return POST(request);
  if (request.method === 'DELETE') return DELETE();
  return GET();
};
const httpFetch = remoteUrl ? fetch : routeFetch;
const transport = useHttp
  ? new StreamableHTTPClientTransport(endpoint, { fetch: httpFetch })
  : new StdioClientTransport({
      command: process.execPath,
      args: ['mcp/server.ts'],
      cwd: process.cwd(),
      stderr: 'pipe',
    });
const client = new Client({ name: 'motion-blueprint-test', version: '0.1.0' });

async function call(name: string, args: Record<string, unknown> = {}) {
  const result = await client.callTool({ name, arguments: args });
  assert.equal(result.isError, undefined, `${name} returned an error`);
  assert.ok(result.structuredContent, `${name} omitted structured content`);
  return result.structuredContent as Record<string, unknown>;
}

try {
  if (useHttp && !remoteUrl) {
    assert.equal((await httpFetch(endpoint)).status, 405);
    assert.equal((await httpFetch(endpoint, { method: 'DELETE' })).status, 405);
    assert.equal((await httpFetch(endpoint, {
      method: 'POST', headers: { Origin: 'https://untrusted.example' },
    })).status, 403);
  }
  await client.connect(transport);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((tool) => tool.name).sort(), [
    'get_motion_blueprint',
    'get_motion_code',
    'motion_blueprint_status',
    'search_motion_blueprints',
  ]);
  assert.deepEqual(await call('motion_blueprint_status'), {
    blueprints: blueprints.length,
    codeExamples: blueprints.length * codeTargets.length,
  });

  for (const blueprint of blueprints) {
    const record = await call('get_motion_blueprint', {
      blueprint: blueprint.slug,
    });
    assert.equal(record.title, blueprint.title);
    assert.deepEqual(
      record.breakdown,
      blueprint.breakdown,
      `${blueprint.slug}: stale breakdown`,
    );
    assert.equal(record.prompt, blueprint.prompt);
    assert.equal(record.implementationKind, blueprint.implementationKind);
    for (const target of codeTargets) {
      const result = await call('get_motion_code', {
        blueprint: blueprint.slug,
        target,
      });
      assert.equal(
        result.code,
        blueprint.code[target],
        `${blueprint.slug}/${target}: stale code`,
      );
      assert.equal(result.implementationKind, blueprint.implementationKind);
      assert.ok(result.usageNote);
    }
  }

  for (const category of [
    'all',
    'interaction',
    'navigation',
    'loading',
    'layout',
    'text',
  ]) {
    const result = await call('search_motion_blueprints', {
      category,
      limit: 100,
    });
    const expected = searchBlueprints('', category)
      .map((item) => item.slug)
      .sort();
    const records = result.blueprints as { slug: string }[];
    assert.deepEqual(records.map((item) => item.slug).sort(), expected);
    assert.equal(result.count, expected.length);
  }
  const search = await call('search_motion_blueprints', {
    query: '  TOGGLE  ',
    limit: 1,
  });
  assert.equal(search.count, 1);
  const missing = await client.callTool({
    name: 'get_motion_blueprint',
    arguments: { blueprint: 'not-a-blueprint' },
  });
  assert.equal(missing.isError, true);
  console.log(
    `MCP (${useHttp ? 'HTTP' : 'stdio'}) verified: ${blueprints.length} records, ${blueprints.length * codeTargets.length} code examples, category search, limits, and missing records.`,
  );
} finally {
  await client.close();
}
