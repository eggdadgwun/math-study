(function () {
  'use strict';
  const MS = window.MS, app = document.getElementById('app');
  const KEY = 'mathstudy.v1';
  const LEVELS = [['초급', 'Beginner'], ['중급', 'Intermediate'], ['상급', 'Advanced']];

  /* ---------- 저장 / storage ---------- */
  const fresh = () => ({ stats: {}, wrong: [], tests: [], days: {} });
  let db = { lang: 'ko', cur: 0, users: [{ name: '학생 1 / Student 1', data: fresh() }, { name: '학생 2 / Student 2', data: fresh() }] };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.users) db = s; } catch (e) { /* 저장소를 못 쓰면 메모리만 사용 */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* ignore */ } };
  const me = () => db.users[db.cur].data;
  const T = (ko, en) => (db.lang === 'ko' ? ko : en);
  const P = v => (v && typeof v === 'object') ? (v[db.lang] || v.ko || v.en || '') : String(v);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

  /* ---------- 수식 표시 / math formatting (입력은 항상 escape) ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = v => {
    let s = esc(P(v));
    s = s.replace(/√\(([^()]*)\)/g, '√<span class="ov">$1</span>');
    s = s.replace(/\^(-?\d+|[a-z])/g, '<sup>$1</sup>');
    s = s.replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>');
    return s.replace(/(^|[\s(=,|>±])-(?=[\d\w√(<])/g, '$1−').replace(/ - /g, ' − ').replace(/\n/g, '<br>');
  };

  /* ---------- 문제 / questions ---------- */
  const unit = id => MS.units.find(u => u.id === id);
  const bank = (id, lv) => (window.AI_QUESTIONS || []).filter(q => q.unit === id && q.level === lv && Array.isArray(q.choices) && q.choices.length === 4);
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
    const i = d.wrong.findIndex(w => w.q.ko === item.q.ko);
    if (ok && i >= 0) d.wrong.splice(i, 1);
    if (!ok && i < 0) d.wrong.unshift(item);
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
    document.getElementById('brand').textContent = T('수학 스터디', 'Math Study');
    document.getElementById('nav').innerHTML = [['#/', T('홈', 'Home')], ['#/mock', T('모의고사', 'Mock Test')], ['#/wrong', T('오답노트', 'Review')], ['#/progress', T('학습현황', 'Progress')]]
      .map(([h, n]) => '<a href="' + h + '"' + ((location.hash || '#/') === h ? ' class="on"' : '') + '>' + n + '</a>').join('');
    const sel = document.getElementById('user');
    sel.innerHTML = db.users.map((u, i) => '<option value="' + i + '"' + (i === db.cur ? ' selected' : '') + '>' + esc(u.name) + '</option>').join('');
    document.getElementById('lang').textContent = db.lang === 'ko' ? 'English' : '한국어';
  }

  function home() {
    const d = me(), count = d.days[today()] || 0;
    app.innerHTML = '<p class="goal">' + T('오늘 푼 문제', 'Solved today') + ': <b>' + count + '</b> / 20</p><div class="bar"><i style="width:' + Math.min(100, count * 5) + '%"></i></div>' +
      [2, 3].map(g => '<h2>' + T('중' + g, 'Grade ' + (g + 6) + ' (중' + g + ')') + '</h2>' + [1, 2].map(term =>
        '<h3>' + T(term + '학기', 'Semester ' + term) + '</h3><div class="grid">' + MS.units.filter(u => u.grade === g && u.term === term).map(u =>
          '<a class="card" href="#/unit/' + u.id + '"><strong>' + esc(P(u.title)) + '</strong><span class="stars">' + [0, 1, 2].map(l => mastered(u.id + ':' + l) ? '★' : '☆').join('') + '</span></a>').join('') + '</div>').join('')).join('');
  }

  function unitView(id) {
    const u = unit(id); if (!u) return home();
    app.innerHTML = '<a href="#/">← ' + T('단원 목록', 'All units') + '</a><h2>' + esc(P(u.title)) + '</h2><h3>' + T('개념설명', 'Concepts') + '</h3>' +
      (u.fig ? MS.figures[u.fig] : '') +
      u.concept.map(c => '<section class="card"><h4>' + fmt(c.h) + '</h4><p>' + fmt(c.p) + '</p>' + (c.ex ? '<div class="ex">' + fmt(c.ex) + '</div>' : '') + '</section>').join('') +
      '<h3>' + T('문제 풀기', 'Practice') + '</h3><div class="grid">' + LEVELS.map((n, l) => {
        const s = me().stats[id + ':' + l], ai = bank(id, l).length;
        return '<button class="card lv" data-level="' + l + '"><strong>' + T(n[0], n[1]) + (mastered(id + ':' + l) ? ' ★' : '') + '</strong><span>' +
          (s ? T('정답률 ', 'Accuracy ') + Math.round(100 * s.right / s.total) + '%' : T('아직 안 풀었어요', 'Not started')) + (ai ? ' · AI ' + ai : '') + '</span></button>';
      }).join('') + '</div>';
    app.querySelectorAll('[data-level]').forEach(b => b.onclick = () => start(makeSet(id, +b.dataset.level, 10), { title: u.title, back: '#/unit/' + id, again: () => makeSet(id, +b.dataset.level, 10) }));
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

  function play() {
    const s = session; if (!s) return go('#/');
    if (s.done) return result();
    const it = s.items[s.i], pickd = s.picks[s.i], test = !!s.minutes, shown = !test && pickd !== null, last = s.i === s.items.length - 1;
    app.innerHTML = '<div class="top"><span>' + esc(P(s.title)) + ' · ' + (s.i + 1) + ' / ' + s.items.length + '</span>' + (test ? '<b id="clock"></b>' : '') + '</div>' +
      '<section class="card q">' + (it.ai ? '<span class="tag">AI</span>' : '') + '<p>' + fmt(it.q) + '</p></section><div class="choices">' +
      it.choices.map((c, k) => {
        let cls = pickd === k ? 'sel' : '';
        if (shown) cls = k === it.answer ? 'good' : pickd === k ? 'bad' : '';
        return '<button class="' + cls + '" data-k="' + k + '"' + (shown ? ' disabled' : '') + '><em>' + 'ABCD'[k] + '</em> ' + fmt(c) + '</button>';
      }).join('') + '</div>' +
      (shown ? '<div class="card explain"><b>' + (pickd === it.answer ? T('정답입니다!', 'Correct!') : T('다시 확인해 보세요.', 'Not quite.')) + '</b><p>' + fmt(it.explain) + '</p></div>' : '') +
      '<div class="actions">' + (test && s.i ? '<button id="prev">' + T('이전', 'Back') + '</button>' : '') +
      (!last ? '<button id="next" class="primary"' + (!test && !shown ? ' disabled' : '') + '>' + T('다음', 'Next') + '</button>' : '') +
      (last || test ? '<button id="fin" class="' + (last ? 'primary' : '') + '"' + (!test && !shown ? ' disabled' : '') + '>' + T(test ? '제출하기' : '결과 보기', test ? 'Submit' : 'See results') + '</button>' : '') + '</div>';
    app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      s.picks[s.i] = +b.dataset.k;
      if (!test) record(it, s.picks[s.i] === it.answer);
      play();
    });
    const on = (id, f) => { const e = document.getElementById(id); if (e) e.onclick = f; };
    on('next', () => { s.i++; play(); });
    on('prev', () => { s.i--; play(); });
    on('fin', () => {
      const blank = s.picks.filter(p => p === null).length;
      if (test && blank && !confirm(T('안 푼 문제가 ' + blank + '개 있어요. 제출할까요?', blank + ' unanswered. Submit anyway?'))) return;
      finish();
    });
  }

  const score = s => s.items.filter((q, i) => s.picks[i] === q.answer).length;
  function finish() {
    stop();
    const s = session; if (!s || s.done) return;
    s.done = true;
    if (s.minutes) {
      s.items.forEach((q, i) => record(q, s.picks[i] === q.answer));
      me().tests.unshift({ date: today(), grade: s.grade, right: score(s), total: s.items.length });
      save();
    }
    result();
  }

  function result() {
    const s = session, r = score(s), pct = Math.round(100 * r / s.items.length);
    app.innerHTML = '<h2>' + T('결과', 'Results') + '</h2><p class="score">' + r + ' / ' + s.items.length + ' <small>' + pct + '%</small></p><p>' +
      (pct >= 80 ? T('아주 잘했어요. 다음 단계에 도전해 보세요.', 'Great work. Try the next level.') : pct >= 50 ? T('좋아요. 틀린 문제를 복습해 봅시다.', 'Good. Review the ones you missed.') : T('개념설명을 다시 읽고 도전해 봐요.', 'Re-read the concepts and try again.')) +
      '</p><div class="actions">' + (s.again ? '<button class="primary" id="again">' + T('새 문제로 다시', 'New questions') + '</button>' : '') + '<a class="btn" href="' + s.back + '">' + T('돌아가기', 'Back') + '</a></div>' +
      s.items.map((q, i) => '<section class="card ' + (s.picks[i] === q.answer ? 'good' : 'bad') + '"><p>' + (i + 1) + '. ' + fmt(q.q) + '</p><p>' + T('내 답', 'Your answer') + ': ' + (s.picks[i] === null ? '—' : fmt(q.choices[s.picks[i]])) + '<br>' + T('정답', 'Answer') + ': ' + fmt(q.choices[q.answer]) + '</p><p class="muted">' + fmt(q.explain) + '</p></section>').join('');
    const a = document.getElementById('again');
    if (a) a.onclick = () => start(s.again(), { title: s.title, back: s.back, again: s.again, minutes: s.minutes, grade: s.grade });
  }

  /* 모의고사: 초급 7, 중급 8, 상급 5 = 20문항 30분 */
  function mockSet(grade, term) {
    const us = MS.shuffle(MS.units.filter(u => u.grade === grade && (!term || u.term === term)));
    const plan = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2];
    const seen = new Set();
    return plan.map((lv, i) => {
      let q, n = 0;
      do q = makeSet(us[i % us.length].id, lv, 1)[0]; while (seen.has(q.q.ko) && ++n < 50);
      seen.add(q.q.ko); return q;
    });
  }
  function mock() {
    app.innerHTML = '<h2>' + T('모의고사', 'Mock Test') + '</h2><p>' + T('20문항 · 30분 · 제출 후에 정답과 해설이 나옵니다.', '20 questions · 30 minutes · answers shown after you submit.') + '</p><div class="grid">' +
      [2, 3].map(g => [1, 2, 0].map(t => '<button class="card lv" data-g="' + g + '" data-t="' + t + '"><strong>' + T('중' + g, 'Grade ' + (g + 6)) + '</strong><span>' + (t ? T(t + '학기', 'Semester ' + t) : T('전 범위', 'Full year')) + '</span></button>').join('')).join('') + '</div>';
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const g = +b.dataset.g, t = +b.dataset.t;
      start(mockSet(g, t), { title: MS.L('중' + g + ' 모의고사', 'Grade ' + (g + 6) + ' Mock Test'), back: '#/mock', again: () => mockSet(g, t), minutes: 30, grade: g });
    });
  }

  function wrong() {
    const w = me().wrong;
    app.innerHTML = '<h2>' + T('오답노트', 'Review') + '</h2>' + (w.length ? '<p>' + T('다시 맞히면 목록에서 사라집니다.', 'Answer correctly to remove an item.') + ' (' + w.length + ')</p><button class="primary" id="retry">' + T('10문제 다시 풀기', 'Retry 10') + '</button>' +
      w.map(q => '<section class="card"><small>' + esc(P(unit(q.unit).title)) + ' · ' + T(...LEVELS[q.level]) + '</small><p>' + fmt(q.q) + '</p></section>').join('') : '<p>' + T('틀린 문제가 없어요.', 'Nothing to review.') + '</p>');
    const b = document.getElementById('retry');
    if (b) b.onclick = () => start(MS.shuffle(w).slice(0, 10), { title: MS.L('오답 복습', 'Review'), back: '#/wrong' });
  }

  function progress() {
    const d = me();
    const rows = MS.units.map(u => '<tr><td>' + T('중', 'G') + (db.lang === 'ko' ? u.grade : u.grade + 6) + ' ' + esc(P(u.title)) + '</td>' + [0, 1, 2].map(l => { const s = d.stats[u.id + ':' + l]; return '<td>' + (s ? Math.round(100 * s.right / s.total) + '% <small>(' + s.total + ')</small>' : '—') + '</td>'; }).join('') + '</tr>').join('');
    app.innerHTML = '<h2>' + T('학습현황', 'Progress') + '</h2><p>' + T('이름', 'Name') + ': <input id="name" maxlength="30" value="' + esc(db.users[db.cur].name) + '"> <button id="rename">' + T('저장', 'Save') + '</button></p>' +
      '<div class="scroll"><table><tr><th>' + T('단원', 'Unit') + '</th>' + LEVELS.map(n => '<th>' + T(...n) + '</th>').join('') + '</tr>' + rows + '</table></div><h3>' + T('모의고사 기록', 'Mock test history') + '</h3>' +
      (d.tests.length ? '<ul>' + d.tests.slice(0, 20).map(t => '<li>' + t.date + ' · ' + T('중' + t.grade, 'Grade ' + (t.grade + 6)) + ' · ' + t.right + '/' + t.total + '</li>').join('') + '</ul>' : '<p>' + T('기록이 없습니다.', 'No tests yet.') + '</p>') +
      '<p><button id="reset">' + T('이 학생의 기록 지우기', 'Reset this student’s data') + '</button></p>';
    document.getElementById('rename').onclick = () => { const v = document.getElementById('name').value.trim(); if (v) { db.users[db.cur].name = v; save(); route(); } };
    document.getElementById('reset').onclick = () => { if (confirm(T('정말 지울까요?', 'Delete all records?'))) { db.users[db.cur].data = fresh(); save(); route(); } };
  }

  function route() {
    header();
    const [, page, arg] = (location.hash || '#/').split('/');
    if (page !== 'play') { stop(); session = null; }
    ({ unit: () => unitView(arg), mock, wrong, progress, play }[page] || home)();
    window.scrollTo(0, 0);
  }
  document.getElementById('lang').onclick = () => { db.lang = db.lang === 'ko' ? 'en' : 'ko'; save(); header(); if (location.hash === '#/play') play(); else route(); };
  document.getElementById('user').onchange = e => { db.cur = +e.target.value; save(); stop(); session = null; go('#/'); };
  window.addEventListener('hashchange', route);
  route();
})();
