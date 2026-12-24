// Primary · 21st-century competency tasks for the six trial pages, two for each page (ids w1, w2). See AUTHORING.md section 15a.
// They join the end of the page's practice in competencies.js. `think` is the label on the question card (THINK in engine.js).
// Answers are worked out again in tools/verify/tasks21.py.
const clues = (who, list) => `<details class="clues"><summary><b>${who}</b>: tap to read your clues</summary><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul></details>`;
const star = '<span style="color:#7b61ff;font-weight:900">☆</span>';

const path = () => {
  const x = m => 24 + m * 306 / 900, blocks = [['Block A', 0], ['Block B', 100], ['Block C', 200], ['Block D', 900]];
  const label = 'A straight path with Block A at 0 m, Block B at 100 m, Block C at 200 m and Block D at 900 m';
  return `<svg viewBox="0 0 360 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}" style="max-width:480px"><title>${label}</title>
    <rect x="6" y="66" width="342" height="16" rx="8" fill="#c9cfdc" stroke="#23304a" stroke-width="3"/>
    ${blocks.map(([n, m], i) => `<rect x="${x(m) - 13}" y="18" width="26" height="42" rx="3" fill="${['#ffd97a', '#97dcc4', '#f7b3c4', '#9bcfe6'][i]}" stroke="#23304a" stroke-width="2.5"/>
    <circle cx="${x(m)}" cy="74" r="5" fill="#23304a"/>
    <text x="${x(m)}" y="104" text-anchor="middle" font-family="Figtree, Nunito, sans-serif" font-weight="800" font-size="17" fill="#23304a">${n.slice(-1)}</text>
    <text x="${x(m)}" y="123" text-anchor="middle" font-family="Figtree, Nunito, sans-serif" font-weight="700" font-size="14" fill="#23304a">${m}</text>`).join('')}
    <text x="180" y="142" text-anchor="middle" font-family="Figtree, Nunito, sans-serif" font-weight="700" font-size="14" fill="#23304a">Distance along the path, in metres</text></svg>`;
};

export const TASKS = {
  p1t10: [
    { id: 'w1', level: 1, think: 'compare', type: 'mcq', prompt: 'Work out 8 + 6 by making a ten.<br>Chloe moves <b>2</b> from the 6 to the 8. Arjun moves <b>4</b> from the 8 to the 6.<br>Whose way makes a ten?',
      options: ['Only Chloe\'s', 'Only Arjun\'s', 'Both ways', 'Neither way'], answer: 2,
      hint: 'Write the two new numbers for each way.', solution: ['Chloe: 8 + 2 = 10 and 6 − 2 = 4. That gives 10 + 4.', 'Arjun: 6 + 4 = 10 and 8 − 4 = 4. That gives 4 + 10.', '<b>Both ways</b> make a ten, and both give 14.'] },
    { id: 'w2', level: 2, think: 'team', type: 'proof', prompt: '<b>Secret numbers.</b> Play with a partner. Each of you writes a number from 1 to 9 and hides it. Take turns to give one clue, such as "My number is less than 5". Do not say your number!<br>Do your two numbers make 10? Agree on an answer, then show your numbers.',
      placeholder: 'My clues were … We think our numbers make … because …',
      hint: 'If your number is 7, which number are you looking for?', solution: ['<b>Aisyah</b> hides 7. She says, "My number is more than 5" and "My number is odd".', '<b>Wei Ming</b> hides 3. He says, "My number is less than 5" and "My number is odd".', 'Aisyah needs 3 to make 10. She asks, "Is your number more than 2?" "Yes!" It is less than 5, odd and more than 2, so it is 3.', '7 + 3 = <b>10</b>. They show their numbers to check.'],
      checklist: ['We gave clues without saying our numbers', 'We listened to each other\'s clues', 'We showed our numbers and checked if they make 10'] },
  ],
  p2L1: [
    { id: 'w1', level: 2, think: 'adapt', type: 'mcq', prompt: 'What if the last buyer pays less? Uncle Ravi buys the robot for $30, sells it for $35 and buys it back for $40. This time he sells it for only <b>$38</b>. What happens to his money altogether?',
      options: ['He earns $3', 'He loses $2', 'He earns $8', 'He loses $7'], answer: 0,
      hint: 'Add up all the money out. Then add up all the money in.', solution: ['Money out: $30 + $40 = $70', 'Money in: $35 + $38 = $73', '$73 − $70 = $3, so he still <b>earns $3</b>. He loses $2 on the second trade, but he earned $5 on the first.'] },
    { id: 'w2', level: 2, think: 'explain', type: 'proof', prompt: 'Uncle Ravi still thinks he earned <b>$15</b> in the story. (He bought for $30, sold for $35, bought for $40 and sold for $45.) Help him see what really happened. Write or draw it so that he can follow, then tell it to someone.',
      placeholder: 'Uncle, let us look at the money going out first …',
      hint: 'A table with "money out" and "money in" is easy to follow.', solution: ['"Uncle, you paid two times: $30 and then $40. That is $70 out."', '"You got money two times: $35 and then $45. That is $80 in."', '"$80 − $70 = $10, so you earned <b>$10</b>."', '"$45 − $30 = $15 leaves out the $35 you got and the $40 you paid. That is $5 more going out."'],
      checklist: ['I showed all the money out and all the money in', 'I said why $15 is not right', 'Someone else could follow my explanation'] },
  ],
  p3t13: [
    { id: 'w1', level: 2, think: 'world', type: 'blanks', prompt: 'Thailand\'s official calendar counts its years in the <b>Buddhist Era</b>. The year number there is <b>543 more</b> than ours.<br>Chloe\'s pen pal in Bangkok writes the date on a letter. What is the year 2026 in Thailand? The pen pal\'s school opened in the Thai year 2560. Which year is that in Singapore?',
      template: '2026 is {0} in Thailand. The school opened in {1}.', blanks: [{ answer: 2569, label: '2026 in the Thai calendar' }, { answer: 2017, label: 'the year the school opened, in our calendar' }],
      hint: 'Going to the Thai year, add 543. Coming back, do the opposite.', solution: ['2026 + 543 = <b>2569</b>', '2560 − 543 = <b>2017</b>', 'It is the same day in both places. Only the way of counting the years is different.'] },
    { id: 'w2', level: 3, think: 'team', type: 'blanks', prompt: '<b>Two sets of clues.</b> Find the date of the class picnic with a partner. Each of you opens only your own clues. Tell each other what you know, but don\'t show your clues. (On your own? Open one set, list every date it could be, then open the other.)' + clues('Partner A', ['The 1st of the month is a Wednesday.', 'The picnic is on a Saturday.']) + clues('Partner B', ['The picnic is after the 10th and before the 20th.', 'The date is an even number.']),
      template: 'The picnic is on day {0} of the month.', blanks: [{ answer: 18, label: 'date of the picnic' }],
      hint: 'Partner A can list all the Saturdays. Which of them fit what Partner B knows?', solution: ['A: if the 1st is a Wednesday, the 4th is a Saturday. The Saturdays are 4, 11, 18 and 25.', 'B: the date is 12, 14, 16 or 18.', 'Only <b>18</b> is on both lists. Neither partner could be sure alone!'] },
  ],
  t10: [
    { id: 'w1', level: 3, think: 'compare', type: 'blanks', prompt: 'The residents of four blocks want one new bench on their straight path. Compare two places for it. Count one walk from each block to the bench.', art: path(),
      template: 'At <b>200 m</b>: total {0} m, longest walk {1} m<br>At <b>450 m</b>: total {2} m, longest walk {3} m',
      blanks: [{ answer: 1000, label: 'total for the bench at 200 m' }, { answer: 700, label: 'longest walk for the bench at 200 m' }, { answer: 1500, label: 'total for the bench at 450 m' }, { answer: 450, label: 'longest walk for the bench at 450 m' }],
      hint: 'Write the four distances for each place. Add them up, then look for the biggest one.', solution: ['Bench at 200 m: the walks are 200, 100, 0 and 700 m. Total <b>1000</b> m, longest <b>700</b> m.', 'Bench at 450 m: the walks are 450, 350, 250 and 450 m. Total <b>1500</b> m, longest <b>450</b> m.', 'The first place gives the least walking altogether. The second gives the shortest longest walk. "Best" depends on what you care about.'] },
    { id: 'w2', level: 2, think: 'home', type: 'proof', prompt: 'Many elderly residents live in <b>Block D</b>. Where would you put the bench, and why? You may choose 200 m, 450 m or another place. Use numbers from the last question, or work out new ones.', art: path(),
      placeholder: 'I would put the bench at … m, because …',
      hint: 'Who walks less with your choice? Who walks more?', solution: ['There is no single right answer. Here is one good one:', '"I choose <b>450 m</b>. The residents of Block D walk 450 m instead of 700 m. The total goes up by 500 m, but the other residents can manage a longer walk."', 'Another good answer: "I choose <b>200 m</b>, because three blocks are close to it. I would ask for a second bench near Block D."', 'In real life, we would ask the residents first.'],
      checklist: ['I used distances to support my choice', 'I said who walks more because of it', 'I thought about what the residents need'] },
  ],
  p5t08: [
    { id: 'w1', level: 2, think: 'create', type: 'proof', prompt: `Invent <b>two different rules</b> that both make 2 ${star} 3 = 10. Use both a and b in each rule. Then work out 3 ${star} 2 with each rule. Does the order matter?`,
      placeholder: 'Rule 1: a ☆ b = …   Rule 2: a ☆ b = …',
      hint: 'Start with 2 × 3 or 2 + 3. What must you do next to reach 10?', solution: [`<b>Rule 1:</b> a ${star} b = a × b + 4. Then 2 ${star} 3 = 6 + 4 = 10, and 3 ${star} 2 = 6 + 4 = 10. The order does not matter.`, `<b>Rule 2:</b> a ${star} b = a × a + 2 × b. Then 2 ${star} 3 = 4 + 6 = 10, but 3 ${star} 2 = 9 + 4 = 13. The order matters.`, 'There are many more rules that work. Give yours to a friend to test.'],
      checklist: ['Both of my rules use a and b', 'I tested both rules and got 10', 'I tried the numbers the other way round'] },
    { id: 'w2', level: 3, think: 'sure', type: 'mcq', prompt: `Aisyah calls a rule "swappable" if a ${star} b = b ${star} a for <b>every</b> pair of numbers. Which of these rules are swappable?`,
      options: ['a ☆ b = a + b + 5', 'a ☆ b = 2 × a + b', 'a ☆ b = a × b + 4', 'a ☆ b = a × a + b'], answer: [0, 2],
      hint: 'One pair that fails is enough to rule a rule out. Try 1 and 3.', solution: ['2 × a + b: 1 ☆ 3 = 5 but 3 ☆ 1 = 7, so it is out.', 'a × a + b: 1 ☆ 3 = 4 but 3 ☆ 1 = 10, so it is out.', '<b>a + b + 5</b> and <b>a × b + 4</b> are swappable. One test cannot prove that, but we know a + b = b + a and a × b = b × a for all numbers.'] },
  ],
  p6t01: [
    { id: 'w1', level: 3, think: 'world', type: 'blanks', prompt: 'Four P6 classes want one video call. Compared with Singapore time, the clock in <b>Yangon</b> is −1½ hours, in <b>Jakarta</b> −1 hour and in <b>Tokyo</b> +1 hour. Every class is in school from 8.00 a.m. to 1.30 p.m. on its own clock. When are all four classes in school? Answer in Singapore time.',
      template: 'From {0}.{1} a.m. to {2}.{3} p.m.', blanks: [{ answer: 9, size: 'sm', label: 'start, hour' }, { answer: 30, size: 'sm', label: 'start, minutes' }, { answer: 12, size: 'sm', label: 'end, hour' }, { answer: 30, size: 'sm', label: 'end, minutes' }],
      hint: 'Change every school day into Singapore time. If Yangon is 1½ hours behind, then 8.00 a.m. there is 1½ hours later here.', solution: ['In Singapore time, the school days are: Singapore 8.00 to 1.30, Yangon 9.30 to 3.00, Jakarta 9.00 to 2.30, Tokyo 7.00 to 12.30.', 'The last class to start is Yangon, at 9.30 a.m. The first class to finish is Tokyo, at 12.30 p.m.', 'All four are in school from <b>9.30 a.m. to 12.30 p.m.</b>'] },
    { id: 'w2', level: 3, think: 'adapt', type: 'blanks', prompt: 'A class in <b>Dubai</b> wants to join the call. Its clock is at <b>−4 hours</b> compared with Singapore, and its school day is also 8.00 a.m. to 1.30 p.m. How long can a call with all five classes last now?',
      template: 'At most {0} minutes', blanks: [{ answer: 30 }],
      hint: 'When it is 8.00 a.m. in Dubai, what time is it in Singapore?', solution: ['8.00 a.m. in Dubai is 4 hours later in Singapore: 12 noon.', 'Tokyo still finishes at 12.30 p.m. Singapore time.', 'From 12 noon to 12.30 p.m. is only <b>30 minutes</b>. The plan has to change: a shorter call, two calls, or one class staying a little later.'] },
  ],
};

// One more line for the parents' and teachers' notes of these pages.
export const ABOUT = {
  p1t10: 'If there is no classmate nearby, an adult can be the partner in "Secret numbers".',
  p3t13: 'Thailand\'s official Buddhist Era year is 543 more than the year used in Singapore. The pen pal and the school are made up. The two-partner puzzle works on one device: let each child open only one set of clues.',
  t10: 'The path and the residents are made up. The last question has no single right answer: listen for a reason that uses the distances and thinks about people.',
  p6t01: 'The time differences are real, and none of these places changes its clocks in summer. The same school hours for every class are made up to keep the puzzle fair.',
};
