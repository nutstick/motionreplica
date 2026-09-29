import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function ToggleVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="toggle">
      <span className="toggle-track">
        <span className="toggle-knob" />
      </span>
    </VisualFrame>
  );
}
