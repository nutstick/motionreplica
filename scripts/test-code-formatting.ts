import assert from 'node:assert/strict';
import { blueprints, codeTargets } from '../lib/blueprints';
import { formatBlueprintCode, formatBlueprintSource } from '../lib/format-blueprint-code';

for (const blueprint of blueprints) {
  const original = { ...blueprint.code };
  const formatted = await formatBlueprintCode(blueprint.code);
  assert.deepEqual(blueprint.code, original, 'Formatting must not mutate preview source');
  for (const target of codeTargets) {
    const source = formatted[target];
    assert.ok(source.length > 0, `${blueprint.slug}/${target} is empty`);
    assert.equal(await formatBlueprintSource(source, target), source, 'Formatting must be stable');
  }
}

const html = await formatBlueprintSource('<style>.a{color:red;background:blue}</style><script>const x={a:1,b:2};</script>', 'html-css');
assert.ok(html.includes('\n  .a {\n    color: red;'), 'Embedded CSS must be formatted');
assert.ok(html.includes('\n  const x = { a: 1, b: 2 };'), 'Embedded JS must be formatted');

const tsx = await formatBlueprintSource('export const Demo=()=>{return <div>{[1,2].map(x=><span key={x}>{x}</span>)}</div>}', 'react-motion');
assert.ok(tsx.includes('\n    <div>'), 'JSX must be indented');

const invalid = 'const broken = {';
assert.equal(await formatBlueprintSource(invalid, 'react-motion'), invalid, 'Invalid source must remain available');
assert.equal(await formatBlueprintSource('', 'scss'), '');

console.log(`Code formatting passed for ${blueprints.length * codeTargets.length} snippets, embedded languages, JSX, and invalid-source fallback.`);
