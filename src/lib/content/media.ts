/** Shooting facts read from a photo's EXIF, shown under it. */
export interface PhotoSettings {
  readonly place: string;
  readonly focal: string;
  readonly aperture: string;
  readonly shutter: string;
}

/** One of the client's photos; `src` stays null until the original is provided. */
export interface Photo {
  readonly src: string | null;
  readonly alt: string;
  /** What the photo should show, written in its frame while it is missing. */
  readonly brief: string;
  readonly width: number;
  readonly height: number;
  readonly settings?: PhotoSettings;
}

/** One of the client's videos; `src` stays null until the file is provided. */
export interface Video {
  readonly src: string | null;
  readonly poster: string | null;
  /** What the video should show, written in its frame while it is missing. */
  readonly brief: string;
}

/**
 * A photo slot still waiting for the client's original, with its intended ratio.
 */
export function missingPhoto(brief: string, width = 3, height = 2): Photo {
  return { src: null, alt: "", brief, width, height };
}

/**
 * One of the client's photos, served from `public/photos` (`path` without extension).
 */
export function clientPhoto(path: string, alt: string, width: number, height: number): Photo {
  return { src: `/photos/${path}.jpg`, alt, brief: alt, width, height };
}
