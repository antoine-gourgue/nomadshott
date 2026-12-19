import { clamp, range, smootherstep } from "@/lib/film/math";

/** Share of the section during which the first photo comes out of the black. */
export const ROAD_ENTRY = 0.1;

/** Share of the section after which the texts fade before the next section. */
const TEXT_EXIT: readonly [number, number] = [0.9, 0.98];

/** Height of the soft edge of a rising scene, in percent of the viewport. */
const EDGE = 18;

/** Visual state of one scene for a given scroll progress. */
export interface RoadSceneState {
  /** False when the scene is fully covered or not yet in: it is removed from rendering. */
  readonly visible: boolean;
  readonly opacity: number;
  /** CSS mask of the rising edge, or `none` once the scene covers the screen. */
  readonly mask: string;
  readonly scale: number;
  /** Vertical offset of the photo, in percent. */
  readonly shift: number;
  readonly blur: number;
  readonly brightness: number;
}

/** State of the whole « Sur la route » scene for a given scroll progress. */
export interface RoadState {
  readonly scenes: readonly RoadSceneState[];
  /** Scene whose word is shown, or -1 before the first photo is in. */
  readonly active: number;
  /** Opacity of the shade over the photos. */
  readonly shade: number;
  /** Opacity of the title and the progress bars. */
  readonly texts: number;
  /** Opacity of the scene texts, which fade before the next section comes over. */
  readonly exit: number;
  /** Fill of each progress bar, 0 to 1. */
  readonly bars: readonly number[];
}

/**
 * Scenes that rise from the bottom with a soft edge while the previous one darkens;
 * the first one comes out of the black and loses its blur. Never a crossfade between
 * two photos. `progress` is the share of the section scrolled, 0 to 1.
 */
export function roadState(progress: number, count: number): RoadState {
  const entry = smootherstep(range(progress, 0, ROAD_ENTRY));
  const q = range(progress, ROAD_ENTRY, 0.97) * (count - 1);
  const rise = (i: number): number => (i === 0 ? entry : smootherstep(range(q, i - 0.7, i - 0.04)));
  const exit = 1 - smootherstep(range(progress, TEXT_EXIT[0], TEXT_EXIT[1]));

  const scenes = Array.from({ length: count }, (_, i): RoadSceneState => {
    const shown = rise(i);
    const covered = i < count - 1 && rise(i + 1) >= 1;
    const next = i < count - 1 ? smootherstep(range(q, i + 0.3, i + 0.96)) : 0;
    const hold = clamp(q - i + 0.05);
    const edge = shown * (100 + EDGE) - EDGE;
    return {
      visible: shown > 0.002 && !covered,
      opacity: i === 0 ? entry : shown > 0 ? 1 : 0,
      mask:
        i === 0 || shown >= 1
          ? "none"
          : `linear-gradient(0deg, #000 ${edge.toFixed(2)}%, transparent ${(edge + EDGE).toFixed(2)}%)`,
      scale: (i === 0 ? 1.16 - 0.16 * entry : 1.14 - 0.14 * shown) + 0.04 * hold,
      shift: i === 0 ? 0 : (1 - shown) * 6,
      blur: i === 0 ? (1 - entry) * 28 : 0,
      brightness: 1 - 0.6 * next,
    };
  });

  return {
    scenes,
    active: entry < 0.6 ? -1 : Math.min(count - 1, Math.max(0, Math.round(q))),
    shade: entry,
    texts: entry * exit,
    exit,
    bars: scenes.map((_, i) => (i === 0 ? entry : clamp(q - i + 0.6, 0, 0.6) / 0.6)),
  };
}

/**
 * Reduced motion: the same scenes replace each other at once, without fade or zoom.
 */
export function roadStateStill(progress: number, count: number): RoadState {
  const active = progress < 0.02 ? -1 : Math.min(count - 1, Math.floor(range(progress, 0.02, 0.97) * count));
  const shown = active >= 0 && progress < 0.95 ? 1 : 0;
  return {
    scenes: Array.from({ length: count }, (_, i): RoadSceneState => ({
      visible: i === active,
      opacity: i === active ? 1 : 0,
      mask: "none",
      scale: 1,
      shift: 0,
      blur: 0,
      brightness: 1,
    })),
    active,
    shade: active >= 0 ? 1 : 0,
    texts: shown,
    exit: shown,
    bars: Array.from({ length: count }, (_, i) => (i <= active ? 1 : 0)),
  };
}
