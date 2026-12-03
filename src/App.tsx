import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EditorialMarquee } from './components/EditorialMarquee';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';
import type { ProjectItem } from './data/portfolioData';

const SECTION_IDS = ['about', 'projects', 'skills', 'experience', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.35, 0.6]
      }
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#060B18] text-[#EEF2FA]">
      <Navbar activeSection={activeSection} />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <EditorialMarquee />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <AboutSkillsSection onOpenResume={() => setResumeOpen(true)} />
        <ExperienceSection />
        <ContactSection />
      </main>

      <Footer onOpenResume={() => setResumeOpen(true)} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
