import { aboutIntro } from "@/data/about";
import { homeAssets } from "@/data/home";

import { ScrollPortrait } from "./scroll-portrait";
import { TextReveal } from "./text-reveal";

const title = "About";

/** Title, introduction and portrait, offset to the right as in the reference. */
export function AboutIntro() {
  const { portrait } = homeAssets;

  return (
    <div className="about-gutter flex flex-col items-end gap-12 tablet:gap-20 min-[64.0625rem]:gap-25">
      <div className="flex w-full flex-col items-end gap-8 tablet:gap-14 min-[64.0625rem]:gap-20">
        <h1 className="about-title w-full">
          <span className="sr-only">{title}</span>
          <span aria-hidden="true">
            {Array.from(title, (letter, index) => (
              <span key={index} className="about-letter" style={{ animationDelay: `${400 + index * 30}ms` }}>
                {letter}
              </span>
            ))}
          </span>
        </h1>
        <p className="about-lead w-full min-[64.0625rem]:w-[70%]">
          <TextReveal text={aboutIntro} />
        </p>
      </div>
      {portrait && <ScrollPortrait src={portrait.src} alt={portrait.alt} />}
    </div>
  );
}
