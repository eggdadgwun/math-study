(function () {
  'use strict';
  const MS = window.MS, A = MS.art, app = document.getElementById('app');
  const KEY = 'mathstudy.v1';
  const LEVELS = [['초급', 'Beginner'], ['중급', 'Intermediate'], ['상급', 'Advanced']];

  /* ---------- 저장 / storage ---------- */
  const fresh = () => ({ stats: {}, wrong: [], tests: [], days: {}, unit: {}, solved: {} });
  let db = { lang: 'ko', cur: 0, users: [{ name: '학생 1', data: fresh() }, { name: '학생 2', data: fresh() }] };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.users) db = s; } catch (e) { /* 저장소를 못 쓰면 메모리만 사용 */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* ignore */ } };
  const me = () => { const d = db.users[db.cur].data; d.unit = d.unit || {}; d.solved = d.solved || {}; d.exams = d.exams || {}; return d; };
  const ava = i => db.users[i].avatar === undefined ? i : db.users[i].avatar;
  const mark = (id, key, v) => { const u = me().unit[id] || (me().unit[id] = {}); u[key] = v; save(); };
  const T = (ko, en) => (db.lang === 'ko' ? ko : en);
  const P = v => (v && typeof v === 'object') ? (v[db.lang] || v.ko || v.en || '') : String(v);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  /* ---------- 수식 표시 / math formatting (입력은 항상 escape) ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* 적분 기호: ∫[a, b] 는 교과서처럼 길게 그리고 위끝·아래끝을 붙임. [F]⟨a, b⟩ 는 대입 괄호 */
  const INT = '<svg class="isign" viewBox="0 0 24 60" aria-hidden="true"><path d="M21.5 8.5C21.5 3.5 15.5 1.5 13.2 9C11.6 14.5 12.6 24 11.8 34C11.2 43 10.8 47 9.6 51.5C7.6 58.5 2 56.5 2.5 51.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M12.6 14C13.4 24 11.6 36 10.9 46" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="20.6" cy="9" r="2.6" fill="currentColor"/><circle cx="3.4" cy="51" r="2.6" fill="currentColor"/></svg>';
  const limits = (lo, hi) => { const m = t => t.trim().replace(/^-/, '−'); return '<span class="lims"><span>' + m(hi) + '</span><span>' + m(lo) + '</span></span>'; };
  const integrals = s => s
    .replace(/∫\[([^,\]]*),([^\]]*)\]\s*/g, (_, lo, hi) => '<span class="intg" role="img" aria-label="' + T(lo.trim() + '부터 ' + hi.trim() + '까지 적분', 'integral from ' + lo.trim() + ' to ' + hi.trim()) + '">' + INT + limits(lo, hi) + '</span>')
    .replace(/∫\s*/g, '<span class="intg" role="img" aria-label="' + T('적분', 'integral') + '">' + INT + '</span>')
    .replace(/\[([^\[\]]*)\]⟨([^,⟩]*),([^⟩]*)⟩/g, (_, f, lo, hi) => '<span class="evl"><span class="evb">' + f + '</span>' + limits(lo, hi) + '</span>');
  /* lim (x→3) 은 조건을 lim 아래에, Σ (k=1 → n) 은 끝 값을 위에 첫 값을 아래에 */
  const under = s => s
    .replace(/\blim\s*\(([^()→]*?)\s*→\s*([^()]*)\)/g, (_, x, to) => '<span class="lim"><span>lim</span><span>' + x + '→' + to.trim().replace(/^-/, '−').replace(/(.)([+−-])$/, (m, a, b) => a + '<sup>' + (b === '+' ? '+' : '−') + '</sup>') + '</span></span>')
    .replace(/([Σ∑])\s*\(([^()=→]*=[^()→]*?)\s*→\s*([^()]*)\)/g, (_, g, lo, hi) => '<span class="sig"><span>' + hi.trim() + '</span><span>' + g + '</span><span>' + lo.replace(/\s*=\s*/, '=') + '</span></span>');
  /* 두 언어가 함께 쓰는 글(문자열이거나 영어판이 있는 글)만 영어로 정리 */
  const plain = v => { const s = P(v); return db.lang === 'en' && (typeof v === 'string' || (v && v.en)) ? MS.enText(s) : s; };
  const pic = svg => (db.lang === 'en' ? MS.enArt(svg) : svg);
  const fmt = v => {
    let s = esc(plain(v));
    s = s.replace(/([√∛])\(((?:[^()]|\([^()]*\))*)\)/g, '$1<span class="ov">$2</span>');
    s = s.replace(/\^\(([^()]*)\)/g, '<sup>$1</sup>').replace(/\^(-?\d+|[a-z])/g, '<sup>$1</sup>').replace(/log_(\d+|[a-z])/g, 'log<sub>$1</sub>');
    s = s.replace(/\bs_([xy])/g, 's<sub>$1</sub>').replace(/_\(([^()]*)\)/g, '<sub>$1</sub>').replace(/\b([acRS])_([nk\d])/g, '$1<sub>$2</sub>');
    s = s.replace(/⟦([^⟧]*)⟧/g, (_, m) => '<span class="mat">' + m.split(';').map(r => '<span>' + r.split(',').map(x => '<i>' + x + '</i>').join('') + '</span>').join('') + '</span>');
    /* 안쪽 분수부터 바깥쪽으로 */
    for (let was = ''; was !== s;) { was = s; s = s.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>'); }
    return under(integrals(s.replace(/(^|[\s(=,|>±])-(?=[\d\w√(<])/g, '$1−').replace(/ - /g, ' − ').replace(/\n/g, '<br>')));
  };
  /* 학생이 쓴 답을 교과서 모양으로. 바뀌는 것이 없으면 빈 글 */
  const pretty = text => { const t = MS.answerText(text), h = fmt({ ko: t }); return /<s/.test(h) || t !== String(text || '') ? h : ''; };
  const mathPad = MS.mathPad({ lang: () => db.lang, folded: () => !!db.padShut, fold: v => { db.padShut = v; save(); } });

  /* ---------- 문제 / questions ---------- */
  const unit = id => MS.units.find(u => u.id === id);
  const GRADES = [1, 2, 3, 4, 5, 6];
  const gname = g => (g > 7 ? 'AP·IB' : g <= 3 ? T('중' + g, 'Grade ' + (g + 6)) : T('고' + (g - 3), 'Grade ' + (g + 6)));
  /* 단원 순서: 한국 교과 순서 또는 온타리오(OCDSB) 과목 순서. 학생마다 따로 기억 */
  const isOn = () => db.users[db.cur].order === 'on';
  const tabName = g => (!isOn() ? gname(g) : g === 7 ? T('한국 과정만', 'Korea only') : g === 8 ? 'AP' : g === 9 ? 'IB' : 'Grade ' + (g + 6));
  MS.units.forEach(u => { if (!u.course) u.course = MS.L(u.term + '학기', 'Semester ' + u.term); });
  const courses = g => MS.units.filter(u => u.grade === g).reduce((a, u) => (a.some(c => c.ko === u.course.ko) ? a : a.concat(u.course)), []);
  const bank = (id, lv) => (window.AI_QUESTIONS || []).filter(q => q.unit === id && q.level === lv && Array.isArray(q.choices) && q.choices.length === 4);
  /* 오답 상세 해설: 쉬운 비유 → 쓰는 규칙 → 이 문제 풀이 → 그림 따라 풀기 */
  const detail = (it, picked) => {
    const u = unit(it.unit), i = Math.min(it.level, u.concept.length - 1), c = u.concept[i], comic = MS.comic[it.unit] || [];
    return '<details class="detail"><summary>🔎 ' + T('자세한 설명 보기', 'Explain it in detail') + '</summary>' +
      (picked === null || picked === undefined ? '' : '<p class="vs"><span class="x">❌ ' + T('내가 고른 답', 'You picked') + ': ' + fmt(it.choices[picked]) + '</span><span class="o">⭕ ' + T('정답', 'Answer') + ': ' + fmt(it.choices[it.answer]) + '</span></p>') +
      '<ol class="steps"><li><b>💡 ' + T('먼저 그림으로 이해하기', 'Picture the idea') + ' · ' + fmt(c.h) + '</b>' + MS.conceptFig(it.unit, i, db.lang) + '<p>' + fmt(MS.L(...MS.easy[it.unit][i])) + '</p></li>' +
      '<li><b>📌 ' + T('꼭 쓰는 규칙', 'The rule to use') + '</b><p>' + fmt(c.p) + '</p>' + (c.ex ? '<div class="ex">' + fmt(c.ex) + '</div>' : '') + '</li>' +
      '<li><b>✏️ ' + T('이 문제에 적용하면', 'Apply it here') + '</b><p>' + fmt(it.explain) + '</p><p>' + T('따라서 정답은', 'So the answer is') + ' <mark>' + fmt(it.choices[it.answer]) + '</mark></p></li>' +
      (comic.length ? '<li><b>🎬 ' + T('비슷한 예를 한 칸씩', 'A similar example, step by step') + '</b><div class="comic">' + comic.map((p, n) => '<figure><b>' + (n + 1) + '</b><span>' + p[0] + '</span><div>' + fmt(p[1]) + '</div><figcaption>' + esc(T(p[2], p[3])) + '</figcaption></figure>').join('') + '</div></li>' : '') +
      '</ol></details>';
  };
  /* 부모가 Gemini 도구로 만든 문제 중, 내 오답과 비슷한 것 */
  const forMe = () => { const mine = new Set(me().wrong.map(w => w.q.ko)); return (window.AI_QUESTIONS || []).concat(me().ai || []).filter(q => mine.has(q.from)); };
  const goodAi = q => q && typeof q.from === 'string' && unit(q.unit) && [0, 1, 2].includes(q.level) && q.q && typeof q.q.ko === 'string' && q.explain && Array.isArray(q.choices) && q.choices.length === 4 && q.choices.every(c => c && typeof c.ko === 'string') && [0, 1, 2, 3].includes(q.answer);
  const exportWrong = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(me().wrong.slice(0, 20).map(w => ({ unit: w.unit, level: w.level, q: w.q, answer: w.choices[w.answer] })), null, 1)], { type: 'application/json' }));
    a.download = 'wrong.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  /* 지금 고른 순서에서 한 학년의 과목과 단원 / courses and units of the open tab */
  const groups = g => (isOn()
    ? MS.ontario.filter(c => c.g === g).map(c => ({ code: c.code, name: c.name, miss: c.miss, units: c.units.map(([id, ko, en]) => ({ u: unit(id), note: MS.L(ko, en) })) }))
    : courses(g).map(c => ({ course: c, name: c, units: MS.units.filter(u => u.grade === g && u.course.ko === c.ko).map(u => ({ u })) })));
  const tabUnits = g => [...new Set(groups(g).flatMap(c => c.units.map(x => x.u)))];
  const caBadge = (id, full) => { const c = MS.canada[id]; return '<span class="ca">🍁 ' + esc(c[0] || T('ON 과정에 없음', 'Not in ON courses')) + (full ? '<i>' + fmt(MS.L(c[1], c[2])) + ' · ' + T('온타리오 기준 참고용', 'Ontario, approximate') + '</i>' : '') + '</span>'; };
  const fromBank = q => {
    const order = MS.shuffle([0, 1, 2, 3]);
    return { q: q.q, explain: q.explain, choices: order.map(i => q.choices[i]), answer: order.indexOf(q.answer), ai: true };
  };
  function makeSet(id, lv, n) {
    const out = [], seen = new Set();
    MS.shuffle(bank(id, lv)).slice(0, Math.floor(n / 2)).forEach(q => { out.push(fromBank(q)); seen.add(q.q.ko); });
    for (let guard = 0; out.length < n && guard < 500; guard++) {
      const q = unit(id).levels[lv]();
      if (!seen.has(q.q.ko) || guard > 100) { seen.add(q.q.ko); out.push(q); }
    }
    return MS.shuffle(out).map(q => Object.assign(q, { unit: id, level: lv }));
  }

  function record(item, ok) {
    const d = me(), k = item.unit + ':' + item.level;
    const s = d.stats[k] || (d.stats[k] = { total: 0, right: 0, recent: [] });
    s.total++; s.right += ok ? 1 : 0; s.recent = s.recent.concat(ok ? 1 : 0).slice(-10);
    d.days[today()] = (d.days[today()] || 0) + 1;
    const i = d.wrong.findIndex(w => w.q.ko === (item.src || item.q.ko));
    if (ok && item.b !== undefined) { const a = d.solved[k] || (d.solved[k] = []); if (!a.includes(item.b)) a.push(item.b); }
    if (ok && i >= 0) d.wrong.splice(i, 1);
    if (!ok && i < 0 && !item.src) d.wrong.unshift(item);
    d.wrong = d.wrong.slice(0, 100);
    save();
  }
  const mastered = k => { const s = me().stats[k]; return s && s.recent.length >= 10 && s.recent.filter(Boolean).length >= 8; };

  /* ---------- 화면 / views ---------- */
  let session = null, timer = null;
  const stop = () => { clearInterval(timer); timer = null; };
  const go = h => { if (location.hash === h) route(); else location.hash = h; };

  function header() {
    document.documentElement.lang = db.lang;
    document.getElementById('brand').innerHTML = '<img class="logo" src="img/logo.svg" alt=""><span>OntaLab</span> <b class="subj">' + T('수학', 'Math') + '</b>';
    document.getElementById('nav').innerHTML = [['#/', 'home', T('홈', 'Home')], ['#/mock', 'test', T('시험', 'Tests')], ['#/ref', 'cards', T('자료실', 'Formulas')], ['#/wrong', 'again', T('오답노트', 'Review')], ['#/progress', 'cup', T('내 기록', 'My page')]]
      .map(([h, i, n]) => '<a href="' + h + '"' + ((location.hash || '#/').split('/').slice(0, 2).join('/') === h ? ' class="on"' : '') + '><i>' + MS.logArt.nav(i) + '</i>' + n + '</a>').join('');
    document.getElementById('me').innerHTML = A.avatar(ava(db.cur));
    const sel = document.getElementById('user');
    sel.innerHTML = db.users.map((u, i) => '<option value="' + i + '"' + (i === db.cur ? ' selected' : '') + '>' + esc(u.name) + '</option>').join('');
    document.getElementById('lang').textContent = shownLang() === 'ko' ? 'EN' : '한';
  }

  /* 점수·연속학습·배지 / XP, streak, badges */
  const totals = () => Object.values(me().stats).reduce((a, s) => ({ n: a.n + s.total, r: a.r + s.right }), { n: 0, r: 0 });
  const xp = () => { const t = totals(); return t.r * 10 + (t.n - t.r) * 2; };
  const streak = () => {
    let n = 0; const d = new Date(), key = () => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    if (!me().days[key()]) d.setDate(d.getDate() - 1);
    while (me().days[key()]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  const badges = () => {
    const t = totals(), stars = Object.keys(me().stats).filter(mastered).length;
/* 그림 이름, 이름, 지금까지, 목표 */
    return [['sprout', T('첫 문제', 'First question'), t.n, 1], ['pencil', T('정답 10개', '10 correct'), t.r, 10], ['rocket', T('정답 50개', '50 correct'), t.r, 50], ['gem', T('정답 200개', '200 correct'), t.r, 200], ['flame', T('7일 연속', '7-day streak'), streak(), 7], ['paper', T('첫 실전 시험', 'First exam'), me().tests.length, 1], ['star', T('첫 별', 'First star'), stars, 1], ['crown', T('별 10개', '10 stars'), stars, 10]];
  };
  const stars = id => [0, 1, 2].map(l => '<b class="' + (mastered(id + ':' + l) ? 'on' : '') + '">★</b>').join('');
  const done = id => { const u = me().unit[id] || {}; return [u.c, [0, 1, 2].every(l => me().stats[id + ':' + l]), u.e, u.best >= 60].filter(Boolean).length; };

  let gradeTab = 2;
  function home() {
    const d = me(), count = d.days[today()] || 0, x = xp(), lv = Math.floor(x / 200) + 1, pct = Math.min(100, count * 5);
    app.innerHTML = '<section class="hero">' + A.raccoon(count >= 20 ? 'cheer' : 'happy') + '<div><div class="bubble">' + (count >= 20 ? T('오늘 목표 달성! 정말 멋져요 🎉', 'Goal reached today! 🎉') : count ? T('좋아요! ' + (20 - count) + '문제만 더 풀면 오늘 목표예요.', (20 - count) + ' more to reach today’s goal!') : T('안녕! 오늘은 어떤 모험을 해 볼까?', 'Hi! Which adventure today?')) + '</div>' +
      '<div class="chips"><span>⭐ Lv.' + lv + '</span><span>✨ ' + x + ' XP</span><span>🔥 ' + streak() + T('일', ' days') + '</span></div></div>' +
      '<div class="ring" style="--p:' + pct + '"><span>' + count + '<small>/20</small></span></div></section>' +
      gradeTabs() +
      groups(gradeTab).map(c => '<h3 class="ribbon">' + esc(P(c.name)) + '</h3>' + (c.miss ? '<p class="muted small">🚧 ' + T('아직 이 앱에 문제가 없는 내용: ', 'No questions in this app yet: ') + esc(P(c.miss)) + '</p>' : '') + '<div class="units">' + c.units.map(({ u, note }, i) =>
        '<a class="unit" href="#/unit/' + u.id + '"><em>' + String((note ? i : tabUnits(gradeTab).indexOf(u)) + 1).padStart(2, '0') + '</em>' + A.icon(u.id) + '<strong>' + esc(P(u.title)) + '</strong>' + (note ? '<span class="ca">' + fmt(note) + '</span>' : caBadge(u.id)) + '<span class="stars">' + stars(u.id) + '</span><span class="bar"><i style="width:' + done(u.id) * 25 + '%"></i></span></a>').join('') + '</div>').join('');
    onGrade(home);
  }
  const gradeTabs = () => '<div class="order" role="group" aria-label="' + T('단원 순서', 'Unit order') + '"><button data-order="kr" aria-pressed="' + !isOn() + '" class="' + (isOn() ? '' : 'on') + '">🇰🇷 ' + T('한국 순서', 'Korean order') + '</button><button data-order="on" aria-pressed="' + isOn() + '" class="' + (isOn() ? 'on' : '') + '">🍁 ' + T('OCDSB 순서', 'OCDSB order') + '</button></div>' +
    '<div class="tabs grades">' + GRADES.concat(isOn() ? [8, 9, 7] : []).map(g => '<button data-grade="' + g + '" class="' + (g === gradeTab ? 'on' : '') + '">' + tabName(g) + '</button>').join('') + '</div>' +
    (isOn() ? '<p class="muted small">' + (gradeTab === 8 ? T('AP 과목별로 이 앱에서 연습할 수 있는 단원이에요 (2026-27 과정 기준). 카드의 빨간 글씨가 AP의 어느 단원인지 알려 줘요. 학교마다 여는 과목이 다르니 학교에 확인하세요. 참고용이며 공식 대응표는 아니에요.', 'Units you can practise for each AP course (2026-27 frameworks). The red text shows which AP unit it matches. Schools offer different courses, so check with yours. A guide, not an official mapping.') : gradeTab === 9 ? T('IB 과목별로 이 앱에서 연습할 수 있는 단원이에요 (2028년 시험까지의 과정 기준, 2029년 시험부터는 새 과정). 학교마다 여는 과목이 다르니 학교에 확인하세요. 참고용이며 공식 대응표는 아니에요.', 'Units you can practise for each IB course (syllabus examined up to 2028; a new one is first examined in 2029). Schools offer different courses, so check with yours. A guide, not an official mapping.') : T('OCDSB 학교가 따르는 온타리오 교육과정의 과목 순서예요. 한 단원이 여러 학년에 나올 수 있고, 카드의 빨간 글씨가 그 학년에서 배우는 부분이에요. 참고용이며 공식 대응표는 아니에요.', 'Follows the Ontario curriculum used by OCDSB schools. A unit can appear in several grades; the red text says which part belongs there. A guide, not an official mapping.')) + '</p>' : '');
  const onGrade = f => {
    app.querySelectorAll('[data-order]').forEach(b => b.onclick = () => { db.users[db.cur].order = b.dataset.order; if (!isOn() && gradeTab > 6) gradeTab = 6; db.users[db.cur].grade = gradeTab; save(); f(); });
    app.querySelectorAll('[data-grade]').forEach(b => b.onclick = () => { gradeTab = +b.dataset.grade; me(); db.users[db.cur].grade = gradeTab; save(); f(); });
  };

  /* 개념 노트: 핵심 정리, 예제 풀이, 실수·OX / full concept notes */
  /* 핵심 정리와 유도·기원: 먼저 카드 목록, 카드를 누르면 한 장의 페이지. 페이지 글은 page-*.js, 아직 없는 단원은 more-*.js 의 글을 씀 */
  let card = null;
  const bars = s => s.replace(/∣/g, '|');
  const listOf = (cards, open) => '<div class="kcards">' + cards.map(([h, fig, sub], i) => '<button class="kcard" data-card="' + i + '"><span class="kh"><span class="num">' + (i + 1) + '</span>' + fmt(h) + '</span>' + fig + (sub ? '<span class="ksum">' + sub + '</span>' : '') + '<span class="kgo">' + open + ' →</span></button>').join('') + '</div>';
  const stepList = L => '<ol class="steps-why">' + L.map(s => '<li>' + (s.t ? '<small>' + fmt(s.t) + '</small>' : '') + '<div>' + fmt(s.f || s) + '</div></li>').join('') + '</ol>';
  const figure = (f, cap) => '<figure class="pfig">' + MS.moreFig(f, db.lang) + (cap ? '<figcaption>' + fmt(cap) + '</figcaption>' : '') + '</figure>';
  const sample = (e, k, n, step) => { const lv = step || (n < 3 || k === 0 ? 0 : k === n - 1 ? 2 : 1); return '<div class="mini"><p class="ask"><span class="num">' + T('예제 ', 'Ex. ') + (k + 1) + '</span><span class="lv l' + lv + '">' + T(...[['기본', 'Basic'], ['응용', 'Apply'], ['도전', 'Challenge']][lv]) + '</span></p><p class="ask">' + fmt(e.q) + '</p>' + (e.fig ? MS.moreFig(e.fig, db.lang) : '') + '<details class="sol"><summary>👀 ' + T('한 줄씩 풀이 보기', 'Show the solution line by line') + '</summary>' + stepList(e.steps) + (e.chk ? '<p class="chk">🔎 ' + fmt(e.chk) + '</p>' : '') + '</details></div>'; };
  const block = b => (b.k === 'h' ? '<h5 class="ph">' + fmt(b.t) + '</h5>' : b.k === 'p' ? '<p>' + fmt(b.t) + '</p>' : b.k === 'f' ? '<div class="pf">' + fmt(b.t) + '</div>' : b.k === 'ol' ? '<ol class="how">' + b.li.map(x => '<li>' + fmt(x) + '</li>').join('') + '</ol>' : b.k === 'g' ? figure(b.fig, b.cap) :
    '<div class="ptab"><table>' + b.rows.map((r, i) => '<tr>' + r.map(c => (i ? '<td>' : '<th>') + fmt(c) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table></div>');
  const voiceOf = talk => '<div class="talk"><button class="primary wide" id="talk">🎧 ' + T('선생님 설명 듣기', 'Listen to the lesson') + ' <small>' + T('약 ' + MS.talk.mins(talk, 'ko') + '분', 'about ' + MS.talk.mins(talk, 'en') + ' min') + '</small></button><div class="tbox" hidden></div></div>';
  /* 응용: 개념을 새로운 상황에 써 보기. 상황 → 계획 → 풀이 → 바꿔 풀기. 글은 apply-*.js */
  const applyOf = id => { if (!MS.apply) MS.applyLoad(); return MS.apply[id] || []; };
  /* 심화: 여러 개념을 이어 푸는 어려운 문제. 글은 deep-*.js, 화면은 응용과 같음 */
  const deepOf = id => { if (!MS.deep) MS.deepLoad(); return MS.deep[id] || []; };
  /* 자료실의 표 (js/ref.js). 펼칠 때 그림 */
  const refKit = () => ({ T, P, fmt, lang: db.lang });
  const refView = (id, tops, tip) => { const a = MS.ref.of(id, tops); return a.length ? '<h5 class="ph">🗂️ ' + T('자료실: 공식과 표', 'Formulas and tables') + '</h5><p class="muted">' + tip + '</p>' + a.map(s => '<details class="sheet" data-ref="' + s.id + '"><summary>' + s.emo + ' ' + fmt(s.name) + '</summary><div class="sbody"></div></details>').join('') : ''; };
  const refOn = () => app.querySelectorAll('[data-ref]').forEach(d => d.addEventListener('toggle', () => { const b = d.querySelector('.sbody'); if (!d.open || b.innerHTML) return; b.innerHTML = MS.ref.html(MS.ref.sheet(d.dataset.ref), refKit()); MS.ref.on(b, refKit()); }));
  const noteApply = (n, id, deep) => {
    const L = deep ? deepOf(id) : applyOf(id);
    if (card === null) return '<section class="card concept"><h4>' + (deep ? '🏔️ ' + T('심화', 'Go deeper') : '🚀 ' + T('응용', 'Apply it')) + '</h4><p class="muted">' + (deep ? T('여러 개념을 이어서 푸는 어려운 문제예요. 바로 안 풀려도 괜찮아요. 천천히 생각해 봐요.', 'Hard problems that link several ideas. It is fine to be stuck for a while. Take your time.') : T('배운 개념을 생활 속 문제에 써 봐요. 카드를 누르면 펼쳐져요.', 'Use what you learned on real situations. Tap a card to open it.')) + '</p>' + bars(listOf(L.map(p => [p.name, MS.moreFig(p.fig, db.lang), fmt(p.sum)]), T('도전하기', 'Take it on'))) + '</section>';
    const p = L[card], e = p.ex[0];
    return bars('<section class="card concept page"><h4><span class="num">' + (card + 1) + '</span>' + fmt(p.name) + '</h4>' + voiceOf(p.talk) +
      '<div class="hook"><b>' + (deep ? '💭 ' + T('생각할 거리', 'Something to think about') : '🌍 ' + T('이런 상황이에요', 'The situation')) + '</b>' + p.hook.map(x => '<p>' + fmt(x) + '</p>').join('') + '</div>' + figure(p.fig, p.cap) +
      '<h5 class="ph">🎯 ' + T('문제', 'The problem') + '</h5><div class="pf goal">' + fmt(e.q) + '</div>' +
      '<div class="uses"><b>🧰 ' + T('쓰는 개념', 'Ideas you need') + '</b>' + p.use.map(k => '<button data-jump="' + k + '">📚 ' + fmt(n.topics[k].h) + '</button>').join('') + '</div>' + refView(id, p.use, T('공식이나 값을 찾아야 하면 여기서 펼쳐 봐요.', 'Open these when you need a formula or a value.')) +
      '<h5 class="ph">🧭 ' + T('계획 세우기', 'Make a plan') + '</h5><ol class="how">' + p.plan.map(x => '<li>' + fmt(x) + '</li>').join('') + '</ol>' +
      '<h5 class="ph">✏️ ' + T('계획대로 풀기', 'Carry it out') + '</h5><p class="muted">' + T('먼저 연습장에 풀어 보고 풀이를 열어요.', 'Try it on paper before opening the solution.') + '</p><details class="sol"><summary>👀 ' + T('한 줄씩 풀이 보기', 'Show the solution line by line') + '</summary>' + stepList(e.steps) + '<p class="chk">🔎 ' + fmt(e.chk) + '</p></details>' +
      '<h5 class="ph">🔁 ' + (deep ? T('한 걸음 더', 'One step further') : T('상황을 바꿔 풀기', 'Change the situation')) + '</h5>' + p.ex.slice(1).map((x, k, a) => sample(x, k, a.length, k === a.length - 1 ? 2 : 1)).join('') +
      '<h5 class="ph">⚠️ ' + T('이런 실수 조심!', 'Watch out!') + '</h5>' + p.bad.map(([x, o]) => '<div class="badok"><p>❌ ' + fmt(x) + '</p><p>⭕ ' + fmt(o) + '</p></div>').join('') + '<div class="sum">📌 ' + fmt(p.sum) + '</div></section>');
  };
  const noteCore = (n, id) => {
    if (!MS.more) MS.moreLoad(); if (!MS.pages) MS.pageLoad();
    const P1 = MS.pages[id];
    if (card === null) return '<section class="card concept"><h4>📚 ' + T('핵심 정리', 'Key ideas') + '</h4><p class="muted">' + T('카드를 누르면 한 페이지로 자세히 펼쳐져요.', 'Tap a card to open its full page.') + '</p>' + bars(listOf(n.topics.map((t, i) => [t.h, MS.keyFig(id, i, db.lang), P1 && P1[i].sum ? fmt(P1[i].sum) : '']), T('자세히 읽기', 'Read the page'))) + '</section>';
    const i = card, t = n.topics[i], p = P1 && P1[i], m = MS.more[id][i], ex = p ? p.ex : m.ex;
    const head = '<section class="card concept page"><h4><span class="num">' + (i + 1) + '</span>' + fmt(t.h) + '</h4>';
    if (!MS.talks) MS.talkLoad();
    const talk = (MS.talks[id] || [])[i], voice = talk ? voiceOf(talk) : '';
    const words = t.body.map(b => (b.f ? '<div class="pf">' : '<p>') + fmt(b.t) + (b.f ? '</div>' : '</p>')).join('');
    const main = p ? '<div class="hook"><b>🤔 ' + T('생각 열기', 'Think first') + '</b>' + p.hook.map(x => '<p>' + fmt(x) + '</p>').join('') + '</div><h5 class="ph">' + T('한눈에 보기', 'At a glance') + '</h5>' + MS.keyFig(id, i, db.lang) + words + p.body.map(block).join('') :
      MS.keyFig(id, i, db.lang) + words + '<ul class="pts">' + m.pts.map(x => '<li>' + fmt(x) + '</li>').join('') + '</ul>';
    return bars(head + voice + main + refView(id, [i], T('눌러서 펼치면 표 전체가 나와요.', 'Tap to open the full table.')) + '<h5 class="ph">✏️ ' + T('예제로 익히기', 'Worked examples') + '</h5><p class="muted">' + T('먼저 연습장에 풀어 보고 풀이를 열어요.', 'Try each one on paper before opening the solution.') + '</p>' + ex.map((e, k) => sample(e, k, ex.length)).join('') +
      (p ? '<h5 class="ph">⚠️ ' + T('이런 실수 조심!', 'Watch out!') + '</h5>' + p.bad.map(([x, o]) => '<div class="badok"><p>❌ ' + fmt(x) + '</p><p>⭕ ' + fmt(o) + '</p></div>').join('') + '<h5 class="ph">🙋 ' + T('스스로 확인', 'Check yourself') + '</h5>' + p.quiz.map(([q, a]) => '<details class="self"><summary>' + fmt(q) + '</summary><p>👉 ' + fmt(a) + '</p></details>').join('') + '<div class="sum">📌 ' + fmt(p.sum) + '</div>' : '') + '</section>');
  };
  const words = s => '<details><summary>' + T('말로 읽기', 'Read it in words') + '</summary>' + s + '</details>';
  /* 예제: 빈칸 그림 → 풀이를 열면 채워진 그림. 실수: ❌/⭕ 두 칸 그림. OX: 답을 고르면 까닭 그림 */
  const noteEx = (n, id) => '<section class="card concept"><h4>✏️ ' + T('예제 풀이', 'Worked examples') + '</h4><p class="muted">' + T('그림의 ? 를 먼저 채워 보고, 풀이를 눌러 비교해요.', 'Fill in each ? first, then open the solution and compare.') + '</p>' + n.examples.map((e, i) => '<div class="topic"><h5><span class="num">' + T('예제 ', 'Ex. ') + (i + 1) + '</span></h5><p class="ask">' + fmt(e.q) + '</p><div class="blank">' + MS.exFig(id, i, db.lang, false) + '</div><details class="sol"><summary>👀 ' + T('풀이 보기', 'Show solution') + '</summary>' + MS.exFig(id, i, db.lang, true) + words('<ol>' + e.steps.map(s => '<li>' + fmt(s) + '</li>').join('') + '</ol>') + '</details></div>').join('') + '</section>';
  const noteCheck = (n, id) => '<section class="card concept"><h4>⚠️ ' + T('자주 하는 실수', 'Common mistakes') + '</h4><div class="topics">' + n.traps.map((t, i) => '<div class="topic">' + MS.trapFig(id, i, db.lang) + words('<p>' + fmt(t) + '</p>') + '</div>').join('') + '</div></section><section class="card concept"><h4>⭕❌ ' + T('맞을까, 틀릴까?', 'True or false?') + '</h4>' + MS.shuffle(n.ox.map((q, i) => [q, i])).map(([q, i]) => '<div class="ox" data-ok="' + (q.ok ? 1 : 0) + '"><p>' + fmt(q.t) + '</p><button data-ox="1" aria-label="' + T('맞아요', 'True') + '">⭕</button><button data-ox="0" aria-label="' + T('틀려요', 'False') + '">❌</button><div class="why" hidden><p>' + (q.ok ? '⭕ ' + T('맞는 말이에요.', 'True.') : '❌ ' + T('틀린 말이에요.', 'False.') + ' ' + fmt(q.why)) + '</p>' + MS.oxFig(id, i, db.lang) + '</div></div>').join('') + '</section>';

  /* 한눈에 요약: 단원을 가운데 두고 주제가 양쪽으로 뻗는 마인드맵 (좁은 화면은 위에서 아래로). 내용은 mind.js */
  const noteMind = id => {
    const L = MS.mindOf(id), half = Math.ceil(L.length / 2);
    const branch = (m, i) => '<div class="mb c' + i + '"><button class="mt" data-jump="' + i + '"><span class="num">' + (i + 1) + '</span>' + fmt(m.h) + '</button><ul><li class="ms">' + fmt(m.sum) + '</li>' + m.f.map(f => '<li class="mf">' + fmt(f) + '</li>').join('') +
      '<li class="me"><b>✏️ ' + T('예제', 'Example') + '</b> ' + fmt(m.ex.q) + (m.ex.fig ? MS.moreFig(m.ex.fig, db.lang) : '') + '<ol>' + m.ex.steps.map(s => '<li>' + fmt(s.f) + '</li>').join('') + '</ol></li></ul></div>';
    return bars('<section class="card concept"><h4>🧠 ' + T('한눈에 요약', 'Summary map') + '</h4><p class="muted">' + T('단원의 개념과 예제를 마인드맵으로 모았어요. 색깔 제목을 누르면 자세한 설명이 열려요.', 'Every idea of the unit with one example. Tap a coloured title to open the full page.') + '</p>' +
      '<div class="mind"><svg class="mlines" aria-hidden="true"></svg><div class="mc">' + A.icon(id) + '<strong>' + esc(P(unit(id).title)) + '</strong></div><div class="ml">' + L.slice(0, half).map(branch).join('') + '</div><div class="mr">' + L.slice(half).map((m, i) => branch(m, i + half)).join('') + '</div></div></section>');
  };
  /* 가운데에서 가지 제목까지 잇는 선. 크기가 바뀔 때마다 다시 그림 */
  const mindOn = () => {
    const box = app.querySelector('.mind'); if (!box) return;
    new ResizeObserver(() => {
      const o = box.getBoundingClientRect(), c = box.querySelector('.mc').getBoundingClientRect(), wide = getComputedStyle(box).display === 'grid';
      box.querySelector('.mlines').innerHTML = [...box.querySelectorAll('.mb')].map(b => {
        const r = b.querySelector('.mt').getBoundingClientRect(), left = wide && r.right < c.left, y = r.top + r.height / 2 - o.top, x = (left ? r.right : r.left) - o.left;
        const sx = wide ? (left ? c.left : c.right) - o.left : 9, sy = (wide ? c.top + c.height / 2 : c.bottom) - o.top, mid = (sx + x) / 2;
        return '<path class="' + b.classList[1] + '" d="' + (wide ? 'M' + sx + ' ' + sy + 'C' + mid + ' ' + sy + ' ' + mid + ' ' + y + ' ' + x + ' ' + y : 'M' + sx + ' ' + sy + 'V' + (y - 10) + 'Q' + sx + ' ' + y + ' ' + x + ' ' + y) + '"/>';
      }).reverse().join('');
    }).observe(box);
  };

  /* 유도와 기원: 공식마다 그림, 한 단계씩 바꿔 가는 식과 까닭, 처음 알아낸 이야기 */
  const noteWhy = id => {
    const L = MS.why[id];
    if (card === null) return '<section class="card concept"><h4>🧩 ' + T('유도 과정과 기원', 'Where the formulas come from') + '</h4><p class="muted">' + T('카드를 누르면 옛날이야기와 함께 한 단계씩 따라갈 수 있어요.', 'Tap a card for its story and every step of the reasoning.') + '</p>' + bars(listOf(L.map((w, i) => [w.h, MS.whyFig(id, i, db.lang), w.tale ? '🏛️ ' + fmt(w.tale) : '']), T('이야기와 유도 보기', 'Story and steps'))) + '</section>';
    const w = L[card], from = MS.L(...['ko', 'en'].map(g => w.from[g].split('\n'))), tale = '<div class="from"><b>🏛️ ' + (w.tale ? fmt(w.tale) : T('어디서 왔을까?', 'Where did it come from?')) + '</b>' + from.ko.map((x, k) => '<p>' + fmt(MS.L(x, from.en[k])) + '</p>').join('') + '</div>';
    return bars('<section class="card concept page"><h4><span class="num">' + (card + 1) + '</span>' + fmt(w.h) + '</h4>' + (w.tale ? tale : '') + '<h5 class="ph">🧩 ' + T('한 단계씩 따라가기', 'Follow it step by step') + '</h5>' + MS.whyFig(id, card, db.lang) + '<div class="walk' + (w.tale ? ' told' : '') + '">' + stepList(w.steps) + '</div>' + (w.tale ? '' : tale) + '</section>');
  };

  /* 문제집 흐름: 개념 → 유형 → 서술형 → 단원 마무리 */
  const cardNav = n => '<div class="actions"><button data-card="">☰ ' + T('카드 목록', 'All cards') + '</button>' + (card ? '<button data-card="' + (card - 1) + '">← ' + T('앞 카드', 'Previous') + '</button>' : '') + (card < n - 1 ? '<button class="primary grow" data-card="' + (card + 1) + '">' + T('다음 카드', 'Next card') + ' →</button>' : '') + '</div>';
  /* 페이지 목차: 넓은 화면은 오른쪽에 늘 보이고, 좁은 화면은 📑 단추로 엶. 지금 보는 부분만 펼치고, 그 안의 소제목은 그려진 화면에서 읽음 */
  const tocOf = (id, parts, at, n) => {
    const u = unit(id), note = MS.notes[id];
    const subs = [u.concept.map((c, i) => [c.h, 'data-slide="' + i + '"', slide === i]), note.topics.map((t, i) => [t.h, 'data-card="' + i + '"', card === i]), MS.why[id].map((w, i) => [w.h, 'data-card="' + i + '"', card === i]), null, null, ...[applyOf(id), deepOf(id)].map(l => l.map((p, i) => [p.name, 'data-card="' + i + '"', card === i]))][at] || [];
    return '<aside class="toc"><button class="tocbtn" aria-expanded="false">📑 ' + T('목차', 'Index') + '</button><nav class="tocbox" aria-label="' + T('페이지 목차', 'Page index') + '"><b class="tt">📑 ' + T('목차', 'Index') + '</b>' +
      parts.map(([s, i, t], k) => '<button class="t1' + (k === at ? ' now' : '') + '" data-slide="' + s + '">' + i + ' ' + t + '</button>' + (k === at ? '<div class="tsub">' + subs.map(([h, d, on], j) => '<button class="t2' + (on ? ' now' : '') + '" ' + d + (on ? ' aria-current="page"' : '') + '><i>' + (j + 1) + '</i><span>' + bars(fmt(h)) + '</span></button>' + (on ? '<div class="tin"></div>' : '')).join('') + (subs.length ? '' : '<div class="tin"></div>') + '</div>' : '')).join('') +
      '<button class="t1 top" data-top>⬆️ ' + T('맨 위로', 'Back to top') + '</button></nav></aside>';
  };
  let spots = [];
  const spy = () => { let k = -1; spots.forEach(([el], i) => { if (el.getBoundingClientRect().top < 40) k = i; }); if (scrollY > 0 && scrollY + innerHeight > document.documentElement.scrollHeight - 3) k = spots.length - 1; spots.forEach(([, b], i) => b.classList.toggle('now', i === k)); };
  window.addEventListener('scroll', () => { if (spots.length) spy(); }, { passive: true });
  function tocOn() {
    const toc = app.querySelector('.toc'), box = toc && toc.querySelector('.tin'), btn = toc && toc.querySelector('.tocbtn'); spots = [];
    if (!toc) return;
    const open = v => { toc.classList.toggle('open', v); btn.setAttribute('aria-expanded', v); if (v) { const c = toc.querySelector('.t2.now,.t1.now'); if (c) c.scrollIntoView({ block: 'nearest' }); } };
    btn.onclick = () => open(!toc.classList.contains('open'));
    toc.onclick = e => { if (e.target === toc) open(false); };
    toc.onkeydown = e => { if (e.key === 'Escape') { open(false); btn.focus(); } };
    toc.querySelector('[data-top]').onclick = () => { open(false); window.scrollTo(0, 0); };
    if (box) app.querySelectorAll('.page h5.ph, .page .mini, .page .from>b, .concept:not(.page) .topic>h5, .concept:not(.page)>h4, .mind .mt').forEach(el => {
      if (slide < unit(lastUnit).concept.length) return;
      const ex = el.matches('.mini,.topic>h5'), b = document.createElement('button');
      b.className = 't3' + (ex ? ' ex' : ''); b.innerHTML = ex ? el.querySelector('.num').innerHTML : el.innerHTML;
      b.onclick = () => { open(false); el.scrollIntoView({ block: 'start' }); spy(); };
      box.appendChild(b); spots.push([el, b]);
    });
    spy();
  }

  let unitTab = 'concept', lastUnit = '', slide = 0, bankLv = null;
  function unitView(id) {
    const u = unit(id); if (!u) return home();
    if (lastUnit !== id) { unitTab = 'concept'; slide = 0; card = null; bankLv = null; lastUnit = id; }
    const info = me().unit[id] || {};
    const tabs = [['concept', '📖', T('개념', 'Concepts')], ['types', '🎯', T('유형', 'Types')], ['essay', '✍️', T('서술형', 'Written')], ['final', '🏁', T('마무리', 'Unit test')]];
    let body = '';
    if (unitTab === 'concept') {
      /* 순서: 그림 개념들 → 핵심 정리 → 유도·기원 → 예제 → 그림으로 따라 풀기 → 실수·OX → 응용 → 심화 → 한눈에 요약 */
      const n = u.concept.length, more = (applyOf(id).length ? 1 : 0) + (deepOf(id).length ? 1 : 0), sum = n + 5 + more, total = sum + 1, comic = slide === n + 3, c = u.concept[slide], last = slide === total - 1, note = MS.notes[id];
      const parts = [[0, '🖼️', T('그림 개념', 'Pictures')], [n, '📚', T('핵심 정리', 'Key ideas')], [n + 1, '🧩', T('유도·기원', 'Why?')], [n + 2, '✏️', T('예제', 'Examples')], [n + 4, '⚠️', T('실수·OX', 'Mistakes')], [n + 5, '🚀', T('응용', 'Apply it')], [n + 6, '🏔️', T('심화', 'Go deeper')]].filter(p => p[0] < sum).concat([[sum, '🧠', T('요약', 'Summary')]]);
      const at = parts.filter(p => p[0] <= slide).length - 1;
      body = '<div class="tabs parts">' + parts.map(([s, i, t], k) => '<button data-slide="' + s + '" class="' + (k === at ? 'on' : '') + '">' + i + ' ' + t + '</button>').join('') + '</div><div class="dots">' + Array.from({ length: total }, (_, i) => '<i class="' + (i <= slide ? 'sel' : '') + '"></i>').join('') + '</div>' +
        (comic ? '<section class="card concept"><h4>🎬 ' + T('그림으로 따라 풀기', 'Follow the pictures') + '</h4><div class="comic">' + MS.comic[id].map((p, i) => '<figure style="animation-delay:' + i * 0.5 + 's"><b>' + (i + 1) + '</b><span>' + p[0] + '</span><div>' + fmt(p[1]) + '</div><figcaption>' + esc(T(p[2], p[3])) + '</figcaption></figure>').join('') + '</div></section>' :
        slide === sum ? noteMind(id) : slide === n ? noteCore(note, id) : slide === n + 1 ? noteWhy(id) : slide === n + 2 ? noteEx(note, id) : slide === n + 4 ? noteCheck(note, id) : slide > n + 4 ? noteApply(note, id, slide === n + 6) :
        '<section class="card concept"><h4><span class="num">' + (slide + 1) + '</span>' + fmt(c.h) + '</h4>' + MS.conceptFig(id, slide, db.lang) +
        '<div class="say">' + A.raccoon('happy') + '<div class="bubble">' + fmt(MS.L(...MS.easy[id][slide])) + '</div></div>' +
        '<div class="rule"><b>📌 ' + T('시험에 쓰는 정리', 'What to write on a test') + '</b><p>' + fmt(c.p) + '</p>' + (c.ex ? '<div class="ex">' + fmt(c.ex) + '</div>' : '') + '</div><button data-slide="' + (n + 1) + '">🧩 ' + T('왜 그럴까? 유도 과정 보기', 'Why? See where it comes from') + '</button></section>') +
        (card !== null ? cardNav(slide === n ? note.topics.length : slide === n + 5 ? applyOf(id).length : slide === n + 6 ? deepOf(id).length : MS.why[id].length) : '<div class="actions">' + (slide ? '<button id="cprev">← ' + T('이전', 'Back') + '</button>' : '') + (last ? '<button class="primary grow" id="check">✅ ' + T('알겠어요! 확인 문제 3개', 'Got it! 3 quick questions') + '</button>' : '<button class="primary grow" id="cnext">' + T('다음', 'Next') + ' →</button>') + '</div>') + tocOf(id, parts, at, n);
    }
    if (unitTab === 'types' && bankLv !== null) {
      const all = MS.bankOf(id, bankLv), got = me().solved[id + ':' + bankLv] || [];
      body = '<div class="actions"><button id="bankback">← ' + T('유형 목록', 'Types') + '</button></div><section class="card center"><h4>' + T(...LEVELS[bankLv]) + ' · ' + esc(P(MS.types[id][bankLv].name)) + '</h4><p>' + T('맞힌 문제', 'Solved') + ' <b>' + got.length + '</b> / ' + all.length + '</p><span class="bar"><i style="width:' + got.length + '%"></i></span><div class="sets">' +
        Array.from({ length: Math.ceil(all.length / 10) }, (_, s) => { const n = all.slice(s * 10, s * 10 + 10).filter(q => got.includes(q.b)).length; return '<button data-set="' + s + '" class="' + (n === 10 ? 'full' : '') + '"><b>' + (s * 10 + 1) + '–' + (s * 10 + 10) + '</b><small>' + (n === 10 ? '⭐' : n + '/10') + '</small></button>'; }).join('') + '</div></section>';
    }
    if (unitTab === 'types' && bankLv === null) body = MS.types[id].map((ty, l) => {
      const s = me().stats[id + ':' + l], ai = bank(id, l).length;
      return '<button class="card type l' + l + '" data-level="' + l + '"><span class="num">' + T('유형 0', 'Type 0') + (l + 1) + '</span><span class="diff">' + T(...LEVELS[l]) + ' ' + '●'.repeat(l + 1) + '○'.repeat(2 - l) + '</span><strong>' + esc(P(ty.name)) + (mastered(id + ':' + l) ? ' ⭐' : '') + '</strong><span class="tip">💡 ' + fmt(ty.tip) + '</span><small>' +
        (s ? T('정답률 ', 'Accuracy ') + Math.round(100 * s.right / s.total) + '%' : T('아직 안 풀었어요', 'Not started')) + (ai ? ' · AI ' + ai : '') + ' · 📚 ' + (me().solved[id + ':' + l] || []).length + '/100</small></button><div class="actions under"><button data-bank="' + l + '">📚 ' + T('100문제 문제은행', '100-question bank') + '</button></div>';
    }).join('');
    if (unitTab === 'essay') body = soloList(id) + '<section class="card center">' + A.raccoon('think') + '<h4>' + T('시간을 재고 푸는 서술형 시험', 'Timed written task') + '</h4><p>' + T('온타리오 학교의 과제처럼 한 상황을 (a) 계산하고 (b) 스스로 방법을 찾고 (c) 말로 설명해요. 다 쓰면 채점 기준을 보고 성취 수준 1~4를 매겨요.', 'Work through one situation like an Ontario school task: (a) apply, (b) choose your own strategy, (c) explain. Then mark it with the guide and Levels 1–4.') + '</p><p>' + about('essay', unitSpec(id, '').g) + '</p><div class="sets">' + forms(Object.assign(unitSpec(id, ''), { type: 'essay' })) + '</div></section>';
    if (unitTab === 'final') body = '<section class="card center">' + A.trophy(info.best >= 90 ? 3 : info.best >= 75 ? 2 : info.best >= 60 ? 1 : 0) + '<h4>' + T('단원 마무리 평가', 'Unit test') + '</h4><p>' + T('학교 단원 시험처럼 풀어요. ', 'Just like a school unit test. ') + about('unit', unitSpec(id, '').g) + T(' · 인쇄 가능', ' · printable') + '</p>' + (info.best !== undefined ? '<p>' + T('최고 점수', 'Best score') + ': <b>' + info.best + '</b></p>' : '') + '<div class="sets">' + forms(unitSpec(id, '')) + '</div></section>';

    app.innerHTML = '<a href="#/" class="back">← ' + T('단원 목록', 'All units') + '</a><div class="unithead">' + A.icon(id) + '<div><small>' + (isOn() ? esc(MS.ontario.filter(c => (gradeTab > 7 ? c.g === gradeTab : c.g < 8) && c.units.some(x => x[0] === id)).map(c => c.code || P(c.name)).join(' → ')) : gname(u.grade) + ' · ' + esc(P(u.course))) + '</small><h2>' + esc(P(u.title)) + '</h2>' + caBadge(id, true) + '<span class="stars">' + stars(id) + '</span></div></div>' +
      '<div class="tabs">' + tabs.map(([k, i, n]) => '<button data-tab="' + k + '" class="' + (k === unitTab ? 'on' : '') + '">' + i + ' ' + n + '</button>').join('') + '</div>' + body;
    tocOn(); talkOn(id); mindOn(); refOn();
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { unitTab = b.dataset.tab; bankLv = null; unitView(id); });
    const back = '#/unit/' + id, on = (e, f) => { const el = document.getElementById(e); if (el) el.onclick = f; };
    app.querySelectorAll('[data-level]').forEach(b => b.onclick = () => { const l = +b.dataset.level; start(makeSet(id, l, 6), { title: MS.types[id][l].name, back, again: () => makeSet(id, l, 6) }); });
    app.querySelectorAll('[data-bank]').forEach(b => b.onclick = () => { bankLv = +b.dataset.bank; unitView(id); });
    on('bankback', () => { bankLv = null; unitView(id); });
    app.querySelectorAll('[data-set]').forEach(b => b.onclick = () => {
      const s = +b.dataset.set, l = bankLv, get = () => MS.bankOf(id, l).slice(s * 10, s * 10 + 10).map(q => Object.assign({}, q));
      start(get(), { title: MS.L('문제은행 ' + (s * 10 + 1) + '–' + (s * 10 + 10), 'Bank ' + (s * 10 + 1) + '–' + (s * 10 + 10)), back, again: get });
    });
    /* 단원 머리말까지 되돌아가지 않고 글의 첫머리로 */
    const toText = () => { const el = app.querySelector('.concept'); if (el) el.scrollIntoView({ block: 'start' }); spy(); };
    const turn = s => { slide = s; card = null; unitView(id); toText(); };
    app.querySelectorAll('[data-card]').forEach(b => b.onclick = () => { const from = card; card = b.dataset.card === '' ? null : +b.dataset.card; unitView(id); const at = card === null && app.querySelector('.kcard[data-card="' + from + '"]'); if (at) at.scrollIntoView({ block: 'center' }); else toText(); });
    app.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { slide = u.concept.length; card = +b.dataset.jump; unitView(id); toText(); });
    on('cnext', () => turn(slide + 1));
    on('cprev', () => turn(slide - 1));
    app.querySelectorAll('[data-slide]').forEach(b => b.onclick = () => turn(+b.dataset.slide));
    app.querySelectorAll('[data-ox]').forEach(b => b.onclick = () => {
      const box = b.parentNode, ok = b.dataset.ox === box.dataset.ok;
      box.classList.add(ok ? 'good' : 'bad'); box.querySelector('.why').hidden = false;
      box.querySelectorAll('button').forEach(x => { x.disabled = true; x.classList.toggle('sel', x === b); });
    });
    on('check', () => { mark(id, 'c', 1); start(makeSet(id, 0, 3), { title: MS.L('개념 확인', 'Quick check'), back, again: () => makeSet(id, 0, 3) }); });
    app.querySelectorAll('[data-paper]').forEach(b => b.onclick = () => startPaper(Object.assign(unitSpec(id, b.dataset.paper), { type: unitTab === 'essay' ? 'essay' : 'unit' }), back));
    app.querySelectorAll('[data-solo]').forEach(b => b.onclick = () => startPaper(Object.assign(unitSpec(id, b.dataset.solo), { type: 'solo' }), back));
    if (unitTab === 'final' || unitTab === 'essay') resumeBox(back);
  }

  function start(items, opt) {
    stop();
    session = Object.assign({ items, i: 0, picks: items.map(() => null), done: false }, opt);
    if (session.minutes) {
      session.end = Date.now() + session.minutes * 60000;
      timer = setInterval(() => {
        const left = Math.max(0, Math.round((session.end - Date.now()) / 1000)), el = document.getElementById('clock');
        if (el) el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
        if (!left) finish();
      }, 500);
    }
    go('#/play');
  }

  function confetti() {
    const box = document.createElement('div'); box.className = 'confetti';
    box.innerHTML = Array.from({ length: 36 }, (_, i) => '<i style="left:' + Math.random() * 100 + '%;background:' + ['#ff7aa2', '#ffc83d', '#4f7cff', '#35c28f', '#8b6cf6'][i % 5] + ';animation-delay:' + Math.random() * 0.25 + 's"></i>').join('');
    document.body.appendChild(box); setTimeout(() => box.remove(), 1700);
  }

  function play() {
    const s = session; if (!s) return go('#/');
    if (s.paper) return paperView();
    if (s.done) return result();
    const it = s.items[s.i], pickd = s.picks[s.i], test = !!s.minutes, shown = !test && pickd !== null, last = s.i === s.items.length - 1;
    const good = pickd === it.answer;
    const dots = '<div class="dots">' + s.items.map((q, i) => '<i class="' + (i === s.i ? 'now ' : '') + (s.picks[i] === null ? '' : test ? 'sel' : s.picks[i] === q.answer ? 'good' : 'bad') + '"></i>').join('') + '</div>';
    let combo = 0; for (let i = s.i; i >= 0 && s.picks[i] === s.items[i].answer; i--) combo++;
    const tip = MS.types[it.unit][it.level].tip;
    const mid = '<div class="choices">' + it.choices.map((c, k) => {
        let cls = pickd === k ? 'sel' : '';
        if (shown) cls = k === it.answer ? 'good' : pickd === k ? 'bad' : '';
        return '<button class="' + cls + '" data-k="' + k + '"' + (shown ? ' disabled' : '') + '><em>' + (k + 1) + '</em><span>' + fmt(c) + '</span></button>';
      }).join('') + '</div>' + (shown ? '<div class="feedback ' + (good ? 'good' : 'bad') + '">' + A.raccoon(good ? 'cheer' : 'sad') + '<div><b>' + (good ? T('정답! +10 XP', 'Correct! +10 XP') + (combo > 1 ? ' 🔥' + combo + T('연속', ' in a row') : '') : T('아쉬워요. 다시 볼까요?', 'So close. Let’s look.')) + '</b><p>' + fmt(it.explain) + '</p>' + (good ? '' : '<p class="muted">💡 ' + fmt(tip) + '</p>') + '</div></div>' + (good ? '' : detail(it, pickd)) : '');
    const ready = test || shown;
    app.innerHTML = '<div class="top"><a href="' + s.back + '">✕</a><span>' + esc(P(s.title)) + ' · ' + (s.i + 1) + '/' + s.items.length + '</span>' + (test ? '<b id="clock"></b>' : '<span></span>') + '</div>' + dots +
      '<section class="card q"><span class="tag">' + T(...LEVELS[it.level]) + '</span>' + (it.ai ? ' <span class="tag">AI</span>' : '') + '<p>' + fmt(it.q) + '</p>' + pic(MS.qfig(it)) + '</section>' + mid +
      '<div class="actions">' + (test && s.i ? '<button id="prev">' + T('이전', 'Back') + '</button>' : '') +
      (shown ? '<button id="twin"' + (good ? '' : ' class="warn"') + '>👯 ' + (good ? T('쌍둥이 문제', 'Twin question') : T('비슷한 문제로 다시!', 'Try a similar one!')) + '</button>' : '') +
      (!last ? '<button id="next" class="primary grow"' + (ready ? '' : ' disabled') + '>' + T('다음', 'Next') + ' →</button>' : '') +
      (last || test ? '<button id="fin" class="' + (last ? 'primary grow' : '') + '"' + (ready ? '' : ' disabled') + '>' + T(test ? '제출하기' : '결과 보기', test ? 'Submit' : 'See results') + '</button>' : '') + '</div>';
    app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      s.picks[s.i] = +b.dataset.k;
      if (!test) { record(it, s.picks[s.i] === it.answer); if (s.picks[s.i] === it.answer) confetti(); }
      play();
    });
    const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
    on('twin', () => {
      const q = MS.similar(it, new Set(s.items.map(x => x.q.ko)));
      if (s.picks[s.i] === it.answer) delete q.src;
      s.items.splice(s.i + 1, 0, q); s.picks.splice(s.i + 1, 0, null); s.i++; play();
    });
    on('next', () => { s.i++; play(); window.scrollTo(0, 0); });
    on('prev', () => { s.i--; play(); });
    on('fin', () => {
      const blank = s.picks.filter(p => p === null).length;
      if (test && blank && !confirm(T('안 푼 문제가 ' + blank + '개 있어요. 제출할까요?', blank + ' unanswered. Submit anyway?'))) return;
      finish();
    });
  }

  const similarSet = list => { const seen = new Set(list.map(q => q.q.ko)); return list.map(q => { const n = MS.similar(q, seen); seen.add(n.q.ko); return n; }); };
  const score = s => s.items.filter((q, i) => s.picks[i] === q.answer).length;
  const points = s => Math.round(100 * score(s) / s.items.length);
  function finish() {
    stop();
    const s = session; if (!s || s.done) return;
    s.done = true;
    if (s.minutes) {
      s.items.forEach((q, i) => record(q, s.picks[i] === q.answer));
      if (s.unitId) mark(s.unitId, 'best', Math.max(points(s), (me().unit[s.unitId] || {}).best || 0));
      else me().tests.unshift({ date: today(), grade: s.grade, right: score(s), total: s.items.length, name: s.name });
      if (s.exam) me().exams[s.exam] = Math.max(points(s), me().exams[s.exam] || 0);
      save();
    }
    result();
    if (points(s) >= 80) confetti();
  }

  function result() {
    const s = session, r = score(s), pct = points(s);
    app.innerHTML = '<section class="card center">' + A.trophy(pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0) + '<p class="score">' + pct + T('점', ' pts') + '</p><p>' + r + ' / ' + s.items.length + '</p>' + A.raccoon(pct >= 80 ? 'cheer' : pct >= 50 ? 'happy' : 'think') + '<p>' +
      (pct >= 80 ? T('아주 잘했어요. 다음 단계에 도전!', 'Great work. Try the next step!') : pct >= 50 ? T('좋아요. 틀린 문제를 복습해 봅시다.', 'Good. Review the ones you missed.') : T('개념 그림을 다시 보고 도전해 봐요.', 'Look at the concept pictures and try again.')) +
      '</p><div class="actions mid">' + (r < s.items.length ? '<button class="warn" id="sim">👯 ' + T('틀린 ' + (s.items.length - r) + '문제와 비슷한 문제 풀기', 'Practise ' + (s.items.length - r) + ' similar questions') + '</button>' : '') + (s.again ? '<button class="primary" id="again">' + (s.exam ? T('같은 시험 다시 풀기', 'Retake this exam') : T('새 문제로 다시', 'New questions')) + '</button>' : '') + '<a class="btn" href="' + s.back + '">' + T('돌아가기', 'Back') + '</a></div></section>' +
      s.items.map((q, i) => '<details class="card ' + (s.picks[i] === q.answer ? 'good' : 'bad') + '"' + (s.picks[i] === q.answer ? '' : ' open') + '><summary>' + (s.picks[i] === q.answer ? '⭕' : '❌') + ' ' + (i + 1) + '. ' + fmt(q.q) + '</summary>' + pic(MS.qfig(q)) + '<p>' + T('내 답', 'Your answer') + ': ' + (s.picks[i] === null ? '—' : fmt(q.choices[s.picks[i]])) + '</p>' + '<p>' + T('정답', 'Answer') + ': <mark>' + fmt(q.choices[q.answer]) + '</mark></p><p class="muted">' + fmt(q.explain) + '</p>' + (s.picks[i] === q.answer ? '' : detail(q, s.picks[i])) + '</details>').join('');
    const sim = document.getElementById('sim');
    if (sim) sim.onclick = () => { const miss = s.items.filter((q, i) => s.picks[i] !== q.answer); start(similarSet(miss), { title: MS.L('비슷한 문제 복습', 'Similar questions'), back: s.back }); };
    const a = document.getElementById('again');
    if (a) a.onclick = () => start(s.again(), { title: s.title, back: s.back, again: s.again, minutes: s.minutes, grade: s.grade, unitId: s.unitId, exam: s.exam, name: s.name });
  }

  /* ---------- 시험지: 단원 시험, 중간고사, 기말고사 / unit tests, midterms, finals ---------- */
  const ABCD = ['A', 'B', 'C', 'D'], KATC = ['K', 'A', 'T', 'C'], TYPE = { unit: MS.L('단원 시험', 'Unit Test'), essay: MS.L('서술형', 'Written Task'), solo: MS.L('서술형 연습', 'Written Practice'), eqao: MS.L('기말 (EQAO 평가 방식)', 'Final (EQAO style)'), mid: MS.L('중간고사', 'Midterm Exam'), final: MS.L('기말고사', 'Final Exam') };
  /* 시험지는 앱의 말과 따로 고름. f 를 그 말로 실행 */
  /* 지금 보는 문제의 말. 시험지는 앱과 다른 말일 수 있어서(문제만 영어) 위쪽 한/EN 단추는 시험지의 말을 따름 */
  const onPaper = () => !!(session && session.paper && location.hash === '#/play');
  const shownLang = () => (onPaper() ? session.lang : db.lang);
  /* 시험지의 말 바꾸기. 말마다 글 길이가 달라도 보던 문제 자리를 지킴 */
  function turnPaper(lang) {
    const s = session, y = window.scrollY, q = app.querySelector('.pq'), above = !q || q.getBoundingClientRect().top > 80;
    s.lang = db.paper = lang; save(); header(); redraw(s); if (above) window.scrollTo(0, y); saveDraft();
  }
  const within = (lang, f) => { const was = db.lang; db.lang = lang || was; try { return f(); } finally { db.lang = was; } };
  const total = p => Object.values(MS.paperMarks(p)).reduce((a, b) => a + b, 0);
  const paperKey = s => 'P2|' + s.type + '|' + s.code + '|' + (s.course || '') + '|' + s.n;
  const typeName = s => TYPE[MS.examPlan(s.type, s.g, s.course).eqao ? 'eqao' : s.type];
  const bestOf = s => me().exams[paperKey(s)];
  /* 온타리오 순서로 보고 있으면 그 과목에서 배우는 것만 나오게 과목도 넘김 */
  const unitSpec = (id, n, course) => {
    const u = unit(id), has = x => x.units.some(y => y[0] === id), mine = isOn() && MS.ontario.find(x => (course ? x.code === course : x.g === gradeTab) && x.code && has(x));
    const c = mine || MS.ontario.find(x => (u.grade < 8 ? x.g < 7 : x.g > 7) && has(x));
    return { type: 'unit', ids: [id], code: id, course: mine ? mine.code : '', g: c ? c.g : u.grade, n: n === '' ? null : +n, name: u.title };
  };
  const mk = (s, n, label) => { const b = n === '' ? undefined : bestOf(Object.assign({}, s, { n: +n })); return '<button data-paper="' + n + '"' + (b >= 80 ? ' class="full"' : '') + '><b>' + label + '</b><small>' + (n === '' ? T('랜덤', 'Random') : b === undefined ? T('도전!', 'Try it!') : (b >= 80 ? '⭐ ' : '') + T('최고 ', 'Best ') + b + '%') + '</small></button>'; };
  const forms = s => Array.from({ length: MS.paperCount(s.type, s.code) }, (_, n) => mk(s, String(n), T((n + 1) + '회', 'Form ' + 'ABCDEFGHIJ'[n]))).join('') + mk(s, '', '🎲');
  /* 서술형 연습 10문제: 하나씩 골라 풀고 채점 */
  const soloList = id => {
    const all = MS.written(id); if (!all.length) return '';
    const s = Object.assign(unitSpec(id, 0), { type: 'solo' }), done = all.filter((_, n) => bestOf(Object.assign({}, s, { n })) >= 80).length;
    return '<section class="card solo"><h4>📝 ' + T('서술형 연습 10문제', '10 written problems') + ' <small>⭐ ' + done + ' / ' + all.length + '</small></h4><p class="muted">' + T('하나씩 골라 풀이를 모두 쓰고, 앱이 먼저 채점하면 모범 풀이를 보며 확인해요. 뒤로 갈수록 어려워요.', 'Pick one, write a full solution, then check the app’s first marking against the model answer. They get harder as you go.') + '</p>' +
      '<div class="list">' + all.map((q, n) => { const b = bestOf(Object.assign({}, s, { n })); return '<button data-solo="' + n + '"' + (b >= 80 ? ' class="full"' : '') + '><b>' + (n + 1) + '</b><span>' + esc(P(q.name)) + '<small>' + (q.cat === 'R' ? T('여러 부분 과제', 'Multi-part') : esc(P(MS.CATS[q.cat]))) + (s.course && MS.writtenFar(s.course, q) ? ' · ' + T('과목 밖 도전', 'beyond this course') : '') + '</small></span><em>' + (b === undefined ? '→' : (b >= 80 ? '⭐ ' : '') + b + '%') + '</em></button>'; }).join('') + '</div>' +
      '<button data-solo="10"><b>🖨️</b><span>' + T('10문제 한꺼번에', 'All 10 at once') + '<small>' + T('인쇄해서 종이에 풀 때', 'to print and work on paper') + '</small></span><em>→</em></button></section>';
  };
  const about = (type, g, course) => {
    const P = MS.examPlan(type, g, course), mc = P.mc[0] + P.mc[1], sa = P.sa[0] + P.sa[1], long = P.A + P.T + P.C, x = [T(P.minutes + '분', P.minutes + ' min')];
    if (P.eqao) return T(P.minutes + '분 · 27문항씩 두 부분 · 모두 고르는 문제', P.minutes + ' min · 2 sessions of 27 questions · all multiple choice');
    if (mc) x.push(T('객관식 ' + mc, mc + ' multiple choice'));
    if (sa) x.push(T('단답형 ' + sa, sa + ' short answer'));
    x.push(T('풀이·설명 ' + long, long + ' written'));
    if (type === 'unit') x[x.length - 1] = T('풀이와 여러 부분 과제', 'written work');
    if (P.R) x.push(T('여러 부분 과제 ' + P.R, P.R + ' multi-part task' + (P.R > 1 ? 's' : '')));
    return x.join(' · ');
  };
  /* 온타리오 학교의 시험 규칙 (2026-27학년도부터의 Growing Success 개정) */
  const RULE = g => (!isOn() || g > 6 ? '' : g < 3 ? T('7·8학년은 학교에 정해진 기말고사 기간이 없어요. 배운 것을 모아 보는 연습으로 쓰세요.', 'Grades 7 and 8 have no official exam period. Use these papers as cumulative practice.') :
    g === 3 ? T('9학년은 온타리오 공통 평가(EQAO)가 성적의 20%예요. 그래서 기말고사를 EQAO처럼 만들었어요.', 'In Grade 9 the provincial EQAO assessment counts for 20% of the mark, so this final follows its style.') :
    T('필답 기말고사가 성적의 ' + (g === 4 ? 20 : 25) + '%를 차지해요(2026-27학년도부터).', 'The written final exam counts for ' + (g === 4 ? 20 : 25) + '% of the mark (from 2026–27).'));

  /* 풀던 시험은 기기에 저장해 두고 이어서 풂. 남은 시간도 그대로 */
  const DRAFT = () => 'mathstudy-paper-' + db.cur;
  const saveDraft = () => { const s = session; if (!s || !s.paper || s.state === 'done') return; try { localStorage.setItem(DRAFT(), JSON.stringify(Object.assign({ v: 2 }, s, { left: s.state === 'write' ? Math.max(0, s.end - Date.now()) : 0 }))); } catch (e) { /* 저장 공간이 없으면 넘어감 */ } };
  const dropDraft = () => localStorage.removeItem(DRAFT());
  const draft = () => { try { const d = JSON.parse(localStorage.getItem(DRAFT())); return d && d.v === 2 && d.paper && d.spec && d.pts ? d : null; } catch (e) { return null; } };
  const minutesLeft = d => Math.max(1, Math.ceil(d.left / 60000));
  function resumeBox(back) {
    const d = draft(); if (!d) return;
    app.insertAdjacentHTML('afterbegin', '<section class="card explain" id="resume"><b>⏸️ ' + T('풀던 시험이 있어요', 'You have an unfinished test') + '</b><p>' + esc(P(d.title)) + ' · ' + (d.state === 'mark' ? T('스스로 채점하는 중', 'self-marking') : T('남은 시간 ' + minutesLeft(d) + '분', minutesLeft(d) + ' min left')) + '</p><div class="actions"><button class="primary" id="goon">' + T('이어서 하기', 'Continue') + '</button><button id="giveup">' + T('버리기', 'Discard') + '</button></div></section>');
    document.getElementById('goon').onclick = () => { stop(); session = Object.assign(d, { back, end: Date.now() + d.left }); runClock(); go('#/play'); };
    document.getElementById('giveup').onclick = () => { if (confirm(T('쓴 답이 모두 지워져요. 버릴까요?', 'This deletes your answers. Discard?'))) { dropDraft(); document.getElementById('resume').remove(); } };
  }
  const clock = s => { const left = Math.max(0, Math.round((s.end - Date.now()) / 1000)); return Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); };
  function runClock() {
    if (session.state !== 'write') return;
    let tick = 0;
    timer = setInterval(() => {
      const el = document.getElementById('clock'); if (el) { el.textContent = clock(session); el.classList.toggle('hurry', session.end - Date.now() < 300000); }
      if (++tick % 20 === 0) saveDraft();
      if (Date.now() >= session.end) { alert(T('시간이 다 됐어요. 시험지를 냅니다.', 'Time is up. Your test is handed in.')); handIn(); }
    }, 500);
  }
  function startPaper(spec, back) {
    if (draft() && !confirm(T('풀던 시험이 있어요. 새로 시작하면 그 답은 지워져요. 새로 시작할까요?', 'You have an unfinished test. Starting a new one deletes it. Start anyway?'))) return;
    stop();
    const p = MS.examPaper(spec), form = spec.type === 'solo' ? (p.long.length > 1 ? MS.L(' 10문제', ' (10 problems)') : MS.L(' ' + (spec.n + 1) + '번', ' ' + (spec.n + 1))) : spec.n === null ? MS.L(' (랜덤)', ' (Random)') : MS.L(' ' + (spec.n + 1) + '회', ' – Form ' + 'ABCDEFGHIJ'[spec.n]);
    const parts = MS.paperParts(p), kind = typeName(spec);
    session = { spec, back, paper: p, state: 'write', title: MS.L(kind.ko + form.ko + ' · ' + spec.name.ko, kind.en + form.en + ': ' + spec.name.en), mc: p.mc.map(() => null), text: {}, sa: p.sa.map(() => false), pts: parts.map(x => x.pts.map(() => false)), lvl: parts.map(() => null), lang: db.paper || 'en', end: Date.now() + p.minutes * 60000 };
    runClock(); saveDraft(); go('#/play');
  }
  /* 부분 k 의 점수: 적용은 한 단계 1점, 사고·의사소통은 수준 0~4 (고르지 않으면 표시한 항목 수로 어림) */
  const partGot = (s, x, k) => { const n = s.pts[k].filter(Boolean).length; return x.cat === 'A' ? n : s.lvl[k] === null ? Math.round(4 * n / x.pts.length) : s.lvl[k]; };
  /* 영역마다 [얻은 점수, 전체] */
  const tally = s => {
    const p = s.paper, all = MS.paperMarks(p), o = {}; KATC.forEach(c => { o[c] = [0, all[c]]; });
    p.mc.forEach((q, i) => { if (s.mc[i] === q.answer) o[q.cat][0]++; });
    p.sa.forEach((q, i) => { if (s.sa[i]) o[q.cat][0]++; });
    MS.paperParts(p).forEach((x, k) => { o[x.cat][0] += partGot(s, x, k); });
    return o;
  };
  /* 갈래(strand)마다 [이름, 얻은 점수, 전체] */
  const strands = s => {
    const o = [], add = (q, got, all) => { let r = o.find(x => x[0].en === q.strand.en); if (!r) o.push(r = [q.strand, 0, 0]); r[1] += got; r[2] += all; };
    s.paper.mc.forEach((q, i) => add(q, s.mc[i] === q.answer ? 1 : 0, 1)); s.paper.sa.forEach((q, i) => add(q, s.sa[i] ? 1 : 0, 1));
    MS.paperParts(s.paper).forEach((x, k) => add(x.of, partGot(s, x, k), MS.partMarks(x)));
    return o;
  };
  const sums = o => KATC.reduce((a, c) => [a[0] + o[c][0], a[1] + o[c][1]], [0, 0]);
  const LEVEL = v => (v >= 80 ? 4 : v >= 70 ? 3 : v >= 60 ? 2 : v >= 50 ? 1 : 0);
  function handIn() {
    const s = session; if (!s || !s.paper || s.state !== 'write') return;
    stop(); s.state = 'mark';
    s.paper.sa.forEach((q, i) => { s.sa[i] = MS.sameAnswer(s.text['s' + i], q.choices[q.answer]); });
    /* 풀이 문제는 앱이 채점 기준으로 먼저 채점. 글로 쓴 답이 없으면 null */
    let k = 0; s.auto = [];
    s.paper.long.forEach(q => q.parts.forEach((x, j) => { const r = MS.preMark(q, j, s.text['l' + k]); s.auto[k] = r; if (r) s.pts[k] = r.map(v => v === 'ok'); k++; }));
    s.first = sums(tally(s))[0];
    saveDraft(); paperView(); window.scrollTo(0, 0);
  }
  function closePaper() {
    const s = session, p = s.paper, [got, all] = sums(tally(s)), pct = Math.round(100 * got / all); s.state = 'done';
    /* 시험에서만 나오는 유형(made)은 비슷한 문제가 없어 오답노트에 넣지 않음 */
    p.mc.forEach((q, i) => { if (!q.made) record(q, s.mc[i] === q.answer); });
    p.sa.forEach((q, i) => { if (!q.made) record(q, s.sa[i]); });
    if (s.spec.type === 'essay' || s.spec.type === 'solo') mark(s.spec.ids[0], 'e', 1);
    if (s.spec.type === 'unit') mark(s.spec.ids[0], 'best', Math.max(pct, (me().unit[s.spec.ids[0]] || {}).best || 0));
    me().tests.unshift(Object.assign({ date: today(), right: got, total: all, name: s.title }, s.auto && s.auto.some(Boolean) ? { first: s.first } : {}));
    if (s.spec.n !== null) me().exams[paperKey(s.spec)] = Math.max(pct, bestOf(s.spec) || 0);
    save(); dropDraft(); paperView(); window.scrollTo(0, 0); if (pct >= 80) confetti();
  }

  /* 누르는 순간 바로 복사. 되면 true */
  const copyText = text => {
    const was = document.activeElement, e = document.createElement('textarea');
    e.value = text; e.readOnly = true; e.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.append(e); e.focus({ preventScroll: true }); e.select(); e.setSelectionRange(0, text.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* 아래에서 다른 방법으로 */ }
    e.remove(); if (was && was.focus) was.focus({ preventScroll: true });
    return ok;
  };

  /* AI 채점이 도는 문제와 오류. 저장하지 않음 */
  const aiRuns = new WeakMap();
  /* 채점이 끝났을 때 보던 자리를 지키며 다시 그리기 */
  function redraw(s) {
    if (session !== s || !app.querySelector('.paper')) return;
    const at = () => [...app.querySelectorAll('.pq')], i = at().findIndex(e => e.getBoundingClientRect().bottom > 80), y = i < 0 ? 0 : at()[i].getBoundingClientRect()[i ? 'top' : 'bottom'];
    paperView(); if (i >= 0) window.scrollBy(0, at()[i].getBoundingClientRect()[i ? 'top' : 'bottom'] - y);
  }

  function paperView() {
    mathPad.hide();
    const s = session, p = s.paper, w = s.state === 'write', done = s.state === 'done', home = db.lang, PL = f => within(s.lang, f), all = MS.paperMarks(p), sum = total(p), parts = MS.paperParts(p), used = KATC.filter(c => all[c]), now = tally(s);
    let no = 0, part = 0, k = -1;
    const marks = n => '<span class="mk">[' + n + T('점', n === 1 ? ' mark' : ' marks') + ']</span>', cat = c => '<i class="cat" title="' + esc(P(MS.CATS[c])) + '">' + c + '</i>';
    const count = list => list.reduce((a, q) => a + (q.parts ? q.parts.reduce((b, x) => b + MS.partMarks(x), 0) : 1), 0);
    const head = (t, d, list) => '<h3 class="part">' + T('제' + (++part) + '부', 'Part ' + String.fromCharCode(64 + part)) + ': ' + t + ' ' + marks(count(list)) + '</h3><p class="dir">' + d + '</p>';
    const seen = k => '<div class="seen" data-seen="' + k + '" data-tag="' + T('이렇게 보여요', 'Looks like') + '">' + pretty(s.text[k]) + '</div>';
    const area = (k, n) => '<div class="ta"><div class="rl" aria-hidden="true">' + '<i></i>'.repeat(n) + '</div><textarea data-text="' + k + '" rows="' + n + '" aria-label="' + T('답', 'Answer') + '"' + (w ? '' : ' readonly') + '>' + esc(s.text[k] || '') + '</textarea></div>' + seen(k);
    const own = f => within(home, f), figure = q => (q.fig ? '<div class="figbox">' + MS.moreFig(q.fig, db.lang) + '</div>' : '');
    /* 문제 생성기의 그림 가운데 푸는 데 필요한 것만. 단원 아이콘과 꾸밈 그림은 뺌 */
    const shot = q => { if (q.made) return ''; const f = MS.qfig(q); return /icon mini/.test(f) || (!q.pic && /^(g2u[12349]|g3u[123])$/.test(q.unit)) ? '' : '<div class="figbox">' + pic(f) + '</div>'; };
    const mcHtml = p.mc.length ? PL(() => (p.eqao ? '' : head(T('객관식', 'Multiple Choice'), T('가장 알맞은 답을 하나 고르세요.', 'Choose the letter of the best answer.'), p.mc)) + p.mc.map((q, i) => {
      const ok = s.mc[i] === q.answer; no++;
      return (p.eqao && i % 27 === 0 ? head(T((i ? '둘' : '첫') + '째 시간', 'Session ' + (i ? 2 : 1)), T('27문항, 60분쯤. 가장 알맞은 답을 하나 고르세요. 두 시간 사이에 쉬어도 됩니다.', '27 questions, about 60 minutes. Choose the best answer. You may take a break between sessions.'), p.mc.slice(i, i + 27)) : '') + '<div class="pq">' + '<p class="stem"><b>' + no + '.</b> ' + fmt(q.q) + '</p>' + shot(q) + '<div class="opts">' + q.choices.map((c, k) => '<button data-mc="' + i + '.' + k + '" class="' + (s.mc[i] === k ? 'sel' : '') + (!w && k === q.answer ? ' right' : '') + '"' + (w ? '' : ' disabled') + '><em>' + ABCD[k] + '</em><span>' + fmt(c) + '</span></button>').join('') + '</div>' + (w ? '' : own(() => '<div class="ans">' + (ok ? '⭕ ' : '❌ ') + T('정답 ', 'Answer ') + '<b>' + ABCD[q.answer] + '</b> · ' + fmt(q.explain) + '</div>' + (ok || q.made ? '' : detail(q, s.mc[i])))) + '</div>';
    }).join('')) : '';
    const saHtml = !p.sa.length ? '' : PL(() => head(T('단답형', 'Short Answer'), T('답만 쓰세요. 답칸을 누르면 수학 기호판이 나옵니다. 분수는 3/4 처럼 써도 됩니다.', 'Write only the final answer. Tap the answer line for math keys. You may also type fractions as 3/4.'), p.sa) + p.sa.map((q, i) => {
      no++;
      return '<div class="pq"><p class="stem"><b>' + no + '.</b> ' + fmt(q.q) + ' <span class="nb">' + marks(1) + ' ' + cat(q.cat) + '</span></p>' + shot(q) + '<label class="sa">' + T('답', 'Answer') + ': <input data-text="s' + i + '" autocomplete="off" value="' + esc(s.text['s' + i] || '') + '"' + (w ? '' : ' readonly') + '></label>' + seen('s' + i) + (w ? '' : own(() => '<div class="ans">' + T('정답', 'Answer') + ' <mark>' + fmt(q.choices[q.answer]) + '</mark> · ' + fmt(q.explain) + '<label class="pt"><input type="checkbox" data-sa="' + i + '"' + (s.sa[i] ? ' checked' : '') + (done ? ' disabled' : '') + '> ' + T('내 답이 맞았어요 (모양이 달라도 값이 같으면 정답)', 'My answer is correct (equal values count, even in another form)') + '</label></div>')) + '</div>';
    }).join(''));
    /* 앱의 1차 채점 결과: 기준마다 꼬리표, 답마다 안내 한 줄 */
    const auto = s.auto || [], TAG = { ok: T('앱이 찾음', 'found'), ask: T('직접 확인', 'check this'), no: T('못 찾음', 'not found') };
    const byAi = s.ai || {}, tag = (k, m) => (byAi[k] ? ' <i class="au ' + (byAi[k].items[m].met ? 'ok' : '') + '">' + (byAi[k].items[m].met ? T('AI: 충족', 'AI: met') : T('AI: 부족', 'AI: not met')) + '</i><small class="why">' + esc(byAi[k].items[m].why) + '</small>' : auto[k] ? ' <i class="au ' + auto[k][m] + '">' + TAG[auto[k][m]] + '</i>' : '');
    const autoNote = k => {
      if (!s.auto) return '';
      if (!auto[k]) return '<p class="aun">' + T('화면에 쓴 답이 없어 앱이 채점하지 못했어요. 종이 풀이를 보고 표시하세요.', 'Nothing is typed here, so the app could not mark it. Use the paper work and tick the items.') + '</p>';
      const slips = MS.preSlips(s.text['l' + k]).slice(0, 3);
      return slips.length ? '<p class="aun">🔎 ' + T('계산을 다시 확인해 보세요: ', 'Check this calculation again: ') + slips.map(x => '<b>' + fmt({ ko: x }) + '</b>').join(', ') + '</p>' : '';
    };
    const asked = auto.reduce((a, r) => a + (r ? r.filter(v => v === 'ask').length : 0), 0), blanks = s.auto ? auto.filter(r => !r).length : 0;
    const firstBox = () => (!s.auto || !auto.some(Boolean) ? '' : '<p class="first">🤖 ' + T('앱이 먼저 채점한 점수', 'First marking by the app') + ': <b>' + s.first + ' / ' + sum + '</b></p><ul>' +
      '<li>' + T('내 답에서 기준의 식, 값, 낱말을 찾아 미리 표시했어요. 표현이 다르면 놓치거나 잘못 볼 수 있어요.', 'The app looked for each item’s formula, value or key words in the answer and ticked what it found. It can miss or misread other wording.') + '</li>' +
      (asked ? '<li>' + T('<b>직접 확인</b> ' + asked + '개는 앱이 정하지 못해 점수에 넣지 않았어요. 읽어 보고 맞으면 표시하세요.', '<b>Check this</b>: the app could not decide ' + asked + (asked === 1 ? ' item' : ' items') + ', so no marks are counted yet. Read and tick if correct.') + '</li>' : '') +
      (blanks ? '<li>' + T('화면에 쓰지 않은 답 ' + blanks + '개는 채점하지 못했어요.', blanks + (blanks === 1 ? ' answer is' : ' answers are') + ' not typed, so not marked.') + '</li>' : '') + '</ul>');
    /* 풀이 문제 하나. 부분이 여럿이면 (a) (b) (c) */
    const guide = (x, k, q) => {
      const app1 = x.cat === 'A', got = partGot(s, x, k);
      return own(() => '<div class="ans"><b>' + (x.cat === 'C' ? T('살펴볼 점', 'Look for') : T('모범 풀이와 채점 기준', 'Model solution and marking guide')) + '</b><small>' + (app1 ? T('내 풀이에 있는 단계를 눌러 1점씩 주세요. 다른 방법도 맞으면 점수를 주세요.', 'Tick each step your solution shows, 1 mark each. Give marks for other correct methods too.') : T('답안에 있는 것을 누르면 수준이 정해져요. 전체를 보고 수준을 직접 고쳐도 돼요.', 'Tick what the answer shows to suggest a level, then change the level if the whole answer deserves it.')) + '</small>' +
        autoNote(k) + x.pts.map((v, m) => '<label class="pt"><input type="checkbox" data-pt="' + k + '.' + m + '"' + (s.pts[k][m] ? ' checked' : '') + (done ? ' disabled' : '') + '> <span>' + fmt(v) + tag(k, m) + '</span></label>').join('') +
        (app1 ? '' : '<div class="lvs" data-lv="' + k + '"><b>' + T('수준', 'Level') + '</b>' + MS.LEVELS.map((v, i) => '<button data-to="' + i + '" class="' + (got === i ? 'on' : '') + '"' + (done ? ' disabled' : '') + '><b>' + (i || 'R') + '</b><span>' + esc(P(v)) + '</span></button>').join('') + '</div>') + (q.key ? MS.moreFig(q.key, db.lang) : '') + '</div>');
    };
    /* AI에게 채점 받기: 누르면 글을 복사하고 붙여넣는 방법을 먼저 보여 줌. Gemini 는 그 안내에 있는 버튼으로 엶 (새 탭이 바로 뜨면 안내를 못 봄) */
    const asks = [];
    /* 3번은 앱이 정하지 못한 기준이 남은 문제를 확인하는 용도라, 그런 문제에는 몇 개인지 알려 줌 */
    const unsure = (q, first) => q.parts.reduce((a, _, j) => a + ((auto[first + j] && !(s.ai && s.ai[first + j]) && auto[first + j].filter(v => v === 'ask').length) || 0), 0);
    const pasteAi = (q, first) => own(() => '<div class="ai">' + (unsure(q, first) ? '<p class="aun">❓ ' + T('앱이 정하지 못한 기준이 <b>' + unsure(q, first) + '개</b> 있어요. 점수가 애매하면 AI에게 확인해 보세요.', 'The app could not decide <b>' + unsure(q, first) + '</b> of the items here. If the score is unclear, check it with an AI.') + '</p>' : '') + '<button data-ai="' + (asks.push(() => MS.aiMark(q, q.parts.map((_, j) => s.text['l' + (first + j)]), s.lang, home)) - 1) + '">📋 ' + T('복사해서 AI에게 채점 받기', 'Copy for AI feedback') + '</button><small>' + T('점수가 애매할 때 확인하세요. Gemini에 붙여넣으면 OCDSB의 성취 수준(R, 1~4)으로 채점해 줘요.', 'For when the score is unclear. Paste into Gemini to be marked with the OCDSB achievement levels (R, 1 to 4).') + '</small><div class="aibox" role="status"></div></div>');
    /* 부모 API 키가 있으면 앱 안에서 바로 AI 채점. 결과는 s.ai[부분 번호], s.aiNote[첫 부분 번호] 에 둠. 키는 시험지에 넣지 않음 */
    const set = MS.aiSet(), run = aiRuns.get(s) || {}, jobs = [], typedIn = (q, first) => q.parts.some((_, j) => (s.text['l' + (first + j)] || '').trim());
    const WHY = { key: T('API 키가 맞지 않거나 권한이 없어요. 내 기록 → 채점 설정에서 부모님이 확인해 주세요.', 'The API key is wrong or not allowed. Ask a parent to check it in My Log → Marking settings.'), credit: T('API 계정의 잔액이나 사용 한도를 부모님이 확인해 주세요.', 'Ask a parent to check the API account’s credit or spending limit.'), busy: T('지금 AI가 바빠요. 잠시 뒤에 다시 눌러 주세요.', 'The AI is busy right now. Try again in a moment.'), net: T('AI에 연결하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.', 'Could not reach the AI. Check the internet and try again.'), refuse: T('AI가 이 답을 채점하지 않았어요. 앱의 1차 채점을 보고 마무리하세요.', 'The AI did not mark this answer. Use the app’s first marking instead.'), bad: T('AI의 채점 결과를 읽지 못했어요. 다시 눌러 주세요.', 'Could not read the AI’s result. Please try again.') };
    const keyAi = (q, first) => own(() => {
      if (!typedIn(q, first)) return '<div class="ai"><small>🤖 ' + T('화면에 쓴 답이 없어서 AI 선생님이 채점할 수 없어요.', 'Nothing is typed, so the AI teacher cannot mark this.') + '</small></div>';
      const n = s.aiNote && s.aiNote[first], st = run[first], i = jobs.push({ q, first }) - 1;
      return '<div class="ai"><button data-key="' + i + '"' + (st === 'wait' ? ' disabled' : '') + '>🤖 ' + (st === 'wait' ? T('AI 선생님이 채점하고 있어요…', 'The AI teacher is marking…') : n ? T('AI 채점 다시 받기', 'Mark with AI again') : T('AI 선생님에게 채점 받기', 'Mark with the AI teacher')) + '</button><div class="aibox" role="status">' + (st && st !== 'wait' ? '<p>⚠️ ' + WHY[st] + '</p>' : '') +
        (n ? '<p><b>🤖 ' + T('AI 선생님의 채점', 'The AI teacher’s marking') + '</b></p>' + q.parts.map((x, j) => { const r = byAi[first + j], nm = q.parts.length > 1 ? '(' + 'abc'[j] + ') ' : ''; return '<p>' + nm + (r ? '<b>' + (x.cat === 'A' ? r.items.filter(v => v.met).length + ' / ' + x.pts.length : T('수준 ', 'Level ') + (r.level || 'R')) + '</b> · ' + esc(r.why) : T('화면에 쓴 답이 없어 채점하지 않았어요.', 'Nothing typed, so not marked.')) + '</p>'; }).join('') +
          '<ul><li>👍 ' + esc(n.good) + '</li><li>✏️ ' + esc(n.fix) + '</li><li>👉 ' + esc(n.next) + '</li></ul><small>' + T('사람이 아니라 AI(Claude)가 쓴 글이라 틀릴 수 있어요. 이상하면 점수를 직접 고치고 부모님이나 선생님께 물어보세요.', 'Written by an AI (Claude), not a person, and it can be wrong. If something looks off, change the marks yourself and ask a parent or teacher.') + '</small>' : '') + '</div></div>';
    });
    const askAi = (q, first) => (set.key ? keyAi(q, first) : '') + (set.paste ? pasteAi(q, first) : '');
    const longHtml = (list, t, d) => (list.length ? PL(() => head(t, d, list) + list.map(q => {
      const first = k + 1, one = q.parts.length === 1, mk1 = x => '<span class="nb">' + marks(MS.partMarks(x)) + ' ' + cat(x.cat) + '</span>'; no++;
      return '<div class="pq long"><p class="stem"><b>' + no + '.</b> ' + fmt(q.q) + (one ? ' ' + mk1(q.parts[0]) : '') + '</p>' + (q.said ? '<p class="said">' + fmt(q.said) + '</p>' : '') + figure(q) + q.parts.map((x, j) => {
        k++;
        return (one ? '' : '<div class="sub"><p class="stem"><b>(' + 'abc'[j] + ')</b> ' + fmt(x.q) + ' ' + mk1(x) + '</p>') + area('l' + k, x.cat === 'C' ? 4 : x.pts.length + 3) + (w ? '' : guide(x, k, q)) + (one ? '' : '</div>');
      }).join('') + (w ? '' : askAi(q, first)) + '</div>';
    }).join('')) : '');
    const rich = p.long.filter(q => q.cat === 'R'), rest = p.long.filter(q => q.cat !== 'R'), big = s.spec.type === 'mid' || s.spec.type === 'final';
    const bodyHtml = PL(() => (big ? [...new Set(rest.map(q => q.strand.en))].map(e => { const list = rest.filter(q => q.strand.en === e); return longHtml(list, esc(P(list[0].strand)), T('풀이와 까닭을 모두 쓰세요.', 'Show full solutions and give reasons.')); }).join('') :
      ['A', 'C', 'T'].map(c => longHtml(rest.filter(q => q.cat === c), esc(P(MS.CATS[c])), ({ A: T('풀이 과정을 모두 쓰고, 필요하면 단위를 붙이세요.', 'Show all steps. Include units where needed.'), C: T('문장과 수식으로 설명하세요.', 'Explain in words and mathematics.'), T: T('새로운 상황에서 방법을 스스로 정해 푸세요.', 'Choose your own strategy and justify your steps.') })[c])).join('')) +
      longHtml(rich, T('여러 부분 과제', 'Multi-Part Problem' + (rich.length > 1 ? 's' : '')), T('앞부분을 못 풀어도 다음 부분을 해 보세요.', 'Try every part, even if you could not finish an earlier one.')));
    const sheet = MS.examSheet(MS.examUnits(s.spec.type, s.spec.ids), s.spec.course), pct = Math.round(100 * sums(now)[0] / sum), lv = LEVEL(pct);
    const table = '<table class="katc"><tr>' + PL(() => used.map(c => '<th><b>' + c + '</b> <span>' + esc(P(MS.CATS[c])) + '</span></th>').join('') + '<th>' + T('합계', 'Total') + '</th>') + '</tr><tr>' + used.map(c => '<td>' + (w ? '&nbsp;&nbsp;&nbsp;' : '<b id="k' + c + '">' + now[c][0] + '</b>') + ' / ' + all[c] + '</td>').join('') + '<td>' + (w ? '&nbsp;&nbsp;&nbsp;' : '<b id="ksum">' + sums(now)[0] + '</b>') + ' / ' + sum + '</td></tr></table>';
    const covers = MS.examUnits(s.spec.type, s.spec.ids).map(unit);
    const lvOf = (g, a) => LEVEL(100 * g / a) || 'R', rowOf = (name, g, a) => '<tr><td>' + esc(P(name)) + '</td><td>' + g + ' / ' + a + '</td><td><b>' + lvOf(g, a) + '</b></td></tr>', st = done ? strands(s) : [];
    const report = !done ? '' : '<table class="lvt"><tr><th>' + T('영역', 'Category') + '</th><th>' + T('점수', 'Marks') + '</th><th>' + T('수준', 'Level') + '</th></tr>' + used.map(c => rowOf(MS.CATS[c], now[c][0], all[c])).join('') + (st.length > 1 ? '<tr><th colspan="3">' + T('갈래별', 'By strand') + '</th></tr>' + st.map(x => rowOf(x[0], x[1], x[2])).join('') : '') + '</table><p class="muted small">' + T('3 = 온타리오 기준 · R = 아직 수준 1 아래', '3 = provincial standard · R = below Level 1') + '</p>';
    const weak = done ? used.map(c => [MS.CATS[c], now[c][0] / all[c]]).concat(st.length > 1 ? st.map(x => [x[0], x[1] / x[2]]) : []).filter(x => x[1] < 0.7).map(x => x[0]) : [];
    const allAi = () => (!set.key || !jobs.length ? '' : '<p><button class="primary" id="aiall"' + (Object.values(run).includes('wait') ? ' disabled' : '') + '>🤖 ' + T('풀이 문제 모두 AI 선생님에게 채점 받기', 'Mark all written problems with the AI teacher') + '</button></p>');
    const banner = w ? '' : s.state === 'mark' ? '<section class="card explain"><b>✍️ ' + (s.auto && auto.some(Boolean) ? T('1차 채점을 확인하고 마무리해요', 'Check the first marking and finish') : T('이제 풀이를 스스로 채점해요', 'Now mark your written work')) + '</b>' + firstBox() + allAi() + '<p>' + (p.eqao ? T('모두 자동으로 채점했어요. 틀린 문제의 풀이를 보고 맨 아래 “채점 끝내기”를 누르세요.', 'Everything is already marked. Read the solutions, then press “Finish marking” at the bottom.') : !p.mc.length ? T('모범 풀이와 견주어 내 답에 있는 것을 채점 기준에 표시하고, 맨 아래 “채점 끝내기”를 누르세요. 사고와 의사소통은 수준 1~4로 매겨요. 부모님이 채점해 주셔도 좋아요.', 'Compare with the model solution, tick what your answer shows, then press “Finish marking” at the bottom. Thinking and Communication are marked with Levels 1–4. A parent can mark it too.') : T('객관식은 벌써 채점했어요. 단답형은 자동 채점을 확인하고, 풀이 문제는 채점 기준에 표시한 뒤 맨 아래 “채점 끝내기”를 누르세요. 사고와 의사소통은 수준 1~4로 매겨요. 부모님이 채점해 주셔도 좋아요.', 'Multiple choice is already marked. Check the automatic marks for short answers, tick the marking guide under each solution, then press “Finish marking” at the bottom. Thinking and Communication are marked with Levels 1–4. A parent can mark it too.')) + '</p></section>' :
      '<section class="card center">' + A.trophy(pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0) + '<p class="score">' + pct + '%</p><p>' + sums(now)[0] + ' / ' + sum + ' · ' + (lv ? T('온타리오 성취 수준 ', 'Ontario achievement level ') + '<b>' + lv + '</b>' + (lv === 3 ? T(' (주 기준)', ' (provincial standard)') : '') : T('아직 수준 1(50%)에 닿지 못했어요. 개념을 다시 보고 도전해 봐요.', 'Below Level 1 (50%) for now. Review the ideas and try again.')) + '</p>' + (weak.length ? '<p class="muted">' + T('더 연습할 영역', 'Practise more') + ': ' + weak.map(c => esc(P(c))).join(', ') + '</p>' : '') + (s.auto && auto.some(Boolean) ? '<p class="muted">🤖 ' + T('앱 1차 채점 ', 'First marking by the app ') + s.first + ' / ' + sum + T(' → 확인한 뒤 ', ' → after checking ') + sums(now)[0] + ' / ' + sum + '</p>' : '') + report + '<div class="actions mid"><button class="primary" id="pagain">' + (s.spec.n === null ? T('새 문제로 다시', 'New questions') : T('같은 시험 다시 풀기', 'Retake this test')) + '</button><a class="btn" href="' + s.back + '">' + T('돌아가기', 'Back') + '</a></div></section>';
    app.innerHTML = '<div class="top ptop"><button id="pquit" aria-label="' + T('나가기', 'Quit') + '">✕</button><button id="plang">🌐 ' + (s.lang === 'en' ? '한국어' : 'English') + '</button><button id="pprint">🖨️ ' + T('인쇄', 'Print') + '</button>' + (w ? '<b id="clock">' + clock(s) + '</b>' : '<span></span>') + '</div>' + banner +
      '<article class="paper' + (w ? '' : ' marked') + '" lang="' + s.lang + '">' + PL(() => '<div class="xh"><div><h2>' + esc(P(s.title)) + '</h2><p>' + T('시간', 'Time') + ': ' + p.minutes + T('분', ' minutes') + ' · ' + T('전체 ', 'Total: ') + sum + T('점', ' marks') + '</p></div><div class="nm"><p>' + T('이름', 'Name') + ': <u>' + esc(db.users[db.cur].name) + '</u></p><p>' + T('날짜', 'Date') + ': <u>' + today() + '</u></p></div></div>') + table +
      PL(() => (covers.length > 1 ? '<p class="cover"><b>' + T('시험 범위', 'Units covered') + ':</b> ' + covers.map(u => esc(P(u.title))).join(', ') + '</p>' : '') + '<ul class="rules">' + (p.long.length ? '<li>' + T('풀이 문제는 과정을 모두 쓰세요. 답만 쓰면 점수를 다 받을 수 없습니다.', 'Show all your work in full-solution questions. An answer alone does not earn full marks.') + '</li><li>' + T('적용(A)은 한 단계에 1점, 사고(T)와 의사소통(C)은 성취 수준 1~4로 채점합니다.', 'Application (A) earns 1 mark per step. Thinking (T) and Communication (C) are marked with Levels 1–4.') + '</li>' : '') + '<li>' + T('종이에 풀어도 됩니다. 채점할 때 종이를 보고 표시하세요.', 'You may work on paper and use it when you mark.') + '</li></ul>' + (sheet.length ? '<details class="sheetf"><summary>📐 ' + T('공식표', 'Formula sheet') + '</summary><ul>' + sheet.map(f => '<li>' + fmt(f) + '</li>').join('') + '</ul></details>' : '')) +
      mcHtml + saHtml + bodyHtml +
      '<p class="end">— ' + PL(() => T('시험 끝. 다시 한번 살펴보세요', 'End of test. Check your work')) + ' —</p></article><div class="actions">' + (w ? '<button class="primary grow" id="phand">' + T('제출하기', 'Submit') + '</button>' : done ? '' : '<button class="primary grow" id="pdone">' + T('채점 끝내기', 'Finish marking') + '</button>') + '</div>';
    const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
    const each = (sel, f) => app.querySelectorAll(sel).forEach(f);
    const recount = () => { const o = tally(s); used.forEach(c => { document.getElementById('k' + c).textContent = o[c][0]; }); document.getElementById('ksum').textContent = sums(o)[0]; saveDraft(); };
    const show = i => { const box = app.querySelector('[data-lv="' + i + '"]'), v = partGot(s, parts[i], i); if (box) box.querySelectorAll('button').forEach(x => x.classList.toggle('on', +x.dataset.to === v)); };
    /* 답을 고를 때 화면을 새로 그리지 않아 쓰던 글이 그대로 남음 */
    each('[data-mc]', b => { b.onclick = () => { const [i, k] = b.dataset.mc.split('.').map(Number); s.mc[i] = s.mc[i] === k ? null : k; b.parentNode.querySelectorAll('button').forEach((x, j) => x.classList.toggle('sel', s.mc[i] === j)); saveDraft(); }; });
    each('[data-text]', b => { const fit = () => { if (b.tagName === 'TEXTAREA' && b.scrollHeight > b.clientHeight + 4) b.style.height = Math.ceil(b.scrollHeight / 32) * 32 + 'px'; }; b.oninput = () => { s.text[b.dataset.text] = b.value; fit(); app.querySelector('[data-seen="' + b.dataset.text + '"]').innerHTML = pretty(b.value); }; b.onchange = saveDraft; if (b.value) fit(); });
    each('[data-pt]', b => { b.onchange = () => { const [i, j] = b.dataset.pt.split('.').map(Number); s.pts[i][j] = b.checked; s.lvl[i] = null; show(i); recount(); }; });
    each('[data-lv] button', b => { b.onclick = () => { const i = +b.parentNode.dataset.lv; s.lvl[i] = +b.dataset.to; show(i); recount(); }; });
    each('[data-sa]', b => { b.onchange = () => { s.sa[+b.dataset.sa] = b.checked; recount(); }; });
    const touch = matchMedia('(pointer: coarse)').matches, key = k => '<kbd>' + k + '</kbd>', ctrl = /Mac/.test(navigator.platform) ? '⌘' : 'Ctrl';
    const aiNote = (b, ok, text) => {
      const box = b.closest('.ai').querySelector('.aibox'), blank = /\[(화면에 쓰지|Not typed)/.test(text);
      const paste = touch ? T('입력칸을 <b>길게 눌러 “붙여넣기”</b>를 고르고 <b>보내기</b>를 눌러요.', '<b>Press and hold</b> the message box, choose <b>Paste</b>, then tap <b>Send</b>.') : T('입력칸을 누르고 ' + key(ctrl) + ' + ' + key('V') + ' 로 붙여넣은 다음 ' + key('Enter') + ' 를 눌러요.', 'Click the message box, press ' + key(ctrl) + ' + ' + key('V') + ' to paste, then press ' + key('Enter') + '.');
      box.innerHTML = '<p><b>' + (ok ? '✅ ' + T('채점을 부탁하는 글을 복사했어요. 이제 이렇게 하세요.', 'The marking request is copied. Now do this.') : '⚠️ ' + T('자동으로 복사하지 못했어요. 맨 아래 글을 직접 복사한 다음 이렇게 하세요.', 'Could not copy automatically. Copy the text at the bottom yourself, then do this.')) + '</b></p><ol>' +
        '<li>' + T('아래 버튼으로 Gemini를 열어요. 빈 대화창이 나와요.', 'Open Gemini with the button below. An empty chat appears.') + '</li><li>' + paste + '</li>' +
        (blank ? '<li>' + T('화면에 쓰지 않은 답이 있어요. 종이에 푼 사진도 함께 올려요.', 'Some answers are not typed. Attach a photo of your work on paper too.') + '</li>' : '') +
        '<li>' + (s.state === 'mark' ? T('채점이 나오면 여기로 돌아와 위의 기준에 직접 표시해요.', 'When the feedback appears, come back here and tick the marking guide above yourself.') : T('채점이 나오면 읽고 내 답과 견주어 봐요.', 'When the feedback appears, compare it with your answer.')) + '</li></ol>' +
        '<p><a class="btn go" href="' + MS.AI_URL + '" target="_blank" rel="noopener noreferrer">' + (touch ? T('Gemini 열기 (열리면 직접 붙여넣기)', 'Open Gemini (then paste it yourself)') : T('Gemini 열기 (열리면 ' + ctrl + '+V)', 'Open Gemini (then press ' + ctrl + '+V)')) + '</a></p>' +
        '<small>' + T('AI도 틀릴 수 있으니 점수는 참고만 하세요. ChatGPT나 Claude에 붙여넣어도 돼요. 이름 같은 개인정보는 쓰지 마세요. Gemini는 나이 제한이 있어요(만 13세 이상, 나라마다 달라요). 열리지 않으면 부모님께 부탁하세요.', 'AI can be wrong, so treat its score as a guide only. ChatGPT or Claude work too. Do not add your name or other personal details. Gemini has an age limit (13 or older, varies by country). If it does not open for you, ask a parent.') + '</small>' +
        '<details' + (ok ? '' : ' open') + '><summary>' + T('복사한 글 보기', 'See the text') + '</summary><pre tabindex="0">' + esc(text) + '</pre></details>';
      /* 그사이 다른 것을 복사했을 수 있으니 열 때 한 번 더 복사 */
      if (ok) box.querySelector('.go').onclick = () => { copyText(text); };
      box.scrollIntoView({ block: 'nearest' });
    };
    each('[data-ai]', b => { b.onclick = () => {
      const text = asks[+b.dataset.ai](), ok = copyText(text);
      if (ok) { aiNote(b, true, text); return; }
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(() => true, () => false).then(done => { aiNote(b, done, text); });
    }; });
    const markAi = async ({ q, first }) => {
      const r = aiRuns.get(s) || {}; if (r[first] === 'wait') return; aiRuns.set(s, r); r[first] = 'wait'; redraw(s);
      try {
        const o = await MS.aiGrade(q, q.parts.map((_, j) => s.text['l' + (first + j)]), s.lang, home);
        s.ai = s.ai || {}; s.aiNote = s.aiNote || {}; s.aiNote[first] = { good: o.good, fix: o.fix, next: o.next };
        o.parts.forEach((v, j) => { const at = first + j; if (!v) return; s.ai[at] = v; if (s.state === 'mark') { s.pts[at] = v.items.map(x => x.met); s.lvl[at] = q.parts[j].cat === 'A' ? null : v.level; } });
        delete r[first]; if (session === s) saveDraft();
      } catch (e) { r[first] = WHY[e.why] ? e.why : 'bad'; }
      redraw(s);
    };
    each('[data-key]', b => { b.onclick = () => markAi(jobs[+b.dataset.key]); });
    /* 한꺼번에 몰리지 않게 둘씩. 키나 잔액이 문제면 나머지는 보내지 않음 */
    on('aiall', () => { const todo = jobs.filter(j => !(s.aiNote && s.aiNote[j.first])), list = todo.length ? todo : jobs.slice(); const next = async () => { while (list.length && session === s && s.state === 'mark') { const j = list.shift(); await markAi(j); if (/^(key|credit|net)$/.test((aiRuns.get(s) || {})[j.first])) list.length = 0; } }; next(); next(); });
    on('plang', () => turnPaper(s.lang === 'en' ? 'ko' : 'en'));
    on('pprint', () => window.print());
    on('pquit', () => { saveDraft(); go(s.back); });
    on('phand', () => { const blank = s.mc.filter(v => v === null).length + p.sa.filter((_, i) => !(s.text['s' + i] || '').trim()).length + parts.filter((_, i) => !(s.text['l' + i] || '').trim()).length; if (blank && !confirm(T('화면에 답을 쓰지 않은 문제가 ' + blank + '개 있어요. 종이에 풀었다면 괜찮아요. 제출할까요?', blank + ' questions have no answer on screen. That is fine if you used paper. Submit?'))) return; handIn(); });
    on('pdone', closePaper);
    on('pagain', () => startPaper(s.spec, s.back));
  }

  function mock() {
    const list = groups(gradeTab).map(c => { const ids = c.units.map(x => x.u.id), g = gradeTab === 7 ? 6 : gradeTab; return { c, ids, base: { ids, g, course: isOn() ? c.code || '' : '', code: (isOn() ? 'ON|' + (c.code || c.name.en) : gradeTab + '|' + c.name.ko), name: isOn() ? c.name : MS.L(gname(gradeTab) + ' ' + c.name.ko, 'Grade ' + (gradeTab + 6) + ' ' + c.name.en) } }; });
    const row = (i, spec, extra) => '<div class="xrow" data-spec="' + i + '|' + spec.type + '"><h5>' + ({ mid: '📝 ', final: '🎓 ' })[spec.type] + esc(P(typeName(spec))) + '</h5><small>' + extra + ' · ' + about(spec.type, spec.g, spec.course) + '</small><div class="sets">' + forms(spec) + '</div></div>';
    app.innerHTML = '<section class="hero">' + A.raccoon('think') + '<div><div class="bubble">' + T('학교 시험처럼! 단원 시험 → 중간고사 → 기말고사', 'Like school: unit tests → midterm → final') + '</div></div></section>' + gradeTabs() +
      list.map((x, i) => { const n = x.ids.length, half = MS.examUnits('mid', x.ids).length;
        return '<section class="card"><h4 class="center">' + ['💯', '🌸', '🍁', '❄️'][i % 4] + ' ' + esc(P(x.c.name)) + '</h4><details class="xunits"><summary>📄 ' + T('단원 시험', 'Unit tests') + ' (' + n + ')</summary><small>' + about('unit', x.base.g) + '</small>' + x.c.units.map(({ u }) => '<div class="xunit" data-unit="' + u.id + '" data-course="' + x.base.course + '"><b>' + esc(P(u.title)) + '</b><div class="sets">' + forms(unitSpec(u.id, '', x.base.course)) + '</div></div>').join('') + '</details>' +
          row(i, Object.assign({ type: 'mid' }, x.base), T('앞의 단원 ' + half + '개', 'First ' + half + ' units')) + row(i, Object.assign({ type: 'final' }, x.base), T('전체 단원 ' + n + '개', 'All ' + n + ' units')) + (RULE(x.base.g) ? '<p class="muted small">' + RULE(x.base.g) + '</p>' : '') + '</section>'; }).join('');
    onGrade(mock); resumeBox('#/mock');
    app.querySelectorAll('.xrow [data-paper]').forEach(b => b.onclick = () => { const [i, type] = b.closest('[data-spec]').dataset.spec.split('|'); startPaper(Object.assign({ type, n: b.dataset.paper === '' ? null : +b.dataset.paper }, list[+i].base), '#/mock'); });
    app.querySelectorAll('.xunit [data-paper]').forEach(b => b.onclick = () => startPaper(unitSpec(b.closest('[data-unit]').dataset.unit, b.dataset.paper, b.closest('[data-unit]').dataset.course), '#/mock'));
  }

  function wrong() {
    const w = me().wrong;
    app.innerHTML = '<section class="hero">' + A.raccoon(w.length ? 'think' : 'cheer') + '<div><div class="bubble">' + (w.length ? T('틀린 문제 ' + w.length + '개! 비슷한 문제를 맞히면 사라져요.', w.length + ' to review. Solve a similar one to clear it.') : T('틀린 문제가 없어요. 최고!', 'Nothing to review. Amazing!')) + '</div>' + (w.length ? '<div class="actions"><button class="primary" id="like">👯 ' + T('비슷한 문제로 복습', 'Practise similar ones') + '</button><button id="retry">' + T('틀린 문제 그대로', 'Same questions') + '</button></div>' : '') + '</div></section>' +
      w.map(q => '<section class="card row">' + A.icon(q.unit, 'icon small') + '<div><small>' + esc(P(unit(q.unit).title)) + ' · ' + T(...LEVELS[q.level]) + '</small><p>' + fmt(q.q) + '</p></div></section>').join('');
    const host = app.querySelector('#like') && app.querySelector('#like').parentNode;
    if (host) {
      const ai = forMe();
      host.insertAdjacentHTML('afterend', '<section class="card"><h4>👨‍👩‍👧 ' + T('부모님과 AI 문제 만들기', 'AI questions with a parent') + '</h4><p>' + T('부모님이 부모님 화면에서 내 오답과 비슷한 문제를 만들어 주시면 여기에서 풀 수 있어요.', 'A parent makes questions like your mistakes on the parent page, and you solve them here.') + '</p><div class="actions"><a class="btn" id="parent" href="tools/parent.html">🔑 ' + T('부모님 화면 열기', 'Open the parent page') + '</a>' + (ai.length ? '<button class="primary" id="aiplay">🤖 ' + T('AI 비슷한 문제 ' + ai.length + '개', ai.length + ' AI questions') + '</button>' : '') + '</div><details><summary>' + T('부모님이 다른 기기를 쓰실 때', 'If your parent uses another device') + '</summary><p><button id="export">📤 ' + T('오답 파일 저장', 'Save mistakes file') + '</button></p><p><label>📥 ' + T('AI 문제 파일 불러오기', 'Load AI question file') + ' <input type="file" id="aifile" accept=".json"></label></p></details></section>');
      document.getElementById('aifile').onchange = e => { const f = e.target.files[0]; if (f) f.text().then(t => { const add = JSON.parse(t).filter(goodAi).slice(0, 100); me().ai = (me().ai || []).filter(a => !add.some(b => b.q.ko === a.q.ko)).concat(add).slice(-200); save(); route(); }).catch(() => alert(T('파일을 읽을 수 없어요.', 'Could not read the file.'))); };
      document.getElementById('export').onclick = exportWrong;
      const aiBtn = document.getElementById('aiplay');
      if (aiBtn) aiBtn.onclick = () => { const get = () => MS.shuffle(forMe()).slice(0, 10).map(q => Object.assign(fromBank(q), { unit: q.unit, level: q.level, src: q.from })); start(get(), { title: MS.L('AI 비슷한 문제', 'AI similar questions'), back: '#/wrong' }); };
    }
    const like = document.getElementById('like');
    if (like) like.onclick = () => { const get = () => similarSet(MS.shuffle(me().wrong).slice(0, 10)); start(get(), { title: MS.L('비슷한 문제 복습', 'Similar questions'), back: '#/wrong' }); };
    const b = document.getElementById('retry');
    if (b) b.onclick = () => start(MS.shuffle(w).slice(0, 10), { title: MS.L('오답 복습', 'Review'), back: '#/wrong' });
  }

  /* 채점 설정 (부모님): 1 앱 채점은 늘 켜짐, 2 부모 API 키, 3 복사해서 붙여넣기 */
  const aiCard = () => {
    const s = MS.aiSet(), step = (n, t, x) => '<div class="way"><b class="num">' + n + '</b><div class="grow"><b>' + t + '</b>' + x + '</div></div>', link = (u, t) => '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + t + '</a>';
    return '<section class="card" id="marking"><h4>🧑‍🏫 ' + T('채점 설정 (부모님)', 'Marking settings (for parents)') + '</h4>' +
      step(1, T('앱이 채점', 'The app marks'), '<p>' + T('늘 켜져 있어요. 제출하면 앱이 채점 기준으로 먼저 채점해요. 돈이 들지 않아요.', 'Always on. The app marks with the guide as soon as the test is submitted. Free.') + '</p>') +
      step(2, T('AI 선생님이 앱 안에서 채점 (부모 API 키, 선택)', 'An AI teacher marks inside the app (parent’s API key, optional)'), (s.key ?
        '<p>✅ ' + T('켜졌어요. 저장된 키: ', 'On. Saved key: ') + '<code>····' + esc(s.key.slice(-4)) + '</code> <button id="aikeyoff">' + T('키 지우기', 'Delete key') + '</button></p><p><label>' + T('AI 모델', 'AI model') + ' <select id="aimodel">' + MS.AI_MODELS.map(m => '<option value="' + m[0] + '"' + (m[0] === s.model ? ' selected' : '') + '>' + esc(P(m[1])) + '</option>').join('') + '</select></label></p>' :
        '<p>' + T('처음에는 꺼져 있어요. Claude API 키를 넣으면 시험지에 “AI 선생님에게 채점 받기”가 생겨요.', 'Off by default. Add a Claude API key and “Mark with the AI teacher” appears on test papers.') + '</p><form id="aikeyform" class="keyrow"><input id="aikey" type="password" autocomplete="off" spellcheck="false" maxlength="300" placeholder="sk-ant-…" aria-label="' + T('Claude API 키', 'Claude API key') + '"><button class="primary">' + T('확인하고 저장', 'Check and save') + '</button></form>') +
        '<p id="aimsg" role="status"></p><details' + (s.key ? '' : ' open') + '><summary>' + T('넣기 전에 꼭 읽어 주세요', 'Please read before adding a key') + '</summary><ul>' +
        '<li>' + T('만 18세 이상인 부모님의 계정으로 만든 키를 넣어 주세요. ', 'Use a key from the account of a parent aged 18 or older. ') + link('https://platform.claude.com/docs/en/get-api-key', T('키 만드는 방법', 'How to get a key')) + '</li>' +
        '<li>' + T('채점할 때마다 부모님 계정에 요금이 나와요. 문제 하나에 미국 돈 5~10센트쯤으로 어림했고, 실제 금액은 Claude Console에서 확인하세요.', 'Each marking is billed to the parent’s account. Our rough estimate is 5 to 10 US cents per problem. See the Claude Console for the real amount.') + '</li>' +
        '<li>' + T('키는 이 브라우저에만 저장돼요. 이 기기를 쓰는 사람은 키를 꺼내 볼 수도 있으니, 이 앱에만 쓰는 키를 따로 만들고 사용 한도와 만료일을 정해 두세요. 여러 사람이 쓰는 컴퓨터에는 넣지 마세요.', 'The key is saved only in this browser. Someone using this device could still find it, so make a separate key for this app with a spending limit and an expiry date. Do not add it on a shared computer.') + '</li>' +
        '<li>' + T('문제, 채점 기준, 아이가 쓴 답을 Anthropic에 보내요. 이름과 학습 기록은 보내지 않아요. 아이에게 답칸에 개인정보를 쓰지 말라고 알려 주세요. 보낸 내용은 Anthropic에 30일 동안 보관될 수 있어요.', 'The problem, marking guide and your child’s answer are sent to Anthropic. The name and study records are not. Tell your child not to type personal details in answers. Anthropic may keep what is sent for 30 days.') + '</li>' +
        '<li>' + T('사람이 아닌 AI가 채점해서 틀릴 수 있어요. 가끔 함께 확인해 주세요.', 'An AI marks, not a person, and it can be wrong. Please check it together now and then.') + '</li></ul></details>') +
      step(3, T('복사해서 붙여넣기', 'Copy and paste'), '<p>' + T('1번의 점수가 애매한 문제만 확인할 때 써요. 브라우저의 Gemini 같은 AI에 아이가 직접 붙여넣어 채점받아요. API 키도 돈도 들지 않아요.', 'For checking problems where the score from 1 is unclear. Your child pastes the request into an AI such as Gemini in the browser. No API key and no cost.') + '</p><label class="sw"><input type="checkbox" id="aipaste"' + (s.paste ? ' checked' : '') + '> ' + T('시험지에 이 버튼 보이기', 'Show this button on test papers') + '</label>') + '</section>';
  };
  function aiCardOn() {
    const $ = id => document.getElementById(id), again = text => { const e = $('marking'); if (!e) return; e.outerHTML = aiCard(); aiCardOn(); $('aimsg').textContent = text || ''; }, full = T('이 브라우저에 저장할 수 없어요. 시크릿 창이 아닌지 확인해 주세요.', 'This browser cannot save it. Check that this is not a private window.');
    $('aipaste').onchange = e => { if (!MS.aiSave({ paste: e.target.checked })) $('aimsg').textContent = full; };
    if ($('aimodel')) $('aimodel').onchange = e => MS.aiSave({ model: e.target.value });
    if ($('aikeyoff')) $('aikeyoff').onclick = () => { MS.aiSave({ key: '' }); again(T('이 기기에서 키를 지웠어요. 더 쓰지 않을 키는 Claude Console에서도 삭제하세요.', 'Key deleted from this device. If you no longer need it, delete it in the Claude Console too.')); };
    if ($('aikeyform')) $('aikeyform').onsubmit = async e => {
      e.preventDefault(); const key = $('aikey').value.trim(), b = e.target.querySelector('button');
      if (!/^sk-ant-[\x21-\x7e]+$/.test(key)) { $('aimsg').textContent = T('Claude API 키는 sk-ant- 로 시작해요. 다시 확인해 주세요.', 'A Claude API key starts with sk-ant-. Please check it.'); return; }
      b.disabled = true; $('aimsg').textContent = T('키를 확인하고 있어요…', 'Checking the key…');
      let why = ''; try { await MS.aiCheck(key, MS.aiSet().model); } catch (x) { why = x.why || 'bad'; }
      if (!$('aikeyform')) return;
      if (why) { b.disabled = false; $('aimsg').textContent = '⚠️ ' + (why === 'key' ? T('이 키를 쓸 수 없어요. 키가 맞는지, 계정에서 브라우저 사용을 막지 않았는지 확인해 주세요.', 'This key does not work. Check the key, and that the account allows use from a browser.') : why === 'net' ? T('인터넷에 연결되지 않아 확인하지 못했어요.', 'Could not check the key. Is the internet connected?') : T('지금은 키를 확인하지 못했어요. 잠시 뒤에 다시 해 주세요.', 'Could not check the key right now. Try again in a moment.')) + ' ' + T('저장하지 않았어요.', 'It was not saved.'); return; }
      again(MS.aiSave({ key }) ? T('키를 확인하고 저장했어요.', 'Key checked and saved.') : full);
    };
  }

  function progress() {
    const d = me();
    const week = Array.from({ length: 7 }, (_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return { n: d.days[x.getFullYear() + '-' + (x.getMonth() + 1) + '-' + x.getDate()] || 0, l: (x.getMonth() + 1) + '/' + x.getDate() }; });
    const LG = MS.logArt, t = totals(), x = xp(), lv = Math.floor(x / 200) + 1, left = 200 - x % 200, won = Object.keys(d.stats).filter(mastered).length, got = badges(), have = got.filter(b => b[2] >= b[3]).length;
    const now = new Date(), y = now.getFullYear(), m = now.getMonth(), size = new Date(y, m + 1, 0).getDate(), first = new Date(y, m, 1).getDay(), on = i => d.days[y + '-' + (m + 1) + '-' + i] || 0;
    const month = Array.from({ length: size }, (_, i) => on(i + 1)), names = db.lang === 'ko' ? ['일', '월', '화', '수', '목', '금', '토'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const tile = (k, bg, v, n) => '<div>' + LG.sign(k, bg) + '<b>' + v + '</b><small>' + n + '</small></div>', asked = n => T(n + '문제', n + (n === 1 ? ' question' : ' questions'));
    app.innerHTML = '<section class="card log"><h3>' + LG.ico('book') + T(esc(db.users[db.cur].name) + '의 모험 일지', esc(db.users[db.cur].name) + '’s adventure log') + '</h3>' + LG.trail(ava(db.cur), (x % 200) / 200, lv) +
      '<p class="lvl"><b>Lv.' + lv + '</b><span class="bar"><i style="width:' + (x % 200) / 2 + '%"></i></span><small>' + T('다음 레벨까지 ' + left + ' XP', left + ' XP to go') + '</small></p>' +
      '<div class="tiles">' + tile('book', '#dcecff', t.n, T('푼 문제', 'Questions')) + tile('target', '#ffe0e5', t.n ? Math.round(100 * t.r / t.n) + '%' : '—', T('정답률', 'Correct')) + tile('flame', '#ffe5d3', streak() + T('일', ''), T('연속 공부', 'Day streak')) + tile('star', '#fff1c2', won, T('모은 별', 'Stars')) + '</div>' +
      '<details class="who"><summary>' + LG.ico('palette') + T('내 동물과 이름 바꾸기', 'Change my animal and name') + '</summary><div class="avatars">' + A.AVATARS.map(([, k, e], i) => '<button data-ava="' + i + '" title="' + T(k, e) + '" aria-label="' + T(k, e) + '" class="' + (ava(db.cur) === i ? 'on' : '') + '">' + A.avatar(i) + '<small>' + T(k, e) + '</small></button>').join('') + '</div><p class="center"><input id="name" maxlength="30" aria-label="' + T('이름', 'Name') + '" value="' + esc(db.users[db.cur].name) + '"> <button id="rename">' + T('저장', 'Save') + '</button></p></details></section>' +
      '<section class="card"><h4>' + LG.ico('tulip') + T('일주일 꽃밭', 'My week garden') + '</h4><div class="garden">' + week.map((w, i) => '<div class="' + (i === 6 ? 'now' : '') + '" title="' + w.l + ' · ' + asked(w.n) + '"><b>' + w.n + '</b>' + LG.pot(w.n, i) + '<small>' + (i === 6 ? T('오늘', 'Today') : w.l) + '</small></div>').join('') + '</div><p class="muted small center">' + T('문제를 풀면 자라요. 하루 20문제면 활짝 웃는 꽃!', 'Questions make it grow. 20 in a day gives a smiling flower!') + '</p></section>' +
      '<section class="card"><h4>' + LG.ico('paw') + T((m + 1) + '월 발자국 달력', now.toLocaleString('en', { month: 'long' }) + ' stamps') + ' <small class="muted">' + T(month.filter(Boolean).length + '일 공부했어요', month.filter(Boolean).length + ' days studied') + '</small></h4><div class="cal">' + names.map(n => '<em>' + n + '</em>').join('') + '<span class="gap"></span>'.repeat(first) + month.map((n, i) => '<span class="' + (i + 1 === now.getDate() ? 'now' : '') + '" title="' + asked(n) + '"><small>' + (i + 1) + '</small>' + (n ? LG.stamp(n >= 20) : '') + '</span>').join('') + '</div></section>' +
      '<section class="card"><h4>' + LG.ico('medal') + T('메달', 'Medals') + ' <small class="muted">' + have + ' / ' + got.length + '</small></h4><div class="badges">' + got.map(([k, n, v, goal]) => { const ok = v >= goal; return '<div class="' + (ok ? 'on' : '') + '">' + LG.medal(k, ok) + '<b>' + n + '</b>' + (ok ? '<small>' + T('받았어요!', 'Earned!') + '</small>' : '<span class="bar"><i style="width:' + Math.round(100 * v / goal) + '%"></i></span><small>' + v + ' / ' + goal + '</small>') + '</div>'; }).join('') + '</div></section>' +
      '<section class="card"><h4>' + LG.ico('map') + T('단원별 기록', 'By unit') + '</h4>' + gradeTabs() + '<div class="ulog">' + tabUnits(gradeTab).map(u => '<div class="row">' + A.icon(u.id, 'icon small') + '<div class="grow"><b>' + esc(P(u.title)) + '</b> <span class="stars">' + stars(u.id) + '</span>' + [0, 1, 2].map(l => { const s = d.stats[u.id + ':' + l], v = s ? Math.round(100 * s.right / s.total) : 0; return '<div class="meter"><small>' + T(...LEVELS[l]) + '</small><span class="bar l' + l + '"><i style="width:' + v + '%"></i></span><small>' + (s ? v + '%' : '—') + '</small></div>'; }).join('') + '</div></div>').join('') + '</div></section>' +
      '<section class="card"><h4>' + LG.ico('cup') + T('실전 시험 기록', 'Exam history') + '</h4>' + (d.tests.length ? '<div class="cups">' + d.tests.slice(0, 20).map(e => { const v = e.total ? Math.round(100 * e.right / e.total) : 0; return '<div>' + LG.cup(v) + '<div class="grow"><b>' + (e.grade ? gname(e.grade) : '🍁') + (e.name ? ' ' + esc(P(e.name)) : '') + '</b><span class="bar"><i style="width:' + v + '%"></i></span><small>' + e.date + (e.first === undefined ? '' : ' · ' + T('앱 1차 ', 'app ') + e.first) + ' · ' + e.right + '/' + e.total + '</small></div><strong>' + v + '%</strong></div>'; }).join('') + '</div>' : '<div class="say">' + A.raccoon('think') + '<p class="bubble">' + T('아직 시험 기록이 없어요. 첫 트로피에 도전해 볼까요?', 'No exams yet. Ready to try for your first trophy?') + '</p></div>') + '</section>' + aiCard() + '<p><button id="reset">' + T('이 학생의 기록 지우기', 'Reset this student’s data') + '</button></p>';
    onGrade(progress);
    app.querySelectorAll('[data-ava]').forEach(b => b.onclick = () => { db.users[db.cur].avatar = +b.dataset.ava; save(); route(); });
    document.getElementById('rename').onclick = () => { const v = document.getElementById('name').value.trim(); if (v) { db.users[db.cur].name = v; save(); route(); } };
    aiCardOn();
    document.getElementById('reset').onclick = () => { if (confirm(T('정말 지울까요?', 'Delete all records?'))) { db.users[db.cur].data = fresh(); save(); route(); } };
  }

  /* 자료실: 공식과 표를 한곳에 모은 메뉴. 표 하나는 #/ref/이름 */
  /* 자료를 보고 돌아오면 찾던 말, 학년, 자리를 그대로 */
  const refAt = { q: '', g: 0, y: 0 };
  function refs(id) {
    const s = MS.ref.sheet(id), R = MS.ref;
    if (s) {
      const us = [...new Set(s.at.map(x => x.split('/')[0]))].map(unit);
      app.innerHTML = '<a class="back" href="#/ref">← ' + T('자료실', 'All formulas and tables') + '</a><section class="card concept sheetpage"><h3>' + s.emo + ' ' + fmt(s.name) + '</h3>' + R.html(s, refKit()) + '</section><section class="card"><h4>📖 ' + T('이 자료를 쓰는 단원', 'Units that use this') + '</h4><p class="reflist">' + us.sort((a, b) => a.grade - b.grade || MS.units.indexOf(a) - MS.units.indexOf(b)).map(u => '<a class="btn" href="#/unit/' + u.id + '">' + esc(P(u.title)) + ' <small class="muted">' + gname(u.grade) + '</small></a>').join('') + '</p></section>';
      R.on(app, refKit()); return;
    }
    const S = R.SHELVES, flat = x => x.toLowerCase().replace(/\s/g, ''), gs = [0, 1, 2, 3, 4, 5, 6, 8];
    const gtext = x => { const a = R.grades(x), k = a.filter(g => g < 7), n = k.length; return [n ? (n > 1 ? T(gname(k[0]) + '~' + gname(k[n - 1]), 'Grades ' + (k[0] + 6) + '–' + (k[n - 1] + 6)) : gname(k[0])) : '', a.includes(8) ? 'AP·IB' : ''].filter(Boolean).join(', '); };
    const tile = x => '<a class="rtile" href="#/ref/' + x.id + '"><i>' + x.emo + '</i><span><b>' + fmt(x.name) + '</b><small>' + gtext(x) + '</small></span></a>', tiles = a => '<div class="rtiles">' + a.map(tile).join('') + '</div>';
    app.innerHTML = '<input type="search" id="refq" class="wide" maxlength="30" value="' + esc(refAt.q) + '" placeholder="🔍 ' + T('찾기: 근의 공식, 부피, 미분…', 'Find: quadratic, volume, derivative…') + '" aria-label="' + T('자료 찾기', 'Find a table') + '">' +
      '<div class="rgrades" role="group" aria-label="' + T('학년', 'Grade') + '">' + gs.map(g => '<button data-rg="' + g + '" aria-pressed="' + (g === refAt.g) + '">' + (g ? gname(g) : T('전체', 'All')) + '</button>').join('') + '</div><div id="reflist"></div>';
    const list = document.getElementById('reflist'), draw = () => {
      const q = refAt.q.trim().toLowerCase().split(/\s+/).filter(Boolean), g = refAt.g, inG = x => !g || R.grades(x).includes(g);
      if (q.length) {
        /* 찾기: 제목에 든 것을 먼저, 내용에만 든 것을 다음에 */
        const all = S.flatMap(s => s.groups.flatMap(c => c.ids)).map(R.sheet).filter(inG), name = x => flat(x.name.ko + '\n' + x.name.en), hit = all.filter(x => q.every(w => name(x).includes(w))), more = all.filter(x => !hit.includes(x) && q.every(w => flat(R.words(x)).includes(w)));
        list.innerHTML = (hit.length ? '<h4 class="rsub">' + T('제목에서 찾음', 'In the title') + ' <small>' + hit.length + '</small></h4>' + tiles(hit) : '') + (more.length ? '<h4 class="rsub">' + T('내용에서 찾음', 'In the text') + ' <small>' + more.length + '</small></h4>' + tiles(more) : '') + (hit.length + more.length ? '' : '<p class="muted center">' + T('찾는 자료가 없어요. 다른 말로 찾거나 학년을 전체로 바꿔 보세요.', 'Nothing found. Try another word or choose All grades.') + '</p>');
        return;
      }
      const shown = S.map((s, k) => ({ s, k, groups: s.groups.map(c => ({ name: c.name, a: c.ids.map(R.sheet).filter(inG) })).filter(c => c.a.length) })).filter(x => x.groups.length);
      list.innerHTML = '<nav class="rjump" aria-label="' + T('갈래 바로가기', 'Jump to a group') + '">' + shown.map(({ s, k }) => '<button data-go="' + k + '" class="sh' + k + '"><i>' + s.emo + '</i>' + esc(P(s.short)) + '</button>').join('') + '</nav>' +
        (g ? '' : '<section class="rshelf tools"><h3>✨ ' + T('수를 넣으면 답이 나와요', 'Type a number, get the answer') + '</h3>' + tiles(['prime', 'trig', 'logtable', 'normal'].map(R.sheet)) + '</section>') +
        shown.map(({ s, k, groups }) => '<section class="rshelf sh' + k + '" id="shelf' + k + '"><h3>' + s.emo + ' ' + esc(P(s.name)) + ' <small>' + groups.reduce((n, c) => n + c.a.length, 0) + '</small></h3>' + groups.map(c => '<h4 class="rsub">' + esc(P(c.name)) + '</h4>' + tiles(c.a)).join('') + '</section>').join('');
      list.querySelectorAll('[data-go]').forEach(b => b.onclick = () => document.getElementById('shelf' + b.dataset.go).scrollIntoView({ block: 'start' }));
    };
    draw();
    document.getElementById('refq').oninput = e => { refAt.q = e.target.value; draw(); };
    app.querySelectorAll('[data-rg]').forEach(b => b.onclick = () => { refAt.g = +b.dataset.rg; app.querySelectorAll('[data-rg]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    list.addEventListener('click', e => { if (e.target.closest('.rtile')) refAt.y = scrollY; });
  }

  function talkOn(id) {
    const b = document.getElementById('talk'); if (!b) return;
    b.onclick = () => { const box = app.querySelector('.tbox'); b.hidden = true; box.hidden = false; const at = slide - unit(id).concept.length, p = at > 0 ? (at === 6 ? deepOf(id) : applyOf(id))[card] : null; MS.talk.open(box, p ? p.talk : MS.talks[id][card], p ? MS.moreFig(p.fig, db.lang) : MS.keyFig(id, card, db.lang), db.lang, T, x => bars(fmt(x))); };
  }
  function route() {
    header();
    MS.talk.stop();
    const [, page, arg] = (location.hash || '#/').split('/');
    if (page !== 'play') { stop(); session = null; }
    ({ unit: () => unitView(arg), ref: () => refs(arg), mock, wrong, progress, play }[page] || home)();
    window.scrollTo(0, page === 'ref' && !arg ? refAt.y : 0); if (page !== 'ref' || !arg) refAt.y = 0;
  }
  /* 그림을 누르면 화면 가득 크게 보기 */
  document.addEventListener('click', e => {
    const big = document.querySelector('.zoom'); if (big) { big.remove(); return; }
    const pic = e.target.closest('svg.pic:not(.trophy)'); if (!pic || pic.closest('button,summary')) return;
    const box = document.createElement('div'); box.className = 'zoom'; box.innerHTML = pic.outerHTML + '<p>' + T('아무 곳이나 누르면 닫혀요', 'Tap anywhere to close') + '</p>'; document.body.appendChild(box);
  });
  /* 앱과 시험지를 함께 바꿈. 시험지 안의 🌐 단추는 문제만 바꿈 */
  document.getElementById('lang').onclick = () => { db.lang = db.paper = shownLang() === 'ko' ? 'en' : 'ko'; if (onPaper()) { turnPaper(db.lang); return; } save(); header(); if (location.hash === '#/play') play(); else route(); };
  gradeTab = db.users[db.cur].grade || 2;
  document.getElementById('user').onchange = e => { db.cur = +e.target.value; gradeTab = db.users[db.cur].grade || 2; save(); stop(); session = null; go('#/'); };
  /* 공식표는 접어 두어도 인쇄에는 항상 나오게: 인쇄하는 동안만 펼침 */
  let folded = [];
  addEventListener('beforeprint', () => { folded = folded.concat([...document.querySelectorAll('.sheetf:not([open])')]); folded.forEach(d => { d.open = true; }); });
  addEventListener('afterprint', () => { folded.forEach(d => { d.open = false; }); folded = []; });
  window.addEventListener('hashchange', route);
  /* 부모님 화면이나 다른 탭에서 바꾼 기록을 덮어쓰지 않게 다시 읽기 */
  window.addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return; try { const s = JSON.parse(e.newValue); if (s && s.users) db = Object.assign(s, { cur: db.cur, lang: db.lang }); } catch (x) { /* ignore */ } });
  window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  route();
})();
