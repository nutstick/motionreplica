import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { blueprints } from '../lib/blueprints';
import { previewDocument } from '../lib/preview-document';

for (const blueprint of blueprints) {
  const sourceHash = createHash('sha256').update(previewDocument(blueprint.code['html-css'])).digest('hex');
  assert.equal(blueprint.motion.sourceHash, sourceHash, `${blueprint.slug}: stale motion take; run bun run motion:generate with the dev server running`);
  assert.ok(blueprint.motion.tracks.length > 0, `${blueprint.slug}: no saved tracks`);
  for (const track of blueprint.motion.tracks) {
    assert.ok(track.selector.startsWith('main > '));
    assert.ok(track.duration > 0 && Number.isFinite(track.duration));
    assert.ok(track.frames.length >= 2);
    assert.ok(track.properties.length > 0);
    assert.ok(!track.create?.html.includes('<script'));
  }
}
console.log(`Verified fresh, precomputed motion takes for all ${blueprints.length} examples.`);
