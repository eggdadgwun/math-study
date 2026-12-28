/* 서술형 연습 10문제 (AP 프리칼큘러스) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@pc1
= 평균변화율 // Average rates of change
A f(x) = x^3 − 4x일 때 [0, 1], [1, 2], [2, 3]에서의 평균변화율을 구하고, 이 변화율이 어떻게 달라지는지 쓰세요. // For f(x) = x^3 − 4x, find the average rate of change on [0, 1], [1, 2] and [2, 3], and describe how these rates change.
+ f(0) = 0, f(1) = −3, f(2) = 0, f(3) = 15
+ 차례로 −3, 3, 15 // In turn: −3, 3, 15
+ 평균변화율이 6, 12씩 늘어나므로 이 구간에서 아래로 볼록 // The rates rise by 6 and then 12, so the graph is concave up here
= 유리함수의 구멍과 점근선 // Holes and asymptotes
A f(x) = {2x^2 − 2x − 12|x^2 − 9}의 구멍, 수직점근선, 수평점근선과 x절편을 구하세요. // Find the hole, vertical asymptote, horizontal asymptote and x-intercept of f(x) = {2x^2 − 2x − 12|x^2 − 9}.
+ {2(x − 3)(x + 2)|(x − 3)(x + 3)} = {2(x + 2)|x + 3}, x ≠ 3
+ 구멍 (3, {5|3}) // Hole at (3, {5|3})
+ 수직점근선 x = −3 // Vertical asymptote x = −3
+ 수평점근선 y = 2, x절편 −2 // Horizontal asymptote y = 2, x-intercept −2
= 근의 중복도와 그래프 // What multiplicity does
C f(x) = (x + 2)(x − 1)^2(x − 4)^3의 그래프가 세 근에서 어떻게 다르게 움직이는지, 부호의 변화로 설명하세요. // Use sign changes to explain how the graph of f(x) = (x + 2)(x − 1)^2(x − 4)^3 behaves differently at its three zeros.
+ x = −2에서 인수가 한 번: 부호가 바뀌며 x축을 지나감 // At x = −2 the factor appears once: the sign changes and the graph crosses
+ x = 1에서 제곱은 음수가 될 수 없음: 닿았다가 되돌아감 // At x = 1 a square is never negative: the graph touches and turns back
+ x = 4에서 세제곱은 부호가 바뀜: 평평해지며 지나감 // At x = 4 a cube changes sign: the graph flattens as it crosses
+ 짝수 번이면 튕기고 홀수 번이면 지나감 // Even multiplicity bounces, odd multiplicity crosses
= 유리부등식 // A rational inequality
A 부등식 {x − 4|x + 1} ≤ 2를 풀고, 양변에 x + 1을 바로 곱하면 안 되는 까닭을 쓰세요. // Solve {x − 4|x + 1} ≤ 2, and say why you cannot simply multiply both sides by x + 1.
+ {x − 4|x + 1} − 2 = {−x − 6|x + 1} ≤ 0
+ {x + 6|x + 1} ≥ 0
+ x ≤ −6 또는 x > −1 // x ≤ −6 or x > −1
+ x + 1이 음수이면 부등호의 방향이 바뀌기 때문 // If x + 1 is negative the inequality flips
= 그래프에서 식 만들기 // From features to a formula
T 삼차함수의 그래프가 x = −1에서 x축에 닿고 되돌아가며, x = 3에서 x축을 지나고, y절편은 6입니다. 식을 구하고 양 끝의 모습을 극한으로 쓰세요. // A cubic touches the x-axis at x = −1, crosses it at x = 3, and has y-intercept 6. Find its formula and describe its end behaviour with limits.
~ gr; -2.6,4,-12,24; P-2,2,10,6; p0,6; x-1; x3; y6
+ f(x) = a(x + 1)^2(x − 3)
+ f(0) = −3a = 6에서 a = −2 // f(0) = −3a = 6 gives a = −2
+ f(x) = −2(x + 1)^2(x − 3)
+ x → ∞이면 f(x) → −∞, x → −∞이면 f(x) → ∞ // f(x) → −∞ as x → ∞, and f(x) → ∞ as x → −∞
= 변화율의 변화 // Rates of rates
C 물통에 물을 부을 때 물 높이의 평균변화율이 점점 작아지지만 계속 양수라면 그래프는 어떤 모양인지, 물통은 어떤 모양일지 설명하세요. // As water is poured steadily into a container, the average rate of change of its height gets smaller but stays positive. Describe the graph and the container’s shape.
+ 변화율이 양수라 높이는 계속 증가함 // The rates are positive, so the height keeps increasing
+ 변화율이 줄어드므로 그래프는 위로 볼록 // The rates decrease, so the graph is concave down
+ 같은 양의 물이 높이를 점점 덜 올림 // Equal amounts of water raise the level less and less
+ 위로 갈수록 넓어지는 물통 // The container gets wider towards the top
= 사선점근선 // A slant asymptote
A g(x) = {x^2 + 2x − 5|x − 1}의 사선점근선을 나눗셈으로 구하고, x = 101일 때 함숫값과 점근선의 차를 구하세요. // Use division to find the slant asymptote of g(x) = {x^2 + 2x − 5|x − 1}, and the gap between the function and the asymptote at x = 101.
+ x^2 + 2x − 5 = (x − 1)(x + 3) − 2
+ g(x) = x + 3 − {2|x − 1}
+ 점근선 y = x + 3 // Asymptote y = x + 3
+ x = 101: {2|100} = 0.02만큼 아래 // At x = 101 the graph is {2|100} = 0.02 below it
= 몇 차식일까 // Which degree?
T 표의 자료가 몇 차 다항식인지 차를 구해 알아내고, f(5)를 구하세요. // Use differences to find the degree of the polynomial in the table, and find f(5).
~ tb; x,0,1,2,3,4/f(x),1,2,9,28,65
+ 첫째 차 1, 7, 19, 37 // First differences 1, 7, 19, 37
+ 둘째 차 6, 12, 18 // Second differences 6, 12, 18
+ 셋째 차 6, 6으로 일정하므로 삼차식 // Third differences 6, 6 are constant, so it is cubic
+ 둘째 차 24, 첫째 차 61, f(5) = 65 + 61 = 126 // The next second difference is 24, first difference 61, so f(5) = 65 + 61 = 126
= 물감 섞기 // Mixing paint
R 흰색 페인트 20 L에 파란색 페인트 4 L가 들어 있습니다(모두 24 L). 파란색 페인트를 x L 더 넣습니다. // A bucket holds 24 L of paint, 4 L of it blue. Another x L of blue paint is added.
~ gr; -5,65,-0.12,1.15; J0,64|H-20,-24,1; Y1; x20; x40; x60; y1
?A 파란색의 비율 C(x)를 식으로 쓰고 x = 0, x = 16일 때 값을 구하세요. // Write the fraction of blue paint C(x), and find it at x = 0 and x = 16.
+ C(x) = {4 + x|24 + x}
+ C(0) = {4|24} = {1|6}
+ C(16) = {20|40} = {1|2}
?T 비율이 {3|4}가 되는 x를 구하고, x = 0에서 16까지와 16에서 32까지의 평균변화율을 비교하세요. // Find x when the fraction is {3|4}. Compare the average rates of change from x = 0 to 16 and from 16 to 32.
+ 4(4 + x) = 3(24 + x)에서 x = 56 // 4(4 + x) = 3(24 + x) gives x = 56
+ C(32) = {36|56} = {9|14}
+ {1|2} − {1|6} = {1|3}, {1|3} ÷ 16 ≈ 0.0208
+ {9|14} − {1|2} = {1|7}, {1|7} ÷ 16 ≈ 0.0089로 절반도 안 됨 // {9|14} − {1|2} = {1|7}, {1|7} ÷ 16 ≈ 0.0089, less than half as much
?C 수평점근선 y = 1과, 수직점근선 x = −24가 상황에서 뜻을 갖는지 각각 설명하세요. // Explain whether the asymptotes y = 1 and x = −24 have a meaning in this situation.
+ y = 1: 파란색을 아주 많이 넣으면 거의 파란색뿐이지만 100%는 되지 않음 // y = 1: with very much blue added it is nearly all blue but never 100%
+ x = −24: 넣은 양이 음수라 상황에 없음 // x = −24: a negative amount added has no meaning here
+ 정의역은 x ≥ 0 // The domain is x ≥ 0
= 상자 만들기 // Making a box
R 부피가 y = x(10 − 2x)(16 − 2x) (cm³)인 상자를, 10 cm × 16 cm 종이의 네 모퉁이에서 한 변이 x인 정사각형을 잘라 만듭니다. // A box of volume y = x(10 − 2x)(16 − 2x) (cm³) is made by cutting squares of side x from the corners of a 10 cm by 16 cm sheet.
~ gr; -1,18,-1.2,11; =; !; b0,0,16,10; d2,0,2,10; d14,0,14,10; d0,2,16,2; d0,8,16,8; t0.4,9.2,x; t7,-0.9,16; t16.2,5,10
?A 상황에 맞는 x의 범위와, x = 1, 2, 3일 때 부피를 구하세요. // Find the values of x that make sense, and the volume for x = 1, 2 and 3.
+ 0 < x < 5
+ x = 1: 1 × 8 × 14 = 112
+ x = 2: 2 × 6 × 12 = 144
+ x = 3: 3 × 4 × 10 = 120
?T 구간 [1, 2]와 [2, 3]의 평균변화율을 구하고, [1.9, 2]와 [2, 2.1]의 부피 변화로 2가 최댓값에 가까운지 조사하세요. V(1.9) = 143.716, V(2.1) = 143.724 // Find the average rates of change on [1, 2] and [2, 3]. Use the changes on [1.9, 2] and [2, 2.1] to investigate whether 2 is near the maximum. V(1.9) = 143.716, V(2.1) = 143.724
+ 144 − 112 = 32, 120 − 144 = −24
+ [1.9, 2]에서 {144 − 143.716|0.1} = 2.84 // On [1.9, 2]: {144 − 143.716|0.1} = 2.84
+ [2, 2.1]에서 {143.724 − 144|0.1} = −2.76 // On [2, 2.1]: {143.724 − 144|0.1} = −2.76
+ 양수에서 음수로 바뀌고 크기도 비슷하므로 최대는 2 가까이에 있음 // The sign changes from positive to negative with similar sizes, so the maximum is close to 2
?C 다항식 y = x(10 − 2x)(16 − 2x)는 x = 9에서도 양수입니다. 그런데도 이 값을 쓰지 않는 까닭을 설명하세요. // The polynomial y = x(10 − 2x)(16 − 2x) is also positive at x = 9. Explain why that value is not used.
+ 9 × (−8) × (−2) = 144로 양수 // 9 × (−8) × (−2) = 144 is positive
+ 하지만 10 − 2x와 16 − 2x가 음수인 상자는 없음 // But no box has sides 10 − 2x and 16 − 2x that are negative
+ 식이 정해지는 범위와 상황에 맞는 범위는 다름 // The domain of the formula and of the situation are different
@pc2
= 더하기인가 곱하기인가 // Adding or multiplying?
A 두 표가 일차 모형인지 지수 모형인지 판단하고 식을 구하세요. f: 5, 8, 11, 14 (x = 0, 1, 2, 3)  g: 80, 60, 45, 33.75 (x = 0, 1, 2, 3) // Decide whether each set of values is linear or exponential, and find a formula. f: 5, 8, 11, 14 (x = 0, 1, 2, 3)  g: 80, 60, 45, 33.75 (x = 0, 1, 2, 3)
+ f는 차가 3으로 일정: f(x) = 5 + 3x // f has a constant difference 3: f(x) = 5 + 3x
+ g는 비가 60 ÷ 80 = 0.75로 일정 // g has a constant ratio 60 ÷ 80 = 0.75
+ g(x) = 80 × 0.75^x
= 두 점을 지나는 지수함수 // An exponential through two points
A 그래프가 (2, 12)와 (5, 96)을 지나는 지수함수 y = ab^x을 구하고, x = 7일 때 값을 구하세요. // Find the exponential function y = ab^x through (2, 12) and (5, 96), and its value at x = 7.
+ b^3 = 96 ÷ 12 = 8, b = 2
+ a × 2^2 = 12, a = 3
+ y = 3 × 2^x
+ 3 × 2^7 = 384
= 세미로그 그래프가 직선이면 // Straight on a semi-log graph
C 세로축만 로그 눈금인 그래프에서 자료가 직선으로 나타나면 왜 지수 모형이라고 할 수 있는지 y = ab^x을 써서 설명하세요. // The vertical axis alone has a log scale, and the data lie on a straight line. Use y = ab^x to explain why the model is exponential.
+ 양변에 로그: log y = log a + x log b // Take logs: log y = log a + x log b
+ log y는 x의 일차식이라 직선 // log y is linear in x, a straight line
+ 기울기는 log b, 세로축 절편은 log a // The slope is log b and the vertical intercept is log a
+ 거꾸로 직선이면 y = 10^(m x + c)로 지수함수 // Conversely, a line gives y = 10^(m x + c), an exponential
= 세미로그에서 되돌리기 // Back from a semi-log graph
A 세미로그 그래프의 직선이 log y = 0.301x + 1.699입니다. y = ab^x 꼴로 바꾸고 x = 3일 때 값을 구하세요. 10^0.301 ≈ 2, 10^1.699 ≈ 50 // A semi-log graph shows the line log y = 0.301x + 1.699. Write it as y = ab^x and find y when x = 3. 10^0.301 ≈ 2, 10^1.699 ≈ 50
+ y = 10^1.699 × (10^0.301)^x
+ y = 50 × 2^x
+ 50 × 2^3 = 400
= 잔차로 고르기 // Choosing a model by residuals
T 표는 x에 대한 두 모형의 잔차(실제 − 예측)입니다. 어느 모형이 더 알맞은지 까닭과 함께 판단하고, 모형 A의 잔차가 말해 주는 것을 설명하세요. // The table shows residuals (actual − predicted) for two models. Decide which model is more suitable, with reasons, and explain what the pattern for model A tells you.
~ tb; x,1,2,3,4,5/A,3,−1,−3,−1,3/B,1,−2,1,2,−1
+ A의 잔차는 +, −, −, −, +로 U자 모양 // Model A’s residuals go +, −, −, −, + in a U shape
+ 자료가 A가 놓친 굽은 모양을 갖고 있음 // The data have a curve that A misses
+ B의 잔차는 0 둘레에 무늬 없이 작게 흩어짐 // Model B’s residuals are small and scattered with no pattern
+ 그러므로 B가 더 알맞음 // So B is more suitable
= 로그 모형이 어울릴 때 // When a log model fits
C “입력을 몇 배 할 때마다 출력이 일정하게 늘어난다.”는 상황이 왜 로그 모형인지 y = 5 + 3 log₂ x로 설명하고, 지수 모형과 무엇이 뒤바뀐 것인지 말하세요. // Use y = 5 + 3 log₂ x to explain why “multiplying the input adds a constant to the output” is logarithmic. What is swapped compared with an exponential model?
+ x를 2배 하면 log₂ 2x = log₂ x + 1 // Doubling x gives log₂ 2x = log₂ x + 1
+ 그래서 y는 늘 3씩 늘어남 // So y always increases by 3
+ 지수 모형은 입력에 더하면 출력에 곱해짐 // In an exponential model, adding to the input multiplies the output
+ 입력과 출력의 역할이 뒤바뀐 역함수 // The roles are swapped: they are inverses
= 소리의 크기 // Loudness of sound
A 소리의 크기는 D = 10 log {I|I₀} (dB)입니다. 세기 I가 1000배가 되면 몇 dB 커지는지, 65 dB인 말소리와 95 dB인 기계 소리의 세기는 몇 배 차이인지 구하세요. // Loudness is D = 10 log {I|I₀} (dB). How many dB does it rise when I is 1000 times as great? How many times as intense is a 95 dB machine as 65 dB speech?
+ 10 log 1000 = 30 dB
+ 95 − 65 = 30
+ log {I₂|I₁} = 3
+ 1000배 // 1000 times
= 모형의 한계 // Limits of a model
T 도시의 인구가 2000년 20만, 2010년 24만입니다. 일차 모형과 지수 모형을 각각 만들어 2030년을 예측하고, 두 예측의 차를 구하세요. 어떤 자료가 더 있으면 하나를 고를 수 있을까요? // A city had 200 thousand people in 2000 and 240 thousand in 2010. Build a linear and an exponential model, predict 2030 with each, and find the difference. What extra data would help you choose?
+ 일차: 해마다 0.4만, 20 + 0.4 × 30 = 32만 // Linear: 4 thousand a year: 200 + 4 × 30 = 320 thousand
+ 지수: 10년마다 1.2배, 20 × 1.2^3 = 34.56만 // Exponential: 1.2 times every 10 years: 200 × 1.2^3 = 345.6 thousand
+ 차이 2.56만 명 // The difference is 25.6 thousand
+ 2005년과 2020년 인구가 있으면 늘어난 양이 일정한지, 비율이 일정한지 알 수 있음 // Figures for 2005 and 2020 would show whether the increase or the ratio is constant
= 중고차의 값 // The value of a used car
R 표는 새로 산 차의 값(천 달러)입니다. // The table gives the value of a new car in thousands of dollars.
~ tb; 년//years,0,1,2,3/값//value,32,25.6,20.48,16.384
?A 알맞은 모형을 고르고 식을 구하세요. // Choose a suitable model and find its formula.
+ 25.6 ÷ 32 = 0.8
+ 20.48 ÷ 25.6 = 0.8, 비가 일정하므로 지수 모형 // 20.48 ÷ 25.6 = 0.8: a constant ratio, so exponential
+ V = 32 × 0.8^t
?T 값이 처음의 반이 되는 때를 구하고, 한 달에 몇 %씩 떨어지는지 구하세요. log 2 = 0.3010, log 0.8 = −0.0969, 0.8^(1/12) ≈ 0.9816 // Find when the value halves, and the percent lost each month. log 2 = 0.3010, log 0.8 = −0.0969, 0.8^(1/12) ≈ 0.9816
+ 0.8^t = 0.5
+ t = {0.3010|0.0969} ≈ 3.1년 // t = {0.3010|0.0969} ≈ 3.1 years
+ 1 − 0.9816 = 0.0184, 한 달에 약 1.8% // 1 − 0.9816 = 0.0184, about 1.8% a month
?C 20% ÷ 12 ≈ 1.67%가 답이 아닌 까닭과, 이 모형을 30년 된 차에 쓰면 안 되는 까닭을 설명하세요. // Explain why 20% ÷ 12 ≈ 1.67% is not the answer, and why the model should not be used for a 30-year-old car.
+ 달마다 줄어든 값에서 다시 비율을 떼므로 곱셈으로 이어짐 // Each month’s loss is taken from an already smaller value, so the rates multiply
+ 0.9816을 12번 곱해야 0.8이 됨 // 0.9816 multiplied 12 times gives 0.8
+ 30년이면 0.04천 달러까지 떨어지지만 실제로는 고철값이 있거나 오래된 차가 비싸지기도 함 // At 30 years it predicts only about $40, but real cars keep scrap value or even become collectible
= 커지는 새 모임 // Growing followers
R 새로 만든 채널의 구독자 수를 세미로그 그래프에 그렸더니 (0, 2)와 (10, 4)를 잇는 직선이 되었습니다. 세로축은 log y, 가로축은 주(week)입니다. // A new channel’s subscribers y are plotted on a semi-log graph, giving a line through (0, 2) and (10, 4). The vertical axis is log y and the horizontal axis is weeks.
~ gr; -1,12,-0.8,5; P0.2,2; p0,2; p10,4; x10; y2; y4
?A 처음 구독자 수와 10주 뒤의 구독자 수를 구하세요. // Find the number of subscribers at the start and after 10 weeks.
+ 10^2 = 100
+ 10^4 = 10000
?T 모형을 y = ab^t으로 쓰고, 백만 명이 되는 때를 예측하세요. 10^0.2 ≈ 1.585 // Write the model as y = ab^t and predict when it reaches one million. 10^0.2 ≈ 1.585
+ 기울기 {4 − 2|10} = 0.2 // Slope {4 − 2|10} = 0.2
+ log y = 0.2t + 2, y = 100 × 1.585^t
+ log 1000000 = 6에서 0.2t + 2 = 6 // log 1000000 = 6 gives 0.2t + 2 = 6
+ t = 20주 // t = 20 weeks
?C 세미로그 그래프를 처음 보는 친구가 “구독자가 일정하게 늘고 있네.”라고 말했습니다. 바르게 고쳐 설명하세요. // A friend new to semi-log graphs says, “The subscribers are growing steadily.” Correct this.
+ 세로축의 한 칸은 더하기가 아니라 10배를 뜻함 // One step up means 10 times as many, not a fixed number more
+ 일정한 것은 늘어나는 비율: 한 주에 약 58.5% // What is constant is the rate: about 58.5% a week
+ 늘어나는 사람 수는 점점 커짐 // The number gained each week keeps growing
@pc3
= 역삼각함수의 값 // Exact inverse values
A 다음 값을 구하고, 답이 있어야 하는 범위를 쓰세요.  ① arcsin(−{1|2})  ② arccos(−{√(2)|2})  ③ arctan(√(3)) // Find each value and state the range it must lie in.  ① arcsin(−{1|2})  ② arccos(−{√(2)|2})  ③ arctan(√(3))
+ ① −{π|6}, 범위 −{π|2}에서 {π|2} // ① −{π|6}, range −{π|2} to {π|2}
+ ② {3π|4}, 범위 0에서 π // ② {3π|4}, range 0 to π
+ ③ {π|3}, 범위 −{π|2}와 {π|2} 사이 // ③ {π|3}, strictly between −{π|2} and {π|2}
= 직각삼각형으로 합성 풀기 // Compositions with a triangle
A sin(arccos {5|13})과 tan(arcsin x) (−1 < x < 1)를 직각삼각형을 써서 구하세요. // Use right triangles to find sin(arccos {5|13}) and tan(arcsin x) for −1 < x < 1.
~ rt; 5; ?; 13; θ
+ 밑변 5, 빗변 13이면 높이 √(169 − 25) = 12 // With base 5 and hypotenuse 13, the height is √(169 − 25) = 12
+ sin(arccos {5|13}) = {12|13}
+ 높이 x, 빗변 1이면 밑변 √(1 − x^2) // With height x and hypotenuse 1, the base is √(1 − x^2)
+ tan(arcsin x) = {x|√(1 − x^2)}
= 왜 범위를 자를까 // Why restrict the domain?
C sin의 역함수를 만들 때 정의역을 −{π|2}에서 {π|2}까지로 줄이는 까닭을 그래프로 설명하고, arcsin(sin {5π|6})이 {5π|6}이 아닌 까닭을 말하세요. // Use a graph to explain why sine is restricted to −{π|2} ≤ x ≤ {π|2} before taking its inverse, and why arcsin(sin {5π|6}) is not {5π|6}.
~ gr; -7,7,-1.6,1.6; S1,1; V1.5708; V-1.5708; y1; y-1
+ sin은 같은 값을 여러 번 가져 그대로는 역함수가 없음 // Sine takes each value many times, so it has no inverse as it is
+ 이 구간에서는 −1부터 1까지를 한 번씩만 가짐 // On this interval it takes each value from −1 to 1 exactly once
+ sin {5π|6} = {1|2}
+ arcsin {1|2} = {π|6}, 정해진 범위 안의 각만 답함 // arcsin {1|2} = {π|6}, the only angle in the allowed range
= 덧셈정리 // Sum formulas
A cos 75°와 sin 2θ를 구하세요. 단, θ는 제2사분면의 각이고 cos θ = −{3|5}입니다. // Find cos 75°. Then find sin 2θ, where θ is in Quadrant II and cos θ = −{3|5}.
+ cos(45° + 30°) = {√(2)|2} × {√(3)|2} − {√(2)|2} × {1|2}
+ {√(6) − √(2)|4}
+ sin θ = {4|5}
+ 2 × {4|5} × (−{3|5}) = −{24|25}
= 삼각방정식 // A trig equation
T 0 ≤ x < 2π에서 2 cos^2 x + 3 sin x = 3을 풀고, 모든 실수에서의 해를 나타내세요. // Solve 2 cos^2 x + 3 sin x = 3 for 0 ≤ x < 2π, then describe every real solution.
+ 2(1 − sin^2 x) + 3 sin x = 3
+ 2 sin^2 x − 3 sin x + 1 = 0, (2 sin x − 1)(sin x − 1) = 0
+ sin x = {1|2}: x = {π|6}, {5π|6}; sin x = 1: x = {π|2}
+ 모든 해는 여기에 2πn을 더한 것 (n은 정수) // Every solution adds 2πn, where n is an integer
= 항등식과 방정식 // Identity or equation?
C sin 2x = 2 sin x cos x와 sin 2x = 2 sin x는 무엇이 다른지 설명하고, 뒤의 식을 풀 때 양변을 sin x로 나누면 안 되는 까닭을 말하세요. // Explain how sin 2x = 2 sin x cos x differs from sin 2x = 2 sin x. When solving the second, why must you not divide by sin x?
+ 앞은 모든 x에서 참인 항등식 // The first is an identity, true for every x
+ 뒤는 특별한 x에서만 참인 방정식 // The second is an equation, true only for some x
+ 2 sin x(cos x − 1) = 0
+ sin x = 0인 해를 잃게 됨: 해는 x = πn // Dividing would lose the solutions with sin x = 0: all solutions are x = πn
= 식 간단히 하기 // Simplifying an expression
A {1 − cos 2x|sin 2x} = tan x임을 보이고, 이를 써서 tan 15°의 값을 구하세요. // Show that {1 − cos 2x|sin 2x} = tan x, and use it to find tan 15°.
+ {2 sin^2 x|2 sin x cos x} = {sin x|cos x} = tan x
+ x = 15°: {1 − cos 30°|sin 30°}
+ (1 − {√(3)|2}) ÷ {1|2} = 2 − √(3)
= 하나의 파동으로 // Combining two waves
T y = 3 sin x + 4 cos x를 R sin(x + α) 꼴로 바꾸어 최댓값을 구하고, 3 sin x + 4 cos x = 2.5의 해를 0 ≤ x < 2π에서 구하세요. α ≈ 0.927 // Write y = 3 sin x + 4 cos x as R sin(x + α), find its maximum, and solve 3 sin x + 4 cos x = 2.5 for 0 ≤ x < 2π. α ≈ 0.927
+ R = √(3^2 + 4^2) = 5, tan α = {4|3}
+ 최댓값 5 // The maximum is 5
+ sin(x + α) = {1|2}
+ x + 0.927 = {5π|6} ≈ 2.618에서 x ≈ 1.691 // x + 0.927 = {5π|6} ≈ 2.618 gives x ≈ 1.691
+ x + 0.927 = {13π|6} ≈ 6.807에서 x ≈ 5.880 // x + 0.927 = {13π|6} ≈ 6.807 gives x ≈ 5.880
= 해를 따라가는 판 // A sun-tracking panel
R 높이 3 m인 기둥의 그림자 길이가 s m일 때 해의 높이각은 θ = arctan({3|s})입니다. // When a 3 m pole casts a shadow of s metres, the sun’s angle is θ = arctan({3|s}).
~ rt; s; 3; ; θ
?A 그림자가 3 m, 3√(3) m일 때 해의 높이각을 구하세요. // Find the sun’s angle when the shadow is 3 m and when it is 3√(3) m.
+ arctan 1 = {π|4}, 45°
+ arctan({1|√(3)}) = {π|6}, 30°
?T 해의 높이각은 아침 6시부터 t시간 뒤 θ(t) = 60° × sin({π|12}t)입니다. 그림자가 3√(3) m인 때를 모두 구하세요. // The sun’s angle t hours after 6 a.m. is θ(t) = 60° × sin({π|12}t). Find every time when the shadow is 3√(3) m.
+ θ = 30°이므로 sin({π|12}t) = {1|2} // θ = 30°, so sin({π|12}t) = {1|2}
+ {π|12}t = {π|6}, {5π|6}
+ t = 2, 10
+ 아침 8시와 오후 4시 // 8 a.m. and 4 p.m.
?C arctan은 언제나 90°보다 작은 각을 줍니다. 이것이 이 상황에서 왜 알맞은지, 그림자가 0에 가까울 때를 들어 설명하세요. // arctan always gives an angle below 90°. Use a shadow close to 0 to explain why that suits this situation.
+ 해의 높이각은 0°와 90° 사이 // The sun’s angle is between 0° and 90°
+ 그림자가 0에 가까우면 {3|s}가 끝없이 커지고 θ는 90°에 가까워짐 // As the shadow nears 0, {3|s} grows without limit and θ approaches 90°
+ 꼭 90°이면 그림자가 없어 {3|s}를 정할 수 없음 // At exactly 90° there is no shadow and {3|s} is undefined
= 소리의 울림 // Beats in music
R 두 소리굽쇠의 소리가 sin(440πt)와 sin(444πt)로 함께 들립니다. t는 초입니다. // Two tuning forks sound together as sin(440πt) and sin(444πt), where t is in seconds.
?A 두 소리의 진동수(1초에 되풀이되는 수)를 구하세요. // Find the frequency (cycles per second) of each fork.
+ 진동수는 {440π|2π} = 220 // Frequency {440π|2π} = 220
+ {444π|2π} = 222
?T sin A + sin B = 2 sin({A + B|2}) cos({A − B|2})를 덧셈정리로 보이고, 두 소리의 합을 이 꼴로 쓰세요. // Use the sum formulas to show sin A + sin B = 2 sin({A + B|2}) cos({A − B|2}), and write the combined sound in this form.
+ {A + B|2} = p, {A − B|2} = q이면 A = p + q, B = p − q // Let {A + B|2} = p and {A − B|2} = q, so A = p + q and B = p − q
+ sin(p + q) + sin(p − q) = 2 sin p cos q
+ 2 sin(442πt) cos(2πt)
?C 합친 소리가 커졌다 작아졌다 하는 까닭과, 1초에 몇 번 커지는지 식으로 설명하세요. // Use the formula to explain why the sound swells and fades, and how many times a second it is loud.
+ sin(442πt)는 빠른 진동으로 221 Hz의 음 // sin(442πt) is the fast vibration, a tone of 221 Hz
+ 2 cos(2πt)는 천천히 변하는 크기 // 2 cos(2πt) is the slowly changing size
+ ∣cos(2πt)∣는 1초에 두 번 가장 커지므로 두 번 크게 들림 // ∣cos(2πt)∣ peaks twice a second, so it is loud twice a second
@pc4
= 좌표 바꾸기 // Converting coordinates
A 직교좌표 (−3, 3√(3))을 극좌표로, 극좌표 (4, {7π|6})을 직교좌표로 바꾸세요. // Convert (−3, 3√(3)) to polar coordinates and the polar point (4, {7π|6}) to rectangular coordinates.
+ r = √(9 + 27) = 6
+ 제2사분면이고 tan θ = −√(3)이므로 θ = {2π|3}: (6, {2π|3}) // Quadrant II with tan θ = −√(3), so θ = {2π|3}: (6, {2π|3})
+ x = 4 cos {7π|6} = −2√(3)
+ y = 4 sin {7π|6} = −2
= 극방정식을 x, y로 // From polar to rectangular
A r = 6 sin θ와 r = {4|cos θ}를 x, y의 식으로 바꾸고 무엇인지 말하세요. // Write r = 6 sin θ and r = {4|cos θ} in terms of x and y, and name each graph.
+ r^2 = 6r sin θ, x^2 + y^2 = 6y
+ x^2 + (y − 3)^2 = 9, 중심 (0, 3), 반지름 3인 원 // x^2 + (y − 3)^2 = 9: a circle with centre (0, 3) and radius 3
+ r cos θ = 4
+ x = 4, 세로 직선 // x = 4: a vertical line
= 한 점의 여러 이름 // Many names for one point
C 극좌표에서는 한 점의 이름이 끝없이 많은 까닭을 (3, {π|4})로 설명하고, r이 음수인 이름을 하나 쓰세요. // Use (3, {π|4}) to explain why one point has infinitely many polar names, and give a name with negative r.
+ 한 바퀴(2π) 돌면 같은 방향: (3, {9π|4}), (3, −{7π|4}) // A full turn (2π) gives the same direction: (3, {9π|4}), (3, −{7π|4})
+ r이 음수이면 반대쪽으로 감 // A negative r means going the opposite way
+ π를 더한 방향에서 뒤로 3: (−3, {5π|4}) // Turn π more and go back 3: (−3, {5π|4})
+ 직교좌표는 한 점에 이름이 하나뿐 // In rectangular coordinates each point has just one name
= 장미 곡선 // A rose curve
A r = 5 sin 3θ의 꽃잎의 수와 길이, 꽃잎의 끝이 있는 각을 모두 구하세요. // Find the number and length of the petals of r = 5 sin 3θ, and the angle of the tip of each petal.
~ gr; -7,7,-5.6,5.6; =; s0,0,0.522,0.0182,1.04,0.0725,1.54,0.162,2.01,0.283,2.46,0.434,2.87,0.611,3.25,0.809,3.57,1.02,3.85,1.25,4.07,1.48,4.24,1.71,4.34,1.93,4.4,2.14,4.39,2.33,4.33,2.5,4.22,2.64,4.05,2.73,3.85,2.8,3.6,2.81,3.32,2.78,3.01,2.71,2.67,2.58,2.32,2.41,1.97,2.18,1.61,1.92,1.25,1.6,0.908,1.25,0.581,0.862,0.277,0.443,3.06e-16,5.3e-16,-0.245,-0.461,-0.456,-0.934,-0.628,-1.41,-0.762,-1.89,-0.855,-2.35,-0.908,-2.8,-0.922,-3.22,-0.899,-3.61,-0.841,-3.96,-0.752,-4.26,-0.636,-4.52,-0.497,-4.73,-0.341,-4.88,-0.174,-4.97,-3.06e-16,-5,0.174,-4.97,0.341,-4.88,0.497,-4.73,0.636,-4.52,0.752,-4.26,0.841,-3.96,0.899,-3.61,0.922,-3.22,0.908,-2.8,0.855,-2.35,0.762,-1.89,0.628,-1.41,0.456,-0.934,0.245,-0.461,6.12e-16,-1.06e-15,-0.277,0.443,-0.581,0.862,-0.908,1.25,-1.25,1.6,-1.61,1.92,-1.97,2.18,-2.32,2.41,-2.67,2.58,-3.01,2.71,-3.32,2.78,-3.6,2.81,-3.85,2.8,-4.05,2.73,-4.22,2.64,-4.33,2.5,-4.39,2.33,-4.4,2.14,-4.34,1.93,-4.24,1.71,-4.07,1.48,-3.85,1.25,-3.57,1.02,-3.25,0.809,-2.87,0.611,-2.46,0.434,-2.01,0.283,-1.54,0.162,-1.04,0.0725,-0.522,0.0182,-1.84e-15,2.25e-31
+ 3이 홀수라 꽃잎 3장, 길이 5 // 3 is odd, so there are 3 petals of length 5
+ sin 3θ = 1에서 3θ = {π|2}, {5π|2}, {9π|2} // sin 3θ = 1 gives 3θ = {π|2}, {5π|2}, {9π|2}
+ θ = {π|6}, {5π|6}, {3π|2}
= 두 곡선의 교점 // Where polar curves meet
T r = 2와 r = 4 cos θ가 만나는 점을 모두 구해 직교좌표로 나타내고, r = cos θ와 r = 1 − cos θ를 연립하면 원점을 놓치는 까닭을 설명하세요. // Find where r = 2 and r = 4 cos θ meet, in rectangular coordinates. Explain why solving r = cos θ and r = 1 − cos θ together misses the origin.
+ 4 cos θ = 2에서 θ = ±{π|3} // 4 cos θ = 2 gives θ = ±{π|3}
+ (1, √(3)), (1, −√(3))
+ cos θ = 1 − cos θ에서도 θ = ±{π|3}만 나옴 // cos θ = 1 − cos θ gives only θ = ±{π|3}
+ 앞의 곡선은 θ = {π|2}, 뒤의 곡선은 θ = 0에서 원점을 지나 각이 달라 식에 나타나지 않음 // The first passes the origin at θ = {π|2} and the second at θ = 0; the angles differ, so the equation cannot show it
= r의 변화 읽기 // Reading how r changes
C r = f(θ)에서 r이 양수이고 증가할 때와 r이 음수이고 증가할 때, 점이 원점에서 멀어지는지 가까워지는지 설명하세요. // For r = f(θ), explain whether the point moves away from or towards the origin when r is positive and increasing, and when r is negative and increasing.
+ 원점까지의 거리는 ∣r∣ // The distance from the origin is ∣r∣
+ r > 0이고 증가하면 ∣r∣도 커져 멀어짐 // r > 0 and increasing: ∣r∣ grows, so it moves away
+ r < 0이고 증가하면 −5에서 −2처럼 ∣r∣이 줄어 가까워짐 // r < 0 and increasing: from −5 to −2, say, ∣r∣ shrinks, so it moves closer
+ r의 부호와 변화를 함께 보아야 함 // Both the sign of r and its change matter
= 극함수의 평균변화율 // Average rate for a polar function
A r = 3 + 2 cos θ에서 θ = 0부터 {π|3}까지, {π|3}부터 {2π|3}까지의 r의 평균변화율을 구하고 θ = {π|2}일 때 r을 어림하세요. // For r = 3 + 2 cos θ, find the average rate of change of r from θ = 0 to {π|3} and from {π|3} to {2π|3}. Use the second to estimate r at θ = {π|2}.
+ r(0) = 5, r({π|3}) = 4, r({2π|3}) = 2
+ (4 − 5) ÷ {π|3} = −{3|π} ≈ −0.955
+ (2 − 4) ÷ {π|3} = −{6|π} ≈ −1.910
+ 4 − 1.910 × {π|6} ≈ 3, 실제 값도 3 // 4 − 1.910 × {π|6} ≈ 3, and the true value is 3
= 리마송의 안쪽 고리 // A limaçon with an inner loop
T r = 1 + 2 cos θ의 그래프에 안쪽 고리가 생기는 까닭을 r의 부호로 설명하고, 고리가 그려지는 θ의 범위와 고리에서 원점과 가장 먼 점을 구하세요. // Use the sign of r to explain why r = 1 + 2 cos θ has an inner loop. Find the values of θ that draw the loop and the point on it farthest from the origin.
~ gr; -2.2,4.6,-2.4,2.4; =; s3,0,2.99,0.209,2.95,0.415,2.89,0.615,2.81,0.806,2.71,0.985,2.58,1.15,2.44,1.3,2.29,1.43,2.12,1.54,1.94,1.63,1.75,1.69,1.56,1.74,1.37,1.76,1.18,1.76,1,1.73,0.823,1.69,0.655,1.62,0.5,1.54,0.359,1.44,0.234,1.33,0.126,1.2,0.0373,1.07,-0.0325,0.93,-0.0827,0.787,-0.113,0.643,-0.125,0.501,-0.118,0.363,-0.0939,0.233,-0.054,0.111,-2.22e-16,3.85e-16,0.0662,-0.0981,0.142,-0.182,0.226,-0.251,0.316,-0.305,0.408,-0.342,0.5,-0.363,0.59,-0.369,0.676,-0.36,0.756,-0.336,0.826,-0.301,0.887,-0.254,0.935,-0.199,0.971,-0.136,0.993,-0.0694,1,-1.22e-16,0.993,0.0694,0.971,0.136,0.935,0.199,0.887,0.254,0.826,0.301,0.756,0.336,0.676,0.36,0.59,0.369,0.5,0.363,0.408,0.342,0.316,0.305,0.226,0.251,0.142,0.182,0.0662,0.0981,4.44e-16,7.69e-16,-0.054,-0.111,-0.0939,-0.233,-0.118,-0.363,-0.125,-0.501,-0.113,-0.643,-0.0827,-0.787,-0.0325,-0.93,0.0373,-1.07,0.126,-1.2,0.234,-1.33,0.359,-1.44,0.5,-1.54,0.655,-1.62,0.823,-1.69,1,-1.73,1.18,-1.76,1.37,-1.76,1.56,-1.74,1.75,-1.69,1.94,-1.63,2.12,-1.54,2.29,-1.43,2.44,-1.3,2.58,-1.15,2.71,-0.985,2.81,-0.806,2.89,-0.615,2.95,-0.415,2.99,-0.209,3,-7.35e-16
+ r = 0: cos θ = −{1|2}, θ = {2π|3}, {4π|3}
+ 그 사이에서 r < 0이라 점이 반대쪽에 찍힘 // Between them r < 0, so points are plotted on the opposite side
+ 고리는 {2π|3} < θ < {4π|3} // The loop is drawn for {2π|3} < θ < {4π|3}
+ θ = π에서 r = −1: 직교좌표 (1, 0) // At θ = π, r = −1: the point (1, 0)
= 등대의 불빛 // Lighthouse and radar
R 레이더 화면의 가운데가 등대입니다. 배 P는 (8, {π|6}), 배 Q는 (6, {2π|3}) (km)에 있습니다. // A radar screen is centred on a lighthouse. Ship P is at (8, {π|6}) and ship Q at (6, {2π|3}), in km.
~ gr; -7,10,-1.5,7.5; =; G0,0,6.928,4; G0,0,-3,5.196; p6.928,4,P; p-3,5.196,Q; p0,0
?A 두 배의 위치를 직교좌표로 나타내세요. // Give the position of each ship in rectangular coordinates.
+ P(8 cos {π|6}, 8 sin {π|6}) = (4√(3), 4)
+ Q(6 cos {2π|3}, 6 sin {2π|3}) = (−3, 3√(3))
?T 두 배 사이의 거리를 구하고, 직교좌표를 쓰지 않고도 구할 수 있음을 보이세요. // Find the distance between the ships, and show that you can do it without rectangular coordinates.
+ 두 방향 사이의 각 {2π|3} − {π|6} = {π|2} // The angle between the directions: {2π|3} − {π|6} = {π|2}
+ 직각삼각형: √(8^2 + 6^2) = 10 km // Right triangle: √(8^2 + 6^2) = 10 km
+ 직각이 아니면 코사인법칙 d^2 = r₁^2 + r₂^2 − 2r₁r₂ cos(θ₂ − θ₁) // If not a right angle, use the cosine law d^2 = r₁^2 + r₂^2 − 2r₁r₂ cos(θ₂ − θ₁)
?C 레이더가 직교좌표보다 극좌표를 쓰는 까닭을 설명하세요. // Explain why radar uses polar rather than rectangular coordinates.
+ 안테나는 한 점에서 돌면서 전파를 보냄 // The antenna turns about one point as it sends signals
+ 돌아온 시간에서 거리 r이, 안테나의 방향에서 각 θ가 바로 나옴 // The echo time gives r directly and the antenna’s direction gives θ
+ “어느 쪽으로 얼마나 멀리”가 길을 찾는 데 바로 쓰임 // “Which way and how far” is just what a navigator needs
= 정원의 꽃밭 // A garden design
R 정원사가 극곡선 r = 4 + 2 sin θ (m)를 따라 꽃밭의 테두리를 만듭니다. // A gardener lays the edge of a flower bed along the polar curve r = 4 + 2 sin θ (m).
~ gr; -7.5,7.5,-3.2,7; =; s4,0,4.16,0.364,4.28,0.755,4.36,1.17,4.4,1.6,4.39,2.05,4.33,2.5,4.22,2.95,4.05,3.4,3.83,3.83,3.56,4.24,3.23,4.62,2.87,4.96,2.46,5.27,2.01,5.52,1.54,5.73,1.04,5.88,0.522,5.97,3.67e-16,6,-0.522,5.97,-1.04,5.88,-1.54,5.73,-2.01,5.52,-2.46,5.27,-2.87,4.96,-3.23,4.62,-3.56,4.24,-3.83,3.83,-4.05,3.4,-4.22,2.95,-4.33,2.5,-4.39,2.05,-4.4,1.6,-4.36,1.17,-4.28,0.755,-4.16,0.364,-4,4.9e-16,-3.81,-0.333,-3.6,-0.634,-3.36,-0.901,-3.12,-1.13,-2.86,-1.33,-2.6,-1.5,-2.34,-1.64,-2.08,-1.74,-1.83,-1.83,-1.59,-1.89,-1.35,-1.93,-1.13,-1.96,-0.924,-1.98,-0.725,-1.99,-0.535,-2,-0.353,-2,-0.175,-2,-3.67e-16,-2,0.175,-2,0.353,-2,0.535,-2,0.725,-1.99,0.924,-1.98,1.13,-1.96,1.35,-1.93,1.59,-1.89,1.83,-1.83,2.08,-1.74,2.34,-1.64,2.6,-1.5,2.86,-1.33,3.12,-1.13,3.36,-0.901,3.6,-0.634,3.81,-0.333,4,-9.8e-16; p0,0
?A 원점에서 테두리까지의 거리가 가장 먼 곳과 가장 가까운 곳, 그리고 x축 위의 두 점을 구하세요. // Find the farthest and nearest points of the edge from the origin, and its two points on the x-axis.
+ sin θ = 1: 6 m, 점 (0, 6) // sin θ = 1: 6 m, at (0, 6)
+ sin θ = −1: 2 m, 점 (0, −2) // sin θ = −1: 2 m, at (0, −2)
+ θ = 0, π: 4 m, 점 (±4, 0) // θ = 0, π: 4 m, at (±4, 0)
?T 꽃밭의 가로의 길이는 8 m보다 깁니다. θ = {π|6}일 때의 점을 구해 이를 보이세요. // The bed is more than 8 m wide. Show this by finding the point at θ = {π|6}.
+ r = 4 + 2 × {1|2} = 5
+ x = 5 cos {π|6} = {5√(3)|2} ≈ 4.33
+ 대칭인 점 θ = {5π|6}에서 x ≈ −4.33 // By symmetry x ≈ −4.33 at θ = {5π|6}
+ 폭이 적어도 8.66 m // The width is at least 8.66 m
?C r = 4 + 2 cos θ로 바꾸면 꽃밭이 어떻게 달라지는지, 그래프를 그리지 않고 설명하세요. // Without graphing, explain how the bed changes if the equation becomes r = 4 + 2 cos θ.
+ sin θ = cos(θ − {π|2})이므로 모양과 크기가 같음 // sin θ = cos(θ − {π|2}), so the shape and size are the same
+ 오른쪽으로(시계 방향) 90° 돌아감 // It is turned 90° clockwise
+ 가장 먼 점이 위쪽 (0, 6)에서 오른쪽 (6, 0)으로 옮겨 감 // The farthest point moves from (0, 6) at the top to (6, 0) on the right
@pc5
= t 없애기 // Eliminating the parameter
A x = 2t − 1, y = t^2 + 3 (−1 ≤ t ≤ 3)에서 t를 없앤 식과 x의 범위, 시작점과 끝점을 구하세요. // For x = 2t − 1, y = t^2 + 3 with −1 ≤ t ≤ 3, eliminate t. Give the range of x and the starting and ending points.
+ t = {x + 1|2}
+ y = {(x + 1)^2|4} + 3
+ −3 ≤ x ≤ 5
+ (−3, 4)에서 (5, 12)까지 // From (−3, 4) to (5, 12)
= 선분을 매개변수로 // Parametrizing a segment
A 점 A(1, 5)에서 B(7, −3)까지 0 ≤ t ≤ 1 동안 가는 매개변수함수를 쓰고, t = {1|4}일 때의 위치를 구하세요. 같은 길을 4초에 가려면 어떻게 바꾸나요? // Write parametric equations that travel from A(1, 5) to B(7, −3) for 0 ≤ t ≤ 1, and find the position at t = {1|4}. How would you make the trip take 4 seconds?
+ x = 1 + 6t, y = 5 − 8t
+ t = {1|4}: (2.5, 3)
+ t를 {t|4}로 바꿈: x = 1 + 1.5t, y = 5 − 2t (0 ≤ t ≤ 4) // Replace t by {t|4}: x = 1 + 1.5t, y = 5 − 2t for 0 ≤ t ≤ 4
= 그래프에 없는 것 // What the graph does not show
C 매개변수함수의 그래프(지나간 길)만 보아서는 알 수 없는 것을 두 가지 말하고, x = cos t, y = sin t와 x = cos 2t, y = −sin 2t를 예로 들어 설명하세요. // Name two things you cannot tell from the path of a parametric function alone. Use x = cos t, y = sin t and x = cos 2t, y = −sin 2t as examples.
+ 둘 다 같은 원 x^2 + y^2 = 1 // Both trace the circle x^2 + y^2 = 1
+ 방향: 첫째는 시계 반대 방향, 둘째는 시계 방향 // Direction: the first goes counterclockwise, the second clockwise
+ 빠르기: 둘째가 두 배 빨라 π 동안 한 바퀴 // Speed: the second is twice as fast, one turn in time π
+ 그래서 t의 값이나 화살표를 함께 적음 // So we also label values of t or draw arrows
= 원과 타원 // Circles and ellipses
A 중심이 (2, −1)이고 가로 반지름 5, 세로 반지름 3인 타원을 매개변수로 나타내고, 시계 반대 방향으로 (7, −1)에서 출발하는지 확인하세요. x, y의 식도 쓰세요. // Write parametric equations for the ellipse with centre (2, −1), horizontal radius 5 and vertical radius 3. Check that it starts at (7, −1) and goes counterclockwise. Give the x–y equation too.
~ gr; -5,9,-5.5,3.5; =; O2,-1,5,3; p2,-1; p7,-1
+ x = 2 + 5 cos t, y = −1 + 3 sin t
+ t = 0: (7, −1)
+ t = {π|2}: (2, 2)로 위쪽으로 가므로 시계 반대 방향 // t = {π|2}: (2, 2), going up, so counterclockwise
+ {(x − 2)^2|25} + {(y + 1)^2|9} = 1
= 만나는가 부딪치는가 // Crossing or colliding?
T 점 P는 x = t, y = 2t − 1, 점 Q는 x = 6 − t, y = t + 2 (t ≥ 0)를 따라 움직입니다. 두 점이 부딪치는지, 부딪치지 않고 길만 만나는지 판단하세요. // Point P moves along x = t, y = 2t − 1 and Q along x = 6 − t, y = t + 2 for t ≥ 0. Do they collide, or do only their paths cross?
+ x가 같은 때: t = 6 − t, t = 3 // Equal x: t = 6 − t, so t = 3
+ t = 3: P의 y = 5, Q의 y = 5 // At t = 3: P has y = 5 and Q has y = 5
+ 두 좌표가 같은 때에 같음 // Both coordinates agree at the same time
+ (3, 5)에서 부딪침 // They collide at (3, 5)
= 시간을 바꾸면 // Changing the clock
C x = f(t), y = g(t)에서 t를 2t로 바꿀 때와 t를 t − 3으로 바꿀 때, 길과 움직임이 어떻게 달라지는지 설명하세요. // For x = f(t), y = g(t), explain how the path and the motion change when t is replaced by 2t and by t − 3.
+ 둘 다 지나가는 길은 같음 (t가 모든 실수일 때) // In both cases the path is the same, when t is any real number
+ 2t: 두 배 빠르게 움직임 // 2t: the motion is twice as fast
+ t − 3: 같은 빠르기로 3만큼 늦게 출발함 // t − 3: the same speed, but starting 3 later
+ t의 범위가 정해져 있으면 범위도 함께 바꾸어야 같은 길 // If t has a fixed interval, it must be changed too to keep the same path
= 위치와 평균변화율 // Average rates in x and y
A x(t) = t^2 − 4t, y(t) = 3t − 1일 때 t = 1에서 t = 4까지 x와 y의 평균변화율을 구하고, 두 위치를 잇는 직선의 기울기를 구하세요. // For x(t) = t^2 − 4t and y(t) = 3t − 1, find the average rates of change of x and y from t = 1 to t = 4, and the slope of the line joining the two positions.
+ x(1) = −3, x(4) = 0: {0 − (−3)|3} = 1
+ y(1) = 2, y(4) = 11: {11 − 2|3} = 3
+ 기울기는 두 변화율의 비 {3|1} = 3 // The slope is the ratio of the rates: {3|1} = 3
= 가장 왼쪽 점 // The leftmost point
T x = t^2 − 6t + 5, y = t^3 − 3t (0 ≤ t ≤ 5)를 따라 움직이는 점이 가장 왼쪽에 있을 때와 y축을 지날 때의 위치를 모두 구하세요. // A point moves along x = t^2 − 6t + 5, y = t^3 − 3t for 0 ≤ t ≤ 5. Find its position when it is farthest left and each time it is on the y-axis.
+ x = (t − 3)^2 − 4
+ t = 3에서 가장 왼쪽: (−4, 18) // Farthest left at t = 3: (−4, 18)
+ x = (t − 1)(t − 5) = 0, t = 1, 5
+ (0, −2)와 (0, 110) // (0, −2) and (0, 110)
= 축구공 // A soccer kick
R 찬 공의 위치는 t초 뒤 x = 12t, y = 9t − 5t^2 (m)입니다. // A kicked ball is at x = 12t, y = 9t − 5t^2 (m) after t seconds.
~ gr; -1.5,24,-1.5,8; =; J0,21.6|P-0.034722,0.75,0; x10; x20
?A 공이 땅에 닿는 때와 그때까지 간 거리를 구하세요. // Find when the ball lands and how far it has gone.
+ t(9 − 5t) = 0에서 t = 1.8초 // t(9 − 5t) = 0 gives t = 1.8 s
+ 12 × 1.8 = 21.6 m
?T 18 m 떨어진 곳에 높이 2.44 m인 골대가 있습니다. 공이 골대 안으로 들어가는지 판단하고, 공이 가장 높을 때를 구하세요. // A goal 2.44 m high is 18 m away. Decide whether the ball goes in, and find when it is highest.
+ 12t = 18에서 t = 1.5 // 12t = 18 gives t = 1.5
+ 9 × 1.5 − 5 × 1.5^2 = 2.25 m
+ 2.44 m보다 낮으므로 들어감 // Below 2.44 m, so it goes in
+ t = 0.9초에 가장 높고 9 × 0.9 − 5 × 0.81 = 4.05 m // Highest at t = 0.9 s: 9 × 0.9 − 5 × 0.81 = 4.05 m
?C t를 없앤 식 y = 0.75x − {5x^2|144}로도 골인지 알 수 있습니다. 그런데도 매개변수가 필요한 질문을 하나 만들고 까닭을 설명하세요. // The equation y = 0.75x − {5x^2|144}, with t eliminated, also answers the goal question. Make up a question that needs the parameter, and explain why.
+ 예: 골키퍼가 1.3초 만에 막으러 올 수 있나요? // For example: can the goalkeeper get there in 1.3 seconds?
+ x와 y만의 식에는 시간이 없음 // The x–y equation contains no time
+ 공은 1.5초에 도착하므로 1.3초면 먼저 닿을 수 있음 // The ball arrives at 1.5 s, so in 1.3 s the keeper is there first
= 대관람차 // A Ferris wheel
R 대관람차는 중심의 높이가 25 m, 반지름이 20 m이고 8분에 한 바퀴 돕니다. 탄 사람은 t = 0에 맨 아래에서 시계 반대 방향으로 출발합니다. // A Ferris wheel has its centre 25 m up, radius 20 m, and turns once in 8 minutes. A rider starts at the bottom at t = 0 and goes counterclockwise.
~ gr; -34,34,-4,48; =; O0,25,20,20; p0,5; p0,25; y25; y5
?A 중심의 바로 아래 땅을 원점으로 하여 x(t), y(t)를 쓰고, t = 2일 때 위치를 구하세요. // Put the origin on the ground below the centre. Write x(t) and y(t), and find the position at t = 2.
+ 1분에 {2π|8} = {π|4}라디안 // {2π|8} = {π|4} radians per minute
+ x = 20 sin({π|4}t), y = 25 − 20 cos({π|4}t)
+ t = 2: (20, 25)
?T 한 바퀴 도는 동안 높이가 35 m보다 높은 시간을 구하세요. // In one turn, for how long is the rider more than 35 m up?
+ 25 − 20 cos({π|4}t) > 35에서 cos({π|4}t) < −{1|2} // 25 − 20 cos({π|4}t) > 35 gives cos({π|4}t) < −{1|2}
+ {2π|3} < {π|4}t < {4π|3}
+ {8|3} < t < {16|3}
+ {8|3}분, 약 2분 40초 // {8|3} minutes, about 2 minutes 40 seconds
?C 시계 방향으로 도는 관람차라면 식의 어디가 바뀌는지, 높이의 식은 왜 그대로인지 설명하세요. // If the wheel turned clockwise, explain what changes in the equations and why the height formula does not.
+ x만 부호가 바뀜: x = −20 sin({π|4}t) // Only x changes sign: x = −20 sin({π|4}t)
+ 왼쪽과 오른쪽이 뒤바뀐 것이기 때문 // Left and right are swapped
+ 맨 아래에서 출발해 올라가는 높이는 어느 쪽으로 돌아도 같음 // Starting from the bottom, the rider rises in the same way in either direction
`);
