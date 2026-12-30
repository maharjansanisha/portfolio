/** Checks the prerendered HTML, so run `npm run build` first. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { before, describe, it } from "node:test";

const file = new URL("../.next/server/app/portfolio/dhamma-digital.html", import.meta.url);

const decode = (text) => text.replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&amp;", "&");
const textOf = (markup) => decode(markup.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const all = (markup, pattern) => [...markup.matchAll(pattern)];

describe("prerendered /portfolio/dhamma-digital", () => {
  let page;
  let html;
  let main;

  before(() => {
    assert.ok(existsSync(file), "No built page. Run `npm run build` before `npm test`.");
    page = readFileSync(file, "utf8");
    html = page.replace(/<script[\s\S]*?<\/script>/g, "");
    main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
  });

  it("has one h1 naming the project", () => {
    const headings = all(html, /<h1[^>]*>([\s\S]*?)<\/h1>/g);
    assert.equal(headings.length, 1);
    assert.match(headings[0][1], /<span class="sr-only">Dhamma Digital<\/span>/);
  });

  it("goes back to the portfolio", () => {
    const header = html.match(/<header[\s\S]*?<\/header>/)[0];
    const back = header.match(/<a[^>]*href="\/portfolio"[\s\S]*?<\/a>/)?.[0] ?? "";
    assert.match(textOf(back), /^Back/);
  });

  it("sets its own title, description and address", () => {
    assert.match(page, /<title>Dhamma Digital \| Sanisha Maharjan<\/title>/);
    assert.match(page, /property="og:url" content="https:\/\/maharjansanisha\.com\.np\/portfolio\/dhamma-digital"/);
    assert.match(page, /property="og:image"/);
    assert.match(page, /name="description" content="[^"]*Dhamma Digital/);
  });

  it("orders title, hero, facts, gallery, story, gallery", () => {
    const at = (needle) => {
      const index = main.indexOf(needle);
      assert.ok(index >= 0, `missing ${needle}`);
      return index;
    };
    const order = ["<h1", 'id="slot-hero"', "<dl", 'id="slot-home"', "Explore the full story", ">Challenge<", ">Objective<", ">My contribution<", ">Design decisions<", ">Outcome<", 'id="slot-library"'];
    assert.deepEqual([...order].sort((a, b) => at(a) - at(b)), order);
  });

  it("shows the app's duration and team size, with no dates", () => {
    const facts = textOf(main.match(/<dl[\s\S]*?<\/dl>/)[0]);
    assert.match(facts, /Duration: About 3 months/);
    assert.match(facts, /Team size: 4 people/);
    assert.doesNotMatch(textOf(main), /\b(19|20)\d{2}\b|\bPresent\b|\bPeriod\b|\bJune\b/);
    assert.doesNotMatch(page.match(/name="description" content="[^"]*"/)[0], /\b(19|20)\d{2}\b/);
  });

  it("keeps seven image spaces: two filled, five labelled placeholders", () => {
    const frames = all(main, /<figure id="slot-([a-z]+)"[\s\S]*?<\/figure>/g);
    assert.equal(frames.length, 7);
    assert.deepEqual(frames.filter(([markup]) => /<img[\s>]/.test(markup)).map(([, id]) => id), ["home", "settings"]);
    assert.equal(all(textOf(main), /Image placeholder/g).length, 5);
    for (const [markup] of all(main, /<img\s[^>]*>/g)) assert.match(markup, /alt="[^"]{40,}"/);
  });

  it("opens external links safely in a new tab", () => {
    const external = all(main, /<a\s[^>]*href="https:[^>]*>/g).map(([anchor]) => anchor);
    assert.equal(external.length, 2);
    for (const anchor of external) {
      assert.match(anchor, /target="_blank"/);
      assert.match(anchor, /rel="noopener noreferrer"/);
    }
  });

  it("offers no previous or next while it is the only case study", () => {
    assert.doesNotMatch(main, /aria-label="Project navigation"/);
  });

  it("shows nothing unconfirmed", () => {
    assert.doesNotMatch(textOf(main), /nestjs|\bneon\b|supabase|postgres|kotlin|org\.dhammadigital|vayudev|tipitaka/i);
  });
});
