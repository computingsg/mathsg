// Which MOE syllabus topics each page of the site practises. Used by align.html; tests.mjs checks that no page is left out.
// Sources, read in full on 29 December 2026.
const MOE = 'https://www.moe.gov.sg/api/media/';
const G23 = 'https://www.moe.gov.sg/media/files/secondary/fsbb/syllabus/d415c25d-cf29-4b05-83da-9713f38edd14.pdf';
export const SYLLABUSES = {
  P: { tag: 'Primary', name: 'Primary Mathematics', note: 'P1 to P6, updated October 2025', url: MOE + '92bff26d-b2b4-4535-b868-b8415c744b91/2021-Primary-Mathematics-Syllabus-P1-to-P6-Updated-October-2025.pdf' },
  G1: { tag: 'G1', name: 'G1 Mathematics', note: 'Secondary 1 to 4', url: MOE + '3118d4e6-1722-475e-a21a-7117aba21277/2020-G1-Mathematics-Syllabus.pdf' },
  G2: { tag: 'G2', name: 'G2 Mathematics', note: 'Secondary 1 to 4', url: G23 },
  G3: { tag: 'G3', name: 'G3 Mathematics', note: 'Secondary 1 to 4', url: G23 },
  A2: { tag: 'G2 A-Math', name: 'G2 Additional Mathematics', note: 'Secondary 3 and 4', url: MOE + '2155cce5-f6b4-4532-897c-c5a8fa1852c6/2020-G2-and-G3-Additional-Mathematics-Syllabuses.pdf' },
  A3: { tag: 'G3 A-Math', name: 'G3 Additional Mathematics', note: 'Secondary 3 and 4', url: MOE + '2155cce5-f6b4-4532-897c-c5a8fa1852c6/2020-G2-and-G3-Additional-Mathematics-Syllabuses.pdf' },
  H1: { tag: 'H1', name: 'H1 Mathematics', note: 'Pre-university, from 2024', url: MOE + 'd3d16983-a373-41d4-b66d-6e07aa3b5023/2024-Pre-University-H1-Mathematics.pdf' },
  H2: { tag: 'H2', name: 'H2 Mathematics', note: 'Pre-university, from 2024', url: MOE + '138f79cf-ec8a-4c4f-a532-b04823e09031/2024-Pre-University-H2-Mathematics.pdf' },
  FM: { tag: 'H2 Further', name: 'H2 Further Mathematics', note: 'Pre-university, from 2024', url: MOE + 'df441fe7-287f-4006-8fc1-40b49ab9c78c/2024-Pre-University-H2-Further-Mathematics.pdf' },
  H3: { tag: 'H3', name: 'H3 Mathematics', note: 'Pre-university, from 2025', url: MOE + 'ebe9b0a5-c532-4e8f-a6a1-84ff57a310dc/2025-Pre-University-H3-Mathematics.pdf' },
};

export const TOPICS = {}; // key → { label, in: { syllabus: [[level, code], …] } }

// Primary: key | strand and number in the syllabus | topic. The first digit of the key is the level.
for (const line of `
1wn1|Whole numbers 1|Numbers up to 100
1wn2|Whole numbers 2|Addition and subtraction within 100
1wn3|Whole numbers 3|Multiplication within 40 and division within 20
1mo|Money 1|Counting money
1le|Measurement 1|Length in centimetres
1ti|Measurement 2|Telling time to 5 minutes
1sh|Geometry 1|2D shapes
1pg|Statistics 1|Picture graphs
2wn1|Whole numbers 1|Numbers up to 1000, odd and even numbers
2wn2|Whole numbers 2|Addition and subtraction up to 3 digits
2wn3|Whole numbers 3|Multiplication tables of 2, 3, 4, 5 and 10
2fr1|Fractions 1|Fraction of a whole
2fr2|Fractions 2|Adding and subtracting like fractions
2mo|Money 1|Money in dollars and cents
2me|Measurement 1|Length, mass and volume
2ti|Measurement 2|Telling time to the minute
2sh|Geometry 1|Patterns with 2D shapes
2so|Geometry 2|3D shapes
2pg|Statistics 1|Picture graphs with scales
3wn1|Whole numbers 1|Numbers up to 10 000
3wn2|Whole numbers 2|Addition and subtraction up to 4 digits
3wn3|Whole numbers 3|Multiplication, division and remainders
3fr1|Fractions 1|Equivalent fractions, comparing fractions
3fr2|Fractions 2|Adding and subtracting related fractions
3mo|Money 1|Adding and subtracting money
3me|Measurement 1|Length, mass and volume in compound units
3ti|Measurement 2|Durations and the 24-hour clock
3ar|Area and volume 1|Area and perimeter
3an|Geometry 1|Angles and right angles
3pl|Geometry 2|Perpendicular and parallel lines
3bg|Statistics 1|Bar graphs
4wn1|Whole numbers 1|Numbers up to 100 000
4wn2|Whole numbers 2|Factors and multiples
4wn3|Whole numbers 3|Multiplication and division algorithms
4fr1|Fractions 1|Mixed numbers and improper fractions
4fr2|Fractions 2|Fraction of a set
4fr3|Fractions 3|Adding and subtracting fractions
4de1|Decimals 1|Decimals up to 3 decimal places
4de2|Decimals 2|Adding and subtracting decimals
4de3|Decimals 3|Multiplying and dividing decimals
4ar|Area and volume 1|Area and perimeter of composite figures
4an|Geometry 1|Measuring and drawing angles
4rs|Geometry 2|Rectangle and square
4sy|Geometry 3|Line symmetry
4ne|Geometry 4|Nets
4da|Statistics 1|Tables, line graphs and pie charts
5wn1|Whole numbers 1|Numbers up to 10 million
5wn2|Whole numbers 2|Order of operations and brackets
5fr1|Fractions 1|Fractions and division
5fr2|Fractions 2|Adding, subtracting and multiplying fractions
5de1|Decimals 1|Decimals × and ÷ by 10, 100, 1000 and multiples
5pc|Percentage 1|Percentage, discount, GST and interest
5ra|Rate 1|Rate
5at|Area and volume 1|Area of triangles and composite figures
5vo|Area and volume 2|Volume of cubes and cuboids
5an|Geometry 1|Angles on a line, at a point, vertically opposite
5tr|Geometry 2|Properties and angle sum of triangles
5pq|Geometry 3|Parallelogram, rhombus and trapezium
6fr1|Fractions 1|Dividing by a fraction
6pc|Percentage 1|Finding the whole, percentage increase and decrease
6rt|Ratio 1|Ratio
6al|Algebra 1|Algebra: letters, expressions and simple equations
6ci|Area and volume 1|Area and circumference of circles
6vo|Area and volume 2|Finding a side from the volume
6sq|Geometry 1|Angles in special quadrilaterals
6av|Statistics 1|Average
`.trim().split('\n')) { const [k, code, label] = line.split('|'); TOPICS[k] = { label, in: { P: [[k[0], code]] } }; }

// Secondary Mathematics: key | topic | G3 | G2 | G1. "2N5.12" is Secondary 2, point N5.12; a 3 in front means Secondary 3/4.
// "-" means that the topic is not in that syllabus.
for (const line of `
prime|Prime numbers|1N1.1|1N1.1|1N1.1
pf|Prime factorisation|1N1.1|1N1.1|-
hcf|HCF, LCM and roots by prime factorisation|1N1.2|1N1.2|-
neg|Negative numbers and integers|1N1.3|1N1.3|1N1.1–1.2
rat|Rational numbers: fractions and decimals|1N1.3|1N1.3|1N1.3
real|Real numbers, square roots and cube roots|1N1.2–1.3|1N1.2–1.3|1N1.4
calc|Calculating with a calculator|1N1.4|1N1.4|1N1.4
line|Ordering numbers on the number line|1N1.5|1N1.5|1N1.5
ineqs|Using <, >, ≤ and ≥|1N1.6|1N1.6|1N1.6
approx|Approximation and estimation|1N1.7|1N1.7|1N1.7
stdf|Standard form|3N1.8|3N1.8|3N1.9
ind|Indices|3N1.9|3N1.9|3N1.8
lawind|Laws of indices|3N1.10|3N1.10|-
ratio|Ratio, including fractions and decimals|1N2.1–2.3|1N2.1–2.7|1N2.1–2.5
maps|Map scales|2N2.4|2N2.8|3N2.7
prop|Direct and inverse proportion|2N2.5|2N2.9|2N2.6
pct|Percentage: comparing, increase and decrease|1N3.1–3.4 1N3.6|1N3.1–3.6 1N3.8|1N3.1 1N3.3–3.8
rpct|Reverse percentages|1N3.5|1N3.7|1N3.2
speed|Rate, speed and average speed|1N4.1 1N4.3|1N4.1–4.3 1N4.5–4.6|2N4.1
units|Converting units of speed|1N4.2|1N4.4|2N4.2
alg1|Letters for numbers, evaluating expressions|1N5.1–5.3|1N5.1–5.3|1N5.1–5.3
words|Turning situations into expressions|1N5.4|1N5.4|1N5.5
nth|Number patterns and the nth term|1N5.5|1N5.5|1N5.4 3N5.8
lin|Simplifying linear expressions|1N5.6–5.7|1N5.6–5.7 2N5.8|2N5.6–5.7
brk|Brackets and common factors|1N5.8|2N5.10|3N5.13
expand|Expanding products|2N5.9|2N5.9 3N5.15|3N5.9
subj|Changing the subject of a formula|2N5.10–5.11|3N5.16–5.17|3N5.11–5.12
sqid|Special products: (a ± b)² and a² − b²|2N5.12|2N5.11|-
fgrp|Factorising by grouping|2N5.13|3N5.14|-
fquad|Factorising quadratic expressions|2N5.14|2N5.12|3N5.14
af1|Multiplying and dividing algebraic fractions|2N5.15|2N5.13|3N5.10
af2|Adding and subtracting algebraic fractions|2N5.16|3N5.18|-
coord|Coordinates in two dimensions|1N6.1–6.2|2N6.1–6.2|2N6.1–6.2
lf|Linear functions, their graphs and gradient|1N6.3–6.5|2N6.3–6.5|2N6.3–6.5
qg|Quadratic functions and their graphs|2N6.6–6.7|3N6.6–6.7|3N6.6–6.7
qsk|Sketching y = ±(x − p)² + q and ±(x − a)(x − b)|3N6.8|-|-
pow|Graphs of power functions, such as y = k/x|3N6.9|3N6.8|-
exp|Exponential graphs|3N6.10|3N6.9|-
tang|Gradient of a curve from a tangent|3N6.11|3N6.10|-
leq|Solving linear equations|1N7.1–7.2|1N7.1–7.2 2N7.4|2N7.1
feq|Fractional equations that become linear|1N7.3|2N7.7|3N7.4
leqw|Problems solved with a linear equation|1N7.4|1N7.3 2N7.10|2N7.2
ineq|Simple linear inequalities|2N7.5–7.6|2N7.5–7.6|-
leq2|Graphs of ax + by = c|2N7.7|2N7.8|3N7.3
sim|Simultaneous linear equations|2N7.8|2N7.9|3N7.5
qfac|Quadratic equations by factorisation|2N7.9|3N7.11|-
simw|Problems solved with simultaneous equations|2N7.10|2N7.10|3N7.6
qform|Quadratic equations: formula, completing the square, graphs|3N7.11|3N7.11|3N7.7
fqeq|Fractional equations that become quadratic|3N7.12|3N7.12|-
sineq|Linear inequalities, including simultaneous|3N7.13|-|-
qw|Problems solved with a quadratic equation|3N7.14|3N7.13|3N7.8
set|Sets and Venn diagrams|3N8.1–8.3|-|-
mat|Matrices|3N9.1–9.4|-|-
ang|Angles on a line, at a point, vertically opposite|1G1.1–1.2|1G1.1–1.2|1G1.1–1.2
par|Angles and parallel lines|1G1.3|1G1.3|1G1.3
tri|Properties of triangles|1G1.4|1G1.4|2G1.4
quad|Properties of special quadrilaterals|1G1.4–1.5|2G1.5–1.6|2G1.4
poly|Regular polygons and polygon angle sums|1G1.4 1G1.6|2G1.5 2G1.7|-
cons|Geometrical constructions|1G1.7|2G1.8|2G1.6
symm|Line and rotational symmetry|-|-|1G2.1–2.3
cong|Congruent and similar figures|2G2.1–2.2|2G2.1–2.2|2G2.4
simt|Similar triangles and polygons|2G2.3|2G2.3|2G2.5
enl|Enlargement and reduction|2G2.4|3G2.4|-
congp|Problems with congruence and similarity|2G2.5|3G2.7|-
scale|Scale drawings|3G2.6|3G2.5|-
bis|Perpendicular bisectors and angle bisectors|3G2.7|3G2.6|2G1.5
ctest|Tests for congruent and similar triangles|3G2.8|-|-
ars|Areas of similar figures|3G2.9|-|-
vols|Volumes of similar solids|3G2.10|-|-
cir1|Symmetry properties of circles|3G3.1|3G3.1|-
cir2|Angle properties of circles|3G3.2|3G3.2|-
pyth|Pythagoras’ theorem|2G4.1–4.2|2G4.1–4.2|2G3.1–3.2
trig|Sine, cosine and tangent in right-angled triangles|2G4.3|3G4.3|3G3.3
obt|Obtuse angles and area ½ab sin C|3G4.4–4.5|3G4.4–4.5|-
scr|Sine rule and cosine rule|3G4.6|3G4.6|-
brg|Elevation, depression, bearings and 3D problems|3G4.7|3G4.7|3G3.3
tarea|Area of a triangle|-|-|1G4.1
circ|Area and circumference of a circle|-|-|1G4.2
cub|Volume and surface area of cubes and cuboids|-|-|1G4.5
men1|Parallelograms, trapeziums and composite figures|1G5.1–5.2|1G5.1–5.2|1G4.3–4.4
cyl|Volume and surface area of prisms and cylinders|1G5.3|1G5.3|2G4.8
cnv|Converting cm² and m², cm³ and m³|1G5.4|1G5.4|1G4.6 2G4.9 3G4.11
comp|Volume and surface area of composite solids|1G5.5|1G5.5|1G4.7
cone|Volume and surface area of pyramids, cones and spheres|2G5.6|2G5.6|3G4.10
arc|Arc length and sector area|3G5.7|3G5.7 3G5.10|3G4.12
seg|Area of a segment|3G5.7|3G5.8 3G5.10|-
rad|Radian measure|3G5.8|3G5.9|-
cg1|Gradient and length from coordinates|3G6.1–6.2|3G6.1–6.2|-
cg2|Equation of a line, y = mx + c|3G6.3|3G6.3|-
cg3|Geometry problems with coordinates|3G6.4|3G6.4|-
vec|Vectors in two dimensions|3G7.1–7.8|-|-
dat1|Tables, bar graphs, line graphs, pictograms, pie charts|1S1.1–1.3|1S1.1–1.3|1S1.1–1.3
mis|Misleading statistical diagrams|1S1.4 2S1.7|1S1.4 2S1.7|-
dat2|Dot diagrams, histograms, stem-and-leaf diagrams|2S1.5–1.6|2S1.5–1.6|2S1.4–1.5
avg|Mean, mode and median|2S1.8–1.10|2S1.8–1.10|2S1.6–1.7
quart|Quartiles, percentiles and cumulative frequency|3S1.11–1.14|3S1.11–1.14|3S1.8–1.9
sd|Standard deviation|3S1.12 3S1.15–1.16|3S1.12 3S1.15–1.16|-
prob1|Probability of single events|2S2.1–2.2|2S2.1–2.2|2S2.1–2.2
prob2|Probability of combined events|3S2.3–2.4|3S2.3–2.4|-
`.trim().split('\n')) {
  const [k, label, G3, G2, G1] = line.split('|'); const at = {};
  for (const [s, v] of [['G1', G1], ['G2', G2], ['G3', G3]]) if (v !== '-') at[s] = v.split(' ').map(c => [c[0], c.slice(1)]);
  TOPICS[k] = { label, in: at };
}

// Additional Mathematics and pre-university: key | topic | where. "AM" is both G2 and G3 Additional Mathematics, "A3" is G3 only.
for (const line of `
qmax|Largest and smallest values of a quadratic|AM A1
disc|Conditions for real, equal or no real roots|AM A2.1, H1 1.2
sub|Where a line meets a curve|AM A2.2, H1 1.2
qineq|Quadratic inequalities|AM A2.3, H1 1.2
surd|Surds|AM A3
apoly|Polynomials, remainder and factor theorems|AM A4.1–4.3
pfrac|Partial fractions|AM A4.4
bin|Binomial expansions|A3 A5
log|Exponential and logarithmic functions|A3 A6, H1 1.1
atrig|Trigonometric functions, identities and equations|AM G1
amcg|Parallel and perpendicular lines, midpoints, areas|AM G2.1–2.3
acir|Equation of a circle|AM G2.4
alin|Changing a relationship to a straight-line graph|A3 G2.5
proof|Proofs in plane geometry|A3 G3
diff|Differentiation|AM C1.1–1.10, H1 2.1, H2 5.1
integ|Integration|AM C1.11–1.16, H1 2.2, H2 5.3–5.4
dcalc|Calculus of sin x, cos x, tan x, eˣ and ln x|A3 C1.4, A3 C1.12–1.13
kin|Areas below the x-axis, motion in a straight line|A3 C1.17–1.18
fn|Functions, inverse and composite functions|H2 1.1
modg|Graphs and transformations, such as y = |f(x)||H2 1.2
modx|The modulus |x| in equations and inequalities|H2 1.3
sys|Systems of linear equations from a problem|H1 1.2, H2 1.3
ap|Arithmetic and geometric series|H2 2.1
recur|Sequences where each term comes from earlier ones|H2 2.1, FM 2.1
vec3|Vectors in three dimensions, lines and planes|H2 3.1–3.3
cplx|Complex numbers|H2 4.1, FM 1.1
mac|Maclaurin series|H2 5.2
de|Differential equations|H2 5.5, FM 1.5
cprin|Counting: addition and multiplication principles|H1 3.1, H2 6.1
pnc|Permutations and combinations|H1 3.1, H2 6.1
ring|Arrangements in a circle or with repeats|H2 6.1
prob3|Conditional probability|H1 3.1, H2 6.1
binom|Discrete random variables, binomial distribution|H1 3.2, H2 6.2
norm|Normal distribution|H1 3.3, H2 6.3
samp|Sampling|H1 3.4, H2 6.4
hyp|Hypothesis testing|H1 3.5, H2 6.5
corr|Correlation and linear regression|H1 3.6, H2 6.6
polar|Polar coordinates|FM 1.2
defint|Arc lengths, volumes and surfaces of revolution|FM 1.3
two|Functions of two variables|FM 1.4
det|Matrices, determinants and linear spaces|FM 2.2
num|Numerical methods|FM 2.3
crv|Poisson, geometric and continuous random variables|FM 3.1–3.2
tests|Further tests and confidence intervals|FM 3.3–3.4
stm|Mathematical statements|H3 1
contra|Proof, including contradiction, cases and counterexample|H3 2
pig|The pigeonhole principle|H3 2
heur|Problem-solving heuristics|H3 3
diffs|Sums by the method of differences|H3 4
ie|Inclusion–exclusion and bijection principles|H3 4
amgm|AM–GM and other inequalities|H3 4
lim|Limits|H3 4
modar|Congruence and modular arithmetic|H3 4
inv|Mathematical investigation|H3 5
`.trim().split('\n')) {
  const cut = line.lastIndexOf('|'), first = line.indexOf('|'); const at = {};
  for (const part of line.slice(cut + 1).split(', ')) { const [s, code] = part.split(' '); for (const x of s === 'AM' ? ['A2', 'A3'] : [s]) (at[x] ||= []).push(['', code]); }
  TOPICS[line.slice(0, first)] = { label: line.slice(first + 1, cut), in: at };
}

// page id: topic keys. "~" means that the page covers part of the topic, or uses the idea in a simpler form or in a puzzle.
// "*" is a mixed page that reviews its level. Nothing after the colon: enrichment that is in none of the syllabuses.
export const PAGES = {};
for (const line of `
p1t01: 1wn1 ~2wn1
p1t02: 1wn1 ~2wn1
p1t03: 1wn1 ~2wn1
p1t04: ~1le
p1t05: ~2me
p1t06: ~speed
p1S1: ~2me
p1S2: ~3ti
p1t07: 1wn2 ~1wn1
p1t08: ~1wn1 ~1wn2
p1t09: 1wn2
p1t10: 1wn2
p1L1: 1mo
p1L5: ~1wn2
p1t11: ~2so ~1sh
p1t12: 2so
p1t13: ~5vo
p1t14: 1sh
p1t15: 1sh
p1L2: ~1sh
p1L3: ~1sh
p1t16: 1wn1
p1t17: 2sh
p1t18: ~1wn2
p1t19: ~1sh
p1t20:
p1t21: ~1wn1
p1L4: ~1wn2
p1t22: 1wn1 ~1wn2
p1t23: ~1wn2
p1t24: ~1wn2
p1t25: 1wn2
p1CZ: *
p2t01: 2wn1
p2t02: 2me ~3me
p2t03: 2me ~3me
p2t04: 2wn3
p2t05: 5wn2
p2L7: 2wn3 2pg
p2t06: 2wn2
p2t07: 3wn3
p2t08: 3wn3
p2S1: ~1wn2
p2L1: ~2wn2
p2L6: 2wn3 ~2wn1
p2t09: 3ar
p2t10: ~5vo
p2t11:
p2L2:
p2t12: ~3wn3
p2t13: 2wn3 ~3wn3
p2t14: ~2wn2 ~2wn3
p2t15: 2wn1
p2t16: ~6al
p2L3: ~3wn3
p2L4: ~2wn3
p2t17: ~2wn3
p2t18: ~2wn3
p2t19: ~2wn3
p2S2: ~3wn3 ~modar
p2t20: ~1wn1
p2t21: ~2wn3
p2t22: ~2wn3
p2S3:
p2L5: ~2wn2
p2t23: ~2wn3
p2t24: ~2wn2
p2CZ: *
p3L5: 3bg
p3t01: 4de1
p3t02: 3fr1
p3L1:
p3t03: 3ar
p3t04: 3me ~5vo
p3S1: ~3ar
p3t05: 3wn2
p3t06: ~3wn3
p3t07: ~3wn2 ~6av
p3S2:
p3t08: 3ar
p3t09: 3ar 4ar
p3t10: ~3wn2
p3t11:
p3t12: 3wn1
p3t13: ~3wn1 ~3wn3
p3L2:
p3t14: ~speed
p3t15: ~speed
p3t16: ~3me
p3L3:
p3t17: ~3wn3 ~6al
p3t18: ~3wn3
p3t19: ~3wn3
p3t20: 3wn3
p3t21: ~3wn3
p3t22: ~3wn3
p3S3:
p3t23: ~cprin
p3L4:
p3t24: ~cprin
p3t25: ~3wn1 ~cprin
p3t26: ~set
p3CZ: *
t01: 4de3 ~5fr1
t02: ~4de1
t03: 4fr1
t04: 6al
L1: ~4wn3
t05: 4wn3
t06: 4wn1 ~6al
t07: 4ar ~cong
t08: 5an 5tr ~4an
L2: ~5an ~4rs
L3: 4sy ~symm
t09: ~3ti
t10: ~4wn3 ~avg
t11:
t12: ~4wn3
t13: ~4wn3
S1: ~cprin
t14: ~speed
t15: ~speed
t16: 6av
t17: ~4wn3
t18: ~4de3 ~sim
t19: 4wn1 ~nth ~ap
L4: 4da ~mis
S2: ~4wn2 ~modar
t20: ~4fr2 ~4wn3
t21: ~4wn3
t22: ~4fr2 ~4wn2
S3: ~coord
t23: ~4wn1 ~cprin
t24: cprin ~pnc
t25: ~set ~ie
t26: ~pig
CZ: *
p5L4: 5pc ~6pc
p5t01: ~4de1
p5t02: 4wn2
p5t03: 4wn2 hcf
p5t04: prime
p5t05: pf
p5t06: ~4wn2
p5t07: ~4de3 ~5de1
p5t08: ~5wn2 ~6al
p5S1: ~recur
p5t09: 5at
p5t10: 5at
p5t11: ~cub ~comp
p5L1: ~5vo ~cub
p5t12: ~ind
p5t13: ~3wn3
p5t14: nth
p5L2:
p5t15: 4da ~speed
p5t16: ~5ra ~speed
p5t17: ~5fr2 ~sqid
p5S2: ~3wn3
p5t18: ~5fr2 ~5ra
p5t19: ~5ra
p5t20: ~6al leqw ~speed
p5t21: 6al ~leqw
p5S3: ~6al
p5t22: ~cprin
p5t23: ~cprin
p5t24: cprin
p5t25: ~4ar ~ie
p5L3: ~pnc
p5t26: ~pig
p5S4: ~pig
p5CZ: *
p6L5: 6rt ~4da
p6t01: neg line
p6S1: neg
p6t02: ~5fr2 ~diffs
p6t03: ~rat
p6t04: ~5wn2 ~6al
p6t05: ineqs ineq
p6t06: ~ind ~lawind
p6S2: ~pyth
p6t07: 6ci circ
p6t08: ~6ci
p6t09: 6ci circ
p6t10: 6ci circ
p6t11: cyl cone
p6t12: cyl cone
p6L1: 6ci
p6t13: cprin ~pnc
p6t14: ~pnc
p6L2: ~ring
p6t15: ~speed
p6t16: ~5ra ~6fr1
p6t17: ~5ra ~6fr1
p6t18: ~6rt ~5ra
p6S3: ~6rt ~recur
p6t19: ~6al ~lin
p6L3: ~6ci ~6al
p6t20: 6al ~6pc leqw
p6L4: 5vo ~6vo
p6t21: ~3ar ~qmax
p6CZ: *
s1t01: neg line
s1t02: line ineqs ~rat
s1t03: rat ~diffs
s1t04: ~modx
s1t05: ~alg1
s1t06:
s1t07: real ~surd
s1M1: ~modx
s1E1: ~ind ~stdf
s1E2: ~avg
s1t08: alg1 lin
s1t09: nth ~ap
s1t10: leq feq ~modx
s1t11: ~leq
s1t12: ~leq
s1t13: leqw ~pct ~speed
s1t14: sim ~modx
s1t15: ~sim
s1t16: simw ~sys
s1M2: ~apoly
s1M3: ~lin ~sim
s1M4: ~leqw ~speed
s1E3: ~sim ~det
s1E4: ~simw
s1t17: ~ineq ~sineq
s1t18: ineq ~sineq
s1M5: ~ineq
s1t19: 4ne
s1t20: ~leqw
s1t21: ang ~leqw
s1M6:
s1M7: par
s1E5: ~par ~leqw
s1t22: coord ~nth
s1t23: ~coord
s1t24: coord ~cg3 ~amcg
s1CZ: *
s2t01: ~tri ~modx
s2t02: ~tarea ~ars
s2t03: cong ctest
s2M1: ~tri ~proof
s2M2: ctest
s2M3: ~ctest ~proof
s2t04: bis
s2t05: tri
s2E1: ~tri ~contra
s2t06: lawind ~ind
s2t07: sqid
s2t08: expand sqid ~alg1
s2t09: fquad fgrp
s2t10: ~fquad ~qmax
s2M4: ~fquad
s2M5: ~fquad ~apoly
s2E2: ~expand ~sqid
s2E3: ~fquad
s2t11: af1 ~af2
s2t12: ~feq
s2t13: feq ~fqeq
s2E4: ~expand ~sqid
s2t14: ~real ~surd
s2t15: surd
s2E5: ~amgm
s2t16: pyth
s2t17: pyth
s2t18: ~simt proof
s2t19: quad ~proof
s2t20: ~quad ~pyth
s2M6: ~pyth ~ctest
s2M7: ~pyth ~congp
s2t21: lf leq2 sim ~modg
s2t22: ~ineq ~lf
s2t23: ~lf ~cg2 ~modg
s2t24: ~cg1 cg3
s2t25: cg3
s2t26: lf
s2M8: cg1 cg3 ~amcg
s2CZ: *
s3t01: disc
s3t02: ~qfac
s3t03: qform qw
s3t04: qg ~qsk
s3t05: ~qg ~qform ~sub ~disc qineq
s3t06: qsk ~modg
s3t07: ~qg ~qw qmax
s3E1: ~qmax
s3t08: prop pow
s3t09: ~pow
s3t10: ~pow ~sub
s3M1: ~pow ~qw
s3M2: ~pyth ~ctest ~scr
s3M3: ~scr
s3t11: cir1 cir2
s3t12: arc seg rad ~cone
s3t13: cir1 cir2 ~poly
s3t14: ~cir1
s3E2: cir2
s3t15: simt enl ctest ars
s3t16: simt congp
s3t17: ~simt
s3M4: simt congp
s3M5: simt ctest
s3M6: ~simt
s3E3: ~simt ~cir2
s3t18: trig ~atrig
s3t19: trig obt ~scr
s3t20: trig brg
s3E4: trig ~arc
s3E5: obt scr
s3t21: cons bis ~proof
s3t22: ~qg ~fqeq
s3t23: ~cg3 ~simt
s3t24: ~pyth ~congp ~cir2
s3t25: ~trig ~cir2
s3CZ: *
`.trim().split('\n')) {
  const [id, rest] = line.split(':');
  PAGES[id] = rest.trim() === '*' ? { mixed: true, topics: [] }
    : { topics: rest.trim().split(/\s+/).filter(Boolean).map(k => k[0] === '~' ? { key: k.slice(1), part: true } : { key: k, part: false }) };
}
