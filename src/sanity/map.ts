import { createImageUrlBuilder } from "@sanity/image-url";
import type { Review } from "@/lib/content/clients";
import type { GearGroup, GearItem } from "@/lib/content/gear";
import type { GraphicKind, GraphicWork } from "@/lib/content/graphics";
import type { HomeSection, SectionTexts } from "@/lib/content/home";
import type { Photo, PhotoSettings, Video } from "@/lib/content/media";
import type { Craft, Project } from "@/lib/content/projects";
import type { SiteIdentity } from "@/lib/content/site";
import { dataset, projectId } from "./env";

/** A value as Sanity returns it: missing fields come back as null. */
type Raw<T> = { readonly [K in keyof T]?: T[K] | null };

/** A photo as the queries return it. */
export interface RawPhoto {
  readonly alt?: string | null;
  readonly settings?: Raw<PhotoSettings> | null;
  readonly crop?: { top: number; bottom: number; left: number; right: number } | null;
  readonly hotspot?: { x: number; y: number } | null;
  readonly asset?: { _id: string; width: number; height: number } | null;
}

/** A video as the queries return it. */
export interface RawVideo {
  readonly url?: string | null;
  readonly poster?: RawPhoto | null;
}

/** A project as the queries return it. */
export interface RawProject {
  readonly title?: string | null;
  readonly slug?: string | null;
  readonly craft?: string | null;
  readonly summary?: string | null;
  readonly client?: string | null;
  readonly year?: string | null;
  readonly role?: string | null;
  readonly gear?: readonly string[] | null;
  readonly cover?: RawPhoto | null;
  readonly gallery?: readonly RawPhoto[] | null;
  readonly video?: RawVideo | null;
}

/** A home section as the home query returns it: every kind's fields, most of them null. */
export interface RawSection {
  readonly _type: string;
  readonly _key: string;
  readonly anchor?: string | null;
  readonly texts?: Raw<SectionTexts> | null;
  readonly video?: RawVideo | null;
  readonly photos?: readonly RawPhoto[] | null;
  readonly paragraphs?: readonly string[] | null;
  readonly projects?: readonly (RawProject | null)[] | null;
  readonly scenes?: readonly { word?: string | null; line?: string | null; photo?: RawPhoto | null }[] | null;
  readonly works?:
    readonly { title?: string | null; kind?: string | null; client?: string | null; image?: RawPhoto | null }[] | null;
  readonly before?: RawPhoto | null;
  readonly after?: RawPhoto | null;
  readonly services?: readonly Raw<{ craft: string; offers: string[]; delivered: string; delay: string }>[] | null;
  readonly steps?: readonly Raw<{ title: string; line: string }>[] | null;
  readonly clients?: readonly string[] | null;
  readonly reviews?: readonly Raw<Review>[] | null;
  readonly posts?: readonly RawPhoto[] | null;
  readonly groups?:
    readonly { title?: string | null; items?: readonly Raw<{ name: string; detail: string }>[] | null }[] | null;
  readonly software?: readonly string[] | null;
  readonly entries?: readonly Raw<{ question: string; answer: string }>[] | null;
}

const builder = createImageUrlBuilder({ projectId: projectId || "unset", dataset });

/** Longest side of the images asked from Sanity; the site resizes them further. */
const MAX_SIDE = 2400;

const text = (value: string | null | undefined): string => value?.trim() ?? "";
const list = <T>(value: readonly T[] | null | undefined): readonly T[] => value ?? [];
const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Photo of the site from a Sanity photo: cropped as set in the studio, at most 2,400 px,
 * framed on its hotspot. An empty photo becomes a frame « à fournir ».
 */
export function toPhoto(raw: RawPhoto | null | undefined, brief = "Photo à ajouter dans le back-office."): Photo {
  const asset = raw?.asset;
  if (!asset) return { src: null, alt: "", brief, width: 3, height: 2 };
  const crop = raw.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const width = Math.max(1, Math.round(asset.width * (1 - crop.left - crop.right)));
  const height = Math.max(1, Math.round(asset.height * (1 - crop.top - crop.bottom)));
  const scale = Math.min(1, MAX_SIDE / Math.max(width, height));
  const image = { asset: { _ref: asset._id }, crop: raw.crop ?? undefined, hotspot: raw.hotspot ?? undefined };
  const src = builder
    .image(image)
    .width(Math.round(width * scale))
    .height(Math.round(height * scale))
    .auto("format")
    .url();
  const alt = text(raw.alt);
  const photo: Photo = { src, alt, brief: alt, width, height };
  const settings = raw.settings;
  const withSettings: Photo =
    settings?.place || settings?.focal || settings?.aperture || settings?.shutter
      ? {
          ...photo,
          settings: {
            place: text(settings.place),
            focal: text(settings.focal),
            aperture: text(settings.aperture),
            shutter: text(settings.shutter),
          },
        }
      : photo;
  if (!raw.hotspot) return withSettings;
  const x = clamp01((raw.hotspot.x - crop.left) / Math.max(0.01, 1 - crop.left - crop.right));
  const y = clamp01((raw.hotspot.y - crop.top) / Math.max(0.01, 1 - crop.top - crop.bottom));
  return { ...withSettings, focus: `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%` };
}

/** Video of the site from a Sanity video. */
export function toVideo(raw: RawVideo | null | undefined, brief = "Lien Vimeo ou YouTube à ajouter."): Video {
  return { url: text(raw?.url) || null, poster: raw?.poster?.asset ? toPhoto(raw.poster) : null, brief };
}

const CRAFTS: readonly Craft[] = ["Photo", "Vidéo", "Graphisme"];
const GRAPHIC_KINDS: readonly GraphicKind[] = ["Logo", "Affiche", "Identité"];

/** Project of the site from a Sanity project, or null without a title or an address. */
export function toProject(raw: RawProject | null | undefined): Project | null {
  const slug = text(raw?.slug);
  const title = text(raw?.title);
  if (!raw || !slug || !title) return null;
  const craft = CRAFTS.find((value) => value === raw.craft) ?? "Photo";
  return {
    slug,
    title,
    craft,
    client: text(raw.client) || null,
    year: text(raw.year) || null,
    role: text(raw.role) || null,
    gear: list(raw.gear).map(text).filter(Boolean),
    summary: text(raw.summary),
    cover: toPhoto(raw.cover),
    gallery: list(raw.gallery).map((photo) => toPhoto(photo)),
    video: raw.video?.url ? toVideo(raw.video) : null,
    placeholder: false,
  };
}

/** Projects of the site, without the ones missing a title or an address. */
export function toProjects(raw: readonly (RawProject | null)[] | null | undefined): Project[] {
  return list(raw)
    .map(toProject)
    .filter((project): project is Project => project !== null);
}

/** Default anchor of each section type, used when the studio leaves it empty. */
const ANCHORS: Readonly<Record<string, string>> = {
  roadSection: "sur-la-route",
  videoSection: "video",
  gallerySection: "galerie",
  textSection: "texte",
  projectsSection: "projets",
  graphicsSection: "graphisme",
  compareSection: "avant-apres",
  servicesSection: "prestations",
  methodSection: "methode",
  clientsSection: "clients",
  instagramSection: "instagram",
  gearSection: "materiel",
  faqSection: "faq",
  contactSection: "contact",
};

/** Review slots shown while a clients section has no review. */
const REVIEW_SLOTS = 3;

/**
 * Home sections of the site from the studio's list, in its order. Unknown types are left
 * out; two sections with the same anchor get a number after it.
 */
export function toHomeSections(raw: readonly RawSection[] | null | undefined, site: SiteIdentity): HomeSection[] {
  const used = new Map<string, number>();
  const anchorOf = (section: RawSection): string => {
    const base = text(section.anchor) || ANCHORS[section._type] || "section";
    const count = (used.get(base) ?? 0) + 1;
    used.set(base, count);
    return count === 1 ? base : `${base}-${count}`;
  };
  const sections: HomeSection[] = [];
  for (const section of list(raw)) {
    if (!(section._type in ANCHORS)) continue;
    const base = {
      key: section._key,
      anchor: anchorOf(section),
      texts: { label: text(section.texts?.label), title: text(section.texts?.title), line: text(section.texts?.line) },
    };
    const mapped = toSection(section, base, site);
    if (mapped) sections.push(mapped);
  }
  return sections;
}

/** Fields shared by every section once read. */
type Base = Pick<HomeSection, "key" | "anchor" | "texts">;

/** One home section of the site from its studio version. */
function toSection(raw: RawSection, base: Base, site: SiteIdentity): HomeSection | null {
  switch (raw._type) {
    case "roadSection":
      return {
        ...base,
        kind: "road",
        scenes: list(raw.scenes).map((scene) => ({
          word: text(scene.word),
          line: text(scene.line),
          photo: toPhoto(scene.photo),
        })),
      };
    case "videoSection":
      return { ...base, kind: "video", video: toVideo(raw.video) };
    case "gallerySection":
      return { ...base, kind: "gallery", photos: list(raw.photos).map((photo) => toPhoto(photo)) };
    case "textSection":
      return { ...base, kind: "text", paragraphs: list(raw.paragraphs).map(text).filter(Boolean) };
    case "projectsSection":
      return { ...base, kind: "projects", projects: toProjects(raw.projects) };
    case "graphicsSection":
      return {
        ...base,
        kind: "graphics",
        works: list(raw.works).map((work): GraphicWork => ({
          title: text(work.title),
          kind: GRAPHIC_KINDS.find((kind) => kind === work.kind) ?? "Logo",
          client: text(work.client) || null,
          image: toPhoto(work.image),
        })),
      };
    case "compareSection":
      return {
        ...base,
        kind: "compare",
        comparison: {
          before: toPhoto(raw.before, "La photo brute, telle que sortie du boîtier."),
          after: toPhoto(raw.after, "La même photo, retouchée, au même cadrage."),
        },
      };
    case "servicesSection":
      return {
        ...base,
        kind: "services",
        services: list(raw.services).map((service) => ({
          craft: text(service.craft),
          offers: list(service.offers).map(text).filter(Boolean),
          delivered: text(service.delivered),
          delay: text(service.delay),
        })),
      };
    case "methodSection":
      return {
        ...base,
        kind: "method",
        steps: list(raw.steps).map((step) => ({ title: text(step.title), line: text(step.line) })),
      };
    case "clientsSection":
      return {
        ...base,
        kind: "clients",
        clients: list(raw.clients).map(text).filter(Boolean),
        reviews: list(raw.reviews).map((review) => ({
          quote: text(review.quote),
          author: text(review.author),
          project: text(review.project),
        })),
        reviewSlots: REVIEW_SLOTS,
      };
    case "instagramSection":
      return {
        ...base,
        kind: "instagram",
        texts: { ...base.texts, title: base.texts.title || `@${site.instagram}` },
        posts: list(raw.posts).map((photo) => toPhoto(photo)),
        profileUrl: `https://www.instagram.com/${site.instagram}/`,
      };
    case "gearSection":
      return {
        ...base,
        kind: "gear",
        groups: list(raw.groups).map((group): GearGroup => ({
          title: text(group.title),
          items: list(group.items).map((item): GearItem => {
            const detail = text(item.detail);
            return detail ? { name: text(item.name), detail } : { name: text(item.name) };
          }),
        })),
        software: list(raw.software).map(text).filter(Boolean),
      };
    case "faqSection":
      return {
        ...base,
        kind: "faq",
        entries: list(raw.entries).map((entry) => ({ question: text(entry.question), answer: text(entry.answer) })),
      };
    case "contactSection":
      return { ...base, kind: "contact", note: `Réponse sous ${site.replyDelay}. Basé à ${site.city}.` };
    default:
      return null;
  }
}

/** Identity of the site from the studio's settings, each missing field taken from `fallback`. */
export function toSiteIdentity(raw: Raw<SiteIdentity> | null | undefined, fallback: SiteIdentity): SiteIdentity {
  return {
    name: fallback.name,
    email: text(raw?.email) || fallback.email,
    instagram: text(raw?.instagram).replace(/^@/, "") || fallback.instagram,
    city: text(raw?.city) || fallback.city,
    replyDelay: text(raw?.replyDelay) || fallback.replyDelay,
  };
}
