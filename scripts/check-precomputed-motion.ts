import { blueprints } from '../lib/blueprints';
import type { MotionTrack } from '../lib/motion-take';

const session = 'motion-precomputed-check';
async function browser(args: string[], input?: string) {
  const child = Bun.spawn(['agent-browser', '--session', session, ...args], {
    stdin: input ? new Blob([input]) : 'ignore', stdout: 'pipe', stderr: 'pipe',
  });
  const output = await new Response(child.stdout).text();
  const error = await new Response(child.stderr).text();
  if (await child.exited) throw new Error(error || output);
  return output;
}
async function check(tracks: MotionTrack[]) {
  const wait = (ms = 80) => new Promise(resolve => setTimeout(resolve, ms));
  const assert = (value: unknown, message: string) => { if (!value) throw new Error(message); };
  await wait(250);
  const doc = document.querySelector('iframe')!.contentDocument!;
  const play = document.querySelector<HTMLButtonElement>('.capture-play')!;
  const slider = document.querySelector<HTMLInputElement>('.captured-seek input')!;
  assert(!play.disabled, 'Replay must be enabled before interacting');
  assert(document.querySelectorAll('.capture-overlay-curve').length === tracks.length, 'All saved curves must render on load');
  const states = () => [...doc.querySelectorAll('button,input')].map(element => ({
    pressed: element.getAttribute('aria-pressed'), checked: element.getAttribute('aria-checked'),
    expanded: element.getAttribute('aria-expanded'), copied: element.getAttribute('data-copied'),
    disabled: element.hasAttribute('disabled'),
  }));
  const before = JSON.stringify(states());
  async function seek(value: number) {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(slider, String(value));
    slider.dispatchEvent(new Event('input', { bubbles: true }));
    await wait();
  }
  // Move through a nonzero value first, even if the autoplaying specimen is at 0.
  await seek(500);
  await seek(0);
  const animations = doc.getAnimations();
  for (const track of tracks) {
    const target = doc.querySelector(track.selector);
    assert(target, `Missing replay target: ${track.selector}`);
    assert(animations.some(animation => {
      const effect = animation.effect as KeyframeEffect;
      return effect?.target === target && effect.getTiming().duration === track.duration;
    }), `Saved effect not instantiated: ${track.element}`);
  }
  play.click();
  await wait(40);
  assert(Number(slider.value) > 0, 'Replay should advance before the first interaction');
  await seek(1000);
  assert(JSON.stringify(states()) === before, 'Replay must not commit the example’s state or actions');
  assert(document.documentElement.scrollWidth <= innerWidth, 'Page overflows horizontally');
  return { tracks: tracks.length, replayBeforeInteraction: true, actionsUnchanged: true };
}
try {
  for (const blueprint of blueprints) {
    await browser(['open', `http://localhost:3000/blueprints/${blueprint.slug}`]);
    const result = await browser(['eval', '--stdin'], `(${check.toString()})(${JSON.stringify(blueprint.motion.tracks)})`);
    console.log(`${blueprint.slug}: ${result.trim().replaceAll('\n', ' ')}`);
  }
} finally { await browser(['close']); }
