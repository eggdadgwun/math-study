/* 직접 그린 SVG 그림 / original SVG art */
(function (G) {
  const MS = G.MS;
  const C = { ink: '#27304a', blue: '#4f7cff', sky: '#bfe3ff', pink: '#ff7aa2', rose: '#ffd3e0', yellow: '#ffc83d', cream: '#fff1c2', green: '#35c28f', mint: '#c9f2e1', purple: '#8b6cf6', lav: '#e3dbff', orange: '#ff914d', peach: '#ffe0cb', red: '#ef5466', white: '#ffffff', grey: '#aab3c5' };

  const svg = (w, h, body, cls) => '<svg viewBox="0 0 ' + w + ' ' + h + '" class="' + (cls || 'pic') + '" aria-hidden="true">' + body + '</svg>';
  const attr = o => Object.keys(o).map(k => k + '="' + o[k] + '"').join(' ');
  const rect = (x, y, w, h, fill, r = 8, more = {}) => '<rect ' + attr(Object.assign({ x, y, width: w, height: h, rx: r, fill }, more)) + '/>';
  const circ = (cx, cy, r, fill, more = {}) => '<circle ' + attr(Object.assign({ cx, cy, r, fill }, more)) + '/>';
  const path = (d, stroke = C.ink, fill = 'none', w = 3, more = {}) => '<path ' + attr(Object.assign({ d, stroke, fill, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, more)) + '/>';
  const text = (x, y, s, size = 16, fill = C.ink, anchor = 'middle', weight = 700) => '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>';
  const badge = (x, y, s, fill = C.yellow, size = 15) => { if (s === '') return ''; const w = Math.max(28, String(s).length * size * 0.62 + 14); return rect(x - w / 2, y - size, w, size * 1.7, fill, size * 0.8) + text(x, y + size * 0.22, s, size); };
  const star = (cx, cy, r, fill = C.yellow, more = {}) => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ' ' + (cy + q * Math.sin(a)).toFixed(1); } return '<path ' + attr(Object.assign({ d: d + 'Z', fill }, more)) + '/>'; };
  const arrow = (x1, y1, x2, y2, col = C.ink, w = 3) => { const a = Math.atan2(y2 - y1, x2 - x1), p = s => (x2 - 10 * Math.cos(a + s)).toFixed(1) + ' ' + (y2 - 10 * Math.sin(a + s)).toFixed(1); return path('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + p(0.5) + 'L' + x2 + ' ' + y2 + 'L' + p(-0.5), col, 'none', w); };
  const ball = (x, y, fill, r = 14) => circ(x, y, r, fill) + circ(x - r * 0.35, y - r * 0.35, r * 0.25, '#fff', { opacity: 0.7 });
  const die = (x, y, n, s = 48) => { const P = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }; return rect(x, y, s, s, C.white, s / 5, { stroke: C.ink, 'stroke-width': 3 }) + P[n].map(([i, j]) => circ(x + s * (0.25 + i * 0.25), y + s * (0.25 + j * 0.25), s * 0.085, C.ink)).join(''); };
  const chicken = (x, y) => circ(x, y, 22, C.white, { stroke: C.ink, 'stroke-width': 2 }) + circ(x + 16, y - 20, 13, C.white, { stroke: C.ink, 'stroke-width': 2 }) + path('M' + (x + 28) + ' ' + (y - 21) + 'l10 3l-10 4z', C.orange, C.orange, 2) + circ(x + 19, y - 23, 2.4, C.ink) + path('M' + (x + 12) + ' ' + (y - 33) + 'q4 -8 8 0', C.red, C.red, 3) + path('M' + (x - 6) + ' ' + (y + 22) + 'v12m12 -12v12', C.orange, 'none', 3);
  const rabbit = (x, y) => '<ellipse cx="' + (x - 8) + '" cy="' + (y - 40) + '" rx="6" ry="20" fill="' + C.rose + '" stroke="' + C.ink + '" stroke-width="2"/><ellipse cx="' + (x + 8) + '" cy="' + (y - 40) + '" rx="6" ry="20" fill="' + C.rose + '" stroke="' + C.ink + '" stroke-width="2"/>' + circ(x, y - 12, 18, C.white, { stroke: C.ink, 'stroke-width': 2 }) + circ(x - 6, y - 15, 2.5, C.ink) + circ(x + 6, y - 15, 2.5, C.ink) + path('M' + (x - 3) + ' ' + (y - 7) + 'q3 3 6 0', C.pink) + '<ellipse cx="' + x + '" cy="' + (y + 16) + '" rx="22" ry="16" fill="' + C.white + '" stroke="' + C.ink + '" stroke-width="2"/>' + path('M' + (x - 16) + ' ' + (y + 32) + 'h8m16 0h8M' + (x - 10) + ' ' + (y + 26) + 'h4m12 0h4', C.ink, 'none', 4);

  /* 안경 쓴 아기 너구리 마스코트. 머리는 img/logo.svg 와 같은 그림 / raccoon mascot, same head as the logo */
  const raccoon = (mood = 'happy', cls = 'pal') => {
    const F = '#768692', D = '#37424b', M = '#4db6ac', G = '#1e7f74', K = '#1c242a', W = '#fff';
    const fill = (d, c) => '<path d="' + d + '" fill="' + c + '"/>', line = (d, c, w) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
    const both = f => f(1) + '<g transform="translate(128 0) scale(-1 1)">' + f(-1) + '</g>';
    const [dx, dy] = { think: [3, -4], sad: [0, 4] }[mood] || [1, 1];
    const eye = side => mood === 'cheer' ? line('M34 73q8 -11 16 0', W, 4.5) : circ(44, 71, 9.5, W) + circ(44 + dx * side, 71 + dy, 6.5, K) + circ(44 + (dx + 2) * side, 68 + dy, 2.3, W);
    const head = both(side => fill('M25 53C20 36 21 23 27 19C34 16 47 23 55 33Z', D) + fill('M31 45C28 35 28 29 31 27C35 26 42 30 47 35Z', M)) +
      fill('M64 28C90 28 107 44 109 66L116 79L106 82L106 92L95 92C87 103 76 109 64 109C52 109 41 103 33 92L22 92L22 82L12 79L19 66C21 44 38 28 64 28Z', F) +
      fill('M64 56C48 46 30 50 19 66L12 79L22 82L22 92L33 92C41 103 52 109 64 109C76 109 87 103 95 92L106 92L106 82L116 79L109 66C98 50 80 46 64 56Z', W) +
      fill('M64 28C69 28 71 31 70 37L67 62L61 62L58 37C57 31 59 28 64 28Z', D) +
      both(side => fill('M60 62C50 52 33 54 24 67C19 75 21 84 29 87C42 91 55 86 60 74Z', D) + line('M23 66L16 62', G, 5) + '<circle cx="42" cy="69" r="19" fill="' + M + '" fill-opacity=".35" stroke="' + G + '" stroke-width="5"/>' + eye(side)) +
      line('M60 67Q64 62 68 67', G, 5) + line('M29 66L38 56M73 66L82 56', W, 3) + (mood === 'sad' ? line('M34 43L50 38M94 43L78 38', D, 4.5) : '') +
      fill('M57 87Q64 83 71 87Q71 94 64 96Q57 94 57 87Z', K) +
      (mood === 'cheer' ? fill('M55 98Q64 101 73 98Q71 107 64 107Q57 107 55 98Z', K) : line(mood === 'sad' ? 'M57 103Q64 97 71 103' : mood === 'think' ? 'M60 101H69' : 'M64 96V99M56 99Q60 104 64 99Q68 104 72 99', K, 2.5));
    const arms = mood === 'cheer' ? line('M36 98L14 82M84 98L106 82', F, 11) + circ(13, 81, 6.5, D) + circ(107, 81, 6.5, D) : line('M37 98Q30 104 32 111M83 98Q90 104 88 111', F, 11) + circ(32, 112, 6, D) + circ(88, 112, 6, D);
    return svg(120, 130,
      line('M80 114Q104 118 108 98', F, 15) + line('M91 115L93 116M103 109L105 107', D, 15) + circ(108, 96, 7.5, D) +
      '<ellipse cx="60" cy="102" rx="27" ry="24" fill="' + F + '"/><ellipse cx="60" cy="106" rx="17" ry="17" fill="' + W + '"/>' + arms + '<ellipse cx="47" cy="124" rx="10" ry="5" fill="' + D + '"/><ellipse cx="73" cy="124" rx="10" ry="5" fill="' + D + '"/>' +
      '<g transform="translate(5.6 -11) scale(.85)">' + head + '</g>' +
      (mood === 'cheer' ? star(9, 22, 8) + star(111, 22, 8) : '') + (mood === 'think' ? text(110, 24, '?', 28, C.orange) : ''), cls);
  };

  /* 학생 아바타 / avatars. 순서를 바꾸면 이미 고른 그림이 바뀌므로 새 동물은 뒤에 추가 */
  const AVATARS = [['cat', '고양이', 'Cat'], ['rabbit', '토끼', 'Rabbit'], ['fox', '여우', 'Fox'], ['panda', '판다', 'Panda'], ['turtle', '거북이', 'Turtle'], ['dog', '강아지', 'Dog'], ['bear', '곰', 'Bear'], ['frog', '개구리', 'Frog'], ['penguin', '펭귄', 'Penguin'], ['lion', '사자', 'Lion'], ['koala', '코알라', 'Koala'], ['chick', '병아리', 'Chick']];
  const avatar = (i, cls = 'ava') => {
    const S = { stroke: C.ink, 'stroke-width': 3 }, el = (x, y, rx, ry, f, line = true) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (line ? ' stroke="' + C.ink + '" stroke-width="3"' : '') + '/>';
    const head = f => circ(40, 46, 29, f, S), eyes = (y = 43) => circ(29, y, 4, C.ink) + circ(51, y, 4, C.ink) + circ(30.5, y - 1.5, 1.3, C.white) + circ(52.5, y - 1.5, 1.3, C.white);
    const cheeks = circ(20, 55, 5, C.pink, { opacity: 0.45 }) + circ(60, 55, 5, C.pink, { opacity: 0.45 }), smile = path('M33 61q7 7 14 0'), nose = circ(40, 54, 4, C.pink), snout = eyes() + nose + smile + cheeks;
    const beak = path('M32 53H48L40 63Z', C.ink, C.orange, 2.5);
    const D = {
      cat: () => path('M14 30L16 6L32 20ZM66 30L64 6L48 20Z', C.ink, C.peach) + head(C.peach) + snout + path('M4 50l13 3M4 60l13 -2M76 50l-13 3M76 60l-13 -2', C.ink, 'none', 2),
      rabbit: () => el(28, 16, 8, 17, C.rose) + el(52, 16, 8, 17, C.rose) + head(C.rose) + snout,
      fox: () => path('M12 34L10 6L34 22ZM68 34L70 6L46 22Z', C.ink, C.orange) + head(C.orange) + el(40, 60, 17, 11, C.white, false) + snout,
      panda: () => circ(18, 22, 11, C.ink) + circ(62, 22, 11, C.ink) + head(C.white) + circ(29, 42, 9, C.ink) + circ(51, 42, 9, C.ink) + circ(29, 42, 3, C.white) + circ(51, 42, 3, C.white) + nose + smile + cheeks,
      turtle: () => path('M8 58L2 63L12 64Z', C.ink, '#8fdc7a', 2.5) + el(19, 66, 7, 6, '#8fdc7a') + el(45, 66, 7, 6, '#8fdc7a') + path('M50 58Q56 60 58 48', C.ink, '#8fdc7a', 3) + circ(64, 40, 13, '#8fdc7a', S) + path('M6 60A27 32 0 0 1 58 60Z', C.ink, '#2f9e6b') + path('M25 38H39L45 48L39 58H25L19 48Z', C.ink, '#6fd19a', 2.5) + path('M25 38L21 32M39 38L43 32M45 48H54M19 48H10', C.ink, 'none', 2.5) + rect(4, 57, 56, 7, C.yellow, 3.5, { stroke: C.ink, 'stroke-width': 2.5 }) + circ(67, 37, 3.2, C.ink) + circ(68, 36, 1.1, C.white) + path('M63 46q5 4 9 -1', C.ink, 'none', 2.5) + circ(60, 43, 2.6, C.pink, { opacity: 0.6 }),
      dog: () => head('#ffe9c9') + '<ellipse cx="51" cy="42" rx="10" ry="11" fill="#c98b52"/>' + path('M18 24Q2 22 6 46Q10 58 18 48Q22 36 26 24ZM62 24Q78 22 74 46Q70 58 62 48Q58 36 54 24Z', C.ink, '#a8683a') + snout + path('M36 65q4 10 8 0', C.ink, C.pink, 2.5),
      bear: () => circ(17, 22, 11, '#b97a4b', S) + circ(63, 22, 11, '#b97a4b', S) + circ(17, 22, 5, C.peach) + circ(63, 22, 5, C.peach) + head('#b97a4b') + el(40, 58, 13, 10, C.peach, false) + eyes() + el(40, 53, 5, 3.5, C.ink, false) + smile + cheeks,
      frog: () => circ(22, 20, 12, '#7ed957', S) + circ(58, 20, 12, '#7ed957', S) + head('#7ed957') + circ(22, 20, 7, C.white) + circ(58, 20, 7, C.white) + circ(23, 21, 4, C.ink) + circ(57, 21, 4, C.ink) + path('M20 52Q40 74 60 52', C.ink, 'none', 3.5) + circ(36, 43, 1.8, C.ink) + circ(44, 43, 1.8, C.ink) + cheeks,
      penguin: () => head('#33415f') + el(30, 48, 13, 15, C.white, false) + el(50, 48, 13, 15, C.white, false) + el(40, 58, 18, 13, C.white, false) + eyes(44) + beak + cheeks,
      lion: () => Array.from({ length: 12 }, (_, k) => circ((40 + 29 * Math.cos(k * Math.PI / 6)).toFixed(1), (43 + 29 * Math.sin(k * Math.PI / 6)).toFixed(1), 9, '#b8621b', { stroke: C.ink, 'stroke-width': 2.5 })).join('') + circ(40, 43, 28, '#b8621b') + circ(22, 23, 7, C.yellow, S) + circ(58, 23, 7, C.yellow, S) + circ(40, 45, 24, C.yellow, S) + '<g transform="translate(0 -4)">' + snout + '</g>' + path('M10 48l12 2M10 56l12 -2M70 48l-12 2M70 56l-12 -2', C.ink, 'none', 2),
      koala: () => circ(13, 28, 13, C.grey, S) + circ(67, 28, 13, C.grey, S) + circ(13, 28, 6, C.rose) + circ(67, 28, 6, C.rose) + head(C.grey) + eyes(42) + el(40, 52, 6, 9, C.ink, false) + path('M34 65q6 4 12 0') + cheeks,
      chick: () => path('M40 18Q30 4 40 6Q38 0 46 4Q52 8 40 18Z', C.ink, C.orange, 2.5) + head('#ffe066') + eyes() + beak + cheeks
    };
    return svg(80, 80, D[AVATARS[i % AVATARS.length][0]](), cls);
  };

  /* 단원 그림 (100×100) / unit artwork */
  const axes = path('M15 82H88M22 90V12', C.ink, 'none', 3);
  const tri = (pts, fill) => path(pts, C.ink, fill, 3.5);
  const ICON = {
    g2u1: [C.sky, circ(50, 50, 34, C.white, { stroke: C.ink, 'stroke-width': 3 }) + path('M50 50V16A34 34 0 0 1 79 67Z', C.ink, C.yellow) + badge(50, 90, '0.333…', C.white, 13)],
    g2u2: [C.lav, rect(14, 44, 26, 26, C.blue) + rect(44, 44, 26, 26, C.blue) + rect(29, 16, 26, 26, C.pink) + text(80, 38, 'aⁿ', 26) + text(50, 92, 'a×a×a', 15)],
    g2u3: [C.peach, path('M50 30V82M32 84h36', C.ink, 'none', 5) + path('M16 46L84 24', C.ink, 'none', 5) + path('M6 66L16 46L26 66M74 44L84 24L94 44') + path('M4 66a12 9 0 0 0 24 0zM72 44a12 9 0 0 0 24 0z', C.ink, C.yellow) + circ(50, 35, 6, C.red)],
    g2u4: [C.mint, axes + path('M24 78L80 22', C.blue, 'none', 5) + path('M26 24L84 70', C.pink, 'none', 5) + circ(53, 49, 7, C.yellow, { stroke: C.ink, 'stroke-width': 2.5 })],
    g2u5: [C.sky, axes + path('M16 84L84 18', C.red, 'none', 5) + path('M40 60h20v-20', C.ink, 'none', 2.5, { 'stroke-dasharray': '4 4' }) + circ(40, 60, 5, C.ink) + circ(60, 40, 5, C.ink)],
    g2u6: [C.cream, tri('M50 12L12 82H88Z', C.mint) + circ(50, 58, 23, 'none', { stroke: C.purple, 'stroke-width': 3 }) + circ(50, 58, 4, C.purple)],
    g2u7: [C.rose, tri('M8 78H42L18 44Z', C.yellow) + tri('M40 84H94L54 16Z', C.sky)],
    g2u8: [C.mint, rect(36, 8, 26, 26, C.pink, 2) + rect(6, 46, 34, 34, C.yellow, 2) + tri('M40 80H88V44Z', C.white) + path('M78 80V70H88') + text(23, 68, 'a²', 16) + text(49, 27, 'b²', 14)],
    g2u9: [C.lav, die(8, 36, 5, 40) + die(54, 16, 3, 36) + ball(68, 76, C.red, 13) + ball(46, 86, C.blue, 9)],
    g3u1: [C.peach, rect(18, 18, 62, 62, C.white, 4, { stroke: C.ink, 'stroke-width': 3 }) + text(49, 58, '2', 30) + text(49, 96, '√2', 18, C.purple)],
    g3u2: [C.cream, rect(12, 14, 52, 52, C.blue, 2) + rect(64, 14, 24, 52, C.mint, 2) + rect(12, 66, 52, 22, C.rose, 2) + rect(64, 66, 24, 22, C.yellow, 2) + text(38, 48, 'x²', 22, C.white)],
    g3u3: [C.rose, text(36, 64, 'x²', 42) + text(72, 70, '=0', 28, C.purple) + text(76, 30, '?', 30, C.orange) + star(20, 20, 10)],
    g3u4: [C.sky, axes + path('M28 16Q52 122 78 16', C.purple, 'none', 5) + circ(53, 69, 5.5, C.yellow, { stroke: C.ink, 'stroke-width': 2 })],
    g3u5: [C.mint, path('M14 78L84 78V30Z', C.ink, C.yellow) + path('M34 78A20 20 0 0 0 31 67', C.red) + text(45, 71, 'θ', 17) + circ(26, 26, 12, C.orange)],
    g3u6: [C.lav, circ(50, 50, 36, C.white, { stroke: C.ink, 'stroke-width': 3.5 }) + path('M19 68L50 14L81 68', C.blue, 'none', 4) + path('M19 68L50 50L81 68', C.red, 'none', 4) + circ(50, 50, 4, C.ink)],
    g3u7: [C.peach, path('M14 84H90', C.ink) + rect(20, 50, 14, 34, C.blue, 3) + rect(42, 28, 14, 56, C.pink, 3) + rect(64, 40, 14, 44, C.green, 3) + path('M20 34L48 14L82 22', C.purple) + circ(20, 34, 5, C.yellow) + circ(48, 14, 5, C.yellow) + circ(82, 22, 5, C.yellow)]
  };
  const signs = {};
  const icon = (id, cls = 'icon') => { if (signs[id]) return signs[id].replace('class="icon"', 'class="' + cls + '"'); const [bg, b] = ICON[id]; return svg(100, 100, rect(0, 0, 100, 100, bg, 22) + b, cls); };

  const trophy = stars => svg(220, 130, path('M80 24h60v22a30 30 0 0 1 -60 0z', C.ink, C.yellow) + path('M80 30H62q0 24 24 28M140 30h18q0 24 -24 28') + path('M110 76v20M86 108h48l-6 -12h-36z', C.ink, C.orange) + [0, 1, 2].map(i => star(44 + i * 66, i === 1 ? 14 : 92, 14, i < stars ? C.yellow : '#e3e7f0', { stroke: C.ink, 'stroke-width': 2 })).join(''), 'pic trophy');

  Object.assign(MS, { art: { C, svg, rect, circ, path, text, badge, star, arrow, ball, die, chicken, rabbit, raccoon, avatar, AVATARS, icon, signs, trophy, axes } });
})(typeof window !== 'undefined' ? window : globalThis);
