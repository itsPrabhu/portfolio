import { useState, type FormEvent } from 'react';
import { Check, Code2, Copy, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const INQUIRY_TYPES = ['Internship / Job', 'Project Idea', 'Collaboration', 'General Hello'] as const;

type InquiryType = (typeof INQUIRY_TYPES)[number];

export function ContactSection() {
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
      email: trimmedEmail
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-slate-400/12 bg-[#0B1224]/55 py-20 lg:py-28"
    >
      {/* Subtle electric-blue and royal-purple ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] opacity-50"
        style={{
          background:
            'radial-gradient(55% 60% at 20% 90%, rgba(124, 58, 237, 0.2) 0%, rgba(46, 134, 255, 0.14) 48%, rgba(6, 11, 24, 0) 80%)'
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#5CA2FF]">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Get in touch with {PROFILE.name}.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B6C2D9]">
              Based in {PROFILE.location}. Reach out directly by email, phone, or through any of my developer profiles below.
            </p>

            {/* Direct Email & Phone Block */}
            <div className="mt-8 divide-y divide-slate-400/15 border-y border-slate-400/15">
              <div className="py-5">
                <p className="text-xs text-[#94A3B8]">Email</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-mono text-sm font-medium text-white hover:text-[#5CA2FF] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#060B18] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#2E86FF]/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5CA2FF]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="py-5">
                <p className="text-xs text-[#94A3B8]">Phone</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-medium text-white tabular-nums hover:text-[#5CA2FF] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#060B18] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#2E86FF]/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5CA2FF]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* External Profiles */}
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm font-medium">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                <Github className="h-4 w-4 text-[#5CA2FF]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                <Linkedin className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.hackerrankUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                <Code2 className="h-4 w-4 text-[#5CA2FF]" aria-hidden="true" />
                <span>HackerRank</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Message Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-400/15 bg-[#060B18] p-6 sm:p-8">
              {submittedRecord ? (
                <div className="py-8">
                  <p className="text-sm font-medium text-[#5CA2FF]">Message Ready</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    Thank you, {submittedRecord.name}.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B6C2D9]">
                    Your note regarding <span className="font-semibold text-white">{submittedRecord.inquiryType}</span> is prepared. Click below to open it in your email app or reach me directly at{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-[#5CA2FF] hover:underline"
                    >
                      {PROFILE.email}
                    </a>{' '}
                    / <span className="font-mono tabular-nums text-white">{PROFILE.phone}</span>.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`${submittedRecord.inquiryType} — Message from ${submittedRecord.name}`)}`}
                      className="rounded-lg bg-[#2E86FF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D73ED] whitespace-nowrap shrink-0"
                    >
                      Open in Mail App
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="rounded-lg border border-slate-400/20 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-[#101A33] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Inquiry Type Selector */}
                  <div>
                    <label className="block text-xs font-medium text-[#94A3B8]">
                      Topic
                    </label>
                    <div
                      role="radiogroup"
                      aria-label="Select inquiry topic"
                      className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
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
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                              selected
                                ? 'border-[#2E86FF] bg-[#2E86FF]/15 text-white'
                                : 'border-slate-400/15 bg-[#0B1224] text-[#94A3B8] hover:text-white'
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
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#94A3B8]">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        autoComplete="name"
                        className="mt-2 w-full rounded-lg border border-slate-400/20 bg-[#0B1224] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2E86FF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#94A3B8]">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="mt-2 w-full rounded-lg border border-slate-400/20 bg-[#0B1224] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2E86FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#94A3B8]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="mt-2 w-full resize-y rounded-lg border border-slate-400/20 bg-[#0B1224] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2E86FF] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#94A3B8]">
                      {PROFILE.email} · {PROFILE.phone}
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#2E86FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D73ED] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
