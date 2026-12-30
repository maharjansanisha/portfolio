import { Fragment } from "react";

/** The page's heading. Its words rise in one after another. */
export function PortfolioIntro({ text }: { text: string }) {
  return (
    <h1 className="portfolio-intro">
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="portfolio-word" style={{ animationDelay: `${400 + index * 20}ms` }}>
            {word}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
