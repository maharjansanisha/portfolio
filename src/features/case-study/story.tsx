import type { StorySection } from "@/data/case-studies/types";

function Section({ heading, paragraphs, groups, note }: StorySection) {
  return (
    <div className="case-columns">
      <h2 className="case-column-start">{heading}</h2>
      <div className="case-column-end flex flex-col gap-4">
        {paragraphs?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {groups && (
          <div className="flex flex-col gap-8">
            {groups.map((group) => (
              <div key={group.title} className="flex flex-col gap-2">
                {/* A faded label over full-strength text, like the project facts. */}
                <h3 className="text-faded">{group.title}:</h3>
                <ul className="flex flex-col gap-1">
                  {group.items.map((item) => (
                    <li key={item} className="before:content-['•_']">
                      {item}
                    </li>
                  ))}
                </ul>
                {group.note && <p>{group.note}</p>}
              </div>
            ))}
          </div>
        )}
        {note && <p className="pt-4">{note}</p>}
      </div>
    </div>
  );
}

/** Labelled sections under a hairline: labels beside the text, or above it on phones. */
export function Story({ sections }: { sections: readonly StorySection[] }) {
  if (sections.length === 0) return null;

  return (
    <section aria-label="The full story" className="case-inset case-text">
      <div aria-hidden="true" className="h-px bg-ink opacity-16" />
      <div className="case-story">
        {sections.map((section) => (
          <Section key={section.heading} {...section} />
        ))}
      </div>
    </section>
  );
}
