/* notes-1~3.js 의 글을 화면에서 쓰는 모양으로 바꿈: {topics, examples, traps, ox} */
(function (G) {
  const MS = G.MS, two = s => { const p = s.split(' // '); return MS.L(p[0].trim(), (p[1] || p[0]).trim()); };
  const half = (v, i) => { const f = s => { const p = s.split(' → '); return i ? p.slice(1).join(' → ') : p[0]; }; return MS.L(f(v.ko), f(v.en)); };
  MS.notes = {};
  Object.keys(MS.noteText).forEach(id => {
    const n = MS.notes[id] = { topics: [], examples: [], traps: [], ox: [] };
    MS.noteText[id].trim().split('\n').forEach(line => {
      const m = /^([#=?>!ox]) (.*)$/.exec(line), v = two(m ? m[2] : line), end = a => a[a.length - 1];
      switch (m && m[1]) {
        case '#': n.topics.push({ h: v, body: [] }); break;
        case '=': end(n.topics).body.push({ f: 1, t: v }); break;
        case '?': n.examples.push({ q: v, steps: [] }); break;
        case '>': end(n.examples).steps.push(v); break;
        case '!': n.traps.push(v); break;
        case 'o': n.ox.push({ ok: true, t: v }); break;
        case 'x': n.ox.push({ ok: false, t: half(v, 0), why: half(v, 1) }); break;
        default: end(n.topics).body.push({ t: v });
      }
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
