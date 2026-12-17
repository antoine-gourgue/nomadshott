"use client";

import { useEffect, useRef } from "react";
import styles from "./ProgressBar.module.css";

/**
 * Thin bar at the top of the viewport showing how far the page has been scrolled.
 */
export function ProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return undefined;
    let frameId = 0;
    const update = (): void => {
      frameId = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const share = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      bar.style.transform = `scaleX(${share.toFixed(4)})`;
    };
    const schedule = (): void => {
      if (!frameId) frameId = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frameId);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return <div ref={barRef} className={styles.bar} aria-hidden="true" />;
}
