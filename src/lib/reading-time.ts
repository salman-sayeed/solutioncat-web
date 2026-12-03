/** Minutes to read a Markdown body (~200 wpm per docs/pages/blog.md, min 1). Strips code fences, tags and link targets first. */
export function readingTime(body: string | undefined, wpm = 200): number {
  if (!body) return 1;
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / wpm));
}
