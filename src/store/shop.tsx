import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { bySlug, type Product } from '../data/products';

export interface Line { slug: string; color: string; option?: string; qty: number }
export const lineId = (l: Line) => [l.slug, l.color, l.option].join('|');
export interface Item { id: string; line: Line; product: Product; unit: number; was?: number }

export type Quick = 'sale' | 'new' | null;
export interface Toast { id: number; text: string; undo?: () => void }

function useShopState() {
  const [cart, setCart] = useState<Line[]>([]);
  const [wish, setWish] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState('');
  /** Preset handed to the listing page by links such as "Offers" and "View all". */
  const [quick, setQuick] = useState<Quick>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const [chat, setChat] = useState<string | null>(null);
  const ready = useRef(false);

  // Saved in this browser only. Read after mount so server HTML and first render match.
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('tm-shop') || '{}');
      if (Array.isArray(s.cart)) setCart(s.cart.filter((l: Line) => bySlug(l?.slug) && l.qty > 0));
      if (Array.isArray(s.wish)) setWish(s.wish.filter((x: string) => bySlug(x)));
    } catch { /* private mode: start empty */ }
  }, []);
  useEffect(() => {
    if (!ready.current) { ready.current = true; return; }
    try { localStorage.setItem('tm-shop', JSON.stringify({ cart, wish })); } catch { /* ignore */ }
  }, [cart, wish]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 5000); return () => clearTimeout(t); }, [toast]);

  const add = useCallback((l: Line) => {
    setCart((c) => { const id = lineId(l); return c.some((x) => lineId(x) === id) ? c.map((x) => (lineId(x) === id ? { ...x, qty: Math.min(9, x.qty + l.qty) } : x)) : [...c, l]; });
    setDrawer(true);
  }, []);
  const setQty = useCallback((id: string, qty: number) => setCart((c) => c.map((x) => (lineId(x) === id ? { ...x, qty: Math.max(1, Math.min(9, qty)) } : x))), []);
  const remove = useCallback((id: string, text: string) => {
    setCart((c) => { setToast({ id: Date.now(), text, undo: () => { setCart(c); setToast(null); } }); return c.filter((x) => lineId(x) !== id); });
  }, []);
  const toggleWish = useCallback((s: string) => setWish((w) => (w.includes(s) ? w.filter((x) => x !== s) : [...w, s])), []);

  const items: Item[] = useMemo(() => cart.map((line) => {
    const product = bySlug(line.slug)!; const plus = product.options?.values.find((v) => v.label === line.option)?.add ?? 0;
    return { id: lineId(line), line, product, unit: product.price + plus, was: product.was && product.was + plus };
  }), [cart]);
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = items.reduce((n, i) => n + i.unit * i.line.qty, 0);
  const saved = items.reduce((n, i) => n + ((i.was ?? i.unit) - i.unit) * i.line.qty, 0);
  return { items, count, subtotal, saved, wish, add, setQty, remove, toggleWish, clear: () => setCart([]), drawer, setDrawer, query, setQuery, quick, setQuick, toast, setToast, chat, setChat };
}
const Ctx = createContext<ReturnType<typeof useShopState> | null>(null);
export const ShopProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useShopState()}>{children}</Ctx.Provider>;
export const useShop = () => useContext(Ctx)!;
