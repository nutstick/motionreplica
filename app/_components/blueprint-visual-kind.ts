import type { BlueprintVisualData } from './blueprint-visual-types';

const visualKinds: Partial<Record<string, string>> = {
  'Bookmark outline ↔ filled': 'bookmark',
  'Plus ↔ Close': 'plus-close',
};

export function visualKind(blueprint: BlueprintVisualData) {
  return visualKinds[blueprint.title] ?? blueprint.preview;
}
