import { clientPhoto } from "./media";
import type { Photo } from "./media";

/**
 * Posts of the Instagram mosaic, served by the site and updated by hand (never fetched
 * from Instagram). Taken from his current site until the real posts are chosen.
 */
export const INSTAGRAM_POSTS: readonly Photo[] = [
  clientPhoto(
    "instagram/1",
    "Un surfeur en combinaison à contre-jour, sa planche à la main.",
    900,
    1199,
  ),
  clientPhoto(
    "instagram/2",
    "Un chiot golden retriever assis, harnais léopard.",
    900,
    1600,
  ),
  clientPhoto(
    "instagram/3",
    "Un chemin de bois vers la plage au crépuscule.",
    900,
    1199,
  ),
  clientPhoto(
    "instagram/4",
    "Une voiture ancienne sous la neige et les sapins.",
    900,
    1200,
  ),
  clientPhoto(
    "instagram/5",
    "Un portrait en blouson de cuir dans la lumière du soir.",
    900,
    1109,
  ),
  clientPhoto(
    "instagram/6",
    "Des oiseaux dans un ciel orange au-dessus de la côte.",
    900,
    1199,
  ),
  clientPhoto(
    "instagram/7",
    "Un surfeur entre dans l'eau, planche sous le bras.",
    900,
    1601,
  ),
  clientPhoto(
    "instagram/8",
    "Le peloton d'une course hippique dans le virage.",
    900,
    606,
  ),
  clientPhoto(
    "instagram/9",
    "Un cavalier et son cheval dans les Bardenas.",
    900,
    1543,
  ),
];
