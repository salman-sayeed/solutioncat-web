// Products collection helpers. Every page/section should read products through here so drafts and order stay consistent.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Product = CollectionEntry<'products'>;
export type Platform = Product['data']['platforms'][number];

/** All products, `draft` entries only in dev, sorted by `order` then name. */
export async function getProducts(filter?: (p: Product) => boolean): Promise<Product[]> {
  const all = await getCollection('products', ({ data }) => import.meta.env.DEV || !data.draft);
  return all
    .filter((p) => !filter || filter(p))
    .sort((a, b) => a.data.order - b.data.order || a.data.name.localeCompare(b.data.name));
}
