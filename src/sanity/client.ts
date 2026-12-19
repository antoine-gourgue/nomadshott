import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

/**
 * Client reading the published content. The Sanity CDN is skipped: the site keeps its own
 * cache, refreshed when the studio publishes.
 */
export const client = createClient({
  projectId: projectId || "unset",
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "published",
});

/** Token allowed to read the drafts (`SANITY_API_READ_TOKEN`, Viewer role), server side only. */
export const readToken = process.env.SANITY_API_READ_TOKEN ?? "";

/** Client reading the drafts over the published content, for the studio's preview. */
export const previewClient = client.withConfig({ token: readToken, perspective: "drafts" });
