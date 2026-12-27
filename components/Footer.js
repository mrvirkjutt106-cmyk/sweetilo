import Link from "next/link";
import Image from "next/image";
import { Wave } from "@/components/ui/Fold";
import { CATEGORIES } from "@/data/data";
import { whatsappLink } from "@/lib/site";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/Sweetilo.Pk",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://facebook.com/Sweetilo.Pk",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: whatsappLink(),
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.63C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2ZM12.04 20.16C10.59 20.16 9.17 19.77 7.93 19.03L7.63 18.85L4.51 19.67L5.34 16.63L5.15 16.32C4.34 15.03 3.91 13.51 3.91 11.91C3.91 7.43 7.56 3.78 12.05 3.78C14.22 3.78 16.26 4.63 17.79 6.16C19.32 7.7 20.17 9.74 20.17 11.92C20.16 16.4 16.52 20.16 12.04 20.16Z"/>
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com/@Sweetilo.Pk",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" xmlns="http://www.w3.org/2000/svg">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
      </svg>
    ),
  },
];

function SocialLinks({ className = "" }) {
  return (
    <div className={`gap-2 ${className}`}>
      {socialLinks.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-plum/25 text-plum transition-colors duration-300 hover:bg-plum hover:text-cream"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}

const linkClass = "text-ink-soft transition-colors duration-300 hover:text-plum";

export default function Footer() {
  return (
    <footer className="relative">
      <Wave className="-mb-px text-lilac-pale" />
      <div className="bg-lilac-pale pb-24 pt-1 md:pb-28 md:pt-3 lg:pb-6 lg:pt-4">
        <div className="shell">
          <div className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12">
            <div className="text-center md:text-left">
              <Link href="/" aria-label="Sweetilo home" className="inline-block">
                <Image
                  src="/sweetilo-logo.png"
                  alt="Sweetilo — Baked on Cloud9, delivered to your heart"
                  width={900}
                  height={510}
                  sizes="(min-width: 768px) 165px, 128px"
                  className="h-auto w-[128px] md:w-[165px]"
                />
              </Link>
              <p className="mx-auto mt-2 max-w-[360px] text-[13px] leading-normal md:mt-3 md:max-w-xs md:text-[15px] md:leading-relaxed text-ink-soft md:mx-0">
                Lahore&apos;s micro-batch homemade bakery. COTHM certified baker, halal certified,
                100% French butter.
              </p>
            </div>

            <div className="flex justify-between gap-2 text-center text-[13px] leading-5 md:text-left sm:leading-normal sm:text-[15px] md:contents">
              <div>
                <h2 className="text-sm font-medium text-ink sm:text-[15px]">Collections</h2>
                <ul className="mt-2 space-y-1.5 md:mt-3 md:space-y-2">
                  {CATEGORIES.map((cat) => (
                    <li key={cat.id}>
                      <Link href={`/category/${cat.slug}`} className={linkClass}>
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-medium text-ink sm:text-[15px]">Sweetilo</h2>
                <ul className="mt-2 space-y-1.5 md:mt-3 md:space-y-2">
                  <li><Link href="/menu" className={linkClass}>Full menu</Link></li>
                  <li><Link href="/custom-order" className={linkClass}>Custom orders</Link></li>
                  <li><Link href="/about" className={linkClass}>Our story</Link></li>
                  <li><Link href="/reviews" className={linkClass}>Reviews</Link></li>
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-medium text-ink sm:text-[15px]">Contact</h2>
                <ul className="mt-2 space-y-1.5 md:mt-3 md:space-y-2">
                  <li className="text-ink-soft">10 AM – 1 AM daily</li>
                  <li>
                    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      +92 300 845-SWEET
                    </a>
                  </li>
                  <li>
                    <a href="mailto:sweetilo.pk@gmail.com" className={linkClass}>
                      sweetilo.pk@gmail.com
                    </a>
                  </li>
                </ul>
                <SocialLinks className="mt-4 hidden md:flex" />
              </div>
            </div>

            <SocialLinks className="flex justify-center md:hidden" />
          </div>

          <div className="mt-4 border-t border-plum/15 pt-3 md:mt-7 md:pt-5 text-center text-xs leading-5 text-ink-soft sm:text-sm md:text-left">
            {/* Narrow on phones, so the floating WhatsApp button never covers it */}
            <p className="mx-auto max-w-[220px] sm:max-w-none">
              © {new Date().getFullYear()} Sweetilo Homemade Bakery. Made with love in Lahore, Pakistan.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
