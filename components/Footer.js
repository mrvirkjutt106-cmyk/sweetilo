import Link from "next/link";
import { Heart, Instagram, Mail, MapPin } from "lucide-react";
import { CATEGORIES } from "@/data/data";
import { WHATSAPP_NUMBER, whatsappLink } from "@/lib/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="bg-[#31132e] text-cream">
      <div className="shell pb-7 pt-14 md:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-14">
          <div>
            <Link href="/" aria-label="Sweetilo home" className="inline-block font-serif text-[58px] leading-none tracking-[-0.055em]">sweetilo.</Link>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-lilac-light">Happiness, homemade.</p>
            <p className="mt-6 max-w-[270px] text-sm leading-7 text-cream/70">A little sweetness, a little savoury goodness, and a whole lot of heart. A completely homemade bakery in Lahore.</p>
            <div className="mt-5 flex items-center gap-2">
              <a href="https://instagram.com/Sweetilo.Pk" target="_blank" rel="noopener noreferrer" aria-label="Sweetilo on Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-white/10"><Instagram size={18} strokeWidth={1.5} /></a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Sweetilo on WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 transition-colors hover:bg-white/10"><WhatsAppIcon className="h-5 w-5" /></a>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold">From our kitchen</h2>
            <ul>{CATEGORIES.map((category) => <li key={category.id}><Link href={`/category/${category.slug}`} className="footer-link">{category.name}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold">A little more Sweetilo</h2>
            <ul>
              <li><Link href="/about" className="footer-link">Our story</Link></li>
              <li><Link href="/custom-order" className="footer-link">Custom cakes</Link></li>
              <li><Link href="/#how-to-order" className="footer-link">How to order</Link></li>
              <li><Link href="/#questions" className="footer-link">A few helpful answers</Link></li>
              <li><Link href="/reviews" className="footer-link">Share feedback</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold">Say hello</h2>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="footer-link gap-2"><WhatsAppIcon className="h-4 w-4 shrink-0" /> +{WHATSAPP_NUMBER.replace(/^(92)(\d{3})(\d{7})$/, "$1 $2 $3")}</a>
            <a href="mailto:sweetilo.pk@gmail.com" className="footer-link gap-2 break-all"><Mail size={16} className="shrink-0" /> sweetilo.pk@gmail.com</a>
            <p className="mt-2 flex items-center gap-2 text-sm text-cream/75"><MapPin size={16} className="shrink-0" /> Lahore, Pakistan</p>
            <p className="mt-5 text-xs leading-6 text-cream/55">Collection, delivery, and availability are confirmed personally when you order.</p>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-6 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© Sweetilo Homemade Bakery. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">Baked on Cloud9, delivered to your heart <Heart size={12} aria-hidden="true" /></p>
        </div>
      </div>
    </footer>
  );
}
