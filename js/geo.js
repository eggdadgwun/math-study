/* 도형 문제 그림: 문제의 수로 실제 비율대로 그리고, 각(호)·직각·같은 변·꼭짓점·길이를 표시합니다.
   Geometry figures drawn to scale from the question text. 구하는 값은 노란 ? 로만 표시(정답은 숨김). */
(function (G) {
  const MS = G.MS, { C, svg, rect, circ, path, arrow } = MS.art;
  const W = 360, H = 230, RAD = Math.PI / 180, cos = d => Math.cos(d * RAD), sin = d => Math.sin(d * RAD);
  const f1 = v => (+v).toFixed(1), M = pts => 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join('L');
  const dash = { 'stroke-dasharray': '7 5' };
  const SKY = '#d9ecff', INK = C.ink, BLUE = '#1f5fe0', RED = '#e03a4e', ORG = '#ff914d';

  /* 글자: 흰 테두리로 선 위에서도 읽히게 / '?' 는 노란 동그라미 */
  const word = (x, y, s, size = 17, fill = INK) => {
    s = String(s); if (s === '') return '';
    const w = [...s].reduce((a, ch) => a + (ch > '\u1100' ? 1 : 0.6), 0) * size / 2 + 4;
    x = Math.min(W - w, Math.max(w, x)); y = Math.min(H - 6, Math.max(size, y));
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + size + '" fill="' + fill + '" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke" text-anchor="middle" font-weight="800">' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/-/g, '−') + '</text>';
  };
  const mark = (x, y, s, fill, size = 17) => /\?/.test(s) || s === 'x'
    ? (() => { const w = Math.max(28, String(s).length * 10 + 14); x = Math.min(W - w / 2 - 2, Math.max(w / 2 + 2, x)); y = Math.min(H - 16, Math.max(16, y)); return rect(f1(x - w / 2), f1(y - 14), w, 28, C.yellow, 14, { stroke: INK, 'stroke-width': 2 }) + '<text x="' + f1(x) + '" y="' + f1(y + 6) + '" font-size="18" fill="' + RED + '" text-anchor="middle" font-weight="800">' + s + '</text>'; })()
    : word(x, y + size * 0.35, s, size, fill);

  /* P: 이름→수학 좌표(y는 위쪽), els: 그릴 것, o.box: 크기 계산에 넣을 점, o.groups: 도형 묶음(이름표 방향) */
  const fig = (P, els, o = {}) => {
    const all = Object.values(P).concat(o.box || []), xs = all.map(p => p[0]), ys = all.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), pad = o.pad || 36;
    const k = Math.min((W - 2 * pad) / (x1 - x0 || 1), (H - 2 * pad) / (y1 - y0 || 1));
    const X = p => { const q = typeof p === 'string' ? P[p] : p; return [W / 2 + (q[0] - (x0 + x1) / 2) * k, H / 2 - (q[1] - (y0 + y1) / 2) * k]; };
    const groups = o.groups || [Object.keys(P).filter(n => /^[A-Z]$/.test(n) && !(o.inner || []).includes(n))];
    const cen = n => { const g = (groups.find(a => a.includes(n)) || groups[0]).map(X); return [0, 1].map(i => g.reduce((s, p) => s + p[i], 0) / g.length); };
    const ctx = { X, k, cen };
    const names = Object.keys(P).filter(n => /^[A-Z]$/.test(n)).map(n => {
      const p = X(n), c = cen(n), d = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1, m = (o.at || {})[n] || [(p[0] - c[0]) / d * 19, (p[1] - c[1]) / d * 19];
      return circ(f1(p[0]), f1(p[1]), 3.5, INK) + word(p[0] + m[0], p[1] + m[1] + 6, n, 18);
    }).join('');
    return svg(W, H, els.map(e => e(ctx)).join('') + names, 'pic geo');
  };
  const poly = (ns, fill = SKY, more = {}) => c => path(M(ns.map(c.X)) + 'Z', INK, fill, 3.5, more);
  /* 변: label 길이, ticks 같은 변 표시, side 1/-1 이름표 방향 */
  const seg = (a, b, o = {}) => c => {
    const p = c.X(a), q = c.X(b), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
    let n = [-u[1], u[0]]; const g = c.cen(typeof a === 'string' ? a : '');
    if ((m[0] - g[0]) * n[0] + (m[1] - g[1]) * n[1] < 0) n = [-n[0], -n[1]];
    if (o.flip) n = [-n[0], -n[1]];
    let s = o.line === false ? '' : path(M([p, q]), o.col || INK, 'none', o.w || 3.5, o.dash ? dash : {});
    for (let i = 0; i < (o.ticks || 0); i++) { const t = (i - (o.ticks - 1) / 2) * 6 + ((o.t || 0.5) - 0.5) * L, z = [m[0] + u[0] * t, m[1] + u[1] * t]; s += path(M([[z[0] - n[0] * 7, z[1] - n[1] * 7], [z[0] + n[0] * 7, z[1] + n[1] * 7]]), RED, 'none', 3); }
    if (o.label !== undefined) { const wide = String(o.label).length * 5, off = 15 + Math.abs(n[0]) * wide; s += mark(m[0] + n[0] * off, m[1] + n[1] * off, String(o.label), o.fill || BLUE); }
    return s;
  };
  /* 각: 부채꼴로 칠한 호 + 크기. 90도이고 이름표가 없으면 직각 기호 */
  const ang = (v, a, b, label = '', o = {}) => c => {
    const p = c.X(v), q = c.X(a), r = c.X(b), t1 = Math.atan2(q[1] - p[1], q[0] - p[0]); let d = Math.atan2(r[1] - p[1], r[0] - p[0]) - t1;
    while (d > Math.PI) d -= 2 * Math.PI; while (d <= -Math.PI) d += 2 * Math.PI;
    const at = (R, t) => [p[0] + R * Math.cos(t), p[1] + R * Math.sin(t)];
    if (Math.abs(Math.abs(d) - Math.PI / 2) < 1e-6 && label === '') { const s = 13, e = at(s, t1), g = at(s, t1 + d), h = [e[0] + g[0] - p[0], e[1] + g[1] - p[1]]; return path(M([e, h, g]), RED, 'none', 2.5); }
    const half = Math.abs(d) / 2, short = Math.min(Math.hypot(q[0] - p[0], q[1] - p[1]), Math.hypot(r[0] - p[0], r[1] - p[1]));
    const R = Math.min(o.r || (half < 0.35 ? 38 : 26), short * 0.6), e = at(R, t1), g = at(R, t1 + d), col = o.col || ORG;
    const need = 13 / Math.max(0.18, Math.sin(Math.min(half, Math.PI / 2))), D = o.d || Math.min(Math.max(R + 17, need + 8), Math.max(R + 17, short * 0.85)), l = at(D, t1 + d / 2);
    return path('M' + f1(p[0]) + ' ' + f1(p[1]) + 'L' + f1(e[0]) + ' ' + f1(e[1]) + 'A' + f1(R) + ' ' + f1(R) + ' 0 0 ' + (d > 0 ? 1 : 0) + ' ' + f1(g[0]) + ' ' + f1(g[1]) + 'Z', col, col, 2.5, { 'fill-opacity': 0.35 }) + (label === '' ? '' : mark(l[0], l[1], label, o.fill || '#b34700'));
  };
  const circle = (o, r, fill = '#fff') => c => { const p = c.X(o); return circ(f1(p[0]), f1(p[1]), f1(r * c.k), fill, { stroke: INK, 'stroke-width': 3.5 }); };
  const at = (p, s, o = {}) => c => { const q = c.X(p); return mark(q[0] + (o.dx || 0), q[1] + (o.dy || 0), s, o.fill || INK, o.size || 17); };
  const dot = (p, col = RED) => c => { const q = c.X(p); return circ(f1(q[0]), f1(q[1]), 5, col); };
  const cbox = r => [[-r, -r], [r, r]];
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const sim = [['A', 'B', 'C'], ['D', 'E', 'F']].flatMap(([a, b, c]) => [ang(a, b, c), ang(b, a, c, '', { col: '#4f7cff' }), ang(c, a, b, '', { col: C.green })]);
  const pair = (...a) => '<div class="pics">' + a.join('') + '</div>';

  /* 삼각형 좌표: B(0,0), C 오른쪽, A 위 */
  const triAng = (A, B, s = 1) => { const c = sin(180 - A - B) / sin(A) * s; return { A: [c * cos(B), c * sin(B)], B: [0, 0], C: [s, 0] }; };
  const triSSS = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a); return { A: [x, Math.sqrt(Math.max(0.01, c * c - x * x))], B: [0, 0], C: [a, 0] }; };
  const tri = (P, els, o) => fig(P, [poly(['A', 'B', 'C'])].concat(els), o);

  /* 두 삼각형. 합동(k=1)이면 그림 두 장으로 크게, 닮음이면 같은 축척으로 나란히. els: [첫째, 둘째] */
  const two = (P, k, els) => {
    const xs = [P.A, P.B, P.C].map(p => p[0]), lo = Math.min(...xs), wide = Math.max(...xs) - lo, gap = k === 1 ? 0 : wide * (1 + k) * 0.24, mv = p => [(p[0] - lo) * k + (k === 1 ? 0 : wide + gap) + lo, p[1] * k];
    const Z = { D: mv(P.A), E: mv(P.B), F: mv(P.C) }, one = poly(['A', 'B', 'C'], '#fff1c2'), other = poly(['D', 'E', 'F']);
    return k === 1 ? pair(fig(P, [one].concat(els[0])), fig(Z, [other].concat(els[1])))
      : fig(Object.assign({}, P, Z), [one, other].concat(els[0], els[1]), { groups: [['A', 'B', 'C'], ['D', 'E', 'F']], pad: 32 });
  };

  /* 눈금 있는 좌표평면 / coordinate grid. vec: 원점에서 나가는 화살표 */
  const grid = (R, o = {}) => {
    const k = Math.min(340 / (2 * R[0]), 214 / (2 * R[1])), X = x => 180 + x * k, Y = y => 115 - y * k; let s = '';
    for (let x = -R[0]; x <= R[0]; x++) s += path('M' + f1(X(x)) + ' ' + f1(Y(R[1])) + 'V' + f1(Y(-R[1])), '#dfe5f1', 'none', 1);
    for (let y = -R[1]; y <= R[1]; y++) s += path('M' + f1(X(-R[0])) + ' ' + f1(Y(y)) + 'H' + f1(X(R[0])), '#dfe5f1', 'none', 1);
    s += arrow(X(-R[0]), 115, X(R[0]) + 6, 115, INK, 2.5) + arrow(180, Y(-R[1]), 180, Y(R[1]) - 4, INK, 2.5) + word(X(R[0]) - 2, 134, 'x', 15) + word(194, 14, 'y', 15) + word(170, 131, 'O', 13);
    const st = R[1] > 7 ? 5 : 2;
    for (let v = st; v < R[0]; v += st) s += word(X(v), 131, v, 12, '#5b6785') + word(X(-v), 131, -v, 12, '#5b6785');
    for (let v = st; v < R[1]; v += st) s += word(166, Y(v) + 4, v, 12, '#5b6785') + word(166, Y(-v) + 4, -v, 12, '#5b6785');
    if (o.poly) s += path(M(o.poly.map(p => [X(p[0]), Y(p[1])])) + 'Z', INK, SKY, 3.5, { 'fill-opacity': 0.7 });
    (o.vec || []).forEach(([x, y, n, col]) => { s += arrow(180, 115, X(x), Y(y), col, 4.5) + word(X(x) + (x < 0 ? -12 : 12), Y(y) + (y < 0 ? 18 : -6), n, 18, col); });
    (o.pts || []).forEach(([x, y, n, dx = 0, dy = -12]) => { s += circ(f1(X(x)), f1(Y(y)), 6, RED, { stroke: '#fff', 'stroke-width': 2 }) + word(X(x) + dx, Y(y) + dy, n, 17); });
    return svg(W, H, s, 'pic geo');
  };

  /* 정적분: 구간 [a, b] 와 곡선 사이. x축 위는 노랑(+), 아래는 분홍(−) */
  const terms = s => { const t = []; s.replace(/−/g, '-').replace(/\s/g, '').replace(/([+-]?)(\d*)(x?)(?:\^(\d+))?/g, (m, g, c, x, p) => { if (c || x) t.push([(g === '-' ? -1 : 1) * (c || 1), x ? +(p || 1) : 0]); return ''; }); return x => t.reduce((v, [c, p]) => v + c * x ** p, 0); };
  const region = (f, a, b, la, lb, name) => {
    const w = b - a, x0 = Math.min(0, a - w * 0.3), x1 = Math.max(0, b + w * 0.3), N = 160, xs = Array.from({ length: N + 1 }, (_, i) => a + w * i / N), ys = xs.map(f).concat(0);
    const hi = Math.max(...ys), lo = Math.min(...ys), sp = hi - lo || 1, y1 = hi + sp * 0.18, y0 = lo - sp * 0.18, X = x => 28 + 304 * (x - x0) / (x1 - x0), Y = y => 196 - 172 * (y - y0) / (y1 - y0);
    const zone = (g, col) => path('M' + f1(X(a)) + ' ' + f1(Y(0)) + xs.map(x => 'L' + f1(X(x)) + ' ' + f1(Y(g(f(x))))).join('') + 'L' + f1(X(b)) + ' ' + f1(Y(0)) + 'Z', 'none', col, 0, { 'fill-opacity': 0.75 });
    let s = zone(v => Math.max(0, v), '#ffd84d') + zone(v => Math.min(0, v), '#ffa3bd'), d = '', pen = false;
    s += arrow(14, Y(0), 350, Y(0), INK, 2.5) + arrow(X(0), 206, X(0), 10, INK, 2.5) + word(346, Y(0) - 9, 'x', 15) + word(X(0) + 13, 18, 'y', 15);
    [a, b].forEach(x => { s += path(M([[X(x), Y(0)], [X(x), Y(f(x))]]), RED, 'none', 3, dash); });
    for (let i = 0; i <= 240; i++) { const x = x0 + (x1 - x0) * i / 240, y = f(x); if (!Number.isFinite(y) || y < y0 || y > y1) { pen = false; continue; } d += (pen ? 'L' : 'M') + f1(X(x)) + ' ' + f1(Y(y)); pen = true; }
    s += path(d, BLUE, 'none', 4);
    [[a, la], [b, lb]].forEach(([x, l]) => { if (l === undefined) return; const up = f(x) < 0; s += circ(f1(X(x)), f1(Y(0)), 5, RED) + word(X(x) + (Math.abs(x) < 1e-9 ? -11 : 0), Y(0) + (up ? -10 : 21), l, 17, RED); });
    return svg(W, H, s + (name ? word(180, 224, 'y = ' + name, 16, BLUE) : ''), 'pic geo');
  };
  const areaOf = s => { const f = terms(/y = (.*?) (?:와|and)/.exec(s)[1]), c = f(0), p = (f(1) + f(-1)) / 2 - c, q = (f(1) - f(-1)) / 2, D = Math.sqrt(q * q - 4 * p * c), r = [(-q - D) / (2 * p), (-q + D) / (2 * p)].sort((x, y) => x - y); return region(f, r[0], r[1]); };
  const integrand = s => /\] (.*?) dx/.exec(s)[1].replace(/^\((.*)\)$/, '$1');
  const nice = s => s.replace(/\^2/g, '²').replace(/\^3/g, '³').replace('e^x', 'eˣ');

  /* 원 위의 점(각도) */
  const on = (d, r = 1) => [r * cos(d), r * sin(d)];
  const sector = (deg, a, r, l = '') => {
    const P = { O: [0, 0], A: [1, 0], B: on(deg) }, big = deg > 180;
    return fig(P, [circle('O', 1, '#f6f8fd'), c => { const o = c.X('O'), p = c.X('A'), q = c.X('B'), R = f1(c.k); return path('M' + f1(o[0]) + ' ' + f1(o[1]) + 'L' + f1(p[0]) + ' ' + f1(p[1]) + 'A' + R + ' ' + R + ' 0 ' + (big ? 1 : 0) + ' 0 ' + f1(q[0]) + ' ' + f1(q[1]) + 'Z', INK, '#ffe08a', 3.5) + (() => { const e = [o[0] + 24, o[1]], g = [o[0] + 24 * cos(deg), o[1] - 24 * sin(deg)]; return path('M' + f1(e[0]) + ' ' + f1(e[1]) + 'A24 24 0 ' + (big ? 1 : 0) + ' 0 ' + f1(g[0]) + ' ' + f1(g[1]), RED, 'none', 3); })() + mark(o[0] + 44 * cos(deg / 2), o[1] - 44 * sin(deg / 2), a, '#b34700') + (l === '' ? '' : mark(o[0] + (c.k + 30) * cos(deg / 2), o[1] - (c.k + 16) * sin(deg / 2), l, RED)); }, at([0.55, 0], r, { dy: 15, fill: BLUE })], { box: cbox(1), pad: 24, at: { O: [-14, 6], A: [15, 0] } });
  };

  /* ---------- 입체도형 ---------- */
  const ell = (x, y, rx, ry, fill, more = {}) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (more.w || 3.5) + '"' + (more.dash ? ' stroke-dasharray="7 5"' : '') + '/>';
  const cylinder = (r, h) => svg(W, H, path('M95 45V185A85 24 0 0 0 265 185V45', INK, SKY, 3.5) + path('M95 185A85 24 0 0 1 265 185', INK, 'none', 2, dash) + ell(180, 45, 85, 24, '#ffe08a') + circ(180, 45, 4, INK) + path('M180 45H265', RED, 'none', 3.5) + word(222, 40, r, 17, RED) + path('M285 45V185M279 45h12M279 185h12', BLUE, 'none', 2.5) + word(318, 121, h, 17, BLUE), 'pic geo');
  const cone = (r, h, l) => svg(W, H, path('M180 18L90 185A90 24 0 0 0 270 185Z', INK, '#ffe3ea', 3.5) + path('M90 185A90 24 0 0 1 270 185', INK, 'none', 2, dash) + path('M180 185H270', RED, 'none', 3.5) + circ(180, 185, 4, INK) + word(222, 178, r, 17, RED) + (h ? path('M180 18V185', BLUE, 'none', 3, dash) + path('M180 173h12v12', RED, 'none', 2) + word(148, 120, h, 17, BLUE) : '') + (l ? path('M180 18L270 185', '#8b3fd9', 'none', 5) + word(262, 95, l, 17, '#8b3fd9') : ''), 'pic geo');
  const ballOf = (r, half) => svg(W, H, (half ? path('M80 75A100 100 0 0 0 280 75', INK, C.mint, 3.5) + ell(180, 75, 100, 26, '#ffe08a') : circ(180, 115, 95, C.mint, { stroke: INK, 'stroke-width': 3.5 }) + path('M85 115A95 25 0 0 0 275 115', INK, 'none', 2.5) + path('M85 115A95 25 0 0 1 275 115', INK, 'none', 2, dash)) + path('M180 ' + (half ? 75 : 115) + 'H' + (half ? 280 : 275), RED, 'none', 3.5) + circ(180, half ? 75 : 115, 4.5, INK) + word(228, half ? 68 : 107, r, 17, RED), 'pic geo');
  const V3 = { A: [75, 75], B: [75, 195], C: [235, 195], D: [235, 75], E: [140, 30], F: [140, 150], G: [300, 150], H: [300, 30] };
  const N3 = { A: [-14, 0], B: [-14, 10], C: [4, 22], D: [-13, 20], E: [-6, -8], F: [14, 18], G: [15, 6], H: [14, -2] };
  const cuboid = (hi, a = '', b = '', c = '') => {
    const e = (s, col = INK, w = 3.5, hid) => path(M([V3[s[0]], V3[s[1]]]), col, 'none', w, hid ? dash : {});
    return svg(W, H, path(M([V3.A, V3.B, V3.C, V3.D]) + 'Z', 'none', SKY, 0) + path(M([V3.A, V3.D, V3.H, V3.E]) + 'Z', 'none', '#fff1c2', 0) + path(M([V3.D, V3.C, V3.G, V3.H]) + 'Z', 'none', '#e9defc', 0) + ['EF', 'FG', 'FB'].map(s => e(s, '#7a86a3', 2.5, true)).join('') + ['AB', 'BC', 'CD', 'DA', 'AE', 'EH', 'HD', 'HG', 'GC'].map(s => e(s)).join('') + (hi ? e(hi, RED, 7) : '') + (hi ? Object.keys(V3).map(n => word(V3[n][0] + N3[n][0], V3[n][1] + N3[n][1], n, 17)).join('') : '') + word(155, 217, a, 17, BLUE) + word(294, 192, b, 17, BLUE) + word(40, 140, c, 17, BLUE), 'pic geo');
  };
  const pyramid = (a, b, h) => svg(W, H, path('M170 20L70 165L215 205L300 150Z', INK, '#ffe3ea', 3.5) + path('M170 20L215 205', INK, 'none', 3.5) + path('M70 165L155 118L300 150M155 118L170 20', '#7a86a3', 'none', 2.5, dash) + path('M170 20L185 160', BLUE, 'none', 3, dash) + word(125, 212, a, 17, INK) + word(292, 194, b, 17, INK) + word(222, 112, h, 17, BLUE), 'pic geo');
  const prism = (n, rt, rb) => {
    const ring = (r, y, off) => Array.from({ length: n }, (_, i) => { const t = 360 * i / n + off; return [180 + r * cos(t), y + r * 0.32 * sin(t)]; }), off = n % 2 ? 90 : 90 + 180 / n, t = ring(rt, 42, off), b = ring(rb, 178, off);
    const back = i => b[i][1] < 178 - 0.1, side = i => path(M([t[i], b[i]]), back(i) ? '#7a86a3' : INK, 'none', back(i) ? 2 : 3.5, back(i) ? dash : {});
    return svg(W, H, path(M(b) + 'Z', 'none', SKY, 0) + b.map((p, i) => { const j = (i + 1) % n, h = (p[1] + b[j][1]) / 2 < 178 - 0.1; return path(M([p, b[j]]), h ? '#7a86a3' : INK, 'none', h ? 2 : 3.5, h ? dash : {}); }).join('') + t.map((_, i) => side(i)).join('') + (rt ? path(M(t) + 'Z', INK, '#ffe08a', 3.5) : '') + b.concat(rt ? t : [t[0]]).map(p => circ(f1(p[0]), f1(p[1]), 4, RED)).join(''), 'pic geo');
  };
  const cube = (s, v) => { const x = (W - s * 1.35) / 2, y = 52 + (110 - s), d = s * 0.35; return svg(W, H, rect(x, y + d, s, s, SKY, 0, { stroke: INK, 'stroke-width': 3.5 }) + path('M' + x + ' ' + (y + d) + 'l' + d + ' ' + -d + 'h' + s + 'l' + -d + ' ' + d + 'M' + (x + s) + ' ' + (y + d) + 'l' + d + ' ' + -d + 'v' + s + 'l' + -d + ' ' + d, INK, '#fff1c2', 3.5) + mark(x + s / 2, y + d + s / 2, v, BLUE, 20), 'pic geo'); };

  /* ---------- 문제별 그림: '단원.수준.유형' ---------- */
  const val = (s, re) => { const m = re.exec(s); return m ? +m[1] : null; };
  const deg = v => v + '°';
  const cong = (s, ask) => {
    const S = {}, A = {}; let m; const rs = /(AB|BC|CA) = (?:DE|EF|FD) = (\d+)/g, ra = /∠([ABC]) = ∠[DEF] = (\d+)/g;
    while ((m = rs.exec(s))) S[m[1]] = +m[2]; while ((m = ra.exec(s))) A[m[1]] = +m[2];
    const ks = Object.keys(S), ka = Object.keys(A); let P;
    if (ka.length > 1) { ['A', 'B', 'C'].forEach(k => { if (!A[k]) P = k; }); const f = Object.assign({}, A); if (P) f[P] = 180 - Object.values(A).reduce((x, y) => x + y); P = triAng(f.A, f.B); }
    else if (ks.length === 3) P = triSSS(S.BC, S.CA, S.AB);
    else if (ks.length === 2 && ka.length) { const o = { A: 'BC', B: 'CA', C: 'AB' }[ka[0]], [x, y] = ks.map(k => S[k]), z = Object.assign({}, S, { [o]: Math.sqrt(x * x + y * y - 2 * x * y * cos(A[ka[0]])) }); P = triSSS(z.BC, z.CA, z.AB); }
    else P = triAng(65, 62);
    const to = { A: 'D', B: 'E', C: 'F' }, nb = { A: ['B', 'C'], B: ['A', 'C'], C: ['A', 'B'] };
    return two(P, 1, [k => k, k => to[k]].map(f => ka.map(k => ang(f(k), f(nb[k][0]), f(nb[k][1]), deg(A[k]))).concat(ks.map(k => seg(f(k[0]), f(k[1]), { label: S[k], col: RED, w: 4.5 })))));
  };
  const right = (a, b, la, lb, lc, extra = [], more = {}) => tri({ A: [0, b], B: [0, 0], C: [a, 0] }, [ang('B', 'A', 'C'), seg('B', 'C', { label: la }), seg('A', 'B', { label: lb }), seg('A', 'C', { label: lc })].concat(extra), more);
  /* ∠B = 90°, A 왼쪽 아래 (삼각비) */
  const trig = (ab, bc, l = {}, th = '') => tri({ A: [0, 0], B: [ab, 0], C: [ab, bc] }, [ang('B', 'A', 'C'), ang('A', 'B', 'C', th, { r: 34 })].concat(Object.keys(l).map(k => seg(k[0], k[1], { label: l[k] }))));
  const thin = a => Object.assign({ col: '#4f7cff', fill: BLUE }, a < 32 ? { r: 24, d: 44 } : {});
  const corner = (e, inn, ext) => fig({ v: [0, 0], a: [-1.5, 0], b: on(e, 1.3), c: [1.4, 0] }, [seg('a', 'v'), seg('v', 'b'), seg('v', 'c', { dash: true, col: '#7a86a3', w: 2.5 }), ang('v', 'a', 'b', inn, { col: '#4f7cff', fill: BLUE, r: 24 }), ext === '' ? () => '' : ang('v', 'c', 'b', ext, { r: 40 }), at([-1.1, 0.75], 'n = ?')], { groups: [['v']] });
  const inscribed = (c, top, centre) => { const P = { O: [0, 0], P: on(105), A: on(270 - c / 2), B: on(270 + c / 2) }; return fig(P, [circle('O', 1), seg('P', 'A', { col: BLUE }), seg('P', 'B', { col: BLUE }), seg('O', 'A', { col: RED }), seg('O', 'B', { col: RED }), ang('P', 'A', 'B', top, thin(c / 2)), ang('O', 'A', 'B', centre, { r: 20 })], { box: cbox(1), pad: 24, inner: ['O'], at: { O: [0, -16] } }); };
  const centroid = (els, more) => { const P = { A: [1.6, 3], B: [0, 0], C: [4.4, 0], D: [2.2, 0], G: [2, 1] }; return fig(P, [poly(['A', 'B', 'C'])].concat(els), Object.assign({ inner: ['D', 'G'], at: { D: [0, 19], G: [18, -8] } }, more)); };
  const sticks = arr => { const k = 280 / Math.max(...arr); return svg(W, H, arr.map((v, i) => rect(40, 34 + i * 62, f1(v * k), 20, [C.blue, C.pink, C.green][i], 10, { stroke: INK, 'stroke-width': 2.5 }) + word(40 + v * k / 2, 26 + i * 62, v, 19)).join(''), 'pic geo'); };
  const open3 = (a, b, x) => { const P = triSSS(b, Math.sqrt(a * a + b * b - 2 * a * b * cos(65)), a); return tri(P, [seg('A', 'B', { label: a }), seg('B', 'C', { label: b }), seg('A', 'C', { label: x, col: RED, dash: true })]); };
  const twoSides = (a, b, g) => { const P = { C: [0, 0], B: [a, 0], A: on(g, b) }; return tri(P, [ang('C', 'B', 'A', deg(g)), seg('C', 'B', { label: a }), seg('C', 'A', { label: b })], { groups: [['A', 'B', 'C']] }); };
  const para = (t, ab, bc, els) => { const A = on(180 - t, ab), P = { B: [0, 0], C: [bc, 0], A, D: [A[0] + bc, A[1]] }; return fig(P, [poly(['A', 'B', 'C', 'D'])].concat(els)); };
  const incentre = (a, top, ce) => {
    const B = (180 - a) * 0.54, P = triAng(a, B), l = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), s = [l(P.B, P.C), l(P.A, P.C), l(P.A, P.B)], p = s[0] + s[1] + s[2];
    P.I = [0, 1].map(i => (s[0] * P.A[i] + s[1] * P.B[i] + s[2] * P.C[i]) / p);
    return tri(P, [circle('I', P.I[1], '#ffffff'), seg('I', 'B', { col: RED }), seg('I', 'C', { col: RED }), seg('I', 'A', { col: RED, dash: true, w: 2.5 }), ang('A', 'B', 'C', top, thin(a)), ang('I', 'B', 'C', ce, { r: 18 })], { inner: ['I'], at: { I: [13, -12] } });
  };
  const outcentre = (a, top, ce) => { const P = { O: [0, 0], A: on(100), B: on(270 - a), C: on(270 + a) }; return fig(P, [circle('O', 1), poly(['A', 'B', 'C']), seg('O', 'B', { col: RED }), seg('O', 'C', { col: RED }), seg('O', 'A', { col: RED, dash: true, w: 2.5 }), ang('A', 'B', 'C', top, thin(a)), ang('O', 'B', 'C', ce, { r: 18 })], { box: cbox(1), pad: 24, inner: ['O'], at: { O: [14, -9] } }); };
  const square = (a, k) => { const t = Math.tan(a * RAD), P = { A: [0, 1], B: [0, 0], C: [1, 0], D: [1, 1], E: [t, 0], F: [1, t] }; return fig(P, [poly(['A', 'B', 'C', 'D'], '#fff'), poly(['A', 'B', 'E']), poly(['B', 'C', 'F'], '#ffd3e0', { 'fill-opacity': 0.75 }), ang('B', 'A', 'C'), ang('C', 'B', 'D'), ang('A', 'B', 'E', deg(a), { r: 32, d: Math.max(48, 14 / sin(a / 2)) }), seg('B', 'E', { line: false, ticks: 1 }), seg('C', 'F', { line: false, ticks: 1 }), k ? ang('F', 'B', 'C', '?', { r: 18 }) : ang('B', 'C', 'F', '?', { r: 34, d: a < 24 ? 104 : 72 })], { pad: 26, at: { E: [0, 17], F: [16, 0] } }); };
  const strip = a => {
    const cot = v => cos(v) / sin(v), Q = [cot(a), 1], R = [cot(2 * a), 1], d = [cos(2 * a), sin(2 * a)], T = 1 / sin(2 * a) + 1, q = Q[0] * d[0] + Q[1] * d[1], L = Math.min(-2, R[0] - 1);
    return fig({ p: [0, 0], q: Q, r: R }, [c => path(M([[L, 0], [0, 0], Q, [L, 1]].map(c.X)) + 'Z', INK, SKY, 3) + path(M([[0, 0], [T * d[0], T * d[1]], [Q[0] + (T - q) * d[0], Q[1] + (T - q) * d[1]], Q].map(c.X)) + 'Z', INK, '#ffd3e0', 3, { 'fill-opacity': 0.8 }) + path(M([[0, 0], Q, R].map(c.X)) + 'Z', INK, '#ffe08a', 3.5), seg('p', 'q', { col: RED, w: 5 }), ang('q', 'p', 'r'), at('q', deg(a), { dx: 10, dy: -20, fill: '#b34700' }), ang('r', 'p', 'q', '?')], { box: [[L, 0], [T * d[0], T * d[1]], [Q[0] + (T - q) * d[0], Q[1] + (T - q) * d[1]], [1.6, 0]], groups: [['p', 'q', 'r']], pad: 26 });
  };
  const clock = (h, m) => { const hh = 30 * (h % 12) + m / 2, mm = 6 * m, p = (d, r) => [180 + r * sin(d), 115 - r * cos(d)]; let df = ((mm - hh) % 360 + 360) % 360; const s0 = df > 180 ? mm : hh; if (df > 180) df = 360 - df; const e = p(s0, 34), g = p(s0 + df, 34), l = p(s0 + df / 2, 56); return svg(W, H, circ(180, 115, 105, '#fff', { stroke: INK, 'stroke-width': 5 }) + Array.from({ length: 60 }, (_, i) => path(M([p(i * 6, 104), p(i * 6, i % 5 ? 99 : 94)]), INK, 'none', i % 5 ? 1.2 : 3)).join('') + Array.from({ length: 12 }, (_, i) => { const q = p(30 * (i + 1), 80); return word(q[0], q[1] + 6, i + 1, 17); }).join('') + path('M180 115L' + f1(e[0]) + ' ' + f1(e[1]) + 'A34 34 0 0 1 ' + f1(g[0]) + ' ' + f1(g[1]) + 'Z', ORG, ORG, 2.5, { 'fill-opacity': 0.4 }) + path(M([[180, 115], p(hh, 52)]), INK, 'none', 8) + path(M([[180, 115], p(mm, 74)]), BLUE, 'none', 5) + circ(180, 115, 7, RED) + mark(l[0], l[1], '?'), 'pic geo'); };

  const Q = {
    'g1u5.0.0': () => grid([12, 7.6].map(Math.floor)),
    'g1u5.0.1': n => grid([14, 9], { pts: [[n[0], n[1], '(' + n[0] + ', ' + n[1] + ')', 0, n[1] < 0 ? 22 : -12]] }),
    'g1u5.2.2': n => grid([14, 9], { poly: [[n[0], n[1]], [n[2], n[3]], [n[4], n[5]]], pts: [[n[0], n[1], 'A', -14, 6], [n[2], n[3], 'B', 14, 6], [n[4], n[5], 'C', 0, -10]] }),
    'g1u6.0.0': n => { const a = n[0]; return fig({ o: [0, 0], a: [1, 0], b: on(a), c: [-1, 0], d: on(a + 180) }, [seg('a', 'c'), seg('b', 'd', { col: BLUE }), ang('o', 'a', 'b', deg(a)), ang('o', 'b', 'c', '?', { col: '#4f7cff', r: 34 }), dot('o', INK)], { box: [[-1.6, -0.9], [1.6, 0.9]], groups: [['o']], pad: 14 }); },
    'g1u6.0.1': (n, s) => { const ab = val(s, /AB = (\d+)/); return fig({ A: [0, 0], N: [1, 0], M: [2, 0], B: [4, 0] }, [seg('A', 'B', { w: 5, col: BLUE }), seg('A', 'N', { line: false, ticks: 1 }), seg('N', 'M', { line: false, ticks: 1 }), c => { const p = c.X('A'), q = c.X('B'), r = c.X('N'), arc = (u, v, h) => path('M' + f1(u[0]) + ' ' + f1(u[1] - 8) + 'Q' + f1((u[0] + v[0]) / 2) + ' ' + f1(u[1] + h) + ' ' + f1(v[0]) + ' ' + f1(v[1] - 8), '#7a86a3', 'none', 2, dash); return arc(p, q, -110) + word((p[0] + q[0]) / 2, p[1] - 66, ab + ' cm', 18, BLUE) + path('M' + f1(r[0]) + ' ' + (r[1] + 34) + 'Q' + f1((r[0] + q[0]) / 2) + ' ' + (r[1] + 95) + ' ' + f1(q[0]) + ' ' + (q[1] + 34), RED, 'none', 2, dash) + mark((r[0] + q[0]) / 2, r[1] + 68, '?'); }], { at: { A: [0, 22], N: [0, 22], M: [0, 22], B: [0, 22] } }); },
    'g1u6.1.0': n => { const a = n[0], t = a > 90 ? a : 180 - a, c = cos(180 - t) / sin(180 - t), g = a < 90; /* 아래 점은 예각, 위 점은 둔각 */
      return fig({ p: [c, 1], q: [0, 0], a: [c + 1.6, 1], b: [1.6 + c, 0], u: [c * 1.45, 1.45], v: [-0.45 * c, -0.45] }, [seg([-1.6, 1], 'a', { w: 4 }), seg([-1.6, 0], 'b', { w: 4 }), seg('u', 'v', { col: BLUE, w: 4 }), ang('p', 'a', 'q', g ? '?' : deg(a), { r: 22 }), ang('q', 'b', 'p', g ? deg(a) : '?', { r: 26 }), at('a', 'l', { dx: 16 }), at('b', 'm', { dx: 16 })], { box: [[-1.6, 0]], groups: [['p', 'q']], pad: 24 }); },
    'g1u6.1.1': (n, s) => cuboid(/모서리 ([A-H]{2})/.exec(s)[1]),
    'g1u6.1.2': (n, s) => { const v = s.match(/(\d*)x°/g).map(t => parseInt(t, 10) || 1), x = 180 / v.reduce((a, b) => a + b), p = 180 - v[0] * x, q = p - v[1] * x; return fig({ o: [0, 0], a: [-1.3, 0], d: [1.3, 0], b: on(p, 1.15), c: on(q, 1.15) }, [seg('a', 'd', { w: 4.5 }), seg('o', 'b', { col: BLUE }), seg('o', 'c', { col: BLUE }), ang('o', 'a', 'b', '', { r: 34 }), ang('o', 'b', 'c', '', { r: 42, col: '#4f7cff' }), ang('o', 'c', 'd', '', { r: 34, col: C.green }), dot('o')].concat([[180 - v[0] * x / 2, 0], [(p + q) / 2, 1], [q / 2, 2]].map(([t, i]) => at(on(t, 0.98), (v[i] === 1 ? '' : v[i]) + 'x°', { fill: '#b34700' }))), { groups: [['o']], pad: 26 }); },
    'g1u6.2.0': n => { const nn = n, a = nn[0], b = nn[1], P = { p: [cos(a) / sin(a), 1], q: [0, 0], r: [cos(b) / sin(b), -1] }, m = Math.max(P.p[0], P.r[0]) + 0.4; return fig(P, [seg([-0.7, 1], [m, 1], { w: 4 }), seg([-0.7, -1], [m, -1], { w: 4 }), seg('p', 'q', { col: BLUE, w: 4.5 }), seg('q', 'r', { col: BLUE, w: 4.5 }), ang('p', [-9, 1], 'q', deg(a)), ang('r', [-9, -1], 'q', deg(b)), ang('q', 'p', 'r', 'x', { col: '#4f7cff', r: 20 }), at([m, 1], 'l', { dx: 14 }), at([m, -1], 'm', { dx: 14 })], { box: [[-0.7, 1], [m, -1]], groups: [['p', 'q', 'r']], pad: 24 }); },
    'g1u6.2.1': (n, s) => clock(n[0], val(s, /(\d+)분/) || 0),
    'g1u6.2.2': n => strip(n[0]),
    'g1u7.0.0': n => open3(n[0], n[1], '?'),
    'g1u7.0.1': n => two(triAng(n[0], n[1]), 1, [[ang('A', 'B', 'C', deg(n[0])), ang('C', 'A', 'B', '?', { col: C.green })], [ang('E', 'D', 'F', deg(n[1]), { col: '#4f7cff', fill: BLUE })]]),
    'g1u7.1.0': (n, s) => cong(s),
    'g1u7.2.0': n => open3(n[0], n[1], 'x'),
    'g1u7.2.1': (n, s) => square(n[0], s.includes('∠BFC의')),
    'g1u7.2.2': n => { const a = n[0], r = sin(a) / sin(60 - a), P = { A: [0, 0], B: [1, 0], C: [1 + r, 0], D: [0.5, sin(60)], E: [1 + r / 2, r * sin(60)] }; return fig(P, [poly(['A', 'B', 'D']), poly(['B', 'C', 'E'], '#ffd3e0'), seg('A', 'E', { col: RED }), seg('C', 'D', { col: RED }), ang('A', 'B', 'E', deg(a), { r: 30 }), ang('C', 'B', 'D', '?', { r: 30, col: '#4f7cff' })], { at: { A: [-8, 18], B: [0, 19], C: [8, 18], D: [-8, -14], E: [8, -14] }, pad: 34 }); },
    'g1u8.0.0': (n, s) => { const k = n[0]; const many = k > 14, P = {}; for (let i = 0; i < k; i++) P['p' + i] = on(90 + 360 * i / k); const ks = Object.keys(P); return fig(P, [poly(ks, C.mint)].concat(many ? [] : s.includes('대각선') ? ks.slice(2, -1).map(q => seg('p0', q, { col: RED, w: 2.5 })) : ks.map((q, i) => ang(q, ks[(i + 1) % k], ks[(i + k - 1) % k], '', { r: 16 }))).concat(many ? [] : ks.map(q => dot(q, INK)), [at([0, -0.15], k + '각형', { size: 20 })]), { groups: [ks], pad: 16 }); },
    'g1u8.0.1': n => { const P = triAng(n[0], n[1]); P.x = [1.45, 0]; return tri(P, [seg('C', 'x', { col: BLUE, dash: true }), ang('A', 'B', 'C', deg(n[0])), ang('B', 'A', 'C', deg(n[1])), ang('C', 'A', 'x', '?', { col: '#4f7cff' })], { at: { C: [0, 20] } }); },
    'g1u8.1.0': (n, s) => /^정/.test(s) ? (n[0] > 12 ? corner(360 / n[0], '?', '').replace('>n = ?<', '>정' + n[0] + '각형<').replace('width="64"', 'width="64" opacity="0"') : (() => { const k = n[0], P = {}; for (let i = 0; i < k; i++) P['p' + i] = on(90 + 360 * i / k); const ks = Object.keys(P); return fig(P, [poly(ks, C.mint)].concat(ks.map(q => dot(q, INK)), [ang('p0', 'p1', 'p' + (k - 1), '?'), at([0, -0.2], '정' + k + '각형', { size: 19 })]), { groups: [ks], pad: 16 }); })()) : s.includes('외각') ? corner(n[0], '', deg(n[0])) : corner(180 - n[0], deg(n[0]), ''),
    'g1u8.1.1': (n, s) => sector(n[1], deg(n[1]), n[0] + ' cm', s.includes('호의') ? '?' : ''),
    'g1u8.2.0': (n, s) => s.includes('중심각') ? sector(90, '?', val(s, /반지름의 길이가 (\d+)/) + ' cm', /호의 길이가 (\d*π)/.exec(s)[1]) : sector(110, '', n[0] + ' cm', /호의 길이가 (\d*π)/.exec(s)[1]),
    'g1u8.2.1': n => sector(n[1], deg(n[1]), n[0] + ' cm'),
    'g1u8.2.2': n => { const [a, R, r] = n, q = r / R; return fig({ O: [0, 0], a: [1, 0], b: on(a) }, [c => { const o = c.X('O'), A = (k, t) => f1(o[0] + c.k * k * cos(t)) + ' ' + f1(o[1] - c.k * k * sin(t)), g = c.k * q; return path('M' + A(1, 0) + 'A' + f1(c.k) + ' ' + f1(c.k) + ' 0 0 0 ' + A(1, a) + 'L' + A(q, a) + 'A' + f1(g) + ' ' + f1(g) + ' 0 0 1 ' + A(q, 0) + 'Z', INK, '#ffe08a', 3.5); }, seg('O', on(0, q)), seg('O', on(a, q)), ang('O', 'a', a === 180 ? on(179.99) : 'b', deg(a), { r: 20 }), at(on(a / 2, (1 + q) / 2), '?'), c => { const o = c.X('O'); return word(o[0] + c.k * q / 2, o[1] + 20, r + ' cm', 15, BLUE) + path('M' + f1(o[0]) + ' ' + f1(o[1] + 30) + 'h' + f1(c.k), RED, 'none', 2) + word(o[0] + c.k / 2, o[1] + 46, R + ' cm', 15, RED); }], { box: [[a > 90 ? -1 : 0, a >= 90 ? 1 : sin(a)], [1, -0.3]], pad: 18, at: { O: [-13, 4] } }); },
    'g1u9.0.0': (n, s) => prism(n[0], s.includes('뿔대') ? 52 : s.includes('뿔') ? 0 : 88, 88),
    'g1u9.1.0': (n, s) => (s.includes('원뿔') ? cone : cylinder)(n[0] + ' cm', n[1] + ' cm'),
    'g1u9.1.1': n => ballOf(n[0] + ' cm'),
    'g1u9.1.2': (n, s) => { const v = n.map(x => x + ' cm'); return s.includes('사각뿔') ? pyramid(...v) : cuboid('', ...v); },
    'g1u9.2.0': n => cylinder(n[0] + ' cm', n[1] + ' cm'),
    'g1u9.2.1': n => cone(n[0] + ' cm', '', n[1] + ' cm'),
    'g1u9.2.2': (n, s) => ballOf(n[0] + ' cm', s.includes('반구')),
    'g1u9.2.3': n => { const t = 360 * n[0] / n[1]; return pair(cone(n[0] + ' cm', '', n[1] + ' cm'), sector(t, '?', n[1] + ' cm')); },

    'g2u6.0.0': n => { const a = n[0]; return tri(triAng(a, 90 - a / 2), [ang('A', 'B', 'C', deg(a)), ang('B', 'A', 'C', '?', { col: '#4f7cff' }), seg('A', 'B', { line: false, ticks: 2 }), seg('A', 'C', { line: false, ticks: 2 })]); },
    'g2u6.0.1': (n, s) => { const b = n[0], P = triAng(180 - 2 * b, b), e = s.includes('외각'); if (e) P.x = [1.45, 0]; return tri(P, [e ? seg('C', 'x', { col: BLUE, dash: true }) : () => '', ang('B', 'A', 'C', deg(b)), e ? ang('C', 'A', 'x', '?', { col: '#4f7cff' }) : ang('A', 'B', 'C', '?', { col: '#4f7cff' }), seg('A', 'B', { line: false, ticks: 2, t: 0.36 }), seg('A', 'C', { line: false, ticks: 2, t: 0.36 })], e ? { at: { C: [0, 20] } } : {}); },
    'g2u6.1.0': (n, s) => (s.includes('내심') ? incentre : outcentre)(n[0], deg(n[0]), '?'),
    'g2u6.1.1': (n, s) => s.includes('내심') ? incentre(2 * (n[0] - 90), '?', deg(n[0])) : outcentre(n[0] / 2, '?', deg(n[0])),
    'g2u6.2.0': n => { const a = 180 * n[0] / (n[0] + n[1]); return para(180 - a, 1, 1.7, [ang('A', 'B', 'D', '×' + n[0]), ang('B', 'A', 'C', '×' + n[1], { col: '#4f7cff', fill: BLUE }), ang('C', 'B', 'D', '?')]); },
    'g2u6.2.1': n => para(65, n[0], n[1], [seg('A', 'B', { label: n[0], ticks: 1 }), seg('B', 'C', { label: n[1], ticks: 2 }), seg('C', 'D', { ticks: 1 }), seg('A', 'D', { ticks: 2 })]),
    'g2u7.0.0': (n, s) => two(triAng(62, 70), 1.7, [sim, [seg('A', 'B', { label: val(s, /AB = (\d+)/) }), seg('B', 'C', { label: val(s, /BC = (\d+)/) }), seg('D', 'E', { label: val(s, /DE = (\d+)/) }), seg('E', 'F', { label: '?' })]]),
    'g2u7.1.0': n => two(triAng(62, 70), Math.min(1.9, n[1] / n[0]), [[], [c => { const p = c.cen('A'); return word(p[0], p[1] + 16, n[2], 18, BLUE); }, c => { const p = c.cen('D'); return mark(p[0], p[1] + 10, '?'); }, seg('B', 'C', { label: n[0], fill: RED }), seg('E', 'F', { label: n[1], fill: RED })]]),
    'g2u7.1.1': n => pair(cube(110 * Math.max(0.5, n[0] / n[1]), n[2]), cube(110, '?')),
    'g2u7.2.0': n => centroid([seg('A', 'D', { col: RED }), seg('B', [3, 1.5], { col: '#7a86a3', w: 2, dash: true }), seg('C', [0.8, 1.5], { col: '#7a86a3', w: 2, dash: true }), seg('B', 'D', { line: false, ticks: 2 }), seg('D', 'C', { line: false, ticks: 2 }), at([1.45, 2], '?'), dot('G'), at([4, 2.6], 'AD = ' + n[0], { fill: BLUE })]),
    'g2u7.2.1': n => centroid([poly(['G', 'B', 'C'], '#ffe08a'), seg('A', 'G', { col: RED }), at([2.2, 0.38], '?'), dot('G'), at([3.9, 2.6], '△ABC = ' + n[0], { fill: BLUE })]),
    'g2u8.0.0': n => right(n[1], n[0], n[1], n[0], '?'),
    'g2u8.0.1': n => right(n[1], n[0], n[1], n[0], 'x'),
    'g2u8.1.0': n => { const b = Math.sqrt(n[0] ** 2 - n[1] ** 2); return right(b, n[1], '?', n[1], n[0]); },
    'g2u8.1.1': n => { const b = Math.sqrt(n[0] ** 2 - n[1] ** 2); return right(b, n[1], 'x', n[1], n[0]); },
    'g2u8.2.0': n => { const [p, q] = n, h = Math.hypot(p, q), x = p * p / h, y = p * q / h; return tri({ A: [x, y], B: [0, 0], C: [h, 0], H: [x, 0] }, [ang('A', 'B', 'C'), seg('A', 'H', { col: RED, dash: true }), ang('H', 'A', 'C'), seg('A', 'B', { label: p }), seg('A', 'C', { label: q }), at([x, y / 2], '?', { dx: 22, dy: 8 })], { inner: ['H'], at: { H: [0, 20] } }); },
    'g2u8.2.1': n => sticks(n.slice(0, 3)),
    'g3u5.0.0': n => { const t = n[0]; return trig(cos(t), sin(t), {}, deg(t)); },
    'g3u5.0.1': () => pair(trig(Math.sqrt(3), 1, { AB: '√3', BC: '1', CA: '2' }, '30°'), trig(1, 1, { AB: '1', BC: '1', CA: '√2' }, '45°')),
    'g3u5.1.0': (n, s) => { const ab = val(s, /AB = (\d+)/), bc = val(s, /BC = (\d+)/); return trig(ab, bc, { AB: ab, BC: bc, CA: val(s, /AC = (\d+)/) }); },
    'g3u5.1.1': (n, s) => { const ac = val(s, /AC = (\d+)/), m = /(sin|cos) A = \{(\d+)\|(\d+)\}/.exec(s), p = ac * m[2] / m[3], q = Math.sqrt(ac * ac - p * p), sn = m[1] === 'sin'; return trig(sn ? q : p, sn ? p : q, { CA: ac, [sn ? 'BC' : 'AB']: '?' }); },
    'g3u5.2.0': n => twoSides(...n), 'g3u5.2.1': n => twoSides(...n),
    'g3u6.0.0': n => inscribed(n[0], '?', deg(n[0])),
    'g3u6.0.1': (n, s) => s.includes('지름') ? fig({ O: [0, 0], A: [-1, 0], B: [1, 0], C: on(2 * n[0]) }, [circle('O', 1), poly(['A', 'B', 'C']), ang('A', 'B', 'C', deg(n[0])), ang('B', 'A', 'C', '?', { col: '#4f7cff' })], { box: cbox(1), pad: 24, inner: ['O'], at: { O: [0, 18], A: [-16, 0], B: [16, 0] } }) : inscribed(2 * n[0], deg(n[0]), '?'),
    'g3u6.1.0': n => { const [r, d] = n, h = Math.sqrt(r * r - d * d); return fig({ O: [0, 0], A: [-h, -d], B: [h, -d], H: [0, -d] }, [circle('O', r), seg('A', 'B', { col: BLUE, w: 5 }), seg('O', 'H', { col: RED }), seg('O', 'B'), ang('H', 'O', 'B'), at([0, -d / 2], d, { dx: -14, fill: RED }), at([h / 2, -d / 2], r, { dx: 8, dy: -12, fill: BLUE }), at([-r * 1.35, r * 0.8], 'AB = ?')], { box: cbox(r), pad: 20, inner: ['O', 'H'], at: { O: [0, -16], H: [0, 17], A: [-16, 4], B: [16, 4] } }); },
    'g3u6.1.1': n => { const [d, l] = n, h = l / 2, r = Math.hypot(d, h); return fig({ O: [0, 0], A: [-h, -d], B: [h, -d], H: [0, -d] }, [circle('O', r), seg('A', 'B', { col: BLUE, w: 5 }), seg('O', 'H', { col: RED }), seg('O', 'B'), ang('H', 'O', 'B'), at([0, -d / 2], d, { dx: -14, fill: RED }), at([h / 2, -d / 2], '?', { dx: 12, dy: -14 }), at([-r * 1.35, r * 0.8], 'AB = ' + l, { fill: BLUE })], { box: cbox(r), pad: 20, inner: ['O', 'H'], at: { O: [0, -16], H: [0, 17], A: [-16, 4], B: [16, 4] } }); },
    'g3u6.2.0': (n, s) => { const a = n[0]; if (s.includes('내접')) return fig({ A: on(98), B: on(270 - a), C: on(278), D: on(270 + a) }, [circle([0, 0], 1), poly(['A', 'B', 'C', 'D']), ang('A', 'B', 'D', deg(a)), ang('C', 'B', 'D', '?', { col: '#4f7cff' })], { box: cbox(1), pad: 28 });
      const t = 90 - a / 2; return fig({ O: [0, 0], P: [-1 / sin(a / 2), 0], A: on(180 - t), B: on(180 + t) }, [circle('O', 1), poly(['P', 'A', 'O', 'B'], '#fff1c2', { 'fill-opacity': 0.75 }), ang('A', 'P', 'O'), ang('B', 'P', 'O'), ang('P', 'A', 'B', deg(a)), ang('O', 'A', 'B', '?', { col: '#4f7cff' }), seg('P', 'A', { line: false, ticks: 1 }), seg('P', 'B', { line: false, ticks: 1 })], { box: cbox(1), pad: 28, inner: ['O'], at: { O: [15, 0], A: [2, -17], B: [2, 17] } }); },
    'h1u5.0.0': n => { const [a, b, c, d] = n; return tri({ A: [a, b], C: [c, b], B: [c, d] }, [ang('C', 'A', 'B'), seg('A', 'B', { col: RED, label: '?' })], { pad: 44 }).replace('>A</text>', '>A(' + a + ', ' + b + ')</text>').replace('>B</text>', '>B(' + c + ', ' + d + ')</text>').replace('>C</text>', '></text>').replace(/>(A|B)\(([^)]*)\)/g, m => m.replace(/-/g, '−')); },
    'h2u6.0.0': (n, s) => region(terms(integrand(s)), n[0], n[1], n[0], n[1], nice(integrand(s))),
    'h2u6.0.1': n => region(() => n[2], n[0], n[1], n[0], n[1], n[2]),
    'h2u6.1.0': (n, s) => region(terms(integrand(s)), n[0], n[1], n[0], n[1], nice(integrand(s))),
    'h2u6.1.1': (n, s) => region(terms(integrand(s)), n[0], n[1], n[0], n[1], nice(integrand(s))),
    'h2u6.2.0': (n, s) => areaOf(s), 'h2u6.2.1': (n, s) => areaOf(s),
    'h3u6.0.0': n => region(Math.exp, 0, Math.log(n[1]), 0, 'ln ' + n[1], 'eˣ'),
    'h3u6.0.1': n => region(x => n[2] * Math.exp(x), 0, Math.log(n[1]), 0, 'ln ' + n[1], n[2] + 'eˣ'),
    'h3u6.1.1': (n, s) => { const e = /\((.*?)\)\^2/.exec(s)[1], f = terms(e); return region(x => f(x) ** 2, 0, 1, 0, 1, '(' + e + ')²'); },
    'h3u6.2.0': n => region(x => n[1] * Math.log(x), 1, Math.E, 1, 'e', n[1] + ' ln x'),
    'h3u6.2.1': n => region(x => n[1] * Math.log(x) + n[2] / x, 1, Math.E, 1, 'e', n[1] + ' ln x + ' + n[2] + '/x'),
    'h3u9.0.0': n => grid([11, 7], { vec: [[n[0], n[1], 'a', BLUE], [n[2], n[3], 'b', RED]] }),
    'h3u9.1.0': n => grid([11, 7], { vec: [[n[0], n[1], 'a', BLUE], [n[2], n[3], 'b', RED]] })
  };
  MS.geoKeys = Object.keys(Q);
  MS.geoKit = { Q, W, H, word, mark, M, f1, dash, terms, nice, INK, BLUE, RED, ORG, SKY };
  MS.geoFig = q => {
    const s = q.q.ko, f = Q[q.unit + '.' + q.level + '.' + (q.v || 0)];
    return f ? f((s.match(/-?\d+/g) || []).map(Number), s) : null;
  };
  const old = MS.qfig;
  MS.qfig = q => { let r = null; if (!q.ai) try { r = MS.geoFig(q); } catch (e) { /* 예전 형식의 문제는 기존 그림 사용 */ } return r || old(q); };

  /* ---------- 개념 카드 그림 ---------- */
  const A = MS.conceptArt, E = (a, b, c) => [ang(a, b, c)];
  A.h2u6[1] = region(x => x * x / 4 + 1, 1, 4, 'a', 'b', 'f(x)');
  A.g1u6[1] = fig({ p: [0.8, 1], q: [0, 0], u: [1.16, 1.45], v: [-0.36, -0.45] }, [seg([-1.6, 1], [2.2, 1], { w: 4 }), seg([-1.6, 0], [2.2, 0], { w: 4 }), seg('u', 'v', { col: BLUE, w: 4 }), ang('p', [2, 1], 'u', 'a'), ang('q', [2, 0], 'p', 'a'), ang('p', [-1, 1], 'q', 'a', { col: '#4f7cff', fill: BLUE }), at([2.2, 1], 'l', { dx: 14 }), at([2.2, 0], 'm', { dx: 14 }), at([-1, 0.5], '동위각 = 엇각', { size: 16 })], { box: [[-1.6, 0], [2.2, 0]], groups: [['p', 'q']], pad: 24 });
  A.g1u6[2] = fig({ p: [1.2, 1], q: [0, 0], r: [0.7, -1] }, [seg([-0.9, 1], [1.9, 1], { w: 4 }), seg([-0.9, -1], [1.9, -1], { w: 4 }), seg([-0.9, 0], [1.9, 0], { dash: true, col: RED, w: 3 }), seg('p', 'q', { col: BLUE, w: 4 }), seg('q', 'r', { col: BLUE, w: 4 }), ang('p', [-1, 1], 'q', 'a'), ang('r', [-1, -1], 'q', 'b', { col: '#4f7cff', fill: BLUE }), ang('q', 'p', [2, 0], 'a'), ang('q', 'r', [2, 0], 'b', { col: '#4f7cff', fill: BLUE })], { box: [[-0.9, 1], [1.9, -1]], groups: [['p', 'q', 'r']], pad: 20 });
  const T0 = triAng(65, 62);
  A.g1u7[1] = pair(...[['SSS', ['AB', 'BC', 'CA'], []], ['SAS', ['AB', 'BC'], ['B']], ['ASA', ['BC'], ['B', 'C']]].map(([n, s, a]) => tri(T0, s.map((k, i) => seg(k[0], k[1], { col: RED, w: 5.5, ticks: i + 1 })).concat(a.map(k => ang(k, 'A', k === 'B' ? 'C' : 'B')), [at([0.5, 0.36], n, { size: 24 })]))));
  A.g1u7[2] = square(25, false).replace('>25°<', '>●<').replace(/>\?</, '>●<');
  A.g2u6[0] = tri(triAng(50, 65), [seg('A', [T0.C[0] / 2, 0], { col: RED, dash: true }), ang('B', 'A', 'C', '●'), ang('C', 'A', 'B', '●'), seg('A', 'B', { line: false, ticks: 2 }), seg('A', 'C', { line: false, ticks: 2 }), ang([0.5, 0], 'A', 'C')]);
  A.g2u6[1] = pair(outcentre(55, 'a', '2a'), incentre(64, 'a', '90° + ½a'));
  A.g2u6[2] = pair(para(62, 1, 1.5, [seg('A', 'C', { col: RED, w: 2.5 }), seg('B', 'D', { col: RED, w: 2.5 }), ang('A', 'B', 'D'), ang('C', 'B', 'D'), ang('B', 'A', 'C', '', { col: '#4f7cff' }), ang('D', 'A', 'C', '', { col: '#4f7cff' }), seg('A', 'B', { ticks: 1 }), seg('C', 'D', { ticks: 1 }), seg('B', 'C', { ticks: 2 }), seg('A', 'D', { ticks: 2 })]), A.g2u6[2]);
  A.g2u7[0] = two(triAng(62, 70), 1.7, [sim, [seg('A', 'B', { label: 'a' }), seg('B', 'C', { label: 'b' }), seg('D', 'E', { label: 'ka' }), seg('E', 'F', { label: 'kb' })]]);
  A.g2u7[2] = centroid([seg('A', 'D', { col: RED }), seg('B', [3, 1.5], { col: BLUE, w: 2.5 }), seg('C', [0.8, 1.5], { col: BLUE, w: 2.5 }), seg('B', 'D', { line: false, ticks: 2 }), seg('D', 'C', { line: false, ticks: 2 }), at([1.8, 2], '2', { dx: -14, fill: RED }), at([2.1, 0.5], '1', { dx: -14, fill: RED }), dot('G')]);
  A.g3u5[0] = tri({ A: [0, 0], B: [2, 0], C: [2, 1.25] }, [ang('B', 'A', 'C'), ang('A', 'B', 'C', 'A', { r: 34 }), seg('A', 'B', { label: '밑변' }), seg('B', 'C', { label: '높이' }), seg('A', 'C', { label: '빗변', fill: RED })]);
  A.g3u5[1] = pair(trig(Math.sqrt(3), 1, { AB: '√3', BC: '1', CA: '2' }, '30°'), trig(1, 1, { AB: '1', BC: '1', CA: '√2' }, '45°'));
  A.g3u5[2] = tri({ C: [0, 0], B: [2.4, 0], A: on(58, 1.7) }, [ang('C', 'B', 'A', 'C'), seg('A', [1.7 * cos(58), 0], { col: RED, dash: true }), ang([1.7 * cos(58), 0], 'A', 'B'), seg('C', 'B', { label: 'a' }), seg('C', 'A', { label: 'b' }), at([1.7 * cos(58), 0.7], 'b·sin C', { dx: 38, fill: RED })]);
  A.g3u6[0] = fig({ O: [0, 0], A: [-0.8, -0.6], B: [0.8, -0.6], H: [0, -0.6] }, [circle('O', 1), seg('A', 'B', { col: BLUE, w: 5 }), seg('O', 'H', { col: RED }), seg('O', 'B'), ang('H', 'O', 'B'), seg('A', 'H', { line: false, ticks: 1 }), seg('H', 'B', { line: false, ticks: 1 }), at([0.45, -0.24], 'r', { dy: -8, fill: BLUE }), at([0, -0.3], 'd', { dx: -13, fill: RED })], { box: cbox(1), pad: 22, inner: ['O', 'H'], at: { O: [0, -16], H: [0, 18], A: [-16, 6], B: [16, 6] } });
  A.g3u6[1] = pair(inscribed(110, 'a', '2a'), fig({ O: [0, 0], A: [-1, 0], B: [1, 0], C: on(65) }, [circle('O', 1), poly(['A', 'B', 'C']), ang('C', 'A', 'B')], { box: cbox(1), pad: 24, inner: ['O'], at: { O: [0, 18], A: [-16, 0], B: [16, 0] } }));
})(typeof window !== 'undefined' ? window : globalThis);
