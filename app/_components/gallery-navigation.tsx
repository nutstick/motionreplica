'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { animate } from 'motion';
import { fitPreviewFrame } from './preview-canvas';

type Flight = { node: HTMLElement; content: HTMLElement; frame?: HTMLIFrameElement; width: number; height: number; href: string; returning: boolean; source: HTMLElement; sidebar?: { node: HTMLElement; source: HTMLElement } };

function previewCorners(element: HTMLElement) {
  const style = getComputedStyle(element);
  return {
    borderTopLeftRadius: parseFloat(style.borderTopLeftRadius),
    borderTopRightRadius: parseFloat(style.borderTopRightRadius),
    borderBottomLeftRadius: parseFloat(style.borderBottomLeftRadius),
    borderBottomRightRadius: parseFloat(style.borderBottomRightRadius),
  };
}

function land(pending: Flight, target?: HTMLElement | null) {
  if (!pending.frame) return;
  pending.source.style.visibility = '';
  const host = target ?? (pending.source.isConnected ? pending.source : document.querySelector<HTMLElement>(`.preview-canvas[data-canvas="${pending.frame.dataset.canvas}"]`)) ?? document.querySelector<HTMLElement>('[data-preview-parking]');
  pending.node.classList.remove('hero-flight');
  if (host?.matches('.preview-canvas')) fitPreviewFrame(host, pending.frame);
  else pending.node.style.display = 'none';
  pending.frame.removeAttribute('data-travelling');
}

type LibraryState = { query: string; filter: string; savedOnly: boolean };
const GalleryContext = createContext<{
  library: LibraryState;
  setLibrary: (value: LibraryState) => void;
}>({ library: { query: '', filter: 'all', savedOnly: false }, setLibrary: () => {} });
export const useGalleryNavigation = () => useContext(GalleryContext);

/** Lives above the routes so the travelling preview survives page unmounts. */
export function GalleryNavigation({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [library, setLibrary] = useState<LibraryState>({ query: '', filter: 'all', savedOnly: false });
  const origin = useRef<{ href: string; scroll: number } | null>(null);
  const flight = useRef<Flight | null>(null);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const clear = () => {
      if (flight.current) land(flight.current);
      if (flight.current) flight.current.source.style.visibility = '';
      flight.current?.sidebar?.node.remove();
      if (flight.current?.sidebar) flight.current.sidebar.source.style.visibility = '';
      flight.current = null;
      delete document.documentElement.dataset.heroTransition;
      document.querySelector('[data-returning]')?.removeAttribute('data-returning');
    };
    const begin = (url: URL, visual: HTMLElement | null) => {
      const opening = pathname === '/' && visual;
      const returning = pathname === origin.current?.href && url.pathname === '/' && url.hash !== '#mcp' && origin.current;
      if (!opening && !returning) return;
      clearTimeout(timeout);
      clear();
      const source = opening ? visual : document.querySelector<HTMLElement>('.live-preview .preview-canvas');
      if (!source) return;
      if (opening) origin.current = { href: url.pathname, scroll: window.scrollY };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = source.getBoundingClientRect();
      const frame = document.querySelector<HTMLIFrameElement>(`iframe[data-canvas="${source.dataset.canvas}"]`);
      const specimen = frame?.contentDocument?.body;
      if (!specimen) return;
      const width = Number(frame!.width);
      const height = Number(frame!.height);
      const node = frame!.parentElement!;
      node.classList.add('hero-flight');
      Object.assign(node.style, {
        position: 'fixed', left: `${rect.left}px`, top: `${rect.top}px`,
        width: `${rect.width}px`, height: `${rect.height}px`,
        borderRadius: getComputedStyle(source).borderRadius,
        backgroundColor: getComputedStyle(source).backgroundColor,
        clipPath: 'none', visibility: 'visible', opacity: '1', filter: 'none',
      });
      frame!.setAttribute('data-travelling', '');
      const content = frame!;
      content.style.transform = `translate(-50%, -50%) scale(${Math.min(rect.width / width, rect.height / height)})`;
      source.style.visibility = 'hidden';
      document.documentElement.dataset.heroTransition = opening ? 'opening' : 'returning';
      flight.current = { node, content, frame: frame!, width, height, href: url.pathname, returning: Boolean(returning), source };
      const sidebar = returning && document.querySelector<HTMLElement>('.blueprint-details-column');
      if (sidebar) {
        const bounds = sidebar.getBoundingClientRect();
        const layer = document.createElement('div');
        layer.className = 'sidebar-flight';
        layer.setAttribute('aria-hidden', 'true');
        layer.inert = true;
        const copy = sidebar.cloneNode(true) as HTMLElement;
        copy.removeAttribute('id');
        copy.querySelectorAll('[id]').forEach((element) => element.removeAttribute('id'));
        Object.assign(copy.style, {
          position: 'absolute', left: `${bounds.left}px`, top: `${bounds.top}px`,
          width: `${bounds.width}px`, height: `${bounds.height}px`,
          margin: '0', transform: 'none', background: 'var(--bg)',
        });
        layer.append(copy);
        document.body.append(layer);
        copy.scrollTop = sidebar.scrollTop;
        sidebar.style.visibility = 'hidden';
        flight.current.sidebar = { node: layer, source: sidebar };
        void animate(copy, { x: 40, opacity: 0 }, {
          duration: 0.22, ease: [0.22, 1, 0.36, 1],
        }).then(() => layer.remove());
      }
      // A failed or cancelled navigation must never leave an overlay behind.
      timeout = setTimeout(clear, 5000);
    };
    const click = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a');
      if (!link || link.target === '_blank' || link.origin !== location.origin) return;
      begin(new URL(link.href), link.classList.contains('card-open') ? link.querySelector<HTMLElement>('.blueprint-visual') : null);
    };
    const pop = () => {
      const card = Array.from(document.querySelectorAll<HTMLAnchorElement>('.card-open')).find((link) => link.pathname === location.pathname);
      begin(new URL(location.href), card?.querySelector<HTMLElement>('.blueprint-visual') ?? null);
    };
    document.addEventListener('click', click, true);
    window.addEventListener('popstate', pop);
    return () => { document.removeEventListener('click', click, true); window.removeEventListener('popstate', pop); clearTimeout(timeout); };
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    let cancelled = false;
    const started = performance.now();
    const pending = flight.current;
    const returning = pathname === '/' && location.hash !== '#mcp' && origin.current;
    const restore = () => {
      if (!returning) return;
      window.scrollTo({ top: returning.scroll, behavior: 'instant' });
      const link = document.querySelector<HTMLAnchorElement>(`.card-open[href="${returning.href}"]`);
      link?.focus({ preventScroll: true });
    };
    const finish = async () => {
      if (cancelled) return;
      const target = returning
        ? document.querySelector<HTMLElement>(`.card-open[href="${returning.href}"] .blueprint-visual`)
        : document.querySelector<HTMLElement>('.live-preview[data-ready="true"] .preview-canvas');
      if ((!target || (returning && !document.querySelector('.masonry-gallery[data-measured]'))) && performance.now() - started < 3500) {
        frame = requestAnimationFrame(finish);
        return;
      }
      restore();
      if (!pending || pending.href !== pathname) return;
      if (target) {
        if (returning) target.closest('.motion-card')?.setAttribute('data-returning', 'true');
        const rect = target.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight) {
          const transition = { duration: pending.returning ? 0.38 : 0.5, ease: [0.22, 1, 0.36, 1] as const };
          const scale = Math.min(rect.width / pending.width, rect.height / pending.height);
          await Promise.all([
            animate(pending.node, { left: rect.left, top: rect.top, width: rect.width, height: rect.height, ...previewCorners(target) }, transition),
            animate(pending.content, { transform: `translate(-50%, -50%) scale(${scale})` }, transition),
          ]);
        }
      }
      if (cancelled || flight.current !== pending) return;
      // The live document arrives at its new host without a rendering swap.
      land(pending, target);
      pending.source.style.visibility = '';
      pending.sidebar?.node.remove();
      if (pending.sidebar) pending.sidebar.source.style.visibility = '';
      if (flight.current === pending) {
        flight.current = null;
        delete document.documentElement.dataset.heroTransition;
        target?.closest('.motion-card')?.removeAttribute('data-returning');
      }
      if (!returning) document.querySelector<HTMLElement>('.blueprint-page-intro h1')?.focus({ preventScroll: true });
    };
    if (pending || returning) frame = requestAnimationFrame(finish);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      if (pending && flight.current === pending) {
        land(pending);
        pending.sidebar?.node.remove();
        if (pending.sidebar) pending.sidebar.source.style.visibility = '';
        flight.current = null;
        delete document.documentElement.dataset.heroTransition;
        document.querySelector('[data-returning]')?.removeAttribute('data-returning');
      }
    };
  }, [pathname]);

  return <GalleryContext.Provider value={{ library, setLibrary }}>{children}</GalleryContext.Provider>;
}
