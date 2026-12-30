import type { CaseStudy } from "@/data/case-studies/types";

import { CaseStudyTitle } from "./case-study-title";
import { MediaFrame } from "./media-frame";
import { MediaGallery } from "./media-gallery";
import { Parallax } from "./parallax";
import { ProjectOverview } from "./project-overview";
import { Story } from "./story";
import { StoryTicker } from "./story-ticker";

/** A case study's sections, in the reference's order. */
export function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <Parallax>
      <div className="case-gutter case-opening">
        <CaseStudyTitle title={study.title} subtitle={study.subtitle} />
        <MediaFrame slot={study.hero} shape="wide" eager />
      </div>
      <ProjectOverview overview={study.overview} facts={study.facts} links={study.links} />
      <MediaGallery blocks={study.leadGallery} />
      {study.story.length > 0 && <StoryTicker phrase="Explore the full story" />}
      <Story sections={study.story} />
      <MediaGallery blocks={study.closingGallery} />
    </Parallax>
  );
}
