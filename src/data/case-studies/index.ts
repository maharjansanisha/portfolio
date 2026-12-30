/**
 * The published case studies. To add one: write its file here, list it below and
 * set `caseStudy` on its entry in `data/projects.ts`, so its tile links to it.
 */
import { dhammaDigital } from "./dhamma-digital";
import type { CaseStudy } from "./types";

export const caseStudies: readonly CaseStudy[] = [dhammaDigital];

export function findCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
