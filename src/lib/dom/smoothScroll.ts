import Lenis from "lenis";
import type { VirtualScrollData } from "lenis";

/**
 * Feel of the smoothed scroll: each wheel step moves the page 70 % of the browser's
 * distance, eased towards it a little every frame.
 */
const SMOOTH = { lerp: 0.085, wheelMultiplier: 0.7, touchMultiplier: 1 } as const;

/**
 * Furthest the target may run ahead of the page, in screens. The page moves by `lerp` of
 * that gap each frame, so its speed tops out near 0.35 × 0.085 × 60 ≈ 1.8 screens a
 * second, however hard the wheel or the trackpad is flicked.
 */
const MAX_LEAD = 0.35;

let current: Lenis | null = null;

/**
 * Trims a wheel step so the target never runs more than `MAX_LEAD` screens ahead of the
 * page. Lenis reads the step after this hook, so the trimmed value is the one it uses.
 */
function capSpeed(lenis: Lenis, data: VirtualScrollData): boolean {
  if (data.event.type !== "wheel") return true;
  const max = innerHeight * MAX_LEAD;
  const lead = lenis.targetScroll - lenis.animatedScroll;
  data.deltaY = Math.min(max, Math.max(-max, lead + data.deltaY)) - lead;
  return true;
}

/**
 * Smooths the wheel scroll of the page and caps its speed, with the anchors eased too.
 * The page still scrolls natively: everything reading `scrollY` keeps working. Returns
 * the stop.
 */
export function startSmoothScroll(): () => void {
  const lenis: Lenis = new Lenis({
    ...SMOOTH,
    smoothWheel: true,
    anchors: true,
    autoRaf: true,
    virtualScroll: (data) => capSpeed(lenis, data),
  });
  current = lenis;
  return () => {
    lenis.destroy();
    if (current === lenis) current = null;
  };
}

/** The smoothed scroll of the page, or null where it is off (reduced motion, studio). */
export function smoothScroll(): Lenis | null {
  return current;
}
