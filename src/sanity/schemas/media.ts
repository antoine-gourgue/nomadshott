import { defineField, defineType } from "sanity";
import { videoEmbed } from "@/lib/media/embed";

/** A photo with its description and, optionally, the shooting facts shown under it. */
export const photo = defineType({
  name: "photo",
  title: "Photo",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Description",
      description: "Ce que montre la photo, lu par les lecteurs d'écran et les moteurs de recherche.",
      type: "string",
      validation: (rule) => rule.required().error("Décrivez la photo en une phrase."),
    }),
    defineField({
      name: "settings",
      title: "Réglages de prise de vue",
      description: "Affichés sous la photo dans « Sur la route ». Facultatif.",
      type: "object",
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: "place", title: "Lieu", type: "string" }),
        defineField({ name: "focal", title: "Focale", type: "string", placeholder: "50 mm" }),
        defineField({ name: "aperture", title: "Ouverture", type: "string", placeholder: "f/1.8" }),
        defineField({ name: "shutter", title: "Vitesse", type: "string", placeholder: "1/500 s" }),
      ],
    }),
  ],
});

/** A Vimeo or YouTube video, played on the site only when the visitor clicks. */
export const video = defineType({
  name: "video",
  title: "Vidéo",
  type: "object",
  fields: [
    defineField({
      name: "url",
      title: "Lien Vimeo ou YouTube",
      description: "Collez l'adresse de la vidéo, par exemple https://vimeo.com/123456789.",
      type: "url",
      validation: (rule) =>
        rule.custom((value: string | undefined) =>
          !value || videoEmbed(value) ? true : "Ce lien n'est ni une vidéo Vimeo ni une vidéo YouTube.",
        ),
    }),
    defineField({
      name: "poster",
      title: "Image avant lecture",
      description: "Facultatif : sans image, un cadre noir avec le bouton de lecture.",
      type: "photo",
    }),
  ],
});
