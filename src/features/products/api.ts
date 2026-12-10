// src/features/products/api.ts

const BASE_URL = 'https://dummyjson.com';

// All fashion categories we want to show on the Home page
export const FASHION_CATEGORIES = [
  'womens-dresses',
  'womens-shoes',
  'womens-bags',
  'womens-jewellery',
  'womens-watches',
  'tops',
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
  'sunglasses',
] as const;

// TypeScript Types
export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
  category: string;
};

export type Category = {
  slug: string;
  name: string;
};

// Helper to format slugs into readable names (e.g., "womens-dresses" -> "Womens Dresses")
export function prettyName(slug: string) {
  return slug.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

// Fetch all fashion categories
export async function getFashionCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  
  const data = await res.json();
  return data
    .filter((c: any) => (FASHION_CATEGORIES as readonly string[]).includes(c.slug))
    .map((c: any) => ({ slug: c.slug, name: prettyName(c.slug) }));
}

// Fetch products by a specific category
export async function getProductsByCategory(slug: string, limit = 4): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products/category/${slug}?limit=${limit}`);
  if (!res.ok) throw new Error(`Failed to fetch products for ${slug}`);
  
  const data = await res.json();
  return data.products;
}

// Fetch new arrivals (just sorting by newest ID)
export async function getNewArrivals(limit = 4): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=0`);
  if (!res.ok) throw new Error('Failed to fetch new arrivals');
  const data = await res.json();
  return data.products;
}

// Fetch trending (top rated)
export async function getTrendingProducts(limit = 4): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}&sortBy=rating&order=desc`);
  if (!res.ok) throw new Error('Failed to fetch trending');
  const data = await res.json();
  return data.products;
}