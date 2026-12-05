import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Work from "@/components/Work";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Recognition from "@/components/Recognition";
import Beyond from "@/components/Beyond";
import Contact from "@/components/Contact";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Recognition />
        <Skills />
        <Beyond />
      </main>
      <Contact />
    </>
  );
}
