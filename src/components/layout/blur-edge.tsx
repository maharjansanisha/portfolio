import type { CSSProperties } from "react";

import "./blur-edge.css";

const layers = Array.from({ length: 8 }, (_, index) => ({
  "--strength": 1 / 2 ** (7 - index),
  "--from": `${index * 12.5}%`,
}));

/** Softens content as it scrolls under a fixed header. */
export function BlurEdge() {
  return (
    <div aria-hidden="true" className="blur-edge pointer-events-none fixed inset-x-0 top-0 z-25 h-24">
      {layers.map((style) => (
        <span key={style["--from"]} style={style as CSSProperties} />
      ))}
    </div>
  );
}
