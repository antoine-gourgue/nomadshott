import { smoothScroll } from "./smoothScroll";

/** Keys that scroll the page. */
const SCROLL_KEYS = new Set([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"]);

/**
 * Holds the page at `y` until the returned function is called: the wheel, touch drags and
 * the scroll keys do nothing, and any other scroll (the scrollbar) is brought back to `y`.
 * With the smoothed scroll on, it takes the gestures from the start, so a trackpad swipe
 * already under way cannot slip through.
 */
export function lockScroll(y: number): () => void {
  const block = (event: Event): void => event.preventDefault();
  const blockKeys = (event: KeyboardEvent): void => {
    if (SCROLL_KEYS.has(event.key)) event.preventDefault();
  };
  const hold = (): void => {
    if (Math.abs(scrollY - y) > 0.5) scrollTo(0, y);
  };
  addEventListener("wheel", block, { passive: false });
  addEventListener("touchmove", block, { passive: false });
  addEventListener("keydown", blockKeys);
  addEventListener("scroll", hold);
  const lenis = smoothScroll();
  if (lenis) {
    lenis.scrollTo(y, { immediate: true, force: true });
    lenis.lock();
  } else {
    scrollTo(0, y);
  }
  return () => {
    lenis?.unlock();
    removeEventListener("wheel", block);
    removeEventListener("touchmove", block);
    removeEventListener("keydown", blockKeys);
    removeEventListener("scroll", hold);
  };
}
