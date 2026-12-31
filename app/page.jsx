import Hero from "../components/home/Hero";
import Reel from "../components/home/Reel";
import Lab from "../components/home/Lab";
import Services from "../components/home/Services";
import Studio from "../components/home/Studio";
import Process from "../components/home/Process";
import Industries from "../components/home/Industries";
import StudioNote from "../components/home/StudioNote";
import { site } from "../lib/site";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Reel />
      <Lab />
      <Services email={site.email} />
      <Studio />
      <Industries />
      <Process />
      <StudioNote />
    </main>
  );
}
