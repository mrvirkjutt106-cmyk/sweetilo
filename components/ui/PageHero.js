export default function PageHero({ eyebrow, title, children, actions }) {
  return (
    <section className="page-hero">
      <div className="shell">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="title mt-4">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">{children}</div>}
        {actions && <div className="mt-6 flex flex-wrap gap-4">{actions}</div>}
      </div>
    </section>
  );
}
