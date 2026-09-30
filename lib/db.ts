import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { Database } from 'bun:sqlite';
import {
  blueprints,
  blueprintBySlug,
  codeTargets,
  implementationKindFor,
  type CodeTarget,
  type MotionBlueprint,
} from './blueprints.ts';

const dataDirectory = path.join(process.cwd(), 'data');
const databasePath =
  process.env.MOTION_BLUEPRINT_DB ??
  path.join(dataDirectory, 'motion-blueprint.sqlite');

mkdirSync(path.dirname(databasePath), { recursive: true });

const db = new Database(databasePath, { create: true, strict: true });
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS blueprints (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    tags TEXT NOT NULL,
    timing TEXT NOT NULL,
    preview TEXT NOT NULL,
    from_state TEXT NOT NULL,
    to_state TEXT NOT NULL,
    trigger_text TEXT NOT NULL,
    frames TEXT NOT NULL,
    easing TEXT NOT NULL,
    description TEXT NOT NULL,
    breakdown_json TEXT NOT NULL,
    prompt TEXT NOT NULL,
    token_estimate_json TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS blueprint_code (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    blueprint_id INTEGER NOT NULL REFERENCES blueprints(id) ON DELETE CASCADE,
    target TEXT NOT NULL,
    source TEXT NOT NULL,
    UNIQUE(blueprint_id, target)
  );

  CREATE INDEX IF NOT EXISTS idx_blueprints_category ON blueprints(category);
  CREATE INDEX IF NOT EXISTS idx_blueprint_code_target ON blueprint_code(target);
`);

type BlueprintRow = {
  id: number;
  slug: string;
  title: string;
  category: string;
  tags: string;
  timing: string;
  preview: string;
  from_state: string;
  to_state: string;
  trigger_text: string;
  frames: string;
  easing: string;
  description: string;
  breakdown_json: string;
  prompt: string;
  token_estimate_json: string;
};

type CodeRow = { target: CodeTarget; source: string };

function hydrate(row: BlueprintRow): MotionBlueprint {
  const codeRows = db
    .prepare(
      'SELECT target, source FROM blueprint_code WHERE blueprint_id = ? ORDER BY target',
    )
    .all(row.id) as CodeRow[];
  const code = Object.fromEntries(
    codeRows.map((item) => [item.target, item.source]),
  ) as Record<CodeTarget, string>;
  return {
    slug: row.slug,
    ...(blueprintBySlug.get(row.slug)?.reference ? { reference: blueprintBySlug.get(row.slug)!.reference } : {}),
    motion: blueprintBySlug.get(row.slug)!.motion,
    implementationKind: implementationKindFor(row.title),
    title: row.title,
    category: row.category,
    tags: row.tags,
    timing: row.timing,
    preview: row.preview,
    from: row.from_state,
    to: row.to_state,
    trigger: row.trigger_text,
    frames: row.frames,
    easing: row.easing,
    description: row.description,
    breakdown: JSON.parse(row.breakdown_json),
    prompt: row.prompt,
    tokenEstimate: JSON.parse(row.token_estimate_json),
    code,
  };
}

export function seedBlueprintDatabase() {
  const upsertBlueprint = db.prepare(`
    INSERT INTO blueprints (slug, title, category, tags, timing, preview, from_state, to_state, trigger_text, frames, easing, description, breakdown_json, prompt, token_estimate_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO UPDATE SET
      title = excluded.title,
      category = excluded.category,
      tags = excluded.tags,
      timing = excluded.timing,
      preview = excluded.preview,
      from_state = excluded.from_state,
      to_state = excluded.to_state,
      trigger_text = excluded.trigger_text,
      frames = excluded.frames,
      easing = excluded.easing,
      description = excluded.description,
      breakdown_json = excluded.breakdown_json,
      prompt = excluded.prompt,
      token_estimate_json = excluded.token_estimate_json,
      updated_at = CURRENT_TIMESTAMP
  `);
  const findId = db.prepare('SELECT id FROM blueprints WHERE slug = ?');
  const upsertCode = db.prepare(`
    INSERT INTO blueprint_code (blueprint_id, target, source)
    VALUES (?, ?, ?)
    ON CONFLICT(blueprint_id, target) DO UPDATE SET source = excluded.source
  `);
  const removeStaleCode = db.prepare(
    `DELETE FROM blueprint_code WHERE blueprint_id = ? AND target NOT IN (${codeTargets.map(() => '?').join(', ')})`,
  );
  const removeStaleBlueprints = db.prepare(
    `DELETE FROM blueprints WHERE slug NOT IN (${blueprints.map(() => '?').join(', ')})`,
  );

  db.exec('BEGIN IMMEDIATE;');
  try {
    // Source data is authoritative. Cascading deletes remove obsolete code as well.
    removeStaleBlueprints.run(...blueprints.map((blueprint) => blueprint.slug));
    for (const blueprint of blueprints) {
      upsertBlueprint.run(
        blueprint.slug,
        blueprint.title,
        blueprint.category,
        blueprint.tags,
        blueprint.timing,
        blueprint.preview,
        blueprint.from,
        blueprint.to,
        blueprint.trigger,
        blueprint.frames,
        blueprint.easing,
        blueprint.description,
        JSON.stringify(blueprint.breakdown),
        blueprint.prompt,
        JSON.stringify(blueprint.tokenEstimate),
      );
      const { id } = findId.get(blueprint.slug) as { id: number };
      for (const target of codeTargets)
        upsertCode.run(id, target, blueprint.code[target]);
      removeStaleCode.run(id, ...codeTargets);
    }
    db.exec('COMMIT;');
  } catch (error) {
    db.exec('ROLLBACK;');
    throw error;
  }
  return {
    path: databasePath,
    blueprints: blueprints.length,
    codeExamples: blueprints.length * codeTargets.length,
  };
}

export function getBlueprints() {
  return (
    db.prepare('SELECT * FROM blueprints ORDER BY id').all() as BlueprintRow[]
  ).map(hydrate);
}

export function getBlueprint(slugOrTitle: string) {
  const normalized = slugOrTitle.toLowerCase().trim();
  const row = db
    .prepare(
      'SELECT * FROM blueprints WHERE slug = ? OR lower(title) = ? LIMIT 1',
    )
    .get(normalized, normalized) as BlueprintRow | undefined;
  return row ? hydrate(row) : undefined;
}

export function searchBlueprintDatabase(
  query = '',
  category = 'all',
  limit = 50,
) {
  const normalizedQuery = `%${query.toLowerCase().trim()}%`;
  const normalizedCategory = category.toLowerCase().trim();
  const rows = db
    .prepare(
      `
    SELECT * FROM blueprints
    WHERE (? = 'all' OR lower(category) = ? OR lower(tags) LIKE '%' || ? || '%')
      AND (? = '%%' OR lower(title || ' ' || category || ' ' || tags || ' ' || description) LIKE ?)
    ORDER BY title
    LIMIT ?
  `,
    )
    .all(
      normalizedCategory,
      normalizedCategory,
      normalizedCategory,
      normalizedQuery,
      normalizedQuery,
      Math.min(Math.max(limit, 1), 100),
    ) as BlueprintRow[];
  return rows.map(hydrate);
}

export function getDatabaseStats() {
  const { count: blueprintCount } = db
    .prepare('SELECT count(*) AS count FROM blueprints')
    .get() as { count: number };
  const { count: codeCount } = db
    .prepare('SELECT count(*) AS count FROM blueprint_code')
    .get() as { count: number };
  return {
    path: databasePath,
    blueprints: blueprintCount,
    codeExamples: codeCount,
  };
}
