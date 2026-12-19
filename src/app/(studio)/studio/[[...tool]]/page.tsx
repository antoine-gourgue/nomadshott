import type { Metadata, Viewport } from "next";
import { sanityConfigured } from "@/sanity/env";
import { Studio } from "./Studio";

export const metadata: Metadata = {
  title: "Back-office — nomadshott",
  referrer: "same-origin",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/**
 * Back office of the site, at /studio. Until a Sanity project is set, says what is
 * missing instead.
 */
export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <main
        style={{ fontFamily: "system-ui, sans-serif", maxWidth: 560, margin: "15vh auto", padding: 24, lineHeight: 1.5 }}
      >
        <h1 style={{ fontSize: 24 }}>Back-office pas encore relié</h1>
        <p>
          Renseignez <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> (et <code>NEXT_PUBLIC_SANITY_DATASET</code> si ce
          n&apos;est pas <code>production</code>) avec l&apos;identifiant du projet Sanity, puis relancez le site.
        </p>
      </main>
    );
  }
  return <Studio />;
}
