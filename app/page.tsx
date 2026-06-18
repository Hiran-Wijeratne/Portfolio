import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Services";
import Certifications from "@/components/sections/Certifications";
import Technologies from "@/components/sections/Technologies";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Nav from "@/components/Nav";
import { siteConfig } from "@/content.config";

const BirdScene = dynamic(() => import("@/components/three/BirdScene"), {
  ssr: false,
});

const WingTransition = dynamic(() => import("@/components/three/WingTransition"), {
  ssr: false,
});

const LoadingScreen = dynamic(() => import("@/components/LoadingScreen"), {
  ssr: false,
});

const { about, services, projects, experience, education, technologies, skills, certifications } = siteConfig;

export default function Home() {
  return (
    <main className="pb-0 mb-0">
      <LoadingScreen />
      <BirdScene />
      <Nav />
      <Hero />
      {about.enabled        && <About />}
      {services.enabled     && <Services />}
      {(services.enabled || projects.enabled) && <WingTransition />}
      {projects.enabled     && <Projects />}
      {experience.enabled   && <Experience />}
      {education.enabled    && <Education />}
      {technologies.enabled && <Technologies />}
      {skills.enabled       && <Skills />}
      {certifications.enabled && <Certifications />}
      <Contact />
    </main>
  );
}
