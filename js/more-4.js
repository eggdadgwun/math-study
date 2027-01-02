/* 고1 단원. 형식은 more-lib.js 첫머리 */
(function (G) {
  const W = G.MS.moreText;

  W.h1u1 = `
# 다항식의 덧셈과 곱셈
+ 한 문자를 기준으로 차수가 높은 것부터 정리하면 실수가 줄어요. // Order the terms by the power of one letter, highest first, and slips become rare.
+ (a + b + c)^2 은 제곱 3개와 곱의 2배 3개예요. (a + b)^3 의 계수는 1, 3, 3, 1 이에요. // (a + b + c)^2 has 3 squares and 3 doubled products. (a + b)^3 has coefficients 1, 3, 3, 1.
? (x + 2)^3 을 전개하세요. // Expand (x + 2)^3.
> x^3 + 3 × 2x^2 + 3 × 4x + 8
> x^3 + 6x^2 + 12x + 8
? (2x + 3)(4x^2 − 6x + 9) 를 전개하세요. // Expand (2x + 3)(4x^2 − 6x + 9).
> (a + b)(a^2 − ab + b^2) = a^3 + b^3
> (2x)^3 + 3^3 = 8x^3 + 27
? a + b + c = 6, ab + bc + ca = 11 일 때 a^2 + b^2 + c^2 은? // a + b + c = 6 and ab + bc + ca = 11. Find a^2 + b^2 + c^2.
> 6^2 − 2 × 11 = 14
# 다항식의 나눗셈
+ 수의 나눗셈처럼 A = BQ + R 이에요. R의 차수는 B보다 낮아야 해요. // As with numbers, A = BQ + R, and R must have a lower degree than B.
+ 빠진 차수의 자리는 0으로 채우고 나눠요. // Fill missing powers with 0 before dividing.
? x^2 + 5x + 8 을 x + 2 로 나눈 몫과 나머지는? // Divide x^2 + 5x + 8 by x + 2.
> x^2 + 5x + 8 = (x + 2)(x + 3) + 2
> 몫 x + 3, 나머지 2 // Quotient x + 3, remainder 2
? x + 1 로 나눈 몫이 x^2 − 2, 나머지가 5인 다항식은? // Dividing by x + 1 gives quotient x^2 − 2 and remainder 5. Find the polynomial.
> (x + 1)(x^2 − 2) + 5
> x^3 + x^2 − 2x + 3
? 2x^3 + x − 1 을 x^2 + 1 로 나눈 나머지는? // Find the remainder of 2x^3 + x − 1 divided by x^2 + 1.
> 2x^3 + x − 1 = 2x(x^2 + 1) − x − 1
> −x − 1
# 항등식과 미정계수
+ 계수비교법: 같은 차수끼리 계수를 맞춰요. 수치대입법: 계산이 쉬운 x를 넣어요. // Either compare coefficients of equal powers, or put in easy values of x.
+ 괄호를 0으로 만드는 x를 넣으면 가장 빨라요. // Values that make a bracket 0 are the fastest.
? 3x + 5 = a(x + 1) + b 가 항등식일 때 a, b는? // 3x + 5 = a(x + 1) + b is an identity. Find a and b.
> a = 3
> x = −1 을 넣으면 b = 2 // Put x = −1: b = 2
? x^2 = a(x − 1)^2 + b(x − 1) + c 일 때 a, b, c는? // x^2 = a(x − 1)^2 + b(x − 1) + c. Find a, b, c.
> x = 1 → c = 1,  x^2 의 계수 → a = 1 // x = 1 → c = 1, coefficient of x² → a = 1
> x = 0 → 0 = 1 − b + 1 → b = 2
? (x + 1)^5 = a₀ + a₁x + … + a₅x^5 일 때 계수의 합은? // (x + 1)^5 = a₀ + a₁x + … + a₅x^5. Find the sum of the coefficients.
> x = 1 을 넣는다 // Put x = 1
> 2^5 = 32
# 나머지정리와 인수정리
+ f(x)를 x − a 로 나눈 나머지는 f(a). 직접 나눌 필요가 없어요! // The remainder of f(x) ÷ (x − a) is f(a). No long division needed!
+ f(a) = 0 이면 x − a 가 인수예요. // If f(a) = 0, then x − a is a factor.
? x^3 − 2x + 4 를 x − 2 로 나눈 나머지는? // Find the remainder of x^3 − 2x + 4 divided by x − 2.
> 8 − 4 + 4 = 8
? x^3 + ax − 6 이 x − 1 로 나누어떨어질 때 a는? // x − 1 divides x^3 + ax − 6. Find a.
> 1 + a − 6 = 0
> a = 5
? f(x)를 x − 1 로 나눈 나머지가 3, x + 1 로 나눈 나머지가 −1 입니다. x^2 − 1 로 나눈 나머지는? // f(x) leaves 3 on division by x − 1 and −1 by x + 1. What remains on division by x^2 − 1?
> 나머지를 ax + b 로 놓는다: a + b = 3, −a + b = −1 // Let it be ax + b: a + b = 3, −a + b = −1
> a = 2, b = 1
> 2x + 1
# 조립제법과 인수분해
+ 상수항의 약수를 넣어 0이 되는 수를 찾고, 조립제법으로 차수를 하나씩 낮춰요. // Try factors of the constant until you get 0, then lower the degree with synthetic division.
+ 계수를 쓸 때 빠진 차수의 0을 꼭 써요. // Write a 0 for any missing power.
? x^3 − 6x^2 + 11x − 6 을 인수분해하세요. // Factor x^3 − 6x^2 + 11x − 6.
@ tb; 1,1,−6,11,−6/,,1,?,?/,1,?,?,0
> x = 1 일 때 0 → (x − 1)(x^2 − 5x + 6) // It is 0 at x = 1 → (x − 1)(x^2 − 5x + 6)
> (x − 1)(x − 2)(x − 3)
? x^3 − 3x + 2 를 인수분해하세요. // Factor x^3 − 3x + 2.
> x = 1 일 때 0 → (x − 1)(x^2 + x − 2) // It is 0 at x = 1 → (x − 1)(x^2 + x − 2)
> (x − 1)^2(x + 2)
? x^4 − 5x^2 + 4 를 인수분해하세요. // Factor x^4 − 5x^2 + 4.
> (x^2 − 1)(x^2 − 4)
> (x + 1)(x − 1)(x + 2)(x − 2)`;

  W.h1u2 = `
# 복소수의 계산
+ i^2 = −1. i를 문자처럼 계산하고 i^2 이 나오면 −1로 바꿔요. // i^2 = −1. Treat i like a letter and replace i^2 by −1.
+ i의 거듭제곱은 i, −1, −i, 1 이 4개마다 되풀이돼요. // Powers of i repeat every 4: i, −1, −i, 1.
? (3 + 2i) + (1 − 5i) 는? // Work out (3 + 2i) + (1 − 5i).
> 4 − 3i
? (2 + i)(3 − i) 는? // Work out (2 + i)(3 − i).
> 6 − 2i + 3i − i^2
> 7 + i
? i^50 의 값은? // Find i^50.
> 50 = 4 × 12 + 2
> i^2 = −1
# 켤레복소수
+ a + bi 의 짝은 a − bi. 더하면 2a, 곱하면 a^2 + b^2 으로 모두 실수예요. // The partner of a + bi is a − bi. Their sum 2a and product a^2 + b^2 are both real.
+ 분모에 i가 있으면 짝을 위아래에 곱해 없애요. // To clear i from the bottom, multiply top and bottom by the partner.
? 3 + 4i 와 그 켤레복소수의 곱은? // Multiply 3 + 4i by its conjugate.
> 3^2 + 4^2 = 25
? {1|1 + i} 을 a + bi 꼴로 나타내세요. // Write {1|1 + i} as a + bi.
> {1 − i|(1 + i)(1 − i)} = {1 − i|2}
> {1|2} − {1|2}i
? {2 + i|1 − i} 는? // Work out {2 + i|1 − i}.
> {(2 + i)(1 + i)|2} = {1 + 3i|2}
# 판별식
+ D = b^2 − 4ac. 양수면 서로 다른 두 실근, 0이면 중근, 음수면 서로 다른 두 허근이에요. // D = b^2 − 4ac. Positive: two real roots. Zero: a double root. Negative: two complex roots.
+ b가 짝수면 D ÷ 4 = (b의 절반)² − ac 로 하면 수가 작아요. // If b is even, D ÷ 4 = (half of b)² − ac keeps the numbers small.
? x^2 − 3x + 5 = 0 의 근은 어떤 수일까요? // What kind of roots does x^2 − 3x + 5 = 0 have?
@ gr; -2,5,-1,10; P1,-3,5
> 9 − 20 = −11 < 0
> 서로 다른 두 허근 // Two complex roots
? x^2 + 4x + k = 0 이 실근을 가질 k의 범위는? // For which k does x^2 + 4x + k = 0 have real roots?
> 16 − 4k ≥ 0
> k ≤ 4
? x^2 + 2kx + k + 2 = 0 이 중근을 갖는 k는? // Find k so that x^2 + 2kx + k + 2 = 0 has a double root.
> k^2 − k − 2 = 0
> (k − 2)(k + 1) = 0
> k = 2 또는 −1 // k is 2 or −1
# 근과 계수의 관계
+ ax^2 + bx + c = 0 의 두 근의 합은 −{b|a}, 곱은 {c|a}. 근을 구하지 않아도 돼요. // For ax^2 + bx + c = 0 the roots add to −{b|a} and multiply to {c|a}, without solving.
+ 두 근의 합과 곱을 알면 x^2 − (합)x + (곱) = 0 으로 식을 만들어요. // From the sum and product build x^2 − (sum)x + (product) = 0.
? 2x^2 − 6x + 3 = 0 의 두 근의 합과 곱은? // Find the sum and product of the roots of 2x^2 − 6x + 3 = 0.
> 합 {6|2} = 3 // Sum {6|2} = 3
> 곱 {3|2} // Product {3|2}
? 두 근 α, β가 x^2 − 4x + 1 = 0 의 해일 때 α^2 + β^2 은? // α, β solve x^2 − 4x + 1 = 0. Find α^2 + β^2.
> (α + β)^2 − 2αβ // (α + β)² − 2αβ
> 16 − 2 = 14
? 3 + √(2) 가 한 근인 계수가 유리수인 이차방정식(x^2 의 계수 1)은? // Which quadratic with rational coefficients (leading 1) has root 3 + √(2)?
> 다른 근 3 − √(2): 합 6, 곱 9 − 2 = 7 // Other root 3 − √(2): sum 6, product 9 − 2 = 7
> x^2 − 6x + 7 = 0
# 이차함수와 방정식
+ y = f(x)와 직선의 교점의 x좌표는 두 식을 같다고 놓은 방정식의 근이에요. // The x-coordinates where y = f(x) meets a line are the roots of the two set equal.
+ 접하면 D = 0, 두 점에서 만나면 D > 0, 만나지 않으면 D < 0. // Touching: D = 0. Two crossings: D > 0. None: D < 0.
? y = x^2 − 1 과 y = x + 1 의 교점은? // Where do y = x^2 − 1 and y = x + 1 meet?
@ gr; -3,4,-2,6; P1,0,-1; P1,1; p-1,0; p2,3
> x^2 − x − 2 = 0 → x = −1, 2
> (−1, 0), (2, 3)
? y = x^2 + 2x + k 가 x축에 접할 때 k는? // y = x^2 + 2x + k touches the x-axis. Find k.
> 4 − 4k = 0
> k = 1
? −1 ≤ x ≤ 3 에서 y = x^2 − 4x + 1 의 최댓값과 최솟값은? // For −1 ≤ x ≤ 3, find the maximum and minimum of y = x^2 − 4x + 1.
> (x − 2)^2 − 3 : 꼭짓점 x = 2 는 범위 안 // (x − 2)² − 3: the vertex x = 2 is inside
> 최솟값 −3, 최댓값은 x = −1 일 때 6 // Minimum −3, maximum 6 at x = −1
# 이차부등식
+ 그래프가 x축보다 위인 곳이 > 0, 아래인 곳이 < 0 이에요. // Where the graph is above the x-axis it is > 0; below, < 0.
+ 근이 α < β 이면 (x − α)(x − β) < 0 은 사이, > 0 은 바깥이에요. // With roots α < β, (x − α)(x − β) < 0 means between; > 0 means outside.
? x^2 − x − 6 < 0 을 푸세요. // Solve x^2 − x − 6 < 0.
@ gr; -4,5,-8,8; P1,-1,-6; p-2,0; p3,0
> (x + 2)(x − 3) < 0
> −2 < x < 3
? x^2 − 4x + 3 ≥ 0 을 푸세요. // Solve x^2 − 4x + 3 ≥ 0.
@ gr; -1,5,-2,8; P1,-4,3; p1,0; p3,0
> (x − 1)(x − 3) ≥ 0
> x ≤ 1 또는 x ≥ 3 // x ≤ 1 or x ≥ 3
? 모든 x에 대해 x^2 + 2x + k > 0 일 때 k의 범위는? // x^2 + 2x + k > 0 for every x. Find the range of k.
> D < 0 : 4 − 4k < 0
> k > 1`;

  W.h1u3 = `
# 합의 법칙과 곱의 법칙
+ 겹치지 않는 경우끼리는 더하고, 잇달아 고르면 곱해요. // Add separate cases; multiply choices made one after another.
+ 겹치는 것이 있으면 한 번 빼 줘요. // If cases overlap, subtract the overlap once.
? 1부터 30까지에서 3의 배수 또는 5의 배수의 개수는? // From 1 to 30, how many are multiples of 3 or 5?
@ vn; 8; 2; 4; 16; 3; 5
> 10 + 6 − 2 = 14
? 72의 양의 약수의 개수는? // How many positive factors has 72?
> 72 = 2^3 × 3^2
> 4 × 3 = 12
? 0, 1, 2, 3, 4로 만들 수 있는 서로 다른 숫자의 세 자리 수는? // How many 3-digit numbers with different digits use 0, 1, 2, 3, 4?
@ ce; 4,4,3; ×
> 백의 자리는 0을 빼고 4가지, 십의 자리 4가지, 일의 자리 3가지 // Hundreds: 4 (not 0); tens: 4; ones: 3
> 4 × 4 × 3 = 48
# 순열
+ nPr 은 n개에서 r개를 골라 줄 세우는 수. n부터 하나씩 줄이며 r개를 곱해요. // nPr counts choosing r of n in order: multiply r numbers going down from n.
+ 0! = 1 로 정하면 공식이 모두 맞아떨어져요. // Setting 0! = 1 keeps every formula working.
? 5P2 의 값은? // Find 5P2.
> 5 × 4 = 20
? 6명 중 회장, 부회장, 총무를 뽑는 방법은? // Choose a president, vice-president and treasurer from 6.
@ ce; 6,5,4; ×
> 6 × 5 × 4 = 120
? nP2 = 72 일 때 n은? // nP2 = 72. Find n.
> n(n − 1) = 72
> 9 × 8 = 72 → n = 9
# 이웃하거나 이웃하지 않는 배열
+ 이웃: 하나로 묶어 세고, 묶음 안의 순서를 곱해요. // Together: tie into one block, then multiply by the orders inside.
+ 이웃하지 않음: 다른 것을 먼저 세우고, 그 사이와 양 끝에 끼워 넣어요. // Apart: line up the others first, then slip these into the gaps and ends.
? A, B, C, D, E 중 A와 B가 이웃하는 배열은? // Arrange A to E with A and B together.
> 묶으면 4개: 4 × 3 × 2 × 1 = 24 // As a block there are 4: 4 × 3 × 2 × 1 = 24
> 24 × 2 = 48
? 남학생 3명, 여학생 2명을 여학생끼리 이웃하지 않게 세우는 방법은? // Line up 3 boys and 2 girls with the girls apart.
@ ce; ∨,B,∨,B,∨,B,∨
> 남학생: 3 × 2 × 1 = 6 // Boys: 3 × 2 × 1 = 6
> 틈 4곳 중 2곳: 4 × 3 = 12 // 2 of the 4 gaps: 4 × 3 = 12
> 6 × 12 = 72
? 남학생 3명과 여학생 3명이 번갈아 서는 방법은? // 3 boys and 3 girls alternate. How many ways?
> 남학생 6가지, 여학생 6가지, 시작하는 쪽 2가지 // Boys 6, girls 6, who starts 2
> 6 × 6 × 2 = 72
# 조합
+ 순서 없이 고르기만 해요. 순열을 r! 로 나눈 거예요. // Only choosing, no order: a permutation divided by r!.
+ r개를 고르는 것은 버릴 n − r 개를 고르는 것과 같아요. // Choosing r to keep is the same as choosing n − r to leave.
? 7C2 의 값은? // Find 7C2.
> {7 × 6|2} = 21
? 10C8 을 쉽게 구하세요. // Find 10C8 the easy way.
> 10C8 = 10C2 // 10C8 is the same as 10C2
> {10 × 9|2} = 45
? 원 위의 7개 점으로 만들 수 있는 삼각형은? // How many triangles can 7 points on a circle make?
> 7C3 // 7C3
> {7 × 6 × 5|6} = 35
# 적어도
+ 전체에서 "하나도 없는" 경우를 빼는 것이 가장 빨라요. // Fastest: all cases minus the “none” cases.
+ "적어도 1명"의 반대는 "0명"이에요. "1명"이 아니에요. // The opposite of “at least one” is “none”, not “one”.
? 남 4명, 여 3명 중 2명을 뽑을 때 여학생이 적어도 1명인 경우는? // Pick 2 from 4 boys and 3 girls with at least one girl.
> 전체 21, 모두 남학생 6 // All 21, only boys 6
> 21 − 6 = 15
? A, B, C, D, E를 한 줄로 세울 때 적어도 한쪽 끝에 A 또는 B가 오는 경우는? // Line up A to E with A or B at one end or both.
> 양 끝이 모두 C, D, E: 3 × 2 × 6 = 36 // Both ends from C, D, E: 3 × 2 × 6 = 36
> 120 − 36 = 84
? 1에서 9까지에서 서로 다른 3개를 뽑아 곱이 짝수인 경우는? // Choose 3 different numbers from 1 to 9 with an even product.
> 모두 홀수: 5C3 → 10가지 // All odd: 5C3 → 10
> 84 − 10 = 74`;

  W.h1u4 = `
# 행렬의 뜻
+ 수를 직사각형으로 늘어놓은 것. 2 × 3 행렬은 행이 2개, 열이 3개예요. // Numbers in a rectangle. A 2 × 3 matrix has 2 rows and 3 columns.
+ a₂₃은 2행 3열의 수. 행을 먼저, 열을 나중에 읽어요. // a₂₃ sits in row 2, column 3. Read the row first.
? A = ⟦3,1,4;0,5,2⟧ 의 크기와 a₂₁은? // Give the size of A = ⟦3,1,4;0,5,2⟧ and a₂₁.
> 2 × 3 행렬 // A 2 × 3 matrix
> 2행 1열: 0 // Row 2, column 1: 0
? a_ij = i + 2j 인 2 × 2 행렬은? // Write the 2 × 2 matrix with entry i + 2j in row i, column j.
> 1행: 1 + 2, 1 + 4,  2행: 2 + 2, 2 + 4 // Row 1: 1 + 2, 1 + 4. Row 2: 2 + 2, 2 + 4
> ⟦3,5;4,6⟧
? ⟦x,3;2,y⟧ = ⟦5,3;2,x − 1⟧ 일 때 y는? // ⟦x,3;2,y⟧ = ⟦5,3;2,x − 1⟧. Find y.
> x = 5
> y = 5 − 1 = 4
# 덧셈, 뺄셈, 실수배
+ 크기가 같을 때만 더할 수 있고, 같은 자리끼리 더해요. // Only equal sizes add, entry by entry.
+ 실수배는 모든 자리에 곱해요. // A number multiplies every entry.
? ⟦1,2;3,4⟧ + ⟦5,0;−1,2⟧ 는? // Work out ⟦1,2;3,4⟧ + ⟦5,0;−1,2⟧.
> ⟦6,2;2,6⟧
? A = ⟦2,−1;0,3⟧ 일 때 3A는? // A = ⟦2,−1;0,3⟧. Find 3A.
> ⟦6,−3;0,9⟧
? 2X + A = B 이고 A = ⟦1,0;2,1⟧, B = ⟦5,4;0,3⟧ 일 때 X는? // 2X + A = B with A = ⟦1,0;2,1⟧ and B = ⟦5,4;0,3⟧. Find X.
> B − A = ⟦4,4;−2,2⟧
> X = ⟦2,2;−1,1⟧
# 곱셈
+ 앞 행렬의 행과 뒤 행렬의 열을 짝지어 곱하고 더해요. // Pair a row of the first with a column of the second; multiply and add.
+ (m × n)(n × p)처럼 가운데 수가 같아야 곱할 수 있어요. // (m × n)(n × p): the middle numbers must match.
? ⟦1,2⟧ ⟦3;4⟧ 는? // Work out ⟦1,2⟧ ⟦3;4⟧.
> 1 × 3 + 2 × 4 = 11
? ⟦1,2;0,1⟧ ⟦3,1;2,5⟧ 는? // Work out ⟦1,2;0,1⟧ ⟦3,1;2,5⟧.
> 1행: 3 + 4, 1 + 10 // Row 1: 3 + 4, 1 + 10
> 2행: 2, 5 // Row 2: 2, 5
> ⟦7,11;2,5⟧
? 사과 2개, 배 3개를 삽니다. 값이 가게 가: 800원, 1000원, 나: 900원, 900원일 때 행렬로 구하면? // Buy 2 apples and 3 pears. Shop P: 800 and 1000; shop Q: 900 and 900. Use a matrix.
> ⟦800,1000;900,900⟧ ⟦2;3⟧
> ⟦4600;4500⟧ : 나 가게가 싸다 // ⟦4600;4500⟧: shop Q is cheaper
# 곱셈의 성질
+ AB와 BA는 보통 달라요! 순서를 함부로 바꾸면 안 돼요. // AB and BA usually differ! Never swap the order.
+ 그래서 (A + B)^2 = A^2 + AB + BA + B^2 이에요. // So (A + B)^2 = A^2 + AB + BA + B^2.
? A = ⟦0,1;0,0⟧, B = ⟦1,0;0,0⟧ 일 때 AB와 BA는? // A = ⟦0,1;0,0⟧, B = ⟦1,0;0,0⟧. Find AB and BA.
> AB = ⟦0,0;0,0⟧
> BA = ⟦0,1;0,0⟧
? 위에서 AB = O 인데 A, B는 영행렬일까요? // Above AB is the zero matrix. Is A or B zero?
> 둘 다 영행렬이 아니다 // Neither is
> 수와 달리 AB = O 여도 A ≠ O, B ≠ O 일 수 있다 // Unlike numbers, AB = O can happen with A ≠ O and B ≠ O
? AB = BA 일 때 (A + B)(A − B)는? // If AB = BA, simplify (A + B)(A − B).
> A^2 − AB + BA − B^2
> A^2 − B^2
# 단위행렬과 영행렬
+ E는 수의 1, O는 수의 0과 같은 일을 해요. // E acts like the number 1 and O like 0.
+ A^2, A^3 을 구해 보면 규칙이 보여 큰 거듭제곱도 쉬워져요. // Work out A^2, A^3 to spot a pattern for large powers.
? A = ⟦1,1;0,1⟧ 일 때 A^2, A^3 은? // A = ⟦1,1;0,1⟧. Find A^2 and A^3.
> A^2 = ⟦1,2;0,1⟧,  A^3 = ⟦1,3;0,1⟧
? 위의 A로 A^100 은? // For that A, find A^100.
> 오른쪽 위의 수가 지수와 같다 // The top-right entry equals the power
> ⟦1,100;0,1⟧
? A^2 = E 일 때 A^7 은? // If A^2 = E, find A^7.
> A^6 = (A^2)^3 = E
> A^7 = A`;

  W.h1u5 = `
# 거리와 내분점
+ 거리는 가로 차이와 세로 차이로 만든 직각삼각형의 빗변이에요. // The distance is the hypotenuse of the triangle made by the across and up differences.
+ m : n 내분점은 먼 쪽 점의 좌표에 m을 곱해요. (대각선으로 곱하기) // For m : n, multiply the far point by m: cross-multiply.
? (1, 2)와 (5, 5) 사이의 거리는? // Find the distance between (1, 2) and (5, 5).
@ rt; 4; 3; ?
> √(4^2 + 3^2) = 5
? A(0, 1), B(6, 4)를 1 : 2로 내분하는 점은? // Divide A(0, 1), B(6, 4) in the ratio 1 : 2.
> x: {1 × 6 + 2 × 0|3} = 2
> y: {1 × 4 + 2 × 1|3} = 2
> (2, 2)
? x축 위에서 A(1, 3), B(5, 1)과 같은 거리에 있는 점은? // Which point on the x-axis is equally far from A(1, 3) and B(5, 1)?
> (x − 1)^2 + 9 = (x − 5)^2 + 1
> 8x = 16
> x = 2, (2, 0)
# 삼각형의 무게중심
+ 세 꼭짓점의 좌표의 평균이에요. // It is the average of the three vertices.
+ 중선을 2 : 1로 나누는 점이라 이렇게 돼요. // It comes from dividing a median 2 : 1.
? (0, 0), (6, 0), (3, 9)의 무게중심은? // Find the centroid of (0, 0), (6, 0), (3, 9).
@ gr; -1,8,-1,10; G0,0,6,0; G6,0,3,9; G3,9,0,0; p3,3,?
> {0 + 6 + 3|3} = 3,  {0 + 0 + 9|3} = 3
> (3, 3)
? 두 꼭짓점이 (1, 2), (4, −1), 무게중심이 (2, 3)일 때 나머지 꼭짓점은? // Two vertices are (1, 2), (4, −1) and the centroid is (2, 3). Find the third.
> 1 + 4 + x = 6 → x = 1
> 2 − 1 + y = 9 → y = 8
> (1, 8)
? A(2, 5), B(−1, 1), C(5, 0)의 무게중심 G와 원점 사이의 거리는? // A(2, 5), B(−1, 1), C(5, 0). How far is the centroid from the origin?
> G(2, 2)
> √(4 + 4) = 2√(2)
# 직선의 방정식
+ 한 점과 기울기만 알면 y − y₁ = m(x − x₁). // One point and the slope give y − y₁ = m(x − x₁).
+ 평행하면 기울기가 같고, 수직이면 기울기의 곱이 −1이에요. // Parallel: equal slopes. Perpendicular: slopes multiply to −1.
? (2, 3)을 지나고 기울기 4인 직선은? // Slope 4 through (2, 3)?
> y − 3 = 4(x − 2)
> y = 4x − 5
? y = 2x + 1 에 수직이고 (4, 1)을 지나는 직선은? // Perpendicular to y = 2x + 1 through (4, 1)?
@ gr; -2,6,-2,6; P2,1; P-0.5,3; p4,1; p0.8,2.6
> 기울기 −{1|2} // Slope −{1|2}
> y = −{1|2}x + 3
? A(1, 2), B(5, 4)의 수직이등분선은? // Find the perpendicular bisector of A(1, 2) and B(5, 4).
> 중점 (3, 3), AB의 기울기 {1|2} // Midpoint (3, 3), slope of AB {1|2}
> 기울기 −2 : y = −2x + 9 // Slope −2: y = −2x + 9
# 점과 직선 사이의 거리
+ 직선을 ax + by + c = 0 꼴로 바꾼 뒤 점을 넣어요. // Write the line as ax + by + c = 0, then put the point in.
+ 평행한 두 직선 사이의 거리는 한 직선 위의 아무 점이나 골라 구해요. // For parallel lines, pick any point on one and measure to the other.
? 원점과 3x + 4y − 10 = 0 사이의 거리는? // Find the distance from the origin to 3x + 4y − 10 = 0.
> {10|√(9 + 16)} = 2
? (3, −1)과 y = 2x + 3 사이의 거리는? // Find the distance from (3, −1) to y = 2x + 3.
> 2x − y + 3 = 0 // 2x − y + 3 = 0
> {6 + 1 + 3|√(5)} = {10|√(5)} = 2√(5)
? x + y = 1 과 x + y = 5 사이의 거리는? // Find the distance between x + y = 1 and x + y = 5.
@ gr; -1,6,-1,6; P-1,1; P-1,5; G0.5,0.5,2.5,2.5; g0.5,0.5; g2.5,2.5
> (1, 0)에서 x + y − 5 = 0 까지 // From (1, 0) to x + y − 5 = 0
> {4|√(2)} = 2√(2)
# 원과 직선
+ (중심까지의 거리)와 반지름을 비교해요. 같으면 접해요. // Compare the distance to the centre with the radius: equal means tangent.
+ 원 위의 점 (x₁, y₁)에서 x^2 + y^2 = r^2 의 접선은 x₁x + y₁y = r^2 이에요. // The tangent to x^2 + y^2 = r^2 at (x₁, y₁) is x₁x + y₁y = r^2.
? 중심 (2, −1), 반지름 3인 원의 방정식은? // Centre (2, −1), radius 3?
@ gr; -3,7,-5,3; O2,-1,3,3; p2,-1
> (x − 2)^2 + (y + 1)^2 = 9
? x^2 + y^2 = 25 위의 점 (3, 4)에서의 접선은? // Find the tangent to x^2 + y^2 = 25 at (3, 4).
> 3x + 4y = 25
? x^2 + y^2 = 5 와 y = 2x + k 가 접할 때 k는? // y = 2x + k touches x^2 + y^2 = 5. Find k.
> {∣k∣|√(5)} = √(5)
> ∣k∣ = 5
> k는 5 또는 −5 // k is 5 or −5
# 도형의 이동
+ x축으로 a만큼 옮기면 식에는 x 대신 x − a 를 넣어요. 점은 +, 식은 − 예요. // Moving a right: replace x by x − a. Points add; equations subtract.
+ y = x 에 대한 대칭은 x와 y를 바꾸면 돼요. // Reflection in y = x just swaps x and y.
? x^2 + y^2 = 4 를 x축으로 3, y축으로 −1만큼 옮기면? // Move x^2 + y^2 = 4 by 3 in x and −1 in y.
> (x − 3)^2 + (y + 1)^2 = 4
? y = 2x − 1 을 y축에 대해 대칭이동하면? // Reflect y = 2x − 1 in the y-axis.
> x 대신 −x // Replace x by −x
> y = −2x − 1
? A(1, 2)에서 x축 위의 점 P를 거쳐 B(5, 4)로 갈 때 가장 짧은 길이는? // Go from A(1, 2) to a point P on the x-axis and on to B(5, 4). Find the shortest length.
@ gr; -1,7,-3,5; G1,-2,5,4; p1,2,A; p5,4,B; p1,-2,A′
> A를 접어 A′(1, −2) // Reflect A to A′(1, −2)
> √(4^2 + 6^2) = √(52) = 2√(13)`;

  W.h1u6 = `
# 집합과 원소
+ 들어가는지 아닌지가 분명해야 집합이에요. "큰 수들"은 집합이 아니에요. // Membership must be clear. “Big numbers” is not a set.
+ 원소는 2 ∈ A, 집합은 B ⊂ A 처럼 써요. // Use ∈ for a member and ⊂ for a set inside a set.
? "10보다 작은 소수의 모임"의 원소는? // List the elements of “primes less than 10”.
@ ce; 2,3,5,7
> 2, 3, 5, 7
? "맛있는 과일의 모임"은 집합일까요? // Is “tasty fruits” a set?
> 사람마다 다르다 // People disagree
> 집합이 아니다 // Not a set
? A의 원소가 1, 2, 3 이고 B는 A의 두 원소의 합(같은 원소 두 번 가능)의 집합입니다. B의 원소의 개수는? // A has 1, 2, 3. B is all sums of two elements of A (repeats allowed). How many elements has B?
> 2, 3, 4, 5, 6
> 5개 // 5
# 부분집합의 개수
+ 원소마다 "넣는다 / 안 넣는다" 2가지라 2^n 이에요. // Each element is in or out, so there are 2^n subsets.
+ 꼭 넣을 것과 꼭 뺄 것을 정하면 나머지만 세요. // Fix what must be in or out, then count only the rest.
? 원소가 4개인 집합의 부분집합의 개수는? // How many subsets has a 4-element set?
@ ce; 2,2,2,2; ×
> 2^4 = 16
? 1, 2, 3, 4, 5의 부분집합 중 1을 포함하고 2를 포함하지 않는 것은? // How many subsets of 1, 2, 3, 4, 5 contain 1 but not 2?
> 나머지 3개만 고른다 // Only 3 are free
> 2^3 = 8
? 진부분집합이 31개인 집합의 원소의 개수는? // A set has 31 proper subsets. How many elements?
> 자기 자신까지 32 = 2^5 // With itself, 32 = 2^5
> 5
# 집합의 연산
+ ∪는 둘 중 하나라도, ∩는 둘 다, 여집합은 바깥이에요. // ∪: in either. ∩: in both. Complement: outside.
+ 합집합의 개수는 겹친 부분을 한 번 빼요. // For the size of a union, subtract the overlap once.
? A는 1, 2, 3, 4, B는 3, 4, 5일 때 A ∩ B는? // A has 1, 2, 3, 4 and B has 3, 4, 5. Find A ∩ B.
@ vn; 1, 2; 3, 4; 5
> 3, 4
? n(A) = 18, n(B) = 15, n(A ∩ B) = 7 일 때 n(A ∪ B)는? // n(A) = 18, n(B) = 15, n(A ∩ B) = 7. Find n(A ∪ B).
@ vn; 11; 7; 8
> 18 + 15 − 7 = 26
? 40명 중 개를 기르는 사람 20명, 고양이 14명, 둘 다 없는 사람 11명입니다. 둘 다 기르는 사람은? // Of 40 people 20 have dogs, 14 cats and 11 neither. How many have both?
> 적어도 하나: 40 − 11 = 29 // At least one: 40 − 11 = 29
> 20 + 14 − 29 = 5
# 명제와 조건
+ 참인지 거짓인지 분명한 문장이 명제예요. 반례 하나면 거짓이 돼요. // A statement is clearly true or false. One counterexample makes it false.
+ "모든"의 부정은 "어떤 … 아니다"예요. // The negation of “all” is “some … not”.
? "x가 4의 배수이면 x는 2의 배수이다"는 참일까요? // Is “if x is a multiple of 4 then it is a multiple of 2” true?
> 4의 배수의 집합이 2의 배수의 집합 안에 있다 // Multiples of 4 lie inside multiples of 2
> 참 // True
? "x^2 = 9 이면 x = 3 이다"의 반례는? // Give a counterexample to “if x^2 = 9 then x = 3”.
> x = −3
? "모든 학생은 안경을 썼다"의 부정은? // Negate “every student wears glasses”.
> 안경을 쓰지 않은 학생이 있다 // Some student does not wear glasses
# 역, 대우, 필요충분조건
+ 대우는 뒤집고 부정한 것. 원래 명제와 참·거짓이 늘 같아요. // The contrapositive swaps and negates. It always has the same truth value.
+ p → q 가 참이면 p는 충분조건, q는 필요조건이에요. 화살을 쏘는 쪽이 충분! // If p → q is true, p is sufficient and q is necessary.
? "비가 오면 땅이 젖는다"의 대우는? // Give the contrapositive of “if it rains, the ground is wet”.
> 땅이 젖지 않았으면 비가 오지 않은 것이다 // If the ground is not wet, it did not rain
? x = 2 는 x^2 = 4 이기 위한 어떤 조건일까요? // How does “x = 2” relate to “x^2 = 4”?
> x = 2 → x^2 = 4 는 참, 거꾸로는 x = −2 때문에 거짓 // Forward is true; backward fails at x = −2
> 충분조건 // Sufficient, not necessary
? "두 자연수의 곱이 홀수이면 두 수 모두 홀수이다"를 대우로 증명하세요. // Prove by contrapositive: “if a product of natural numbers is odd, both are odd”.
> 대우: 둘 중 하나가 짝수이면 곱은 짝수 // Contrapositive: if one is even, the product is even
> 짝수 2k에 무엇을 곱해도 2의 배수이므로 참 // 2k times anything is a multiple of 2, so it is true
# 절대부등식
+ 모든 실수에서 성립하는 부등식이에요. 제곱은 0 이상이라는 것이 핵심이에요. // It holds for all real numbers. The key fact: a square is never negative.
+ a, b > 0 이면 {a + b|2} ≥ √(ab). 등호는 a = b 일 때예요. // For a, b > 0, {a + b|2} ≥ √(ab), with equality when a = b.
? a^2 + b^2 ≥ 2ab 인 까닭은? // Why is a^2 + b^2 ≥ 2ab?
> a^2 − 2ab + b^2 = (a − b)^2 ≥ 0 // a² − 2ab + b² equals (a − b)² ≥ 0
? x > 0 일 때 x + {9|x} 의 최솟값은? // For x > 0, find the minimum of x + {9|x}.
> 2√(x × {9|x}) = 2 × 3 // 2 × √(9) = 6
> 6 (x = 3 일 때) // 6, at x = 3
? 길이 20인 끈으로 만든 직사각형의 넓이의 최댓값은? // A string of length 20 makes a rectangle. Find the largest area.
@ rc; a; b; ab
> a + b = 10, {10|2} ≥ √(ab) // a + b = 10 and {10|2} ≥ √(ab)
> ab ≤ 25`;

  W.h1u7 = `
# 함수의 종류
+ 일대일함수: 다른 x는 다른 y로. 일대일대응: 거기에 치역 = 공역까지. // One-to-one: different x give different y. A bijection also covers the whole codomain.
+ 그래프에 가로선을 그어 두 번 만나면 일대일이 아니에요. // If a horizontal line hits the graph twice, it is not one-to-one.
? y = x^2 은 일대일함수일까요? // Is y = x^2 one-to-one?
@ gr; -3,3,-1,6; P1,0,0; Y4; p-2,4; p2,4
> f(2) = f(−2) = 4 // Both 2 and −2 go to 4
> 아니다 // No
? 원소 3개에서 원소 3개로 가는 일대일대응의 개수는? // How many bijections are there from 3 elements to 3 elements?
> 3 × 2 × 1 = 6
? 원소 2개에서 원소 3개로 가는 함수의 개수는? // How many functions are there from 2 elements to 3 elements?
> 첫째 3가지, 둘째 3가지 // 3 choices for each
> 3^2 = 9
# 합성함수
+ (f∘g)(x) = f(g(x)). 안쪽(뒤에 쓴 것)부터 계산해요. // (f∘g)(x) = f(g(x)). Work from the inside.
+ f∘g 와 g∘f 는 보통 달라요. 양말 신고 신발 신기와 그 반대처럼! // f∘g and g∘f usually differ, like socks then shoes!
? f(x) = 2x + 1, g(x) = x^2 일 때 (f∘g)(3)은? // f(x) = 2x + 1, g(x) = x^2. Find (f∘g)(3).
@ ce; 3,9,19; →
> g(3) = 9
> f(9) = 19
? 위에서 (g∘f)(3)은? // And (g∘f)(3)?
> f(3) = 7
> g(7) = 49
? f(x) = x + 2, (g∘f)(x) = 3x + 1 일 때 g(x)는? // f(x) = x + 2 and (g∘f)(x) = 3x + 1. Find g(x).
> x + 2 = t → x = t − 2
> g(t) = 3(t − 2) + 1 = 3t − 5 // 3(t − 2) + 1 = 3t − 5
> g(x) = 3x − 5
# 역함수
+ y에서 x로 되돌아가는 함수. 일대일대응일 때만 있어요. // It goes back from y to x, and exists only for bijections.
+ x에 대해 푼 뒤 x와 y를 바꿔요. 그래프는 y = x 에 대해 대칭이에요. // Solve for x, then swap x and y. The graphs mirror each other in y = x.
? y = 2x − 6 의 역함수는? // Find the inverse of y = 2x − 6.
@ gr; -7,5,-7,5; P2,-6; P0.5,3; P1,0
> x = {y + 6|2}
> y = {1|2}x + 3
? f(x) = 3x + a 이고 f의 역함수에 7을 넣으면 2일 때 a는? // f(x) = 3x + a and the inverse sends 7 to 2. Find a.
> f(2) = 7 : 6 + a = 7
> a = 1
? f(x) = x^2 (x ≥ 0)의 역함수에 25를 넣으면? // f(x) = x^2 for x ≥ 0. What does its inverse give at 25?
> x^2 = 25, x ≥ 0
> 5
# 유리함수
+ y = {k|x − p} + q 의 점근선은 x = p, y = q 예요. // y = {k|x − p} + q has asymptotes x = p and y = q.
+ 분자를 분모로 나누어 이 꼴로 바꿔요. // Divide the top by the bottom to reach this form.
? y = {2|x − 1} + 3 의 점근선은? // Find the asymptotes of y = {2|x − 1} + 3.
@ gr; -4,6,-3,9; H2,1,3; V1; Y3
> x = 1,  y = 3
? y = {3x + 1|x − 2} 를 바꾸면? // Rewrite y = {3x + 1|x − 2}.
> 3x + 1 = 3(x − 2) + 7
> y = {7|x − 2} + 3
? y = {ax + 1|x + b} 의 점근선이 x = −2, y = 4 일 때 a, b는? // y = {ax + 1|x + b} has asymptotes x = −2, y = 4. Find a and b.
> x + b = 0 → b = 2 // x + b vanishes at −2 → b = 2
> x가 크면 y → a → a = 4 // For large x, y → a → a = 4
# 무리함수
+ √ 안은 0 이상, √ 의 값도 0 이상이에요. 시작점부터 한쪽으로만 뻗어요. // The inside and the value of a root are both ≥ 0, so the graph starts at a point and goes one way.
+ y = √(a(x − p)) + q 는 (p, q)에서 시작해요. // y = √(a(x − p)) + q starts at (p, q).
? y = √(x − 2) + 1 의 정의역과 치역은? // Find the domain and range of y = √(x − 2) + 1.
@ gr; -1,8,-1,5; R1,2,1; p2,1,(2,1)
> x ≥ 2,  y ≥ 1
? y = √(2x − 6) 의 시작점은? // Where does y = √(2x − 6) start?
> 2(x − 3)
> (3, 0)
? √(x + 3) = x − 3 을 푸세요. // Solve √(x + 3) = x − 3.
> x + 3 = (x − 3)^2 → x^2 − 7x + 6 = 0 // Square: x² − 7x + 6 = 0
> x = 1, 6 중 x = 1 은 √(4) = −2 라서 버린다 // Of 1 and 6, reject 1 because √(4) is not −2
> x = 6`;
})(typeof window !== 'undefined' ? window : globalThis);
