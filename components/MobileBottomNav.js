"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, CakeSlice, ShoppingBag, BookOpen } from "lucide-react";
import { useBucket } from "@/context/BucketContext";

const itemClass =
  "relative flex min-h-[48px] flex-1 flex-col items-center justify-center gap-1 rounded-full text-xs font-medium transition-colors duration-300";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { toggleBucket, totalItems } = useBucket();

  const link = (href, label, Icon, active) => (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${itemClass} ${active ? "bg-lilac-pale text-plum" : "text-ink-soft"}`}
    >
      <Icon className="h-5 w-5" strokeWidth={1.5} />
      {label}
    </Link>
  );

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-2.5 bottom-3 z-40 mx-auto flex max-w-md items-center rounded-full border border-plum/10 bg-white p-1.5 shadow-lift lg:hidden"
    >
      {link("/", "Home", Home, pathname === "/")}
      {link("/menu", "Menu", UtensilsCrossed, /^\/(menu|category|explore)/.test(pathname))}
      {link("/custom-order", "Custom", CakeSlice, pathname === "/custom-order")}
      <button type="button" onClick={toggleBucket} className={`${itemClass} text-ink-soft`}>
        <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
        Bucket
        {totalItems > 0 && (
          <span className="absolute right-2 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-plum px-1 text-xs text-cream">
            {totalItems}
          </span>
        )}
      </button>
      {link("/about", "Story", BookOpen, pathname === "/about")}
    </nav>
  );
}
