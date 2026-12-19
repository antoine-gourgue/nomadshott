import type { MethodSection } from "@/lib/content/home";
import { SectionHeading } from "./SectionHeading";

/** Props of {@link Method}. */
export interface MethodProps {
  readonly section: MethodSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * How a project runs, in four numbered steps.
 */
export function Method({ section, number }: MethodProps) {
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
      <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-x-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {section.steps.map((step, i) => (
          <li key={`${step.title}-${i}`} className="border-t border-line pt-6 pb-10">
            <p className="m-0 text-[clamp(56px,6vw,96px)] leading-none font-black tracking-[-0.045em] text-fg-dim tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-6 mb-0 text-[24px] font-semibold tracking-[-0.015em]">{step.title}</h3>
            <p className="mt-3 mb-0 max-w-[30ch] text-[17px] text-fg-muted">{step.line}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
