"use client";

import { useEffect, useRef } from "react";
import { Iris } from "@/components/film/Iris";
import { MediaFrame } from "@/components/media/MediaFrame";
import { lockScroll } from "@/lib/dom/scrollLock";
import type { CSSProperties } from "react";
import type { RoadSection } from "@/lib/content/home";
import { clamp } from "@/lib/film/math";
import { drawIris, reopening } from "@/lib/film/shutter";
import { roadState, roadStateStill } from "@/lib/sections/road";
import { SectionLabel } from "./SectionLabel";

/** Props of {@link Road}. */
export interface RoadProps {
  readonly section: RoadSection;
  /** Two-digit section number. */
  readonly number: string;
  /**
   * True when the section comes right after the film: it then slides under the film's
   * last screen and reopens the lens the film closed. Otherwise it is a plain section.
   */
  readonly afterFilm: boolean;
}

/**
 * « Sur la route »: four full-screen photos telling a shoot in order. Each scene rises
 * from the bottom while the previous one darkens, one big word per scene, the shooting
 * facts under it. Driven by the real scroll position on every frame while in view.
 *
 * Right after the film, the section slides under its last screen, transparent, and pins
 * when the film unpins: the iris the film closed to black then reopens on the first
 * photo, on its own once launched, the page held still meanwhile (a direct cut, with no
 * hold, when motion is reduced).
 */
export function Road({ section, number, afterFilm }: RoadProps) {
  const scenes = section.scenes;
  const count = scenes.length;
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const shadeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<HTMLOListElement>(null);
  const textsRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    const shade = shadeRef.current;
    const title = titleRef.current;
    const bars = barsRef.current;
    const texts = textsRef.current;
    const iris = irisRef.current;
    if (!root || !shade || !title || !bars || !texts || !iris) return undefined;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;
    let last = Number.NaN;
    let active = -2;
    let armed = false;
    let openedAt: number | null = null;
    let irisOpen = 1;
    let unlock: (() => void) | null = null;

    const rawProgress = (): number => (scrollY - root.offsetTop) / Math.max(1, root.offsetHeight - innerHeight);

    const stepIris = (raw: number): void => {
      let open = 1;
      if (!afterFilm) return;
      if (raw < 0) {
        armed = !reduced;
        openedAt = null;
      } else if (armed) {
        if (openedAt === null) {
          openedAt = performance.now();
          unlock = lockScroll(root.offsetTop);
        }
        open = reopening(performance.now() - openedAt);
        if (open >= 1) {
          armed = false;
          unlock?.();
          unlock = null;
        }
      }
      if (open === irisOpen) return;
      irisOpen = open;
      drawIris(iris, open);
    };

    const hide = (): void => {
      sceneRefs.current.forEach((node) => {
        if (node) node.style.display = "none";
      });
      [shade, title, bars, texts].forEach((node) => (node.style.opacity = "0"));
    };

    const update = (): void => {
      const raw = rawProgress();
      stepIris(raw);
      const progress = raw < 0 ? (afterFilm ? -1 : 0) : clamp(raw);
      if (Math.abs(progress - last) < 1e-5) return;
      last = progress;
      if (progress < 0) {
        hide();
        return;
      }
      const state = reduced ? roadStateStill(progress, count) : roadState(progress, count);
      state.scenes.forEach((scene, i) => {
        const node = sceneRefs.current[i];
        const photo = photoRefs.current[i];
        if (!node || !photo) return;
        node.style.display = scene.visible ? "block" : "none";
        node.style.opacity = scene.opacity.toFixed(3);
        node.style.maskImage = scene.mask;
        photo.style.transform = `scale(${scene.scale.toFixed(4)}) translateY(${scene.shift.toFixed(2)}%)`;
        const filters: string[] = [];
        if (scene.blur > 0.01) filters.push(`blur(${scene.blur.toFixed(2)}px)`);
        if (scene.brightness < 0.999) filters.push(`brightness(${scene.brightness.toFixed(3)})`);
        photo.style.filter = filters.length ? filters.join(" ") : "none";
      });
      shade.style.opacity = state.shade.toFixed(3);
      title.style.opacity = state.texts.toFixed(3);
      bars.style.opacity = state.texts.toFixed(3);
      texts.style.opacity = state.exit.toFixed(3);
      state.bars.forEach((fill, i) => {
        const bar = barRefs.current[i];
        if (bar) bar.style.transform = `scaleX(${fill.toFixed(3)})`;
      });
      if (state.active !== active) {
        active = state.active;
        textRefs.current.forEach((text, i) => {
          if (text) text.dataset.state = i === active ? "on" : active >= 0 && i < active ? "past" : "off";
        });
      }
    };

    const loop = (): void => {
      update();
      frameId = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frameId);
        if (entry?.isIntersecting) frameId = requestAnimationFrame(loop);
        else update();
      },
      { rootMargin: "50% 0px" },
    );
    observer.observe(root);
    armed = afterFilm && !reduced && rawProgress() < 0;
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
      unlock?.();
    };
  }, [afterFilm, count]);

  return (
    <section
      ref={sectionRef}
      id={section.anchor}
      aria-labelledby={`${section.key}-title`}
      className={`relative h-[calc(var(--scenes)*130vh)] max-md:h-[calc(var(--scenes)*115vh)] ${afterFilm ? "z-[2] -mt-[100svh]" : ""}`}
      style={{ "--scenes": count } as CSSProperties}
    >
      <div className="pointer-events-none sticky top-0 h-svh overflow-hidden">
        {scenes.map((scene, i) => (
          <div
            key={`${scene.word}-${i}`}
            ref={(node) => {
              sceneRefs.current[i] = node;
            }}
            className="absolute inset-0"
            style={{ display: "none" }}
          >
            <div
              ref={(node) => {
                photoRefs.current[i] = node;
              }}
              className="absolute inset-0"
            >
              <MediaFrame photo={scene.photo} sizes="100vw" label={`Photo ${String(i + 1).padStart(2, "0")}`} />
            </div>
          </div>
        ))}

        <div
          ref={shadeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.5)_0,transparent_20%,transparent_50%,rgb(0_0_0/0.58)_76%,rgb(0_0_0/0.9)_100%)] opacity-0"
        />

        <div
          ref={titleRef}
          className="absolute top-[clamp(84px,12vh,130px)] right-(--gutter) text-right opacity-0 max-md:top-[72px]"
        >
          <div className="flex justify-end">
            <SectionLabel number={number} label={section.texts.label} />
          </div>
          <h2
            id={`${section.key}-title`}
            className="mt-3 mb-0 text-[clamp(17px,1.4vw,21px)] font-medium tracking-[-0.01em]"
          >
            {section.texts.title}
          </h2>
        </div>

        <ol
          ref={barsRef}
          aria-hidden="true"
          className="absolute right-(--gutter) bottom-[clamp(52px,9.6vh,108px)] m-0 flex list-none gap-2 p-0 opacity-0 max-md:top-[132px] max-md:bottom-auto"
        >
          {scenes.map((scene, i) => (
            <li key={`${scene.word}-${i}`} className="relative h-[2px] w-9 overflow-hidden bg-white/25">
              <span
                ref={(node) => {
                  barRefs.current[i] = node;
                }}
                className="absolute inset-0 origin-left scale-x-0 bg-fg"
              />
            </li>
          ))}
        </ol>

        <div
          ref={textsRef}
          className="absolute right-(--gutter) bottom-[clamp(44px,9vh,100px)] left-(--gutter) h-[clamp(200px,28vh,270px)] opacity-0 max-md:bottom-[7vh]"
        >
          {scenes.map((scene, i) => (
            <div
              key={`${scene.word}-${i}`}
              ref={(node) => {
                textRefs.current[i] = node;
              }}
              data-state="off"
              className="group absolute bottom-0 left-0 max-w-[620px]"
            >
              <p className="m-0 text-[12px] font-semibold tabular-nums text-white/70 opacity-0 transition-opacity duration-500 group-data-[state=on]:opacity-100 group-data-[state=on]:delay-[400ms] motion-reduce:transition-none">
                {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </p>
              <p className="m-0 mt-[calc(8px-0.14em)] overflow-hidden py-[0.14em] pb-[0.2em] text-[clamp(48px,7vw,120px)] leading-none font-semibold tracking-[-0.035em]">
                <span className="block translate-y-[150%] opacity-0 transition-[translate,opacity] duration-[900ms,450ms] ease-[cubic-bezier(0.2,0.7,0.1,1)] group-data-[state=on]:translate-y-0 group-data-[state=on]:opacity-100 group-data-[state=on]:delay-[280ms] group-data-[state=past]:translate-y-[-150%] group-data-[state=past]:duration-[600ms,300ms] motion-reduce:transition-none">
                  {scene.word}
                </span>
              </p>
              <p className="m-0 mt-3 translate-y-[10px] text-[clamp(17px,1.3vw,21px)] leading-[1.4] text-white/90 opacity-0 transition-[translate,opacity] duration-[800ms,600ms] group-data-[state=on]:translate-y-0 group-data-[state=on]:opacity-100 group-data-[state=on]:delay-[400ms] motion-reduce:transition-none">
                {scene.line}
              </p>
              <p className="m-0 mt-3 text-[13px] tabular-nums text-white/70 opacity-0 transition-opacity duration-500 group-data-[state=on]:opacity-100 group-data-[state=on]:delay-[500ms] motion-reduce:transition-none">
                {scene.photo.settings
                  ? [
                      scene.photo.settings.place,
                      scene.photo.settings.focal,
                      scene.photo.settings.aperture,
                      scene.photo.settings.shutter,
                    ]
                      .filter(Boolean)
                      .join(" · ")
                  : "Lieu · focale · ouverture · vitesse : lus dans la photo, à fournir"}
              </p>
            </div>
          ))}
        </div>

        <Iris ref={irisRef} className="absolute inset-0 size-full" />
      </div>
    </section>
  );
}
