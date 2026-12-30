import type { CaseStudy } from "@/data/case-studies/types";

/** The introduction on the left, with facts and outside links on the right. */
export function ProjectOverview({ overview, facts, links }: Pick<CaseStudy, "overview" | "facts" | "links">) {
  return (
    <section aria-label="Overview" className="case-inset case-columns case-text">
      <div className="case-column-start flex flex-col gap-4">
        {overview.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="case-column-end flex flex-col items-start gap-4">
        <dl className="flex flex-col gap-4">
          {facts.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-1 tablet:gap-2">
              <dt className="text-faded">{label}:</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="flex flex-col items-start gap-3 pt-2">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="link-reveal">
                {label} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
