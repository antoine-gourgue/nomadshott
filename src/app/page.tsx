import { FilmScene } from "@/components/film/FilmScene";
import { Header } from "@/components/layout/Header";
import { ProgressBar } from "@/components/layout/ProgressBar";

/**
 * Home page: the gear film scrubbed by the scroll.
 */
export default function Home() {
  return (
    <>
      <ProgressBar />
      <Header />
      <main>
        <FilmScene />
      </main>
    </>
  );
}
