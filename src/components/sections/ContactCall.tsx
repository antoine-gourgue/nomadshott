import Link from "next/link";
import { sectionNumber } from "@/lib/content/sections";
import { SITE } from "@/lib/content/site";
import { SectionLabel } from "./SectionLabel";

/**
 * Call to contact: one monumental sentence, the reply delay and a button to the
 * contact page. The form itself lives on /contact only.
 */
export function ContactCall() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="px-(--gutter) pt-[clamp(64px,10vh,120px)] pb-[clamp(96px,16vh,180px)]"
    >
      <SectionLabel number={sectionNumber("contact")} label="Contact" />
      <h2
        id="contact-title"
        className="mt-8 mb-0 text-[clamp(52px,11.6vw,208px)] font-black uppercase leading-[0.86] tracking-[-0.045em]"
      >
        <span className="block">Un projet&nbsp;?</span>
        <span className="block text-fg-dim">On en parle.</span>
      </h2>
      <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
        <p className="m-0 text-[19px] text-fg-muted">
          Réponse sous {SITE.replyDelay}. Basé à {SITE.city}.
        </p>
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
