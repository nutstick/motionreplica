import { serveStdio } from '@modelcontextprotocol/server/stdio';
import { createMotionBlueprintServer } from './blueprint-server';

void serveStdio(createMotionBlueprintServer, {
  onerror: (error) => console.error('MotionReplica MCP error:', error),
});
console.error('MotionReplica MCP running on stdio');
