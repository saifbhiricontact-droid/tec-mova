import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Totals } from '../components/CartLines';
import { Icon } from '../components/Icon';
import { Photo } from '../components/ProductCard';
import { Button, ButtonLink, Empty, Field, Price, Tbc } from '../components/ui';
import { orderMessage, useWhatsApp } from '../components/WhatsApp';
import { config } from '../data/config';
import { governorates } from '../data/governorates';
import { formatPhone, useT, validPhone, type Key } from '../i18n';
import { useShop } from '../store/shop';

const blank = { name: '', phone: '', gov: '', city: '', street: '', note: '', pay: 'cod' };
type Form = typeof blank;
const RULES: [keyof Form, Key, (v: string) => boolean][] = [['name', 'errName', (v) => v.trim().length > 2], ['phone', 'errPhone', validPhone], ['gov', 'errGov', Boolean], ['city', 'errCity', (v) => v.trim().length > 1], ['street', 'errStreet', (v) => v.trim().length > 3]];

export default function Checkout() {
  const { t, lang } = useT(); const { items, clear } = useShop(); const ask = useWhatsApp();
  const [f, setF] = useState(blank); const [tried, setTried] = useState(false); const [done, setDone] = useState(false); const loaded = useRef(false);
  useEffect(() => { try { const s = sessionStorage.getItem('tm-checkout'); if (s) setF({ ...blank, ...JSON.parse(s) }); } catch { /* ignore */ } }, []);
  useEffect(() => { if (!loaded.current) { loaded.current = true; return; } try { sessionStorage.setItem('tm-checkout', JSON.stringify(f)); } catch { /* ignore */ } }, [f]);
  const err = (k: keyof Form) => { const r = RULES.find((x) => x[0] === k); return tried && r && !r[2](f[k]) ? t(r[1]) : undefined; };
  const bind = (k: keyof Form) => ({ id: 'co-' + k, value: f[k], 'aria-invalid': !!err(k), 'aria-describedby': err(k) || k === 'phone' ? `co-${k}-m` : undefined, onChange: (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: k === 'phone' ? formatPhone(e.target.value) : e.target.value })) });
  const submit = (e: FormEvent) => {
    e.preventDefault(); setTried(true);
    const bad = RULES.find(([k, , ok]) => !ok(f[k])); if (bad) { document.getElementById('co-' + bad[0])?.focus(); return; }
    // Connect the order API and payment provider here.
    setDone(true); clear(); setF(blank); window.scrollTo(0, 0);
  };
  if (done) return <div className="wrap page"><Empty title={t('doneTitle')} text={t('doneText')}><ButtonLink to={{ page: 'home' }}>{t('backHome')}</ButtonLink></Empty></div>;
  if (!items.length) return <div className="wrap page"><Empty title={t('emptyCart')} text={t('emptyCartT')}><ButtonLink to={{ page: 'shop' }}>{t('browse')}</ButtonLink></Empty></div>;
  return (
    <div className="wrap page"><h1>{t('checkoutTitle')}</h1>
      <form className="cart-cols checkout" onSubmit={submit} noValidate>
        <div>
          <section><h2>{t('contact')}</h2><div className="two">
            <Field id="co-name" label={t('fullName')} error={err('name')}><input autoComplete="name" {...bind('name')} /></Field>
            <Field id="co-phone" label={t('phone')} error={err('phone')} help={t('phoneHelp')}><span className="prefix" dir="ltr"><b>+216</b><input type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="20 123 456" {...bind('phone')} /></span></Field></div></section>
          <section><h2>{t('address')}</h2><div className="two">
            <Field id="co-gov" label={t('governorate')} error={err('gov')}><select autoComplete="address-level1" {...bind('gov')}><option value="">{t('choose')}</option>{governorates.map(([fr, ar]) => <option key={fr} value={fr}>{lang === 'ar' ? ar : fr}</option>)}</select></Field>
            <Field id="co-city" label={t('city')} error={err('city')}><input autoComplete="address-level2" {...bind('city')} /></Field></div>
            <Field id="co-street" label={t('street')} error={err('street')}><input autoComplete="street-address" {...bind('street')} /></Field>
            <Field id="co-note" label={t('note')}><textarea rows={2} {...bind('note')} /></Field></section>
          <section><h2>{t('payment')}</h2><div className="pays">{config.payments.map((m) => <label key={m.id}><input type="radio" name="pay" value={m.id} checked={f.pay === m.id} onChange={() => setF({ ...f, pay: m.id })} /><span><b>{t(m.id)}</b>{t((m.id + 'T') as Key)}</span>{!m.confirmed && <Tbc />}</label>)}</div></section>
        </div>
        <aside className="summary"><h2>{t('summary')}</h2>
          <ul className="mini">{items.map((i) => <li key={i.id}><span className="stage"><Photo p={i.product} small /><b className="count">{i.line.qty}</b></span><bdi>{i.product.name}</bdi><Price value={i.unit * i.line.qty} size="s" /></li>)}</ul>
          <Totals /><Button type="submit" size="l" wide>{t('place')}</Button><Button variant="outline" wide onClick={() => ask(orderMessage(items, t('waOrder'), lang))}><Icon n="chat" size={20} />{t('orWa')}</Button></aside>
      </form>
    </div>);
}
