import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import type { SanityClient } from "next-sanity";
import { client, previewClient, readToken } from "@/sanity/client";
import { sanityConfigured } from "@/sanity/env";
import { toHomeSections, toProjects, toSiteIdentity } from "@/sanity/map";
import type { RawProject, RawSection } from "@/sanity/map";
import { HOME_QUERY, PROJECTS_QUERY, SETTINGS_QUERY } from "@/sanity/queries";
import { LOCAL_HOME } from "./home";
import type { HomeSection } from "./home";
import { PROJECTS } from "./projects";
import type { Project } from "./projects";
import { SITE } from "./site";
import type { SiteIdentity } from "./site";
import { visibleProject, visibleSections } from "./visible";

/** Cache tag of everything read from the back office, refreshed when the studio publishes. */
export const CONTENT_TAG = "sanity";

/**
 * Lifetime of the cached content in development, which the publish webhook cannot reach:
 * read again a second after each visit, and kept five minutes so the pages still prerender.
 */
const DEVELOPMENT_LIFE = { stale: 300, revalidate: 1, expire: 300 };

/**
 * Tags the cached content and sets its lifetime: an hour once online, where the publish
 * webhook refreshes it, `DEVELOPMENT_LIFE` in development. Called inside each cached read.
 */
function cacheContent(): void {
  cacheTag(CONTENT_TAG);
  if (process.env.NODE_ENV === "development") cacheLife(DEVELOPMENT_LIFE);
  else cacheLife("hours");
}

/**
 * Client of the request: the drafts while the studio's preview is open (draft mode on and
 * a read token set), the published content otherwise. Cached reads re-run on every
 * request in draft mode, so the preview never serves a stale draft.
 */
async function reader(): Promise<SanityClient> {
  const { isEnabled } = await draftMode();
  return isEnabled && readToken ? previewClient : client;
}

/** Identity of the site from the back office. */
async function fetchSettings(): Promise<SiteIdentity> {
  "use cache";
  cacheContent();
  const raw = await (await reader()).fetch<Partial<Record<keyof SiteIdentity, string | null>> | null>(SETTINGS_QUERY);
  return toSiteIdentity(raw, SITE);
}

/** Home sections from the back office, or null while its home page does not exist. */
async function fetchHome(): Promise<HomeSection[] | null> {
  "use cache";
  cacheContent();
  const sanity = await reader();
  const [raw, site] = await Promise.all([
    sanity.fetch<{ sections?: RawSection[] | null } | null>(HOME_QUERY),
    fetchSettings(),
  ]);
  return raw ? toHomeSections(raw.sections, site) : null;
}

/** Projects from the back office: those of the home grid in its order, then the others. */
async function fetchProjects(): Promise<Project[]> {
  "use cache";
  cacheContent();
  const raw = await (await reader()).fetch<{ grid?: (RawProject | null)[] | null; all?: RawProject[] | null }>(PROJECTS_QUERY);
  const grid = toProjects(raw.grid);
  const listed = new Set(grid.map((project) => project.slug));
  return [...grid, ...toProjects(raw.all).filter((project) => !listed.has(project.slug))];
}

/** Identity of the site: the back office's once it is set up, the one written in the code before. */
export async function getSiteIdentity(): Promise<SiteIdentity> {
  return sanityConfigured ? fetchSettings() : SITE;
}

/**
 * Sections of the home page after the film, without what is still missing: the back
 * office's once its home page exists, the ones written in the code before.
 */
export async function getHomeSections(): Promise<readonly HomeSection[]> {
  if (!sanityConfigured) return visibleSections(LOCAL_HOME);
  return visibleSections((await fetchHome()) ?? LOCAL_HOME);
}

/** Every project with a page, in the order of the home grid. */
export async function getProjects(): Promise<readonly Project[]> {
  const projects = sanityConfigured ? await fetchProjects() : [];
  return (projects.length > 0 ? projects : PROJECTS).map(visibleProject);
}

/** The project at `slug`, and the one shown after it (wrapping to the first). */
export async function getProject(slug: string): Promise<{ project: Project; next: Project | undefined } | null> {
  const projects = await getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) return null;
  return { project, next: projects.length > 1 ? projects[(index + 1) % projects.length] : undefined };
}
