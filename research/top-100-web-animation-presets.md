# Top 100 Web Animation Presets

## What this is

This is the first curated content backlog for Motion Library. The ranking favors a pattern's usefulness in real web interfaces, repeatability across products, accessible fallback, and ability to run smoothly with CSS, the Web Animations API, Motion, GSAP, or Canvas.

It is not a popularity ranking of Dribbble shots. Dribbble is the visual reference pool; every library entry should be independently rebuilt with original code and assets.

## Research signals

The current popular Dribbble Animation, Web Design, and Product Design feeds heavily feature animated SaaS landings, data dashboards, dashboard cards, navigation states, 3D surfaces, and product storytelling. Representative reference studies include [XRS trading landing page](https://dribbble.com/shots/27613363-XRS-Prop-Trading-Platform-Landing-Page), [Leave Management draggable cards](https://dribbble.com/shots/27612617-Leave-Management-Draggable-Cards), [FlowMail motion design](https://dribbble.com/shots/27610547-FlowMail-Automation-SaaS-Application-with-Smooth-Motion-Design), [F1 racing telemetry](https://dribbble.com/shots/27612875-F1-Racing-Mobile-App), [3D food-ordering UI](https://dribbble.com/shots/27612524-Peppes-Pizza-Food-Delivery-Mobile-App-3D-UI-Animation), and [Switch States](https://dribbble.com/shots/27610273-Switch-States). Browse the live source feeds: [Animation](https://dribbble.com/shots/popular/animation), [Web Design](https://dribbble.com/shots/popular/web-design), and [Product Design](https://dribbble.com/shots/popular/product-design).

## Default stack labels

- **CSS**: transitions, keyframes, SVG, or native browser APIs. No runtime dependency.
- **Motion**: React Motion, for stateful, gesture, or layout motion.
- **GSAP**: scroll sequences and highly choreographed timelines.
- **Canvas/WebGL**: only when visual detail cannot be produced efficiently with DOM and CSS.

## Required implementation workflow

Every study follows this loop before it is published:

1. **Inspect frame by frame.** Capture the reference at meaningful moments: resting state, trigger, anticipation, peak movement, settle, and exit.
2. **Map the motion.** Record the moving elements, distances, opacity, scale, transform origin, sequence, duration, and easing or spring behavior. Write down what the motion communicates.
3. **Write the replication prompt.** Describe the target precisely enough for a developer or coding agent to recreate it without the source material. Include the visual constraints, timing, interaction trigger, and reduced-motion behavior.
4. **Reimplement in three targets.** Build original HTML + CSS, React Motion, and React Native Reanimated versions from the same motion specification.
5. **Test and iterate.** Compare the recreation to the reference at the same timestamps, check interaction and reduced-motion behavior, then revise the prompt and implementation until the important movement matches.
6. **Publish four tabs.** Each completed study exposes **Prompt**, **HTML + CSS**, **React**, and **React Native**. The prompt is a first-class artifact, not a hidden production note.

### Minimum study record

- Reference URL and usage permission or research attribution
- Frame notes and motion intent
- Trigger and completion criteria
- Duration, easing curve or spring parameters
- Replication prompt
- Four implementation tabs
- Desktop, touch, and `prefers-reduced-motion` test results

## 1–20: Interaction fundamentals

| Rank | Preset | Default | Why it earns a place |
|---:|---|---|---|
| 1 | Button press and release | CSS | Gives every primary action clear physical feedback. |
| 2 | Toggle travel | CSS | Makes an on/off state understandable at a glance. |
| 3 | Segmented-control indicator | CSS | Connects adjacent selected views without a jump cut. |
| 4 | Input focus ring | CSS | Directs attention while preserving accessible keyboard feedback. |
| 5 | Inline validation shake | CSS | Signals a fix is needed without a disruptive alert. |
| 6 | Checkbox path draw | SVG/CSS | A satisfying confirmation for completed tasks. |
| 7 | Favorite burst | CSS | Adds personality to a reversible save action. |
| 8 | Pointer-origin ripple | CSS | Locates a tap or click in touch-friendly interfaces. |
| 9 | Icon state morph | SVG/Motion | Keeps related actions visually continuous. |
| 10 | Count change flip | Motion | Makes a changed quantity or score easy to notice. |
| 11 | Press-to-hold progress | CSS | Explains a destructive or commitment action before it completes. |
| 12 | Copy-to-clipboard confirmation | CSS | Provides brief feedback close to the copied value. |
| 13 | Drag handle pickup | Motion | Distinguishes a draggable object from static content. |
| 14 | Drag-and-drop landing zone | Motion | Makes a valid drop target discoverable and forgiving. |
| 15 | Long-press radial progress | CSS | A compact mobile-web alternative to accidental destructive taps. |
| 16 | Swipe action reveal | Motion | Exposes secondary list actions without adding permanent buttons. |
| 17 | Magnetic CTA | Motion | A restrained, optional discovery flourish for portfolio or campaign work. |
| 18 | Cursor magnet label | CSS | Gives desktop-only action labels a tactile cue. |
| 19 | Hover underline travel | CSS | Adds direction to navigation and editorial links. |
| 20 | Image hotspot pulse | CSS | Calls attention to a meaningful interactive region. |

## 21–40: Feedback, forms, and overlays

| Rank | Preset | Default | Why it earns a place |
|---:|---|---|---|
| 21 | Toast arrival and exit | Motion | Confirms background work without blocking the next task. |
| 22 | Undo toast countdown | CSS | Gives a deletion a short, clear recovery path. |
| 23 | Inline success replacement | Motion | Replaces a submitted form state without a page jump. |
| 24 | Submit-button loading state | CSS | Prevents duplicate submissions while keeping the action in context. |
| 25 | Progress bar with settle | CSS | Makes measurable waiting feel honest and calm. |
| 26 | Skeleton shimmer | CSS | Preserves perceived structure during slower loads. |
| 27 | Empty-state entrance | CSS | Helps a first-use view feel intentional rather than broken. |
| 28 | File-upload progress and success | Motion | Makes an asynchronous transfer legible. |
| 29 | Multi-step form transition | Motion | Maintains continuity between form steps. |
| 30 | Password-strength meter | CSS | Explains changing input quality in real time. |
| 31 | Field-label float | CSS | Saves space while retaining an always-visible label. |
| 32 | Form-section disclosure | CSS | Reveals only the next required portion of a long workflow. |
| 33 | Dropdown surface arrival | CSS | Shows that a menu belongs to its trigger. |
| 34 | Tooltip lift and fade | CSS | Adds context without stealing focus. |
| 35 | Popover-origin scale | CSS | Keeps compact controls spatially connected. |
| 36 | Modal scrim and content enter | Motion | Establishes focus and a reliable return path. |
| 37 | Side-sheet slide and dim | Motion | Supports inspect-and-return product workflows. |
| 38 | Bottom-sheet detent | Motion | Fits mobile web and narrow screens with touch-friendly behavior. |
| 39 | Command-palette result swap | Motion | Makes keyboard navigation fast and visually stable. |
| 40 | Permission preflight reveal | CSS | Explains why a browser permission is needed before requesting it. |

## 41–60: Navigation and layout transitions

| Rank | Preset | Default | Why it earns a place |
|---:|---|---|---|
| 41 | Tab-panel crossfade | CSS | Softens view changes without delaying navigation. |
| 42 | Tab underline glide | CSS | Clarifies selection in a dense horizontal control. |
| 43 | Navigation active-pill travel | CSS | Preserves orientation when moving between app sections. |
| 44 | Mobile-menu open and close | CSS | Gives the menu a clear contained state. |
| 45 | Mega-menu column reveal | CSS | Helps a large navigation surface feel organized. |
| 46 | Accordion height transition | CSS | Makes progressive disclosure understandable. |
| 47 | Expandable-card detail | Motion | Reveals more context without a harsh route change. |
| 48 | Shared-element route transition | View Transitions/Motion | Maintains identity while moving from a card to a detail page. |
| 49 | Page crossfade | View Transitions | A dependable baseline for route change continuity. |
| 50 | Page mask reveal | View Transitions | Adds deliberate character to brand and portfolio navigation. |
| 51 | List insertion | Motion | Lets users see exactly where new content entered. |
| 52 | List removal collapse | Motion | Prevents the surrounding list from appearing to teleport. |
| 53 | Reorder layout spring | Motion | Makes a moved item and its consequences obvious. |
| 54 | Table-row expansion | CSS | Supports dense product data without a route change. |
| 55 | Split-pane resize settle | CSS | Provides confidence after resizing workspace panels. |
| 56 | Carousel slide with drag | Motion | Lets people browse visual collections at their own pace. |
| 57 | Before-and-after comparison drag | CSS/Motion | Communicates a visual difference directly. |
| 58 | Image-gallery thumbnail transition | Motion | Connects a chosen thumbnail to the large media state. |
| 59 | Card-stack fan | Motion | Useful for collections, saved items, and choice interfaces. |
| 60 | Kanban column handoff | Motion | Makes a workflow-stage change feel intentional. |

## 61–80: Scroll, content, and data motion

| Rank | Preset | Default | Why it earns a place |
|---:|---|---|---|
| 61 | Section reveal | CSS | A subtle way to pace long content. |
| 62 | Staggered list reveal | CSS | Gives a new group a readable order, when used sparingly. |
| 63 | Scroll progress indicator | CSS/JS | Helps readers orient themselves in a long article or story. |
| 64 | Sticky-scene transition | GSAP/CSS | Keeps an important explanation in view while context changes. |
| 65 | Scroll-linked image mask | CSS | Makes editorial images feel integrated with their story. |
| 66 | Horizontal scroll gallery | CSS/JS | Supports a sequence of visual references without an auto-advancing carousel. |
| 67 | Parallax depth layers | CSS | Adds depth when the layers serve the content. |
| 68 | Scroll-driven text highlight | CSS | Tracks reading progress through an explanation. |
| 69 | Scroll chapter handoff | GSAP | Supports product walkthroughs and case studies. |
| 70 | Reveal-once hero composition | CSS | Creates a strong first impression without repeated page effects. |
| 71 | Number count-up | Motion | Gives changed metrics a legible moment of emphasis. |
| 72 | Bar-chart growth | Motion | Establishes chart values without overwhelming the reader. |
| 73 | Line-chart path draw | SVG/Motion | Introduces a trend in a predictable visual order. |
| 74 | Donut-chart segment reveal | SVG/Motion | Separates proportions without relying only on color. |
| 75 | Live-data value flash | CSS | Shows a changed dashboard value without a distracting animation loop. |
| 76 | Filtered-results reflow | Motion | Explains what a filter removed and retained. |
| 77 | Sort-direction transition | Motion | Keeps a table or list rearrangement comprehensible. |
| 78 | Timeline marker travel | CSS | Makes a sequence feel active while staying scannable. |
| 79 | Map marker focus | CSS/Motion | Directs attention to a selected place or route. |
| 80 | Cursor crosshair and tooltip | Canvas/SVG | Makes dense charts easier to read precisely. |

## 81–100: Brand, ambient, and advanced studies

| Rank | Preset | Default | Why it earns a place |
|---:|---|---|---|
| 81 | Word-by-word headline reveal | CSS | Gives a launch or campaign message deliberate pacing. |
| 82 | Character scramble | Motion | Suits technical or playful labels in small doses. |
| 83 | Typewriter label | CSS | Works for short system messages and terminal-like surfaces. |
| 84 | Text marquee | CSS | Adds an active edge to editorial and brand layouts. |
| 85 | SVG logo path draw | SVG | Creates a lightweight, original identity reveal. |
| 86 | SVG icon loading loop | SVG/CSS | Gives loading a brand-specific but low-cost treatment. |
| 87 | Image clip-path reveal | CSS | A strong way to introduce a featured image. |
| 88 | Image distortion on hover | WebGL | A premium portfolio effect, best kept optional. |
| 89 | Cursor spotlight | CSS | Helps focus visual browsing on desktop. |
| 90 | Pointer trail | Canvas | A creative-coding study rather than a default product pattern. |
| 91 | Ambient orbit field | CSS | Adds calm dimensional motion behind a hero or empty state. |
| 92 | Mesh-gradient drift | CSS | A restrained ambient background for a spacious surface. |
| 93 | Particle attraction field | Canvas | A visual-research piece for playful discovery experiences. |
| 94 | Blob morph | SVG | An organic brand accent that remains vector-friendly. |
| 95 | 3D perspective card | CSS | Adds physical depth to a featured product or media tile. |
| 96 | 3D card flip | CSS | Useful for compact reveal interactions when front/back meaning is clear. |
| 97 | 3D object rotation | WebGL | A showcase pattern for a product with real 3D content. |
| 98 | WebGL liquid reveal | WebGL | A high-cost, opt-in transition for creative sites. |
| 99 | Theme-change crossfade | View Transitions | Prevents a dark or light theme switch from feeling abrupt. |
| 100 | First-run walkthrough spotlight | CSS/Motion | Guides a new user through the first important task. |

## Curation rules for implementation

1. Every preset gets a static first frame and a `prefers-reduced-motion` version.
2. Prefer transforms and opacity. Avoid animating layout properties unless the pattern is specifically a measured layout transition.
3. Every entry includes trigger, duration, easing or spring settings, performance notes, and at least one implementation.
4. CSS is the baseline; React Motion, GSAP, Canvas, and WebGL are opt-in based on the pattern's real needs.
5. A Dribbble shot can be credited as a visual reference, but every library preview, code sample, and asset is original.
