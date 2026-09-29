// A generated, representative inspection take. The live demo remains interactive.
export type MotionTrack = {
  id: number;
  element: string;
  selector: string;
  properties: string[];
  duration: number;
  delay: number;
  offset: number;
  easing: string;
  effectEasing: string;
  frames: Keyframe[];
  pseudoElement: string | null;
  loop: boolean;
  textContent?: string;
  create?: { parent: string; html: string };
};
export type MotionTake = { sourceHash: string; tracks: MotionTrack[] };
