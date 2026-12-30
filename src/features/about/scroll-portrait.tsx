"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";

import { useScrollMotion } from "./use-scroll-motion";

/**
 * The portrait settles from 130% to 100% while it scrolls from the bottom edge of
 * the viewport until all of it is in view.
 */
export function ScrollPortrait({ src, alt }: { src: string; alt: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const update = useCallback(() => {
    if (!frameRef.current || !imageRef.current) return;
    const { top, height } = frameRef.current.getBoundingClientRect();
    const progress = Math.min(Math.max((window.innerHeight - top) / height, 0), 1);
    imageRef.current.style.scale = String(1.3 - 0.3 * progress);
  }, []);

  const reset = useCallback(() => imageRef.current?.style.removeProperty("scale"), []);

  useScrollMotion(update, reset);

  return (
    <div
      ref={frameRef}
      className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-media tablet:w-1/2 min-[64.0625rem]:w-[35%]"
    >
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src={src}
          alt={alt}
          fill
          loading="eager"
          // A square photo in a 4:5 frame is drawn wider than the frame, then scaled up.
          sizes="(min-width: 64.0625rem) 57vw, (min-width: 43.75rem) 81vw, 150vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
