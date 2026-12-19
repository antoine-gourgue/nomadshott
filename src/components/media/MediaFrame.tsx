import Image from "next/image";
import type { Photo } from "@/lib/content/media";

/** Props of {@link MediaFrame}. */
export interface MediaFrameProps {
  readonly photo: Photo;
  /** `sizes` of the responsive image. */
  readonly sizes: string;
  readonly preload?: boolean;
  /** Extra classes of the image (filters, position). */
  readonly imageClassName?: string;
}

/**
 * One of the client's photos filling its positioned parent; nothing while the file is
 * missing. Never a generated image.
 */
export function MediaFrame({ photo, sizes, preload = false, imageClassName = "" }: MediaFrameProps) {
  if (photo.src === null) return null;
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
