import { useEffect, type RefObject } from 'react';

export const calm = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

const SEEN = '.deal, .tile, .rail-lead, .card, .promo, .lead, .arrivals li, .why li, .reviews li';
/**
 * Plays each picture's entrance once, when it is first seen. Hidden start states only exist
 * under html.motion, so without scripts or with reduced motion everything is simply visible.
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!root.current || calm() || !('IntersectionObserver' in window)) return;
    const html = document.documentElement; html.classList.add('motion');
    const all = [...root.current.querySelectorAll<HTMLElement>(SEEN)];
    const io = new IntersectionObserver((es) => {
      // Neighbours that arrive together follow each other by 70 ms.
      es.filter((e) => e.isIntersecting).forEach((e, i) => { const el = e.target as HTMLElement; el.style.setProperty('--wait', `${Math.min(i, 5) * 70}ms`); el.dataset.in = ''; io.unobserve(el); });
      // A fast scroll can jump over items: whatever sits above the newest one is shown too.
      const last = Math.max(-1, ...es.filter((e) => e.isIntersecting).map((e) => all.indexOf(e.target as HTMLElement)));
      all.slice(0, Math.max(0, last)).forEach((el) => { if (!('in' in el.dataset) && el.getBoundingClientRect().bottom < 0) { el.dataset.in = ''; io.unobserve(el); } });
    }, { threshold: .12 });
    all.forEach((el) => io.observe(el));
    return () => { io.disconnect(); html.classList.remove('motion'); };
  }, [root]);
}

/** Glass catches light where the mouse is. */
export function useGlow() {
  useEffect(() => {
    if (!matchMedia('(hover: hover)').matches || calm()) return;
    const on = (e: PointerEvent) => { const el = (e.target as Element).closest?.<HTMLElement>('.card, .tile, .rail-lead'); if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty('--mx', `${e.clientX - r.left}px`); el.style.setProperty('--my', `${e.clientY - r.top}px`); };
    document.addEventListener('pointermove', on, { passive: true }); return () => document.removeEventListener('pointermove', on);
  }, []);
}

/** Layers of the hero move at different speeds, along the 1:2 slope, with scroll and pointer. */
export function useParallax(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const hero = root.current?.querySelector<HTMLElement>('.hero'); if (!hero || calm()) return;
    let raf = 0, scroll = 0, point = 0;
    const paint = () => { raf = 0; hero.style.setProperty('--scroll', scroll.toFixed(3)); hero.style.setProperty('--point', point.toFixed(3)); };
    const ask = () => { raf ||= requestAnimationFrame(paint); };
    const onScroll = () => { const s = Math.min(1, scrollY / hero.offsetHeight); if (s !== scroll) { scroll = s; ask(); } };
    const onMove = (e: PointerEvent) => { if (e.pointerType === 'mouse') { point = e.clientX / innerWidth - .5; ask(); } };
    addEventListener('scroll', onScroll, { passive: true }); hero.addEventListener('pointermove', onMove);
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); hero.removeEventListener('pointermove', onMove); };
  }, [root]);
}
