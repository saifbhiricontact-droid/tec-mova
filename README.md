# TEC MOVA

Brand identity and online store in French (default) and English. React 19, TypeScript, Vite, plain CSS.

## Run it

- `npm install`, then `npm run dev`
- `npm run build` writes a static site to `dist/`: one real HTML page per route and language. Set `SITE_URL=https://your-domain` first to add canonical links, language links and, once live, a sitemap.
- `npm run build:preview` writes a single-page preview to `dist-preview/`

## Before launch

1. `src/data/config.ts`: WhatsApp number, email, address, opening hours, delivery fee and time, returns policy, payment methods. Anything left empty shows "to be confirmed" in the store.
2. `src/data/products.ts`: replace the 18 sample products, prices, stock and specifications.
   Discounted products carry a `was` price. The sale countdown and its end date are `sale.endsAt` in `config.ts`; when it passes, those products return to their `was` price. Rebuild the site that day so search engines see the new prices.
3. `public/images/`: replace the generated demonstration images with photographs of your stock (`name.webp` at 900 px and `name-sm.webp` at 420 px).
4. Replace the sample reviews in `src/i18n/strings.ts` with real ones, or remove the section.
5. Proofread the French and English texts in `src/i18n/strings.ts` and `products.ts`. The third entry of each line is an unused Derja translation; it is never shown. The first language is `defaultLang` in `config.ts`.
6. Set `demo: false` in `config.ts`. This removes the demonstration labels and the search-engine block, and adds prices to structured data.

## Not connected yet

Order submission, card payment, customer accounts, newsletter sign-up and stock need a server. Cart, wishlist and language are stored in the visitor's browser.

## Where things are

- `scripts/logo.py`: draws the logo and writes the 19 files in `public/brand/`
- `src/styles/tokens.css`: colours, spacing, type
- `src/styles/glass.css`: glass panels, light fields, hero scene
- `src/components/`, `src/pages/`: store; `Brand.tsx` and `System.tsx` are the two guideline pages
