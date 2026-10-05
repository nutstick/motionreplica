'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import type { BlueprintGalleryCard } from '../../lib/blueprints';
import { BlueprintGalleryVisual } from './blueprint-gallery-visual';
import { SiteHeader } from './site-header';
import { CopyButton } from './copy-button';
import { MasonryCard, MasonryGallery, previewRatio } from './masonry-gallery';
import { useGalleryNavigation } from './gallery-navigation';

const filters = [
  'all',
  'interaction',
  'navigation',
  'loading',
  'layout',
  'text',
] as const;
const savedKey = 'motion-blueprint-saved';

export function BlueprintLibrary({
  blueprints,
}: {
  blueprints: BlueprintGalleryCard[];
}) {
  const { library, setLibrary } = useGalleryNavigation();
  const { query, filter, savedOnly } = library;
  const setQuery = (query: string) => setLibrary({ ...library, query });
  const setFilter = (filter: string) => setLibrary({ ...library, filter });
  const [saved, setSaved] = useState<string[]>([]);
  const [storageMessage, setStorageMessage] = useState('');
  const [mcpUrl, setMcpUrl] = useState('');
  const mcpConfig = mcpUrl
    ? JSON.stringify({ mcpServers: { motionreplica: { url: mcpUrl } } }, null, 2)
    : '';

  useEffect(() => {
    const siteUrl = process.env.NEXT_PUBLIC_URL?.trim() || window.location.origin;
    setMcpUrl(new URL('/mcp', siteUrl).href);
  }, []);
  const reducedMotion = useReducedMotion();
  const filtersRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

  useLayoutEffect(() => {
    const container = filtersRef.current;
    if (!container) return;
    const measure = () => {
      const active = container.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
      if (!active) return;
      setIndicator({ x: active.offsetLeft, y: active.offsetTop, width: active.offsetWidth, height: active.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    container.querySelectorAll('button').forEach(button => observer.observe(button));
    return () => observer.disconnect();
  }, [filter]);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(
        localStorage.getItem(savedKey) ?? '[]',
      );
      if (Array.isArray(stored))
        setSaved(
          stored.filter((slug): slug is string => typeof slug === 'string'),
        );
    } catch {
      /* An empty collection works without local storage. */
    }
  }, []);

  function toggleSaved(slug: string) {
    const next = saved.includes(slug)
      ? saved.filter((item) => item !== slug)
      : [...saved, slug];
    setSaved(next);
    try {
      localStorage.setItem(savedKey, JSON.stringify(next));
      setStorageMessage('');
    } catch {
      setStorageMessage(
        'Saved for this visit. Browser storage is unavailable.',
      );
    }
  }

  const search = query.trim().toLowerCase();
  const visible = blueprints.filter(
    (blueprint) =>
      (filter === 'all' || blueprint.tags.split(' ').includes(filter)) &&
      (!savedOnly || saved.includes(blueprint.slug)) &&
      `${blueprint.title} ${blueprint.category} ${blueprint.tags}`
        .toLowerCase()
        .includes(search),
  );

  return (
    <div className="app-shell">
      <a className="skip-link" href="#library">
        Skip to library
      </a>
      <SiteHeader />
      <main>
        <section className="intro" aria-labelledby="intro-title">
          <div>
            <h1 id="intro-title">
              Cool motion from the internet.
              <br />
              Replicated so you don’t have to.
            </h1>
            <p>Inspect the details, tweak the motion, and grab the code.</p>
          </div>
          <p className="intro-note">
            {blueprints.length} blueprints
            <br />
            From first frame to source code.
          </p>
        </section>

        <section id="library" aria-labelledby="library-title">
          <div className="toolbar">
            <div className="library-heading">
              <h2 id="library-title">The library</h2>
              <span role="status" aria-atomic="true">
                <span className="sr-only">{visible.length} {visible.length === 1 ? 'blueprint' : 'blueprints'}</span>
                <span aria-hidden="true">
                  <span className="library-count">
                    <AnimatePresence initial={false}>
                      <motion.span
                        key={visible.length}
                        initial={{ opacity: 0, y: reducedMotion ? 0 : '65%' }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reducedMotion ? 0 : '-65%' }}
                        transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                      >
                        {visible.length}
                      </motion.span>
                    </AnimatePresence>
                  </span>{' '}
                  {visible.length === 1 ? 'blueprint' : 'blueprints'}
                </span>
              </span>
            </div>
            <label className="search">
              <span className="sr-only">Search blueprints</span>
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search blueprints…"
              />
            </label>
          </div>
          <div className="library-controls">
            <div
              className="filters"
              ref={filtersRef}
              data-indicator-ready={indicator !== null}
              role="group"
              aria-label="Filter by category"
            >
              {indicator && (
                <motion.span
                  className="filter-indicator"
                  aria-hidden="true"
                  initial={false}
                  animate={{ ...indicator, scaleX: reducedMotion ? 1 : [1, 1.25, 1] }}
                  transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
              {filters.map((item) => (
                <button
                  className="filter"
                  type="button"
                  key={item}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  <span>{item === 'all'
                    ? 'All motion'
                    : item[0].toUpperCase() + item.slice(1)}</span>
                </button>
              ))}
            </div>
            <button
              className="saved-filter"
              type="button"
              aria-pressed={savedOnly}
              onClick={() => setLibrary({ ...library, savedOnly: !savedOnly })}
            >
              Saved <span>{saved.length}</span>
            </button>
          </div>
          {storageMessage && (
            <p className="storage-message" role="status">
              {storageMessage}
            </p>
          )}
          <MasonryGallery>
            {visible.map((blueprint) => (
              <MasonryCard className="motion-card" key={blueprint.slug} style={{ '--preview-ratio': previewRatio(blueprint.preview) } as CSSProperties}>
                <Link
                  className="card-open"
                  href={`/blueprints/${blueprint.slug}`}
                  aria-label={`Open ${blueprint.title} blueprint`}
                >
                  <BlueprintGalleryVisual blueprint={blueprint} />
                  <span className="card-footer">
                    <strong>{blueprint.title}</strong>
                    <span>
                      <small>{blueprint.category}</small>
                      <small>{blueprint.timing}</small>
                    </span>
                  </span>
                </Link>
                <button
                  className="save-button"
                  type="button"
                  onClick={() => toggleSaved(blueprint.slug)}
                  aria-label={`${saved.includes(blueprint.slug) ? 'Unsave' : 'Save'} ${blueprint.title}`}
                  aria-pressed={saved.includes(blueprint.slug)}
                >
                  <svg
                    className="save-button-symbol"
                    viewBox="0 0 24 24"
                    width="17"
                    height="17"
                    aria-hidden="true"
                  >
                    <path className="save-button-fill" d="M6 4h12v17l-6-4-6 4Z" />
                    <path
                      d="M6 4h12v17l-6-4-6 4Z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </MasonryCard>
            ))}
          </MasonryGallery>
          {visible.length === 0 && (
            <div className="no-results">
              <h3>
                {savedOnly && saved.length === 0
                  ? 'Keep a few for later.'
                  : 'No matching blueprints.'}
              </h3>
              <p>
                {savedOnly && saved.length === 0
                  ? 'Use the bookmark on a preview to save it in this browser.'
                  : 'Try another search or browse the full library.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setLibrary({ query: '', filter: 'all', savedOnly: false });
                }}
              >
                Show all blueprints
              </button>
            </div>
          )}
        </section>

        <section className="mcp-section" id="mcp" aria-labelledby="mcp-heading">
          <div>
            <h2 id="mcp-heading">
              The same library,
              <br />
              in your editor.
            </h2>
            <p>
              Connect through MCP to search blueprints and retrieve motion
              specifications, prompts, and code.
            </p>
            <p className="mcp-instructions">
              Add this configuration to your MCP client, or use the endpoint URL
              in clients that ask for a remote server address.
            </p>
          </div>
          <div className="mcp-connect">
            <div className="code-toolbar">
              <span>MCP configuration</span>
              {mcpConfig && <CopyButton text={mcpConfig} label="Copy config" />}
            </div>
            <pre>
              <code>{mcpConfig || 'Loading configuration…'}</code>
            </pre>
          </div>
        </section>
        <footer className="site-footer">
          <span>MotionReplica</span>
          <span>Study the details. Make it your own.</span>
        </footer>
      </main>
    </div>
  );
}
