import { defineArrayMember, defineField, defineType } from "sanity";
import { SECTION_TYPE_NAMES } from "./sections";

/** The home page after the film: its sections, in order. */
export const home = defineType({
  name: "home",
  title: "Page d'accueil",
  type: "document",
  fields: [
    defineField({
      name: "sections",
      title: "Sections après le film",
      description:
        "Ajoutez, supprimez ou glissez les sections pour changer leur ordre. Le film du matériel reste en tête.",
      type: "array",
      of: SECTION_TYPE_NAMES.map((type) => defineArrayMember({ type })),
      validation: (rule) =>
        rule
          .custom((sections: { _type: string }[] | undefined) => {
            const index = sections?.findIndex((item) => item._type === "roadSection") ?? -1;
            return index > 0
              ? "« Sur la route » n'enchaîne sur le film (l'objectif qui se rouvre) qu'en première position."
              : true;
          })
          .warning(),
    }),
  ],
  preview: { prepare: () => ({ title: "Page d'accueil" }) },
});

/** One project of the portfolio, with its own page under /projets. */
export const project = defineType({
  name: "project",
  title: "Projet",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Titre", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      title: "Adresse",
      description: "La page du projet sera /projets/adresse.",
      type: "slug",
      options: { source: "title", maxLength: 64 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "craft",
      title: "Métier",
      type: "string",
      options: { list: ["Photo", "Vidéo", "Graphisme"], layout: "radio", direction: "horizontal" },
      initialValue: "Photo",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "summary", title: "Phrase", type: "text", rows: 2, validation: (rule) => rule.required() }),
    defineField({ name: "cover", title: "Couverture", type: "photo", validation: (rule) => rule.required() }),
    defineField({ name: "video", title: "Vidéo", description: "Facultatif.", type: "video" }),
    defineField({
      name: "gallery",
      title: "Galerie",
      type: "array",
      of: [defineArrayMember({ type: "photo" })],
      options: { layout: "grid" },
    }),
    defineField({ name: "client", title: "Client", type: "string" }),
    defineField({ name: "year", title: "Année", type: "string" }),
    defineField({ name: "role", title: "Rôle", type: "string" }),
    defineField({
      name: "gear",
      title: "Tourné avec",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
  ],
  preview: { select: { title: "title", subtitle: "craft", media: "cover" } },
});

/** Identity of the site, shown in the header, the contact page and the footer. */
export const settings = defineType({
  name: "settings",
  title: "Réglages",
  type: "document",
  fields: [
    defineField({ name: "email", title: "E-mail de contact", type: "email", validation: (rule) => rule.required() }),
    defineField({
      name: "instagram",
      title: "Compte Instagram",
      description: "Sans le @.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "city", title: "Ville", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "replyDelay",
      title: "Délai de réponse",
      type: "string",
      placeholder: "48 h",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: "Réglages" }) },
});
