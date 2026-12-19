import { FilmScene } from "@/components/film/FilmScene";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProgressBar } from "@/components/layout/ProgressBar";
import { ContactCall } from "@/components/sections/ContactCall";
import { Gear } from "@/components/sections/Gear";

/**
 * Home page: the gear film scrubbed by the scroll, then the gear list and the call to contact.
 */
export default function Home() {
  return (
    <>
      <ProgressBar />
      <Header />
      <main>
        <FilmScene />
        <Gear />
        <ContactCall />
      </main>
      <Footer />
    </>
  );
}
