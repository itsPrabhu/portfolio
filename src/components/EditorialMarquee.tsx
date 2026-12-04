const MARQUEE_ITEMS = [
  'Full-Stack Development',
  'React & Node.js',
  'Python & FastAPI',
  'PostgreSQL Systems',
  'AI / NLP & Machine Learning',
  'Flutter Mobile Development'
];

export function EditorialMarquee() {
  const renderItems = () =>
    MARQUEE_ITEMS.map((item) => (
      <span key={item} className="flex shrink-0 items-center gap-8 whitespace-nowrap">
        <span>{item}</span>
        <span className="text-[#2563EB]">·</span>
      </span>
    ));

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-slate-200/80 bg-white py-3.5"
    >
      <div className="animate-marquee flex w-max text-sm font-medium text-[#475569]">
        <div className="flex shrink-0 items-center gap-8 pr-8">{renderItems()}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-8 pr-8">
          {renderItems()}
        </div>
      </div>
    </div>
  );
}
