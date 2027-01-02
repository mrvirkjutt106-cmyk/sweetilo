"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Menu, ShoppingBag, X } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

const LINKS = [
  { name: "Home", href: "/" },
  { name: "Our menu", href: "/menu" },
  { name: "Our story", href: "/about" },
  { name: "Custom cakes", href: "/custom-order" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { toggleBucket, totalItems } = useBucket();
  const dialogRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href) => href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/menu" && pathname.startsWith("/category/"));

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [menuOpen]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <div className="bg-plum-deep text-cream">
        <div className="shell flex min-h-9 items-center justify-center gap-2 py-2 text-xs tracking-wide sm:justify-between">
          <span className="inline-flex items-center gap-2"><Heart size={12} strokeWidth={1.6} aria-hidden="true" /> A little love from our home kitchen</span>
          <span className="hidden sm:block">Homemade in Lahore · Made for your moments</span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-plum/10 bg-cream/95 backdrop-blur-xl">
        <div className="shell flex h-[80px] items-center justify-between gap-4 lg:h-[92px]">
          <Link href="/" aria-label="Sweetilo home" className="shrink-0 rounded-lg">
            <Image src="/sweetilo-logo.png" alt="Sweetilo — homemade bakery" width={900} height={510} sizes="120px" priority className="h-[65px] w-[115px] object-contain lg:h-[75px] lg:w-[132px]" />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            {LINKS.map(({ name, href }) => (
              <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={`relative py-3 text-sm transition-colors hover:text-plum ${isActive(href) ? "font-semibold text-plum after:absolute after:bottom-1 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-plum" : "text-ink-soft"}`}>{name}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <button type="button" onClick={toggleBucket} className="icon-button relative" aria-label={`Open your bag, ${totalItems} ${totalItems === 1 ? "item" : "items"}`} aria-haspopup="dialog">
              <ShoppingBag size={22} strokeWidth={1.5} aria-hidden="true" />
              {totalItems > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-plum px-1 text-[11px] font-semibold text-white">{totalItems}</span>}
            </button>
            <Link href="/menu" className="btn btn-primary hidden !min-h-11 !px-6 !py-3 sm:inline-flex">Let&apos;s order</Link>
            <button type="button" onClick={openMenu} className="icon-button lg:hidden" aria-label="Open navigation" aria-controls="mobile-navigation" aria-expanded={menuOpen} aria-haspopup="dialog"><Menu size={24} strokeWidth={1.5} /></button>
          </div>
        </div>
      </header>
      <dialog id="mobile-navigation" ref={dialogRef} className="nav-dialog" aria-labelledby="mobile-nav-title" onClose={() => setMenuOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}>
        <div className="flex min-h-full flex-col p-7">
          <div className="flex items-center justify-between">
            <p id="mobile-nav-title" className="font-serif text-4xl text-plum">sweetilo.</p>
            <button type="button" onClick={closeMenu} className="icon-button" aria-label="Close navigation"><X size={22} /></button>
          </div>
          <p className="eyebrow mt-2">Happiness, homemade.</p>
          <nav aria-label="Mobile navigation" className="my-10 flex flex-col">
            {LINKS.map(({ href, name }) => <Link key={href} href={href} onClick={closeMenu} aria-current={isActive(href) ? "page" : undefined} className={`border-b border-plum/10 py-5 font-serif text-3xl ${isActive(href) ? "text-plum" : "text-ink"}`}>{name}</Link>)}
          </nav>
          <div className="mt-auto">
            <p className="mb-6 text-sm leading-relaxed text-ink-soft">Cakes, chicken bread, nuggets, fries, and brownies. From our home to your table.</p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full"><WhatsAppIcon className="h-5 w-5" /> Chat with our kitchen</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
