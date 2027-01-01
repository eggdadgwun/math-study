/* 자료실: 공식과 표 모음. 글은 js/ref-1.js ~ ref-6.js (REF 에 [갈래, 글]). 첫 화면의 차례는 아래 SHELVES
     @이름 | 이모지 | 제목 // Title
     = 단원:주제번호,…            그 주제의 핵심 정리 페이지와 그 주제를 쓰는 응용·심화 카드에서 바로 열림
     > 읽는 법 // how to read      # 작은 제목 // subheading      ! 주의 // note
     | 머리 | 머리~Head            표의 머리줄 (새 표가 시작됨)
     - 칸 | 한국어~English | …      표의 줄. 한글이 없는 칸은 두 말에 같이 씀
     * primes · squares · normal …  계산해서 만드는 표와 도구 (아래 TABLES, TOOLS)    * fig 그림  은 more-lib.js 의 그림말
   칸은 앞뒤가 빈칸인 | 로 나누고, 분수 {a|b} 에는 | 둘레에 빈칸을 쓰지 않음. 절댓값은 ∣x∣ */
(function (G) {
  const MS = G.MS, L = MS.L, HAN = /[가-힣]/, { S, t, o, V } = MS.keyLib;
  const two = s => { const i = s.lastIndexOf(' // '); return i < 0 ? L(s, s) : L(s.slice(0, i).trim(), s.slice(i + 4).trim()); };
  const cell = s => { s = s.trim(); let i = s.indexOf('~'); while (i >= 0 && HAN.test(s.slice(i + 1))) i = s.indexOf('~', i + 1); return HAN.test(s) && i >= 0 ? L(s.slice(0, i).trim(), s.slice(i + 1).trim()) : L(s, s); };
  const cells = s => s.slice(1).split(/ \|(?: |$)/).map(cell);
  const N = s => { s = String(s).replace(/-/g, '−'); return L(s, s); }, tab = (head, rows, big) => ({ k: 'table', head, rows, big });
  const comma = n => String(n).replace(/\B(?=(\d{3})+$)/g, ','), R = (a0, b) => Array.from({ length: b - a0 + 1 }, (_, i) => a0 + i), fix = (v, d) => N(v.toFixed(d));

  /* ---------- 계산 / maths ---------- */
  const factor = n => { const f = []; for (let p = 2; p * p <= n; p++) if (n % p === 0) { let k = 0; while (n % p === 0) { n /= p; k++; } f.push([p, k]); } if (n > 1) f.push([n, 1]); return f; };
  const fact = n => (n < 2 ? 1 : n * fact(n - 1)), nCr = (n, r) => { let v = 1; for (let i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v); };
  /* 심프슨 적분. 표의 넓이와 그 거꾸로(이분법)를 구함 */
  const simpson = (f, p, q, n = 400) => { const h = (q - p) / n; let s = f(p) + f(q); for (let i = 1; i < n; i++) s += f(p + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), area = z => (z < 0 ? -area(-z) : z > 8 ? 0.5 : simpson(phi, 0, z));
  const solve = (f, p, q) => { for (let i = 0; i < 60; i++) { const m = (p + q) / 2; if (f(m) > 0) p = m; else q = m; } return (p + q) / 2; };
  /* t 오른쪽 꼬리: x = √ν tan u 로 바꾸면 cos^(ν−1) 의 적분 */
  const cosInt = (v, p, q) => simpson(u => Math.cos(u) ** (v - 1), p, q, 600);
  const tStar = (v, tail) => { const all = 2 * cosInt(v, 0, Math.PI / 2); return Math.sqrt(v) * Math.tan(solve(u => cosInt(v, u, Math.PI / 2) / all - tail, 0, Math.PI / 2)); };
  /* χ² 오른쪽 꼬리: 자유도가 2씩 커지는 점화식 */
  const chiTail = (v, x) => { let s, term, k; if (v % 2) { s = 1 - 2 * area(Math.sqrt(x)); term = 2 * phi(Math.sqrt(x)) * Math.sqrt(x); k = 1; } else { s = Math.exp(-x / 2); term = s * x / 2; k = 2; } for (; k < v; k += 2) { s += term; term *= x / (k + 2); } return s; };
  const chiStar = (v, tail) => solve(x => chiTail(v, x) - tail, 0, 200);
  const zStar = tail => solve(z => 0.5 - area(z) - tail, 0, 6);
  /* 분수 → 소수. 순환마디는 […] 로 묶어 돌려줌 */
  const decimal = (p, q) => { let r = p % q, s = ''; const seen = {}; while (r && !(r in seen)) { seen[r] = s.length; r *= 10; s += Math.floor(r / q); r %= q; } return r ? { pre: s.slice(0, seen[r]), rep: s.slice(seen[r]) } : { pre: s, rep: '' }; };

  /* ---------- 계산해서 만드는 표 / tables ---------- */
  const A = L('각', 'Angle'), TAIL = [0.1, 0.05, 0.025, 0.01, 0.005];
  const PI = (n, d) => { const g = MS.gcd(n, d); n /= g; d /= g; return n === 0 ? '0' : d === 1 ? (n === 1 ? '' : n) + 'π' : '{' + (n === 1 ? '' : n) + 'π|' + d + '}'; };
  const EX = { 0: '0', 30: '{1|2}', 45: '{√(2)|2}', 60: '{√(3)|2}', 90: '1' }, TN = { 0: '0', 30: '{√(3)|3}', 45: '1', 60: '√(3)' };
  const ROUND = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
  const ref = d => { const m = d % 180; return m > 90 ? 180 - m : m; }, sg = (v, s) => (s === '0' ? s : (v < 0 ? '−' : '') + s);
  const sinX = d => sg(Math.sin(d * Math.PI / 180), EX[ref(d)]), cosX = d => sg(Math.cos(d * Math.PI / 180), EX[90 - ref(d)]), tanX = d => (d % 180 === 90 ? '—' : sg(Math.tan(d * Math.PI / 180), TN[ref(d)]));
  const TABLES = {
    squares: () => tab(['n', 'n^2', 'n^3', '√(n)', '³√(n)'].map(N), R(1, 50).map(n => [N(n), N(comma(n * n)), N(comma(n ** 3)), fix(Math.sqrt(n), 3), fix(Math.cbrt(n), 3)]), 1),
    powers: () => tab([L('밑 \\ 지수', 'Base \\ exponent'), ...R(1, 8).map(N)], R(2, 10).map(b => [N(b), ...R(1, 8).map(k => N(comma(b ** k)))])),
    fracdec: () => tab([L('분수', 'Fraction'), L('소수', 'Decimal'), L('백분율', 'Percent'), L('종류', 'Type')], [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [1, 6], [5, 6], [1, 7], [1, 8], [3, 8], [5, 8], [7, 8], [1, 9], [1, 10], [1, 11], [1, 12], [1, 13], [1, 15], [1, 16], [1, 20], [1, 25], [1, 40], [1, 50]].map(([p, q]) => { const d = decimal(p, q), v = 100 * p / q; return [N('{' + p + '|' + q + '}'), N('0.' + (d.rep ? d.pre + d.rep.repeat(Math.max(2, Math.ceil(3 / d.rep.length))) + '…' : d.pre)), N(d.rep ? '≈ ' + v.toFixed(1) + '%' : v + '%'), d.rep ? L('순환마디 ' + d.rep, 'repeats ' + d.rep) : L('유한소수', 'terminating')]; })),
    pascal: () => tab([N('n \\ r'), ...R(0, 12).map(N)], R(0, 12).map(n => [N(n), ...R(0, 12).map(r => N(r > n ? '' : nCr(n, r)))])),
    factorials: () => tab([N('n'), N('n!'), N('n'), N('n!')], R(0, 6).map(n => [N(n), N(comma(fact(n))), N(n + 7), N(comma(fact(n + 7)))])),
    logs: () => tab([N('a'), ...R(0, 9).map(N)], R(10, 99).map(n => [fix(n / 10, 1), ...R(0, 9).map(k => fix(Math.log10(n / 10 + k / 100), 4))]), 1),
    evalues: () => tab(['x', 'e^x', 'e^(−x)', 'ln x'].map(N), [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 7, 8, 9, 10].map(x => [N(x), N(Math.exp(x) > 999 ? comma(Math.round(Math.exp(x))) : Math.exp(x).toFixed(4)), fix(Math.exp(-x), x > 6 ? 6 : 4), x ? fix(Math.log(x), 4) : N('—')]), 1),
    trig: () => { const f = v => fix(v, 4), r = d => { const x = d * Math.PI / 180; return [N(d + '°'), f(Math.sin(x)), f(Math.cos(x)), d === 90 ? N('—') : f(Math.tan(x))]; }, h = [A, N('sin'), N('cos'), N('tan')]; return tab(h, R(0, 90).map(r), 1); },
    around: () => tab([A, L('라디안', 'Radians'), N('sin'), N('cos'), N('tan')], ROUND.concat(360).map(d => [N(d + '°'), N(PI(d, 180)), N(sinX(d)), N(cosX(d)), N(tanX(d))]), 1),
    polygons: () => tab([L('정다각형', 'Regular polygon'), L('내각의 합', 'Sum of angles'), L('한 내각', 'One interior'), L('한 외각', 'One exterior'), L('대각선', 'Diagonals')], [[3, '삼', 'triangle'], [4, '사', 'square'], [5, '오', 'pentagon'], [6, '육', 'hexagon'], [7, '칠', 'heptagon'], [8, '팔', 'octagon'], [9, '구', 'nonagon'], [10, '십', 'decagon'], [12, '십이', 'dodecagon'], [15, '십오', '15-gon'], [18, '십팔', '18-gon'], [20, '이십', '20-gon']].map(([n, k, e]) => { const v = x => N((x % 1 ? '≈ ' + x.toFixed(1) : x) + '°'); return [L('정' + k + '각형', e), N(comma(180 * (n - 2)) + '°'), v(180 - 360 / n), v(360 / n), N(n * (n - 3) / 2)]; })),
    triples: () => { const r = []; for (let m = 2; m < 10; m++) for (let n = 1; n < m; n++) if ((m - n) % 2 && MS.gcd(m, n) === 1 && m * m + n * n < 100) r.push([m * m - n * n, 2 * m * n].sort((x, y) => x - y).concat(m * m + n * n)); r.sort((x, y) => x[2] - y[2] || x[0] - y[0]); const h = ['a', 'b', 'c'].map(N); return tab([...h, ...h], R(0, Math.ceil(r.length / 2) - 1).map(i => [...r[i], ...(r[i + Math.ceil(r.length / 2)] || ['', '', ''])].map(N))); },
    normal: () => tab([N('z'), ...R(0, 9).map(N)], R(0, 30).map(n => [fix(n / 10, 1), ...R(0, 9).map(k => fix(area(n / 10 + k / 100), 4))]), 1),
    zstar: () => tab([L('신뢰도', 'Confidence'), N('80%'), N('90%'), N('95%'), N('98%'), N('99%')], [[N('z*'), ...TAIL.map(p => fix(zStar(p), 3))]]),
    ttable: () => tab([L('자유도', 'df'), ...TAIL.map(p => N(p + ' (' + Math.round(100 - 200 * p) + '%)'))], [...R(1, 30), 40, 50, 60, 80, 100].map(v => [N(v), ...TAIL.map(p => fix(tStar(v, p), 3))]).concat([[N('∞ (z*)'), ...TAIL.map(p => fix(zStar(p), 3))]]), 1),
    chitable: () => tab([L('자유도', 'df'), ...TAIL.map(N)], R(1, 20).map(v => [N(v), ...TAIL.map(p => { const x = chiStar(v, p); return fix(x, x < 10 ? 3 : 2); })]), 1),
    binom: n => { n = +n; const ps = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5]; return tab([N('k \\ p'), ...ps.map(N)], R(0, n).map(k => [N(k), ...ps.map(p => fix(nCr(n, k) * p ** k * (1 - p) ** (n - k), 4))])); },
    poisson: () => { const ms = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5]; return tab([N('k \\ m'), ...ms.map(N)], R(0, 10).map(k => [N(k), ...ms.map(m => fix(m ** k * Math.exp(-m) / fact(k), 4))])); },
    dice: () => tab([L('합', 'Sum'), ...R(2, 12).map(N)], [[L('경우의 수', 'Ways'), ...R(2, 12).map(s => N(6 - Math.abs(s - 7)))], [L('확률', 'Probability'), ...R(2, 12).map(s => N(MS.frac(6 - Math.abs(s - 7), 36)))]]),
    /* n! 가지 순서를 모두 세어 구함. 계산법은 tests/test.mjs 에 */
    spearman: () => tab([N('n'), L('5%, 한쪽', '5%, one-tailed'), L('5%, 양쪽', '5%, two-tailed')], [[4, '1.000', '—'], [5, '0.900', '1.000'], [6, '0.829', '0.886'], [7, '0.714', '0.786'], [8, '0.643', '0.738'], [9, '0.600', '0.700'], [10, '0.564', '0.648']].map(r => r.map(N))),
    growth: () => tab([L('햇수', 'Years'), ...[1, 2, 3, 4, 5, 6, 8, 10].map(r => N(r + '%'))], [1, 2, 3, 4, 5, 10, 15, 20, 25, 30].map(n => [N(n), ...[1, 2, 3, 4, 5, 6, 8, 10].map(r => fix((1 + r / 100) ** n, 3))])),
    planets: () => tab([L('행성', 'Planet'), L('거리 a', 'Distance a'), L('주기 T (년)', 'Period T (years)'), N('a^3'), N('T^2'), N('log a'), N('log T')], [['수성', 'Mercury', 0.387, 0.241], ['금성', 'Venus', 0.723, 0.615], ['지구', 'Earth', 1, 1], ['화성', 'Mars', 1.52, 1.88], ['목성', 'Jupiter', 5.2, 11.9], ['토성', 'Saturn', 9.57, 29.4], ['천왕성', 'Uranus', 19.17, 83.7], ['해왕성', 'Neptune', 30.18, 163.7]].map(([k, e, d, T]) => { const g = v => N(v > 999 ? comma(Math.round(v)) : +v.toPrecision(3)); return [L(k, e), N(d), N(T), g(d ** 3), g(T * T), fix(Math.log10(d), 2), fix(Math.log10(T), 2)]; })),
    popcanada: () => { const p = [[1901, 5371315], [1911, 7206643], [1921, 8787949], [1931, 10376786], [1941, 11506655], [1951, 14009429], [1961, 18238247], [1971, 21962032], [1981, 24819915], [1991, 28037420], [2001, 31019020], [2011, 34482779]]; return tab([L('해', 'Year'), L('인구 (백만 명)', 'Population (millions)'), L('10년 동안 늘어난 수 (백만 명)', 'Growth in 10 years (millions)'), L('10년 동안의 비', 'Ratio over 10 years')], p.map(([y, n], i) => [N(y), fix(n / 1e6, 2), i ? fix((n - p[i - 1][1]) / 1e6, 2) : N('—'), i ? fix(n / p[i - 1][1], 3) : N('—')])); }
  };

  /* 단위원 그림: 특수각의 점과 좌표 */
  const circle = () => { const v = V(50, 50, 260, 260, [-1, 1, -1, 1], 1); return S(360, v.ln([-1.06, 0], [1.06, 0], '#7a86a3', 2), v.ln([0, -1.06], [0, 1.06], '#7a86a3', 2), v.ci([0, 0], 1, 'none'), ROUND.map(d => { const x = Math.cos(d * Math.PI / 180), y = Math.sin(d * Math.PI / 180), m = 0.72; return v.ln([0, 0], [x, y], '#cdd6ee', 1.5) + o(v.X(x), v.Y(y), 4.5, d % 90 ? '#ffb020' : '#e03a4e') + t(v.X(x * 1.17), v.Y(y * 1.15) + 5, d + '°', 14, '#1f5fe0') + (d % 90 ? t(v.X(x * m), v.Y(y * m) + 8, PI(d, 180), 12, '#b34700').replace(/<text /g, '<text paint-order="stroke" stroke="#fff" stroke-width="4" ') : ''); }).join('')); };

  /* ---------- 도구: 수를 넣으면 답이 나옴 / tools ---------- */
  const num = s => { s = String(s).trim().replace(/[−–]/g, '-').replace(/,/g, ''); return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? +s : NaN; };
  const show = f => f.map(([p, k]) => p + (k > 1 ? '^' + k : '')).join(' × ');
  const bell = z => MS.moreFig('be;' + (z < 0 ? z.toFixed(2) + ';0' : '0;' + z.toFixed(2)), 'en');
  const TOOLS = {
    primes: { ask: L('자연수를 넣어 보세요 (2부터 999999)', 'Type a whole number (2 to 999999)'), first: 360,
      ok: n => Number.isInteger(n) && n > 1 && n < 1e6,
      out: (n, H) => { const f = factor(n), d = []; for (let i = 1; i * i <= n; i++) if (n % i === 0) { d.push(i); if (i * i !== n) d.push(n / i); } d.sort((x, y) => x - y); return '<b class="big">' + H.fmt(n + (d.length === 2 ? '' : ' = ' + show(f))) + '</b><p>' + (d.length === 2 ? H.T('소수예요. 약수는 1과 ' + n + '뿐이에요.', 'This is a prime. Its only factors are 1 and ' + n + '.') : H.T('약수 ' + d.length + '개: ', d.length + ' factors: ') + d.slice(0, 40).join(', ') + (d.length > 40 ? ', …' : '')) + '</p>'; },
      more: H => '<p class="muted small">' + H.T('1부터 400까지예요. 색칠한 수가 소수이고, 누르면 소인수분해가 나와요.', '1 to 400. Coloured numbers are prime. Tap any number to factor it.') + '</p><div class="pgrid">' + R(1, 400).map(n => '<button data-n="' + n + '"' + (n > 1 && factor(n)[0][0] === n ? ' class="pr"' : '') + (n === 1 ? ' disabled' : '') + '>' + n + '</button>').join('') + '</div>' },
    trigtool: { ask: L('각을 넣어 보세요 (도)', 'Type an angle (degrees)'), first: 35, ok: x => Math.abs(x) <= 3600,
      out: (x, H) => { const r = x * Math.PI / 180, z = v => (Math.abs(v) < 5e-5 ? 0 : v).toFixed(4).replace('-', '−'), flat = Math.abs(Math.cos(r)) < 1e-9; return '<b class="big">' + H.fmt('sin ' + x + '° = ' + z(Math.sin(r)) + ',  cos ' + x + '° = ' + z(Math.cos(r)) + ',  tan ' + x + '° = ') + (flat ? H.T('없음', 'undefined') : z(Math.tan(r))) + '</b><p>' + H.T('라디안으로는 ', 'In radians: ') + z(r) + '</p>'; } },
    logtool: { ask: L('양수를 넣어 보세요', 'Type a positive number'), first: 345, ok: x => x > 0 && x < 1e15,
      out: (x, H) => { const z = v => v.toFixed(4).replace('-', '−'); let e = Math.floor(Math.log10(x)), m = +(x / 10 ** e).toPrecision(12); if (m >= 10) { m /= 10; e++; } return '<b class="big">' + H.fmt('log ' + x + ' ≈ ' + z(Math.log10(x)) + ',  ln ' + x + ' ≈ ' + z(Math.log(x))) + '</b><p>' + H.fmt(x + ' = ' + +m.toPrecision(6) + ' × 10^(' + e + ')').replace('-', '−') + '</p>'; } },
    normaltool: { ask: L('z 값을 넣어 보세요 (−4부터 4)', 'Type a z-value (−4 to 4)'), first: 1.96, ok: z => Math.abs(z) <= 4,
      out: (z, H) => { const v = area(z), q = x => x.toFixed(4), s = String(z).replace('-', '−'); return '<div class="nbell">' + bell(z) + '</div><b class="big">' + H.fmt(z < 0 ? 'P(' + s + ' ≤ Z ≤ 0) = ' + q(-v) : 'P(0 ≤ Z ≤ ' + s + ') = ' + q(v)) + '</b><p>P(Z ≤ ' + s + ') = ' + q(0.5 + v) + ', P(Z ≥ ' + s + ') = ' + q(0.5 - v) + '</p>'; } }
  };
  const tool = (k, H) => { const d = TOOLS[k]; return '<div class="rtool" data-tool="' + k + '"><label>' + H.P(d.ask) + ' <input inputmode="' + (k === 'primes' ? 'numeric' : 'text') + '" maxlength="14" value="' + d.first + '"></label><div class="rout" aria-live="polite">' + d.out(d.first, H) + '</div>' + (d.more ? d.more(H) : '') + '</div>'; };
  /* 화면보다 넓은 표에는 밀어 보라는 말을 붙임 */
  const on = (root, H) => { root.querySelectorAll('.rt').forEach(b => { if (b.scrollWidth > b.clientWidth + 4) b.insertAdjacentHTML('beforebegin', '<p class="swipe">👉 ' + H.T('옆으로 밀면 나머지가 보여요.', 'Swipe sideways to see the rest.') + '</p>'); }); root.querySelectorAll('[data-tool]').forEach(b => {
    const d = TOOLS[b.dataset.tool], i = b.querySelector('input'), out = b.querySelector('.rout');
    const run = () => { const v = num(i.value); out.innerHTML = i.value.trim() && d.ok(v) ? d.out(v, H) : '<p class="muted">' + H.P(d.ask) + '</p>'; };
    i.oninput = run;
    b.addEventListener('click', e => { const c = e.target.closest('[data-n]'); if (c) { i.value = c.dataset.n; run(); out.scrollIntoView({ block: 'nearest' }); } });
  }) };

  /* ---------- 읽기 / parse ---------- */
  const sheets = [];
  for (const [, text] of G.REF || []) { let s = null, tb = null;
    text.split('\n').forEach(x => { x = x.trim(); if (!x) return; const fail = m => { throw new Error('ref: ' + (s && s.id) + ' ' + m + ' ' + x.slice(0, 70)); }, c = x[0], v = x.slice(1).trim();
      if (c === '@') { const p = v.split(' | '); if (p.length !== 3) fail('제목'); s = { id: p[0], emo: p[1], name: two(p[2]), at: [], parts: [] }; tb = null; if (sheets.some(y => y.id === s.id)) fail('두 번'); sheets.push(s); return; }
      if (!s) fail('시작'); const add = (k, d) => { s.parts.push({ k, t: d }); tb = null; };
      if (c === '=') v.split(' ').forEach(p => { const [u, n] = p.split(':'); n.split(',').forEach(i => { const w = u + '/' + (i - 1); if (!s.at.includes(w)) s.at.push(w); }); });
      else if (c === '>') add('how', two(v)); else if (c === '!') add('note', two(v)); else if (c === '#') add('sub', two(v));
      else if (c === '|') s.parts.push(tb = tab(cells(x), []));
      else if (c === '-') { const r = cells(x); if (!tb) fail('머리줄 없음'); if (r.length !== tb.head.length) fail('칸 수 ' + r.length); tb.rows.push(r); }
      else if (c === '*') { const k = v.split(' ')[0], rest = v.slice(k.length + 1); tb = null; if (k === 'fig') s.parts.push({ k, fig: rest }); else if (k === 'unitcircle') s.parts.push({ k }); else if (TOOLS[k]) s.parts.push({ k: 'tool', tool: k }); else if (TABLES[k]) { let made; s.parts.push({ k: 'made', get: () => made || (made = TABLES[k](rest)) }); } else fail('모양'); }
      else fail('모르는 줄'); }); }
  const sheet = id => sheets.find(x => x.id === id);
  /* 자료실 첫 화면의 차례: 갈래 → 작은 묶음 → 자료 (배우는 차례대로). 새 자료는 여기에도 넣음 */
  const SHELVES = [
    ['🔢', L('수와 식', 'Numbers and algebra'), L('수·식', 'Algebra'), [
      [L('수와 계산', 'Numbers'), 'prime divis signs fracdec squares surd consts'],
      [L('지수와 식', 'Exponents and expressions'), 'explaw powers words wordprob identity polydiv'],
      [L('수열, 집합, 복소수, 행렬', 'Sequences, sets, complex numbers, matrices'), 'seqform setlogic complex matrix graphth']]],
    ['📈', L('함수와 방정식', 'Functions and equations'), L('함수', 'Functions'), [
      [L('방정식과 부등식', 'Equations and inequalities'), 'eqrules systems quadeq'],
      [L('함수와 그래프', 'Functions and graphs'), 'linear quadfun parent transform funclaw polyrat'],
      [L('로그와 지수', 'Logs and exponentials'), 'loglaw logtable logscale evalues'],
      [L('실제 자료와 모형', 'Real data and models'), 'models popcanada planetdata']]],
    ['📐', L('도형과 삼각비', 'Geometry and trigonometry'), L('도형', 'Geometry'), [
      [L('각과 삼각형', 'Angles and triangles'), 'angles congru centres similar pythag'],
      [L('평면도형과 원', 'Plane figures and circles'), 'polygons quads areas circle'],
      [L('입체도형과 공간', 'Solids and space'), 'polyhedra solids space'],
      [L('삼각비와 삼각함수', 'Trigonometry'), 'trig exact triglaw trigid'],
      [L('좌표와 벡터', 'Coordinates and vectors'), 'coord conics vector space3d polar voronoi']]],
    ['🎢', L('미적분', 'Calculus'), L('미적분', 'Calculus'), [
      [L('극한과 미분', 'Limits and derivatives'), 'limits deriv curve'],
      [L('적분', 'Integrals'), 'integral areavol numeric'],
      [L('급수와 미분방정식', 'Series and differential equations'), 'converge taylor diffeq']]],
    ['🎲', L('확률과 통계', 'Probability and statistics'), L('통계', 'Statistics'), [
      [L('경우의 수와 확률', 'Counting and probability'), 'counting pascal problaw markov'],
      [L('자료 정리', 'Describing data'), 'describe sampling regress'],
      [L('추정과 검정', 'Estimating and testing'), 'zstar testflow'],
      [L('확률분포와 통계표', 'Distributions and tables'), 'dists normal binomtab poisson ttable chitable spearman']]],
    ['🧰', L('돈, 단위, 기호', 'Money, units and symbols'), L('생활', 'Everyday'), [
      [L('돈', 'Money'), 'tax finance'],
      [L('단위와 기호', 'Units and symbols'), 'units symbols greek']]]
  ].map(([emo, name, short, groups]) => ({ emo, name, short, groups: groups.map(([n, ids]) => ({ name: n, ids: ids.split(' ') })) }));
  /* 이 자료를 쓰는 학년: 1~6 은 중1~고3, 8 은 AP·IB */
  const grades = s => s.grades || (s.grades = [...new Set(s.at.map(x => MS.units.find(u => u.id === x.split('/')[0]).grade))].sort());
  /* H: { T, P, fmt, lang } 은 app.js 에서 */
  const html = (sh, H) => { const { T, fmt } = H, pic = f => MS.keyRun(f, H.lang);
    return sh.parts.map(p => { if (p.k === 'made') p = p.get(); return p.k === 'how' ? '<p class="how">👀 ' + fmt(p.t) + '</p>' : p.k === 'note' ? '<p class="rnote">⚠️ ' + fmt(p.t) + '</p>' : p.k === 'sub' ? '<h5>' + fmt(p.t) + '</h5>' : p.k === 'fig' ? MS.moreFig(p.fig, H.lang) : p.k === 'unitcircle' ? pic(circle) : p.k === 'tool' ? tool(p.tool, H) :
      '<div class="rt' + (p.head.length > 3 ? ' many' : '') + (p.big && p.rows.length > 20 ? ' tall' : '') + '" tabindex="0" role="group" aria-label="' + T('표', 'Table') + '"><table><thead><tr>' + p.head.map(c => '<th scope="col">' + fmt(c) + '</th>').join('') + '</tr></thead><tbody>' + p.rows.map(r => '<tr>' + r.map((c, i) => (i ? '<td>' + fmt(c) + '</td>' : '<th scope="row">' + fmt(c) + '</th>')).join('') + '</tr>').join('') + '</tbody></table></div>'; }).join('').replace(/∣/g, '|'); };
  /* 찾기에 쓸 글: 제목, 두 언어의 모든 글 */
  const words = s => s.words || (s.words = JSON.stringify([s.id, s.name, [...new Set(s.at.map(x => x.split('/')[0]))].map(id => MS.units.find(u => u.id === id).title), s.parts.filter(p => p.k !== 'made')]).toLowerCase());
  MS.ref = { sheets, sheet, SHELVES, grades, html, on, words, TABLES, TOOLS, circle, calc: { area, tStar, chiStar, zStar, chiTail }, of: (id, tops) => sheets.filter(x => tops.some(i => x.at.includes(id + '/' + i))) };
})(typeof window !== 'undefined' ? window : globalThis);
