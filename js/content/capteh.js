// P4 Maths in Life: tables, line graphs and pie charts with capteh. Original content, Singapore context. All data are made up.
import { pieChart } from './charts.js';
import { lineGraph } from './graphs.js';

const WEEK = [['Mon', 4], ['Tue', 7], ['Wed', 6], ['Thu', 10], ['Fri', 13]];
const week = () => lineGraph(WEEK, { step: 2, max: 14, title: 'Aisyah\'s best score each day', yLabel: 'Number of kicks' });
// two-column table, so it fits on a phone
const table = (head, rows) => `<table class="tbl"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;

const L4 = {
  id: 'L4',
  title: 'Capteh: Am I Getting Better?',
  intro: 'A <b>capteh</b> is a rubber disc with feathers on top. You kick it up with your heel again and again, and you may not use your hands. If you practise every day, a <b>line graph</b> can show whether you are getting better.',
  skills: ['Read a line graph', 'Complete a table', 'Question a graph'],
  img: { src: 'img/p4/l4-banner.webp', alt: 'Aisyah kicks a feathered capteh into the air in a school courtyard while Wei Ming counts and Arjun and Chloe cheer' },
  explore: {
    setup: 'Aisyah practises capteh for five days. Each day she writes down her <b>best score</b>, which is the most kicks she can do before the capteh falls. Is she getting better?',
    img: { src: 'img/p4/l4-explore.webp', alt: 'Aisyah sits on a bench with a notebook and a capteh beside her, thinking about her scores' },
    steps: [
      { who: 'aisyah', text: 'I put my scores in a table first.', art: () => table(['Day', 'Best score'], WEEK) },
      { who: 'leo', mood: 'teach', text: 'Now draw a <b>line graph</b>. Put one point for each day and join the points in order. Time goes along the bottom.', art: week },
      { who: 'chloe', text: 'The line goes <b>up</b> when the score rises. It goes <b>down</b> from Tuesday to Wednesday, from 7 to 6.' },
      { who: 'weiming', mood: 'think', text: 'The steepest part is from Wednesday to Thursday: 10 − 6 = <b>4 more kicks</b>. That is the biggest rise.' },
      { who: 'arjun', mood: 'think', text: 'Halfway between Monday and Tuesday the line shows 5 and a half. Did she do 5 and a half kicks at midnight?' },
      { who: 'leo', mood: 'teach', text: 'No! Only the <b>points</b> are real scores. The lines just help our eyes see the change.' },
      { who: 'aisyah', mood: 'happy', text: 'So one bad day does not mean I am getting worse. From Monday to Friday I went up from 4 to 13!' },
    ],
  },
  keys: [
    { title: 'Points first', text: 'Each point is a real value. The line between two points shows how the value changed.' },
    { title: 'Up or down', text: 'A rising line means an increase. A falling line means a decrease.' },
    { title: 'Steeper = faster', text: 'On the same graph, the steepest part shows the biggest change.' },
    { title: 'Check the scale', text: 'See where the scale starts. If it does not start at 0, a small change can look big.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Use Aisyah\'s line graph.', art: week(),
      template: 'Score on Thursday: {0}<br>Friday\'s score was {1} more than Monday\'s.', blanks: [{ answer: 10, label: 'Thursday' }, { answer: 9, label: 'how many more' }],
      hint: 'Go up from the day to the point, then straight across to the scale. Each step is 2.', solution: ['The point for Thursday is at <b>10</b>.', 'Friday 13, Monday 4: 13 − 4 = <b>9</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In a team game, the kicks of all the players are added up. Complete the table.', art: table(['Player', 'Kicks'], [['Hafiz', 14], ['Priya', 9], ['Jun Jie', '?'], ['Mei Ling', 11], ['<b>Total</b>', '<b>50</b>']]),
      template: 'Jun Jie: {0} kicks', blanks: [{ answer: 16 }], hint: 'Add the three scores that you know.', solution: ['14 + 9 + 11 = 34', '50 − 34 = <b>16</b> kicks'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which would be best shown with a <b>line graph</b>?',
      options: ['How one player\'s best score changes over 8 weeks', 'The favourite game of each pupil in a class', 'The colours of the feathers on 20 captehs', 'The number of pupils in each CCA this year'], answer: 0,
      hint: 'A line graph shows how something changes as time passes.', solution: ['<b>The best score over 8 weeks</b> changes with time, so the points can be joined in order.', 'The others compare groups. A bar graph suits them better.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A community club starts a capteh group. The graph shows how many people come each week.', art: lineGraph([['Wk 1', 20], ['Wk 2', 25], ['Wk 3', 35], ['Wk 4', 30], ['Wk 5', 45]], { step: 10, max: 50, title: 'People at the capteh group', yLabel: 'Number of people' }),
      template: 'The biggest rise from one week to the next was {0} people.<br>The number fell in Week {1}.', blanks: [{ answer: 15, label: 'biggest rise' }, { answer: 4, label: 'week' }],
      hint: 'A point halfway up a step is worth 5.', solution: ['The numbers are 20, 25, 35, 30 and 45.', 'Rises: 5, 10 and 15. The biggest is <b>15</b>, from Week 4 to Week 5.', 'It fell from 35 to 30 in <b>Week 4</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>40</b> pupils each chose the old playground game they would like to learn.', art: pieChart([['Capteh', 25, '1/4'], ['Five stones', 50, '1/2'], ['Zero point', 12.5, '1/8'], ['Marbles', 12.5, '1/8']], { title: 'The game we want to learn' }),
      template: 'Zero point: {0} pupils<br>{1} more pupils chose five stones than capteh.', blanks: [{ answer: 5, label: 'zero point' }, { answer: 10, label: 'how many more' }],
      hint: 'The whole circle is 40 pupils. Find 1/8 of 40.', solution: ['Zero point: 40 ÷ 8 = <b>5</b> pupils.', 'Five stones: 40 ÷ 2 = 20. Capteh: 40 ÷ 4 = 10.', '20 − 10 = <b>10</b> more pupils.'] },
    { id: 'f', level: 2, type: 'mcq', think: 'check', prompt: 'Dinesh shows this graph and says, "Look! By Week 4 I could do <b>many times</b> as many kicks as in Week 1." What is wrong?', art: lineGraph([['Wk 1', 42], ['Wk 2', 44], ['Wk 3', 45], ['Wk 4', 47]], { step: 2, min: 40, max: 48, title: 'Dinesh\'s best score', yLabel: 'Number of kicks' }),
      options: ['The scale starts at 40, so a rise of 5 kicks looks huge', 'His score went down', 'A line graph cannot show scores', 'Nothing is wrong'], answer: 0,
      hint: 'Read the numbers for Week 1 and Week 4.', solution: ['Week 1 is 42 and Week 4 is 47. He improved by only <b>5</b> kicks.', 'The scale starts at <b>40</b>, not 0, so the line climbs almost to the top. Always read the numbers, not just the shape.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Hui Ling kicks at a steady speed: <b>3</b> kicks every <b>2</b> seconds. How many seconds does she take for <b>48</b> kicks?',
      template: '{0} seconds', blanks: [{ answer: 32 }], hint: 'How many groups of 3 kicks are there in 48?', solution: ['48 ÷ 3 = 16 groups.', '16 × 2 = <b>32</b> seconds.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Farid and Hui Ling add up their kicks round by round. Farid gets a head start of <b>20</b> points and then scores <b>14</b> every round. Hui Ling starts from 0 and scores <b>18</b> every round. After how many rounds is Hui Ling <b>ahead for the first time</b>?',
      template: 'after {0} rounds', blanks: [{ answer: 6 }], hint: 'How much does Hui Ling catch up in each round? Be careful: level is not ahead.', solution: ['She catches up 18 − 14 = 4 points every round.', '20 ÷ 4 = 5, so after 5 rounds they are <b>level</b>: 90 and 20 + 70 = 90.', 'After <b>6</b> rounds she is ahead: 108 and 104.'] },
    { id: 'i', level: 2, type: 'proof', think: 'data', prompt: '<b>Track yourself.</b> Choose something you can practise for 5 days, such as capteh kicks, skipping or bouncing a ball. Write your best score each day in a table and draw a line graph on paper. What does it show? What does it <b>not</b> tell you?',
      placeholder: 'I practised … My scores were … The biggest rise was … My graph does not tell me …',
      hint: 'Put the days along the bottom. Choose equal steps for the scale.', solution: ['<b>Skipping:</b> Mon 12, Tue 15, Wed 15, Thu 21, Fri 24.', '<b>It shows:</b> my score rose by 12 in all. The biggest rise was 6, from Wednesday to Thursday. From Tuesday to Wednesday the line is flat, so there was no change.', '<b>It does not tell me:</b> why Thursday was better, or what I will score next week.'],
      checklist: ['My graph has a title, labels and equal steps', 'Every point matches my table', 'I wrote one thing my graph cannot tell me'] },
  ],
  adult: '<b>Syllabus link:</b> completing tables and reading line graphs and pie charts are in MOE <b>P4 Statistics</b>. Questions (g) and (h) are problem solving, and question (f) is about judging a graph critically.<br><b>About the game:</b> <i>capteh</i> is also spelt chapteh or chatek. It is related to a very old Chinese kicking game, and similar games are played in other countries. The team scoring in question (b) follows <a href="https://eresources.nlb.gov.sg/infopedia/articles/SIP_1732_2010-11-26.html" target="_blank" rel="noopener">NLB Infopedia</a>. All scores and numbers of people are made up.<br><b>Common mistakes:</b> reading values between two points as real scores; not checking where the scale starts; thinking one drop means "getting worse".<br><b>Tip:</b> try it together in an open space, and let your child keep the family\'s score table.',
};
export default { L4 };
