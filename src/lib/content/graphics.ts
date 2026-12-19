import { missingPhoto } from "./media";
import type { Photo } from "./media";

/** Kind of graphic work. */
export type GraphicKind = "Logo" | "Affiche" | "Identité";

/** One piece of graphic design shown in its own showcase. */
export interface GraphicWork {
  readonly title: string;
  readonly kind: GraphicKind;
  /** Null until the client names it. */
  readonly client: string | null;
  readonly image: Photo;
}

/**
 * Empty graphic work slot until the client provides the real piece.
 */
function graphicSlot(index: number, kind: GraphicKind, width: number, height: number): GraphicWork {
  const number = String(index).padStart(2, "0");
  return {
    title: `${kind} ${number}`,
    kind,
    client: null,
    image: missingPhoto(`${kind} à fournir, export haute définition sur fond neutre.`, width, height),
  };
}

/** Graphic design pieces, in display order (slots until the client provides them). */
export const GRAPHIC_WORKS: readonly GraphicWork[] = [
  graphicSlot(1, "Affiche", 2, 3),
  graphicSlot(2, "Logo", 1, 1),
  graphicSlot(3, "Identité", 4, 5),
  graphicSlot(4, "Logo", 1, 1),
  graphicSlot(5, "Affiche", 2, 3),
  graphicSlot(6, "Identité", 3, 2),
];
