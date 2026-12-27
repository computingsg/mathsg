import ch1a from './ch1a.js';
import ch1b from './ch1b.js';
import ch1c from './ch1c.js';
import ch2a from './ch2a.js';
import ch2b from './ch2b.js';
import ch2c from './ch2c.js';
import ch2d from './ch2d.js';
import ch2e from './ch2e.js';
import ch3a from './ch3a.js';
import ch3b from './ch3b.js';
import ch3c from './ch3c.js';
import ch3d from './ch3d.js';
import ch4 from './ch4.js';
import ch5a from './ch5a.js';
import ch5b from './ch5b.js';
import ch5c from './ch5c.js';
import ch5d from './ch5d.js';
import ch5e from './ch5e.js';
import ch6a from './ch6a.js';
import ch6b from './ch6b.js';
import ch6c from './ch6c.js';
import ch6d from './ch6d.js';
import ch6e from './ch6e.js';
import ch6f from './ch6f.js';
import ch6g from './ch6g.js';
import ch7a from './ch7a.js';
import ch7b from './ch7b.js';
import ch7c from './ch7c.js';
import ch7d from './ch7d.js';
import ch7e from './ch7e.js';
import ch8a from './ch8a.js';
import ch8b from './ch8b.js';
import ch8c from './ch8c.js';
import ch8d from './ch8d.js';
import ch8e from './ch8e.js';
import cz from './cz.js';
const RAW = { ...ch1a, ...ch1b, ...ch1c, ...ch2a, ...ch2b, ...ch2c, ...ch2d, ...ch2e, ...ch3a, ...ch3b, ...ch3c, ...ch3d, ...ch4, ...ch5a, ...ch5b, ...ch5c, ...ch5d, ...ch5e, ...ch6a, ...ch6b, ...ch6c, ...ch6d, ...ch6e, ...ch6f, ...ch6g, ...ch7a, ...ch7b, ...ch7c, ...ch7d, ...ch7e, ...ch8a, ...ch8b, ...ch8c, ...ch8d, ...ch8e, ...cz };

// Pictures (AI-generated, no text). Chapter banners go on each chapter's topic and method pages; investigations and the Challenge have their own scenes.
const BANNER = {
  ch1: 'In a community garden beside HDB blocks, Arjun and Chloe mark out a rectangular vegetable bed with four stakes and string while Aisyah brings seedlings',
  ch2: 'A bottle rocket climbs along a curved path over the school field while three Sec 3 classmates look up and cheer',
  ch3: 'Three Sec 3 classmates pack a Teachers\' Day basket of fruit; Chloe ties the ribbon, Wei Ming adds an orange and Aisyah makes a card',
  ch4: 'Arjun turns a teal triangle about one pinned corner on a sheet of paper while Chloe traces its new position in pink',
  ch5: 'On the school stage, Chloe and Arjun measure along the floor in front of a round bamboo gate whose bottom is cut off flat, and Aisyah brings a flower',
  ch6: 'In a dim classroom, Wei Ming pushes a projector on a trolley while Chloe measures the distance to the screen along the floor',
  ch7: 'On a field, Wei Ming looks up through an angle measurer, Aisyah takes notes and Arjun lays a tape on the grass, with an HDB block behind',
  ch8: 'At a camp beside a reservoir, four Sec 3 classmates stand at a table with a map and a compass, with a tent, kayaks and a climbing tower behind them',
};
const CHAPTER = {
  ch1: ['s3t01', 's3t02', 's3t03'],
  ch2: ['s3t04', 's3t05', 's3t06', 's3t07'],
  ch3: ['s3t08', 's3t09', 's3t10', 's3M1'],
  ch4: ['s3M2', 's3M3'],
  ch5: ['s3t11', 's3t12', 's3t13', 's3t14'],
  ch6: ['s3t15', 's3t16', 's3t17', 's3M4', 's3M5', 's3M6'],
  ch7: ['s3t18', 's3t19', 's3t20'],
  ch8: ['s3t21', 's3t22', 's3t23', 's3t24', 's3t25'],
};
const SCENE = {
  s3E1: ['e1', 'Beside a pedestrian crossing, Wei Ming holds a stopwatch and Aisyah writes on a clipboard while two cars wait at the red light'],
  s3E2: ['e2', 'Arjun runs across the school football field to shoot at the goal, which is ahead of him and to the left'],
  s3E3: ['e3', 'A circle on white paper with a four-sided shape inside it: all four corners are on the circle and both diagonals are drawn, with a pair of compasses beside it'],
  s3E4: ['e4', 'In the sun, Chloe points up at the long ledges that shade the classroom windows while Wei Ming sketches on a clipboard'],
  s3E5: ['e5', 'A pink triangle pinned inside a circle, with all three corners on the circle, beside a pair of compasses, a ruler and a notebook'],
  s3CZ: ['cz', 'At a desk by a window at night, Wei Ming thinks about a paper pentagon and two overlapping paper circles, with a pair of compasses beside them'],
};
for (const [ch, ids] of Object.entries(CHAPTER)) for (const id of ids) if (BANNER[ch] && RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s3/${ch}.webp?v=3`, alt: BANNER[ch] };
for (const [id, [f, alt]] of Object.entries(SCENE)) if (RAW[id] && !RAW[id].img) RAW[id].img = { src: `img/s3/${f}.webp?v=3`, alt };

// Keep each list in rising difficulty (stable), with the exam-style band last.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
for (const t of Object.values(RAW)) {
  (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
  t.practice = byLevel(t.practice || []);
}
export const TOPICS = RAW;
