import { METHOD_STEPS } from "@/lib/content/method";
import { SectionHeading } from "./SectionHeading";

/**
 * How a project runs, in four numbered steps.
 */
export function Method() {
  return (
    <section id="methode" aria-labelledby="method-title" className="px-(--gutter) py-[clamp(96px,14vh,160px)]">
      <SectionHeading
        section="method"
        label="Méthode"
        title="Comment ça se passe"
        titleId="method-title"
        line="Quatre étapes, chacune validée avec vous avant la suivante."
      />
      <ol className="m-0 mt-12 grid list-none grid-cols-1 gap-x-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {METHOD_STEPS.map((step, i) => (
          <li key={step.title} className="border-t border-line pt-6 pb-10">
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
