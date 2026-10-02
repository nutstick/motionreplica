'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { MotionTrack } from '../../../lib/motion-take';

// A scrubbed view stays visible while its persistent canvas travels back to the card.
const retainedInspections = new WeakMap<Document, () => void>();
function releaseInspection(doc: Document) {
  retainedInspections.get(doc)?.();
  retainedInspections.delete(doc);
}

// Definitions are generated once from the examples, not measured during use.
// Playback is visual-only: it never clicks a control, copies text, or commits a hold.
export function useMotionPlayer(doc: Document | null, tracks: MotionTrack[]) {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const copies = useRef<Animation[]>([]);
  const restore = useRef<(() => void)[]>([]);
  const inspecting = useRef(false);
  const frame = useRef(0);
  const progressRef = useRef(0);
  const speedRef = useRef(1);
  const total = Math.max(1, ...tracks.map(track => track.offset + track.delay + track.duration));

  const updateProgress = useCallback((value: number) => {
    progressRef.current = value;
    setProgress(value);
  }, []);
  const stopClock = useCallback(() => {
    cancelAnimationFrame(frame.current);
    setPlaying(false);
  }, []);
  const clearCopies = useCallback(() => {
    copies.current.forEach(animation => animation.cancel());
    copies.current = [];
    restore.current.splice(0).reverse().forEach(cleanup => cleanup());
    inspecting.current = false;
  }, []);
  const runClock = useCallback((from: number, live: boolean, loop = false) => {
    cancelAnimationFrame(frame.current);
    const started = performance.now();
    setPlaying(true);
    function tick(now: number) {
      const elapsed = live
        ? from * total + now - started
        : Math.max(0, ...copies.current.map(animation => Number(animation.currentTime ?? 0)));
      const next = loop ? (elapsed % total) / total : Math.min(1, elapsed / total);
      updateProgress(next);
      if (next < 1 || loop) frame.current = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    frame.current = requestAnimationFrame(tick);
  }, [total, updateProgress]);

  useEffect(() => {
    if (!doc?.defaultView || !doc.documentElement) return;
    stopClock();
    clearCopies();
    updateProgress(0);
    const reduced = doc.defaultView.matchMedia('(prefers-reduced-motion: reduce)');
    const begin = () => {
      if (doc.defaultView?.frameElement?.hasAttribute('data-travelling')) return;
      releaseInspection(doc);
      if (!inspecting.current) return;
      stopClock();
      clearCopies();
      updateProgress(0);
      // Flush the restored live state before the example handles the input.
      doc.defaultView!.getComputedStyle(doc.body).opacity;
    };
    const onMotion = (event: Event) => {
      if (inspecting.current || reduced.matches || doc.documentElement.hasAttribute('data-syncing-theme')) return;
      const target = event.type === 'preview-motion-start'
        ? (event as CustomEvent<{ target: Element }>).detail.target
        : event.target;
      if (!(target instanceof doc.defaultView!.Element)) return;
      if (!tracks.some(track => target.matches(track.selector))) return;
      updateProgress(0);
      runClock(0, true, tracks.some(track => track.loop));
    };
    const inputEvents = ['pointerdown', 'pointermove', 'keydown', 'click', 'focusin'];
    const motionEvents = ['transitionrun', 'animationstart', 'preview-motion-start'];
    inputEvents.forEach(type => doc.addEventListener(type, begin, true));
    motionEvents.forEach(type => doc.addEventListener(type, onMotion, true));
    const loopTracks = tracks.filter(track => track.loop);
    const loopState = new MutationObserver(() => {
      if (inspecting.current || reduced.matches || !loopTracks.length) return;
      const running = loopTracks.some(track => {
        const target = doc.querySelector(track.selector);
        if (!target) return false;
        const style = doc.defaultView!.getComputedStyle(target, track.pseudoElement);
        return style.animationName !== 'none' && style.animationPlayState !== 'paused';
      });
      if (running) runClock(progressRef.current, true, true);
      else stopClock();
    });
    if (loopTracks.length && doc.querySelector('main')) loopState.observe(doc.querySelector('main')!, {
      subtree: true, attributes: true, attributeFilter: ['style', 'aria-expanded', 'aria-pressed'],
    });
    const reset = () => { stopClock(); clearCopies(); updateProgress(0); };
    const theme = new MutationObserver(reset);
    theme.observe(doc.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    reduced.addEventListener('change', reset);
    if (!reduced.matches && tracks.some(track => track.loop)) runClock(0, true, true);
    return () => {
      stopClock();
      if (copies.current.length && doc.defaultView?.frameElement?.hasAttribute('data-travelling')) {
        copies.current.forEach(animation => animation.pause());
        retainedInspections.set(doc, clearCopies);
      } else clearCopies();
      theme.disconnect(); loopState.disconnect();
      reduced.removeEventListener('change', reset);
      inputEvents.forEach(type => doc.removeEventListener(type, begin, true));
      motionEvents.forEach(type => doc.removeEventListener(type, onMotion, true));
    };
  }, [doc, tracks, stopClock, clearCopies, runClock, updateProgress]);

  const prepare = useCallback(() => {
    if (!doc?.defaultView || inspecting.current) return;
    releaseInspection(doc);
    inspecting.current = true;
    // One-time pause on explicit inspection, never continuous effect discovery.
    doc.getAnimations().forEach(animation => {
      if (animation.playState !== 'running') return;
      animation.pause();
      restore.current.push(() => {
        if (animation.effect?.getTiming().iterations === Infinity) animation.play();
        else animation.cancel();
      });
    });
    copies.current = tracks.flatMap(track => {
      let target = doc.querySelector(track.selector);
      if (!target && track.create) {
        const parent = doc.querySelector(track.create.parent);
        if (!parent) return [];
        const template = doc.createElement('template');
        template.innerHTML = track.create.html;
        const created = template.content.firstElementChild;
        if (!created) return [];
        // Only generated catalogue markup is stored here; no script is executed.
        parent.append(created);
        target = created;
        restore.current.push(() => created.remove());
      }
      if (!target) return [];
      if (track.textContent !== undefined && target.children.length === 0) {
        const element = target;
        const original = element.textContent;
        element.textContent = track.textContent;
        restore.current.push(() => { element.textContent = original; });
      }
      for (let ancestor: Element | null = target; ancestor; ancestor = ancestor.parentElement) {
        if (ancestor.hasAttribute('hidden')) {
          const hidden = ancestor;
          hidden.removeAttribute('hidden');
          restore.current.push(() => hidden.setAttribute('hidden', ''));
        }
      }
      const palette = doc.defaultView!.getComputedStyle(target);
      const frames = track.frames.map(keyframe => Object.fromEntries(
        Object.entries(keyframe).map(([property, value]) => [property,
          typeof value === 'string' ? value.replace(/var\((--[\w-]+)\)/g,
            (_, token: string) => palette.getPropertyValue(token).trim()) : value,
        ]),
      ));
      const animation = target.animate(frames, {
        duration: track.duration, delay: track.offset + track.delay,
        easing: track.effectEasing, fill: 'both', pseudoElement: track.pseudoElement,
      });
      animation.pause();
      animation.playbackRate = speedRef.current;
      return [animation];
    });
  }, [doc, tracks]);
  const seek = useCallback((value: number) => {
    stopClock(); prepare();
    copies.current.forEach(animation => {
      animation.pause();
      animation.currentTime = value * total;
    });
    updateProgress(value);
  }, [prepare, stopClock, total, updateProgress]);
  const replay = useCallback(() => {
    if (doc?.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      seek(1);
      return;
    }
    prepare();
    if (!copies.current.length) return;
    const from = progressRef.current < 1 ? progressRef.current : 0;
    copies.current.forEach(animation => {
      animation.currentTime = from * total;
      animation.play();
    });
    runClock(from, false);
  }, [doc, prepare, runClock, seek, total]);
  const pause = useCallback(() => seek(progressRef.current), [seek]);
  const changeSpeed = (value: number) => {
    speedRef.current = value;
    setSpeed(value);
    copies.current.forEach(animation => animation.updatePlaybackRate(value));
  };
  return { tracks, progress, playing, total, speed, seek, replay, pause, changeSpeed };
}
