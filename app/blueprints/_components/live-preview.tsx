'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { MotionBlueprint } from '../../../lib/blueprints';
import { PreviewCanvas } from '../../_components/preview-canvas';
import { specimenFitScale } from '../../../lib/preview-document';


const hints: Record<string, string> = {
  'prompt-sheet': 'Choose Trading, Alerts, or Connect X to launch each themed prompt sheet with its orbital badges and blur-to-sharp reveal. Press ×, click the scrim, or press Escape to dismiss.',
  'lift-to-pay': 'Drag the arrow upward past the threshold and let go to pay, or release early to spring back. Click or press Space to preview the full lift sequence; choose Done or Escape to reset.',
  'glass-modal': 'Close the frosted modal or press Escape to collapse it into the floating pill; click the pill to bring it back. Switch tracks or drag the sliders inside.',
  sidebar: 'Hover or focus a topic to preview its active state. Click to select; Up, Down, Home, and End move keyboard focus.',
  table: 'Drag the right edge or use Narrow table to tuck values beside each title. Arrow keys resize the focused handle; status headings collapse their groups.',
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
  const ready = useCallback((doc: Document) => {
    setScale(doc.documentElement.dataset.specimenZoom ? Number(doc.documentElement.dataset.specimenZoom) : null);
    setPreviewDoc(doc); onReady(doc);
  }, [onReady]);
  useEffect(() => {
    if (!previewDoc) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // Let an open specimen consume the first Escape before leaving the page.
      if (previewDoc.querySelector('[aria-expanded="true"], dialog[open]')) return;
      event.preventDefault();
      document.querySelector<HTMLAnchorElement>('.playground-close')?.click();
    };
    previewDoc.addEventListener('keydown', escape, true);
    return () => previewDoc.removeEventListener('keydown', escape, true);
  }, [previewDoc]);
  useEffect(() => {
    const main = previewDoc?.querySelector('main');
    const specimen = previewDoc?.querySelector<HTMLElement>('.stage-specimen');
    const view = previewDoc?.defaultView;
    if (!previewDoc || !main || !specimen || !view) return;
    const resize = () => {
      const width = Math.max(main.offsetWidth, main.scrollWidth);
      const height = main.offsetHeight;
      const zoom = scale ?? specimenFitScale(width, height, view.innerWidth, view.innerHeight);
      main.style.transform = `scale(${zoom})`;
      specimen.style.width = `${width * zoom}px`;
      specimen.style.height = `${height * zoom}px`;
      previewDoc.documentElement.toggleAttribute('data-manual-zoom', scale !== null);
      if (scale === null) delete previewDoc.documentElement.dataset.specimenZoom;
      else previewDoc.documentElement.dataset.specimenZoom = String(scale);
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

  return (
    <div className="live-preview" data-preview={blueprint.preview} data-ready={Boolean(previewDoc)}>
      <div className="stage-toolbar">
        <div className="stage-heading">
          <Link className="playground-close" href="/" scroll={false} aria-label="Close playground" title="Close playground (Escape)">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
          </Link>
        <h2>Playground</h2>
        </div>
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
            onClick={() => { setPreviewDoc(null); setScale(null); setRevision((value) => value + 1); }}
          >
            Reset demo
          </button>
        </div>
      </div>
      <PreviewCanvas blueprint={blueprint} revision={revision} onReady={ready} />
      <div className="live-preview-footer">
        <p>
          {hints[blueprint.preview] ??
            'Use the control to try the interaction.'}
        </p>
      </div>
    </div>
  );
}
