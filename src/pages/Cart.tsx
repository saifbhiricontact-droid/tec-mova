import { CartLine, Totals } from '../components/CartLines';
import { Icon } from '../components/Icon';
import { ProductGrid } from '../components/ProductCard';
import { Button, ButtonLink, Empty } from '../components/ui';
import { orderMessage, useWhatsApp } from '../components/WhatsApp';
import { bestSellers, bySlug } from '../data/products';
import { useT } from '../i18n';
import { useShop } from '../store/shop';

export function CartPage() {
  const { t, lang } = useT(); const { items } = useShop(); const ask = useWhatsApp();
  return (
    <div className="wrap page"><h1>{t('yourCart')}</h1>
      {items.length ? <div className="cart-cols"><ul className="lines">{items.map((i) => <CartLine key={i.id} i={i} />)}</ul>
        <aside className="summary"><h2>{t('summary')}</h2><Totals /><ButtonLink to={{ page: 'checkout' }} size="l" wide>{t('checkout')}</ButtonLink><Button variant="outline" wide onClick={() => ask(orderMessage(items, t('waOrder'), lang))}><Icon n="chat" size={20} />{t('orWa')}</Button><ButtonLink to={{ page: 'shop' }} variant="quiet" wide>{t('keep')}</ButtonLink></aside></div>
        : <><Empty title={t('emptyCart')} text={t('emptyCartT')} /><ProductGrid list={bestSellers.slice(0, 4)} /></>}
    </div>);
}
export function WishlistPage() {
  const { t } = useT(); const { wish } = useShop(); const list = wish.map((w) => bySlug(w)!);
  return <div className="wrap page"><h1>{t('wishlist')}</h1>{list.length ? <ProductGrid list={list} /> : <><Empty title={t('emptyWish')} text={t('emptyWishT')} /><ProductGrid list={bestSellers.slice(0, 4)} /></>}</div>;
}
