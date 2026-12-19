import { FilmScene } from "@/components/film/FilmScene";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProgressBar } from "@/components/layout/ProgressBar";
import { Compare } from "@/components/sections/Compare";
import { Clients } from "@/components/sections/Clients";
import { ContactCall } from "@/components/sections/ContactCall";
import { Faq } from "@/components/sections/Faq";
import { Gear } from "@/components/sections/Gear";
import { Graphics } from "@/components/sections/Graphics";
import { Instagram } from "@/components/sections/Instagram";
import { Method } from "@/components/sections/Method";
import { Projects } from "@/components/sections/Projects";
import { Road } from "@/components/sections/Road";
import { Services } from "@/components/sections/Services";
import { Showreel } from "@/components/sections/Showreel";

/**
 * Home page: the gear film scrubbed by the scroll, then the road scenes, the showreel,
 * the projects, the graphic design, the before and after, the services, the method,
 * the clients, the Instagram mosaic, the gear list, the questions and the call to contact.
 */
export default function Home() {
  return (
    <>
      <ProgressBar />
      <Header />
      <main>
        <FilmScene />
        <Road />
        <Showreel />
        <Projects />
        <Graphics />
        <Compare />
        <Services />
        <Method />
        <Clients />
        <Instagram />
        <Gear />
        <Faq />
        <ContactCall />
      </main>
      <Footer />
    </>
  );
}
