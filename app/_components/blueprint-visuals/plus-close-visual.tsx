import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function PlusCloseVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="plus-close">
      <span className="plus-close-stroke" />
      <span className="plus-close-stroke" />
    </VisualFrame>
  );
}
