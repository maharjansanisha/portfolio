"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { drift } from "./drift";

/**
 * Drifts each `[data-parallax]` layer as the page scrolls, as in the reference:
 * 15% of the distance, or 10% on phones. A `screen` layer holds a whole
 * screenshot, so it stops at the edge of its frame. With reduced motion the
 * layers stay still.
 */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia("(width < 43.75rem)");
    const layers = () => Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const speed = phone.matches ? 0.1 : 0.15;
      // How far the reference's layer starts above its frame, as in the stylesheet.
      const overhang = phone.matches ? 0.2 : 0.15;
      for (const layer of layers()) {
        const box = layer.parentElement;
        if (!box) continue;
        // Resting positions, which the drift itself does not move.
        const boxTop = box.getBoundingClientRect().top + window.scrollY;
        const screen = layer.dataset.parallax === "screen";
        const below = box.clientHeight - layer.offsetTop - layer.offsetHeight;
        const offset = drift({
          speed,
          scrollY: window.scrollY,
          // A screen moves in step with the reference's layer, for as long as it has room.
          layerTop: screen ? boxTop - overhang * box.clientHeight : boxTop + layer.offsetTop,
          viewportHeight: window.innerHeight,
          room: screen ? Math.min(layer.offsetTop, below) : undefined,
        });
        layer.style.translate = `0 ${offset}px`;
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
        for (const layer of layers()) layer.style.removeProperty("translate");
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
    <div ref={ref} className="case-sections">
      {children}
    </div>
  );
}
