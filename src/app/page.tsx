import { PageGrain } from "@/components/layout/page-grain";
import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { HeroTitle } from "@/features/home/hero-title";
import { HomeGrid } from "@/features/home/home-grid";

import "@/features/home/home.css";

export default function HomePage() {
  return (
    <div className="mx-auto flex h-svh min-h-200 w-full max-w-page flex-col max-[20rem]:h-auto tablet:gap-4">
      <SkipLink />
      <SiteHeader />
      <main
        id="content"
        tabIndex={-1}
        className="home-stage relative flex min-h-0 flex-1 flex-col max-[20rem]:flex-none px-4 pt-17 pb-4 tablet:pt-15 laptop:pt-20 desktop:pt-25"
      >
        <HeroTitle />
        <HomeGrid />
      </main>
      <PageGrain />
    </div>
  );
}
