import Image from "next/image";
import Link from "next/link";
import { Heart, Home, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export const metadata = {
  title: "Our Homemade Story",
  description:
    "Meet Sweetilo, a homemade bakery in Lahore serving cakes, chicken bread, nuggets, fries, and brownies. A little sweetness. A taste of home.",
};

const VALUES = [
  {
    icon: Home,
    title: "A homemade heart",
    description:
      "Sweetilo is a home bakery. That sense of warmth and familiarity is at the heart of what we make and how we welcome you.",
  },
  {
    icon: Heart,
    title: "Sweet meets savoury",
    description:
      "A celebration cake, a brownie break, or chicken bread with your favourite snacks. There is room for both at our table.",
  },
  {
    icon: MessageCircle,
    title: "A personal conversation",
    description:
      "Tell us what you have in mind. We will discuss your choices, availability, and order details with you on WhatsApp.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="shell grid items-center gap-10 pb-16 pt-12 sm:pb-24 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow mb-6 text-plum">Our homemade story</p>
          <h1 className="display max-w-xl text-ink">
            A little sweetness.<br />
            <span className="text-plum">A taste of home.</span>
          </h1>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
            We are Sweetilo, a homemade bakery in Lahore. A place for the cake
            at the centre of your celebration, the brownie with your afternoon
            break, and the savoury favourites you love to share.
          </p>
          <Link href="/menu" className="btn btn-primary mt-8">
            Explore our menu
          </Link>
          <p className="mt-9 border-t border-plum/15 pt-6 text-sm text-ink-soft">
            Baked on Cloud9, delivered to your heart.
          </p>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/4.3] overflow-hidden rounded-[2rem] bg-lilac-pale">
            <Image
              src="/hero-lavender-cake.jpg"
              alt="Lavender celebration cake with cream and purple frosting"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 560px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-plum/10 bg-cream px-5 py-4 shadow-sm sm:left-8">
            <Heart aria-hidden="true" className="h-6 w-6 text-plum" strokeWidth={1.3} />
            <div>
              <p className="text-sm font-medium text-ink">Homemade, through and through.</p>
              <p className="mt-1 text-xs text-ink-soft">From our home in Lahore.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-plum/10 bg-white/50">
        <div className="shell py-14 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-4 text-plum">The feeling behind the food</p>
              <h2 className="title max-w-lg text-ink">
                There is something<br />
                <span className="text-plum">special about homemade.</span>
              </h2>
            </div>
            <div className="max-w-xl space-y-5 text-base leading-relaxed text-ink-soft sm:text-lg">
              <p>
                Food has a way of bringing people together. Sometimes it is a
                birthday worth making a fuss over. Sometimes it is simply a
                quiet evening and something good to eat.
              </p>
              <p>
                Our menu is a small collection of those familiar pleasures:
                cakes, chicken bread, nuggets, fries, and brownies. Sweet or
                savoury, for a special occasion or just because.
              </p>
              <p className="text-ink">That is the spirit of Sweetilo. A little closer to home.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-16 sm:py-24" aria-label="What Sweetilo is about">
        <div className="grid gap-5 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-3xl border border-plum/10 bg-cream p-7 sm:p-9">
              <div className="mb-9 flex items-center justify-between text-plum">
                <Icon aria-hidden="true" className="h-7 w-7" strokeWidth={1.25} />
              </div>
              <h3 className="font-serif text-2xl text-ink">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-ink-soft">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell pb-16 sm:pb-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-plum px-7 py-10 text-cream sm:px-12 sm:py-14 lg:flex-row lg:items-center">
          <div>
            <p className="eyebrow mb-4 text-cream/70">From our kitchen to your plans</p>
            <h2 className="title max-w-xl">What can we <span>make for you?</span></h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/80 sm:text-base">
              Browse the menu or tell us about your occasion. We will help you
              work out the details before your order is confirmed.
            </p>
          </div>
          <a
            href={whatsappLink("Hi Sweetilo! I'd like to discuss an order from your homemade bakery.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light shrink-0"
          >
            Let’s talk on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
