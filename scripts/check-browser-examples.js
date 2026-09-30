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
          case 'gallery-focus-zoom': {
            const tiles = buttons();
            const viewport = root.querySelector('.focus-viewport');
            const selected = () => tiles.filter(tile => tile.getAttribute('aria-pressed') === 'true');
            await wait();
            for (const tile of tiles) {
              const originalWidth = tile.offsetWidth;
              await click(tile);
              await wait(550);
              assert(selected().length === 1 && selected()[0] === tile, 'Photo selection is not exclusive');
              const bounds = tile.getBoundingClientRect(), frame = viewport.getBoundingClientRect();
              assert(bounds.width > originalWidth, 'Photo did not enlarge');
              assert(bounds.left >= frame.left + 10 && bounds.right <= frame.right - 10, 'Photo is clipped horizontally');
              assert(bounds.top >= frame.top + 10 && bounds.bottom <= frame.bottom - 10, 'Photo is clipped vertically');
              assert(win.getComputedStyle(tiles.find(item => item !== tile)).opacity < 1, 'Surrounding photos did not dim');
              assert(tile.querySelector('img') && root.querySelectorAll('.focus-card').length === tiles.length, 'Grid slots were removed');
              await key(tile, 'Escape');
              assert(selected().length === 0, 'Escape did not restore photos');
              await wait(550);
            }
            await click(tiles[0]);await click(tiles[0]);
            assert(selected().length === 0, 'Second activation did not restore photo');
            tiles[1].dispatchEvent(new win.PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
            tiles[1].dispatchEvent(new win.PointerEvent('pointerenter', { pointerType: 'mouse' }));
            await wait();
            assert(selected()[0] === tiles[1], 'Mouse preview did not open after restoring a held photo');
            tiles[1].dispatchEvent(new win.PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse' }));
            tiles[1].dispatchEvent(new win.PointerEvent('pointerleave', { pointerType: 'mouse' }));
            await wait();
            assert(selected().length === 0, 'Mouse preview did not restore on leave');
            await click(tiles[2]);
            viewport.dispatchEvent(new win.Event('scroll'));
            await wait();
            assert(selected().length === 0, 'Scrolling did not restore photo');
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
