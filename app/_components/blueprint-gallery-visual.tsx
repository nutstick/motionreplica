import { PreviewCanvas, type CanvasBlueprint } from './preview-canvas';

export function BlueprintGalleryVisual({ blueprint }: { blueprint: CanvasBlueprint }) {
  return <PreviewCanvas blueprint={blueprint} gallery />;
}
