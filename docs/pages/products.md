# Products page spec (`/products`, `/products/android`, `/products/ios`, `/products/web`)

Decisions: **no app detail pages** (store listing is the detail page), **no ratings on cards**, bottom CTA band yes.
Reuses global Navbar/Footer/Let's Talk modal, AppCard styling from home, tokens from DESIGN.md.

## Step 0 — import the real app list (do this first, before building UI)
Old site only lists 7 apps and some names/links are outdated. Pull the current lists:

**iOS (App Store)** — one call to Apple's public lookup API (developer id 987143880):
`https://itunes.apple.com/lookup?id=987143880&entity=software&limit=200`
For each app use: `trackName`, `trackId`, `trackViewUrl` (strip query string), `artworkUrl512`, `description` (first sentence only, for reference).

**Android (Google Play)** — developer page: `https://play.google.com/store/apps/developer?id=Solution%20Cat%20Ltd`
No official API. Fetch the page (or use the `google-play-scraper` npm package in a throwaway script outside the repo, not as a project dependency) and collect: app name, package id, store URL, icon URL.
Note: known Android package ids use the `com.bluefishapp.*` prefix.

Then:
- Merge apps that exist on both stores into ONE product entry with both URLs (match by name; ask Salman if a match is unclear).
- Download icons into `src/assets/products/icons/<slug>.png` (512px). No hotlinking store images.
- Write/replace entries in `src/content/products/` — one file per app. Keep `featured`/`order` for the 4 home-page apps (pick the most popular if the current featured ones changed names).
- `shortDescription`: rewrite in our own words, max ~90 characters, no store copy pasted.
- Remove the old 7 seed entries that are replaced. Report the final list (name, platforms) in PROGRESS.md.
- Known iOS titles to expect (current names): No Crop & Square For Instagram, Photo Collage Maker & Editing, Color Splash and Photo Editor, Coloring Book Recolor Mandala, Photo Blur Background Effect, Von VPN, CineSlide: Slideshow Maker, AI Object Remover Photo Eraser.

## Routes
Each tab is a real static page (shareable URL, indexed, works without JS). Navbar dropdown links point to these.
| Route | Shows |
|---|---|
| `/products` | All apps (default tab) |
| `/products/android` | apps with `android` in platforms |
| `/products/ios` | apps with `ios` |
| `/products/web` | apps with `web` |
Implement with one shared component/layout + `[platform].astro` via getStaticPaths (plus index). Each route has its own `<title>` + meta description (e.g. "Android Apps by Solution Cat").

## Page layout
1. **Header** (under fixed navbar, account for `--nav-h`): eyebrow "Our products", title e.g. "Apps used by millions", 1–2 line description. Light, minimal — not a full-viewport hero.
2. **Tab bar**: All apps (N) · Android (N) · iOS (N) · Web (N). Counts computed from collection. Tabs are `<a>` links with `aria-current="page"` on active.
   - Active indicator: brand-red pill/underline that slides to the active tab (use Astro view transitions with a shared `transition:name` on the indicator so it animates between routes).
   - Mobile: horizontally scrollable, **sticky under the navbar**.
3. **Grid of cards**: 3 per row desktop, 2 tablet, 1 mobile. Gap matches home sections.
   - Switching tabs: Astro `<ClientRouter />` view transitions — cards fade/slide; page does not flash. Respect reduced motion.
   - Order: by `order`, then name. An app on both stores appears once in All, and in both Android and iOS tabs.
4. **Web tab empty state** (when 0 web apps): illustration/icon, "Our web products are on the way", short line, **Let's Talk** button ("Need a web app built? Let's talk"). Never show fake apps in production.
   - Optional layout-test entries must have `draft: true` → shown in `npm run dev` only, filtered out in production builds.
5. **CTA band** (bottom, before footer): "Have an app idea? Let's build it." + short line + **Let's Talk** button (`data-open-lets-talk`) + secondary link to /services. Brand-tinted background (`--color-brand-soft`) with subtle shapes, consistent with home sections.

## Card design
- Top: app icon (rounded-square like a real app icon, ~72px, soft shadow).
- Name (h3, 1–2 lines max, clamp), one-line `shortDescription` (2 lines max, clamp).
- Platform chips (Android / iOS / Web) small, neutral.
- **Store buttons pinned to the card bottom** (flex column + `mt-auto`) so all cards in a row align.
  - Compact pill buttons with icon + label: "App Store" (Apple glyph), "Google Play" (Play glyph). Only render stores the app has. Open in new tab, `rel="noopener"`, aria-label "Get <App> on Google Play".
  - Full official badges stay in the footer only.
- Hover (desktop, pointer:fine): same tilt + icon zoom + brand glow as home AppCard — reuse, don't duplicate code.
- Whole card is NOT a link (no detail pages); only the store buttons are interactive.

## Done when
- All 4 routes build, counts correct, tabs animate, sticky tab bar on mobile, empty state on Web, CTA opens modal.
- Verified at 1440 / 768 / 360, no horizontal overflow, Lighthouse mobile ≥ 90.
- PROGRESS.md updated (final app list + any decisions).
