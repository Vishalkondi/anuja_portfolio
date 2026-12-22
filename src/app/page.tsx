import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Process from "@/components/Process";
import ScrollProgress from "@/components/ScrollProgress";
import Spotlight from "@/components/Spotlight";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Spotlight />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Process />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
