import { VideoPlayer } from "@/components/media/VideoPlayer";
import type { VideoSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

/** Props of {@link VideoFeature}. */
export interface VideoFeatureProps {
  readonly section: VideoSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * A video in a full-width 16:9 frame (the showreel, a clip, a film): played only on
 * click, with sound and controls, never autoplayed.
 */
export function VideoFeature({ section, number }: VideoFeatureProps) {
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
        <VideoPlayer video={section.video} title={section.texts.title} />
      </div>
    </section>
  );
}
