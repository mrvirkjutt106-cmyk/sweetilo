import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Heart, Star, Sunrise, Truck } from "lucide-react";
import SignatureCollection from "@/components/SignatureCollection";
import Process from "@/components/Process";
import CakeStudio from "@/components/CakeStudio";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { FoldBackdrop, FoldRibbon, HeroCutout, Wave } from "@/components/ui/Fold";
import { CATEGORIES, TESTIMONIALS } from "@/data/data";
import { whatsappLink } from "@/lib/site";

const FEATURES = [
  { icon: Award, lines: ["COTHM", "Certified Baker"] },
  { icon: Heart, lines: ["French Butter,", "Belgian Chocolate"] },
  { icon: Sunrise, lines: ["Small Batches", "Baked Daily"] },
  { icon: Truck, lines: ["Chilled Delivery", "Across Lahore"] },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative bg-plum text-cream lg:min-h-[640px] xl:min-h-[700px]">
          <FoldBackdrop />
          <div className="shell relative z-10 pt-10 lg:pt-20">
            <div className="lg:max-w-[46%]">
              <p className="eyebrow text-lilac-pale">
                Lahore&apos;s homemade
                <br />
                cloud bakehouse
              </p>
              <h1 className="display mt-5">
                Baked on
                <br />
                <em>Cloud9</em>
              </h1>
              <p className="mt-6 max-w-sm text-base max-sm:mx-auto leading-relaxed text-lilac-pale sm:text-lg">
                Handcrafted cakes, molten cookies, dessert cups and glass bottle milks, delivered to
                your heart.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-7 max-sm:justify-center">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                  Order Now <ArrowRight className="arrow h-5 w-5" strokeWidth={1.5} />
                </a>
                <Link href="/menu" className="text-link">
                  Explore Menu
                </Link>
              </div>
            </div>
          </div>

          <div className="relative mt-8 h-[390px] w-full sm:h-[560px] lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:h-[94%] lg:w-[58%]">
            <HeroCutout
              src="/cutouts/lavender-cake-plain.webp"
              alt="Lavender drip cake with purple and cream rosettes"
              width={827}
              height={769}
              imageClass="left-1/2 top-[7%] h-auto w-[84%] max-w-[640px] -translate-x-1/2 lg:left-[47%] lg:w-[76%]"
            />
          </div>
          <FoldRibbon className="h-[115px] sm:h-[180px] lg:h-[230px]" />
        </div>

        {/* Today at Sweetilo */}
        <div className="relative bg-lilac-pale">
          <div className="shell flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-10">
            <p className="shrink-0 text-lg lg:border-r lg:border-plum/25 lg:pr-10">
              Today at <em className="font-light">Sweetilo</em>
            </p>
            <ul className="grid flex-1 grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-4">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.slug}`} className="group flex min-h-[64px] items-center gap-3 max-sm:flex-col max-sm:gap-1.5">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center">
                      <Image
                        src={cat.cutout.src}
                        alt=""
                        width={cat.cutout.width}
                        height={cat.cutout.height}
                        sizes="64px"
                        className="max-h-full w-auto object-contain transition-transform duration-700 ease-fold group-hover:scale-110"
                      />
                    </span>
                    <span className="max-w-[7rem] text-[15px] leading-snug transition-colors group-hover:text-plum">
                      {cat.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/menu"
              aria-label="See the full menu"
              className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full bg-cream text-plum shadow-paper transition-colors duration-300 hover:bg-plum hover:text-cream lg:flex"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={1.5} />
            </Link>
          </div>
          <Wave className="-mb-px text-cream" />
        </div>
      </section>

      {/* Signature collection */}
      <section className="shell pb-16 pt-12 lg:pt-16">
        <Reveal>
          <SectionHeading lead="The" lines={["Signature", "Collection"]} className="mb-10 lg:mb-12">
            One favourite from each of our four collections, made by hand and baked in small batches.
          </SectionHeading>
        </Reveal>
        <SignatureCollection />

        <ul className="mt-12 grid grid-cols-2 gap-y-8 lg:mt-16 lg:grid-cols-4 lg:divide-x lg:divide-plum/20">
          {FEATURES.map(({ icon: Icon, lines }) => (
            <li key={lines[0]} className="flex items-center gap-4 max-sm:flex-col max-sm:gap-2.5 lg:justify-center">
              <Icon className="h-8 w-8 shrink-0 text-plum" strokeWidth={1.25} />
              <span className="text-sm leading-snug sm:text-[15px]">
                {lines[0]}
                <br />
                {lines[1]}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="bg-white/0">
        <Wave className="-mb-px text-lilac-mist" flip />
        <div className="bg-lilac-mist">
          <Process />
        </div>
      </div>

      <div className="bg-lilac-mist">
        <Wave className="-mb-px text-plum" />
      </div>
      <CakeStudio />
      <div className="bg-plum">
        <Wave className="-mb-px text-cream" flip />
      </div>

      {/* Reviews */}
      <section id="reviews" className="shell py-16 lg:py-24">
        <Reveal>
          <SectionHeading lead="Loved" lines={["Across Lahore"]} className="mb-10 lg:mb-14" />
        </Reveal>
        <div className="hide-scrollbar -mx-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[11vw] pb-4 sm:-mx-4 sm:px-4 md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.author}
              delay={i * 80}
              className="flex w-[78vw] max-w-[320px] shrink-0 snap-center lg:w-auto lg:max-w-none"
            >
              <figure className="flex w-full flex-col rounded-fold bg-lilac-mist p-7 pt-12">
                <div className="flex gap-1 text-plum max-sm:justify-center" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }, (_, n) => (
                    <Star key={n} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-6 text-sm text-ink-soft">
                  <span className="block font-medium text-ink">{t.author}</span>
                  {t.city}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <Link href="/reviews" className="text-link mt-8 text-plum">
          Read all reviews <ArrowRight className="arrow h-4 w-4 transition-transform" strokeWidth={1.5} />
        </Link>
      </section>
    </>
  );
}
