import { getCollection, type CollectionEntry } from 'astro:content';
import { blogPage } from '../data/blog';

export type Post = CollectionEntry<'blog'>;

/** Posts per page in the grid (/blog/page/2…). Page 1 also shows the featured (newest) post above the grid. */
export const PAGE_SIZE = 9;

/** Published posts, newest first. `draft: true` posts show in `astro dev` only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function tagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Display label: `data/blog.ts → tagLabels` override, else Title Case of the slug. */
export function tagLabel(tag: string): string {
  const slug = tagSlug(tag);
  return blogPage.tagLabels[slug] ?? slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export type TagCount = { slug: string; label: string; count: number };

/** All tags with post counts, most used first (ties alphabetical). */
export function tagCounts(posts: Post[]): TagCount[] {
  const map = new Map<string, number>();
  for (const p of posts) for (const slug of new Set(p.data.tags.map(tagSlug))) map.set(slug, (map.get(slug) ?? 0) + 1);
  return [...map]
    .map(([slug, count]) => ({ slug, label: tagLabel(slug), count }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
}

export function postsWithTag(posts: Post[], slug: string): Post[] {
  return posts.filter((p) => p.data.tags.some((t) => tagSlug(t) === slug));
}

/**
 * Splits a list for the index pages: page 1 = featured + up to PAGE_SIZE in the grid; later pages = PAGE_SIZE each.
 * Returns one entry per page.
 */
export function paginatePosts(posts: Post[]): { featured?: Post; grid: Post[] }[] {
  if (posts.length === 0) return [{ grid: [] }];
  const [featured, ...rest] = posts;
  const pages: { featured?: Post; grid: Post[] }[] = [{ featured, grid: rest.slice(0, PAGE_SIZE) }];
  for (let i = PAGE_SIZE; i < rest.length; i += PAGE_SIZE) pages.push({ grid: rest.slice(i, i + PAGE_SIZE) });
  return pages;
}

/** Up to `limit` posts sharing the most tags with `post` (then newest); falls back to the latest posts. */
export function relatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const tags = new Set(post.data.tags.map(tagSlug));
  const others = posts.filter((p) => p.id !== post.id);
  const shared = others
    .map((p) => ({ p, n: p.data.tags.filter((t) => tags.has(tagSlug(t))).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n || b.p.data.date.valueOf() - a.p.data.date.valueOf())
    .map((x) => x.p);
  return (shared.length > 0 ? shared : others).slice(0, limit);
}

const dateFmt = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (d: Date) => dateFmt.format(d);
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
