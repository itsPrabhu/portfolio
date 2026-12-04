import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  activeSection: string;
}

const LINKS = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const linkClass = (id: string) =>
    `relative rounded-lg px-2.5 py-2 text-sm font-semibold transition-colors duration-200 after:absolute after:-bottom-[17px] after:left-2.5 after:right-2.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-blue-200 after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 ${
      activeSection === id
        ? 'text-[#1D4ED8]'
        : 'text-[#475569] hover:text-[#2563EB]'
    }`;

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${isScrolled ? 'border-blue-100/80 bg-white/75 shadow-[0_8px_30px_-20px_rgba(15,23,42,0.48)]' : 'border-slate-200/70 bg-white/90 shadow-[0_4px_24px_-20px_rgba(15,23,42,0.35)]'}`}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6 sm:px-10 lg:px-8">
        <a
          href="#home"
          aria-label="Prabhuram B, home"
          onClick={() => setMenuOpen(false)}
          className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] font-display text-sm font-bold tracking-tight text-white shadow-[0_8px_18px_-9px_rgba(37,99,235,0.9)] transition duration-200 group-hover:-rotate-3 group-hover:scale-105">PR</span>
          <span className="hidden text-sm font-semibold tracking-tight text-[#0F172A] sm:inline">Prabhuram B</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={activeSection === link.id ? 'location' : undefined}
              className={linkClass(link.id)}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.span
                  layoutId="active-navigation-indicator"
                  aria-hidden="true"
                  className="absolute inset-x-2.5 -bottom-[17px] h-0.5 rounded-full bg-[#2563EB]"
                  transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#334155] shadow-sm transition duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-[#2563EB] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-navigation">
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              key="mobile-navigation-panel"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
              className="overflow-hidden border-t border-slate-100 bg-white md:hidden"
            >
              <div className="mx-auto grid max-w-6xl gap-1 px-6 py-4 sm:px-10">
                {LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    aria-current={activeSection === link.id ? 'location' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-100 ${
                      activeSection === link.id
                        ? 'bg-blue-50 text-[#1D4ED8]'
                        : 'text-[#475569] hover:bg-slate-50 hover:text-[#2563EB]'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
