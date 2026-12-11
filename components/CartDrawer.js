"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatINR } from "@/data/products";

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close shopping bag backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-[#111111]/55 backdrop-blur-[2px] transition-opacity"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#111111] bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#111111]/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-2xl font-medium text-[#111111]">
              Shopping Bag
            </h2>
            <span className="bg-[#B7F000] px-2 py-0.5 font-mono text-xs font-bold text-[#111111]">
              {totalCount}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#111111]/15 text-[#111111] transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center border border-[#111111]/15 bg-[#F5F5F2]">
                <ShoppingBag
                  className="h-6 w-6 text-[#111111]/60"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-5 font-display text-2xl font-medium text-[#111111]">
                Your bag is currently empty
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#111111]/65">
                Explore our signature 18K gold rings, necklaces, earrings, and
                bracelets to curate your selection.
              </p>
              <a
                href="#collections"
                onClick={onClose}
                className="mt-6 inline-flex min-h-11 items-center justify-center border border-[#111111] bg-[#111111] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#B7F000] hover:text-[#111111]"
              >
                Explore Collection
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#111111]/10">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden border border-[#111111]/10 bg-[#F5F5F2]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#111111]/55">
                          {item.category}
                        </p>
                        <h3 className="mt-0.5 text-sm font-semibold text-[#111111]">
                          {item.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="p-1 text-[#111111]/50 transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-[#111111]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#111111]/20">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#111111] hover:bg-[#F5F5F2]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-8 text-center font-mono text-xs font-semibold text-[#111111]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#111111] hover:bg-[#F5F5F2]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#111111]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#111111]/10 bg-[#F5F5F2] px-5 py-5 sm:px-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]/70">
                Estimated Subtotal
              </span>
              <span className="font-display text-2xl font-semibold text-[#111111]">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#111111]/60">
              Complimentary insured delivery across India. Studio showcase —
              reserve pieces via enquiry.
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex min-h-11 w-full items-center justify-center border border-[#111111] bg-[#B7F000] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                Enquire About Selected Pieces
              </a>
              <button
                type="button"
                onClick={onClearCart}
                className="inline-flex min-h-10 w-full items-center justify-center border border-[#111111]/20 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111]/80 transition-colors hover:border-[#111111] hover:text-[#111111]"
              >
                Clear Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
