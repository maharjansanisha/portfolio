import type { Metadata, ResolvingMetadata } from "next";

import { BlurEdge } from "@/components/layout/blur-edge";
import { InnerHeader } from "@/components/layout/inner-header";
import { PageGrain } from "@/components/layout/page-grain";
import { SiteFooter } from "@/components/layout/site-footer";
import { SkipLink } from "@/components/layout/skip-link";
import { siteConfig } from "@/config/site";
import { portfolioIntro, projects } from "@/data/projects";
import { PortfolioIntro } from "@/features/portfolio/portfolio-intro";
import { ProjectList } from "@/features/portfolio/project-list";

import "@/features/portfolio/portfolio.css";

const title = `Portfolio | ${siteConfig.name}`;
const description = `Projects by ${siteConfig.name} across product design, full-stack and mobile development.`;

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  // Setting `openGraph` replaces the root object, so carry over its share image.
  const images = (await parent).openGraph?.images;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      url: "/portfolio",
      siteName: siteConfig.name,
      title,
      description,
      images,
    },
  };
}

export default function PortfolioPage() {
  return (
    <div className="mx-auto w-full max-w-page">
      <SkipLink />
      <InnerHeader />
      <BlurEdge />
      <main
        id="content"
        tabIndex={-1}
        className="portfolio-main flex flex-col gap-6 pt-31 wrap-break-word tablet:gap-12"
      >
        <PortfolioIntro text={portfolioIntro} />
        <ProjectList projects={projects} />
      </main>
      {/* The reference leaves 64, 80 and 120px above its footer. */}
      <div className="pt-16 tablet:pt-20 min-[64.0625rem]:pt-30">
        <SiteFooter />
      </div>
      <PageGrain />
    </div>
  );
}
