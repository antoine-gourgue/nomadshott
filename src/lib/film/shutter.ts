import { clamp, range, smootherstep } from "./math";

/** Number of blades of the iris. */
export const BLADES = 9;

/** Angle the blades turn by between fully open and closed, in radians. */
const TURN = 0.9;

/** Outward bulge of each side of the aperture, as a share of its length (rounds the aperture). */
const BULGE = 0.075;

/** Direction the light comes from, in radians (top left). */
const LIGHT = -2.3;

/** Outer radius of the lens barrel, in lens units. */
export const LENS = 1000;

/** Radius of the glass inside the barrel, where the blades are, in lens units. */
export const GLASS = 860;

interface Point {
  readonly x: number;
  readonly y: number;
}

/** One blade of the iris, in lens units around the centre of the glass. */
export interface IrisBlade {
  readonly path: string;
  /** Its edge over the next blade. */
  readonly edge: string;
  /** Grey of the blade for its angle to the light. */
  readonly fill: string;
}

/** The lens and its iris for one opening. */
export interface IrisShapes {
  /** Transform placing the lens on the screen (centre and zoom). */
  readonly transform: string;
  readonly blades: readonly IrisBlade[];
  /** Outline of the aperture, drawn as a bright rim. */
  readonly rim: string;
  /** Opacity of the rim, which fades out as the iris reaches black. */
  readonly detail: number;
  /** How far the barrel has come into frame, 0 to 1 (fades the glass reflections in). */
  readonly framing: number;
}

const f = (value: number): string => value.toFixed(1);
const pt = (p: Point): string => `${f(p.x)},${f(p.y)}`;

/**
 * Lens and iris over a `width` × `height` screen for `open` going from 1 (nothing in
 * front of the scene) to 0 (iris closed at the back of the lens). Closing, the screen
 * first backs out of the lens (its glass fills the screen, then the barrel comes into
 * frame), then the nine blades close in the glass, turning as they go.
 */
export function irisShapes(open: number, width: number, height: number): IrisShapes {
  const closing = 1 - clamp(open);
  const framed = Math.min(width * 0.42, height * 0.38) / LENS;
  const filled = (Math.hypot(width, height) / 2 / GLASS) * 1.12;
  const framing = smootherstep(range(closing, 0, 0.45));
  const scale = filled + (framed - filled) * framing;
  const aperture = 1 - smootherstep(range(closing, 0.35, 1));

  const radius = Math.max(0.5, (aperture * GLASS) / Math.cos(Math.PI / BLADES)) * 1.04;
  const outer = GLASS * 1.1;
  const rotation = closing * TURN;
  const corners = Array.from({ length: BLADES }, (_, i): Point => {
    const angle = (i / BLADES) * Math.PI * 2 + rotation;
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
  });
  const at = (i: number): Point => corners[(i + BLADES) % BLADES] ?? { x: 0, y: 0 };

  const side = (i: number): { control: Point; end: Point } => {
    const start = at(i);
    const end = at(i + 1);
    const mid = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
    const out = Math.hypot(mid.x, mid.y) || 1;
    const bulge = Math.hypot(end.x - start.x, end.y - start.y) * BULGE * 2;
    return { control: { x: mid.x + (mid.x / out) * bulge, y: mid.y + (mid.y / out) * bulge }, end };
  };

  const rayEnd = (i: number): Point => {
    const from = at(i);
    const to = at(i + 1);
    const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    const dx = (to.x - from.x) / length;
    const dy = (to.y - from.y) / length;
    const b = to.x * dx + to.y * dy;
    const t = -b + Math.sqrt(Math.max(0, b * b - (to.x * to.x + to.y * to.y - outer * outer)));
    return { x: to.x + dx * t, y: to.y + dy * t };
  };

  const arc = (from: Point, to: Point): string => {
    const a1 = Math.atan2(from.y, from.x);
    let a2 = Math.atan2(to.y, to.x);
    while (a2 - a1 > Math.PI) a2 -= Math.PI * 2;
    while (a2 - a1 < -Math.PI) a2 += Math.PI * 2;
    return Array.from({ length: 8 }, (_, k) => {
      const a = a1 + ((a2 - a1) * (k + 1)) / 8;
      return `L${f(outer * Math.cos(a))},${f(outer * Math.sin(a))}`;
    }).join(" ");
  };

  const blades = corners.map((start, i): IrisBlade => {
    const { control, end } = side(i);
    const far = rayEnd(i);
    const facing = Math.atan2((start.y + end.y) / 2, (start.x + end.x) / 2);
    const level = Math.round(14 + (0.5 + 0.5 * Math.cos(facing - LIGHT)) * 26);
    return {
      path: `M${pt(start)} Q${pt(control)} ${pt(end)} L${pt(far)} ${arc(far, rayEnd(i - 1))} Z`,
      edge: `M${pt(end)} L${pt(far)}`,
      fill: `rgb(${level} ${level + 1} ${level + 3})`,
    };
  });

  const rim =
    `M${pt(at(0))} ` +
    corners
      .map((_, i) => {
        const { control, end } = side(i);
        return `Q${pt(control)} ${pt(end)}`;
      })
      .join(" ") +
    " Z";

  return {
    transform: `translate(${f(width / 2)} ${f(height / 2)}) scale(${scale.toFixed(5)})`,
    blades,
    rim,
    detail: clamp(aperture * 10),
    framing,
  };
}

/** Scroll positions of the end of the film, in screens. */
export interface ShutterTiming {
  /** The film reaches the top view. */
  readonly filmEnd: number;
  /** The pinned scene ends. */
  readonly sceneEnd: number;
}

/** State of the end of the film for a given scroll position. */
export interface ShutterState {
  /** Focus of the giant word behind the kit, 0 to 1. */
  readonly word: number;
  /** Opening of the iris: 1 open, 0 closed to black. */
  readonly open: number;
}

/**
 * End of the film, driven by the scroll and never blocking: the giant word comes into
 * focus on the top view, a reading zone where nothing moves, then the iris closes on
 * the kit and reaches black just before the scene unpins.
 */
export function shutterState(scroll: number, { filmEnd, sceneEnd }: ShutterTiming): ShutterState {
  const word = smootherstep(range(scroll, filmEnd - 0.15, filmEnd + 0.3));
  const closing = smootherstep(range(scroll, filmEnd + 0.55, sceneEnd - 0.05));
  return { word: word * (1 - closing), open: 1 - closing };
}

/** Duration of the reopening of the iris, in milliseconds. */
export const REOPEN_MS = 1700;

/**
 * Opening of the iris `elapsed` milliseconds after its reopening was launched (each phase
 * of `irisShapes` is eased on its own).
 */
export function reopening(elapsed: number): number {
  return clamp(elapsed / REOPEN_MS);
}

/**
 * Draws the lens and its iris in their SVG (see `Iris`) at the size the SVG is shown,
 * and hides them once fully open.
 */
export function drawIris(svg: SVGSVGElement, open: number): void {
  if (open >= 0.999) {
    svg.style.display = "none";
    return;
  }
  svg.style.display = "block";
  const width = svg.clientWidth || innerWidth;
  const height = svg.clientHeight || innerHeight;
  const shapes = irisShapes(open, width, height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.querySelector("[data-lens]")?.setAttribute("transform", shapes.transform);
  shapes.blades.forEach((blade, i) => {
    const node = svg.querySelector(`[data-blade="${i}"]`);
    node?.setAttribute("d", blade.path);
    node?.setAttribute("fill", blade.fill);
    svg.querySelectorAll(`[data-edge="${i}"]`).forEach((edge) => edge.setAttribute("d", blade.edge));
  });
  svg.querySelectorAll("[data-rim]").forEach((rim) => rim.setAttribute("d", shapes.rim));
  svg.style.setProperty("--iris-detail", shapes.detail.toFixed(3));
  svg.style.setProperty("--lens-framing", shapes.framing.toFixed(3));
}
