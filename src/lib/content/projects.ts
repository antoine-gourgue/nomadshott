import { clientPhoto } from "./media";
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
 * A photo series of the client, taken from his current site (client, year and role to confirm).
 */
function photoSeries(
  slug: string,
  title: string,
  summary: string,
  cover: Photo,
  gallery: readonly Photo[],
): Project {
  return {
    slug,
    title,
    craft: "Photo",
    client: null,
    year: null,
    role: null,
    gear: [],
    summary,
    cover,
    gallery,
    video: null,
    placeholder: false,
  };
}

/** Projects of the home grid, in display order. */
export const PROJECTS: readonly Project[] = [
  photoSeries(
    "grosse-houle",
    "Grosse houle",
    "Un jour de grosse houle, les surfeurs pris au téléobjectif depuis la côte.",
    clientPhoto(
      "projets/houle",
      "Un surfeur minuscule sous une vague géante, l'écume soufflée par le vent.",
      1600,
      900,
    ),
    [
      clientPhoto(
        "projets/houle-1",
        "Un surfeur en virage sur une vague qui casse.",
        1600,
        900,
      ),
      clientPhoto(
        "projets/houle-2",
        "La mer au coucher du soleil, un surfeur à contre-jour.",
        1200,
        2134,
      ),
      clientPhoto(
        "projets/houle-3",
        "Un surfeur en combinaison sort de l'eau, sa planche sous le bras.",
        1200,
        2134,
      ),
      clientPhoto(
        "projets/houle-4",
        "Un surfeur en l'air au-dessus de la lèvre d'une vague.",
        1600,
        900,
      ),
    ],
  ),
  photoSeries(
    "courses-hippiques",
    "Courses hippiques",
    "Trot et galop sur l'hippodrome : le peloton, les jockeys, l'avant et l'après-course.",
    clientPhoto(
      "projets/courses",
      "Un cheval et son jockey en plein galop vers l'objectif.",
      1200,
      1561,
    ),
    [
      clientPhoto(
        "projets/courses-1",
        "Deux chevaux au galop sur la piste en terre.",
        1600,
        1100,
      ),
      clientPhoto(
        "projets/courses-2",
        "Un jockey en casaque à losanges rouges et blancs après la course.",
        1200,
        1657,
      ),
      clientPhoto(
        "projets/courses-3",
        "Un driver de trot attelé, les rênes en main.",
        1200,
        1598,
      ),
      clientPhoto(
        "projets/courses-4",
        "Le peloton de chevaux serré dans le virage.",
        1600,
        1078,
      ),
    ],
  ),
  photoSeries(
    "maroc",
    "Maroc",
    "Carnet de voyage : ruelles, portes, couleurs et marchés.",
    clientPhoto(
      "projets/maroc",
      "Un minibus vert sur une route de montagne au Maroc, un homme y monte.",
      1200,
      1600,
    ),
    [
      clientPhoto(
        "projets/maroc-1",
        "Un homme en djellaba devant une porte verte, entre les plantes.",
        1200,
        1600,
      ),
      clientPhoto(
        "projets/maroc-2",
        "Un mur bleu Majorelle et une façade jaune ciselée.",
        1200,
        1600,
      ),
      clientPhoto(
        "projets/maroc-3",
        "Une boutique de tableaux colorés accrochés sur un mur.",
        1200,
        1600,
      ),
      clientPhoto(
        "projets/maroc-4",
        "Une ruelle ocre, un enfant à vélo.",
        1200,
        1600,
      ),
    ],
  ),
  photoSeries(
    "mariage",
    "Mariage",
    "Un mariage, des préparatifs au dîner : les détails, les mains, la table.",
    clientPhoto(
      "projets/mariage",
      "Une table de mariage dressée, bouquets de fleurs orange et serviettes jaunes.",
      1600,
      900,
    ),
    [
      clientPhoto(
        "projets/mariage-1",
        "Une boutonnière de fleurs épinglée sur une veste de lin.",
        1600,
        900,
      ),
      clientPhoto(
        "projets/mariage-2",
        "La mariée sourit en descendant de voiture.",
        1200,
        2135,
      ),
      clientPhoto(
        "projets/mariage-3",
        "Les mariés de dos devant l'officier, en noir et blanc.",
        1200,
        2133,
      ),
      clientPhoto(
        "projets/mariage-4",
        "La mariée et le marié face à face, en noir et blanc.",
        1600,
        900,
      ),
    ],
  ),
  photoSeries(
    "montagne",
    "Montagne",
    "Une sortie en ski de randonnée : la montée, le groupe, la neige.",
    clientPhoto(
      "projets/montagne",
      "Un groupe de skieurs de randonnée posé dans la neige, les sommets derrière.",
      1600,
      1067,
    ),
    [
      clientPhoto(
        "projets/montagne-1",
        "Une file de randonneurs minuscules sous une paroi enneigée.",
        1200,
        1800,
      ),
      clientPhoto(
        "projets/montagne-2",
        "Un skieur de dos en veste verte, la file devant lui.",
        1200,
        1800,
      ),
      clientPhoto(
        "projets/montagne-3",
        "Un skieur souriant, casque et masque, ses skis à côté de lui.",
        1200,
        1800,
      ),
      clientPhoto(
        "projets/montagne-4",
        "Une forêt de sapins sous la neige, un chalet en bas.",
        1200,
        1800,
      ),
    ],
  ),
  photoSeries(
    "cote-basque",
    "Côte basque",
    "La côte par gros temps et au coucher du soleil, en couleur et en noir et blanc.",
    clientPhoto(
      "projets/cote",
      "Un phare battu par les vagues, une mouette en vol, en noir et blanc.",
      1600,
      1260,
    ),
    [
      clientPhoto(
        "projets/cote-1",
        "Une planche de surf posée dans l'herbe, en noir et blanc.",
        1600,
        892,
      ),
      clientPhoto(
        "projets/cote-2",
        "Le rocher de la Vierge sous un ciel chargé.",
        1200,
        2134,
      ),
      clientPhoto(
        "projets/cote-3",
        "Le soleil se couche derrière les montagnes au-dessus de la mer.",
        1200,
        2134,
      ),
    ],
  ),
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
