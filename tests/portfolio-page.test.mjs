/** Checks the prerendered HTML, so run `npm run build` first. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { before, describe, it } from "node:test";

import { projects } from "../src/data/projects.ts";

const file = new URL("../.next/server/app/portfolio.html", import.meta.url);

const decode = (text) =>
  text.replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&amp;", "&");
const textOf = (markup) => decode(markup.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const all = (markup, pattern) => [...markup.matchAll(pattern)];

describe("prerendered /portfolio", () => {
  let html;

  before(() => {
    assert.ok(existsSync(file), "No built page. Run `npm run build` before `npm test`.");
    // Scripts repeat the content as data, so leave them out.
    html = readFileSync(file, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
  });

  it("has one main landmark and one h1, the introduction", () => {
    assert.equal(all(html, /<main[\s>]/g).length, 1);
    const headings = all(html, /<h1[^>]*>([\s\S]*?)<\/h1>/g);
    assert.equal(headings.length, 1);
    assert.equal(
      textOf(headings[0][1]),
      "Selected work across product design, full-stack and mobile development.",
    );
  });

  it("has a skip link, a home link and the contact footer", () => {
    assert.match(html, /href="#content"/);
    assert.match(html, /<main[^>]*id="content"/);
    assert.match(html, /<header[\s\S]*?<a[^>]*href="\/"[\s\S]*?Home/);
    assert.match(html, /<footer[\s\S]*?mailto:/);
  });

  it("renders each project as an article, in order", () => {
    const names = all(html, /<article[\s\S]*?<\/article>/g).map(
      ([article]) => article.match(/<h2[^>]*>[\s\S]*?<\/h2>/)?.[0] ?? "",
    );
    assert.equal(names.length, projects.length);
    names.forEach((heading, index) => assert.ok(textOf(heading).startsWith(projects[index].name)));
  });

  it("shows each project's description, role and technologies", () => {
    all(html, /<article[\s\S]*?<\/article>/g).forEach(([article], index) => {
      const project = projects[index];
      const text = textOf(article);
      for (const expected of [project.description, project.role, ...project.technologies]) {
        assert.ok(text.includes(expected), `${project.name} should show "${expected}"`);
      }
    });
  });

  it("gives each project one keyboard stop that says where it goes", () => {
    all(html, /<article[\s\S]*?<\/article>/g).forEach(([article], index) => {
      const { link, name, slug, caseStudy } = projects[index];
      const href = caseStudy ? `/portfolio/${slug}` : link.href;
      const anchors = all(article, /<a\s[^>]*>[\s\S]*?<\/a>/g).map(([anchor]) => anchor);
      for (const anchor of anchors) {
        assert.ok(decode(anchor).includes(`href="${href}"`), `${name}: wrong destination`);
        // A case study opens in place; other projects still open in a new tab.
        if (caseStudy) assert.doesNotMatch(anchor, /target=/);
        else {
          assert.match(anchor, /target="_blank"/);
          assert.match(anchor, /rel="noopener noreferrer"/);
        }
      }
      const focusable = anchors.filter((anchor) => !/tabindex="-1"/i.test(anchor));
      assert.equal(focusable.length, 1, `${name}: expected one keyboard stop`);
      const destination = caseStudy ? "Read case study" : `${link.label} (opens in a new tab)`;
      assert.ok(textOf(focusable[0]).includes(destination));
    });
  });

  it("shows a placeholder, not an invented screenshot, for each project", () => {
    assert.equal(all(textOf(html), /Preview coming soon/g).length, projects.length);
    for (const [article] of all(html, /<article[\s\S]*?<\/article>/g)) {
      assert.doesNotMatch(article, /<img[\s>]/);
    }
  });

  it("shows the status once and no unverified technologies", () => {
    assert.equal(all(textOf(html), /Live · In progress/g).length, 1);
    assert.doesNotMatch(textOf(html), /nestjs|\bneon\b|tripitaka/i);
  });
});
