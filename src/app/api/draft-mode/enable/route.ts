import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client, readToken } from "@/sanity/client";

const enable = defineEnableDraftMode({ client: client.withConfig({ token: readToken }) });

/**
 * Called by the studio's preview: checks the one-time secret Sanity sends, then turns
 * draft mode on and opens the page asked for. Refused while no read token is set.
 */
export async function GET(request: Request): Promise<Response> {
  if (!readToken) {
    return new Response("Aperçu non configuré : ajoutez SANITY_API_READ_TOKEN (jeton Viewer de Sanity).", {
      status: 500,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  return enable.GET(request);
}
