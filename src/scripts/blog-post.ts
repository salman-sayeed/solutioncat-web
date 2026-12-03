// /blog/[slug] behaviour: reading progress bar, ToC current-section highlight, share copy link, code copy buttons.
import { copyText } from './clipboard';

/** Thin bar under the navbar: scaleX = how far through the article you are. No transition, so motion-safe. */
function initProgress() {
  const bar = document.querySelector<HTMLElement>('[data-reading-progress]');
  const article = document.querySelector<HTMLElement>('[data-article]');
  if (!bar || !article) return;
  let start = 0;
  let end = 1;
  let queued = false;
  const measure = () => {
    const top = article.getBoundingClientRect().top + window.scrollY;
    start = top - window.innerHeight * 0.25;
    end = Math.max(start + 1, top + article.offsetHeight - window.innerHeight * 0.75);
  };
  const update = () => {
    queued = false;
    const p = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
    bar.style.transform = `scaleX(${p})`;
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  };
  measure();
  update();
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => (measure(), queue()));
  addEventListener('load', () => (measure(), queue()));
  new ResizeObserver(() => (measure(), queue())).observe(article);
}

/** Marks the ToC link of the section being read (last heading above ~35% of the viewport). */
function initToc() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-toc-link]')];
  if (links.length === 0) return;
  const ids = [...new Set(links.map((l) => l.dataset.tocLink!))];
  const headings = ids.map((id) => document.getElementById(id)).filter((h): h is HTMLElement => !!h);
  const setActive = () => {
    const line = window.innerHeight * 0.35;
    let active: string | undefined;
    for (const h of headings) if (h.getBoundingClientRect().top <= line) active = h.id;
    for (const l of links) {
      if (l.dataset.tocLink === active) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    }
  };
  // Fires whenever a heading crosses the 35% line (either direction) — exactly when the active section changes.
  const io = new IntersectionObserver(setActive, { rootMargin: '0px 0px -65% 0px' });
  headings.forEach((h) => io.observe(h));
  setActive();

  // Mobile "On this page": close after picking a section.
  document.querySelectorAll<HTMLDetailsElement>('.toc-details').forEach((d) =>
    d.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('a')) d.open = false;
    }),
  );
}

function initShareCopy() {
  const btn = document.querySelector<HTMLButtonElement>('[data-share-copy]');
  const wrap = document.querySelector<HTMLElement>('[data-share-copy-wrap]');
  const tip = document.querySelector<HTMLElement>('[data-share-tip]');
  if (!btn || !wrap || !tip) return;
  wrap.hidden = false;
  let timer = 0;
  btn.addEventListener('click', async () => {
    const ok = await copyText(btn.dataset.shareCopy ?? location.href);
    btn.focus({ preventScroll: true });
    tip.textContent = ok ? 'Copied!' : 'Couldn’t copy';
    tip.setAttribute('data-shown', '');
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      tip.removeAttribute('data-shown');
      tip.textContent = '';
    }, 1800);
  });
}

function initCodeCopy() {
  document.querySelectorAll<HTMLPreElement>('.prose pre').forEach((pre) => {
    const wrap = document.createElement('div');
    wrap.className = 'code-block';
    pre.replaceWith(wrap);
    wrap.append(pre);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy code');
    let timer = 0;
    btn.addEventListener('click', async () => {
      const ok = await copyText(pre.querySelector('code')?.innerText ?? pre.innerText);
      btn.focus({ preventScroll: true });
      btn.textContent = ok ? 'Copied!' : 'Couldn’t copy';
      btn.dataset.copied = ok ? 'ok' : 'fail';
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.textContent = 'Copy';
        delete btn.dataset.copied;
      }, 1800);
    });
    wrap.append(btn);
  });
}

export function initBlogPost() {
  initProgress();
  initToc();
  initShareCopy();
  initCodeCopy();
}
