import Image from "next/image";

const STUDIO_PILLARS = [
  {
    index: "01",
    title: "Hallmarked 18K Gold",
    text: "Every piece is cast in BIS-hallmarked 18K recycled gold for warm luster and enduring structure.",
  },
  {
    index: "02",
    title: "Hand-Finished Precision",
    text: "Master karigars refine each prong, bezel, and hinge under magnification for seamless comfort.",
  },
  {
    index: "03",
    title: "Timeless Restraint",
    text: "Designed in Kala Ghoda to transition effortlessly from crisp tailoring to evening light.",
  },
];

export default function About() {
  return (
    <section
      id="story"
      className="border-y border-[#111111]/10 bg-[#F5F5F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-24 w-24 bg-[#B7F000] sm:-left-4 sm:-top-4"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#111111] bg-[#111111]">
              <Image
                src="/images/story-editorial.jpg"
                alt="Editorial portrait of a woman in a black blazer wearing a sleek 18K gold herringbone chain necklace"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#111111]/65">
              Kala Ghoda Atelier · Mumbai · Est. 2019
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#111111]/60">
            Our Story
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
            More Than Jewellery. A Personal Statement.
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#111111]/75">
            <p>
              Founded in Mumbai&apos;s historic Kala Ghoda art district, LUMORA
              bridges contemporary architectural minimalism with generational
              Indian goldsmithing. We reject excess ornament in favour of clean
              lines, tactile weight, and quiet confidence.
            </p>
            <p>
              Each ring, pendant, hoop, and cuff is produced in small numbered
              batches. From ethically traced diamonds to hand-burnished satin
              surfaces, our studio crafts jewellery meant to live on the skin
              every single day.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#111111]/15 pt-8 sm:grid-cols-3">
            {STUDIO_PILLARS.map((pillar) => (
              <div key={pillar.index}>
                <span className="inline-block bg-[#B7F000] px-2 py-0.5 font-mono text-[11px] font-bold text-[#111111]">
                  {pillar.index}
                </span>
                <h3 className="mt-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#111111]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]/70">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
