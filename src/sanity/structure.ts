import type { StructureResolver } from "sanity/structure";

/**
 * Left column of the studio: the home page and the settings, each a single document,
 * then the list of projects.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenu")
    .items([
      S.listItem().title("Page d'accueil").id("home").child(S.document().schemaType("home").documentId("home")),
      S.documentTypeListItem("project").title("Projets"),
      S.divider(),
      S.listItem().title("Réglages").id("settings").child(S.document().schemaType("settings").documentId("settings")),
    ]);
