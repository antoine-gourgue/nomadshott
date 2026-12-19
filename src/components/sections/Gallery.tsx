import { PhotoGallery } from "@/components/media/PhotoGallery";
import type { GallerySection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

/** Props of {@link Gallery}. */
export interface GalleryProps {
  readonly section: GallerySection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * A free series of photos, each at its own ratio.
 */
export function Gallery({ section, number }: GalleryProps) {
  return (
    <section
      id={section.anchor}
      aria-labelledby={`${section.key}-title`}
      className="px-(--gutter) py-[clamp(96px,14vh,160px)]"
    >
      <SectionHeading
        number={number}
        label={section.texts.label}
        title={section.texts.title}
        titleId={`${section.key}-title`}
        line={section.texts.line}
      />
      <div className="mt-12">
        <PhotoGallery photos={section.photos} id={section.key} />
      </div>
    </section>
  );
}
