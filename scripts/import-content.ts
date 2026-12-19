/**
 * Copies the content written in the code (home sections, projects, settings and their
 * photos) into the Sanity project, so the back office starts with today's site.
 *
 * Run once the project exists and you are logged in (`npx sanity login`):
 * `npm run cms:import` (add `-- --dry` to only list what would be sent).
 * Documents keep fixed ids and Sanity reuses identical images: running it again
 * replaces the home page, the projects and the settings with the code's version.
 */
import { createReadStream, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { getCliClient } from "sanity/cli";
import { LOCAL_HOME } from "../src/lib/content/home";
import type { HomeSection } from "../src/lib/content/home";
import type { Photo, Video } from "../src/lib/content/media";
import { PROJECTS } from "../src/lib/content/projects";
import type { Project } from "../src/lib/content/projects";
import { SITE } from "../src/lib/content/site";

const dry = process.argv.includes("--dry");
const client = getCliClient({ apiVersion: "2026-12-01" });
const uploads = new Map<string, string>();

/** Sanity reference to the image at `src` (a path under `public/`), uploaded once. */
async function imageRef(src: string): Promise<string> {
  const known = uploads.get(src);
  if (known) return known;
  let id = `image-dry-${uploads.size}`;
  if (!dry) {
    const asset = await client.assets.upload("image", createReadStream(join(process.cwd(), "public", src)), {
      filename: basename(src),
    });
    id = asset._id;
  }
  uploads.set(src, id);
  return id;
}

/** A Sanity photo from a photo of the site, or undefined while the photo is missing. */
async function photo(value: Photo | null): Promise<Record<string, unknown> | undefined> {
  if (!value?.src) return undefined;
  return {
    _type: "photo",
    asset: { _type: "reference", _ref: await imageRef(value.src) },
    alt: value.alt,
    ...(value.settings ? { settings: value.settings } : {}),
  };
}

/** Photos of a list, with their keys, leaving out the missing ones. */
async function photos(values: readonly Photo[], prefix: string): Promise<Record<string, unknown>[]> {
  const items: Record<string, unknown>[] = [];
  for (const [index, value] of values.entries()) {
    const item = await photo(value);
    if (item) items.push({ ...item, _key: `${prefix}${index}` });
  }
  return items;
}

/** A Sanity video from a video of the site. */
async function video(value: Video): Promise<Record<string, unknown>> {
  const poster = await photo(value.poster);
  return { _type: "video", ...(value.url ? { url: value.url } : {}), ...(poster ? { poster } : {}) };
}

/** Removes the fields left undefined, which the API refuses. */
function compact(value: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(value).filter(([, field]) => field !== undefined));
}

const keyed = <T extends object>(items: readonly T[], type: string): (T & { _key: string; _type: string })[] =>
  items.map((item, index) => ({ ...item, _type: type, _key: `${type}${index}` }));

/** Sanity id of a project. */
const projectId = (slug: string): string => `project-${slug}`;

/** The studio version of one home section. */
async function section(value: HomeSection): Promise<Record<string, unknown>> {
  const base = { _key: value.key, anchor: value.anchor, texts: { _type: "sectionTexts", ...value.texts } };
  switch (value.kind) {
    case "road": {
      const scenes = [];
      for (const [index, scene] of value.scenes.entries()) {
        scenes.push(
          compact({
            _type: "scene",
            _key: `scene${index}`,
            word: scene.word,
            line: scene.line,
            photo: await photo(scene.photo),
          }),
        );
      }
      return { ...base, _type: "roadSection", scenes };
    }
    case "video":
      return { ...base, _type: "videoSection", video: await video(value.video) };
    case "gallery":
      return { ...base, _type: "gallerySection", photos: await photos(value.photos, "photo") };
    case "text":
      return { ...base, _type: "textSection", paragraphs: [...value.paragraphs] };
    case "projects":
      return {
        ...base,
        _type: "projectsSection",
        projects: value.projects.map((project, index) => ({
          _type: "reference",
          _key: `project${index}`,
          _ref: projectId(project.slug),
        })),
      };
    case "graphics": {
      const works = [];
      for (const [index, work] of value.works.entries()) {
        works.push(
          compact({
            _type: "work",
            _key: `work${index}`,
            title: work.title,
            kind: work.kind,
            client: work.client ?? undefined,
            image: await photo(work.image),
          }),
        );
      }
      return { ...base, _type: "graphicsSection", works };
    }
    case "compare":
      return compact({
        ...base,
        _type: "compareSection",
        before: await photo(value.comparison.before),
        after: await photo(value.comparison.after),
      });
    case "services":
      return {
        ...base,
        _type: "servicesSection",
        services: keyed(
          value.services.map((service) => ({ ...service, offers: [...service.offers] })),
          "service",
        ),
      };
    case "method":
      return { ...base, _type: "methodSection", steps: keyed(value.steps, "step") };
    case "clients":
      return { ...base, _type: "clientsSection", clients: [...value.clients], reviews: keyed(value.reviews, "review") };
    case "instagram":
      return { ...base, _type: "instagramSection", posts: await photos(value.posts, "post") };
    case "gear":
      return {
        ...base,
        _type: "gearSection",
        groups: keyed(
          value.groups.map((group) => ({ title: group.title, items: keyed(group.items, "gearItem") })),
          "gearGroup",
        ),
        software: [...value.software],
      };
    case "faq":
      return { ...base, _type: "faqSection", entries: keyed(value.entries, "faqEntry") };
    case "contact":
      return { ...base, _type: "contactSection" };
  }
}

/** The studio version of a project. */
async function project(value: Project, order: number): Promise<Record<string, unknown>> {
  return compact({
    _id: projectId(value.slug),
    _type: "project",
    _createdAt: new Date(Date.UTC(2026, 0, 1, 0, order)).toISOString(),
    title: value.title,
    slug: { _type: "slug", current: value.slug },
    craft: value.craft,
    summary: value.summary,
    cover: await photo(value.cover),
    gallery: await photos(value.gallery, "photo"),
    video: value.video ? await video(value.video) : undefined,
    client: value.client ?? undefined,
    year: value.year ?? undefined,
    role: value.role ?? undefined,
    gear: [...value.gear],
  });
}

const documents: Record<string, unknown>[] = [
  {
    _id: "settings",
    _type: "settings",
    email: SITE.email,
    instagram: SITE.instagram,
    city: SITE.city,
    replyDelay: SITE.replyDelay,
  },
];
for (const [order, value] of PROJECTS.entries()) documents.push(await project(value, order));
const sections = [];
for (const value of LOCAL_HOME) sections.push(await section(value));
documents.push({ _id: "home", _type: "home", sections });

if (dry) {
  const out = join(process.cwd(), "production", "import-apercu.json");
  writeFileSync(out, JSON.stringify(documents, null, 2));
  process.stdout.write(`Aperçu : ${documents.length} documents, ${uploads.size} photos, écrit dans ${out}.\n`);
} else {
  const transaction = client.transaction();
  for (const document of documents) transaction.createOrReplace(document as { _id: string; _type: string });
  await transaction.commit();
  process.stdout.write(`Importé : ${documents.length} documents et ${uploads.size} photos.\n`);
}
