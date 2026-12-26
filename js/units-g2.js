/* 중2 / Grade 8 (2022 개정 교육과정) */
(function (G) {
  const { int, nz, pick, shuffle, gcd, frac, poly, root, L, mc, units } = G.MS;
  const add = u => units.push(Object.assign({ grade: 2 }, u));
  const xy = (x, y) => 'x = ' + x + ', y = ' + y;

  add({
    id: 'g2u1', term: 1, title: L('유리수와 순환소수', 'Rational Numbers & Repeating Decimals'),
    concept: [
      { h: L('유한소수와 순환소수', 'Terminating vs repeating decimals'),
        p: L('소수점 아래 0이 아닌 숫자가 끝이 있으면 유한소수, 끝없이 이어지면 무한소수입니다. 일정한 숫자 배열이 되풀이되면 순환소수이고, 되풀이되는 부분을 순환마디라고 합니다.',
             'A decimal that stops is terminating. One that goes on forever is infinite. If a block of digits repeats, it is a repeating decimal, and the block is called the repetend.'),
        ex: L('{1|3} = 0.333… (순환마디 3)\n{3|11} = 0.272727… (순환마디 27)', '{1|3} = 0.333… (repetend 3)\n{3|11} = 0.272727… (repetend 27)') },
      { h: L('유한소수로 나타낼 수 있는 분수', 'Which fractions terminate?'),
        p: L('기약분수로 만든 뒤 분모를 소인수분해했을 때 소인수가 2나 5뿐이면 유한소수입니다.', 'Reduce the fraction first. It terminates only if the denominator’s prime factors are 2 and/or 5.'),
        ex: L('{3|12} = {1|4} = {1|2^2} → 유한소수\n{1|6} = {1|2×3} → 순환소수', '{3|12} = {1|4} = {1|2^2} → terminates\n{1|6} = {1|2×3} → repeats') },
      { h: L('순환소수를 분수로', 'Repeating decimal to fraction'),
        p: L('x로 놓고 10, 100, …을 곱해 순환마디가 같은 위치가 되게 한 뒤 빼면 순환 부분이 사라집니다.', 'Let x be the number, multiply by 10, 100, … so the repeating parts line up, then subtract.'),
        ex: L('x = 0.272727…\n100x − x = 27 → x = {27|99} = {3|11}', 'x = 0.272727…\n100x − x = 27 → x = {27|99} = {3|11}') }
    ],
    levels: [
      () => {
        const d = int(1, 8);
        if (int(0, 1)) return mc(L('순환소수 0.' + String(d).repeat(4) + '… 를 분수로 나타내면?', 'Write 0.' + String(d).repeat(4) + '… as a fraction.'),
          frac(d, 9), [frac(d, 10), frac(d, 99), frac(d, 90), frac(d + 1, 9)],
          L('10x − x = ' + d + ' 이므로 x = ' + frac(d, 9), '10x − x = ' + d + ', so x = ' + frac(d, 9)));
        const good = pick([8, 20, 25, 40, 50, 16]);
        return mc(L('다음 분수 중 유한소수로 나타낼 수 있는 것은?', 'Which fraction is a terminating decimal?'),
          '{1|' + good + '}', shuffle([3, 6, 7, 9, 11, 12, 15]).slice(0, 3).map(n => '{1|' + n + '}'),
          L(good + '의 소인수는 2와 5뿐입니다.', 'The only prime factors of ' + good + ' are 2 and/or 5.'));
      },
      () => {
        let n; do n = int(12, 98); while (n % 11 === 0);
        const s = String(n);
        return mc(L('순환소수 0.' + s + s + s + '… 를 기약분수로 나타내면?', 'Write 0.' + s + s + s + '… as a fraction in lowest terms.'),
          frac(n, 99), [frac(n, 100), frac(n, 90), frac(n, 999), frac(n + 1, 99)],
          L('100x − x = ' + n + ' → x = {' + n + '|99} 를 약분합니다.', '100x − x = ' + n + ' → x = {' + n + '|99}, then reduce.'));
      },
      () => {
        const a = int(1, 8); let b; do b = int(0, 8); while (b === a);
        const s = '0.' + a + String(b).repeat(3) + '…';
        return mc(L(s + ' (' + b + '만 반복) 를 기약분수로 나타내면?', 'Write ' + s + ' (only ' + b + ' repeats) as a fraction in lowest terms.'),
          frac(9 * a + b, 90), [frac(10 * a + b, 99), frac(10 * a + b, 90), frac(9 * a + b, 99), frac(9 * a + b + 1, 90)],
          L('100x − 10x = ' + (10 * a + b) + ' − ' + a + ' = ' + (9 * a + b) + ' → x = {' + (9 * a + b) + '|90}', '100x − 10x = ' + (10 * a + b) + ' − ' + a + ' = ' + (9 * a + b) + ' → x = {' + (9 * a + b) + '|90}'));
      }
    ]
  });

  add({
    id: 'g2u2', term: 1, title: L('식의 계산', 'Exponents & Algebraic Expressions'),
    concept: [
      { h: L('지수법칙', 'Exponent laws'),
        p: L('밑이 같을 때: 곱하면 지수를 더하고, 거듭제곱의 거듭제곱은 지수를 곱하고, 나누면 지수를 뺍니다.', 'With the same base: add exponents when multiplying, multiply them for a power of a power, subtract when dividing.'),
        ex: L('a^2 × a^3 = a^5\n(a^2)^3 = a^6\na^7 ÷ a^3 = a^4\n(ab)^3 = a^3 b^3', 'a^2 × a^3 = a^5\n(a^2)^3 = a^6\na^7 ÷ a^3 = a^4\n(ab)^3 = a^3 b^3') },
      { h: L('단항식과 다항식의 계산', 'Monomials and polynomials'),
        p: L('단항식의 곱은 계수끼리, 문자끼리 곱합니다. 다항식의 덧셈·뺄셈은 동류항끼리 계산하며, 빼기는 모든 항의 부호를 바꿉니다.', 'Multiply coefficients and variables separately. Combine like terms; when subtracting, flip the sign of every term.'),
        ex: L('2a × 3ab = 6a^2 b\n(3x + 2y) − (x − 5y) = 2x + 7y\n2x(x + 3) = 2x^2 + 6x', '2a × 3ab = 6a^2 b\n(3x + 2y) − (x − 5y) = 2x + 7y\n2x(x + 3) = 2x^2 + 6x') }
    ],
    levels: [
      () => {
        const m = int(2, 6), n = int(2, 6);
        return mc(L('계산하세요:  a^' + m + ' × a^' + n, 'Simplify:  a^' + m + ' × a^' + n),
          'a^' + (m + n), ['a^' + (m * n), '2a^' + (m + n), 'a^' + (m + n + 1), 'a^' + (m + n - 1)],
          L('지수를 더합니다: ' + m + ' + ' + n + ' = ' + (m + n), 'Add the exponents: ' + m + ' + ' + n + ' = ' + (m + n)));
      },
      () => {
        const a = int(2, 9), b = int(1, 9), c = int(1, 9), d = int(2, 9);
        const f = (p, q) => poly([p, 'x'], [q, 'y']);
        return mc(L('계산하세요:  (' + f(a, b) + ') − (' + f(c, -d) + ')', 'Simplify:  (' + f(a, b) + ') − (' + f(c, -d) + ')'),
          f(a - c, b + d), [f(a - c, b - d), f(a + c, b + d), f(a + c, b - d), f(a - c, b + d + 1)],
          L('뒤 괄호의 부호를 모두 바꾼 뒤 동류항을 계산합니다.', 'Flip every sign in the second bracket, then combine like terms.'));
      },
      () => {
        const k = int(2, 4), m = int(2, 4), n = int(2, 3), p = int(1, k * n - 1);
        const e = k * n + m - p, c = v => (v === 1 ? 'a' : 'a^' + v);
        return mc(L('계산하세요:  (a^' + k + ')^' + n + ' × a^' + m + ' ÷ ' + c(p), 'Simplify:  (a^' + k + ')^' + n + ' × a^' + m + ' ÷ ' + c(p)),
          c(e), [c(k + n + m - p), c(e + p), c(k * n * m), c(e + 1), c(e + 2)],
          L('지수: ' + k + '×' + n + ' + ' + m + ' − ' + p + ' = ' + e, 'Exponent: ' + k + '×' + n + ' + ' + m + ' − ' + p + ' = ' + e));
      }
    ]
  });

  const ineq = (op, v) => 'x ' + op + ' ' + v;
  const flip = { '>': '<', '<': '>', '≥': '≤', '≤': '≥' };
  const strict = { '>': '≥', '<': '≤', '≥': '>', '≤': '<' };
  add({
    id: 'g2u3', term: 1, title: L('일차부등식', 'Linear Inequalities'),
    concept: [
      { h: L('부등식의 성질', 'Properties of inequalities'),
        p: L('양변에 같은 수를 더하거나 빼도 방향은 그대로입니다. 양수를 곱하거나 나눠도 그대로지만, 음수를 곱하거나 나누면 부등호 방향이 바뀝니다.', 'Adding or subtracting keeps the direction. Multiplying or dividing by a positive keeps it; by a negative reverses it.'),
        ex: L('−2x > 6 → x < −3', '−2x > 6 → x < −3') },
      { h: L('일차부등식 풀이', 'Solving'),
        p: L('괄호와 분수를 정리하고, x항은 좌변, 상수항은 우변으로 이항한 뒤 x의 계수로 나눕니다.', 'Clear brackets and fractions, move x terms left and constants right, then divide by the coefficient of x.'),
        ex: L('3(x − 1) ≤ x + 5\n3x − 3 ≤ x + 5\n2x ≤ 8 → x ≤ 4', '3(x − 1) ≤ x + 5\n3x − 3 ≤ x + 5\n2x ≤ 8 → x ≤ 4') }
    ],
    levels: [
      () => {
        const a = int(2, 6), s = nz(-6, 8), b = int(1, 9), op = pick(['>', '<', '≥', '≤']);
        return mc(L('부등식 ' + a + 'x + ' + b + ' ' + op + ' ' + (a * s + b) + ' 의 해는?', 'Solve: ' + a + 'x + ' + b + ' ' + op + ' ' + (a * s + b)),
          ineq(op, s), [ineq(flip[op], s), ineq(op, -s), ineq(strict[op], s)],
          L(a + 'x ' + op + ' ' + (a * s) + ' → x ' + op + ' ' + s, a + 'x ' + op + ' ' + (a * s) + ' → x ' + op + ' ' + s));
      },
      () => {
        const a = int(2, 6), s = nz(-6, 7), b = nz(-9, 9), op = pick(['>', '<', '≥', '≤']);
        const lhs = poly([-a, 'x'], [b, '']), r = -a * s + b;
        return mc(L('부등식 ' + lhs + ' ' + op + ' ' + r + ' 의 해는?', 'Solve: ' + lhs + ' ' + op + ' ' + r),
          ineq(flip[op], s), [ineq(op, s), ineq(flip[op], -s), ineq(op, -s)],
          L('음수 −' + a + '(으)로 나누므로 부등호 방향이 바뀝니다.', 'Dividing by −' + a + ' reverses the inequality sign.'));
      },
      () => {
        const p = int(3, 9) * 100, d = int(1, 4) * 100, fee = int(3, 9) * 500;
        const n = Math.floor(fee / d) + 1;
        return mc(L('동네 가게에서 한 개 ' + (p + d) + '원인 물건이 할인점에서는 ' + p + '원입니다. 할인점 왕복 교통비가 ' + fee + '원일 때, 몇 개 이상 사야 할인점이 더 유리할까요?',
              'An item costs ' + (p + d) + ' won nearby and ' + p + ' won at a discount store. The round trip costs ' + fee + ' won. What is the minimum number of items for the discount store to be cheaper?'),
          String(n), [String(n - 1), String(n + 1), String(n + 2)],
          L((p + d) + 'x > ' + p + 'x + ' + fee + ' → x > ' + frac(fee, d) + ' 이므로 최소 ' + n + '개', (p + d) + 'x > ' + p + 'x + ' + fee + ' → x > ' + frac(fee, d) + ', so at least ' + n));
      }
    ]
  });

  add({
    id: 'g2u4', term: 1, title: L('연립일차방정식', 'Systems of Linear Equations'),
    concept: [
      { h: L('해의 의미', 'What a solution means'),
        p: L('두 방정식을 동시에 참이 되게 하는 (x, y)가 연립방정식의 해입니다.', 'A solution is an (x, y) pair that makes both equations true at once.') },
      { h: L('가감법과 대입법', 'Elimination and substitution'),
        p: L('가감법은 한 문자의 계수를 맞춰 더하거나 빼서 없앱니다. 대입법은 한 식을 x = … 또는 y = … 꼴로 바꿔 다른 식에 넣습니다.', 'Elimination: match a coefficient, then add or subtract. Substitution: solve one equation for x or y and plug it into the other.'),
        ex: L('x + y = 7, x − y = 3\n두 식을 더하면 2x = 10 → x = 5, y = 2', 'x + y = 7, x − y = 3\nAdd them: 2x = 10 → x = 5, y = 2') }
    ],
    levels: [
      () => {
        const x = int(1, 9), y = int(1, 9);
        return mc(L('연립방정식 x + y = ' + (x + y) + ',  x − y = ' + (x - y) + ' 의 해는?', 'Solve: x + y = ' + (x + y) + ',  x − y = ' + (x - y)),
          xy(x, y), [xy(y, x), xy(x + 1, y - 1), xy(x - 1, y + 1), xy(x, -y)],
          L('두 식을 더하면 2x = ' + 2 * x, 'Adding the equations gives 2x = ' + 2 * x));
      },
      () => {
        const x = nz(-5, 6), y = nz(-5, 6);
        let a, b, c, d; do { a = int(2, 5); b = nz(-4, 4); c = int(1, 4); d = nz(-5, 5); } while (a * d === b * c);
        const e1 = poly([a, 'x'], [b, 'y']) + ' = ' + (a * x + b * y), e2 = poly([c, 'x'], [d, 'y']) + ' = ' + (c * x + d * y);
        return mc(L('연립방정식을 푸세요:  ' + e1 + ',  ' + e2, 'Solve the system:  ' + e1 + ',  ' + e2),
          xy(x, y), [xy(y, x), xy(-x, y), xy(x, -y), xy(x + 1, y - 1)],
          L('한 문자의 계수를 맞춰 소거하면 x = ' + x + ', y = ' + y, 'Eliminate one variable to get x = ' + x + ', y = ' + y));
      },
      () => {
        const a = int(5, 20), b = int(5, 20), heads = a + b, legs = 2 * a + 4 * b;
        return mc(L('닭과 토끼가 모두 ' + heads + '마리, 다리는 ' + legs + '개입니다. 토끼는 몇 마리일까요?', 'Chickens and rabbits: ' + heads + ' heads and ' + legs + ' legs. How many rabbits?'),
          String(b), [String(a), String(b + 1), String(b - 1), String(b + 2)],
          L('x + y = ' + heads + ', 2x + 4y = ' + legs + ' → y = ' + b, 'x + y = ' + heads + ', 2x + 4y = ' + legs + ' → y = ' + b));
      }
    ]
  });

  const line = (a, b) => 'y = ' + poly([a, 'x'], [b, '']);
  add({
    id: 'g2u5', term: 1, title: L('일차함수와 그래프', 'Linear Functions & Graphs'),
    fig: 'line',
    concept: [
      { h: L('일차함수 y = ax + b', 'The linear function y = ax + b'),
        p: L('a는 기울기, b는 y절편입니다. 기울기 = (y값의 증가량) ÷ (x값의 증가량). a>0이면 오른쪽 위로, a<0이면 오른쪽 아래로 향합니다.', 'a is the slope and b is the y-intercept. Slope = change in y ÷ change in x. a>0 rises to the right; a<0 falls.'),
        ex: L('y = 2x − 4: 기울기 2, y절편 −4, x절편 2', 'y = 2x − 4: slope 2, y-intercept −4, x-intercept 2') },
      { h: L('일차방정식과의 관계', 'Link to equations'),
        p: L('ax + by + c = 0 (b ≠ 0)의 그래프는 일차함수의 그래프입니다. 두 직선의 교점은 연립방정식의 해입니다. 기울기가 같고 y절편이 다르면 평행합니다.', 'ax + by + c = 0 (b ≠ 0) graphs as a linear function. The intersection of two lines solves the system. Same slope with different intercepts means parallel.') }
    ],
    levels: [
      () => {
        const a = nz(-5, 5), b = nz(-8, 8), x = nz(-4, 5);
        return mc(L(line(a, b) + ' 에서 x = ' + x + ' 일 때 y의 값은?', 'For ' + line(a, b) + ', find y when x = ' + x + '.'),
          String(a * x + b), [String(a * x - b), String(-a * x + b), String(a + x + b)],
          L('x에 ' + x + '을(를) 대입합니다: y = ' + (a * x + b), 'Substitute x = ' + x + ': y = ' + (a * x + b)));
      },
      () => {
        const a = nz(-4, 4), b = nz(-6, 6), x1 = int(-3, 1), x2 = x1 + int(1, 4);
        return mc(L('두 점 (' + x1 + ', ' + (a * x1 + b) + '), (' + x2 + ', ' + (a * x2 + b) + ')를 지나는 직선의 식은?', 'Which line passes through (' + x1 + ', ' + (a * x1 + b) + ') and (' + x2 + ', ' + (a * x2 + b) + ')?'),
          line(a, b), [line(-a, b), line(a, -b), line(a + 1, b), line(a, b + 1)],
          L('기울기 = ' + a + ', 한 점을 대입하면 y절편 = ' + b, 'Slope = ' + a + '; substituting a point gives intercept ' + b));
      },
      () => {
        const a = int(1, 4), k = int(1, 5), b = a * k;
        return mc(L('직선 ' + line(-a, b) + ' 와 x축, y축으로 둘러싸인 삼각형의 넓이는?', 'Find the area of the triangle bounded by ' + line(-a, b) + ' and the two axes.'),
          frac(k * b, 2), [String(k * b), frac(k * b, 4), frac((k + 1) * b, 2), frac(a * k, 2), frac(k * b, 2 * (a + 2)), String(k * b + b)],
          L('x절편 ' + k + ', y절편 ' + b + ' → 넓이 = ½ × ' + k + ' × ' + b, 'x-intercept ' + k + ', y-intercept ' + b + ' → area = ½ × ' + k + ' × ' + b));
      }
    ]
  });

  const deg = v => v + '°';
  add({
    id: 'g2u6', term: 2, title: L('삼각형과 사각형의 성질', 'Properties of Triangles & Quadrilaterals'),
    concept: [
      { h: L('이등변삼각형', 'Isosceles triangles'),
        p: L('두 밑각의 크기가 같고, 꼭지각의 이등분선은 밑변을 수직이등분합니다.', 'Base angles are equal, and the bisector of the vertex angle is the perpendicular bisector of the base.') },
      { h: L('외심과 내심', 'Circumcentre and incentre'),
        p: L('외심은 세 변의 수직이등분선의 교점으로 세 꼭짓점까지 거리가 같습니다. 내심은 세 내각의 이등분선의 교점으로 세 변까지 거리가 같습니다. 외심 O: ∠BOC = 2∠A, 내심 I: ∠BIC = 90° + ½∠A. (외심의 식은 ∠A가 예각일 때)',
             'The circumcentre (perpendicular bisectors) is equidistant from the vertices. The incentre (angle bisectors) is equidistant from the sides. For acute A: ∠BOC = 2∠A. For the incentre: ∠BIC = 90° + ½∠A.') },
      { h: L('평행사변형과 여러 사각형', 'Parallelograms and friends'),
        p: L('평행사변형: 대변과 대각이 각각 같고, 대각선이 서로를 이등분합니다. 직사각형은 대각선 길이가 같고, 마름모는 대각선이 수직이며, 정사각형은 둘 다 만족합니다.', 'Parallelogram: opposite sides and angles are equal; diagonals bisect each other. Rectangle: equal diagonals. Rhombus: perpendicular diagonals. Square: both.') }
    ],
    levels: [
      () => {
        const a = int(10, 70) * 2, b = (180 - a) / 2;
        return mc(L('AB = AC인 이등변삼각형 ABC에서 ∠A = ' + a + '°일 때 ∠B의 크기는?', 'Triangle ABC has AB = AC and ∠A = ' + a + '°. Find ∠B.'),
          deg(b), [deg(180 - a), deg(a), deg(b + 10), deg(90 - a / 4)],
          L('∠B = (180° − ' + a + '°) ÷ 2 = ' + b + '°', '∠B = (180° − ' + a + '°) ÷ 2 = ' + b + '°'));
      },
      () => {
        const a = int(20, 44) * 2;
        if (int(0, 1)) return mc(L('점 I가 △ABC의 내심이고 ∠A = ' + a + '°일 때 ∠BIC는?', 'I is the incentre of △ABC and ∠A = ' + a + '°. Find ∠BIC.'),
          deg(90 + a / 2), [deg(2 * a), deg(180 - a), deg(90 + a), deg(a / 2)],
          L('∠BIC = 90° + ½ × ' + a + '°', '∠BIC = 90° + ½ × ' + a + '°'));
        return mc(L('점 O가 예각삼각형 ABC의 외심이고 ∠A = ' + a + '°일 때 ∠BOC는?', 'O is the circumcentre of acute △ABC and ∠A = ' + a + '°. Find ∠BOC.'),
          deg(2 * a), [deg(90 + a / 2), deg(180 - a), deg(a), deg(a + 30)],
          L('∠BOC = 2∠A = ' + 2 * a + '°', '∠BOC = 2∠A = ' + 2 * a + '°'));
      },
      () => {
        const [m, n] = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [4, 5], [5, 4], [1, 4], [1, 5], [5, 7], [7, 8]]);
        const total = 180, a = frac(total * m, m + n);
        return mc(L('평행사변형 ABCD에서 ∠A : ∠B = ' + m + ' : ' + n + ' 일 때 ∠C의 크기는?', 'In parallelogram ABCD, ∠A : ∠B = ' + m + ' : ' + n + '. Find ∠C.'),
          a + '°', [frac(total * n, m + n) + '°', frac(360 * m, m + n) + '°', frac(90 * m, m + n) + '°', '90°'],
          L('∠A + ∠B = 180°이고 ∠C = ∠A 입니다.', '∠A + ∠B = 180°, and ∠C = ∠A.'));
      }
    ]
  });

  add({
    id: 'g2u7', term: 2, title: L('도형의 닮음', 'Similarity'),
    fig: 'similar',
    concept: [
      { h: L('닮음의 뜻과 조건', 'Similar figures'),
        p: L('일정한 비율로 확대·축소하면 겹치는 두 도형을 닮음이라 합니다. 삼각형의 닮음 조건은 SSS, SAS, AA입니다.', 'Two figures are similar if one is a scaled copy of the other. Triangle tests: SSS, SAS, AA (by ratio).') },
      { h: L('넓이와 부피의 비', 'Area and volume ratios'),
        p: L('닮음비가 m : n이면 둘레의 비는 m : n, 넓이의 비는 m² : n², 부피의 비는 m³ : n³입니다.', 'If the length ratio is m : n, then perimeter is m : n, area m² : n², volume m³ : n³.') },
      { h: L('평행선과 선분의 비, 무게중심', 'Parallel lines and the centroid'),
        p: L('△ABC에서 DE ∥ BC이면 AD : AB = DE : BC입니다. 무게중심은 중선을 꼭짓점으로부터 2 : 1로 나눕니다.', 'In △ABC, if DE ∥ BC then AD : AB = DE : BC. The centroid divides each median 2 : 1 from the vertex.') }
    ],
    levels: [
      () => {
        const a = int(2, 6), k = int(2, 5), b = int(3, 9);
        return mc(L('△ABC∽△DEF이고 AB = ' + a + ', DE = ' + a * k + ', BC = ' + b + ' 일 때 EF는?', '△ABC∽△DEF with AB = ' + a + ', DE = ' + a * k + ', BC = ' + b + '. Find EF.'),
          String(b * k), [String(b + a * k - a), String(b + k), String(b * k + k), frac(b, k)],
          L('닮음비 1 : ' + k + ' → EF = ' + b + ' × ' + k, 'Scale factor ' + k + ' → EF = ' + b + ' × ' + k));
      },
      () => {
        let m, n; do { m = int(1, 4); n = int(2, 6); } while (m >= n || gcd(m, n) > 1);
        const k = int(2, 6), s = m * m * k;
        return mc(L('닮음비가 ' + m + ' : ' + n + ' 인 두 삼각형에서 작은 삼각형의 넓이가 ' + s + '일 때 큰 삼각형의 넓이는?', 'Two similar triangles have side ratio ' + m + ' : ' + n + '. The smaller area is ' + s + '. Find the larger area.'),
          String(n * n * k), [frac(s * n, m), String(n * n * k + s), String(n * n), String(s * n)],
          L('넓이의 비 = ' + m * m + ' : ' + n * n, 'Area ratio = ' + m * m + ' : ' + n * n));
      },
      () => {
        const g = int(2, 9);
        return mc(L('점 G가 △ABC의 무게중심이고 중선 AD의 길이가 ' + 3 * g + ' 일 때 AG의 길이는?', 'G is the centroid of △ABC and median AD has length ' + 3 * g + '. Find AG.'),
          String(2 * g), [String(g), frac(3 * g, 2), String(3 * g - 1), String(2 * g + 1)],
          L('AG : GD = 2 : 1', 'AG : GD = 2 : 1'));
      }
    ]
  });

  const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 40, 41]];
  add({
    id: 'g2u8', term: 2, title: L('피타고라스 정리', 'Pythagorean Theorem'),
    fig: 'right',
    concept: [
      { h: L('피타고라스 정리', 'The theorem'),
        p: L('직각삼각형에서 직각을 낀 두 변이 a, b, 빗변이 c이면 a² + b² = c² 입니다.', 'In a right triangle with legs a, b and hypotenuse c: a² + b² = c².'),
        ex: L('3, 4, 5 / 5, 12, 13 / 8, 15, 17', '3, 4, 5 / 5, 12, 13 / 8, 15, 17') },
      { h: L('직각삼각형 판별', 'The converse'),
        p: L('가장 긴 변 c에 대해 c² = a² + b²이면 직각, c² < a² + b²이면 예각, c² > a² + b²이면 둔각삼각형입니다.', 'With longest side c: equal → right, c² smaller → acute, c² larger → obtuse.') }
    ],
    levels: [
      () => {
        const [a, b, c] = pick(triples.slice(0, 3)), k = int(1, 3);
        return mc(L('직각을 낀 두 변이 ' + a * k + ', ' + b * k + '인 직각삼각형의 빗변은?', 'A right triangle has legs ' + a * k + ' and ' + b * k + '. Find the hypotenuse.'),
          String(c * k), [String((a + b) * k), String(c * k + 1), String(c * k - 1)],
          L((a * k) + '² + ' + (b * k) + '² = ' + (c * k) + '²', (a * k) + '² + ' + (b * k) + '² = ' + (c * k) + '²'));
      },
      () => {
        const [a, b, c] = pick(triples), k = int(1, 2);
        return mc(L('빗변이 ' + c * k + ', 한 변이 ' + a * k + '인 직각삼각형의 나머지 한 변은?', 'A right triangle has hypotenuse ' + c * k + ' and one leg ' + a * k + '. Find the other leg.'),
          String(b * k), [String((c - a) * k), String((c + a) * k), String(b * k + 1)],
          L('x² = ' + (c * k) + '² − ' + (a * k) + '² → x = ' + b * k, 'x² = ' + (c * k) + '² − ' + (a * k) + '² → x = ' + b * k));
      },
      () => {
        const [a, b, c] = pick(triples.slice(0, 4)), k = int(1, 3);
        const [p, q, h] = [a * k, b * k, c * k];
        return mc(L('직각을 낀 두 변이 ' + p + ', ' + q + '인 직각삼각형에서 직각인 꼭짓점에서 빗변에 내린 수선의 길이는?', 'Legs ' + p + ' and ' + q + ': find the altitude from the right angle to the hypotenuse.'),
          frac(p * q, h), [frac(p * q, 2 * h), frac(p + q, 2), frac(h, 2), frac(p * q, p + q)],
          L('넓이: ½×' + p + '×' + q + ' = ½×' + h + '×x', 'Area: ½×' + p + '×' + q + ' = ½×' + h + '×x'));
      }
    ]
  });

  add({
    id: 'g2u9', term: 2, title: L('확률', 'Probability'),
    concept: [
      { h: L('경우의 수', 'Counting'),
        p: L('두 사건이 동시에 일어나지 않을 때 "A 또는 B"는 더하고(합의 법칙), "A이고 B"처럼 잇달아 일어나면 곱합니다(곱의 법칙).', '"A or B" (cannot both happen): add. "A and then B": multiply.') },
      { h: L('확률', 'Probability'),
        p: L('모든 경우가 똑같이 일어날 때 확률 = (사건의 경우의 수) ÷ (전체 경우의 수). 0 ≤ p ≤ 1이며, 일어나지 않을 확률은 1 − p입니다.', 'When outcomes are equally likely, p = favourable ÷ total. 0 ≤ p ≤ 1, and P(not A) = 1 − p.'),
        ex: L('"적어도 하나" = 1 − (하나도 아닐 확률)', '"At least one" = 1 − P(none)') }
    ],
    levels: [
      () => {
        const r = int(2, 7), b = int(2, 7);
        return mc(L('빨간 공 ' + r + '개, 파란 공 ' + b + '개에서 한 개를 꺼낼 때 빨간 공일 확률은?', 'A bag has ' + r + ' red and ' + b + ' blue balls. Probability of drawing red?'),
          frac(r, r + b), [frac(b, r + b), frac(r, b), frac(1, r + b), frac(r + 1, r + b + 1)],
          L('{' + r + '|' + (r + b) + '}', '{' + r + '|' + (r + b) + '}'));
      },
      () => {
        const s = int(4, 10), n = 6 - Math.abs(s - 7);
        return mc(L('주사위 두 개를 던질 때 눈의 합이 ' + s + '일 확률은?', 'Two dice are rolled. Probability the sum is ' + s + '?'),
          frac(n, 36), [frac(n + 1, 36), frac(n - 1, 36), frac(s, 36), frac(n, 12)],
          L('합이 ' + s + '인 경우는 ' + n + '가지, 전체 36가지', n + ' of the 36 outcomes give ' + s));
      },
      () => {
        const r = int(2, 6), b = int(2, 6), t = r + b, none = [b * (b - 1), t * (t - 1)];
        return mc(L('빨간 공 ' + r + '개, 파란 공 ' + b + '개에서 두 개를 차례로 꺼냅니다(다시 넣지 않음). 적어도 한 개가 빨간 공일 확률은?', 'From ' + r + ' red and ' + b + ' blue balls, draw two without replacement. Probability of at least one red?'),
          frac(none[1] - none[0], none[1]), [frac(none[0], none[1]), frac(t * t - b * b, t * t), frac(r * (r - 1), none[1]), frac(r, t)],
          L('1 − (둘 다 파란 공) = 1 − ' + frac(none[0], none[1]), '1 − P(both blue) = 1 − ' + frac(none[0], none[1])));
      }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
