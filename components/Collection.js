"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Heart, Search, X } from "lucide-react";
import { CATEGORIES } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Collection({
  products,
  activeCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
  cartItems,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All Jewellery" || product.category === activeCategory;
    const matchesSaved = !savedOnly || wishlistIds.includes(product.id);
    const matchesSearch =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.spec.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSaved && matchesSearch;
  });

  function resetFilters() {
    onSelectCategory("All Jewellery");
    setSearchQuery("");
    setSavedOnly(false);
  }

  return (
    <section id="collections" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-[#111111]/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111111]/60">
              Curated Catalogue
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Find Your Signature Piece
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#111111]/70">
              Thoughtfully curated jewellery for every moment.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111111]/45"
                aria-hidden="true"
              />
              <label htmlFor="collection-search" className="sr-only">
                Search jewellery pieces
              </label>
              <input
                id="collection-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search pieces or metals..."
                className="min-h-11 w-full border border-[#111111]/20 bg-[#F5F5F2] py-2 pl-10 pr-9 text-sm text-[#111111] placeholder:text-[#111111]/45 focus:border-[#111111] focus:bg-white focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#111111]/60 hover:text-[#111111]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              aria-pressed={savedOnly}
              className={`inline-flex min-h-11 items-center justify-center gap-2 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                savedOnly
                  ? "border-[#111111] bg-[#B7F000] text-[#111111]"
                  : "border-[#111111]/20 bg-white text-[#111111] hover:border-[#111111]"
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${savedOnly ? "fill-[#111111]" : ""}`}
                aria-hidden="true"
              />
              <span>Saved ({wishlistIds.length})</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter jewellery by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  aria-pressed={isActive}
                  className={`min-h-10 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    isActive
                      ? "border-[#111111] bg-[#111111] text-[#B7F000]"
                      : "border-[#111111]/15 bg-[#F5F5F2] text-[#111111] hover:border-[#111111] hover:bg-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="font-mono text-xs uppercase tracking-[0.16em] text-[#111111]/60"
          >
            Showing {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "piece" : "pieces"}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const bagEntry = cartItems.find((item) => item.id === product.id);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlistIds.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToBag={onAddToBag}
                  quantityInBag={bagEntry ? bagEntry.quantity : 0}
                />
              );
            })}
          </div>
        ) : (
          <div className="mt-10 border border-[#111111]/15 bg-[#F5F5F2] px-6 py-14 text-center">
            <p className="font-display text-2xl font-medium text-[#111111]">
              No pieces match your current selection.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#111111]/70">
              Try switching to All Jewellery or clearing your search filter to
              view the complete LUMORA collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-11 items-center justify-center border border-[#111111] bg-[#111111] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B7F000] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              View All Jewellery
            </button>
          </div>
        )}

        <div className="mt-16 grid grid-cols-1 overflow-hidden border border-[#111111] bg-[#111111] text-white lg:mt-20 lg:grid-cols-12">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7 lg:p-14">
            <span className="inline-flex w-fit items-center bg-[#B7F000] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#111111]">
              Studio Promise
            </span>
            <h3 className="mt-5 font-display text-3xl font-medium leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Make Every Moment Shine.
            </h3>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-white/75">
              Explore pieces designed to last forever. From private bridal
              appointments to bespoke engraving, our Mumbai atelier crafts
              heirlooms tailored to your rhythm.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#B7F000] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B7F000]"
              >
                <span>Request Private Styling</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#story"
                className="inline-flex min-h-12 items-center justify-center border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#B7F000] hover:text-[#B7F000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Read Our Craft
              </a>
            </div>
          </div>

          <div className="relative min-h-72 bg-[#1c1c1c] lg:col-span-5 lg:min-h-full">
            <Image
              src="/images/bracelet-charm.jpg"
              alt="Delicate 18K gold chain bracelets with sculptural charms arranged on crisp white linen"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
