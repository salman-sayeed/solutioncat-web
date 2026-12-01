// Store glyph SVG paths (24×24 viewBox), shared by StoreIcons (round icon links) and StorePills (icon + label).

/** Apple logo (same glyph as Icon.astro → apple). */
export const appleGlyph =
  '<path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6 1.2-.1 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.1-4.3ZM13.9 5.1a4.4 4.4 0 0 0 1-3.2 4.5 4.5 0 0 0-2.9 1.5 4.2 4.2 0 0 0-1 3.1 3.7 3.7 0 0 0 2.9-1.4Z"/>';

/** Google Play mark, one path per color (blue, green, yellow, red). */
const play = [
  ['#4285F4', 'M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924Z'],
  ['#34A853', 'M13.544 10.989l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973Z'],
  ['#FBBC04', 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594Z'],
  ['#EA4335', 'M13.544 13.056l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21Z'],
] as const;

/** Single-color Play mark (inherits `fill`). */
export const playGlyphMono = play.map(([, d]) => `<path d="${d}"/>`).join('');
/** Four-color Play mark. */
export const playGlyphColor = play.map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('');
