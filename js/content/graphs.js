// Line graphs and picture graphs. Kept apart from charts.js: files are cached for 4 hours, and an old cached
// charts.js without a newly added export would stop the whole site from loading.
import { dataTable } from '../datatable.js';
import { svg, T, INK } from './p5/draw.js';

// points joined in order. data: [[label, value], …]; min lets the scale start above 0
export function lineGraph(data, { step = 2, min = 0, max, title = '', yLabel = '', label = '', w = 380 } = {}) {
  max ??= Math.ceil(Math.max(...data.map(d => d[1])) / step) * step;
  const L = 58, top = title ? 40 : 16, H = 200, base = top + H, sx = (w - L - 12) / data.length, y = v => base - (v - min) / (max - min) * H, x = i => L + sx * (i + .5);
  let g = title ? T(w / 2 + 14, 22, title, { size: 16 }) : '';
  for (let v = min; v <= max; v += step) g += `<path d="M${L} ${y(v).toFixed(1)} H${w - 12}" stroke="${v > min ? '#cfd8e6' : INK}" stroke-width="${v > min ? 1.2 : 2.5}"/>` + T(L - 8, y(v) + 5, v, { size: 14, anchor: 'end' });
  g += `<path d="M${L} ${top - 4} V${base}" stroke="${INK}" stroke-width="2.5"/>`;
  if (yLabel) g += `<g transform="translate(15 ${top + H / 2}) rotate(-90)">${T(0, 0, yLabel, { size: 13, fill: '#4a5670' })}</g>`;
  g += `<polyline points="${data.map((d, i) => `${x(i).toFixed(1)},${y(d[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="#1f66b3" stroke-width="3" stroke-linejoin="round"/>`;
  data.forEach(([name, v], i) => { g += `<path d="M${x(i).toFixed(1)} ${base} v5" stroke="${INK}" stroke-width="2"/><circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="5.5" fill="#ff6b5b" stroke="${INK}" stroke-width="2"/>` + T(x(i), base + 21, name, { size: 13 }); });
  return svg(`0 0 ${w} ${base + 30}`, g, label || `Line graph${title ? ': ' + title : ''}. ${data.map(d => d.join(': ')).join(', ')}. The scale starts at ${min} and goes up in steps of ${step}.`, `style="max-width:${w}px"`)
    + dataTable(['', yLabel || title || 'Value'], data, `The scale starts at ${min} and goes up in steps of ${step}.`);
}

// picture graph: rows [[name, number of pictures], …]; each picture is worth `each`
export function pictureGraph(rows, { each = 2, title = '', unit = '', label = '' } = {}) {
  const icon = (cx, cy) => `<path d="M${cx} ${cy - 13} L${cx + 14} ${cy + 11} H${cx - 14}Z" fill="#ff8a7a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${cx} ${cy - 13} L${cx + 4} ${cy + 11}" stroke="${INK}" stroke-width="1.4"/>`;
  const n = Math.max(...rows.map(r => r[1])), W = 112 + n * 38, H = 44 + rows.length * 38;
  let g = T(W / 2, 22, title, { size: 16 });
  rows.forEach(([name, k], i) => { const y = 58 + i * 38; g += T(92, y + 5, name, { size: 14, anchor: 'end' }) + Array.from({ length: k }, (_, j) => icon(122 + j * 38, y)).join(''); });
  g += `<path d="M100 36 V${H}" stroke="${INK}" stroke-width="2.5"/>` + icon(72, H + 24) + T(94, H + 29, `stands for ${each} ${unit}`, { size: 14, anchor: 'start' });
  return svg(`0 0 ${W} ${H + 44}`, g, label || `Picture graph: ${title}. ${rows.map(r => `${r[0]} ${r[1]} pictures`).join(', ')}. Each picture stands for ${each} ${unit}.`, `style="max-width:${Math.round(W * 1.15)}px"`)
    + dataTable(['', 'Pictures'], rows, `Each picture stands for ${each} ${unit}.`);
}
