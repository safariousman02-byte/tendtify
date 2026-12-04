const BASE = "https://dummyjson.com";

// Only fashion categories (per spec)
export const FASHION_CATEGORIES = [
  "womens-dresses",
  "womens-shoes",
  "womens-bags",
  "womens-jewellery",
  "womens-watches",
  "tops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "sunglasses",
] as const;

export type FashionCategory = (typeof FASHION_CATEGORIES)[number];

export type Product = {
  id: number;
  title: string;
  price: number;
  rating: number;
  thumbnail: string;
  category: string;
  images: string[];
};

export type Category = {
  slug: string;
  name: string; // e.g. "Womens Dresses"
};

// Pretty display names for slugs
export function prettyName(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

// All fashion categories as slugs
export async function getFashionCategories(): Promise<Category[]> {
  const data = await getJSON<{ slug: string; name: string }[]>(
    `${BASE}/products/categories`,
  );
  return data
    .filter((c) => (FASHION_CATEGORIES as readonly string[]).includes(c.slug))
    .map((c) => ({ slug: c.slug, name: prettyName(c.slug) }));
}

// First product of a category (used to grab a thumbnail for the card)
export async function getCategoryCover(slug: string): Promise<Product | null> {
  const data = await getJSON<{ products: Product[] }>(
    `${BASE}/products/category/${slug}?limit=1`,
  );
  return data.products[0] ?? null;
}

// Top-rated products (for FeaturedProducts next step)
export async function getTopProducts(limit = 8): Promise<Product[]> {
  const data = await getJSON<{ products: Product[] }>(
    `${BASE}/products?limit=${limit}&sortBy=rating&order=desc`,
  );
  return data.products;
}
