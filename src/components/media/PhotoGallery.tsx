import type { Photo } from "@/lib/content/media";
import { MediaFrame } from "./MediaFrame";

/** Props of {@link PhotoGallery}. */
export interface PhotoGalleryProps {
  readonly photos: readonly Photo[];
  /** Prefix of the keys, unique on the page. */
  readonly id: string;
}

/**
 * Photos at their own ratio, two columns: landscape photos take the full width, portrait
 * ones share a row.
 */
export function PhotoGallery({ photos, id }: PhotoGalleryProps) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
      {photos.map((photo, i) => (
        <li
          key={`${id}-${i}`}
          className={`relative overflow-hidden ${photo.width >= photo.height ? "md:col-span-2" : ""}`}
          style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
        >
          <MediaFrame
            photo={photo}
            sizes={photo.width >= photo.height ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
            label={`Image ${String(i + 1).padStart(2, "0")}`}
          />
        </li>
      ))}
    </ul>
  );
}
