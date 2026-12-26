/* 중3 / Grade 9 (2022 개정 교육과정) */
(function (G) {
  const { int, nz, pick, shuffle, gcd, frac, poly, root, L, mc, units } = G.MS;
  const add = u => units.push(Object.assign({ grade: 3 }, u));
  const factor = r => '(x ' + (r < 0 ? '- ' + -r : '+ ' + r) + ')';

  add({
    id: 'g3u1', term: 1, title: L('제곱근과 실수', 'Square Roots & Real Numbers'),
    concept: [
      { h: L('제곱근', 'Square roots'),
        p: L('제곱해서 a가 되는 수를 a의 제곱근이라 합니다. 양수 a의 제곱근은 √(a)와 −√(a) 두 개이고, √(a)는 그중 양의 것입니다. √(a^2) = |a|.', 'A square root of a is a number whose square is a. A positive a has two: √(a) and −√(a). √(a) means the positive one, and √(a^2) = |a|.'),
        ex: L('9의 제곱근: 3, −3\n√(9) = 3', 'Square roots of 9: 3, −3\n√(9) = 3') },
      { h: L('무리수와 실수', 'Irrational and real numbers'),
        p: L('분수로 나타낼 수 없는, 순환하지 않는 무한소수가 무리수입니다. 유리수와 무리수를 합쳐 실수라고 합니다.', 'Irrational numbers are non-repeating infinite decimals. Rationals plus irrationals are the real numbers.') },
      { h: L('근호의 계산', 'Operating with radicals'),
        p: L('a, b > 0일 때 √(a)×√(b) = √(ab), √(a^2 b) = a√(b). 덧셈은 근호 안이 같은 것끼리 합니다. 분모에 근호가 있으면 유리화합니다.', 'For a, b > 0: √(a)×√(b) = √(ab) and √(a^2 b) = a√(b). Add only like radicals. Rationalize radicals in denominators.'),
        ex: L('√(12) + √(27) = 2√(3) + 3√(3) = 5√(3)', '√(12) + √(27) = 2√(3) + 3√(3) = 5√(3)') }
    ],
    levels: [
      () => {
        const n = int(2, 12);
        return mc(L(n * n + '의 제곱근을 모두 구하면?', 'What are all the square roots of ' + n * n + '?'),
          '±' + n, [String(n), '-' + n, '±' + n * n, '±√(' + n + ')'],
          L(n + '² = (−' + n + ')² = ' + n * n, n + '² = (−' + n + ')² = ' + n * n));
      },
      () => {
        const m = pick([2, 3, 5, 6, 7]), a = int(2, 4), b = int(2, 5);
        return mc(L('계산하세요:  √(' + a * a * m + ') + √(' + b * b * m + ')', 'Simplify:  √(' + a * a * m + ') + √(' + b * b * m + ')'),
          (a + b) + '√(' + m + ')', [(a * b) + '√(' + m + ')', '√(' + (a * a + b * b) * m + ')', (a + b) + '√(' + 2 * m + ')', (a + b + 1) + '√(' + m + ')'],
          L('= ' + a + '√(' + m + ') + ' + b + '√(' + m + ')', '= ' + a + '√(' + m + ') + ' + b + '√(' + m + ')'));
      },
      () => {
        const m = pick([2, 3, 5, 7, 11]), a = int(m === 11 ? 4 : 3, 6), d = a * a - m, k = int(1, 4); /* d > 0 */
        const num = k * d;
        return mc(L('{' + num + '|' + a + ' - √(' + m + ')} 의 분모를 유리화하여 간단히 하면?', 'Rationalize and simplify {' + num + '|' + a + ' - √(' + m + ')}.'),
          (k * a) + ' + ' + root(m, k), [(k * a) + ' - ' + root(m, k), a + ' + √(' + m + ')' + (k === 1 ? ' + 1' : ''), (num * a) + ' + ' + root(m, num), (k * a + 1) + ' + ' + root(m, k)],
          L('분자, 분모에 ' + a + ' + √(' + m + ')을 곱하면 분모는 ' + d, 'Multiply by ' + a + ' + √(' + m + '); the denominator becomes ' + d));
      }
    ]
  });

  const quad = (a, b, c) => poly([a, 'x^2'], [b, 'x'], [c, '']);
  add({
    id: 'g3u2', term: 1, title: L('다항식의 곱셈과 인수분해', 'Expanding & Factoring'),
    concept: [
      { h: L('곱셈 공식', 'Expansion formulas'),
        p: L('자주 쓰는 네 가지 공식을 익혀 두세요.', 'Learn these four patterns.'),
        ex: L('(a+b)^2 = a^2+2ab+b^2\n(a−b)^2 = a^2−2ab+b^2\n(a+b)(a−b) = a^2−b^2\n(x+a)(x+b) = x^2+(a+b)x+ab', '(a+b)^2 = a^2+2ab+b^2\n(a−b)^2 = a^2−2ab+b^2\n(a+b)(a−b) = a^2−b^2\n(x+a)(x+b) = x^2+(a+b)x+ab') },
      { h: L('인수분해', 'Factoring'),
        p: L('먼저 공통인수를 묶고, 곱셈 공식을 거꾸로 적용합니다. x² + px + q는 합이 p, 곱이 q인 두 수를 찾습니다.', 'Take out the common factor first, then reverse the formulas. For x² + px + q find two numbers with sum p and product q.'),
        ex: L('x^2 + 5x + 6 = (x + 2)(x + 3)', 'x^2 + 5x + 6 = (x + 2)(x + 3)') }
    ],
    levels: [
      () => {
        const a = nz(-8, 8), b = nz(-8, 8);
        return mc(L('전개하세요:  ' + factor(a) + factor(b), 'Expand:  ' + factor(a) + factor(b)),
          quad(1, a + b, a * b), [quad(1, a * b, a + b), quad(1, a + b, -a * b), quad(1, -(a + b), a * b), quad(1, a + b, a * b + 1)],
          L('x의 계수는 합 ' + (a + b) + ', 상수항은 곱 ' + a * b, 'x-coefficient is the sum ' + (a + b) + '; constant is the product ' + a * b));
      },
      () => {
        const a = nz(-9, 9); let b; do b = nz(-9, 9); while (b === -a);
        const f = (p, q) => factor(Math.min(p, q)) + factor(Math.max(p, q));
        return mc(L('인수분해하세요:  ' + quad(1, a + b, a * b), 'Factor:  ' + quad(1, a + b, a * b)),
          f(a, b), [f(-a, -b), f(a, -b), f(-a, b), f(a + 1, b - 1)],
          L('합 ' + (a + b) + ', 곱 ' + a * b + '인 두 수: ' + a + ', ' + b, 'Sum ' + (a + b) + ', product ' + a * b + ': ' + a + ', ' + b));
      },
      () => {
        let a, b, p, q; do { a = int(2, 4); p = int(1, 3); b = nz(-5, 5); q = nz(-5, 5); } while (gcd(a, b) > 1 || gcd(p, q) > 1 || (a * q + p * b) === 0);
        const f = (m, n, r, s) => '(' + poly([m, 'x'], [n, '']) + ')(' + poly([r, 'x'], [s, '']) + ')';
        const e = quad(a * p, a * q + p * b, b * q);
        /* 오답은 x의 계수나 상수항이 달라 정답과 같은 식이 될 수 없음 */
        return mc(L('인수분해하세요:  ' + e, 'Factor:  ' + e),
          f(a, b, p, q), [f(a, -b, p, -q), f(a, b, p, -q), f(a, -b, p, q), f(a, b + 1, p, q)],
          L('전개해서 x의 계수 ' + (a * q + p * b) + '가 되는지 확인합니다.', 'Expand to check the x-coefficient is ' + (a * q + p * b) + '.'));
      }
    ]
  });

  const sols = (a, b) => { const [p, q] = [a, b].sort((m, n) => m - n); return p === q ? 'x = ' + p : 'x = ' + p + ', x = ' + q; };
  add({
    id: 'g3u3', term: 1, title: L('이차방정식', 'Quadratic Equations'),
    concept: [
      { h: L('인수분해를 이용한 풀이', 'Solve by factoring'),
        p: L('AB = 0이면 A = 0 또는 B = 0입니다.', 'If AB = 0, then A = 0 or B = 0.'),
        ex: L('x^2 − 5x + 6 = 0 → (x−2)(x−3) = 0 → x = 2, 3', 'x^2 − 5x + 6 = 0 → (x−2)(x−3) = 0 → x = 2, 3') },
      { h: L('완전제곱식과 근의 공식', 'Completing the square and the formula'),
        p: L('ax² + bx + c = 0의 근은 x = {−b ± √(b^2−4ac)|2a} 입니다. b² − 4ac가 양수면 근 2개, 0이면 중근, 음수면 실수인 근이 없습니다.', 'For ax² + bx + c = 0: x = {−b ± √(b^2−4ac)|2a}. Positive discriminant: two roots; zero: one repeated root; negative: no real roots.') }
    ],
    levels: [
      () => {
        const a = nz(-7, 7); let b; do b = nz(-7, 7); while (b === a || b === -a);
        const e = quad(1, -(a + b), a * b) + ' = 0';
        return mc(L('이차방정식 ' + e + ' 의 해는?', 'Solve ' + e + '.'),
          sols(a, b), [sols(-a, -b), sols(a, -b), sols(-a, b), sols(a + 1, b)],
          L(factor(-a) + factor(-b) + ' = 0', factor(-a) + factor(-b) + ' = 0'));
      },
      () => {
        const p = nz(-6, 6), q = pick([2, 3, 5, 6, 7]);
        const s = v => (-v) + ' ± √(' + q + ')';
        const e = quad(1, 2 * p, p * p - q) + ' = 0';
        return mc(L('이차방정식 ' + e + ' 의 해는?', 'Solve ' + e + '.'),
          'x = ' + s(p), ['x = ' + s(-p), 'x = ' + (-2 * p) + ' ± √(' + q + ')', 'x = ' + (-p) + ' ± √(' + (q + 1) + ')'],
          L(factor(p) + '² = ' + q, factor(p) + '² = ' + q));
      },
      () => {
        const n = int(5, 20), prod = n * (n + 1);
        return mc(L('연속하는 두 자연수의 곱이 ' + prod + '일 때, 두 수의 합은?', 'The product of two consecutive positive integers is ' + prod + '. Find their sum.'),
          String(2 * n + 1), [String(2 * n - 1), String(2 * n + 3), String(n), String(2 * n)],
          L('x(x+1) = ' + prod + ' → x = ' + n, 'x(x+1) = ' + prod + ' → x = ' + n));
      }
    ]
  });

  const vform = (a, p, q) => 'y = ' + (a === 1 ? '' : a === -1 ? '-' : a) + (p ? '(x ' + (p > 0 ? '- ' + p : '+ ' + -p) + ')^2' : 'x^2') + (q ? (q > 0 ? ' + ' + q : ' - ' + -q) : '');
  const pt = (x, y) => '(' + x + ', ' + y + ')';
  add({
    id: 'g3u4', term: 1, title: L('이차함수', 'Quadratic Functions'),
    fig: 'parabola',
    concept: [
      { h: L('y = a(x−p)² + q', 'Vertex form'),
        p: L('꼭짓점은 (p, q), 축은 x = p입니다. a>0이면 아래로 볼록(최솟값 q), a<0이면 위로 볼록(최댓값 q)입니다. |a|가 클수록 폭이 좁습니다.', 'Vertex (p, q), axis x = p. a>0 opens up (minimum q); a<0 opens down (maximum q). Larger |a| means narrower.') },
      { h: L('y = ax² + bx + c', 'Standard form'),
        p: L('완전제곱식으로 바꾸어 꼭짓점을 찾습니다. y절편은 c입니다.', 'Complete the square to find the vertex. The y-intercept is c.'),
        ex: L('y = x^2 − 4x + 1 = (x−2)^2 − 3', 'y = x^2 − 4x + 1 = (x−2)^2 − 3') }
    ],
    levels: [
      () => {
        const a = pick([-3, -2, -1, 1, 2, 3]), p = nz(-6, 6), q = nz(-6, 6);
        return mc(L(vform(a, p, q) + ' 의 꼭짓점의 좌표는?', 'Find the vertex of ' + vform(a, p, q) + '.'),
          pt(p, q), [pt(-p, q), pt(p, -q), pt(-p, -q), pt(q, p)],
          L('y = a(x−p)² + q의 꼭짓점은 (p, q)', 'The vertex of y = a(x−p)² + q is (p, q)'));
      },
      () => {
        const p = nz(-5, 5), q = nz(-8, 8), e = 'y = ' + quad(1, -2 * p, p * p + q);
        return mc(L(e + ' 의 꼭짓점의 좌표는?', 'Find the vertex of ' + e + '.'),
          pt(p, q), [pt(-p, q), pt(p, p * p + q), pt(-2 * p, q), pt(p, -q)],
          L(vform(1, p, q), vform(1, p, q)));
      },
      () => {
        const a = pick([-2, -1]), p = int(1, 5), q = int(2, 12), e = 'y = ' + quad(a, -2 * a * p, a * p * p + q);
        return mc(L(e + ' 의 최댓값은?', 'Find the maximum value of ' + e + '.'),
          String(q), [String(a * p * p + q), String(p), String(-q), String(q + p * p)],
          L(vform(a, p, q) + ' → x = ' + p + '에서 최댓값 ' + q, vform(a, p, q) + ' → maximum ' + q + ' at x = ' + p));
      }
    ]
  });

  add({
    id: 'g3u5', term: 2, title: L('삼각비', 'Trigonometric Ratios'),
    fig: 'trig',
    concept: [
      { h: L('sin, cos, tan', 'The three ratios'),
        p: L('∠B = 90°인 직각삼각형에서 sin A = {대변|빗변}, cos A = {밑변|빗변}, tan A = {대변|밑변} 입니다.', 'In a right triangle: sin A = {opposite|hypotenuse}, cos A = {adjacent|hypotenuse}, tan A = {opposite|adjacent}.') },
      { h: L('특수각', 'Special angles'),
        p: L('30°, 45°, 60°의 값은 외워 두세요.', 'Memorize the values for 30°, 45° and 60°.'),
        ex: L('sin 30° = {1|2}, sin 45° = {√(2)|2}, sin 60° = {√(3)|2}\ncos 30° = {√(3)|2}, cos 45° = {√(2)|2}, cos 60° = {1|2}\ntan 30° = {√(3)|3}, tan 45° = 1, tan 60° = √(3)', 'sin 30° = {1|2}, sin 45° = {√(2)|2}, sin 60° = {√(3)|2}\ncos 30° = {√(3)|2}, cos 45° = {√(2)|2}, cos 60° = {1|2}\ntan 30° = {√(3)|3}, tan 45° = 1, tan 60° = √(3)') },
      { h: L('넓이', 'Area'),
        p: L('두 변 a, b와 끼인각 C(예각)를 알면 넓이 = ½ab sin C 입니다.', 'With sides a, b and acute included angle C: area = ½ab sin C.') }
    ],
    levels: [
      () => {
        const t = { sin: { 30: '{1|2}', 45: '{√(2)|2}', 60: '{√(3)|2}' }, cos: { 30: '{√(3)|2}', 45: '{√(2)|2}', 60: '{1|2}' }, tan: { 30: '{√(3)|3}', 45: '1', 60: '√(3)' } };
        const f = pick(['sin', 'cos', 'tan']), a = pick([30, 45, 60]);
        return mc(L(f + ' ' + a + '° 의 값은?', 'What is ' + f + ' ' + a + '°?'), t[f][a],
          shuffle(['{1|2}', '{√(2)|2}', '{√(3)|2}', '{√(3)|3}', '1', '√(3)']), L('특수각의 삼각비표를 확인하세요.', 'Check the special-angle table.'));
      },
      () => {
        const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), f = pick(['sin', 'cos', 'tan']);
        const v = { sin: frac(a, c), cos: frac(b, c), tan: frac(a, b) }[f];
        return mc(L('∠B = 90°, AB = ' + b + ', BC = ' + a + ', AC = ' + c + ' 일 때 ' + f + ' A의 값은?', '∠B = 90°, AB = ' + b + ', BC = ' + a + ', AC = ' + c + '. Find ' + f + ' A.'),
          v, [frac(a, c), frac(b, c), frac(a, b), frac(b, a), frac(c, a)],
          L('A의 대변 = ' + a + ', 밑변 = ' + b + ', 빗변 = ' + c, 'Opposite ' + a + ', adjacent ' + b + ', hypotenuse ' + c));
      },
      () => {
        const a = int(2, 6) * 2, b = int(2, 6) * 2, [ang, m] = pick([[30, 1], [45, 2], [60, 3]]);
        const k = a * b / 4; /* a,b 짝수이므로 정수 */
        const val = m === 1 ? String(k) : root(m, k);
        return mc(L('두 변의 길이가 ' + a + ', ' + b + '이고 끼인각이 ' + ang + '°인 삼각형의 넓이는?', 'Two sides are ' + a + ' and ' + b + ' with included angle ' + ang + '°. Find the area.'),
          val, [String(a * b / 2), m === 1 ? String(2 * k) : root(m, 2 * k), root(m === 3 ? 2 : 3, k), m === 1 ? root(3, k) : String(k)],
          L('½ × ' + a + ' × ' + b + ' × sin ' + ang + '°', '½ × ' + a + ' × ' + b + ' × sin ' + ang + '°'));
      }
    ]
  });

  const deg = v => v + '°';
  add({
    id: 'g3u6', term: 2, title: L('원의 성질', 'Properties of Circles'),
    fig: 'circle',
    concept: [
      { h: L('현과 접선', 'Chords and tangents'),
        p: L('원의 중심에서 현에 내린 수선은 현을 이등분합니다. 원 밖의 한 점에서 그은 두 접선의 길이는 같고, 접선은 접점을 지나는 반지름에 수직입니다.', 'A perpendicular from the centre bisects a chord. Two tangents from an external point are equal, and a tangent is perpendicular to the radius.') },
      { h: L('원주각', 'Inscribed angles'),
        p: L('원주각은 같은 호에 대한 중심각의 절반입니다. 반원에 대한 원주각은 90°이고, 원에 내접하는 사각형의 대각의 합은 180°입니다.', 'An inscribed angle is half the central angle on the same arc. The angle in a semicircle is 90°; opposite angles of a cyclic quadrilateral sum to 180°.') }
    ],
    levels: [
      () => {
        const c = int(20, 80) * 2;
        return mc(L('어떤 호에 대한 중심각이 ' + c + '°일 때, 그 호에 대한 원주각은?', 'The central angle on an arc is ' + c + '°. Find the inscribed angle on that arc.'),
          deg(c / 2), [deg(c), deg(2 * c), deg(180 - c), deg(180 - c / 2)],
          L('원주각 = 중심각 ÷ 2', 'Inscribed angle = central angle ÷ 2'));
      },
      () => {
        const [h, d, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [12, 5, 13], [4, 3, 5]]);
        return mc(L('반지름이 ' + r + '인 원의 중심에서 현까지의 거리가 ' + d + '일 때 현의 길이는?', 'A chord is ' + d + ' from the centre of a circle with radius ' + r + '. Find the chord length.'),
          String(2 * h), [String(h), String(2 * r), String(r - d), String(2 * h + 2)],
          L('현의 절반 = √(' + r + '^2 − ' + d + '^2) = ' + h, 'Half chord = √(' + r + '^2 − ' + d + '^2) = ' + h));
      },
      () => {
        const a = int(55, 125), p = int(20, 50);
        if (int(0, 1)) return mc(L('원에 내접하는 사각형 ABCD에서 ∠A = ' + a + '°일 때 ∠C는?', 'ABCD is a cyclic quadrilateral with ∠A = ' + a + '°. Find ∠C.'),
          deg(180 - a), [deg(a), deg(360 - a), deg(Math.abs(90 - a)), deg(180 - a + 10)],
          L('대각의 합은 180°', 'Opposite angles sum to 180°'));
        return mc(L('원 밖의 점 P에서 그은 두 접선의 접점이 A, B이고 ∠APB = ' + 2 * p + '°일 때, 중심 O에 대해 ∠AOB는?', 'PA and PB are tangents from P and ∠APB = ' + 2 * p + '°. With centre O, find ∠AOB.'),
          deg(180 - 2 * p), [deg(2 * p), deg(90 - p), deg(180 - p), deg(360 - 2 * p)],
          L('∠PAO = ∠PBO = 90°이므로 ∠AOB = 180° − ∠APB', '∠PAO = ∠PBO = 90°, so ∠AOB = 180° − ∠APB'));
      }
    ]
  });

  const list = a => a.join(', ');
  add({
    id: 'g3u7', term: 2, title: L('통계: 산포도·상자그림·산점도', 'Statistics: Spread, Box Plots, Scatter Plots'),
    fig: 'box',
    concept: [
      { h: L('분산과 표준편차', 'Variance and standard deviation'),
        p: L('편차 = 변량 − 평균이고, 편차의 합은 0입니다. 분산은 편차 제곱의 평균, 표준편차는 분산의 양의 제곱근입니다. 작을수록 자료가 평균 가까이에 모여 있습니다.', 'Deviation = value − mean; deviations sum to 0. Variance is the mean of squared deviations; standard deviation is its square root. Smaller means less spread.') },
      { h: L('상자그림', 'Box plots'),
        p: L('최솟값, 제1사분위수, 중앙값, 제3사분위수, 최댓값을 상자와 선으로 나타냅니다. 자료를 반으로 나눈 아래쪽의 중앙값이 제1사분위수, 위쪽의 중앙값이 제3사분위수입니다.', 'A box plot shows minimum, Q1, median, Q3 and maximum. Q1 is the median of the lower half and Q3 of the upper half.') },
      { h: L('산점도와 상관관계', 'Scatter plots and correlation'),
        p: L('x가 커질 때 y도 대체로 커지면 양의 상관관계, 작아지면 음의 상관관계, 뚜렷하지 않으면 상관관계가 없다고 합니다.', 'If y tends to rise with x: positive correlation. If it falls: negative. No clear trend: no correlation.') }
    ],
    levels: [
      () => {
        if (int(0, 1)) {
          const items = [
            [L('도시의 여름 기온과 냉방 전기 사용량', 'summer temperature and air-conditioning electricity use'), 0],
            [L('산의 높이와 그 지점의 기온', 'altitude on a mountain and air temperature'), 1],
            [L('키와 수학 점수', 'a student’s height and math score'), 2]];
          const ans = [L('양의 상관관계', 'Positive correlation'), L('음의 상관관계', 'Negative correlation'), L('상관관계 없음', 'No correlation'), L('항상 같은 값', 'Always the same value')];
          const [s, i] = pick(items);
          return mc(L(s.ko + ' 사이의 관계로 알맞은 것은?', 'What relationship is expected between ' + s.en + '?'), ans[i], ans.filter((_, j) => j !== i), L('한 값이 커질 때 다른 값의 변화를 생각합니다.', 'Think about how one changes as the other grows.'));
        }
        const m = int(10, 30), dev = [nz(-5, 5), nz(-5, 5), nz(-5, 5)], last = -(dev[0] + dev[1] + dev[2]);
        return mc(L('편차 4개 중 3개가 ' + list(dev) + ' 일 때 나머지 편차는?', 'Three of four deviations are ' + list(dev) + '. Find the fourth.'),
          String(last), [String(-last || 1), '0', String(last + 1), String(last - 1)], L('편차의 합은 0입니다.', 'Deviations sum to 0.'));
      },
      () => {
        const m = int(6, 20), d = pick([[-2, -1, 0, 1, 2], [-3, -1, 0, 1, 3], [-4, -2, 0, 2, 4], [-3, -3, 0, 3, 3], [-4, -1, 0, 1, 4]]);
        const data = shuffle(d.map(v => v + m)), ss = d.reduce((s, v) => s + v * v, 0);
        return mc(L('자료 ' + list(data) + ' 의 분산은?', 'Find the variance of ' + list(data) + '.'),
          frac(ss, 5), [frac(ss, 4), String(ss), '0', frac(ss + 5, 5), frac(ss, 10)],
          L('평균 ' + m + ', 편차 제곱의 합 ' + ss + ' → ' + ss + ' ÷ 5', 'Mean ' + m + ', sum of squared deviations ' + ss + ' → ' + ss + ' ÷ 5'));
      },
      () => {
        let v = int(2, 8); const data = [v]; for (let i = 0; i < 7; i++) data.push(v += int(1, 5));
        const q1 = (data[1] + data[2]) / 2, q3 = (data[5] + data[6]) / 2, iqr = q3 - q1, s = x => String(+x.toFixed(2));
        return mc(L('자료 ' + list(data) + ' 에서 (제3사분위수 − 제1사분위수)의 값은?', 'For ' + list(data) + ', find Q3 − Q1.'),
          s(iqr), [s(data[7] - data[0]), s(iqr + 1), s(iqr - 0.5), s(data[5] - data[2])],
          L('Q1 = ' + s(q1) + ', Q3 = ' + s(q3), 'Q1 = ' + s(q1) + ', Q3 = ' + s(q3)));
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
