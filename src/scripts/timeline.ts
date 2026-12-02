// About ▸ journey timeline (components/about/Journey.astro): the vertical line draws itself as you scroll
// (GSAP ScrollTrigger scrub) and each milestone marker lights up when the line reaches it.
// Segments differ in length, so progress is mapped by pixel distance, not per segment.
// No JS / reduced motion / GSAP load failure = the CSS default: line fully drawn, every marker lit.
import { loadGsap, whenNear } from './animations';

export function initTimeline(root: HTMLElement) {
  if (root.dataset.anim !== undefined) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const fills = Array.from(root.querySelectorAll<HTMLElement>('[data-timeline-fill]'));
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-timeline-step]'));
  let lengths: number[] = [];
  let starts: number[] = [];
  let total = 1;
  let progress = 0;

  const measure = () => {
    lengths = fills.map((f) => (f.parentElement as HTMLElement).offsetHeight);
    let acc = 0;
    starts = lengths.map((l) => ((acc += l), acc - l));
    total = Math.max(acc, 1);
  };

  const apply = (p: number) => {
    progress = p;
    const dist = p * total;
    fills.forEach((fill, i) => {
      const v = Math.min(Math.max((dist - starts[i]) / (lengths[i] || 1), 0), 1);
      fill.style.transform = `scaleY(${v.toFixed(4)})`;
    });
    steps.forEach((step, i) => {
      const at = i < starts.length ? starts[i] : total;
      step.toggleAttribute('data-active', p > 0.001 && dist >= at - 24);
    });
  };

  root.dataset.anim = '';
  measure();
  apply(0);
  new ResizeObserver(() => {
    measure();
    apply(progress);
  }).observe(root);

  whenNear(root, () => {
    loadGsap()
      .then(({ gsap }) => {
        const proxy = { p: 0 };
        gsap.to(proxy, {
          p: 1,
          ease: 'none',
          onUpdate: () => apply(proxy.p),
          scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom 55%', scrub: 0.6 },
        });
      })
      .catch(() => {
        delete root.dataset.anim;
        fills.forEach((f) => (f.style.transform = ''));
        steps.forEach((s) => s.setAttribute('data-active', ''));
      });
  });
}
