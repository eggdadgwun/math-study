/* AI에게 채점 받기: 문제, 채점 기준, 모범 답안, 내 답을 글 하나로 묶음. 학생이 브라우저의 Gemini(또는 ChatGPT, Claude)에 직접 붙여넣음.
   이 앱은 AI에 아무것도 보내지 않음. 학생 이름도 글에 넣지 않음 */
(function (G) {
  const MS = G.MS;
  MS.AI_URL = 'https://gemini.google.com/app';

  /* 앱의 수식 표기를 AI가 읽기 쉬운 글로: {a|b} → (a)/(b), ⟦1, 2; 3, 4⟧ → [[1, 2], [3, 4]], ∫[a, b] → ∫_(a)^(b), [F]⟨a, b⟩ → [F]_(a)^(b) */
  MS.aiText = (v, lang) => {
    let s = typeof v === 'string' ? v : v[lang] || v.ko || '';
    if (lang === 'en') s = MS.enText(s);
    return s.replace(/⟦([^⟧]*)⟧/g, (_, m) => '[' + m.split(';').map(r => '[' + r.split(',').map(x => x.trim()).join(', ') + ']').join(', ') + ']')
      .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (_, a, b) => { const p = x => (/^([\wπ.]+|√\([^()]*\))$/.test(x.trim()) ? x.trim() : '(' + x.trim() + ')'); return '(' + p(a) + '/' + p(b) + ')'; })
      .replace(/\((\([^()]*\/[^()]*\))\)/g, '$1')
      .replace(/∫\[([^,\]]*),([^\]]*)\]\s*/g, (_, a, b) => '∫_(' + a.trim() + ')^(' + b.trim() + ') ')
      .replace(/\[([^\[\]]*)\]⟨([^,⟩]*),([^⟩]*)⟩/g, (_, f, a, b) => '[' + f + ']_(' + a.trim() + ')^(' + b.trim() + ')');
  };

  /* 그림 가운데 표는 글로 옮기고, 나머지는 그림이 빠졌다고 알림 */
  const figure = (fig, lang, T) => {
    if (!fig) return '';
    const [kind, ...rest] = fig.split(';');
    if (kind.trim() !== 'tb') return '\n' + T('(앱에는 이 문제의 그림이 있지만 이 글에는 없어. 그림이 꼭 필요하면 화면 사진을 달라고 해 줘.)', '(The app shows a picture with this problem that is not included here. If you need it, ask me for a screenshot.)');
    const cell = c => { const p = c.trim().split('\u0001'); return MS.aiText(p[lang === 'en' && p[1] ? 1 : 0], lang) || ' '; };
    return '\n' + T('표:', 'Table:') + '\n' + rest.join(';').replace(/\/\//g, '\u0001').split('/').map(r => '| ' + r.split(',').map(cell).join(' | ') + ' |').join('\n');
  };

  /* q 문제, answers 부분마다 쓴 답, paper 시험지의 말, lang 앱의 말(설명을 받을 말) */
  MS.aiMark = (q, answers, paper, lang) => {
    const T = (ko, en) => (lang === 'ko' ? ko : en), X = v => MS.aiText(v, paper), Y = v => MS.aiText(v, lang), one = q.parts.length === 1, name = j => (one ? '' : '(' + 'abc'[j] + ') '), lv = q.parts.some(x => x.cat !== 'A');
    const out = [T('너는 중·고등학생의 수학 풀이를 채점하는 친절하고 꼼꼼한 선생님이야. 아래 문제에 내가 쓴 답을 채점 기준에 맞춰 채점해 줘.', 'You are a kind, careful math teacher marking a secondary school student’s written work. Mark my answer below using the marking guide.'),
      '',
      T('채점 방법', 'How to mark'),
      '- ' + T('채점 기준의 번호 순서대로 "충족" 또는 "부족"을 적고, 내 답의 어느 부분을 보고 판단했는지 한 줄로 알려 줘.', 'Go through the guide in order. For each number say “met” or “not met”, with one line on what in my answer shows it.'),
      q.parts.some(x => x.cat === 'A') ? '- ' + T('적용 문제는 충족한 기준마다 1점이야.', 'Application: 1 mark for each item met.') : '',
      lv ? '- ' + T('사고와 의사소통 문제는 전체를 보고 수준을 하나 정해 줘: ', 'Thinking and Communication: choose one overall level: ') + MS.LEVELS.map((v, i) => (i || 'R') + ' = ' + v[lang]).join(', ') + '.' : '',
      '- ' + T('모범 답안과 방법이 달라도 수학적으로 맞으면 점수를 줘. 내가 쓰지 않은 것을 짐작해서 점수를 주지는 마.', 'Accept any other method that is mathematically correct. Do not give marks for things I did not write.'),
      '- ' + T('글도 사진도 없는 답은 채점하지 말고, 그 부분의 풀이 사진을 달라고 해 줘.', 'If a part has neither typed work nor a photo, do not mark that part. Ask me for a photo of it.'),
      '- ' + T('끝에 점수, 잘한 점 한 가지, 고칠 점과 고치는 방법을 짧게 정리해 줘. 한국어로 답해 줘.', 'Finish with the score, one thing I did well, and what to fix and how. Keep it short and answer in English.'),
      '',
      '## ' + T('문제', 'Problem'), X(q.q) + (q.said ? '\n“' + X(q.said) + '”' : '') + figure(q.fig, paper, T)].filter((x, i, a) => x || a[i - 1]);
    if (!one) q.parts.forEach((x, j) => out.push(name(j) + X(x.q)));
    out.push('', '## ' + T('채점 기준과 모범 답안', 'Marking guide and model answer'));
    q.parts.forEach((x, j) => {
      out.push(name(j) + MS.CATS[x.cat][lang] + ', ' + (x.cat === 'A' ? T(x.pts.length + '점', x.pts.length + (x.pts.length === 1 ? ' mark' : ' marks')) : T('수준 R~4', 'Level R to 4')));
      x.pts.forEach((v, m) => out.push((m + 1) + '. ' + Y(v)));
    });
    out.push('', '## ' + T('내 답', 'My answer'));
    q.parts.forEach((x, j) => out.push(name(j) + ((answers[j] || '').trim() || T('[화면에 쓰지 않았어요. 종이에 푼 사진을 함께 붙일게요.]', '[Not typed. I will attach a photo of my work on paper.]'))));
    return out.join('\n');
  };
})(typeof window !== 'undefined' ? window : globalThis);
