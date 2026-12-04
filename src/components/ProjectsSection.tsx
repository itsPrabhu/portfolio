import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { InteractiveTilt } from './InteractiveTilt';
import { PROJECTS, type ProjectFilter, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: ProjectFilter[] = ['All', 'Full-Stack', 'AI & NLP', 'Python & Docker'];

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  index: number;
}

function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <InteractiveTilt className="h-full" maxTilt={3.5}>
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.48, delay: prefersReducedMotion ? 0 : index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      className="project-card group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-[0_6px_28px_-12px_rgba(15,23,42,0.08)] transition-[border-color,box-shadow] duration-300 hover:border-[#BFDBFE] hover:shadow-[0_22px_44px_-16px_rgba(37,99,235,0.16)]"
    >
      {/* Existing Project Illustration */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open details for ${project.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFF6FF] text-left cursor-pointer"
      >
        {!imgFailed ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFF6FF] via-white to-[#DBEAFE] p-6 text-center">
            <Layers className="h-8 w-8 text-[#2563EB]" aria-hidden="true" />
            <p className="mt-3 font-display text-base font-semibold text-[#0F172A]">
              {project.title}
            </p>
          </div>
        )}

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blue-900/15 via-transparent to-blue-100/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div
          aria-hidden="true"
          className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-[#0F172A] shadow-sm backdrop-blur-sm transition-colors duration-150 group-hover:bg-[#2563EB] group-hover:text-white"
        >
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-[#2563EB]">
          {project.categoryLabel}
        </p>

        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left cursor-pointer focus-visible:outline-none"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
          {project.summary}
        </p>

        {/* Technology Badges */}
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-1 text-xs font-medium text-[#1D4ED8]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Dedicated View Details Button */}
        <div className="mt-auto pt-6">
          <motion.button
            type="button"
            onClick={() => onSelect(project)}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.45)] transition-[background-color,box-shadow] duration-200 hover:bg-[#1D4ED8] hover:shadow-[0_12px_22px_-8px_rgba(37,99,235,0.55)] cursor-pointer whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </motion.article>
    </InteractiveTilt>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filters.includes(activeFilter));

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading + Interactive Filter Tabs */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#2563EB]">Featured Projects</p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Full-stack web platforms, analytics, and workflow software.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by technology focus"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-[#F8FAFF] p-1.5"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-[#475569] hover:bg-white hover:text-[#1D4ED8]'
                  }`}
                >
                  {filter === 'All' ? 'All Projects' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Three Balanced Project Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
