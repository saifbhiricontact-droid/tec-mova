import { LETTERS, MOVA_X, STACK_TOP, STACK_W, STRIDE, STRIDE_CUT, SYMBOL_W, WORD_W } from '../brand/geometry';

export type Tone = 'color' | 'reversed' | 'on-sky' | 'mono-navy' | 'mono-white' | 'mono-black';
const INK: Record<Tone, [ink: string, rear: string, mono?: boolean]> = {
  color: ['#202D50', '#43B9EC'], reversed: ['#fff', '#43B9EC'], 'on-sky': ['#202D50', '#fff'],
  'mono-navy': ['#202D50', '#202D50', true], 'mono-white': ['#fff', '#fff', true], 'mono-black': ['#000', '#000', true],
};

export function Logo({ kind = 'horizontal', tone = 'color', className }: { kind?: 'horizontal' | 'compact' | 'symbol'; tone?: Tone; className?: string }) {
  const [ink, rear, mono] = INK[tone];
  const letters = (from: number) => LETTERS.slice(from).map((l, i) =>
    l.accent ? <path key={i} fill={rear} d={mono ? STRIDE_CUT : STRIDE} transform={`translate(${MOVA_X})`} /> : <path key={i} fill={ink} fillRule="evenodd" d={l.d} />);
  const p = { xmlns: 'http://www.w3.org/2000/svg', role: 'img', 'aria-label': 'TEC MOVA', className };
  if (kind === 'symbol') return (
    <svg {...p} viewBox={`0 0 ${SYMBOL_W} 100`}><path fill={rear} d={mono ? STRIDE_CUT : STRIDE} /><path fill={ink} d={STRIDE} transform="translate(50)" /></svg>);
  if (kind === 'compact') return (
    <svg {...p} viewBox={`0 -2 ${STACK_W} 228`}>{STACK_TOP.map((d) => <path key={d} fill={ink} d={d} />)}<g transform={`translate(${-MOVA_X} 124)`}>{letters(3)}</g></svg>);
  return <svg {...p} viewBox={`0 -2 ${WORD_W} 104`}>{letters(0)}</svg>;
}
