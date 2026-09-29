import type { ReactNode } from 'react';

const tokenPattern =
  /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|\/\/[^\n]*|`(?:\\.|[^`])*`|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|<\/?[A-Za-z][\w.-]*|\b(?:import|from|export|function|const|let|return|if|else|true|false|null|undefined|async|await|type|interface|class|new)\b|\b\d+(?:\.\d+)?\b|[A-Za-z_:][\w:.-]*(?=\s*=)|[{}()[\].,;:=<>\/+*-])/g;

export function HighlightedCode({ source }: { source: string }) {
  const output: ReactNode[] = [];
  let cursor = 0;

  for (const match of source.matchAll(tokenPattern)) {
    const index = match.index ?? 0;
    if (index > cursor) output.push(source.slice(cursor, index));
    const token = match[0];
    const className =
      token.startsWith('//') ||
      token.startsWith('/*') ||
      token.startsWith('<!--')
        ? 'syntax-comment'
        : token.startsWith('"') ||
            token.startsWith("'") ||
            token.startsWith('`')
          ? 'syntax-string'
          : token.startsWith('<')
            ? 'syntax-tag'
            : /^\d/.test(token)
              ? 'syntax-number'
              : /^(?:import|from|export|function|const|let|return|if|else|true|false|null|undefined|async|await|type|interface|class|new)$/.test(
                    token,
                  )
                ? 'syntax-keyword'
                : /^[A-Za-z_:]/.test(token)
                  ? 'syntax-attribute'
                  : 'syntax-punctuation';
    output.push(
      <span className={className} key={`${index}-${token}`}>
        {token}
      </span>,
    );
    cursor = index + token.length;
  }

  if (cursor < source.length) output.push(source.slice(cursor));
  return output;
}
