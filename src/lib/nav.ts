const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

/** Whether `href` should be marked active for the current `pathname`. Hash links never are. */
export function isActive(href: string, pathname: string): boolean {
  if (href.includes('#')) return false;
  const h = normalize(href);
  const p = normalize(pathname);
  if (h === '/') return p === '/';
  return p === h || p.startsWith(`${h}/`);
}
