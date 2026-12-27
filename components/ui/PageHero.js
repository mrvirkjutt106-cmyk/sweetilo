import { FoldBackdrop, FoldRibbon, HeroCutout } from "@/components/ui/Fold";

// Header used by every inner page, so the whole site opens the same way.
export default function PageHero({ eyebrow, title, children, image, actions }) {
  return (
    <section className="relative flex flex-col overflow-hidden bg-plum text-cream lg:block">
      <FoldBackdrop />
      <div className="relative order-last h-[305px] w-full sm:h-[430px] lg:absolute lg:right-0 lg:top-0 lg:h-[90%] lg:w-1/2">
        <HeroCutout {...image} />
      </div>
      <FoldRibbon className="z-[1] h-20 sm:h-24 lg:h-32" />
      <div className="shell relative z-[2] flex flex-col justify-center pb-6 pt-10 lg:min-h-[540px] lg:pb-36 lg:pt-14">
        <div className="lg:max-w-[50%] lg:pr-10">
          <p className="eyebrow text-lilac-pale">{eyebrow}</p>
          <h1 className="display mt-4 !text-[clamp(2.6rem,5.2vw,4.5rem)]">{title}</h1>
          {children && (
            <div className="mt-5 max-w-md max-sm:mx-auto text-base leading-relaxed text-lilac-pale sm:text-[17px]">
              {children}
            </div>
          )}
          {actions && <div className="mt-8 flex flex-wrap items-center gap-6 max-sm:justify-center">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
