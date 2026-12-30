import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { projects } from "../src/data/projects.ts";

const bySlug = (slug) => projects.find((project) => project.slug === slug);
const textOf = (project) => [project.name, project.category, project.description, project.role].join(" ");

describe("project data", () => {
  it("lists the four projects in the approved order", () => {
    assert.deepEqual(
      projects.map((project) => project.name),
      ["Tipitaka Nepal", "Dhamma Digital", "Rawlink", "Trayage"],
    );
  });

  it("has a unique slug for each project", () => {
    assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);
  });

  it("lays the tiles out as one, two, one", () => {
    assert.deepEqual(
      projects.map((project) => project.layout),
      ["wide", "half", "half", "wide"],
    );
  });

  it("gives every project a category, description and role", () => {
    for (const project of projects) {
      for (const field of ["category", "description", "role"]) {
        assert.ok(project[field]?.trim(), `${project.name} needs a ${field}`);
      }
    }
  });

  it("lists only the confirmed technologies", () => {
    assert.deepEqual(
      Object.fromEntries(projects.map((project) => [project.slug, [...project.technologies]])),
      {
        "tipitaka-nepal": ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        "dhamma-digital": ["React Native", "Expo"],
        rawlink: ["React Native"],
        trayage: ["Flutter"],
      },
    );
  });

  it("never names the unverified Dhamma Digital backend technologies", () => {
    assert.doesNotMatch(JSON.stringify(projects), /nestjs|\bneon\b/i);
  });

  it("links each project to its approved destination", () => {
    assert.deepEqual(
      projects.map((project) => project.link.href),
      [
        "https://tipitaka.dhamma.digital/",
        "https://play.google.com/store/apps/details?id=com.vayudev.dhammadigital",
        "https://play.google.com/store/apps/details?id=com.nextevolvion.rawlink",
        "https://www.behance.net/gallery/201515179/Travel-App-UIUX",
      ],
    );
  });

  it("says where each link goes", () => {
    assert.deepEqual(
      projects.map((project) => project.link.label),
      ["Visit website", "View on Google Play", "View on Google Play", "View on Behance"],
    );
  });

  it("gives Dhamma Digital its confirmed role", () => {
    assert.equal(bySlug("dhamma-digital").role, "Product Design · Android Development");
  });

  it("opens an internal case study only for Dhamma Digital so far", () => {
    assert.deepEqual(projects.filter((project) => project.caseStudy).map((project) => project.slug), ["dhamma-digital"]);
  });

  it("marks only Tipitaka Nepal with its status", () => {
    assert.equal(bySlug("tipitaka-nepal").status, "Live · In progress");
    for (const project of projects.slice(1)) assert.equal(project.status, undefined);
  });

  it("spells Tipitaka consistently", () => {
    assert.doesNotMatch(JSON.stringify(projects), /tripitaka/i);
  });

  it("claims no figures, dates or sole ownership", () => {
    for (const project of projects) {
      assert.doesNotMatch(textOf(project), /\d|%/, `${project.name}: no numbers`);
      assert.doesNotMatch(textOf(project), /\b(solely|alone|single-handed(ly)?|founded)\b/i);
    }
  });

  it("claims leadership only where the owner has confirmed it", () => {
    const leading = projects.filter((project) => /\b(led|lead|leading)\b/i.test(textOf(project)));
    assert.deepEqual(leading.map((project) => project.slug), ["dhamma-digital"]);
  });

  it("describes Dhamma Digital as approved", () => {
    assert.equal(
      bySlug("dhamma-digital").description,
      "One app for Buddhist texts, chants, books and quizzes. I designed the UI/UX, led the consolidation of separate apps and worked on Android development.",
    );
  });

  it("uses placeholders until real visuals exist", () => {
    for (const project of projects) assert.equal(project.image, null);
  });
});
