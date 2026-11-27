import { Navbar } from "../components/sections/Navbar";
import { HeroSection } from "../components/sections/HeroSection";
import { ExperienceSection } from "../components/sections/ExperienceSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { TechnologiesSection } from "../components/sections/TechnologiesSection";
import { EducationSection } from "../components/sections/EducationSection";
import { GetInTouchSection } from "../components/sections/GetInTouchSection";
import { Footer } from "../components/sections/Footer";

export default function Home() {
  return (
    <div id="top" className="min-h-screen font-sans max-w-[1080px] mx-auto px-4 md:px-6 pt-3 md:pt-5 pb-12">
      <Navbar />
      <main className="space-y-20 md:space-y-28 [&_section_h2]:scroll-mt-24">
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <TechnologiesSection />
        <EducationSection />
        <GetInTouchSection />
      </main>
      <div className="mt-20 md:mt-28">
        <Footer />
      </div>
    </div>
  );
}
