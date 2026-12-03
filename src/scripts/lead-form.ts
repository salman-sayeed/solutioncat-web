// LeadForm + ApplyForm behaviour: lazy intl-tel-input + Turnstile, inline validation, Web3Forms submit, states.
// `data-kind="apply"` on the root switches the payload/subject to a job application.
import type { Iti } from 'intl-tel-input';

const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;
const TIMEOUT_MS = 15000;

type State = 'form' | 'success' | 'failure';
type Validator = (el: HTMLInputElement | HTMLTextAreaElement) => string;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initLeadForms() {
  document.querySelectorAll<HTMLElement>('[data-lead-form]:not([data-ready])').forEach(setup);
}

function setup(root: HTMLElement) {
  root.setAttribute('data-ready', '');
  const form = root.querySelector<HTMLFormElement>('form[data-lead-fields]')!;
  const success = root.querySelector<HTMLElement>('[data-lead-success]')!;
  const failure = root.querySelector<HTMLElement>('[data-lead-failure]')!;
  const submitBtn = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const formError = form.querySelector<HTMLElement>('[data-form-error]')!;
  const live = root.querySelector<HTMLElement>('[data-live]')!;
  const phoneEl = form.querySelector<HTMLInputElement>('[data-phone-input]')!;
  const turnstileEl = form.querySelector<HTMLElement>('[data-turnstile]');

  let iti: Iti | null = null;
  let itiLib: { utils?: unknown } | null = null;
  let itiReady: Promise<void> | null = null;
  let turnstileToken = '';
  let turnstileId: string | undefined;
  let lastPayload: Record<string, string> | null = null;
  let busy = false;

  /* ---------- Lazy activation ---------- */
  const activate = () => {
    if (itiReady) return;
    itiReady = loadPhone().catch((e) => console.warn('[lead-form] phone input failed to load', e));
    if (turnstileEl) loadTurnstileWidget();
  };

  async function loadPhone() {
    // CSS via ?url + <link> (a plain dynamic CSS import gets hoisted into <head> by Astro = render-blocking).
    const [{ default: intlTelInput }] = await Promise.all([
      import('intl-tel-input'),
      import('intl-tel-input/styles?url').then((m) => loadStylesheet(m.default)),
    ]);
    itiLib = intlTelInput;
    iti = intlTelInput(phoneEl, {
      initialCountry: (root.dataset.country || 'bd') as never,
      countrySearch: true,
      strictMode: true,
      formatAsYouType: true,
      countryOrder: ['bd', 'us', 'gb', 'ae', 'sa', 'ca', 'au', 'in'] as never,
      // In the modal, the mobile full-screen country picker must live inside the <dialog> (top layer).
      fullscreenParent: root.closest('dialog') ?? null,
      loadUtils: () => import('intl-tel-input/utils'),
    });
    phoneEl.classList.remove('pl-[52px]');
    // The flag button gets title="<country>", which shows a native tooltip hanging outside the field.
    // It already has a full aria-label, so drop the title (iti re-adds it on every country change).
    const flagBtn = root.querySelector<HTMLElement>('.iti__selected-country');
    if (flagBtn) {
      flagBtn.removeAttribute('title');
      new MutationObserver(() => flagBtn.hasAttribute('title') && flagBtn.removeAttribute('title')).observe(
        flagBtn,
        { attributes: true, attributeFilter: ['title'] },
      );
    }
    await iti.promise.catch(() => undefined); // utils loaded (or failed → fallback validation)
  }

  async function loadTurnstileWidget() {
    try {
      const ts = await loadTurnstile();
      turnstileId = ts.render(turnstileEl!, {
        sitekey: turnstileEl!.dataset.sitekey!,
        appearance: 'interaction-only',
        size: 'flexible',
        callback: (t: string) => {
          turnstileToken = t;
          formError.hidden = true;
        },
        'expired-callback': () => (turnstileToken = ''),
        'error-callback': () => (turnstileToken = ''),
      });
    } catch (e) {
      console.warn('[lead-form] Turnstile failed to load', e);
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        activate();
      }
    },
    { rootMargin: '300px' },
  );
  io.observe(form);
  form.addEventListener('focusin', activate, { once: true });

  /* ---------- Validation ---------- */
  const validators: Record<string, Validator> = {
    name: (el) => (el.value.trim().length < 2 ? 'Please enter your full name.' : ''),
    email: (el) => {
      const v = el.value.trim();
      if (!v) return 'Please enter your email.';
      return EMAIL_RE.test(v) ? '' : 'Please enter a valid email address.';
    },
    phone: (el) => {
      if (!el.value.trim()) return 'Please enter your mobile number.';
      if (iti && itiLib?.utils) {
        if (iti.isValidNumber()) return '';
        switch (iti.getValidationError()) {
          case 'TOO_SHORT':
            return 'This number looks too short.';
          case 'TOO_LONG':
            return 'This number looks too long.';
          case 'INVALID_COUNTRY_CODE':
            return 'Please pick a valid country.';
          default:
            return 'Please enter a valid number for the selected country.';
        }
      }
      // Utils not available: basic sanity check.
      return el.value.replace(/\D/g, '').length >= 7 ? '' : 'Please enter a valid mobile number.';
    },
    website: (el) => {
      const v = el.value.trim();
      if (!v) return '';
      return normalizeUrl(v) ? '' : 'Please enter a valid website, e.g. example.com.';
    },
    message: (el) =>
      el.value.trim().length < 10 ? 'Please tell us a little about your project (a sentence or two).' : '',
    // ApplyForm fields
    university: (el) => (el.value.trim().length < 2 ? 'Please enter your university.' : ''),
    cgpa: (el) => {
      const v = el.value.trim();
      if (!v) return (el as HTMLInputElement).validity?.badInput ? 'Please enter a number, e.g. 3.45.' : 'Please enter your CGPA.';
      const n = Number(v);
      if (!Number.isFinite(n) || n < 0 || n > 4) return 'CGPA must be between 0.00 and 4.00.';
      return /^\d(\.\d{1,2})?$/.test(v) ? '' : 'Use up to two decimals, e.g. 3.45.';
    },
    portfolio: (el) => {
      const v = el.value.trim();
      if (!v) return '';
      return normalizeUrl(v) ? '' : 'Please enter a valid link, e.g. github.com/your-name.';
    },
    cv: (el) => {
      const v = el.value.trim();
      if (!v) return 'Please paste a link to your CV.';
      return normalizeUrl(v) ? '' : 'Please paste a valid link, e.g. https://drive.google.com/…';
    },
    why: (el) => (el.value.length > 1000 ? 'Please keep this under 1000 characters.' : ''),
  };

  const fieldEls = () =>
    [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-field]')].filter(
      (el) => el.name in validators,
    );

  const validate = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const msg = validators[el.name]?.(el) ?? '';
    const errEl = form.querySelector<HTMLElement>(`[data-error-for="${el.name}"]`);
    el.setAttribute('aria-invalid', String(Boolean(msg)));
    if (errEl) {
      errEl.textContent = msg;
      errEl.hidden = !msg;
    }
    return !msg;
  };

  for (const el of fieldEls()) {
    // On blur: validate once the user has typed something (don't nag while tabbing through).
    el.addEventListener('blur', () => {
      if (el.value.trim() || el.getAttribute('aria-invalid') === 'true') validate(el);
    });
    // While an error is shown, re-check live so it clears as soon as it's fixed.
    el.addEventListener('input', () => {
      if (el.getAttribute('aria-invalid') === 'true') validate(el);
    });
  }
  // Character counters (textarea[data-count] → [data-count-for=name]).
  form.querySelectorAll<HTMLTextAreaElement>('textarea[data-count]').forEach((ta) => {
    const out = form.querySelector<HTMLElement>(`[data-count-for="${ta.name}"]`);
    const max = ta.maxLength > 0 ? ta.maxLength : 1000;
    const update = () => out && (out.textContent = `${ta.value.length} / ${max}`);
    ta.addEventListener('input', update);
    form.addEventListener('reset', () => setTimeout(update));
  });

  phoneEl.addEventListener('countrychange', () => {
    if (phoneEl.value.trim()) validate(phoneEl);
  });

  /* ---------- States ---------- */
  const show = (state: State) => {
    form.hidden = state !== 'form';
    success.hidden = state !== 'success';
    failure.hidden = state !== 'failure';
    const panel = state === 'success' ? success : state === 'failure' ? failure : null;
    if (panel) {
      live.textContent = panel.querySelector('[data-state-heading]')?.textContent ?? '';
      panel.querySelector<HTMLElement>('[data-state-heading]')?.focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'nearest' });
    }
  };

  const setLoading = (on: boolean) => {
    busy = on;
    submitBtn.disabled = on;
    submitBtn.toggleAttribute('data-loading', on);
    submitBtn.setAttribute('aria-busy', String(on));
  };

  /* ---------- Submit ---------- */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    activate();
    formError.hidden = true;

    // Make sure phone validation uses the real per-country rules if they're on the way.
    if (itiReady) await Promise.race([itiReady, wait(2500)]);

    const els = fieldEls();
    const invalid = els.filter((el) => !validate(el));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const data = new FormData(form);
    if (data.get('botcheck')) {
      // Honeypot tripped: pretend it worked.
      form.reset();
      show('success');
      return;
    }

    if (turnstileEl && turnstileId !== undefined && !turnstileToken) {
      formError.textContent = 'Please complete the quick verification above, then submit again.';
      formError.hidden = false;
      return;
    }

    lastPayload = buildPayload(data);
    await send();
  });

  function buildPayload(data: FormData): Record<string, string> {
    const get = (k: string) => String(data.get(k) ?? '').trim();
    const name = get('name');
    const email = get('email');
    const common = {
      access_key: ACCESS_KEY ?? '',
      from_name: 'Solution Cat website',
      replyto: email,
      name,
      email,
      phone: iti?.getNumber() || get('phone'),
    };
    const tail = {
      source: root.dataset.source ?? '',
      page: window.location.href,
      ...(turnstileToken ? { 'cf-turnstile-response': turnstileToken } : {}),
    };
    if (root.dataset.kind === 'apply') {
      const position = root.dataset.position || get('position') || 'General application';
      return {
        ...common,
        subject: `Job application — ${position} — ${name}`,
        position,
        university: get('university'),
        cgpa: Number(get('cgpa')).toFixed(2),
        portfolio: normalizeUrl(get('portfolio')) || '—',
        cv: normalizeUrl(get('cv')),
        why: get('why') || '—',
        ...tail,
      };
    }
    return {
      ...common,
      subject: `${root.dataset.subject || 'New lead'} — ${name}`,
      company: get('company') || '—',
      website: normalizeUrl(get('website')) || '—',
      needs: data.getAll('needs').join(', ') || '—',
      message: get('message'),
      ...tail,
    };
  }

  async function send() {
    if (!lastPayload) return;
    setLoading(true);
    let ok = false;
    try {
      if (!ACCESS_KEY) throw new Error('PUBLIC_WEB3FORMS_KEY is not set');
      const ctrl = new AbortController();
      const timer = window.setTimeout(() => ctrl.abort(), TIMEOUT_MS);
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(lastPayload),
        signal: ctrl.signal,
      });
      window.clearTimeout(timer);
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      ok = res.ok && json.success === true;
      if (!ok) console.warn('[lead-form] Web3Forms error', res.status, json.message);
    } catch (e) {
      console.warn('[lead-form] submit failed', e);
    }
    setLoading(false);

    if (ok) {
      form.reset();
      fieldEls().forEach((el) => el.removeAttribute('aria-invalid'));
      lastPayload = null;
      show('success');
    } else {
      show('failure');
    }
    resetTurnstile();
  }

  function resetTurnstile() {
    if (turnstileId === undefined || !window.turnstile) return;
    turnstileToken = '';
    window.turnstile.reset(turnstileId);
  }

  failure.querySelector('[data-retry]')?.addEventListener('click', async () => {
    // A new Turnstile token is needed for a retry; if there isn't one yet, go back to the form.
    if (turnstileEl && turnstileId !== undefined) {
      show('form');
      formError.textContent = 'Please complete the quick verification, then submit again.';
      formError.hidden = !!turnstileToken;
      if (turnstileToken && lastPayload) {
        lastPayload['cf-turnstile-response'] = turnstileToken;
        await send();
      }
      return;
    }
    show('form');
    await send();
  });

  failure.querySelector('[data-edit]')?.addEventListener('click', () => {
    show('form');
    fieldEls()[0]?.focus();
  });

  // In the modal: after a successful send, closing the modal brings the empty form back for next time.
  root.closest('dialog')?.addEventListener('close', () => {
    if (!success.hidden) show('form');
  });
}

/* ---------- Helpers ---------- */
function normalizeUrl(v: string): string {
  if (!v) return '';
  const withScheme = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(withScheme);
    return u.hostname.includes('.') && !u.hostname.endsWith('.') ? u.href : '';
  } catch {
    return '';
  }
}

function loadStylesheet(href: string): Promise<void> {
  if (document.querySelector(`link[href="${href}"]`)) return Promise.resolve();
  return new Promise((resolve) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    l.onload = l.onerror = () => resolve();
    document.head.appendChild(l);
  });
}

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstilePromise: Promise<TurnstileApi> | null = null;
function loadTurnstile(): Promise<TurnstileApi> {
  turnstilePromise ??= new Promise((resolve, reject) => {
    if (window.turnstile) return resolve(window.turnstile);
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing')));
    s.onerror = () => reject(new Error('turnstile script failed'));
    document.head.appendChild(s);
  });
  return turnstilePromise;
}
