# Solution Cat Ltd. — company website

Marketing site for **Solution Cat Ltd.** (Dhaka, Bangladesh), a software company that builds its own Android/iOS apps and also builds apps for clients.
Goal: modern, animation-heavy, but **blazing fast** (target Lighthouse 95+ mobile). English only.

## Read this first (token budget)
Do NOT scan the whole codebase. Read only what the task needs:
- `docs/PROGRESS.md` — what's done, what's next. **Update it at the end of every session.**
- `docs/STRUCTURE.md` — folder layout, components, where content lives
- `docs/DESIGN.md` — colors, type, spacing, animation rules
- `docs/CONTENT.md` — data shapes + real company data (contact, stats, apps, socials)
- `docs/pages/<page>.md` — spec for the page you are building
- `docs/IMAGES.md` — every replaceable image: path, size, where it is used

## Stack (decided — don't add more without asking)
- **Astro** (static output, `output: 'static'`), TypeScript strict
- **Tailwind CSS** (v4, via `@tailwindcss/vite`)
- **GSAP + ScrollTrigger** for scroll/timeline animation; plain CSS for hovers/simple transitions
- **Embla Carousel** (vanilla) for the hero carousel
- **intl-tel-input** for the phone field — lazy-load only when a form is visible/opened
- **Astro Content Collections** (Markdown/MDX) for blog, products, jobs, team
- Forms → **Web3Forms** (key in env). No backend, no database, no CMS.
- Hosting: Vercel for previews now; must stay host-agnostic (plain static `dist/`).
- No React/Vue unless a component truly needs it. Default = `.astro` + small vanilla `<script>`.

## Rules
- Editable content never hard-coded in components: site-wide info → `src/data/site.ts`; lists → content collections.
- Animate only `transform` / `opacity`. Respect `prefers-reduced-motion` everywhere.
- Images via `astro:assets` `<Image>`/`<Picture>` (AVIF/WebP, sized, lazy). Hero first slide image is eager + high priority.
- Load GSAP only on pages/sections that use it; init animations on view.
- Mobile-first, test 360px, 768px, 1024px, 1440px.
- Accessible: semantic HTML, focus states, aria-labels on icon-only links, keyboard-usable menus/modals.
- Placeholder images are fine — real assets come later. Keep sizes/aspect ratios correct so swapping is drop-in.
- Commit messages: short imperative ("Add hero carousel").
