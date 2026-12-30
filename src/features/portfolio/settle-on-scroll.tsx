"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Eases each `[data-settle]` layer from 110% to 100% while it scrolls from the
 * bottom edge of the viewport until all of it is in view, as in the reference.
 * With reduced motion the layers stay at 100%.
 */
export function SettleOnScroll({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const layers = Array.from(root.querySelectorAll<HTMLElement>("[data-settle]"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      for (const layer of layers) {
        // Measure the unscaled parent, so the scale cannot feed back into itself.
        const { top, height } = (layer.parentElement ?? layer).getBoundingClientRect();
        const progress = Math.min(Math.max((window.innerHeight - top) / height, 0), 1);
        layer.style.scale = String(1.1 - 0.1 * progress);
      }
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const apply = () => {
      stop();
      if (preference.matches) {
        for (const layer of layers) layer.style.removeProperty("scale");
        return;
      }
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      update();
    };

    apply();
    preference.addEventListener("change", apply);
    return () => {
      stop();
      preference.removeEventListener("change", apply);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
