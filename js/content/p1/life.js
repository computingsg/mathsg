// P1 Maths in Life: counting on and planning ahead with congkak. Original content, Singapore context.
// Rules used: 7 holes a side, 7 seeds a hole, own house on the left, play clockwise (NLB Infopedia, "Congkak").
import { svg, T, INK } from './draw.js';

// A congkak board seen from my side. mine[0] is hole 1, next to my house on the left. null draws "?".
function board(mine, { friend = null, house = 0, friendHouse = 0, hl = [], label } = {}) {
  const X = i => 92 + i * 38, seed = (x, y) => `<circle cx="${x}" cy="${y}" r="2.9" fill="#fff8e6" stroke="${INK}" stroke-width="1"/>`;
  const SPOTS = [[0, 0], [-7, -5], [7, 5], [-7, 5], [7, -5], [0, -9], [0, 9], [-10, 0], [10, 0]];
  const ORDER = { 1: [0], 2: [1, 2], 3: [0, 1, 2], 4: [1, 2, 3, 4], 5: [0, 1, 2, 3, 4], 6: [1, 2, 3, 4, 5, 6], 7: [0, 1, 2, 3, 4, 5, 6] };
  const hole = (x, y, n, on) => `<circle cx="${x}" cy="${y}" r="16.5" fill="${on ? '#ffd23f' : '#8a5a33'}" stroke="${INK}" stroke-width="1.6"/>` + (ORDER[n] || []).map(k => seed(x + SPOTS[k][0], y + SPOTS[k][1])).join('');
  const store = (x, n, name) => `<ellipse cx="${x}" cy="76" rx="25" ry="33" fill="#8a5a33" stroke="${INK}" stroke-width="1.6"/>` + T(x, 83, n === null ? '?' : n, { size: 18, fill: '#fff' }) + T(x, 135, name, { size: 11 });
  let g = `<rect x="6" y="28" width="420" height="96" rx="46" fill="#d99a5b" stroke="${INK}" stroke-width="2"/>` + store(42, house, 'my house') + store(390, friendHouse, 'friend\'s house');
  mine.forEach((n, i) => { g += hole(X(i), 99, n, hl.includes(i + 1)) + T(X(i), 135, i + 1, { size: 12, weight: 700 }); });
  (friend || Array(7).fill(0)).forEach((n, i) => { g += hole(X(i), 53, n, false); });
  g += T(206, 18, 'friend\'s holes', { size: 11 }) + T(206, 152, 'my holes', { size: 11 });
  return svg('0 0 432 158', g, label, 'style="max-width:480px"');
}
const S7 = Array(7).fill(7);

const L5 = {
  id: 'p1L5',
  title: 'Congkak: Count and Plan',
  intro: '<b>Congkak</b> is a game that children in Singapore have played for a very long time. You pick up seeds from a hole and drop them <b>one by one</b>. Good players do not guess. They <b>count</b> first!',
  skills: ['Count on one by one', 'Add groups of 7', 'Plan a move'],
  img: { src: 'img/p1/l5-banner.webp', alt: 'A grandmother and a girl play congkak on a mat at an HDB void deck while two boys watch' },
  explore: {
    setup: 'Aisyah plays congkak with her grandmother, <b>Nenek</b>. Her own house is on the <b>left</b>. She picks up all the seeds in one hole and drops one seed in each hole, moving towards her house. If her <b>last</b> seed lands in her house, she gets <b>another turn</b>. Which hole should she pick?',
    img: { src: 'img/p1/l5-explore.webp', alt: 'Aisyah holds a few shells above a wooden congkak board and thinks, while her grandmother smiles beside her' },
    art: () => board([2, 4, 3, 1, 5, 0, 2], { friend: [3, 1, 4, 2, 0, 5, 1], label: 'Congkak board. My holes 1 to 7 hold 2, 4, 3, 1, 5, 0 and 2 seeds. Hole 1 is next to my house.' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Hole 5 has the most seeds. Should I pick that one?' },
      { who: 'leo', mood: 'teach', text: 'Count the drops first. From <b>hole 3</b>, one seed goes into hole 2, one into hole 1 and one into your house. That is <b>3 drops</b> to reach the house.' },
      { who: 'aisyah', mood: 'happy', text: 'Hole 3 has <b>3 seeds</b>! So my last seed lands in my house.' },
      { who: 'arjun', mood: 'think', text: 'What about hole 5? It is 5 drops away, and it has 5 seeds. That works too!' },
      { who: 'leo', mood: 'teach', text: 'Yes! The secret is: <b>the number of seeds is the same as the hole number</b>. Hole 1 needs 1 seed, hole 2 needs 2 seeds, and so on.' },
      { who: 'aisyah', text: 'Hole 2 has 4 seeds. That is too many. The last seeds would go into Nenek\'s holes.' },
    ],
  },
  keys: [
    { title: 'One seed, one hole', text: 'Drop one seed each time. Do not skip a hole.' },
    { title: 'Your house counts', text: 'Drop one seed in your own house as you pass it.' },
    { title: 'Match the numbers', text: 'Seeds in the hole = hole number. Then the last seed lands in your house.' },
    { title: 'Count at the end', text: 'The player with more seeds in the house wins.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'At the start, every hole has <b>7</b> seeds. How many seeds are in <b>2</b> holes?', art: board(S7, { friend: S7, hl: [1, 2], label: 'Congkak board at the start with 7 seeds in every hole. Holes 1 and 2 are yellow.' }),
      template: '{0} seeds', blanks: [{ answer: 14 }], hint: 'Add 7 and 7.', solution: ['7 + 7 = <b>14</b> seeds.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'It is your turn. Which hole makes your <b>last</b> seed land in your house?', art: board([3, 2, 5, 1, 3, 2, 4], { friend: [1, 4, 0, 2, 6, 1, 3], label: 'Congkak board. My holes 1 to 7 hold 3, 2, 5, 1, 3, 2 and 4 seeds.' }),
      options: ['Hole 1', 'Hole 2', 'Hole 3', 'Hole 4'], answer: 1, hint: 'Look for a hole where the number of seeds is the same as the hole number.', solution: ['Hole 2 has 2 seeds.', 'One goes into hole 1 and the last one goes into your house: <b>hole 2</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Chloe has <b>23</b> seeds in her house. In her next turns she drops <b>4</b> more seeds into it. How many seeds are in her house now?',
      template: '{0} seeds', blanks: [{ answer: 27 }], hint: 'Count on from 23.', solution: ['24, 25, 26, 27.', '23 + 4 = <b>27</b> seeds.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Wei Ming picks up all <b>6</b> seeds from <b>hole 4</b>. After his house, he goes on into his friend\'s holes. How many seeds go into his house? How many go into his friend\'s holes?', art: board([0, 0, 0, 6, 0, 0, 0], { hl: [4], label: 'Congkak board. Hole 4 is yellow and holds 6 seeds.' }),
      template: 'His house: {0}<br>His friend\'s holes: {1}', blanks: [{ answer: 1, label: 'his house' }, { answer: 2, label: 'friend\'s holes' }], hint: 'Point to each hole as you drop: hole 3, hole 2, hole 1, house, …', solution: ['Holes 3, 2 and 1 take 3 seeds. His house takes <b>1</b>.', '6 − 4 = <b>2</b> seeds are left for his friend\'s holes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Arjun has a small board with <b>20</b> seeds. There are <b>8</b> seeds in his house and <b>7</b> in his sister\'s house. How many seeds are still in the holes?',
      template: '{0} seeds', blanks: [{ answer: 5 }], hint: 'First add the seeds in the two houses.', solution: ['8 + 7 = 15.', '20 − 15 = <b>5</b> seeds.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Each player starts with <b>7</b> holes of <b>7</b> seeds. How many seeds is that for <b>one</b> player?', art: board(S7, { friend: S7, hl: [1, 2, 3, 4, 5, 6, 7], label: 'Congkak board at the start with 7 seeds in every hole. All my 7 holes are yellow.' }),
      template: '7 + 7 + 7 + 7 + 7 + 7 + 7 = {0}', blanks: [{ answer: 49 }], hint: 'Make pairs: 7 + 7 = 14.', solution: ['14 + 14 + 14 = 42.', '42 + 7 = <b>49</b> seeds.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'All <b>98</b> seeds are now in the two houses. Aisyah has <b>52</b>. Nenek has the rest. How many does Nenek have? How many more does Aisyah have?',
      template: 'Nenek: {0}<br>Aisyah has {1} more', blanks: [{ answer: 46, label: 'Nenek' }, { answer: 6, label: 'how many more' }], hint: 'Take 52 away from 98 first.', solution: ['98 − 52 = <b>46</b>.', '52 − 46 = <b>6</b> more. Aisyah wins!'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'You have <b>1</b> seed in hole 1 and <b>2</b> seeds in hole 2. You get another turn each time your last seed lands in your house. Which hole should you pick <b>first</b> to get all 3 seeds into your house?', art: board([1, 2, 0, 0, 0, 0, 0], { label: 'Congkak board. Hole 1 holds 1 seed and hole 2 holds 2 seeds. My other holes are empty.' }),
      options: ['Hole 1', 'Hole 2', 'It does not matter'], answer: 0, hint: 'Try both ways with real coins or buttons.', solution: ['<b>Hole 1 first:</b> 1 seed in the house. Then hole 2: 1 seed in hole 1 and 1 in the house. Then hole 1 again: 1 more. All <b>3</b> are home.', '<b>Hole 2 first:</b> now hole 1 has 2 seeds, so the last one goes past your house into your friend\'s hole.'] },
    { id: 'i', level: 2, type: 'proof', think: 'create', prompt: '<b>Play it!</b> Make a small congkak board with an egg tray, two cups and some buttons. Play with someone at home. Ask an older person what games they played when they were young. Draw or write what you found out.',
      placeholder: 'I played with … We used … buttons. My best move was …',
      hint: 'Start with 3 or 4 buttons in each hole.', solution: ['<b>My board:</b> 5 holes each, 3 buttons in every hole. That is 15 buttons each.', '<b>My best move:</b> hole 3 had 3 buttons, so my last button landed in my house.', '<b>I found out:</b> my grandfather played marbles and five stones at the void deck.'],
      checklist: ['I put the same number of buttons in every hole', 'I counted before I moved', 'I asked someone about the games they played'] },
  ],
  adult: '<b>Syllabus link:</b> counting on, addition and subtraction within 100 are in MOE <b>P1 Whole Numbers</b>. Question (h) is a planning challenge.<br><b>About the game:</b> congkak belongs to a family of games played across Southeast Asia, and it is loved by Malay and Peranakan families in Singapore. Boards and rules differ between families. Here each side has 7 holes of 7 seeds, players move clockwise, and each house is on the player\'s left. We left out the rule for capturing seeds. Source: <a href="https://eresources.nlb.gov.sg/infopedia/articles/SIP_1733_2010-11-26.html" target="_blank" rel="noopener">NLB Infopedia</a>.<br><b>Words:</b> <i>Nenek</i> is Malay for grandmother.<br><b>Common mistakes:</b> dropping a seed back into the hole just emptied; forgetting to drop one in the house.<br><b>Tip:</b> ask "Where will your last seed land?" before every move.',
};
export default { p1L5: L5 };
