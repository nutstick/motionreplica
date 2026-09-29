'use client';

import { useId, useState, type CSSProperties } from 'react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import type { MotionBlueprint } from '../../../lib/blueprints';
import { LivePreview } from './live-preview';
import { useMotionPlayer } from './use-motion-player';

const propertyName = (value: string) =>
  value === 'd' ? 'path shape' : value.replace(/([A-Z])/g, ' $1').toLowerCase();
const time = (value: number) => `${Math.round(value)}ms`;

function easingPath(easing: string) {
  const numbers = easing.match(/-?\d*\.?\d+/g)?.map(Number);
  if (easing.startsWith('cubic-bezier') && numbers?.length === 4) {
    const [x1, y1, x2, y2] = numbers;
    return `M0 30 C${x1 * 100} ${30 - y1 * 30} ${x2 * 100} ${30 - y2 * 30} 100 0`;
  }
  if (easing === 'ease-out') return 'M0 30 C0 30 58 0 100 0';
  if (easing === 'ease-in') return 'M0 30 C42 30 100 0 100 0';
  if (easing === 'ease-in-out') return 'M0 30 C42 30 58 0 100 0';
  if (easing === 'ease') return 'M0 30 C25 27 25 0 100 0';
  return 'M0 30 L100 0';
}

export function PreviewWorkbench({
  blueprint,
}: {
  blueprint: MotionBlueprint;
}) {
  const [doc, setDoc] = useState<Document | null>(null);
  const capture = useMotionPlayer(doc, blueprint.motion.tracks);
  const [expanded, setExpanded] = useState(false);
  const tracksId = useId();
  const reducedMotion = useReducedMotion();
  const transition = { duration: reducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] as const };
  const [selected, setSelected] = useState<number | null>(null);
  const selectedTrack = capture.tracks.find((track) => track.id === selected);
  const hasMotion = capture.tracks.length > 0;
  return (
    <section
      className="blueprint-preview interactive-inspector"
      aria-label={`${blueprint.title} motion inspector`}
    >
      <LivePreview blueprint={blueprint} onReady={setDoc} />
      <div className="captured-timeline">
        <LayoutGroup id={tracksId}>
            <div className="captured-toolbar" data-expanded={expanded}>
              <button
                className="capture-play"
                disabled={!hasMotion}
                type="button"
                aria-label={capture.playing ? 'Pause' : capture.progress > 0 && capture.progress < 1 ? 'Play' : 'Replay'}
                onClick={capture.playing ? capture.pause : capture.replay}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <motion.path
                    initial={false}
                    animate={{ d: capture.playing
                      ? 'M6 4 C5.45 4 5 4.45 5 5 L5 19 C5 19.55 5.45 20 6 20 L9 20 C9.55 20 10 19.55 10 19 L10 5 C10 4.45 9.55 4 9 4 Z'
                      : 'M8 4 C7.45 4 7 4.45 7 5 L7 19 C7 20 8 20.5 9 19.9 L20 13.4 C21.2 12.7 21.2 11.3 20 10.6 L9 4.1 C8.7 3.9 8.3 3.9 8 4 Z' }}
                    transition={{ duration: reducedMotion ? 0 : 0.18, ease: 'easeInOut' }}
                  />
                  <motion.path
                    d="M15 4h3a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
                    initial={false}
                    animate={{ opacity: capture.playing ? 1 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.18 }}
                  />
                </svg>
              </button>
              <label
                className="captured-seek"
                style={
                  { '--seek-progress': `${capture.progress * 100}%` } as CSSProperties
                }
              >
                <span className="sr-only">Seek motion</span>
                {!expanded && capture.tracks.map((track, index) => (
                  <motion.span
                    className="capture-overlay-curve"
                    key={track.id}
                    layoutId={`curve-${track.id}`}
                    transition={transition}
                    style={{
                      left: `${((track.offset + track.delay) / capture.total) * 100}%`,
                      width: `${(track.duration / capture.total) * 100}%`,
                      color: `var(--motion-track-${index % 4 + 1})`,
                    }}
                  >
                    <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
                      <path d={easingPath(track.easing)} />
                    </svg>
                  </motion.span>
                ))}
                {hasMotion && <i className="capture-cursor" aria-hidden="true" />}
                <input
                  type="range"
                  disabled={!hasMotion}
                  min="0"
                  max="1000"
                  value={Math.round(capture.progress * 1000)}
                  aria-valuetext={time(capture.progress * capture.total)}
                  onChange={(event) => capture.seek(Number(event.target.value) / 1000)}
                />
              </label>
              <div
                className="capture-readout"
                style={
                  {
                    '--time-digits': `${Math.max(3, String(Math.round(capture.total)).length)}ch`,
                  } as CSSProperties
                }
              >
                <span className="sr-only">Playhead </span>
                <strong>
                  <span className="capture-time-value">
                    {Math.round(capture.progress * capture.total)}
                  </span>ms
                </strong>
                <span className="capture-total">
                  {' / '}<span className="capture-time-value">{hasMotion ? Math.round(capture.total) : 0}</span>ms
                </span>
              </div>
              <div className="captured-actions">
                <label>
                  <span className="sr-only">Replay speed</span>
                  <select
                    value={capture.speed}
                    onChange={(event) => capture.changeSpeed(Number(event.target.value))}
                  >
                    <option value="0.25">0.25×</option>
                    <option value="0.5">0.5×</option>
                    <option value="1">1×</option>
                  </select>
                </label>
                <button
                  className="capture-disclosure"
                  disabled={!hasMotion}
                  type="button"
                  aria-label={`${expanded ? 'Collapse' : 'Expand'} ${capture.tracks.length} motion tracks`}
                  title={expanded ? 'Hide tracks' : 'Show tracks'}
                  aria-expanded={expanded}
                  aria-controls={tracksId}
                  onClick={() => setExpanded(!expanded)}
                >
                  <svg className="capture-layers" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 6 7-4 7 4-7 4-7-4Zm0 4 7 4 7-4M3 14l7 4 7-4" />
                  </svg>
                  <span>{capture.tracks.length}</span>
                </button>
              </div>
            </div>
            <div id={tracksId}>
            <AnimatePresence initial={false}>
            {expanded && hasMotion && (
            <motion.div
              key="tracks"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={transition}
            >
              <div
                className="captured-tracks"
                aria-label="Animation tracks"
              >
                {capture.tracks.map((track, index) => (
                  <button
                    type="button"
                    key={track.id}
                    className="captured-track"
                    style={
                      {
                        '--track-color': [
                          'var(--motion-track-1)',
                          'var(--motion-track-2)',
                          'var(--motion-track-3)',
                          'var(--motion-track-4)',
                        ][index % 4],
                      } as CSSProperties
                    }
                    aria-pressed={selected === track.id}
                    onClick={() =>
                      setSelected(selected === track.id ? null : track.id)
                    }
                  >
                    <span className="captured-track-name">
                      <strong>
                        <i aria-hidden="true" />
                        {track.element}
                      </strong>
                      <small>
                        {track.properties.map(propertyName).join(', ')}
                      </small>
                    </span>
                    <span className="captured-track-rail">
                      <motion.span
                        layoutId={`curve-${track.id}`}
                        transition={transition}
                        className="captured-track-bar"
                        style={{
                          left: `${((track.offset + track.delay) / capture.total) * 100}%`,
                          width: `${Math.max(0.5, (track.duration / capture.total) * 100)}%`,
                        }}
                      >
                        <svg
                          viewBox="0 0 100 30"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                        >
                          <path d={easingPath(track.easing)} />
                        </svg>
                      </motion.span>
                      <i style={{ left: `${capture.progress * 100}%` }} />
                    </span>
                  </button>
                ))}
              </div>
              {selectedTrack && (
                <dl className="captured-details">
                  <div>
                    <dt>Duration</dt>
                    <dd>{time(selectedTrack.duration)}</dd>
                  </div>
                  <div>
                    <dt>Delay</dt>
                    <dd>{time(selectedTrack.delay)}</dd>
                  </div>
                  <div>
                    <dt>Easing</dt>
                    <dd>{selectedTrack.easing}</dd>
                  </div>
                </dl>
              )}
            </motion.div>
            )}
            </AnimatePresence>
            </div>
        </LayoutGroup>
      </div>
    </section>
  );
}
