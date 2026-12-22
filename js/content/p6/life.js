// P6 Maths in Life: ratio through teh tarik, bandung and nasi lemak; pie charts. Original content, Singapore context.
import { frac } from '../../format.js';
import { unitBar, pieChart } from '../charts.js';
const F = (a, b) => frac(a, b);
const bandung = (sub, top) => unitBar([{ n: 1, label: 'syrup', sub: sub[0], color: '#ff6b8f' }, { n: 2, label: 'milk', sub: sub[1], color: '#fff4d1' }, { n: 5, label: 'water', sub: sub[2], color: '#9fd8f5' }], { top });

const L5 = {
  id: 'p6L5',
  title: 'Teh Tarik and Bandung for a Crowd',
  intro: 'A good drinks-stall uncle makes one cup or a hundred cups, and they all taste the same. His secret is not only the pull. It is <b>ratio</b>.',
  skills: ['Keep the ratio the same', 'Find one unit', 'Compare mixtures'],
  img: { src: 'img/p6/l5-banner.webp', alt: 'A drinks-stall uncle pulls a long stream of teh tarik between two metal jugs while Wei Ming, Aisyah, Chloe and Arjun watch in amazement' },
  explore: {
    setup: 'For the class party, Aisyah has her family\'s <b>bandung</b> recipe. One small jug uses <b>100 ml</b> of rose syrup, <b>200 ml</b> of milk and <b>500 ml</b> of water, which fills 4 cups of 200 ml. The class needs <b>24 cups</b>. How much of everything should they use?',
    img: { src: 'img/p6/l5-explore.webp', alt: 'Aisyah pours rose syrup into a jug, Chloe stirs a big bowl of pink bandung and Arjun pours milk at a class party table with a plate of kueh' },
    steps: [
      { who: 'arjun', mood: 'think', text: 'We need 20 more cups. Can I just add the same amount of extra syrup, milk and water?' },
      { who: 'aisyah', mood: 'think', text: 'No! Then it would be far too sweet and milky. In my recipe there is much more water than syrup.' },
      { who: 'leo', mood: 'teach', text: 'The taste depends on the <b>ratio</b>. 100 : 200 : 500 = <b>1 : 2 : 5</b>. That is 1 + 2 + 5 = <b>8 units</b> altogether.', art: () => bandung(['100 ml', '200 ml', '500 ml'], 'One small jug: 8 units = 800 ml') },
      { who: 'chloe', text: '24 cups of 200 ml make 24 × 200 = 4800 ml. So 1 unit = 4800 ÷ 8 = <b>600 ml</b>.', art: () => bandung(['600 ml', '1200 ml', '3000 ml'], '24 cups: 8 units = 4800 ml') },
      { who: 'aisyah', mood: 'happy', text: 'Syrup <b>600 ml</b>, milk <b>1200 ml</b>, water <b>3000 ml</b>. Each one is 6 times my small jug!' },
      { who: 'weiming', text: 'At the kopitiam, Grandpa orders his kopi "siew dai", which means less sweet. So he is asking the uncle to change the ratio!' },
      { who: 'leo', mood: 'happy', text: 'Exactly. <b>Multiply</b> every part by the same number and the taste stays the same. Change only one part and the taste changes.' },
    ],
  },
  keys: [
    { title: 'Same ratio, same taste', text: 'Multiply or divide every part by the same number. Do not add the same amount to each part.' },
    { title: 'Find one unit', text: 'Add the units. Divide the total by the number of units to get 1 unit.' },
    { title: 'Compare fairly', text: 'To compare two mixtures, make one part equal, or compare the fraction of the whole.' },
    { title: 'The smallest supply decides', text: 'When you have a limited amount of each ingredient, the one that runs out first tells you how much you can make.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Uncle Kadir mixes tea and condensed milk for teh tarik in the ratio <b>6 : 1</b>. He uses <b>30 ml</b> of condensed milk for a cup. How much tea does he use?',
      template: '{0} ml', blanks: [{ answer: 180 }], hint: '1 unit is 30 ml.', solution: ['Condensed milk: 1 unit = 30 ml', 'Tea: 6 units = 6 × 30 = <b>180 ml</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'For nasi lemak, Mdm Rahimah uses rice and coconut milk in the ratio <b>3 : 2</b> by cups. She uses <b>20 cups</b> altogether. How many cups of rice does she use?',
      template: '{0} cups', blanks: [{ answer: 12 }], hint: 'How many units are there altogether?', solution: ['3 + 2 = 5 units = 20 cups', '1 unit = 4 cups', 'Rice: 3 × 4 = <b>12 cups</b>'] },
    { id: 'c', level: 1, type: 'mcq', think: 'check', prompt: 'A lime juice recipe uses juice and water in the ratio <b>1 : 4</b>. Arjun wants a bigger jug that tastes the same. Which mixture should he choose?',
      options: ['2 cups of juice and 5 cups of water', '3 cups of juice and 12 cups of water', '4 cups of juice and 7 cups of water', '3 cups of juice and 6 cups of water'], answer: 1, hint: 'The water must be 4 times the juice.', solution: ['3 : 12 = 1 : 4 ✓', '2 : 5 and 4 : 7 come from adding the same amount to both parts. That makes the drink more sour.', '3 : 6 = 1 : 2 is much more sour.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The pie chart shows the drinks ordered by <b>40</b> pupils on a learning journey. How many pupils ordered Milo, and how many ordered lime juice?', art: pieChart([['Bandung', 50], ['Milo', 25], ['Lime juice', 15], ['Water', 10]], { title: 'Drinks ordered by 40 pupils' }),
      template: 'Milo: {0} &nbsp;&nbsp; Lime juice: {1}', blanks: [{ answer: 10, label: 'Milo' }, { answer: 6, label: 'lime juice' }], hint: '25% is a quarter. For 15%, find 5% first.', solution: ['Milo: ' + F(1, 4) + ' × 40 = <b>10</b>', 'Lime juice: 10% of 40 is 4 and 5% is 2, so 15% is <b>6</b>.'] },
    { id: 'e', level: 2, type: 'mcq', think: 'compare', prompt: 'Two jugs of rose syrup drink are mixed.<br><b>Jug A:</b> syrup : water = 2 : 7<br><b>Jug B:</b> syrup : water = 3 : 10<br>Which jug is <b>sweeter</b>?',
      options: ['Jug A', 'Jug B', 'They are equally sweet'], answer: 1, hint: 'Make the syrup the same in both ratios.', solution: ['Jug A: 2 : 7 = 6 : 21', 'Jug B: 3 : 10 = 6 : 20', 'For the same 6 units of syrup, Jug B has less water, so <b>Jug B</b> is sweeter.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Aisyah\'s bandung needs syrup, milk and water in the ratio <b>1 : 2 : 5</b>. She has <b>600 ml</b> of syrup but only <b>900 ml</b> of milk, and plenty of water. What is the greatest amount of bandung she can make? How many <b>200 ml</b> cups is that?',
      template: '{0} ml, or {1} cups', blanks: [{ answer: 3600, label: 'ml' }, { answer: 18, label: 'cups' }], hint: 'Find 1 unit from the syrup, then from the milk. Which one runs out first?', solution: ['Using all the syrup: 1 unit = 600 ml, which needs 1200 ml of milk. There is not enough.', 'So the milk decides: 2 units = 900 ml and 1 unit = 450 ml.', '8 units = 8 × 450 = <b>3600 ml</b>', '3600 ÷ 200 = <b>18 cups</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A <b>2-litre</b> mixture has syrup and water in the ratio <b>1 : 4</b>. Mrs Tan finds it too sweet. How much water must she add to make the ratio <b>1 : 7</b>?',
      template: '{0} ml', blanks: [{ answer: 1200 }], hint: 'The amount of syrup does not change.', solution: ['2000 ÷ 5 = 400, so there are 400 ml of syrup and 1600 ml of water.', 'In the new mixture, 1 unit is still 400 ml. Water: 7 × 400 = 2800 ml', '2800 − 1600 = <b>1200 ml</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two <b>equal-sized</b> jugs are full of syrup drink. In one, syrup : water = <b>1 : 3</b>. In the other, syrup : water = <b>1 : 5</b>. Both are poured into one big bowl. What is the ratio of syrup to water in the bowl, in its simplest form?',
      template: '{0} : {1}', blanks: [{ answer: 5, label: 'syrup' }, { answer: 19, label: 'water' }], hint: 'The first jug has 4 units and the second has 6 units. Cut both jugs into 12 equal parts.', solution: ['First jug, 12 parts: 3 syrup and 9 water', 'Second jug, 12 parts: 2 syrup and 10 water', 'Bowl: 3 + 2 = 5 syrup and 9 + 10 = 19 water, so <b>5 : 19</b>', '2 : 8 is wrong, because the units in the two jugs are different sizes.'] },
    { id: 'i', level: 2, type: 'proof', think: 'create', prompt: '<b>A recipe from home.</b> Ask someone at home for a drink or dish they make by feel ("agak-agak"). Measure two or three ingredients, write them as a ratio, then work out the amounts for a party of 20. Would everything really scale up in the same way? Explain.',
      placeholder: 'Our recipe is … The ratio is … For 20 people we need …', hint: 'Write how many people the usual recipe serves. Then find how many times bigger the party is.',
      solution: ['<b>Example:</b> my aunt\'s barley water for 5 people uses 100 g of barley, 50 g of sugar and 2000 ml of water.', 'Barley : sugar = 100 : 50 = 2 : 1.', '20 people is 4 times as many: 400 g of barley, 200 g of sugar and 8000 ml of water.', 'The ingredients scale up by 4, but the cooking time does not become 4 times as long.'],
      checklist: ['I wrote the ratio in its simplest form', 'I multiplied every ingredient by the same number', 'I named one thing that may not scale up the same way'] },
  ],
  adult: '<b>Syllabus link:</b> ratio, dividing a quantity in a ratio and ratio word problems are in the MOE <b>upper primary</b> syllabus, and pie charts are read with percentages. Questions (g) and (h) are challenges in the style of harder PSLE problems.<br><b>About the drinks:</b> teh tarik ("pulled tea") and bandung are everyday drinks at Singapore hawker centres and kopitiams. The recipes here use simple numbers and are for maths, not for the kitchen.<br><b>Common mistakes:</b> adding the same amount to every part; adding ratios such as 1 : 3 and 1 : 5 to get 2 : 8; forgetting that syrup stays the same when only water is added.<br><b>Tip:</b> mix two small cups of cordial in different ratios and let your child predict which one is sweeter before tasting.',
};
export default { p6L5: L5 };
