import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App, descFor, titleFor } from './App';
import { config } from './data/config';
import { CATEGORIES, products } from './data/products';
import { dirOf, LANGS, tagOf, translate, type Lang } from './i18n';
import { href, parse, type Route } from './router';

export const langs = LANGS.map((l) => l.id);
export const routes: Route[] = [{ page: 'home' }, { page: 'shop' }, ...CATEGORIES.map((id) => ({ page: 'shop' as const, id })), ...products.map((p) => ({ page: 'product' as const, id: p.slug })), ...(['cart', 'checkout', 'wishlist', 'account', 'help', 'brand', 'system'] as const).map((page) => ({ page }))];
const PRIVATE = ['cart', 'checkout', 'wishlist', 'account'];
export const indexable = (r: Route) => !PRIVATE.includes(r.page);
export const demo = config.demo;
export { href };
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Page HTML plus head tags. Prices enter structured data only once config.demo is false. */
export function render(url: string, site: string) {
  const { route, lang: l } = parse(url); const lang = (l ?? config.defaultLang) as Lang; const title = titleFor(route, lang), desc = descFor(route, lang); const p = products.find((x) => route.page === 'product' && x.slug === route.id);
  const ld: object[] = [{ '@context': 'https://schema.org', '@type': 'ElectronicsStore', name: 'TEC MOVA', areaServed: { '@type': 'Country', name: 'Tunisia' }, currenciesAccepted: 'TND', ...(site && { url: site }), ...(config.address && { address: config.address }), ...(config.whatsapp && { telephone: '+' + config.whatsapp }) }];
  if (p) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [translate(lang, 'home'), translate(lang, p.category), p.name].map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })) });
  if (p && !config.demo) ld.push({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: desc, offers: { '@type': 'Offer', price: p.price.toFixed(3), priceCurrency: 'TND', availability: `https://schema.org/${p.stock === 'out' ? 'OutOfStock' : 'InStock'}` } });
  const head = [`<meta name="description" content="${esc(desc)}">`, config.demo || !indexable(route) ? '<meta name="robots" content="noindex">' : '',
    ...(site ? [`<link rel="canonical" href="${site}${href(route, lang)}">`, ...langs.map((x) => `<link rel="alternate" hreflang="${x === 'en' ? 'en' : x + '-TN'}" href="${site}${href(route, x)}">`), `<link rel="alternate" hreflang="x-default" href="${site}${href(route, config.defaultLang)}">`] : []),
    `<meta property="og:title" content="${esc(title)}">`, `<meta property="og:description" content="${esc(desc)}">`, `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`].filter(Boolean).join('\n    ');
  return { html: renderToString(<StrictMode><App initial={route} lang={lang} /></StrictMode>), head, title: esc(title), lang: tagOf(lang), dir: dirOf(lang) };
}
