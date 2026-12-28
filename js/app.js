import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { PARTS as S1_PARTS, UNITS as S1_UNITS } from './content/s1/catalog.js';
import { PARTS as S2_PARTS, UNITS as S2_UNITS } from './content/s2/catalog.js';
import { PARTS as S3_PARTS, UNITS as S3_UNITS } from './content/s3/catalog.js';
import { TOPICS, loadTopic, isLoaded } from './content/load.js';
import { FEATURED, THEMES } from './content/around.js?v=20261229a';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change it whenever engine.js, store.js, marking.js, format.js or shophouse.js changes.
import { renderQuestion, renderTemplate, checkBlank } from './engine.js?v=20261229a';
import { boxContext } from './units.js';
import { SAY } from './marking.js?v=20261229a';
import { mountExplorer } from './explorer.js?v=20261229a';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261229a';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261229a';
import * as A from './art.js';
import { HOUSE, repaint, shophouse } from './shophouse.js?v=20261229a';
import { mountNumberNote, grouped } from './numbers.js?v=20261229a';
import { fitLabels } from './fit.js';
import { mountWide } from './wide.js?v=20261229c';

const main = document.getElementById('main');
fitLabels(main);
mountWide(main);
document.getElementById('brandLogo').innerHTML = A.leoFace('happy');

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6, #/s1 … #/s3). Topic links (#/t/id) work from anywhere.
const LEVELS = {
  p1: { key: 'p1', label: 'Primary 1', home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: 'Primary 2', home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: 'Primary 3', home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: 'Primary 4', home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: 'Primary 5', home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: 'Primary 6', home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
  s1: { key: 's1', label: 'Secondary 1', home: '#/s1', parts: S1_PARTS, units: S1_UNITS, sec: true },
  s2: { key: 's2', label: 'Secondary 2', home: '#/s2', parts: S2_PARTS, units: S2_UNITS, sec: true },
  s3: { key: 's3', label: 'Secondary 3', home: '#/s3', parts: S3_PARTS, units: S3_UNITS, sec: true },
};
for (const L of Object.values(LEVELS)) [...L.units, ...L.parts].forEach(x => { x.color = repaint(x.color); });
const shortName = L => (L.sec ? 'Sec ' + L.key[1] : L.key.toUpperCase());
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;
function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : 'P1 to Sec 3';
  document.querySelector('.topnav a').setAttribute('href', '#/');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="Choose a level">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.sec ? shortName(L) : L.label}</a>`).join('')}<a href="#/">All levels</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  const no = ++routeNo;
  clearSectionNav();
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  main.removeAttribute('aria-busy');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !isLoaded(arg)) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = '<div class="card loading"><p>Loading…</p></div>';
      const arrived = await loadTopic(arg).then(() => true, () => false);
      if (no !== routeNo) return; // the reader has moved on
      main.removeAttribute('aria-busy');
      if (!arrived) return renderNotLoaded();
    }
    renderTopic(arg);
  }
  else if (page === 'progress') renderProgress();
  else if (page === 'about') renderAbout();
  else if (Object.hasOwn(LEVELS, page || '')) { setLevel(LEVELS[page]); renderHome(); }
  else if (page === 'sg') { setLevel(null); renderAround(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);
function renderNotLoaded() {
  main.innerHTML = `<div class="card loading" role="alert"><p>This page did not load. Check the internet connection, then try again.</p><p><button type="button" class="btn">Try again</button></p></div>`;
  main.querySelector('button').addEventListener('click', () => location.reload());
}

const FEAT = { Life: '🌏', Story: '📜', Method: '🔧', Explore: '🔭', Challenge: '★' };
const FEAT_LABEL = { Life: 'Maths in Life', Story: 'Maths Story', Method: 'Method', Explore: 'Investigation', Challenge: 'Challenge' };
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="${t.feature ? `background:${t.unit.color}22;color:${t.unit.color}` : ''}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>Coming soon</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${sc.stars} of 3 stars">${starStr(sc.stars)}</span></a></li>`;
}

// The all-levels index: pick any level and any topic to start from.
// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" / "Method:" prefix.
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation): /, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : 'Topic ' + t.n + ': ') + bareTitle(t.title);
// "Maths around Singapore": picture cards for the home page section and the theme page (#/sg).
// skips a page whose files are not here yet (an older file may still be cached just after an update)
const sgReady = id => TOPICS[id] && allTopics.some(t => t.id === id);
const FOCUS = Object.fromEntries(THEMES.flatMap(th => th.topics));
function sgCard(id, h) {
  const t = TOPICS[id], meta = allTopics.find(x => x.id === id), L = LEVELS[meta.level], sc = topicScore(t);
  return `<li><a class="sg-card" style="--deep:${HOUSE[L.key].deep}" href="#/t/${id}">
    <img src="${t.img.src}" alt="" width="1200" height="675" loading="lazy" decoding="async">
    <div><span class="sg-level">${L.label}</span><${h}>${bareTitle(meta.title)}</${h}><p>${FOCUS[id]}</p><span class="stars" aria-label="${sc.stars} of 3 stars">${starStr(sc.stars)}</span></div></a></li>`;
}
function renderAround() {
  document.title = 'Maths around Singapore · SG Maths Thinkers';
  const n = THEMES.reduce((s, th) => s + th.topics.filter(([id]) => sgReady(id)).length, 0);
  main.innerHTML = `
  <div class="crumbs"><a href="#/">All levels</a> › Maths around Singapore</div>
  <div class="sg-intro"><h1>Maths around Singapore</h1><p>${n} pages from Primary 1 to Secondary 3 about food, festivals, games and places you may know. Pick something you like. It is fine to try a page from another level.</p></div>
  ${THEMES.map(th => `<section class="sg-theme"><h2 style="color:${repaint(th.color)}"><span aria-hidden="true">${th.icon}</span> ${th.title}</h2>
    <ul class="sg-grid">${th.topics.filter(([id]) => sgReady(id)).map(([id]) => sgCard(id, 'h3')).join('')}</ul></section>`).join('')}
  <div class="navrow"><a class="btn alt" href="#/">← All levels</a><span></span></div>`;
}

function renderIndex() {
  document.title = 'SG Maths Thinkers · Primary 1 to Secondary 3';
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${(t.unit.kicker || 'Unit ' + t.unit.id) + ' · ' + topicLabel(t)}</option>`).join('');
  const doors = ready.map(({ L, topics }, i) => {
    const got = topics.reduce((n, t) => n + topicScore(TOPICS[t.id]).stars, 0);
    return `<li><a href="${L.home}">${shophouse(L.key, shortName(L), [0, 2, 1][i % 3])}<b>${L.sec ? shortName(L) : L.label}</b><span>${got ? `${got} of ${topics.length * 3} ★` : `${topics.length} pages`}</span></a></li>`;
  }).join('');
  main.innerHTML = `
  <section class="street-hero">
    <div class="street-in">
      <div class="street-top">
        <div>
          <h1>Which shophouse will you visit today?</h1>
          <p>Every house on Leo's street is full of maths puzzles set around Singapore, from <b>Primary 1</b> to <b>Secondary 3</b>. Knock on any door, or go straight to a topic.</p>
        </div>
        <form class="picker" id="picker">
          <label>Level <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
          <label>Topic <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
          <button class="btn coral" type="submit">Start here →</button>
        </form>
      </div>
      <ul class="street">${doors}<li><a href="#/sg">${shophouse('sg', 'Leo', 1, `<svg x="34" y="180" width="82" height="62" viewBox="-60 -62 120 92">${A.leo({ pose: 'wave', mood: 'happy' })}</svg>`)}<b>Leo's house</b><span>Maths by theme</span></a></li></ul>
    </div>
  </section>
  <section class="sg-home" aria-labelledby="sgHead">
    <div class="sg-head"><div><h2 id="sgHead">Maths around Singapore</h2><p>Find the maths in our food, festivals, games and shopping.</p></div><a class="btn small" href="#/sg">See all by theme →</a></div>
    <ul class="sg-grid">${FEATURED.filter(sgReady).map(id => sgCard(id, 'h3')).join('')}</ul>
  </section>
  <h2 class="level-head">All levels</h2>
  <div class="level-grid">${ready.map(({ L, topics }) => {
    const stars = topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
    return `<details class="level-card" data-level="${L.key}">
      <summary><span class="lc-door" style="background:${HOUSE[L.key].wall};border-color:${HOUSE[L.key].deep}"></span><span class="lc-name">${L.label}</span><span class="lc-meta">${topics.length} pages · ${stars}/${topics.length * 3} ★</span><a class="btn small" href="${L.home}">Open</a></summary>
      ${L.units.map(u => `<section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon] ? A.UNIT_ICONS[u.icon]() : ''}<div><small>${u.kicker || 'Unit ' + u.id}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol></section>`).join('')}
    </details>`; }).join('')}</div>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

function renderHome() {
  const L = current;
  document.title = `SG Maths Thinkers · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const hero = L.key === 's3' ? `
  <section class="hero hero-s3">
    <div>
      <h1>Secondary 3: <span>see why it works.</span></h1>
      <p>Wei Ming, Aisyah, Arjun and Chloe are in Sec 3 now, and Leo still drops by. Each topic opens with a real puzzle, asks you to <b>try first</b>, then breaks the ideas into <b>question types</b>: a worked example, an explorer to play with, and follow-ups. Pages marked <b>A-Math topic</b>, <b>Sec 4 topic</b> or <b>Beyond O-level</b> go further than this year's Mathematics syllabus.</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">Start with Topic ${first.n} →</a>` : ''}
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo"><img src="img/s3/hero.webp?v=2" width="1200" height="675" alt="${S3_HERO}"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : L.key === 's2' ? `
  <section class="hero hero-s2">
    <div>
      <h1>Secondary 2: <span>prove it, then use it.</span></h1>
      <p>Wei Ming, Aisyah, Arjun and Chloe are in Sec 2 now, and Leo still drops by. Each topic opens with a real puzzle, asks you to <b>try first</b>, then breaks the ideas into <b>question types</b>: a worked example, an explorer to play with, and follow-ups. Pages marked <b>Beyond Sec 2</b> or <b>Sec 3 topic</b> go further than this year's syllabus.</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">Start with Topic ${first.n} →</a>` : ''}
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo"><img src="img/s2/hero.webp?v=2" width="1200" height="675" alt="${S2_HERO}"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : L.key === 's1' ? `
  <section class="hero hero-s1">
    <div>
      <h1>Secondary 1: <span>think it through.</span></h1>
      <p>Wei Ming, Aisyah, Arjun and Chloe are in Sec 1 now, and Leo is still around to help. Each topic breaks a kind of problem into <b>question types</b>: study one fully worked example, then try the follow-ups. Finish with Topic Practice and an Exam Style round. Pages marked <b>Beyond Sec 1</b> go further than the school syllabus.</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">Start with Topic ${first.n} →</a>` : ''}
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo">${S1_HERO ? `<img src="img/s1/hero.webp?v=2" width="1200" height="675" alt="${S1_HERO}">` : ''}<div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : L.key === 'p1' ? `
  <section class="hero hero-p1">
    <div>
      <h1>Hello, I'm <span>Leo!</span></h1>
      <p>Primary 1 is here! Leo the lion cub brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Singapore. Check your answers straight away, get hints, and see worked solutions.</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">Start with Topic ${first.n} →</a>` : ''}
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo"><img src="img/p1/hero.webp?v=2" width="1200" height="675" alt="${HERO1_ALT}"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : L.key === 'p2' ? `
  <section class="hero hero-p2">
    <div>
      <h1>Let's think with <span>Leo!</span></h1>
      <p>Primary 2 is here! Leo the lion cub brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Singapore. Check your answers straight away, get hints, and see worked solutions.</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">Start with Topic ${first.n} →</a>` : ''}
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo"><img src="img/p2/hero.webp?v=2" width="1200" height="675" alt="${HERO2_ALT}"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : L.key === 'p3' ? `
  <section class="hero hero-p3">
    <div>
      <h1>Puzzle time with <span>Leo!</span></h1>
      <p>Primary 3 is here! Leo the lion cub brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Singapore. Check your answers straight away, get hints, and see worked solutions.</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">Start with Topic ${first.n} →</a>` : ''}
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo"><img src="img/p3/hero.webp?v=2" width="1200" height="675" alt="${HERO3_ALT}"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : L.key === 'p6' ? `
  <section class="hero hero-p6">
    <div>
      <h1>Ready for the <span>big leagues?</span></h1>
      <p>Primary 6 puzzles are here! Leo the lion cub brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Singapore. Check your answers straight away, get hints, and see worked solutions.</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">Start with Topic ${first.n} →</a>` : ''}
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo"><img src="img/p6/hero.webp?v=2" width="1200" height="675" alt="${HERO6_ALT}"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : L.key === 'p5' ? `
  <section class="hero hero-p5">
    <div>
      <h1>Level up your <span>maths thinking!</span></h1>
      <p>Primary 5 is here! Leo the lion cub is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Singapore. Check your answers straight away, get hints, and see worked solutions.</p>
      ${first ? `<a class="btn coral" href="#/t/${first.id}">Start with Topic ${first.n} →</a>` : ''}
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo"><img src="img/p5/hero.webp?v=2" width="1200" height="675" alt="Wei Ming, Aisyah, Arjun and Chloe play a board game on a round stone table at an HDB void deck"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>` : `
  <section class="hero hero-p4">
    <div>
      <h1>Think like a <span>maths detective!</span></h1>
      <p>Join Leo the lion cub and friends for puzzles set around Singapore: hawker centres, the MRT and more. Every question checks your answer straight away, gives hints, and shows you how to solve it.</p>
      <a class="btn coral" href="#/t/${first.id}">Start with Topic 1 →</a>
      <a class="btn alt" href="#/about" style="margin-left:6px">For parents &amp; teachers</a>
    </div>
    <div class="hero-art hero-photo"><img src="img/p4/hero.webp?v=2" width="1200" height="675" alt="${HERO4_ALT}"><div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo the lion cub')}</div></div>
  </section>`;
  main.innerHTML = `${levelSwitch()}${hero.replace('<section class="hero ', `<section style="--wall:${HOUSE[L.key].wall};--deep:${HOUSE[L.key].deep}" class="hero `)}
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag" style="background:${p.color}">${p.tag || 'Part ' + p.id}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon]()}<div><small>${u.kicker || 'Unit ' + u.id}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => A.leoFace(m || 'teach'),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>That page isn't ready yet</h2><p><a href="#/">Back to all levels</a></p></div>`; return; }
  document.title = `${meta.title} · SG Maths Thinkers`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || 'Challenge') : `Topic ${meta.n}`;
  if (t.types) return renderTypesPage(t, meta, label, prev, next);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › Unit ${u.id}: ${u.title}</div>
  <section class="topic-hero" style="background:${u.color}">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico" style="background:var(--sun-l)">🔍</div><h2>${t.explore.title || 'Let\'s Explore'}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">Next step ▶</button><button class="btn alt small" id="allSteps">Show all</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico" style="background:var(--grape-l)">💡</div><h2>Remember</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#0b6f61', '#b8385c', '#1f5f8c', '#8f5b00'][j % 4]; return `<div class="key" style="border-color:${c}"><h4 style="color:${c}">${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico" style="background:var(--leaf-l)">✏️</div><h2>Practise</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>Notes for parents &amp; teachers</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : 'Topic ' + prev.n}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : 'Topic ' + next.n + ': ' + next.title} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">Back to all topics</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = `Step ${shown} of ${steps.length}`;
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = 'All done ✓'; main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${sc.stars} of 3 stars">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${sc.done} of ${sc.total} questions solved</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${Math.round(100 * sc.done / sc.total)}%"></i></div>
      <small style="color:var(--ink-soft)">Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.</small></div>
      <button class="btn alt small" id="resetT">Start again</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm('Clear your answers for this topic?')) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  mountNumberNote(main);
  update();
  sectionNav(main, [
    { label: 'Example', el: main.querySelector('#explore') },
    { label: 'Key idea', el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], stillOpen(t.id));
}

// for the section links: does this question on the page still need an answer?
const stillOpen = id => el => !['first', 'later', 'proof'].includes(getQ(id, el.id.slice(2))?.status);
// ---------- Secondary pages: question-type cards ----------
function renderTypesPage(t, meta, label, prev, next) {
  const u = meta.unit, L = LEVELS[meta.level];
  const navName = x => x.feature ? x.title : 'Topic ' + x.n + (x === next ? ': ' + x.title : '');
  const beyond = t.beyond ? `<span class="beyond" title="This goes further than the MOE ${L.label} syllabus">${t.beyond}</span>` : '';
  main.innerHTML = `
  <div class="crumbs"><a href="${L.home}">${L.label}</a> › ${u.chapter ? u.chapter + ' › ' : ''}${u.title}</div>
  <section class="topic-hero sec" style="background:${u.color}">
    <div>
      <div class="kicker">${label} ${beyond}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(x => `<span class="chip">${x}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>
  ${t.lead ? `<section class="section"><div class="card lead">${fmt(t.lead.text)}${t.lead.art ? `<div class="art-inline">${t.lead.art()}</div>` : ''}</div></section>` : ''}
  ${t.hook ? hookHTML(t.hook) : ''}
  <div class="card score-card" id="score" style="margin:18px 0"></div>
  ${t.types.map((ty, k) => `
  <section class="section type-sec" id="type-${k + 1}">
    <div class="section-title"><div class="ico" style="background:${u.color}22;color:${u.color}">${ty.icon || (k + 1)}</div><h2>${ty.label || 'Type ' + (k + 1)}: ${ty.title}</h2>${ty.idea ? `<span class="idea">${ty.idea}</span>` : ''}</div>
    <div class="card worked">
      <div class="worked-head">${ty.master.try ? 'Try it first, then see the method' : 'Worked example'}</div>
      <div class="q-prompt">${fmt(ty.master.prompt)}</div>
      ${ty.master.art ? `<div class="q-art">${ty.master.art()}</div>` : ''}
      ${ty.master.try ? `<div class="try-first" data-try="${k}"></div>` : ''}
      <div class="reveal" data-reveal="${k}"${ty.master.try ? ' hidden' : ''}>
      ${ty.explorer && !ty.explorer.after ? `<div data-ex="${k}"></div>` : ''}
      <div class="wsteps" data-k="${k}"></div>
      <div class="step-controls"><button class="btn sun small" data-next="${k}">Next step ▶</button><button class="btn alt small" data-all="${k}">Show all</button><span class="step-count" data-count="${k}"></span></div>
      ${ty.master.tip ? `<div class="tip" data-tip="${k}" hidden><div class="who">${A.leoFace('teach')}</div><div><b>Leo's tip.</b> ${fmt(ty.master.tip)}</div></div>` : ''}
      </div>
    </div>
    ${ty.practice && ty.practice.length ? `<h3 class="follow">Your turn</h3><div class="qlist" data-q="${k}"></div>` : ''}
  </section>`).join('')}
  ${t.practice && t.practice.length ? `<section class="section" id="practice">
    <div class="section-title"><div class="ico" style="background:var(--leaf-l)">✏️</div><h2>${t.practiceTitle || 'Topic Practice'}</h2></div>
    <div class="qlist" id="qlist"></div>
  </section>` : ''}
  ${t.adult ? `<details class="adult card"><summary>Notes for parents &amp; teachers</summary><div>${fmt(t.adult)}</div></details>` : ''}
  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : 'Topic ' + prev.n}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${navName(next)} →</a>` : `<a class="btn" href="${L.home}">Back to all topics</a>`}
  </div>`;

  t.types.forEach((ty, k) => {
    const box = main.querySelector(`.wsteps[data-k="${k}"]`), steps = ty.master.steps;
    const nb = main.querySelector(`[data-next="${k}"]`), ab = main.querySelector(`[data-all="${k}"]`), cnt = main.querySelector(`[data-count="${k}"]`);
    let shown = 0;
    const add = () => {
      if (shown >= steps.length) return;
      const st = steps[shown++];
      box.insertAdjacentHTML('beforeend', `<div class="ws"><div class="why">${fmt(st.why || '')}</div><div class="work">${fmt(st.text)}${st.art ? `<div class="art-inline">${st.art()}</div>` : ''}</div></div>`);
      cnt.textContent = `Step ${shown} of ${steps.length}`;
      if (shown >= steps.length) { nb.disabled = true; nb.textContent = 'All done ✓'; ab.style.display = 'none'; const tp = main.querySelector(`[data-tip="${k}"]`); if (tp) tp.hidden = false; }
    };
    add();
    nb.onclick = add; ab.onclick = () => { while (shown < steps.length) add(); };
    const exEl = main.querySelector(`[data-ex="${k}"]`);
    if (exEl) mountExplorer(exEl, ty.explorer);
    const tf = main.querySelector(`[data-try="${k}"]`);
    if (tf) mountTry(tf, ty.master.try, () => { main.querySelector(`[data-reveal="${k}"]`).hidden = false; });
  });
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${sc.stars} of 3 stars">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${sc.done} of ${sc.total} questions solved</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">Stars count every "Your turn" question and the Topic Practice. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.</small></div>
      <button class="btn alt small" id="resetT">Start again</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm('Clear your answers for this page?')) { resetTopic(t.id); renderTopic(t.id); } };
  };
  if (t.hook) mountHook(t, update);
  t.types.forEach((ty, k) => { const ql = main.querySelector(`.qlist[data-q="${k}"]`); if (ql) ty.practice.forEach((q, j) => {
    if (q.exit) ql.insertAdjacentHTML('beforeend', `<div class="exam-band"><span>Exit question</span> One short check before you stop or carry on.</div>`);
    // An explorer with `after` waits until that question has been tried, so it checks a prediction instead of giving the answer.
    const waits = ty.explorer?.after === q.id;
    const card = renderQuestion(q, (k + 1) + '.' + (j + 1), t.id, () => { update(); if (waits) openExplorer(); });
    ql.append(card);
    let box = null;
    function openExplorer() {
      if (box || !getQ(t.id, q.id)) return;
      box = document.createElement('div'); card.after(box); mountExplorer(box, ty.explorer);
    }
    if (waits) openExplorer();
    if (q.exit) ql.insertAdjacentHTML('beforeend', `<p class="stop-here">This is a good place to stop. Your work is saved on this device.</p>`);
  }); });
  const ql = main.querySelector('#qlist');
  if (ql) {
    let examShown = false;
    t.practice.forEach((q, j) => {
      if (q.exam && !examShown) { examShown = true; ql.insertAdjacentHTML('beforeend', `<div class="exam-band"><span>Exam Style</span> Questions in the style of a school exam paper.</div>`); }
      ql.append(renderQuestion(q, j + 1, t.id, update));
    });
  }
  mountNumberNote(main);
  update();
  sectionNav(main, [
    ...t.types.map((ty, k) => ({ label: ty.label || 'Type ' + (k + 1), name: `${ty.label || 'Type ' + (k + 1)}: ${ty.title}, worked example`, el: main.querySelector(`#type-${k + 1}`) })),
    ...(ql ? [{ label: 'Practice', el: main.querySelector('#practice') }] : []),
  ], stillOpen(t.id));
}

// ---------- Try it first (productive struggle) ----------
// spec: { ask, template, blanks, nudge?(values) → string, hint? }. Not scored: a first attempt is for thinking, not for stars.
// The method stays hidden until the pupil has had a go (any answer) or asks for it.
function mountTry(el, spec, reveal) {
  el.innerHTML = `<div class="tf-head">✋ Your turn first</div>
    <p class="tf-ask">${fmt(spec.ask || 'Have a go before you see the method. Guess, test a number, draw something: any start counts.')}</p>
    <div class="blanks">${renderTemplate(spec.template, spec.blanks)}</div>
    <div class="step-controls"><button class="btn small" data-c>Check my idea</button><button class="btn alt small" data-s>I've had a go, show me</button></div>
    <div class="tf-fb" aria-live="polite"></div>`;
  const ins = [...el.querySelectorAll('.blank')].sort((a, b) => a.dataset.i - b.dataset.i), fb = el.querySelector('.tf-fb');
  let tries = 0, open = false;
  const show = msg => { if (msg) fb.innerHTML = msg; if (!open) { open = true; reveal(); el.querySelector('[data-s]').remove(); } };
  el.querySelector('[data-c]').onclick = () => {
    const vals = ins.map(i => i.value.trim());
    if (vals.every(v => !v)) { fb.innerHTML = 'Type something first, even a guess. A wrong guess still tells you which way to go.'; return; }
    if (vals.some((v, i) => grouped(v, spec.blanks[i]))) { fb.innerHTML = SAY.sep[0]; return; }
    const ctx = boxContext(spec), oks = spec.blanks.map((b, i) => checkBlank(b, vals[i], ctx[i]));
    ins.forEach((i, j) => { i.classList.toggle('ok', oks[j]); i.classList.toggle('bad', !oks[j]); });
    tries++;
    if (oks.every(Boolean)) { show(`<div class="tf-good"><b>You cracked it!</b> Now compare your way with the method below. Is it quicker? Would it still work with harder numbers?</div>`); el.querySelector('[data-c]').disabled = true; return; }
    const nudge = spec.nudge ? spec.nudge(vals) : '';
    fb.innerHTML = `<div class="tf-try"><b>Not yet, and that's fine.</b> ${nudge || fmt(spec.hint || 'Test your answer against every fact in the question.')}</div>`;
    if (tries >= 2) show(fb.innerHTML + `<div class="tf-note">You've wrestled with it, so the method will make more sense now. It is below.</div>`);
  };
  el.querySelector('[data-s]').onclick = () => show(tries ? '' : `<div class="tf-note">Fair enough. Read the method, then cover it and try the "Your turn" questions on your own.</div>`);
}

// ---------- Opening puzzle: a real Singapore problem, met before any method ----------
function hookHTML(h) {
  return `<section class="section hook" id="puzzle">
    <div class="section-title"><div class="ico" style="background:var(--sun-l)">🧩</div><h2>${h.kicker || 'Start here'}: ${h.title}</h2></div>
    <div class="card hook-card">
      <div class="hook-story">${fmt(h.story)}</div>
      ${h.cards ? `<div class="quotes">${h.cards.map(c => `<div class="quote" style="border-color:${c.color}"><div class="qt-name" style="color:${c.color}">${c.name}</div><div class="qt-where">${c.where}</div><div class="qt-price">${fmt(c.price)}</div></div>`).join('')}</div>` : ''}
      ${h.talk ? `<div class="steps">${h.talk.map(stepHTML).join('')}</div>` : ''}
      <div class="try-first" id="hookTry"></div>
      <div class="hook-rest" hidden>
        <div id="hookEx"></div>
        ${h.build ? `<div class="build">
          <div class="tf-head">🔤 ${h.build.head || 'Now say it in algebra'}</div>
          <p>${fmt(h.build.intro)}</p>
          ${h.build.rows.map((r, i) => `<div class="build-row"><span>${fmt(r.label)}</span><input class="blank wide" data-b="${i}" inputmode="text" autocomplete="off" aria-label="${r.label.replace(/<[^>]+>/g, '')}"><span class="build-ok" data-ok="${i}" aria-live="polite"></span></div>`).join('')}
          <div class="step-controls"><button class="btn alt small" id="buildShow">Show me the expressions</button></div>
        </div>` : ''}
        <div class="hook-eq" hidden>${fmt(h.build ? h.build.after : h.after || '')}</div>
        <div class="hook-decide" hidden><div class="tf-head">✅ Back to the real decision</div><div class="qlist" id="hookQ"></div>
          ${h.wrap ? `<div class="steps hook-wrap">${h.wrap.map(stepHTML).join('')}</div>` : ''}</div>
      </div>
    </div>
  </section>`;
}
const stepHTML = st => `<div class="step"><div class="who">${WHO[st.who] ? WHO[st.who](st.mood) : ''}</div><div class="bubble">${fmt(st.text)}</div></div>`;
function mountHook(t, update) {
  const h = t.hook, rest = main.querySelector('.hook-rest');
  mountTry(main.querySelector('#hookTry'), h.try, () => { rest.hidden = false; if (!h.build) finish(); });
  if (h.explorer) mountExplorer(main.querySelector('#hookEx'), h.explorer);
  const ins = [...main.querySelectorAll('.build [data-b]')];
  const finish = () => {
    main.querySelector('.hook-eq').hidden = false; main.querySelector('.hook-decide').hidden = false;
    const btn = main.querySelector('#buildShow'); if (btn) btn.remove();
  };
  const check = () => {
    const oks = ins.map((inp, i) => {
      const ok = checkBlank({ kind: 'expr', answer: h.build.rows[i].answer }, inp.value);
      inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok && inp.value.trim().length >= 3);
      main.querySelector(`[data-ok="${i}"]`).textContent = ok ? '✓ matches' : '';
      return ok;
    });
    if (oks.every(Boolean)) finish();
  };
  ins.forEach(i => i.addEventListener('input', check));
  if (h.build) main.querySelector('#buildShow').onclick = () => { ins.forEach((inp, i) => { inp.value = h.build.rows[i].show || h.build.rows[i].answer; }); check(); };
  if (h.decide) main.querySelector('#hookQ').append(renderQuestion(h.decide, '★', t.id, update));
}
const S2_HERO = 'Four Sec 2 students at a workshop bench fit yellow triangle panels into a bamboo frame, with sketchbooks of triangles in front of them and HDB blocks outside the window';
const S3_HERO = 'Four Sec 3 students in a sunny courtyard: one draws a chalk circle with a peg and string, one rules a chalk triangle, one looks up at HDB blocks through binoculars and one takes notes';
const S1_HERO = 'Four secondary school students study shapes, a paper cube and its net at a library table, with shophouse roofs and city towers outside the window';

// AI illustration: { src, alt, w, h }
const HERO4_ALT = 'Wei Ming, Aisyah, Arjun and Chloe solve shape puzzles with paper triangles on the five-foot way of a row of Peranakan shophouses';
const HERO1_ALT = 'Wei Ming, Aisyah, Arjun and Chloe build towers of coloured blocks on the sand in front of a mosaic dragon playground, with HDB blocks behind';
const HERO2_ALT = 'Wei Ming, Aisyah, Arjun and Chloe plant a row of young trees and flowers in a community garden between HDB blocks';
const HERO3_ALT = 'Wei Ming, Aisyah, Arjun and Chloe fly kites on a rooftop lawn by Marina Bay, with the Supertrees behind them';
const HERO6_ALT = 'Wei Ming, Aisyah, Arjun and Chloe build a model bridge and 3D shapes from sticks and paper on a rooftop garden at sunset';
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = 'My Stars · SG Maths Thinkers';
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : `Topic ${t.n}: ${t.title}`}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${sc.independent} on your own</small>` : ''}</td><td style="color:var(--star);font-size:22px;white-space:nowrap" aria-label="${sc.stars} of 3 stars">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), 'Leo')}</div>
    <div><h1 style="margin:0">My Stars</h1><p style="margin:0">You have collected <b style="font-size:26px;color:var(--teal)">${total}</b> ${total === 1 ? 'star' : 'stars'} so far. Keep going!</p><p style="margin:6px 0 0"><small>This is the work saved in this browser. If several children share this device, their work is mixed together here, so please don't use the stars as a report of what one child can do.</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">Topic</th><th>Solved</th><th>Stars</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">Clear all my progress</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm('Clear ALL progress on this device?')) { resetAll(); renderProgress(); } };
}

function renderAbout() {
  document.title = 'For Parents & Teachers · SG Maths Thinkers';
  main.innerHTML = `<div class="card">
  <h1>For parents &amp; teachers</h1>
  <p><b>SG Maths Thinkers</b> is free, interactive enrichment practice for pupils from <b>Primary 1</b> to <b>Secondary 3</b>. Each level's topic sequence follows a popular maths-thinking workbook, but every explanation, question and story here is <b>original</b> and set in everyday Singapore life. The secondary levels follow problem-solving workbooks organised by question types, with worked examples, exam-style practice and self-check proofs. Secondary 2 and Secondary 3 also open each topic with a real puzzle to try before any method. The scene illustrations at every level, from Primary 1 to Secondary 3, are AI-generated; Leo the lion cub and all maths diagrams are hand-drawn, and every diagram is drawn to match the numbers in its question.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>Syllabus fit</h3>
  <p>Many topics go <b>beyond</b> the MOE syllabus for the level on purpose, for example comparing speeds and counting games in P1, perimeter and area on grids in P2, decimals and areas in P3, recurring decimals in P4, the "whole part" and "decimal part" of a number in P5, or negative numbers and cylinders in P6, which are Secondary 1 and 2 ideas. In the secondary levels, a tag at the top of the page says when a topic is enrichment, belongs to a later year or to Additional Mathematics, or goes beyond O-level. They are enrichment ideas for curious pupils. Each topic has a short note showing how it links to school work, and the <a href="align.html">syllabus map</a> lists the MOE topics that every page matches.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>) and mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Whole numbers are typed with digits only: <code>20000</code>, not <code>20,000</code>, <code>20.000</code> or <code>20 000</code>. A decimal can have a point or a comma (<code>0.5</code> or <code>0,5</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. You can leave the unit out. If your child types one, it must be the unit the question asks for, so <code>80 kg</code> is not accepted for a length in centimetres.</p>
  <p>In Secondary 2 and 3 some answers must be <b>exact</b>: type square roots and π as <code>2√3</code>, <code>2sqrt3</code> or <code>3pi</code>, not as a rounded decimal. The line under the box shows how to type inequalities, pairs and expressions.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="https://github.com/computingsg/mathsg/issues" rel="noopener">GitHub project page</a>.</p>
  </div>`;
}

route();
