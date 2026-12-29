import { useEffect, useId, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { money, useT } from '../i18n';
import { discount, type Product } from '../data/products';
import { config } from '../data/config';
import { Link, type Route } from '../router';
import { Icon } from './Icon';

type Variant = 'primary' | 'dark' | 'outline' | 'quiet';
type BtnProps = { variant?: Variant; size?: 'm' | 'l'; wide?: boolean };
const cls = ({ variant = 'primary', size = 'm', wide }: BtnProps, extra = '') => `btn ${variant} ${size === 'l' ? 'lg' : ''} ${wide ? 'wide' : ''} ${extra}`;
export const Button = ({ variant, size, wide, className, ...r }: BtnProps & ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" {...r} className={cls({ variant, size, wide }, className)} />;
export const ButtonLink = ({ variant, size, wide, className, to, children, onClick }: BtnProps & { to: Route; className?: string; children: ReactNode; onClick?: () => void }) => <Link to={to} onClick={onClick} className={cls({ variant, size, wide }, className)}>{children}</Link>;

export const IconButton = ({ label, badge, children, className = '', ...r }: { label: string; badge?: number } & ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" aria-label={badge ? `${label} (${badge})` : label} className={'ibtn ' + className} {...r}>{children}{badge ? <b className="count" key={badge}>{badge}</b> : null}</button>
);

/** Price in dinars. `demo` prints the demonstration marker that must accompany sample prices. */
export function Price({ value, was, size = 'm', demo = false }: { value: number; was?: number; size?: 's' | 'm' | 'l'; demo?: boolean }) {
  const { lang, t } = useT();
  const M = ({ n }: { n: number }) => { const m = money(n, lang); return <bdi><span dir="ltr">{m.int}<small>{m.dec}</small></span> <small>{m.cur}</small></bdi>; };
  return (
    <span className={`price ${size}`}>
      <span className="now"><span className="sr">{t('nowPrice')} </span><M n={value} /></span>
      {was ? <s><span className="sr">{t('wasPrice')} </span><M n={was} /></s> : null}
      {demo && config.demo ? <em>{t('demoPrice')}</em> : null}
    </span>
  );
}
export const Badge = ({ kind, children }: { kind: 'sale' | 'new' | 'plain'; children: ReactNode }) => <span className={`badge ${kind}`}>{children}</span>;
export const Badges = ({ p }: { p: Product }) => { const { t } = useT(); return <span className="badges">{p.was ? <Badge kind="sale"><bdi dir="ltr">−{discount(p)}%</bdi></Badge> : null}{p.isNew ? <Badge kind="new">{t('isNew')}</Badge> : null}</span>; };
export const StockLabel = ({ stock }: { stock: Product['stock'] }) => { const { t } = useT(); return <span className={`stock ${stock}`}>{t(stock)}</span>; };
/** Marks information the business still has to supply. */
export const Tbc = ({ children }: { children?: ReactNode }) => { const { t } = useT(); return <span className="tbc">{children ?? t('tbc')}</span>; };

export function Stepper({ value, onChange, max = 9 }: { value: number; onChange: (n: number) => void; max?: number }) {
  const { t } = useT();
  return (
    <div className="stepper" role="group" aria-label={t('qty')}>
      <button type="button" aria-label={t('less')} disabled={value <= 1} onClick={() => onChange(value - 1)}><Icon n="minus" size={18} /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={t('more')} disabled={value >= max} onClick={() => onChange(value + 1)}><Icon n="plus" size={18} /></button>
    </div>
  );
}

/** Native dialog: focus is trapped and Escape works without extra code. */
export function Modal({ open, onClose, title, children, side, className = '' }: { open: boolean; onClose: () => void; title: string; children: ReactNode; side?: 'start' | 'end'; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null); const { t } = useT(); const id = useId();
  useEffect(() => { const d = ref.current!; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog ref={ref} aria-labelledby={id} className={`modal ${side ? 'side ' + side : ''} ${className}`} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {open && <div className="modal-in"><header><h2 id={id}>{title}</h2><IconButton label={t('close')} onClick={onClose}><Icon n="close" /></IconButton></header>{children}</div>}
    </dialog>
  );
}

export function Field({ id, label, error, help, children }: { id: string; label: string; error?: string; help?: string; children: ReactNode }) {
  return <div className={`field ${error ? 'bad' : ''}`}><label htmlFor={id}>{label}</label>{children}{error ? <p className="err" id={id + '-m'}>{error}</p> : help ? <p id={id + '-m'}>{help}</p> : null}</div>;
}
export const Empty = ({ title, text, children }: { title: string; text: string; children?: ReactNode }) => <div className="empty"><span className="empty-mark" aria-hidden="true"><i /><i /></span><h2>{title}</h2><p>{text}</p>{children}</div>;
export const SkeletonCard = () => <div className="card skeleton" aria-hidden="true"><div className="stage" /><i style={{ width: '45%' }} /><i style={{ width: '75%' }} /><i style={{ width: '35%' }} /></div>;
export const Crumbs = ({ items }: { items: { label: string; to?: Route }[] }) => <nav className="crumbs" aria-label="Breadcrumb"><ol>{items.map((c, i) => <li key={i}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}</ol></nav>;
