// Lazy GSAP + ScrollTrigger. Import this only from components that need scroll-driven animation;
// call loadGsap() once the section is near the viewport so GSAP never ships with the initial page JS.
import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ST } from 'gsap/ScrollTrigger';

let pending: Promise<{ gsap: typeof Gsap; ScrollTrigger: typeof ST }> | null = null;

export function loadGsap() {
  pending ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger);
    return { gsap, ScrollTrigger };
  });
  return pending;
}

/** Run `cb` once `el` is within `margin` of the viewport (or already scrolled past). */
export function whenNear(el: Element, cb: () => void, margin = 400) {
  if (!('IntersectionObserver' in window)) return cb();
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      cb();
    },
    { rootMargin: `100000px 0px ${margin}px 0px` },
  );
  io.observe(el);
}
