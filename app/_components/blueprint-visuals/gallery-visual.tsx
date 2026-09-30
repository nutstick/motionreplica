import Image from 'next/image';
import { galleryImages, galleryTiles } from '../../../lib/gallery-images';
import { galleryCss } from '../../../lib/implementations/gallery';
import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

export function GalleryVisual(props: BlueprintVisualProps) {
  return <VisualFrame {...props} kind="gallery">
    <style>{galleryCss}</style>
    <div className="focus-demo"><div className="focus-viewport"><div className="focus-grid">
      {galleryTiles.map((imageIndex, index) => {
        const image = galleryImages[imageIndex];
        return <span className="focus-card" key={index}>
          <Image src={image.local} alt="" width={720} height={480} sizes="160px" />
        </span>;
      })}
    </div></div></div>
  </VisualFrame>;
}
