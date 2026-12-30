"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Fades and lifts a list item in the first time it enters the viewport. It is
 * hidden only once the script runs, so it stays readable without JavaScript.
 */
export function Appear({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Anything already in view stays as it is, rather than blinking out and back.
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.dataset.appear = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      node.dataset.appear = "shown";
      observer.disconnect();
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.appear;
    };
  }, []);

  return (
    <li ref={ref} className={className}>
      {children}
    </li>
  );
}
