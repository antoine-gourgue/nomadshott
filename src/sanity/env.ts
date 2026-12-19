/** Sanity project id, set in `NEXT_PUBLIC_SANITY_PROJECT_ID`; empty until the project exists. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";

/** Dataset holding the site content. */
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

/** Version of the Sanity API the site and the studio speak. */
export const apiVersion = "2026-12-01";

/** True once a Sanity project is set: the site then reads its content from it. */
export const sanityConfigured = /^[a-z0-9]+$/.test(projectId);
