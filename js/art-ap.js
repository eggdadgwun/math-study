/* AP 단원(ap1~ap8)의 핵심 정리·예제·실수·OX 그림. 순서는 notes-ap.js 와 같음 */
(function (G) {
  const MS = G.MS, { S, t, b, k, a, l, o, el, st, I, B, R, O, GR, PU, GY, sk, pk, yl, ye, mn, lv, pc, C, c, p, n, lb, D, Gr, Tb, Ce, Ba, Ro, Ar, Pi, cs, Z, PI, A, In } = MS.exLib, { E, T, O: X } = A, K = MS.keyArt;
  const ok = s => c(s, GR), no = s => c(s, R), seq = (m, f) => Array.from({ length: m }, (_, i) => f(i)).join('');
  /* 조각을 위에서 아래로 쌓은 핵심 정리 그림 */
  const P = (...its) => () => { its = its.map(x => (typeof x === 'string' ? c(x) : x)); let y = 10; const s = its.map(x => { const r = x.f(180, y, 336); y += x.h; return r; }); return S(Math.ceil(y + 10), ...s); };
  const gr = (h, r, fs, more, eq) => Gr(h, r, v => v.ax('', '') + [].concat(fs || []).map((g, i) => v.f(g, [B, R, GR][i])).join('') + (more ? more(v) : ''), eq);
  const cv = (v, fx, fy, u, w, col = B, close, fill = 'none') => st(Array.from({ length: 91 }, (_, i) => { const s = u + (w - u) * i / 90; return (i ? 'L' : 'M') + v.X(fx(s)).toFixed(1) + ' ' + v.Y(fy(s)).toFixed(1); }).join('') + (close ? 'Z' : ''), col, fill, 3.5);
  const tan = (v, q, m, d, col = R) => v.ln([q[0] - d, q[1] - m * d], [q[0] + d, q[1] + m * d], col);
  const circ = (R0, q, nm, m, h = 120) => gr(h, [-R0 * 1.35, R0 * 1.35, -R0 * 1.3, R0 * 1.3], null, v => v.ci(Z, R0, 'none', B) + tan(v, q, m, R0 * 0.5) + v.dt(q, nm, 24, -8), 1);
  MS.artLib = { ok, no, seq, P, gr, cv }; // art-pc.js 도 함께 씀
  /* x축 둘레로 돌린 입체: 위·아래 대칭 모양과 단면 */
  const spin = (f, h = 100, g, ab) => D(h + (ab ? 24 : 6), (x, y, w) => { const m = Math.max(f(0), f(1)), cy = y + 3 + h / 2, X0 = u => x - w / 2 + 14 + (w - 44) * u, Y = r => cy - (h / 2 - 6) * r / m, side = q => Array.from({ length: 25 }, (_, i) => (i ? 'L' : '') + X0(i / 24).toFixed(1) + ' ' + Y(q(i / 24)).toFixed(1)).join(''), back = q => Array.from({ length: 25 }, (_, i) => 'L' + X0(1 - i / 24).toFixed(1) + ' ' + Y(-q(1 - i / 24)).toFixed(1)).join(''); return st('M' + side(f) + back(f) + 'Z', B, sk, 3) + a(x - w / 2, cy, x + w / 2, cy, '#7a86a3', 2) + el(X0(1), cy, 9, Math.abs(Y(f(1)) - cy), ye, O) + (g ? el(X0(1), cy, 5, Math.abs(Y(g(1)) - cy), '#fff', O) : '') + (ab ? t(X0(0), Y(-f(0)) + 18, 'a', 16, R) + t(X0(1), Y(-f(1)) + 18, 'b', 16, R) : ''); });
  const field = (h, F, r = 3, more) => Gr(h, [-r - 0.5, r + 0.5, -r - 0.5, r + 0.5], v => { let s = v.ax('', ''); for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const m = F(i, j); if (!Number.isFinite(m)) continue; const d = 0.36 / Math.hypot(1, m); s += v.ln([i - d, j - m * d], [i + d, j + m * d], GR, 2.5); } return s + (more ? more(v) : ''); }, 1);
  const sqr = Math.sqrt, L0 = f => x => (x > 0 ? f(x) : NaN);
  const ring = (R0, r0, h = 92) => D(h, (x, y) => o(x, y + h / 2, h / 2 - 5, ye, O) + (r0 ? o(x, y + h / 2, (h / 2 - 5) * r0 / R0, '#fff', O) : '') + (r0 ? l(x, y + h / 2, x, y + 5, R) + l(x, y + h / 2, x + (h / 2 - 5) * r0 / R0, y + h / 2, B) + (h > 80 ? t(x + 11, y + 21, 'R', 15, R) + t(x + 9, y + h / 2 + 14, 'r', 13, B) : '') : l(x, y + h / 2, x + h / 2 - 5, y + h / 2, R) + (h > 80 ? t(x + h / 4, y + h / 2 - 7, 'r', 16, R) : '')));
  const bars = (vs, labs, h = 80, col = sk) => D(h + 26, (x, y, w) => { const g = w / vs.length, m = Math.max(...vs); return vs.map((v, i) => { const H = Math.max(2, h * v / m), X0 = x - w / 2 + i * g; return k(X0 + 3, y + h - H + 2, g - 6, H, col, I, 0) + t(X0 + g / 2, y + h + 20, labs[i] || '', 13); }).join(''); });
  /* 부분합이 움직이는 모습 */
  const walk = (vs, h, lim, lab) => Gr(h, [-0.3, vs.length + 0.6, Math.min(0, ...vs) - 0.15, Math.max(...vs) * 1.18], v => v.ax('', '') + (lim ? v.ln([0, lim], [vs.length + 0.4, lim], GR, 2, 1) + (lab ? v.tx([vs.length, lim], lab, 0, vs[vs.length - 1] > lim ? 19 : -7, 13, GR) : '') : '') + vs.map((y, i) => (i ? v.ln([i, vs[i - 1]], [i + 1, y], C.grey, 2) : '')).join('') + vs.map((y, i) => v.dt([i + 1, y], '', 0, 0, R)).join(''));
  const sums = (m, f) => { let s = 0; return Array.from({ length: m }, (_, i) => (s += f(i + 1))); };
  const tail = (h, f, r, from, to, labs, more) => gr(h, r, null, v => v.area(f, from, to, C.yellow) + v.f(f, B, Math.max(r[0], 0.05), r[1]) + labs.map(([x, s]) => v.tx([x, 0], s, 0, 17, 14, R)).join('') + (more ? more(v) : ''));

  /* ---------- ap1 ---------- */
  K.ap1 = [
    P(Ro(circ(5, [3, 4], '(3, 4)', -0.75, 130), Gr(130, [-2.6, 2.6, -2.4, 2.4], v => v.ax('', '') + cv(v, s => sqr(3) * Math.cos(s) - 0.9 * Math.sin(s), s => sqr(3) * Math.cos(s) + 0.9 * Math.sin(s), 0, 2 * PI, PU), 1)), n('y = … 로 풀지 않아도 되는 곡선//curves we do not solve for y', O), c('x^2 + y^2 = 25', B, 19)),
    P(Ro(p('x^2', sk, 20), p('y^2', pk, 20)), Ro(Ar, Ar), Ro(c('2x', B, 20), c("2y × y'", R, 20)), n('x는 그대로, y는 x를 따라 움직이니까 y를 한 번 더//x is plain; y moves with x, so add its speed', O), c("(y^3)' = 3y^2 y'", R, 18)),
    P(Ro(c('x × y', I, 20), D(76, (x, y) => k(x - 50, y + 6, 72, 48, '#fff', I, 0) + k(x + 22, y + 6, 18, 48, pk, R, 0) + k(x - 50, y + 54, 72, 14, mn, GR, 0) + t(x - 14, y + 36, 'xy', 17))), Ro(p("1 × y", pk, 18), p("x × y'", mn, 18)), c("(xy)' = y + x y'", B, 21)),
    P(Ro(gr(140, [-0.6, 3.4, -0.6, 3.4], null, v => v.ln([-0.4, -0.4], [3.2, 3.2], C.grey, 2, 1) + v.f(x => x * x / 2 + 0.4, B, 0, 2.4) + v.f(L0(x => sqr(Math.max(0, 2 * x - 0.8))), R, 0.4, 3.3) + v.dt([2, 2.4], '(a, b)', -26, -6, B, 13) + v.dt([2.4, 2], '(b, a)', 10, 20, R, 13), 1), D(120, (x, y) => t(x, y + 40, 'f 의 기울기 m//slope of f : m', 16, B) + t(x, y + 90, 'f^(-1) 의 기울기 {1|m}//slope of f^(-1) : {1|m}', 16, R))), c("(f^(-1))'(b) = {1|f'(a)}", O, 20)),
    P(Ro(gr(96, [-1.3, 1.3, -1.8, 1.8], x => (Math.abs(x) <= 1 ? Math.asin(x) : NaN)), gr(96, [-4, 4, -1.9, 1.9], Math.atan, v => v.ln([-4, PI / 2], [4, PI / 2], C.grey, 2, 1) + v.ln([-4, -PI / 2], [4, -PI / 2], C.grey, 2, 1))), Ro(c('arcsin x', B), c('arctan x', B)), Ro(p('{1|√(1 - x^2)}', sk, 18), p('{1|1 + x^2}', pk, 18)))
  ];
  E.ap1 = [
    (q, on) => [Pi(circ(5, [3, 4], '(3, 4)', -0.75, 150), [c("2x + 2y y' = 0", B, 16), c("y' = -{x|y}", R, 18), p("y' = " + q('-{3|4}'), mn, 18)])],
    (q, on) => ['x^2 + xy + y^2 = 7', Tb([['x^2', 'xy', 'y^2'], ['2x', "y + x y'", "2y y'"]], { r0: yl, z: 16 }, 90, 34), n('x = 1, y = 2 넣기//put x = 1, y = 2', O), c("2 + 2 + y' + 4y' = 0", B), p("y' = " + q('-{4|5}'), mn, 19)],
    (q, on) => [Pi(gr(140, [-0.5, 2, -0.6, 4.4], x => x ** 3 + x, v => v.ln([0, 2], [1, 2], C.grey, 2, 1) + v.ln([1, 0], [1, 2], C.grey, 2, 1) + v.dt([1, 2], '') + v.tx([0, 2], '2', -8, 5, 15, R) + v.tx([1, 0], on ? '1' : 'a', 0, 18, 15, R)), [c('f(' + q(1) + ') = 2', B), c("f'(1) = " + q(4), R), p("(f^(-1))'(2) = " + q('{1|4}'), mn, 15)])]
  ];
  T.ap1 = [[["(y^2)'", no('2y'), n("y' 이 없다//no y'", R)], ["(y^2)'", ok("2y y'"), n('y도 움직인다//y moves too', GR)]], [["(f^(-1))'(b)", no("{1|f'(b)}")], ["(f^(-1))'(b)", ok("{1|f'(a)}"), n('f(a) = b 인 a//a with f(a) = b', GR)]]];
  X.ap1 = [[circ(1, [0, 1], '(0, 1)', 0, 110), n('꼭대기는 평평하다//flat at the top')], [Ro(p('1 × y', pk), p("x × y'", mn)), c("(xy)' = y + x y'", B, 19)], [gr(100, [-3, 3, -2, 2], [Math.atan, x => (Math.abs(x) < 1.7 ? x : NaN)]), c("y'(0) = {1|1 + 0} = 1", GR)]];

  /* ---------- ap2 ---------- */
  const balloon = D(100, (x, y) => o(x - 92, y + 50, 20, sk, B, 3) + a(x - 60, y + 50, x - 34, y + 50, C.grey, 3) + o(x + 40, y + 50, 44, sk, B, 3) + l(x + 40, y + 50, x + 84, y + 50, R) + a(x + 88, y + 50, x + 116, y + 50, O, 3) + t(x + 60, y + 43, 'r', 16, R) + t(x + 40, y + 76, 'A', 17, B) + t(x + 132, y + 42, '{dr|dt}', 14, O));
  const ladder = (h, tx = '3', ty = '4') => Gr(h, [-1.2, 5, -1.3, 4.6], v => v.ln([0, 0], [0, 4.5], I) + v.ln([0, 0], [4.9, 0], I) + v.ln([0, 4], [3, 0], O, 6) + v.ra(Z, [1, 0], [0, 1]) + v.tx([1.5, 0], tx, 0, 18, 16, R) + v.tx([0, 2], ty, -10, 5, 16, B) + v.tx([1.5, 2], '5', 12, -4, 16, O) + v.ar([3.2, 0.35], [4.4, 0.35], R) + v.ar([0.35, 4.1], [0.35, 2.95], B), 1);
  K.ap2 = [
    P(balloon, Ro(c('A = π r^2', B, 19), c('{dA|dt} = 2π r {dr|dt}', R, 19))),
    P(Ro(ladder(120, 'x', 'y'), D(150, (x, y) => ['① 그림//① sketch', '② x^2 + y^2 = 25', "③ 2x x' + 2y y' = 0", '④ 숫자//④ numbers'].map((s, i) => b(x, y + 18 + i * 37, s, [sk, yl, pk, mn][i], 14)).join('')), 0.45), n('숫자는 맨 마지막에!//numbers come last!', O)),
    P(Ro(gr(120, [-0.4, 3, -0.5, 3.6], [x => 0.35 * x * x + x, x => 0.5 * x], v => v.dt(Z, '') + v.tx([1.7, 2.7], 'f', -12, 0, 17, B) + v.tx([2.4, 1.2], 'g', 6, 18, 17, R)), D(120, (x, y) => t(x, y + 40, '{f(x)|g(x)} → {0|0}', 19) + a(x, y + 58, x, y + 74, C.grey, 3) + t(x, y + 104, "{f'(x)|g'(x)}", 20, GR))), n('0으로 가는 빠르기끼리 비교한다//compare how fast each reaches 0', O)),
    P(Ro(gr(110, [-0.3, 2, -1, 1.2], L0(x => x * Math.log(x)), v => v.op(Z)), D(110, (x, y) => t(x, y + 26, 'x ln x : 0 × ∞', 17) + a(x, y + 34, x, y + 48, C.grey, 3) + t(x, y + 82, '{ln x|1/x}', 20, B))), c('{1/x|-1/x^2} = -x → 0', GR, 18), n('한쪽을 분모로 내린다//send one factor below', O)),
    P(gr(130, [-0.4, 6, -0.3, 2.8], [L0(sqr), x => 2 + (x - 4) / 4], v => v.dt([4, 2], '(a, f(a))', 0, -12, O, 14) + v.ln([4, 0], [4, 2], C.grey, 2, 1) + v.tx([4, 0], 'a', 0, 17, 16, R)), c("f(x) ≈ f(a) + f'(a)(x - a)", R, 19), n('접선 = 가까운 곳의 대역//the tangent stands in nearby', O))
  ];
  E.ap2 = [
    (q, on) => [balloon, Ro(c('r = 5', B), c('{dr|dt} = 2', O)), c('{dA|dt} = 2π × 5 × 2', R), p('= ' + q('20π'), mn, 19)],
    (q, on) => [Pi(ladder(150, '3', q(4)), [c("x^2 + y^2 = 25", I, 15), c("2x x' + 2y y' = 0", B, 15), c("6 + 8y' = 0", B, 15), p("y' = " + q('-{3|4}'), mn, 18)])],
    (q, on) => [Ro(c('{1 - cos x|x^2}', B, 19), c('{0|0}', R, 19)), Ar, Ro(c('{sin x|2x}', B, 19), c('{0|0}', R, 19)), Ar, Ro(c('{cos x|2}', B, 19), p(q('{1|2}'), mn, 19))]
  ];
  T.ap2 = [[['r = 5', c('A = 25π', I), Ar, no('{dA|dt} = 0'), n('멈춘 물결//a frozen ripple', R)], ['A = πr^2', c('{dA|dt} = 2πr {dr|dt}', GR, 16), Ar, 'r = 5']], [['x → 0', c('{x + 1|x + 2} → {1|1}', R, 18), n('{0|0} 이 아니다//not {0|0}', R)], ['x → 0', c('{0 + 1|0 + 2} = {1|2}', GR, 18), n('바로 대입//just substitute', GR)]]];
  X.ap2 = [[Ro(ring(1, 0), D(92, (x, y) => t(x, y + 40, '둘레 2πr 만큼//a rim of 2πr', 14, O) + t(x, y + 64, '얇게 늘어난다//is added', 14, O)))], [Ro(c('{f|g} → {f\'|g\'}', GR, 19), c("{f'g - fg'|g^2} ❌", R, 17))], [gr(96, [2.6, 5.4, 1.5, 2.5], [sqr, x => 2 + (x - 4) / 4], v => v.dt([4, 2], '(4, 2)', 0, -10)), '2 + {1|4} × 0.1 = 2.025']];

  /* ---------- ap3 ---------- */
  const steps = (h, on = true) => Gr(h, [-0.2, 1.25, -0.4, 3.9], v => v.ax('', '') + v.f(x => 2 * Math.exp(x) - x - 1, C.grey, 0, 1.1, 1) + v.ln([0, 1], [0.5, 1.5], R, 4) + v.ln([0.5, 1.5], [1, 2.5], R, 4) + v.dt([0, 1], '1', 12, 14, B) + v.dt([0.5, 1.5], on ? '1.5' : '?', 6, 20, B) + v.dt([1, 2.5], on ? '2.5' : '?', 14, 18, B));
  K.ap3 = [
    P(Ro(gr(130, [-2.4, 2.4, -2, 4], [x => x * x, x => x * x + 1.4, x => x * x - 1.4]), D(120, (x, y) => t(x, y + 30, "y' = 2x", 21, R) + a(x, y + 40, x, y + 62, C.grey, 3) + t(x, y + 90, 'y = x^2 + C', 20, B))), n('답은 숫자가 아니라 곡선들//the answer is a family of curves', O)),
    P(Ro(field(150, x => x, 3, v => v.f(x => x * x / 2 - 1, B, -2.9, 2.9)), D(130, (x, y) => t(x, y + 30, "y' = x", 21, GR) + t(x, y + 66, 'x = 1 → 1', 16) + t(x, y + 92, 'x = 0 → 0', 16) + t(x, y + 118, 'x = -1 → -1', 16))), n('짧은 선을 따라가면 해가 된다//follow the marks to trace a solution', O)),
    P(c('{dy|dx} = {x|y}', I, 21), Ar, Ro(p('y dy', pk, 20), p('x dx', sk, 20)), Ro(In('', '', '', 'y dy', R), In('', '', '', 'x dx', B)), c('{y^2|2} = {x^2|2} + C', GR, 20)),
    P(Ro(gr(120, [-0.3, 3, -0.5, 6], x => Math.exp(0.6 * x), v => v.dt([0, 1], 'A', 14, 12, R) + v.tx([1.6, 4.2], 'k > 0', -14, 0, 15, B)), gr(120, [-0.3, 3, -0.5, 6], x => 5 * Math.exp(-0.8 * x), v => v.dt([0, 5], 'A', 16, 0, R) + v.tx([2, 3], 'k < 0', 0, 0, 15, B))), c("y' = ky", R, 20), c('y = A e^(kt)', B, 21)),
    P(steps(140), c('새 y = y + 기울기 × h//new y = y + slope × h', R, 18), n('h가 작을수록 회색 곡선에 가까워진다//smaller h hugs the grey curve', O)),
    P(gr(130, [-0.4, 8, -0.4, 4.8], x => 4 / (1 + Math.exp(-(x - 3.4) * 1.2)), v => v.ln([0, 4], [8, 4], R, 2, 1) + v.ln([0, 2], [3.4, 2], GR, 2, 1) + v.tx([0.9, 4], 'M', 0, -7, 16, R) + v.tx([0.9, 2], '{M|2}', 0, -9, 14, GR) + v.dt([3.4, 2], '가장 빠름//fastest', 52, 6, O, 14)), c('{dy|dt} = ky(1 - {y|M})', B, 20))
  ];
  E.ap3 = [
    (q, on) => [Ro(p('y dy', pk), p('x dx', sk)), c('{y^2|2} = {x^2|2} + C', B), c('x = 0, y = 2 → C = ' + q(2), O), p('y = ' + q('√(x^2 + 4)'), mn, 19)],
    (q, on) => [bars([1, 2, 4, 8], ['100', on ? '200' : '?', on ? '400' : '?', q(800)], 90, mn), Ro(c('0 → 3 → 6 → 9', GY, 15), c('× 2 × 2 × 2', R, 16)), p('100 × 2^3 = ' + q(800), ye, 18)],
    (q, on) => [Pi(steps(150, on), [c('기울기 x + y//slope x + y', O, 14), c('1 + 1 × 0.5', B, 15), c('= ' + q(1.5), B, 16), c('1.5 + 2 × 0.5', R, 15), p('y(1) ≈ ' + q(2.5), mn, 16)])]
  ];
  T.ap3 = [[['ln y = kt', Ar, no('y = e^(kt) + C')], ['ln y = kt + C', Ar, ok('y = A e^(kt)')]], [[bars([1, 2, 3, 4], ['1', '2', '3', '4'], 60, '#fff'), no('+1 +1 +1')], [bars([1, 2, 4, 8], ['1', '2', '4', '8'], 60, '#fff'), ok('×2 ×2 ×2')]]];
  X.ap3 = [["(e^(3t))' = 3e^(3t) = 3y"], [Ro(c("y' = x y  ⭕", GR), c("y' = x + y  ❌", R)), n('곱이어야 양쪽으로 나눌 수 있다//only a product can be split')], [gr(100, [-0.4, 8, -0.4, 4.6], x => 4 / (1 + Math.exp(-(x - 3.4) * 1.2)), v => tan(v, [3.4, 2], 1.2, 1.1) + v.dt([3.4, 2], '{M|2}', 26, 14))]];

  /* ---------- ap4 ---------- */
  const avg = (h, on = true, extra) => gr(h, [-0.4, 3.5, -1.2, 10], null, v => v.area(x => x * x, 0, 3, C.yellow) + v.f(x => x * x, B, 0, 3.1) + (on ? v.ln([0, 3], [3, 3], R, 3.5) + v.ln([3, 0], [3, 3], R, 2, 1) : '') + (extra ? extra(v) : ''));
  K.ap4 = [
    P(Ro(avg(130, true, v => v.tx([0, 0], 'a', 0, 17, 15) + v.tx([3, 0], 'b', 0, 17, 15)), D(120, (x, y) => t(x, y + 34, '노란 넓이 = 빨간 네모//yellow = red box', 12.5, O) + t(x, y + 64, '{넓이|b - a}//{area|b - a}', 20, R) + t(x, y + 108, '= 평균 높이//= average height', 14))), In('{1|b - a}', 'a', 'b', 'f(x) dx', B, 19)),
    P(gr(130, [-0.4, 3.5, -1.2, 10], null, v => v.f(x => x * x, B, 0, 3.1) + v.ln([0, 3], [3, 3], R, 3) + v.ln([sqr(3), 0], [sqr(3), 3], GR, 2, 1) + v.dt([sqr(3), 3], '', 0, 0, GR) + v.tx([sqr(3), 0], 'c', 0, 17, 17, GR)), c('f(c) = 평균값//f(c) = average', GR, 19), n('이어진 곡선은 평균 높이를 꼭 지난다//an unbroken curve must cross its average', O)),
    P(Ro(spin(u => sqr(0.08 + u), 100, null, 1), ring(1, 0)), Ro(n('얇은 동전을 쌓는다//stack thin coins', O), c('넓이 π r^2//area π r^2', R, 17)), In('V = π', 'a', 'b', 'r^2 dx', B, 20)),
    P(Ro(spin(u => 0.5 + 0.5 * u, 100, u => 0.55 * u, 1), ring(1, 0.5)), Ro(n('가운데가 빈 동전//coins with a hole', O), c('π R^2 - π r^2', R, 17)), In('V = π', 'a', 'b', '(R^2 - r^2) dx', B, 20)),
    P(D(122, (x, y) => t(x - 130, y + 117, 'a', 16, R) + t(x + 150, y + 117, 'b', 16, R) + seq(6, i => { const s = 22 + i * 9, X0 = x - 130 + i * 44; return st('M' + X0 + ' ' + (y + 96) + 'h' + s + 'v' + -s + 'h' + -s + 'Z', B, [sk, yl][i % 2], 2.5); }) + a(x - 150, y + 100, x + 164, y + 100, '#7a86a3', 2)), n('자른 면의 넓이 A(x)를 쌓는다//stack the slice areas A(x)', O), In('V =', 'a', 'b', 'A(x) dx', B, 20))
  ];
  E.ap4 = [
    (q, on) => [Pi(avg(140, on, v => v.tx([3, 0], '3', 0, 17, 14)), [In('', 0, 3, 'x^2 dx = ' + q(9), B, 15), c(q(9) + ' ÷ 3', O), p(lb('평균', 'average', q(3)), mn, 16)])],
    (q, on) => [Pi(spin(u => sqr(4 * u), 110), [c('r = √(x)', R), c('r^2 = ' + q('x'), R), In('π', 0, 4, q('x') + ' dx', B, 17), p('V = ' + q('8π'), mn, 18)])],
    (q, on) => [Pi(gr(130, [-0.15, 1.25, -0.2, 1.2], null, v => v.area(x => x, 0, 1, C.yellow, x => x * x) + v.f(x => x, R, 0, 1.1) + v.f(x => x * x, B, 0, 1.08) + v.tx([0.5, 0.5], 'R', -12, -4, 16, R) + v.tx([0.7, 0.45], 'r', 14, 10, 16, B)), [c('R = x, r = x^2', I, 15), c('R^2 - r^2 = ' + q('x^2 - x^4'), O, 15), c('π({1|3} - {1|5})', B, 16), p('V = ' + q('{2π|15}'), mn, 17)])]
  ];
  T.ap4 = [[['x^2,  0 ≤ x ≤ 3', gr(80, [-0.3, 3.4, -1, 10], x => x * x, v => v.dt(Z, '') + v.dt([3, 9], '')), no('{0 + 9|2} = 4.5')], ['x^2,  0 ≤ x ≤ 3', avg(80), ok('{9|3} = 3')]], [['R = 3, r = 1', ring(3, 1, 70), no('(3 - 1)^2 = 4')], ['R = 3, r = 1', ring(3, 1, 70), ok('3^2 - 1^2 = 8')]]];
  X.ap4 = [[gr(84, [-0.4, 4, -0.8, 6.4], null, v => v.area(() => 5, 0.5, 3.5, C.yellow) + v.ln([0.5, 5], [3.5, 5], R)), n('이미 평평하다//already flat')], [Ro(ring(1, 0, 80), c('π × f(x)^2', GR, 19)), n('반지름 f(x) 를 제곱//square the radius f(x)')], [Ro(D(70, (x, y) => k(x - 28, y + 7, 56, 56, sk, B, 0) + t(x, y + 41, 's^2', 18)), In('V =', 'a', 'b', 's^2 dx', B, 18))]];

  /* ---------- ap5 ---------- */
  const lego = (u, v, w) => D(118, (x, y) => k(x - 86, y + 4, 86, 50, sk, B, 6) + k(x, y + 4, 86, 50, pk, R, 6) + t(x, y + 38, u, 18) + a(x - 34, y + 60, x - 76, y + 70, C.grey, 3) + a(x + 34, y + 60, x + 76, y + 70, C.grey, 3) + b(x - 90, y + 94, v, sk, 17) + b(x + 90, y + 94, w, pk, 17) + t(x, y + 100, '-', 20));
  K.ap5 = [
    P(D(130, (x, y) => k(x - 90, y + 4, 180, 52, yl, O, 6) + t(x, y + 34, '{1|x(x + 1)}', 18) + a(x - 40, y + 60, x - 74, y + 74, C.grey, 3) + a(x + 40, y + 60, x + 74, y + 74, C.grey, 3) + b(x - 84, y + 102, '{1|x}', sk, 18) + t(x, y + 108, '-', 22) + b(x + 84, y + 102, '{1|x + 1}', pk, 18)), n('레고를 두 조각으로 떼기//snap the Lego in two', O)),
    P(c('{5x + 1|(x - 1)(x + 2)} = {A|x - 1} + {B|x + 2}', I, 19), Ro(p('x = 1', sk), p('x = -2', pk)), Ro(D(64, (x, y) => t(x, y + 32, '{5 + 1|▒ × 3}', 18, B)), D(64, (x, y) => t(x, y + 32, '{-10 + 1|-3 × ▒}', 18, R))), Ro(c('A = 2', B, 20), c('B = 3', R, 20)), n('▒ = 손으로 가린 0//▒ = the zero under your hand', O)),
    P(Ro(p('{2|x - 1}', sk, 18), p('{3|x + 2}', pk, 18)), Ro(Ar, Ar), Ro(c('2 ln ∣x - 1∣', B, 18), c('3 ln ∣x + 2∣', R, 18)), n('조각마다 ln, 끝에 + C//each piece gives ln, then + C', O)),
    P(tail(130, x => 1 / (x * x), [-0.3, 6.4, -0.25, 1.4], 1, 6, [[1, '1'], [4.2, 't']], v => v.ar([4.5, 0.32], [6.1, 0.32], O) + v.tx([5.3, 0.5], '∞', 0, 0, 18, O)), In('lim', 1, 't', 'f(x) dx', B, 20), n('t까지 구한 뒤 t를 멀리 보낸다//find it up to t, then send t away', O)),
    P(gr(130, [-0.3, 6, -0.25, 1.9], [L0(x => 1 / x), L0(x => 1 / (x * x))], v => v.dt([1, 1], '(1, 1)', 26, -8, O, 14) + v.tx([4.4, 0.23], '{1|x}', 0, -14, 14, B) + v.tx([1.25, 1.62], '{1|x^2}', 0, 5, 14, R)), Ro(c('p ≤ 1 : 발산//p ≤ 1 : diverges', R), c('p > 1 : {1|p - 1}', GR)), n('빨리 얇아져야 넓이가 정해진다//it must thin out fast', O)),
    P(tail(130, x => 1 / sqr(x), [-0.25, 1.7, -0.7, 5], 0.05, 1, [[1, '1'], [0.2, 't']], v => v.ar([0.42, 3.4], [0.1, 3.4], O)), In('', 0, 1, '{1|√(x)} dx = 2', B, 19), n('오른쪽에서 0으로 다가간다//move in to 0 from the right', O))
  ];
  E.ap5 = [
    (q, on) => [c('{5x + 1|(x - 1)(x + 2)}', B, 20), Ro(c('x = 1 : {6|3} = ' + q(2), B, 17), c('x = -2 : {-9|-3} = ' + q(3), R, 17)), Ro(p('{' + q(2) + '|x - 1}', sk, 18), p('{' + q(3) + '|x + 2}', pk, 18))],
    (q, on) => [tail(110, x => 1 / (x * x), [-0.3, 6.4, -0.3, 1.4], 1, 6, [[1, '1'], [4.2, 't']]), In('', 1, 't', '{1|x^2} dx = 1 - {1|t}', B, 18), Ro(c('t → ∞ : {1|t} → ' + q(0), O), p('= ' + q(1), mn, 19))],
    (q, on) => [tail(110, x => Math.exp(-2 * x), [-0.3, 3, -0.25, 1.2], 0, 2.8, [[2.2, 't']], v => v.dt([0, 1], '1', -10, 4)), c('{1|2} - {1|2}e^(-2t)', B, 19), Ro(c('t → ∞ : e^(-2t) → ' + q(0), O, 15), p('= ' + q('{1|2}'), mn, 18))]
  ];
  T.ap5 = [[[c('{x^2|x^2 - 1}', I, 18), no('{A|x - 1} + {B|x + 1}')], [c('{x^2|x^2 - 1}', I, 18), ok('1 + {1|x^2 - 1}'), n('먼저 나누기//divide first', GR)]], [[In('', -1, 1, '{1|x^2} dx', I, 16), no('= -2'), n('양수인데 음수?//positive, yet -2?', R)], [gr(86, [-1.6, 1.6, -0.6, 8], x => 1 / (x * x), v => v.ln([0, 0], [0, 7.6], R, 3, 1)), ok('발산//diverges')]]];
  X.ap5 = [[gr(96, [-0.5, 12, -0.6, 3], L0(Math.log)), n('ln t : 느리지만 멈추지 않는다//ln t: slow, but never stops')], [c('p = 3 → {1|3 - 1} = {1|2}', GR, 19)], [c('{(x + 1) - x|x(x + 1)} = {1|x(x + 1)}', GR, 19), n('통분하면 처음 식//common denominator gives it back')]];

  /* ---------- ap6 ---------- */
  const wedge = (h, m, more) => Gr(h, [-0.5, 2.7, -0.5, 2.6], v => v.ax('', '') + seq(m, i => { const p1 = cs(90 * i / m, 2), p2 = cs(90 * (i + 1) / m, 2); return v.pl([Z, p1, p2], i % 2 ? yl : sk, O, 1.5); }) + (more ? more(v) : ''), 1);
  const line = (h, on = true) => Gr(h, [-1, 7.5, -1.6, 9], v => v.ax('', '') + v.ln([0, 0], [6, 8], B, 4) + v.dt(Z, 't = 0', 24, 18, R, 13) + v.dt([6, 8], 't = 2', 0, -8, R, 13) + v.tx([3, 4], on ? '10' : '?', -14, -6, 17, O), 1);
  K.ap6 = [
    P(Ro(Gr(140, [-0.6, 5, -0.8, 8.8], v => v.ax() + cv(v, s => s * s, s => s ** 3, 0, 2.05) + [1, 1.5, 2].map(s => v.dt([s * s, s ** 3], 't = ' + s, s === 2 ? -26 : 28, s ? 6 : -8, R, 13)).join('')), D(120, (x, y) => t(x, y + 40, 'x = t^2', 20, B) + t(x, y + 74, 'y = t^3', 20, R) + t(x, y + 108, 't : 시각//t : time', 14, GY)))),
    P(Ro(D(130, (x, y) => a(x - 50, y + 110, x + 40, y + 110, B, 4) + a(x + 40, y + 110, x + 40, y + 24, R, 4) + a(x - 50, y + 110, x + 34, y + 30, O, 4) + t(x - 4, y + 128, 'dx/dt', 15, B) + t(x + 64, y + 72, 'dy/dt', 15, R)), D(110, (x, y) => t(x, y + 52, '{dy|dx} = {dy/dt|dx/dt}', 20, O))), n('위로 가는 빠르기 ÷ 옆으로 가는 빠르기//up-speed ÷ side-speed', O)),
    P(Ro(D(120, (x, y) => st('M' + (x - 50) + ' ' + (y + 96) + 'h84v-70Z', I, sk, 3) + t(x - 8, y + 115, "x'", 17, B) + t(x + 48, y + 66, "y'", 17, R) + t(x - 24, y + 54, 'v', 19, O)), D(110, (x, y) => t(x, y + 46, "v = √((x')^2 + (y')^2)", 17, O) + t(x, y + 80, '피타고라스!//Pythagoras!', 14, GY))), In('길이 =//length =', 'a', 'b', 'v dt', B, 20)),
    P(Ro(Gr(140, [-0.6, 3, -0.7, 2.7], v => v.ax() + v.ln(Z, [2.2, 1.7], O, 4) + v.ln([2.2, 0], [2.2, 1.7], R) + v.ln(Z, [2.2, 0], B, 4) + v.an(Z, [2.2, 0], [2.2, 1.7], 'θ', C.orange, 20, 16) + v.tx([1.1, 0.85], 'r', -10, -4, 18, O) + v.dt([2.2, 1.7], '(r, θ)', 4, -10, R, 14), 1), D(110, (x, y) => t(x, y + 46, 'x = r cos θ', 19, B) + t(x, y + 82, 'y = r sin θ', 19, R))), n('얼마나 멀리, 어느 쪽으로//how far, and which way', O)),
    P(Ro(wedge(140, 6), D(120, (x, y) => t(x, y + 26, '조각 하나//one slice', 14, GY) + t(x, y + 62, '{1|2} r^2 dθ', 20, O) + t(x, y + 104, '피자처럼 더하기//add like pizza', 14, GY))), In('S = {1|2}', 'α', 'β', 'r^2 dθ', B, 20))
  ];
  E.ap6 = [
    (q, on) => [Pi(Gr(140, [-0.6, 6.4, -1, 13], v => v.ax('', '') + cv(v, s => s * s, s => s ** 3, 0, 2.3) + tan(v, [4, 8], 3, 1.3) + v.dt([4, 8], '(4, 8)', -30, 0)), [c('{3t^2|2t} = ' + q('{3t|2}'), B, 17), c('t = 2', O), p(lb('기울기', 'slope', q(3)), mn, 17)])],
    (q, on) => [Pi(line(150, on), [c("x' = 3, y' = 4", I, 16), c('v = √(9 + 16) = ' + q(5), O, 15), c(q(5) + ' × 2', B), p(lb('길이', 'length', q(10)), mn, 17)])],
    (q, on) => [Pi(wedge(130, 6, v => v.tx([2, 0], '2', 0, 17, 14, R)), [c('r = 2, r^2 = ' + q(4), B, 16), c('{1|2} × 4 × {π|2}', O, 17), p('S = ' + q('π'), mn, 18)])]
  ];
  T.ap6 = [[[c('{d^2 y|dx^2}', I, 18), no("{y''|x''}")], [c('{d^2 y|dx^2}', I, 18), c('{dy|dx} 를 t로 미분//{dy|dx}, derive in t', GR, 14), c('÷ {dx|dt}', GR, 17)]], [[In('', 'α', 'β', 'r dθ', R, 18), n('넓이가 아니다//not an area', R)], [In('{1|2}', 'α', 'β', 'r^2 dθ', GR, 18), wedge(74, 4)]]];
  X.ap6 = [[Gr(110, [-1.4, 1.4, -0.4, 2.6], v => v.ax('', '') + v.ln(Z, [0, 2], O, 4) + v.dt([0, 2], '(0, 2)', 30, 2) + v.an(Z, [1, 0], [0, 1], '', C.orange, 18), 1)], [Gr(110, [-4, 4, -3.6, 3.6], v => v.ax('', '') + v.ci(Z, 3, 'none', B) + v.ln(Z, cs(40, 3), O) + v.tx(cs(40, 1.5), '3', -6, -6, 15, O), 1), n('어느 쪽이든 거리 3//distance 3 in every direction')], [D(96, (x, y) => l(x, y + 6, x, y + 90, R) + st('M' + (x + 60) + ' ' + (y + 8) + 'Q' + (x - 60) + ' ' + (y + 48) + ' ' + (x + 60) + ' ' + (y + 88), B, 'none', 3.5) + o(x, y + 48, 5, O)), n('옆으로는 멈추고 위로만 간다//no side motion, only up')]];

  /* ---------- ap7 ---------- */
  const alt = i => (i % 2 ? 1 : -1) / i;
  K.ap7 = [
    P(Ro(walk(sums(7, i => 0.5 ** i), 110, 1, '1'), walk(sums(7, i => i / (2 * i + 1)), 110)), Ro(c('{1|2} + {1|4} + {1|8} + …', GR, 16), c('{1|3} + {2|5} + {3|7} + …', R, 16)), Ro(p('수렴//converges', mn, 15), p('발산//diverges', pk, 15)), n('항이 0으로 안 가면 무조건 발산//terms not going to 0 → diverges', O)),
    P(Ro(bars([1, 1 / 4, 1 / 9, 1 / 16, 1 / 25], ['1', '{1|4}', '{1|9}', '', '…'], 80, mn), bars([1, 1 / 2, 1 / 3, 1 / 4, 1 / 5], ['1', '{1|2}', '{1|3}', '', '…'], 80, pk)), D(14, () => ''), Ro(c('p = 2 : 수렴//p = 2 : converges', GR, 16), c('p = 1 : 발산//p = 1 : diverges', R, 16)), c('∑ {1|n^p} :  p > 1', B, 20)),
    P(D(112, (x, y) => seq(6, i => { const u = 88 / (1 + i * 0.7), w = u * 0.7, X0 = x - 140 + i * 48; return k(X0, y + 100 - u, 36, u, '#fff', C.grey, 0) + k(X0, y + 100 - w, 36, w, mn, GR, 0); })), Ro(c('흰 막대가 수렴//white converges', GY, 15), c('→ 초록도 수렴//→ so does green', GR, 15)), c('{1|n^2 + 1} < {1|n^2}', B, 20)),
    P(D(76, (x, y) => ['a_1', 'a_2', 'a_3', 'a_4'].map((s, i) => o(x - 126 + i * 84, y + 44, 22 - i * 3, [sk, yl, pk, mn][i], I) + t(x - 126 + i * 84, y + 49, s, 14) + (i < 3 ? a(x - 100 + i * 84, y + 44, x - 68 + i * 84, y + 44, C.grey, 3) + t(x - 84 + i * 84, y + 28, '× L', 14, O) : '')).join('')), Ba([[1, 'L < 1 수렴//L < 1 converges', mn], [0.55, 'L = 1 ?', yl], [1, 'L > 1 발산//L > 1 diverges', pk]], 36), c('L = lim ∣a_(n+1) ÷ a_n∣', B, 19)),
    P(walk(sums(9, alt), 120, Math.LN2, 'ln 2'), c('1 - {1|2} + {1|3} - {1|4} + …', B, 19), n('위아래로 오가며 폭이 줄어든다//it swings with shrinking steps', O)),
    P(D(84, (x, y) => l(x - 150, y + 44, x + 150, y + 44, C.grey, 4) + l(x - 80, y + 44, x + 80, y + 44, GR, 9) + o(x, y + 44, 5, I) + o(x - 80, y + 44, 7, '#fff', O, 3) + o(x + 80, y + 44, 7, '#fff', O, 3) + t(x, y + 72, '가운데//centre', 13) + t(x - 80, y + 72, '-R', 16, O) + t(x + 80, y + 72, 'R', 16, O) + t(x, y + 26, '수렴//converges', 15, GR) + t(x - 124, y + 26, '발산//diverges', 13, R) + t(x + 124, y + 26, '발산//diverges', 13, R)), n('양 끝 ○ 는 따로 넣어 본다//test each end ○ on its own', O), c('∑ x^n :  R = 1', B, 19))
  ];
  E.ap7 = [
    (q, on) => [bars([1 / 3, 2 / 5, 3 / 7, 4 / 9, 5 / 11, 6 / 13], ['{1|3}', '{2|5}', '{3|7}', '{4|9}', '…', ''], 64), D(12, () => ''), c('{n|2n + 1} → ' + q('{1|2}'), O, 18), p('0이 아니다 → ' + q('발산') + '//not 0 → ' + q('diverges'), pk, 17)],
    (q, on) => [bars([2, 2, 4 / 3, 2 / 3, 4 / 15, 4 / 45], ['2', '2', '{4|3}', '{2|3}', '…', ''], 70), D(12, () => ''), c('a_(n+1) ÷ a_n = {2|n + 1} → ' + q(0), O, 17), p(q(0) + ' < 1 → ' + q('수렴') + '//' + q(0) + ' < 1 → ' + q('converges'), mn, 17)],
    (q, on) => [c('∣x∣ ÷ 3 < 1  →  R = ' + q(3), B, 18), D(74, (x, y) => l(x - 140, y + 26, x + 140, y + 26, C.grey, 4) + l(x - 80, y + 26, x + 80, y + 26, GR, 9) + o(x - 80, y + 26, 7, on ? GR : '#fff', GR, 3) + o(x + 80, y + 26, 7, '#fff', R, 3) + t(x - 80, y + 54, '-3', 16) + t(x + 80, y + 54, '3', 16)), Ro(c('x = -3 : 교대//x = -3 : alternating', GR, 14), c('x = 3 : ∑ {1|n}', R, 15)), p(q('-3 ≤ x < 3'), mn, 19)]
  ];
  T.ap7 = [[['∑ {1|n}', bars([1, 1 / 2, 1 / 3, 1 / 4, 1 / 5], [], 44, '#fff'), no('→ 0 : 수렴?//→ 0 : converges?')], ['∑ {1|n}', walk(sums(12, i => 1 / i), 70), ok('발산//diverges')]], [['L = 1', no('수렴!//converges!')], ['L = 1', c('∑ {1|n} 발산//∑ {1|n} diverges', I, 14), c('∑ {1|n^2} 수렴//∑ {1|n^2} converges', I, 14), ok('알 수 없다//cannot tell')]]];
  X.ap7 = [[walk(sums(9, i => 1 / (i * i)), 100, PI * PI / 6), n('p = 2 > 1')], [walk([1, 0, 1, 0, 1, 0, 1], 90), n('1과 0 사이를 오가기만 한다//it only jumps between 1 and 0')], [walk(sums(9, alt), 100, Math.LN2, 'ln 2')]];

  /* ---------- ap8 ---------- */
  const copy = (h, on = 3) => gr(h, [-2.4, 2, -0.6, 5.4], null, v => v.f(Math.exp, B, -2.4, 1.65) + (on > 0 ? v.f(x => 1 + x, C.grey, -1.5, 2) : '') + (on > 1 ? v.f(x => 1 + x + x * x / 2, R, -2.3, 1.9) : '') + v.dt([0, 1], '', 0, 0, O));
  K.ap8 = [
    P(Ro(copy(140), D(130, (x, y) => t(x, y + 26, 'e^x', 20, B) + t(x, y + 60, '1 + x', 18, GY) + t(x, y + 100, '1 + x + {x^2|2}', 18, R))), n('항을 더할수록 더 오래 붙어 다닌다//each term hugs the curve longer', O)),
    P(Tb([['항//term', '1', 'x', 'x^2', 'x^3'], ['맞추는 것//match', 'f(0)', "f'(0)", "f''(0)", "f'''(0)"], ['나누기//divide', '1', '1', '2', '6']], { r0: yl, c0: sk, z: 15 }, 66, 40), c('x^n :  f⁽ⁿ⁾(0) ÷ n!', B, 20)),
    P(...[['e^x', '1 + x + {x^2|2!} + {x^3|3!} + …', B], ['sin x', 'x - {x^3|3!} + {x^5|5!} - …', R], ['cos x', '1 - {x^2|2!} + {x^4|4!} - …', GR], ['ln(1 + x)', 'x - {x^2|2} + {x^3|3} - …', PU]].map(([f, s, col]) => D(54, (x, y, w) => k(x - w / 2, y + 2, 96, 48, yl) + t(x - w / 2 + 48, y + 32, f, 18, col) + t(x + 50, y + 31, s, 17, col)))),
    P(Ro(p('e^u = 1 + u + {u^2|2!} + …', sk, 15), p('u = -x', ye, 18), 0.66), Ar, c('e^(-x) = 1 - x + {x^2|2!} - …', R, 19), n('모든 x 자리에 통째로//into every place, whole', O)),
    P(gr(120, [-0.3, 2.4, -1.2, 1.5], [Math.cos, x => 1 - x * x / 2], v => v.ln([1.4, Math.cos(1.4)], [1.4, 1 - 0.98], O, 5) + v.tx([1.4, 0.1], '오차//error', 32, 4, 14, O)), Ro(c('1 - {x^2|2!}', R, 18), c('+ {x^4|4!} - …', GY, 18)), c('오차 < {x^4|4!}//error < {x^4|4!}', O, 19), n('처음 버린 항보다 작다//less than the first term dropped', GY))
  ];
  E.ap8 = [
    (q, on) => [Ro(c('e^u, u = 2x', B, 18), p('x → 2x', ye)), Tb([['1', 'u', '{u^2|2}', '{u^3|6}'], ['1', '2x', q('2x^2'), q('{4|3}x^3')]], { r0: yl, '1,2': mn, '1,3': mn, z: 15 }, 74, 48), n('2x를 통째로 거듭제곱//power the whole 2x', O)],
    (q, on) => [Ro(c('sin u = u - {u^3|6}', B, 16), p('u = x^2', ye)), Ar, Ro(c('u = x^2', I), c('u^3 = ' + q('x^6'), R)), p('x^2 - ' + q('{x^6|6}'), mn, 19)],
    (q, on) => [Pi(gr(120, [-0.4, 1.8, -0.4, 1.4], [Math.cos, x => 1 - x * x / 2], v => v.dt([0.2, 0.98], '0.2', 14, -10, O, 14)), [c('1 - {0.2^2|2}', B, 18), c('1 - ' + q('0.02'), B), p('≈ ' + q('0.98'), mn, 18)])]
  ];
  T.ap8 = [[["f'''(0) = 6", no('6x^3')], ["f'''(0) = 6", ok('{6|3!}x^3 = x^3'), n('6으로 나눈다//divide by 6', GR)]], [['sin(x^2)', no('x^2 - {x^3|6}'), n('하나만 바꿨다//changed only one', R)], ['sin(x^2)', ok('x^2 - {x^6|6}'), n('모두 바꿨다//changed them all', GR)]]];
  X.ap8 = [[gr(96, [-4, 4, -1.4, 1.4], Math.cos), n('좌우 대칭 → 짝수 거듭제곱//symmetric → even powers')], [gr(100, [-0.9, 2.4, -1.6, 2], x => Math.log(1 + x)), c('x - {x^2|2} + {x^3|3} - …', GR, 18)], [c("f'''(0) = 2 × 3! = 2 × 6 = 12", GR, 18)]];
})(typeof window !== 'undefined' ? window : globalThis);
