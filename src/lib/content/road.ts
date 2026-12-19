import { missingPhoto } from "./media";
import type { Photo } from "./media";

/** One full-screen scene of « Sur la route ». */
export interface RoadScene {
  /** Big word of the scene, one step of a shoot. */
  readonly word: string;
  readonly line: string;
  readonly photo: Photo;
}

/** A shoot told in order, from the bag to the delivery (sentences to confirm with the client). */
export const ROAD_SCENES = [
  {
    word: "Partir",
    line: "Le sac est prêt la veille : deux boîtiers, quatre optiques, le stabilisateur.",
    photo: missingPhoto("Le départ : route, gare ou van, le matériel à portée de main.", 16, 9),
  },
  {
    word: "Repérer",
    line: "Le lieu se marche avant de tourner : la lumière, les axes, le son.",
    photo: missingPhoto("Un lieu repéré, la lumière du moment, sans personne au premier plan.", 16, 9),
  },
  {
    word: "Tourner",
    line: "Photo et vidéo dans la même journée, sur le même lieu.",
    photo: missingPhoto("Une image du tournage lui-même, prise par lui.", 16, 9),
  },
  {
    word: "Livrer",
    line: "Tri, retouche, étalonnage, puis un export pour chaque diffusion.",
    photo: missingPhoto("La photo finale d'un projet livré, sa plus forte.", 16, 9),
  },
] as const satisfies readonly RoadScene[];
