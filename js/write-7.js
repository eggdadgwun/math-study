/* 서술형 연습 10문제 (AP 미적분 앞 네 단원) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@ap1
= 음함수의 미분 // Implicit differentiation
A 곡선 x^3 + y^3 = 9xy 위의 점 (2, 4)에서 {dy|dx}와 접선의 식을 구하세요. // For the curve x^3 + y^3 = 9xy, find {dy|dx} at (2, 4) and the equation of the tangent there.
+ 점 확인: 8 + 64 = 72, 9 × 2 × 4 = 72 // Check the point: 8 + 64 = 72 and 9 × 2 × 4 = 72
+ 3x^2 + 3y^2 {dy|dx} = 9y + 9x {dy|dx}
+ {dy|dx} = {3y − x^2|y^2 − 3x}
+ (2, 4)에서 {12 − 4|16 − 6} = {4|5}, 접선 y − 4 = {4|5}(x − 2) // At (2, 4): {12 − 4|16 − 6} = {4|5}, so the tangent is y − 4 = {4|5}(x − 2)
= 역함수의 미분 // Derivative of an inverse
A f(x) = 2x + cos x의 역함수를 g라 할 때 g(1)과 g′(1)을 구하고, y = g(x)의 x = 1에서의 접선을 구하세요. // Let g be the inverse of f(x) = 2x + cos x. Find g(1), g′(1) and the tangent to y = g(x) at x = 1.
+ f(0) = 1이므로 g(1) = 0 // f(0) = 1, so g(1) = 0
+ f′(x) = 2 − sin x, f′(0) = 2
+ g′(1) = {1|f′(0)} = {1|2}
+ y = {1|2}(x − 1)
= y가 왜 따라오는가 // Why does dy/dx appear?
C y^2을 x로 미분하면 2y가 아니라 2y {dy|dx}가 되는 까닭을 연쇄법칙으로 설명하고, x^2을 미분할 때는 왜 그런 것이 붙지 않는지 말하세요. // Use the chain rule to explain why differentiating y^2 with respect to x gives 2y {dy|dx}, not 2y. Why is there no such factor for x^2?
+ y는 x에 따라 바뀌는 함수라 y^2은 겹친 함수 // y is a function of x, so y^2 is a composite function
+ 바깥의 도함수 2y에 안쪽의 도함수 {dy|dx}를 곱함 // Multiply the outside derivative 2y by the inside derivative {dy|dx}
+ x^2도 규칙은 같지만 안쪽의 도함수가 {dx|dx} = 1 // The same rule holds for x^2, but its inside derivative is {dx|dx} = 1
+ 예: y = 3x이면 y^2 = 9x^2이고 18x = 2(3x) × 3 // Example: if y = 3x, y^2 = 9x^2 and 18x = 2(3x) × 3
= 역삼각함수의 미분 // Inverse trig derivatives
A 미분하세요.  ① y = arctan(3x)  ② y = arcsin(x^2). 그리고 ①의 그래프에서 기울기가 가장 큰 곳을 찾으세요. // Differentiate  ① y = arctan(3x)  and  ② y = arcsin(x^2). Then find where the graph of ① is steepest.
+ ① y′ = {3|1 + 9x^2}
+ ② y′ = {2x|√(1 − x^4)}
+ ①에서 분모가 가장 작은 x = 0일 때 기울기 3 // In ① the denominator is least at x = 0, where the slope is 3
= 두 번 미분하기 // The second derivative, implicitly
T 원 x^2 + y^2 = 25에서 {d²y|dx²} = −{25|y^3}임을 보이고, 이를 써서 점 (3, 4)와 (3, −4)에서 곡선이 어느 쪽으로 휘는지 판단하세요. // For the circle x^2 + y^2 = 25, show that {d²y|dx²} = −{25|y^3}. Use it to say which way the curve bends at (3, 4) and at (3, −4).
~ gr; -7,7,-6,6; =; O0,0,5,5; p3,4,(3, 4); p3,-4,(3, −4)
+ 2x + 2y y′ = 0에서 y′ = −{x|y} // 2x + 2y y′ = 0 gives y′ = −{x|y}
+ 몫의 미분 y″ = −{y − x y′|y^2} // Quotient rule: y″ = −{y − x y′|y^2}
+ y′을 넣으면 −{x^2 + y^2|y^3} = −{25|y^3} // Substitute y′: −{x^2 + y^2|y^3} = −{25|y^3}
+ (3, 4)에서 음수라 위로 볼록, (3, −4)에서 양수라 아래로 볼록 // Negative at (3, 4), concave down; positive at (3, −4), concave up
= 역함수의 기울기는 왜 뒤집힐까 // Why inverse slopes are reciprocals
C f의 그래프가 점 (2, 7)에서 기울기 3을 가질 때, 역함수의 그래프는 어느 점에서 어떤 기울기를 갖는지 그림(y = x에 대한 대칭)으로 설명하세요. f′(2) = 0이면 어떻게 되나요? // The graph of f has slope 3 at (2, 7). Use reflection in y = x to explain the point and slope on the inverse graph. What if f′(2) = 0?
~ gr; -1,9,-1,9; =; P1,0; G1.4,5.2,2.55,8.65; G5.2,1.4,8.65,2.55; p2,7,(2, 7); p7,2,(7, 2)
+ 대칭이면 좌표가 바뀌어 점 (7, 2) // Reflection swaps the coordinates, giving (7, 2)
+ 가로와 세로의 변화도 바뀌어 {3|1}이 {1|3}이 됨 // Run and rise swap too, so {3|1} becomes {1|3}
+ f′(2) = 0이면 수평인 접선이 수직인 접선으로 바뀜 // If f′(2) = 0, a horizontal tangent becomes vertical
+ 그 점에서 역함수는 미분가능하지 않음 // The inverse is not differentiable there
= 로그를 써서 미분하기 // Logarithmic differentiation
A y = x^x (x > 0)의 도함수를 구하고, x = 1에서의 접선과 y가 가장 작은 x를 구하세요. // Find the derivative of y = x^x for x > 0, the tangent at x = 1, and the x where y is least.
+ ln y = x ln x
+ {y′|y} = ln x + 1에서 y′ = x^x(ln x + 1) // {y′|y} = ln x + 1, so y′ = x^x(ln x + 1)
+ x = 1에서 y = 1, 기울기 1: 접선 y = x // At x = 1, y = 1 with slope 1: the tangent is y = x
+ ln x = −1에서 x = {1|e} // ln x = −1 gives x = {1|e}
= 수평인 접선과 수직인 접선 // Horizontal and vertical tangents
T 곡선 x^2 − xy + y^2 = 12에서 접선이 수평인 점과 수직인 점을 모두 구하세요. // Find every point on x^2 − xy + y^2 = 12 where the tangent is horizontal, and every point where it is vertical.
+ 2x − y − x y′ + 2y y′ = 0에서 y′ = {y − 2x|2y − x} // 2x − y − x y′ + 2y y′ = 0 gives y′ = {y − 2x|2y − x}
+ 수평: y = 2x를 넣으면 3x^2 = 12 // Horizontal: put in y = 2x to get 3x^2 = 12
+ (2, 4), (−2, −4)
+ 수직: x = 2y를 넣으면 3y^2 = 12 // Vertical: put in x = 2y to get 3y^2 = 12
+ (4, 2), (−4, −2)
= 물건값과 팔리는 양 // Price and demand
R 가게에서 값 p달러와 하루에 팔리는 양 q개 사이에 p^2 + 2q^2 = 1100의 관계가 있습니다. 지금 값은 30달러입니다. // In a store the price p (dollars) and the daily sales q satisfy p^2 + 2q^2 = 1100. The price is now $30.
?A 지금 팔리는 양과 {dq|dp}를 구하세요. // Find the present sales and {dq|dp}.
+ 2q^2 = 1100 − 900 = 200, q = 10
+ 2p + 4q {dq|dp} = 0
+ {dq|dp} = −{p|2q} = −{30|20} = −1.5
?T 하루 매출 R = pq에 대해 {dR|dp}를 구하고, 매출을 늘리려면 값을 올려야 할지 내려야 할지 판단하세요. // For the revenue R = pq, find {dR|dp} and decide whether raising or lowering the price increases revenue.
+ {dR|dp} = q + p {dq|dp}
+ 10 + 30 × (−1.5) = −35
+ 값을 1달러 올리면 매출이 약 35달러 줄어듦 // Raising the price $1 loses about $35 of revenue
+ 값을 내려야 함 // So the price should be lowered
?C {dq|dp}의 단위와 뜻을 말하고, 이것으로 값을 10달러 내렸을 때를 예측하면 정확하지 않은 까닭을 설명하세요. // Give the units and meaning of {dq|dp}, and explain why it is unreliable for predicting a $10 price cut.
+ 단위는 개/달러: 값이 1달러 오르면 약 1.5개 덜 팔림 // Units are items per dollar: about 1.5 fewer sales for each $1 increase
+ 접선의 기울기라 지금 값 가까이에서만 맞음 // It is a tangent slope, accurate only near the present price
+ 관계가 곡선이라 멀리 가면 기울기가 달라짐 // The relation is a curve, so the slope changes farther away
= 그림을 보는 각 // The viewing angle
R 벽에 걸린 그림의 아래쪽은 눈높이보다 1 m, 위쪽은 4 m 높습니다. 벽에서 x m 떨어져 볼 때 그림이 보이는 각은 θ = arctan({4|x}) − arctan({1|x})입니다. // A painting’s bottom edge is 1 m above eye level and its top edge is 4 m above. From x metres away its viewing angle is θ = arctan({4|x}) − arctan({1|x}).
~ gr; -0.8,6,-0.6,4.8; =; !; G0,0,5.5,0; G5.5,1,5.5,4; G1.5,0,5.5,4; G1.5,0,5.5,1; s5.5,0,5.5,1; p1.5,0; t5.55,2.5,3 m; t3.2,-0.3,x; t2.25,0.55,θ
?A {dθ|dx}를 구하세요. // Find {dθ|dx}.
+ arctan({4|x})의 도함수 −{4|x^2 + 16} // The derivative of arctan({4|x}) is −{4|x^2 + 16}
+ arctan({1|x})의 도함수 −{1|x^2 + 1} // The derivative of arctan({1|x}) is −{1|x^2 + 1}
+ {dθ|dx} = {1|x^2 + 1} − {4|x^2 + 16}
?T 그림이 가장 크게 보이는 거리와 그때 tan θ의 값을 구하세요. // Find the distance at which the painting looks largest, and tan θ there.
+ x^2 + 16 = 4(x^2 + 1)
+ 3x^2 = 12, x = 2 m
+ 두 각의 탄젠트는 2와 {1|2} // The tangents of the two angles are 2 and {1|2}
+ tan θ = {2 − 0.5|1 + 2 × 0.5} = 0.75
?C 벽에 아주 가까이 가거나 아주 멀리 갈 때 θ가 왜 작아지는지 설명하고, 2 m가 최대임을 확인하는 방법을 말하세요. // Explain why θ is small both very close to the wall and very far away, and how you can confirm that 2 m gives a maximum.
+ 가까우면 위아래를 모두 거의 바로 위로 올려다보아 각의 차가 작음 // Very close, both edges are almost straight up, so the angles hardly differ
+ 멀면 그림이 작게 보여 각이 0에 가까움 // Far away the painting looks small and the angle nears 0
+ {dθ|dx}가 x = 2 앞에서 양수, 뒤에서 음수이므로 최대 // {dθ|dx} is positive before x = 2 and negative after, so it is a maximum
@ap2
= 부푸는 풍선 // An inflating balloon
A 공 모양 풍선에 매초 100 cm³씩 공기를 넣습니다. 반지름이 5 cm일 때 반지름과 겉넓이가 늘어나는 빠르기를 구하세요. // Air enters a spherical balloon at 100 cm³ per second. Find how fast the radius and the surface area grow when the radius is 5 cm.
~ so; sph; r
+ V = {4|3}πr^3에서 {dV|dt} = 4πr^2 {dr|dt} // V = {4|3}πr^3 gives {dV|dt} = 4πr^2 {dr|dt}
+ 100 = 100π {dr|dt}, {dr|dt} = {1|π} ≈ 0.318 cm/s
+ S = 4πr^2에서 {dS|dt} = 8πr {dr|dt} // S = 4πr^2 gives {dS|dt} = 8πr {dr|dt}
+ 8π × 5 × {1|π} = 40 cm²/s
= 로피탈의 정리 // L’Hôpital’s rule
A 다음 극한을 구하세요.  ① lim (x→0) {e^(3x) − 1 − 3x|x^2}  ② lim (x→∞) {ln x|√(x)} // Evaluate.  ① lim (x→0) {e^(3x) − 1 − 3x|x^2}  ② lim (x→∞) {ln x|√(x)}
+ ① {0|0} 꼴: lim {3e^(3x) − 3|2x} // ① Form {0|0}: lim {3e^(3x) − 3|2x}
+ 다시 {0|0}: lim {9e^(3x)|2} = {9|2} // Again {0|0}: lim {9e^(3x)|2} = {9|2}
+ ② {∞|∞} 꼴: {1|x} ÷ {1|2√(x)} = {2|√(x)} // ② Form {∞|∞}: {1|x} ÷ {1|2√(x)} = {2|√(x)}
+ x → ∞이면 0 // As x → ∞ this goes to 0
= 언제 대입할까 // When to substitute
C 관련 변화율 문제에서 “반지름이 5일 때”의 5를 미분하기 전에 넣으면 왜 안 되는지, 넓이 A = πr^2의 예로 설명하세요. // In a related-rates problem, why must you not put in “radius is 5” before differentiating? Use A = πr^2.
+ 먼저 넣으면 A = 25π로 상수가 됨 // Substituting first makes A = 25π, a constant
+ 상수를 미분하면 0이 되어 넓이가 변하지 않는다는 틀린 결론 // Its derivative is 0, which wrongly says the area does not change
+ 먼저 미분하면 {dA|dt} = 2πr {dr|dt} // Differentiate first: {dA|dt} = 2πr {dr|dt}
+ 그다음 r = 5를 넣어 그 순간의 값을 구함 // Then put in r = 5 to find the rate at that moment
= 멀어지는 두 배 // Two ships moving apart
A 배 A는 항구에서 동쪽으로 시속 20 km, 배 B는 북쪽으로 시속 15 km로 갑니다. A가 40 km, B가 30 km 갔을 때 두 배 사이의 거리가 늘어나는 빠르기를 구하세요. // Ship A sails east from port at 20 km/h and ship B north at 15 km/h. How fast is the distance between them growing when A has gone 40 km and B 30 km?
~ gr; -4,46,-4,34; =; !; G0,0,40,0; G0,0,0,30; G40,0,0,30; p40,0,A; p0,30,B; t16,-2.5,x; t-3.6,14,y; t20,18,s
+ s^2 = x^2 + y^2, s = √(1600 + 900) = 50
+ 2s {ds|dt} = 2x {dx|dt} + 2y {dy|dt}
+ {40 × 20 + 30 × 15|50} = 25 km/h
= 차오르는 원뿔 // Filling a cone
T 윗면의 반지름이 4 m, 깊이가 10 m인 뒤집힌 원뿔 모양 물탱크에 매분 2 m³씩 물을 넣습니다. 물의 깊이가 5 m일 때 깊이가 늘어나는 빠르기를 구하고, 물을 넣는 빠르기가 같은데도 깊이가 점점 느리게 느는 까닭을 식으로 보이세요. // Water enters an inverted cone, 4 m in radius at the top and 10 m deep, at 2 m³ per minute. How fast is the depth rising when it is 5 m? Use the formula to show why the rise slows down.
~ gr; -6,6,-0.6,11; =; !; s-4,10,0,0,4,10,-4,10; s-2,5,2,5; d0,0,0,10; d5,0,5,10; t1.4,10.4,4; t5.2,5,10; t0.6,5.5,r; t0.05,2.8,h
+ 닮음에서 r = {2|5}h // By similar triangles r = {2|5}h
+ V = {1|3}π({2|5}h)^2 h = {4π|75}h^3
+ {dV|dt} = {4π|25}h^2 {dh|dt}
+ h = 5: 2 = 4π {dh|dt}, {dh|dt} = {1|2π} ≈ 0.159 m/분 // h = 5: 2 = 4π {dh|dt}, so {dh|dt} = {1|2π} ≈ 0.159 m/min
+ {dh|dt} = {25|2πh^2}이라 h가 커지면 작아짐 // {dh|dt} = {25|2πh^2} gets smaller as h grows
= 로피탈을 쓰면 안 될 때 // When not to use L’Hôpital
C lim (x→0) {cos x|x + 1}을 로피탈의 정리로 구한 학생이 0이라고 답했습니다. 무엇이 잘못되었는지 설명하고 바른 값을 구하세요. // A student used L’Hôpital’s rule on lim (x→0) {cos x|x + 1} and got 0. Explain the mistake and find the correct value.
+ 정리는 {0|0}이나 {∞|∞} 꼴에서만 쓸 수 있음 // The rule applies only to the forms {0|0} and {∞|∞}
+ x = 0을 넣으면 분자 1, 분모 1 // At x = 0 the numerator is 1 and the denominator is 1
+ 그대로 대입하면 1 // Direct substitution gives 1
+ 학생이 구한 {−sin x|1}의 극한은 원래 극한과 관계없음 // The limit of {−sin x|1} has nothing to do with the original
= 길어지는 그림자 // A lengthening shadow
A 키 1.8 m인 사람이 높이 5.4 m인 가로등에서 매초 1.5 m로 걸어 멀어집니다. 그림자의 길이가 늘어나는 빠르기와 그림자 끝이 움직이는 빠르기를 구하세요. // A 1.8 m person walks away from a 5.4 m street light at 1.5 m/s. Find how fast the shadow lengthens and how fast its tip moves.
~ gr; -1,13.5,-1.4,6.2; =; !; G0,0,0,5.4; G8,0,8,1.8; G0,5.4,12,0; G0,0,12,0; t0.1,2.6,5.4; t8.1,0.8,1.8; t3.6,-0.9,x; t9.4,-0.9,s
+ 닮음 {5.4|x + s} = {1.8|s} // Similar triangles: {5.4|x + s} = {1.8|s}
+ 5.4s = 1.8x + 1.8s에서 s = {1|2}x // 5.4s = 1.8x + 1.8s gives s = {1|2}x
+ {ds|dt} = {1|2} × 1.5 = 0.75 m/s
+ 그림자 끝 1.5 + 0.75 = 2.25 m/s // Tip of the shadow: 1.5 + 0.75 = 2.25 m/s
= 지수에 숨은 극한 // A limit hidden in the exponent
T lim (x→∞) (1 + {3|x})^(2x)를 로그를 써서 구하고, 이 결과로 1달러를 연이율 6%로 끝없이 자주 복리 계산하면 5년 뒤 얼마가 되는지 구하세요. e^0.3 ≈ 1.350 // Use logs to find lim (x→∞) (1 + {3|x})^(2x). Then use the idea to find what $1 becomes after 5 years at 6% a year compounded continuously. e^0.3 ≈ 1.350
+ ln y = 2x ln(1 + {3|x}) = 2 ln(1 + 3u) ÷ u, u = {1|x} → 0
+ {0|0} 꼴: lim (u→0) {6|1 + 3u} = 6 // Form {0|0}: lim (u→0) {6|1 + 3u} = 6
+ 극한은 e^6 // The limit is e^6
+ (1 + {0.06|n})^(5n) → e^0.3 ≈ 1.35달러 // (1 + {0.06|n})^(5n) → e^0.3 ≈ 1.35 dollars
= 열기구를 보는 카메라 // Filming a hot-air balloon
R 열기구가 카메라에서 100 m 떨어진 곳에서 매초 4 m로 곧게 올라갑니다. 카메라가 올려다보는 각을 θ라 합니다. // A balloon rises straight up at 4 m/s from a point 100 m from a camera. The camera looks up at an angle θ.
~ gr; -10,118,-8,84; =; !; G0,0,100,0; G100,0,100,75; G0,0,100,75; p0,0; p100,75; t44,-5,100 m; t101,36,h; t14,4,θ
?A 열기구가 75 m 높이에 있을 때 카메라와의 거리와 그 거리가 늘어나는 빠르기를 구하세요. // When the balloon is 75 m up, find its distance from the camera and how fast that distance grows.
+ s = √(100^2 + 75^2) = 125 m
+ {ds|dt} = {h|s} × {dh|dt}
+ {75|125} × 4 = 2.4 m/s
?T 이때 카메라가 도는 빠르기 {dθ|dt}를 구하고, 이 빠르기가 가장 클 때를 구하세요. // Find how fast the camera turns, {dθ|dt}, at this moment, and when this rate is greatest.
+ tan θ = {h|100}에서 sec^2 θ {dθ|dt} = {4|100} // tan θ = {h|100} gives sec^2 θ {dθ|dt} = {4|100}
+ cos θ = {100|125} = 0.8
+ {dθ|dt} = 0.04 × 0.64 = 0.0256 rad/s
+ cos^2 θ가 가장 큰 θ = 0, 막 떠오를 때 0.04 rad/s로 가장 큼 // It is greatest when cos^2 θ is, at θ = 0: 0.04 rad/s at lift-off
?C 열기구가 일정한 빠르기로 올라가는데도 카메라는 점점 느리게 도는 까닭을 설명하세요. // Explain why the camera turns more and more slowly although the balloon rises at a steady speed.
+ 높이 갈수록 열기구가 카메라에서 멀어짐 // The balloon gets farther from the camera as it rises
+ 움직이는 방향도 바라보는 방향과 비슷해짐 // Its motion also points more along the line of sight
+ 그래서 같은 4 m가 만드는 각의 변화가 작아짐 // So the same 4 m makes a smaller change in angle
= 퍼지는 기름 // An oil spill
R 바다에 쏟아진 기름이 두께가 고른 원기둥 모양으로 퍼집니다. 기름의 부피는 늘 500 m³입니다. // Spilled oil spreads as a cylinder of even thickness. Its volume stays 500 m³.
~ so; cyl; r; h
?A 반지름이 50 m일 때 두께를 cm로 구하세요. // Find the thickness in cm when the radius is 50 m.
+ πr^2 h = 500
+ h = {500|2500π} = {1|5π} ≈ 0.0637 m
+ 약 6.4 cm // About 6.4 cm
?T 이때 반지름이 시간마다 10 m씩 늘고 있습니다. 두께가 줄어드는 빠르기를 구하세요. // At this moment the radius is growing at 10 m per hour. How fast is the thickness shrinking?
+ 양변을 미분: 2πrh {dr|dt} + πr^2 {dh|dt} = 0 // Differentiate: 2πrh {dr|dt} + πr^2 {dh|dt} = 0
+ {dh|dt} = −{2h|r} {dr|dt}
+ −{2 × 0.0637|50} × 10 ≈ −0.0255 m/h
+ 시간마다 약 2.5 cm씩 얇아짐 // It thins by about 2.5 cm per hour
?C 부피가 일정하다는 말이 미분에서 어떤 식이 되는지, 그리고 반지름이 10% 늘 때 두께가 약 20% 줄어드는 까닭을 설명하세요. // Say what “constant volume” means in terms of derivatives, and explain why a 10% larger radius makes the oil about 20% thinner.
+ {dV|dt} = 0
+ {dh|h} = −2 {dr|r}: 두께의 변화 비율은 반지름의 −2배 // {dh|h} = −2 {dr|r}: the relative change in thickness is −2 times that of the radius
+ 넓이가 반지름의 제곱으로 늘기 때문 // This is because the area grows with the square of the radius
+ 정확히는 {1|1.21} ≈ 0.826이라 약 17% 줄고, 변화가 작을수록 2배에 가까움 // Exactly, {1|1.21} ≈ 0.826, a drop of about 17%; the factor 2 is better for smaller changes
@ap3
= 변수분리형 // Separable equations
A 미분방정식 {dy|dx} = 2x(y − 1)을 y(0) = 4일 때 풀고, y(1)을 구하세요. // Solve {dy|dx} = 2x(y − 1) with y(0) = 4, and find y(1).
+ {dy|y − 1} = 2x dx
+ ln∣y − 1∣ = x^2 + C
+ y − 1 = Ae^(x^2), A = 3
+ y = 1 + 3e^(x^2), y(1) = 1 + 3e
= 오일러 방법 // Euler’s method
A {dy|dx} = x + y, y(0) = 1일 때 간격 0.5인 오일러 방법으로 y(1)을 어림하고, 정확한 해 y = 2e^x − x − 1의 값과 비교하세요. e ≈ 2.718 // For {dy|dx} = x + y with y(0) = 1, use Euler’s method with step 0.5 to estimate y(1). Compare with the exact solution y = 2e^x − x − 1. e ≈ 2.718
+ (0, 1)에서 기울기 1: y(0.5) ≈ 1 + 0.5 × 1 = 1.5 // Slope 1 at (0, 1): y(0.5) ≈ 1 + 0.5 × 1 = 1.5
+ 기울기 0.5 + 1.5 = 2: y(1) ≈ 1.5 + 0.5 × 2 = 2.5 // Slope 0.5 + 1.5 = 2: y(1) ≈ 1.5 + 0.5 × 2 = 2.5
+ 정확한 값 2 × 2.718 − 2 = 3.436 // Exact value: 2 × 2.718 − 2 = 3.436
+ 0.936만큼 작음 // The estimate is 0.936 too small
= 방향장 읽기 // Reading a slope field
C {dy|dx} = y(3 − y)의 방향장에서 y = 0, y = 1, y = 3, y = 4일 때 짧은 선이 어떤 모양인지 설명하고, y(0) = 1인 해의 그래프가 어떻게 되는지 말하세요. // Describe the short segments in the slope field of {dy|dx} = y(3 − y) at y = 0, 1, 3 and 4. What does the solution with y(0) = 1 look like?
+ y = 0, 3에서 기울기 0이라 수평, 평형해 // At y = 0 and y = 3 the slope is 0: horizontal segments and equilibrium solutions
+ y = 1에서 기울기 2로 올라가고, y = 4에서 기울기 −4로 내려감 // At y = 1 the slope is 2, rising; at y = 4 it is −4, falling
+ 기울기는 x와 상관없어 옆으로 가도 똑같음 // The slope does not depend on x, so each row looks the same
+ y(0) = 1인 해는 올라가다 y = 3에 가까워짐 // The solution from y(0) = 1 rises and levels off towards y = 3
= 방사성 물질 // Radioactive decay
A 방사성 물질의 양은 {dA|dt} = −kA를 따르고 반감기는 30년입니다. k를 구하고, 처음 양의 10%가 남는 때를 구하세요. ln 2 ≈ 0.693, ln 10 ≈ 2.303 // A radioactive substance follows {dA|dt} = −kA with a half-life of 30 years. Find k, and when 10% of it is left. ln 2 ≈ 0.693, ln 10 ≈ 2.303
+ A = A₀e^(−kt)
+ e^(−30k) = {1|2}에서 k = {0.693|30} = 0.0231 // e^(−30k) = {1|2} gives k = {0.693|30} = 0.0231
+ e^(−kt) = 0.1에서 t = {2.303|0.0231} ≈ 99.7년 // e^(−kt) = 0.1 gives t = {2.303|0.0231} ≈ 99.7 years
= 로지스틱의 변곡점 // The logistic turning point
T {dP|dt} = 0.4P(1 − {P|500})을 따르는 토끼 수가 가장 빨리 느는 때의 P와 그 빠르기를 구하세요. P(0) = 100일 때 그때가 언제인지도 구하세요. ln 4 ≈ 1.386 // A rabbit population follows {dP|dt} = 0.4P(1 − {P|500}). Find P when it grows fastest and that rate. If P(0) = 100, when does this happen? ln 4 ≈ 1.386
+ 0.4P(1 − {P|500})은 P의 이차식, P = 250에서 최대 // 0.4P(1 − {P|500}) is quadratic in P, greatest at P = 250
+ 0.4 × 250 × 0.5 = 50마리/년 // 0.4 × 250 × 0.5 = 50 rabbits per year
+ P = {500|1 + 4e^(−0.4t)}
+ 4e^(−0.4t) = 1에서 t = {1.386|0.4} ≈ 3.5년 // 4e^(−0.4t) = 1 gives t = {1.386|0.4} ≈ 3.5 years
= 어림이 너무 작은 까닭 // Why Euler underestimates
C 해의 그래프가 아래로 볼록할 때 오일러 방법의 값이 실제보다 작은 까닭을 접선으로 설명하고, 더 정확하게 하는 방법을 쓰세요. // Use tangent lines to explain why Euler’s method gives too small a value when the solution is concave up. How can the estimate be improved?
~ gr; -0.2,1.25,-0.4,4.2; J0,1.1|E2.718,-0.0,1; s0,1,0.5,1.5,1,2.25; p0,1; p0.5,1.5; p1,2.25; x1; y1
+ 오일러 방법은 처음의 기울기를 한 칸 끝까지 그대로 씀 // Euler’s method keeps the starting slope for the whole step
+ 아래로 볼록하면 기울기가 점점 커지므로 접선은 곡선의 아래에 있음 // When the curve is concave up its slope increases, so the tangent lies below it
+ 칸마다 생긴 차이가 쌓임 // The errors add up from step to step
+ 간격을 줄이면 접선과 곡선의 차가 작아짐 // Smaller steps keep the tangents closer to the curve
= 처음 조건과 정의역 // Initial condition and domain
A {dy|dx} = y^2, y(0) = {1|2}을 풀고, 해가 정해지는 x의 범위를 구하세요. // Solve {dy|dx} = y^2 with y(0) = {1|2}, and find the interval on which the solution exists.
+ {dy|y^2} = dx
+ −{1|y} = x − 2
+ y = {1|2 − x}
+ x = 2에서 끝없이 커지므로 0을 포함하는 범위 x < 2 // It blows up at x = 2, so the interval containing 0 is x < 2
= 새는 물통 // A draining tank
T 물통의 물 높이는 {dh|dt} = −k√(h)를 따릅니다. 높이 100 cm에서 시작해 10분 뒤 64 cm가 되었습니다. 언제 비는지 구하고, 반이 되는 때가 비는 시간의 반보다 이른 까닭을 설명하세요. // The depth of water in a tank follows {dh|dt} = −k√(h). It starts at 100 cm and is 64 cm after 10 minutes. When is it empty? Explain why the depth halves before half that time.
+ {dh|√(h)} = −k dt에서 2√(h) = 20 − kt // {dh|√(h)} = −k dt gives 2√(h) = 20 − kt
+ t = 10: 16 = 20 − 10k, k = 0.4
+ 20 − 0.4t = 0에서 t = 50분 // 20 − 0.4t = 0 gives t = 50 minutes
+ h = 50이면 t = {20 − 2√(50)|0.4} ≈ 14.6분 // For h = 50, t = {20 − 2√(50)|0.4} ≈ 14.6 minutes
+ 물이 깊을수록 빨리 새므로 처음에 많이 줄어듦 // Deeper water drains faster, so most of the drop comes early
= 호수의 물고기 // Fish in a lake
R 호수의 물고기 수(천 마리)는 {dP|dt} = 0.5P(1 − {P|8}) − H를 따릅니다. H는 해마다 잡는 양(천 마리)입니다. // The number of fish in a lake (thousands) follows {dP|dt} = 0.5P(1 − {P|8}) − H, where H is the yearly catch (thousands).
~ gr; -0.8,9,-0.3,1.4; J0,8|P-0.0625,0.5,0; Y0.75; x8; y0.75; p2,0.75; p6,0.75
?A H = 0일 때 평형인 P를 모두 구하고, P = 2일 때 늘어나는 빠르기를 구하세요. // For H = 0, find every equilibrium P, and the growth rate when P = 2.
+ P = 0, P = 8
+ 0.5 × 2 × (1 − {2|8}) = 0.75
+ 1년에 750마리씩 늘어남 // Growing at 750 fish per year
?T H = 0.75일 때 평형을 구하고, 각각 안정한지 판단하세요. 잡아도 물고기가 없어지지 않는 가장 큰 H도 구하세요. // For H = 0.75, find the equilibria and decide whether each is stable. What is the greatest H that need not wipe out the fish?
+ 0.5P − {P^2|16} = 0.75에서 P^2 − 8P + 12 = 0 // 0.5P − {P^2|16} = 0.75 gives P^2 − 8P + 12 = 0
+ P = 2, 6
+ 2와 6 사이에서 늘고 바깥에서 줄어듦: 6은 안정, 2는 불안정 // P rises between 2 and 6 and falls outside: 6 is stable, 2 is unstable
+ 늘어나는 양의 최댓값은 P = 4일 때 0.5 × 4 × 0.5 = 1, 곧 1년에 1000마리 // The greatest growth is at P = 4: 0.5 × 4 × 0.5 = 1, that is 1000 a year
?C H = 0.75에서 물고기가 1900마리로 줄었습니다. 잡는 양을 그대로 두면 어떻게 되는지, 왜 “조금만 줄었으니 괜찮다”가 위험한지 설명하세요. // With H = 0.75 the stock drops to 1900. Explain what happens if fishing continues, and why “it is only a little lower” is a dangerous idea.
+ 1.9는 불안정한 평형 2보다 작아 {dP|dt} < 0 // 1.9 is below the unstable equilibrium 2, so {dP|dt} < 0
+ 줄수록 더 빨리 줄어 결국 사라짐 // The fewer there are, the faster they fall, until none are left
+ 2를 조금이라도 넘거나 모자란 것이 회복과 사라짐을 가름 // A small difference around 2 decides between recovery and collapse
= 링거로 들어가는 약 // An infusion
R 환자의 혈액에 약이 시간마다 30 mg씩 들어가고, 몸은 약의 양 A에 비례하여 0.2A mg/h씩 내보냅니다. 처음 양은 0입니다. // A drip gives a patient 30 mg of medicine per hour, and the body removes it at 0.2A mg/h, where A is the amount present. At first A = 0.
?A 미분방정식을 세우고 풀어 A(t)를 구하세요. // Set up the differential equation and solve it for A(t).
+ {dA|dt} = 30 − 0.2A
+ {dA|30 − 0.2A} = dt에서 30 − 0.2A = 30e^(−0.2t) // {dA|30 − 0.2A} = dt gives 30 − 0.2A = 30e^(−0.2t)
+ A = 150(1 − e^(−0.2t))
?T 약의 양이 100 mg을 넘어야 효과가 있습니다. 그때가 언제인지, 그리고 처음에 한꺼번에 얼마를 주사하면 처음부터 양이 일정하게 유지되는지 구하세요. ln 3 ≈ 1.099 // The medicine works above 100 mg. When does this happen? What single dose at the start would keep the amount constant from the beginning? ln 3 ≈ 1.099
+ 1 − e^(−0.2t) = {2|3}에서 e^(−0.2t) = {1|3} // 1 − e^(−0.2t) = {2|3} gives e^(−0.2t) = {1|3}
+ t = 5 ln 3 ≈ 5.5시간 // t = 5 ln 3 ≈ 5.5 hours
+ 30 − 0.2A = 0에서 A = 150 mg // 30 − 0.2A = 0 gives A = 150 mg
+ 처음에 150 mg을 주면 바로 평형 // A first dose of 150 mg starts at equilibrium
?C 들어가는 빠르기를 두 배로 하면 평형의 양과 평형에 가까워지는 데 걸리는 시간이 각각 어떻게 되는지 설명하세요. // Explain what doubling the drip rate does to the equilibrium amount and to the time taken to get near it.
+ 평형은 {60|0.2} = 300 mg으로 두 배 // The equilibrium doubles to {60|0.2} = 300 mg
+ 가까워지는 빠르기는 0.2로 정해지므로 시간은 그대로 // The speed of approach is set by the 0.2, so the time does not change
+ 빨리 효과를 보려면 처음에 한꺼번에 주는 양이 필요함 // To act quickly, a first large dose is needed
@ap4
= 평균값 정리 // The mean value theorem
A f(x) = x^3 − 3x가 [0, 3]에서 평균값 정리의 조건을 만족하는지 확인하고, 정리가 말하는 c를 구하세요. // Check that f(x) = x^3 − 3x satisfies the conditions of the mean value theorem on [0, 3], and find the number c it promises.
~ gr; -0.6,3.6,-4,20; J0,3|P1,0,-3,0; G0,0,3,18; p0,0; p3,18; x3; y18
+ 다항함수라 연속이고 미분가능 // A polynomial is continuous and differentiable
+ 평균변화율 {18 − 0|3} = 6 // Average rate: {18 − 0|3} = 6
+ 3c^2 − 3 = 6에서 c^2 = 3 // 3c^2 − 3 = 6 gives c^2 = 3
+ 0과 3 사이의 c = √(3) // c = √(3), which lies between 0 and 3
= 함수의 평균값 // Average value of a function
A f(x) = x^2 + 1의 [0, 3]에서의 평균값을 구하고, 함숫값이 평균값과 같은 x를 구하세요. // Find the average value of f(x) = x^2 + 1 on [0, 3], and where the function equals it.
+ {1|3}∫[0, 3] (x^2 + 1) dx
+ {1|3}(9 + 3) = 4
+ x^2 + 1 = 4에서 x = √(3) // x^2 + 1 = 4 gives x = √(3)
= 평균의 두 가지 뜻 // Two kinds of average
C 함수 f의 “평균변화율”과 “평균값”은 무엇이 다른지, 온도 f(t)를 예로 들어 식과 단위로 설명하세요. // Use a temperature f(t) to explain the difference between the average rate of change of f and the average value of f, with formulas and units.
+ 평균변화율 {f(b) − f(a)|b − a}, 단위 °C/시간 // Average rate of change {f(b) − f(a)|b − a}, in °C per hour
+ 처음과 끝만 보고 얼마나 빨리 변했는지를 말함 // It uses only the ends and tells how fast the temperature changed
+ 평균값 {1|b − a}∫[a, b] f(t) dt, 단위 °C // Average value {1|b − a}∫[a, b] f(t) dt, in °C
+ 모든 순간의 온도를 고르게 한 값 // It evens out the temperature over every moment
= 원판으로 구하는 부피 // Volume by disks and washers
A 두 곡선 y = x와 y = x^2으로 둘러싸인 영역을 x축의 둘레로 돌린 입체의 부피를 구하세요. y축의 둘레로 돌리면 얼마일까요? // The region between y = x and y = x^2 is turned about the x-axis. Find the volume. What is it if the region is turned about the y-axis?
~ gr; -0.3,1.4,-0.2,1.3; D0,1|P1,0|P1,0,0; P1,0; P1,0,0; x1; y1; p1,1
+ 바깥 반지름 x, 안쪽 반지름 x^2 // Outer radius x, inner radius x^2
+ π∫[0, 1] (x^2 − x^4) dx = π({1|3} − {1|5}) = {2π|15}
+ y축: 바깥 √(y), 안쪽 y // About the y-axis: outer √(y), inner y
+ π∫[0, 1] (y − y^2) dy = π({1|2} − {1|3}) = {π|6}
= 단면이 정사각형인 입체 // Square cross-sections
T 밑면이 원 x^2 + y^2 ≤ 9이고 x축에 수직인 단면이 모두 정사각형인 입체의 부피를 구하세요. 단면이 정삼각형이면 부피는 몇 배가 될까요? // A solid has base x^2 + y^2 ≤ 9 and square cross-sections perpendicular to the x-axis. Find its volume. How many times that volume is it if the cross-sections are equilateral triangles?
~ gr; -5,5,-4,4; =; O0,0,3,3; G1.5,-2.598,1.5,2.598; x3; x-3; y3
+ x에서 정사각형의 한 변 2√(9 − x^2) // At x the square has side 2√(9 − x^2)
+ 넓이 4(9 − x^2) // Area 4(9 − x^2)
+ ∫[−3, 3] 4(9 − x^2) dx = 4(54 − 18) = 144
+ 정삼각형의 넓이는 정사각형의 {√(3)|4}배이므로 부피도 {√(3)|4}배, 36√(3) // An equilateral triangle has {√(3)|4} of the square’s area, so the volume is {√(3)|4} times: 36√(3)
= 과속 단속 // Average-speed cameras
C 고속도로에서 24 km 떨어진 두 카메라가 자동차를 정확히 12분 간격으로 찍었습니다. 제한 속도는 시속 100 km입니다. 두 카메라에서 모두 시속 95 km였다는 운전자에게 평균값 정리로 과속을 설명하세요. // Two cameras 24 km apart photograph a car exactly 12 minutes apart. The limit is 100 km/h. The driver says the speed was 95 km/h at both cameras. Use the mean value theorem to explain why the car was speeding.
+ 평균 속력 24 ÷ 0.2 = 120 km/h // Average speed: 24 ÷ 0.2 = 120 km/h
+ 위치는 연속이고 미분가능한 함수 // Position is a continuous, differentiable function
+ 정리에 따라 속력이 꼭 120 km/h인 순간이 있음 // So by the theorem there was a moment when the speed was exactly 120 km/h
+ 두 카메라에서의 속력은 그 사이에 대해 아무것도 증명하지 못함 // The speeds at the cameras prove nothing about the time between
= 곡선의 길이 // Arc length
A 곡선 y = {2|3}x^(3/2)의 x = 0에서 x = 8까지의 길이를 구하고, 양 끝을 이은 선분보다 긴지 확인하세요. // Find the length of y = {2|3}x^(3/2) from x = 0 to x = 8, and check that it is longer than the segment joining its ends.
~ gr; -1,9.5,-1.5,17; s0,0,0.5,0.2357,1,0.6667,1.5,1.225,2,1.886,2.5,2.635,3,3.464,3.5,4.365,4,5.333,4.5,6.364,5,7.454,5.5,8.599,6,9.798,6.5,11.05,7,12.35,7.5,13.69,8,15.08; d0,0,8,15.08; p0,0; p8,15.08; x8
+ y′ = √(x), √(1 + (y′)^2) = √(1 + x)
+ ∫[0, 8] √(1 + x) dx = {2|3}(27 − 1) = {52|3}
+ {52|3} ≈ 17.3
+ 끝점 (8, 15.08)까지 √(8^2 + 15.08^2) ≈ 17.07로 더 짧음 // The straight distance to (8, 15.08) is √(8^2 + 15.08^2) ≈ 17.07, which is shorter
= 원통껍질 // Cylindrical shells
T y = 4x − x^2과 x축으로 둘러싸인 영역을 y축의 둘레로 돌린 입체의 부피를 원통껍질로 구하고, 직선 x = 5의 둘레로 돌린 부피도 구하세요. // The region between y = 4x − x^2 and the x-axis is turned about the y-axis. Find the volume by shells. Then find it when the axis is the line x = 5.
~ gr; -1,6,-0.8,5; D0,4|P-1,4,0; J0,4|P-1,4,0; V5; x4; x5
+ 껍질: 반지름 x, 높이 4x − x^2 // Shell: radius x, height 4x − x^2
+ 2π∫[0, 4] (4x^2 − x^3) dx = 2π({256|3} − 64) = {128π|3}
+ x = 5일 때 반지름은 5 − x // For x = 5 the radius is 5 − x
+ 2π∫[0, 4] (5 − x)(4x − x^2) dx = 2π(5 × {32|3} − {64|3}) = 64π
= 호수의 수온 // Temperature of a lake
R 호수의 깊이 x m에서 물의 온도는 T(x) = 4 + 16e^(−0.1x) (°C)입니다. 깊이는 30 m까지입니다. // In a lake 30 m deep, the temperature at depth x m is T(x) = 4 + 16e^(−0.1x) (°C).
~ gr; -2,32,-1.5,23; J0,30|E0.904837,4,16; x10; x20; x30
?A 물 위의 온도와, 0 m에서 10 m까지 온도의 평균변화율을 구하세요. e^(−1) ≈ 0.368 // Find the surface temperature, and the average rate of change of temperature from 0 m to 10 m. e^(−1) ≈ 0.368
+ T(0) = 20°C
+ T(10) = 4 + 16 × 0.368 = 9.888
+ {9.888 − 20|10} ≈ −1.01°C/m
?T 물 위에서 바닥까지의 평균 온도를 구하고, 온도가 평균과 같은 깊이를 구하세요. e^(−3) ≈ 0.050, ln 3.158 ≈ 1.150 // Find the average temperature from the surface to the bottom, and the depth where the temperature equals it. e^(−3) ≈ 0.050, ln 3.158 ≈ 1.150
+ {1|30}∫[0, 30] (4 + 16e^(−0.1x)) dx
+ 4 + {160(1 − 0.050)|30} ≈ 9.07°C
+ 16e^(−0.1x) = 5.067에서 0.1x = ln 3.158 // 16e^(−0.1x) = 5.067 gives 0.1x = ln 3.158
+ x ≈ 11.5 m
?C 평균 온도가 위아래 온도의 가운데 값보다 낮은 까닭을 그래프로 설명하세요. // Use the graph to explain why the average temperature is lower than the midpoint of the top and bottom temperatures.
+ 위 20°C, 아래 약 4.8°C의 가운데는 약 12.4°C // The midpoint of 20°C and about 4.8°C is about 12.4°C
+ 온도는 얕은 곳에서 빨리 내려가고 깊은 곳에서 거의 일정함 // The temperature drops fast near the surface and is nearly constant deeper down
+ 차가운 깊은 부분이 길어 평균을 끌어내림 // The long cold part pulls the average down
= 그릇의 부피 // Designing a bowl
R 곡선 y = {1|4}x^2 (0 ≤ x ≤ 6)을 y축의 둘레로 돌려 그릇을 만듭니다. 단위는 cm입니다. // A bowl is made by turning y = {1|4}x^2 for 0 ≤ x ≤ 6 about the y-axis. Units are cm.
~ gr; -8,8,-1.2,10.5; =; J-6,6|P0.25,0,0; O0,9,6,0.9; x6; y9
?A 그릇의 높이와 물의 깊이가 y cm일 때 물 위쪽 원의 넓이를 구하세요. // Find the height of the bowl, and the area of the water surface when the water is y cm deep.
+ x = 6이면 y = 9 cm // x = 6 gives y = 9 cm
+ 반지름의 제곱은 x^2 = 4y // The square of the radius is x^2 = 4y
+ 넓이 4πy // Area 4πy
?T 그릇의 부피를 구하고, 물을 부피의 반만큼 부으면 깊이가 얼마인지 구하세요. // Find the volume of the bowl, and the depth when it holds half that volume.
+ ∫[0, 9] 4πy dy = 2π × 81 = 162π cm³
+ 깊이 d까지 2πd^2 // To depth d: 2πd^2
+ 2πd^2 = 81π
+ d = {9|√(2)} ≈ 6.4 cm
?C 깊이의 반까지 채운 물이 부피의 반이 아닌 까닭을 설명하고, 몇 분의 몇인지 말하세요. // Explain why filling the bowl to half its depth does not give half the volume, and say what fraction it gives.
+ 아래쪽이 좁아서 같은 깊이에도 물이 적게 들어감 // The bottom is narrow, so each centimetre there holds less
+ 부피는 깊이의 제곱에 비례함 // The volume is proportional to the square of the depth
+ ({1|2})^2 = {1|4}만 참 // Only ({1|2})^2 = {1|4} is filled
`);
