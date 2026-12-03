# Blog spec (`/blog`, `/blog/page/[n]`, `/blog/tag/[tag]`, `/blog/[slug]`)

Content: `src/content/blog/*.md|mdx` (schema in content.config.ts). First real post already written:
`ai-is-changing-development-not-replacing-it.md` (author: salman-sayeed, cover = placeholder).
Cleanup: delete `src/content/blog/hello-world.md` (example draft).
Reuses: Navbar/Footer, CTA band, tokens. Production builds exclude `draft: true`.

## Author = team entry, but not always on the team grid
- `src/content/team/salman-sayeed.md` exists as the author (role Full-Stack Developer Intern, GitHub link).
- **Schema change**: add `showOnTeam: z.boolean().default(true)` to the team collection; the About team grid filters out `showOnTeam: false`. Salman's entry is `false` for now (he can flip it later).

## /blog (index)
1. **Header**: eyebrow "Blog"; title "Insights from our team"; subtitle "Notes on building apps, design, AI and what we learn along the way."
2. **Tag filter row**: "All" + each tag with counts → links to `/blog/tag/[tag]` (static pages; no JS filtering). Horizontal scroll on mobile.
3. **Featured post**: the newest post as a large horizontal card (cover left, text right; stacked on mobile).
4. **Grid** of the rest: 3 / 2 / 1 columns. Card: cover (16:9), tags, title, 2-line excerpt (description), author avatar (initials fallback) + name, date, reading time. Whole card is a link; hover: cover zoom + lift.
5. **Pagination**: 9 posts per page (`/blog/page/2`…), prev/next + numbers; hidden when one page.
6. With only 1 post: show just the featured card + a friendly line "More posts coming soon."
7. CTA band at the bottom (reuse).

## /blog/[slug] (post)
- **Header**: tags, title (h1), description, author (avatar + name + role), date, "updated" date if set, reading time (computed from word count, ~200 wpm).
- **Cover** image (16:9, eager, high priority — it's the LCP).
- **Layout**: article column max ~720px for readability. Desktop ≥1280px: sticky **table of contents** on the right built from h2/h3, highlighting the current section (IntersectionObserver). Mobile: collapsible "On this page" above the article. Hide ToC if fewer than 3 headings.
- **Typography**: dedicated `.prose` styles (Tailwind typography plugin is fine, themed with tokens): headings, lists, blockquotes, links in brand color, images rounded, tables scroll horizontally.
- Code blocks: Astro's built-in Shiki highlighting with a light theme + copy button.
- **Share row** after the article: copy link (with "Copied!"), LinkedIn, Facebook, X (share URLs, no third-party scripts).
- **Author card**: avatar, name, role, social icons (from team socials).
- **Related posts**: up to 3 sharing a tag (fallback: latest); hidden if none.
- Reading progress bar (thin brand-red bar under the navbar, transform: scaleX) — reduced-motion safe.
- CTA band at the bottom.

## SEO / feeds
- Per-post title, description, canonical, OG/Twitter tags with the cover as image, `og:type=article`, `article:published_time`.
- `BlogPosting` JSON-LD (headline, author name, datePublished, image).
- **RSS** at `/rss.xml` via `@astrojs/rss`; add `<link rel="alternate" type="application/rss+xml">` in the head.
- Sitemap already handled by @astrojs/sitemap.

## Home page
"Latest from the blog" section on home now has a real post — make sure it shows (and still hides when there are 0 posts).

## Done when
Index, tag pages, pagination logic, post page (ToC, share, author, related, progress bar), RSS all build; verified at 1440/768/360; Lighthouse mobile ≥ 90; PROGRESS.md updated.
