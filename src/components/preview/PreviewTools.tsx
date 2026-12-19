import { draftMode } from "next/headers";
import { PreviewRefresh } from "./PreviewRefresh";

/**
 * While the preview is open: the live link with the studio and a button to leave it.
 * Nothing for visitors.
 */
export async function PreviewTools() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  return (
    <>
      <PreviewRefresh />
      <a
        href="/api/draft-mode/disable"
        className="fixed right-4 bottom-4 z-50 bg-fg px-4 py-2.5 text-[12px] font-bold tracking-[0.08em] text-black uppercase"
      >
        Quitter l&apos;aperçu
      </a>
    </>
  );
}
