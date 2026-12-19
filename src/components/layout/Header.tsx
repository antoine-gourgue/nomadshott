"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  HEADER_AT_TOP,
  HEADER_START,
  headerStep,
} from "@/lib/layout/headerScroll";
import type { HeaderState } from "@/lib/layout/headerScroll";
import styles from "./Header.module.css";

/** Scroll position after which the header can hide: the end of the film, or near the top. */
function hideStart(): number {
  const film = document.getElementById("film");
  if (!film) return HEADER_START;
  return film.offsetTop + film.offsetHeight - innerHeight + HEADER_START;
}

/**
 * Fixed site header: the name and the contact button. Fades in after the opening
 * wordmark, stays clear over the film, then hides while scrolling down and comes back
 * on a black background as soon as the visitor scrolls up or tabs into it.
 */
export function Header() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    let state: HeaderState = HEADER_AT_TOP;
    let last = scrollY;
    let start = hideStart();
    const update = (): void => {
      state = headerStep(state, scrollY, last, start);
      last = scrollY;
      header.toggleAttribute(
        "data-hidden",
        state.hidden && !header.contains(document.activeElement),
      );
      header.toggleAttribute("data-solid", state.solid);
    };
    const resize = (): void => {
      start = hideStart();
      update();
    };
    const reveal = (): void => header.removeAttribute("data-hidden");
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", resize);
    header.addEventListener("focusin", reveal);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", resize);
      header.removeEventListener("focusin", reveal);
    };
  }, []);

  return (
    <header ref={headerRef} className={styles.header}>
      <Link href="/" className={styles.logo}>
        NOMADSHOTT
      </Link>
      <Link href="/contact" className={styles.contact}>
        Me contacter
      </Link>
    </header>
  );
}
