import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function MarqueeVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="marquee">
      <span>MOVE ✦ WITH INTENT ✦ MOVE ✦</span>
    </VisualFrame>
  );
}
