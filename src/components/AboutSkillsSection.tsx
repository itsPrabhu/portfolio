import { useState } from 'react';
import { Download } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/downloadResume';

export function AboutSkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  const activeGroup =
    SKILL_GROUPS.find((group) => group.id === activeGroupId) ?? SKILL_GROUPS[0];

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

  return (
    <>
      {/* About, Education & Languages Section */}
      <section id="about" className="border-t border-slate-400/12 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Biography */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#5CA2FF]">About</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Building dependable software from academic foundations to full-stack web apps.
              </h2>

              <div className="mt-6 space-y-5 text-base leading-relaxed text-[#B6C2D9]">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-400/15 pt-6">
                <div>
                  <p className="text-xs text-[#94A3B8]">Location</p>
                  <p className="mt-1 text-sm font-semibold text-white">{PROFILE.location}</p>
                </div>
                <div aria-hidden="true" className="h-8 w-px bg-slate-400/15" />
                <div>
                  <p className="text-xs text-[#94A3B8]">Languages</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {PROFILE.languages.join(' · ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  disabled={downloading}
                  className="ml-auto inline-flex items-center gap-2 rounded-lg border border-slate-400/20 bg-[#0B1224] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#2E86FF]/50 hover:text-white disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-[#5CA2FF]" aria-hidden="true" />
                  <span>{downloading ? 'Downloading...' : 'Download My Resume'}</span>
                </button>
              </div>

              {downloadError && (
                <p role="alert" className="mt-3 text-xs font-medium text-rose-400">
                  {downloadError}
                </p>
              )}
            </div>

            {/* Education & Developer Profiles */}
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#A78BFA]">Education & Profiles</p>
              <div className="mt-6 divide-y divide-slate-400/15 border-y border-slate-400/15">
                <div className="py-6 first:pt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {PROFILE.education.degree}
                    </h3>
                    <span className="font-mono text-sm font-semibold text-[#5CA2FF] tabular-nums whitespace-nowrap shrink-0">
                      CGPA {PROFILE.education.cgpa}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#A78BFA]">
                    {PROFILE.education.institution}
                  </p>
                  <p className="mt-2 text-sm text-[#B6C2D9]">
                    Academic Excellence — Top 2 in Academics · ISTE Executive Member
                  </p>
                </div>

                <div className="py-6">
                  <p className="text-xs font-medium text-[#94A3B8]">Developer Profiles</p>
                  <div className="mt-3 space-y-2.5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-slate-300">GitHub</span>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-[#5CA2FF] hover:underline"
                      >
                        {PROFILE.githubHandle}
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-slate-300">LinkedIn</span>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-[#5CA2FF] hover:underline"
                      >
                        {PROFILE.linkedinHandle}
                      </a>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-slate-300">HackerRank</span>
                      <a
                        href={PROFILE.hackerrankUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-[#5CA2FF] hover:underline"
                      >
                        {PROFILE.hackerrankHandle}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="py-5">
                  <p className="text-xs font-medium text-[#94A3B8]">Spoken Languages</p>
                  <p className="mt-2 text-sm font-medium text-white">
                    {PROFILE.languages.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Technical Skills Matrix */}
      <section
        id="skills"
        className="border-t border-slate-400/12 bg-[#0B1224]/55 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#5CA2FF]">Technical Skills</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Languages, frameworks, databases, and design tools.
              </h2>
            </div>

            {/* Functional Domain Tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-400/15 bg-[#060B18] p-1"
            >
              {SKILL_GROUPS.map((group) => {
                const isSelected = group.id === activeGroup.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveGroupId(group.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#7C3AED] text-white'
                        : 'text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-400/15 bg-[#060B18] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-slate-400/15 pb-6 sm:flex-row sm:items-baseline">
              <h3 className="font-display text-xl font-semibold text-white">
                {activeGroup.label}
              </h3>
              <p className="text-sm text-[#94A3B8]">{activeGroup.description}</p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {activeGroup.items.map((skill) => (
                <div
                  key={skill.name}
                  className="border-b border-slate-400/12 py-3.5"
                >
                  <p className="font-display text-base font-semibold text-white">
                    {skill.name}
                  </p>
                  <p className="mt-1 text-xs text-[#94A3B8]">{skill.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
