const P = {
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 20 20',
  heart: 'M12 20 4.6 12.6a4.7 4.7 0 0 1 6.6-6.6l.8.8.8-.8a4.7 4.7 0 0 1 6.6 6.6Z',
  cart: 'M3 4h2.5l2.2 11h10l2.3-8H6.3M9 19.5h.01M16.5 19.5h.01',
  user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20c.8-3.3 3.8-5 7.5-5s6.700 1.700 7.500 5',
  menu: 'M4 7h16M4 12h16M4 17h16', close: 'm6 6 12 12M18 6 6 18', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', check: 'm5 12.500 4.500 4.500L19 7.500',
  chev: 'm9 5 7 7-7 7', down: 'm6 9 6 6 6-6', filter: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4', zoom: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',
  truck: 'M3 6h11v10H3ZM14 10h4l3 3v3h-7M7 19.500a1.750 1.750 0 1 0 0-3.500 1.750 1.750 0 0 0 0 3.500ZM17.500 19.500a1.750 1.750 0 1 0 0-3.500 1.750 1.750 0 0 0 0 3.500Z',
  lock: 'M5 11h14v9H5ZM8 11V8a4 4 0 0 1 8 0v3M12 14.500v2', chat: 'M4 20l1.300-4A8 8 0 1 1 8 18.900ZM9 10.500h6M9 13.500h4',
  pick: 'M12 3.500 20 8v8l-8 4.500L4 16V8ZM4 8l8 4.500L20 8M12 12.500v8', back: 'M4 9h11a5 5 0 0 1 0 10H8M8 5 4 9l4 4', shield: 'M12 3.500 19 6v6c0 4.500-3 7.300-7 8.500-4-1.200-7-4-7-8.500V6Z',
};
export type IconName = keyof typeof P;
export const Icon = ({ n, size = 24, fill }: { n: IconName; size?: number; fill?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" className={'icon i-' + n}><path d={P[n]} /></svg>
);
