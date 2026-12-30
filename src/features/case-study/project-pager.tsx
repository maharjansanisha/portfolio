import Link from "next/link";

import { cn } from "@/lib/cn";

type Target = { slug: string; name: string };

function Arrow() {
  return (
    <span aria-hidden="true" className="case-arrow">
      <svg viewBox="0 0 60 54" fill="none" stroke="currentColor" strokeWidth="5">
        <path d="M0 27h55M32 3l25 24-25 24" />
      </svg>
    </span>
  );
}

function PagerLink({ target, direction }: { target: Target; direction: "previous" | "next" }) {
  const previous = direction === "previous";

  return (
    <Link href={`/portfolio/${target.slug}`} rel={previous ? "prev" : "next"} className={cn("case-pager-link", !previous && "case-pager-next")}>
      {previous && <span className="rotate-180"><Arrow /></span>}
      <span aria-hidden="true">{previous ? "Prev" : "Next"}</span>
      <span className="sr-only">{`${previous ? "Previous" : "Next"} project: ${target.name}`}</span>
      {!previous && <Arrow />}
    </Link>
  );
}

/** Links to the neighbouring case studies. Nothing shows when there are none. */
export function ProjectPager({ previous, next }: { previous?: Target; next?: Target }) {
  if (!previous && !next) return null;

  return (
    <nav aria-label="Project navigation" className="case-gutter case-pager">
      {previous && <PagerLink target={previous} direction="previous" />}
      {next && <PagerLink target={next} direction="next" />}
    </nav>
  );
}
