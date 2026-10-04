/* Run through agent-browser eval --stdin on the fixture produced by build-example-fixture.ts. */
(async () => {
  const wait = (ms = 60) => new Promise((resolve) => setTimeout(resolve, ms));
  const results = (window.exampleResults = []);
  const runtimeErrors = [];
  window.addEventListener('error', (event) =>
    runtimeErrors.push(event.message),
  );
  window.addEventListener('unhandledrejection', (event) =>
    runtimeErrors.push(String(event.reason)),
  );
  const cases = window.testCases ?? Object.keys(window.htmlExamples);
  function assert(condition, message) {
    if (!condition) throw new Error(message);
  }
  for (const target of window.testTarget
    ? [window.testTarget]
    : ['html-css', 'react-motion', 'shadcn']) {
    for (const slug of cases) {
      window.currentExample = target + '/' + slug;
      let frame;
      try {
        let doc = document;
        let root;
        if (target === 'html-css') {
          frame = document.createElement('iframe');
          frame.width = '640';
          frame.height = '480';
          const loaded = new Promise((resolve) => (frame.onload = resolve));
          frame.srcdoc = window.htmlExamples[slug];
          document.body.append(frame);
          await loaded;
          doc = frame.contentDocument;
          root = doc.body;
          frame.contentWindow.addEventListener('error', (event) =>
            runtimeErrors.push(slug + ': ' + event.message),
          );
        } else {
          window.mountExample(slug + '-' + target);
          await wait();
          root = document.querySelector('#root');
        }
        const win = doc.defaultView;
        const buttons = () => [...root.querySelectorAll('button')];
        const button = () => buttons()[0];
        const click = async (el) => {
          assert(el, 'Missing control');
          el.click();
          await wait();
        };
        const key = async (el, value, type = 'keydown') => {
          el.dispatchEvent(
            new win.KeyboardEvent(type, {
              key: value,
              bubbles: true,
              cancelable: true,
            }),
          );
          await wait();
        };
        const text = () => root.textContent;
        assert(root.childElementCount > 0, 'Empty component');
        switch (slug) {
          case 'sidebar-active-state': {
            const rows = [...root.querySelectorAll('.sidebar-row')];
            assert(rows.length === 6 && root.querySelectorAll('.sidebar-group').length === 2, 'Expected a compact playground menu');
            assert(![...root.querySelectorAll('.sidebar-heading')].some(heading => heading.textContent.includes('Layout')), 'Layout section remains');
            const active = () => rows.filter(row => row.dataset.active === 'true');
            const surface = root.querySelector('.active-sidebar');
            assert(parseFloat(win.getComputedStyle(surface).borderLeftWidth) === 0, 'Decorative left border remains');
            assert(surface.getBoundingClientRect().bottom - rows.at(-1).getBoundingClientRect().bottom <= 14, 'Sidebar leaves excess space below its menu');
            const dot = root.querySelector('.sidebar-dot');
            assert(root.querySelectorAll('.sidebar-dot').length === 1, 'Expected one shared dot');
            const center = el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; };
            const settledAt = row => assert(Math.abs(center(dot) - center(row)) < 2, 'Dot did not settle at row center');
            await wait(100);
            const original = center(dot), destination = center(rows.at(-1));
            await click(rows.at(-1));
            assert(rows.at(-1).getAttribute('aria-pressed') === 'true', 'Selection did not persist');
            if (!win.matchMedia('(prefers-reduced-motion:reduce)').matches) {
              const animation = dot.getAnimations().find(a => a.effect.target === dot);
              assert(animation, 'Missing dot path animation');
              animation.pause();
              const matrix = () => new win.DOMMatrixReadOnly(win.getComputedStyle(dot).transform);
              animation.currentTime = 50;
              const left = matrix();
              assert(left.m41 < -3, 'Dot did not pull left first');
              assert(Math.abs(center(dot) - original) < 2, 'Dot moved vertically before pulling left');
              animation.currentTime = 160;
              const middle = matrix(), moving = center(dot);
              assert(middle.m41 < -5, 'Vertical travel left the gutter');
              assert(moving > Math.min(original,destination) + 1 && moving < Math.max(original,destination) - 1, 'Dot did not travel through the gap');
              animation.currentTime = 250;
              assert(matrix().m41 < -5, 'Dot did not hold left before returning');
              animation.currentTime = 350;
              assert(matrix().m41 > middle.m41 + 1, 'Dot did not return right');
              settledAt(rows.at(-1));
              const incoming = rows.at(-1).querySelector('.sidebar-row-content');
              const tint = incoming.querySelector('.sidebar-label-color');
              assert(parseFloat(win.getComputedStyle(incoming).transitionDelay) === .26 && parseFloat(win.getComputedStyle(tint).transitionDelay) === .34, 'Incoming indent and color reveal did not stagger');
              assert(tint.getAttribute('aria-hidden') === 'true', 'Decorative color copy is exposed to assistive technology');
              const wipe = tint.getAnimations().find(a => a.effect.target === tint);
              assert(wipe, 'Missing left-to-right color reveal');
              wipe.pause(); wipe.currentTime = 380;
              const clip = win.getComputedStyle(tint).clipPath.match(/inset\(([^)]+)\)/)[1].split(/\s+/).map(parseFloat);
              assert(clip[1] > 0 && clip[1] < 100 && clip[3] === 0, 'Accent color did not reveal from the left edge');
              wipe.finish();
              animation.finish();
            }
            await wait(520); settledAt(rows.at(-1));
            assert(win.getComputedStyle(dot).backgroundColor === win.getComputedStyle(rows.at(-1).querySelector('.sidebar-label-color')).color, 'Dot did not adopt destination section color');
            rows[1].dispatchEvent(new win.PointerEvent(frame ? 'pointerenter' : 'pointerover', { pointerType: 'mouse', bubbles: true }));
            await wait(520);
            assert(active().length === 1 && active()[0] === rows[1], 'Hover did not move active state');
            settledAt(rows[1]);
            assert(root.querySelector('.sidebar-dot') === dot, 'Hover replaced the dot');
            rows[1].dispatchEvent(new win.PointerEvent(frame ? 'pointerleave' : 'pointerout', { pointerType: 'mouse', bubbles: true }));
            await wait(520);
            assert(active()[0] === rows.at(-1), 'Leaving did not restore selection');
            settledAt(rows.at(-1));
            rows[2].focus(); await wait();
            await key(rows[2], 'ArrowDown');
            assert(doc.activeElement === rows[3], 'ArrowDown did not move focus');
            assert(active()[0] === rows[3], 'Focus did not preview row');
            await key(rows[3], 'End');
            assert(doc.activeElement === rows.at(-1), 'End did not reach final row');
            await key(rows.at(-1), 'Home');
            assert(doc.activeElement === rows[0], 'Home did not reach first row');
            rows[0].blur();
            rows.forEach(row => row.dispatchEvent(new win.PointerEvent(frame ? 'pointerleave' : 'pointerout', { pointerType: 'mouse', bubbles: true })));
            await wait(520);
            assert(active().length === 1 && active()[0] === rows.at(-1), 'Blur did not restore selection');
            settledAt(rows.at(-1));
            for (const index of [1,4,2]) {
              rows[index].dispatchEvent(new win.PointerEvent(frame ? 'pointerenter' : 'pointerover', { pointerType: 'mouse', bubbles: true }));
              await wait(15);
            }
            await wait(520); settledAt(rows[2]);
            assert(root.querySelectorAll('.sidebar-dot').length === 1 && root.querySelector('.sidebar-dot') === dot, 'Rapid changes remounted the dot');
            const reducedRules = [...doc.styleSheets].flatMap(sheet => [...sheet.cssRules]).filter(rule => rule.media?.mediaText.includes('prefers-reduced-motion'));
            const media = reducedRules.map(rule => rule.media.mediaText);
            const originalMatchMedia = win.matchMedia.bind(win);
            win.matchMedia = query => { const result = originalMatchMedia(query); if(query.includes('prefers-reduced-motion'))Object.defineProperty(result, 'matches', { value:true }); return result; };
            reducedRules.forEach(rule => { rule.media.mediaText = 'all'; });
            rows.forEach(row => row.dispatchEvent(new win.PointerEvent(frame ? 'pointerleave' : 'pointerout', { pointerType: 'mouse', bubbles: true })));
            rows[2].focus(); await wait(30);
            settledAt(rows[2]);
            assert(dot.getAnimations().length === 0, 'Reduced motion still animates the shared dot');
            assert(win.getComputedStyle(rows[2].querySelector('.sidebar-row-content')).transitionDuration === '0s', 'Reduced motion still staggers the label');
            assert(win.getComputedStyle(rows[2].querySelector('.sidebar-label-color')).transitionDuration === '0s', 'Reduced motion still sweeps the color');
            win.matchMedia = originalMatchMedia;
            reducedRules.forEach((rule, i) => { rule.media.mediaText = media[i]; });
            assert(!root.querySelector('.sidebar-badge') && !/\bNew\b/.test(root.textContent), 'New badge remains');
            const themeBefore = doc.documentElement.getAttribute('data-theme');
            const paletteBefore = doc.documentElement.getAttribute('style');
            // Supply the same stage tokens the live preview receives from its host.
            for (const theme of ['dark','light']) {
              doc.documentElement.dataset.theme = theme;
              const colors = theme === 'dark' ? {bg:'#191c20',ink:'#edf0f4',muted:'#adb5c0',grid:'#343a44'} : {bg:'#fafaf8',ink:'#30332f',muted:'#686b65',grid:'#e5e5dc'};
              Object.entries(colors).forEach(([key,value]) => doc.documentElement.style.setProperty('--stage-'+key,value));
              await wait(520);
              const sidebar = root.querySelector('.active-sidebar');
              assert(win.getComputedStyle(sidebar).backgroundColor === (theme === 'dark' ? 'rgb(25, 28, 32)' : 'rgb(250, 250, 248)'), 'Sidebar surface did not follow theme');
              assert(win.getComputedStyle(rows[3]).color === (theme === 'dark' ? 'rgb(173, 181, 192)' : 'rgb(104, 107, 101)'), 'Inactive label did not follow theme');
              assert(win.getComputedStyle(dot).backgroundColor === (theme === 'dark' ? 'rgb(165, 184, 255)' : 'rgb(73, 100, 178)'), 'Dot did not retint on theme change');
              assert(dot.getAnimations().length === 0, 'Theme change replayed the dot path');
              settledAt(rows[2]);
            }
            if(themeBefore === null) delete doc.documentElement.dataset.theme;
            else doc.documentElement.setAttribute('data-theme',themeBefore);
            if(paletteBefore === null) doc.documentElement.removeAttribute('style');
            else doc.documentElement.setAttribute('style',paletteBefore);
            break;
          }
          case 'table-column-collapse': {
            if (frame) frame.width = '840';
            else { root.style.maxWidth = '840px'; root.style.width = '840px'; }
            await wait(460);
            const table = root.querySelector('.column-table');
            const cells = [...root.querySelectorAll('.column-cell')];
            const handle = root.querySelector('.column-resize');
            const heading = root.querySelector('.column-group-toggle');
            const body = root.querySelector('.column-group-body');
            const rect = el => el.getBoundingClientRect();
            const checkRows = () => {
              for (const row of root.querySelectorAll('.column-row')) {
                assert(Math.abs(row.offsetHeight - 40) < 1, 'Resize changed row height');
                const fields = [...row.querySelectorAll('.column-cell')].filter(el => Number(win.getComputedStyle(el).opacity) > 0.01);
                for (const field of fields) {
                  assert(rect(field).left >= rect(row).left - 1 && rect(field).right <= rect(row).right + 1, 'Cell escaped the row');
                  for (const other of fields) {
                    if (other === field) continue;
                    const a = rect(field), b = rect(other);
                    assert(!(a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1), 'Cells overlap');
                  }
                }
              }
            };
            await click(button()); await wait(460);
            assert(table.dataset.layout === 'compact', 'Narrow action did not fold columns');
            assert(Math.abs(table.offsetWidth - 440) < 2, 'Unexpected compact width');
            assert([...root.querySelectorAll('.column-cell')].every((cell, i) => cell === cells[i]), 'Cells remounted');
            checkRows();
            for (const firstRow of root.querySelectorAll('.column-row')) {
            const title = firstRow.querySelector('.column-title'), pr = firstRow.querySelector('.column-pr');
            assert(Math.abs(rect(pr).left - rect(title).right - 10) < 2, 'PR did not tuck directly beside its own title');
            assert(Math.abs(rect(pr).top - rect(title).top) < 2, 'PR moved to a second line');
            }
            assert(root.querySelector('.column-label').getAttribute('aria-hidden') === 'true', 'Hidden column exposed to assistive technology');
            await key(handle, 'End'); await wait(460);
            assert(table.dataset.layout === 'wide', 'End did not restore columns');
            checkRows();
            for (let i = 0; i < 6; i++) await key(handle, 'ArrowLeft');
            await wait(460);
            assert(table.dataset.layout === 'medium', 'Intermediate layout missing');
            checkRows();
            await click(heading); await wait(360);
            assert(heading.getAttribute('aria-expanded') === 'false' && body.getAttribute('aria-hidden') === 'true', 'Collapsed group accessibility state is wrong');
            assert(rect(body).height < 1, 'Collapsed group still occupies space');
            await click(heading); await wait(360);
            assert(rect(body).height > 100, 'Group did not restore');
            await key(handle, 'Home'); await wait(460); checkRows();
            await key(handle, 'End'); await key(handle, 'Home'); await key(handle, 'End'); await wait(460);
            assert(table.dataset.layout === 'wide', 'Rapid reversal left stale state');
            checkRows();
            break;
          }
          case 'gallery-focus-zoom': {
            const tiles = [...root.querySelectorAll('.focus-card')];
            const viewport = root.querySelector('.focus-viewport');
            const grid = root.querySelector('.focus-grid');
            const cover = () => root.querySelector('.focus-cover');
            const opened = () => cover() && !cover().hidden;
            const verifyCoverage = () => {
              const photo = cover().getBoundingClientRect(), area = viewport.getBoundingClientRect();
              for (const edge of ['left', 'right', 'top', 'bottom'])
                assert(Math.abs(photo[edge] - area[edge]) < 1, 'Photo does not cover 100% of gallery: ' + edge);
              assert(win.getComputedStyle(cover().querySelector('img')).objectFit === 'cover', 'Image does not use cover sizing');
            };
            await wait();
            tiles[0].dispatchEvent(new win.PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
            tiles[0].dispatchEvent(new win.PointerEvent('pointerenter', { pointerType: 'mouse' }));
            await wait(550);
            assert(tiles[0].getAttribute('aria-pressed') === 'true', 'Mouse preview did not open');
            assert(!opened(), 'Hover opened the cover view');
            tiles[0].dispatchEvent(new win.PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
            tiles[0].dispatchEvent(new win.PointerEvent('pointerleave', { pointerType: 'mouse' }));
            await wait();
            assert(tiles[0].getAttribute('aria-pressed') === 'false', 'Hover did not restore on leave');
            assert(Number(win.getComputedStyle(tiles[0]).zIndex) < 2, 'Leaving photo stays raised while shrinking');
            tiles[5].dispatchEvent(new win.PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
            tiles[5].dispatchEvent(new win.PointerEvent('pointerenter', { pointerType: 'mouse' }));
            await wait(100);
            tiles[5].dispatchEvent(new win.PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
            tiles[5].dispatchEvent(new win.PointerEvent('pointerleave', { pointerType: 'mouse' }));
            tiles[1].dispatchEvent(new win.PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
            tiles[1].dispatchEvent(new win.PointerEvent('pointerenter', { pointerType: 'mouse' }));
            await wait();
            assert(Number(win.getComputedStyle(tiles[1]).zIndex) > Number(win.getComputedStyle(tiles[5]).zIndex), 'Previous photo covers the newly hovered photo');
            tiles[1].dispatchEvent(new win.PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
            tiles[1].dispatchEvent(new win.PointerEvent('pointerleave', { pointerType: 'mouse' }));
            await wait(550);
            for (const tile of tiles) {
              await click(tile);
              assert(opened(), 'Click did not open photo cover');
              const first = cover().getBoundingClientRect(), area = viewport.getBoundingClientRect();
              assert(first.width < area.width - 1 && first.height < area.height - 1, 'Photo appeared at full size instead of growing');
              const photoStyle = win.getComputedStyle(cover().querySelector('img'));
              assert(win.getComputedStyle(cover()).opacity === '1' && photoStyle.opacity === '1' && photoStyle.filter === 'none', 'Expanding photo fades or blurs');
              await wait(80);
              const middle = cover().getBoundingClientRect();
              assert(middle.width > first.width && middle.height > first.height, 'Photo did not grow continuously');
              await wait(500);
              verifyCoverage();
              assert(cover().querySelector('img').src === tile.querySelector('img').src, 'Wrong photo opened');
              assert(tile.getAttribute('aria-expanded') === 'true', 'Open state is not exposed');
              assert(grid.inert, 'Covered grid remains interactive');
              assert(doc.activeElement === root.querySelector('.focus-close'), 'Close control did not receive focus');
              await click(root.querySelector('.focus-close'));
              assert(!opened() && !grid.inert, 'Close control did not restore grid');
              assert(doc.activeElement === tile, 'Focus did not return to original photo');
              assert(root.querySelectorAll('.focus-card').length === tiles.length, 'Original grid slots were removed');
            }
            viewport.scrollTop = viewport.scrollHeight;
            await wait();
            const scrollTop = viewport.scrollTop;
            await click(tiles[tiles.length - 1]);
            await wait(550);
            verifyCoverage();
            await key(root.querySelector('.focus-close'), 'Escape');
            assert(!opened(), 'Escape did not close photo cover');
            assert(viewport.scrollTop === scrollTop, 'Original scroll position was lost');
            break;
          }
          case 'music-player-hero-expansion': {
            const art = root.querySelector('.player-art');
            await click(button());
            assert(button().getAttribute('aria-expanded') === 'true', 'Player did not expand');
            assert(root.querySelector('.player-art') === art, 'Artwork was replaced during expansion');
            assert(root.querySelector('.player-details').getAttribute('aria-hidden') === 'false', 'Expanded details are hidden');
            await key(button(), 'Escape');
            assert(button().getAttribute('aria-expanded') === 'false', 'Escape did not collapse player');
            await wait(550);
            assert(Math.abs(root.querySelector('.hero-player').getBoundingClientRect().height - 76) < 2, 'Player did not return to mini geometry');
            await click(button());
            await wait(550);
            assert(Math.abs(root.querySelector('.hero-player').getBoundingClientRect().height - 340) < 2, 'Player did not reach expanded geometry');
            await click(button());
            break;
          }
          case 'weightless-toggle':
          case 'toggle-travel':
            await click(button());
            assert(
              button().getAttribute('aria-checked') === 'true',
              'Switch did not turn on',
            );
            await click(button());
            assert(
              button().getAttribute('aria-checked') === 'false',
              'Switch did not turn off',
            );
            break;
          case 'stacked-identity':
          case 'bookmark-outline-filled':
          case 'favorite-burst':
          case 'sun-moon':
            await click(button());
            assert(
              button().getAttribute('aria-pressed') === 'true',
              'Selection did not update',
            );
            break;
          case 'arrow-checkmark':
          case 'play-pause': {
            const old = [...root.querySelectorAll('path')]
              .map((p) => p.getAttribute('d'))
              .join('');
            await click(button());
            await wait(400);
            assert(
              button().getAttribute('aria-pressed') === 'true',
              'Morph state did not update',
            );
            assert(
              [...root.querySelectorAll('path')]
                .map((p) => p.getAttribute('d'))
                .join('') !== old,
              'Paths did not morph',
            );
            break;
          }
          case 'plus-close':
          case 'menu-close':
            await click(button());
            assert(
              button().getAttribute('aria-expanded') === 'true',
              'Disclosure did not open',
            );
            await click(button());
            assert(
              button().getAttribute('aria-expanded') === 'false',
              'Disclosure did not close',
            );
            break;
          case 'sideways-headline':
            await click(button());
            assert(
              /Resume/.test(button().textContent),
              'Marquee did not pause',
            );
            await click(button());
            assert(
              /Pause/.test(button().textContent),
              'Marquee did not resume',
            );
            break;
          case 'quiet-loader':
            assert(
              root.querySelector('[role="status"]'),
              'Missing loading status',
            );
            break;
          case 'map-detail-sheet':
            await click(button());
            assert(
              button().getAttribute('aria-expanded') === 'true',
              'Sheet did not open',
            );
            await click(
              buttons().find((b) => /Close details/.test(b.textContent)),
            );
            assert(
              button().getAttribute('aria-expanded') === 'false',
              'Sheet did not close',
            );
            break;
          case 'morphing-tabs':
          case 'segmented-control-indicator': {
            const tabs = [...root.querySelectorAll('[role="tab"]')];
            await key(tabs[0], 'ArrowRight');
            assert(
              tabs[1].getAttribute('aria-selected') === 'true',
              'Arrow key did not select next tab',
            );
            assert(
              doc.activeElement === tabs[1],
              'Tab focus did not follow selection',
            );
            assert(/Notes content/.test(text()), 'Tab panel did not change');
            break;
          }
          case 'signal-toast':
            await click(button());
            assert(
              /Ready to share|Project published/.test(text()),
              'Toast did not appear',
            );
            break;
          case 'progress-narrative':
            await click(button());
            await wait(3900);
            assert(
              /Current step: Publish/.test(text()),
              'Sequence did not finish',
            );
            break;
          case 'button-press-and-release':
            {
              const before = window.calls.length;
              await click(button());
              assert(
                target === 'html-css'
                  ? /Action received/.test(text())
                  : window.calls.length > before,
                'Action callback missing',
              );
            }
            break;
          case 'input-focus-ring':
            root.querySelector('input').focus();
            await wait(200);
            assert(
              doc.activeElement === root.querySelector('input'),
              'Input not focusable',
            );
            break;
          case 'inline-validation-shake': {
            await click(button());
            const input = root.querySelector('input');
            assert(
              input.getAttribute('aria-invalid') === 'true',
              'Invalid field not marked',
            );
            assert(
              /Enter a valid email/.test(text()),
              'Validation message missing',
            );
            Object.getOwnPropertyDescriptor(
              win.HTMLInputElement.prototype,
              'value',
            ).set.call(input, 'alex@example.com');
            input.dispatchEvent(new win.Event('input', { bubbles: true }));
            await click(button());
            assert(
              /Email format accepted/.test(text()),
              'Valid field did not pass',
            );
            break;
          }
          case 'checkbox-path-draw':
            await click(button());
            assert(
              button().getAttribute('aria-checked') === 'true',
              'Checkbox not checked',
            );
            break;
          case 'pointer-origin-ripple':
            await click(button());
            assert(root.querySelector('button span'), 'Ripple not created');
            break;
          case 'count-change-flip':
            await click(button());
            await wait(350);
            assert(/13/.test(text()), 'Count did not increment');
            break;
          case 'press-to-hold-progress':
          case 'long-press-radial-progress':
            await key(button(), ' ');
            await key(button(), ' ', 'keyup');
            await wait(950);
            assert(!button().disabled, 'Early release committed');
            await key(button(), ' ');
            await wait(950);
            assert(
              button().disabled && /Confirmed\./.test(text()),
              'Full hold did not commit',
            );
            break;
          case 'copy-confirmation':
            Object.defineProperty(win.navigator, 'clipboard', {
              configurable: true,
              value: { writeText: async () => {} },
            });
            await click(button());
            assert(/Copied to clipboard/.test(text()), 'Copy success missing');
            Object.defineProperty(win.navigator, 'clipboard', {
              configurable: true,
              value: {
                writeText: async () => {
                  throw new Error('denied');
                },
              },
            });
            await click(button());
            assert(
              /Copy failed/.test(text()),
              'Copy failure reported as success',
            );
            break;
          case 'drag-handle-pickup':
            await key(button(), ' ');
            assert(
              button().getAttribute('aria-pressed') === 'true',
              'Keyboard pickup failed',
            );
            await key(button(), 'ArrowRight');
            await key(button(), 'Escape');
            assert(
              button().getAttribute('aria-pressed') === 'false',
              'Pickup cancellation failed',
            );
            break;
          case 'drag-and-drop-landing-zone': {
            const transfer = new win.DataTransfer();
            button().dispatchEvent(
              new win.DragEvent('dragstart', {
                bubbles: true,
                dataTransfer: transfer,
              }),
            );
            const zone =
              target === 'html-css'
                ? root.querySelector('.drop-zone')
                : button().nextElementSibling;
            zone.dispatchEvent(
              new win.DragEvent('dragover', {
                bubbles: true,
                cancelable: true,
                dataTransfer: transfer,
              }),
            );
            await wait();
            assert(
              /Release to move here/.test(text()),
              'Compatible drag not accepted',
            );
            zone.dispatchEvent(
              new win.DragEvent('drop', {
                bubbles: true,
                cancelable: true,
                dataTransfer: transfer,
              }),
            );
            await wait();
            assert(/Item moved\./.test(text()), 'Drop did not move item');
            break;
          }
          case 'swipe-action-reveal':
            await click(buttons().find((b) => b.textContent === 'Actions'));
            assert(
              root.querySelector('[aria-expanded="true"]'),
              'Actions did not reveal',
            );
            await click(buttons().find((b) => b.textContent === 'Remove'));
            assert(
              /Sample row removed\./.test(text()),
              'Remove did not update sample',
            );
            await click(buttons().find((b) => /Restore/.test(b.textContent)));
            assert(
              root.querySelector('[aria-expanded="false"]'),
              'Restore did not reset row',
            );
            break;
          case 'magnetic-editorial':
          case 'magnetic-cta':
          case 'cursor-magnet-label': {
            const surface = button().parentElement;
            const box = surface.getBoundingClientRect();
            surface.dispatchEvent(
              new win.PointerEvent('pointermove', {
                bubbles: true,
                pointerType: 'mouse',
                clientX: box.right - 4,
                clientY: box.top + 4,
              }),
            );
            await wait(250);
            assert(
              win.getComputedStyle(button()).transform !== 'none',
              'Magnetic displacement missing',
            );
            break;
          }
          case 'hover-underline-travel':
            root.querySelector('a').focus();
            assert(
              doc.activeElement === root.querySelector('a'),
              'Link not keyboard focusable',
            );
            break;
          default:
            throw new Error('No behavioral check for ' + slug);
        }
        results.push({ slug, target, pass: true });
      } catch (error) {
        results.push({ slug, target, pass: false, error: error.message });
      } finally {
        frame?.remove();
      }
    }
  }
  return {
    checked: results.length,
    passed: results.filter((r) => r.pass).length,
    failures: results.filter((r) => !r.pass),
    runtimeErrors,
  };
})();
