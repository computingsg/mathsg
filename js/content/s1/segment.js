// Sec 1 Topic 1: slide a segment of fixed length along the number line and see which integer points it covers.
import { svg, T, INK } from '../p6/draw.js';

const LEN = 9, r1 = v => Math.round(v * 10) / 10;

function picture(a) {
  const b = r1(a + LEN), L = 22, R = 478, y = 52, sx = v => L + (v + 1) * (R - L) / 13;
  let g = `<path d="M${L - 10} ${y} H${R + 10}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  g += `<path d="M${sx(a)} ${y} H${sx(b)}" stroke="#ffc94a" stroke-width="13"/>`;
  for (let v = -1; v <= 12; v++) {
    const on = v >= a && v <= b;
    g += (on ? `<circle cx="${sx(v)}" cy="${y}" r="8" fill="#0b6f61" stroke="#fff" stroke-width="2"/>` : `<path d="M${sx(v)} ${y - 8} v16" stroke="${INK}" stroke-width="2.5"/>`) + T(sx(v), y + 32, String(v).replace('-', '−'), { size: 18 });
  }
  [[a, 'A'], [b, 'B']].forEach(([v, n]) => { g += `<path d="M${sx(v)} ${y - 22} v32" stroke="#b8385c" stroke-width="3.5"/>` + T(sx(v), y - 27, n, { size: 20, fill: '#b8385c' }); });
  return svg('0 0 500 96', g, `Number line from −1 to 12. Segment AB runs from ${a} to ${b}.`, 'style="max-width:560px;width:100%"');
}

export const slideSegment = {
  title: 'Slide a segment 9 units long',
  intro: 'A and B are locked 9 units apart. Move A and watch the green integer points. When does the count change?',
  slider: { min: 0, max: 2, step: 0.1, value: 0.4, label: 'Position of A' },
  view: x => {
    const a = r1(x), b = r1(a + LEN), from = Math.ceil(a), to = Math.floor(b);
    return {
      svg: picture(a),
      readout: `A = ${a}, B = ${b}. AB covers every integer from ${from} to ${to}: <b>${to - from + 1}</b> integer points.`,
      note: Number.isInteger(a) ? 'Both ends sit on integers. Move A by the smallest amount. Which point is lost, and is one gained?' : '',
    };
  },
};
