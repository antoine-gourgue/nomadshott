"use client";

import { NextStudio } from "next-sanity/studio/client-component";
import config from "../../../../../sanity.config";

/**
 * The Sanity studio, rendered on the client only (its translations need React context).
 */
export function Studio() {
  return <NextStudio config={config} />;
}
