// P3 Maths in Life: bar graphs from a class survey of hawker dishes. Original content, Singapore context.
import { barGraph } from '../charts.js';

const VOTES = [['Chicken|rice', 10], ['Roti|prata', 8], ['Nasi|lemak', 6], ['Laksa', 4]];
const tally = n => '<span style="letter-spacing:2px;white-space:nowrap">' + '<s>||||</s> '.repeat(Math.floor(n / 5)) + '|'.repeat(n % 5) + '</span>';
const table = () => `<table class="tbl"><tr><th>Dish</th><th>Tally</th><th>Pupils</th></tr>${VOTES.map(([d, n]) => `<tr><td>${d.replace('|', ' ')}</td><td>${tally(n)}</td><td>${n}</td></tr>`).join('')}</table>`;
const graph = () => barGraph(VOTES, { step: 2, max: 12, title: 'Our favourite hawker dishes', yLabel: 'Number of pupils' });

const L5 = {
  id: 'p3L5',
  title: 'Our Favourite Hawker Dishes',
  intro: 'Which hawker dish does your class love most? Don\'t guess: <b>ask, count and draw</b>! A <b>bar graph</b> turns a long list of answers into a picture you can read at a glance.',
  skills: ['Collect data', 'Draw and read a bar graph', 'Ask what the data can tell us'],
  img: { src: 'img/p3/l5-banner.webp', alt: 'Wei Ming, Aisyah, Arjun and Chloe sit at a round table in a busy hawker centre with plates of local food, while stallholders cook behind them' },
  explore: {
    setup: 'Mrs Pillai\'s class is planning a food trail to a hawker centre. Aisyah asks all <b>28</b> pupils, "Which <b>one</b> of these four dishes do you like best?" How can she show the answers so that everyone can compare them quickly?',
    img: { src: 'img/p3/l5-explore.webp', alt: 'Aisyah holds a clipboard and asks two classmates a question, while Chloe stacks plain blocks into columns of different heights on a desk' },
    steps: [
      { who: 'aisyah', text: 'I made one mark for each pupil and crossed every fifth mark. That is a <b>tally</b>. It makes counting in fives easy.', art: table },
      { who: 'arjun', mood: 'think', text: 'The table is correct, but I have to read every number to compare the dishes.' },
      { who: 'leo', mood: 'teach', text: 'Draw a <b>bar graph</b>. Give each dish one bar. The taller the bar, the more pupils chose it. All the bars start from 0 and have the same width.', art: graph },
      { who: 'chloe', text: 'The numbers on the side go up in <b>2s</b>. That is the <b>scale</b>. From the top of the roti prata bar I go straight across and read 8.' },
      { who: 'weiming', mood: 'think', text: 'What if 5 pupils had chosen laksa? There is no 5 on the scale.' },
      { who: 'leo', mood: 'teach', text: 'Then the bar would stop <b>halfway</b> between 4 and 6. Always look at how much each step stands for.' },
      { who: 'aisyah', mood: 'happy', text: 'Check: 10 + 8 + 6 + 4 = <b>28</b>. Everyone was counted once. Chicken rice wins in our class!' },
      { who: 'leo', mood: 'happy', text: 'In <b>our class</b>, yes. Another class may choose differently, so we cannot say what all of Singapore likes best.' },
    ],
  },
  keys: [
    { title: 'Title and labels', text: 'They tell you what the graph is about and what each bar stands for.' },
    { title: 'Check the scale', text: 'Find out how much one step is worth. The steps must be equal.' },
    { title: 'Read the top', text: 'Go straight across from the top of the bar to the scale. Halfway up a step means half of that step.' },
    { title: 'Who was asked?', text: 'A graph only tells you about the people or things that were counted.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Look at Aisyah\'s bar graph.', art: graph(),
      template: 'Pupils who chose roti prata: {0}<br>How many <b>more</b> chose chicken rice than laksa? {1}', blanks: [{ answer: 8, label: 'roti prata' }, { answer: 6, label: 'how many more' }],
      hint: 'Go straight across from the top of each bar. For "how many more", subtract.', solution: ['The roti prata bar reaches <b>8</b>.', 'Chicken rice 10, laksa 4: 10 − 4 = <b>6</b> more pupils.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Wei Ming draws a graph of the kueh sold at a school bake sale. Going up the side, he writes the numbers <b>0, 2, 4, 8, 10</b> at equal spaces. What is wrong?', think: 'error',
      options: ['The scale should go up in ones', 'The steps are not equal: 4 to 8 is a jump of 4', 'The scale should start from 2', 'Nothing is wrong'], answer: 1,
      hint: 'Work out how much each step goes up by.', solution: ['0 to 2, 2 to 4 and 8 to 10 are steps of 2.', '4 to 8 is a step of 4, so the bars would look <b>shorter than they should</b>. He left out 6.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The graph shows the cups of each drink given out on Sports Day.', art: barGraph([['Barley', 40], ['Lime|juice', 25], ['Soya|bean', 30], ['Milo', 55]], { step: 10, title: 'Drinks on Sports Day', yLabel: 'Number of cups' }),
      template: 'Cups of Milo: {0}<br>Cups altogether: {1}', blanks: [{ answer: 55, label: 'Milo' }, { answer: 150, label: 'altogether' }],
      hint: 'Each step is 10 cups. The Milo bar stops halfway between two numbers.', solution: ['Milo is halfway between 50 and 60: <b>55</b> cups.', 'Lime juice is halfway between 20 and 30: 25 cups.', '40 + 25 + 30 + 55 = <b>150</b> cups.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Hafiz\'s class has <b>32</b> pupils. Each pupil chose one favourite kueh, but the bar for <b>kueh lapis</b> is missing. How many pupils chose kueh lapis?', art: barGraph([['Ang ku|kueh', 9], ['Ondeh-|ondeh', 11], ['Kueh|salat', 5], ['Kueh|lapis', null]], { step: 2, max: 12, title: 'Our favourite kueh', yLabel: 'Number of pupils' }),
      template: '{0} pupils', blanks: [{ answer: 7 }], hint: 'All the bars together make 32. Read the three bars first.', solution: ['The bars show 9, 11 and 5: 9 + 11 + 5 = 25.', '32 − 25 = <b>7</b> pupils.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The Green Club made this graph of the days with rain at their school.', art: barGraph([['Sep', 13], ['Oct', 15], ['Nov', 19], ['Dec', 18]], { step: 2, max: 20, title: 'Days with rain at our school', yLabel: 'Number of days' }),
      template: 'November had {0} more days with rain than September.<br>Days with rain in all four months: {1}', blanks: [{ answer: 6, label: 'more days' }, { answer: 65, label: 'altogether' }],
      hint: 'Each step is 2 days, so halfway up a step is 1 day.', solution: ['November 19, September 13: 19 − 13 = <b>6</b> days.', '13 + 15 + 19 + 18 = <b>65</b> days.', 'In Singapore, the end of the year is often wet. This is the time of the northeast monsoon.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Look at Aisyah\'s graph again. Which sentences are <b>true</b>?', think: 'check', art: graph(),
      options: ['More than half of the class chose chicken rice or roti prata', 'Exactly half of the class chose chicken rice or nasi lemak', 'Twice as many pupils chose roti prata as laksa', 'Chicken rice is the favourite dish of everyone in Singapore'], answer: [0, 2],
      hint: 'There are 28 pupils, so half of the class is 14.', solution: ['Chicken rice or prata: 10 + 8 = 18, and 18 is more than 14 ✓', 'Chicken rice or nasi lemak: 10 + 6 = 16, not 14 ✗', 'Roti prata 8, laksa 4: 8 = 2 × 4 ✓', 'Aisyah asked only one class, so we cannot tell about all of Singapore ✗'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Auntie Siti makes a graph of the packets of nasi lemak she sells.', art: barGraph([['Fri', 120], ['Sat', 200], ['Sun', 180], ['Mon', 60]], { step: 40, title: 'Packets of nasi lemak sold', yLabel: 'Number of packets' }),
      template: 'Packets sold in the 4 days: {0}<br>Sunday\'s sales were {1} times Monday\'s sales.', blanks: [{ answer: 560, label: 'altogether' }, { answer: 3, label: 'times' }],
      hint: 'Each step is 40 packets, so half a step is 20.', solution: ['Friday 120, Saturday 200, Sunday 180, Monday 60.', '120 + 200 + 180 + 60 = <b>560</b> packets.', '180 ÷ 60 = <b>3</b> times.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>24</b> pupils each chose satay, popiah or rojak. Satay got <b>twice</b> as many votes as popiah. Rojak got <b>4 more</b> votes than popiah. How tall should each bar be?',
      template: 'Popiah {0}, satay {1}, rojak {2}', blanks: [{ answer: 5, label: 'popiah' }, { answer: 10, label: 'satay' }, { answer: 9, label: 'rojak' }],
      hint: 'Draw a model. Let popiah be 1 unit. Then satay is 2 units and rojak is 1 unit + 4.', solution: ['4 units + 4 = 24, so 4 units = 20.', '1 unit = 5: popiah <b>5</b>, satay <b>10</b>, rojak 5 + 4 = <b>9</b>.', 'Check: 5 + 10 + 9 = 24 ✓'] },
    { id: 'i', level: 2, type: 'proof', think: 'create', prompt: '<b>Your own survey.</b> Ask at least 10 people one question about life around you, such as "How do you travel to school?" Make a tally, then draw a bar graph on paper. Write down two things your graph tells you and one thing it <b>cannot</b> tell you.',
      placeholder: 'My question is … My graph tells me … My graph cannot tell me …',
      hint: 'Give 4 or 5 choices so that each person picks only one.', solution: ['<b>Question:</b> How do you travel to school? I asked 12 classmates.', '<b>Data:</b> walk 5, bus 4, MRT 1, car 2. Total 12 ✓', '<b>It tells me:</b> walking is the most common way in my group, and more pupils walk than go by bus.', '<b>It cannot tell me:</b> how the whole school travels.'],
      checklist: ['Every person was counted once, and my total is correct', 'My graph has a title, labels and equal steps', 'I wrote something my graph cannot tell me'] },
  ],
  adult: '<b>Syllabus link:</b> reading and interpreting bar graphs, including different scales, is in MOE <b>P3 Statistics</b>. Question (h) uses a bar model and is a challenge.<br><b>About the data:</b> the votes, sales and rain records are made up for this page.<br><b>Common mistakes:</b> counting grid lines without checking the scale; unequal steps; saying a small survey is true for everybody.<br><b>Tip:</b> on your next hawker centre visit, count what 20 people are eating and draw the graph together.',
};
export default { p3L5: L5 };
