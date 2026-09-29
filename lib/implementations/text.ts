import type { CodeTarget } from '../blueprints';
import { htmlExample } from './source';

type Code = Record<CodeTarget, string>;

export const countCss = `.count-demo { display:inline-flex; align-items:center; gap:28px; color:var(--stage-ink,var(--ink,#252b34)); }
.count { position:relative; display:inline-grid; place-items:center; min-width:2.4ch; height:1.3em; font:500 48px/1.2 system-ui; font-variant-numeric:tabular-nums; letter-spacing:-.03em; perspective:240px; }
.count span { grid-area:1 / 1; backface-visibility:hidden; transform-origin:center bottom; }
.count__old { opacity:0; }
.count-control { display:grid; place-items:center; width:44px; height:44px; padding:0; border:1px solid var(--stage-grid,var(--line,#cbd0d7)); border-radius:50%; background:transparent; color:inherit; cursor:pointer; }
.count-control svg { width:18px; height:18px; fill:none; stroke:currentColor; stroke-width:1.7; stroke-linecap:round; }
.count-control:hover { background:color-mix(in srgb,currentColor 6%,transparent); }
.count-control:focus-visible { outline:2px solid var(--stage-link,var(--brand-deep,#175bc5)); outline-offset:4px; }
@media (prefers-reduced-motion:reduce) { .count span { transform:none; } }`;

export function countCode(): Code {
  const css = countCss;
  const script = `const button = document.querySelector('.count-control');
const output = document.querySelector('.count');
const old = output.querySelector('.count__old');
const current = output.querySelector('.count__current');
let count = 12;
button.addEventListener('click', () => {
  old.textContent = String(count);
  current.textContent = String(++count);
  output.setAttribute('aria-label', String(count));
  for (const animation of output.getAnimations({ subtree: true })) animation.cancel();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  old.animate([{ opacity: 1, transform: 'rotateX(0deg)' }, { opacity: 0, transform: 'translateY(10px) rotateX(-88deg)' }], { duration: 120, easing: 'ease-in' });
  current.animate([{ opacity: 0, transform: 'translateY(-18px) rotateX(88deg)' }, { opacity: 1, transform: 'rotateX(0deg)' }], { delay: 100, duration: 160, fill: 'backwards', easing: 'cubic-bezier(.22,1,.36,1)' });
});`;
  const react = (shadcn: boolean) => {
    const button = shadcn ? 'Button' : 'button';
    return `'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';\n" : ''}
export function CountChange() {
  const [count, setCount] = useState(12);
  const reduced = useReducedMotion();
  return <div className="count-demo">
    <style>{${JSON.stringify(countCss)}}</style>
    <span className="count" role="status" aria-label={String(count)}>
      <AnimatePresence initial={false}>
        <motion.span key={count} aria-hidden="true"
          initial={reduced ? false : { y: -18, rotateX: 88, opacity: 0 }}
          animate={{ y: 0, rotateX: 0, opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { y: 10, rotateX: -88, opacity: 0, transition: { duration: .12 } }}
          transition={{ duration: reduced ? 0 : .16, delay: reduced ? 0 : .1, ease: [.22,1,.36,1] }}
          style={{ gridArea: '1 / 1', backfaceVisibility: 'hidden', transformOrigin: 'center bottom' }}>{count}</motion.span>
      </AnimatePresence>
    </span>
    <${button} type="button" onClick={() => setCount(value => value + 1)} className="count-control" aria-label="Increase count"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></${button}>
  </div>;
}`;
  };
  return {
    'html-css': htmlExample(
      '<div class="count-demo"><span class="count" role="status" aria-label="12"><span class="count__old" aria-hidden="true">12</span><span class="count__current" aria-hidden="true">12</span></span><button class="count-control" type="button" aria-label="Increase count"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button></div>', 
      css,
      script,
    ),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

export function CountChange() {
  const [count, setCount] = useState(12);
  const [previous, setPrevious] = useState(12);
  const progress = useSharedValue(1);
  const reduced = useReducedMotion();
  const oldStyle = useAnimatedStyle(() => {
    const p = Math.min(progress.value / .43, 1);
    return { opacity: 1 - p, transform: [{ perspective: 240 }, { translateY: 10 * p }, { rotateX: (-88 * p) + 'deg' }] };
  });
  const newStyle = useAnimatedStyle(() => {
    const p = Math.max(0, Math.min((progress.value - .36) / .57, 1));
    return { opacity: p, transform: [{ perspective: 240 }, { translateY: -18 * (1 - p) }, { rotateX: (88 * (1 - p)) + 'deg' }] };
  });
  function increment() {
    setPrevious(count); setCount(count + 1);
    progress.value = 0;
    progress.value = withTiming(1, { duration: reduced ? 0 : 280, easing: Easing.linear });
  }
  const number = { position: 'absolute' as const, fontSize: 48, fontWeight: '500' as const, fontVariant: ['tabular-nums' as const], backfaceVisibility: 'hidden' as const };
  return <View style={{ flexDirection: 'row', alignItems: 'center', gap: 28 }}>
    <View accessible accessibilityLabel={String(count)} accessibilityLiveRegion="polite" style={{ width: 80, height: 64, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.Text accessible={false} style={[number, oldStyle]}>{previous}</Animated.Text>
      <Animated.Text accessible={false} style={[number, newStyle]}>{count}</Animated.Text>
    </View>
    <Pressable accessibilityRole="button" accessibilityLabel="Increase count" onPress={increment} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#cbd0d7', borderRadius: 22 }}><Text accessible={false} style={{ fontSize: 24 }}>+</Text></Pressable>
  </View>;
}`,
  };
}
