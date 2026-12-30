import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { describe, it } from "node:test";

import { dhammaDigital as study } from "../src/data/case-studies/dhamma-digital.ts";
import { neighbours } from "../src/data/case-studies/neighbours.ts";
import { projects } from "../src/data/projects.ts";

const everything = JSON.stringify(study);
const section = (heading) => study.story.find((entry) => entry.heading === heading);
const group = (title) => section("My contribution").groups.find((entry) => entry.title === title);
const slots = [study.hero, ...[...study.leadGallery, ...study.closingGallery].flatMap((block) => (block.layout === "pair" ? block.slots : [block.slot]))];

describe("Dhamma Digital case study", () => {
  it("states the confirmed facts in order", () => {
    assert.deepEqual(study.facts, [
      { label: "Organisation", value: "Dhamma Digital" },
      { label: "Project type", value: "In-house product" },
      { label: "Role", value: "Product Designer · Android Developer" },
      { label: "Duration", value: "About 3 months" },
      { label: "Team size", value: "4 people" },
      { label: "Built with", value: "React Native, Expo" },
    ]);
  });

  it("gives the app no calendar dates or ongoing period", () => {
    const text = everything.replace(/https?:[^"]+/g, "");
    assert.doesNotMatch(text, /\b(19|20)\d{2}\b/, "no years");
    assert.doesNotMatch(text, /\b(January|February|March|April|June|July|August|September|October|November|December)\b|\bMay \d/, "no months");
    assert.doesNotMatch(text, /\bPresent\b|"label":"Period"|\bsince\b|\bongoing\b/, "no open-ended period");
  });

  it("keeps the app and the organisation distinct", () => {
    const overview = study.overview.join(" ");
    assert.match(overview, /app/i);
    assert.match(overview, /organisation of the same name/i);
  });

  it("links out to Google Play and Behance as secondary actions", () => {
    assert.deepEqual(study.links.map((link) => link.href), [
      "https://play.google.com/store/apps/details?id=com.vayudev.dhammadigital",
      "https://www.behance.net/gallery/253218219/Buddhist-Learning-App-UXUI-Case-Study",
    ]);
  });

  it("tells the story as challenge, objective, contribution, design decisions and outcome", () => {
    assert.deepEqual(study.story.map((entry) => entry.heading), ["Challenge", "Objective", "My contribution", "Design decisions", "Outcome"]);
  });

  it("makes the six design decisions that the app supports", () => {
    assert.deepEqual(section("Design decisions").groups.map((entry) => [entry.title, ...entry.items]), [
      ["One starting point", "Several apps were becoming one, so people needed to find what they already knew. Home gives each collection its own card, with an icon, name and short description, instead of hiding them in a menu."],
      ["Navigation", "I kept navigation shallow so people could always find their way back. Four destinations stay in the bottom bar: Home, Library, Bookmarks and Settings."],
      ["Two languages", "The language someone reads scripture in may not be the one they want for menus. The verse reader therefore has its own Nepali and English tabs, separate from the app’s language. On Home, both options stay visible so the choice is never hidden."],
      ["Reading verses", "The Pali is the source text, so it comes first and larger, with the translation below. Text size stays within reach while reading, and the chosen size carries across the text readers."],
      ["Reading books", "Returning readers mostly want to pick up where they left off. Book details place progress above the main button, which changes from “Read Now” to “Continue”. A page slider makes long books quicker to move through."],
      ["Visual style", "Scripture calls for a quiet setting. Warm, paper-like backgrounds and brown text keep attention on the words, with one tan accent for actions."],
    ]);
  });

  it("separates design, Android development and leadership", () => {
    assert.deepEqual(section("My contribution").groups.map((entry) => entry.title), ["Product design", "Android development", "Leadership"]);
    for (const expected of [/UI\/UX/, /Figma/, /visual direction/i, /navigation/i, /user flows/i, /typography/i, /touch targets/i, /empty states/i]) {
      assert.match(group("Product design").items.join(" "), expected);
    }
    assert.equal(group("Android development").items[0], "Developed the Android app with React Native and Expo.");
    for (const expected of [/React Native/, /Expo/, /content architecture/i, /app-side CMS and API integration/i, /reader/i, /library/i, /search/i, /offline/i, /Android-specific PDF memory and crash/i]) {
      assert.match(group("Android development").items.join(" "), expected);
    }
    assert.match(group("Leadership").items.join(" "), /led the consolidation/i);
  });

  it("describes Claude as help with design iteration, not as the designer", () => {
    const note = group("Product design").note;
    assert.match(note, /used Claude to iterate on designs/i);
    assert.match(note, /product direction, design decisions and Figma work were mine/i);
  });

  it("credits the wider team and claims no backend or CMS work", () => {
    const note = section("My contribution").note;
    assert.match(note, /backend and content management system were other contributors’ work/i);
    const mine = JSON.stringify(section("My contribution").groups);
    assert.doesNotMatch(mine, /\bbackend\b|\bdatabase\b|\bserver\b/i);
    assert.doesNotMatch(mine, /\b(solely|alone|single-handed(ly)?|independently)\b/i);
  });

  it("reports only the qualitative outcome", () => {
    assert.deepEqual(section("Outcome").paragraphs, ["Dhamma Digital now brings scripture, chants, a quiz and a library together in one app, with an interface in Nepali and English."]);
  });

  it("invents no research, personas or metrics", () => {
    assert.doesNotMatch(everything, /user research|interview|usability|persona|survey|\d+\s*%|\bdownloads?\b(?! checks)|\bgrowth\b|\brevenue\b|\bincreas|\breduc/i);
    const figures = everything.replace(/https?:[^"]+/g, "").replace(/"(id|src)":"[^"]*"/g, "").replace(/"(width|height)":\d+/g, "").match(/\d+/g);
    assert.deepEqual(figures, ["3", "4"], "the only figures are the confirmed duration and team size");
  });

  it("leaves out unconfirmed technology, package ids and the separate website", () => {
    assert.doesNotMatch(everything.replace(/https?:[^"]+/g, ""), /nestjs|\bneon\b|supabase|postgres|\bgolang\b|kotlin|native android|org\.dhammadigital|vayudev|tipitaka/i);
  });

  it("has seven uniquely identified, described image spaces", () => {
    assert.equal(new Set(slots.map((slot) => slot.id)).size, slots.length);
    assert.deepEqual(slots.map((slot) => [slot.id, slot.brief]), [
      ["hero", "Cover: the Home screen"],
      ["home", "Home and navigation"],
      ["reader", "The reading experience"],
      ["library", "Library: book details"],
      ["settings", "Appearance and language"],
      ["typography", "Adjustable text size"],
      ["controls", "Moving through a book"],
    ]);
  });

  // Placeholders stay until permission to republish what a screenshot shows is confirmed.
  it("fills only the two spaces that show interface alone", () => {
    assert.deepEqual(slots.filter((slot) => slot.images.length > 0).map((slot) => slot.id), ["home", "settings"]);
  });

  it("shows each screenshot whole, with a description", () => {
    for (const { images, caption, fit, id } of slots.filter((slot) => slot.images.length > 0)) {
      assert.equal(fit, "screens", `${id} must not be cut off`);
      assert.ok(caption, `${id} needs a caption`);
      for (const { src, alt, width, height } of images) {
        assert.ok(alt.length > 40, `${id} needs a description`);
        const file = new URL(`../public${src}`, import.meta.url);
        assert.ok(existsSync(file), `${src} is missing`);
        // A PNG keeps its width and height in bytes 16 to 23.
        const png = readFileSync(file);
        assert.deepEqual([width, height], [png.readUInt32BE(16), png.readUInt32BE(20)], `${src} states its real size`);
      }
    }
  });

  it("keeps no other screenshot in the public folder", () => {
    const stored = readdirSync(new URL("../public/images/projects/dhamma-digital/", import.meta.url)).sort();
    assert.deepEqual(stored, slots.flatMap((slot) => slot.images.map(({ src }) => src.split("/").pop())).sort());
  });

  it("arranges images as the reference does", () => {
    assert.deepEqual(study.leadGallery.map((block) => block.layout), ["wide", "wide"]);
    assert.deepEqual(study.closingGallery.map((block) => block.layout), ["wide", "wide", "pair"]);
  });
});

describe("case-study registry", () => {
  const files = readdirSync(new URL("../src/data/case-studies/", import.meta.url))
    .filter((file) => !["index.ts", "types.ts", "neighbours.ts"].includes(file))
    .map((file) => file.replace(/\.ts$/, ""));

  it("has a data file for exactly the projects whose tiles open a case study", () => {
    assert.deepEqual(files.sort(), projects.filter((project) => project.caseStudy).map((project) => project.slug).sort());
  });

  it("starts with Dhamma Digital only", () => {
    assert.deepEqual(files, ["dhamma-digital"]);
    assert.ok(existsSync(new URL("../src/data/case-studies/index.ts", import.meta.url)));
  });
});

describe("previous and next", () => {
  const order = [{ slug: "a" }, { slug: "b" }, { slug: "c" }];
  const slugs = (result) => [result.previous?.slug, result.next?.slug];

  it("gives both neighbours in the middle", () => assert.deepEqual(slugs(neighbours("b", order)), ["a", "c"]));
  it("gives only the next one at the start", () => assert.deepEqual(slugs(neighbours("a", order)), [undefined, "b"]));
  it("gives only the previous one at the end", () => assert.deepEqual(slugs(neighbours("c", order)), ["b", undefined]));
  it("gives neither when there is one case study", () => assert.deepEqual(slugs(neighbours("a", [{ slug: "a" }])), [undefined, undefined]));
  it("gives neither for an unknown slug", () => assert.deepEqual(slugs(neighbours("z", order)), [undefined, undefined]));
});
