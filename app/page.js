import Link from "next/link";
import Image from "next/image";
import { CakeSlice, Heart, House, MessageCircle, ShoppingBag, UtensilsCrossed } from "lucide-react";
import MenuShowcase from "@/components/MenuShowcase";
import FAQ from "@/components/FAQ";
import Reveal from "@/components/ui/Reveal";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

const PROMISES = [
  { icon: House, title: "Completely homemade", text: "From our kitchen, with care" },
  { icon: Heart, title: "A personal touch", text: "Little details, lots of love" },
  { icon: UtensilsCrossed, title: "Sweet meets savoury", text: "Something for every mood" },
  { icon: MessageCircle, title: "A friendly hello away", text: "Order with us on WhatsApp" },
];

const STEPS = [
  { icon: ShoppingBag, title: "Pick your happy things", text: "Explore our five homemade favourites and add the ones you love to your bag." },
  { icon: MessageCircle, title: "Have a little chat", text: "Share your date, quantities, and special requests with our kitchen on WhatsApp." },
  { icon: Heart, title: "Make the moment yours", text: "We’ll confirm your order, price, and collection or delivery details personally." },
];

export default function HomePage() {
  return (
    <>
      <section className="shell grid items-center gap-10 pb-14 pt-9 md:gap-12 md:pb-16 md:pt-12 lg:grid-cols-[1fr_1.04fr] lg:gap-14 lg:pb-20">
        <div className="hero-rise max-w-xl py-3 lg:py-10">
          <p className="eyebrow">Your neighbourhood homemade bakery</p>
          <h1 className="display mt-5 text-plum-deep">Homemade.<br />Heartfelt.<br />Just for you.</h1>
          <p className="mt-6 max-w-[390px] text-base leading-relaxed text-ink-soft sm:text-lg">From celebration cakes to cosy savoury bites, we make the little moments taste a little more special.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/menu" className="btn btn-primary">Explore our menu</Link>
            <Link href="/custom-order" className="text-link">Make a cake your own</Link>
          </div>
          <div className="mt-9 flex items-center gap-3 border-t border-plum/10 pt-6 lg:mt-11">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lilac-pale/70 text-plum"><Heart size={17} strokeWidth={1.5} aria-hidden="true" /></span>
            <p className="text-sm text-ink-soft">A completely homemade bakery.<br className="sm:hidden" /> <span className="text-ink">Made with love in Lahore.</span></p>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[600px] pl-3 sm:pl-5">
          <div className="photo-frame aspect-[1.05/1] rounded-t-[47%] rounded-b-[28px] md:aspect-[1/1.02] lg:aspect-[1/1.04]">
            <Image src="/hero-lavender-cake.jpg" alt="Lavender and cream celebration cake with delicate piped rosettes" fill priority sizes="(min-width: 1024px) 48vw, 90vw" className="object-cover object-center" />
          </div>
          <div className="handmade-seal absolute -left-1 top-[14%] -rotate-12 sm:-left-3" aria-label="100 percent homemade">
            <Heart size={18} strokeWidth={1.3} aria-hidden="true" />
            <span className="mt-1 font-serif text-[25px] leading-none">100%</span>
            <span className="mt-1 text-[8px] font-semibold tracking-[0.13em]">HOMEMADE</span>
          </div>
          <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-plum/5 bg-white px-5 py-4 shadow-paper sm:right-6">
            <CakeSlice size={25} strokeWidth={1.25} className="text-plum" aria-hidden="true" />
            <div><p className="font-serif text-[21px] leading-tight">Baked for happy moments.</p><p className="mt-1 text-xs text-ink-soft">A little Sweetilo. A lot of love.</p></div>
          </div>
        </div>
      </section>

      <div className="border-y border-plum/10 bg-white/50">
        <ul className="shell grid grid-cols-2 gap-x-5 gap-y-7 py-8 lg:grid-cols-4 lg:py-7">
          {PROMISES.map(({ icon: Icon, title, text }) => <li key={title} className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:justify-center"><Icon size={27} strokeWidth={1.25} className="shrink-0 text-plum-mid" aria-hidden="true" /><div><p className="text-sm font-medium">{title}</p><p className="mt-0.5 text-xs text-ink-soft">{text}</p></div></li>)}
        </ul>
      </div>

      <section id="our-menu" className="shell section-pad">
        <Reveal className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="eyebrow">Fresh from our home kitchen</p><h2 className="title mt-3">Your next little favourite.</h2></div>
          <Link href="/menu" className="text-link self-start sm:self-auto">See the whole menu</Link>
        </Reveal>
        <MenuShowcase />
        <p className="mt-8 text-xs leading-relaxed text-ink-soft">Made to order with a personal touch. Prices, portions, and availability are confirmed on WhatsApp. Images are illustrative.</p>
      </section>

      <section className="bg-[#eee7ef] py-14 md:py-20">
        <div className="shell grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <Reveal className="relative">
            <div className="photo-frame aspect-[1.2/1] rounded-[28px]">
              <Image src="/images/chicken-bread.png" alt="Golden homemade chicken bread, sliced to show its savoury filling" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-4 right-5 rounded-xl bg-cream px-5 py-3 shadow-paper"><p className="font-serif text-2xl text-plum">From our home, to yours.</p></div>
          </Reveal>
          <Reveal delay={80}>
            <p className="eyebrow">The heart behind Sweetilo</p>
            <h2 className="title mt-4">A small kitchen.<br />A whole lot of heart.</h2>
            <p className="mt-6 text-base leading-relaxed text-ink-soft">The best moments often happen around something homemade. A cake shared with your favourite people. Warm chicken bread at tea time. That last brownie everyone has their eye on.</p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">That&apos;s the feeling behind Sweetilo—a completely homemade bakery, bringing a little care and comfort to your table.</p>
            <Link href="/about" className="text-link mt-6">A little more about us</Link>
          </Reveal>
        </div>
      </section>

      <section id="how-to-order" className="shell section-pad">
        <Reveal className="text-center"><p className="eyebrow">Simple, personal, just a message away</p><h2 className="title mt-4">From our kitchen to your plans.</h2></Reveal>
        <div className="mt-12 grid gap-9 md:grid-cols-3 md:gap-12">
          {STEPS.map(({ icon: Icon, title, text }) => <div key={title} className="text-center"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-lilac-mist text-plum"><Icon size={28} strokeWidth={1.25} aria-hidden="true" /></div><h3 className="mt-5 font-serif text-[28px] leading-tight">{title}</h3><p className="mx-auto mt-3 max-w-[310px] text-base leading-relaxed text-ink-soft">{text}</p></div>)}
        </div>
      </section>

      <section className="shell">
        <div className="relative grid overflow-hidden rounded-[30px] bg-plum-deep text-cream md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative z-10 px-7 pb-4 pt-10 sm:px-12 sm:pt-12 md:py-16 lg:px-16">
            <p className="eyebrow !text-lilac-light">For your kind of celebration</p>
            <h2 className="title mt-4">A special day.<br />A very you cake.</h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-cream/75">Tell us your occasion, your favourite flavours, and those little details that make it yours. We&apos;ll take it from there, together.</p>
            <Link href="/custom-order" className="btn btn-light mt-8">Let&apos;s plan your cake</Link>
            <p className="mt-4 text-xs text-cream/60">Please allow at least 3 days for custom cakes.</p>
          </div>
          <div className="relative h-[310px] md:h-auto">
            <div className="absolute inset-x-8 bottom-5 aspect-square rounded-full bg-lilac/10 md:inset-x-4 md:bottom-auto md:top-[12%]" />
            <Image src="/cutouts/lavender-cake-plain.webp" alt="A lavender celebration cake with cream rosettes" fill sizes="(min-width: 768px) 40vw, 85vw" className="object-contain px-8 pb-4 pt-3 md:p-8" />
          </div>
        </div>
      </section>

      <FAQ />

      <section className="border-t border-plum/10 bg-lilac-mist">
        <div className="shell flex flex-col items-start justify-between gap-7 py-12 md:flex-row md:items-center md:py-14">
          <div><p className="eyebrow">Good food starts with a hello</p><h2 className="mt-3 font-serif text-4xl leading-tight tracking-[-0.03em] sm:text-5xl">What can we make for you?</h2></div>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0"><WhatsAppIcon className="h-5 w-5" /> Say hello on WhatsApp</a>
        </div>
      </section>
    </>
  );
}
