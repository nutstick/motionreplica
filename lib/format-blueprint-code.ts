import { format } from 'prettier';
import { codeTargets, type CodeTarget, type MotionBlueprint } from './blueprints';

const parsers: Record<CodeTarget, string> = {
  'html-css': 'html',
  scss: 'scss',
  shadcn: 'typescript',
  'react-motion': 'typescript',
  'react-native': 'typescript',
};

// Called by page-data on the server; previews keep their original source.
export async function formatBlueprintSource(source: string, target: CodeTarget) {
  try {
    return (await format(source, {
      parser: parsers[target],
      printWidth: 80,
      tabWidth: 2,
      useTabs: false,
      singleQuote: true,
      trailingComma: 'all',
      endOfLine: 'lf',
    })).trimEnd();
  } catch {
    // Incomplete snippets should still be readable and copyable.
    return source;
  }
}

export async function formatBlueprintCode(code: MotionBlueprint['code']) {
  const entries = await Promise.all(codeTargets.map(async target => [
    target,
    await formatBlueprintSource(code[target], target),
  ] as const));
  return Object.fromEntries(entries) as MotionBlueprint['code'];
}
