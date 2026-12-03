import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectFilter, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: ProjectFilter[] = ['All', 'Full-Stack', 'AI & NLP', 'Python & Docker'];

interface ProjectCardProps {
  project: ProjectItem;
  isFeaturedLayout: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, isFeaturedLayout, onSelect }: ProjectCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-400/15 bg-[#0B1224] transition-colors duration-200 hover:border-[#2E86FF]/45 ${
        isFeaturedLayout ? 'lg:col-span-2 lg:row-span-2' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="flex h-full flex-col text-left focus-visible:outline-none cursor-pointer"
      >
        {/* Visual Container */}
        <div
          className={`relative w-full overflow-hidden bg-[#101A33] ${
            isFeaturedLayout ? 'aspect-[16/10] lg:flex-1 lg:min-h-[300px]' : 'aspect-[4/3]'
          }`}
        >
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1224] via-[#131C3A] to-[#1D1339] p-6 text-center">
              <Layers className="h-8 w-8 text-[#5CA2FF]" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-white">
                {project.title}
              </p>
            </div>
          )}

          {/* Subtle top-right affordance icon on hover */}
          <div
            aria-hidden="true"
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#060B18]/80 text-slate-200 backdrop-blur-sm transition-colors duration-150 group-hover:bg-[#2E86FF] group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </div>
        </div>

        {/* Clean Unboxed Card Metadata & Title */}
        <div className="flex flex-col justify-between p-6">
          <div>
            <p className="text-xs font-medium text-[#5CA2FF]">
              {project.categoryLabel}
            </p>

            <h3
              className={`mt-2.5 font-display font-semibold tracking-tight text-white transition-colors group-hover:text-[#5CA2FF] ${
                isFeaturedLayout ? 'text-2xl sm:text-3xl' : 'text-xl'
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#B6C2D9]">
              {project.subtitle}
            </p>
          </div>

          <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-400/12 pt-4">
            <p className="truncate font-mono text-xs text-[#94A3B8]">
              {project.stack.join(' · ')}
            </p>
            <span className="text-xs font-semibold text-[#A78BFA] whitespace-nowrap shrink-0 group-hover:text-white transition-colors">
              View Details
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filters.includes(activeFilter));

  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading + Interactive Segmented Filter */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#A78BFA]">Selected Projects</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Full-stack web platforms, analytics, and workflow software.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by technology focus"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-400/15 bg-[#0B1224] p-1"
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
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2E86FF] text-white'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {filter === 'All' ? 'All Projects' : filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-First Bento Grid (Balanced 2-col feature + 2 stacked right cards) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              isFeaturedLayout={activeFilter === 'All' && index === 0}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
