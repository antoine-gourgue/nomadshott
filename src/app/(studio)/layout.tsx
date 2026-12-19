/**
 * Root layout of the studio, apart from the site's (no site styles, fonts or header).
 */
export default function StudioLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
