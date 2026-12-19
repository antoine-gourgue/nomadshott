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
