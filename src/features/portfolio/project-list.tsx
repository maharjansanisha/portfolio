import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

import { ProjectDetails } from "./project-details";
import { ProjectTile } from "./project-tile";
import { SettleOnScroll } from "./settle-on-scroll";

/** Wide tiles fill the row and half tiles pair up; phones use one column. */
export function ProjectList({ projects }: { projects: readonly Project[] }) {
  return (
    <SettleOnScroll className="grid gap-x-3 gap-y-8 tablet:grid-cols-2 tablet:gap-x-4 tablet:gap-y-12">
      {projects.map((project) => {
        const headingId = `${project.slug}-name`;

        return (
          <article
            key={project.slug}
            aria-labelledby={headingId}
            className={cn("flex min-w-0 flex-col", project.layout === "wide" && "tablet:col-span-2")}
          >
            <ProjectTile project={project} headingId={headingId} />
            <ProjectDetails project={project} />
          </article>
        );
      })}
    </SettleOnScroll>
  );
}
