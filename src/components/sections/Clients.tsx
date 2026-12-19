import type { ClientsSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

/** Props of {@link Clients}. */
export interface ClientsProps {
  readonly section: ClientsSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Clients named as plain text and reviews in text only, each part shown once it has
 * content: nothing is ever made up here.
 */
export function Clients({ section, number }: ClientsProps) {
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

      {section.clients.length > 0 && (
        <ul className="m-0 mt-12 flex list-none flex-wrap gap-x-10 gap-y-3 border-t border-line p-0 pt-8">
          {section.clients.map((name) => (
            <li key={name} className="text-[clamp(24px,2.6vw,36px)] font-semibold tracking-[-0.02em]">
              {name}
            </li>
          ))}
        </ul>
      )}

      {section.reviews.length > 0 && (
        <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-x-8 p-0 md:grid-cols-3">
          {section.reviews.map((review, i) => (
            <li key={`${review.author}-${i}`} className="border-t border-line py-8">
              <blockquote className="m-0 text-[21px] leading-[1.4] tracking-[-0.01em]">« {review.quote} »</blockquote>
              <p className="mt-5 mb-0 text-[15px] font-semibold">{review.author}</p>
              <p className="m-0 text-[15px] text-fg-muted">{review.project}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
