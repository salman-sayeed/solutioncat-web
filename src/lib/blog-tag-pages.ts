import { blogPage } from '../data/blog';
import { getPosts, paginatePosts, postsWithTag, tagCounts } from './blog';

/** Every tag page (all pages of every tag) with its BlogIndex props. */
export async function tagPageProps() {
  const posts = await getPosts();
  const tags = tagCounts(posts);
  const h = blogPage.tagHeader;
  return tags.flatMap((tag) => {
    const tagged = postsWithTag(posts, tag.slug);
    const pages = paginatePosts(tagged);
    const countText = `${tagged.length} ${tagged.length === 1 ? 'post' : 'posts'}`;
    return pages.map((p, i) => ({
      params: { tag: tag.slug },
      props: {
        seo: {
          title: `${tag.label} posts${i > 0 ? ` — Page ${i + 1}` : ''} — Blog`,
          description: `Articles about ${tag.label} from the Solution Cat team.`,
        },
        header: {
          eyebrow: h.eyebrow,
          title: h.title.replace('{tag}', tag.label),
          text: h.text.replace('{count}', countText),
        },
        tags,
        total: posts.length,
        activeTag: tag.slug,
        featured: p.featured,
        grid: p.grid,
        page: i + 1,
        pages: pages.length,
        base: `/blog/tag/${tag.slug}`,
      },
    }));
  });
}
