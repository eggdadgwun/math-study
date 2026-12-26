/* 개념 노트·만화·과목 표시 (AP 단원 ap1~ap8). 형식은 notes-1.js 참고 */
(function (G) {
  const MS = G.MS, N = MS.noteText = MS.noteText || {};

  N.ap1 = `
# 음함수 // Implicit curves
y = … 꼴로 풀지 않고 x와 y가 섞인 채로 둔 식입니다. // The equation keeps x and y mixed instead of solving for y.
= x^2 + y^2 = 25
# y를 미분하면 y′ 이 붙는다 // Every y brings a y′
y도 x에 따라 변하므로 합성함수처럼 미분합니다. // y changes with x, so use the chain rule.
= (y^2)′ = 2y y′,  (y^3)′ = 3y^2 y′
# x와 y가 곱해진 항 // Products of x and y
곱의 미분법을 씁니다. // Use the product rule.
= (xy)′ = y + x y′
# 역함수의 미분 // Derivative of an inverse
x와 y가 자리를 바꾸므로 기울기도 뒤집힙니다. // x and y swap places, so the slope flips.
= f(a) = b → (f⁻¹)′(b) = {1|f′(a)}
# 역삼각함수의 미분 // Inverse trig derivatives
= (arcsin x)′ = {1|√(1 − x^2)},  (arctan x)′ = {1|1 + x^2}
? 곡선 x^2 + y^2 = 25 위의 점 (3, 4)에서 접선의 기울기는? // Slope of x^2 + y^2 = 25 at (3, 4)?
> 2x + 2y y′ = 0
> y′ = −{x|y} = −{3|4}
? 곡선 x^2 + xy + y^2 = 7 위의 점 (1, 2)에서 y′ 의 값은? // Find y′ on x^2 + xy + y^2 = 7 at (1, 2).
> 2x + y + x y′ + 2y y′ = 0
> 2 + 2 + y′ + 4y′ = 0 → y′ = −{4|5}
? f(x) = x^3 + x 일 때 (f⁻¹)′(2) 의 값은? // If f(x) = x^3 + x, find (f⁻¹)′(2).
> f(1) = 2 이므로 a = 1 // f(1) = 2, so a = 1
> f′(1) = 3 + 1 = 4 → 답 {1|4} // f′(1) = 3 + 1 = 4 → answer {1|4}
! (y^2)′ = 2y 로 끝내기 → y′ 을 곱해야 합니다. // Stopping at (y^2)′ = 2y. Multiply by y′ as well.
! (f⁻¹)′(b) 에서 f′(b) 를 쓰기 → f(a) = b 가 되는 a 를 먼저 찾습니다. // Using f′(b) for (f⁻¹)′(b). First find a with f(a) = b.
o 원 x^2 + y^2 = 1 의 점 (0, 1)에서 접선의 기울기는 0이다. // The tangent to x^2 + y^2 = 1 at (0, 1) has slope 0.
x (xy)′ = y′ 이다. → 곱의 미분이므로 y + x y′ 입니다. // (xy)′ = y′. → It is a product: y + x y′.
o 곡선 y = arctan x 의 원점에서의 기울기는 1이다. // The curve y = arctan x has slope 1 at the origin.`;

  N.ap2 = `
# 관련 변화율 // Related rates
두 양이 이어져 있으면 빠르기도 이어져 있습니다. 식을 시간 t로 미분합니다. // Linked quantities have linked rates. Differentiate in time t.
= A = πr^2 → {dA|dt} = 2πr {dr|dt}
# 푸는 순서 // The order of work
그림 → 식 → t로 미분 → 숫자 넣기 순서입니다. // Sketch, equation, differentiate in t, then numbers.
# 로피탈 정리 // L’Hospital’s Rule
{0|0} 이나 {∞|∞} 꼴일 때만 위와 아래를 따로 미분합니다. // Only for {0|0} or {∞|∞}: differentiate top and bottom separately.
= lim {f(x)|g(x)} = lim {f′(x)|g′(x)}
# 0 × ∞ 꼴 // The form 0 × ∞
한쪽을 분모로 내려 분수로 바꿉니다. // Move one factor into the denominator.
= x ln x = {ln x|1/x}
# 접선으로 어림하기 // Linear approximation
가까운 곳에서는 접선이 곡선과 거의 같습니다. // Close to the point, the tangent is almost the curve.
= f(x) ≈ f(a) + f′(a)(x − a)
? 원의 반지름이 1초에 2 cm씩 늘어납니다. r = 5 cm 일 때 넓이의 변화율은? // A radius grows 2 cm each second. How fast is the area growing at r = 5 cm?
> {dA|dt} = 2πr {dr|dt}
> 2π × 5 × 2 = 20π (cm²/s)
? 길이 5 m인 사다리의 아래쪽이 1초에 1 m씩 밀려납니다. 벽에서 3 m일 때 위쪽의 빠르기는? // The foot of a 5 m ladder slides out at 1 m/s. How fast is the top moving when the foot is 3 m from the wall?
> x^2 + y^2 = 25, x = 3 이면 y = 4 // x^2 + y^2 = 25, and x = 3 gives y = 4
> 2x x′ + 2y y′ = 0 → 6 + 8y′ = 0
> y′ = −{3|4} (내려감) // y′ = −{3|4} (going down)
? x → 0 일 때 {1 − cos x|x^2} 의 극한은? // Find the limit of {1 − cos x|x^2} as x → 0.
> {0|0} 꼴 → {sin x|2x} // {0|0} form → {sin x|2x}
> 아직 {0|0} → {cos x|2} → {1|2} // still {0|0} → {cos x|2} → {1|2}
! 숫자를 먼저 넣고 미분하기 → 상수가 되어 변화율이 0이 됩니다. // Plugging numbers in before differentiating. They become constants with rate 0.
! {0|0} 꼴이 아닌데 로피탈 정리 쓰기 → 그냥 대입하면 됩니다. // Using the rule when it is not {0|0}. Just substitute.
o A = πr^2 이면 {dA|dt} = 2πr {dr|dt} 이다. // If A = πr^2 then {dA|dt} = 2πr {dr|dt}.
x 로피탈 정리는 몫의 미분법을 쓴다. → 위와 아래를 따로 미분합니다. // L’Hospital’s Rule uses the quotient rule. → Differentiate top and bottom separately.
o √(4.1) 은 약 2.025 이다. // √(4.1) is about 2.025.`;

  N.ap3 = `
# 미분방정식 // Differential equations
기울기에 대한 식이고, 답은 숫자가 아니라 함수입니다. // It is an equation about slope, and its answer is a function.
= y′ = 2x → y = x^2 + C
# 기울기장 // Slope fields
점마다 그 자리의 기울기를 짧은 선으로 그린 그림입니다. // A picture with a short line of the right slope at each point.
= y′ = x → (1, 0): 1,  (−1, 0): −1
# 변수분리 // Separation of variables
y는 왼쪽, x는 오른쪽에 모아 양변을 적분합니다. // Gather y on the left, x on the right, and integrate both sides.
= {dy|dx} = {x|y} → y dy = x dx
# 지수적 증가와 감소 // Exponential growth and decay
양에 비례해서 변하면 지수함수가 됩니다. // Change in proportion to size gives an exponential.
= y′ = ky → y = Ae^(kt)
# 오일러 방법 // Euler’s method
기울기만큼 조금씩 걸어가며 값을 어림합니다. // Walk in small steps along the slope to estimate a value.
= 새 y = 지금 y + 기울기 × h // new y = old y + slope × h
# 로지스틱 모형 (BC) // Logistic growth (BC)
한계 M에 가까워지면 느려집니다. y = {M|2} 일 때 가장 빠릅니다. // Growth slows near the limit M and is fastest at y = {M|2}.
= {dy|dt} = ky(1 − {y|M})
? 푸세요: {dy|dx} = {x|y}, y(0) = 2 // Solve {dy|dx} = {x|y}, y(0) = 2
> y dy = x dx → {y^2|2} = {x^2|2} + C
> x = 0, y = 2 → C = 2
> y = √(x^2 + 4)
? 세균 100마리가 3시간마다 2배가 됩니다. 9시간 뒤에는? // 100 bacteria double every 3 hours. How many after 9 hours?
> 9 ÷ 3 = 3번 2배 // 9 ÷ 3 = 3 doublings
> 100 × 2^3 = 800
? y′ = x + y, y(0) = 1 일 때 h = 0.5 로 두 걸음 걸어 y(1)을 어림하세요. // For y′ = x + y, y(0) = 1, take two steps of h = 0.5 to estimate y(1).
> 1 + 1 × 0.5 = 1.5
> 1.5 + (0.5 + 1.5) × 0.5 = 2.5
! C를 마지막에 더하기: y = e^(kt) + C → 적분하자마자 붙이면 y = Ae^(kt) 가 됩니다. // Adding C at the end, y = e^(kt) + C. Add it right after integrating and you get y = Ae^(kt).
! y′ = ky 를 "매번 같은 양이 는다"로 읽기 → 매번 같은 배수가 됩니다. // Reading y′ = ky as adding the same amount. It multiplies by the same factor.
o y = e^(3t) 는 y′ = 3y 의 해이다. // y = e^(3t) solves y′ = 3y.
x y′ = x + y 는 변수분리로 풀 수 있다. → 더하기로 묶여 x와 y를 나눌 수 없습니다. // y′ = x + y can be separated. → The sum keeps x and y tied together.
o 로지스틱 모형은 y = {M|2} 에서 가장 빨리 자란다. // Logistic growth is fastest at y = {M|2}.`;

  N.ap4 = `
# 함수의 평균값 // Average value
넓이는 그대로 두고 직사각형으로 고르게 편 높이입니다. // The height of a rectangle with the same area.
= 평균값 = {1|b − a} ∫[a, b] f(x) dx // average = {1|b − a} ∫[a, b] f(x) dx
# 적분의 평균값 정리 // Mean value theorem for integrals
f가 연속이면 평균값과 높이가 같은 곳 c가 꼭 있습니다. // If f is continuous, some c has exactly the average height.
= f(c) = {1|b − a} ∫[a, b] f(x) dx
# 원판 방법 // Disc method
x축 둘레로 돌리면 단면이 원입니다. // Spinning about the x-axis makes circular slices.
= V = π ∫[a, b] r^2 dx
# 구멍 난 원판 // Washer method
바깥 원의 넓이에서 안쪽 원의 넓이를 뺍니다. // Subtract the inner circle from the outer circle.
= V = π ∫[a, b] (R^2 − r^2) dx
# 단면을 아는 입체 // Known cross-sections
돌리지 않아도 단면의 넓이를 적분하면 부피입니다. // Even without spinning, integrate the area of the slices.
= V = ∫[a, b] A(x) dx
? f(x) = x^2 의 구간 [0, 3]에서 평균값은? // Average value of f(x) = x^2 on [0, 3]?
> ∫[0, 3] x^2 dx = 9
> 9 ÷ 3 = 3
? y = √(x) (0 ≤ x ≤ 4)를 x축 둘레로 돌린 부피는? // Spin y = √(x), 0 ≤ x ≤ 4, about the x-axis. Volume?
> 반지름 r = √(x), r^2 = x // radius r = √(x), r^2 = x
> π ∫[0, 4] x dx = 8π
? y = x 와 y = x^2 사이를 x축 둘레로 돌린 부피는? // Spin the region between y = x and y = x^2 about the x-axis. Volume?
> 0 과 1 사이에서 R = x, r = x^2 // Between 0 and 1: R = x, r = x^2
> π ∫[0, 1] (x^2 − x^4) dx = {2π|15}
! 평균값을 양 끝값의 평균으로 구하기 → 적분을 구간의 길이로 나눕니다. // Averaging the two end values. Divide the integral by the width.
! (R − r)^2 으로 계산하기 → 각각 제곱한 뒤 뺍니다: R^2 − r^2 // Using (R − r)^2. Square first, then subtract: R^2 − r^2.
o f(x) = 5 의 평균값은 어느 구간에서나 5이다. // The average of f(x) = 5 is 5 on every interval.
x 회전체의 부피는 π ∫[a, b] f(x) dx 이다. → 원의 넓이이므로 f(x)를 제곱합니다. // The volume is π ∫[a, b] f(x) dx. → Slices are circles, so square f(x).
o 단면이 한 변 s인 정사각형이면 부피는 ∫[a, b] s^2 dx 이다. // If slices are squares of side s, the volume is ∫[a, b] s^2 dx.`;

  N.ap5 = `
# 부분분수 // Partial fractions
분모가 곱으로 되어 있으면 쉬운 분수 두 개로 나눕니다. // A factored denominator splits into two easy fractions.
= {1|x(x + 1)} = {1|x} − {1|x + 1}
# 가리기 방법 // The cover-up method
A를 구할 때는 A의 분모를 손으로 가리고, 그것을 0으로 만드는 x를 넣습니다. // To find A, cover its factor and plug in the x that makes it 0.
# 부분분수로 적분하기 // Integrating the pieces
조각마다 ln이 됩니다. // Each piece becomes a ln.
= ∫ {A|x − a} dx = A ln |x − a| + C
# 이상적분 // Improper integrals
∞ 대신 t까지 적분하고, 마지막에 t를 ∞로 보냅니다. // Integrate up to t, then let t go to ∞.
= ∫[1, ∞] f(x) dx = lim (t→∞) ∫[1, t] f(x) dx
# p 로 판단하기 // The p rule
= ∫[1, ∞] {1|x^p} dx = {1|p − 1} (p > 1)
p가 1 이하이면 끝없이 커집니다. // For p of 1 or less it grows without limit.
# 끝에서 치솟는 함수 // Functions that blow up
값이 ∞로 가는 끝도 극한으로 다가갑니다. // Approach an endpoint where f blows up with a limit too.
= ∫[0, 1] {1|√(x)} dx = 2
? {5x + 1|(x − 1)(x + 2)} 을 부분분수로 나누세요. // Split {5x + 1|(x − 1)(x + 2)}.
> x = 1: A = {6|3} = 2
> x = −2: B = {−9|−3} = 3
> {2|x − 1} + {3|x + 2}
? ∫[1, ∞] {1|x^2} dx 의 값은? // Evaluate ∫[1, ∞] {1|x^2} dx.
> ∫[1, t] {1|x^2} dx = 1 − {1|t}
> t → ∞ 이면 1 // As t → ∞ this is 1
? ∫[0, ∞] e^(−2x) dx 의 값은? // Evaluate ∫[0, ∞] e^(−2x) dx.
> ∫[0, t] e^(−2x) dx = {1|2} − {1|2}e^(−2t)
> t → ∞ 이면 {1|2} // As t → ∞ this is {1|2}
! 분자의 차수가 분모보다 작지 않은데 바로 나누기 → 먼저 나눗셈을 합니다. // Splitting when the top’s degree is not smaller. Do long division first.
! ∫[−1, 1] {1|x^2} dx = −2 로 계산하기 → x = 0 에서 치솟으므로 발산합니다. // Writing ∫[−1, 1] {1|x^2} dx = −2. It blows up at x = 0, so it diverges.
x ∫[1, ∞] {1|x} dx 는 수렴한다. → ln t 는 끝없이 커집니다. // ∫[1, ∞] {1|x} dx converges. → ln t grows without limit.
o ∫[1, ∞] {1|x^3} dx = {1|2} 이다. // ∫[1, ∞] {1|x^3} dx = {1|2}.
o {1|x(x + 1)} = {1|x} − {1|x + 1} 이다. // {1|x(x + 1)} = {1|x} − {1|x + 1}.`;

  N.ap6 = `
# 매개변수 // Parameters
시간 t마다 x와 y를 따로 정해 점을 움직입니다. // At each time t, x and y are given separately.
= x = t^2,  y = t^3
# 곡선의 기울기 // Slope of the curve
위로 가는 빠르기를 옆으로 가는 빠르기로 나눕니다. // Divide the upward speed by the sideways speed.
= {dy|dx} = {dy/dt|dx/dt}
# 속력과 길이 // Speed and length
피타고라스 정리로 속력을 구하고, 적분하면 움직인 길이입니다. // Pythagoras gives the speed; integrate it for the distance.
= 속력 = √((x′)^2 + (y′)^2) // speed = √((x′)^2 + (y′)^2)
# 극좌표 // Polar coordinates
원점에서의 거리 r과 돌아간 각 θ로 자리를 나타냅니다. // A place given by distance r and angle θ.
= x = r cos θ,  y = r sin θ
# 극좌표의 넓이 // Polar area
얇은 부채꼴을 모두 더합니다. // Add up thin sectors.
= S = {1|2} ∫[α, β] r^2 dθ
? x = t^2, y = t^3 일 때 t = 2 에서 기울기는? // For x = t^2, y = t^3, find the slope at t = 2.
> {3t^2|2t} = {3t|2}
> t = 2 → 3
? x = 3t, y = 4t 로 움직일 때 t = 0 부터 2 까지의 길이는? // For x = 3t, y = 4t, how long is the path from t = 0 to 2?
> 속력 = √(3^2 + 4^2) = 5 // speed = √(3^2 + 4^2) = 5
> 5 × 2 = 10
? 곡선 r = 2 (0 ≤ θ ≤ {π|2}) 와 두 축이 둘러싼 넓이는? // Area swept by r = 2 for 0 ≤ θ ≤ {π|2}?
> {1|2} × 2^2 × {π|2} = π
! 두 번 미분한 것을 y″ ÷ x″ 으로 구하기 → {dy|dx} 를 t로 미분한 뒤 dx/dt 로 나눕니다. // Using y″ ÷ x″ for the second derivative. Differentiate {dy|dx} in t, then divide by dx/dt.
! 극좌표 넓이를 ∫ r dθ 로 구하기 → {1|2}r^2 을 적분합니다. // Using ∫ r dθ for polar area. Integrate {1|2}r^2.
o 극좌표 r = 2, θ = {π|2} 는 점 (0, 2)이다. // Polar r = 2, θ = {π|2} is the point (0, 2).
x 극좌표의 식 r = 3 은 직선이다. → 원점에서 거리가 늘 3이므로 원입니다. // The polar equation r = 3 is a line. → The distance is always 3, so it is a circle.
o dx/dt = 0 이고 dy/dt 가 0이 아니면 접선은 y축과 평행하다. // If dx/dt = 0 and dy/dt is not 0, the tangent is vertical.`;

  N.ap7 = `
# 부분합과 일반항 판정 // Partial sums, nth-term test
더해 가는 값이 한 수로 다가가면 수렴입니다. 항이 0으로 가지 않으면 반드시 발산합니다. // It converges if the running total settles. If terms do not go to 0, it must diverge.
= a_n 이 0으로 안 가면 발산 // a_n not going to 0 → diverges
# p-급수 // p-series
= ∑ {1|n^p} : p > 1 이면 수렴 // ∑ {1|n^p} converges if p > 1
# 비교 판정 // Comparison test
수렴하는 급수보다 항이 작으면 수렴, 발산하는 급수보다 크면 발산입니다. // Smaller than a convergent series: converges. Bigger than a divergent one: diverges.
= {1|n^2 + 1} < {1|n^2}
# 비판정법 // Ratio test
다음 항이 앞 항의 몇 배인지 봅니다. // See how many times bigger the next term is.
= L = lim |a_(n+1) ÷ a_n| : L < 1 수렴, L > 1 발산 // L = lim |a_(n+1) ÷ a_n|: L < 1 converges, L > 1 diverges
# 교대급수 // Alternating series
부호가 번갈아 나오고 크기가 0으로 줄어들면 수렴합니다. // Signs alternate and sizes shrink to 0: it converges.
= 1 − {1|2} + {1|3} − {1|4} + … = ln 2
# 수렴 반지름 // Radius of convergence
거듭제곱급수는 가운데에서 거리 R 안에서 수렴합니다. 양 끝은 따로 확인합니다. // A power series converges within distance R of its centre. Test the ends separately.
= ∑ x^n : |x| < 1, R = 1
? ∑ {n|2n + 1} 은 수렴합니까? // Does ∑ {n|2n + 1} converge?
> 항이 {1|2} 로 다가감 // The terms go to {1|2}
> 0이 아니므로 발산 // Not 0, so it diverges
? ∑ {2^n|n!} 은 수렴합니까? // Does ∑ {2^n|n!} converge?
> a_(n+1) ÷ a_n = {2|n + 1} → 0
> 0 < 1 이므로 수렴 // 0 < 1, so it converges
? ∑ {x^n|n 3^n} 이 수렴하는 x의 범위는? // For which x does ∑ {x^n|n 3^n} converge?
> 비의 극한 = |x| ÷ 3 < 1 → R = 3 // ratio limit = |x| ÷ 3 < 1 → R = 3
> x = 3 은 발산, x = −3 은 수렴 → −3 ≤ x < 3 // x = 3 diverges, x = −3 converges → −3 ≤ x < 3
! 항이 0으로 가면 수렴한다고 하기 → ∑ {1|n} 은 항이 0으로 가도 발산합니다. // Saying terms going to 0 is enough. ∑ {1|n} still diverges.
! 비판정법에서 L = 1 일 때 수렴이라고 하기 → 알 수 없으니 다른 방법을 씁니다. // Calling L = 1 convergent. The ratio test says nothing; use another test.
o ∑ {1|n^2} 은 수렴한다. // ∑ {1|n^2} converges.
x 1 − 1 + 1 − 1 + … 의 합은 0이다. → 더한 값이 1과 0을 오가므로 발산합니다. // The sum 1 − 1 + 1 − 1 + … is 0. → The total jumps between 1 and 0, so it diverges.
o 1 − {1|2} + {1|3} − {1|4} + … 은 수렴한다. // 1 − {1|2} + {1|3} − {1|4} + … converges.`;

  N.ap8 = `
# 곡선을 흉내 내는 다항식 // A polynomial that copies a curve
높이, 기울기, 휘어짐을 차례로 맞출수록 더 닮습니다. // Match height, slope, then bend: each term makes a better copy.
= e^x ≈ 1 + x + {x^2|2}
# 계수 구하기 // Finding the coefficients
n번 미분한 값을 n! 로 나눕니다. // Divide the nth derivative by n!.
= x^n 의 계수 = f⁽ⁿ⁾(0) ÷ n! // coefficient of x^n = f⁽ⁿ⁾(0) ÷ n!
# 외워 둘 급수 // Series to know
= e^x = 1 + x + {x^2|2!} + {x^3|3!} + …
= sin x = x − {x^3|3!} + {x^5|5!} − …
= cos x = 1 − {x^2|2!} + {x^4|4!} − …
= ln(1 + x) = x − {x^2|2} + {x^3|3} − …
# 바꿔 넣기 // Substituting
아는 급수의 x 자리에 통째로 넣습니다. // Put the whole thing in place of every x.
= e^(−x) = 1 − x + {x^2|2!} − …
# 오차 // Error
부호가 번갈아 나오면 오차는 처음 버린 항보다 작습니다. // For alternating signs the error is below the first term left out.
? e^(2x) 의 3차 테일러 다항식은? // Third-degree Taylor polynomial of e^(2x)?
> x 자리에 2x: 1 + 2x + {4x^2|2} + {8x^3|6} // 2x for x: 1 + 2x + {4x^2|2} + {8x^3|6}
> 1 + 2x + 2x^2 + {4|3}x^3
? sin(x^2) 의 급수에서 처음 두 항은? // First two terms of the series for sin(x^2)?
> sin u = u − {u^3|6}, u = x^2
> x^2 − {x^6|6}
? cos 0.2 를 두 항으로 어림하세요. // Estimate cos 0.2 with two terms.
> 1 − {0.2^2|2} = 1 − 0.02
> 0.98
! n! 로 나누지 않기 → x^3 의 계수는 f‴(0) ÷ 6 입니다. // Forgetting n!. The x^3 coefficient is f‴(0) ÷ 6.
! 첫 항만 바꿔 넣기: sin(x^2) = x^2 − {x^3|6} → 모든 x를 바꿔 {x^6|6} 입니다. // Replacing only the first x: sin(x^2) = x^2 − {x^3|6}. Replace them all to get {x^6|6}.
o cos x 의 급수에는 짝수 거듭제곱만 있다. // The series of cos x has only even powers.
x ln(1 + x) = x + {x^2|2} + {x^3|3} + … 이다. → 부호가 번갈아 나옵니다: x − {x^2|2} + {x^3|3} − … // ln(1 + x) = x + {x^2|2} + {x^3|3} + …. → The signs alternate: x − {x^2|2} + {x^3|3} − ….
o x^3 의 계수가 2이면 f‴(0) = 12 이다. // If the x^3 coefficient is 2, then f‴(0) = 12.`;

  Object.assign(MS.comic, {
    ap1: [['🎡', 'x^2 + y^2 = 25', '대관람차 위의 점 (3, 4).', 'A point (3, 4) on a big wheel.'], ['🏷️', '2x + 2y y′ = 0', 'y에는 y′ 스티커!', 'Each y gets a y′ sticker!'], ['🔧', 'y′ = −{x|y}', 'y′ 만 남겨요.', 'Leave y′ alone.'], ['🎉', 'y′ = −{3|4}', '그 자리의 기울기!', 'The slope right there!']],
    ap2: [['🎈', 'A = πr^2', '동그란 풍선이 커져요.', 'A round balloon grows.'], ['⏱️', '{dA|dt} = 2πr {dr|dt}', '시간으로 미분!', 'Differentiate in time!'], ['📏', 'r = 5, {dr|dt} = 2', '이제 숫자를 넣어요.', 'Now put the numbers in.'], ['🎉', '20π', '넓이가 커지는 빠르기!', 'How fast the area grows!']],
    ap3: [['🐰', 'y′ = ky', '많을수록 빨리 늘어요.', 'More rabbits, faster growth.'], ['🧺', '{1|y} dy = k dt', 'y는 y끼리, t는 t끼리.', 'y with y, t with t.'], ['∫', 'ln y = kt + C', '양쪽을 적분!', 'Integrate both sides!'], ['🎉', 'y = Ae^(kt)', '언제나 e의 거듭제곱!', 'Always a power of e!']],
    ap4: [['🏺', 'y = √(x)', '물레에 곡선을 올려요.', 'Put a curve on the wheel.'], ['🌀', 'r = √(x)', '빙글 돌리면 둥근 단면!', 'Spin: every slice is a circle!'], ['🪙', 'πr^2 = πx', '얇은 동전 하나의 넓이.', 'Area of one thin coin.'], ['🎉', 'π ∫[0, 4] x dx = 8π', '동전을 모두 쌓아요!', 'Stack all the coins!']],
    ap5: [['🧱', '{1|x(x + 1)}', '붙어 있는 레고.', 'Two Lego pieces stuck together.'], ['✂️', '{1|x} − {1|x + 1}', '두 조각으로 톡!', 'Snap them apart!'], ['∫', 'ln x − ln (x + 1)', '각각 적분해요.', 'Integrate each one.'], ['🎉', 'ln {x|x + 1} + C', '빼기는 나누기로!', 'Subtracting becomes dividing!']],
    ap6: [['🐜', 'x = 3t, y = 4t', '개미의 자리를 따로 적어요.', 'Write the ant’s x and y.'], ['➡️', 'x′ = 3, y′ = 4', '옆으로 3, 위로 4.', '3 across, 4 up.'], ['📐', '√(3^2 + 4^2) = 5', '피타고라스로 속력!', 'Pythagoras gives the speed!'], ['🎉', '5 × 2 = 10', '2초 동안 10만큼!', '10 units in 2 seconds!']],
    ap7: [['🪙', '{1|2} + {1|4} + {1|8} + …', '반씩 줄여 저금해요.', 'Save half as much each time.'], ['🔍', 'a_(n+1) ÷ a_n = {1|2}', '다음은 앞의 몇 배?', 'Next is how many times this?'], ['⚖️', '{1|2} < 1', '1보다 작아요.', 'It is less than 1.'], ['🎉', '1', '수렴! 저금통이 꽉!', 'It converges: the jar is just full!']],
    ap8: [['🎨', 'e^x', '이 곡선을 따라 그려요.', 'Let us copy this curve.'], ['📏', '1 + x', '높이와 기울기를 맞춰요.', 'Match height and slope.'], ['🌙', '1 + x + {x^2|2}', '휘어짐까지 맞춰요.', 'Match the bend too.'], ['🎉', '1 + 0.1 + 0.005 = 1.105', 'e^(0.1) 과 거의 같아요!', 'Almost exactly e^(0.1)!']]
  });
  for (let i = 1; i < 9; i++) MS.canada['ap' + i] = [i < 5 ? 'AP Calculus AB·BC' : 'AP Calculus BC', 'AP·IB 과목에서만 배워요', 'Taught only in AP and IB'];
})(typeof window !== 'undefined' ? window : globalThis);
