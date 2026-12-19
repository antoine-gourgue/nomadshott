import { FilmScene } from "@/components/film/FilmScene";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProgressBar } from "@/components/layout/ProgressBar";
import { HomeSections } from "@/components/sections/HomeSections";
import { LOCAL_HOME, opensOnRoad } from "@/lib/content/home";

/**
 * Home page: the gear film scrubbed by the scroll, then the home sections in their order.
 */
export default function Home() {
  const sections = LOCAL_HOME;
  return (
    <>
      <ProgressBar />
      <Header />
      <main>
        <FilmScene closesOnLens={opensOnRoad(sections)} />
        <HomeSections sections={sections} />
      </main>
      <Footer />
    </>
  );
}
