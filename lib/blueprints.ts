import { toastCode } from './implementations/toast';
import savedMotionTakes from './generated/motion-takes.json';
import type { MotionTake } from './motion-take';
import { validationCode } from './implementations/validation';
import { pickupCode, swipeCode } from './implementations/drag';
import { sheetCode } from './implementations/layout';
import { tabsCode } from './implementations/navigation';
import { sidebarCode } from './implementations/sidebar';
import { glassModalCode } from './implementations/glass-modal';
import { liftToPayCode } from './implementations/lift-to-pay';
import { promptSheetCode } from './implementations/prompt-sheet';
import { themeCode } from './implementations/theme';
import { tableCode } from './implementations/table';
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
  relatedReferences?: { author: string; url: string }[];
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
    title: 'Luminous prompt sheet',
    category: 'Layout',
    tags: 'layout sheet modal mobile bottom-sheet glow blur stagger prompt onboarding badge',
    timing: '680ms',
    preview: 'prompt-sheet',
    from: 'dimmed portfolio',
    to: 'luminous prompt sheet',
    trigger: 'Select Trading, Alerts, or Connect X above the sheet to launch each themed prompt sheet, or tap + to replay the active prompt. Click ×, tap the scrim, or press Escape to dismiss.',
    frames: 'Rest / Sheet rise (0–380ms): dark scrim dims the portfolio (0–300ms) as the rounded bottom sheet glides upward from 104% below with an inset top specular rim, followed by its radial ambient color aura blooming in (60–440ms). Hero pop (120–500ms): the center mascot emblem scales up from 0.72 and sharpens from 8px blur with a gentle 1.04 overshoot. Satellite burst (190–670ms): four orbiting tokens or badges fan radially outward from behind the hero on a 40ms stagger. Copy & CTA stagger (240–680ms): heading (240–520ms), subtitle (320–600ms), and full-width white pill CTA (400–680ms) rise sequentially while sharpening from soft blur into crisp focus. Dismiss (0–280ms): sheet drops cleanly off-screen as the scrim clears.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description: 'A luminous mobile prompt bottom sheet that rises over a dimmed dark portfolio with theme-specific radial lighting (violet Trading, amber Alerts, cyan Connect X), a spring-popped hero mascot, radially bursting satellite badges, and blur-to-sharp staggered typography.',
    reference: { author: 'Akshit Verma (@AkshitVrma)', url: 'https://x.com/AkshitVrma/status/2128154731063492970' },
  },
  {
    title: 'Lift to pay',
    category: 'Interaction',
    tags: 'interaction payment gesture drag lift aurora glow morph confirmation receipt',
    timing: '3.1s',
    preview: 'lift-to-pay',
    from: 'lift gesture',
    to: 'paid receipt',
    trigger: 'Drag the circular arrow upward past the threshold and release to send payment, or click / press Space to trigger the lift choreography. Release early to spring back; select Done or press Escape to reset.',
    frames: 'Rest: dark payment sheet shows JM avatar, Jordan Miller · Rent, $1,850.00, three pulsing upward chevrons, a soft white arrow button, and a faint bottom glow. Lift (drag upward): chevrons fade immediately as vertical cobalt-and-teal aurora curtains rise behind the button; crossing the threshold swaps Lift to pay to Let go to pay (releasing early springs smoothly back over 280ms). Release → Orb (0–320ms): header and aurora blur out as the white button rises to upper-center and shrinks into a glowing white core orb with a breathing halo. Sending (460–1900ms): Sending $1,850 to Jordan reveals word-by-word with blur-to-sharp fade while an electric-blue inner perimeter glow sweeps from the top edge down both sides and pools around the bottom corners. Paid (1820–3080ms): the orb expands back into a crisp white circle as a checkmark strokes in, the amount counts rapidly from $0.00 to $1,850.00 with exponential ease-out, Paid to Jordan Miller and timestamp unblur into place, and the Done pill rises at bottom.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description: 'A tactile vertical lift-to-pay mobile sheet: dragging the arrow raises northern-lights aurora curtains, releasing morphs the knob into a glowing sending orb ringed by a sweeping blue edge-glow wave, and completion blooms into a checkmark and exponential count-up receipt.',
    reference: { author: 'Charles Postiaux (@PostiauxCharles)', url: 'https://x.com/PostiauxCharles/status/2128443326667878645' },
  },
  {
    title: 'Frosted glass sound modal',
    category: 'Layout',
    tags: 'layout modal glassmorphism frosted blur backdrop audio sliders dialog',
    timing: '360ms',
    preview: 'glass-modal',
    from: 'frosted modal',
    to: 'floating trigger pill',
    trigger: 'Close the modal or press Escape to collapse it into the frosted Sound settings pill; click the pill to bring it back. Switch tracks or drag the sliders inside.',
    frames: 'Rest: dark frosted glass modal sits centered over the scene with a 24px backdrop blur, 160% saturation bleed, specular top-edge highlight, and a gently rotating music-box cylinder. Dismiss (0–260ms): modal settles 10px down, scales to 0.96, and fades out while the frosted trigger pill fades up from 8px below (80–320ms). Reopen (0–360ms): modal rises 12px from 0.96 scale into full opacity with ease-out.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description: 'A dark frosted glassmorphism modal with heavy backdrop blur, saturated ambient color bleed, a crisp top-edge specular rim, rotating music-box cylinder, and minimal audio sliders.',
    reference: { author: 'Daniil Ch. (@daniildesigns)', url: 'https://x.com/daniildesigns/status/2120195320768303141' },
  },
  {
    title: 'Sidebar active state', category: 'Navigation',
    tags: 'navigation sidebar active hover focus indicator scroll',
    timing: '500ms', preview: 'sidebar', from: 'quiet label', to: 'colored active dot',
    trigger: 'Hover or focus a row to preview it. Click, tap, Enter, or Space selects it. Arrow keys move focus.',
    frames: 'Rest: the selected row shows its section color and a small dot. 0–70ms: the dot pulls 6px into the left gutter as the old label retreats. 70–220ms: the dot travels vertically and changes section color. 220–274ms: it holds in the gutter. 274–380ms: it returns right. The new label starts its 12px indent at 260ms; its accent color sweeps left to right from 340ms and fully covers the label by 500ms. Leaving restores the selected row.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description: 'A dot pulls left, travels between sidebar rows, then returns right. The new label follows with a delayed indent and a color sweep from left to right. Hover and focus preview another row; selection persists when the pointer leaves.',
    reference: { author: 'Gustavo (@heyimgustavo)', url: 'https://x.com/heyimgustavo/status/2098497808512745559' },
  },
  {
    title: 'Table column collapse',
    category: 'Layout',
    tags: 'layout table columns responsive resize collapse grouped data',
    timing: '400ms',
    preview: 'table',
    from: 'aligned columns',
    to: 'inline values',
    trigger: 'Narrow the table using its right edge or the Narrow table button. Toggle a status heading to collapse its group.',
    frames: 'Wide: metadata occupies aligned columns. Below 680px: the category column and additional avatars fade away. Below 540px: pull requests and points slide directly beside each row title. Dates and the primary assignee remain pinned right, with every row staying 40px tall. Widening reverses the movement. Group headings independently collapse their rows over 300ms.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description: 'A grouped table compresses without adding lines: secondary columns fade away while pull requests and points tuck beside each title. Widen it and the same values return to aligned columns.',
    reference: { author: 'Alvish Baldha', url: 'https://x.com/alvishbaldha/status/2105538797970809133' },
    relatedReferences: [{ author: 'Harsh Singh', url: 'https://x.com/haaarshsingh/status/2105719659282461137' }],
  },
  {
    title: 'Gallery focus zoom',
    category: 'Layout',
    tags: 'layout interaction gallery image zoom hover photography',
    timing: '500ms',
    preview: 'gallery',
    from: 'photo grid',
    to: 'photo cover',
    trigger: 'Hover to preview a photo. Click, tap, Enter, or Space opens it across 100% of the gallery area.',
    frames: 'Rest: photos form a compact grid. Hover: the selected photo scales up to 1.65 over 500ms as surrounding tiles soften over 240ms. Click: the selected image grows from its current tile bounds over 500ms until it covers 100% of the gallery viewport, staying sharp and opaque throughout. Leaving: Close photo or Escape restores the grid and returns focus to the original tile.',
    easing: 'cubic-bezier(.22, 1, .36, 1)',
    description: 'Hover lifts a photo out of its grid. Click grows it edge to edge across the gallery, with a close control to return to the same spot.',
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
  if (seed.preview === 'prompt-sheet') return {
    intent: seed.description,
    phases: [seed.frames],
    movingElements: [
      'Portfolio dimming scrim',
      'Floating bottom sheet container',
      'Theme-tinted radial ambient glow',
      'Center hero mascot emblem',
      'Four radially orbiting satellite badges',
      'Heading, subtitle, and white pill CTA',
    ],
    animatedProperties: ['transform', 'opacity', 'filter'],
    durationRationale: '380ms gives the bottom sheet enough weight to feel grounded while keeping the hero pop (120ms delay) and orbiting satellite burst (190–310ms delays) tightly linked to the arrival. 80ms steps between title, subtitle, and CTA create a calm top-to-bottom reading wave that finishes cleanly at 680ms.',
    easingRationale: 'A brisk ease-out curve (cubic-bezier(.22, 1, .36, 1)) decelerates the rising sheet and de-blurring copy smoothly, while a slight 1.04–1.07 midpoint scale peak gives the hero mascot and orbiting badges tactile buoyancy without rubbery bounce.',
    implementationNotes: [
      'Enter the sheet shell slightly ahead of its interior content so the radial ambient glow establishes the color mood before the hero emblem and copy sharpen into view.',
      'Pair subtle upward translateY (8–12px) with filter: blur(6–8px) to blur(0) on the heading, subtitle, and primary pill CTA so each line feels like it resolves into optical focus.',
      'Originate all four satellite badges from behind the center hero emblem and animate explicit radial translate coordinates so the burst stays crisp and deterministic across browsers.',
      'Keep the dismissed sheet mounted with inert and pointer-events: none rather than display: none so timeline scrubbing and immediate re-entry stay layout-stable.',
    ],
    avoid: [
      'Do not fire the hero, badges, title, subtitle, and CTA at the exact same timestamp—the staggered 40–80ms cadence is what makes the prompt sheet feel staged rather than abrupt.',
      'Do not over-blur small body text above 8px or hold blur past 280ms, which can feel sluggish on repeated prompt dismissals.',
    ],
    reducedMotion: 'Show or hide the sheet and swap themes immediately without slide, radial burst, or blur-to-sharp transitions.',
    accessibility: [
      'Mark the prompt sheet with role="dialog" and an updated aria-label matching the active prompt title.',
      'Keep the theme trigger pills labeled with aria-pressed and allow Escape, the close button, or the scrim to dismiss the sheet while returning focus to the active trigger.',
      'Mark purely decorative mascot artwork, orbiting badges, and background portfolio rows with aria-hidden="true".',
    ],
  };
  if (seed.preview === 'lift-to-pay') return {
    intent: seed.description,
    phases: [seed.frames],
    movingElements: [
      'Circular lift button → glowing orb → checkmark badge',
      'Rising cobalt-teal aurora curtains',
      'Word-by-word sending status line',
      'Sweeping electric-blue perimeter edge glow wave',
      'Checkmark SVG stroke and exponential receipt count-up',
      'Done action pill',
    ],
    animatedProperties: ['transform', 'opacity', 'filter', 'stroke-dashoffset'],
    durationRationale: 'Direct vertical dragging responds at 0ms latency with a 280ms ease-out cancel spring-back. After release, 320ms carries the knob cleanly into the top orb anchor, ~1.4s gives the word-by-word sending message and top-to-bottom perimeter light wave room to breathe, and 960ms exponential deceleration lands the count-up crisply on $1,850.00.',
    easingRationale: 'A crisp ease-out curve (cubic-bezier(.22, 1, .36, 1)) governs drag recovery, orb travel, and element reveals, paired with an exponential ease-out curve (1 - exp(-6.2t)) for the numeric receipt count-up.',
    implementationNotes: [
      'Keep the lift button, glowing orb core, and final checkmark circle as one continuous hero element so scale and Y-travel never break visual continuity.',
      'Layer three rounded inset-box-shadow waves (top, sides, bottom) inheriting the sheet border-radius so the sweeping blue perimeter light hugs the curved corners smoothly on the compositor.',
      'Drive the live drag with pointer capture and subtle rubber-band damping past the commit threshold, while offering click/Enter/Space activation for keyboard accessibility.',
      'Use tabular-nums on both the rest amount and counting receipt amount so digits never jitter horizontally while accelerating from $0.00 to $1,850.00.',
    ],
    avoid: [
      'Do not hide future phases with display:none if timeline scrubbing or layout stability matters; keep opacity:0 with pointer-events:none and inert tabindex until active.',
      'Do not jump instantly from drag release to completion without the orb shrink and perimeter sweep—the intermediate state communicates active payment transmission.',
    ],
    reducedMotion: 'Disable idle chevron motion, aurora travel, and light waves; jump directly to the confirmed $1,850.00 receipt state and move focus to Done.',
    accessibility: [
      'Provide a real button for the lift control so keyboard users can trigger payment via Enter or Space without pointer dragging.',
      'Announce the confirmed receipt through an aria-live="polite" status region and move focus between Done and the lift control on reset.',
      'Support Escape to dismiss the paid receipt and return cleanly to the initial state.',
    ],
  };
  if (seed.preview === 'glass-modal') return {
    intent: seed.description,
    phases: [seed.frames],
    movingElements: ['Frosted glass modal surface', 'Floating trigger pill', 'Track title crossfade'],
    animatedProperties: ['opacity', 'transform'],
    durationRationale: '260ms dismisses the modal briskly while overlapping the trigger pill reveal at 80ms; 360ms gives the returning frosted pane a calm, buoyant arrival.',
    easingRationale: 'A smooth ease-out curve lets the translucent glass settle cleanly without rubbery overshoot.',
    implementationNotes: [
      'Layer backdrop-filter: blur(24px) saturate(160%) with a smoky vertical gradient so vibrant background colors bleed softly through without hurting text contrast.',
      'Combine a 1px rgba(255, 255, 255, 0.24) border with an inset 0 1px 0 rgba(255, 255, 255, 0.32) highlight and subtle top sheen to simulate overhead light catching a beveled glass edge.',
      'Keep dismiss and reveal animations on transform and opacity so the heavy backdrop-filter layer stays smooth on the compositor.',
      'Pause the rotating music-box cylinder canvas and skip entrance/exit transitions when prefers-reduced-motion: reduce is active.',
    ],
    avoid: [
      'Do not animate backdrop-filter blur radius frame-by-frame during large dialog transitions if frame drops appear on lower-end GPUs.',
      'Do not use pure opaque dark fills that block ambient color bleed from the scene behind the glass.',
    ],
    reducedMotion: 'Toggle modal and trigger visibility immediately and render the music-box cylinder statically.',
    accessibility: [
      'Expose role="dialog" with aria-label on the modal and aria-expanded/aria-controls on the trigger button.',
      'Support Escape to close the modal and return keyboard focus between the close button and trigger pill.',
      'Label every range slider and icon button clearly for screen readers and keyboard users.',
    ],
  };
  if (seed.preview === 'sidebar') return {
    intent: seed.description, phases: [seed.frames],
    movingElements: ['Incoming and outgoing labels', 'Shared traveling dot'],
    animatedProperties: ['transform', 'clip-path', 'background-color'],
    durationRationale: 'The dot follows a 380ms path; staggered label movement and a horizontal color reveal finish at 500ms.',
    easingRationale: 'Labels depart promptly and settle without overshoot.',
    implementationNotes: ['Keep row geometry stable; translate the label rather than changing padding.', 'Mount one dot in the scrolling content. Measure the target row center with offsetTop and offsetHeight so scaled previews and scroll do not change its local coordinates.', 'Read the dot’s current rendered position before canceling its previous Web Animation. Animate through a left gutter, the target row center, a brief hold, then the resting x position.', 'Retreat the outgoing label immediately. Delay the incoming indent by 260ms and its color reveal by 340ms. Clip a decorative accent-colored copy of the label from left to right over its neutral text; hide the copy from assistive technology.', 'Each section owns its accent color. The shared dot changes color when crossing sections; each section has light and dark accents.', 'Track selection, hover, and focus independently; restore selection after preview ends.', 'The web examples use Web Animations for the dot path and CSS transforms and clip-path transitions for staggered labels. Native uses Reanimated sequences, delays, and a clipped accent-text layer for touch selection.', 'Use the host data-theme attribute or system color scheme for standalone examples. Theme changes retint the dot without replaying its travel.', 'The demo selects a topic locally. Connect selection to your application navigation and expose aria-current on real links.'],
    avoid: ['Do not slide a large filled pill behind the labels.', 'Do not leave multiple rows visually active after rapid pointer changes.'],
    reducedMotion: 'Apply label position, color, and dot visibility instantly.',
    accessibility: ['Use labeled buttons with aria-pressed for demo selection; Enter and Space activate them.', 'Keep visible focus outlines and support Up, Down, Home, and End.', 'Use 44px touch targets and scroll focused rows into view.'],
  };
  if (seed.preview === 'table') return {
    intent: seed.description,
    phases: [seed.frames],
    movingElements: ['Table boundary', 'Persistent metadata cells', 'Category labels', 'Additional avatars', 'Status group bodies', 'Disclosure chevrons'],
    animatedProperties: ['width', 'left', 'max-width', 'opacity', 'grid-template-rows', 'transform'],
    durationRationale: '400ms connects each metadata cell to its new location; group disclosures use 300ms. Dragged width follows the pointer immediately.',
    easingRationale: 'A shared ease-out keeps column movements coordinated without bounce or overshoot.',
    implementationNotes: [
      'Use the table container width, not the viewport, to select wide, medium, and compact arrangements at 680px and 540px.',
      'Keep one copy of each value mounted and preserve 40px row heights. Measure each title so compact pull requests sit 10px after that title, rather than in a fixed column.',
      'Animate horizontal position and text clipping without vertical travel or text scaling. Category labels and secondary avatars fade out over 180ms. Dates and primary avatars remain at the right edge.',
      'Convert pointer movement into local CSS pixels when the preview is scaled; capture the pointer and clean up on cancellation.',
      'The React examples use the same CSS transitions as HTML. The native adaptation uses Reanimated layout transitions and a width toggle instead of a desktop resize handle.',
      'Group controls are independent from responsive column state. Disconnect ResizeObserver when unmounting.',
    ],
    avoid: ['Do not move metadata onto a second line or increase row height.', 'Do not align compact pull requests to a fixed left edge; each follows its own title.', 'Do not animate the pointer-driven width with a trailing delay.'],
    reducedMotion: 'Apply all final widths, cell positions, and group states immediately. Native layout transitions follow the system reduced-motion setting.',
    accessibility: ['Use real buttons with aria-expanded and aria-controls for status groups.', 'Expose the resize handle as a labeled separator with current, minimum, and maximum widths. Arrow keys adjust by 20px; Home and End select the bounds.', 'Keep primary values visible and in logical reading order. Hide faded category labels from assistive technology; retain the full assignee label even when only one avatar is shown.'],
  };
  if (seed.preview === 'gallery') return {
    intent: seed.description,
    phases: [
      'Rest: all photos remain sharp in their original grid slots.',
      'Hover: the photo enlarges over 500ms; surrounding tiles soften over 240ms.',
      'Click: the selected image grows from its visible tile bounds to fill 100% of the gallery area over 500ms, without fading or blurring.',
      'Leaving: Close photo or Escape restores the grid and keyboard focus to the original photo.',
    ],
    movingElements: ['Hovered photo tile', 'Surrounding photo tiles', 'Expanding photo', 'Close control'],
    animatedProperties: ['transform: translate + scale (hover)', 'filter: blur (surrounding tiles)', 'left + top + width + height + border-radius (expansion)', 'opacity (surrounding tiles and close control)'],
    durationRationale: 'Hover uses a 500ms lift and 240ms softening. The clicked photo grows continuously over 500ms; the close control appears after 280ms.',
    easingRationale: 'A quick departure and long ease-out let the image lift confidently and arrive without overshoot.',
    implementationNotes: [
      'Measure the tile’s untransformed size and position before setting state. Clamp the enlarged bounds to a 12px viewport inset.',
      'Reserve the original grid slot and lift the selected tile with z-index; do not reflow neighbouring images.',
      'Hover previews only for a mouse. Click, tap, Enter, or Space opens a cover view within the gallery viewport.',
      'Measure the visible tile bounds before clearing hover, accounting for scroll and preview scaling. Animate one isolated box to the gallery bounds; keep the image opaque and use object-fit:cover to crop without distortion.',
      'Position the cover at the current scroll offset and lock gallery scrolling while open. Preserve the original scroll position when closing.',
      'Keep the grid inert while covered, focus Close photo on opening, and restore focus to the original tile on closing.',
      'Demo photography is from Unsplash. Replace the sample image URLs with your own assets when copying an example.',
      'The native example uses a three-column touch grid and an absolute image that grows from the tapped tile bounds with resizeMode="cover" inside the gallery.',
    ],
    avoid: ['Do not fade or blur the expanding image.', 'Do not animate grid dimensions or remove the original slot.', 'Keep lifted images within the viewport and preserve visible keyboard focus.'],
    reducedMotion: 'Apply hover and cover states instantly, without blur, fading, or image scaling.',
    accessibility: ['Every photo and the close control have descriptive labels and a minimum 44px target.', 'Expose the open cover with aria-expanded and hide the inactive grid from keyboard and assistive technology.', 'Enter and Space open a photo; Close photo and Escape restore the grid and return keyboard focus to the original tile.'],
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
  'Luminous prompt sheet': promptSheetCode,
  'Lift to pay': liftToPayCode,
  'Frosted glass sound modal': glassModalCode,
  'Sidebar active state': sidebarCode,
  'Table column collapse': tableCode,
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

export type BlueprintGalleryCard = BlueprintCard & { code: Pick<MotionBlueprint['code'], 'html-css'> };
export const blueprintGalleryCards: BlueprintGalleryCard[] = blueprintCards.map(card => ({
  ...card,
  code: { 'html-css': blueprintBySlug.get(card.slug)!.code['html-css'] },
}));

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
