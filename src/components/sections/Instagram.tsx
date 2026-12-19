import { MediaFrame } from "@/components/media/MediaFrame";
import type { InstagramSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

/** Props of {@link Instagram}. */
export interface InstagramProps {
  readonly section: InstagramSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Instagram mosaic: square posts served by the site itself (no request to Instagram)
 * and a link to the profile.
 */
export function Instagram({ section, number }: InstagramProps) {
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
      <ul className="m-0 mt-12 grid list-none grid-cols-3 gap-1 p-0 md:gap-2">
        {section.posts.map((post, i) => (
          <li key={i} className="relative aspect-square overflow-hidden">
            <MediaFrame
              photo={post}
              sizes="(min-width: 768px) 33vw, 33vw"
              label={`Post ${String(i + 1).padStart(2, "0")}`}
              imageClassName="transition-[scale] duration-700 hover:scale-[1.03]"
            />
          </li>
        ))}
      </ul>
      <a
        href={section.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex h-[52px] items-center bg-fg px-7 text-[13px] font-bold tracking-[0.08em] text-black uppercase transition-colors duration-200 hover:bg-white"
      >
        Suivre sur Instagram
      </a>
    </section>
  );
}
