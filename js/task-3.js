/* OCDSB 방식의 여러 부분 과제 (AP, IB 단원). 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT || []).concat(`
@ap1
R 곡선 x^2 + xy + y^2 = 7 을 살펴봅니다. // Consider the curve x^2 + xy + y^2 = 7.
?A 음함수 미분으로 {dy|dx} 를 구하고, (1, 2)에서의 접선의 기울기를 구하세요. // Use implicit differentiation to find {dy|dx}, then the slope of the tangent at (1, 2).
+ 2x + y + xy′ + 2yy′ = 0
+ y′ = −{2x + y|x + 2y}
+ (1, 2): −{4|5}
?T 접선이 수평인 점의 x좌표를 모두 구하세요. // Find the x-coordinate of every point where the tangent is horizontal.
+ 2x + y = 0, y = −2x
+ x^2 − 2x^2 + 4x^2 = 7, 3x^2 = 7
+ x = ±√({7|3}), 이때 x + 2y = −3x ≠ 0 // x = ±√({7|3}), where x + 2y = −3x ≠ 0
?C y^2 을 x로 미분하면 왜 2y가 아니라 2y y′ 인지, 연쇄법칙으로 설명하세요. // Use the chain rule to explain why the derivative of y^2 with respect to x is 2y y′ and not 2y.
+ y는 x에 따라 변하는 함수이다 // y is itself a function of x
+ 바깥 미분 2y에 안쪽 미분 y′ 을 곱한다 // The outer derivative 2y is multiplied by the inner derivative y′
+ 예: y = x^3 이면 y^2 = x^6, 미분은 6x^5 = 2x^3 × 3x^2 // Example: if y = x^3, then y^2 = x^6 and 6x^5 = 2x^3 × 3x^2
@ap2
R 길이 5 m인 사다리가 벽에 기대어 있습니다. 아래쪽 끝이 벽에서 초속 0.5 m로 멀어집니다. // A 5 m ladder leans on a wall. Its foot slides away from the wall at 0.5 m/s.
?A 아래쪽 끝이 벽에서 3 m일 때 위쪽 끝이 내려오는 빠르기를 구하세요. // Find how fast the top is sliding down when the foot is 3 m from the wall.
+ x^2 + y^2 = 25, y = 4
+ 2x x′ + 2y y′ = 0
+ y′ = −{3 × 0.5|4} = −0.375 (m/s), 초속 0.375 m로 내려온다 // y′ = −{3 × 0.5|4} = −0.375 (m/s), so it slides down at 0.375 m/s
?T 두 끝의 빠르기가 같아지는 때 아래쪽 끝은 벽에서 얼마나 떨어져 있나요? 그 뒤에는 어느 쪽이 더 빠른가요? // How far is the foot from the wall when both ends move at the same speed? Which end is faster after that?
+ ∣y′∣ = {x|y} × 0.5 이므로 x = y // ∣y′∣ = {x|y} × 0.5, so x = y
+ 2x^2 = 25, x ≈ 3.54 (m)
+ 그 뒤로는 x > y 라서 위쪽 끝이 더 빠르다 // After that x > y, so the top is faster
?C 한 학생이 미분하기 전에 x = 3 을 먼저 넣었습니다. 왜 안 되는지 설명하세요. // A student substituted x = 3 before differentiating. Explain why this fails.
+ 수를 먼저 넣으면 x가 변하지 않는 것이 된다 // Substituting first treats x as a constant
+ 상수의 미분은 0이라 빠르기가 사라진다 // The derivative of a constant is 0, so the rate disappears
+ 식을 미분한 뒤에 그 순간의 값을 넣는다 // Differentiate the general relation first, then use the values at that instant
@ap3
R 90°C인 커피를 20°C인 방에 두었더니 10분 뒤 55°C가 되었습니다. 식는 빠르기는 방과의 온도 차에 비례합니다. // Coffee at 90°C is left in a 20°C room and is 55°C after 10 minutes. It cools at a rate proportional to its difference from room temperature.
?A 온도 T를 시간 t분의 식으로 쓰고 k를 구하세요. (ln 2 ≈ 0.693) // Write the temperature T as a function of t minutes and find k. (ln 2 ≈ 0.693)
+ T = 20 + 70e^(−kt)
+ 35 = 70e^(−10k)
+ k = {ln 2|10} ≈ 0.069
?T 30°C가 되는 때를 구하고, 10분마다 온도 차가 어떻게 되는지로 답을 확인하세요. (ln 7 ≈ 1.946) // Find when it reaches 30°C. Check your answer by looking at the temperature difference every 10 minutes. (ln 7 ≈ 1.946)
+ 10 = 70e^(−kt)
+ t = {ln 7|k} ≈ 28.1 (분) // t = {ln 7|k} ≈ 28.1 (minutes)
+ 차이는 70, 35, 17.5, 8.75 로 반씩 줄므로 20분과 30분 사이 // The difference halves: 70, 35, 17.5, 8.75, so it is between 20 and 30 minutes
?C 미분방정식만 보고, 커피가 처음에 빨리 식다가 왜 점점 천천히 식는지, 또 20°C 아래로 내려가지 않는지 설명하세요. // Using only the differential equation, explain why the coffee cools fast at first and slowly later, and why it never goes below 20°C.
+ T′ = −k(T − 20) 에서 차이가 클수록 빠르다 // T′ = −k(T − 20): a larger difference means faster cooling
+ 20에 가까워지면 T′ 이 0에 가까워진다 // Near 20 the rate T′ approaches 0
+ T = 20 은 변하지 않는 해이다 // T = 20 is the equilibrium solution
@ap4
R y = √(x), x축, x = 4 로 둘러싸인 영역이 있습니다. // A region is bounded by y = √(x), the x-axis and x = 4.
?A 영역의 넓이와, x축을 둘레로 돌린 입체의 부피를 구하세요. // Find the area of the region and the volume when it is turned about the x-axis.
+ ∫[0, 4] √(x) dx = {16|3}
+ V = π∫[0, 4] x dx
+ V = 8π
?T 평면 x = k 가 이 입체의 부피를 똑같이 둘로 나눕니다. k를 구하고, 왜 2보다 큰지 설명하세요. // The plane x = k cuts the solid into two equal volumes. Find k and explain why it is more than 2.
+ {πk^2|2} = 4π
+ k = 2√(2) ≈ 2.83
+ 오른쪽이 더 굵으므로 자르는 곳이 가운데보다 오른쪽이다 // The solid is thicker on the right, so the cut is right of the middle
?C 원판 방법과 와셔(고리) 방법을 언제 쓰는지, 그림이나 예를 들어 설명하세요. // Explain with a sketch or example when to use the disc method and when to use the washer method.
+ 영역이 회전축에 붙어 있으면 원판 // Disc: the region touches the axis
+ 축과 영역 사이가 비면 와셔 // Washer: there is a gap between the region and the axis
+ 와셔는 π(R^2 − r^2) 이고 π(R − r)^2 이 아니다 // A washer has area π(R^2 − r^2), not π(R − r)^2
@ap5
R 적분 ∫ {1|x(x + 1)} dx 를 여러 구간에서 살펴봅니다. // Study the integral ∫ {1|x(x + 1)} dx over different intervals.
?A 부분분수로 나누어 1부터 3까지의 값을 구하세요. // Use partial fractions to find its value from 1 to 3.
+ {1|x(x + 1)} = {1|x} − {1|x + 1}
+ ln {x|x + 1} 에 넣는다 // Evaluate ln {x|x + 1}
+ ln {3|4} − ln {1|2} = ln {3|2}
?T 1부터 ∞까지의 값을 구하세요. 또 1부터 ∞까지 {1|x^p} 의 적분이 {1|4} 이 되는 p를 구하세요. // Find its value from 1 to ∞. Then find p so that the integral of {1|x^p} from 1 to ∞ equals {1|4}.
+ b → ∞ 이면 ln {b|b + 1} → 0 // As b → ∞, ln {b|b + 1} → 0
+ 값은 ln 2 // The value is ln 2
+ p > 1 일 때 {1|p − 1} = {1|4}, p = 5 // For p > 1, {1|p − 1} = {1|4}, so p = 5
?C 한 학생이 ∫[−1, 1] {1|x^2} dx = −2 라고 계산했습니다. 답이 이상함을 바로 알아채는 방법과 잘못을 설명하세요. // A student found ∫[−1, 1] {1|x^2} dx = −2. Explain how to see at once that this is impossible, and what went wrong.
+ {1|x^2} 은 양수라 적분이 음수일 수 없다 // {1|x^2} is positive, so the integral cannot be negative
+ x = 0 에서 함수가 끝없이 커진다 // The function is unbounded at x = 0
+ 0에서 나누어 극한으로 보면 발산한다 // Split at 0 and use limits: the integral diverges
@ap6
R 공을 찹니다. t초 뒤의 위치는 x = 20t, y = 15t − 5t^2 (m) 입니다. // A ball is kicked. After t seconds its position is x = 20t, y = 15t − 5t^2 metres.
?A 공이 땅에 떨어지는 때와 거리, 처음 빠르기를 구하세요. // Find when and how far away the ball lands, and its starting speed.
+ 5t(3 − t) = 0, t = 3 (초) // 5t(3 − t) = 0, t = 3 (seconds)
+ x = 60 (m)
+ √(20^2 + 15^2) = 25 (m/s)
?T 가장 높은 점을 구하세요. 또 공이 날아가는 동안 아래로 45°를 이루며 움직이는 때가 있는지 조사하세요. // Find the highest point. Then investigate whether the ball ever moves downward at 45° during the flight.
+ 15 − 10t = 0, t = 1.5, 높이 11.25 (m) // 15 − 10t = 0, t = 1.5, height 11.25 (m)
+ {15 − 10t|20} = −1, t = 3.5
+ t = 3 에 이미 떨어졌으므로 없다 // It has already landed at t = 3, so never
?C “두 물체의 길이 만난다”와 “두 물체가 부딪친다”가 어떻게 다른지 매개변수를 써서 설명하세요. // Use parameters to explain the difference between “two paths cross” and “two objects collide.”
+ 부딪치려면 같은 t에서 같은 점에 있어야 한다 // A collision needs the same point at the same t
+ 길이 만나는 것은 서로 다른 때여도 된다 // Paths can cross at different times
+ 부딪침을 확인하려면 x와 y를 같은 t로 비교한다 // To check for a collision, compare x and y using one t
@ap7
R 급수의 수렴과 발산을 판단하려고 합니다. // You are deciding whether series converge.
?A 비율 판정법으로 ∑ (n=1 → ∞) {n|2^n} 이 수렴하는지 정하세요. // Use the ratio test to decide whether ∑ (n=1 → ∞) {n|2^n} converges.
+ 비율 = {n + 1|2n} // Ratio = {n + 1|2n}
+ n → ∞ 이면 {1|2} // As n → ∞ this approaches {1|2}
+ {1|2} < 1 이므로 수렴한다 // {1|2} < 1, so it converges
?T 비교 판정법으로 ∑ (n=1 → ∞) {√(n)|n^2 + 1} 이 수렴함을 보이고, 비율 판정법은 왜 도움이 안 되는지 밝히세요. // Use comparison to show that ∑ (n=1 → ∞) {√(n)|n^2 + 1} converges, and show why the ratio test does not help.
+ {√(n)|n^2 + 1} < {√(n)|n^2} = {1|n^(3/2)}
+ p = {3|2} > 1 이므로 수렴하고, 작은 쪽도 수렴한다 // p = {3|2} > 1 converges, so the smaller series does too
+ 비율의 극한이 1이라 비율 판정법은 결론을 내지 못한다 // The ratio tends to 1, so the ratio test is inconclusive
?C 한 학생이 “항이 0으로 가니까 ∑ {1|n} 은 수렴한다”고 합니다. 항을 묶어서 왜 틀렸는지 설명하세요. // A student says, “The terms go to 0, so ∑ {1|n} converges.” Group the terms to explain why this is wrong.
+ {1|3} + {1|4} > {1|2}
+ 다음 네 항, 여덟 항의 합도 모두 {1|2} 보다 크다 // The next four terms, and the next eight, also add to more than {1|2}
+ {1|2} 을 끝없이 더하므로 발산한다. 항이 0으로 가는 것만으로는 모자라다 // Adding {1|2} forever diverges; terms going to 0 is not enough
@ap8
R 계산기 없이 사인값을 구하려고 테일러 다항식을 씁니다. // You use Taylor polynomials to find sine values without a calculator.
?A sin x의 0에서의 3차 다항식을 쓰고 sin 0.3 을 어림하세요. // Write the degree 3 polynomial for sin x at 0 and estimate sin 0.3.
+ x − {x^3|6}
+ 0.3 − {0.027|6} = 0.3 − 0.0045
+ 0.2955
?T 이 어림의 오차의 한계를 구하세요. 또 sin 1 을 오차 0.001보다 작게 구하려면 0이 아닌 항이 몇 개 필요한가요? // Bound the error of this estimate. How many nonzero terms are needed to find sin 1 with an error less than 0.001?
+ 교대급수이므로 오차 ≤ {0.3^5|120} ≈ 0.00002 // Alternating series: error ≤ {0.3^5|120} ≈ 0.00002
+ {1|5!} = {1|120} 은 0.001보다 크고 {1|7!} = {1|5040} 은 작다 // {1|5!} = {1|120} is more than 0.001, but {1|7!} = {1|5040} is less
+ 3개의 항이면 된다 // Three terms are enough
?C 0에서 만든 다항식이 x = 0.3 에서는 잘 맞는데 x = 6 에서는 왜 나쁜지, 그래프로 설명하고 고칠 방법을 쓰세요. // Use graphs to explain why the polynomial works well at x = 0.3 but badly at x = 6, and suggest a fix.
+ 중심에서 값과 도함수를 맞추었으므로 가까운 곳에서 잘 맞는다 // It matches the value and derivatives at the centre, so it fits nearby
+ 다항식은 끝없이 커지지만 사인은 −1과 1 사이 // The polynomial grows without limit while sine stays between −1 and 1
+ 항을 늘리거나 2π 가까이로 중심을 옮긴다 // Use more terms, or a centre near 2π
@pc1
R 함수의 변화율과 유리함수의 그래프를 다룹니다. // This task is about rates of change and graphs of rational functions.
?A f(x) = x^2 − 4x 의 [1, 5]에서의 평균변화율을 구하고, 뜻을 쓰세요. // Find the average rate of change of f(x) = x^2 − 4x on [1, 5] and say what it means.
+ f(1) = −3,  f(5) = 5
+ {5 − (−3)|5 − 1} = 2
+ 두 점을 잇는 직선의 기울기이다 // It is the slope of the line joining the two points
?T x = 2 에 구멍, 수직점근선 x = −1, 수평점근선 y = 3 을 가지는 유리함수를 하나 만들고, 조건에 맞는지 보이세요. // Create a rational function with a hole at x = 2, vertical asymptote x = −1 and horizontal asymptote y = 3. Show that it fits.
+ 위아래에 x − 2 를 함께 넣는다 // Puts x − 2 in both numerator and denominator
+ 예: {3x(x − 2)|(x + 1)(x − 2)} // For example, {3x(x − 2)|(x + 1)(x − 2)}
+ 차수가 같고 최고차항의 계수의 비가 3임을 확인한다 // Checks equal degrees and leading coefficients in ratio 3
?C 그래프의 구멍과 수직점근선은 둘 다 분모가 0일 때 생깁니다. 어떻게 다른지, 어떻게 가려내는지 설명하세요. // Holes and vertical asymptotes both come from a zero denominator. Explain how they differ and how to tell them apart.
+ 인수가 완전히 약분되면 구멍 // If the factor cancels completely, there is a hole
+ 약분 뒤에도 분모에 남으면 점근선 // If it stays in the denominator, there is an asymptote
+ 구멍 근처의 값은 한 수에 가깝고, 점근선 근처는 끝없이 커진다 // Values near a hole approach a number; near an asymptote they are unbounded
@pc2
R 어떤 앱의 사용자 수(명)를 주마다 적었습니다: 0주 100, 1주 120, 2주 144, 3주 172.8 (모형의 값). // The number of users of an app each week follows this model: week 0: 100, week 1: 120, week 2: 144, week 3: 172.8.
?A 직선 모형과 지수 모형 가운데 어느 쪽이 맞는지 보이고, 식을 쓰세요. // Show whether a linear or an exponential model fits, and write its equation.
+ 차이는 20, 24, 28.8 로 일정하지 않다 // Differences 20, 24, 28.8 are not constant
+ 비는 모두 1.2 // The ratios are all 1.2
+ y = 100 × 1.2^x
?T 처음 두 점으로 만든 직선 모형의 3주째 잔차를 구하세요. 또 지수 모형으로 10주째를 예측하고(1.2^10 ≈ 6.19), 52주째 예측은 왜 믿기 어려운지 쓰세요. // Find the week 3 residual of the line through the first two points. Predict week 10 with the exponential model (1.2^10 ≈ 6.19), and say why a prediction for week 52 is doubtful.
+ 직선은 160, 잔차 = 172.8 − 160 = 12.8 // The line gives 160, so the residual is 172.8 − 160 = 12.8
+ 10주째는 약 619명 // Week 10: about 619 users
+ 자료에서 멀고, 사람 수에는 한계가 있다 // Week 52 is far outside the data, and there is a limit to the number of people
?C 세로축을 로그로 바꾼 세미로그 그래프가 왜 쓸모 있는지, 이 앱의 자료로 설명하세요. // Use the app data to explain why a semi-log graph (log scale on the vertical axis) is useful.
+ 지수 모형은 세미로그 그래프에서 직선이 된다 // An exponential model becomes a straight line
+ 기울기가 log 1.2, 세로절편이 log 100 // The slope is log 1.2 and the vertical intercept is log 100
+ 점이 직선에 가까운지 보면 지수 모형이 맞는지 알 수 있다 // Points near a line show that an exponential model fits
@pc3
R 어느 도시의 낮의 길이는 D = 12 + 3.5 sin ({2π|365}(t − 80)) (시간) 으로 어림합니다. t는 1월 1일을 1로 하는 날짜입니다. // The hours of daylight in a city are modelled by D = 12 + 3.5 sin ({2π|365}(t − 80)), where t is the day of the year.
?A 가장 긴 낮과 가장 짧은 낮의 길이, 그리고 이 함수의 주기를 구하세요. // Find the longest and shortest daylight and the period of the function.
+ 최대 12 + 3.5 = 15.5 (시간) // Longest 12 + 3.5 = 15.5 (hours)
+ 최소 12 − 3.5 = 8.5 (시간) // Shortest 12 − 3.5 = 8.5 (hours)
+ 주기 365일 // Period 365 days
?T 낮이 13.75시간보다 긴 날은 한 해에 며칠쯤인가요? // About how many days a year have more than 13.75 hours of daylight?
+ 3.5 sin θ > 1.75, sin θ > {1|2}
+ {π|6} < θ < {5π|6}, 한 주기의 {1|3} // {π|6} < θ < {5π|6}, which is {1|3} of a cycle
+ 365 ÷ 3 ≈ 122 (일) // 365 ÷ 3 ≈ 122 (days)
?C arcsin의 값은 왜 −{π|2} 와 {π|2} 사이로만 정할까요? 그래프로 설명하고, 방정식 sin x = {1|2} 을 풀 때 조심할 점을 쓰세요. // Why are values of arcsin limited to −{π|2} to {π|2}? Explain with a graph, and say what to watch for when solving sin x = {1|2}.
+ 사인은 같은 값을 여러 번 가지므로 그대로는 역함수가 없다 // Sine repeats its values, so it has no inverse without a restriction
+ 이 구간에서는 −1부터 1까지 한 번씩만 가진다 // On this interval it takes each value from −1 to 1 exactly once
+ arcsin은 {π|6} 하나만 주므로 {5π|6} 와 주기를 더한 해도 찾아야 한다 // arcsin gives only {π|6}; you must also find {5π|6} and add full periods
@pc4
R 레이더 화면은 극좌표를 씁니다. // A radar screen uses polar coordinates.
?A 배가 (2, {π|3})에 있습니다. 직교좌표로 바꾸세요. // A ship is at (2, {π|3}). Convert this to Cartesian coordinates.
+ x = 2 cos {π|3} = 1
+ y = 2 sin {π|3} = √(3)
+ (1, √(3))
?T r = 4 cos θ 가 원임을 보이고 중심과 반지름을 구하세요. 또 이 원이 r = 2 와 만나는 θ를 구하세요. // Show that r = 4 cos θ is a circle and find its centre and radius. Then find the angles where it meets r = 2.
+ r^2 = 4r cos θ, x^2 + y^2 = 4x
+ (x − 2)^2 + y^2 = 4, 중심 (2, 0), 반지름 2 // (x − 2)^2 + y^2 = 4, centre (2, 0), radius 2
+ cos θ = {1|2}, θ = ±{π|3}
?C 직교좌표에서는 한 점의 이름이 하나뿐인데 극좌표에서는 왜 여러 개인지, 점 하나의 이름 세 가지를 들어 설명하세요. // A point has one name in Cartesian coordinates but many in polar coordinates. Explain why, giving three names for one point.
+ 한 바퀴(2π)를 더해도 같은 방향이다 // Adding a full turn, 2π, gives the same direction
+ r을 음수로 하고 π만큼 돌려도 같은 점이다 // A negative r with a turn of π also gives the same point
+ 예: (2, {π|3}), (2, {7π|3}), (−2, {4π|3}) // For example (2, {π|3}), (2, {7π|3}) and (−2, {4π|3})
@pc5
R 로봇 A는 x = 1 + 2t, y = 3 + t (m) 로 움직입니다. t는 초입니다. // Robot A moves by x = 1 + 2t, y = 3 + t metres, where t is in seconds.
?A t = 3 일 때의 위치를 구하고, t를 없애 길의 식을 쓰세요. // Find its position at t = 3, and eliminate t to write the equation of its path.
+ (7, 6)
+ t = y − 3
+ x = 1 + 2(y − 3), y = {x + 5|2}
?T 로봇 B는 x = 9 − 2t, y = 5 로 움직입니다. 두 로봇이 부딪치는지 조사하고, 부딪친다면 B의 처음 위치만 바꾸어 피하게 하세요. // Robot B moves by x = 9 − 2t, y = 5. Investigate whether the robots collide. If they do, change only B’s starting point to avoid it.
+ y: 3 + t = 5, t = 2
+ x: A는 5, B도 5 이므로 t = 2 에 (5, 5)에서 부딪친다 // x: both are 5, so they collide at (5, 5) when t = 2
+ 예: B를 x = 12 − 2t 로 시작하면 t = 2 에 x = 8 이라 피한다 // For example, with x = 12 − 2t, B is at x = 8 when t = 2, so they miss
?C 같은 길을 나타내는 매개변수식이 여러 개일 수 있는 까닭을, 빠르기나 방향이 다른 예로 설명하세요. // Explain why one path can have many parametric equations, using an example with a different speed or direction.
+ 식은 길뿐 아니라 언제 어디에 있는지도 나타낸다 // The equations show when as well as where
+ 예: x = 1 + 4t, y = 3 + 2t 는 같은 길을 2배 빠르게 간다 // For example, x = 1 + 4t, y = 3 + 2t follows the same path twice as fast
+ t를 없애면 같은 식이 된다고 확인한다 // Checks that eliminating t gives the same equation
@st1
R 어느 고등학교의 학생은 9학년 400명, 10학년 300명, 11학년 300명, 12학년 200명입니다. // A high school has 400 students in Grade 9, 300 in Grade 10, 300 in Grade 11 and 200 in Grade 12.
?A 60명을 학년별로 비례해서 뽑는 층화표본을 만드세요. // Plan a proportional stratified sample of 60 students.
+ 전체 1200명, 비율 60 ÷ 1200 = {1|20} // 1200 students in all, so the fraction is 60 ÷ 1200 = {1|20}
+ 20명, 15명, 15명, 10명 // 20, 15, 15 and 10 students
+ 학년마다 무작위로 뽑는다 // Choose at random within each grade
?T “자기 전에 휴대폰을 쓰지 않으면 시험 점수가 오르는가” 를 알아볼 실험을 설계하세요. // Design an experiment to find out whether not using a phone before bed raises test scores.
+ 학생을 무작위로 두 집단에 나눈다 // Assigns students at random to two groups
+ 한 집단만 휴대폰을 쓰지 않고, 다른 조건은 같게 한다 // One group stops using phones while other conditions stay the same
+ 같은 시험으로 평균을 비교한다 // Compares mean scores on the same test
?C 학교 누리집에 올린 설문에 스스로 답한 학생이 80명입니다. 이 결과를 전체 학생의 생각이라고 할 수 있는지 비판하는 글을 쓰세요. // 80 students chose to answer a survey on the school website. Write a critique of using it to describe all students.
+ 스스로 고른 표본이라 의견이 강한 학생이 많다 // It is a voluntary sample, so strong opinions are over-represented
+ 어느 쪽으로 치우칠지 예를 든다 // Gives an example of the likely direction of bias
+ 무작위로 뽑는 더 나은 방법을 제안한다 // Suggests a better method that uses random selection
@st2
R 유권자 400명을 무작위로 뽑았더니 240명이 새 자전거 길에 찬성했습니다. // In a random sample of 400 voters, 240 support a new bike path.
?A 찬성 비율의 95% 신뢰구간을 구하세요. (√(0.0006) ≈ 0.0245) // Find a 95% confidence interval for the proportion in favour. (√(0.0006) ≈ 0.0245)
+ p̂ = 240 ÷ 400 = 0.6
+ 1.96 × √({0.6 × 0.4|400}) ≈ 0.048
+ (0.552, 0.648)
?T 같은 신뢰도에서 오차의 한계를 0.03으로 줄이려면 몇 명을 조사해야 하나요? p̂ = 0.6 을 쓰세요. // How many voters are needed to cut the margin of error to 0.03 at the same confidence level? Use p̂ = 0.6.
+ n = {1.96^2 × 0.24|0.03^2}
+ ≈ 1024.4
+ 올림해서 1025명 // Round up to 1025 voters
?C 한 기자가 “참된 비율이 이 구간에 있을 확률이 95%”라고 썼습니다. 바르게 고쳐 쓰고 까닭을 설명하세요. // A reporter wrote, “There is a 95% probability that the true proportion is in this interval.” Rewrite this correctly and explain why.
+ 참된 비율은 정해진 수이고 변하는 것은 구간이다 // The true proportion is fixed; the interval is what varies
+ 같은 방법을 되풀이하면 구간의 약 95%가 참값을 담는다 // If the method is repeated, about 95% of the intervals contain the true value
+ “95% 신뢰한다” 처럼 바르게 고쳐 쓴다 // Rewrites it with “we are 95% confident”
@st3
R 어떤 동전이 공정한지 의심스러워 200번 던졌더니 앞면이 116번 나왔습니다. // You suspect a coin favours heads. In 200 tosses you get 116 heads.
?A 가설을 세우고 z를 구하세요. (√(0.00125) ≈ 0.0354) // State the hypotheses and find z. (√(0.00125) ≈ 0.0354)
+ H₀: p = 0.5,  Hₐ: p > 0.5
+ p̂ = 116 ÷ 200 = 0.58
+ z = {0.58 − 0.5|0.0354} ≈ 2.26
?T α = 0.05 에서 결론을 쓰세요(기준 1.645). 50번 던져 29번 나왔다면 결론이 같을까요? (√(0.005) ≈ 0.0707) // State the conclusion at α = 0.05 (cut 1.645). Would it be the same for 29 heads in 50 tosses? (√(0.005) ≈ 0.0707)
+ 2.26 > 1.645 이므로 H₀ 을 기각한다 // 2.26 > 1.645, so reject H₀
+ 50번이면 z = 0.08 ÷ 0.0707 ≈ 1.13 // For 50 tosses, z = 0.08 ÷ 0.0707 ≈ 1.13
+ 비율은 같지만 표본이 작아 기각하지 못한다 // The proportion is the same, but the smaller sample is not enough to reject H₀
?C 이 상황에서 제1종 오류와 제2종 오류가 각각 무엇인지, 동전 이야기로 설명하세요. // Explain what a Type I error and a Type II error would mean in this coin story.
+ 제1종: 공정한 동전을 치우쳤다고 하는 것 // Type I: calling a fair coin unfair
+ 제2종: 치우친 동전을 찾아내지 못하는 것 // Type II: failing to detect an unfair coin
+ 제1종 오류의 확률은 α = 0.05 // The probability of a Type I error is α = 0.05
@st4
R 남학생 50명과 여학생 50명에게 온라인 수업이 좋은지 물었습니다. 남학생은 30명, 여학생은 20명이 좋다고 했습니다. // 50 boys and 50 girls were asked whether they like online classes. 30 boys and 20 girls said yes.
?A 두 변수가 관계없을 때의 기대도수를 모두 구하고 χ^2 을 구하세요. // Find all the expected counts if the variables are not related, then find χ^2.
+ 기대도수는 모두 {50 × 50|100} = 25 // Each expected count is {50 × 50|100} = 25
+ 칸마다 {5^2|25} = 1 // Each cell gives {5^2|25} = 1
+ χ^2 = 4
?T α = 0.05 에서 결론을 쓰세요(df 1의 기준 3.84). 비율은 그대로이고 사람 수만 반이라면 어떻게 되나요? // State the conclusion at α = 0.05 (cut 3.84 for df 1). What happens if the proportions stay the same with half as many people?
+ 4 > 3.84 이므로 관계가 있다는 증거가 있다 // 4 > 3.84, so there is evidence of an association
+ 반이면 칸마다 {2.5^2|12.5} = 0.5, χ^2 = 2 // With half, each cell gives {2.5^2|12.5} = 0.5, so χ^2 = 2
+ 2 < 3.84 이므로 기각하지 못한다 // 2 < 3.84, so H₀ is not rejected
?C 결론을 신문에 한 문단으로 쓴다면, 어떤 말은 써도 되고 어떤 말은 쓰면 안 되는지 설명하세요. // If you wrote one paragraph about this for a newspaper, explain what you may and may not claim.
+ 써도 되는 말: 두 변수 사이에 관계가 있다는 증거가 있다 // May claim: there is evidence of an association
+ 안 되는 말: 성별이 원인이다 // May not claim: that sex is the cause
+ 이 학생들을 어떻게 뽑았는지 밝혀야 한다 // Should state how the students were chosen
@st5
R 과자 봉지에 50 g이라고 적혀 있습니다. 25봉지를 재니 평균 52 g, 표준편차 10 g이었습니다. // Bags of chips are labelled 50 g. A sample of 25 bags has mean 52 g and standard deviation 10 g.
?A 표준오차와, H₀: μ = 50 에 대한 t를 구하세요. // Find the standard error, and t for H₀: μ = 50.
+ {10|√(25)} = 2 (g)
+ t = {52 − 50|2} = 1
+ df = 24
?T 95% 신뢰구간을 구하세요(t* = 2.064). 평균과 표준편차가 그대로이고 400봉지였다면 t는 얼마이며 무엇이 달라지나요? // Find the 95% interval (t* = 2.064). If the mean and standard deviation were the same for 400 bags, what would t be, and what would change?
+ 52 ± 2.064 × 2, 약 (47.9, 56.1) // 52 ± 2.064 × 2, about (47.9, 56.1)
+ 400봉지면 표준오차 0.5, t = 4 // With 400 bags the standard error is 0.5 and t = 4
+ 같은 차이 2 g이 이제는 뚜렷한 증거가 된다 // The same 2 g difference is now strong evidence
?C 짝지은 표본과 독립인 두 표본을 어떻게 가려내는지, 예를 하나씩 들어 설명하세요. // Explain how to tell a paired sample from two independent samples. Give one example of each.
+ 짝지은 것: 같은 대상을 두 번 잰다. 예: 수업 앞과 뒤의 점수 // Paired: the same subject is measured twice, such as scores before and after lessons
+ 독립: 서로 관계없는 두 집단. 예: 두 학교의 학생 // Independent: two unrelated groups, such as students at two schools
+ 짝지은 자료는 차이를 구해 한 표본으로 다룬다 // Paired data are treated as one sample of differences
@st6
R 공부 시간 x(시간)과 점수(20점 만점)의 회귀직선은 ŷ = 2.5 + 1.5x 이고 r = 0.8 입니다. 자료의 x는 1부터 9까지입니다. // The regression line for study time x (hours) and mark (out of 20) is ŷ = 2.5 + 1.5x, with r = 0.8. The data have x from 1 to 9.
?A x = 4 일 때의 예측값과, 실제 점수가 10점인 학생의 잔차를 구하세요. // Find the prediction for x = 4, and the residual for a student who actually scored 10.
+ ŷ = 2.5 + 1.5 × 4 = 8.5
+ 잔차 = 10 − 8.5 = 1.5 // Residual = 10 − 8.5 = 1.5
+ 예측보다 1.5점 높다 // The student scored 1.5 above the prediction
?T r^2 을 구해 뜻을 쓰고, x = 20 의 예측으로 이 직선의 한계를 보이세요. // Find r^2 and say what it means. Use the prediction at x = 20 to show a limit of this line.
+ r^2 = 0.64: 점수의 변동 가운데 64%를 설명한다 // r^2 = 0.64: the line explains 64% of the variation in marks
+ x = 20: ŷ = 2.5 + 30 = 32.5
+ 20점을 넘고 자료의 범위 밖이라 믿을 수 없다 // This is over 20 marks and outside the data, so it cannot be trusted
?C 여름에는 아이스크림 판매량과 물놀이 사고가 함께 늘어납니다. 상관관계와 인과관계의 차이를 이 예로 설명하세요. // Ice cream sales and swimming accidents both rise in summer. Use this to explain the difference between correlation and causation.
+ 둘은 함께 변하지만 하나가 다른 하나의 원인은 아니다 // They change together, but neither causes the other
+ 더운 날씨라는 숨은 변수가 둘 다 늘린다 // Hot weather is a hidden variable that raises both
+ 원인을 밝히려면 조건을 조절한 실험이 필요하다 // A controlled experiment is needed to show a cause
@ib1
R 자연수에 대한 추측을 증명하거나 반박합니다. // You will prove or disprove statements about natural numbers.
?A n^2 + n 이 언제나 짝수임을 증명하세요. // Prove that n^2 + n is always even.
+ n^2 + n = n(n + 1)
+ 이웃한 두 자연수 가운데 하나는 짝수이다 // One of two consecutive natural numbers is even
+ 짝수가 든 곱이므로 짝수이다 // A product with an even factor is even
?T “모든 자연수 n에 대해 n^2 + n + 11 은 소수이다” 가 참인지 조사하고 결론을 증명하세요. // Investigate the claim “n^2 + n + 11 is prime for every natural number n.” Prove your conclusion.
+ 작은 n에서 확인한다: 13, 17, 23, 31, … // Tests small n: 13, 17, 23, 31, …
+ n = 10 이면 100 + 10 + 11 = 121 // n = 10 gives 100 + 10 + 11 = 121
+ 121 = 11^2 이므로 거짓이다 // 121 = 11^2, so the claim is false
?C 앞의 아홉 번이 모두 맞았는데도 왜 증명이 아닌지, 반례는 왜 하나로 충분한지 설명하세요. // The claim works for the first nine values. Explain why that is not a proof, and why one counterexample is enough to disprove it.
+ “모든” n을 말하므로 끝없이 많은 경우가 남는다 // The claim is about every n, so infinitely many cases remain
+ 한 번만 틀려도 “모든” 이 거짓이 된다 // One failure makes “every” false
+ 증명에는 문자를 쓴 일반적인 까닭이 필요하다 // A proof needs a general argument that uses letters
@ib2
R 복소평면에서 z = 1 + i 를 살펴봅니다. // Consider z = 1 + i in the complex plane.
?A z의 절댓값과 편각을 구하고, z^8 을 구하세요. // Find the modulus and argument of z, then find z^8.
+ ∣z∣ = √(2), 편각 = {π|4} // ∣z∣ = √(2), argument = {π|4}
+ ∣z^8∣ = 2^4 = 16, 편각 = 2π // ∣z^8∣ = 2^4 = 16, argument = 2π
+ z^8 = 16
?T 방정식 w^3 = 8 의 세 근을 구하고, 세 근을 이은 도형의 이름과 한 변의 길이를 구하세요. // Find the three roots of w^3 = 8. Name the shape they form and find its side length.
+ w = 2, −1 + √(3)i, −1 − √(3)i
+ 반지름 2인 원 위에 120° 간격으로 놓인 정삼각형 // An equilateral triangle: points 120° apart on a circle of radius 2
+ 한 변 = 2√(3) // Side = 2√(3)
?C 복소수에 i를 곱하면 복소평면에서 무슨 일이 생기는지 그림으로 설명하고, i^4 = 1 과 연결하세요. // Use a sketch to explain what multiplying by i does in the complex plane, and connect it with i^4 = 1.
+ 원점을 중심으로 90° 돈다 // It rotates the point 90° about the origin
+ 절댓값은 변하지 않는다 // The modulus does not change
+ 네 번이면 360°를 돌아 제자리이므로 i^4 = 1 // Four turns make 360° and return to the start, so i^4 = 1
@ib3
R 드론 A의 위치는 r = (1, 0, 2) + t(2, 1, 2) (km) 입니다. t는 분입니다. // Drone A has position r = (1, 0, 2) + t(2, 1, 2) km, where t is in minutes.
?A 드론 A의 빠르기와 t = 4 일 때의 위치를 구하세요. // Find the speed of drone A and its position at t = 4.
+ √(2^2 + 1^2 + 2^2) = 3 (km/분) // √(2^2 + 1^2 + 2^2) = 3 (km per minute)
+ (1 + 8, 0 + 4, 2 + 8)
+ (9, 4, 10)
?T 드론 B의 위치는 r = (9, 0, 6) + t(−2, 1, 0) 입니다. 두 드론이 부딪치는지 조사하세요. B가 1분 늦게 떠나면 어떻게 되나요? // Drone B has position r = (9, 0, 6) + t(−2, 1, 0). Investigate whether they collide. What happens if B leaves 1 minute later?
+ x: 1 + 2t = 9 − 2t, t = 2
+ t = 2 에서 둘 다 (5, 2, 6)이므로 부딪친다 // At t = 2 both are at (5, 2, 6), so they collide
+ 1분 늦으면 t = 2 에 B는 (7, 1, 6)이라 부딪치지 않는다 // If B is 1 minute late it is at (7, 1, 6) when t = 2, so they miss
?C 두 직선이 만나는지 알아볼 때는 왜 서로 다른 문자 t와 s를 써야 하는지 설명하세요. // Explain why you need two different letters, t and s, when you check whether two lines meet.
+ 만나는 점에 서로 다른 때에 지날 수 있다 // The two can pass through the meeting point at different times
+ 같은 문자를 쓰면 “부딪침” 만 찾게 된다 // Using one letter finds only collisions
+ 두 식으로 t, s를 구하고 남은 식으로 확인한다 // Solve for t and s with two equations and check with the third
@ib4
R 버스를 기다리는 시간 X(분)의 확률밀도함수는 0 ≤ x ≤ 2 에서 f(x) = kx 이고 그 밖에서는 0입니다. // The waiting time X (minutes) for a shuttle has density f(x) = kx for 0 ≤ x ≤ 2 and 0 elsewhere.
?A k를 구하고, 1분 안에 올 확률을 구하세요. // Find k and the probability that the shuttle comes within 1 minute.
+ ∫[0, 2] kx dx = 2k = 1
+ k = {1|2}
+ ∫[0, 1] {x|2} dx = {1|4}
?T 평균과 중앙값을 구해 비교하고, 그래프의 모양과 연결하세요. // Find and compare the mean and the median, and connect them with the shape of the graph.
+ 평균 = ∫[0, 2] {x^2|2} dx = {4|3} // Mean = ∫[0, 2] {x^2|2} dx = {4|3}
+ 중앙값: {m^2|4} = {1|2}, m = √(2) ≈ 1.41 // Median: {m^2|4} = {1|2}, m = √(2) ≈ 1.41
+ 왼쪽으로 꼬리가 길어 평균이 중앙값보다 작다 // The tail is on the left, so the mean is less than the median
?C P(X = 1) = 0 인데도 1분에 올 수는 있습니다. 이것이 모순이 아닌 까닭을 넓이로 설명하세요. // P(X = 1) = 0, yet the shuttle can come at 1 minute. Use area to explain why this is not a contradiction.
+ 연속확률변수의 확률은 그래프 아래의 넓이이다 // For a continuous variable, probability is area under the graph
+ 한 점의 너비는 0이라 넓이도 0이다 // One point has width 0, so its area is 0
+ 구간으로 물어야 한다. 예: P(0.9 < X < 1.1) // Ask about an interval instead, such as P(0.9 < X < 1.1)
@ib5
R 탱크 속 소금의 양 y(kg)는 y′ + 2y = 6 을 따르고 처음에는 y(0) = 0 입니다. t는 시간입니다. // The mass of salt y (kg) in a tank satisfies y′ + 2y = 6 with y(0) = 0, where t is in hours.
?A 적분인자를 써서 y를 구하세요. // Use an integrating factor to find y.
+ 적분인자 e^(2t) // Integrating factor e^(2t)
+ (e^(2t) y)′ = 6e^(2t), e^(2t) y = 3e^(2t) + C
+ C = −3, y = 3 − 3e^(−2t)
?T 소금이 마지막 양의 90%가 되는 때를 구하세요. (ln 10 ≈ 2.303) 처음에 y(0) = 5 였다면 그래프가 어떻게 달라지나요? // Find when the salt reaches 90% of its final amount. (ln 10 ≈ 2.303) How would the graph change if y(0) = 5?
+ 마지막 양은 3, 0.9 × 3 = 2.7 // The final amount is 3, and 0.9 × 3 = 2.7
+ e^(−2t) = 0.1, t = {ln 10|2} ≈ 1.15 (시간) // e^(−2t) = 0.1, t = {ln 10|2} ≈ 1.15 (hours)
+ y(0) = 5 이면 5에서 3으로 줄어든다 // With y(0) = 5 it falls from 5 toward 3
?C 1계 미분방정식을 보고 변수분리, 동차형, 적분인자 가운데 무엇을 쓸지 정하는 순서를 예와 함께 쓰세요. // Write a guide, with examples, for choosing between separation of variables, the homogeneous substitution and an integrating factor.
+ x와 y를 양쪽으로 나눌 수 있으면 변수분리. 예: y′ = xy // Separable if x and y split to two sides, such as y′ = xy
+ y′ 이 {y|x} 만의 식이면 y = vx. 예: y′ = 1 + {y|x} // If y′ depends only on {y|x}, let y = vx, such as y′ = 1 + {y|x}
+ y′ + P(x)y = Q(x) 꼴이면 적분인자 // For y′ + P(x)y = Q(x), use an integrating factor
@ib6
R 자동차를 사려고 12 000달러를 한 달에 0.5%의 이자로 빌립니다. // You borrow $12 000 for a car at 0.5% interest per month.
?A 36번에 나누어 갚을 때 한 달에 내는 돈을 구하세요. (1.005^(−36) ≈ 0.8356) // Find the monthly payment for 36 payments. (1.005^(−36) ≈ 0.8356)
+ 12000 = R × {1 − 1.005^(−36)|0.005}
+ R = {12000 × 0.005|1 − 0.8356} = {60|0.1644}
+ ≈ 365 (달러) // ≈ 365 (dollars)
?T 60번에 나누면 한 달에 231.99달러입니다. 36번일 때(365.06달러)와 이자의 합을 비교하세요. // With 60 payments the monthly payment is $231.99. Compare the total interest with 36 payments of $365.06.
+ 36번: 365.06 × 36 − 12000 ≈ 1142 (달러) // 36 payments: 365.06 × 36 − 12000 ≈ 1142 (dollars)
+ 60번: 231.99 × 60 − 12000 ≈ 1919 (달러) // 60 payments: 231.99 × 60 − 12000 ≈ 1919 (dollars)
+ 60번이 약 777달러 더 든다 // 60 payments cost about $777 more
?C 한 달에 300달러까지 낼 수 있는 친구에게 어떻게 하면 좋을지, 장단점을 들어 조언하는 글을 쓰세요. // A friend can pay at most $300 a month. Write advice, with advantages and disadvantages, about what to do.
+ 36번은 한 달에 365달러라 낼 수 없다 // 36 payments of $365 are not affordable
+ 60번은 낼 수 있지만 이자가 더 많다 // 60 payments are affordable but cost more interest
+ 더 나은 길을 하나 든다. 예: 300달러씩 내서 일찍 끝내기, 적게 빌리기 // Suggests an improvement, such as paying $300 to finish sooner or borrowing less
@ib7
R 도시의 세 소방서가 A(0, 0), B(8, 0), C(4, 8)에 있습니다. 눈금 하나는 1 km입니다. // A city has fire stations at A(0, 0), B(8, 0) and C(4, 8). One unit is 1 km.
~ gr; -2,10,-1,9; p0,0,A; p8,0,B; p4,8,C
?A A와 B의 경계, A와 C의 경계가 되는 직선의 식을 구하세요. // Find the equations of the Voronoi edge between A and B and the edge between A and C.
+ A와 B: x = 4 // A and B: x = 4
+ AC의 중점 (2, 4), 기울기 2 // AC has midpoint (2, 4) and slope 2
+ y − 4 = −{1|2}(x − 2), y = −{1|2}x + 5
?T 세 소방서에서 가장 먼 곳(세 경계가 만나는 점)을 구하고, 거리를 확인하세요. 새 소방서는 왜 그곳이 좋을까요? // Find the point where the three edges meet and check its distance from each station. Why is it a good place for a new station?
+ x = 4, y = −2 + 5 = 3, 곧 (4, 3) // x = 4, y = −2 + 5 = 3, so (4, 3)
+ A까지 √(16 + 9) = 5, B까지 5, C까지 8 − 3 = 5 // Distances: A √(16 + 9) = 5, B 5, C 8 − 3 = 5
+ 세 곳 사이에서 도움이 가장 늦게 오는 곳이다 // Between the stations, help takes longest to reach this point
?C 보로노이 그림의 “칸” 이 무엇을 뜻하는지 시민에게 설명하고, 이 모형이 놓치는 것을 하나 쓰세요. // Explain to the public what a cell in a Voronoi diagram means, and give one thing this model ignores.
+ 칸 안의 모든 점은 그 소방서가 가장 가깝다 // Every point in a cell is closest to that station
+ 경계 위의 점은 두 소방서까지의 거리가 같다 // Points on an edge are the same distance from two stations
+ 길이나 강, 교통처럼 곧은 거리가 아닌 것을 놓친다 // It ignores roads, rivers or traffic, since it uses straight-line distance
@ib8
R 주사위를 120번 던져 1부터 6까지 15, 25, 18, 22, 24, 16번 나왔습니다. // A die is rolled 120 times. The faces 1 to 6 appear 15, 25, 18, 22, 24 and 16 times.
?A 공정한 주사위의 기대도수를 쓰고 χ^2 을 구하세요. // Give the expected counts for a fair die and find χ^2.
+ 기대도수는 120 ÷ 6 = 20 // Expected counts: 120 ÷ 6 = 20
+ (25 + 25 + 4 + 4 + 16 + 16) ÷ 20
+ 90 ÷ 20 = 4.5
?T 5% 수준에서 결론을 쓰세요(df 5의 기준 11.07). 1200번 던져 모든 도수가 10배였다면 결론이 어떻게 바뀌나요? // State the conclusion at the 5% level (cut 11.07 for df 5). How would it change if there were 1200 rolls and every count were 10 times as large?
+ 4.5 < 11.07 이므로 공정하다는 가설을 기각하지 못한다 // 4.5 < 11.07, so fairness is not rejected
+ 10배면 χ^2 도 10배인 45 // With 10 times the data, χ^2 is 10 times as large: 45
+ 45 > 11.07 이므로 기각한다. 큰 표본은 작은 치우침도 드러낸다 // 45 > 11.07, so reject; a large sample reveals a small bias
?C 피어슨 상관계수와 스피어만 순위상관계수를 언제 쓰는지, 알맞은 예를 들어 비교하세요. // Compare when to use Pearson’s correlation coefficient and Spearman’s rank correlation. Give a fitting example of each.
+ 피어슨은 직선 관계의 세기를 잰다 // Pearson measures the strength of a linear relationship
+ 스피어만은 순위만 써서 함께 오르내리는지 본다 // Spearman uses only ranks and checks whether both rise together
+ 휘어진 관계나 튀는 값, 심사 순위에는 스피어만이 알맞다 // Spearman suits curved patterns, outliers or judges’ rankings
@ib9
R 자전거 대여소가 A와 B 두 곳 있습니다. 날마다 A의 10%가 B로, B의 20%가 A로 옮겨집니다. 처음에는 반씩 있습니다. // A bike-share has two stations, A and B. Each day 10% of the bikes at A move to B, and 20% of those at B move to A. At first, half of the bikes are at each.
?A 추이행렬을 쓰고 하루 뒤의 비율을 구하세요. // Write the transition matrix and find the proportions after one day.
+ T = ⟦0.9,0.2;0.1,0.8⟧
+ A: 0.9 × 0.5 + 0.2 × 0.5 = 0.55
+ B: 0.1 × 0.5 + 0.8 × 0.5 = 0.45
?T 오래 지났을 때의 비율을 구하세요. 자전거가 300대라면 A에 자리를 적어도 몇 개 두어야 하나요? // Find the long-term proportions. With 300 bikes, about how many spaces does A need?
+ 0.1a = 0.2b,  a + b = 1
+ a = {2|3}, b = {1|3}
+ 300 × {2|3} = 200 (개) // 300 × {2|3} = 200 (spaces)
?C 버스 정류장에 오는 사람의 수를 푸아송 분포로 나타내려면 어떤 조건이 필요한지, 맞지 않는 경우와 함께 설명하세요. // Explain what conditions are needed to model arrivals at a bus stop with a Poisson distribution, and give a case where they fail.
+ 서로 독립으로 온다 // Arrivals are independent
+ 평균 비율이 일정하다 // The average rate is constant
+ 맞지 않는 예: 학교가 끝나 한꺼번에 몰려온다 // A case that fails: students arriving together when school ends
@ib10
R 행렬 M = ⟦3,1;0,2⟧ 이 평면의 점을 옮깁니다. // The matrix M = ⟦3,1;0,2⟧ moves points of the plane.
?A 고윳값과 고유벡터를 구하세요. // Find the eigenvalues and eigenvectors.
+ (3 − λ)(2 − λ) = 0, λ = 3, 2
+ λ = 3: (1, 0)
+ λ = 2: x + y = 0, (1, −1)
?T v = (2, −1) 을 고유벡터의 합으로 쓰고 M^n v 를 구하세요. n이 커지면 어느 방향에 가까워지나요? // Write v = (2, −1) as a sum of eigenvectors and find M^n v. Which direction does it approach as n grows?
+ (2, −1) = (1, 0) + (1, −1)
+ M^n v = 3^n (1, 0) + 2^n (1, −1)
+ 3^n 이 훨씬 빨리 커지므로 (1, 0) 방향 // 3^n grows much faster, so it approaches the direction of (1, 0)
?C 고유벡터가 무엇인지, 다른 벡터와 비교해 그림으로 설명하세요. // Use a sketch to explain what an eigenvector is, compared with other vectors.
+ 보통 벡터는 M을 곱하면 방향이 바뀐다 // Multiplying by M changes the direction of most vectors
+ 고유벡터는 같은 직선 위에 그대로 있다 // An eigenvector stays on the same line
+ 길이가 고윳값 배가 된다 // Its length is multiplied by the eigenvalue
@ib11
R 우체부가 다니는 길의 길이(km)입니다: AB = 3, BC = 4, CD = 5, DA = 6, AC = 2 // The streets on a mail route have these lengths in km: AB = 3, BC = 4, CD = 5, DA = 6, AC = 2
?A 크루스칼 방법으로 최소 신장 나무와 그 길이를 구하세요. // Use Kruskal’s algorithm to find the minimum spanning tree and its length.
+ AC = 2, AB = 3 을 고른다 // Choose AC = 2 and AB = 3
+ BC = 4 는 고리를 만들어 빼고, CD = 5 를 고른다 // Skip BC = 4 because it makes a cycle; choose CD = 5
+ 2 + 3 + 5 = 10 (km)
?T 우체부는 모든 길을 적어도 한 번 지나 처음 자리로 돌아와야 합니다. 가장 짧은 길이를 구하세요. // The mail carrier must use every street at least once and return to the start. Find the shortest length.
+ 차수: A 3, B 2, C 3, D 2, 홀수인 꼭짓점은 A와 C // Degrees: A 3, B 2, C 3, D 2, so A and C are odd
+ A와 C를 잇는 가장 짧은 길 2 km를 한 번 더 간다 // Repeat the shortest route from A to C, 2 km
+ 20 + 2 = 22 (km)
?C 우체부 문제와 여행하는 외판원 문제가 어떻게 다른지, 생활 속의 예로 설명하세요. // Explain how this mail carrier problem differs from the travelling salesman problem. Use everyday examples.
+ 우체부는 모든 변(길)을 지나야 한다 // The mail carrier must cover every edge (street)
+ 외판원은 모든 꼭짓점(장소)을 들러야 한다 // The salesman must visit every vertex (place)
+ 알맞은 예: 눈 치우는 차, 택배 배달 // Fitting examples: a snowplough and a parcel delivery van
`);
