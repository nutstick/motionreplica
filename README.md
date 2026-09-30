# Motion Blueprint

A catalogue of 22 interface-motion studies with timeline previews, motion specifications, recreation prompts, and code examples. Browse, search, filter, or save references locally in your browser. New studies include a gallery focus zoom inspired by Harsh Singh, a music player that expands around persistent album artwork, inspired by zero (@twoclipping). The same catalogue is available to coding agents over MCP.

## Run

Requires Bun 1.3.6 or newer.

```sh
bun install
bun run dev
```

Open [localhost:3000](http://localhost:3000). The website renders the catalogue directly from `lib/blueprints.ts`; it does not require SQLite or a client-side catalogue fetch.

## Vercel deployment

Connect `nutstick/motion-blueprint` in the existing Vercel project's **Settings → Git** (or import the repository as a new project). Use the repository root (`.`) and `main` as the production branch. `vercel.json` selects Next.js, installs dependencies from the committed Bun lockfile, and runs the production build. Leave the output directory at the framework default.

The website needs no environment variables or database. `.vercel/` remains local and ignored; Git integration is configured in Vercel, not stored in this repository. The current MCP server is local-only and is not deployed as a remote endpoint by this configuration.

The build includes saved-motion verification and rejects stale takes. Generated particle coordinates use fixed decimal precision so source hashes stay stable across JavaScript runtimes. After changing an example or the preview document, regenerate and commit the saved takes before deploying.

## Code coverage

All 22 studies have pattern-specific implementations across HTML/CSS, SCSS, React Motion, shadcn, and React Native Reanimated. One interactive inspector runs the HTML example and loads a saved, representative motion take immediately. Each timeline row identifies an animated element and its properties. Replay, slow playback, and scrubbing use the saved keyframes without repeating the action. Live interaction updates the playhead without rediscovering or measuring tracks. Select a row to see its duration, delay, and easing. Pointer-dependent effects use a representative gesture for inspection while the live example remains responsive to real input. SCSS tabs contain styles and use the HTML tab’s markup and event handling.

Examples are local demonstrations: connect their state and callbacks to your application. Native examples require React Native Reanimated; SVG examples also require `react-native-svg`. Native sources are syntax checked, but have not been run in a simulator. Token estimates describe approximate prompt and source sizes, not predicted model usage or savings.

## Saved motion takes

`lib/generated/motion-takes.json` is generated from the same HTML/CSS/JavaScript and preview document used by the playground. No animation timings or easing values are duplicated by hand. It stores selectors, keyframes, timing, and temporary visual markup. Palette-dependent colors remain CSS token references, and replay never fires the example’s actions.

After editing an example or the preview document, run the dev server and regenerate with the `agent-browser` CLI installed:

```sh
bun run motion:generate
bun run test:motion
```

Set `MOTION_PREVIEW_URL` if the dev server is not on port 3000. Set `MOTION_BLUEPRINT_SLUG` to regenerate only one blueprint while preserving the other saved takes. Generation uses a separate browser session and runs representative gestures in disposable iframes. It simulates the copy button’s visual state without touching the clipboard. Saved takes are versioned with the source; the prebuild check rejects missing or stale takes. Ordinary page loads never regenerate them.

## MCP

```sh
bun run mcp
```

The `premcp` script seeds SQLite from the same source catalogue before starting the stdio server. Four read-only tools are available:

- `search_motion_blueprints`
- `get_motion_blueprint`
- `get_motion_code`
- `motion_blueprint_status`

Add this to your MCP client configuration, replacing `cwd` with this project's absolute path:

```json
{
  "mcpServers": {
    "motion-blueprint": {
      "command": "bun",
      "args": ["run", "mcp"],
      "cwd": "/absolute/path/to/Animation Library"
    }
  }
}
```

SQLite uses `blueprints` and `blueprint_code` tables. Set `MOTION_BLUEPRINT_DB` to use another database file. Run `bun run db:seed` to refresh an existing database manually.

## Verification

```sh
bun run typecheck
bun run test:catalogue
bun run test:web-examples
bun run test:mcp
bun run build
```

The catalogue check requires dedicated implementations, unique route slugs, and valid generated TSX/JavaScript syntax. The web-example check typechecks all React and shadcn snippets against the installed React/Motion versions, using native-element props for the app-owned shadcn components. The MCP test checks every record and all code examples against the website source, plus category searches, result limits, and missing-record handling. The build prerenders all blueprint pages.

For isolated browser checks:

```sh
bun scripts/build-example-fixture.ts
```

Open the printed local HTML path in a browser, then evaluate `scripts/check-browser-examples.js` in that page. It exercises all HTML, React, and shadcn examples: toggles, disclosures, keyboard tabs, validation, clipboard success/failure, drag pickup, swipe actions, and other pattern-specific behavior. Set `window.testTarget` to `html-css`, `react-motion`, or `shadcn` to run a smaller batch. The shadcn fixture uses native button/input adapters; application-specific shadcn styling is not covered.

The unified inspector has a separate browser regression check: open `/blueprints/weightless-toggle` and evaluate `scripts/check-motion-inspector.js`. It checks immediate scrubbing, stable timeline width, pause/resume, zoom, theme changes, reset, and zero animation-discovery calls during live interaction. With the dev server running, `bun scripts/check-precomputed-motion.ts` verifies pre-interaction replay and unchanged action state across all 22 examples.

## Structure

- `app/_components/blueprint-library.tsx`: search, category filters, and local bookmarks.
- `app/blueprints/[slug]/page.tsx`: one catalogue-driven route for all studies.
- `app/blueprints/_components/`: separate page, preview workbench, timeline, and code-tab components.
- `app/globals.css`: theme tokens and catalogue layout.
- `app/previews.css`: motion specimens and keyframes.
- `app/workbench.css`: detail-page and inspector layout.
- `lib/blueprints.ts` and `studies.js`: catalogue content and implementation registry.
- `lib/implementations/`: dedicated source examples grouped by interaction.
- `lib/icon-shapes.ts`: shared SVG geometry for previews and copied examples.
- `mcp/server.ts` and `lib/db.ts`: MCP transport and seeded SQLite catalogue.

`index.html` is the original standalone prototype, retained as a historical reference. Next.js does not serve it. New product work belongs in `app/`.
