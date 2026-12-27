import { FoldScene, FoldRibbon } from "@/components/ui/Fold";

// Header used by every inner page, so the whole site opens the same way.
export default function PageHero({ eyebrow, title, children, image, actions }) {
  return (
    <section className="relative flex flex-col overflow-hidden bg-cream lg:block">
      <div className="relative order-last ml-auto h-[320px] w-[92%] max-w-[560px] sm:h-[400px] lg:absolute lg:right-0 lg:top-0 lg:h-[88%] lg:w-[46%] lg:max-w-none">
        <FoldScene {...image} />
      </div>
      <FoldRibbon className="z-[1] h-20 sm:h-24 lg:h-32" />
      <div className="shell relative z-[2] flex flex-col justify-center pb-8 pt-10 lg:min-h-[480px] lg:pb-36 lg:pt-14">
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
