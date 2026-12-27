"use client";

import { useState } from "react";
import { Check, Plus, Star } from "lucide-react";
import { useBucket } from "@/context/BucketContext";
import ProductImage from "@/components/ui/ProductImage";
import { formatPrice } from "@/lib/site";

export default function ProductCard({ product }) {
  const { addToBucket } = useBucket();
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    addToBucket(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1400);
  };

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-fold bg-lilac-pale">
        <ProductImage
          src={product.image}
          alt={product.name}
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 32vw, 48vw"
          className="transition-transform duration-1000 ease-fold group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute right-3 top-3 max-w-[70%] truncate rounded-full bg-cream px-3 py-1 text-xs font-medium text-plum">
            {product.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3 className="text-base font-medium leading-snug tracking-[-0.01em] text-ink sm:text-lg">
          {product.name}
        </h3>
        <p className="mt-1.5 hidden text-sm leading-relaxed text-ink-soft sm:line-clamp-2">
          {product.description}
        </p>
        <p className="mt-2 flex flex-wrap items-center gap-x-1.5 max-sm:justify-center text-xs text-ink-soft sm:text-sm">
          <Star className="h-3.5 w-3.5 fill-plum text-plum" aria-hidden="true" />
          <span className="sr-only">Rated</span>
          {product.rating} ({product.reviewsCount})
          <span className="hidden sm:inline">· {product.prepTime}</span>
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4 max-sm:justify-center max-sm:gap-x-3">
          <span className="text-base font-medium text-plum sm:text-lg">
            {product.price ? formatPrice(product.price) : "On request"}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to bucket`}
            className="btn btn-primary !min-h-[44px] !gap-2 !px-4 !py-2 !text-sm sm:!px-5"
          >
            {isAdded ? "Added" : "Add"}
            {isAdded ? <Check className="h-4 w-4" strokeWidth={1.75} /> : <Plus className="h-4 w-4" strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </article>
  );
}
