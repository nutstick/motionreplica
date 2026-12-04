import { galleryImages } from './gallery-images';

export function previewRatio(preview: string) {
  if (['sheet', 'menu', 'stack', 'drag', 'sidebar', 'glass-modal', 'lift-to-pay', 'prompt-sheet'].includes(preview)) return '4 / 5';
  if (['gallery', 'marquee', 'timeline', 'toast'].includes(preview)) return '4 / 3';
  return '1 / 1';
}

export function previewCanvasSize(preview: string) {
  const [width, height] = previewRatio(preview).split('/').map(Number);
  return { width: 800, height: 800 * height / width };
}

const fitFraction = 0.88;
const maxFitScale = 8;

/** Fill the shared canvas with a comfortable margin; small controls need more magnification. */
export function specimenFitScale(width: number, height: number, viewportWidth: number, viewportHeight: number) {
  return Math.min(maxFitScale, (viewportWidth * fitFraction) / Math.max(width, 1), (viewportHeight * fitFraction) / Math.max(height, 1));
}

export const stageColors: Record<string, string> = {
  '--stage-bg': '--bg',
  '--stage-ink': '--ink',
  '--stage-grid': '--line',
  '--stage-link': '--brand-deep',
  '--stage-brand': '--brand',
  '--stage-muted': '--muted',
};


export function previewDocument(code: string) {
  for (const image of galleryImages) code = code.replaceAll(image.src, image.local);
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
* { box-sizing:border-box; }
html { color-scheme:light; --stage-bg:oklch(0.985 0.002 255); --stage-ink:oklch(0.24 0.015 255); --stage-grid:oklch(0.87 0.01 255); --stage-link:oklch(0.48 0.19 258); --stage-brand:oklch(0.58 0.2 258); --stage-muted:oklch(0.48 0.02 255); --stage-error:#b42318; }
html[data-theme='dark'] { color-scheme:dark; --stage-error:#ffaaa2; }
html[data-syncing-theme] * { transition:none !important; }
body { margin:0; height:100vh; display:grid; place-items:center; padding:20px; overflow:hidden; background:transparent; color:var(--stage-ink); font:14px/1.5 system-ui,sans-serif; }
.stage-specimen { position:relative; }
main { width:max-content; max-width:calc(100vw - 40px); transform-origin:top left; }
.stage-specimen main { position:absolute; top:0; left:0; }
button,input,a { font:inherit; }
button { cursor:pointer; }
button:disabled { cursor:default; }
:focus-visible { outline:2px solid var(--stage-link); outline-offset:4px; }

main .morph-control,main .loading,main .demo-tabs [role='tabpanel'] { color:var(--stage-ink); }
main .demo-tabs { width:min(420px,calc(100vw - 40px)); }
main .travel-link { color:var(--stage-link); }
main .validation-message { color:var(--stage-error); }
main .drop-zone { color:#20252d; }
main .toggle { gap:16px; font-weight:500; }
main .toggle__track { background:var(--stage-muted); box-shadow:inset 0 1px 3px #0005,0 0 0 1px #ffffff12; }
main .toggle__thumb { box-shadow:0 2px 5px #0004,inset 0 0 0 1px #fff; }
main .toggle[aria-checked="true"] .toggle__track { background:var(--stage-brand); }
</style>
<script>
(() => {
  // Signal authored WAAPI playback without sampling or rediscovering its frames.
  const animate = Element.prototype.animate;
  Element.prototype.animate = function(...args) {
    const animation = animate.apply(this, args);
    document.dispatchEvent(new CustomEvent('preview-motion-start', { detail: { target: this } }));
    return animation;
  };
  const palette = getComputedStyle(parent.document.documentElement);
  for (const [name, token] of Object.entries(${JSON.stringify(stageColors)}))
    document.documentElement.style.setProperty(name, palette.getPropertyValue(token));
  document.documentElement.dataset.theme = parent.document.documentElement.dataset.theme || 'light';
})();
</script></head><body><div class="stage-specimen"><main>${code}</main></div><script>
(() => {
  const main = document.querySelector('main');
  const specimen = document.querySelector('.stage-specimen');
  const fit = () => {
    if (document.documentElement.hasAttribute('data-manual-zoom')) return;
    const width = Math.max(main.offsetWidth, main.scrollWidth);
    const height = main.offsetHeight;
    const zoom = Math.min(${maxFitScale}, (innerWidth * ${fitFraction}) / Math.max(width, 1), (innerHeight * ${fitFraction}) / Math.max(height, 1));
    main.style.transform = 'scale(' + zoom + ')';
    specimen.style.width = width * zoom + 'px';
    specimen.style.height = height * zoom + 'px';
  };
  new ResizeObserver(fit).observe(main);
  fit();
})();
</script></body></html>`;
}
