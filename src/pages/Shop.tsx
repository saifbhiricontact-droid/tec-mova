import { useEffect, useMemo, useState } from 'react';
import { matches } from '../components/Header';
import { Icon } from '../components/Icon';
import { ProductGrid } from '../components/ProductCard';
import { Button, Crumbs, Empty, IconButton, Modal } from '../components/ui';
import { CATEGORIES, products } from '../data/products';
import { countText, money, useT } from '../i18n';
import { isCategory, Link, useRoute } from '../router';
import { useShop } from '../store/shop';

const MAX = 2200;
type Sort = 'sBest' | 'sNew' | 'sLow' | 'sHigh';
export default function Shop() {
  const { t, lang } = useT(); const { route, go } = useRoute(); const { query, setQuery, quick, setQuick } = useShop();
  const cat = isCategory(route.id) ? route.id : undefined;
  const [max, setMax] = useState(MAX); const [stock, setStock] = useState(false); const [sort, setSort] = useState<Sort>('sBest'); const [sheet, setSheet] = useState(false);
  useEffect(() => { setMax(MAX); setStock(false); }, [cat, query, quick]);
  const list = useMemo(() => {
    let l = query ? matches(query) : products;
    l = l.filter((p) => (!cat || p.category === cat) && p.price <= max && (!stock || p.stock !== 'out') && (quick !== 'sale' || p.was) && (quick !== 'new' || p.isNew));
    const by: Record<Sort, (a: typeof l[0], b: typeof l[0]) => number> = { sBest: (a, b) => (a.best ?? 99) - (b.best ?? 99), sNew: (a, b) => +!!b.isNew - +!!a.isNew, sLow: (a, b) => a.price - b.price, sHigh: (a, b) => b.price - a.price };
    return [...l].sort(by[sort]);
  }, [cat, max, stock, quick, sort, query]);
  const active = (max < MAX ? 1 : 0) + (stock ? 1 : 0) + (quick ? 1 : 0);
  const clear = () => { setMax(MAX); setStock(false); setQuick(null); setQuery(''); if (cat) go({ page: 'shop' }); };
  const title = query ? t('resultsFor', { q: query }) : cat ? t(cat) : quick === 'sale' ? t('offers') : quick === 'new' ? t('newArrivals') : t('allProducts');
  const m = money(max, lang);
  const panel = (id: string) => (
    <div className="filters">
      <fieldset><legend>{t('category')}</legend><Link to={{ page: 'shop' }} aria-current={!cat ? 'true' : undefined}>{t('allProducts')}</Link>{CATEGORIES.map((c) => <Link key={c} to={{ page: 'shop', id: c }} aria-current={cat === c ? 'true' : undefined}>{t(c)}<span>{products.filter((p) => p.category === c).length}</span></Link>)}</fieldset>
      <fieldset><legend><label htmlFor={id + 'max'}>{t('priceMax')}</label></legend><input id={id + 'max'} type="range" min={50} max={MAX} step={50} value={max} onChange={(e) => setMax(+e.target.value)} style={{ '--fill': `${((max - 50) / (MAX - 50)) * 100}%` } as React.CSSProperties} /><output><bdi dir="ltr">{m.int}</bdi> {m.cur}</output></fieldset>
      <fieldset><legend>{t('availability')}</legend>
        <label className="check"><input id={id + 'stock'} type="checkbox" checked={stock} onChange={(e) => setStock(e.target.checked)} />{t('inOnly')}</label>
        <label className="check"><input id={id + 'sale'} type="checkbox" checked={quick === 'sale'} onChange={(e) => setQuick(e.target.checked ? 'sale' : null)} />{t('saleOnly')}</label>
        <label className="check"><input id={id + 'new'} type="checkbox" checked={quick === 'new'} onChange={(e) => setQuick(e.target.checked ? 'new' : null)} />{t('newOnly')}</label>
      </fieldset>
      {(active > 0 || cat || query) && <Button variant="outline" wide onClick={clear}>{t('clear')}</Button>}
    </div>);
  return (
    <div className="wrap page">
      <Crumbs items={[{ label: t('home'), to: { page: 'home' } }, ...(cat ? [{ label: t('allProducts'), to: { page: 'shop' as const } }] : []), { label: title }]} />
      <div className="shop-head"><h1>{title}</h1><p role="status">{countText(t, list.length)}</p>
        <div className="shop-tools"><IconButton label={t('filters')} badge={active} className="filter-btn" onClick={() => setSheet(true)}><Icon n="filter" /><span>{t('filters')}</span></IconButton>
          <label className="select"><span>{t('sort')}</span><select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>{(['sBest', 'sNew', 'sLow', 'sHigh'] as Sort[]).map((s) => <option key={s} value={s}>{t(s)}</option>)}</select></label></div>
      </div>
      <div className="shop-body"><aside aria-label={t('filters')}>{panel('d-')}</aside>
        {list.length ? <ProductGrid list={list} className="three" /> : <Empty title={t('noneTitle')} text={t('noneText')}><Button onClick={clear}>{t('clear')}</Button></Empty>}</div>
      <Modal open={sheet} onClose={() => setSheet(false)} title={t('filters')} side="end">{panel('m-')}<Button wide size="l" onClick={() => setSheet(false)}>{t('show')} ({list.length})</Button></Modal>
    </div>
  );
}
