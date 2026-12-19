import Link from "next/link";
import type { ContactSection } from "@/lib/content/home";
import { SectionLabel } from "./SectionLabel";

/** Props of {@link ContactCall}. */
export interface ContactCallProps {
  readonly section: ContactSection;
  /** Two-digit section number. */
  readonly number: string;
}

/**
 * Call to contact: one monumental sentence, the reply delay and a button to the
 * contact page. The form itself lives on /contact only.
 */
export function ContactCall({ section, number }: ContactCallProps) {
  return (
    <section
      id={section.anchor}
      aria-labelledby={`${section.key}-title`}
      className="px-(--gutter) pt-[clamp(64px,10vh,120px)] pb-[clamp(96px,16vh,180px)]"
    >
      <SectionLabel number={number} label={section.texts.label} />
      <h2
        id={`${section.key}-title`}
        className="mt-8 mb-0 text-[clamp(52px,11.6vw,208px)] font-black uppercase leading-[0.86] tracking-[-0.045em]"
      >
        <span className="block">{section.texts.title}</span>
        <span className="block text-fg-dim">{section.texts.line}</span>
      </h2>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
        <p className="m-0 text-[19px] text-fg-muted">{section.note}</p>
        <Link
          href="/contact"
          className="inline-flex h-[52px] items-center bg-fg px-7 text-[13px] font-bold uppercase tracking-[0.08em] text-black transition-colors duration-200 hover:bg-white"
        >
          Me contacter
        </Link>
      </div>
    </section>
  );
}
