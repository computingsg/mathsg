// The look of the Singapore site: a street of shophouses (one house for each level) and its colours.
// House colours are pastels for walls; WALL_DEEP is the matching deep shade, dark enough for white text (4.5:1 or better).
export const HOUSE = {
  p1: { wall: '#ffd97a', deep: '#8f5b00', trim: '#0d7c6c' },
  p2: { wall: '#f7b3c4', deep: '#b8385c', trim: '#0d7c6c' },
  p3: { wall: '#97dcc4', deep: '#0b6f61', trim: '#b8385c' },
  p4: { wall: '#9bcfe6', deep: '#1f5f8c', trim: '#8f5b00' },
  p5: { wall: '#fbc09d', deep: '#a5492a', trim: '#1f5f8c' },
  p6: { wall: '#cdbbe8', deep: '#6a4590', trim: '#0d7c6c' },
  s1: { wall: '#cfe0a6', deep: '#486e25', trim: '#b8385c' },
  s2: { wall: '#f6aca0', deep: '#a23a3c', trim: '#0d7c6c' },
  s3: { wall: '#b3c3ee', deep: '#3f519c', trim: '#8f5b00' },
  sg: { wall: '#ffffff', deep: '#0b6f61', trim: '#b8385c' },
};

// Older unit colours in the catalogues → this site's deep shophouse shades.
const REPAINT = {
  '#0f9d94': '#0b6f61', '#ff6b5b': '#b8385c', '#7b61ff': '#1f5f8c', '#3dbb6b': '#486e25', '#4aa8ff': '#6a4590', '#f2a516': '#8f5b00',
  '#4b4fc9': '#1f5f8c', '#6a5acd': '#6a4590', '#5b41d9': '#6a4590', '#9a6cff': '#6a4590', '#e0564a': '#b8385c', '#b93a2b': '#a5492a',
  '#2a8fd6': '#1f5f8c', '#1f74b5': '#1f5f8c', '#0b7f78': '#0b6f61', '#2f9e5a': '#486e25', '#c94a3f': '#a5492a', '#c94a40': '#a5492a', '#23304a': '#12383a',
};
export const repaint = c => REPAINT[String(c).toLowerCase()] || c;

const INK = '#12383a', ROOF = '#c9694a', ROOF_D = '#a84f35';
const arch = (x, y, w, h) => `M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z`;

// one louvred window with a fanlight on top
function shutter(x, y, w, h, c) {
  const m = x + w / 2, top = y + w / 2 + 3; let g = `<path d="${arch(x - 4, y - 4, w + 8, h + 4)}" fill="#fff"/><path d="${arch(x, y, w, h)}" fill="${c.deep}"/>`;
  for (const a of [30, 60, 90, 120, 150]) { const r = a * Math.PI / 180; g += `<path d="M${m} ${top - 3} L${(m + Math.cos(r) * w / 2).toFixed(1)} ${(top - 3 - Math.sin(r) * w / 2).toFixed(1)}" stroke="#fff" stroke-width="1.6"/>`; }
  for (const [px, pw] of [[x + 2, w / 2 - 3], [m + 1, w / 2 - 3]]) {
    g += `<rect x="${px}" y="${top}" width="${pw}" height="${y + h - top - 2}" fill="${c.trim}"/>`;
    for (let k = top + 5; k < y + h - 5; k += 5) g += `<path d="M${px + 2} ${k} h${pw - 4}" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>`;
  }
  return g;
}
// a ceramic wall tile
const tile = (x, y, s, c) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff"/><g transform="translate(${x + s / 2} ${y + s / 2}) scale(${s / 20})"><path d="M0 -8 Q5 -5 0 0 Q-5 -5 0 -8 M0 8 Q5 5 0 0 Q-5 5 0 8 M-8 0 Q-5 -5 0 0 Q-5 5 -8 0 M8 0 Q5 -5 0 0 Q5 5 8 0" fill="${c.trim}"/><circle r="2.4" fill="#ffd97a"/></g><path d="M${x} ${y} h${s * .25} a${s * .25} ${s * .25} 0 0 1 -${s * .25} ${s * .25}z M${x + s} ${y + s} h-${s * .25} a${s * .25} ${s * .25} 0 0 1 ${s * .25} -${s * .25}z M${x + s} ${y} v${s * .25} a${s * .25} ${s * .25} 0 0 1 -${s * .25} -${s * .25}z M${x} ${y + s} v-${s * .25} a${s * .25} ${s * .25} 0 0 1 ${s * .25} ${s * .25}z" fill="${c.deep}" fill-opacity=".75"/>`;

// Three gable shapes seen on Singapore shophouses: stepped, curved, and a plain tiled roof.
function top(kind, c) {
  if (kind === 0) return `<path d="M0 62 V44 H34 V28 H52 V14 H98 V28 H116 V44 H150 V62Z" fill="${c.wall}"/><path d="M0 44 H34 V28 H52 V14 H98 V28 H116 V44 H150" fill="none" stroke="#fff" stroke-width="5"/><circle cx="75" cy="38" r="10" fill="#fff"/><circle cx="75" cy="38" r="5.5" fill="${c.trim}"/>`;
  if (kind === 1) return `<path d="M0 62 V46 Q34 46 42 28 Q52 8 75 8 Q98 8 108 28 Q116 46 150 46 V62Z" fill="${c.wall}"/><path d="M0 46 Q34 46 42 28 Q52 8 75 8 Q98 8 108 28 Q116 46 150 46" fill="none" stroke="#fff" stroke-width="5"/><path d="M75 22 q12 14 0 24 q-12 -10 0 -24" fill="${c.trim}"/><path d="M60 40 q8 -10 15 0 q7 -10 15 0" fill="none" stroke="#fff" stroke-width="3"/>`;
  let r = `<path d="M10 20 H140 L150 58 H0Z" fill="${ROOF}"/><rect x="8" y="15" width="134" height="7" rx="2" fill="${ROOF_D}"/>`;
  for (let i = 1; i < 12; i++) r += `<path d="M${10 + i * 130 / 12} 22 L${i * 150 / 12} 57" stroke="${ROOF_D}" stroke-width="2"/>`;
  for (let i = 0; i < 12; i++) r += `<circle cx="${6.25 + i * 12.5}" cy="58" r="5" fill="${ROOF_D}"/>`;
  return r;
}

// key: a HOUSE key; sign: the text on the signboard
export function shophouse(key, sign, kind, extra = '') {
  const c = HOUSE[key], n = kind === 1 ? 2 : 3, w = n === 2 ? 38 : 27, gap = (130 - n * w) / (n + 1);
  let g = top(kind, c) + `<rect y="60" width="150" height="180" fill="${c.wall}"/><rect y="60" width="150" height="6" fill="#fff"/>`;
  for (let i = 0; i < n; i++) g += shutter(10 + gap + i * (w + gap), 76, w, 58, c);
  g += `<rect x="0" y="60" width="9" height="180" fill="#fff"/><rect x="141" y="60" width="9" height="180" fill="#fff"/><rect x="3" y="66" width="3" height="174" fill="${c.deep}" fill-opacity=".25"/><rect x="144" y="66" width="3" height="174" fill="${c.deep}" fill-opacity=".25"/>`;
  g += `<rect y="140" width="150" height="34" fill="${c.deep}"/><rect y="140" width="150" height="3" fill="#ffd97a"/><rect y="171" width="150" height="3" fill="#ffd97a"/><text x="75" y="166" text-anchor="middle" font-family="Jost" font-weight="700" font-size="27" fill="#fff">${sign}</text>`;
  // the five-foot way: a shaded arch, a pair of doors, tiles on both sides
  g += `<path d="M14 240 V190 Q14 180 26 180 H124 Q136 180 136 190 V240Z" fill="${INK}" fill-opacity=".82"/>`;
  for (let k = 0; k < 2; k++) g += tile(18, 196 + k * 21, 19, c) + tile(113, 196 + k * 21, 19, c);
  g += extra || `<rect x="46" y="188" width="58" height="52" fill="${c.trim}"/><rect x="50" y="192" width="23" height="44" fill="#fff" fill-opacity=".22"/><rect x="77" y="192" width="23" height="44" fill="#fff" fill-opacity=".22"/><circle cx="71" cy="215" r="2" fill="#ffd97a"/><circle cx="79" cy="215" r="2" fill="#ffd97a"/>`;
  g += `<rect y="240" width="150" height="10" fill="#f6d9c8"/><rect y="250" width="150" height="8" fill="#c98f7c"/>`;
  return `<svg viewBox="0 0 150 258" aria-hidden="true" focusable="false">${g}</svg>`;
}
