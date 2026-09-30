import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createMotionBlueprintServer } from './blueprint-server';

void serveStdio(createMotionBlueprintServer, {
  onerror: (error) => console.error('Motion Blueprint MCP error:', error),
});
console.error('Motion Blueprint MCP running on stdio');
