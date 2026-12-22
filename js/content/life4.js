// P4 Maths in Life: line symmetry in crafts from Singapore's communities. Original content; all patterns are generated.
import { svg, INK, T } from './p5/draw.js';

const R = Math.PI / 180;
const at = (cx, cy, r, deg) => `${(cx + r * Math.sin(deg * R)).toFixed(1)} ${(cy - r * Math.cos(deg * R)).toFixed(1)}`;
// n equal petals; each petal is symmetrical, so the flower has exactly n lines of symmetry
function flower(cx, cy, r, n, { fill = '#ff8a7a', core = '#ffc94a', stroke = INK, sw = 2 } = {}) {
  let g = '';
  for (let i = 0; i < n; i++) { const a = 360 / n * i, w = 180 / n * .92; g += `<path d="M${cx} ${cy} Q${at(cx, cy, r * .72, a - w)} ${at(cx, cy, r, a)} Q${at(cx, cy, r * .72, a + w)} ${cx} ${cy}Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`; }
  return g + `<circle cx="${cx}" cy="${cy}" r="${r * .17}" fill="${core}" stroke="${stroke}" stroke-width="${sw}"/>`;
}
const symLines = (cx, cy, r, n, start = 0) => Array.from({ length: n }, (_, i) => `<path d="M${at(cx, cy, r, start + 180 / n * i)} L${at(cx, cy, r, start + 180 / n * i + 180)}" stroke="#d6336c" stroke-width="2.5" stroke-dasharray="7 5"/>`).join('');
// blades that all lean the same way: turns onto itself but has no line of symmetry
function pinwheel(cx, cy, r, { fill = '#6db8ff' } = {}) { let g = ''; for (let a = 0; a < 360; a += 90) g += `<path d="M${cx} ${cy} L${at(cx, cy, r, a)} L${at(cx, cy, r * .72, a + 45)}Z" fill="${fill}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`; return g; }
const box = (w, h, g, label, mw = w) => svg(`0 0 ${w} ${h}`, g, label, `style="max-width:${mw}px"`);

const paperCut = () => box(200, 190, `<path d="M100 20 C130 2 176 28 158 70 C190 84 172 140 134 130 C130 160 112 172 100 176 C88 172 70 160 66 130 C28 140 10 84 42 70 C24 28 70 2 100 20Z" fill="#e5383b" stroke="${INK}" stroke-width="2.5"/><path d="M100 48 q14 14 0 30 q-14 -16 0 -30Z M70 72 q18 0 18 20 q-18 0 -18 -20Z M130 72 q-18 0 -18 20 q18 0 18 -20Z M100 104 q12 16 0 34 q-12 -18 0 -34Z" fill="#fff"/><path d="M100 6 V186" stroke="${INK}" stroke-width="2.5" stroke-dasharray="7 5"/>`, 'A red paper-cut with a dashed fold line down the middle. The left half matches the right half.');
function kolamG(cx, cy, lines) {
  let g = `<rect x="${cx - 88}" y="${cy - 88}" width="176" height="176" rx="10" fill="#8a4b32"/>`;
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.abs(i) + Math.abs(j) <= 2) g += `<circle cx="${cx + i * 32}" cy="${cy + j * 32}" r="3.5" fill="#fff"/>`;
  for (let a = 0; a < 360; a += 90) g += `<path d="M${cx} ${cy} C${at(cx, cy, 62, a - 38)} ${at(cx, cy, 92, a - 20)} ${at(cx, cy, 82, a)} C${at(cx, cy, 92, a + 20)} ${at(cx, cy, 62, a + 38)} ${cx} ${cy}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><circle cx="${at(cx, cy, 58, a + 45).split(' ')[0]}" cy="${at(cx, cy, 58, a + 45).split(' ')[1]}" r="13" fill="none" stroke="#ffd27a" stroke-width="4"/>`;
  return g + (lines ? symLines(cx, cy, 96, 4).replaceAll('#d6336c', '#9ff0e6') : '');
}
const kolam = lines => box(200, 200, kolamG(100, 100, lines), lines ? 'A kolam with 4 loops, showing its 4 lines of symmetry' : 'A kolam with 4 matching loops around a centre dot');
const pair = () => box(380, 190, `<rect x="16" y="16" width="156" height="156" fill="#e8fbf8" stroke="${INK}" stroke-width="2.5"/>${[[16, 16], [172, 16], [172, 172], [16, 172]].map(([x, y]) => `<circle cx="${x + (x < 90 ? 22 : -22)}" cy="${y + (y < 90 ? 22 : -22)}" r="11" fill="#f7a8c4" stroke="${INK}" stroke-width="2"/>`).join('')}${flower(94, 94, 62, 4, { fill: '#5cc88a' })}${symLines(94, 94, 86, 4)}<rect x="208" y="16" width="156" height="156" rx="8" fill="#274b7a"/>${flower(286, 98, 66, 5, { fill: '#e9b872', stroke: '#5b3216' })}${symLines(286, 98, 76, 5).replaceAll('#d6336c', '#fff')}`, 'Left: a square tile with a 4-petal flower and 4 lines of symmetry. Right: a batik flower with 5 petals and 5 lines of symmetry.');

// colour grid. cells: 'r,c' (0-based). vline / hline: draw a symmetry line through the middle
export function grid(rows, cols, cells, { s = 34, v = true, h = false, names = false, ghost = [] } = {}) {
  const x0 = names ? 30 : 10, y0 = names ? 30 : 12, W = x0 + cols * s + 10, H = y0 + rows * s + 12; let g = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const k = r + ',' + c; g += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="${cells.includes(k) ? '#0f9d94' : ghost.includes(k) ? '#ffc94a' : '#fff'}" stroke="#9aa7bd" stroke-width="1.5"/>`; }
  if (names) { for (let c = 0; c < cols; c++) g += T(x0 + (c + .5) * s, 21, c + 1, { size: 15 }); for (let r = 0; r < rows; r++) g += T(15, y0 + (r + .5) * s + 5, 'ABCDEFGH'[r], { size: 15 }); }
  if (v) g += `<path d="M${x0 + cols * s / 2} ${y0 - 9} V${y0 + rows * s + 9}" stroke="#d6336c" stroke-width="4" stroke-dasharray="9 6"/>`;
  if (h) g += `<path d="M${x0 - 8} ${y0 + rows * s / 2} H${x0 + cols * s + 8}" stroke="#d6336c" stroke-width="4" stroke-dasharray="9 6"/>`;
  const nm = k => { const [r, c] = k.split(',').map(Number); return `row ${r + 1} column ${c + 1}`; };
  return svg(`0 0 ${W} ${H}`, g, `A grid of ${rows} rows and ${cols} columns with ${v && h ? 'a vertical and a horizontal line' : 'a vertical line'} of symmetry through the middle. Coloured squares: ${cells.map(nm).join('; ')}.${ghost.length ? ' Squares added: ' + ghost.map(nm).join('; ') + '.' : ''}`, `style="max-width:${W}px"`);
}
export const D_CELLS = ['0,2', '1,1', '1,2', '2,0', '2,2', '3,1', '4,2', '1,3', '2,5'];
export const G_CELLS = ['0,0', '0,2', '1,1', '2,2', '4,4', '5,3'];
const reflect = (cells, n, both) => { const S = new Set(cells); let k; do { k = S.size; for (const x of [...S]) { const [r, c] = x.split(',').map(Number); S.add(`${r},${n - 1 - c}`); if (both) S.add(`${n - 1 - r},${c}`); } } while (S.size > k); return [...S].filter(x => !cells.includes(x)); };

const opt = (g, label) => svg('0 0 120 100', g, label, 'style="width:120px;max-width:100%;display:block"');
const L3 = {
  id: 'L3',
  title: 'Symmetry in Our Traditions',
  intro: 'A kolam at a doorway, a red paper-cut on a window, a Peranakan tile, a batik flower. Families in Singapore have made beautiful patterns for generations, and many of them share one secret: <b>symmetry</b>.',
  skills: ['Find lines of symmetry', 'Test by folding', 'Complete a symmetrical pattern'],
  img: { src: 'img/p4/l3-banner.webp', alt: 'A Peranakan shophouse with patterned tiles, a kolam on the floor in front, a length of batik and a red paper-cut on a shutter' },
  explore: {
    setup: 'It is Racial Harmony Day. At the craft tables in the school hall, Wei Ming tries <b>paper-cutting</b>, Arjun makes a <b>kolam</b>, Aisyah paints <b>batik</b> and Chloe paints a <b>Peranakan-style tile</b>. What do their patterns have in common?',
    img: { src: 'img/p4/l3-explore.webp', alt: 'Four friends at a craft table: Arjun makes a kolam, Aisyah paints batik, Wei Ming unfolds a red paper-cut and Chloe paints a tile' },
    steps: [
      { who: 'weiming', mood: 'happy', text: 'I folded the paper once, cut a shape and opened it. The left side matches the right side exactly!', art: paperCut },
      { who: 'leo', mood: 'teach', text: 'The fold is a <b>line of symmetry</b>. When you fold along it, one half fits <b>exactly</b> on top of the other half.' },
      { who: 'arjun', text: 'My grandmother draws a kolam at our door with rice flour. She starts with dots, then draws loops around them. I can fold this one in <b>4</b> ways.', art: () => kolam(true) },
      { who: 'chloe', text: 'My tile has <b>4</b> lines of symmetry too. Aisyah\'s batik flower has 5 equal petals and <b>5</b> lines. Each line goes through a petal and the gap opposite it.', art: pair },
      { who: 'aisyah', mood: 'think', text: 'This pinwheel looks the same when I turn it. Does it have lines of symmetry as well?', art: () => box(160, 160, pinwheel(80, 80, 70), 'A pinwheel with 4 blades that all lean the same way') },
      { who: 'leo', mood: 'teach', text: 'Try folding it! The blades lean the same way, so they never land on each other. It has <b>no</b> line of symmetry. Looking neat is not enough. Do the fold test.' },
      { who: 'arjun', mood: 'happy', text: 'To finish half a pattern, count the squares from each part to the line. Its partner is the <b>same distance</b> on the other side.', art: () => grid(4, 6, ['0,2', '1,1', '1,2', '2,0', '3,2'], { ghost: ['0,3', '1,4', '1,3', '2,5', '3,3'] }) },
    ],
  },
  keys: [
    { title: 'Line of symmetry', text: 'A line that cuts a figure into two halves that match exactly when you fold along it.' },
    { title: 'Fold test', text: 'If the halves do not land exactly on each other, the line is not a line of symmetry.' },
    { title: 'There can be many', text: 'A figure can have 0, 1, 2 or more lines of symmetry. Turn the page and look again.' },
    { title: 'Same distance', text: 'Matching points are the same distance from the line, on opposite sides.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Aisyah paints a batik flower with <b>6</b> equal petals. How many lines of symmetry does the flower have?', art: box(170, 170, `<rect width="170" height="170" rx="10" fill="#274b7a"/>${flower(85, 85, 74, 6, { fill: '#e9b872', stroke: '#5b3216' })}`, 'A batik flower with 6 equal petals'),
      template: '{0} lines', blanks: [{ answer: 6 }], hint: 'Some lines go through two petals. Others go through two gaps.', solution: ['3 lines go through opposite petals.', '3 lines go through opposite gaps.', '3 + 3 = <b>6</b> lines of symmetry.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which of these figures have <b>at least one</b> line of symmetry?',
      options: [opt(`<path d="M60 6 L92 40 L60 94 L28 40Z" fill="#ffc94a" stroke="${INK}" stroke-width="2.5"/><path d="M60 6 V94 M28 40 H92" stroke="${INK}" stroke-width="1.5"/>`, 'A kite'), opt(`<path d="M34 22 H112 L86 78 H8Z" fill="#a994ff" stroke="${INK}" stroke-width="2.5"/>`, 'A parallelogram that is not a rectangle'), opt(`<rect x="12" y="22" width="96" height="56" fill="#5cc88a" stroke="${INK}" stroke-width="2.5"/>`, 'A rectangle'), opt(pinwheel(60, 50, 44), 'A pinwheel')], answer: [0, 2],
      hint: 'Imagine folding each figure. Be careful with the parallelogram.', solution: ['The kite has 1 line, from top to bottom ✓', 'The parallelogram has none: folding it makes the corners stick out ✗', 'The rectangle has 2 lines ✓', 'The pinwheel has none ✗'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Uncle Raju has a plain <b>square</b> tile and a plain <b>rectangular</b> tile that is not a square. How many lines of symmetry does each tile have?',
      template: 'Square: {0} &nbsp;&nbsp; Rectangle: {1}', blanks: [{ answer: 4, label: 'square' }, { answer: 2, label: 'rectangle' }], hint: 'Fold a sheet of paper along its diagonal. Do the corners meet?', solution: ['The square folds in half across, down and along both diagonals: <b>4</b> lines.', 'The rectangle folds only across and down: <b>2</b> lines. Its diagonals fail the fold test.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Chloe is making a tile design that is symmetrical about the dashed line. She has coloured some squares on <b>both</b> sides. How many <b>more</b> squares must she colour? Use as few as possible.', art: grid(5, 6, D_CELLS),
      template: '{0} more squares', blanks: [{ answer: 5 }], hint: 'Find the partner of every coloured square. Some partners are already coloured.', solution: ['Two squares on the right already match squares on the left.', '7 squares on the left need 7 partners. 7 − 2 = <b>5</b> more squares.', grid(5, 6, D_CELLS, { ghost: reflect(D_CELLS, 6) })] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On this grid for a cross-stitch pattern, the coloured square is in <b>column 2, row C</b>. Where is its partner across the dashed line?', art: grid(5, 8, ['2,1'], { names: true }),
      template: 'Column {0}, row {1}', blanks: [{ answer: 7, label: 'column' }, { answer: 'C', kind: 'text', size: 'sm', label: 'row' }], hint: 'The line is between columns 4 and 5. How many columns away from the line is column 2?', solution: ['Column 4 is next to the line, so column 2 is the 3rd column from it.', 'On the other side, the 3rd column is 5, 6, <b>7</b>. The row stays the same: <b>C</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'For Chinese New Year, Wei Ming folds a square of red paper in half, and then in half again the other way. He punches <b>3</b> holes through all the layers, away from the folds. How many holes are there when he opens the paper?',
      template: '{0} holes', blanks: [{ answer: 12 }], hint: 'How many layers of paper are there after two folds?', solution: ['One fold makes 2 layers. Two folds make 4 layers.', 'Each punch makes 4 holes: 3 × 4 = <b>12</b> holes.', 'The two folds are lines of symmetry of the pattern.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Arjun wants this kolam grid to be symmetrical about <b>both</b> dashed lines. What is the <b>smallest</b> number of extra squares he must colour?', art: grid(6, 6, G_CELLS, { h: true }),
      template: '{0} squares', blanks: [{ answer: 10 }], hint: 'Copy every coloured square into all four quarters. Do any land on the same square?', solution: ['Fold everything into the top left quarter. The coloured squares there are row 1 column 1, row 1 column 3, row 2 column 2 and row 3 column 3.', 'Each one needs a partner in all 4 quarters: 4 × 4 = 16 squares.', '6 are coloured already: 16 − 6 = <b>10</b> squares.', grid(6, 6, G_CELLS, { h: true, ghost: reflect(G_CELLS, 6, true) })] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Which sentences are <b>true</b>?',
      options: ['A diagonal of a rectangle is always a line of symmetry', 'A diagonal of a square is a line of symmetry', 'A plain round tray has more lines of symmetry than you can count', 'A figure that looks the same after a quarter turn always has a line of symmetry'], answer: [1, 2],
      hint: 'Test the first sentence with a long rectangle, and the last one with the pinwheel.', solution: ['A long rectangle fails the fold test along its diagonal ✗', 'The two halves of a square match along a diagonal ✓', 'Every line through the centre of a circle is a line of symmetry ✓', 'The pinwheel looks the same after a quarter turn, but it has no line of symmetry ✗'] },
    { id: 'i', level: 2, type: 'proof', think: 'create', prompt: '<b>Design your own.</b> On squared paper, make a pattern with exactly <b>2</b> lines of symmetry. You could start from something your own family makes or wears. Then ask someone at home about a pattern they remember. Describe your pattern and how you tested it.',
      placeholder: 'My pattern shows … Its lines of symmetry are … I tested it by …',
      hint: 'Draw both lines first. Design one quarter, then copy it across each line.', solution: ['I drew one line across and one line down.', 'I coloured an L shape in the top left quarter and copied it into the other quarters, at the same distance from the lines.', 'I folded along both lines and the halves matched. When I folded along a diagonal, they did not match, so there are exactly 2 lines.'],
      checklist: ['I drew both lines of symmetry', 'I tested my pattern by folding or by counting squares', 'I checked that there is no third line'] },
  ],
  adult: '<b>Syllabus link:</b> identifying symmetrical figures, finding lines of symmetry and completing a symmetrical figure are in MOE <b>P4 Geometry</b>. Two lines at once (question g) is a stretch.<br><b>About the crafts:</b> a kolam is a pattern traditionally drawn at the entrance of Tamil homes, often with rice flour. Paper-cuts are a Chinese New Year decoration. Batik is worn and made by several communities in our region, and patterned tiles are a well-known feature of Peranakan shophouses. Not every kolam or batik design is symmetrical; the ones here are simple drawings made for this page. For another example, look at the geometric patterns in songket weaving.<br><b>Common mistakes:</b> calling the diagonal of a rectangle a line of symmetry; mixing up turning and folding.<br><b>Tip:</b> take a symmetry walk in Joo Chiat, Little India, Kampong Glam or Chinatown and photograph patterns to test at home.',
};
export default { L3 };
