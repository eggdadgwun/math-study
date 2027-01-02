/* 시험 전용 문제 (고2, 고3 단원). 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT || []).concat(`
@h2u1
A 방정식 4^x − 6 × 2^x + 8 = 0 을 푸세요. // Solve 4^x − 6 × 2^x + 8 = 0.
+ 2^x = t 로 놓으면 t^2 − 6t + 8 = 0 // Let 2^x = t: t^2 − 6t + 8 = 0
+ (t − 2)(t − 4) = 0, t = 2 또는 4 // (t − 2)(t − 4) = 0, so t = 2 or 4
+ 2^x = 2, 2^x = 4 에서 x = 1 또는 2 // 2^x = 2 or 2^x = 4, so x = 1 or 2
A 세균 500마리가 3시간마다 두 배로 늘어납니다. 8000마리가 되는 데 걸리는 시간을 구하세요. // A culture of 500 bacteria doubles every 3 hours. How long until there are 8000?
+ 두 배가 되는 횟수를 n이라 하면 500 × 2^n = 8000 // Let n be the number of doublings: 500 × 2^n = 8000
+ 2^n = 16, n = 4
+ 4 × 3 = 12 (시간) // 4 × 3 = 12 (hours)
T 방정식 log_2 (x − 1) + log_2 (x + 1) = 3 을 풀고, 버려야 하는 값이 있으면 까닭을 쓰세요. // Solve log_2 (x − 1) + log_2 (x + 1) = 3. If you reject a value, explain why.
+ 진수는 양수여야 하므로 x > 1 // Logarithms need positive inputs, so x > 1
+ (x − 1)(x + 1) = 2^3 = 8
+ x^2 = 9, x = ±3
+ x = −3 은 x > 1 에 맞지 않으므로 x = 3 // x = −3 does not satisfy x > 1, so x = 3
@h2u2
A △ABC에서 b = 5, c = 8, A = 60°입니다. a와 넓이를 구하세요. // In △ABC, b = 5, c = 8 and A = 60°. Find a and the area.
~ tri; 60°; ; ; a; 5; 8
+ a^2 = 5^2 + 8^2 − 2 × 5 × 8 × cos 60°
+ a^2 = 89 − 40 = 49, a = 7
+ 넓이 = {1|2} × 5 × 8 × sin 60° = 10√(3) // Area = {1|2} × 5 × 8 × sin 60° = 10√(3)
A 어느 항구의 물 깊이는 t시간 뒤 d = 3 cos({π|6}t) + 5 (m) 입니다. 주기, 가장 깊을 때와 얕을 때의 깊이, t = 4 일 때의 깊이를 구하세요. // The depth of water in a harbour after t hours is d = 3 cos({π|6}t) + 5 metres. Find the period, the greatest and least depths, and the depth at t = 4.
+ 주기 = 2π ÷ {π|6} = 12 (시간) // Period = 2π ÷ {π|6} = 12 (hours)
+ 최대 3 + 5 = 8 (m), 최소 −3 + 5 = 2 (m) // Greatest 3 + 5 = 8 (m), least −3 + 5 = 2 (m)
+ cos {2π|3} = −{1|2} 이므로 d = 3.5 (m) // cos {2π|3} = −{1|2}, so d = 3.5 (m)
T 0 ≤ x < 2π 일 때 방정식 2 sin^2 x + cos x − 1 = 0 을 푸세요. // Solve 2 sin^2 x + cos x − 1 = 0 for 0 ≤ x < 2π.
+ sin^2 x = 1 − cos^2 x 를 넣는다 // Substitute sin^2 x = 1 − cos^2 x
+ 2 cos^2 x − cos x − 1 = 0
+ (2 cos x + 1)(cos x − 1) = 0
+ cos x = 1 에서 x = 0 // cos x = 1 gives x = 0
+ cos x = −{1|2} 에서 x = {2π|3}, {4π|3} // cos x = −{1|2} gives x = {2π|3}, {4π|3}
@h2u3
A 등차수열의 제3항은 11, 제7항은 27입니다. 첫째항과 공차, 첫째항부터 제20항까지의 합을 구하세요. // In an arithmetic sequence, the 3rd term is 11 and the 7th is 27. Find the first term, the common difference and the sum of the first 20 terms.
+ 4d = 27 − 11 = 16, d = 4
+ a = 11 − 2 × 4 = 3
+ 제20항 = 3 + 19 × 4 = 79 // 20th term = 3 + 19 × 4 = 79
+ 합 = {20 × (3 + 79)|2} = 820 // Sum = {20 × (3 + 79)|2} = 820
A 첫째항이 3이고 공비가 2인 등비수열이 있습니다. 첫째항부터 제n항까지의 합이 처음으로 3000보다 커지는 n을 구하세요. // A geometric sequence has first term 3 and ratio 2. Find the least n for which the sum of the first n terms is more than 3000.
+ 합 = {3(2^n − 1)|2 − 1} = 3(2^n − 1) // Sum = {3(2^n − 1)|2 − 1} = 3(2^n − 1)
+ 3(2^n − 1) > 3000 에서 2^n > 1001 // 3(2^n − 1) > 3000 gives 2^n > 1001
+ 2^9 = 512, 2^10 = 1024 이므로 n = 10 // 2^9 = 512 and 2^10 = 1024, so n = 10
T 수열의 첫째항부터 제n항까지의 합이 Sₙ = n^2 + 3n 입니다. 일반항 aₙ을 구하고, k = 1부터 10까지 {1|aₖ × aₖ₊₁} 의 합을 구하세요. // The sum of the first n terms of a sequence is Sₙ = n^2 + 3n. Find aₙ, then the sum of {1|aₖ × aₖ₊₁} for k = 1 to 10.
+ n ≥ 2: aₙ = Sₙ − Sₙ₋₁ = 2n + 2
+ a₁ = S₁ = 4 도 이 식에 맞는다 // a₁ = S₁ = 4 fits as well
+ {1|(2k + 2)(2k + 4)} = {1|2}({1|2k + 2} − {1|2k + 4})
+ 가운데 항이 지워져 {1|2} × ({1|4} − {1|24}) = {5|48} // The middle terms cancel: {1|2} × ({1|4} − {1|24}) = {5|48}
@h2u4
A 극한값을 구하세요. ① lim (x→2) {x^2 + x − 6|x − 2}  ② lim (x→∞) {3x^2 − 1|x^2 + 2x} // Evaluate. ① lim (x→2) {x^2 + x − 6|x − 2}  ② lim (x→∞) {3x^2 − 1|x^2 + 2x}
+ ① {(x + 3)(x − 2)|x − 2} = x + 3
+ ① 2 + 3 = 5
+ ② 분모와 분자를 x^2 으로 나누면 {3 − 0|1 + 0} = 3 // ② Divide top and bottom by x^2: {3 − 0|1 + 0} = 3
A 함수 f(x)가 x < 1 이면 x^2 + a, x ≥ 1 이면 3x − 1 입니다. f(x)가 모든 실수에서 연속이 되게 하는 a를 구하세요. // f(x) = x^2 + a for x < 1 and f(x) = 3x − 1 for x ≥ 1. Find a so that f is continuous everywhere.
+ 좌극한: 1 + a // Left-hand limit: 1 + a
+ 우극한과 함숫값: 3 × 1 − 1 = 2 // Right-hand limit and value: 3 × 1 − 1 = 2
+ 1 + a = 2, a = 1
T lim (x→1) {x^2 + ax + b|x − 1} = 5 일 때 상수 a, b를 구하세요. 풀이의 까닭도 쓰세요. // Given lim (x→1) {x^2 + ax + b|x − 1} = 5, find the constants a and b. Justify your steps.
+ 분모가 0에 가까워지므로 극한이 있으려면 분자도 0에 가까워야 한다 // The bottom goes to 0, so for a limit to exist the top must too
+ 1 + a + b = 0, b = −a − 1
+ 분자 = (x − 1)(x + a + 1) // Top = (x − 1)(x + a + 1)
+ 1 + a + 1 = 5, a = 3, b = −4
@h2u5
A f(x) = x^3 − 6x^2 + 9x + 1 의 극댓값과 극솟값을 구하세요. // Find the local maximum and local minimum values of f(x) = x^3 − 6x^2 + 9x + 1.
+ f′(x) = 3x^2 − 12x + 9 = 3(x − 1)(x − 3)
+ f′(x)의 부호는 +, −, + 로 바뀐다 // The sign of f′(x) goes +, −, +
+ x = 1 에서 극댓값 f(1) = 5 // Local maximum f(1) = 5 at x = 1
+ x = 3 에서 극솟값 f(3) = 1 // Local minimum f(3) = 1 at x = 3
A 곡선 y = x^3 − 2x 위의 x = 2 인 점에서의 접선의 식을 구하세요. // Find the equation of the tangent to y = x^3 − 2x at x = 2.
+ x = 2 일 때 y = 8 − 4 = 4 // At x = 2, y = 8 − 4 = 4
+ y′ = 3x^2 − 2 이므로 기울기 12 − 2 = 10 // y′ = 3x^2 − 2, so the slope is 12 − 2 = 10
+ y − 4 = 10(x − 2), y = 10x − 16
T 한 변이 12 cm인 정사각형 종이의 네 귀퉁이에서 한 변이 x cm인 정사각형을 잘라 내고 접어 뚜껑 없는 상자를 만듭니다. 부피가 가장 클 때의 x와 그 부피를 구하세요. // Squares of side x cm are cut from the corners of a 12 cm square sheet, and the sides are folded up to make an open box. Find the x that gives the greatest volume, and that volume.
+ V = x(12 − 2x)^2, 0 < x < 6
+ V = 4x^3 − 48x^2 + 144x
+ V′ = 12(x − 2)(x − 6) = 0, 범위 안에서 x = 2 // V′ = 12(x − 2)(x − 6) = 0, so x = 2 in the domain
+ V′의 부호가 + 에서 − 로 바뀌므로 최대 // V′ changes from + to −, so it is a maximum
+ V = 2 × 8^2 = 128 (cm³)
@h2u6
A 곡선 y = x^2 − 2x 와 x축, 직선 x = 3 사이의 넓이 가운데 0 ≤ x ≤ 3 부분의 전체 넓이를 구하세요. // Find the total area between y = x^2 − 2x and the x-axis for 0 ≤ x ≤ 3.
~ gr; -2,5,-1.5,3.5; F0,2|1,-2,0; F2,3|1,-2,0; P1,-2,0; V3; p3,3
+ x^2 − 2x = 0 에서 x = 0, 2 이고 0과 2 사이에서는 축 아래 // x^2 − 2x = 0 at x = 0 and 2, and the curve is below the axis between them
+ ∫[0, 2] (x^2 − 2x) dx = {8|3} − 4 = −{4|3}
+ ∫[2, 3] (x^2 − 2x) dx = 0 − (−{4|3}) = {4|3}
+ 넓이 = {4|3} + {4|3} = {8|3} // Area = {4|3} + {4|3} = {8|3}
A 곡선 y = x^2 과 직선 y = x + 2 로 둘러싸인 넓이를 구하세요. // Find the area enclosed by y = x^2 and y = x + 2.
+ x^2 = x + 2 에서 x = −1, 2 // x^2 = x + 2 gives x = −1, 2
+ ∫[−1, 2] (x + 2 − x^2) dx
+ {10|3} − (−{7|6}) = {9|2}
T 다항함수 f(x)가 f(x) = 3x^2 − 2x + ∫[0, 2] f(t) dt 를 만족합니다. f(x)를 구하세요. // A polynomial f satisfies f(x) = 3x^2 − 2x + ∫[0, 2] f(t) dt. Find f(x).
+ 정적분은 상수이므로 k로 놓는다: f(x) = 3x^2 − 2x + k // The integral is a constant: call it k, so f(x) = 3x^2 − 2x + k
+ k = ∫[0, 2] (3t^2 − 2t + k) dt = 8 − 4 + 2k
+ k = −4
+ f(x) = 3x^2 − 2x − 4
@h3u1
A 낱말 OTTAWA의 글자 6개를 모두 써서 한 줄로 나열하는 경우의 수를 구하세요. // How many ways can all 6 letters of OTTAWA be arranged in a row?
+ T가 2개, A가 2개 있다 // There are 2 Ts and 2 As
+ {6!|2! × 2!}
+ 720 ÷ 4 = 180 (가지) // 720 ÷ 4 = 180 ways
A (2x + 1)^5 의 전개식에서 x^3 의 계수를 구하세요. // Find the coefficient of x^3 in the expansion of (2x + 1)^5.
+ x^3 이 나오는 항: 5C3 × (2x)^3 × 1^2 // The x^3 term: 5C3 × (2x)^3 × 1^2
+ 5C3 = 10,  2^3 = 8
+ 10 × 8 = 80
T 오른쪽으로 5칸, 위로 4칸 떨어진 곳까지 바둑판 모양 길을 따라 가장 짧게 갑니다. 출발점에서 오른쪽 2칸, 위 2칸인 교차로 P가 공사 중이라 지날 수 없을 때, 갈 수 있는 길의 수를 구하세요. // You walk a street grid to a point 5 blocks right and 4 blocks up by a shortest route. The intersection P, 2 right and 2 up from the start, is closed. How many shortest routes avoid P?
+ 전체: 9C4 = 126 // All routes: 9C4 = 126
+ 출발점에서 P까지: 4C2 = 6 // Start to P: 4C2 = 6
+ P에서 도착점까지: 5C2 = 10 // P to the end: 5C2 = 10
+ 126 − 6 × 10 = 66 (가지) // 126 − 6 × 10 = 66 routes
@h3u2
A 어떤 병에 걸린 사람은 전체의 1%입니다. 검사는 병에 걸린 사람의 90%, 걸리지 않은 사람의 5%에게 양성으로 나옵니다. 양성인 사람이 실제로 병에 걸렸을 확률을 구하세요. // 1% of people have a disease. A test is positive for 90% of those who have it and 5% of those who do not. Find the probability that a person who tests positive has the disease.
+ 병이 있고 양성: 0.01 × 0.9 = 0.009 // Ill and positive: 0.01 × 0.9 = 0.009
+ 병이 없고 양성: 0.99 × 0.05 = 0.0495 // Healthy and positive: 0.99 × 0.05 = 0.0495
+ {0.009|0.009 + 0.0495} = {2|13} ≈ 0.154
A 자유투 성공률이 {2|3} 인 선수가 4번 던집니다. 정확히 3번 성공할 확률을 구하세요. // A player makes {2|3} of free throws. Find the probability of making exactly 3 out of 4.
+ 4C3 = 4
+ 4 × ({2|3})^3 × {1|3}
+ 4 × {8|27} × {1|3} = {32|81}
T 서로 독립인 두 사건 A, B에 대하여 P(A) = 0.4, P(A∪B) = 0.7 입니다. P(B)와, A와 B 가운데 하나만 일어날 확률을 구하세요. // Events A and B are independent, with P(A) = 0.4 and P(A∪B) = 0.7. Find P(B) and the probability that exactly one of them happens.
+ 독립이므로 P(A∩B) = 0.4 × P(B) // Independent, so P(A∩B) = 0.4 × P(B)
+ 0.7 = 0.4 + P(B) − 0.4 × P(B)
+ 0.6 × P(B) = 0.3, P(B) = 0.5
+ 0.7 − 0.4 × 0.5 = 0.5
@h3u3
A 확률변수 X가 0, 1, 2일 확률이 차례로 0.2, 0.5, 0.3입니다. X의 평균, 분산, 표준편차를 구하세요. // X takes the values 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find its mean, variance and standard deviation.
~ tb; X, 0, 1, 2/P, 0.2, 0.5, 0.3
+ E(X) = 0 × 0.2 + 1 × 0.5 + 2 × 0.3 = 1.1
+ E(X^2) = 0.5 + 4 × 0.3 = 1.7
+ V(X) = 1.7 − 1.1^2 = 0.49
+ σ = √(0.49) = 0.7
A 동전을 100번 던질 때 앞면이 60번 이상 나올 확률을 정규분포로 어림하세요. P(0 ≤ Z ≤ 2) = 0.4772 입니다. // A coin is tossed 100 times. Use the normal distribution to estimate the probability of 60 or more heads. P(0 ≤ Z ≤ 2) = 0.4772.
+ 평균 = 50, 표준편차 = √(100 × 0.5 × 0.5) = 5 // Mean = 50, standard deviation = √(100 × 0.5 × 0.5) = 5
+ Z = {60 − 50|5} = 2
+ 0.5 − 0.4772 = 0.0228
T 시리얼 한 상자의 무게는 평균 500 g, 표준편차 10 g인 정규분포를 따릅니다. 25상자의 평균이 496 g보다 작을 확률을 구하고, 95% 오차 1.96 × {σ|√(n)} 을 절반으로 줄이려면 몇 상자가 필요한지 구하세요. P(0 ≤ Z ≤ 2) = 0.4772 // Cereal boxes are normal with mean 500 g and standard deviation 10 g. Find the probability that 25 boxes average less than 496 g. How many boxes would halve the 95% margin 1.96 × {σ|√(n)}? P(0 ≤ Z ≤ 2) = 0.4772
+ 표본평균의 표준편차 = {10|√(25)} = 2 // Standard deviation of the mean = {10|√(25)} = 2
+ Z = {496 − 500|2} = −2
+ 0.5 − 0.4772 = 0.0228
+ √(n)이 2배가 되어야 하므로 n = 4 × 25 = 100 // √(n) must double, so n = 4 × 25 = 100
@h3u4
A 극한값을 구하세요. ① lim (n→∞) {3n^2 + 1|n^2 − 2n}  ② lim (n→∞) (√(n^2 + 4n) − n) // Evaluate. ① lim (n→∞) {3n^2 + 1|n^2 − 2n}  ② lim (n→∞) (√(n^2 + 4n) − n)
+ ① n^2 으로 나누면 3 // ① Divide by n^2 to get 3
+ ② 유리화: {4n|√(n^2 + 4n) + n} // ② Rationalize: {4n|√(n^2 + 4n) + n}
+ ② n으로 나누면 {4|1 + 1} = 2 // ② Divide by n: {4|1 + 1} = 2
A 첫째항이 12인 등비급수의 합이 18입니다. 공비와 둘째항을 구하세요. // An infinite geometric series has first term 12 and sum 18. Find the common ratio and the second term.
+ {12|1 − r} = 18
+ 1 − r = {2|3}, r = {1|3}
+ 둘째항 = 12 × {1|3} = 4 // Second term = 12 × {1|3} = 4
T 한 변이 8 cm인 정사각형의 각 변의 중점을 이어 작은 정사각형을 만드는 일을 끝없이 되풀이합니다. 모든 정사각형의 넓이의 합과 둘레의 합을 구하세요. // The midpoints of an 8 cm square are joined to make a smaller square, and this is repeated forever. Find the total area and the total perimeter of all the squares.
+ 넓이는 64, 32, 16, … 공비 {1|2} // Areas 64, 32, 16, … with ratio {1|2}
+ 넓이의 합 = {64|1 − 0.5} = 128 (cm²) // Total area = {64|1 − 0.5} = 128 (cm²)
+ 둘레는 32부터 시작하고 공비 {1|√(2)} // Perimeters start at 32 with ratio {1|√(2)}
+ 둘레의 합 = {32√(2)|√(2) − 1} = 64 + 32√(2) (cm) // Total perimeter = {32√(2)|√(2) − 1} = 64 + 32√(2) (cm)
@h3u5
A f(x) = x e^(−x) 의 극값과 변곡점의 x좌표를 구하세요. // For f(x) = x e^(−x), find the extreme value and the x-coordinate of the inflection point.
+ f′(x) = (1 − x) e^(−x)
+ x = 1 에서 극댓값 {1|e} // Local maximum {1|e} at x = 1
+ f″(x) = (x − 2) e^(−x)
+ x = 2 에서 부호가 바뀌므로 변곡점 // The sign changes at x = 2, the inflection point
A 곡선 y = ln x 위의 x = e 인 점에서의 접선의 식을 구하고, 이 접선이 원점을 지나는지 확인하세요. // Find the tangent to y = ln x at x = e, and decide whether it passes through the origin.
+ 점 (e, 1), 기울기 {1|e} // Point (e, 1), slope {1|e}
+ y − 1 = {1|e}(x − e), y = {x|e}
+ x = 0 이면 y = 0 이므로 원점을 지난다 // x = 0 gives y = 0, so it passes through the origin
T 곡선 x = t^2 + 1, y = t^3 (t > 0) 위의 t = 2 인 점에서 접선의 식과 이계도함수의 값을 구하세요. // For the curve x = t^2 + 1, y = t^3 (t > 0), find the tangent line and the second derivative at t = 2.
+ {dy|dx} = {3t^2|2t} = {3t|2}
+ t = 2: 점 (5, 8), 기울기 3 // t = 2: point (5, 8), slope 3
+ y = 3x − 7
+ 이계도함수 = {3|2} ÷ 2t = {3|4t}, t = 2 이면 {3|8} // Second derivative = {3|2} ÷ 2t = {3|4t}, which is {3|8} at t = 2
@h3u6
A 정적분 ∫[0, 1] 2x(x^2 + 1)^3 dx 의 값을 구하세요. // Evaluate ∫[0, 1] 2x(x^2 + 1)^3 dx.
+ u = x^2 + 1 로 놓으면 du = 2x dx // Let u = x^2 + 1, so du = 2x dx
+ x가 0에서 1로 갈 때 u는 1에서 2로: ∫[1, 2] u^3 du // As x goes 0 to 1, u goes 1 to 2: ∫[1, 2] u^3 du
+ {16 − 1|4} = {15|4}
A 정적분 ∫[0, π] x sin x dx 의 값을 구하세요. // Evaluate ∫[0, π] x sin x dx.
+ 부분적분: u = x, dv = sin x dx // By parts: u = x, dv = sin x dx
+ −x cos x + sin x
+ (π + 0) − 0 = π
T 곡선 y = √(x) 와 직선 y = {x|2} 로 둘러싸인 부분의 넓이와, 이 부분을 x축 둘레로 돌린 입체의 부피를 구하세요. // The region between y = √(x) and y = {x|2} is enclosed. Find its area and the volume when it is turned about the x-axis.
+ √(x) = {x|2} 에서 x = 0, 4 // √(x) = {x|2} gives x = 0, 4
+ 넓이 = {16|3} − 4 = {4|3} // Area = {16|3} − 4 = {4|3}
+ 부피 = π ∫[0, 4] (x − {x^2|4}) dx // Volume = π ∫[0, 4] (x − {x^2|4}) dx
+ π(8 − {16|3}) = {8|3}π
@h3u7
A 타원 {x^2|25} + {y^2|9} = 1 의 초점을 구하고, 타원 위의 점 P와 두 초점이 이루는 삼각형의 둘레를 구하세요. // Find the foci of {x^2|25} + {y^2|9} = 1, and the perimeter of the triangle formed by a point P on it and the two foci.
+ c^2 = 25 − 9 = 16, 초점 (4, 0), (−4, 0) // c^2 = 25 − 9 = 16, so the foci are (4, 0) and (−4, 0)
+ 두 초점까지 거리의 합 = 2 × 5 = 10 // Distances to the foci add to 2 × 5 = 10
+ 둘레 = 10 + 8 = 18 // Perimeter = 10 + 8 = 18
A 포물선 y^2 = 12x 의 초점과 준선을 구하고, 초점까지의 거리가 8인 점의 좌표를 모두 구하세요. // Find the focus and directrix of y^2 = 12x, and all points on it that are 8 from the focus.
+ 초점 (3, 0), 준선 x = −3 // Focus (3, 0), directrix x = −3
+ 준선까지의 거리도 8: x + 3 = 8, x = 5 // The distance to the directrix is also 8: x + 3 = 8, x = 5
+ y^2 = 60, 점 (5, 2√(15)), (5, −2√(15)) // y^2 = 60, giving (5, 2√(15)) and (5, −2√(15))
T 두 초점이 (5, 0), (−5, 0)이고 한 점근선이 y = {3|4}x 인 쌍곡선의 식과 두 꼭짓점 사이의 거리를 구하세요. // A hyperbola has foci (5, 0) and (−5, 0) and an asymptote y = {3|4}x. Find its equation and the distance between its vertices.
+ {b|a} = {3|4}, a^2 + b^2 = 25
+ a = 4k, b = 3k 로 놓으면 25k^2 = 25, k = 1 // Let a = 4k, b = 3k: 25k^2 = 25, so k = 1
+ {x^2|16} − {y^2|9} = 1
+ 꼭짓점 사이의 거리 = 2 × 4 = 8 // Distance between vertices = 2 × 4 = 8
@h3u8
A 두 점 A(1, 2, 3), B(4, 6, 3)을 지름의 양 끝으로 하는 구의 식을 구하세요. // Find the equation of the sphere with diameter AB, where A(1, 2, 3) and B(4, 6, 3).
+ AB = √(3^2 + 4^2 + 0^2) = 5, 반지름 {5|2} // AB = √(3^2 + 4^2 + 0^2) = 5, radius {5|2}
+ 중심 = ({5|2}, 4, 3) // Centre = ({5|2}, 4, 3)
+ (x − {5|2})^2 + (y − 4)^2 + (z − 3)^2 = {25|4}
A 구 x^2 + y^2 + z^2 − 2x + 4y − 4 = 0 의 중심과 반지름을 구하고, 평면 z = 2 로 자른 원의 반지름을 구하세요. // Find the centre and radius of the sphere x^2 + y^2 + z^2 − 2x + 4y − 4 = 0, and the radius of the circle cut by the plane z = 2.
+ (x − 1)^2 + (y + 2)^2 + z^2 = 9
+ 중심 (1, −2, 0), 반지름 3 // Centre (1, −2, 0), radius 3
+ √(3^2 − 2^2) = √(5)
T 점 P에서 평면에 내린 수선의 발을 O라 하고 PO = 4 입니다. O에서 평면 위의 직선 l에 내린 수선의 발은 H이고 OH = 3 입니다. l 위에 HQ = 12 인 점 Q가 있습니다. PQ의 길이와, 평면 PHQ가 바닥 평면과 이루는 각의 코사인값을 구하세요. // O is the foot of the perpendicular from P to a plane, and PO = 4. H is the foot of the perpendicular from O to a line l in the plane, and OH = 3. Q is on l with HQ = 12. Find PQ and the cosine of the angle between plane PHQ and the base plane.
+ PH = √(4^2 + 3^2) = 5
+ 삼수선의 정리에 따라 PH ⊥ l // By the three-perpendiculars theorem, PH ⊥ l
+ PQ = √(5^2 + 12^2) = 13
+ 이면각은 ∠PHO 이므로 코사인값은 {3|5} // The angle between the planes is ∠PHO, so its cosine is {3|5}
@h3u9
A 두 벡터 a = (3, 1), b = (1, 2)의 내적과 두 벡터가 이루는 각의 크기를 구하세요. // For vectors a = (3, 1) and b = (1, 2), find the dot product and the angle between them.
+ a·b = 3 × 1 + 1 × 2 = 5
+ 크기는 √(10), √(5) // Magnitudes √(10) and √(5)
+ cos θ = {5|√(50)} = {1|√(2)}, θ = 45°
A 두 벡터 (k, 2), (3, k − 10)이 서로 수직이 되게 하는 k를 구하고, 그때 두 벡터를 쓰세요. // Find k so that (k, 2) and (3, k − 10) are perpendicular, and write both vectors.
+ 내적이 0: 3k + 2(k − 10) = 0 // Dot product 0: 3k + 2(k − 10) = 0
+ 5k = 20, k = 4
+ (4, 2), (3, −6)
T 흐르지 않는 물에서 초속 4 m로 가는 배가 폭 200 m인 강을 건너려고 강둑에 수직으로 향합니다. 강물은 초속 3 m로 흐릅니다. 배의 실제 속력, 건너는 데 걸리는 시간, 떠내려간 거리를 구하세요. // A boat that moves at 4 m/s in still water heads straight across a river 200 m wide. The current is 3 m/s. Find the boat’s actual speed, the crossing time, and how far downstream it lands.
~ ve; -1,8,-1,5; 0,4,4; 0,4,3,4,3; 3,4,?
+ 두 속도 벡터는 수직이다 // The two velocity vectors are perpendicular
+ 실제 속력 = √(4^2 + 3^2) = 5 (m/s) // Actual speed = √(4^2 + 3^2) = 5 (m/s)
+ 시간 = 200 ÷ 4 = 50 (초) // Time = 200 ÷ 4 = 50 (s)
+ 떠내려간 거리 = 3 × 50 = 150 (m) // Drift = 3 × 50 = 150 (m)
`);
