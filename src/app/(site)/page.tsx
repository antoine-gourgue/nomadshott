import { FilmScene } from "@/components/film/FilmScene";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProgressBar } from "@/components/layout/ProgressBar";
import { HomeSections } from "@/components/sections/HomeSections";
import { opensOnRoad } from "@/lib/content/home";
import { getHomeSections } from "@/lib/content/source";

/**
 * Home page: the gear film scrubbed by the scroll, then the home sections in their order
 * (from the back office once it is set up).
 */
export default async function Home() {
  const sections = await getHomeSections();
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
