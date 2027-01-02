/* 중3 단원. 형식은 more-lib.js 첫머리 */
(function (G) {
  const W = G.MS.moreText;

  W.g3u1 = `
# 제곱근의 뜻과 표현
+ a의 제곱근은 "제곱하면 a가 되는 수"로, 양수에는 +, − 두 개가 있어요. // The square roots of a are the numbers whose square is a. A positive number has two: + and −.
+ √(a) 는 그중 양수만 가리켜요. 넓이가 a인 정사각형의 한 변이에요. // √(a) means only the positive one: the side of a square with area a.
? 49의 제곱근을 모두 구하세요. // Find both square roots of 49.
> 7^2 = 49,  (−7)^2 = 49
> 7, −7
? √(49) 의 값은? // What is √(49)?
@ rc; 7; 7; 49
> 양수인 것만 // Only the positive one
> 7
? √(81) 의 제곱근은? // Find the square roots of √(81).
> √(81) = 9
> 9의 제곱근: 3, −3 // Square roots of 9: 3, −3
# 제곱근의 성질
+ (√(a))^2 = a 이지만, √(a^2) 은 언제나 ∣a∣ 예요. 음수가 나올 수 없어요. // (√(a))^2 = a, but √(a^2) is always ∣a∣. It can never be negative.
+ 문자가 있으면 안의 부호부터 확인해요. 음수이면 −를 붙여 꺼내요. // With letters, check the sign inside first. If it is negative, bring it out with a −.
? √((−5)^2) 의 값은? // Find √((−5)^2).
> √(25) = 5
? a < 0 일 때 √(a^2) + ∣a∣ 를 간단히 하세요. // If a < 0, simplify √(a^2) + ∣a∣.
> √(a^2) = −a,  ∣a∣ = −a
> −2a
? 1 < x < 4 일 때 √((x − 1)^2) + √((x − 4)^2) 는? // If 1 < x < 4, simplify √((x − 1)^2) + √((x − 4)^2).
> x − 1 > 0,  x − 4 < 0
> (x − 1) + (4 − x) = 3
# 크기 비교
+ 모두 √ 안으로 넣어 비교해요. 3 = √(9) 처럼요. // Put everything under a root to compare, like 3 = √(9).
+ 두 식의 크기는 빼 보면 알아요. 양수이면 앞이 커요. // To compare two expressions, subtract. A positive result means the first is larger.
? 4와 √(15) 의 크기를 비교하세요. // Compare 4 and √(15).
> 4 = √(16)
> 4 > √(15)
? √(20) 은 어떤 두 자연수 사이에 있을까요? // Between which whole numbers is √(20)?
@ nl; 3; 6; 1; c4.47; t4.47:√(20)
> 16 < 20 < 25
> 4와 5 사이 // Between 4 and 5
? √(5) + 1 과 3 의 크기를 비교하세요. // Compare √(5) + 1 and 3.
> 1을 빼면 √(5) 와 2 = √(4) 의 비교 // Take 1 away: compare √(5) with 2 = √(4)
> √(5) + 1 > 3
# 무리수와 실수
+ 무리수는 분수로 쓸 수 없는, 되풀이되지 않는 끝없는 소수예요. // An irrational number is an endless decimal with no repeating block. It cannot be a fraction.
+ √ 가 있어도 √(9) 처럼 딱 떨어지면 유리수예요. // A root sign does not always mean irrational: √(9) = 3 is rational.
? √(16), √(7), 0.333…, π 가운데 무리수는? // Which of √(16), √(7), 0.333…, π are irrational?
> √(16) = 4,  0.333… = {1|3} 은 유리수 // √(16) = 4 and 0.333… = {1|3} are rational
> √(7), π
? 한 변이 1인 정사각형의 대각선을 수직선에 옮기면 0에서 얼마나 떨어질까요? // Lay the diagonal of a unit square on the number line from 0. Where does it end?
@ rt; 1; 1; ?
> 1^2 + 1^2 = 2
> √(2)
? √(10) 의 정수 부분과 소수 부분은? // Find the whole part and the decimal part of √(10).
> 3 < √(10) < 4 이므로 정수 부분 3 // 3 < √(10) < 4, so the whole part is 3
> 소수 부분: √(10) − 3 // Decimal part: √(10) − 3
# 곱셈, 나눗셈, 유리화
+ √(a) × √(b) = √(ab). 안에 제곱인 수가 있으면 밖으로 꺼내요. // √(a) × √(b) = √(ab). Pull square factors out.
+ 유리화는 분모의 √ 를 없애는 일이에요. 같은 수를 위아래에 곱하니 값은 그대로예요. // Rationalizing removes the root from the bottom. Multiplying top and bottom by the same thing keeps the value.
? √(72) 를 a√(b) 꼴로 나타내세요. // Write √(72) as a√(b).
> 72 = 36 × 2
> 6√(2)
? {6|√(3)} 의 분모를 유리화하세요. // Rationalize {6|√(3)}.
> {6√(3)|3}
> 2√(3)
? {1|√(5) − 2} 의 분모를 유리화하세요. // Rationalize {1|√(5) − 2}.
> 위아래에 √(5) + 2 를 곱한다 // Multiply top and bottom by √(5) + 2
> 분모: 5 − 4 = 1 // Bottom: 5 − 4 = 1
> √(5) + 2
# 덧셈과 뺄셈
+ √ 안이 같은 것끼리만 더해요. √(2) + √(3) 은 √(5) 가 아니에요! // Only add roots with the same number inside. √(2) + √(3) is not √(5)!
+ 먼저 a√(b) 꼴로 간단히 하면 같은 것이 보여요. // Simplify to a√(b) first and like roots appear.
? 3√(2) + 5√(2) − √(2) 는? // Work out 3√(2) + 5√(2) − √(2).
> (3 + 5 − 1)√(2)
> 7√(2)
? √(12) + √(27) 은? // Work out √(12) + √(27).
> 2√(3) + 3√(3)
> 5√(3)
? √(8) + {4|√(2)} − √(18) 은? // Work out √(8) + {4|√(2)} − √(18).
> 2√(2) + 2√(2) − 3√(2)
> √(2)`;

  W.g3u2 = `
# 곱셈 공식
+ 넓이로 외우면 잊지 않아요. (a + b)^2 은 큰 정사각형이고, 그 안에 ab 직사각형이 2개 있어요. // Remember them as areas: (a + b)^2 is a big square containing two ab rectangles.
+ 합과 차의 곱은 가운데가 사라져 a^2 − b^2 만 남아요. // In a sum times a difference the middle terms vanish, leaving a^2 − b^2.
? (x + 5)^2 을 전개하세요. // Expand (x + 5)^2.
@ tb; ×,x,5/x,x^2,5x/5,5x,25
> x^2 + 10x + 25
? (3x − 2)(3x + 2) 를 전개하세요. // Expand (3x − 2)(3x + 2).
> (3x)^2 − 2^2
> 9x^2 − 4
? (2x − 1)(x + 4) 를 전개하세요. // Expand (2x − 1)(x + 4).
> 2x^2 + 8x − x − 4
> 2x^2 + 7x − 4
# 수의 계산에 이용
+ 100, 50처럼 쉬운 수에서 조금 더하거나 뺀 것으로 보세요. // See each number as an easy one, like 100 or 50, plus or minus a little.
+ x + y 와 xy 를 알면 x^2 + y^2 = (x + y)^2 − 2xy 로 구해요. // From x + y and xy, use x^2 + y^2 = (x + y)^2 − 2xy.
? 103 × 97 을 쉽게 계산하세요. // Find 103 × 97 the easy way.
> (100 + 3)(100 − 3) = 10000 − 9
> 9991
? 99^2 을 쉽게 계산하세요. // Find 99^2 the easy way.
> (100 − 1)^2 = 10000 − 200 + 1
> 9801
? x + y = 7, xy = 10 일 때 x^2 + y^2 은? // If x + y = 7 and xy = 10, find x^2 + y^2.
> 7^2 − 2 × 10 = 49 − 20
> 29
# 인수분해의 순서
+ ① 공통인수를 묶고 ② 공식에 맞는지 보고 ③ 더 나눌 수 있는지 확인해요. // ① Take out common factors, ② look for a formula, ③ check whether it factors further.
+ 인수분해는 전개를 거꾸로 하는 거예요. 다시 전개하면 확인할 수 있어요. // Factoring is expanding backwards, so expand again to check.
? 6x^2 y − 9xy 를 인수분해하세요. // Factor 6x^2 y − 9xy.
> 공통인수 3xy // Common factor 3xy
> 3xy(2x − 3)
? 2x^2 − 18 을 인수분해하세요. // Factor 2x^2 − 18.
> 2(x^2 − 9)
> 2(x + 3)(x − 3)
? x^4 − 16 을 인수분해하세요. // Factor x^4 − 16.
> (x^2 + 4)(x^2 − 4)
> (x^2 + 4)(x + 2)(x − 2)
# x^2 + px + q
+ 곱해서 q, 더해서 p가 되는 두 수를 찾아요. // Find two numbers that multiply to q and add to p.
+ q가 양수이면 두 수의 부호가 같고, 음수이면 달라요. // If q is positive the two have the same sign; if negative, different signs.
? x^2 + 7x + 12 를 인수분해하세요. // Factor x^2 + 7x + 12.
@ tb; ×,x,3/x,x^2,3x/4,4x,12
> 곱 12, 합 7 : 3과 4 // product 12, sum 7: 3 and 4
> (x + 3)(x + 4)
? x^2 − 2x − 15 를 인수분해하세요. // Factor x^2 − 2x − 15.
> 곱 −15, 합 −2 : 3과 −5 // product −15, sum −2: 3 and −5
> (x + 3)(x − 5)
? 넓이가 x^2 + 9x + 20 이고 가로가 x + 5 인 직사각형의 세로는? // A rectangle has area x^2 + 9x + 20 and width x + 5. Find its height.
@ rc; x + 5; ?; x^2 + 9x + 20
> 곱 20, 합 9 : 4와 5 // product 20, sum 9: 4 and 5
> x + 4
# ax^2 + bx + c
+ x^2 의 계수와 상수를 각각 두 수의 곱으로 나누어 대각선으로 곱하고 더해 b가 되는지 봐요. // Split a and c into products, multiply crosswise, and check that the sum is b.
+ 맞지 않으면 순서나 부호를 바꿔 다시 해 봐요. 몇 번이면 돼요! // If it fails, swap the order or the signs and try again. A few tries will do!
? 2x^2 + 7x + 3 을 인수분해하세요. // Factor 2x^2 + 7x + 3.
@ tb; ×,x,3/2x,2x^2,6x/1,x,3
> 6x + x = 7x
> (2x + 1)(x + 3)
? 3x^2 − 5x − 2 를 인수분해하세요. // Factor 3x^2 − 5x − 2.
> −6x + x = −5x
> (3x + 1)(x − 2)
? 6x^2 + x − 2 를 인수분해하세요. // Factor 6x^2 + x − 2.
> 4x − 3x = x
> (2x − 1)(3x + 2)
# 완전제곱식이 될 조건
+ x^2 + px + q 는 q = (p의 절반)² 일 때 완전제곱식이에요. // x^2 + px + q is a perfect square when q = (half of p)².
+ 거꾸로 q를 알면 p는 ±로 두 개 나와요. // Going back from q, p has two values: ±.
? x^2 + 10x + k 가 완전제곱식이 되는 k는? // Find k so that x^2 + 10x + k is a perfect square.
> 절반은 5 // Half is 5
> k = 5^2 = 25
? x^2 + kx + 36 이 완전제곱식이 되는 k는? // Find k so that x^2 + kx + 36 is a perfect square.
> 36 = 6^2 = (−6)^2
> k = 2 × 6 = 12 또는 −12 // k = ±12
? 4x^2 − 12x + k 가 완전제곱식이 되는 k는? // Find k so that 4x^2 − 12x + k is a perfect square.
> (2x − 3)^2 = 4x^2 − 12x + 9
> k = 9`;

  W.g3u3 = `
# 이차방정식
+ (이차식) = 0 꼴이에요. 모두 왼쪽으로 옮겼을 때 x^2 이 남아 있어야 해요. // It has the form (quadratic) = 0. After moving everything left, an x^2 must remain.
+ 해는 넣었을 때 참이 되는 값으로, 많아야 두 개예요. // A solution makes it true; there are at most two.
? x(x + 2) = x^2 + 5 는 이차방정식일까요? // Is x(x + 2) = x^2 + 5 a quadratic equation?
> x^2 + 2x = x^2 + 5 → 2x − 5 = 0
> x^2 이 사라지므로 아니다 // The x^2 cancels, so no
? x = 2 가 x^2 + ax − 10 = 0 의 해일 때 a는? // x = 2 solves x^2 + ax − 10 = 0. Find a.
> 4 + 2a − 10 = 0
> a = 3
? 위 식의 다른 한 해는? // Find the other solution of that equation.
> x^2 + 3x − 10 = (x − 2)(x + 5)
> x = −5
# 푸는 방법 고르기
+ 인수분해가 되면 가장 빨라요. (AB = 0 이면 A = 0 또는 B = 0) // Factoring is fastest when it works: if AB = 0 then A = 0 or B = 0.
+ (x − p)^2 = q 꼴이면 제곱근, 아무것도 안 되면 근의 공식! // For (x − p)^2 = q use square roots; if nothing works, use the formula!
? x^2 − 5x + 6 = 0 을 푸세요. // Solve x^2 − 5x + 6 = 0.
@ gr; -1,6,-1.5,7; P1,-5,6; p2,0; p3,0
> (x − 2)(x − 3) = 0
> x = 2 또는 x = 3 // x = 2 or x = 3
? (x − 1)^2 = 7 을 푸세요. // Solve (x − 1)^2 = 7.
> x − 1 = ±√(7)
> x = 1 ± √(7)
? x^2 = 4x 를 푸세요. // Solve x^2 = 4x.
> x로 나누면 안 된다! x(x − 4) = 0 // Do not divide by x! x(x − 4) = 0
> x = 0 또는 x = 4 // x = 0 or x = 4
# 완전제곱식 만들기
+ x의 계수의 절반을 제곱해 양쪽에 더해요. // Add the square of half the x-coefficient to both sides.
+ x^2 의 계수가 1이 아니면 먼저 나눠요. // If the x^2 coefficient is not 1, divide by it first.
? x^2 + 6x + 2 = 0 을 푸세요. // Solve x^2 + 6x + 2 = 0.
> x^2 + 6x + 9 = 7
> (x + 3)^2 = 7
> x = −3 ± √(7)
? x^2 − 8x = 9 를 완전제곱식으로 푸세요. // Solve x^2 − 8x = 9 by completing the square.
> (x − 4)^2 = 25
> x − 4 = ±5
> x = 9 또는 x = −1 // x = 9 or x = −1
? 2x^2 − 4x − 3 = 0 을 푸세요. // Solve 2x^2 − 4x − 3 = 0.
> x^2 − 2x = {3|2}
> (x − 1)^2 = {5|2}
> x = 1 ± {√(10)|2}
# 근의 공식
+ x = {−b ± √(b^2 − 4ac)|2a}. 어떤 이차방정식이든 풀 수 있어요. // x = {−b ± √(b^2 − 4ac)|2a}. It solves any quadratic equation.
+ a, b, c를 부호까지 먼저 적어 두면 실수가 줄어요. // Write down a, b, c with their signs first to avoid slips.
? x^2 + 3x + 1 = 0 을 푸세요. // Solve x^2 + 3x + 1 = 0.
> b^2 − 4ac = 9 − 4 = 5 // b² − 4ac: 9 − 4 = 5
> x = {−3 ± √(5)|2}
? 2x^2 − 5x + 1 = 0 을 푸세요. // Solve 2x^2 − 5x + 1 = 0.
> b^2 − 4ac = 25 − 8 = 17 // b² − 4ac: 25 − 8 = 17
> x = {5 ± √(17)|4}
? x^2 − 4x − 1 = 0 을 푸세요. // Solve x^2 − 4x − 1 = 0.
> x = {4 ± √(20)|2}
> √(20) = 2√(5)
> x = 2 ± √(5)
# 근의 개수
+ b^2 − 4ac 가 양수면 2개, 0이면 1개(중근), 음수면 없어요. // b^2 − 4ac positive: two roots; zero: one (double) root; negative: none.
+ 그래프로는 x축과 몇 번 만나는지예요. // On the graph it is how many times the curve meets the x-axis.
? x^2 + 2x + 5 = 0 의 근의 개수는? // How many roots does x^2 + 2x + 5 = 0 have?
@ gr; -5,3,-1,10; P1,2,5
> 4 − 20 = −16 < 0
> 0개 // none
? x^2 − 6x + 9 = 0 의 근의 개수는? // How many roots does x^2 − 6x + 9 = 0 have?
@ gr; -1,7,-1.5,9; P1,-6,9; p3,0
> 36 − 36 = 0
> 1개 (중근 x = 3) // One double root, x = 3
? x^2 − 4x + k = 0 이 중근을 가질 때 k는? // x^2 − 4x + k = 0 has a double root. Find k.
> 16 − 4k = 0
> k = 4
# 활용
+ 구한 두 값 중 문제에 맞는 것만 답이에요. 길이가 음수일 수는 없어요. // Keep only the root that fits the story. A length cannot be negative.
+ 넓이, 연속한 수, 던진 공의 높이 문제가 자주 나와요. // Areas, consecutive numbers and thrown balls are common.
? 연속한 두 자연수의 곱이 56입니다. 두 수는? // Two consecutive natural numbers have product 56. Find them.
> x(x + 1) = 56
> (x − 7)(x + 8) = 0
> 7, 8
? 가로가 세로보다 3 긴 직사각형의 넓이가 40입니다. 세로는? // A rectangle is 3 longer than it is wide and has area 40. Find the width.
@ rc; x + 3; x; 40
> x^2 + 3x − 40 = 0
> (x − 5)(x + 8) = 0
> x = 5
? 공을 던진 지 t초 뒤 높이가 20t − 5t^2 (m)입니다. 땅에 떨어지는 때는? // A ball’s height after t seconds is 20t − 5t^2 metres. When does it land?
@ gr; -0.5,5,-3,24; P-5,20,0; p4,0
> 5t(4 − t) = 0
> t = 4 (초) // t = 4 seconds`;

  W.g3u4 = `
# y = ax^2
+ a > 0 이면 아래로 볼록(그릇), a < 0 이면 위로 볼록(언덕)이에요. // a > 0 opens up like a bowl; a < 0 opens down like a hill.
+ ∣a∣가 클수록 폭이 좁아요. y축에 대해 좌우가 같아요. // The larger ∣a∣, the narrower. It is symmetric about the y-axis.
? y = 2x^2 위에 있고 x = −3 인 점은? // Which point of y = 2x^2 has x = −3?
> 2 × (−3)^2 = 18
> (−3, 18)
? y = x^2, y = 3x^2, y = {1|2}x^2 중 폭이 가장 좁은 것은? // Which is narrowest: y = x^2, y = 3x^2 or y = {1|2}x^2?
@ gr; -4,4,-1,8; P1,0,0; P3,0,0; P0.5,0,0
> 계수의 절댓값이 가장 큰 것 // The largest coefficient
> y = 3x^2
? y = ax^2 이 점 (2, −8)을 지날 때 a는? // y = ax^2 passes through (2, −8). Find a.
> 4a = −8
> a = −2
# 평행이동
+ y = a(x − p)^2 + q 의 꼭짓점은 (p, q)예요. x쪽 부호가 반대로 보이는 것을 조심! // The vertex of y = a(x − p)^2 + q is (p, q). Watch the sign in the x-part!
+ 옮겨도 모양과 폭(a)은 그대로예요. // Moving it never changes the shape or the width (a).
? y = (x − 2)^2 + 3 의 꼭짓점은? // Find the vertex of y = (x − 2)^2 + 3.
@ gr; -2,6,-1,10; P1,-4,7; p2,3,?
> (2, 3)
? y = −x^2 을 x축으로 −1, y축으로 4만큼 옮긴 식은? // Move y = −x^2 by −1 in x and 4 in y.
> y = −(x + 1)^2 + 4
? y = 2(x + 3)^2 − 5 의 축의 방정식은? // Find the axis of y = 2(x + 3)^2 − 5.
> 꼭짓점 (−3, −5)를 지나는 세로선 // The vertical line through (−3, −5)
> x = −3
# 일반형을 표준형으로
+ x^2 의 계수로 묶고, 절반의 제곱을 더하고 빼요. // Take out the x^2 coefficient, then add and subtract the square of half.
+ 괄호 밖으로 나올 때는 묶은 계수를 곱하는 것을 잊지 마세요. // When a number leaves the brackets, multiply it by the coefficient outside.
? y = x^2 − 6x + 11 을 표준형으로 바꾸세요. // Write y = x^2 − 6x + 11 in vertex form.
> (x^2 − 6x + 9) + 2
> y = (x − 3)^2 + 2
? y = 2x^2 + 8x + 5 를 표준형으로 바꾸세요. // Write y = 2x^2 + 8x + 5 in vertex form.
> 2(x^2 + 4x + 4) − 8 + 5
> y = 2(x + 2)^2 − 3
? y = −x^2 + 4x + 1 의 꼭짓점은? // Find the vertex of y = −x^2 + 4x + 1.
> −(x^2 − 4x + 4) + 4 + 1
> y = −(x − 2)^2 + 5 → (2, 5)
# 축과 만나는 점
+ y절편은 x = 0, x절편은 y = 0 을 넣어요. // Put x = 0 for the y-intercept and y = 0 for the x-intercepts.
+ x절편 둘의 한가운데에 축이 있어요. // The axis lies halfway between the x-intercepts.
? y = x^2 − 2x − 8 의 x절편은? // Find the x-intercepts of y = x^2 − 2x − 8.
@ gr; -4,6,-10,6; P1,-2,-8; p-2,0; p4,0
> (x + 2)(x − 4) = 0
> −2, 4
? 위 그래프의 축은? // What is the axis of that graph?
> {−2 + 4|2} = 1
> x = 1
? 위 그래프의 두 x절편 A, B와 y절편 C로 만든 삼각형의 넓이는? // With its x-intercepts A, B and y-intercept C, find the area of the triangle.
> AB = 6, 높이 8 // AB = 6, height 8
> {1|2} × 6 × 8 = 24
# 최댓값과 최솟값
+ a > 0 이면 꼭짓점이 가장 낮아 최솟값 q, a < 0 이면 최댓값 q예요. // a > 0: the vertex is lowest, so the minimum is q. a < 0: the maximum is q.
+ 최댓값·최솟값은 y의 값이에요. 그때의 x와 헷갈리지 마세요. // The maximum or minimum is a y-value. Do not mix it up with x.
? y = 3(x − 1)^2 + 7 의 최솟값은? // Find the minimum of y = 3(x − 1)^2 + 7.
> x = 1 일 때 7 // 7, when x = 1
? y = −x^2 + 6x 의 최댓값은? // Find the maximum of y = −x^2 + 6x.
@ gr; -1,7,-3,11; P-1,6,0; p3,9,?
> −(x − 3)^2 + 9
> 9
? 둘레가 20인 직사각형의 넓이가 가장 클 때는? // A rectangle has perimeter 20. When is its area largest?
> 넓이 = x(10 − x) = −(x − 5)^2 + 25 // Area: x(10 − x) = −(x − 5)^2 + 25
> 한 변이 5인 정사각형, 넓이 25 // A square of side 5 with area 25
# 식 구하기
+ 꼭짓점을 알면 y = a(x − p)^2 + q, x절편 둘을 알면 y = a(x − m)(x − n). // Know the vertex: y = a(x − p)^2 + q. Know both x-intercepts: y = a(x − m)(x − n).
+ 남은 한 점을 넣어 a를 구해요. // Use one more point to find a.
? 꼭짓점 (1, 2), 점 (3, 10)을 지나는 식은? // Vertex (1, 2) and through (3, 10)?
> 10 = 4a + 2 → a = 2
> y = 2(x − 1)^2 + 2
? x절편이 −1, 3이고 y절편이 6인 식은? // x-intercepts −1, 3 and y-intercept 6?
@ gr; -3,5,-3,9; P-2,4,6; p-1,0; p3,0; p0,6
> y = a(x + 1)(x − 3),  −3a = 6 → a = −2
> y = −2(x + 1)(x − 3)
? 세 점 (0, 1), (1, 4), (−1, 0)을 지나는 식은? // Through (0, 1), (1, 4) and (−1, 0)?
> c = 1 : a + b = 3,  a − b = −1 // c = 1, and a + b = 3 with a − b = −1
> a = 1, b = 2
> y = x^2 + 2x + 1`;

  W.g3u5 = `
# 삼각비의 뜻
+ sin = 높이 ÷ 빗변, cos = 밑변 ÷ 빗변, tan = 높이 ÷ 밑변. 각이 같으면 삼각형의 크기와 상관없이 같아요. // sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent. Same angle, same values, whatever the size.
+ 기준이 되는 각이 바뀌면 "높이"와 "밑변"도 바뀌어요. // When you change the angle, opposite and adjacent swap.
? 빗변 5, 높이 3, 밑변 4일 때 sin A는? // Hypotenuse 5, opposite 3, adjacent 4. Find sin A.
@ rt; 4; 3; 5; A
> {3|5}
? 빗변 13, 높이 5일 때 cos A, tan A는? // Hypotenuse 13, opposite 5. Find cos A and tan A.
@ rt; ?; 5; 13; A
> 밑변 12 (13^2 − 5^2 = 144) // Adjacent 12 (13^2 − 5^2 = 144)
> cos A = {12|13}, tan A = {5|12}
? tan A = {3|4} 일 때 sin A는? // tan A = {3|4}. Find sin A.
> 높이 3, 밑변 4 → 빗변 5 // Opposite 3, adjacent 4 → hypotenuse 5
> {3|5}
# 특수각을 외우는 법
+ 30°, 45°, 60°는 정삼각형의 절반과 정사각형의 절반에서 나와요. // 30°, 45°, 60° come from half an equilateral triangle and half a square.
+ sin은 {√(1)|2}, {√(2)|2}, {√(3)|2} 로 커지고, cos은 거꾸로예요. // sin grows {√(1)|2}, {√(2)|2}, {√(3)|2}; cos goes backwards.
? sin 30° + cos 60° 는? // Work out sin 30° + cos 60°.
@ rt; √(3); 1; 2; 30°
> {1|2} + {1|2} = 1
? tan 45° − sin^2 60° 는? // Work out tan 45° − sin² 60°.
> 1 − {3|4} = {1|4}
? 빗변이 10이고 한 각이 30°인 직각삼각형의 높이(30°의 맞은편)는? // Hypotenuse 10 and an angle of 30°. Find the side opposite 30°.
> 10 × sin 30° = 10 × {1|2} // 10 × {1|2} = 5
> 5
# 0°와 90°
+ 각이 0°에 가까워지면 높이가 0이 되어 sin 0° = 0, cos 0° = 1 이에요. // As the angle shrinks to 0° the height becomes 0: sin 0° = 0, cos 0° = 1.
+ 90°에서는 밑변이 0이라 tan 90°는 없어요. 0으로 나눌 수 없거든요. // At 90° the adjacent side is 0, so tan 90° does not exist: you cannot divide by 0.
? sin 90° + cos 0° 는? // Work out sin 90° + cos 0°.
> 1 + 1 = 2
? cos 90° × tan 45° 는? // Work out cos 90° × tan 45°.
> 0 × 1 = 0
? 0°에서 90°까지 커질 때 sin, cos, tan은 어떻게 변할까요? // From 0° to 90°, how do sin, cos and tan change?
@ gr; 0,1.7,-0.15,1.3; S1; C1; p0.785,0.707
> sin은 0 → 1 로 커진다, cos은 1 → 0 으로 작아진다 // sin grows from 0 to 1, cos shrinks from 1 to 0
> tan은 0에서 끝없이 커진다 // tan grows from 0 without limit
# 길이 구하기
+ 아는 변과 구할 변을 보고 sin, cos, tan 중 하나를 골라요. // Look at the side you know and the side you want, then pick sin, cos or tan.
+ 재기 힘든 나무나 건물의 높이는 tan으로 구해요. // Use tan for heights of trees or buildings you cannot reach.
? 나무에서 20 m 떨어져 올려다본 각이 45°입니다. 눈높이가 1.5 m일 때 나무의 높이는? // 20 m from a tree you look up at 45°. Your eyes are 1.5 m high. How tall is the tree?
@ rt; 20; ?; ; 45°
> 20 × tan 45° = 20 // 20 × 1 = 20
> 20 + 1.5 = 21.5 (m)
? 연줄 50 m가 땅과 30°를 이룹니다. 연의 높이는? // A 50 m kite string makes 30° with the ground. How high is the kite?
@ rt; ; ?; 50; 30°
> 50 × sin 30° = 25 // 50 × {1|2} = 25
? 두 변이 6, 10이고 끼인각이 60°인 삼각형의 나머지 변은? // Sides 6 and 10 with 60° between. Find the third side.
> 높이 3√(3), 밑변 나머지 10 − 3 = 7 // Height 3√(3), remaining base 10 − 3 = 7
> 27 + 49 = 76
> √(76) = 2√(19)
# 삼각형의 넓이
+ {1|2}ab sin C. 두 변과 끼인각만 있으면 돼요. // {1|2}ab sin C. Two sides and the angle between are enough.
+ 둔각이면 180°에서 뺀 각의 sin을 써요. // For an obtuse angle use the sine of 180° minus it.
? 두 변 8, 5, 끼인각 30°인 삼각형의 넓이는? // Sides 8 and 5 with 30° between. Find the area.
@ tri; ; 30°; ; 8; ; 5
> {1|2} × 8 × 5 × {1|2} = 10
? 두 변 6, 4, 끼인각 120°이면? // And sides 6 and 4 with 120°?
@ tri; 120°; ; ; ; 6; 4; obt
> sin 120° = sin 60° = {√(3)|2}
> {1|2} × 6 × 4 × {√(3)|2} = 6√(3)
? 한 변이 4인 정삼각형의 넓이는? // Find the area of an equilateral triangle of side 4.
@ tri; ; 60°; ; 4; 4; 4; eq
> {1|2} × 4 × 4 × {√(3)|2}
> 4√(3)`;

  W.g3u6 = `
# 현의 성질
+ 중심에서 현에 내린 수선은 현을 이등분해요. // The perpendicular from the centre cuts a chord in half.
+ 중심에서 같은 거리에 있는 현은 길이가 같아요. // Chords equally far from the centre are equal.
? 반지름 10, 중심에서 현까지의 거리 6일 때 현의 길이는? // Radius 10, distance 6 from the centre. Find the chord.
@ ci; ch; 10; 6; ?
> 10^2 − 6^2 = 64 → 절반은 8 // 10^2 − 6^2 = 64 → half is 8
> 16
? 현의 길이 24, 중심까지의 거리 5일 때 반지름은? // Chord 24, distance 5. Find the radius.
> 12^2 + 5^2 = 169
> 13
? 깨진 접시: 현 8, 현의 가운데에서 호까지의 높이 2일 때 반지름은? // A broken plate: chord 8 and height 2 from its middle to the arc. Find the radius.
> r^2 = (r − 2)^2 + 4^2
> 4r = 20 → r = 5
# 접선의 성질
+ 접선은 접점에서 그은 반지름과 수직이에요. // A tangent is perpendicular to the radius at the point of contact.
+ 원 밖의 한 점에서 그은 두 접선의 길이는 같아요. // Two tangents from the same outside point are equal.
? 반지름 5, OP = 13일 때 접선 PA의 길이는? // Radius 5 and OP = 13. Find the tangent PA.
@ ci; tan; ?; 5; 13
> 13^2 − 5^2 = 144
> 12
? PA, PB가 접선이고 ∠APB = 50° 일 때 ∠AOB는? // PA and PB are tangents and ∠APB = 50°. Find ∠AOB.
> 사각형의 내각의 합 360°에서 90° 둘을 뺀다 // Take two 90° angles from 360°
> 180° − 50° = 130°
? 원에 외접하는 사각형의 변이 차례로 7, 9, 8, x 입니다. x는? // A quadrilateral around a circle has sides 7, 9, 8, x in order. Find x.
> 마주 보는 변의 합이 같다: 7 + 8 = 9 + x // Opposite sides have equal sums: 7 + 8 = 9 + x
> x = 6
# 원주각의 성질
+ 원주각은 중심각의 절반이에요. 같은 호를 보면 어디서 봐도 같아요. // The angle at the circle is half the angle at the centre, and the same from anywhere on the circle.
+ 지름을 바라보는 각은 언제나 90°예요. // An angle looking at a diameter is always 90°.
? 중심각이 120°일 때 원주각은? // The central angle is 120°. Find the inscribed angle.
@ ci; in; 120°; ?
> 120° ÷ 2 = 60°
? AB가 지름이고 ∠PAB = 35° 일 때 ∠PBA는? // AB is a diameter and ∠PAB = 35°. Find ∠PBA.
> ∠APB = 90°
> 90° − 35° = 55°
? 원주각이 원 전체의 {1|6} 인 호를 볼 때 그 크기는? // An inscribed angle looks at {1|6} of the circle. How big is it?
> 중심각: 360° ÷ 6 = 60° // Central angle: 360° ÷ 6 = 60°
> 30°
# 원에 내접하는 사각형
+ 마주 보는 두 각의 합이 180°예요. // Opposite angles add to 180°.
+ 한 외각은 맞은편 내각과 같아요. // An exterior angle equals the opposite interior angle.
? 원에 내접하는 사각형의 한 각이 80°이면 맞은편 각은? // One angle of a cyclic quadrilateral is 80°. Find the opposite one.
@ ci; quad; 80°; ?
> 180° − 80° = 100°
? 한 외각이 95°일 때 맞은편 내각은? // An exterior angle is 95°. Find the opposite interior angle.
> 95°
? 네 각이 차례로 x, 2x, 100°, y 인 사각형이 원에 내접할 때 x, y는? // Angles x, 2x, 100°, y in order; the quadrilateral is cyclic. Find x and y.
> x + 100° = 180° → x = 80°
> 2x + y = 180° → y = 20°
# 접선과 현이 이루는 각
+ 접선과 현 사이의 각은 그 각 안쪽 호를 보는 원주각과 같아요. // The angle between a tangent and a chord equals the inscribed angle on the arc inside it.
+ 현이 지름이면 90°가 되어, 접선과 반지름이 수직인 것과 맞아떨어져요. // If the chord is a diameter this gives 90°, matching “tangent ⟂ radius”.
? 접선과 현 AB가 이루는 각이 65°일 때, 그 안쪽 호를 보는 원주각은? // A tangent makes 65° with chord AB. Find the inscribed angle on that arc.
> 65°
? 위 호의 중심각은? // What is the central angle of that arc?
> 65° × 2 = 130°
? 접선 AT와 현 AB가 40°이고 AB = AC 입니다. (B, C는 원 위) ∠BAC는? // Tangent AT makes 40° with chord AB, and AB = AC with C on the circle. Find ∠BAC.
@ tri; ?; 40°; 40°; ; ; ; iso
> ∠ACB = 40° (접선과 현), ∠ABC = 40° (이등변) // ∠ACB = 40° (tangent–chord), ∠ABC = 40° (isosceles)
> 180° − 80° = 100°`;

  W.g3u7 = `
# 산포도
+ 평균이 같아도 흩어진 정도는 다를 수 있어요. 그 정도를 하나의 수로 나타낸 거예요. // Two sets can share a mean but be spread differently. Spread puts that into one number.
+ 표준편차가 작을수록 평균 가까이 고르게 모여 있어요. // A smaller standard deviation means values sit closer to the mean.
? 자료 4, 6, 8 의 편차를 구하세요. // Find the deviations of 4, 6, 8.
> 평균 6 // Mean 6
> −2, 0, 2
? 편차가 −3, 1, x, 4 일 때 x는? // Deviations are −3, 1, x, 4. Find x.
> 편차의 합은 늘 0 // Deviations always add to 0
> x = −2
? 두 반의 평균이 모두 70점, 표준편차가 5점과 12점입니다. 더 고른 반은? // Two classes both average 70, with standard deviations 5 and 12. Which is more even?
@ nl; 40; 100; 10; s65,75; t70:5
> 표준편차가 작은 반 // The one with the smaller value
> 5점인 반 // The class with 5
# 분산 구하는 순서
+ 평균 → 편차 → 제곱 → 평균. 이것이 분산, 그 제곱근이 표준편차예요. // Mean → deviations → squares → mean: that is the variance. Its root is the standard deviation.
+ 제곱하는 까닭은 −와 +가 지워지지 않게 하려는 거예요. // We square so that minus and plus do not cancel.
? 2, 4, 6, 8 의 분산은? // Find the variance of 2, 4, 6, 8.
@ tb; x,2,4,6,8/d,?,?,?,?
> 평균 5, 편차 −3, −1, 1, 3 // Mean 5, deviations −3, −1, 1, 3
> (9 + 1 + 1 + 9) ÷ 4 = 5
? 위 자료의 표준편차는? // Find its standard deviation.
> √(5)
? 5개 자료의 합이 20, 제곱의 합이 90일 때 분산은? // Five values add to 20 and their squares add to 90. Find the variance.
> 평균 4 // Mean 4
> 90 ÷ 5 − 4^2 = 2
# 자료를 똑같이 바꾸면
+ 모두에 같은 수를 더하면 평균만 바뀌고 흩어진 정도는 그대로예요. // Adding the same number to all changes the mean but not the spread.
+ 모두를 a배 하면 평균과 표준편차는 a배, 분산은 a^2 배예요. // Multiplying all by a multiplies the mean and standard deviation by a, and the variance by a^2.
? 평균 60, 표준편차 8인 점수에 모두 5점씩 더하면? // Mean 60, standard deviation 8. Everyone gets 5 more. Now?
> 평균 65, 표준편차 8 // Mean 65, standard deviation 8
? 평균 10, 분산 4인 자료를 모두 3배 하면? // Mean 10, variance 4. Every value is tripled. Now?
> 평균 30 // Mean 30
> 분산 4 × 3^2 = 36 // Variance 4 × 3^2 = 36
? a, b, c의 평균이 5, 분산이 2일 때 2a + 1, 2b + 1, 2c + 1 의 평균과 분산은? // a, b, c have mean 5 and variance 2. Find the mean and variance of 2a + 1, 2b + 1, 2c + 1.
> 평균: 2 × 5 + 1 = 11 // Mean: 2 × 5 + 1 = 11
> 분산: 2^2 × 2 = 8 // Variance: 2^2 × 2 = 8
# 사분위수와 상자그림
+ 크기순으로 놓고 중앙값(Q2)을 찾은 뒤, 아래쪽 절반과 위쪽 절반의 중앙값이 Q1, Q3예요. // Sort, find the median Q2, then the medians of the lower and upper halves are Q1 and Q3.
+ 상자의 길이 Q3 − Q1 이 사분위범위. 가운데 50%가 들어 있어요. // The box length Q3 − Q1 is the interquartile range. It holds the middle 50%.
? 1, 3, 4, 6, 8, 9, 12 의 Q1, Q2, Q3는? // Find Q1, Q2, Q3 of 1, 3, 4, 6, 8, 9, 12.
> Q2 = 6
> 아래쪽 1, 3, 4 → Q1 = 3,  위쪽 8, 9, 12 → Q3 = 9 // Lower 1, 3, 4 → Q1 = 3, upper 8, 9, 12 → Q3 = 9
? 상자그림의 사분위범위는? // Find the interquartile range of this box plot.
@ bx; 2,5,9,12,20
> 12 − 5 = 7
? 위 그림에서 12 이상인 자료는 전체의 약 몇 %일까요? // In that plot, about what share of the data is 12 or more?
> Q3 위쪽은 {1|4} // Above Q3 lies {1|4}
> 25%
# 산점도
+ 점들이 오른쪽 위로 향하면 양의 상관관계, 아래로 향하면 음의 상관관계예요. // Points rising to the right: positive correlation. Falling: negative.
+ 직선에 가까이 모일수록 강해요. 상관이 있다고 원인인 것은 아니에요. // Closer to a line means stronger. Correlation is not cause.
? 그림은 어떤 상관관계일까요? // What correlation does this show?
@ sp; 1,2/2,3/3,3/4,5/5,5/6,7
> 오른쪽 위로 향한다 // It rises to the right
> 양의 상관관계 // Positive
? 산의 높이와 기온은? // Height up a mountain and temperature?
@ sp; 1,7/2,6/3,6/4,4/5,3/6,2
> 높을수록 춥다 // The higher, the colder
> 음의 상관관계 // Negative
? 신발 크기와 수학 점수의 산점도에서 초등학생 전체를 조사했더니 양의 상관이 나왔습니다. 발이 크면 수학을 잘할까요? // Across a whole primary school, shoe size and maths scores rise together. Do big feet help maths?
> 나이가 많으면 발도 크고 배운 것도 많다 // Older children have bigger feet and have learned more
> 아니다: 나이가 숨은 까닭 // No: age is the hidden reason`;
})(typeof window !== 'undefined' ? window : globalThis);
