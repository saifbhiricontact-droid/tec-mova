// Writes one real HTML page per route and language, so search engines read content without running scripts.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
const { render, routes, langs, href, indexable, demo } = await import('../.ssr/entry-server.js');
const site = (process.env.SITE_URL ?? '').replace(/\/$/, '');
const tpl = await readFile('dist/index.html', 'utf8');
const page = (url) => { const r = render(url, site); return tpl.replace(/<html[^>]*>/, `<html lang="${r.lang}" dir="${r.dir}">`).replace(/<title>.*?<\/title>/, () => `<title>${r.title}</title>`).replace(/\s*<meta name="claude:search"[^>]*>/, '').replace('<!--head-->', () => r.head).replace('<!--app-->', () => r.html); };
let n = 0;
for (const lang of langs) for (const r of routes) { const url = href(r, lang); await mkdir(join('dist', url), { recursive: true }); await writeFile(join('dist', url, 'index.html'), page(url)); n++; }
await writeFile('dist/404.html', page('/fr/missing/'));
await writeFile('dist/index.html', page('/'));
if (site && !demo) await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${langs.flatMap((l) => routes.filter(indexable).map((r) => `<url><loc>${site}${href(r, l)}</loc></url>`)).join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', demo ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`);
await rm('.ssr', { recursive: true, force: true });
console.log(`${n} pages written${site ? '' : ' (set SITE_URL for canonical and language links)'}`);
