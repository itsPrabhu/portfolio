import { Award, BadgeCheck, Briefcase, GraduationCap } from 'lucide-react';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ACHIEVEMENTS, CERTIFICATIONS, EXPERIENCES } from '../data/portfolioData';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 76%', 'end 54%'],
  });
  const timelineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-slate-200/80 bg-white py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.06)_0%,rgba(219,234,254,0.22)_45%,rgba(248,250,255,0)_74%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#2563EB]">
            Experience &amp; Education
          </p>
          <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Industry internships, academic journey, and verified credentials.
          </h2>
        </div>

        {/* Modern Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-12">
          {/* Continuous vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-5 w-0.5 bg-slate-100 sm:left-6"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReducedMotion ? 1 : timelineProgress }}
            className="absolute top-6 bottom-6 left-5 w-0.5 origin-top bg-gradient-to-b from-[#2563EB] via-[#60A5FA] to-[#BFDBFE] sm:left-6"
          />

          <ol className="space-y-8">
            {EXPERIENCES.map((item, itemIndex) => {
              const isEducation = item.type === 'Education';
              return (
                <motion.li
                  key={item.index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.48, delay: prefersReducedMotion ? 0 : itemIndex * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex items-start gap-5 sm:gap-7"
                >
                  {/* Timeline Node Medallion */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.86 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : itemIndex * 0.12 + 0.08, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
                    className="timeline-node relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#2563EB] bg-white text-[#2563EB] shadow-[0_6px_18px_-6px_rgba(37,99,235,0.35)] sm:h-12 sm:w-12"
                  >
                    {isEducation ? (
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    )}
                  </motion.div>

                  {/* Clean White Timeline Card */}
                  <div className="flex-1 rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_26px_-12px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-[0_18px_36px_-14px_rgba(37,99,235,0.14)] sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                        {item.index} {item.type}
                      </p>
                      <span className="font-mono text-xs font-medium text-[#64748B] tabular-nums">
                        {item.meta}
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-xl font-bold text-[#0F172A]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#1D4ED8]">
                        {item.organization}
                      </p>
                    </div>

                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569]">
                      {item.summary}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Achievements & Certifications Side-by-Side Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Achievements Card */}
          <div className="rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_26px_-12px_rgba(15,23,42,0.07)] sm:p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">Achievements</p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F172A]">
                  Competitions &amp; Leadership
                </h3>
              </div>
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            <div className="mt-2 divide-y divide-slate-100">
              {ACHIEVEMENTS.map((item, itemIndex) => (
                <motion.div
                  key={item.index}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.34, delay: prefersReducedMotion ? 0 : itemIndex * 0.055 }}
                  className="flex items-baseline gap-4 py-4 last:pb-0"
                >
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums shrink-0">
                    {item.index}.
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#1D4ED8]">
                      {item.recognition}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                      {item.title}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Card */}
          <div className="rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_26px_-12px_rgba(15,23,42,0.07)] sm:p-7 lg:col-span-7">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">Certifications</p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0F172A]">
                  Verified Coursework &amp; Credentials
                </h3>
              </div>
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <BadgeCheck className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>

            <div className="mt-2 divide-y divide-slate-100">
              {CERTIFICATIONS.map((cert, certIndex) => (
                <motion.div
                  key={`${cert.issuer}-${cert.title}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 7 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.32, delay: prefersReducedMotion ? 0 : certIndex * 0.045 }}
                  className="flex flex-col justify-between gap-1 py-4 last:pb-0 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">{cert.title}</p>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      <span>{cert.issuer}</span>
                      {cert.note ? (
                        <>
                          <span aria-hidden="true" className="mx-2 text-slate-300">
                            ·
                          </span>
                          <span className="font-mono font-medium text-[#2563EB] tabular-nums">
                            {cert.note}
                          </span>
                        </>
                      ) : null}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
