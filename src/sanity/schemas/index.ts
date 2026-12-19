import { home, project, settings } from "./documents";
import { photo, video } from "./media";
import { sectionTexts, sectionTypes } from "./sections";

/** Every schema type of the studio. */
export const schemaTypes = [home, project, settings, photo, video, sectionTexts, ...sectionTypes];

/** Documents that exist once, edited from a fixed entry of the studio. */
export const SINGLETONS = ["home", "settings"] as const;
