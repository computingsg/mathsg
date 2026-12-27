import ch1a from './ch1a.js';
import ch1b from './ch1b.js';
import ch1c from './ch1c.js';
import ch1d from './ch1d.js';
import ch2a from './ch2a.js';
import ch2b from './ch2b.js';
import ch2c from './ch2c.js';
import ch3a from './ch3a.js';
import ch3b from './ch3b.js';
import ch3c from './ch3c.js';
import ch3d from './ch3d.js';
import ch4a from './ch4a.js';
import ch4b from './ch4b.js';
import ch5a from './ch5a.js';
import ch5b from './ch5b.js';
import ch6 from './ch6.js';
import ch7a from './ch7a.js';
import ch7b from './ch7b.js';
import ch8a from './ch8a.js';
import ch8b from './ch8b.js';
import cz from './cz.js';
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch1d, ...ch2a, ...ch2b, ...ch2c, ...ch3a, ...ch3b, ...ch3c, ...ch3d, ...ch4a, ...ch4b, ...ch5a, ...ch5b, ...ch6, ...ch7a, ...ch7b, ...ch8a, ...ch8b, ...cz };

// Pictures (AI-generated, no text). Chapter banners go on each chapter's topic and method pages; investigations and the Challenge have their own scenes.
const BANNER = {
  ch1: 'Four Sec 2 classmates tie bamboo poles into a big triangular frame on a park field while Aisyah measures along the ground between the two poles',
  ch2: 'In the art room, Chloe, Arjun and Aisyah bend coloured wire into triangles beside a board decorated with ketupat and paper flowers',
  ch3: 'Wei Ming, Aisyah and Arjun arrange square and strip-shaped tiles in pink, yellow and teal on a table in the school hall',
  ch4: 'At a Charity Day stall, Chloe holds up a yellow T-shirt, Arjun drops a coin into a tin and Wei Ming writes in a notebook',
  ch5: 'On a path beside a reservoir, four Sec 2 classmates study a map with a winding route, and Wei Ming holds a compass',
  ch6: 'On the school court, Arjun and Chloe lay a tape along the longest side of a chalk right-angled triangle while Wei Ming kneels at its right angle',
  ch7: 'Aisyah folds a yellow paper corner to corner, Wei Ming measures with a ruler and Chloe holds up a pink sheet with a diagonal crease',
  ch8: 'Wei Ming points at the place where a teal line and a pink line cross on a grid on the classroom whiteboard while Aisyah and Arjun watch',
};
const CHAPTER = {
  ch1: ['s2t01', 's2t02', 's2t03', 's2M1', 's2M2', 's2M3'],
  ch2: ['s2t04', 's2t05'],
  ch3: ['s2t06', 's2t07', 's2t08', 's2t09', 's2t10', 's2M4', 's2M5'],
  ch4: ['s2t11', 's2t12', 's2t13'],
  ch5: ['s2t14', 's2t15'],
  ch6: ['s2t16', 's2t17'],
  ch7: ['s2t18', 's2t19', 's2t20', 's2M6', 's2M7'],
  ch8: ['s2t21', 's2t22', 's2t23', 's2t24', 's2t25', 's2t26', 's2M8'],
};
const SCENE = {
  s2E1: ['e1', 'A schoolmaster in 1840 writes a letter by candlelight, beside a sketch of a triangle with a line drawn from each of its two bottom corners to the opposite side'],
  s2E2: ['e2', 'Cubes in four stacks on a sunny desk, like stairs going up: 1 teal, 2 yellow, 3 pink and 4 blue, beside a pencil and a notebook'],
  s2E3: ['e3', 'In the school library, Aisyah works something out on paper while Arjun holds up a card with a padlock beside a laptop'],
  s2E4: ['e4', 'A pink paper butterfly, a white paper snowflake, and a row of seven cards: teal, yellow, pink, blue, pink, yellow, teal'],
  s2E5: ['e5', 'A long pink rectangle and a teal square cut from card, side by side on a wooden desk with a pencil and scissors'],
  s2CZ: ['cz', 'Four Sec 2 classmates sit around a table in a garden near the MRT track and puzzle over a big triangle made of small coloured triangle tiles'],
};
for (const [ch, ids] of Object.entries(CHAPTER)) for (const id of ids) if (BANNER[ch] && RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s2/${ch}.webp?v=3`, alt: BANNER[ch] };
for (const [id, [f, alt]] of Object.entries(SCENE)) if (RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s2/${f}.webp?v=3`, alt };

// Keep each list in rising difficulty (stable), with the exam-style band last.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
for (const t of Object.values(RAW)) {
  (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
  t.practice = byLevel(t.practice || []);
}
export const TOPICS = RAW;
