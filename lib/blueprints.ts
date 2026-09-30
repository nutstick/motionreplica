import { toastCode } from './implementations/toast';
import savedMotionTakes from './generated/motion-takes.json';
import type { MotionTake } from './motion-take';
import { validationCode } from './implementations/validation';
import { pickupCode, swipeCode } from './implementations/drag';
import { sheetCode } from './implementations/layout';
import { tabsCode } from './implementations/navigation';
import { themeCode } from './implementations/theme';
import { galleryCode } from './implementations/gallery';
import {
  magneticCode,
  rippleCode,
} from './implementations/pointer';
import { selectionCode } from './implementations/selection';
import { morphIconCode } from './implementations/icons';
import { pressCode, copyCode } from './implementations/buttons';
import { countCode } from './implementations/text';
import { playerCode } from './implementations/music-player';
import { toggleCode, menuCode } from './implementations/controls';
import { motionLibraryStudies } from '../studies.js';

export const codeTargets = [
  'html-css',
  'scss',
  'shadcn',
  'react-motion',
  'react-native',
] as const;
export type CodeTarget = (typeof codeTargets)[number];

export type BlueprintSeed = {
  reference?: { author: string; url: string };
  title: string;
  category: string;
  tags: string;
  timing: string;
  preview: string;
  from: string;
  to: string;
  trigger: string;
  frames: string;
  easing: string;
  description: string;
};

export type MotionBreakdown = {
  intent: string;
  phases: string[];
  movingElements: string[];
  animatedProperties: string[];
  durationRationale: string;
  easingRationale: string;
  implementationNotes: string[];
  avoid: string[];
  reducedMotion: string;
  accessibility: string[];
};

export type TokenEstimate = {
  basis: string;
  prompt: number;
  sourceByTarget: Record<CodeTarget, number>;
};

export type MotionBlueprint = BlueprintSeed & {
  slug: string;
  breakdown: MotionBreakdown;
  prompt: string;
  code: Record<CodeTarget, string>;
  tokenEstimate: TokenEstimate;
  implementationKind: 'specific';
  motion: MotionTake;
};

const featuredBlueprints: BlueprintSeed[] = [
  {
    title: 'Gallery focus zoom',
    category: 'Layout',
    tags: 'layout interaction gallery image zoom hover photography',
    timing: '500ms',
    preview: 'gallery',
    from: 'photo grid',
    to: 'photo focus',
    trigger: 'Hover a photo to preview it, or click / tap / press Enter to hold the enlarged state.',
    frames: 'Rest: photos form a compact grid. 0–240ms: surrounding photos soften to 3px blur and 55% opacity. 0–500ms: the selected image scales up to 1.65 around its original centre, translating only to stay inside the viewport. Leaving: an unpinned photo returns; click, Escape, scroll, or leaving keyboard focus restores a held photo.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description: 'A photo lifts out of its grid as the surrounding images soften. Its original position stays reserved, making the return easy to follow.',
    reference: { author: 'Harsh Singh', url: 'https://bestdesignsonx.com/haaarshsingh/status/2103461766747590865' },
  },
  {
    title: 'Music player hero expansion',
    reference: { author: 'zero (@twoclipping)', url: 'https://x.com/twoclipping/status/2103273003555402193' },
    category: 'Navigation',
    tags: 'navigation music player shared element hero morph expansion',
    timing: '500ms',
    preview: 'player',
    from: 'mini player',
    to: 'expanded player',
    trigger: 'Expand the mini player, then collapse it or press Escape.',
    frames: 'Rest: artwork sits beside the track title in a 76px mini player. 0–150ms: the same shell expands and the artwork moves toward centre. 150–330ms: the progress details fade in beneath the moving title. 330–500ms: the 160px artwork settles into the expanded player. Collapse reverses the geometry and immediately fades the details.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description: 'A mini player expands around one persistent album cover. The artwork is the hero element linking both states while the title moves and listening details enter.',
  },
  {
    title: 'Weightless toggle',
    category: 'Interaction',
    tags: 'interaction toggle feedback',
    timing: '240ms',
    preview: 'toggle',
    from: 'off',
    to: 'on',
    trigger: 'A binary preference changes immediately.',
    frames:
      'Rest: knob rests left. 0–160ms: it crosses the track. 160–240ms: it settles on the far edge as the track changes colour.',
    easing: 'cubic-bezier(.4, 0, .2, 1)',
    description:
      'A firm toggle with a deliberate settle. The distance is short and the state change is unmissable.',
  },
  {
    title: 'Map detail sheet',
    category: 'Navigation',
    tags: 'navigation sheet mobile',
    timing: '420ms',
    preview: 'sheet',
    from: 'map',
    to: 'sheet open',
    trigger: 'A map pin is selected.',
    frames:
      'Rest: map stays visible. 0–300ms: sheet rises from the bottom. 300–420ms: it settles with the route still legible. Closing reverses the slide over 420ms before the sheet is hidden.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description:
      'A bottom sheet rises far enough to feel intentional while leaving the route behind it legible.',
  },
  {
    title: 'Signal toast',
    category: 'Interaction',
    tags: 'feedback toast interaction',
    timing: '2.4s',
    preview: 'toast',
    from: 'hidden',
    to: 'visible',
    trigger: 'A project publish succeeds.',
    frames:
      '0–200ms: toast rises into view. 200–2000ms: it remains readable. 2000–2400ms: it departs without blocking work.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description:
      'Confirmation enters from the same area the action occurred, then departs before it interrupts the next thought.',
  },
  {
    title: 'Menu ↔ Close',
    category: 'Icon morph',
    tags: 'interaction icon navigation',
    timing: '220ms',
    preview: 'menu',
    from: 'menu',
    to: 'close',
    trigger: 'Navigation changes its expanded state.',
    frames:
      'Rest: three strokes at -8px, 0px, and 8px. 0–180ms: outer lines centre and rotate, middle line fades. 180–220ms: settle.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description:
      'Three menu strokes meet at centre, rotate into a close icon, and preserve a 44px target.',
  },
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
const milliseconds = (timing: string) => {
  if (timing.endsWith('ms')) return Number.parseFloat(timing);
  if (timing.endsWith('s')) return Number.parseFloat(timing) * 1000;
  return 240;
};

function propertiesFor(preview: string) {
  if (preview === 'player') return ['height', 'transform', 'opacity'];
  if (['loader', 'menu', 'icon', 'sun', 'check', 'copy'].includes(preview))
    return ['transform', 'opacity'];
  if (
    ['toggle', 'tabs', 'segment', 'swipe', 'drag', 'magnet', 'cursor'].includes(
      preview,
    )
  )
    return ['translate', 'background-color', 'shadow'];
  if (['sheet', 'stack'].includes(preview))
    return ['translate', 'rotate', 'shadow', 'z-index state'];
  if (['ripple', 'burst', 'hotspot', 'radial', 'hold'].includes(preview))
    return ['scale', 'opacity', 'progress'];
  return ['transform', 'opacity'];
}

function buildBreakdown(seed: BlueprintSeed): MotionBreakdown {
  if (seed.preview === 'gallery') return {
    intent: seed.description,
    phases: [
      'Rest: all photos remain sharp in their original grid slots.',
      '0–240ms: surrounding tiles soften with blur and opacity.',
      '0–500ms: the chosen photo enlarges around its centre, with an edge correction to keep it visible.',
      'Leaving: restore the same photo to its reserved slot and sharpen the surrounding grid.',
    ],
    movingElements: ['Selected photo tile', 'Surrounding photo tiles'],
    animatedProperties: ['transform: translate + scale', 'filter: blur', 'opacity'],
    durationRationale: 'The 500ms enlargement makes the relationship to the small image readable. The 240ms background softening establishes focus earlier.',
    easingRationale: 'A quick departure and long ease-out let the image lift confidently and arrive without overshoot.',
    implementationNotes: [
      'Measure the tile’s untransformed size and position before setting state. Clamp the enlarged bounds to a 12px viewport inset.',
      'Reserve the original grid slot and lift the selected tile with z-index; do not reflow neighbouring images.',
      'Hover previews only for a mouse. Click, tap, Enter, or Space pins the image; activate again or press Escape to restore it.',
      'Restore on scroll, resize, or focus leaving the grid so geometry cannot become stale.',
      'Demo photography is from Unsplash. Replace the sample image URLs with your own assets when copying an example.',
      'The native example uses a three-column touch grid, a 1.3 scale, and opacity dimming in place of web blur.',
    ],
    avoid: ['Do not blur the selected image.', 'Do not animate grid dimensions or remove the original slot.', 'Keep lifted images within the viewport and preserve visible keyboard focus.'],
    reducedMotion: 'Apply the focus state instantly and dim surrounding photos without blur; remove the spatial transition.',
    accessibility: ['Every photo is a real button with a descriptive label and a minimum 44px target.', 'Expose the enlarged state with aria-pressed on web and accessibilityState on native.', 'Enter and Space hold or restore a photo; Escape restores it without moving keyboard focus.'],
  };
  const duration = milliseconds(seed.timing);
  const isContinuous = ['loader', 'marquee', 'hotspot'].includes(seed.preview);
  if (seed.preview === 'player') {
    return {
      intent: seed.description,
      phases: seed.frames.split(/(?=\b(?:Rest|0–|150–|330–))/).map(part => part.trim()).filter(Boolean),
      movingElements: ['Player shell', 'Persistent album artwork', 'Track title', 'Expand chevron', 'Progress details'],
      animatedProperties: propertiesFor(seed.preview),
      durationRationale: '500ms makes the relationship between multiple moving elements readable while updating the chosen state immediately.',
      easingRationale: 'A quick departure and gradual settle connect both states without bounce. Every spatial element follows the same curve.',
      implementationNotes: [
        'Keep one artwork element mounted through expansion and collapse; animate its position and scale from its top-left anchor.',
        'The shell intentionally animates height because the component footprint changes. Keep the artwork and title on transforms.',
        'Delay details by 150ms on expansion; fade them immediately on collapse. Do not apply will-change to text or artwork the preview camera scales.',
        'This blueprint demonstrates player layout. Connect playback and seeking to your application audio state separately.',
      ],
      avoid: ['Do not replace or crossfade duplicate album covers.', 'Do not let the expanding artwork obscure the collapse target.'],
      reducedMotion: 'Apply the selected geometry and final content immediately without translation or scaling.',
      accessibility: ['Use a 44px expand button with aria-expanded and an updated action label.', 'Support Enter, Space, and Escape; keep focus on the persistent expand button.', 'Hide collapsed details from assistive technology.'],
    };
  }
  return {
    intent: seed.description,
    phases: seed.frames
      .split(/(?=\b(?:Rest|Trigger|Release|Leaving|0–|[0-9]+–))/)
      .map((part) => part.trim())
      .filter(Boolean),
    movingElements: [
      `Primary ${seed.preview} layer`,
      `${seed.from} state`,
      `${seed.to} state`,
    ],
    animatedProperties: propertiesFor(seed.preview),
    durationRationale: isContinuous
      ? 'This is ambient or progress motion. The longer duration keeps velocity readable and avoids a frantic loop.'
      : duration <= 180
        ? 'This is direct manipulation feedback, so it completes within the immediate-response window.'
        : duration <= 420
          ? 'This duration leaves enough time to read the state change while keeping the interface responsive.'
          : 'The movement covers multiple visual phases, so the extra time preserves the relationship between them.',
    easingRationale:
      seed.easing === 'linear'
        ? 'Linear motion communicates continuous progress or constant velocity. Do not use it for object settling.'
        : seed.easing.startsWith('spring')
          ? 'The spring keeps spatial continuity and adds one controlled settle. Increase damping before reducing stiffness if it feels noisy.'
          : 'The fast acceleration and long ease-out make the state feel responsive while giving the final pixels time to settle.',
    implementationNotes: [
      `Keep ${seed.from} and ${seed.to} aligned to the same visual anchor.`,
      `Drive the transition from semantic state, not a timer, when the trigger is interactive.`,
      `Use ${propertiesFor(seed.preview).join(', ')} and avoid layout work inside the animation loop.`,
    ],
    avoid: [
      'Do not add bounce unless a real object pickup or spring settle is part of the interaction.',
      'Do not hide the final state from assistive technology.',
      'Do not make the user wait for animation before the underlying state updates.',
    ],
    reducedMotion: isContinuous
      ? 'Show the stable end state and remove the repeating loop.'
      : 'Swap to the final state instantly, preserving colour, label, and accessible state.',
    accessibility: [
      'Use a minimum 44 by 44 pixel interactive target.',
      `Expose the ${seed.from} and ${seed.to} states with aria-pressed, aria-expanded, or an updated accessible label.`,
      'Keep visible keyboard focus independent from the animation.',
    ],
  };
}

function buildPrompt(seed: BlueprintSeed, breakdown: MotionBreakdown) {
  return `Build the “${seed.title}” Motion Blueprint as an original, production-ready interface interaction.

Intent
${breakdown.intent}
${seed.reference ? `\nDesign reference\nInspired by ${seed.reference.author}: ${seed.reference.url}\nUse your own imagery and retain attribution when sharing the study.\n` : ''}

Frame analysis
${seed.frames}

Motion specification
- Trigger: ${seed.trigger}
- State: ${seed.from} → ${seed.to}
- Duration: ${seed.timing}
- Easing: ${seed.easing}
- Moving elements: ${breakdown.movingElements.join(', ')}
- Animate: ${breakdown.animatedProperties.join(', ')}
- Easing rationale: ${breakdown.easingRationale}
- Reduced motion: ${breakdown.reducedMotion}

Implementation requirements
- Keep the interactive target at least 44 by 44 pixels.
- Update semantic state immediately when triggered.
- Support pointer, touch, keyboard, forward, and reverse transitions.
- Use transform and opacity where possible, avoid layout thrashing, and preserve the visual anchor.
- Return self-contained code plus a short note explaining which timing or easing values are safe to tune.

Acceptance test
Compare rest, peak, settle, and reverse states against this specification. Confirm keyboard focus and prefers-reduced-motion behaviour.`;
}

function buildPlusCloseCode(): Record<CodeTarget, string> {
  return {
    'html-css': `<button class="plus-close" type="button" aria-expanded="false" aria-label="Open disclosure">
  <span class="plus-close__bar plus-close__bar--horizontal" aria-hidden="true"></span>
  <span class="plus-close__bar plus-close__bar--vertical" aria-hidden="true"></span>
</button>
<script>
  const control = document.querySelector('.plus-close');
  control.addEventListener('click', () => {
    const expanded = control.getAttribute('aria-expanded') !== 'true';
    control.setAttribute('aria-expanded', String(expanded));
    control.setAttribute('aria-label', expanded ? 'Close disclosure' : 'Open disclosure');
  });
</script>

<style>
.plus-close { position: relative; width: 44px; height: 44px; border: 0; background: transparent; color: currentColor; }
.plus-close__bar { position: absolute; top: 50%; left: 50%; width: 24px; height: 2px; border-radius: 999px; background: currentColor; transform-origin: center; transition: transform 200ms cubic-bezier(.22, 1, .36, 1); }
.plus-close__bar--horizontal { transform: translate(-50%, -50%) rotate(0deg); }
.plus-close__bar--vertical { transform: translate(-50%, -50%) rotate(90deg); }
.plus-close[aria-expanded="true"] .plus-close__bar--horizontal { transform: translate(-50%, -50%) rotate(45deg); }
.plus-close[aria-expanded="true"] .plus-close__bar--vertical { transform: translate(-50%, -50%) rotate(-45deg); }
@media (prefers-reduced-motion: reduce) { .plus-close__bar { transition-duration: .001ms; } }
</style>`,
    scss: `.plus-close {
  position: relative;
  width: 44px;
  height: 44px;
  border: 0;
  background: transparent;
  color: currentColor;

  &__bar {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 24px;
    height: 2px;
    border-radius: 999px;
    background: currentColor;
    transform-origin: center;
    transition: transform 200ms cubic-bezier(.22, 1, .36, 1);

    &--horizontal { transform: translate(-50%, -50%) rotate(0deg); }
    &--vertical { transform: translate(-50%, -50%) rotate(90deg); }
  }

  &[aria-expanded='true'] {
    .plus-close__bar--horizontal { transform: translate(-50%, -50%) rotate(45deg); }
    .plus-close__bar--vertical { transform: translate(-50%, -50%) rotate(-45deg); }
  }
}

@media (prefers-reduced-motion: reduce) {
  .plus-close__bar { transition-duration: .001ms; }
}`,
    shadcn: `'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Button } from '@/components/ui/button';

const transition = { duration: .2, ease: [.22, 1, .36, 1] as const };

export function PlusClose() {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  return <Button variant="ghost" size="icon" className="relative" aria-expanded={expanded} aria-label={expanded ? 'Close disclosure' : 'Open disclosure'} onClick={() => setExpanded(value => !value)}>
    <motion.span aria-hidden="true" className="absolute h-0.5 w-6 rounded-full bg-current" animate={{ rotate: expanded ? 45 : 0 }} transition={reduceMotion ? { duration: 0 } : transition} />
    <motion.span aria-hidden="true" className="absolute h-0.5 w-6 rounded-full bg-current" animate={{ rotate: expanded ? -45 : 90 }} transition={reduceMotion ? { duration: 0 } : transition} />
  </Button>;
}`,
    'react-motion': `import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const transition = { duration: .2, ease: [.22, 1, .36, 1] as const };

export function PlusClose() {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  return <button type="button" aria-expanded={expanded} aria-label={expanded ? 'Close disclosure' : 'Open disclosure'} onClick={() => setExpanded(value => !value)} style={{ position: 'relative', width: 44, height: 44 }}>
    <motion.span aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', width: 24, height: 2, borderRadius: 999, background: 'currentColor' }} animate={{ x: '-50%', y: '-50%', rotate: expanded ? 45 : 0 }} transition={reduceMotion ? { duration: 0 } : transition} />
    <motion.span aria-hidden="true" style={{ position: 'absolute', top: '50%', left: '50%', width: 24, height: 2, borderRadius: 999, background: 'currentColor' }} animate={{ x: '-50%', y: '-50%', rotate: expanded ? -45 : 90 }} transition={reduceMotion ? { duration: 0 } : transition} />
  </button>;
}`,
    'react-native': `import { useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

export function PlusClose() {
  const [expanded, setExpanded] = useState(false);
  const progress = useSharedValue(0);
  const reduceMotion = useReducedMotion();
  const horizontalStyle = useAnimatedStyle(() => ({ transform: [{ rotate: \`\${45 * progress.value}deg\` }] }));
  const verticalStyle = useAnimatedStyle(() => ({ transform: [{ rotate: \`\${90 - 135 * progress.value}deg\` }] }));

  const toggle = () => {
    const next = !expanded;
    setExpanded(next);
    progress.value = withTiming(next ? 1 : 0, { duration: reduceMotion ? 0 : 200, easing: Easing.bezier(.22, 1, .36, 1) });
  };

  return <Pressable accessibilityRole="button" accessibilityState={{ expanded }} accessibilityLabel={expanded ? 'Close disclosure' : 'Open disclosure'} onPress={toggle} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={[{ position: 'absolute', width: 24, height: 2, borderRadius: 999, backgroundColor: '#20252d' }, horizontalStyle]} />
      <Animated.View style={[{ position: 'absolute', width: 24, height: 2, borderRadius: 999, backgroundColor: '#20252d' }, verticalStyle]} />
    </View>
  </Pressable>;
}`,
  };
}

const patternImplementations: Partial<
  Record<string, (seed: BlueprintSeed) => Record<CodeTarget, string>>
> = {
  'Gallery focus zoom': galleryCode,
  'Music player hero expansion': playerCode,
  'Inline validation shake': validationCode,
  'Drag handle pickup': pickupCode,
  'Swipe action reveal': swipeCode,
  'Signal toast': toastCode,
  'Map detail sheet': sheetCode,
  'Segmented-control indicator': tabsCode,
  'Sun ↔ Moon': themeCode,
  'Magnetic CTA': magneticCode,
  'Pointer-origin ripple': rippleCode,
  'Bookmark outline ↔ filled': selectionCode,
  'Checkbox path draw': selectionCode,
  'Favorite burst': selectionCode,
  'Arrow → Checkmark': morphIconCode,
  'Play → Pause': morphIconCode,
  'Button press and release': pressCode,
  'Copy confirmation': copyCode,
  'Plus ↔ Close': buildPlusCloseCode,
  'Weightless toggle': toggleCode,
  'Menu ↔ Close': menuCode,
  'Count change flip': countCode,
};

function buildCode(seed: BlueprintSeed): Record<CodeTarget, string> {
  const implementation = patternImplementations[seed.title];
  if (implementation) return implementation(seed);
  throw new Error(`Missing implementation: ${seed.title}`);
}

function estimateTokens(
  prompt: string,
  code: Record<CodeTarget, string>,
): TokenEstimate {
  return {
    basis:
      'Approximate source size using four characters per token. This is not a model-specific token count, generation budget, or savings estimate.',
    prompt: Math.ceil(prompt.length / 4),
    sourceByTarget: Object.fromEntries(
      codeTargets.map((target) => [target, Math.ceil(code[target].length / 4)]),
    ) as Record<CodeTarget, number>,
  };
}

export function implementationKindFor(
  title: string,
): MotionBlueprint['implementationKind'] {
  if (!patternImplementations[title])
    throw new Error(`Missing implementation: ${title}`);
  return 'specific';
}

function createBlueprint(seed: BlueprintSeed): MotionBlueprint {
  const breakdown = buildBreakdown(seed);
  const prompt = buildPrompt(seed, breakdown);
  const code = buildCode(seed);
  return {
    ...seed,
    motion: (savedMotionTakes as Record<string, MotionTake>)[slugify(seed.title)] ?? { sourceHash: '', tracks: [] },
    slug: slugify(seed.title),
    breakdown,
    prompt,
    code,
    implementationKind: implementationKindFor(seed.title),
    tokenEstimate: estimateTokens(prompt, code),
  };
}

export const blueprints: MotionBlueprint[] = [
  ...featuredBlueprints,
  ...(motionLibraryStudies as BlueprintSeed[]),
].map(createBlueprint);
export const blueprintBySlug = new Map(
  blueprints.map((blueprint) => [blueprint.slug, blueprint]),
);

export type BlueprintCard = Pick<
  MotionBlueprint,
  'slug' | 'title' | 'category' | 'tags' | 'timing' | 'preview' | 'from' | 'to'
>;
export const blueprintCards: BlueprintCard[] = blueprints.map(
  ({ slug, title, category, tags, timing, preview, from, to }) => ({
    slug,
    title,
    category,
    tags,
    timing,
    preview,
    from,
    to,
  }),
);

export function findBlueprint(query: string) {
  const normalized = query.toLowerCase().trim();
  return (
    blueprints.find(
      (blueprint) =>
        blueprint.slug === normalized ||
        blueprint.title.toLowerCase() === normalized,
    ) ??
    blueprints.find((blueprint) =>
      `${blueprint.title} ${blueprint.tags} ${blueprint.category}`
        .toLowerCase()
        .includes(normalized),
    )
  );
}

export function searchBlueprints(query = '', category = 'all') {
  const normalized = query.toLowerCase().trim();
  return blueprints.filter((blueprint) => {
    const categoryMatches =
      category === 'all' ||
      blueprint.tags.includes(category.toLowerCase()) ||
      blueprint.category.toLowerCase() === category.toLowerCase();
    const queryMatches =
      !normalized ||
      `${blueprint.title} ${blueprint.tags} ${blueprint.category} ${blueprint.description}`
        .toLowerCase()
        .includes(normalized);
    return categoryMatches && queryMatches;
  });
}
