"use client";

import { useCallback, useRef } from "react";

import { useScrollMotion } from "./use-scroll-motion";

const dimmed = 0.2;

/**
 * A port of the reference's `Text_Reveal` component. Characters brighten from 20%
 * to full, one after another, as the text scrolls: from when its top is 60% down
 * the viewport until its bottom is 30% down.
 */
export function TextReveal({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const words = text.split(" ");

  const update = useCallback(() => {
    const node = ref.current;
    if (!node) return;

    const { top, height } = node.getBoundingClientRect();
    const viewport = window.innerHeight;
    const progress = (0.6 * viewport - top) / (height + 0.3 * viewport);

    // Each word has an equal share of the scroll, split between its characters.
    Array.from(node.children).forEach((word, wordIndex) => {
      const share = 1 / (words.length + 1);
      const characters = Array.from(word.children) as HTMLElement[];
      characters.forEach((character, index) => {
        const step = share / characters.length;
        const local = (progress - wordIndex * share - index * step) / step;
        const opacity = dimmed + (1 - dimmed) * Math.min(Math.max(local, 0), 1);
        character.style.opacity = String(opacity);
      });
    });
  }, [words.length]);

  const reset = useCallback(() => {
    ref.current?.querySelectorAll("span").forEach((span) => span.style.removeProperty("opacity"));
  }, []);

  useScrollMotion(update, reset);

  return (
    <>
      {/* Read as one sentence, not character by character. */}
      <span className="sr-only">{text}</span>
      <span ref={ref} aria-hidden="true" className="flex flex-wrap">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="whitespace-pre">
            {Array.from(`${word} `, (character, index) => (
              <span key={index}>{character}</span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
