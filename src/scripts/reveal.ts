// Section reveals (DESIGN.md): fade + 24px rise, once, at ~80% of the viewport.
// Mark elements with `data-reveal`; optional `style="--reveal-delay: 120ms"` for stagger.
// Hidden-until-revealed CSS lives in global.css and only applies when scripting is on and motion is allowed.
export function initReveal(scope: ParentNode = document) {
  const els = Array.from(scope.querySelectorAll<HTMLElement>('[data-reveal]:not([data-revealed])'));
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => (el.dataset.revealed = ''));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.revealed = '';
        io.unobserve(entry.target);
      }
    },
    // Huge top margin: anything already scrolled past (anchor jump, restored scroll) counts as seen.
    { rootMargin: '100000px 0px -20% 0px' },
  );
  els.forEach((el) => io.observe(el));
}
