import { countCss } from '../../../lib/implementations/text';
import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function CountVisual({ blueprint, ...props }: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} blueprint={blueprint} kind="count">
      <style>{countCss}</style>
      <span className="count-demo"><span className="count">
      <span className="count-number count-old">{blueprint.from}</span>
      <span className="count-number count-new">{blueprint.to}</span>
      </span><span className="count-control"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span></span>
    </VisualFrame>
  );
}
