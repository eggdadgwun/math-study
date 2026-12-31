/* 단원 시험 새 문제 (중3). 단원마다 8문제, 3회~10회에 하나씩. 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).TEST_TEXT = ((typeof window !== 'undefined' ? window : globalThis).TEST_TEXT || []).concat(`
@g3u1
T √(n)의 정수 부분이 5가 되는 자연수 n은 모두 몇 개인지 구하고 까닭을 쓰세요. // How many natural numbers n are there for which the whole-number part of √(n) is 5? Give reasons.
+ 정수 부분이 5이면 5 ≤ √(n) < 6 // The whole-number part is 5 when 5 ≤ √(n) < 6
+ 제곱하면 25 ≤ n < 36 // Squaring: 25 ≤ n < 36
+ 25부터 35까지 11개 // From 25 to 35: 11 numbers
T (2 + √(3))^5 (2 − √(3))^6을 간단히 하세요. 모두 전개하지 않고 구하세요. // Simplify (2 + √(3))^5 (2 − √(3))^6 without expanding everything.
+ (2 + √(3))(2 − √(3)) = 4 − 3 = 1
+ 다섯 쌍을 묶는다: ((2 + √(3))(2 − √(3)))^5 × (2 − √(3)) // Group five pairs: ((2 + √(3))(2 − √(3)))^5 × (2 − √(3))
+ 1 × (2 − √(3)) = 2 − √(3)
T √(7)의 소수 부분을 a라 할 때 a^2 + 4a의 값을 구하세요. // Let a be the decimal part of √(7). Find a^2 + 4a.
+ 2 < √(7) < 3이므로 a = √(7) − 2 // 2 < √(7) < 3, so a = √(7) − 2
+ a + 2 = √(7)이고 양변을 제곱하면 a^2 + 4a + 4 = 7 // a + 2 = √(7), and squaring gives a^2 + 4a + 4 = 7
+ a^2 + 4a = 3
T 3 < a < 5일 때 √((a − 3)^2) + √((a − 5)^2)을 간단히 하고 까닭을 설명하세요. // If 3 < a < 5, simplify √((a − 3)^2) + √((a − 5)^2) and explain.
+ a − 3 > 0이므로 √((a − 3)^2) = a − 3 // a − 3 > 0, so √((a − 3)^2) = a − 3
+ a − 5 < 0이므로 √((a − 5)^2) = −(a − 5) = 5 − a // a − 5 < 0, so √((a − 5)^2) = −(a − 5) = 5 − a
+ (a − 3) + (5 − a) = 2
T {1|1 + √(2)} + {1|√(2) + √(3)} + {1|√(3) + √(4)} + … + {1|√(8) + √(9)} 의 값을 구하세요. // Find {1|1 + √(2)} + {1|√(2) + √(3)} + {1|√(3) + √(4)} + … + {1|√(8) + √(9)}.
+ 분모를 유리화하면 {1|1 + √(2)} = √(2) − 1 // Rationalizing: {1|1 + √(2)} = √(2) − 1
+ 다른 항도 이웃한 두 제곱근의 차가 된다 // Every other term also becomes a difference of neighbouring roots
+ (√(2) − 1) + (√(3) − √(2)) + … + (√(9) − √(8)) = √(9) − 1
+ 3 − 1 = 2
T 유리수 p, q에 대하여 p(2 + √(3)) + q(1 − √(3)) = 7 + 2√(3)일 때 p와 q를 구하세요. // Rational numbers p and q satisfy p(2 + √(3)) + q(1 − √(3)) = 7 + 2√(3). Find p and q.
+ 7 + 2√(3) = (2p + q) + (p − q)√(3)
+ 유리수 부분과 √(3)의 계수가 각각 같다: 2p + q = 7, p − q = 2 // The rational parts match and so do the coefficients of √(3): 2p + q = 7 and p − q = 2
+ 더하면 3p = 9 // Adding gives 3p = 9
+ p = 3, q = 1
T A = √(6) + √(2), B = √(5) + √(3)의 크기를 계산기 없이 비교하세요. // Compare A = √(6) + √(2) and B = √(5) + √(3) without a calculator.
+ A와 B는 양수이므로 제곱하여 비교한다 // Both are positive, so compare their squares
+ A^2 = 8 + 2√(12)
+ B^2 = 8 + 2√(15)
+ √(12) < √(15)이므로 A < B // √(12) < √(15), so A < B
T 가로가 (√(18) + √(8)) cm이고 넓이가 30 cm²인 직사각형의 세로의 길이와 둘레를 구하세요. // A rectangle is (√(18) + √(8)) cm wide and has area 30 cm². Find its height and perimeter.
+ √(18) + √(8) = 3√(2) + 2√(2) = 5√(2)
+ 세로는 {30|5√(2)} = {6|√(2)} = 3√(2) (cm) // The height is {30|5√(2)} = {6|√(2)} = 3√(2) (cm)
+ 둘레는 2 × (5√(2) + 3√(2)) = 16√(2) (cm) // The perimeter is 2 × (5√(2) + 3√(2)) = 16√(2) (cm)
@g3u2
T x + y = 5, xy = 3일 때 x^2 + y^2과 (x − y)^2의 값을 구하세요. // If x + y = 5 and xy = 3, find x^2 + y^2 and (x − y)^2.
+ x^2 + y^2 = (x + y)^2 − 2xy
+ 25 − 6 = 19
+ (x − y)^2 = (x + y)^2 − 4xy
+ 25 − 12 = 13
T x − {1|x} = 3일 때 x^2 + {1|x^2} 의 값을 구하세요. // If x − {1|x} = 3, find x^2 + {1|x^2}.
+ 양변을 제곱하면 x^2 − 2 + {1|x^2} = 9 // Square both sides: x^2 − 2 + {1|x^2} = 9
+ x × {1|x} = 1이라 가운데 항은 −2이다 // The middle term is −2 because x × {1|x} = 1
+ x^2 + {1|x^2} = 11
T (x^2 + 3x)^2 − 2(x^2 + 3x) − 8을 일차식의 곱으로 인수분해하세요. // Factor (x^2 + 3x)^2 − 2(x^2 + 3x) − 8 completely into linear factors.
+ x^2 + 3x = t로 놓으면 t^2 − 2t − 8 // Let x^2 + 3x = t: t^2 − 2t − 8
+ (t − 4)(t + 2)
+ (x^2 + 3x − 4)(x^2 + 3x + 2)
+ (x + 4)(x − 1)(x + 1)(x + 2)
T x^2 − y^2 + 6x + 9를 인수분해하고, x + y = 7, x − y = 1일 때의 값을 구하세요. // Factor x^2 − y^2 + 6x + 9. Then find its value when x + y = 7 and x − y = 1.
+ (x^2 + 6x + 9) − y^2 = (x + 3)^2 − y^2
+ (x + y + 3)(x − y + 3)
+ 10 × 4 = 40
T n^2 − 10n + 21이 소수가 되는 자연수 n을 모두 구하세요. // Find every natural number n for which n^2 − 10n + 21 is prime.
+ n^2 − 10n + 21 = (n − 3)(n − 7)
+ 소수이려면 두 인수 가운데 하나가 1 또는 −1이어야 한다 // For a prime, one factor must be 1 or −1
+ n − 7 = 1이면 n = 8, 값은 5 × 1 = 5. n − 3 = −1이면 n = 2, 값은 (−1) × (−5) = 5 // n − 7 = 1 gives n = 8 with value 5 × 1 = 5. n − 3 = −1 gives n = 2 with value (−1) × (−5) = 5
+ n − 3 = 1이나 n − 7 = −1이면 값이 음수이므로 답은 2와 8 // n − 3 = 1 and n − 7 = −1 give negative values, so n is 2 or 8
T 3^8 − 1은 30과 50 사이의 자연수 세 개로 나누어떨어집니다. 인수분해를 이용해 세 수를 구하세요. // 3^8 − 1 is divisible by three natural numbers between 30 and 50. Use factoring to find them.
+ 3^8 − 1 = (3^4 + 1)(3^4 − 1) = 82 × 80
+ 82 × 80 = 2 × 41 × 2^4 × 5 = 2^5 × 5 × 41
+ 30과 50 사이의 약수: 2^5 = 32, 2^3 × 5 = 40, 41 // Factors between 30 and 50: 2^5 = 32, 2^3 × 5 = 40 and 41
+ 32, 40, 41
T 곱셈 공식을 이용하여 2026^2 − 2024 × 2028의 값을 구하세요. // Use a product formula to find 2026^2 − 2024 × 2028.
+ 2026 = a로 놓으면 2024 = a − 2, 2028 = a + 2 // Let 2026 = a. Then 2024 = a − 2 and 2028 = a + 2
+ a^2 − (a − 2)(a + 2) = a^2 − (a^2 − 4)
+ 답은 4 // The answer is 4
T x^2 + ax − 12가 계수가 정수인 두 일차식의 곱으로 인수분해될 때, 정수 a로 될 수 있는 값은 몇 개인지 구하세요. // x^2 + ax − 12 factors into two linear factors with integer coefficients. How many integer values can a take?
+ 곱이 −12인 두 정수의 합이 a이다 // a is the sum of two integers whose product is −12
+ (1, −12), (2, −6), (3, −4)에서 −11, −4, −1 // (1, −12), (2, −6), (3, −4) give −11, −4, −1
+ 부호를 바꾸면 11, 4, 1 // Switching the signs gives 11, 4, 1
+ 모두 6개 // 6 values
@g3u3
T 이차방정식 x^2 − 6x + k = 0이 서로 다른 두 자연수를 근으로 가질 때 k의 값을 모두 구하세요. // The equation x^2 − 6x + k = 0 has two different natural numbers as roots. Find every possible k.
+ (x − p)(x − q) = 0이라 하면 p + q = 6, pq = k // Writing it as (x − p)(x − q) = 0 gives p + q = 6 and pq = k
+ 합이 6인 서로 다른 두 자연수는 (1, 5), (2, 4) // Different natural numbers with sum 6: (1, 5) and (2, 4)
+ k = 5 또는 k = 8 // k = 5 or k = 8
T 이차방정식 x^2 − 4x + a = 0의 한 근이 2 + √(3)일 때, 유리수 a와 다른 한 근을 구하세요. // One root of x^2 − 4x + a = 0 is 2 + √(3). Find the rational number a and the other root.
+ x − 2 = √(3)의 양변을 제곱한다 // Square both sides of x − 2 = √(3)
+ x^2 − 4x + 4 = 3에서 x^2 − 4x + 1 = 0 // x^2 − 4x + 4 = 3 gives x^2 − 4x + 1 = 0
+ a = 1
+ x − 2 = ±√(3)이므로 다른 근은 2 − √(3) // x − 2 = ±√(3), so the other root is 2 − √(3)
T 이차방정식 x^2 − 3x − 1 = 0의 한 근을 m이라 할 때 m^2 + {1|m^2} 의 값을 구하세요. // Let m be a root of x^2 − 3x − 1 = 0. Find m^2 + {1|m^2}.
+ m^2 − 3m − 1 = 0을 m으로 나눈다 (m은 0이 아니다) // Divide m^2 − 3m − 1 = 0 by m (m is not 0)
+ m − {1|m} = 3
+ m^2 + {1|m^2} = (m − {1|m})^2 + 2
+ 9 + 2 = 11
T 쿠키 120개를 학생들에게 똑같이 나누어 주었습니다. 학생이 2명 적었다면 한 명이 2개씩 더 받았을 것입니다. 학생은 몇 명인지 구하세요. // 120 cookies are shared equally among some students. With 2 fewer students, each would get 2 more cookies. How many students are there?
+ 학생을 x명이라 하면 (x − 2)({120|x} + 2) = 120 // Let there be x students: (x − 2)({120|x} + 2) = 120
+ 정리하면 x^2 − 2x − 120 = 0 // This becomes x^2 − 2x − 120 = 0
+ (x − 12)(x + 10) = 0
+ x > 0이므로 12명 // x > 0, so 12 students
T 방정식 (x^2 + x)^2 − 8(x^2 + x) + 12 = 0을 푸세요. // Solve (x^2 + x)^2 − 8(x^2 + x) + 12 = 0.
+ x^2 + x = t로 놓으면 t^2 − 8t + 12 = 0, t = 2 또는 t = 6 // Let x^2 + x = t: t^2 − 8t + 12 = 0, so t = 2 or t = 6
+ x^2 + x − 2 = 0에서 x = 1, −2 // x^2 + x − 2 = 0 gives x = 1, −2
+ x^2 + x − 6 = 0에서 x = 2, −3 // x^2 + x − 6 = 0 gives x = 2, −3
+ 해는 모두 네 개 // There are four solutions in all
T 세로가 1, 가로가 x인 직사각형에서 한 변이 1인 정사각형을 잘라 냈더니 남은 직사각형이 처음 직사각형과 닮음이었습니다. x의 값을 구하세요. (x > 1) // A rectangle has height 1 and width x, with x > 1. Cutting off a square of side 1 leaves a rectangle similar to the original. Find x.
+ 남은 직사각형은 1과 x − 1, 닮음이므로 x : 1 = 1 : (x − 1) // What remains is 1 by x − 1, so similarity gives x : 1 = 1 : (x − 1)
+ x(x − 1) = 1에서 x^2 − x − 1 = 0 // x(x − 1) = 1 gives x^2 − x − 1 = 0
+ x = {1 ± √(5)|2}
+ x > 1이므로 x = {1 + √(5)|2} // x > 1, so x = {1 + √(5)|2}
T 두 이차방정식 x^2 + kx + 6 = 0과 x^2 + x + 6k = 0이 공통인 근을 하나만 가질 때 k의 값과 공통인 근을 구하세요. // The equations x^2 + kx + 6 = 0 and x^2 + x + 6k = 0 have exactly one common root. Find k and that root.
+ 두 식을 빼면 (k − 1)x + 6 − 6k = 0, 곧 (k − 1)(x − 6) = 0 // Subtracting gives (k − 1)x + 6 − 6k = 0, that is (k − 1)(x − 6) = 0
+ k = 1이면 두 방정식이 같아지므로 안 된다. 공통인 근은 x = 6 // If k = 1 the equations are the same, so that is out. The common root is x = 6
+ 36 + 6k + 6 = 0에서 k = −7 // 36 + 6k + 6 = 0 gives k = −7
+ 확인: 36 + 6 − 42 = 0 // Check: 36 + 6 − 42 = 0
T ∠B = 90°, AB = 12 cm, BC = 18 cm인 직각삼각형 ABC가 있습니다. 점 P는 A에서 B로 1초에 1 cm씩, 점 Q는 B에서 C로 1초에 2 cm씩 동시에 움직입니다. 삼각형 PBQ의 넓이가 32 cm²가 되는 것은 몇 초 뒤인지 모두 구하세요. // In right triangle ABC, ∠B = 90°, AB = 12 cm and BC = 18 cm. P moves from A towards B at 1 cm/s while Q moves from B towards C at 2 cm/s. After how many seconds is the area of triangle PBQ equal to 32 cm²? Find all answers.
+ t초 뒤 PB = 12 − t, BQ = 2t (0 < t ≤ 9) // After t seconds PB = 12 − t and BQ = 2t (0 < t ≤ 9)
+ {1|2} × (12 − t) × 2t = 32
+ t^2 − 12t + 32 = 0, (t − 4)(t − 8) = 0
+ 4초 뒤와 8초 뒤 // After 4 seconds and after 8 seconds
@g3u4
T 이차함수 y = x^2 − 6x + k의 그래프의 꼭짓점이 직선 y = 2x − 1 위에 있을 때 k의 값을 구하세요. // The vertex of y = x^2 − 6x + k lies on the line y = 2x − 1. Find k.
+ y = (x − 3)^2 + k − 9
+ 꼭짓점은 (3, k − 9) // The vertex is (3, k − 9)
+ k − 9 = 2 × 3 − 1 = 5
+ k = 14
T 이차함수 y = −x^2 + 2x + 8의 그래프가 x축과 만나는 두 점을 A, B, 꼭짓점을 C라 할 때 삼각형 ABC의 넓이를 구하세요. // The graph of y = −x^2 + 2x + 8 meets the x-axis at A and B, and its vertex is C. Find the area of triangle ABC.
~ gr; -4,6,-2,10; P-1,2,8; p-2,0,A; p4,0,B; p1,9,C
+ −(x + 2)(x − 4) = 0에서 A(−2, 0), B(4, 0), AB = 6 // −(x + 2)(x − 4) = 0 gives A(−2, 0) and B(4, 0), so AB = 6
+ y = −(x − 1)^2 + 9에서 C(1, 9) // y = −(x − 1)^2 + 9 gives C(1, 9)
+ {1|2} × 6 × 9 = 27
T 축의 방정식이 x = 2이고 두 점 (0, −3), (5, 2)를 지나는 이차함수의 식을 구하고, 최솟값을 구하세요. // A quadratic function has axis x = 2 and passes through (0, −3) and (5, 2). Find its equation and its minimum value.
+ y = a(x − 2)^2 + q로 놓는다 // Let y = a(x − 2)^2 + q
+ 4a + q = −3, 9a + q = 2
+ 빼면 5a = 5, a = 1, q = −7 // Subtracting: 5a = 5, so a = 1 and q = −7
+ y = (x − 2)^2 − 7, 최솟값 −7 // y = (x − 2)^2 − 7, with minimum −7
T y = x^2과 직선 y = x + 2의 그래프가 만나는 두 점을 A, B라 할 때 삼각형 OAB의 넓이를 구하세요. (O는 원점) // The graphs of y = x^2 and y = x + 2 meet at A and B. Find the area of triangle OAB, where O is the origin.
~ gr; -3,3,-1,6; P1,0,0; P1,2; p-1,1,A; p2,4,B
+ x^2 = x + 2에서 (x + 1)(x − 2) = 0, A(−1, 1), B(2, 4) // x^2 = x + 2 gives (x + 1)(x − 2) = 0, so A(−1, 1) and B(2, 4)
+ 직선과 y축의 교점 C(0, 2)로 삼각형을 둘로 나눈다. OC = 2 // Split the triangle at C(0, 2), where the line meets the y-axis. OC = 2
+ {1|2} × 2 × 1 + {1|2} × 2 × 2 = 3
T 두 포물선 y = x^2과 y = 12 − x^2 사이에 정사각형을 넣었습니다. 네 꼭짓점이 두 개씩 두 포물선 위에 있고 변이 축과 평행할 때 정사각형의 넓이를 구하세요. // A square with sides parallel to the axes fits between y = x^2 and y = 12 − x^2, with two vertices on each parabola. Find its area.
+ 꼭짓점의 x좌표를 t와 −t (t > 0)라 하면 가로는 2t // Let the vertices have x-coordinates t and −t (t > 0). The width is 2t
+ 세로는 12 − t^2 − t^2 = 12 − 2t^2 // The height is 12 − t^2 − t^2 = 12 − 2t^2
+ 2t = 12 − 2t^2에서 (t + 3)(t − 2) = 0, t = 2 // 2t = 12 − 2t^2 gives (t + 3)(t − 2) = 0, so t = 2
+ 한 변이 4이므로 넓이는 16 // The side is 4, so the area is 16
T 길이가 40 cm인 철사를 둘로 잘라 정사각형 두 개를 만듭니다. 두 정사각형의 넓이의 합이 가장 작을 때의 값을 구하세요. // A 40 cm wire is cut into two pieces, and each piece is bent into a square. Find the least possible total area of the two squares.
+ 한 정사각형의 한 변을 x라 하면 다른 하나는 10 − x // If one square has side x, the other has side 10 − x
+ S = x^2 + (10 − x)^2 = 2x^2 − 20x + 100
+ S = 2(x − 5)^2 + 50
+ x = 5일 때 가장 작은 값 50 (cm²) // The least value is 50 (cm²), when x = 5
T 높이 25 m인 건물 옥상에서 위로 쏜 공의 t초 뒤의 높이는 h = −5t^2 + 20t + 25 (m)입니다. 가장 높이 올라갔을 때의 높이와 땅에 떨어질 때까지 걸리는 시간을 구하세요. // A ball is launched upward from the roof of a 25 m building. After t seconds its height is h = −5t^2 + 20t + 25 (m). Find its greatest height and the time until it hits the ground.
+ h = −5(t − 2)^2 + 45
+ t = 2일 때 가장 높고 높이는 45 m // It is highest at t = 2, at 45 m
+ −5(t + 1)(t − 5) = 0
+ t > 0이므로 5초 뒤 // t > 0, so after 5 seconds
T 이차함수 y = x^2 − 2kx + 4k의 최솟값을 m이라 합니다. m을 k의 식으로 나타내고, m의 최댓값을 구하세요. // Let m be the minimum value of y = x^2 − 2kx + 4k. Write m in terms of k, then find the greatest value of m.
+ y = (x − k)^2 − k^2 + 4k
+ m = −k^2 + 4k
+ m = −(k − 2)^2 + 4
+ k = 2일 때 m의 최댓값은 4 // The greatest value of m is 4, when k = 2
@g3u5
T 예각 A에 대하여 tan A = 2일 때 {sin A + cos A|sin A − cos A} 의 값을 구하세요. // A is an acute angle with tan A = 2. Find {sin A + cos A|sin A − cos A}.
+ 이웃변을 1, 마주 보는 변을 2로 놓으면 빗변은 √(5) // Take adjacent side 1 and opposite side 2. The hypotenuse is √(5)
+ sin A = {2|√(5)},  cos A = {1|√(5)}
+ 분자는 {3|√(5)}, 분모는 {1|√(5)} // The top is {3|√(5)} and the bottom is {1|√(5)}
+ 값은 3 // The value is 3
T ∠A = 90°인 직각삼각형 ABC에서 AB = 6, AC = 8이고 A에서 BC에 내린 수선의 발을 H라 합니다. sin(∠BAH) + sin(∠CAH)의 값을 구하세요. // In triangle ABC, ∠A = 90°, AB = 6 and AC = 8. H is the foot of the perpendicular from A to BC. Find sin(∠BAH) + sin(∠CAH).
+ BC = √(6^2 + 8^2) = 10
+ ∠BAH = 90° − ∠B = ∠C이고 ∠CAH = ∠B // ∠BAH = 90° − ∠B = ∠C, and ∠CAH = ∠B
+ sin C = {6|10},  sin B = {8|10}
+ {6|10} + {8|10} = {7|5}
T ∠B = 90°, ∠C = 30°, AB = 1인 직각삼각형 ABC가 있습니다. BC를 C 쪽으로 늘여 CD = CA가 되는 점 D를 잡습니다. 이 그림을 이용해 tan 15°의 값을 구하세요. // In right triangle ABC, ∠B = 90°, ∠C = 30° and AB = 1. BC is extended past C to a point D with CD = CA. Use this figure to find tan 15°.
+ AC = 2, BC = √(3)
+ CD = CA = 2이므로 △CAD는 이등변삼각형, ∠D = 30° ÷ 2 = 15° // CD = CA = 2, so △CAD is isosceles and ∠D = 30° ÷ 2 = 15°
+ tan 15° = {AB|BD} = {1|2 + √(3)}
+ 유리화하면 2 − √(3) // Rationalizing gives 2 − √(3)
T 이웃한 두 변의 길이가 6 cm, 8 cm이고 끼인각이 60°인 평행사변형의 넓이와 짧은 대각선의 길이를 구하세요. // A parallelogram has neighbouring sides 6 cm and 8 cm with a 60° angle between them. Find its area and its shorter diagonal.
+ 넓이는 6 × 8 × sin 60° = 24√(3) (cm²) // Area: 6 × 8 × sin 60° = 24√(3) (cm²)
+ 6 cm인 변의 끝에서 8 cm인 변에 내린 수선의 길이는 3√(3), 밑변 쪽은 3 // The perpendicular from the end of the 6 cm side is 3√(3), and it cuts off 3 on the 8 cm side
+ (3√(3))^2 + (8 − 3)^2 = 27 + 25 = 52
+ 짧은 대각선은 √(52) = 2√(13) (cm) // The shorter diagonal is √(52) = 2√(13) (cm)
T 두 대각선의 길이가 10 cm, 8 cm이고 두 대각선이 이루는 각이 45°인 사각형의 넓이를 구하세요. 공식이 나오는 까닭도 설명하세요. // A quadrilateral has diagonals 10 cm and 8 cm that cross at 45°. Find its area, and explain where the formula comes from.
+ 각 꼭짓점을 지나고 대각선에 평행한 선을 그으면 변이 10, 8이고 끼인각이 45°인 평행사변형이 된다 // Lines through the vertices parallel to the diagonals form a parallelogram with sides 10 and 8 and angle 45°
+ 사각형의 넓이는 이 평행사변형의 절반이다 // The quadrilateral is half of it
+ {1|2} × 10 × 8 × {√(2)|2} = 20√(2) (cm²)
T 삼각형 ABC에서 ∠B = 45°, ∠C = 60°, AB = 6√(2) cm일 때 삼각형의 넓이를 구하세요. // In triangle ABC, ∠B = 45°, ∠C = 60° and AB = 6√(2) cm. Find its area.
+ A에서 BC에 내린 수선의 발을 H라 하면 AH = BH = 6√(2) × {√(2)|2} = 6 // With H the foot of the perpendicular from A: AH = BH = 6√(2) × {√(2)|2} = 6
+ CH = {6|tan 60°} = 2√(3)
+ BC = 6 + 2√(3)
+ {1|2} × (6 + 2√(3)) × 6 = 18 + 6√(3) (cm²)
T 0° < A < 90°이고 sin A가 이차방정식 2x^2 − 3x + 1 = 0의 근일 때, A의 크기와 tan A의 값을 구하세요. // If 0° < A < 90° and sin A is a root of 2x^2 − 3x + 1 = 0, find A and tan A.
+ (2x − 1)(x − 1) = 0에서 x = {1|2} 또는 1 // (2x − 1)(x − 1) = 0 gives x = {1|2} or 1
+ A < 90°이면 sin A < 1이므로 sin A = {1|2} // For A < 90°, sin A < 1, so sin A = {1|2}
+ A = 30°
+ tan 30° = {√(3)|3}
T AB = 8 cm, AC = 6 cm, ∠A = 60°인 삼각형 ABC에서 ∠A의 이등분선이 BC와 만나는 점을 D라 합니다. 넓이를 이용해 AD의 길이를 구하세요. // In triangle ABC, AB = 8 cm, AC = 6 cm and ∠A = 60°. The bisector of ∠A meets BC at D. Use areas to find AD.
+ △ABC = {1|2} × 8 × 6 × sin 60° = 12√(3)
+ △ABD + △ADC = {1|2} × 8 × AD × sin 30° + {1|2} × 6 × AD × sin 30° = {7|2}AD
+ {7|2}AD = 12√(3)
+ AD = {24√(3)|7} (cm)
@g3u6
T 반지름이 5 cm인 원에 길이가 6 cm, 8 cm인 평행한 두 현이 있습니다. 두 현 사이의 거리로 될 수 있는 값을 모두 구하세요. // A circle of radius 5 cm has two parallel chords of lengths 6 cm and 8 cm. Find every possible distance between them.
+ 중심에서 6 cm인 현까지의 거리는 √(25 − 9) = 4 // From the centre to the 6 cm chord: √(25 − 9) = 4
+ 8 cm인 현까지의 거리는 √(25 − 16) = 3 // To the 8 cm chord: √(25 − 16) = 3
+ 중심의 양쪽에 있으면 4 + 3 = 7 (cm) // On opposite sides of the centre: 4 + 3 = 7 (cm)
+ 같은 쪽에 있으면 4 − 3 = 1 (cm) // On the same side: 4 − 3 = 1 (cm)
T 반지름이 5 cm인 원 O 밖의 점 P에서 그은 두 접선의 접점을 A, B라 합니다. PA = 12 cm일 때 AB의 길이를 구하세요. // From a point P outside a circle with centre O and radius 5 cm, tangents touch the circle at A and B. If PA = 12 cm, find AB.
+ OA ⊥ PA이므로 PO = √(5^2 + 12^2) = 13 // OA ⊥ PA, so PO = √(5^2 + 12^2) = 13
+ PO는 AB를 수직이등분한다. A에서 PO까지의 거리를 h라 한다 // PO is the perpendicular bisector of AB. Let h be the distance from A to PO
+ {1|2} × 13 × h = {1|2} × 5 × 12에서 h = {60|13} // {1|2} × 13 × h = {1|2} × 5 × 12 gives h = {60|13}
+ AB = 2h = {120|13} (cm)
T 세 변의 길이가 8 cm, 15 cm, 17 cm인 삼각형에 내접하는 원의 반지름을 접선의 길이를 이용해 구하세요. // Use tangent lengths to find the radius of the circle inscribed in a triangle with sides 8 cm, 15 cm and 17 cm.
+ 8^2 + 15^2 = 17^2이므로 직각삼각형이다 // 8^2 + 15^2 = 17^2, so it is a right triangle
+ 직각인 꼭짓점에서 접점까지의 길이는 반지름 r과 같다 // From the right-angled vertex, the tangent length equals the radius r
+ 빗변은 (8 − r) + (15 − r) = 17 // The hypotenuse is (8 − r) + (15 − r) = 17
+ r = 3 (cm)
T AB가 지름인 원 위에 두 점 C, D가 있고, C와 D는 AB에 대하여 서로 반대쪽에 있습니다. ∠BAC = 28°일 때 ∠ADC의 크기를 구하세요. // AB is a diameter of a circle, and points C and D on the circle are on opposite sides of AB. If ∠BAC = 28°, find ∠ADC.
+ AB가 지름이므로 ∠ACB = 90° // AB is a diameter, so ∠ACB = 90°
+ ∠ABC = 90° − 28° = 62°
+ ∠ADC와 ∠ABC는 같은 호 AC에 대한 원주각이다 // ∠ADC and ∠ABC stand on the same arc AC
+ ∠ADC = 62°
T 반지름이 6 cm인 원에 내접하는 삼각형 ABC에서 호 AB, BC, CA의 길이의 비가 3 : 4 : 5입니다. 삼각형의 세 각의 크기와 AB의 길이를 구하세요. // Triangle ABC is inscribed in a circle of radius 6 cm, and arcs AB, BC and CA are in the ratio 3 : 4 : 5. Find the three angles and the length AB.
+ 원주각은 호의 길이에 비례하고 합은 180°, 180 ÷ 12 = 15 // Inscribed angles are proportional to arcs and add to 180°: 180 ÷ 12 = 15
+ ∠C = 45°, ∠A = 60°, ∠B = 75°
+ 호 AB의 중심각은 90° // Arc AB has central angle 90°
+ AB = √(6^2 + 6^2) = 6√(2) (cm)
T 원에 내접하는 사각형 ABCD에서 AB와 DC의 연장선이 만나는 점을 E, AD와 BC의 연장선이 만나는 점을 F라 합니다. ∠E = 32°, ∠F = 28°일 때 ∠A의 크기를 구하세요. // ABCD is inscribed in a circle. AB and DC extended meet at E, and AD and BC extended meet at F. If ∠E = 32° and ∠F = 28°, find ∠A.
+ ∠A = x라 하면 원에 내접하는 사각형의 외각이므로 ∠ECB = ∠FCD = x // Let ∠A = x. As exterior angles of a cyclic quadrilateral, ∠ECB = ∠FCD = x
+ △EBC에서 ∠EBC = 180° − 32° − x, 이것은 ∠ADC와 같다 // In △EBC, ∠EBC = 180° − 32° − x, which equals ∠ADC
+ △FDC에서 ∠FDC = 180° − 28° − x, 이것은 ∠ABC와 같다 // In △FDC, ∠FDC = 180° − 28° − x, which equals ∠ABC
+ 두 각의 합이 180°이므로 300° − 2x = 180°, x = 60° // These two add to 180°, so 300° − 2x = 180° and x = 60°
T ∠A = ∠B = 90°이고 AD = 6 cm, BC = 12 cm인 사다리꼴 ABCD에 원이 내접합니다. 원의 반지름을 구하세요. // A circle is inscribed in trapezoid ABCD with ∠A = ∠B = 90°, AD = 6 cm and BC = 12 cm. Find its radius.
+ AB = 2r이고 마주 보는 변의 합이 같으므로 CD = 6 + 12 − 2r = 18 − 2r // AB = 2r, and opposite sides have equal sums, so CD = 6 + 12 − 2r = 18 − 2r
+ D에서 BC에 수선을 내리면 (18 − 2r)^2 = (2r)^2 + 6^2 // Dropping a perpendicular from D to BC: (18 − 2r)^2 = (2r)^2 + 6^2
+ 324 − 72r = 36
+ r = 4 (cm)
T 원 O의 지름 AB의 연장선 위의 점 P에서 원에 그은 접선의 접점을 T라 합니다. A가 P에 더 가깝고, ∠P = 30°, 원의 반지름이 4 cm일 때 삼각형 TAB의 넓이를 구하세요. // P lies on diameter AB extended, nearer to A, and a tangent from P touches the circle at T. If ∠P = 30° and the radius is 4 cm, find the area of triangle TAB.
+ ∠OTP = 90°이므로 ∠TOP = 60° // ∠OTP = 90°, so ∠TOP = 60°
+ OA = OT이므로 △OAT는 정삼각형, TA = 4 // OA = OT, so △OAT is equilateral and TA = 4
+ ∠ATB = 90°이므로 TB = √(8^2 − 4^2) = 4√(3) // ∠ATB = 90°, so TB = √(8^2 − 4^2) = 4√(3)
+ {1|2} × 4 × 4√(3) = 8√(3) (cm²)
@g3u7
T 세 수 a, b, c의 평균이 5, 분산이 4입니다. 세 수 2a + 1, 2b + 1, 2c + 1의 평균과 표준편차를 구하고 까닭을 설명하세요. // The numbers a, b and c have mean 5 and variance 4. Find the mean and standard deviation of 2a + 1, 2b + 1 and 2c + 1, and explain.
+ 평균은 2 × 5 + 1 = 11 // Mean: 2 × 5 + 1 = 11
+ 1을 더해도 편차는 그대로이고, 2배 하면 편차도 2배가 된다 // Adding 1 leaves the deviations alone, and doubling doubles them
+ 분산은 2^2 × 4 = 16 // Variance: 2^2 × 4 = 16
+ 표준편차는 √(16) = 4 // Standard deviation: √(16) = 4
T 다섯 수 4, 6, 8, x, y의 평균이 6, 분산이 5.2일 때 x와 y의 값을 구하세요. (x < y) // The five numbers 4, 6, 8, x and y have mean 6 and variance 5.2. Find x and y, with x < y.
+ 합이 30이므로 x + y = 12 // The sum is 30, so x + y = 12
+ 편차의 제곱의 합은 5.2 × 5 = 26 // The squared deviations add to 5.2 × 5 = 26
+ 4 + 0 + 4 + (x − 6)^2 + (y − 6)^2 = 26, x와 y는 6에서 같은 거리에 있으므로 (x − 6)^2 = 9 // 4 + 0 + 4 + (x − 6)^2 + (y − 6)^2 = 26. x and y are equally far from 6, so (x − 6)^2 = 9
+ x = 3, y = 9
T A반 10명과 B반 15명의 시험 점수의 평균은 모두 70점이고, 표준편차는 각각 6점, 4점입니다. 두 반 전체의 분산을 구하세요. // Class A (10 students) and class B (15 students) both have mean 70, with standard deviations 6 and 4. Find the variance for the two classes together.
+ 평균이 같으므로 전체 평균도 70점이고 편차는 그대로이다 // The means agree, so the overall mean is 70 and every deviation stays the same
+ 편차의 제곱의 합: 10 × 36 + 15 × 16 = 600 // Sum of squared deviations: 10 × 36 + 15 × 16 = 600
+ 600 ÷ 25 = 24
T 자료 3, 5, 6, 8, 9, 12, 14, 20의 사분위수 범위를 구하고, 이 자료의 가장 큰 값 20을 60으로 바꾸면 범위와 사분위수 범위가 각각 어떻게 되는지 설명하세요. // Find the interquartile range of 3, 5, 6, 8, 9, 12, 14, 20. If the largest value 20 is changed to 60, what happens to the range and to the interquartile range?
+ Q1 = (5 + 6) ÷ 2 = 5.5, Q3 = (12 + 14) ÷ 2 = 13
+ 사분위수 범위는 13 − 5.5 = 7.5 // The interquartile range is 13 − 5.5 = 7.5
+ 범위는 17에서 57로 크게 늘지만 사분위수 범위는 7.5 그대로이다 // The range jumps from 17 to 57, but the interquartile range stays 7.5
T 어떤 다섯 수의 합이 40, 제곱의 합이 340입니다. 표준편차를 구하세요. // Five numbers have sum 40, and the sum of their squares is 340. Find the standard deviation.
+ 평균은 40 ÷ 5 = 8 // The mean is 40 ÷ 5 = 8
+ 분산 = (제곱의 평균) − (평균의 제곱) // Variance = (mean of the squares) − (square of the mean)
+ 340 ÷ 5 − 8^2 = 4
+ 표준편차는 2 // The standard deviation is 2
T 10개의 수의 평균을 5, 분산을 9로 구했는데, 3과 7을 각각 1과 9로 잘못 적었다는 것을 알았습니다. 바른 평균과 분산을 구하세요. // Ten numbers were found to have mean 5 and variance 9, but a 3 and a 7 had been written as 1 and 9. Find the correct mean and variance.
+ 3 + 7 = 1 + 9이므로 평균은 그대로 5 // 3 + 7 = 1 + 9, so the mean is still 5
+ 잘못 적은 두 수의 편차의 제곱: 16 + 16 = 32, 바른 수: 4 + 4 = 8 // Squared deviations of the wrong pair: 16 + 16 = 32, and of the right pair: 4 + 4 = 8
+ 편차의 제곱의 합은 90 − 32 + 8 = 66 // The sum of squared deviations is 90 − 32 + 8 = 66
+ 분산은 66 ÷ 10 = 6.6 // The variance is 66 ÷ 10 = 6.6
T 공부한 시간 x(시간, 0부터 9까지 조사)와 점수 y의 추세선이 y = 6x + 40입니다. 5시간 공부하고 76점을 받은 학생은 예측보다 몇 점 높은지 구하고, x = 15일 때 이 식으로 예측하면 안 되는 까닭을 쓰세요. // For study time x (hours, surveyed from 0 to 9) and mark y, the line of best fit is y = 6x + 40. How many marks above the prediction is a student who studied 5 hours and got 76? Why should the line not be used at x = 15?
+ 예측은 6 × 5 + 40 = 70 // Prediction: 6 × 5 + 40 = 70
+ 76 − 70 = 6점 높다 // 76 − 70 = 6 marks above
+ x = 15이면 6 × 15 + 40 = 130이 되어 100점을 넘는다 // At x = 15 it gives 6 × 15 + 40 = 130, which is over 100
+ 조사한 범위 밖에서는 같은 관계가 이어진다고 볼 수 없다 // Outside the surveyed range the same pattern may not continue
T 연속하는 다섯 짝수의 분산은 어떤 짝수에서 시작하든 항상 같습니다. 그 값을 구하고 까닭을 설명하세요. // The variance of five consecutive even numbers is always the same, whichever one you start from. Find it and explain.
+ 가운데 수를 m이라 하면 m − 4, m − 2, m, m + 2, m + 4 // With middle number m: m − 4, m − 2, m, m + 2, m + 4
+ 평균은 m이고 편차는 −4, −2, 0, 2, 4로 m과 상관없다 // The mean is m, and the deviations −4, −2, 0, 2, 4 do not depend on m
+ (16 + 4 + 0 + 4 + 16) ÷ 5 = 8
`);
