# Careers spec (`/careers`, `/careers/[slug]`)

Content: `src/content/jobs/*.md`. First real opening already written: `android-ios-developer-intern.md` (open: true).
Cleanup: delete `src/content/jobs/example-ios-developer.md`.
Redirects (old site URLs): `/career` → `/careers`, `/jobs` → `/careers` (Astro `redirects`).
Reuses: Navbar/Footer, LeadForm field components/styles (PhoneInput, inputs, Turnstile, Web3Forms submit logic), CTA band, tokens.

## /careers
1. **Header**: eyebrow "Careers"; title "Build apps used by millions"; subtitle "Join a small, focused team building our own top-charted apps and products for clients around the world." Button "View open positions" → scrolls to `#open-positions`. Illustration on the right (same illustration style as About), stacked on mobile.
2. **Why join us** — 4 cards (icon + title + line):
   - **Real impact** — Work on apps used by 20M+ people.
   - **Learn from experienced developers** — Mentorship, code reviews and real projects from day one.
   - **Full app lifecycle** — From design to App Store and Google Play release.
   - **Growing team** — Room to take ownership and grow with the company.
3. **Our hiring process** — 4 numbered steps, horizontal on desktop / vertical on mobile (reuse How We Work visual style, simpler): Apply → Short call → Technical task or interview → Offer.
4. **Open positions** (`id="open-positions"`, scroll-margin for navbar): list of open jobs (`open: true`), sorted newest first.
   - Row/card: title, chips for type (Internship), department, location, experience; "View details →". Whole card links to `/careers/[slug]`. Hover lift + arrow slide.
   - Count in heading: "Open positions (1)".
   - **Empty state** (0 open): "No open positions right now" + line "We're always happy to meet talented people." + general application CTA.
5. **General application** band: "Don't see the right role?" + "Send us your CV and we'll reach out when something fits." + button → opens the application form with position = "General application".

## /careers/[slug] (job detail)
- Breadcrumb "Careers / <title>".
- Header: title (h1), chips (type, department, location, experience), deadline if set.
- Two columns desktop: **job description** (markdown body, `.prose` styles) left; **sticky summary card** right with the same chips + **Apply now** button + share/copy link. Mobile: summary card above the description, plus a fixed bottom "Apply now" bar.
- **Apply now** → scrolls to an application form at the bottom of the page (`#apply`).
- JSON-LD `JobPosting` (title, description, datePosted from file date or build date, employmentType INTERN, hiringOrganization, jobLocation Dhaka BD, validThrough = deadline if set).
- Closed jobs (`open: false`) are not built.

## Application form (`ApplyForm.astro`, shared by detail page + general application)
Fields:
1. Full name * | Email *
2. Phone * (reuse PhoneInput / intl-tel-input)
3. University * | CGPA * (number, 0.00–4.00, step 0.01)
4. Position (prefilled, read-only on detail page; "General application" otherwise)
5. GitHub / portfolio link (optional, url)
6. **CV link** * (url) — helper text: "Upload your CV to Google Drive or Dropbox and paste a link that anyone can view." (Web3Forms free plan has no file uploads.)
7. Why do you want to join? (textarea, optional, max 1000 chars)
- Same validation, honeypot, Turnstile, success/error states as LeadForm. Web3Forms subject: "Job application — <position> — <name>".
- Below the form: "Prefer email? Send your CV to <applyEmail> with the subject "<position> — Your Name"." (mailto with prefilled subject).
- Privacy note with link (same as LeadForm).

## SEO
- /careers: "Careers at Solution Cat — Join Our Team". Job pages: "<title> — Careers at Solution Cat".

## Done when
/careers (all sections, empty state logic), job detail with sticky card + mobile apply bar, ApplyForm submits to Web3Forms, redirects work, verified at 1440/768/360, Lighthouse mobile ≥ 90, PROGRESS.md updated.
