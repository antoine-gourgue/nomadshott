/** A question clients ask before booking, with its answer. */
export interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

/** Questions and answers (answers to confirm with the client). */
export const FAQ = [
  {
    question: "Quels sont les délais de livraison ?",
    answer:
      "Photo : 7 jours. Vidéo : 2 à 3 semaines. Contenu réseaux : 72 h. Une date imposée se cale dès le brief.",
  },
  {
    question: "Vous déplacez-vous ?",
    answer:
      "Basé à Biarritz, je me déplace partout en France et à l'étranger ; les frais de route figurent dans le devis.",
  },
  {
    question: "Qui possède les droits des images ?",
    answer:
      "Vous recevez une cession des droits d'utilisation adaptée à la diffusion prévue (web, réseaux, impression), précisée dans le devis.",
  },
  {
    question: "Quels formats livrez-vous ?",
    answer:
      "Photos en JPEG haute définition ; vidéos en 4K, déclinées en 16:9, 9:16 et 1:1 ; graphisme en SVG, PDF et PNG.",
  },
  {
    question: "Faut-il verser un acompte ?",
    answer: "Oui : 30 % à la signature du devis, le solde à la livraison.",
  },
  {
    question: "Combien de retouches sont incluses ?",
    answer: "Une série de retouches est incluse ; les suivantes sont chiffrées à l'avance, jamais après coup.",
  },
] as const satisfies readonly FaqEntry[];
