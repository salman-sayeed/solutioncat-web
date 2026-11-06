# Progress

Update this file at the end of every session (what you did, what's next, any decisions).

## Status
- [x] Docs, CLAUDE.md, .gitignore, .env.example
- [x] 1. Scaffold Astro (minimal template, TS strict) into this folder; add Tailwind v4, GSAP, Embla, intl-tel-input, @fontsource-variable/plus-jakarta-sans, @astrojs/sitemap, @astrojs/mdx
- [x] 2. global.css tokens from DESIGN.md; `src/data/site.ts` from CONTENT.md; content collections + schemas
- [x] 3. BaseLayout + SEO + Navbar (desktop + mobile menu) + Footer
- [x] 4. Let's Talk modal + LeadForm (Web3Forms, intl-tel-input, Turnstile, success/error states)
- [ ] 5. Home sections (see docs/pages/home.md), in order
  - [x] 5a. Hero carousel, Stats band, What We Do
  - [x] 5b. Featured Apps, How We Work, Why Solution Cat
  - [ ] 5c. Ratings, Latest from the blog, Join Our Team, Contact section  ← **next**
- [ ] 6. Deploy preview to Vercel
- [ ] 7. Remaining pages (specs to be written in docs/pages/*.md before building)

## Open items / waiting on client
- Current app screenshots, team photos (current ones outdated) → placeholders for now
- Real "Why choose us" points; final copy approval
- Web3Forms key tied to their business email
- App ratings: App Store via iTunes Lookup API at build time; Play Store ratings entered manually
- Verify `site.contact.mapUrl` points at the right pin
- Hero visuals + What We Do copy/tags in `src/data/home.ts` are DRAFT placeholders (hero images = generated SVG mockups in `src/assets/hero/`, 1200×1000)
- Let's Talk / LeadForm copy in `site.letsTalk` + `site.leadForm` is DRAFT
- `featuredApps` / `howWeWork` / `whyUs` copy in `src/data/home.ts` is DRAFT (Why points = spec's draft list)
- App cards link to `/products/<id>` — those detail pages don't exist yet (step 7)
- Turnstile: needs a site key, and Web3Forms must be set up to verify the token server-side (check their Turnstile docs / plan) — until then the widget is client-side only
- Do one real end-to-end Web3Forms submission once the key is tied to the business email (all testing so far used a mocked fetch)

## Notes for next session
- Brand logo is in: `src/assets/logo.svg` (inlined by `Logo.astro`), favicons (`favicon.svg`, `favicon.ico` 16/32/48, `apple-touch-icon.png`) and `og-default.png` regenerated from it.
- **Let's Talk modal:** any element with `data-open-lets-talk` opens it (use `<a href="/contact" data-open-lets-talk>` so no-JS / cmd-click still go to /contact). Hero CTAs in step 5 just need that attribute.
- **Contact section (step 5 #10):** drop in `<LeadForm id="contact" source="Home contact section" />` — `id` must be unique per page (prefixes all field ids). The script inits every `[data-lead-form]` on the page.
- **Home copy** lives in `src/data/home.ts` (one export per section: `hero`, `whatWeDo`, `featuredApps`, `howWeWork`, `whyUs`; add 5c sections' copy there too). `index.astro` just stacks section components from `components/home/`.
- **Section headings:** `ui/SectionHeading.astro` (`id`, `eyebrow`, `title`, `intro?`, `align`, default slot for extras like a button). Already has `data-reveal`. Use it for every 5c section.
- **Reveal on view:** add `data-reveal` (+ optional `style="--reveal-delay: 90ms"`) and call `initReveal()` from `scripts/reveal.ts` in the component's `<script>`. CSS lives in global.css (only hides under `scripting: enabled` + no reduced motion). Animates the `translate` property, so don't put hover-translate utilities on the same element — put them on a child (see WhatWeDo tiles).
- **Counter:** `ui/Counter.astro` (`value`, `suffix`) — markup holds the final value; script counts up on first view. Reveal and counter observers use a huge top rootMargin so content jumped past (anchors / restored scroll) still ends revealed / at the real value.
- **Button:** `ui/Button.astro` (`href`, `variant` primary|secondary, `icon`, `letsTalk`). Use it for 5c CTAs ("View all posts", "Visit careers").
- **GSAP:** `scripts/animations.ts` → `loadGsap()` (cached dynamic import of gsap + ScrollTrigger, registers the plugin) and `whenNear(el, cb, margin)` (IO, fires once within `margin` px or when already scrolled past). Only `HowWeWork` uses it so far; GSAP chunks are not requested until that section is ~400px away.
- **AppCard** (`components/home/AppCard.astro`, takes a products entry + optional `sizes`) is reusable for /products. Tilt = `scripts/tilt.ts` (`[data-tilt]` wrapper + `[data-tilt-target]` child; fine pointer + hover + motion allowed only). Rating row shows only when `rating` is set in content — 5c's iTunes lookup could feed it too.
- **Ratings (5c):** cards should reuse the product icon/name and `StoreBadges` (pass `null` for a store to hide it).
- Verifying while another session's `astro dev` holds the folder: `.claude/launch.json` → `astro-preview` (serves `dist/`, run `npm run build` first; it moves to a free port if 4322 is taken).
- Type-checking: `astro check` isn't set up (would need `@astrojs/check` + `typescript` as devDeps — ask before adding). `astro build` passes.

## Decisions
- **Astro 7.4** (current release from `create astro`), Tailwind 4.3 via `@tailwindcss/vite`, MDX + sitemap integrations. Also installed `embla-carousel-autoplay` (official Embla plugin, needed for hero autoplay).
- `site` comes from `PUBLIC_SITE_URL` (fallback `https://solutioncat.com`) in `astro.config.mjs`.
- Font: only `wght.css` (normal) of Plus Jakarta Sans imported; latin woff2 preloaded in BaseLayout.
- Font-size token for body copy is `text-copy` (not `text-body`, which is the body *color*). Sizes: `text-display`, `text-h2`, `text-h3`, `text-copy`, `text-small`. Utilities: `container-site`, `section-y`, `text-roll` (+ `roll-trigger` on the hover parent).
- Tailwind v4 `translate-*` utilities set the CSS `translate` property, so transitions must list `translate` (e.g. `transition-[opacity,translate]`), not `transform`.
- Navbar background fades via an opacity layer (no background-color animation). Desktop hide = `data-hidden` on header; scrolled = `data-scrolled`.
- Content: collection entry id = filename = slug (no `slug` field). Seeded 7 products (4 featured) + 7 team members from CONTENT.md with placeholder SVGs in `src/assets/placeholders/`; one example job (`open: false`) and one example post (`draft: true`) so collections aren't empty — delete when real content arrives.
- Team nav/footer link → `/about#team` (team lives inside About per STRUCTURE.md).
- Small inline icon set in `src/components/ui/Icon.astro` (no icon library).
- **Modal** = native `<dialog>` + `showModal()` (top layer, inert page) with our own: animated close (Esc via `cancel`), backdrop click (press *and* release outside the panel), Tab trap, scroll lock (`html` overflow + scrollbar-gap padding), focus return (falls back to the hamburger when opened from the mobile menu). Desktop focuses the first field; mobile focuses ✕ (no keyboard pop). Enter: fade + scale .96→1 desktop, fade + 24px rise mobile sheet.
- **LeadForm:** intl-tel-input + its utils + CSS load only when the form is within 300px of the viewport, focused, or the modal opens. Its CSS is injected via `?url` + `<link>` — a plain dynamic `import()` of the CSS got hoisted into `<head>` by Astro (render-blocking). Mobile country picker is parented to the `<dialog>` (`fullscreenParent`) so it isn't behind the top layer.
- LeadForm sends JSON to Web3Forms: name, email, phone (E.164), company, website (normalised, `example.com` → `https://example.com/`), needs (comma list), message, source, page, subject "New lead — <name>", `replyto`. Honeypot = Web3Forms `botcheck`. Validation on blur (once typed) + live re-check while an error shows + full check on submit. Error state has Try again (resends same payload) + Edit details + mailto fallback. After success, closing the modal restores an empty form.
- `.claude/launch.json` → `astro-dev` (npm run dev, port 4321) for preview; `astro-preview` (built `dist/`, port 4322).
- **Hero:** `components/home/Hero.astro` + `HeroSlide.astro` + `scripts/hero.ts`. Embla loop, autoplay plugin with `playOnInit: false` and all its stopOn* options off — hover / keyboard-focus pausing is ours so it covers the arrows + dots too (mouse-click focus doesn't pause). Dot = progress track; the fill is a CSS `scaleX` animation restarted on `autoplay:timerset`, paused on `timerstopped`; every `select` calls `autoplay.reset()` so each slide gets a full 6s. Non-active slides get `inert` + `data-state="out"` (text fades/rises in on select). Only after `data-ready` do the out-state styles and controls apply, so no-JS = static first slide. Reduced motion: no autoplay, arrow/dot navigation jumps. ←/→ keys work when focus is inside. `aria-live` off while autoplaying, polite otherwise. Slide 1 title is the page `h1`, others `h2`. Slide visual: `<Image>` eager + `fetchpriority=high` on slide 1 only. Floating stat badges (sm+) use real numbers only.
- **What We Do bento:** 3-col grid on lg (Android 2×2 with decorative mockup, iOS + Web stacked, Support full-width row), 2-col on md, 1-col mobile. Tile lift = `translate`; the shadow is a `::after` layer that only animates opacity.
- **Featured apps:** max 4 `featured` products by `order`. Cover 16:10 (placeholder is 1200×750 — keep that ratio for real screenshots), icon overlaps the cover edge. Whole card is a link via the title's stretched `::after`; store badges / website link sit above it (`z-10`). Mobile = scroll-snap row (78% card width, max 320px, gutter-bleed), md 2 cols, lg 4. "View all apps" centred below at every size (per spec).
- **How We Work:** each step except the last owns the connector segment to the next marker (pure CSS positions, exact without JS); `scripts/process.ts` maps one scrubbed progress value (0→1, `top 75%` → `bottom 40%`, scrub .6) to per-segment `scaleX` (lg) / `scaleY` (below) and `data-active` on steps. Lit marker = a brand circle layer fading/scaling in (opacity/transform only). No JS / reduced motion / GSAP load failure = fully drawn, all lit.
- **Why Us:** lg `5fr/7fr` grid, left column `sticky` at nav-h + 3rem with a Let's Talk button; points as cards with icon + faint index number; md 2-col, mobile 1-col.
- New icons: search, pen, code, rocket, layers, trending-up, list-check.
- `site.stats[].icon` added (Icon names). New icons: arrow-left, grid, users, download, trophy, globe, headset, star, android, apple.

## Session log
- 2026-11-06 — Project docs created.
- 2026-11-06 — Steps 1–3: Astro scaffold + deps, tokens/site data/collections, BaseLayout/SEO/Navbar/MobileMenu/Footer. Verified in browser at 1440/768/360 (dropdowns, scrolled state, hide/show on scroll, mobile menu open/expand/Esc, no horizontal overflow).
- 2026-11-06 — Replaced the temporary logo with the client's logo: geometric SVG mark + traced wordmark; regenerated favicons and OG image.
- 2026-11-06 — Step 4: `LetsTalkModal`, `LeadForm`, `PhoneInput`, `scripts/modal.ts`, `scripts/lead-form.ts`; copy in `site.letsTalk`/`site.leadForm`; icons shield/check/check-circle/alert-circle/refresh. Verified at 1440/768/375 with a mocked Web3Forms fetch: open from navbar + mobile menu, validation messages, per-country phone validation, payload shape, loading → error → retry → success, Esc/✕/backdrop close, focus trap + return, scroll lock, mobile country picker inside the dialog, no console errors. Build passes; no extra blocking CSS/JS on page load.
- 2026-11-06 — Step 4 fixes: modal panel was a shrinkable flex child, so on short screens / with a resized textarea it got squashed to the viewport and clipped (stats overlapping, submit cut off, couldn't scroll) → `shrink-0`. Stats moved under the bullets. intl-tel-input overrides were scoped to `.lead-form` (mobile picker lives outside it) and targeted `.iti__dropdown-content` (v29 uses `.iti__country-selector`) → now global; search input keeps the library's icon padding; long country names ellipsize. Privacy line aligned (flex). Safe-area bottom padding on the mobile sheet. Flag button: removed iti's `title` (native tooltip hung outside the field; aria-label still describes it) and inset the button 5px with 8px radius.
- 2026-11-06 — Swapped placeholder store badges for the official ones: App Store SVG (developer.apple.com) and Google Play PNG (play.google.com, transparent padding trimmed, 120px tall). Both shown at 44px.
- 2026-11-06 — Split step 5 into 5a/5b/5c. Built 5a: Hero carousel, Stats band, What We Do (+ Button, Counter, reveal/counter scripts, `data/home.ts`, hero placeholder SVGs). Verified on the production build at 1440×900, 768×1024, 360×740 and 360×640: arrows, dots, swipe, 6s autoplay with dot progress, hover pause, hero Let's Talk opens the modal, counters count up once, reveals fire (incl. when jumping past), no horizontal overflow, no console errors. Fixed during verify: slide decor bleeding into the next slide (slides now clip), reveal/counter stuck when scrolled past in one jump. Not checked in a real browser with reduced motion on.
- 2026-11-06 — Step 5b: `FeaturedApps` + `AppCard` (+ `scripts/tilt.ts`), `HowWeWork` (+ `scripts/process.ts`, `scripts/animations.ts` lazy GSAP), `WhyUs`, `ui/SectionHeading` (WhatWeDo now uses it), copy in `data/home.ts`, 7 icons. Verified on the production build at 1440×900, 768×1024, 360×740: card tilt (~±6°)/zoom/glow on hover, 4→2→swipe-row layouts with snap, timeline draws horizontally (lg) and vertically (below) and steps light in order, GSAP only fetched near the section, Why Us heading stays sticky on lg, no horizontal overflow, no console errors. Note: when the browser pane is hidden rAF/IO stall, so reveals look stuck — not a site bug. Not checked with reduced motion on in a real browser; keyboard focus ring on the stretched card link not visually checked.
