import type { BlueprintSeed, CodeTarget } from '../blueprints';
import { htmlExample } from './source';

import { bookmarkPath as bookmark, heartPath as heart } from '../feedback-shapes';

export function selectionCode(seed: BlueprintSeed): Record<CodeTarget, string> {
  const kind =
    seed.preview === 'check'
      ? 'check'
      : seed.preview === 'burst'
        ? 'heart'
        : 'bookmark';
  const duration = Number.parseFloat(seed.timing);
  const stateAttribute = kind === 'check' ? 'aria-checked' : 'aria-pressed';
  // Fixed precision keeps generated HTML hashes stable across JS runtimes.
  const svg =
    kind === 'bookmark'
      ? `<path class="selection-fill" d="${bookmark}"/><path class="selection-outline" d="${bookmark}"/>`
      : kind === 'check'
        ? '<rect class="selection-box" x="3" y="3" width="18" height="18" rx="4"/><path class="selection-check" d="m7 12 3 3 7-7" pathLength="1"/>'
        : `<path class="selection-heart" d="${heart}"/>${Array.from({ length: 6 }, (_, i) => `<circle class="selection-particle" cx="12" cy="12" r="1" style="--dx:${(Math.cos((i * Math.PI) / 3) * 15).toFixed(6)}px;--dy:${(Math.sin((i * Math.PI) / 3) * 15).toFixed(6)}px"/>`).join('')}`;
  const css = `.selection-control { display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 10px; border: 0; border-radius: 6px; background: transparent; color: #175bc5; cursor: pointer; }
.selection-control svg { width: 24px; height: 24px; overflow: visible; }
.selection-control:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.selection-outline { fill: none; stroke: currentColor; stroke-width: 2; stroke-linejoin: round; }
${
  kind === 'bookmark'
    ? `.selection-fill { fill: currentColor; clip-path: inset(0 0 100%); transition: clip-path 150ms cubic-bezier(.16,1,.3,1); }
.selection-control[${stateAttribute}='true'] .selection-fill { clip-path: inset(0); transition-delay: 90ms; }
.selection-control[${stateAttribute}='true'] svg { animation: selection-pop 240ms ease-out; }`
    : kind === 'check'
      ? `.selection-box { fill: white; stroke: currentColor; stroke-width: 2; transition: fill 80ms ease-out; }
.selection-check { fill: none; stroke: white; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 140ms ease-out; }
.selection-control[${stateAttribute}='true'] .selection-box { fill: currentColor; }
.selection-control[${stateAttribute}='true'] .selection-check { stroke-dashoffset: 0; transition-delay: 80ms; }`
      : `.selection-heart { fill: transparent; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; transition: fill 130ms ease-out; }
.selection-particle { fill: currentColor; opacity: 0; }
.selection-control[${stateAttribute}='true'] .selection-heart { fill: currentColor; }
.selection-control[${stateAttribute}='true'] svg { animation: selection-pop 420ms ease-out; }
.selection-control[${stateAttribute}='true'] .selection-particle { animation: selection-burst 420ms ease-out; }
@keyframes selection-burst { 0%,30% { opacity: 0; transform: translate(0); } 31% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--dx),var(--dy)); } }`
}
@keyframes selection-pop { 0%,100% { transform: scale(1); } 35% { transform: scale(${kind === 'heart' ? '1.2' : '1.08'}); } }
@media (prefers-reduced-motion: reduce) { .selection-control *, .selection-control[${stateAttribute}='true'] * { animation: none; transition: none; } }`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? 'Button' : 'button';
    const shapes =
      kind === 'bookmark'
        ? `<motion.path d="${bookmark}" fill="currentColor" initial={false} animate={{ clipPath: active ? 'inset(0% 0% 0%)' : 'inset(0% 0% 100%)' }} transition={{ duration: reduced ? 0 : .15, delay: reduced || !active ? 0 : .09 }} />
      <path d="${bookmark}" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>`
        : kind === 'check'
          ? `<motion.rect x="3" y="3" width="18" height="18" rx="4" initial={false} animate={{ fill: active ? '#175bc5' : '#ffffff' }} transition={{ duration: reduced ? 0 : .08 }} stroke="currentColor" strokeWidth="2"/>
      <motion.path d="m7 12 3 3 7-7" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: reduced ? 0 : .14, delay: reduced || !active ? 0 : .08 }}/>`
          : `<motion.path d="${heart}" initial={false} animate={{ fill: active ? '#175bc5' : '#ffffff00' }} transition={{ duration: reduced ? 0 : .13 }} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      {active && !reduced && Array.from({ length: 6 }, (_, index) => <motion.circle key={index} r="1" fill="currentColor" initial={{ cx: 12, cy: 12, opacity: 1 }} animate={{ cx: 12 + Math.cos(index * Math.PI / 3) * 15, cy: 12 + Math.sin(index * Math.PI / 3) * 15, opacity: 0 }} transition={{ duration: .29, delay: .13 }} />)}`;
    return `'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';\n" : ''}
export function SelectionFeedback() {
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  return <${tag}${shadcn ? ' variant="ghost" size="icon"' : ''} type="button" ${kind === 'check' ? 'role="checkbox" aria-checked' : 'aria-pressed'}={active} aria-label="${seed.title}" onClick={() => setActive(value => !value)} style={{ width: 44, height: 44, padding: 10, color: '#175bc5' }}>
    <motion.svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style={{ overflow: 'visible' }}
      animate={{ scale: active && !reduced ? [1, ${kind === 'heart' ? 1.2 : kind === 'bookmark' ? 1.08 : 1}, 1] : 1 }} transition={{ duration: reduced ? 0 : ${duration / 1000} }}>
      ${shapes}
    </motion.svg>
  </${tag}>;
}`;
  };
  const nativeExtra =
    kind === 'heart'
      ? `
function Particle({ index, progress }: { index: number; progress: SharedValue<number> }) {
  const props = useAnimatedProps(() => {
    const p = Math.max(0, (progress.value - .31) / .69);
    return { cx: 12 + Math.cos(index * Math.PI / 3) * 15 * p, cy: 12 + Math.sin(index * Math.PI / 3) * 15 * p, opacity: progress.value < .31 ? 0 : 1 - p };
  });
  return <AnimatedCircle animatedProps={props} r={1} fill="#175bc5" />;
}
`
      : '';
  const nativeShapes =
    kind === 'bookmark'
      ? `<Defs><ClipPath id={clipId}><AnimatedRect x={0} y={0} width={24} animatedProps={clip} /></ClipPath></Defs>
        <Path d="${bookmark}" fill="#175bc5" clipPath={'url(#' + clipId + ')'} />
        <Path d="${bookmark}" fill="none" stroke="#175bc5" strokeWidth={2} strokeLinejoin="round" />`
      : kind === 'check'
        ? `<AnimatedRect x={3} y={3} width={18} height={18} rx={4} animatedProps={box} stroke="#175bc5" strokeWidth={2}/>
        <AnimatedPath d="m7 12 3 3 7-7" animatedProps={check} fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={[15,15]} />`
        : `<AnimatedPath d="${heart}" animatedProps={fill} stroke="#175bc5" strokeWidth={1.6} strokeLinejoin="round"/>
        {!reduced && active && Array.from({length:6},(_,index)=><Particle key={index} index={index} progress={progress} />)}`;
  const nativeHooks =
    kind === 'bookmark'
      ? `  const clipId = useId();
  const clip = useAnimatedProps(() => ({ height: 24 * Math.max(0, Math.min(1, (progress.value - .375) / .625)) }));`
      : kind === 'check'
        ? `  const box = useAnimatedProps(() => ({ fill: interpolateColor(Math.min(progress.value / .31, 1), [0,1], ['#ffffff','#175bc5']) }));
  const check = useAnimatedProps(() => ({ strokeDashoffset: 15 * (1 - Math.max(0, Math.min(1, (progress.value - .31) / .54))) }));`
        : `  const fill = useAnimatedProps(() => ({ fill: interpolateColor(progress.value, [0,.31,1], ['#175bc500','#175bc5','#175bc5']) }));`;
  return {
    'html-css': htmlExample(
      `<button class="selection-control" type="button" ${kind === 'check' ? 'role="checkbox" ' : ''}${stateAttribute}="false" aria-label="${seed.title}"><svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg></button>`,
      css,
      `const control = document.querySelector('.selection-control');
control.addEventListener('click', () => control.setAttribute('${stateAttribute}', String(control.getAttribute('${stateAttribute}') !== 'true')));`,
    ),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `// Requires react-native-svg alongside react-native-reanimated.
import { ${kind === 'bookmark' ? 'useId, ' : ''}useState } from 'react';
import { Pressable } from 'react-native';
import Svg, { ${kind === 'heart' ? 'Circle, Path' : kind === 'bookmark' ? 'ClipPath, Defs, Path, Rect' : 'Path, Rect'} } from 'react-native-svg';
import Animated, { Easing, ${kind === 'bookmark' ? '' : 'interpolateColor, '}useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
${kind === 'heart' ? "import type { SharedValue } from 'react-native-reanimated';" : ''}

${kind !== 'bookmark' ? 'const AnimatedPath = Animated.createAnimatedComponent(Path);' : ''}
${kind !== 'heart' ? 'const AnimatedRect = Animated.createAnimatedComponent(Rect);' : ''}
${kind === 'heart' ? 'const AnimatedCircle = Animated.createAnimatedComponent(Circle);' : ''}
${nativeExtra}
export function SelectionFeedback() {
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: 1 + ${kind === 'heart' ? '.2' : kind === 'bookmark' ? '.08' : '0'} * Math.sin(Math.PI * progress.value) }] }));
${nativeHooks}
  function toggle() {
    setActive(!active);
    progress.value = withTiming(active ? 0 : 1, { duration: reduced ? 0 : ${duration}, easing: Easing.linear });
  }
  return <Pressable accessibilityRole="${kind === 'check' ? 'checkbox' : 'button'}" accessibilityLabel="${seed.title}" accessibilityState={{ ${kind === 'check' ? 'checked' : 'selected'}: active }} onPress={toggle} style={{ width: 44, height: 44, padding: 10 }}>
    <Animated.View style={style}>
      <Svg viewBox="0 0 24 24" width={24} height={24} accessible={false}>
        ${nativeShapes}
      </Svg>
    </Animated.View>
  </Pressable>;
}`,
  };
}
