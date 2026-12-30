import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { FocusSection } from "@/components/FocusSection";
import { AboutStackSection } from "@/components/AboutStackSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProjectsSection />
        <FocusSection />
        <AboutStackSection />
      </main>
      <ContactFooter />
    </div>
  );
}
