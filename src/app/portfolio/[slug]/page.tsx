import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";

import { BlurEdge } from "@/components/layout/blur-edge";
import { InnerHeader } from "@/components/layout/inner-header";
import { PageGrain } from "@/components/layout/page-grain";
import { SiteFooter } from "@/components/layout/site-footer";
import { SkipLink } from "@/components/layout/skip-link";
import { siteConfig } from "@/config/site";
import { caseStudies, findCaseStudy } from "@/data/case-studies";
import { neighbours } from "@/data/case-studies/neighbours";
import { projects } from "@/data/projects";
import { CaseStudyView } from "@/features/case-study/case-study-view";
import { ProjectPager } from "@/features/case-study/project-pager";

import "@/features/case-study/case-study.css";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/portfolio/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const study = findCaseStudy((await params).slug);
  if (!study) return {};

  const title = `${study.title} | ${siteConfig.name}`;
  const description = study.metaDescription;
  // Setting `openGraph` replaces the root object, so carry over its share image.
  const images = (await parent).openGraph?.images;

  return {
    title,
    description,
    openGraph: { type: "article", url: `/portfolio/${study.slug}`, siteName: siteConfig.name, title, description, images },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const study = findCaseStudy(slug);
  if (!study) notFound();

  // In the listing's order, among the projects that have a case study.
  const published = projects.filter((project) => project.caseStudy);

  return (
    <div className="mx-auto w-full max-w-page">
      <SkipLink />
      <InnerHeader back={{ href: "/portfolio", label: "Back" }} />
      <BlurEdge />
      <main id="content" tabIndex={-1} className="overflow-x-clip pt-31 wrap-break-word">
        <CaseStudyView study={study} />
        <ProjectPager {...neighbours(slug, published)} />
      </main>
      {/* The reference leaves 64px above its footer on phones, 80px on wider screens. */}
      <div className="pt-16 tablet:pt-20">
        <SiteFooter />
      </div>
      <PageGrain />
    </div>
  );
}
