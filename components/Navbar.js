"use client";

import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "Our Story", href: "#story" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ cartCount, onOpenCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }
    if (mobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#111111]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <a
          href="#home"
          className="group inline-flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
          aria-label="LUMORA Modern Jewellery Studio Home"
        >
          <span
            aria-hidden="true"
            className="inline-block h-3.5 w-3.5 rotate-45 border border-[#111111] bg-[#B7F000] transition-transform duration-300 group-hover:rotate-90"
          />
          <span className="font-display text-xl font-semibold tracking-[0.2em] text-[#111111] sm:text-2xl lg:text-[1.7rem] lg:tracking-[0.22em]">
            LUMORA
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111111]/80 transition-colors hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] lg:text-xs lg:tracking-[0.18em] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#B7F000] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag with ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className="relative inline-flex items-center gap-2 border border-[#111111] bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center bg-[#B7F000] px-1.5 font-mono text-[11px] font-bold text-[#111111]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#111111]/20 text-[#111111] transition-colors hover:border-[#111111] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile Navigation"
          className="border-t border-[#111111]/10 bg-white px-4 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between border-b border-[#111111]/10 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-[#111111] transition-colors hover:bg-[#F5F5F2] hover:pl-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 bg-[#B7F000]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
