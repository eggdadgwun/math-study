/* AP Calculus, AP Precalculus 단원. 형식은 more-lib.js 첫머리 */
(function (G) {
  const W = G.MS.moreText;

  W.ap1 = `
# 음함수
+ y = … 꼴로 풀지 않은 채 x와 y가 섞여 있는 식이에요. 원의 식이 대표예요. // An equation with x and y mixed together, not solved for y. A circle is the classic example.
+ 한 x에 y가 여러 개일 수 있어서, 기울기를 구할 때 x와 y가 모두 필요해요. // One x can have several y, so a slope needs both x and y.
? x^2 + y^2 = 9 를 y에 대해 풀면 식이 몇 개 나올까요? // Solve x^2 + y^2 = 9 for y. How many formulas do you get?
@ gr; -5,5,-4,4; O0,0,3,3
> y = √(9 − x^2), y = −√(9 − x^2)
> 위쪽 반원과 아래쪽 반원, 2개 // Upper and lower half: 2
? 점 (2, 1)은 x^3 + y^3 = 9 위에 있을까요? // Is (2, 1) on x^3 + y^3 = 9?
> 8 + 1 = 9
> 있다 // Yes
? x^2 + y^2 = 13 에서 x = 2 인 점은? // Which points of x^2 + y^2 = 13 have x = 2?
@ gr; -6,6,-5,5; O0,0,3.606,3.606; p2,3; p2,-3
> y^2 = 9
> (2, 3), (2, −3)
# y를 미분하면 y′ 이 붙는다
+ y는 x에 따라 변하는 "속 함수"예요. 그래서 y^3 을 미분하면 3y^2 에 y′ 을 곱해요. // y depends on x, so it is an inside function: y^3 differentiates to 3y^2 times y′.
+ 미분한 뒤 y′ 이 있는 항을 한쪽으로 모아 풀어요. // Then gather the y′ terms on one side and solve.
? y^4 을 x로 미분하면? // Differentiate y^4 with respect to x.
> 4y^3 y′
? x^2 + 3y^2 = 7 에서 y′ 은? // Find y′ for x^2 + 3y^2 = 7.
> 2x + 6yy′ = 0
> y′ = −{x|3y}
? y^2 = x^3 위의 점 (4, 8)에서 접선의 기울기는? // Find the slope of y^2 = x^3 at (4, 8).
> 2yy′ = 3x^2
> {3 × 16|2 × 8} = 3
# x와 y가 곱해진 항
+ xy는 곱의 미분을 써서 y + xy′ 이 돼요. // xy needs the product rule: y + xy′.
+ 앞에 −가 있으면 괄호를 씌워 두 항 모두에 붙여요. // With a minus in front, use brackets so both terms get it.
? xy = 12 위의 점 (3, 4)에서 접선의 기울기는? // Find the slope of xy = 12 at (3, 4).
@ gr; -1,10,-1,10; J1.3,10|H12; P-1.333,8; p3,4
> y + xy′ = 0 → y′ = −{y|x}
> −{4|3}
? x^2 y 를 x로 미분하면? // Differentiate x^2 y with respect to x.
> 2xy + x^2 y′
? x^2 − xy + y^2 = 3 위의 점 (2, 1)에서 y′ 은? // Find y′ on x^2 − xy + y^2 = 3 at (2, 1).
> 2x − (y + xy′) + 2yy′ = 0
> 4 − 1 − 2y′ + 2y′ = 0 → 3 = 0 // Substituting gives 3 on the left and 0 on the right
> 그런 y′ 은 없다: 접선이 세로로 선다 // No y′ works: the tangent is vertical
# 역함수의 미분
+ 그래프를 y = x 로 접으면 가로와 세로가 바뀌어요. 그래서 기울기는 역수가 돼요. // Folding in y = x swaps across and up, so the slope becomes its reciprocal.
+ (f⁻¹)′(b) = {1|f′(a)}, 여기서 f(a) = b. 반드시 a를 먼저 찾아요. // (f⁻¹)′(b) = {1|f′(a)} where f(a) = b. Find a first.
? f(3) = 7, f′(3) = 5 일 때 (f⁻¹)′(7)은? // f(3) = 7 and f′(3) = 5. Find (f⁻¹)′(7).
> {1|5}
? f(x) = x^3 + 2x 일 때 (f⁻¹)′(3)은? // f(x) = x^3 + 2x. Find (f⁻¹)′(3).
> f(1) = 3, f′(x) = 3x^2 + 2
> {1|3 + 2} = {1|5}
? f(x) = e^x + x 일 때 (f⁻¹)′(1)은? // f(x) = e^x + x. Find (f⁻¹)′(1).
> f(0) = 1, f′(x) = e^x + 1
> {1|1 + 1} = {1|2}
# 역삼각함수의 미분
+ (arcsin x)′ = {1|√(1 − x^2)}, (arctan x)′ = {1|1 + x^2}. // (arcsin x)′ = {1|√(1 − x^2)}, (arctan x)′ = {1|1 + x^2}.
+ 속이 x가 아니면 속의 미분을 곱해요. // If the inside is not just x, multiply by its derivative.
? y = arctan(3x) 를 미분하세요. // Differentiate y = arctan(3x).
> {3|1 + 9x^2}
? y = arcsin(x^2) 를 미분하세요. // Differentiate y = arcsin(x^2).
> {2x|√(1 − x^4)}
? y = arctan x 의 x = 1 에서의 접선은? // Find the tangent to y = arctan x at x = 1.
> 점 (1, {π|4}), 기울기 {1|1 + 1} = {1|2} // Point (1, {π|4}), slope {1|1 + 1} = {1|2}
> y = {π|4} + {1|2}(x − 1)`;

  W.ap2 = `
# 관련 변화율
+ 두 양이 식으로 묶여 있으면 변하는 빠르기도 묶여 있어요. 식을 시간 t로 미분해요. // If an equation links two quantities, it links their rates too. Differentiate it with respect to time t.
+ 커지면 +, 작아지면 − 예요. // Growing is +, shrinking is −.
? 정사각형의 한 변이 1초에 3 cm씩 늘 때, 한 변이 10 cm인 순간 넓이의 변화율은? // A square’s side grows 3 cm/s. How fast is the area growing when the side is 10 cm?
> {dA|dt} = 2s{ds|dt}
> 2 × 10 × 3 = 60 (cm²/초) // 2 × 10 × 3 = 60 cm²/s
? 공의 반지름이 1초에 1 cm씩 늘 때 r = 3 에서 부피의 변화율은? // A ball’s radius grows 1 cm/s. How fast is the volume growing at r = 3?
@ so; sph; r
> V = {4|3}πr^3 → {dV|dt} = 4πr^2 {dr|dt}
> 36π (cm³/초) // 36π cm³/s
? xy = 20 이고 x가 1초에 2씩 늘 때, x = 4 에서 y의 변화율은? // xy = 20 and x grows by 2 each second. How fast does y change when x = 4?
> y = 5,  x′y + xy′ = 0
> 2 × 5 + 4y′ = 0 → y′ = −{5|2} // Then 10 + 4y′ is 0, so y′ is −{5|2}
# 푸는 순서
+ ① 그림과 이름 ② 식 ③ t로 미분 ④ 그 순간의 값 넣기 ⑤ 단위. // ① Picture and names ② equation ③ differentiate by t ④ put in the values ⑤ units.
+ 값을 미분하기 전에 넣으면 상수가 되어 버려 틀려요! // Put numbers in before differentiating and they become constants: wrong!
? 자동차가 교차로에서 동쪽으로 60 km/h, 자전거가 북쪽으로 25 km/h로 갑니다. 같이 출발해 1시간 뒤 둘 사이가 벌어지는 빠르기는? // From a crossing a car goes east at 60 km/h and a bike north at 25 km/h. How fast are they separating after 1 hour?
@ rt; 60; 25; 65
> z^2 = x^2 + y^2 → zz′ = xx′ + yy′
> {60 × 60 + 25 × 25|65} = 65 (km/h)
? 높이와 반지름이 같은 원뿔 모양으로 모래가 1분에 12π m³씩 쌓입니다. h = 2 m일 때 높이의 변화율은? // Sand piles at 12π m³/min in a cone with height equal to radius. How fast is the height rising at h = 2 m?
@ so; cone; h; h
> V = {1|3}πh^3 → V′ = πh^2 h′
> 12π = 4πh′ → 3 (m/분) // 12π is 4πh′, so 3 m/min
? 40 m 떨어진 곳에서 기구가 1초에 2 m씩 올라갑니다. 높이 30 m일 때 나와 기구 사이의 거리는 얼마나 빨리 늘까요? // A balloon 40 m away rises at 2 m/s. At height 30 m, how fast does its distance from you grow?
@ rt; 40; 30; 50
> zz′ = hh′
> {30 × 2|50} = 1.2 (m/초) // {30 × 2|50} = 1.2 m/s
# 로피탈 정리
+ {0|0} 이나 {∞|∞} 꼴일 때만 분자와 분모를 "따로" 미분해요. // Only for {0|0} or {∞|∞}: differentiate top and bottom separately.
+ 몫의 미분이 아니에요! 쓰기 전에 꼴부터 확인해요. // It is not the quotient rule! Check the form first.
? lim (x→0) {sin 5x|x} 는? // Find lim (x→0) {sin 5x|x}.
> {0|0} 꼴 → {5 cos 5x|1} // The form is {0|0} → {5 cos 5x|1}
> 5
? lim (x→∞) {ln x|x} 는? // Find lim (x→∞) {ln x|x}.
> {∞|∞} 꼴 → {1/x|1} // The form is {∞|∞} → {1/x|1}
> 0
? lim (x→0) {e^x − 1 − x|x^2} 은? // Find lim (x→0) {e^x − 1 − x|x^2}.
> {e^x − 1|2x} : 아직 {0|0} 꼴 // {e^x − 1|2x}: still {0|0}
> {e^x|2} → {1|2}
# 0 × ∞ 꼴
+ 하나를 분모로 내려 {0|0} 이나 {∞|∞} 로 바꾼 뒤 로피탈을 써요. // Move one factor to the bottom to get {0|0} or {∞|∞}, then use L’Hôpital.
+ 1^(∞), 0^0 꼴은 먼저 ln을 씌워요. // For 1^(∞) or 0^0, take ln first.
? lim (x→0+) x ln x 는? // Find lim (x→0+) x ln x.
> {ln x|1/x} → {1/x|−1/x^2} = −x
> 0
? lim (x→∞) xe^(−x) 은? // Find lim (x→∞) xe^(−x).
> {x|e^x} → {1|e^x}
> 0
? lim (x→∞) x sin {1|x} 은? // Find lim (x→∞) x sin {1|x}.
> t = {1|x} : {sin t|t} // t = {1|x} gives {sin t|t}
> 1
# 접선으로 어림하기
+ 아주 가까이 보면 곡선은 접선과 거의 같아요. f(a) + f′(a)(x − a). // Up close a curve looks like its tangent: f(a) + f′(a)(x − a).
+ ∪ 모양이면 접선이 아래에 있어 어림값이 작고, ∩ 모양이면 커요. // For ∪ the tangent lies below, so the estimate is low; for ∩ it is high.
? √(4.1) 을 어림하세요. // Estimate √(4.1).
@ gr; -0.5,8,-0.5,3.5; R1; P0.25,1; p4,2
> f(x) = √(x), a = 4, f′(4) = {1|4}
> 2 + {1|4} × 0.1 = 2.025
? 위 어림값은 참값보다 클까요, 작을까요? // Is that estimate too high or too low?
> √(x) 는 ∩ 모양이라 접선이 위에 있다 // √(x) bends like ∩, so the tangent is above
> 크다 // Too high
? f(2) = 3, f′(2) = −4 일 때 f(1.9)를 어림하세요. // f(2) = 3 and f′(2) = −4. Estimate f(1.9).
> 3 + (−4) × (−0.1) = 3.4`;

  W.ap3 = `
# 미분방정식
+ 답이 수가 아니라 함수예요. 넣어서 식이 맞으면 해예요. // The answer is a function, not a number. It is a solution if it fits when you put it in.
+ C가 있는 일반해는 곡선 가족 전체, 처음값이 있으면 그중 하나로 정해져요. // The general solution with C is a whole family; an initial value picks one.
? y = e^(3x) 은 y′ = 3y 의 해일까요? // Does y = e^(3x) solve y′ = 3y?
> y′ = 3e^(3x) // y′ is 3e^(3x)
> 3y와 같으므로 해이다 // Equal to 3y, so yes
? y′ = 6x^2, y(1) = 5 의 해는? // Solve y′ = 6x^2, y(1) = 5.
> y = 2x^3 + C, 5 = 2 + C
> y = 2x^3 + 3
? y = sin 2x 가 y″ = ky 를 만족할 때 k는? // y = sin 2x satisfies y″ = ky. Find k.
> y″ = −4 sin 2x // y″ is −4 sin 2x
> k = −4
# 기울기장
+ 점마다 그 자리의 기울기를 짧은 선으로 그린 지도예요. 물결을 따라가듯 해를 그려요. // A map of short lines, each with the slope at that point. Follow the flow to draw a solution.
+ y′ 이 x만의 식이면 세로줄마다 기울기가 같고, y만의 식이면 가로줄마다 같아요. // If y′ depends only on x, slopes match in each column; only on y, in each row.
? y′ = x − y 일 때 점 (3, 1)의 선분 기울기는? // For y′ = x − y, find the slope drawn at (3, 1).
> 3 − 1 = 2
? y′ = x − y 에서 선분이 가로로 눕는 점들은? // For y′ = x − y, where are the little lines flat?
@ gr; -4,4,-4,4; P1,0
> x − y = 0
> 직선 y = x 위 // On the line y = x
? 가로줄마다 선분의 기울기가 같은 기울기장은 y′ = 2x, y′ = y 중 어느 것? // Slopes match along each row. Is it y′ = 2x or y′ = y?
> 가로줄에서는 y가 일정하다 // Along a row y is constant
> y′ = y
# 변수분리
+ y는 y끼리 dy와, x는 x끼리 dx와 모은 뒤 양쪽을 적분해요. // Put the y’s with dy and the x’s with dx, then integrate both sides.
+ C는 적분하자마자 붙여야 해요. 나중에 붙이면 틀려요. // Add C right when you integrate, not at the end.
? {dy|dx} = 2xy, y(0) = 3 을 푸세요. // Solve {dy|dx} = 2xy, y(0) = 3.
> {dy|y} = 2x dx → ln∣y∣ = x^2 + C
> y = 3e^(x^2)
? {dy|dx} = {x^2|y^2}, y(0) = 2 를 푸세요. // Solve {dy|dx} = {x^2|y^2}, y(0) = 2.
> y^2 dy = x^2 dx → y^3 = x^3 + C
> 8 = C
> y^3 = x^3 + 8
? {dy|dx} = y^2, y(0) = 1 을 푸세요. // Solve {dy|dx} = y^2, y(0) = 1.
> −{1|y} = x + C, C = −1
> y = {1|1 − x}
# 지수적 증가와 감소
+ "늘어나는 빠르기가 지금 양에 비례"하면 y′ = ky 이고 y = Ce^(kt) 예요. // “Rate proportional to amount” means y′ = ky, so y = Ce^(kt).
+ 2배가 되는 시간이나 반감기는 처음 양과 상관없이 늘 같아요. // Doubling time and half-life do not depend on the starting amount.
? 반감기가 5년인 물질 80 g은 15년 뒤에 몇 g? // Half-life 5 years. How much of 80 g is left after 15 years?
@ ce; 80,40,20,?; ÷2
> 80 × ({1|2})^3 = 10
? y′ = 0.02y 일 때 2배가 되는 데 걸리는 시간은? (ln 2 ≈ 0.693) // y′ = 0.02y. How long to double? (ln 2 ≈ 0.693)
> e^(0.02t) = 2
> {0.693|0.02} = 34.65
? y(0) = 50, y(2) = 200 인 지수 증가에서 y(3)은? // Exponential growth with y(0) = 50 and y(2) = 200. Find y(3).
> 2 동안 4배 → 1 동안 2배 // Times 4 in 2 units → times 2 in 1
> 200 × 2 = 400
# 오일러 방법
+ 지금 기울기로 작은 걸음 h만큼 직선으로 가고, 새 자리에서 다시 기울기를 재요. // Walk a small step h along the current slope, then measure the slope again.
+ 새 y = 이전 y + h × 기울기. 걸음이 작을수록 정확해요. // new y = old y + h × slope. Smaller steps are more accurate.
? y′ = 2x, y(1) = 4, h = 0.1 일 때 y(1.1)의 어림값은? // y′ = 2x, y(1) = 4, h = 0.1. Estimate y(1.1).
> 4 + 0.1 × 2 = 4.2
? y′ = y, y(0) = 1, h = 0.5 로 두 걸음 가면? // y′ = y, y(0) = 1. Take two steps of h = 0.5.
@ tb; x,0,0.5,1/y,1,?,?
> 1 + 0.5 × 1 = 1.5
> 1.5 + 0.5 × 1.5 = 2.25
? 위 값은 참값 e ≈ 2.718보다 작습니다. 까닭은? // That is below the true e ≈ 2.718. Why?
> 해가 ∪ 모양이라 접선이 늘 아래로 간다 // The solution bends ∪, so tangents run below it
# 로지스틱 모형 (BC)
+ 처음에는 지수처럼 늘다가 한계 L에 가까워지면 느려져요. y′ = ky(1 − {y|L}). // It starts like exponential growth, then slows near the limit L: y′ = ky(1 − {y|L}).
+ 가장 빨리 느는 때는 y = {L|2} 일 때예요. // It grows fastest at y = {L|2}.
? y′ = 0.3y(1 − {y|500}) 에서 t → ∞ 일 때 y는? // For y′ = 0.3y(1 − {y|500}), what does y approach?
> 500
? 위에서 가장 빨리 느는 때의 y는? // At what y does it grow fastest?
> {500|2} = 250
? y′ = 2y − 0.01y^2 의 한계는? // Find the limit for y′ = 2y − 0.01y^2.
> 2y(1 − {y|200})
> 200`;

  W.ap4 = `
# 함수의 평균값
+ 넓이는 그대로 두고 평평하게 고른 높이예요: {1|b − a}∫[a, b] f(x) dx. // The height if the area were levelled flat: {1|b − a}∫[a, b] f(x) dx.
+ 평균변화율과 헷갈리지 마세요. 그것은 기울기예요. // Do not mix it up with the average rate of change, which is a slope.
? f(x) = 3x^2 의 [0, 2]에서의 평균값은? // Find the average value of f(x) = 3x^2 on [0, 2].
@ gr; -0.3,2.3,-1,13; D0,2|P3,0,0; P3,0,0; Y4; p1.155,4
> {1|2}∫[0, 2] 3x^2 dx = {8|2} = 4
? f(x) = sin x 의 [0, π]에서의 평균값은? // Find the average value of sin x on [0, π].
> {1|π}∫[0, π] sin x dx = {2|π}
? 평균값이 6인 f에 대해 ∫[1, 4] f(x) dx 는? // f has average value 6 on [1, 4]. Find ∫[1, 4] f(x) dx.
@ rc; 3; 6
> 6 × (4 − 1) = 18
# 적분의 평균값 정리
+ 연속함수는 그 평균값을 구간 안 어딘가에서 꼭 실제로 가져요. // A continuous function really takes its average value somewhere in the interval.
+ 평균값을 구하고 f(c) = 평균값을 풀어요. // Find the average, then solve f(c) = average.
? f(x) = 2x 의 [1, 5]에서 평균값을 갖는 c는? // For f(x) = 2x on [1, 5], find c with f(c) equal to the average.
> 평균값 {25 − 1|4} = 6 // Average {25 − 1|4} = 6
> 2c = 6 → c = 3
? f(x) = 3x^2 의 [0, 2]에서 c는? // For f(x) = 3x^2 on [0, 2], find c.
> 평균값 4 // Average 4
> 3c^2 = 4 → c = {2|√(3)}
? 하루 평균 기온이 12°C이고 기온이 연속으로 변했다면, 꼭 12°C인 순간이 있을까요? // The day’s average was 12°C and temperature changed continuously. Was it ever exactly 12°C?
> 평균값 정리에 따라 있다 // By the theorem, yes
# 원판 방법
+ 돌려서 생긴 입체를 얇게 썰면 원판이에요: V = π∫[a, b] (반지름)² dx. // Slice a solid of revolution and you get disks: V = π∫[a, b] (radius)² dx.
+ 반지름은 축에서 곡선까지의 거리예요. // The radius is the distance from the axis to the curve.
? y = x (0 ≤ x ≤ 3)를 x축 둘레로 돌린 부피는? // Spin y = x, 0 ≤ x ≤ 3, about the x-axis.
@ so; cone; 3; 3
> π∫[0, 3] x^2 dx = 9π
? y = e^x (0 ≤ x ≤ 1)를 x축 둘레로 돌리면? // Spin y = e^x, 0 ≤ x ≤ 1, about the x-axis.
> π∫[0, 1] e^(2x) dx
> {π(e^2 − 1)|2}
? y = √(4 − x^2) (−2 ≤ x ≤ 2)를 돌리면 어떤 입체이고 부피는? // Spin y = √(4 − x^2), −2 ≤ x ≤ 2. What solid, what volume?
@ so; sph; 2
> 반지름 2인 구 // A sphere of radius 2
> {4|3}π × 8 = {32π|3}
# 구멍 난 원판
+ 가운데가 비면 바깥 원판에서 안쪽 원판을 빼요: π∫(R^2 − r^2) dx. // With a hole, subtract the inner disk: π∫(R^2 − r^2) dx.
+ (R − r)^2 이 아니에요! 각각 제곱한 뒤 빼요. // It is not (R − r)^2! Square each first.
? y = 2 와 y = 1 사이(0 ≤ x ≤ 3)를 x축 둘레로 돌리면? // Spin the region between y = 2 and y = 1, 0 ≤ x ≤ 3, about the x-axis.
> π∫[0, 3] (4 − 1) dx = 9π
? y = √(x) 와 y = x 사이를 x축 둘레로 돌리면? // Spin the region between y = √(x) and y = x about the x-axis.
@ gr; -0.2,1.4,-0.2,1.3; D0,1|R1|P1,0; R1; P1,0; g1,1
> 0 ≤ x ≤ 1, 바깥 √(x), 안쪽 x // 0 ≤ x ≤ 1, outer √(x), inner x
> π∫[0, 1] (x − x^2) dx = {π|6}
? y = x^2 (0 ≤ x ≤ 1)과 x축 사이를 y = −1 둘레로 돌릴 때 식은? // Spin the region under y = x^2, 0 ≤ x ≤ 1, about y = −1. Set it up.
> 바깥 x^2 + 1, 안쪽 1 // Outer x^2 + 1, inner 1
> π∫[0, 1] ((x^2 + 1)^2 − 1) dx
# 단면을 아는 입체
+ 돌린 입체가 아니어도 단면의 넓이 A(x)를 알면 쌓을 수 있어요: ∫[a, b] A(x) dx. // Even without spinning, stack known slices: ∫[a, b] A(x) dx.
+ 정사각형이면 s^2, 반원이면 {π|8}s^2, 정삼각형이면 {√(3)|4}s^2 이에요. // Squares s^2, half disks {π|8}s^2, equilateral triangles {√(3)|4}s^2.
? 밑면이 y = √(x) 와 x축 사이(0 ≤ x ≤ 4), 단면이 정사각형일 때 부피는? // The base lies under y = √(x), 0 ≤ x ≤ 4, with square slices. Find the volume.
> s^2 = x
> ∫[0, 4] x dx = 8
? 같은 밑면에 단면이 반원이면? // Same base with half-disk slices?
> {π|8} × 8 = π
? 단면의 넓이가 A(x) = 6 − x (0 ≤ x ≤ 6)인 입체의 부피는? // Slices have area A(x) = 6 − x for 0 ≤ x ≤ 6. Find the volume.
> ∫[0, 6] (6 − x) dx = 18`;

  W.ap5 = `
# 부분분수
+ 통분을 거꾸로 해서 분수 하나를 쉬운 분수 여럿으로 나눠요. // Undo a common denominator: split one fraction into simpler ones.
+ 분자의 차수가 분모보다 낮아야 해요. 아니면 먼저 나눗셈! // The top must have lower degree. If not, divide first!
? {1|x − 1} + {2|x + 3} 을 하나로 합치면? // Combine {1|x − 1} + {2|x + 3}.
> {x + 3 + 2x − 2|(x − 1)(x + 3)}
> {3x + 1|(x − 1)(x + 3)}
? {5|x(x + 5)} 를 나누세요. // Split {5|x(x + 5)}.
> {A|x} + {B|x + 5},  A = 1, B = −1
> {1|x} − {1|x + 5}
? {x^2|x^2 − 1} 은 어떻게 시작할까요? // How do you start with {x^2|x^2 − 1}?
> 차수가 같으므로 먼저 나눈다 // Equal degrees, so divide first
> 1 + {1|x^2 − 1}
# 가리기 방법
+ A를 구할 때 그 인수를 손으로 가리고, 그 인수를 0으로 만드는 x를 넣어요. // To find A, cover its factor and put in the x that makes that factor 0.
+ 분모가 서로 다른 일차식의 곱일 때만 써요. // It works for distinct linear factors.
? {7x − 1|(x − 1)(x + 1)} 의 A와 B는? // Find A and B for {7x − 1|(x − 1)(x + 1)}.
> x = 1 : A = {6|2} = 3
> x = −1 : B = {−8|−2} = 4
? {x + 10|(x − 2)(x + 4)} 를 나누세요. // Split {x + 10|(x − 2)(x + 4)}.
> {12|6} = 2,  {6|−6} = −1
> {2|x − 2} − {1|x + 4}
? {6|x(x − 1)(x + 2)} 의 {A|x} 에서 A는? // In {6|x(x − 1)(x + 2)}, find A of {A|x}.
> x = 0 을 넣는다: {6|(−1) × 2} = −3 // Put x = 0: {6|(−1) × 2} = −3
# 부분분수로 적분하기
+ 나누고 나면 모두 ln이 돼요. ∫ {1|x − a} dx = ln∣x − a∣ + C // After splitting, each part is a log: ∫ {1|x − a} dx = ln∣x − a∣ + C
+ 로그끼리는 합쳐서 하나로 쓸 수 있어요. // Logs can then be combined into one.
? ∫ {1|x(x + 1)} dx 는? // Find ∫ {1|x(x + 1)} dx.
> {1|x} − {1|x + 1}
> ln∣{x|x + 1}∣ + C
? ∫[2, 3] {2|x^2 − 1} dx 는? // Find ∫[2, 3] {2|x^2 − 1} dx.
> {1|x − 1} − {1|x + 1}
> ln {2|4} − ln {1|3} = ln {3|2}
? ∫ {7x − 1|(x − 1)(x + 1)} dx 는? // Find ∫ {7x − 1|(x − 1)(x + 1)} dx.
> {3|x − 1} + {4|x + 1}
> 3 ln∣x − 1∣ + 4 ln∣x + 1∣ + C
# 이상적분
+ 끝이 ∞이면 b까지 적분하고 b → ∞ 로 보내요. 유한한 값이면 수렴이에요. // With an endless limit, integrate to b and let b → ∞. A finite value means it converges.
+ 끝없이 긴 도형도 넓이가 유한할 수 있어요! // An endlessly long shape can have finite area!
? ∫[1, ∞] {1|x^3} dx 는? // Find ∫[1, ∞] {1|x^3} dx.
@ gr; -0.3,6,-0.2,1.5; D1,6|I1,3; J0.8,6|I1,3
> −{1|2b^2} + {1|2}
> {1|2}
? ∫[0, ∞] e^(−x) dx 는? // Find ∫[0, ∞] e^(−x) dx.
> 1 − e^(−b)
> 1
? ∫[1, ∞] {1|x} dx 는? // Find ∫[1, ∞] {1|x} dx.
> ln b → ∞
> 발산 // It diverges
# p 로 판단하기
+ ∫[1, ∞] {1|x^p} dx 는 p > 1 이면 수렴, p ≤ 1 이면 발산해요. // ∫[1, ∞] {1|x^p} dx converges for p > 1 and diverges for p ≤ 1.
+ 0 근처(0부터 1까지)에서는 거꾸로 p < 1 일 때 수렴해요. // Near 0 (from 0 to 1) it is the reverse: it converges for p < 1.
? ∫[1, ∞] {1|√(x)} dx 는 수렴할까요? // Does ∫[1, ∞] {1|√(x)} dx converge?
> p = {1|2} ≤ 1
> 발산 // No
? ∫[1, ∞] {1|x^1.01} dx 는? // And ∫[1, ∞] {1|x^1.01} dx?
> p = 1.01 > 1
> 수렴 // Yes
? ∫[1, ∞] {1|x^2 + 1} dx 는? // And ∫[1, ∞] {1|x^2 + 1} dx?
> {1|x^2} 보다 작다 // It is smaller than {1|x^2}
> 수렴 // It converges
# 끝에서 치솟는 함수
+ 구간 안에서 분모가 0이 되는 곳이 있는지 먼저 확인해요. // First check whether the bottom is 0 anywhere in the interval.
+ 가운데에 있으면 그 점에서 둘로 나누어, 둘 다 수렴해야 수렴이에요. // If it is in the middle, split there; both parts must converge.
? ∫[0, 1] {1|√(x)} dx 는? // Find ∫[0, 1] {1|√(x)} dx.
> 2 − 2√(a), a → 0
> 2
? ∫[0, 1] {1|x} dx 는? // Find ∫[0, 1] {1|x} dx.
> −ln a → ∞
> 발산 // It diverges
? ∫[−1, 1] {1|x^2} dx = −2 라는 계산은 왜 틀렸을까요? // Why is “∫[−1, 1] {1|x^2} dx is −2” wrong?
> x = 0 에서 치솟는다 // It blows up at x = 0
> 양수인 함수의 넓이가 음수일 수 없다: 발산 // A positive function cannot give a negative area: it diverges`;

  W.ap6 = `
# 매개변수
+ x와 y를 모두 시간 t로 나타내요. 길의 모양뿐 아니라 언제 어디 있는지도 알 수 있어요. // Both x and y depend on time t, so you know where and when, not just the path.
+ t를 없애면 길의 식이 돼요. // Remove t to get the path equation.
? x = t − 1, y = t^2 일 때 t = 3 의 위치는? // x = t − 1, y = t^2. Where is it at t = 3?
> (2, 9)
? x = 2t, y = 4t^2 에서 t를 없애면? // Remove t from x = 2t, y = 4t^2.
> t = {x|2}
> y = x^2
? x = 2 cos t, y = 3 sin t 는 어떤 곡선? // What curve is x = 2 cos t, y = 3 sin t?
@ gr; -5,5,-4,4; O0,0,2,3
> cos과 sin의 제곱의 합은 1 // The squares of cos and sin add to 1
> {x^2|4} + {y^2|9} = 1 : 타원 // {x^2|4} + {y^2|9} = 1, an ellipse
# 곡선의 기울기
+ {dy|dx} = {y′(t)|x′(t)}. 세로 빠르기를 가로 빠르기로 나눈 거예요. // {dy|dx} = {y′(t)|x′(t)}: upward speed over sideways speed.
+ y′(t) = 0 이면 가로 접선, x′(t) = 0 이면 세로 접선이에요. // y′(t) = 0: horizontal tangent. x′(t) = 0: vertical tangent.
? x = t^2 + 1, y = t^3 − t 일 때 t = 2 에서의 기울기는? // x = t^2 + 1, y = t^3 − t. Find the slope at t = 2.
> {3 × 4 − 1|2 × 2} = {11|4}
? 위 곡선에 가로 접선이 생기는 t는? // For which t is its tangent horizontal?
> 3t^2 − 1 = 0
> t = ±{1|√(3)}
? x = t^2, y = t^3 일 때 {d^2 y|dx^2} 은? // x = t^2, y = t^3. Find {d^2 y|dx^2}.
> {dy|dx} = {3t|2}
> t로 미분해 x′ 으로 나눈다: {3/2|2t} = {3|4t} // Differentiate by t and divide by x′: {3/2|2t} = {3|4t}
# 속력과 길이
+ 속력은 √(x′^2 + y′^2). 길이는 속력을 적분해요. // Speed is √(x′^2 + y′^2). Length is the integral of speed.
+ 작은 직각삼각형의 빗변을 이어 붙인 것이에요. // It joins the hypotenuses of tiny right triangles.
? 속도가 (6, 8)일 때 속력은? // The velocity is (6, 8). Find the speed.
@ rt; 6; 8; ?
> √(36 + 64) = 10
? x = 5 cos t, y = 5 sin t 의 0 ≤ t ≤ π 까지의 길이는? // Find the length of x = 5 cos t, y = 5 sin t for 0 ≤ t ≤ π.
> 속력은 늘 5 // The speed is always 5
> 5π
? x = t^2, y = {2|3}t^3 의 0 ≤ t ≤ 1 길이의 식은? // Set up the length of x = t^2, y = {2|3}t^3 for 0 ≤ t ≤ 1.
> x′ = 2t, y′ = 2t^2
> ∫[0, 1] 2t√(1 + t^2) dt
> {2|3}(2√(2) − 1)
# 극좌표
+ 거리 r과 방향 θ로 자리를 나타내요. x = r cos θ, y = r sin θ. // Give a place by distance r and direction θ: x = r cos θ, y = r sin θ.
+ r^2 = x^2 + y^2 을 써서 서로 바꿔요. // Use r^2 = x^2 + y^2 to change back.
? 극좌표 (6, {π|3})를 직교좌표로 바꾸세요. // Change the polar point (6, {π|3}) to rectangular form.
> 6 × {1|2} = 3,  6 × {√(3)|2} = 3√(3)
> (3, 3√(3))
? r = 4 sin θ 를 x, y의 식으로 바꾸세요. // Write r = 4 sin θ in x and y.
@ gr; -5,5,-1,5; O0,2,2,2; p0,2
> r^2 = 4r sin θ → x^2 + y^2 = 4y
> x^2 + (y − 2)^2 = 4
? 직선 x = 3 을 극방정식으로 나타내면? // Write the line x = 3 in polar form.
> r cos θ = 3
> r = {3|cos θ}
# 극좌표의 넓이
+ 가는 부채꼴 {1|2}r^2 dθ 를 모아요: {1|2}∫ r^2 dθ. // Add thin sectors {1|2}r^2 dθ: {1|2}∫ r^2 dθ.
+ 한 바퀴가 언제 끝나는지, 겹쳐 세지 않는지 확인해요. // Check when one full trace ends so nothing is counted twice.
? r = 3 의 0 ≤ θ ≤ {π|3} 부분의 넓이는? // Area swept by r = 3 for 0 ≤ θ ≤ {π|3}?
@ sec; 60; 3; {π|3}
> {1|2} × 9 × {π|3} = {3π|2}
? r = θ 의 0 ≤ θ ≤ 2 부분의 넓이는? // Area swept by r = θ for 0 ≤ θ ≤ 2?
> {1|2} × {2^3|3} = {4|3}
? r = 2 sin θ 전체의 넓이는? // Find the whole area of r = 2 sin θ.
> 0부터 π까지에서 한 바퀴 // One full trace is 0 to π
> 반지름 1인 원이므로 π // It is a circle of radius 1: π`;

  W.ap7 = `
# 부분합과 일반항 판정
+ 급수의 값은 부분합이 다가가는 값이에요. // The value of a series is what its partial sums approach.
+ 일반항이 0으로 가지 않으면 무조건 발산. 0으로 가면 "아직 모름"이에요. // If the terms do not go to 0 it diverges. If they do, you still do not know.
? ∑ {3n|n + 2} 은 수렴할까요? // Does ∑ {3n|n + 2} converge?
> 일반항이 3으로 간다 // The terms go to 3
> 발산 // It diverges
? 부분합이 Sₙ = 5 − {1|n} 인 급수의 합은? // The partial sums are Sₙ = 5 − {1|n}. Find the sum.
> {1|n} → 0
> 5
? ∑ (n=0 → ∞) 4({1|3})^n 은? // Find ∑ (n=0 → ∞) 4({1|3})^n.
> 첫째항 4, 공비 {1|3} // First term 4, ratio {1|3}
> 4 ÷ {2|3} = 6
# p-급수
+ ∑ {1|n^p} 은 p > 1 이면 수렴, p ≤ 1 이면 발산해요. // ∑ {1|n^p} converges for p > 1 and diverges for p ≤ 1.
+ p = 1 인 조화급수는 아주 천천히 커지지만 끝이 없어요. // The harmonic series (p = 1) grows very slowly but without end.
? ∑ {1|n^3} 은? // What about ∑ {1|n^3}?
> p = 3 > 1
> 수렴 // It converges
? ∑ {1|√(n)} 은? // What about ∑ {1|√(n)}?
> p = {1|2}
> 발산 // It diverges
? ∑ {n|n^2.5} 은? // What about ∑ {n|n^2.5}?
> {1|n^1.5}, p = 1.5 > 1
> 수렴 // It converges
# 비교 판정
+ 수렴하는 급수보다 작으면 수렴, 발산하는 급수보다 크면 발산이에요. // Smaller than a convergent series: converges. Larger than a divergent one: diverges.
+ 모양이 비슷하면 비의 극한이 0이 아닌 유한한 수인지 봐요. 그러면 운명이 같아요. // If two look alike and their ratio goes to a finite non-zero number, they share the same fate.
? ∑ {1|n^2 + 5} 은? // What about ∑ {1|n^2 + 5}?
> {1|n^2} 보다 작다 // Smaller than {1|n^2}
> 수렴 // It converges
? ∑ {1|√(n) − 0.5} 은? // What about ∑ {1|√(n) − 0.5}?
> {1|√(n)} 보다 크다 // Larger than {1|√(n)}
> 발산 // It diverges
? ∑ {2n + 1|n^3 + 4} 는? // What about ∑ {2n + 1|n^3 + 4}?
> {1|n^2} 과 비교: 비가 2로 간다 // Compare with {1|n^2}: the ratio goes to 2
> 수렴 // It converges
# 비판정법
+ 이웃한 항의 비의 극한 L: L < 1 수렴, L > 1 발산, L = 1 이면 모름. // Let L be the limit of the ratio of neighbours: L < 1 converges, L > 1 diverges, L = 1 tells nothing.
+ n! 이나 거듭제곱이 있을 때 특히 좋아요. // Best with factorials and powers.
? ∑ {n|3^n} 은? // What about ∑ {n|3^n}?
> {n + 1|3n} → {1|3}
> 수렴 // It converges
? ∑ {n!|10^n} 은? // What about ∑ {n!|10^n}?
> {n + 1|10} → ∞
> 발산 // It diverges
? ∑ {1|n^2} 에 비판정법을 쓰면? // Try the ratio test on ∑ {1|n^2}.
> {n^2|(n + 1)^2} → 1
> 알 수 없다. p-급수로 판단한다 // No information. Use the p-series
# 교대급수
+ 부호가 번갈고, 크기가 줄어 0으로 가면 수렴해요. // Alternating signs with sizes shrinking to 0 converges.
+ 오차는 처음 버린 항보다 작아요. 어림할 때 아주 편해요. // The error is smaller than the first term left out: very handy.
? 1 − {1|2} + {1|3} − {1|4} + … 는? // What about 1 − {1|2} + {1|3} − {1|4} + …?
@ gr; 0,9,-0.1,1.2; p1,1; p2,0.5; p3,0.833; p4,0.583; p5,0.783; p6,0.617; p7,0.76; p8,0.635; Y0.693
> 크기가 줄어 0으로 간다 // Sizes shrink to 0
> 수렴 (그 값은 ln 2) // It converges (to ln 2)
? 위 급수를 4항까지 더하면 오차는 얼마보다 작을까요? // Adding 4 terms of it, the error is less than what?
> 처음 버린 항 // The first term left out
> {1|5}
? 위 급수는 절대수렴일까요? // Does it converge absolutely?
> 절댓값을 붙이면 조화급수 → 발산 // With absolute values it is the harmonic series → diverges
> 조건수렴 // Only conditionally
# 수렴 반지름
+ ∑ cₙ(x − a)^n 은 a를 중심으로 거리 R 안에서 수렴해요. 비판정법으로 R을 구해요. // ∑ cₙ(x − a)^n converges within distance R of a. Find R with the ratio test.
+ 양 끝점은 따로 넣어 확인해요. // Check each endpoint separately.
? ∑ {x^n|4^n} 의 수렴 반지름은? // Find the radius of convergence of ∑ {x^n|4^n}.
> ∣{x|4}∣ < 1
> R = 4
? ∑ {(x − 2)^n|n} 의 수렴 구간은? // Find the interval of convergence of ∑ {(x − 2)^n|n}.
> ∣x − 2∣ < 1 → 1 < x < 3
> x = 1 : 교대급수 수렴, x = 3 : 조화급수 발산 // x = 1: alternating, converges. x = 3: harmonic, diverges
> 1 ≤ x < 3
? ∑ {x^n|n!} 의 수렴 반지름은? // Find the radius of ∑ {x^n|n!}.
> {∣x∣|n + 1} → 0
> 모든 x에서 수렴: R = ∞ // It converges for every x: R = ∞`;

  W.ap8 = `
# 곡선을 흉내 내는 다항식
+ 한 점에서 값, 기울기, 휘는 정도 …를 차례로 맞춘 다항식이에요. // A polynomial that matches the value, slope, bending … at one point.
+ 차수를 올릴수록 더 넓은 곳에서 곡선과 붙어요. // Higher degree means it hugs the curve further out.
? e^x 를 x = 0 에서 흉내 낸 1차식은? // Give the first-degree copy of e^x at 0.
@ gr; -3,3,-1,6; E2.718; P1,1; P0.5,1,1; g0,1
> 값 1, 기울기 1 // Value 1, slope 1
> 1 + x
? e^x 의 2차식은? // And the second-degree one?
> 이계도함수도 1 : {1|2}x^2 추가 // The second derivative is 1 too: add {1|2}x^2
> 1 + x + {x^2|2}
? 위 2차식으로 e^0.2 를 어림하면? // Use it to estimate e^0.2.
> 1 + 0.2 + 0.02 = 1.22
# 계수 구하기
+ n차 계수는 {f의 n계 미분계수|n!}. n번 미분하면 n!이 튀어나오기 때문이에요. // The n-th coefficient is the n-th derivative over n!, because differentiating n times brings out n!.
+ 중심이 a이면 x 대신 (x − a)의 거듭제곱을 써요. // With centre a, use powers of (x − a).
? f(0) = 2, f′(0) = −1, f″(0) = 6 일 때 2차 다항식은? // f(0) = 2, f′(0) = −1, f″(0) = 6. Write the second-degree polynomial.
> 2 − x + {6|2}x^2
> 2 − x + 3x^2
? ln x 의 x = 1 에서의 2차 다항식은? // Write the second-degree polynomial of ln x at x = 1.
> f(1) = 0, f′(1) = 1, f″(1) = −1
> (x − 1) − {1|2}(x − 1)^2
? 급수에서 x^3 의 계수가 5일 때 f‴(0)은? // The coefficient of x^3 is 5. Find f‴(0).
> 5 × 3! // 5 × 6 = 30
> 30
# 외워 둘 급수
+ e^x = ∑ {x^n|n!}. cos은 짝수 차수만, sin은 홀수 차수만 부호를 번갈아 써요. // e^x = ∑ {x^n|n!}. cos takes the even powers and sin the odd ones, with alternating signs.
+ {1|1 − x} = 1 + x + x^2 + … 은 ∣x∣ < 1 일 때만 맞아요. // {1|1 − x} = 1 + x + x^2 + … only for ∣x∣ < 1.
? sin x 의 급수에서 처음 세 항은? // Give the first three terms for sin x.
@ gr; -5,5,-2,2; S1; P-0.1667,0,1,0
> x − {x^3|6} + {x^5|120}
? 1 + 1 + {1|2!} + {1|3!} + … 의 값은? // Find 1 + 1 + {1|2!} + {1|3!} + ….
> e^x 에 x = 1 을 넣은 것 // It is e^x at x = 1
> e
? 1 − {π^2|2!} + {π^4|4!} − … 의 값은? // Find 1 − {π^2|2!} + {π^4|4!} − ….
> cos π // It is cos π
> −1
# 바꿔 넣기
+ 새로 미분하지 말고, 아는 급수의 x 자리에 다른 식을 넣어요. // Do not differentiate again; put another expression in place of x in a known series.
+ 곱하기, 미분, 적분도 항마다 하면 돼요. // You can also multiply, differentiate or integrate term by term.
? e^(−x) 의 처음 네 항은? // Give the first four terms for e^(−x).
> 1 − x + {x^2|2} − {x^3|6}
? {1|1 + x^2} 의 급수는? // Give the series for {1|1 + x^2}.
> {1|1 − x} 에 −x^2 을 넣는다 // Put −x^2 into {1|1 − x}
> 1 − x^2 + x^4 − …
? 위를 적분해 arctan x 의 급수를 구하세요. // Integrate it to get arctan x.
> x − {x^3|3} + {x^5|5} − …
# 오차
+ 교대급수이면 오차가 처음 버린 항보다 작아요. // For an alternating series the error is less than the first term left out.
+ 라그랑주 오차: {M|(n + 1)!}∣x − a∣^(n + 1). M은 다음 도함수의 최댓값이에요. // Lagrange error: {M|(n + 1)!}∣x − a∣^(n + 1), where M bounds the next derivative.
? sin 0.1 ≈ 0.1 의 오차는 얼마보다 작을까요? // For sin 0.1 ≈ 0.1, the error is less than what?
> {0.1^3|6} // The next term is {0.1^3|6}
> 약 0.00017 // About 0.00017
? cos x 를 1 − {x^2|2} 로 어림할 때 x = 0.5 에서 오차의 한계는? // Bound the error of cos x ≈ 1 − {x^2|2} at x = 0.5.
> {0.5^4|24} = {0.0625|24}
> 약 0.0026 // About 0.0026
? 모든 도함수의 크기가 1 이하일 때, 3차 다항식으로 어림한 f(1)의 오차 한계는? (중심 0) // All derivatives are at most 1 in size. Bound the error of the third-degree estimate of f(1), centre 0.
> {1|4!} × 1^4
> {1|24}`;

  W.pc1 = `
# 평균변화율
+ {f(b) − f(a)|b − a}. 두 점을 이은 직선의 기울기예요. // {f(b) − f(a)|b − a}: the slope of the line through two points.
+ 단위도 함께 읽어요. km ÷ 시간 = 시속 km. // Read the units too: km ÷ hours = km per hour.
? f(x) = x^2 + 1 의 [0, 3]에서 평균변화율은? // Find the average rate of f(x) = x^2 + 1 on [0, 3].
@ gr; -1,4,-1,12; P1,0,1; P3,1; p0,1; p3,10
> {10 − 1|3 − 0} = 3
? 2시에 40 km, 5시에 250 km 지점을 지났습니다. 평균 속력은? // A car passes the 40 km mark at 2:00 and 250 km at 5:00. Find its average speed.
> {250 − 40|5 − 2} = 70 (km/h)
? f(2) = 7 이고 [2, 6]에서 평균변화율이 −3 일 때 f(6)은? // f(2) = 7 and the average rate on [2, 6] is −3. Find f(6).
> 7 + (−3) × 4 = −5
# 변화율의 변화
+ 같은 간격의 변화율이 점점 커지면 ∪, 작아지면 ∩ 모양이에요. // If rates over equal steps grow, the graph bends ∪; if they shrink, ∩.
+ 일차함수는 변화율이 일정하고, 이차함수는 변화율이 일정하게 변해요. // A linear function has constant rates; a quadratic has rates that change steadily.
? y가 1, 3, 7, 13 (x = 0, 1, 2, 3)일 때 어느 쪽으로 휠까요? // For x = 0, 1, 2, 3, y = 1, 3, 7, 13. Which way does it bend?
@ ce; 1,3,7,13
> 변화: 2, 4, 6 // Changes: 2, 4, 6
> 점점 커지므로 ∪ // Growing, so ∪
? 위 자료는 이차함수일까요? // Is that data quadratic?
> 2, 4, 6의 차이가 모두 2 // The differences of 2, 4, 6 are all 2
> 그렇다 // Yes
? 물을 넣는데 높이가 올라가는 빠르기가 점점 느려집니다. 높이의 그래프는? // Water rises more and more slowly. How does the height graph bend?
@ gr; 0,9,0,3.5; R1
> 증가하지만 ∩ 모양 // It rises but bends ∩
# 근의 중복도
+ (x − a)^k 에서 k가 홀수면 x축을 뚫고 지나가고, 짝수면 닿고 튕겨요. // For (x − a)^k: odd k crosses the x-axis, even k touches and bounces.
+ 중복도를 모두 더하면 차수예요(허근 포함). // All multiplicities (complex roots included) add to the degree.
? y = (x + 1)(x − 2)^2 의 x = 2 에서는? // What does y = (x + 1)(x − 2)^2 do at x = 2?
@ gr; -3,4,-5,6; P1,-3,0,4; p-1,0; p2,0
> 중복도 2, 짝수 // Multiplicity 2, even
> 닿고 튕긴다 // It touches and bounces
? y = x^3(x − 1)^2 의 차수와 x = 0 에서의 모습은? // Give the degree of y = x^3(x − 1)^2 and its behaviour at 0.
> 3 + 2 = 5
> 홀수이므로 눕듯이 지나간다 // Odd, so it flattens and crosses
? 실수 계수 4차식의 근이 2, 2, 3 + i 일 때 나머지 근은? // A real quartic has roots 2, 2 and 3 + i. Find the other.
> 허근은 켤레와 함께 온다 // Complex roots come in conjugate pairs
> 3 − i
# 양 끝의 모습
+ 최고차항만 보면 돼요. 짝수 차수는 양 끝이 같은 쪽, 홀수 차수는 반대쪽이에요. // Only the leading term matters: even degree, both ends the same; odd degree, opposite.
+ 계수가 음수면 위아래가 뒤집혀요. // A negative coefficient flips it.
? y = −2x^4 + 5x 의 양 끝은? // Describe the ends of y = −2x^4 + 5x.
@ gr; -2.2,2.2,-9,6; P-2,0,0,5,0
> 짝수 차수, 음수 // Even degree, negative
> 양쪽 모두 아래로 // Both ends go down
? y = x^3 − 100x 는 x → −∞ 일 때? // What does y = x^3 − 100x do as x → −∞?
> x^3 이 결정한다 // x^3 decides
> −∞
? y = {4x^2 + 1|2x^2 − 3} 는 x → ∞ 일 때? // What does y = {4x^2 + 1|2x^2 − 3} do as x → ∞?
> {4x^2|2x^2} = 2
> 2에 가까워진다 // It approaches 2
# 구멍과 점근선
+ 약분되는 인수는 구멍, 남는 분모의 0은 세로 점근선이에요. // A factor that cancels gives a hole; a zero left in the bottom gives a vertical asymptote.
+ 구멍의 높이는 약분한 식에 넣어 구해요. // Find the hole’s height from the reduced formula.
? y = {(x − 1)(x + 2)|x − 1} 의 그래프는? // Describe the graph of y = {(x − 1)(x + 2)|x − 1}.
@ gr; -4,4,-3,6; P1,2; o1,3
> y = x + 2, x ≠ 1
> (1, 3)에 구멍이 있는 직선 // A line with a hole at (1, 3)
? y = {x + 4|x^2 − 16} 의 세로 점근선은? // Find the vertical asymptote of y = {x + 4|x^2 − 16}.
> {1|x − 4}, x = −4 는 구멍 // {1|x − 4}, with a hole at −4
> x = 4
? y = {x^2 + 1|x} 의 비스듬한 점근선은? // Find the slant asymptote of y = {x^2 + 1|x}.
> x + {1|x}
> y = x`;

  W.pc2 = `
# 더하기 모형과 곱하기 모형
+ 같은 간격마다 같은 수를 더하면 일차, 같은 수를 곱하면 지수예요. // Equal steps that add the same amount: linear. That multiply by the same number: exponential.
+ x도 y도 곱으로 변하면 y = ax^n 꼴이에요. // If both x and y change by multiplying, it is y = ax^n.
? x = 0, 1, 2, 3 일 때 y = 4, 7, 10, 13 이면? // For x = 0, 1, 2, 3, y = 4, 7, 10, 13. Which model?
@ ce; 4,7,10,13; +3
> 3씩 더한다 // Adds 3 each time
> y = 3x + 4
? x = 0, 1, 2 일 때 y = 80, 60, 45 이면? // For x = 0, 1, 2, y = 80, 60, 45. Which model?
> {60|80} = {45|60} = 0.75
> y = 80 × 0.75^x
? 매년 4%씩 느는 인구 5000명의 x년 뒤 식은? // A town of 5000 grows 4% a year. Write a formula for year x.
> 100% + 4% = 104%
> y = 5000 × 1.04^x
# 로그 모형
+ 처음에는 빠르게, 갈수록 천천히 늘어요. x를 곱할 때 y가 더해지는 모형이에요. // Fast at first, then slower. When x is multiplied, y is added to.
+ 지수 모형을 y = x 로 접은 모양이에요. // It is an exponential model reflected in y = x.
? y = 3 + 2 log_2 x 에서 x가 2배가 되면 y는? // In y = 3 + 2 log_2 x, x doubles. What happens to y?
> 2 log_2 2 = 2
> 2만큼 늘어난다 // y goes up by 2
? x = 1, 3, 9, 27 일 때 y = 5, 9, 13, 17 이면? // For x = 1, 3, 9, 27, y = 5, 9, 13, 17. Which model?
@ tb; x,1,3,9,27/y,5,9,13,17
> x는 3배, y는 +4 // x times 3, y plus 4
> y = 5 + 4 log_3 x
? 산성도 pH = −log(농도)에서 농도가 100배가 되면 pH는? // pH = −log(concentration). The concentration becomes 100 times larger. What happens to pH?
> log 100 = 2 // log 100 is 2
> 2만큼 작아진다 // It drops by 2
# 세미로그 그래프
+ y축만 로그 눈금으로 그려요. 지수함수가 직선으로 보여요. // Only the y-axis uses a log scale; exponentials look straight.
+ log y = b + mx 이면 y = 10^b × (10^m)^x 이에요. // If log y = b + mx then y = 10^b × (10^m)^x.
? log y = 2 + 0.3x 를 지수함수로 바꾸세요. (10^0.3 ≈ 2) // Turn log y = 2 + 0.3x into an exponential. (10^0.3 ≈ 2)
> 10^2 = 100
> y ≈ 100 × 2^x
? y = 5 × 10^x 의 세미로그 직선의 기울기는? // Find the slope of the semi-log line of y = 5 × 10^x.
> log y = log 5 + x
> 1
? 세미로그 그래프가 직선이 아니라 ∩ 모양이면 무슨 뜻일까요? // A semi-log plot bends ∩ instead of being straight. What does it mean?
> 늘어나는 비율이 점점 작아진다 // The growth factor is shrinking
> 지수 모형은 알맞지 않다 // An exponential model does not fit
# 잔차
+ 잔차 = 실제 − 예측. 양수면 실제가 모형보다 위에 있어요. // residual = actual − predicted. Positive means the data is above the model.
+ 잔차가 무늬 없이 흩어져야 좋은 모형이에요. // A good model leaves residuals with no pattern.
? 모형 y = 2x + 1, 자료 (5, 9)의 잔차는? // Model y = 2x + 1, data (5, 9). Find the residual.
> 9 − 11 = −2
? 잔차가 +3이고 예측이 20일 때 실제 값은? // The residual is +3 and the prediction 20. Find the actual value.
> 20 + 3 = 23
? 잔차가 차례로 +, −, −, −, + 로 ∪ 모양일 때? // Residuals run +, −, −, −, + in a ∪. What now?
@ gr; 0,6,-3,3; p1,2; p2,-1; p3,-2; p4,-1; p5,2
> 무늬가 있다 // There is a pattern
> 이차 같은 다른 모형이 필요하다 // Try another model, such as a quadratic
# 모형 만들기
+ 자료의 변화 방식(더하기? 곱하기?)을 보고 종류를 고른 뒤, 점을 넣어 수를 정해요. // See how the data changes (adding? multiplying?), choose the type, then use points to fix the numbers.
+ 자료 범위를 벗어난 예측은 조심해요. // Be careful predicting beyond the data.
? 지수 모형 y = ab^x 이 (0, 3), (2, 48)을 지날 때 a, b는? // y = ab^x passes through (0, 3) and (2, 48). Find a and b.
> a = 3, b^2 = 16
> b = 4
? 이차 모형의 꼭짓점이 (2, 10), 한 점이 (0, 2)일 때 식은? // A quadratic model has vertex (2, 10) and passes (0, 2). Write it.
@ gr; -0.5,5,-2,12; P-2,8,2; p2,10; p0,2
> 2 = 4a + 10 → a = −2
> y = −2(x − 2)^2 + 10
? 택시 요금이 2 km까지 4800원, 그 뒤 1 km마다 1000원입니다. 조각 모형은? // A taxi costs 4800 up to 2 km, then 1000 per km. Write a piecewise model.
> 0 < x ≤ 2 : 4800 // 0 < x ≤ 2: 4800
> x > 2 : 4800 + 1000(x − 2) // x > 2: 4800 + 1000(x − 2)`;

  W.pc3 = `
# 역삼각함수의 구간
+ 답을 하나로 정하려고 구간을 정해 두었어요. arcsin과 arctan은 −90°~90°, arccos은 0°~180°. // To give one answer, the range is fixed: arcsin and arctan −90° to 90°, arccos 0° to 180°.
+ 구간 밖의 각은 같은 값을 갖는 구간 안의 각으로 바꿔요. // Swap an angle outside the range for the one inside with the same value.
? arcsin {1|2} 은? // Find arcsin {1|2}.
> sin {π|6} 이 {1|2} // sin {π|6} is {1|2}
> {π|6}
? arctan (−1) 은? // Find arctan (−1).
> −{π|4}
? arcsin (sin {5π|6}) 은? // Find arcsin (sin {5π|6}).
> sin {5π|6} = {1|2}
> 구간 안의 각: {π|6} // The angle in range: {π|6}
# 역수로 만든 세 함수
+ csc = {1|sin}, sec = {1|cos}, cot = {1|tan}. 이름의 셋째 글자를 보면 짝이 보여요. (seCant → Cos) // csc = {1|sin}, sec = {1|cos}, cot = {1|tan}. The third letter tells the partner: seC → Cos.
+ 분모가 0이 되는 곳에 세로 점근선이 생겨요. // Where the bottom is 0 there is a vertical asymptote.
? sec {π|3} 은? // Find sec {π|3}.
> 1 ÷ {1|2} = 2
? cot {π|6} 은? // Find cot {π|6}.
> tan {π|6} = {1|√(3)}
> √(3)
? tan θ = 3 (제1사분면)일 때 sec θ는? // tan θ = 3 in quadrant I. Find sec θ.
@ rt; 1; 3; √(10); θ
> 1 + 3^2 = 10
> √(10)
# 합성은 직각삼각형으로
+ arcsin {a|c} 를 "맞은편 a, 빗변 c인 각"으로 그려요. // Draw arcsin {a|c} as the angle with opposite a and hypotenuse c.
+ 나머지 변을 피타고라스로 구하면 끝이에요. // Find the third side with Pythagoras and you are done.
? sin (arccos {5|13}) 은? // Find sin (arccos {5|13}).
@ rt; 5; ?; 13; θ
> 13^2 − 5^2 = 144 → 12
> {12|13}
? tan (arcsin {8|17}) 은? // Find tan (arcsin {8|17}).
@ rt; ?; 8; 17; θ
> 17^2 − 8^2 = 225 → 15
> {8|15}
? cos (arctan x) 는? // Write cos (arctan x) without trig.
@ rt; 1; x; ; θ
> 빗변 √(1 + x^2) // Hypotenuse √(1 + x^2)
> {1|√(1 + x^2)}
# 덧셈정리와 배각
+ sin(A + B) = sin A cos B + cos A sin B. sin A + sin B 가 아니에요! // sin(A + B) = sin A cos B + cos A sin B, not sin A + sin B!
+ A = B 를 넣으면 배각: sin 2A = 2 sin A cos A. // Put A = B for double angles: sin 2A = 2 sin A cos A.
? sin 75° 는? // Find sin 75°.
> sin(45° + 30°)
> {√(2)|2} × {√(3)|2} + {√(2)|2} × {1|2} = {√(6) + √(2)|4}
? sin A = {3|5} (제1사분면)일 때 sin 2A는? // sin A = {3|5} in quadrant I. Find sin 2A.
> cos A = {4|5}
> 2 × {3|5} × {4|5} = {24|25}
? cos A = {1|3} 일 때 cos 2A는? // cos A = {1|3}. Find cos 2A.
> 2cos^2 A − 1 // Use 2 cos² A − 1
> 2 × {1|9} − 1 = −{7|9}
# 삼각방정식
+ 한 바퀴 안의 답을 모두 찾아요. 보통 두 개예요. // Find every answer in one turn; there are usually two.
+ 범위가 없으면 주기의 정수배를 더해요. // With no range given, add whole multiples of the period.
? 0 ≤ x < 2π 에서 cos x = {1|2} 의 해는? // Solve cos x = {1|2} for 0 ≤ x < 2π.
@ gr; 0,6.6,-1.3,1.3; C1; Y0.5; p1.047,0.5; p5.236,0.5
> {π|3}, {5π|3}
? 0 ≤ x < 2π 에서 2 sin^2 x = sin x 의 해는? // Solve 2 sin² x = sin x for 0 ≤ x < 2π.
> sin x(2 sin x − 1) = 0
> sin x = 0 : 0, π,  sin x = {1|2} : {π|6}, {5π|6} // sin x = 0: 0, π. sin x = {1|2}: {π|6}, {5π|6}
? tan x = 1 의 모든 해는? // Give every solution of tan x = 1.
> 주기는 π // The period is π
> {π|4} + nπ (n은 정수) // {π|4} + nπ for whole n`;

  W.pc4 = `
# 극좌표
+ (r, θ): 방향 θ를 보고 r만큼 걸어가요. // (r, θ): face direction θ and walk r.
+ x = r cos θ, y = r sin θ 로 바꾸고, 거꾸로는 r^2 = x^2 + y^2. // Convert with x = r cos θ, y = r sin θ; back with r^2 = x^2 + y^2.
? (2, {π|2}) 를 직교좌표로 바꾸세요. // Change (2, {π|2}) to rectangular form.
> 위쪽으로 2 // 2 straight up
> (0, 2)
? 직교좌표 (−3, 3)을 극좌표로 바꾸세요. // Change (−3, 3) to polar form.
@ gr; -5,5,-1,5; G0,0,-3,3; p-3,3
> r = 3√(2)
> 제2사분면이므로 {3π|4} // Quadrant II, so {3π|4}
> (3√(2), {3π|4})
? (4, π) 와 (4, 0) 사이의 거리는? // How far apart are (4, π) and (4, 0)?
> 원점의 양쪽에 있다 // They are on opposite sides
> 4 + 4 = 8
# 이름이 여러 개인 점
+ 한 바퀴를 더 돌아도 같은 점이에요: (r, θ) = (r, θ + 2π). // One more turn gives the same point: (r, θ) = (r, θ + 2π).
+ r이 음수면 반대 방향으로 가요: (−r, θ) = (r, θ + π). // Negative r walks backwards: (−r, θ) = (r, θ + π).
? (3, {π|4}) 와 같은 점을 r < 0 으로 나타내면? // Name (3, {π|4}) with r < 0.
> {π|4} + π = {5π|4}
> (−3, {5π|4})
? (−2, 0)은 직교좌표로 어디? // Where is (−2, 0) (polar) in rectangular form?
> 방향 0의 반대로 2 // 2 backwards from direction 0
> (−2, 0)
? (5, −{π|3}) 를 0 ≤ θ < 2π 로 나타내면? // Write (5, −{π|3}) with 0 ≤ θ < 2π.
> 2π − {π|3} = {5π|3}
> (5, {5π|3})
# 원과 직선
+ r = a 는 원점 중심의 원, θ = a 는 원점을 지나는 직선이에요. // r = a is a circle round the origin; θ = a is a line through it.
+ r = a cos θ 는 x축 위에, r = a sin θ 는 y축 위에 중심이 있는 지름 a인 원이에요. // r = a cos θ and r = a sin θ are circles of diameter a centred on the x- and y-axis.
? r = 4 cos θ 의 중심과 반지름은? // Find the centre and radius of r = 4 cos θ.
@ gr; -3,6,-3,3; O2,0,2,2; p2,0
> 지름 4, x축 위 // Diameter 4, on the x-axis
> 중심 (2, 0), 반지름 2 // Centre (2, 0), radius 2
? y = 5 를 극방정식으로 나타내면? // Write y = 5 in polar form.
> r sin θ = 5
? θ = {π|4} 를 x, y로 나타내면? // Write θ = {π|4} in x and y.
> tan {π|4} = 1
> y = x
# 장미와 리마송
+ r = a cos nθ: n이 홀수면 꽃잎 n장, 짝수면 2n장. 길이는 a예요. // r = a cos nθ: n petals for odd n, 2n for even n, each of length a.
+ r = a + b cos θ: b가 a보다 크면 안쪽 고리, 같으면 하트 모양이에요. // r = a + b cos θ: b larger than a makes an inner loop; equal makes a heart.
? r = 3 cos 2θ 의 꽃잎은 몇 장? // How many petals has r = 3 cos 2θ?
> 짝수: 2 × 2 = 4 // Even: 2 × 2 = 4
? r = 5 sin 3θ 의 꽃잎 수와 길이는? // Give the number and length of petals of r = 5 sin 3θ.
> 홀수: 3장, 길이 5 // Odd: 3 petals of length 5
? r = 1 + 2 cos θ 에 안쪽 고리가 있을까요? // Does r = 1 + 2 cos θ have an inner loop?
> 2 > 1 이므로 r이 음수가 되는 곳이 있다 // 2 > 1, so r is negative somewhere
> 있다 // Yes
# 극함수의 변화율
+ r이 양수이면서 커지면 원점에서 멀어지고, 줄면 가까워져요. // If r is positive and growing, the point moves away; if shrinking, closer.
+ r이 음수일 때는 거꾸로예요. ∣r∣ 이 거리이기 때문이에요. // For negative r it is reversed, because distance is ∣r∣.
? r = 3 + 2 sin θ 는 0에서 {π|2} 까지 원점에서 멀어질까요? // From 0 to {π|2}, does r = 3 + 2 sin θ move away?
> r은 3에서 5로 커진다 // r grows from 3 to 5
> 멀어진다 // Yes
? 위에서 r의 평균변화율은? // Find the average rate of change of r there.
> (5 − 3) ÷ {π|2} = {4|π}
? r이 −1에서 −4로 변하면 원점에서? // r changes from −1 to −4. What happens to the distance?
> 거리는 1에서 4로 // The distance goes from 1 to 4
> 멀어진다 // It moves away`;

  W.pc5 = `
# 매개변수함수
+ 시간 t를 넣으면 자리 (x, y)가 나오는 함수예요. // Put in a time t and out comes a place (x, y).
+ 표를 만들어 점을 찍고, t가 커지는 쪽으로 화살표를 그려요. // Make a table, plot, and draw arrows in the direction of growing t.
? x = t + 2, y = 3t 일 때 t = 0, 1, 2 의 점은? // x = t + 2, y = 3t. Give the points at t = 0, 1, 2.
@ tb; t,0,1,2/x,2,3,4/y,0,3,?
> (2, 0), (3, 3), (4, 6)
? x = t^2, y = t − 1 이 점 (9, 2)를 지나는 t는? // When does x = t^2, y = t − 1 pass through (9, 2)?
> t − 1 = 2 → t = 3
> 3^2 = 9 도 맞다 // 3^2 = 9 fits too
? 같은 길을 2배 빠르게 가려면 x = t, y = t^2 을 어떻게 바꿀까요? // Travel x = t, y = t^2 twice as fast. What changes?
> t 대신 2t // Replace t by 2t
> x = 2t, y = 4t^2
# 움직임 읽기
+ x가 커지면 오른쪽, y가 커지면 위로 가요. 둘을 따로 읽고 합쳐요. // x growing: moving right. y growing: moving up. Read them separately, then combine.
+ 가장 오른쪽은 x가 최대, 가장 높은 곳은 y가 최대일 때예요. // Furthest right is where x is largest; highest is where y is.
? x = 5 − t, y = t^2 (t > 0)는 어느 쪽으로 움직일까요? // Which way does x = 5 − t, y = t^2 (t > 0) move?
> x는 줄고 y는 는다 // x shrinks, y grows
> 왼쪽 위로 // Left and up
? x = 3t, y = 8t − t^2 에서 가장 높은 곳은? // Find the highest point of x = 3t, y = 8t − t^2.
> −(t − 4)^2 + 16 → t = 4
> (12, 16)
? 위에서 땅(y = 0)에 닿는 x는? (t > 0) // Where does it land (y = 0, t > 0)?
> t(8 − t) = 0 → t = 8
> 3 × 8 = 24
# 선분
+ 출발 + t × (도착 − 출발), 0 ≤ t ≤ 1. // start + t × (finish − start), 0 ≤ t ≤ 1.
+ t = 0.5 이면 정확히 가운데예요. // t = 0.5 is exactly halfway.
? (0, 5)에서 (6, 1)까지의 선분은? // Write the segment from (0, 5) to (6, 1).
@ gr; -1,8,-1,7; G0,5,6,1; p0,5; p6,1
> x = 6t, y = 5 − 4t
? x = 2 + 3t, y = 7 − t (0 ≤ t ≤ 1)의 양 끝은? // Find the ends of x = 2 + 3t, y = 7 − t, 0 ≤ t ≤ 1.
> t = 0 : (2, 7) // t = 0: (2, 7)
> t = 1 : (5, 6) // t = 1: (5, 6)
? (1, 1)에서 (9, 5)로 4초 동안 일정하게 가는 식은? // Go steadily from (1, 1) to (9, 5) in 4 seconds.
> 1초에 (2, 1)씩 // (2, 1) each second
> x = 1 + 2t, y = 1 + t
# 원과 타원
+ x = h + r cos t, y = k + r sin t. (r, 0) 쪽에서 출발해 시계 반대 방향으로 돌아요. // x = h + r cos t, y = k + r sin t starts on the right and goes anticlockwise.
+ cos과 sin 앞의 수가 다르면 타원이에요. // Different numbers in front of cos and sin give an ellipse.
? 중심 (2, 3), 반지름 4인 원은? // Centre (2, 3), radius 4?
@ gr; -4,8,-2,8; O2,3,4,4; p2,3
> x = 2 + 4 cos t, y = 3 + 4 sin t
? x = 5 cos t, y = 2 sin t 의 가로 길이는? // How wide is x = 5 cos t, y = 2 sin t?
@ gr; -6,6,-4,4; O0,0,5,2
> −5부터 5까지 // From −5 to 5
> 10
? 시계 방향으로 도는 단위원은? // Write a unit circle going clockwise.
> t 대신 −t // Use −t
> x = cos t, y = −sin t
# t 없애기
+ 한 식을 t에 대해 풀어 다른 식에 넣어요. // Solve one equation for t and put it into the other.
+ 삼각함수이면 cos^2 + sin^2 = 1 을 써요. x의 범위도 꼭 살펴요. // For trig use cos² + sin² = 1. Always check the range of x.
? x = t + 4, y = 2t − 1 에서 t를 없애면? // Remove t from x = t + 4, y = 2t − 1.
> t = x − 4
> y = 2x − 9
? x = √(t), y = t + 1 에서 t를 없애면? // Remove t from x = √(t), y = t + 1.
@ gr; -1,3.5,-1,9; J0,2.8|P1,0,1; p0,1
> t = x^2
> y = x^2 + 1, x ≥ 0
? x = e^t, y = e^(2t) 에서 t를 없애면? // Remove t from x = e^t, y = e^(2t).
> y = x^2, x > 0`;
})(typeof window !== 'undefined' ? window : globalThis);
