/* 문제 종류 확장: 각 단원·수준마다 서로 다른 문제가 100개 이상 나오도록 / extra variants */
(function (G) {
  const MS = G.MS, { int, nz, pick, frac, poly, root, L, mc, gcd } = MS;
  const N = (ko, en, v, ex, unit = '') => mc(L(ko, en), v + unit, [v + 1, v - 1, v + 2, -v, v * 2, v + 3, v - 2].map(x => x + unit), L(ex, ex));
  const R = (ko, en, n, d, ex) => mc(L(ko, en), frac(n, d), [frac(n + 1, d), frac(d - n, d), frac(n, d + 1), frac(n + 1, d + 1), frac(n + 2, d + 2), frac(2 * n, d + 1), frac(n + 3, d)], L(ex, ex));
  const S = (ko, en, ok, wrongs, ex) => mc(L(ko, en), ok, wrongs, L(ex, ex));
  const fact = n => (n <= 1 ? 1 : n * fact(n - 1)), C = (n, r) => fact(n) / fact(r) / fact(n - r);
  const sg = v => (v < 0 ? ' - ' + -v : ' + ' + v);
  const pk = m => pick([2, 3, 5, 6, 7, 10, 11].filter(x => x !== m));
  const X = {};

  X['g2u1.1'] = () => { let s; do s = String(int(10, 999)); while (/^(\d)\1+$/.test(s) || (s.length === 2 && s[0] === s[1])); const t = s.repeat(3); return S('순환소수 0.' + t + '… 의 순환마디는?', 'What is the repetend of 0.' + t + '…?', s, [s + s[0], s.slice(1), s.split('').reverse().join('') === s ? s + '0' : s.split('').reverse().join(''), t, s[0]], '되풀이되는 가장 짧은 부분 / shortest repeating block: ' + s); };
  const nth = mixed => () => { let s; do s = String(int(102, 987)); while (new Set(s).size < 2); const n = int(20, 90), a = mixed ? int(1, 9) : null, v = Number(s[(n - (mixed ? 2 : 1)) % 3]); const shown = mixed ? '0.' + a + s + s + s + '…' : '0.' + s + s + s + '…'; return S('순환소수 ' + shown + ' (순환마디 ' + s + ') 의 소수점 아래 ' + n + '번째 자리 숫자는?', 'Repetend ' + s + ' in ' + shown + '. What is decimal digit number ' + n + '?', String(v), [String((v + 1) % 10), String((v + 9) % 10), String((v + 2) % 10), String((v + 5) % 10)], (mixed ? '(' + n + ' − 1)' : n) + ' ÷ 3 의 나머지를 이용 / use the remainder'); };
  X['g2u1.2'] = nth(false); X['g2u1.3'] = nth(true);
  X['g2u2.1'] = () => { const k = int(2, 9), j = int(2, 9), m = int(1, 6), n = int(2, 6), t = (c, e) => c + 'a^' + e; return S('계산하세요:  ' + t(k, m) + ' × ' + t(j, n), 'Simplify:  ' + t(k, m) + ' × ' + t(j, n), t(k * j, m + n), [t(k + j, m + n), t(k * j, m * n + 1), t(k * j, m + n + 1), t(k + j, m * n)], '계수는 곱, 지수는 합 / multiply coefficients, add exponents'); };
  X['g2u4.1'] = () => { const x = int(1, 15), d = int(1, 9), y = x + d, f = (a, b) => 'x = ' + a + ', y = ' + b; return S('연립방정식 y = x + ' + d + ',  x + y = ' + (x + y) + ' 의 해는?', 'Solve: y = x + ' + d + ',  x + y = ' + (x + y), f(x, y), [f(y, x), f(x + 1, y - 1), f(x - 1, y + 1), f(x, y + d)], '대입: 2x + ' + d + ' = ' + (x + y)); };
  X['g2u5.3'] = () => { const a = nz(-7, 7), k = nz(-9, 9), b = -a * k; return N('일차함수 y = ' + poly([a, 'x'], [b, '']) + ' 의 x절편과 y절편의 합은?', 'Sum of the x- and y-intercepts of y = ' + poly([a, 'x'], [b, '']) + '?', k + b, 'x절편 ' + k + ', y절편 ' + b); };
  X['g2u6.1'] = () => { const b = int(20, 80); return int(0, 1) ? N('AB = AC인 이등변삼각형에서 ∠B = ' + b + '° 일 때 ∠A의 크기는?', 'AB = AC and ∠B = ' + b + '°. Find ∠A.', 180 - 2 * b, '180° − 2×' + b + '°', '°') : N('AB = AC인 이등변삼각형에서 ∠B = ' + b + '° 일 때 꼭짓점 C의 외각의 크기는?', 'AB = AC and ∠B = ' + b + '°. Find the exterior angle at C.', 180 - b, '180° − ' + b + '°', '°'); };
  X['g2u6.2'] = () => { const a = int(10, 70) * 2 - (int(0, 1) ? 0 : 0), h = a / 2; return int(0, 1) ? N('점 I가 △ABC의 내심이고 ∠BIC = ' + (90 + h) + '° 일 때 ∠A는?', 'I is the incentre and ∠BIC = ' + (90 + h) + '°. Find ∠A.', a, '∠A = 2 × (∠BIC − 90°)', '°') : N('점 O가 예각삼각형 ABC의 외심이고 ∠BOC = ' + Math.min(a, 88) * 2 + '° 일 때 ∠A는?', 'O is the circumcentre of acute △ABC and ∠BOC = ' + Math.min(a, 88) * 2 + '°. Find ∠A.', Math.min(a, 88), '∠A = ∠BOC ÷ 2', '°'); };
  X['g2u6.3'] = () => { const a = int(3, 20), b = int(3, 20); return N('평행사변형 ABCD에서 AB = ' + a + ', BC = ' + b + ' 일 때 둘레의 길이는?', 'Parallelogram with AB = ' + a + ', BC = ' + b + '. Find the perimeter.', 2 * (a + b), '2 × (' + a + ' + ' + b + ')'); };
  X['g2u7.2'] = () => { const [m, n] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [4, 5]]), k = int(1, 20); return N('닮음비가 ' + m + ' : ' + n + ' 인 두 입체도형에서 작은 것의 부피가 ' + m ** 3 * k + '일 때 큰 것의 부피는?', 'Similar solids with ratio ' + m + ' : ' + n + '. The smaller volume is ' + m ** 3 * k + '. Find the larger.', n ** 3 * k, '부피비 / volume ratio ' + m ** 3 + ' : ' + n ** 3); };
  X['g2u7.3'] = () => { const k = int(3, 150); return N('점 G가 △ABC의 무게중심이고 △ABC의 넓이가 ' + 3 * k + '일 때 △GBC의 넓이는?', 'G is the centroid and area ABC = ' + 3 * k + '. Find area GBC.', k, '△GBC = △ABC ÷ 3'); };
  X['g2u8.1'] = () => { const a = int(2, 15), b = int(2, 15); return N('직각을 낀 두 변이 ' + a + ', ' + b + '인 직각삼각형의 빗변을 x라 할 때 x^2 의 값은?', 'Legs ' + a + ' and ' + b + ', hypotenuse x. Find x^2.', a * a + b * b, a + '² + ' + b + '²'); };
  X['g2u8.2'] = () => { const c = int(6, 25), a = int(2, c - 1); return N('빗변이 ' + c + ', 한 변이 ' + a + '인 직각삼각형의 나머지 한 변을 x라 할 때 x^2 의 값은?', 'Hypotenuse ' + c + ', one leg ' + a + ', other leg x. Find x^2.', c * c - a * a, c + '² − ' + a + '²'); };
  X['g2u8.3'] = () => { const a = int(3, 12), b = int(a, 14), c = int(b + 1, a + b - 1 > b ? a + b - 1 : b + 1), d = c * c - a * a - b * b; const K = [L('직각삼각형', 'Right'), L('예각삼각형', 'Acute'), L('둔각삼각형', 'Obtuse'), L('삼각형이 될 수 없다', 'Not a triangle')]; const i = c >= a + b ? 3 : d === 0 ? 0 : d < 0 ? 1 : 2; return mc(L('세 변이 ' + a + ', ' + b + ', ' + c + '인 삼각형은 어떤 삼각형일까요?', 'A triangle has sides ' + a + ', ' + b + ', ' + c + '. What kind is it?'), K[i], K.filter((_, j) => j !== i), L(c + '² 와 ' + a + '² + ' + b + '² 를 비교', 'Compare ' + c + '² with ' + a + '² + ' + b + '²')); };
  X['g2u9.1'] = () => { const n = int(10, 60), k = int(2, 7); return R('1부터 ' + n + '까지 적힌 카드에서 한 장을 뽑을 때 ' + k + '의 배수일 확률은?', 'Cards 1 to ' + n + '. Probability of drawing a multiple of ' + k + '?', Math.floor(n / k), n, '{' + Math.floor(n / k) + '|' + n + '}'); };
  X['g2u9.2'] = () => { const a = int(1, 6), b = int(1, 6), c = int(1, 6), d = int(1, 6); return R('A 주머니(빨강 ' + a + ', 흰 ' + b + '), B 주머니(빨강 ' + c + ', 흰 ' + d + ')에서 하나씩 꺼낼 때 둘 다 빨강일 확률은?', 'Bag A: ' + a + ' red, ' + b + ' white. Bag B: ' + c + ' red, ' + d + ' white. One from each: both red?', a * c, (a + b) * (c + d), '{' + a + '|' + (a + b) + '} × {' + c + '|' + (c + d) + '}'); };
  X['g2u9.3'] = () => { const a = int(1, 6), b = int(1, 6), c = int(1, 6), d = int(1, 6), t = (a + b) * (c + d); return R('A 주머니(빨강 ' + a + ', 흰 ' + b + '), B 주머니(빨강 ' + c + ', 흰 ' + d + ')에서 하나씩 꺼낼 때 적어도 하나가 빨강일 확률은?', 'Bag A: ' + a + ' red, ' + b + ' white. Bag B: ' + c + ' red, ' + d + ' white. At least one red?', t - b * d, t, '1 − (둘 다 흰 공 / both white)'); };

  X['g3u1.1'] = () => { const a = int(2, 15), b = int(2, 15); return N('√(' + a + '^2) + √((-' + b + ')^2) 의 값은?', 'Value of √(' + a + '^2) + √((-' + b + ')^2)?', a + b, '√(a²) = |a|'); };
  X['g3u1.2'] = () => { const m = pick([2, 3, 5, 7]), a = int(2, 9), b = int(2, 9), c = int(1, 9), v = a + b - c, f = k => (k === 0 ? '0' : (k === 1 ? '' : k === -1 ? '-' : k) + '√(' + m + ')'); const e = a + '√(' + m + ') + ' + b + '√(' + m + ') - ' + c + '√(' + m + ')'; return S('계산하세요:  ' + e, 'Simplify:  ' + e, f(v), [f(a + b + c), f(v + 1), f(v - 1), (v || 2) + '√(' + pk(m) + ')'], '근호 안이 같으면 계수끼리 / combine coefficients'); };
  X['g3u1.3'] = () => { const b = pick([2, 3, 5, 6, 7, 10, 11]), a = int(1, 20); const f = (n, d) => { const g = gcd(n, d), p = n / g, q = d / g, t = (p === 1 ? '' : p) + '√(' + b + ')'; return q === 1 ? t : '{' + (p === 1 ? '' : p) + '√(' + b + ')|' + q + '}'; }; return S('{' + a + '|√(' + b + ')} 의 분모를 유리화하면?', 'Rationalize {' + a + '|√(' + b + ')}.', f(a, b), [f(a, b + 1), f(a + 1, b), f(a * b, 1), f(1, a * b)], '분자, 분모에 √' + b + ' / multiply by √' + b); };
  X['g3u3.1'] = () => { const k = int(2, 5), a = nz(-9, 9), b = nz(-9, 9), f = (p, q) => 'x = ' + p + ', x = ' + q, e = '(' + poly([k, 'x'], [-a, '']) + ')(' + poly([1, 'x'], [-b, '']) + ') = 0'; return S('이차방정식 ' + e + ' 의 해는?', 'Solve ' + e + '.', f(frac(a, k), b), [f(frac(-a, k), b), f(frac(a, k), -b), f(a, b), f(frac(k, a), b)], '각 인수 = 0 / set each factor to 0'); };
  X['g3u3.2'] = () => { const a = nz(-12, 12), b = nz(-12, 12), e = poly([1, 'x^2'], [-(a + b), 'x'], [a * b, '']) + ' = 0', m = int(0, 1); return N('이차방정식 ' + e + ' 의 두 근의 ' + (m ? '곱' : '합') + '은?', (m ? 'Product' : 'Sum') + ' of the roots of ' + e + '?', m ? a * b : a + b, '근: ' + a + ', ' + b); };
  X['g3u3.3'] = () => { const w = int(3, 20), d = int(1, 9); return N('가로가 세로보다 ' + d + ' 긴 직사각형의 넓이가 ' + w * (w + d) + '일 때 세로의 길이는?', 'A rectangle is ' + d + ' longer than it is wide and has area ' + w * (w + d) + '. Find the width.', w, 'x(x+' + d + ') = ' + w * (w + d)); };
  X['g3u5.1'] = () => { const a = int(1, 9) * 2, b = int(1, 9) * 2, c = int(1, 9); return N(a + ' sin 30° + ' + b + ' cos 60° + ' + c + ' tan 45° 의 값은?', 'Value of ' + a + ' sin 30° + ' + b + ' cos 60° + ' + c + ' tan 45°?', a / 2 + b / 2 + c, 'sin30° = cos60° = ½, tan45° = 1'); };
  X['g3u5.2'] = () => { const [o, a, h] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), k = int(2, 15), m = int(0, 1); return N('∠B = 90°, AC = ' + h * k + ', ' + (m ? 'sin' : 'cos') + ' A = {' + (m ? o : a) + '|' + h + '} 일 때 ' + (m ? 'BC' : 'AB') + '의 길이는?', '∠B = 90°, AC = ' + h * k + ', ' + (m ? 'sin' : 'cos') + ' A = {' + (m ? o : a) + '|' + h + '}. Find ' + (m ? 'BC' : 'AB') + '.', (m ? o : a) * k, '빗변 × 삼각비 / hypotenuse × ratio'); };
  X['g3u5.3'] = () => { const a = int(2, 14) * 2, b = int(2, 14) * 2, [g, m] = pick([[30, 1], [45, 2], [60, 3], [120, 3], [135, 2], [150, 1]]), k = a * b / 4, f = (mm, kk) => (mm === 1 ? String(kk) : root(mm, kk)); return S('두 변이 ' + a + ', ' + b + '이고 끼인각이 ' + g + '°인 삼각형의 넓이는?', 'Sides ' + a + ' and ' + b + ' with included angle ' + g + '°. Area?', f(m, k), [f(m, 2 * k), f(1, a * b), f(m === 2 ? 3 : 2, k), f(m === 1 ? 3 : 1, k)], '½ab sin (' + (g > 90 ? '180° − ' + g + '°' : g + '°') + ')'); };
  X['g3u6.1'] = () => { if (int(0, 1)) { const a = int(15, 75); return N('AB가 원의 지름이고 C가 원 위의 점일 때, ∠CAB = ' + a + '°이면 ∠CBA는?', 'AB is a diameter, C is on the circle and ∠CAB = ' + a + '°. Find ∠CBA.', 90 - a, '∠C = 90°', '°'); } const a = int(20, 85); return N('어떤 호에 대한 원주각이 ' + a + '°일 때 그 호의 중심각은?', 'The inscribed angle on an arc is ' + a + '°. Find the central angle.', 2 * a, '2 × ' + a + '°', '°'); };
  X['g3u6.2'] = () => { const h = int(2, 15), d = int(2, 15); return N('원의 중심에서 거리가 ' + d + '인 현의 길이가 ' + 2 * h + '일 때, 반지름의 제곱은?', 'A chord of length ' + 2 * h + ' is ' + d + ' from the centre. Find the radius squared.', h * h + d * d, 'r² = ' + h + '² + ' + d + '²'); };

  X['h1u1.3'] = () => { const s = int(2, 14), p = nz(-12, 12); return N('a - b = ' + s + ', ab = ' + p + ' 일 때 a^2 + b^2 의 값은?', 'If a - b = ' + s + ' and ab = ' + p + ', find a^2 + b^2.', s * s + 2 * p, '(a−b)² + 2ab'); };
  X['h1u2.2'] = () => { const a = nz(-9, 9), b = nz(-9, 9), e = poly([1, 'x^2'], [-(a + b), 'x'], [a * b, '']); return N(e + ' = 0 의 두 근 α, β에 대하여 (α+1)(β+1)의 값은?', 'For roots α, β of ' + e + ' = 0, find (α+1)(β+1).', (a + 1) * (b + 1), 'αβ + (α+β) + 1'); };
  X['h1u2.3'] = () => { const a = int(-15, 10), w = int(2, 15), b = a + w, e = poly([1, 'x^2'], [-(a + b), 'x'], [a * b, '']); return N('부등식 ' + e + ' ≤ 0 을 만족시키는 정수 x의 개수는?', 'How many integers satisfy ' + e + ' ≤ 0?', w + 1, a + ' ≤ x ≤ ' + b); };
  X['h1u3.1'] = () => { const a = int(2, 8), b = int(2, 8), c = int(2, 8); return N('윗옷 ' + a + '벌, 바지 ' + b + '벌, 신발 ' + c + '켤레를 하나씩 골라 입는 경우의 수는?', a + ' tops, ' + b + ' trousers, ' + c + ' pairs of shoes. How many outfits?', a * b * c, a + '×' + b + '×' + c); };
  X['h1u3.2'] = () => { const m = int(4, 12), w = int(3, 16); return N('남학생 ' + m + '명 중 2명, 여학생 ' + w + '명 중 1명을 뽑는 경우의 수는?', 'Choose 2 of ' + m + ' boys and 1 of ' + w + ' girls. How many ways?', C(m, 2) * w, m + 'C2 × ' + w); };
  X['h1u3.3'] = () => { const a = int(2, 13), b = int(2, 13); return N('A→B 길이 ' + a + '개, B→C 길이 ' + b + '개입니다. A에서 C까지 갔다가 지난 길을 쓰지 않고 돌아오는 경우의 수는?', a + ' roads A→B and ' + b + ' roads B→C. Go A→C and return without reusing a road. How many ways?', a * b * (a - 1) * (b - 1), a + '×' + b + '×' + (b - 1) + '×' + (a - 1)); };
  X['h1u6.2'] = () => { const c = int(2, 9), a = c + int(3, 15), b = c + int(3, 15), o = int(2, 12), u = a + b - c + o; return N('n(U) = ' + u + ', n(A) = ' + a + ', n(B) = ' + b + ', n(A∩B) = ' + c + ' 일 때, A와 B 어디에도 속하지 않는 원소의 개수는?', 'n(U) = ' + u + ', n(A) = ' + a + ', n(B) = ' + b + ', n(A∩B) = ' + c + '. How many are in neither A nor B?', o, u + ' − (' + a + ' + ' + b + ' − ' + c + ')'); };
  X['h1u6.3'] = () => { const a = int(-80, 80); return N('명제 "x > ' + a + ' 이면 x > k 이다"가 참이 되도록 하는 정수 k의 최댓값은?', 'Largest integer k such that “if x > ' + a + ' then x > k” is true?', a, '{x | x > ' + a + '} ⊂ {x | x > k}'); };

  X['h2u1.1'] = () => { const a = pick([2, 3, 5]), b = pick([2, 3, 5]), m = int(1, 5), n = int(1, 4); return N('log_' + a + ' ' + a ** m + ' + log_' + b + ' ' + b ** n + ' 의 값은?', 'Value of log_' + a + ' ' + a ** m + ' + log_' + b + ' ' + b ** n + '?', m + n, m + ' + ' + n); };
  X['h2u1.2'] = () => { const a = pick([2, 3, 5, 7]), k = int(2, 5), m = int(1, 3), n = int(1, 5); return N(k + ' log_' + a + ' ' + a ** m + ' - log_' + a + ' ' + a ** n + ' 의 값은?', 'Value of ' + k + ' log_' + a + ' ' + a ** m + ' - log_' + a + ' ' + a ** n + '?', k * m - n, k + '×' + m + ' − ' + n); };
  X['h2u1.3'] = () => { const a = pick([2, 3, 5]), k = int(1, 4), x = int(-5, 8), p = nz(-6, 6), e = a + '^(' + poly([k, 'x'], [p, '']) + ') = ' + a + '^(' + (k * x + p) + ')'; return N('방정식 ' + e + ' 의 해 x는?', 'Solve ' + e + '.', x, poly([k, 'x'], [p, '']) + ' = ' + (k * x + p)); };
  X['h2u2.1'] = () => { const d = pick([2, 3, 4, 5, 6, 9, 10, 12, 15, 18, 20, 30, 36]); let k; do k = int(1, 2 * d - 1); while (gcd(k, d) > 1); const v = 180 * k / d; return N('{' + (k === 1 ? '' : k) + 'π|' + d + '} 라디안은 몇 도?', 'How many degrees is {' + (k === 1 ? '' : k) + 'π|' + d + '} radians?', v, 'π rad = 180°', '°'); };
  X['h2u2.3'] = () => { const [p, q, h] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41], [11, 60, 61], [20, 21, 29]]), [o, a] = pick([[p, q], [q, p]]), quad = int(1, 4), f = pick(['sin', 'cos', 'tan']); const sx = quad === 1 || quad === 4 ? 1 : -1, sy = quad <= 2 ? 1 : -1; const v = f === 'sin' ? frac(sy * o, h) : f === 'cos' ? frac(sx * a, h) : frac(sx * sy * o, a); const given = f === 'sin' ? 'cos θ = ' + frac(sx * a, h) : 'sin θ = ' + frac(sy * o, h); return S('θ가 제' + quad + '사분면의 각이고 ' + given + ' 일 때 ' + f + ' θ 의 값은?', 'θ is in quadrant ' + quad + ' and ' + given + '. Find ' + f + ' θ.', v, [v.startsWith('-') ? v.slice(1) : '-' + v, frac(o, a), frac(-o, a), frac(a, h), frac(-a, h), frac(o, h)], '사분면으로 부호 결정 / the quadrant gives the sign'); };
  X['h2u3.2'] = () => { const a = int(1, 9), r = pick([2, 3, -2]), n = int(3, 7); return N('첫째항 ' + a + ', 공비 ' + r + '인 등비수열의 제' + n + '항은?', 'Geometric sequence: first term ' + a + ', ratio ' + r + '. Find term ' + n + '.', a * r ** (n - 1), 'a r^(n−1)'); };
  X['h2u3.3'] = () => { const n = int(5, 20), a = int(2, 6), b = nz(-5, 5), e = poly([a, 'k'], [b, '']); return N('Σ (k = 1부터 ' + n + '까지) (' + e + ') 의 값은?', 'Evaluate Σ (k = 1 to ' + n + ') of (' + e + ').', a * n * (n + 1) / 2 + b * n, a + '×{' + n + '(' + (n + 1) + ')|2} + (' + b + ')×' + n); };
  X['h2u4.2'] = () => { const a = nz(-7, 7), b = nz(-9, 9), e = '{' + poly([1, 'x^2'], [b - a, 'x'], [-a * b, '']) + '|' + poly([1, 'x'], [-a, '']) + '}'; return N('lim (x→' + a + ') ' + e + ' 의 값은?', 'lim (x→' + a + ') of ' + e + '?', a + b, '약분 후 대입 / cancel, then substitute'); };
  X['h2u4.3'] = () => { const a = int(2, 9), b = nz(-7, 7), c = int(1, 6), d = nz(-7, 7), e = '{' + poly([a, 'x^2'], [b, 'x']) + '|' + poly([c, 'x^2'], [d, '']) + '}'; return R('lim (x→∞) ' + e + ' 의 값은?', 'lim (x→∞) of ' + e + '?', a, c, '최고차항의 계수비 / leading coefficients'); };
  X['h2u5.2'] = () => { const a = int(1, 3), b = nz(-9, 9), k = nz(-3, 3), e = 'y = ' + poly([a, 'x^3'], [b, 'x']); return N('곡선 ' + e + ' 위의 x = ' + k + ' 인 점에서의 접선의 기울기는?', 'Slope of the tangent to ' + e + ' at x = ' + k + '?', 3 * a * k * k + b, "y' = " + poly([3 * a, 'x^2'], [b, ''])); };
  X['h2u5.3'] = () => { const a = int(1, 3), c = int(-30, 30), e = poly([1, 'x^3'], [-3 * a * a, 'x'], [c, '']); return N('f(x) = ' + e + ' 의 극솟값은?', 'Local minimum value of f(x) = ' + e + '?', c - 2 * a ** 3, 'x = ' + a); };
  X['h2u6.1'] = () => { const k = int(2, 12), p = int(-5, 5), q = p + int(1, 7); return N('∫[' + p + ', ' + q + '] ' + k + ' dx 의 값은?', 'Evaluate ∫[' + p + ', ' + q + '] ' + k + ' dx.', k * (q - p), k + ' × (' + q + ' − (' + p + '))'); };
  X['h2u6.2'] = () => { const b = nz(-9, 9), a = int(2, 8); return N('∫[1, ' + a + '] (' + poly([2, 'x'], [b, '']) + ') dx 의 값은?', 'Evaluate ∫[1, ' + a + '] (' + poly([2, 'x'], [b, '']) + ') dx.', a * a + b * a - 1 - b, '[' + poly([1, 'x^2'], [b, 'x']) + ']⟨1, ' + a + '⟩'); };
  X['h2u6.3'] = () => { const k = int(1, 6), a = int(-6, 6), d = int(1, 6), b = a + d, e = 'y = ' + poly([k, 'x^2'], [-k * (a + b), 'x'], [k * a * b, '']); return S('곡선 ' + e + ' 와 x축으로 둘러싸인 넓이는?', 'Area enclosed by ' + e + ' and the x-axis?', frac(k * d ** 3, 6), [frac(k * d ** 3, 3), frac(k * d ** 3, 2), frac(d ** 3, 6 * k + 6), frac(k * d ** 3 + 6, 6), frac(k * d * d, 2)], '{k(β−α)³|6}'); };

  X['h3u1.1'] = () => { const n = int(2, 6), r = int(2, 4), m = int(2, 9); return N(r + '명이 각각 ' + n + '가지 메뉴 중 하나를 고르고, 함께 마실 음료를 ' + m + '가지 중 하나 고르는 경우의 수는?', r + ' people each pick one of ' + n + ' dishes, then together pick one of ' + m + ' drinks. How many ways?', m * n ** r, n + '^' + r + ' × ' + m); };
  X['h3u1.2'] = () => { const k = int(3, 6), nat = int(0, 1), n = int(k + 1, 22), v = nat ? C(n - 1, k - 1) : C(n + k - 1, k - 1), vars = ['x', 'y', 'z', 'u', 'v', 'w'].slice(0, k).join(' + '); return N('방정식 ' + vars + ' = ' + n + ' 을 만족시키는 ' + (nat ? '자연수' : '음이 아닌 정수') + ' 해의 개수는?', 'Number of ' + (nat ? 'positive' : 'non-negative') + ' integer solutions of ' + vars + ' = ' + n + '?', v, nat ? (n - 1) + 'C' + (k - 1) : (n + k - 1) + 'C' + (k - 1)); };
  X['h3u1.3'] = () => { const n = int(3, 7), k = int(1, n - 1), a = int(2, 3), b = nz(-3, 3), e = '(' + poly([a, 'x'], [b, '']) + ')^' + n; return N(e + ' 의 전개식에서 x^' + k + '의 계수는?', 'Coefficient of x^' + k + ' in ' + e + '?', C(n, k) * a ** k * b ** (n - k), n + 'C' + k + ' × ' + a + '^' + k + ' × (' + b + ')^' + (n - k)); };
  X['h3u2.2'] = () => { const p = int(2, 7), a = int(1, p - 1), q = int(2, 7), b = int(1, q - 1); return R('A, B가 독립이고 P(A) = ' + frac(a, p) + ', P(B) = ' + frac(b, q) + ' 일 때 P(A∪B)는?', 'A, B independent, P(A) = ' + frac(a, p) + ', P(B) = ' + frac(b, q) + '. Find P(A∪B).', a * q + b * p - a * b, p * q, 'P(A) + P(B) − P(A)P(B)'); };
  X['h3u2.3'] = () => { const [a, b] = pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6], [5, 6]]), n = int(3, 6), k = int(0, n); return R('성공 확률이 {' + a + '|' + b + '}인 시행을 ' + n + '번 할 때 정확히 ' + k + '번 성공할 확률은?', 'Success probability {' + a + '|' + b + '}. Exactly ' + k + ' successes in ' + n + ' trials?', C(n, k) * a ** k * (b - a) ** (n - k), b ** n, n + 'C' + k + ' p^' + k + ' (1−p)^' + (n - k)); };
  X['h3u3.2'] = () => { const a = int(2, 9), b = nz(-9, 9), v = int(1, 30); return N('V(X) = ' + v + ' 일 때 V(' + poly([a, 'X'], [b, '']) + ')의 값은?', 'If V(X) = ' + v + ', find V(' + poly([a, 'X'], [b, '']) + ').', a * a * v, 'V(aX+b) = a² V(X)'); };
  X['h3u3.3'] = () => { const m = int(3, 20) * 5, s = int(2, 12), k = nz(-3, 3); return N('X가 N(' + m + ', ' + s + '^2)을 따를 때 X = ' + (m + k * s) + ' 를 표준화한 Z의 값은?', 'X ~ N(' + m + ', ' + s + '^2). Standardize X = ' + (m + k * s) + '.', k, 'Z = (X − m) ÷ σ'); };
  X['h3u4.2'] = () => { const a = int(1, 20), [p, q] = pick([[1, 2], [1, 3], [-1, 2], [2, 3], [1, 4], [3, 4], [-1, 3]]), r = frac(p, q); return S('첫째항 ' + a + ', 공비 ' + r + '인 등비급수의 합은?', 'Infinite geometric series: first term ' + a + ', ratio ' + r + '. Sum?', frac(a * q, q - p), [frac(a * q, q + p), frac(a * p, q - p) , frac(a * q, q), frac(a * q + 1, q - p), frac(a, q - p + 3)], 'a ÷ (1 − r)'); };
  X['h3u4.3'] = () => { const a = int(2, 12), b = int(1, 9), c = int(1, 9), e = '{' + a + '×3^n + ' + b + '×2^n|' + c + '×3^n + 1}'; return R('lim (n→∞) ' + e + ' 의 값은?', 'lim (n→∞) of ' + e + '?', a, c, '3^n 으로 나눕니다 / divide by 3^n'); };
  X['h3u5.1'] = () => { const a = nz(-12, 12), b = nz(-9, 9), e = poly([a, 'ln x'], [b, 'x^2']); return N('f(x) = ' + e + ' 일 때 f′(1)의 값은?', 'f(x) = ' + e + '. Find f′(1).', a + 2 * b, "(ln x)' = 1/x"); };
  X['h3u5.2'] = () => { const a = nz(-12, 12), b = nz(-12, 12), e = '(' + poly([a, 'x'], [b, '']) + ')e^x'; return N('f(x) = ' + e + ' 일 때 f′(0)의 값은?', 'f(x) = ' + e + '. Find f′(0).', a + b, '곱의 미분 / product rule'); };
  X['h3u5.3'] = () => { const a = int(2, 13), b = int(2, 13), e = '{e^(' + a + 'x) - 1|' + b + 'x}'; return S('lim (x→0) ' + e + ' 의 값은?', 'lim (x→0) of ' + e + '?', frac(a, b), [frac(a + 1, b), frac(a, b + 1), frac(a + b, b + 1), frac(a * a, b), '0', frac(2 * a + 1, b)], '(e^t − 1)/t → 1'); };
  X['h3u6.1'] = () => { const m = int(2, 9), k = int(2, 15); return N('∫[0, ln ' + k + '] ' + m + 'e^x dx 의 값은?', 'Evaluate ∫[0, ln ' + k + '] ' + m + 'e^x dx.', m * (k - 1), m + '(' + k + ' − 1)'); };
  X['h3u6.2'] = () => { const a = int(1, 8), b = int(1, 15), n = (a + b) ** 3 - b ** 3, e = '(' + poly([a, 'x'], [b, '']) + ')^2'; return S('∫[0, 1] ' + e + ' dx 의 값은?', 'Evaluate ∫[0, 1] ' + e + ' dx.', frac(n, 3 * a), [frac((a + b) ** 3, 3 * a), frac(n, 3), frac(n, a), frac(n + 3 * a, 3 * a), frac(n, 2 * a)], '치환 t = ' + poly([a, 'x'], [b, ''])); };
  X['h3u6.3'] = () => { const a = int(2, 15), b = int(2, 15), e = '(' + a + ' ln x + {' + b + '|x})'; return N('∫[1, e] ' + e + ' dx 의 값은?', 'Evaluate ∫[1, e] ' + e + ' dx.', a + b, '∫ln x = x ln x − x, ∫1/x = ln x'); };
  X['h3u7.1'] = () => { const p = nz(-15, 15), y = int(0, 1), dir = int(0, 1), e = y ? 'x^2 = ' + 4 * p + 'y' : 'y^2 = ' + 4 * p + 'x', ax = y ? 'y' : 'x', pt = v => (y ? '(0, ' + v + ')' : '(' + v + ', 0)'); return dir ? S('포물선 ' + e + ' 의 준선의 방정식은?', 'Directrix of ' + e + '?', ax + ' = ' + -p, [ax + ' = ' + p, ax + ' = ' + -4 * p, ax + ' = ' + -2 * p, (y ? 'x' : 'y') + ' = ' + -p], '4p = ' + 4 * p) : S('포물선 ' + e + ' 의 초점의 좌표는?', 'Focus of ' + e + '?', pt(p), [pt(-p), pt(4 * p), pt(2 * p), y ? '(' + p + ', 0)' : '(0, ' + p + ')'], '4p = ' + 4 * p); };
  X['h3u7.2'] = () => { const a = int(4, 20), b = int(2, a - 1); return N('타원 {x^2|' + a * a + '} + {y^2|' + b * b + '} = 1 의 장축과 단축의 길이의 합은?', 'Sum of the major and minor axis lengths of {x^2|' + a * a + '} + {y^2|' + b * b + '} = 1?', 2 * a + 2 * b, '2a + 2b'); };
  X['h3u7.3'] = () => { const a = int(2, 13), b = int(2, 13); return N('쌍곡선 {x^2|' + a * a + '} − {y^2|' + b * b + '} = 1 의 초점을 (±c, 0)이라 할 때 c^2 의 값은?', 'Foci (±c, 0) of {x^2|' + a * a + '} − {y^2|' + b * b + '} = 1. Find c^2.', a * a + b * b, 'c² = a² + b²'); };
  X['h3u8.1'] = () => { const p = [int(-4, 4), int(-4, 4), int(-4, 4)], d = [int(1, 5), int(1, 5), int(1, 5)], q = p.map((v, i) => v + d[i]), n = d.reduce((s, v) => s + v * v, 0), s = v => '(' + v.join(', ') + ')'; return S('두 점 ' + s(p) + ', ' + s(q) + ' 사이의 거리는?', 'Distance between ' + s(p) + ' and ' + s(q) + '?', root(n), [root(n + 1), root(n + 2), root(n - 1 > 0 ? n - 1 : n + 5), String(d[0] + d[1] + d[2]), root(n + 4)], '√(Δx² + Δy² + Δz²)'); };

  /* 각 수준의 생성기를 묶기. q.v = 유형 번호(비슷한 문제 생성에 사용) */
  for (const u of MS.units) u.levels = u.levels.map((base, l) => {
    const list = [].concat(base, X[u.id + '.' + (l + 1)] || []); // base: 생성기 하나 또는 배열
    return v => { const i = v === undefined || !list[v] ? int(0, list.length - 1) : v; return Object.assign(list[i](), { v: i }); };
  });

  const clean = s => s.replace(/\+ -/g, '- ');
  /* 고정 문제은행 100문항 (항상 같은 번호 = 같은 문제) */
  const cache = {};
  MS.BANK = 100;
  MS.bankOf = (id, l) => {
    const key = id + '.' + l;
    if (cache[key]) return cache[key];
    const u = MS.units.find(x => x.id === id), out = [], seen = new Set();
    MS.setSeed([...key].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483000, 7) + 1);
    for (let i = 0; out.length < MS.BANK && i < 20000; i++) {
      const q = u.levels[l]();
      if (!seen.has(q.q.ko)) { seen.add(q.q.ko); out.push(Object.assign(q, { unit: id, level: l, b: out.length })); }
    }
    MS.setSeed(null);
    return (cache[key] = out);
  };
  /* 실전 시험 1~6회: 항상 같은 20문항(초급 7, 중급 8, 상급 5). 회차 사이에 겹치는 문제가 없음.
     course 는 과목/학기의 한국어 이름, 비우면 전 범위 */
  const exams = {};
  MS.EXAMS = 6; // 늘려도 앞 회차의 문제는 바뀌지 않음
  MS.EXAM_PLAN = [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2];
  MS.examOf = (grade, course, n) => fixedExam(grade + '|' + (course || ''), () => MS.units.filter(u => u.grade === grade && (!course || (u.course ? u.course.ko : u.term + '학기') === course)), n);
  /* 온타리오 과목처럼 단원을 직접 고른 시험 */
  MS.examOfUnits = (code, ids, n) => fixedExam('ON|' + code, () => MS.units.filter(u => ids.includes(u.id)), n);
  const fixedExam = (key, units, n) => {
    if (!exams[key]) {
      const pool = units(), seen = new Set(), size = MS.EXAM_PLAN.length;
      let bag = []; // 단원이 20개보다 많은 과목(IB)은 앞 회차에 안 나온 단원부터 차례로
      const pick = () => { if (pool.length <= size) return MS.shuffle(pool); const now = bag.splice(0, size); if (now.length < size) { bag = MS.shuffle(pool.filter(u => !now.includes(u))).concat(now); now.push(...bag.splice(0, size - now.length)); } return now; };
      MS.setSeed([...key].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483000, 11) + 1);
      exams[key] = Array.from({ length: MS.EXAMS }, () => {
        const us = pick(), kinds = new Set();
        return MS.EXAM_PLAN.map((level, i) => {
          const u = us[i % us.length];
          let q, kind, t = 0;
          /* 같은 유형이 한 시험에 되풀이되지 않게 먼저 시도 */
          do { q = u.levels[level](); kind = u.id + level + q.v; } while (seen.has(q.q.ko) || (++t < 40 && kinds.has(kind)));
          seen.add(q.q.ko); kinds.add(kind);
          return Object.assign(q, { unit: u.id, level });
        });
      });
      MS.setSeed(null);
    }
    return exams[key][n].map(q => Object.assign({}, q));
  };
  /* 틀린 문제와 같은 유형의 새 문제 */
  MS.similar = (item, avoid) => {
    const gen = MS.units.find(x => x.id === item.unit).levels[item.level];
    let q;
    for (let n = 0; n < 60; n++) { q = gen(n < 40 ? item.v : undefined); if (q.q.ko !== item.q.ko && !(avoid && avoid.has(q.q.ko))) break; }
    return Object.assign(q, { unit: item.unit, level: item.level, src: item.src || item.q.ko });
  };
})(typeof window !== 'undefined' ? window : globalThis);
