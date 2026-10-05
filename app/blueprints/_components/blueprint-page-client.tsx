'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import type { MotionBlueprint } from '../../../lib/blueprints';
import { microTransition } from '../../../lib/motion-timing';
import { BlueprintGalleryVisual } from '../../_components/blueprint-gallery-visual';
import { SiteHeader } from '../../_components/site-header';
import { PreviewWorkbench } from './preview-workbench';
import { BuildSection } from './build-section';

type Recommendation = Pick<
  MotionBlueprint,
  'slug' | 'title' | 'category' | 'timing' | 'preview' | 'from' | 'to'
> & { code: Pick<MotionBlueprint['code'], 'html-css'> };

function Breakdown({ blueprint }: { blueprint: MotionBlueprint }) {
  const phases = blueprint.breakdown.phases.length
    ? blueprint.breakdown.phases
    : [blueprint.frames];

  return (
    <>
      <div className="phase-timeline" aria-label="Animation frame timeline">
        <div className="timeline-track" aria-hidden="true">
          {phases.map((phase, index) => (
            <span
              key={`${phase}-${index}`}
              style={{
                left: `${phases.length === 1 ? 0 : (index / (phases.length - 1)) * 100}%`,
              }}
            />
          ))}
        </div>
        <div className="timeline-phases">
          {phases.map((phase, index) => (
            <div key={phase}>
              <b>{String(index + 1).padStart(2, '0')}</b>
              <p>{phase}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="breakdown-panel">
        <section className="breakdown-intent">
          <h3>Motion intent</h3>
          <p>{blueprint.breakdown.intent}</p>
          <p>{blueprint.breakdown.durationRationale}</p>
          <p>{blueprint.breakdown.easingRationale}</p>
        </section>
        <section>
          <h3>Motion specification</h3>
          <dl className="breakdown-spec">
            <div>
              <dt>Trigger</dt>
              <dd>{blueprint.trigger}</dd>
            </div>
            <div>
              <dt>Timing</dt>
              <dd>{blueprint.timing}</dd>
            </div>
            <div>
              <dt>Easing</dt>
              <dd>{blueprint.easing}</dd>
            </div>
          </dl>
        </section>
        <section>
          <h3>Animated properties</h3>
          <div className="property-chips">
            {blueprint.breakdown.animatedProperties.map((property) => (
              <span key={property}>{property}</span>
            ))}
          </div>
        </section>
        <section>
          <h3>Implementation notes</h3>
          <ul>
            {blueprint.breakdown.implementationNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Reduced motion</h3>
          <p>{blueprint.breakdown.reducedMotion}</p>
          <ul>
            {blueprint.breakdown.accessibility.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Avoid</h3>
          <ul>
            {blueprint.breakdown.avoid.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export type BlueprintPageClientProps = {
  blueprint: MotionBlueprint;
  formattedCode: MotionBlueprint['code'];
  recommendations: Recommendation[];
};

export function BlueprintPageClient({
  blueprint,
  formattedCode,
  recommendations,
}: BlueprintPageClientProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      document.querySelector<HTMLAnchorElement>('.playground-close')?.click();
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [blueprint.slug]);

  return (
    <MotionConfig reducedMotion="user" transition={microTransition}>
      <motion.div className="blueprint-page-shell">
        <a className="skip-link" href="#blueprint-content">
          Skip to blueprint
        </a>
        <main className="blueprint-page-main" id="blueprint-content">
          <div className="blueprint-header-row">
            <SiteHeader />
            <motion.section className="blueprint-page-intro">
              <nav className="blueprint-breadcrumb" aria-label="Breadcrumb">
                <Link href="/#library">Blueprints</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{blueprint.title}</span>
              </nav>
              <div className="blueprint-title-row">
                <div>
                  <p className="detail-kicker">{blueprint.category} blueprint</p>
                  <h1 tabIndex={-1}>{blueprint.title}</h1>
                  <p>{blueprint.description}</p>
                  {blueprint.reference && <p className="blueprint-reference">
                    Inspired by <a href={blueprint.reference.url} target="_blank" rel="noreferrer">{blueprint.reference.author} on X ↗</a>{blueprint.relatedReferences?.map(reference => <span key={reference.url}> · <a href={reference.url} target="_blank" rel="noreferrer">{reference.author} on X ↗</a></span>)}
                  </p>}
                </div>
              </div>
            </motion.section>
          </div>
          <div className="playground-column">
            <PreviewWorkbench key={blueprint.slug} blueprint={blueprint} />
          </div>
          <motion.div
            className="blueprint-details-column"
            key={blueprint.slug}
            initial={reduceMotion ? false : { opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.36,
              delay: reduceMotion ? 0 : 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
          <BuildSection blueprint={blueprint} formattedCode={formattedCode} />

          <motion.section
            className="blueprint-breakdown"
            aria-labelledby="breakdown-heading"
          >
            <div className="section-heading">
              <div>
                <h2 id="breakdown-heading">Animation breakdown</h2>
                <p>
                  Frame phases, motion intent, implementation constraints and
                  accessible alternatives.
                </p>
              </div>
              <span>{blueprint.timing}</span>
            </div>
            <Breakdown blueprint={blueprint} />
          </motion.section>
        <section
          className="blueprint-recommendations"
          aria-labelledby="recommendations-heading"
        >
          <div className="recommendations-heading">
            <h2 id="recommendations-heading">Related blueprints</h2>
            <Link href="/#library">
              Browse all blueprints <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="recommendations-grid">
            {recommendations.map((recommendation) => (
              <motion.div
                key={recommendation.slug}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={microTransition}
              >
                <Link
                  href={`/blueprints/${recommendation.slug}`}
                  aria-label={`Open ${recommendation.title} blueprint`}
                >
                  <BlueprintGalleryVisual blueprint={recommendation} />
                  <span>
                    <strong>{recommendation.title}</strong>
                    <small>
                      {recommendation.category} · {recommendation.timing}
                    </small>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
          </motion.div>
        </main>
      </motion.div>
    </MotionConfig>
  );
}
