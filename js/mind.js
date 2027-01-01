/* 한눈에 요약(마인드맵). 가운데 단원에서 핵심 정리 주제가 가지로 뻗고, 가지마다 개념 한 줄 · 공식 · 예제 하나가 달림.
   글은 새로 쓰지 않고 핵심 정리(notes-*.js)와 그 페이지(page-*.js)에서 가져옴. 거기를 고치면 요약도 바뀜 */
(function (G) {
  const MS = G.MS;
  /* 예제는 그림 없이 읽을 수 있는 첫 문제. 앞 문제나 표가 있어야 풀 수 있는 주제는 여기서 몇 번째 예제를 쓸지 정함 (단원.주제, 0부터) */
  const PICK = { 'g1u5.4': 2, 'g1u10.2': 2, 'g3u7.4': 2, 'st4.0': 3, 'ib4.2': 2, 'ib7.1': 2, 'ib8.3': 2, 'ib9.3': 2 };
  MS.mindOf = id => {
    if (!MS.pages) MS.pageLoad();
    return MS.notes[id].topics.map((t, i) => {
      const p = MS.pages[id][i], k = PICK[id + '.' + i];
      return { h: t.h, sum: p.sum, f: t.body.filter(b => b.f).map(b => b.t), ex: k === undefined ? p.ex.find(e => !e.fig) || p.ex[0] : p.ex[k] };
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
