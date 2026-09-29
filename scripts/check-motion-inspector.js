/* Run with agent-browser eval --stdin on /blueprints/weightless-toggle. */
(async () => {
  const wait = (ms = 80) => new Promise((resolve) => setTimeout(resolve, ms));
  const assert = (value, message) => {
    if (!value) throw new Error(message);
  };
  assert(
    location.pathname.endsWith('/weightless-toggle'),
    'Open the Weightless toggle page first.',
  );
  const results = [];
  for (const zoom of [1, 2]) {
    [...document.querySelectorAll('button')]
      .find((button) => button.textContent === 'Reset demo')
      .click();
    await wait(400);
    assert(document.querySelector('.capture-play') && !document.querySelector('.capture-play').disabled, 'Saved tracks must enable replay before interaction.');
    const frame = document.querySelector('iframe');
    const doc = frame.contentDocument;
    // Saved authored dimensions must work at both preview zoom levels.
    doc.documentElement.style.zoom = String(zoom);
    frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('resize'));
    await wait();
    const control = doc.querySelector('[role="switch"]');
    const thumb = doc.querySelector('.toggle__thumb');
    assert(
      document.querySelector('.capture-disclosure').textContent.trim() === '2',
      'Expected thumb and track-color effects.',
    );
    const disclosure = document.querySelector('.capture-disclosure');
    if (disclosure.getAttribute('aria-expanded') === 'true') {
      disclosure.click();
      await wait(400);
    }
    assert(document.querySelectorAll('.capture-overlay-curve path').length === 2,
      'Collapsed dock must overlay both captured curves.');
    assert(!document.querySelector('.captured-track'),
      'Track rows must start hidden.');
    const slider = document.querySelector('.captured-seek input');
    async function seek(value) {
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        'value',
      ).set.call(slider, String(value));
      slider.dispatchEvent(new Event('input', { bubbles: true }));
      await wait();
      return new DOMMatrix(
        frame.contentWindow.getComputedStyle(thumb).transform,
      ).m41;
    }
    const widths = [];
    for (const position of [38, 413, 417, 1000]) {
      await seek(position);
      const box = slider.getBoundingClientRect();
      widths.push({ left: box.left, width: box.width });
    }
    assert(widths.every(box => box.width === widths[0].width && box.left === widths[0].left),
      'Time changing through 9, 99, 100 and 240ms must not move or resize the timeline.');
    const start = await seek(0),
      middle = await seek(500),
      end = await seek(1000);
    assert(
      start === 0 && middle > 0 && middle < 24 && end === 24,
      'Scrubbing must move the real thumb.',
    );
    control.click();
    await wait(320);
    assert(
      control.getAttribute('aria-checked') === 'true',
      'Control must remain interactive after scrubbing.',
    );
    assert(
      document.querySelector('.capture-disclosure').textContent.trim() === '2',
      'Interaction must preserve the saved track count.',
    );
    disclosure.click();
    await wait(400);
    assert(disclosure.getAttribute('aria-expanded') === 'true' &&
      document.querySelectorAll('.captured-track').length === 2,
      'Disclosure must reveal separate tracks.');
    assert(!document.querySelector('.capture-overlay-curve'), 'Expanded tracks replace the overlay.');
    if (document.querySelector('.captured-track').getAttribute('aria-pressed') !== 'true') document.querySelector('.captured-track').click();
    await wait();
    assert(
      document.querySelector('.captured-details').textContent.includes('240ms'),
      'Track details must report real duration.',
    );
    const speed = document.querySelector('.captured-actions select');
    speed.value = '0.25';
    speed.dispatchEvent(new Event('change', { bubbles: true }));
    await wait();
    document.querySelector('.capture-play').click();
    await wait(120);
    const progress = Number(slider.value);
    assert(
      progress > 0 && progress < 500,
      'Quarter-speed replay should still be in its first half.',
    );
    document.querySelector('.capture-play').click();
    await wait();
    const paused = Number(slider.value);
    await wait(100);
    assert(Number(slider.value) === paused, 'Pause must hold the playhead.');
    document.querySelector('.capture-play').click();
    await wait(100);
    assert(Number(slider.value) > paused, 'Play must resume from the paused position.');
    [...document.querySelectorAll('button')]
      .find((button) => button.textContent === 'Reset demo')
      .click();
    await wait(400);
    assert(
      document.querySelector('.capture-disclosure').textContent.trim() === '2' && Number(document.querySelector('.captured-seek input').value) === 0,
      'Reset must retain saved tracks and rewind the playhead.',
    );
    assert(
      !document.querySelector('.preview-modes'),
      'The preview should have one mode.',
    );
    assert(
      document.documentElement.scrollWidth <= innerWidth,
      'Inspector must not overflow horizontally.',
    );
    const resetDoc = document.querySelector('iframe').contentDocument;
    const originalGetAnimations = resetDoc.getAnimations.bind(resetDoc);
    let discoveryCalls = 0;
    resetDoc.getAnimations = (...args) => { discoveryCalls++; return originalGetAnimations(...args); };
    resetDoc.querySelector('[role="switch"]').click();
    await wait(320);
    resetDoc.querySelector('[role="switch"]').click();
    await wait(320);
    assert(discoveryCalls === 0, 'Live interaction must not discover or measure animation tracks.');
    resetDoc.getAnimations = originalGetAnimations;
    results.push({ discoveryCalls, zoom, stableTimelineWidth: widths[0].width, tracks: 2, start, middle, end, replaySpeed: 0.25 });
  }
  const root = document.documentElement;
  const originalTheme = root.dataset.theme;
  const previewDoc = document.querySelector('iframe').contentDocument;
  try {
    for (const theme of ['light', 'dark']) {
      root.dataset.theme = theme;
      await wait(320);
      assert(
        document.querySelector('iframe').contentDocument === previewDoc,
        'Theme changes must not reload the example.',
      );
      assert(
        previewDoc.defaultView.getComputedStyle(previewDoc.body)
          .backgroundColor ===
          getComputedStyle(document.querySelector('.live-preview'))
            .backgroundColor,
        'Canvas must use the site background in both themes.',
      );
      assert(
        getComputedStyle(document.querySelector('.interactive-inspector'))
          .color === getComputedStyle(document.body).color,
        'Inspector text must follow the site palette.',
      );
      assert(
        document.querySelector('.capture-disclosure').textContent.trim() === '2',
        'Theme changes must preserve saved tracks.',
      );
    }
  } finally {
    if (originalTheme) root.dataset.theme = originalTheme;
    else delete root.dataset.theme;
  }
  return { passed: true, results, themes: ['light', 'dark'] };
})();
