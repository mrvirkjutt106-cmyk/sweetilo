import { FoldScene, FoldRibbon } from "@/components/ui/Fold";

// Header used by every inner page, so the whole site opens the same way.
export default function PageHero({ eyebrow, title, children, image, actions }) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="absolute right-0 top-0 hidden h-[88%] w-[46%] lg:block">
        <FoldScene {...image} />
      </div>
      <FoldRibbon className="h-16 sm:h-20 lg:h-32" />
      <div className="shell relative flex min-h-[340px] flex-col justify-center pb-28 pt-12 lg:min-h-[480px] lg:pb-36 lg:pt-14">
        <div className="lg:max-w-[52%] lg:pr-10">
          <p className="eyebrow text-ink-soft">{eyebrow}</p>
          <h1 className="display mt-4 !text-[clamp(2.6rem,5.2vw,4.5rem)]">{title}</h1>
          {children && (
            <div className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-[17px]">
              {children}
            </div>
          )}
          {actions && <div className="mt-8 flex flex-wrap items-center gap-6">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
