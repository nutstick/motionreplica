import { createMcpHandler, originValidationResponse } from '@modelcontextprotocol/server';
import { createMotionBlueprintServer } from '../../mcp/blueprint-server';

const handler = createMcpHandler(createMotionBlueprintServer);

export async function POST(request: Request) {
  const rejected = originValidationResponse(request, [new URL(request.url).hostname]);
  if (rejected) return rejected;
  const response = await handler.fetch(request);
  response.headers.set('Cache-Control', 'no-store');
  return response;
}

// Stateless MCP uses POST; there are no sessions or background event streams.
export function GET() {
  return new Response('Method not allowed.', { status: 405, headers: { Allow: 'POST' } });
}

export const DELETE = GET;
