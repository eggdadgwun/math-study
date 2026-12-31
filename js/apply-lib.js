/* 응용 카드: 개념을 새로운 상황에 써 보는 단계. 글은 apply-*.js 의 MS.applyText[단원].
   심화 카드: 여러 개념을 이어 어려운 문제를 푸는 단계. 글은 deep-*.js 의 MS.deepText[단원], 형식은 같음. 한 줄에 "한국어 // English"
   # 제목   @ 그림 :: 설명 (more-lib.js 의 그림 말)   k 1,3 (쓰는 핵심 정리 번호)   ~ 상황   ? 문제 (첫째는 본문제, 나머지는 바꿔 풀기)
   - 계획   > 식 || 영어 식 :: 까닭   ^ 검산   ! 틀린 것 :: 바른 것   * 한 줄 정리   --- 아래는 음성 대본 (talk.js 형식) */
(function (G) {
  const MS = G.MS, W = MS.applyText = MS.applyText || {}, D = MS.deepText = MS.deepText || {};
  /* MS.apply[단원][번호] = {name, use: [핵심 정리 번호], fig, cap, hook, plan, ex, bad, sum, talk: {name, lines}} */
  const load = W => { const out = {}; Object.keys(W).forEach(id => { out[id] = W[id].trim().split(/\n(?=# )/).map(s => {
    const [page, talk] = s.split('\n---\n'); if (!talk) throw new Error(id + ' no talk: ' + s.slice(0, 40));
    const use = /^k (.*)$/m.exec(page), p = MS.pageParse(page.replace(/^k .*\n/m, ''), id)[0], g = p.body.find(b => b.k === 'g'), ol = p.body.find(b => b.k === 'ol'), n = p.name.split(' // ');
    return { name: MS.L(n[0], n[1]), use: use[1].split(',').map(x => x - 1), fig: g.fig, cap: g.cap, hook: p.hook, plan: ol.li, ex: p.ex, bad: p.bad, sum: p.sum, talk: MS.talkParse('# ' + n[0] + '\n' + talk, id)[0] };
  }); }); return out; };
  MS.applyLoad = () => { MS.apply = load(W); };
  MS.deepLoad = () => { MS.deep = load(D); };
})(typeof window !== 'undefined' ? window : globalThis);
