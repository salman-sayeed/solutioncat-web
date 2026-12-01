// Products tabs (ClientRouter view transitions between /products, /products/android, /ios, /web).
// - Keeps the scroll position when switching tabs (clamped so the tab bar stays in view) instead of jumping to the top.
// - Moves keyboard focus to the new active tab if a tab had focus.
// - Keeps the persisted navbar / mobile menu "Products ▸ Android/iOS/Web" active state in sync.
// - Scrolls the active tab into view in the horizontally scrolling (mobile) tab bar.

const isProducts = (path: string) => /^\/products(\/(android|ios|web))?\/?$/.test(path);

let keepY: number | null = null;
let refocusTab = false;

document.addEventListener('astro:before-preparation', (e) => {
  const from = window.location.pathname;
  const to = e.to.pathname;
  keepY = isProducts(from) && isProducts(to) ? window.scrollY : null;
  refocusTab = !!document.activeElement?.closest('[data-product-tabs]');
});

document.addEventListener('astro:after-swap', () => {
  const tabs = document.querySelector<HTMLElement>('[data-product-tabs]');
  if (keepY !== null && tabs) {
    const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    // Natural (non-sticky) top of the tab bar = bottom of the page header right above it.
    const header = document.querySelector<HTMLElement>('[data-products-header]');
    const tabsTop = (header ? header.getBoundingClientRect().bottom : tabs.getBoundingClientRect().top) + window.scrollY - navH;
    window.scrollTo({ top: Math.min(keepY, Math.max(0, tabsTop)), behavior: 'instant' });
  }
  keepY = null;

  syncNavActive(window.location.pathname.replace(/\/+$/, '') || '/');

  const current = tabs?.querySelector<HTMLElement>('[data-tab-current]');
  const strip = current?.closest('ul');
  if (current && strip && strip.scrollWidth > strip.clientWidth) {
    const left = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
    strip.scrollLeft = Math.max(0, left);
  }
  if (refocusTab) current?.focus({ preventScroll: true });
  refocusTab = false;
});

/** Persisted header/menu: their "Products" child links were rendered for the first page; re-mark the current one. */
function syncNavActive(path: string) {
  document
    .querySelectorAll<HTMLAnchorElement>('[data-site-header] a[href^="/products/"], [data-mobile-menu] a[href^="/products/"]')
    .forEach((a) => {
      const active = a.getAttribute('href')?.replace(/\/+$/, '') === path;
      const offClass = a.closest('[data-mobile-menu]') ? 'text-body' : 'text-ink';
      a.classList.toggle('text-brand', active);
      a.classList.toggle(offClass, !active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
}
