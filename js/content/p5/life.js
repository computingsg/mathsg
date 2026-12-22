// P5 Maths in Life: percentage through GST, discounts, vouchers, interest and saving water. Original content, Singapore context.
import { frac } from '../../format.js';
import { unitBar } from '../charts.js';
const F = (a, b) => frac(a, b);
const gstBar = () => unitBar([{ n: 100, solid: true, label: 'before GST: 100%', sub: '$50', color: '#cdeffd' }, { n: 9, solid: true, label: '9%', sub: '$4.50', color: '#ffc94a' }], { top: 'Bill with GST: 109%', label: 'A bar for the bill: 100 percent is $50, and 9 percent more is $4.50 of GST' });

const L4 = {
  id: 'p5L4',
  title: 'What\'s on the Receipt?',
  intro: 'A receipt is full of maths: <b>GST</b>, discounts and vouchers. Learn how <b>percentages</b> decide what a family really pays, then use them to save money and water.',
  skills: ['Percentage of an amount', 'GST and discounts', 'Compare two offers'],
  img: { src: 'img/p5/l4-banner.webp', alt: 'A shopkeeper packs groceries at a neighbourhood shop below an HDB block while Wei Ming and his grandmother wait at the counter' },
  explore: {
    setup: 'Wei Ming and Grandma are back from the shop. The receipt says the groceries cost <b>$50 before GST</b>. GST is <b>9%</b>. Grandma paid part of the bill with <b>$10</b> of CDC vouchers. How much more did she pay?',
    img: { src: 'img/p5/l4-explore.webp', alt: 'Wei Ming and his grandmother unpack bread, eggs, vegetables and oil at home while his sister stands at the kitchen sink' },
    steps: [
      { who: 'weiming', mood: 'think', text: 'What does GST mean? And 9% of what?' },
      { who: 'leo', mood: 'teach', text: '<b>GST</b> is the Goods and Services Tax. It is a small part added to the price of most things we buy. Taxes help to pay for things we share, such as schools and hospitals. <b>9%</b> means 9 out of every 100.' },
      { who: 'weiming', text: 'So GST = ' + F(9, 100) + ' × $50 = <b>$4.50</b>.', art: gstBar },
      { who: 'aisyah', text: 'I do it in my head. 1% of $50 is 50 cents, so 9% is 9 × 50 cents = $4.50. The same!' },
      { who: 'chloe', text: 'The bill is $50 + $4.50 = <b>$54.50</b>. That is <b>109%</b> of $50.' },
      { who: 'leo', mood: 'teach', text: 'A voucher is a way to <b>pay</b>. It does not change the bill or the GST. So take away the $10 at the end: $54.50 − $10 = <b>$44.50</b>.' },
      { who: 'arjun', mood: 'happy', text: 'So "10% off" and "$10 off" are different. A percentage depends on the price. A $10 voucher is always worth $10.' },
    ],
  },
  keys: [
    { title: 'Percentage of an amount', text: '9% of $50 = ' + F(9, 100) + ' × $50. Or find 1% first, then multiply by 9.' },
    { title: 'Adding GST', text: 'With 9% GST, the bill is 100% + 9% = 109% of the price before GST.' },
    { title: 'Discount', text: 'A 20% discount means you pay 100% − 20% = 80% of the usual price.' },
    { title: '% off or $ off?', text: 'A percentage discount grows with the price. A dollar voucher stays the same. Work out both before you choose.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A school bag costs <b>$30 before GST</b>. GST is <b>9%</b>. Find the GST and the price with GST.',
      template: 'GST: ${0}<br>Price with GST: ${1}', blanks: [{ answer: 2.7, reveal: '2.70', label: 'GST' }, { answer: 32.7, reveal: '32.70', label: 'price with GST' }],
      hint: '1% of $30 is 30 cents.', solution: [F(9, 100) + ' × $30 = <b>$2.70</b>', '$30 + $2.70 = <b>$32.70</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Before Hari Raya, a shop in Geylang Serai gives a <b>20%</b> discount on a baju Melayu. The usual price is <b>$45</b>. What is the sale price?',
      template: '${0}', blanks: [{ answer: 36 }], hint: 'You pay 80% of the usual price.', solution: ['100% − 20% = 80%', F(80, 100) + ' × $45 = <b>$36</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A fan costs <b>$80 before GST</b>. Which calculation gives the price <b>with</b> 9% GST?',
      options: [F(109, 100) + ' × $80', F(9, 100) + ' × $80', '$80 + $9', '$80 + $0.09'], answer: 0,
      hint: 'The price with GST is 100% + 9% of the price before GST.', solution: ['100% + 9% = 109%, so the price is ' + F(109, 100) + ' × $80 = $87.20.', F(9, 100) + ' × $80 = $7.20 is only the GST.', '"$80 + $9" is a common slip. 9% of $80 is not $9.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mdm Rani\'s groceries cost <b>$120 before GST</b>. GST is <b>9%</b>. She uses <b>$25</b> of CDC vouchers and pays the rest with cash. How much cash does she pay?',
      template: '${0}', blanks: [{ answer: 105.8, reveal: '105.80' }], hint: 'Find the whole bill with GST first. Vouchers come off at the end.', solution: ['GST: ' + F(9, 100) + ' × $120 = $10.80', 'Bill: $120 + $10.80 = $130.80', 'Cash: $130.80 − $25 = <b>$105.80</b>'] },
    { id: 'e', level: 2, type: 'compare', prompt: 'For each usual price, compare the <b>amount you pay</b> with each offer.',
      pairs: [['$80 with 10% off', '$80 with $10 off', '>'], ['$100 with 10% off', '$100 with $10 off', '='], ['$150 with 10% off', '$150 with $10 off', '<']],
      hint: 'Work out 10% of each price. Is it more or less than $10?', solution: ['$80: pay $72 or $70, so 10% off costs <b>more</b>.', '$100: pay $90 or $90. They are <b>equal</b>.', '$150: pay $135 or $140, so 10% off costs <b>less</b>.', 'Below $100 the $10 offer is better. Above $100 the 10% offer is better.'] },
    { id: 'f', level: 2, type: 'blanks', think: 'data', prompt: 'In 2023, each person in Singapore used about <b>141 litres</b> of water a day at home. A family of <b>4</b> uses this amount each. If they save <b>10%</b>, how many litres does the family save in a day?',
      template: '{0} litres', blanks: [{ answer: 56.4 }], hint: 'Find how much the whole family uses first.', solution: ['4 × 141 = 564 litres a day', '10% of 564 = <b>56.4</b> litres', 'That is more than 37 large 1.5-litre bottles, every day!'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Priya puts <b>$600</b> of her savings and hongbao money in a bank account. The bank pays <b>2% interest</b> a year. How much is in the account after 1 year if she does not touch it?',
      template: '${0}', blanks: [{ answer: 612 }], hint: 'Interest is extra money the bank adds. Find 2% of $600.', solution: ['Interest: ' + F(2, 100) + ' × $600 = $12', '$600 + $12 = <b>$612</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A restaurant menu says "prices ++". This means a <b>10% service charge</b> is added first, and then <b>9% GST</b> is added to that <b>new total</b>. The food costs <b>$60</b> on the menu. What is the final bill?',
      template: '${0}', blanks: [{ answer: 71.94 }], hint: 'Do it in two steps. The 9% is not 9% of $60.', solution: ['Service charge: 10% of $60 = $6, so the new total is $66.', 'GST: ' + F(9, 100) + ' × $66 = $5.94', '$66 + $5.94 = <b>$71.94</b>', 'Adding 19% of $60 gives only $71.40. The GST is also charged on the service charge.'] },
    { id: 'i', level: 3, type: 'mcq', think: 'compare', prompt: 'A rice cooker costs <b>$100 before GST</b> and has a <b>20% discount</b>. Arjun takes off the discount first and then adds 9% GST. Chloe adds 9% GST first and then takes 20% off. Whose final price is <b>lower</b>?',
      options: ['Arjun\'s', 'Chloe\'s', 'They are the same', 'It depends on the shop'], answer: 2, hint: 'Work out both ways step by step.', solution: ['Arjun: $100 → $80 → $80 + $7.20 = $87.20', 'Chloe: $100 → $109 → $109 − $21.80 = $87.20', '<b>They are the same.</b> × ' + F(80, 100) + ' and × ' + F(109, 100) + ' can be done in any order.'] },
    { id: 'j', level: 2, type: 'proof', think: 'data', prompt: '<b>Receipt detective.</b> Find a receipt at home. Look for the total and the GST. Is the GST already inside the total, or added at the end? Use percentages to check one number on the receipt, and explain what you did.',
      placeholder: 'My receipt is from … The total is … I checked …', hint: 'If the total already has 9% GST inside, it is 109% of the price before GST. Divide by 109 to find 1%.',
      solution: ['<b>Example:</b> my receipt shows a total of $21.80, with GST inside.', '109% is $21.80, so 1% is $21.80 ÷ 109 = $0.20.', 'GST is 9 × $0.20 = $1.80, and the price before GST is $20.', 'The receipt also says GST $1.80 ✓', 'A small shop may not charge GST, so some receipts do not show it.'],
      checklist: ['I found out whether GST is inside the total or added on', 'I checked a number with a percentage calculation', 'I explained my steps so that someone else can follow'] },
  ],
  adult: '<b>Syllabus link:</b> percentage of a quantity, discount, GST and annual interest are in MOE <b>P5 Percentage</b>. Working backwards from 109% (question j) is a stretch towards P6.<br><b>Real figures:</b> GST is 9% (<a href="https://www.iras.gov.sg/quick-links/tax-rates/goods-and-services-tax-(gst)-rates" rel="noopener">IRAS</a>, checked December 2026). Household water use was 141 litres a person a day in 2023 (<a href="https://www.mse.gov.sg/policies/water/" rel="noopener">MSE</a>). Shop prices, bank interest and voucher amounts are made up. Many shops show prices with GST already inside, so "before GST" is stated in each question.<br><b>Common mistakes:</b> adding $9 instead of 9%; taking the voucher off before finding GST; adding 10% and 9% to get 19%.<br><b>Tip:</b> on the next shopping trip, let your child estimate the total and compare two offers.',
};
export default { p5L4: L4 };
