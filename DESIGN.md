# Motion Blueprint design

A developer browses references beside an editor, then inspects a single interaction. The page stays quiet so differences between specimens are easy to see.

- Use one system sans-serif family, with monospace for source and durations.
- Keep the blue identity in the mark, focus indicators, and motion specimens. Use neutral page surfaces in light and dark themes.
- Put the library within the first desktop viewport. Avoid a promotional hero, floating decoration, and page-entry choreography.
- Use a four-, three-, two-, then one-column masonry catalogue. Give specimens stable landscape, square, or portrait proportions and place each card in the shortest column. Preserve source order for keyboard navigation.
- Animate specimens on hover or keyboard focus. Ordinary navigation and filtering should respond immediately.
- Every saved item is keyed by slug and stored in the current browser. Surface storage failures without blocking browsing.
- Use one interactive inspector. Capture animation tracks from the working example itself. Rows identify animated elements and properties, not invented phase counts or spring counts.
- Keep the playground compact: one canvas toolbar, quiet playback controls, an inline time readout, and colored tracks with easing curves. Omit decorative badges, redundant status copy, and repeated timing labels. Show playback controls after capture and timing details on track selection. The entire playground inherits the site palette and light/dark theme. Zoom preserves the current interaction; Fit keeps larger examples inside the canvas.
- Keep studio motion tied to control feedback. Respect reduced motion throughout.
- Open gallery previews with a shared visual transition into the playground. On desktop, keep the canvas and timeline in the left column and scroll the header, source, and breakdown in the right column. Stack these on smaller screens. Preserve filters, scroll position, and focus on return.
- Library cards and the playground use the same live document, with a stable internal viewport and a shared solid background. Keep each document mounted above the routes so zooming changes its position and scale without replacing its rendering or losing interaction state. Load catalogue documents near the viewport and align them with their visible slots, including clipping inside the scrollable sidebar.
- Fit specimens into 88% of the shared viewport, with up to 8× magnification for small controls. Keep the same fit in cards and the playground, and outline gallery canvases with a subtle 1px theme border.
- Library focus follows Gallery focus zoom: lift the active preview, soften nearby specimens, and expand the live canvas without stretching it. Close or Escape returns the current playground appearance to the original card. Let an open specimen consume Escape before closing the playground. Disable focus effects and travel for reduced motion.
- The content sidebar enters from 40px to the right over 360ms, beginning 160ms after opening. It leaves to the right over 220ms on return. Use the same ease-out as the preview and disable movement for reduced motion.
- Scrubbing and replay inspect captured visual effects without repeating application side effects. Playback speed changes inspection only; report the actual effect duration, delay, and easing.
- Use the same geometry in previews and implementation examples. Identify stylesheet-only tabs.
- Preserve keyboard focus, arrow-key code tabs, an accessible timeline slider, and reduced-motion alternatives.

The three stylesheets separate page UI, motion specimens, and workbench layout. Shared colors and typography come from the tokens in `app/globals.css`.
