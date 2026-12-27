import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Flame, Heart, Leaf, ShieldCheck } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { Wave } from "@/components/ui/Fold";

export const metadata = { title: "Our Story — Sweetilo" };

const VALUES = [
  { icon: ShieldCheck, title: "No shortcuts", text: "We whip, fold and steep every element patiently to keep delicate flavours and textures." },
  { icon: Leaf, title: "No preservatives", text: "Nothing artificial. Pure French butter, fresh milk and rich Belgian cocoa." },
  { icon: Heart, title: "Real ingredients", text: "Every vanilla pod, hazelnut praline and berry compote is chosen with love." },
  { icon: Flame, title: "Baked at dawn", text: "Ovens fire up every morning so your order arrives fresh, fragrant and comforting." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="COTHM certified baker"
        title={<>The Story Behind <em>Sweetilo</em></>}
        image={{
          src: "/cutouts/chocolate-tower.webp",
          alt: "Five-tier chocolate cake with ganache rosettes and gold leaf",
          width: 421,
          height: 643,
          imageClass: "bottom-[1%] left-1/2 h-[93%] w-auto -translate-x-1/2",
        }}
      >
        A homemade bakehouse born out of love for genuine craftsmanship and unforgettable sweetness.
      </PageHero>

      <section className="shell grid items-center gap-12 pb-20 pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:pb-28">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-fold bg-lilac-pale">
            <Image
              src="/hero-slide-2.jpg"
              alt="Baker breaking open a freshly baked chocolate chunk cookie"
              fill
              sizes="(max-width: 1024px) 90vw, 460px"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={100}>
          <blockquote className="text-[clamp(1.125rem,2.5vw,2.05rem)] leading-[1.5] lg:leading-[1.38] tracking-[-0.015em]">
            “Hi, I’m a COTHM Certified Baker. But more than a title, I’m someone with a dream. A dream
            of creating a little haven for all the sweet tooths out there. A place where it’s not just
            about cake, pastry, or dessert. It’s about <em className="font-light">a spoonful of joy. A taste of home.</em>{" "}
            And love, baked into every layer.”
          </blockquote>
          <p className="mt-8 text-base">
            <span className="font-medium">Founder &amp; Head Baker</span>
            <span className="block text-ink-soft">Sweetilo Cloud Bakehouse</span>
          </p>
        </Reveal>
      </section>

      <Wave className="-mb-px text-plum" />
      <section className="bg-plum text-cream">
        <div className="shell grid gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-24">
          <Reveal>
            <h2 className="title">
              What <em>homemade</em> means to us
            </h2>
          </Reveal>
          <Reveal delay={100} className="space-y-6 text-lg leading-relaxed text-lilac-pale">
            <p>
              “When you take a bite from me, I want you to feel comfort, warmth, and the kind of care
              you only get from home. Because desserts should do more than satisfy cravings. They
              should make your heart smile too.”
            </p>
            <p>
              “Because homemade is more than just flour and sugar. It’s the warmth of an oven at noon,
              the smell of vanilla that feels like childhood... Homemade means no shortcuts, no
              preservatives, no rushing — just real ingredients chosen with love...”
            </p>
            <p className="text-xl text-cream sm:text-2xl">
              “When you take a bite of something homemade, you’re not just tasting cake.{" "}
              <em className="font-light">You’re tasting home.</em>”
            </p>
          </Reveal>
        </div>
      </section>
      <div className="bg-plum">
        <Wave className="-mb-px text-cream" flip />
      </div>

      <section className="shell pb-20 pt-14 lg:pb-28">
        <Reveal>
          <SectionHeading lead="How" lines={["We Bake"]} className="mb-10" />
        </Reveal>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 70}>
                <Icon className="h-9 w-9 text-plum max-sm:mx-auto" strokeWidth={1.25} />
                <h3 className="mt-4 text-xl tracking-[-0.01em]">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-center gap-7 max-sm:justify-center">
          <Link href="/menu" className="btn btn-primary">
            Taste it yourself <ArrowRight className="arrow h-5 w-5" strokeWidth={1.5} />
          </Link>
          <Link href="/custom-order" className="text-link text-plum">
            Plan a custom order
          </Link>
        </div>
      </section>
    </>
  );
}
