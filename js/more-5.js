/* 고2 단원. 형식은 more-lib.js 첫머리 */
(function (G) {
  const W = G.MS.moreText;

  W.h2u1 = `
# 거듭제곱근과 지수의 확장
+ a^(−n) = {1|a^n}, a^(m/n) 은 "a^m 의 n제곱근"이에요. 지수법칙이 그대로 통하도록 정한 약속이에요. // a^(−n) = {1|a^n}, and a^(m/n) is the n-th root of a^m. These are chosen so that the exponent laws keep working.
+ 밑을 소수의 거듭제곱으로 바꾸면 계산이 쉬워져요. 8 = 2^3 처럼요. // Rewrite the base as a prime power, like 8 = 2^3.
? 8^(2/3) 의 값은? // Find 8^(2/3).
> 8 = 2^3
> 2^2 = 4
? 9^(−1/2) 의 값은? // Find 9^(−1/2).
> 9^(1/2) = 3
> {1|3}
? 2^x = 5 일 때 8^x 의 값은? // If 2^x = 5, find 8^x.
> 8^x = (2^x)^3 // 8^x is the cube of 2^x
> 5^3 = 125
# 로그의 뜻
+ log_a N 은 "a를 몇 제곱하면 N이 되나?"의 답이에요. // log_a N answers “which power of a gives N?”
+ 밑은 1이 아닌 양수, 진수는 양수여야 해요. // The base must be positive and not 1; the number inside must be positive.
? log_2 32 의 값은? // Find log_2 32.
> 2^5 = 32
> 5
? log_3 {1|9} 의 값은? // Find log_3 {1|9}.
> 3^(−2) = {1|9}
> −2
? log_x 16 = 4 일 때 x는? // log_x 16 = 4. Find x.
> x^4 = 16, x > 0
> x = 2
# 로그의 성질
+ 곱은 더하기, 나누기는 빼기, 지수는 앞으로 나와요. // Products become sums, quotients become differences, and exponents come out in front.
+ 지수법칙을 거꾸로 읽은 것이에요. log(M + N)은 나눌 수 없어요! // They are the exponent laws read backwards. log(M + N) cannot be split!
? log_6 4 + log_6 9 의 값은? // Find log_6 4 + log_6 9.
> log_6 36
> 2
? log_2 24 − log_2 3 의 값은? // Find log_2 24 − log_2 3.
> log_2 8
> 3
? log 2 = a, log 3 = b 일 때 log 72 는? // If log 2 = a and log 3 = b, write log 72.
> 72 = 2^3 × 3^2
> 3a + 2b
# 밑의 변환
+ log_a b = {log_c b|log_c a}. 밑을 원하는 수로 바꿀 수 있어요. // log_a b = {log_c b|log_c a}: change to any base you like.
+ 밑과 진수를 서로 바꾸면 역수가 돼요. // Swapping base and number gives the reciprocal.
? log_4 8 의 값은? // Find log_4 8.
> {log_2 8|log_2 4}
> {3|2}
? log_2 3 × log_3 8 의 값은? // Find log_2 3 × log_3 8.
> {log 3|log 2} × {log 8|log 3} = {log 8|log 2}
> log_2 8 → 3
? log_2 5 = a 일 때 log_5 20 은? // If log_2 5 = a, write log_5 20.
> {log_2 20|log_2 5} = {log_2 4 + log_2 5|a}
> {2 + a|a}
# 그래프
+ y = a^x 는 (0, 1), y = log_a x 는 (1, 0)을 꼭 지나요. 둘은 y = x 에 대해 대칭이에요. // y = a^x always passes (0, 1), y = log_a x always (1, 0). They mirror each other in y = x.
+ 밑이 1보다 크면 증가, 0과 1 사이이면 감소해요. // Base above 1: increasing. Base between 0 and 1: decreasing.
? y = 2^x 을 x축으로 1, y축으로 3만큼 옮긴 그래프의 점근선은? // Move y = 2^x by 1 in x and 3 in y. Find the asymptote.
@ gr; -4,5,-1,9; E2,3,0.5; Y3
> y = 2^(x − 1) + 3
> y = 3
? y = log_2 (x − 3) 의 점근선과 x절편은? // Find the asymptote and x-intercept of y = log_2 (x − 3).
@ gr; -1,10,-4,4; L2,3,0; V3; p4,0
> x = 3
> x − 3 = 1 → x = 4
? ({1|2})^3 과 ({1|2})^5 중 큰 것은? // Which is larger, ({1|2})^3 or ({1|2})^5?
> 밑이 1보다 작으면 지수가 작을수록 크다 // Base below 1: the smaller exponent gives more
> {1|8} > {1|32}
# 방정식과 부등식
+ 밑을 같게 만들어 지수(또는 진수)끼리 비교해요. // Make the bases equal, then compare exponents (or the numbers inside).
+ 부등식에서 밑이 1보다 작으면 방향이 뒤집혀요. 로그는 진수 > 0 도 확인! // In inequalities a base below 1 flips the sign. For logs also check the inside is > 0.
? 3^(2x − 1) = 27 을 푸세요. // Solve 3^(2x − 1) = 27.
> 2x − 1 = 3
> x = 2
? log_2 x + log_2 (x − 2) = 3 을 푸세요. // Solve log_2 x + log_2 (x − 2) = 3.
> x(x − 2) = 8 → (x − 4)(x + 2) = 0 // Then x(x − 2) = 8 → (x − 4)(x + 2) is 0
> 진수 조건 x > 2 // The insides need x > 2
> x = 4
? ({1|3})^x > {1|9} 을 푸세요. // Solve ({1|3})^x > {1|9}.
> {1|9} = ({1|3})^2
> 밑이 1보다 작으므로 뒤집힌다 // Base below 1, so it flips
> x < 2`;

  W.h2u2 = `
# 일반각과 호도법
+ 호의 길이가 반지름과 같은 각이 1라디안이에요. 반 바퀴의 호는 πr, 곧 반지름의 π배라서 180° = π라디안. // One radian is the angle whose arc equals the radius. Half a turn has an arc of πr, which is π radii, so 180° = π radians.
+ 한 바퀴(2π)를 더하거나 빼도 같은 자리예요. // Adding or taking away a full turn (2π) lands in the same place.
? 60°를 라디안으로 나타내세요. // Write 60° in radians.
> 60 × {π|180}
> {π|3}
? {3π|4} 를 도로 나타내세요. // Write {3π|4} in degrees.
> 180° × {3|4} = 135°
? 800°는 어느 사분면의 각일까요? // Which quadrant is 800° in?
> 800 − 2 × 360 = 80
> 제1사분면 // Quadrant I
# 부채꼴
+ 라디안이면 호의 길이 l = rθ, 넓이 S = {1|2}r^2θ = {1|2}rl 이에요. // In radians the arc is l = rθ and the area is S = {1|2}r^2θ = {1|2}rl.
+ S = {1|2}rl 은 삼각형의 넓이와 닮았죠? 가늘게 나눈 삼각형의 합이거든요. // S = {1|2}rl looks like a triangle: it is many thin triangles added up.
? 반지름 6, 중심각 {π|3} 인 부채꼴의 호의 길이는? // Radius 6 and angle {π|3}. Find the arc.
@ sec; 60; 6; {π|3}; ?
> 6 × {π|3} = 2π
? 위 부채꼴의 넓이는? // Find its area.
> {1|2} × 6 × 2π = 6π
? 둘레가 12인 부채꼴의 넓이가 가장 클 때 반지름은? // A sector has perimeter 12. Which radius gives the largest area?
> l = 12 − 2r
> S = {1|2}r(12 − 2r) = −(r − 3)^2 + 9 // S is r(6 − r), or −(r − 3)² + 9
> r = 3
# 삼각함수의 정의
+ 원점에서 거리 r인 점 (x, y)에 대해 sin = {y|r}, cos = {x|r}, tan = {y|x} 예요. // For a point (x, y) at distance r: sin = {y|r}, cos = {x|r}, tan = {y|x}.
+ sin^2 θ + cos^2 θ = 1 은 피타고라스 정리예요. // sin² θ + cos² θ = 1 is just Pythagoras.
? 점 (3, −4)를 지나는 각 θ의 sin θ, cos θ는? // θ passes through (3, −4). Find sin θ and cos θ.
@ gr; -5,5,-5,5; G0,0,3,-4; O0,0,5,5; p3,-4,(3,−4)
> r = √(9 + 16) = 5 // r is √(9 + 16) = 5
> sin θ = −{4|5}, cos θ = {3|5}
? θ가 제2사분면의 각이고 sin θ = {3|5} 일 때 cos θ는? // θ is in quadrant II and sin θ = {3|5}. Find cos θ.
> 1 − {9|25} = {16|25}
> 제2사분면에서 cos은 음수 // cos is negative there
> −{4|5}
? sin θ + cos θ = {1|2} 일 때 sin θ cos θ는? // sin θ + cos θ = {1|2}. Find sin θ cos θ.
> 제곱하면 1 + 2 sin θ cos θ = {1|4} // Square: 1 + 2 sin θ cos θ = {1|4}
> −{3|8}
# 사분면별 부호
+ 1사분면은 모두 +, 2는 sin만, 3은 tan만, 4는 cos만 +예요. (올-싸-탄-코) // Quadrant I: all +. II: sin. III: tan. IV: cos. (All–Sin–Tan–Cos)
+ sin은 높이 y, cos은 가로 x의 부호를 따라가요. // sin follows the sign of y, cos that of x.
? sin θ < 0, cos θ > 0 이면 몇 사분면? // sin θ < 0 and cos θ > 0. Which quadrant?
> y < 0, x > 0
> 제4사분면 // Quadrant IV
? sin 210° 의 값은? // Find sin 210°.
> 210° = 180° + 30°
> 제3사분면에서 sin은 음수: −{1|2} // sin is negative in quadrant III: −{1|2}
? cos {5π|3} 의 값은? // Find cos {5π|3}.
> {5π|3} = 2π − {π|3}
> 제4사분면에서 cos은 양수: {1|2} // cos is positive in quadrant IV: {1|2}
# 그래프의 주기와 최댓값
+ y = a sin(bx) + d: 최댓값 ∣a∣ + d, 최솟값 −∣a∣ + d, 주기 {2π|∣b∣}. // y = a sin(bx) + d: maximum ∣a∣ + d, minimum −∣a∣ + d, period {2π|∣b∣}.
+ tan은 주기가 {π|∣b∣} 이고 최댓값이 없어요. // tan has period {π|∣b∣} and no maximum.
? y = 3 sin 2x 의 최댓값과 주기는? // Find the maximum and period of y = 3 sin 2x.
@ gr; 0,6.6,-4,4; S3,2
> 최댓값 3 // Maximum 3
> 주기 {2π|2} = π // Period {2π|2} = π
? y = −2 cos x + 5 의 최솟값은? // Find the minimum of y = −2 cos x + 5.
> −2 + 5 = 3
? y = a sin bx + 1 (a > 0, b > 0)의 최댓값이 5, 주기가 4π 일 때 a, b는? // y = a sin bx + 1 (a, b > 0) has maximum 5 and period 4π. Find a and b.
> a + 1 = 5 → a = 4
> {2π|b} = 4π → b = {1|2}
# 사인법칙과 코사인법칙
+ 사인법칙: {a|sin A} = 2R. 한 변과 두 각을 알 때 써요. // Sine rule: {a|sin A} = 2R. Use it with one side and two angles.
+ 코사인법칙: a^2 = b^2 + c^2 − 2bc cos A. 두 변과 끼인각, 또는 세 변을 알 때 써요. // Cosine rule: a^2 = b^2 + c^2 − 2bc cos A. Use it with two sides and the angle between, or three sides.
? A = 30°, a = 5 인 삼각형의 외접원의 반지름은? // A = 30° and a = 5. Find the circumradius.
> 2R = 5 ÷ {1|2} = 10 // 5 ÷ {1|2} = 10 is the diameter
> R = 5 // The radius is 5
? b = 5, c = 8, A = 60° 일 때 a는? // b = 5, c = 8, A = 60°. Find a.
@ tri; 60°; ; ; ?; 5; 8
> 25 + 64 − 2 × 5 × 8 × {1|2} = 49
> a = 7
? 세 변이 3, 5, 7인 삼각형의 가장 큰 각은? // Sides 3, 5, 7. Find the largest angle.
> cos C = {9 + 25 − 49|2 × 3 × 5} = −{1|2}
> 120°`;

  W.h2u3 = `
# 등차수열
+ 같은 수(공차 d)를 계속 더해요. n번째는 d를 n − 1 번 더한 a + (n − 1)d 예요. // Keep adding d. The n-th term has d added n − 1 times: a + (n − 1)d.
+ 세 수가 등차수열이면 가운데가 양 끝의 평균이에요. // In three terms, the middle is the average of the ends.
? 3, 7, 11, … 의 제20항은? // Find the 20th term of 3, 7, 11, ….
@ ce; 3,7,11,15; +4
> 3 + 19 × 4 = 79
? 제3항이 10, 제7항이 26인 등차수열의 공차는? // The 3rd term is 10 and the 7th is 26. Find d.
> 4d = 16
> d = 4
? 4, x, 18이 등차수열일 때 x는? // 4, x, 18 is arithmetic. Find x.
> x = {4 + 18|2} = 11
# 등차수열의 합
+ (첫째항 + 끝항) × 개수 ÷ 2. 앞뒤를 짝지으면 합이 모두 같아요. // (first + last) × how many ÷ 2, because pairs from the two ends have equal sums.
+ 끝항을 모르면 먼저 구해요. // Find the last term first if you do not know it.
? 1 + 2 + … + 50 은? // Work out 1 + 2 + … + 50.
> {50 × 51|2} = 1275
? 첫째항 2, 공차 3인 수열의 첫 10항의 합은? // First term 2, difference 3. Add the first 10 terms.
> 제10항: 2 + 27 = 29 // 10th term: 2 + 27 = 29
> {10 × (2 + 29)|2} = 155
? 첫째항 20, 공차 −3인 수열의 합이 가장 클 때는 몇 항까지? // First term 20, difference −3. How many terms give the largest sum?
> 20 − 3(n − 1) > 0 → n < 7.6…
> 제7항까지 // 7 terms
# 등비수열
+ 같은 수(공비 r)를 계속 곱해요. n번째는 ar^(n − 1) 이에요. // Keep multiplying by r. The n-th term is ar^(n − 1).
+ 합은 {a(r^n − 1)|r − 1} (r ≠ 1). 한 칸 밀어 빼면 가운데가 모두 지워져요. // The sum is {a(r^n − 1)|r − 1} (r ≠ 1): shift by one and subtract, and the middle cancels.
? 2, 6, 18, … 의 제6항은? // Find the 6th term of 2, 6, 18, ….
@ ce; 2,6,18,54; ×3
> 2 × 3^5 = 486
? 1 + 2 + 4 + … + 512 는? // Work out 1 + 2 + 4 + … + 512.
> 512 = 2^9 이므로 10개 // 512 = 2^9, so 10 terms
> 2^10 − 1 = 1023
? 3, x, 48이 등비수열일 때 양수 x는? // 3, x, 48 is geometric with x > 0. Find x.
> x^2 = 3 × 48 = 144
> x = 12
# 합과 일반항의 관계
+ 제n항 = (n항까지의 합) − (n − 1 항까지의 합). 단, n ≥ 2 예요. // The n-th term is Sₙ − Sₙ₋₁, for n ≥ 2.
+ 첫째항은 S₁ 으로 따로 확인해요. // Check the first term separately with S₁.
? Sₙ = n^2 일 때 제5항은? // Sₙ = n^2. Find the 5th term.
> 5^2 − 4^2 = 9
? Sₙ = n^2 + 3n 일 때 일반항은? // Sₙ = n^2 + 3n. Find the general term.
> n^2 + 3n − (n − 1)^2 − 3(n − 1) = 2n + 2
> 첫째항 1 + 3 = 4 도 맞다 // The first term 1 + 3 = 4 fits too
? Sₙ = 2^n + 1 일 때 첫째항과 제2항은? // Sₙ = 2^n + 1. Find the first and second terms.
> S₁ : 2 + 1 = 3 // S₁: 2 + 1 = 3
> S₂ − S₁ : 5 − 3 = 2 // S₂ − S₁: 5 − 3 = 2
# 시그마
+ Σ 는 "차례로 넣어 모두 더하라"는 명령이에요. // Σ says “put in each number in turn and add”.
+ 더하기와 실수배는 나눌 수 있지만, 곱은 나눌 수 없어요. // You may split sums and pull out constants, but never split products.
? Σ (k=1 → 5) (2k + 1) 은? // Work out Σ (k=1 → 5) (2k + 1).
@ ce; 3,5,7,9,11; +
> 2 × 15 + 5 = 35
? Σ (k=1 → 10) k^2 은? // Work out Σ (k=1 → 10) k^2.
> {10 × 11 × 21|6} = 385
? Σ (k=1 → 9) {1|k(k + 1)} 은? // Work out Σ (k=1 → 9) {1|k(k + 1)}.
> {1|k(k + 1)} = {1|k} − {1|k + 1}
> 가운데가 모두 지워진다 // Everything in the middle cancels
> 1 − {1|10} = {9|10}
# 수학적 귀납법
+ ① 첫 도미노가 쓰러진다 ② 하나가 쓰러지면 다음도 쓰러진다. 두 가지를 보이면 모두 참이에요. // ① The first domino falls. ② If one falls, so does the next. Show both and all are true.
+ ②에서는 n = k 일 때를 써서 n = k + 1 을 만들어요. // In ② use the case n = k to build n = k + 1.
? 1 + 3 + … + (2n − 1) = n^2 의 첫 단계는? // What is the first step for 1 + 3 + … + (2n − 1) = n^2?
@ do; 6; 1
> n = 1 : 1 = 1^2, 참 // n = 1 gives 1 = 1^2, true
? 위 명제의 둘째 단계를 하세요. // Do the second step for it.
> k까지의 합이 k^2 이라 하자 // Suppose the sum up to k is k^2
> 다음 홀수 2k + 1 을 더하면 k^2 + 2k + 1 = (k + 1)^2 // Add the next odd number: k^2 + 2k + 1 = (k + 1)^2
? 4^n − 1 이 3의 배수임을 귀납법으로 보이세요. // Show by induction that 4^n − 1 is a multiple of 3.
> n = 1 : 4 − 1 = 3
> 4^(k + 1) − 1 = 4(4^k − 1) + 3
> 두 항이 모두 3의 배수 // Both parts are multiples of 3`;

  W.h2u4 = `
# 극한의 뜻
+ x가 a에 한없이 가까워질 때 f(x)가 다가가는 값이에요. x = a 에서의 값과는 상관없어요. // It is the value f(x) approaches as x gets close to a. The value at x = a does not matter.
+ 이어진 함수이면 그냥 넣으면 돼요. // For a continuous function, just substitute.
? lim (x→3) (2x + 1) 은? // Find lim (x→3) (2x + 1).
> 2 × 3 + 1 = 7
? 그래프에서 x → 2 일 때의 극한값은? // From the graph, find the limit as x → 2.
@ gr; -1,5,-1,6; J-1,5|P1,1; o2,3; p2,5,f(2)
> 양쪽에서 빈 점 (2, 3)으로 다가간다 // Both sides head for the open dot (2, 3)
> 3 (f(2) = 5 와 다르다) // 3, not the value at the filled dot
? lim (x→0) {1|x^2} 은? // Find lim (x→0) {1|x^2}.
> x = 0.1 → 100, x = 0.01 → 10000 // At 0.1 it is 100; at 0.01 it is 10000
> 한없이 커진다: ∞ (수렴하지 않음) // It grows without limit: ∞ (no limit value)
# 좌극한과 우극한
+ 왼쪽에서 다가간 값과 오른쪽에서 다가간 값이 같아야 극한이 있어요. // The limit exists only if the values from the left and the right agree.
+ 절댓값, 가우스 기호, 나누어 정의된 함수는 양쪽을 꼭 따로 봐요. // Check both sides for absolute values, floor functions and piecewise functions.
? 그래프에서 x → 1 일 때 좌극한과 우극한은? // From the graph, find both one-sided limits at x = 1.
@ gr; -2,4,-1,5; J-2,1|P1,1; J1,4|P-1,4; o1,2; p1,3
> 왼쪽 2, 오른쪽 3 // Left 2, right 3
> 다르므로 극한이 없다 // They differ, so there is no limit
? lim (x→0+) {∣x∣|x} 와 lim (x→0−) {∣x∣|x} 는? // Find both one-sided limits of {∣x∣|x} at 0.
> x > 0 : {x|x} = 1
> x < 0 : {−x|x} = −1
? f(x) = x + a (x < 2), x^2 (x ≥ 2) 의 극한이 x = 2 에서 있을 때 a는? // f(x) = x + a for x < 2 and x^2 for x ≥ 2 has a limit at 2. Find a.
> 2 + a = 4
> a = 2
# 0/0 꼴
+ 분자와 분모에 0을 만드는 같은 인수가 숨어 있어요. 약분해서 없애요. // The same zero-making factor hides in the top and bottom. Cancel it.
+ √ 가 있으면 유리화해서 인수를 꺼내요. // With a root, rationalize to bring the factor out.
? lim (x→3) {x^2 − x − 6|x − 3} 은? // Find lim (x→3) {x^2 − x − 6|x − 3}.
> {(x − 3)(x + 2)|x − 3} → x + 2
> 5
? lim (x→0) {√(x + 4) − 2|x} 는? // Find lim (x→0) {√(x + 4) − 2|x}.
> 위아래에 √(x + 4) + 2 를 곱한다 // Multiply top and bottom by √(x + 4) + 2
> {x|x(√(x + 4) + 2)} → {1|4}
? lim (x→1) {x^3 − 1|x − 1} 은? // Find lim (x→1) {x^3 − 1|x − 1}.
> x^3 − 1 = (x − 1)(x^2 + x + 1)
> 1 + 1 + 1 = 3
# ∞/∞ 꼴
+ 분모의 가장 높은 차수로 위아래를 나눠요. // Divide top and bottom by the highest power in the bottom.
+ 차수가 같으면 최고차 계수의 비, 분모가 높으면 0, 분자가 높으면 ∞ 예요. // Equal degrees: ratio of leading coefficients. Bottom higher: 0. Top higher: ∞.
? lim (x→∞) {5x + 1|2x − 3} 은? // Find lim (x→∞) {5x + 1|2x − 3}.
> x로 나누면 위는 5, 아래는 2로 간다 // Divide by x: the top goes to 5, the bottom to 2
> {5|2}
? lim (x→∞) {3x + 7|x^2 + 1} 은? // Find lim (x→∞) {3x + 7|x^2 + 1}.
> 분모의 차수가 더 높다 // The bottom has the higher degree
> 0
? lim (x→∞) (√(x^2 + 6x) − x) 는? // Find lim (x→∞) (√(x^2 + 6x) − x).
> {6x|√(x^2 + 6x) + x}
> x로 나누면 {6|1 + 1} = 3 // Divide by x: {6|1 + 1} = 3
# 미정계수
+ 분모가 0으로 가는데 극한이 있으면 분자도 0으로 가야 해요. // If the bottom goes to 0 and the limit exists, the top must go to 0 too.
+ 거꾸로 분자가 0으로 가고 극한이 0이 아니면 분모도 0으로 가요. // If the top goes to 0 and the limit is not 0, the bottom goes to 0.
? lim (x→2) {x^2 + a|x − 2} = 4 일 때 a는? // lim (x→2) {x^2 + a|x − 2} = 4. Find a.
> 분자: 4 + a = 0 → a = −4 // Top: 4 + a = 0 → a = −4
> 확인: x + 2 → 4 // Check: x + 2 → 4
? lim (x→1) {x^2 + ax + b|x − 1} = 5 일 때 a, b는? // lim (x→1) {x^2 + ax + b|x − 1} = 5. Find a and b.
> 분자는 (x − 1)(x + c) 꼴, 1 + c = 5 // The top is (x − 1)(x + c) with 1 + c = 5
> (x − 1)(x + 4) = x^2 + 3x − 4
> a = 3, b = −4
? lim (x→∞) {ax^2 + 3x|2x^2 + 1} = 4 일 때 a는? // lim (x→∞) {ax^2 + 3x|2x^2 + 1} = 4. Find a.
> {a|2} = 4
> a = 8
# 연속과 사잇값 정리
+ 연속: 함숫값이 있고, 극한이 있고, 둘이 같아요. 손을 떼지 않고 그릴 수 있어요. // Continuous: the value exists, the limit exists, and they agree. You can draw it without lifting the pen.
+ 연속인 함수가 음수에서 양수로 바뀌면 그 사이에 0이 되는 곳이 있어요. // If a continuous function goes from negative to positive, it is 0 somewhere between.
? f(x) = {x^2 − 9|x − 3} (x ≠ 3), f(3) = k 가 연속일 때 k는? // f(x) = {x^2 − 9|x − 3} for x ≠ 3 and f(3) = k is continuous. Find k.
> x + 3 → 6
> k = 6
? x^3 + x − 5 = 0 은 1과 2 사이에 근이 있을까요? // Does x^3 + x − 5 = 0 have a root between 1 and 2?
@ gr; 0,2.5,-6,7; J0,2.5|P1,0,1,-5; p1,-3; p2,5
> f(1) = −3, f(2) = 5
> 부호가 바뀌고 연속이므로 있다 // The sign changes and it is continuous, so yes
? 아침 6시 기온이 −2°C, 낮 12시에 7°C였습니다. 그 사이 0°C인 때가 꼭 있을까요? // It was −2°C at 6 am and 7°C at noon. Was it ever exactly 0°C between?
> 기온은 이어져서 변한다 // Temperature changes continuously
> 꼭 있다 // Yes, it must have been`;

  W.h2u5 = `
# 평균변화율과 미분계수
+ 평균변화율은 두 점을 잇는 직선의 기울기, 미분계수는 두 점이 한 점으로 모인 접선의 기울기예요. // Average rate: slope of the line through two points. Derivative: slope of the tangent when the points merge.
+ f′(a) = lim (h→0) {f(a + h) − f(a)|h} // f′(a) = lim (h→0) {f(a + h) − f(a)|h}
? f(x) = x^2 에서 x가 1에서 4까지 변할 때 평균변화율은? // Find the average rate of f(x) = x^2 from x = 1 to x = 4.
@ gr; -1,5,-2,18; P1,0,0; P5,-4; p1,1; p4,16
> {16 − 1|4 − 1} = 5
? f(x) = x^2 의 x = 3 에서의 미분계수를 정의로 구하세요. // Use the definition to find f′(3) for f(x) = x^2.
> {(3 + h)^2 − 9|h} = 6 + h // The quotient {6h + h^2|h} is 6 + h
> h → 0 이면 6 // As h → 0 it is 6
? f′(2) = 5 일 때 lim (h→0) {f(2 + 3h) − f(2)|h} 는? // f′(2) = 5. Find lim (h→0) {f(2 + 3h) − f(2)|h}.
> 분모를 3h로 맞추고 3을 곱한다 // Make the bottom 3h and multiply by 3
> 3 × 5 = 15
# 미분 공식
+ x^n 을 미분하면 nx^(n − 1), 상수는 0이에요. // The derivative of x^n is nx^(n − 1); of a constant, 0.
+ 곱의 미분: (fg)′ = f′g + fg′. 각각 미분해 곱하면 안 돼요! // Product rule: (fg)′ = f′g + fg′. Never just multiply the derivatives!
? y = 2x^3 − 5x + 7 을 미분하세요. // Differentiate y = 2x^3 − 5x + 7.
> y′ = 6x^2 − 5
? y = (x^2 + 1)(3x − 2) 의 x = 1 에서의 미분계수는? // For y = (x^2 + 1)(3x − 2), find the derivative at x = 1.
> y′ = 2x(3x − 2) + 3(x^2 + 1)
> 2 × 1 + 3 × 2 = 8
? f(x) = x^3 + ax 이고 f′(2) = 10 일 때 a는? // f(x) = x^3 + ax and f′(2) = 10. Find a.
> f′(x) = 3x^2 + a
> 12 + a = 10
> a = −2
# 미분가능과 연속
+ 미분가능하면 연속이에요. 거꾸로는 아니에요. 뾰족한 점이 있거든요. // Differentiable means continuous, but not the reverse: think of a sharp corner.
+ 나누어 정의된 함수는 값과 기울기가 둘 다 이어져야 해요. // For piecewise functions, both the value and the slope must match.
? f(x) = ∣x∣ 는 x = 0 에서 미분가능할까요? // Is f(x) = ∣x∣ differentiable at 0?
@ gr; -4,4,-1,4; A1,0,0; p0,0
> 왼쪽 기울기 −1, 오른쪽 기울기 1 // Slope −1 on the left, 1 on the right
> 연속이지만 미분가능하지 않다 // Continuous but not differentiable
? f(x) = x^2 (x < 1), ax + b (x ≥ 1) 가 미분가능할 때 a, b는? // f(x) = x^2 for x < 1 and ax + b for x ≥ 1 is differentiable. Find a and b.
> 기울기: a = 2 // Slope: a = 2
> 값: 1 = a + b → b = −1 // Value: 1 = a + b → b = −1
? f(x) = x∣x∣ 는 x = 0 에서? // What about f(x) = x∣x∣ at 0?
@ gr; -3,3,-5,5; J0,3|P1,0,0; J-3,0|P-1,0,0; p0,0
> x > 0 이면 x^2, x < 0 이면 −x^2 // x^2 on the right, −x^2 on the left
> 양쪽 기울기가 모두 0 → 미분가능 // Both slopes are 0 → differentiable
# 접선의 방정식
+ 접점 (a, f(a)), 기울기 f′(a) → y − f(a) = f′(a)(x − a) // Point (a, f(a)) and slope f′(a) → y − f(a) = f′(a)(x − a)
+ 곡선 밖의 점에서 그을 때는 접점을 (t, f(t))로 놓아요. // From a point off the curve, call the contact point (t, f(t)).
? y = x^2 위의 점 (2, 4)에서의 접선은? // Find the tangent to y = x^2 at (2, 4).
@ gr; -2,4,-4,10; P1,0,0; P4,-4; p2,4
> y′ = 2x → 4 // The slope 2x is 4
> y = 4x − 4
? y = x^3 − 2x 의 접선 중 기울기가 1인 접점은? // Where does y = x^3 − 2x have tangents of slope 1?
> 3x^2 − 2 = 1 → x = ±1
> (1, −1), (−1, 1)
? 점 (0, −4)에서 y = x^2 에 그은 접선은? // Find the tangents from (0, −4) to y = x^2.
@ gr; -4,4,-6,9; P1,0,0; P4,-4; P-4,-4; p0,-4; g2,4; g-2,4
> 접점 (t, t^2): y = 2tx − t^2 // Contact (t, t²): y = 2tx − t²
> −t^2 = −4 → t = ±2
> y = 4x − 4, y = −4x − 4
# 증가, 감소와 극값
+ f′ > 0 이면 증가, f′ < 0 이면 감소. + 에서 − 로 바뀌면 극대, − 에서 + 면 극소예요. // f′ > 0: rising. f′ < 0: falling. + to −: local maximum. − to +: local minimum.
+ f′ = 0 이어도 부호가 바뀌지 않으면 극값이 아니에요. // If f′ = 0 but the sign does not change, there is no extremum.
? f(x) = x^3 − 3x 의 극댓값과 극솟값은? // Find the local extrema of f(x) = x^3 − 3x.
@ gr; -3,3,-5,5; P1,0,-3,0; p-1,2; p1,-2
> 3x^2 − 3 = 0 → x = ±1
> 극대 2 (x = −1), 극소 −2 (x = 1) // Maximum 2 at −1, minimum −2 at 1
? f(x) = x^3 은 x = 0 에서 극값을 가질까요? // Does f(x) = x^3 have an extremum at 0?
@ gr; -2,2,-5,5; P1,0,0,0; p0,0
> 3x^2 은 0의 양쪽에서 모두 양수 // 3x^2 is positive on both sides
> 아니다 // No
? f(x) = x^3 + ax^2 + 3x 가 항상 증가할 a의 범위는? // For which a is f(x) = x^3 + ax^2 + 3x always increasing?
> 3x^2 + 2ax + 3 ≥ 0 이 늘 성립 // 3x^2 + 2ax + 3 ≥ 0 always
> a^2 − 9 ≤ 0
> −3 ≤ a ≤ 3
# 속도와 가속도
+ 위치를 미분하면 속도, 속도를 미분하면 가속도예요. // Differentiate position for velocity, and velocity for acceleration.
+ 속도가 0이 되고 부호가 바뀔 때 방향이 바뀌어요. // The direction changes when the velocity is 0 and changes sign.
? 위치 x = t^3 − 6t^2 + 9t 일 때 t = 2 에서의 속도는? // Position x = t^3 − 6t^2 + 9t. Find the velocity at t = 2.
> v = 3t^2 − 12t + 9
> 12 − 24 + 9 = −3
? 위에서 방향이 바뀌는 때는? // When does it change direction?
@ gr; -0.5,4.5,-5,10; P3,-12,9; p1,0; p3,0
> 3(t − 1)(t − 3) = 0
> t = 1, 3
? 높이 30t − 5t^2 (m)인 공의 가장 높은 곳은? // A ball’s height is 30t − 5t^2 metres. How high does it go?
> 속도 30 − 10t = 0 → t = 3 // Velocity 30 − 10t = 0 → t = 3
> 90 − 45 = 45 (m)`;

  W.h2u6 = `
# 부정적분
+ 미분을 거꾸로 해요. 지수를 1 올리고 그 수로 나눠요. // Undo differentiation: raise the power by 1 and divide by it.
+ 미분하면 사라지는 상수 때문에 C를 꼭 붙여요. // Always add C, for the constant that differentiation removes.
? ∫ (4x^3 + 2) dx 는? // Find ∫ (4x^3 + 2) dx.
> x^4 + 2x + C
? f′(x) = 6x − 1, f(0) = 3 일 때 f(x)는? // f′(x) = 6x − 1 and f(0) = 3. Find f(x).
> 3x^2 − x + C, C = 3
> f(x) = 3x^2 − x + 3
? ∫ (x + 1)(x − 1) dx 는? // Find ∫ (x + 1)(x − 1) dx.
> 먼저 전개: x^2 − 1 // Expand first: x^2 − 1
> {1|3}x^3 − x + C
# 정적분
+ 부정적분에 위 끝과 아래 끝을 넣어 빼요. C는 지워져요. // Put the top and bottom limits into an antiderivative and subtract; C cancels.
+ 위에서 뺀 것이지, 절댓값이 아니에요. 음수가 나와도 괜찮아요. // It is top minus bottom, not an absolute value. A negative answer is fine.
? ∫[0, 2] (3x^2 + 1) dx 는? // Find ∫[0, 2] (3x^2 + 1) dx.
> [x^3 + x]⟨0, 2⟩
> 8 + 2 = 10
? ∫[1, 4] (2x − 5) dx 는? // Find ∫[1, 4] (2x − 5) dx.
> [x^2 − 5x]⟨1, 4⟩
> (16 − 20) − (1 − 5) = 0
? ∫[0, a] 2x dx = 9 일 때 양수 a는? // ∫[0, a] 2x dx = 9 with a > 0. Find a.
> a^2 = 9
> a = 3
# 정적분의 성질
+ 이어지는 구간은 합칠 수 있고, 위아래 끝을 바꾸면 부호가 바뀌어요. // Neighbouring intervals join up; swapping the limits changes the sign.
+ ∫[a, x] f(t) dt 를 x로 미분하면 f(x)로 돌아와요. // Differentiate ∫[a, x] f(t) dt and you are back at f(x).
? ∫[0, 1] x^2 dx + ∫[1, 3] x^2 dx 는? // Find ∫[0, 1] x^2 dx + ∫[1, 3] x^2 dx.
> ∫[0, 3] x^2 dx = 9
? ∫[0, 5] f(x) dx = 8, ∫[0, 2] f(x) dx = 3 일 때 ∫[2, 5] f(x) dx 는? // ∫[0, 5] f(x) dx = 8 and ∫[0, 2] f(x) dx = 3. Find ∫[2, 5] f(x) dx.
@ bar; 2:3; 3:?
> 8 − 3 = 5
? ∫[1, x] f(t) dt = x^3 + ax − 3 일 때 a와 f(x)는? // ∫[1, x] f(t) dt = x^3 + ax − 3. Find a and f(x).
> x = 1 을 넣으면 0: 1 + a − 3 = 0 → a = 2 // At x = 1 it is 0: 1 + a − 3 = 0 → a = 2
> 미분하면 f(x) = 3x^2 + 2 // Differentiate: f(x) = 3x^2 + 2
# 우함수와 기함수
+ −a부터 a까지 적분할 때, 짝수 차수는 2배, 홀수 차수는 0이에요. // From −a to a: even powers double, odd powers give 0.
+ 기함수는 왼쪽과 오른쪽 넓이가 부호만 달라 지워져요. // For odd functions the left and right areas cancel.
? ∫[−2, 2] (x^3 + 3x^2 − x) dx 는? // Find ∫[−2, 2] (x^3 + 3x^2 − x) dx.
> 짝수 차수만: 2∫[0, 2] 3x^2 dx = 16 // Even powers only: 2∫[0, 2] 3x^2 dx = 16
? ∫[−1, 1] (x^5 − 4x^3 + 2x) dx 는? // Find ∫[−1, 1] (x^5 − 4x^3 + 2x) dx.
@ gr; -1.5,1.5,-3,3; D-1,1|P1,0,-4,0,2,0; P1,0,-4,0,2,0
> 모두 홀수 차수 // All odd powers
> 0
? f가 우함수이고 ∫[0, 3] f(x) dx = 7 일 때 ∫[−3, 3] f(x) dx 는? // f is even and ∫[0, 3] f(x) dx = 7. Find ∫[−3, 3] f(x) dx.
> 2 × 7 = 14
# 넓이
+ x축 아래 부분은 적분이 음수로 나오니 부호를 바꿔 더해요. // Below the x-axis the integral is negative, so change its sign before adding.
+ 두 곡선 사이의 넓이는 ∫(위 − 아래)예요. // Between two curves: integrate (upper − lower).
? y = 4 − x^2 과 x축 사이의 넓이는? // Find the area between y = 4 − x^2 and the x-axis.
@ gr; -3,3,-2,5; D-2,2|P-1,0,4; P-1,0,4; p-2,0; p2,0
> 2∫[0, 2] (4 − x^2) dx
> 2(8 − {8|3}) = {32|3}
? y = x^2 과 y = x + 2 사이의 넓이는? // Find the area between y = x^2 and y = x + 2.
@ gr; -3,4,-1,8; D-1,2|P1,2|P1,0,0; P1,2; P1,0,0; p-1,1; p2,4
> ∫[−1, 2] (x + 2 − x^2) dx = {9|2}
? y = x^3 − x 와 x축으로 둘러싸인 넓이는? // Find the area enclosed by y = x^3 − x and the x-axis.
@ gr; -1.7,1.7,-1,1; D-1,1|P1,0,-1,0; P1,0,-1,0
> 왼쪽과 오른쪽이 같은 모양 // Left and right parts match
> 2∫[0, 1] (x − x^3) dx = 2 × {1|4} = {1|2}
# 속도와 거리
+ 속도를 적분하면 위치의 변화, ∣속도∣를 적분하면 움직인 거리예요. // Integrate velocity for the change in position; integrate ∣velocity∣ for the distance.
+ 되돌아오면 위치 변화는 줄지만 거리는 계속 늘어요. // Going back reduces the change in position, but distance keeps growing.
? v = 2t + 1 일 때 t = 0 부터 3까지 움직인 거리는? // v = 2t + 1. How far does it go from t = 0 to 3?
> [t^2 + t]⟨0, 3⟩
> 9 + 3 = 12
? v = 4 − 2t 일 때 t = 0 부터 3까지의 위치의 변화는? // v = 4 − 2t. Find the change in position from t = 0 to 3.
> 12 − 9 = 3
? 위에서 실제로 움직인 거리는? // And the distance actually travelled?
@ gr; -0.5,3.5,-3,5; D0,3|P-2,4; P-2,4
> t = 2 에서 방향이 바뀐다 // It turns round at t = 2
> 앞으로 4, 뒤로 1 // 4 forwards, 1 back
> 4 + 1 = 5`;
})(typeof window !== 'undefined' ? window : globalThis);
