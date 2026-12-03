// /contact behaviour: copy-to-clipboard buttons + Google Maps facade (docs/pages/contact.md §3).
import { whenNear } from './animations';

/** Fallback for when the Clipboard API is missing or refused (older browsers, embedded webviews). */
function legacyCopy(text: string) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
  document.body.append(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return legacyCopy(text);
  }
}

/** Phone/email copy buttons. Hidden in the HTML (no-JS = just the tel:/mailto: links). */
export function initCopyButtons() {
  const live = document.querySelector<HTMLElement>('[data-copy-live]');
  document.querySelectorAll<HTMLButtonElement>('button[data-copy]').forEach((btn) => {
    btn.hidden = false;
    const tip = btn.querySelector<HTMLElement>('[data-copy-tip]');
    let timer = 0;
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.dataset.copy ?? '');
      btn.focus({ preventScroll: true }); // legacyCopy moves focus to its textarea
      const msg = ok ? 'Copied!' : 'Couldn’t copy';
      if (tip) tip.textContent = msg;
      if (live) live.textContent = ok ? `Copied ${btn.dataset.copy} to the clipboard` : msg;
      btn.dataset.copied = ok ? 'ok' : 'fail';
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.removeAttribute('data-copied');
        if (live) live.textContent = '';
      }, 1800);
    });
  });
}

/** Swap the facade for the real iframe on click (all sizes) or near view on lg+ (rootMargin 200px). */
export function initMapFacade() {
  document.querySelectorAll<HTMLElement>('[data-map]').forEach((card) => {
    const btn = card.querySelector<HTMLButtonElement>('[data-map-load]');
    let started = false;

    const load = (focus: boolean) => {
      if (started) return;
      started = true;
      card.setAttribute('data-loading', '');
      const iframe = document.createElement('iframe');
      iframe.src = card.dataset.src ?? '';
      iframe.title = card.dataset.title ?? 'Map';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.allowFullscreen = true;
      iframe.addEventListener(
        'load',
        () => {
          card.removeAttribute('data-loading');
          card.setAttribute('data-loaded', '');
          // The facade (and its button) fade out; keep keyboard users on the map.
          card.querySelector('[data-map-facade]')?.setAttribute('inert', '');
          if (focus) iframe.focus();
        },
        { once: true },
      );
      card.append(iframe);
    };

    btn?.addEventListener('click', () => load(true));
    if (window.matchMedia('(min-width: 1024px)').matches) whenNear(card, () => load(false), 200);
  });
}
