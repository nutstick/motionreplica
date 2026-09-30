import type { ComponentType } from 'react';
import { visualKind } from './blueprint-visual-kind';
import type { BlueprintVisualProps } from './blueprint-visual-types';
import { BookmarkVisual } from './blueprint-visuals/bookmark-visual';
import { CountVisual } from './blueprint-visuals/count-visual';
import { PatternVisual } from './blueprint-visuals/pattern-visual';
import { LoaderVisual } from './blueprint-visuals/loader-visual';
import { MarqueeVisual } from './blueprint-visuals/marquee-visual';
import { MenuVisual } from './blueprint-visuals/menu-visual';
import { PlusCloseVisual } from './blueprint-visuals/plus-close-visual';
import { SheetVisual } from './blueprint-visuals/sheet-visual';
import { StackVisual } from './blueprint-visuals/stack-visual';
import { TabsVisual } from './blueprint-visuals/tabs-visual';
import { TimelineVisual } from './blueprint-visuals/timeline-visual';
import { ToastVisual } from './blueprint-visuals/toast-visual';
import { ToggleVisual } from './blueprint-visuals/toggle-visual';
import { GalleryVisual } from './blueprint-visuals/gallery-visual';
import { PlayerVisual } from './blueprint-visuals/data-morph-visual';

const visualRenderers: Partial<
  Record<string, ComponentType<BlueprintVisualProps>>
> = {
  gallery: GalleryVisual,
  player: PlayerVisual,
  bookmark: BookmarkVisual,
  count: CountVisual,
  loader: LoaderVisual,
  marquee: MarqueeVisual,
  menu: MenuVisual,
  'plus-close': PlusCloseVisual,
  segment: TabsVisual,
  sheet: SheetVisual,
  stack: StackVisual,
  tabs: TabsVisual,
  timeline: TimelineVisual,
  toast: ToastVisual,
  toggle: ToggleVisual,
};

export function BlueprintGalleryVisual(props: BlueprintVisualProps) {
  const Visual = visualRenderers[visualKind(props.blueprint)] ?? PatternVisual;
  return <Visual {...props} />;
}
