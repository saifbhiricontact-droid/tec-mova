import { createContext, useCallback, useContext, useEffect, useMemo, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { CATEGORIES, type Category } from './data/products';
import { config } from './data/config';
import { LANGS, useT, type Lang } from './i18n';

export type Page = 'home' | 'shop' | 'product' | 'cart' | 'checkout' | 'wishlist' | 'account' | 'help' | 'brand' | 'system' | 'notfound';
export interface Route { page: Page; id?: string }
const SIMPLE: Page[] = ['cart', 'checkout', 'wishlist', 'account', 'help', 'brand', 'system'];

/** Two address styles share one route table: clean paths in production, plain #names in the preview build. */
export const HASH = import.meta.env.VITE_ROUTER === 'hash';

export function href(r: Route, lang: Lang): string {
  if (HASH) return '#' + (r.id ? `${r.page}-${r.id}` : r.page);
  const tail = r.page === 'home' ? '' : r.id ? `${r.page}/${r.id}/` : `${r.page}/`;
  return `/${lang}/${tail}`;
}
export function parse(url: string): { route: Route; lang?: Lang } {
  if (HASH) {
    const h = url.replace(/^#/, '');
    if (!h || h === 'home') return { route: { page: 'home' } };
    const m = /^(shop|product)(?:-(.+))?$/.exec(h);
    if (m) return { route: { page: m[1] as Page, id: m[2] } };
    return { route: { page: SIMPLE.includes(h as Page) ? (h as Page) : 'notfound' } };
  }
  const seg = url.split('/').filter(Boolean);
  const lang = LANGS.find((l) => l.id === seg[0])?.id;
  const [a, id] = lang ? seg.slice(1) : seg;
  if (!a) return { route: { page: 'home' }, lang };
  if (a === 'shop' || a === 'product') return { route: { page: a, id }, lang };
  return { route: { page: SIMPLE.includes(a as Page) ? (a as Page) : 'notfound' }, lang };
}

const Ctx = createContext<{ route: Route; go: (r: Route, lang?: Lang) => void }>({ route: { page: 'home' }, go: () => {} });
export const useRoute = () => useContext(Ctx);

export function Router({ initial, lang, children }: { initial: Route; lang: Lang; children: ReactNode }) {
  const [route, setRoute] = useState(initial);
  useEffect(() => {
    const on = () => { setRoute(parse(HASH ? location.hash : location.pathname).route); };
    addEventListener(HASH ? 'hashchange' : 'popstate', on);
    return () => removeEventListener(HASH ? 'hashchange' : 'popstate', on);
  }, []);
  const go = useCallback((r: Route, l: Lang = lang) => {
    const to = href(r, l);
    if (HASH) location.hash = to; else { history.pushState(null, '', to); setRoute(r); }
  }, [lang]);
  const key = route.page + (route.id ?? '');
  const [first, setFirst] = useState(true);
  useEffect(() => { if (first) setFirst(false); else window.scrollTo(0, 0); }, [key]); // eslint-disable-line
  return <Ctx.Provider value={useMemo(() => ({ route, go }), [route, go])}>{children}</Ctx.Provider>;
}

export function Link({ to, onClick, ...rest }: { to: Route } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const { go } = useRoute();
  const { lang } = useT();
  return (
    <a {...rest} href={href(to, lang)} onClick={(e) => {
      onClick?.(e);
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault(); go(to);
    }} />
  );
}

export const isCategory = (s?: string): s is Category => CATEGORIES.includes(s as Category);
export const initialLang = (l?: Lang): Lang => l ?? config.defaultLang;
export const asset = (p: string) => import.meta.env.BASE_URL + p;
