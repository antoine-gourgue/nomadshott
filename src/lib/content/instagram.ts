import { missingPhoto } from "./media";
import type { Photo } from "./media";

/** Posts of the Instagram mosaic, served by the site and updated by hand (never fetched from Instagram). */
export const INSTAGRAM_POSTS: readonly Photo[] = Array.from({ length: 9 }, (_, i) =>
  missingPhoto(`Publication ${i + 1} du compte, en carré.`, 1, 1),
);
