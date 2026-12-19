import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/** Leaves the preview: turns draft mode off and goes back to the published home page. */
export async function GET(): Promise<never> {
  (await draftMode()).disable();
  redirect("/");
}
