import { cn } from "@/lib/cn";
import { siteConfig } from "@/config/site";

type ContactProps = {
  label: string;
  value: string;
  href: string;
  /** Web links open in a new tab, as in the reference. */
  external?: boolean;
  className?: string;
};

/* An underline that draws in from the left and leaves to the right. */
const underline = cn(
  "relative pb-0.5 after:absolute after:-inset-x-0.5 after:bottom-0 after:h-px after:bg-current",
  "after:origin-right after:scale-x-0 after:transition-transform after:duration-base after:ease-settle",
  "focus-visible:after:origin-left focus-visible:after:scale-x-100 focus-visible:after:duration-slow",
  "hover:after:origin-left hover:after:scale-x-100 hover:after:duration-slow",
);

function Contact({ label, value, href, external, className }: ContactProps) {
  return (
    <div className={cn("flex min-w-0 flex-col items-start gap-2", className)}>
      <span className="text-faded text-[0.875rem] leading-[1.4] font-medium tracking-[-0.02em]">
        {label}
      </span>
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className={cn(
          "max-w-full text-[1.25rem] leading-[1.2] font-semibold tracking-[-0.02em] wrap-anywhere",
          "tablet:text-[1.375rem] min-[64.0625rem]:text-[1.625rem]",
          underline,
        )}
      >
        {value}
      </a>
    </div>
  );
}

/** The reference's footer for inner pages. Its breakpoints are 700px and 1025px. */
export function SiteFooter() {
  const { email, behance, instagram, linkedin } = siteConfig.contact;

  return (
    <footer className="mx-auto w-full max-w-page px-4 pb-20 tablet:px-6 min-[64.0625rem]:px-8">
      <div aria-hidden="true" className="h-px bg-ink opacity-16" />
      <div className="flex flex-col gap-6 pt-6 tablet:flex-row tablet:items-start tablet:gap-8 tablet:pt-12">
        {/* The address needs slightly smaller type to stay on one line at 320px. */}
        <Contact label="Email" value={email} href={`mailto:${email}`} className="tablet:flex-1 max-[22rem]:[&_a]:text-[1.125rem]" />
        <div className="grid gap-x-4 gap-y-6 tablet:w-[45%] min-[64.0625rem]:w-[60%] min-[64.0625rem]:grid-cols-2 min-[64.0625rem]:gap-y-8">
          {/* In the single tablet column the reference puts Behance last. */}
          <Contact label="Behance" value={behance.label} href={behance.href} external className="tablet:max-[64.0624rem]:order-last" />
          <Contact label="Instagram" value={instagram.label} href={instagram.href} external />
          <Contact label="LinkedIn" value={linkedin.label} href={linkedin.href} external />
        </div>
      </div>
    </footer>
  );
}
