import { useState, type ReactNode } from 'react';
import { LETTERS, MOVA_X, STRIDE, SYMBOL_W, WORD_W } from '../brand/geometry';
import { Logo, type Tone } from '../components/Logo';
import { asset, Link } from '../router';

export function BookNav({ here, items }: { here: 'brand' | 'system'; items: [string, string][] }) {
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <header className="book-nav"><div className="wrap">
      <Link to={{ page: 'home' }} aria-label="TEC MOVA store"><Logo /></Link>
      <nav className="scroll" aria-label="Sections">{items.map(([id, l]) => <button key={id} type="button" onClick={() => jump(id)}>{l}</button>)}</nav>
      <div className="book-links"><Link to={{ page: 'brand' }} aria-current={here === 'brand' ? 'page' : undefined}>Brand</Link><Link to={{ page: 'system' }} aria-current={here === 'system' ? 'page' : undefined}>System</Link><Link to={{ page: 'home' }}>Store</Link></div>
    </div></header>);
}
export const Part = ({ id, title, text, children, tone = '' }: { id: string; title: string; text?: ReactNode; children: ReactNode; tone?: string }) => (
  <section id={id} className={'part ' + tone}><div className="wrap"><div className="part-head"><h2>{title}</h2>{text && <p>{text}</p>}</div>{children}</div></section>);

const COLORS: [string, string, string, string, string, string][] = [
  ['Sky Blue', '#43B9EC', '67 185 236', '72 22 0 7', 'Lead colour. Fields, primary buttons, the rear stride of the M.', 'sky'],
  ['Electric Violet', '#8B68F5', '139 104 245', '43 58 0 4', 'Accent for campaigns and moments of innovation. Never more than a fifth of a layout.', 'violet'],
  ['Deep Navy', '#202D50', '32 45 80', '60 44 0 69', 'All text, outlines and trust signals. The footer is its one large field.', 'navy'],
  ['Cloud White', '#F4F8FC', '244 248 252', '3 2 0 1', 'The stage behind every product.', 'cloud'],
  ['Pure White', '#FFFFFF', '255 255 255', '0 0 0 0', 'Page ground and reversed text.', 'white'],
];
const PAIRS: [string, string, string, string][] = [['Navy on white', '#202D50', '#FFFFFF', 'All text'], ['Navy on cloud', '#202D50', '#F4F8FC', 'All text'], ['Navy on sky', '#202D50', '#43B9EC', 'All text and buttons'], ['White on navy', '#FFFFFF', '#202D50', 'All text'], ['White on violet', '#FFFFFF', '#8B68F5', 'Headlines and bold 19 px and up'], ['White on deep violet', '#FFFFFF', '#6541DB', 'Small text, badges'], ['White on sky', '#FFFFFF', '#43B9EC', 'Never for text']];
const lum = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const TYPE: [string, string, string, string, string][] = [
  ['H1', 'Manrope 800', '38 to 68 px / 1.04 / −2.5%', 'Technology That Moves With You.', 't-h1'], ['H2', 'Manrope 800', '28 to 44 px / 1.1 / −2.5%', 'Shop by category', 't-h2'], ['H3', 'Manrope 700', '20 px / 1.25 / −1%', 'Reliable customer support', 't-h3'],
  ['Product title', 'Manrope 700', '20 px / 1.25', 'Vela 6 Pro', 't-h3'], ['Price', 'Manrope 800, tabular', '20 px, millimes at 65%', 'price', 't-price'], ['Body', 'Manrope 400', '16 px / 1.55, up to 70 characters', 'Discover the latest smartphones, accessories and smart gadgets.', 't-body'],
  ['Button', 'Manrope 700', '15 or 17 px / 1.2', 'Add to cart', 't-btn'], ['Navigation', 'Manrope 600', '15 px', 'Smartphones    Audio    Chargers', 't-nav'], ['Label', 'Manrope 700', '15 px, sentence case', 'Mobile number', 't-label'], ['Small', 'Manrope 400', '14 px, never below 13', 'Delivery fee to be confirmed', 't-small'],
];
const VERSIONS: [Tone, string, string][] = [['color', '#fff', 'Colour, on white or cloud'], ['reversed', '#202D50', 'Reversed, on navy'], ['on-sky', '#43B9EC', 'On sky blue'], ['mono-navy', '#F4F8FC', 'One colour, navy'], ['mono-white', '#8B68F5', 'One colour, white'], ['mono-black', '#fff', 'One colour, black']];

function Construct() {
  const [on, setOn] = useState(false);
  return (
    <div className="construct">
      <svg viewBox="-10 -14 200 128" className={on ? 'on' : ''} role="img" aria-label="One leaning shape, moved once, forms the letter M">
        <g className="guides"><path d="M-10 0H190M-10 100H190" /><path d="M-7 114 57 -14M43 114 107 -14" /></g>
        <path d={STRIDE} fill="#43B9EC" /><path d={STRIDE} fill="#202D50" className="mover" />
      </svg>
      <button type="button" className="btn dark" onClick={() => { setOn(true); requestAnimationFrame(() => requestAnimationFrame(() => setOn(false))); }}>Replay the move</button>
    </div>);
}
const Misuse = ({ label, children }: { label: string; children: ReactNode }) => <figure className="misuse"><div>{children}</div><figcaption>{label}</figcaption></figure>;

export default function Brand() {
  const [copied, setCopied] = useState('');
  const copy = (h: string) => { navigator.clipboard?.writeText(h).then(() => { setCopied(h); setTimeout(() => setCopied(''), 1600); }).catch(() => {}); };
  return (<div className="book">
    <BookNav here="brand" items={[['concept', 'Concept'], ['logo', 'Logo'], ['colour', 'Colour'], ['type', 'Typography'], ['motion', 'Motion'], ['glass', 'Glass'], ['photo', 'Photography'], ['use', 'Applications'], ['voice', 'Voice']]} />
    <section className="cover"><svg viewBox={`0 0 ${SYMBOL_W} 100`} aria-hidden="true"><path d={STRIDE} fill="#fff" /><path d={STRIDE} fill="#202D50" transform="translate(50)" /></svg><div className="wrap"><h1>TEC MOVA brand guidelines</h1><p>Technology in Motion. How the brand looks, moves and speaks.</p></div></section>

    <Part id="concept" title="One shape, moved once" text="TEC MOVA helps people in Tunisia discover technology that makes everyday life easier. The identity says that with a single idea: take one leaning form, move it forward, and it becomes the M.">
      <div className="split"><Construct /><ul className="ideas">
        <li><h3>Movement</h3><p>Both strides lean the same way, on a slope of 1 across for 2 up. That slope is used everywhere: planes, badges, motion.</p></li>
        <li><h3>Connectivity</h3><p>The two forms overlap. Neither makes an M alone.</p></li>
        <li><h3>Progress</h3><p>Sky blue is where you were, navy is where you are now.</p></li>
        <li><h3>A family of letters</h3><p>Turn the stride over for the V, keep it upright for the A. MOVA is built almost entirely from one part.</p></li>
      </ul></div>
    </Part>

    <Part id="logo" title="Logo" tone="cloud" text="Three formats cover every use. Pick by the space you have, not by taste.">
      <div className="formats">
        <figure><div><Logo /></div><figcaption><b>Horizontal</b>Header, footer, shopfront, invoices. At least 96 px or 25 mm wide.</figcaption></figure>
        <figure><div><Logo kind="compact" /></div><figcaption><b>Compact</b>Packaging, stickers, square layouts. At least 56 px or 15 mm wide.</figcaption></figure>
        <figure><div><Logo kind="symbol" /></div><figcaption><b>Symbol</b>App icon, favicon, social avatar. At least 16 px or 5 mm wide.</figcaption></figure>
      </div>
      <h3 className="sub">Versions</h3>
      <div className="versions">{VERSIONS.map(([tone, bg, l]) => <figure key={tone}><div style={{ background: bg }}><Logo tone={tone} /><Logo kind="symbol" tone={tone} /></div><figcaption>{l}</figcaption></figure>)}</div>
      <p className="note">One-colour versions open a thin gap between the strides so the M stays legible without a second colour.</p>
      <div className="split even">
        <div><h3 className="sub">Clear space</h3><div className="clear"><Logo /><i /><i /><i /><i /></div><p className="note">Keep half the letter height free on every side. No text, edge or image enters it.</p></div>
        <div><h3 className="sub">Smallest sizes</h3><div className="mins"><span><Logo className="m1" />96 px</span><span><Logo kind="compact" className="m2" />56 px</span><span><Logo kind="symbol" className="m3" />16 px</span></div><p className="note">Below 96 px wide, change to the symbol.</p></div>
      </div>
      <h3 className="sub">Do not</h3>
      <div className="misuses">
        <Misuse label="Stretch or squash it"><Logo className="x1" /></Misuse>
        <Misuse label="Change the colours"><span style={{ filter: 'hue-rotate(150deg) saturate(1.6)' }}><Logo /></span></Misuse>
        <Misuse label="Rotate it"><span style={{ transform: 'rotate(-14deg)' }}><Logo /></span></Misuse>
        <Misuse label="Add shadows or effects"><span style={{ filter: 'drop-shadow(5px 6px 3px #0008)' }}><Logo /></span></Misuse>
        <Misuse label="Use the colour logo on violet"><span className="fill" style={{ background: '#8B68F5' }}><Logo /></span></Misuse>
        <Misuse label="Place it on a busy photo"><span className="fill" style={{ background: `url(${asset('images/lifestyle-sm.webp')}) 60% 20%/cover` }}><Logo /></span></Misuse>
      </div>
      <h3 className="sub">Files</h3><p className="note">19 vector files, in the project folder <code>public/brand</code>: horizontal, compact and symbol, each in the six versions above, plus the app icon.</p>
    </Part>

    <Part id="colour" title="Colour" text="Sky blue leads, white gives it air, navy makes it trustworthy. Violet is the surprise, so it stays rare.">
      <div className="swatch-row">{COLORS.map(([n, hex, rgb, cmyk, use, c]) => <div key={hex} className={'chip ' + c}><h3>{n}</h3><button type="button" onClick={() => copy(hex)} aria-label={`Copy ${hex}`}>{copied === hex ? 'Copied' : hex}</button><p>RGB {rgb}<br />CMYK {cmyk}</p><p>{use}</p></div>)}</div>
      <p className="note">CMYK values are calculated. Check them with a printed proof before a packaging run.</p>
      <h3 className="sub">How much of each</h3>
      <div className="ratio" role="img" aria-label="White and cloud 55%, sky blue 25%, navy 12%, violet 8%"><span style={{ flex: 55 }}>White and cloud 55%</span><span style={{ flex: 25, background: '#43B9EC' }}>Sky 25%</span><span style={{ flex: 12, background: '#202D50', color: '#fff' }}>Navy 12%</span><span style={{ flex: 8, background: '#8B68F5' }}>8%</span></div>
      <h3 className="sub">Contrast</h3>
      <ul className="pairs">{PAIRS.map(([n, f, b, u]) => { const r = ratio(f, b); return <li key={n}><span style={{ background: b, color: f }}>Aa</span><b>{n}</b><span>{r.toFixed(1)}:1</span><em>{u}</em></li>; })}</ul>
      <p className="note">Deep violet #6541DB is a darker companion added so small text on violet passes the 4.5:1 accessibility minimum.</p>
    </Part>

    <Part id="type" title="Typography" tone="cloud" text="One family for everything: Manrope. Open source and free for commercial use.">
      <div className="faces"><div><p className="big">Aa Éé 123</p><h3>Manrope</h3><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz àâçéèêëîïôùûü 0123456789</p></div><div><p className="big">159,000 DT</p><h3>Prices</h3><p>Weight 800, millimes at 65%. The old price is struck through beside the new one, never above it.</p></div></div>
      <ul className="scale">{TYPE.map(([n, f, s, sample, c]) => <li key={n}><div><b>{n}</b><span>{f}</span><span>{s}</span></div><p className={c}>{sample === 'price' ? <>1 899<small>,000 DT</small></> : sample}</p></li>)}</ul>
    </Part>

    <Part id="motion" title="The slope and motion" text="Everything that leans, leans 1 across for 2 up. Everything that moves, travels along that same line.">
      <div className="slopes"><figure><div className="slope-a" /><figcaption><b>Plane</b>One flat colour cut by the slope.</figcaption></figure><figure><div className="slope-b"><img src={asset('images/watch-sm.webp')} alt="" width={420} height={420} /></div><figcaption><b>Float</b>Products lift 8 px across and 16 px up, over 420 ms.</figcaption></figure><figure><div className="slope-c"><span className="badge sale">−20%</span><span className="badge new">New</span></div><figcaption><b>Badge</b>The same cut on the trailing edge.</figcaption></figure></div>
      <ul className="rules"><li><b>160 ms</b>Buttons, links and fields</li><li><b>340 ms</b>Drawers and dialogs</li><li><b>420 ms</b>Products and planes</li><li><b>1 s, once</b>Each picture, the first time it is seen</li></ul>
      <p className="note">Visitors who ask their device for less motion get none.</p>
    </Part>

    <Part id="glass" title="Glass and light" text="The store is lit by three slow fields of brand colour. Panels are frosted glass laid over them, so the colour always comes from behind.">
      <div className="glass-demo"><div className="aurora" aria-hidden="true"><i /><i /><i /></div>
        <figure><div className="pane p1" /><figcaption><b>Panel</b>White at 55%, a bright 1 px edge. Product cards, filters, order summary.</figcaption></figure>
        <figure><div className="pane p2" /><figcaption><b>Lens</b>White at 30%, blurred 18 px. The large M, floating labels, the header.</figcaption></figure>
        <figure><div className="pane p3" /><figcaption><b>Night glass</b>Navy at 45%. The countdown, and nothing else that holds long text.</figcaption></figure></div>
      <p className="note">Prices and paragraphs always sit on a panel of at least 55% white, so they stay readable. Devices that cannot blur, or ask for less transparency, get solid panels.</p>
    </Part>

    <Part id="photo" title="Photography" tone="cloud" text="The product does the talking. Light from the upper left, a clean cut-out, room to breathe.">
      <div className="photos"><figure className="wide"><img src={asset('images/lifestyle.webp')} alt="Two friends walking in a whitewashed street" width={1800} height={1350} loading="lazy" /><figcaption><b>People</b>In motion, in real Tunisian light, using the product rather than showing it.</figcaption></figure><figure><div className="stage"><img src={asset('images/headphones.webp')} alt="Sky blue headphones" width={900} height={900} loading="lazy" /></div><figcaption><b>Product</b>Three-quarter view on cloud white.</figcaption></figure><figure><div className="stage v2"><img src={asset('images/phone-pro.webp')} alt="Sky blue phone" width={900} height={900} loading="lazy" /></div><figcaption><b>Campaign</b>Tilted along the slope, on brand colour.</figcaption></figure></div>
      <p className="note">These are generated demonstration images of products that do not exist. Replace them with photographs of real stock before launch.</p>
    </Part>

    <Part id="use" title="Applications" text="The logo keeps its size and calm; the slope and colour carry the energy.">
      <div className="apps">
        <figure className="pack"><svg viewBox="0 0 1152 864" role="img" aria-label="Shopping bag and boxes carrying the TEC MOVA logo"><image href={asset('images/packaging.webp')} width="1152" height="864" /><svg x="250" y="478" width="118" height="95" viewBox="0 0 124 100"><path d={STRIDE} fill="#43B9EC" /><path d={STRIDE} fill="#202D50" transform="translate(50)" /></svg><g style={{ mixBlendMode: 'multiply' }}><svg x="491" y="452" width="235" height="44" viewBox={`0 -2 ${WORD_W} 104`}><LogoPaths ink="#202D50" rear="#202D50" /></svg></g><svg x="736" y="624" width="185" height="34" viewBox={`0 -2 ${WORD_W} 104`}><LogoPaths ink="#fff" rear="#43B9EC" /></svg></svg><figcaption>Bag, product box and shipping box. Concept for proofing.</figcaption></figure>
        <figure className="social"><div className="post"><img src={asset('images/buds-white.webp')} alt="" width={900} height={900} loading="lazy" /><p>Pulse Air.<br />Lighter than your keys.</p><Logo tone="on-sky" /></div><figcaption>Social post, 4:5</figcaption></figure>
        <figure className="icons"><div><img src={asset('brand/app-icon.svg')} alt="TEC MOVA app icon" width={112} height={112} /><span className="avatar"><Logo kind="symbol" tone="reversed" /></span><span className="sticker"><Logo kind="compact" tone="mono-white" /></span></div><figcaption>App icon, avatar and seal</figcaption></figure>
      </div>
    </Part>

    <Part id="voice" title="Voice" tone="cloud" text="We talk like a friend who knows the products: short, specific, never showing off.">
      <ul className="voice"><li><b>Say what it does</b><p>Two more phone charges in a slab that fits a jacket pocket.</p><s>Revolutionary next-generation power solution.</s></li><li><b>Be exact, or say it is not confirmed</b><p>Delivery fee to be confirmed.</p><s>Super-fast delivery, best prices guaranteed!</s></li><li><b>Lead with the benefit</b><p lang="fr">Vivez plus vite. Vivez connecté.</p><s lang="fr">Technologie qui se déplace avec vous.</s></li><li><b>Sell with a product and a price</b><p lang="fr">Le grand son, à petit prix. Pulse Air à 159 DT au lieu de 199 DT.</p><s lang="fr">Offres exceptionnelles sur tous nos produits !</s></li></ul>
    </Part>
    <footer className="book-foot"><div className="wrap"><Logo tone="reversed" /><p>Move with Technology.</p><Link to={{ page: 'system' }} className="btn primary">Open the design system</Link></div></footer>
  </div>);
}
/** Bare letter shapes, for placing the wordmark inside a larger drawing. */
const LogoPaths = ({ ink, rear }: { ink: string; rear: string }) => <g>{LETTERS.map((l, i) => l.accent ? <path key={i} fill={rear} d={STRIDE} transform={`translate(${MOVA_X})`} /> : <path key={i} fill={ink} fillRule="evenodd" d={l.d} />)}</g>;
