import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

type Code = Record<CodeTarget, string>;

export const pressCss = `.press-button { min-height: 44px; padding: 12px 20px; border: 0; border-radius: 6px; background: #175bc5; color: white; font: 600 14px system-ui; cursor: pointer; box-shadow: 0 3px 0 #123c7d; transform: translateY(0); transition: transform 70ms ease-out, box-shadow 70ms ease-out; }
.press-demo { position:relative; display:grid; place-items:start center; width:180px; height:88px; }
#press-status { position:absolute; left:0; right:0; bottom:0; margin:0; text-align:center; font:12px/20px system-ui; color:var(--stage-muted,#68778c); }
.press-button:active { transform: translateY(2px); box-shadow: 0 1px 0 #123c7d; }
.press-button:focus-visible { outline: 2px solid #175bc5; outline-offset: 5px; }
@media (prefers-reduced-motion: reduce) { .press-button { transition: none; } }`;
export function pressCode(): Code {
  const css = pressCss;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? 'Button' : 'button';
    return `'use client';

import { motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';\nconst PressSurface = motion.create(Button);" : 'const PressSurface = motion.button;'}

export function PressButton({ onPress }: { onPress: () => void }) {
  const reduced = useReducedMotion();
  return <PressSurface${tag === 'Button' ? ' variant="default"' : ''} type="button" onClick={onPress}
    initial={false} whileTap={{ y: 2, boxShadow: '0 1px 0 #123c7d' }}
    transition={{ duration: reduced ? 0 : .07, ease: 'easeOut' }}
    style={{ minHeight: 44, padding: '12px 20px', border: 0, borderRadius: 6, background: '#175bc5', color: 'white', boxShadow: '0 3px 0 #123c7d' }}>
    Continue
  </PressSurface>;
}`;
  };
  return {
    'html-css': htmlExample(
      '<div class="press-demo"><button class="press-button" type="button">Continue</button><p role="status" id="press-status"></p></div>',
      css,
      `document.querySelector('.press-button').addEventListener('click', () => { document.querySelector('#press-status').textContent = 'Action received.'; });`,
    ),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `import { Pressable, Text } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

const PressSurface = Animated.createAnimatedComponent(Pressable);
export function PressButton({ onPress }: { onPress: () => void }) {
  const depth = useSharedValue(0);
  const reduced = useReducedMotion();
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: depth.value }], shadowOpacity: .24 - depth.value * .08, elevation: 3 - depth.value }));
  const update = (pressed: boolean) => { depth.value = withTiming(pressed ? 2 : 0, { duration: reduced ? 0 : 70 }); };
  return <PressSurface accessibilityRole="button" onPress={onPress} onPressIn={() => update(true)} onPressOut={() => update(false)}
    style={[{ minHeight: 44, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 6, backgroundColor: '#175bc5', shadowColor: '#123c7d', shadowOffset: { width: 0, height: 3 }, shadowRadius: 1 }, style]}>
    <Text style={{ color: 'white', fontWeight: '600' }}>Continue</Text>
  </PressSurface>;
}`,
  };
}

export function copyCode(): Code {
  const css = `.copy-demo { display:grid;justify-items:center;width:280px;max-width:100%;gap:10px; }
.copy-status { box-sizing:border-box;width:100%;min-height:40px;margin:0;text-align:center;font:12px/20px system-ui;color:var(--stage-muted,#68778c); }
.copy-button { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 10px 16px; border: 1px solid #68778c; border-radius: 6px; background: white; color: #20252d; font: 14px system-ui; cursor: pointer; }
.copy-icon { display: inline-grid; width: 24px; height: 24px; place-items: center; }
.copy-icon svg { grid-area: 1 / 1; width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; transition: transform 260ms cubic-bezier(.22,1,.36,1), opacity 260ms ease-out; }
.copy-check { opacity: 0; transform: translateY(4px); }
.copy-button[data-copied='true'] .copy-pages { opacity: 0; transform: translateY(-4px); }
.copy-button[data-copied='true'] .copy-check { opacity: 1; transform: none; }
.copy-button:focus-visible { outline: 2px solid #175bc5; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) { .copy-icon svg { transition: none; } }`;
  const markup = `<div class="copy-demo"><button class="copy-button" type="button" data-copied="false">
  <span class="copy-icon" aria-hidden="true"><svg class="copy-pages" viewBox="0 0 24 24"><rect x="8" y="3" width="12" height="15" rx="2"/><path d="M16 18v3H4V6h4"/></svg><svg class="copy-check" viewBox="0 0 24 24"><path d="m5 12 4 4L19 6"/></svg></span>
  Copy sample text
</button>
<p class="copy-status" role="status"></p></div>`;
  const script = `const button = document.querySelector('.copy-button');
const status = document.querySelector('.copy-status');
let timer;
button.addEventListener('click', async () => {
  button.disabled = true;
  clearTimeout(timer);
  try {
    await navigator.clipboard.writeText('Sample text');
    button.dataset.copied = 'true';
    status.textContent = 'Copied to clipboard.';
    timer = setTimeout(() => { button.dataset.copied = 'false'; status.textContent = ''; }, 1800);
  } catch { button.dataset.copied = 'false'; status.textContent = 'Copy failed. Check browser clipboard permission.'; }
  finally { button.disabled = false; }
});`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? 'Button' : 'button';
    return `'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';\n" : ''}
export function CopyConfirmation({ text }: { text: string }) {
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const generation = useRef(0);
  const reduced = useReducedMotion();
  const copied = status === 'Copied to clipboard.';
  useEffect(() => {
    setStatus(''); setPending(false);
    return () => { generation.current++; clearTimeout(timeout.current); };
  }, [text]);
  async function copy() {
    const request = ++generation.current;
    setPending(true); clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(text);
      if (request !== generation.current) return;
      setStatus('Copied to clipboard.');
      timeout.current = setTimeout(() => setStatus(''), 1800);
    } catch { if (request === generation.current) setStatus('Copy failed. Check browser clipboard permission.'); }
    finally { if (request === generation.current) setPending(false); }
  }
  return <div style={{display:'grid',justifyItems:'center',width:280,maxWidth:'100%',gap:10}}>
    <${tag}${shadcn ? ' variant="outline"' : ''} type="button" onClick={copy} disabled={pending} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, minHeight: 44, padding: '10px 16px' }}>
      <span aria-hidden="true" style={{ display: 'inline-grid', width: 24, height: 24 }}>
        <motion.svg viewBox="0 0 24 24" initial={false} animate={{ y: copied ? -4 : 0, opacity: copied ? 0 : 1 }} transition={{ duration: reduced ? 0 : .26 }} style={{ gridArea: '1 / 1', width: 20, height: 20 }} fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="8" y="3" width="12" height="15" rx="2"/><path d="M16 18v3H4V6h4"/></motion.svg>
        <motion.svg viewBox="0 0 24 24" initial={false} animate={{ y: copied ? 0 : 4, opacity: copied ? 1 : 0 }} transition={{ duration: reduced ? 0 : .26 }} style={{ gridArea: '1 / 1', width: 20, height: 20 }} fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m5 12 4 4L19 6"/></motion.svg>
      </span>
      Copy text
    </${tag}>
    <p role="status" style={{boxSizing:'border-box',width:'100%',minHeight:40,margin:0,textAlign:'center',font:'12px/20px system-ui',color:'var(--stage-muted,#68778c)'}}>{status}</p>
  </div>;
}`;
  };
  return {
    'html-css': htmlExample(markup, css, script),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

// Pass your application's native clipboard function. Resolve only after copying succeeds.
export function CopyConfirmation({ copy }: { copy: () => Promise<void> }) {
  const [status, setStatus] = useState('');
  const [pending, setPending] = useState(false);
  const progress = useSharedValue(0);
  const reduced = useReducedMotion();
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; clearTimeout(timeout.current); }; }, []);
  const pages = useAnimatedStyle(() => ({ opacity: 1 - progress.value, transform: [{ translateY: -4 * progress.value }] }));
  const check = useAnimatedStyle(() => ({ opacity: progress.value, transform: [{ translateY: 4 * (1 - progress.value) }] }));
  async function run() {
    setPending(true); clearTimeout(timeout.current);
    try {
      await copy(); if (!mounted.current) return;
      setStatus('Copied to clipboard.'); progress.value = withTiming(1, { duration: reduced ? 0 : 260 });
      timeout.current = setTimeout(() => { setStatus(''); progress.value = withTiming(0, { duration: reduced ? 0 : 260 }); }, 1800);
    } catch { if (mounted.current) { setStatus('Copy failed. Try again.'); progress.value = 0; } }
    finally { if (mounted.current) setPending(false); }
  }
  return <View style={{width:280,maxWidth:'100%',alignItems:'center',gap:10}}>
    <Pressable accessibilityRole="button" accessibilityLabel="Copy text" accessibilityState={{ disabled: pending }} disabled={pending} onPress={run} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 44, padding: 12 }}>
      <View style={{ width: 24, height: 24 }} accessible={false}>
        <Animated.Text accessible={false} style={[{ position: 'absolute', fontSize: 20 }, pages]}>▣</Animated.Text>
        <Animated.Text accessible={false} style={[{ position: 'absolute', fontSize: 20 }, check]}>✓</Animated.Text>
      </View><Text>Copy text</Text>
    </Pressable>
    <Text accessibilityLiveRegion="polite" style={{width:'100%',minHeight:40,fontSize:12,lineHeight:20,textAlign:'center'}}>{status}</Text>
  </View>;
}`,
  };
}
