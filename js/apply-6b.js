/* 고3 응용 카드 (h3u5~h3u9). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.h3u5 = `
# 식어 가는 커피 // Coffee cooling down
@ gr; -3,34,-9,102; J0,34|E0.904837,20,70; Y20; p0,90; p6.93,55; y20; y55; y90; x6.93 :: 가로는 시간(분), 세로는 온도(°C). 점선은 방의 온도 // Across: minutes. Up: temperature (°C). The dashed line is room temperature
k 1,4
~ 20°C인 방에 90°C인 커피를 두었어요. t분 뒤의 온도는 T = 20 + 70e^(−0.1t) (°C)예요. // Coffee at 90°C stands in a 20°C room. After t minutes its temperature is T = 20 + 70e^(−0.1t) (°C).
? 처음 순간과 10분 뒤에 커피는 1분에 몇 °C씩 식고 있을까요? // How fast is it cooling, in °C per minute, at the start and after 10 minutes?
- 온도를 시간으로 미분한다 // Differentiate the temperature with respect to time
- t = 0 과 t = 10 을 넣는다 // Put in t = 0 and t = 10
> T′ = 70 × (−0.1)e^(−0.1t) = −7e^(−0.1t) :: 합성함수의 미분 // The chain rule
> T′(0) = −7 :: 1분에 7°C씩 식는다 // Cooling 7°C per minute
> T′(10) = −{7|e} ≈ −2.6 :: 훨씬 천천히 식는다 // Much more slowly
^ T′ = −0.1(T − 20). 방과의 온도 차이에 비례해요. // T′ = −0.1(T − 20): proportional to the difference from the room.
? 55°C가 되면 마시기 좋아요. 몇 분을 기다려야 할까요? (ln 2 ≈ 0.693) // It is good to drink at 55°C. How long must you wait? (ln 2 ≈ 0.693)
> 70e^(−0.1t) = 35 → e^(−0.1t) = {1|2}
> t = 10 ln 2 ≈ 6.9 :: 약 7분 // About 7 minutes
? 약을 먹고 t시간 뒤의 혈액 속 농도가 C = te^(−t/2) 예요. 농도가 가장 높은 때와, 줄어드는 빠르기가 가장 큰 때를 구하세요. // The concentration of a medicine after t hours is C = te^(−t/2). When is it highest, and when is it falling fastest?
> C′ = (1 − {t|2})e^(−t/2) = 0 → t = 2 :: 곱의 미분. +에서 −로 바뀐다 // Product rule; the sign goes + to −
> C″ = ({t|4} − 1)e^(−t/2) = 0 → t = 4 :: 변곡점 // The inflection point
! 7분에 35°C 식었으니 14분이면 방 온도가 된다 :: 갈수록 천천히 식는다. 14분에는 약 37°C이다 // 35°C in 7 minutes, so 14 minutes to reach room temperature :: It slows down. At 14 minutes it is about 37°C
* e^x 을 미분하면 자기 자신에 비례한다. // The derivative of e^x is proportional to itself.
---
: 뜨거운 커피는 처음에는 빨리 식고, 미지근해지면 천천히 식어요. 얼마나 빨리 식는지를 미분으로 알아봅시다. // Hot coffee cools quickly at first, then slowly. Let's use a derivative to see how quickly.
$ T = 20 + 70e^(−0.1t) :: 방은 20도, 커피는 방보다 70도 높게 시작했어요. 이 70도가 점점 사라지는 거예요. // The room is 20 degrees and the coffee starts 70 above it. That 70 fades away.
? e의 지수함수를 미분하면 무엇이 될까요? // What is the derivative of an exponential with base e?
$ (e^(−0.1t))′ = −0.1e^(−0.1t) :: 자기 자신이 그대로 나오고, 지수를 미분한 마이너스 0.1만 앞에 붙어요. // Itself again, with the derivative of the exponent, minus 0.1, in front.
$ T′(0) = −7 :: 처음에는 1분에 7도씩 뚝뚝 떨어져요. // At the start it drops 7 degrees a minute.
$ T′(10) = −{7|e} ≈ −2.6 :: 10분 뒤에는 2.6도씩. 식는 속도도 함께 식어 버렸네요! // After 10 minutes, 2.6 a minute. The cooling itself has cooled!
$ t = 10 ln 2 ≈ 6.9 :: 차이가 절반인 35도가 되는 데는 약 7분. 또 7분이 지나면 다시 절반, 17.5도 차이가 돼요. // It takes about 7 minutes for the difference to halve to 35. Another 7 and it halves again.
: 형사들은 이 식으로 사건이 일어난 시각을 알아내기도 해요. 온도는 시계이기도 하답니다. // Detectives use this formula to find when something happened. Temperature is a clock too.
# 밀물이 가장 빠르게 들어오는 때 // When the tide rises fastest
@ gr; -1,13,-1.6,10; J0,12.5|S3,0.5235988,5; Y5; p0,5; p3,8; p9,2; x3; x6; x9; x12; y2; y5; y8 :: 가로는 시간, 세로는 물 깊이(m) // Across: hours. Up: depth of water (m)
k 2,4,3
~ 항구의 물 깊이는 t시간 뒤에 h = 5 + 3 sin {πt|6} (m)예요. // The depth of water in a harbour after t hours is h = 5 + 3 sin {πt|6} (m).
? 물이 가장 빠르게 깊어지는 때는 언제이고, 그때의 빠르기는 1시간에 몇 m일까요? // When does the water rise fastest, and how fast in metres per hour?
- 깊이를 미분한다 // Differentiate the depth
- 코사인이 가장 큰 때를 찾는다 // Find when the cosine is greatest
> h′ = 3 cos {πt|6} × {π|6} = {π|2} cos {πt|6} :: 합성함수의 미분 // The chain rule
> cos의 최댓값은 1 → t = 0, 12 || the greatest cos is 1 → t = 0, 12
> {π|2} ≈ 1.57 :: 1시간에 약 1.57 m // About 1.57 m per hour
^ 깊이가 가운데인 5 m일 때 가장 빠르고, 가장 깊은 8 m에서는 0이에요. // It is fastest at the middle depth, 5 m, and zero at the deepest, 8 m.
? 2시간 뒤에는 물이 1시간에 몇 m씩 깊어지고 있을까요? // How fast is it rising after 2 hours?
> {π|2} cos {π|3} = {π|4} ≈ 0.79 (m)
? 폭 10 cm인 판 세 장을 이어 물받이를 만들어요. 양옆을 바깥으로 θ만큼 기울이면 단면의 넓이는 100 sin θ(1 + cos θ) (θ는 옆판과 수평의 각)이에요. 물이 가장 많이 흐르는 θ는 얼마일까요? // A gutter is made of three 10 cm strips. With the sides at angle θ to the horizontal, the cross-section is 100 sin θ(1 + cos θ). Which θ carries the most water?
> S′ = 100(cos θ + cos^2 θ − sin^2 θ) = 100(2cos^2 θ + cos θ − 1) :: 곱의 미분 // Product rule
> (2cos θ − 1)(cos θ + 1) = 0 → cos θ = {1|2}
> θ = 60° → 75√(3) ≈ 130 (cm^2)
! 물이 가장 깊을 때 가장 빠르게 들어온다 :: 꼭대기에서는 기울기가 0이다. 잠깐 멈춘 순간이다 // It rises fastest when it is deepest :: At the top the slope is 0. It has stopped for a moment
* sin을 미분하면 cos: 가운데에서 가장 빠르고 끝에서 멈춘다. // The derivative of sin is cos: fastest in the middle, still at the ends.
---
: 바닷가에서 놀다 보면 물이 어느새 발밑까지 차오르죠? 밀물은 늘 같은 빠르기로 들어올까요? // At the beach the water suddenly reaches your feet. Does the tide always come in at the same speed?
$ h = 5 + 3 sin {πt|6} :: 깊이는 2미터와 8미터 사이를 사인 곡선으로 오르내려요. // The depth swings between 2 and 8 metres along a sine curve.
? 그래프에서 가장 가파른 곳은 어디일까요? 꼭대기일까요, 가운데일까요? // Where is the graph steepest? At the top or in the middle?
$ (sin x)′ = cos x :: 사인을 미분하면 코사인. 사인이 0일 때 코사인은 1이에요. // Differentiate sine and you get cosine. When sine is 0, cosine is 1.
$ h′ = {π|2} cos {πt|6} :: 안쪽을 미분한 6분의 파이를 곱하는 것, 잊지 마세요. // Do not forget to multiply by pi over 6, the derivative of the inside.
$ t = 0:  1.57,    t = 3:  0 :: 그래서 깊이가 딱 중간일 때 가장 빨라요. 1시간에 1.5미터가 넘으니 정말 조심해야 해요! // So it is fastest at the middle depth: over 1.5 metres an hour. Be careful!
: 그네도 똑같아요. 맨 아래를 지날 때 가장 빠르고, 맨 위에서는 잠깐 멈추죠. // A swing is the same: fastest at the bottom, still for a moment at the top.
: 되풀이되는 움직임의 속도는 또 하나의 물결. 사인과 코사인은 이렇게 서로 손을 잡고 있어요. // The speed of a repeating motion is another wave. Sine and cosine go hand in hand.
# 소문이 가장 빠르게 퍼지는 순간 // When a rumour spreads fastest
@ logi; 1000; 99; 1; 10; 4.6 :: 가로는 시간, 세로는 소문을 아는 학생 수 // Across: time. Up: students who know
k 6,3,5
~ 학생 1000명인 학교에서 소문을 아는 학생 수는 t시간 뒤에 N = {1000|1 + 99e^(−t)} 이에요. // In a school of 1000, the number who know a rumour after t hours is N = {1000|1 + 99e^(−t)}.
? 처음에 소문을 안 학생은 몇 명이고, 소문이 가장 빠르게 퍼지는 때는 언제일까요? (ln 99 ≈ 4.6) // How many knew it at first, and when does it spread fastest? (ln 99 ≈ 4.6)
- 가장 빠른 때는 기울기가 가장 큰 변곡점이다 // Fastest means the steepest point: the inflection point
- N′을 N으로 나타내면 쉽다 // It is easier to write N′ in terms of N
> N(0) = {1000|100} = 10 :: 10명 // 10 students
> N′ = {1000 × 99e^(−t)|(1 + 99e^(−t))^2} = {N(1000 − N)|1000} :: 몫의 미분 // The quotient rule
> N = 500 일 때 N′이 가장 크다 || N′ is greatest at N = 500 :: N에 대한 이차식의 꼭짓점 // The vertex of a quadratic in N
> 99e^(−t) = 1 → t = ln 99 ≈ 4.6 :: 약 4.6시간 뒤 // After about 4.6 hours
^ 그때 N′ = 250, 1시간에 250명꼴로 퍼져요. // Then N′ = 250: about 250 new students an hour.
? 원 x^2 + y^2 = 25 모양의 트랙을 돌던 차가 점 (3, 4)에서 미끄러졌어요. 차가 나아가는 방향의 기울기는 얼마일까요? // A car on the circular track x^2 + y^2 = 25 skids at (3, 4). What is the slope of its path?
> 2x + 2y × y′ = 0 → y′ = −{x|y} :: 음함수의 미분 // Implicit differentiation
> −{3|4}
? 물건 x개를 만들 때 한 개에 드는 돈이 {x^2 + 100|x} 달러예요. 한 개에 드는 돈이 가장 적은 x는 얼마일까요? // The cost per item when making x items is {x^2 + 100|x} dollars. Which x makes it least?
> {2x × x − (x^2 + 100)|x^2} = {x^2 − 100|x^2} = 0 :: 몫의 미분 // The quotient rule
> x = 10 → 20 :: 한 개에 20달러 // $20 each
! 아는 사람이 많을수록 더 빠르게 퍼진다 :: 절반이 넘으면 들려줄 사람이 줄어들어 느려진다 // The more who know, the faster it spreads :: After half, fewer people are left to tell, so it slows
* 변곡점은 변화가 가장 빠른(또는 느린) 순간이다. // An inflection point is where the change is fastest (or slowest).
---
: 비밀이라며 한 명에게만 말했는데 오후가 되니 온 학교가 알아요. 소문은 어떻게 퍼질까요? // You told only one friend a secret, and by afternoon the whole school knows. How does a rumour spread?
$ 10 → … → 1000 :: 처음에는 열 명. 마지막에는 천 명. 그 사이의 모양이 S자예요. // It starts with ten and ends with a thousand. In between, the graph is shaped like an S.
? 언제 가장 빠르게 퍼질까요? 처음, 가운데, 아니면 끝? // When is it fastest? At the beginning, the middle, or the end?
$ N(1000 − N) :: 소문은 아는 사람이 모르는 사람을 만날 때 퍼져요. 그래서 빠르기는 두 수의 곱에 비례해요. // It spreads when someone who knows meets someone who does not. So the speed goes like the product.
$ 10 × 990,    500 × 500,    990 × 10 :: 처음에는 말할 사람이 적고, 끝에는 들을 사람이 적어요. 반반일 때 곱이 가장 크죠! // At first there are few tellers, at the end few listeners. The product is greatest at half and half!
$ t = ln 99 ≈ 4.6 :: 500명이 되는 때는 약 4.6시간 뒤. 여기가 변곡점이에요. // That is 500 students, after about 4.6 hours. This is the inflection point.
: 변곡점까지는 점점 빨라지고, 지나면 점점 느려져요. 그래프가 휘는 방향이 바뀌는 곳이죠. // Before it the spread speeds up, after it slows down. The curve changes the way it bends.
: 전염병도 새로 나온 휴대폰도 이 S자를 따라요. 변곡점이 지났는지를 보면 앞날을 알 수 있어요. // Epidemics and new phones follow the same S. Knowing whether the inflection has passed tells you the future.
`;

  W.h3u6 = `
# 둥근 그릇에 담긴 물 // Water in a rounded bowl
@ gr; -9,9,-1.2,11.6; =; J-6.3246,6.3246|P0.25,0,0; G-6.3246,10,6.3246,10; y10 :: 그릇의 세로 단면 (단위 cm). 높이 x에서 수면은 반지름 2√(x)인 원 // The bowl from the side (cm). At height x the surface is a circle of radius 2√(x)
k 5,1
~ 그릇에 물을 x cm 깊이로 채우면 수면은 반지름이 2√(x) cm인 원이 돼요. 그릇의 깊이는 10 cm예요. // When a bowl is filled to a depth of x cm, the surface is a circle of radius 2√(x) cm. The bowl is 10 cm deep.
? 그릇에는 물이 몇 cm^3 들어갈까요? // How many cm^3 of water does the bowl hold?
- 높이 x에서 자른 단면의 넓이를 구한다 // Find the area of the slice at height x
- 바닥부터 위까지 적분한다 // Integrate from the bottom to the top
> S(x) = π(2√(x))^2 = 4πx
> V = ∫[0, 10] 4πx dx = [2πx^2] (0 → 10)
> = 200π ≈ 628 (cm^3)
^ 같은 반지름의 원기둥 40π × 10 = 400π 의 꼭 절반이에요. // Exactly half of the cylinder 40π × 10 = 400π.
? 물을 절반만 담으려면 몇 cm 깊이까지 부어야 할까요? // To what depth should you pour for half the volume?
> 2πh^2 = 100π → h^2 = 50
> h = 5√(2) ≈ 7.07 (cm) :: 5 cm가 아니다 // Not 5 cm
? 곡선 y = √(sin x) (0 ≤ x ≤ π)와 x축 사이를 밑면으로 하고, x축에 수직으로 자른 단면이 모두 정사각형인 조각의 부피는 얼마일까요? // A sculpture stands on the region between y = √(sin x) (0 ≤ x ≤ π) and the x-axis. Every slice perpendicular to the x-axis is a square. What is its volume?
> S(x) = (√(sin x))^2 = sin x
> ∫[0, π] sin x dx = [−cos x] (0 → π) = 2
! 깊이가 절반이면 물도 절반이다 :: 위로 갈수록 넓어지므로 절반 깊이에는 {1|4} 만 들어 있다 // Half the depth is half the water :: It widens upwards, so half the depth holds only {1|4}
* 부피는 얇은 단면을 모두 더한 것이다. // Volume is the sum of all the thin slices.
---
: 수프 그릇에 수프가 얼마나 들어갈까요? 원기둥도 아니고 원뿔도 아니라서 공식이 없어요. // How much soup does a bowl hold? It is neither a cylinder nor a cone, so there is no ready formula.
? 공식이 없는 모양의 부피, 어떻게 구하면 좋을까요? // How do we find the volume of a shape with no formula?
: 아주 얇게 썰어요! 오이를 썰 듯이요. 한 장 한 장은 납작한 동전이라서 넓이 곱하기 두께예요. // Slice it very thin, like a cucumber! Each slice is a flat coin: area times thickness.
$ S(x) = π × (2√(x))^2 = 4πx :: 높이 x에 있는 동전의 넓이는 4파이 x. 위로 갈수록 커지네요. // The coin at height x has area 4 pi x. It grows as you go up.
$ ∫[0, 10] 4πx dx :: 이 동전들을 바닥부터 10센티미터까지 쌓아 올리라는 뜻이 적분이에요. // The integral says: pile these coins up from the bottom to 10 centimetres.
$ 2π × 100 = 200π ≈ 628 :: 약 628세제곱센티미터. 우유 세 컵쯤 들어가겠네요. // About 628 cubic centimetres, nearly three cups.
$ 2π × 25 = 50π :: 놀라운 사실! 절반인 5센티미터까지만 채우면 4분의 1밖에 안 담겨요. 위쪽이 훨씬 넓으니까요. // A surprise! Filled halfway, to 5 centimetres, it holds only a quarter, because the top is so much wider.
: 식당에서 그릇이 거의 찬 것처럼 보여도 속지 마세요. 마지막 1센티미터에 가장 많이 들어간답니다. // Do not be fooled in a restaurant by a bowl that looks nearly full. The last centimetre holds the most.
# 새어 나온 기름은 모두 얼마? // How much oil leaked out?
@ gr; -1.2,13,-2.5,23; D0,10|E0.8187308,0,20; J0,13|E0.8187308,0,20; x10; y20 :: 가로는 시간(분), 세로는 1분에 새는 양(L). 색칠한 넓이가 새어 나온 양 // Across: minutes. Up: leak rate (L per minute). The shaded area is the oil lost
k 2,3
~ 통에 구멍이 나서 t분 뒤에는 1분에 20e^(−0.2t) L의 빠르기로 기름이 새요. 통이 비어 갈수록 천천히 새는 거예요. // A tank leaks oil at 20e^(−0.2t) L per minute at time t, slowing as it empties.
? 처음 10분 동안 새어 나온 기름은 몇 L일까요? (e^(−2) ≈ 0.135) // How many litres leak in the first 10 minutes? (e^(−2) ≈ 0.135)
- 새는 빠르기를 시간으로 적분한다 // Integrate the rate over time
- 지수를 u로 치환한다 // Substitute u for the exponent
> u = −0.2t, dt = −5 du
> ∫[0, 10] 20e^(−0.2t) dt = [−100e^(−0.2t)] (0 → 10) :: 20 × (−5) = −100
> = 100(1 − e^(−2)) ≈ 86.5 (L)
^ 아주 오래 두면 100 L에 가까워져요. 통에 있던 기름이 100 L였던 거예요. // In the long run it approaches 100 L: that is how much was in the tank.
? 수도에서 t분 때 1분에 {t|t^2 + 1} L의 빠르기로 물이 나와요. 3분 동안 나온 물은 얼마일까요? // A tap runs at {t|t^2 + 1} L per minute. How much comes out in 3 minutes?
> u = t^2 + 1, du = 2t dt
> {1|2}∫[1, 10] {1|u} du = {1|2} ln 10 ≈ 1.15 (L) :: 적분 구간도 함께 바꾼다 // Change the limits too
? 몸에서 1시간에 te^(−t) mg의 빠르기로 약이 흡수돼요. 처음 2시간 동안 흡수된 양은 얼마일까요? // A medicine is absorbed at te^(−t) mg per hour. How much is absorbed in the first 2 hours?
> ∫[0, 2] te^(−t) dt = [−te^(−t)] (0 → 2) + ∫[0, 2] e^(−t) dt :: 부분적분: t는 미분하고 e^(−t)는 적분한다 // By parts: differentiate t, integrate e^(−t)
> = −2e^(−2) + 1 − e^(−2) = 1 − 3e^(−2) ≈ 0.59 (mg)
! 20 × 10 = 200 L :: 빠르기가 계속 줄어든다. 넓이를 적분으로 구해야 한다 // 20 × 10 = 200 L :: The rate keeps falling. Integrate to get the area
* 빠르기를 적분하면 전체 양이 된다. // Integrate a rate and you get the total amount.
---
: 기름통에 구멍이 났어요! 처음에는 콸콸, 나중에는 졸졸. 모두 얼마나 샜을까요? // The tank has a hole! It gushes at first, then trickles. How much was lost in all?
$ 20e^(−0.2t) :: 처음에는 1분에 20리터, 점점 줄어들어요. // 20 litres a minute at first, then less and less.
? 빠르기가 늘 20이라면 10분에 200리터겠죠. 진짜는 그보다 많을까요, 적을까요? // At a steady 20 it would be 200 litres in 10 minutes. Is the truth more or less?
: 훨씬 적겠죠. 그래프 아래의 넓이가 새어 나온 양이에요. 1분에 몇 리터 곱하기 몇 분이니까요. // Much less. The area under the graph is the oil lost: litres per minute times minutes.
$ u = −0.2t :: 지수가 복잡하면 u라는 새 이름을 붙여요. 이것이 치환적분. // If the exponent is messy, give it a new name, u. That is substitution.
$ [−100e^(−0.2t)]:   −13.5 + 100 = 86.5 :: 끝 값에서 처음 값을 빼면 86.5리터. // The end value minus the start value: 86.5 litres.
$ (te^(−t))   →   t ↓,   e^(−t) ↓ :: 곱으로 되어 있어 치환이 안 될 때는 부분적분이에요. 미분하면 간단해지는 것을 미분하세요. // For a product where substitution fails, use parts. Differentiate the factor that gets simpler.
: 전기도, 물도, 걸음도. 빠르기만 알면 적분이 모두 더해 줘요. // Electricity, water, steps: give integration the rate and it adds everything up.
# 전기의 세기는 평균 얼마일까? // The average of a wave
@ gr; -0.4,3.7,-1.5,12; D0,3.1416|S10,1; J0,3.1416|S10,1; Y6.366; y10; x3.14; p0.69,6.366; p2.452,6.366 :: 색칠한 넓이와 점선 아래 직사각형의 넓이가 같다 // The shaded area equals the rectangle under the dashed line
k 4,1,5
~ 어떤 충전기에서 나오는 전압은 반 주기 동안 y = 10 sin x (0 ≤ x ≤ π)로 변해요. 오르내리는 전압의 평균이 궁금해요. // The voltage from a charger over half a cycle is y = 10 sin x (0 ≤ x ≤ π). It rises and falls, and we want its average.
? 구간을 n등분해 잰 값의 평균을 구하고 n → ∞ 로 보내면 얼마가 될까요? // Take n equally spaced readings, average them, and let n → ∞. What do you get?
- 평균을 시그마로 쓴다 // Write the average with sigma
- 정적분으로 바꾼다 // Turn it into an integral
> {1|n} Σ (k=1 → n) 10 sin {kπ|n} :: n번 잰 값의 평균 // The mean of n readings
> → {1|π}∫[0, π] 10 sin x dx :: {π|n} 가 dx, {kπ|n} 가 x가 된다 // {π|n} becomes dx and {kπ|n} becomes x
> = {10|π}[−cos x] (0 → π) = {20|π} ≈ 6.37
^ n = 2 이면 평균 5, n = 4 이면 약 6.04. 점점 6.37에 다가가요. // With n = 2 the mean is 5, with n = 4 about 6.04, heading to 6.37.
? lim (n→∞) ({1|n + 1} + {1|n + 2} + … + {1|2n}) 의 값은 얼마일까요? // What is lim (n→∞) ({1|n + 1} + {1|n + 2} + … + {1|2n})?
> {1|n} Σ (k=1 → n) {1|1 + k/n} → ∫[0, 1] {1|1 + x} dx :: {1|n} 을 밖으로 꺼낸다 // Take out {1|n}
> = ln 2
? 두 곡선 y = sin x 와 y = cos x 로 둘러싸인 물결무늬 한 조각의 넓이는 얼마일까요? // What is the area of one piece of the pattern between y = sin x and y = cos x?
> sin x = cos x → x = {π|4}, {5π|4}
> ∫[π/4, 5π/4] (sin x − cos x) dx = [−cos x − sin x] (π/4 → 5π/4) = 2√(2)
! 최댓값이 10이니 평균은 5이다 :: 꼭대기 근처에 오래 머물러 평균이 5보다 크다 // The top is 10, so the average is 5 :: It lingers near the top, so the average is more than 5
* 함수의 평균 = 넓이 ÷ 구간의 길이. // Average of a function = area ÷ length of the interval.
---
: 시험 점수의 평균은 더해서 나누면 되죠. 그런데 쉬지 않고 변하는 전압의 평균은 어떻게 구할까요? 값이 무한히 많은데요! // To average marks, add and divide. But how do you average a voltage that never stops changing? It has infinitely many values!
? 일단 몇 번만 재 볼까요? 네 번 재면 평균은 얼마일까요? // Try just a few readings. What is the average of four?
$ {7.07 + 10 + 7.07 + 0|4} ≈ 6.04 :: 약 6이네요. 여덟 번, 백 번, 점점 많이 재면 더 정확해지겠죠. // About 6. Eight readings, a hundred: more readings, more accurate.
$ {1|n} Σ 10 sin {kπ|n} :: n번 잰 값의 평균을 식으로 쓰면 이래요. // Here is the average of n readings as a formula.
$ Σ → ∫,    {π|n} → dx :: n을 무한히 키우면 시그마는 길쭉한 S, 인티그럴이 되고, 간격은 dx가 돼요. // Let n grow forever: sigma stretches into the long S of the integral, and the gap becomes dx.
$ {10|π} × 2 = {20|π} ≈ 6.37 :: 넓이 20을 구간의 길이 파이로 나누면 6.37. // Divide the area, 20, by the length, pi: 6.37.
: 그림에서 물결의 산을 깎아 골짜기를 메우면 평평한 높이가 돼요. 그 높이가 바로 평균이에요. // In the picture, shave off the hill and fill the low parts until it is flat. That height is the average.
: 하루의 평균 기온도, 한 달의 평균 강수량도 사실은 이렇게 적분이랍니다. // The average temperature of a day is really an integral too.
`;

  W.h3u7 = `
# 위성 안테나의 받침대는 어디에? // Where does the dish's receiver go?
@ dish :: 폭 80 cm, 깊이 10 cm인 포물선 접시. 들어온 전파가 모두 F로 모인다 // A parabolic dish 80 cm wide and 10 cm deep. All incoming waves gather at F
k 1,4
~ 위성 안테나의 접시는 단면이 포물선이에요. 폭은 80 cm, 깊이는 10 cm예요. // The cross-section of a satellite dish is a parabola, 80 cm wide and 10 cm deep.
? 전파를 받는 장치는 접시의 가장 깊은 곳에서 몇 cm 앞에 달아야 할까요? // How far in front of the deepest point should the receiver be?
- 꼭짓점을 원점에 놓고 y^2 = 4px 로 쓴다 // Put the vertex at the origin and write y^2 = 4px
- 접시 끝의 점을 넣어 p를 구한다 // Use the edge of the dish to find p
> 접시 끝: (10, 40) || edge of the dish: (10, 40) :: 폭의 절반 // Half the width
> 40^2 = 4p × 10 → p = 40
> F(40, 0) → 40 cm :: 축과 나란한 전파는 모두 초점에 모인다 // Waves parallel to the axis all meet at the focus
^ 초점은 접시 밖, 깊이의 4배 되는 곳에 있어요. // The focus is outside the dish, 4 times as far as it is deep.
? 손전등의 반사판은 단면이 y^2 = 8x 인 포물선이에요. 깊이가 8 cm이면 폭은 몇 cm이고, 전구는 어디에 있을까요? // A flashlight's mirror has cross-section y^2 = 8x and is 8 cm deep. How wide is it, and where is the bulb?
> y^2 = 64 → y = ±8 → 16 (cm)
> 4p = 8 → p = 2 :: 꼭짓점에서 2 cm 앞 // 2 cm in front of the vertex
? 접시 끝의 점 A(10, 40)에서 포물선 y^2 = 160x 에 그은 접선이 x축과 만나는 점을 B라고 해요. BF = AF 임을 보이세요. // The tangent to y^2 = 160x at A(10, 40) meets the x-axis at B. Show that BF = AF.
> 40y = 80(x + 10) → B(−10, 0) :: 접선 y₁y = 2p(x + x₁) // The tangent y₁y = 2p(x + x₁)
> BF = 50, AF = √(30^2 + 40^2) = 50 :: 이등변삼각형이라 두 각이 같고, 그래서 전파가 F로 반사된다 // Isosceles, so two angles match, and the wave reflects to F
! 초점은 접시의 깊이인 10 cm 앞에 있다 :: 깊이와 초점거리는 다르다. y^2 = 4px 로 구한다 // The focus is at the depth, 10 cm :: Depth and focal length differ. Use y^2 = 4px
* 포물선은 나란히 온 빛을 초점에 모은다. // A parabola gathers parallel rays at its focus.
---
: 지붕 위의 접시 안테나를 보면 앞쪽에 막대 끝에 달린 작은 장치가 있어요. 왜 하필 그 자리일까요? // Look at a satellite dish. A small device sits on an arm in front of it. Why exactly there?
: 우주에서 온 전파는 아주 약해요. 그래서 넓은 접시로 받아서 한 점에 모아야 해요. // Signals from space are very weak. A wide dish must collect them at a single point.
? 나란히 들어온 전파를 모두 한 점에 모아 주는 곡선은 무엇일까요? // Which curve sends all parallel waves to one point?
$ y^2 = 4px :: 포물선! 모이는 점이 초점이에요. 그래서 초점이라는 이름에는 불에 탄다는 뜻이 있어요. // The parabola! They meet at the focus, a word that once meant fireplace.
$ (10, 40) :: 접시 끝은 깊이 10, 가운데에서 40만큼 떨어져 있어요. // The edge is 10 deep and 40 from the centre.
$ 1600 = 40p  →  p = 40 :: 넣으면 p는 40. 그러니 장치는 40센티미터 앞에 달아요. // Put it in and p is 40. The receiver goes 40 centimetres in front.
$ BF = AF = 50 :: 왜 모이는지는 접선이 설명해 줘요. 접선이 이등변삼각형을 만들고, 들어오는 각과 나가는 각이 같아지거든요. // The tangent explains why. It makes an isosceles triangle, so the angle in equals the angle out.
: 손전등은 거꾸로예요. 초점에 전구를 놓으면 빛이 나란히 뻗어 나가죠. 같은 곡선, 반대 방향! // A flashlight works in reverse. A bulb at the focus sends out a parallel beam. The same curve, backwards!
# 속삭임이 들리는 방 // The whispering room
@ gr; -28,28,-17,18; =; O0,0,25,15; G-20,0,7,14.4; G7,14.4,20,0; p-20,0,A; p20,0,B; p7,14.4 :: A에서 낸 소리는 벽 어디에 부딪쳐도 B로 간다 // Sound from A reaches B wherever it hits the wall
k 2,5
~ 어떤 박물관의 방은 바닥이 타원이에요. 긴지름은 50 m, 짧은지름은 30 m예요. 두 초점에 선 사람은 멀리 떨어져 있어도 속삭임을 들을 수 있어요. // A museum room has an elliptical floor 50 m long and 30 m wide. Two people standing at the foci can hear each other whisper.
? 두 사람은 방의 가운데에서 각각 몇 m 떨어진 곳에 서야 할까요? 소리는 벽에 부딪쳐 모두 몇 m를 갈까요? // How far from the centre should each stand, and how far does the sound travel by way of the wall?
- a, b를 구하고 c^2 = a^2 − b^2 을 쓴다 // Find a and b and use c^2 = a^2 − b^2
- 두 초점에서의 거리의 합은 2a이다 // The distances to the foci add to 2a
> a = 25, b = 15
> c = √(625 − 225) = 20 (m) :: 벽에서는 5 m // 5 m from the end walls
> 2a = 50 (m) :: 어느 벽에 부딪쳐도 같다. 그래서 소리가 동시에 도착한다 // The same for every point of the wall, so all the sound arrives together
^ 점 (7, 14.4)에서: √(27^2 + 14.4^2) + √(13^2 + 14.4^2) = 30.6 + 19.4 = 50 // At (7, 14.4): √(27^2 + 14.4^2) + √(13^2 + 14.4^2) = 30.6 + 19.4 = 50
? 지구는 태양을 한 초점으로 하는 타원을 돌아요. 가장 가까울 때 1.47억 km, 가장 멀 때 1.52억 km예요. a와 c를 구하세요. (단위 억 km) // The Earth's orbit is an ellipse with the sun at a focus: 147 million km at the nearest and 152 at the farthest. Find a and c, in units of 100 million km.
> a − c = 1.47, a + c = 1.52
> a = 1.495, c = 0.025 :: c가 아주 작아서 거의 원이다 // c is tiny, so it is almost a circle
? 24 cm 떨어진 두 못에 길이 26 cm인 끈의 양 끝을 묶고 연필로 팽팽하게 당기며 그려요. 그려지는 타원의 짧은지름은 얼마일까요? // Tie the ends of a 26 cm string to two nails 24 cm apart and draw with a pencil, keeping it tight. How wide is the ellipse the short way?
> 2a = 26, 2c = 24 → b^2 = 13^2 − 12^2 = 25
> 2b = 10 (cm)
! c^2 = a^2 + b^2 :: 타원은 a가 가장 길다. c^2 = a^2 − b^2 이다 // c^2 = a^2 + b^2 :: In an ellipse a is the longest: c^2 = a^2 − b^2
* 타원 위의 점은 두 초점까지의 거리의 합이 늘 2a. // For any point of an ellipse, the distances to the foci add to 2a.
---
: 어떤 방에서는 40미터 떨어진 사람의 속삭임이 바로 귀 옆에서 들려요. 가운데 있는 사람은 아무것도 못 듣는데 말이죠. 마법일까요? // In some rooms you can hear a whisper from 40 metres away, while people in between hear nothing. Magic?
: 비밀은 방의 모양, 타원이에요. 한 초점에서 나간 소리는 벽 어디에 부딪쳐도 다른 초점으로 모여요. // The secret is the shape: an ellipse. Sound from one focus bounces off any wall to the other.
$ a = 25,   b = 15 :: 방의 길이가 50, 폭이 30이니까 절반씩 25와 15. // Half of 50 and half of 30.
? 초점은 가운데에서 얼마나 떨어져 있을까요? // How far from the centre are the foci?
$ c = √(25^2 − 15^2) = 20 :: 짧은 벽의 끝에서 초점까지가 딱 a, 25예요. 직각삼각형을 그리면 c는 20미터. // From the end of the short axis to a focus is exactly a, 25. The right triangle gives c as 20.
$ 27 → 30.6,   13 → 19.4,   30.6 + 19.4 = 50 :: 소리가 가는 길은 어느 벽을 지나도 늘 50미터. 같은 거리니까 동시에 도착해서 크게 들리는 거예요! // The path is always 50 metres, whichever wall it hits. Equal distances arrive together, so it sounds loud!
$ 2a = 26,   2c = 24 :: 끈과 못 두 개로 타원을 직접 그려 보세요. 끈의 길이가 변하지 않으니 거리의 합이 일정하죠. // Draw one yourself with a string and two nails. The string never changes length, so the sum is constant.
: 병원에서는 이 성질로 몸속의 돌을 깨요. 한 초점에서 충격파를 쏘면 다른 초점의 돌에만 모인답니다. // Hospitals use it to break kidney stones: a shock wave at one focus gathers only on the stone at the other.
# 두 번 들린 천둥소리 // Thunder heard at two stations
@ gr; -9,9,-6.2,6.4; =; B3.4,3.666; p-5,0,A; p5,0,B :: 1칸은 100 m. 두 관측소에서 들린 시각의 차가 일정한 점들 // 1 unit is 100 m. Points with a constant difference in hearing times
k 3,5
~ 1000 m 떨어진 두 관측소 A, B에서 같은 폭발음을 들었는데, B가 A보다 2초 먼저 들었어요. 소리는 1초에 340 m를 가요. // Stations A and B, 1000 m apart, heard the same bang. B heard it 2 seconds before A. Sound travels 340 m per second.
? 폭발이 일어난 곳은 어떤 곡선 위에 있을까요? 두 관측소의 한가운데를 원점, AB를 x축으로 하여 식을 구하세요. // On what curve did the bang happen? Put the origin midway and AB on the x-axis, and find the equation.
- 시간의 차를 거리의 차로 바꾼다 // Turn the time difference into a distance difference
- 거리의 차가 일정한 점은 쌍곡선을 이룬다 // A constant difference of distances gives a hyperbola
> PA − PB = 340 × 2 = 680 → a = 340 :: 거리의 차는 2a // The difference is 2a
> c = 500, b^2 = 500^2 − 340^2 = 134400 :: 쌍곡선은 b^2 = c^2 − a^2 // For a hyperbola b^2 = c^2 − a^2
> {x^2|115600} − {y^2|134400} = 1 (x > 0) :: B에 가까운 오른쪽 가지 // The right branch, nearer B
^ 꼭짓점 (340, 0)에서 거리는 840과 160, 차는 680 // At the vertex (340, 0) the distances are 840 and 160, a difference of 680
? 두 관측소에서 동시에 들었다면 폭발이 일어난 곳은 어디에 있을까요? // If both heard it at the same time, where was the bang?
> PA = PB :: AB의 수직이등분선, 곧 y축 위 // On the perpendicular bisector of AB, the y-axis
? 포물선 y^2 − 4y − 8x + 20 = 0 모양의 등대 반사경에서 전구(초점)의 위치는 어디일까요? // A lighthouse mirror has the shape y^2 − 4y − 8x + 20 = 0. Where is the bulb (the focus)?
> (y − 2)^2 = 8(x − 2) :: 꼭짓점 (2, 2), 4p = 8 // Vertex (2, 2), 4p = 8
> (4, 2) :: 꼭짓점에서 오른쪽으로 2 // 2 to the right of the vertex
! 쌍곡선도 b^2 = a^2 − c^2 이다 :: 쌍곡선은 c가 가장 크다. b^2 = c^2 − a^2 이다 // For a hyperbola b^2 = a^2 − c^2 too :: Here c is the largest: b^2 = c^2 − a^2
* 거리의 합이 일정하면 타원, 차가 일정하면 쌍곡선. // Constant sum: ellipse. Constant difference: hyperbola.
---
: 번쩍, 쾅! 멀리서 폭발이 일어났어요. 두 관측소가 소리를 들었는데 한 곳이 2초 먼저 들었어요. 이것만으로 장소를 알 수 있을까요? // Flash, bang! Two stations heard an explosion, one of them 2 seconds earlier. Can that tell us where it was?
$ 340 × 2 = 680 :: 소리는 1초에 340미터를 가니까, A까지가 B까지보다 680미터 더 멀어요. // Sound goes 340 metres a second, so A is 680 metres farther away than B.
? 두 점까지의 거리의 차가 일정한 점들을 이으면 어떤 곡선이 될까요? // Join all points whose distances to two places differ by a constant. What curve is it?
$ |PA − PB| = 2a :: 쌍곡선이에요! 합이 일정하면 타원, 차가 일정하면 쌍곡선. // A hyperbola! A constant sum gives an ellipse, a constant difference a hyperbola.
$ a = 340,   c = 500,   b^2 = c^2 − a^2 :: 쌍곡선에서는 초점이 꼭짓점보다 바깥에 있으니 c가 가장 커요. // In a hyperbola the foci are outside the vertices, so c is the largest.
: B가 먼저 들었으니 폭발은 B 쪽 가지 위에 있어요. 한쪽 가지만 골라야 해요. // B heard it first, so it was on the branch near B. Choose just that one.
: 관측소가 하나 더 있으면 쌍곡선이 하나 더 생기고, 두 곡선이 만나는 점이 바로 그곳이에요! // With a third station you get another hyperbola, and where the curves cross is the exact spot!
: 휴대폰의 위치를 찾을 때도 이런 시간 차이를 써요. 교과서의 곡선이 주머니 속에서 일하고 있는 거죠. // Phones are located from such time differences too. A textbook curve is at work in your pocket.
`;

  W.h3u8 = `
# 경사진 지붕의 넓이 // The area of a sloping roof
@ roof :: 지붕 S를 바로 위에서 비추면 바닥 60 m^2 이 된다 // Seen from straight above, the roof S covers a floor of 60 m^2
k 4
~ 바닥 넓이가 60 m^2 인 창고에 땅과 30° 기울어진 평평한 지붕을 씌워요. 지붕에 태양광 판을 빈틈없이 깔려고 해요. // A shed with a floor of 60 m^2 has a flat roof sloping at 30° to the ground. The whole roof will be covered with solar panels.
? 지붕의 넓이는 몇 m^2 일까요? // What is the area of the roof?
- 바닥은 지붕의 정사영이다 // The floor is the projection of the roof
- 정사영의 넓이 = 원래 넓이 × cos(이면각) // Projected area = area × cos(dihedral angle)
> 60 = S cos 30°
> S = 60 ÷ {√(3)|2} = 40√(3) ≈ 69.3 (m^2)
^ 기울어진 지붕은 바닥보다 넓어야 해요. 69.3 > 60 // A sloping roof must be larger than the floor: 69.3 > 60
? 반지름이 6 cm인 원판을 땅과 60°가 되게 들고 있어요. 해가 바로 위에 있을 때 그림자의 넓이는 얼마일까요? // A disc of radius 6 cm is held at 60° to the ground with the sun directly overhead. What is the area of its shadow?
> 36π × cos 60° = 18π (cm^2) :: 그림자는 타원 // The shadow is an ellipse
? 반지름이 4 cm인 원기둥 모양 컵을 기울여, 물의 표면이 밑면과 60°를 이루게 했어요. 물 표면의 넓이는 얼마일까요? (물은 밑면과 윗면에 걸치지 않아요.) // A cylindrical glass of radius 4 cm is tilted so that the water surface makes 60° with the base. What is the area of the surface? (It touches neither end.)
> S cos 60° = 16π :: 밑면은 물 표면의 정사영 // The base is the projection of the surface
> S = 32π (cm^2)
! 60 × cos 30° ≈ 52 :: 바닥이 지붕의 정사영이다. 60을 cos 30°로 나누어야 한다 // 60 × cos 30° ≈ 52 :: The floor is the projection of the roof, so divide 60 by cos 30°
* 기울어진 넓이 × cos θ = 바로 위에서 본 넓이. // Sloping area × cos θ = area seen from above.
---
: 지붕에 태양광 판을 깔려고 해요. 바닥 넓이는 아는데 지붕에 올라가서 재기는 무섭네요. // We want to cover a roof with solar panels. We know the floor area, but climbing up to measure is scary.
? 비스듬한 지붕은 바닥보다 넓을까요, 좁을까요? // Is the sloping roof bigger or smaller than the floor?
: 넓어요. 비스듬한 길이 곧은 길보다 긴 것처럼요. // Bigger, just as a slanted path is longer than a flat one.
: 해가 바로 머리 위에 있을 때 지붕의 그림자를 생각해 보세요. 딱 바닥과 같아요. 이런 그림자를 정사영이라고 해요. // Think of the roof's shadow with the sun overhead. It is exactly the floor. We call it the projection.
$ S′ = S cos θ :: 그림자는 한쪽 방향으로만 코사인배로 줄어들어요. 그래서 넓이도 코사인배. // The shadow shrinks by the cosine in one direction only, so the area shrinks by the cosine too.
$ 60 = S × cos 30° :: 우리가 아는 60이 그림자니까, 구하려는 S에 코사인을 곱한 것이 60이에요. // The 60 we know is the shadow, so S times the cosine is 60.
$ S ≈ 69.3 :: 나누면 약 69제곱미터. 바닥보다 9제곱미터나 넓네요! // Divide: about 69 square metres, 9 more than the floor!
: 기울인 컵의 물 표면도 똑같아요. 무엇이 그림자이고 무엇이 진짜인지만 헷갈리지 마세요. // Water in a tilted glass works the same way. Just do not mix up the shadow and the real thing.
# 탑 꼭대기에서 도로까지 // From the top of a tower to the road
@ tower3 :: 탑 PO, 도로 l, O에서 도로에 내린 수선의 발 H // The tower PO, the road l, and H, the foot of the perpendicular from O
k 3,2,4
~ 평평한 땅에 높이 8 m인 탑 PO가 똑바로 서 있어요. 탑의 밑 O에서 곧은 도로 l까지의 거리는 6 m예요. // A tower PO, 8 m high, stands upright on flat ground. The distance from its foot O to a straight road l is 6 m.
? 탑의 꼭대기 P에서 도로까지의 가장 짧은 거리는 몇 m일까요? // What is the shortest distance from the top P to the road?
- O에서 도로에 수선을 긋고 발을 H라고 한다 // Drop a perpendicular from O to the road, meeting it at H
- 삼수선의 정리로 PH도 도로와 수직임을 안다 // By the three perpendiculars theorem, PH is perpendicular to the road too
> PO ⊥ 땅, OH ⊥ l → PH ⊥ l || PO ⊥ ground, OH ⊥ l → PH ⊥ l :: 삼수선의 정리 // Three perpendiculars theorem
> PH = √(8^2 + 6^2) = 10 (m) :: 각 POH는 직각 // Angle POH is a right angle
^ 도로 위의 다른 점까지는 모두 10 m보다 멀어요. // Every other point of the road is farther than 10 m.
? H에서 도로를 따라 24 m 떨어진 곳에 자동차 A가 있어요. 탑 꼭대기에서 자동차까지는 몇 m일까요? // A car A is on the road 24 m from H. How far is it from the top of the tower?
> PA = √(10^2 + 24^2) = 26 (m) :: PH ⊥ l 이므로 각 PHA가 직각 // PH ⊥ l, so angle PHA is a right angle
? P와 도로를 지나는 평면이 땅과 이루는 각을 θ라고 할 때 cos θ는 얼마일까요? // The plane through P and the road makes an angle θ with the ground. What is cos θ?
> 이면각은 각 PHO || the dihedral angle is ∠PHO :: PH와 OH가 모두 도로에 수직 // Both PH and OH are perpendicular to the road
> cos θ = {6|10} = {3|5}
! 가장 짧은 거리는 8 m이다 :: 8 m는 땅까지의 거리이다. 도로는 6 m 떨어져 있다 // The shortest distance is 8 m :: That is the distance to the ground. The road is 6 m away
* 수직이 두 번이면 세 번째 수직은 공짜. // Two perpendiculars give you the third for free.
---
: 탑 꼭대기에서 도로까지 전선을 가장 짧게 연결하려고 해요. 공중을 가로지르는데 직각인지 어떻게 알 수 있을까요? // We want the shortest wire from a tower's top to the road. It runs through the air, so how do we know it meets the road at a right angle?
$ PO = 8,   OH = 6 :: 재기 쉬운 것부터. 탑의 높이는 8, 땅 위에서 도로까지는 6미터예요. // Start with what is easy: the tower is 8 metres, and the road is 6 metres away along the ground.
? P와 H를 이으면 그 선도 도로와 직각일까요? // If we join P and H, is that line perpendicular to the road as well?
: 그래요! 도로는 OH와도 직각이고, 똑바로 선 탑과도 직각이에요. 그러니 두 선을 담은 평면 전체와 직각이죠. // Yes! The road is perpendicular to OH and to the upright tower, so to the whole plane containing them.
$ PH ⊥ l :: PH는 그 평면 위에 있으니 당연히 도로와 직각. 이것이 삼수선의 정리예요. // PH lies in that plane, so it meets the road at a right angle. That is the three perpendiculars theorem.
$ √(8^2 + 6^2) = 10 :: 이제 피타고라스. 전선은 10미터면 돼요. // Now Pythagoras: 10 metres of wire.
$ √(10^2 + 24^2) = 26 :: 도로 위 다른 곳의 자동차까지도 직각삼각형을 한 번 더 쓰면 바로 나와요. // The distance to a car farther along the road needs just one more right triangle.
: 공간 문제가 어렵게 느껴지면 직각을 찾으세요. 직각이 보이면 평면의 삼각형으로 바뀐답니다. // When space problems feel hard, hunt for right angles. They turn the problem back into flat triangles.
# 드론의 신호는 어디까지 닿을까? // How far does the drone's signal reach?
@ so; box; 3; 4; 12 :: 드론은 조종하는 사람에게서 동쪽 3, 북쪽 4, 위로 12 (1칸 10 m) // The drone is 3 east, 4 north and 12 up from its pilot (1 unit = 10 m)
k 5,6
~ 조종하는 사람은 원점에 있고, 드론은 점 (3, 4, 12)에 떠 있어요. 1칸은 10 m예요. // The pilot is at the origin and the drone hovers at (3, 4, 12). One unit is 10 m.
? 드론은 조종하는 사람에게서 몇 m 떨어져 있을까요? 신호가 닿는 거리가 150 m라면 조종할 수 있을까요? // How far is the drone from the pilot? If the signal reaches 150 m, can it be controlled?
- 공간에서 두 점 사이의 거리를 구한다 // Use the distance formula in space
- 신호가 닿는 거리와 비교한다 // Compare with the range
> √(3^2 + 4^2 + 12^2) = √(169) = 13
> 130 m < 150 m :: 조종할 수 있다 // Yes, it can be controlled
^ 땅 위의 거리 5, 높이 12: 5, 12, 13 직각삼각형 // Ground distance 5, height 12: a 5, 12, 13 triangle
? 두 드론 A(1, 2, 0), B(3, 5, 6)의 한가운데에 세 번째 드론을 띄워요. 위치와 A에서의 거리를 구하세요. // A third drone flies midway between A(1, 2, 0) and B(3, 5, 6). Find its position and its distance from A.
> (2, 3.5, 3)
> AB = √(4 + 9 + 36) = 7 → 3.5 :: 35 m // 35 m
? 점 (0, 0, 12)에 떠 있는 드론의 신호는 130 m까지 닿아요. 땅(xy평면)에서 신호가 닿는 곳은 어떤 모양일까요? // A drone at (0, 0, 12) has a signal range of 130 m. What region of the ground (the xy-plane) does it cover?
> x^2 + y^2 + (z − 12)^2 = 13^2 :: 신호가 닿는 끝은 구 // The edge of the range is a sphere
> z = 0: x^2 + y^2 = 25 :: 반지름 5, 곧 50 m인 원의 안쪽 // Inside a circle of radius 5, that is 50 m
! 3 + 4 + 12 = 19칸 :: 모서리를 따라간 길이이다. 곧은 거리는 13칸 // 3 + 4 + 12 = 19 units :: That is along the edges. Straight it is 13 units
* 공간의 거리는 피타고라스 정리를 두 번 쓴 것이다. // Distance in space is Pythagoras used twice.
---
: 드론을 날리다가 신호가 끊기면 큰일이에요. 지금 드론은 얼마나 멀리 있을까요? // Lose the signal and you lose the drone. How far away is it now?
$ (3, 4, 12) :: 동쪽으로 3칸, 북쪽으로 4칸, 위로 12칸. 숫자 세 개면 하늘의 어디든 나타낼 수 있어요. // 3 east, 4 north, 12 up. Three numbers name any place in the sky.
? 드론 바로 아래의 땅까지는 몇 칸일까요? // How far is it along the ground to the point under the drone?
$ √(3^2 + 4^2) = 5 :: 먼저 땅에서 피타고라스. 5칸이에요. // First Pythagoras on the ground: 5.
$ √(5^2 + 12^2) = 13 :: 이제 똑바로 선 삼각형에서 한 번 더. 13칸, 130미터예요! // Then once more in the upright triangle: 13, or 130 metres!
$ √(3^2 + 4^2 + 12^2) :: 두 번을 한꺼번에 쓰면 이 공식이 돼요. 외울 것도 없죠. // Do both at once and you have the formula. Nothing to memorize.
$ x^2 + y^2 + (z − 12)^2 = 169 :: 신호는 모든 방향으로 똑같이 퍼지니까 공 모양, 구예요. 땅에서 자르면 원이 나타나요. // A signal spreads equally in all directions, so its edge is a sphere. The ground cuts it in a circle.
: 드론이 높이 날수록 땅에서 신호가 닿는 원은 작아져요. 너무 높이 날면 원이 사라지겠죠? // The higher it flies, the smaller that circle. Too high, and it disappears.
`;

  W.h3u9 = `
# 강을 건너는 배 // Crossing a river by boat
@ cross2 :: 배는 북쪽으로 4 m/s, 강물은 동쪽으로 3 m/s // The boat heads north at 4 m/s, the current runs east at 3 m/s
k 2,3
~ 폭이 100 m인 강을 배가 건너요. 배는 물에 대하여 북쪽으로 4 m/s, 강물은 동쪽으로 3 m/s로 흘러요. // A boat crosses a river 100 m wide. It heads north at 4 m/s relative to the water, and the current runs east at 3 m/s.
? 배의 실제 빠르기와, 건너편에 닿을 때까지 떠내려간 거리를 구하세요. // Find the boat's real speed and how far downstream it lands.
- 두 속도를 벡터로 더한다 // Add the two velocities as vectors
- 강을 건너는 데 걸리는 시간은 북쪽 성분으로 구한다 // Use the north component for the crossing time
> (0, 4) + (3, 0) = (3, 4)
> |(3, 4)| = 5 (m/s)
> 100 ÷ 4 = 25 (초) || 100 ÷ 4 = 25 (s) :: 강물은 건너는 시간에 영향을 주지 않는다 // The current does not change the crossing time
> 3 × 25 = 75 (m) :: 떠내려간 거리 // Drift
^ 실제로 간 거리는 125 m, 5 × 25 = 125 // The real path is 125 m = 5 × 25
? 바로 맞은편에 닿으려면 뱃머리를 상류 쪽으로 돌려야 해요. 북쪽에서 서쪽으로 기울인 각 θ의 sin θ와 실제 빠르기를 구하세요. // To land straight across, the boat must point upstream. Find sin θ for the angle west of north, and the real speed.
> 4 sin θ = 3 → sin θ = {3|4} :: 서쪽 성분이 강물을 지워야 한다 // The west component must cancel the current
> √(4^2 − 3^2) = √(7) ≈ 2.65 (m/s)
? 어느 쪽이 더 빨리 강을 건널까요: 북쪽을 보고 갈 때와 바로 맞은편으로 갈 때? // Which gets across sooner: heading north, or going straight across?
> 25 < {100|√(7)} ≈ 37.8 :: 떠내려가도 북쪽을 보고 가는 쪽이 빠르다 // Heading north is quicker, though you drift
! 실제 빠르기는 3 + 4 = 7 이다 :: 방향이 다르면 크기를 그냥 더할 수 없다. 5 m/s이다 // The real speed is 3 + 4 = 7 :: Different directions do not simply add. It is 5 m/s
* 방향이 있는 양은 성분끼리 더한다. // Add quantities with direction component by component.
---
: 배를 타고 똑바로 북쪽으로 노를 저었는데, 도착해 보니 한참 아래쪽이에요. 노를 잘못 저은 걸까요? // You row straight north, but land far downstream. Did you row badly?
: 아니에요. 배가 북쪽으로 가는 동안 강물이 배를 동쪽으로 밀고 있었던 거예요. // No. While you went north, the river was pushing you east.
$ (0, 4) + (3, 0) = (3, 4) :: 두 움직임이 동시에 일어나니까 벡터로 더해요. // Both motions happen at once, so add the vectors.
? 배는 1초에 몇 미터를 움직일까요? 7미터? // How far does the boat move each second? 7 metres?
$ √(3^2 + 4^2) = 5 :: 방향이 다르니 피타고라스! 5미터예요. // The directions differ, so use Pythagoras: 5 metres.
$ 100 ÷ 4 = 25 :: 강을 건너는 데는 북쪽으로 가는 4만 쓸모가 있어요. 그래서 25초. 강물이 빨라져도 이 시간은 그대로예요! // Only the 4 to the north gets you across: 25 seconds. Even a faster river does not change that!
$ 3 × 25 = 75 :: 그 25초 동안 75미터를 떠내려가요. // In those 25 seconds you drift 75 metres.
: 비행기도 바람 속에서 똑같이 계산해요. 조종사는 바람을 거슬러 코를 조금 돌려서 난답니다. // Pilots do the same in a wind. They turn the nose slightly into it to fly straight.
# 비스듬히 끄는 썰매 // Pulling a sled at an angle
@ sled :: 줄은 땅과 60°. 움직이는 방향의 힘만 일을 한다 // The rope is at 60° to the ground. Only the force along the motion does work
k 5,3
~ 썰매를 50 N의 힘으로 끌어요. 줄은 땅과 60°를 이루고, 썰매는 20 m 움직였어요. 일은 힘과 이동의 내적이에요. // You pull a sled with a force of 50 N. The rope makes 60° with the ground, and the sled moves 20 m. Work is the inner product of force and displacement.
? 한 일은 몇 J(줄)일까요? // How much work is done, in joules?
- 힘을 움직이는 방향으로 나눈다 // Take the part of the force along the motion
- 내적의 정의를 쓴다 // Use the definition of the inner product
> F · s = |F| × |s| × cos 60°
> = 50 × 20 × {1|2} = 500 (J)
^ 움직이는 방향의 힘은 25 N, 25 × 20 = 500 // The part along the motion is 25 N, and 25 × 20 = 500
? 두 산책로가 벡터 (1, 2)와 (3, 1)의 방향으로 뻗어 있어요. 두 길이 이루는 각은 몇 도일까요? // Two trails run in the directions (1, 2) and (3, 1). What is the angle between them?
> cos θ = {1 × 3 + 2 × 1|√(5) × √(10)} = {5|5√(2)} = {1|√(2)}
> θ = 45°
? 로봇이 벡터 (3, −6) 방향의 벽에 수직으로 다가가려고 해요. 방향이 (k, 2)일 때 k는 얼마일까요? // A robot must approach a wall running along (3, −6) at a right angle. If its direction is (k, 2), what is k?
> 3k − 12 = 0 → k = 4 :: 수직이면 내적이 0 // Perpendicular means inner product 0
! 50 × 20 = 1000 J :: 줄이 비스듬해서 힘의 절반만 썰매를 앞으로 끈다 // 50 × 20 = 1000 J :: The rope is slanted, so only half the force pulls it forward
* 내적은 "같은 방향으로 얼마나 힘을 보태는가"이다. // The inner product measures how much one vector helps the other.
---
: 눈밭에서 동생이 탄 썰매를 끌어 본 적 있나요? 줄을 위로 많이 들면 힘만 들고 잘 안 나가요. 왜 그럴까요? // Ever pulled a sled through the snow? Lift the rope too high and it hardly moves. Why?
: 힘의 일부가 썰매를 앞으로 끌지 않고 위로 들어 올리기 때문이에요. // Because part of your force lifts the sled instead of pulling it.
? 줄이 60도일 때, 50의 힘 중에 앞으로 가는 데 쓰이는 힘은 얼마일까요? // With the rope at 60 degrees, how much of the 50 goes forward?
$ 50 cos 60° = 25 :: 코사인 60도는 2분의 1. 딱 절반인 25뿐이에요. // Cosine of 60 is one half: only 25.
$ 25 × 20 = 500 :: 여기에 움직인 거리 20미터를 곱하면 일은 500줄. // Times the 20 metres moved, the work is 500 joules.
$ F · s = |F||s| cos θ :: 이 계산을 한 번에 쓴 것이 내적이에요. 두 벡터가 얼마나 같은 쪽을 보는지 재는 거죠. // The inner product does this in one step. It measures how much two vectors point the same way.
$ θ = 0°: 1000,    60°: 500,    90°: 0 :: 줄을 땅과 나란히 하면 1000, 똑바로 위로 들면 0. 아무리 힘을 줘도 썰매는 제자리예요. // Flat along the ground gives 1000. Straight up gives 0: all that effort and it stays put.
: 내적이 0이면 직각. 로봇도 게임도 이 간단한 계산으로 직각인지 확인한답니다. // Inner product 0 means a right angle. Robots and games check it this way.
# 두 배는 부딪칠까? // Will the two ships collide?
@ gr; -1.5,15,-2.5,10; =; G1,2,10,8; G13,-1,10,8; p1,2,A; p13,-1,B; p10,8 :: 두 배가 가는 길. 1칸은 1 km // The paths of two ships. 1 unit is 1 km
k 6,4,3
~ 배 A는 점 (1, 2)에서 속도 (3, 2)로, 배 B는 점 (13, −1)에서 속도 (−1, 3)으로 동시에 출발해요. (단위 km, km/h) // Ship A leaves (1, 2) with velocity (3, 2), and ship B leaves (13, −1) with velocity (−1, 3), at the same moment. Units are km and km/h.
? 두 배는 부딪칠까요? 부딪친다면 언제, 어디에서일까요? // Will they collide? If so, when and where?
- t시간 뒤의 위치를 각각 쓴다 // Write each position after t hours
- x좌표가 같은 때 y좌표도 같은지 본다 // When the x's agree, check the y's
> A: (1 + 3t, 2 + 2t), B: (13 − t, −1 + 3t)
> 1 + 3t = 13 − t → t = 3
> 2 + 6 = 8, −1 + 9 = 8 :: y좌표도 같다 // The y's agree too
> 3시간 뒤 (10, 8)에서 부딪친다 || they collide after 3 hours at (10, 8)
^ 두 식을 모두 만족하는 t가 하나 있어야 부딪쳐요. // One t must satisfy both equations.
? B가 1시간 늦게 출발하면 어떻게 될까요? A가 (10, 8)에 있을 때 B의 위치를 구하세요. // What if B leaves 1 hour later? Find B's position when A is at (10, 8).
> B: 2시간 움직임 → (13 − 2, −1 + 6) = (11, 5) || B has moved for 2 hours → (13 − 2, −1 + 6) = (11, 5) :: 길은 만나지만 부딪치지 않는다 // The paths cross, but there is no collision
? 원점의 레이더는 5 km까지 볼 수 있어요. 배가 점 (−7, 3)에서 속도 (1, 0)으로 지나가면 몇 시간 동안 레이더에 보일까요? // A radar at the origin sees 5 km. A ship passes from (−7, 3) with velocity (1, 0). For how many hours is it visible?
> (−7 + t)^2 + 3^2 ≤ 25 → −4 ≤ −7 + t ≤ 4
> 3 ≤ t ≤ 11 :: 8시간 동안 // For 8 hours
! 두 길이 만나면 부딪친다 :: 같은 때에 같은 곳에 있어야 부딪친다 // If the paths cross, they collide :: They must be at the same place at the same time
* 직선의 벡터식에서 t는 시간이다. 때와 곳이 모두 같아야 만난다. // In a vector line, t is time. To meet, both time and place must agree.
---
: 안개가 낀 바다에서 배 두 척이 움직이고 있어요. 레이더 화면에서 두 길이 만나네요. 피해야 할까요? // Two ships move through fog. On the radar their paths cross. Should they turn?
$ A: (1, 2) + t(3, 2) :: 배의 위치는 출발한 점에 속도 곱하기 시간을 더한 것이에요. 직선의 벡터식이죠. // A ship's position is its starting point plus velocity times time. That is a vector line.
$ B: (13, −1) + t(−1, 3) :: B도 똑같이 써요. 같은 t를 쓰는 건 같은 시계를 본다는 뜻이에요. // Write B the same way. Using the same t means both watch the same clock.
? 길이 만나는 것과 배가 부딪치는 것은 같은 말일까요? // Are crossing paths the same as colliding?
: 아니에요! 한 배가 지나간 다음에 다른 배가 오면 아무 일도 없죠. 시각까지 같아야 해요. // No! If one has gone before the other arrives, nothing happens. The times must match.
$ 1 + 3t = 13 − t  →  t = 3 :: 먼저 동서 방향이 같아지는 때를 구해요. 3시간 뒤. // First find when their east-west positions agree: after 3 hours.
$ 2 + 2 × 3 = 8,    −1 + 3 × 3 = 8 :: 그때 남북 방향도 보니 둘 다 8. 큰일이에요, 정말 부딪쳐요! // Check north-south at that time: both 8. Trouble, they really collide!
: B가 1시간만 늦게 떠나도 무사해요. 비행기 관제사도 매일 이 계산으로 사고를 막는답니다. // If B leaves just 1 hour later, all is well. Air traffic controllers do this every day to prevent accidents.
`;
})(typeof window !== 'undefined' ? window : globalThis);
