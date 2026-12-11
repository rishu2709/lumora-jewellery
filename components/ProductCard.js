"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { formatINR } from "@/data/products";

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  quantityInBag,
}) {
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = setTimeout(() => setJustAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [justAdded]);

  function handleAdd() {
    onAddToBag(product);
    setJustAdded(true);
  }

  return (
    <article className="group flex flex-col border border-[#111111]/12 bg-white transition-colors duration-300 hover:border-[#111111]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F5F2]">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {quantityInBag > 0 && (
          <span className="absolute left-3 top-3 border border-[#111111] bg-[#B7F000] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#111111]">
            In Bag ({quantityInBag})
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-pressed={isWishlisted}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
            isWishlisted
              ? "border-[#111111] bg-[#B7F000] text-[#111111]"
              : "border-[#111111]/15 bg-white/95 text-[#111111] hover:border-[#111111]"
          }`}
        >
          <Heart
            className={`h-4 w-4 transition-transform duration-200 ${
              isWishlisted ? "fill-[#111111] scale-105" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#111111]/60">
              {product.category}
            </span>
            <span className="font-mono text-[10px] text-[#111111]/55">
              {product.spec}
            </span>
          </div>

          <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-[#111111]">
            {product.name}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#111111]/70">
            {product.description}
          </p>
        </div>

        <div className="mt-5 border-t border-[#111111]/10 pt-4">
          <div className="mb-3 flex items-baseline justify-between">
            <span className="text-lg font-semibold tracking-tight text-[#111111]">
              {formatINR(product.price)}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#111111]/55">
              Incl. GST
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex min-h-11 w-full items-center justify-center gap-2 border border-[#111111] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
              justAdded
                ? "bg-[#B7F000] text-[#111111]"
                : "bg-[#111111] text-white hover:bg-[#B7F000] hover:text-[#111111]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
