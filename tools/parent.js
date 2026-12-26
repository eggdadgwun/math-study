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

  function show(q) {
    const a = document.createElement('article'), c = document.createElement('input');
    c.type = 'checkbox'; c.checked = true; c.onchange = () => { q.keep = c.checked; };
    q.keep = true;
    a.append(c, ' 사용\n' + q.q.ko + '\n' + q.choices.map((x, i) => (i === q.answer ? '✔ ' : '· ') + x.ko).join('\n') + '\n\n해설: ' + q.explain.ko);
    $('out').append(a);
  }

  $('go').onclick = async () => {
    const key = $('key').value.trim(), file = $('file').files[0];
    if (!key || !file) { $('status').textContent = 'API 키와 오답 파일을 넣어 주세요.'; return; }
    $('go').disabled = true; $('out').textContent = ''; made = [];
    try {
      const wrong = JSON.parse(await file.text()), count = Math.min(5, Math.max(1, Number($('count').value) || 2));
      for (let n = 0; n < wrong.length; n++) {
        const w = wrong[n];
        $('status').textContent = (n + 1) + ' / ' + wrong.length + ' 만드는 중…';
        const list = await ask(key, 'You write Korean secondary-school math questions. A student got this question wrong: ' + JSON.stringify(w.q.ko) + ' (answer: ' + JSON.stringify(w.answer && w.answer.ko) + ').\nWrite ' + count + ' multiple-choice questions of the SAME TYPE and method with different numbers or context, each with exactly 4 choices and one correct answer ("answer" is the 0-based index). Give every text in Korean (ko) and English (en). The explanation is detailed and friendly: what is asked, which rule and why, each calculation step on its own line, how to check, and the common mistake. Plain text only, no LaTeX: fraction {numerator|denominator}, square root √(x), power x^2. No nesting, no figures.', SCHEMA);
        const valid = list.filter(ok);
        if (!valid.length) continue;
        // 정답을 가리고 다시 풀게 해서 불일치 문제는 버림
        const check = await ask(key, 'Solve each question carefully. Return for each the 0-based index of the correct choice, or -1 if none or several are correct.\n' + JSON.stringify(valid.map(q => ({ question: q.q.ko, choices: q.choices.map(c => c.ko) }))), { type: 'ARRAY', items: { type: 'INTEGER' } });
        valid.forEach((q, i) => { if (check[i] === q.answer) { const item = { unit: w.unit, level: w.level, from: w.q.ko, q: q.q, choices: q.choices, answer: q.answer, explain: q.explain }; made.push(item); show(item); } });
      }
      $('status').textContent = made.length + '문제를 만들었습니다. 정답과 해설을 직접 확인한 뒤 저장하세요.';
    } catch (e) { $('status').textContent = '오류: ' + e.message; }
    $('go').disabled = false; $('save').hidden = !made.length;
  };

  $('save').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(made.filter(q => q.keep).map(q => Object.assign({}, q, { keep: undefined })), null, 1)], { type: 'application/json' }));
    a.download = 'ai-questions.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
})();
