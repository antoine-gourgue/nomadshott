import { missingPhoto } from "./media";
import type { Photo, Video } from "./media";

/** Craft a project is filed under. */
export type Craft = "Photo" | "Vidéo" | "Graphisme";

/** One project of the portfolio, with its own page under /projets. */
export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly craft: Craft;
  /** Null until the client names it. */
  readonly client: string | null;
  readonly year: string | null;
  readonly role: string | null;
  /** Gear named in « Tourné avec … ». */
  readonly gear: readonly string[];
  readonly summary: string;
  readonly cover: Photo;
  readonly gallery: readonly Photo[];
  readonly video: Video | null;
  /** True while the project is a slot waiting for the client's content. */
  readonly placeholder: boolean;
}

/**
 * Empty project slot, numbered, until the client provides the real project.
 */
function projectSlot(index: number, craft: Craft): Project {
  const number = String(index).padStart(2, "0");
  return {
    slug: `projet-${number}`,
    title: `Projet ${number}`,
    craft,
    client: null,
    year: null,
    role: null,
    gear: [],
    summary: "Projet à fournir : titre, client, année, rôle et médias.",
    cover: missingPhoto(`Image de couverture du projet ${number}.`, 4, 3),
    gallery: [
      missingPhoto(`Projet ${number}, image 1.`, 3, 2),
      missingPhoto(`Projet ${number}, image 2.`, 2, 3),
      missingPhoto(`Projet ${number}, image 3.`, 2, 3),
      missingPhoto(`Projet ${number}, image 4.`, 3, 2),
    ],
    video:
      craft === "Vidéo"
        ? { src: null, poster: null, brief: `Film du projet ${number}.` }
        : null,
    placeholder: true,
  };
}

/** Projects of the home grid, in display order (slots until the client provides them). */
export const PROJECTS: readonly Project[] = [
  projectSlot(1, "Vidéo"),
  projectSlot(2, "Photo"),
  projectSlot(3, "Photo"),
  projectSlot(4, "Vidéo"),
  projectSlot(5, "Photo"),
  projectSlot(6, "Vidéo"),
];

/**
 * Project with the given slug, if any.
 */
export function findProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/**
 * Project shown after the given one, wrapping to the first.
 */
export function nextProject(slug: string): Project | undefined {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return index < 0 ? undefined : PROJECTS[(index + 1) % PROJECTS.length];
}
