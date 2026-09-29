import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function SheetVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="sheet">
      <svg className="sheet-map" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice">
        <path className="sheet-map-streets" d="M-20 48 380 142M-20 164 380 258M46-20 4 260M163-20 109 260M307-20 254 260" />
        <path className="sheet-map-water" d="M-20 202C70 206 98 70 199 97S295 70 380 8" />
        <path className="sheet-map-route" d="M-20 177C65 184 96 45 203 73S296 46 374-8" />
      </svg>
      <span className="sheet-map-label">Canal walk</span>
      <span className="sheet-card">
        <i />
        <b>Along the canal</b>
        <small>A quiet walk beside the water.</small>
      </span>
    </VisualFrame>
  );
}
