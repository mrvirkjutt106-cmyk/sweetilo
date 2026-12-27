"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import ProductGrid from "@/components/ui/ProductGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { CATEGORIES, PRODUCTS } from "@/data/data";

const matches = (item, query) =>
  [item.name, item.description, ...(item.ingredients || [])].some((text) =>
    text.toLowerCase().includes(query)
  );

// Search, filter and sort over every product. `grouped` shows one section per
// collection until the visitor searches, filters or sorts.
export default function MenuBrowser({ grouped = false }) {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const inputRef = useRef(null);

  // The header search icon links here with #menu-search
  useEffect(() => {
    const focusSearch = () => {
      if (window.location.hash === "#menu-search") inputRef.current?.focus({ preventScroll: true });
    };
    focusSearch();
    window.addEventListener("hashchange", focusSearch);
    return () => window.removeEventListener("hashchange", focusSearch);
  }, []);

  const query = search.trim().toLowerCase();
  const products = useMemo(() => {
    const list = PRODUCTS.filter(
      (item) => (category === "all" || item.category === category) && (!query || matches(item, query))
    );
    if (sortBy === "rating") return list.sort((a, b) => b.rating - a.rating);
    if (sortBy === "name") return list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [category, query, sortBy]);

  const reset = () => {
    setSearch("");
    setCategory("all");
    setSortBy("featured");
  };

  const showGroups = grouped && category === "all" && !query && sortBy === "featured";
  const chips = [{ id: "all", name: "All" }, ...CATEGORIES];

  return (
    <section className="shell pb-16 pt-6 lg:pb-24">
      <div id="menu-search" className="scroll-mt-28 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-plum"
            strokeWidth={1.5}
          />
          <input
            ref={inputRef}
            type="text"
            aria-label="Search the menu"
            placeholder="Search chocolate, rabri, pistachio…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="field !rounded-full !pl-14 !pr-14"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-plum"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          )}
        </div>
        <div className="relative md:w-56">
          <select
            aria-label="Sort the menu"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="field cursor-pointer appearance-none !rounded-full !pl-5 !pr-12"
          >
            <option value="featured">Featured first</option>
            <option value="rating">Top rated</option>
            <option value="name">A to Z</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-plum" />
        </div>
      </div>

      <div className="hide-scrollbar -mx-3.5 mt-5 flex gap-2 overflow-x-auto px-3.5 sm:mx-0 sm:flex-wrap sm:px-0">
        {chips.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setCategory(chip.id)}
            aria-pressed={category === chip.id}
            className={`chip ${category === chip.id ? "chip-active" : ""}`}
          >
            {chip.name}
            <span className="font-light">
              {chip.id === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === chip.id).length}
            </span>
          </button>
        ))}
      </div>

      {showGroups ? (
        CATEGORIES.map((cat) => {
          const [first, ...rest] = cat.name.split(" ");
          return (
            <section key={cat.id} aria-label={cat.name} className="pt-16 lg:pt-20">
              <Reveal>
                <SectionHeading lead={first} lines={[rest.join(" ")]} className="mb-9">
                  {cat.tagline}
                </SectionHeading>
              </Reveal>
              <ProductGrid products={PRODUCTS.filter((p) => p.category === cat.id)} />
            </section>
          );
        })
      ) : (
        <div className="pt-10">
          <p className="mb-7 text-[15px] text-ink-soft" aria-live="polite">
            {products.length} {products.length === 1 ? "treat" : "treats"}
            {query && ` for “${search.trim()}”`}
          </p>
          {products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="rounded-fold bg-lilac-mist px-6 py-20 text-center">
              <h2 className="text-2xl tracking-[-0.02em]">Nothing matches that yet</h2>
              <p className="mx-auto mt-2 max-w-sm text-ink-soft">
                Try another flavour, or tell us what you have in mind as a custom order.
              </p>
              <button type="button" onClick={reset} className="btn btn-primary mt-6">
                Show the full menu
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
