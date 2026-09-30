'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { MotionBlueprint } from '../../../lib/blueprints';
import { previewDocument, stageColors } from '../../../lib/preview-document';


const hints: Record<string, string> = {
  gallery: 'Hover a photo to explore. Click, tap, or press Enter to grow the photo across the gallery area; close the photo or press Escape to restore.',
  player: 'Expand the player to follow the artwork into its larger view. Collapse it or press Escape to return.',
  toast: 'Publish to preview the confirmation. It enters, holds briefly, then slips away.',
  sheet: 'Select Canal walk to open the sheet. Close it or press Escape to slide it away.',
  toggle: 'Click the switch, or focus it and press Space.',
  drag: 'Drag the handle, or use Space and the arrow keys.',
  copy: 'Copy the sample text: the document icon fades upward as a checkmark appears.',
  swipe: 'Swipe the row left, or choose Actions.',
  magnet: 'Move your pointer around the button.',
  ripple: 'Press different parts of the button.',
  hotspot: 'Select the marker to open its details.',
  segment: 'Select a tab, or use the arrow keys.',
};

export function LivePreview({
  blueprint,
  onReady,
}: {
  blueprint: MotionBlueprint;
  onReady: (document: Document) => void;
}) {
  const [revision, setRevision] = useState(0);
  const [scale, setScale] = useState<number | null>(null);
  const [previewDoc, setPreviewDoc] = useState<Document | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const doc = frameRef.current?.contentDocument;
    if (doc?.readyState === 'complete' && doc.querySelector('main')) {
      setPreviewDoc(doc);
      onReady(doc);
    }
  }, [onReady, revision]);
  useEffect(() => {
    const main = previewDoc?.querySelector('main');
    const specimen = previewDoc?.querySelector<HTMLElement>('.stage-specimen');
    const view = previewDoc?.defaultView;
    if (!previewDoc || !main || !specimen || !view) return;
    const resize = () => {
      const width = Math.max(main.offsetWidth, main.scrollWidth);
      const height = main.offsetHeight;
      const zoom =
        scale ??
        Math.min(
          1.5,
          (view.innerWidth - 40) / Math.max(width, 1),
          (view.innerHeight - 72) / Math.max(height, 1),
        );
      main.style.transform = `scale(${zoom})`;
      specimen.style.width = `${width * zoom}px`;
      specimen.style.height = `${height * zoom}px`;
      previewDoc.body.style.minWidth = `${width * zoom + 40}px`;
    };
    const observer = new ResizeObserver(resize);
    observer.observe(main);
    view.addEventListener('resize', resize);
    resize();
    return () => {
      observer.disconnect();
      view.removeEventListener('resize', resize);
    };
  }, [scale, previewDoc]);
  useEffect(() => {
    if (!previewDoc) return;
    const syncTheme = () => {
      const palette = getComputedStyle(document.documentElement);
      // A palette change is not a specimen interaction to record.
      previewDoc.documentElement.setAttribute('data-syncing-theme', '');
      for (const [name, token] of Object.entries(stageColors))
        previewDoc.documentElement.style.setProperty(
          name,
          palette.getPropertyValue(token),
        );
      previewDoc.documentElement.dataset.theme =
        document.documentElement.dataset.theme ?? 'light';
      previewDoc.getAnimations(); // Flush the new colors with transitions disabled.
      previewDoc.documentElement.removeAttribute('data-syncing-theme');
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, [previewDoc]);
  const source = useMemo(
    () => previewDocument(blueprint.code['html-css']),
    [blueprint.code],
  );

  return (
    <div className="live-preview" data-preview={blueprint.preview}>
      <div className="stage-toolbar">
        <h2>Playground</h2>
        <div className="stage-tools">
          <button
            type="button"
            aria-label="Change specimen zoom"
            onClick={() =>
              setScale((value) =>
                value === null
                  ? 1
                  : value === 1
                    ? 1.5
                    : value === 1.5
                      ? 2
                      : null,
              )
            }
          >
            {scale === null ? 'Fit' : `${Math.round(scale * 100)}%`}
          </button>
          <button
            type="button"
            onClick={() => setRevision((value) => value + 1)}
          >
            Reset demo
          </button>
        </div>
      </div>
      {/* Catalogue-owned examples run in their own document so sample selectors and styles stay isolated. */}
      <iframe
        ref={frameRef}
        key={revision}
        title={`${blueprint.title}: try the interaction`}
        srcDoc={source}
        allow="clipboard-write"
        onLoad={(event) => {
          const doc = event.currentTarget.contentDocument;
          if (doc) {
            setPreviewDoc(doc);
            onReady(doc);
          }
        }}
      />
      <div className="live-preview-footer">
        <p>
          {hints[blueprint.preview] ??
            'Use the control to try the interaction.'}
        </p>
      </div>
    </div>
  );
}
