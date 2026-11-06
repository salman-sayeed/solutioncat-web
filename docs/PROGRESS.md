# Progress

Update this file at the end of every session (what you did, what's next, any decisions).

## Status
- [x] Docs, CLAUDE.md, .gitignore, .env.example
- [x] 1. Scaffold Astro (minimal template, TS strict) into this folder; add Tailwind v4, GSAP, Embla, intl-tel-input, @fontsource-variable/plus-jakarta-sans, @astrojs/sitemap, @astrojs/mdx
- [x] 2. global.css tokens from DESIGN.md; `src/data/site.ts` from CONTENT.md; content collections + schemas
- [x] 3. BaseLayout + SEO + Navbar (desktop + mobile menu) + Footer
- [ ] 4. Let's Talk modal + LeadForm (Web3Forms, intl-tel-input, Turnstile, success/error states)  ← **next**
- [ ] 5. Home sections (see docs/pages/home.md), in order
- [ ] 6. Deploy preview to Vercel
- [ ] 7. Remaining pages (specs to be written in docs/pages/*.md before building)

## Open items / waiting on client
- Current app screenshots, team photos (current ones outdated) → placeholders for now
- Real "Why choose us" points; final copy approval
- Web3Forms key tied to their business email
- App ratings: App Store via iTunes Lookup API at build time; Play Store ratings entered manually
- Verify `site.contact.mapUrl` points at the right pin

## Notes for next session
- Brand logo is in: `src/assets/logo.svg` (inlined by `Logo.astro`), favicons (`favicon.svg`, `favicon.ico` 16/32/48, `apple-touch-icon.png`) and `og-default.png` regenerated from it.
- **Step 4 hook-up:** every "Schedule a Call" CTA is `<a href="/contact" data-open-lets-talk>` (navbar + mobile menu). The modal script should `preventDefault()` on those and open the modal; without JS they fall back to /contact. Mount the modal where the comment is in `BaseLayout.astro`. If opened from the mobile menu, the menu already closes itself on click.
- Hero (step 5) must have `data-hero` — navbar uses it to decide when hide-on-scroll starts (falls back to 400px). Hero pads its own top for the fixed navbar (`--nav-h` = 72px); `main` has no top padding.
- `src/pages/index.astro` is a temporary placeholder (heading + tall spacer to test scroll behaviour) — replace in step 5.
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
- `.claude/launch.json` → `astro-dev` (npm run dev, port 4321) for preview.

## Session log
- 2026-11-06 — Project docs created.
- 2026-11-06 — Steps 1–3: Astro scaffold + deps, tokens/site data/collections, BaseLayout/SEO/Navbar/MobileMenu/Footer. Verified in browser at 1440/768/360 (dropdowns, scrolled state, hide/show on scroll, mobile menu open/expand/Esc, no horizontal overflow).
- 2026-11-06 — Replaced the temporary logo with the client's logo: geometric SVG mark + traced wordmark; regenerated favicons and OG image.
- 2026-11-06 — Swapped placeholder store badges for the official ones: App Store SVG (developer.apple.com) and Google Play PNG (play.google.com, transparent padding trimmed, 120px tall). Both shown at 44px.
