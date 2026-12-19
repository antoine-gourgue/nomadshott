import { missingPhoto } from "./media";
import type { Photo } from "./media";

/** A raw photo and its finished version, compared with a slider. */
export interface Comparison {
  readonly title: string;
  /** What changed between the two, in one sentence. */
  readonly line: string;
  readonly before: Photo;
  readonly after: Photo;
}

/** Comparison shown on the home page (photos to provide, same frame for both). */
export const COMPARISON: Comparison = {
  title: "Avant / après",
  line: "La même image, telle que sortie du boîtier puis retouchée et étalonnée.",
  before: missingPhoto("La photo brute, telle que sortie du boîtier.", 3, 2),
  after: missingPhoto("La même photo, retouchée et étalonnée, au même cadrage.", 3, 2),
};
