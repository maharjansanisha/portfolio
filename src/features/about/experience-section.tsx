import { experience } from "@/data/about";

import { Appear } from "./appear";

type Period = (typeof experience)[number]["period"];

function PeriodLabel({ period }: { period: Period }) {
  if (typeof period === "string") return period;
  const { start, end } = period;

  return (
    <>
      <time dateTime={start.dateTime}>{start.label}</time> –{" "}
      {end === "Present" ? end : <time dateTime={end.dateTime}>{end.label}</time>}
    </>
  );
}

/**
 * Period, role and detail. Phones stack the detail under the other two; wider
 * screens use three columns.
 */
export function ExperienceSection() {
  return (
    <section aria-labelledby="experience-heading" className="about-gutter">
      {/* The reference hides this heading; it stays for assistive technology. */}
      <h2 id="experience-heading" className="sr-only">
        Work experience
      </h2>
      <ol className="flex flex-col gap-12">
        {experience.map((role) => (
          <Appear
            key={`${role.organisation}-${role.title}`}
            className="about-appear flex flex-col gap-6 tablet:flex-row tablet:gap-4 min-[64.0625rem]:gap-8"
          >
            <div className="flex min-w-0 flex-1 gap-4 tablet:gap-6">
              <p className="about-meta min-w-0 flex-1">
                <PeriodLabel period={role.period} />
              </p>
              <div className="about-role flex min-w-0 flex-1 flex-col gap-2 tablet:w-[58%] tablet:flex-none min-[64.0625rem]:w-1/2">
                {/* What the work was, then where: the company is set apart and quieter. */}
                <h3>{role.title}</h3>
                <div className="flex flex-col gap-1">
                  <p className="about-organisation text-faded">{role.organisation}</p>
                  {role.note && <p className="about-meta text-faded">{role.note}</p>}
                </div>
              </div>
            </div>
            <ul className="about-meta text-faded tablet:w-[40%]">
              {role.highlights.map((highlight) => (
                <li key={highlight} className="before:content-['•_']">
                  {highlight}
                </li>
              ))}
            </ul>
          </Appear>
        ))}
      </ol>
    </section>
  );
}
