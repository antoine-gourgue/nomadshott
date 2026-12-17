/** One chapter of the film: a craft and the gear that serves it. */
export interface FilmChapter {
  /** Two-digit number shown in the menu and the caption. */
  readonly number: string;
  /** Craft shown in the menu. */
  readonly title: string;
  /** Gear named in the caption. */
  readonly gear: string;
  /** Short caption sentence. */
  readonly line: string;
  /** Keyframe the film reaches at this chapter (K2…K5). */
  readonly keyframe: number;
}

/** Chapters of the home page film, in scroll order (captions are provisional). */
export const FILM_CHAPTERS = [
  {
    number: "01",
    title: "Vidéo",
    gear: "Lumix GH6 · Leica 12-60",
    line: "Du repérage au montage.",
    keyframe: 2,
  },
  {
    number: "02",
    title: "Photo",
    gear: "Nikon D7100 · 50 mm f/1.8",
    line: "Portraits, voyages, reportages.",
    keyframe: 3,
  },
  {
    number: "03",
    title: "Mobile",
    gear: "iPhone 17 Pro Max · Osmo Mobile 3",
    line: "Le format des réseaux, stabilisé.",
    keyframe: 4,
  },
  {
    number: "04",
    title: "Montage & graphisme",
    gear: "MacBook Pro",
    line: "Final Cut, DaVinci, la suite Adobe.",
    keyframe: 5,
  },
] as const satisfies readonly FilmChapter[];
