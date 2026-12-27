import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const STEPS = [
  { title: "Prepare", text: "French butter, Belgian chocolate and fresh dairy, measured by hand.", image: "/artisan-cookies.jpg", position: "50% 58%" },
  { title: "Bake", text: "Small batches go into the oven every morning.", image: "/hero-slide-2.jpg", position: "50% 60%" },
  { title: "Finish", text: "Filled, glazed and piped with care.", image: "/ganache-cake.jpg", position: "50% 38%" },
  { title: "Deliver", text: "Boxed chilled and sent across Lahore.", image: "/hero-slide-3.jpg", position: "50% 70%" },
];

export default function Process() {
  return (
    <section className="shell grid gap-12 py-20 lg:grid-cols-[0.6fr_1.4fr] lg:gap-12 lg:py-28">
      {/* One S-curve is used for the top and bottom edge, so slices nest like folded dough */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <clipPath id="slice" clipPathUnits="objectBoundingBox">
          <path d="M0 .36C.05 .17 .2 .15 .44 .14C.68 .13 .84 .07 1 0V.63C.84 .7 .68 .76 .44 .77C.2 .78 .05 .8 0 .99Z" />
        </clipPath>
      </svg>

      <div className="lg:sticky lg:top-36 lg:self-start">
        <Reveal>
          <SectionHeading lead="The" lines={["Sweetilo", "Process"]} />
          <p className="mt-6 max-w-sm max-sm:mx-auto text-base leading-relaxed text-ink-soft sm:text-[17px]">
            No shortcuts, no preservatives, no rushing. Just real ingredients chosen with love, from
            an empty bowl to your doorstep.
          </p>
          <Link href="/about" className="text-link mt-8 text-plum">
            Read our story <ArrowRight className="arrow h-4 w-4 transition-transform" strokeWidth={1.5} />
          </Link>
        </Reveal>
      </div>

      <ol>
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative h-[150px] last:h-[235px] sm:h-[205px] sm:last:h-[320px]">
            <Reveal className="grid h-full grid-cols-[1.55fr_1fr] gap-5 sm:grid-cols-[2fr_1fr] sm:gap-8">
              <div className="relative h-[205px] sm:h-[312px]" style={{ clipPath: "url(#slice)" }}>
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 60vw, 540px"
                  className="object-cover"
                  style={{ objectPosition: step.position }}
                />
              </div>
              <div className="pt-6 sm:pt-10">
                <p className="text-xl font-light sm:text-2xl">0{i + 1}</p>
                <h3 className="text-lg font-medium sm:text-2xl">{step.title}</h3>
                <p className="mt-1 text-sm leading-snug text-ink-soft sm:text-[15px] sm:leading-relaxed">
                  {step.text}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
