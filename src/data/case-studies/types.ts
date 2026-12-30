/** The shape of a case study. One file per project in this folder. */

export type CaseStudyImage = {
  /** A file under `public/`. */
  src: string;
  alt: string;
  /** The file's own size in pixels. */
  width: number;
  height: number;
};

/**
 * One frame. To replace a placeholder, fill `images`; nothing else changes.
 *
 * `cover` takes one image, crops its edges and drifts as the page scrolls, as in
 * the reference. Supply about 2800×2040 (wide) or 1500×2230 (paired), with what
 * matters near the centre: phones crop a paired image heavily.
 *
 * `screens` shows whole screenshots with a margin, and drifts only within it. A
 * wide frame holds up to three phone screens side by side, a paired frame one.
 * Phones stack them in a taller frame.
 */
export type MediaSlot = {
  /** Unique within the case study. */
  id: string;
  /** What the placeholder asks for. */
  brief: string;
  /** Shown under the frame, once it has an image. */
  caption?: string;
  fit: "cover" | "screens";
  /** Empty shows the placeholder. */
  images: readonly CaseStudyImage[];
};

export type GalleryBlock =
  | { layout: "wide"; slot: MediaSlot }
  | { layout: "pair"; slots: readonly [MediaSlot, MediaSlot] };

export type ContributionGroup = {
  title: string;
  items: readonly string[];
  note?: string;
};

export type StorySection = {
  heading: string;
  paragraphs?: readonly string[];
  groups?: readonly ContributionGroup[];
  /** Closes the section, for example to credit others. */
  note?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  /** The short label under the title. */
  subtitle: string;
  /** For search results and link previews. */
  metaDescription: string;
  hero: MediaSlot;
  overview: readonly string[];
  facts: ReadonlyArray<{ label: string; value: string }>;
  /** Secondary actions, opened in a new tab. */
  links: ReadonlyArray<{ href: string; label: string }>;
  leadGallery: readonly GalleryBlock[];
  /** A section with nothing to say is left out of this list. */
  story: readonly StorySection[];
  closingGallery: readonly GalleryBlock[];
};
