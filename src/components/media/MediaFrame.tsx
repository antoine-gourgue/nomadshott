import Image from "next/image";
import type { Photo } from "@/lib/content/media";

/** Props of {@link MediaFrame}. */
export interface MediaFrameProps {
  readonly photo: Photo;
  /** `sizes` of the responsive image. */
  readonly sizes: string;
  /** Number shown in the frame while the photo is missing (« Photo 03 à fournir »). */
  readonly label?: string;
  readonly preload?: boolean;
  /** Extra classes of the image (filters, position). */
  readonly imageClassName?: string;
}

/**
 * One of the client's photos filling its positioned parent, or, while the original is
 * missing, a frame that says so and what it should show. Never a generated image.
 */
export function MediaFrame({ photo, sizes, label, preload = false, imageClassName = "" }: MediaFrameProps) {
  if (photo.src === null) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-line bg-[#0b0b0c] p-6 text-center">
        <p className="m-0 text-[11px] font-bold uppercase tracking-[0.14em] text-fg-muted">
          {label ? `${label} à fournir` : "Photo à fournir"}
        </p>
        <p className="m-0 max-w-[36ch] text-[14px] leading-snug text-fg-muted">{photo.brief}</p>
      </div>
    );
  }
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      preload={preload}
      className={`object-cover ${imageClassName}`}
      style={photo.focus ? { objectPosition: photo.focus } : undefined}
    />
  );
}
