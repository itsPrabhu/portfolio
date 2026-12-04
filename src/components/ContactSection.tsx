import { useState, type FormEvent } from 'react';
import { Check, Code2, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

const INQUIRY_TYPES = ['Internship / Job', 'Project Idea', 'Collaboration', 'General Hello'] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [inquiryType, setInquiryType] = useState<InquiryType>('Internship / Job');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    inquiryType: InquiryType;
    email: string;
    message: string;
  } | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2400);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so I can reply directly.');
      return;
    }

    setError('');
    setSubmittedRecord({
      name: trimmedName,
      inquiryType,
      email: trimmedEmail,
      message: trimmedMessage
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-slate-200/80 bg-white py-20 lg:py-28"
    >
      {/* Very light blue decorative radial accent */}
      <div
        aria-hidden="true"
        className="contact-glow pointer-events-none absolute -bottom-28 left-[-8%] h-[420px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,rgba(219,234,254,0.22)_46%,rgba(255,255,255,0)_76%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#2563EB]">Contact</p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Get in touch with {PROFILE.name}.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Based in {PROFILE.location}. Reach out directly by email, phone, or through any of my developer profiles below.
            </p>

            {/* Direct Email & Phone Cards */}
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-200/85 bg-[#F8FAFF]/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-[0_12px_26px_-18px_rgba(37,99,235,0.45)]">
                <p className="text-xs font-medium text-[#64748B]">Email</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#0F172A] transition-colors hover:text-[#2563EB] break-all"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] shadow-2xs transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#2563EB] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/85 bg-[#F8FAFF]/70 p-4 transition-colors hover:border-[#BFDBFE]">
                <p className="text-xs font-medium text-[#64748B]">Phone</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-medium text-[#0F172A] tabular-nums transition-colors hover:text-[#2563EB]"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] shadow-2xs transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#2563EB] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* External Profiles */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#2563EB] hover:shadow-md hover:shadow-blue-900/10 active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4 text-[#2563EB] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#2563EB] hover:shadow-md hover:shadow-blue-900/10 active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4 text-[#2563EB] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.hackerrankUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#2563EB] hover:shadow-md hover:shadow-blue-900/10 active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <Code2 className="h-4 w-4 text-[#2563EB] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                <span>HackerRank</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_10px_36px_-14px_rgba(15,23,42,0.09)] sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
              {submittedRecord ? (
                <motion.div
                  key="contact-success"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="py-6"
                >
                  <p className="text-sm font-semibold text-[#2563EB]">Message Ready</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0F172A]">
                    Thank you, {submittedRecord.name}.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    Your note regarding{' '}
                    <span className="font-semibold text-[#0F172A]">
                      {submittedRecord.inquiryType}
                    </span>{' '}
                    is prepared. Click below to open it in your email app or reach me directly at{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-[#2563EB] hover:underline"
                    >
                      {PROFILE.email}
                    </a>{' '}
                    / <span className="font-mono tabular-nums text-[#0F172A]">{PROFILE.phone}</span>.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`${submittedRecord.inquiryType} — Message from ${submittedRecord.name}`)}&body=${encodeURIComponent(`From: ${submittedRecord.name}\nReply to: ${submittedRecord.email}\n\n${submittedRecord.message}`)}`}
                      className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md hover:shadow-blue-600/25 active:scale-[0.98] whitespace-nowrap shrink-0"
                    >
                      Open in Mail App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#334155] transition-colors hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -4 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {/* Inquiry Type Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-[#334155]">
                      Topic
                    </label>
                    <div
                      role="radiogroup"
                      aria-label="Select inquiry topic"
                      className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4"
                    >
                      {INQUIRY_TYPES.map((type) => {
                        const selected = inquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setInquiryType(type)}
                            className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap truncate ${
                              selected
                                ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                                : 'border-slate-200 bg-[#F8FAFF]/60 text-[#475569] hover:border-[#BFDBFE] hover:bg-white hover:text-[#0F172A]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#334155]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        autoComplete="name"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F8FAFF]/50 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 focus:shadow-[0_8px_24px_-18px_rgba(37,99,235,0.8)]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#334155]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-[#F8FAFF]/50 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 focus:shadow-[0_8px_24px_-18px_rgba(37,99,235,0.8)]"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#334155]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-[#F8FAFF]/50 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 transition-[border-color,box-shadow,background-color] duration-200 focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 focus:shadow-[0_8px_24px_-18px_rgba(37,99,235,0.8)]"
                    />
                  </div>

                  <AnimatePresence initial={false}>
                    {error && (
                      <motion.p
                        key="contact-error"
                        role="alert"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -4 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                        className="text-xs font-medium text-rose-600"
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#64748B]">
                      {PROFILE.email} · {PROFILE.phone}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_12px_24px_-6px_rgba(37,99,235,0.52)] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.form>
              )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
