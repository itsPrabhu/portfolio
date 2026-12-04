import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { InteractiveTilt } from './InteractiveTilt';
import { CountUp } from './CountUp';
import {
  ArrowUpRight,
  Code2,
  Database,
  Download,
  Globe,
  GraduationCap,
  Layout,
  MapPin,
  Server,
  Terminal,
  Wrench
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/downloadResume';

type SkillCategoryId =
  | 'all'
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'database'
  | 'tools';

interface TechSkill {
  name: string;
  role: string;
  iconKey: string;
}

interface SkillCategoryCard {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  subtitle: string;
  icon: ReactNode;
  skills: TechSkill[];
  colSpanClass: string;
}

const SKILL_CATEGORIES: SkillCategoryCard[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for algorithms, systems, and application logic',
    icon: <Terminal className="h-5 w-5" aria-hidden="true" />,
    colSpanClass: 'lg:col-span-7',
    skills: [
      { name: 'C', role: 'Systems & Foundations', iconKey: 'c' },
      { name: 'C++', role: 'DSA & Problem Solving', iconKey: 'cpp' },
      { name: 'Java', role: 'Object-Oriented Dev', iconKey: 'java' },
      { name: 'Python', role: 'AI, ML & Backend', iconKey: 'python' },
      { name: 'JavaScript', role: 'Full-Stack Web', iconKey: 'javascript' }
    ]
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive, component-driven user interfaces',
    icon: <Layout className="h-5 w-5" aria-hidden="true" />,
    colSpanClass: 'lg:col-span-5',
    skills: [
      { name: 'HTML', role: 'Semantic Markup', iconKey: 'html' },
      { name: 'CSS', role: 'Modern Styling', iconKey: 'css' },
      { name: 'React.js', role: 'Interactive UI', iconKey: 'react' }
    ]
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'REST APIs, authentication, and server workflows',
    icon: <Server className="h-5 w-5" aria-hidden="true" />,
    colSpanClass: 'lg:col-span-4',
    skills: [
      { name: 'Node.js', role: 'JS Runtime', iconKey: 'nodejs' },
      { name: 'Express.js', role: 'Web APIs', iconKey: 'express' },
      { name: 'FastAPI', role: 'Python APIs', iconKey: 'fastapi' }
    ]
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational schema design and persistent storage',
    icon: <Database className="h-5 w-5" aria-hidden="true" />,
    colSpanClass: 'lg:col-span-3',
    skills: [
      { name: 'PostgreSQL', role: 'Relational SQL DB', iconKey: 'postgresql' }
    ]
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, containers, IDE, and UI design',
    icon: <Wrench className="h-5 w-5" aria-hidden="true" />,
    colSpanClass: 'lg:col-span-5',
    skills: [
      { name: 'Git', role: 'Version Control', iconKey: 'git' },
      { name: 'GitHub', role: 'Collaboration', iconKey: 'github' },
      { name: 'VS Code', role: 'Code Editor', iconKey: 'vscode' },
      { name: 'Docker', role: 'Containers', iconKey: 'docker' },
      { name: 'Figma', role: 'UI Prototyping', iconKey: 'figma' },
      { name: 'Canva', role: 'Visual Design', iconKey: 'canva' }
    ]
  }
];

const CATEGORY_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Programming Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' }
];

function TechIcon({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case 'c':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 9.5a4.2 4.2 0 1 0 0 5"
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path
            d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M13 9.4a3.5 3.5 0 1 0 0 5.2"
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M14.8 12h2.4M16 10.8v2.4M17.8 12h2.2M18.9 10.9v2.2"
            stroke="#2563EB"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <path
            d="M7 12h9v3.5a4.5 4.5 0 0 1-9 0V12z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.7"
          />
          <path
            d="M16 12.8h1.8a2 2 0 0 1 0 4H16"
            stroke="#2563EB"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M9.5 8.8c0-1.2 1.2-1.5 1.2-2.8M13.2 8.8c0-1.2 1.2-1.5 1.2-2.8M6 20.5h11.5"
            stroke="#1D4ED8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <path
            d="M11.8 3.5c-3.4 0-3.2 1.5-3.2 1.5v2h4.6v.8H7.4S4.5 7.5 4.5 11.4c0 3.9 2.5 3.7 2.5 3.7h1.5v-1.8s-.1-2.4 2.4-2.4h4.1s2.3 0 2.3-2.2V5.8s.3-2.3-5.5-2.3z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 20.5c3.4 0 3.2-1.5 3.2-1.5v-2h-4.6v-.8h5.8s2.9.3 2.9-3.6c0-3.9-2.5-3.7-2.5-3.7h-1.5v1.8s.1 2.4-2.4 2.4H9s-2.3 0-2.3 2.2v2.9s-.3 2.3 5.5 2.3z"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="5.8" r="0.85" fill="#2563EB" />
          <circle cx="14" cy="18.2" r="0.85" fill="#1D4ED8" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3.5"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.7"
          />
          <path
            d="M10.8 10.5v5.3c0 1.2-.7 1.8-1.8 1.8-.8 0-1.4-.3-1.8-.9M14.3 16.6c.4.6 1.1 1 2 1 1.1 0 1.9-.6 1.9-1.6 0-.9-.5-1.3-1.6-1.7l-.6-.2c-.9-.3-1.4-.7-1.4-1.5 0-.9.7-1.5 1.7-1.5.7 0 1.3.3 1.7.8"
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <path
            d="M4.5 3.5h15l-1.4 15.2L12 20.5l-6.1-1.8L4.5 3.5z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 7.8H8.5l.3 3.7h6.7l-.5 4.7-3 .9-3-.9-.2-2"
            stroke="#1D4ED8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <path
            d="M4.5 3.5h15l-1.4 15.2L12 20.5l-6.1-1.8L4.5 3.5z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 7.8h7.6l-.4 3.7H9.3m5.8 0l-.4 4.5-2.7.8-2.7-.8-.2-1.8"
            stroke="#1D4ED8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="2" fill="#2563EB" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#2563EB" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#2563EB"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#2563EB"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <path
            d="M12 2.5L4 7.1v9.8l8 4.6 8-4.6V7.1L12 2.5z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 15V9l5 6V9"
            stroke="#1D4ED8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <rect
            x="3"
            y="4.5"
            width="18"
            height="15"
            rx="3.5"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.6"
          />
          <path
            d="M7 14.5v-5h3.5M7 12h2.8M7 14.5h3.5M13.5 9.5l3.5 5M17 9.5l-3.5 5"
            stroke="#1D4ED8"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="8.5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.7" />
          <path
            d="M13 6.5L8.5 13h3.3l-.8 4.5L15.5 11h-3.3l.8-4.5z"
            fill="#2563EB"
            stroke="#1D4ED8"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.7" />
          <path
            d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11"
            stroke="#2563EB"
            strokeWidth="1.7"
          />
          <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" stroke="#1D4ED8" strokeWidth="1.6" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <rect
            x="4.2"
            y="4.2"
            width="15.6"
            height="15.6"
            rx="3"
            transform="rotate(45 12 12)"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="8.5" r="1.4" fill="#1D4ED8" />
          <circle cx="12" cy="15.5" r="1.4" fill="#1D4ED8" />
          <circle cx="15.5" cy="12" r="1.4" fill="#2563EB" />
          <path d="M12 9.9v4.2M13 9.5l1.6 1.6" stroke="#1D4ED8" strokeWidth="1.5" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#1D4ED8]" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5C6.75 2.5 2.5 6.76 2.5 12.02c0 4.2 2.72 7.77 6.5 9.03.47.09.65-.21.65-.46 0-.23-.01-.82-.01-1.62-2.64.58-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.11-.24-4.33-1.06-4.33-4.7 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.98a9.08 9.08 0 014.76 0c1.81-1.23 2.61-.98 2.61-.98.52 1.31.19 2.28.09 2.52.61.66.98 1.51.98 2.55 0 3.65-2.22 4.46-4.34 4.7.34.29.64.87.64 1.76 0 1.27-.01 2.3-.01 2.61 0 .25.17.55.65.46 3.77-1.26 6.49-4.83 6.49-9.03 0-5.26-4.25-9.52-9.5-9.52z"
          />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <path
            d="M16.5 3.5l4 2v13l-4 2-9-8.5 9-8.5z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M3.5 8.5l2.5-1.5 10.5 9.5M3.5 15.5L6 17l10.5-9.5"
            stroke="#1D4ED8"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <path
            d="M3 13.5h16.5c.8 0 1.5-.3 2-1-.6-.5-1.5-.6-2.2-.3-.2-1-.9-1.7-1.7-2.2-.6.8-.7 1.9-.3 2.7H3c0 3.6 2.5 6.3 6.8 6.3 4.6 0 7.7-2.2 9.1-5.5"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="6" y="10" width="2.4" height="2.4" rx="0.4" fill="#1D4ED8" />
          <rect x="9.3" y="10" width="2.4" height="2.4" rx="0.4" fill="#1D4ED8" />
          <rect x="12.6" y="10" width="2.4" height="2.4" rx="0.4" fill="#1D4ED8" />
          <rect x="9.3" y="6.8" width="2.4" height="2.4" rx="0.4" fill="#2563EB" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <path
            d="M9.5 3.5h2.5v5H9.5a2.5 2.5 0 0 1 0-5zM12 3.5h2.5a2.5 2.5 0 0 1 0 5H12v-5zM9.5 8.5H12v5H9.5a2.5 2.5 0 0 1 0-5zM9.5 13.5H12V16a2.5 2.5 0 1 1-2.5-2.5z"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="14.5" cy="11" r="2.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none">
          <circle cx="12" cy="12" r="8.5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.7" />
          <path
            d="M15.2 9.4a4.2 4.2 0 1 0 .2 5.4"
            stroke="#1D4ED8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return <Code2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />;
  }
}

export function AboutSkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryId>('all');
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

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
      {/* 1. ABOUT SECTION */}
      <motion.section
        id="about"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white py-20 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Professional Introduction */}
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#2563EB]">About Me</p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Building dependable software from academic foundations to full-stack web apps.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#475569]">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Clean Metrics Row */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-slate-200/80 py-6">
                <div>
                  <p className="font-mono text-2xl font-bold text-[#2563EB] tabular-nums">
                    <CountUp value={PROFILE.education.cgpa} />
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">BE CSE CGPA</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums"><CountUp value="3" /></p>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">Core Projects</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums"><CountUp value="2" /></p>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">Internships</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  disabled={downloading}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.42)] transition-all duration-150 hover:bg-[#1D4ED8] disabled:opacity-65 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{downloading ? 'Downloading...' : 'Download My Resume'}</span>
                </button>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-150 hover:border-[#2563EB]/40 hover:bg-[#EFF6FF]/60 hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {downloadError && (
                <p role="alert" className="mt-3 text-xs font-medium text-rose-600">
                  {downloadError}
                </p>
              )}
            </div>

            {/* Right Column: Attractive Information Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              {/* Card 1: Education */}
              <div className="rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-[0_16px_32px_-12px_rgba(37,99,235,0.14)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold text-[#2563EB]">Education</p>
                <h3 className="mt-1 font-display text-base font-bold text-[#0F172A]">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  {PROFILE.education.institution}
                </p>
                <p className="mt-3 font-mono text-xs font-semibold text-[#1E3A8A] tabular-nums">
                  CGPA {PROFILE.education.cgpa} · Top 2 in Academics
                </p>
              </div>

              {/* Card 2: Location & Languages */}
              <div className="rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-[0_16px_32px_-12px_rgba(37,99,235,0.14)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold text-[#2563EB]">Location &amp; Languages</p>
                <h3 className="mt-1 font-display text-base font-bold text-[#0F172A]">
                  {PROFILE.location}
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  Open to software engineering internships and collaborative builds.
                </p>
                <p className="mt-3 text-xs font-medium text-[#64748B]">
                  {PROFILE.languages.join(' · ')}
                </p>
              </div>

              {/* Card 3: Engineering Focus */}
              <div className="rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-[0_16px_32px_-12px_rgba(37,99,235,0.14)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold text-[#2563EB]">Core Focus</p>
                <h3 className="mt-1 font-display text-base font-bold text-[#0F172A]">
                  Full-Stack Web &amp; Applied AI
                </h3>
                <p className="mt-1.5 text-sm text-[#475569]">
                  React, Node.js, FastAPI, PostgreSQL, NLP pipelines, and Flutter mobile apps.
                </p>
                <p className="mt-3 text-xs font-medium text-[#64748B]">
                  ISTE Executive Member
                </p>
              </div>

              {/* Card 4: Developer Profiles */}
              <div className="rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_24px_-10px_rgba(15,23,42,0.07)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-[0_16px_32px_-12px_rgba(37,99,235,0.14)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Globe className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold text-[#2563EB]">Developer Profiles</p>
                <div className="mt-2.5 space-y-2 text-sm">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between font-medium text-[#0F172A] transition-colors hover:text-[#2563EB]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between font-medium text-[#0F172A] transition-colors hover:text-[#2563EB]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.hackerrankUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between font-medium text-[#0F172A] transition-colors hover:text-[#2563EB]"
                  >
                    <span>HackerRank</span>
                    <ArrowUpRight className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 2. SKILLS SECTION */}
      <motion.section
        id="skills"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden border-t border-slate-200/80 bg-white py-20 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.06)_0%,rgba(219,234,254,0.18)_45%,rgba(248,250,255,0)_75%)]"
        />

        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-[#2563EB]">Technical Skills</p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Technologies &amp; tools I build with.
              </h2>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-xs"
            >
              {CATEGORY_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#2563EB] text-white shadow-xs'
                        : 'text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Categorized Clean White Cards */}
          <div
            className={`mt-12 grid grid-cols-1 gap-6 ${
              activeCategory === 'all' ? 'lg:grid-cols-12' : 'lg:grid-cols-1'
            }`}
          >
            {visibleCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.42, delay: prefersReducedMotion ? 0 : categoryIndex * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className={`rounded-2xl border border-slate-200/85 bg-white p-6 shadow-[0_6px_28px_-12px_rgba(15,23,42,0.07)] transition-all duration-200 hover:border-[#BFDBFE] hover:shadow-[0_18px_38px_-14px_rgba(37,99,235,0.14)] sm:p-7 ${
                  activeCategory === 'all' ? category.colSpanClass : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#64748B]">{category.subtitle}</p>
                  </div>
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] transition-transform duration-300 hover:scale-110">
                    {category.icon}
                  </div>
                </div>

                <div
                  className={`mt-5 grid gap-3 ${
                    category.skills.length === 1
                      ? 'grid-cols-1'
                      : category.skills.length >= 5
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2'
                  }`}
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.38, delay: prefersReducedMotion ? 0 : Math.min(skillIndex * 0.055, 0.22), ease: [0.22, 1, 0.36, 1] }}
                      className="h-full"
                    >
                      <InteractiveTilt className="h-full" maxTilt={4}>
                        <div className="group flex h-full items-center gap-3.5 rounded-xl border border-slate-200/75 bg-[#F8FAFF]/60 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:bg-white hover:shadow-[0_8px_20px_-10px_rgba(37,99,235,0.22)]">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white shadow-2xs transition-all duration-200 group-hover:scale-105 group-hover:border-[#BFDBFE] group-hover:bg-[#EFF6FF] group-hover:shadow-sm">
                            <TechIcon iconKey={skill.iconKey} />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-display text-sm font-semibold text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                              {skill.name}
                            </p>
                            <p className="truncate text-xs text-[#64748B]">{skill.role}</p>
                          </div>
                        </div>
                      </InteractiveTilt>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </>
  );
}
