import { clamp, range, smootherstep } from "./math";

/** Number of blades of the iris. */
const BLADES = 7;

/** Angle the blades turn by between fully open and closed, in radians. */
const TURN = 0.6;

/** SVG paths of the iris for one opening. */
export interface IrisPaths {
  /** The black plate with the hole (even-odd fill). */
  readonly plate: string;
  /** The blade edges, stroked. */
  readonly blades: string;
}

/**
 * Iris over a `width` × `height` frame: a black plate pierced by a heptagon whose
 * radius follows `open` (0 closed without any hole, 1 hole beyond the corners), with one
 * edge line per blade. The blades turn as the iris closes.
 */
export function irisPaths(open: number, width: number, height: number): IrisPaths {
  const cx = width / 2;
  const cy = height / 2;
  const reach = Math.hypot(cx, cy) / Math.cos(Math.PI / BLADES);
  const radius = clamp(open) * reach * 1.02;
  const rotation = (1 - clamp(open)) * TURN;
  const corners = Array.from({ length: BLADES }, (_, i) => {
    const angle = (i / BLADES) * Math.PI * 2 + rotation;
    return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle), angle };
  });
  const hole =
    radius < 1 ? "" : `${corners.map((c, i) => `${i ? "L" : "M"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ")} Z`;
  const margin = 50;
  const plate = `M${-margin},${-margin} H${width + margin} V${height + margin} H${-margin} Z ${hole}`;
  const length = reach * 2;
  const blades = corners
    .map((c) => {
      const ex = c.x + Math.cos(c.angle + Math.PI / 2 + 0.35) * length;
      const ey = c.y + Math.sin(c.angle + Math.PI / 2 + 0.35) * length;
      return `M${c.x.toFixed(1)},${c.y.toFixed(1)} L${ex.toFixed(1)},${ey.toFixed(1)}`;
    })
    .join(" ");
  return { plate, blades };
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

/**
 * Draws the iris in its SVG (see `Iris`) at the size the SVG is shown, and hides it once
 * fully open. The blade edges fade out as the iris reaches black.
 */
export function drawIris(svg: SVGSVGElement, open: number): void {
  if (open >= 0.999) {
    svg.style.display = "none";
    return;
  }
  const plate = svg.querySelector<SVGPathElement>("[data-part=plate]");
  const blades = svg.querySelector<SVGPathElement>("[data-part=blades]");
  if (!plate || !blades) return;
  svg.style.display = "block";
  const width = svg.clientWidth || innerWidth;
  const height = svg.clientHeight || innerHeight;
  const paths = irisPaths(open, width, height);
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  plate.setAttribute("d", paths.plate);
  blades.setAttribute("d", paths.blades);
  blades.style.opacity = clamp(open * 8).toFixed(3);
}
