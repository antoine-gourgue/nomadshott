import { defineQuery } from "next-sanity";

/** Fields of a photo: description, shooting facts, crop, hotspot and the image itself. */
const PHOTO = `{ alt, settings, crop, hotspot, "asset": asset->{ _id, "width": metadata.dimensions.width, "height": metadata.dimensions.height } }`;

/** Fields of a project, its photos and its video. */
const PROJECT = `{
  title, "slug": slug.current, craft, summary, client, year, role, gear,
  cover${PHOTO}, gallery[]${PHOTO}, video{ url, poster${PHOTO} }
}`;

/** The home page sections, in order, with the content of each kind. */
export const HOME_QUERY = defineQuery(`*[_id == "home"][0]{
  sections[]{
    _type, _key, anchor, texts,
    video{ url, poster${PHOTO} },
    photos[]${PHOTO},
    paragraphs,
    projects[]->${PROJECT},
    scenes[]{ word, line, photo${PHOTO} },
    works[]{ title, kind, client, image${PHOTO} },
    before${PHOTO}, after${PHOTO},
    services[]{ craft, offers, delivered, delay },
    steps[]{ title, line },
    clients, reviews[]{ quote, author, project },
    posts[]${PHOTO},
    groups[]{ title, items[]{ name, detail } }, software,
    entries[]{ question, answer }
  }
}`);

/** Every project, the ones of the home grid first, in their order there. */
export const PROJECTS_QUERY = defineQuery(`{
  "grid": *[_id == "home"][0].sections[_type == "projectsSection"][0].projects[]->${PROJECT},
  "all": *[_type == "project" && defined(slug.current)] | order(_createdAt asc) ${PROJECT}
}`);

/** Identity of the site. */
export const SETTINGS_QUERY = defineQuery(`*[_id == "settings"][0]{ email, instagram, city, replyDelay }`);
