'use client';

import { useEffect, useRef, useState } from 'react';

export function CopyButton({
  text,
  label = 'Copy code',
}: {
  text: string;
  label?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const request = useRef(0);

  useEffect(() => {
    setStatus('idle');
    return () => {
      request.current += 1;
      if (timer.current) clearTimeout(timer.current);
    };
  }, [text]);

  async function copy() {
    if (timer.current) clearTimeout(timer.current);
    const id = ++request.current;
    let result: 'copied' | 'error';
    try {
      await navigator.clipboard.writeText(text);
      result = 'copied';
    } catch {
      result = 'error';
    }
    if (request.current !== id) return;
    setStatus(result);
    timer.current = setTimeout(() => setStatus('idle'), 2400);
  }

  return (
    <span className="copy-control">
      <button type="button" onClick={copy}>
        {status === 'copied' ? 'Copied' : label}
      </button>
      <span
        className={status === 'error' ? 'copy-error' : 'sr-only'}
        role="status"
      >
        {status === 'error'
          ? 'Copy unavailable. Select and copy the text below.'
          : status === 'copied'
            ? 'Copied to clipboard.'
            : ''}
      </span>
    </span>
  );
}
