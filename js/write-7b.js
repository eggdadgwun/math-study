/* 서술형 연습 10문제 (AP 미적분 뒤 네 단원) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@ap5
= 부분분수로 적분하기 // Partial fractions
A {5x + 1|(x − 1)(x + 2)}을 부분분수로 나누고, ∫[2, 4] {5x + 1|(x − 1)(x + 2)} dx를 구하세요. // Split {5x + 1|(x − 1)(x + 2)} into partial fractions, then evaluate ∫[2, 4] {5x + 1|(x − 1)(x + 2)} dx.
+ 5x + 1 = A(x + 2) + B(x − 1)
+ x = 1: 6 = 3A, A = 2; x = −2: −9 = −3B, B = 3
+ [2 ln∣x − 1∣ + 3 ln∣x + 2∣]
+ 2 ln 3 + 3 ln {6|4} = 2 ln 3 + 3 ln {3|2} = 5 ln 3 − 3 ln 2
= 이상적분 // An improper integral
A 다음 적분이 수렴하는지 판단하고, 수렴하면 값을 구하세요.  ① ∫[1, ∞] {1|x^3} dx  ② ∫[0, 1] {1|√(x)} dx  ③ ∫[1, ∞] {1|√(x)} dx // Decide whether each integral converges, and find its value if it does.  ① ∫[1, ∞] {1|x^3} dx  ② ∫[0, 1] {1|√(x)} dx  ③ ∫[1, ∞] {1|√(x)} dx
+ ① lim (b→∞) (−{1|2b^2} + {1|2}) = {1|2}, 수렴 // ① lim (b→∞) (−{1|2b^2} + {1|2}) = {1|2}, converges
+ ② lim (a→0) (2 − 2√(a)) = 2, 수렴 // ② lim (a→0) (2 − 2√(a)) = 2, converges
+ ③ lim (b→∞) (2√(b) − 2) = ∞, 발산 // ③ lim (b→∞) (2√(b) − 2) = ∞, diverges
= 끝이 없는데 넓이가 있다 // Endless but finite
C 곡선 y = {1|x^2} 아래의 x ≥ 1인 영역은 끝없이 길지만 넓이가 1입니다. 어떻게 그럴 수 있는지 설명하고, y = {1|x}은 왜 다른지 말하세요. // The region under y = {1|x^2} for x ≥ 1 goes on for ever but has area 1. Explain how that is possible, and why y = {1|x} is different.
~ gr; -0.5,8,-0.2,1.4; J1,7.9|I1,2; j1,7.9|I1,1; x1; y1; p1,1
+ b까지의 넓이는 1 − {1|b}이라 아무리 가도 1을 넘지 않음 // The area up to b is 1 − {1|b}, which never passes 1
+ 멀리 갈수록 높이가 아주 빨리 낮아져 더해지는 넓이가 거의 없음 // The height falls so fast that far out almost nothing is added
+ {1|x}은 넓이가 ln b로 끝없이 커짐 // For {1|x} the area is ln b, which grows without limit
+ {1|x^p}에서 p > 1이면 수렴, p ≤ 1이면 발산 // For {1|x^p} the integral converges if p > 1 and diverges if p ≤ 1
= 나눗셈부터 // Divide first
A ∫ {x^2 + 3x + 5|x + 1} dx와 ∫ {x + 7|x^2 − x − 6} dx를 구하세요. // Find ∫ {x^2 + 3x + 5|x + 1} dx and ∫ {x + 7|x^2 − x − 6} dx.
+ x^2 + 3x + 5 = (x + 1)(x + 2) + 3
+ {x^2|2} + 2x + 3 ln∣x + 1∣ + C
+ {x + 7|(x − 3)(x + 2)} = {2|x − 3} − {1|x + 2}
+ 2 ln∣x − 3∣ − ln∣x + 2∣ + C
= 비교해서 판단하기 // Deciding by comparison
T 값을 구하지 않고 ∫[1, ∞] {1|x^2 + √(x)} dx는 수렴하고 ∫[2, ∞] {1|√(x) − 1} dx는 발산함을 보이고, 첫째 적분이 1보다 작음을 설명하세요. // Without evaluating, show that ∫[1, ∞] {1|x^2 + √(x)} dx converges and ∫[2, ∞] {1|√(x) − 1} dx diverges. Explain why the first is less than 1.
+ 0 < {1|x^2 + √(x)} < {1|x^2}
+ ∫[1, ∞] {1|x^2} dx = 1이 수렴하므로 첫째도 수렴하고 1보다 작음 // ∫[1, ∞] {1|x^2} dx = 1 converges, so the first converges and is less than 1
+ {1|√(x) − 1} > {1|√(x)}
+ ∫[2, ∞] {1|√(x)} dx가 발산하므로 둘째도 발산 // ∫[2, ∞] {1|√(x)} dx diverges, so the second does too
= 숨은 끝점 // A hidden bad point
C 한 학생이 ∫[−1, 1] {1|x^2} dx = [−{1|x}] = −2라고 답했습니다. 답이 음수인 것이 왜 이상한지, 무엇이 잘못되었는지 설명하세요. // A student wrote ∫[−1, 1] {1|x^2} dx = [−{1|x}] = −2. Explain why a negative answer is suspicious and what went wrong.
~ gr; -2,2,-1,8; J-1.9,-0.36|I1,2; J0.36,1.9|I1,2; x-1; x1
+ {1|x^2}은 늘 양수라 적분이 음수일 수 없음 // {1|x^2} is always positive, so its integral cannot be negative
+ x = 0에서 함수가 정해지지 않고 끝없이 커짐 // The function is undefined and unbounded at x = 0
+ 0에서 둘로 나누어 극한으로 구해야 함 // The integral must be split at 0 and found with limits
+ ∫[0, 1] {1|x^2} dx가 발산하므로 전체도 발산 // ∫[0, 1] {1|x^2} dx diverges, so the whole integral does
= 부분적분과 이상적분 // Parts with an infinite limit
A ∫[0, ∞] x e^(−2x) dx를 구하고, 사용한 극한이 왜 0인지 쓰세요. // Evaluate ∫[0, ∞] x e^(−2x) dx, and say why the limit you used is 0.
+ ∫ x e^(−2x) dx = −{1|2}x e^(−2x) − {1|4}e^(−2x) + C
+ x e^(−2x) = {x|e^(2x)} → 0: 로피탈로 {1|2e^(2x)} → 0 // x e^(−2x) = {x|e^(2x)} → 0: by L’Hôpital, {1|2e^(2x)} → 0
+ 0 − (0 − {1|4}) = {1|4}
= 로지스틱을 부분분수로 // Logistic growth by partial fractions
T {dP|dt} = P(1 − {P|4}), P(0) = 1을 부분분수로 풀고, P = 3이 되는 때를 구하세요. ln 9 ≈ 2.197 // Solve {dP|dt} = P(1 − {P|4}) with P(0) = 1 using partial fractions. When is P = 3? ln 9 ≈ 2.197
+ {4 dP|P(4 − P)} = dt
+ {4|P(4 − P)} = {1|P} + {1|4 − P}
+ ln {P|4 − P} = t + C, C = ln {1|3}
+ P = {4|1 + 3e^(−t)}
+ P = 3이면 {P|4 − P} = 3 = {1|3}e^t, t = ln 9 ≈ 2.2 // P = 3: {P|4 − P} = 3 = {1|3}e^t, so t = ln 9 ≈ 2.2
= 약이 모두 빠져나가면 // Total medicine removed
R 약을 먹은 뒤 콩팥은 시간마다 r(t) = 24t e^(−0.4t) (mg)의 빠르기로 약을 내보냅니다. // After a dose, the kidneys remove medicine at r(t) = 24t e^(−0.4t) (mg per hour).
~ gr; -0.6,14,-3,26; F0,13|0; s0,0,0.25,5.43,0.5,9.82,0.75,13.3,1,16.1,1.25,18.2,1.5,19.8,1.75,20.9,2,21.6,2.25,22,2.5,22.1,2.75,22,3,21.7,3.25,21.3,3.5,20.7,3.75,20.1,4,19.4,4.25,18.6,4.5,17.9,4.75,17.1,5,16.2,5.25,15.4,5.5,14.6,5.75,13.8,6,13.1,6.25,12.3,6.5,11.6,6.75,10.9,7,10.2,7.25,9.57,7.5,8.96,7.75,8.38,8,7.83,8.25,7.3,8.5,6.81,8.75,6.34,9,5.9,9.25,5.49,9.5,5.1,9.75,4.74,10,4.4,10.2,4.08,10.5,3.78,10.8,3.5,11,3.24,11.2,3,11.5,2.77,11.8,2.56,12,2.37,12.2,2.19,12.5,2.02,12.8,1.87,13,1.72; x5; x10; y20
?A 내보내는 빠르기가 가장 큰 때와 그 빠르기를 구하세요. e^(−1) ≈ 0.368 // Find when the rate of removal is greatest, and that rate. e^(−1) ≈ 0.368
+ r′(t) = 24e^(−0.4t)(1 − 0.4t)
+ t = 2.5시간 // t = 2.5 h
+ 24 × 2.5 × 0.368 = 22.08 mg/h // 24 × 2.5 × 0.368 = 22.08 mg/h
?T 끝까지 빠져나가는 약의 양을 이상적분으로 구하고, 처음 2.5시간 동안 빠져나간 비율을 구하세요. // Use an improper integral to find the total amount removed, and the fraction removed in the first 2.5 hours.
+ ∫ t e^(−0.4t) dt = −2.5t e^(−0.4t) − 6.25e^(−0.4t)
+ ∫[0, ∞] r(t) dt = 24 × 6.25 = 150 mg
+ 2.5시간까지 24(6.25 − 12.5 × 0.368) = 39.6 // Up to 2.5 h: 24(6.25 − 12.5 × 0.368) = 39.6
+ 39.6 ÷ 150 = 0.264, 약 26% // 39.6 ÷ 150 = 0.264, about 26%
?C 이상적분의 값 150 mg이 실제로 무엇을 뜻하는지, 실제로는 끝없이 기다리지 않아도 되는 까닭을 설명하세요. // Explain what 150 mg means in reality, and why you do not really need to wait for ever.
+ 몸에 들어온 약이 결국 모두 빠져나가는 양 // It is all of the medicine that entered the body and is finally removed
+ e^(−0.4t)이 빨리 작아져 하루가 지나면 남은 양이 거의 0 // e^(−0.4t) shrinks quickly, so after a day almost nothing is left
+ 무한대는 “충분히 긴 시간”을 다루기 쉽게 한 모형 // Infinity is a convenient model for “a long enough time”
= 로켓의 탈출 // Escaping Earth
R 지구에서 멀리 보내는 데 필요한 일은 W = ∫[R, ∞] {GMm|x^2} dx입니다. R은 지구의 반지름, x는 지구 중심까지의 거리입니다. // The work needed to send an object far from Earth is W = ∫[R, ∞] {GMm|x^2} dx, where R is Earth’s radius and x the distance from its centre.
?A 이상적분을 계산하여 W를 G, M, m, R로 나타내세요. // Evaluate the improper integral to write W in terms of G, M, m and R.
+ lim (b→∞) [−{GMm|x}]
+ lim (b→∞) ({GMm|R} − {GMm|b})
+ W = {GMm|R}
?T 처음의 운동 에너지 {1|2}mv^2이 W와 같아지는 탈출 속력 v를 구하고, g = {GM|R^2} = 9.8 m/s², R = 6.4 × 10^6 m로 값을 구하세요. √(125.44) = 11.2 // Find the escape speed v, for which {1|2}mv^2 = W. Evaluate it with g = {GM|R^2} = 9.8 m/s² and R = 6.4 × 10^6 m. √(125.44) = 11.2
+ v^2 = {2GM|R} = 2gR
+ 2 × 9.8 × 6400000 = 125440000
+ v = 11200 m/s, 초속 약 11.2 km // v = 11200 m/s, about 11.2 km/s
+ 물체의 질량 m과는 상관없음 // It does not depend on the mass m
?C 거리가 끝없이 먼데도 필요한 일이 유한한 까닭을 설명하고, 힘이 {1|x}에 비례했다면 어떻게 되었을지 말하세요. // Explain why a finite amount of work is enough for an infinite distance. What would happen if the force were proportional to {1|x}?
+ 힘이 거리의 제곱에 반비례해 멀리서는 거의 0 // The force falls with the square of the distance, so far away it is almost 0
+ {1|x^2}의 적분은 수렴함 // The integral of {1|x^2} converges
+ {1|x}이면 적분이 발산하므로 어떤 속력으로도 벗어날 수 없음 // With {1|x} the integral diverges, so no speed would be enough to escape
@ap6
= 매개변수곡선의 접선 // Tangent to a parametric curve
A x = t^2 + 1, y = t^3 − 3t의 t = 2에서의 접선을 구하고, 접선이 수평인 점을 모두 구하세요. // For x = t^2 + 1, y = t^3 − 3t, find the tangent at t = 2 and every point where the tangent is horizontal.
+ {dy|dx} = {3t^2 − 3|2t}
+ t = 2: 점 (5, 2), 기울기 {9|4} // t = 2: point (5, 2), slope {9|4}
+ y − 2 = {9|4}(x − 5)
+ 3t^2 − 3 = 0에서 t = ±1: (2, −2), (2, 2) // 3t^2 − 3 = 0 gives t = ±1: (2, −2), (2, 2)
= 움직인 거리 // Distance travelled
A 점의 위치가 x = 3 cos 2t, y = 3 sin 2t일 때 0 ≤ t ≤ π 동안의 속력과 움직인 거리를 구하고, 이 곡선이 무엇인지 말하세요. // A particle is at x = 3 cos 2t, y = 3 sin 2t. Find its speed and the distance travelled for 0 ≤ t ≤ π, and name the curve.
+ x′ = −6 sin 2t, y′ = 6 cos 2t
+ 속력 √(36 sin^2 2t + 36 cos^2 2t) = 6 // Speed √(36 sin^2 2t + 36 cos^2 2t) = 6
+ ∫[0, π] 6 dt = 6π
+ 반지름 3인 원을 꼭 한 바퀴 // Exactly one turn around a circle of radius 3
= 같은 길, 다른 여행 // Same path, different journeys
C x = t, y = t^2과 x = t^3, y = t^6은 같은 포물선 위를 움직입니다. 두 움직임이 어떻게 다른지, t = 0에서의 속력을 써서 설명하세요. // x = t, y = t^2 and x = t^3, y = t^6 both move along the same parabola. Explain how the motions differ, using the speed at t = 0.
~ gr; -2.5,2.5,-0.5,5; P1,0,0; p0,0
+ 둘 다 y = x^2을 만족함 // Both satisfy y = x^2
+ 첫째는 t = 0에서 속력 √(1^2 + 0^2) = 1 // The first has speed √(1^2 + 0^2) = 1 at t = 0
+ 둘째는 x′ = 3t^2 = 0, y′ = 6t^5 = 0이라 순간 멈춤 // The second has x′ = 3t^2 = 0 and y′ = 6t^5 = 0, so it stops for an instant
+ 식을 x, y만으로 쓰면 언제 어디에 있는지에 대한 정보가 사라짐 // Eliminating t loses the information about when each point is reached
= 극좌표의 넓이 // Area in polar coordinates
A 곡선 r = 2 + 2 cos θ (심장형)로 둘러싸인 넓이를 구하세요. // Find the area enclosed by the cardioid r = 2 + 2 cos θ.
+ {1|2}∫[0, 2π] (2 + 2 cos θ)^2 dθ
+ {1|2}∫[0, 2π] (4 + 8 cos θ + 4 cos^2 θ) dθ
+ 4 cos^2 θ = 2 + 2 cos 2θ
+ {1|2}(8π + 0 + 4π) = 6π
= 두 극곡선 사이 // Between two polar curves
T 원 r = 3 sin θ의 안쪽이면서 심장형 r = 1 + sin θ의 바깥쪽인 영역의 넓이를 구하세요. // Find the area inside the circle r = 3 sin θ and outside the cardioid r = 1 + sin θ.
+ 3 sin θ = 1 + sin θ에서 sin θ = {1|2}, θ = {π|6}, {5π|6} // 3 sin θ = 1 + sin θ gives sin θ = {1|2}, θ = {π|6}, {5π|6}
+ {1|2}∫ (9 sin^2 θ − (1 + sin θ)^2) dθ
+ 9 sin^2 θ − (1 + sin θ)^2 = 3 − 4 cos 2θ − 2 sin θ
+ [3θ − 2 sin 2θ + 2 cos θ]를 {π|6}에서 {5π|6}까지: 2π // [3θ − 2 sin 2θ + 2 cos θ] from {π|6} to {5π|6}: 2π
+ {1|2} × 2π = π
= 왜 r의 제곱일까 // Why r squared?
C 극좌표의 넓이 공식에 {1|2}r^2 dθ가 나오는 까닭을 아주 좁은 부채꼴로 설명하고, ∫ r dθ로 구하면 안 되는 까닭을 반지름 2인 원으로 보이세요. // Use a very thin sector to explain why polar area uses {1|2}r^2 dθ. Show with a circle of radius 2 why ∫ r dθ is wrong.
~ sec; 28; r; dθ
+ 각이 아주 작은 조각은 반지름 r인 부채꼴과 거의 같음 // A slice with a tiny angle is almost a sector of radius r
+ 부채꼴의 넓이는 {1|2}r^2 dθ // A sector has area {1|2}r^2 dθ
+ r = 2: {1|2}∫[0, 2π] 4 dθ = 4π로 맞음 // For r = 2: {1|2}∫[0, 2π] 4 dθ = 4π, correct
+ ∫[0, 2π] 2 dθ = 4π는 우연히 수가 같지만 단위가 길이이고, r = 3이면 6π로 9π와 다름 // ∫[0, 2π] 2 dθ = 4π matches only by chance; it is a length, and for r = 3 it gives 6π, not 9π
= 벡터함수의 움직임 // A vector-valued motion
A 점의 속도가 v(t) = (2t, 3t^2)이고 t = 1일 때 (3, 2)에 있습니다. 위치함수와, 0 ≤ t ≤ 1 동안 움직인 거리를 구하세요. // A particle has velocity v(t) = (2t, 3t^2) and is at (3, 2) when t = 1. Find its position function and the distance travelled for 0 ≤ t ≤ 1.
+ 위치 (t^2 + C, t^3 + D), C = 2, D = 1 // Position (t^2 + C, t^3 + D) with C = 2, D = 1
+ 속력 √(4t^2 + 9t^4) = t√(4 + 9t^2) // Speed √(4t^2 + 9t^4) = t√(4 + 9t^2)
+ ∫[0, 1] t√(4 + 9t^2) dt = {1|27}[(4 + 9t^2)^(3/2)]
+ {13√(13) − 8|27} ≈ 1.44
= 아래로 볼록할까 // Concavity of a parametric curve
T x = t^2, y = t^3 − 3t일 때 {d²y|dx²}을 구하고, 곡선이 아래로 볼록한 t의 범위를 구하세요. 이 곡선이 자기 자신과 만나는 점과 그 점에서의 두 접선의 기울기도 구하세요. // For x = t^2, y = t^3 − 3t, find {d²y|dx²} and the values of t where the curve is concave up. Also find where the curve crosses itself and the two tangent slopes there.
+ {dy|dx} = {3t^2 − 3|2t} = {3|2}(t − {1|t})
+ t로 미분한 {3|2}(1 + {1|t^2})을 2t로 나눔: {3(t^2 + 1)|4t^3} // Divide its t-derivative {3|2}(1 + {1|t^2}) by 2t: {3(t^2 + 1)|4t^3}
+ t > 0에서 아래로 볼록 // Concave up for t > 0
+ t = ±√(3)이면 둘 다 (3, 0) // t = ±√(3) both give (3, 0)
+ 기울기 {9 − 3|±2√(3)} = ±√(3) // Slopes {9 − 3|±2√(3)} = ±√(3)
= 놀이기구 // An amusement ride
R 놀이기구에 탄 사람의 위치는 t초 뒤 x = 8t − 4 sin 2t, y = 6 − 4 cos 2t (m)입니다. // A rider’s position after t seconds is x = 8t − 4 sin 2t, y = 6 − 4 cos 2t (m).
~ gr; -2,54,-1.5,12; s0,2,0.00354,2.06,0.0282,2.24,0.0944,2.54,0.221,2.94,0.426,3.43,0.725,4,1.13,4.63,1.65,5.31,2.28,6,3.04,6.69,3.92,7.37,4.91,8,6.01,8.57,7.2,9.06,8.47,9.46,9.8,9.76,11.2,9.94,12.6,10,14,9.94,15.3,9.76,16.7,9.46,17.9,9.06,19.1,8.57,20.2,8,21.2,7.37,22.1,6.69,22.8,6,23.5,5.31,24,4.63,24.4,4,24.7,3.43,24.9,2.94,25,2.54,25.1,2.24,25.1,2.06,25.1,2,25.1,2.06,25.2,2.24,25.2,2.54,25.4,2.94,25.6,3.43,25.9,4,26.3,4.63,26.8,5.31,27.4,6,28.2,6.69,29.1,7.37,30,8,31.1,8.57,32.3,9.06,33.6,9.46,34.9,9.76,36.3,9.94,37.7,10,39.1,9.94,40.5,9.76,41.8,9.46,43.1,9.06,44.3,8.57,45.4,8,46.3,7.37,47.2,6.69,48,6,48.6,5.31,49.1,4.63,49.5,4,49.8,3.43,50,2.94,50.2,2.54,50.2,2.24,50.3,2.06,50.3,2; y2; y10
?A 가장 높은 곳과 가장 낮은 곳의 높이와, 처음으로 가장 높아지는 때를 구하세요. // Find the greatest and least heights, and when the rider is first at the top.
+ cos 2t = −1: 6 + 4 = 10 m
+ cos 2t = 1: 6 − 4 = 2 m
+ 2t = π에서 t = {π|2}초 // 2t = π gives t = {π|2} s
?T 속력을 구하는 식을 간단히 하고, 가장 빠를 때와 멈출 때를 찾으세요. // Simplify the formula for speed, and find when the rider is fastest and when at rest.
+ x′ = 8 − 8 cos 2t, y′ = 8 sin 2t
+ 속력^2 = 64(2 − 2 cos 2t) = 256 sin^2 t // Speed^2 = 64(2 − 2 cos 2t) = 256 sin^2 t
+ 속력 16∣sin t∣ // Speed 16∣sin t∣
+ t = {π|2}, 맨 위에서 16 m/s로 가장 빠르고, t = 0, π, 맨 아래에서 멈춤 // Fastest at the top, t = {π|2}, at 16 m/s; at rest at the bottom, t = 0, π
?C 한 주기 동안 달린 거리 32 m가 옆으로 간 거리 8π m보다 긴 까닭을 설명하고, 32 m를 구하는 적분을 쓰세요. // In one cycle the rider travels 32 m but moves only 8π m sideways. Explain why, and write the integral that gives 32 m.
+ ∫[0, π] 16 sin t dt = 32
+ 옆으로만 가지 않고 위아래로도 움직임 // The rider also moves up and down
+ 곡선의 길이는 양 끝을 잇는 선분 8π ≈ 25.1보다 늘 긺 // A curve is always longer than the segment 8π ≈ 25.1 joining its ends
= 레이더와 마이크 // A microphone pattern
R 마이크가 소리를 잡는 범위는 극곡선 r = 6 + 6 cos θ (m)입니다. 가수는 θ = 0 방향에 있습니다. // A microphone picks up sound inside the polar curve r = 6 + 6 cos θ (m). The singer stands in the direction θ = 0.
~ gr; -5,14,-9,9; =; s12,0,11.9,1.04,11.7,2.07,11.4,3.05,10.9,3.98,10.4,4.83,9.7,5.6,8.94,6.26,8.12,6.81,7.24,7.24,6.34,7.55,5.42,7.73,4.5,7.79,3.61,7.74,2.75,7.57,1.95,7.3,1.22,6.93,0.569,6.5,3.67e-16,6,-0.477,5.46,-0.861,4.88,-1.15,4.3,-1.35,3.71,-1.46,3.14,-1.5,2.6,-1.47,2.1,-1.38,1.64,-1.24,1.24,-1.08,0.902,-0.889,0.622,-0.696,0.402,-0.509,0.238,-0.34,0.124,-0.197,0.0529,-0.0898,0.0158,-0.0227,0.00199,-0,0,-0.0227,-0.00199,-0.0898,-0.0158,-0.197,-0.0529,-0.34,-0.124,-0.509,-0.238,-0.696,-0.402,-0.889,-0.622,-1.08,-0.902,-1.24,-1.24,-1.38,-1.64,-1.47,-2.1,-1.5,-2.6,-1.46,-3.14,-1.35,-3.71,-1.15,-4.3,-0.861,-4.88,-0.477,-5.46,-1.1e-15,-6,0.569,-6.5,1.22,-6.93,1.95,-7.3,2.75,-7.57,3.61,-7.74,4.5,-7.79,5.42,-7.73,6.34,-7.55,7.24,-7.24,8.12,-6.81,8.94,-6.26,9.7,-5.6,10.4,-4.83,10.9,-3.98,11.4,-3.05,11.7,-2.07,11.9,-1.04,12,-2.94e-15; p0,0
?A θ = 0, {π|3}, {π|2}, π 방향으로 소리가 잡히는 거리를 구하세요. // Find how far the microphone reaches in the directions θ = 0, {π|3}, {π|2} and π.
+ θ = 0: 12 m
+ θ = {π|3}: 6 + 6 × {1|2} = 9 m
+ θ = {π|2}: 6 m, θ = π: 0 m
?T 소리가 잡히는 넓이를 구하고, 같은 넓이를 덮는 원 모양 마이크의 반지름과 비교하세요. √(1.5) ≈ 1.225 // Find the area covered, and compare with the radius of a circular pattern of the same area. √(1.5) ≈ 1.225
+ {1|2}∫[0, 2π] 36(1 + cos θ)^2 dθ
+ 18(2π + π) = 54π m²
+ πR^2 = 54π에서 R = 6√(1.5) ≈ 7.35 m // πR^2 = 54π gives R = 6√(1.5) ≈ 7.35 m
+ 앞쪽으로는 원보다 훨씬 멀리(12 m) 닿음 // In front it reaches much farther, 12 m
?C 스피커를 마이크의 어느 쪽에 놓아야 하는지, 심장형을 쓰는 까닭과 함께 설명하세요. // Explain where the loudspeakers should be placed and why a cardioid pattern is used.
+ θ = π 방향, 곧 마이크의 뒤쪽 // Behind the microphone, in the direction θ = π
+ 그쪽은 r = 0이라 스피커 소리가 다시 들어가지 않음 // There r = 0, so the sound of the speakers does not come back in
+ 가수 쪽 소리만 크게 잡아 울림(하울링)을 막음 // It picks up the singer and avoids feedback
@ap7
= 비율 판정법 // The ratio test
A 다음 급수가 수렴하는지 비율 판정법으로 판단하세요.  ① ∑ {n^2|3^n}  ② ∑ {n!|5^n} // Use the ratio test on each series.  ① ∑ {n^2|3^n}  ② ∑ {n!|5^n}
+ ① {(n + 1)^2|3^(n + 1)} ÷ {n^2|3^n} = {1|3}({n + 1|n})^2
+ 극한 {1|3} < 1, 수렴 // The limit {1|3} < 1, so it converges
+ ② {(n + 1)!|5^(n + 1)} ÷ {n!|5^n} = {n + 1|5}
+ 끝없이 커지므로 발산 // This grows without limit, so it diverges
= 비교 판정법 // Comparison tests
A ∑ {1|n^2 + 3n}과 ∑ {2n + 1|n^2 + 5}이 수렴하는지 판단하고, 무엇과 비교했는지 쓰세요. // Decide whether ∑ {1|n^2 + 3n} and ∑ {2n + 1|n^2 + 5} converge, naming the series you compare with.
+ {1|n^2 + 3n} < {1|n^2}
+ ∑ {1|n^2}은 p = 2 > 1이라 수렴, 그러므로 첫째도 수렴 // ∑ {1|n^2} converges (p = 2 > 1), so the first converges
+ {2n + 1|n^2 + 5} ÷ {1|n} → 2, 0이 아닌 유한한 값 // {2n + 1|n^2 + 5} ÷ {1|n} → 2, finite and not 0
+ ∑ {1|n}이 발산하므로 둘째도 발산 // ∑ {1|n} diverges, so the second diverges
= 어떤 판정법을 쓸까 // Which test first?
C 급수를 보고 판정법을 고르는 순서를 설명하고, ∑ {n|2n + 1}, ∑ {1|n^1.5}, ∑ {(−1)^n|√(n)}, ∑ {2^n|n!}에 하나씩 짝지으세요. // Describe an order for choosing a convergence test, and match one test to each of ∑ {n|2n + 1}, ∑ {1|n^1.5}, ∑ {(−1)^n|√(n)} and ∑ {2^n|n!}.
+ 먼저 항이 0으로 가는지: {n|2n + 1} → {1|2}이라 발산 // First check whether the terms go to 0: {n|2n + 1} → {1|2}, so it diverges
+ {1|n^p} 모양이면 p급수: p = 1.5라 수렴 // For {1|n^p} use the p-series rule: p = 1.5 converges
+ 부호가 번갈아 바뀌면 교대급수 판정법: 0으로 줄어들어 수렴 // For alternating signs use the alternating series test: the terms shrink to 0, so it converges
+ 계승이나 거듭제곱이 있으면 비율 판정법: 비 {2|n + 1} → 0이라 수렴 // For factorials and powers use the ratio test: {2|n + 1} → 0, so it converges
= 적분 판정법 // The integral test
A ∑ {1|n^2}(n = 1부터)이 수렴함을 적분 판정법으로 보이고, 합이 1과 2 사이임을 설명하세요. // Use the integral test to show that ∑ {1|n^2} from n = 1 converges, and explain why its sum lies between 1 and 2.
~ gr; -0.3,6.4,-0.2,1.25; b0,0,1,1; b1,0,2,0.25; b2,0,3,0.111; b3,0,4,0.0625; b4,0,5,0.04; J0.95,6.2|I1,2; x1; x2; x3; y1
+ {1|x^2}은 양수이고 연속이며 감소함 // {1|x^2} is positive, continuous and decreasing
+ ∫[1, ∞] {1|x^2} dx = 1이므로 수렴 // ∫[1, ∞] {1|x^2} dx = 1, so the series converges
+ 둘째 항부터의 직사각형은 곡선 아래에 들어가 합이 1보다 작음 // The rectangles from the second term on fit under the curve, so they add to less than 1
+ 첫 항 1을 더하면 1보다 크고 2보다 작음 // Adding the first term 1 gives a sum between 1 and 2
= 교대급수의 오차 // Error of an alternating series
T 1 − {1|4} + {1|9} − {1|16} + …의 합을 처음 네 항으로 어림하고 오차의 한계를 구하세요. 오차가 0.001보다 작으려면 몇 항을 더해야 할까요? // Estimate 1 − {1|4} + {1|9} − {1|16} + … with four terms and give a bound for the error. How many terms keep the error below 0.001?
+ 1 − 0.25 + 0.1111 − 0.0625 = 0.7986
+ 항의 크기가 줄어 0으로 가므로 오차는 다음 항보다 작음 // The terms shrink to 0, so the error is less than the next term
+ 오차 < {1|25} = 0.04, 참값은 0.7986보다 큼 // Error < {1|25} = 0.04, and the true sum is greater than 0.7986
+ {1|(n + 1)^2} < 0.001에서 (n + 1)^2 > 1000 // {1|(n + 1)^2} < 0.001 needs (n + 1)^2 > 1000
+ 32^2 = 1024이므로 31항 // 32^2 = 1024, so 31 terms
= 절대수렴과 조건수렴 // Absolute and conditional convergence
C ∑ {(−1)^n|n}과 ∑ {(−1)^n|n^2}을 예로 들어 절대수렴과 조건수렴의 차이를 설명하세요. // Use ∑ {(−1)^n|n} and ∑ {(−1)^n|n^2} to explain the difference between absolute and conditional convergence.
+ 절댓값을 씌운 급수도 수렴하면 절대수렴 // Absolute: the series of absolute values also converges
+ ∑ {1|n^2}이 수렴하므로 뒤의 것은 절대수렴 // ∑ {1|n^2} converges, so the second is absolutely convergent
+ 앞의 것은 교대급수라 수렴하지만 ∑ {1|n}은 발산: 조건수렴 // The first converges as an alternating series but ∑ {1|n} diverges: conditional
+ 조건수렴은 양수와 음수가 서로 지워 준 덕분에 수렴함 // Conditional convergence depends on positive and negative terms cancelling
= p에 따라 // A series with a parameter
A ∑ {n|(n^2 + 1)^p}이 수렴하는 p의 범위를 구하세요. // For which p does ∑ {n|(n^2 + 1)^p} converge?
+ n이 크면 {n|(n^2 + 1)^p}은 {1|n^(2p − 1)}과 비슷함 // For large n, {n|(n^2 + 1)^p} behaves like {1|n^(2p − 1)}
+ 둘의 비의 극한은 1 // The limit of their ratio is 1
+ 2p − 1 > 1에서 p > 1 // 2p − 1 > 1 gives p > 1
= 발산하지만 아주 느린 // Slow divergence
T 조화급수 1 + {1|2} + {1|3} + …의 부분합 Sₙ에 대해 ln(n + 1) < Sₙ < 1 + ln n임을 적분으로 설명하고, Sₙ이 10을 넘으려면 n이 적어도 얼마보다 커야 하는지 구하세요. e^9 ≈ 8103 // For the partial sums Sₙ of 1 + {1|2} + {1|3} + …, use integrals to explain why ln(n + 1) < Sₙ < 1 + ln n. Then give a lower bound for n if Sₙ > 10. e^9 ≈ 8103
~ gr; -0.3,6.4,-0.2,1.25; b1,0,2,1; b2,0,3,0.5; b3,0,4,0.333; b4,0,5,0.25; b5,0,6,0.2; J0.85,6.2|I1,1; x1; x2; x3; x4; x5; x6; y1
+ 폭 1, 높이 {1|k}인 직사각형이 곡선 위로 나오게 놓으면 Sₙ > ∫[1, n + 1] {1|x} dx // Rectangles of width 1 and height {1|k} rising above the curve give Sₙ > ∫[1, n + 1] {1|x} dx
+ 그러므로 Sₙ > ln(n + 1) // So Sₙ > ln(n + 1)
+ 한 칸 왼쪽으로 옮기면 첫 항을 뺀 나머지가 곡선 아래에 들어가 Sₙ − 1 < ln n // Shifted one unit left, all but the first lie under the curve: Sₙ − 1 < ln n
+ 10 < 1 + ln n에서 n > e^9 ≈ 8103 // 10 < 1 + ln n gives n > e^9 ≈ 8103
= 튀는 공의 시간 // Time for a bouncing ball
R 공을 5 m 높이에서 떨어뜨리면 튈 때마다 앞 높이의 0.64배까지 올라갑니다. h m를 떨어지는 데 걸리는 시간은 √({h|5})초입니다. // A ball is dropped from 5 m and each bounce reaches 0.64 of the height before. Falling h metres takes √({h|5}) seconds.
?A 처음 떨어지는 시간과, 첫 번째로 튀어 올랐다가 내려오는 시간을 구하세요. // Find the time of the first fall, and the time of the first bounce up and down.
+ √({5|5}) = 1초 // √({5|5}) = 1 s
+ 첫 번째 높이 5 × 0.64 = 3.2 m // First bounce height: 5 × 0.64 = 3.2 m
+ 2√({3.2|5}) = 1.6초 // 2√({3.2|5}) = 1.6 s
?T 공이 멈출 때까지 걸리는 시간과 움직인 거리를 급수로 구하세요. // Use series to find the total time until the ball stops and the total distance it travels.
+ 시간: 1 + 1.6 + 1.6 × 0.8 + 1.6 × 0.8^2 + … // Time: 1 + 1.6 + 1.6 × 0.8 + 1.6 × 0.8^2 + …
+ 1 + 1.6 ÷ (1 − 0.8) = 9초 // 1 + 1.6 ÷ (1 − 0.8) = 9 s
+ 거리: 5 + 6.4 + 6.4 × 0.64 + … // Distance: 5 + 6.4 + 6.4 × 0.64 + …
+ 5 + 6.4 ÷ (1 − 0.64) ≈ 22.8 m // 5 + 6.4 ÷ (1 − 0.64) ≈ 22.8 m
?C 공이 끝없이 여러 번 튀는데 9초 만에 멈출 수 있는 까닭을 설명하세요. // Explain how the ball can bounce infinitely many times and yet stop after 9 seconds.
+ 튀는 시간이 매번 0.8배로 줄어듦 // Each bounce takes 0.8 of the time of the one before
+ 공비가 1보다 작은 등비급수라 합이 유한함 // It is a geometric series with ratio below 1, so its sum is finite
+ 실제로는 아주 작은 튐은 사라지므로 이 식은 모형임 // In reality the tiniest bounces vanish, so this is a model
= 책 쌓기 // Stacking books
R 길이가 같은 책을 책상 끝에 쌓을 때, n권으로 내밀 수 있는 가장 긴 길이는 책 길이의 {1|2}(1 + {1|2} + {1|3} + … + {1|n})배입니다. // Stacking n identical books at a table edge, the greatest overhang is {1|2}(1 + {1|2} + {1|3} + … + {1|n}) book lengths.
~ gr; -7,8,-1,5; !; s-7,0,0,0,0,-0.9; d0,0,0,4.6; b-5.25,0,0.75,0.9; b-4.25,0.9,1.75,1.8; b-2.75,1.8,3.25,2.7; b0.25,2.7,6.25,3.6
?A 4권일 때 책이 책상 밖으로 모두 나갈 수 있는지 계산하세요. // Can the top book of a stack of 4 be completely past the edge? Calculate.
+ 1 + {1|2} + {1|3} + {1|4} = {25|12}
+ {1|2} × {25|12} = {25|24}
+ 1보다 크므로 맨 위의 책은 책상을 완전히 벗어날 수 있음 // More than 1, so the top book can be completely past the edge
?T 책이 충분히 많으면 얼마든지 멀리 내밀 수 있음을 설명하고, 책 길이의 2배를 내미는 데 필요한 권수를 구하세요. 1 + {1|2} + … + {1|30} ≈ 3.995, {1|31} ≈ 0.032 // Explain why enough books can reach any distance, and find how many are needed for an overhang of 2 book lengths. 1 + {1|2} + … + {1|30} ≈ 3.995, {1|31} ≈ 0.032
+ 조화급수는 발산하므로 합이 어떤 수도 넘음 // The harmonic series diverges, so its sum passes any number
+ {1|2}Sₙ ≥ 2이려면 Sₙ ≥ 4 // {1|2}Sₙ ≥ 2 needs Sₙ ≥ 4
+ 3.995 + 0.032 = 4.027
+ 31권 // 31 books
?C 이론으로는 끝없이 멀리 갈 수 있는데 실제로는 어려운 까닭을 급수의 성질로 설명하세요. // In theory the stack can reach any distance. Use the nature of the series to explain why this is hard in practice.
+ 조화급수는 아주 느리게 커짐, ln n과 비슷함 // The harmonic series grows extremely slowly, like ln n
+ 내미는 길이를 조금 늘리는 데 필요한 책이 몇 배씩 늘어남 // Each small gain needs several times as many books
+ 책이 완전히 똑같고 정확하게 놓여야 한다는 가정도 필요함 // It also assumes perfectly equal books placed exactly
@ap8
= 테일러 다항식 // A Taylor polynomial
A f(x) = √(x)의 x = 4에서의 이차 테일러 다항식을 구하고, 이를 써서 √(4.4)를 어림하세요. // Find the second-degree Taylor polynomial of f(x) = √(x) about x = 4, and use it to estimate √(4.4).
+ f(4) = 2, f′(4) = {1|4}, f″(4) = −{1|32}
+ 2 + {1|4}(x − 4) − {1|64}(x − 4)^2
+ 2 + 0.25 × 0.4 − 0.16 ÷ 64 = 2.0975
= 아는 급수를 바꾸어 쓰기 // Using known series
A e^x의 매클로린 급수를 써서 e^(−x^2)의 처음 네 항을 구하고, ∫[0, 1] e^(−x^2) dx를 네 항으로 어림하세요. // Use the Maclaurin series of e^x to find four terms for e^(−x^2), and use them to estimate ∫[0, 1] e^(−x^2) dx.
+ e^(−x^2) = 1 − x^2 + {x^4|2} − {x^6|6} + …
+ ∫[0, 1]에서 1 − {1|3} + {1|10} − {1|42} // Over [0, 1]: 1 − {1|3} + {1|10} − {1|42}
+ 1 − 0.3333 + 0.1 − 0.0238 = 0.7429
= 다항식이 함수를 닮는 까닭 // Why the polynomial fits
C 테일러 다항식의 계수가 {f⁽ⁿ⁾(a)|n!}인 까닭을, x = a에서 무엇이 같아지는지로 설명하세요. n!은 왜 필요한가요? // Explain why the Taylor coefficients are {f⁽ⁿ⁾(a)|n!} in terms of what must match at x = a. Why is the n! needed?
~ gr; -3,3,-1,6; E2.71828,0,1; P1,1; P0.5,1,1; p0,1
+ x = a에서 함숫값, 기울기, 휘는 정도, …가 모두 같도록 맞춤 // The value, slope, bend and so on are made equal at x = a
+ c(x − a)^n을 n번 미분하면 n! × c // Differentiating c(x − a)^n n times gives n! × c
+ 이것이 f의 n번째 도함수와 같으려면 n!으로 나누어야 함 // To equal the n-th derivative of f, divide by n!
+ 차수를 높일수록 더 넓은 곳에서 함수와 가까워짐 // Higher degrees stay close to the function over a wider interval
= 수렴 구간 // Interval of convergence
A ∑ {(x − 2)^n|n 3^n} (n = 1부터)의 수렴 반지름과 수렴 구간을 구하세요. 양 끝도 확인하세요. // Find the radius and interval of convergence of ∑ {(x − 2)^n|n 3^n} from n = 1. Check both endpoints.
~ nl; -3; 7; 1; c2
+ 비의 극한 {∣x − 2∣|3} < 1에서 반지름 3 // Ratio limit {∣x − 2∣|3} < 1, so the radius is 3
+ −1 < x < 5
+ x = 5: ∑ {1|n}, 발산 // x = 5: ∑ {1|n} diverges
+ x = −1: ∑ {(−1)^n|n}, 수렴, 구간은 −1 ≤ x < 5 // x = −1: ∑ {(−1)^n|n} converges, so the interval is −1 ≤ x < 5
= 라그랑주 오차 // The Lagrange error bound
T cos x를 1 − {x^2|2}으로 어림할 때 ∣x∣ ≤ 0.5에서 오차의 한계를 구하고, 오차가 0.0001보다 작게 되는 x의 범위를 구하세요. 0.0024^(1/4) ≈ 0.221 // cos x is estimated by 1 − {x^2|2}. Bound the error for ∣x∣ ≤ 0.5, and find the values of x that keep it below 0.0001. 0.0024^(1/4) ≈ 0.221
+ x^3의 계수는 0이므로 사차 항까지 봄 // The x^3 coefficient is 0, so use the fourth-degree remainder
+ ∣cos의 네 번째 도함수∣ ≤ 1이므로 오차 ≤ {∣x∣^4|24} // The fourth derivative of cos is at most 1 in size, so the error ≤ {∣x∣^4|24}
+ {0.5^4|24} ≈ 0.0026
+ x^4 < 0.0024에서 ∣x∣ < 0.221 // x^4 < 0.0024 gives ∣x∣ < 0.221
= 급수로 구하는 극한 // Limits from series
C lim (x→0) {x − sin x|x^3}을 급수로 구하고, 로피탈의 정리를 여러 번 쓰는 것보다 급수가 보여 주는 것이 더 많은 까닭을 설명하세요. // Find lim (x→0) {x − sin x|x^3} with a series, and explain what the series shows that repeated use of L’Hôpital’s rule does not.
+ sin x = x − {x^3|6} + {x^5|120} − …
+ x − sin x = {x^3|6} − {x^5|120} + …
+ x^3으로 나누면 {1|6} − {x^2|120} + … → {1|6} // Dividing by x^3: {1|6} − {x^2|120} + … → {1|6}
+ 급수는 x − sin x가 0 가까이에서 {x^3|6}처럼 움직인다는 것과 그다음 오차까지 보여 줌 // The series also shows that x − sin x behaves like {x^3|6} near 0, and the size of the next error
= 등비급수에서 만든 급수 // From a geometric series
A {1|1 + x^2}의 급수를 적분하여 arctan x의 매클로린 급수를 구하고, x = 1을 넣어 π를 나타내는 급수를 쓰세요. // Integrate the series of {1|1 + x^2} to find the Maclaurin series of arctan x, then put x = 1 to get a series for π.
+ {1|1 + x^2} = 1 − x^2 + x^4 − x^6 + …
+ arctan x = x − {x^3|3} + {x^5|5} − {x^7|7} + …
+ arctan 1 = {π|4}
+ π = 4(1 − {1|3} + {1|5} − {1|7} + …)
= 급수로 푸는 미분방정식 // A differential equation by series
T y′ = x + y, y(0) = 1의 해를 y = 1 + a₁x + a₂x^2 + a₃x^3 + …으로 놓고 a₁, a₂, a₃을 구하세요. 이를 써서 y(0.2)를 어림하고 정확한 해 y = 2e^x − x − 1과 비교하세요. e^0.2 ≈ 1.2214 // Let y = 1 + a₁x + a₂x^2 + a₃x^3 + … solve y′ = x + y with y(0) = 1. Find a₁, a₂, a₃, estimate y(0.2), and compare with the exact y = 2e^x − x − 1. e^0.2 ≈ 1.2214
+ a₁ + 2a₂x + 3a₃x^2 + … = 1 + (1 + a₁)x + a₂x^2 + …
+ a₁ = 1, 2a₂ = 2에서 a₂ = 1, 3a₃ = 1에서 a₃ = {1|3} // a₁ = 1; 2a₂ = 2, so a₂ = 1; 3a₃ = 1, so a₃ = {1|3}
+ 1 + 0.2 + 0.04 + {0.008|3} ≈ 1.2427
+ 정확한 값 2 × 1.2214 − 1.2 = 1.2428 // Exact value: 2 × 1.2214 − 1.2 = 1.2428
= 계산기는 어떻게 sin을 알까 // How a calculator finds sine
R 계산기는 sin x를 다항식 x − {x^3|6} + {x^5|120}으로 어림할 수 있습니다. // A calculator can estimate sin x with the polynomial x − {x^3|6} + {x^5|120}.
~ gr; -5.6,5.6,-2.4,2.4; S1,1,0; j-3.75,3.75|P0.0083333,0,-0.1666667,0,1,0; x3; x-3; y1
?A x = 0.3일 때 다항식의 값을 소수 여섯째 자리까지 구하세요. // Find the value of the polynomial at x = 0.3 to six decimal places.
+ {0.027|6} = 0.0045
+ {0.00243|120} ≈ 0.000020
+ 0.3 − 0.0045 + 0.00002 = 0.29552
?T x = 0.3에서와 x = 3에서 오차의 한계를 교대급수로 구하고, x = 3일 때 어떻게 하면 정확하게 구할 수 있는지 방법을 찾으세요. // Use the alternating series bound to find the error at x = 0.3 and at x = 3. Suggest a way to find sin 3 accurately.
+ 다음 항은 {x^7|5040} // The next term is {x^7|5040}
+ x = 0.3: {0.0002187|5040} ≈ 0.00000004
+ x = 3: {2187|5040} ≈ 0.43, 쓸 수 없음 // x = 3: {2187|5040} ≈ 0.43, useless
+ sin 3 = sin(π − 3) = sin 0.1416을 쓰면 다시 아주 정확함 // Use sin 3 = sin(π − 3) = sin 0.1416, which is very accurate again
?C 다항식의 그래프와 sin의 그래프를 견주어, 0에서 멀어질수록 어림이 나빠지는 까닭을 설명하세요. // Compare the graphs and explain why the estimate gets worse farther from 0.
+ 계수를 x = 0에서 맞추었기 때문 // The coefficients were matched at x = 0
+ 멀리 가면 버린 항 x^7, x^9, …이 커짐 // Far away, the dropped terms x^7, x^9, … become large
+ 다항식은 끝없이 커지지만 sin은 −1과 1 사이에 머묾 // A polynomial grows without limit, while sine stays between −1 and 1
= 흔들이의 주기 // The period of a pendulum
R 흔들이의 정확한 운동은 θ″ = −{g|L} sin θ이지만, 물리책은 작은 각에서 sin θ ≈ θ로 바꾸어 씁니다. // The exact motion of a pendulum is θ″ = −{g|L} sin θ, but physics books replace sin θ with θ for small angles.
~ gr; -4,6,-7.2,1; !; =; d0,0,0,-6; s0,0,2.05,-5.64; p2.05,-5.64; s-1.5,0,1.5,0; t0.15,-3.4,θ; t1.4,-2.4,L
?A θ = 0.1과 θ = 0.5 (라디안)일 때 {θ^3|6}으로 두 값의 차를 어림하세요. // Use {θ^3|6} to estimate the difference between θ and sin θ at θ = 0.1 and θ = 0.5 (radians).
+ sin θ = θ − {θ^3|6} + …
+ {0.1^3|6} ≈ 0.00017
+ {0.5^3|6} ≈ 0.0208
?T sin θ ≈ θ의 상대 오차가 약 {θ^2|6}임을 보이고, 오차가 1%보다 작은 각을 도로 구하세요. √(0.06) ≈ 0.245 // Show that the relative error of sin θ ≈ θ is about {θ^2|6}, and find the angles (in degrees) with an error below 1%. √(0.06) ≈ 0.245
+ {θ^3|6} ÷ θ = {θ^2|6}
+ {θ^2|6} < 0.01에서 θ^2 < 0.06 // {θ^2|6} < 0.01 gives θ^2 < 0.06
+ θ < 0.245
+ 0.245 × {180|π} ≈ 14.0, 약 14° // 0.245 × {180|π} ≈ 14.0, about 14°
?C 크게 흔들리는 흔들이의 주기가 공식 T = 2π√({L|g})보다 긴 까닭을 sin θ와 θ의 크기를 견주어 설명하세요. // Compare sin θ with θ to explain why a pendulum with a large swing has a longer period than T = 2π√({L|g}).
+ θ > 0이면 sin θ < θ // For θ > 0, sin θ < θ
+ 되돌리는 힘이 공식이 가정한 것보다 약함 // The restoring force is weaker than the formula assumes
+ 가운데로 돌아오는 데 더 오래 걸려 주기가 길어짐 // It takes longer to return to the middle, so the period is longer
`);
