import { ButtonLink, Empty, Tbc } from '../components/ui';
import { config } from '../data/config';
import { governorates } from '../data/governorates';
import { useT, type Key } from '../i18n';

export function NotFound() { const { t } = useT(); return <div className="wrap page"><Empty title={t('nfTitle')} text={t('nfText')}><ButtonLink to={{ page: 'shop' }}>{t('allProducts')}</ButtonLink></Empty></div>; }
export function AccountPage() { const { t } = useT(); return <div className="wrap page"><Empty title={t('accountT')} text={t('accountTx')}><ButtonLink to={{ page: 'shop' }}>{t('keep')}</ButtonLink></Empty></div>; }
export function HelpPage() {
  const { t, lang } = useT();
  return (
    <div className="wrap page help"><h1>{t('helpPage')}</h1><p className="lede">{t('helpIntro')}</p>
      <section><h2>{t('delivery')}</h2><div><p>{t('delivTxt')}. {config.deliveryTime ? config.deliveryTime[lang] : <Tbc>{t('feeTbc')}</Tbc>}</p><ul className="govs">{governorates.map(([f, a]) => <li key={f}>{lang === 'ar' ? a : f}</li>)}</ul></div></section>
      <section><h2>{t('payment')}</h2><dl>{config.payments.map((m) => <div key={m.id}><dt>{t(m.id)}</dt><dd>{t((m.id + 'T') as Key)} {!m.confirmed && <Tbc />}</dd></div>)}</dl></section>
      <section><h2>{t('returns')}</h2><p>{config.returnsPolicy ? config.returnsPolicy[lang] : <Tbc />}</p></section>
    </div>);
}
