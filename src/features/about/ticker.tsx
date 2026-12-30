"use client";

import { useEffect, useRef } from "react";

/** The reference's speed. */
const pixelsPerSecond = 60;

/**
 * A line of large text moving left at a steady speed. With reduced motion it
 * stands still and wraps (see `about.css`). As in the reference, pointing at it
 * does not slow it, and it has no pause control.
 */
export function Ticker({ items }: { items: readonly string[] }) {
  const ref = useRef<HTMLUListElement>(null);

  // The duration depends on the text's width, which changes with the type size.
  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const observer = new ResizeObserver(() => {
      list.parentElement?.style.setProperty("--ticker-duration", `${list.offsetWidth / pixelsPerSecond}s`);
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-label="Disciplines" className="about-ticker overflow-hidden">
      <div className="about-ticker-track flex w-max">
        {/* Twice, so the loop has no seam. */}
        {[false, true].map((duplicate) => (
          <ul
            key={String(duplicate)}
            ref={duplicate ? undefined : ref}
            aria-hidden={duplicate || undefined}
            className="about-ticker-list flex shrink-0"
          >
            {items.map((item) => (
              <li key={item} className="whitespace-pre">{`${item} – `}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
