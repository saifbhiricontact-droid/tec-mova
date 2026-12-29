import { useEffect, useState } from 'react';
import { Icon } from '../components/Icon';
import { ProductGrid, WishButton } from '../components/ProductCard';
import { Badges, Button, Crumbs, Modal, Price, StockLabel, Stepper, Tbc } from '../components/ui';
import { useWhatsApp } from '../components/WhatsApp';
import { config } from '../data/config';
import { bySlug, related, type Product as P } from '../data/products';
import { useT } from '../i18n';
import { asset, useRoute } from '../router';
import { useShop } from '../store/shop';
import { NotFound } from './Simple';

export default function ProductPage() {
  const { route } = useRoute(); const p = bySlug(route.id);
  return p ? <Detail key={p.slug} p={p} /> : <NotFound />;
}
function Detail({ p }: { p: P }) {
  const { t, p: tr, lang } = useT(); const { add } = useShop(); const ask = useWhatsApp();
  const [view, setView] = useState(0); const [zoom, setZoom] = useState(false); const [color, setColor] = useState(p.colors[0].id); const [opt, setOpt] = useState(p.options?.values[0].label); const [qty, setQty] = useState(1);
  const [stuck, setStuck] = useState(false);
  useEffect(() => { const el = document.querySelector('.buy .btn'); if (!el) return; const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0)); io.observe(el); return () => io.disconnect(); }, []);
  const plus = p.options?.values.find((v) => v.label === opt)?.add ?? 0; const out = p.stock === 'out';
  const c = p.colors.find((x) => x.id === color)!; const src = asset(`images/${p.image}.webp`); const views = [t('view1'), t('view2'), t('view3')];
  const buy = () => add({ slug: p.slug, color, option: opt, qty });
  const alt = `${p.name}, ${tr(p.type)}, ${tr(p.colors[0].name)}`;
  return (
    <div className="wrap page">
      <Crumbs items={[{ label: t('home'), to: { page: 'home' } }, { label: t(p.category), to: { page: 'shop', id: p.category } }, { label: p.name }]} />
      <div className="pdp">
        <div className="gallery">
          <div className="thumbs" role="group" aria-label={p.name}>{views.map((v, i) => <button key={v} type="button" aria-label={v} aria-pressed={view === i} className={`stage v${i}`} onClick={() => setView(i)}><img src={asset(`images/${p.image}-sm.webp`)} alt="" width={420} height={420} /></button>)}</div>
          <div className={`stage big v${view}`}><img src={src} alt={alt} width={900} height={900} /><Badges p={p} /><WishButton p={p} /><button type="button" className="zoom" aria-label={t('zoom')} onClick={() => setZoom(true)}><Icon n="zoom" size={22} /></button></div>
          {color !== p.colors[0].id && <p className="photo-note" role="status">{t('photoShows')} {tr(p.colors[0].name)}</p>}
        </div>
        <div className="buy">
          <p className="type">{tr(p.type)}</p><h1><bdi>{p.name}</bdi></h1><p className="blurb">{tr(p.blurb)}</p>
          <Price value={p.price + plus} was={p.was && p.was + plus} size="l" demo /><StockLabel stock={p.stock} />
          <fieldset><legend>{t('color')}: <b>{tr(c.name)}</b></legend><div className="swatches">{p.colors.map((x) => <label key={x.id} title={tr(x.name)}><input type="radio" name="color" value={x.id} checked={color === x.id} onChange={() => setColor(x.id)} aria-label={tr(x.name)} /><i style={{ background: x.hex }} /></label>)}</div></fieldset>
          {p.options && <fieldset><legend>{t(p.options.kind)}</legend><div className="opts">{p.options.values.map((v) => <label key={v.label}><input type="radio" name="opt" checked={opt === v.label} onChange={() => setOpt(v.label)} /><span dir="ltr">{v.label}</span></label>)}</div></fieldset>}
          <div className="buy-row"><Stepper value={qty} onChange={setQty} /><Button size="l" disabled={out} onClick={buy}>{out ? t('soldOut') : t('add')}</Button></div>
          <Button variant="outline" wide onClick={() => ask(t('waProduct', { p: p.name }))}><Icon n="chat" size={20} />{t('askWa')}</Button>
          <ul className="facts">
            <li><Icon n="truck" /><div><b>{t('delivery')}</b><span>{t('delivTxt')}</span>{config.deliveryTime ? config.deliveryTime[lang] : <Tbc>{t('feeTbc')}</Tbc>}</div></li>
            <li><Icon n="back" /><div><b>{t('returns')}</b>{config.returnsPolicy ? config.returnsPolicy[lang] : <Tbc />}</div></li>
            <li><Icon n="shield" /><div><b>{t('warranty')}</b><Tbc /></div></li>
          </ul>
        </div>
      </div>
      <section className="specs"><h2>{t('specs')}</h2><div><dl>{p.specs.map(([k, v]) => <div key={k}><dt>{t(k)}</dt><dd><bdi dir="ltr">{v}</bdi></dd></div>)}</dl><p className="muted">{t('specsNote')}</p></div></section>
      <section className="sec"><h2 className="solo">{t('related')}</h2><ProductGrid list={related(p)} /></section>
      {stuck && !out && <div className="buybar"><div className="wrap"><span><b><bdi>{p.name}</bdi></b><Price value={p.price + plus} size="s" demo /></span><Button onClick={buy}>{t('add')}</Button></div></div>}
      <Modal open={zoom} onClose={() => setZoom(false)} title={p.name} className="lightbox"><img src={src} alt={alt} width={900} height={900} /></Modal>
    </div>
  );
}
