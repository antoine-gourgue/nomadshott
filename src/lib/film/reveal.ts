import { clamp } from "./math";

/** Tuning of the automatic reveal, in seconds unless stated otherwise. */
export const REVEAL_SETTINGS = {
  /** Delay after load before the reveal starts. */
  delay: 0.6,
  /** Playback speed on the plateau of the reveal (1 = real film speed). */
  speed: 0.9,
  /** Share of the duration used to speed up at the start. */
  easeIn: 0.06,
  /** Share of the duration used to slow down at the end. */
  easeOut: 0.3,
  /** Duration of the accelerated ending when the user scrolls during the reveal. */
  rush: 0.5,
  /** Ramp-up of that accelerated ending. */
  rushRamp: 0.15,
  /** Minimum film speed (film seconds per second) used to catch up with the scroll. */
  minCatchUpSpeed: 3,
  /** Braking rate when approaching the scroll position (1/s). */
  arrivalBrake: 14,
  /** Scroll (screens) beyond which a page load skips the reveal. */
  skipBeyond: 1,
} as const;

/** Phase of the automatic reveal. */
export type RevealPhase = "waiting" | "playing" | "rushing" | "done";

/** Inputs read by the reveal on every frame. */
export interface RevealFrame {
  /** `performance.now()` of the frame (ms). */
  readonly now: number;
  /** Elapsed time since the previous frame (s). */
  readonly dt: number;
  /** Scroll progress in the film scene (screens). */
  readonly scroll: number;
  /** Film time the scroll asks for (s). */
  readonly target: number;
  /** Whether the film can be displayed. */
  readonly ready: boolean;
  /** Whether the film failed to load. */
  readonly unavailable: boolean;
}

/**
 * Plays the first shot (the kit coming out of the dark) on its own after load, then hands
 * over to the scroll. Scrolling during the reveal never blocks the page: the reveal finishes
 * at high speed, without jumps, and catches up with the scroll position. It plays at most
 * once per page load.
 */
export class FilmReveal {
  phase: RevealPhase;
  /** Set when the reveal was skipped: the film must jump to its target without catching up. */
  skipped = false;
  /** Current film time of the reveal (s). */
  time = 0;

  private velocity = 0;
  private playStart = 0;
  private rushSpeed = 0;
  private rushAcceleration = 0;
  private previousScroll: number | null = null;
  private readonly loadedAt: number;
  private readonly duration: number;
  private readonly plateau: number;

  /**
   * @param revealEnd Film time at the end of the reveal shot (s).
   * @param enabled False with reduced motion: the reveal is considered done.
   * @param loadedAt `performance.now()` at page load (ms).
   */
  constructor(
    private readonly revealEnd: number,
    enabled: boolean,
    loadedAt: number,
  ) {
    const { easeIn, easeOut, speed } = REVEAL_SETTINGS;
    this.phase = enabled ? "waiting" : "done";
    this.loadedAt = loadedAt;
    this.plateau = 1 / (1 - (easeIn + easeOut) / 2);
    this.duration = (revealEnd * this.plateau) / speed;
  }

  /** Total duration of an uninterrupted reveal (s). */
  get totalDuration(): number {
    return this.duration;
  }

  private position(x: number): number {
    const { easeIn, easeOut } = REVEAL_SETTINGS;
    if (x < easeIn) return (this.plateau * x * x) / (2 * easeIn);
    if (x > 1 - easeOut) return 1 - (this.plateau * (1 - x) ** 2) / (2 * easeOut);
    return this.plateau * (x - easeIn / 2);
  }

  private speedAt(x: number): number {
    const { easeIn, easeOut } = REVEAL_SETTINGS;
    if (x < easeIn) return this.plateau * (x / easeIn);
    if (x > 1 - easeOut) return this.plateau * ((1 - x) / easeOut);
    return this.plateau;
  }

  private startRush(): void {
    const { rush, rushRamp, minCatchUpSpeed } = REVEAL_SETTINGS;
    const remaining = Math.max(0, this.revealEnd - this.time);
    this.rushSpeed = Math.max(minCatchUpSpeed, (remaining - (this.velocity * rushRamp) / 2) / (rush - rushRamp / 2));
    this.rushAcceleration = Math.abs(this.rushSpeed - this.velocity) / rushRamp;
    this.phase = "rushing";
  }

  private finish(): number {
    this.phase = "done";
    return Number.POSITIVE_INFINITY;
  }

  /**
   * Advances the reveal by one frame and returns the latest film time it allows
   * (`Infinity` once the reveal is over).
   */
  step(frame: RevealFrame): number {
    if (this.phase === "done") return Number.POSITIVE_INFINITY;
    if (frame.unavailable) return this.finish();

    const scrolling = frame.scroll > 0.004;
    const jumped = this.previousScroll !== null && frame.scroll - this.previousScroll > 0.5;
    this.previousScroll = frame.scroll;

    if ((this.phase === "waiting" && frame.scroll > REVEAL_SETTINGS.skipBeyond) || jumped) {
      this.skipped = true;
      return this.finish();
    }

    if (this.phase === "waiting") {
      if (!frame.ready || frame.now - this.loadedAt < REVEAL_SETTINGS.delay * 1000) return 0;
      if (scrolling) this.startRush();
      else {
        this.phase = "playing";
        this.playStart = frame.now;
      }
    }

    if (this.phase === "playing") {
      const x = clamp((frame.now - this.playStart) / 1000 / this.duration);
      this.time = this.revealEnd * this.position(x);
      this.velocity = (this.revealEnd / this.duration) * this.speedAt(x);
      if (x >= 1) return this.finish();
      if (!scrolling) return this.time;
      this.startRush();
    }

    const step = this.rushAcceleration * frame.dt;
    this.velocity += clamp(this.rushSpeed - this.velocity, -step, step);
    this.velocity = Math.min(this.velocity, REVEAL_SETTINGS.arrivalBrake * Math.max(0, frame.target - this.time));
    this.time += this.velocity * frame.dt;
    if (frame.target - this.time < 0.004) return this.finish();
    return this.time;
  }
}
