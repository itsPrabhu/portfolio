import { useState, type MouseEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/downloadResume';

export function Footer() {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  const handleDownloadResume = async () => {
    setDownloading(true);
    setDownloadError('');
    try {
      await downloadResumePdf();
    } catch (err) {
      setDownloadError(
        err instanceof Error ? err.message : 'Unable to download resume. Please try again.'
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleScrollTo = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const target = document.getElementById(targetId);
    if (target) {
      event.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${targetId}`);
    }
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-base font-bold text-[#0F172A]">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#64748B]">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          {downloadError && (
            <p role="alert" className="mt-2 text-xs font-medium text-rose-600">
              {downloadError}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#475569]">
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, 'about')}
            className="transition-colors hover:text-[#2563EB]"
          >
            About
          </a>
          <a
            href="#skills"
            onClick={(e) => handleScrollTo(e, 'skills')}
            className="transition-colors hover:text-[#2563EB]"
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={(e) => handleScrollTo(e, 'projects')}
            className="transition-colors hover:text-[#2563EB]"
          >
            Projects
          </a>
          <a
            href="#experience"
            onClick={(e) => handleScrollTo(e, 'experience')}
            className="transition-colors hover:text-[#2563EB]"
          >
            Experience
          </a>
          <button
            type="button"
            onClick={handleDownloadResume}
            disabled={downloading}
            className="transition-colors hover:text-[#2563EB] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {downloading ? 'Downloading...' : 'Download My Resume'}
          </button>
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, 'home')}
            className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
