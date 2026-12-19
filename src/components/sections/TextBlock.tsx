import type { TextSection } from "@/lib/content/home";
import { SectionLabel } from "./SectionLabel";

/** Props of {@link TextBlock}. */
export interface TextBlockProps {
  readonly section: TextSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Free text: a title and a few paragraphs beside it (an about, a manifesto, news).
 */
export function TextBlock({ section, number }: TextBlockProps) {
  return (
    <section
      id={section.anchor}
      aria-labelledby={`${section.key}-title`}
      className="px-(--gutter) py-[clamp(96px,14vh,160px)]"
    >
      <SectionLabel number={number} label={section.texts.label} />
      <div className="mt-6 grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <h2
          id={`${section.key}-title`}
          className="m-0 text-[clamp(40px,5.6vw,80px)] leading-none font-semibold tracking-[-0.03em]"
        >
          {section.texts.title}
        </h2>
        <div className="flex max-w-[62ch] flex-col gap-5 text-[19px] leading-[1.55] text-fg-muted">
          {section.texts.line && <p className="m-0 text-fg">{section.texts.line}</p>}
          {section.paragraphs.map((paragraph, i) => (
            <p key={i} className="m-0">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
