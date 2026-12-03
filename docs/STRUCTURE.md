# Structure

## Folders
```
public/                 favicons, robots.txt, og-default.png, badges/ (official store badges: app-store.svg, google-play.png — don't modify)
src/
  assets/               images processed by astro:assets (products, team, blog, hero, logo)
  assets/placeholders/  placeholder SVGs (app-icon, app-cover, avatar, blog-cover) used by seed content
  components/
    layout/             Navbar.astro, NavLink.astro (text-roll link), MobileMenu.astro, Footer.astro, SEO.astro,
                        LetsTalkModal.astro (global <dialog>, mounted in BaseLayout)
    ui/                 Logo.astro (inlines assets/logo.svg), Icon.astro (inline icon set), Button.astro, SectionHeading.astro,
                        StoreBadges.astro, SocialLinks.astro, Counter.astro (count-up), CtaBand.astro (bottom CTA panel)
    forms/              LeadForm.astro (shared by Let's Talk popup + Contact section/page),
                        ApplyForm.astro (job detail #apply + general application; same script, data-kind="apply"),
                        PhoneInput.astro (intl-tel-input, lazy)
    careers/            CareersHeader + CareersIllustration (inline SVG), WhyJoin, OpenPositions, JobChips, GeneralApplication
    home/               Hero.astro, HeroSlide.astro, StatsBand.astro, WhatWeDo.astro,
                        FeaturedApps.astro, AppCard.astro, HowWeWork.astro, WhyUs.astro,
                        Ratings.astro, LatestPosts.astro, JoinTeam.astro, ContactSection.astro
    products/           ProductsPage.astro (shared by all 4 routes), ProductTabs, ProductCard, ProductsEmpty, ProductsCta
    services/           ServicesHeader, ServicesOverview, ServiceDetails, ProofBand, TechStack, Engagement, Faq
    about/              AboutHeader, OurStory + StoryIllustration (inline SVG), Mission, Values, Journey, Team, TeamCard
    blog/               BlogIndex (shared by /blog, /blog/page/n, tag pages), TagFilter, FeaturedPost, PostCard, PostMeta,
                        TagChips, AuthorAvatar, Pagination, Toc + TocList, ShareRow, AuthorCard, RelatedPosts
  content/              content collections (see CONTENT.md)
    products/  jobs/  blog/  team/
  content.config.ts     collection schemas (zod)
  data/site.ts          nav, contact, socials, stats, store links, booking url, letsTalk + leadForm copy
  layouts/BaseLayout.astro   <head>, Navbar, Footer, LetsTalk modal mounted once
  lib/                  small helpers (nav.ts: isActive; app-ratings.ts: build-time App Store lookup; reading-time.ts;
                        products.ts: getProducts (drafts + order); store-glyphs.ts; tech-logos.ts: simple-icons paths;
                        blog.ts: getPosts/tags/pagination/related; blog-tag-pages.ts; team.ts: initials + socialLinks;
                        jobs.ts: getOpenJobs, jobChips, employmentType)
  data/careers.ts       /careers + job page + ApplyForm copy
  data/blog.ts          /blog copy (headers, labels, tag label overrides, CTA)
  styles/prose.css      article typography (blog post page only)
  data/products.ts      /products page copy (header, tabs, per-route SEO, empty state, CTA)
  data/services.ts      /services page copy (all sections, FAQ, SEO)
  data/about.ts         /about page copy + journey milestones ({ year, title, text }[])
  pages/                index, products/index, products/[platform], services, about (team = #team section; /team redirects via astro.config `redirects`),
                        blog/index, blog/page/[page], blog/tag/[tag]/(index|page/[page]), blog/[slug], rss.xml.ts, careers, careers/[slug], contact, privacy-policy, 404
  scripts/              animations.ts (GSAP setup, lazy), navbar.ts, modal.ts (Let's Talk), lead-form.ts, counter.ts, timeline.ts (About journey line), blog-post.ts (progress bar, ToC highlight, copy link/code), clipboard.ts
  styles/global.css     Tailwind import + @theme tokens (see DESIGN.md)
docs/                   project docs (this folder)
```

## Routes / sitemap
| Route | Page | Spec |
|---|---|---|
| `/` | Home | docs/pages/home.md |
| `/products` + `/products/android` `/ios` `/web` | Products (filtered) | docs/pages/products.md |
| `/services` | Services | docs/pages/services.md |
| `/about` (+ `/about#team`) | About (team section inside) | docs/pages/about.md |
| `/team` | Redirect → `/about#team` (astro.config `redirects`, static meta-refresh page) | — |
| `/blog`, `/blog/page/[n]`, `/blog/tag/[tag]`, `/blog/[slug]`, `/rss.xml` | Blog | docs/pages/blog.md |
| `/careers`, `/careers/[slug]` | Careers + job detail (open jobs only) | docs/pages/careers.md |
| `/career`, `/jobs` | Redirect → `/careers` (old site URLs) | — |
| `/contact` | Contact | docs/pages/contact.md |
| `/privacy-policy` | Privacy Policy | docs/pages/privacy-policy.md |
| `/404` | Not found | — |

## Global pieces
- **Navbar** — logo left; Home · Products ▾ (Android, iOS, Web) · Services · About ▾ (Our Story, Team) · Blog · Careers · Contact · [Schedule a Call] button. Spec in docs/pages/home.md → "Navbar".
- **Footer** — 3 columns + bottom bar. Spec in docs/pages/home.md → "Footer".
- **Let's Talk modal** — one instance in BaseLayout; opened by any element with `data-open-lets-talk` (navbar CTA, hero buttons).
