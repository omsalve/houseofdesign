import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Friends } from "@/components/sections/Friends";
import { Manifesto } from "@/components/sections/Manifesto";
import { Work } from "@/components/sections/Work";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Notes } from "@/components/sections/Notes";
import { Invitation } from "@/components/sections/Invitation";
import { PageMotion } from "@/components/motion/PageMotion";

export default function Home() {
  return (
    <div data-page>
      <Preloader />
      <Header />
      <main id="main">
        <span id="top" />
        <Hero />
        <Friends />
        <Manifesto />
        <Work />
        <Services />
        <Process />
        <Notes />
        <Invitation />
      </main>
      <Footer />
      <PageMotion />
    </div>
  );
}
