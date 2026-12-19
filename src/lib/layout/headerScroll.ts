/** Scroll distance, in pixels, past which the header can hide or turn solid. */
export const HEADER_START = 40;

/** Scroll back up, in pixels, that brings a hidden header back. */
export const HEADER_RETURN = 12;

/** State of the header between two scroll positions. */
export interface HeaderState {
  /** Slid out above the viewport. */
  readonly hidden: boolean;
  /** On a black background, once past `start`. */
  readonly solid: boolean;
  /** Distance scrolled up since the last move down, in pixels. */
  readonly upward: number;
}

/** Header at the top of the page: shown and clear. */
export const HEADER_AT_TOP: HeaderState = {
  hidden: false,
  solid: false,
  upward: 0,
};

/**
 * Header state once the page went from `last` to `scroll`. Up to `start` (the end of the
 * film on the home page) it stays shown and clear; past it, it is solid, hides as soon as
 * the page goes down and comes back after {@link HEADER_RETURN} pixels up.
 */
export function headerStep(
  previous: HeaderState,
  scroll: number,
  last: number,
  start: number,
): HeaderState {
  if (scroll <= start) return HEADER_AT_TOP;
  if (scroll > last) return { hidden: true, solid: true, upward: 0 };
  const upward = previous.upward + (last - scroll);
  return {
    hidden: previous.hidden && upward < HEADER_RETURN,
    solid: true,
    upward,
  };
}
