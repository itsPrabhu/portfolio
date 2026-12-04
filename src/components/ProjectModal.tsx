import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Github, Layers, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  return (
    <AnimatePresence initial={false}>
      {project && (
        <ProjectModalContent
          key="project-modal"
          project={project}
          onClose={onClose}
          onSelectProject={onSelectProject}
        />
      )}
    </AnimatePresence>
  );
}

interface ProjectModalContentProps {
  project: ProjectItem;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectModalContent({ project, onClose, onSelectProject }: ProjectModalContentProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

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

  const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 10, scale: prefersReducedMotion ? 1 : 0.99 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <p className="text-xs font-semibold text-[#2563EB]">
            {project.categoryLabel}
          </p>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#475569] transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#2563EB] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Existing Project Illustration */}
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFF6FF]">
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFF6FF] via-white to-[#DBEAFE] p-8 text-center">
              <Layers className="h-10 w-10 text-[#2563EB]" aria-hidden="true" />
              <p className="mt-3 font-display text-xl font-semibold text-[#0F172A]">
                {project.title}
              </p>
              <p className="mt-1 text-sm text-[#475569]">{project.subtitle}</p>
            </div>
          )}
        </div>
        <div className="border-b border-slate-200/80 bg-[#F8FAFF] px-6 py-2.5 text-xs text-[#64748B]">
          Concept illustration · Visual overview of system architecture and workflow
        </div>

        {/* Project Details Content */}
        <div className="p-6 sm:p-8">
          <h2
            id="project-modal-title"
            className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {project.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            {project.summary}
          </p>

          {/* Key Features & Architecture */}
          <div className="mt-8 grid grid-cols-1 gap-8 border-y border-slate-200/80 py-7 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                01. Core Features
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#475569]">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-3 shrink-0 rounded-full bg-[#2563EB]"
                    />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                02. Technical Stack
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-[#475569]">
                {project.workflowNote}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#1D4ED8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Row & Project Navigation */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View GitHub Profile</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#334155] transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
