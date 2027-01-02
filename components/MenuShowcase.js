"use client";
import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/data";

export default function MenuShowcase() {
  const [filter, setFilter] = useState("all");
  const products = PRODUCTS.filter((product) => filter === "all" || product.kind === filter);
  return (
    <>
      <div className="mb-9 flex flex-wrap gap-2" role="group" aria-label="Filter homemade favourites">
        {[["all", "All favourites"], ["sweet", "Something sweet"], ["savoury", "Something savoury"]].map(([value, label]) => <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value} className={`chip ${filter === value ? "chip-active" : ""}`}>{label}</button>)}
      </div>
      <p className="sr-only" aria-live="polite">{products.length} homemade favourites</p>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 min-[430px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {products.map((product) => <ProductCard key={product.id} product={product} compact />)}
      </div>
    </>
  );
}
