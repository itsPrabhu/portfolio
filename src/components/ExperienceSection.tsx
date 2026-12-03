import { ACHIEVEMENTS, CERTIFICATIONS, EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-slate-400/12 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#A78BFA]">Internships & Education</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Industry internships, academic standing, and verified credentials.
          </h2>
        </div>

        {/* Clean Editorial Numbered Timeline */}
        <div className="mt-12 divide-y divide-slate-400/15 border-y border-slate-400/15">
          {EXPERIENCES.map((item) => (
            <div
              key={item.index}
              className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:gap-8"
            >
              {/* Index & Classification */}
              <div className="lg:col-span-3">
                <p className="font-mono text-xs font-medium text-[#5CA2FF] tabular-nums">
                  {item.index} <span className="ml-2 text-[#94A3B8]">{item.type}</span>
                </p>
                <p className="mt-2 font-mono text-xs text-slate-300 tabular-nums">
                  {item.meta}
                </p>
              </div>

              {/* Role, Organization & Summary */}
              <div className="lg:col-span-9">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {item.role}
                  </h3>
                  <span className="text-sm font-medium text-[#A78BFA]">
                    {item.organization}
                  </span>
                </div>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B6C2D9]">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements & Certifications Side-by-Side */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Achievements */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#5CA2FF]">Achievements</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Competitions, academics & leadership
            </h3>

            <div className="mt-6 divide-y divide-slate-400/15 border-y border-slate-400/15">
              {ACHIEVEMENTS.map((item) => (
                <div key={item.index} className="flex items-baseline gap-4 py-4">
                  <span className="font-mono text-xs text-[#5CA2FF] tabular-nums shrink-0">
                    {item.index}.
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#A78BFA]">{item.recognition}</p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#A78BFA]">Certifications</p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Verified coursework & technical credentials
            </h3>

            <div className="mt-6 rounded-2xl border border-slate-400/15 bg-[#0B1224] p-6 sm:p-7">
              <div className="divide-y divide-slate-400/12">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={`${cert.issuer}-${cert.title}`}
                    className="flex flex-col justify-between gap-1.5 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{cert.title}</p>
                      <p className="mt-0.5 text-xs text-[#94A3B8]">
                        {cert.issuer}
                        {cert.note ? (
                          <>
                            <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                            <span className="font-mono text-[#5CA2FF] tabular-nums">{cert.note}</span>
                          </>
                        ) : null}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
