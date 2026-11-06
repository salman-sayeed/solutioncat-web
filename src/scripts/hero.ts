// Home hero carousel: Embla (loop + swipe) with autoplay, dot progress, pause on hover / keyboard focus.
// Markup: src/components/home/Hero.astro. No autoplay under prefers-reduced-motion.
import EmblaCarousel, { type EmblaCarouselType } from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';

export function initHero(root: HTMLElement) {
  if (root.dataset.ready !== undefined) return;
  const viewport = root.querySelector<HTMLElement>('[data-hero-viewport]');
  if (!viewport) return;

  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-slide]'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-hero-dot]'));
  const prev = root.querySelector<HTMLButtonElement>('[data-hero-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-hero-next]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const delay = parseInt(getComputedStyle(root).getPropertyValue('--hero-delay')) || 6000;

  // Hover/focus pausing is handled here (not by the plugin) so it covers the arrows and dots too.
  const autoplay = reduced
    ? null
    : Autoplay({ delay, playOnInit: false, stopOnInteraction: false, stopOnMouseEnter: false, stopOnFocusIn: false });

  const embla: EmblaCarouselType = EmblaCarousel(
    viewport,
    { loop: true, duration: 32, containScroll: false },
    autoplay ? [autoplay] : [],
  );

  let hovered = false;
  let focused = false;

  const selectedDot = () => dots[embla.selectedScrollSnap()];

  function syncSlides() {
    const current = embla.selectedScrollSnap();
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.dataset.state = active ? 'in' : 'out';
      slide.inert = !active;
    });
    dots.forEach((dot, i) => {
      dot.setAttribute('aria-current', String(i === current));
      delete dot.dataset.playing;
      delete dot.dataset.paused;
    });
  }

  function syncAutoplay() {
    if (!autoplay) return;
    if (hovered || focused) autoplay.stop();
    else if (!autoplay.isPlaying()) autoplay.play();
  }


  embla.on('select', () => {
    syncSlides();
    // Each slide gets a full countdown (also after a swipe), which restarts its dot's progress.
    autoplay?.reset();
  });
  embla.on('pointerUp', syncAutoplay); // plugin resumes on pointerUp even while hovered

  if (autoplay) {
    embla.on('autoplay:timerset', () => {
      const dot = selectedDot();
      if (!dot) return;
      delete dot.dataset.playing;
      delete dot.dataset.paused;
      void dot.offsetWidth; // restart the CSS animation
      dot.dataset.playing = '';
    });
    embla.on('autoplay:timerstopped', () => {
      const dot = selectedDot();
      if (dot?.dataset.playing !== undefined) dot.dataset.paused = '';
    });
    embla.on('autoplay:play', () => viewport.setAttribute('aria-live', 'off'));
    embla.on('autoplay:stop', () => viewport.setAttribute('aria-live', 'polite'));
  } else {
    viewport.setAttribute('aria-live', 'polite');
  }

  prev?.addEventListener('click', () => embla.scrollPrev(reduced));
  next?.addEventListener('click', () => embla.scrollNext(reduced));
  dots.forEach((dot, i) => dot.addEventListener('click', () => embla.scrollTo(i, reduced)));

  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') embla.scrollPrev(reduced);
    else if (e.key === 'ArrowRight') embla.scrollNext(reduced);
  });

  root.addEventListener('mouseenter', () => {
    hovered = true;
    syncAutoplay();
  });
  root.addEventListener('mouseleave', () => {
    hovered = false;
    syncAutoplay();
  });
  // Only keyboard focus pauses — a mouse click on a dot shouldn't leave autoplay stuck off.
  root.addEventListener('focusin', (e) => {
    focused = (e.target as HTMLElement).matches(':focus-visible');
    syncAutoplay();
  });
  root.addEventListener('focusout', (e) => {
    if (!root.contains(e.relatedTarget as Node | null)) {
      focused = false;
      syncAutoplay();
    }
  });

  syncSlides();
  root.dataset.ready = '';
  syncAutoplay();
}
