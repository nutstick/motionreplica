import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function TabsVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="tabs">
      <span className="tab-pill">
        <i /> <b>Overview</b>
        <b>Notes</b>
        <b>Team</b>
      </span>
    </VisualFrame>
  );
}
