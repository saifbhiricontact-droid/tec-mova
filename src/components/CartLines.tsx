import { useT } from '../i18n';
import { Link } from '../router';
import { useShop, type Item } from '../store/shop';
import { Photo } from './ProductCard';
import { Price, Stepper } from './ui';

export function CartLine({ i, compact }: { i: Item; compact?: boolean }) {
  const { t, p } = useT(); const { setQty, remove, setDrawer } = useShop();
  const color = i.product.colors.find((c) => c.id === i.line.color)!;
  return (
    <li className={`line ${compact ? 'compact' : ''}`}>
      <Link to={{ page: 'product', id: i.product.slug }} className="stage" aria-hidden="true" tabIndex={-1} onClick={() => setDrawer(false)}><Photo p={i.product} small /></Link>
      <div className="line-info"><Link to={{ page: 'product', id: i.product.slug }} onClick={() => setDrawer(false)}><bdi>{i.product.name}</bdi></Link><p>{p(color.name)}{i.line.option && <>, <bdi dir="ltr">{i.line.option}</bdi></>}</p></div>
      <Price value={i.unit * i.line.qty} was={i.was && i.was * i.line.qty} size="s" />
      <div className="line-act"><Stepper value={i.line.qty} onChange={(n) => setQty(i.id, n)} /><button type="button" className="textlink" onClick={() => remove(i.id, t('removed'))}>{t('remove')}</button></div>
    </li>
  );
}
export function Totals() {
  const { t } = useT(); const { subtotal, saved } = useShop();
  return (
    <dl className="totals">
      <div><dt>{t('subtotal')}</dt><dd><Price value={subtotal + saved} size="s" /></dd></div>
      {saved > 0 && <div className="save"><dt>{t('youSave')}</dt><dd><Price value={saved} size="s" /></dd></div>}
      <div><dt>{t('delivery')}</dt><dd><span className="tbc">{t('tbc')}</span></dd></div>
      <div className="sum"><dt>{t('total')}</dt><dd><Price value={subtotal} demo /></dd></div>
    </dl>
  );
}
