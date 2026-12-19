import Link from "next/link";
import { getSiteIdentity } from "@/lib/content/source";

const LINK = "underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-fg";

/**
 * Minimal black footer: name, crafts, city and links.
 */
export async function Footer() {
  const site = await getSiteIdentity();
  return (
    <footer className="border-t border-line px-(--gutter) py-10 text-[13px] text-fg-muted">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="m-0 text-[15px] font-black tracking-[0.02em] text-fg">NOMADSHOTT</p>
          <p className="mt-1 mb-0">Photo, vidéo, graphisme · {site.city}</p>
        </div>
        <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
          <li>
            <a
              href={`https://www.instagram.com/${site.instagram}/`}
              className={LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram @{site.instagram}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className={LINK}>
              {site.email}
            </a>
          </li>
          <li>
            <Link href="/contact" className={LINK}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
