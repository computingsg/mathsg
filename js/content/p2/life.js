// P2 Maths in Life: money, equal groups and even numbers with festive packets. Original content, Singapore context.
import { svg, T, INK } from './draw.js';

// packets in a row; text under each
function packets(n, { fill = '#e4483b', text = '', label } = {}) {
  const w = 44, W = n * (w + 10) + 14;
  let g = '';
  for (let i = 0; i < n; i++) { const x = 12 + i * (w + 10); g += `<rect x="${x}" y="8" width="${w}" height="66" rx="5" fill="${fill}" stroke="${INK}" stroke-width="1.8"/><path d="M${x} 20 L${x + w / 2} 32 L${x + w} 20" fill="none" stroke="#ffd23f" stroke-width="2.4"/><circle cx="${x + w / 2}" cy="50" r="8" fill="#ffd23f"/>` + T(x + w / 2, 92, text, { size: 14 }); }
  return svg(`0 0 ${W} 98`, g, label, `style="max-width:${Math.min(W, 440)}px"`);
}

const L6 = {
  id: 'p2L6',
  title: 'Packets for Every Festival',
  intro: 'Red packets at Chinese New Year, green packets at Hari Raya and bright packets at Deepavali: many families in Singapore give small gifts of money with <b>good wishes</b>. Someone has to plan them, and that takes maths!',
  skills: ['Multiply equal groups', 'Share equally', 'Odd and even amounts'],
  img: { src: 'img/p2/l6-banner.webp', alt: 'A Chinese grandmother gives a red packet to Wei Ming with both hands in a flat decorated for Chinese New Year, with mandarin oranges on the table' },
  explore: {
    setup: 'Wei Ming helps Grandma to get <b>6</b> red packets (<b>ang bao</b>) ready for her grandchildren. She wants to put <b>$8</b> in each one, using only <b>$2</b> notes. How many $2 notes does she need, and how much money is that?',
    img: { src: 'img/p2/l6-explore.webp', alt: 'Wei Ming and Grandma fold notes at a round table with six plain red packets laid out in front of them' },
    art: () => packets(6, { text: '$8', label: '6 red packets with 8 dollars in each' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'One packet first. $2, $4, $6, $8. That is <b>4 notes</b> in each packet.' },
      { who: 'leo', mood: 'teach', text: 'There are 6 packets with 4 notes in each: 6 × 4 = <b>24 notes</b>.' },
      { who: 'chloe', text: 'Each note is $2, so 24 × 2 = <b>$48</b>. Check: 6 packets of $8 is also 6 × 8 = 48 ✓' },
      { who: 'weiming', text: 'Grandma, why $8 and not $7?' },
      { who: 'leo', mood: 'teach', text: 'Many Chinese families choose <b>even</b> amounts, because they say good things come in pairs. $8 is made of 4 pairs. $7 would leave 1 without a partner.' },
      { who: 'aisyah', mood: 'happy', text: 'At Hari Raya my aunts give green packets, and $5 is fine too. The kind wish matters more than the amount!' },
    ],
  },
  keys: [
    { title: 'Plan one, then all', text: 'Work out one packet first. Then multiply by the number of packets.' },
    { title: 'Even amounts', text: 'An even number can be split into pairs with nothing left over.' },
    { title: 'Share equally', text: 'Total ÷ number of packets = the amount in each packet.' },
    { title: 'Good manners', text: 'Take the packet with both hands, say thank you, and open it later.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Wei Ming\'s family chooses only <b>even</b> amounts. Which amounts can they put in a red packet?',
      options: ['$6', '$5', '$10', '$15', '$8'], answer: [0, 2, 4], hint: 'Even numbers end in 0, 2, 4, 6 or 8.', solution: ['6, 10 and 8 are even: <b>$6, $10 and $8</b>.', '5 and 15 end in 5, so they are odd.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'For Hari Raya, Hafiz\'s grandmother puts <b>$5</b> in each of <b>8</b> green packets. How much money does she need?', art: packets(8, { fill: '#2f9e5b', text: '$5', label: '8 green packets with 5 dollars in each' }),
      template: '${0}', blanks: [{ answer: 40 }], hint: 'Count in fives, 8 times.', solution: ['8 × 5 = 40.', 'She needs <b>$40</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Auntie Mei puts <b>$10</b> in a red packet using only <b>$2</b> notes. How many notes does she use?',
      template: '{0} notes', blanks: [{ answer: 5 }], hint: 'How many 2s make 10?', solution: ['10 ÷ 2 = <b>5</b> notes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'For Deepavali, Arjun\'s uncle shares <b>$60</b> equally among <b>10</b> packets for the children in the family. How much is in each packet?', art: packets(10, { fill: '#8e5bd0', text: '?', label: '10 purple packets with the same unknown amount in each' }),
      template: '${0}', blanks: [{ answer: 6 }], hint: '10 × ? = 60.', solution: ['60 ÷ 10 = 6.', 'Each packet has <b>$6</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At Chinese New Year, Chloe\'s family brings <b>2</b> mandarin oranges to each home they visit. They visit <b>7</b> homes. Their box has <b>20</b> oranges. How many oranges will be left in the box?',
      template: '{0} oranges', blanks: [{ answer: 6 }], hint: 'First find how many oranges they need for 7 homes.', solution: ['7 × 2 = 14 oranges.', '20 − 14 = <b>6</b> oranges.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Aisyah\'s aunt puts exactly <b>$9</b> in a green packet using only <b>$5</b> and <b>$2</b> notes. How many of each does she use?',
      template: '$5 notes: {0}<br>$2 notes: {1}', blanks: [{ answer: 1, label: '$5 notes' }, { answer: 2, label: '$2 notes' }], hint: 'Try one $5 note. How much more is needed?', solution: ['9 − 5 = 4, and $4 is 2 notes of $2.', '<b>1</b> note of $5 and <b>2</b> notes of $2. Without a $5 note, $2 notes can only make even amounts.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Wei Ming gets <b>$88</b> in red packets altogether. He puts <b>$50</b> in the bank and buys a <b>$15</b> gift for Grandma. How much is left?',
      template: '${0}', blanks: [{ answer: 23 }], hint: 'Take away one amount at a time.', solution: ['88 − 50 = 38.', '38 − 15 = 23, so <b>$23</b> is left.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Grandpa wants <b>5</b> red packets of <b>$8</b> and <b>4</b> red packets of <b>$10</b>. He uses only <b>$2</b> notes. How much money does he need, and how many notes?',
      template: 'Money: ${0}<br>Notes: {1}', blanks: [{ answer: 80, label: 'money' }, { answer: 40, label: 'notes' }], hint: 'Work out the two kinds of packets separately.', solution: ['5 × 8 = 40 and 4 × 10 = 40. Altogether <b>$80</b>.', 'An $8 packet has 4 notes: 5 × 4 = 20. A $10 packet has 5 notes: 4 × 5 = 20.', '20 + 20 = <b>40</b> notes.'] },
    { id: 'i', level: 2, type: 'proof', think: 'create', prompt: '<b>Design your own packet.</b> Choose a festival or a family celebration. Draw a packet on paper. Then make a plan: you have <b>$40</b> to share equally. How many packets will you make, and how much goes in each?',
      placeholder: 'My festival is … I will make … packets with $… in each, because …',
      hint: 'Which numbers can 40 be shared into equally?', solution: ['<b>Festival:</b> Hari Raya. I drew ketupat on a green packet.', '<b>Plan:</b> 8 packets of $5, because 8 × 5 = 40.', '<b>Another plan:</b> 4 packets of $10 or 5 packets of $8.', '<b>My wish inside:</b> "Thank you for taking care of me."'],
      checklist: ['My packets all have the same amount', 'Packets × amount = $40', 'I wrote a kind wish'] },
  ],
  adult: '<b>Syllabus link:</b> multiplication and division in the 2, 3, 4, 5 and 10 tables, odd and even numbers, and money are in MOE <b>P2</b>. Questions (g) and (h) have more than one step.<br><b>About the customs:</b> families do this in different ways, and some do not give money at all. Giving even amounts, and using both hands, are described by <a href="https://www.sg101.gov.sg/resources/archives/nostalgia-gifting-of-red-packets-in-singapore/" target="_blank" rel="noopener">SG101</a>. The amounts here are made up and are not a guide to how much to give.<br><b>Greener giving:</b> <a href="https://www.mas.gov.sg/currency/circulation-currency/fit-for-gifting" target="_blank" rel="noopener">MAS</a> encourages families to use clean used notes or electronic gifts instead of asking for new notes.<br><b>Common mistakes:</b> multiplying the number of packets by the value of one note; mixing up the number of notes and the number of dollars.<br><b>Tip:</b> let your child plan the notes for real packets with play money first.',
};
export default { p2L6: L6 };
