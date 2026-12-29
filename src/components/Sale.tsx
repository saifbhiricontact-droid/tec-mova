import { useEffect, useState, type CSSProperties } from 'react';
import { config } from '../data/config';
import { discount, products, saleEnd } from '../data/products';
import { moneyText, useT, wholeText, type Key, type Lang } from '../i18n';
import { calm } from '../motion';
import { Link } from '../router';
import { useShop } from '../store/shop';
import { Photo } from './ProductCard';
import { Button, ButtonLink, Price, StockLabel } from './ui';

const HOLD = 5200;
const items = products.filter((p) => p.was && p.stock !== 'out').sort((a, b) => discount(b) - discount(a));

/** Milliseconds left, or null before the browser takes over (so server and client HTML match). */
export function useLeft() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!saleEnd) return; let id = 0;
    const tick = () => { const ms = Math.max(0, saleEnd - Date.now()); setLeft(ms); if (ms) id = window.setTimeout(tick, (ms % 1000) || 1000); };
    tick(); return () => clearTimeout(id);
  }, []);
  return left;
}
const split = (ms: number) => { const s = Math.ceil(ms / 1000); return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]; };
const two = (n: number) => String(n).padStart(2, '0');
const endText = (lang: Lang) => new Intl.DateTimeFormat({ en: 'en-GB', fr: 'fr-FR', ar: 'ar-TN' }[lang], { day: 'numeric', month: 'long', timeZone: 'Africa/Tunis' }).format(saleEnd);

/** Digits step up as they change. Screen readers get the end date instead of a ticking clock. */
export function Countdown({ left }: { left: number | null }) {
  const { t } = useT(); const parts = left === null ? null : split(left);
  return (
    <div className="count-down" aria-hidden="true">{(['cd_days', 'cd_hours', 'cd_minutes', 'cd_seconds'] as Key[]).map((k, i) => (
      <div key={k}><span className="digits" dir="ltr">{(parts ? two(parts[i]) : '--').split('').map((d, j) => <i key={j}><b key={d}>{d}</b></i>)}</span><small>{t(k)}</small></div>))}
    </div>);
}

/** One line in the announcement bar, on every page. */
export function SaleBar() {
  const { t } = useT(); const left = useLeft(); const { setQuery, setQuick } = useShop();
  if (!saleEnd || left === 0) return <p className="lg-only">{t('annDelivery')}</p>;
  const [d, h, m, s] = left === null ? [0, 0, 0, 0] : split(left);
  return <p className="sale-bar"><Link to={{ page: 'shop' }} onClick={() => { setQuery(''); setQuick('sale'); }}>{t('saleEnds')} <bdi aria-hidden="true">{left === null ? '--' : `${d}${t('dayShort')} ${two(h)}:${two(m)}:${two(s)}`}</bdi></Link></p>;
}

/** Runs from the old price down to the new one each time the product changes. */
function FallingPrice({ from, to }: { from: number; to: number }) {
  const [n, setN] = useState(to);
  useEffect(() => {
    if (calm()) { setN(to); return; }
    let raf = 0; const t0 = performance.now();
    const step = (now: number) => { const k = Math.min(1, Math.max(0, (now - t0 - 250) / 900)); setN(Math.round(from + (to - from) * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(step); };
    setN(from); raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [from, to]);
  const { lang } = useT();
  return <><span className="sr">{moneyText(to, lang)}, {moneyText(from, lang)}</span><div aria-hidden="true"><Price value={n} was={from} size="l" demo /></div></>;
}

export function Sale() {
  const { t, p: tr, lang } = useT(); const { add, setQuery, setQuick } = useShop(); const left = useLeft();
  const [at, setAt] = useState(0); const [play, setPlay] = useState(true); const [hold, setHold] = useState(false);
  const running = play && !hold;
  useEffect(() => { if (calm()) setPlay(false); }, []);
  useEffect(() => { document.documentElement.classList.toggle('still', !play); return () => document.documentElement.classList.remove('still'); }, [play]);
  if (!saleEnd || !items.length) return null;
  const p = items[at];
  return (
    <section className="deal" aria-labelledby="sale-title">
      <div className="sale-plane" aria-hidden="true" />
      <div className="wrap">
        <div className="sale-copy">
          <h2 id="sale-title">{t('saleTitle')}</h2>
          <p>{left === 0 ? t('saleOver') : t('saleText', { n: discount(items[0]), c: items.length, d: endText(lang) })}</p>
          {left !== 0 && <Countdown left={left} />}
          <ButtonLink to={{ page: 'shop' }} variant="dark" size="l" onClick={() => { setQuery(''); setQuick('sale'); }}>{t('saleCta')}</ButtonLink>
          {config.demo && <small>{t('saleDemo')}</small>}
        </div>
        <div className="sale-show" onPointerEnter={(e) => e.pointerType === 'mouse' && setHold(true)} onPointerLeave={() => setHold(false)} onFocus={(e) => e.target.matches(':focus-visible') && setHold(true)} onBlur={() => setHold(false)}>
          <div className="sale-item" key={p.slug}>
            <Link to={{ page: 'product', id: p.slug }} className="sale-photo" tabIndex={-1} aria-hidden="true"><b className="off"><bdi>−{discount(p)}%</bdi></b><Photo p={p} /></Link>
            <div className="sale-info"><p className="type">{tr(p.type)}</p><h3><Link to={{ page: 'product', id: p.slug }}><bdi>{p.name}</bdi></Link></h3><FallingPrice from={p.was!} to={p.price} /><p className="save">{t('save', { n: wholeText(p.was! - p.price, lang) })}</p><StockLabel stock={p.stock} />
              <Button aria-label={`${t('add')}: ${p.name}`} onClick={() => add({ slug: p.slug, color: p.colors[0].id, option: p.options?.values[0].label, qty: 1 })}>{t('add')}</Button></div>
          </div>
          <div className="sale-nav">
            <button type="button" className="sale-pause" aria-label={t(play ? 'pauseMotion' : 'playMotion')} onClick={() => setPlay(!play)}><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">{play ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}</svg></button>
            <ul aria-label={t('saleItems')}>{items.map((x, i) => <li key={x.slug}><button type="button" aria-label={x.name} aria-current={i === at || undefined} onClick={() => { setAt(i); setPlay(false); }}><Photo p={x} small />
              {i === at && play && <i style={{ '--hold': `${HOLD}ms`, animationPlayState: running ? 'running' : 'paused' } as CSSProperties} onAnimationEnd={() => setAt((at + 1) % items.length)} />}</button></li>)}</ul>
          </div>
        </div>
      </div>
    </section>);
}
