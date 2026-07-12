import type { Product } from "@/@types/product";

const CATEGORIES = [
  "Electronics",
  "Home",
  "Outdoors",
  "Toys",
  "Apparel",
  "Books",
  "Sports",
  "Beauty",
];

const ADJECTIVES = [
  "Compact",
  "Premium",
  "Classic",
  "Portable",
  "Smart",
  "Eco",
  "Rugged",
  "Sleek",
];

const NOUNS = [
  "Widget",
  "Gadget",
  "Case",
  "Kit",
  "Tool",
  "Device",
  "Set",
  "Pack",
];

function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateProduct(seed: number, index: number): Product {
  const random = mulberry32(seed + index);
  const adjective = ADJECTIVES[Math.floor(random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(random() * NOUNS.length)];
  const category = CATEGORIES[Math.floor(random() * CATEGORIES.length)];
  const price = Math.round(random() * 19900 + 100) / 100;
  const rating = Math.round(random() * 40 + 10) / 10;

  return {
    id: index,
    name: `${adjective} ${noun} #${index}`,
    category: category ?? CATEGORIES[0]!,
    price,
    rating,
    imageSeed: Math.floor(random() * 1_000_000),
  };
}

export function generateProducts(
  count: number,
  offset: number,
  seed: number,
): Product[] {
  const products: Product[] = [];
  for (let index = offset; index < offset + count; index += 1) {
    products.push(generateProduct(seed, index));
  }
  return products;
}
