"""Single source of the TEC MOVA logo: writes public/brand/*.svg and src/brand/geometry.ts.
Cap height 100, stem 24 to 26, lean 1:2. Run: python3 scripts/logo.py"""
import json, pathlib
R=pathlib.Path(__file__).resolve().parent.parent; NAME='TEC MOVA'
STRIDE='M0 100L50 0L74 0L74 100L50 100L50 48L24 100Z'; CUT='M0 100L50 0L74 0L74 34L50 82L50 48L24 100Z'
f=lambda v:f'{v:.2f}'.rstrip('0').rstrip('.')
def T(w): a=(w-26)/2; return f'M0 0L{w} 0L{w} 24L{f(a+26)} 24L{f(a+26)} 100L{f(a)} 100L{f(a)} 24L0 24Z'
def E(x,w): a,b,c=x,x+w,x+26; return f'M{a} 0L{b} 0L{b} 23L{c} 23L{c} 39L{b-5} 39L{b-5} 61L{c} 61L{c} 77L{b} 77L{b} 100L{a} 100Z'
def C(right,rx,ix): cx=right-.7518*rx; r,i=f(right),f(cx+.752*ix); return f'M{r} 15.71A{rx} 52 0 1 0 {r} 84.29L{i} 67.8A{ix} 27 0 1 1 {i} 32.2Z'
WORD=['M0 0L74 0L74 24L50 24L50 100L24 100L24 24L0 24Z',E(82,62),C(237.59,50,25)]
STACK=[T(104),E(119,92),C(352,68,43)]            # drawn wider so TEC ends flush with MOVA
X=272; W=624                                     # MOVA starts 34 units after the C
O=lambda x:f'M{x} 50A50 52 0 1 1 {x+100} 50A50 52 0 1 1 {x} 50ZM{x+25} 50A25 27 0 1 0 {x+75} 50A25 27 0 1 0 {x+25} 50Z'
V=lambda x:f'M{x+74} 0L{x+24} 100L{x} 100L{x} 0L{x+24} 0L{x+24} 52L{x+50} 0Z'
A=lambda x:f'M{x} 100L{x+50} 0L{x+74} 0L{x+74} 100L{x+50} 100L{x+50} 48L{x+24} 100Z'
MOVA=lambda x,rear:[rear,A(x+50),O(x+132),V(x+240),A(x+278)]
def cut(x): return f'M{x} 100L{x+50} 0L{x+74} 0L{x+74} 34L{x+50} 82L{x+50} 48L{x+24} 100Z'
TONES={'color':('#202D50','#43B9EC'),'reversed':('#FFFFFF','#43B9EC'),'on-sky':('#202D50','#FFFFFF'),'mono-navy':('#202D50',)*2,'mono-white':('#FFFFFF',)*2,'mono-black':('#000000',)*2}
def svg(vb,body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{NAME}">{body}</svg>'
P=lambda c,d:f'<path fill="{c}"{" fill-rule=\"evenodd\"" if d.count("Z")>1 else ""} d="{d}"/>'
B=R/'public/brand'
for t,(ink,rear) in TONES.items():
    r=(cut if ink==rear else A)
    mova=lambda x:P(rear,r(x))+''.join(P(ink,d) for d in MOVA(x,'')[1:])
    (B/f'logo-horizontal-{t}.svg').write_text(svg(f'0 -2 {W} 104',''.join(P(ink,d) for d in WORD)+mova(X)))
    (B/f'logo-compact-{t}.svg').write_text(svg('0 -2 352 228',''.join(P(ink,d) for d in STACK)+f'<g transform="translate(0 124)">{mova(0)}</g>'))
    (B/f'symbol-{t}.svg').write_text(svg('0 0 124 100',P(rear,r(0))+P(ink,A(50))))
L=[{'d':d} for d in WORD]+[{'d':A(X),'accent':True}]+[{'d':d} for d in MOVA(X,'')[1:]]
(R/'src/brand/geometry.ts').write_text(f'''// Written by scripts/logo.py (cap height 100, stem 24, lean 1:2). Do not edit by hand.
export const WORD_W = {W};
export const SYMBOL_W = 124;
export const STACK_W = 352;
export const MOVA_X = {X};
/** One stride. The M is this shape drawn twice, 50 units apart. */
export const STRIDE = '{STRIDE}';
/** Rear stride with the parting gap, used in one-colour versions. */
export const STRIDE_CUT = '{CUT}';
export const LETTERS: {{ d: string; accent?: boolean }}[] = {json.dumps(L,separators=(',',':'))};
export const STACK_TOP: string[] = {json.dumps(STACK)};
''')
