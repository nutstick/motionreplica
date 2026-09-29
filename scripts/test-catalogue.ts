import assert from 'node:assert/strict';
import { Script } from 'node:vm';
import ts from 'typescript';
import { blueprints, codeTargets } from '../lib/blueprints';

assert.equal(
  new Set(blueprints.map((item) => item.slug)).size,
  blueprints.length,
  'Duplicate route slugs',
);
let checkedSources = 0;
for (const blueprint of blueprints) {
  assert.equal(blueprint.implementationKind, 'specific');
  assert.match(blueprint.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(
    blueprint.breakdown.phases.length > 0,
    `${blueprint.slug}: missing phases`,
  );
  for (const target of codeTargets) {
    const source = blueprint.code[target];
    assert.ok(source.trim(), `${blueprint.slug}/${target}: empty source`);
    if (['react-motion', 'react-native', 'shadcn'].includes(target)) {
      const result = ts.transpileModule(source, {
        fileName: `${blueprint.slug}.tsx`,
        compilerOptions: {
          jsx: ts.JsxEmit.ReactJSX,
          target: ts.ScriptTarget.ES2022,
          isolatedModules: true,
        },
        reportDiagnostics: true,
      });
      assert.equal(
        result.diagnostics?.length,
        0,
        `${blueprint.slug}/${target}: ${result.diagnostics?.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join('\n')}`,
      );
    }
    if (target === 'html-css') {
      for (const [, script] of source.matchAll(/<script>([\s\S]*?)<\/script>/g))
        new Script(script);
      assert.match(
        source,
        /prefers-reduced-motion/,
        `${blueprint.slug}: missing reduced-motion alternative`,
      );
    }
    checkedSources++;
  }
}
console.log(
  `Catalogue verified: ${blueprints.length} unique routes and ${checkedSources} nonempty sources; generated TSX and JavaScript parse successfully. This is syntax verification, not native-runtime validation.`,
);
