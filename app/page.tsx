import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import About from "@/components/about";
import Services from "@/components/services";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Certifications from "@/components/certifications";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import SectionTransition from "@/components/section-transition";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <SectionTransition>
          <About />
        </SectionTransition>
        <SectionTransition>
          <Services />
        </SectionTransition>
        <SectionTransition>
          <Projects />
        </SectionTransition>
        <SectionTransition>
          <Skills />
        </SectionTransition>
        <SectionTransition>
          <Certifications />
        </SectionTransition>
        <SectionTransition disableExit>
          <Contact />
        </SectionTransition>
      </main>
      <Footer />
    </>
  );
}
