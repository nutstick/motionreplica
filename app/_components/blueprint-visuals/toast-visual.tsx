import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';
import { toastCss } from '../../../lib/implementations/toast';

export function ToastVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="toast">
      <style>{toastCss}</style>
      <span className="signal-demo">
        <span className="publish-button">
          <svg viewBox="0 0 20 20"><path d="M10 13V3m-4 4 4-4 4 4M4 12v5h12v-5" /></svg>
          Publish project
        </span>
        <span className="signal-toast">
          <span className="toast-check"><svg viewBox="0 0 20 20"><path d="m5 10 3 3 7-7" /></svg></span>
          <span><strong>Project is live</strong><small>Your changes are ready to share.</small></span>
        </span>
      </span>
    </VisualFrame>
  );
}
