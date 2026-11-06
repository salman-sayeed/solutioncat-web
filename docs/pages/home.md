# Home page spec (`/`)

Section order:
1. Hero carousel  2. Stats band  3. What We Do  4. Featured Apps  5. How We Work  6. Why Solution Cat
7. Ratings (store reviews)  8. Latest from the blog (hide if 0 posts)  9. Join Our Team  10. Contact

Copy below is DRAFT — keep it in one place per section so it's easy to replace.

---
## Navbar (global, in BaseLayout)
- Logo left. Links: Home · Products ▾ (Android, iOS, Web) · Services · About ▾ (Team) · Blog · Careers · Contact. Right: **Schedule a Call** pill button (brand red) → opens Let's Talk modal.
- Dropdowns open on hover (desktop) and on click/Enter (keyboard). Small fade + 8px drop.
- Hover = text-roll effect (DESIGN.md). Active page = brand color.
- **Transparent** at top over hero → **white bg + subtle bottom border/shadow** after ~40px scroll (transition 300ms).
- **Desktop:** hide on scroll down, show on scroll up (after leaving hero).
- **Mobile (< 1024px): always fixed/visible.** Logo · Schedule a Call (compact) · hamburger. Hamburger opens full-screen menu, links stagger in, sub-items expandable, closes on link click / Esc. Lock body scroll while open.

## 1. Hero carousel
- Height `100svh` (min ~640px), sits under the transparent navbar (content padded for nav height).
- Embla carousel, all slides **light** backgrounds (soft tints/gradient-free shapes, abstract blobs, grid pattern) — never dark.
- Controls: gray circular prev/next arrows (left/right edges, desktop), dots at bottom center that fill as a progress bar during autoplay. Autoplay ~6s, pause on hover/focus, swipe on touch, no autoplay under reduced motion. Loop.
- Slide layout: text left (eyebrow, title, description, CTA), visual right. Mobile: stacked, text first.
- Slide 1 image eager/high priority; others lazy.

Slides:
1. **Company** — eyebrow "Software development company"; title "We build apps people love to use"; desc "From our own top-charted apps to custom products for businesses — Android, iOS and web, designed and built end to end."; CTA **Let's Talk** (opens modal) + secondary "View our apps" → /products. Visual: floating phone/browser mockups collage.
2. **Android** — title "Android apps built for millions"; desc about native Android, Play Store publishing, performance. CTA → /products/android + Let's Talk. Visual: Android phone mockups.
3. **iOS** — title "iOS apps that reach the top charts"; desc about Swift/native iOS, App Store experience. CTA → /products/ios. Visual: iPhone mockups.
4. **Web** — title "Web apps that scale with you"; desc about fast modern web apps/dashboards. CTA → /products/web. Visual: browser mockup.

## 2. Stats band
- Directly under hero. 4 items from `site.stats`: **20+ Apps · 20M+ Users · 30M+ Downloads · 8 Top-Chart Apps**, each with an icon.
- Count-up animation on first view (Counter component, IntersectionObserver, once). Show final values with reduced motion / no JS.
- 4 columns desktop, 2×2 mobile.

## 3. What We Do (old "Who we are")
- Heading "What we do"; short intro line.
- **Bento grid** (asymmetric): large tile Android development, medium iOS development, medium Web development, wide Excellent support (24/7). Icon + title + 1–2 lines each; icons animate subtly on hover; tile lifts slightly. Each links to /services.
- Mobile: single column stack, same order.

## 4. Featured Apps (title: "Featured apps")
- 4 cards from products where `featured: true`, sorted by `order`.
- Card: app icon, screenshot/cover, name, short description, platform chips, rating if available, store buttons (only the stores the app is on).
- Hover: subtle 3D tilt following cursor (max ~6°, desktop only), image zoom 1.05, brand-tinted border glow.
- Grid: 4 cols desktop, 2 tablet, horizontal swipe/scroll-snap row on mobile.
- Below: **View all apps** button → /products.

## 5. How We Work
- Steps: Discover → Design → Develop → Launch → Support (title + one line each).
- Scroll-driven: a connecting line draws itself as you scroll (GSAP ScrollTrigger scrub), steps light up in sequence. Horizontal on desktop, vertical on mobile.

## 6. Why Solution Cat
- Layout: sticky heading + intro on the left, points scroll on the right, each revealing on view. Mobile: stacked.
- Draft points (replace with client's real ones):
  - Proven at scale — apps used by 20M+ people worldwide
  - Store-ready expertise — 8 apps reached the top charts
  - End to end — strategy, design, development, publishing
  - Support after launch — updates, fixes, monitoring
  - Clear process — regular updates, realistic timelines
  - Long-term thinking — built to grow and be maintained
- Do NOT copy the other company's text the client shared (it's only for tone).

## 7. Ratings
- Heading e.g. "Loved by millions of users". Row of 3–4 store rating cards: app icon, app name, ★ average, rating count, store badge.
- App Store data fetched at build time via `https://itunes.apple.com/lookup?id=<appStoreId>`; Play Store values from content (manual). Fallback gracefully if lookup fails (use last known values in content).
- Optional: 2–3 short real user reviews (only real ones, attributed as "App Store review").

## 8. Latest from the blog
- 3 newest non-draft posts: cover, date, title, excerpt, read time. "View all posts" → /blog. Hide section if no posts.

## 9. Join Our Team
- Left: title "Join a fast-growing team", description, live count "N open positions" (from jobs where open=true; hide count if 0), button **Visit careers** → /careers. Right: image (placeholder).

## 10. Contact section
- Same `LeadForm` as the modal, embedded on page, with left column: title "Have a project in mind?", short text, contact details (address/email/phone links).

---
## Let's Talk modal (global)
- Opened by `[data-open-lets-talk]`. Close: ✕ top-right, Esc, backdrop click. Focus trap, body scroll lock, return focus on close. Enter: fade + scale 0.96→1.
- Desktop: 2 columns — left: heading ("Let's build something great"), short text, small visual/illustration, maybe 2–3 trust bullets/stats. Right: form card.
- Mobile: full-screen sheet, left column hidden (keep a short heading).

### LeadForm fields (shared)
1. Full name * (full width)
2. Email * | Mobile * (intl-tel-input with flags + country search, default BD, validate per country, submit E.164)
3. Company name (optional) | Company website (optional, url)
4. What do you need? chips (multi-select): Android app · iOS app · Web app · Other
5. Briefly describe your requirements * (textarea)
6. Button: **Submit & schedule a meeting** with icon (calendar/arrow)
7. Small gray text: "By proceeding, you agree to our [🛡 Privacy Policy]" — link in brand color with icon on the left → /privacy-policy
- Hidden honeypot + Cloudflare Turnstile (if key set). Submit via fetch to Web3Forms (`PUBLIC_WEB3FORMS_KEY`), subject "New lead — <name>".
- Inline validation on blur + submit; loading state on button.
- Success state replaces form: "Thanks, we'll get back to you within 1 business day." + **Pick a time for a call** button ONLY if `site.bookingUrl` is set. Error state with retry + email fallback.

---
## Footer (global)
3 columns + bottom bar. Mobile: stacked.
- **Left:** logo, short description, then icon rows: 📍 address → `site.contact.mapUrl` (new tab) · ✉ email → `mailto:` · ☎ phone → `tel:`. Then social icons in circles (outline gray) → on hover fill/icon turns that brand's color (`site.socials[].color`). aria-labels.
- **Middle:** "Quick links" in two small groups — Company: About, Team, Careers, Contact · Explore: Home, Products, Services, Blog.
- **Right:** heading "Get our apps", one short line, **Get it on Google Play** badge → `site.stores.playStore`, **Download on the App Store** badge → `site.stores.appStore` (official badge SVGs in /public).
- **Bottom bar:** left "© {currentYear} Solution Cat Ltd. All rights reserved." + Privacy Policy link · right "Handcrafted by </ Salman >" → https://salmansayeed.dev (new tab).
