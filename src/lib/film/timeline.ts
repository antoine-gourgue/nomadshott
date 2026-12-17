import type { FilmData } from "./data";
import { clamp } from "./math";

/**
 * Mapping between scroll progress (in screens), film time (in seconds) and
 * keyframe position (0 = K0 … `lastKeyframe` = last keyframe).
 */
export interface FilmTimeline {
  /** Film time at the end of the reveal shot, shown at the top of the page (s). */
  readonly revealEnd: number;
  /** Time of the last frame (s). */
  readonly end: number;
  /** Index of the last keyframe. */
  readonly lastKeyframe: number;
  /** Scroll (screens) → film time (s). */
  timeAt(scroll: number): number;
  /** Film time (s) → scroll (screens). */
  scrollAtTime(time: number): number;
  /** Film time (s) → keyframe position; boundaries sit in the middle of each crossfade. */
  keyframeAtTime(time: number): number;
  /** Keyframe position → scroll (screens). */
  scrollAtKeyframe(position: number): number;
  /** Scroll (screens) → keyframe position, used without the film (stills only). */
  keyframeAtScroll(scroll: number): number;
}

/**
 * Builds the timeline of a film whose first shot is played automatically and whose
 * remaining shots span `length` screens of scroll.
 */
export function createTimeline(data: FilmData, length: number): FilmTimeline {
  const { fps, speedMap, starts, ends } = data;
  const lastFrame = speedMap.length - 1;
  const lastKeyframe = starts.length;
  const end = lastFrame / fps;
  const revealEnd = starts[1] ?? 0;

  const at = (index: number): number => speedMap[index] ?? 0;

  const shareAtTime = (time: number): number => {
    const frame = clamp(time * fps, 0, lastFrame);
    const index = Math.min(lastFrame - 1, Math.floor(frame));
    return at(index) + (at(index + 1) - at(index)) * (frame - index);
  };

  const revealShare = shareAtTime(revealEnd);

  const timeAt = (scroll: number): number => {
    if (scroll <= 0) return revealEnd;
    if (scroll >= length) return end;
    const share = revealShare + (scroll / length) * (1 - revealShare);
    let low = 0;
    let high = lastFrame;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if (at(middle) <= share) low = middle;
      else high = middle;
    }
    return (low + (share - at(low)) / Math.max(1e-6, at(high) - at(low))) / fps;
  };

  const scrollAtTime = (time: number): number =>
    clamp((shareAtTime(time) - revealShare) / (1 - revealShare)) * length;

  const keyframeAtTime = (time: number): number => {
    for (let shot = 0; shot < starts.length; shot++) {
      const start = shot === 0 ? 0 : ((starts[shot] ?? 0) + (ends[shot - 1] ?? 0)) / 2;
      const stop =
        shot < starts.length - 1 ? ((starts[shot + 1] ?? 0) + (ends[shot] ?? 0)) / 2 : (ends[shot] ?? end);
      if (time < stop || shot === starts.length - 1) {
        return shot + clamp((time - start) / (stop - start));
      }
    }
    return lastKeyframe;
  };

  const scrollAtKeyframe = (position: number): number => {
    const shot = clamp(Math.floor(position), 0, lastKeyframe - 1);
    const start = starts[shot] ?? 0;
    const stop = ends[shot] ?? end;
    return scrollAtTime(start + (stop - start) * (position - shot));
  };

  const keyframeAtScroll = (scroll: number): number => 1 + clamp(scroll / length) * (lastKeyframe - 1);

  return { revealEnd, end, lastKeyframe, timeAt, scrollAtTime, keyframeAtTime, scrollAtKeyframe, keyframeAtScroll };
}
