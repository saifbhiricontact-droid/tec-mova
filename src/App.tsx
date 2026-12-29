import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppButton } from './components/WhatsApp';
import { bySlug } from './data/products';
import { dirOf, LangCtx, LANGS, tagOf, pick, translate, useT, type Lang } from './i18n';
import { HASH, href, initialLang, isCategory, Router, useRoute, type Route } from './router';
import { useGlow } from './motion';
import { ShopProvider, useShop } from './store/shop';
import Brand from './pages/Brand';
import { CartPage, WishlistPage } from './pages/Cart';
import Checkout from './pages/Checkout';
import Home from './pages/Home';
import Product from './pages/Product';
import Shop from './pages/Shop';
import { AccountPage, HelpPage, NotFound } from './pages/Simple';
import System from './pages/System';

export function titleFor(r: Route, lang: Lang) {
  const t = (k: Parameters<typeof translate>[1], v?: Record<string, string>) => translate(lang, k, v);
  const p = r.page === 'product' ? bySlug(r.id) : undefined;
  if (p) return `${p.name}, ${pick(lang, p.type)} | TEC MOVA`;
  if (r.page === 'shop') return t('metaShop', { c: isCategory(r.id) ? t(r.id) : t('allProducts') });
  const names = { cart: 'yourCart', checkout: 'checkout', wishlist: 'wishlist', account: 'account', help: 'helpPage', brand: 'brandBook', system: 'designSystem', notfound: 'nfTitle' } as const;
  return r.page in names ? `${t(names[r.page as keyof typeof names])} | TEC MOVA` : t('metaHome');
}
export function descFor(r: Route, lang: Lang) { const p = bySlug(r.id); return r.page === 'product' && p ? pick(lang, p.blurb) : translate(lang, 'heroText'); }

const PAGES = { home: Home, shop: Shop, product: Product, cart: CartPage, checkout: Checkout, wishlist: WishlistPage, account: AccountPage, help: HelpPage, brand: Brand, system: System, notfound: NotFound };
function Shell() {
  const { route } = useRoute(); const { lang, t } = useT(); const { toast } = useShop(); const Page = PAGES[route.page]; const book = route.page === 'brand' || route.page === 'system';
  useGlow();
  useEffect(() => { document.title = titleFor(route, lang); document.documentElement.lang = book ? 'en' : tagOf(lang); document.documentElement.dir = book ? 'ltr' : dirOf(lang); }, [route, lang, book]);
  if (book) return <Page />;
  return (<>
    <div className="aurora" aria-hidden="true"><i /><i /><i /></div>
    <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>{t('skip')}</a>
    <Header /><main id="main" tabIndex={-1}><Page /></main><Footer /><WhatsAppButton />
    <div className="toast-zone" role="status">{toast && <div className="toast" key={toast.id}>{toast.text}{toast.undo && <button type="button" onClick={toast.undo}>{t('undo')}</button>}</div>}</div>
  </>);
}
function LangRouter({ initial, start }: { initial: Route; start: Lang }) {
  const [lang, set] = useState(start);
  useEffect(() => { if (HASH) try { const s = localStorage.getItem('tm-lang') as Lang | null; if (s && LANGS.some((l) => l.id === s)) set(s); } catch { /* ignore */ } }, []);
  return <Router initial={initial} lang={lang}><WithLang lang={lang} set={set} /></Router>;
}
function WithLang({ lang, set }: { lang: Lang; set: (l: Lang) => void }) {
  const { route } = useRoute();
  const setLang = (l: Lang) => { set(l); try { localStorage.setItem('tm-lang', l); } catch { /* ignore */ } if (!HASH) history.replaceState(null, '', href(route, l)); };
  return <LangCtx.Provider value={{ lang, setLang }}><ShopProvider><Shell /></ShopProvider></LangCtx.Provider>;
}
export const App = ({ initial, lang }: { initial: Route; lang?: Lang }) => <LangRouter initial={initial} start={initialLang(lang)} />;
