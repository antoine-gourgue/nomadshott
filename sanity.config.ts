import { frFRLocale } from "@sanity/locale-fr-fr";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./src/sanity/env";
import { SINGLETONS, schemaTypes } from "./src/sanity/schemas";
import { structure } from "./src/sanity/structure";

const singletons: readonly string[] = SINGLETONS;

/** Studio of the site, served at /studio, in French. */
export default defineConfig({
  name: "nomadshott",
  title: "nomadshott",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [structureTool({ structure }), frFRLocale()],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletons.includes(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      singletons.includes(schemaType)
        ? actions.filter(({ action }) => action !== "duplicate" && action !== "delete" && action !== "unpublish")
        : actions,
  },
});
