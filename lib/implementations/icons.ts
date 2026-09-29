import type { BlueprintSeed, CodeTarget } from '../blueprints';
import { htmlExample } from './source';

import { iconShapes, pathFor } from '../icon-shapes';

export function morphIconCode(seed: BlueprintSeed): Record<CodeTarget, string> {
  const paths = iconShapes[seed.title];
  const duration = Number.parseFloat(seed.timing);
  const easing = seed.easing.match(/-?\d*\.?\d+/g)?.map(Number) ?? [
    0.22, 1, 0.36, 1,
  ];
  const css = `.morph-control { display: inline-grid; place-items: center; width: 44px; height: 44px; padding: 10px; border: 0; border-radius: 6px; background: transparent; color: #20252d; cursor: pointer; }
.morph-control svg { width: 24px; height: 24px; overflow: visible; }
.morph-control:focus-visible { outline: 2px solid #175bc5; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) { .morph-control { transition: none; } }`;
  const markup = `<button class="morph-control" type="button" aria-pressed="false" aria-label="${seed.title}">
  <svg viewBox="0 0 24 24" aria-hidden="true">${paths
    .map(
      (shape) => `
    <path d="${pathFor(shape, shape.from)}" fill="${shape.fill ? 'currentColor' : 'none'}" stroke="${shape.fill ? 'none' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />`,
    )
    .join('')}
  </svg>
</button>`;
  const script = `const control = document.querySelector('.morph-control');
const shapes = ${JSON.stringify(paths.map((shape) => ({ from: pathFor(shape, shape.from), to: pathFor(shape, shape.to) })))};
const paths = [...control.querySelectorAll('path')];
let active = false;
control.addEventListener('click', () => {
  active = !active;
  control.setAttribute('aria-pressed', String(active));
  paths.forEach((path, index) => {
    const start = active ? shapes[index].from : shapes[index].to;
    const end = active ? shapes[index].to : shapes[index].from;
    path.getAnimations().forEach(animation => animation.cancel());
    path.setAttribute('d', end);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    path.animate([{d: 'path("' + start + '")'}, {d: 'path("' + end + '")'}], {
      duration: ${duration}, easing: 'cubic-bezier(${easing.join(',')})'
    });
  });
});`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? 'Button' : 'button';
    return `'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
${shadcn ? "import { Button } from '@/components/ui/button';\n" : ''}
export function IconToggle() {
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  return <${tag}${shadcn ? ' variant="ghost" size="icon"' : ''} type="button" aria-pressed={active} aria-label="${seed.title}" onClick={() => setActive(value => !value)} style={{ width: 44, height: 44, padding: 10 }}>
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">${paths
      .map(
        (shape) => `
      <motion.path initial={false} animate={{ d: active ? '${pathFor(shape, shape.to)}' : '${pathFor(shape, shape.from)}' }} transition={{ duration: reduced ? 0 : ${duration / 1000}, ease: [${easing.join(',')}] }} fill="${shape.fill ? 'currentColor' : 'none'}" stroke="${shape.fill ? 'none' : 'currentColor'}" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />`,
      )
      .join('')}
    </svg>
  </${tag}>;
}`;
  };
  const nativePaths = paths
    .map((shape, index) => {
      const expression =
        shape.commands
          .map(
            (command, i) =>
              `'${command}' + points[${i * 2}] + ' ' + points[${i * 2 + 1}]`,
          )
          .join(" + ' ' + ") + (shape.close ? " + ' Z'" : '');
      return `  const path${index} = useAnimatedProps(() => {
    const from = ${JSON.stringify(shape.from)};
    const to = ${JSON.stringify(shape.to)};
    const points = from.map((value, index) => value + (to[index] - value) * progress.value);
    return { d: ${expression} };
  });`;
    })
    .join('\n');
  return {
    'html-css': htmlExample(markup, css, script),
    scss: css,
    shadcn: react(true),
    'react-motion': react(false),
    'react-native': `// Requires react-native-svg alongside react-native-reanimated.
import { useState } from 'react';
import { Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, { Easing, useAnimatedProps, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

const AnimatedPath = Animated.createAnimatedComponent(Path);
export function IconToggle() {
  const [active, setActive] = useState(false);
  const reduced = useReducedMotion();
  const progress = useSharedValue(0);
${nativePaths}
  function toggle() {
    setActive(!active);
    progress.value = withTiming(active ? 0 : 1, { duration: reduced ? 0 : ${duration}, easing: Easing.bezier(${easing.join(',')}) });
  }
  return <Pressable accessibilityRole="button" accessibilityLabel="${seed.title}" accessibilityState={{ selected: active }} onPress={toggle} style={{ width: 44, height: 44, padding: 10 }}>
    <Svg viewBox="0 0 24 24" width={24} height={24} accessible={false}>${paths
      .map(
        (shape, index) => `
      <AnimatedPath animatedProps={path${index}} fill="${shape.fill ? '#20252d' : 'none'}" stroke="${shape.fill ? 'none' : '#20252d'}" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />`,
      )
      .join('')}
    </Svg>
  </Pressable>;
}`,
  };
}
