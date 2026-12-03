// /rss.xml — published blog posts (docs/pages/blog.md → SEO / feeds).
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../data/site';
import { blogPage } from '../data/blog';
import { getPosts, tagLabel } from '../lib/blog';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const items = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.date,
    link: `/blog/${post.id}`,
    categories: post.data.tags.map(tagLabel),
  }));
  return rss({
    title: `${site.shortName} Blog`,
    description: blogPage.seo.description,
    site: context.site!,
    items,
    customData: '<language>en</language>',
  });
}
