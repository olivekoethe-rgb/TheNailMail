export type Product = {
  slug: string;
  name: string;
  priceCents: number;
  shape: string;
  length: string;
  badge?: string;
  description: string;
  details: string[];
  image: string;
};

export const products: Product[] = [
  {
    slug: "wild-blueberry",
    name: "Wild Blueberry",
    priceCents: 2700,
    shape: "Almond",
    length: "Medium",
    badge: "Bestseller",
    description:
      "Milky cream base with a French tip and navy polka dots, finished with two glossy 3D blueberry charms.",
    details: ["Hand-sculpted 3D blueberry accents", "Includes glue + mini file"],
    image: "/products/wild-blueberry.jpg",
  },
  {
    slug: "sunny-shores",
    name: "Sunny Shores",
    priceCents: 2600,
    shape: "Almond",
    length: "Medium",
    badge: "New",
    description:
      "Sunshine, starfish, and a striped little fish — a beachy mix of coral, mint, and yellow for warm-weather days.",
    details: ["Hand-painted sun, star, and fish accents", "Includes glue + mini file"],
    image: "/products/sunny-shores.jpg",
  },
  {
    slug: "tropical-paradise",
    name: "Tropical Paradise",
    priceCents: 2900,
    shape: "Almond",
    length: "Medium",
    badge: "New",
    description:
      "A statement set of 3D florals, a citrus slice, a butterfly, and a tiny swimsuit charm — every nail tells its own story.",
    details: ["Hand-sculpted 3D charms on accent nails", "Includes glue + mini file"],
    image: "/products/tropical-paradise.jpg",
  },
  {
    slug: "pink-blossom",
    name: "Pink Blossom",
    priceCents: 2800,
    shape: "Almond",
    length: "Medium",
    description:
      "Sheer pink base with hand-painted magenta blossoms, marble swirls, and delicate gold flecks.",
    details: ["Hand-painted floral accents with gold foil detail", "Includes glue + mini file"],
    image: "/products/pink-blossom.jpg",
  },
  {
    slug: "candy-stars",
    name: "Candy Stars",
    priceCents: 2500,
    shape: "Almond",
    length: "Medium",
    description:
      "Bubblegum pink and buttery yellow with polka dots, stripes, and glossy star accents — pure candy-shop energy.",
    details: ["Raised star accent nails", "Includes glue + mini file"],
    image: "/products/candy-stars.jpg",
  },
  {
    slug: "bubblegum-dots",
    name: "Bubblegum Dots",
    priceCents: 2400,
    shape: "Almond",
    length: "Medium",
    description:
      "Soft pink and white French tips scattered with playful polka dots — simple, sweet, and easy to wear daily.",
    details: ["Beginner-friendly, easiest to size", "Includes glue + mini file"],
    image: "/products/bubblegum-dots.jpg",
  },
  {
    slug: "cabana-stripes",
    name: "Cabana Stripes",
    priceCents: 2400,
    shape: "Almond",
    length: "Medium",
    description:
      "Pink, yellow, and sky blue color-blocked in stripes, dots, and a glossy star — poolside energy on every finger.",
    details: ["Mixed pattern accent nails", "Includes glue + mini file"],
    image: "/products/cabana-stripes.jpg",
  },
  {
    slug: "lilac-pearl",
    name: "Lilac Pearl",
    priceCents: 3000,
    shape: "Almond",
    length: "Medium",
    badge: "Bestseller",
    description:
      "Blush French base dressed up with pearls, gold studs, and hand-sculpted 3D lilac flowers for a special-occasion set.",
    details: ["Pearl and gold stud embellishments", "Hand-sculpted 3D florals", "Includes glue + mini file"],
    image: "/products/lilac-pearl.jpg",
  },
  {
    slug: "seaside-stories",
    name: "Seaside Stories",
    priceCents: 2900,
    shape: "Almond",
    length: "Medium",
    badge: "New",
    description:
      "A hand-painted beach diary — sun, starfish, a banana pop, a bow, blueberries, and a tiny lobster on every nail.",
    details: ["Hand-painted scene on every nail", "Includes glue + mini file"],
    image: "/products/seaside-stories.jpg",
  },
  {
    slug: "python-chic",
    name: "Python Chic",
    priceCents: 2600,
    shape: "Almond",
    length: "Medium",
    description:
      "Blush base with a crisp white French tip and a fine snakeskin pattern, finished with tiny rhinestone accents.",
    details: ["Rhinestone accents", "Includes glue + mini file"],
    image: "/products/python-chic.jpg",
  },
  {
    slug: "classic-french",
    name: "Classic French",
    priceCents: 2200,
    shape: "Almond",
    length: "Medium",
    description:
      "The everyday staple — a clean nude base with a crisp white tip that goes with absolutely everything.",
    details: ["Beginner-friendly, easiest to size", "Includes glue + mini file"],
    image: "/products/classic-french.jpg",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const CUSTOM_SLUG_PREFIX = "custom-set";
export const CUSTOM_SET_PRICE_CENTS = 3400;
export const CUSTOM_SET_NAME = "Custom Nail Set";

export const customShapes = ["Almond", "Coffin", "Square", "Stiletto", "Round", "Oval"];
export const customLengths = ["Extra Short", "Short", "Medium", "Long", "Extra Long"];

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
