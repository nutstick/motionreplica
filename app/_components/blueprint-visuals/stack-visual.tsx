import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function StackVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="stack">
      <span />
      <span />
      <span>
        <b>Make room</b>
        <small>Motion blueprint</small>
      </span>
    </VisualFrame>
  );
}
