const MARQUEE_ITEMS = [
  'Full-Stack Development',
  'React & Node.js',
  'Python & FastAPI',
  'PostgreSQL Systems',
  'AI / NLP & Machine Learning',
  'Flutter Mobile Development'
];

export function EditorialMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-slate-400/10 bg-[#0B1224]/60 py-3.5"
    >
      <div className="animate-marquee flex items-center gap-8 text-sm font-medium text-[#94A3B8]">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-[#7C3AED]">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
