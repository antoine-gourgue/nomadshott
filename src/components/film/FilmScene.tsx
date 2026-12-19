"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { FILM_CHAPTERS } from "@/lib/content/chapters";
import { KEYFRAME_STILLS } from "@/lib/film/data";
import { SCENE_LENGTH, startFilmLoop } from "./filmLoop";
import { Iris } from "./Iris";
import styles from "./FilmScene.module.css";

const WORDMARK = "NOMADSHOTT";

/** Props of {@link FilmScene}. */
export interface FilmSceneProps {
  /** True when « Sur la route » comes next and reopens the lens the film closes. */
  readonly closesOnLens: boolean;
}

const STILL_ALTS = [
  "",
  "Le matériel de nomadshott en studio noir : Lumix GH6, Nikon D7100, iPhone sur stabilisateur et MacBook Pro.",
  "Le Lumix GH6 et son objectif Leica 12-60 en gros plan.",
  "Le Nikon D7100 et son 50 mm en gros plan.",
  "L'iPhone 17 Pro Max orange sur le stabilisateur DJI Osmo Mobile 3.",
  "Le MacBook Pro ouvert, vu de haut.",
  "Tout le matériel vu du dessus.",
] as const;

/**
 * Pinned home page scene: the gear film scrubbed by the scroll, with the opening
 * wordmark, the chapter menu, the captions, and at the end the giant word on the top
 * view and, when « Sur la route » follows, the iris that closes to black.
 */
export function FilmScene({ closesOnLens }: FilmSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stillRefs = useRef<(HTMLImageElement | null)[]>([]);
  const shadeRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const captionRef = useRef<HTMLDivElement>(null);
  const captionNumberRef = useRef<HTMLParagraphElement>(null);
  const captionGearRef = useRef<HTMLParagraphElement>(null);
  const captionLineRef = useRef<HTMLParagraphElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const endWordRef = useRef<HTMLParagraphElement>(null);
  const irisRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    const shade = shadeRef.current;
    const intro = introRef.current;
    const menu = menuRef.current;
    const caption = captionRef.current;
    const captionNumber = captionNumberRef.current;
    const captionGear = captionGearRef.current;
    const captionLine = captionLineRef.current;
    const hint = hintRef.current;
    const endWord = endWordRef.current;
    const iris = irisRef.current;
    const stills = stillRefs.current.filter((still): still is HTMLImageElement => still !== null);
    const menuLinks = linkRefs.current.filter((link): link is HTMLAnchorElement => link !== null);
    if (
      !section ||
      !stage ||
      !video ||
      !shade ||
      !intro ||
      !menu ||
      !caption ||
      !captionNumber ||
      !captionGear ||
      !captionLine ||
      !hint ||
      !endWord ||
      !iris
    ) {
      return undefined;
    }
    return startFilmLoop({
      section,
      stage,
      video,
      stills,
      shade,
      intro,
      menu,
      menuLinks,
      caption,
      captionNumber,
      captionGear,
      captionLine,
      hint,
      endWord,
      iris,
      closesOnLens,
    });
  }, [closesOnLens]);

  return (
    <section
      ref={sectionRef}
      id="film"
      className={styles.film}
      style={{ height: `${(SCENE_LENGTH + 1) * 100}lvh` }}
      aria-label="Le matériel de nomadshott en studio"
    >
      <div className={styles.scene}>
        <div ref={stageRef} className={styles.stage}>
          <div className={styles.frame}>
            {KEYFRAME_STILLS.map((src, index) => (
              <Image
                key={src}
                ref={(node) => {
                  stillRefs.current[index] = node;
                }}
                className={styles.still}
                src={src}
                alt={STILL_ALTS[index] ?? ""}
                fill
                sizes="100vw"
                preload={index === 0}
                loading={index < 2 ? "eager" : "lazy"}
                data-keyframe={index}
              />
            ))}
            <video ref={videoRef} className={styles.video} muted playsInline preload="auto" aria-hidden="true" />
          </div>
        </div>

        <p ref={endWordRef} className={styles.endWord} aria-hidden="true">
          {WORDMARK}
        </p>

        <div ref={shadeRef} className={styles.shade} aria-hidden="true" />

        <div ref={introRef} className={styles.intro}>
          <h1 className={styles.wordmark} aria-label="nomadshott">
            {[...WORDMARK].map((letter, index) => (
              <span key={index} aria-hidden="true" style={{ "--i": index } as CSSProperties}>
                {letter}
              </span>
            ))}
          </h1>
          <p className={styles.tagline}>Photo, vidéo, graphisme.</p>
        </div>

        <nav ref={menuRef} className={styles.menu} aria-label="Chapitres du film">
          {FILM_CHAPTERS.map((chapter, index) => (
            <a
              key={chapter.number}
              ref={(node) => {
                linkRefs.current[index] = node;
              }}
              href="#film"
              className={styles.menuLink}
            >
              <span>{chapter.number}</span>
              {chapter.title}
            </a>
          ))}
        </nav>

        <div ref={captionRef} className={styles.caption} aria-live="polite">
          <p ref={captionNumberRef} className={styles.captionNumber} />
          <p ref={captionGearRef} className={styles.captionGear} />
          <p ref={captionLineRef} className={styles.captionLine} />
        </div>

        <Iris ref={irisRef} className={styles.iris} />

        <div ref={hintRef} className={styles.hint}>
          Faire défiler
        </div>
      </div>
    </section>
  );
}
