"use client";

import { useEffect, useRef } from "react";

/** The reference's speed. */
const pixelsPerSecond = 60;
/** Enough repeats for one set to outrun a 1920px screen. */
const repeats = [0, 1, 2, 3];

/**
 * A large line moving left, leading into the story. It is decorative, so it is
 * hidden from assistive technology. As in the reference it has no pause control.
 * With reduced motion it stands still and shows the phrase once.
 */
export function StoryTicker({ phrase }: { phrase: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  // The duration depends on the text's width, which changes with the type size.
  useEffect(() => {
    const set = ref.current;
    if (!set) return;
    const observer = new ResizeObserver(() => {
      set.parentElement?.style.setProperty("--ticker-duration", `${set.offsetWidth / pixelsPerSecond}s`);
    });
    observer.observe(set);
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-hidden="true" className="case-ticker">
      <div className="case-ticker-track">
        {/* Two sets, so the loop has no seam. */}
        {[0, 1].map((set) => (
          <span key={set} ref={set === 0 ? ref : undefined} className="case-ticker-set">
            {repeats.map((repeat) => (
              <span key={repeat} className="whitespace-pre">{`${phrase} – `}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
