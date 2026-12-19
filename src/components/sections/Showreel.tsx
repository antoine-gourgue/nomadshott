"use client";

import { useRef, useState } from "react";
import { SHOWREEL } from "@/lib/content/showreel";
import { SectionHeading } from "./SectionHeading";

/**
 * Showreel in a full-width 16:9 frame. Plays only on click, with sound and controls;
 * never autoplays. Shows a « to provide » frame until the file exists.
 */
export function Showreel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { src, poster, brief } = SHOWREEL;

  const play = (): void => {
    const video = videoRef.current;
    if (!video) return;
    setPlaying(true);
    video.controls = true;
    void video.play();
  };

  return (
    <section id="showreel" aria-labelledby="showreel-title" className="px-(--gutter) py-[clamp(96px,14vh,160px)]">
      <SectionHeading
        section="showreel"
        label="Showreel"
        title="Showreel"
        titleId="showreel-title"
        line="Tournages récents, en une bande. Lecture au clic, avec le son."
      />

      <div className="relative mt-12 aspect-video w-full overflow-hidden bg-black">
        {src === null ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-line bg-[#0b0b0c] p-6 text-center">
            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.14em] text-fg-muted">Showreel à fournir</p>
            <p className="m-0 max-w-[40ch] text-[14px] leading-snug text-fg-muted">{brief}</p>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover"
              src={src}
              poster={poster ?? undefined}
              preload="none"
              playsInline
              onEnded={() => setPlaying(false)}
            />
            {!playing && (
              <button
                type="button"
                onClick={play}
                className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/20 transition-colors duration-300 hover:bg-black/0"
              >
                <span className="flex h-[52px] items-center bg-fg px-7 text-[13px] font-bold uppercase tracking-[0.08em] text-black">
                  Lire avec le son
                </span>
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
