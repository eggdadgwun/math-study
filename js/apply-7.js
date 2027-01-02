/* AP Calculus 응용 카드 (ap1~ap8). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.ap1 = `
# 타원 트랙에서 미끄러진 차 // Skidding off an elliptical track
@ gr; -13,20,-7,8; =; O0,0,10,5; G0,6.25,16.67,0; p6,4,(6,4) :: 트랙 x^2 + 4y^2 = 100 과 점 (6, 4)에서의 접선 // The track x^2 + 4y^2 = 100 and its tangent at (6, 4)
k 1,2
~ 타원 모양 트랙 x^2 + 4y^2 = 100 을 돌던 차가 점 (6, 4)에서 미끄러져 접선을 따라 곧장 나아가요. x축에는 담장이 있어요. // A car on the elliptical track x^2 + 4y^2 = 100 skids at (6, 4) and goes straight along the tangent. There is a wall on the x-axis.
? 차가 미끄러진 방향의 기울기와 담장에 닿는 점을 구하세요. // Find the slope of its path and the point where it reaches the wall.
- y로 풀지 않고 양변을 x로 미분한다 // Differentiate both sides without solving for y
- 접선의 식에 y = 0 을 넣는다 // Put y = 0 in the tangent line
> 2x + 8yy′ = 0 → y′ = −{x|4y} :: y를 미분할 때마다 y′이 붙는다 // Every y brings a y′
> −{6|16} = −{3|8}
> y − 4 = −{3|8}(x − 6), y = 0 → x = 6 + {32|3} = {50|3} :: 약 (16.7, 0) // About (16.7, 0)
^ 36 + 4 × 16 = 100, 점은 트랙 위에 있어요. // 36 + 4 × 16 = 100, so the point is on the track.
? 곡선 x^2 + xy + y^2 = 7 위의 점 (1, 2)에서 접선의 기울기는 얼마일까요? // What is the slope of x^2 + xy + y^2 = 7 at (1, 2)?
> 2x + y + xy′ + 2yy′ = 0 :: xy는 곱의 미분 // Product rule on xy
> y′ = −{2x + y|x + 2y} = −{4|5}
? 곡선 x^2 + xy + y^2 = 3 에서 접선이 수평인 점을 모두 구하세요. // Find every point of x^2 + xy + y^2 = 3 with a horizontal tangent.
> 2x + y = 0 → y = −2x :: y′ = 0
> x^2 − 2x^2 + 4x^2 = 3 → x = ±1 :: 곡선의 식에 넣는다 // Put it into the curve
> (1, −2), (−1, 2)
! 2x + 8y = 0 :: y는 x의 함수이다. y^2 을 미분하면 2y가 아니라 2yy′ // 2x + 8y = 0 :: y is a function of x: y^2 gives 2yy′, not 2y
* 풀 수 없으면 풀지 말고 그대로 미분한다. // If you cannot solve for y, differentiate as it stands.
---
: 타원 트랙을 달리던 차가 얼음을 밟고 미끄러졌어요. 핸들이 듣지 않으면 차는 어디로 갈까요? // A car on an oval track hits ice. The steering is gone. Where does it go?
: 순간의 방향 그대로, 접선을 따라 곧장 가요. 그래서 접선의 기울기가 필요해요. // Straight on along the tangent. So we need its slope.
? y로 풀면 플러스마이너스 루트가 나와서 지저분해요. 풀지 않고 미분할 수는 없을까요? // Solving for y gives messy plus-or-minus roots. Can we differentiate without solving?
$ 2x + 8y × y′ = 0 :: 돼요! 양쪽을 그대로 미분해요. y도 x에 따라 변하니까 y를 미분할 때마다 y 프라임을 붙여요. // Yes! Differentiate both sides. y changes with x, so each time attach a y prime.
$ y′ = −{x|4y} = −{3|8} :: y 프라임을 풀고 점을 넣으면 마이너스 8분의 3. 살짝 내려가는 방향이네요. // Solve for y prime and put in the point: minus three eighths, gently downwards.
$ x = 6 + {32|3} ≈ 16.7 :: 접선이 x축과 만나는 곳은 약 16.7. 바로 거기에 완충 장치를 두면 돼요. // The tangent meets the x-axis at about 16.7. Put the cushions there.
: 답에 x와 y가 둘 다 들어 있어서 놀랐나요? 곡선 위의 점은 둘 다 알아야 정해지니까 자연스러워요. // Surprised that the answer has both x and y? A point of the curve needs both, so it is natural.
: 얼음 위에서도 침착하게, 풀 수 없으면 풀지 말고 미분하세요. // Keep calm on the ice: if you cannot solve it, just differentiate it.
# 그림이 가장 크게 보이는 자리 // The best spot to view a painting
@ gr; -1,8,-0.8,5; =; G0,1,0,4; G2,0,0,4; G2,0,0,1; p2,0; y1; y4; x2 :: 그림은 눈높이보다 1 m~4 m 위에 걸려 있다 // The painting hangs from 1 m to 4 m above eye level
k 5
~ 그림의 아래 끝은 눈높이보다 1 m, 위 끝은 4 m 높아요. 벽에서 x m 떨어져서 보면 그림을 바라보는 각은 θ = arctan {4|x} − arctan {1|x} 예요. // The bottom of a painting is 1 m above your eyes and the top 4 m. From x m away it fills an angle θ = arctan {4|x} − arctan {1|x}.
? 그림이 가장 크게 보이려면 벽에서 몇 m 떨어져야 할까요? // How far from the wall does it look biggest?
- 역탄젠트를 연쇄법칙으로 미분한다 // Differentiate arctan with the chain rule
- θ′ = 0 을 푼다 // Solve θ′ = 0
> (arctan {a|x})′ = {1|1 + a^2/x^2} × (−{a|x^2}) = −{a|x^2 + a^2}
> θ′ = −{4|x^2 + 16} + {1|x^2 + 1} = 0
> x^2 + 16 = 4x^2 + 4 → x^2 = 4 → x = 2 (m) :: 가까우면 +, 멀면 −이므로 최대 // Positive nearer, negative farther: a maximum
^ x = 1: 31.0°, x = 2: 36.9°, x = 4: 31.0° // x = 1: 31.0°, x = 2: 36.9°, x = 4: 31.0°
? 100 m 떨어진 카메라가 로켓을 올려다봐요. θ = arctan {h|100} 일 때, 높이가 100 m인 순간 {dθ|dh} 는 얼마일까요? // A camera 100 m away follows a rocket: θ = arctan {h|100}. What is {dθ|dh} at height 100 m?
> {1|1 + (h/100)^2} × {1|100} = {1|2} × {1|100} = 0.005 :: 1 m 오를 때 약 0.005라디안 // About 0.005 radians per metre
? y = arcsin {x|2} 를 미분하세요. // Differentiate y = arcsin {x|2}.
> {1|√(1 − x^2/4)} × {1|2} = {1|√(4 − x^2)}
! 가까이 갈수록 크게 보인다 :: 바로 밑에 서면 두 끝이 모두 머리 위라서 각이 0에 가깝다 // The closer the better :: Right under it, both ends are overhead and the angle is near 0
* 각을 묻는 문제는 역삼각함수를 미분한다. // Questions about angles call for derivatives of inverse trig functions.
---
: 미술관에 갔어요. 큰 그림을 가장 잘 보려면 어디에 서야 할까요? // At the gallery, where should you stand to see a big painting best?
? 벽에 바짝 붙으면요? 아니면 저 멀리 물러서면요? // Right up against the wall? Or far away?
: 바짝 붙으면 그림이 머리 위로 납작해지고, 멀어지면 작아져요. 그러니 중간에 가장 좋은 자리가 있어요. // Close up it is squashed overhead, far away it is small. So the best place is in between.
$ θ = arctan {4|x} − arctan {1|x} :: 위 끝을 보는 각에서 아래 끝을 보는 각을 빼면 그림이 차지하는 각이에요. // The angle to the top minus the angle to the bottom is what the painting fills.
$ (arctan u)′ = {u′|1 + u^2} :: 역탄젠트의 미분에는 삼각함수가 남지 않아요. 깔끔한 분수만 남죠. // The derivative of arctan leaves no trig at all, just a tidy fraction.
$ {4|x^2 + 16} = {1|x^2 + 1}  →  x = 2 :: 두 분수가 같아지는 곳, 2미터예요! // The two fractions agree at 2 metres!
$ √(1 × 4) = 2 :: 재미있는 사실. 답은 언제나 두 높이의 곱의 제곱근이에요. 1 곱하기 4의 제곱근, 2. // A fun fact: the answer is always the root of the product of the two heights.
: 축구에서 골대가 가장 넓게 보이는 자리, 영화관의 명당도 모두 이 계산이에요. // The best angle on a soccer goal and the best cinema seat come from the same sum.
# 키를 보고 나이를 알아내기 // Reading age from height
@ gr; -0.6,3.4,-2,14; P1,0,1,0; p2,10,(2,10); x2; y10 :: 나무의 높이 y = x^3 + x (x는 심고 지난 해, y는 m) // Tree height y = x^3 + x (x years after planting, y in m)
k 4
~ 어떤 나무는 심은 지 x년 뒤의 높이가 f(x) = x^3 + x (m)예요. 높이를 보고 나이를 알아내는 함수를 g라고 해요. // A tree is f(x) = x^3 + x metres tall x years after planting. Let g give the age from the height.
? 높이가 10 m인 나무의 나이 g(10)과 g′(10)을 구하고, g′(10)의 뜻을 말하세요. // For a tree 10 m tall find g(10) and g′(10), and say what g′(10) means.
- f(x) = 10 이 되는 x를 찾는다 // Find x with f(x) = 10
- 역함수의 기울기는 원래 기울기의 역수이다 // The inverse's slope is the reciprocal
> f(2) = 8 + 2 = 10 → g(10) = 2
> f′(x) = 3x^2 + 1 → f′(2) = 13
> g′(10) = {1|13} :: 높이 10 m 근처에서 1 m 자라는 데 약 0.077년, 약 한 달 // Near 10 m, one more metre takes about 0.077 years, about a month
^ 1년에 13 m씩 자라니 1 m에 {1|13} 년 // Growing 13 m a year means {1|13} year per metre
? 표에 f(3) = 5, f′(3) = 4 라고만 쓰여 있어요. f의 역함수 g에 대하여 g′(5)는 얼마일까요? // A table says only f(3) = 5 and f′(3) = 4. If g is the inverse of f, what is g′(5)?
> {1|f′(3)} = {1|4} :: 5가 아니라 짝이 되는 3에서의 기울기 // The slope at the partner, 3, not at 5
? f(x) = x + e^x 의 역함수를 g라고 할 때 g′(1)은 얼마일까요? // If g is the inverse of f(x) = x + e^x, what is g′(1)?
> f(0) = 1 → g(1) = 0
> {1|f′(0)} = {1|1 + 1} = {1|2} :: 역함수의 식은 구할 수 없어도 된다 // No formula for the inverse is needed
! g′(10) = {1|f′(10)} = {1|301} :: 10은 높이이다. 짝이 되는 x = 2에서의 기울기를 쓴다 // g′(10) = {1|f′(10)} = {1|301} :: 10 is a height. Use the slope at its partner x = 2
* 역함수의 기울기는 짝이 되는 점에서의 기울기의 역수. // The inverse's slope is one over the slope at the matching point.
---
: 숲에서 10미터짜리 나무를 만났어요. 베지 않고 나이를 알 수 있을까요? // You meet a 10 metre tree in the forest. Can you tell its age without cutting it down?
$ f(x) = x^3 + x :: 나이를 넣으면 높이가 나오는 식은 알고 있어요. 우리는 거꾸로, 높이를 넣어 나이를 알고 싶죠. // We know height from age. We want the reverse: age from height.
? 삼차식을 거꾸로 풀기는 어려워요. 꼭 풀어야 할까요? // Undoing a cubic is hard. Do we have to?
$ f(2) = 10 :: 아니요. 2를 넣으면 10이 되니까, 10미터의 나이는 2살. 하나만 맞히면 돼요. // No. Put in 2 and you get 10, so a 10 metre tree is 2 years old. One match is enough.
$ f′(2) = 13 :: 그때 나무는 1년에 13미터의 빠르기로 자라고 있어요. // At that moment it is growing at 13 metres a year.
$ g′(10) = {1|13} :: 1년에 13미터면, 1미터에는 13분의 1년. 역함수의 기울기는 뒤집기만 하면 되네요! // 13 metres a year means one thirteenth of a year per metre. Just flip it!
: 조심! 10에서의 기울기를 뒤집는 게 아니에요. 10은 높이이고, 그 짝은 2랍니다. // Careful! Do not flip the slope at 10. 10 is a height, and its partner is 2.
: 단위를 써 보면 절대 틀리지 않아요. 미터 나누기 년을 뒤집으면 년 나누기 미터. // Write the units and you cannot go wrong: metres per year flips to years per metre.
`;

  W.ap2 = `
# 미끄러지는 사다리 // The sliding ladder
@ rt; 3; 4; 5 :: 길이 5 m인 사다리. 아래 끝이 벽에서 3 m 떨어진 순간 // A 5 m ladder at the moment its foot is 3 m from the wall
k 1,2
~ 길이 5 m인 사다리가 벽에 기대어 있어요. 아래 끝이 벽에서 1초에 0.5 m씩 멀어지고 있어요. // A 5 m ladder leans on a wall. Its foot slides away at 0.5 m per second.
? 아래 끝이 벽에서 3 m 떨어진 순간, 위 끝은 1초에 몇 m씩 내려올까요? // When the foot is 3 m from the wall, how fast is the top coming down?
- 변하는 두 길이 x, y를 잇는 식을 쓴다 // Link the changing lengths x and y
- 시간 t로 미분한 다음에 수를 넣는다 // Differentiate with respect to t, then put in numbers
> x^2 + y^2 = 25
> 2x{dx|dt} + 2y{dy|dt} = 0
> x = 3, y = 4: 2 × 3 × 0.5 + 2 × 4{dy|dt} = 0
> {dy|dt} = −{3|8} = −0.375 (m/s) :: 음수는 내려온다는 뜻 // Negative: coming down
^ x = 4, y = 3 이면 −{2|3}. 바닥에 가까울수록 빨라져요. // At x = 4, y = 3 it is −{2|3}: faster nearer the ground.
? 풍선에 1초에 100 cm^3 씩 바람을 넣어요. 반지름이 5 cm인 순간 반지름은 1초에 몇 cm씩 커질까요? // Air enters a balloon at 100 cm^3 per second. How fast is the radius growing when it is 5 cm?
> V = {4|3}πr^3 → {dV|dt} = 4πr^2{dr|dt}
> 100 = 100π{dr|dt} → {1|π} ≈ 0.32 (cm/s)
? 높이 10 m, 윗면의 반지름 5 m인 원뿔 모양 물탱크(꼭짓점이 아래)에 1분에 2 m^3 씩 물을 넣어요. 물의 깊이가 4 m일 때 깊이는 1분에 몇 m씩 늘어날까요? // Water enters a cone-shaped tank, point down, 10 m deep with top radius 5 m, at 2 m^3 per minute. How fast is the depth rising when it is 4 m?
> r = {h|2} → V = {1|3}π({h|2})^2 h = {π|12}h^3 :: 닮음으로 문자를 하나로 줄인다 // Similar triangles leave one letter
> 2 = {π|4}h^2{dh|dt} = 4π{dh|dt} → {1|2π} ≈ 0.16 (m/min)
! 미분하기 전에 x = 3을 넣는다 :: 그러면 x가 상수가 되어 변화가 사라진다. 미분한 뒤에 넣는다 // Put x = 3 before differentiating :: Then x is a constant and nothing changes. Differentiate first
* 관계식을 쓰고, t로 미분하고, 그다음에 수를 넣는다. // Relate, differentiate in t, and only then put in numbers.
---
: 사다리의 아래 끝이 슬슬 미끄러지고 있어요. 앗, 위험해요! 위 끝은 얼마나 빨리 떨어질까요? // The foot of a ladder is slipping. Look out! How fast does the top fall?
? 아래가 1초에 0.5미터 움직이면 위도 0.5미터 움직일까요? // If the foot moves half a metre a second, does the top too?
$ x^2 + y^2 = 25 :: 아니에요. 사다리의 길이가 5로 묶여 있어서 두 길이는 피타고라스 정리로 이어져 있어요. // No. The fixed length of 5 ties the two together through Pythagoras.
$ 2x{dx|dt} + 2y{dy|dt} = 0 :: 둘 다 시간에 따라 변하니까 시간으로 미분해요. 길이의 관계가 빠르기의 관계로 바뀌었어요! // Both change with time, so differentiate in time. A relation of lengths becomes a relation of speeds!
$ 3 + 8{dy|dt} = 0 :: 이제서야 수를 넣어요. x는 3, y는 4, 아래의 빠르기는 0.5. // Only now put in the numbers: x is 3, y is 4, and the foot moves at 0.5.
$ {dy|dt} = −{3|8} :: 1초에 0.375미터씩 내려와요. // The top drops 0.375 metres a second.
: 그런데 아래로 갈수록 점점 빨라져요. y가 분모에 있으니까요. 그래서 마지막에 쾅! 하는 거예요. // It gets faster and faster as it falls, because y is in the denominator. That is why it ends with a bang!
: 사다리는 꼭 누가 잡아 주세요. 수학이 이유를 증명했으니까요. // Always have someone hold the ladder. Mathematics has proved why.
# 공에 바르는 페인트의 양 // Paint for a big ball
@ gr; -12,165,-2.4,14; R1; J0,160|P0.05,5; p100,10; x100; y10 :: 곡선 y = √(x) 와 x = 100 에서의 접선. 가까이에서는 거의 같다 // y = √(x) and its tangent at x = 100: nearly the same close by
k 5
~ 반지름이 10 cm인 공의 겉에 두께 0.1 cm로 페인트를 칠해요. // A ball of radius 10 cm gets a coat of paint 0.1 cm thick.
? 필요한 페인트의 양을 미분으로 어림하세요. // Use a derivative to estimate how much paint is needed.
- 부피를 반지름으로 미분한다 // Differentiate the volume with respect to the radius
- 부피의 작은 변화는 V′ × (반지름의 변화)이다 // A small change in volume is V′ × (change in radius)
> V = {4|3}πr^3 → V′ = 4πr^2 :: 공의 겉넓이 // The surface area of the ball
> 4π × 100 × 0.1 = 40π ≈ 125.7 (cm^3) :: 겉넓이 × 두께 // Surface × thickness
^ 정확한 값은 {4|3}π(10.1^3 − 10^3) ≈ 126.9. 1% 차이예요. // Exactly: {4|3}π(10.1^3 − 10^3) ≈ 126.9, within 1%.
? 계산기 없이 √(102)를 어림하세요. // Estimate √(102) without a calculator.
> f(x) = √(x), f′(100) = {1|20}
> 10 + {1|20} × 2 = 10.1 :: 참값은 약 10.0995 // The true value is about 10.0995
? 위의 어림값 10.1이 참값보다 클지 작을지 f″으로 설명하세요. // Use f″ to explain whether 10.1 is above or below the true value.
> f″(x) = −{1|4}x^(−3/2) < 0 :: 위로 볼록하다 // Concave down
> 접선이 곡선보다 위에 있다 → 크게 어림했다 || the tangent is above the curve → an overestimate
! 두께만큼 반지름 0.1인 공의 부피를 더한다 :: 페인트는 껍질이다. 겉넓이 × 두께로 어림한다 // Add a ball of radius 0.1 :: The paint is a shell: estimate with surface × thickness
* 가까이에서는 곡선 대신 접선을 써도 된다. // Close by, the tangent can stand in for the curve.
---
: 큰 공에 금색 페인트를 칠하려고 해요. 비싼 페인트라서 딱 맞게 사고 싶은데, 얼마나 필요할까요? // We are painting a big ball gold. The paint is expensive, so how much exactly?
$ {4|3}π(10.1^3 − 10^3) :: 바깥 공에서 안쪽 공을 빼면 되지만, 10.1의 세제곱은 귀찮죠. // Outer ball minus inner ball works, but cubing 10.1 is a pain.
? 껍질을 벗겨서 펼친다고 상상해 보세요. 넓이와 두께는 얼마인 판이 될까요? // Imagine peeling the coat off and laying it flat. What sheet do you get?
$ 4πr^2 × 0.1 :: 넓이는 공의 겉넓이, 두께는 0.1. 놀랍게도 부피를 미분한 것이 바로 겉넓이예요! // Its area is the ball's surface and its thickness is 0.1. The derivative of volume is the surface area!
$ 40π ≈ 126 :: 그래서 40파이, 약 126세제곱센티미터. // So 40 pi, about 126 cubic centimetres.
$ f(a + h) ≈ f(a) + f′(a)h :: 이것이 접선 어림이에요. 아주 가까운 곳에서는 곡선도 곧은 길처럼 보이거든요. // This is the tangent line estimate. Up close, a curve looks straight.
$ √(102) ≈ 10 + {2|20} = 10.1 :: 제곱근도 머릿속으로 할 수 있어요. 참값과 0.0005밖에 차이 나지 않아요. // You can do square roots in your head, within 0.0005 of the truth.
: 단, 멀리 가면 접선과 곡선이 벌어져요. 그래서 이 방법은 변화가 아주 작을 때만 써야 해요. // But farther away the line and the curve drift apart, so use this only for very small changes.
: 땅이 둥근데도 평평해 보이는 것과 같아요. 우리는 늘 접선 위에서 살고 있는 셈이죠. // It is why the round Earth looks flat. We all live on a tangent.
# 지수함수는 얼마나 빨리 자랄까? // How fast does an exponential win?
@ gr; -0.8,5.6,-6,62; J0,5.5|P1,0,0; J0,4.05|E2.71828,0,1; x2; x4; y20; y40 :: y = x^2 과 y = e^x. e^x 이 훨씬 빨리 커진다 // y = x^2 and y = e^x: e^x pulls far ahead
k 3,4
~ 두 앱의 이용자 수(천 명)가 x달 뒤에 하나는 x^2, 다른 하나는 e^x 이에요. // Two apps have x^2 and e^x thousand users after x months.
? 오랜 시간이 지나면 첫째 앱의 이용자는 둘째 앱의 몇 배에 가까워질까요? // In the long run, what does the ratio of the first app's users to the second's approach?
- 몫의 극한을 쓰고 꼴을 확인한다 // Write the limit of the quotient and check its form
- 위아래를 따로 미분한다 // Differentiate top and bottom separately
> lim (x→∞) {x^2|e^x} :: ∞/∞ 꼴 // ∞/∞ form
> = lim {2x|e^x} :: 아직 ∞/∞ 꼴이므로 한 번 더 // Still ∞/∞, so once more
> = lim {2|e^x} = 0
^ x = 10: 100 ÷ 22026 ≈ 0.005 // x = 10: 100 ÷ 22026 ≈ 0.005
? lim (x→0) {1 − cos x|x^2} 의 값은 얼마일까요? // What is lim (x→0) {1 − cos x|x^2}?
> 0/0 꼴 → {sin x|2x} → {cos x|2} || 0/0 form → {sin x|2x} → {cos x|2}
> {1|2}
? lim (x→0+) x^x 의 값은 얼마일까요? // What is lim (x→0+) x^x?
> ln y = x ln x = {ln x|1/x} :: 0 × (−∞)를 몫으로 바꾼다 // Turn 0 × (−∞) into a quotient
> → {1/x|−1/x^2} = −x → 0
> y → e^0 = 1
! 몫의 미분법을 쓴다 :: 로피탈의 정리는 위와 아래를 따로따로 미분한다 // Use the quotient rule :: L'Hôpital differentiates the top and the bottom separately
* 0/0이나 ∞/∞를 확인한 다음에만 위아래를 미분한다. // Check for 0/0 or ∞/∞ first, then differentiate top and bottom.
---
: 친구 둘이 앱을 만들었어요. 하나는 이용자가 x 제곱으로, 하나는 e의 x제곱으로 늘어요. 누가 이길까요? // Two friends launch apps. One grows like x squared, the other like e to the x. Who wins?
$ x = 10:   100   vs   22026 :: 열 달 뒤에는 상대가 안 돼요. 그럼 아주 오래 지나면 비율은 어떻게 될까요? // After ten months it is no contest. But what happens to the ratio in the long run?
? 둘 다 무한히 커지니까 무한대 나누기 무한대. 이건 1일까요? // Both go to infinity. Is infinity over infinity equal to 1?
: 아니에요! 누가 더 빨리 가느냐에 달려 있어요. 그러니 빠르기, 즉 미분을 비교해요. // No! It depends on who goes faster. So compare speeds: derivatives.
$ {x^2|e^x} → {2x|e^x} → {2|e^x} → 0 :: 위는 미분할수록 작아지는데 e의 x제곱은 끄떡도 없어요. 그래서 0으로 가요. // The top shrinks with each derivative while e to the x never flinches. So it goes to 0.
$ x^100 도 똑같다 || x^100 loses too :: x의 100제곱이라도 백 번 미분하면 상수가 돼요. 결국 지수함수가 이깁니다. // Even x to the 100 becomes a constant after a hundred derivatives. The exponential always wins.
: 꼭 기억하세요. 0분의 0이나 무한대분의 무한대일 때만 쓸 수 있어요. 아니라면 그냥 넣으면 돼요. // Remember, it only works for 0 over 0 or infinity over infinity. Otherwise just substitute.
: 전염병도 빚도 지수함수로 자라요. 느려 보일 때 얕보면 안 되는 이유예요. // Epidemics and debts grow like that. Never underestimate them while they still look slow.
`;

  W.ap3 = `
# 오래된 나뭇조각의 나이 // How old is this piece of wood?
@ gr; -900,13500,-13,112; J0,13200|E0.99987904,0,100; Y30; p9953,30; x5730; y30; y50; y100 :: 가로는 지난 햇수, 세로는 남은 탄소-14의 % // Across: years. Up: % of carbon-14 left
k 3,4,1
~ 살아 있을 때 있던 탄소-14는 죽은 뒤 남은 양에 비례하는 빠르기로 줄어, 5730년마다 절반이 돼요. 유적에서 나온 나뭇조각에는 30%가 남아 있어요. // After a living thing dies, its carbon-14 decays at a rate proportional to the amount left, halving every 5730 years. A piece of wood from a dig has 30% left.
? 이 나무는 약 몇 년 전에 베어졌을까요? (ln 2 ≈ 0.693, ln 0.3 ≈ −1.204) // About how long ago was the tree cut? (ln 2 ≈ 0.693, ln 0.3 ≈ −1.204)
- 줄어드는 빠르기를 미분방정식으로 쓴다 // Write the decay as a differential equation
- 반감기로 k를 구한다 // Use the half-life to find k
> {dA|dt} = −kA → A = A₀e^(−kt) :: 변수를 분리해 적분한다 // Separate and integrate
> {1|2} = e^(−5730k) → k = {0.693|5730}
> 0.3 = e^(−kt) → t = {1.204|0.693} × 5730 ≈ 9955 :: 약 1만 년 전 // About 10 000 years ago
^ 50%는 5730년, 25%는 11460년. 30%는 그 사이예요. // 50% is 5730 years and 25% is 11 460. 30% is between.
? 20°C인 방에 둔 90°C의 차가 5분 뒤 70°C가 되었어요. 10분 뒤에는 약 몇 °C일까요? // Tea at 90°C in a 20°C room is 70°C after 5 minutes. About what is it after 10?
> T − 20 = 70e^(−kt), e^(−5k) = {50|70} = {5|7}
> 20 + 70 × ({5|7})^2 ≈ 55.7 :: 방과의 차이가 5분마다 {5|7} 배 // The gap is multiplied by {5|7} every 5 minutes
? {dy|dx} = xy, y(0) = 2 를 푸세요. // Solve {dy|dx} = xy with y(0) = 2.
> {1|y} dy = x dx → ln|y| = {x^2|2} + C :: y는 y끼리, x는 x끼리 // y with dy, x with dx
> y = 2e^(x^2/2)
! 5730년에 50% 줄었으니 11460년이면 0%이다 :: 남은 것의 절반씩 줄어든다. 25%가 남는다 // 50% gone in 5730 years, so nothing after 11 460 :: Half of what is left goes each time: 25% remains
* 변화의 빠르기가 양에 비례하면 지수함수. // If the rate is proportional to the amount, the answer is exponential.
---
: 땅속에서 오래된 나뭇조각이 나왔어요. 날짜가 적혀 있지도 않은데, 과학자는 어떻게 만 년 전 것이라고 말할까요? // Old wood comes out of the ground with no date on it. How can a scientist say it is ten thousand years old?
: 나무 안에는 시계가 들어 있어요. 탄소-14라는 원자가 조금씩 사라지거든요. // There is a clock inside: atoms of carbon fourteen slowly disappear.
$ {dA|dt} = −kA :: 많이 남아 있을수록 많이 사라져요. 이 한 문장이 미분방정식이에요. // The more there is, the more disappears. That sentence is a differential equation.
? 어떤 함수를 미분하면 자기 자신의 몇 배가 나올까요? // Which function's derivative is a multiple of itself?
$ A = A₀e^(−kt) :: 지수함수죠! 그래서 답은 언제나 이 모양이에요. // The exponential! So the answer always has this shape.
$ k = {ln 2|5730} :: 5730년마다 절반이 된다는 사실에서 k를 구해요. // Halving every 5730 years gives us k.
$ t = {1.204|0.693} × 5730 ≈ 9955 :: 30퍼센트가 남았으니 로그를 취해 풀면 약 만 년! // With 30 percent left, take logs: about ten thousand years!
: 빙하기가 끝날 무렵의 나무네요. 미분방정식 하나가 타임머신이 되었어요. // A tree from the end of the ice age. One differential equation became a time machine.
# 소금물 탱크를 한 걸음씩 // A salt tank, one step at a time
@ tb; t,0,1,2,3/y (g),0,6,10.8,14.64 :: 오일러 방법으로 1분씩 나아간 어림값 // Euler's method with steps of 1 minute
k 5,1,2
~ 깨끗한 물 100 L가 든 탱크에 1 L에 소금 0.3 g이 든 물이 1분에 20 L씩 들어오고, 잘 섞인 물이 20 L씩 나가요. y는 탱크 속 소금의 양(g)이에요. // A tank holds 100 L of pure water. Water with 0.3 g of salt per litre enters at 20 L a minute, and the mixture leaves at the same rate. Let y be the grams of salt.
? 미분방정식을 세우고, 1분씩 나아가는 오일러 방법으로 3분 뒤 소금의 양을 어림하세요. // Set up the differential equation, and use Euler's method with steps of 1 minute to estimate the salt after 3 minutes.
- 변화 = 들어오는 양 − 나가는 양 // Change = in − out
- 새 값 = 지금 값 + 기울기 × 걸음 // New = now + slope × step
> {dy|dt} = 20 × 0.3 − 20 × {y|100} = 6 − 0.2y
> y(1) ≈ 0 + 6 = 6
> y(2) ≈ 6 + (6 − 1.2) = 10.8
> y(3) ≈ 10.8 + (6 − 2.16) = 14.64 (g)
^ 정확한 값은 30(1 − e^(−0.6)) ≈ 13.54. 걸음을 줄이면 더 가까워져요. // The exact value is 30(1 − e^(−0.6)) ≈ 13.54. Smaller steps get closer.
? 아주 오래 지나면 소금은 몇 g에 가까워질까요? // What does the salt approach in the long run?
> 6 − 0.2y = 0 → y = 30 (g) :: 들어오는 양 = 나가는 양 // In = out
? 오일러 방법의 값이 참값보다 큰 까닭을 설명하세요. // Explain why Euler's values are too large here.
> y″ = −0.2y′ < 0 :: y가 늘수록 기울기가 줄어든다. 위로 볼록 // The slope falls as y grows: concave down
> 접선을 따라가면 곡선보다 위로 간다 || following tangents takes you above the curve
! 나가는 양은 20 × 0.3이다 :: 나가는 물의 농도는 탱크의 농도 {y|100} 이다 // The outflow is 20 × 0.3 :: The water leaving has the tank's concentration, {y|100}
* 들어오는 것에서 나가는 것을 뺀다. 풀 수 없으면 한 걸음씩 걷는다. // In minus out. If you cannot solve it, walk it step by step.
---
: 맑은 물이 든 탱크에 소금물이 들어오고, 섞인 물이 나가요. 소금은 얼마나 쌓일까요? // Salt water flows into a tank of pure water, and the mixture flows out. How much salt builds up?
$ 20 × 0.3 = 6 :: 들어오는 소금은 쉬워요. 1분에 6그램. // Salt coming in is easy: 6 grams a minute.
? 그럼 나가는 소금은 얼마일까요? 이건 늘 같을까요? // And how much goes out? Is it always the same?
$ 20 × {y|100} = 0.2y :: 탱크에 소금이 많을수록 많이 나가요. 그래서 y가 들어 있죠. // The more salt in the tank, the more leaves. That is why y appears.
$ {dy|dt} = 6 − 0.2y :: 이 식은 지금 어느 쪽으로 얼마나 가야 하는지 알려 주는 나침반이에요. // This equation is a compass: it tells you which way to go right now.
$ 0 → 6 → 10.8 → 14.64 :: 나침반을 보고 1분 걷고, 또 보고 1분 걷고. 이것이 오일러 방법이에요. // Read the compass, walk a minute, read again, walk again. That is Euler's method.
: 1분 동안은 방향을 고치지 않으니까 조금 빗나가요. 걸음을 짧게 하면 더 정확해지죠. // You do not correct yourself during the minute, so you drift a little. Shorter steps are more accurate.
: 날씨 예보도 로켓의 길도 풀 수 없는 식이라서, 컴퓨터가 이렇게 수억 걸음을 걷는답니다. // Weather and rocket paths cannot be solved exactly, so computers take hundreds of millions of such steps.
# 섬에 사는 토끼의 수 // Rabbits on an island
@ logi; 800; 7; 0.5; 14; 3.89 :: 가로는 해, 세로는 토끼의 수. 점선은 섬이 먹여 살릴 수 있는 수 // Across: years. Up: rabbits. The dashed line is what the island can feed
k 6
~ 섬은 토끼를 800마리까지 먹여 살릴 수 있어요. 토끼의 수 P는 {dP|dt} = 0.5P(1 − {P|800}) 을 따르고 처음에는 100마리였어요. // An island can feed 800 rabbits. The number P follows {dP|dt} = 0.5P(1 − {P|800}), starting from 100.
? 토끼가 가장 빠르게 늘어나는 때는 몇 마리일 때이고, 그때 1년에 몇 마리씩 늘까요? // At what number do they increase fastest, and by how many per year?
- 빠르기를 P에 대한 이차함수로 본다 // See the rate as a quadratic in P
- 꼭짓점은 0과 800의 한가운데이다 // The vertex is halfway between 0 and 800
> P = 400 :: 최대 수의 절반 // Half of the maximum
> 0.5 × 400 × (1 − {1|2}) = 100 :: 1년에 100마리 // 100 rabbits a year
^ P = 100: 약 44마리, P = 700: 약 44마리. 양쪽이 대칭이에요. // P = 100: about 44, P = 700: about 44. It is symmetric.
? 토끼가 200마리일 때는 1년에 몇 마리씩 늘고, 오래 지나면 몇 마리가 될까요? // How fast do they increase at 200 rabbits, and what happens in the long run?
> 0.5 × 200 × {3|4} = 75
> 800마리에 가까워진다 || it approaches 800
? 다른 섬에서 토끼를 데려와 1000마리가 되었어요. 그 뒤에는 어떻게 될까요? // Rabbits are brought in until there are 1000. What happens then?
> 0.5 × 1000 × (1 − {5|4}) = −125 :: 음수이므로 줄어든다 // Negative, so they decrease
> 800마리까지 줄어든다 || it falls back towards 800
! 많을수록 빨리 늘어난다 :: 절반을 넘으면 먹이가 모자라 느려진다 // The more rabbits, the faster they grow :: Past half, food runs short and it slows
* 로지스틱: 한계의 절반에서 가장 빠르고, 한계로 다가간다. // Logistic: fastest at half the limit, and heading to the limit.
---
: 토끼 백 마리가 풀이 많은 섬에 도착했어요. 몇 년 뒤에는 섬이 토끼로 가득 찰까요? // A hundred rabbits land on a grassy island. Will it soon be packed with rabbits?
$ 0.5P :: 먹이가 넉넉하면 많을수록 많이 태어나요. 지수함수처럼 늘죠. // With plenty of food, more rabbits mean more babies: exponential growth.
? 그런데 풀은 그대로인데 토끼만 계속 늘면 어떻게 될까요? // But what if rabbits keep coming and the grass does not?
$ 1 − {P|800} :: 그래서 남은 자리의 비율을 곱해요. 800마리가 되면 0, 더는 늘지 않아요. // So multiply by the share of room left. At 800 it is 0 and growth stops.
$ P = 400:   0.5 × 400 × {1|2} = 100 :: 두 가지가 줄다리기를 해서 딱 절반일 때 가장 빨라요. 1년에 100마리. // The two pull against each other, and it is fastest at exactly half: 100 a year.
$ P = 1000:   −125 :: 800을 넘으면 어떨까요? 괄호 안이 음수가 돼서 오히려 줄어들어요. // Above 800? The bracket turns negative and the number falls.
: 어디서 시작하든 800으로 모여들어요. 미분방정식을 풀지 않아도 이만큼 알 수 있어요! // Wherever you start, it heads to 800. We learned all that without solving anything!
: 물고기를 잡을 때도 절반 근처로 남겨 두면 가장 빨리 다시 늘어나요. 자연을 지키는 수학이죠. // Leave about half the fish in the sea and they recover fastest. That is mathematics protecting nature.
`;

  W.ap4 = `
# 하루 동안의 평균 기온 // The average temperature of a day
@ gr; -1,13.5,-2.5,21; D0,12|P15.0929580; J0,12|S8,0.2617994,10; Y15.093; x12; y10; y18; p2.636,15.093; p9.364,15.093 :: 직사각형의 넓이와 곡선 아래의 넓이가 같다 // The rectangle and the curve have the same area beneath them
k 1,2
~ 아침 6시부터 t시간 뒤의 기온이 T = 10 + 8 sin {πt|12} (°C)예요. (0 ≤ t ≤ 12) // The temperature t hours after 6 a.m. is T = 10 + 8 sin {πt|12} (°C), for 0 ≤ t ≤ 12.
? 이 12시간 동안의 평균 기온은 몇 °C일까요? // What is the average temperature over these 12 hours?
- 12시간 동안의 기온을 적분한다 // Integrate the temperature over 12 hours
- 구간의 길이 12로 나눈다 // Divide by the length, 12
> {1|12}∫[0, 12] (10 + 8 sin {πt|12}) dt
> = {1|12}[10t − {96|π} cos {πt|12}] (0 → 12) = {1|12}(120 + {192|π})
> = 10 + {16|π} ≈ 15.1 (°C)
^ 가장 낮은 10과 가장 높은 18 사이, 가운데 14보다 조금 높아요. // Between 10 and 18, a little above the middle, 14.
? 기온이 정확히 평균과 같아지는 때가 반드시 있을까요? 몇 번이나 있을까요? // Must the temperature equal its average at some moment? How often?
> 연속이므로 반드시 있다 || it is continuous, so yes :: 적분의 평균값 정리 // Mean value theorem for integrals
> sin {πt|12} = {2|π} → t ≈ 2.6, 9.4 :: 두 번 // Twice
? 0부터 3까지 y = x^2 의 평균값과, 함수가 그 값이 되는 c를 구하세요. // Find the average value of y = x^2 on [0, 3], and the c where it is reached.
> {1|3} × 9 = 3
> c^2 = 3 → c = √(3)
! (처음 온도 + 마지막 온도) ÷ 2 = 10 :: 양 끝만 보면 낮의 더위가 빠진다. 적분해서 나눈다 // (first + last) ÷ 2 = 10 :: That ignores the warm middle. Integrate, then divide
* 평균값은 넓이가 같은 직사각형의 높이다. // The average value is the height of a rectangle with the same area.
---
: 오늘의 평균 기온은 15도입니다. 뉴스에서 이렇게 말하죠. 그런데 쉬지 않고 변하는 기온의 평균은 어떻게 구할까요? // The news says today's average was 15 degrees. How do you average something that never stops changing?
? 6시의 10도와 저녁 6시의 10도를 평균 내면 10도. 이게 맞을까요? // 10 degrees at 6 a.m. and 10 at 6 p.m.: is the average 10?
: 낮에 18도까지 올랐는데 10도라니 이상하죠. 모든 순간을 다 더해야 해요. // But it reached 18 at noon! We must count every moment.
$ ∫[0, 12] T dt :: 모든 순간을 더하는 것, 바로 적분이에요. // Adding up every moment is an integral.
$ 10 + {16|π} ≈ 15.1 :: 12시간으로 나누면 평균은 15.1도. // Divide by 12 hours and the average is 15.1.
: 그림을 보세요. 산을 깎아 양쪽 골짜기를 메우면 평평한 높이가 돼요. 그 높이가 평균값이에요. // Look at the picture. Level the hill into the low ends, and the flat height is the average.
$ t ≈ 2.6,   9.4 :: 기온은 끊어지지 않으니까 반드시 이 높이를 지나요. 오전에 한 번, 오후에 한 번. // The temperature has no jumps, so it must cross that height: once in the morning, once in the afternoon.
: 전기 요금도 이 생각으로 계산해요. 쓰는 양은 순간순간 달라도, 평균에 시간을 곱하면 전체가 나오니까요. // Electricity bills use the same idea: usage changes every moment, but the average times the hours gives the total.
: 평균 속력도 같은 생각이에요. 평균 속력이 100이었다면, 어느 순간엔 계기판이 정확히 100이었답니다. // The same goes for speed. If you averaged 100, at some instant the needle showed exactly 100.
# 구멍 뚫은 구슬 // A bead with a hole
@ gr; -9,9,-6,6; =; O0,0,5,5; G-3,-4,-3,4; G3,-4,3,4; G-3,4,3,4; G-3,-4,3,-4; x3; x5; y4 :: 반지름 5인 공에 반지름 3인 구멍을 위아래로 뚫은 단면 // A ball of radius 5 with a hole of radius 3 drilled top to bottom
k 4,3
~ 반지름 5 mm인 나무 공의 한가운데에 반지름 3 mm인 구멍을 뚫어 구슬을 만들어요. // A wooden ball of radius 5 mm has a hole of radius 3 mm drilled through its centre to make a bead.
? 구슬에 남은 나무의 부피는 몇 mm^3 일까요? // How much wood is left in the bead, in mm^3?
- 높이 y에서 자르면 구멍 뚫린 원판이 나온다 // A slice at height y is a washer
- 바깥 반지름의 제곱에서 안쪽 반지름의 제곱을 뺀다 // Subtract the inner radius squared from the outer
> 바깥 R^2 = 25 − y^2, 안 r^2 = 9 || outer R^2 = 25 − y^2, inner r^2 = 9
> y는 −4에서 4까지 || y from −4 to 4 :: 25 − y^2 = 9
> V = π∫[−4, 4] (16 − y^2) dy = 2π(64 − {64|3})
> = {256|3}π ≈ 268 (mm^3)
^ 반지름이 4인 공의 부피와 똑같아요! // It equals the volume of a ball of radius 4!
? 곡선 y = √(x) (0 ≤ x ≤ 4)를 x축 둘레로 돌려 만든 컵의 부피는 얼마일까요? // The curve y = √(x) (0 ≤ x ≤ 4) turns about the x-axis to make a cup. What is its volume?
> π∫[0, 4] x dx = 8π :: 원판의 반지름은 √(x) // Discs of radius √(x)
? y = x 와 y = x^2 으로 둘러싸인 부분을 x축 둘레로 돌린 입체의 부피는 얼마일까요? // The region between y = x and y = x^2 turns about the x-axis. What is the volume?
> π∫[0, 1] (x^2 − x^4) dx = π({1|3} − {1|5}) = {2π|15}
! π∫ (R − r)^2 dy :: 원의 넓이끼리 뺀다. R^2 − r^2 이다 // π∫ (R − r)^2 dy :: Subtract areas of circles: R^2 − r^2
* 구멍이 있으면 π(바깥^2 − 안^2)을 적분한다. // With a hole, integrate π(outer^2 − inner^2).
---
: 목걸이를 만들려고 나무 공에 구멍을 뚫었어요. 나무가 얼마나 남았을까요? // You drill a hole through a wooden ball for a necklace. How much wood is left?
? 공의 부피에서 원기둥을 빼면 될까요? // Can we just subtract a cylinder from the ball?
: 아쉽게도 구멍의 위아래 끝은 납작하지 않고 볼록해요. 그 모자 부분까지 빠지거든요. // Not quite. The drilled piece has rounded caps at both ends that go too.
$ π(25 − y^2) − 9π :: 그래서 옆으로 얇게 썰어요. 한 장은 가운데가 뚫린 도넛 모양, 큰 원에서 작은 원을 뺀 것이에요. // So slice it thin. Each slice is a ring: a big circle minus a small one.
$ π∫[−4, 4] (16 − y^2) dy :: 구멍이 공의 겉과 만나는 높이는 플러스마이너스 4. 거기까지만 쌓아요. // The hole meets the surface at plus and minus 4. Stack the rings between.
$ {256|3}π ≈ 268 :: 약 268세제곱밀리미터예요. // About 268 cubic millimetres.
: 놀라운 비밀 하나! 구슬의 높이가 8이면, 처음 공이 지구만큼 커도 남은 부피는 똑같아요. // A startling secret! If the bead is 8 tall, the volume is the same even if you started with a ball the size of the Earth.
$ R^2 − r^2 = 16 − y^2 :: 식을 보면 이유가 보이죠? 처음 공의 크기가 지워져 버렸어요. // The formula shows why: the size of the original ball has cancelled out.
# 바닥이 둥근 텐트 // A tent on a round floor
@ gr; -5.5,5.5,-3.6,3.6; =; O0,0,3,3; G1.5,-2.598,1.5,2.598; G-1.5,-2.598,-1.5,2.598; G0,-3,0,3; x3 :: 바닥은 반지름 3인 원. 세로줄마다 정사각형이 서 있다 // The floor is a circle of radius 3. A square stands on every line
k 5
~ 바닥이 반지름 3 m인 원 모양의 천막이 있어요. x축에 수직으로 자른 단면은 모두 정사각형이에요. // A tent has a circular floor of radius 3 m. Every slice perpendicular to the x-axis is a square.
? 천막의 부피는 몇 m^3 일까요? // What is the volume of the tent, in m^3?
- 자른 곳 x에서 정사각형의 한 변을 구한다 // Find the side of the square at x
- 단면의 넓이를 적분한다 // Integrate the area of the slices
> 한 변 2√(9 − x^2) || side 2√(9 − x^2) :: 원의 위에서 아래까지 // From the top of the circle to the bottom
> A(x) = 4(9 − x^2)
> V = ∫[−3, 3] 4(9 − x^2) dx = 4 × 36 = 144 (m^3)
^ 가운데 단면은 6 × 6 = 36, 양 끝은 0이에요. // The middle slice is 6 × 6 = 36 and the ends are 0.
? 단면이 모두 정삼각형이면 부피는 얼마일까요? // What if every slice is an equilateral triangle?
> {√(3)|4} × 144 = 36√(3) ≈ 62.4 (m^3) :: 한 변이 s일 때 넓이는 {√(3)|4}s^2 // Area {√(3)|4}s^2 for side s
? 단면이 모두 반원이면 부피는 얼마일까요? 어떤 입체일까요? // What if every slice is a half-circle? Which solid is it?
> {π|8} × 144 = 18π :: 지름이 s인 반원의 넓이는 {π|8}s^2 // A half-circle with diameter s has area {π|8}s^2
> 반지름 3인 반구 || a half-ball of radius 3 :: {2|3}π × 27 = 18π
! 한 변은 √(9 − x^2) 이다 :: 그것은 절반이다. 위아래를 합쳐 2√(9 − x^2) // The side is √(9 − x^2) :: That is only half. Top and bottom together make 2√(9 − x^2)
* 단면의 넓이 A(x)를 알면 어떤 모양이든 부피를 안다. // Know the slice area A(x) and you know the volume of any shape.
---
: 바닥은 동그란데, 어디를 잘라도 정사각형이 나오는 신기한 천막이 있어요. 안의 공기는 얼마나 될까요? // Here is a strange tent. The floor is round, but every slice is a square. How much air is inside?
? 회전체가 아니니까 파이를 쓸 수 없어요. 그럼 무엇부터 해야 할까요? // It is not a solid of revolution, so no pi. Where do we start?
: 식빵처럼 썰어요. 빵 한 조각의 넓이만 알면 되죠. // Slice it like bread. We only need the area of one slice.
$ 2√(9 − x^2) :: x에서 자르면 바닥의 줄은 원의 위에서 아래까지. 그 길이가 정사각형의 한 변이에요. // At x, the line on the floor runs from the top to the bottom of the circle. That is the side.
$ A(x) = 4(9 − x^2) :: 제곱하면 루트가 사라져요. 고맙죠! // Square it and the root disappears. How kind!
$ ∫[−3, 3] 4(9 − x^2) dx = 144 :: 왼쪽 끝부터 오른쪽 끝까지 쌓으면 144세제곱미터. // Stack from left to right: 144 cubic metres.
$ × {√(3)|4},    × {π|8} :: 단면을 정삼각형이나 반원으로 바꾸면 앞에 붙는 수만 달라져요. // Change the slices to triangles or half-circles and only the number in front changes.
: 병원의 CT도 이렇게 해요. 몸을 얇게 찍은 사진들의 넓이를 더해서 부피를 알아내죠. // A hospital scanner does this too: it adds up the areas of thin pictures to find a volume.
`;

  W.ap5 = `
# 10%에서 90%까지 걸리는 시간 // From 10% to 90%
@ logi; 100; 9; 1; 8; 4.39 :: 가로는 날, 세로는 새 앱을 쓰는 학생의 %. 10%에서 시작한다 // Across: days. Up: % of students using a new app, starting from 10%
k 1,2,3
~ 새 앱을 쓰는 학생의 비율 P(%)는 {dP|dt} = {P(100 − P)|100} 을 따라 늘어요. t는 날수예요. // The percentage P of students using a new app grows by {dP|dt} = {P(100 − P)|100}, with t in days.
? 10%에서 90%가 되는 데 며칠이 걸릴까요? (ln 3 ≈ 1.0986) // How many days does it take to go from 10% to 90%? (ln 3 ≈ 1.0986)
- 변수를 분리해 시간을 적분으로 쓴다 // Separate variables to write the time as an integral
- 분수를 두 조각으로 나눈다 // Split the fraction in two
> t = ∫[10, 90] {100|P(100 − P)} dP
> {100|P(100 − P)} = {1|P} + {1|100 − P} :: 가리기: P = 0 과 P = 100 // Cover-up at P = 0 and P = 100
> [ln {P|100 − P}] (10 → 90) = ln 9 − ln {1|9}
> = 2 ln 9 = 4 ln 3 ≈ 4.39 :: 약 4.4일 // About 4.4 days
^ 10%에서 50%까지와 50%에서 90%까지는 똑같이 ln 9 ≈ 2.2일 // 10% to 50% and 50% to 90% each take ln 9 ≈ 2.2 days
? ∫[3, 5] {2|x^2 − 1} dx 의 값은 얼마일까요? // What is ∫[3, 5] {2|x^2 − 1} dx?
> {2|(x − 1)(x + 1)} = {1|x − 1} − {1|x + 1}
> [ln {x − 1|x + 1}] (3 → 5) = ln {2|3} − ln {1|2} = ln {4|3}
? ∫ {3x + 1|(x − 1)(x + 3)} dx 를 구하세요. // Find ∫ {3x + 1|(x − 1)(x + 3)} dx.
> x = 1: {4|4} = 1, x = −3: {−8|−4} = 2 :: 분모의 한 인수를 가리고 값을 넣는다 // Cover one factor and substitute
> ln|x − 1| + 2 ln|x + 3| + C
! ∫ {1|100 − P} dP = ln|100 − P| :: P 앞이 −1이므로 −ln|100 − P| // ∫ {1|100 − P} dP = ln|100 − P| :: The −1 in front of P gives −ln|100 − P|
* 곱으로 된 분모는 더하기로 나누어 적분한다. // Split a product in the denominator into a sum, then integrate.
---
: 새 앱이 학교에 퍼지고 있어요. 열 명 중 한 명이 쓰다가 아홉 명이 쓰게 되기까지 며칠이나 걸릴까요? // A new app is spreading. How long from one in ten to nine in ten?
$ dt = {100|P(100 − P)} dP :: 빠르기의 식을 뒤집으면 시간의 식이 돼요. 비율이 조금 늘 때마다 걸리는 시간이죠. // Flip the rate and you get time: how long each small step takes.
? 그런데 분모가 곱으로 되어 있어요. 어떻게 적분할까요? // But the denominator is a product. How do we integrate it?
$ {1|P} + {1|100 − P} :: 통분하기 전으로 되돌려요! 큰 분수를 작은 분수 두 개로 나누면 하나하나는 로그예요. // Undo the common denominator! Two simple fractions, and each one is a log.
$ ln {P|100 − P} :: 두 로그를 합치면 이렇게 깔끔해져요. 빼기 부호를 잊지 않았죠? // The two logs combine neatly. You remembered the minus sign, right?
$ ln 9 + ln 9 ≈ 4.39 :: 90을 넣으면 로그 9, 10을 넣으면 로그 9분의 1. 빼면 약 4.4일이에요. // 90 gives log 9, 10 gives log of one ninth. Subtract: about 4.4 days.
: 신기하게도 0퍼센트에서 시작하면 영원히 퍼지지 않고, 100퍼센트에는 영원히 닿지 못해요. 로그가 무한대로 가거든요. // Strangely, from 0 percent it never starts, and it never quite reaches 100. The log runs off to infinity.
: 큰 분수를 만나면 쪼개세요. 어려운 일도 나누면 쉬워집니다. // Meet a big fraction, break it up. Hard jobs get easy in pieces.
# 가득 채울 수 있지만 칠할 수 없는 나팔 // A horn you can fill but never paint
@ gr; -0.6,8,-1.35,1.45; J1,8|I1,1; J1,8|I-1,1; G1,-1,1,1; x1 :: 곡선 y = {1|x} (x ≥ 1)을 x축 둘레로 돌린 끝없는 나팔 // The endless horn made by turning y = {1|x} (x ≥ 1) about the x-axis
k 4,5
~ 곡선 y = {1|x} (x ≥ 1)을 x축 둘레로 돌리면 끝없이 긴 나팔이 돼요. // Turn y = {1|x} (x ≥ 1) about the x-axis and you get an endlessly long horn.
? 이 나팔에 물을 가득 채우려면 얼마나 필요할까요? // How much water fills the horn?
- 원판의 넓이를 1부터 끝없이 적분한다 // Integrate the discs from 1 to infinity
- 끝을 b로 놓고 극한을 구한다 // Stop at b, then take the limit
> V = lim (b→∞) π∫[1, b] {1|x^2} dx
> = lim (b→∞) π(1 − {1|b}) = π :: 유한하다 // Finite
^ p = 2 > 1 이므로 수렴해요. // It converges because p = 2 > 1.
? 나팔을 세로로 자른 단면의 넓이(곡선과 x축 사이의 2배)는 얼마일까요? // What is the area of the horn's lengthwise section, twice the area under the curve?
> 2∫[1, ∞] {1|x} dx = lim (b→∞) 2 ln b = ∞ :: p = 1 이므로 발산한다 // p = 1: it diverges
> 겉넓이도 무한하다 || the surface is infinite too :: 겉넓이는 이보다 크다 // It is larger than this
? 1초에 20e^(−0.2t) L씩 새는 통을 영원히 두면 모두 몇 L가 샐까요? // A tank leaks 20e^(−0.2t) L per second. How much leaks if you leave it forever?
> lim (b→∞) [−100e^(−0.2t)] (0 → b) = 100 (L)
! 끝없이 기니까 부피도 무한하다 :: {1|x^2} 은 충분히 빨리 줄어들어 합이 유한하다 // Endless length means endless volume :: {1|x^2} shrinks fast enough for a finite total
* {1|x^p} 을 1부터 끝없이 적분하면 p > 1 일 때만 유한하다. // From 1 to infinity, {1|x^p} has a finite integral only for p > 1.
---
: 끝없이 긴 나팔이 있어요. 가브리엘의 나팔이라고 불러요. 물을 부으면 가득 채울 수 있을까요? // Here is an endlessly long horn, called Gabriel's horn. Could you ever fill it with water?
? 길이가 무한하니까 당연히 물도 무한히 필요할 것 같죠? // Infinite length must need infinite water, right?
$ π∫[1, b] {1|x^2} dx = π(1 − {1|b}) :: 일단 b까지만 채워 봐요. 파이보다 조금 적네요. // Fill it only as far as b. That takes a little less than pi.
$ b → ∞:   V = π :: b를 끝없이 보내도 파이를 넘지 못해요. 3.14만큼이면 가득 차요! // Push b to infinity and it still never passes pi. Just 3.14 units fill it!
$ ∫[1, b] {1|x} dx = ln b → ∞ :: 그런데 겉을 칠하려고 하면 넓이가 무한대예요. 로그는 느리지만 끝없이 커지거든요. // But painting it is hopeless. The surface is infinite, because the log grows slowly but forever.
: 가득 채울 수는 있는데 칠할 수는 없는 나팔이라니! 300년 전 사람들도 이걸 보고 크게 놀랐어요. // A horn you can fill but cannot paint! It shocked people three centuries ago.
$ p = 1: ✗,    p = 2: ✓ :: 차이는 얼마나 빨리 줄어드느냐예요. x분의 1은 너무 느리고, x 제곱분의 1은 충분히 빨라요. // The difference is how fast it shrinks. One over x is too slow, one over x squared is quick enough.
: 무한을 만나면 먼저 유한한 데서 멈추고, 그다음에 극한을 보내세요. // When you meet infinity, stop somewhere finite first, then take the limit.
# 끝이 하늘로 치솟는 담장 // A fence that shoots up at one end
@ gr; -0.2,1.45,-0.8,6.4; D0.03,1|I1,0.5; J0.026,1.4|I1,0.5; x1; y1 :: 높이가 {1|√(x)} 인 담장. x = 0 에서 끝없이 높다 // A fence of height {1|√(x)}: endlessly high at x = 0
k 6,5
~ 길이 1 m인 담장의 높이가 {1|√(x)} m예요. 왼쪽 끝 x = 0 에서는 끝없이 높아져요. // A fence 1 m long has height {1|√(x)} m. At the left end, x = 0, it shoots up without limit.
? 이 담장을 칠할 때 넓이는 유한할까요? 유한하다면 얼마일까요? // Is the area of the fence finite? If so, how much is it?
- 문제가 되는 끝 0에서 조금 떨어져 시작한다 // Start a little away from the bad end, 0
- 그 틈을 0으로 보낸다 // Let the gap go to 0
> ∫[0, 1] {1|√(x)} dx = lim (a→0+) ∫[a, 1] x^(−1/2) dx
> = lim (a→0+) (2 − 2√(a)) = 2 (m^2) :: 유한하다 // Finite
^ a = 0.01 이면 1.8, a = 0.0001 이면 1.98 // a = 0.01 gives 1.8, a = 0.0001 gives 1.98
? 담장의 높이가 {1|x} 이면 어떨까요? // What if the height is {1|x}?
> lim (a→0+) (0 − ln a) = ∞ :: 발산한다. 0 근처에서는 p < 1 이어야 한다 // It diverges. Near 0 we need p < 1
? 한 학생이 ∫[0, 3] {1|(x − 1)^2} dx = [−{1|x − 1}] (0 → 3) = −{3|2} 라고 했어요. 무엇이 잘못일까요? // A student writes ∫[0, 3] {1|(x − 1)^2} dx = [−{1|x − 1}] (0 → 3) = −{3|2}. What went wrong?
> 양수를 적분했는데 음수일 수 없다 || a positive function cannot give a negative integral
> x = 1 에서 치솟는다 → 1에서 나누어야 하고, 발산한다 || it blows up at x = 1 → split at 1: it diverges
! 구간이 유한하니 이상적분이 아니다 :: 구간 안에서 함수가 치솟으면 이상적분이다 // The interval is finite, so it is an ordinary integral :: If the function blows up inside it, it is improper
* 적분하기 전에 구간 안에서 분모가 0이 되는지 본다. // Before integrating, check whether the denominator is 0 anywhere in the interval.
---
: 끝으로 갈수록 하늘로 치솟는 담장이 있어요. 페인트 한 통으로 칠할 수 있을까요? // A fence that shoots into the sky at one end. Can you paint it with one can?
? 높이가 무한대인데 넓이가 유한할 수 있을까요? // Can the area be finite if the height is infinite?
$ ∫[a, 1] {1|√(x)} dx = 2 − 2√(a) :: 위험한 끝을 피해서 a부터 시작해 봐요. // Stay away from the dangerous end: start at a.
$ a → 0:   2 :: a를 0으로 살금살금 보내면 2. 넓이는 딱 2제곱미터예요! // Let a creep to 0: the area is exactly 2 square metres!
: 높이는 끝없이 높아지지만, 폭이 훨씬 더 빨리 얇아져서 넓이가 모이지 않는 거예요. // It gets endlessly high, but it gets thin even faster, so hardly any area gathers there.
$ {1|x}:   −ln a → ∞ :: 높이가 x분의 1이면 이번에는 안 돼요. 끝없이 칠해야 하죠. // With height one over x it fails. You would paint forever.
$ ∫[0, 3] {1|(x − 1)^2} dx ≠ −{3|2} :: 가장 무서운 함정은 치솟는 곳이 구간 한가운데 숨어 있을 때예요. 양수를 더했는데 음수라니, 바로 이상하죠? // The worst trap hides in the middle. Adding positive numbers cannot give a negative: that is your alarm.
: 적분하기 전에 1초만 보세요. 분모가 0이 되는 곳이 있나요? 그 1초가 점수를 지켜 줘요. // Take one second first: is the denominator ever 0? That second saves marks.
`;

  W.ap6 = `
# 날아가는 공의 길 // The flight of a ball
@ gr; -6,68,-3,16; J0,60|P-0.0125,0.75,0; p30,11.25,(30, 11.25); p60,0; x30; x60 :: 매개변수 곡선 x = 20t, y = 15t − 5t^2 // The curve x = 20t, y = 15t − 5t^2
k 1,2,3
~ 공을 찼더니 t초 뒤의 위치가 x = 20t, y = 15t − 5t^2 (m)이에요. // A kicked ball is at x = 20t, y = 15t − 5t^2 (m) after t seconds.
? 공이 떨어지는 곳, 차는 순간의 기울기와 속력을 구하세요. // Find where it lands, and its slope and speed at the kick.
- 땅에 닿으면 y = 0 // It lands when y = 0
- 기울기는 y′ ÷ x′, 속력은 √(x′^2 + y′^2) // Slope is y′ ÷ x′ and speed is √(x′^2 + y′^2)
> 5t(3 − t) = 0 → t = 3, x = 60 (m)
> x′ = 20, y′ = 15 − 10t
> 기울기 {15|20} = {3|4} || slope {15|20} = {3|4} :: t = 0
> √(20^2 + 15^2) = 25 (m/s)
^ 꼭대기는 y′ = 0, 곧 t = 1.5초, 높이 11.25 m // The top is where y′ = 0: t = 1.5 s, height 11.25 m
? 땅에 닿는 순간의 속력은 얼마일까요? // How fast is it going when it lands?
> (20, −15) → 25 (m/s) :: 찰 때와 같다 // The same as at the kick
? 곡선 x = 3t^2, y = 2t^3 (0 ≤ t ≤ 1)의 길이는 얼마일까요? // How long is the curve x = 3t^2, y = 2t^3 for 0 ≤ t ≤ 1?
> √((6t)^2 + (6t^2)^2) = 6t√(1 + t^2)
> ∫[0, 1] 6t√(1 + t^2) dt = [2(1 + t^2)^(3/2)] (0 → 1) = 4√(2) − 2 ≈ 3.66
! 꼭대기에서 속력은 0이다 :: y′만 0이다. 옆으로는 여전히 20 m/s로 간다 // At the top the speed is 0 :: Only y′ is 0. It still moves sideways at 20 m/s
* 매개변수 곡선은 길뿐 아니라 시간표까지 알려 준다. // A parametric curve gives not only the path but the timetable.
---
: 축구공을 뻥 찼어요. 공은 옆으로도 가고 위로도 가죠. 두 움직임을 따로따로 적어 봅시다. // You kick a ball. It moves sideways and upwards. Let's write the two separately.
$ x = 20t,    y = 15t − 5t^2 :: 옆으로는 늘 초속 20미터, 위로는 중력이 점점 붙잡아요. 둘을 이어 주는 건 시간 t예요. // Sideways it is always 20 metres a second. Upwards gravity slows it. Time t ties them together.
$ y = 0  →  t = 3,  x = 60 :: 3초 뒤, 60미터 앞에 떨어져요. // It lands after 3 seconds, 60 metres away.
? 찰 때 공은 얼마나 비스듬히 날아갔을까요? // How steeply did it leave?
$ {y′|x′} = {15|20} = {3|4} :: 위로 가는 빠르기를 옆으로 가는 빠르기로 나누면 기울기예요. // Upward speed over sideways speed is the slope.
$ √(20^2 + 15^2) = 25 :: 속력은 두 빠르기를 피타고라스로 합친 것. 초속 25미터! // The speed combines the two by Pythagoras: 25 metres a second!
$ t = 1.5:   (20, 0) :: 꼭대기에서 공은 멈출까요? 위로 가는 것만 멈추고 옆으로는 계속 날아가요. // Does it stop at the top? Only the upward motion does. It keeps flying sideways.
: 짧은 시간 동안 간 거리는 속력 곱하기 시간. 모두 더하면 곡선의 길이가 돼요. // Speed times a moment is a tiny distance. Add them all and you have the length of the curve.
# 마이크가 소리를 듣는 범위 // What a microphone can hear
@ polar; 2; 2; 1 :: 심장 모양 곡선 r = 2 + 2 cos θ (단위 m) // The heart-shaped curve r = 2 + 2 cos θ (m)
k 5,4
~ 무대 마이크는 앞쪽 소리를 잘 듣고 뒤쪽 소리는 거의 못 들어요. 들을 수 있는 범위가 r = 2 + 2 cos θ (m)의 안쪽이에요. // A stage microphone hears well in front and hardly behind. Its range is the inside of r = 2 + 2 cos θ (m).
? 마이크가 소리를 듣는 넓이는 몇 m^2 일까요? // What area does it cover, in m^2?
- 아주 가는 부채꼴 {1|2}r^2 dθ를 더한다 // Add thin sectors {1|2}r^2 dθ
- 한 바퀴, 0부터 2π까지 // All the way round, 0 to 2π
> {1|2}∫[0, 2π] (2 + 2 cos θ)^2 dθ
> = 2∫[0, 2π] (1 + 2 cos θ + cos^2 θ) dθ
> = 2(2π + 0 + π) = 6π ≈ 18.8 (m^2) :: cos^2 θ의 한 바퀴 적분은 π // cos^2 θ integrates to π over a turn
^ 앞으로 4 m, 옆으로 2 m, 뒤로 0 m까지 들려요. // It hears 4 m ahead, 2 m sideways and 0 m behind.
? 장미 곡선 r = 4 sin 2θ 의 꽃잎 하나의 넓이는 얼마일까요? // What is the area of one petal of r = 4 sin 2θ?
> {1|2}∫[0, π/2] 16 sin^2 2θ dθ = 8 × {π|4} = 2π :: r = 0 에서 다음 r = 0 까지가 꽃잎 하나 // One petal runs from r = 0 to the next r = 0
? 마이크 범위 r = 2 + 2 cos θ 의 안쪽이면서 원 r = 2 의 바깥쪽인 부분의 넓이는 얼마일까요? // What is the area inside r = 2 + 2 cos θ but outside the circle r = 2?
> cos θ ≥ 0 → −{π|2} ≤ θ ≤ {π|2}
> {1|2}∫[−π/2, π/2] ((2 + 2 cos θ)^2 − 4) dθ = {1|2}(16 + 2π) = 8 + π
! ∫ r dθ 가 넓이이다 :: 부채꼴의 넓이는 {1|2}r^2 θ. 제곱과 {1|2} 을 잊지 않는다 // Area is ∫ r dθ :: A sector has area {1|2}r^2 θ. Keep the square and the {1|2}
* 극좌표의 넓이는 {1|2}∫ r^2 dθ. // Polar area is {1|2}∫ r^2 dθ.
---
: 가수의 목소리는 크게, 관객의 함성은 작게. 무대 마이크는 어떻게 이런 일을 할까요? // Loud singer, quiet crowd. How does a stage microphone manage that?
: 비밀은 듣는 범위의 모양이에요. 심장처럼 생겨서 심장형이라고 불러요. // The secret is the shape of its range. It looks like a heart, so it is called cardioid.
$ θ = 0: 4,    90°: 2,    180°: 0 :: 앞으로는 4미터, 옆으로는 2미터, 바로 뒤는 0. 뒤에 있는 관객의 소리는 안 들려요. // 4 metres ahead, 2 to the side, 0 behind. It ignores the crowd at its back.
? 이 넓이를 직사각형 띠로 잘라서 구하기는 어려워요. 어떻게 자르면 좋을까요? // Rectangular strips are awkward here. How should we cut it?
$ {1|2}r^2 dθ :: 피자처럼 중심에서 가늘게! 한 조각의 넓이는 2분의 1 r 제곱 곱하기 각이에요. // Like a pizza, from the centre! One slice is half r squared times the angle.
$ {1|2}∫[0, 2π] (2 + 2 cos θ)^2 dθ = 6π :: 한 바퀴 모두 더하면 6파이, 약 19제곱미터. // Add all the way round: 6 pi, about 19 square metres.
$ {1|2}∫ (r₁^2 − r₂^2) dθ :: 두 곡선 사이라면 큰 조각에서 작은 조각을 빼면 돼요. // Between two curves, subtract the small slice from the big one.
: 둥근 것은 둥글게 자르세요. 좌표를 잘 고르면 문제의 절반은 끝난 거예요. // Cut round things round. Choose good coordinates and half the work is done.
# 바퀴에 붙은 껌의 길 // Gum on a rolling wheel
@ cyc :: 바퀴가 한 바퀴 구르는 동안 껌이 그리는 길 // The path of the gum during one turn
k 3,1,2
~ 자전거 바퀴(반지름 r) 겉에 껌이 붙었어요. 바퀴가 구르면 껌은 x = r(t − sin t), y = r(1 − cos t)를 따라 움직여요. // Gum sticks to a bicycle wheel of radius r. As it rolls, the gum follows x = r(t − sin t), y = r(1 − cos t).
? 바퀴가 한 바퀴 구르는 동안(0 ≤ t ≤ 2π) 껌이 지나간 길의 길이를 구하세요. // How long is the gum's path during one turn (0 ≤ t ≤ 2π)?
- 속력을 구한다 // Find the speed
- 반각 공식으로 근호를 없앤다 // Remove the root with a half-angle formula
> x′ = r(1 − cos t), y′ = r sin t
> √(x′^2 + y′^2) = r√(2 − 2 cos t) = 2r sin {t|2} :: 1 − cos t = 2 sin^2 {t|2}
> ∫[0, 2π] 2r sin {t|2} dt = [−4r cos {t|2}] (0 → 2π) = 8r
^ 바퀴는 2πr ≈ 6.28r만 나아갔지만 껌은 8r을 갔어요. // The wheel moved only 2πr ≈ 6.28r, but the gum travelled 8r.
? 껌이 가장 빠른 때와 가장 느린 때는 언제일까요? // When is the gum fastest and slowest?
> 꼭대기 t = π: 2r, 바닥 t = 0: 0 || top t = π: 2r, bottom t = 0: 0 :: 땅에 닿는 순간 껌은 멈춘다 // Touching the ground, the gum is at rest
? t = {π|2} 일 때 껌이 움직이는 방향의 기울기는 얼마일까요? // What is the slope of the path at t = {π|2}?
> {y′|x′} = {sin t|1 − cos t} = {1|1} = 1
! 껌이 간 거리는 바퀴 둘레 2πr이다 :: 껌은 구부러진 길을 가므로 더 길다. 8r이다 // The gum travels the circumference, 2πr :: Its path is curved, so it is longer: 8r
* 곡선의 길이는 속력을 시간으로 적분한 것이다. // The length of a curve is its speed integrated over time.
---
: 자전거 바퀴에 껌이 붙었어요. 바퀴가 구르는 동안 껌은 어떤 길을 그릴까요? 동그라미일까요? // There is gum on your wheel. What path does it trace as you roll? A circle?
: 옆에서 보면 폴짝폴짝 뛰는 아치 모양이에요. 사이클로이드라고 해요. // From the side it hops in arches. The curve is called a cycloid.
? 바퀴가 한 바퀴 돌면 자전거는 바퀴 둘레만큼 가죠. 껌은 더 갈까요, 덜 갈까요? // In one turn the bike moves one circumference. Does the gum go farther or less?
$ √(x′^2 + y′^2) = 2r sin {t|2} :: 껌의 속력을 구해 보니 반각 공식 덕분에 루트가 깨끗이 벗겨져요. // Work out its speed and the half-angle formula peels the root off cleanly.
$ ∫[0, 2π] 2r sin {t|2} dt = 8r :: 적분하면 딱 8r! 원에서 나온 곡선인데 파이가 사라졌어요. 정말 신기하죠? // Integrate and you get exactly 8 r! A curve made by a circle, and no pi. Amazing!
$ t = 0:  0,    t = π:  2r :: 땅에 닿는 순간 껌의 속력은 0, 꼭대기에서는 자전거의 두 배예요. // At the ground the gum stands still. At the top it goes twice as fast as the bike.
: 그래서 달리는 자동차의 사진을 보면 바퀴의 아래는 또렷하고 위는 흐릿하답니다. // That is why photos of moving cars show sharp spokes at the bottom and blurred ones at the top.
: 사이클로이드를 뒤집으면 공이 가장 빨리 굴러 내려오는 미끄럼틀이 돼요. 직선보다 더 빨라요! // Turn a cycloid upside down and it is the fastest slide there is. Faster than a straight one!
`;

  W.ap7 = `
# 책상 밖으로 얼마나 내밀 수 있을까? // How far can the books hang over?
@ books :: 책 4권이면 맨 위의 책은 책상 밖으로 완전히 나간다 (책의 길이 1) // With 4 books of length 1, the top one is completely past the edge
k 1,2,3
~ 길이가 1인 책을 책상 끝에 쌓아 밖으로 내밀어요. 무너지지 않게 가장 멀리 내밀면 n권일 때 {1|2}(1 + {1|2} + {1|3} + … + {1|n}) 만큼 나가요. // Books of length 1 are stacked over the edge of a desk. The farthest that n books can reach without falling is {1|2}(1 + {1|2} + {1|3} + … + {1|n}).
? 4권으로 책 한 권의 길이보다 멀리 나갈 수 있을까요? 책이 아주 많으면 얼마나 멀리 갈 수 있을까요? // Can 4 books reach more than one book length? How far can you get with very many?
- 4까지의 부분합을 계산한다 // Work out the partial sum to 4
- 급수가 수렴하는지 판정한다 // Decide whether the series converges
> {1|2}(1 + {1|2} + {1|3} + {1|4}) = {25|24} ≈ 1.04 > 1 :: 나갈 수 있다 // Yes
> Σ {1|n} 은 발산 (p = 1) || Σ {1|n} diverges (p = 1)
> 얼마든지 멀리 갈 수 있다 || as far as you like
^ {1|3} + {1|4} > {1|2}, {1|5} + … + {1|8} > {1|2}. {1|2} 을 끝없이 더할 수 있어요. // {1|3} + {1|4} > {1|2} and {1|5} + … + {1|8} > {1|2}: you can add {1|2} forever.
? 한 권마다 내미는 길이가 {1|n^2} 이라면 얼마든지 멀리 갈 수 있을까요? // If the pieces were {1|n^2} instead, could you go as far as you like?
> p = 2 > 1 → 수렴 || p = 2 > 1 → it converges :: 갈 수 없다. 합은 약 1.64 // No: the sum is about 1.64
? Σ {1|n^2 + 3} 과 Σ {n|n^2 + 3} 은 각각 수렴할까요? // Do Σ {1|n^2 + 3} and Σ {n|n^2 + 3} converge?
> {1|n^2 + 3} < {1|n^2} → 수렴 || {1|n^2 + 3} < {1|n^2} → converges :: 비교 판정법 // Comparison test
> {n|n^2 + 3} ÷ {1|n} → 1 → 발산 || {n|n^2 + 3} ÷ {1|n} → 1 → diverges :: 극한 비교 // Limit comparison
! {1|n} → 0 이므로 합도 유한하다 :: 0으로 가는 것만으로는 모자란다. 충분히 빨리 가야 한다 // {1|n} → 0, so the sum is finite :: Going to 0 is not enough. It must go fast enough
* 항이 0으로 가도 발산할 수 있다. 얼마나 빠른지를 본다. // Terms can go to 0 and still diverge. Speed is what matters.
---
: 책을 책상 끝에 쌓아서 밖으로 내밀어 봐요. 맨 위의 책이 책상을 완전히 벗어날 수 있을까요? // Stack books at the edge of a desk. Can the top one be completely past the edge?
$ {1|2},   {1|4},   {1|6},   {1|8} :: 맨 위 책은 반, 그 아래는 4분의 1, 그다음은 6분의 1. 이렇게 조금씩 내밀면 무너지지 않아요. // The top book sticks out a half, the next a quarter, then a sixth. That way it does not fall.
$ {25|24} ≈ 1.04 :: 네 권을 더하면 1이 넘어요. 정말로 허공에 떠 있어요! // Four books add to more than 1. The top one really is over thin air!
? 내미는 길이는 점점 0에 가까워져요. 그럼 더 멀리 가는 데 한계가 있을까요? // Each push gets closer to 0. So is there a limit to how far it can go?
$ {1|3} + {1|4} > {1|2},    {1|5} + … + {1|8} > {1|2} :: 묶어 보세요. 두 개, 네 개, 여덟 개씩 묶으면 언제나 2분의 1이 넘어요. // Group them by two, four, eight. Every group is more than a half.
$ {1|2} + {1|2} + {1|2} + … = ∞ :: 2분의 1을 끝없이 더하니 한계가 없어요! 우주까지도 갈 수 있죠. // Halves added forever have no limit! You could reach outer space.
: 다만 아주 느려요. 책 두 권 길이만큼 나가려면 31권, 열 권 길이라면 2억 권이 넘게 필요해요. // Only very slowly. To reach two book lengths takes 31 books, and ten lengths more than two hundred million.
: 느리지만 끝없이. 조화급수의 매력이에요. 집에서 네 권으로 꼭 해 보세요! // Slow but endless: that is the charm of the harmonic series. Try it at home with four books!
# 앞으로, 뒤로, 앞으로 // Forward, back, forward
@ hist; 1:1; 2:0.5; 3:0.833; 4:0.583; 5:0.783; =0.693 :: n번째 움직임 뒤의 위치. 점선은 ln 2 // Position after each move. The dashed line is ln 2
k 5,2
~ 로봇이 앞으로 1 m, 뒤로 {1|2} m, 앞으로 {1|3} m, 뒤로 {1|4} m … 이렇게 끝없이 움직여요. // A robot moves 1 m forward, {1|2} m back, {1|3} m forward, {1|4} m back, and so on forever.
? 로봇은 어느 한 곳에 가까워질까요? 100번 움직인 뒤의 위치는 그곳에서 많아야 얼마나 떨어져 있을까요? // Does it settle at one place? After 100 moves, at most how far is it from there?
- 부호가 번갈아 나오고 크기가 0으로 줄어드는지 본다 // Check that signs alternate and sizes shrink to 0
- 오차는 다음 항의 크기보다 작다 // The error is less than the next term
> {1|n} 은 줄어들며 0으로 간다 → 수렴 || {1|n} decreases to 0 → converges :: 교대급수 판정법 // Alternating series test
> 오차 < {1|101} || error < {1|101} :: 1 cm보다 작다 // Less than 1 cm
^ 실제로 ln 2 ≈ 0.693 m에 가까워져요. // It settles at ln 2 ≈ 0.693 m.
? 1 − 1 + {1|2!} − {1|3!} + … 로 e^(−1)을 오차 0.001보다 작게 구하려면 어느 항까지 더하면 될까요? // Use 1 − 1 + {1|2!} − {1|3!} + … to find e^(−1) with error below 0.001. Where can you stop?
> {1|6!} ≈ 0.0014, {1|7!} ≈ 0.0002 :: 처음으로 0.001보다 작은 항의 앞까지 // Stop just before the first term under 0.001
> {1|6!} 까지 || up to {1|6!}
? 로봇이 실제로 움직인 거리를 모두 더하면 유한할까요? // Is the total distance the robot travels finite?
> 1 + {1|2} + {1|3} + … = ∞ :: 조건수렴: 부호가 있어야만 수렴한다 // Conditional convergence: only the signs save it
! 수렴하니까 움직인 거리도 유한하다 :: 위치는 모이지만 거리의 합은 끝없이 커진다 // It converges, so the distance is finite :: The position settles, but the distance grows forever
* 교대급수의 오차는 처음으로 버린 항보다 작다. // An alternating series is off by less than the first term you drop.
---
: 로봇이 앞으로 1미터, 뒤로 2분의 1, 앞으로 3분의 1. 왔다 갔다 하는데 결국 어디에 멈출까요? // A robot goes 1 metre forward, a half back, a third forward. Where does it end up?
$ 1 → 0.5 → 0.833 → 0.583 → 0.783 :: 위치를 적어 보면 큰 값과 작은 값이 번갈아 나오면서 폭이 줄어들어요. // The positions swing high and low, but the swings shrink.
? 멈추는 곳은 늘 어느 두 위치 사이에 있을까요? // Between which two positions must the final place lie?
: 바로 앞의 두 위치 사이예요. 앞으로 갔을 때는 지나쳤고, 뒤로 갔을 때는 모자라니까요. // Between the last two. Forward overshoots, backward falls short.
$ |S − S₁₀₀| < {1|101} :: 그래서 오차는 다음에 움직일 거리보다 작아요. 백 번 뒤에는 1센티미터도 안 돼요! // So the error is less than the next move. After a hundred moves, under a centimetre!
$ S = ln 2 ≈ 0.693 :: 멈추는 곳은 놀랍게도 로그 2예요. // The place turns out to be log 2.
$ 1 + {1|2} + {1|3} + … = ∞ :: 하지만 배터리를 조심하세요. 실제로 움직인 거리는 끝없이 커져요. // But watch the battery. The distance actually travelled grows without limit.
: 이렇게 부호 덕분에만 모이는 것을 조건수렴이라고 해요. 지그재그의 힘이죠. // Settling only thanks to the signs is called conditional convergence. That is the power of zigzag.
# 계산기는 어디까지 믿을 수 있을까? // Where can you trust the formula?
@ nl; -2; 2; 1; c-1; o1; s-1,1 :: Σ {x^n|n} 이 수렴하는 x. −1은 되고 1은 안 된다 // Where Σ {x^n|n} converges: −1 works, 1 does not
k 6,4,5
~ 계산기가 어떤 값을 급수 x + {x^2|2} + {x^3|3} + … 로 계산해요. x가 너무 크면 엉뚱한 답이 나와요. // A calculator uses the series x + {x^2|2} + {x^3|3} + …. If x is too large, the answer is nonsense.
? 이 급수가 수렴하는 x의 범위를 구하세요. // For which x does the series converge?
- 비판정법으로 반지름을 구한다 // Find the radius with the ratio test
- 양 끝은 따로 확인한다 // Check each endpoint separately
> |{x^(n + 1)|n + 1} × {n|x^n}| → |x| < 1 :: 수렴 반지름 1 // Radius 1
> x = 1: Σ {1|n} 발산 || x = 1: Σ {1|n} diverges :: 조화급수 // Harmonic series
> x = −1: Σ {(−1)^n|n} 수렴 || x = −1: Σ {(−1)^n|n} converges :: 교대급수 // Alternating series
> −1 ≤ x < 1
^ x = 2 이면 2, 2, {8|3}, 4, … 항이 커지기만 해요. // At x = 2 the terms 2, 2, {8|3}, 4, … only grow.
? Σ {n^2|2^n} 은 수렴할까요? // Does Σ {n^2|2^n} converge?
> {(n + 1)^2|2n^2} → {1|2} < 1 :: 수렴한다 // It converges
? Σ {(x − 2)^n|n × 3^n} 이 수렴하는 x의 범위를 구하세요. // For which x does Σ {(x − 2)^n|n × 3^n} converge?
> |x − 2| < 3 → −1 < x < 5
> x = 5: Σ {1|n} 발산, x = −1: 교대급수 수렴 || x = 5: Σ {1|n} diverges; x = −1: alternating, converges
> −1 ≤ x < 5
! |x| < 1 이 답이다 :: 비가 꼭 1이 되는 양 끝은 비판정법으로 알 수 없다. 따로 확인한다 // The answer is |x| < 1 :: At the ends the ratio is exactly 1 and the test says nothing. Check them
* 비판정법으로 안쪽을, 다른 판정법으로 양 끝을 정한다. // The ratio test settles the inside; other tests settle the ends.
---
: 계산기는 로그나 사인을 어떻게 알까요? 사실은 이런 끝없는 덧셈을 아주 빨리 하고 있어요. // How does a calculator know logs and sines? It is adding up endless sums like this, very fast.
? 그런데 x에 아무 수나 넣어도 괜찮을까요? // But is any x safe?
$ x = 2:   2, 2, 2.67, 4, 6.4, … :: 2를 넣으면 항이 점점 커져요. 더할수록 엉망이 되죠. // Put in 2 and the terms get bigger. The more you add, the worse it gets.
$ {다음 항|지금 항} → |x| || {next term|this term} → |x| :: 이웃한 항의 비를 보면 결국 등비급수처럼 움직여요. 비가 1보다 작으면 모여요. // Compare neighbours: in the end it behaves like a geometric series. A ratio below 1 settles.
$ −1 < x < 1 :: 그러니 이 안에서는 안심. 이것이 수렴 반지름이에요. // So inside here you are safe. That is the radius of convergence.
$ x = 1:  ✗,    x = −1:  ✓ :: 담장의 양 끝은 따로 봐야 해요. 1에서는 조화급수라 발산, 마이너스 1에서는 번갈아 나와서 수렴! // The two fence posts need separate checks. At 1 it is the harmonic series: no. At minus 1 it alternates: yes!
: 시험에서 가장 자주 잃는 점수가 양 끝 확인이에요. 안쪽을 구했으면 끝도 꼭 보세요. // Forgetting the endpoints is the most common way to lose marks. Always look at them.
: 어디까지 믿을 수 있는지 아는 것도 실력이에요. 공식도 사람도 마찬가지죠. // Knowing how far to trust something is a skill, for formulas and for people.
`;

  W.ap8 = `
# 계산기가 sin 0.5를 구하는 법 // How a calculator finds sin 0.5
@ gr; -4,4,-2.2,2.2; S1; P-0.1666667,0,1,0; p0.5,0.479; x-3; x3 :: y = sin x 와 y = x − {x^3|6}. 0 근처에서는 구별할 수 없다 // y = sin x and y = x − {x^3|6}: no difference near 0
k 1,3,5
~ 계산기 안에는 삼각형이 없어요. 더하기와 곱하기만으로 sin 0.5를 구해야 해요. // There are no triangles inside a calculator. It must find sin 0.5 with only adding and multiplying.
? 5차 테일러 다항식으로 sin 0.5를 구하고, 오차가 얼마보다 작은지 말하세요. // Find sin 0.5 with the degree 5 Taylor polynomial, and give a bound for the error.
- sin x의 급수를 세 항까지 쓴다 // Use three terms of the series for sin x
- 교대급수이므로 다음 항이 오차의 한계이다 // It alternates, so the next term bounds the error
> sin x ≈ x − {x^3|3!} + {x^5|5!}
> 0.5 − 0.020833 + 0.000260 = 0.479427
> 오차 < {0.5^7|7!} ≈ 0.0000016 || error < {0.5^7|7!} ≈ 0.0000016
^ 참값은 0.4794255… 여섯째 자리에서야 달라져요. // The true value is 0.4794255…, different only in the sixth place.
? 2차 테일러 다항식으로 e^0.1 을 어림하세요. // Estimate e^0.1 with the degree 2 Taylor polynomial.
> 1 + 0.1 + {0.01|2} = 1.105 :: 참값은 약 1.10517 // The true value is about 1.10517
? 공식으로 적분할 수 없는 ∫[0, 1] e^(−x^2) dx 를 네 항으로 어림하세요. // Estimate ∫[0, 1] e^(−x^2) dx, which has no formula, using four terms.
> e^(−x^2) = 1 − x^2 + {x^4|2} − {x^6|6} + … :: e^x 의 급수에 −x^2 을 넣는다 // Put −x^2 into the series for e^x
> 1 − {1|3} + {1|10} − {1|42} ≈ 0.743 :: 오차 < {1|216} // Error < {1|216}
! 0.5를 도(°)로 넣는다 :: 급수의 x는 라디안이다 // Use 0.5 in degrees :: The x in the series is in radians
* 어려운 함수는 가까운 곳에서 다항식이 흉내 낸다. // Near a point, a polynomial can imitate a hard function.
---
: 계산기에 sin 0.5를 누르면 바로 답이 나와요. 그런데 계산기는 더하기와 곱하기밖에 못 해요. 어떻게 알았을까요? // Press sin 0.5 and the answer appears. But a calculator can only add and multiply. How does it know?
$ sin x ≈ x :: 0 근처에서 사인은 거의 직선이에요. 0.5라고 하면 조금 크죠. // Near 0, sine is almost a straight line. But 0.5 is a little too big.
? 조금 구부러진 것까지 흉내 내려면 무엇을 더 넣으면 될까요? // What should we add to copy the bend?
$ x − {x^3|6} + {x^5|120} :: 3차, 5차 항을 넣을 때마다 점점 더 오래 딱 붙어 있어요. // With each new power it hugs the curve for longer.
$ 0.5 − 0.020833 + 0.000260 = 0.479427 :: 세 항만 더했는데 벌써 여섯 자리 가까이 맞아요! // Three terms and we already have nearly six correct digits!
$ {0.5^7|5040} ≈ 0.0000016 :: 얼마나 틀렸는지도 알아요. 버린 첫 항보다 작거든요. // We even know how wrong it is: less than the first term we dropped.
: 답만 말하는 것보다, 얼마나 정확한지까지 말하는 것이 진짜 과학이에요. // Giving an answer is good. Saying how accurate it is makes it science.
$ ∫ e^(−x^2) dx :: 공식이 없는 적분도 다항식으로 바꾸면 술술 풀려요. 종 모양 그래프의 넓이가 바로 이렇게 나온답니다. // Even an integral with no formula becomes easy. The areas under the bell curve come from this.
# 수평선 너머로 얼마나 내려갈까? // How far does the Earth curve away?
@ erato2 :: 똑바로 d만큼 가면 땅은 아래로 휘어진다 (휘어짐은 크게 그림) // Go straight for d and the ground bends away below (bend exaggerated)
k 4,3,2
~ 반지름 R = 6370 km인 지구에서 거리 d만큼 떨어진 곳은 눈앞의 수평면보다 R(1 − cos {d|R}) 만큼 아래에 있어요. // On an Earth of radius R = 6370 km, a place at distance d lies R(1 − cos {d|R}) below your level line.
? cos의 급수로 간단한 식을 만들고, 10 km 떨어진 곳은 몇 m 아래인지 구하세요. // Use the series for cos to get a simple formula, and find the drop at 10 km in metres.
- {d|R} 은 아주 작다 // {d|R} is tiny
- cos x ≈ 1 − {x^2|2} 를 쓴다 // Use cos x ≈ 1 − {x^2|2}
> R(1 − (1 − {d^2|2R^2})) = {d^2|2R} :: x 자리에 {d|R} 을 넣는다 // Put {d|R} in for x
> {10^2|2 × 6370} ≈ 0.00785 (km) ≈ 7.8 (m)
^ 계산기로 cos을 쓰면 1에 너무 가까워 오히려 정확하지 않아요. // Using cos on a calculator is less accurate, because it is too close to 1.
? 100 km 떨어진 산은 얼마나 아래로 내려가 보일까요? // How far below is a mountain 100 km away?
> 거리가 10배 → 100배: 약 785 m || 10 times as far → 100 times: about 785 m :: d^2 에 비례한다 // It goes with d^2
? 급수로 lim (x→0) {e^x − 1 − x|x^2} 을 구하세요. // Use a series to find lim (x→0) {e^x − 1 − x|x^2}.
> e^x − 1 − x = {x^2|2} + {x^3|6} + …
> {1|2} + {x|6} + … → {1|2}
! cos {d|R} ≈ 1 이니 내려가지 않는다 :: 1에서 아주 조금 모자란 {x^2|2} 가 R배로 커진다 // cos {d|R} ≈ 1, so no drop :: The tiny shortfall {x^2|2} is multiplied by R
* 아는 급수에 바꿔 넣으면 새 공식이 나온다. // Substitute into a series you know and a new formula appears.
---
: 바다에서 멀어지는 배를 보면 아래쪽부터 사라져요. 지구가 둥글어서 아래로 휘어지기 때문이죠. 얼마나 휠까요? // Watch a ship sail away and its hull vanishes first, because the Earth bends down. By how much?
$ R(1 − cos {d|R}) :: 정확한 식은 이거예요. 그런데 계산기에 넣으면 코사인이 0.99999877. 자릿수가 모자라요. // This is exact. But a calculator shows the cosine as 0.99999877 and runs out of digits.
? 코사인이 1에서 아주 조금 모자란 만큼만 알 수 있다면 좋겠죠? // If only we could get just the tiny amount below 1.
$ cos x = 1 − {x^2|2} + {x^4|24} − … :: 테일러 급수가 바로 그걸 보여 줘요. 모자란 양은 2분의 x 제곱! // The Taylor series shows exactly that: the shortfall is x squared over 2!
$ {d^2|2R} :: 넣어서 정리하면 이렇게 간단해져요. // Put it in and it becomes this simple.
$ 10 km → 7.8 m,    100 km → 785 m :: 10킬로미터 앞은 8미터쯤, 100킬로미터 앞은 거의 800미터나 아래예요. // 10 kilometres away, about 8 metres. 100 kilometres away, nearly 800!
: 그래서 긴 다리의 기둥은 위쪽이 아래쪽보다 조금 더 벌어져 있어요. 지구가 둥근 것까지 계산한 거죠. // That is why the towers of long bridges are slightly farther apart at the top. Engineers allow for the round Earth.
: 급수는 어려운 식에서 꼭 필요한 부분만 꺼내 주는 체와 같아요. // A series is a sieve that lets only the important part through.
# 계기판 세 개로 앞날을 예측하기 // Predicting from three dials
@ gr; -0.6,1.9,-1,4; P-2,3,2; P3,2; p0,2; x1; y2 :: 직선은 1차, 곡선은 2차 어림. 구부러짐까지 맞추면 더 오래 맞는다 // The line is degree 1, the curve degree 2. Matching the bend stays true for longer
k 2,1,5
~ 로봇의 지금 위치는 f(0) = 2 m, 속도는 f′(0) = 3 m/s, 가속도는 f″(0) = −4 m/s^2 이에요. 앞으로의 식은 몰라요. // A robot is at f(0) = 2 m with velocity f′(0) = 3 m/s and acceleration f″(0) = −4 m/s^2. Its formula is unknown.
? 2차 테일러 다항식으로 0.1초 뒤의 위치를 예측하고, |f‴| ≤ 6 일 때 오차의 한계를 구하세요. // Predict the position after 0.1 s with the degree 2 Taylor polynomial, and bound the error if |f‴| ≤ 6.
- 계수는 {f^(n)(0)|n!} 이다 // The coefficients are {f^(n)(0)|n!}
- 라그랑주 오차 한계를 쓴다 // Use the Lagrange error bound
> P(x) = 2 + 3x − {4|2}x^2 = 2 + 3x − 2x^2
> P(0.1) = 2 + 0.3 − 0.02 = 2.28 (m)
> 오차 ≤ {6|3!} × 0.1^3 = 0.001 (m) || error ≤ {6|3!} × 0.1^3 = 0.001 (m) :: 1 mm
^ P(0) = 2, P′(0) = 3, P″(0) = −4. 세 계기판이 모두 맞아요. // P(0) = 2, P′(0) = 3, P″(0) = −4: all three dials agree.
? x = 1 을 중심으로 한 2차 다항식으로 ln 1.2 를 어림하세요. // Estimate ln 1.2 with the degree 2 polynomial centred at 1.
> f(1) = 0, f′(1) = 1, f″(1) = −1
> 0.2 − {0.04|2} = 0.18 :: 참값은 약 0.1823 // The true value is about 0.1823
? f(x) = x^2 e^x 일 때 f의 5계도함수의 0에서의 값을 미분하지 않고 구하세요. // For f(x) = x^2 e^x, find the fifth derivative at 0 without differentiating.
> x^5 의 계수: {1|3!} || the coefficient of x^5: {1|3!} :: x^2 × {x^3|3!}
> 5! × {1|6} = 20 :: 계수 × n! // Coefficient × n!
! P(x) = 2 + 3x − 4x^2 :: x^2 의 계수는 f″(0)을 2!로 나눈 −2이다 // P(x) = 2 + 3x − 4x^2 :: The coefficient of x^2 is f″(0) divided by 2!, that is −2
* 한 점에서의 값, 기울기, 구부러짐을 알면 가까운 앞날을 안다. // Know the value, slope and bend at one point, and you know the near future.
---
: 눈을 가린 채 로봇을 조종한다고 상상해 보세요. 보이는 건 계기판 세 개뿐. 위치, 속도, 가속도예요. // Imagine steering a robot blindfolded with only three dials: position, velocity, acceleration.
? 0.1초 뒤에 로봇은 어디에 있을까요? // Where will it be in 0.1 seconds?
$ 2 + 3 × 0.1 = 2.3 :: 속도만 보면 2.3미터. 하지만 가속도가 마이너스니까 조금 덜 갔겠죠. // From the velocity alone, 2.3 metres. But the acceleration is negative, so a bit less.
$ 2 + 3x − 2x^2 :: 가속도 마이너스 4를 2로 나눠서 x 제곱에 붙여요. 왜 2로 나눌까요? // Divide the acceleration, minus 4, by 2 and attach it to x squared. Why by 2?
$ (−2x^2)″ = −4 :: 두 번 미분하면 2가 튀어나오거든요. 미리 나누어 둬야 계기판과 딱 맞아요. // Because differentiating twice brings out a 2. Divide beforehand and the dials match.
$ P(0.1) = 2.28 :: 그래서 2.28미터. // So 2.28 metres.
$ {6|3!} × 0.001 = 0.001 :: 다음 계기판이 6을 넘지 않는다면 틀려 봐야 1밀리미터예요! // If the next dial never passes 6, we are off by at most a millimetre!
: 자동차의 자동 운전도 이렇게 짧은 앞날을 끊임없이 예측해요. 작은 한 점에 앞날이 숨어 있는 거죠. // Self-driving cars constantly predict the near future this way. The future hides in a single point.
`;
})(typeof window !== 'undefined' ? window : globalThis);
