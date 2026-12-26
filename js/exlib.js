/* 예제·실수·OX 그림 도구. 그림은 위에서 아래로 쌓는 "조각"의 목록: 글 한 줄(문자열) 또는 {h, f(가운데x, y, 폭)}
   E[단원]: (q, on) => 조각들. q(값)은 풀이를 열기 전에는 ? 로 보임. T[단원]: [틀린 것, 맞는 것]. O[단원]: 답을 고른 뒤 보여 줄 까닭 */
(function (G) {
  const MS = G.MS, X = MS.keyLib, { S, t, b, k, a, l, o, el, st, tb, nl, V, say, wide, I, B, R, O, GR, GY, sk, pk, yl, ye, mn, C } = X;
  const fit = (x, y, s, z, w, col) => { const g = wide(s, z); return t(x, y, s, g > w ? z * w / g : z, col); };
  /* 글 한 줄(색·크기) / 알약 / 작은 설명 */
  const c = (s, col = I, z = 17) => ({ h: /\{/.test(say(s)) ? z * 2.75 : z * 1.65, f: (x, y, w) => fit(x, y + (/\{/.test(say(s)) ? z * 1.68 : z * 1.2), s, z, w, col) });
  const p = (s, fill = yl, z = 17) => { const h = /\{/.test(say(s)) ? 56 : 38; return { h, f: (x, y, w) => { const g = wide(s, z); return b(x, y + h / 2, s, fill, g > w - 24 ? z * (w - 24) / g : z); } }; };
  const n = (s, col = GY) => c(s, col, 14);
  const D = (h, f) => ({ h, f });
  const Gr = (h, r, fn, eq) => ({ h: h + 6, f: (x, y, w) => fn(V(x - w / 2, y + 3, w, h, r, eq)) });
  const Tb = (rows, fills = {}, cw = 44, rh = 32) => ({ h: rows.length * rh + 8, f: (x, y, w) => { const m = rows[0].length, u = Math.min(cw, w / m); return tb(x - m * u / 2, y + 4, rows[0].map(() => u), rh, rows, fills); } });
  const Nl = (lo, hi, fn, h = 66, q = {}) => ({ h, f: (x, y, w) => { const g = nl(y + h - 30, lo, hi, Object.assign({ x0: x - w / 2 + 18, x1: x + w / 2 - 20 }, q)); return g.s + fn(g, y); } });
  /* 값이 붙은 이름표: 약수 12//factors 12 */
  const lb = (ko, eng, v) => ko + ' ' + v + '//' + eng + ' ' + v;
  /* 네모 칸 한 줄 */
  const Ce = (list, fills = sk, s = 34, z = 17) => ({ h: s + 10, f: (x, y, w) => { const g = Math.min(s + 6, w / list.length), u = g - 6; return list.map((v, i) => { const X0 = x - (list.length * g - 6) / 2 + i * g; return k(X0, y + 5, u, s, Array.isArray(fills) ? fills[i % fills.length] : fills, I, 7) + fit(X0 + u / 2, y + 5 + s / 2 + 6, v, z, u - 7); }).join(''); } });
  /* 막대 한 줄을 비율대로: [너비, 글, 색] */
  const Ba = (parts, h = 34) => ({ h: h + 10, f: (x, y, w) => { const sum = parts.reduce((m, q) => m + q[0], 0); let X0 = x - w / 2; return parts.map(([v, s, f]) => { const u = w * v / sum, r = k(X0, y + 5, u, h, f || sk, I, 0) + fit(X0 + u / 2, y + 5 + h / 2 + (/\{/.test(say(s)) ? 6 : 6), s, 16, u - 4); X0 += u; return r; }).join(''); } });
  /* 두 조각을 좌우로 */
  const Ro = (L, Rr, ws = 0.5) => ({ h: Math.max(L.h, Rr.h), f: (x, y, w) => { const H = Math.max(L.h, Rr.h), wl = w * ws, wr = w - wl; return L.f(x - w / 2 + wl / 2, y + (H - L.h) / 2, wl - 6) + Rr.f(x + w / 2 - wr / 2, y + (H - Rr.h) / 2, wr - 6); } });
  const Ar = { h: 24, f: (x, y) => a(x, y + 2, x, y + 21, C.grey, 3) };
  const norm = it => (typeof it === 'string' ? c(it) : it), tall = its => its.reduce((m, it) => m + it.h, 0);
  const pile = (its, x, y, w) => its.map(it => { const s = it.f(x, y, w); y += it.h; return s; }).join('');
  /* 왼쪽 그림 + 오른쪽 글 */
  const Pi = (pic, lines, wl = 176) => { lines = lines.map(norm); const H = Math.max(pic.h, tall(lines)); return { h: H, f: (x, y, w) => pic.f(x - w / 2 + wl / 2, y + (H - pic.h) / 2, wl) + pile(lines, x + wl / 2 + 4, y + (H - tall(lines)) / 2, w - wl - 10) }; };
  const one = its => { its = (Array.isArray(its) ? its : [its]).map(norm); return S(Math.ceil(tall(its) + 20), pile(its, 180, 10, 336)); };
  const duo = (A, Z) => { A = A.map(norm); Z = Z.map(norm); const H = Math.max(tall(A), tall(Z)), T0 = 38; return S(Math.ceil(H + T0 + 16), k(4, 4, 172, H + T0 + 8, pk), k(184, 4, 172, H + T0 + 8, mn), t(90, 28, '❌', 17), t(270, 28, '⭕', 17), pile(A, 90, T0 + (H - tall(A)) / 2, 156), pile(Z, 270, T0 + (H - tall(Z)) / 2, 156)); };
  const cs = (d, r = 1) => [r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180)];
  const rg = (m, r = 1, s = 90) => Array.from({ length: m }, (_, i) => cs(s + 360 * i / m, r));
  const mid = (u, w) => [(u[0] + w[0]) / 2, (u[1] + w[1]) / 2];
  /* 삼각형: A 위, B 왼쪽 아래, C 오른쪽 아래. lab = [BC, CA, AB] */
  const Tr = (v, [A, Bb, Cc], lab = ['', '', ''], nm = '', fill = '#d9ecff', col = [I, I, I]) => v.pl([A, Bb, Cc], fill) + (lab[0] !== '' || col[0] !== I ? v.sg(Bb, Cc, lab[0], col[0], { side: -1 }) : '') + (lab[1] !== '' || col[1] !== I ? v.sg(A, Cc, lab[1], col[1]) : '') + (lab[2] !== '' || col[2] !== I ? v.sg(Bb, A, lab[2], col[2]) : '') + (nm ? v.tx(A, nm[0], 0, -7, 15) + v.tx(Bb, nm[1], -9, 14, 15) + v.tx(Cc, nm[2], 9, 14, 15) : '');
  const A = MS.moreArt = { E: {}, T: {}, O: {} };
  MS.exFig = (id, i, lang, on) => { const f = A.E[id] && A.E[id][i]; return MS.keyRun(f && (() => one(f(v => (on ? String(v) : '?'), on))), lang); };
  MS.trapFig = (id, i, lang) => { const f = A.T[id] && A.T[id][i]; return MS.keyRun(f && (() => duo(f[0], f[1])), lang); };
  MS.oxFig = (id, i, lang) => { const f = A.O[id] && A.O[id][i]; return MS.keyRun(f && (() => one(f)), lang); };
  MS.exLib = Object.assign({}, X, { c, p, n, lb, D, Gr, Tb, Nl, Ce, Ba, Ro, Ar, Pi, cs, rg, mid, Tr, fit, Z: [0, 0], PI: Math.PI, A });
})(typeof window !== 'undefined' ? window : globalThis);
