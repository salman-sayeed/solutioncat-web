<div align="center">

<img src="src/assets/logo.svg" alt="Solution Cat" height="64" />

### Company website for Solution Cat Ltd.

A fast, animated, fully static website for a Dhaka-based software company that builds Android, iOS and web apps, used by 20M+ people.

[**Live preview →**](https://solutioncat.vercel.app)

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=flat-square&logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=flat-square&logo=greensock&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home.png" alt="Home page" /></td>
    <td width="50%"><img src="docs/screenshots/products.png" alt="Products page" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Home</sub></td>
    <td align="center"><sub>Products</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/services.png" alt="Services page" /></td>
    <td width="50%"><img src="docs/screenshots/mobile.png" alt="Mobile view" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Services</sub></td>
    <td align="center"><sub>Mobile</sub></td>
  </tr>
</table>

## About the project

Solution Cat Ltd. builds its own top-charted mobile apps and develops custom Android, iOS and web apps for clients. This site replaces their old WordPress website with a modern, animation-rich experience that stays light and fast on every device.

The whole site is **pre-rendered to static HTML**: no database, no CMS and no server to maintain. All editable content lives in Markdown and TypeScript data files, and every push to `main` rebuilds and deploys the site automatically.

## Tech stack

| Area | Technology |
|---|---|
| Framework | [Astro](https://astro.build) (static output, view transitions) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 with design tokens |
| Animation | GSAP + ScrollTrigger, CSS transitions |
| Carousel | Embla Carousel |
| Content | Astro Content Collections (Markdown / MDX, schema-validated) |
| Forms | Web3Forms, intl-tel-input, Cloudflare Turnstile |
| Font | Plus Jakarta Sans (self-hosted) |
| Hosting | Vercel (host-agnostic static build) |

## Core features

- **Animated landing page:** full-screen hero carousel, count-up stats, bento services grid, scroll-drawn process timeline and staggered reveals
- **Products catalog:** all 14 apps with Android / iOS / Web tabs, each tab its own shareable URL
- **Services, About and Team:** service breakdown, FAQ, company journey and team cards with per-member social links
- **Blog:** tag pages, pagination, table of contents, reading progress, related posts and an RSS feed
- **Careers:** job listings, job detail pages and an application form
- **Lead capture:** "Let's Talk" modal and contact form with country-aware phone validation and spam protection
- **Fully responsive:** mobile-first layouts, a full-screen mobile menu and touch-friendly carousels
- **Performance and accessibility:** zero-JS by default, optimized AVIF/WebP images, lazy-loaded map, keyboard-friendly menus and modals, and `prefers-reduced-motion` support
- **SEO-ready:** per-page meta and Open Graph tags, structured data, sitemap and redirects from the old site's URLs
