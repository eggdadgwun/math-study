/* OCDSB 방식의 여러 부분 과제 (고등학교 단원). 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT || []).concat(`
@h1u1
R 가로 12 cm, 세로 8 cm인 종이의 네 모퉁이에서 한 변이 x cm인 정사각형을 잘라 내고 접어 뚜껑 없는 상자를 만듭니다. // Squares of side x cm are cut from the corners of a 12 cm by 8 cm card, which is folded into an open box.
?A 부피 V(x)를 전개해서 쓰고, x = 1 일 때의 부피를 구하세요. // Write the volume V(x) in expanded form and find the volume when x = 1.
+ V = x(12 − 2x)(8 − 2x)
+ V = 4x^3 − 40x^2 + 96x
+ V(1) = 4 − 40 + 96 = 60 (cm³)
?T 부피가 60 cm³ 인 다른 x가 있습니다. 나머지정리와 인수분해를 써서 찾고, 답이 될 수 없는 값은 까닭을 밝히세요. (√(21) ≈ 4.58) // Another value of x also gives 60 cm³. Find it with the factor theorem, and reject any value that cannot work. (√(21) ≈ 4.58)
+ 4로 나누면 x^3 − 10x^2 + 24x − 15 = 0 이고 x − 1 이 인수 // Dividing by 4: x^3 − 10x^2 + 24x − 15 = 0, with factor x − 1
+ (x − 1)(x^2 − 9x + 15) = 0, x = {9 ± √(21)|2}
+ 0 < x < 4 이므로 x ≈ 2.21 (6.79는 버린다) // 0 < x < 4, so x ≈ 2.21 (reject 6.79)
?C 한 학생이 f(x)를 x + 2 로 나눈 나머지를 f(2)로 구했습니다. 무엇이 틀렸고 왜 그런지 나눗셈의 식을 써서 설명하세요. // A student found the remainder of f(x) divided by x + 2 as f(2). Use the division statement to explain the mistake.
+ f(x) = (x + 2)Q(x) + R 로 쓴다 // Writes f(x) = (x + 2)Q(x) + R
+ x + 2 가 0이 되는 값은 x = −2 // x + 2 is zero at x = −2
+ 그래서 R = f(−2) // So R = f(−2)
@h1u2
R 작은 가게의 하루 이익은 P = −2x^2 + 24x − 40 (달러) 입니다. x는 물건 하나의 값(달러)입니다. // A small shop’s daily profit is P = −2x^2 + 24x − 40 dollars, where x is the price of one item in dollars.
?A 이익이 0이 되는 값을 모두 구하고, 이익이 나는 값의 범위를 쓰세요. // Find every price that gives zero profit, and the range of prices that make a profit.
+ x^2 − 12x + 20 = 0
+ (x − 2)(x − 10) = 0, x = 2, 10
+ 이익이 나는 것은 2 < x < 10 // There is a profit for 2 < x < 10
?T 임대료가 하루 k달러 더 올랐습니다. 어떤 값을 매겨도 이익이 나지 않게 되는 k의 범위를 구하세요. // Rent rises by k dollars a day. For which values of k can no price make a profit?
+ P = −2(x − 6)^2 + 32
+ 오른 뒤의 가장 큰 이익은 32 − k // The greatest profit is now 32 − k
+ 32 − k ≤ 0 이므로 k ≥ 32 // 32 − k ≤ 0, so k ≥ 32
?C 판별식 b^2 − 4ac 가 양수, 0, 음수일 때 이차함수의 그래프가 x축과 어떻게 만나는지 그림과 함께 설명하세요. // Explain, with sketches, how the sign of b^2 − 4ac tells you how a parabola meets the x-axis.
+ 양수: 두 점에서 만난다 // Positive: it meets at two points
+ 0: 한 점에서 닿는다 // Zero: it touches at one point
+ 음수: 만나지 않고, 실근이 없다 // Negative: it never meets, so there are no real roots
@h1u2 ZEROS
A 이차함수 f(x) = 2x^2 − 5x + 4 의 영점이 몇 개인지 판별식으로 정하고, 그래프가 x축과 어떻게 만나는지 쓰세요. // Use the discriminant to find the number of zeros of f(x) = 2x^2 − 5x + 4. State how its graph meets the x-axis.
+ b^2 − 4ac = 25 − 32 = −7
+ 음수이므로 실수인 영점이 없다 // It is negative, so there are no real zeros
+ 그래프는 x축과 만나지 않는다 // The graph does not meet the x-axis
A 영점이 −1과 5이고 (2, −18)을 지나는 이차함수를 구하세요. // Find the quadratic function with zeros −1 and 5 that passes through (2, −18).
+ f(x) = a(x + 1)(x − 5)
+ −18 = a × 3 × (−3), a = 2
+ f(x) = 2(x + 1)(x − 5) = 2x^2 − 8x − 10
T 직선 y = 2x + k 가 포물선 y = x^2 − 4x + 7 에 접하게 되는 k와 접점을 구하세요. // Find k so that the line y = 2x + k is tangent to the parabola y = x^2 − 4x + 7, and find the point of contact.
+ x^2 − 4x + 7 = 2x + k, x^2 − 6x + 7 − k = 0
+ 접하면 근이 하나이므로 36 − 4(7 − k) = 0 // Tangent means one root, so 36 − 4(7 − k) = 0
+ k = −2
+ x = 3, y = 4 이므로 접점은 (3, 4) // x = 3 and y = 4, so the point is (3, 4)
@h1u2 POLY
A 부등식 (x − 1)(x + 2)(x − 4) > 0 을 부호표를 써서 푸세요. // Solve (x − 1)(x + 2)(x − 4) > 0 with a sign table.
+ 영점 −2, 1, 4로 수직선을 네 구간으로 나눈다 // The zeros −2, 1 and 4 split the number line into four intervals
+ 부호는 왼쪽부터 −, +, −, + // The signs from left to right are −, +, −, +
+ −2 < x < 1 또는 x > 4 // −2 < x < 1 or x > 4
A x^3 − 4x ≤ 0 을 푸세요. // Solve x^3 − 4x ≤ 0.
+ x(x − 2)(x + 2) ≤ 0
+ 영점은 −2, 0, 2 // The zeros are −2, 0 and 2
+ x ≤ −2 또는 0 ≤ x ≤ 2 // x ≤ −2 or 0 ≤ x ≤ 2
T 상자의 부피 V = x(10 − 2x)(6 − 2x) (cm³) 가 32 cm³ 이상이 되는 x의 범위를 구하세요. x = 1 일 때 V = 32 임을 쓰고, 상자가 되는 범위 0 < x < 3 도 살피세요. (√(17) ≈ 4.12) // A box has volume V = x(10 − 2x)(6 − 2x) cm³. Find where V is at least 32 cm³. Use V = 32 at x = 1, and remember that 0 < x < 3. (√(17) ≈ 4.12)
+ 4x^3 − 32x^2 + 60x − 32 ≥ 0, x^3 − 8x^2 + 15x − 8 ≥ 0
+ (x − 1)(x^2 − 7x + 8) ≥ 0
+ x^2 − 7x + 8 = 0 의 근은 {7 ± √(17)|2}, 약 1.44와 5.56 // x^2 − 7x + 8 = 0 at {7 ± √(17)|2}, about 1.44 and 5.56
+ 0 < x < 3 에서 1 ≤ x ≤ 1.44 (약) // Within 0 < x < 3: 1 ≤ x ≤ 1.44 (approximately)
@h1u3
R 학생회에 여학생 5명과 남학생 4명이 지원했습니다. // Five girls and four boys apply for the student council.
?A 회장, 부회장, 총무를 한 명씩 뽑는 방법의 수와, 역할 없이 위원 3명을 뽑는 방법의 수를 구하세요. // Find the number of ways to choose a president, a vice-president and a treasurer, and the number of ways to choose 3 members with no roles.
+ 역할이 있으면 9 × 8 × 7 = 504 // With roles: 9 × 8 × 7 = 504
+ 역할이 없으면 504 ÷ 6 = 84 // With no roles: 504 ÷ 6 = 84
+ 3명을 늘어놓는 3! = 6가지가 하나로 합쳐진다 // The 3! = 6 orders of the same three people count once
?T 역할 없이 3명을 뽑되 여학생과 남학생이 적어도 한 명씩 들어가게 합니다. 두 가지 방법으로 구해 답이 같은지 확인하세요. // Three members with no roles must include at least one girl and one boy. Solve it in two ways and check that the answers agree.
+ 전체에서 빼기: 84 − 10 − 4 = 70 // Subtracting: 84 − 10 − 4 = 70
+ 나누어 세기: 10 × 4 + 5 × 6 = 70 // By cases: 10 × 4 + 5 × 6 = 70
+ 두 답이 같다고 확인한다 // Confirms that both answers match
?C 영어로 자물쇠를 “combination lock”이라고 합니다. 수학에서 말하는 조합과 맞는 이름인지 설명하세요. // A lock is called a “combination lock.” Explain whether this name fits the mathematical meaning of combination.
+ 자물쇠는 번호의 순서가 중요하다 // The order of the numbers matters for a lock
+ 조합은 순서를 생각하지 않는다 // A combination ignores order
+ 그래서 순열에 더 가깝다 // So it is closer to a permutation
@h1u4
R 두 가게의 판매량을 행렬 S = ⟦3,2;1,4⟧ 로 나타냅니다. 행은 가게 1과 2, 열은 펜과 공책입니다. 펜은 5달러, 공책은 8달러입니다. // The matrix S = ⟦3,2;1,4⟧ shows sales at two stores. The rows are Stores 1 and 2, and the columns are pens and notebooks. A pen costs $5 and a notebook $8.
?A 행렬의 곱으로 각 가게의 매출을 구하세요. // Use matrix multiplication to find the income of each store.
+ 값의 행렬 P = ⟦5;8⟧ // Price matrix P = ⟦5;8⟧
+ 가게 1: 3 × 5 + 2 × 8 = 31 (달러) // Store 1: 3 × 5 + 2 × 8 = 31 (dollars)
+ 가게 2: 1 × 5 + 4 × 8 = 37 (달러) // Store 2: 1 × 5 + 4 × 8 = 37 (dollars)
?T ⟦1,2;0,1⟧X = ⟦5,8;1,3⟧ 인 2 × 2 행렬 X를 구하고 곱해서 확인하세요. // Find the 2 × 2 matrix X with ⟦1,2;0,1⟧X = ⟦5,8;1,3⟧, and check by multiplying.
+ 둘째 행에서 X의 둘째 행은 (1, 3) // The second row shows that X has second row (1, 3)
+ 첫째 행은 5 − 2 × 1 = 3, 8 − 2 × 3 = 2 // First row: 5 − 2 × 1 = 3 and 8 − 2 × 3 = 2
+ X = ⟦3,2;1,3⟧
?C 수의 곱에서는 ab = ba 입니다. 행렬에서는 왜 순서가 중요한지, 판매량과 값의 예나 수의 예를 들어 설명하세요. // For numbers, ab = ba. Explain why the order matters for matrices, using the sales example or an example with numbers.
+ 행과 열을 짝지어 곱하므로 순서를 바꾸면 다른 것이 곱해진다 // Rows are paired with columns, so swapping pairs different entries
+ AB ≠ BA 인 예, 또는 곱할 수 없게 되는 예를 든다 // Gives an example where AB ≠ BA, or where the swapped product is not defined
@h1u5
R 지도 위에 도서관 A(0, 0)과 학교 B(6, 8)이 있습니다. 눈금 하나는 100 m입니다. // On a map, a library is at A(0, 0) and a school at B(6, 8). One unit is 100 m.
~ gr; -1,11,-1,9; G0,0,6,8; p0,0,A; p6,8,B; p10,0,C
?A 두 곳의 한가운데 점의 좌표와, 그 점에서 도서관까지의 실제 거리를 구하세요. // Find the coordinates of the point halfway between them, and its real distance from the library.
+ 중점 = (3, 4) // Midpoint = (3, 4)
+ √(3^2 + 4^2) = 5 (칸) // √(3^2 + 4^2) = 5 (units)
+ 5 × 100 = 500 (m)
?T 병원 C(10, 0)이 새로 생깁니다. 도서관, 학교, 병원에서 모두 같은 거리에 있는 버스 정류장의 좌표를 구하세요. // A hospital opens at C(10, 0). Find the coordinates of a bus stop that is the same distance from the library, the school and the hospital.
+ A와 C에서 같은 거리: x = 5 // Same distance from A and C: x = 5
+ A와 B에서 같은 거리: 3x + 4y = 25 // Same distance from A and B: 3x + 4y = 25
+ x = 5 를 넣어 y = 2.5, 정류장은 (5, 2.5) // With x = 5, y = 2.5, so the stop is at (5, 2.5)
?C 세 점 P(0, 0), Q(4, 2), R(3, 4)가 직각삼각형을 이루는지 확인하는 서로 다른 두 가지 방법을 설명하세요. // Explain two different ways to check whether P(0, 0), Q(4, 2) and R(3, 4) form a right triangle.
+ 기울기: PQ는 {1|2}, QR은 −2 이고 곱이 −1 // Slopes: PQ has slope {1|2} and QR has slope −2, with product −1
+ 길이: PQ^2 = 20, QR^2 = 5, PR^2 = 25 // Lengths: PQ^2 = 20, QR^2 = 5 and PR^2 = 25
+ 두 방법 모두 Q가 직각임을 보인다 // Both show a right angle at Q
@h1u6
R 40명에게 물었더니 25명은 하키를, 18명은 축구를 좋아하고, 7명은 둘 다 좋아하지 않았습니다. // In a survey of 40 students, 25 like hockey, 18 like soccer and 7 like neither.
?A 벤 다이어그램을 그려 둘 다 좋아하는 학생과 하키만 좋아하는 학생의 수를 구하세요. // Draw a Venn diagram. Find how many like both sports and how many like only hockey.
+ 적어도 하나를 좋아하는 학생은 40 − 7 = 33 // At least one: 40 − 7 = 33
+ 둘 다: 25 + 18 − 33 = 10 // Both: 25 + 18 − 33 = 10
+ 하키만: 25 − 10 = 15 // Only hockey: 25 − 10 = 15
?T “둘 다 아닌” 학생의 수를 모른다면, 둘 다 좋아하는 학생의 수로 가능한 가장 큰 값과 가장 작은 값은 얼마인가요? // If you did not know how many like neither, what are the greatest and least possible numbers who like both?
+ 가장 큰 값은 작은 쪽 전체인 18 // The greatest is the whole smaller group, 18
+ 가장 작은 값은 25 + 18 − 40 = 3 // The least is 25 + 18 − 40 = 3
+ 두 경우의 벤 다이어그램이나 까닭을 보인다 // Shows a Venn diagram or a reason for each case
?C 25 + 18 = 43 은 40보다 큽니다. 어떤 친구가 “조사가 잘못됐다”고 합니다. 왜 잘못이 아닌지 설명하세요. // 25 + 18 = 43 is more than 40. A friend says the survey must be wrong. Explain why it is not.
+ 둘 다 좋아하는 학생이 두 번 세어졌다 // Students who like both are counted twice
+ 겹친 10명을 한 번 빼야 한다: 43 − 10 = 33 // The overlap of 10 must be subtracted once: 43 − 10 = 33
@h1u7
R 은행 A는 환전할 때 먼저 수수료 5달러를 떼고 1 캐나다 달러를 0.72 미국 달러로 바꿔 줍니다. f(x) = 0.72(x − 5) 입니다. // Bank A first takes a $5 fee and then changes each Canadian dollar into 0.72 US dollars, so f(x) = 0.72(x − 5).
?A f(105)를 구하고, 역함수 f^(−1)(x)를 구해 90 미국 달러를 받으려면 얼마가 필요한지 답하세요. // Find f(105). Then find the inverse f^(−1)(x) and use it to find how much is needed to receive 90 US dollars.
+ f(105) = 0.72 × 100 = 72
+ f^(−1)(x) = {x|0.72} + 5
+ f^(−1)(90) = 125 + 5 = 130 (캐나다 달러) // f^(−1)(90) = 125 + 5 = 130 (Canadian dollars)
?T 은행 B는 수수료 없이 g(x) = 0.7x 로 바꿔 줍니다. 얼마를 바꿀 때 A가 유리한지 구하고, 정의역도 함께 생각하세요. // Bank B charges no fee and uses g(x) = 0.7x. For what amounts is Bank A better? Think about the domain too.
+ 0.72x − 3.6 > 0.7x
+ 0.02x > 3.6, x > 180
+ 180 캐나다 달러보다 많으면 A, f는 x ≥ 5 에서만 뜻이 있다 // A is better above 180 Canadian dollars, and f only makes sense for x ≥ 5
?C y = x^2 의 역은 왜 그대로는 함수가 아닌지, 어떻게 하면 역함수를 만들 수 있는지 그래프로 설명하세요. // Use graphs to explain why the inverse of y = x^2 is not a function, and what you can do to get an inverse function.
+ 서로 다른 두 x가 같은 y를 가진다. 예: 2와 −2 // Two different x-values share one y-value, such as 2 and −2
+ y = x 에 대칭이동하면 세로선이 두 점에서 만난다 // After reflecting in y = x, a vertical line meets the graph twice
+ 정의역을 x ≥ 0 으로 줄이면 역함수는 y = √(x) // Restricting the domain to x ≥ 0 gives the inverse y = √(x)
@h2u1
R 어떤 세균은 3시간마다 2배가 됩니다. 처음에는 500마리입니다. // A type of bacteria doubles every 3 hours. There are 500 at the start.
?A t시간 뒤의 수 P를 식으로 쓰고, 9시간 뒤의 수를 구하세요. // Write a formula for the number P after t hours, and find the number after 9 hours.
+ P = 500 × 2^(t/3)
+ P = 500 × 2^3
+ 4000 (마리) // 4000 bacteria
?T 5만 마리가 되는 때를 구하세요. 답이 어느 두 배수 사이에 오는지 어림으로도 확인하세요. (log 2 ≈ 0.301) // Find when there are 50 000. Check your answer by estimating between two doublings. (log 2 ≈ 0.301)
+ 2^(t/3) = 100
+ t = {3 × 2|0.301} ≈ 19.9 (시간) // t = {3 × 2|0.301} ≈ 19.9 (hours)
+ 2^6 = 64, 2^7 = 128 이므로 18시간과 21시간 사이 // 2^6 = 64 and 2^7 = 128, so it is between 18 and 21 hours
?C 한 학생이 log(a + b) = log a + log b 라고 합니다. 수를 넣어 반박하고, 바른 법칙을 말로 설명하세요. // A student says log(a + b) = log a + log b. Disprove this with numbers and explain the correct law in words.
+ 예: a = b = 10 이면 log 20 ≈ 1.301, log 10 + log 10 = 2 // Example: a = b = 10 gives log 20 ≈ 1.301 but log 10 + log 10 = 2
+ 바른 법칙은 log ab = log a + log b // The correct law is log ab = log a + log b
+ 곱하면 지수끼리 더해지기 때문이다 // Multiplying powers adds their exponents
@h2u1 GROWTH
A {(2x^3)^2 × x^(−2)|x^3} 을 양의 지수로 간단히 하고, x = 2 일 때의 값을 구하세요. // Simplify {(2x^3)^2 × x^(−2)|x^3} using positive exponents, then evaluate it for x = 2.
+ (2x^3)^2 = 4x^6
+ 4x^(6 − 2 − 3) = 4x
+ x = 2 일 때 8 // For x = 2 the value is 8
A 27^(2/3) 과 16^(−3/4) 의 값을 과정과 함께 구하세요. // Evaluate 27^(2/3) and 16^(−3/4). Show your steps.
+ 27^(1/3) = 3 이므로 3^2 = 9 // 27^(1/3) = 3, so 3^2 = 9
+ 16^(1/4) = 2
+ 2^(−3) = {1|8}
T 3^(2x − 1) = 27 × 9^(x − 3) 이 되는 x가 있는지 조사하세요. // Investigate whether any x satisfies 3^(2x − 1) = 27 × 9^(x − 3).
+ 27 = 3^3, 9^(x − 3) = 3^(2x − 6)
+ 오른쪽 = 3^(2x − 3) // Right side = 3^(2x − 3)
+ 2x − 1 = 2x − 3 은 −1 = −3 이 되어 거짓 // 2x − 1 = 2x − 3 gives −1 = −3, which is false
+ 그런 x는 없다 // So no value of x works
R 새 차의 값은 3만 2천 달러이고, 해마다 값이 25%씩 떨어집니다. // A new car costs $32 000 and loses 25% of its value every year.
?A n년 뒤의 값 V를 식으로 쓰고, 2년 뒤의 값을 구하세요. // Write a formula for the value V after n years, and find the value after 2 years.
+ 해마다 0.75배가 된다 // Each year it is multiplied by 0.75
+ V = 32000 × 0.75^n
+ 32000 × 0.5625 = 18000 (달러) // 32000 × 0.5625 = 18000 (dollars)
?T 값이 처음의 반보다 작아지는 것은 몇 년 뒤인가요? 표를 만들어 찾고, 두 배로 늘어나는 상황 하나와 비교하세요. // After how many whole years is it worth less than half its first value? Use a table, then compare with a situation that doubles.
+ 0.75^2 = 0.5625, 0.75^3 ≈ 0.42
+ 3년 뒤 // After 3 years
+ 늘어나는 쪽은 밑이 1보다 크고 줄어드는 쪽은 0과 1 사이 // Growth has a base above 1 and decay has a base between 0 and 1
?C 해마다 25%씩 떨어지면 4년 뒤에 0달러가 될까요? 직선과 지수 그래프를 비교해 설명하세요. // Will the car be worth $0 after 4 years because 4 × 25% = 100%? Compare a linear graph with an exponential graph to explain.
+ 25%는 처음 값이 아니라 그해의 값에서 뺀다 // The 25% is taken from the current value, not the first value
+ 4년 뒤 32000 × 0.75^4 = 10125 (달러) // After 4 years: 32000 × 0.75^4 = 10125 (dollars)
+ 지수 그래프는 점근선 V = 0 에 가까워질 뿐 닿지 않는다 // The exponential graph approaches the asymptote V = 0 but never reaches it
@h2u2
R 대관람차의 반지름은 10 m, 중심의 높이는 12 m이고 한 바퀴에 40초가 걸립니다. 가장 낮은 곳에서 탑니다. t초 뒤의 높이는 h = 12 − 10 cos (9t)° (m) 입니다. // A Ferris wheel has radius 10 m, its centre is 12 m up and it turns once in 40 seconds. You board at the lowest point. Your height after t seconds is h = 12 − 10 cos (9t)° metres.
?A 가장 높은 높이와 가장 낮은 높이를 구하고, 식의 9가 어디서 나왔는지 밝히세요. // Find your greatest and least heights, and show where the 9 in the formula comes from.
+ 최대 12 + 10 = 22 (m), 최소 12 − 10 = 2 (m) // Greatest 12 + 10 = 22 (m), least 12 − 10 = 2 (m)
+ 한 바퀴 360°를 40초에 돈다 // One turn of 360° takes 40 seconds
+ 360 ÷ 40 = 9 (도/초) // 360 ÷ 40 = 9 (degrees per second)
?T 한 바퀴를 도는 동안 17 m보다 높이 있는 시간은 몇 초인가요? // For how many seconds of each turn are you more than 17 m high?
+ 12 − 10 cos (9t)° > 17 에서 cos (9t)° < −{1|2} // 12 − 10 cos (9t)° > 17 gives cos (9t)° < −{1|2}
+ 120° < (9t)° < 240°
+ 120 ÷ 9 ≈ 13.3 (초) // 120 ÷ 9 ≈ 13.3 (seconds)
?C 친구는 같은 관람차를 사인으로 나타냈습니다. 두 식이 모두 맞을 수 있는지, 그래프의 이동으로 설명하세요. // A friend modelled the same wheel with sine. Use shifts of the graph to explain how both formulas can be right.
+ 사인과 코사인은 모양이 같고 90°만큼 밀려 있다 // Sine and cosine have the same shape, shifted by 90°
+ 90°는 10초에 해당한다 // 90° corresponds to 10 seconds
+ h = 12 + 10 sin (9(t − 10))° 처럼 쓸 수 있다 // It can be written as h = 12 + 10 sin (9(t − 10))°
@h2u3
R 점수를 모으는 두 가지 방법이 있습니다. A: 첫 달 1000점에 달마다 100점씩 늘어남. B: 첫 달 5점에 달마다 2배. // You can earn points in two ways. A: 1000 points in month 1, and 100 more each month. B: 5 points in month 1, doubling each month.
?A 12개월 동안 받는 합을 A와 B에서 각각 구하세요. // Find the total for 12 months under each plan.
+ A의 12번째 달은 1000 + 11 × 100 = 2100 // In month 12, A gives 1000 + 11 × 100 = 2100
+ A의 합 = 12 × (1000 + 2100) ÷ 2 = 18600 // Total for A = 12 × (1000 + 2100) ÷ 2 = 18600
+ B의 합 = 5 × (2^12 − 1) = 5 × 4095 = 20475 // Total for B = 5 × (2^12 − 1) = 5 × 4095 = 20475
?T B의 합이 A의 합을 처음 넘는 것은 몇 달째인가요? 그 앞 달도 확인해 보이세요. // In which month does the total for B first pass the total for A? Check the month before as well.
+ 11달: A = 11 × (1000 + 2000) ÷ 2 = 16500 // 11 months: A = 11 × (1000 + 2000) ÷ 2 = 16500
+ 11달: B = 5 × 2047 = 10235 // 11 months: B = 5 × 2047 = 10235
+ 11달에는 A가 크고 12달에는 B가 크므로 12달째 // A leads after 11 months and B after 12, so month 12
?C 등차수열과 등비수열이 자라는 방식이 어떻게 다른지, 두 방법의 그래프를 떠올리며 설명하세요. // Explain how arithmetic and geometric sequences grow differently. Refer to the graphs of the two plans.
+ 등차는 같은 수를 더해 점들이 직선 위에 있다 // Arithmetic adds a constant, so its points lie on a line
+ 등비는 같은 수를 곱해 점점 가파르게 휜다 // Geometric multiplies by a constant, so its curve gets steeper
+ 처음에는 A가, 오래되면 B가 크다 // A is larger early on and B is larger in the long run
@h2u4
R 함수 f(x) = {x^2 − 9|x − 3} 를 살펴봅니다. // Consider the function f(x) = {x^2 − 9|x − 3}.
?A x가 3에 가까워질 때 f(x)의 극한을 구하고, 그래프가 어떤 모양인지 쓰세요. // Find the limit of f(x) as x approaches 3, and describe the graph.
+ f(x) = {(x − 3)(x + 3)|x − 3} = x + 3 (x ≠ 3)
+ 극한은 3 + 3 = 6 // The limit is 3 + 3 = 6
+ (3, 6)에 구멍이 난 직선 y = x + 3 // The line y = x + 3 with a hole at (3, 6)
?T x < 2 이면 kx + 1, x ≥ 2 이면 x^2 + 3 인 함수가 모든 곳에서 연속이 되는 k를 구하세요. 또 x = 1 에서 극한은 5이지만 함숫값은 5가 아닌 함수를 하나 만드세요. // A function equals kx + 1 for x < 2 and x^2 + 3 for x ≥ 2. Find k so that it is continuous everywhere. Then create a function whose limit at x = 1 is 5 but whose value there is not 5.
+ 2k + 1 = 7, k = 3
+ 예: x ≠ 1 이면 x + 4, x = 1 이면 0 // For example, x + 4 for x ≠ 1 and 0 at x = 1
+ 극한이 5이고 함숫값이 다름을 확인한다 // Confirms that the limit is 5 and the value differs
?C 한 학생이 “{0|0} 이 나오면 극한은 없다”고 합니다. 이 말을 고치고, 극한이 있는 예와 없는 예를 비교하세요. // A student says, “If you get {0|0}, the limit does not exist.” Correct this, and compare an example with a limit and one without.
+ {0|0} 은 아직 정해지지 않았다는 뜻이다 // {0|0} only means “not decided yet”
+ 있는 예: 위의 f(x)는 6 // With a limit: f(x) above, which gives 6
+ 없는 예: x → 0 일 때 {∣x∣|x} 는 양쪽 값이 1과 −1 // Without: {∣x∣|x} as x → 0, where the two sides give 1 and −1
@h2u5
R 한 변이 12 cm인 정사각형 종이의 모퉁이에서 한 변이 x cm인 정사각형을 잘라 접은 상자의 부피는 V = 4x^3 − 48x^2 + 144x 입니다. // An open box folded from a 12 cm square card with corners of side x cm cut out has volume V = 4x^3 − 48x^2 + 144x.
?A V′(x)를 구하고, x = 1 에서의 변화율이 무엇을 뜻하는지 쓰세요. // Find V′(x), and state what the rate of change at x = 1 means.
+ V′ = 12x^2 − 96x + 144
+ V′(1) = 12 − 96 + 144 = 60
+ x = 1 근처에서 x가 늘면 부피가 1 cm마다 약 60 cm³ 꼴로 늘어난다 // Near x = 1 the volume grows at a rate of 60 cm³ per cm of x
?T 부피가 가장 큰 x와 그 부피를 구하고, 최댓값임을 밝히세요. // Find the x that gives the greatest volume and that volume. Justify that it is a maximum.
+ V′ = 12(x − 2)(x − 6), 0 < x < 6
+ x = 2 에서 V′ 이 양에서 음으로 바뀐다 // V′ changes from positive to negative at x = 2
+ V(2) = 32 − 192 + 288 = 128 (cm³)
?C 한 학생이 “f′(a) = 0 이면 a에서 언제나 최댓값이나 최솟값을 가진다”고 합니다. 반례를 들고 올바른 확인 방법을 설명하세요. // A student says, “If f′(a) = 0, there is always a maximum or minimum at a.” Give a counterexample and explain the correct check.
+ 반례: f(x) = x^3, a = 0 // Counterexample: f(x) = x^3 at a = 0
+ 0의 양쪽에서 f′ 이 모두 양수라 계속 늘어난다 // f′ is positive on both sides of 0, so the function keeps rising
+ f′ 의 부호가 바뀌는지 확인해야 한다 // You must check that f′ changes sign
@h2u6
R 직선 위를 움직이는 로봇의 속도는 v = 3t^2 − 12t + 9 (m/s) 이고 0 ≤ t ≤ 4 입니다. // A robot moves along a line with velocity v = 3t^2 − 12t + 9 m/s for 0 ≤ t ≤ 4.
?A 4초 동안의 위치의 변화를 구하세요. // Find the change in position over the 4 seconds.
+ ∫[0, 4] (3t^2 − 12t + 9) dt
+ t^3 − 6t^2 + 9t 에 넣는다 // Evaluate t^3 − 6t^2 + 9t
+ 64 − 96 + 36 = 4 (m)
?T 4초 동안 실제로 움직인 거리를 구하세요. // Find the total distance the robot travels in the 4 seconds.
+ v = 3(t − 1)(t − 3), 1 < t < 3 에서 뒤로 간다 // v = 3(t − 1)(t − 3), so it moves backward for 1 < t < 3
+ 위치는 t = 0, 1, 3, 4 에서 0, 4, 0, 4 // Positions at t = 0, 1, 3, 4 are 0, 4, 0, 4
+ 거리 = 4 + 4 + 4 = 12 (m) // Distance = 4 + 4 + 4 = 12 (m)
?C 위치의 변화와 움직인 거리가 왜 다른지, 속도 그래프의 넓이를 써서 설명하세요. // Use areas on the velocity graph to explain why the change in position and the distance travelled are different.
+ 위치의 변화는 축 아래 넓이를 빼고 더한 값 // Change in position counts area below the axis as negative
+ 거리는 모든 넓이를 양수로 더한 값 // Distance adds every area as positive
+ 되돌아간 적이 없으면 두 값이 같다 // They are equal if the robot never turns back
@h3u1
R 바둑판 모양의 거리에서 집 (0, 0)부터 학교 (4, 3)까지 오른쪽과 위로만 갑니다. // On a street grid you walk from home (0, 0) to school (4, 3), going only right and up.
?A 가장 짧은 길의 수를 구하세요. // Find the number of shortest routes.
+ 오른쪽 4번, 위 3번, 모두 7번 // 4 moves right and 3 up, 7 in all
+ 7개 가운데 위로 갈 3개를 고른다: 7C3 // Choose which 3 of the 7 go up: 7C3
+ {7 × 6 × 5|3 × 2 × 1} = 35
?T 빵집 (2, 1)을 꼭 들르는 길은 몇 가지인가요? 들르지 않는 길은 몇 가지인가요? // How many routes pass the bakery at (2, 1)? How many do not?
+ 빵집까지 3가지, 빵집부터 6가지 // 3 routes to the bakery and 6 from it
+ 3 × 6 = 18
+ 들르지 않는 길 35 − 18 = 17 // Not passing it: 35 − 18 = 17
?C 파스칼의 삼각형에서 n번째 줄의 합이 왜 2^n 인지 설명하세요. 길 찾기나 동전 던지기를 써도 좋습니다. // Explain why row n of Pascal’s triangle adds up to 2^n. You may use routes or coin tosses.
+ 첫 줄을 0번째 줄로 센다 // Counts the top row as row 0
+ 한 번마다 고를 것이 2가지씩이라 모두 2^n 가지 // Each of n steps has 2 choices, so there are 2^n in all
+ 줄의 각 수는 그 가운데 한 종류를 센다. 예: 1 + 3 + 3 + 1 = 8 // Each entry counts one kind of outcome, as in 1 + 3 + 3 + 1 = 8
@h3u2
R 어떤 병은 1000명 가운데 10명이 걸립니다. 검사는 걸린 사람의 90%를 양성으로 찾아내고, 걸리지 않은 사람의 10%도 양성으로 잘못 나옵니다. // A disease affects 10 people in 1000. A test is positive for 90% of people who have it, and also for 10% of people who do not.
?A 1000명이 검사를 받을 때 양성인 사람은 몇 명쯤인지 표나 나무그림으로 구하세요. // Use a table or tree to find about how many of 1000 people test positive.
+ 걸린 사람 10 × 0.9 = 9 // With the disease: 10 × 0.9 = 9
+ 걸리지 않은 사람 990 × 0.1 = 99 // Without it: 990 × 0.1 = 99
+ 모두 9 + 99 = 108 (명) // In all 9 + 99 = 108 (people)
?T 양성인 사람이 실제로 병에 걸렸을 확률을 구하세요. 양성인 사람만 같은 검사를 다시 받는다면(두 검사는 독립) 두 번 다 양성인 사람의 확률은 얼마인가요? // Find the probability that a person who tests positive has the disease. If those people take the test again (independently), what is the probability for someone positive both times?
+ {9|108} = {1|12}
+ 두 번 모두 양성: 9 × 0.9 = 8.1, 99 × 0.1 = 9.9 // Positive twice: 9 × 0.9 = 8.1 and 99 × 0.1 = 9.9
+ 8.1 ÷ 18 = 0.45
?C 친구가 “90% 정확한 검사에서 양성이니 90% 확률로 병에 걸린 거야”라고 걱정합니다. 친구를 안심시키는 설명을 쓰세요. // A friend worries, “The test is 90% accurate and mine is positive, so I am 90% likely to be sick.” Write an explanation for them.
+ 두 조건부확률 P(양성∣병)과 P(병∣양성)은 다르다 // The conditional probabilities P(positive∣sick) and P(sick∣positive) are different
+ 병이 드물어서 잘못된 양성이 훨씬 많다 // The disease is rare, so false positives outnumber true ones
+ 실제 확률은 약 8%이고 다시 검사하면 좋다고 권한다 // The real chance is about 8%, and a second test is sensible
@h3u3
R 공장에서 주스를 병에 담습니다. 양은 평균 505 mL, 표준편차 2.5 mL인 정규분포를 따릅니다. 병에는 500 mL라고 적혀 있습니다. (P(0 ≤ Z ≤ 2) = 0.4772, P(0 ≤ Z ≤ 3) = 0.4987) // A factory fills juice bottles. The amount is normal with mean 505 mL and standard deviation 2.5 mL. The label says 500 mL. (P(0 ≤ Z ≤ 2) = 0.4772, P(0 ≤ Z ≤ 3) = 0.4987)
?A 500 mL보다 적게 든 병의 비율을 구하세요. 병 1000개면 몇 개쯤인가요? // Find the proportion of bottles with less than 500 mL. About how many is that in 1000 bottles?
+ z = {500 − 505|2.5} = −2
+ 0.5 − 0.4772 = 0.0228
+ 1000 × 0.0228 ≈ 23 (개) // 1000 × 0.0228 ≈ 23 bottles
?T 적게 든 병을 0.13%로 줄이려고 합니다. 평균만 바꾸는 방법과 표준편차만 바꾸는 방법을 각각 수로 정하세요. // The factory wants only 0.13% of bottles to be under. Find the change needed if only the mean is changed, and if only the standard deviation is changed.
+ 0.5 − 0.4987 = 0.0013 이므로 z = −3 // 0.5 − 0.4987 = 0.0013, so z = −3
+ 평균: 500 + 3 × 2.5 = 507.5 (mL) // Mean: 500 + 3 × 2.5 = 507.5 (mL)
+ 표준편차: 5 ÷ 3 ≈ 1.67 (mL) // Standard deviation: 5 ÷ 3 ≈ 1.67 (mL)
?C 두 방법의 좋은 점과 나쁜 점을 비교해 공장장에게 권하는 글을 쓰세요. // Compare the advantages and disadvantages of the two changes and write a recommendation to the manager.
+ 평균을 올리면 쉽지만 주스가 병마다 2.5 mL씩 더 든다 // Raising the mean is easy but uses 2.5 mL more juice per bottle
+ 표준편차를 줄이면 주스를 아끼지만 더 정밀한 기계가 필요하다 // Reducing the spread saves juice but needs a more precise machine
+ 하나를 골라 까닭을 분명히 쓴다 // Chooses one and gives a clear reason
@h3u4
R 공을 2 m 높이에서 떨어뜨립니다. 튈 때마다 바로 앞 높이의 60%까지 올라갑니다. // A ball is dropped from 2 m. Each bounce reaches 60% of the height before it.
?A 첫 번째와 두 번째로 튀어 오른 높이를 구하고, n번째 높이를 식으로 쓰세요. // Find the heights of the first two bounces and write a formula for the nth.
+ 2 × 0.6 = 1.2 (m)
+ 1.2 × 0.6 = 0.72 (m)
+ 2 × 0.6^n (m)
?T 멈출 때까지 움직인 거리를 모두 구하세요. 전체 거리가 10 m가 되려면 튀는 비율은 얼마여야 하나요? // Find the total distance the ball travels before it stops. What bounce ratio would make the total 10 m?
+ 2 + 2 × {1.2|1 − 0.6} = 2 + 6 = 8 (m)
+ 2 + {4r|1 − r} = 10
+ 4r = 8 − 8r, r = {2|3}
?C “수를 끝없이 많이 더하면 합도 끝없이 커진다”는 말을 어떻게 생각하나요? 예를 들어 설명하세요. // “If you add infinitely many positive numbers, the sum must be infinite.” What do you think? Explain with examples.
+ 언제나 그렇지는 않다고 말한다 // States that this is not always true
+ 예: {1|2} + {1|4} + {1|8} + … = 1 // Example: {1|2} + {1|4} + {1|8} + … = 1
+ 더하는 수가 충분히 빨리 작아져야 한다. 1 + 1 + 1 + … 은 끝없이 커진다 // The terms must shrink fast enough; 1 + 1 + 1 + … grows without limit
@h3u5
R 약을 먹고 t시간 뒤 피 속의 약의 양은 C = 20t e^(−0.5t) (mg/L) 입니다. // The amount of a drug in the blood t hours after a dose is C = 20t e^(−0.5t) mg/L.
?A C′(t)를 구하고 인수분해한 꼴로 쓰세요. // Find C′(t) and write it in factored form.
+ 곱의 미분법을 쓴다 // Uses the product rule
+ C′ = 20e^(−0.5t) − 10t e^(−0.5t)
+ C′ = 10e^(−0.5t)(2 − t)
?T 약의 양이 가장 많은 때와 그 양을 구하고, 가장 빠르게 줄어드는 때도 구하세요. (e ≈ 2.718) // Find when the amount is greatest and that amount. Then find when it is falling fastest. (e ≈ 2.718)
+ t = 2 에서 C′ 이 양에서 음으로 바뀐다 // C′ changes from positive to negative at t = 2
+ C(2) = {40|e} ≈ 14.7 (mg/L)
+ C″ = 5e^(−0.5t)(t − 4) = 0 에서 t = 4 // C″ = 5e^(−0.5t)(t − 4) = 0 gives t = 4
?C 한 학생이 (x^2 e^x)′ = 2x e^x 라고 했습니다. 무엇을 빠뜨렸는지 설명하고 x = 1 의 값으로 비교해 보이세요. // A student wrote (x^2 e^x)′ = 2x e^x. Explain what is missing and compare the values at x = 1.
+ 두 함수가 모두 변하므로 곱의 미분법이 필요하다 // Both factors change, so the product rule is needed
+ 바른 답 2x e^x + x^2 e^x // Correct answer 2x e^x + x^2 e^x
+ x = 1 에서 3e 이지 2e 가 아니다 // At x = 1 it is 3e, not 2e
@h3u6
R 물탱크에 물이 1분에 r(t) = {12t|t^2 + 1} (L) 씩 들어옵니다. // Water flows into a tank at r(t) = {12t|t^2 + 1} litres per minute.
?A 처음 3분 동안 들어온 물의 양을 구하세요. (ln 10 ≈ 2.303) // Find the amount that flows in during the first 3 minutes. (ln 10 ≈ 2.303)
+ u = t^2 + 1, du = 2t dt
+ ∫[1, 10] {6|u} du = 6 ln 10
+ ≈ 13.8 (L)
?T 들어온 물이 6 ln 5 (L) 가 되는 때를 구하고, 물이 가장 빠르게 들어오는 때도 구하세요. // Find when 6 ln 5 litres have flowed in, and when the water flows in fastest.
+ 6 ln (k^2 + 1) = 6 ln 5, k = 2 (분) // 6 ln (k^2 + 1) = 6 ln 5, k = 2 (minutes)
+ r′ = {12(1 − t^2)|(t^2 + 1)^2}
+ t = 1 (분) 에서 r = 6 으로 가장 크다 // Greatest at t = 1 (minute), when r = 6
?C ∫ x e^(x²) dx 와 ∫ x e^x dx 는 비슷해 보이지만 방법이 다릅니다. 어떤 방법을 왜 고르는지 비교해 설명하세요. // ∫ x e^(x²) dx and ∫ x e^x dx look alike but need different methods. Compare them and explain how you choose.
+ 첫째는 안쪽 x^2 의 미분 2x가 밖에 있으므로 치환적분 // The first has x, a multiple of the derivative of x^2, outside: use substitution
+ 둘째는 그런 짝이 없으므로 부분적분 // The second has no such pair: use integration by parts
+ 답은 {1|2}e^(x²) + C 와 x e^x − e^x + C // The answers are {1|2}e^(x²) + C and x e^x − e^x + C
@h3u7
R 속삭임이 들리는 방의 천장은 타원의 위쪽 반입니다. 바닥의 너비는 20 m, 가운데 높이는 6 m입니다. // The ceiling of a whispering gallery is the top half of an ellipse. The floor is 20 m wide and the ceiling is 6 m high in the middle.
?A 바닥의 가운데를 원점으로 하는 타원의 식과 두 초점을 구하세요. // With the origin at the middle of the floor, find the equation of the ellipse and its foci.
+ a = 10, b = 6
+ {x^2|100} + {y^2|36} = 1
+ c = √(100 − 36) = 8, 초점 (8, 0), (−8, 0) // c = √(100 − 36) = 8, foci (8, 0) and (−8, 0)
?T 한 초점에서 난 소리가 천장에 한 번 튀어 다른 초점까지 가는 거리는 늘 같습니다. 그 거리를 구하고, 초점 바로 위 천장의 높이도 구하세요. // Sound from one focus bounces once off the ceiling to the other focus and always travels the same distance. Find it. Then find the ceiling height directly above a focus.
+ 두 초점까지의 거리의 합 = 2a = 20 (m) // Sum of distances to the foci = 2a = 20 (m)
+ x = 8: y^2 = 36(1 − 0.64) = 12.96
+ y = 3.6 (m)
?C 포물선, 타원, 쌍곡선을 “거리” 라는 말을 써서 서로 비교해 설명하세요. // Compare the parabola, ellipse and hyperbola using the idea of distance.
+ 포물선: 초점과 준선까지의 거리가 같다 // Parabola: equal distances to the focus and the directrix
+ 타원: 두 초점까지의 거리의 합이 일정하다 // Ellipse: a constant sum of distances to two foci
+ 쌍곡선: 두 초점까지의 거리의 차가 일정하다 // Hyperbola: a constant difference of distances to two foci
@h3u8
R 드론 두 대가 A(1, 2, 3)과 B(5, 6, 5)에 떠 있습니다. 눈금 하나는 10 m이고 바닥은 xy평면입니다. // Two drones hover at A(1, 2, 3) and B(5, 6, 5). One unit is 10 m, and the ground is the xy-plane.
?A 두 드론 사이의 실제 거리와 한가운데 점을 구하세요. // Find the real distance between the drones and the point halfway between them.
+ √(4^2 + 4^2 + 2^2) = √(36) = 6
+ 6 × 10 = 60 (m)
+ 중점 (3, 4, 4) // Midpoint (3, 4, 4)
?T z축 위의 기둥에 두 드론에서 같은 거리에 있는 안테나를 달려고 합니다. 높이를 구하고, 현실에서 알맞은지 판단하세요. // An antenna on the z-axis must be the same distance from both drones. Find its height and judge whether this is practical.
+ 1 + 4 + (z − 3)^2 = 25 + 36 + (z − 5)^2
+ 4z = 72, z = 18
+ 180 m 높이라 기둥으로는 너무 높다 // That is 180 m, which is too tall for a pole
?C 공간의 두 직선은 만나지 않아도 평행이 아닐 수 있습니다. 교실의 물건으로 예를 들어 설명하세요. // Two lines in space can fail to meet and still not be parallel. Explain with an example from a classroom.
+ 꼬인 위치라는 말을 쓴다 // Uses the term “skew lines”
+ 알맞은 예를 든다. 예: 천장의 앞쪽 모서리와 바닥의 옆쪽 모서리 // Gives a fitting example, such as the front edge of the ceiling and a side edge of the floor
+ 한 평면에 함께 놓일 수 없음을 말한다 // Says that no single plane contains both
@h3u8 LINES
A 점 (1, 2, −1)을 지나고 방향벡터가 (2, −1, 3)인 직선의 매개변수방정식을 쓰고, (5, 0, 5)가 그 위에 있는지 정하세요. // Write parametric equations of the line through (1, 2, −1) with direction vector (2, −1, 3). Decide whether (5, 0, 5) lies on it.
+ x = 1 + 2t,  y = 2 − t,  z = −1 + 3t
+ x = 5 에서 t = 2 // x = 5 gives t = 2
+ y = 0, z = 5 이므로 직선 위에 있다 // y = 0 and z = 5, so the point is on the line
A 평면 2x − y + 2z = 6 과 직선 x = 1 + t, y = t, z = 2 + t 가 만나는 점을 구하세요. // Find where the plane 2x − y + 2z = 6 meets the line x = 1 + t, y = t, z = 2 + t.
+ 2(1 + t) − t + 2(2 + t) = 6
+ 6 + 3t = 6, t = 0
+ (1, 0, 2)
T 세 점 A(1, 0, 0), B(0, 2, 0), C(0, 0, 3)을 지나는 평면의 식을 구하고, 원점이 이 평면에서 얼마나 떨어졌는지 구하세요. // Find the equation of the plane through A(1, 0, 0), B(0, 2, 0) and C(0, 0, 3), and its distance from the origin.
+ AB = (−1, 2, 0),  AC = (−1, 0, 3)
+ 외적 = (6, 3, 2) // Cross product = (6, 3, 2)
+ 6x + 3y + 2z = 6
+ 거리 = {6|√(36 + 9 + 4)} = {6|7} // Distance = {6|√(36 + 9 + 4)} = {6|7}
@h3u9
R 너비 120 m인 강이 동쪽으로 초속 3 m로 흐릅니다. 배는 잔잔한 물에서 초속 5 m로 갑니다. // A river 120 m wide flows east at 3 m/s. A boat moves at 5 m/s in still water.
?A 배가 정북쪽을 향해 건널 때, 걸리는 시간과 동쪽으로 떠내려간 거리를 구하세요. // The boat points due north. Find the crossing time and how far east it drifts.
+ 북쪽 성분이 5이므로 120 ÷ 5 = 24 (초) // The north component is 5, so 120 ÷ 5 = 24 (seconds)
+ 떠내려간 거리 = 3 × 24 = 72 (m) // Drift = 3 × 24 = 72 (m)
+ 합벡터는 (3, 5) // The resultant is (3, 5)
?T 바로 맞은편에 닿으려면 어느 쪽을 향해야 하고, 시간은 얼마나 걸리나요? (sin 37° ≈ 0.6) // Which way must it point to land directly opposite, and how long does that take? (sin 37° ≈ 0.6)
+ 서쪽 성분이 물살과 같은 3이어야 한다 // Its west component must be 3 to cancel the current
+ sin θ = {3|5} 이므로 북쪽에서 서쪽으로 약 37° // sin θ = {3|5}, so about 37° west of north
+ 북쪽 성분 4, 120 ÷ 4 = 30 (초) // North component 4, so 120 ÷ 4 = 30 (seconds)
?C 두 벡터의 내적이 0이라는 것이 무엇을 뜻하는지, 양수·음수일 때와 비교해 그림으로 설명하세요. // Use sketches to explain what a dot product of 0 means, compared with a positive or negative dot product.
+ 0이면 두 벡터가 수직 // Zero: the vectors are perpendicular
+ 양수면 예각, 음수면 둔각 // Positive: an acute angle; negative: an obtuse angle
+ 내적은 벡터가 아니라 수라고 말한다 // Notes that the dot product is a number, not a vector
`);
