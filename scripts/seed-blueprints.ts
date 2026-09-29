import { seedBlueprintDatabase } from '../lib/db.ts';

const result = seedBlueprintDatabase();
console.log(
  `Seeded ${result.blueprints} blueprints and ${result.codeExamples} code examples into ${result.path}`,
);
