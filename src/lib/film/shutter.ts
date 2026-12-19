import { clamp, range, smootherstep } from "./math";

/** Number of blades of the iris. */
export const BLADES = 7;

/** Angle the blades turn by between fully open and closed, in radians. */
const TURN = 0.7;

/** Outward bulge of each side of the aperture, as a share of its length (rounds the aperture). */
const BULGE = 0.05;

/** Direction the light comes from, in radians (top left). */
const LIGHT = -2.3;

/** Width of the shadow a blade casts on the one under it, as a share of the screen diagonal. */
const SHADOW = 0.03;

interface Point {
  readonly x: number;
  readonly y: number;
}

/** A gradient axis, in the coordinates of the frame. */
export interface GradientAxis {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

/** One blade of the iris, drawn as a sheet of dark metal. */
export interface IrisBlade {
  /** Outline of the visible part of the blade. */
  readonly path: string;
  /** Axis of its metal gradient, from the aperture outwards. */
  readonly metal: GradientAxis;
  /** Sheen of the blade facing the light, 0 to 1. */
  readonly light: number;
  /** Band of shadow cast by the next blade along their shared edge. */
  readonly shadow: string;
  readonly shadowAxis: GradientAxis;
  /** The shared edge, drawn as a thin highlight. */
  readonly edge: string;
}

/** Shapes of the iris for one opening. */
export interface IrisShapes {
  readonly blades: readonly IrisBlade[];
  /** Outline of the aperture, drawn as a bright metal rim. */
  readonly rim: string;
  /** The frame minus the aperture (even-odd), clipping the shadows and edges to the blades. */
  readonly clip: string;
  /** Opacity of the rim and the edges, which fade out as the iris reaches black. */
  readonly detail: number;
}

const f = (value: number): string => value.toFixed(1);
const pt = (p: Point): string => `${f(p.x)},${f(p.y)}`;

/**
 * Iris over a `width` × `height` frame, as a camera diaphragm: seven curved blades of
 * dark metal that turn as they close, each one shaded by its angle to the light and by
 * the shadow of the next one, around a rounded aperture with a bright rim. `open` goes
 * from 0 (closed) to 1 (aperture beyond the corners of the frame).
 */
export function irisShapes(open: number, width: number, height: number): IrisShapes {
  const amount = clamp(open);
  const center = { x: width / 2, y: height / 2 };
  const half = Math.hypot(center.x, center.y);
  const outer = half * 1.08;
  const radius = Math.max(0.5, (amount * half) / Math.cos(Math.PI / BLADES)) * 1.04;
  const rotation = (1 - amount) * TURN;
  const corners = Array.from({ length: BLADES }, (_, i): Point => {
    const angle = (i / BLADES) * Math.PI * 2 + rotation;
    return { x: center.x + radius * Math.cos(angle), y: center.y + radius * Math.sin(angle) };
  });
  const at = (i: number): Point => corners[(i + BLADES) % BLADES] ?? center;

  const side = (i: number): { control: Point; end: Point } => {
    const start = at(i);
    const end = at(i + 1);
    const mid = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
    const out = Math.hypot(mid.x - center.x, mid.y - center.y) || 1;
    const bulge = Math.hypot(end.x - start.x, end.y - start.y) * BULGE;
    return {
      control: { x: mid.x + ((mid.x - center.x) / out) * bulge * 2, y: mid.y + ((mid.y - center.y) / out) * bulge * 2 },
      end,
    };
  };

  const rayEnd = (i: number): Point => {
    const from = at(i);
    const to = at(i + 1);
    const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    const dx = (to.x - from.x) / length;
    const dy = (to.y - from.y) / length;
    const ox = to.x - center.x;
    const oy = to.y - center.y;
    const b = ox * dx + oy * dy;
    const t = -b + Math.sqrt(Math.max(0, b * b - (ox * ox + oy * oy - outer * outer)));
    return { x: to.x + dx * t, y: to.y + dy * t };
  };

  const arc = (from: Point, to: Point): string => {
    const a1 = Math.atan2(from.y - center.y, from.x - center.x);
    let a2 = Math.atan2(to.y - center.y, to.x - center.x);
    while (a2 - a1 > Math.PI) a2 -= Math.PI * 2;
    while (a2 - a1 < -Math.PI) a2 += Math.PI * 2;
    return Array.from({ length: 8 }, (_, k) => {
      const a = a1 + ((a2 - a1) * (k + 1)) / 8;
      return `L${f(center.x + outer * Math.cos(a))},${f(center.y + outer * Math.sin(a))}`;
    }).join(" ");
  };

  const band = half * 2 * SHADOW;
  const blades = corners.map((start, i): IrisBlade => {
    const { control, end } = side(i);
    const far = rayEnd(i);
    const back = rayEnd(i - 1);
    const mid = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
    const facing = Math.atan2(mid.y - center.y, mid.x - center.x);
    const nx = Math.cos(facing);
    const ny = Math.sin(facing);
    const dx = far.x - end.x;
    const dy = far.y - end.y;
    const length = Math.hypot(dx, dy) || 1;
    const px = -dy / length;
    const py = dx / length;
    const into = px * nx + py * ny >= 0 ? 1 : -1;
    const sx = px * into * band;
    const sy = py * into * band;
    return {
      path: `M${pt(start)} Q${pt(control)} ${pt(end)} L${pt(far)} ${arc(far, back)} Z`,
      metal: { x1: mid.x, y1: mid.y, x2: center.x + nx * outer, y2: center.y + ny * outer },
      light: 0.5 + 0.5 * Math.cos(facing - LIGHT),
      shadow: `M${pt(end)} L${pt(far)} L${f(far.x + sx)},${f(far.y + sy)} L${f(end.x + sx)},${f(end.y + sy)} Z`,
      shadowAxis: { x1: end.x, y1: end.y, x2: end.x + sx, y2: end.y + sy },
      edge: `M${pt(end)} L${pt(far)}`,
    };
  });

  const rim =
    `M${pt(at(0))} ` +
    corners.map((_, i) => {
      const { control, end } = side(i);
      return `Q${pt(control)} ${pt(end)}`;
    }).join(" ") +
    " Z";

  const clip = `M-50,-50 H${f(width + 50)} V${f(height + 50)} H-50 Z ${rim}`;
  return { blades, rim, clip, detail: clamp(amount * 10) };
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
export const REOPEN_MS = 1100;

/** Opening of the iris `elapsed` milliseconds after its reopening was launched. */
export function reopening(elapsed: number): number {
  return smootherstep(clamp(elapsed / REOPEN_MS));
}

/** Colour of a blade's sheen for its angle to the light. */
function sheen(light: number): string {
  const level = Math.round(22 + light * 30);
  return `rgb(${level} ${level + 1} ${level + 4})`;
}

const setAxis = (node: Element | null, axis: GradientAxis): void => {
  if (!node) return;
  node.setAttribute("x1", f(axis.x1));
  node.setAttribute("y1", f(axis.y1));
  node.setAttribute("x2", f(axis.x2));
  node.setAttribute("y2", f(axis.y2));
};

/**
 * Draws the iris in its SVG (see `Iris`) at the size the SVG is shown, and hides it once
 * fully open.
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
  shapes.blades.forEach((blade, i) => {
    svg.querySelector(`[data-blade="${i}"]`)?.setAttribute("d", blade.path);
    setAxis(svg.querySelector(`[data-metal="${i}"]`), blade.metal);
    svg.querySelector(`[data-sheen="${i}"]`)?.setAttribute("stop-color", sheen(blade.light));
    svg.querySelector(`[data-shadow="${i}"]`)?.setAttribute("d", blade.shadow);
    setAxis(svg.querySelector(`[data-shade="${i}"]`), blade.shadowAxis);
    svg.querySelector(`[data-edge="${i}"]`)?.setAttribute("d", blade.edge);
  });
  svg.querySelector("[data-clip]")?.setAttribute("d", shapes.clip);
  svg.querySelectorAll("[data-rim]").forEach((rim) => rim.setAttribute("d", shapes.rim));
  svg.style.setProperty("--iris-detail", shapes.detail.toFixed(3));
}
