# Progress

Update this file at the end of every session (what you did, what's next, any decisions).

## Status
- [x] Docs, CLAUDE.md, .gitignore, .env.example
- [x] 1. Scaffold Astro (minimal template, TS strict) into this folder; add Tailwind v4, GSAP, Embla, intl-tel-input, @fontsource-variable/plus-jakarta-sans, @astrojs/sitemap, @astrojs/mdx
- [x] 2. global.css tokens from DESIGN.md; `src/data/site.ts` from CONTENT.md; content collections + schemas
- [x] 3. BaseLayout + SEO + Navbar (desktop + mobile menu) + Footer
- [x] 4. Let's Talk modal + LeadForm (Web3Forms, intl-tel-input, Turnstile, success/error states)
- [ ] 5. Home sections (see docs/pages/home.md), in order  ← **next**
- [ ] 6. Deploy preview to Vercel
- [ ] 7. Remaining pages (specs to be written in docs/pages/*.md before building)

## Open items / waiting on client
- Current app screenshots, team photos (current ones outdated) → placeholders for now
- Real "Why choose us" points; final copy approval
- Web3Forms key tied to their business email
- App ratings: App Store via iTunes Lookup API at build time; Play Store ratings entered manually
- Verify `site.contact.mapUrl` points at the right pin
- Let's Talk / LeadForm copy in `site.letsTalk` + `site.leadForm` is DRAFT
- Turnstile: needs a site key, and Web3Forms must be set up to verify the token server-side (check their Turnstile docs / plan) — until then the widget is client-side only
- Do one real end-to-end Web3Forms submission once the key is tied to the business email (all testing so far used a mocked fetch)

## Notes for next session
- Brand logo is in: `src/assets/logo.svg` (inlined by `Logo.astro`), favicons (`favicon.svg`, `favicon.ico` 16/32/48, `apple-touch-icon.png`) and `og-default.png` regenerated from it.
- **Let's Talk modal:** any element with `data-open-lets-talk` opens it (use `<a href="/contact" data-open-lets-talk>` so no-JS / cmd-click still go to /contact). Hero CTAs in step 5 just need that attribute.
- **Contact section (step 5 #10):** drop in `<LeadForm id="contact" source="Home contact section" />` — `id` must be unique per page (prefixes all field ids). The script inits every `[data-lead-form]` on the page.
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
- **Modal** = native `<dialog>` + `showModal()` (top layer, inert page) with our own: animated close (Esc via `cancel`), backdrop click (press *and* release outside the panel), Tab trap, scroll lock (`html` overflow + scrollbar-gap padding), focus return (falls back to the hamburger when opened from the mobile menu). Desktop focuses the first field; mobile focuses ✕ (no keyboard pop). Enter: fade + scale .96→1 desktop, fade + 24px rise mobile sheet.
- **LeadForm:** intl-tel-input + its utils + CSS load only when the form is within 300px of the viewport, focused, or the modal opens. Its CSS is injected via `?url` + `<link>` — a plain dynamic `import()` of the CSS got hoisted into `<head>` by Astro (render-blocking). Mobile country picker is parented to the `<dialog>` (`fullscreenParent`) so it isn't behind the top layer.
- LeadForm sends JSON to Web3Forms: name, email, phone (E.164), company, website (normalised, `example.com` → `https://example.com/`), needs (comma list), message, source, page, subject "New lead — <name>", `replyto`. Honeypot = Web3Forms `botcheck`. Validation on blur (once typed) + live re-check while an error shows + full check on submit. Error state has Try again (resends same payload) + Edit details + mailto fallback. After success, closing the modal restores an empty form.
- `.claude/launch.json` → `astro-dev` (npm run dev, port 4321) for preview.

## Session log
- 2026-11-06 — Project docs created.
- 2026-11-06 — Steps 1–3: Astro scaffold + deps, tokens/site data/collections, BaseLayout/SEO/Navbar/MobileMenu/Footer. Verified in browser at 1440/768/360 (dropdowns, scrolled state, hide/show on scroll, mobile menu open/expand/Esc, no horizontal overflow).
- 2026-11-06 — Replaced the temporary logo with the client's logo: geometric SVG mark + traced wordmark; regenerated favicons and OG image.
- 2026-11-06 — Step 4: `LetsTalkModal`, `LeadForm`, `PhoneInput`, `scripts/modal.ts`, `scripts/lead-form.ts`; copy in `site.letsTalk`/`site.leadForm`; icons shield/check/check-circle/alert-circle/refresh. Verified at 1440/768/375 with a mocked Web3Forms fetch: open from navbar + mobile menu, validation messages, per-country phone validation, payload shape, loading → error → retry → success, Esc/✕/backdrop close, focus trap + return, scroll lock, mobile country picker inside the dialog, no console errors. Build passes; no extra blocking CSS/JS on page load.
- 2026-11-06 — Step 4 fixes: modal panel was a shrinkable flex child, so on short screens / with a resized textarea it got squashed to the viewport and clipped (stats overlapping, submit cut off, couldn't scroll) → `shrink-0`. Stats moved under the bullets. intl-tel-input overrides were scoped to `.lead-form` (mobile picker lives outside it) and targeted `.iti__dropdown-content` (v29 uses `.iti__country-selector`) → now global; search input keeps the library's icon padding; long country names ellipsize. Privacy line aligned (flex). Safe-area bottom padding on the mobile sheet. Flag button: removed iti's `title` (native tooltip hung outside the field; aria-label still describes it) and inset the button 5px with 8px radius.
- 2026-11-06 — Swapped placeholder store badges for the official ones: App Store SVG (developer.apple.com) and Google Play PNG (play.google.com, transparent padding trimmed, 120px tall). Both shown at 44px.
