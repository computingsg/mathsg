// Fetches a topic's own file when a pupil opens the topic. Until then TOPICS holds an outline of it: its id, its
// picture and the ids of its questions, which is all that the home, level and My Stars pages use.
// tests.mjs checks that every topic loaded this way is the same as in index.js.
import { FILES, SUMMARY } from './summary.js';
import { addThink, sortPractice } from './order.js';

export const TOPICS = {};
for (const [id, [ids, img]] of Object.entries(SUMMARY)) TOPICS[id] = { id, img, practice: ids ? ids.split(' ').map(q => ({ id: q })) : [] };

const fileOf = {};
for (const [file, ids] of Object.entries(FILES)) for (const id of ids) fileOf[id] = file;

async function fetchFile(file) {
  const level = file.match(/^(s\d)\//)?.[1]; // the primary files have none
  const extra = level === 's1' ? import('./s1/think.js') : level ? null : import('./competencies.js?v=20261228b');
  const [{ default: topics }, more] = await Promise.all([import('./' + file), extra]);
  if (level === 's1') addThink(topics, more.THINK);
  if (level) sortPractice(topics); else more.addCompetencies(topics);
  return topics;
}
const files = {}; // file → the promise of its topics, so that the extras go in once
const loadFile = file => (files[file] ||= fetchFile(file).catch(e => { delete files[file]; throw e; }));

const loaded = new Set();
export const isLoaded = id => loaded.has(id);

/** Resolves to the whole topic. Rejects if its file does not arrive. */
export async function loadTopic(id) {
  if (!loaded.has(id)) {
    const topic = (await loadFile(fileOf[id]))[id];
    if (!topic) throw new Error(`${id} is not in ${fileOf[id]}`);
    if (SUMMARY[id][1]?.alt) topic.img = SUMMARY[id][1]; // a picture that index.js adds
    TOPICS[id] = topic;
    loaded.add(id);
  }
  return TOPICS[id];
}
