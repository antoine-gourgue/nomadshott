"use client";

import { useEffect } from "react";
import { startSmoothScroll } from "@/lib/dom/smoothScroll";

/**
 * Turns the smoothed, slower scroll on for the site, unless the visitor asked for
 * reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    return startSmoothScroll();
  }, []);
  return null;
}
