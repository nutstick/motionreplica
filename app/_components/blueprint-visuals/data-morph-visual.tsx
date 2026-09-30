import { playerCss, playerMarkup } from '../../../lib/implementations/music-player';
import type { BlueprintVisualProps } from '../blueprint-visual-types';
import { VisualFrame } from './visual-frame';

// Gallery specimens sit inside a link, so their controls are decorative.
const playerSpecimen = playerMarkup.replace('<button ', '<span ').replace('</button>', '</span>').replace('type="button" ', '');

export function PlayerVisual(props: BlueprintVisualProps) {
  return <VisualFrame {...props} kind="player">
    <style>{playerCss}</style>
    <div className="specimen-player" dangerouslySetInnerHTML={{ __html: playerSpecimen }} />
  </VisualFrame>;
}

