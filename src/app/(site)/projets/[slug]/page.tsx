import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { getProject, getProjects } from "@/lib/content/source";
import { ProjectContent } from "./ProjectContent";

/**
 * One static page per project of the grid.
 */
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await getProjects()).map((project) => ({ slug: project.slug }));
}

/**
 * Title and description of a project page.
 */
export async function generateMetadata({ params }: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) return {};
  const { project } = found;
  return {
    title: `${project.title} — nomadshott`,
    description: project.summary,
  };
}

/**
 * Project page: the shared shell (header, frame, footer) and the project itself, which
 * depends on the URL and streams inside its own boundary.
 */
export default function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  return (
    <>
      <Header />
      <main className="px-(--gutter) pt-[clamp(112px,16vh,160px)] pb-[clamp(96px,14vh,160px)]">
        <Suspense fallback={<div className="min-h-svh" />}>
          <ProjectContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
