"use client";

import { useRouter } from "next/navigation";
import { VisualEditing } from "next-sanity/visual-editing/client-component";

/** Wait before reading a change back, so the drafts are readable everywhere. */
const SETTLE_MS = 800;

/**
 * Link with the studio's preview: reloads the page's content whenever a document is
 * edited there, so the preview follows the typing.
 */
export function PreviewRefresh() {
  const router = useRouter();
  return (
    <VisualEditing
      refresh={() =>
        new Promise<void>((resolve) => {
          window.setTimeout(() => {
            router.refresh();
            resolve();
          }, SETTLE_MS);
        })
      }
    />
  );
}
