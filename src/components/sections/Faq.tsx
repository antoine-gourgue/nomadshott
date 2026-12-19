import { FAQ } from "@/lib/content/faq";
import { SectionHeading } from "./SectionHeading";

/**
 * Questions asked before booking, as an accordion of native `details` elements: works
 * without JavaScript, keyboard and screen readers included. The plus turns into a minus.
 */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="px-(--gutter) py-[clamp(96px,14vh,160px)]">
      <SectionHeading
        section="faq"
        label="Questions"
        title="Questions fréquentes"
        titleId="faq-title"
        line="Délais, déplacements, droits et formats, avant même le premier appel."
      />
      <div className="mt-12 border-b border-line">
        {FAQ.map((entry) => (
          <details
            key={entry.question}
            className="group border-t border-line [&::details-content]:h-0 [&::details-content]:overflow-hidden [&::details-content]:transition-[height,content-visibility] [&::details-content]:transition-discrete [&::details-content]:duration-500 open:[&::details-content]:h-auto [interpolate-size:allow-keywords] motion-reduce:[&::details-content]:transition-none"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(19px,1.8vw,24px)] font-semibold tracking-[-0.015em] [&::-webkit-details-marker]:hidden">
              {entry.question}
              <span aria-hidden="true" className="relative h-4 w-4 shrink-0">
                <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-fg" />
                <span className="absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-fg transition-transform duration-300 group-open:scale-y-0" />
              </span>
            </summary>
            <p className="m-0 max-w-[64ch] pb-7 text-[17px] text-fg-muted">{entry.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
