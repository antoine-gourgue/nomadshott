import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame";
import type { ProjectsSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

/** Column span and ratio of each card of the editorial grid, repeated every six projects. */
const LAYOUT = [
  { span: "md:col-span-7", ratio: "aspect-[4/3]" },
  { span: "md:col-span-5", ratio: "aspect-[4/5]" },
  { span: "md:col-span-5", ratio: "aspect-[4/5]" },
  { span: "md:col-span-7", ratio: "aspect-[4/3]" },
  { span: "md:col-span-6", ratio: "aspect-[3/2]" },
  { span: "md:col-span-6", ratio: "aspect-[3/2]" },
] as const;

/**
 * Grid placement of the card at `index`.
 */
function layoutAt(index: number): (typeof LAYOUT)[number] {
  return LAYOUT[index % LAYOUT.length] ?? LAYOUT[0];
}

/** Props of {@link Projects}. */
export interface ProjectsProps {
  readonly section: ProjectsSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Editorial grid of the projects, each labelled with its craft and linking to its page.
 * Photos in black and white at rest, in colour on hover.
 */
export function Projects({ section, number }: ProjectsProps) {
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

      <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-x-5 gap-y-10 p-0 md:grid-cols-12 md:gap-y-14">
        {section.projects.map((project, i) => (
          <li key={project.slug} className={layoutAt(i).span}>
            <Link href={`/projets/${project.slug}`} className="group block">
              <div className={`relative w-full overflow-hidden ${layoutAt(i).ratio}`}>
                <MediaFrame
                  photo={project.cover}
                  sizes="(min-width: 768px) 58vw, 100vw"
                  label={`Couverture ${String(i + 1).padStart(2, "0")}`}
                  imageClassName="grayscale transition-[filter,scale] duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-6 border-t border-line pt-4">
                <h3 className="m-0 text-[clamp(20px,1.8vw,26px)] font-semibold tracking-[-0.015em] underline-offset-4 group-hover:underline">
                  {project.title}
                </h3>
                <p className="m-0 shrink-0 text-[12px] font-bold uppercase tracking-[0.14em] text-fg-muted tabular-nums">
                  {project.craft}
                  {project.year ? ` · ${project.year}` : ""}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
