import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function TimelineVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="timeline">
      <i />
      <span>09:41</span>
      <span>10:07</span>
      <span>10:22</span>
    </VisualFrame>
  );
}
