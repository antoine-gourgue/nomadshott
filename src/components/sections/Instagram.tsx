import { MediaFrame } from "@/components/media/MediaFrame";
import { INSTAGRAM_POSTS } from "@/lib/content/instagram";
import { INSTAGRAM_URL, SITE } from "@/lib/content/site";
import { SectionHeading } from "./SectionHeading";

/**
 * Instagram mosaic: square posts served by the site itself (no request to Instagram)
 * and a link to the profile.
 */
export function Instagram() {
  return (
    <section id="instagram" aria-labelledby="instagram-title" className="px-(--gutter) py-[clamp(96px,14vh,160px)]">
      <SectionHeading
        section="instagram"
        label="Instagram"
        title={`@${SITE.instagram}`}
        titleId="instagram-title"
        line="Les tournages en cours, publiés au fil de la route."
      />
      <ul className="m-0 mt-12 grid list-none grid-cols-3 gap-1 p-0 md:gap-2">
        {INSTAGRAM_POSTS.map((post, i) => (
          <li key={i} className="relative aspect-square overflow-hidden">
            <MediaFrame
              photo={post}
              sizes="(min-width: 768px) 33vw, 33vw"
              label={`Post ${String(i + 1).padStart(2, "0")}`}
              imageClassName="transition-[scale] duration-700 hover:scale-[1.03]"
            />
          </li>
        ))}
      </ul>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex h-[52px] items-center bg-fg px-7 text-[13px] font-bold tracking-[0.08em] text-black uppercase transition-colors duration-200 hover:bg-white"
      >
        Suivre sur Instagram
      </a>
    </section>
  );
}
