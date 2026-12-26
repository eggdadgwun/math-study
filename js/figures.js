/* 개념 그림과 문제 그림 / concept and question pictures */
(function (G) {
  const MS = G.MS;
  const { C, svg, rect, circ, path, text, badge, arrow, ball, die, chicken, rabbit, icon } = MS.art;
  const F = (b, h = 180) => svg(360, h, b);
  const t = text, p = path;
  const rightMark = (x, y, dx = -1, dy = -1) => p('M' + (x + 14 * dx) + ' ' + y + 'v' + 14 * dy + 'h' + -14 * dx, C.ink, 'none', 2);
  const plane = (x, y, w, h) => arrow(x, y + h / 2, x + w, y + h / 2, C.grey, 2) + arrow(x + w / 2, y + h, x + w / 2, y, C.grey, 2) + t(x + w - 4, y + h / 2 + 16, 'x', 13, C.grey) + t(x + w / 2 + 12, y + 10, 'y', 13, C.grey);
  const rtri = (a, b, c) => p('M80 150H280V40Z', C.ink, C.sky) + rightMark(280, 150) + badge(180, 167, a, C.white) + badge(310, 100, b, C.white) + badge(160, 84, c, C.yellow);
  const bag = (r, b, x = 180) => { let s = p('M' + (x - 95) + ' 45q-30 115 40 120h110q70 -5 40 -120q-95 25 -190 0z', C.ink, C.peach) + p('M' + (x - 70) + ' 30q70 25 140 0', C.orange, 'none', 7); const n = r + b; for (let i = 0; i < n; i++) s += ball(x - 70 + (i % 6) * 28 + (Math.floor(i / 6) % 2) * 6, 148 - Math.floor(i / 6) * 28, i < r ? C.red : C.blue, 12.5); return s; };
  const iso = (a, b, c) => p('M180 18L90 155H270Z', C.ink, C.mint) + p('M129 82l14 10M231 82l-14 10', C.red) + badge(180, 58, a, C.yellow) + badge(120, 140, b, C.white) + badge(240, 140, c, C.white) + t(180, 14, 'A', 14) + t(76, 166, 'B', 14) + t(284, 166, 'C', 14);
  const simTri = (a, b, c, d) => p('M30 140H120L60 80Z', C.ink, C.yellow) + p('M165 160H345L225 40Z', C.ink, C.sky) + arrow(112, 70, 180, 56, C.purple) + badge(75, 157, a, C.white) + badge(255, 174, c, C.white) + (b !== '' ? badge(112, 100, b, C.white) : '') + (d !== '' ? badge(306, 92, d, C.white) : '');
  const parab = (up, label) => plane(60, 8, 240, 160) + p(up ? 'M105 25Q185 245 265 25' : 'M105 155Q185 -65 265 155', C.purple, 'none', 5) + circ(185, up ? 135 : 45, 6, C.yellow, { stroke: C.ink, 'stroke-width': 2 }) + badge(240, up ? 140 : 40, label, C.cream);
  const circle = (b, o = true) => circ(180, 90, 78, C.white, { stroke: C.ink, 'stroke-width': 3 }) + b + (o ? circ(180, 90, 4, C.ink) + t(192, 90, 'O', 14) : '');
  const chord = (r, d, x) => circle(p('M120 140H240', C.blue, 'none', 5) + p('M180 90V140', C.red, 'none', 3, { 'stroke-dasharray': '6 5' }) + p('M180 90L240 140', C.ink) + rightMark(180, 140, 1, -1) + badge(232, 108, r, C.white) + badge(160, 118, d, C.rose) + badge(180, 162, x, C.yellow));
  const boxPlot = lab => p('M40 70h60m160 0h60M40 50v40M320 50v40', C.ink) + rect(100, 40, 160, 60, C.sky, 4, { stroke: C.ink, 'stroke-width': 3 }) + p('M170 40v60', C.red, 'none', 5) + [40, 100, 170, 260, 320].map((x, i) => badge(x, i % 2 ? 148 : 124, lab[i], C.cream, 13) + p('M' + x + ' 102v' + (i % 2 ? 28 : 6), C.grey, 'none', 1.5)).join('');
  const scatter = (x0, pts, label, col) => p('M' + x0 + ' 20v110h95', C.ink) + pts.map(([x, y]) => circ(x0 + x, y, 5, col)).join('') + t(x0 + 47, 155, label, 16);
  const cards = (arr, y = 70, fill = C.white) => { const w = Math.min(52, 340 / arr.length - 6), x0 = 180 - (arr.length * (w + 6) - 6) / 2; return arr.map((v, i) => rect(x0 + i * (w + 6), y, w, 46, fill, 8, { stroke: C.ink, 'stroke-width': 2 }) + t(x0 + i * (w + 6) + w / 2, y + 30, v, 17)).join(''); };
  const area = (a, b, inner) => rect(90, 30, 130, 100, C.blue, 2) + rect(220, 30, 70, 100, C.mint, 2) + rect(90, 130, 130, 44, C.rose, 2) + rect(220, 130, 70, 44, C.yellow, 2) + t(155, 22, 'x', 17) + t(255, 22, a, 17) + t(70, 86, 'x', 17) + t(64, 158, b, 17) + t(155, 88, inner[0], 20, C.white) + t(255, 86, inner[1], 17) + t(155, 158, inner[2], 17) + t(255, 158, inner[3], 17);
  const balance = (l, r, q) => p('M180 60v100M130 165h100', C.ink, 'none', 8) + p('M60 75L300 45', C.ink, 'none', 8) + p('M30 125L60 75L90 125M270 95L300 45L330 95') + rect(8, 125, 104, 34, C.yellow, 16) + rect(248, 95, 104, 34, C.sky, 16) + t(60, 148, l, 14) + t(300, 118, r, 14) + circ(180, 60, 9, C.red) + (q ? badge(180, 28, q, C.rose) : '');

  /* ---------- 개념 그림: 개념 카드 순서대로 ---------- */
  MS.conceptArt = {
    g2u1: [
      F(t(70, 40, '1 ÷ 4', 22) + t(70, 85, '0.25', 30, C.blue) + badge(70, 125, 'STOP', C.mint) + t(265, 40, '1 ÷ 3', 22) + t(265, 85, '0.333…', 30, C.pink) + p('M225 110a42 22 0 1 0 80 0', C.pink, 'none', 4) + arrow(305, 112, 298, 100, C.pink) + badge(265, 155, 'repeat ∞', C.rose)),
      F(badge(180, 28, '1 / (2×2×5)', C.mint, 18) + arrow(180, 50, 180, 80) + badge(180, 108, '2, 5  →  0.05 ✓', C.mint, 18) + badge(180, 152, '3, 7, 11 …  →  0.333… ∞', C.rose, 16)),
      F(t(180, 38, '100x = 27.272727…', 21, C.blue) + t(180, 72, '−   x =   0.272727…', 21, C.pink) + p('M60 88h240') + t(180, 122, '99x = 27', 26) + badge(180, 156, 'x = 3/11', C.yellow, 18), 185)],
    g2u2: [
      F([0, 1, 2, 3, 4].map(i => rect(30 + i * 62 + (i > 1 ? 14 : 0), 50, 46, 46, i < 2 ? C.blue : C.pink, 10) + t(53 + i * 62 + (i > 1 ? 14 : 0), 81, 'a', 22, C.white)).join('') + t(83, 30, 'a²', 22, C.blue) + t(247, 30, 'a³', 22, C.pink) + p('M30 112v10h282v-10') + badge(172, 155, 'a² × a³ = a⁵', C.yellow, 18)),
      F(rect(60, 40, 90, 90, C.blue, 4) + rect(150, 40, 150, 90, C.mint, 4) + t(105, 92, '2x²', 22, C.white) + t(225, 92, '6x', 22) + t(40, 92, '2x', 18) + t(105, 30, 'x', 18) + t(225, 30, '3', 18) + badge(180, 160, '2x(x+3) = 2x² + 6x', C.yellow))],
    g2u3: [
      F(balance('−2x', '6', '−2x > 6') ),
      F(p('M20 90H340', C.ink) + arrow(320, 90, 345, 90) + [0, 1, 2, 3, 4, 5, 6].map(i => p('M' + (50 + i * 42) + ' 84v12') + t(50 + i * 42, 118, i, 15)).join('') + p('M218 90H30', C.blue, 'none', 8) + circ(218, 90, 9, C.blue) + badge(150, 50, 'x ≤ 4', C.yellow, 20) + t(218, 150, '● = 포함 / included', 13))],
    g2u4: [
      F(plane(70, 5, 220, 170) + p('M105 160L270 20', C.blue, 'none', 4) + p('M100 40L265 150', C.pink, 'none', 4) + circ(188, 90, 9, C.yellow, { stroke: C.ink, 'stroke-width': 3 }) + badge(280, 90, '(x, y) 해!', C.cream)),
      F(badge(180, 30, 'x + y = 7', C.sky, 20) + badge(180, 70, 'x − y = 3', C.rose, 20) + t(75, 56, '+', 34) + p('M80 92h200') + badge(180, 120, '2x = 10', C.yellow, 20) + badge(180, 160, 'x = 5,  y = 2', C.mint, 20))],
    g2u5: [
      F(plane(70, 5, 220, 170) + p('M110 165L250 20', C.red, 'none', 5) + p('M180 92.5h42v-43', C.blue, 'none', 3, { 'stroke-dasharray': '6 4' }) + t(201, 108, '+x', 14, C.blue) + t(240, 76, '+y', 14, C.blue) + circ(180, 92.5, 6, C.yellow, { stroke: C.ink, 'stroke-width': 2 }) + badge(130, 75, 'b', C.yellow) + badge(300, 45, '기울기 a', C.rose)),
      F(plane(10, 5, 160, 160) + p('M30 140L140 30M55 160L165 50', C.blue, 'none', 4) + t(90, 178, '평행 parallel', 13) + plane(190, 5, 160, 160) + p('M210 140L330 40', C.blue, 'none', 4) + p('M215 35L330 140', C.pink, 'none', 4) + circ(270, 89, 7, C.yellow, { stroke: C.ink, 'stroke-width': 2 }) + t(270, 178, '교점 = 해', 13), 190)],
    g2u6: [
      F(iso('A', '●', '●') + p('M180 70V155', C.red, 'none', 3, { 'stroke-dasharray': '6 5' }) + rightMark(180, 155, 1)),
      F(circ(90, 92, 70, 'none', { stroke: C.blue, 'stroke-width': 3 }) + p('M90 22L29 127H151Z', C.ink, C.mint, 3, { 'fill-opacity': 0.6 }) + p('M90 92V22M90 92L29 127M90 92L151 127', C.blue, 'none', 2) + circ(90, 92, 5, C.blue) + t(90, 178, '외심 circumcentre', 13) + p('M270 20L190 150H350Z', C.ink, C.cream) + circ(270, 101, 49, 'none', { stroke: C.pink, 'stroke-width': 3 }) + p('M270 101L270 20M270 101L190 150M270 101L350 150', C.pink, 'none', 2) + circ(270, 101, 5, C.pink) + t(270, 178, '내심 incentre', 13), 190),
      F(p('M45 40h90l-22 80H23z', C.ink, C.sky) + p('M45 40L113 120M135 40L23 120', C.red, 'none', 2) + t(75, 145, '평행사변형', 13) + rect(165, 40, 70, 80, C.mint, 2, { stroke: C.ink, 'stroke-width': 3 }) + p('M165 40l70 80m0 -80l-70 80', C.red, 'none', 2) + t(200, 145, '직사각형', 13) + p('M300 30l45 50l-45 50l-45 -50z', C.ink, C.rose) + p('M300 30v100M255 80h90', C.red, 'none', 2) + t(300, 150, '마름모', 13))],
    g2u7: [
      F(simTri('a', 'b', 'ka', 'kb') + badge(146, 36, '× k', C.lav)),
      F(rect(40, 110, 30, 30, C.yellow, 2, { stroke: C.ink, 'stroke-width': 2 }) + [0, 1].map(i => [0, 1].map(j => rect(130 + i * 30, 80 + j * 30, 30, 30, C.sky, 2, { stroke: C.ink, 'stroke-width': 2 })).join('')).join('') + [0, 1, 2].map(i => [0, 1, 2].map(j => rect(245 + i * 30, 50 + j * 30, 30, 30, C.mint, 2, { stroke: C.ink, 'stroke-width': 2 })).join('')).join('') + t(55, 168, '1', 18) + t(160, 168, '4', 18) + t(290, 168, '9', 18) + badge(120, 30, '길이 1:2:3 → 넓이 1:4:9', C.cream)),
      F(p('M160 15L50 155H310Z', C.ink, C.mint) + p('M160 15L180 155M50 155L235 85M310 155L105 85', C.blue, 'none', 2.5) + circ(170, 108.3, 7, C.red) + t(188, 104, 'G', 16) + badge(130, 60, '2', C.yellow) + badge(152, 135, '1', C.yellow) + t(180, 172, 'D', 14))],
    g2u8: [
      F(p('M140 130H220V70Z', C.ink, C.white) + rect(140, 130, 80, 50, C.sky, 2) + rect(220, 70, 60, 60, C.rose, 2) + p('M140 130L220 70L184 22L104 82Z', C.ink, C.yellow) + t(180, 162, 'a²', 20) + t(250, 107, 'b²', 20) + t(162, 82, 'c²', 22) + badge(64, 40, 'a²+b²=c²', C.mint, 15), 188),
      F(p('M20 130H105L62 45Z', C.ink, C.mint) + t(62, 160, '예각 acute', 13) + p('M140 130H230V45Z', C.ink, C.sky) + rightMark(230, 130) + t(185, 160, '직각 right', 13) + p('M250 130H345L320 90Z', C.ink, C.rose) + t(298, 160, '둔각 obtuse', 13))],
    g2u9: [
      F(t(80, 30, '합 (또는 / or)', 15) + die(30, 50, 1) + t(92, 82, '+', 28) + die(108, 50, 6) + p('M180 20v140', C.grey, 'none', 2) + t(275, 30, '곱 (그리고 / and)', 15) + [['A', 'B'], ['C', 'D']].map((r, i) => badge(215, 70 + i * 60, '👕', C.sky)).join('') + [0, 1, 2].map(i => badge(320, 55 + i * 42, '👖', C.rose)).join('') + [0, 1].map(a => [0, 1, 2].map(b => p('M238 ' + (68 + a * 60) + 'L298 ' + (53 + b * 42), C.purple, 'none', 1.5)).join('')).join('')),
      F(bag(3, 5, 130) + badge(295, 60, '빨강 3/8', C.rose) + badge(295, 110, '파랑 5/8', C.sky) + t(295, 150, '합 = 1', 16))],
    g3u1: [
      F(rect(120, 30, 120, 120, C.mint, 4, { stroke: C.ink, 'stroke-width': 3 }) + t(180, 98, '넓이 9', 22) + badge(180, 170, '한 변 = √9 = 3', C.yellow) + badge(300, 90, '±3', C.rose, 20)),
      F(rect(60, 40, 90, 90, C.white, 2, { stroke: C.ink, 'stroke-width': 3 }) + p('M60 130L150 40', C.red, 'none', 4) + t(105, 154, '1', 16) + t(45, 90, '1', 16) + badge(118, 92, '√2', C.yellow) + t(260, 70, '√2 =', 22) + t(260, 105, '1.41421356…', 22, C.purple) + badge(260, 140, '무리수 irrational', C.lav)),
      F([0, 1].map(i => rect(20 + i * 62, 60, 56, 40, C.blue, 8) + t(48 + i * 62, 86, '√3', 20, C.white)).join('') + t(155, 88, '+', 28) + [0, 1, 2].map(i => rect(172 + i * 62, 60, 56, 40, C.pink, 8) + t(200 + i * 62, 86, '√3', 20, C.white)).join('') + badge(180, 145, '2√3 + 3√3 = 5√3', C.yellow, 18))],
    g3u2: [
      F(area('a', 'b', ['x²', 'ax', 'bx', 'ab']), 185),
      F(badge(100, 45, 'x² + 5x + 6', C.sky, 18) + arrow(160, 38, 225, 38, C.blue) + badge(285, 45, '(x+2)(x+3)', C.rose, 17) + arrow(225, 56, 160, 56, C.pink) + t(195, 25, '인수분해', 12) + t(195, 76, '전개', 12) + badge(180, 125, '더해서 5  ·  곱해서 6', C.cream, 17) + badge(140, 165, '2', C.yellow, 18) + badge(220, 165, '3', C.yellow, 18), 185)],
    g3u3: [
      F(badge(180, 40, 'A × B = 0', C.yellow, 24) + arrow(150, 65, 100, 105) + arrow(210, 65, 260, 105) + badge(90, 135, 'A = 0', C.sky, 20) + badge(270, 135, 'B = 0', C.rose, 20) + t(180, 140, '또는 or', 15)),
      F([['b²−4ac > 0', 30, C.mint], ['= 0', 0, C.cream], ['< 0', -30, C.rose]].map(([s, off, col], i) => { const x = 60 + i * 120, v = 75 + off; return p('M' + (x - 50) + ' 90h100', C.grey) + p('M' + (x - 38) + ' ' + (v - 60) + 'Q' + x + ' ' + (v + 60) + ' ' + (x + 38) + ' ' + (v - 60), C.purple, 'none', 4) + (i === 0 ? circ(x - 19, 90, 5, C.red) + circ(x + 19, 90, 5, C.red) : i === 1 ? circ(x, 90, 5, C.red) : '') + badge(x, 160, s, col, 13); }).join('') + t(60, 185, '근 2개', 13) + t(180, 185, '중근', 13) + t(300, 185, '근 없음', 13), 195)],
    g3u4: [
      F(parab(true, '(p, q)') + p('M185 15V165', C.red, 'none', 2, { 'stroke-dasharray': '6 5' }) + badge(120, 165, 'x = p', C.rose)),
      F(badge(180, 35, 'y = x² − 4x + 1', C.sky, 18) + arrow(180, 58, 180, 90) + badge(180, 115, 'y = (x − 2)² − 3', C.rose, 18) + badge(180, 160, '꼭짓점 (2, −3)', C.yellow))],
    g3u5: [
      F(rtri('밑변 adjacent', '대변', '빗변 hypotenuse') + p('M118 150A38 38 0 0 0 113 132', C.red, 'none', 4) + t(72, 168, 'A', 16)),
      F(p('M25 150H165V69Z', C.ink, C.mint) + rightMark(165, 150) + t(62, 144, '30°', 13) + t(150, 100, '60°', 13) + t(178, 115, '1', 16) + t(95, 168, '√3', 16) + t(85, 100, '2', 16) + p('M230 150H330V50Z', C.ink, C.cream) + rightMark(330, 150) + t(258, 144, '45°', 13) + t(343, 105, '1', 16) + t(280, 168, '1', 16) + t(265, 92, '√2', 16)),
      F(p('M60 150H300L140 40Z', C.ink, C.sky) + p('M140 40V150', C.red, 'none', 3, { 'stroke-dasharray': '6 5' }) + t(180, 170, 'a', 18) + t(88, 90, 'b', 18) + t(84, 145, 'C', 15) + badge(220, 45, '½ab·sin C', C.yellow))],
    g3u6: [
      F(chord('r', 'd', '이등분 bisect')),
      F(circ(95, 92, 72, C.white, { stroke: C.ink, 'stroke-width': 3 }) + p('M39 137L95 20L151 137', C.blue, 'none', 3) + p('M39 137L95 92L151 137', C.red, 'none', 3) + t(95, 50, 'x', 18, C.blue) + t(95, 116, '2x', 18, C.red) + circ(95, 92, 4, C.ink) + circ(270, 92, 72, C.white, { stroke: C.ink, 'stroke-width': 3 }) + p('M198 92H342', C.ink) + p('M198 92L300 27L342 92', C.blue, 'none', 3) + badge(290, 60, '90°', C.yellow) + circ(270, 92, 4, C.ink), 185)],
    g3u7: [
      F([[60, 2], [120, -2], [180, 0], [240, 3], [300, -3]].map(([x, d]) => p('M' + x + ' 90v' + -d * 18, d > 0 ? C.blue : C.pink, 'none', 6) + circ(x, 90 - d * 18, 10, C.yellow, { stroke: C.ink, 'stroke-width': 2 }) + t(x, d > 0 ? 112 : 78, (d > 0 ? '+' : '') + d, 14)).join('') + p('M30 90H330', C.ink) + t(30, 80, '평균', 13) + badge(180, 165, '편차의 합 = 0', C.mint)),
      F(boxPlot(['min', 'Q1', 'Q2', 'Q3', 'max'])),
      F(scatter(10, [[15, 115], [30, 98], [42, 90], [56, 68], [70, 55], [84, 38]], '양 +', C.blue) + scatter(130, [[15, 40], [28, 52], [44, 70], [58, 84], [72, 102], [86, 115]], '음 −', C.pink) + scatter(250, [[18, 50], [30, 108], [45, 38], [55, 85], [70, 115], [85, 62]], '없음 0', C.grey))]
  };

  /* ---------- 문제 그림: 문제에 주어진 값만 표시 (정답은 숨김) ---------- */
  const Q = {
    g2u1: (n, s) => { const m = /0\.(\d+)…/.exec(s); if (!m) return null; return F(cards(['0', '.'].concat(m[1].slice(0, 6).split(''), '…'), 40, C.cream) + badge(180, 135, '= ?/?', C.rose, 20), 165); },
    g2u3: (n, s, lv) => lv < 2 ? F(balance(s.replace(/^부등식 /, '').split(/ [<>≤≥] /)[0].replace(/-/g, '−'), s.match(/[<>≤≥] (-?\d+)/)[1].replace('-', '−'), 'x = ?')) :
      F(rect(20, 60, 120, 95, C.sky, 6) + p('M14 60L80 20L146 60Z', C.ink, C.blue) + badge(80, 105, n[0] + '원', C.white, 17) + t(80, 172, '동네 가게', 14) + rect(220, 60, 120, 95, C.rose, 6) + p('M214 60L280 20L346 60Z', C.ink, C.pink) + badge(280, 105, n[1] + '원', C.white, 17) + t(280, 172, '할인점', 14) + arrow(148, 120, 214, 120, C.green, 5) + t(182, 108, n[2] + '원', 14), 185),
    g2u4: (n, s, lv) => lv === 2 ? F(chicken(70, 90) + rabbit(285, 95) + badge(70, 155, 'x 마리', C.sky) + badge(285, 160, 'y 마리', C.rose) + badge(178, 50, '머리 ' + n[0], C.yellow, 18) + badge(178, 100, '다리 ' + n[1], C.mint, 18), 185) : null,
    g2u5: (n, s, lv) => {
      if (lv === 0) return F(rect(110, 40, 140, 100, C.lav, 16, { stroke: C.ink, 'stroke-width': 3 }) + t(180, 75, '함수 기계', 14) + badge(180, 112, s.split(' 에서')[0].replace(/-/g, '−'), C.white, 16) + arrow(30, 90, 105, 90, C.blue, 5) + badge(55, 60, 'x = ' + n[n.length - 1], C.sky) + arrow(255, 90, 330, 90, C.pink, 5) + badge(305, 60, 'y = ?', C.rose));
      if (lv === 1) { const [x1, y1, x2, y2] = n, k = 70 / Math.max(5, ...n.map(Math.abs)), pt = (x, y) => circ(180 + x * k, 90 - y * k, 7, C.red) + badge(180 + x * k + (x === x1 ? -38 : 42), 90 - y * k, '(' + x + ',' + y + ')', C.cream, 12); return F(plane(60, 5, 240, 170) + pt(x1, y1) + pt(x2, y2)); }
      return F(plane(60, 5, 240, 170) + p('M180 30V90H260Z', C.ink, C.yellow) + p('M165 15L280 105', C.blue, 'none', 4) + badge(285, 45, s.match(/y = [^와]+/)[0].trim().replace(/-/g, '−'), C.sky) + badge(205, 73, '?', C.white));
    },
    g2u6: (n, s, lv) => {
      if (lv === 0) return F(iso(n[0] + '°', '?', ''));
      if (lv === 1) { const inc = s.includes('내심'), a = n[0]; return F((inc ? '' : circ(180, 98, 78, 'none', { stroke: C.blue, 'stroke-width': 2.5 })) + p(inc ? 'M180 15L75 165H285Z' : 'M180 20L112 137H248Z', C.ink, C.mint, 3, { 'fill-opacity': 0.7 }) + (inc ? circ(180, 114, 50, 'none', { stroke: C.pink, 'stroke-width': 2.5 }) + p('M75 165L180 114L285 165', C.red) + badge(180, 140, '?', C.yellow) + t(180, 106, 'I', 15) : p('M112 137L180 98L248 137', C.red) + badge(180, 124, '?', C.yellow) + t(180, 90, 'O', 15)) + badge(180, inc ? 45 : 50, a + '°', C.white, 13)); }
      return F(p('M110 40H310L250 150H50Z', C.ink, C.sky) + t(100, 36, 'A', 16) + t(40, 166, 'B', 16) + t(260, 166, 'C', 16) + t(322, 36, 'D', 16) + badge(130, 62, n[0], C.yellow) + badge(78, 138, n[1], C.yellow) + badge(232, 135, '?', C.rose));
    },
    g2u7: (n, s, lv) => {
      if (lv === 0) return F(simTri(n[0], n[2], n[1], '?'));
      if (lv === 1) return F(p('M30 140H120L60 80Z', C.ink, C.yellow) + p('M165 160H345L225 40Z', C.ink, C.sky) + badge(70, 120, n[2], C.white) + badge(245, 125, '?', C.rose) + badge(150, 30, n[0] + ' : ' + n[1], C.lav));
      return F(p('M160 15L50 155H310Z', C.ink, C.mint) + p('M160 15L180 155', C.blue) + circ(170, 108.3, 7, C.red) + t(188, 108, 'G', 16) + t(160, 12, 'A', 14) + t(180, 174, 'D', 14) + badge(128, 62, '?', C.yellow) + badge(270, 50, 'AD = ' + n[0], C.cream));
    },
    g2u8: (n, s, lv) => lv === 0 ? F(rtri(n[0], n[1], '?')) : lv === 1 ? F(rtri(n[1], '?', n[0])) : F(p('M50 150H310L128 45Z', C.ink, C.sky) + p('M128 45V150', C.red, 'none', 3, { 'stroke-dasharray': '6 4' }) + rightMark(128, 150, 1) + badge(75, 85, n[0], C.white) + badge(240, 85, n[1], C.white) + badge(152, 110, '?', C.yellow)),
    g2u9: (n, s, lv) => lv === 1 ? F(die(100, 40, 6, 70) + die(200, 70, 1, 70) + badge(180, 165, '합 = ' + n[n.length - 1] + ' ?', C.yellow, 18)) : F(bag(n[0], n[1]), 175),
    g3u1: (n, s, lv) => lv === 0 ? F(rect(110, 20, 140, 140, C.mint, 4, { stroke: C.ink, 'stroke-width': 3 }) + t(180, 98, '넓이 ' + n[0], 24) + badge(180, 164, '한 변 = ?', C.yellow)) : lv === 1 ? F(rect(40, 60, 90, 90, C.sky, 3, { stroke: C.ink, 'stroke-width': 3 }) + t(85, 112, n[0], 22) + rect(210, 30, 120, 120, C.rose, 3, { stroke: C.ink, 'stroke-width': 3 }) + t(270, 98, n[1], 22) + t(170, 120, '+', 30) + t(180, 172, '두 정사각형의 한 변의 합 = ?', 14), 185) : null,
    g3u2: (n, s, lv) => { if (lv === 0) { const v = s.match(/x [+-] \d+/g).map(x => x.slice(2).replace(' ', '').replace('+', '')); return F(area(v[0], v[1], ['?', '?', '?', '?']), 185); } return F(rect(90, 30, 200, 130, C.lav, 4, { stroke: C.ink, 'stroke-width': 3 }) + badge(190, 100, s.replace('인수분해하세요:  ', '').replace(/\^2/g, '²').replace(/-/g, '−'), C.white, 17) + badge(190, 24, '?', C.yellow) + badge(76, 96, '?', C.yellow)); },
    g3u3: (n, s, lv) => lv === 2 ? F(cards(['x', '×', 'x+1', '=', n[0]], 60, C.cream)) : null,
    g3u4: (n, s) => F(parab(!/y = -/.test(s), '?')),
    g3u5: (n, s, lv) => lv === 0 ? F(p('M80 150H280V' + (n[n.length - 1] === 30 ? 40 : 20) + 'Z', C.ink, C.mint) + rightMark(280, 150) + badge(130, 138, n[n.length - 1] + '°', C.yellow)) : lv === 1 ? F(rtri('AB = ' + n[1], n[2], n[3]) + t(68, 165, 'A', 16) + t(294, 166, 'B', 16) + t(292, 34, 'C', 16)) : F(p('M60 150H300L' + (n[2] === 60 ? '130 30' : n[2] === 45 ? '165 45' : '215 65') + 'Z', C.ink, C.sky) + badge(180, 167, n[0], C.white) + badge(80, 96, n[1], C.white) + badge(105, 138, n[2] + '°', C.yellow, 13)),
    g3u6: (n, s, lv) => {
      if (lv === 0) return F(circle(p('M118 137L180 12L242 137', C.blue, 'none', 3) + p('M118 137L180 90L242 137', C.red, 'none', 3) + badge(180, 118, n[0] + '°', C.white, 13) + badge(180, 45, '?', C.yellow)));
      if (lv === 1) return F(chord(n[0], n[1], '?'));
      if (s.includes('내접')) return F(circle(p('M180 12L106 114L165 167L252 120Z', C.ink, C.sky, 3, { 'fill-opacity': 0.6 }) + badge(180, 40, n[0] + '°', C.white, 13) + badge(166, 142, '?', C.yellow) + t(180, 8, 'A', 13) + t(94, 118, 'B', 13) + t(164, 180, 'C', 13) + t(264, 124, 'D', 13), false));
      return F(circ(230, 90, 65, C.white, { stroke: C.ink, 'stroke-width': 3 }) + p('M50 90L204 30L230 90L204 150Z', C.ink, C.cream, 3, { 'fill-opacity': 0.7 }) + circ(230, 90, 4, C.ink) + t(245, 94, 'O', 14) + t(36, 95, 'P', 15) + t(202, 20, 'A', 14) + t(202, 172, 'B', 14) + badge(92, 90, n[0] + '°', C.white, 13) + badge(204, 90, '?', C.yellow));
    },
    g3u7: (n, s, lv) => lv === 1 ? F(cards(n, 40, C.sky) + [n.slice()].map(a => { const lo = Math.min(...a), k = 260 / Math.max(1, Math.max(...a) - lo), c = {}; return p('M40 160H320') + a.map(v => { c[v] = (c[v] || 0) + 1; return circ(50 + (v - lo) * k, 166 - c[v] * 16, 7, C.pink); }).join(''); })[0], 175) : lv === 2 ? F(cards(n.slice(0, 8), 40, C.cream) + boxPlot(['', 'Q1', '', 'Q3', '']).replace(/^/, '<g transform="translate(0 70)">') + '</g>', 235) : null
  };

  MS.qfig = function (q) {
    if (!q.ai && q.pic) return q.pic;
    if (q.ai || q.v > 0 || !Q[q.unit]) return icon(q.unit, 'icon mini');
    const s = q.q.ko, nums = (s.match(/-?\d+/g) || []).map(Number);
    try { return Q[q.unit](nums, s, q.level) || icon(q.unit, 'icon mini'); } catch (e) { return icon(q.unit, 'icon mini'); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
