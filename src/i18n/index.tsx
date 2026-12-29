import { createContext, useContext } from 'react';
import { strings, type Key, type Tri } from './strings';
export type { Tri, Key };
export type Lang = 'en' | 'fr' | 'ar';
export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'fr', label: 'FR', name: 'Français' }, { id: 'en', label: 'EN', name: 'English' },
];
const IDX: Record<Lang, 0 | 1 | 2> = { en: 0, fr: 1, ar: 2 };
export const dirOf = (l: Lang) => (l === 'ar' ? 'rtl' : 'ltr');
/** Language tag for the page: Derja is written as Tunisian Arabic. */
export const tagOf = (l: Lang) => (l === 'ar' ? 'ar-TN' : l);
export const pick = (l: Lang, v: Tri) => v[IDX[l]];
export const translate = (l: Lang, k: Key, vars?: Record<string, string | number>) =>
  strings[k][IDX[l]].replace(/\{(\w+)\}/g, (_, n) => String(vars?.[n] ?? ''));

/** Whole dinars, for savings: 40 DT. */
export const wholeText = (n: number, l: Lang) => { const m = money(n, l); return `${m.int}\u00A0${m.cur}`; };

export const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} });
export function useT() {
  const { lang, setLang } = useContext(LangCtx);
  return { lang, setLang, t: (k: Key, v?: Record<string, string | number>) => translate(lang, k, v), p: (v: Tri) => pick(lang, v) };
}

/** Counts follow Tunisian usage: 1, 2, 3 to 10, and 11 upwards all differ. */
export const countText = (t: (k: Key, v?: Record<string, string | number>) => string, n: number) => (n === 1 ? t('count1') : n === 2 ? t('count2') : n > 10 ? t('countMany', { n }) : t('count', { n }));

/** 1299 -> { int: "1 299", dec: ",000", cur: "DT" }. Dinars have three decimals (millimes). */
export function money(n: number, lang: Lang) {
  const [i, d] = n.toFixed(3).split('.');
  const int = i.replace(/\B(?=(\d{3})+$)/g, lang === 'en' ? ',' : '\u202F');
  return { int, dec: (lang === 'en' ? '.' : ',') + d, cur: lang === 'ar' ? 'د.ت' : lang === 'en' ? 'TND' : 'DT' };
}
export const moneyText = (n: number, lang: Lang) => { const m = money(n, lang); return `${m.int}${m.dec} ${m.cur}`; };

/** Tunisian mobile and landline numbers: 8 digits, shown as 20 123 456. */
export const phoneDigits = (s: string) => { const d = s.replace(/\D/g, ''); return (/^(00)?216/.test(d) && d.length > 8 ? d.replace(/^(00)?216/, '') : d).slice(0, 8); };
export const formatPhone = (s: string) => { const d = phoneDigits(s); return [d.slice(0, 2), d.slice(2, 5), d.slice(5)].filter(Boolean).join(' '); };
export const validPhone = (s: string) => /^[2-57-9]\d{7}$/.test(phoneDigits(s));
