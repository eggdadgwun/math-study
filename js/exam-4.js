/* 시험 전용 문제 (AP, IB 단원). 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT || []).concat(`
@ap1
A 곡선 x^2 + xy + y^2 = 3 위의 점 (1, 1)에서 접선의 식을 구하세요. // Find the tangent line to x^2 + xy + y^2 = 3 at (1, 1).
+ 2x + y + x y′ + 2y y′ = 0
+ 3 + 3y′ = 0, y′ = −1
+ y − 1 = −(x − 1), y = −x + 2
A y = arctan 2x 를 미분하고, x = {1|2} 에서의 접점과 기울기를 구하세요. // Differentiate y = arctan 2x, then find the point and the slope at x = {1|2}.
+ y′ = {2|1 + 4x^2}
+ x = {1|2}: 기울기 {2|1 + 1} = 1 // x = {1|2}: slope {2|1 + 1} = 1
+ arctan 1 = {π|4}, 접점 ({1|2}, {π|4}) // arctan 1 = {π|4}, so the point is ({1|2}, {π|4})
T 곡선 x^2 − xy + y^2 = 12 위에서 접선이 수평인 점을 모두 구하세요. // Find every point on x^2 − xy + y^2 = 12 where the tangent is horizontal.
+ 2x − y − x y′ + 2y y′ = 0
+ y′ = 0 이면 y = 2x // y′ = 0 gives y = 2x
+ x^2 − 2x^2 + 4x^2 = 3x^2 = 12, x = ±2
+ (2, 4), (−2, −4). 두 점에서 2y − x ≠ 0 // (2, 4) and (−2, −4), where 2y − x ≠ 0
@ap2
A 길이 10 m인 사다리가 벽에 기대어 있습니다. 아래 끝이 초속 1 m로 벽에서 멀어질 때, 아래 끝이 벽에서 6 m 떨어진 순간 위 끝이 내려오는 속력을 구하세요. // A 10 m ladder leans on a wall. Its foot slides away at 1 m/s. How fast is the top sliding down when the foot is 6 m from the wall?
+ x^2 + y^2 = 100, x = 6 이면 y = 8 // x^2 + y^2 = 100, so y = 8 when x = 6
+ 2x x′ + 2y y′ = 0
+ 6 × 1 + 8y′ = 0, y′ = −{3|4}
+ 초속 {3|4} m로 내려온다 // It slides down at {3|4} m/s
A lim (x→0) {e^x − 1 − x|x^2} 의 값을 구하세요. // Evaluate lim (x→0) {e^x − 1 − x|x^2}.
+ {0|0} 꼴이므로 로피탈 정리: {e^x − 1|2x} // The form is {0|0}, so use L’Hôpital: {e^x − 1|2x}
+ 다시 {0|0} 꼴: {e^x|2} // Still {0|0}: {e^x|2}
+ {1|2}
T 위쪽 반지름 4 cm, 깊이 12 cm인 원뿔 모양 컵에 물을 1초에 2π cm³씩 넣습니다. 물의 깊이가 6 cm인 순간 깊이가 늘어나는 속력을 구하세요. // Water enters a conical cup (top radius 4 cm, depth 12 cm) at 2π cm³ per second. How fast is the depth rising when the water is 6 cm deep?
+ 닮음으로 r = {h|3} // Similar triangles: r = {h|3}
+ V = {1|3}πr^2 h = {πh^3|27}
+ V′ = {πh^2|9} × h′
+ 2π = {36π|9} h′ = 4π h′
+ h′ = {1|2} (cm/s)
@ap3
A 미분방정식 y′ = 2xy, y(0) = 3 을 푸세요. // Solve y′ = 2xy with y(0) = 3.
+ {1|y} dy = 2x dx
+ ln∣y∣ = x^2 + C
+ y(0) = 3 이므로 y = 3e^(x^2) // y(0) = 3, so y = 3e^(x^2)
A y′ = x + y, y(0) = 1 입니다. 오일러 방법으로 간격 0.5를 써서 y(1)을 어림하세요. // Given y′ = x + y and y(0) = 1, use Euler’s method with step 0.5 to estimate y(1).
+ x = 0: 기울기 0 + 1 = 1, y(0.5) ≈ 1 + 0.5 × 1 = 1.5 // x = 0: slope 0 + 1 = 1, y(0.5) ≈ 1 + 0.5 × 1 = 1.5
+ x = 0.5: 기울기 0.5 + 1.5 = 2 // x = 0.5: slope 0.5 + 1.5 = 2
+ y(1) ≈ 1.5 + 0.5 × 2 = 2.5
T 90°C 국이 20°C 방에서 10분 뒤 60°C가 되었습니다. 식는 속력은 방 온도와의 차에 비례합니다. 20분 뒤의 온도를 구하세요. // Soup at 90°C cools to 60°C in 10 minutes in a 20°C room. It cools at a rate proportional to the difference from room temperature. Find its temperature after 20 minutes.
+ T − 20 = 70e^(kt)
+ 40 = 70e^(10k), e^(10k) = {4|7}
+ 20분 뒤: 70 × ({4|7})^2 = {160|7} // After 20 minutes: 70 × ({4|7})^2 = {160|7}
+ T = 20 + {160|7} ≈ 42.9 (°C)
@ap4
A f(x) = x^2 의 구간 [0, 3]에서의 평균값을 구하고, f(c)가 평균값과 같은 c를 구하세요. // Find the average value of f(x) = x^2 on [0, 3], and the c where f(c) equals it.
+ {1|3} ∫[0, 3] x^2 dx
+ {1|3} × 9 = 3
+ c^2 = 3, c = √(3)
A y = x 와 y = x^2 으로 둘러싸인 부분을 x축 둘레로 돌린 입체의 부피를 구하세요. // The region between y = x and y = x^2 is turned about the x-axis. Find the volume.
+ x = 0, 1 에서 만나고 바깥 반지름 x, 안쪽 반지름 x^2 // They meet at x = 0 and 1; outer radius x, inner radius x^2
+ π ∫[0, 1] (x^2 − x^4) dx
+ π({1|3} − {1|5}) = {2|15}π
T 밑면이 원 x^2 + y^2 = 9 의 안쪽이고, x축에 수직인 단면이 모두 정사각형인 입체의 부피를 구하세요. // A solid has the disc x^2 + y^2 = 9 as its base. Every cross-section perpendicular to the x-axis is a square. Find its volume.
+ 정사각형의 한 변 = 2√(9 − x^2) // Side of the square = 2√(9 − x^2)
+ 넓이 = 4(9 − x^2) // Area = 4(9 − x^2)
+ ∫[−3, 3] 4(9 − x^2) dx
+ 4 × (54 − 18) = 144
@ap5
A 부정적분 ∫ {5x + 1|(x − 1)(x + 2)} dx 를 구하세요. // Find ∫ {5x + 1|(x − 1)(x + 2)} dx.
+ 5x + 1 = A(x + 2) + B(x − 1)
+ x = 1: A = 2,  x = −2: B = 3
+ 2 ln∣x − 1∣ + 3 ln∣x + 2∣ + C
A 이상적분 ∫[1, ∞] {1|x^3} dx 가 수렴하는지 판단하고 값을 구하세요. // Decide whether ∫[1, ∞] {1|x^3} dx converges, and find its value.
+ lim (b→∞) ∫[1, b] {1|x^3} dx
+ {1|2} − {1|2b^2}
+ b→∞ 이면 {1|2} 로 수렴한다 // As b→∞ it converges to {1|2}
T 이상적분 ∫[0, ∞] {1|(x + 1)(x + 2)} dx 의 값을 구하세요. // Evaluate the improper integral ∫[0, ∞] {1|(x + 1)(x + 2)} dx.
+ {1|x + 1} − {1|x + 2}
+ ∫[0, b] 의 값 = ln {b + 1|b + 2} − ln {1|2} // Up to b: ln {b + 1|b + 2} − ln {1|2}
+ b→∞ 이면 ln {b + 1|b + 2} → ln 1 = 0 // As b→∞, ln {b + 1|b + 2} → ln 1 = 0
+ 답은 ln 2 // The value is ln 2
@ap6
A 곡선 x = t^2, y = t^3 − 3t 에서 접선이 수평인 점을 모두 구하세요. // For x = t^2, y = t^3 − 3t, find every point with a horizontal tangent.
+ {dy|dx} = {3t^2 − 3|2t}
+ 3t^2 − 3 = 0, t = ±1
+ t = 1: (1, −2),  t = −1: (1, 2)
A 극곡선 r = 1 + cos θ 로 둘러싸인 넓이를 구하세요. // Find the area enclosed by the polar curve r = 1 + cos θ.
+ {1|2} ∫[0, 2π] (1 + cos θ)^2 dθ
+ (1 + cos θ)^2 = 1 + 2 cos θ + cos^2 θ 의 적분은 2π + 0 + π = 3π // (1 + cos θ)^2 = 1 + 2 cos θ + cos^2 θ integrates to 2π + 0 + π = 3π
+ {1|2} × 3π = {3|2}π
T 곡선 x = 3t^2, y = 2t^3 (0 ≤ t ≤ 1) 의 길이를 구하세요. // Find the length of the curve x = 3t^2, y = 2t^3 for 0 ≤ t ≤ 1.
+ x′ = 6t, y′ = 6t^2
+ √(36t^2 + 36t^4) = 6t√(1 + t^2)
+ u = 1 + t^2 으로 놓으면 3 ∫[1, 2] √(u) du // Let u = 1 + t^2: 3 ∫[1, 2] √(u) du
+ 2(2√(2) − 1) = 4√(2) − 2
@ap7
A 급수 ∑ {n|n^3 + 1} (n = 1부터) 이 수렴하는지 판정하세요. 쓴 판정법을 밝히세요. // Decide whether ∑ {n|n^3 + 1} (from n = 1) converges. Name the test you use.
+ {n|n^3 + 1} < {n|n^3} = {1|n^2}
+ ∑ {1|n^2} 은 p = 2 > 1 인 p-급수이므로 수렴 // ∑ {1|n^2} is a p-series with p = 2 > 1, so it converges
+ 비교 판정법에 따라 수렴한다 // By the comparison test, the series converges
A 멱급수 ∑ {(x − 2)^n|n × 3^n} (n = 1부터) 의 수렴 구간을 구하세요. // Find the interval of convergence of ∑ {(x − 2)^n|n × 3^n} (from n = 1).
+ 비판정법: {∣x − 2∣|3} < 1, −1 < x < 5 // Ratio test: {∣x − 2∣|3} < 1, so −1 < x < 5
+ x = 5: ∑ {1|n} 이므로 발산 // x = 5: ∑ {1|n} diverges
+ x = −1: 교대급수이므로 수렴 // x = −1: alternating, so it converges
+ −1 ≤ x < 5
T 급수 ∑ {(−1)^n|√(n)} (n = 1부터) 이 절대수렴, 조건수렴, 발산 가운데 무엇인지 밝히고, 99번째 항까지 더한 값의 오차가 얼마를 넘지 않는지 구하세요. // Is ∑ {(−1)^n|√(n)} (from n = 1) absolutely convergent, conditionally convergent or divergent? Bound the error after adding 99 terms.
+ {1|√(n)} 이 줄어들며 0으로 가므로 교대급수 판정법으로 수렴 // {1|√(n)} decreases to 0, so it converges by the alternating series test
+ 절댓값의 급수는 p = {1|2} 인 p-급수이므로 발산 // The series of absolute values is a p-series with p = {1|2}, so it diverges
+ 조건수렴 // Conditionally convergent
+ 오차 ≤ 100번째 항의 크기 = {1|√(100)} = 0.1 // Error ≤ size of the 100th term = {1|√(100)} = 0.1
@ap8
A e^(2x) 의 x = 0 에서의 3차 테일러 다항식을 구하세요. // Find the third-degree Taylor polynomial of e^(2x) at x = 0.
+ e^u ≈ 1 + u + {u^2|2} + {u^3|6}
+ u = 2x 를 넣는다 // Substitute u = 2x
+ 1 + 2x + 2x^2 + {4|3}x^3
A cos x ≈ 1 − {x^2|2} 를 써서 cos 0.2 를 어림하고, 오차가 0.0001보다 작음을 보이세요. // Use cos x ≈ 1 − {x^2|2} to estimate cos 0.2, and show that the error is less than 0.0001.
+ 1 − {0.04|2} = 0.98
+ 교대급수이므로 오차 ≤ 다음 항 {0.2^4|24} // Alternating series: error ≤ the next term {0.2^4|24}
+ {0.0016|24} ≈ 0.00007 < 0.0001
T ∫[0, 1] sin(x^2) dx 를 급수의 처음 두 항으로 어림하고, 오차가 0.001보다 작음을 보이세요. // Estimate ∫[0, 1] sin(x^2) dx with the first two terms of a series, and show that the error is less than 0.001.
+ sin(x^2) = x^2 − {x^6|6} + {x^10|120} − …
+ {1|3} − {1|42}
+ {1|3} − {1|42} = {13|42} ≈ 0.310
+ 오차 ≤ {1|11 × 120} = {1|1320} < 0.001 // Error ≤ {1|11 × 120} = {1|1320} < 0.001
@pc1
A 유리함수 y = {x^2 − x − 6|x^2 − 9} 의 구멍, 수직점근선, 수평점근선을 구하세요. // For y = {x^2 − x − 6|x^2 − 9}, find the hole, the vertical asymptote and the horizontal asymptote.
+ {(x − 3)(x + 2)|(x − 3)(x + 3)}
+ x = 3 에서 구멍, 높이 {3 + 2|3 + 3} = {5|6} // Hole at x = 3, height {3 + 2|3 + 3} = {5|6}
+ 수직점근선 x = −3 // Vertical asymptote x = −3
+ 수평점근선 y = 1 // Horizontal asymptote y = 1
A 삼차함수가 x = −1 에서 x축에 접하고 x = 2 에서 x축을 지나며 (0, 4)를 지납니다. 식을 구하고 양 끝의 모습을 쓰세요. // A cubic touches the x-axis at x = −1, crosses it at x = 2 and passes through (0, 4). Find its equation and describe its end behaviour.
+ y = a(x + 1)^2 (x − 2)
+ 4 = −2a, a = −2
+ y = −2(x + 1)^2 (x − 2). 왼쪽 끝은 위로, 오른쪽 끝은 아래로 // y = −2(x + 1)^2 (x − 2). Up on the left, down on the right
T 부등식 {(x − 1)(x + 2)^2|x − 4} ≥ 0 을 부호표로 푸세요. // Solve {(x − 1)(x + 2)^2|x − 4} ≥ 0 with a sign chart.
+ 부호가 바뀔 수 있는 곳: x = −2, 1, 4 // Critical values: x = −2, 1, 4
+ (x + 2)^2 ≥ 0 이므로 x = −2 에서는 부호가 바뀌지 않는다 // (x + 2)^2 ≥ 0, so the sign does not change at x = −2
+ x < 1 에서 +, 1 < x < 4 에서 −, x > 4 에서 + // Positive for x < 1, negative for 1 < x < 4, positive for x > 4
+ x ≤ 1 또는 x > 4 (x = 4 는 분모가 0) // x ≤ 1 or x > 4 (x = 4 makes the bottom 0)
@pc2
A 지수함수 f(x) = ab^x 의 그래프가 (0, 5), (3, 40)을 지납니다. f(x)와 f(5)를 구하세요. // The exponential function f(x) = ab^x passes through (0, 5) and (3, 40). Find f(x) and f(5).
+ a = 5
+ 5b^3 = 40, b^3 = 8, b = 2
+ f(x) = 5 × 2^x,  f(5) = 160
A 모형 ŷ = 2x + 3 을 자료 (1, 6), (2, 6), (3, 10)에 맞추어 보았습니다. 잔차 세 개와 잔차의 제곱의 합을 구하세요. // The model ŷ = 2x + 3 is tested on the data (1, 6), (2, 6), (3, 10). Find the three residuals and the sum of their squares.
+ 예측값 5, 7, 9 // Predicted values 5, 7, 9
+ 잔차 6 − 5 = 1,  6 − 7 = −1,  10 − 9 = 1 // Residuals 6 − 5 = 1, 6 − 7 = −1, 10 − 9 = 1
+ 1 + 1 + 1 = 3
T 세미로그 그래프에서 자료가 직선 log y = 0.3x + 1 을 따릅니다. y를 x의 지수함수로 쓰고, 10^(0.3) ≈ 2 를 써서 y가 1280이 되는 x를 어림하세요. // On a semi-log plot the data follow the line log y = 0.3x + 1. Write y as an exponential function of x, and use 10^(0.3) ≈ 2 to estimate when y reaches 1280.
+ y = 10^(0.3x + 1) = 10 × 10^(0.3x)
+ y ≈ 10 × 2^x
+ 2^x = 128
+ x ≈ 7
@pc3
A sin(arctan {3|4}) 의 값을 직각삼각형을 써서 구하세요. // Use a right triangle to find sin(arctan {3|4}).
~ rt; 4; 3; ?; θ
+ tan θ = {3|4}: 대변 3, 밑변 4 // tan θ = {3|4}: opposite 3, adjacent 4
+ 빗변 = √(3^2 + 4^2) = 5 // Hypotenuse = √(3^2 + 4^2) = 5
+ sin θ = {3|5}
A 0 ≤ x < 2π 일 때 2 cos^2 x − cos x = 0 을 푸세요. // Solve 2 cos^2 x − cos x = 0 for 0 ≤ x < 2π.
+ cos x (2 cos x − 1) = 0
+ cos x = 0: x = {π|2}, {3π|2}
+ cos x = {1|2}: x = {π|3}, {5π|3}
T 0 ≤ x < 2π 일 때 sin 2x = cos x 를 푸세요. 양변을 cos x로 나누면 안 되는 까닭도 쓰세요. // Solve sin 2x = cos x for 0 ≤ x < 2π. Explain why you must not divide both sides by cos x.
+ 2 sin x cos x − cos x = 0
+ cos x (2 sin x − 1) = 0
+ cos x = 0: x = {π|2}, {3π|2}
+ sin x = {1|2}: x = {π|6}, {5π|6}
+ 나누면 cos x = 0 인 해 두 개를 잃는다 // Dividing would lose the two solutions with cos x = 0
@pc4
A 극좌표 (4, {5π|6})을 직교좌표로 바꾸고, r이 음수인 다른 극좌표로도 나타내세요. // Convert the polar point (4, {5π|6}) to Cartesian form, and write it as a polar point with negative r.
+ x = 4 cos {5π|6} = −2√(3)
+ y = 4 sin {5π|6} = 2
+ (−4, {11π|6})
A 극방정식 r = 6 cos θ 를 직교좌표의 식으로 바꾸고 어떤 도형인지 쓰세요. // Convert r = 6 cos θ to Cartesian form and describe the curve.
+ r^2 = 6r cos θ, x^2 + y^2 = 6x
+ (x − 3)^2 + y^2 = 9
+ 중심 (3, 0), 반지름 3인 원 // A circle with centre (3, 0) and radius 3
T 장미 곡선 r = 3 cos 2θ 의 꽃잎 수를 구하고, θ = 0 부터 θ = {π|4} 까지 r의 평균변화율을 구하세요. 이때 점이 원점에서 멀어지는지 가까워지는지 설명하세요. // For the rose r = 3 cos 2θ, state the number of petals. Find the average rate of change of r from θ = 0 to θ = {π|4}. Is the point moving toward or away from the origin? Explain.
+ 2가 짝수이므로 꽃잎은 2 × 2 = 4 (장) // 2 is even, so there are 2 × 2 = 4 petals
+ r(0) = 3, r({π|4}) = 3 cos {π|2} = 0
+ 평균변화율 = −3 ÷ {π|4} = −{12|π} // Average rate = −3 ÷ {π|4} = −{12|π}
+ r이 양수이면서 줄어들므로 원점에 가까워진다 // r is positive and decreasing, so the point moves toward the origin
@pc5
A 점 (1, 2)에서 (7, −1)까지 곧게 가는 선분을 0 ≤ t ≤ 1 의 매개변수로 나타내고, t = {1|3} 일 때의 위치를 구하세요. // Give a parametrization of the segment from (1, 2) to (7, −1) for 0 ≤ t ≤ 1, and find the position at t = {1|3}.
+ x = 1 + 6t
+ y = 2 − 3t
+ t = {1|3} 이면 (3, 1) // At t = {1|3} the point is (3, 1)
A x = 2 cos t, y = 5 sin t (0 ≤ t ≤ 2π) 에서 t를 없애고, 시작점과 도는 방향을 쓰세요. // For x = 2 cos t, y = 5 sin t (0 ≤ t ≤ 2π), eliminate t. State the starting point and the direction of travel.
+ {x^2|4} + {y^2|25} = 1
+ t = 0 에서 (2, 0) // At t = 0 the point is (2, 0)
+ t = {π|2} 에서 (0, 5)이므로 시계 반대 방향 // At t = {π|2} it is (0, 5), so it moves counterclockwise
T 점이 x = t^2 − 4t, y = t + 1 (0 ≤ t ≤ 5) 로 움직입니다. 가장 왼쪽에 있을 때의 위치, y축을 지나는 점, t를 없앤 식을 구하세요. // A point moves by x = t^2 − 4t, y = t + 1 for 0 ≤ t ≤ 5. Find its leftmost position, the points on the y-axis, and an equation without t.
+ x = (t − 2)^2 − 4
+ t = 2 에서 가장 왼쪽 (−4, 3) // Leftmost at t = 2: (−4, 3)
+ x = 0: t = 0, 4 이므로 (0, 1), (0, 5) // x = 0 at t = 0 and 4: (0, 1) and (0, 5)
+ t = y − 1 이므로 x = y^2 − 6y + 5 // t = y − 1, so x = y^2 − 6y + 5
@st1
A 학교에 9학년 300명, 10학년 250명, 11학년 250명, 12학년 200명이 있습니다. 100명을 층화추출하려고 합니다. 학년마다 몇 명을 어떻게 뽑을지 쓰세요. // A school has 300 students in Grade 9, 250 in Grade 10, 250 in Grade 11 and 200 in Grade 12. Describe how to take a stratified sample of 100.
+ 전체 1000명 가운데 100명이므로 10% // 100 of 1000 students is 10%
+ 30명, 25명, 25명, 20명 // 30, 25, 25 and 20 students
+ 학년마다 명단에서 무작위로 뽑는다 // Choose at random from the list within each grade
A 새 비료의 효과를 화분 60개로 알아보려고 합니다. 화분의 절반은 햇볕이 드는 창가에, 절반은 그늘에 있습니다. 알맞은 실험을 설계하세요. // You test a new fertilizer on 60 potted plants. Half stand in a sunny window and half in the shade. Design a suitable experiment.
+ 햇볕과 그늘로 블록을 나눈다 // Block by sun and shade
+ 블록마다 15개씩 무작위로 비료를 주고 15개는 주지 않는다 // In each block, randomly give fertilizer to 15 plants and none to the other 15
+ 일정한 기간 뒤 자란 길이를 블록 안에서 비교한다 // After a fixed time, compare growth within each block
T 헬스장 입구에서 100명에게 물었더니 80명이 일주일에 세 번 넘게 운동한다고 답했습니다. "이 도시 사람의 80%가 자주 운동하고, 운동이 사람을 행복하게 만든다"라는 결론을 평가하세요. // At a gym entrance, 80 of 100 people said they exercise more than three times a week. Evaluate the conclusion “80% of people in this city exercise often, and exercise makes people happy.”
+ 헬스장에 온 사람만 뽑혔으므로 표본이 치우쳤다 // Only gym visitors were asked, so the sample is biased
+ 실제 비율보다 크게 나올 것이다 // The result is likely too high
+ 도시 전체에서 무작위로 뽑아야 한다 // A random sample from the whole city is needed
+ 무작위 실험이 아니므로 원인이라고 말할 수 없고, 행복은 묻지도 않았다 // It is not a randomized experiment, so it cannot show cause, and happiness was never measured
@st2
A 무작위로 뽑은 400명 가운데 240명이 찬성했습니다. 찬성 비율의 95% 신뢰구간을 구하세요. (z* = 1.96) // In a random sample of 400 people, 240 are in favour. Find a 95% confidence interval for the proportion in favour. (z* = 1.96)
+ p̂ = {240|400} = 0.6
+ 표준오차 = √({0.6 × 0.4|400}) ≈ 0.0245 // Standard error = √({0.6 × 0.4|400}) ≈ 0.0245
+ 오차한계 = 1.96 × 0.0245 ≈ 0.048 // Margin = 1.96 × 0.0245 ≈ 0.048
+ (0.552, 0.648)
A 비율을 95% 신뢰도로 오차한계 0.04 이하로 추정하려고 합니다. 미리 아는 비율이 없을 때 필요한 표본의 크기를 구하세요. (z* = 1.96) // You want to estimate a proportion with 95% confidence and a margin of at most 0.04. With no earlier estimate, how large a sample is needed? (z* = 1.96)
+ p = 0.5 로 놓는다 (오차가 가장 클 때) // Use p = 0.5, the worst case
+ n ≥ ({1.96|0.04})^2 × 0.25 = 600.25
+ 올림하여 601명 // Round up to 601
T 가 학교 200명 가운데 120명, 나 학교 200명 가운데 100명이 버스로 등교합니다. 두 비율의 차의 95% 신뢰구간을 구하고, 두 학교에 차이가 있다고 할 수 있는지 설명하세요. (z* = 1.96) // 120 of 200 students at School A and 100 of 200 at School B take the bus. Find a 95% confidence interval for the difference in proportions. Is there a difference? Explain. (z* = 1.96)
+ 0.6 − 0.5 = 0.1
+ 표준오차 = √({0.24|200} + {0.25|200}) ≈ 0.0495 // Standard error = √({0.24|200} + {0.25|200}) ≈ 0.0495
+ 0.1 ± 0.097, 즉 (0.003, 0.197) // 0.1 ± 0.097, that is (0.003, 0.197)
+ 0이 들어 있지 않으므로 차이가 있다는 증거가 있다 // 0 is not inside, so there is evidence of a difference
@st3
A 동전을 400번 던졌더니 앞면이 220번 나왔습니다. 유의수준 0.05에서 공정한 동전인지 검정하세요. P(Z ≥ 2) = 0.0228 // A coin lands heads 220 times in 400 tosses. Test at α = 0.05 whether it is fair. P(Z ≥ 2) = 0.0228
+ H₀: p = 0.5, Hₐ: p ≠ 0.5
+ z = {0.55 − 0.5|0.025} = 2
+ 양쪽 검정이므로 p-값 = 2 × 0.0228 = 0.0456 // Two-sided: p-value = 2 × 0.0228 = 0.0456
+ 0.0456 < 0.05 이므로 H₀을 기각한다. 공정하지 않다는 증거가 있다 // 0.0456 < 0.05, so reject H₀: there is evidence the coin is not fair
A 공장에서 불량률이 3%보다 높으면 기계를 멈춥니다. H₀: p = 0.03, Hₐ: p > 0.03 을 검정할 때 제1종 오류와 제2종 오류가 이 상황에서 무슨 뜻인지 쓰세요. // A factory stops a machine if its defect rate is above 3%. For H₀: p = 0.03 and Hₐ: p > 0.03, describe a Type I and a Type II error in this situation.
+ 제1종: 불량률이 실제로 3%인데 높다고 판단해 멀쩡한 기계를 멈춘다 // Type I: the rate is really 3%, but we stop a good machine
+ 제2종: 불량률이 실제로 높은데 알아채지 못하고 계속 돌린다 // Type II: the rate is really higher, but we miss it and keep running
+ α를 줄이면 제1종은 줄지만 제2종은 늘어난다 // Lowering α makes Type I less likely but Type II more likely
T H₀: p = 0.5, Hₐ: p > 0.5 를 유의수준 0.05(기준 z = 1.645)로 검정합니다. 표본비율이 똑같이 0.55일 때 표본이 100명인 경우와 400명인 경우의 판단을 비교하고, 까닭을 설명하세요. // Test H₀: p = 0.5 against Hₐ: p > 0.5 at α = 0.05 (critical z = 1.645). The sample proportion is 0.55 both times. Compare the decisions for n = 100 and n = 400, and explain.
+ n = 100: 표준오차 0.05, z = {0.05|0.05} = 1 // n = 100: standard error 0.05, z = {0.05|0.05} = 1
+ n = 400: 표준오차 0.025, z = {0.05|0.025} = 2 // n = 400: standard error 0.025, z = {0.05|0.025} = 2
+ 100명이면 기각하지 못하고, 400명이면 기각한다 // Fail to reject with 100, reject with 400
+ 표본이 크면 표준오차가 작아져 같은 차이도 더 잘 찾아낸다 // A larger sample has a smaller standard error, so the same difference is easier to detect
@st4
A 표는 교복에 대한 의견입니다. 학년과 의견이 관계있는지 유의수준 0.05로 검정하세요. 자유도 1의 기준값은 3.841입니다. // The table shows opinions about uniforms. Test at α = 0.05 whether opinion is related to grade. The critical value for 1 degree of freedom is 3.841.
~ tb; , 찬성//for, 반대//against/9학년//Grade 9, 30, 20/12학년//Grade 12, 20, 30
+ 기대도수는 모두 {50 × 50|100} = 25 // Every expected count is {50 × 50|100} = 25
+ χ^2 = 4 × {5^2|25} = 4
+ 4 > 3.841 이므로 H₀(관계없음)을 기각한다 // 4 > 3.841, so reject H₀ (no relationship)
+ 학년과 의견은 관계가 있다는 증거가 있다 // There is evidence that opinion is related to grade
A 어떤 이원표에서 한 칸의 행 합계는 60, 열 합계는 40, 전체는 200입니다. 관찰도수는 18입니다. 기대도수와 이 칸이 χ^2에 더하는 값을 구하고, 기대보다 많은지 적은지 쓰세요. // In a two-way table, a cell has row total 60, column total 40 and grand total 200. The observed count is 18. Find the expected count and the cell’s contribution to χ^2. Is the count more or less than expected?
+ 기대도수 = {60 × 40|200} = 12 // Expected = {60 × 40|200} = 12
+ {(18 − 12)^2|12} = 3
+ 18 > 12 이므로 기대보다 많다 // 18 > 12, so it is more than expected
T 주사위를 60번 던져 1부터 6까지 차례로 5, 8, 9, 8, 10, 20번 나왔습니다. 공정한 주사위인지 유의수준 0.05로 검정하고, 어느 눈이 가장 크게 어긋났는지 밝히세요. 자유도 5의 기준값은 11.07입니다. // A die is rolled 60 times. Faces 1 to 6 appear 5, 8, 9, 8, 10 and 20 times. Test at α = 0.05 whether it is fair, and say which face departs most. The critical value for 5 degrees of freedom is 11.07.
+ 공정하면 기대도수는 모두 10 // If fair, every expected count is 10
+ χ^2 = {25 + 4 + 1 + 4 + 0 + 100|10} = 13.4
+ 13.4 > 11.07 이므로 공정하다는 가설을 기각한다 // 13.4 > 11.07, so reject the claim that the die is fair
+ 눈 6이 {100|10} = 10 을 더해 가장 크게 어긋났다 // Face 6 contributes {100|10} = 10, the largest part
@st5
A 무작위로 뽑은 16명의 통학 시간은 평균 52분, 표준편차 8분입니다. 모평균의 95% 신뢰구간을 구하세요. (t* = 2.131) // A random sample of 16 commute times has mean 52 minutes and standard deviation 8 minutes. Find a 95% confidence interval for the population mean. (t* = 2.131)
+ 표준오차 = {8|√(16)} = 2 // Standard error = {8|√(16)} = 2
+ 오차한계 = 2.131 × 2 = 4.262 // Margin = 2.131 × 2 = 4.262
+ (47.7, 56.3)분 // (47.7, 56.3) minutes
A 학생 9명이 연습 앞뒤로 시험을 보았습니다. 점수 차(뒤 − 앞)의 평균은 3, 표준편차는 4.5입니다. 점수가 올랐는지 유의수준 0.05로 검정하세요. 자유도 8의 기준값은 1.860입니다. // Nine students took a test before and after practice. The differences (after − before) have mean 3 and standard deviation 4.5. Test at α = 0.05 whether scores rose. The critical value for 8 degrees of freedom is 1.860.
+ H₀: μ = 0, Hₐ: μ > 0 (차의 평균) // H₀: μ = 0, Hₐ: μ > 0 for the mean difference
+ t = {3|4.5 ÷ √(9)} = 2
+ 2 > 1.860 이므로 H₀을 기각한다 // 2 > 1.860, so reject H₀
+ 점수가 올랐다는 증거가 있다 // There is evidence that scores rose
T 가 방법 64명의 평균은 75, 표준편차는 8입니다. 나 방법 36명의 평균은 71, 표준편차는 6입니다. 두 평균이 다른지 t를 구해 판단하고(기준값 약 2), 방법 때문이라고 말하려면 무엇이 필요한지 쓰세요. // Method A: 64 students, mean 75, standard deviation 8. Method B: 36 students, mean 71, standard deviation 6. Find t and decide whether the means differ (critical value about 2). What would be needed to say the method caused it?
+ 차 = 75 − 71 = 4 // Difference = 75 − 71 = 4
+ 표준오차 = √({64|64} + {36|36}) = √(2) ≈ 1.41 // Standard error = √({64|64} + {36|36}) = √(2) ≈ 1.41
+ t = {4|1.41} ≈ 2.83 > 2 이므로 다르다는 증거가 있다 // t = {4|1.41} ≈ 2.83 > 2, so there is evidence of a difference
+ 학생을 두 방법에 무작위로 나누어야 원인이라고 말할 수 있다 // Students must be randomly assigned to the methods to claim cause
@st6
A x의 평균은 5, 표준편차는 2이고, y의 평균은 20, 표준편차는 5입니다. 상관계수는 0.8입니다. 최소제곱 회귀직선을 구하고 x = 7 일 때의 y를 예측하세요. // x has mean 5 and standard deviation 2. y has mean 20 and standard deviation 5. The correlation is 0.8. Find the least-squares line and predict y when x = 7.
+ 기울기 = 0.8 × {5|2} = 2 // Slope = 0.8 × {5|2} = 2
+ y절편 = 20 − 2 × 5 = 10 // Intercept = 20 − 2 × 5 = 10
+ ŷ = 10 + 2x,  x = 7 이면 24 // ŷ = 10 + 2x, which gives 24 at x = 7
A 공부 시간 x와 점수 y의 회귀직선은 ŷ = 50 + 3x, r = 0.9 입니다. 6시간 공부해 72점을 받은 학생의 잔차를 구해 뜻을 쓰고, r^2 의 뜻도 쓰세요. // For study hours x and score y, the regression line is ŷ = 50 + 3x with r = 0.9. A student studied 6 hours and scored 72. Find and interpret the residual, then interpret r^2.
+ 예측 50 + 3 × 6 = 68 // Predicted 50 + 3 × 6 = 68
+ 잔차 72 − 68 = 4: 예측보다 4점 높다 // Residual 72 − 68 = 4: the score is 4 above the prediction
+ r^2 = 0.81: 점수 변화의 81%를 공부 시간과의 직선 관계로 설명한다 // r^2 = 0.81: 81% of the variation in scores is explained by the linear relationship with hours
T 자료 (1, 2), (2, 3), (3, 5), (4, 6)의 최소제곱 회귀직선을 구하세요. x = 20 일 때의 예측값을 믿어도 되는지도 쓰세요. // Find the least-squares line for (1, 2), (2, 3), (3, 5), (4, 6). Should a prediction at x = 20 be trusted?
~ sp; 1,2/2,3/3,5/4,6
+ 평균: x는 2.5, y는 4 // Means: 2.5 for x and 4 for y
+ 기울기 = {3 + 0.5 + 0.5 + 3|2.25 + 0.25 + 0.25 + 2.25} = 1.4 // Slope = {3 + 0.5 + 0.5 + 3|2.25 + 0.25 + 0.25 + 2.25} = 1.4
+ y절편 = 4 − 1.4 × 2.5 = 0.5, ŷ = 0.5 + 1.4x // Intercept = 4 − 1.4 × 2.5 = 0.5, so ŷ = 0.5 + 1.4x
+ x = 20 은 자료 범위를 훨씬 벗어난 외삽이므로 믿기 어렵다 // x = 20 is far outside the data (extrapolation), so it is not reliable
@ib1
A 이웃한 두 정수의 제곱의 차는 항상 홀수임을 증명하세요. // Prove that the difference between the squares of two consecutive integers is always odd.
+ 두 정수를 n, n + 1 로 놓는다 // Let the integers be n and n + 1
+ (n + 1)^2 − n^2 = 2n + 1
+ 2n은 짝수이므로 2n + 1 은 홀수이다 // 2n is even, so 2n + 1 is odd
A 1 + 3 + 5 + … + (2n − 1) = n^2 임을 수학적 귀납법으로 증명하세요. // Prove by induction that 1 + 3 + 5 + … + (2n − 1) = n^2.
+ n = 1: 왼쪽 1, 오른쪽 1^2 = 1 // n = 1: left side 1, right side 1^2 = 1
+ n = k 일 때 성립한다고 가정: 합 = k^2 // Assume it holds for n = k: the sum is k^2
+ n = k + 1: k^2 + (2k + 1) = (k + 1)^2
+ 따라서 모든 자연수 n에서 성립한다 // Therefore it holds for every natural number n
T 모든 자연수 n에 대하여 5^n − 1 이 4의 배수임을 귀납법으로 증명하세요. // Prove by induction that 5^n − 1 is a multiple of 4 for every natural number n.
+ n = 1: 5 − 1 = 4 이므로 성립 // n = 1: 5 − 1 = 4, true
+ n = k 일 때 5^k − 1 = 4m (m은 정수)이라고 가정 // Assume 5^k − 1 = 4m for some integer m
+ 5 × 5^k − 1 = 5(4m + 1) − 1 = 20m + 4
+ = 4(5m + 1) 이므로 n = k + 1 에서도 성립 // This is 4(5m + 1), so it holds for n = k + 1
+ 귀납법에 따라 모든 자연수 n에서 성립한다 // By induction it holds for every natural number n
@ib2
A z = 1 + √(3) i 를 극형식으로 나타내고, 드무아브르 정리로 z^3 을 구하세요. // Write z = 1 + √(3) i in polar form, then use De Moivre’s theorem to find z^3.
+ ∣z∣ = √(1 + 3) = 2
+ 편각 {π|3}: z = 2(cos {π|3} + i sin {π|3}) // Argument {π|3}: z = 2(cos {π|3} + i sin {π|3})
+ z^3 = 8(cos π + i sin π) = −8
A z의 크기는 6, 편각은 {π|2} 이고 w의 크기는 2, 편각은 {π|6} 입니다. zw와 {z|w} 의 크기와 편각을 구하고, {z|w} 를 a + bi 꼴로 쓰세요. // z has modulus 6 and argument {π|2}. w has modulus 2 and argument {π|6}. Find the modulus and argument of zw and {z|w}, and write {z|w} as a + bi.
+ zw: 크기 6 × 2 = 12, 편각 {π|2} + {π|6} = {2π|3} // zw: modulus 6 × 2 = 12, argument {π|2} + {π|6} = {2π|3}
+ {z|w}: 크기 6 ÷ 2 = 3, 편각 {π|2} − {π|6} = {π|3} // {z|w}: modulus 6 ÷ 2 = 3, argument {π|2} − {π|6} = {π|3}
+ {z|w} = {3|2} + {3√(3)|2}i
T z^3 = 8i 의 해를 모두 a + bi 꼴로 구하고, 세 해를 꼭짓점으로 하는 삼각형의 한 변의 길이를 구하세요. // Find all solutions of z^3 = 8i in the form a + bi, and the side length of the triangle they form.
+ 8i: 크기 8, 편각 {π|2} // 8i has modulus 8 and argument {π|2}
+ 해의 크기는 2, 편각은 {π|6}, {5π|6}, {3π|2} // The solutions have modulus 2 and arguments {π|6}, {5π|6}, {3π|2}
+ √(3) + i, −√(3) + i, −2i
+ 정삼각형이고 한 변은 2√(3) // They form an equilateral triangle with side 2√(3)
@ib3
A 두 점 A(1, 0, 2), B(3, 2, 3)을 지나는 직선의 벡터 방정식을 구하고, 점 (5, 4, 4)가 직선 위에 있는지 확인하세요. // Find a vector equation of the line through A(1, 0, 2) and B(3, 2, 3), and decide whether (5, 4, 4) lies on it.
+ 방향 벡터 AB = (2, 2, 1) // Direction AB = (2, 2, 1)
+ r = (1, 0, 2) + t(2, 2, 1)
+ t = 2 이면 (5, 4, 4)이므로 직선 위에 있다 // t = 2 gives (5, 4, 4), so it is on the line
A 점 (1, 2, 3)을 지나고 두 벡터 u = (1, 0, 1), v = (0, 1, 1)에 평행한 평면의 방정식을 구하세요. // Find the equation of the plane through (1, 2, 3) parallel to u = (1, 0, 1) and v = (0, 1, 1).
+ u × v = (−1, −1, 1)
+ −x − y + z = d 에 (1, 2, 3)을 넣으면 d = 0 // Put (1, 2, 3) into −x − y + z = d: d = 0
+ x + y − z = 0
T 직선 r = (1, 1, 0) + t(1, 2, 2)와 평면 x + 2y + 2z = 21 의 교점을 구하고, 직선이 평면과 이루는 각과 점 (1, 1, 0)에서 평면까지의 거리를 구하세요. // Find where the line r = (1, 1, 0) + t(1, 2, 2) meets the plane x + 2y + 2z = 21. Find the angle between the line and the plane, and the distance from (1, 1, 0) to the plane.
+ (1 + t) + 2(1 + 2t) + 2(2t) = 21
+ 9t = 18, t = 2, 교점 (3, 5, 4) // 9t = 18, t = 2, so they meet at (3, 5, 4)
+ 방향 벡터가 법선 벡터와 같으므로 90° // The direction equals the normal vector, so the angle is 90°
+ 거리 = {∣1 + 2 + 0 − 21∣|3} = 6 // Distance = {∣1 + 2 + 0 − 21∣|3} = 6
@ib4
A 부품의 60%는 가 공장, 40%는 나 공장에서 만듭니다. 불량률은 각각 2%, 5%입니다. 부품 하나가 불량일 확률과, 불량품이 나 공장에서 만든 것일 확률을 구하세요. // Factory A makes 60% of the parts and Factory B 40%. Their defect rates are 2% and 5%. Find the probability that a part is defective, and that a defective part came from B.
~ tr; 가 0.6//A 0.6; 나 0.4//B 0.4; 0.02; 0.98; 0.05; 0.95
+ 0.6 × 0.02 + 0.4 × 0.05 = 0.032
+ {0.4 × 0.05|0.032}
+ {0.02|0.032} = 0.625
A 연속확률변수 X의 확률밀도함수가 0 ≤ x ≤ 4 에서 f(x) = kx 입니다. k와 P(X ≤ 2), 평균을 구하세요. // X has density f(x) = kx for 0 ≤ x ≤ 4. Find k, P(X ≤ 2) and the mean.
+ ∫[0, 4] kx dx = 8k = 1, k = {1|8}
+ P(X ≤ 2) = {2^2|16} = {1|4}
+ 평균 = ∫[0, 4] {x^2|8} dx = {64|24} = {8|3} // Mean = ∫[0, 4] {x^2|8} dx = {64|24} = {8|3}
T X의 확률밀도함수가 0 ≤ x ≤ 1 에서 f(x) = 3x^2 입니다. 평균, 중앙값, 분산을 구하고 평균과 중앙값 가운데 어느 것이 큰지 쓰세요. // X has density f(x) = 3x^2 for 0 ≤ x ≤ 1. Find the mean, median and variance, and say whether the mean or the median is larger.
+ 평균 = ∫[0, 1] 3x^3 dx = {3|4} // Mean = ∫[0, 1] 3x^3 dx = {3|4}
+ 중앙값: m^3 = 0.5, m ≈ 0.794 // Median: m^3 = 0.5, m ≈ 0.794
+ E(X^2) = {3|5}, 분산 = 0.6 − 0.5625 = 0.0375 // E(X^2) = {3|5}, variance = 0.6 − 0.5625 = 0.0375
+ 중앙값이 더 크다. 왼쪽으로 꼬리가 길다 // The median is larger; the tail is on the left
@ib5
A 미분방정식 y′ + 2y = 6, y(0) = 1 을 적분인자로 푸세요. // Solve y′ + 2y = 6 with y(0) = 1, using an integrating factor.
+ 적분인자 e^(2x) // Integrating factor e^(2x)
+ (e^(2x) y)′ = 6e^(2x), e^(2x) y = 3e^(2x) + C
+ y(0) = 1 이므로 C = −2 // y(0) = 1, so C = −2
+ y = 3 − 2e^(−2x)
A x > 0 일 때 미분방정식 y′ = {x + y|x} 를 y = vx 로 놓고 푸세요. // For x > 0, solve y′ = {x + y|x} by substituting y = vx.
+ y′ = v + x v′ = 1 + v
+ v′ = {1|x}, v = ln x + C
+ y = x ln x + Cx
T 물 100 L가 든 통에 1 L마다 소금 2 g이 든 물이 1분에 3 L씩 들어오고, 잘 섞인 물이 같은 빠르기로 나갑니다. t분 뒤 소금의 양 y g을 구하고, 소금이 100 g이 되는 때를 구하세요. // A tank holds 100 L of pure water. Water with 2 g of salt per litre enters at 3 L/min, and the mixed water leaves at the same rate. Find the salt y g after t minutes, and when it reaches 100 g.
+ y′ = 6 − 0.03y, y(0) = 0
+ y = 200 + Ce^(−0.03t)
+ C = −200, y = 200(1 − e^(−0.03t))
+ e^(−0.03t) = 0.5, t = {ln 2|0.03} ≈ 23.1 (분) // e^(−0.03t) = 0.5, t = {ln 2|0.03} ≈ 23.1 (minutes)
@ib6
A 5000달러를 연이율 4.8%, 매달 복리로 3년 동안 맡깁니다. 3년 뒤의 금액과 이자를 구하세요. // $5000 is invested for 3 years at 4.8% a year, compounded monthly. Find the final amount and the interest earned.
+ 한 달 이율 {4.8|12} = 0.4%, 36번 // Monthly rate {4.8|12} = 0.4%, 36 periods
+ 5000 × 1.004^36 ≈ 5773 (달러) // 5000 × 1.004^36 ≈ 5773 (dollars)
+ 이자는 약 773달러 // Interest is about $773
A 12000달러를 월이율 0.5%로 빌려 24번에 나누어 똑같이 갚습니다. 매달 갚는 돈과 이자의 합을 구하세요. // A loan of $12000 at 0.5% a month is repaid in 24 equal monthly payments. Find the payment and the total interest.
+ 갚는 돈 = {12000 × 0.005|1 − 1.005^(−24)} // Payment = {12000 × 0.005|1 − 1.005^(−24)}
+ ≈ 531.85 (달러) // ≈ 531.85 (dollars)
+ 이자 = 531.85 × 24 − 12000 ≈ 764 (달러) // Interest = 531.85 × 24 − 12000 ≈ 764 (dollars)
T 가: 매달 말 200달러씩 5년 동안 월이율 0.3%로 모읍니다. 나: 지금 11000달러를 같은 이율로 5년 맡깁니다. 5년 뒤 어느 쪽이 더 많은지 계산해 비교하세요. // Plan A: save $200 at the end of each month for 5 years at 0.3% a month. Plan B: invest $11000 now at the same rate for 5 years. Which is worth more after 5 years? Show your calculations.
+ 60번 복리로 계산한다: 1.003^60 ≈ 1.1969 // There are 60 periods: 1.003^60 ≈ 1.1969
+ 가 = {200 × (1.1969 − 1)|0.003} ≈ 13127 // A = {200 × (1.1969 − 1)|0.003} ≈ 13127
+ 나 = 11000 × 1.1969 ≈ 13166 // B = 11000 × 1.1969 ≈ 13166
+ 나 쪽이 약 39달러 더 많다 // Plan B is worth about $39 more
@ib7
A 두 가게 A(0, 0), B(6, 4)의 보로노이 경계선의 식을 구하세요. // Find the equation of the Voronoi boundary between shops A(0, 0) and B(6, 4).
+ 중점 (3, 2) // Midpoint (3, 2)
+ AB의 기울기 {2|3}, 수직인 기울기 −{3|2} // Slope of AB is {2|3}, so the perpendicular slope is −{3|2}
+ y − 2 = −{3|2}(x − 3)
A 폭 8 m인 개울의 깊이를 2 m 간격으로 재니 0, 3, 5, 4, 0 m였습니다. 사다리꼴 공식으로 단면의 넓이를 어림하세요. // A stream 8 m wide has depths 0, 3, 5, 4 and 0 m, measured every 2 m. Estimate the cross-section area with the trapezoidal rule.
+ h = 2
+ {2|2} × (0 + 0 + 2 × (3 + 5 + 4))
+ 1 × 24 = 24 (m²)
T 세 병원이 A(0, 0), B(8, 0), C(0, 6)에 있습니다. 세 병원에서 같은 거리에 있는 점과 그 거리를 구하고, 집 H(5, 1)이 어느 병원에 가장 가까운지 구하세요. // Hospitals stand at A(0, 0), B(8, 0) and C(0, 6). Find the point equally far from all three and that distance. Which hospital is nearest to a house at H(5, 1)?
+ A와 B의 경계 x = 4, A와 C의 경계 y = 3 // Boundary of A and B: x = 4; of A and C: y = 3
+ 만나는 점 (4, 3) // They meet at (4, 3)
+ 거리 = √(4^2 + 3^2) = 5 // Distance = √(4^2 + 3^2) = 5
+ H에서 A √(26), B √(10), C √(50) 이므로 B가 가장 가깝다 // From H: A √(26), B √(10), C √(50), so B is nearest
@ib8
A 네 매점의 손님 수가 18, 22, 20, 40명입니다. 손님이 고르게 나뉘는지 유의수준 0.05로 적합도 검정하세요. 자유도 3의 기준값은 7.815입니다. // Four food stalls had 18, 22, 20 and 40 customers. Test at α = 0.05 whether customers are spread evenly. The critical value for 3 degrees of freedom is 7.815.
+ 기대도수 100 ÷ 4 = 25 // Expected 100 ÷ 4 = 25
+ χ^2 = {49 + 9 + 25 + 225|25} = 12.32
+ 12.32 > 7.815 이므로 고르다는 가설을 기각한다 // 12.32 > 7.815, so reject the claim that they are spread evenly
A 다섯 선수의 순위가 첫 경기에서 1, 2, 3, 4, 5, 둘째 경기에서 2, 1, 4, 3, 5 입니다. 스피어만 순위상관계수를 구하고 뜻을 쓰세요. // Five athletes are ranked 1, 2, 3, 4, 5 in one event and 2, 1, 4, 3, 5 in another. Find Spearman’s rank correlation and interpret it.
+ 순위 차의 제곱의 합 = 1 + 1 + 1 + 1 + 0 = 4 // Sum of squared differences = 1 + 1 + 1 + 1 + 0 = 4
+ 1 − {6 × 4|5 × 24} = 0.8
+ 두 경기의 순위가 대체로 비슷하다 // The two rankings largely agree
T 어떤 이론은 꽃의 색이 9 : 3 : 3 : 1 로 나온다고 합니다. 160그루에서 96, 24, 32, 8그루가 나왔습니다. 유의수준 0.05로 검정하고, 이 결과가 이론을 증명하는지 쓰세요. 자유도 3의 기준값은 7.815입니다. // A theory predicts flower colours in the ratio 9 : 3 : 3 : 1. Of 160 plants, 96, 24, 32 and 8 have each colour. Test at α = 0.05. Does the result prove the theory? The critical value for 3 degrees of freedom is 7.815.
+ 기대도수 90, 30, 30, 10 // Expected counts 90, 30, 30, 10
+ χ^2 = {36|90} + {36|30} + {4|30} + {4|10} ≈ 2.13
+ 2.13 < 7.815 이므로 이론을 기각하지 못한다 // 2.13 < 7.815, so we do not reject the theory
+ 자료가 이론과 맞을 뿐, 증명한 것은 아니다 // The data are consistent with the theory, but this does not prove it
@ib9
A 한 시간에 평균 3통의 전화가 푸아송 분포를 따라 옵니다. 한 시간에 정확히 2통이 올 확률과, 두 시간 동안 한 통도 오지 않을 확률을 구하세요. // Calls arrive in a Poisson process at a mean of 3 an hour. Find the probability of exactly 2 calls in one hour, and of no calls in two hours.
+ {e^(−3) × 3^2|2!}
+ ≈ 0.224
+ 두 시간의 평균은 6: e^(−6) ≈ 0.0025 // The mean for two hours is 6: e^(−6) ≈ 0.0025
A 전이행렬 T = ⟦0.9,0.2;0.1,0.8⟧ 이고 처음 상태는 ⟦1;0⟧ 입니다. 두 단계 뒤의 상태를 구하세요. // The transition matrix is T = ⟦0.9,0.2;0.1,0.8⟧ and the initial state is ⟦1;0⟧. Find the state after two steps.
+ 한 단계 뒤 ⟦0.9;0.1⟧ // After one step ⟦0.9;0.1⟧
+ 0.9 × 0.9 + 0.2 × 0.1 = 0.83
+ 0.1 × 0.9 + 0.8 × 0.1 = 0.17 이므로 ⟦0.83;0.17⟧ // 0.1 × 0.9 + 0.8 × 0.1 = 0.17, so ⟦0.83;0.17⟧
T 공유 자전거 300대가 매일 두 곳 가, 나 사이를 옮겨 다닙니다. 가에 있던 자전거의 90%는 가에 남고, 나에 있던 자전거의 20%가 가로 옵니다. 오랜 시간이 지난 뒤 두 곳의 자전거 수를 구하세요. // 300 shared bikes move between stations A and B each day. 90% of the bikes at A stay at A, and 20% of those at B move to A. In the long run, how many bikes are at each station?
+ T = ⟦0.9,0.2;0.1,0.8⟧
+ 안정 상태: 0.9a + 0.2b = a, a = 2b // Steady state: 0.9a + 0.2b = a, so a = 2b
+ a + b = 1 이므로 a = {2|3}, b = {1|3} // a + b = 1, so a = {2|3} and b = {1|3}
+ 가 200대, 나 100대 // 200 bikes at A and 100 at B
@ib10
A 행렬 ⟦4,1;2,3⟧ 의 고윳값과 고유벡터를 구하세요. // Find the eigenvalues and eigenvectors of ⟦4,1;2,3⟧.
+ λ^2 − 7λ + 10 = 0
+ λ = 5, 2
+ λ = 5: (1, 1)
+ λ = 2: (1, −2)
A 연립 미분방정식의 일반해가 (x, y) = a e^t (1, 1) + b e^(3t) (1, −1) 입니다. x(0) = 4, y(0) = 0 일 때 x(t), y(t)를 구하세요. // A system has general solution (x, y) = a e^t (1, 1) + b e^(3t) (1, −1). Given x(0) = 4 and y(0) = 0, find x(t) and y(t).
+ a + b = 4, a − b = 0
+ a = 2, b = 2
+ x = 2e^t + 2e^(3t),  y = 2e^t − 2e^(3t)
T 두 지역 사이의 이동을 나타내는 행렬 T = ⟦0.7,0.2;0.3,0.8⟧ 의 고윳값을 구하고, 두 지역의 사람이 모두 100만 명일 때 오랜 시간 뒤의 분포를 구하세요. 까닭도 쓰세요. // Movement between two regions follows T = ⟦0.7,0.2;0.3,0.8⟧. Find its eigenvalues. With 1 million people in all, find the long-run distribution and explain why.
+ λ^2 − 1.5λ + 0.5 = 0
+ λ = 1, 0.5
+ λ = 1 의 고유벡터는 (2, 3) // The eigenvector for λ = 1 is (2, 3)
+ 0.5^n → 0 이므로 λ = 1 쪽만 남는다 // 0.5^n → 0, so only the λ = 1 part remains
+ 100만 × {2|5} = 40만, 100만 × {3|5} = 60만 (명) // {2|5} of 1 million is 400 000, and {3|5} is 600 000
@ib11
A 어떤 연결된 그래프의 꼭짓점 차수가 3, 3, 2, 2, 4입니다. 변의 수를 구하고, 오일러 트레일과 오일러 회로가 있는지 까닭과 함께 답하세요. // A connected graph has vertices of degree 3, 3, 2, 2 and 4. Find the number of edges, and decide with reasons whether it has an Eulerian trail or circuit.
+ {3 + 3 + 2 + 2 + 4|2} = 7 (개) // {3 + 3 + 2 + 2 + 4|2} = 7 edges
+ 차수가 홀수인 꼭짓점이 꼭 2개이므로 트레일은 있다 // Exactly 2 vertices have odd degree, so there is a trail
+ 모두 짝수가 아니므로 회로는 없다 // Not all degrees are even, so there is no circuit
A 변의 무게가 AB 4, AC 2, BC 3, BD 6, CD 5 인 그래프가 있습니다. 크러스컬 알고리즘으로 최소 신장 트리와 그 무게를 구하세요. // A graph has edge weights AB 4, AC 2, BC 3, BD 6 and CD 5. Use Kruskal’s algorithm to find the minimum spanning tree and its weight.
+ AC(2), BC(3)을 차례로 고른다 // Choose AC (2), then BC (3)
+ AB(4)는 고리가 생기므로 버리고 CD(5)를 고른다 // Reject AB (4), which makes a cycle, and choose CD (5)
+ 무게 2 + 3 + 5 = 10 // Weight 2 + 3 + 5 = 10
T 길의 길이가 AB 4, AC 2, BC 3, BD 6, CD 5 (km) 입니다. 제설차가 모든 길을 적어도 한 번 지나고 A로 돌아옵니다. 가장 짧은 거리를 구하고 까닭을 쓰세요. // Roads have lengths AB 4, AC 2, BC 3, BD 6 and CD 5 km. A snowplow must clear every road at least once and return to A. Find the shortest distance, with reasons.
+ 길의 합 = 4 + 2 + 3 + 6 + 5 = 20 // All roads: 4 + 2 + 3 + 6 + 5 = 20
+ 차수: A 2, B 3, C 3, D 2. 홀수는 B와 C // Degrees: A 2, B 3, C 3, D 2, so B and C are odd
+ B와 C 사이의 가장 짧은 길 3을 한 번 더 지난다 // Repeat the shortest route between B and C, which is 3
+ 20 + 3 = 23 (km)
`);
