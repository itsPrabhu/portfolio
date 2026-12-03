import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Github, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040812]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-400/20 bg-[#0B1224] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-400/15 bg-[#0B1224]/95 px-6 py-4 backdrop-blur-sm">
          <p className="text-xs font-medium text-[#5CA2FF]">
            {project.categoryLabel}
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/20 text-slate-200 transition-colors hover:bg-[#172342] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* High-Resolution Concept Illustration */}
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#101A33]">
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B132B] via-[#131C3A] to-[#211340] p-8 text-center">
              <Layers className="h-10 w-10 text-[#5CA2FF]" aria-hidden="true" />
              <p className="mt-3 font-display text-xl font-semibold text-white">
                {project.title}
              </p>
              <p className="mt-1 text-sm text-slate-300">{project.subtitle}</p>
            </div>
          )}
        </div>
        <div className="border-b border-slate-400/12 bg-[#060B18]/70 px-6 py-2.5 text-xs text-[#94A3B8]">
          Concept illustration · Visual overview of system architecture and workflow
        </div>

        {/* Project Details Content */}
        <div className="p-6 sm:p-8">
          <h2
            id="project-modal-title"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {project.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B6C2D9]">
            {project.summary}
          </p>

          {/* Key Features & Architecture */}
          <div className="mt-8 grid grid-cols-1 gap-8 border-y border-slate-400/15 py-7 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="font-display text-base font-semibold text-white">
                01. Core Features
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#B6C2D9]">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-2 h-1 w-3 shrink-0 bg-[#2E86FF]" />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <h3 className="font-display text-base font-semibold text-white">
                02. Technical Stack
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-[#B6C2D9]">
                {project.workflowNote}
              </p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-[#5CA2FF]">
                {project.stack.join(' · ')}
              </p>
            </div>
          </div>

          {/* Action Row & Project Navigation */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2E86FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D73ED] whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View GitHub Profile</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-[#101A33] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-[#101A33] hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
