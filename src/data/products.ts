import type { Tri } from '../i18n/strings';
import { config } from './config';

/** DEMONSTRATION CATALOGUE. Names, prices, stock and specifications are samples. */
export type Category = 'smartphones' | 'audio' | 'chargers' | 'accessories' | 'gadgets';
export const CATEGORIES: Category[] = ['smartphones', 'audio', 'chargers', 'accessories', 'gadgets'];
export type Stock = 'in' | 'low' | 'out';
export interface Color { id: string; hex: string; name: Tri }
export interface Option { label: string; add: number }
export interface Product {
  slug: string; name: string; type: Tri; blurb: Tri; category: Category; image: string;
  price: number; was?: number; stock: Stock; isNew?: boolean; best?: number;
  /** The first colour is the one in the photograph. */
  colors: Color[]; options?: { kind: 'storage' | 'length'; values: Option[] };
  specs: [SpecKey, string][];
}
export type SpecKey = 'display' | 'battery' | 'charging' | 'camera' | 'connectivity' | 'playtime' | 'power' | 'ports' | 'length' | 'weight' | 'compat' | 'material' | 'resolution';

const c = (id: string, hex: string, en: string, fr: string, ar: string): Color => ({ id, hex, name: [en, fr, ar] });
const sky = c('sky', '#7DB9DD', 'Sky', 'Bleu ciel', 'أزرق سماوي');
const violet = c('violet', '#8E78C9', 'Violet', 'Violet', 'موف');
const navy = c('navy', '#26355C', 'Navy', 'Bleu nuit', 'بلو نوي');
const white = c('white', '#F3F3F1', 'White', 'Blanc', 'أبيض');
const silver = c('silver', '#C9CDD2', 'Silver', 'Argent', 'فضّي');

const catalogue: Product[] = [
  { slug: 'vela-6-pro', name: 'Vela 6 Pro', category: 'smartphones', image: 'phone-pro', price: 1899, was: 2199, stock: 'in', best: 1,
    type: ['5G smartphone', 'Smartphone 5G', 'تليفون 5G'],
    blurb: ['A bright, slim flagship with a two-lens camera and room for everything you shoot.', 'Fin, lumineux, sans compromis : deux objectifs et toute la place pour vos plus beaux moments.', 'تليفون رقيق وشاشتو تضوي، بزوز كاميرات وبلاصة لتصاورك الكل.'],
    colors: [sky, violet, navy], options: { kind: 'storage', values: [{ label: '256 GB', add: 0 }, { label: '512 GB', add: 300 }] },
    specs: [['display', '6.6″ OLED, 120 Hz'], ['camera', '50 MP + 12 MP'], ['battery', '5000 mAh'], ['charging', 'USB-C, 65 W'], ['connectivity', '5G, Wi-Fi 6, Bluetooth, NFC']] },
  { slug: 'vela-6s', name: 'Vela 6S', category: 'smartphones', image: 'phone-violet', price: 1349, stock: 'in', isNew: true, best: 6,
    type: ['5G smartphone', 'Smartphone 5G', 'تليفون 5G'],
    blurb: ['Three lenses in a single clean bar, and a satin back that hides fingerprints.', 'Trois objectifs, une ligne pure et un dos satiné qui reste net, même après une longue journée.', 'ثلاثة كاميرات في سطر واحد، وظهر ساتان ما يشدّش البصمات.'],
    colors: [violet, navy, white], options: { kind: 'storage', values: [{ label: '128 GB', add: 0 }, { label: '256 GB', add: 180 }] },
    specs: [['display', '6.4″ OLED, 120 Hz'], ['camera', '50 MP + 8 MP + 8 MP'], ['battery', '4800 mAh'], ['charging', 'USB-C, 45 W'], ['connectivity', '5G, Wi-Fi 6, Bluetooth, NFC']] },
  { slug: 'vela-lite', name: 'Vela Lite', category: 'smartphones', image: 'phone-lite', price: 799, was: 899, stock: 'low',
    type: ['4G smartphone', 'Smartphone 4G', 'تليفون 4G'],
    blurb: ['The essentials done well: a big screen, a long day of battery and a pearl finish.', 'Tout l’essentiel, rien à regretter : grand écran, longue autonomie et finition nacrée.', 'اللي تستحقّو الكل: شاشة كبيرة، باتري تكمّل النهار، ولون لؤلؤي.'],
    colors: [white, navy], options: { kind: 'storage', values: [{ label: '128 GB', add: 0 }, { label: '256 GB', add: 120 }] },
    specs: [['display', '6.5″ LCD, 90 Hz'], ['camera', '50 MP'], ['battery', '5000 mAh'], ['charging', 'USB-C, 18 W'], ['connectivity', '4G, Wi-Fi 5, Bluetooth']] },
  { slug: 'pulse-air', name: 'Pulse Air', category: 'audio', image: 'buds-white', price: 159, was: 199, stock: 'in', best: 2,
    type: ['Wireless earbuds', 'Écouteurs sans fil', 'كيتمان بلوتوث'],
    blurb: ['Light stem earbuds that pair as soon as the case opens.', 'Ouvrez le boîtier, la musique est déjà là. Si légers que vous les oublierez.', 'كيتمان خفيف يتكونكتا وحدو أوّل ما تحل العلبة.'],
    colors: [white, navy], specs: [['playtime', '6 h + 24 h'], ['connectivity', 'Bluetooth 5.3'], ['charging', 'USB-C'], ['weight', '4.2 g × 2']] },
  { slug: 'pulse-pro', name: 'Pulse Pro', category: 'audio', image: 'buds-navy', price: 249, stock: 'in', isNew: true,
    type: ['Noise-cancelling earbuds', 'Écouteurs à réduction de bruit', 'كيتمان عازل للحس'],
    blurb: ['Quiet when you need it, aware when you don’t. Three ear tip sizes included.', 'Coupez le bruit, gardez l’émotion. Et restez à l’écoute quand il le faut.', 'يسكّت الدنيا وقت تحب، ويخلّيك تسمع وقت يلزم. معاه ثلاثة مقاسات.'],
    colors: [navy, white], specs: [['playtime', '7 h + 28 h'], ['connectivity', 'Bluetooth 5.3'], ['charging', 'USB-C'], ['weight', '5.1 g × 2']] },
  { slug: 'halo', name: 'Halo', category: 'audio', image: 'headphones', price: 329, was: 389, stock: 'in', best: 3,
    type: ['Over-ear headphones', 'Casque sans fil', 'كاسك بلوتوث'],
    blurb: ['Deep cushions, folding aluminium arms and enough battery for the week.', 'Installez-vous dans votre bulle : coussinets épais, format pliable, autonomie pour la semaine.', 'مخاد غارقة، يتطوى، وباتري تكفيك الجمعة.'],
    colors: [sky, white, navy], specs: [['playtime', '40 h'], ['connectivity', 'Bluetooth 5.3, 3.5 mm'], ['charging', 'USB-C'], ['weight', '265 g']] },
  { slug: 'drum-mini', name: 'Drum Mini', category: 'audio', image: 'speaker-mini', price: 89, stock: 'in', isNew: true, best: 7,
    type: ['Pocket speaker', 'Mini enceinte', 'بافل صغير'],
    blurb: ['Clips to a bag, fills a room. Woven fabric all the way round.', 'Petite sur le sac, immense dans la pièce.', 'علّقو في الساك، يعبّي البيت بالصوت.'],
    colors: [violet, sky, navy], specs: [['playtime', '10 h'], ['power', '8 W'], ['connectivity', 'Bluetooth 5.3'], ['weight', '240 g']] },
  { slug: 'drum-go', name: 'Drum Go', category: 'audio', image: 'speaker-go', price: 219, was: 259, stock: 'low',
    type: ['Portable speaker', 'Enceinte portable', 'بافل محمول'],
    blurb: ['Two passive radiators and a shape that rolls straight into a backpack.', 'La fête tient dans votre sac à dos. Il ne manque que la playlist.', 'صوت قوي في شكل يدخل ديراكت في الساك.'],
    colors: [navy, sky], specs: [['playtime', '16 h'], ['power', '24 W'], ['connectivity', 'Bluetooth 5.3'], ['weight', '640 g']] },
  { slug: 'volt-65', name: 'Volt 65', category: 'chargers', image: 'charger', price: 99, stock: 'in', best: 4,
    type: ['Fast wall charger', 'Chargeur rapide', 'شارجور سريع'],
    blurb: ['Phone, laptop and earbuds from one small block.', 'Un seul petit bloc pour le téléphone, l’ordinateur et les écouteurs. Voyagez léger.', 'يشارجي التليفون والبيسي والكيتمان من بلوك صغير واحد.'],
    colors: [white], specs: [['power', '65 W'], ['ports', '2 × USB-C, 1 × USB-A'], ['weight', '118 g']] },
  { slug: 'braid', name: 'Braid', category: 'chargers', image: 'cable', price: 29, stock: 'in', best: 8,
    type: ['USB-C cable', 'Câble USB-C', 'كابل USB-C'],
    blurb: ['Woven nylon that coils without kinking.', 'Un nylon tressé qui suit votre rythme, du sac au bureau.', 'نايلون منسوج يتلوى وما يتكسّرش.'],
    colors: [sky, white, navy], options: { kind: 'length', values: [{ label: '1 m', add: 0 }, { label: '2 m', add: 10 }] },
    specs: [['power', '60 W'], ['ports', 'USB-C – USB-C'], ['material', 'Nylon, aluminium']] },
  { slug: 'volt-stand', name: 'Volt Stand', category: 'chargers', image: 'stand', price: 179, stock: 'in', isNew: true,
    type: ['3-in-1 wireless charger', 'Chargeur sans fil 3 en 1', 'شارجور بلا خيط 3 في 1'],
    blurb: ['One place on the desk for your phone, watch and earbuds.', 'Posez, c’est chargé : téléphone, montre et écouteurs à la même place.', 'بلاصة وحدة على البيرو للتليفون والمونترا والكيتمان.'],
    colors: [silver], specs: [['power', '15 W + 5 W + 5 W'], ['ports', 'USB-C'], ['material', 'Aluminium'], ['weight', '410 g']] },
  { slug: 'reserve-10k', name: 'Reserve 10K', category: 'chargers', image: 'powerbank', price: 109, was: 129, stock: 'in', best: 5,
    type: ['Slim power bank', 'Batterie externe fine', 'باور بانك رقيق'],
    blurb: ['Two more phone charges in a slab that fits a jacket pocket.', 'Deux recharges d’avance, dans votre poche. La journée peut durer.', 'يشارجيلك تليفونك مرّتين أخرين ويدخل في الجيب.'],
    colors: [navy, silver], specs: [['battery', '10 000 mAh'], ['power', '22.5 W'], ['ports', 'USB-C, USB-A'], ['weight', '205 g']] },
  { slug: 'soft-shell', name: 'Soft Shell', category: 'accessories', image: 'cases', price: 35, stock: 'in',
    type: ['Silicone case', 'Coque en silicone', 'كوك سيليكون'],
    blurb: ['Soft-touch silicone with a raised edge around the camera.', 'Doux en main, solide autour de l’appareil photo. Et des couleurs qui vous ressemblent.', 'سيليكون رطب وحاشيتو عالية على الكاميرا.'],
    colors: [sky, violet, navy], specs: [['compat', 'Vela 6 Pro, Vela 6S'], ['material', 'Silicone, microfibre']] },
  { slug: 'grip', name: 'Grip', category: 'accessories', image: 'mount', price: 49, stock: 'in',
    type: ['Magnetic car mount', 'Support voiture magnétique', 'سيبور كرهبة مغناطيسي'],
    blurb: ['Snaps on, turns freely, stays put on rough roads.', 'Un geste, c’est fixé. Même quand la route secoue.', 'يشد من أول مرّة، يدور كيما تحب، وما يطيحش حتى في الكيّاس المحفّر.'],
    colors: [navy], specs: [['compat', 'Magnetic cases'], ['material', 'Aluminium, ABS'], ['weight', '62 g']] },
  { slug: 'tag-duo', name: 'Tag Duo', category: 'accessories', image: 'tags', price: 79, stock: 'in', isNew: true,
    type: ['Item trackers, set of 2', 'Traqueurs d’objets, lot de 2', 'تراكور للحوايج، زوز'],
    blurb: ['Ring your keys from your phone, or your phone from your keys.', 'Clés introuvables ? Faites-les sonner. Téléphone perdu ? Elles vous rendent la pareille.', 'صوني على مفاتحك من التليفون، ولّا العكس.'],
    colors: [white, sky], specs: [['connectivity', 'Bluetooth LE'], ['battery', 'CR2032'], ['weight', '8 g × 2']] },
  { slug: 'tempo', name: 'Tempo', category: 'gadgets', image: 'watch', price: 449, stock: 'in', isNew: true, best: 9,
    type: ['Smartwatch', 'Montre connectée', 'مونترا ذكية'],
    blurb: ['A proper round watch that also tracks runs, sleep and messages.', 'L’élégance d’une vraie montre, l’énergie d’un coach : courses, sommeil et messages au poignet.', 'مونترا مدوّرة بالحق، تتبّع الجري والرقاد والميساجات.'],
    colors: [sky, navy, violet], specs: [['display', '1.4″ AMOLED'], ['battery', '7 d'], ['connectivity', 'Bluetooth 5.2, GPS'], ['weight', '46 g']] },
  { slug: 'tempo-fit', name: 'Tempo Fit', category: 'gadgets', image: 'band', price: 129, stock: 'in',
    type: ['Fitness band', 'Bracelet d’activité', 'براسلي سبور'],
    blurb: ['Steps, sleep and heart rate on a band you forget you’re wearing.', 'Vos pas, vos nuits, votre cœur : suivis en continu, sur un bracelet qui se fait oublier.', 'الخطوات والرقاد ودقّات القلب، وتنسى اللي إنت لابسو.'],
    colors: [violet, navy], specs: [['display', '1.6″ AMOLED'], ['battery', '12 d'], ['connectivity', 'Bluetooth 5.2'], ['weight', '24 g']] },
  { slug: 'lumen', name: 'Lumen', category: 'gadgets', image: 'projector', price: 699, stock: 'out', isNew: true,
    type: ['Mini projector', 'Mini projecteur', 'بروجكتور صغير'],
    blurb: ['Turns a white wall into a screen up to two and a half metres wide.', 'Un mur blanc, et c’est soirée cinéma : jusqu’à deux mètres et demi d’image.', 'يردّ الحيط الأبيض شاشة عرضها حتى لزوز ميترو ونص.'],
    colors: [white], specs: [['resolution', '1080p'], ['connectivity', 'Wi-Fi, Bluetooth, HDMI'], ['power', '65 W'], ['weight', '1.1 kg']] },
];

/** When the sale closes, in milliseconds; 0 = no countdown. */
export const saleEnd = Date.parse(config.sale.endsAt) || 0;
/** Once the sale is over its products really do go back to their earlier price. */
const over = saleEnd > 0 && Date.now() >= saleEnd;
export const products = catalogue.map((p): Product => (over && p.was ? { ...p, price: p.was, was: undefined } : p));
export const bySlug = (s?: string) => products.find((p) => p.slug === s);
export const discount = (p: Product) => (p.was ? Math.round((1 - p.price / p.was) * 100) : 0);
export const bestSellers = products.filter((p) => p.best).sort((a, b) => a.best! - b.best!);
export const newArrivals = products.filter((p) => p.isNew);
export const related = (p: Product) =>
  [...products.filter((x) => x.category === p.category && x !== p), ...bestSellers.filter((x) => x.category !== p.category)].slice(0, 4);
