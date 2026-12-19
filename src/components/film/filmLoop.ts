import { FILM_CHAPTERS } from "@/lib/content/chapters";
import { FILM_SOURCES, filmData } from "@/lib/film/data";
import { catchUp, clamp, range, smootherstep } from "@/lib/film/math";
import { FilmReveal } from "@/lib/film/reveal";
import { drawIris, shutterState } from "@/lib/film/shutter";
import { createTimeline } from "@/lib/film/timeline";

/** Screens of scroll that drive the film, from the end of the reveal to the top view. */
export const FILM_LENGTH = 6;

/**
 * Screens of scroll of the pinned scene: the film, then the giant word on the top view
 * and the iris that closes to black.
 */
export const SCENE_LENGTH = FILM_LENGTH + 1.2;

/** Downward offset of the kit while the opening wordmark is shown, as a share of the viewport height. */
const OPENING_SHIFT = 0.07;

/** DOM nodes driven by the film loop. */
export interface FilmElements {
  readonly section: HTMLElement;
  readonly stage: HTMLElement;
  readonly video: HTMLVideoElement;
  readonly stills: readonly HTMLImageElement[];
  readonly shade: HTMLElement;
  readonly intro: HTMLElement;
  readonly menu: HTMLElement;
  readonly menuLinks: readonly HTMLAnchorElement[];
  readonly caption: HTMLElement;
  readonly captionNumber: HTMLElement;
  readonly captionGear: HTMLElement;
  readonly captionLine: HTMLElement;
  readonly hint: HTMLElement;
  readonly endWord: HTMLElement;
  readonly iris: SVGSVGElement;
  /** False when no « Sur la route » follows the film: the lens then never closes. */
  readonly closesOnLens: boolean;
}

/** Snapshot of the loop exposed on `window.__film` in development, for the browser checks. */
export interface FilmDebugState {
  scroll: number;
  position: number;
  current: number;
  videoTime: number;
  reveal: string;
  ready: boolean;
}

declare global {
  interface Window {
    __film?: FilmDebugState;
  }
}

/**
 * Starts the frame loop of the pinned film scene: scroll → film time with a smoothed
 * catch-up, automatic reveal of the first shot, keyframe stills when the film is not
 * available or motion is reduced, chapter menu, captions and intro. Writes styles
 * directly (no React state per frame). Returns a cleanup function.
 */
export function startFilmLoop(elements: FilmElements): () => void {
  const { section, stage, video, stills, shade, intro, menu, menuLinks, caption, hint } = elements;
  const { endWord, iris, closesOnLens } = elements;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const portrait = matchMedia("(max-aspect-ratio: 1/1)");
  const timeline = createTimeline(filmData, FILM_LENGTH);
  const last = timeline.lastKeyframe;
  const reveal = new FilmReveal(timeline.revealEnd, !reduced, performance.now());
  const abort = new AbortController();
  const { signal } = abort;

  let ready = false;
  let seeking = false;
  let unavailable = reduced;
  let current = 0;
  let objectUrl: string | null = null;
  let stillsHidden = false;
  let lastStill = -1;
  let activeChapter = -2;
  let captionChapter = -2;
  let captionOn = false;
  let lastOpen = -1;
  let lastWord = -1;
  let previousNow = performance.now();
  let frameId = 0;

  if (!reduced) {
    video.addEventListener("seeked", () => (seeking = false), { signal });
    video.addEventListener(
      "error",
      () => {
        if (!ready) unavailable = true;
      },
      { signal },
    );
    fetch(portrait.matches ? FILM_SOURCES.mobile : FILM_SOURCES.desktop, {
      signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error(`Film unavailable (${response.status}).`);
        return response.blob();
      })
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob);
        video.addEventListener(
          "loadeddata",
          () => {
            ready = true;
            video.style.opacity = "1";
          },
          { once: true, signal },
        );
        video.src = objectUrl;
      })
      .catch(() => {
        if (!signal.aborted) unavailable = true;
      });
  }

  const showShutter = (scroll: number): void => {
    const state = shutterState(scroll, {
      filmEnd: FILM_LENGTH,
      sceneEnd: SCENE_LENGTH,
    });
    if (Math.abs(state.word - lastWord) > 1e-4) {
      lastWord = state.word;
      endWord.style.opacity = state.word.toFixed(3);
      endWord.style.filter = reduced || state.word >= 0.999 ? "none" : `blur(${((1 - state.word) * 14).toFixed(2)}px)`;
    }
    const open = reduced || !closesOnLens ? 1 : state.open;
    if (Math.abs(open - lastOpen) < 1e-4) return;
    lastOpen = open;
    drawIris(iris, open);
  };

  const scrollRange = (): number => Math.max(1, section.offsetHeight - innerHeight);
  const yAt = (scroll: number): number => section.offsetTop + (scroll / SCENE_LENGTH) * scrollRange();

  const showStills = (position: number): void => {
    if (Math.abs(position - lastStill) < 1e-4) return;
    lastStill = position;
    const index = Math.min(last - 1, Math.floor(position));
    const fraction = position - index;
    const incoming = index === 0 ? smootherstep(range(fraction, 0.05, 1)) : smootherstep(range(fraction, 0.5, 1));
    stills.forEach((still, k) => {
      let opacity = k === index ? 1 : k === index + 1 ? incoming : 0;
      if (position >= last) opacity = k === last ? 1 : 0;
      still.style.opacity = opacity.toFixed(3);
    });
  };

  const setChapter = (index: number): void => {
    if (index === activeChapter) return;
    activeChapter = index;
    menuLinks.forEach((link, k) => {
      link.dataset.active = String(k === index);
      if (k === index) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  };

  const setCaption = (index: number, on: boolean): void => {
    if (index === captionChapter && on === captionOn) return;
    const chapter = FILM_CHAPTERS[index];
    if (on && chapter) {
      elements.captionNumber.textContent = `${chapter.number} — ${chapter.title}`;
      elements.captionGear.textContent = chapter.gear;
      elements.captionLine.textContent = chapter.line;
    }
    captionChapter = index;
    captionOn = on && chapter !== undefined;
    caption.dataset.on = String(captionOn);
  };

  menuLinks.forEach((link, k) => {
    link.addEventListener(
      "click",
      (event) => {
        const chapter = FILM_CHAPTERS[k];
        if (!chapter) return;
        event.preventDefault();
        const target = videoModeActive()
          ? timeline.scrollAtKeyframe(chapter.keyframe + 0.2)
          : ((chapter.keyframe - 1) / (last - 1)) * FILM_LENGTH;
        scrollTo({ top: yAt(target), behavior: reduced ? "auto" : "smooth" });
      },
      { signal },
    );
  });

  function videoModeActive(): boolean {
    return !reduced && !unavailable;
  }

  const frame = (now: number): void => {
    const dt = Math.min(64, now - previousNow) / 1000;
    previousNow = now;
    const scroll = clamp((scrollY - section.offsetTop) / scrollRange()) * SCENE_LENGTH;
    const filmScroll = Math.min(scroll, FILM_LENGTH);
    const videoMode = videoModeActive();

    const revealTime = reveal.step({
      now,
      dt,
      scroll,
      target: videoMode ? timeline.timeAt(filmScroll) : timeline.revealEnd,
      ready: videoMode ? ready : true,
      unavailable,
    });
    let position = Math.min(timeline.keyframeAtScroll(filmScroll), revealTime / timeline.revealEnd);

    if (videoMode) {
      const target = Math.min(timeline.timeAt(filmScroll), revealTime);
      if (reveal.skipped) {
        reveal.skipped = false;
        current = target;
      }
      current += (target - current) * catchUp(dt);
      if (Math.abs(target - current) < 0.0005) current = target;
      if (ready) {
        const end = video.duration - 0.001;
        const aim = target >= timeline.end && timeline.end - current < 0.02 ? end : Math.min(end, current);
        if (!seeking && Math.abs(video.currentTime - aim) > 0.008) {
          seeking = true;
          video.currentTime = aim;
        }
        if (!stillsHidden) {
          stillsHidden = true;
          stills.forEach((still) => {
            still.style.opacity = "0";
            still.style.visibility = "hidden";
          });
        }
      }
      position = timeline.keyframeAtTime(current);
    } else {
      if (stillsHidden) {
        stillsHidden = false;
        lastStill = -1;
        video.style.opacity = "0";
        stills.forEach((still) => (still.style.visibility = "visible"));
      }
      showStills(position);
    }

    const zoom = portrait.matches ? 1 - 0.4 * smootherstep(range(position, last - 0.85, last)) : 1;
    stage.style.setProperty("--zoom", zoom.toFixed(4));
    const shift = OPENING_SHIFT * innerHeight * (1 - smootherstep(range(position, 1, 1.8)));
    stage.style.setProperty("--shift", `${shift.toFixed(1)}px`);

    const inFilm = scroll < FILM_LENGTH - 0.05;
    menu.dataset.visible = String(inFilm);
    shade.dataset.on = String(inFilm && position > 1.4);
    setChapter(position >= 1.5 ? clamp(Math.round(position) - 2, 0, FILM_CHAPTERS.length - 1) : -1);

    const chapterIndex = videoMode ? Math.round(position) - 2 : Math.floor(position + 0.15) - 2;
    const captionVisible =
      inFilm &&
      chapterIndex >= 0 &&
      chapterIndex < FILM_CHAPTERS.length &&
      (videoMode
        ? position >= chapterIndex + 1.5 && position <= chapterIndex + 2.32
        : position >= chapterIndex + 1.85 && position <= chapterIndex + 2.6);
    setCaption(clamp(chapterIndex, 0, FILM_CHAPTERS.length - 1), captionVisible);

    showShutter(scroll);

    intro.style.opacity = (1 - smootherstep(range(scroll, 0.1, 0.55))).toFixed(3);
    intro.style.translate = `0 ${(-24 * range(scroll, 0, 0.55)).toFixed(1)}px`;
    hint.dataset.hidden = String(scroll > 0.04);

    if (process.env.NODE_ENV !== "production") {
      window.__film = {
        scroll,
        position,
        current,
        videoTime: ready ? video.currentTime : -1,
        reveal: reveal.phase,
        ready,
      };
    }
    frameId = requestAnimationFrame(frame);
  };

  frameId = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(frameId);
    abort.abort();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  };
}
