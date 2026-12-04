import { useState, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from 'motion/react';
import { CountUp } from './CountUp';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/downloadResume';

interface MagneticActionProps {
  href?: string;
  onClick?: () => void;
  className: string;
  children: ReactNode;
  disabled?: boolean;
}

function MagneticAction({ href, onClick, className, children, disabled }: MagneticActionProps) {
  const prefersReducedMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 180, damping: 18, mass: 0.5 });
  const y = useSpring(targetY, { stiffness: 180, damping: 18, mass: 0.5 });

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    targetX.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
    targetY.set((event.clientY - bounds.top - bounds.height / 2) * 0.12);
  };

  const reset = () => {
    targetX.set(0);
    targetY.set(0);
  };

  if (href) {
    return (
      <motion.a
        href={href}
        style={{ x: prefersReducedMotion ? 0 : x, y: prefersReducedMotion ? 0 : y }}
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
        className={className}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{ x: prefersReducedMotion ? 0 : x, y: prefersReducedMotion ? 0 : y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className={className}
    >
      {children}
    </motion.button>
  );
}

export function Hero() {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(-1000);
  const pointerY = useMotionValue(-1000);
  const glowX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.8 });
  const glowY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.8 });
  const glowXCentered = useTransform(glowX, (value) => value - 270);
  const glowYCentered = useTransform(glowY, (value) => value - 270);
  const entrance: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };
  const headingWords: Variants = {
    hidden: {},
    visible: {
      transition: prefersReducedMotion ? { staggerChildren: 0 } : { staggerChildren: 0.12, delayChildren: 0.02 },
    },
  };
  const word: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : '0.65em', filter: prefersReducedMotion ? 'blur(0px)' : 'blur(7px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: prefersReducedMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] } },
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - bounds.left);
    pointerY.set(event.clientY - bounds.top);
  };

  const resetPointerGlow = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') {
      pointerX.set(-1000);
      pointerY.set(-1000);
    }
  };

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
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointerGlow}
      className="relative isolate flex min-h-[min(900px,100svh)] scroll-mt-20 items-center overflow-hidden bg-white px-6 pb-16 pt-28 sm:px-10 lg:px-8 lg:pb-20 lg:pt-32"
    >
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 z-0" />
      <div aria-hidden="true" className="hero-orb hero-orb-one pointer-events-none absolute -right-24 top-10 z-0 h-[420px] w-[420px] rounded-full" />
      <div aria-hidden="true" className="hero-orb hero-orb-two pointer-events-none absolute -bottom-48 left-[-12rem] z-0 h-[480px] w-[480px] rounded-full" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-0 hidden h-[540px] w-[540px] rounded-full md:block"
        style={{ x: glowXCentered, y: glowYCentered, background: 'radial-gradient(circle, rgba(37,99,235,0.085) 0%, rgba(37,99,235,0.035) 35%, transparent 72%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 top-16 z-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,rgba(219,234,254,0.3)_44%,rgba(255,255,255,0)_72%)]"
      />
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <motion.div
          className="order-2 lg:order-1"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: prefersReducedMotion
                ? { staggerChildren: 0 }
                : { staggerChildren: 0.11, delayChildren: 0.06 },
            },
          }}
        >
          <motion.div variants={entrance} className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-3.5 py-2 text-xs font-semibold tracking-wide text-blue-800 shadow-sm shadow-blue-900/5">
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" aria-hidden="true" />
            {PROFILE.role}
          </motion.div>

          <motion.h1 aria-label="Hi, I'm Prabhuram." variants={headingWords} className="mt-6 max-w-3xl font-display text-5xl font-bold leading-[1.04] tracking-[-0.045em] text-[#0F172A] sm:text-6xl lg:text-7xl">
            <motion.span aria-hidden="true" variants={word} className="inline-block">Hi,</motion.span>{' '}
            <motion.span aria-hidden="true" variants={word} className="inline-block">I&apos;m</motion.span>{' '}
            <motion.span aria-hidden="true" variants={word} className="inline-block"><span className="hero-name-gradient">Prabhuram</span>.</motion.span>
          </motion.h1>
          <motion.p variants={entrance} className="mt-5 font-display text-xl font-semibold tracking-tight text-[#334155] sm:text-2xl">
            {PROFILE.subRole}
          </motion.p>
          <motion.p variants={entrance} className="mt-5 max-w-2xl text-base leading-8 text-[#475569] sm:text-lg">
            I build modern web applications and explore technologies to solve real-world problems.
            Passionate about software development, problem-solving and continuous learning.
          </motion.p>

          <motion.div variants={entrance} className="mt-6 flex items-center gap-2 text-sm font-medium text-[#64748B]">
            <MapPin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </motion.div>

          <motion.div variants={entrance} className="mt-8 flex flex-wrap gap-3">
            <MagneticAction
              href="#projects"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(37,99,235,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_14px_28px_-10px_rgba(37,99,235,0.7)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200 cursor-pointer"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </MagneticAction>
            <MagneticAction
              onClick={handleDownloadResume}
              disabled={downloading}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50/70 hover:text-[#1D4ED8] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <span>{downloading ? 'Downloading...' : 'Download Resume'}</span>
            </MagneticAction>
          </motion.div>

          {downloadError && (
            <p role="alert" className="mt-3 text-xs font-medium text-rose-600">
              {downloadError}
            </p>
          )}

          <motion.div variants={entrance} className="mt-7 flex items-center gap-3">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#94A3B8]">Connect</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in a new tab)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#475569] transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100"
            >
              <Github className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#475569] transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100"
            >
              <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:max-w-none"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.75, delay: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
            transition={prefersReducedMotion ? undefined : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          >
          <div className="relative mx-auto aspect-[4/4.65] max-w-[390px]">
            <div aria-hidden="true" className="hero-photo-ring absolute -inset-1 z-0 rounded-[2.1rem]" />
            <div aria-hidden="true" className="absolute inset-5 rotate-6 rounded-[2rem] border border-blue-100 bg-blue-50/70" />
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white bg-[#EFF6FF] shadow-[0_28px_70px_-28px_rgba(15,23,42,0.28)] ring-1 ring-slate-900/5">
              <img
                src={PROFILE.heroImage}
                alt="Prabhuram B"
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/25 to-transparent px-6 pb-6 pt-20 text-white sm:px-7 sm:pb-7">
                <p className="font-display text-lg font-semibold">{PROFILE.name}</p>
                <p className="mt-1 text-sm text-white/80">Computer Science &amp; Engineering</p>
              </div>
            </div>
            <a
              href="#about"
              className="absolute -bottom-5 -left-3 inline-flex items-center gap-2 rounded-2xl border border-slate-100 bg-white px-4 py-3 text-xs font-semibold text-[#334155] shadow-[0_14px_34px_-18px_rgba(15,23,42,0.35)] transition duration-200 hover:-translate-y-1 hover:text-[#2563EB] sm:-left-7 sm:px-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </span>
              A little more about me
            </a>
          </div>
          </motion.div>
        </motion.div>

        <div className="order-3 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-4 lg:col-span-2 lg:mt-3 lg:gap-0 lg:divide-x lg:divide-slate-200/80 lg:pt-7">
          {PROFILE.heroStats.map((stat) => (
            <div key={stat.label} className="rounded-xl px-3 py-2 sm:px-4 lg:rounded-none lg:first:pl-0 lg:last:pr-0">
              <p className="font-display text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                <CountUp value={stat.value} />
              </p>
              <p className="mt-1 text-xs font-semibold text-[#334155]">{stat.label}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">{stat.context}</p>
            </div>
          ))}
        </div>
      </div>
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="group absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#64748B] transition-colors hover:text-[#2563EB] lg:flex"
      >
        <span className="hero-scroll-line relative h-8 w-px overflow-hidden bg-blue-100">
          <span className="absolute inset-x-0 top-0 h-1/2 rounded-full bg-[#2563EB]" />
        </span>
        Scroll to explore
        <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" aria-hidden="true" />
      </a>
    </section>
  );
}
