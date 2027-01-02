"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import ProductImage from "@/components/ui/ProductImage";

export default function ProductCard({ product, compact = false }) {
  const { addToBucket } = useBucket();
  const [added, setAdded] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  function add() {
    const result = addToBucket(product, 1);
    if (!result?.success) { setAdded(false); return; }
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  }

  return (
    <article className="group flex h-full flex-col">
      <Link href={`/category/${product.category}`} className={`photo-frame block rounded-[22px] ${compact ? "aspect-[4/4.5]" : "aspect-[4/3.5]"}`} aria-label={`Explore ${product.categoryName}`}>
        <ProductImage src={product.image} alt={product.name} sizes={compact ? "(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} className="menu-photo" />
        {!compact && product.badge && <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1.5 text-xs font-medium text-plum">{product.badge}</span>}
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-plum-mid">{product.kind === "sweet" ? "Something sweet" : "Something savoury"}</p>
        <h3 className={`mt-1 font-serif font-medium leading-tight tracking-[-0.02em] ${compact ? "text-[26px]" : "text-[31px]"}`}><Link href={`/category/${product.category}`} className="transition-colors hover:text-plum">{product.name}</Link></h3>
        <p className={`mt-2 leading-relaxed text-ink-soft ${compact ? "text-sm" : "text-base"}`}>{compact ? product.shortDescription : product.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <span className="text-xs text-ink-soft">Price on request</span>
          <button type="button" onClick={add} aria-label={`Add ${product.name} to your bag`} className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${added ? "border-plum bg-plum text-white" : "border-plum/25 text-plum hover:border-plum hover:bg-plum hover:text-white"}`}>
            {added ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}{added ? "Added" : "Add"}
          </button>
        </div>
      </div>
    </article>
  );
}
