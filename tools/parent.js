/* 부모용 생성 페이지. 키는 변수에만 두고 저장하지 않습니다. */
(function () {
  const $ = id => document.getElementById(id);
  const MODEL = 'gemini-3.8-flash';
  const S = { type: 'STRING' }, BI = { type: 'OBJECT', properties: { ko: S, en: S }, required: ['ko', 'en'] };
  const SCHEMA = { type: 'ARRAY', items: { type: 'OBJECT', properties: { q: BI, choices: { type: 'ARRAY', items: BI }, answer: { type: 'INTEGER' }, explain: BI }, required: ['q', 'choices', 'answer', 'explain'] } };
  let made = [];

  async function ask(key, prompt, schema) {
    const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseMimeType: 'application/json', responseSchema: schema } })
    });
    if (!res.ok) throw new Error('Gemini ' + res.status + ': ' + (await res.text()).slice(0, 300));
    const data = await res.json();
    return JSON.parse(data.candidates[0].content.parts.map(p => p.text || '').join(''));
  }

  const ok = q => q.q && q.q.ko && q.q.en && q.explain && q.explain.ko && Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices.map(c => c.ko)).size === 4 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4;

  /* 아이 앱과 같은 브라우저의 기록 / records the student app keeps in this browser */
  const KEY = 'mathstudy.v1';
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY)); return d && Array.isArray(d.users) ? d : null; } catch (e) { return null; } };
  const wrongOf = u => (u.data && u.data.wrong) || [];
  let target = -1; // 만든 문제를 넣을 학생. 파일로 만들었으면 -1

  const db = load(), who = $('who');
  if (db) db.users.forEach((u, i) => who.add(new Option(u.name + ' · 오답 ' + wrongOf(u).length + '개', i, i === db.cur, i === db.cur)));
  else { who.add(new Option('이 브라우저에 기록이 없어요', -1)); $('other').open = true; }

  /* 수식을 보기 좋게. 먼저 escape 한 뒤 태그를 붙임 */
  const fmt = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';')
    .replace(/√\(([^()]*)\)/g, '√<span class="ov">$1</span>')
    .replace(/\^\(([^()]*)\)/g, '<sup>$1</sup>').replace(/\^(-?\d+|[a-z])/g, '<sup>$1</sup>')
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>');

  function show(q) {
    const a = document.createElement('article');
    a.className = 'card';
    a.innerHTML = '<label><input type="checkbox" checked> 이 문제 사용</label><p><b>' + fmt(q.q.ko) + '</b></p>' +
      q.choices.map((c, i) => '<p' + (i === q.answer ? ' class="o">⭕ ' : '>· ') + fmt(c.ko) + '</p>').join('') +
      '<details><summary>해설 보기</summary><p>' + fmt(q.explain.ko) + '</p></details>';
    q.keep = true;
    a.querySelector('input').onchange = e => { q.keep = e.target.checked; };
    $('out').append(a);
  }

  const num = (id, max, def) => Math.min(max, Math.max(1, Math.floor(Number($(id).value)) || def));
  const errors = m => (/Gemini 40[013]/.test(m) ? 'API 키를 확인해 주세요.\n' : /Gemini 429/.test(m) ? '사용 한도를 넘었어요. 잠시 뒤에 개수를 줄여 다시 해 보세요.\n' : /Gemini (404|5)/.test(m) ? 'Google 쪽에서 지금 응답하지 못해요.\n' : /fetch/i.test(m) ? '인터넷 연결을 확인해 주세요.\n' : '') + '오류: ' + m;

  $('go').onclick = async () => {
    const key = $('key').value.trim(), file = $('file').files[0], count = num('count', 5, 2), say = t => { $('status').textContent = t; };
    if (!key) { say('① API 키를 넣어 주세요.'); return; }
    $('go').disabled = true; $('done').hidden = true; $('out').textContent = ''; made = [];
    let err = '';
    try {
      const now = load();
      target = file || !now ? -1 : +who.value;
      const all = file ? JSON.parse(await file.text()) : target >= 0 ? wrongOf(now.users[target]).map(w => ({ unit: w.unit, level: w.level, q: w.q, answer: w.choices[w.answer] })) : [];
      const wrong = (Array.isArray(all) ? all : []).filter(w => w && w.q && w.q.ko).slice(0, num('many', 20, 5));
      if (!wrong.length) { say('틀린 문제가 없어요. 다른 학생이나 오답 파일을 골라 주세요.'); $('go').disabled = false; return; }
      for (let n = 0; n < wrong.length; n++) {
        const w = wrong[n];
        say((n + 1) + ' / ' + wrong.length + ' 만드는 중…');
        const list = await ask(key, 'You write Korean secondary-school math questions. A student got this question wrong: ' + JSON.stringify(w.q.ko) + ' (answer: ' + JSON.stringify(w.answer && w.answer.ko) + ').\nWrite ' + count + ' multiple-choice questions of the SAME TYPE and method with different numbers or context, each with exactly 4 choices and one correct answer ("answer" is the 0-based index). Give every text in Korean (ko) and English (en). The explanation is detailed and friendly: what is asked, which rule and why, each calculation step on its own line, how to check, and the common mistake. Plain text only, no LaTeX: fraction {numerator|denominator}, square root √(x), power x^2. No nesting, no figures.', SCHEMA);
        const valid = list.filter(ok);
        if (!valid.length) continue;
        // 정답을 가리고 다시 풀게 해서 불일치 문제는 버림
        const check = await ask(key, 'Solve each question carefully. Return for each the 0-based index of the correct choice, or -1 if none or several are correct.\n' + JSON.stringify(valid.map(q => ({ question: q.q.ko, choices: q.choices.map(c => c.ko) }))), { type: 'ARRAY', items: { type: 'INTEGER' } });
        valid.forEach((q, i) => { if (check[i] === q.answer) { const item = { unit: w.unit, level: w.level, from: w.q.ko, q: q.q, choices: q.choices, answer: q.answer, explain: q.explain }; made.push(item); show(item); } });
      }
    } catch (e) { err = errors(e.message); }
    say((made.length ? made.length + '문제를 만들었어요. 정답과 해설을 직접 확인한 뒤 넣어 주세요.' : err ? '' : '쓸 만한 문제가 없었어요. 다시 만들어 주세요.') + (err ? '\n' + err : ''));
    $('go').disabled = false; $('done').hidden = !made.length; $('put').hidden = target < 0;
  };

  const kept = () => made.filter(q => q.keep).map(q => Object.assign({}, q, { keep: undefined }));

  $('put').onclick = () => {
    const add = kept(), d = load(), u = d && d.users[target];
    if (!add.length) { $('status').textContent = '사용할 문제를 하나 이상 골라 주세요.'; return; }
    try {
      u.data.ai = (u.data.ai || []).filter(a => !add.some(b => b.q.ko === a.q.ko)).concat(add).slice(-200);
      d.cur = target; // 돌아가면 바로 이 학생의 오답노트가 보이게
      localStorage.setItem(KEY, JSON.stringify(d));
    } catch (e) { $('status').textContent = '넣지 못했어요. 파일로 저장해 주세요.'; return; }
    location.href = '../index.html#/wrong';
  };

  $('save').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(kept(), null, 1)], { type: 'application/json' }));
    a.download = 'ai-questions.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  /* 화면을 나가면 키를 지움 (뒤로 가기로 돌아와도 남지 않게) */
  window.addEventListener('pagehide', () => { $('key').value = ''; });
})();
