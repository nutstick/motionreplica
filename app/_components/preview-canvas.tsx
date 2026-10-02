'use client';

import { createContext, useContext, useLayoutEffect, useRef, type ReactNode } from 'react';
import type { MotionBlueprint } from '../../lib/blueprints';
import { previewCanvasSize, previewDocument, stageColors } from '../../lib/preview-document';

export type CanvasBlueprint = Pick<MotionBlueprint, 'slug' | 'title' | 'preview'> & { code: Pick<MotionBlueprint['code'], 'html-css'> };

type Session = { frame: HTMLIFrameElement; host: HTMLElement | null; source: string };
const CanvasContext = createContext<{ sessions: Map<string, Session>; parking: React.RefObject<HTMLDivElement | null> } | null>(null);

export function fitPreviewFrame(host: HTMLElement, frame: HTMLIFrameElement) {
  const layer = frame.parentElement!;
  const rect = host.getBoundingClientRect();
  const style = getComputedStyle(host);
  const card = host.closest('.motion-card');
  const opacity = Number(style.opacity) * (card ? Number(getComputedStyle(card).opacity) : 1);
  layer.dataset.focused = String(Boolean(host.closest('.motion-card[data-focused="true"]')));
  const scale = Math.min(rect.width / Number(frame.width), rect.height / Number(frame.height));
  let top = 0, right = innerWidth, bottom = innerHeight, left = 0;
  // Related previews also live inside the independently scrolling sidebar.
  for (let ancestor = host.parentElement; ancestor; ancestor = ancestor.parentElement) {
    const overflow = getComputedStyle(ancestor);
    if (/(auto|scroll|hidden|clip)/.test(overflow.overflowX + overflow.overflowY)) {
      const bounds = ancestor.getBoundingClientRect();
      top = Math.max(top, bounds.top); right = Math.min(right, bounds.right);
      bottom = Math.min(bottom, bounds.bottom); left = Math.max(left, bounds.left);
    }
  }
  Object.assign(layer.style, {
    left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`,
    borderRadius: style.borderRadius, opacity: String(opacity), filter: style.filter, visibility: style.visibility, backgroundColor: 'var(--bg)',
    clipPath: `inset(${Math.max(0, top - rect.top)}px ${Math.max(0, rect.right - right)}px ${Math.max(0, rect.bottom - bottom)}px ${Math.max(0, left - rect.left)}px)`,
  });
  frame.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

export function PreviewCanvasProvider({ children }: { children: ReactNode }) {
  const sessions = useRef(new Map<string, Session>());
  const parking = useRef<HTMLDivElement>(null);
  const value = useRef({ sessions: sessions.current, parking }).current;
  useLayoutEffect(() => {
    let raf = 0;
    let until = 0;
    const align = () => {
      sessions.current.forEach(({ frame, host }) => {
        if (host?.isConnected && !frame.hasAttribute('data-travelling')) fitPreviewFrame(host, frame);
      });
      if (performance.now() < until) raf = requestAnimationFrame(align);
      else raf = 0;
    };
    const schedule = () => {
      until = performance.now() + 550;
      if (!raf) raf = requestAnimationFrame(align);
    };
    const sync = () => {
      const palette = getComputedStyle(document.documentElement);
      sessions.current.forEach(({ frame }) => {
        const doc = frame.contentDocument;
        if (!doc?.documentElement) return;
        doc.documentElement.setAttribute('data-syncing-theme', '');
        for (const [name, token] of Object.entries(stageColors)) doc.documentElement.style.setProperty(name, palette.getPropertyValue(token));
        doc.documentElement.dataset.theme = document.documentElement.dataset.theme ?? 'light';
        doc.getAnimations();
        doc.documentElement.removeAttribute('data-syncing-theme');
      });
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const events = ['scroll', 'resize', 'transitionrun', 'pointerover', 'pointerout', 'focusin', 'focusout', 'gallerylayout'];
    events.forEach(event => window.addEventListener(event, schedule, { capture: true, passive: true }));
    return () => {
      observer.disconnect(); cancelAnimationFrame(raf);
      events.forEach(event => window.removeEventListener(event, schedule, true));
    };
  }, []);
  return <CanvasContext.Provider value={value}><div ref={parking} data-preview-parking />{children}</CanvasContext.Provider>;
}

export function PreviewCanvas({ blueprint, gallery = false, revision = 0, onReady }: {
  blueprint: CanvasBlueprint;
  gallery?: boolean;
  revision?: number;
  onReady?: (doc: Document) => void;
}) {
  const pool = useContext(CanvasContext)!;
  const ref = useRef<HTMLDivElement>(null);
  const lastRevision = useRef(revision);
  useLayoutEffect(() => {
    const host = ref.current!;
    let session: Session | undefined;
    let resize: ResizeObserver | undefined;
    let load: (() => void) | undefined;
    const attach = () => {
      if (session) return;
      session = pool.sessions.get(blueprint.slug);
      const source = previewDocument(blueprint.code['html-css']);
      const reset = lastRevision.current !== revision;
      lastRevision.current = revision;
      if (!session || reset || session.source !== source) {
        session?.frame.parentElement?.remove();
        const frame = document.createElement('iframe');
        const { width, height } = previewCanvasSize(blueprint.preview);
        frame.width = String(width);
        frame.height = String(height);
        frame.style.width = `${width}px`;
        frame.style.height = `${height}px`;
        frame.allow = 'clipboard-write';
        frame.dataset.canvas = blueprint.slug;
        frame.srcdoc = source;
        const layer = document.createElement('div');
        layer.className = 'preview-canvas-layer';
        layer.append(frame);
        pool.parking.current!.append(layer);
        session = { frame, host: null, source };
        pool.sessions.set(blueprint.slug, session);
      }
      const current = session;
      const { frame } = current;
      current.host = host;
      frame.title = `${blueprint.title}: ${gallery ? 'preview' : 'try the interaction'}`;
      frame.tabIndex = gallery ? -1 : 0;
      frame.setAttribute('aria-hidden', String(gallery));
      frame.inert = gallery;
      frame.parentElement!.dataset.gallery = String(gallery);
      frame.parentElement!.style.display = '';
      const fit = () => {
        if (current.host === host && !frame.hasAttribute('data-travelling')) fitPreviewFrame(host, frame);
      };
      load = () => {
        const doc = frame.contentDocument;
        if (!doc?.querySelector('main')) return;
        host.dataset.ready = 'true';
        fit();
        onReady?.(doc);
      };
      frame.addEventListener('load', load);
      resize = new ResizeObserver(fit);
      resize.observe(host);
      fit();
      if (frame.contentDocument?.readyState === 'complete') load();
    };
    // Only instantiate catalogue examples near the viewport.
    const visibility = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting)) { attach(); visibility.disconnect(); }
    }, { rootMargin: '300px' });
    if (gallery) visibility.observe(host);
    else attach();
    return () => {
      visibility.disconnect();
      resize?.disconnect();
      if (session && load) session.frame.removeEventListener('load', load);
      if (session?.host === host) {
        session.host = null;
        if (!session.frame.hasAttribute('data-travelling')) session.frame.parentElement!.style.display = 'none';
      }
    };
  }, [blueprint, gallery, revision, onReady, pool]);
  return <div ref={ref} className={`preview-canvas${gallery ? ' blueprint-visual' : ''}`} data-gallery={gallery} data-canvas={blueprint.slug} />;
}
