import type { GearSection } from "@/lib/content/home";
import { SectionLabel } from "./SectionLabel";

const ROW = "grid gap-3 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-8 md:py-8";
const GROUP_TITLE = "text-[12px] font-bold uppercase tracking-[0.14em] text-fg-muted md:pt-3";

/** Props of {@link Gear}. */
export interface GearProps {
  readonly section: GearSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Gear and software: the whole kit as a typographic list, without icons or brand logos.
 */
export function Gear({ section, number }: GearProps) {
  return (
    <section
      id={section.anchor}
      aria-labelledby={`${section.key}-title`}
      className="px-(--gutter) py-[clamp(96px,14vh,160px)]"
    >
      <SectionLabel number={number} label={section.texts.label} />
      <h2
        id={`${section.key}-title`}
        className="mt-6 mb-0 text-[clamp(40px,5.6vw,80px)] font-semibold leading-none tracking-[-0.03em]"
      >
        {section.texts.title}
      </h2>
      <p className="mt-5 mb-0 max-w-[46ch] text-[19px] text-fg-muted">{section.texts.line}</p>

      <dl className="mt-16 mb-0 border-b border-line">
        {section.groups.map((group, i) => (
          <div key={`${group.title}-${i}`} className={ROW}>
            <dt className={GROUP_TITLE}>{group.title}</dt>
            <dd className="m-0">
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {group.items.map((item, j) => (
                  <li
                    key={`${item.name}-${j}`}
                    className="text-[clamp(26px,3.2vw,44px)] font-semibold leading-[1.15] tracking-[-0.02em]"
                  >
                    {item.name}
                    {item.detail && (
                      <span className="ml-3 text-[0.5em] font-medium tracking-normal text-fg-muted">{item.detail}</span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
        <div className={ROW}>
          <dt className={GROUP_TITLE}>Logiciels</dt>
          <dd className="m-0">
            <ul className="m-0 flex list-none flex-wrap gap-x-7 gap-y-1 p-0">
              {section.software.map((name) => (
                <li
                  key={name}
                  className="text-[clamp(22px,2.4vw,32px)] font-semibold leading-[1.25] tracking-[-0.015em]"
                >
                  {name}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </section>
  );
}
