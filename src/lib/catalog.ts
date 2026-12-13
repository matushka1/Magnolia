import { STORE } from "./catalog-data";
import type { Product } from "./types";

export const categories = STORE.categories;
export const products = STORE.products;
export const homepage = STORE.homepage;

export function productsIn(category: string): Product[] {
  return products.filter((p) => p.category === category);
}
export function productBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
