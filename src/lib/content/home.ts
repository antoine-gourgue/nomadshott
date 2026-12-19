import { FILM_CHAPTERS } from "./chapters";
import { CLIENTS, REVIEWS, REVIEW_SLOTS } from "./clients";
import type { Review } from "./clients";
import { COMPARISON } from "./compare";
import type { Comparison } from "./compare";
import { FAQ } from "./faq";
import type { FaqEntry } from "./faq";
import { GEAR_GROUPS, SOFTWARE } from "./gear";
import type { GearGroup } from "./gear";
import { GRAPHIC_WORKS } from "./graphics";
import type { GraphicWork } from "./graphics";
import { INSTAGRAM_POSTS } from "./instagram";
import type { Photo, Video } from "./media";
import { METHOD_STEPS } from "./method";
import type { MethodStep } from "./method";
import { PROJECTS } from "./projects";
import type { Project } from "./projects";
import { ROAD_SCENES } from "./road";
import type { RoadScene } from "./road";
import { SERVICES } from "./services";
import type { Service } from "./services";
import { SITE } from "./site";

/** Texts of a section head: overline, title and one sentence beside it. */
export interface SectionTexts {
  /** Short overline label, next to the section number. */
  readonly label: string;
  readonly title: string;
  readonly line: string;
}

/** What every home section has: its kind, a stable key, its anchor and its head texts. */
interface SectionBase<Kind extends string> {
  readonly kind: Kind;
  /** Stable identifier, used as the React key. */
  readonly key: string;
  /** Id of the section in the page, without the hash (« projets » for /#projets). */
  readonly anchor: string;
  readonly texts: SectionTexts;
}

/** « Sur la route »: full-screen photos telling a shoot in order. */
export interface RoadSection extends SectionBase<"road"> {
  readonly scenes: readonly RoadScene[];
}

/** A video played on click: the showreel, a clip, a film. */
export interface VideoSection extends SectionBase<"video"> {
  readonly video: Video;
}

/** A free series of photos. */
export interface GallerySection extends SectionBase<"gallery"> {
  readonly photos: readonly Photo[];
}

/** Free text: a title and a few paragraphs. */
export interface TextSection extends SectionBase<"text"> {
  readonly paragraphs: readonly string[];
}

/** Editorial grid of projects, each with its page. */
export interface ProjectsSection extends SectionBase<"projects"> {
  readonly projects: readonly Project[];
}

/** Graphic design showcase. */
export interface GraphicsSection extends SectionBase<"graphics"> {
  readonly works: readonly GraphicWork[];
}

/** Raw and finished photo compared with a slider. */
export interface CompareSection extends SectionBase<"compare"> {
  readonly comparison: Pick<Comparison, "before" | "after">;
}

/** Services by craft. */
export interface ServicesSection extends SectionBase<"services"> {
  readonly services: readonly Service[];
}

/** Steps of a project. */
export interface MethodSection extends SectionBase<"method"> {
  readonly steps: readonly MethodStep[];
}

/** Clients named as text and reviews in text only. */
export interface ClientsSection extends SectionBase<"clients"> {
  readonly clients: readonly string[];
  readonly reviews: readonly Review[];
  /** Review slots shown while no review exists. */
  readonly reviewSlots: number;
}

/** Instagram mosaic. */
export interface InstagramSection extends SectionBase<"instagram"> {
  readonly posts: readonly Photo[];
  readonly profileUrl: string;
}

/** Gear and software as a typographic list. */
export interface GearSection extends SectionBase<"gear"> {
  readonly groups: readonly GearGroup[];
  readonly software: readonly string[];
}

/** Questions and answers. */
export interface FaqSection extends SectionBase<"faq"> {
  readonly entries: readonly FaqEntry[];
}

/** Call to contact: two monumental lines and the reply delay. */
export interface ContactSection extends SectionBase<"contact"> {
  /** Sentence under the call (reply delay, city). */
  readonly note: string;
}

/** One section of the home page after the film. */
export type HomeSection =
  | RoadSection
  | VideoSection
  | GallerySection
  | TextSection
  | ProjectsSection
  | GraphicsSection
  | CompareSection
  | ServicesSection
  | MethodSection
  | ClientsSection
  | InstagramSection
  | GearSection
  | FaqSection
  | ContactSection;

/** Kind of a home section. */
export type HomeSectionKind = HomeSection["kind"];

/**
 * Two-digit number of the home section at `index`, following the film chapters (the
 * first section after four chapters is 05).
 */
export function sectionNumber(index: number): string {
  return String(FILM_CHAPTERS.length + index + 1).padStart(2, "0");
}

/** True when « Sur la route » comes right after the film, which then closes on the lens. */
export function opensOnRoad(sections: readonly HomeSection[]): boolean {
  return sections[0]?.kind === "road";
}

/** Home page sections written in the code, used until the back office has content. */
export const LOCAL_HOME: readonly HomeSection[] = [
  {
    kind: "road",
    key: "road",
    anchor: "sur-la-route",
    texts: {
      label: "Sur la route",
      title: "Un tournage, du départ à la livraison.",
      line: "",
    },
    scenes: ROAD_SCENES,
  },
  {
    kind: "video",
    key: "showreel",
    anchor: "showreel",
    texts: {
      label: "Showreel",
      title: "Showreel",
      line: "Tournages récents, en une bande. Lecture au clic, avec le son.",
    },
    video: {
      url: null,
      poster: null,
      brief: "Bande démo de 60 à 90 secondes, tournages récents, avec le son.",
    },
  },
  {
    kind: "projects",
    key: "projects",
    anchor: "projets",
    texts: {
      label: "Projets",
      title: "Projets",
      line: "Photo et vidéo, chacun avec sa page : client, rôle, matériel.",
    },
    projects: PROJECTS,
  },
  {
    kind: "graphics",
    key: "graphics",
    anchor: "graphisme",
    texts: {
      label: "Graphisme",
      title: "Graphisme",
      line: "Logos, affiches et identités visuelles, du croquis aux fichiers livrés.",
    },
    works: GRAPHIC_WORKS,
  },
  {
    kind: "compare",
    key: "compare",
    anchor: "avant-apres",
    texts: {
      label: "Retouche",
      title: COMPARISON.title,
      line: COMPARISON.line,
    },
    comparison: COMPARISON,
  },
  {
    kind: "services",
    key: "services",
    anchor: "prestations",
    texts: {
      label: "Prestations",
      title: "Prestations",
      line: "Quatre métiers, un seul interlocuteur, du tournage aux fichiers livrés.",
    },
    services: SERVICES,
  },
  {
    kind: "method",
    key: "method",
    anchor: "methode",
    texts: {
      label: "Méthode",
      title: "Comment ça se passe",
      line: "Quatre étapes, chacune validée avec vous avant la suivante.",
    },
    steps: METHOD_STEPS,
  },
  {
    kind: "clients",
    key: "clients",
    anchor: "clients",
    texts: {
      label: "Clients",
      title: "Ils m'ont fait confiance",
      line: "Marques, artistes et structures, cités avec leur accord.",
    },
    clients: CLIENTS,
    reviews: REVIEWS,
    reviewSlots: REVIEW_SLOTS,
  },
  {
    kind: "instagram",
    key: "instagram",
    anchor: "instagram",
    texts: {
      label: "Instagram",
      title: `@${SITE.instagram}`,
      line: "Les tournages en cours, publiés au fil de la route.",
    },
    posts: INSTAGRAM_POSTS,
    profileUrl: `https://www.instagram.com/${SITE.instagram}/`,
  },
  {
    kind: "gear",
    key: "gear",
    anchor: "materiel",
    texts: {
      label: "Matériel",
      title: "Matériel & logiciels",
      line: "Ce qui part en tournage, y compris ce que le film ne montre pas.",
    },
    groups: GEAR_GROUPS,
    software: SOFTWARE,
  },
  {
    kind: "faq",
    key: "faq",
    anchor: "faq",
    texts: {
      label: "Questions",
      title: "Questions fréquentes",
      line: "Délais, déplacements, droits et formats, avant même le premier appel.",
    },
    entries: FAQ,
  },
  {
    kind: "contact",
    key: "contact",
    anchor: "contact",
    texts: { label: "Contact", title: "Un projet ?", line: "On en parle." },
    note: `Réponse sous ${SITE.replyDelay}. Basé à ${SITE.city}.`,
  },
];
