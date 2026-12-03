import { useEffect, useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_PDF_PATH = '/Prabhuram_B_Resume.pdf';

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [pdfNotice, setPdfNotice] = useState('');

  useEffect(() => {
    if (!open) return;
    setPdfNotice('');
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
  }, [open, onClose]);

  if (!open) return null;

  const allSkills = SKILL_GROUPS[0].items.map((item) => item.name);

  const handleDownloadPdf = async () => {
    setPdfNotice('');
    try {
      const response = await fetch(RESUME_PDF_PATH, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = RESUME_PDF_PATH;
        link.download = 'Prabhuram_B_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
    } catch {
      // Fall through to notice if PDF is not yet uploaded
    }
    setPdfNotice('Upload Prabhuram_B_Resume.pdf to the public/ folder to enable direct PDF download, or use Print / PDF.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040812]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-400/20 bg-[#0B1224] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Actions Header */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 bg-[#0B1224]/95 px-6 py-4 backdrop-blur-sm">
          <p className="text-sm font-semibold text-white">Resume — {PROFILE.fullName}</p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#101A33] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#2E86FF]/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5 text-[#5CA2FF]" aria-hidden="true" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2E86FF] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D73ED] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-400/20 text-slate-300 transition-colors hover:bg-[#172342] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {pdfNotice && (
          <div className="border-b border-slate-400/15 bg-[#101A33] px-6 py-3 text-xs text-slate-200">
            {pdfNotice}
          </div>
        )}

        {/* Printable Resume Sheet */}
        <div id="printable-resume" className="space-y-7 p-6 sm:p-8">
          <div className="border-b border-slate-400/15 pb-6">
            <h2
              id="resume-modal-title"
              className="font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {PROFILE.fullName}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#5CA2FF]">
              {PROFILE.role} · {PROFILE.subRole}
            </p>
            <p className="mt-2 font-mono text-xs text-[#94A3B8]">
              {PROFILE.location} · {PROFILE.email} · {PROFILE.phone}
            </p>
            <p className="mt-1 font-mono text-xs text-[#94A3B8]">
              {PROFILE.githubHandle} · {PROFILE.linkedinHandle} · {PROFILE.hackerrankHandle}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Education</h3>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <p className="font-semibold text-slate-100">
                {PROFILE.education.degree} — <span className="text-[#A78BFA]">{PROFILE.education.institution}</span>
              </p>
              <span className="font-mono text-xs text-[#5CA2FF] tabular-nums">
                CGPA: {PROFILE.education.cgpa}
              </span>
            </div>
          </div>

          {/* Internships */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Internships</h3>
            <div className="mt-3 space-y-3">
              {EXPERIENCES.filter((e) => e.type === 'Internship').map((item) => (
                <div key={item.index}>
                  <p className="text-sm font-semibold text-white">
                    {item.organization} — <span className="text-[#A78BFA]">{item.role}</span>
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#B6C2D9]">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Projects</h3>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{project.title}</p>
                    <span className="font-mono text-xs text-[#5CA2FF]">
                      {project.stack.join(' · ')}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#B6C2D9]">
                    {project.features.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Skills</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#B6C2D9]">
              {allSkills.join(' · ')}
            </p>
          </div>

          {/* Achievements */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Achievements</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[#B6C2D9]">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.index}>
                  <span className="font-semibold text-white">{item.recognition}</span> – {item.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Certifications</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-[#B6C2D9]">
              {CERTIFICATIONS.map((cert) => (
                <li key={`${cert.issuer}-${cert.title}`}>
                  <span className="font-semibold text-white">{cert.title}</span> ({cert.issuer}
                  {cert.note ? ` · ${cert.note}` : ''})
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-display text-base font-semibold text-white">Languages</h3>
            <p className="mt-1.5 text-xs text-[#B6C2D9]">{PROFILE.languages.join(' · ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
