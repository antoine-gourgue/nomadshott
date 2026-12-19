/** Public identity of the site, shown in the header, the contact call and the footer. */
export interface SiteIdentity {
  /** Name as written on the site. */
  readonly name: string;
  /** Instagram handle, without the at sign. */
  readonly instagram: string;
  /** Home base shown in the footer. */
  readonly city: string;
  /** Usual reply delay shown under the contact call. */
  readonly replyDelay: string;
}

/** Identity of nomadshott (city and reply delay to confirm with the client). */
export const SITE = {
  name: "nomadshott",
  instagram: "nomadshott",
  city: "Biarritz",
  replyDelay: "48 h",
} as const satisfies SiteIdentity;

/** Public URL of the Instagram profile. */
export const INSTAGRAM_URL = `https://www.instagram.com/${SITE.instagram}/`;
