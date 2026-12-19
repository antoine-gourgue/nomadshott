/** A review written by a real client. */
export interface Review {
  readonly quote: string;
  /** First name and organisation, as the client agreed to be named. */
  readonly author: string;
  readonly project: string;
}

/** Real clients' names, shown as text (none until the client lists them). */
export const CLIENTS: readonly string[] = [];

/** Real reviews, text only, never with a face (none until the client provides them). */
export const REVIEWS: readonly Review[] = [];

/** Number of review slots shown while no review exists. */
export const REVIEW_SLOTS = 3;
