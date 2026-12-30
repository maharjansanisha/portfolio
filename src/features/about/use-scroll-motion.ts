"use client";

import { useEffect } from "react";

const reducedMotion = "(prefers-reduced-motion: reduce)";
const moreContrast = "(prefers-contrast: more)";

/**
 * Calls `update` once per frame while the page scrolls or resizes. With reduced
 * motion, or a request for more contrast, it calls `reset` and stops listening,
 * and starts again if the preference changes.
 */
export function useScrollMotion(update: () => void, reset: () => void) {
  useEffect(() => {
    const queries = [window.matchMedia(reducedMotion), window.matchMedia(moreContrast)];
    let frame = 0;
    const schedule = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    const stop = () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const apply = () => {
      stop();
      if (queries.some((query) => query.matches)) return reset();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      update();
    };

    apply();
    queries.forEach((query) => query.addEventListener("change", apply));
    return () => {
      stop();
      queries.forEach((query) => query.removeEventListener("change", apply));
    };
  }, [update, reset]);
}
