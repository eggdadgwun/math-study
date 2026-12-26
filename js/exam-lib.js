/* 학교 시험지: 단원 시험, 중간고사, 기말고사
   시험 전용 문제 글(EXAM_TEXT, exam-1.js ~): @단원   A 적용 문제   T 사고 문제   ~ 그림(more-lib.js 의 그림 말)   + 풀이 한 단계(1점)
   문제와 풀이는 "한국어 // English". 두 말이 같으면 한 번만 씀.
   객관식과 단답형은 단원의 문제 생성기에서, 적용·사고 문제가 모자라면 개념 페이지의 예제에서, 의사소통 문제는 "흔한 실수"에서 가져옴 */
(function (G) {
  const MS = G.MS, L = MS.L, unit = id => MS.units.find(u => u.id === id);
  const two = s => { const p = s.split(' // '); return L(p[0].trim(), (p[1] === undefined ? p[0] : p[1]).trim()); };

  let own = null;
  const load = () => {
    if (own) return own;
    own = {}; let u, q;
    (G.EXAM_TEXT || []).join('\n').split('\n').forEach(line => {
      line = line.trim(); if (!line) return;
      const c = line[0], r = line.slice(1).trim();
      if (c === '@') { if (!unit(r)) throw new Error('exam: no unit ' + r); u = r; own[u] = own[u] || []; }
      else if (c === 'A' || c === 'T') own[u].push(q = { id: u + ':e' + own[u].length, unit: u, cat: c, q: two(r), fig: '', pts: [] });
      else if (c === '~') q.fig = r;
      else if (c === '+') q.pts.push(two(r));
      else throw new Error('exam: ' + line);
    });
    return own;
  };
  MS.examTasks = id => load()[id] || [];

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
        o[hard ? 'T' : 'A'].push({ id: id + ':x' + i + '.' + j, unit: id, cat: hard ? 'T' : 'A', q: e.q, fig: '', key: e.fig, pts: e.steps.map(s => (s.t ? L(s.f.ko + '  (' + s.t.ko + ')', s.f.en + '  (' + s.t.en + ')') : s.f)) });
      });
      p.bad.forEach(([w, r], j) => {
        if (/^(Forget|Skip|Using|Stop|Cancel|Solv|Use |Add |Tak|Leav|Read|Writ|Count|Mix|Choos|Put|Subtract|Always|Giv|Draw|Round|Assum|Treat|Averag|Integrat|Start|Cover|Measur|Highest|Axis|From )/.test(w.en) || SKIP.has(id + ':c' + i + '.' + j)) return;
        const h = (notes[i] || notes[0]).h;
        o.C.push({ id: id + ':c' + i + '.' + j, unit: id, cat: 'C', strong: /[=→<>≤≥≈]/.test(w.en), said: w, q: L('“' + h.ko + '”을(를) 배운 한 학생이 아래와 같이 썼습니다. 어디가 잘못되었는지 설명하고 바르게 고치세요.', 'A student who is learning “' + h.en + '” writes the statement below. Explain what is wrong and correct it.'),
          pts: [L('잘못된 곳을 정확히 짚었다', 'Points to exactly what is wrong'), L('규칙이나 수의 예를 들어 까닭을 설명했다', 'Explains why, using a rule or a number example'), L('바르게 고쳤다: ' + r.ko, 'Corrects it: ' + r.en)] });
      });
    });
    /* 어려운 예제가 없는 단원은 뒤쪽 예제 하나를 사고 문제로 */
    if (!o.T.length) { const i = o.A.map(q => +q.id.split('.')[1] >= 2).lastIndexOf(true); if (i >= 0) o.T.push(Object.assign(o.A.splice(i, 1)[0], { cat: 'T' })); }
    /* 가장 쉬운 첫 예제는 뒤로 */
    o.A.sort((a, b) => /\.0$/.test(a.id) - /\.0$/.test(b.id));
    o.C.sort((a, b) => b.strong - a.strong);
    return o;
  };

  /* 문항 수: mc·sa 는 [쉬움, 보통] / [보통, 어려움]. 쉬운 것부터 차례로 놓고 사고 문제는 맨 뒤 */
  const PLAN = {
    unit: [{ minutes: 50, mc: [5, 3], sa: [2, 1], A: 2, C: 1, T: 1 }, { minutes: 60, mc: [5, 3], sa: [2, 2], A: 3, C: 1, T: 1 }, { minutes: 75, mc: [4, 4], sa: [2, 2], A: 3, C: 2, T: 1 }],
    mid: [{ minutes: 60, mc: [6, 4], sa: [3, 1], A: 3, C: 2, T: 1 }, { minutes: 75, mc: [6, 4], sa: [2, 2], A: 4, C: 2, T: 1 }, { minutes: 90, mc: [5, 5], sa: [2, 3], A: 5, C: 2, T: 2 }],
    final: [{ minutes: 90, mc: [9, 5], sa: [4, 2], A: 5, C: 2, T: 2 }, { minutes: 90, mc: [8, 6], sa: [3, 3], A: 5, C: 2, T: 2 }, { minutes: 120, mc: [8, 8], sa: [3, 4], A: 7, C: 3, T: 3 }]
  };
  const band = g => (g <= 2 ? 0 : g <= 4 ? 1 : 2);
  MS.examPlan = (type, g) => PLAN[type][band(g)];
  /* 중간고사는 과목의 앞쪽 절반, 기말고사는 전체 */
  MS.examUnits = (type, ids) => (type === 'mid' ? ids.slice(0, Math.max(1, Math.ceil(ids.length / 2))) : ids);

  /* 보기 없이 물어도 되는 문제인지 */
  const open = q => { const a = q.choices[q.answer].en; return !/which|following|choose|true|statement|name|what (kind|type)/i.test(q.q.en) && !/[A-Za-z]{3,}/.test(a.replace(/sin|cos|tan|log|cm|km/g, '')) && a.length < 26; };
  const gen = (us, at, lv, ok, seen) => {
    for (let t = 0; t < 400; t++) {
      const id = us[(at + (t >= 60 ? Math.floor(t / 60) : 0)) % us.length], q = unit(id).levels[lv](), kind = id + lv + '.' + q.v;
      if (seen.has(q.q.ko) || /\bwon\b/.test(q.q.en + q.choices[0].en) || (t % 60 < 30 && seen.has(kind)) || !ok(q)) continue;
      seen.add(q.q.ko); seen.add(kind);
      return Object.assign(q, { unit: id, level: lv });
    }
    return null;
  };
  /* 단원을 돌아가며 하나씩: 한 단원에 몰리지 않게 */
  const spread = lists => { const o = [], m = Math.max(0, ...lists.map(l => l.length)); for (let i = 0; i < m; i++) lists.forEach(l => { if (l[i]) o.push(l[i]); }); return o; };
  const part = (list, n, k, mixed) => { if (mixed) list = MS.shuffle(list); return Array.from({ length: Math.min(k, list.length) }, (_, i) => list[(n * k + i) % list.length]); };

  /* spec: {type, ids(과목의 모든 단원), g(학년), n(회차, 없으면 랜덤), code} */
  const make = (spec, seen) => {
    const P = MS.examPlan(spec.type, spec.g), us = MS.shuffle(MS.examUnits(spec.type, spec.ids)), fixed = spec.n !== undefined && spec.n !== null, n = fixed ? spec.n : 0;
    let at = MS.int(0, us.length - 1);
    const row = (plan, base, ok) => plan.flatMap((k, i) => Array.from({ length: k }, () => gen(us, at++, base + i, ok, seen) || gen(us, at++, base, ok, seen) || gen(us, at++, 1, ok, seen) || gen(us, at++, 0, ok, seen) || gen(us, at++, 2, ok, seen))).filter(Boolean);
    const mc = row(P.mc, 0, () => true).map(q => Object.assign(q, { cat: 'K' })), sa = row(P.sa, 1, open).map(q => Object.assign(q, { cat: q.level > 1 ? 'A' : 'K' }));
    const half = MS.examUnits(spec.type, spec.ids), order = spec.type === 'final' ? half.slice().reverse() : half, from = c => spread(order.map(id => MS.examTasks(id).filter(q => q.cat === c))).concat(spread(order.map(id => fromPages(id)[c])));
    const A = part(from('A'), n, P.A, !fixed), T = part(from('T'), n, P.T, !fixed), C = part(spread(order.map(id => fromPages(id).C)), n, P.C, !fixed);
    const easyFirst = a => a.slice().sort((x, y) => x.pts.length - y.pts.length);
    return { minutes: P.minutes, mc, sa, A: easyFirst(A), C, T: easyFirst(T) };
  };
  const cache = {}, hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483000, 17) + 1;
  MS.PAPERS = { unit: 2, mid: 4, final: 4 };
  MS.examPaper = spec => {
    if (spec.n === undefined || spec.n === null) return JSON.parse(JSON.stringify(make(spec, new Set())));
    const key = spec.type + '|' + spec.code;
    if (!cache[key]) {
      const seen = new Set();
      MS.setSeed(hash(key));
      try { cache[key] = Array.from({ length: MS.PAPERS[spec.type] }, (_, n) => make(Object.assign({}, spec, { n }), seen)); } finally { MS.setSeed(null); }
    }
    return JSON.parse(JSON.stringify(cache[key][spec.n]));
  };

  /* 온타리오 성취도 영역과 배점: 객관식·단답형 1점, 나머지는 채점 기준 한 줄에 1점 */
  MS.CATS = { K: L('지식과 이해', 'Knowledge / Understanding'), A: L('적용', 'Application'), T: L('사고', 'Thinking'), C: L('의사소통', 'Communication') };
  MS.paperMarks = p => { const o = { K: 0, A: 0, T: 0, C: 0 }; p.mc.concat(p.sa).forEach(q => { o[q.cat]++; }); p.A.concat(p.C, p.T).forEach(q => { o[q.cat] += q.pts.length; }); return o; };

  /* 단답형 답 비교: 모양만 다른 같은 답을 맞게 봄 */
  const flat = s => String(s).toLowerCase().replace(/[−–]/g, '-').replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '$1/$2').replace(/√\((\w+)\)/g, '√$1').replace(/sqrt\(?(\w+)\)?/g, '√$1').replace(/×|\*/g, '').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\bpi\b/g, 'π').replace(/[\s°$]/g, '').replace(/^[a-z]=/, '');
  MS.sameAnswer = (typed, right) => { const t = flat(typed || ''); return !!t && [right.ko, right.en].some(r => { const f = flat(r); return t === f || t === f.replace(/([\d)π])(cm|km|m|g|kg|l|ml)?[²³]?(\^\d)?$/, '$1'); }); };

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
  MS.examSheet = ids => [...new Set(ids.flatMap(id => FORM[id] || []))].map(two);
})(typeof window !== 'undefined' ? window : globalThis);
