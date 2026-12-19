/** One step of a project, from the first call to the delivery. */
export interface MethodStep {
  readonly title: string;
  readonly line: string;
}

/** Steps of a project, in order (sentences to confirm with the client). */
export const METHOD_STEPS = [
  { title: "Brief", line: "Un appel de 20 minutes : le besoin, la diffusion, le budget, la date." },
  { title: "Repérage", line: "Le lieu, la lumière et le plan de tournage, validés avant le jour J." },
  { title: "Tournage", line: "Une équipe légère : boîtier photo, boîtier vidéo, stabilisateur." },
  { title: "Livraison", line: "Les fichiers aux formats de chaque diffusion, une série de retouches incluse." },
] as const satisfies readonly MethodStep[];
