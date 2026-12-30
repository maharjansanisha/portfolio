import Image from "next/image";
import Link from "next/link";

import { RollText } from "@/components/ui/roll-text";
import { Text } from "@/components/ui/text";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

import { CityTime } from "./city-time";
import { RoleRotator } from "./role-rotator";
import { ThemeToggle } from "./theme-toggle";

import "./site-header.css";

const navText = "text-label tablet:text-body tablet:font-medium";

function LogoLink() {
  return (
    <Link href="/" className={`relative shrink-0 ${navText} focus-visible:outline-offset-8 after:absolute after:-inset-x-2 after:-inset-y-3`}>
      {/*
       * Sized to the artwork, not the SVG's padded canvas. The negative margin
       * lets it stand taller than the text line without making the header taller.
       */}
      <span className="relative my-[calc((1lh-var(--logo-width)*272/563)/2)] block aspect-[563/272] w-(--logo-width) [--logo-width:3.5rem] tablet:[--logo-width:4.5rem]">
        {/* Scaled and offset so the artwork's bounds fill the box above. */}
        <Image
          src="/images/brand/logo.svg"
          alt={siteConfig.name}
          width={834}
          height={596}
          loading="eager"
          className="theme-logo pointer-events-none absolute top-1/2 left-[-32.96%] h-auto w-[148.18%] max-w-none -translate-y-[54.88%]"
        />
      </span>
      <span className="sr-only">, home</span>
    </Link>
  );
}

type BackTarget = { href: string; label: string };

const home: BackTarget = { href: "/", label: "Home" };

function BackLink({ href, label }: BackTarget) {
  return (
    <Link href={href} className={`group relative flex shrink-0 items-center gap-3 text-ink ${navText} focus-visible:outline-offset-8 after:absolute after:-inset-x-2 after:-inset-y-3`}>
      <svg aria-hidden="true" viewBox="0 0 14 12" className="h-3 w-3.5">
        <path fill="none" stroke="currentColor" d="M14 6H1m5-5L1 6l5 5" />
      </svg>
      <RollText>{label}</RollText>
    </Link>
  );
}

type SiteHeaderProps = {
  /**
   * Inner pages show a back link instead of the logo, as in the reference:
   * "← Home" for `true`, or the link given.
   */
  back?: boolean | BackTarget;
};

export function SiteHeader({ back = false }: SiteHeaderProps) {
  // Inner pages follow the reference, which widens these gaps from 1025px, not 1024px.
  const leftGap = back ? "min-[64.0625rem]:gap-30" : "laptop:gap-30";
  const rightGap = back ? "min-[64.0625rem]:gap-25" : "laptop:gap-25";

  return (
    <header className="flex items-center justify-between gap-2 p-4 max-[16.5rem]:flex-wrap tablet:p-6">
      {/*
       * When the row runs short (a very narrow screen or large text) the first gap
       * shrinks. Below 16.5rem the role and time move to their own line.
       */}
      <div className={cn("flex min-w-0 items-center gap-[clamp(0.5rem,calc(100vw-16rem),2rem)] max-[16.5rem]:contents tablet:gap-12", leftGap)}>
        {back ? <BackLink {...(back === true ? home : back)} /> : <LogoLink />}
        {/* On phones the role and the local time take turns in one slot. */}
        <div className="header-rotator grid min-w-0 overflow-hidden max-[16.5rem]:order-last max-[16.5rem]:basis-full tablet:block">
          <Text as="div" className={`${navText} whitespace-nowrap max-[16.5rem]:whitespace-normal`}>
            <RoleRotator roles={siteConfig.roles} />
          </Text>
          <Text as="div" className={`${navText} min-w-0 tablet:hidden`}>
            <CityTime />
          </Text>
        </div>
      </div>
      <div className={cn("flex shrink-0 items-center gap-12", rightGap)}>
        <Text as="div" className={`${navText} hidden tablet:block`}>
          <CityTime />
        </Text>
        <ThemeToggle />
      </div>
    </header>
  );
}
