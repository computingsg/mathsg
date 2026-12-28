// The last touches to secondary topics. The level's index.js and load.js both use these, so a topic is the same however it arrives.

/** 21st Century Competencies: two tasks per topic join its Topic Practice, and a note joins the adults' notes. */
export function addThink(topics, THINK) {
  for (const [id, { qs, cc }] of Object.entries(THINK)) {
    const t = topics[id]; if (!t) continue;
    t.practice = [...(t.practice || []), ...qs];
    t.adult = (t.adult || '') + ' <b>21st Century Competencies.</b> ' + cc;
  }
}

// Keep each list in rising difficulty (stable), with the exam-style band last. An exit question closes its session.
const byLevel = list => list.map((q, i) => [q, i]).sort((a, b) => (!!a[0].exit - !!b[0].exit) || (!!a[0].exam - !!b[0].exam) || (a[0].level - b[0].level) || (a[1] - b[1])).map(x => x[0]);
export function sortPractice(topics) {
  for (const t of Object.values(topics)) {
    (t.types || []).forEach(ty => { ty.practice = byLevel(ty.practice || []); });
    t.practice = byLevel(t.practice || []);
  }
}
