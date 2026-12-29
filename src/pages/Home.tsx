import { config } from '../data/config';
import { useRef } from 'react';
import { Newsletter } from '../components/Footer';
import { Icon, type IconName } from '../components/Icon';
import { Photo, ProductGrid } from '../components/ProductCard';
import { Sale } from '../components/Sale';
import { Badges, ButtonLink, Price, StockLabel } from '../components/ui';
import { STRIDE, SYMBOL_W } from '../brand/geometry';
import { bestSellers, bySlug, discount, newArrivals, products, type Category } from '../data/products';
import { countText, useT, type Key } from '../i18n';
import { useParallax, useReveal } from '../motion';
import { asset, Link } from '../router';
import { useShop, type Quick } from '../store/shop';

const TILES: [Category, string, string][] = [['smartphones', 'phone-pro', 't-phones'], ['audio', 'headphones', 't-audio'], ['chargers', 'charger', 't-charge'], ['accessories', 'cases', 't-acc'], ['gadgets', 'watch', 't-gad']];

function Head({ title, quick, c }: { title: Key; quick?: Quick; c?: Category }) {
  const { t } = useT(); const { setQuick, setQuery } = useShop();
  return <div className="sec-head"><h2>{t(title)}</h2><Link to={{ page: 'shop', id: c }} className="textlink" onClick={() => { setQuery(''); setQuick(quick ?? null); }}>{t('viewAll')}</Link></div>;
}

/** A category row: one banner that leads, three products with prices beside it. */
function Rail({ c, line, img, flip }: { c: Category; line: Key; img: string; flip?: boolean }) {
  const { t } = useT(); const { setQuick, setQuery } = useShop(); const list = products.filter((x) => x.category === c && x.image !== (flip ? img : '')).slice(0, 3);
  return (
    <section className={`wrap sec rail ${flip ? 'flip' : ''}`}><Head title={c} c={c} />
      <div className="rail-in"><Link to={{ page: 'shop', id: c }} className="rail-lead" onClick={() => { setQuick(null); setQuery(''); }}><h3>{t(line)}</h3><span className="btn dark">{t('viewAll')}</span><img src={asset(`images/${img}.webp`)} alt="" width={900} height={900} loading="lazy" /></Link><ProductGrid list={list} className="three" /></div>
    </section>);
}

export default function Home() {
  const { t, p } = useT(); const { setQuick, setQuery } = useShop();
  const root = useRef<HTMLDivElement>(null); useReveal(root); useParallax(root);
  const lead = bySlug('tempo')!; const rest = newArrivals.filter((x) => x !== lead).slice(0, 5);
  const top = Math.max(...products.map(discount));
  const deals = products.filter((x) => x.category === 'audio' && x.was).slice(0, 3); const onOffer = deals.length > 0;
  const why: [IconName, Key, Key, Key][] = [['lock', 'why1', 'why1t', 'why1n'], ['chat', 'why2', 'why2t', 'why2n'], ['truck', 'why3', 'why3t', 'why3n'], ['pick', 'why4', 'why4t', 'why4n']];
  return (<div className="home" ref={root}>
    <section className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <svg width="0" height="0" className="sr" aria-hidden="true"><clipPath id="stride" clipPathUnits="objectBoundingBox"><path d={STRIDE} transform={`scale(${1 / (SYMBOL_W - 50)} .01)`} /></clipPath></svg>
      <div className="wrap">
        <div className="hero-copy"><h1>{t('heroTitle')}</h1><p>{t('heroText')}</p>
          <div className="row"><ButtonLink to={{ page: 'shop' }} variant="dark" size="l" onClick={() => { setQuick(null); setQuery(''); }}>{t('shopNow')}</ButtonLink><ButtonLink to={{ page: 'shop' }} variant="quiet" size="l" onClick={() => { setQuery(''); setQuick('new'); }}>{t('seeNew')}</ButtonLink></div>
        </div>
        <div className="hero-pic">
          <div className="glass-m" aria-hidden="true"><i /><i /><svg viewBox="0 0 124 100" preserveAspectRatio="none"><path d={STRIDE} /><path d={STRIDE} transform="translate(50)" /></svg></div>
          <svg className="orbit" viewBox="0 0 600 260" aria-hidden="true"><ellipse cx="300" cy="130" rx="292" ry="112" /><ellipse cx="300" cy="130" rx="292" ry="112" className="spark" pathLength={100} /></svg>
          <img className="hero-img" src={asset('images/hero.webp')} srcSet={`${asset('images/hero-sm.webp')} 900w, ${asset('images/hero.webp')} 1700w`} sizes="(max-width: 900px) 100vw, 60vw" width={1700} height={1183} alt={t('heroAlt')} fetchPriority="high" />
          {top > 0 && <Link to={{ page: 'shop' }} className="chip-glass c1" onClick={() => { setQuery(''); setQuick('sale'); }}><span>{t('chipSale')}</span><b><bdi dir="ltr">−{top}%</bdi></b></Link>}
          <Link to={{ page: 'help' }} className="chip-glass c2"><Icon n="truck" size={24} /><span><b>{t('annDelivery')}</b>{t('chipDeliv')}</span></Link></div>
      </div>
    </section>

    <Sale />

    <section className="wrap sec"><h2 className="solo">{t('shopByCategory')}</h2>
      <div className="tiles">{TILES.map(([c, img, k]) => <Link key={c} to={{ page: 'shop', id: c }} className={'tile ' + k} onClick={() => { setQuick(null); setQuery(''); }}><span>{t(c)}<small>{countText(t, products.filter((x) => x.category === c).length)}</small></span><img src={asset(`images/${img}.webp`)} alt="" width={900} height={900} loading="lazy" /></Link>)}</div>
    </section>

    <Rail c="smartphones" line="railPhones" img="phone-violet" />

    <section className="wrap sec"><Head title="bestSellers" /><ProductGrid list={bestSellers.slice(0, 8)} className="eight" /></section>

    <section className="promo">
      <div className="promo-photo"><img src={asset('images/lifestyle.webp')} srcSet={`${asset('images/lifestyle-sm.webp')} 900w, ${asset('images/lifestyle.webp')} 1800w`} sizes="(max-width: 900px) 100vw, 62vw" alt={t('promoAlt')} width={1800} height={1350} loading="lazy" /></div>
      <div className="promo-panel" />
      <div className="wrap"><div className="promo-copy"><h2>{t('promoTitle')}</h2>{onOffer && <><p>{t('promoText')}</p>
        <ul className="promo-deals">{deals.map((x) => <li key={x.slug}><Link to={{ page: 'product', id: x.slug }}><span className="stage"><Photo p={x} small /></span><span><small>{p(x.type)}</small><b><bdi>{x.name}</bdi></b></span><Price value={x.price} was={x.was} /></Link></li>)}</ul></>}
        <div className="row"><ButtonLink to={{ page: 'shop', id: 'audio' }} variant="dark" size="l" onClick={() => { setQuery(''); setQuick(onOffer ? 'sale' : null); }}>{t('promoCta')}</ButtonLink>{onOffer && config.demo && <small>{t('promoDemo')}</small>}</div></div></div>
    </section>

    <Rail c="chargers" line="railPower" img="stand" flip />

    <section className="wrap sec"><Head title="newArrivals" quick="new" />
      <div className="arrivals">
        <Link to={{ page: 'product', id: lead.slug }} className="lead"><Badges p={lead} /><Photo p={lead} /><div><p className="type">{p(lead.type)}</p><h3>{lead.name}</h3><p>{p(lead.blurb)}</p><Price value={lead.price} size="l" demo /></div></Link>
        <ul>{rest.map((x) => <li key={x.slug}><Link to={{ page: 'product', id: x.slug }}><span className="stage"><Photo p={x} small /></span><span><small>{p(x.type)}</small><b><bdi>{x.name}</bdi></b><StockLabel stock={x.stock} /></span><Price value={x.price} was={x.was} size="s" demo /></Link></li>)}</ul>
      </div>
    </section>

    <section className="why"><div className="wrap"><h2>{t('whyTitle')}</h2><ul>{why.map(([ic, a, b, c]) => <li key={a}><Icon n={ic} size={36} /><h3>{t(a)}</h3><p>{t(b)}</p><p className="tbc">{t(c)}</p></li>)}</ul></div></section>

    <section className="wrap sec reviews"><h2>{t('reviews')}</h2><p className="muted">{t('reviewsNote')}</p>
      <ul>{(['rev1', 'rev2', 'rev3'] as Key[]).map((k, i) => <li key={k}><span className="badge plain">{t('sample')}</span><blockquote>{t(k)}</blockquote><footer><span className="stage"><Photo p={[bySlug('pulse-air')!, bySlug('halo')!, bySlug('volt-65')!][i]} small /></span><span><b>{t('revName')}</b><bdi>{['Pulse Air', 'Halo', 'Volt 65'][i]}</bdi></span></footer></li>)}</ul>
    </section>
    <Newsletter />
  </div>);
}
