import assert from 'node:assert/strict';
import path from 'node:path';
import ts from 'typescript';
import { blueprints } from '../lib/blueprints';

// Typecheck standalone snippets against the installed React/Motion versions.
// shadcn components are app-owned; model only their public native-element props.
const sources = new Map<string, string>();
for (const blueprint of blueprints) {
  for (const target of ['react-motion', 'shadcn'] as const) {
    sources.set(
      path.join(
        process.cwd(),
        '__generated_examples__',
        `${blueprint.slug}-${target}.tsx`,
      ),
      blueprint.code[target],
    );
  }
}
sources.set(
  path.join(process.cwd(), '__generated_examples__', 'shadcn.d.ts'),
  `
declare module '@/components/ui/button' {
  import type { ComponentType, ComponentProps } from 'react';
  export const Button: ComponentType<ComponentProps<'button'> & { variant?: string; size?: string }>;
}
declare module '@/components/ui/input' {
  import type { ComponentType, ComponentProps } from 'react';
  export const Input: ComponentType<ComponentProps<'input'>>;
}
`,
);
const options: ts.CompilerOptions = {
  strict: true,
  noEmit: true,
  skipLibCheck: true,
  jsx: ts.JsxEmit.ReactJSX,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  esModuleInterop: true,
};
const host = ts.createCompilerHost(options);
const originalRead = host.readFile.bind(host);
const originalExists = host.fileExists.bind(host);
host.readFile = (name) => sources.get(name) ?? originalRead(name);
host.fileExists = (name) => sources.has(name) || originalExists(name);
const program = ts.createProgram([...sources.keys()], options, host);
const errors = ts
  .getPreEmitDiagnostics(program)
  .filter((diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error);
const report = ts.formatDiagnostics(errors, {
  getCanonicalFileName: (name) => name,
  getCurrentDirectory: () => process.cwd(),
  getNewLine: () => '\n',
});
assert.equal(errors.length, 0, report);
console.log(
  `Typechecked ${blueprints.length * 2} React and shadcn examples against installed React/Motion types.`,
);
