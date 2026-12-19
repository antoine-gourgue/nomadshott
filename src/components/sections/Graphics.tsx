import { MediaFrame } from "@/components/media/MediaFrame";
import type { GraphicsSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

/** Props of {@link Graphics}. */
export interface GraphicsProps {
  readonly section: GraphicsSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Graphic design showcase, apart from the photo and video projects: logos, posters and
 * identities, each at its own ratio, in three columns.
 */
export function Graphics({ section, number }: GraphicsProps) {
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
      <ul className="m-0 mt-12 list-none columns-1 gap-5 p-0 sm:columns-2 lg:columns-3">
        {section.works.map((work, i) => (
          <li key={`${work.title}-${i}`} className="mb-10 break-inside-avoid">
            <div
              className="relative w-full overflow-hidden"
              style={{
                aspectRatio: `${work.image.width} / ${work.image.height}`,
              }}
            >
              <MediaFrame
                photo={work.image}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                label={`${work.kind} ${String(i + 1).padStart(2, "0")}`}
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-6">
              <p className="m-0 text-[17px] font-semibold tracking-[-0.01em]">{work.client ?? work.title}</p>
              <p className="m-0 text-[12px] font-bold tracking-[0.14em] text-fg-muted uppercase">{work.kind}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
