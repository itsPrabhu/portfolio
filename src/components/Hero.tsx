import { useState } from 'react';
import { ArrowDownRight, Download, Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/downloadResume';

export function Hero() {
  const [imageError, setImageError] = useState(false);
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

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24"
    >
      {/* Subtle atmospheric dark-navy, royal purple, and electric-blue depth backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-[520px] opacity-60"
        style={{
          background:
            'radial-gradient(60% 55% at 78% 18%, rgba(46, 134, 255, 0.22) 0%, rgba(124, 58, 237, 0.14) 45%, rgba(6, 11, 24, 0) 78%)'
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Split-Screen Hero with matched vertical stretch */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Quiet unboxed metadata kicker */}
              <p className="text-sm font-medium text-[#94A3B8]">
                <span className="text-[#5CA2FF]">{PROFILE.role}</span>
                <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                <span className="text-[#A78BFA]">{PROFILE.subRole}</span>
                <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                <span>{PROFILE.location}</span>
              </p>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B6C2D9] sm:text-lg">
                {PROFILE.lead}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2E86FF] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D73ED] whitespace-nowrap shrink-0"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  disabled={downloading}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-400/20 bg-[#0B1224] px-5 py-3 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-[#A78BFA]/50 hover:bg-[#101A33] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                  <span>{downloading ? 'Downloading...' : 'Download My Resume'}</span>
                </button>
              </div>

              {downloadError && (
                <p role="alert" className="mt-3 text-xs font-medium text-rose-400">
                  {downloadError}
                </p>
              )}
            </div>

            {/* Quiet direct contact & education line */}
            <div className="mt-10 border-t border-slate-400/15 pt-5">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#94A3B8]">
                <span className="font-medium text-slate-200">{PROFILE.education.institution}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs text-[#5CA2FF] hover:underline"
                >
                  {PROFILE.email}
                </a>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="font-mono text-xs text-slate-300 hover:text-white tabular-nums"
                >
                  {PROFILE.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Right Column: Matching-height Profile Portrait Container */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] max-h-[520px] overflow-hidden rounded-2xl border border-slate-400/15 bg-[#0B1224]">
              {!imageError ? (
                <img
                  src={PROFILE.heroImage}
                  alt="Professional portrait photograph of Prabhuram B"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0B1224] via-[#131B3A] to-[#1E143B] p-8 text-center">
                  <Terminal className="h-10 w-10 text-[#5CA2FF]" aria-hidden="true" />
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-1 text-sm text-slate-400">{PROFILE.role}</p>
                </div>
              )}

              {/* Measured bottom scrim for crisp WCAG AA caption contrast */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060B18]/92 via-[#060B18]/55 to-transparent px-5 pt-14 pb-4">
                <p className="text-xs font-medium text-slate-200">
                  {PROFILE.heroCaption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip Below the Hero Split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-y border-slate-400/15 py-8 lg:grid-cols-4 lg:gap-8">
          {PROFILE.heroStats.map((stat) => (
            <div key={stat.label} className="space-y-1.5">
              <p className="font-mono text-2xl font-medium tracking-tight text-white tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-sm font-semibold text-slate-200">{stat.label}</p>
              <p className="text-xs text-[#94A3B8]">{stat.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
