import { pickupCss, swipeCss } from '../../../lib/implementations/drag';
import { pressCss } from '../../../lib/implementations/buttons';
import { heartPath, sunRays } from '../../../lib/feedback-shapes';
import { useId, type CSSProperties } from 'react';
import { iconShapes, pathFor } from '../../../lib/icon-shapes';
import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function PatternVisual(props: BlueprintVisualProps) {
  const { blueprint } = props;
  const kind = blueprint.preview;
  const maskId = useId();
  const paths = iconShapes[blueprint.title];
  let specimen;
  if (paths) {
    specimen = (
      <svg className="specimen-icon" viewBox="0 0 24 24">
        {paths.map((shape, index) => (
          <path
            key={index}
            className="specimen-morph"
            d={pathFor(shape, shape.from)}
            style={
              {
                '--path-from': `path("${pathFor(shape, shape.from)}")`,
                '--path-to': `path("${pathFor(shape, shape.to)}")`,
              } as CSSProperties
            }
            fill={shape.fill ? 'currentColor' : 'none'}
            stroke={shape.fill ? 'none' : 'currentColor'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    );
  } else if (blueprint.title === 'Sun ↔ Moon') {
    specimen = (
      <svg className="specimen-icon specimen-theme" viewBox="0 0 24 24">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
            <rect width="24" height="24" fill="white" />
            <circle className="specimen-moon-mask" cx="24" cy="0" r="5" fill="black" />
          </mask>
        </defs>
        <circle cx="12" cy="12" r="5" fill="currentColor" mask={`url(#${maskId})`} />
        <path className="specimen-rays" d={sunRays} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  } else if (kind === 'input') {
    const error = blueprint.title === 'Inline validation shake';
    specimen = (
      <div
        className={`specimen-field ${error ? 'specimen-invalid' : 'specimen-focus'}`}
      >
        <span>Email address</span>
        <div>{error ? 'alex@' : 'alex@example.com'}</div>
        {error && <small>Enter a valid email address.</small>}
      </div>
    );
  } else if (kind === 'check') {
    specimen = (
      <svg className="specimen-checkbox" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path pathLength="100" d="m7 12 3 3 7-7" />
      </svg>
    );
  } else if (kind === 'burst') {
    specimen = (
      <div className="specimen-favorite">
        <svg viewBox="0 0 24 24">
          <path d={heartPath} />
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx="12" cy="12" r="1" style={{
              '--particle-x': `${(Math.cos(i * Math.PI / 3) * 15).toFixed(4)}px`,
              '--particle-y': `${(Math.sin(i * Math.PI / 3) * 15).toFixed(4)}px`,
            } as CSSProperties} />
          ))}
        </svg>
      </div>
    );
  } else if (kind === 'copy') {
    specimen = (
      <div className="specimen-copy">
        <svg className="specimen-pages" viewBox="0 0 24 24">
          <rect x="8" y="3" width="12" height="15" rx="2" />
          <path d="M16 18v3H4V6h4" />
        </svg>
        <svg className="specimen-copied" viewBox="0 0 24 24">
          <path d="m5 12 4 4L19 6" />
        </svg>
      </div>
    );
  } else if (kind === 'radial') {
    specimen = (
      <div className="specimen-radial">
        <svg viewBox="0 0 100 100">
          <circle className="specimen-ring-track" cx="50" cy="50" r="43" />
          <circle
            className="specimen-ring-fill"
            pathLength="100"
            cx="50"
            cy="50"
            r="43"
          />
        </svg>
        <span className="specimen-hold-label">Hold</span>
        <span className="specimen-hold-check">✓</span>
      </div>
    );
  } else if (kind === 'hold') {
    specimen = (
      <div className="specimen-surface specimen-hold">
        <i />
        <span className="specimen-hold-label">Hold to confirm</span>
        <span className="specimen-hold-check">Confirmed</span>
      </div>
    );
  } else if (kind === 'swipe') {
    specimen = (
      <><style>{swipeCss}</style><div className="swipe-demo"><div className="swipe-lane specimen-swipe">
        <span className="swipe-action">Remove</span>
        <div className="swipe-row"><span className="motion-row-copy"><strong>Project notes</strong><small>Updated just now</small></span><span aria-hidden="true">···</span></div>
      </div></div></>
    );
  } else if (kind === 'drag') {
    specimen = (
      <><style>{pickupCss}</style><div className="pickup-lane specimen-drag-lane"><div className="pickup-context"><span aria-hidden="true">⠿</span><span className="motion-row-copy"><strong>Project brief</strong><small>Outline the direction</small></span></div>
        <div className="pickup-row"><span className="pickup-handle">⠿</span><span className="motion-row-copy"><strong>Design review</strong><small>Ready to move</small></span></div><div className="pickup-context"><span aria-hidden="true">⠿</span><span className="motion-row-copy"><strong>Final handoff</strong><small>Share with the team</small></span></div>
      </div></>
    );
  } else if (kind === 'drop') {
    specimen = (
      <div className="specimen-drop">
        <span>Release to move here</span>
        <i>Sample item</i>
      </div>
    );
  } else if (kind === 'underline') {
    specimen = (
      <div className="specimen-underline">
        Read the story
        <i />
      </div>
    );
  } else if (kind === 'hotspot') {
    specimen = (
      <div className="specimen-hotspot">
        <i />
        <span>+</span>
      </div>
    );
  } else if (kind === 'magnet' || kind === 'cursor') {
    specimen = (
      <div
        className={`specimen-surface specimen-magnetic ${kind === 'cursor' ? 'specimen-cursor' : ''}`}
      >
        <span>
          {kind === 'cursor'
            ? 'View project'
            : blueprint.title === 'Magnetic editorial'
              ? 'Read the story'
              : 'Explore'}
        </span>
      </div>
    );
  } else if (kind === 'button') {
    specimen = <><style>{pressCss}</style><div className="press-demo"><span className="press-button specimen-press">Continue</span></div></>;
  } else {
    specimen = (
      <div
        className={`specimen-surface ${kind === 'ripple' ? 'specimen-ripple' : 'specimen-press'}`}
      >
        {kind === 'ripple' && <i />}
        <span>Continue</span>
      </div>
    );
  }
  return (
    <VisualFrame {...props} kind={kind}>
      <div className="pattern-specimen">{specimen}</div>
    </VisualFrame>
  );
}
