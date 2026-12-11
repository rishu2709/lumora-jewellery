import { CATEGORIES } from "@/data/products";

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function PinterestIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9.5 19.5c.35-1.95 1.15-5.35 1.5-6.95-.28-.6-.42-1.42-.1-2.25.55-1.35 2.05-1.9 3.05-1.25.92.6.82 2.25.15 3.6-.45.9-1.15 1.7-2.2 1.55-.68-.1-1.12-.72-.95-1.5" />
    </svg>
  );
}

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B7F000]"
            >
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 rotate-45 bg-[#B7F000]"
              />
              <span className="font-display text-2xl font-semibold tracking-[0.22em] text-white">
                LUMORA
              </span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Modern Jewellery Studio crafting sculptural 18K gold and diamond
              essentials in the heart of Kala Ghoda, Mumbai.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LUMORA on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#B7F000] hover:bg-[#B7F000] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-[#B7F000]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LUMORA on Pinterest"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#B7F000] hover:bg-[#B7F000] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-[#B7F000]"
              >
                <PinterestIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B7F000]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#home" className="transition-colors hover:text-[#B7F000]">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#collections"
                  className="transition-colors hover:text-[#B7F000]"
                >
                  Collections
                </a>
              </li>
              <li>
                <a href="#story" className="transition-colors hover:text-[#B7F000]">
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-[#B7F000]"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B7F000]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#collections"
                    onClick={() => onSelectCategory(category)}
                    className="transition-colors hover:text-[#B7F000]"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B7F000]">
              Studio Contact
            </h3>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-white/75">
              <p>14 Rope Walk Lane, Kala Ghoda</p>
              <p>Fort, Mumbai 400001, India</p>
              <p className="pt-1">
                <a
                  href="mailto:concierge@lumorastudio.in"
                  className="transition-colors hover:text-[#B7F000]"
                >
                  concierge@lumorastudio.in
                </a>
              </p>
              <p>
                <a
                  href="tel:+912248907310"
                  className="transition-colors hover:text-[#B7F000]"
                >
                  +91 22 4890 7310
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 LUMORA Modern Jewellery Studio. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-[0.18em] text-[#B7F000]">
            Made To Be Remembered.
          </p>
        </div>
      </div>
    </footer>
  );
}
