/* 서술형 연습 10문제 (고3 적분법·기하) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@h3u6
= 치환적분 // Substitution
A ∫[0, 2] x√(2x^2 + 1) dx를 치환적분으로 구하세요. 적분 구간이 어떻게 바뀌는지도 쓰세요. // Use substitution to evaluate ∫[0, 2] x√(2x^2 + 1) dx, showing how the limits change.
+ 2x^2 + 1 = u로 놓으면 4x dx = du // Let u = 2x^2 + 1, so 4x dx = du
+ x = 0이면 u = 1, x = 2이면 u = 9 // x = 0 gives u = 1 and x = 2 gives u = 9
+ {1|4}∫[1, 9] √(u) du = {1|6}[u^(3/2)]
+ {27 − 1|6} = {13|3}
= 부분적분 // Integration by parts
A ∫ x e^(2x) dx와 ∫[1, e] ln x dx를 부분적분으로 구하세요. // Use integration by parts to find ∫ x e^(2x) dx and ∫[1, e] ln x dx.
+ u = x, v′ = e^(2x)이면 v = {1|2}e^(2x) // With u = x and v′ = e^(2x), v = {1|2}e^(2x)
+ {1|2}x e^(2x) − {1|4}e^(2x) + C
+ ln x × 1로 보면 [x ln x − x] // Write ln x × 1: [x ln x − x]
+ (e − e) − (0 − 1) = 1
= 어떤 방법을 고를까 // Choosing a method
C ∫ x e^(x^2) dx와 ∫ x e^x dx는 비슷해 보이지만 방법이 다릅니다. 각각 어떤 방법을 쓰는지, 무엇을 보고 고르는지 설명하세요. // ∫ x e^(x^2) dx and ∫ x e^x dx look alike but need different methods. Say which method suits each and how you can tell.
+ 앞의 것은 x가 x^2의 도함수의 반이라 치환적분 // In the first, x is half the derivative of x^2, so use substitution
+ {1|2}e^(x^2) + C
+ 뒤의 것은 안쪽 함수의 도함수가 없고 두 함수의 곱이라 부분적분 // In the second no inside derivative appears; it is a product, so use parts
+ x e^x − e^x + C
= 곡선으로 둘러싸인 넓이 // Area between curves
A 곡선 y = √(x)와 직선 y = {1|2}x로 둘러싸인 넓이를 구하고, y축 방향으로 적분해도 같은지 확인하세요. // Find the area enclosed by y = √(x) and y = {1|2}x. Check it by integrating along the y-axis.
~ gr; -0.6,5.5,-0.5,3; D0,4|R1,0|P0.5,0; R1,0; P0.5,0; p4,2
+ √(x) = {1|2}x에서 x = 0, 4 // √(x) = {1|2}x gives x = 0, 4
+ ∫[0, 4] (√(x) − {1|2}x) dx = {16|3} − 4 = {4|3}
+ y로 쓰면 x = 2y가 x = y^2의 오른쪽 // In terms of y, x = 2y is to the right of x = y^2
+ ∫[0, 2] (2y − y^2) dy = 4 − {8|3} = {4|3}
= 회전체의 부피 // Volume of a solid of revolution
T 곡선 y = √(x) (0 ≤ x ≤ 4)를 x축의 둘레로 돌린 입체의 부피를 구하고, 이 부피를 x축에 수직인 평면으로 이등분하려면 x가 얼마인 곳을 잘라야 하는지 구하세요. // The curve y = √(x) for 0 ≤ x ≤ 4 is turned about the x-axis. Find the volume. Where must a plane perpendicular to the x-axis cut it to halve the volume?
+ 단면은 반지름 √(x)인 원, 넓이 πx // Each cross-section is a circle of radius √(x), area πx
+ ∫[0, 4] πx dx = 8π
+ ∫[0, a] πx dx = {πa^2|2} = 4π
+ a = 2√(2), 약 2.83 // a = 2√(2), about 2.83
= 급수와 정적분 // From sums to integrals
C lim (n→∞) {1|n}(({1|n})^2 + ({2|n})^2 + … + ({n|n})^2)이 왜 ∫[0, 1] x^2 dx와 같은지 직사각형으로 설명하고 값을 구하세요. // Use rectangles to explain why lim (n→∞) {1|n}(({1|n})^2 + ({2|n})^2 + … + ({n|n})^2) equals ∫[0, 1] x^2 dx, and find its value.
~ gr; -0.12,1.3,-0.2,1.15; b0,0,0.2,0.04; b0.2,0,0.4,0.16; b0.4,0,0.6,0.36; b0.6,0,0.8,0.64; b0.8,0,1,1; J0,1.05|P1,0,0; x1; y1
+ 0에서 1까지를 n칸으로 나누면 폭이 {1|n} // Split 0 to 1 into n strips of width {1|n}
+ k번째 직사각형의 높이는 ({k|n})^2 // The k-th rectangle has height ({k|n})^2
+ 모두 더한 뒤 n → ∞이면 곡선 아래의 넓이 // Adding them all and letting n → ∞ gives the area under the curve
+ ∫[0, 1] x^2 dx = {1|3}
= 삼각함수의 적분 // Integrating trig functions
A ∫[0, π/2] sin^2 x cos x dx와 ∫[0, π] sin^2 x dx를 구하세요. // Evaluate ∫[0, π/2] sin^2 x cos x dx and ∫[0, π] sin^2 x dx.
+ sin x = u, cos x dx = du
+ ∫[0, 1] u^2 du = {1|3}
+ sin^2 x = {1 − cos 2x|2}
+ [{x|2} − {sin 2x|4}] = {π|2}
= 적분 속의 함수 // A function defined with its own integral
T f(x) = e^x + ∫[0, 1] f(t) dt를 만족하는 f(x)를 구하려고 합니다. 적분을 상수 k로 놓고 풀 때 어떤 일이 생기는지 살피고, f(x) = e^x + 2∫[0, 1] f(t) dt이면 어떻게 되는지 구하세요. // Try to find f(x) with f(x) = e^x + ∫[0, 1] f(t) dt by letting the integral be a constant k. What happens? Then solve f(x) = e^x + 2∫[0, 1] f(t) dt.
+ 첫째: k = ∫[0, 1] (e^t + k) dt = e − 1 + k // First: k = ∫[0, 1] (e^t + k) dt = e − 1 + k
+ e − 1 = 0이 되어야 하므로 그런 함수는 없음 // This needs e − 1 = 0, which is false, so no such function exists
+ 둘째: k = ∫[0, 1] (e^t + 2k) dt = e − 1 + 2k // Second: k = ∫[0, 1] (e^t + 2k) dt = e − 1 + 2k
+ k = 1 − e, f(x) = e^x + 2 − 2e
= 물이 새는 물통 // A leaking tank
R 물통에서 물이 t시간일 때 시간마다 r(t) = 6e^(−0.5t) (L)의 빠르기로 샙니다. 처음에 물은 20 L 있습니다. // Water leaks from a tank at r(t) = 6e^(−0.5t) litres per hour after t hours. The tank starts with 20 L.
~ gr; -0.4,9,-0.8,7; D0,4|E0.60653,0,6; J0,9|E0.60653,0,6; x4; y6
?A 처음 4시간 동안 샌 물의 양을 구하세요. e^(−2) ≈ 0.135 // Find how much water leaks in the first 4 hours. e^(−2) ≈ 0.135
+ ∫[0, 4] 6e^(−0.5t) dt = [−12e^(−0.5t)]
+ 12(1 − e^(−2))
+ 12 × 0.865 = 10.38 L
?T 끝없이 새어도 물이 모두 없어지지 않음을 보이고, 물이 12 L 남는 때를 구하세요. ln 3 ≈ 1.099 // Show that the tank never empties, however long it leaks. Find when 12 L is left. ln 3 ≈ 1.099
+ t시간까지 샌 양 12(1 − e^(−0.5t))는 12보다 작음 // The amount leaked, 12(1 − e^(−0.5t)), is always less than 12
+ 언제나 8 L보다 많이 남음 // So more than 8 L always remains
+ 12(1 − e^(−0.5t)) = 8에서 e^(−0.5t) = {1|3} // 12(1 − e^(−0.5t)) = 8 gives e^(−0.5t) = {1|3}
+ t = 2 ln 3 ≈ 2.2시간 // t = 2 ln 3 ≈ 2.2 hours
?C 새는 빠르기의 그래프에서 샌 물의 양을 어떻게 읽는지, 그리고 왜 r(t) × t로 구하면 안 되는지 설명하세요. // Explain how to read the amount leaked from the graph of the rate, and why r(t) × t is wrong.
+ 샌 양은 그래프 아래의 넓이 // The amount leaked is the area under the graph
+ 빠르기가 계속 줄어 한 값으로 곱할 수 없음 // The rate keeps falling, so no single value can be multiplied
+ 짧은 시간마다 빠르기 × 시간을 더한 것이 적분 // The integral adds rate × time over many short intervals
= 도자기 꽃병 // A pottery vase
R 꽃병의 안쪽은 높이 x cm에서 잘랐을 때 반지름이 r(x) = 3 + sin({π|6}x) (cm)인 원입니다. (0 ≤ x ≤ 12) // At height x cm, the inside of a vase is a circle of radius r(x) = 3 + sin({π|6}x) cm, for 0 ≤ x ≤ 12.
~ gr; -1,13,-5,5; =; J0,12|S1,0.5236,3; J0,12|S-1,0.5236,-3; G0,-3,0,3; G12,-3,12,3; x3; x6; x9; x12; p0,3; p0,-3
?A 가장 넓은 곳과 가장 좁은 곳의 높이와 반지름을 구하세요. // Find the heights and radii where the vase is widest and narrowest.
+ sin = 1: x = 3 cm에서 4 cm // sin = 1: 4 cm at x = 3 cm
+ sin = −1: x = 9 cm에서 2 cm // sin = −1: 2 cm at x = 9 cm
?T 꽃병에 들어가는 물의 부피를 구하세요. // Find the volume of water the vase holds.
+ V = π∫[0, 12] (3 + sin({π|6}x))^2 dx
+ 전개하면 9 + 6 sin({π|6}x) + sin^2({π|6}x) // Expand: 9 + 6 sin({π|6}x) + sin^2({π|6}x)
+ 한 주기에서 sin의 적분은 0, sin^2의 적분은 12 ÷ 2 = 6 // Over one full period sin integrates to 0 and sin^2 to 12 ÷ 2 = 6
+ π(108 + 0 + 6) = 114π ≈ 358 cm³
?C 반지름이 늘 3 cm인 원기둥의 부피 108π보다 큰 까닭을 설명하세요. 평균 반지름은 똑같이 3 cm입니다. // The average radius is 3 cm, yet the volume is greater than 108π, the volume of a cylinder of radius 3 cm. Explain why.
+ 부피는 반지름이 아니라 반지름의 제곱을 더한 것 // Volume adds up squares of the radius, not radii
+ 4^2과 2^2의 평균은 10으로 3^2 = 9보다 큼 // The average of 4^2 and 2^2 is 10, more than 3^2 = 9
+ 넓은 곳에서 늘어난 양이 좁은 곳에서 준 양보다 많음 // The wide part gains more than the narrow part loses
@h3u7
= 포물선의 초점과 준선 // Focus and directrix
A 포물선 y^2 = 12x의 초점과 준선을 구하고, 이 포물선 위의 점 P에서 초점까지의 거리가 7일 때 P의 좌표를 구하세요. // Find the focus and directrix of y^2 = 12x. A point P on it is 7 from the focus. Find the coordinates of P.
~ gr; -5,8,-8,8; T3
+ 4p = 12에서 초점 (3, 0), 준선 x = −3 // 4p = 12 gives focus (3, 0) and directrix x = −3
+ 준선까지의 거리도 7이므로 x + 3 = 7 // The distance to the directrix is also 7: x + 3 = 7
+ x = 4, y^2 = 48
+ P(4, ±4√(3))
= 타원의 요소 // Parts of an ellipse
A 두 초점이 (±4, 0)이고 거리의 합이 10인 타원의 식을 구하고, 짧은축의 길이와, x = 4일 때 타원 위의 점의 y좌표를 구하세요. // An ellipse has foci (±4, 0) and distance sum 10. Find its equation, the length of its minor axis, and y on the ellipse when x = 4.
~ gr; -6.5,6.5,-4,4; =; O0,0,5,3; p-4,0; p4,0; x4; x-4
+ 2a = 10에서 a = 5 // 2a = 10 gives a = 5
+ b^2 = 25 − 16 = 9
+ {x^2|25} + {y^2|9} = 1, 짧은축 6 // {x^2|25} + {y^2|9} = 1, minor axis 6
+ y^2 = 9(1 − {16|25}) = {81|25}, y = ±{9|5}
= 세 곡선을 가르는 말 // Telling the three conics apart
C 포물선, 타원, 쌍곡선을 “거리”로 정의하고, 식 x^2 + 4y^2 = 16, x^2 − 4y^2 = 16, x^2 = 16y가 각각 무엇인지 까닭과 함께 말하세요. // Define the parabola, ellipse and hyperbola using distances. Then identify x^2 + 4y^2 = 16, x^2 − 4y^2 = 16 and x^2 = 16y, with reasons.
+ 포물선: 한 점과 한 직선까지의 거리가 같음, x^2 = 16y // Parabola: equal distances to a point and a line: x^2 = 16y
+ 타원: 두 점까지의 거리의 합이 일정, x^2 + 4y^2 = 16 // Ellipse: constant sum of distances to two points: x^2 + 4y^2 = 16
+ 쌍곡선: 거리의 차가 일정, x^2 − 4y^2 = 16 // Hyperbola: constant difference: x^2 − 4y^2 = 16
+ 제곱 항이 하나면 포물선, 둘의 부호가 같으면 타원, 다르면 쌍곡선 // One squared term: parabola; two with the same sign: ellipse; opposite signs: hyperbola
= 쌍곡선과 점근선 // A hyperbola and its asymptotes
A 쌍곡선 {x^2|9} − {y^2|16} = 1의 꼭짓점, 초점, 점근선을 구하고, 점 (3√(2), 4)가 이 곡선 위에 있는지 확인하세요. // Find the vertices, foci and asymptotes of {x^2|9} − {y^2|16} = 1, and check whether (3√(2), 4) lies on it.
~ gr; -9,9,-8,8; B3,4; P1.3333,0; P-1.3333,0
+ 꼭짓점 (±3, 0) // Vertices (±3, 0)
+ c^2 = 9 + 16 = 25, 초점 (±5, 0) // c^2 = 9 + 16 = 25, foci (±5, 0)
+ 점근선 y = ±{4|3}x // Asymptotes y = ±{4|3}x
+ {18|9} − {16|16} = 1이므로 곡선 위의 점 // {18|9} − {16|16} = 1, so the point is on it
= 접선의 방정식 // Tangents to an ellipse
T 타원 {x^2|12} + {y^2|4} = 1에 접하고 기울기가 1인 두 직선을 구하고, 두 직선 사이의 거리를 구하세요. // Find the two lines of slope 1 that are tangent to {x^2|12} + {y^2|4} = 1, and the distance between them.
~ gr; -6,6,-5,5; =; O0,0,3.4641,2; P1,4; P1,-4
+ y = x + k를 넣으면 4x^2 + 6kx + 3k^2 − 12 = 0 // Substitute y = x + k: 4x^2 + 6kx + 3k^2 − 12 = 0
+ 36k^2 − 16(3k^2 − 12) = 0
+ k^2 = 16, y = x ± 4
+ 거리 {8|√(2)} = 4√(2) // Distance {8|√(2)} = 4√(2)
= 식을 고쳐 모양 보기 // Completing squares
C x^2 + 4y^2 − 6x + 8y − 3 = 0이 타원임을 식을 고쳐 보이고, 원래 타원을 어떻게 옮긴 것인지 설명하세요. // Rewrite x^2 + 4y^2 − 6x + 8y − 3 = 0 to show that it is an ellipse, and explain how it is moved from the standard position.
+ (x − 3)^2 + 4(y + 1)^2 = 3 + 9 + 4 = 16
+ {(x − 3)^2|16} + {(y + 1)^2|4} = 1
+ {x^2|16} + {y^2|4} = 1을 오른쪽으로 3, 아래로 1 옮긴 것 // It is {x^2|16} + {y^2|4} = 1 moved right 3 and down 1
+ 중심은 (3, −1), 모양과 크기는 그대로 // The centre is (3, −1); the shape and size do not change
= 포물선의 현 // A chord through the focus
A 포물선 y^2 = 8x의 초점을 지나고 기울기가 2인 직선이 포물선과 만나는 두 점 A, B에 대해 AB의 길이를 구하세요. // The line of slope 2 through the focus of y^2 = 8x meets the parabola at A and B. Find AB.
~ gr; -2,8,-6,8; T2; P2,-4; p2,0; p5.236,6.472; p0.764,-2.472
+ 초점 (2, 0), 직선 y = 2x − 4 // Focus (2, 0), line y = 2x − 4
+ (2x − 4)^2 = 8x에서 x^2 − 6x + 4 = 0 // (2x − 4)^2 = 8x gives x^2 − 6x + 4 = 0
+ 두 근의 합 6 // The roots add to 6
+ AB = (x₁ + 2) + (x₂ + 2) = 6 + 4 = 10
= 타원 위의 삼각형 // A triangle inside an ellipse
T 타원 {x^2|25} + {y^2|16} = 1의 두 초점 F, F′과 타원 위의 점 P에 대해 ∠FPF′ = 60°입니다. △FPF′의 둘레와 넓이를 구하세요. // P is on the ellipse {x^2|25} + {y^2|16} = 1 with foci F and F′, and ∠FPF′ = 60°. Find the perimeter and area of △FPF′.
+ PF + PF′ = 10, FF′ = 2√(25 − 16) = 6
+ 둘레 10 + 6 = 16 // Perimeter: 10 + 6 = 16
+ 코사인법칙 36 = m^2 + n^2 − mn = 100 − 3mn // Cosine law with sides m, n: 36 = m^2 + n^2 − mn = 100 − 3mn
+ mn = {64|3}
+ 넓이 {1|2} × {64|3} × {√(3)|2} = {16√(3)|3} // Area: {1|2} × {64|3} × {√(3)|2} = {16√(3)|3}
= 위성 접시 // A satellite dish
R 위성 접시의 단면은 포물선이고 지름 120 cm, 깊이 20 cm입니다. 꼭짓점을 원점에 놓습니다. // A satellite dish has a parabolic cross-section, 120 cm wide and 20 cm deep, with its vertex at the origin.
~ gr; -80,80,-12,60; =; J-60,60|P0.0055556,0,0; p-60,20; p60,20; x-60; x60
?A 포물선의 식 x^2 = 4py를 구하고 수신기를 놓을 초점의 위치를 구하세요. // Find the equation x^2 = 4py and the position of the focus, where the receiver goes.
+ (60, 20)을 지나므로 3600 = 80p // It passes through (60, 20): 3600 = 80p
+ p = 45
+ x^2 = 180y, 초점은 꼭짓점에서 45 cm // x^2 = 180y; the focus is 45 cm from the vertex
?T 지름은 그대로 두고 수신기를 접시 가장자리와 같은 높이에 두려면 깊이를 얼마로 해야 할까요? // Keeping the same width, how deep must the dish be for the receiver to be level with the rim?
+ 깊이를 d라 하면 p = d // If the depth is d, we need p = d
+ 60^2 = 4 × d × d
+ d^2 = 900, d = 30 cm
?C 신호가 모두 초점으로 모이는 까닭과, 접시가 클수록 약한 신호도 잡는 까닭을 설명하세요. // Explain why all the signals gather at the focus, and why a larger dish can pick up weaker signals.
+ 축과 나란히 온 신호는 포물선에서 되비쳐 모두 초점을 지남 // Signals arriving parallel to the axis all reflect through the focus
+ 준선의 성질 때문에 지나온 거리도 같아 신호가 겹쳐 세짐 // By the directrix property they travel equal distances, so they arrive together and add up
+ 큰 접시는 더 넓은 곳의 신호를 모음 // A larger dish collects signal from a larger area
= 혜성의 길 // The path of a comet
R 혜성은 해를 한 초점으로 하는 타원을 따라 돕니다. 해에 가장 가까울 때 2 AU, 가장 멀 때 18 AU입니다. // A comet follows an ellipse with the sun at one focus. Its least distance from the sun is 2 AU and its greatest is 18 AU.
~ gr; -12,12,-7.5,7.5; =; O0,0,10,6; p8,0
?A 긴축과 짧은축의 길이를 구하고 타원의 식을 쓰세요. (중심이 원점) // Find the lengths of the major and minor axes and the equation of the ellipse, centred at the origin.
+ 2a = 2 + 18 = 20, a = 10
+ c = 10 − 2 = 8
+ b = √(100 − 64) = 6, 짧은축 12 AU // b = √(100 − 64) = 6, minor axis 12 AU
+ {x^2|100} + {y^2|36} = 1
?T 혜성이 짧은축의 끝에 있을 때 해까지의 거리를 두 가지 방법으로 구하세요. // Find the comet’s distance from the sun when it is at an end of the minor axis, in two ways.
+ 두 초점까지의 거리가 같고 합이 20이므로 10 AU // The two focal distances are equal and add to 20: 10 AU
+ 피타고라스 정리 √(8^2 + 6^2) = 10 AU // Pythagorean theorem: √(8^2 + 6^2) = 10 AU
?C 이심률 {c|a}를 구하고, 지구의 0.017과 비교하여 두 궤도의 모양이 어떻게 다른지 설명하세요. // Find the eccentricity {c|a}, compare it with Earth’s 0.017, and explain how the two orbits differ in shape.
+ {8|10} = 0.8
+ 0에 가까운 지구의 길은 거의 원 // Earth’s value is near 0, so its orbit is almost a circle
+ 1에 가까운 혜성의 길은 길쭉하고 해가 한쪽 끝에 치우침 // The comet’s is closer to 1: a long orbit with the sun near one end
@h3u8
= 꼬인 위치 // Skew lines
A 정육면체 ABCD-EFGH(윗면 ABCD, A 아래가 E)에서 모서리 AB와 평행한 모서리, 수직으로 만나는 모서리, 꼬인 위치에 있는 모서리를 모두 쓰세요. // Cube ABCD-EFGH has top face ABCD with E below A. List the edges parallel to AB, those meeting AB at right angles, and those skew to AB.
~ gr; -1,5.4,-0.7,4.7; =; !; b0,0,3,3; s0,3,1.3,4,4.3,4,3,3; s4.3,4,4.3,1,3,0; d0,0,1.3,1,4.3,1; d1.3,1,1.3,4; t-0.75,3,A; t2.35,2.65,B; t4.25,4.1,C; t0.65,4.2,D; t-0.75,0,E; t2.95,-0.35,F; t4.25,0.9,G; t1.25,1.3,H
+ 평행: CD, EF, GH // Parallel: CD, EF, GH
+ 수직으로 만남: AD, AE, BC, BF // Meeting at right angles: AD, AE, BC, BF
+ 꼬인 위치: CG, DH, EH, FG // Skew: CG, DH, EH, FG
+ 3 + 4 + 4 + 1 = 12개로 빠짐없음 // 3 + 4 + 4 + 1 = 12, so none is missing
= 직육면체의 대각선 // Diagonal of a box
A 세 모서리가 3, 4, 12인 직육면체의 대각선의 길이를 구하고, 대각선이 바닥(3 × 4)과 이루는 각의 코사인을 구하세요. // A box has edges 3, 4 and 12. Find its space diagonal, and the cosine of the angle the diagonal makes with the 3 × 4 base.
~ so; box; 4; 3; 12
+ 바닥의 대각선 √(3^2 + 4^2) = 5 // Base diagonal: √(3^2 + 4^2) = 5
+ √(5^2 + 12^2) = 13
+ 대각선의 정사영은 바닥의 대각선 // The projection onto the base is the base diagonal
+ cos θ = {5|13}
= 세 점과 평면 // Why three legs do not wobble
C 다리가 세 개인 의자는 울퉁불퉁한 바닥에서도 흔들리지 않는데 네 개인 의자는 흔들리는 까닭을 평면이 정해지는 조건으로 설명하세요. // A three-legged stool never wobbles on uneven ground, but a four-legged chair may. Explain using what determines a plane.
+ 한 직선 위에 있지 않은 세 점은 평면을 하나로 정함 // Three points not on a line determine exactly one plane
+ 세 다리 끝은 늘 한 평면 위에 있어 모두 바닥에 닿음 // The ends of three legs always lie in one plane, so all touch the ground
+ 넷째 점은 그 평면 위에 있지 않을 수 있음 // A fourth point may not lie in that plane
+ 그러면 다리 하나가 떠서 흔들림 // Then one leg is off the ground and the chair wobbles
= 공간의 두 점 // Two points in space
A A(1, −2, 3), B(4, 4, 9)에 대해 AB의 길이, AB를 1 : 2로 내분하는 점, xy평면에 대한 B의 대칭점을 구하세요. // For A(1, −2, 3) and B(4, 4, 9), find AB, the point dividing AB in the ratio 1 : 2, and the reflection of B in the xy-plane.
+ √(3^2 + 6^2 + 6^2) = 9
+ 내분점은 A에서 {1|3}만큼 간 곳 // The point is {1|3} of the way from A
+ (2, 0, 5)
+ z좌표의 부호만 바뀌어 (4, 4, −9) // Only the sign of z changes: (4, 4, −9)
= 정사면체의 이면각 // The angle between faces of a tetrahedron
T 한 모서리의 길이가 6인 정사면체의 높이를 구하고, 이웃한 두 면이 이루는 각 θ의 코사인을 구하세요. // A regular tetrahedron has edge 6. Find its height and the cosine of the angle θ between two faces.
~ so; tet
+ 한 면의 높이 3√(3), 밑면의 무게중심까지 {1|3} × 3√(3) = √(3) // A face has height 3√(3); the base centroid is {1|3} × 3√(3) = √(3) from an edge
+ 꼭짓점에서 내린 수선의 발은 밑면의 무게중심 // The foot of the height is the centroid of the base
+ 높이 √((3√(3))^2 − 3) = √(24) = 2√(6) // Height: √((3√(3))^2 − 3) = √(24) = 2√(6)
+ cos θ = {√(3)|3√(3)} = {1|3}
= 삼수선의 정리 // The three perpendiculars theorem
C 점 P에서 평면에 내린 수선의 발을 H, H에서 평면 위의 직선 l에 내린 수선의 발을 A라 하면 PA ⊥ l입니다. 까닭을 설명하고 PH = 6, HA = 8일 때 PA를 구하세요. // H is the foot of the perpendicular from P to a plane, and A is the foot of the perpendicular from H to a line l in the plane. Explain why PA ⊥ l, and find PA when PH = 6 and HA = 8.
+ PH는 평면에 수직이라 평면 위의 l과도 수직 // PH is perpendicular to the plane, so also to l
+ HA도 l에 수직 // HA is perpendicular to l too
+ l은 PH와 HA를 품은 평면에 수직이므로 그 위의 PA와도 수직 // So l is perpendicular to the plane containing PH and HA, hence to PA
+ PA = √(6^2 + 8^2) = 10
= 구의 방정식 // Equation of a sphere
A 구 x^2 + y^2 + z^2 − 4x + 6y − 2z − 11 = 0의 중심과 반지름을 구하고, xy평면으로 자른 원의 반지름과 넓이를 구하세요. // Find the centre and radius of the sphere x^2 + y^2 + z^2 − 4x + 6y − 2z − 11 = 0, and the radius and area of its cross-section with the xy-plane.
+ (x − 2)^2 + (y + 3)^2 + (z − 1)^2 = 11 + 4 + 9 + 1 = 25
+ 중심 (2, −3, 1), 반지름 5 // Centre (2, −3, 1), radius 5
+ 중심에서 xy평면까지의 거리 1 // The centre is 1 from the xy-plane
+ 반지름 √(25 − 1) = 2√(6), 넓이 24π // Radius √(25 − 1) = 2√(6), area 24π
= 정사영의 넓이 // Area of a projection
T 반지름이 6인 원판이 바닥과 60°로 기울어져 있습니다. 햇빛이 바로 위에서 비칠 때 그림자의 넓이와 모양을 구하고, 그림자의 넓이가 원판의 {3|4}배가 되는 각의 코사인을 구하세요. // A disk of radius 6 is tilted 60° to the ground, with the sun directly overhead. Find the area and shape of its shadow. What is the cosine of the tilt that makes the shadow {3|4} of the disk’s area?
+ 원판의 넓이 36π // Area of the disk: 36π
+ 그림자 36π × {1|2} = 18π // Shadow: 36π × {1|2} = 18π
+ 한 방향만 반으로 줄어 긴축 12, 짧은축 6인 타원 // Only one direction shrinks to half: an ellipse with axes 12 and 6
+ 넓이의 비가 cos θ이므로 cos θ = {3|4} // The ratio of areas is cos θ, so cos θ = {3|4}
= 상자 속의 막대 // Poles in a box
R 안쪽 길이가 가로 60 cm, 세로 40 cm, 높이 30 cm인 상자가 있습니다. // The inside of a box is 60 cm long, 40 cm wide and 30 cm high.
~ so; box; 60; 40; 30
?A 바닥에 눕혀 넣을 수 있는 가장 긴 막대와, 비스듬히 세워 넣을 수 있는 가장 긴 막대의 길이를 구하세요. // Find the longest thin pole that fits flat on the bottom, and the longest that fits in the box at a slant.
+ 바닥 √(60^2 + 40^2) = 20√(13) ≈ 72.1 cm // Flat: √(60^2 + 40^2) = 20√(13) ≈ 72.1 cm
+ 비스듬히 √(60^2 + 40^2 + 30^2) = √(6100) // Slanted: √(60^2 + 40^2 + 30^2) = √(6100)
+ 약 78.1 cm // About 78.1 cm
?T 80 cm 막대를 넣으려고 가로와 세로는 그대로 두고 상자를 높입니다. 높이는 적어도 얼마여야 할까요? // To fit an 80 cm pole, the box is made taller with the same base. What is the least height needed?
+ 5200 + h^2 ≥ 6400
+ h^2 ≥ 1200
+ h ≥ 20√(3), 약 34.7 cm // h ≥ 20√(3), about 34.7 cm
?C 막대가 두꺼우면 계산한 길이보다 짧은 것만 들어가는 까닭을 설명하세요. // Explain why a thick pole must be shorter than the calculated length.
+ 계산은 막대를 굵기가 없는 선분으로 봄 // The calculation treats the pole as a segment with no thickness
+ 상자의 구석은 뾰족해서 두꺼운 끝이 꼭짓점까지 닿지 못함 // The corners are pointed, so a thick end cannot reach the vertex
+ 그래서 양 끝에서 조금씩 짧아야 함 // So it must be a little shorter at both ends
= 드론과 안테나 // A drone and an antenna
R 1칸을 100 m로 하는 좌표공간에서 안테나는 원점에 있고 반지름 7칸까지 신호가 닿습니다. 드론은 A(2, 3, 6)에 있습니다. // In coordinates where one unit is 100 m, an antenna at the origin reaches 7 units in every direction. A drone is at A(2, 3, 6).
?A 신호가 닿는 경계의 식을 쓰고 드론이 신호를 받는지 확인하세요. // Write the equation of the boundary of the signal, and check whether the drone receives it.
+ x^2 + y^2 + z^2 = 49
+ 4 + 9 + 36 = 49
+ 꼭 경계에 있음 // The drone is exactly on the boundary
?T 드론이 같은 높이를 지키며 움직입니다. 신호를 받을 수 있는 영역의 모양과 넓이를 실제 단위(m²)로 구하세요. // The drone flies at the same height. Describe the region where it receives the signal, and find its area in m².
+ z = 6이면 x^2 + y^2 ≤ 49 − 36 = 13 // At z = 6: x^2 + y^2 ≤ 49 − 36 = 13
+ 반지름 √(13)칸인 원 // A circle of radius √(13) units
+ 1칸²은 100^2 = 10000 m² // One square unit is 100^2 = 10000 m²
+ 130000π ≈ 408000 m²
?C 높이 날수록 신호를 받는 영역이 작아지는 까닭을 구의 단면으로 설명하고, 신호가 끊기는 높이를 말하세요. // Use cross-sections of a sphere to explain why the region shrinks as the drone flies higher, and give the height where the signal is lost.
+ 높이 h의 단면은 반지름 √(49 − h^2)인 원 // At height h the section is a circle of radius √(49 − h^2)
+ h가 커지면 반지름이 줄어듦 // As h grows, the radius shrinks
+ h = 7에서 한 점, 700 m보다 높으면 신호가 없음 // At h = 7 it is a single point; above 700 m there is no signal
@h3u9
= 벡터의 계산 // Working with vectors
A a = (3, −1), b = (−2, 4)일 때 2a − 3b의 성분과 크기를 구하고, a와 b의 내적을 구해 두 벡터가 이루는 각이 예각인지 둔각인지 판단하세요. // For a = (3, −1) and b = (−2, 4), find 2a − 3b and its magnitude. Use a · b to decide whether the angle between a and b is acute or obtuse.
~ ve; -3,4,-2,5; 3,-1,a; -2,4,b
+ 2a − 3b = (6 + 6, −2 − 12) = (12, −14)
+ √(12^2 + 14^2) = √(340) = 2√(85)
+ a · b = 3 × (−2) + (−1) × 4 // a · b = 3 × (−2) + (−1) × 4
+ −10 < 0이므로 둔각 // −10 < 0, so the angle is obtuse
= 평행과 수직 // Parallel and perpendicular
A a = (2, k), b = (k − 1, 3)이 평행할 때의 k와 수직일 때의 k를 구하세요. // For a = (2, k) and b = (k − 1, 3), find k when the vectors are parallel, and when they are perpendicular.
+ 평행: 2 × 3 = k(k − 1) // Parallel: 2 × 3 = k(k − 1)
+ k^2 − k − 6 = 0, k = 3 또는 −2 // k^2 − k − 6 = 0, so k = 3 or −2
+ 수직: 2(k − 1) + 3k = 0 // Perpendicular: 2(k − 1) + 3k = 0
+ k = {2|5}
= 내적이 0이라는 뜻 // What a zero dot product means
C 0이 아닌 두 벡터의 내적이 0이면 왜 수직인지, 정의 a · b = ∣a∣∣b∣ cos θ로 설명하고, 내적의 부호로 무엇을 알 수 있는지 정리하세요. // Use a · b = ∣a∣∣b∣ cos θ to explain why non-zero vectors with dot product 0 are perpendicular. Summarize what the sign of a dot product tells you.
+ 크기는 0이 아니므로 cos θ = 0 // The magnitudes are not 0, so cos θ = 0
+ 0°와 180° 사이에서 θ = 90° // Between 0° and 180° this means θ = 90°
+ 양수이면 예각, 음수이면 둔각 // Positive: acute; negative: obtuse
+ 내적은 두 벡터가 얼마나 같은 쪽을 향하는지를 나타냄 // It measures how much the vectors point the same way
= 두 벡터가 이루는 각 // The angle between two vectors
A 세 점 A(1, 1), B(5, 3), C(2, 6)에 대해 ∠BAC의 코사인과 △ABC의 넓이를 벡터로 구하세요. // For A(1, 1), B(5, 3) and C(2, 6), use vectors to find cos ∠BAC and the area of △ABC.
~ gr; -0.6,7,-0.8,7; =; G1,1,5,3; G1,1,2,6; G5,3,2,6; p1,1; p5,3,B; p2,6,C; t0.1,0.4,A
+ AB = (4, 2), AC = (1, 5), 내적 4 + 10 = 14 // AB = (4, 2) and AC = (1, 5), with dot product 4 + 10 = 14
+ cos ∠BAC = {14|√(20) × √(26)} = {7|√(130)}
+ 넓이 {1|2}√(20 × 26 − 14^2) // Area: {1|2}√(20 × 26 − 14^2)
+ {1|2}√(324) = 9
= 크기에서 각 구하기 // An angle from magnitudes
T ∣a∣ = 3, ∣b∣ = 5, ∣a + b∣ = 7일 때 a · b와 두 벡터가 이루는 각을 구하고, ∣a − b∣를 구하세요. // Given ∣a∣ = 3, ∣b∣ = 5 and ∣a + b∣ = 7, find a · b, the angle between the vectors, and ∣a − b∣.
+ ∣a + b∣^2 = ∣a∣^2 + 2a · b + ∣b∣^2
+ 49 = 9 + 25 + 2a · b, a · b = {15|2}
+ cos θ = {1|2}, θ = 60°
+ ∣a − b∣^2 = 34 − 15 = 19, ∣a − b∣ = √(19)
= 힘과 일 // Force and work
C 수레를 끄는 힘 F = 50 N이 땅과 60°를 이룰 때, 10 m를 가는 동안 한 일이 500 J이 아닌 까닭을 내적으로 설명하고 값을 구하세요. // A cart is pulled 10 m by a force of 50 N at 60° to the ground. Use the dot product to explain why the work done is not 500 J, and find it.
~ ve; -1,11,-0.8,5; 10,0,s; 2.5,4.33,F
+ 일은 힘과 움직인 벡터의 내적 // Work is the dot product of force and displacement
+ 움직인 쪽으로 향한 힘만 일을 함: 50 cos 60° = 25 N // Only the part along the motion does work: 50 cos 60° = 25 N
+ 25 × 10 = 250 J
+ 위로 드는 부분은 움직임에 수직이라 일을 하지 않음 // The upward part is perpendicular to the motion and does no work
= 벡터로 쓴 직선과 원 // Lines and circles by vectors
A 점 (2, −1)을 지나고 법선벡터가 (3, 4)인 직선의 식을 구하고, 이 직선에 접하며 중심이 (3, 5)인 원의 식을 구하세요. // Find the line through (2, −1) with normal vector (3, 4), and the circle with centre (3, 5) tangent to it.
+ 3(x − 2) + 4(y + 1) = 0
+ 3x + 4y − 2 = 0
+ 거리 {∣9 + 20 − 2∣|5} = {27|5} // Distance: {∣9 + 20 − 2∣|5} = {27|5}
+ (x − 3)^2 + (y − 5)^2 = {729|25}
= 삼각형 속의 점 // A point inside a triangle
T △ABC의 안쪽 점 P가 2PA + 3PB + 4PC = 0(벡터)을 만족합니다. AP를 AB와 AC로 나타내고, AP를 이은 직선이 BC를 나누는 비를 구하세요. // P is inside △ABC with 2PA + 3PB + 4PC = 0 (vectors). Write AP using AB and AC, and find the ratio in which line AP divides BC.
+ PA = −AP, PB = AB − AP, PC = AC − AP
+ −9AP + 3AB + 4AC = 0
+ AP = {3AB + 4AC|9} = {7|9} × {3AB + 4AC|7}
+ BC를 4 : 3으로 내분하는 점을 지남 // It passes through the point dividing BC in the ratio 4 : 3
= 두 줄에 매단 간판 // A sign on two cables
R 무게 100 N인 간판이 두 줄에 매달려 있습니다. 왼쪽 줄은 수평과 30°, 오른쪽 줄은 60°를 이룹니다. 왼쪽 힘은 T₁, 오른쪽 힘은 T₂입니다. // A sign weighing 100 N hangs from two cables. The left cable makes 30° with the horizontal and the right one 60°. The tensions are T₁ (left) and T₂ (right).
~ gr; -5,4,-3.4,4.4; =; !; G0,0,-4.33,2.5; G0,0,2.17,3.75; G0,0,0,-3; p0,0; t-3.4,0.8,30°; t1.7,1.7,60°; t0,-2.6,100 N
?A 가로 방향과 세로 방향의 힘이 맞비기는 두 식을 쓰세요. // Write two equations saying that the horizontal and vertical forces balance.
+ 가로: T₁ cos 30° = T₂ cos 60° // Horizontal: T₁ cos 30° = T₂ cos 60°
+ 세로: T₁ sin 30° + T₂ sin 60° = 100 // Vertical: T₁ sin 30° + T₂ sin 60° = 100
?T T₁과 T₂를 구하고, 오른쪽 줄이 80 N까지만 견디면 어떻게 되는지 판단하세요. // Find T₁ and T₂. What happens if the right cable can hold only 80 N?
+ 첫 식에서 T₂ = √(3)T₁ // From the first equation T₂ = √(3)T₁
+ {1|2}T₁ + {3|2}T₁ = 100
+ T₁ = 50 N, T₂ = 50√(3) ≈ 86.6 N
+ 80 N을 넘으므로 오른쪽 줄이 끊어짐 // This is over 80 N, so the right cable breaks
?C 두 힘의 크기의 합이 100 N보다 큰 까닭과, 더 가파른 줄이 더 큰 힘을 받는 까닭을 설명하세요. // Explain why the two tensions add to more than 100 N, and why the steeper cable carries more.
+ 옆으로 당기는 부분은 서로 지워질 뿐 간판을 들지 않음 // The sideways parts only cancel each other and do not lift the sign
+ 두 줄의 가로 부분이 같아야 함 // The horizontal parts must be equal
+ 가파른 줄은 가로 부분이 작으므로 힘이 더 커야 같아짐 // The steeper cable has a smaller horizontal share, so its tension must be larger
= 두 비행기 // Two planes
R 1칸을 1 km로 하는 좌표평면에서 t분 뒤 비행기 A는 (0, 6) + t(8, 0), B는 (20, −9) + t(3, 4)에 있습니다. // In a plane where one unit is 1 km, after t minutes plane A is at (0, 6) + t(8, 0) and plane B at (20, −9) + t(3, 4).
?A 두 비행기의 속력을 km/분으로 구하세요. // Find the speed of each plane in km per minute.
+ A: 8 km/분 // A: 8 km/min
+ B: √(3^2 + 4^2) = 5 km/분 // B: √(3^2 + 4^2) = 5 km/min
?T t분 뒤 A에서 B를 향한 벡터를 구하고, 두 비행기가 가장 가까운 때와 그 거리를 구하세요. // Find the vector from A to B after t minutes, and when the planes are closest and how far apart they are then.
+ (20 − 5t, −15 + 4t)
+ (20 − 5t)^2 + (4t − 15)^2 = 41t^2 − 320t + 625
+ t = {320|82} ≈ 3.90분 // t = {320|82} ≈ 3.90 minutes
+ 거리^2 = 625 − {160^2|41} = {25|41}, 거리 ≈ 0.78 km // Distance^2 = 625 − {160^2|41} = {25|41}, so about 0.78 km
?C 두 길이 만나는 점이 있어도 비행기가 부딪치지 않는 까닭을 설명하고, 이 상황이 안전한지 의견을 쓰세요. // Explain why the planes do not collide even though their paths cross, and say whether this is safe.
+ 두 길은 y = 6에서 만나지만 B는 t = 3.75에, A는 다른 때에 지남 // The paths cross at y = 6; B is there at t = 3.75 but A passes at a different time
+ B는 (31.25, 6)에, 이때 A는 (30, 6)에 있음 // At that moment B is at (31.25, 6) and A at (30, 6)
+ 1분에 8 km를 가는 비행기에 0.78 km는 몇 초의 거리라 위험함 // At 8 km a minute, 0.78 km is only a few seconds of flight, so it is dangerous
`);
