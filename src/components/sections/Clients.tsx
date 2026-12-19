import type { ClientsSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

const SLOT = "m-0 text-[12px] font-bold tracking-[0.14em] text-fg-muted uppercase";

/** Props of {@link Clients}. */
export interface ClientsProps {
  readonly section: ClientsSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Clients named as plain text and reviews in text only. Shows explicit « to provide »
 * slots until real names and reviews exist: nothing is ever made up here.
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

      {section.clients.length > 0 ? (
        <ul className="m-0 mt-12 flex list-none flex-wrap gap-x-10 gap-y-3 border-t border-line p-0 pt-8">
          {section.clients.map((name) => (
            <li key={name} className="text-[clamp(24px,2.6vw,36px)] font-semibold tracking-[-0.02em]">
              {name}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-12 border-t border-line pt-8">
          <p className={SLOT}>Clients à fournir</p>
          <p className="mt-2 mb-0 text-[15px] text-fg-muted">
            Noms des clients, tels qu&apos;ils acceptent d&apos;être cités.
          </p>
        </div>
      )}

      <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-x-8 p-0 md:grid-cols-3">
        {section.reviews.length > 0
          ? section.reviews.map((review, i) => (
              <li key={`${review.author}-${i}`} className="border-t border-line py-8">
                <blockquote className="m-0 text-[21px] leading-[1.4] tracking-[-0.01em]">« {review.quote} »</blockquote>
                <p className="mt-5 mb-0 text-[15px] font-semibold">{review.author}</p>
                <p className="m-0 text-[15px] text-fg-muted">{review.project}</p>
              </li>
            ))
          : Array.from({ length: section.reviewSlots }, (_, i) => (
              <li key={i} className="border-t border-line py-8">
                <p className={SLOT}>Avis {String(i + 1).padStart(2, "0")} à fournir</p>
                <p className="mt-2 mb-0 text-[15px] text-fg-muted">
                  Le texte du client, son prénom, sa structure et le projet.
                </p>
              </li>
            ))}
      </ul>
    </section>
  );
}
