import Image from "next/image";
import Link from "next/link";

import { RollText } from "@/components/ui/roll-text";
import type { Project } from "@/data/projects";

type ProjectTileProps = {
  project: Project;
  headingId: string;
};

function Visual({ project }: { project: Project }) {
  const { image, layout, name } = project;

  if (image) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={
          layout === "wide"
            ? "(min-width: 120rem) 116rem, 100vw"
            : "(min-width: 120rem) 58rem, (min-width: 43.75rem) 50vw, 100vw"
        }
        className="object-cover"
      />
    );
  }

  // Decorative: the name is read from the heading below.
  return (
    <span aria-hidden="true" className="flex size-full flex-col items-center justify-center gap-2 p-4 text-center text-on-media">
      <span className="text-heading-1">{name}</span>
      <span className="text-caption">Preview coming soon</span>
    </span>
  );
}

/** The reference's project card. The whole tile is the project's link. */
export function ProjectTile({ project, headingId }: ProjectTileProps) {
  const { slug, name, category, link, layout, caseStudy } = project;
  const content = (
    <>
      <span className="portfolio-frame">
        <span className="portfolio-media">
          <span data-settle className="absolute inset-0 block">
            <Visual project={project} />
          </span>
        </span>
      </span>
      <span className="portfolio-caption">
        <h2 id={headingId} className="portfolio-name">
          <RollText>{name}</RollText>
        </h2>
        <span className="portfolio-category text-faded">{category}</span>
      </span>
      <span className="sr-only">
        {" "}
        {caseStudy ? "– Read case study" : `– ${link.label} (opens in a new tab)`}
      </span>
    </>
  );
  const shared = { "data-layout": layout, className: "portfolio-tile group" };

  if (caseStudy) {
    return (
      <Link href={`/portfolio/${slug}`} {...shared}>
        {content}
      </Link>
    );
  }

  // Until a project has a case study, its tile leads to the outside link.
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" {...shared}>
      {content}
    </a>
  );
}
