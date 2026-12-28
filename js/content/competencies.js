// Primary · which questions practise MOE's emerging 21st-century competencies. See AUTHORING.md section 15a.
// One place to review: page id → { question id: label }. The labels are the keys of THINK in engine.js.
// Tag a question only if the pupil has to do it to answer. A festival or a place in the background does not count.
// First pass by Claude, December 2026; a teacher has not checked it yet.
import { TASKS, ABOUT } from './tasks21.js?v=20261229a';

export const TAGS = {
  p1t04: { g: 'sure' }, p1t05: { c: 'check' }, p1S1: { b: 'explain', f: 'sure' }, p1L2: { d: 'explain' },
  p2t01: { h: 'sure', i: 'sure' }, p2t02: { a: 'check' }, p2t03: { c: 'check' }, p2t14: { f: 'sure' }, p2t17: { i: 'adapt' },
  p2S3: { d: 'adapt', i: 'sure' }, p2L4: { i: 'error' }, p2L6: { a: 'culture' }, p2L7: { g: 'adapt' },
  p3t04: { d: 'error' }, p3L2: { a: 'sure', c: 'sure', i: 'sure' }, p3L3: { i: 'adapt' }, p3L5: { e: 'data', g: 'data' },
  t09: { e: 'error', h: 'adapt' }, t10: { f: 'compare' }, t25: { g: 'culture' }, t26: { a: 'sure' },
  S1: { e: 'adapt' }, S3: { a: 'home' }, L1: { d: 'compare' }, L3: { g: 'culture' }, L4: { c: 'data', e: 'data' },
  p5t02: { c: 'sure' }, p5t12: { c: 'compare' }, p5t13: { d: 'adapt' }, p5t15: { c: 'data' }, p5t19: { b: 'explain' }, p5t22: { f: 'adapt' }, p5t23: { d: 'adapt' },
  p5S1: { h: 'adapt' }, p5S4: { h: 'sure' }, p5L2: { c: 'compare' }, p5L3: { f: 'data' }, p5L4: { d: 'home', e: 'compare' }, p5CZ: { b: 'adapt' },
  p6L1: { f: 'compare' }, p6L3: { e: 'compare' },
};

// label → [the part of the framework it builds, a question an adult can ask]
export const BUILDS = {
  error: ['critical thinking', 'What went wrong here, and how do you know?'],
  check: ['critical thinking', 'Does that answer make sense?'],
  compare: ['critical thinking', 'Which way would you choose, and why?'],
  sure: ['critical thinking', 'How can you be sure?'],
  adapt: ['adaptive thinking', 'What changed, and what must change in your plan?'],
  create: ['inventive thinking', 'How did you come up with it? How did you test it?'],
  explain: ['communication', 'Can you explain it so that a younger child could follow?'],
  team: ['collaboration', 'What did your partner know that you did not?'],
  data: ['information skills', 'What does this tell us, and what does it not tell us?'],
  home: ['civic literacy', 'How does this help people who live here?'],
  culture: ['cross-cultural literacy', 'What did you learn about this tradition? What would you ask someone who keeps it?'],
  world: ['global literacy', 'What is different there, and what is the same?'],
};

const nums = a => (a.length === 1 ? 'question ' : 'questions ') + (a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));

/** Puts the labels and trial tasks on the primary pages in `topics` and adds a line to the adults' notes. */
export function addCompetencies(topics) {
  for (const [id, tasks] of Object.entries(TASKS)) if (topics[id]) topics[id].practice = [...topics[id].practice, ...tasks];
  for (const [id, tags] of Object.entries(TAGS)) if (topics[id]) for (const [qid, label] of Object.entries(tags)) {
    const q = topics[id].practice.find(x => x.id === qid);
    if (q) q.think = label;
  }
  for (const [id, t] of Object.entries(topics)) {
    if (/^s\d/.test(id) || !t.practice) continue; // the secondary pages have their own note
    const parts = {}, asks = [];
    t.practice.forEach((q, i) => {
      if (!BUILDS[q.think]) return;
      const [part, ask] = BUILDS[q.think];
      (parts[part] ??= []).push(i + 1);
      if (!asks.includes(ask)) asks.push(ask);
    });
    if (!asks.length) continue;
    t.adult = `${t.adult || ''}<br><b>21st-century competencies:</b> this page practises ${Object.entries(parts).map(([p, n]) => `${p} (${nums(n)})`).join(', ')}. <b>Ask:</b> "${asks.at(-1)}"${ABOUT[id] ? ' ' + ABOUT[id] : ''}`;
  }
  return topics;
}
