import Image from "next/image";
import type { CSSProperties } from "react";

import type { CaseStudyImage, MediaSlot } from "@/data/case-studies/types";

type MediaFrameProps = {
  slot: MediaSlot;
  shape: "wide" | "pair";
  /** Load at once: for the image at the top of the page. */
  eager?: boolean;
};

/** A screenshot is as tall as its frame allows, about 46vw, so its width follows its shape. */
const screenSizes = ({ width, height }: CaseStudyImage) =>
  `(min-width: 43.75rem) ${Math.ceil((46 * width) / height)}vw, ${height > width ? 75 : 90}vw`;

/** One framed image or set of screenshots with its caption, or a labelled placeholder. */
export function MediaFrame({ slot, shape, eager = false }: MediaFrameProps) {
  const { id, brief, caption, fit, images } = slot;
  const [cover] = images;
  const loading = eager ? "eager" : "lazy";
  // Phone screens get a taller frame on phones, where they would be too small to read.
  const tall = fit === "screens" && images.length > 0 && images.every(({ width, height }) => height > width);

  return (
    <figure id={`slot-${id}`} className="case-figure">
      <div
        data-shape={shape}
        data-tall={tall || undefined}
        className="case-frame"
        style={tall ? ({ "--screens": images.length } as CSSProperties) : undefined}
      >
        {!cover ? (
          <div className="case-placeholder text-on-media">
            <span className="text-label">Image placeholder</span>
            <span className="text-caption">{brief}</span>
          </div>
        ) : fit === "screens" ? (
          // Smaller than the frame, which leaves the screenshots room to drift.
          <div className="case-screens" data-parallax="screen">
            {images.map((image) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading={loading}
                sizes={screenSizes(image)}
                className="case-screen"
              />
            ))}
          </div>
        ) : (
          // Larger than the frame, so that no edge shows as it drifts.
          <div className="case-layer" data-parallax="">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              loading={loading}
              sizes={
                shape === "pair"
                  ? "(min-width: 120rem) 58rem, (min-width: 43.75rem) 55vw, 140vw"
                  : "(min-width: 120rem) 128rem, (min-width: 43.75rem) 110vw, 140vw"
              }
              className="object-cover"
            />
          </div>
        )}
      </div>
      {cover && caption && <figcaption className="case-caption text-caption text-faded">{caption}</figcaption>}
    </figure>
  );
}
