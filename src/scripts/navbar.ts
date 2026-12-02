// Navbar behaviour: scrolled state, hide-on-scroll (desktop), dropdowns, mobile menu.

const DESKTOP = '(min-width: 64rem)';
const SCROLLED_AT = 40;

export function initNavbar() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;
  initScroll(header);
  initDropdowns(header);
  initMobileMenu();
}

/* ---------- Scroll state ---------- */
function initScroll(header: HTMLElement) {
  const desktop = window.matchMedia(DESKTOP);
  let lastY = window.scrollY;
  let ticking = false;

  // Hide-on-scroll only starts after leaving the hero (or 400px on pages without one).
  const hideAfter = () => {
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    return hero ? hero.offsetTop + hero.offsetHeight - header.offsetHeight : 400;
  };

  const update = () => {
    ticking = false;
    const y = Math.max(0, window.scrollY);
    header.toggleAttribute('data-scrolled', y > SCROLLED_AT);

    const dropdownOpen = header.querySelector('[data-dropdown][data-open]');
    if (!desktop.matches || dropdownOpen || header.contains(document.activeElement)) {
      header.removeAttribute('data-hidden');
    } else if (y > hideAfter() && y > lastY + 4) {
      header.setAttribute('data-hidden', '');
    } else if (y < lastY - 4) {
      header.removeAttribute('data-hidden');
    }
    lastY = y;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  header.addEventListener('focusin', () => header.removeAttribute('data-hidden'));
  update();
}

/* ---------- Desktop dropdowns ---------- */
function initDropdowns(header: HTMLElement) {
  const items = [...header.querySelectorAll<HTMLElement>('[data-dropdown]')];
  let closeTimer: number | undefined;

  const set = (li: HTMLElement, open: boolean) => {
    li.toggleAttribute('data-open', open);
    li.querySelector('[data-dropdown-toggle]')?.setAttribute('aria-expanded', String(open));
  };
  const closeAll = (except?: HTMLElement) => items.forEach((li) => li !== except && set(li, false));

  for (const li of items) {
    const toggle = li.querySelector<HTMLButtonElement>('[data-dropdown-toggle]');

    li.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      window.clearTimeout(closeTimer);
      closeAll(li);
      set(li, true);
    });
    li.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      closeTimer = window.setTimeout(() => set(li, false), 120);
    });

    toggle?.addEventListener('click', () => {
      const open = !li.hasAttribute('data-open');
      closeAll(li);
      set(li, open);
      if (open) li.querySelector<HTMLAnchorElement>('ul a')?.focus();
    });

    li.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && li.hasAttribute('data-open')) {
        set(li, false);
        toggle?.focus();
      }
    });

    // Same-page anchor (About ▸ Team on /about): close the menu so it doesn't hang open over the scroll.
    li.querySelectorAll<HTMLAnchorElement>('ul a[href*="#"]').forEach((a) =>
      a.addEventListener('click', () => {
        if (a.pathname !== location.pathname) return;
        set(li, false);
        a.blur();
      }),
    );

    li.addEventListener('focusout', (e) => {
      if (!li.contains(e.relatedTarget as Node | null)) set(li, false);
    });
  }

  document.addEventListener('click', (e) => {
    if (!header.contains(e.target as Node)) closeAll();
  });
}

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const menu = document.querySelector<HTMLElement>('[data-mobile-menu]');
  const opener = document.querySelector<HTMLButtonElement>('[data-mobile-menu-open]');
  if (!menu || !opener) return;
  const closer = menu.querySelector<HTMLButtonElement>('[data-mobile-menu-close]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let hideTimer: number | undefined;

  const focusables = () =>
    [...menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')].filter(
      (el) => !el.closest('[hidden]'),
    );

  const open = () => {
    window.clearTimeout(hideTimer);
    menu.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    opener.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      menu.setAttribute('data-open', '');
      closer?.focus();
    });
  };

  const close = (restoreFocus = true) => {
    if (menu.hidden) return;
    menu.removeAttribute('data-open');
    document.documentElement.style.overflow = '';
    opener.setAttribute('aria-expanded', 'false');
    hideTimer = window.setTimeout(() => (menu.hidden = true), reduced.matches ? 0 : 300);
    if (restoreFocus) opener.focus();
  };

  opener.addEventListener('click', open);
  closer?.addEventListener('click', () => close());

  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      close();
      return;
    }
    if (e.key !== 'Tab') return;
    const els = focusables();
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last?.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first?.focus();
    }
  });

  menu.querySelectorAll<HTMLElement>('[data-mobile-menu-link]').forEach((a) =>
    a.addEventListener('click', () => close(false)),
  );

  menu.querySelectorAll<HTMLButtonElement>('[data-submenu-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = document.getElementById(btn.getAttribute('aria-controls') ?? '');
      if (!sub) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      sub.hidden = expanded;
    });
  });

  // Close if the viewport grows past the mobile breakpoint.
  window.matchMedia(DESKTOP).addEventListener('change', (e) => e.matches && close(false));
}
