import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { PreviewTools } from "@/components/preview/PreviewTools";
import "./globals.css";

const schibsted = localFont({
  src: "../../fonts/schibsted-grotesk-variable.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--font-schibsted",
});

export const metadata: Metadata = {
  title: "nomadshott — photographe, vidéaste, graphiste",
  description:
    "Portfolio de nomadshott : photographie, vidéo et graphisme.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

/**
 * Root layout shared by every route, with the preview tools while the studio previews.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={schibsted.variable}>
      <body>
        {children}
        <Suspense fallback={null}>
          <PreviewTools />
        </Suspense>
      </body>
    </html>
  );
}
