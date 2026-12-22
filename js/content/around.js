// "Maths around Singapore": a route through the site by theme (home page section and #/sg).
// FEATURED pages have Singapore as the subject of the maths; they show on the home page.
// Each entry is [topic id, the maths in a few words]. Titles and pictures come from the topic itself.
export const FEATURED = ['p1L5', 'p2L6', 'p3L5', 'L3', 'p5L4', 'p6L5'];
export const THEMES = [
  { title: 'Food and shopping', icon: '🍜', color: '#b93a2b', topics: [
    ['p1L1', 'Making amounts with notes and coins'],
    ['p3L5', 'Tallies and bar graphs'],
    ['L1', 'Lowering risk by sharing out'],
    ['p5L4', 'Percentage, GST and discounts'],
    ['p6L5', 'Ratio and scaling a recipe'],
  ] },
  { title: 'Festivals and traditions', icon: '🏮', color: '#5b41d9', topics: [
    ['p2L6', 'Equal groups and sharing money'],
    ['p2S1', 'Magic squares'],
    ['p2S2', 'Grouping and remainders'],
    ['L3', 'Lines of symmetry'],
    ['L2', 'Shapes that fit with no gaps'],
    ['p6L2', 'Counting seating plans'],
  ] },
  { title: 'Games we play', icon: '🎲', color: '#0b7a73', topics: [
    ['p1L5', 'Counting on and planning ahead'],
    ['p1L4', 'Counting pairs of players'],
    ['p2L7', 'Equal groups and a picture graph'],
    ['L4', 'Line graphs, tables and pie charts'],
  ] },
  { title: 'Home and neighbourhood', icon: '🏢', color: '#1f66b3', topics: [
    ['p2t18', 'Flights of stairs and time'],
    ['S3', 'Using two numbers to find a place'],
    ['p5S1', 'Counting the ways to climb'],
    ['p6S2', 'Making a right angle with a rope'],
    ['p6L1', 'Areas of circles'],
    ['s1E2', 'The shortest total distance'],
  ] },
  { title: 'Out and about', icon: '🌳', color: '#237542', topics: [
    ['p2L3', 'Estimating height from footprints'],
    ['p2L4', 'Times tables in a rhyme'],
    ['p3S3', 'Working backwards'],
    ['S2', 'Remainders as clues'],
    ['s1E4', 'Equations with whole-number answers'],
  ] },
];
