// align.html: which MOE syllabus topics each page of the site practises, and what each syllabus still needs.
import { SYLLABUSES as SYL, TOPICS, PAGES } from './content/align.js?v=20261229f';
import { UNITS as P4 } from './content/catalog.js';
import { UNITS as P1 } from './content/p1/catalog.js';
import { UNITS as P2 } from './content/p2/catalog.js';
import { UNITS as P3 } from './content/p3/catalog.js';
import { UNITS as P5 } from './content/p5/catalog.js';
import { UNITS as P6 } from './content/p6/catalog.js';
import { UNITS as S1 } from './content/s1/catalog.js';
import { UNITS as S2 } from './content/s2/catalog.js';
import { UNITS as S3 } from './content/s3/catalog.js';

const LEVELS = [['Primary 1', P1], ['Primary 2', P2], ['Primary 3', P3], ['Primary 4', P4], ['Primary 5', P5], ['Primary 6', P6],
  ['Secondary 1', S1], ['Secondary 2', S2], ['Secondary 3', S3]].map(([name, units], i) => ({ name, units, rank: i + 1 }));
const ORDER = Object.keys(SYL);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const $ = id => document.getElementById(id);

/** How high a syllabus entry sits: P1 is 1, Secondary 1 is 7, Secondary 3/4 and A-Math are 9, pre-university is 11. */
const rankOf = (s, level) => s === 'P' ? +level : s[0] === 'A' ? 9 : s[0] === 'G' ? 6 + +level : 11;
const SEC = { 1: 'Sec 1', 2: 'Sec 2', 3: 'Sec 3/4' };
const levelName = (s, level) => s === 'P' ? `Pri ${level}` : s[0] === 'G' ? `${SYL[s].tag} ${SEC[level]}` : SYL[s].tag;

/** One tag for each level of each syllabus that has the topic. */
function chips(key, part, only) {
  const out = [];
  for (const s of ORDER) {
    if (only && s !== only) continue;
    const byLevel = {};
    for (const [level, code] of TOPICS[key].in[s] || []) (byLevel[level] ||= []).push(code);
    for (const [level, codes] of Object.entries(byLevel)) {
      out.push(`<span class="syl ${s}${part ? ' part' : ''}"><b>${levelName(s, level)}</b> ${esc(codes.join(', '))}${part ? ' <i>part</i>' : ''}</span>`);
    }
  }
  return out.join(' ');
}

/** Where the page sits against its own level, worked out from its topics. */
function fit(page, rank) {
  if (page.mixed) return ['mixed', 'Mixed review'];
  if (!page.topics.length) return ['none', 'Enrichment'];
  const ranks = part => page.topics.filter(t => t.part === part).flatMap(t => Object.entries(TOPICS[t.key].in).flatMap(([s, at]) => at.map(([l]) => rankOf(s, l))));
  const full = ranks(false), some = ranks(true);
  if (full.includes(rank)) return ['at', 'At level'];
  if (full.length) return full.some(r => r > rank) ? ['up', 'Runs ahead'] : ['down', 'Earlier level'];
  if (some.includes(rank)) return ['at', 'Partly at level'];
  return some.some(r => r > rank) ? ['up', 'Previews later work'] : ['down', 'Uses earlier work'];
}

const rows = LEVELS.flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ L, u, t, page: PAGES[t.id], fit: fit(PAGES[t.id], L.rank) }))));
const unitName = u => u.chapter ? (u.kicker === u.chapter ? u.title : `${u.kicker}: ${u.chapter === u.title ? u.title : `${u.chapter}, ${u.title.toLowerCase()}`}`) : `Unit ${u.id}: ${u.title}`;
const pageName = t => /^\d+$/.test(t.n) ? `${t.n}. ${t.title}` : t.title;
const link = t => `./#/t/${t.id}`;
const has = (page, s, fullOnly) => page.topics.some(x => TOPICS[x.key].in[s] && !(fullOnly && x.part));

const state = { tag: '', level: '', view: 'pages', full: false };
const readHash = () => { const q = new URLSearchParams(location.hash.slice(1));
  const tag = q.get('tag') === 'AM' ? 'A3' : q.get('tag'); state.tag = ORDER.find(s => s === tag || SYL[s].tag === tag) || ''; // older links use the short keys
  state.view = q.get('view') === 'topics' ? 'topics' : 'pages';
  state.level = LEVELS[q.get('level') - 1] ? q.get('level') : ''; state.full = q.get('full') === '1'; };
function writeHash() { const q = new URLSearchParams();
  if (state.view === 'topics') q.set('view', 'topics'); if (state.tag) q.set('tag', SYL[state.tag].tag);
  if (state.view === 'pages' && state.level) q.set('level', state.level); if (state.view === 'pages' && state.full) q.set('full', '1');
  history.replaceState(null, '', q.size ? '#' + q : location.pathname + location.search); }

function renderPages() {
  const shown = rows.filter(r => (!state.level || r.L.rank === +state.level) && (!state.tag || has(r.page, state.tag, state.full)) && (state.tag || !state.full || r.page.topics.some(t => !t.part)));
  let html = '', level, unit;
  for (const r of shown) {
    if (r.L !== level) { html += `${level ? '</tbody></table>' : ''}<h2>${r.L.name}</h2><table class="al"><thead><tr><th scope="col">Page</th><th scope="col">Syllabus topics</th></tr></thead><tbody>`; level = r.L; unit = null; }
    if (r.u !== unit) { html += `<tr class="al-unit"><th colspan="2" scope="colgroup">${esc(unitName(r.u))}</th></tr>`; unit = r.u; }
    const lines = r.page.topics.filter(t => !(state.full && t.part) && (!state.tag || TOPICS[t.key].in[state.tag])).map(t => `<li><span>${esc(TOPICS[t.key].label)}</span> ${chips(t.key, t.part, state.tag)}</li>`).join('');
    html += `<tr><td><a href="${link(r.t)}">${pageName(r.t)}</a><span class="fit ${r.fit[0]}">${r.fit[1]}</span></td><td>${lines ? `<ul>${lines}</ul>` : r.page.mixed ? 'Reviews the topics of this level.' : 'Not in any of the syllabuses.'}</td></tr>`;
  }
  $('out').innerHTML = shown.length ? html + '</tbody></table>' : `<p class="card">No page matches ${state.tag ? SYL[state.tag].tag : 'this'}${state.level ? ' in ' + LEVELS[state.level - 1].name : ''}${state.full ? ' in full. Untick “Full matches only” to see pages that cover part of a topic.' : '.'}</p>`;
  $('count').textContent = `${shown.length} of ${rows.length} pages`;
}

function renderTopics() {
  const list = state.tag ? [state.tag] : ORDER; let html = ''; 
  for (const s of list) {
    const groups = {}; const n = { full: 0, part: 0, none: 0 };
    for (const [key, t] of Object.entries(TOPICS)) if (t.in[s]) (groups[t.in[s][0][0]] ||= []).push(key);
    let body = '';
    for (const [level, keys] of Object.entries(groups)) {
      if (level) body += `<tr class="al-unit"><th colspan="2" scope="colgroup">${levelName(s, level)}</th></tr>`;
      for (const key of keys) {
        const uses = part => rows.filter(r => r.page.topics.some(t => t.key === key && t.part === part));
        const full = uses(false), some = uses(true), kind = full.length ? 'full' : some.length ? 'part' : 'none';
        n[kind]++;
        const links = (rs, what) => rs.length ? `<p><b>${what}:</b> ${rs.map(r => `<a href="${link(r.t)}">${r.t.title}</a> <small>${r.L.name.replace('Primary ', 'P').replace('Secondary ', 'Sec ')}</small>`).join(' · ')}</p>` : '';
        body += `<tr class="${kind}"><td>${esc(TOPICS[key].label)}<br>${chips(key, false, s)}</td><td>${kind === 'none' ? '<b class="gap">No page yet</b>' : links(full, 'Practised in') + links(some, 'Partly in')}</td></tr>`;
      }
    }
    html += `<h2>${SYL[s].name} (${SYL[s].tag})</h2><p class="cover">${n.full} ${n.full === 1 ? 'topic' : 'topics'} practised, ${n.part} touched in part, ${n.none} with no page yet. <a href="${SYL[s].url}">MOE syllabus (PDF)</a>, ${SYL[s].note}.</p>
      <table class="al"><thead><tr><th scope="col">Syllabus topic</th><th scope="col">Pages on this site</th></tr></thead><tbody>${body}</tbody></table>`;
  }
  $('out').innerHTML = html; $('count').textContent = state.tag ? '' : 'Choose a syllabus above to see one at a time.';
}

function render() {
  document.querySelectorAll('[data-tag]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tag === state.tag));
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === state.view));
  $('pageOnly').hidden = state.view !== 'pages'; $('level').value = state.level; $('full').checked = state.full;
  (state.view === 'pages' ? renderPages : renderTopics)(); writeHash();
}

$('tags').innerHTML = `<button type="button" data-tag="">All</button>` + ORDER.map(s => `<button type="button" class="${s}" data-tag="${s}">${SYL[s].tag} <small>${rows.filter(r => has(r.page, s)).length}</small></button>`).join('');
$('level').innerHTML = '<option value="">All levels</option>' + LEVELS.map(L => `<option value="${L.rank}">${L.name}</option>`).join('');
$('sources').innerHTML = ORDER.map(s => `<li><b>${SYL[s].tag}</b>: <a href="${SYL[s].url}">${SYL[s].name}</a> (${SYL[s].note})</li>`).join('');
document.addEventListener('click', e => { const b = e.target.closest('[data-tag],[data-view]'); if (!b) return;
  if ('tag' in b.dataset) state.tag = b.dataset.tag; else state.view = b.dataset.view; render(); });
$('level').addEventListener('change', e => { state.level = e.target.value; render(); });
$('full').addEventListener('change', e => { state.full = e.target.checked; render(); });
addEventListener('hashchange', () => { readHash(); render(); });
readHash(); render();
