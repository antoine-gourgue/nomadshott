import { defineLocations } from "sanity/presentation";
import type { DocumentLocationResolvers } from "sanity/presentation";

const HOME = { title: "Page d'accueil", href: "/" };

/** Pages where each document shows, listed above it in the studio and opened in the preview. */
export const locations: DocumentLocationResolvers = {
  home: defineLocations({ locations: [HOME] }),
  settings: defineLocations({ locations: [HOME, { title: "Contact", href: "/contact" }] }),
  project: defineLocations({
    select: { title: "title", slug: "slug.current" },
    resolve: (doc) =>
      typeof doc?.slug === "string"
        ? { locations: [{ title: String(doc.title ?? "Projet"), href: `/projets/${doc.slug}` }, HOME] }
        : null,
  }),
};
