import { clientPhoto } from "./media";
import type { Photo } from "./media";

/** One full-screen scene of « Sur la route ». */
export interface RoadScene {
  /** Big word of the scene, one step of a shoot. */
  readonly word: string;
  readonly line: string;
  readonly photo: Photo;
}

/** A shoot told in order, from the bag to the delivery, on his own photos (sentences to confirm with the client). */
export const ROAD_SCENES = [
  {
    word: "Partir",
    line: "Le sac est prêt la veille : deux boîtiers, quatre optiques, le stabilisateur.",
    photo: clientPhoto(
      "route/partir",
      "Les Bardenas sous un ciel de nuages, une crête de terre striée au premier plan.",
      2140,
      1248,
    ),
  },
  {
    word: "Repérer",
    line: "Le lieu se marche avant de tourner : la lumière, les axes, le son.",
    photo: clientPhoto(
      "route/reperer",
      "Le rocher de la Vierge et la côte de Biarritz au coucher du soleil.",
      2400,
      1600,
    ),
  },
  {
    word: "Tourner",
    line: "Photo et vidéo dans la même journée, sur le même lieu.",
    photo: clientPhoto(
      "route/tourner",
      "Un surfeur sous une vague géante qui déferle, l'écume au sommet.",
      2400,
      1351,
    ),
  },
  {
    word: "Livrer",
    line: "Tri, retouche, étalonnage, puis un export pour chaque diffusion.",
    photo: clientPhoto(
      "route/livrer",
      "Course hippique : le peloton de chevaux et de jockeys dans le virage.",
      2400,
      1276,
    ),
  },
] as const satisfies readonly RoadScene[];
