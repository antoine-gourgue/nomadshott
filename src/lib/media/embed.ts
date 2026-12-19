/** Platform a video is hosted on. */
export type VideoHost = "youtube" | "vimeo";

/** Player of a hosted video, ready for an iframe. */
export interface VideoEmbed {
  readonly host: VideoHost;
  readonly id: string;
  /** Address of the player, set to start as soon as it loads (it only loads on click). */
  readonly src: string;
}

const YOUTUBE_ID = /^[\w-]{11}$/;
const VIMEO_ID = /^\d+$/;

/** YouTube video id of a watch, short, embed or Shorts link. */
function youtubeId(url: URL): string | null {
  const host = url.hostname.replace(/^(www|m)\./, "");
  let id: string | null = null;
  if (host === "youtu.be") id = url.pathname.slice(1).split("/")[0] ?? null;
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const [kind, value] = url.pathname.split("/").filter(Boolean);
    id =
      kind === "watch" || url.pathname === "/watch"
        ? url.searchParams.get("v")
        : kind === "embed" || kind === "shorts" || kind === "live"
          ? (value ?? null)
          : null;
  }
  return id && YOUTUBE_ID.test(id) ? id : null;
}

/** Vimeo video id, and the privacy hash of an unlisted video, of a page or player link. */
function vimeoId(url: URL): { id: string; hash: string | null } | null {
  const host = url.hostname.replace(/^www\./, "");
  if (host !== "vimeo.com" && host !== "player.vimeo.com") return null;
  const parts = url.pathname.split("/").filter(Boolean);
  const index = parts.findIndex((part) => VIMEO_ID.test(part));
  const id = index >= 0 ? parts[index] : undefined;
  if (!id) return null;
  const next = parts[index + 1];
  const hash = url.searchParams.get("h") ?? (next && /^[\da-f]+$/i.test(next) ? next : null);
  return { id, hash };
}

/**
 * Player of a Vimeo or YouTube link (watch page, short link, Shorts, unlisted Vimeo),
 * or null when the link is neither. YouTube plays from its no-cookie domain.
 */
export function videoEmbed(link: string): VideoEmbed | null {
  let url: URL;
  try {
    url = new URL(link.trim());
  } catch {
    return null;
  }
  const youtube = youtubeId(url);
  if (youtube) {
    return {
      host: "youtube",
      id: youtube,
      src: `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&modestbranding=1&playsinline=1`,
    };
  }
  const vimeo = vimeoId(url);
  if (vimeo) {
    const hash = vimeo.hash ? `&h=${vimeo.hash}` : "";
    return {
      host: "vimeo",
      id: vimeo.id,
      src: `https://player.vimeo.com/video/${vimeo.id}?autoplay=1&dnt=1${hash}`,
    };
  }
  return null;
}
