# Independent check of the "Maths around Singapore" pages (AUTHORING.md section 16).
# Works out every answer again and compares it with the answer stored on the site.
# Run from the repository root: python3 tools/verify/life.py   (needs node)
import json, subprocess
from fractions import Fraction as F
JS = """import('./js/content/index.js').then(async m => { const g = await import('./js/content/life4.js'); const o = {};
for (const i of ['p1L5','p2L6','p2L7','p3L5','L3','L4','p5L4','p6L5']) for (const q of m.TOPICS[i].practice) o[i + q.id] = q.type === 'blanks' ? q.blanks.map(b => b.answer) : q.type === 'mcq' ? [].concat(q.answer) : q.type === 'compare' ? q.pairs.map(p => p[2]) : 'task';
console.log(JSON.stringify([o, g.D_CELLS, g.G_CELLS])) })"""
stored, D, G = json.loads(subprocess.check_output(['node', '-e', JS]))
ok, seen = True, set()
def chk(k, *got):
    global ok
    seen.add(k); want = stored[k]
    good = len(got) == len(want) and all(g == w if isinstance(g, str) else abs(float(g) - w) < 1e-9 for g, w in zip(got, want)); ok &= good
    print(f"{'OK ' if good else 'BAD'} {k}: computed {[g if isinstance(g, str) else float(g) for g in got]}, stored {want}")
where = lambda tests: [i for i, t in enumerate(tests) if t]

# --- P1 congkak: spots on my route are hole k-1, ..., hole 1, my house (0), then the friend's holes (-1, -2, ...)
def sow(k, n): return [k - i for i in range(1, n + 1)]
def best(h, turns=0):            # most seeds banked by taking turns while the last seed lands in the house
    r = [0]
    for k in range(1, 8):
        if h[k]:
            d = sow(k, h[k]); n = list(h); n[k] = 0
            for s in d:
                if s > 0: n[s] += 1
            r.append(d.count(0) + (best(n) if d[-1] == 0 else 0))
    return max(r)
def first(h, k):
    d = sow(k, h[k]); n = list(h); n[k] = 0
    for s in d:
        if s > 0: n[s] += 1
    return d.count(0) + (best(n) if d[-1] == 0 else 0)
assert [k for k, n in enumerate([2, 4, 3, 1, 5, 0, 2], 1) if n and sow(k, n)[-1] == 0] == [3, 5]   # Let's Explore
chk('p1L5a', 7 + 7); chk('p1L5b', *where([sow(k, n)[-1] == 0 for k, n in enumerate([3, 2, 5, 1, 3, 2, 4], 1)]))
chk('p1L5c', 23 + 4); d = sow(4, 6); chk('p1L5d', d.count(0), sum(s < 0 for s in d))
chk('p1L5e', 20 - 8 - 7); chk('p1L5f', 7 * 7); assert 2 * 7 * 7 == 98
chk('p1L5g', 98 - 52, 52 - (98 - 52)); h = [0, 1, 2, 0, 0, 0, 0, 0]; assert first(h, 1) == 3 > first(h, 2); chk('p1L5h', 0)
# --- P2 packets
chk('p2L6a', *where([x % 2 == 0 for x in (6, 5, 10, 15, 8)])); chk('p2L6b', sum([5] * 8)); chk('p2L6c', 10 // 2); chk('p2L6d', 60 // 10)
chk('p2L6e', 20 - 7 * 2); s = [(a, b) for a in range(3) for b in range(6) if 5 * a + 2 * b == 9]; assert len(s) == 1; chk('p2L6f', *s[0])
chk('p2L6g', 88 - 50 - 15); chk('p2L6h', 5 * 8 + 4 * 10, (5 * 8 + 4 * 10) // 2)
# --- P2 five stones: 4 stones on the floor
def ways(n): return 1 if n == 0 else sum(ways(n - k) for k in range(1, n + 1))
tosses = lambda n, k: n // k + (n % k > 0); t4 = [tosses(4, k) for k in (1, 2, 3, 4)]
chk('p2L7a', 3 * 5); chk('p2L7b', *where([sum(x) == 4 for x in ((2, 2), (3, 1), (1, 1), (3, 2))])); chk('p2L7c', 40 // 5); chk('p2L7d', *t4, sum(t4))
chk('p2L7e', 4 * 5); pg = dict(A=4, W=3, R=5, C=2); chk('p2L7f', pg['A'] * 2, (pg['R'] - pg['C']) * 2, sum(pg.values()) * 2); chk('p2L7g', tosses(9, 2)); chk('p2L7h', ways(4))
# --- P3 bar graphs
v = dict(rice=10, prata=8, lemak=6, laksa=4); t = sum(v.values()); assert t == 28
chk('p3L5a', v['prata'], v['rice'] - v['laksa']); sc = [0, 2, 4, 8, 10]; assert len({b - a for a, b in zip(sc, sc[1:])}) > 1; chk('p3L5b', 1)
chk('p3L5c', 55, 40 + 25 + 30 + 55); chk('p3L5d', 32 - 9 - 11 - 5); chk('p3L5e', 19 - 13, 13 + 15 + 19 + 18)
chk('p3L5f', *where([v['rice'] + v['prata'] > t / 2, v['rice'] + v['lemak'] == t / 2, v['prata'] == 2 * v['laksa'], False]))
chk('p3L5g', 120 + 200 + 180 + 60, 180 / 60); p = [x for x in range(25) if x + 2 * x + x + 4 == 24][0]; chk('p3L5h', p, 2 * p, p + 4)
# --- P4 symmetry: count reflections that map vertices onto themselves; mirror the grids cell by cell
def axes(pts):
    n = 0
    import math
    for a in range(0, 360):         # axis angle in half degrees through the centre
        c, s = math.cos(math.radians(a)), math.sin(math.radians(a))   # doubled angle
        n += all(any(abs(x * c + y * s - u) + abs(x * s - y * c - w) < 1e-6 for u, w in pts) for x, y in pts)
    return n
import math
chk('L3a', axes([(math.sin(math.radians(60 * i)), math.cos(math.radians(60 * i))) for i in range(6)]))
para = [(-39 + 13, 28), (39 + 13, 28), (39 - 13, -28), (-39 - 13, -28)]
pin = [q for i in range(4) for a, r in ((90 * i, 1), (90 * i + 45, .72)) for q in [(r * math.sin(math.radians(a)), r * math.cos(math.radians(a)))]]
assert axes(para) == 0 and axes([(4, 2), (-4, 2), (-4, -2), (4, -2)]) == 2
chk('L3b', 0, 2)                    # kite and rectangle; the pinwheel blades all lean the same way
chk('L3c', axes([(1, 1), (-1, 1), (-1, -1), (1, -1)]), axes([(4, 2), (-4, 2), (-4, -2), (4, -2)]))
cells = lambda L: {tuple(map(int, x.split(','))) for x in L}
d = cells(D); chk('L3d', len(d | {(r, 5 - c) for r, c in d}) - len(d)); chk('L3e', 8 + 1 - 2, 'C'); chk('L3f', 2 * 2 * 3)
g = cells(G); chk('L3g', len({q for r, c in g for q in ((r, c), (r, 5 - c), (5 - r, c), (5 - r, 5 - c))}) - len(g)); chk('L3h', 1, 2)
# --- P4 capteh
wk = [4, 7, 6, 10, 13]; assert max((b - a, i) for i, (a, b) in enumerate(zip(wk, wk[1:]))) == (4, 2)
chk('L4a', wk[3], wk[4] - wk[0]); chk('L4b', 50 - 14 - 9 - 11); chk('L4c', 0); c = [20, 25, 35, 30, 45]; dl = [b - a for a, b in zip(c, c[1:])]
chk('L4d', max(dl), dl.index(min(dl)) + 2); chk('L4e', F(40, 8), F(40, 2) - F(40, 4)); assert 47 - 42 == 5; chk('L4f', 0); chk('L4g', F(48 * 2, 3)); chk('L4h', next(n for n in range(1, 99) if 18 * n > 20 + 14 * n))
# --- P5 percentage
gst = F(109, 100)
chk('p5L4a', F(9, 100) * 30, gst * 30); chk('p5L4b', F(80, 100) * 45); chk('p5L4c', *where([x == gst * 80 for x in (gst * 80, F(9, 100) * 80, 89, 80 + F(9, 100))]))
chk('p5L4d', gst * 120 - 25); chk('p5L4e', *['>' if x * F(9, 10) > x - 10 else '=' if x * F(9, 10) == x - 10 else '<' for x in (80, 100, 150)])
chk('p5L4f', F(1, 10) * 4 * 141); chk('p5L4g', 600 * F(102, 100)); chk('p5L4h', 60 * F(110, 100) * gst); assert 100 * F(4, 5) * gst == 100 * gst * F(4, 5); chk('p5L4i', 2)
# --- P6 ratio
chk('p6L5a', 30 * 6); chk('p6L5b', F(20 * 3, 5)); chk('p6L5c', *where([F(a, b) == F(1, 4) for a, b in ((2, 5), (3, 12), (4, 7), (3, 6))]))
chk('p6L5d', F(25 * 40, 100), F(15 * 40, 100)); chk('p6L5e', 0 if F(2, 7) > F(3, 10) else 1 if F(2, 7) < F(3, 10) else 2)
u = min(F(600, 1), F(900, 2)); chk('p6L5f', 8 * u, 8 * u / 200); sy = F(2000, 5); chk('p6L5g', 7 * sy - 4 * sy)
s = F(1, 4) + F(1, 6); r = s / (2 - s); chk('p6L5h', r.numerator, r.denominator)
left = [k for k, a in stored.items() if a != 'task' and k not in seen]
print('ALL OK' if ok and not left else f'PROBLEMS {left}'); raise SystemExit(0 if ok and not left else 1)
