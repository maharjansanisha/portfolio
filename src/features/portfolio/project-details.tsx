import Link from "next/link";

import type { Project } from "@/data/projects";

/** Description and facts, set directly on the page below the tile. */
export function ProjectDetails({ project }: { project: Project }) {
  const { slug, description, role, technologies, status, link, layout, caseStudy } = project;
  // The same destination as the tile, kept out of the keyboard order.
  const repeat = { tabIndex: -1, "aria-hidden": true, className: "link-reveal" } as const;
  const facts = [
    { label: "Role", value: role },
    { label: "Built with", value: technologies.join(", ") },
    ...(status ? [{ label: "Status", value: status }] : []),
  ];

  return (
    <div className="portfolio-details" data-layout={layout}>
      <p className="max-w-reading">{description}</p>
      <div className="flex flex-col items-start gap-3">
        <dl className="flex w-full flex-col gap-1">
          {facts.map(({ label, value }) => (
            <div key={label} className="flex flex-wrap gap-x-3">
              <dt className="w-20 shrink-0 text-faded">{label}</dt>
              <dd className="min-w-0 flex-1 basis-32">{value}</dd>
            </div>
          ))}
        </dl>
        {/*
         * Shows where the tile leads. It repeats the tile's link for the pointer,
         * so keyboard and screen reader users meet each destination once.
         */}
        {caseStudy ? (
          <Link href={`/portfolio/${slug}`} {...repeat}>
            Read case study →
          </Link>
        ) : (
          <a href={link.href} target="_blank" rel="noopener noreferrer" {...repeat}>
            {link.label} ↗
          </a>
        )}
      </div>
    </div>
  );
}
