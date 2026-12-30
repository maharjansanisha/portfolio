type Drift = {
  /** The share of the scrolled distance that the layer moves. */
  speed: number;
  scrollY: number;
  /** Where the layer rests, from the top of the page. */
  layerTop: number;
  viewportHeight: number;
  /** The furthest the layer may move either way. Left out, it is not limited. */
  room?: number;
};

/**
 * How far a layer has moved, as in the reference. A layer visible when the page
 * loads counts from the top of the page; any other from where it reaches the top
 * of the screen.
 */
export function drift({ speed, scrollY, layerTop, viewportHeight, room = Infinity }: Drift) {
  const origin = layerTop < viewportHeight ? 0 : layerTop;
  const limit = Math.max(room, 0);
  return Math.min(limit, Math.max(-limit, speed * (scrollY - origin)));
}
