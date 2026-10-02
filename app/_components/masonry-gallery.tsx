'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion, useIsPresent, useReducedMotion, type HTMLMotionProps } from 'motion/react';

export function MasonryCard(props: HTMLMotionProps<'article'>) {
  const present = useIsPresent();
  const reducedMotion = useReducedMotion();
  return <motion.article
    {...props}
    data-present={present}
    inert={!present}
    aria-hidden={!present || undefined}
    initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.96, transition: { duration: reducedMotion ? 0 : 0.18 } }}
    transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
  />;
}

/** Measure whole cards, including captions, without changing their DOM order. */
export function MasonryGallery({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const focused = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const moves = useRef(new Map<HTMLElement, Animation>());
  function focus(card: HTMLElement | null) {
    if (focused.current === card) return;
    focused.current?.removeAttribute('data-focused');
    focused.current = card;
    if (ref.current) ref.current.dataset.focusing = String(Boolean(card));
    card?.setAttribute('data-focused', 'true');
  }
  useLayoutEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const arrange = () => {
      focus(null);
      const cards = Array.from(grid.children) as HTMLElement[];
      const active = cards.filter(card => card.dataset.present !== 'false');
      const columns = Number(getComputedStyle(grid).getPropertyValue('--columns')) || 1;
      const gap = 20;
      const width = (grid.clientWidth - gap * (columns - 1)) / columns;
      const heights = Array(columns).fill(0) as number[];
      for (const card of active) card.style.width = `${width}px`;
      const measurements = active.map(card => ({
        card,
        height: card.offsetHeight,
        left: parseFloat(card.style.left) || 0,
        top: parseFloat(card.style.top) || 0,
        translate: getComputedStyle(card).translate.split(' ').map(parseFloat),
      }));
      for (const { card, height, left: previousLeft, top: previousTop, translate } of measurements) {
        const column = heights.indexOf(Math.min(...heights));
        const left = column * (width + gap);
        const top = heights[column];
        const positioned = card.style.position === 'absolute';
        const changed = previousLeft !== left || previousTop !== top;
        // Start interrupted moves at their current visual position.
        const x = previousLeft + (translate[0] || 0) - left;
        const y = previousTop + (translate[1] || 0) - top;
        card.style.position = 'absolute';
        card.style.left = `${left}px`;
        card.style.top = `${top}px`;
        if (changed || reducedMotion) {
          moves.current.get(card)?.cancel();
          moves.current.delete(card);
          if (positioned && !reducedMotion && (x || y)) {
            const animation = card.animate([{ translate: `${x}px ${y}px` }, { translate: '0px 0px' }], {
              duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)',
            });
            moves.current.set(card, animation);
            animation.onfinish = () => moves.current.delete(card);
          }
        }
        heights[column] += height + gap;
      }
      // Keep departing cards inside the page until their exit finishes.
      const exitingBottom = Math.max(0, ...cards.filter(card => card.dataset.present === 'false').map(card => card.offsetTop + card.offsetHeight));
      grid.style.height = `${Math.max(exitingBottom, Math.max(0, ...heights) - (active.length ? gap : 0))}px`;
      grid.dataset.measured = 'true';
      for (const [card, animation] of moves.current) {
        if (!grid.contains(card)) { animation.cancel(); moves.current.delete(card); }
      }
      window.dispatchEvent(new Event('gallerylayout'));
    };
    arrange();
    const observer = new ResizeObserver(arrange);
    observer.observe(grid);
    Array.from(grid.children).forEach((card) => observer.observe(card));
    const presence = new MutationObserver(arrange);
    presence.observe(grid, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-present'] });
    window.addEventListener('scroll', clearFocus, { passive: true });
    function clearFocus() {
      if (!focused.current?.querySelector('.card-open:focus-visible')) focus(null);
    }
    return () => { observer.disconnect(); presence.disconnect(); window.removeEventListener('scroll', clearFocus); };
  }, [children, reducedMotion]);
  useLayoutEffect(() => () => {
    moves.current.forEach(animation => animation.cancel());
    moves.current.clear();
  }, []);
  return <div
    className="gallery masonry-gallery"
    ref={ref}
    onPointerOver={(event) => {
      if (event.pointerType !== 'mouse') return;
      const link = (event.target as Element).closest('.card-open');
      focus(link?.closest<HTMLElement>('.motion-card') ?? null);
    }}
    onPointerOut={(event) => {
      if (!focused.current?.contains(event.relatedTarget as Node | null)) focus(null);
    }}
    onFocus={(event) => {
      if ((event.target as Element).matches('.card-open:focus-visible')) focus(event.target.closest<HTMLElement>('.motion-card'));
    }}
    onBlur={() => focus(null)}
  ><AnimatePresence initial={false}>{children}</AnimatePresence></div>;
}

export { previewRatio } from '../../lib/preview-document';
