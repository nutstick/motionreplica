import { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { blueprints, codeTargets, searchBlueprints } from '../lib/blueprints';

function getBlueprint(query: string):
  | ((typeof blueprints)[number] & { reference?: { author: string; url: string } })
  | undefined {
  const normalized = query.toLowerCase().trim();
  return blueprints.find(
    (blueprint) =>
      blueprint.slug === normalized || blueprint.title.toLowerCase() === normalized,
  );
}

const asToolResult = (value: Record<string, unknown>) => ({
  content: [{ type: 'text' as const, text: JSON.stringify(value, null, 2) }],
  structuredContent: value,
});

export function createMotionBlueprintServer() {
  const server = new McpServer(
    { name: 'motion-blueprint', version: '0.1.0' },
    {
      instructions:
        'Search before retrieving. Use get_motion_blueprint for motion reasoning and get_motion_code only for the implementation target needed. The returned prompt and breakdown replace video analysis for covered interactions.',
    },
  );

  server.registerTool(
    'search_motion_blueprints',
    {
      title: 'Search Motion Blueprints',
      description:
        'Find reusable interface-motion blueprints by name, category, tag, or intent. Returns compact summaries without code.',
      inputSchema: z.object({
        query: z
          .string()
          .default('')
          .describe(
            'Free-text search such as toggle, navigation, feedback, or loader.',
          ),
        category: z
          .string()
          .default('all')
          .describe(
            'Category or tag filter. Use all to search every blueprint.',
          ),
        limit: z.number().int().min(1).max(100).default(20),
      }),
      outputSchema: z.object({
        count: z.number(),
        blueprints: z.array(
          z.object({
            slug: z.string(),
            title: z.string(),
            category: z.string(),
            timing: z.string(),
            description: z.string(),
          }),
        ),
      }),
      annotations: { readOnlyHint: true, idempotentHint: true },
    },
    async ({ query, category, limit }) => {
      const results = searchBlueprints(query, category.toLowerCase().trim())
        .sort((a, b) => a.title.localeCompare(b.title))
        .slice(0, limit)
        .map(({ slug, title, category: itemCategory, timing, description }) => ({
          slug,
          title,
          category: itemCategory,
          timing,
          description,
        }));
      return asToolResult({ count: results.length, blueprints: results });
    },
  );

  server.registerTool(
    'get_motion_blueprint',
    {
      title: 'Get Motion Blueprint',
      description:
        'Retrieve the full motion-design breakdown, agent prompt, accessibility guidance, token estimate, and available implementation targets for one blueprint.',
      inputSchema: z.object({
        blueprint: z.string().describe('Blueprint slug or exact title.'),
      }),
      outputSchema: z.object({
        slug: z.string(),
        title: z.string(),
        category: z.string(),
        description: z.string(),
        trigger: z.string(),
        timing: z.string(),
        easing: z.string(),
        frames: z.string(),
        breakdown: z.record(z.string(), z.unknown()),
        prompt: z.string(),
        tokenEstimate: z.record(z.string(), z.unknown()),
        codeTargets: z.array(z.string()),
        implementationKind: z.literal('specific'),
        reference: z.object({ author: z.string(), url: z.string() }).optional(),
      }),
      annotations: { readOnlyHint: true, idempotentHint: true },
    },
    async ({ blueprint: query }) => {
      const blueprint = getBlueprint(query);
      if (!blueprint)
        return {
          content: [
            {
              type: 'text' as const,
              text: `No Motion Blueprint found for “${query}”. Call search_motion_blueprints first.`,
            },
          ],
          isError: true,
        };
      return asToolResult({
        slug: blueprint.slug,
        ...(blueprint.reference ? { reference: blueprint.reference } : {}),
        title: blueprint.title,
        category: blueprint.category,
        description: blueprint.description,
        trigger: blueprint.trigger,
        timing: blueprint.timing,
        easing: blueprint.easing,
        frames: blueprint.frames,
        breakdown: blueprint.breakdown,
        prompt: blueprint.prompt,
        tokenEstimate: blueprint.tokenEstimate,
        codeTargets,
        implementationKind: blueprint.implementationKind,
      });
    },
  );

  server.registerTool(
    'get_motion_code',
    {
      title: 'Get Motion Blueprint Code',
      description:
        'Retrieve code with explicit implementation coverage for one blueprint and one target: HTML/CSS, SCSS, shadcn, React Motion, or React Native Reanimated.',
      inputSchema: z.object({
        blueprint: z.string().describe('Blueprint slug or exact title.'),
        target: z.enum(codeTargets).describe('Implementation target.'),
      }),
      outputSchema: z.object({
        slug: z.string(),
        title: z.string(),
        target: z.enum(codeTargets),
        code: z.string(),
        implementationKind: z.literal('specific'),
        usageNote: z.string(),
        motionContext: z.object({
          trigger: z.string(),
          timing: z.string(),
          easing: z.string(),
          reducedMotion: z.string(),
        }),
      }),
      annotations: { readOnlyHint: true, idempotentHint: true },
    },
    async ({ blueprint: query, target }) => {
      const blueprint = getBlueprint(query);
      if (!blueprint)
        return {
          content: [
            {
              type: 'text' as const,
              text: `No Motion Blueprint found for “${query}”. Call search_motion_blueprints first.`,
            },
          ],
          isError: true,
        };
      return asToolResult({
        slug: blueprint.slug,
        title: blueprint.title,
        target,
        code: blueprint.code[target],
        implementationKind: blueprint.implementationKind,
        usageNote:
          'Pattern-specific example. Adapt the styling and connect it to application state.',
        motionContext: {
          trigger: blueprint.trigger,
          timing: blueprint.timing,
          easing: blueprint.easing,
          reducedMotion: blueprint.breakdown.reducedMotion,
        },
      });
    },
  );

  server.registerTool(
    'motion_blueprint_status',
    {
      title: 'Motion Blueprint Status',
      description:
        'Report how many blueprints and code examples are available in the shared website catalogue.',
      inputSchema: z.object({}),
      outputSchema: z.object({
        blueprints: z.number(),
        codeExamples: z.number(),
      }),
      annotations: { readOnlyHint: true, idempotentHint: true },
    },
    async () => {
      return asToolResult({
        blueprints: blueprints.length,
        codeExamples: blueprints.length * codeTargets.length,
      });
    },
  );

  return server;
}
