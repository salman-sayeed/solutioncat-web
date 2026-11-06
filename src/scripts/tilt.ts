// Cursor-following 3D tilt (max ~6°). Fine pointers with hover only; off under reduced motion.
// Markup: `[data-tilt]` wrapper (receives pointer events) containing a `[data-tilt-target]` (gets the transform).
const MAX_DEG = 6;

export function initTilt(scope: ParentNode = document) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  scope.querySelectorAll<HTMLElement>('[data-tilt]:not([data-tilt-ready])').forEach((card) => {
    const target = card.querySelector<HTMLElement>('[data-tilt-target]');
    if (!target) return;
    card.dataset.tiltReady = '';
    let frame = 0;
    let rect: DOMRect | null = null;

    card.addEventListener('pointerenter', () => {
      rect = card.getBoundingClientRect();
      card.dataset.tilting = '';
    });
    card.addEventListener('pointermove', (e) => {
      if (!rect) rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        target.style.transform = `perspective(900px) rotateX(${(-y * 2 * MAX_DEG).toFixed(2)}deg) rotateY(${(x * 2 * MAX_DEG).toFixed(2)}deg)`;
      });
    });
    card.addEventListener('pointerleave', () => {
      cancelAnimationFrame(frame);
      rect = null;
      delete card.dataset.tilting;
      target.style.transform = '';
    });
  });
}
