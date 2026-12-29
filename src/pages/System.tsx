import { useState } from 'react';
import { CartLine } from '../components/CartLines';
import { Icon, type IconName } from '../components/Icon';
import { ProductCard } from '../components/ProductCard';
import { Badge, Button, Crumbs, Empty, Field, IconButton, Modal, Price, SkeletonCard, StockLabel, Stepper, Tbc } from '../components/ui';
import { bySlug } from '../data/products';
import { formatPhone, validPhone } from '../i18n';
import { asset, Link } from '../router';
import { BookNav, Part } from './Brand';

const SPACE = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];
const BREAK: [string, string, string, string, string][] = [['Phone', '0 to 599 px', '2 or 4 columns', '16 px', '16 px'], ['Tablet', '600 to 899 px', '3 or 6 columns', '16 px', '24 px'], ['Desktop', '900 px and up', '12 columns', '24 px', '40 px'], ['Wide', '1360 px and up', '12 columns, 1280 px maximum', '24 px', 'Centred']];
const ICONS: IconName[] = ['search', 'heart', 'cart', 'user', 'menu', 'filter', 'chat', 'truck', 'lock', 'pick', 'back', 'shield', 'zoom', 'plus', 'minus', 'check', 'close', 'chev'];
const p = bySlug('halo')!;

export default function System() {
  const [q, setQ] = useState(1); const [modal, setModal] = useState(false); const [tel, setTel] = useState('20 12'); const [sale, setSale] = useState(true); const [pay, setPay] = useState('a');
  const [view, setView] = useState<'home' | 'shop' | 'product' | 'checkout'>('home');
  return (<div className="book">
    <BookNav here="system" items={[['layout', 'Layout'], ['buttons', 'Buttons'], ['forms', 'Forms'], ['cards', 'Cards'], ['nav', 'Navigation'], ['overlay', 'Overlays'], ['cart', 'Cart and checkout'], ['states', 'States'], ['screens', 'Screens']]} />
    <section className="cover plain"><div className="wrap"><h1>TEC MOVA design system</h1><p>The working parts of the store. Everything on this page is the live component, not a picture of it.</p></div></section>
    <Part id="layout" title="Spacing, grid and breakpoints" text="All spacing comes from a 4 px base. Glass has round corners, 14 px for controls and 24 px for panels; colour planes keep the slope.">
      <ul className="spaces">{SPACE.map((n) => <li key={n}><i style={{ width: n, height: n }} /><span>{n}</span></li>)}</ul>
      <div className="grid-demo" aria-label="12-column grid">{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
      <table className="stack"><thead><tr><th>Size</th><th>Width</th><th>Grid</th><th>Gap</th><th>Side margin</th></tr></thead><tbody>{BREAK.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} data-l={['Size', 'Width', 'Grid', 'Gap', 'Side margin'][i]}>{c}</td>)}</tr>)}</tbody></table>
    </Part>
    <Part id="buttons" title="Buttons and links" tone="cloud" text="One primary action per view. Labels say what happens: Add to cart, not Submit. Every target is at least 44 px tall.">
      <div className="states"><div><h3>Primary</h3><Button>Add to cart</Button></div><div><h3>Dark, on colour</h3><Button variant="dark">Shop Now</Button></div><div><h3>Outline</h3><Button variant="outline">Ask on WhatsApp</Button></div><div><h3>Quiet</h3><Button variant="quiet">View cart</Button></div><div><h3>Large</h3><Button size="l">Checkout</Button></div><div><h3>Disabled</h3><Button disabled>Out of stock</Button></div><div><h3>Hover</h3><Button className="is-hover">Add to cart</Button></div><div><h3>Keyboard focus</h3><Button className="is-focus">Add to cart</Button></div></div>
      <h3 className="sub">Icons</h3><p className="note">24 px grid, 1.8 px rounded line.</p><div className="icon-row">{ICONS.map((i) => <Icon key={i} n={i} size={28} />)}</div>
    </Part>
    <Part id="forms" title="Input fields" text="Labels stay visible. Errors say how to fix the problem. Phone numbers format as Tunisian numbers while you type.">
      <div className="three-col">
        <Field id="ds-name" label="Full name" help="As on your ID"><input id="ds-name" placeholder="Prénom Nom" /></Field>
        <Field id="ds-tel" label="Mobile number" error={validPhone(tel) ? undefined : 'Enter an 8-digit Tunisian number, like 20 123 456'} help="Looks good"><span className="prefix"><b>+216</b><input id="ds-tel" inputMode="numeric" value={tel} onChange={(e) => setTel(formatPhone(e.target.value))} /></span></Field>
        <Field id="ds-gov" label="Governorate"><select id="ds-gov"><option>Tunis</option><option>Sfax</option><option>Sousse</option></select></Field>
        <label className="check"><input id="ds-check" type="checkbox" checked={sale} onChange={(e) => setSale(e.target.checked)} />On offer</label>
        <Stepper value={q} onChange={setQ} />
        <input id="ds-range" aria-label="Maximum price" type="range" defaultValue={60} onInput={(e) => e.currentTarget.style.setProperty('--fill', e.currentTarget.value + '%')} style={{ '--fill': '60%' } as React.CSSProperties} />
      </div>
    </Part>
    <Part id="cards" title="Product cards and badges" tone="cloud" text="The card is the product, its price and one button. Point at a card: the sky plane slides in and the product lifts along the slope.">
      <div className="grid-products on-cloud">{['pulse-air', 'tempo', 'drum-go', 'lumen'].map((s) => <ProductCard key={s} p={bySlug(s)!} />)}</div>
      <div className="states"><div><h3>Discount</h3><Badge kind="sale">−20%</Badge></div><div><h3>New</h3><Badge kind="new">New</Badge></div><div><h3>Neutral</h3><Badge kind="plain">Sample</Badge></div><div><h3>Availability</h3><StockLabel stock="in" /><StockLabel stock="low" /><StockLabel stock="out" /></div><div><h3>Price with discount</h3><Price value={p.price} was={p.was} demo /></div><div><h3>Unconfirmed information</h3><Tbc>Delivery fee to be confirmed</Tbc></div></div>
    </Part>
    <Part id="nav" title="Navigation" text="Desktop shows categories under the search bar. Phones keep search visible and move categories into a side menu. Header and filters stay in reach while scrolling.">
      <div className="nav-demo"><Crumbs items={[{ label: 'Home', to: { page: 'home' } }, { label: 'Audio', to: { page: 'shop', id: 'audio' } }, { label: 'Halo' }]} /><div className="row"><IconButton label="Account"><Icon n="user" /></IconButton><IconButton label="Wishlist" badge={2}><Icon n="heart" /></IconButton><IconButton label="Cart" badge={3}><Icon n="cart" /></IconButton></div><Link to={{ page: 'shop' }} className="textlink">View all</Link></div>
    </Part>
    <Part id="overlay" title="Dialogs and messages" tone="cloud" text="Dialogs hold one task and close with Escape, the cross or a click outside. Messages confirm an action and offer Undo.">
      <div className="row"><Button variant="dark" onClick={() => setModal(true)}>Open a dialog</Button></div><div className="toast static">Removed from cart<button type="button">Undo</button></div>
      <Modal open={modal} onClose={() => setModal(false)} title="Remove Halo?"><p>You can add it again at any time.</p><div className="row"><Button variant="dark" onClick={() => setModal(false)}>Remove</Button><Button variant="outline" onClick={() => setModal(false)}>Keep it</Button></div></Modal>
    </Part>
    <Part id="cart" title="Cart and checkout" text="Guest checkout on one page: details, address, payment. No account, no surprise costs; anything unconfirmed is labelled before the order button.">
      <div className="split even"><ul className="lines"><CartLine i={{ id: 'demo', line: { slug: 'halo', color: 'sky', qty: 1 }, product: p, unit: p.price, was: p.was }} /></ul>
        <div className="pays">{[['a', 'Cash on delivery', 'Pay the courier in dinars.'], ['b', 'Bank card', 'On your bank’s secure page.']].map(([id, a, b]) => <label key={id}><input type="radio" name="ds-pay" checked={pay === id} onChange={() => setPay(id)} /><span><b>{a}</b>{b}</span><Tbc>To be confirmed</Tbc></label>)}</div></div>
    </Part>
    <Part id="states" title="Loading and empty states" tone="cloud" text="Placeholders match the final layout so nothing jumps. Empty screens explain what happened and offer the next step.">
      <div className="split even"><div className="grid-products two on-cloud"><SkeletonCard /><SkeletonCard /></div><Empty title="Nothing matches those filters" text="Raise the maximum price or clear the filters to see more."><Button>Clear filters</Button></Empty></div>
    </Part>
    <Part id="screens" title="Desktop, tablet and phone" text="Captured from the running store. French is the store's default language.">
      <div className="tabs" role="group" aria-label="Screen">{([['home', 'Home'], ['shop', 'Listing'], ['product', 'Product'], ['checkout', 'Checkout']] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={view === k} onClick={() => setView(k)}>{l}</button>)}</div>
      <div className="devices">{([['d', 'Desktop, 1440 px, French', 1440, 1000], ['t', 'Tablet, 820 px, French', 820, 1100], ['m', 'Phone, 390 px, French', 390, 844]] as const).map(([d, l, w, h]) => <figure key={d} className={'dev-' + d}><img src={asset(`images/screens/${view}-${d}.webp`)} alt={`${view} page, ${l}`} width={w} height={h} loading="lazy" /><figcaption>{l}</figcaption></figure>)}</div>
    </Part>
  </div>);
}
