import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { CONTENT_TAG } from "@/lib/content/source";

/**
 * Webhook the studio calls on every publication (signed with `SANITY_REVALIDATE_SECRET`):
 * drops the cached content so the next visit reads the new version, with no stale page
 * served in between.
 */
export async function POST(request: NextRequest): Promise<Response> {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ message: "Webhook non configuré." }, { status: 500 });
  const { isValidSignature, body } = await parseBody<{ _type?: string }>(request, secret, true);
  if (!isValidSignature) return Response.json({ message: "Signature invalide." }, { status: 401 });
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ revalidated: true, type: body?._type ?? null });
}
