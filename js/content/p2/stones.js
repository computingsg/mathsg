// P2 Maths in Life: equal groups, ways to make 4 and a picture graph with five stones. Original content, Singapore context.
// The first four steps of the game follow NLB Infopedia, "Five stones". In step 3 the picks are 3 and 1, in either order.
import { svg, INK } from './draw.js';
import { pictureGraph } from '../graphs.js';

const COL = ['#ff8a7a', '#ffc94a', '#5cc88a', '#6db8ff', '#a994ff'];
const bag = (x, y, c) => `<path d="M${x} ${y - 17} L${x + 19} ${y + 11} L${x - 3} ${y + 17} L${x - 19} ${y + 8}Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M${x} ${y - 17} L${x - 3} ${y + 17}" stroke="${INK}" stroke-width="1.6"/>`;
// groups of stones picked up on each toss, with rings; the tossed stone is above
function picks(groups, label) {
  let x = 12, g = '', k = 1;
  groups.forEach(n => { const w = n * 46 + 8; g += `<rect x="${x}" y="70" width="${w}" height="52" rx="24" fill="#fff4d1" stroke="#b27700" stroke-width="2.4" stroke-dasharray="6 4"/>`; for (let i = 0; i < n; i++) g += bag(x + 27 + i * 46, 96, COL[k++ % 5]); x += w + 12; });
  const mid = x / 2; g += bag(mid, 26, COL[0]) + `<path d="M${mid + 30} 48 V14 m-6 8 l6 -8 l6 8" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  return svg(`0 0 ${x} 130`, g, label, `style="max-width:${x * 1.2}px"`);
}

const L7 = {
  id: 'p2L7',
  title: 'Five Stones: Pick Up 4',
  intro: 'You need only <b>five small bags</b> of beans or rice to play <b>five stones</b>. Toss one up, pick up the others, and catch it before it lands. Each step of the game groups the stones in a new way!',
  skills: ['Make equal groups', 'Find all the ways to make 4', 'Read a picture graph'],
  img: { src: 'img/p2/l7-banner.webp', alt: 'Aisyah plays five stones at an HDB void deck: one small cloth bag is in the air and four are on the floor, while Chloe and Arjun cheer' },
  explore: {
    setup: 'Aisyah teaches Chloe to play. One stone goes <b>up</b>, so <b>4</b> stones stay on the floor. Each time she tosses the stone, Aisyah must pick up some of the 4 and then catch it. In <b>Step 1</b> she picks up 1 each time. In <b>Step 2</b> she picks up 2 each time. How many tosses does each step need?',
    img: { src: 'img/p2/l7-explore.webp', alt: 'Aisyah shows Chloe some small pyramid-shaped cloth bags in her open hand' },
    steps: [
      { who: 'aisyah', text: 'Step 1: I pick up <b>1</b> stone on each toss. 4 stones, so <b>4 tosses</b>.', art: () => picks([1, 1, 1, 1], 'One stone in the air. The 4 stones on the floor are picked up in 4 groups of 1.') },
      { who: 'chloe', mood: 'think', text: 'Step 2: I pick up <b>2</b> each time. How many groups of 2 are there in 4?', art: () => picks([2, 2], 'One stone in the air. The 4 stones on the floor are picked up in 2 groups of 2.') },
      { who: 'leo', mood: 'teach', text: '4 ÷ 2 = <b>2 tosses</b>. Bigger groups mean fewer tosses, but each pick-up is harder!' },
      { who: 'arjun', mood: 'think', text: 'In Step 3 you pick up <b>3</b>. But 4 is not in the 3 times table.', art: () => picks([3, 1], 'One stone in the air. The 4 stones on the floor are picked up as a group of 3 and a group of 1.') },
      { who: 'leo', mood: 'teach', text: 'Right! One group of 3 leaves <b>1</b> stone. So you pick up <b>3 and 1</b>. You may also pick up 1 first and then 3.' },
      { who: 'chloe', mood: 'happy', text: 'And Step 4 is all <b>4</b> in one go. Just 1 toss!', art: () => picks([4], 'One stone in the air. All 4 stones on the floor are picked up in 1 group.') },
    ],
  },
  keys: [
    { title: 'One is in the air', text: '5 stones − 1 in the air = 4 on the floor.' },
    { title: 'Tosses', text: 'Stones on the floor ÷ stones in each group = number of tosses.' },
    { title: 'Left over', text: 'If some stones are left over, you need one more toss for them.' },
    { title: 'Check the key', text: 'In a picture graph, find out how much one picture stands for.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'One set has <b>5</b> stones. Wei Ming buys <b>3</b> sets for his class games corner. How many stones is that?',
      template: '{0} stones', blanks: [{ answer: 15 }], hint: '3 groups of 5.', solution: ['3 × 5 = <b>15</b> stones.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'There are <b>4</b> stones on the floor. Which ways pick up <b>all 4</b> in exactly <b>2 tosses</b>?',
      options: ['2 and 2', '3 and 1', '1 and 1', '3 and 2'], answer: [0, 1], hint: 'The two numbers must add up to 4.', solution: ['2 + 2 = 4 ✓ and 3 + 1 = 4 ✓', '1 + 1 = 2 leaves two stones on the floor. 3 + 2 = 5 is too many.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Aisyah shares <b>40</b> saga seeds equally to fill <b>5</b> cloth bags. How many seeds go into each bag?',
      template: '{0} seeds', blanks: [{ answer: 8 }], hint: '5 × ? = 40.', solution: ['40 ÷ 5 = <b>8</b> seeds.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Chloe plays Steps 1, 2, 3 and 4 with no mistakes. How many tosses does she make altogether?',
      template: 'Step 1: {0} &nbsp; Step 2: {1} &nbsp; Step 3: {2} &nbsp; Step 4: {3}<br>Altogether: {4} tosses', blanks: [{ answer: 4, label: 'Step 1' }, { answer: 2, label: 'Step 2' }, { answer: 2, label: 'Step 3' }, { answer: 1, label: 'Step 4' }, { answer: 9, label: 'altogether' }],
      hint: 'In Step 3 she picks up 3 and 1.', solution: ['Step 1: 4 tosses. Step 2: 2 tosses. Step 3: 2 tosses. Step 4: 1 toss.', '4 + 2 + 2 + 1 = <b>9</b> tosses.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Grandma sews each stone like a tiny pyramid. It has <b>4</b> faces, and every face is a triangle. How many triangles are there on a set of <b>5</b> stones?',
      template: '{0} triangles', blanks: [{ answer: 20 }], hint: '5 groups of 4.', solution: ['5 × 4 = <b>20</b> triangles.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The friends made a <b>picture graph</b> of the points they scored in a week.', art: pictureGraph([['Aisyah', 4], ['Wei Ming', 3], ['Arjun', 5], ['Chloe', 2]], { each: 2, title: 'Five stones points', unit: 'points' }),
      template: 'Aisyah: {0} points<br>Arjun has {1} more points than Chloe.<br>Altogether: {2} points', blanks: [{ answer: 8, label: 'Aisyah' }, { answer: 6, label: 'how many more' }, { answer: 28, label: 'altogether' }],
      hint: 'Each picture is worth 2 points, not 1.', solution: ['Aisyah: 4 × 2 = <b>8</b> points.', 'Arjun has 3 more pictures than Chloe: 3 × 2 = <b>6</b> points.', '4 + 3 + 5 + 2 = 14 pictures, and 14 × 2 = <b>28</b> points.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Arjun invents "<b>ten stones</b>". One stone goes up and <b>9</b> stay on the floor. He picks up <b>2</b> on each toss until he cannot. Then he picks up what is left. How many tosses does he need?',
      template: '{0} tosses', blanks: [{ answer: 5 }], hint: 'Count in twos: 2, 4, 6, 8. What is left?', solution: ['4 tosses pick up 4 × 2 = 8 stones.', '1 stone is left, so he needs 1 more toss: <b>5</b> tosses.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Make up your own step! You may pick up the <b>4</b> stones in any groups, and the <b>order matters</b>: "3 then 1" is different from "1 then 3". How many different ways are there?',
      template: '{0} ways', blanks: [{ answer: 8 }], hint: 'Make a neat list. Start with 1 toss, then 2 tosses, then 3, then 4.', solution: ['<b>1 toss:</b> 4', '<b>2 tosses:</b> 1 + 3, 2 + 2, 3 + 1', '<b>3 tosses:</b> 1 + 1 + 2, 1 + 2 + 1, 2 + 1 + 1', '<b>4 tosses:</b> 1 + 1 + 1 + 1', '1 + 3 + 3 + 1 = <b>8</b> ways.'] },
    { id: 'i', level: 2, type: 'proof', think: 'create', prompt: '<b>Play and record!</b> Play five stones with 2 or 3 people. Use small bags of rice or beans, or scrunched-up paper balls. Count the points each person scores. Draw a picture graph where each picture stands for <b>2</b> points.',
      placeholder: 'I played with … Our points were … One picture stands for …',
      hint: 'If someone has an odd number of points, you can draw half a picture.', solution: ['<b>Points:</b> me 6, my sister 4, my aunt 9.', '<b>Pictures:</b> me 3, my sister 2, my aunt 4 and a half.', '<b>I learnt:</b> my aunt played this at school every day, so she is very fast!'],
      checklist: ['My graph has a title and names', 'I wrote how many points one picture stands for', 'My pictures match the points'] },
  ],
  adult: '<b>Syllabus link:</b> equal groups, the 2, 3, 4 and 5 times tables, and picture graphs with scales are in MOE <b>P2</b>. Leftovers (question g) and listing every way (question h) are a stretch.<br><b>About the game:</b> we use only the first four steps. The full game has eight steps and one point for each full set, and families play it in different ways. In questions (f) and (i), children can agree on their own way to score. The scores are made up. Source: <a href="https://eresources.nlb.gov.sg/infopedia/articles/SIP_194_2005-01-07.html" target="_blank" rel="noopener">NLB Infopedia</a>.<br><b>Safety:</b> small bags and loose beans are not for children under 3.<br><b>Common mistakes:</b> dividing 5 stones instead of 4; counting pictures without using the key.<br><b>Tip:</b> while you play, ask "How many are left on the floor?"',
};
export default { p2L7: L7 };
