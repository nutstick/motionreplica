import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { blueprints } from '../lib/blueprints';

// Isolated browser fixture: real React/Motion, native elements for app-owned shadcn controls.
const directory = path.resolve(process.argv[2] ?? '/tmp/motion-examples');
await mkdir(directory, { recursive: true });
const imports: string[] = [];
const entries: string[] = [];
for (const blueprint of blueprints) {
  for (const target of ['react-motion', 'shadcn'] as const) {
    const key = blueprint.slug + '-' + target;
    const file = path.join(directory, key + '.tsx');
    await writeFile(file, blueprint.code[target]);
    const name = blueprint.code[target].match(/export function (\w+)/)?.[1];
    if (!name) throw new Error('Missing component export: ' + key);
    const alias = 'Example' + entries.length;
    imports.push(`import {${name} as ${alias}} from ${JSON.stringify(file)};`);
    entries.push(`${JSON.stringify(key)}:${alias}`);
  }
}
const entry = path.join(directory, 'entry.tsx');
await writeFile(
  entry,
  `import React from 'react';import {createRoot} from 'react-dom/client';
${imports.join('\n')}
const examples={${entries.join(',')}};const root=createRoot(document.getElementById('root')!);
window.exampleKeys=Object.keys(examples);window.calls=[];
window.mountExample=(key)=>{const Component=examples[key];root.render(<Component key={key} text="Sample text" label="Sample action" href="#sample" onPress={()=>window.calls.push('pressed')} copy={async()=>{window.calls.push('copied')}}/>);};
window.htmlExamples=${JSON.stringify(Object.fromEntries(blueprints.map((b) => [b.slug, b.code['html-css']])))};
`,
);
const result = await Bun.build({
  entrypoints: [entry],
  outdir: directory,
  target: 'browser',
  format: 'iife',
  naming: 'fixture.js',
  define: { 'process.env.NODE_ENV': '"development"' },
  plugins: [
    {
      name: 'example-dependencies',
      setup(build) {
        build.onResolve({ filter: /^@\/components\/ui\// }, (args) => ({
          path: args.path,
          namespace: 'shadcn',
        }));
        build.onLoad({ filter: /.*/, namespace: 'shadcn' }, () => ({
          contents: `import {forwardRef} from 'react';export const Button=forwardRef(({variant,size,...props},ref)=><button {...props} ref={ref}/>);export const Input=forwardRef((props,ref)=><input {...props} ref={ref}/>);`,
          loader: 'tsx',
        }));
        build.onResolve(
          { filter: /^(react(?:-dom)?(?:\/.*)?|motion(?:\/.*)?)$/ },
          (args) => ({ path: Bun.resolveSync(args.path, process.cwd()) }),
        );
      },
    },
  ],
});
if (!result.success) throw new Error(result.logs.join('\n'));
await writeFile(
  path.join(directory, 'index.html'),
  '<meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Motion example verification</title><style>body{font:16px system-ui;padding:32px}button{cursor:pointer}#root{max-width:600px}*{box-sizing:border-box}</style><div id="root"></div><script src="fixture.js"></script>',
);
console.log(path.join(directory, 'index.html'));
