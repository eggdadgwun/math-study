/* 핵심 정리 카드를 한 장의 페이지로. 글은 page-*.js 의 MS.pageText[단원] 에 있음. 한 줄에 "한국어 // English"
   # 주제 이름 (핵심 정리 제목과 같게)   ~ 생각 열기   = 소제목   + 문단   @ 그림 :: 설명 (more-lib.js 의 그림 말)   $ 강조할 식   % 표 "가 ; 나 / 다 ; 라"
   - 푸는 순서   ? 예제   > 식 || 영어 식 :: 까닭   ^ 검산   ! 틀린 것 :: 바른 것   & 질문 :: 답   * 한 줄 정리 */
(function (G) {
  const MS = G.MS, W = MS.pageText = MS.pageText || {}, L = MS.L;
  const two = s => { const p = s.split(' // '); return L(p[0].trim(), (p[1] === undefined ? p[0] : p[1]).trim()); };
  const pair = s => { const [k, e] = s.split(' // ').map(x => x.split(' :: ').map(y => y.trim())), f = e || k; return [L(k[0], f[0]), L(k[1], f[1])]; };
  /* MS.pages[단원][번호] = {name, hook, body: [{k, …}], ex: [{q, fig, steps, chk}], bad, quiz, sum} */
  MS.pageLoad = () => { MS.pages = {}; Object.keys(W).forEach(id => { MS.pages[id] = MS.pageParse(W[id], id); }); };
  MS.pageParse = (text, id) => { const out = []; text.trim().split('\n').forEach(line => {
    const c = line[0], s = line.slice(2).trim(), p = out[out.length - 1], e = p && p.ex[p.ex.length - 1];
    if (c === '#') out.push({ name: s, hook: [], body: [], ex: [], bad: [], quiz: [], sum: null });
    else if (c === '~') p.hook.push(two(s));
    else if (c === '=') p.body.push({ k: 'h', t: two(s) });
    else if (c === '+') p.body.push({ k: 'p', t: two(s) });
    else if (c === '$') p.body.push({ k: 'f', t: two(s) });
    else if (c === '-') { const b = p.body[p.body.length - 1]; if (b && b.k === 'ol') b.li.push(two(s)); else p.body.push({ k: 'ol', li: [two(s)] }); }
    else if (c === '%') { const v = two(s), g = x => x.split(' / ').map(r => r.split(' ; ').map(y => y.trim())); const a = g(v.ko), b = g(v.en); p.body.push({ k: 't', rows: a.map((r, i) => r.map((x, j) => L(x, b[i][j]))) }); }
    else if (c === '@') { const [f, cap] = s.split(' :: '); if (e) e.fig = f.trim(); else p.body.push({ k: 'g', fig: f.trim(), cap: cap ? two(cap) : null }); }
    else if (c === '?') p.ex.push({ q: two(s), fig: '', steps: [], chk: null });
    else if (c === '>') { const [f, r] = s.split(' :: '), g = f.split(' || '); e.steps.push({ f: L(g[0].trim(), (g[1] || g[0]).trim()), t: r ? two(r) : null }); }
    else if (c === '^') e.chk = two(s);
    else if (c === '!') p.bad.push(pair(s));
    else if (c === '&') p.quiz.push(pair(s));
    else if (c === '*') p.sum = two(s);
    else throw new Error(id + ' bad line: ' + line);
  }); return out; };
})(typeof window !== 'undefined' ? window : globalThis);
