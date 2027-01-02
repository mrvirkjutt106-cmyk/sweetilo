"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/data/data";
import ProductCard from "@/components/ProductCard";

export default function MenuBrowser() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);
  useEffect(() => {
    const focusSearch = () => { if (window.location.hash === "#menu-search") inputRef.current?.focus(); };
    focusSearch();
    window.addEventListener("hashchange", focusSearch);
    return () => window.removeEventListener("hashchange", focusSearch);
  }, []);
  const query = search.trim().toLowerCase();
  const products = useMemo(() => PRODUCTS.filter((product) => (category === "all" || product.category === category) && (!query || [product.name, product.categoryName, product.description, ...(product.keywords || [])].some((text) => text.toLowerCase().includes(query)))), [category, query]);
  const reset = () => { setSearch(""); setCategory("all"); inputRef.current?.focus(); };

  return (
    <section className="shell py-10 md:py-14" aria-label="Browse the Sweetilo menu">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div id="menu-search" className="relative w-full scroll-mt-32 lg:max-w-[390px]">
          <Search size={19} strokeWidth={1.5} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
          <label htmlFor="product-search" className="sr-only">Search the menu</label>
          <input ref={inputRef} id="product-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find your homemade favourite…" className="field !rounded-full !pl-12 !pr-12 [&::-webkit-search-cancel-button]:appearance-none" />
          {search && <button type="button" onClick={() => { setSearch(""); inputRef.current?.focus(); }} aria-label="Clear search" className="icon-button absolute right-1 top-1/2 -translate-y-1/2"><X size={18} /></button>}
        </div>
        <p className="inline-flex items-center gap-2 text-sm text-ink-soft"><SlidersHorizontal size={15} aria-hidden="true" /> A small menu. Made with a lot of care.</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {[{ id: "all", name: "Everything" }, ...CATEGORIES].map((item) => <button key={item.id} type="button" onClick={() => setCategory(item.id)} className={`chip ${category === item.id ? "chip-active" : ""}`} aria-pressed={category === item.id}>{item.name}</button>)}
      </div>
      <p className="mb-7 mt-8 text-sm text-ink-soft" aria-live="polite">{products.length} {products.length === 1 ? "homemade favourite" : "homemade favourites"}{query ? ` matching “${search.trim()}”` : ""}</p>
      {products.length ? (
        <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
          {!query && category === "all" && <div className="flex min-h-[360px] flex-col items-start justify-center rounded-3xl border border-plum/10 bg-lilac-mist p-8 md:p-10"><p className="eyebrow">Make it your own</p><h2 className="mt-4 font-serif text-4xl leading-tight">A cake as special<br />as your occasion.</h2><p className="mt-4 text-base leading-relaxed text-ink-soft">A birthday, a little milestone, or just because. Let&apos;s create something personal.</p><Link href="/custom-order" className="btn btn-primary mt-7">Plan a custom cake</Link></div>}
        </div>
      ) : (
        <div className="rounded-3xl bg-lilac-mist px-6 py-16 text-center">
          <Search size={28} strokeWidth={1.25} className="mx-auto text-plum-mid" aria-hidden="true" />
          <h2 className="mt-5 font-serif text-4xl">Let&apos;s find your favourite.</h2>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">Nothing matches this search. Try cakes, chicken bread, nuggets, fries, or brownies.</p>
          <button type="button" className="btn btn-primary mt-7" onClick={reset}>Show the whole menu</button>
        </div>
      )}
      <div className="mt-14 rounded-2xl border border-plum/10 bg-white p-6 text-sm leading-relaxed text-ink-soft sm:p-8"><span className="font-semibold text-ink">A personal touch, from the first hello.</span> Add your favourites to your bag and share your preferred date. We&apos;ll confirm portions, prices, and availability with you on WhatsApp. Please tell us about any allergies before ordering.</div>
      <p className="mt-5 text-xs text-ink-soft">Images are illustrative. The final presentation of your homemade order may vary.</p>
    </section>
  );
}
