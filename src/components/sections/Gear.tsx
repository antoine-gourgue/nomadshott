import { GEAR_GROUPS, SOFTWARE } from "@/lib/content/gear";
import { sectionNumber } from "@/lib/content/sections";
import { SectionLabel } from "./SectionLabel";

const ROW = "grid gap-3 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-8 md:py-8";
const GROUP_TITLE = "text-[12px] font-bold uppercase tracking-[0.14em] text-fg-muted md:pt-3";

/**
 * Gear and software: the whole kit as a typographic list, without icons or brand logos.
 */
export function Gear() {
  return (
    <section id="materiel" aria-labelledby="gear-title" className="px-(--gutter) py-[clamp(96px,14vh,160px)]">
      <SectionLabel number={sectionNumber("gear")} label="Matériel" />
      <h2
        id="gear-title"
        className="mt-6 mb-0 text-[clamp(40px,5.6vw,80px)] font-semibold leading-none tracking-[-0.03em]"
      >
        Matériel &amp; logiciels
      </h2>
      <p className="mt-5 mb-0 max-w-[46ch] text-[19px] text-fg-muted">
        Ce qui part en tournage, y compris ce que le film ne montre pas.
      </p>

      <dl className="mt-16 mb-0 border-b border-line">
        {GEAR_GROUPS.map((group) => (
          <div key={group.title} className={ROW}>
            <dt className={GROUP_TITLE}>{group.title}</dt>
            <dd className="m-0">
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="text-[clamp(26px,3.2vw,44px)] font-semibold leading-[1.15] tracking-[-0.02em]"
                  >
                    {item.name}
                    {"detail" in item && (
                      <span className="ml-3 text-[0.5em] font-medium tracking-normal text-fg-muted">
                        {item.detail}
                      </span>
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
              {SOFTWARE.map((name) => (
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
