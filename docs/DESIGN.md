# Design system

## Brand
- Logo: red + black. "SOLUTION" black, "CAT" red, red/black wedge mark. SVGs: `src/assets/logo.svg` (full), `src/assets/logo-mark.svg` (mark only). Built from the client's files in `docs/brand/` by `docs/brand/build-logo.cjs` (mark = exact geometry, wordmark = traced). Logo colors: red #EC2A27, black #221F1F.
- Light theme only for now. Hero slides are all light (navbar text is dark over them).

## Color tokens (Tailwind `@theme` in global.css)
The logo red is #EC2A27; UI keeps the slightly deeper #E31E24 because it passes AA contrast for small text on white (#EC2A27 doesn't).
- `--color-brand` #E31E24 (accent: active nav, links, CTAs, highlights)
- `--color-brand-dark` #B9151B (hover/pressed)
- `--color-brand-soft` #FDECEC (tinted backgrounds, chips)
- `--color-ink` #111111 (headings), `--color-body` #3F3F46, `--color-muted` #71717A
- `--color-line` #E4E4E7, `--color-surface` #FFFFFF, `--color-surface-2` #F7F7F8

## Type
- One variable family, self-hosted via @fontsource-variable: **Plus Jakarta Sans** (headings + body). Max 2 families ever.
- Scale (fluid with clamp): display 48–72px, h2 32–44px, h3 20–24px, body 16–18px, small 14px.

## Layout
- Container max-width 1280px, side padding 16px mobile / 24px tablet / 32px desktop.
- Section vertical spacing 80–120px desktop, 56–72px mobile.
- Radius: cards 20px, buttons 999px (pill) or 12px, inputs 12px.

## Motion rules
- Only `transform` and `opacity`. Durations 200–400ms UI, 600–1000ms reveals. Ease: `power3.out` / `cubic-bezier(.22,1,.36,1)`.
- Section reveals: fade + 24px rise, staggered children, trigger once at ~80% viewport.
- Counters: count from 0 on first view, ease-out, ~1.6s, then stay.
- Nav link hover: **text roll** — label slides up and out, duplicate slides in from below (two stacked spans in an overflow-hidden wrapper). Active link = brand color.
- All motion disabled/reduced under `prefers-reduced-motion: reduce`.
- No video/3D backgrounds. Lottie only as dotLottie, lazy.
