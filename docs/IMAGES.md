# Images — what to replace and where

**Rule:** to change an image, overwrite the file at the path below with a new file of the **same name and same extension**, then commit and push. The site picks it up on the next build. Astro automatically resizes and converts everything to WebP/AVIF, so you can drop in large originals — just keep the **aspect ratio** listed.

- Sizes below are the recommended minimum (bigger is fine, same ratio).
- Want a different format (e.g. `.webp` instead of `.png`)? Then you must also change the path in the file listed under "Referenced in".
- Paths are relative to the repo root.

## Product cover / screenshot (one per app) — 1200 × 750 (16:10), `.png`
Shown on product cards (home Featured Apps and /products). Use an app screenshot or phone mockup on a clean background.
Referenced in: `src/content/products/<slug>.md` → `cover:`

| App file | Replace this image |
|---|---|
| AI Noise Reducer | `src/assets/products/covers/ai-noise-reducer.png` |
| AI Object Remover | `src/assets/products/covers/ai-object-remover.png` |
| CineSlide | `src/assets/products/covers/cineslide.png` |
| Color Splash | `src/assets/products/covers/color-splash.png` |
| Coloring Book | `src/assets/products/covers/coloring-book.png` |
| Cut Out | `src/assets/products/covers/cut-out.png` |
| Gym Workout Planner | `src/assets/products/covers/gym-workout.png` |
| Head Cut & Face Swap | `src/assets/products/covers/head-cut-face-swap.png` |
| Mp3 Cutter & Ringtone Maker | `src/assets/products/covers/mp3-cutter.png` |
| No Crop & Square | `src/assets/products/covers/no-crop-photo.png` |
| Photo Blur | `src/assets/products/covers/photo-blur.png` |
| Photo Collage Maker | `src/assets/products/covers/photo-collage.png` |
| Video to Audio Converter | `src/assets/products/covers/video-to-audio.png` |
| Von VPN | `src/assets/products/covers/von-vpn.png` |

## App icons — 512 × 512 (1:1), `.png`
Already the real icons from the stores. Replace only if an app's icon changes.
Referenced in: `src/content/products/<slug>.md` → `icon:`

| App | Image |
|---|---|
| AI Noise Reducer | `src/assets/products/icons/ai-noise-reducer.png` |
| AI Object Remover | `src/assets/products/icons/ai-object-remover.png` |
| CineSlide | `src/assets/products/icons/cineslide.png` |
| Color Splash | `src/assets/products/icons/color-splash.png` |
| Coloring Book | `src/assets/products/icons/coloring-book.png` |
| Cut Out | `src/assets/products/icons/cut-out.png` |
| Gym Workout Planner | `src/assets/products/icons/gym-workout.png` |
| Head Cut & Face Swap | `src/assets/products/icons/head-cut-face-swap.png` |
| Mp3 Cutter & Ringtone Maker | `src/assets/products/icons/mp3-cutter.png` |
| No Crop & Square | `src/assets/products/icons/no-crop-photo.png` |
| Photo Blur | `src/assets/products/icons/photo-blur.png` |
| Photo Collage Maker | `src/assets/products/icons/photo-collage.png` |
| Video to Audio Converter | `src/assets/products/icons/video-to-audio.png` |
| Von VPN | `src/assets/products/icons/von-vpn.png` |

## Team photos — 800 × 1000 (4:5 portrait), `.jpg`
Without a photo, the card shows a branded initials avatar. To add a photo (2 steps):
1. Save the photo at `src/assets/team/<name>.jpg` (exact name below).
2. In that person's file `src/content/team/<name>.md`, remove the `# ` at the start of the `photo:` line.

| Person file | Photo path |
|---|---|
| Amit Sarkar | `src/assets/team/amit-sarkar.jpg` |
| Asaduzzaman Khan | `src/assets/team/asaduzzaman-khan.jpg` |
| Asif Amin | `src/assets/team/asif-amin.jpg` |
| Mehedi Hasan | `src/assets/team/mehedi-hasan.jpg` |
| Meraj Rahman | `src/assets/team/meraj-rahman.jpg` |
| Rihan Habib | `src/assets/team/rihan-habib.jpg` |
| Sabet Chowdhury | `src/assets/team/sabet-chowdhury.jpg` |
| Salman Sayeed | `src/assets/team/salman-sayeed.jpg` |

## Blog covers — 1600 × 900 (16:9), `.jpg`
Also used as the link preview image when the post is shared.
| Post | Image |
|---|---|
| AI Is Changing How We Build Software… | `src/assets/blog/ai-is-changing-development-not-replacing-it.jpg` |
New posts: save the cover as `src/assets/blog/<post-file-name>.jpg` and set `cover: ../../assets/blog/<post-file-name>.jpg` in the post.

## Home page
| Slot | Image | Size | Notes |
|---|---|---|---|
| Join Our Team section | `src/assets/home/join-team.jpg` | 1200 × 900 (4:3) | Team/office photo |
| Hero slide 1 — Company | `src/assets/hero/hero-company.svg` | 1200 × 1000 (6:5) | See note below |
| Hero slide 2 — Android | `src/assets/hero/hero-android.svg` | 1200 × 1000 | Also used on /services (Android block) |
| Hero slide 3 — iOS | `src/assets/hero/hero-ios.svg` | 1200 × 1000 | Also used on /services (iOS block) |
| Hero slide 4 — Web | `src/assets/hero/hero-web.svg` | 1200 × 1000 | Also used on /services (Web block) |

**Hero note:** these are SVG illustrations. To replace with an SVG, overwrite the same file. To use a PNG/WebP mockup instead, save e.g. `src/assets/hero/hero-company.png` and change the matching `import` line at the top of `src/data/home.ts` (and `src/data/services.ts` for Android/iOS/Web) from `.svg` to `.png`. Use transparent-background mockups so they sit on the light slides.

## Brand & site-wide
| Slot | File | Size | Notes |
|---|---|---|---|
| Logo (full) | `src/assets/logo.svg` | vector | Must stay SVG. Recreated from the old low-res logo — needs company approval |
| Logo mark (icon only) | `src/assets/logo-mark.svg` | vector | Must stay SVG |
| Favicon | `public/favicon.svg` + `public/favicon.ico` | 32 × 32 (.ico) | Replace both |
| Apple touch icon | `public/apple-touch-icon.png` | 180 × 180 | Home-screen icon on iPhones |
| Default share image | `public/og-default.png` | 1200 × 630 | Shown when any non-blog page is shared on Facebook/LinkedIn/WhatsApp |

## Do NOT replace
- `public/badges/app-store.svg`, `public/badges/google-play.png` — official store badges (Apple/Google brand rules).
- `src/assets/placeholders/*` — generic fallbacks used by the code.

## Illustrations that are code, not files
The About "Our story" illustration (`src/components/about/StoryIllustration.astro`) and the Careers header illustration (`src/components/careers/CareersIllustration.astro`) are inline SVG components. To use an image instead, ask a Claude Code session to swap the component for an `<Image>` with a file in `src/assets/`.
  