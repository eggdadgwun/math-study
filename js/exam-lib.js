/* 온타리오 학교 시험지: 단원 시험, 서술형, 중간고사, 기말고사
   문제 글(EXAM_TEXT, exam-1.js ~, task-1.js ~): @단원 (또는 "@단원 묶음이름" = 그 과목 전용, exam-gen.js 의 examTag)
     A 적용   T 사고   C 의사소통   R 여러 부분 과제의 상황   ?A ?T ?C 그 과제의 (a) (b) (c)   ~ 그림(more-lib.js 의 그림 말)   + 풀이 한 단계 또는 살펴볼 점
   문제와 풀이는 "한국어 // English". 두 말이 같으면 한 번만 씀.
   단원 시험 새 문제(TEST_TEXT, test-*.js)는 단원마다 8문제. 단원 시험 3회부터 10회까지 한 문제씩 들어감
   중간·기말고사의 응용·심화 문제(TERM_TEXT, term-*.js)는 단원마다 A 2개와 T 2개. 한 회에 응용 1~2문제, 심화 1문제
   서술형 연습(WRITE_TEXT, write-*.js)은 단원마다 10문제. 문제마다 첫 줄에 = 제목. 시험지에는 섞지 않음
   채점: 객관식·단답형 1점, 적용은 단계마다 1점, 사고와 의사소통은 성취 수준 1~4 (온타리오 성취도 표)
   근거: 2026년 9월 Growing Success 개정(10~12학년 수학은 필답 기말고사, 9학년은 EQAO 평가), 성취도 네 영역을 고르게 묻기, 갈래별로 묶기 */
(function (G) {
  const MS = G.MS, L = MS.L, unit = id => MS.units.find(u => u.id === id);
  const two = s => { const p = s.split(' // '); return L(p[0].trim(), (p[1] === undefined ? p[0] : p[1]).trim()); };

  const read = (text, solo) => {
    const own = {}; let u, id, q, at, name;
    (text || []).join('\n').split('\n').forEach(line => {
      line = line.trim(); if (!line) return;
      const c = line[0], r = line.slice(1).trim();
      if (c === '@') { id = r.split(' ')[0]; if (!unit(id)) throw new Error('exam: no unit ' + r); u = r; own[u] = own[u] || []; }
      else if (c === '=' && solo) name = two(r);
      else if ('ATCR'.includes(c)) { q = { id: u.replace(' ', '-') + (typeof solo === 'string' ? ':' + solo : solo ? ':w' : c === 'R' ? ':r' : ':e') + own[u].length, unit: id, cat: c, q: two(r), fig: '', parts: [] }; at = null; if (name) q.name = name; if (c !== 'R') q.parts.push(at = { cat: c, pts: [] }); own[u].push(q); }
      else if (c === '?') q.parts.push(at = { cat: r[0], q: two(r.slice(1)), pts: [] });
      else if (c === '~') q.fig = r;
      else if (c === '+') at.pts.push(two(r));
      else throw new Error('exam: ' + line);
    });
    return own;
  };
  let own = null, solo = null;
  const load = () => own || (own = read(G.EXAM_TEXT));
  MS.examTasks = id => load()[id] || [];
  /* 서술형 연습 10문제. 과목에서 안 배우는 내용이면 far */
  MS.written = id => (solo || (solo = read(G.WRITE_TEXT, true)))[id] || [];
  MS.writtenFar = (course, q) => MS.examOut(course, q.unit, asks(q));
  /* 단원 시험 3~10회의 사고 문제. 이 문제가 있는 단원만 10회까지 있음 */
  let fresh = null;
  const newOnes = id => (fresh || (fresh = read(G.TEST_TEXT, 't')))[id] || [];
  MS.testTasks = newOnes;
  /* 중간·기말고사의 응용(A)·심화(T) 문제. 단원마다 A 2개, T 2개 */
  let term = null;
  const termOnes = id => (term || (term = read(G.TERM_TEXT, 'm')))[id] || [];
  MS.termTasks = termOnes;
  const MIN = { A: 8, C: 8, T: 10, R: 20 };
  const asks = q => [q.q, ...q.parts.map(p => p.q)].filter(Boolean).map(v => v.en).join(' ') + (q.said ? ' ' + q.said.en + ' ' + q.topic : '');
  /* 과목에 맞는 과제: 그 과목 전용 묶음이 먼저, 과목에서 안 배우는 것은 뺌 */
  const fits = (course, id) => {
    const tag = MS.examTag[course + '|' + id], mine = tag ? MS.examTasks(id + ' ' + tag) : [], rich = mine.some(q => q.cat === 'R');
    return mine.concat(MS.examTasks(id).filter(q => !(rich && q.cat === 'R') && !MS.examOut(course, id, asks(q))));
  };

  /* 개념 페이지의 예제 가운데 혼자서도 뜻이 통하는 것. 앞 예제나 그림에 기대는 문제는 뺌 */
  const LEAN = /^(And|Now|Then|That|What is the other|In that|Do the|Find it\b|Find its (95|asym)|Integrate it|Given that the|From the table|Estimate the mean time|The foot of that|How fast does it hit|How far did it|An item is|Are the two arrows|Find AB|Find T\^2|Same|For the same|What is the angle of that)|\babove\b|on that line|for it\.|this sample|same table|shown|picture|below\?|\bwon\b|from the graph|^Read the|first two questions/;
  /* 그림이 있어야 뜻이 통하는 말, 시험 전용 문제와 같은 예제 */
  const SKIP = new Set('g2u7:c2.0 g2u7:c2.1 g3u6:c0.1 g3u6:c1.0 h3u8:c2.1 pc1:c0.0 pc1:c0.1 ap4:c0.0 ap4:c4.2 ap5:c1.2 ib10:c3.2 ap2:c1.2 st4:c0.0 h1u7:x4.2 pc3:x4.3 ap4:x4.3 ap6:x4.3 h3u3:x1.0 ib2:x1.0 ib8:x1.1 ib10:x0.0 ib10:x1.0 ib5:x1.0 ib5:x2.0 h2u3:x3.1 g3u7:x2.3'.split(' '));
  const extra = {};
  const fromPages = id => {
    if (extra[id]) return extra[id];
    if (!MS.pages) MS.pageLoad();
    const o = extra[id] = { A: [], T: [], C: [] }, notes = MS.notes[id].topics;
    MS.pages[id].forEach((p, i) => {
      p.ex.forEach((e, j) => {
        if (e.steps.length < 3 || e.steps.length > 6 || LEAN.test(e.q.en) || !/[a-z]{4}/i.test(e.q.en) || SKIP.has(id + ':x' + i + '.' + j)) return;
        const hard = j >= 2 && e.steps.length > 3;
        o[hard ? 'T' : 'A'].push({ id: id + ':x' + i + '.' + j, unit: id, cat: hard ? 'T' : 'A', q: e.q, fig: '', key: e.fig, parts: [{ cat: hard ? 'T' : 'A', pts: e.steps.map(s => (s.t ? L(s.f.ko + '  (' + s.t.ko + ')', s.f.en + '  (' + s.t.en + ')') : s.f)) }] });
      });
      p.bad.forEach(([w, r], j) => {
        if (/^(Forget|Skip|Using|Stop|Cancel|Solv|Use |Add |Tak|Leav|Read|Writ|Count|Mix|Choos|Put|Subtract|Always|Giv|Draw|Round|Assum|Treat|Averag|Integrat|Start|Cover|Measur|Highest|Axis|From )/.test(w.en) || SKIP.has(id + ':c' + i + '.' + j)) return;
        const h = (notes[i] || notes[0]).h;
        o.C.push({ id: id + ':c' + i + '.' + j, unit: id, cat: 'C', strong: /[=→<>≤≥≈]/.test(w.en), said: w, topic: h.en, q: L('“' + h.ko + '”을(를) 배운 한 학생이 아래와 같이 썼습니다. 어디가 잘못되었는지 설명하고 바르게 고치세요.', 'A student who is learning “' + h.en + '” writes the statement below. Explain what is wrong and correct it.'),
          parts: [{ cat: 'C', pts: [L('잘못된 곳을 정확히 짚었다', 'Points to exactly what is wrong'), L('규칙이나 수의 예를 들어 까닭을 설명했다', 'Explains why, using a rule or a number example'), L('바르게 고쳤다: ' + r.ko, 'Corrects it: ' + r.en)] }] });
      });
    });
    /* 어려운 예제가 없는 단원은 뒤쪽 예제 하나를 사고 문제로 */
    if (!o.T.length) { const i = o.A.map(q => +q.id.split('.')[1] >= 2).lastIndexOf(true); if (i >= 0) { const q = Object.assign(o.A.splice(i, 1)[0], { cat: 'T' }); q.parts[0].cat = 'T'; o.T.push(q); } }
    /* 가장 쉬운 첫 예제는 뒤로 */
    o.A.sort((a, b) => /\.0$/.test(a.id) - /\.0$/.test(b.id));
    o.C.sort((a, b) => b.strong - a.strong);
    return o;
  };

  /* 문항 수: mc·sa 는 [쉬움, 보통] / [보통, 어려움]. R 은 (a) 적용 (b) 사고 (c) 의사소통이 있는 과제 */
  const PLAN = {
    unit: [{ minutes: 50, mc: [4, 2], sa: [2, 1], A: 2, C: 1, T: 1, R: 0 }, { minutes: 60, mc: [4, 2], sa: [2, 1], A: 2, C: 1, T: 1, R: 0 }, { minutes: 75, mc: [4, 2], sa: [2, 2], A: 3, C: 1, T: 1, R: 0 }],
    essay: [{ minutes: 35, mc: [0, 0], sa: [0, 0], A: 1, C: 1, T: 0, R: 1 }, { minutes: 40, mc: [0, 0], sa: [0, 0], A: 1, C: 1, T: 0, R: 1 }, { minutes: 45, mc: [0, 0], sa: [0, 0], A: 1, C: 1, T: 0, R: 1 }],
    mid: [{ minutes: 70, mc: [4, 2], sa: [2, 1], A: 2, C: 1, T: 1, R: 1 }, { minutes: 75, mc: [5, 2], sa: [2, 1], A: 3, C: 1, T: 1, R: 1 }, { minutes: 75, mc: [4, 3], sa: [3, 1], A: 3, C: 1, T: 1, R: 1 }],
    final: [{ minutes: 75, mc: [6, 3], sa: [3, 1], A: 3, C: 1, T: 1, R: 1 }, { minutes: 90, mc: [6, 3], sa: [3, 2], A: 3, C: 1, T: 1, R: 2 }, { minutes: 120, mc: [6, 4], sa: [4, 2], A: 4, C: 1, T: 2, R: 2 }]
  };
  /* 9학년(MTH1W) 기말고사는 EQAO 평가처럼: 27문항씩 두 부분, 모두 고르는 문제, 지식·적용·사고만 */
  const EQAO = { eqao: true, minutes: 120, mc: [54, 0], sa: [0, 0], A: 0, C: 0, T: 0, R: 0 }, HALF = [[9, 1], [8, 1], [7, 1]];
  const band = g => (g <= 2 ? 0 : g <= 4 ? 1 : 2);
  MS.examPlan = (type, g, course) => (type === 'solo' ? {} : type === 'final' && course === 'MTH1W' ? EQAO : PLAN[type][band(g)]);
  /* 중간고사는 과목의 앞쪽 절반, 기말고사는 전체 */
  MS.examUnits = (type, ids) => (type === 'mid' ? ids.slice(0, Math.max(1, Math.ceil(ids.length / 2))) : ids);

  /* 보기 없이 물어도 되는 문제인지 */
  const open = q => { const a = q.choices[q.answer].en; return !/which|following|choose|true|statement|name|what (kind|type)/i.test(q.q.en) && !/[A-Za-z]{3,}/.test(a.replace(/sin|cos|tan|log|cm|km/g, '')) && a.length < 26; };
  const gen = (course, us, at, lv, ok, seen, tries = 400) => {
    for (let t = 0; t < tries; t++) {
      const id = us[(at + (t >= 60 ? Math.floor(t / 60) : 0)) % us.length], q = MS.examAsk(course, id, lv); if (!q) { t += 29; continue; }
      const kind = id + lv + '.' + q.v;
      if (seen.has(q.q.ko) || /\bwon\b/.test(q.q.en + q.choices[0].en) || (!q.made && t % 60 < 30 && seen.has(kind)) || !ok(q)) continue;
      seen.add(q.q.ko); seen.add(kind);
      return Object.assign(q, { unit: id, level: lv });
    }
    return null;
  };
  const money = (lv, seen) => { let q; do q = MS.examFin(lv); while (seen.has(q.q.ko)); seen.add(q.q.ko); return q; };
  /* 단원을 돌아가며 하나씩: 한 단원에 몰리지 않게 */
  const spread = lists => { const o = [], m = Math.max(0, ...lists.map(l => l.length)); for (let i = 0; i < m; i++) lists.forEach(l => { if (l[i]) o.push(l[i]); }); return o; };
  const part = (list, n, k, mixed) => { if (mixed) list = MS.shuffle(list); return Array.from({ length: Math.min(k, list.length) }, (_, i) => list[(n * k + i) % list.length]); };

  /* spec: {type, ids(과목의 모든 단원), g(학년), n(회차, 없으면 랜덤), code, course(온타리오 과목)} */
  const CAT = ['K', 'A', 'T'];
  const make = (spec, seen) => {
    const course = spec.course || '', P = MS.examPlan(spec.type, spec.g, course), half = MS.examUnits(spec.type, spec.ids), us = MS.shuffle(half), fixed = spec.n !== undefined && spec.n !== null, n = fixed ? spec.n : 0;
    let at = MS.int(0, us.length - 1);
    const mine = new Set(), kinds = {}, kindOf = q => q.q.en.replace(/[^A-Za-z]/g, '').slice(0, 40), more = spec.type === 'unit' && fixed && n > 1;
    const ask = (ls, ok, set, cap) => { for (const l of ls) { const q = gen(course, us, at++, l, cap ? x => ok(x) && (kinds[kindOf(x)] || 0) < cap : ok, set, cap ? 45 : 400); if (q) { mine.add(q.q.ko); seen.add(q.q.ko); kinds[kindOf(q)] = (kinds[kindOf(q)] || 0) + 1; return q; } } return null; };
    /* 단원 시험 3회부터: 같은 꼴의 문제는 한 시험지에 두세 개까지. 새 문제가 모자라면 이 시험지에 없는 문제를 다시 씀 */
    const one = (lv, ok) => { const all = [lv, 1, 0, 2]; return (more && (ask([lv], ok, seen, 2) || ask(all, ok, seen, 2) || ask([lv], ok, mine, 2) || ask(all, ok, mine, 2) || ask(all, ok, seen, 3) || ask(all, ok, mine, 3))) || ask(all, ok, seen) || (more ? ask(all, ok, mine) : null); };
    const strand = q => Object.assign(q, { strand: MS.examStrand(course, q) }), any = () => true;
    if (P.eqao) {
      const mc = [0, 1].flatMap(() => HALF.flatMap(([k, fin], lv) => [...Array.from({ length: k }, () => one(lv, any)), ...Array.from({ length: fin }, () => money(lv, seen))].map(q => strand(Object.assign(q, { cat: CAT[lv] })))));
      return { eqao: true, minutes: P.minutes, mc, sa: [], long: [] };
    }
    /* 단원 시험 7회부터는 어려운 문제를 더 많이 */
    const late = more, hard = late && n > 5, steep = p => (hard ? [p[0] - 2, p[1] + 2] : p);
    const row = (plan, base, ok) => plan.flatMap((k, i) => Array.from({ length: k }, () => one(base + i, ok))).filter(Boolean);
    const mc = row(steep(P.mc), 0, any), sa = row(hard ? [P.sa[0] - 1, P.sa[1] + 1] : P.sa, 1, open);
    /* 7·8학년 기말에는 금융 이해력 한 문제 */
    if (spec.type === 'final' && /^Grade [78]/.test(course)) mc[mc.length - 1] = money(1, seen);
    mc.forEach(q => { q.cat = 'K'; }); sa.forEach(q => { q.cat = q.level > 1 ? 'A' : 'K'; });
    const pages = id => { const o = fromPages(id), f = {}; ['A', 'T', 'C'].forEach(c => { f[c] = o[c].filter(q => !MS.examOut(course, id, asks(q))); }); return f; };
    /* 갈래를 돌아가며 단원을 놓고, 영역마다 다른 갈래에서 시작 */
    const by = {}; (spec.type === 'final' ? half.slice().reverse() : half).forEach(id => { const k = MS.examStrand(course, { unit: id }).en; (by[k] = by[k] || []).push(id); });
    const order = spread(Object.values(by)), start = { A: 0, C: 1, T: 2, R: 1 };
    const from = c => { const s = start[c] % order.length, ids = order.slice(s).concat(order.slice(0, s)); return spread(ids.map(id => fits(course, id).filter(q => q.cat === c))).concat(c === 'R' ? [] : spread(ids.map(id => pages(id)[c]))); };
    /* 3회부터: 사고는 새 문제를 한 회에 하나씩, 적용과 의사소통은 앞 회에서 안 쓴 것부터 차례로 */
    const later = c => {
      const id = half[0], old = from(c), list = c === 'T' ? newOnes(id).filter(q => !MS.examOut(course, id, asks(q))) : old, use = list.length ? list : old, k = P[c], at = c === 'T' && list.length ? n - 2 : n * k;
      return Array.from({ length: Math.min(k, use.length) }, (_, i) => use[(at + i) % use.length]).sort((x, y) => x.parts[0].pts.length - y.parts[0].pts.length);
    };
    /* 문제가 모자란 단원은 두 회가 겹치지 않게 나눔 */
    const got = c => {
      if (late) return later(c);
      const list = from(c), a = part(list, n, spec.type === 'unit' ? Math.min(P[c], Math.max(1, Math.floor(list.length / 2))) : P[c], !fixed); return a.slice().sort((x, y) => x.parts[0].pts.length - y.parts[0].pts.length); };
    /* 중간·기말: 적용 한두 문제는 응용, 사고 한 문제는 심화로. 심화가 모자라면 단원 시험의 새 사고 문제에서.
       기말은 중간과 덜 겹치게 단원의 둘째 문제부터 */
    const big = spec.type === 'mid' || spec.type === 'final';
    const special = c => {
      const s = (start[c] + 1) % order.length, ids = order.slice(s).concat(order.slice(0, s)), mine = f => ids.map(id => f(id).filter(q => q.cat === c && !MS.examOut(course, id, asks(q))));
      const pool = spread(mine(termOnes).map(l => (spec.type === 'final' ? l.slice().reverse() : l))).concat(c === 'T' ? spread(mine(newOnes)) : []), k = Math.min(P[c], pool.length, c === 'A' && spec.type === 'final' && pool.length >= 14 ? 2 : 1);
      return part(pool, n, k, !fixed);
    };
    const swap = c => { if (!big) return got(c); const s = special(c); return got(c).slice(0, P[c] - s.length).concat(s).sort((x, y) => x.parts[0].pts.length - y.parts[0].pts.length); };
    /* 단원 시험의 여러 부분 과제는 1회에만 들어가고, 그만큼 사고·의사소통 문제를 뺌 */
    const rich = spec.type === 'unit' && (fixed ? n === 0 : MS.int(0, 1) === 0) ? from('R').slice(0, 1) : [];
    const A = swap('A'), C = rich.length ? [] : got('C'), T = rich.length ? [] : swap('T'), R = rich.length ? rich : got('R');
    let long = A.concat(C, T).map(q => strand(JSON.parse(JSON.stringify(q))));
    if (big) { const names = [...new Set(half.map(id => MS.examStrand(course, { unit: id }).en))]; long = names.flatMap(s => long.filter(q => q.strand.en === s)); }
    return { minutes: P.minutes, mc: mc.map(strand), sa: sa.map(strand), long: long.concat(R.map(q => strand(JSON.parse(JSON.stringify(q))))) };
  };
  const cache = {}, hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483000, 17) + 1;
  MS.PAPERS = { unit: 10, essay: 2, mid: 10, final: 10 };
  /* 새 문제가 없는 단원(AP·IB)의 단원 시험은 2회까지 */
  MS.paperCount = (type, code) => (type === 'unit' && !newOnes(code).length ? 2 : MS.PAPERS[type]);
  /* 서술형 연습: n 번째 문제 하나. n 이 10 이면 열 문제 모두 (인쇄용) */
  const soloPaper = spec => { const all = MS.written(spec.code), list = JSON.parse(JSON.stringify(spec.n < all.length ? [all[spec.n]] : all)); list.forEach(q => { q.strand = MS.examStrand(spec.course || '', q); }); return { minutes: list.reduce((s, q) => s + MIN[q.cat], 0), mc: [], sa: [], long: list }; };
  MS.examPaper = spec => {
    if (spec.type === 'solo') return soloPaper(spec);
    if (spec.n === undefined || spec.n === null) return JSON.parse(JSON.stringify(make(spec, new Set())));
    const key = spec.type + '|' + spec.code + '|' + (spec.course || '');
    if (!cache[key]) {
      const seen = new Set();
      MS.setSeed(hash(key));
      try { cache[key] = Array.from({ length: MS.paperCount(spec.type, spec.code) }, (_, n) => make(Object.assign({}, spec, { n }), seen)); } finally { MS.setSeed(null); }
    }
    return JSON.parse(JSON.stringify(cache[key][spec.n]));
  };

  /* 온타리오 성취도 영역과 배점 */
  MS.CATS = { K: L('지식과 이해', 'Knowledge / Understanding'), A: L('적용', 'Application'), T: L('사고', 'Thinking'), C: L('의사소통', 'Communication') };
  MS.partMarks = p => (p.cat === 'A' ? p.pts.length : 4);
  MS.paperParts = p => p.long.flatMap(q => q.parts.map(x => Object.assign({ of: q }, x)));
  MS.paperMarks = p => { const o = { K: 0, A: 0, T: 0, C: 0 }; p.mc.concat(p.sa).forEach(q => { o[q.cat]++; }); MS.paperParts(p).forEach(x => { o[x.cat] += MS.partMarks(x); }); return o; };
  /* 성취 수준의 말: 온타리오 성취도 표의 limited / some / considerable / high degree */
  MS.LEVELS = [L('아직 보이지 않음', 'not yet shown'), L('제한적', 'limited'), L('어느 정도', 'some'), L('상당히', 'considerable'), L('매우 뛰어남', 'high degree')];

  /* 단답형 답 비교: 모양만 다른 같은 답을 맞게 봄 */
  const flat = s => String(s).toLowerCase().replace(/[−–]/g, '-').replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '$1/$2').replace(/√\((\w+)\)/g, '√$1').replace(/sqrt\(?(\w+)\)?/g, '√$1').replace(/×|\*/g, '').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\bpi\b/g, 'π').replace(/[\s°$]/g, '').replace(/^[a-z]=/, '');
  MS.sameAnswer = (typed, right) => { const ts = [flat(typed || ''), flat(MS.answerText(typed))]; return !!ts[0] && [right.ko, right.en].some(r => { const f = flat(r); return ts.includes(f) || ts.includes(f.replace(/([\d)π])(cm|km|m|g|kg|l|ml)?[²³]?(\^\d)?$/, '$1')); }); };

  /* 시험 때 함께 주는 공식표 */
  const FORM = {
    g1u8: ['l = 2πr × {x|360}', 'S = πr^2 × {x|360}', '다각형의 내각의 합 = 180° × (n − 2) // Interior angles of a polygon = 180° × (n − 2)'],
    g1u9: ['원기둥 V = πr^2 h // Cylinder V = πr^2 h', '원뿔 V = {1|3}πr^2 h // Cone V = {1|3}πr^2 h', '구 V = {4|3}πr^3, S = 4πr^2 // Sphere V = {4|3}πr^3, S = 4πr^2'],
    g2u5: ['m = {y₂ − y₁|x₂ − x₁}', 'y = mx + b'], g2u8: ['a^2 + b^2 = c^2'],
    g3u3: ['x = {−b ± √(b^2 − 4ac)|2a}'], g3u4: ['y = a(x − p)^2 + q'], g3u5: ['sin A = {a|c},  cos A = {b|c},  tan A = {a|b}', 'S = {1|2}ab sin C'],
    g3u7: ['σ^2 = {∑(x − m)^2|n}'],
    h1u2: ['x = {−b ± √(b^2 − 4ac)|2a}', 'α + β = −{b|a},  αβ = {c|a}'], h1u3: ['nPr = {n!|(n − r)!}', 'nCr = {n!|r!(n − r)!}'],
    h1u5: ['d = √((x₂ − x₁)^2 + (y₂ − y₁)^2)', 'd = {∣ax₁ + by₁ + c∣|√(a^2 + b^2)}', '(x − a)^2 + (y − b)^2 = r^2'],
    h2u1: ['log_a xy = log_a x + log_a y', 'log_a b = {log b|log a}'],
    h2u2: ['l = rθ,  S = {1|2}r^2 θ', '{a|sin A} = {b|sin B} = {c|sin C}', 'a^2 = b^2 + c^2 − 2bc cos A', 'sin^2 θ + cos^2 θ = 1'],
    h2u3: ['aₙ = a + (n − 1)d,  Sₙ = {n(a + l)|2}', 'aₙ = ar^(n − 1),  Sₙ = {a(r^n − 1)|r − 1}'],
    h3u1: ['(a + b)^n = ∑ nCr a^(n − r) b^r'], h3u2: ['P(A∪B) = P(A) + P(B) − P(A∩B)', 'P(B∣A) = {P(A∩B)|P(A)}'],
    h3u3: ['V(X) = E(X^2) − (E(X))^2', 'Z = {X − m|σ}', 'm ± 1.96 × {σ|√(n)} (95%)'], h3u4: ['S = {a|1 − r}  (∣r∣ < 1)'],
    h3u5: ['(sin x)′ = cos x,  (ln x)′ = {1|x}', '(uv)′ = u′v + uv′'], h3u6: ['∫ u dv = uv − ∫ v du'],
    h3u9: ['a·b = ∣a∣∣b∣ cos θ'], ap2: ['V = {1|3}πr^2 h'], ap6: ['{1|2} ∫ r^2 dθ', '∫ √((x′)^2 + (y′)^2) dt'],
    ap8: ['e^x = 1 + x + {x^2|2!} + …', 'sin x = x − {x^3|3!} + …', 'cos x = 1 − {x^2|2!} + …'],
    pc3: ['sin 2θ = 2 sin θ cos θ', 'cos 2θ = 1 − 2 sin^2 θ', 'sin(A + B) = sin A cos B + cos A sin B'], pc4: ['x = r cos θ,  y = r sin θ', 'r^2 = x^2 + y^2'],
    st2: ['p̂ ± z* √({p̂(1 − p̂)|n})'], st3: ['z = {p̂ − p₀|√(p₀(1 − p₀) ÷ n)}'], st4: ['χ^2 = ∑ {(O − E)^2|E}'], st5: ['x̄ ± t* × {s|√(n)}'], st6: ['b = r × {s_y|s_x},  a = ȳ − b x̄'],
    ib2: ['zⁿ = rⁿ(cos nθ + i sin nθ)'], ib4: ['P(B∣A) = {P(B)P(A∣B)|P(A)}'], ib6: ['FV = PV × (1 + i)^n', 'PV = R × {1 − (1 + i)^(−n)|i}', 'FV = R × {(1 + i)^n − 1|i}'],
    ib7: ['{h|2}(y₀ + yₙ + 2(y₁ + … + yₙ₋₁))'], ib8: ['rₛ = 1 − {6∑d^2|n(n^2 − 1)}'], ib9: ['P(X = k) = {e^(−λ) λ^k|k!}']
  };
  /* 과목에서 배우는 공식만 */
  const ONLY = {
    'Grade 7|g1u8': ['C = 2πr = πd', 'A = πr^2'], 'Grade 7|g1u9': ['각기둥·원기둥 V = 밑넓이 × 높이 // Prism or cylinder: V = area of base × height', '원기둥 S = 2πr^2 + 2πrh // Cylinder S = 2πr^2 + 2πrh'],
    'Grade 8|g1u8': ['C = 2πr,  A = πr^2', '다각형의 내각의 합 = 180° × (n − 2) // Interior angles of a polygon = 180° × (n − 2)'], 'Grade 8|g3u7': [], 'MTH1W|g3u7': ['사분위수 범위 = Q3 − Q1 // Interquartile range = Q3 − Q1'],
    'MPM2D|h1u5': ['d = √((x₂ − x₁)^2 + (y₂ − y₁)^2)', 'M = ({x₁ + x₂|2}, {y₁ + y₂|2})', 'x^2 + y^2 = r^2'], 'MPM2D|g3u5': ['sin A = {a|c},  cos A = {b|c},  tan A = {a|b}'], 'MPM2D|h2u2': ['{a|sin A} = {b|sin B} = {c|sin C}', 'a^2 = b^2 + c^2 − 2bc cos A'],
    'MCR3U|h1u2': ['x = {−b ± √(b^2 − 4ac)|2a}'], 'MCR3U|h2u1': ['a^(m/n) = (ⁿ√a)^m', 'a^(−n) = {1|a^n}'], 'MCR3U|h2u2': ['{a|sin A} = {b|sin B} = {c|sin C}', 'a^2 = b^2 + c^2 − 2bc cos A', 'sin^2 θ + cos^2 θ = 1'],
    'MHF4U|h1u2': [], 'MHF4U|h2u2': ['l = rθ', 'sin^2 θ + cos^2 θ = 1'], 'MCV4U|h3u5': ['(uv)′ = u′v + uv′', '(e^x)′ = e^x']
  };
  MS.examSheet = (ids, course) => [...new Set(ids.flatMap(id => ONLY[course + '|' + id] || FORM[id] || []))].map(two);
})(typeof window !== 'undefined' ? window : globalThis);
