import { videoEmbed } from "@/lib/media/embed";
import type { HomeSection } from "./home";
import type { Photo, Video } from "./media";
import type { Project } from "./projects";

/** A photo whose file exists. */
export type ShownPhoto = Photo & { readonly src: string };

/** Whether `photo` has a file to show. */
export function hasPhoto(photo: Photo | null | undefined): photo is ShownPhoto {
  return photo !== null && photo !== undefined && photo.src !== null;
}

/** Whether `video` has a Vimeo or YouTube link the player can read. */
export function isPlayable(video: Video | null | undefined): video is Video {
  return typeof video?.url === "string" && videoEmbed(video.url) !== null;
}

const filled = (value: string): boolean => value.trim() !== "";

/** A project as visitors see it: only the photos that exist, its video only when it plays. */
export function visibleProject(project: Project): Project {
  return {
    ...project,
    gear: project.gear.filter(filled),
    gallery: project.gallery.filter(hasPhoto),
    video: isPlayable(project.video) ? project.video : null,
  };
}

/**
 * The home sections as visitors see them: missing photos, unreadable videos and empty
 * entries left out, and every section with nothing left to show removed. What is still
 * missing is only flagged in the studio.
 */
export function visibleSections(sections: readonly HomeSection[]): HomeSection[] {
  return sections.flatMap((section) => {
    const visible = visibleSection(section);
    return visible ? [visible] : [];
  });
}

/** One section as visitors see it, or null when nothing of it can be shown. */
function visibleSection(section: HomeSection): HomeSection | null {
  const kept = <T>(items: readonly T[], keep: (item: T) => boolean): readonly T[] | null => {
    const left = items.filter(keep);
    return left.length > 0 ? left : null;
  };
  switch (section.kind) {
    case "road": {
      const scenes = kept(section.scenes, (scene) => hasPhoto(scene.photo));
      return scenes && { ...section, scenes };
    }
    case "video":
      return isPlayable(section.video) ? section : null;
    case "gallery": {
      const photos = kept(section.photos, hasPhoto);
      return photos && { ...section, photos };
    }
    case "text": {
      const paragraphs = section.paragraphs.filter(filled);
      return paragraphs.length > 0 || filled(section.texts.title) ? { ...section, paragraphs } : null;
    }
    case "projects": {
      const projects = kept(section.projects.map(visibleProject), () => true);
      return projects && { ...section, projects };
    }
    case "graphics": {
      const works = kept(section.works, (work) => hasPhoto(work.image));
      return works && { ...section, works };
    }
    case "compare":
      return hasPhoto(section.comparison.before) && hasPhoto(section.comparison.after) ? section : null;
    case "services": {
      const services = kept(section.services, (service) => filled(service.craft));
      return services && { ...section, services };
    }
    case "method": {
      const steps = kept(section.steps, (step) => filled(step.title));
      return steps && { ...section, steps };
    }
    case "clients": {
      const clients = section.clients.filter(filled);
      const reviews = section.reviews.filter((review) => filled(review.quote));
      return clients.length > 0 || reviews.length > 0 ? { ...section, clients, reviews } : null;
    }
    case "instagram": {
      const posts = kept(section.posts, hasPhoto);
      return posts && { ...section, posts };
    }
    case "gear": {
      const groups = section.groups
        .map((group) => ({ ...group, items: group.items.filter((item) => filled(item.name)) }))
        .filter((group) => group.items.length > 0);
      const software = section.software.filter(filled);
      return groups.length > 0 || software.length > 0 ? { ...section, groups, software } : null;
    }
    case "faq": {
      const entries = kept(section.entries, (entry) => filled(entry.question) && filled(entry.answer));
      return entries && { ...section, entries };
    }
    case "contact":
      return section;
  }
}
