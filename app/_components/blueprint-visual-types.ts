import type { MotionBlueprint } from '../../lib/blueprints';

export type BlueprintVisualData = Pick<MotionBlueprint, 'title' | 'preview' | 'from' | 'to' | 'timing'>;

export type BlueprintVisualProps = {
  blueprint: BlueprintVisualData;
  large?: boolean;
  active?: boolean;
};
