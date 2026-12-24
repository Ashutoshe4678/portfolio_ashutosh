import ContactFooter from "./components/ContactFooter";
import CredentialsSection from "./components/CredentialsSection";
import ExperienceSection from "./components/ExperienceSection";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";

export default function App() {
  return (
    <div className="bg-grid-pattern min-h-screen bg-[#07090f] text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <CredentialsSection />
      </main>
      <ContactFooter />
    </div>
  );
}
