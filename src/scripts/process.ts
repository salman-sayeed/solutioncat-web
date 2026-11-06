// How We Work (components/home/HowWeWork.astro): connector lines draw as you scroll (GSAP ScrollTrigger scrub)
// and steps light up in sequence. Horizontal (scaleX) on lg+, vertical (scaleY) below.
// Without JS / with reduced motion the CSS default shows every line drawn and every step lit.
import { loadGsap, whenNear } from './animations';

export function initProcess(root: HTMLElement) {
  if (root.dataset.anim !== undefined) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const fills = Array.from(root.querySelectorAll<HTMLElement>('[data-process-fill]'));
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-process-step]'));
  const segments = Math.max(steps.length - 1, 1);
  const lg = window.matchMedia('(min-width: 64rem)');
  let progress = 0;

  const apply = (p: number) => {
    progress = p;
    const pos = p * segments;
    const axis = lg.matches ? 'X' : 'Y';
    fills.forEach((fill, i) => {
      const v = Math.min(Math.max(pos - i, 0), 1);
      fill.style.transform = `scale${axis}(${v.toFixed(4)})`;
    });
    steps.forEach((step, i) => step.toggleAttribute('data-active', p > 0.001 && pos >= i - 0.12));
  };

  root.dataset.anim = '';
  apply(0);
  lg.addEventListener('change', () => apply(progress));

  whenNear(root, () => {
    loadGsap()
      .then(({ gsap }) => {
        const proxy = { p: 0 };
        gsap.to(proxy, {
          p: 1,
          ease: 'none',
          onUpdate: () => apply(proxy.p),
          scrollTrigger: { trigger: root, start: 'top 75%', end: 'bottom 40%', scrub: 0.6 },
        });
      })
      .catch(() => {
        // GSAP failed to load: fall back to the fully drawn static state.
        delete root.dataset.anim;
        fills.forEach((f) => (f.style.transform = ''));
        steps.forEach((s) => s.setAttribute('data-active', ''));
      });
  });
}
