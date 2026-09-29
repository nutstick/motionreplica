import { bookmarkPath } from '../../../lib/feedback-shapes';
import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function BookmarkVisual(props: BlueprintVisualProps) {
  return (
    <VisualFrame {...props} kind="bookmark">
      <svg className="bookmark-symbol" viewBox="0 0 24 24" focusable="false">
        <path
          className="bookmark-fill"
          d={bookmarkPath}
        />
        <path
          className="bookmark-outline"
          d={bookmarkPath}
        />
      </svg>
    </VisualFrame>
  );
}
