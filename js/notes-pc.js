/* AP Precalculus 전용 단원(pc1~pc5)의 핵심 정리·예제·실수·OX, 유도와 기원, 만화. 형식은 notes-1.js, why-1.js 와 같음 */
(function (G) {
  const MS = G.MS, N = MS.noteText = MS.noteText || {}, W = MS.whyText = MS.whyText || {};
  N.pc1 = `
# 평균변화율 // Average rate of change
두 점을 잇는 직선의 기울기입니다. // The slope of the line joining two points.
= {f(b) − f(a)|b − a}
# 변화율의 변화 // How the rate changes
x를 같은 간격으로 놓으면, 이차함수는 차이의 차이가 일정합니다. // With equal steps in x, a quadratic has constant second differences.
= 차이의 차이 = 2a × (간격)^2 // second difference = 2a × (step)^2
# 근의 중복도 // Multiplicity of a zero
짝수 번 곱해지면 튕기고, 홀수 번 곱해지면 지나갑니다. // An even power bounces, an odd power crosses.
= y = (x − a)^n
# 양 끝의 모습 // End behaviour
x가 아주 커지면 최고차항만 중요합니다. // When x is huge only the leading term matters.
= x → ±∞ :  f(x) ≈ ax^n
# 구멍과 점근선 // Holes and asymptotes
약분되어 사라지면 구멍, 분모에만 남으면 세로 점근선입니다. // A factor that cancels gives a hole; one left in the bottom gives a vertical asymptote.
분자의 차수가 분모보다 1 크면, 나눈 몫이 비스듬한 점근선입니다. // If the top degree is one more than the bottom, the quotient is a slant asymptote.
= {x^2 + 1|x} = x + {1|x} → y = x
? f(x) = x^2 의 구간 [1, 3]에서 평균변화율은? // Find the average rate of change of f(x) = x^2 on [1, 3].
> {f(3) − f(1)|3 − 1} = {9 − 1|2}
> 4
? y = (x − 1)^2(x + 2) 의 그래프는 x축의 어디에서 튕길까요? // Where does y = (x − 1)^2(x + 2) bounce off the x-axis?
> (x − 1)^2 은 짝수 번, (x + 2) 는 한 번 // (x − 1)^2 is even; (x + 2) appears once
> x = 1 에서 튕기고 x = −2 에서 지나갑니다. // It bounces at x = 1 and crosses at x = −2.
? y = {(x − 2)(x + 1)|(x − 2)(x + 3)} 의 구멍은 어디에 있을까요? // Where is the hole in y = {(x − 2)(x + 1)|(x − 2)(x + 3)}?
> (x − 2) 가 약분되므로 x = 2 // (x − 2) cancels, so x = 2
> y = {2 + 1|2 + 3} = {3|5}
! 평균변화율을 f(b) − f(a) 로만 구하기 → b − a 로 나눕니다. // Giving only f(b) − f(a) as the average rate. Divide by b − a.
! 분모가 0이 되는 곳은 모두 점근선이라고 하기 → 약분되면 구멍입니다. // Calling every zero of the bottom an asymptote. If it cancels, it is a hole.
o 일차함수의 평균변화율은 어느 구간에서나 같다. // A linear function has the same average rate on every interval.
x y = −x^3 은 x가 커질수록 위로 올라간다. → 계수가 음수이므로 오른쪽은 아래로 갑니다. // y = −x^3 goes up as x grows. → The coefficient is negative, so the right end goes down.
o y = (x − 5)^4 은 x = 5 에서 x축에 닿고 튕긴다. // y = (x − 5)^4 touches the x-axis at x = 5 and bounces.`;

  N.pc2 = `
# 더하기 모형과 곱하기 모형 // Adding and multiplying models
x가 1 늘 때 같은 수가 더해지면 일차, 같은 수가 곱해지면 지수함수입니다. // Each step adds the same: linear. Each step multiplies by the same: exponential.
= y = a + dx,  y = a × r^x
# 로그 모형 // Log models
x가 몇 배가 될 때마다 y가 같은 만큼 늘어납니다. 지수함수와 반대예요. // Multiplying x always adds the same to y: the opposite of an exponential.
= f(cx) = f(x) + k
# 세미로그 그래프 // Semi-log plots
세로 눈금을 log로 바꾸면 지수함수가 직선이 됩니다. // With a log scale going up, an exponential becomes a straight line.
= log y = log a + x log b
# 잔차 // Residuals
잔차가 0 둘레에 아무렇게나 흩어져 있으면 좋은 모형입니다. // If residuals scatter around 0 with no pattern, the model is good.
= 잔차 = 실제 값 − 예상 값 // residual = actual − predicted
# 모형 만들기 // Building a model
단위를 맞추고, 식을 세우고, 뜻이 통하는 x의 범위를 정합니다. // Match the units, write the rule, then decide which x make sense.
= 매출 = x(N − kx) → x = {N|2k} 에서 최대 // revenue = x(N − kx) → largest at x = {N|2k}
? x = 0, 1, 2, 3 일 때 y = 5, 10, 20, 40 입니다. 어떤 모형일까요? // For x = 0, 1, 2, 3, y = 5, 10, 20, 40. Which model?
> 매번 2배 // Doubles each time
> 지수함수 y = 5 × 2^x // Exponential: y = 5 × 2^x
? 세미로그 그래프가 직선 log y = 1 + 2x 이면 y를 x로 나타내면? // A semi-log plot is the line log y = 1 + 2x. Write y in terms of x.
> y = 10^(1 + 2x) = 10 × 10^(2x)
> y = 10 × 100^x
? 모형이 y = 3x + 2 이고 실제 자료가 (4, 15) 일 때 잔차는? // The model is y = 3x + 2 and a data point is (4, 15). Find the residual.
> 예상 값: 3 × 4 + 2 = 14 // Predicted: 3 × 4 + 2 = 14
> 15 − 14 = 1
! 빨리 커지면 모두 지수함수라고 하기 → 비율이 일정한지 확인합니다. 0, 1, 4, 9는 이차함수예요. // Calling anything fast exponential. Check the ratios: 0, 1, 4, 9 is quadratic.
! 세미로그 직선의 기울기를 b라고 읽기 → 기울기는 log b 입니다. // Reading the semi-log slope as b. The slope is log b.
o 세미로그 그래프에서 직선이면 지수함수 모형이 어울린다. // A straight semi-log plot suggests an exponential model.
x 잔차는 예상 값에서 실제 값을 뺀 것이다. → 실제 값 − 예상 값입니다. // A residual is predicted minus actual. → It is actual minus predicted.
o 3일마다 2배가 되면 t일 뒤에는 2^(t/3) 배이다. // Doubling every 3 days means 2^(t/3) times after t days.`;

  N.pc3 = `
# 역삼각함수의 구간 // Ranges of inverse trig
답이 하나뿐이도록 각의 범위를 정해 둡니다. // We fix a range of angles so there is only one answer.
= −{π|2} ≤ arcsin x ≤ {π|2},  0 ≤ arccos x ≤ π
= −{π|2} < arctan x < {π|2}
# 역수로 만든 세 함수 // The three reciprocals
= csc θ = {1|sin θ},  sec θ = {1|cos θ},  cot θ = {cos θ|sin θ}
= 1 + tan^2 θ = sec^2 θ
# 합성은 직각삼각형으로 // Compositions with a triangle
안쪽을 각 θ로 놓고 직각삼각형을 그려 변을 읽습니다. // Call the inside θ, draw a right triangle and read off the sides.
= cos (arcsin x) = √(1 − x^2)
# 덧셈정리와 배각 // Sum and double angle formulas
= sin(A + B) = sin A cos B + cos A sin B
= cos(A + B) = cos A cos B − sin A sin B
= sin 2θ = 2 sin θ cos θ,  cos 2θ = 1 − 2 sin^2 θ
# 삼각방정식 // Trig equations
한 바퀴 안의 해를 모두 찾고, 주기만큼 더합니다. // Find every solution in one turn, then add full periods.
= sin x = k → x = α, π − α
= cos x = k → x = α, 2π − α
? arccos (−{1|2}) 의 값은? // Find arccos (−{1|2}).
> 0 과 π 사이에서 cos θ = −{1|2} // cos θ = −{1|2} with θ from 0 to π
> θ = {2π|3}
? cos (arcsin {3|5}) 의 값은? // Find cos (arcsin {3|5}).
> 높이 3, 빗변 5 → 밑변 4 // Height 3, hypotenuse 5 → base 4
> {4|5}
? 0 ≤ x < 2π 에서 2 sin x = 1 의 해는? // Solve 2 sin x = 1 for 0 ≤ x < 2π.
> sin x = {1|2} → α = {π|6}
> x = {π|6}, {5π|6}
! sin⁻¹ x 를 {1|sin x} 로 읽기 → 역함수입니다. {1|sin x} 은 csc x 예요. // Reading sin⁻¹ x as {1|sin x}. It is the inverse; {1|sin x} is csc x.
! 양변을 sin x 로 나누기 → sin x = 0 인 해가 사라집니다. 인수분해하세요. // Dividing both sides by sin x. That loses the solutions with sin x = 0. Factor instead.
o arctan 1 = {π|4} 이다. // arctan 1 = {π|4}.
x arcsin (sin π) = π 이다. → arcsin은 {π|2} 를 넘지 못하므로 0입니다. // arcsin (sin π) = π. → arcsin never goes above {π|2}, so it is 0.
o sin x = 2 의 해는 없다. // sin x = 2 has no solution.`;

  N.pc4 = `
# 극좌표 // Polar coordinates
원점에서의 거리 r과 돌아간 각 θ로 자리를 나타냅니다. // Distance r from the origin and angle θ turned.
= x = r cos θ,  y = r sin θ
= r^2 = x^2 + y^2,  tan θ = {y|x}
# 이름이 여러 개인 점 // One point, many names
한 바퀴 더 돌거나, 반 바퀴 돌아 거꾸로 가도 같은 점입니다. // Turn once more, or turn half way and walk backwards: the same point.
= (r, θ) = (r, θ + 2π) = (−r, θ + π)
# 원과 직선 // Circles and lines
= r = 2a cos θ → 중심 (a, 0), 반지름 |a| 인 원 // r = 2a cos θ → circle with centre (a, 0) and radius |a|
= r = {c|cos θ} → 직선 x = c // r = {c|cos θ} → the line x = c
# 장미와 리마송 // Roses and limaçons
= r = a sin nθ → 꽃잎이 n장(홀수) 또는 2n장(짝수) // r = a sin nθ → n petals (odd) or 2n petals (even)
= r = a + b cos θ → a = b 이면 하트 모양 // r = a + b cos θ → a heart shape when a = b
# 극함수의 변화율 // Rate of change of r
r이 양수이고 커지면 원점에서 멀어지고, 작아지면 가까워집니다. // While r is positive, growing r moves away from the origin and shrinking r moves closer.
= {Δr|Δθ} = {f(β) − f(α)|β − α}
? 극좌표 (4, {π|6}) 을 직교좌표로 바꾸면? // Change the polar point (4, {π|6}) to rectangular form.
> x = 4 × {√(3)|2} = 2√(3),  y = 4 × {1|2} = 2
> (2√(3), 2)
? r = 6 cos θ 는 어떤 도형일까요? // What shape is r = 6 cos θ?
> r^2 = 6r cos θ → x^2 + y^2 = 6x
> (x − 3)^2 + y^2 = 9 : 중심 (3, 0), 반지름 3 // (x − 3)^2 + y^2 = 9: centre (3, 0), radius 3
? r = 2 + 4 sin θ 에서 θ가 0 부터 {π|2} 까지일 때 r의 평균변화율은? // For r = 2 + 4 sin θ, find the average rate of change of r from θ = 0 to {π|2}.
> r은 2 에서 6 으로 변합니다. // r goes from 2 to 6.
> 4 ÷ {π|2} = {8|π}
! tan θ 만 보고 각 정하기 → (−1, −1)은 {π|4} 가 아니라 {5π|4} 입니다. 어느 사분면인지 보세요. // Choosing the angle from tan θ alone. (−1, −1) is at {5π|4}, not {π|4}. Check the quadrant.
! r = 3 sin 2θ 의 꽃잎을 2장이라고 하기 → 짝수면 2배라서 4장입니다. // Saying r = 3 sin 2θ has 2 petals. Even n doubles it: 4 petals.
o (3, 0) 과 (−3, π) 는 같은 점이다. // (3, 0) and (−3, π) are the same point.
x r = 5 는 직선이다. → 원점에서 거리가 늘 5이므로 원입니다. // r = 5 is a line. → The distance is always 5, so it is a circle.
o r = 4 cos 3θ 의 꽃잎은 3장이다. // r = 4 cos 3θ has 3 petals.`;

  N.pc5 = `
# 매개변수함수 // Parametric functions
시각 t를 넣으면 가로와 세로가 따로 나옵니다. // Put in the time t and get across and up separately.
= x = f(t),  y = g(t)
# 움직임 읽기 // Reading the motion
x가 커지면 오른쪽, y가 커지면 위로 갑니다. 두 평균변화율을 나누면 기울기입니다. // Growing x means right, growing y means up. Divide the two average rates to get a slope.
= 기울기 = {Δy|Δt} ÷ {Δx|Δt} // slope = {Δy|Δt} ÷ {Δx|Δt}
# 선분 // Line segments
t = 0 이면 출발점, t = 1 이면 도착점입니다. // t = 0 is the start and t = 1 is the end.
= x = x₁ + (x₂ − x₁)t,  y = y₁ + (y₂ − y₁)t
# 원과 타원 // Circles and ellipses
= x = h + r cos t,  y = k + r sin t
= x = a cos t,  y = b sin t → {x^2|a^2} + {y^2|b^2} = 1
# t 없애기 // Removing t
한 식을 t로 풀어 다른 식에 넣거나, cos^2 t + sin^2 t = 1 을 씁니다. // Solve one rule for t and substitute, or use cos^2 t + sin^2 t = 1.
= x = t + 1, y = t^2 → y = (x − 1)^2
? x = 2t − 4, y = t^2 일 때 y축을 지나는 점은? // For x = 2t − 4, y = t^2, where does the path cross the y-axis?
> x = 0 → t = 2
> y = 2^2 = 4 → (0, 4)
? (1, 2)에서 (4, 8)까지 가는 선분을 0 ≤ t ≤ 1 로 나타내면? // Write the segment from (1, 2) to (4, 8) with 0 ≤ t ≤ 1.
> 가로로 3, 세로로 6 가야 합니다. // Go 3 across and 6 up.
> x = 1 + 3t,  y = 2 + 6t
? x = 3 cos t, y = 3 sin t 에서 t를 없애면? // Remove t from x = 3 cos t, y = 3 sin t.
> cos t = {x|3}, sin t = {y|3}
> x^2 + y^2 = 9
! t를 없앤 뒤 범위를 잊기 → x = t^2, y = t^2 은 직선 전체가 아니라 x ≥ 0 인 부분뿐입니다. // Forgetting the range after removing t. x = t^2, y = t^2 is only the part with x ≥ 0, not the whole line.
! 식이 같으면 움직임도 같다고 하기 → 방향과 빠르기는 다를 수 있습니다. // Thinking the same path means the same motion. Direction and speed can differ.
o x = cos t, y = sin t 는 시계 반대 방향으로 돈다. // x = cos t, y = sin t goes anticlockwise.
x x = 5t, y = 2t 의 기울기는 {5|2} 이다. → y의 변화 ÷ x의 변화이므로 {2|5} 입니다. // x = 5t, y = 2t has slope {5|2}. → It is change in y ÷ change in x: {2|5}.
o 어떤 함수 y = f(x) 도 x = t, y = f(t) 로 쓸 수 있다. // Any function y = f(x) can be written as x = t, y = f(t).`;

  /* ---------- 유도 과정과 기원 ---------- */
  W.pc1 = `
# 평균변화율 {f(b) − f(a)|b − a} // Average rate {f(b) − f(a)|b − a}
@ con:0
> 가로로 간 거리 = b − a || distance across = b − a :: 두 점의 x좌표의 차 // Difference of the x-values
> 높이가 변한 양 = f(b) − f(a) || change in height = f(b) − f(a) :: 두 점의 y좌표의 차 // Difference of the y-values
> {f(b) − f(a)|b − a} :: 1만큼 갈 때 평균 얼마나 변했는지 // How much it changes per 1 across, on average
* 속력이 곧 평균변화율입니다. 2시간에 160 km를 갔다면 한 시간에 평균 80 km예요. 뉴턴과 라이프니츠는 구간을 0에 가깝게 줄여 미분을 만들었습니다. // Average speed is exactly this: 160 km in 2 hours is 80 km per hour. Newton and Leibniz shrank the interval towards 0 and invented the derivative.
# 이차함수는 차이의 차이가 일정하다 // Quadratics have constant second differences
@ key:1
> f(x) = ax^2 + mx + c
> f(x + h) − f(x) = 2ahx + ah^2 + mh :: 펼치면 ax^2, mx, c 가 사라진다 // Expand: ax^2, mx and c cancel
> 다음 차이 = 2ah(x + h) + ah^2 + mh || next difference = 2ah(x + h) + ah^2 + mh :: x 자리에 x + h // Put x + h for x
> 차이의 차이 = 2ah^2 || second difference = 2ah^2 :: 빼면 x가 사라져 일정하다 // Subtract: x disappears, so it is constant
* 갈릴레이는 비탈을 구르는 공이 같은 시간마다 1, 3, 5, 7…의 거리를 가는 것을 보았습니다. 차이가 늘 2씩 커지니, 전체 거리는 시간의 제곱에 비례합니다. // Galileo saw that a ball rolling down a slope covers 1, 3, 5, 7… units in equal times. The steps grow by 2 each time, so the distance goes with the square of time.
# 짝수면 튕기고 홀수면 지나간다 // Even bounces, odd crosses
@ key:2
> a 의 바로 왼쪽: x − a < 0 || just left of a: x − a < 0 :: 조금 작은 수에서 a를 뺀다 // A little less than a, minus a
> 짝수 n: (x − a)^n > 0 || even n: (x − a)^n > 0 :: 음수를 짝수 번 곱하면 양수 → 양쪽이 같은 쪽 // An even power of a negative is positive → same side both times
> 홀수 n: (x − a)^n < 0 || odd n: (x − a)^n < 0 :: 부호가 그대로 → 반대쪽으로 지나간다 // The sign stays → it passes through
* 이렇게 인수와 근을 잇는 생각은 1637년 데카르트의 책 《기하학》에 나옵니다. "x = a 가 근이면 (x − a) 로 나누어진다"는 것이죠. // The link between factors and roots appears in Descartes’ La Géométrie of 1637: if x = a is a root, then (x − a) divides the polynomial.
# 양 끝은 최고차항이 정한다 // The leading term decides the ends
@ key:3
> f(x) = ax^3 + bx^2 + cx + d
> = x^3(a + {b|x} + {c|x^2} + {d|x^3}) :: 최고차항의 문자로 묶는다 // Factor out the highest power
> x → ±∞ 이면 {b|x}, {c|x^2}, {d|x^3} → 0 || as x → ±∞, {b|x}, {c|x^2}, {d|x^3} → 0 :: 큰 수로 나누면 0에 가깝다 // Dividing by something huge gives almost 0
> f(x) ≈ ax^3 :: 남는 것은 a뿐 // Only a is left
* x = 1000 이면 x^3 은 10억, x^2 은 100만입니다. 10억 앞에서 100만은 거의 보이지 않아요. // At x = 1000, x^3 is a billion and x^2 a million. Next to a billion, a million hardly shows.
# 비스듬한 점근선 // Slant asymptotes
@ key:4
> {x^2 + 1|x} = {x^2|x} + {1|x} :: 분자를 나누어 쓴다 // Split the top
> = x + {1|x} :: 몫 x, 나머지 1 // Quotient x, remainder 1
> x → ±∞ 이면 {1|x} → 0 || as x → ±∞, {1|x} → 0 :: 나머지 부분이 사라진다 // The remainder part fades away
> 곡선이 y = x 에 붙는다 || the curve hugs y = x
* 점근선(asymptote)은 "만나지 않는"이라는 그리스 말에서 왔습니다. 아폴로니오스가 쌍곡선을 연구하며 썼습니다. // Asymptote comes from Greek for “not falling together”. Apollonius used it in his study of hyperbolas.`;

  W.pc2 = `
# 세미로그 그래프에서 지수함수는 직선 // Exponentials are straight on semi-log plots
@ con:1
> y = a × b^x
> log y = log (a × b^x) :: 양쪽에 log // Take logs of both sides
> log y = log a + log b^x :: 곱의 로그는 로그의 합 // The log of a product is a sum of logs
> log y = log a + x log b :: 지수는 앞으로 나온다 // The power comes out in front
> Y = (log b)x + log a :: Y = log y 로 놓으면 일차함수 // With Y = log y this is linear
* 네이피어가 1614년에 로그를 발표했습니다. 요즘은 전염병 환자 수나 컴퓨터 칩의 발전처럼 몇 배씩 커지는 것을 볼 때 세로 눈금을 로그로 그립니다. // Napier published logarithms in 1614. Today log scales show things that keep multiplying, such as epidemics or computer chips.
# 비율이 일정하면 지수함수 // Constant ratio means exponential
@ key:0
> y₁ = a × r :: 한 번 곱한다 // Multiply once
> y₂ = a × r × r = a × r^2 :: 두 번 // Twice
> yₙ = a × r^n :: n번 // n times
> {yₙ₊₁|yₙ} = {a × r^(n+1)|a × r^n} = r :: 거꾸로 나누면 언제나 r // Dividing back always gives r
* 체스판 첫 칸에 쌀 한 톨, 다음 칸마다 2배를 달라는 옛이야기가 유명합니다. 64칸이면 1800경 톨이 넘어요! // An old tale asks for one grain of rice on the first chess square, doubling on each next one. The 64 squares need over 18 quintillion grains!
# 로그 모형: x가 c배면 y는 k만큼 // Log model: x times c, y plus k
@ key:1
> f(x) = a + b log x
> f(cx) = a + b log (cx) :: x 자리에 cx // Put cx for x
> = a + b log x + b log c :: 곱의 로그 // Log of a product
> f(cx) = f(x) + b log c :: 늘어난 양 k = b log c 는 x와 상관없다 // The increase k = b log c does not depend on x
* 지진의 규모가 이런 자입니다. 규모가 1 커지면 땅의 흔들림은 10배예요. 리히터가 1935년에 만들었습니다. // Earthquake magnitude is such a ruler: one more unit means 10 times the shaking. Richter introduced it in 1935.
# 매출이 가장 큰 곳 // Where revenue is largest
@ key:4
> R = x(N − kx)
> x(N − kx) = 0 → x = 0, x = {N|k} :: 매출이 0인 두 값 // The two prices with no revenue
> x = {N|k} ÷ 2 = {N|2k} :: 포물선은 좌우 대칭이라 꼭대기는 한가운데 // A parabola is symmetric, so the top is halfway
* 값을 올리면 덜 팔리고, 내리면 많이 팔리지만 적게 남습니다. 그 사이의 가장 좋은 값을 찾는 문제라 가게와 비행기표 값에도 쓰입니다. // A high price sells few and a low price earns little. The best price lies between, an idea used by shops and airlines.`;

  W.pc3 = `
# 왜 구간을 정할까 // Why fix a range
@ con:0
> sin {π|6} = {1|2},  sin {5π|6} = {1|2} :: 같은 값을 가진 각이 끝없이 많다 // Endlessly many angles share a value
> −{π|2} ≤ θ ≤ {π|2} :: 이 안에서는 sin이 −1 에서 1 까지 한 번씩만 지난다 // Here sine takes each value from −1 to 1 exactly once
> arcsin {1|2} = {π|6} :: 그래서 답이 하나 // So there is one answer
> 0 ≤ θ ≤ π :: cos은 여기서 한 번씩만 지난다 // Cosine takes each value once here
* sin⁻¹ 이라는 표시는 1813년 허셜이 썼습니다. {1|sin x} 과 헷갈리기 쉬워 arcsin 이라고도 씁니다. arc는 "호"라는 뜻이에요. // The sign sin⁻¹ was introduced by Herschel in 1813. Since it looks like {1|sin x}, many write arcsin, where arc means the arc of a circle.
# cos (arcsin x) = √(1 − x²) // cos (arcsin x) = √(1 − x²)
@ key:2
> θ = arcsin x → sin θ = x :: 안쪽을 각으로 놓는다 // Name the inside as an angle
> 빗변 1, 높이 x || hypotenuse 1, height x :: sin = 높이 ÷ 빗변 // sin = height ÷ hypotenuse
> 밑변 = √(1 − x^2) || base = √(1 − x^2) :: 피타고라스 정리 // Pythagoras
> cos θ = √(1 − x^2) :: θ가 −{π|2} 와 {π|2} 사이라 cos은 0 이상 // θ is between −{π|2} and {π|2}, so cosine is not negative
* 반지름이 1인 원에서 바로 보이는 식입니다. 각을 모르고도 다른 변을 알 수 있어 GPS나 로봇 팔 계산에 쓰입니다. // You can see it in a circle of radius 1. It finds one side without knowing the angle, handy for GPS and robot arms.
# 1 + tan² θ = sec² θ // 1 + tan² θ = sec² θ
@ key:1
> sin^2 θ + cos^2 θ = 1 :: 반지름 1인 원의 피타고라스 // Pythagoras in a unit circle
> {sin^2 θ|cos^2 θ} + 1 = {1|cos^2 θ} :: 모두 cos^2 θ 로 나눈다 // Divide everything by cos^2 θ
> tan^2 θ + 1 = sec^2 θ :: 이름으로 바꿔 쓴다 // Use their names
* sec은 라틴어 "자르는 선", tan은 "닿는 선"에서 왔습니다. 원을 자르고 닿는 두 직선의 길이예요. // Secant comes from Latin for “cutting” and tangent from “touching”: the lengths of lines that cut and touch a circle.
# sin(A + B) 의 덧셈정리 // The sum formula for sin(A + B)
@ key:3
> 삼각형을 높이 h로 둘로 나눈다 || split a triangle by its height h :: 꼭지각이 A와 B로 나뉜다 (변은 p, q) // The top angle splits into A and B (sides p, q)
> h = p cos A = q cos B :: 양쪽 직각삼각형에서 // From both right triangles
> {1|2}pq sin(A + B) = {1|2}(p sin A)h + {1|2}(q sin B)h :: 전체 넓이 = 두 넓이의 합 // Whole area = sum of the two
> = {1|2}pq sin A cos B + {1|2}pq cos A sin B :: 첫째에는 h = q cos B, 둘째에는 h = p cos A // Use h = q cos B, then h = p cos A
> sin(A + B) = sin A cos B + cos A sin B :: {1|2}pq 로 나눈다 // Divide by {1|2}pq
* 2세기 프톨레마이오스는 같은 뜻의 원의 현 정리로 표를 만들어 별의 자리를 계산했습니다. // In the 2nd century Ptolemy used an equivalent theorem about chords to build tables and compute the positions of stars.
# 배각 공식 // Double angle formulas
> sin(θ + θ) = sin θ cos θ + cos θ sin θ :: A = B = θ
> sin 2θ = 2 sin θ cos θ
> cos(θ + θ) = cos^2 θ − sin^2 θ :: cos(A + B)에 A = B = θ // Put A = B = θ in cos(A + B)
> cos 2θ = 1 − 2 sin^2 θ :: cos^2 θ = 1 − sin^2 θ
* 공을 45°로 던질 때 가장 멀리 가는 까닭이 여기 있습니다. 거리가 sin 2θ 에 비례해 2θ = 90° 일 때 가장 커요 (공기 저항이 없을 때). // This is why a ball goes farthest at 45°: without air drag the distance goes with sin 2θ, largest when 2θ = 90°.
# sin x = k 의 두 해 // The two solutions of sin x = k
@ con:1
> sin(π − x) = sin x :: 원에서 y축에 비추어도 높이가 같다 // Mirror in the y-axis: same height
> x = α, π − α :: 한 바퀴 안의 두 점 // Two points in one turn
> x = α + 2πn, π − α + 2πn :: 한 바퀴 돌 때마다 되풀이 (n은 정수) // Repeats every turn (n an integer)
* 밀물과 썰물, 해 뜨는 시각처럼 되풀이되는 일에서 "언제 이 높이가 될까?"를 묻는 식입니다. 그래서 답이 하루에도 여러 번 나와요. // It asks “when is it this high?” for things that repeat, such as tides or sunrise times. So there are several answers.`;

  W.pc4 = `
# 극좌표와 직교좌표 바꾸기 // Changing polar and rectangular
@ con:0
> cos θ = {x|r},  sin θ = {y|r} :: 직각삼각형의 밑변, 높이, 빗변 // Base, height and hypotenuse of the triangle
> x = r cos θ,  y = r sin θ :: r을 곱한다 // Multiply by r
> x^2 + y^2 = r^2(cos^2 θ + sin^2 θ) = r^2 :: 제곱해서 더한다 // Square and add
> tan θ = {y|x} :: 나누면 r이 사라진다 // Divide and r disappears
* 뉴턴과 야코프 베르누이가 1600년대에 썼습니다. 레이더와 배의 항해처럼 "어느 쪽으로 얼마나"가 자연스러운 곳에 알맞습니다. // Newton and Jacob Bernoulli used it in the 1600s. It suits radar and sailing, where “which way and how far” is natural.
# (r, θ) = (−r, θ + π) // (r, θ) = (−r, θ + π)
@ key:1
> cos(θ + π) = −cos θ :: 반 바퀴 돌면 반대쪽 // Half a turn points the opposite way
> (−r) cos(θ + π) = (−r)(−cos θ) = r cos θ :: x좌표가 같다 // Same x
> (−r) sin(θ + π) = (−r)(−sin θ) = r sin θ :: y좌표도 같다 // Same y
* 뒤로 돌아선 다음 뒷걸음질하면 처음 보던 쪽으로 가는 것과 같아요. 직접 해 보세요! // Turn around, then walk backwards: you go the way you first faced. Try it!
# r = 2a cos θ 는 원 // r = 2a cos θ is a circle
@ key:2
> r^2 = 2a r cos θ :: 양쪽에 r을 곱한다 // Multiply both sides by r
> x^2 + y^2 = 2ax :: r^2 = x^2 + y^2, r cos θ = x
> x^2 − 2ax + a^2 + y^2 = a^2 :: a^2 을 더해 완전제곱식으로 // Add a^2 to complete the square
> (x − a)^2 + y^2 = a^2 :: 중심 (a, 0), 반지름 |a| // Centre (a, 0), radius |a|
* 그림으로도 보입니다. 지름의 양 끝과 원 위의 점을 이으면 직각이 된다는 탈레스의 정리에서 r = (지름) × cos θ 가 바로 나와요. // You can see it too: Thales’ theorem puts a right angle on the circle over the diameter, so r = diameter × cos θ.
# 꽃잎은 왜 n장 또는 2n장일까 // Why n or 2n petals
@ con:1
> sin nθ 는 0 ≤ θ ≤ 2π 에서 봉우리와 골이 2n개 || sin nθ has 2n humps for 0 ≤ θ ≤ 2π :: 양수인 봉우리 n개, 음수인 골 n개 // n above zero and n below
> r < 0 이면 반대쪽(π 만큼)에 그려진다 || r < 0 is drawn on the opposite side (π away) :: 음수인 r // Negative r
> sin n(θ + π) = sin nθ (짝수), −sin nθ (홀수) || sin n(θ + π) = sin nθ (even), −sin nθ (odd) :: nπ 만큼 밀린다 // Shifted by nπ
> 홀수: 겹쳐서 n장,  짝수: 새 자리라 2n장 || odd: they overlap, n petals; even: new places, 2n petals
* 이탈리아의 그란디가 1720년대에 연구하고 장미라는 뜻의 이름을 붙였습니다. 하트 모양 곡선 "카디오이드"는 "심장 모양"이라는 뜻이에요. // Guido Grandi of Italy studied these in the 1720s and named them after roses. Cardioid, the heart curve, means “heart-shaped”.`;

  W.pc5 = `
# 선분의 식 // The rule for a segment
@ key:2
> 가야 할 길 = (x₂ − x₁, y₂ − y₁) || the trip = (x₂ − x₁, y₂ − y₁) :: 도착 − 출발 // End − start
> t만큼 간 자리 = 출발 + t × (가야 할 길) || place at t = start + t × trip :: t = {1|2} 이면 절반 // At t = {1|2} you are halfway
> x = x₁ + (x₂ − x₁)t,  y = y₁ + (y₂ − y₁)t :: 가로와 세로를 따로 쓴다 // Write across and up separately
> t = 1 → (x₂, y₂) :: 확인 // Check
* 컴퓨터 글꼴과 만화 영화의 부드러운 곡선(베지에 곡선)은 이 식을 거듭 섞어서 그립니다. 1960년대 프랑스 자동차 회사의 디자인에서 나왔어요. // Smooth curves in computer fonts and animation (Bézier curves) are made by mixing this rule again and again. They came from French car design in the 1960s.
# 원의 식 // The rule for a circle
@ con:1
> (cos t, sin t) :: 중심이 원점, 반지름이 1인 원 위의 점 // A point on the unit circle
> (r cos t, r sin t) :: r배로 키운다 // Stretch by r
> x = h + r cos t,  y = k + r sin t :: 중심을 (h, k)로 옮긴다 // Move the centre to (h, k)
> (x − h)^2 + (y − k)^2 = r^2(cos^2 t + sin^2 t) = r^2 :: t를 없애면 원의 방정식 // Remove t to get the circle equation
* 시곗바늘 끝, 회전목마, 인공위성의 움직임을 이렇게 적습니다. 식 (x − h)^2 + (y − k)^2 = r^2 에는 "언제 어디에"가 없지만, 여기에는 있어요. // Clock hands, carousels and satellites are described this way. The equation (x − h)^2 + (y − k)^2 = r^2 does not say when you are where; this does.
# 타원의 식 // The rule for an ellipse
@ key:3
> x = a cos t,  y = b sin t :: 가로로 a배, 세로로 b배 늘인 원 // A circle stretched by a across and b up
> {x|a} = cos t,  {y|b} = sin t :: 나눈다 // Divide
> {x^2|a^2} + {y^2|b^2} = cos^2 t + sin^2 t = 1 :: 제곱해서 더한다 // Square and add
* 케플러는 1609년에 행성이 원이 아니라 타원을 그리며 태양을 돈다고 발표했습니다. // In 1609 Kepler announced that planets travel around the sun in ellipses, not circles.
# 던진 공은 포물선 // A thrown ball follows a parabola
@ key:4
> x = vt :: 옆으로는 일정한 빠르기 // Steady speed sideways
> y = H − {1|2}gt^2 :: 아래로는 점점 빨리 // Faster and faster downwards
> t = {x|v} :: 첫 식을 t로 푼다 // Solve the first for t
> y = H − {gx^2|2v^2} :: t를 없애면 이차함수 // Remove t: a quadratic
* 갈릴레이가 1638년에 펴낸 책에서 옆과 아래의 움직임을 따로 생각해 밝혔습니다. 바로 매개변수의 생각이에요. // Galileo showed this in his book of 1638 by treating sideways and downward motion separately: the very idea of parameters.`;

  Object.assign(MS.comic, {
    pc1: [['⛰️', 'f(1) = 1, f(3) = 9', '산의 처음과 끝 높이.', 'Heights at the start and end.'], ['📏', '9 − 1 = 8', '8만큼 올라갔어요.', 'We climbed 8.'], ['👟', '3 − 1 = 2', '옆으로는 2만큼.', 'We went 2 across.'], ['🎉', '{8|2} = 4', '평균변화율은 4!', 'The average rate is 4!']],
    pc2: [['🦠', '5, 10, 20, 40', '세균이 늘어나요.', 'Bacteria are growing.'], ['🔍', '+5, +10, +20', '차이는 제각각.', 'The differences are not equal.'], ['✖️', '×2, ×2, ×2', '비율은 똑같다!', 'The ratios are equal!'], ['🎉', 'y = 5 × 2^x', '지수함수로 결정!', 'Exponential it is!']],
    pc3: [['🎡', 'sin x = {1|2}', '언제 이 높이일까?', 'When are we this high?'], ['⬆️', 'x = {π|6}', '올라갈 때 한 번.', 'Once going up.'], ['⬇️', 'π − {π|6} = {5π|6}', '내려올 때 한 번 더.', 'Once more coming down.'], ['🎉', '{π|6}, {5π|6}', '한 바퀴에 답 두 개!', 'Two answers per turn!']],
    pc4: [['🗺️', '(4, {π|6})', '보물 지도예요.', 'A treasure map.'], ['🧭', 'θ = {π|6}', '30° 돌아서,', 'Turn 30°,'], ['👣', 'r = 4', '4걸음 가요.', 'then walk 4 steps.'], ['🎉', '(2√(3), 2)', '보물 찾았다!', 'Found the treasure!']],
    pc5: [['🤖', 'x = 1 + 3t', '로봇의 가로 자리.', 'The robot’s place across.'], ['↕️', 'y = 2 + 6t', '세로 자리는 따로.', 'Its height, given separately.'], ['🚩', 't = 0 → (1, 2)', '여기서 출발!', 'It starts here!'], ['🎉', 't = 1 → (4, 8)', '1초 뒤에 도착!', 'It arrives 1 second later!']]
  });
  for (let i = 1; i < 6; i++) MS.canada['pc' + i] = ['AP Precalculus', 'AP·IB 과목에서만 배워요', 'Taught only in AP and IB'];
})(typeof window !== 'undefined' ? window : globalThis);
