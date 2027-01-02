/* AP Precalculus 핵심 정리 페이지 (pc1~pc5). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.pc1 = `
# 평균변화율
~ 차로 2시간에 160 km를 갔어요. 중간에 쉬기도 하고 달리기도 했지만 "평균 시속 80 km"라고 말하죠. 그 한마디가 평균변화율이에요. // You drove 160 km in 2 hours, with stops and sprints, and still say “80 km an hour on average”. That is an average rate of change.
= 두 점을 잇는 기울기 // The slope between two points
$ {f(b) − f(a)|b − a}
@ gr; -1,4,-1,11; P1,0,1; G0,1,3,10; p0,1; p3,10 :: y = x^2 + 1 의 두 점 (0, 1)과 (3, 10)을 이은 직선. 기울기 3 // The line joining (0, 1) and (3, 10) on y = x^2 + 1 has slope 3
- 위는 y가 변한 양, 아래는 x가 변한 양 // Top: change in y. Bottom: change in x.
- 빼는 순서를 위아래 똑같이! 위가 f(b) − f(a)면 아래도 b − a // Subtract in the same order above and below!
= 부호와 단위 // Sign and unit
% 평균변화율 ; 뜻 / 양수 ; 그 구간에서 결국 늘었다 / 음수 ; 결국 줄었다 / 0 ; 처음과 끝이 같다 (가운데에서는 변했을 수도!) // average rate ; meaning / positive ; a net increase / negative ; a net decrease / 0 ; same at both ends, though it may have moved between!
+ 단위는 (y의 단위) ÷ (x의 단위). 물의 양 ÷ 시간이면 "1분에 몇 L"예요. // Units are (y-unit) ÷ (x-unit): water over time gives litres per minute.
= 거꾸로 쓰기 // Use it backwards
$ f(b) = f(a) + (평균변화율) × (b − a) // f(b) = f(a) + (average rate) × (b − a)
? f(x) = x^2 + 1 의 [0, 3]에서 평균변화율은? // Find the average rate of change of f(x) = x^2 + 1 on [0, 3].
> f(3) = 10,  f(0) = 1
> {10 − 1|3 − 0} = 3
? 2시에 40 km, 5시에 250 km 지점을 지났습니다. 평균 속력은? // You pass the 40 km mark at 2 o’clock and the 250 km mark at 5. What is your average speed?
> 거리 250 − 40 = 210 km || distance 250 − 40 = 210 km
> 시간 5 − 2 = 3 || time 5 − 2 = 3 hours
> 시속 70 km || 70 km/h
? f(2) = 7 이고 [2, 6]에서 평균변화율이 −3 일 때 f(6)은? // f(2) = 7 and the average rate on [2, 6] is −3. Find f(6).
> 변한 양 = −3 × 4 = −12 || change = −3 × 4 = −12
> 7 − 12 = −5
? f(x) = x^2 의 [1, k]에서 평균변화율이 6일 때 k는? // f(x) = x^2 has average rate 6 on [1, k]. Find k.
> {k^2 − 1|k − 1} = {(k − 1)(k + 1)|k − 1} = k + 1
> k + 1 = 6 → k = 5
! {f(b) − f(a)|a − b} :: 순서를 맞춘다: b − a // {f(b) − f(a)|a − b} :: Keep the order: b − a
! 두 값의 평균 {f(a) + f(b)|2} :: 변한 양 ÷ 간 거리 // The mean {f(a) + f(b)|2} :: It is change ÷ distance
! 0이면 움직이지 않았다 :: 갔다가 돌아왔을 수도 있다 // 0 means nothing moved :: It may have gone and returned
& f(1) = 3, f(4) = 15면? :: 4 // f(1) = 3, f(4) = 15? :: 4
& y = 5x − 2의 평균변화율은? :: 5 // Average rate of y = 5x − 2? :: 5
& f(x) = x²의 [−2, 2]에서는? :: 0 // f(x) = x² on [−2, 2]? :: 0
* 두 점을 이은 직선의 기울기: 변한 양 ÷ 간 거리. // The slope between two points: change ÷ distance.
# 변화율의 변화
~ 키가 자라는 것과 "자라는 빠르기가 빨라지는 것"은 달라요. 사춘기에는 빠르기 자체가 변하죠. 변화의 변화를 보면 그래프가 휘는 쪽이 보여요! // Growing is one thing, growing faster and faster another. Watch how the rate changes and you can see which way a graph bends!
= 휘는 방향 // Which way it bends
% 같은 간격의 변화율 ; 모양 ; 느낌 / 점점 커진다 ; ∪ (위로 휜다) ; 점점 가팔라지는 오르막 / 점점 작아진다 ; ∩ (아래로 휜다) ; 점점 완만해지는 오르막 / 그대로 ; 직선 ; 고른 비탈 // rate over equal steps ; shape ; feels like / growing ; ∪, concave up ; a hill getting steeper / shrinking ; ∩, concave down ; a hill levelling off / constant ; line ; an even slope
@ gr; -0.5,5,-0.5,6; P0.25,0,0; R2.4 :: 둘 다 올라가지만 파랑은 점점 빨리(∪), 빨강은 점점 느리게(∩) // Both rise: blue ever faster, ∪; red ever slower, ∩
= 차이의 차이 // Differences of differences
@ tb; x,0,1,2,3/y,1,3,7,13/차이//step,–,2,4,6/또 차이//2nd,–,–,2,2 :: 이웃한 차이는 2, 4, 6. 차이의 차이는 늘 2 // Differences 2, 4, 6; their differences are always 2
$ 차이의 차이 = 2a × (간격)^2 // second difference = 2a × (step)^2
- 첫 번째 차이가 일정 → 일차함수 // Constant first differences → linear.
- 두 번째 차이가 일정 → 이차함수 // Constant second differences → quadratic.
- 세 번째 차이가 일정 → 삼차함수 // Constant third differences → cubic.
= 꼭 같은 간격으로 // Equal steps only
+ x가 1, 2, 5처럼 들쭉날쭉하면 차이를 그대로 비교하면 안 돼요. 간격으로 나눈 평균변화율로 비교해요. // If x jumps 1, 2, 5, plain differences mislead. Compare average rates instead.
? y가 1, 3, 7, 13 (x = 0, 1, 2, 3)일 때 어느 쪽으로 휠까요? // y is 1, 3, 7, 13 at x = 0, 1, 2, 3. Which way does it bend?
> 차이: 2, 4, 6 || differences: 2, 4, 6
> 커진다 → ∪ || growing → ∪
? 위 자료는 이차함수일까요? // Could that data be quadratic?
> 차이의 차이: 2, 2 || second differences: 2, 2
> 일정하다 → 이차함수 || constant → quadratic
? 물을 넣는데 높이가 올라가는 빠르기가 점점 느려집니다. 높이의 그래프는? // Water is poured in and the level rises ever more slowly. What does the graph of the height look like?
> 높이는 계속 는다 || the height keeps rising
> 변화율은 줄어든다 → ∩ 모양 오르막 || the rate shrinks → a rising ∩ curve
? x = 0, 2, 4, 6 에서 y = 5, 9, 21, 41 인 이차함수의 식은? // A quadratic has y = 5, 9, 21, 41 at x = 0, 2, 4, 6. Find it.
> 차이 4, 12, 20, 차이의 차이 8 || differences 4, 12, 20; second difference 8
> 8 = 2a × 2^2 → a = 1 :: 간격이 2 // The step is 2
> y = x^2 + mx + 5,  9 = 4 + 2m + 5 → m = 0
> y = x^2 + 5
! 늘어나면 ∪ :: 늘어나는 것과 휘는 방향은 다른 이야기 // Rising means ∪ :: Rising and bending are different things
! 차이의 차이 = a :: 간격이 1일 때 2a // Second difference = a :: With step 1 it is 2a
! 간격이 달라도 차이로 비교 :: 간격이 같아야 한다 // Comparing with unequal steps :: Steps must be equal
& 차이가 5, 5, 5면? :: 일차함수 // Differences 5, 5, 5? :: Linear
& y = 3x²의 차이의 차이는? (간격 1) :: 6 // Second difference of y = 3x², step 1? :: 6
& 변화율이 10, 7, 4면 모양은? :: ∩ // Rates 10, 7, 4: shape? :: ∩
* 변화율이 커지면 ∪, 작아지면 ∩, 차이의 차이가 일정하면 이차함수. // Rate growing ∪, shrinking ∩; constant second differences mean quadratic.
# 근의 중복도
~ 문을 만난 공! 어떤 문은 쌩 통과하고, 어떤 문은 통 튕겨 나와요. 근이 몇 번 겹쳤는지가 통과와 튕김을 정해요. // A ball meets a door. Through some it flies; off others it bounces. How many times a zero repeats decides which.
= 홀수면 통과, 짝수면 튕김 // Odd passes, even bounces
@ gr; -2.6,3.6,-2.5,5.5; P1,-3,0,4; p-1,0; p2,0 :: y = (x + 1)(x − 2)^2. x = −1 에서는 통과, x = 2 에서는 닿고 튕긴다 // y = (x + 1)(x − 2)^2 crosses at −1 and bounces at 2
% 중복도 ; x축에서 ; 모양 / 1 ; 통과 ; 곧게 지나간다 / 2, 4, … ; 닿고 튕긴다 ; U자 / 3, 5, … ; 통과 ; 납작하게 눕다가 지나간다 // multiplicity ; at the x-axis ; look / 1 ; crosses ; straight through / 2, 4, … ; touches and bounces ; U-shaped / 3, 5, … ; crosses ; flattens, then passes
= 까닭은 부호 // The reason is sign
- (x − 2)^2 은 2의 왼쪽에서도 오른쪽에서도 양수 → 부호가 안 바뀐다 → 튕긴다 // (x − 2)^2 is positive on both sides of 2 → no sign change → bounce.
- (x + 1)은 −1을 지나며 음수에서 양수로 → 통과 // (x + 1) goes from negative to positive at −1 → cross.
= 세어 보기 // Counting up
$ 중복도의 합 = 차수 (허근까지 세면) // multiplicities add to the degree, counting complex zeros
+ 계수가 실수이면 허근은 꼭 짝으로 나와요: a + bi 가 근이면 a − bi 도 근! // With real coefficients complex zeros come in pairs: if a + bi is one, so is a − bi!
? y = (x + 1)(x − 2)^2 의 x = 2 에서는? // What does y = (x + 1)(x − 2)^2 do at x = 2?
> 중복도 2, 짝수 || multiplicity 2, even
> 닿고 튕긴다 || touches and bounces
? y = x^3(x − 1)^2 의 차수와 x = 0 에서의 모습은? // Give the degree of y = x^3(x − 1)^2 and its behaviour at 0.
> 차수 3 + 2 = 5 || degree 3 + 2 = 5
> x = 0 은 중복도 3, 홀수 → 납작하게 지나간다 || multiplicity 3 at 0, odd → flattens and crosses
? 실수 계수 4차식의 근이 2, 2, 3 + i 일 때 나머지 근은? // A degree 4 polynomial with real coefficients has zeros 2, 2, 3 + i. What is the other?
> 허근은 짝으로 || complex zeros come in pairs
> 3 − i
? 그래프가 x = −2 에서 튕기고 x = 1 에서 통과하며 (0, −8)을 지나는 3차식은? // A cubic bounces at x = −2, crosses at x = 1 and passes (0, −8). Find it.
> y = a(x + 2)^2(x − 1)
> −8 = a × 4 × (−1) → a = 2
> y = 2(x + 2)^2(x − 1)
! (x + 1) 의 근은 1 :: −1 // (x + 1) has zero 1 :: It is −1
! 튕기면 근이 아니다 :: 닿으므로 근이다 // A bounce is not a zero :: It touches, so it is
! 4차식은 x축과 꼭 네 번 만난다 :: 겹친 근과 허근 때문에 적을 수 있다 // A quartic meets the axis 4 times :: Repeats and complex zeros can make it fewer
& (x − 5)⁴은 x = 5에서? :: 튕긴다 // (x − 5)⁴ at x = 5? :: Bounces
& y = x²(x + 3)의 차수는? :: 3 // Degree of y = x²(x + 3)? :: 3
& 근이 2i면 또 다른 근은? (실수 계수) :: −2i // Zero 2i with real coefficients: another? :: −2i
* 홀수 번 겹치면 통과, 짝수 번 겹치면 튕김. // Odd multiplicity crosses, even bounces.
# 양 끝의 모습
~ 우주에서 지구를 보면 산도 골짜기도 안 보이고 둥근 모양만 보여요. 그래프도 아주 멀리서 보면 가장 센 항 하나만 보여요! // From space you see no hills or valleys, only the round Earth. Seen from far away a graph shows only its strongest term!
= 가장 센 항만 남는다 // Only the strongest term counts
$ x → ±∞ :  f(x) ≈ ax^n
@ tb; x,10,100,1000/x^3,1000,10^6,10^9/100x,1000,10^4,10^5 :: 10에서는 비기지만 1000에서는 만 배 차이 // A tie at 10, but 10,000 times bigger at 1000
= 네 가지 모습 // Four pictures
% 차수 ; a > 0 ; a < 0 / 짝수 ; 양 끝 모두 위 ; 양 끝 모두 아래 / 홀수 ; 왼쪽 아래, 오른쪽 위 ; 왼쪽 위, 오른쪽 아래 // degree ; a > 0 ; a < 0 / even ; both ends up ; both ends down / odd ; left down, right up ; left up, right down
@ gr; -2.2,2.2,-5,5; P1,0,-1.5,0; P-1,0,2,0,1 :: 파랑 3차 (a > 0): 왼쪽 아래, 오른쪽 위. 빨강 4차 (a < 0): 둘 다 아래 // Blue cubic, a > 0: down then up. Red quartic, a < 0: both down
= 분수함수의 끝 // Ends of rational functions
% 차수 비교 ; 끝에서 / 위 < 아래 ; 0에 다가간다 / 위 = 아래 ; 최고차항 계수의 비에 다가간다 / 위 > 아래 ; ±∞ 로 간다 // compare degrees ; far out / top < bottom ; towards 0 / top = bottom ; towards the ratio of leading coefficients / top > bottom ; to ±∞
? y = −2x^4 + 5x 의 양 끝은? // Describe the ends of y = −2x^4 + 5x.
> 최고차항 −2x^4: 짝수, 음수 || leading term −2x^4: even, negative
> 양 끝 모두 −∞ || both ends to −∞
? y = x^3 − 100x 는 x → −∞ 일 때? // y = x^3 − 100x as x → −∞?
> x^3 만 본다: 홀수, 양수 || look at x^3: odd, positive
> y → −∞
? y = {4x^2 + 1|2x^2 − 3} 는 x → ∞ 일 때? // y = {4x^2 + 1|2x^2 − 3} as x → ∞?
> 차수가 같다 → {4|2} || equal degrees → {4|2}
> 2에 다가간다 || towards 2
? 다항함수 f가 lim (x→∞) f(x) = −∞, lim (x→−∞) f(x) = ∞ 이고 근이 0(중복도 2)과 3뿐인 3차식입니다. f(2) = 8일 때 식은? // A cubic f has f → −∞ on the right, f → ∞ on the left, and only the zeros 0, twice, and 3. With f(2) = 8, find f.
> 홀수 차수, a < 0 || odd degree, a < 0
> f(x) = ax^2(x − 3),  8 = a × 4 × (−1) → a = −2
> f(x) = −2x^2(x − 3)
! 상수항이 끝을 정한다 :: 최고차항이 정한다 // The constant decides the ends :: The leading term does
! 먼저 쓴 항이 최고차항 :: 차수가 가장 큰 항 // The first written term leads :: The one with the highest degree
! 점근선은 절대 넘지 못한다 :: 수평점근선은 가운데서 넘을 수 있다 // Asymptotes are never crossed :: A horizontal one may be, in the middle
& y = 3x⁵의 왼쪽 끝은? :: −∞ // Left end of y = 3x⁵? :: −∞
& y = 7 − x²의 양 끝은? :: 둘 다 −∞ // Ends of y = 7 − x²? :: Both −∞
& {x|x² + 1}의 끝은? :: 0 // {x|x² + 1} far out? :: 0
* 멀리서는 최고차항만 보인다: 차수의 홀짝과 부호. // From afar only the leading term shows: odd or even, and its sign.
# 구멍과 점근선
~ 다리를 건너다 널빤지 하나만 빠져 있으면 "구멍", 다리가 아예 끊겨 절벽이면 "점근선"이에요. 둘 다 못 가는 곳이지만 느낌이 전혀 달라요! // One missing plank in a bridge is a hole; a cliff where it breaks off is an asymptote. You can stand on neither, yet they are very different!
= 약분되면 구멍, 남으면 절벽 // Cancelled: hole. Left over: cliff.
% 분모가 0인 까닭 ; 그래프 / 분자와 약분되어 사라진다 ; 구멍 하나 / 약분해도 분모에 남는다 ; 세로 점근선 // the zero in the denominator ; graph / cancels with the top ; one hole / still there after cancelling ; vertical asymptote
@ gr; -3.5,3.5,-2,6; P1,2; o1,3 :: y = {(x − 1)(x + 2)|x − 1} 은 직선 y = x + 2 에서 점 (1, 3) 하나만 빠진 것 // y = {(x − 1)(x + 2)|x − 1} is the line y = x + 2 with just (1, 3) missing
- 위아래를 인수분해해요. // Factor top and bottom.
- 약분해요. 사라진 인수의 근 → 구멍 (높이는 약분한 식에 넣어서) // Cancel. Zeros of lost factors → holes; find their height in the reduced form.
- 남은 분모의 근 → 세로 점근선 // Zeros of what is left below → vertical asymptotes.
= 비스듬한 점근선 // Slant asymptotes
$ {x^2 + 1|x} = x + {1|x} → y = x
@ tb; x,1,2,10,100/{x^2 + 1|x},2,2.5,10.1,100.01/x,1,2,10,100 :: 아래 둘의 차이는 {1|x}. 멀리 갈수록 사라져 직선 y = x 에 붙는다 // The last two rows differ by {1|x}, which fades, so the curve hugs y = x
+ 분자가 분모보다 딱 한 차수 높으면 나눗셈을 해요. 몫이 점근선이고, 나머지 부분은 멀리서 사라져요. // If the top is exactly one degree higher, divide. The quotient is the asymptote and the remainder fades away.
? y = {(x − 1)(x + 2)|x − 1} 의 그래프는? // Describe the graph of y = {(x − 1)(x + 2)|x − 1}.
> 약분하면 y = x + 2 || cancel: y = x + 2
> x = 1 에서 구멍, 높이 3 || hole at x = 1, height 3
> 직선에서 (1, 3)이 빠진 것 || a line without (1, 3)
? y = {x + 4|x^2 − 16} 의 세로 점근선은? // Find the vertical asymptote of y = {x + 4|x^2 − 16}.
> {x + 4|(x − 4)(x + 4)} = {1|x − 4}
> x = 4 :: x = −4 는 구멍 // x = −4 is a hole
? y = {x^2 + 1|x} 의 비스듬한 점근선은? // Find the slant asymptote of y = {x^2 + 1|x}.
> x + {1|x}
> y = x
? y = {2x^2 − 3x − 2|x^2 − 4} 의 구멍과 점근선을 모두 구하세요. // Find every hole and asymptote of y = {2x^2 − 3x − 2|x^2 − 4}.
> {(2x + 1)(x − 2)|(x + 2)(x − 2)} = {2x + 1|x + 2}
> 구멍: x = 2, 높이 {5|4} || hole: x = 2, height {5|4}
> 세로 점근선 x = −2,  수평점근선 y = 2 || vertical asymptote x = −2,  horizontal y = 2
! 분모가 0이면 늘 점근선 :: 약분되면 구멍 // A zero below is always an asymptote :: If it cancels it is a hole
! 구멍의 높이는 0 :: 약분한 식에 넣어 구한다 // Holes have height 0 :: Substitute in the reduced form
! 약분했으니 구멍도 없다 :: 원래 식에 없는 점은 여전히 없다 // Cancelled, so no hole :: What the original lacks is still missing
& {x² − 9|x − 3}의 구멍의 높이는? :: 6 // Height of the hole in {x² − 9|x − 3}? :: 6
& {1|x + 5}의 세로 점근선은? :: x = −5 // Vertical asymptote of {1|x + 5}? :: x = −5
& {x² + 3x + 1|x}의 비스듬한 점근선은? :: y = x + 3 // Slant asymptote of {x² + 3x + 1|x}? :: y = x + 3
* 약분되면 구멍, 분모에 남으면 세로 점근선, 나눈 몫이 비스듬한 점근선. // Cancels: hole. Stays: vertical asymptote. Quotient: slant asymptote.`;

  W.pc2 = `
# 더하기 모형과 곱하기 모형
~ 용돈을 매달 1000원씩 올려 줄까, 10%씩 올려 줄까? 처음엔 비슷해도 몇 년 뒤엔 하늘과 땅 차이! 더하기 세상과 곱하기 세상의 차이예요. // A raise of 1000 won a month or 10% a month? Alike at first, worlds apart in a few years. That is adding against multiplying.
= 표에서 알아보기 // Spot it in a table
@ tb; x,0,1,2,3/+ 3,4,7,10,13/× 2,4,8,16,32 :: 같은 4에서 출발해도 곧 벌어진다 // Both start at 4 but soon part
- 이웃한 값을 빼 보고 일정하면 일차함수 y = a + dx // Subtract neighbours: constant means linear, y = a + dx.
- 이웃한 값을 나눠 보고 일정하면 지수함수 y = a × r^x // Divide neighbours: constant means exponential, y = a × r^x.
@ gr; -0.5,5,-4,36; P3,4; E2,0,4; p0,4 :: 파랑은 더하기, 빨강은 곱하기 // Blue adds, red multiplies
= 퍼센트는 곱하기 // Percent means multiply
% 말 ; 곱하는 수 r / 매년 4% 는다 ; 1.04 / 매년 15% 준다 ; 0.85 / 2배가 된다 ; 2 / 절반이 된다 ; 0.5 // words ; multiplier r / up 4% a year ; 1.04 / down 15% a year ; 0.85 / doubles ; 2 / halves ; 0.5
= x도 y도 곱이면 // When x multiplies too
$ x가 2배일 때 y가 늘 4배 → y = ax^2 // x doubles, y always × 4 → y = ax^2
% x는 ; y는 ; 모형 / 더하기 ; 더하기 ; 일차 / 더하기 ; 곱하기 ; 지수 / 곱하기 ; 더하기 ; 로그 / 곱하기 ; 곱하기 ; 거듭제곱 y = ax^n // x ; y ; model / adds ; adds ; linear / adds ; multiplies ; exponential / multiplies ; adds ; logarithmic / multiplies ; multiplies ; power, y = ax^n
? x = 0, 1, 2, 3 일 때 y = 4, 7, 10, 13 이면? // y = 4, 7, 10, 13 at x = 0, 1, 2, 3. Which model?
> 차이가 늘 3 || the difference is always 3
> y = 4 + 3x
? x = 0, 1, 2 일 때 y = 80, 60, 45 이면? // y = 80, 60, 45 at x = 0, 1, 2. Which model?
> 60 ÷ 80 = 0.75,  45 ÷ 60 = 0.75
> y = 80 × 0.75^x
? 매년 4%씩 느는 인구 5000명의 x년 뒤 식은? // A town of 5000 grows 4% a year. What is its size after x years?
> 1년마다 × 1.04 || × 1.04 each year
> y = 5000 × 1.04^x
? 세균이 3시간마다 2배가 됩니다. 처음 500마리일 때 t시간 뒤의 식과 1시간마다 늘어나는 비율은? // Bacteria double every 3 hours, starting at 500. Write the rule after t hours and find the hourly growth.
> y = 500 × 2^(t/3) :: 3시간에 지수가 1 커진다 // The power grows by 1 in 3 hours
> 1시간: 2^(1/3) ≈ 1.26 || 1 hour: 2^(1/3) ≈ 1.26
> 1시간에 약 26% || about 26% an hour
! 4% 늘면 × 0.04 :: × 1.04 // Up 4% is × 0.04 :: × 1.04
! 10% 늘고 10% 줄면 그대로 :: 1.1 × 0.9 = 0.99, 조금 준다 // Up 10%, down 10% is no change :: 1.1 × 0.9 = 0.99, a little less
! 늘어나면 모두 지수함수 :: 더해지는지 곱해지는지 본다 // All growth is exponential :: Check: adding or multiplying?
& 5, 10, 20, 40은? :: 지수 (×2) // 5, 10, 20, 40? :: Exponential, × 2
& 20% 할인은 곱하기? :: 0.8 // 20% off multiplies by? :: 0.8
& 100, 90, 80, 70은? :: 일차 (−10) // 100, 90, 80, 70? :: Linear, −10
* 빼서 일정하면 일차, 나눠서 일정하면 지수. // Constant differences: linear. Constant ratios: exponential.
# 로그 모형
~ 피아노에서 한 옥타브 올라갈 때마다 소리의 진동수는 2배! 진동수는 "곱하기"로 커지는데 우리 귀는 "한 칸 위"라고 느껴요. 귀는 로그로 들어요. // Each octave up doubles the frequency, but the ear hears just one step up. Your ears work in logs.
= 곱할 때 더해진다 // Multiply in, add out
$ f(cx) = f(x) + k
@ gr; -0.5,10,-1,5; L2,0,0; p1,0; p2,1; p4,2; p8,3 :: y = log_2 x. x가 2배가 될 때마다 y는 1씩 // y = log_2 x: each doubling of x adds 1 to y
- 처음에는 쑥쑥, 갈수록 천천히. 하지만 끝없이 늘어요! // Quick at first, slower later, but it never stops!
= 표에서 알아보기 // Spot it in a table
@ tb; x,1,3,9,27/y,5,9,13,17 :: x는 × 3, y는 + 4 → y = 5 + 4 log_3 x // x × 3, y + 4 → y = 5 + 4 log_3 x
- x = 1 일 때의 y가 상수 a (log 1 = 0) // The y at x = 1 is the constant a, as log 1 = 0.
- x가 c배일 때 k만큼 늘면 y = a + k log_c x // If × c adds k, then y = a + k log_c x.
= 생활 속의 로그 자 // Log rulers in life
% 자 ; 1 커지면 / 산성도 pH ; 산의 농도가 {1|10} / 지진 규모 ; 흔들림이 10배 / 소리 (10 dB) ; 세기가 10배 / 별의 등급 ; 약 2.5배 어두워진다 // scale ; one step up means / pH ; {1|10} of the acid / earthquake magnitude ; 10 times the shaking / sound, 10 dB ; 10 times the intensity / star magnitude ; about 2.5 times dimmer
? y = 3 + 2 log_2 x 에서 x가 2배가 되면 y는? // In y = 3 + 2 log_2 x, what happens to y when x doubles?
> log_2 (2x) = log_2 x + 1
> 2 × 1 = 2 만큼 커진다 || it grows by 2 × 1 = 2
? x = 1, 3, 9, 27 일 때 y = 5, 9, 13, 17 이면? // y = 5, 9, 13, 17 at x = 1, 3, 9, 27. Which model?
> x가 3배일 때마다 + 4 || + 4 for each × 3
> y = 5 + 4 log_3 x
? 산성도 pH = −log(농도)에서 농도가 100배가 되면 pH는? // pH = −log(concentration). The concentration becomes 100 times as large. What happens to pH?
> −log(100c) = −log c − 2
> 2 작아진다 || it drops by 2
? 어떤 앱의 사용자 수 y(만 명)가 y = a + b log x (x는 개월) 이고 1개월에 3, 100개월에 11입니다. 1000개월에는? // An app has y = a + b log x users, in ten-thousands, after x months: 3 at month 1 and 11 at month 100. What at month 1000?
> x = 1 : a = 3
> x = 100 : 3 + 2b = 11 → b = 4
> 3 + 4 × 3 = 15 → 15만 명 || 3 + 4 × 3 = 15 → 150,000
! 로그함수는 어딘가에서 멈춘다 :: 느리지만 끝없이 는다 // Logs level off :: Slow, but without end
! x가 2배면 y도 2배 :: 일정한 만큼 더해진다 // x doubles so y doubles :: A fixed amount is added
! 규모 7은 규모 5의 1.4배 :: 흔들림은 100배 // Magnitude 7 is 1.4 times magnitude 5 :: 100 times the shaking
& y = log x에서 x가 10배면? :: 1 커진다 // y = log x, x × 10? :: Up 1
& log 1은? :: 0 // log 1? :: 0
& pH 3은 pH 5보다 산이 몇 배? :: 100 // pH 3 has how many times the acid of pH 5? :: 100
* x에 곱하면 y에 더해지는, 지수함수의 거울. // Multiply x, add to y: the mirror of an exponential.
# 세미로그 그래프
~ 개미와 코끼리를 한 그림에 같은 비율로 그릴 수 있을까요? 눈금이 "10배씩" 커지는 특별한 종이라면 가능해요! // Can an ant and an elephant share one chart? Yes, on special paper whose marks go up ten times each!
= 눈금이 곱하기 // Marks that multiply
@ tb; x,0,1,2,3/y,5,50,500,5000/log y,0.7,1.7,2.7,3.7 :: y = 5 × 10^x 은 폭발하지만 log y는 1씩 얌전히 커진다 // y = 5 × 10^x explodes while log y steps politely by 1
$ log y = log a + x log b
- 세로 눈금만 1, 10, 100, 1000 … 으로 그려요. // Only the vertical marks go 1, 10, 100, 1000, …
- 지수함수 y = ab^x 이 직선이 돼요: 기울기 log b, y절편 log a // An exponential y = ab^x turns straight: slope log b, intercept log a.
= 직선에서 지수함수로 // From the line back
@ ex; log y = 2 + 0.3x; y = 10^(2 + 0.3x); y = 10² × (10^(0.3))^x; y ≈ 100 × 2^x :: 양쪽을 10의 지수로 올린다 // Raise 10 to both sides
= 모양을 읽기 // Read the shape
% 세미로그 그래프 ; 원래 자료 / 직선 (오르막) ; 지수 증가 / 직선 (내리막) ; 지수 감소 / ∩ 로 휜다 ; 늘지만 늘어나는 비율이 줄어든다 / 더 가파른 직선 ; 더 큰 배수로 는다 // semi-log graph ; the data / rising line ; exponential growth / falling line ; exponential decay / ∩ bend ; grows, but by a shrinking ratio / steeper line ; a bigger multiplier
? log y = 2 + 0.3x 를 지수함수로 바꾸세요. (10^(0.3) ≈ 2) // Turn log y = 2 + 0.3x into an exponential. (10^(0.3) ≈ 2)
> y = 10^2 × (10^(0.3))^x
> y = 100 × 2^x
? y = 5 × 10^x 의 세미로그 직선의 기울기는? // What is the slope of y = 5 × 10^x on a semi-log plot?
> log y = log 5 + x
> 1
? 세미로그 그래프가 직선이 아니라 ∩ 모양이면 무슨 뜻일까요? // A semi-log plot bends like ∩. What does that mean?
> 기울기 = 늘어나는 비율이 작아진다 || the slope, the growth ratio, is shrinking
> 지수함수보다 느리게 는다 || slower than exponential
? 세미로그 직선이 (0, log y = 1)과 (4, log y = 3)을 지납니다. y의 식과 x = 6 일 때의 y는? // A semi-log line passes x = 0, log y = 1 and x = 4, log y = 3. Find y, and its value at x = 6.
> 기울기 {3 − 1|4} = {1|2} → log y = 1 + {x|2} || slope {3 − 1|4} = {1|2} → log y = 1 + {x|2}
> y = 10 × 10^(x/2)
> x = 6 : 10 × 10^3 = 10000
! 직선이니 y는 일차함수 :: log y가 일차, y는 지수함수 // A line, so y is linear :: log y is linear; y is exponential
! 절편 2가 a :: log a = 2 이므로 a = 100 // The intercept 2 is a :: log a = 2, so a = 100
! 로그 눈금에도 0이 있다 :: 1, 0.1, 0.01 … 0에는 닿지 않는다 // A log scale has a 0 :: 1, 0.1, 0.01 … never reaching 0
& log y = 3이면 y는? :: 1000 // log y = 3: y? :: 1000
& y = 2^x의 세미로그 그래프는? :: 직선 // Semi-log plot of y = 2^x? :: A line
& 로그 눈금에서 10에서 1000까지는 몇 칸? :: 2 // Steps from 10 to 1000 on a log scale? :: 2
* 세로 눈금을 로그로 바꾸면 지수함수가 직선이 된다. // Put logs on the vertical axis and exponentials turn straight.
# 잔차
~ 일기예보는 25°C라고 했는데 실제로는 28°C였어요. 예보가 놓친 3°C가 잔차! 놓친 것들을 모아 보면 예보가 믿을 만한지 알 수 있어요. // The forecast said 25°C but it was 28°C. The missed 3°C is a residual. Collect the misses and you learn how good the forecast is.
= 실제 − 예상 // Actual − predicted
$ 잔차 = 실제 값 − 예상 값 // residual = actual − predicted
@ gr; -0.5,7,-1,16; P2,1; G5,9,5,11; p5,9; p2,6; G2,5,2,6 :: 점은 실제, 직선은 모형. 세로 간격이 잔차 // Dots are data, the line is the model; the vertical gaps are residuals
% 잔차 ; 점의 자리 ; 모형은 / + ; 선 위 ; 작게 예상했다 / − ; 선 아래 ; 크게 예상했다 / 0 ; 선 위에 딱 ; 정확했다 // residual ; the dot is ; the model / + ; above the line ; predicted too low / − ; below the line ; predicted too high / 0 ; on the line ; was exact
= 잔차 그림 읽기 // Reading a residual plot
@ gr; 0,8,-4,4; p1,2; p2,-1; p3,1; p4,-2; p5,1.5; p6,-1; p7,0.5 :: 무늬 없이 흩어짐 → 좋은 모형 // Scattered with no pattern → a good model
@ gr; 0,8,-4,4; p1,3; p2,0.5; p3,-1.5; p4,-2; p5,-1.5; p6,0.5; p7,3 :: ∪ 무늬 → 모형이 놓친 휘어짐이 있다. 다른 모형으로! // A ∪ pattern → the model missed a bend. Try another!
= 구하는 순서 // The steps
- x를 모형에 넣어 예상 값을 구해요. // Put x in the model for the prediction.
- 실제 값에서 예상 값을 빼요. // Subtract it from the actual value.
? 모형 y = 2x + 1, 자료 (5, 9)의 잔차는? // Model y = 2x + 1, data point (5, 9). Find the residual.
> 예상: 2 × 5 + 1 = 11 || predicted: 2 × 5 + 1 = 11
> 9 − 11 = −2
? 잔차가 +3이고 예측이 20일 때 실제 값은? // A residual is +3 and the prediction 20. Find the actual value.
> 실제 = 예상 + 잔차 || actual = predicted + residual
> 23
? 잔차가 차례로 +, −, −, −, + 로 ∪ 모양일 때? // The residuals go +, −, −, −, +, a ∪ shape. What does that say?
> 무늬가 있다 || there is a pattern
> 모형이 알맞지 않다. 휘어진 모형으로 || the model does not fit; use a curved one
? 자료 (1, 4), (2, 7), (3, 11)에 모형 A: y = 3x + 1 과 B: y = 3.5x + 0.3 을 썼습니다. 잔차의 제곱의 합이 더 작은 모형은? // For (1, 4), (2, 7), (3, 11), which has the smaller sum of squared residuals, A: y = 3x + 1 or B: y = 3.5x + 0.3?
> A: 0, 0, 1 → 1
> B: 0.2, −0.3, 0.2 → 0.04 + 0.09 + 0.04 = 0.17
> B
! 잔차 = 예상 − 실제 :: 실제 − 예상 // Residual = predicted − actual :: Actual − predicted
! 잔차가 작으면 무늬가 있어도 된다 :: 무늬가 있으면 더 나은 모형이 있다 // Small residuals excuse a pattern :: A pattern means a better model exists
! 잔차는 점과 직선의 가장 짧은 거리 :: 세로 간격 // A residual is the shortest distance :: It is the vertical gap
& 실제 15, 예상 18의 잔차는? :: −3 // Actual 15, predicted 18? :: −3
& 잔차가 양수면 점은 선의? :: 위 // Positive residual: the dot is? :: Above the line
& 무늬 없는 잔차 그림은? :: 좋은 모형 // A residual plot with no pattern? :: A good model
* 잔차 = 실제 − 예상, 무늬가 없어야 좋은 모형. // Residual = actual − predicted; no pattern means a good model.
# 모형 만들기
~ 떡볶이 가게 사장님의 고민: 값을 올리면 덜 팔리고, 내리면 남는 게 없고… 수학 모형을 만들면 딱 좋은 값이 보여요! // A snack bar owner frets: raise the price and sell less, lower it and earn nothing. Build a model and the best price appears!
= 만드는 순서 // How to build one
- 무엇을 x, 무엇을 y로 할지 단위까지 정해요. // Choose x and y, with units.
- 변하는 모습을 보고 종류를 골라요. // Pick the type from how things change.
- 아는 점을 넣어 모르는 수를 구해요. // Put in known points to find the constants.
- 뜻이 통하는 x의 범위를 정해요 (사람 수가 음수일 수는 없죠!). // Fix which x make sense: no negative people!
= 종류 고르기 // Choosing the type
% 모습 ; 모형 / 같은 만큼 변한다 ; 일차 / 올라갔다 내려온다 (또는 거꾸로) ; 이차 / 같은 비율로 변한다 ; 지수 / 처음엔 빠르고 점점 느리다 ; 로그 / 되풀이된다 ; 삼각함수 / 구간마다 규칙이 다르다 ; 조각 함수 // behaviour ; model / changes by equal amounts ; linear / up then down, or the reverse ; quadratic / changes by equal ratios ; exponential / quick then slow ; logarithmic / repeats ; trigonometric / rule differs by interval ; piecewise
= 가장 좋은 값 // The best price
$ 매출 = x(N − kx) → x = {N|2k} 에서 최대 // revenue = x(N − kx) → largest at x = {N|2k}
@ gr; -0.5,10.5,-20,150; P-5,50,0; p5,125; p0,0; p10,0 :: 매출 x(50 − 5x). 0과 10의 한가운데인 5에서 가장 크다 // Revenue x(50 − 5x) peaks at 5, halfway between 0 and 10
? 지수 모형 y = ab^x 이 (0, 3), (2, 48)을 지날 때 a, b는? // y = ab^x passes (0, 3) and (2, 48). Find a and b.
> x = 0 → a = 3
> 3b^2 = 48 → b^2 = 16
> a = 3, b = 4
? 이차 모형의 꼭짓점이 (2, 10), 한 점이 (0, 2)일 때 식은? // A quadratic model has vertex (2, 10) and passes (0, 2). Find it.
> y = a(x − 2)^2 + 10
> 2 = 4a + 10 → a = −2
> y = −2(x − 2)^2 + 10
? 택시 요금이 2 km까지 4800원, 그 뒤 1 km마다 1000원입니다. 조각 모형은? // A taxi costs 4800 won up to 2 km, then 1000 won per km. Write a piecewise model.
> 0 < x ≤ 2 : y = 4800
> x > 2 : y = 4800 + 1000(x − 2) :: 2 km를 넘은 만큼만 // Only the part past 2 km
^ x = 5 → 4800 + 3000 = 7800
? 떡볶이를 3000원에 팔면 하루 100그릇, 값을 100원 올릴 때마다 2그릇씩 덜 팔립니다. 하루 매출이 가장 큰 값은? // At 3000 won a shop sells 100 bowls a day, and each 100 won rise loses 2. Which price gives the largest revenue?
> 100원씩 n번 올리면 (3000 + 100n)(100 − 2n) || after n rises: (3000 + 100n)(100 − 2n)
> 0이 되는 n = −30, 50 → 한가운데 n = 10 || zero at n = −30, 50 → halfway n = 10
> 4000원 (80그릇, 32만 원) || 4000 won, 80 bowls, 320,000 won
! 자료 밖까지 마음껏 예상한다 :: 범위 밖은 조심 // Predicting far beyond the data :: Take care outside the range
! 조각 모형에서 1000x 를 더한다 :: 2 km를 넘은 만큼만 // Adding 1000x in the taxi model :: Only the part past 2 km
! 단위를 섞는다 :: 원과 만 원, 분과 시간을 맞춘다 // Mixing units :: Match won with won, hours with hours
& 되풀이되는 기온에는 어떤 모형? :: 삼각함수 // Model for repeating temperatures? :: Trigonometric
& y = ab^x에서 a의 뜻은? :: x = 0일 때의 값 // Meaning of a in y = ab^x? :: The value at x = 0
& x(20 − x)가 가장 큰 x는? :: 10 // x(20 − x) is largest at? :: 10
* 변하는 모습으로 종류를, 아는 점으로 수를, 뜻으로 범위를 정한다. // Behaviour picks the type, points fix the numbers, meaning sets the range.`;

  W.pc3 = `
# 역삼각함수의 구간
~ "생일이 7월인 친구 불러와!" 하면 여러 명이 뛰어와요. 한 명만 오게 하려면 "우리 반에서"라고 범위를 정해야죠. 각도 그래요. // “Bring a friend born in July!” and several come running. To get just one you must say where to look. Angles are the same.
= 답을 하나로 // Just one answer
$ −{π|2} ≤ arcsin x ≤ {π|2},  0 ≤ arccos x ≤ π
$ −{π|2} < arctan x < {π|2}
@ gr; -4,7,-1.7,1.7; S1,1,0; Y0.5; p0.5236,0.5; p2.618,0.5; p-3.665,0.5; p6.807,0.5 :: sin x = {1|2} 인 각은 끝없이 많다. arcsin은 그중 −{π|2} ~ {π|2} 의 것만 고른다 // Endlessly many angles have sin x = {1|2}; arcsin takes the one between −{π|2} and {π|2}
% 함수 ; 넣는 수 ; 나오는 각 ; 원에서 / arcsin ; −1 ~ 1 ; −90° ~ 90° ; 오른쪽 반 / arccos ; −1 ~ 1 ; 0° ~ 180° ; 위쪽 반 / arctan ; 모든 수 ; −90°와 90° 사이 ; 오른쪽 반 // function ; input ; output ; on the circle / arcsin ; −1 to 1 ; −90° to 90° ; right half / arccos ; −1 to 1 ; 0° to 180° ; top half / arctan ; any number ; between −90° and 90° ; right half
= 음수를 넣으면 // Negative inputs
- arcsin(−x) = −arcsin x,  arctan(−x) = −arctan x // arcsin(−x) = −arcsin x and arctan(−x) = −arctan x.
- arccos(−x) = π − arccos x (음수가 아니라 둔각!) // arccos(−x) = π − arccos x: obtuse, not negative!
= 갔다가 돌아오기 // There and back
+ sin(arcsin x) = x 는 늘 맞지만, arcsin(sin θ) = θ 는 θ가 −{π|2} ~ {π|2} 안에 있을 때만 맞아요. // sin(arcsin x) = x always holds, but arcsin(sin θ) = θ only if θ lies between −{π|2} and {π|2}.
? arcsin {1|2} 은? // Find arcsin {1|2}.
> sin θ = {1|2}, −{π|2} ≤ θ ≤ {π|2}
> {π|6}
? arctan (−1) 은? // Find arctan (−1).
> tan θ = −1, −{π|2} < θ < {π|2}
> −{π|4}
? arcsin (sin {5π|6}) 은? // Find arcsin (sin {5π|6}).
> sin {5π|6} = {1|2}
> arcsin {1|2} = {π|6} :: {5π|6} 은 구간 밖 // {5π|6} is out of range
? arccos (−{√(3)|2}) + arcsin (−{1|2}) 은? // Find arccos (−{√(3)|2}) + arcsin (−{1|2}).
> arccos (−{√(3)|2}) = π − {π|6} = {5π|6}
> arcsin (−{1|2}) = −{π|6}
> {4π|6} = {2π|3}
! arcsin x = {1|sin x} :: 거꾸로 묻는 함수. {1|sin x} 는 csc x // arcsin x = {1|sin x} :: It asks backwards; {1|sin x} is csc x
! arccos (−{1|2}) = −{π|3} :: {2π|3}. arccos은 음수가 없다 // arccos (−{1|2}) = −{π|3} :: {2π|3}: arccos is never negative
! arcsin 2 를 구한다 :: sin은 1을 넘지 않는다. 값이 없다 // Finding arcsin 2 :: Sine never passes 1: no value
& arccos 0은? :: {π|2} // arccos 0? :: {π|2}
& arcsin(−1)은? :: −{π|2} // arcsin(−1)? :: −{π|2}
& arctan √(3)은? :: {π|3} // arctan √(3)? :: {π|3}
* arcsin과 arctan은 오른쪽 반, arccos은 위쪽 반에서 하나만. // arcsin and arctan answer from the right half, arccos from the top half.
# 역수로 만든 세 함수
~ 친구와 자리를 바꾸듯 분수의 위아래를 바꾸면 sin, cos, tan의 거울 친구 csc, sec, cot이 나와요. 새 친구 같지만 사실은 뒤집힌 옛 친구! // Flip a fraction and sin, cos, tan turn into csc, sec, cot. They look like new friends, but they are old ones upside down!
= 짝 찾기 // Find the partner
$ csc θ = {1|sin θ},  sec θ = {1|cos θ},  cot θ = {cos θ|sin θ}
@ tb; 이름//name,짝//partner,변으로//by sides/csc,sin,{빗변|높이}//{hyp|opp}/sec,cos,{빗변|밑변}//{hyp|adj}/cot,tan,{밑변|높이}//{adj|opp} :: 셋째 글자를 보자: coSec은 Sin, seCant는 Cos, coTan은 Tan // Check the third letter: coSecant–Sin, seCant–Cos, coTangent–Tan
= 피타고라스 가족 // The Pythagoras family
@ rt; 1; tan θ; sec θ; θ :: 밑변이 1이면 높이는 tan θ, 빗변은 sec θ → 1 + tan^2 θ = sec^2 θ // With base 1 the height is tan θ and the hypotenuse sec θ → 1 + tan^2 θ = sec^2 θ
$ sin^2 θ + cos^2 θ = 1
$ 1 + tan^2 θ = sec^2 θ
$ 1 + cot^2 θ = csc^2 θ
- 첫 식을 cos^2 θ 로 나누면 둘째, sin^2 θ 로 나누면 셋째! 하나만 외워요. // Divide the first by cos^2 θ for the second, by sin^2 θ for the third. Learn just one!
= 그래프의 절벽 // Cliffs in the graph
+ sin θ 가 0인 곳에서 csc θ 는 {1|0} 이 되어 세로 점근선이 생겨요. 그리고 sin이 1 이하라 csc은 늘 1 이상이거나 −1 이하예요. // Where sin θ = 0, csc θ has a vertical asymptote. And since sine never passes 1, csc is always at least 1 or at most −1.
? sec {π|3} 은? // Find sec {π|3}.
> cos {π|3} = {1|2}
> 2
? cot {π|6} 은? // Find cot {π|6}.
> tan {π|6} = {1|√(3)}
> √(3)
? tan θ = 3 (제1사분면)일 때 sec θ는? // tan θ = 3 in quadrant 1. Find sec θ.
@ rt; 1; 3; √(10); θ
> sec^2 θ = 1 + 9 = 10
> √(10)
? {sin θ|1 + cos θ} + {1 + cos θ|sin θ} 를 간단히 하세요. // Simplify {sin θ|1 + cos θ} + {1 + cos θ|sin θ}.
> {sin^2 θ + (1 + cos θ)^2|(1 + cos θ)sin θ}
> 분자: sin^2 θ + cos^2 θ + 1 + 2 cos θ = 2(1 + cos θ) || top: sin^2 θ + cos^2 θ + 1 + 2 cos θ = 2(1 + cos θ)
> {2|sin θ} = 2 csc θ
! csc은 cos의 역수 :: sin의 역수 // csc is 1 over cos :: 1 over sin
! sec θ = {1|2} 이 될 수 있다 :: 크기가 1보다 작을 수 없다 // sec θ can be {1|2} :: Its size is never below 1
! 1 + tan θ = sec θ :: 제곱이 있어야 한다 // 1 + tan θ = sec θ :: The squares are needed
& csc 90°는? :: 1 // csc 90°? :: 1
& cot 45°는? :: 1 // cot 45°? :: 1
& sec θ = 5면 cos θ는? :: {1|5} // sec θ = 5: cos θ? :: {1|5}
* csc은 sin, sec은 cos, cot은 tan을 뒤집은 것. // csc flips sin, sec flips cos, cot flips tan.
# 합성은 직각삼각형으로
~ cos(arcsin {3|5}) … 외계어 같죠? "sin이 {3|5} 인 각이 있대. 그 각의 cos은?" 이렇게 읽으면 삼각형 하나로 끝! // cos(arcsin {3|5}) looks alien. Read it as “an angle has sine {3|5}; what is its cosine?” and one triangle settles it!
= 안쪽을 각으로 부르기 // Name the inside as an angle
@ rt; √(1 − x²); x; 1; θ :: θ = arcsin x → 높이 x, 빗변 1 // θ = arcsin x → height x, hypotenuse 1
$ cos (arcsin x) = √(1 − x^2)
- 안쪽 = θ 로 놓아요. // Call the inside θ.
- 삼각형에 두 변을 적어요. // Write two sides on a triangle.
- 피타고라스로 나머지 변! // Get the third side by Pythagoras!
- 바깥 함수를 삼각형에서 읽어요. // Read the outer function off the triangle.
= 무엇을 적을까 // Which sides?
% 안쪽 ; 두 변 ; 구할 변 / arcsin {a|c} ; 높이 a, 빗변 c ; 밑변 √(c^2 − a^2) / arccos {b|c} ; 밑변 b, 빗변 c ; 높이 √(c^2 − b^2) / arctan {a|b} ; 높이 a, 밑변 b ; 빗변 √(a^2 + b^2) // inside ; sides ; find / arcsin {a|c} ; height a, hypotenuse c ; base √(c^2 − a^2) / arccos {b|c} ; base b, hypotenuse c ; height √(c^2 − b^2) / arctan {a|b} ; height a, base b ; hypotenuse √(a^2 + b^2)
= 음수면 부호를 따로 // Handle signs separately
+ 삼각형은 크기만 알려 줘요. 안에 음수가 있으면 각이 어느 쪽에 있는지 보고 부호를 붙여요. arcsin(음수)은 제4사분면이라 cos은 여전히 +! // The triangle gives sizes only. For a negative inside see which quadrant the angle is in: arcsin of a negative is in quadrant 4, where cosine is still +!
? sin (arccos {5|13}) 은? // Find sin (arccos {5|13}).
@ rt; 5; 12; 13; θ
> 높이 = √(169 − 25) = 12 || height = √(169 − 25) = 12
> {12|13}
? tan (arcsin {8|17}) 은? // Find tan (arcsin {8|17}).
@ rt; 15; 8; 17; θ
> 밑변 = √(289 − 64) = 15 || base = √(289 − 64) = 15
> {8|15}
? cos (arctan x) 는? // Find cos (arctan x).
@ rt; 1; x; √(1 + x²); θ
> 높이 x, 밑변 1 → 빗변 √(1 + x^2) || height x, base 1 → hypotenuse √(1 + x^2)
> {1|√(1 + x^2)}
? sin (2 arcsin {3|5}) 는? // Find sin (2 arcsin {3|5}).
> θ = arcsin {3|5} → sin θ = {3|5}, cos θ = {4|5}
> sin 2θ = 2 × {3|5} × {4|5}
> {24|25}
! cos (arcsin x) = 1 − x :: √(1 − x^2)
! sin (2 arcsin x) = 2x :: 배각 공식을 쓴다 // sin (2 arcsin x) = 2x :: Use the double angle formula
! arctan {a|b} 에서 빗변이 b :: 밑변이 b // In arctan {a|b}, b is the hypotenuse :: It is the base
& sin(arcsin 0.3)은? :: 0.3 // sin(arcsin 0.3)? :: 0.3
& tan(arccos {3|5})은? :: {4|3} // tan(arccos {3|5})? :: {4|3}
& cos(arcsin(−{3|5}))은? :: {4|5} // cos(arcsin(−{3|5}))? :: {4|5}
* 안쪽을 각으로 놓고 삼각형을 그려 읽는다. // Call the inside an angle, draw the triangle, read it off.
# 덧셈정리와 배각
~ sin 75°는 표에 없어요. 하지만 75 = 45 + 30! 아는 각 둘을 섞어 새 각을 만드는 요리법이 덧셈정리예요. // sin 75° is not in the table, but 75 = 45 + 30! The sum formulas are the recipe for mixing two known angles into a new one.
= 덧셈정리 // The sum formulas
$ sin(A + B) = sin A cos B + cos A sin B
$ cos(A + B) = cos A cos B − sin A sin B
- sin은 섞어서 더하기: "싸코 + 코싸" // Sine mixes and keeps the sign: sin cos + cos sin.
- cos은 끼리끼리, 부호는 거꾸로: "코코 − 싸싸" // Cosine keeps like with like and flips the sign: cos cos − sin sin.
- 빼기 sin(A − B)이면 가운데 부호만 바꿔요. // For A − B change just the middle sign.
= A = B 를 넣으면 배각 // Put A = B
@ ex; sin(θ + θ); sin θ cos θ + cos θ sin θ; 2 sin θ cos θ :: 새로 외울 것 없이 덧셈정리에서 나온다 // Nothing new to learn: it falls out of the sum formula
$ sin 2θ = 2 sin θ cos θ,  cos 2θ = 1 − 2 sin^2 θ
% cos 2θ 의 세 얼굴 ; 언제 쓸까 / cos^2 θ − sin^2 θ ; 둘 다 알 때 / 1 − 2 sin^2 θ ; sin만 알 때 / 2 cos^2 θ − 1 ; cos만 알 때 // three faces of cos 2θ ; use when / cos^2 θ − sin^2 θ ; you know both / 1 − 2 sin^2 θ ; you know sin / 2 cos^2 θ − 1 ; you know cos
= 수로 확인 // Check with numbers
+ A = 30°, B = 60° 이면 sin 90° = 1. sin 30° + sin 60° = 0.5 + 0.87 = 1.37 이라 틀렸죠? 덧셈정리로는 {1|2} × {1|2} + {√(3)|2} × {√(3)|2} = 1. 딱 맞아요! // With A = 30°, B = 60°, sin 90° = 1. Just adding gives 0.5 + 0.87 = 1.37, wrong! The formula gives {1|2} × {1|2} + {√(3)|2} × {√(3)|2} = 1. Perfect!
? sin 75° 는? // Find sin 75°.
> sin 45° cos 30° + cos 45° sin 30°
> {√(2)|2} × {√(3)|2} + {√(2)|2} × {1|2}
> {√(6) + √(2)|4}
? sin A = {3|5} (제1사분면)일 때 sin 2A는? // sin A = {3|5} in quadrant 1. Find sin 2A.
@ rt; 4; 3; 5; A
> cos A = {4|5}
> 2 × {3|5} × {4|5} = {24|25}
? cos A = {1|3} 일 때 cos 2A는? // cos A = {1|3}. Find cos 2A.
> 2 cos^2 A − 1 = {2|9} − 1
> −{7|9}
? sin A = {4|5}, cos B = {12|13} 이고 둘 다 제1사분면일 때 cos(A − B)는? // sin A = {4|5} and cos B = {12|13}, both in quadrant 1. Find cos(A − B).
> cos A = {3|5},  sin B = {5|13}
> cos A cos B + sin A sin B = {36|65} + {20|65} :: 빼기이므로 가운데가 + // A minus inside, so a plus in the middle
> {56|65}
! sin(A + B) = sin A + sin B :: 섞어서 곱해야 한다 // sin(A + B) = sin A + sin B :: You must cross-multiply
! cos(A + B) = cos A cos B + sin A sin B :: 가운데는 − // cos(A + B) = cos A cos B + sin A sin B :: The middle is −
! sin 2θ = 2 sin θ :: cos θ 도 곱한다 // sin 2θ = 2 sin θ :: Times cos θ too
& sin 20° cos 10° + cos 20° sin 10°는? :: {1|2} // sin 20° cos 10° + cos 20° sin 10°? :: {1|2}
& 2 sin 15° cos 15°는? :: {1|2} // 2 sin 15° cos 15°? :: {1|2}
& sin θ = {1|2}이면 cos 2θ는? :: {1|2} // sin θ = {1|2}: cos 2θ? :: {1|2}
* sin은 섞어 더하고, cos은 끼리끼리 빼고, 같은 각이면 배각. // Sine: mix and add. Cosine: match and subtract. Same angle: double.
# 삼각방정식
~ 대관람차가 높이 30 m를 지나는 때는? 올라갈 때 한 번, 내려올 때 한 번! 그리고 다음 바퀴에도 또… 그래서 답이 여럿이에요. // When is a Ferris wheel at 30 m? Once going up, once coming down, and again next turn… so there are many answers.
= 한 바퀴에 두 번 // Twice per turn
@ gr; -0.5,7,-1.5,1.5; S1,1,0; Y0.5; p0.5236,0.5; p2.618,0.5; p6.807,0.5 :: sin x = {1|2} 은 {π|6} 과 π − {π|6} = {5π|6} // sin x = {1|2} at {π|6} and π − {π|6} = {5π|6}
$ sin x = k → x = α, π − α
$ cos x = k → x = α, 2π − α
$ tan x = k → x = α, π + α
+ sin은 높이라 좌우 대칭, cos은 가로라 위아래 대칭이라고 생각하면 외우지 않아도 돼요. // Sine is height, so mirror left–right; cosine is across, so mirror up–down. No need to memorise.
= 푸는 순서 // The steps
- sin x 를 한 글자처럼 보고 먼저 그 값을 구해요. // Treat sin x as one letter and find its value.
- 한 바퀴 안의 각을 모두 찾아요. // Find every angle in one turn.
- 범위가 없으면 + 2πn (tan은 + πn), n은 정수 // With no range add 2πn, or πn for tan, n an integer.
= 각이 2x 이면 // If the angle is 2x
+ 0 ≤ x < 2π 이면 0 ≤ 2x < 4π. 두 바퀴를 살펴야 하니 답도 두 배! 2x의 답을 모두 찾은 뒤에 2로 나눠요. // If 0 ≤ x < 2π then 0 ≤ 2x < 4π: two turns and twice the answers. Find all for 2x, then halve.
? 0 ≤ x < 2π 에서 cos x = {1|2} 의 해는? // Solve cos x = {1|2} for 0 ≤ x < 2π.
> α = {π|3}
> 2π − {π|3} = {5π|3}
> {π|3}, {5π|3}
? 0 ≤ x < 2π 에서 2 sin^2 x = sin x 의 해는? // Solve 2 sin^2 x = sin x for 0 ≤ x < 2π.
> sin x(2 sin x − 1) = 0 :: sin x 로 나누지 않는다! // Do not divide by sin x!
> sin x = 0 → 0, π
> sin x = {1|2} → {π|6}, {5π|6}
? tan x = 1 의 모든 해는? // Find every solution of tan x = 1.
> α = {π|4}, 주기 π || α = {π|4}, period π
> {π|4} + πn (n은 정수) || {π|4} + πn, n an integer
? 0 ≤ x < 2π 에서 sin 2x = cos x 의 해는? // Solve sin 2x = cos x for 0 ≤ x < 2π.
> 2 sin x cos x − cos x = 0 → cos x(2 sin x − 1) = 0
> cos x = 0 → {π|2}, {3π|2}
> sin x = {1|2} → {π|6}, {5π|6}
! 계산기의 답 하나만 쓴다 :: 한 바퀴에 보통 두 개 // Giving only the calculator’s answer :: Usually two per turn
! 양쪽을 sin x 로 나눈다 :: 해 sin x = 0 을 잃는다 // Dividing by sin x :: You lose sin x = 0
! sin 2x = 1 → x = {1|2} :: 2x = {π|2} → x = {π|4}, … // sin 2x = 1 → x = {1|2} :: 2x = {π|2} → x = {π|4}, …
& 0 ≤ x < 2π, sin x = 1의 해는? :: {π|2} // sin x = 1, 0 ≤ x < 2π? :: {π|2}
& 0 ≤ x < 2π, sin x = 2의 해는? :: 없다 // sin x = 2, 0 ≤ x < 2π? :: None
& 0 ≤ x < 2π, cos x = −1의 해는? :: π // cos x = −1, 0 ≤ x < 2π? :: π
* 한 바퀴 안의 답을 모두 찾고, 범위가 없으면 주기를 더한다. // Find every answer in a turn; with no range, add the period.`;

  W.pc4 = `
# 극좌표
~ 보물 지도: "큰 나무에서 북쪽을 보고 열 걸음!" 방향과 거리만으로 자리를 말하는 해적식 좌표, 그것이 극좌표예요. // Pirate directions: from the big tree, face north, ten paces! A direction and a distance are all you need. Those are polar coordinates.
= 방향 보고 걷기 // Face and walk
@ rt; x; y; r; θ :: 방향 θ를 보고 r만큼 걸어간 자리. 가로 x, 세로 y인 직각삼각형 // Face θ and walk r: a right triangle, x across and y up
$ x = r cos θ,  y = r sin θ
$ r^2 = x^2 + y^2,  tan θ = {y|x}
- 원점에서 오른쪽을 보고 서요 (θ = 0). // Stand at 0 facing right, θ = 0.
- 시계 반대 방향으로 θ만큼 돌아요. // Turn θ anticlockwise.
- r만큼 앞으로 걸어요. // Walk r forwards.
= 두 좌표의 성격 // Two kinds of address
% 견주기 ; 직교좌표 (x, y) ; 극좌표 (r, θ) / 말하는 법 ; 옆으로 3, 위로 4 ; 저 방향으로 5 / 잘하는 것 ; 네모난 것, 길거리 ; 둥근 것, 레이더 / 한 점의 이름 ; 하나 ; 끝없이 많다 // compare ; Cartesian (x, y) ; polar (r, θ) / says ; 3 across, 4 up ; 5 that way / good for ; squares, streets ; round things, radar / names of a point ; one ; endlessly many
= 사분면을 꼭 확인 // Always check the quadrant
+ tan θ = {y|x} 만 보면 (3, −3)과 (−3, 3)이 똑같이 −1이에요. 점을 찍어 보고 어느 쪽인지 골라요. // By tan θ = {y|x} alone both (3, −3) and (−3, 3) give −1. Plot the point and choose the right direction.
? (2, {π|2}) 를 직교좌표로 바꾸세요. // Change the polar point (2, {π|2}) to Cartesian.
> x = 2 cos {π|2} = 0
> y = 2 sin {π|2} = 2
> (0, 2)
? 직교좌표 (−3, 3)을 극좌표로 바꾸세요. // Change the Cartesian point (−3, 3) to polar.
> r = √(9 + 9) = 3√(2)
> 제2사분면, tan θ = −1 → θ = {3π|4} || quadrant 2, tan θ = −1 → θ = {3π|4}
> (3√(2), {3π|4})
? (4, π) 와 (4, 0) 사이의 거리는? // How far apart are (4, π) and (4, 0)?
> 원점의 양쪽으로 4씩 || 4 on each side of 0
> 8
? 레이더에 배 A가 (6, {π|6}), 배 B가 (6, {π|2}) 에 보입니다. 두 배 사이의 거리는? // Radar shows ship A at (6, {π|6}) and ship B at (6, {π|2}). How far apart are they?
> 사이의 각 {π|2} − {π|6} = {π|3}, 두 변이 6 || angle between {π|2} − {π|6} = {π|3}, both sides 6
> 정삼각형! || an equilateral triangle!
> 6
! θ = arctan {y|x} 를 그대로 쓴다 :: 왼쪽 반이면 π를 더한다 // Using arctan {y|x} as it is :: Add π in the left half
! x = r sin θ :: x는 cos, y는 sin // x = r sin θ :: x has cos, y has sin
! (r, θ)에서 θ가 먼저 :: 거리 r이 먼저 // θ comes first :: r comes first
& (5, 0)의 직교좌표는? :: (5, 0) // Cartesian form of polar (5, 0)? :: (5, 0)
& (6, 8)의 r은? :: 10 // r for (6, 8)? :: 10
& (3, π)는 어디? :: (−3, 0) // Where is (3, π)? :: (−3, 0)
* 방향을 보고 거리만큼 걷는다: x = r cos θ, y = r sin θ. // Face the way and walk: x = r cos θ, y = r sin θ.
# 이름이 여러 개인 점
~ 제자리에서 한 바퀴 돌면 다시 같은 쪽을 봐요. 뒤로 돌아서 뒷걸음질해도 결국 같은 자리! 한 점의 별명이 끝없이 많은 까닭이에요. // Spin once and you face the same way. Turn round and walk backwards and you end up at the same spot too! So one point has endless nicknames.
= 별명 만드는 두 방법 // Two ways to rename
$ (r, θ) = (r, θ + 2π) = (−r, θ + π)
- 한 바퀴 더: θ에 2π를 더하거나 빼요. // One more turn: add or subtract 2π.
- 뒤돌아 뒷걸음: θ에 π를 더하고 r의 부호를 바꿔요. // About-turn and backwards: add π and flip the sign of r.
@ tb; r,3,3,−3,−3/θ,{π|4},{9π|4},{5π|4},−{3π|4} :: 네 이름이 모두 같은 점! // Four names, one point!
= 음수 r 읽기 // Reading a negative r
+ (−2, 0)은 "오른쪽을 보고 뒤로 2걸음", 그래서 (−2, 0). (−2, {π|2})는 "위를 보고 뒤로 2걸음"이니 아래쪽 (0, −2)예요. // (−2, 0): face right, two steps back, so (−2, 0). (−2, {π|2}): face up, two steps back, so (0, −2).
% 하고 싶은 것 ; 방법 / θ를 0 ~ 2π 로 ; 2π를 더하거나 뺀다 / r의 부호 바꾸기 ; r을 −r, θ에 π를 더하거나 뺀다 // want ; do / θ between 0 and 2π ; add or subtract 2π / flip the sign of r ; −r and θ ± π
= 원점은 특별하다 // The origin is special
+ r = 0 이면 어느 쪽을 봐도 제자리예요. 그래서 (0, θ)는 θ가 무엇이든 원점! 두 곡선의 만나는 점을 찾을 때 원점은 따로 확인해야 해요. // With r = 0 you stay put whichever way you face, so (0, θ) is the origin for every θ. When finding where curves meet, check the origin separately.
? (3, {π|4}) 와 같은 점을 r < 0 으로 나타내면? // Name the point (3, {π|4}) with r < 0.
> r → −3, θ → {π|4} + π
> (−3, {5π|4})
? (−2, 0)은 직교좌표로 어디? // Where is the polar point (−2, 0) in Cartesian?
> 오른쪽을 보고 뒤로 2 || face right, two back
> (−2, 0)
? (5, −{π|3}) 를 0 ≤ θ < 2π 로 나타내면? // Rename (5, −{π|3}) with 0 ≤ θ < 2π.
> −{π|3} + 2π = {5π|3}
> (5, {5π|3})
? (−4, {2π|3}) 를 r > 0, 0 ≤ θ < 2π 로 나타내고 직교좌표로도 바꾸세요. // Rename (−4, {2π|3}) with r > 0 and 0 ≤ θ < 2π, then give its Cartesian form.
> θ + π = {5π|3} → (4, {5π|3})
> x = 4 cos {5π|3} = 2,  y = 4 sin {5π|3} = −2√(3)
> (2, −2√(3))
! (−r, θ) = (r, −θ) :: (r, θ + π) // (−r, θ) = (r, −θ) :: (r, θ + π)
! (−3, θ)는 없는 점 :: 반대 방향으로 3 // (−3, θ) does not exist :: 3 in the opposite direction
! 이름이 다르면 다른 점 :: 직교좌표로 바꿔 비교한다 // Different names, different points :: Compare in Cartesian form
& (2, {π|3} + 2π)는? :: (2, {π|3}) // (2, {π|3} + 2π)? :: (2, {π|3})
& (−1, π)의 직교좌표는? :: (1, 0) // Cartesian form of (−1, π)? :: (1, 0)
& (0, {π|7})은 어디? :: 원점 // Where is (0, {π|7})? :: The origin
* 한 바퀴 더 돌거나, 뒤돌아 거꾸로 가면 같은 점. // Another full turn, or an about-turn and backwards: same point.
# 원과 직선
~ 강아지 목줄 길이가 3 m면 강아지는 기둥 둘레로 원을 그려요. 극좌표로는 r = 3, 두 글자면 끝! x^2 + y^2 = 9 보다 훨씬 짧죠? // A dog on a 3 m lead runs in a circle round the post. In polar form that is just r = 3, far shorter than x^2 + y^2 = 9!
= 가장 간단한 식 둘 // The two simplest
% 식 ; 모양 ; 까닭 / r = 3 ; 원점 중심, 반지름 3인 원 ; 거리가 늘 3 / θ = {π|4} ; 원점을 지나는 직선 y = x ; 방향이 늘 45° // equation ; shape ; why / r = 3 ; circle, centre 0, radius 3 ; the distance is always 3 / θ = {π|4} ; the line y = x through 0 ; the direction is always 45°
= 원점을 지나는 원 // Circles through the origin
$ r = 2a cos θ → 중심 (a, 0), 반지름 ∣a∣ // r = 2a cos θ → centre (a, 0), radius ∣a∣
@ gr; -1.5,6,-2.8,2.8; O2,0,2,2; G0,0,3,1.732; G3,1.732,4,0; p2,0; p3,1.732 :: r = 4 cos θ. 지름 4의 양 끝과 원 위의 점을 이으면 직각 → r = 4 cos θ // r = 4 cos θ: joining a point to both ends of the diameter 4 makes a right angle → r = 4 cos θ
- cos이면 x축 위에, sin이면 y축 위에 중심! // cos puts the centre on the x-axis, sin on the y-axis!
- 앞의 수가 "지름"이에요. 반지름은 절반! // The number in front is the diameter; halve it for the radius!
= 직선 // Lines
$ r = {c|cos θ} → 직선 x = c // r = {c|cos θ} → the line x = c
- r cos θ = c 는 x = c 라는 뜻 // r cos θ = c just says x = c.
- 마찬가지로 r = {c|sin θ} 는 y = c // Likewise r = {c|sin θ} is y = c.
? r = 4 cos θ 의 중심과 반지름은? // Find the centre and radius of r = 4 cos θ.
> r^2 = 4r cos θ → x^2 + y^2 = 4x
> (x − 2)^2 + y^2 = 4
> 중심 (2, 0), 반지름 2 || centre (2, 0), radius 2
? y = 5 를 극방정식으로 나타내면? // Write y = 5 in polar form.
> r sin θ = 5
> r = {5|sin θ}
? θ = {π|4} 를 x, y로 나타내면? // Write θ = {π|4} in x and y.
> tan θ = {y|x} = 1
> y = x
? r = 6 cos θ + 8 sin θ 는 어떤 곡선일까요? // What curve is r = 6 cos θ + 8 sin θ?
> r^2 = 6r cos θ + 8r sin θ → x^2 + y^2 = 6x + 8y
> (x − 3)^2 + (y − 4)^2 = 25
> 중심 (3, 4), 반지름 5인 원 || a circle, centre (3, 4), radius 5
! r = 4 cos θ 의 반지름은 4 :: 지름이 4 // r = 4 cos θ has radius 4 :: 4 is the diameter
! r = 3 은 직선 :: 거리가 3으로 일정한 원 // r = 3 is a line :: The distance is fixed: a circle
! r = 2 sin θ 의 중심은 x축 위 :: y축 위 (0, 1) // r = 2 sin θ has its centre on the x-axis :: On the y-axis, (0, 1)
& r = 7의 둘레는? :: 14π // Circumference of r = 7? :: 14π
& r = 10 sin θ의 중심은? :: (0, 5) // Centre of r = 10 sin θ? :: (0, 5)
& r cos θ = −2는? :: 직선 x = −2 // r cos θ = −2? :: The line x = −2
* r = a 는 원, θ = a 는 직선, r = 2a cos θ 는 원점을 지나는 원. // r = a: circle. θ = a: line. r = 2a cos θ: a circle through 0.
# 장미와 리마송
~ 식 한 줄로 꽃을 피울 수 있어요! r = 3 cos 2θ 를 그리면 꽃잎이 활짝. 식을 조금만 바꾸면 하트도 되고 달팽이도 돼요. // One line of maths can make a flower bloom! Draw r = 3 cos 2θ and petals open. Tweak it and you get a heart or a snail.
= 꽃잎 세기 // Count the petals
$ r = a sin nθ → 꽃잎이 n장(홀수) 또는 2n장(짝수) // r = a sin nθ → n petals if n is odd, 2n if even
@ tb; n,2,3,4,5/꽃잎//petals,4,3,8,5 :: 짝수면 두 배! // Even doubles it!
- 꽃잎의 길이는 a예요. // Each petal has length a.
- n = 1 이면 꽃잎 하나, 바로 원! // With n = 1 there is one petal: a circle!
= 왜 홀짝이 다를까 // Why odd and even differ
+ r이 음수가 되면 반대쪽에 그려져요. n이 홀수면 그 자리에 이미 꽃잎이 있어 겹치고, 짝수면 빈자리라 새 꽃잎이 생겨요. // Where r is negative it is drawn opposite. For odd n a petal is already there and they overlap; for even n the place is empty and a new petal appears.
= 리마송 가족 // The limaçon family
$ r = a + b cos θ
% a와 b (양수) ; 모양 / a < b ; 안쪽에 작은 고리 / a = b ; 하트 모양 (심장형) / b < a < 2b ; 살짝 파인 모양 / a ≥ 2b ; 파이지 않은 둥근 모양 // a and b, positive ; shape / a < b ; with an inner loop / a = b ; heart, a cardioid / b < a < 2b ; slightly dented / a ≥ 2b ; no dent, rounded
@ tb; θ,0,{π|2},π,{3π|2}/r,3,1,−1,1 :: r = 1 + 2 cos θ. r이 음수가 되면 안쪽 고리가 생긴다 // r = 1 + 2 cos θ: where r turns negative there is an inner loop
? r = 3 cos 2θ 의 꽃잎은 몇 장? // How many petals has r = 3 cos 2θ?
> n = 2, 짝수 || n = 2, even
> 4장 || 4
? r = 5 sin 3θ 의 꽃잎 수와 길이는? // How many petals has r = 5 sin 3θ, and how long?
> n = 3, 홀수 → 3장 || n = 3, odd → 3
> 길이 5 || length 5
? r = 1 + 2 cos θ 에 안쪽 고리가 있을까요? // Does r = 1 + 2 cos θ have an inner loop?
> b = 2 > a = 1
> cos θ = −{1|2} 에서 r = 0, 그 뒤 음수 → 있다 || r = 0 at cos θ = −{1|2}, then negative → yes
? r = 4 sin 2θ 의 첫 번째 꽃잎은 θ가 어디에서 어디까지이고, 끝점의 직교좌표는? // For which θ is the first petal of r = 4 sin 2θ drawn, and where is its tip in Cartesian form?
> sin 2θ = 0 → θ = 0, {π|2}
> 가장 긴 곳: 2θ = {π|2} → θ = {π|4}, r = 4 || longest: 2θ = {π|2} → θ = {π|4}, r = 4
> (4 cos {π|4}, 4 sin {π|4}) = (2√(2), 2√(2))
! n = 4 면 꽃잎 4장 :: 짝수면 2n = 8장 // n = 4 gives 4 petals :: Even: 2n = 8
! 꽃잎의 길이가 n :: 앞의 수 a // Petal length is n :: It is a, the number in front
! r이 음수인 곳은 그리지 않는다 :: 반대쪽에 그린다 // Skip where r is negative :: Draw it on the opposite side
& r = 2 cos 5θ의 꽃잎은? :: 5장 // Petals of r = 2 cos 5θ? :: 5
& r = 3 + 3 sin θ의 모양은? :: 하트 // Shape of r = 3 + 3 sin θ? :: A heart
& r = 1 + cos θ의 가장 큰 r은? :: 2 // Largest r of r = 1 + cos θ? :: 2
* n이 홀수면 꽃잎 n장, 짝수면 2n장. a = b 이면 하트. // Odd n: n petals. Even n: 2n. And a = b makes a heart.
# 극함수의 변화율
~ 회전목마 위에서 바깥쪽 말로 옮겨 가면 가운데에서 멀어지죠? r이 커지는지 줄어드는지만 보면 멀어지는지 가까워지는지 알 수 있어요. 단, 음수를 조심! // On a carousel, walk to the outer horses and you leave the centre. Watch whether r grows or shrinks. But beware of negatives!
= 멀어질까 가까워질까 // Further or nearer?
% r의 부호 ; r의 변화 ; 원점에서 / + ; 커진다 ; 멀어진다 / + ; 작아진다 ; 가까워진다 / − ; 커진다 (0 쪽으로) ; 가까워진다 / − ; 작아진다 (더 음수로) ; 멀어진다 // sign of r ; r is ; from the origin / + ; growing ; moving away / + ; shrinking ; coming nearer / − ; growing, towards 0 ; coming nearer / − ; shrinking, more negative ; moving away
+ 거리는 ∣r∣ 이에요. "r과 {Δr|Δθ} 의 부호가 같으면 멀어진다"라고 한 줄로 외울 수 있어요. // Distance is ∣r∣. In one line: same signs for r and {Δr|Δθ} means moving away.
= 평균변화율 // The average rate
$ {Δr|Δθ} = {f(β) − f(α)|β − α}
@ gr; -0.3,6.6,-0.8,5.8; S2,1,3; G0,3,1.571,5; p0,3; p1.571,5 :: r = 3 + 2 sin θ 를 θ를 가로로 그린 그래프. 0에서 {π|2} 까지의 기울기 // r = 3 + 2 sin θ with θ across: the slope from 0 to {π|2}
- 각이 1 라디안 늘 때 r이 평균 얼마나 변하는지예요. // It says how much r changes per radian, on average.
= 어림에 쓰기 // Use it to estimate
$ f(θ) ≈ f(α) + (평균변화율)(θ − α) // f(θ) ≈ f(α) + (average rate)(θ − α)
? r = 3 + 2 sin θ 는 0에서 {π|2} 까지 원점에서 멀어질까요? // Does r = 3 + 2 sin θ move away from the origin from 0 to {π|2}?
> r은 3에서 5로 커진다 || r grows from 3 to 5
> 늘 양수 → 멀어진다 || always positive → yes
? 위에서 r의 평균변화율은? // Find the average rate of change of r there.
> {5 − 3|π/2 − 0}
> {4|π}
? r이 −1에서 −4로 변하면 원점에서? // r changes from −1 to −4. What happens?
> ∣r∣ 은 1에서 4로 || ∣r∣ goes from 1 to 4
> 멀어진다 || it moves away
? r = 1 − 2 cos θ 가 0 ≤ θ ≤ {π|2} 에서 원점에 가까워지는 구간은? // For 0 ≤ θ ≤ {π|2}, where does r = 1 − 2 cos θ come nearer to the origin?
> θ = 0 에서 r = −1, θ = {π|2} 에서 r = 1: 계속 커진다 || r = −1 at 0, r = 1 at {π|2}: always growing
> r = 0 → cos θ = {1|2} → θ = {π|3}
> 0 ≤ θ ≤ {π|3} 에서 가까워진다 || nearer for 0 ≤ θ ≤ {π|3} :: r이 음수이면서 커지는 동안 // While r is negative and growing
! r이 커지면 늘 멀어진다 :: r이 음수면 거꾸로 // Growing r always means away :: Reversed when r is negative
! {Δr|Δθ} 는 곡선의 기울기 :: 거리가 변하는 빠르기 // {Δr|Δθ} is the slope of the curve :: It is how fast the distance changes
! θ를 도로 넣는다 :: 라디안으로 // Using degrees for θ :: Use radians
& r이 5에서 2로 변하면? :: 가까워진다 // r from 5 to 2? :: Nearer
& r = 2θ의 {Δr|Δθ}는? :: 2 // {Δr|Δθ} for r = 2θ? :: 2
& r = 4의 {Δr|Δθ}는? :: 0 // {Δr|Δθ} for r = 4? :: 0
* r과 변화율의 부호가 같으면 멀어지고, 다르면 가까워진다. // Same signs for r and its rate: away. Different: nearer.`;

  W.pc5 = `
# 매개변수함수
~ 비행기 좌석 화면에는 비행기가 지도 위 어디에 있는지가 시간에 따라 나와요. "시각을 넣으면 자리가 나오는 함수"를 우리도 만들어요! // The seat screen on a plane shows where you are as time goes by. Let us build a function that takes a time and gives a place!
= 하나 넣으면 둘이 나온다 // One in, two out
$ x = f(t),  y = g(t)
@ tb; t,0,1,2,3/x,2,3,4,5/y,0,3,6,9 :: x = t + 2, y = 3t. 시각마다 세로로 읽으면 점이 된다: (2, 0), (3, 3), (4, 6), … // x = t + 2, y = 3t. Read down for each time: (2, 0), (3, 3), (4, 6), …
- 표를 만들어요. // Make a table.
- 점을 찍어요. // Plot the points.
- t가 커지는 쪽으로 화살표! // Arrows the way t grows!
= 길이 같아도 다른 여행 // Same road, different trips
% 식 ; 길 ; 여행 / x = t, y = t^2 ; y = x^2 ; 보통 빠르기 / x = 2t, y = 4t^2 ; y = x^2 ; 2배 빠르게 / x = −t, y = t^2 ; y = x^2 ; 거꾸로 // rule ; path ; trip / x = t, y = t^2 ; y = x^2 ; normal speed / x = 2t, y = 4t^2 ; y = x^2 ; twice as fast / x = −t, y = t^2 ; y = x^2 ; backwards
= 함수가 아닌 길도 // Even paths that are not functions
@ gr; -1.5,10,-3.6,3.6; T0.25; p1,-1; p4,2; p9,-3 :: x = t^2, y = t 의 길. 한 x에 y가 둘이지만 매개변수로는 문제없다 // x = t^2, y = t: two ys for an x, but no problem for parameters
? x = t + 2, y = 3t 일 때 t = 0, 1, 2 의 점은? // x = t + 2, y = 3t: find the points at t = 0, 1, 2.
> t = 0 : (2, 0)
> t = 1 : (3, 3)
> t = 2 : (4, 6)
? x = t^2, y = t − 1 이 점 (9, 2)를 지나는 t는? // When does x = t^2, y = t − 1 pass (9, 2)?
> y: t − 1 = 2 → t = 3
> x: 3^2 = 9 → 맞다 || x: 3^2 = 9 → fits
> t = 3 :: t = −3 이면 y = −4 라 안 된다 // t = −3 gives y = −4, no good
? 같은 길을 2배 빠르게 가려면 x = t, y = t^2 을 어떻게 바꿀까요? // How do you change x = t, y = t^2 to go twice as fast along the same path?
> t 자리에 2t || put 2t for t
> x = 2t,  y = 4t^2
? 배 A는 x = 2t, y = 6 − t, 배 B는 x = t + 3, y = t 로 움직입니다. 길은 어디서 만나고, 두 배는 부딪칠까요? // Ship A moves by x = 2t, y = 6 − t and ship B by x = t + 3, y = t. Where do the paths cross, and do the ships collide?
> 길 A: y = 6 − {x|2},  길 B: y = x − 3 → x = 6, y = 3 || path A: y = 6 − {x|2},  path B: y = x − 3 → x = 6, y = 3
> A는 t = 3 에 (6, 3), B도 t = 3 에 (6, 3) || A is there at t = 3, and B too at t = 3
> t = 3 에 부딪친다! || they collide at t = 3!
! 길이 같으면 같은 움직임 :: 빠르기와 방향이 다를 수 있다 // Same path means same motion :: Speed and direction may differ
! x만 맞으면 지난다 :: x와 y가 같은 t에서 맞아야 한다 // Matching x is enough :: x and y must match at the same t
! 화살표는 늘 오른쪽 :: t가 커지는 쪽 // Arrows always point right :: They follow increasing t
& x = 3 − t, y = t에서 t = 1의 점은? :: (2, 1) // x = 3 − t, y = t at t = 1? :: (2, 1)
& x = t, y = 5의 길은? :: 가로 직선 y = 5 // Path of x = t, y = 5? :: The horizontal line y = 5
& x = 2, y = t의 길은? :: 세로 직선 x = 2 // Path of x = 2, y = t? :: The vertical line x = 2
* 시각을 넣으면 자리가 나온다: x와 y를 따로 계산한다. // Time in, place out: work out x and y separately.
# 움직임 읽기
~ 공을 비스듬히 던져요. 옆으로는 꾸준히, 위로는 올라가다 내려오죠. 두 움직임을 따로 읽으면 복잡한 길도 쉬워져요. // Throw a ball at a slant: steady sideways, up then down. Read the two motions apart and a tricky path is easy.
= x와 y를 따로 // x and y apart
% x(t) ; y(t) ; 움직임 / 커진다 ; 커진다 ; 오른쪽 위 ↗ / 커진다 ; 작아진다 ; 오른쪽 아래 ↘ / 작아진다 ; 커진다 ; 왼쪽 위 ↖ / 작아진다 ; 작아진다 ; 왼쪽 아래 ↙ // x(t) ; y(t) ; moving / grows ; grows ; right and up ↗ / grows ; shrinks ; right and down ↘ / shrinks ; grows ; left and up ↖ / shrinks ; shrinks ; left and down ↙
@ gr; -1,26,-3,19; P-0.11111,2.66667,0; p12,16,(12, 16); p24,0 :: x = 3t, y = 8t − t^2 의 길. t = 4 에 가장 높고 t = 8 에 땅에 닿는다 // The path of x = 3t, y = 8t − t^2: highest at t = 4, landing at t = 8
= 끝을 찾기 // Finding extremes
- 가장 높은 곳: y(t)가 최대인 t // Highest: the t where y(t) is largest.
- 가장 오른쪽: x(t)가 최대인 t // Furthest right: where x(t) is largest.
- 땅에 닿을 때: y(t) = 0 // On the ground: y(t) = 0.
= 평균 기울기 // Average slope
$ 기울기 = {Δy|Δt} ÷ {Δx|Δt} // slope = {Δy|Δt} ÷ {Δx|Δt}
+ 1초에 옆으로 3, 위로 6 가면 기울기는 6 ÷ 3 = 2. 시간은 약분되어 사라져요. // 3 across and 6 up each second gives slope 6 ÷ 3 = 2; the time cancels.
? x = 5 − t, y = t^2 (t > 0)는 어느 쪽으로 움직일까요? // Which way does x = 5 − t, y = t^2 move, for t > 0?
> x는 작아진다 → 왼쪽 || x shrinks → left
> y는 커진다 → 위 || y grows → up
> 왼쪽 위 || left and up
? x = 3t, y = 8t − t^2 에서 가장 높은 곳은? // Find the highest point of x = 3t, y = 8t − t^2.
> y = −(t − 4)^2 + 16 → t = 4
> (12, 16)
? 위에서 땅(y = 0)에 닿는 x는? (t > 0) // Where does it land, y = 0 with t > 0?
> t(8 − t) = 0 → t = 8
> x = 24
? x = t^2 − 4t, y = t + 1 (0 ≤ t ≤ 5)에서 가장 왼쪽 점과, 0 ≤ t ≤ 5 전체의 평균 기울기는? // For x = t^2 − 4t, y = t + 1, 0 ≤ t ≤ 5, find the leftmost point and the average slope over the whole trip.
> x = (t − 2)^2 − 4 → t = 2 에서 최소 || x = (t − 2)^2 − 4 → least at t = 2
> 가장 왼쪽 점 (−4, 3) || leftmost point (−4, 3)
> Δx = 5 − 0 = 5, Δy = 6 − 1 = 5 → 기울기 1 || Δx = 5 − 0 = 5, Δy = 6 − 1 = 5 → slope 1
! 가장 높은 곳은 t가 가장 클 때 :: y가 가장 클 때 // Highest when t is largest :: When y is largest
! x = 3t 이니 x = 4 에서 가장 높다 :: t = 4, x = 12 // Highest at x = 4 :: At t = 4, x = 12
! 기울기 = {Δx|Δy} :: {Δy|Δx} // Slope = {Δx|Δy} :: {Δy|Δx}
& x가 작아지고 y가 그대로면? :: 왼쪽 // x shrinks, y fixed? :: Left
& y = 6t − t²이 가장 큰 t는? :: 3 // y = 6t − t² is largest at t =? :: 3
& Δx = 4, Δy = −8이면 기울기는? :: −2 // Δx = 4, Δy = −8: slope? :: −2
* x는 왼쪽·오른쪽, y는 위·아래. 따로 읽고 합친다. // x says left or right, y up or down: read apart, then combine.
# 선분
~ 게임 캐릭터가 A에서 B로 스르륵 움직이는 장면! 프로그래머는 "출발 + 진행률 × 갈 길"이라고 써요. 진행률 0%면 출발, 100%면 도착! // A game character glides from A to B. The programmer writes start + progress × trip. 0% is the start, 100% the end!
= 진행률 t // t is the progress
$ x = x₁ + (x₂ − x₁)t,  y = y₁ + (y₂ − y₁)t  (0 ≤ t ≤ 1)
@ gr; -1,7.5,-0.5,6.5; G0,5,6,1; p0,5,t = 0; p3,3,t = 0.5; p6,1 :: (0, 5)에서 (6, 1)로. t는 얼마나 갔는지 // From (0, 5) to (6, 1); t is how far along you are
- 갈 길 = 도착 − 출발 (x와 y를 따로) // Trip = end − start, for x and y separately.
- 출발에 t배만큼 더해요. // Add t times the trip to the start.
- t = 0 과 t = 1 을 넣어 확인! // Check with t = 0 and t = 1!
= 시간을 바꾸려면 // To take a different time
$ T초 동안 가려면 t 대신 {t|T}  (0 ≤ t ≤ T) // to take T seconds use {t|T} for t  (0 ≤ t ≤ T)
% t ; 자리 / 0 ; 출발점 / {1|2} ; 한가운데 / {1|3} ; 1 : 2 로 나누는 점 / 1 ; 도착점 / 1보다 크다 ; 도착점을 지나 계속 // t ; place / 0 ; start / {1|2} ; midpoint / {1|3} ; divides 1 : 2 / 1 ; end / above 1 ; past the end
= 거꾸로 가기 // Going back
+ 출발과 도착을 바꾸거나 t 대신 1 − t 를 넣으면 거꾸로 가요. // Swap start and end, or put 1 − t for t, to go back.
? (0, 5)에서 (6, 1)까지의 선분은? // Write the segment from (0, 5) to (6, 1).
> 갈 길 (6, −4) || trip (6, −4)
> x = 6t,  y = 5 − 4t  (0 ≤ t ≤ 1)
? x = 2 + 3t, y = 7 − t (0 ≤ t ≤ 1)의 양 끝은? // Find the ends of x = 2 + 3t, y = 7 − t, 0 ≤ t ≤ 1.
> t = 0 : (2, 7)
> t = 1 : (5, 6)
? (1, 1)에서 (9, 5)로 4초 동안 일정하게 가는 식은? // Go steadily from (1, 1) to (9, 5) in 4 seconds.
> 1초에 (8, 4) ÷ 4 = (2, 1) || each second (8, 4) ÷ 4 = (2, 1)
> x = 1 + 2t,  y = 1 + t  (0 ≤ t ≤ 4)
? 드론이 (2, 10)에서 (14, 1)로 곧게 6초 동안 일정하게 날아갑니다. 높이가 y = 4 가 되는 시각과 그때의 자리는? // A drone flies steadily from (2, 10) to (14, 1) in 6 seconds. When is its height y = 4, and where is it?
> 1초에 (12, −9) ÷ 6 = (2, −1.5) || each second (12, −9) ÷ 6 = (2, −1.5)
> 10 − 1.5t = 4 → t = 4
> x = 2 + 8 = 10 → 4초, (10, 4) || x = 2 + 8 = 10 → 4 s, (10, 4)
! 갈 길 = 출발 − 도착 :: 도착 − 출발 // Trip = start − end :: End − start
! 도착점을 t에 곱한다 :: 갈 길을 곱한다 // Multiplying t by the end point :: Multiply t by the trip
! t의 범위를 쓰지 않는다 :: 없으면 끝없는 직선이 된다 // Leaving out the range of t :: Then it is an endless line
& (0, 0)에서 (4, 8)로 갈 때 t = {1|4}의 자리는? :: (1, 2) // From (0, 0) to (4, 8), where at t = {1|4}? :: (1, 2)
& (3, 1)에서 (3, 9)까지의 x는? :: 3 (그대로) // x on the way from (3, 1) to (3, 9)? :: Always 3
& t = {1|2}은 어디? :: 가운데 // Where is t = {1|2}? :: The midpoint
* 출발 + t × (도착 − 출발), t는 진행률. // Start + t × (end − start); t is the progress.
# 원과 타원
~ 시곗바늘 끝, 회전목마, 달… 빙글빙글 도는 것은 모두 cos과 sin의 춤이에요. 가로는 cos, 세로는 sin! // Clock hands, carousels, the Moon: whatever goes round is a dance of cos and sin. Cos across, sin up!
= 원 // Circles
$ x = h + r cos t,  y = k + r sin t
@ gr; -4,9,-2,8; O2,3,4,4; G2,3,6,3; p2,3,(2, 3); p6,3 :: 중심 (2, 3), 반지름 4. t = 0 이면 중심의 오른쪽 (6, 3)에서 출발 // Centre (2, 3), radius 4; at t = 0 you start at the right, (6, 3)
- 반지름 1인 원 (cos t, sin t)에서 시작해요. // Begin with the unit circle (cos t, sin t).
- r배로 키우고, (h, k)만큼 옮겨요. // Stretch by r, move by (h, k).
= 도는 방향과 빠르기 // Direction and speed
% 바꾸기 ; 결과 / x = cos t, y = sin t ; 오른쪽에서 출발, 시계 반대 방향 / x = cos t, y = −sin t ; 시계 방향 / x = sin t, y = cos t ; 위에서 출발, 시계 방향 / t 대신 2t ; 2배 빠르게 (주기 π) // change ; result / x = cos t, y = sin t ; starts right, anticlockwise / x = cos t, y = −sin t ; clockwise / x = sin t, y = cos t ; starts at the top, clockwise / 2t for t ; twice as fast, period π
= 타원 // Ellipses
$ x = a cos t,  y = b sin t → {x^2|a^2} + {y^2|b^2} = 1
@ gr; -6.5,6.5,-3.2,3.2; O0,0,5,2; p5,0; p0,2; p-5,0; p0,-2 :: x = 5 cos t, y = 2 sin t. 가로로 5배, 세로로 2배 늘인 원 // x = 5 cos t, y = 2 sin t: a circle stretched 5 across and 2 up
? 중심 (2, 3), 반지름 4인 원은? // Write the circle with centre (2, 3) and radius 4.
> x = 2 + 4 cos t
> y = 3 + 4 sin t
? x = 5 cos t, y = 2 sin t 의 가로 길이는? // How wide is x = 5 cos t, y = 2 sin t?
> x는 −5에서 5까지 || x runs from −5 to 5
> 10
? 시계 방향으로 도는 단위원은? // Write the unit circle clockwise.
> 위로 갈 것을 아래로: y의 부호를 바꾼다 || down instead of up: flip the sign of y
> x = cos t,  y = −sin t
? 가장 낮은 곳이 땅에서 2 m, 지름 40 m, 한 바퀴에 8분인 대관람차가 가장 낮은 곳에서 출발합니다. t분 뒤의 높이와 t = 2 의 높이는? // A Ferris wheel of diameter 40 m has its lowest point 2 m up, takes 8 minutes a turn, and starts at the bottom. Give the height after t minutes, and at t = 2.
> 중심의 높이 22, 반지름 20 || centre at 22, radius 20
> 맨 아래에서 출발: y = 22 − 20 cos {2πt|8} || starting at the bottom: y = 22 − 20 cos {2πt|8}
> t = 2 : 22 − 20 cos {π|2} = 22 m
! 중심이 (−2, 3)이면 x = 2 + … :: x = −2 + r cos t // Centre (−2, 3) gives x = 2 + … :: x = −2 + r cos t
! 가로 길이가 5 :: −5부터 5까지 10 // The width is 5 :: From −5 to 5 it is 10
! 늘 시계 반대 방향 :: sin과 cos의 자리와 부호를 본다 // Always anticlockwise :: Check the places and signs of sin and cos
& x = 3 cos t, y = 3 sin t의 반지름은? :: 3 // Radius of x = 3 cos t, y = 3 sin t? :: 3
& t = {π|2}일 때 (cos t, sin t)는? :: (0, 1) // (cos t, sin t) at t = {π|2}? :: (0, 1)
& x = 2 cos t, y = 7 sin t의 높이는? :: 14 // Height of x = 2 cos t, y = 7 sin t? :: 14
* 가로는 cos, 세로는 sin. 앞의 수가 다르면 타원. // Cos across, sin up; different multipliers make an ellipse.
# t 없애기
~ 스키장에서 시계를 지우고 눈 위에 남은 자국만 보면? 언제 지나갔는지는 몰라도 길의 모양은 또렷해요. t를 없애는 것은 자국만 남기는 일! // Take away the clock and look only at ski tracks in the snow. You lose the when but see the path clearly. Removing t leaves just the track!
= 두 가지 방법 // Two ways
% 식의 모양 ; 방법 / t가 쉽게 풀린다 ; 풀어서 다른 식에 넣는다 / cos t 와 sin t ; 제곱해서 더하면 1 / e^t 와 e^(2t) ; e^(2t) = (e^t)^2 // the rule has ; do / an easy t ; solve and substitute / cos t and sin t ; squares add to 1 / e^t and e^(2t) ; e^(2t) = (e^t)^2
$ x = t + 1, y = t^2 → y = (x − 1)^2
@ gr; -2,4,-0.8,5; P1,-2,1; p0,1; p1,0; p2,1; p3,4 :: 점은 t = −1, 0, 1, 2 일 때. 모두 y = (x − 1)^2 위에 있다 // Dots at t = −1, 0, 1, 2, all on y = (x − 1)^2
= 사라진 범위를 되찾기 // Get the lost range back
+ x = √(t) 이면 x는 절대 음수가 될 수 없어요. t를 없앤 식 y = x^2 + 1 만 쓰면 왼쪽 반이 덤으로 생겨 버려요. 꼭 x ≥ 0 을 붙여요! // With x = √(t), x is never negative. Writing just y = x^2 + 1 adds a left half that is not there. Always add x ≥ 0!
@ gr; -2.5,2.5,-0.5,6; J0,2.3|P1,0,1; p0,1 :: x = √(t), y = t + 1 의 진짜 길은 오른쪽 반뿐 // The real path of x = √(t), y = t + 1 is the right half only
= 거꾸로 만들기 // The other way round
- y = f(x) 이면 x = t, y = f(t) 로 언제나 만들 수 있어요. // Any y = f(x) becomes x = t, y = f(t).
? x = t + 4, y = 2t − 1 에서 t를 없애면? // Remove t from x = t + 4, y = 2t − 1.
> t = x − 4
> y = 2(x − 4) − 1
> y = 2x − 9
? x = √(t), y = t + 1 에서 t를 없애면? // Remove t from x = √(t), y = t + 1.
> t = x^2
> y = x^2 + 1  (x ≥ 0)
? x = e^t, y = e^(2t) 에서 t를 없애면? // Remove t from x = e^t, y = e^(2t).
> y = (e^t)^2
> y = x^2  (x > 0)
? x = 1 + 3 cos t, y = −2 + 3 sin t 에서 t를 없애고, y가 가장 클 때의 점을 구하세요. // Remove t from x = 1 + 3 cos t, y = −2 + 3 sin t and find its highest point.
> cos t = {x − 1|3},  sin t = {y + 2|3}
> (x − 1)^2 + (y + 2)^2 = 9
> sin t = 1 일 때 (1, 1) || (1, 1), when sin t = 1
! 범위를 쓰지 않는다 :: x ≥ 0 처럼 꼭 적는다 // Leaving out the range :: Always note things like x ≥ 0
! cos t + sin t = 1 :: 제곱의 합이 1 // cos t + sin t = 1 :: The squares add to 1
! t를 없애면 방향도 알 수 있다 :: 시간과 방향은 사라진다 // You can still tell the direction :: Time and direction are lost
& x = 2t, y = t²에서 t를 없애면? :: y = {x²|4} // Remove t: x = 2t, y = t². :: y = {x²|4}
& x = cos t, y = sin t면? :: x² + y² = 1 // x = cos t, y = sin t? :: x² + y² = 1
& x = t², y = t²면? :: y = x (x ≥ 0) // x = t², y = t²? :: y = x, x ≥ 0
* t를 풀어 넣거나 제곱해 더하고, 범위를 꼭 적는다. // Solve for t and substitute, or square and add, and note the range.`;
})(typeof window !== 'undefined' ? window : globalThis);
