// /blog copy (docs/pages/blog.md) — DRAFT, needs client approval. Posts themselves live in src/content/blog.

export const blogPage = {
  seo: {
    title: 'Blog — Insights from our team',
    description:
      'Notes from the Solution Cat team on building Android, iOS and web apps, design, AI and what we learn along the way.',
  },
  header: {
    eyebrow: 'Blog',
    title: 'Insights from our team',
    text: 'Notes on building apps, design, AI and what we learn along the way.',
  },
  /** Tag page header (`{tag}` = label, `{count}` = "1 post" / "3 posts"). */
  tagHeader: {
    eyebrow: 'Blog',
    title: 'Posts about {tag}',
    text: '{count} from our team.',
  },
  allLabel: 'All',
  tagNavLabel: 'Filter posts by tag',
  featuredLabel: 'Latest post',
  moreTitle: 'More posts',
  comingSoon: 'More posts coming soon.',
  empty: 'No posts yet — check back soon.',
  /** Labels that Title Case would get wrong (key = tag slug). */
  tagLabels: { ai: 'AI', ios: 'iOS', ux: 'UX', ui: 'UI', 'ui-ux': 'UI/UX' } as Record<string, string>,
  post: {
    toc: 'On this page',
    updated: 'Updated',
    minRead: 'min read',
    share: 'Share this article',
    copyLink: 'Copy link',
    writtenBy: 'Written by',
    relatedTitle: 'Keep reading',
    backToBlog: 'All posts',
  },
  cta: {
    title: 'Have an app idea?',
    text: 'Tell us what you want to build and we’ll get back to you with honest advice and clear next steps.',
    primary: { label: "Let's talk", href: '/contact' },
    secondary: { label: 'See our apps', href: '/products' },
  },
};
