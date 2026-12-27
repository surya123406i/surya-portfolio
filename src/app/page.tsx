import { Navbar } from "@/components/Navbar";
import { ScrollDotNav } from "@/components/ScrollDotNav";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <ScrollDotNav />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <ProcessSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
