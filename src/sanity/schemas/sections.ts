import { defineArrayMember, defineField, defineType } from "sanity";
import type { FieldDefinition } from "sanity";

/** Head texts shared by every section: overline, title and one sentence. */
export const sectionTexts = defineType({
  name: "sectionTexts",
  title: "Textes",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Surtitre",
      description: "Mot court affiché à côté du numéro de la section.",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "title", title: "Titre", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "line", title: "Phrase", description: "Une phrase à côté du titre.", type: "text", rows: 2 }),
  ],
});

/** Fields every section starts with: its texts and its anchor in the page. */
const common: FieldDefinition[] = [
  defineField({ name: "texts", title: "Textes", type: "sectionTexts", validation: (rule) => rule.required() }),
  defineField({
    name: "anchor",
    title: "Ancre",
    description: "Adresse de la section dans la page (/#ancre), en minuscules et tirets. Facultatif.",
    type: "string",
    validation: (rule) =>
      rule.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, { name: "ancre" }).error("Minuscules, chiffres et tirets seulement."),
  }),
];

/**
 * A section type of the home page: its own fields after the common ones, previewed by
 * its title and its kind.
 */
function section(name: string, title: string, fields: FieldDefinition[]) {
  return defineType({
    name,
    title,
    type: "object",
    fields: [...common, ...fields],
    preview: {
      select: { title: "texts.title", label: "texts.label" },
      prepare: ({ title: sectionTitle, label }: { title?: string; label?: string }) => ({
        title: sectionTitle || label || title,
        subtitle: title,
      }),
    },
  });
}

/** Every section type, in the order they are offered when adding one. */
export const sectionTypes = [
  section("videoSection", "Vidéo", [
    defineField({ name: "video", title: "Vidéo", type: "video", validation: (rule) => rule.required() }),
  ]),
  section("gallerySection", "Galerie", [
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      of: [defineArrayMember({ type: "photo" })],
      options: { layout: "grid" },
      validation: (rule) => rule.min(1),
    }),
  ]),
  section("textSection", "Texte", [
    defineField({
      name: "paragraphs",
      title: "Paragraphes",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
    }),
  ]),
  section("projectsSection", "Projets", [
    defineField({
      name: "projects",
      title: "Projets",
      description: "Les projets de la grille, dans l'ordre. Chacun a sa page.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "project" }] })],
    }),
  ]),
  section("roadSection", "Sur la route", [
    defineField({
      name: "scenes",
      title: "Scènes",
      description: "Photos plein écran, une étape par scène. Juste après le film, l'objectif s'y rouvre.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "scene",
          title: "Scène",
          fields: [
            defineField({ name: "word", title: "Mot", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "line", title: "Phrase", type: "text", rows: 2 }),
            defineField({ name: "photo", title: "Photo", type: "photo", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "word", subtitle: "line", media: "photo" } },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
  ]),
  section("graphicsSection", "Graphisme", [
    defineField({
      name: "works",
      title: "Travaux",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "work",
          title: "Travail",
          fields: [
            defineField({ name: "title", title: "Titre", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "kind",
              title: "Type",
              type: "string",
              options: { list: ["Logo", "Affiche", "Identité"], layout: "radio", direction: "horizontal" },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "client", title: "Client", type: "string" }),
            defineField({ name: "image", title: "Image", type: "photo", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "title", subtitle: "kind", media: "image" } },
        }),
      ],
    }),
  ]),
  section("compareSection", "Avant / après", [
    defineField({ name: "before", title: "Photo brute", type: "photo", validation: (rule) => rule.required() }),
    defineField({
      name: "after",
      title: "Photo retouchée",
      description: "Même cadrage que la photo brute.",
      type: "photo",
      validation: (rule) => rule.required(),
    }),
  ]),
  section("servicesSection", "Prestations", [
    defineField({
      name: "services",
      title: "Prestations",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "service",
          title: "Prestation",
          fields: [
            defineField({ name: "craft", title: "Métier", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "offers",
              title: "Offres",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({ name: "delivered", title: "Livré", type: "string" }),
            defineField({ name: "delay", title: "Délai", type: "string" }),
          ],
          preview: { select: { title: "craft", subtitle: "delay" } },
        }),
      ],
    }),
  ]),
  section("methodSection", "Méthode", [
    defineField({
      name: "steps",
      title: "Étapes",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "step",
          title: "Étape",
          fields: [
            defineField({ name: "title", title: "Titre", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "line", title: "Phrase", type: "text", rows: 2 }),
          ],
        }),
      ],
    }),
  ]),
  section("clientsSection", "Clients et avis", [
    defineField({
      name: "clients",
      title: "Clients",
      description: "Noms tels que les clients acceptent d'être cités.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "reviews",
      title: "Avis",
      description: "Texte seulement, jamais de visage.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "review",
          title: "Avis",
          fields: [
            defineField({ name: "quote", title: "Avis", type: "text", rows: 3, validation: (rule) => rule.required() }),
            defineField({
              name: "author",
              title: "Prénom et structure",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "project", title: "Projet", type: "string" }),
          ],
          preview: { select: { title: "author", subtitle: "quote" } },
        }),
      ],
    }),
  ]),
  section("instagramSection", "Instagram", [
    defineField({
      name: "posts",
      title: "Publications",
      description: "Images carrées recadrées automatiquement, servies par le site (aucun appel à Instagram).",
      type: "array",
      of: [defineArrayMember({ type: "photo" })],
      options: { layout: "grid" },
    }),
  ]),
  section("gearSection", "Matériel", [
    defineField({
      name: "groups",
      title: "Groupes",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "gearGroup",
          title: "Groupe",
          fields: [
            defineField({ name: "title", title: "Titre", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "items",
              title: "Matériel",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "gearItem",
                  title: "Élément",
                  fields: [
                    defineField({ name: "name", title: "Nom", type: "string", validation: (rule) => rule.required() }),
                    defineField({ name: "detail", title: "Précision", type: "string" }),
                  ],
                  preview: { select: { title: "name", subtitle: "detail" } },
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    defineField({ name: "software", title: "Logiciels", type: "array", of: [defineArrayMember({ type: "string" })] }),
  ]),
  section("faqSection", "Questions", [
    defineField({
      name: "entries",
      title: "Questions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqEntry",
          title: "Question",
          fields: [
            defineField({ name: "question", title: "Question", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "answer",
              title: "Réponse",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
  ]),
  section("contactSection", "Appel au contact", []),
];

/** Names of the section types, for the list of the home page. */
export const SECTION_TYPE_NAMES = sectionTypes.map((type) => type.name);
