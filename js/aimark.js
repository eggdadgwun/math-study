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

  /* 채점 기준: OCDSB 절차 PR.584.CUR(2016-06-14 개정) 부록 A의 수준과 백분율, 부록 C의 수준 뜻,
     온타리오 수학 교육과정(9~12학년) 성취도 표의 영역별 기준. 여기 글은 그 내용을 줄여 옮긴 것 */
  const L = MS.L;
  const LOOK = {
    A: L('익숙한 상황에 지식과 기능 적용하기, 새로운 상황으로 옮겨 쓰기, 개념·표현·실생활을 서로 연결하기', 'applying knowledge and skills in familiar contexts, transferring them to new contexts, making connections within and between contexts'),
    T: L('계획(문제 이해, 풀이 계획 세우기), 처리(계획대로 풀기, 답이 타당한지 돌아보기, 까닭 대기와 증명), 비판적·창의적 사고', 'planning (understanding the problem, making a plan), processing (carrying out the plan, checking that the answer is reasonable, justifying and proving), critical and creative thinking'),
    C: L('수학적 생각을 분명하고 논리적인 차례로 나타내기, 읽는 사람과 목적에 맞게 설명하기, 기호·용어·약속을 바르게 쓰기', 'expressing and organizing mathematical thinking clearly and logically, communicating for the audience and purpose, using conventions, vocabulary and symbols correctly')
  };
  const SCALE = [
    L('수준 4 (80~100%): 주 기준을 넘어섬. 매우 효과적. 4+ 95~100, 4 87~94, 4- 80~86', 'Level 4 (80–100%): surpasses the provincial standard, high degree of effectiveness. 4+ 95–100, 4 87–94, 4- 80–86'),
    L('수준 3 (70~79%): 주 기준을 충족함. 상당히 효과적. 3+ 77~79, 3 73~76, 3- 70~72', 'Level 3 (70–79%): meets the provincial standard, considerable effectiveness. 3+ 77–79, 3 73–76, 3- 70–72'),
    L('수준 2 (60~69%): 주 기준에 다가감. 어느 정도 효과적. 2+ 67~69, 2 63~66, 2- 60~62', 'Level 2 (60–69%): approaches the provincial standard, some effectiveness. 2+ 67–69, 2 63–66, 2- 60–62'),
    L('수준 1 (50~59%): 주 기준에 크게 못 미침. 제한적으로 효과적. 1+ 57~59, 1 53~56, 1- 50~52', 'Level 1 (50–59%): falls much below the provincial standard, limited effectiveness. 1+ 57–59, 1 53–56, 1- 50–52'),
    L('R (50% 미만): 필요한 지식과 기능이 아직 보이지 않음', 'R (below 50%): the required knowledge or skills are not yet demonstrated')
  ];

  /* q 문제, answers 부분마다 쓴 답, paper 시험지의 말, lang 앱의 말(설명을 받을 말) */
  MS.aiMark = (q, answers, paper, lang) => {
    const T = (ko, en) => (lang === 'ko' ? ko : en), X = v => MS.aiText(v, paper), Y = v => MS.aiText(v, lang), one = q.parts.length === 1, name = j => (one ? '' : '(' + 'abc'[j] + ') '), cats = ['A', 'T', 'C'].filter(c => q.parts.some(x => x.cat === c)), lv = cats.some(c => c !== 'A');
    const out = [T('너는 캐나다 온타리오주 오타와 교육청(OCDSB)의 기준으로 채점하는 친절하고 꼼꼼한 수학 선생님이야. 아래 문제에 내가 쓴 답을 온타리오 성취도 표(Achievement Chart)에 따라 채점해 줘.', 'You are a kind, careful math teacher who marks by the standards of the Ottawa-Carleton District School Board (OCDSB) in Ontario, Canada. Mark my answer below using the Ontario Achievement Chart.'),
      '',
      '## ' + T('성취 수준 (OCDSB, 7~12학년)', 'Achievement levels (OCDSB, Grades 7 to 12)'),
      ...SCALE.map(v => '- ' + v[lang]),
      '',
      '## ' + T('영역마다 볼 것 (온타리오 성취도 표)', 'What to look for in each category (Ontario Achievement Chart)'),
      ...cats.map(c => '- ' + MS.CATS[c][lang] + ': ' + LOOK[c][lang]),
      '',
      '## ' + T('채점 방법', 'How to mark'),
      '- ' + T('아래 문제별 기준의 번호 순서대로 "충족" 또는 "부족"을 적고, 내 답의 어느 부분을 보고 판단했는지 한 줄로 알려 줘.', 'Go through the guide for this problem in order. For each number say “met” or “not met”, with one line on what in my answer shows it.'),
      cats.includes('A') ? '- ' + T('적용: 충족한 기준마다 1점을 세고, 위의 표에 따라 수준도 정해 줘.', 'Application: count 1 mark for each item met, and also give a level from the scale above.') : '',
      lv ? '- ' + T('사고와 의사소통: 충족한 개수만 세지 말고, 답 전체가 얼마나 효과적인지 보고 수준을 정해 줘.', 'Thinking and Communication: do not just count the items. Choose the level from how effective the whole answer is.') : '',
      '- ' + T('수준은 3+, 3, 3-처럼 적고 백분율 범위도 함께 알려 줘. 왜 그 수준인지, 한 수준 올리려면 무엇이 필요한지도 적어 줘.', 'Write levels like 3+, 3 or 3-, with the percentage range. Say why, and what would raise it one level.'),
      '- ' + T('모범 답안과 방법이 달라도 수학적으로 맞으면 인정해 줘. 내가 쓰지 않은 것을 짐작해서 점수를 주지는 마.', 'Accept any other method that is mathematically correct. Do not give credit for things I did not write.'),
      '- ' + T('글도 사진도 없는 답은 채점하지 말고, 그 부분의 풀이 사진을 달라고 해 줘.', 'If a part has neither typed work nor a photo, do not mark that part. Ask me for a photo of it.'),
      '- ' + T('끝에 잘한 점, 고칠 점, 다음에 할 일을 하나씩 짧게 정리해 줘. 한국어로 답해 줘.', 'Finish with one strength, one thing to fix and one next step. Keep it short and answer in English.'),
      '',
      '## ' + T('문제', 'Problem'), X(q.q) + (q.said ? '\n“' + X(q.said) + '”' : '') + figure(q.fig, paper, T)].filter((x, i, a) => x || a[i - 1]);
    if (!one) q.parts.forEach((x, j) => out.push(name(j) + X(x.q)));
    out.push('', '## ' + T('이 문제의 기준과 모범 답안', 'Guide and model answer for this problem'));
    q.parts.forEach((x, j) => {
      out.push(name(j) + MS.CATS[x.cat][lang] + ', ' + (x.cat === 'A' ? T(x.pts.length + '점', x.pts.length + (x.pts.length === 1 ? ' mark' : ' marks')) : T('수준 R~4', 'Level R to 4')));
      x.pts.forEach((v, m) => out.push((m + 1) + '. ' + Y(v)));
    });
    out.push('', '## ' + T('내 답', 'My answer'));
    q.parts.forEach((x, j) => out.push(name(j) + (MS.aiText((answers[j] || '').trim(), 'ko') || T('[화면에 쓰지 않았어요. 종이에 푼 사진을 함께 붙일게요.]', '[Not typed. I will attach a photo of my work on paper.]'))));
    return out.join('\n');
  };
})(typeof window !== 'undefined' ? window : globalThis);
