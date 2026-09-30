'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { BlueprintCard } from '../../lib/blueprints';
import { BlueprintGalleryVisual } from './blueprint-gallery-visual';
import { SiteHeader } from './site-header';
import { CopyButton } from './copy-button';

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
  blueprints: BlueprintCard[];
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<string>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [storageMessage, setStorageMessage] = useState('');
  const [mcpUrl, setMcpUrl] = useState('');
  const mcpConfig = mcpUrl
    ? JSON.stringify({ mcpServers: { 'motion-blueprint': { url: mcpUrl } } }, null, 2)
    : '';

  useEffect(() => {
    const siteUrl = process.env.NEXT_PUBLIC_URL?.trim() || window.location.origin;
    setMcpUrl(new URL('/mcp', siteUrl).href);
  }, []);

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
              A reference for things
              <br />
              that move.
            </h1>
            <p>Interface motion you can inspect, adjust, and build.</p>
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
              <span role="status">
                {visible.length}{' '}
                {visible.length === 1 ? 'blueprint' : 'blueprints'}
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
              role="group"
              aria-label="Filter by category"
            >
              {filters.map((item) => (
                <button
                  className="filter"
                  type="button"
                  key={item}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {item === 'all'
                    ? 'All motion'
                    : item[0].toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>
            <button
              className="saved-filter"
              type="button"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((value) => !value)}
            >
              Saved <span>{saved.length}</span>
            </button>
          </div>
          {storageMessage && (
            <p className="storage-message" role="status">
              {storageMessage}
            </p>
          )}
          <div className="gallery">
            {visible.map((blueprint) => (
              <article className="motion-card" key={blueprint.slug}>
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
                    viewBox="0 0 24 24"
                    width="17"
                    height="17"
                    fill={
                      saved.includes(blueprint.slug) ? 'currentColor' : 'none'
                    }
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M6 4h12v17l-6-4-6 4Z" />
                  </svg>
                </button>
              </article>
            ))}
          </div>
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
                  setQuery('');
                  setFilter('all');
                  setSavedOnly(false);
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
          <span>Motion Blueprint</span>
          <span>Study the details. Make it your own.</span>
        </footer>
      </main>
    </div>
  );
}
