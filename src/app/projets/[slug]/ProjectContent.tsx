import Link from "next/link";
import { notFound } from "next/navigation";
import { MediaFrame } from "@/components/media/MediaFrame";
import { findProject, nextProject } from "@/lib/content/projects";

const MISSING = "à fournir";

/** Props of {@link ProjectContent}. */
export interface ProjectContentProps {
  readonly params: PageProps<"/projets/[slug]">["params"];
}

/**
 * Body of a project page: title, facts, film or full-width gallery, gear used and the
 * next project. Reads the route params, so it renders inside the page's Suspense boundary.
 */
export async function ProjectContent({ params }: ProjectContentProps) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  const next = nextProject(slug);
  const facts = [
    ["Métier", project.craft],
    ["Client", project.client ?? MISSING],
    ["Année", project.year ?? MISSING],
    ["Rôle", project.role ?? MISSING],
  ] as const;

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
        <p className="mt-6 mb-0 text-[15px] text-fg-muted">
          Tourné avec {project.gear.length > 0 ? project.gear.join(", ") : MISSING}.
        </p>

        {project.video && (
          <div className="relative mt-14 aspect-video w-full overflow-hidden bg-black">
            {project.video.src === null ? (
              <MediaFrame
                photo={{ src: null, alt: "", brief: project.video.brief, width: 16, height: 9 }}
                sizes="100vw"
                label="Film"
              />
            ) : (
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src={project.video.src}
                poster={project.video.poster ?? undefined}
                controls
                preload="none"
                playsInline
              />
            )}
          </div>
        )}

        <ul className="m-0 mt-5 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
          {project.gallery.map((photo, i) => (
            <li
              key={`${project.slug}-${i}`}
              className={`relative overflow-hidden ${photo.width >= photo.height ? "md:col-span-2" : ""}`}
              style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
            >
              <MediaFrame
                photo={photo}
                sizes={photo.width >= photo.height ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                label={`Image ${String(i + 1).padStart(2, "0")}`}
              />
            </li>
          ))}
        </ul>

        {next && (
          <Link href={`/projets/${next.slug}`} className="group mt-[clamp(80px,12vh,140px)] block border-t border-line pt-8">
            <span className="text-[12px] font-bold tracking-[0.14em] text-fg-muted uppercase">Projet suivant</span>
            <span className="mt-3 block text-[clamp(40px,6vw,96px)] leading-[0.9] font-black tracking-[-0.04em] uppercase underline-offset-8 group-hover:underline">
              {next.title}
            </span>
          </Link>
        )}
    </>
  );
}
