# Motion Blueprint design

A developer browses references beside an editor, then inspects a single interaction. The page stays quiet so differences between specimens are easy to see.

- Use one system sans-serif family, with monospace for source and durations.
- Keep the blue identity in the mark, focus indicators, and motion specimens. Use neutral page surfaces in light and dark themes.
- Put the library within the first desktop viewport. Avoid a promotional hero, floating decoration, and page-entry choreography.
- Use a predictable four-, three-, two-, then one-column catalogue. Card height follows its content; reading order stays in rows.
- Animate specimens on hover or keyboard focus. Ordinary navigation and filtering should respond immediately.
- Every saved item is keyed by slug and stored in the current browser. Surface storage failures without blocking browsing.
- Use one interactive inspector. Capture animation tracks from the working example itself. Rows identify animated elements and properties, not invented phase counts or spring counts.
- Keep the playground compact: one canvas toolbar, quiet playback controls, an inline time readout, and colored tracks with easing curves. Omit decorative badges, redundant status copy, and repeated timing labels. Show playback controls after capture and timing details on track selection. The entire playground inherits the site palette and light/dark theme. Zoom preserves the current interaction; Fit keeps larger examples inside the canvas.
- Keep studio motion tied to control feedback. Respect reduced motion throughout.
- Scrubbing and replay inspect captured visual effects without repeating application side effects. Playback speed changes inspection only; report the actual effect duration, delay, and easing.
- Use the same geometry in previews and implementation examples. Identify stylesheet-only tabs.
- Preserve keyboard focus, arrow-key code tabs, an accessible timeline slider, and reduced-motion alternatives.

The three stylesheets separate page UI, motion specimens, and workbench layout. Shared colors and typography come from the tokens in `app/globals.css`.
