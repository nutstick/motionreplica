import type { CSSProperties, ReactNode } from 'react';
import type { BlueprintVisualProps } from '../blueprint-visual-types';

export function VisualFrame({
  blueprint,
  kind,
  large = false,
  active = false,
  stateTransition = false,
  children,
}: BlueprintVisualProps & {
  kind: string;
  stateTransition?: boolean;
  children: ReactNode;
}) {
  const className = [
    'blueprint-visual',
    stateTransition ? 'visual-state-transition' : '',
    `visual-${kind}`,
    large ? 'is-large' : '',
    active ? 'is-active' : '',
  ]
    .filter(Boolean)
    .join(' ');
  const style = { '--preview-duration': blueprint.timing } as CSSProperties;

  return (
    <div className={className} style={style} aria-hidden="true">
      {children}
    </div>
  );
}
