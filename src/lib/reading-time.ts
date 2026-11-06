/** Minutes to read a Markdown body (~220 wpm, min 1). Strips code fences, tags and link targets first. */
export function readingTime(body: string | undefined, wpm = 220): number {
  if (!body) return 1;
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\]\([^)]*\)/g, ']');
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / wpm));
}
