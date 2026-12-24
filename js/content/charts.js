// Data drawings shared by the "Maths in Life" pages. Everything is computed from the data, so a graph always matches its numbers.
import { dataTable } from '../datatable.js';
import { svg, T, INK } from './p5/draw.js';
const PAL = ['#ff8a7a', '#ffc94a', '#5cc88a', '#6db8ff', '#a994ff', '#f7a35c'];

// data: [[label, value], …]. A label may use | for a line break. value null = a missing bar, shown as "?".
export function barGraph(data, { step = 2, max, title = '', yLabel = '', label = '', w = 380 } = {}) {
  max ??= Math.ceil(Math.max(...data.map(d => d[1] || 0)) / step) * step;
  const L = 58, top = title ? 40 : 16, H = 200, base = top + H, sx = (w - L - 12) / data.length, y = v => base - v / max * H;
  let g = title ? T(w / 2 + 14, 22, title, { size: 16 }) : '';
  for (let v = 0; v <= max; v += step) g += `<path d="M${L} ${y(v)} H${w - 12}" stroke="${v ? '#cfd8e6' : INK}" stroke-width="${v ? 1.2 : 2.5}"/>` + T(L - 8, y(v) + 5, v, { size: 14, anchor: 'end' });
  g += `<path d="M${L} ${top - 4} V${base}" stroke="${INK}" stroke-width="2.5"/>`;
  if (yLabel) g += `<g transform="translate(15 ${top + H / 2}) rotate(-90)">${T(0, 0, yLabel, { size: 13, fill: '#4a5670' })}</g>`;
  data.forEach(([name, v], i) => {
    const cx = L + sx * (i + .5), bw = Math.min(46, sx * .62);
    g += v == null ? `<rect x="${cx - bw / 2}" y="${base - 60}" width="${bw}" height="60" fill="#fff" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>` + T(cx, base - 22, '?', { size: 24 })
      : `<rect x="${cx - bw / 2}" y="${y(v).toFixed(1)}" width="${bw}" height="${(base - y(v)).toFixed(1)}" fill="${PAL[i % PAL.length]}" stroke="${INK}" stroke-width="2"/>`;
    String(name).split('|').forEach((s, k) => { g += T(cx, base + 19 + 16 * k, s, { size: 13 }); });
  });
  const lines = Math.max(...data.map(d => String(d[0]).split('|').length));
  return svg(`0 0 ${w} ${base + 14 + 16 * lines}`, g, label || `Bar graph${title ? ': ' + title : ''}. ${data.map(([n, v]) => `${String(n).replace('|', ' ')} ${v ?? 'unknown'}`).join(', ')}. The scale goes up in steps of ${step}.`, `style="max-width:${w}px"`)
    + dataTable(['', yLabel || title || 'Value'], data);
}

// data: [[label, percent, text?], …] adding up to 100; text (such as a fraction) replaces the percentage
export function pieChart(data, { title = '', label = '' } = {}) {
  const cx = 180, cy = 138, r = 100; let a = -Math.PI / 2, g = title ? T(cx, 22, title, { size: 16 }) : '';
  data.forEach(([name, p, text], i) => {
    const b = a + p / 100 * 2 * Math.PI, m = (a + b) / 2, k = p < 12 ? .74 : .6;
    const P = (t, q = r) => `${(cx + q * Math.cos(t)).toFixed(1)} ${(cy + q * Math.sin(t)).toFixed(1)}`;
    g += `<path d="M${cx} ${cy} L${P(a)} A${r} ${r} 0 ${p > 50 ? 1 : 0} 1 ${P(b)} Z" fill="${PAL[i % PAL.length]}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` + T(cx + r * k * Math.cos(m), cy + r * k * Math.sin(m) + 5, text || p + '%', { size: 15 });
    const lx = 24 + (i % 2) * 172, ly = 268 + Math.floor(i / 2) * 24;
    g += `<rect x="${lx}" y="${ly - 12}" width="15" height="15" rx="3" fill="${PAL[i % PAL.length]}" stroke="${INK}" stroke-width="1.5"/>` + T(lx + 22, ly + 1, name, { size: 14, anchor: 'start' });
    a = b;
  });
  return svg(`0 0 360 ${262 + 24 * Math.ceil(data.length / 2)}`, g, label || `Pie chart${title ? ': ' + title : ''}. ${data.map(d => `${d[0]} ${d[2] || d[1] + '%'}`).join(', ')}`, 'style="max-width:360px"')
    + dataTable(['', title || 'Share'], data.map(([n, p, t]) => [n, t || p + '%']));
}

// one bar cut into equal or weighted units: parts [{ n, label, sub, color }]
export function unitBar(parts, { top = '', w = 372, label = '' } = {}) {
  const tot = parts.reduce((s, p) => s + p.n, 0), u = (w - 12) / tot; let x = 6;
  let g = top ? `<path d="M6 30 V22 H${w - 6} V30" fill="none" stroke="#4a5670" stroke-width="2"/>` + T(w / 2, 15, top, { size: 14 }) : '';
  parts.forEach((p, i) => {
    const c = p.color || PAL[i % PAL.length], pw = p.n * u;
    for (let k = 0; k < (p.solid ? 1 : p.n); k++) g += `<rect x="${(x + k * u).toFixed(1)}" y="36" width="${(p.solid ? pw : u).toFixed(1)}" height="36" fill="${c}" stroke="${INK}" stroke-width="2"/>`;
    if (p.label) g += T(x + pw / 2, 92, p.label, { size: 14 });
    if (p.sub) g += T(x + pw / 2, 110, p.sub, { size: 13, fill: '#4a5670' });
    x += pw;
  });
  return svg(`0 0 ${w} ${parts.some(p => p.sub) ? 118 : 100}`, g, label || `Bar model: ${parts.map(p => `${p.label || ''} ${p.n} units ${p.sub || ''}`).join(', ')}`, `style="max-width:${w}px"`);
}
