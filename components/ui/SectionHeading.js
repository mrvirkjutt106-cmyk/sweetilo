// Stacked uppercase heading with a thin rule and a short line of support text.
export default function SectionHeading({ lead, lines, children, light = false, className = "" }) {
  return (
    <div className={`flex flex-col gap-5 max-sm:items-center sm:flex-row sm:items-center sm:gap-10 ${className}`}>
      <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] uppercase leading-[1.04] tracking-[-0.01em]">
        <span className="block font-light">{lead}</span>
        {lines.map((line) => (
          <span key={line} className="block font-medium">
            {line}
          </span>
        ))}
      </h2>
      {children && (
        <div
          className={`max-w-sm text-base leading-relaxed sm:border-l sm:py-3 sm:pl-10 ${
            light ? "border-cream/40 text-lilac-pale" : "border-plum/30 text-ink-soft"
          }`}
        >
          {children}
        </div>
      )}
    </div>
  );
}
