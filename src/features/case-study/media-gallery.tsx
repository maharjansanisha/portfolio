import type { GalleryBlock } from "@/data/case-studies/types";

import { MediaFrame } from "./media-frame";

/** Full-width images and side-by-side pairs, in the order given. */
export function MediaGallery({ blocks }: { blocks: readonly GalleryBlock[] }) {
  if (blocks.length === 0) return null;

  return (
    <div className="case-gutter case-gallery">
      {blocks.map((block) =>
        block.layout === "wide" ? (
          <MediaFrame key={block.slot.id} slot={block.slot} shape="wide" />
        ) : (
          <div key={block.slots[0].id} className="case-pair">
            {block.slots.map((slot) => (
              <MediaFrame key={slot.id} slot={slot} shape="pair" />
            ))}
          </div>
        ),
      )}
    </div>
  );
}
