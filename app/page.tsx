import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Transition from "@/components/sections/Transition";
import Certifications from "@/components/sections/Certifications";
import Technologies from "@/components/sections/Technologies";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import Nav from "@/components/Nav";

const BirdScene = dynamic(() => import("@/components/three/BirdScene"), {
  ssr: false,
});

export default function Home() {
  return (
    <main>
      <BirdScene />
      <Nav />
      <Hero />
      <About />
      <Services />
      <Transition />
      <Projects />
      <Certifications />
      <Technologies />
      <Experience />
      <Education />
      <Contact />
    </main>
  );
}
