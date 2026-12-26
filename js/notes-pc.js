/* AP Precalculus 전용 단원(pc1~pc5)의 핵심 정리·예제·실수·OX, 만화. 형식은 notes-1.js, story-1.js 와 같음 */
(function (G) {
  const MS = G.MS, N = MS.noteText = MS.noteText || {};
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

  Object.assign(MS.comic, {
    pc1: [['⛰️', 'f(1) = 1, f(3) = 9', '산의 처음과 끝 높이.', 'Heights at the start and end.'], ['📏', '9 − 1 = 8', '8만큼 올라갔어요.', 'We climbed 8.'], ['👟', '3 − 1 = 2', '옆으로는 2만큼.', 'We went 2 across.'], ['🎉', '{8|2} = 4', '평균변화율은 4!', 'The average rate is 4!']],
    pc2: [['🦠', '5, 10, 20, 40', '세균이 늘어나요.', 'Bacteria are growing.'], ['🔍', '+5, +10, +20', '차이는 제각각.', 'The differences are not equal.'], ['✖️', '×2, ×2, ×2', '비율은 똑같다!', 'The ratios are equal!'], ['🎉', 'y = 5 × 2^x', '지수함수로 결정!', 'Exponential it is!']],
    pc3: [['🎡', 'sin x = {1|2}', '언제 이 높이일까?', 'When are we this high?'], ['⬆️', 'x = {π|6}', '올라갈 때 한 번.', 'Once going up.'], ['⬇️', 'π − {π|6} = {5π|6}', '내려올 때 한 번 더.', 'Once more coming down.'], ['🎉', '{π|6}, {5π|6}', '한 바퀴에 답 두 개!', 'Two answers per turn!']],
    pc4: [['🗺️', '(4, {π|6})', '보물 지도예요.', 'A treasure map.'], ['🧭', 'θ = {π|6}', '30° 돌아서,', 'Turn 30°,'], ['👣', 'r = 4', '4걸음 가요.', 'then walk 4 steps.'], ['🎉', '(2√(3), 2)', '보물 찾았다!', 'Found the treasure!']],
    pc5: [['🤖', 'x = 1 + 3t', '로봇의 가로 자리.', 'The robot’s place across.'], ['↕️', 'y = 2 + 6t', '세로 자리는 따로.', 'Its height, given separately.'], ['🚩', 't = 0 → (1, 2)', '여기서 출발!', 'It starts here!'], ['🎉', 't = 1 → (4, 8)', '1초 뒤에 도착!', 'It arrives 1 second later!']]
  });
  for (let i = 1; i < 6; i++) MS.canada['pc' + i] = ['AP Precalculus', 'AP·IB 과목에서만 배워요', 'Taught only in AP and IB'];
})(typeof window !== 'undefined' ? window : globalThis);
