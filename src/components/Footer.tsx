import { useState, type FormEvent } from 'react';
import { config } from '../data/config';
import { CATEGORIES } from '../data/products';
import { useT } from '../i18n';
import { Link } from '../router';
import { useShop } from '../store/shop';
import { Logo } from './Logo';
import { Button, Field, Tbc } from './ui';

export function Newsletter() {
  const { t } = useT(); const [v, setV] = useState(''); const [s, setS] = useState<'idle' | 'bad' | 'ok'>('idle');
  const submit = (e: FormEvent) => { e.preventDefault(); const ok = /^\S+@\S+\.\S{2,}$/.test(v); setS(ok ? 'ok' : 'bad'); if (ok) setV(''); };
  return (
    <section className="news"><span className="news-plane" aria-hidden="true" /><div className="wrap">
      <div><h2>{t('newsTitle')}</h2><p>{t('newsText')}</p></div>
      <form onSubmit={submit} noValidate>
        <Field id="news-email" label={t('email')} error={s === 'bad' ? t('emailErr') : undefined}><input id="news-email" type="email" autoComplete="email" dir="ltr" placeholder="nom@exemple.tn" aria-invalid={s === 'bad'} value={v} onChange={(e) => { setV(e.target.value); setS('idle'); }} /></Field>
        <Button type="submit" variant="dark">{t('subscribe')}</Button>
        <p role="status" className="ok">{s === 'ok' && t('newsOk')}</p>
      </form>
    </div></section>
  );
}
export function Footer() {
  const { t } = useT(); const { setQuery, setQuick } = useShop(); const reset = () => { setQuery(''); setQuick(null); };
  return (
    <footer className="site-foot"><div className="wrap">
      <div className="foot-brand"><Logo tone="reversed" /><p>{t('tagline')}</p></div>
      <nav aria-label={t('shop')}><h2>{t('shop')}</h2>{CATEGORIES.map((c) => <Link key={c} to={{ page: 'shop', id: c }} onClick={reset}>{t(c)}</Link>)}</nav>
      <nav aria-label={t('help')}><h2>{t('help')}</h2><Link to={{ page: 'help' }}>{t('helpPage')}</Link><Link to={{ page: 'cart' }}>{t('cart')}</Link><Link to={{ page: 'wishlist' }}>{t('wishlist')}</Link></nav>
      <nav aria-label={t('brand')}><h2>{t('brand')}</h2><Link to={{ page: 'brand' }}>{t('brandBook')}</Link><Link to={{ page: 'system' }}>{t('designSystem')}</Link></nav>
      <div><h2>{t('contactUs')}</h2><p>WhatsApp <bdi dir="ltr">{config.whatsapp ? '+' + config.whatsapp : '+216 XX XXX XXX'}</bdi></p><p>{t('hours')}: {config.openingHours || <Tbc />}</p><p>{t('storeAddress')}: {config.address || <Tbc />}</p></div>
      <p className="legal">{t('footDemo')}</p>
    </div></footer>
  );
}
