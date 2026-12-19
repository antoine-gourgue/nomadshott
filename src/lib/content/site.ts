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
  /** Address that receives the contact requests. */
  readonly email: string;
}

/**
 * Identity of nomadshott. City, reply delay and e-mail (the one shown on his current
 * site) to confirm with the client.
 */
export const SITE = {
  name: "nomadshott",
  instagram: "nomadshott",
  city: "Biarritz",
  replyDelay: "48 h",
  email: "mppics64@gmail.com",
} as const satisfies SiteIdentity;

/** Public URL of the Instagram profile. */
export const INSTAGRAM_URL = `https://www.instagram.com/${SITE.instagram}/`;
