/* 서술형 연습 10문제 (고1) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@h1u1
= 다항식의 나눗셈 // Dividing polynomials
A 2x^3 − 5x^2 + 4x − 7을 x − 2로 나눈 몫과 나머지를 조립제법으로 구하고, A = BQ + R 꼴로 쓰세요. 나머지를 다른 방법으로도 확인하세요. // Use synthetic division to divide 2x^3 − 5x^2 + 4x − 7 by x − 2. Write the result as A = BQ + R, then check the remainder another way.
+ 계수 2, −5, 4, −7에 2를 써서 2, −1, 2, −3 // With 2 and coefficients 2, −5, 4, −7: 2, −1, 2, −3
+ 몫 2x^2 − x + 2, 나머지 −3 // Quotient 2x^2 − x + 2, remainder −3
+ 2x^3 − 5x^2 + 4x − 7 = (x − 2)(2x^2 − x + 2) − 3
+ f(2) = 16 − 20 + 8 − 7 = −3
= 항등식의 계수 // Coefficients of an identity
A 모든 x에 대해 a(x − 1)^2 + b(x − 1) + c = 3x^2 − 2x + 5가 성립할 때 a, b, c를 구하세요. // The equation a(x − 1)^2 + b(x − 1) + c = 3x^2 − 2x + 5 is true for every x. Find a, b and c.
+ x = 1을 넣어 c = 3 − 2 + 5 = 6 // Put in x = 1: c = 3 − 2 + 5 = 6
+ x^2의 계수에서 a = 3 // The x^2 coefficients give a = 3
+ x의 계수 −2a + b = −2에서 b = 4 // The x coefficients −2a + b = −2 give b = 4
+ 검산: x = 0이면 3 − 4 + 6 = 5 // Check at x = 0: 3 − 4 + 6 = 5
= 나머지정리는 왜 될까 // Why the remainder theorem works
C f(x)를 x − a로 나눈 나머지가 f(a)와 같은 까닭을 A = BQ + R을 써서 설명하고, 2x − 1로 나눌 때는 어떤 값을 넣는지 말하세요. // Use A = BQ + R to explain why the remainder when f(x) is divided by x − a equals f(a). What value do you use when dividing by 2x − 1?
+ 일차식으로 나누면 나머지는 상수: f(x) = (x − a)Q(x) + R // Dividing by a linear expression leaves a constant: f(x) = (x − a)Q(x) + R
+ x = a를 넣으면 (a − a)Q(a) = 0이 됨 // At x = a the first part is (a − a)Q(a) = 0
+ 그래서 f(a) = R // So f(a) = R
+ 2x − 1 = 0이 되는 x = {1|2}을 넣음 // For 2x − 1, use x = {1|2}, which makes it 0
= 네 제곱의 인수분해 // Factoring a quartic
A x^4 − 13x^2 + 36을 인수분해하고, 이 식의 값이 0이 되는 x를 모두 구하세요. // Factor x^4 − 13x^2 + 36, then find every x that makes it zero.
+ x^2 = t로 놓으면 t^2 − 13t + 36 // Let x^2 = t: t^2 − 13t + 36
+ (t − 4)(t − 9)
+ (x − 2)(x + 2)(x − 3)(x + 3)
+ x = ±2, ±3
= 이차식으로 나눈 나머지 // Dividing by a quadratic
T 다항식 f(x)를 (x − 1)(x − 4)로 나눈 나머지는 2x + 3입니다. f(x)를 x − 4로 나눈 나머지와, xf(x)를 x − 1로 나눈 나머지를 구하세요. // Dividing f(x) by (x − 1)(x − 4) leaves remainder 2x + 3. Find the remainder when f(x) is divided by x − 4, and when xf(x) is divided by x − 1.
+ f(x) = (x − 1)(x − 4)Q(x) + 2x + 3
+ f(4) = 2 × 4 + 3 = 11
+ f(1) = 2 × 1 + 3 = 5
+ xf(x)에 1을 넣으면 1 × f(1) = 5 // At x = 1, xf(x) is 1 × f(1) = 5
= 인수를 찾는 방법 // How to look for factors
C 삼차식 x^3 + 2x^2 − 5x − 6을 인수분해하려고 합니다. 어떤 수부터 넣어 볼지 정하는 방법과 그 까닭을 설명하고, 끝까지 인수분해하세요. // You want to factor x^3 + 2x^2 − 5x − 6. Explain how to choose which numbers to try and why, then factor it completely.
+ 상수항 −6의 약수 ±1, ±2, ±3, ±6을 넣어 봄 // Try the factors of the constant −6: ±1, ±2, ±3, ±6
+ 일차인수들의 상수를 곱하면 상수항이 되기 때문 // The constants in the linear factors multiply to the constant term
+ f(−1) = −1 + 2 + 5 − 6 = 0이므로 x + 1이 인수 // f(−1) = −1 + 2 + 5 − 6 = 0, so x + 1 is a factor
+ (x + 1)(x^2 + x − 6) = (x + 1)(x + 3)(x − 2)
= 세 수의 곱셈 공식 // A formula for three numbers
A a + b + c = 6, ab + bc + ca = 11일 때 a^2 + b^2 + c^2을 구하세요. 또 직육면체의 모서리 길이의 합이 48 cm, 겉넓이가 94 cm²일 때 대각선의 길이를 구하세요. // If a + b + c = 6 and ab + bc + ca = 11, find a^2 + b^2 + c^2. Then find the diagonal of a box whose edges total 48 cm and whose surface area is 94 cm².
+ 6^2 − 2 × 11 = 14
+ 모서리 4(a + b + c) = 48에서 합은 12 // Edges: 4(a + b + c) = 48, so the sum is 12
+ 겉넓이 2(ab + bc + ca) = 94 // Surface: 2(ab + bc + ca) = 94
+ 12^2 − 94 = 50, 대각선 √(50) = 5√(2) cm // 12^2 − 94 = 50, so the diagonal is √(50) = 5√(2) cm
= 큰 수의 나머지 // Remainders of large numbers
T 나머지정리를 써서 7^20을 6으로 나눈 나머지와 7^20을 8로 나눈 나머지를 구하세요. x = 7로 놓고 x^20을 x − 1과 x + 1로 나누어 보세요. // Use the remainder theorem to find the remainder when 7^20 is divided by 6 and by 8. Let x = 7 and divide x^20 by x − 1 and x + 1.
+ x^20을 x − 1로 나눈 나머지는 1^20 = 1 // Dividing x^20 by x − 1 leaves 1^20 = 1
+ x = 7이면 x − 1 = 6, 나머지 1 // With x = 7, x − 1 = 6, so the remainder is 1
+ x + 1로 나눈 나머지는 (−1)^20 = 1 // Dividing by x + 1 leaves (−1)^20 = 1
+ x + 1 = 8이므로 8로 나눈 나머지도 1 // x + 1 = 8, so the remainder on dividing by 8 is also 1
= 수영장의 부피 // The volume of a pool
R 직육면체 모양 수영장의 부피는 V(x) = 2x^3 + 7x^2 + 7x + 2 (m³)이고 깊이는 (x + 1) m입니다. // A rectangular pool has volume V(x) = 2x^3 + 7x^2 + 7x + 2 (m³) and depth (x + 1) m.
~ so; box; ; ; x + 1
?A V(x)를 완전히 인수분해하여 바닥의 두 변을 구하세요. // Factor V(x) completely to find the two sides of the floor.
+ V(−1) = −2 + 7 − 7 + 2 = 0
+ 몫은 2x^2 + 5x + 2 // The quotient is 2x^2 + 5x + 2
+ (2x + 1)(x + 2), 바닥은 (2x + 1) m, (x + 2) m // (2x + 1)(x + 2): the floor is (2x + 1) m by (x + 2) m
?T 바닥의 넓이가 35 m²일 때 x와 부피를 구하고, 물을 90%만 채울 때의 양을 구하세요. // The floor has area 35 m². Find x and the volume. How much water fills it to 90%?
+ 2x^2 + 5x + 2 = 35에서 2x^2 + 5x − 33 = 0 // 2x^2 + 5x + 2 = 35 gives 2x^2 + 5x − 33 = 0
+ (2x + 11)(x − 3) = 0, x > 0이므로 x = 3 // (2x + 11)(x − 3) = 0 and x > 0, so x = 3
+ 깊이 4 m, 부피 35 × 4 = 140 m³ // Depth 4 m, volume 35 × 4 = 140 m³
+ 140 × 0.9 = 126 m³
?C V(x)가 x + 3으로 나누어떨어지지 않는다는 것을 나누지 않고 보이고, 나머지가 이 문제에서 무엇을 뜻하는지 설명하세요. // Show without dividing that x + 3 is not a factor of V(x), and explain what the remainder tells you here.
+ V(−3) = −54 + 63 − 21 + 2 = −10
+ 0이 아니므로 x + 3은 인수가 아님 // It is not 0, so x + 3 is not a factor
+ 한 변을 (x + 3) m로 잡으면 부피가 꼭 맞게 나누어지지 않고 −10이 남음 // A side of (x + 3) m would not divide the volume exactly; −10 would be left over
= 부호와 다항식의 비밀 // A secret-sharing polynomial
R 은행은 비밀 번호 s를 이차식 f(x) = ax^2 + bx + s에 숨기고, 세 직원에게 f(1) = 10, f(2) = 17, f(3) = 28을 하나씩 나누어 줍니다. // A bank hides a secret number s in f(x) = ax^2 + bx + s. Three workers are each given one value: f(1) = 10, f(2) = 17, f(3) = 28.
?A 세 값을 써서 a, b, s를 구하세요. // Use the three values to find a, b and s.
+ a + b + s = 10, 4a + 2b + s = 17, 9a + 3b + s = 28
+ 차례로 빼면 3a + b = 7, 5a + b = 11 // Subtract in turn: 3a + b = 7, 5a + b = 11
+ a = 2, b = 1, s = 7
?T 두 직원만 모이면 비밀을 알 수 없음을, 다른 비밀 s = 5에 맞는 이차식을 찾아 보이세요. f(1) = 10, f(2) = 17만 씁니다. // Show that two workers cannot find the secret: using only f(1) = 10 and f(2) = 17, find another quadratic with s = 5.
+ a + b = 5, 4a + 2b = 12
+ 둘째에서 첫째의 2배를 빼면 2a = 2 // Subtract twice the first from the second: 2a = 2
+ a = 1, b = 4, f(x) = x^2 + 4x + 5
+ 두 값에 모두 맞으므로 s를 하나로 정할 수 없음 // It fits both values, so s is not determined
?C 네 명이 모여야 비밀이 풀리게 하려면 몇 차식을 써야 하는지 까닭과 함께 설명하세요. // Explain what degree of polynomial is needed so that four workers are required.
+ 삼차식 // A cubic
+ 삼차식에는 모르는 계수가 네 개 있음 // A cubic has four unknown coefficients
+ 식이 네 개 있어야 모두 정해지므로 세 명으로는 모자람 // Four equations are needed, so three workers are not enough
@h1u2
= 켤레를 써서 계산하기 // Using a conjugate
A z = 2 − 3i일 때 z와 켤레복소수의 합과 곱을 구하고, {5 + i|z}를 a + bi 꼴로 나타내세요. // For z = 2 − 3i, find the sum and product of z and its conjugate, then write {5 + i|z} in the form a + bi.
+ 켤레는 2 + 3i, 합은 4 // The conjugate is 2 + 3i and the sum is 4
+ 곱은 4 + 9 = 13 // The product is 4 + 9 = 13
+ (5 + i)(2 + 3i) = 10 + 15i + 2i − 3 = 7 + 17i
+ {7|13} + {17|13}i
= 근으로 식 만들기 // Building an equation from its roots
A 이차방정식 2x^2 − 6x + 3 = 0의 두 근을 α, β라 할 때 α^2β + αβ^2과 {1|α} + {1|β}을 구하세요. // The roots of 2x^2 − 6x + 3 = 0 are α and β. Find α^2β + αβ^2 and {1|α} + {1|β}.
+ α + β = 3, αβ = {3|2}
+ α^2β + αβ^2 = αβ(α + β)
+ {3|2} × 3 = {9|2}
+ {1|α} + {1|β} = {α + β|αβ} = 3 ÷ {3|2} = 2
= i의 거듭제곱 // Powers of i
C i의 거듭제곱이 네 번마다 되풀이되는 까닭을 설명하고, i^99와 i + i^2 + i^3 + … + i^50의 값을 구하세요. // Explain why powers of i repeat every four, then find i^99 and i + i^2 + i^3 + … + i^50.
+ i, −1, −i, 1이고 i^4 = 1이라 그다음은 처음부터 되풀이 // They are i, −1, −i, 1, and since i^4 = 1 the cycle starts again
+ 99 = 4 × 24 + 3이므로 i^99 = i^3 = −i // 99 = 4 × 24 + 3, so i^99 = i^3 = −i
+ 이어진 네 개의 합은 0 // Any four in a row add to 0
+ 50 = 4 × 12 + 2이므로 남는 것은 i + i^2 = −1 + i // 50 = 4 × 12 + 2, leaving i + i^2 = −1 + i
= 이차부등식 풀기 // Solving a quadratic inequality
A −x^2 + 5x + 6 ≥ 0을 풀고, 해에 드는 정수의 개수를 구하세요. 같은 식이 음수가 되는 x의 범위도 쓰세요. // Solve −x^2 + 5x + 6 ≥ 0 and count the integers in the solution. Also give the values of x that make the expression negative.
~ gr; -3,8,-6,14; P-1,5,6
+ x^2 − 5x − 6 ≤ 0
+ (x + 1)(x − 6) ≤ 0
+ −1 ≤ x ≤ 6, 정수 8개 // −1 ≤ x ≤ 6, which contains 8 integers
+ 음수인 곳은 x < −1 또는 x > 6 // It is negative for x < −1 or x > 6
= 켤레근의 성질 // Roots come in pairs
T 계수가 실수인 이차방정식 x^2 + ax + b = 0의 한 근이 3 − 2i입니다. a와 b를 구하고, 다른 근이 왜 정해지는지 설명하세요. 이 방정식의 근이 실수가 되게 하려면 b를 얼마 이하로 바꾸어야 할까요? // One root of x^2 + ax + b = 0, with real coefficients, is 3 − 2i. Find a and b, and say why the other root is determined. How small must b become for the roots to be real?
+ 계수가 실수이면 켤레 3 + 2i도 근 // With real coefficients the conjugate 3 + 2i is also a root
+ 합 6에서 a = −6 // The sum 6 gives a = −6
+ 곱 9 + 4 = 13에서 b = 13 // The product 9 + 4 = 13 gives b = 13
+ 36 − 4b ≥ 0에서 b ≤ 9 // 36 − 4b ≥ 0 gives b ≤ 9
= b² − 4ac가 말해 주는 것 // What b² − 4ac tells you
C 이차방정식의 근의 종류를 b^2 − 4ac로 알 수 있는 까닭을 근의 공식을 써서 설명하고, 세 경우를 그래프와 연결하세요. // Use the quadratic formula to explain why b^2 − 4ac tells you the type of roots, and link the three cases with graphs.
+ 근의 공식에서 근호 안이 b^2 − 4ac // b^2 − 4ac is under the root in the quadratic formula
+ 양수이면 ±로 서로 다른 두 실근, 그래프가 x축과 두 점에서 만남 // Positive: the ± gives two real roots, and the graph crosses the x-axis twice
+ 0이면 더하고 빼는 것이 없어 중근, x축에 접함 // Zero: the ± part vanishes, a double root, and the graph touches the axis
+ 음수이면 허근, x축과 만나지 않음 // Negative: non-real roots, and the graph misses the axis
= 그래프의 위아래 // Above or below a line
A 포물선 y = x^2 − 3x + 1이 직선 y = x − 2보다 아래에 있는 x의 범위를 구하고, 두 그래프가 만나는 점의 좌표를 쓰세요. // Find the values of x for which the parabola y = x^2 − 3x + 1 lies below the line y = x − 2, and give the points where they meet.
~ gr; -1,5,-3,4; P1,-3,1; P1,-2; p1,-1; p3,1
+ x^2 − 3x + 1 < x − 2
+ x^2 − 4x + 3 < 0, (x − 1)(x − 3) < 0
+ 1 < x < 3
+ 만나는 점 (1, −1), (3, 1) // They meet at (1, −1) and (3, 1)
= 늘 성립하는 부등식 // An inequality that always holds
T 부등식 ax^2 + 4x + a − 3 < 0이 모든 실수 x에 대해 성립하는 a의 범위를 구하세요. a = 0인 경우도 살펴보세요. // Find the values of a for which ax^2 + 4x + a − 3 < 0 holds for every real x. Consider a = 0 as well.
+ a = 0이면 4x − 3 < 0이라 모든 x에서 성립하지 않음 // If a = 0 it becomes 4x − 3 < 0, which fails for large x
+ 위로 볼록해야 하므로 a < 0 // The parabola must open downward: a < 0
+ 16 − 4a(a − 3) < 0에서 a^2 − 3a − 4 > 0 // 16 − 4a(a − 3) < 0 gives a^2 − 3a − 4 > 0
+ a < −1 또는 a > 4, a < 0과 함께 a < −1 // a < −1 or a > 4; with a < 0 this leaves a < −1
= 농구공과 천장 // A basketball and the ceiling
R 체육관에서 던진 공의 t초 뒤 높이는 h = −5t^2 + 9t + 2 (m)입니다. // In a gym, a ball’s height after t seconds is h = −5t^2 + 9t + 2 (m).
~ gr; -0.2,2.3,-1,8; J0,2|P-5,9,2; Y6; y2; y6
?A 공이 바닥에 닿는 때를 구하세요. // Find when the ball hits the floor.
+ 5t^2 − 9t − 2 = 0
+ (5t + 1)(t − 2) = 0
+ t > 0이므로 2초 // t > 0, so 2 s
?T 천장의 높이가 6 m입니다. 공이 천장에 닿는지 b^2 − 4ac로 알아보고, 천장이 6.5 m라면 어떤지도 조사하세요. // The ceiling is 6 m high. Use b^2 − 4ac to decide whether the ball reaches it. What if the ceiling were 6.5 m high?
+ −5t^2 + 9t + 2 = 6에서 5t^2 − 9t + 4 = 0 // −5t^2 + 9t + 2 = 6 gives 5t^2 − 9t + 4 = 0
+ 81 − 80 = 1 > 0이므로 닿음 // 81 − 80 = 1 > 0, so it reaches the ceiling
+ t = {4|5}초에 처음 닿음 // It first touches at t = {4|5} s
+ 6.5 m이면 81 − 90 = −9 < 0이라 닿지 않음 // At 6.5 m: 81 − 90 = −9 < 0, so it does not reach
?C (b)에서 b^2 − 4ac가 음수라는 것이 실제로 무엇을 뜻하는지, 허근을 답으로 쓰지 않는 까닭과 함께 설명하세요. // Explain what a negative b^2 − 4ac means in this situation, and why non-real roots are not used as answers.
+ 높이가 6.5 m가 되는 실제 시간이 없음 // There is no real time when the height is 6.5 m
+ 공의 가장 높은 곳이 6.5 m보다 낮음 // The ball’s greatest height is below 6.5 m
+ 시간은 실수여야 하므로 허근은 상황에 맞지 않음 // Time must be a real number, so non-real roots do not fit
= 온실의 온도 // Greenhouse temperature
R 온실의 온도는 아침 6시부터 t시간 뒤 T = −0.5t^2 + 6t + 10 (°C)입니다. (0 ≤ t ≤ 12) // The temperature in a greenhouse t hours after 6 a.m. is T = −0.5t^2 + 6t + 10 (°C) for 0 ≤ t ≤ 12.
?A 온도가 가장 높은 때와 그 온도를 구하세요. // Find when the temperature is highest, and that temperature.
+ T = −0.5(t^2 − 12t) + 10
+ T = −0.5(t − 6)^2 + 28
+ t = 6, 낮 12시에 28°C // t = 6: 28°C at noon
?T 식물은 20°C 이상 26°C 이하에서 가장 잘 자랍니다. 이 조건에 맞는 시간은 모두 몇 시간일까요? // The plants grow best from 20°C to 26°C. For how many hours in all is the temperature in this range?
+ T ≥ 20: (t − 6)^2 ≤ 16에서 2 ≤ t ≤ 10 // T ≥ 20: (t − 6)^2 ≤ 16 gives 2 ≤ t ≤ 10
+ T ≤ 26: (t − 6)^2 ≥ 4에서 t ≤ 4 또는 t ≥ 8 // T ≤ 26: (t − 6)^2 ≥ 4 gives t ≤ 4 or t ≥ 8
+ 함께 만족하는 곳은 2 ≤ t ≤ 4, 8 ≤ t ≤ 10 // Both hold for 2 ≤ t ≤ 4 and 8 ≤ t ≤ 10
+ 모두 4시간 // 4 hours in all
?C 이 이차식을 밤까지 이어서 쓰면 안 되는 까닭을 t = 18의 값을 써서 설명하세요. // Use t = 18 to explain why this formula should not be extended into the night.
+ −0.5 × 144 + 28 = −44
+ 밤 12시에 −44°C라는 터무니없는 값 // It predicts −44°C at midnight, which is unreasonable
+ 식은 낮 동안의 자료에 맞춘 것이라 정해진 범위에서만 씀 // The model fits only the daytime, so it is used only on its stated interval
@h1u3
= 자동차 번호판 // Licence plates
A 번호판은 영문 대문자 4개 뒤에 숫자 3개입니다. 만들 수 있는 번호판의 수와, 글자와 숫자가 모두 서로 다른 번호판의 수를 구하세요. // A licence plate has 4 capital letters followed by 3 digits. How many plates are possible? How many have no repeated letter and no repeated digit?
+ 26^4 × 10^3
+ 456976 × 1000 = 456976000
+ 글자 26 × 25 × 24 × 23 = 358800 // Letters: 26 × 25 × 24 × 23 = 358800
+ 숫자 10 × 9 × 8 = 720, 모두 358800 × 720 = 258336000 // Digits: 10 × 9 × 8 = 720; in all 358800 × 720 = 258336000
= 이웃하지 않게 앉기 // Not sitting together
A 어른 4명과 아이 3명이 긴 의자에 한 줄로 앉습니다. 아이끼리 이웃하지 않게 앉는 방법의 수를 구하세요. // Four adults and three children sit in a row. In how many ways can they sit so that no two children are next to each other?
+ 어른을 먼저 앉힘: 4! = 24 // Seat the adults first: 4! = 24
+ 사이와 양 끝에 자리 5곳 // There are 5 gaps, including the ends
+ 아이 3명을 5곳에: 5 × 4 × 3 = 60 // Place 3 children in the 5 gaps: 5 × 4 × 3 = 60
+ 24 × 60 = 1440가지 // 24 × 60 = 1440 ways
= 순열과 조합의 차이 // Permutation or combination?
C 10명 중에서 회장과 부회장을 뽑는 것과 대표 2명을 뽑는 것은 왜 경우의 수가 다른지 설명하고, 두 수의 관계를 식으로 쓰세요. // Explain why choosing a president and vice-president from 10 people gives a different count from choosing 2 representatives, and write how the two counts are related.
+ 회장과 부회장은 순서(맡은 일)가 다르면 다른 경우: 10 × 9 = 90 // The two jobs differ, so order matters: 10 × 9 = 90
+ 대표 2명은 순서가 없음 // For representatives the order does not matter
+ 같은 두 사람을 2! = 2번씩 센 것이므로 90 ÷ 2 = 45 // Each pair was counted 2! = 2 times, so 90 ÷ 2 = 45
+ nPr = nCr × r!
= 삼각형의 개수 // Counting triangles
A 원 위에 점 8개가 있습니다. 점을 이어 만들 수 있는 선분, 삼각형, 사각형의 수를 각각 구하세요. // There are 8 points on a circle. How many segments, triangles and quadrilaterals can be made by joining them?
~ gr; 0,10,0,10; =; !; O5,5,4,4; p8.696,6.531; p6.531,8.696; p3.469,8.696; p1.304,6.531; p1.304,3.469; p3.469,1.304; p6.531,1.304; p8.696,3.469
+ 어느 세 점도 한 직선 위에 있지 않음 // No three points lie on one line
+ 선분 8C2 = 28 // Segments: 8C2 = 28
+ 삼각형 8C3 = 56 // Triangles: 8C3 = 56
+ 사각형 8C4 = 70 // Quadrilaterals: 8C4 = 70
= 세 묶음으로 나누기 // Splitting into teams
T 9명을 3명씩 세 조로 나누는 방법의 수를 구하세요. 조에 이름(가, 나, 다)이 있을 때와 없을 때를 비교하고, 두 친구가 같은 조가 되는 방법(이름이 없는 조)의 수도 구하세요. // Nine people split into three teams of 3. Count the ways when the teams have names (A, B, C) and when they do not. For unnamed teams, in how many ways are two particular friends together?
+ 이름이 있으면 9C3 × 6C3 × 3C3 = 84 × 20 × 1 = 1680 // Named: 9C3 × 6C3 × 3C3 = 84 × 20 × 1 = 1680
+ 이름이 없으면 3! = 6으로 나눔: 1680 ÷ 6 = 280 // Unnamed: divide by 3! = 6: 1680 ÷ 6 = 280
+ 두 친구의 조에 한 명을 더 고름: 7가지 // Choose the third member of the friends’ team: 7 ways
+ 나머지 6명을 두 조로: 6C3 ÷ 2 = 10, 모두 7 × 10 = 70 // Split the other 6 into two teams: 6C3 ÷ 2 = 10; in all 7 × 10 = 70
= nCr = nC(n − r) // Choosing and leaving out
C 12명 중 9명을 뽑는 방법의 수가 12명 중 3명을 뽑는 방법의 수와 같은 까닭을 계산하지 않고 말로 설명하고, 값을 구하세요. // Without calculating, explain why choosing 9 of 12 people can be done in as many ways as choosing 3 of 12. Then find the number.
+ 뽑힐 9명을 정하면 남는 3명도 저절로 정해짐 // Choosing the 9 also decides the 3 who are left out
+ 뽑는 방법과 남기는 방법이 하나씩 짝지어짐 // Each choice of 9 pairs with exactly one choice of 3
+ 그래서 12C9 = 12C3 // So 12C9 = 12C3
+ {12 × 11 × 10|3 × 2 × 1} = 220
= 적어도 한 명 // At least one of each
A 의사 5명과 간호사 7명 중에서 4명의 봉사단을 뽑습니다. 의사와 간호사가 적어도 한 명씩 들어가는 방법의 수를 구하세요. // A team of 4 is chosen from 5 doctors and 7 nurses. How many teams include at least one doctor and at least one nurse?
+ 모든 경우 12C4 = 495 // All teams: 12C4 = 495
+ 의사만 5C4 = 5 // Only doctors: 5C4 = 5
+ 간호사만 7C4 = 35 // Only nurses: 7C4 = 35
+ 495 − 5 − 35 = 455
= 크기순으로 놓은 수 // Numbers with digits in order
T 1부터 9까지의 숫자로 만든 세 자리 수 중 백의 자리 < 십의 자리 < 일의 자리인 수의 개수를 구하세요. 0부터 9까지 써서 백의 자리 > 십의 자리 > 일의 자리인 세 자리 수는 몇 개일까요? 왜 두 답이 다른지 설명하세요. // Using digits 1 to 9, how many three-digit numbers have hundreds < tens < ones? Using digits 0 to 9, how many have hundreds > tens > ones? Explain why the answers differ.
+ 숫자 3개를 고르면 순서는 하나로 정해짐 // Once three digits are chosen, there is only one order
+ 커지는 수 9C3 = 84 // Increasing: 9C3 = 84
+ 작아지는 수 10C3 = 120 // Decreasing: 10C3 = 120
+ 작아지는 경우 0은 일의 자리에만 오므로 써도 되고, 커지는 경우 0은 백의 자리에 와서 쓸 수 없음 // In decreasing numbers 0 can sit in the ones place, but in increasing ones it would have to lead, which is not allowed
= 피자 주문 // Ordering pizza
R 피자 가게에는 빵 3가지, 소스 2가지, 토핑 8가지가 있습니다. 빵과 소스는 하나씩 고르고 토핑은 서로 다른 것으로 고릅니다. // A pizza shop offers 3 crusts, 2 sauces and 8 toppings. You choose one crust, one sauce and different toppings.
?A 토핑을 꼭 3가지 고르는 피자의 종류는 몇 가지일까요? // How many different pizzas have exactly 3 toppings?
+ 빵과 소스 3 × 2 = 6 // Crust and sauce: 3 × 2 = 6
+ 토핑 8C3 = 56 // Toppings: 8C3 = 56
+ 6 × 56 = 336가지 // 6 × 56 = 336 pizzas
?T 가게는 “1000가지가 넘는 피자”라고 광고합니다. 토핑을 0개부터 8개까지 마음대로 고를 수 있을 때 맞는 말인지 확인하세요. // The shop advertises “more than 1000 pizzas”. Is this true if you may choose any number of toppings from 0 to 8?
+ 토핑마다 넣거나 안 넣거나 2가지 // Each topping is either on or off: 2 choices
+ 2^8 = 256
+ 6 × 256 = 1536
+ 1000을 넘으므로 맞는 말 // More than 1000, so the claim is true
?C 토핑을 두 번 넣어도 되게 하면(더블 토핑) 세는 방법이 어떻게 달라지는지 설명하세요. // Explain how the counting changes if any topping may be doubled.
+ 토핑마다 안 넣기, 한 번, 두 번의 3가지 // Each topping now has 3 choices: none, single or double
+ 3^8 = 6561
+ 6 × 6561 = 39366가지로 크게 늘어남 // 6 × 6561 = 39366, a huge increase
= 하키 팀 고르기 // Picking a hockey line-up
R 하키 팀에 공격수 8명, 수비수 5명, 골키퍼 2명이 있습니다. 경기에는 공격수 3명, 수비수 2명, 골키퍼 1명이 나갑니다. // A hockey team has 8 forwards, 5 defenders and 2 goalies. A line-up uses 3 forwards, 2 defenders and 1 goalie.
?A 자리의 구별이 없을 때 출전 선수를 뽑는 방법의 수를 구하세요. // If positions within a group do not matter, how many line-ups are there?
+ 8C3 = 56, 5C2 = 10, 2C1 = 2
+ 이어서 고르므로 곱함 // One choice follows another, so multiply
+ 56 × 10 × 2 = 1120
?T 공격수를 왼쪽, 가운데, 오른쪽으로 구별하고, 주장인 공격수는 꼭 나가야 할 때의 방법의 수를 구하세요. // Now left, centre and right forwards are different, and the captain, a forward, must play. How many line-ups are there?
+ 주장의 자리 3가지 // The captain’s position: 3 ways
+ 남은 두 자리에 7명 중 2명: 7 × 6 = 42 // The other two positions from 7 players: 7 × 6 = 42
+ 공격 3 × 42 = 126 // Forwards: 3 × 42 = 126
+ 126 × 10 × 2 = 2520
?C (a)에서는 조합, (b)의 공격수에서는 순열을 쓴 까닭을 설명하세요. // Explain why (a) uses combinations but the forwards in (b) use permutations.
+ (a)는 누가 나가는지만 중요하고 순서는 상관없음 // In (a) only who plays matters, not the order
+ (b)는 같은 세 사람도 자리가 다르면 다른 경우 // In (b) the same three players in different positions count as different
+ 주장을 먼저 놓으면 “꼭 나간다”는 조건을 쉽게 지킬 수 있음 // Placing the captain first takes care of the condition
@h1u4
= 행렬의 계산 // Matrix arithmetic
A A = ⟦2,−1;3,4⟧, B = ⟦0,5;−2,1⟧일 때 2A − B와 AB를 구하세요. // For A = ⟦2,−1;3,4⟧ and B = ⟦0,5;−2,1⟧, find 2A − B and AB.
+ 2A = ⟦4,−2;6,8⟧
+ 2A − B = ⟦4,−7;8,7⟧
+ AB의 첫 행: 2 × 0 + (−1) × (−2) = 2, 2 × 5 + (−1) × 1 = 9 // First row of AB: 2 × 0 + (−1) × (−2) = 2, 2 × 5 + (−1) × 1 = 9
+ 둘째 행 −8, 19이므로 AB = ⟦2,9;−8,19⟧ // The second row is −8, 19, so AB = ⟦2,9;−8,19⟧
= 같은 행렬 // Equal matrices
A ⟦x + y,3;2,x − y⟧ = ⟦7,3;a − 1,1⟧일 때 x, y, a를 구하세요. // Given ⟦x + y,3;2,x − y⟧ = ⟦7,3;a − 1,1⟧, find x, y and a.
+ 같은 자리의 성분끼리 같음 // Entries in the same position are equal
+ x + y = 7, x − y = 1
+ x = 4, y = 3
+ a − 1 = 2에서 a = 3 // a − 1 = 2 gives a = 3
= 곱할 수 있는 행렬 // When can you multiply?
C 2 × 3 행렬과 3 × 2 행렬은 곱할 수 있지만 2 × 3 행렬끼리는 곱할 수 없는 까닭을 곱셈의 방법으로 설명하고, 앞의 경우 결과의 크기를 말하세요. // Use the way matrices are multiplied to explain why a 2 × 3 matrix can be multiplied by a 3 × 2 matrix but not by another 2 × 3 matrix. Give the size of the first product.
+ 앞 행렬의 행과 뒤 행렬의 열을 하나씩 짝지어 곱하고 더함 // A row of the first is paired entry by entry with a column of the second
+ 앞의 열의 수 3과 뒤의 행의 수 3이 같아야 짝이 맞음 // The 3 columns of the first must match the 3 rows of the second
+ 2 × 3끼리는 3과 2로 짝이 맞지 않음 // For two 2 × 3 matrices, 3 and 2 do not match
+ 결과는 2 × 2 행렬 // The product is 2 × 2
= 매점의 매출 // Canteen sales
A 표는 이틀 동안 판 샌드위치와 주스의 수입니다. 샌드위치는 5달러, 주스는 2달러입니다. 행렬의 곱으로 날마다의 매출을 구하고, 이틀의 합을 구하세요. // The table shows sandwiches and juices sold on two days. A sandwich costs $5 and a juice $2. Use a matrix product to find each day’s sales, then the total.
~ tb; ,빵//sandwich,주스//juice/월//Mon,30,45/화//Tue,24,50
+ ⟦30,45;24,50⟧ × ⟦5;2⟧
+ 월 30 × 5 + 45 × 2 = 240 // Mon: 30 × 5 + 45 × 2 = 240
+ 화 24 × 5 + 50 × 2 = 220 // Tue: 24 × 5 + 50 × 2 = 220
+ 합 240 + 220 = 460달러 // Total: 240 + 220 = 460 dollars
= 곱해서 영행렬 // A product that is zero
T A = ⟦1,2;2,4⟧일 때, AB가 영행렬이 되지만 B는 영행렬이 아닌 B를 하나 찾으세요. 수의 곱셈과 무엇이 다른가요? // For A = ⟦1,2;2,4⟧, find a matrix B that is not the zero matrix but makes AB the zero matrix. How is this different from multiplying numbers?
+ B의 한 열을 (p, q)라 하면 p + 2q = 0이면 됨 // If a column of B is (p, q), we need p + 2q = 0
+ 둘째 행 2p + 4q = 0은 같은 조건 // The second row gives 2p + 4q = 0, the same condition
+ 예: B = ⟦2,−4;−1,2⟧ // For example B = ⟦2,−4;−1,2⟧
+ 수는 곱이 0이면 하나가 0이지만 행렬은 그렇지 않음 // With numbers a zero product needs a zero factor; with matrices it does not
= 순서가 바뀌면 // Order matters
C (A + B)^2 = A^2 + 2AB + B^2이 행렬에서는 늘 맞지는 않는 까닭을 전개하여 설명하고, 언제 맞는지 말하세요. // Expand to explain why (A + B)^2 = A^2 + 2AB + B^2 is not always true for matrices, and say when it is.
+ (A + B)(A + B) = A^2 + AB + BA + B^2
+ 행렬에서는 AB와 BA가 다를 수 있음 // For matrices AB and BA may differ
+ 그래서 AB + BA를 2AB로 쓸 수 없음 // So AB + BA cannot be written as 2AB
+ AB = BA일 때만 맞음. 예: B가 단위행렬 // It holds only when AB = BA, for example when B is the identity
= 거듭제곱의 규칙 // Powers of a matrix
A A = ⟦0,−1;1,0⟧일 때 A^2, A^3, A^4를 구하고 A^50을 구하세요. // For A = ⟦0,−1;1,0⟧, find A^2, A^3, A^4 and then A^50.
+ A^2 = ⟦−1,0;0,−1⟧
+ A^3 = ⟦0,1;−1,0⟧
+ A^4 = ⟦1,0;0,1⟧, 단위행렬 // A^4 = ⟦1,0;0,1⟧, the identity
+ 50 = 4 × 12 + 2이므로 A^50 = A^2 = ⟦−1,0;0,−1⟧ // 50 = 4 × 12 + 2, so A^50 = A^2 = ⟦−1,0;0,−1⟧
= 미지수가 있는 행렬 // A matrix with an unknown
T A = ⟦1,a;0,2⟧와 B = ⟦3,1;0,b⟧가 AB = BA를 만족하는 a, b의 관계식을 구하고, a = 2일 때 b를 구해 두 곱을 확인하세요. // A = ⟦1,a;0,2⟧ and B = ⟦3,1;0,b⟧ satisfy AB = BA. Find the relation between a and b. Then find b when a = 2 and check both products.
+ AB = ⟦3,1 + ab;0,2b⟧
+ BA = ⟦3,3a + 2;0,2b⟧
+ 1 + ab = 3a + 2에서 a(b − 3) = 1 // 1 + ab = 3a + 2 gives a(b − 3) = 1
+ a = 2이면 b = {7|2} // a = 2 gives b = {7|2}
+ 두 곱 모두 ⟦3,8;0,7⟧ // Both products are ⟦3,8;0,7⟧
= 도시 사이의 항공편 // Flights between cities
R 행렬 M의 (i, j) 성분은 도시 i에서 도시 j로 곧장 가는 항공편의 수입니다. 도시는 오타와, 토론토, 핼리팩스 차례입니다. M = ⟦0,3,1;3,0,2;1,2,0⟧ // Entry (i, j) of matrix M is the number of direct flights from city i to city j. The cities, in order, are Ottawa, Toronto and Halifax. M = ⟦0,3,1;3,0,2;1,2,0⟧
?A M^2의 첫 행을 구하세요. // Find the first row of M^2.
+ (1, 1): 0 + 3 × 3 + 1 × 1 = 10
+ (1, 2): 0 + 0 + 1 × 2 = 2
+ (1, 3): 0 + 3 × 2 + 0 = 6
?T M^2의 (1, 3) 성분 6이 무엇을 세는지 알아내고, 오타와에서 핼리팩스까지 비행기를 한 번 또는 두 번 타고 가는 방법의 수를 구하세요. // Work out what the entry 6 in position (1, 3) of M^2 counts. In how many ways can you fly from Ottawa to Halifax with one or two flights?
+ 오타와 → 토론토 3편, 토론토 → 핼리팩스 2편이면 3 × 2 = 6 // Ottawa → Toronto 3 flights, Toronto → Halifax 2 flights: 3 × 2 = 6
+ 곧 한 번 갈아타는 방법의 수 // It counts trips with one stop
+ 곧장 가는 항공편은 1편 // There is 1 direct flight
+ 1 + 6 = 7가지 // 1 + 6 = 7 ways
?C M이 대각선에 대칭인 것과 대각선이 모두 0인 것이 상황에서 무엇을 뜻하는지 설명하세요. // Explain what it means here that M is symmetric and has zeros on its diagonal.
+ 대칭: 가는 편과 오는 편의 수가 같음 // Symmetric: each route has as many flights back as out
+ 대각선 0: 같은 도시로 가는 항공편은 없음 // Zeros on the diagonal: no flight goes from a city to itself
+ 한쪽만 다니는 노선이 있으면 대칭이 깨짐 // A one-way route would break the symmetry
= 사진의 밝기 // Brightness of a picture
R 작은 흑백 사진의 밝기를 행렬 P = ⟦20,60;80,40⟧으로 나타냅니다. 0은 검정, 100은 흰색입니다. // The brightness of a tiny black-and-white picture is P = ⟦20,60;80,40⟧, where 0 is black and 100 is white.
?A 모든 칸을 1.5배 밝게 한 행렬과, 모든 칸에 10을 더한 행렬을 구하세요. // Find the matrix with every entry 1.5 times as bright, and the matrix with 10 added to every entry.
+ 1.5P = ⟦30,90;120,60⟧
+ P + ⟦10,10;10,10⟧ = ⟦30,70;90,50⟧
+ 실수배는 모든 성분에, 덧셈은 같은 자리끼리 // A scalar multiplies every entry; addition matches positions
?T 1.5배 한 사진에서 생기는 문제를 찾고, 흰색을 넘지 않으면서 가장 많이 밝게 하는 배수를 구하세요. 색을 뒤집은 사진(밝기 100 − p)의 행렬도 구하세요. // Find the problem with the 1.5-times picture, and the greatest multiplier that keeps every entry at most 100. Also find the matrix of the negative, where each entry p becomes 100 − p.
+ 120은 100을 넘어 표현할 수 없음 // The entry 120 is over 100 and cannot be shown
+ 가장 큰 성분 80: k × 80 ≤ 100에서 k ≤ 1.25 // The largest entry is 80: k × 80 ≤ 100 gives k ≤ 1.25
+ ⟦100,100;100,100⟧ − P
+ ⟦80,40;20,60⟧
?C 두 사진을 섞은 0.5P + 0.5Q가 왜 두 사진이 겹쳐 보이는 효과를 내는지, 두 계수의 합이 1인 까닭과 함께 설명하세요. // Explain why 0.5P + 0.5Q looks like two pictures blended together, and why the two multipliers add to 1.
+ 같은 자리의 밝기를 평균 냄 // It averages the brightness at each position
+ 두 사진의 무늬가 반씩 남음 // Half of each picture’s pattern remains
+ 합이 1이면 밝기가 0과 100 사이에 머묾 // With multipliers adding to 1, brightness stays between 0 and 100
@h1u5
= 내분점과 직선 // Dividing a segment
A 두 점 A(−2, 1), B(7, 7)을 2 : 1로 내분하는 점 P를 구하고, P를 지나 AB에 수직인 직선의 식을 구하세요. // Find the point P that divides the segment from A(−2, 1) to B(7, 7) in the ratio 2 : 1. Then find the line through P perpendicular to AB.
+ P = ({2 × 7 + 1 × (−2)|3}, {2 × 7 + 1 × 1|3}) = (4, 5)
+ AB의 기울기 {7 − 1|7 − (−2)} = {2|3} // Slope of AB: {7 − 1|7 − (−2)} = {2|3}
+ 수직인 기울기는 −{3|2} // The perpendicular slope is −{3|2}
+ y − 5 = −{3|2}(x − 4), y = −{3|2}x + 11
= 점과 직선 사이의 거리 // Distance from a point to a line
A 점 (3, 5)와 직선 4x − 3y + 8 = 0 사이의 거리를 구하고, 이 직선에 평행하면서 점 (3, 5)에서 거리가 2인 직선을 모두 구하세요. // Find the distance from (3, 5) to the line 4x − 3y + 8 = 0. Then find every line parallel to it whose distance from (3, 5) is 2.
+ {∣12 − 15 + 8∣|√(16 + 9)} = {5|5} = 1
+ 평행한 직선 4x − 3y + k = 0 // Parallel lines: 4x − 3y + k = 0
+ {∣k − 3∣|5} = 2에서 k − 3 = ±10 // {∣k − 3∣|5} = 2 gives k − 3 = ±10
+ 4x − 3y + 13 = 0, 4x − 3y − 7 = 0
= 수직인 직선의 기울기 // Slopes of perpendicular lines
C 수직인 두 직선의 기울기의 곱이 −1인 까닭을, 기울기 {2|3}인 직선을 90° 돌리는 그림으로 설명하세요. 이 규칙을 쓸 수 없는 경우도 말하세요. // Turn a line of slope {2|3} through 90° to explain why slopes of perpendicular lines multiply to −1. When can this rule not be used?
~ gr; -3,4,-1,4; =; G0,0,3,2; G0,0,-2,3; p3,2,(3, 2); p-2,3,(−2, 3)
+ (3, 2)를 90° 돌리면 (−2, 3) // Turning (3, 2) by 90° gives (−2, 3)
+ 가로와 세로가 서로 바뀌고 한쪽의 부호가 바뀜 // The run and rise swap and one sign changes
+ 새 기울기 −{3|2}, 곱은 {2|3} × (−{3|2}) = −1 // The new slope is −{3|2}, and {2|3} × (−{3|2}) = −1
+ 수평선과 수직선은 기울기가 0이거나 없어 쓸 수 없음 // It fails for horizontal and vertical lines, where a slope is 0 or undefined
= 세 점을 지나는 원 // A circle through three points
A 세 점 O(0, 0), A(6, 0), B(0, 8)을 지나는 원의 중심과 반지름, 식을 구하세요. // Find the centre, radius and equation of the circle through O(0, 0), A(6, 0) and B(0, 8).
~ gr; -3,10,-2,10; O3,4,5,5; p0,0; p6,0,A; p0,8,B; p3,4
+ ∠AOB = 90°이므로 AB가 지름 // ∠AOB = 90°, so AB is a diameter
+ 중심은 AB의 중점 (3, 4) // The centre is the midpoint of AB: (3, 4)
+ 반지름 √(6^2 + 8^2) ÷ 2 = 5 // Radius: √(6^2 + 8^2) ÷ 2 = 5
+ (x − 3)^2 + (y − 4)^2 = 25
= 가장 짧은 길 // The shortest path
T 점 A(1, 4)에서 x축 위의 점 P를 거쳐 점 B(7, 2)로 갑니다. AP + PB가 가장 짧을 때의 거리와 P의 좌표를 구하세요. // You go from A(1, 4) to a point P on the x-axis and then to B(7, 2). Find the least value of AP + PB and the coordinates of P.
~ gr; -1,8,-3,5; G1,4,5,0; G5,0,7,2; G5,0,7,-2; p1,4,A; p7,2,B; p7,-2; p5,0,P
+ B를 x축에 대칭이동하면 B′(7, −2), PB = PB′ // Reflect B in the x-axis: B′(7, −2), and PB = PB′
+ AP + PB′은 A, P, B′이 한 직선 위에 있을 때 가장 짧음 // AP + PB′ is least when A, P and B′ are on one line
+ √(6^2 + 6^2) = 6√(2)
+ 직선 AB′의 기울기 −1: y = −x + 5 // Line AB′ has slope −1: y = −x + 5
+ y = 0에서 P(5, 0) // y = 0 gives P(5, 0)
= 원과 직선의 위치 관계 // Circle and line
C 원과 직선이 두 점에서 만나는지, 접하는지, 만나지 않는지 판단하는 두 가지 방법을 설명하고, x^2 + y^2 = 5와 y = 2x + 5에 써 보세요. // Describe two ways to tell whether a line cuts, touches or misses a circle. Test them on x^2 + y^2 = 5 and y = 2x + 5.
+ 방법 1: 중심에서 직선까지의 거리 d와 반지름 r을 비교 // Method 1: compare the distance d from the centre with the radius r
+ 2x − y + 5 = 0에서 d = {5|√(5)} = √(5) = r, 접함 // For 2x − y + 5 = 0, d = {5|√(5)} = √(5) = r, so it is tangent
+ 방법 2: 대입한 이차방정식의 b^2 − 4ac의 부호 // Method 2: substitute and look at the sign of b^2 − 4ac
+ 5x^2 + 20x + 20 = 0, 400 − 400 = 0이므로 접함 // 5x^2 + 20x + 20 = 0 has 400 − 400 = 0, so it is tangent
= 도형의 평행이동 // Translating a circle
A 원 x^2 + y^2 + 2x − 6y + 1 = 0을 x축의 방향으로 4만큼, y축의 방향으로 −2만큼 옮긴 원의 식을 구하고, 이 원을 직선 y = x에 대칭이동한 원의 중심을 쓰세요. // Move the circle x^2 + y^2 + 2x − 6y + 1 = 0 right 4 and down 2 and give its equation. Then state the centre after reflecting it in the line y = x.
+ (x + 1)^2 + (y − 3)^2 = 9
+ 중심 (−1, 3)이 (3, 1)로 // The centre (−1, 3) moves to (3, 1)
+ (x − 3)^2 + (y − 1)^2 = 9
+ y = x에 대칭이면 좌표가 바뀌어 (1, 3) // Reflecting in y = x swaps the coordinates: (1, 3)
= 삼각형의 넓이와 무게중심 // Area and centroid
T 꼭짓점이 A(1, 6), B(−3, −2), C(8, 2)인 삼각형의 무게중심 G와 넓이를 구하고, △GBC의 넓이를 구하세요. // A triangle has vertices A(1, 6), B(−3, −2) and C(8, 2). Find its centroid G and its area, then the area of △GBC.
+ G = ({1 − 3 + 8|3}, {6 − 2 + 2|3}) = (2, 2)
+ 직선 BC: 4x − 11y − 10 = 0, BC = √(11^2 + 4^2) = √(137) // Line BC: 4x − 11y − 10 = 0, and BC = √(11^2 + 4^2) = √(137)
+ A에서 BC까지의 거리 {∣4 − 66 − 10∣|√(137)} = {72|√(137)} // Distance from A: {∣4 − 66 − 10∣|√(137)} = {72|√(137)}
+ 넓이 {1|2} × 72 = 36 // Area: {1|2} × 72 = 36
+ △GBC는 {1|3}이므로 12 // △GBC is {1|3} of it: 12
= 방송국의 전파 // Radio coverage
R 라디오 방송국이 (4, 3)에 있고 전파는 반지름 5 km까지 닿습니다. 1칸은 1 km입니다. 고속도로는 직선 y = −{3|4}x + 11을 따라 놓여 있습니다. // A radio station at (4, 3) reaches 5 km in every direction. One unit is 1 km. A highway follows the line y = −{3|4}x + 11.
~ gr; -3,14,-3,12; O4,3,5,5; P-0.75,11; p4,3
?A 방송이 닿는 곳의 경계의 식을 쓰고, 원점에 있는 마을에 방송이 닿는지 확인하세요. // Write the equation of the boundary of the coverage, and check whether a village at the origin is reached.
+ (x − 4)^2 + (y − 3)^2 = 25
+ 원점: 16 + 9 = 25 // At the origin: 16 + 9 = 25
+ 꼭 경계 위에 있음 // The village is exactly on the boundary
?T 고속도로에서 방송을 들을 수 있는 구간의 길이를 구하세요. // Find the length of highway along which the station can be heard.
+ 직선 3x + 4y − 44 = 0 // The line is 3x + 4y − 44 = 0
+ 중심에서의 거리 {∣12 + 12 − 44∣|5} = 4 // Distance from the centre: {∣12 + 12 − 44∣|5} = 4
+ 현의 반 √(5^2 − 4^2) = 3 // Half the chord: √(5^2 − 4^2) = 3
+ 구간의 길이 6 km // The stretch is 6 km long
?C 시속 90 km로 달리면 방송을 몇 분 들을 수 있는지 구하고, 방송국이 고속도로 쪽으로 다가가면 이 시간이 어떻게 달라지는지 설명하세요. // At 90 km/h, for how many minutes can a driver listen? Explain how this changes if the station moves closer to the highway.
+ 6 ÷ 90 × 60 = 4분 // 6 ÷ 90 × 60 = 4 minutes
+ 거리 d가 줄면 현의 길이 2√(25 − d^2)이 길어짐 // A smaller distance d makes the chord 2√(25 − d^2) longer
+ 고속도로 위에 있으면 가장 긴 10 km // On the highway itself it would be the longest, 10 km
= 호수의 산책로 // A path around a lake
R 공원 지도에 세 곳 P(0, 0), Q(10, 0), R(4, 8)이 있습니다. 1칸은 100 m입니다. // A park map shows P(0, 0), Q(10, 0) and R(4, 8). One unit is 100 m.
~ gr; -1,11,-1,9; =; G0,0,10,0; G10,0,4,8; G4,8,0,0; p0,0,P; p10,0,Q; p4,8,R
?A QR의 길이와 직선 QR의 식을 구하세요. // Find the length QR and the equation of line QR.
+ √(6^2 + 8^2) = 10, 실제로 1000 m // √(6^2 + 8^2) = 10, which is 1000 m
+ 기울기 {8|−6} = −{4|3} // Slope {8|−6} = −{4|3}
+ 4x + 3y − 40 = 0
?T P에서 QR까지 가장 짧은 길을 냅니다. 길이와 QR과 만나는 점을 구하고, 그 점이 QR의 어디인지 말하세요. // The shortest path from P to QR is built. Find its length, the point where it meets QR, and describe where on QR that point is.
+ {40|5} = 8, 실제로 800 m // {40|5} = 8, which is 800 m
+ 수직인 직선 y = {3|4}x // The perpendicular is y = {3|4}x
+ 4x + {9|4}x = 40에서 x = 6.4, y = 4.8 // 4x + {9|4}x = 40 gives x = 6.4 and y = 4.8
+ Q에서 √(3.6^2 + 4.8^2) = 6, QR을 6 : 4로 나누는 점 // It is √(3.6^2 + 4.8^2) = 6 from Q, dividing QR in the ratio 6 : 4
?C 점에서 직선까지 가장 짧은 길이 수직인 까닭을 피타고라스 정리로 설명하세요. // Use the Pythagorean theorem to explain why the shortest path to a line is perpendicular.
+ 수직인 길의 끝점을 H, 직선 위의 다른 점을 K라 함 // Let H be the foot of the perpendicular and K any other point on the line
+ 직각삼각형 PHK에서 PK^2 = PH^2 + HK^2 // In right triangle PHK, PK^2 = PH^2 + HK^2
+ HK^2 > 0이므로 PK는 늘 PH보다 긺 // HK^2 > 0, so PK is always longer than PH
@h1u6
= 부분집합의 개수 // Counting subsets
A 1부터 6까지의 자연수의 집합 A의 부분집합 중 1과 2를 반드시 원소로 갖는 것의 개수와, 짝수를 적어도 하나 갖는 것의 개수를 구하세요. // For the set A of whole numbers from 1 to 6, how many subsets contain both 1 and 2? How many contain at least one even number?
+ 1과 2는 정해졌으므로 나머지 4개만 고름: 2^4 = 16 // 1 and 2 are fixed, so choose from the other 4: 2^4 = 16
+ 모든 부분집합 2^6 = 64 // All subsets: 2^6 = 64
+ 짝수가 없는 것은 홀수 3개의 부분집합 2^3 = 8 // Subsets with no even number: 2^3 = 8
+ 64 − 8 = 56
= 세 동아리 // Three clubs
A 학생 50명 중 수학 동아리 20명, 과학 동아리 18명, 음악 동아리 15명입니다. 수학과 과학 7명, 과학과 음악 5명, 수학과 음악 6명, 셋 다 3명입니다. 아무 데도 들지 않은 학생과 수학만 하는 학생의 수를 구하세요. // Of 50 students, 20 are in the math club, 18 in science and 15 in music. 7 are in math and science, 5 in science and music, 6 in math and music, and 3 in all three. How many are in no club, and how many only in math?
+ 20 + 18 + 15 − 7 − 5 − 6 + 3 = 38
+ 아무 데도 50 − 38 = 12명 // In no club: 50 − 38 = 12
+ 수학만 20 − 7 − 6 + 3 // Only math: 20 − 7 − 6 + 3
+ 10명 // 10 students
= 대우를 쓰는 까닭 // Why the contrapositive helps
C “n^2이 홀수이면 n은 홀수이다.”를 대우를 써서 증명하고, 대우를 증명해도 되는 까닭을 진리집합으로 설명하세요. // Prove “if n^2 is odd, then n is odd” using the contrapositive, and use truth sets to explain why proving the contrapositive is enough.
~ gr; 0,12,0,6.4; !; O6,3.2,5,2.9; O5,3,2.2,1.6; t4.5,3,P; t8.6,3.2,Q
+ 대우: n이 짝수이면 n^2이 짝수 // Contrapositive: if n is even, then n^2 is even
+ n = 2k이면 n^2 = 4k^2 = 2 × 2k^2, 짝수 // If n = 2k then n^2 = 4k^2 = 2 × 2k^2, which is even
+ p → q가 참이면 P가 Q 안에 들어 있음 // p → q is true when P lies inside Q
+ 그러면 Q의 바깥은 P의 바깥 안에 있으므로 두 명제의 참과 거짓이 같음 // Then everything outside Q is outside P, so both statements are true or false together
= 필요조건과 충분조건 // Necessary and sufficient
A 다음에서 p는 q이기 위한 어떤 조건인지 말하고 까닭을 쓰세요.  ① p: x = 3, q: x^2 = 9  ② p: x^2 > 0, q: x > 0  ③ p: x^2 + y^2 = 0, q: x = y = 0 (실수) // In each case say whether p is necessary, sufficient or both for q, with a reason.  ① p: x = 3, q: x^2 = 9  ② p: x^2 > 0, q: x > 0  ③ p: x^2 + y^2 = 0, q: x = y = 0 (real numbers)
+ ① 충분조건: 역은 x = −3 때문에 거짓 // ① Sufficient: the converse fails for x = −3
+ ② 필요조건: x = −1이면 p는 참, q는 거짓 // ② Necessary: x = −1 makes p true but q false
+ ③ 필요충분조건: 실수의 제곱은 0 이상이라 둘 다 0이어야 함 // ③ Both: squares of real numbers are at least 0, so each must be 0
= 최솟값과 등호 // A minimum and its equality
T x > 1일 때 x + {4|x − 1}의 최솟값을 구하고, 그때의 x를 구하세요. 한 학생이 산술평균과 기하평균을 x와 {4|x − 1}에 바로 써서 막혔습니다. 무엇이 문제였나요? // For x > 1, find the least value of x + {4|x − 1} and where it occurs. A student applied the AM–GM inequality directly to x and {4|x − 1} and got stuck. What went wrong?
+ x와 {4|x − 1}의 곱은 상수가 아니라 쓸 수 없음 // The product of x and {4|x − 1} is not constant
+ x + {4|x − 1} = (x − 1) + {4|x − 1} + 1
+ 2√(4) + 1 = 5 이상 // It is at least 2√(4) + 1 = 5
+ x − 1 = {4|x − 1}에서 x = 3 // Equality when x − 1 = {4|x − 1}, so x = 3
= 거짓임을 보이는 법 // How to disprove a statement
C “소수는 모두 홀수이다.”와 “어떤 자연수 n에 대해 n^2 + n + 11은 소수가 아니다.”가 참인지 거짓인지 판단하세요. ‘모든’과 ‘어떤’이 붙은 문장을 확인하는 방법이 어떻게 다른지 설명하세요. // Decide whether “all primes are odd” and “for some natural number n, n^2 + n + 11 is not prime” are true. Explain how checking an “all” statement differs from checking a “some” statement.
+ ‘모든’은 반례 하나로 거짓: 2는 짝수인 소수 // One counterexample disproves “all”: 2 is an even prime
+ ‘어떤’은 예 하나로 참 // One example proves “some”
+ n = 10이면 100 + 10 + 11 = 121 = 11^2이므로 참 // n = 10 gives 100 + 10 + 11 = 121 = 11^2, so it is true
+ ‘모든’이 참임을 보이려면 예를 늘어놓는 것으로는 모자람 // Listing examples is never enough to prove “all”
= 조건과 범위 // Conditions on an interval
A 두 조건 p: ∣x − 2∣ ≤ 3, q: x ≤ a에 대해 p가 q이기 위한 충분조건이 되는 a의 최솟값을 구하고, q의 부정이 p이기 위한 충분조건이 될 수 있는지 알아보세요. // Given p: ∣x − 2∣ ≤ 3 and q: x ≤ a, find the least a for which p is sufficient for q. Can “not q” ever be sufficient for p?
~ nl; -3; 7; 1; c2
+ p: −1 ≤ x ≤ 5
+ p의 범위가 x ≤ a 안에 들어야 하므로 a ≥ 5 // The interval must lie inside x ≤ a, so a ≥ 5
+ 최솟값 5 // The least value is 5
+ q의 부정은 x > a로 끝없이 커지므로 p 안에 들 수 없음 // “Not q” is x > a, which has no upper end, so it cannot lie inside p
= 비둘기집 원리 // The pigeonhole principle
T 서로 다른 자연수 5개를 어떻게 골라도 그중 두 수의 차가 4의 배수가 됨을 증명하고, 4개만 고르면 그렇지 않을 수 있음을 예로 보이세요. // Prove that among any 5 different natural numbers, some two differ by a multiple of 4. Then give 4 numbers for which this fails.
+ 4로 나눈 나머지는 0, 1, 2, 3의 네 가지 // Dividing by 4 leaves one of four remainders: 0, 1, 2, 3
+ 수가 5개이므로 나머지가 같은 두 수가 있음 // With 5 numbers, two share a remainder
+ 두 수는 4a + r, 4b + r이고 차는 4(a − b) // They are 4a + r and 4b + r, with difference 4(a − b)
+ 1, 2, 3, 4는 나머지가 모두 달라 차가 4의 배수인 쌍이 없음 // 1, 2, 3, 4 have different remainders, so no pair works
= 온라인 광고의 진실 // Reading an advertisement
R 광고에 “우리 약을 먹으면 감기가 사흘 안에 낫는다.”라고 쓰여 있습니다. // An advertisement says, “If you take our medicine, your cold will be gone within three days.”
?A 이 문장의 역과 대우를 쓰세요. // Write the converse and the contrapositive of this statement.
+ 역: 감기가 사흘 안에 나았으면 우리 약을 먹은 것이다 // Converse: if your cold was gone within three days, then you took our medicine
+ 대우: 감기가 사흘 안에 낫지 않았으면 우리 약을 먹지 않은 것이다 // Contrapositive: if your cold was not gone within three days, then you did not take our medicine
+ 원래 문장과 참, 거짓이 같은 것은 대우 // Only the contrapositive always agrees with the original
?T 네 사람이 있습니다. ① 약을 먹음 ② 약을 안 먹음 ③ 사흘 안에 나음 ④ 일주일 뒤에 나음. 나머지 정보를 모를 때, 광고가 거짓인지 확인하려면 누구에게 더 물어보아야 할까요? // You know one fact about each of four people: ① took the medicine ② did not take it ③ was well within three days ④ was well after a week. Whom must you ask more to test whether the claim is false?
+ 거짓이 되는 것은 약을 먹고도 사흘 안에 낫지 않은 경우뿐 // The claim fails only if someone took it and was not well in three days
+ ①에게 언제 나았는지 물음 // Ask ① when they got well
+ ④에게 약을 먹었는지 물음 // Ask ④ whether they took it
+ ②와 ③은 어떤 대답을 해도 광고를 거짓으로 만들지 못함 // No answer from ② or ③ can make the claim false
?C 광고의 문장이 참이어도 약의 효과를 증명하지 못하는 까닭을 설명하세요. // Explain why the medicine might not work even if the statement is true.
+ 약을 먹지 않아도 사흘 안에 나을 수 있음 // People may get well in three days without it
+ 문장은 약을 먹지 않은 사람에 대해 아무 말도 하지 않음 // The statement says nothing about people who did not take it
+ 먹은 사람과 먹지 않은 사람을 비교해야 함 // You need to compare those who took it with those who did not
= 울타리와 부등식 // Fencing and an inequality
R 넓이가 72 m²인 직사각형 텃밭의 한 변은 벽이고 나머지 세 변에 울타리를 칩니다. 벽에 수직인 변을 x m라 합니다. // A rectangular garden of area 72 m² uses a wall as one side, and the other three sides are fenced. The sides perpendicular to the wall are x m.
?A 울타리의 길이를 x의 식으로 나타내고 x = 4, 6, 9일 때 구하세요. // Write the length of fence in terms of x, and find it for x = 4, 6 and 9.
+ 벽과 나란한 변은 {72|x} // The side parallel to the wall is {72|x}
+ 길이 2x + {72|x} // Fence: 2x + {72|x}
+ x = 4: 26 m, x = 6: 24 m, x = 9: 26 m
?T 산술평균과 기하평균의 관계로 울타리의 최솟값을 구하고, 그때의 밭의 모양을 말하세요. // Use the AM–GM inequality to find the least length of fence, and describe the garden then.
+ 2x > 0, {72|x} > 0이고 곱은 144로 일정 // 2x > 0 and {72|x} > 0, with constant product 144
+ 2x + {72|x} ≥ 2√(144) = 24
+ 2x = {72|x}에서 x = 6 // Equality when 2x = {72|x}, so x = 6
+ 6 m, 12 m로 벽과 나란한 변이 두 배 // 6 m by 12 m: the side along the wall is twice as long
?C (a)의 세 값만 보고 “6일 때 가장 짧다”고 결론 내리는 것과 (b)의 방법은 무엇이 다른지 설명하세요. // Explain the difference between concluding “x = 6 is best” from the three values in (a) and using the method in (b).
+ (a)는 세 값만 확인했고 5.9나 6.1은 알 수 없음 // (a) tests only three values and says nothing about 5.9 or 6.1
+ (b)는 모든 양수 x에서 24 이상임을 보임 // (b) shows the length is at least 24 for every positive x
+ 등호가 되는 x까지 알려 주므로 확실한 증명 // It also shows when 24 is reached, so it is a proof
@h1u7
= 합성함수와 역함수 // Composition and inverse
A f(x) = 3x − 5, g(x) = {x + 1|2}일 때 (f∘g)(x)와 (g∘f)(x)를 구해 비교하고, (f∘g)의 역함수를 구하세요. // For f(x) = 3x − 5 and g(x) = {x + 1|2}, find and compare (f∘g)(x) and (g∘f)(x). Then find the inverse of f∘g.
+ (f∘g)(x) = {3(x + 1)|2} − 5 = {3x − 7|2}
+ (g∘f)(x) = {3x − 4|2}
+ 서로 다름, 순서가 중요함 // They are different, so order matters
+ y = {3x − 7|2}에서 x = {2y + 7|3}, 역함수는 y = {2x + 7|3} // y = {3x − 7|2} gives x = {2y + 7|3}, so the inverse is y = {2x + 7|3}
= 유리함수의 그래프 // Graphing a rational function
A y = {3x − 2|x − 2}를 y = {k|x − p} + q 꼴로 바꾸고 점근선과 두 축과 만나는 점을 구하세요. // Write y = {3x − 2|x − 2} in the form y = {k|x − p} + q. Give its asymptotes and intercepts.
~ gr; -5,9,-4,10; H4,2,3
+ 3x − 2 = 3(x − 2) + 4이므로 y = {4|x − 2} + 3 // 3x − 2 = 3(x − 2) + 4, so y = {4|x − 2} + 3
+ 점근선 x = 2, y = 3 // Asymptotes x = 2 and y = 3
+ y = 0에서 x = {2|3} // y = 0 gives x = {2|3}
+ x = 0에서 y = 1 // x = 0 gives y = 1
= 함수일까 아닐까 // Is it a function?
C “학생 → 생일의 달”과 “생일의 달 → 학생” 가운데 어느 것이 함수인지 판단하고, 함수의 조건과 역함수가 있을 조건을 이 예로 설명하세요. // Decide which is a function: “student → birth month” or “birth month → student”. Use this example to explain what makes a function and what makes it have an inverse.
+ 학생마다 태어난 달이 꼭 하나이므로 앞의 것은 함수 // Each student has exactly one birth month, so the first is a function
+ 한 달에 태어난 학생이 여럿이거나 없을 수 있어 뒤의 것은 함수가 아님 // A month may match several students or none, so the second is not
+ 함수는 모든 원소에 하나씩만 대응함 // A function gives every input exactly one output
+ 역함수가 있으려면 서로 다른 입력이 서로 다른 값으로 가고 빠지는 값이 없어야 함 // An inverse needs different inputs to give different outputs, with none left over
= 무리함수의 범위 // A square-root function
A y = √(2x + 6) − 1의 정의역과 치역을 구하고, y = 3이 되는 x와 역함수를 구하세요. // Find the domain and range of y = √(2x + 6) − 1. Then find x when y = 3, and the inverse function.
+ 2x + 6 ≥ 0에서 x ≥ −3, 치역은 y ≥ −1 // 2x + 6 ≥ 0 gives x ≥ −3; the range is y ≥ −1
+ √(2x + 6) = 4에서 x = 5 // √(2x + 6) = 4 gives x = 5
+ (y + 1)^2 = 2x + 6
+ 역함수 y = {(x + 1)^2 − 6|2} (x ≥ −1) // Inverse: y = {(x + 1)^2 − 6|2} for x ≥ −1
= 자기 자신이 역함수 // Its own inverse
T f(x) = {ax + 1|x − 2}의 역함수가 자기 자신이 되는 a를 구하고, 이때 f(f(5))를 직접 계산해 확인하세요. 그래프가 갖는 대칭도 말하세요. // Find a so that f(x) = {ax + 1|x − 2} is its own inverse. Check by calculating f(f(5)), and describe the symmetry of the graph.
+ y(x − 2) = ax + 1에서 x = {2y + 1|y − a} // y(x − 2) = ax + 1 gives x = {2y + 1|y − a}
+ 역함수 {2x + 1|x − a}가 f와 같으려면 a = 2 // The inverse {2x + 1|x − a} equals f when a = 2
+ f(5) = {11|3}
+ f({11|3}) = {25|3} ÷ {5|3} = 5
+ 직선 y = x에 대칭 // The graph is symmetric about y = x
= 근호를 제곱할 때 // Squaring both sides
C √(2x + 3) = x를 풀 때 x = −1이 답이 아닌 까닭을 그래프와 식으로 설명하세요. // Explain with a graph and with algebra why x = −1 is not a solution of √(2x + 3) = x.
~ gr; -3,5,-2,5; R1.4142,-1.5; P1,0; p3,3
+ 제곱하면 x^2 − 2x − 3 = 0, x = 3 또는 −1 // Squaring gives x^2 − 2x − 3 = 0, so x = 3 or −1
+ x = −1이면 왼쪽은 1, 오른쪽은 −1 // At x = −1 the left side is 1 but the right side is −1
+ 제곱하면 부호가 다른 두 수도 같아져 가짜 답이 생김 // Squaring makes numbers with opposite signs equal, creating a false solution
+ 그래프에서는 (3, 3)에서만 만남 // The graphs meet only at (3, 3)
= 두 단계 할인 // Two discounts in a row
A 가게에서 10달러 할인권과 20% 할인권을 함께 쓸 수 있습니다. f(x) = x − 10, g(x) = 0.8x라 할 때 두 순서의 값을 식으로 비교하고, 60달러짜리 물건으로 확인하세요. // A store lets you use a $10-off coupon and a 20%-off coupon together. With f(x) = x − 10 and g(x) = 0.8x, compare the two orders and check with a $60 item.
+ 10달러 먼저: g(f(x)) = 0.8x − 8 // $10 off first: g(f(x)) = 0.8x − 8
+ 20% 먼저: f(g(x)) = 0.8x − 10 // 20% off first: f(g(x)) = 0.8x − 10
+ 60달러: 40달러와 38달러 // For $60: $40 and $38
+ 20% 할인을 먼저 하면 늘 2달러 더 쌈 // Taking 20% off first is always $2 cheaper
= 직선과 곡선이 만날 때 // Lines meeting a curve
T y = √(x − 1)과 y = x + k가 서로 다른 두 점에서 만나는 k의 범위를 구하세요. // Find the values of k for which y = √(x − 1) and y = x + k meet at two different points.
~ gr; -1,5,-1.5,3; R1,1; P1,-1; P1,-0.75; p1,0; p2,1; p1.25,0.5
+ (1, 0)을 지날 때 k = −1, 이때 두 점에서 만남 // Through (1, 0), k = −1, and there are two meeting points
+ 접할 때: x − 1 = (x + k)^2에서 x^2 + (2k − 1)x + k^2 + 1 = 0 // Tangent: x − 1 = (x + k)^2 gives x^2 + (2k − 1)x + k^2 + 1 = 0
+ (2k − 1)^2 − 4(k^2 + 1) = −4k − 3 = 0, k = −{3|4}
+ −1 ≤ k < −{3|4}
= 약의 농도 // Medicine in the blood
R 약을 먹고 t시간 뒤 혈액 속 농도는 C(t) = {12t|t + 2} (mg/L)입니다. (0 ≤ t ≤ 10) // The concentration of a medicine t hours after a dose is C(t) = {12t|t + 2} (mg/L) for 0 ≤ t ≤ 10.
~ gr; -0.5,11,-1,13; J0,10|H-24,-2,12
?A C(1), C(4), C(10)을 구하고 식을 {k|t + 2} + q 꼴로 바꾸세요. // Find C(1), C(4) and C(10), and write the formula as {k|t + 2} + q.
+ C(1) = 4, C(4) = 8, C(10) = 10
+ 12t = 12(t + 2) − 24
+ C(t) = −{24|t + 2} + 12
?T 농도가 9 mg/L 이상이면 효과가 있습니다. 효과가 나타나는 때를 구하고, 농도로 시간을 구하는 역함수를 찾으세요. // The medicine works from 9 mg/L. Find when it starts to work, and find the inverse function that gives time from concentration.
+ {12t|t + 2} = 9에서 12t = 9t + 18 // {12t|t + 2} = 9 gives 12t = 9t + 18
+ t = 6, 6시간 뒤 // t = 6, after 6 hours
+ C(t + 2) = 12t에서 t(12 − C) = 2C // C(t + 2) = 12t gives t(12 − C) = 2C
+ t = {2C|12 − C}
?C 식대로라면 농도가 12를 넘지 못하는 까닭과, 이 모형을 여러 날에 쓰면 안 되는 까닭을 설명하세요. // Explain why the formula never reaches 12, and why this model should not be used for several days.
+ {24|t + 2}은 늘 양수이므로 C는 12보다 작음 // {24|t + 2} is always positive, so C stays below 12
+ 점근선이 y = 12 // The line y = 12 is an asymptote
+ 실제로는 약이 몸에서 빠져나가 농도가 다시 줄어듦 // In reality the body removes the medicine and the concentration falls again
= 가족 여행 비용 // Cost of a group trip
R 버스를 빌리는 값 600달러를 여럿이 나누어 내고, 한 사람마다 입장료 15달러를 냅니다. // A group shares the $600 cost of renting a bus, and each person also pays a $15 entry fee.
?A x명이 갈 때 한 사람이 내는 돈 y를 식으로 쓰고, 20명과 40명일 때를 구하세요. // Write the cost per person y for x people, and find it for 20 and 40 people.
+ y = {600|x} + 15
+ x = 20: 30 + 15 = 45달러 // x = 20: 30 + 15 = 45 dollars
+ x = 40: 15 + 15 = 30달러 // x = 40: 15 + 15 = 30 dollars
?T 한 사람이 25달러보다 적게 내려면 몇 명보다 많아야 할까요? 버스에 48명만 탈 수 있다면 가능할까요? // How many people are needed for each to pay less than $25? Is this possible if the bus holds 48?
+ {600|x} + 15 < 25
+ {600|x} < 10에서 x > 60 // {600|x} < 10 gives x > 60
+ 48명이 한도이므로 불가능 // Not possible, since the bus holds only 48
+ 48명일 때 가장 싸게 27.50달러 // With 48 people the least cost is $27.50
?C 그래프의 두 점근선 x = 0과 y = 15가 상황에서 무엇을 뜻하는지 설명하세요. // Explain what the asymptotes x = 0 and y = 15 mean here.
+ y = 15: 사람이 아무리 많아도 입장료 15달러는 내야 함 // y = 15: however many people come, each still pays the $15 fee
+ 사람이 늘수록 버스값의 몫이 0에 가까워짐 // The share of the bus gets closer and closer to 0
+ x = 0: 사람이 아주 적으면 한 사람의 몫이 매우 커지고, 0명은 생각할 수 없음 // x = 0: with very few people the share is huge, and 0 people makes no sense
`);
