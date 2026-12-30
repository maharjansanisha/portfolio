import type { Metadata, ResolvingMetadata } from "next";

import { BlurEdge } from "@/components/layout/blur-edge";
import { PageGrain } from "@/components/layout/page-grain";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { siteConfig } from "@/config/site";
import { tickerItems } from "@/data/about";
import { AboutIntro } from "@/features/about/about-intro";
import { ExperienceSection } from "@/features/about/experience-section";
import { Ticker } from "@/features/about/ticker";

import "@/features/about/about.css";

const title = `About | ${siteConfig.name}`;
const description = `About ${siteConfig.name}, a product designer and mobile app developer in Kathmandu, and their experience.`;

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  // Setting `openGraph` replaces the root object, so carry over its share image.
  const images = (await parent).openGraph?.images;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      url: "/about",
      siteName: siteConfig.name,
      title,
      description,
      images,
    },
  };
}

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-page">
      <SkipLink />
      {/*
       * Fixed and difference-blended, as in the reference: its content is white,
       * which reads as black over light backgrounds and white over dark ones.
       */}
      <div className="fixed inset-x-0 top-0 z-28 mx-auto max-w-page mix-blend-difference [--color-focus:#fff] [--color-ink:#fff] [--color-surface-hover:rgb(255_255_255/0.24)] [&_.theme-knob]:bg-black">
        <SiteHeader back />
      </div>
      <BlurEdge />
      <main
        id="content"
        tabIndex={-1}
        // The reference's 150, 100 and 64px section spacing.
        className="flex flex-col gap-16 overflow-x-clip pt-31 wrap-break-word tablet:gap-25 tablet:pb-5 min-[64.0625rem]:gap-37.5"
      >
        <AboutIntro />
        <ExperienceSection />
        <Ticker items={tickerItems} />
      </main>
      <div className="pt-16 tablet:pt-12">
        <SiteFooter />
      </div>
      <PageGrain />
    </div>
  );
}
