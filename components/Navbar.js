"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu as MenuIcon, Search, ShoppingBag, X } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Our Menu", href: "/menu" },
  { name: "Custom Orders", href: "/custom-order" },
  { name: "About Us", href: "/about" },
  { name: "Reviews", href: "/reviews" },
];

const iconButton =
  "relative flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-lilac-pale hover:text-plum";

export default function Navbar() {
  const pathname = usePathname();
  const { toggleBucket, totalItems } = useBucket();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Slide away on the way down, come back on the way up
  useEffect(() => {
    let lastY = Math.max(window.scrollY, 0);
    const onScroll = () => {
      const limit = document.documentElement.scrollHeight - window.innerHeight;
      // Clamped so the bounce at either end of the page on iOS doesn't count as a scroll
      const y = Math.min(Math.max(window.scrollY, 0), limit);
      setScrolled(y > 12);
      if (y < 100) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    window.lenis?.stop();
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Close the drawer on route change
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setHidden(false);
  }

  const isActive = (href) =>
    href === "/"
      ? pathname === "/"
      : pathname.startsWith(href) ||
        (href === "/menu" && /^\/(category|explore)/.test(pathname));

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={`sticky top-0 z-50 bg-cream transition-[transform,box-shadow] duration-500 ease-fold ${
          hidden ? "-translate-y-full" : scrolled ? "shadow-[0_10px_30px_-20px_rgba(56,5,79,0.45)]" : ""
        }`}
      >
        <div className="shell flex h-[68px] sm:h-[76px] items-center justify-between gap-6 lg:h-[88px]">
          <Link href="/" className="shrink-0" aria-label="Sweetilo home">
            <Image
              src="/sweetilo-logo.png"
              alt="Sweetilo — Baked on Cloud9, delivered to your heart"
              width={900}
              height={510}
              priority
              sizes="(min-width: 1024px) 124px, 106px"
              className="h-[54px] w-auto sm:h-[60px] lg:h-[70px]"
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative py-2 text-[15px] font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-plum after:transition-transform after:duration-500 after:ease-fold hover:text-plum hover:after:scale-x-100 ${
                  isActive(link.href) ? "text-plum after:scale-x-100" : "text-ink after:scale-x-0"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link href="/menu#menu-search" className={iconButton} aria-label="Search the menu">
              <Search className="h-[22px] w-[22px]" strokeWidth={1.5} />
            </Link>
            <button type="button" onClick={toggleBucket} className={iconButton} aria-label="View your bucket">
              <ShoppingBag className="h-[22px] w-[22px]" strokeWidth={1.5} />
              {totalItems > 0 && (
                <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-plum px-1 text-xs font-medium text-cream">
                  {totalItems}
                </span>
              )}
            </button>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary ml-3 hidden !min-h-[44px] !px-6 !py-2 lg:inline-flex"
            >
              Order Now
              <ArrowRight className="arrow h-4 w-4" strokeWidth={1.5} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={`${iconButton} lg:hidden`}
              aria-label="Open menu"
              aria-expanded={menuOpen}
            >
              <MenuIcon className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] overflow-hidden lg:hidden ${menuOpen ? "" : "pointer-events-none"}`} inert={!menuOpen}>
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-ink/50 transition-opacity duration-500 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-[86vw] max-w-sm flex-col rounded-l-card bg-cream px-6 pb-8 pt-5 transition-transform duration-500 ease-fold ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Image src="/sweetilo-logo.png" alt="" width={900} height={510} sizes="(min-width: 1024px) 124px, 106px" className="h-[60px] w-auto" />
            <button type="button" onClick={() => setMenuOpen(false)} className={iconButton} aria-label="Close menu">
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8 flex flex-1 flex-col overflow-y-auto" data-lenis-prevent>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`border-b border-plum/15 py-4 text-center text-2xl tracking-[-0.02em] ${
                  isActive(link.href) ? "font-light italic text-plum" : "text-ink"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 w-full">
            <WhatsAppIcon />
            Order on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
