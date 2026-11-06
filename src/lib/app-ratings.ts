// Build-time app ratings (docs/pages/home.md §7).
// App Store: one batched iTunes Lookup request per build (memoised). Play Store: manual values from content.
// Any failure (offline build, timeout, missing app) falls back to the last-known `rating` / `ratingCount` in content.
import type { CollectionEntry } from 'astro:content';

export type AppRating = {
  rating: number;
  ratingCount?: number;
  /** Where the number came from — 'appStore' = live lookup at build time. */
  source: 'appStore' | 'content';
};

type LookupResult = { trackId: number; averageUserRating?: number; userRatingCount?: number };

let lookupCache: Promise<Map<string, LookupResult>> | undefined;

async function lookup(ids: string[]): Promise<Map<string, LookupResult>> {
  const map = new Map<string, LookupResult>();
  if (!ids.length) return map;
  try {
    const res = await fetch(`https://itunes.apple.com/lookup?id=${ids.join(',')}`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { results?: LookupResult[] };
    for (const r of json.results ?? []) map.set(String(r.trackId), r);
  } catch (err) {
    console.warn(`[app-ratings] iTunes lookup failed, using content values: ${(err as Error).message}`);
  }
  return map;
}

/** Ratings keyed by product id. Products without any rating data are left out. */
export async function getAppRatings(products: CollectionEntry<'products'>[]): Promise<Map<string, AppRating>> {
  const ids = products.map((p) => p.data.appStoreId).filter((id): id is string => !!id);
  lookupCache ??= lookup(ids);
  const live = await lookupCache;

  const out = new Map<string, AppRating>();
  for (const p of products) {
    const hit = p.data.appStoreId ? live.get(p.data.appStoreId) : undefined;
    if (hit?.averageUserRating && hit.userRatingCount) {
      out.set(p.id, { rating: hit.averageUserRating, ratingCount: hit.userRatingCount, source: 'appStore' });
    } else if (p.data.rating !== undefined) {
      out.set(p.id, { rating: p.data.rating, ratingCount: p.data.ratingCount, source: 'content' });
    }
  }
  return out;
}
