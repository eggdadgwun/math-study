/* 고등 공통 도우미 / shared helpers for high-school units */
(function (G) {
  const MS = G.MS, A = MS.art, { C, svg, rect, circ, path, text, badge, arrow } = A;
  const F = (b, h = 180) => svg(360, h, b);
  const PAL = [C.blue, C.pink, C.green, C.purple, C.orange];

  /* 좌표평면 그래프: fns=[x=>y], o={x:[a,b], y:[c,d], pts:[[x,y,label]], shade:[f,a,b], v:[x], h:[y]} */
  const graph = (fns, o = {}) => {
    const [a, b] = o.x || [-5, 5], [c, d] = o.y || [-5, 5];
    const X = x => (30 + 300 * (x - a) / (b - a)).toFixed(1), Y = y => (170 - 160 * (y - c) / (d - c)).toFixed(1);
    let s = '';
    if (o.shade) { const [f, p, q] = o.shade; let dd = 'M' + X(p) + ' ' + Y(0); for (let i = 0; i <= 40; i++) { const x = p + (q - p) * i / 40; dd += 'L' + X(x) + ' ' + Y(f(x)); } s += path(dd + 'L' + X(q) + ' ' + Y(0) + 'Z', 'none', C.yellow, 0, { 'fill-opacity': 0.55 }); }
    if (c <= 0 && d >= 0) s += arrow(20, +Y(0), 345, +Y(0), C.grey, 2) + text(345, +Y(0) + 16, 'x', 13, C.grey);
    if (a <= 0 && b >= 0) s += arrow(+X(0), 178, +X(0), 6, C.grey, 2) + text(+X(0) + 12, 14, 'y', 13, C.grey);
    (o.v || []).forEach(x => { s += path('M' + X(x) + ' 10V170', C.red, 'none', 2, { 'stroke-dasharray': '6 5' }); });
    (o.h || []).forEach(y => { s += path('M30 ' + Y(y) + 'H330', C.red, 'none', 2, { 'stroke-dasharray': '6 5' }); });
    fns.forEach((f, k) => {
      let dd = '', pen = false;
      for (let i = 0; i <= 240; i++) {
        const x = a + (b - a) * i / 240, y = f(x);
        if (!Number.isFinite(y) || y < c || y > d) { pen = false; continue; }
        dd += (pen ? 'L' : 'M') + X(x) + ' ' + Y(y); pen = true;
      }
      s += path(dd, PAL[k % 5], 'none', 4);
    });
    (o.pts || []).forEach(([x, y, l]) => { s += circ(X(x), Y(y), 6, C.yellow, { stroke: C.ink, 'stroke-width': 2 }); if (l) s += badge(Math.min(315, Math.max(45, +X(x) + 36)), Math.max(18, +Y(y) - 10), l, C.cream, 12); });
    return F(s);
  };

  /* 위에서 아래로 이어지는 말풍선 흐름 / step flow */
  const flow = (...steps) => F(steps.map((s, i) => badge(180, 30 + i * 52, s, [C.sky, C.rose, C.cream, C.mint][i % 4], 17) + (i ? arrow(180, i * 52 - 10 + 2, 180, i * 52 + 10, C.ink, 2) : '')).join(''), steps.length * 52 + 8);
  const chips = (arr, fill = C.cream, y = 66) => { const w = Math.min(50, 336 / arr.length - 6), x0 = 180 - (arr.length * (w + 6) - 6) / 2; return F(arr.map((v, i) => rect(x0 + i * (w + 6), y, w, 46, fill, 10, { stroke: C.ink, 'stroke-width': 2 }) + text(x0 + i * (w + 6) + w / 2, y + 30, v, 16)).join('')); };

  /* 단원 아이콘: 색 바탕 + 큰 기호 */
  const sign = (bg, main, sub) => svg(100, 100, rect(0, 0, 100, 100, bg, 22) + circ(50, 46, 34, C.white) + text(50, 56, main, main.length > 3 ? 22 : 30) + text(50, 93, sub, 13), 'icon');

  const add = u => {
    MS.units.push(u);
    A.signs[u.id] = sign(...u.sign);
    MS.conceptArt[u.id] = u.concept.map(c => c.art);
    MS.easy[u.id] = u.concept.map(c => c.easy);
    MS.types[u.id] = u.types.map(([ko, en, tko, ten]) => ({ name: MS.L(ko, en), tip: MS.L(tko, ten) }));
  };
  const card = (hko, hen, eko, een, pko, pen, art, ex) => ({ h: MS.L(hko, hen), easy: [eko, een], p: MS.L(pko, pen), art, ex: ex ? MS.L(ex, ex) : undefined });
  const withPic = (q, pic) => Object.assign(q, { pic });
  MS.hi = { F, graph, flow, chips, add, card, withPic };
})(typeof window !== 'undefined' ? window : globalThis);
