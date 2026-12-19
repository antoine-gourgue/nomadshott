import type { ServicesSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

const TERM = "text-[12px] font-bold tracking-[0.14em] text-fg-muted uppercase";

/** Props of {@link Services}. */
export interface ServicesProps {
  readonly section: ServicesSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Services by craft: what is offered, what is delivered and how long it takes.
 */
export function Services({ section, number }: ServicesProps) {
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
      <ul className="m-0 mt-12 grid list-none grid-cols-1 gap-x-8 p-0 md:grid-cols-2">
        {section.services.map((service, i) => (
          <li key={`${service.craft}-${i}`} className="border-t border-line py-8">
            <p className="m-0 text-[12px] font-bold tabular-nums text-fg-muted">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-2 mb-0 text-[clamp(30px,3.4vw,48px)] leading-[1.05] font-semibold tracking-[-0.025em]">
              {service.craft}
            </h3>
            <p className="mt-4 mb-0 text-[19px] leading-snug">{service.offers.join(" · ")}</p>
            <dl className="mt-6 mb-0 flex gap-8">
              <div className="min-w-0 flex-1">
                <dt className={TERM}>Livré</dt>
                <dd className="m-0 mt-2 text-[15px] text-fg-muted">{service.delivered}</dd>
              </div>
              <div className="shrink-0">
                <dt className={TERM}>Délai</dt>
                <dd className="m-0 mt-2 text-[15px] font-semibold tabular-nums">{service.delay}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
