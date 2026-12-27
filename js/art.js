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
  /* 모두 같은 몸(큰 머리, 작은 몸, 반짝이는 눈)에 동물마다 귀, 무늬, 소품을 붙임. o 는 그 동물 색의 진한 테두리 */
  const avatar = (i, cls = 'ava') => {
    const K = '#3b2c35', P = '#ff8fa8', W = '#ffffff', g = (t, s) => '<g transform="' + t + '">' + s + '</g>';
    const p = (d, f, o, w = 2.6) => path(d, o || 'none', f, o ? w : 0), e = (x, y, rx, ry, f, o, r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (o ? ' stroke="' + o + '" stroke-width="2.6"' : '') + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + '/>';
    const two = f => f + g('translate(120 0) scale(-1 1)', f), line = (d, o, w = 2.6) => path(d, o, 'none', w);
    const HEAD = 'M60 20C87 20 102 36 102 57C102 79 85 89 60 89C35 89 18 79 18 57C18 36 33 20 60 20Z';
    const head = (f, o) => p(HEAD, f, o) + e(41, 32, 9, 4.5, W, '', -28).replace('/>', ' opacity=".4"/>');
    const eye = x => e(x, 58, 7.6, 9.2, K) + circ(x - 2.4, 54.2, 3.2, W) + circ(x + 2.6, 62, 1.7, W), eyes = eye(42) + eye(78);
    const blush = two(e(28, 70, 7, 4.6, P).replace('/>', ' opacity=".6"/>')), nose = (c = P, y = 67) => p('M55.5 ' + (y - 2.5) + 'Q60 ' + (y - 5) + ' 64.5 ' + (y - 2.5) + 'Q64 ' + (y + 2.5) + ' 60 ' + (y + 3) + 'Q56 ' + (y + 2.5) + ' 55.5 ' + (y - 2.5) + 'Z', c), smile = (y = 71) => line('M52.5 ' + y + 'q3.7 5 7.5 .5q3.8 4.5 7.5 -.5', K, 2.4);
    const body = (f, o, b, foot = f, arm = f) => two(e(47, 116, 9.5, 5.5, foot, o)) + e(60, 101, 22, 17.5, f, o) + e(60, 105, 13, 12, b) + two(e(38, 98, 6, 9.5, arm, o, 32));
    const face = blush + eyes + nose() + smile();
    const bow = (x, y, c, o, k = 1) => g('translate(' + x + ' ' + y + ') scale(' + k + ')', p('M0 0Q-13 -11 -15 -2Q-16 9 0 0ZM0 0Q13 -11 15 -2Q16 9 0 0Z', c, o) + circ(0, 0, 4, c, { stroke: o, 'stroke-width': 2.4 }));
    const leaf = (x, y, r, k = 1) => g('translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + k + ')', p('M0 0Q-9 -9 0 -21Q9 -9 0 0Z', '#7fd68a', '#3f9a58', 2.2) + line('M0 -2V-14', '#3f9a58', 1.6));
    const flower = (x, y, c, k = 1) => g('translate(' + x + ' ' + y + ') scale(' + k + ')', [0, 1, 2, 3, 4].map(n => circ((6 * Math.sin(n * 1.257)).toFixed(1), (-6 * Math.cos(n * 1.257)).toFixed(1), 4.8, c)).join('') + circ(0, 0, 3.8, '#ffd34d'));
    const D = {
      cat: () => { const f = '#ffd9a8', o = '#a86a3a'; return line('M80 108Q103 110 101 90', o, 12) + line('M80 108Q103 110 101 90', f, 7) + body(f, o, '#fff5e6', '#fff5e6') + two(p('M23 44L22 10Q23 4 29 8L52 23Z', f, o) + p('M29 33L28 17L42 25Z', '#ffb3bf')) + head(f, o) + p('M55 21L60 36L65 21ZM43 23L48 33L51 21.5ZM77 23L72 33L69 21.5Z', '#f0a45c') + face + two(line('M8 61L19 64M9 72L20 70', o, 2)) + p('M42 88Q60 97 78 88L77 94Q60 102 43 94Z', '#ff6f86', '#b83a52', 2.2) + circ(60, 98, 5, '#ffd34d', { stroke: '#a86a3a', 'stroke-width': 2 }); },
      rabbit: () => { const f = '#ffeef2', o = '#c97a92'; return g('translate(10.2 21) scale(.83)', body(f, o, W) + g('rotate(-7 42 26)', e(43, 4, 11, 27, f, o) + e(43, 6, 5.5, 19, '#ffb9c9')) + g('rotate(9 78 26)', e(77, 4, 11, 27, f, o) + e(77, 6, 5.5, 19, '#ffb9c9')) + head(f, o) + face + p('M56.5 74H63.5V79Q60 81 56.5 79Z', W, K, 1.6) + bow(86, 28, '#ff7f9f', '#b8405f', 1.05)); },
      fox: () => { const f = '#ff9d54', o = '#a8501c'; return p('M76 108Q112 122 112 88Q110 76 101 82Q92 98 76 98Z', f, o) + p('M112 88Q110 76 101 82Q98 88 94 92Q104 98 111 96Z', W, o, 2) + body(f, o, '#fff3e4', '#6b3a24', f) + two(p('M22 46L18 8Q19 2 26 7L52 24Z', f, o) + p('M19.5 22L18 8Q19 2 26 7L33 12Z', '#6b3a24') + p('M28 34L27 19L41 27Z', '#ffd9bf')) + head(f, o) + p('M19.5 60Q36 52 49 64Q56 70 60 64Q64 70 71 64Q84 52 100.5 60Q100 87.5 60 87.7Q20 87.5 19.5 60Z', '#fff3e4') + blush + eyes + nose(K) + smile(); },
      panda: () => { const f = '#ffffff', o = '#565066', d = '#4a4558'; return body(f, o, '#fff', d, d) + two(circ(25, 27, 13, d) + circ(25, 28, 6, '#7d768f')) + head(f, o) + two(e(41, 59, 13, 14.5, d, '', 28)) + blush + [42, 78].map(x => circ(x, 58, 7.4, K) + circ(x - 2.2, 55, 3.2, W) + circ(x + 2.6, 61.5, 1.7, W)).join('') + nose(K) + smile() + line('M88 118L98 84', '#4f9d5c', 5) + leaf(97, 88, 50, 0.9) + leaf(95, 94, -40, 0.8); },
      turtle: () => { const f = '#a6e39a', o = '#3f8f55'; return e(60, 97, 37, 24, '#58b586', '#2c7350') + p('M30 85L41 92L37 106L25 106M90 85L79 92L83 106L95 106', 'none', '#2c7350', 2.2) + body(f, o, '#fff2c4') + line('M50 102H70M52 109H68', '#e3c981', 2) + head(f, o) + p('M29 27Q36 12 60 12Q84 12 91 27Q76 34 60 34Q44 34 29 27Z', '#58b586', '#2c7350') + line('M46 14.5L49 32M74 14.5L71 32', '#2c7350', 2) + blush + eyes + line('M53 70Q60 78 67 70', K, 2.6) + flower(86, 22, '#ff9fb6', 0.95); },
      dog: () => { const f = '#fff4e0', o = '#94633a', b = '#c78a55'; return line('M80 106Q96 106 98 92', o, 11) + line('M80 106Q96 106 98 92', b, 6) + body(f, o, W) + head(f, o) + p('M66 21Q99 24 101.5 55Q99 76 80 74Q63 72 64 55Q66 38 66 21Z', b) + two(p('M36 23Q12 20 9 48Q8 71 20 71Q30 70 31 50Q32 34 40 27Z', '#a86c3e', '#6f4322')) + e(60, 72, 16, 11.5, W) + blush + eyes + p('M55 74H65V80Q65 86 60 86Q55 86 55 80Z', '#ff7f93', '#b8405f', 1.8) + nose(K, 66) + smile(72) + p('M42 88Q60 97 78 88L77 94Q60 102 43 94Z', '#5aa9ff', '#2d68b3', 2.2) + star(60, 99, 6.5, '#ffd34d', { stroke: '#a86a3a', 'stroke-width': 1.8 }); },
      bear: () => { const f = '#d39a66', o = '#7d4e2a'; return body(f, o, '#f7ddb9') + two(circ(27, 27, 12.5, f, { stroke: o, 'stroke-width': 2.6 }) + circ(27.5, 28, 6.5, '#f7c9a6')) + head(f, o) + e(60, 72, 17, 12, '#f7ddb9') + blush + eyes + nose(K, 67) + smile() + p('M74 91L88 97L81 110L70 98Z', '#e84f5e', '#9c2c3c', 2.2) + p('M40 87Q60 98 80 87L79 95Q60 105 41 95Z', '#ff6b78', '#9c2c3c', 2.2); },
      frog: () => { const f = '#93dd72', o = '#46893a'; return body(f, o, '#eefbd9') + two(circ(35, 24, 14.5, f, { stroke: o, 'stroke-width': 2.6 })) + p(HEAD, f, o) + two(circ(35, 24, 11.6, f)) + [35, 85].map(x => circ(x, 24, 10, W) + circ(x + (x < 60 ? 1.5 : -1.5), 25, 6.6, K) + circ(x - 1, 22, 2.8, W) + circ(x + 3, 28, 1.4, W)).join('') + two(e(30, 62, 8, 5, P).replace('/>', ' opacity=".6"/>')) + circ(56, 52, 1.6, o) + circ(64, 52, 1.6, o) + p('M41 61Q60 67 79 61Q76 80 60 80Q44 80 41 61Z', '#a8324a', K, 2.4) + e(60, 75, 9, 4.2, '#ff8fa8') + leaf(60, 24, 14, 0.95) + leaf(60, 24, -32, 0.75); },
      penguin: () => { const f = '#5b74b5', o = '#2f3f73'; return two(e(47, 117, 10, 5, '#ffa94d', '#b8651c')) + e(60, 100, 24, 18.5, f, o) + e(60, 104, 16, 14, W) + two(e(35, 99, 6, 12, f, o, 30)) + head(f, o) + p('M60 46Q50 34 38 38Q23 44 25 62Q28 86 60 86Q92 86 95 62Q97 44 82 38Q70 34 60 46Z', W) + blush + eyes + p('M51 66Q60 60 69 66Q67 74 60 75Q53 74 51 66Z', '#ffb14a', '#b8651c', 2.2) + line('M53 67.5Q60 70 67 67.5', '#b8651c', 1.8) + line('M31 34Q60 4 89 34', '#ffd34d', 5) + two(e(20, 50, 7.5, 10.5, '#ffd34d', '#b8842a')); },
      lion: () => { const f = '#ffd577', o = '#a8642a', m = '#e58b45'; return g('translate(6 8) scale(.9)', line('M80 110Q103 110 104 92', o, 9) + line('M80 110Q103 110 104 92', f, 5) + e(104, 89, 7, 9, m, o) + body(f, o, '#fff3d1') + Array.from({ length: 13 }, (_, n) => circ((60 + 43 * Math.cos(n * 0.4833)).toFixed(1), (53 + 37 * Math.sin(n * 0.4833)).toFixed(1), 13.5, m, { stroke: o, 'stroke-width': 2.6 })).join('') + e(60, 53, 44, 38, m) + two(circ(32, 27, 9.5, f, { stroke: o, 'stroke-width': 2.4 }) + circ(33, 28, 4.6, '#ffb48a')) + g('translate(7.8 8.5) scale(.87)', head(f, o) + e(60, 73, 15, 10.5, '#fff3d1') + blush + eyes + nose('#b8562f') + smile()) + p('M44 14L41 -3L52 5L60 -7L68 5L79 -3L76 14Q60 19 44 14Z', '#ffd34d', '#b8842a', 2.4) + circ(60, 8, 3, '#ff6b78')); },
      koala: () => { const f = '#b9c4dc', o = '#5f6b8c'; return body(f, o, '#f2f5fb') + two(p('M34 27Q28 8 14 15Q2 20 7 32Q0 42 11 50Q22 57 32 46Z', f, o) + p('M29 29Q24 18 15 23Q9 27 13 34Q9 41 16 45Q24 47 28 40Z', '#ffc4d1')) + head(f, o) + blush + eyes + e(60, 65, 8, 11.5, '#4a4f68') + e(57.5, 59, 2.6, 3.6, W).replace('/>', ' opacity=".55"/>') + line('M53 79Q60 84 67 79', K, 2.4) + line('M38 104Q26 108 22 94', '#4f9d5c', 3) + leaf(23, 98, -28, 0.95) + leaf(27, 104, -80, 0.8); },
      chick: () => { const f = '#ffe27a', o = '#c08a26'; return p('M34 94Q34 121 60 121Q86 121 86 94Z', '#fffaf0', '#b9a58a') + two(e(33, 92, 7, 11, f, o, 40)) + p('M57 22Q44 12 50 5Q56 6 59 13Q60 1 68 2Q72 9 63 22Z', '#ffb14a', '#b8651c', 2.4) + head(f, o) + blush + eyes + p('M51 67Q60 61 69 67Q66 76 60 77Q54 76 51 67Z', '#ff9d42', '#b8651c', 2.2) + line('M53 68.5Q60 71.5 67 68.5', '#b8651c', 1.8) + p('M32 97L40 90L47 98L54 91L60 98L66 91L73 98L80 90L88 97Q87 122 60 122Q33 122 32 97Z', '#fffaf0', '#b9a58a') + e(47, 109, 4, 3, '#bfe3ff') + e(70, 113, 5, 3.4, '#ffd3e0') + e(75, 103, 2.8, 2.2, '#c9f2e1'); }
    };
    return svg(120, 124, D[AVATARS[i % AVATARS.length][0]](), cls);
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
