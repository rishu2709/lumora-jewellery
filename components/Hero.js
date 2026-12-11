import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-[#111111]/10 bg-white"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2.5 border border-[#111111] bg-[#B7F000] px-3.5 py-1.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#111111]"
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#111111]">
              MADE TO BE REMEMBERED.
            </span>
          </div>

          <h1 className="font-display text-4xl font-medium leading-[1.04] tracking-tight text-[#111111] sm:text-5xl lg:text-[4.25rem]">
            Jewellery That Speaks Your Style.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#111111]/75 sm:text-lg">
            Discover timeless pieces crafted to celebrate your individuality.
            Architectural silhouettes in hallmarked 18K gold and ethically
            traced diamonds, shaped in our Mumbai studio.
          </p>

          <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#collections"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 border border-[#111111] bg-[#111111] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#B7F000] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#story"
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#111111] bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#111111] transition-colors hover:bg-[#F5F5F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <span>Discover Our Story</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-10 grid w-full grid-cols-3 gap-4 border-t border-[#111111]/10 pt-6 sm:max-w-md">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#111111]/55">
                Metal Purity
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#111111]">
                18K Recycled Gold
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#111111]/55">
                Stones
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#111111]">
                Conflict-Free
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#111111]/55">
                Studio
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#111111]">
                Mumbai Atelier
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-full w-full bg-[#B7F000] sm:-bottom-4 sm:-right-4"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#111111] bg-[#F5F5F2] sm:aspect-[5/6]">
              <Image
                src="/images/hero-editorial.jpg"
                alt="Editorial portrait of a woman wearing layered 18K gold necklaces, sculptural rings, and a diamond open cuff bracelet"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border border-[#111111]/15 bg-white/95 px-4 py-3 backdrop-blur-sm sm:right-auto sm:min-w-72">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#111111]/60">
                    LUMORA STUDIO · 04
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111111]">
                    Signature Layered Gold Edit
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="ml-4 inline-block h-3 w-3 shrink-0 bg-[#B7F000] ring-1 ring-[#111111]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
