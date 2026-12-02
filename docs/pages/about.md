# About page spec (`/about`, team at `/about#team`)

Decision: ONE page. Team is a section on it, not its own page.
- Navbar dropdown: **About ▾ Our Story** (`/about`) · **Team** (`/about#team`). Smooth scroll with offset for the fixed navbar (`scroll-margin-top`).
- Redirect old URL `/team` → `/about#team` (Astro `redirects` in astro.config, so it works on any host). Update STRUCTURE.md routes table.
Reuses: Navbar/Footer/Let's Talk modal, Counter/stats band, the scroll-drawn line from How We Work, CTA band, tokens from DESIGN.md.
All copy is DRAFT, stored in `src/data/about.ts`. Items marked [CONFIRM] need company approval before launch.

## Section order
1. Header  2. Our story  3. Stats band  4. Mission  5. Values  6. Our journey  7. Team (#team)  8. Join us CTA

## 1. Header
- Eyebrow "About us"; title "Building apps people use every day"; line: "Solution Cat is a software company from Dhaka, Bangladesh, creating Android, iOS and web apps since 2016."
- Light, not full-viewport; subtle abstract shapes.

## 2. Our story
Two columns: text left, **illustration** right (no office photos exist). Illustration: abstract/flat style in brand red + neutrals (team/devices/building theme), inline SVG or optimized image, lazy-loaded, gentle float animation (reduced-motion safe). Mobile: illustration below text, smaller.
Draft text:
> Solution Cat Limited was incorporated in 2016 under the Companies Act (Act XVIII) of Bangladesh. We started by building our own apps for the iOS App Store, focusing on simple, well-crafted tools that people enjoy using every day.
>
> Those apps grew into a portfolio of 20+ products on the App Store and Google Play, used by more than 20 million people worldwide, with several reaching the top charts.
>
> Today we bring that same experience to businesses — designing, building and launching Android, iOS and web apps for clients, and supporting them long after launch.

## 3. Stats band
Reuse the stats band from home (`site.stats`, count-up).

## 4. Mission
Centered statement block, large type, brand-red accent mark:
> **Our mission:** to build reliable, thoughtfully designed software that solves real problems — for millions of users and for every business we work with.
Optional short "Our vision" line beneath: "To be the team businesses trust to turn ideas into apps people love."

## 5. Values — 4 cards
Icon + title + one line. Grid 4 / 2 / 1. Staggered reveal, hover lift.
- **Quality first** — We take the time to get the details right, because small things shape how people feel about an app.
- **Users at the center** — Every decision starts with the people who will use what we build.
- **Honest partnership** — Clear communication, realistic timelines and no hidden surprises.
- **Always improving** — We keep learning new technology and refining our work long after launch.

## 6. Our journey (timeline)
Vertical timeline with a line that draws itself on scroll (GSAP ScrollTrigger scrub, same feel as How We Work); milestones fade in alternating left/right on desktop, single column on mobile. Static under reduced motion.
Milestones are company-growth milestones, NOT individual app launches. Years other than 2016 need company confirmation:
- **2016 — Founded in Dhaka.** Solution Cat Limited is incorporated under the Companies Act of Bangladesh.
- **[CONFIRM year] — First products on the App Store.** We launch our own iOS apps, building our design and engineering foundations.
- **[CONFIRM year] — Reaching the top charts.** Our apps start ranking among the top apps in their categories.
- **[CONFIRM year] — Expanding to Google Play.** Our products reach Android users worldwide.
- **[CONFIRM year] — Millions of users.** Our portfolio passes 20 million users and 30 million downloads.
- **[CONFIRM year] — Building for clients.** We open our team to businesses, delivering Android, iOS and web apps.
- **[CONFIRM year] — AI-powered products.** We bring practical AI features into our apps and client work.
- **Today** — 20+ apps, a growing team, and partners across industries.
Fallback: if the company can't confirm years, render the same milestones as an undated vertical "How we've grown" sequence (numbered steps instead of years) — same animation, no dates shown. Never invent years.
Keep milestones in `src/data/about.ts` as `{ year, title, text }[]` so they're easy to edit/add.

## 7. Team (`id="team"`)
- Heading "Meet the team"; one-line intro: "The people behind our apps."
- **Leadership row**: CEO + Managing Director as larger cards (2 cols, centered).
- **Everyone else**: grid 4 cols desktop, 3 tablet, 2 mobile.
- Data: `team` collection, sorted by `order`. Current list (old site, OK for now): Asif Amin — CEO; Asaduzzaman Khan — Managing Director; Amit Sarkar — iOS Developer; Mehedi Hasan — iOS Developer; Sabet Chowdhury — Android Developer; Meraj Rahman — UX/UI Designer; Rihan Habib — Software Tester. Add `leadership: boolean` field.
- **Schema change**: `socials` object with all optional fields: `facebook`, `linkedin`, `github`, `email`. Render an icon ONLY for fields that are filled — each member chooses what to show. Icons: small circular buttons, brand colour on hover (reuse SocialLinks styling); email → `mailto:`; others open in new tab with `rel="noopener"`; aria-label "<Name> on LinkedIn".
- **Card**: photo (4:5), name, role, social icons row.
  - Hover (pointer:fine): photo grayscale → colour, slight zoom, card lifts.
  - **No photo yet** (`photo` optional): show a stylized initials avatar — initials on a brand-tinted gradient/pattern background, same aspect ratio — so it looks intentional, not missing. When a real photo is added later, it replaces automatically.

## 8. Join us CTA
Reuse CTA band style: "Want to build with us?" + short line "We're always looking for talented people." + button **See open positions** → /careers.

## SEO
Title "About Solution Cat — App Development Company in Dhaka"; meta description from header line. Organization JSON-LD (name, foundingDate 2016, address, logo, sameAs socials).

## Done when
`/about` and `/about#team` work from the navbar (desktop + mobile menu), `/team` redirects, social icons render per member, initials fallback works, timeline animates, verified at 1440/768/360, Lighthouse mobile ≥ 90, PROGRESS.md updated.
