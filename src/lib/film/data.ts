import raw from "./film-data.json";

/**
 * Edited film metadata produced by the production tools.
 * `speedMap[i]` is the share of the scroll reached at frame `i` (0 → 1, non-decreasing),
 * `starts` and `ends` are the start and end times, in seconds, of each step between two keyframes
 * (one or two edited shots each), so that step `i` runs from keyframe K`i` to K`i+1`.
 */
export interface FilmData {
  readonly fps: number;
  readonly speedMap: readonly number[];
  readonly starts: readonly number[];
  readonly ends: readonly number[];
}

/** Public URLs of the scroll-encoded film (desktop 1920×1080, mobile 1280×720). */
export const FILM_SOURCES = {
  desktop: "/film/film.mp4",
  mobile: "/film/film-mobile.mp4",
} as const;

/** Still frame of each keyframe K0…K6, used before the film loads and with reduced motion. */
export const KEYFRAME_STILLS = [
  "/film/k0.jpg",
  "/film/k1.jpg",
  "/film/k2.jpg",
  "/film/k3.jpg",
  "/film/k4.jpg",
  "/film/k5.jpg",
  "/film/k6.jpg",
] as const;

function isNumberArray(value: unknown): value is number[] {
  return Array.isArray(value) && value.every((item) => typeof item === "number" && Number.isFinite(item));
}

/**
 * Validates raw film metadata and maps it to {@link FilmData}.
 * Throws when a field is missing or inconsistent.
 */
export function parseFilmData(input: unknown): FilmData {
  if (typeof input !== "object" || input === null) {
    throw new Error("Film data must be an object.");
  }
  const { fps, U, debuts, fins } = input as Record<string, unknown>;
  if (typeof fps !== "number" || fps <= 0) {
    throw new Error("Film data: invalid fps.");
  }
  if (!isNumberArray(U) || U.length < 2) {
    throw new Error("Film data: invalid speed map.");
  }
  if (!isNumberArray(debuts) || !isNumberArray(fins) || debuts.length === 0 || debuts.length !== fins.length) {
    throw new Error("Film data: invalid shot boundaries.");
  }
  return { fps, speedMap: U, starts: debuts, ends: fins };
}

/** Film metadata of the home page film. */
export const filmData: FilmData = parseFilmData(raw);
