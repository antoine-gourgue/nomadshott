"use client";

import { useState } from "react";
import type { Video } from "@/lib/content/media";
import { videoEmbed } from "@/lib/media/embed";
import { MediaFrame } from "./MediaFrame";

/** Props of {@link VideoPlayer}. */
export interface VideoPlayerProps {
  readonly video: Video;
  /** Name of the video, read by screen readers on the button and the player. */
  readonly title: string;
}

const NOTE = "m-0 text-[11px] font-bold tracking-[0.14em] text-fg-muted uppercase";

/**
 * Vimeo or YouTube video in a 16:9 frame. Nothing is requested from the host until the
 * visitor clicks: before that, the poster (or a plain frame) and a play button; after,
 * the player, with sound and controls. A missing or unknown link shows a frame that
 * says so.
 */
export function VideoPlayer({ video, title }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const embed = video.url ? videoEmbed(video.url) : null;

  if (!embed) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-line bg-[#0b0b0c] p-6 text-center">
          <p className={NOTE}>{video.url ? "Lien vidéo non reconnu" : "Vidéo à fournir"}</p>
          <p className="m-0 max-w-[40ch] text-[14px] leading-snug text-fg-muted">
            {video.url ? "Collez le lien d'une vidéo Vimeo ou YouTube." : video.brief}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      {playing ? (
        <iframe
          src={embed.src}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <>
          {video.poster && <MediaFrame photo={video.poster} sizes="100vw" />}
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Lire la vidéo : ${title}`}
            className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors duration-300 hover:bg-black/5"
          >
            <span className="flex h-[52px] items-center bg-fg px-7 text-[13px] font-bold tracking-[0.08em] text-black uppercase">
              Lire avec le son
            </span>
          </button>
        </>
      )}
    </div>
  );
}
