export const CATEGORIES = [
  "All Jewellery",
  "Rings",
  "Necklaces",
  "Earrings",
  "Bracelets",
];

export const PRODUCTS = [
  {
    id: "aurelia-emerald-ring",
    name: "Aurelia Emerald Solitaire Ring",
    category: "Rings",
    price: 94500,
    spec: "18K Yellow Gold · 1.1ct Diamond",
    description:
      "An architectural emerald-cut lab diamond elevated on a micro-pavé 18K gold gallery.",
    image: "/images/ring-solitaire.jpg",
    alt: "Aurelia 18K yellow gold solitaire ring with an emerald-cut diamond on a minimalist white surface",
  },
  {
    id: "sovereign-twin-bands",
    name: "Sovereign Interlock Bands",
    category: "Rings",
    price: 42000,
    spec: "18K Solid Gold · 6.4g",
    description:
      "Twin hand-burnished bands sculpted for weightless daily wear, stacked or worn solo.",
    image: "/images/ring-interlock.jpg",
    alt: "Two interlocking brushed 18K gold wedding bands resting on cream silk fabric",
  },
  {
    id: "celeste-cluster-ring",
    name: "Celeste Champagne Cluster Ring",
    category: "Rings",
    price: 68900,
    spec: "18K Rose Gold · Morganite",
    description:
      "Oval-cut champagne gemstones nestled inside a hand-braided 18K gold lattice.",
    image: "/images/ring-pave.jpg",
    alt: "Cluster cocktail ring with oval champagne gemstones in braided gold prongs",
  },
  {
    id: "solstice-oval-pendant",
    name: "Solstice Oval Pendant Necklace",
    category: "Necklaces",
    price: 54200,
    spec: "18K Gold · 45 cm Snake Chain",
    description:
      "A fluid herringbone-snake chain anchoring a mirror-polished sculptural oval frame.",
    image: "/images/necklace-oval.jpg",
    alt: "Sculpted 18K gold oval pendant suspended from a sleek snake chain on warm stone",
  },
  {
    id: "orbital-halo-necklace",
    name: "Orbital Double-Link Necklace",
    category: "Necklaces",
    price: 48750,
    spec: "18K Gold · 42 cm Chain",
    description:
      "Dual-strand cable links joined by a crisp, hand-finished 18K gold horizon ring.",
    image: "/images/necklace-medallion.jpg",
    alt: "Minimalist gold circle pendant on a double-strand gold chain against a dark backdrop",
  },
  {
    id: "torsade-sculpted-hoops",
    name: "Torsade Twisted Gold Hoops",
    category: "Earrings",
    price: 36400,
    spec: "18K Gold · 28 mm Drop",
    description:
      "Supple hollow-form twisted gold hoops crafted for bold presence without the weight.",
    image: "/images/earrings-hoop.jpg",
    alt: "Pair of twisted 18K gold hoop earrings arranged on smooth white stone in editorial lighting",
  },
  {
    id: "lumen-bezel-studs",
    name: "Lumen Bezel Diamond Studs",
    category: "Earrings",
    price: 62000,
    spec: "18K Gold · 0.70ct tw",
    description:
      "Round brilliant diamonds framed in smooth 18K gold bezels for sharp everyday light.",
    image: "/images/earrings-stud.jpg",
    alt: "Pair of bezel-set round diamond stud earrings in 18K yellow gold on limestone",
  },
  {
    id: "aurora-baguette-huggies",
    name: "Aurora Baguette Huggie Hoops",
    category: "Earrings",
    price: 58500,
    spec: "18K Gold · 0.85ct tw",
    description:
      "Channel-set baguette diamonds bordered by delicate pavé edges on an architectural hinge.",
    image: "/images/earrings-diamond-hoop.jpg",
    alt: "18K gold huggie hoop earrings set with baguette and round diamonds on ivory satin",
  },
  {
    id: "atelier-link-bracelet",
    name: "Atelier Bold Link Bracelet",
    category: "Bracelets",
    price: 74000,
    spec: "18K Gold · 18.5 cm",
    description:
      "Hand-soldered oval cable links balanced with a discreet studio box clasp.",
    image: "/images/bracelet-chain.jpg",
    alt: "Chunky 18K gold oval link chain bracelet resting on an editorial fashion magazine",
  },
  {
    id: "vesper-sculpted-bangles",
    name: "Vesper Architectural Bangle Duo",
    category: "Bracelets",
    price: 86500,
    spec: "18K Gold · Set of 2",
    description:
      "Sleek geometric cuffs paired with flush-set diamond stations for modern layering.",
    image: "/images/bracelet-sculpted.jpg",
    alt: "Architectural 18K gold bangles with diamond accents reflected on a minimalist mirror",
  },
];

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(amount) {
  return inrFormatter.format(amount);
}
