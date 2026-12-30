import { Fragment } from "react";

/** The project's name, whose letters rise in, over its short label. */
export function CaseStudyTitle({ title, subtitle }: { title: string; subtitle: string }) {
  // Each letter's delay follows the letters before it, across words.
  const words = title.split(" ");

  return (
    <div className="case-heading">
      <h1 className="case-title">
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {words.map((word, wordIndex) => {
            const offset = words.slice(0, wordIndex).join("").length;

            return (
              <Fragment key={wordIndex}>
                {wordIndex > 0 && " "}
                <span className="case-title-word">
                  {Array.from(word, (letter, index) => (
                    <span key={index} className="case-letter" style={{ animationDelay: `${400 + (offset + index) * 20}ms` }}>
                      {letter}
                    </span>
                  ))}
                </span>
              </Fragment>
            );
          })}
        </span>
      </h1>
      <p className="case-subtitle text-faded">{subtitle}</p>
    </div>
  );
}
