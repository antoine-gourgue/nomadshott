import { FILM_CHAPTERS } from "./chapters";

/** Sections of the home page after the film, in scroll order. */
export const HOME_SECTIONS = ["road", "showreel", "projects", "graphics", "compare", "services", "method", "clients", "instagram", "gear", "faq", "contact"] as const;

/** Identifier of a home page section. */
export type HomeSectionId = (typeof HOME_SECTIONS)[number];

/**
 * Two-digit number of a home page section, following the film chapters
 * (the first section after four chapters is 05).
 */
export function sectionNumber(id: HomeSectionId): string {
  return String(FILM_CHAPTERS.length + HOME_SECTIONS.indexOf(id) + 1).padStart(2, "0");
}
