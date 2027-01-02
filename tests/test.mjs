// 모든 문제 생성기를 반복 실행해 형식을 검사합니다.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { answers, term } from './answers.mjs';
const ctx = vm.createContext({});
for (const f of ['js/core.js', 'js/talk.js', 'js/talk-1.js', 'js/talk-1b.js', 'js/talk-2.js', 'js/talk-2b.js', 'js/talk-3.js', 'js/talk-4.js', 'js/talk-5.js', 'js/talk-6.js', 'js/talk-6b.js', 'js/talk-ap.js', 'js/talk-pc.js', 'js/talk-st.js', 'js/talk-ib.js', 'js/units-g2.js', 'js/units-g3.js', 'js/art.js', 'js/figures.js', 'js/book.js', 'js/easy.js', 'js/high.js', 'js/units-g1.js', 'js/units-h1.js', 'js/units-h2.js', 'js/units-h3.js', 'js/keylib.js', 'js/units-ap.js', 'js/units-pc.js', 'js/units-st.js', 'js/units-ib.js', 'js/units-ib2.js', 'js/extra.js', 'js/geo.js', 'js/pics.js', 'js/comic.js', 'js/canada.js', 'js/apib.js', 'js/english.js', 'js/notes-1.js', 'js/notes-2.js', 'js/notes-3.js', 'js/notes-ap.js', 'js/notes-pc.js', 'js/notes-st.js', 'js/notes-ib.js', 'js/concepts.js', 'js/key-1.js', 'js/key-2.js', 'js/key-3.js', 'js/exlib.js', 'js/ex-1.js', 'js/ex-2.js', 'js/ex-3.js', 'js/art-ap.js', 'js/art-pc.js', 'js/art-st.js', 'js/art-ib.js', 'js/story-1.js', 'js/story-2.js', 'js/story-3.js', 'js/story-4.js', 'js/story-5.js', 'js/story-6.js', 'js/story-7.js', 'js/story-8.js', 'js/story-9.js', 'js/why-art.js', 'js/notes.js', 'js/more-lib.js', 'js/more-1.js', 'js/more-2.js', 'js/more-3.js', 'js/more-4.js', 'js/more-5.js', 'js/more-6.js', 'js/more-7.js', 'js/more-8.js', 'js/page-lib.js', 'js/page-1.js', 'js/page-1b.js', 'js/page-2.js', 'js/page-2b.js', 'js/page-2c.js', 'js/page-2d.js', 'js/page-3.js', 'js/page-3b.js', 'js/page-3c.js', 'js/page-4.js', 'js/page-4b.js', 'js/page-5.js', 'js/page-5b.js', 'js/page-6.js', 'js/page-6b.js', 'js/page-6c.js', 'js/page-7.js', 'js/page-7b.js', 'js/page-8.js', 'js/page-9.js', 'js/page-10.js', 'js/page-11.js', 'js/mind.js', 'js/apply-lib.js', 'js/apply-art.js', 'js/apply-2.js', 'js/apply-2b.js', 'js/apply-1.js', 'js/apply-1b.js', 'js/apply-3.js', 'js/apply-4.js', 'js/apply-5.js', 'js/apply-6.js', 'js/apply-6b.js', 'js/apply-7.js', 'js/apply-8.js', 'js/apply-9.js', 'js/apply-10.js', 'js/deep-g1.js', 'js/deep-g2.js', 'js/deep-g3.js', 'js/deep-h1.js', 'js/deep-h2.js', 'js/deep-h3.js', 'js/write-1.js', 'js/write-1b.js', 'js/write-2.js', 'js/write-2b.js', 'js/write-3.js', 'js/write-3b.js', 'js/write-4.js', 'js/write-5.js', 'js/write-6.js', 'js/write-6b.js', 'js/write-7.js', 'js/write-7b.js', 'js/write-8.js', 'js/write-9.js', 'js/write-10.js', 'js/write-10b.js', 'js/exam-1.js', 'js/exam-2.js', 'js/exam-3.js', 'js/exam-4.js', 'js/task-1.js', 'js/task-2.js', 'js/task-3.js', 'js/test-g1.js', 'js/test-g2.js', 'js/test-g3.js', 'js/test-h1.js', 'js/test-h2.js', 'js/test-h3.js', 'js/term-1.js', 'js/term-2.js', 'js/exam-gen.js', 'js/exam-lib.js', 'js/ref-1.js', 'js/ref-2.js', 'js/ref-3.js', 'js/ref-4.js', 'js/ref-5.js', 'js/ref-6.js', 'js/ref.js', 'js/aimark.js', 'js/mathpad.js', 'js/premark.js', 'js/aikey.js']) vm.runInContext(readFileSync(new URL('../' + f, import.meta.url), 'utf8'), ctx);
let n = 0, bad = [];
for (const u of ctx.MS.units) u.levels.forEach((gen, lv) => {
  for (let i = 0; i < 2000; i++) {
    n++;
    try {
      const q = gen(), all = JSON.stringify(q);
      const distinct = lang => new Set(q.choices.map(c => c[lang])).size === 4;
      if (q.choices.length !== 4 || !distinct('ko') || !distinct('en') || !(q.answer >= 0 && q.answer < 4) || /undefined|NaN|Infinity/.test(all)) throw new Error(all);
    } catch (e) { bad.push(`${u.id} L${lv + 1}: ${e.message}`); break; }
  }
});
console.log(`${ctx.MS.units.length} units, ${n} questions checked, ${bad.length} failures`);
if (bad.length) { console.log(bad.join('\n')); process.exit(1); }

// 그림 검사: 모든 개념과 문제에 그림이 오류 없이 만들어지는지
const M = ctx.MS, pics = [];
for (const u of M.units) {
  M.art.icon(u.id);
  if (M.conceptArt[u.id].length !== u.concept.length || M.conceptArt[u.id].some(s => /undefined|NaN/.test(s))) pics.push(u.id + ' concept');
  if (M.easy[u.id].length !== u.concept.length) pics.push(u.id + ' easy');
  if (M.types[u.id].length !== 3) pics.push(u.id + ' types');
  u.levels.forEach((gen, level) => {
    for (let i = 0; i < 300; i++) {
      const q = Object.assign(gen(), { unit: u.id, level }), s = M.qfig(q);
      if (/undefined|NaN|Infinity|null/.test(s)) { pics.push(`${u.id} L${level + 1}: ${q.q.ko}`); break; }
    }
  });
}
// 도형 그림: 표에 있는 유형마다 실제로 그려지고 글자가 그림 밖으로 나가지 않는지
const drawn = new Set();
for (const u of M.units) u.levels.forEach((gen, level) => {
  for (let i = 0; i < 600; i++) {
    const q = Object.assign(gen(), { unit: u.id, level }), key = `${u.id}.${level}.${q.v}`;
    if (!M.geoKeys.includes(key)) continue;
    try {
      const s = M.geoFig(q); if (s === null) continue;
      drawn.add(key);
      const out = [...s.matchAll(/<text x="([^"]+)" y="([^"]+)"/g)].some(m => !(m[1] >= 4 && m[1] <= 356 && m[2] >= 8 && m[2] <= 228));
      if (out || /undefined|NaN|Infinity|null/.test(s)) throw new Error('bad drawing');
    } catch (e) { pics.push(`${key}: ${e.message}: ${q.q.ko}`); break; }
  }
});
for (const k of M.geoKeys) if (!drawn.has(k)) pics.push(k + ' never drawn');
console.log(`pictures checked, ${pics.length} failures`);
if (pics.length) { console.log(pics.join('\n')); process.exit(1); }

// 문제은행: 모든 단원·수준에 서로 다른 100문항, 매번 같은 내용, 비슷한 문제 생성
const short = [];
for (const u of M.units) if (!M.canada[u.id]) short.push(u.id + ' canada');
for (const u of M.units) {
  if (!M.comic[u.id] || M.comic[u.id].length !== 4) short.push(u.id + ' comic');
  for (let l = 0; l < 3; l++) {
    const b = M.bankOf(u.id, l);
    if (b.length !== 100 || new Set(b.map(q => q.q.ko)).size !== 100) short.push(`${u.id} L${l + 1}: ${b.length}`);
    for (const q of [b[0], b[50], b[99]].filter(Boolean)) if (M.similar(q).q.ko === q.q.ko) short.push(`${u.id} L${l + 1}: no similar`);
  }
}
console.log(`bank: ${M.units.length * 3 * 100} questions, ${short.length} failures`);
if (short.length) { console.log(short.join('\n')); process.exit(1); }

// 실전 시험: 학년·범위마다 6회, 회당 20문항, 회차 사이에 같은 문제 없음, 다시 불러도 같은 내용
const wrongExam = []; let examCount = 0;
for (const g of [1, 2, 3, 4, 5, 6]) {
  const us = M.units.filter(u => u.grade === g);
  for (const c of [null, ...new Set(us.map(u => (u.course ? u.course.ko : u.term + '학기')))]) {
    const sets = [0, 1, 2, 3, 4, 5].map(n => M.examOf(g, c, n)), all = sets.flat();
    examCount += sets.length;
    if (all.length !== 120 || new Set(all.map(q => q.q.ko)).size !== 120) wrongExam.push(`${g} ${c}: duplicate or short`);
    if (all.some(q => q.choices.length !== 4 || !(q.answer >= 0 && q.answer < 4))) wrongExam.push(`${g} ${c}: format`);
    if (JSON.stringify(sets[1]) !== JSON.stringify(M.examOf(g, c, 1))) wrongExam.push(`${g} ${c}: not fixed`);
    const covered = new Set(all.map(q => q.unit)).size, want = us.filter(u => !c || (u.course ? u.course.ko : u.term + '학기') === c).length;
    if (covered !== want) wrongExam.push(`${g} ${c}: ${covered}/${want} units`);
  }
}
console.log(`exams: ${examCount} sets, ${wrongExam.length} failures`);
if (wrongExam.length) { console.log(wrongExam.join('\n')); process.exit(1); }

// 학교 시험지: 시험 전용 문제의 글과 그림, 단원 시험·중간고사·기말고사의 문항 수와 고정 여부
const papers = []; let paperCount = 0;
M.pageLoad();
const line = (v, where) => { if (!v.ko || !v.en || /[가-힣]/.test(v.en) || /[{}]/.test((v.ko + v.en).replace(/\{[^{}|]+\|[^{}|]+\}/g, ''))) papers.push(`${where}: ${v.ko} / ${v.en}`); };
const taskSets = [...M.units.map(u => u.id), ...Object.entries(M.examTag).map(([k, tag]) => k.split('|')[1] + ' ' + tag)];
for (const id of new Set(taskSets)) {
  const t = M.examTasks(id), n = c => t.filter(q => q.cat === c).length;
  if (id.includes(' ') ? !t.length : n('A') < 2 || !n('T') || n('R') !== 1) papers.push(id + ' needs 2 A, 1 T and 1 R');
  for (const q of t) {
    if (q.cat === 'R' && q.parts.map(p => p.cat).join('') !== 'ATC') papers.push(q.id + ' parts');
    if (q.parts.some(p => p.pts.length < 2 || p.pts.length > 5)) papers.push(q.id + ' steps');
    [q.q, ...q.parts.flatMap(p => (p.q ? [p.q, ...p.pts] : p.pts))].forEach(v => line(v, q.id));
    if (q.fig) for (const l of ['ko', 'en']) { const f = M.moreFig(q.fig, l); if (/undefined|NaN|Infinity/.test(f) || (l === 'en' && /[가-힣]/.test(f))) papers.push(q.id + ' picture'); }
  }
}
/* 서술형 연습: 단원마다 10문제, 두 언어, 제목, 채점 항목, 그림. 이미 있는 과제와 겹치지 않아야 함 */
const wrote = []; let writeCount = 0, sums = 0;
const old = new Set(Object.values(M.units).flatMap(u => M.examTasks(u.id)).map(q => q.q.en)), solo = new Set();
/* 수만 있는 등식은 직접 계산해 봄 */
const calc = s => { const e = s.replace(/−/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/(\d),(?=\d{3})/g, '$1').replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '(($1)/($2))').replace(/√\(/g, 'Math.sqrt(').replace(/(\d+(?:\.\d+)?)π/g, '($1*Math.PI)').replace(/π/g, '(Math.PI)').replace(/Math\.PI\)\)/g, 'Math.PI))').replace(/%/g, '*0.01').replace(/(\d|\))\s*(?=\(|Math)/g, '$1*').replace(/Math\.sqrt\*\(/g, 'Math.sqrt(').replace(/\^/g, '**').replace(/(^|[(*/=+\s])-(\d+(?:\.\d+)?)\*\*/g, '$1-1*$2**').trim(); if (!/\d/.test(e) || !/^[\d\s+\-*/().]*$/.test(e.replace(/Math\.(sqrt|PI)/g, ''))) return null; try { const v = Function('return ' + e)(); return Number.isFinite(v) ? v : null; } catch (x) { return null; } };
const numbers = v => [v.ko, v.en].flatMap(s => s.replace(/[^,;]* : [^,;]*/g, '').split(/[,;:→⇒]\s|\. |\.$| so | and | but | is | or |이고|이므로|이다|에서/)).forEach(s => { const w = s.split(/(?=[=≈])/), lead = /^(.*?)([\d(√{−][^a-zA-Z가-힣]*)$/.exec(w[0]); w[0] = lead && !/(^|[^a-zA-Z가-힣])[a-zA-Zα-ω]$|[+−×÷/^(|]$|(sin|cos|tan|sec|csc|cot|log|ln|lim|∑|∏)$|[a-zA-Z][′″₀-₉]+$/.test(lead[1].trim()) ? lead[2] : ''; const parts = w.map(x => [x[0] === '≈', calc(x.replace(/^[=≈]/, '').replace(/\s*(cm|km|mm|m|L|mL|kg|g|°C|°|h|s|min|N|J|W|명|개|원|시간|분|초|도|달러|점|장|권|일)(\^?[23]|²|³)?(\/\w+)?\s*$/, ''))]); for (let i = 1; i < parts.length; i++) { const [, a] = parts[i - 1], [near, b] = parts[i]; if (a === null || b === null || /°/.test(w[i - 1] + w[i]) && /sin|cos|tan/.test(s)) continue; sums++; if (Math.abs(a - b) > (near ? Math.max(0.51 / 10 ** ((/\.(\d+)\D*$/.exec(w[i]) || ['', ''])[1].length), 0.012 * Math.max(0.02, Math.abs(a))) : 1e-6 * Math.max(1, Math.abs(a)))) wrote.push('SUM ' + s); } });
for (const u of M.units) {
  const all = M.written(u.id), n = c => all.filter(q => q.cat === c).length; writeCount += all.length;
  if (all.length !== 10 || n('R') < 2 || n('A') < 3 || n('T') < 2 || n('C') < 2) wrote.push(u.id + ' has ' + all.length);
  if (!all.some(q => q.fig)) wrote.push(u.id + ' no picture');
  for (const q of all) {
    if (old.has(q.q.en) || solo.has(q.q.en)) wrote.push(q.id + ' repeated'); solo.add(q.q.en);
    if (q.cat === 'R' && q.parts.map(p => p.cat).join('') !== 'ATC') wrote.push(q.id + ' parts');
    if (q.parts.some(p => p.pts.length < 2 || p.pts.length > 5)) wrote.push(q.id + ' steps');
    [q.name, q.q, ...q.parts.flatMap(p => (p.q ? [p.q, ...p.pts] : p.pts))].forEach(v => { const at = papers.length; if (!v) { wrote.push(q.id + ' no title'); return; } line(v, q.id); wrote.push(...papers.splice(at)); if (/D\|4|\^\{/.test(v.en)) wrote.push(q.id + ' form'); if (/[가-힣]/.test(v.ko) === false && /[a-z]{4,}/.test(v.ko.replace(/sqrt|cos|sin|tan|log/g, ''))) wrote.push(q.id + ' Korean missing: ' + v.ko); });
    q.parts.forEach(p => p.pts.forEach(numbers));
    if (q.fig) for (const l of ['ko', 'en']) { const f = M.moreFig(q.fig, l); if (/undefined|NaN|Infinity/.test(f) || (l === 'en' && /[가-힣]/.test(f))) wrote.push(q.id + ' picture ' + l); }
  }
  for (let k = 0; k <= 10; k++) { const p = M.examPaper({ type: 'solo', ids: [u.id], g: 8, code: u.id, course: '', n: k }); if (p.long.length !== (k < 10 ? 1 : all.length)) wrote.push(u.id + ' practice sheet'); }
}
console.log(`written practice: ${writeCount} problems, ${sums} sums worked out, ${wrote.length} failures`);
if (wrote.length) { console.log(wrote.slice(0, 60).join('\n')); process.exit(1); }
/* 온타리오 과목 전용 문제와 금융 문제: 보기 4개가 서로 다르고 두 말이 모두 있는지 */
const extra = [...Object.entries(M.examMade).flatMap(([k, l]) => l.flatMap((fs, lv) => fs.map(f => [k + lv, f]))), ...M.examFinAll.flatMap((fs, lv) => fs.map(f => ['money' + lv, f]))];
for (const [k, f] of extra) for (let i = 0; i < 300; i++) { const q = f(); if (new Set(q.choices.map(c => c.en)).size !== 4 || /undefined|NaN/.test(JSON.stringify(q))) papers.push(k + ' choices'); [q.q, q.explain, ...q.choices].forEach(v => line(v, k)); }
const checkPaper = spec => {
  const p = M.examPaper(spec), course = spec.course || '', P = M.examPlan(spec.type, spec.g, course), where = `${spec.type} ${spec.code} ${course} ${spec.n}`, ids = p.long.map(q => q.id), ask = [...p.mc, ...p.sa].map(q => q.q.ko), big = spec.type === 'mid' || spec.type === 'final'; paperCount++;
  if (p.mc.length !== P.mc[0] + P.mc[1] || p.sa.length !== P.sa[0] + P.sa[1]) papers.push(where + ' size');
  if (big && ['A', 'C', 'T', 'R'].some(c => p.long.filter(q => q.cat === c).length !== P[c])) papers.push(where + ' written size');
  if (big && !P.eqao && (['A', 'T'].some(c => !p.long.some(q => q.cat === c && /:[mt]\d+$/.test(q.id))) || p.long.some(q => /:[mt]\d+$/.test(q.id) && M.examOut(course, q.unit, q.q.en)))) papers.push(where + ' needs one applied and one deeper problem');
  if (new Set(ids).size !== ids.length || new Set(ask).size !== ask.length) papers.push(where + ' repeats');
  if ([...p.mc, ...p.sa, ...p.long].some(q => !q.fin && !M.examUnits(spec.type, spec.ids).includes(q.unit))) papers.push(where + ' outside its units');
  if ([...p.mc, ...p.sa, ...p.long].some(q => !q.strand || !q.strand.en)) papers.push(where + ' strand');
  if ([...p.mc, ...p.sa].some(q => !q.fin && !q.made && M.examOut(course, q.unit, q.q.en))) papers.push(where + ' outside the course');
  if (spec.n !== null && JSON.stringify(p) !== JSON.stringify(M.examPaper(spec))) papers.push(where + ' not fixed');
  const m = M.paperMarks(p), all = m.K + m.A + m.T + m.C, share = c => m[c] / all;
  if (P.eqao ? m.C || share('K') < 0.3 || share('T') < 0.25 || p.mc.filter(q => q.fin).length < 4 : big ? share('K') < 0.2 || share('K') > 0.36 || share('A') < 0.28 || share('A') > 0.42 || share('T') < 0.13 || share('C') < 0.13 : !m.A || !m.T || !m.C) papers.push(`${where} balance ${JSON.stringify(m)}`);
  p.sa.forEach(q => { if (!M.sameAnswer(q.choices[q.answer].en, q.choices[q.answer])) papers.push(where + ' answer check'); });
  return p;
};
const forms = (type, id) => [...Array(M.paperCount(type, id)).keys(), null];
for (const type of ['unit', 'essay']) {
  for (const u of M.units) for (const n of forms(type, u.id)) checkPaper({ type, ids: [u.id], g: u.grade, code: u.id, n });
  for (const c of M.ontario) if (c.code) for (const [id] of c.units) for (const n of forms(type, id)) checkPaper({ type, ids: [id], g: c.g, code: id, course: c.code, n });
}
/* 단원 시험 새 문제: 중1~고3 단원마다 8문제가 3회~10회에 하나씩. 답은 tests/answers.mjs에서 다른 방법으로 다시 구해 풀이와 맞춤 */
const fresh = [], school = M.units.filter(u => /^[gh]\d/.test(u.id)).map(u => u.id); let freshCount = 0, redone = 0; sums = 0;
if (Object.keys(answers).sort().join() !== [...school].sort().join()) fresh.push('answers.mjs units');
for (const id of school) {
  for (const [get, key] of [[M.testTasks, answers], [M.termTasks, term]]) {
  const all = get(id), exam = key === term, n = exam ? 4 : 8; freshCount += all.length;
  const used = exam ? [] : [...Array(8).keys()].map(k => M.examPaper({ type: 'unit', ids: [id], g: M.units.find(u => u.id === id).grade, code: id, n: k + 2 }).long.filter(q => all.some(t => t.id === q.id)).map(q => q.id));
  if (all.length !== n || !key[id] || key[id].length !== n || M.paperCount('unit', id) !== 10) fresh.push(id + ' count');
  if (!exam && (used.some(x => x.length !== 1) || new Set(used.flat()).size !== 8)) fresh.push(`${id} new problems by form: ${JSON.stringify(used)}`);
  all.forEach((q, i) => {
    if (old.has(q.q.en) || solo.has(q.q.en)) fresh.push(q.id + ' repeated'); solo.add(q.q.en);
    if (q.cat !== (exam && i % 2 === 0 ? 'A' : 'T') || q.parts.length !== 1 || q.parts[0].pts.length < 2 || q.parts[0].pts.length > 5) fresh.push(q.id + ' form');
    const all = [q.q, ...q.parts[0].pts], text = q.parts[0].pts.map(p => p.ko).join('\n');
    for (const v of all) if (!v.ko || !v.en || /[가-힣]/.test(v.en) || /[{}]/.test((v.ko + v.en).replace(/\{[^{}|]+\|[^{}|]+\}|\{[^{}|]*\}/g, ''))) fresh.push(`${q.id}: ${v.ko} / ${v.en}`);
    q.parts[0].pts.forEach(p => { const at = wrote.length; numbers(p); fresh.push(...wrote.splice(at)); });
    if (q.fig) for (const l of ['ko', 'en']) { const f = M.moreFig(q.fig, l); if (/undefined|NaN|Infinity/.test(f) || (l === 'en' && /[가-힣]/.test(f))) fresh.push(q.id + ' picture ' + l); }
    for (const x of [key[id][i]()].flat()) { redone++; const s = String(x).replace(/-/g, '−'); if (!new RegExp((/^\d/.test(s) ? '(?<![\\d.])' : '') + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (/\d$/.test(s) ? '(?!\\d|\\.\\d)' : '')).test(text)) fresh.push(`${q.id} answer: worked out ${s}`); }
  });
}
}
console.log(`new test problems: ${freshCount} problems, ${redone} answers worked out again, ${sums} sums, ${fresh.length} failures`);
if (fresh.length) { console.log(fresh.slice(0, 40).join('\n')); process.exit(1); }
for (const c of M.ontario) for (const type of ['mid', 'final']) for (const n of [...Array(M.PAPERS[type]).keys(), null]) checkPaper({ type, ids: c.units.map(x => x[0]), g: c.g, code: 'ON|' + (c.code || c.name.en), course: c.code || '', n });
/* 한국 순서의 중간·기말: 학년마다 학기별, 고2·고3은 과목별 (js/app.js 의 groups) */
for (const g of [1, 2, 3, 4, 5, 6]) {
  const us = M.units.filter(u => u.grade === g && /^[gh]\d/.test(u.id)), by = {}; us.forEach(u => { const k = u.course ? u.course.ko : u.term + '학기'; (by[k] = by[k] || []).push(u.id); });
  for (const [name, ids] of Object.entries(by)) for (const type of ['mid', 'final']) for (const n of [...Array(M.PAPERS[type]).keys(), null]) checkPaper({ type, ids, g, code: g + '|' + name, course: '', n });
}
console.log(`school tests: ${paperCount} papers, ${papers.length} failures`);
if (papers.length) { console.log(papers.slice(0, 40).join('\n')); process.exit(1); }

// 개념 노트: 단원마다 정리·예제·실수·OX 가 있고, 한국어와 영어가 모두 있으며, 기호 짝이 맞는지
const notes = [], text = (v, where) => {
  if (!v || !v.ko || !v.en) return notes.push(where + ' empty');
  if (/[가-힣]/.test(v.en)) notes.push(`${where} Korean in English: ${v.en}`);
  if (/ \/\/ /.test(v.en)) notes.push(where + ' extra //');
  for (const s of [v.ko, v.en]) {
    const left = s.replace(/\{[^{}|]+\|[^{}|]+\}/g, '');
    if (/[{}]/.test(left)) notes.push(`${where} fraction: ${s}`);
    if ((s.match(/\(/g) || []).length !== (s.match(/\)/g) || []).length) notes.push(`${where} brackets: ${s}`);
  }
};
for (const u of M.units) {
  const n = M.notes[u.id]; if (!n) { notes.push(u.id + ' no notes'); continue; }
  if (n.topics.length < 4 || n.examples.length < 2 || n.traps.length < 2 || n.ox.length < 3 || !n.ox.some(q => q.ok) || !n.ox.some(q => !q.ok)) notes.push(u.id + ' too short');
  n.topics.forEach(t => { text(t.h, u.id); if (!t.body.length) notes.push(u.id + ' empty topic'); t.body.forEach(b => text(b.t, u.id)); });
  n.examples.forEach(e => { text(e.q, u.id); if (!e.steps.length) notes.push(u.id + ' no solution'); e.steps.forEach(s => text(s, u.id)); });
  n.traps.forEach(t => text(t, u.id));
  n.ox.forEach(q => { text(q.t, u.id); if (!q.ok) text(q.why, u.id + ' why'); });
}
// 온타리오 순서: 모든 단원이 어딘가에 있고, 과목마다 시험 6회를 만들 수 있는지
for (const u of M.units) if (!M.ontario.some(c => (u.grade < 8 ? c.g < 8 : c.g > 7) && c.units.some(x => x[0] === u.id))) notes.push(u.id + ' not in Ontario order');
for (const c of M.ontario) {
  const ids = c.units.map(x => x[0]), all = [0, 1, 2, 3, 4, 5].flatMap(n => M.examOfUnits(c.code, ids, n));
  if (new Set(ids).size !== ids.length || ids.some(id => !M.units.find(u => u.id === id)) || c.units.some(x => !x[1] || !x[2]) || /[가-힣]/.test(c.name.en + (c.miss ? c.miss.en : '') + c.units.map(x => x[2]).join('')) || (c.g > 7 && !c.miss)) notes.push(c.code + ' unit list');
  if (new Set(all.map(q => q.q.ko)).size !== 120 || ids.some(id => !all.some(q => q.unit === id)) || all.some(q => !ids.includes(q.unit))) notes.push(c.code + ' exams');
}
console.log(`notes and Ontario order: ${notes.length} failures`);
if (notes.length) { console.log(notes.join('\n')); process.exit(1); }

// 영어 화면: 그림과 글에 한글이 남지 않는지
const korean = new Set(), left = (where, s) => { if (/[가-힣]/.test(s || '')) korean.add(`${where}: ${s.length > 200 ? s.match(/>([^<>]*[가-힣][^<>]*)</)?.[1] : s}`); };
const eng = v => (v ? M.enText(typeof v === 'string' ? v : v.en) : '');
for (const u of M.units) {
  left(u.id + ' title', eng(u.title));
  M.conceptArt[u.id].forEach(s => left(u.id + ' concept art', M.enArt(s)));
  u.concept.forEach(c => [c.h, c.p, c.ex].forEach(v => left(u.id + ' concept', eng(v))));
  M.easy[u.id].forEach(e => left(u.id + ' easy', e[1]));
  M.types[u.id].forEach(t => [t.name, t.tip].forEach(v => left(u.id + ' type', eng(v))));
  M.comic[u.id].forEach(p => { left(u.id + ' comic', p[0] + p[3]); left(u.id + ' comic', eng(p[1])); });
  u.levels.forEach((gen, level) => {
    for (let i = 0; i < 300; i++) {
      const q = Object.assign(gen(), { unit: u.id, level });
      left(`${u.id} L${level + 1} picture`, M.enArt(M.qfig(q)));
      [q.q, q.explain, ...q.choices].forEach(v => left(`${u.id} L${level + 1}`, eng(v)));
    }
  });
}
console.log(`English mode: ${korean.size} leftovers`);
if (korean.size) { console.log([...korean].slice(0, 40).join('\n')); process.exit(1); }

// 핵심 정리 그림: 주제마다 한 장, 글자가 겹치거나 밖으로 나가지 않는지
const keyBad = []; let keys = 0;
for (const u of M.units) M.notes[u.id].topics.forEach((topic, i) => ['ko', 'en'].forEach(lang => {
  const id = `${u.id} key ${i + 1} ${lang}`, s = M.keyFig(u.id, i, lang), H = +(/viewBox="0 0 360 (\d+)/.exec(s) || [])[1], B = M.keyBoxes; keys++;
  if (!H) return keyBad.push(id + ' missing');
  if (/NaN|undefined/.test(s)) keyBad.push(id + ' NaN');
  if (lang === 'en' && /[가-힣]/.test(s)) keyBad.push(id + ' Korean left');
  B.forEach((p, k) => {
    if (p.y0 < -1 || p.y1 > H + 1) keyBad.push(`${id} outside: ${p.s}`);
    B.slice(k + 1).forEach(q => { if (Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0) > 2 && Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0) > 4) keyBad.push(`${id} overlap: ${p.s} / ${q.s}`); });
  });
}));
for (const u of M.units) if (M.keyArt[u.id].length !== M.notes[u.id].topics.length) keyBad.push(u.id + ' key count');
console.log(`key pictures: ${keys}, ${keyBad.length} failures`);
if (keyBad.length) { console.log(keyBad.slice(0, 40).join('\n')); process.exit(1); }

// 개념 그림: 두 언어 모두 그려지고, 정리 글에 나온 문자(a, L, r …)가 그림에도 보이는지
const conBad = []; let cons = 0;
const letters = s => new Set((s.replace(/lim|log|sin|cos|tan|ln/g, ' ').normalize('NFKD').match(/(?<![A-Za-z])[a-zA-Zαβθσ](?![A-Za-z])/g) || []));
for (const u of M.units) u.concept.forEach((c, i) => ['ko', 'en'].forEach(lang => {
  cons++; const id = `${u.id} concept ${i + 1} ${lang}`, drawn = M.conceptNew[u.id + '.' + i], s = M.conceptFig(u.id, i, lang), H = +(/viewBox="0 0 360 (\d+)/.exec(s) || [])[1], B = drawn ? M.keyBoxes : [];
  if (!s || /NaN|undefined/.test(s)) conBad.push(id + ' broken'); if (lang === 'en' && /[가-힣]/.test(s)) conBad.push(id + ' Korean');
  B.forEach((p, k) => { if (p.moved || p.y0 < -1 || p.y1 > H + 1) conBad.push(id + ' outside: ' + p.s); B.slice(k + 1).forEach(q => { if (Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0) > 2 && Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0) > 4) conBad.push(`${id} overlap: ${p.s} / ${q.s}`); }); });
  if (lang === 'ko') { const have = letters([...s.matchAll(/>([^<>]+)</g)].map(m => m[1].replace(/./gu, '$& ')).join(' ')), miss = [...letters(c.p.ko)].filter(v => !have.has(v) && !/[xyzP]/.test(v)); if (miss.length) conBad.push(id + ' not in picture: ' + miss.join(', ')); }
}));
console.log(`concept pictures: ${cons}, ${conBad.length} failures`);
if (conBad.length) { console.log(conBad.join('\n')); process.exit(1); }

// 유도 과정과 기원: 단원마다 있고, 단계·까닭·기원이 두 언어로 있으며, 그림이 그려지는지
const whyBad = []; let whys = 0; const used = new Set();
for (const u of M.units) {
  const W = M.why[u.id]; if (!W || W.length < 2) { whyBad.push(u.id + ' too few'); continue; }
  const chk = (v, id) => { notes.length = 0; text(v, id); whyBad.push(...notes); };
  W.forEach((w, i) => { whys++; const id = u.id + ' why ' + (i + 1); chk(w.h, id); chk(w.from, id); if (w.steps.length < 2) whyBad.push(id + ' steps'); w.steps.forEach(s => { chk(s.f, id); if (s.t) chk(s.t, id); }); if (w.steps.filter(s => s.t).length < 2) whyBad.push(id + ' reasons');
    if (w.pic) for (const lang of ['ko', 'en']) { used.add(w.pic); let s; try { s = M.whyFig(u.id, i, lang); } catch (e) { whyBad.push(id + ' picture ' + e.message); continue; } if (!/viewBox/.test(s) || /NaN|undefined/.test(s)) whyBad.push(id + ' picture');
      if (lang === 'en' && /[가-힣]/.test(s)) whyBad.push(id + ' Korean in picture');
      if (!w.pic.includes(':')) { const H = +/viewBox="0 0 360 (\d+)/.exec(s)[1], B = M.keyBoxes; B.forEach((p, k) => { if (p.moved || p.y0 < -1 || p.y1 > H + 1) whyBad.push(`${w.pic} ${lang} outside: ${p.s}`); B.slice(k + 1).forEach(q => { if (Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0) > 2 && Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0) > 4) whyBad.push(`${w.pic} ${lang} overlap: ${p.s} / ${q.s}`); }); }); } }
  });
}
for (const p of Object.keys(M.whyArt)) if (!used.has(p)) whyBad.push('unused picture ' + p);
console.log(`derivations: ${whys}, ${whyBad.length} failures`);
if (whyBad.length) { console.log([...new Set(whyBad)].join('\n')); process.exit(1); }

// 예제·실수·OX 그림: 빠진 것, NaN, 영어에 남은 한글, 밖으로 나감, 글자 겹침, 풀기 전 그림에 ? 가 있는지
let more = 0; const moreBad = [];
const look = (name, draw) => { for (const lang of ['ko', 'en']) {
  more++; let s = ''; try { s = draw(lang); } catch (e) { moreBad.push(name + ' ' + lang + ' ' + e.message); continue; }
  const box = M.keyBoxes, H = +(/viewBox="0 0 360 (\d+)/.exec(s) || [])[1], say = w => moreBad.push(name + ' ' + lang + ' ' + w);
  if (!H) { say('missing'); continue; }
  if (/NaN|undefined/.test(s)) say('NaN'); if (lang === 'en' && /[가-힣]/.test(s)) say('Korean');
  box.forEach((p, i) => { if (p.moved || p.y0 < -1 || p.y1 > H + 1) say('outside: ' + p.s); box.slice(i + 1).forEach(q => { if (Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0) > 2 && Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0) > 4) say('overlap: ' + p.s + ' / ' + q.s); }); });
} };
for (const u of M.units) {
  const N = M.notes[u.id], A = M.moreArt;
  if (A.E[u.id].length !== N.examples.length || A.T[u.id].length !== N.traps.length || A.O[u.id].length !== N.ox.length) moreBad.push(u.id + ' count');
  N.examples.forEach((_, i) => { for (const on of [false, true]) look(u.id + ' example ' + i + (on ? ' solved' : ''), g => M.exFig(u.id, i, g, on)); if (!M.exFig(u.id, i, 'ko', false).includes('?')) moreBad.push(u.id + ' example ' + i + ' no blank'); });
  N.traps.forEach((_, i) => look(u.id + ' trap ' + i, g => M.trapFig(u.id, i, g)));
  N.ox.forEach((_, i) => look(u.id + ' ox ' + i, g => M.oxFig(u.id, i, g)));
}
console.log(`example/mistake/OX pictures: ${more}, ${moreBad.length} failures`);
if (moreBad.length) { console.log(moreBad.slice(0, 40).join('\n')); process.exit(1); }

// 버전: js/version.js 와 CHANGELOG 맨 위 버전이 같은지 (업데이트 버튼이 이 숫자를 사용)
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const app = /APP_VERSION = '(\d+\.\d+\.\d+)'/.exec(read('js/version.js'))?.[1], log = /^## v(\d+\.\d+\.\d+)/m.exec(read('CHANGELOG.md'))?.[1];
console.log(`version ${app}`);
if (!app || app !== log) { console.log(`js/version.js ${app} != CHANGELOG ${log}`); process.exit(1); }

// 앱 설치: 아이콘 크기가 적힌 것과 같고, sw.js 가 저장할 파일이 모두 있는지 (하나라도 없으면 설치가 안 됨)
const man = JSON.parse(read('manifest.webmanifest')), pwa = [];
for (const i of man.icons) { const b = readFileSync(new URL('../' + i.src, import.meta.url)); if (b.readUInt32BE(16) + 'x' + b.readUInt32BE(20) !== i.sizes) pwa.push(i.src + ' size'); }
const keep = [...read('index.html').matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+)"/g)].map(m => m[1]).concat(/EXTRA = \[(.*?)\]/.exec(read('sw.js'))[1].match(/[^', ]+/g));
for (const f of keep) try { read(f); } catch (e) { pwa.push(f + ' missing'); }
console.log(`installable app: ${keep.length} files, ${pwa.length} failures`);
if (pwa.length) { console.log(pwa.join('\n')); process.exit(1); }

// 부모용 화면: 아이 화면은 AI 주소에 접속할 수 없고, 부모용 화면은 키를 저장하지 않는지
const child = read('index.html'), parentJs = read('tools/parent.js');
const leaks = [/googleapis/.test(child + read('js/app.js')) && '아이 화면이 AI 주소를 씀', !read('js/app.js').includes('href="tools/parent.html"') && '부모용 화면 링크 없음', /setItem\((?!KEY, JSON\.stringify\(d\)\))/.test(parentJs) && '부모용 화면이 기록 말고 다른 것을 저장함'].filter(Boolean);
console.log(`parent page checked, ${leaks.length} failures`);
if (leaks.length) { console.log(leaks.join('\n')); process.exit(1); }

// 핵심 정리마다 자세한 설명 2개 이상, 예제 3개 이상, 두 언어, 그림
M.moreLoad();
const mo = []; let mex = 0, mfig = 0;
for (const u of M.units) {
  const A = M.more[u.id] || [], B = M.notes[u.id].topics, seen = new Set();
  if (A.length !== B.length) { mo.push(`${u.id}: ${A.length} of ${B.length} topics`); continue; }
  A.forEach((t, i) => {
    const w = `${u.id} ${i + 1}`, all = [...t.pts];
    if (t.name.split(' // ')[0] !== B[i].h.ko) mo.push(`${w} name: ${t.name} / ${B[i].h.ko}`);
    if (t.pts.length < 2 || t.ex.length < 3) mo.push(`${w} too few`);
    for (const e of t.ex) {
      mex++; all.push(e.q, ...e.steps);
      if (!e.steps.length || seen.has(e.q.ko)) mo.push(`${w} no steps or repeated: ${e.q.ko}`);
      seen.add(e.q.ko);
      if (e.fig) for (const g of ['ko', 'en']) {
        mfig += g === 'ko';
        try { const s = M.moreFig(e.fig, g), H = +/viewBox="0 0 360 (\d+)/.exec(s)[1], K = M.keyBoxes;
          if (/undefined|NaN|Infinity/.test(s) || /[가-힣]/.test(s)) mo.push(`${w} picture: ${e.fig}`);
          K.forEach((p, x) => { if (p.moved || p.y0 < -3 || p.y1 > H + 3) mo.push(`${w} label outside: ${p.s} | ${e.fig}`); K.slice(x + 1).forEach(r => { if (Math.min(p.x1, r.x1) - Math.max(p.x0, r.x0) > 3 && Math.min(p.y1, r.y1) - Math.max(p.y0, r.y0) > 4) mo.push(`${w} overlap: ${p.s} / ${r.s} | ${e.fig}`); }); });
        } catch (x) { mo.push(`${w} picture: ${e.fig}: ${x.message}`); }
      }
    }
    for (const v of all) {
      if (!v.ko || !v.en || /[가-힣]/.test(v.en)) mo.push(`${w} language: ${v.ko} / ${v.en}`);
      for (const s of [v.ko, v.en]) if (/[{}]/.test(s.replace(/\{[^{}|]+\|[^{}|]+\}/g, '')) || s.split('(').length !== s.split(')').length) mo.push(`${w} brackets: ${s}`);
    }
  });
}
console.log(`${mex} key idea examples, ${mfig} pictures checked, ${mo.length} failures`);
if (mo.length) { console.log(mo.join('\n')); process.exit(1); }

// 음성 설명 대본: 제목이 핵심 정리와 같은지, 두 언어, 칠판 식의 괄호, 읽기 어려운 기호
M.talkLoad(); const tk = []; let talks = 0, tl = 0;
for (const id in M.talks) {
  const N = M.notes[id].topics; if (M.talks[id].length !== N.length) tk.push(id + ' talk count');
  M.talks[id].forEach((p, i) => {
    talks++; const w = `${id} talk ${i + 1}`; if (!N[i] || p.name !== N[i].h.ko) tk.push(`${w} name: ${p.name}`);
    if (p.lines.length < 8 || !p.lines.some(x => x.ask) || !p.lines.some(x => x.f)) tk.push(w + ' too short');
    p.lines.forEach(x => { tl++; if (/[가-힣]/.test(x.say.en) || !/[가-힣]/.test(x.say.ko) || /[{}|^_×÷≤≥√→]|\/\/|::/.test(x.say.ko + x.say.en)) tk.push(`${w} speech: ${x.say.ko} / ${x.say.en}`);
      if (x.f) for (const g of ['ko', 'en']) if (/[{}]/.test(x.f[g].replace(/\{[^{}|]+(\|[^{}|]+)?\}/g, '')) || (g === 'en' && /[가-힣]/.test(x.f.en))) tk.push(`${w} board: ${x.f[g]}`); });
  });
}
console.log(`${talks} spoken lessons, ${tl} lines, ${tk.length} failures`);
if (tk.length) { console.log(tk.join('\n')); process.exit(1); }

// 핵심 정리 페이지와 기원 이야기: 빠진 부분, 두 언어, 괄호, 그림, 표의 칸 수
M.pageLoad();
const pg = []; let pages = 0, pfig = 0, tales = 0;
const both = (v, w) => {
  if (!v || !v.ko || !v.en || /[가-힣]/.test(v.en)) return pg.push(`${w} language: ${v && v.ko} / ${v && v.en}`);
  for (const s of [v.ko, v.en]) if (/[{}]/.test(s.replace(/\{[^{}|]+\|[^{}|]+\}/g, '')) || s.split('(').length !== s.split(')').length || /\/\/|::|\|\|/.test(s)) pg.push(`${w} marks: ${s}`);
};
const drawn2 = (f, w) => { pfig++; for (const g of ['ko', 'en']) try {
  const s = M.moreFig(f, g), H = +/viewBox="0 0 360 (\d+)/.exec(s)[1], K = M.keyBoxes;
  if (/undefined|NaN|Infinity/.test(s) || (g === 'en' && /[가-힣]/.test(s))) pg.push(`${w} picture: ${f}`);
  K.forEach((p, x) => { if (p.moved || p.y0 < -3 || p.y1 > H + 3) pg.push(`${w} label outside: ${p.s} | ${f}`); K.slice(x + 1).forEach(r => { if (Math.min(p.x1, r.x1) - Math.max(p.x0, r.x0) > 3 && Math.min(p.y1, r.y1) - Math.max(p.y0, r.y0) > 4) pg.push(`${w} overlap: ${p.s} / ${r.s} | ${f}`); }); });
} catch (x) { pg.push(`${w} picture: ${f}: ${x.message}`); } };
for (const id in M.pages) {
  const N = M.notes[id].topics; if (M.pages[id].length !== N.length) pg.push(id + ' page count');
  M.pages[id].forEach((p, i) => {
    pages++; const w = `${id} page ${i + 1}`;
    if (!N[i] || p.name !== N[i].h.ko) pg.push(`${w} name: ${p.name}`);
    if (!p.hook.length || p.body.length < 5 || p.ex.length < 3 || p.bad.length < 2 || p.quiz.length < 3) pg.push(w + ' too short');
    p.hook.forEach(x => both(x, w)); both(p.sum, w);
    p.body.forEach(b => { if (b.t) both(b.t, w); if (b.cap) both(b.cap, w); (b.li || []).forEach(x => both(x, w)); if (b.fig) drawn2(b.fig, w); (b.rows || []).forEach(r => { if (r.length !== b.rows[0].length) pg.push(w + ' table'); r.forEach(x => both(x, w)); }); });
    p.ex.forEach(e => { both(e.q, w); if (e.fig) drawn2(e.fig, w); if (e.steps.length < 2) pg.push(`${w} steps: ${e.q.ko}`); e.steps.forEach(s => { both(s.f, w); if (s.t) both(s.t, w); }); if (e.chk) both(e.chk, w); });
    [...p.bad, ...p.quiz].forEach(q => q.forEach(x => both(x, w)));
  });
}
for (const id in M.why) M.why[id].forEach((x, i) => { if (!x.tale) return; tales++; const w = `${id} story ${i + 1}`; both(x.tale, w); if (x.from.ko.split('\n').length !== x.from.en.split('\n').length) pg.push(w + ' paragraphs'); });
console.log(`${pages} key idea pages, ${pfig} pictures, ${tales} stories, ${pg.length} failures`);
if (pg.length) { console.log(pg.join('\n')); process.exit(1); }

// 응용 카드(단원마다 3장)와 심화 카드(중1~고3 단원마다 2장): 쓰는 개념 번호, 상황·계획·풀이·바꿔 풀기 2개, 그림, 음성 대본
M.applyLoad(); M.deepLoad(); const ap = []; let apn = 0, apl = 0; pg.length = 0;
if (Object.keys(M.deep).sort().join() !== [...school].sort().join()) ap.push('deep units');
for (const [set, kind, want] of [[M.apply, 'apply', 3], [M.deep, 'deep', 2]]) for (const id in set) {
  const N = M.notes[id].topics; if (set[id].length !== want) ap.push(`${id} ${kind} count`);
  set[id].forEach((p, i) => {
    apn++; const w = `${id} ${kind} ${i + 1}`; if (kind === 'deep' && M.apply[id].some(q => q.name.ko === p.name.ko)) ap.push(w + ' same name as an applied card'); both(p.name, w); both(p.sum, w); drawn2(p.fig, w); if (p.cap) both(p.cap, w); else ap.push(w + ' no caption');
    if (!p.use.length || p.use.some(k => !N[k])) ap.push(w + ' uses: ' + p.use);
    if (!p.hook.length || p.plan.length < 2 || p.ex.length < 3 || !p.bad.length || !p.ex[0].chk) ap.push(w + ' too short');
    p.hook.concat(p.plan).forEach(x => both(x, w)); p.bad.forEach(x => x.forEach(y => both(y, w)));
    p.ex.forEach(e => { both(e.q, w); if (!e.steps.length) ap.push(w + ' no steps'); e.steps.forEach(x => { both(x.f, w); if (x.t) both(x.t, w); }); if (e.chk) both(e.chk, w); if (e.fig) drawn2(e.fig, w); });
    const T = p.talk.lines; if (T.length < 8 || !T.some(x => x.ask) || !T.some(x => x.f)) ap.push(w + ' talk too short');
    T.forEach(x => { apl++; if (/[가-힣]/.test(x.say.en) || !/[가-힣]/.test(x.say.ko) || /[{}|^_×÷≤≥√→²]|\/\/|::/.test(x.say.ko + x.say.en)) ap.push(`${w} speech: ${x.say.ko} / ${x.say.en}`);
      if (x.f) for (const g of ['ko', 'en']) if (/[{}]/.test(x.f[g].replace(/\{[^{}|]+(\|[^{}|]+)?\}/g, '')) || (g === 'en' && /[가-힣]/.test(x.f.en))) ap.push(`${w} board: ${x.f[g]}`); });
  });
}
ap.push(...pg);
console.log(`${apn} applied and deeper cards, ${apl} spoken lines, ${ap.length} failures`);
if (ap.length) { console.log(ap.join('\n')); process.exit(1); }

// 한눈에 요약(마인드맵): 주제마다 개념 한 줄과 예제, 예제는 앞 문제나 표 없이 혼자 읽을 수 있어야 함
const mind = []; let branches = 0;
for (const u of M.units) {
  const L = M.mindOf(u.id); if (L.length !== M.notes[u.id].topics.length) mind.push(u.id + ' count');
  L.forEach((m, i) => { branches++; const w = `${u.id} summary ${i + 1}`;
    if (!m.sum || !m.ex || m.ex.steps.length < 2) return mind.push(w + ' missing');
    if (!m.ex.fig && /^위(의|에서)? |위 표|그림(?!자)/.test(m.ex.q.ko)) mind.push(`${w} needs something else: ${m.ex.q.ko} / ${m.ex.q.en}`); });
}
console.log(`${branches} summary branches, ${mind.length} failures`);
if (mind.length) { console.log(mind.join('\n')); process.exit(1); }

// 자료실: 단원·주제 번호, 두 언어, 괄호, 칸 수, 그림, 모든 주제에 자료가 있는지, 계산한 값이 널리 쓰는 표와 같은지
const rf = [], Rf = M.ref, linked = new Set(Rf.sheets.flatMap(s => s.at)); let cellsN = 0; pg.length = 0;
const refText = (v, w) => { cellsN++; if (v.en === undefined || /undefined|NaN/.test(v.ko + v.en) || /[가-힣]/.test(v.en)) rf.push(`${w} language: ${v.ko} / ${v.en}`);
  for (const s of [v.ko, v.en]) if (/[{}]/.test(s.replace(/\{[^{}|]+\|[^{}|]+\}/g, '')) || s.split('(').length !== s.split(')').length) rf.push(`${w} brackets: ${s}`); };
for (const s of Rf.sheets) {
  refText(s.name, s.id); if (!s.at.length || !s.parts.length) rf.push(s.id + ' empty');
  for (const x of s.at) { const [u, i] = x.split('/'); if (!M.notes[u] || !M.notes[u].topics[i]) rf.push(`${s.id} no such topic ${x}`); }
  for (let p of s.parts) { if (p.k === 'made') p = p.get(); if (p.t) refText(p.t, s.id); if (p.k === 'fig') drawn2(p.fig, s.id); if (p.head) { p.head.forEach(c => refText(c, s.id)); p.rows.forEach(r => { if (r.length !== p.head.length) rf.push(s.id + ' columns'); r.forEach(c => refText(c, s.id)); }); } }
}
for (const u of M.units) M.notes[u.id].topics.forEach((x, i) => { if (!linked.has(u.id + '/' + i)) rf.push(`${u.id} ${i + 1} has no sheet`); });
/* 첫 화면의 차례에 모든 자료가 꼭 한 번씩 */
const order = Rf.SHELVES.flatMap(s => s.groups.flatMap(c => c.ids)); if (order.slice().sort().join() !== Rf.sheets.map(s => s.id).sort().join()) rf.push('shelf order: ' + Rf.sheets.filter(s => !order.includes(s.id)).map(s => s.id) + ' missing or repeated');
/* [표, 줄, 칸, 값]: 교과서와 시험의 표에서 아는 값 */
for (const [k, r, c, v] of [['normal', 19, 7, '0.4750'], ['normal', 10, 1, '0.3413'], ['ttable', 0, 3, '12.706'], ['ttable', 9, 3, '2.228'], ['ttable', 29, 5, '2.750'], ['ttable', 35, 3, '1.960'], ['chitable', 0, 2, '3.841'], ['chitable', 4, 2, '11.07'], ['chitable', 19, 5, '40.00'], ['zstar', 0, 5, '2.576'], ['logs', 24, 6, '0.5378'], ['trig', 30, 1, '0.5000'], ['trig', 45, 3, '1.0000'], ['around', 9, 4, '{√(3)|3}'], ['around', 15, 1, '{11π|6}'], ['polygons', 2, 2, '108°'], ['poisson', 2, 4, '0.2707'], ['growth', 5, 5, '1.629'], ['pascal', 10, 6, '252'], ['factorials', 3, 3, '3,628,800']]) { const got = Rf.TABLES[k]().rows[r][c].ko; if (got !== v) rf.push(`${k} ${r},${c}: ${got}, not ${v}`); }
if (Rf.TABLES.binom(5).rows[2][6].ko !== '0.3125') rf.push('binom');
/* 스피어만 기각값: 순위의 모든 순서를 세어 다시 구함 (n = 9, 10 은 오래 걸려 만들 때 한 번 확인함) */
Rf.TABLES.spearman().rows.slice(0, 5).forEach((row, q) => { const n = q + 4, count = {}, used = []; let all = 0;
  const go = (i, sum) => { if (i === n) { count[sum] = (count[sum] || 0) + 1; all++; return; } for (let j = 0; j < n; j++) if (!used[j]) { used[j] = 1; go(i + 1, sum + (i - j) ** 2); used[j] = 0; } }; go(0, 0);
  [0.05, 0.025].forEach((tail, c) => { let cum = 0, best = null; for (const s of Object.keys(count).map(Number).sort((x, y) => x - y)) { cum += count[s]; if (cum / all > tail + 1e-12) break; best = s; } const v = best === null ? '—' : (1 - 6 * best / (n * (n * n - 1))).toFixed(3); if (row[c + 1].ko !== v) rf.push(`spearman ${n}: ${row[c + 1].ko}, not ${v}`); }); });
rf.push(...pg);
console.log(`${Rf.sheets.length} reference sheets, ${cellsN} texts, ${linked.size} topics linked, ${rf.length} failures`);
if (rf.length) { console.log(rf.join('\n')); process.exit(1); }

// AI에게 채점 받기: 모든 풀이 문제의 글에 문제, 기준, 답이 들어가고, 앱의 수식 표기나 다른 말이 남지 않는지
const ai = [], longs = new Map();
for (const u of M.units) for (const q of [...M.written(u.id), ...M.examTasks(u.id), ...M.testTasks(u.id), ...M.termTasks(u.id)]) longs.set(q.id, q);
for (const u of M.units) for (const type of ['unit', 'essay']) for (const n of [0, 1]) for (const q of M.examPaper({ type, ids: [u.id], g: u.grade, code: u.id, course: '', n }).long) longs.set(q.id, q);
for (const q of longs.values()) for (const lang of ['ko', 'en']) {
  const s = M.aiMark(q, q.parts.map((_, i) => (i ? '' : 'MY-ANSWER')), lang, lang), w = `${q.id} ${lang}`;
  if (/^undefined|: undefined|NaN|\[object|[⟦⟧⟨⟩\u0001]|\{[^{}]*\|/.test(s)) ai.push(w + ' marks left: ' + s);
  if (lang === 'en' && /[가-힣]/.test(s)) ai.push(w + ' Korean left: ' + s.match(/.*[가-힣].*/)[0]);
  if (!s.includes('MY-ANSWER') || (q.parts.length > 1) !== /\[(화면에 쓰지|Not typed)/.test(s)) ai.push(w + ' answer');
  if (!/OCDSB/.test(s) || !/73[~–]76/.test(s) || q.parts.some(x => !s.includes('- ' + M.CATS[x.cat][lang] + ': '))) ai.push(w + ' OCDSB levels');
  if (s.split('\n').filter(x => /^\d+\. /.test(x)).length < q.parts.reduce((a, p) => a + p.pts.length, 0)) ai.push(w + ' guide');
}
if (!/^https:\/\/gemini\.google\.com\//.test(M.AI_URL)) ai.push('address');
console.log(`${longs.size} written problems ready for AI feedback, ${ai.length} failures`);
if (ai.length) { console.log(ai.slice(0, 40).join('\n')); process.exit(1); }

// 부모 API 키 채점: 키는 따로 저장되고 머리글로만 나가며, 결과의 기준 수가 맞지 않으면 쓰지 않는지
const kb = [], box = new Map(), sent = [], q1 = M.written('g2u1').find(q => q.parts.length > 1) || [...longs.values()].find(q => q.parts.length > 1); let reply;
Object.assign(ctx, { localStorage: { getItem: k => (box.has(k) ? box.get(k) : null), setItem: (k, v) => box.set(k, v) }, AbortController, setTimeout, clearTimeout, fetch: async (u, o) => { sent.push([u, o]); const [status, body] = reply; if (!status) throw new Error('offline'); return { ok: status < 300, status, json: async () => body }; } });
const KEYS = 'sk-ant-TEST', outOf = (f = x => x) => [200, { stop_reason: 'end_turn', content: [{ type: 'thinking', thinking: '' }, { type: 'text', text: JSON.stringify(f({ parts: q1.parts.map(x => ({ items: x.pts.map(() => ({ met: true, why: 'w' })), level: 3, why: 'w' })), good: 'g', fix: 'f', next: 'n' })) }] }];
const grade = async (r, ans = q1.parts.map((_, i) => (i ? '' : 'MY'))) => { reply = r; try { return await M.aiGrade(q1, ans, 'ko', 'ko'); } catch (e) { return e.why || String(e); } };
if (M.aiSet().key || !M.aiSet().paste) kb.push('defaults'); if (await grade(outOf()) !== 'key' || sent.length) kb.push('called without a key');
M.aiSave({ key: KEYS }); M.aiSave({ paste: false }); if ([...box.keys()].join() !== 'mathstudy.ai' || M.aiSet().key !== KEYS || M.aiSet().paste) kb.push('store');
const g1 = await grade(outOf()); if (!g1.parts || g1.parts[0].level !== 3 || g1.parts[1] !== null) kb.push('result ' + JSON.stringify(g1));
const [url1, o1] = sent[0], body1 = JSON.parse(o1.body); if (url1 !== 'https://api.anthropic.com/v1/messages' || o1.headers['x-api-key'] !== KEYS || o1.body.includes(KEYS) || !body1.messages[0].content.includes('MY') || body1.model !== 'claude-opus-5-6') kb.push('request');
for (const [want, r] of [['bad', outOf(o => { o.parts[0].items.pop(); return o; })], ['bad', outOf(o => { o.parts.pop(); return o; })], ['bad', outOf(() => null)], ['bad', [200, { stop_reason: 'max_tokens', content: [] }]], ['refuse', [200, { stop_reason: 'refusal', content: [] }]], ['key', [401, { error: { type: 'authentication_error' } }]], ['credit', [400, { error: { type: 'invalid_request_error', message: 'Your credit balance is too low' } }]], ['busy', [529, { error: {} }]], ['bad', [400, { error: {} }]], ['net', [0]]]) { const got = await grade(r); if (got !== want) kb.push(`${want}: ${JSON.stringify(got)}`); }
if (/mathstudy\.ai|\.key\s*=[^=]/.test(read('js/app.js')) || !/connect-src [^;]*https:\/\/api\.anthropic\.com\/v1\/[;"]/.test(read('index.html')) || /sk-ant-[A-Za-z0-9]/.test(read('js/app.js') + read('js/aikey.js'))) kb.push('key handling in the code');
console.log(`AI marking with a parent key: ${kb.length} failures`);
if (kb.length) { console.log(kb.join('\n')); process.exit(1); }

/* 수학 기호판: 학생이 쓴 글을 수식 표기로 바꾸기와 자동 채점 */
const typed = [['29/30', '{29|30}'], ['2 1/2', '2 {1|2}'], ['(x+1)/(x-2)', '{x+1|x−2}'], ['(1/2)/(3/4)', '{{1|2}|{3|4}}'], ['1/2x', '{1|2}x'], ['1/(2x)', '{1|2x}'], ['√3/2', '{√(3)|2}'], ['f(x)/g(x)', '{f(x)|g(x)}'], ['lim[x->3] 1/x', 'lim (x→3) {1|x}'], ['lim x→0+ 2', 'lim (x→0+) 2'], ['Σ(k=1 → n) k', 'Σ (k=1 → n) k'], ['60 km/h and/or 5 m/s', '60 km/h and/or 5 m/s'], ['2027/01/02', '2027/01/02'], ['-9 + -15 = -24°C', '-9 + -15 = -24°C'], ['(((/', '(((/'], ['', '']]
  .filter(([a, b]) => M.answerText(a) !== b).map(([a, b]) => `${a} -> ${M.answerText(a)}, not ${b}`);
for (const [a, r, ok] of [['29/30', '{29|30}', true], ['(x+1)/(x-2)', '{x + 1|x − 2}', true], ['2√(3)/3', '{2√(3)|3}', true], ['x^2', 'x²', true], ['-24°C', '−24°C', true], ['29/31', '{29|30}', false], ['', '0', false]]) if (M.sameAnswer(a, { ko: r, en: r }) !== ok) typed.push(`sameAnswer ${a} ~ ${r}`);
console.log(`typed maths: ${typed.length} failures`);
if (typed.length) { console.log(typed.join('\n')); process.exit(1); }

// 1차 채점: 모범 풀이를 쓰면 식이 있는 기준을 거의 모두 찾고, 문제를 베끼거나 다른 문제의 풀이를 쓰면 점수를 주지 않는지. longs 는 위의 AI 채점 문제
const pm = [], typedOf = s => s.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '($1)/($2)').replace(/×/g, '*').replace(/−/g, '-').replace(/√/g, 'sqrt').replace(/≤/g, '<=').replace(/≥/g, '>='), all1 = [...longs.values()];
const rate = (pick, get) => { let ok = 0, n = 0; all1.forEach((q, qi) => q.parts.forEach((x, j) => { const r = M.preMark(q, j, typedOf(get(q, x, qi))); x.pts.forEach((v, i) => { if (!/\d|=/.test(v.ko || v)) return; n++; if (r && r[i] === pick) ok++; }); })); return 100 * ok / n; };
const model = rate('ok', (q, x) => x.pts.map(v => v.ko || v).join('\n')), copied = rate('ok', (q, x) => [q.q, x.q, q.said].filter(Boolean).map(v => v.ko || v).join('\n')), elsewhere = rate('ok', (q, x, i) => all1[(i + 1) % all1.length].parts.flatMap(p => p.pts.map(v => v.ko || v)).join('\n'));
if (model < 98.5) pm.push('model answers ' + model); if (copied > 0.5) pm.push('copied questions ' + copied); if (elsewhere > 6) pm.push('other answers ' + elsewhere);
const w0 = M.written('g1u1'), tryIt = (n, typed, want) => { const got = M.preMark(w0[n], 0, typed).join(' '); if (got !== want) pm.push(`${typed}: ${got}, not ${want}`); };
tryIt(0, '180=2*2*3*3*5 이니까 2^2*3^2*5\n약수는 3*3*2=18개', 'ok ok ask ok'); tryIt(0, '180=2^2*3^2*5, 약수는 3+3+2=8개', 'ok ok ask no'); tryIt(3, 'LCM = 72, 72/24=3, 72/36 = 2', 'no ok ok ok'); tryIt(1, '모르겠어요', 'no no no no');
if (M.preMark(w0[0], 0, '  ') !== null) pm.push('blank'); if (M.preSlips('3 + 2 = 6').length !== 1 || M.preSlips('3 + 2 = 5, 1/3 ≈ 0.33, 1.5 m = 150 cm').length) pm.push('slips');
console.log(`first marking: ${model.toFixed(1)}% of model steps found, ${copied.toFixed(1)}% when the question is copied, ${elsewhere.toFixed(1)}% with another answer, ${pm.length} failures`);
if (pm.length) { console.log(pm.join('\n')); process.exit(1); }
