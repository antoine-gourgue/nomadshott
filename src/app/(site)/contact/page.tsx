import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getSiteIdentity } from "@/lib/content/source";

export const metadata: Metadata = {
  title: "Contact — nomadshott",
  description:
    "Un projet photo, vidéo ou graphisme : décrivez-le en quelques lignes, réponse sous 48 h.",
};

const LINK =
  "text-fg underline decoration-line underline-offset-4 transition-colors duration-200 hover:decoration-fg";

/**
 * Contact page: the call, the direct ways to reach him and the project form. The form
 * posts to `CONTACT_ENDPOINT` when it is set at build time, and opens the visitor's mail
 * app otherwise.
 */
export default async function ContactPage() {
  const site = await getSiteIdentity();
  return (
    <>
      <Header />
      <main className="px-(--gutter) pt-[clamp(112px,16vh,160px)] pb-[clamp(96px,14vh,160px)]">
        <p className="m-0 flex items-center gap-4 text-[12px] font-bold tracking-[0.14em] text-fg-muted uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-line" />
          Contact
        </p>
        <h1 className="mt-8 mb-0 text-[clamp(52px,9vw,160px)] leading-[0.86] font-black tracking-[-0.045em] uppercase">
          <span className="block">Un projet&nbsp;?</span>
          <span className="block text-fg-dim">On en parle.</span>
        </h1>
        <div className="mt-16 grid gap-16 border-t border-line pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-24">
          <div className="flex flex-col gap-8 text-[17px] text-fg-muted">
            <p className="m-0 max-w-[34ch]">
              Photo, vidéo ou graphisme : quelques lignes suffisent. Réponse
              sous {site.replyDelay}, avec une proposition et un devis.
            </p>
            <dl className="m-0 grid gap-5">
              <div>
                <dt className="text-[12px] font-bold tracking-[0.14em] uppercase">
                  E-mail
                </dt>
                <dd className="m-0 mt-1">
                  <a href={`mailto:${site.email}`} className={LINK}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-bold tracking-[0.14em] uppercase">
                  Instagram
                </dt>
                <dd className="m-0 mt-1">
                  <a
                    href={`https://www.instagram.com/${site.instagram}/`}
                    className={LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    @{site.instagram}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-bold tracking-[0.14em] uppercase">
                  Basé à
                </dt>
                <dd className="m-0 mt-1 text-fg">
                  {site.city}, déplacements partout
                </dd>
              </div>
            </dl>
          </div>
          <ContactForm
            email={site.email}
            replyDelay={site.replyDelay}
            endpoint={process.env.CONTACT_ENDPOINT}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
