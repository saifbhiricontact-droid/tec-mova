import type { Product } from '../data/products';
import { useT } from '../i18n';
import { asset, Link } from '../router';
import { useShop } from '../store/shop';
import { Icon } from './Icon';
import { Badges, Button, Price, StockLabel } from './ui';

export const Photo = ({ p, small, alt, eager }: { p: Product; small?: boolean; alt?: string; eager?: boolean }) => (
  <img src={asset(`images/${p.image}${small ? '-sm' : ''}.webp`)} srcSet={small ? undefined : `${asset(`images/${p.image}-sm.webp`)} 420w, ${asset(`images/${p.image}.webp`)} 900w`} sizes={small ? undefined : '(max-width: 600px) 45vw, 300px'} alt={alt ?? ''} width={900} height={900} loading={eager ? 'eager' : 'lazy'} decoding="async" />
);
export function WishButton({ p }: { p: Product }) {
  const { wish, toggleWish } = useShop(); const { t } = useT(); const on = wish.includes(p.slug);
  return <button type="button" className={`wish ${on ? 'on' : ''}`} aria-pressed={on} aria-label={`${on ? t('wishRemove') : t('wishAdd')}: ${p.name}`} onClick={() => toggleWish(p.slug)}><Icon n="heart" size={22} fill={on} /></button>;
}
export function ProductCard({ p }: { p: Product }) {
  const { t, p: tr } = useT(); const { add } = useShop(); const out = p.stock === 'out';
  return (
    <article className={`card ${out ? 'is-out' : ''}`}>
      <div className="stage"><Photo p={p} /><Badges p={p} /></div>
      <WishButton p={p} />
      <p className="type">{tr(p.type)}</p>
      <h3><Link to={{ page: 'product', id: p.slug }}><bdi>{p.name}</bdi></Link></h3>
      <Price value={p.price} was={p.was} demo />
      <StockLabel stock={p.stock} />
      <Button variant="outline" wide disabled={out} aria-label={`${t('add')}: ${p.name}`} onClick={() => add({ slug: p.slug, color: p.colors[0].id, option: p.options?.values[0].label, qty: 1 })}>{out ? t('soldOut') : t('add')}</Button>
    </article>
  );
}
export const ProductGrid = ({ list, className = '' }: { list: Product[]; className?: string }) => <div className={'grid-products ' + className}>{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>;
