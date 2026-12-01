// Let's Talk modal: open from any [data-open-lets-talk], close via ✕ / Esc / backdrop,
// focus trap, body scroll lock, focus return, fade + scale enter (CSS, keyed off data-open).

const DESKTOP = '(min-width: 64rem)';
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function initLetsTalk() {
  const dialog = document.querySelector<HTMLDialogElement>('dialog[data-lets-talk]');
  if (!dialog || dialog.hasAttribute('data-ready')) return;
  dialog.setAttribute('data-ready', '');

  const scroller = dialog.querySelector<HTMLElement>('[data-lt-scroll]')!;
  const panel = dialog.querySelector<HTMLElement>('[data-lt-panel]')!;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let trigger: HTMLElement | null = null;
  let closeTimer: number | undefined;

  const lockScroll = (on: boolean) => {
    const html = document.documentElement;
    if (on) {
      const gap = window.innerWidth - html.clientWidth;
      html.style.overflow = 'hidden';
      if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    } else {
      html.style.overflow = '';
      document.body.style.paddingRight = '';
    }
  };

  const open = (from: HTMLElement | null) => {
    window.clearTimeout(closeTimer);
    trigger = from;
    if (!dialog.open) dialog.showModal();
    lockScroll(true);
    scroller.scrollTop = 0;
    // Desktop: jump straight into the form. Mobile: focus close (avoid popping the keyboard).
    const target = window.matchMedia(DESKTOP).matches
      ? dialog.querySelector<HTMLElement>('[data-lead-form] [data-field]')
      : dialog.querySelector<HTMLElement>('[data-lt-close]');
    target?.focus({ preventScroll: true });
    requestAnimationFrame(() => dialog.setAttribute('data-open', ''));
  };

  const close = () => {
    if (!dialog.open || !dialog.hasAttribute('data-open')) return;
    dialog.removeAttribute('data-open');
    closeTimer = window.setTimeout(() => dialog.close(), reduced.matches ? 0 : 300);
  };

  // Runs however the dialog ends up closed (our animated close, or a forced browser close).
  dialog.addEventListener('close', () => {
    dialog.removeAttribute('data-open');
    lockScroll(false);
    const visible = (el: HTMLElement | null) => !!el && el.isConnected && el.getClientRects().length > 0;
    // Opened from the mobile menu? That link is gone now — fall back to the hamburger.
    const fallback = document.querySelector<HTMLElement>('[data-mobile-menu-open]');
    const back = visible(trigger) ? trigger : visible(fallback) ? fallback : null;
    back?.focus({ preventScroll: true });
    trigger = null;
  });

  // Esc → animated close instead of the instant native one.
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });

  dialog.querySelectorAll('[data-lt-close]').forEach((b) => b.addEventListener('click', close));

  // Backdrop click = press AND release outside the panel (a text-selection drag that ends outside
  // doesn't count), and not inside the intl-tel-input full-screen picker.
  const outside = (t: EventTarget | null) =>
    t instanceof Element && !panel.contains(t) && !t.closest('.iti--container, .iti--fullscreen-popup');
  let downOutside = false;
  dialog.addEventListener('pointerdown', (e) => (downOutside = outside(e.target)));
  dialog.addEventListener('click', (e) => {
    if (downOutside && outside(e.target)) close();
    downOutside = false;
  });

  // Focus trap (the native dialog makes the page inert, this keeps Tab from leaving to browser UI).
  dialog.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const els = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
      (el) => el.getClientRects().length > 0 && !el.closest('[hidden]') && !el.closest('[inert]'),
    );
    if (!els.length) return;
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  // Openers. Plain links to /contact without JS; modifier-clicks still open /contact in a new tab.
  // Capture phase: runs before Astro's ClientRouter link handler (products pages), which then sees
  // `defaultPrevented` and leaves the link alone instead of navigating to /contact.
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-open-lets-talk]');
      if (!el || e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(el);
    },
    { capture: true },
  );
}
