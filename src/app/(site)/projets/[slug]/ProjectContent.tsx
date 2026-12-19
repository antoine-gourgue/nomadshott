import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoGallery } from "@/components/media/PhotoGallery";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { getProject } from "@/lib/content/source";

/** Props of {@link ProjectContent}. */
export interface ProjectContentProps {
  readonly params: PageProps<"/projets/[slug]">["params"];
}

/**
 * Body of a project page: title, the facts that are known, film, gallery, gear used and
 * the next project. Reads the route params, so it renders inside the page's Suspense boundary.
 */
export async function ProjectContent({ params }: ProjectContentProps) {
  const { slug } = await params;
  const found = await getProject(slug);
  if (!found) notFound();
  const { project, next } = found;
  const facts = (
    [
      ["Métier", project.craft],
      ["Client", project.client],
      ["Année", project.year],
      ["Rôle", project.role],
    ] satisfies (readonly [string, string | null])[]
  ).filter((fact): fact is [string, string] => fact[1] !== null);

  return (
    <>
      <Link
        href="/#projets"
        className="text-[13px] text-fg-muted underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-fg"
      >
        Tous les projets
      </Link>
      <h1 className="mt-8 mb-0 text-[clamp(56px,9vw,150px)] leading-[0.86] font-black tracking-[-0.045em] uppercase">
        {project.title}
      </h1>
      <p className="mt-6 mb-0 max-w-[52ch] text-[19px] text-fg-muted">{project.summary}</p>

      <dl className="mt-12 mb-0 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 md:grid-cols-4">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt className="text-[12px] font-bold tracking-[0.14em] text-fg-muted uppercase">{term}</dt>
            <dd className="m-0 mt-2 text-[19px] font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {project.gear.length > 0 && (
        <p className="mt-6 mb-0 text-[15px] text-fg-muted">Tourné avec {project.gear.join(", ")}.</p>
      )}

      {project.video && (
        <div className="mt-14">
          <VideoPlayer video={project.video} title={project.title} />
        </div>
      )}

      {project.gallery.length > 0 && (
        <div className="mt-5">
          <PhotoGallery photos={project.gallery} id={project.slug} />
        </div>
      )}

      {next && (
        <Link
          href={`/projets/${next.slug}`}
          className="group mt-[clamp(80px,12vh,140px)] block border-t border-line pt-8"
        >
          <span className="text-[12px] font-bold tracking-[0.14em] text-fg-muted uppercase">Projet suivant</span>
          <span className="mt-3 block text-[clamp(40px,6vw,96px)] leading-[0.9] font-black tracking-[-0.04em] uppercase underline-offset-8 group-hover:underline">
            {next.title}
          </span>
        </Link>
      )}
    </>
  );
}
