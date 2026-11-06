// Count-up numbers: <span data-counter data-value="20">20</span>.
// Markup already holds the final value (no-JS / reduced motion). On first view counts 0 → value (~1.6s, ease-out).
const DURATION = 1600;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function run(el: HTMLElement) {
  const target = Number(el.dataset.value);
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min((now - start) / DURATION, 1);
    el.textContent = String(Math.round(target * easeOut(t)));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function initCounters(scope: ParentNode = document) {
  const els = Array.from(scope.querySelectorAll<HTMLElement>('[data-counter]:not([data-counted])'));
  if (!els.length) return;
  els.forEach((el) => (el.dataset.counted = ''));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        run(entry.target as HTMLElement);
      }
    },
    // Huge top margin: if the user jumps past the number it still ends on the real value.
    { threshold: 0.6, rootMargin: '100000px 0px 0px 0px' },
  );
  for (const el of els) {
    // Already on screen at load → leave the final value instead of flashing back to 0.
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) continue;
    el.textContent = '0';
    io.observe(el);
  }
}
