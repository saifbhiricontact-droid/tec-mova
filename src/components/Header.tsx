import { SaleBar } from './Sale';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CATEGORIES, products, type Category } from '../data/products';
import { LANGS, useT } from '../i18n';
import { Link, useRoute, type Route } from '../router';
import { useShop } from '../store/shop';
import { CartLine, Totals } from './CartLines';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { Photo } from './ProductCard';
import { Button, ButtonLink, IconButton, Modal, Price } from './ui';

/** What people in Tunisia actually type, in Latin and Arabic letters. */
const WORDS: Record<Category, string> = { smartphones: 'telifoun tilifoun portable gsm هاتف تلفون', audio: 'kitmen kit casque baffle bafl speaker سماعات كيتمانات', chargers: 'chargeur charjour power bank cable شاحن خيط', accessories: 'coque cover support tag كفر', gadgets: 'montre montra smart watch bracelet ساعة' };

export const matches = (q: string) => {
  const w = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => { const hay = [p.name, WORDS[p.category], ...p.type, ...p.blurb, p.category].join(' ').toLowerCase(); return w.every((x) => hay.includes(x)); });
};

export function LangSwitch() {
  const { lang, setLang, t } = useT();
  return <div className="langs" role="group" aria-label={t('language')}>{LANGS.map((l) => <button key={l.id} type="button" lang={l.id} aria-pressed={lang === l.id} aria-label={l.name} onClick={() => setLang(l.id)}>{l.label}</button>)}</div>;
}

function SearchBar() {
  const { t, p } = useT(); const { setQuery, setQuick } = useShop(); const { go, route } = useRoute();
  const [q, setQ] = useState(''); const [open, setOpen] = useState(false); const box = useRef<HTMLFormElement>(null);
  const found = q.trim() ? matches(q).slice(0, 4) : [];
  useEffect(() => { setOpen(false); }, [route]);
  const submit = (e?: FormEvent) => { e?.preventDefault(); setQuick(null); setQuery(q.trim()); setOpen(false); go({ page: 'shop' }); };
  return (
    <form ref={box} className="search" role="search" onSubmit={submit} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)} onBlur={(e) => !box.current?.contains(e.relatedTarget) && setOpen(false)}>
      <Icon n="search" size={20} />
      <input id="site-search" type="search" value={q} placeholder={t('searchPh')} aria-label={t('search')} autoComplete="off" onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true); }} />
      {open && q.trim() && (
        <div className="suggest">
          {found.map((x) => <Link key={x.slug} to={{ page: 'product', id: x.slug }} onClick={() => { setQ(''); setOpen(false); }}><span className="stage"><Photo p={x} small /></span><span><b><bdi>{x.name}</bdi></b>{p(x.type)}</span><Price value={x.price} size="s" /></Link>)}
          <button type="submit">{found.length ? t('searchAll') : t('noneTitle')}</button>
        </div>)}
    </form>
  );
}

export function Header() {
  const { t } = useT(); const { route, go } = useRoute(); const { count, wish, setDrawer, setQuery, setQuick } = useShop();
  const [menu, setMenu] = useState(false);
  const reset = () => { setQuery(''); setQuick(null); setMenu(false); };
  const cat = (to: Route, label: string, on: boolean) => <Link key={label} to={to} onClick={reset} aria-current={on ? 'page' : undefined}>{label}</Link>;
  const links = (<>
    {CATEGORIES.map((c) => cat({ page: 'shop', id: c }, t(c), route.page === 'shop' && route.id === c))}
    <Link to={{ page: 'shop' }} className="offers" onClick={() => { reset(); setQuick('sale'); }}>{t('offers')}</Link>
  </>);
  return (<>
    <div className="announce"><div className="wrap"><p>{t('annDemo')}</p><SaleBar /><LangSwitch /></div></div>
    <header className="site-head">
      <div className="wrap bar">
        <IconButton label={t('menu')} className="burger" onClick={() => setMenu(true)}><Icon n="menu" /></IconButton>
        <Link to={{ page: 'home' }} className="logo" aria-label={`TEC MOVA, ${t('home')}`}><Logo /></Link>
        <SearchBar />
        <button type="button" className="head-info" onClick={() => go({ page: 'help' })}><Icon n="truck" size={26} /><span><b>{t('annDelivery')}</b>{t('chipDeliv')}</span></button>
        <div className="tools">
          <IconButton label={t('account')} className="acc" onClick={() => go({ page: 'account' })}><Icon n="user" /></IconButton>
          <IconButton label={t('wishlist')} badge={wish.length} onClick={() => go({ page: 'wishlist' })}><Icon n="heart" /></IconButton>
          <IconButton label={t('cart')} badge={count} onClick={() => setDrawer(true)}><Icon n="cart" /></IconButton>
        </div>
      </div>
      <nav className="cats wrap" aria-label={t('category')}>{links}</nav>
    </header>
    <Modal open={menu} onClose={() => setMenu(false)} title={t('menu')} side="start" className="menu">
      <nav>{links}{cat({ page: 'shop' }, t('allProducts'), false)}</nav>
      <nav className="minor">{cat({ page: 'account' }, t('account'), false)}{cat({ page: 'help' }, t('helpPage'), false)}{cat({ page: 'brand' }, t('brandBook'), false)}</nav>
      <LangSwitch />
    </Modal>
    <CartDrawer />
  </>);
}

function CartDrawer() {
  const { t } = useT(); const { items, drawer, setDrawer, count } = useShop(); const { go } = useRoute();
  const close = () => setDrawer(false);
  return (
    <Modal open={drawer} onClose={close} title={`${t('yourCart')}${count ? ` (${count})` : ''}`} side="end" className="cart-drawer">
      {items.length ? <>
        <ul className="lines">{items.map((i) => <CartLine key={i.id} i={i} compact />)}</ul>
        <footer><Totals /><Button size="l" wide onClick={() => { close(); go({ page: 'checkout' }); }}>{t('checkout')}</Button><Button variant="quiet" wide onClick={() => { close(); go({ page: 'cart' }); }}>{t('viewCart')}</Button></footer>
      </> : <div className="drawer-empty"><h3>{t('emptyCart')}</h3><p>{t('emptyCartT')}</p><ButtonLink to={{ page: 'shop' }} onClick={close}>{t('browse')}</ButtonLink></div>}
    </Modal>
  );
}
