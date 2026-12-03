# Contact page spec (`/contact`)

Reuses: Navbar/Footer, **LeadForm** (same component as the Let's Talk modal — do NOT duplicate), SocialLinks, contact data from `site.contact` / `site.socials`, tokens from DESIGN.md.
Copy is DRAFT; keep page-specific copy in `src/data/contact.ts`. Items marked [CONFIRM] need company approval.

## Section order
1. Header  2. Quick-help cards  3. Form + contact info (two columns)  4. CTA-free bottom (page ends at footer)

## 1. Header
- Eyebrow "Contact"; title **"Let's start a conversation"**; subtitle: "Have a project in mind, a question about our apps, or just want to say hello? Send us a message and our team will get back to you within one business day."
- Light, compact (not full-viewport), subtle background shapes consistent with other inner pages.

## 2. Quick-help cards (3 across desktop, stacked/swipe on mobile)
Small cards that route people to the right place before they reach the form:
- **Start a project** — "Tell us about your app idea." → smooth-scrolls to the form (`#contact-form`).
- **Need help with one of our apps?** — "Questions or issues with an app you downloaded." → `mailto:thesolutioncat@gmail.com` (confirmed app-support email). Their apps have 20M+ users, so this keeps app-support requests out of the business lead form.
- **Join our team** — "See open positions." → /careers.
Icon + title + one line + arrow; hover lift. Add `supportEmail: 'thesolutioncat@gmail.com'` to `site.contact` in `site.ts`.

## 3. Main: form (left) + info (right)
Desktop ≥1024px: two columns, form ~58% left, info ~42% right, aligned top. Form inside a card (same card style as the modal's form card). `id="contact-form"` on the form card, `scroll-margin-top` for the fixed navbar.

### Left — form
- Card heading "Send us a message"; reuse **LeadForm** exactly (fields, intl-tel-input, Turnstile, Web3Forms, success/error states, optional booking button).
- Pass a prop/variant so the Web3Forms subject reads "Contact page — <name>" (vs modal) to tell lead sources apart.
- "What do you need?" chips: keep existing; ensure there is an "Other / general question" option for non-project messages.

### Right — map + details (top to bottom)
1. **Map** (rounded card, 16:10, same radius as cards):
   - Performance: do NOT load the Google Maps iframe on page load (it's heavy). Use a **facade**: a light placeholder (brand-tinted map-like pattern + pin icon + "Solution Cat Limited, Panthapath" label + button "Load map"). Swap in the iframe when the user clicks, OR automatically when the map scrolls near view (IntersectionObserver, rootMargin ~200px) — implement click-to-load on mobile, near-view auto-load on desktop.
   - iframe: `loading="lazy"`, `referrerpolicy="no-referrer-when-downgrade"`, title "Solution Cat office location on Google Maps", no border.
   - Embed URL (from old site, "Solution Cat Limited" place): `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.8331644087843!2d90.38058031498143!3d23.753328084587963!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8afa4809b83%3A0x206c1f35f6b7d21e!2sSolution%20Cat%20Limited!5e0!3m2!1sen!2sbd!4v1629816698561!5m2!1sen!2sbd` → store as `site.contact.mapEmbedUrl`.
   - Small "Open in Google Maps ↗" link under the map (`site.contact.mapUrl`, new tab).
2. **Address** — map-pin icon + full address (`site.contact.address`), whole row links to mapUrl.
3. **Phone** — phone icon + number → `tel:`; **Email** — mail icon + address → `mailto:`.
   - Each of phone/email has a small **copy button** (clipboard API) with a "Copied!" tooltip — handy on desktop where tel:/mailto: may not open anything.
4. **Office hours** — clock icon + "Sunday – Thursday, 10:00 AM – 7:00 PM (GMT+6)" [CONFIRM days/hours]. Store in site.ts.
5. **Socials** — heading "Follow us" + reuse SocialLinks (circles, brand colour on hover).
Each detail row: icon in a soft brand-tinted circle, label (small, muted: "Address", "Phone", "Email", "Hours") above the value.

### Responsive
- < 1024px: single column in this order: **contact details (address/phone/email/hours/socials) → form → map**. On phones, tap-to-call/email is the fastest path, so details come first; the map is least important on mobile.
- No horizontal overflow at 360px; the phone input dropdown must fit inside the card.

## Motion
- Header + cards: staggered fade/rise on load. Columns: reveal on view. Map facade → iframe: crossfade. All reduced-motion safe.

## SEO
- Title "Contact Solution Cat — Let's Talk About Your App"; meta description from subtitle.
- `LocalBusiness` (or `Organization` + `PostalAddress`) JSON-LD: name, address (Panthapath, Dhaka 1215, BD), telephone, email, url, geo (lat 23.753328, lng 90.380580), openingHours [CONFIRM], sameAs (socials).

## Done when
Form submits from this page with the "Contact page" subject, map loads only on click/near view, copy buttons work, mobile order correct, verified at 1440/768/360, Lighthouse mobile ≥ 90 (map facade keeps it high), PROGRESS.md updated.
