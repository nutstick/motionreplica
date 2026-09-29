import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function LoaderVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="loader">
      <span className="loader-ring" />
      <b>SYNCING</b>
    </VisualFrame>
  );
}
