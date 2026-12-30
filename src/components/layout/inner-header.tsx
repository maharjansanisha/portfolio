import { SiteHeader } from "./site-header";

/**
 * The header for inner pages: a back link ("← Home" unless given another), fixed and difference-blended, as in the
 * reference. Its content is white, which reads as black over light backgrounds
 * and white over dark ones. Everything inside must take its colour from these
 * variables: an element that only inherits the page's text colour all but
 * disappears. The page needs about 124px of space above its content.
 */
export function InnerHeader({ back = true }: Pick<Parameters<typeof SiteHeader>[0], "back">) {
  return (
    <div className="fixed inset-x-0 top-0 z-28 mx-auto max-w-page mix-blend-difference [--color-focus:#fff] [--color-ink:#fff] [--color-surface-hover:rgb(255_255_255/0.24)] [&_.theme-knob]:bg-black">
      <SiteHeader back={back} />
    </div>
  );
}
