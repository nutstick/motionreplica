import { htmlExample as web } from "./source";
import type { BlueprintSeed, CodeTarget } from "../blueprints";

type Code = Record<CodeTarget, string>;
const imports = (shadcn: boolean) =>
  `'use client';\n\nimport { useState } from 'react';\nimport { motion, useReducedMotion } from 'motion/react';${shadcn ? "\nimport { Button } from '@/components/ui/button';" : ""}`;

export function toggleCode(seed: BlueprintSeed): Code {
  const ease =
    seed.easing.match(/-?\d*\.?\d+/g)?.join(", ") ?? ".22, 1, .36, 1";
  const css = `.toggle { display: inline-flex; align-items: center; gap: 12px; min-height: 44px; padding: 6px; border: 0; background: transparent; color: inherit; cursor: pointer; }
.toggle__track { display: block; width: 56px; height: 32px; padding: 4px; border-radius: 99px; background: #536174; transition: background ${seed.timing} ease-out; }
.toggle__thumb { display: block; width: 24px; height: 24px; border-radius: 50%; background: white; transform: translateX(0); transition: transform ${seed.timing} ${seed.easing}; }
.toggle[aria-checked="true"] .toggle__track { background: #175bc5; }
.toggle[aria-checked="true"] .toggle__thumb { transform: translateX(24px); }
.toggle:focus-visible { outline: 2px solid #175bc5; outline-offset: 4px; border-radius: 6px; }
@media (prefers-reduced-motion: reduce) { .toggle__track, .toggle__thumb { transition: none; } }`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? "Button" : "button";
    return `${imports(shadcn)}

export function PreferenceToggle() {
  const [checked, setChecked] = useState(false);
  const reduced = useReducedMotion();
  return <${tag}${shadcn ? ' variant="ghost"' : ""} type="button" role="switch" aria-checked={checked}
    onClick={() => setChecked(value => !value)}
    style={{ display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 44, padding: 6 }}>
    <span aria-hidden="true" style={{ display: 'block', width: 56, height: 32, padding: 4, borderRadius: 99, background: checked ? '#175bc5' : '#536174' }}>
      <motion.span initial={false} animate={{ x: checked ? 24 : 0 }}
        transition={{ duration: reduced ? 0 : .24, ease: [${ease}] }}
        style={{ display: 'block', width: 24, height: 24, borderRadius: '50%', background: 'white' }} />
    </span>
    Notifications
  </${tag}>;
}`;
  };
  return {
    "html-css": web(
      `<button class="toggle" type="button" role="switch" aria-checked="false">
  <span class="toggle__track" aria-hidden="true"><span class="toggle__thumb"></span></span>
  Notifications
</button>`,
      css,
      `const toggle = document.querySelector('.toggle');
toggle.addEventListener('click', () => toggle.setAttribute('aria-checked', String(toggle.getAttribute('aria-checked') !== 'true')));`,
    ),
    scss: css,
    shadcn: react(true),
    "react-motion": react(false),
    "react-native": `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

export function PreferenceToggle() {
  const [checked, setChecked] = useState(false);
  const reduced = useReducedMotion();
  const position = useSharedValue(0);
  const thumb = useAnimatedStyle(() => ({ transform: [{ translateX: position.value }] }));
  function toggle() {
    const next = !checked;
    setChecked(next);
    position.value = withTiming(next ? 24 : 0, { duration: reduced ? 0 : 240, easing: Easing.bezier(${ease}) });
  }
  return <Pressable onPress={toggle} accessibilityRole="switch" accessibilityState={{ checked }} accessibilityLabel="Notifications"
    style={{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 6 }}>
    <View accessible={false} style={{ width: 56, height: 32, padding: 4, borderRadius: 99, backgroundColor: checked ? '#175bc5' : '#536174' }}>
      <Animated.View style={[{ width: 24, height: 24, borderRadius: 12, backgroundColor: 'white' }, thumb]} />
    </View>
    <Text>Notifications</Text>
  </Pressable>;
}`,
  };
}

export function menuCode(): Code {
  const css = `.menu-toggle { position: relative; width: 44px; height: 44px; border: 0; border-radius: 6px; background: transparent; color: inherit; cursor: pointer; }
.menu-toggle span { position: absolute; left: 10px; top: 21px; width: 24px; height: 2px; border-radius: 2px; background: currentColor; transition: transform 220ms cubic-bezier(.22,1,.36,1), opacity 180ms ease-out; }
.menu-toggle span:first-child { transform: translateY(-7px); }
.menu-toggle span:last-child { transform: translateY(7px); }
.menu-toggle[aria-expanded="true"] span:first-child { transform: rotate(45deg); }
.menu-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; transform: scaleX(0); }
.menu-toggle[aria-expanded="true"] span:last-child { transform: rotate(-45deg); }
.menu-toggle:focus-visible { outline: 2px solid #175bc5; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) { .menu-toggle span { transition: none; } }`;
  const react = (shadcn: boolean) => {
    const tag = shadcn ? "Button" : "button";
    return `${imports(shadcn).replace("{ useState }", "{ useId, useState }")}

export function MenuToggle() {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const panelId = useId();
  return <>
    <${tag}${shadcn ? ' variant="ghost" size="icon"' : ""} type="button" aria-expanded={open} aria-controls={panelId} aria-label={open ? 'Close navigation' : 'Open navigation'}
      onClick={() => setOpen(value => !value)} style={{ position: 'relative', width: 44, height: 44 }}>
      {[-1, 0, 1].map((line) => <motion.span key={line} aria-hidden="true" initial={false}
        animate={{ y: open ? 0 : line * 7, rotate: open ? line * -45 : 0, opacity: open && line === 0 ? 0 : 1 }}
        transition={{ duration: reduced ? 0 : .22, ease: [.22, 1, .36, 1] }}
        style={{ position: 'absolute', left: 10, top: 21, width: 24, height: 2, background: 'currentColor', borderRadius: 2 }} />)}
    </${tag}>
    <div id={panelId} hidden={!open}></div>
  </>;
}`;
  };
  return {
    "html-css": web(
      `<button class="menu-toggle" type="button" aria-expanded="false" aria-controls="navigation" aria-label="Open navigation">
  <span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>
</button>
<div id="navigation" hidden></div>`,
      css,
      `const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.hidden = !open;
});`,
    ),
    scss: css,
    shadcn: react(true),
    "react-motion": react(false),
    "react-native": `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

export function MenuToggle() {
  const [open, setOpen] = useState(false);
  const progress = useSharedValue(0);
  const reduced = useReducedMotion();
  const top = useAnimatedStyle(() => ({ transform: [{ translateY: -7 * (1 - progress.value) }, { rotate: (45 * progress.value) + 'deg' }] }));
  const middle = useAnimatedStyle(() => ({ opacity: 1 - progress.value }));
  const bottom = useAnimatedStyle(() => ({ transform: [{ translateY: 7 * (1 - progress.value) }, { rotate: (-45 * progress.value) + 'deg' }] }));
  const stroke = { position: 'absolute' as const, width: 24, height: 2, borderRadius: 2, backgroundColor: '#20252d' };
  function toggle() {
    setOpen(!open);
    progress.value = withTiming(open ? 0 : 1, { duration: reduced ? 0 : 220, easing: Easing.bezier(.22,1,.36,1) });
  }
  return <View>
    <Pressable onPress={toggle} accessibilityRole="button" accessibilityState={{ expanded: open }} accessibilityLabel={open ? 'Close navigation' : 'Open navigation'} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={[stroke, top]} /><Animated.View style={[stroke, middle]} /><Animated.View style={[stroke, bottom]} />
    </Pressable>
  </View>;
}`,
  };
}
