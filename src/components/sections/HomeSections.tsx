import type { HomeSection } from "@/lib/content/home";
import { opensOnRoad, sectionNumber } from "@/lib/content/home";
import { Clients } from "./Clients";
import { Compare } from "./Compare";
import { ContactCall } from "./ContactCall";
import { Faq } from "./Faq";
import { Gallery } from "./Gallery";
import { Gear } from "./Gear";
import { Graphics } from "./Graphics";
import { Instagram } from "./Instagram";
import { Method } from "./Method";
import { Projects } from "./Projects";
import { Road } from "./Road";
import { Services } from "./Services";
import { TextBlock } from "./TextBlock";
import { VideoFeature } from "./VideoFeature";

/** Props of {@link HomeSections}. */
export interface HomeSectionsProps {
  readonly sections: readonly HomeSection[];
}

/**
 * Sections of the home page after the film, in the order given, each numbered after the
 * film chapters.
 */
export function HomeSections({ sections }: HomeSectionsProps) {
  const afterFilm = opensOnRoad(sections);
  return sections.map((section, index) => {
    const number = sectionNumber(index);
    switch (section.kind) {
      case "road":
        return <Road key={section.key} section={section} number={number} afterFilm={afterFilm && index === 0} />;
      case "video":
        return <VideoFeature key={section.key} section={section} number={number} />;
      case "gallery":
        return <Gallery key={section.key} section={section} number={number} />;
      case "text":
        return <TextBlock key={section.key} section={section} number={number} />;
      case "projects":
        return <Projects key={section.key} section={section} number={number} />;
      case "graphics":
        return <Graphics key={section.key} section={section} number={number} />;
      case "compare":
        return <Compare key={section.key} section={section} number={number} />;
      case "services":
        return <Services key={section.key} section={section} number={number} />;
      case "method":
        return <Method key={section.key} section={section} number={number} />;
      case "clients":
        return <Clients key={section.key} section={section} number={number} />;
      case "instagram":
        return <Instagram key={section.key} section={section} number={number} />;
      case "gear":
        return <Gear key={section.key} section={section} number={number} />;
      case "faq":
        return <Faq key={section.key} section={section} number={number} />;
      case "contact":
        return <ContactCall key={section.key} section={section} number={number} />;
    }
  });
}
