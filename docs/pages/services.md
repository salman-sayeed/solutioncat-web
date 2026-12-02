# Services page spec (`/services`)

Positioning: **"We build your app with the same team and process behind our own top-charted apps."** Every section should prove capability through their own products (20M+ users), since there are no client case studies to show yet.
Reuses: Navbar/Footer/Let's Talk modal, stats data (`site.stats`), How We Work component (home), CTA band (products page), tokens from DESIGN.md.
All copy below is DRAFT — keep it in a data file (`src/data/services.ts`) so it's easy to edit. Do not show app ratings or review counts anywhere on this page.

## Section order
1. Header  2. Services overview grid  3. In-depth: Android / iOS / Web  4. Proof band  5. How we work  6. Tech stack  7. Engagement  8. FAQ  9. CTA band

## 1. Header
- Eyebrow "Services"; title "Apps built by a team that ships its own"; description: "From idea to app store and beyond — we design, build, launch and grow Android, iOS and web apps, with the same team behind apps used by 20M+ people."
- Buttons: **Let's Talk** (`data-open-lets-talk`) + secondary "See our apps" → /products.
- Light background with subtle abstract shapes; not full-viewport.

## 2. Services overview — 7 cards
Each card: icon, title, 1-line description, 3–4 "what's included" bullets, and (for the first three) a "Learn more ↓" link to its in-depth block anchor.
Grid: 3 cols desktop (7th card spans or grid of 4+3), 2 tablet, 1 mobile. Hover lift + icon micro-animation. Staggered reveal on scroll.

1. **Android App Development** (`#android`) — Native and cross-platform Android apps that run smoothly on every device.
   - Native Kotlin (Java on request), or cross-platform (Flutter / React Native) on request
   - Play Store setup, publishing and compliance
   - Performance tuned for low-end and high-end devices
2. **iOS App Development** (`#ios`) — iPhone and iPad apps built to Apple's standards.
   - Native Swift, or cross-platform (Flutter / React Native) on request
   - App Store review and guidelines handled for you
   - iPhone and iPad layouts
3. **Web App Development** (`#web`) — Web apps, dashboards and websites that are fast and easy to manage.
   - Custom web apps, admin panels and dashboards
   - Company websites (custom, WordPress or Framer)
   - APIs and backends for your mobile apps
4. **UI/UX Design** — Interfaces people understand at first tap.
   - User flows and wireframes
   - App and web UI design
   - Clickable prototypes you approve before coding
5. **AI-Powered Features** — Practical AI that adds real value to your app.
   - AI photo and video editing (e.g. object removal, background effects)
   - Smart features using modern AI APIs
   - Proven in our own apps, like AI Object Remover
6. **Monetization & Store Growth** — Turn your app into a business.
   - In-app purchases and subscriptions
   - Ad integration
   - App store optimization (ASO) for visibility
7. **Deployment, Maintenance & Support** — We stay with you after launch.
   - Store and server deployment
   - OS updates, bug fixes and monitoring
   - New features as your app grows

## 3. In-depth blocks (Android, iOS, Web)
Alternating layout (image right / left / right on desktop; stacked on mobile). Each block has `id` matching the anchor.
Each: title, 2–3 sentence paragraph, "What we build" bullet list (3–4), tech chips, and a **proof line** from their own apps, then Let's Talk link.
- **Android** — tech chips: Kotlin, Java, plus Flutter / React Native on request. Proof: their Android apps (Mp3 Cutter, Video to Audio, Color Splash — use names from the imported products list).
- **iOS** — tech chips: Swift, plus Flutter / React Native on request. Proof: their iOS apps by name (e.g. No Crop & Square For Instagram, Photo Collage Maker & Editing — use names from the imported products list). No ratings or review numbers.
- **Web** — tech chips: Node.js, PHP, WordPress, Framer. Proof: "Fast, modern sites — like this one."
- Visuals: device mockups (placeholder until real screenshots).

## 4. Proof band
- Heading "We build for ourselves, too". Reuse stats from `site.stats` with count-up (shared Counter component).
- Row of 4–6 app icons from the products collection (featured first), each linking to its store page; "See all apps" → /products.

## 5. How we work
- Reuse the home How We Work component, but pass an extended variant: each step adds "what you get":
  - Discover → a clear scope, timeline and quote
  - Design → a clickable prototype you approve before coding
  - Develop → regular builds you can test on your phone
  - Launch → store/server deployment handled for you
  - Support → updates, fixes and new features

## 6. Tech stack
- Heading "Technologies we use". Grid of logos (monochrome, colour on hover) or a slow infinite marquee (pause on hover, static under reduced motion).
- Kotlin, Java, Swift, Flutter, React Native, Node.js, PHP, WordPress, Framer.
- Use simple-icons SVGs inlined (no icon font, no extra JS).

## 7. Engagement — "Flexible ways to work together"
Intro: "Every project is different, so we adapt to what fits you."
3 cards (no prices):
- **Project-based** — a defined scope, timeline and quote agreed up front.
- **Dedicated team** — our developers working on your product month to month.
- **Ongoing support** — maintenance, updates and improvements after launch.
Each card ends with "Discuss your project" → Let's Talk.

## 8. FAQ (accordion)
Native `<details>/<summary>` styled, one open at a time optional (small script), smooth height animation, keyboard accessible. Add FAQPage JSON-LD for SEO.
- **How long does it take to build an app?** — It depends on the features and platforms. After a short discovery call we give you a clear timeline before any work starts.
- **How much does an app cost?** — Every project is quoted individually based on scope. Tell us what you need and we'll send a detailed estimate.
- **Who owns the code?** — You do. Once the project is paid, full ownership of the source code and assets is yours.
- **Will you sign an NDA?** — Yes. We're happy to sign an NDA before you share project details.
- **Do you publish the app to the stores?** — Yes. We handle App Store and Google Play submission, and server deployment for web apps, under your own accounts.
- **Do you support the app after launch?** — Yes. We offer maintenance, OS updates, bug fixes and new features after launch.
- **Native or cross-platform — which should I choose?** — We'll recommend what fits your budget and goals: Kotlin/Swift for native performance, or Flutter/React Native to cover both platforms with one codebase.

## 9. CTA band
Reuse the products page CTA band: "Have an idea? Let's build it." + Let's Talk.

## SEO
Title "App Development Services — Android, iOS & Web | Solution Cat"; meta description from the header text. Service JSON-LD optional.

## Done when
All sections built from `src/data/services.ts`, anchors work from overview cards (smooth scroll, offset for fixed navbar), FAQ accessible, verified at 1440/768/360, Lighthouse mobile ≥ 90, PROGRESS.md updated.
