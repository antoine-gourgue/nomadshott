import { FilmScene } from "@/components/film/FilmScene";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProgressBar } from "@/components/layout/ProgressBar";
import { ContactCall } from "@/components/sections/ContactCall";
import { Gear } from "@/components/sections/Gear";
import { Projects } from "@/components/sections/Projects";
import { Road } from "@/components/sections/Road";
import { Showreel } from "@/components/sections/Showreel";

/**
 * Home page: the gear film scrubbed by the scroll, then the road scenes, the showreel,
 * the projects, the gear list and the call to contact.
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
        <Gear />
        <ContactCall />
      </main>
      <Footer />
    </>
  );
}
