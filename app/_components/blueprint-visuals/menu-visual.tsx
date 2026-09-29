import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function MenuVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="menu">
      <i />
      <i />
      <i />
    </VisualFrame>
  );
}
