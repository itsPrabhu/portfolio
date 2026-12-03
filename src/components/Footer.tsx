import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export function Footer({ onOpenResume }: FooterProps) {
  return (
    <footer className="border-t border-slate-400/15 bg-[#060B18] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#94A3B8]">
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#experience" className="transition-colors hover:text-white">
            Experience
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="transition-colors hover:text-white cursor-pointer"
          >
            Resume
          </button>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-[#5CA2FF] whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
