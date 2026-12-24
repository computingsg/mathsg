# Independent check of the 21st-century competency tasks (js/content/tasks21.js, AUTHORING.md section 15a).
# Works out every answer again and compares it with the stored one. Run from the repository root (needs node).
import json, subprocess
from datetime import datetime
from itertools import product
from zoneinfo import ZoneInfo
JS = """import('./js/content/tasks21.js').then(m => { const o = {}; for (const [t, qs] of Object.entries(m.TASKS)) for (const q of qs)
o[t + q.id] = q.type === 'blanks' ? q.blanks.map(b => b.answer) : q.type === 'mcq' ? [].concat(q.answer) : 'task'; console.log(JSON.stringify(o)) })"""
stored = json.loads(subprocess.check_output(['node', '-e', JS]))
ok, seen = True, set()
def chk(k, *got):
    global ok
    seen.add(k); good = list(got) == stored[k]; ok &= good
    print('OK ' if good else 'BAD', k, list(got), stored[k])
# P1: does moving m from one number to the other leave a ten?
ways = [10 in (8 + 2, 6 - 2), 10 in (8 - 4, 6 + 4)]
chk('p1t10w1', {(True, False): 0, (False, True): 1, (True, True): 2, (False, False): 3}[tuple(ways)])
chk('p2L1w1', [3, -2, 8, -7].index(-30 + 35 - 40 + 38))
thai = subprocess.check_output(['node', '-e', "for (const y of [2026, 2017]) console.log(new Intl.DateTimeFormat('en-u-ca-buddhist', {year:'numeric'}).format(new Date(y, 5, 1)).match(/\\d+/)[0])"]).split()
assert [int(x) for x in thai] == [2569, 2560]
chk('p3t13w1', 2026 + 543, 2560 - 543)
A = {d for d in range(1, 29) if (d - 1 + 2) % 7 == 5}          # the 1st is a Wednesday (Mon = 0); Saturdays
B = {d for d in range(11, 20) if d % 2 == 0}
assert len(A) > 1 and len(B) > 1 and len(A & B) == 1
chk('p3t13w2', *(A & B))
H = [0, 100, 200, 900]; w = lambda p: [abs(p - h) for h in H]
chk('t10w1', sum(w(200)), max(w(200)), sum(w(450)), max(w(450)))
assert min(sum(w(p)) for p in range(901)) == 1000 and min(max(w(p)) for p in range(901)) == 450
R = [lambda a, b: a + b + 5, lambda a, b: 2 * a + b, lambda a, b: a * b + 4, lambda a, b: a * a + b]
chk('p5t08w2', *[i for i, f in enumerate(R) if all(f(a, b) == f(b, a) for a, b in product(range(30), repeat=2))])
assert 2 * 3 + 4 == 10 and 2 * 2 + 2 * 3 == 10 and 3 * 3 + 2 * 2 == 13
# P6: real clocks, in January and in July
def overlap(zones, month):
    span = [[datetime(2026, month, 5, h, m, tzinfo=ZoneInfo(z)).astimezone(ZoneInfo('Asia/Singapore')) for h, m in ((8, 0), (13, 30))] for z in zones]
    return max(s[0] for s in span), min(s[1] for s in span)
four = ['Asia/Singapore', 'Asia/Yangon', 'Asia/Jakarta', 'Asia/Tokyo']
for month in (1, 7):
    s, e = overlap(four, month); chk('p6t01w1', s.hour, s.minute, e.hour, e.minute)
    s, e = overlap(four + ['Asia/Dubai'], month); chk('p6t01w2', int((e - s).total_seconds() // 60))
left = {k for k, v in stored.items() if v != 'task'} - seen
print('ALL OK' if ok and not left else f'PROBLEM {left}'); raise SystemExit(0 if ok and not left else 1)
