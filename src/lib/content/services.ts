/** What the client offers for one craft. */
export interface Service {
  readonly craft: string;
  readonly offers: readonly string[];
  /** What is handed over at the end. */
  readonly delivered: string;
  /** Usual delay between the shoot and the delivery. */
  readonly delay: string;
}

/** Services by craft (offers, deliverables and delays to confirm with the client). */
export const SERVICES = [
  {
    craft: "Photo",
    offers: ["Portrait", "Reportage d'événement", "Produit et lieu"],
    delivered: "Photos retouchées en haute définition, galerie en ligne.",
    delay: "7 jours",
  },
  {
    craft: "Vidéo",
    offers: ["Clip", "Aftermovie", "Film d'entreprise", "Publicité"],
    delivered: "Film 4K et ses versions 16:9, 9:16 et 1:1.",
    delay: "2 à 3 semaines",
  },
  {
    craft: "Contenu réseaux",
    offers: ["Reels", "TikTok", "Stories"],
    delivered: "Formats verticaux montés et sous-titrés, prêts à publier.",
    delay: "72 h",
  },
  {
    craft: "Graphisme",
    offers: ["Logo", "Identité visuelle", "Affiche", "Miniatures"],
    delivered: "Fichiers vectoriels et déclinaisons, guide d'usage.",
    delay: "2 semaines",
  },
] as const satisfies readonly Service[];
