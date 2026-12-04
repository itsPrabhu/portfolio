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
import { Reveal } from './components/Reveal';
import type { ProjectItem } from './data/portfolioData';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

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
    <div className="min-h-screen bg-white text-[#0F172A]">
      <Navbar activeSection={activeSection} />

      <main>
        <Reveal><Hero /></Reveal>
        <EditorialMarquee />
        <Reveal delay={0.04}><AboutSkillsSection /></Reveal>
        <Reveal delay={0.04}><ProjectsSection onSelectProject={setSelectedProject} /></Reveal>
        <Reveal delay={0.04}><ExperienceSection /></Reveal>
        <Reveal delay={0.04}><ContactSection /></Reveal>
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
