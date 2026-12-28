/* 서술형 연습 10문제 (IB: 금융·보로노이·카이제곱·푸아송·고윳값·그래프) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@ib6
= 달마다 붙는 이자 // Interest every month
A 5000달러를 연이율 4.8%, 월복리로 3년 동안 맡겼을 때 받는 돈과 이자를 구하세요. 1.004^36 ≈ 1.15455 // $5000 is invested for 3 years at 4.8% per year, compounded monthly. Find the final amount and the interest. 1.004^36 ≈ 1.15455
+ 한 달 이율 4.8 ÷ 12 = 0.4 (%) // Monthly rate 4.8 ÷ 12 = 0.4 (%)
+ 3 × 12 = 36달 // 3 × 12 = 36 months
+ 5000 × 1.15455 = 5772.75달러 // 5000 × 1.15455 = 5772.75 dollars
+ 이자 772.75달러 // Interest: 772.75 dollars
= 실효이율과 실질이율 // Effective and real rates
A 연이율 6%, 월복리입니다. 1년의 실효이율을 구하고, 물가상승률이 2.5%일 때 실질이율을 구하세요. 1.005^12 ≈ 1.06168 // A rate of 6% per year is compounded monthly. Find the effective annual rate, and the real rate if inflation is 2.5%. 1.005^12 ≈ 1.06168
+ 실효이율 약 6.17% // Effective rate about 6.17%
+ {1.06168|1.025} ≈ 1.0358
+ 실질이율 약 3.58% // Real rate about 3.58%
= 돈은 늘었는데 // More money, less to buy
C 100달러를 이율 3%로 1년 맡기는 동안 물가가 5% 올랐습니다. 돈이 늘었는데도 손해인 까닭을 빵 한 개(5달러)로 설명하세요. // $100 earns 3% for a year while prices rise 5%. Use loaves of bread at $5 to explain why you lose even though you have more money.
+ 처음에는 빵 100 ÷ 5 = 20개 // At first you could buy 100 ÷ 5 = 20 loaves
+ 1년 뒤 돈은 103달러, 빵값은 5.25달러 // After a year you have $103 and bread costs $5.25
+ 103 ÷ 5.25 ≈ 19.6개로 줄어듦 // 103 ÷ 5.25 ≈ 19.6 loaves, which is fewer
+ 실질이율은 음수로 약 −1.9% // The real rate is negative, about −1.9%
= 감가상각 // Depreciation
A 24 000달러짜리 기계의 값이 해마다 15%씩 떨어집니다. 5년 뒤의 값과, 처음 값의 몇 %인지 구하세요. 0.85^5 ≈ 0.4437 // A machine costing $24 000 loses 15% of its value each year. Find its value after 5 years and as a percent of the original. 0.85^5 ≈ 0.4437
+ 해마다 0.85배 // Multiply by 0.85 each year
+ 24000 × 0.4437 ≈ 10649달러 // 24000 × 0.4437 ≈ 10649 dollars
+ 처음 값의 약 44.4%; 15%의 5배인 75%가 떨어진 것이 아님 // About 44.4% of the original; the loss is not 5 times 15%, or 75%
= 일찍 시작하기 // Starting early
T 연이율 6%, 월복리로 달마다 200달러씩 저축합니다. 10년과 15년 뒤의 금액을 구하고, 5년 먼저 시작한 효과를 넣은 돈과 비교하세요. 1.005^120 ≈ 1.81940, 1.005^180 ≈ 2.45409 // $200 is saved each month at 6% per year compounded monthly. Find the amounts after 10 and 15 years, and compare the effect of starting 5 years earlier with the money paid in. 1.005^120 ≈ 1.81940, 1.005^180 ≈ 2.45409
+ 10년: 200 × {1.81940 − 1|0.005} = 32776달러 // 10 years: 200 × {1.81940 − 1|0.005} = 32776 dollars
+ 15년: 200 × {2.45409 − 1|0.005} ≈ 58164달러 // 15 years: 200 × {2.45409 − 1|0.005} ≈ 58164 dollars
+ 더 넣은 돈은 200 × 60 = 12000달러 // Extra money paid in: 200 × 60 = 12000 dollars
+ 늘어난 돈은 58164 − 32776 = 25388달러로 두 배가 넘음 // The extra amount is 58164 − 32776 = 25388 dollars, more than twice that
= 처음에는 왜 이자뿐일까 // Why the early payments are mostly interest
C 같은 돈을 달마다 갚아도 처음에는 거의 이자이고 나중에는 거의 원금인 까닭을 설명하고, 일찍 조금 더 갚으면 좋은 까닭을 말하세요. // The monthly payment is always the same, yet early payments are mostly interest and late ones mostly principal. Explain why, and why paying a little extra early helps.
+ 이자는 남은 빚에 붙음 // Interest is charged on what is still owed
+ 처음에는 남은 빚이 커서 이자가 큼 // At first the debt is large, so the interest is large
+ 원금이 줄면 이자가 줄고 원금으로 가는 돈이 점점 커짐 // As the debt falls, the interest falls and more goes to the principal
+ 일찍 더 갚으면 남은 모든 달의 이자가 줄어듦 // Paying extra early lowers the interest in every later month
= 대출 상환표 // An amortization table
A 6000달러를 한 달 이율 1%로 빌려 달마다 500달러씩 갚습니다. 처음 두 달의 이자, 원금, 남은 빚을 구해 표를 채우세요. // $6000 is borrowed at 1% per month and repaid at $500 a month. Find the interest, principal and balance for the first two months to complete the table.
~ tb; 달//month,이자//interest,원금//principal,남은 빚//balance/1,?,?,?/2,?,?,?
+ 1달: 이자 6000 × 0.01 = 60, 원금 500 − 60 = 440 // Month 1: interest 6000 × 0.01 = 60, principal 500 − 60 = 440
+ 남은 빚 6000 − 440 = 5560 // Balance 6000 − 440 = 5560
+ 2달: 이자 5560 × 0.01 = 55.60, 원금 500 − 55.60 = 444.40 // Month 2: interest 5560 × 0.01 = 55.60, principal 500 − 55.60 = 444.40
+ 남은 빚 5560 − 444.40 = 5115.60 // Balance 5560 − 444.40 = 5115.60
= 두 대출 비교 // Comparing two loans
T 10 000달러를 빌립니다. A: 한 달 0.5%, 60달, 달마다 193.33달러. B: 한 달 0.4%, 36달, 달마다 298.81달러. A의 달마다 갚는 돈을 공식으로 확인하고, 두 대출의 전체 이자를 비교해 어떤 사람에게 어느 것이 나은지 말하세요. 1.005^(−60) ≈ 0.74137 // $10 000 is borrowed. A: 0.5% a month for 60 months, paying $193.33. B: 0.4% a month for 36 months, paying $298.81. Check A’s payment with the formula, compare the total interest, and say who should choose which. 1.005^(−60) ≈ 0.74137
+ {10000 × 0.005|1 − 0.74137} ≈ 193.33
+ A: 193.33 × 60 = 11599.80, 이자 약 1600달러 // A: 193.33 × 60 = 11599.80, interest about $1600
+ B: 298.81 × 36 = 10757.16, 이자 약 757달러 // B: 298.81 × 36 = 10757.16, interest about $757
+ 달마다 100달러쯤 더 낼 수 있으면 B, 빠듯하면 A // Choose B if you can pay about $100 more a month; choose A if money is tight
= 신용카드 빚 // Credit card debt
R 신용카드 빚 2000달러에 달마다 1.5%의 이자가 붙습니다. // A credit card debt of $2000 is charged 1.5% interest each month.
?A 달마다 40달러만 낼 때 첫 달에 줄어드는 빚을 구하세요. // If only $40 is paid each month, how much does the debt fall in the first month?
+ 이자 2000 × 0.015 = 30 // Interest: 2000 × 0.015 = 30
+ 40 − 30 = 10달러만 줄어듦 // The debt falls by only 40 − 30 = 10 dollars
?T 달마다 100달러를 내면 몇 달 만에 다 갚는지, 전체 이자가 약 얼마인지 구하세요. ln 0.7 ≈ −0.35667, ln 1.015 ≈ 0.014889 // If $100 is paid each month, how many months will it take, and about how much interest is paid? ln 0.7 ≈ −0.35667, ln 1.015 ≈ 0.014889
+ 2000 = 100 × {1 − 1.015^(−n)|0.015}
+ 1.015^(−n) = 1 − 0.3 = 0.7
+ n = {0.35667|0.014889} ≈ 23.96, 24달 // n = {0.35667|0.014889} ≈ 23.96, so 24 months
+ 이자는 약 2396 − 2000 = 396달러 // Interest is about 2396 − 2000 = 396 dollars
?C 달마다 30달러를 내면 어떻게 되는지, 25달러를 내면 어떻게 되는지 설명하세요. // Explain what happens if $30 is paid each month, and if $25 is paid.
+ 30달러는 이자와 똑같아 빚이 영원히 2000달러 // $30 exactly covers the interest, so the debt stays at $2000 for ever
+ 25달러는 이자보다 적어 빚이 오히려 늘어남 // $25 is less than the interest, so the debt grows
+ 늘어난 빚에 다시 이자가 붙어 점점 빨라짐 // Interest is then charged on a larger debt, so it grows faster and faster
= 은퇴한 뒤의 생활비 // Living on savings
R 은퇴한 사람이 300 000달러를 한 달 이율 0.4%로 맡기고 달마다 말에 2000달러씩 찾아 씁니다. // A retired person has $300 000 earning 0.4% a month and withdraws $2000 at the end of each month.
?A 첫 달과 둘째 달이 끝난 뒤에 남은 돈을 구하세요. // Find the balance after the first and second months.
+ 300000 × 1.004 − 2000 = 299200
+ 299200 × 1.004 − 2000 = 298396.80
?T 돈이 몇 년 동안 가는지 구하세요. ln 0.4 ≈ −0.91629, ln 1.004 ≈ 0.003992 // For how many years will the money last? ln 0.4 ≈ −0.91629, ln 1.004 ≈ 0.003992
+ 300000 = 2000 × {1 − 1.004^(−n)|0.004}
+ 1 − 1.004^(−n) = 0.6, 1.004^(−n) = 0.4
+ n = {0.91629|0.003992} ≈ 229.5달 // n = {0.91629|0.003992} ≈ 229.5 months
+ 약 19년 // About 19 years
?C 돈이 영원히 줄지 않게 하려면 달마다 얼마를 찾아야 하는지, 물가가 오르면 이 계획에 어떤 문제가 있는지 설명하세요. // How much could be withdrawn each month so that the money never runs down? What problem does inflation cause for this plan?
+ 이자만큼만: 300000 × 0.004 = 1200달러 // Only the interest: 300000 × 0.004 = 1200 dollars
+ 그러면 원금 300 000달러가 그대로 남음 // Then the $300 000 stays the same
+ 물가가 오르면 같은 1200달러로 살 수 있는 것이 해마다 줄어듦 // With inflation, the same $1200 buys less each year
@ib7
= 수직이등분선 // A perpendicular bisector
A 두 가게 A(2, 1), B(6, 3)의 보로노이 경계가 되는 직선의 방정식을 구하고, (3, 5)에 사는 사람에게 가까운 가게를 말하세요. // Find the Voronoi edge between shops A(2, 1) and B(6, 3), and say which shop is nearer to a person at (3, 5).
+ 중점 (4, 2), AB의 기울기 {3 − 1|6 − 2} = {1|2} // Midpoint (4, 2), slope of AB {3 − 1|6 − 2} = {1|2}
+ 수직인 기울기 −2: y = −2x + 10 // Perpendicular slope −2: y = −2x + 10
+ A까지 1 + 16 = 17, B까지 9 + 4 = 13 (거리의 제곱) // Squared distances: 1 + 16 = 17 to A and 9 + 4 = 13 to B
+ B가 더 가까움 // B is nearer
= 보로노이 꼭짓점 // A Voronoi vertex
A 세 우물 A(0, 0), B(8, 0), C(2, 6)에서 같은 거리에 있는 점과 그 거리를 구하세요. // Find the point equally far from the wells A(0, 0), B(8, 0) and C(2, 6), and that distance.
+ AB의 수직이등분선 x = 4 // Perpendicular bisector of AB: x = 4
+ AC: x^2 + y^2 = (x − 2)^2 + (y − 6)^2에서 x + 3y = 10 // AC: x^2 + y^2 = (x − 2)^2 + (y − 6)^2 gives x + 3y = 10
+ y = 2, 점 (4, 2) // y = 2: the point (4, 2)
+ 거리 √(16 + 4) = √(20) ≈ 4.47 // Distance √(16 + 4) = √(20) ≈ 4.47
= 변과 꼭짓점의 뜻 // What edges and vertices mean
C 그림은 세 학교 A, B, C의 보로노이 다이어그램입니다. 칸, 변, 꼭짓점이 각각 무엇을 뜻하는지 학교까지의 거리로 설명하세요. // The picture is the Voronoi diagram of three schools A, B and C. Explain what the cells, edges and vertex mean in terms of distance to the schools.
~ gr; -4,12,-4,9; =; !; p0,0,A; p8,0,B; p2,6,C; s4,2,4,-4; s4,2,-4,4.667; s4,2,11,9
+ 칸: 그 안의 어디에서나 그 칸의 학교가 가장 가까움 // Cell: everywhere inside it, that cell’s school is the nearest
+ 변: 양쪽 두 학교까지의 거리가 같음 // Edge: the two schools on either side are equally near
+ 꼭짓점: 세 학교까지의 거리가 모두 같음 // Vertex: all three schools are equally far
+ 변은 두 학교를 잇는 선분의 수직이등분선 위에 있음 // Each edge lies on the perpendicular bisector of two schools
= 연못의 넓이 // The area of a pond
A 연못의 폭을 2 m마다 재었더니 0, 3, 5, 6, 4, 0 m였습니다. 사다리꼴 공식으로 넓이를 어림하세요. // The width of a pond, measured every 2 m, is 0, 3, 5, 6, 4, 0 m. Estimate its area with the trapezoidal rule.
+ 끝값의 합 0, 가운데 값의 합 3 + 5 + 6 + 4 = 18 // Ends add to 0; middle values add to 3 + 5 + 6 + 4 = 18
+ {2|2}(0 + 2 × 18)
+ 36 m²
= 가장 먼 곳 찾기 // As far as possible from all three
T 세 마을 A(1, 1), B(9, 1), C(5, 9)를 꼭짓점으로 하는 삼각형 안에 시끄러운 공장을 지으려고 합니다. 가장 가까운 마을까지의 거리가 가장 커지는 곳을 구하고, 변 AB의 중점보다 얼마나 나은지 비교하세요. // A noisy factory is to be built inside the triangle of towns A(1, 1), B(9, 1) and C(5, 9), as far as possible from the nearest town. Find the best place and compare it with the midpoint of AB.
~ gr; -1,11,-0.8,10.6; =; s1,1,9,1,5,9,1,1; p1,1,A; p9,1,B; p5,9,C
+ 세 마을에서 같은 거리에 있는 보로노이 꼭짓점을 찾음 // Look for the Voronoi vertex, equally far from all three
+ x = 5, 16 + (y − 1)^2 = (9 − y)^2에서 y = 4 // x = 5, and 16 + (y − 1)^2 = (9 − y)^2 gives y = 4
+ (5, 4)에서 거리 √(16 + 9) = 5 // At (5, 4) the distance is √(16 + 9) = 5
+ AB의 중점 (5, 1)에서는 4이므로 1만큼 더 멂 // At the midpoint (5, 1) it is only 4, so (5, 4) is better by 1
= 넘칠까 모자랄까 // Too big or too small?
C 사다리꼴 공식의 어림값이 참값보다 클 때와 작을 때를 곡선의 볼록한 방향으로 설명하고, 더 정확하게 하는 방법을 말하세요. // Use the concavity of a curve to explain when the trapezoidal rule is too large and when too small, and say how to improve it.
~ gr; -0.4,4.6,-1.5,18; P1,0,1; s0,0,0,1,2,5,4,17,4,0; x2; x4
+ 사다리꼴의 윗변은 곡선 위의 두 점을 잇는 선분 // The top of each trapezoid joins two points on the curve
+ 아래로 볼록하면 선분이 곡선 위에 있어 크게 나옴 // Concave up: the segments lie above the curve, so the estimate is too large
+ 위로 볼록하면 선분이 아래에 있어 작게 나옴 // Concave down: they lie below, so it is too small
+ 간격을 좁히면 선분이 곡선에 붙어 오차가 줄어듦 // Narrower strips hug the curve and reduce the error
= 어림의 오차 // The size of the error
A ∫[0, 4] (x^2 + 1) dx를 사다리꼴 4개로 어림하고, 정확한 값과의 백분율 오차를 구하세요. // Estimate ∫[0, 4] (x^2 + 1) dx with 4 trapezoids, and find the percentage error.
+ 함숫값 1, 2, 5, 10, 17 // Values 1, 2, 5, 10, 17
+ {1|2}(1 + 17 + 2 × 17) = 26
+ 정확한 값 {64|3} + 4 = {76|3} ≈ 25.33 // Exact value {64|3} + 4 = {76|3} ≈ 25.33
+ {26 − 25.33|25.33} ≈ 0.026, 약 2.6% // {26 − 25.33|25.33} ≈ 0.026, about 2.6%
= 새 카페가 생기면 // When a new café opens
T 두 카페 A(0, 0), B(10, 0)이 있는 거리에 새 카페 D(4, 6)이 생깁니다. D의 칸의 경계가 되는 두 직선과 새 꼭짓점을 구하고, (5, 2)와 (5, 0)에 사는 사람이 어느 카페로 가는지 판단하세요. // Cafés A(0, 0) and B(10, 0) are joined by a new café D(4, 6). Find the two lines that bound D’s cell and the new vertex. Which café will people at (5, 2) and (5, 0) use?
+ AD: 중점 (2, 3), 기울기 −{2|3}: y = −{2|3}x + {13|3} // AD: midpoint (2, 3), slope −{2|3}: y = −{2|3}x + {13|3}
+ BD: 중점 (7, 3), 기울기 1: y = x − 4 // BD: midpoint (7, 3), slope 1: y = x − 4
+ x = 5, y = 1: 꼭짓점 (5, 1) // They meet at x = 5, y = 1: vertex (5, 1)
+ (5, 2)는 D까지 √(17), A와 B까지 √(29)이므로 D // From (5, 2): √(17) to D, √(29) to A and B, so D
+ (5, 0)은 A와 B까지 5, D까지 √(37)이므로 A나 B // From (5, 0): 5 to A and B, √(37) to D, so A or B
= 비의 양 어림하기 // Estimating rainfall
R 세 관측소 P(2, 2), Q(8, 2), S(5, 8)에서 잰 비의 양은 12, 20, 15 mm입니다. 관측소가 없는 곳은 가장 가까운 관측소의 값을 씁니다. // Weather stations P(2, 2), Q(8, 2) and S(5, 8) measured 12, 20 and 15 mm of rain. Elsewhere, the value of the nearest station is used.
~ gr; -2,12,-1.5,10.5; =; p2,2,P; p8,2,Q; p5,8,S; s5,4.25,5,-1.5; s5,4.25,-2,7.75; s5,4.25,12,7.75
?A 마을 (4, 3)의 비의 양을 어림하세요. // Estimate the rainfall in a village at (4, 3).
+ P까지 √(4 + 1) = √(5) // To P: √(4 + 1) = √(5)
+ Q까지 √(17), S까지 √(26) // To Q: √(17); to S: √(26)
+ P가 가장 가까우므로 12 mm // P is the nearest, so 12 mm
?T 세 관측소에서 같은 거리에 있는 점을 구하고, 새 관측소를 그곳에 세우면 좋은 까닭을 말하세요. // Find the point equally far from all three stations, and say why it is a good place for a new station.
+ PQ의 수직이등분선 x = 5 // Perpendicular bisector of PQ: x = 5
+ 9 + (y − 2)^2 = (8 − y)^2
+ 13 − 4y = 64 − 16y, y = 4.25: (5, 4.25)
+ 관측소 사이에서 가장 가까운 관측소까지의 거리가 3.75로 가장 멀어 어림이 가장 약한 곳 // Between the stations it is the farthest from any of them, 3.75 away, so the estimate is weakest there
?C 이 방법으로 만든 비의 지도가 실제와 다른 점을 설명하고, 더 나은 방법을 하나 말하세요. // Explain how a rain map made this way differs from reality, and suggest a better method.
+ 경계를 넘는 순간 12 mm에서 20 mm로 갑자기 바뀜 // The value jumps from 12 mm to 20 mm on crossing an edge
+ 실제 비의 양은 조금씩 달라짐 // Real rainfall changes gradually
+ 가까운 관측소일수록 크게 쳐서 세 값의 평균을 냄 // Average the three values, giving nearer stations more weight
= 강물의 양 // How much water in a river?
R 폭이 10 m인 강의 깊이를 2 m마다 재었습니다. // The depth of a 10 m wide river is measured every 2 m.
~ gr; -0.8,11,-3.2,0.9; !; s0,0,2,-1.2,4,-2.1,6,-2.4,8,-1.5,10,0,0,0; d2,0,2,-1.2; d4,0,4,-2.1; d6,0,6,-2.4; d8,0,8,-1.5; t1.7,0.35,1.2; t3.7,0.35,2.1; t5.7,0.35,2.4; t7.7,0.35,1.5
?A 강의 단면의 넓이를 사다리꼴 공식으로 어림하세요. // Estimate the area of the cross-section with the trapezoidal rule.
+ 1.2 + 2.1 + 2.4 + 1.5 = 7.2
+ {2|2}(0 + 2 × 7.2) = 14.4 m²
?T 물이 1초에 0.5 m 흐를 때 1초와 1시간에 흐르는 물의 양을 구하고, 한 사람이 하루에 0.2 m³를 쓸 때 1시간의 물로 몇 명이 하루를 쓸 수 있는지 구하세요. // The water flows at 0.5 m per second. Find the volume that passes in one second and in one hour. If a person uses 0.2 m³ a day, how many people could use one hour’s flow for a day?
+ 14.4 × 0.5 = 7.2 m³
+ 7.2 × 3600 = 25920 m³
+ 25920 ÷ 0.2 = 129600명 // 25920 ÷ 0.2 = 129600 people
?C 강바닥이 둥글게 파였다면 어림한 넓이가 참값보다 큰지 작은지 설명하고, 결과를 믿을 만하게 하려면 무엇을 더 재야 하는지 말하세요. // If the river bed is rounded, is the estimate larger or smaller than the true area? What else should be measured to make it more reliable?
+ 잰 곳 사이의 바닥이 선분보다 더 깊음 // Between the measurements the bed is deeper than the straight segments
+ 그래서 어림값이 참값보다 작음 // So the estimate is smaller than the true area
+ 1 m마다 깊이를 재고, 자리마다 물의 속력도 재어야 함 // Measure the depth every 1 m, and the speed of the water at several places
@ib8
= 계절마다 같을까 // Is every season the same?
A 200명의 생일을 계절로 나누었더니 봄 44, 여름 56, 가을 60, 겨울 40명이었습니다. 계절마다 같은 비율인지 5% 기준값 7.81로 검정하세요. // The birthdays of 200 people fall in spring 44, summer 56, autumn 60, winter 40. Test whether the seasons are equally likely, using the 5% critical value 7.81.
~ tb; 계절//season,봄//spring,여름//summer,가을//autumn,겨울//winter/사람//people,44,56,60,40
+ H₀: 네 계절의 확률이 모두 {1|4}, 기대도수 50 // H₀: each season has probability {1|4}; expected counts 50
+ {36 + 36 + 100 + 100|50} = 5.44
+ 자유도 4 − 1 = 3 // Degrees of freedom 4 − 1 = 3
+ 5.44 < 7.81이므로 기각하지 못함: 다르다는 증거가 모자람 // 5.44 < 7.81, so do not reject: not enough evidence of a difference
= 완두콩의 비 // Mendel’s ratio
A 유전 법칙은 네 종류의 완두콩이 9 : 3 : 3 : 1로 나온다고 합니다. 160개를 세었더니 84, 35, 28, 13개였습니다. 기대도수와 χ²을 구하고 7.81과 비교하세요. // A genetic law predicts four kinds of peas in the ratio 9 : 3 : 3 : 1. Of 160 peas the counts are 84, 35, 28 and 13. Find the expected counts and χ², and compare with 7.81.
+ 160 ÷ 16 = 10이므로 90, 30, 30, 10 // 160 ÷ 16 = 10, so 90, 30, 30, 10
+ {36|90} + {25|30} + {4|30} + {9|10}
+ χ² ≈ 2.27
+ 7.81보다 작아 법칙과 잘 어울림 // Below 7.81, so the data are consistent with the law
= 자유도의 뜻 // What degrees of freedom mean
C 항목이 5개이고 합이 100일 때 적합도 검정의 자유도가 왜 4인지 설명하고, 자료에서 평균을 구해 기대도수를 만들었다면 어떻게 되는지 말하세요. // With 5 categories and a total of 100, explain why a goodness-of-fit test has 4 degrees of freedom. What changes if the mean was estimated from the data to find the expected counts?
+ 합이 정해져 있으므로 4개를 알면 마지막 하나는 저절로 정해짐 // The total is fixed, so four counts determine the last
+ 자유롭게 바뀔 수 있는 것은 4개 // Only 4 counts are free to vary
+ 자료에서 평균을 구하면 맞추어진 것이 하나 더 생김 // Estimating the mean from the data adds one more restriction
+ 자유도는 5 − 1 − 1 = 3 // The degrees of freedom become 5 − 1 − 1 = 3
= 두 심사위원 // Two judges
A 두 심사위원이 다섯 작품에 매긴 순위가 표와 같습니다. 스피어만 상관계수를 구하고 뜻을 쓰세요. // The table shows two judges’ rankings of five works. Find Spearman’s rank correlation and interpret it.
~ tb; ,P,Q,R,S,T/1,1,2,3,4,5/2,2,1,4,3,5
+ 순위의 차 −1, 1, −1, 1, 0 // Rank differences −1, 1, −1, 1, 0
+ ∑d² = 4
+ 1 − {6 × 4|5 × 24} = 0.8
+ 두 심사위원의 생각이 꽤 비슷함 // The judges agree quite strongly
= 피어슨과 스피어만 // Pearson against Spearman
T x = 1, 2, 3, 4, 5일 때 y = 2, 4, 8, 16, 32입니다. 스피어만 상관계수를 구하고, 피어슨 상관계수 0.933과 다른 까닭을 설명하세요. log y를 쓰면 피어슨 상관계수는 얼마일까요? // For x = 1, 2, 3, 4, 5 the values of y are 2, 4, 8, 16, 32. Find Spearman’s coefficient and explain why it differs from Pearson’s, 0.933. What would Pearson’s be for x and log y?
~ gr; -0.8,6,-4,36; p1,2; p2,4; p3,8; p4,16; p5,32; x1; x5; y16; y32
+ x가 커지면 y도 늘 커져 순위가 똑같음: 1 // y always rises with x, so the ranks match: 1
+ 피어슨은 직선에 가까운 정도를 재는데 점들은 곡선 위에 있음 // Pearson measures closeness to a line, but the points lie on a curve
+ log y = x log 2로 직선 // log y = x log 2 is a straight line
+ 그러므로 피어슨도 1 // So Pearson’s would also be 1
= 순위를 쓰는 까닭 // Why use ranks?
C 연봉과 행복도의 자료에 연봉이 100배인 사람이 한 명 있습니다. 피어슨보다 스피어만 상관계수가 나은 까닭과, 순위로 바꿀 때 잃는 것을 설명하세요. // In data on salary and happiness, one person earns 100 times as much as the others. Explain why Spearman’s coefficient is better than Pearson’s here, and what is lost by using ranks.
+ 피어슨은 값의 크기를 그대로 써서 한 사람에게 크게 흔들림 // Pearson uses the actual sizes, so one person can swing it
+ 순위로는 그저 1등일 뿐이라 영향이 작음 // As a rank that person is simply first, so the effect is small
+ 행복도처럼 간격이 정확하지 않은 점수에도 알맞음 // Ranks also suit scores such as happiness, whose steps are not exact
+ 대신 얼마나 차이 나는지는 알 수 없게 됨 // But we lose how large the differences are
= 같은 순위가 있을 때 // Tied ranks
A 다섯 학생의 공부 시간은 3, 5, 6, 2, 1, 점수는 80, 90, 90, 70, 60입니다. 큰 값부터 순위를 매기고(같으면 평균 순위) 순위의 차의 제곱의 합과 스피어만 상관계수의 어림값을 공식으로 구하세요. // Five students studied 3, 5, 6, 2, 1 hours and scored 80, 90, 90, 70, 60. Rank from the largest, averaging ties. Find the sum of squared rank differences and use the formula to estimate Spearman’s coefficient.
+ 시간의 순위 3, 2, 1, 4, 5 // Ranks for hours: 3, 2, 1, 4, 5
+ 점수의 순위: 1등과 2등이 같아 1.5씩, 곧 3, 1.5, 1.5, 4, 5 // Ranks for scores: first and second tie at 1.5, giving 3, 1.5, 1.5, 4, 5
+ 0 + 0.25 + 0.25 + 0 + 0 = 0.5
+ 1 − {6 × 0.5|120} = 0.975
= 아들과 딸의 수 // Boys in families
T 아이가 셋인 80가족에서 아들이 0, 1, 2, 3명인 가족은 14, 26, 28, 12가족입니다. 아들의 수가 B(3, 0.5)를 따르는지 5% 기준값 7.81로 검정하고, p를 자료에서 구했다면 무엇이 달라지는지 쓰세요. // Of 80 families with three children, 14, 26, 28 and 12 have 0, 1, 2 and 3 boys. Test whether the number of boys follows B(3, 0.5), using the 5% critical value 7.81. What would change if p were estimated from the data?
+ 확률 {1|8}, {3|8}, {3|8}, {1|8}: 기대도수 10, 30, 30, 10 // Probabilities {1|8}, {3|8}, {3|8}, {1|8}: expected 10, 30, 30, 10
+ {16|10} + {16|30} + {4|30} + {4|10} ≈ 2.67
+ 자유도 3, 2.67 < 7.81이므로 B(3, 0.5)와 어울림 // 3 degrees of freedom; 2.67 < 7.81, so the data fit B(3, 0.5)
+ p를 자료에서 구하면 자유도가 2로 줄어 기준값도 바뀜 // If p were estimated, there would be 2 degrees of freedom and a different critical value
= 사탕 봉지 // A bag of candies
R 회사는 사탕의 색이 빨강 30%, 노랑 25%, 초록 20%, 주황 15%, 보라 10%라고 합니다. 200개를 세었습니다. // A company says its candies are 30% red, 25% yellow, 20% green, 15% orange and 10% purple. 200 candies are counted.
~ tb; 색//colour,빨강//red,노랑//yellow,초록//green,주황//orange,보라//purple/개수//count,50,54,44,26,26
?A 색깔마다 기대도수를 구하세요. // Find the expected count for each colour.
+ 200 × 0.3 = 60, 200 × 0.25 = 50
+ 200 × 0.2 = 40, 200 × 0.15 = 30, 200 × 0.1 = 20
?T χ²을 구하고 5% 기준값 9.49로 결론을 내리세요. 가장 크게 이바지한 색은 무엇일까요? // Find χ² and conclude with the 5% critical value 9.49. Which colour contributes most?
+ {100|60} + {16|50} + {16|40} + {16|30} + {36|20}
+ 1.67 + 0.32 + 0.4 + 0.53 + 1.8 = 4.72
+ 자유도 4, 4.72 < 9.49이므로 기각하지 못함 // 4 degrees of freedom; 4.72 < 9.49, so do not reject
+ 보라색이 1.8로 가장 큼 // Purple contributes most, 1.8
?C “그러므로 회사의 말이 증명되었다”가 왜 지나친 말인지 설명하세요. // Explain why “so the company’s claim is proved” goes too far.
+ 회사의 말과 어긋난다는 증거가 모자랄 뿐 // There is only too little evidence against the claim
+ 이 자료는 조금 다른 비율과도 어울릴 수 있음 // The data could also fit slightly different percentages
+ 더 많은 사탕을 세면 작은 차이가 드러날 수도 있음 // Counting more candies might reveal a small difference
= 값과 맛 // Price and taste
R 식당 여섯 곳의 값의 순위와 손님 평가의 순위입니다. // Six restaurants are ranked by price and by customer rating.
~ tb; ,A,B,C,D,E,F/값//price,1,2,3,4,5,6/평가//rating,2,1,4,3,6,5
?A 스피어만 상관계수를 구하세요. // Find Spearman’s rank correlation.
+ 차의 제곱이 모두 1이므로 ∑d² = 6 // Every squared difference is 1, so ∑d² = 6
+ 1 − {6 × 6|6 × 35} ≈ 0.829
?T n = 6일 때 양쪽 5% 기준값은 0.886입니다. 결론을 내리고, 같은 상관계수가 식당 20곳에서 나왔다면(기준값 0.447) 어떻게 되는지 비교하세요. // For n = 6 the two-sided 5% critical value is 0.886. Draw a conclusion, and compare with getting the same coefficient from 20 restaurants (critical value 0.447).
+ 0.829 < 0.886이므로 상관이 있다는 증거가 모자람 // 0.829 < 0.886, so there is not enough evidence of a correlation
+ 20곳이면 0.829 > 0.447이므로 상관이 있다는 증거가 있음 // With 20 restaurants, 0.829 > 0.447, so there is evidence
+ 자료가 적으면 우연히도 큰 상관이 나올 수 있기 때문 // With few data, a large correlation can easily arise by chance
?C 비싼 식당의 평가가 높다고 해서 “값을 올리면 평가가 올라간다”고 말할 수 있는지 설명하세요. // If expensive restaurants are rated higher, does raising prices raise ratings? Explain.
+ 상관은 원인을 뜻하지 않음 // Correlation does not mean cause
+ 좋은 재료와 솜씨가 값과 평가를 함께 높였을 수 있음 // Good ingredients and skill may raise both price and rating
+ 음식은 그대로 두고 값만 올리면 평가는 오히려 내려갈 수 있음 // Raising only the price may even lower the rating
@ib9
= 푸아송분포의 확률 // Poisson probabilities
A 책 한 쪽에 있는 오타의 수가 Po(3)을 따릅니다. 오타가 꼭 2개일 확률과 적어도 1개일 확률을 구하세요. e^(−3) ≈ 0.0498 // The number of typos on a page follows Po(3). Find the probability of exactly 2 typos, and of at least 1. e^(−3) ≈ 0.0498
+ P(X = 2) = {3^2|2} × 0.0498 ≈ 0.224
+ P(X = 0) = e^(−3) ≈ 0.0498
+ 1 − 0.0498 = 0.9502
= 시간을 바꾸면 // Changing the time interval
A 별똥별이 한 시간에 평균 2개 보입니다. 3시간 동안 많아야 1개 볼 확률을 구하세요. e^(−6) ≈ 0.00248 // Meteors are seen at an average of 2 per hour. Find the probability of seeing at most 1 in 3 hours. e^(−6) ≈ 0.00248
+ 3시간의 평균 2 × 3 = 6, Po(6) // The mean for 3 hours is 2 × 3 = 6: Po(6)
+ P(X = 0) + P(X = 1) = e^(−6)(1 + 6)
+ 7 × 0.00248 ≈ 0.0174
= 푸아송을 써도 될까 // Is Poisson suitable?
C 푸아송분포를 쓰기 위한 조건을 쓰고, 다음 중 알맞지 않은 것을 골라 까닭을 설명하세요.  ① 한 시간에 길에서 주운 동전의 수  ② 학교 식당에 1분마다 들어오는 학생 수 (점심시간 앞뒤) // State the conditions for a Poisson model. Which of these is not suitable, and why?  ① Coins found on a street in an hour  ② Students entering a cafeteria each minute around lunchtime
+ 일이 서로 독립으로, 한 번에 하나씩 일어남 // Events happen independently and one at a time
+ 일어나는 평균 비율이 일정함 // The average rate is constant
+ ②는 점심 종이 울리면 비율이 갑자기 커짐 // In ② the rate jumps when the lunch bell rings
+ 친구끼리 함께 들어와 독립도 아님 // Friends arrive together, so arrivals are not independent
= 전이행렬 // A transition matrix
A 오늘 자전거로 온 학생의 70%가 내일도 자전거로, 버스로 온 학생의 20%가 내일은 자전거로 옵니다. 전이행렬 T를 쓰고, 오늘 자전거가 40%일 때 내일과 모레의 비율을 구하세요. // Of students who cycle today 70% cycle tomorrow; of those who take the bus today 20% cycle tomorrow. Write the transition matrix T. If 40% cycle today, find the percentages tomorrow and the day after.
~ tb; 내일↓ 오늘→//next ↓ now →,자전거//bike,버스//bus/자전거//bike,0.7,0.2/버스//bus,0.3,0.8
+ T = ⟦0.7,0.2;0.3,0.8⟧
+ 내일: 0.7 × 0.4 + 0.2 × 0.6 = 0.40 // Tomorrow: 0.7 × 0.4 + 0.2 × 0.6 = 0.40
+ 모레도 똑같이 0.40: 40%와 60%가 안정 상태 // The day after it is 0.40 again: 40% and 60% is the steady state
= 안정 상태 구하기 // Finding the steady state
T T = ⟦0.9,0.3;0.1,0.7⟧의 안정 상태를 구하고, 처음에 모두 둘째 상태에 있을 때 한 단계와 두 단계 뒤를 구해 안정 상태로 다가가는지 확인하세요. // Find the steady state of T = ⟦0.9,0.3;0.1,0.7⟧. Starting with everyone in the second state, find the states after one and two steps and check that they approach it.
+ 0.9a + 0.3b = a에서 a = 3b // 0.9a + 0.3b = a gives a = 3b
+ a + b = 1이므로 a = 0.75, b = 0.25 // a + b = 1, so a = 0.75 and b = 0.25
+ 한 단계 뒤 (0.3, 0.7) // After one step (0.3, 0.7)
+ 두 단계 뒤 첫 성분 0.9 × 0.3 + 0.3 × 0.7 = 0.48 // After two steps the first entry is 0.9 × 0.3 + 0.3 × 0.7 = 0.48
+ 0, 0.3, 0.48, …로 0.75에 다가감 // 0, 0.3, 0.48, … approaches 0.75
= 처음을 잊는다 // Forgetting the start
C 안정 상태가 처음 상태와 상관없는 까닭을, 두 도시 사이의 이사를 예로 들어 “나가는 수와 들어오는 수”로 설명하세요. // Use people moving between two cities to explain, with “numbers leaving and arriving”, why the steady state does not depend on the starting state.
+ 한 도시에 사람이 많으면 떠나는 사람도 많음 // If one city has many people, many leave it
+ 그래서 많은 쪽은 줄고 적은 쪽은 늘어남 // So the larger one shrinks and the smaller one grows
+ 나가는 수와 들어오는 수가 같아지면 더 변하지 않음 // When the numbers leaving and arriving are equal, nothing changes
+ 이 균형점은 옮기는 비율만으로 정해짐 // That balance depends only on the moving rates
= 두 푸아송의 합 // Adding two Poisson variables
A 집에 오는 편지는 하루 평균 1.2통, 소포는 0.8개이고 서로 독립인 푸아송분포를 따릅니다. 하루에 온 것이 모두 3개일 확률과, 5일 동안 온 것의 평균과 분산을 구하세요. e^(−2) ≈ 0.1353 // A home receives on average 1.2 letters and 0.8 parcels a day, independent and Poisson. Find the probability of 3 items in total in a day, and the mean and variance of the total for 5 days. e^(−2) ≈ 0.1353
+ 합은 Po(1.2 + 0.8), 곧 Po(2) // The total follows Po(1.2 + 0.8), that is Po(2)
+ {2^3|6} × 0.1353 ≈ 0.180
+ 5일: 평균 2 × 5 = 10, 분산도 10 // 5 days: mean 2 × 5 = 10, variance also 10
= 평균을 거꾸로 // Finding the mean from a probability
T 어떤 가게에 10분 동안 손님이 한 명도 오지 않을 확률이 0.05입니다. 10분 동안 오는 손님 수의 평균을 구하고, 5분 동안 한 명도 오지 않을 확률을 두 가지 방법으로 구하세요. ln 20 ≈ 3.00 // The probability that no customer comes to a shop in 10 minutes is 0.05. Find the mean number in 10 minutes, and the probability of none in 5 minutes in two ways. ln 20 ≈ 3.00
+ e^(−λ) = 0.05, λ = ln 20 ≈ 3.00
+ 5분의 평균 1.5: e^(−1.5) ≈ 0.223 // Mean for 5 minutes 1.5: e^(−1.5) ≈ 0.223
+ 5분이 두 번 이어진 것이 10분: p^2 = 0.05 // Two 5-minute spells make 10 minutes: p^2 = 0.05
+ p = √(0.05) ≈ 0.224, 반올림 차이를 빼면 같음 // p = √(0.05) ≈ 0.224, the same apart from rounding
= 병원의 전화 // Calls to a clinic
R 병원에 한 시간에 전화가 평균 4번, 온라인 문의가 평균 2번 서로 독립으로 옵니다. 모두 푸아송분포를 따릅니다. // A clinic receives on average 4 phone calls and 2 online messages an hour, independently, each following a Poisson distribution.
?A 30분 동안 아무 연락도 없을 확률을 구하세요. e^(−3) ≈ 0.0498 // Find the probability of no contact at all in 30 minutes. e^(−3) ≈ 0.0498
+ 한 시간에 모두 평균 4 + 2 = 6 // The total mean is 4 + 2 = 6 per hour
+ 30분이면 3 // For 30 minutes it is 3
+ e^(−3) ≈ 0.0498
?T 직원 한 명은 30분에 2건까지 처리합니다. 처리하지 못하는 일이 생길 확률을 구하고, 직원을 늘려야 하는지 판단하세요. // One worker can deal with up to 2 contacts in 30 minutes. Find the probability of being overloaded and decide whether more staff are needed.
+ P(X ≤ 2) = e^(−3)(1 + 3 + 4.5)
+ 8.5 × 0.0498 ≈ 0.423
+ P(X ≥ 3) ≈ 0.577
+ 절반 넘게 넘치므로 한 명은 더 필요함 // It is overloaded more than half the time, so at least one more worker is needed
?C 새해 첫날 아침에 이 모형을 그대로 쓰면 안 되는 까닭을 설명하세요. // Explain why this model should not be used unchanged on New Year’s morning.
+ 연휴에는 평균 비율이 평소와 다름 // On a holiday the average rate is different from usual
+ 문을 여는 순간에 밀린 전화가 몰려 비율이 일정하지 않음 // Calls pile up at opening time, so the rate is not constant
+ 그날의 자료로 λ를 새로 구해야 함 // λ should be estimated again from data for such days
= 내일의 날씨 // Tomorrow’s weather
R 어떤 섬에서 맑은 날 다음 날은 0.8의 확률로 맑고, 비 온 날 다음 날은 0.4의 확률로 맑습니다. // On an island, a sunny day is followed by a sunny day with probability 0.8, and a rainy day by a sunny day with probability 0.4.
~ tb; 내일↓ 오늘→//next ↓ now →,맑음//sunny,비//rainy/맑음//sunny,0.8,0.4/비//rainy,0.2,0.6
?A 오늘 맑을 때 모레도 맑을 확률을 구하세요. // If today is sunny, find the probability that the day after tomorrow is sunny.
+ 맑음 → 맑음 → 맑음: 0.8 × 0.8 = 0.64 // Sunny → sunny → sunny: 0.8 × 0.8 = 0.64
+ 맑음 → 비 → 맑음: 0.2 × 0.4 = 0.08 // Sunny → rainy → sunny: 0.2 × 0.4 = 0.08
+ 0.64 + 0.08 = 0.72
?T 오랜 시간이 지난 뒤 맑은 날의 비율을 구하고, 1년에 맑은 날이 며칠쯤인지 구하세요. // Find the long-run proportion of sunny days and the number of sunny days in a year.
+ 0.8a + 0.4b = a, a = 2b
+ a = {2|3}, b = {1|3}
+ 365 × {2|3} ≈ 243일 // 365 × {2|3} ≈ 243 days
?C 이 모형이 날씨에 대해 가정하는 것을 두 가지 말하고, 실제와 다른 점을 설명하세요. // State two assumptions this model makes about the weather, and explain how reality differs.
+ 내일은 오늘에만 달려 있고 어제는 상관없음 // Tomorrow depends only on today, not on yesterday
+ 일 년 내내 확률이 같음 // The probabilities are the same all year
+ 실제로는 우기와 건기가 있고 비구름이 여러 날 이어지기도 함 // Real islands have wet and dry seasons, and storms can last several days
@ib10
= 고윳값과 고유벡터 // Eigenvalues and eigenvectors
A M = ⟦4,1;2,3⟧의 고윳값과 고유벡터를 구하고, 하나를 곱해서 확인하세요. // Find the eigenvalues and eigenvectors of M = ⟦4,1;2,3⟧, and check one by multiplying.
+ (4 − λ)(3 − λ) − 2 = λ^2 − 7λ + 10 = 0
+ λ = 5, 2
+ λ = 5: −x + y = 0에서 (1, 1); λ = 2: 2x + y = 0에서 (1, −2) // λ = 5: −x + y = 0 gives (1, 1); λ = 2: 2x + y = 0 gives (1, −2)
+ M(1, 1) = (4 + 1, 2 + 3) = (5, 5), 5배가 맞음 // M(1, 1) = (4 + 1, 2 + 3) = (5, 5), which is 5 times (1, 1)
= 거듭제곱하기 // A matrix power
A M = ⟦1,2;2,1⟧은 (1, 1)을 3배, (1, −1)을 −1배 합니다. (1, 0)을 두 고유벡터의 합으로 써서 M^4(1, 0)을 구하세요. // M = ⟦1,2;2,1⟧ multiplies (1, 1) by 3 and (1, −1) by −1. Write (1, 0) using these eigenvectors and find M^4(1, 0).
+ (1, 0) = {1|2}(1, 1) + {1|2}(1, −1)
+ 3^4 = 81, (−1)^4 = 1
+ M^4(1, 0) = {81|2}(1, 1) + {1|2}(1, −1)
+ = (41, 40)
= 고유벡터의 뜻 // What an eigenvector is
C 행렬이 평면의 화살표를 옮길 때 고유벡터가 특별한 까닭을 그림의 두 화살표로 설명하고, 고윳값이 음수나 0이면 어떻게 되는지 말하세요. // Use the arrows in the picture to explain what is special about an eigenvector when a matrix moves the plane. What happens if the eigenvalue is negative or 0?
~ gr; -1.2,7,-0.8,5.6; =; d0,0,4,4; G0,0,1.5,1.5; G0,0,3,0.6; p1.5,1.5; p4,4; p3,0.6; s0,0,4.8,3; p4.8,3; n1.2,2,u; n3.4,4.6,Mu; n3.5,0.7,v; n5.7,3.1,Mv
+ 보통의 화살표 v는 옮긴 뒤 방향이 달라짐 // An ordinary arrow v changes direction
+ 고유벡터 u는 같은 직선 위에 머물고 길이만 고윳값 배가 됨 // The eigenvector u stays on its line and is only stretched by the eigenvalue
+ 고윳값이 음수이면 같은 직선 위에서 반대쪽을 향함 // A negative eigenvalue flips it to the opposite side of the line
+ 0이면 그 화살표가 원점으로 모임 // With eigenvalue 0 it collapses to the origin
= 연립 미분방정식 // A system of differential equations
A x′ = x + 2y, y′ = 2x + y, x(0) = 4, y(0) = 0을 푸세요. 고윳값은 3과 −1, 고유벡터는 (1, 1)과 (1, −1)입니다. // Solve x′ = x + 2y, y′ = 2x + y with x(0) = 4, y(0) = 0. The eigenvalues are 3 and −1, with eigenvectors (1, 1) and (1, −1).
+ (x, y) = Ae^(3t)(1, 1) + Be^(−t)(1, −1)
+ A + B = 4, A − B = 0
+ A = 2, B = 2
+ x = 2e^(3t) + 2e^(−t), y = 2e^(3t) − 2e^(−t)
= 고윳값으로 모습 알기 // Reading the phase portrait
T 다음 고윳값을 가진 연립 미분방정식 (x′, y′) = M(x, y)의 해가 오랜 시간 뒤 어떻게 되는지 분류하세요.  ① −1, −4  ② 2, −3  ③ 2i, −2i  ④ −1 + 2i, −1 − 2i // Classify the long-term behaviour of (x′, y′) = M(x, y) for these eigenvalues.  ① −1, −4  ② 2, −3  ③ 2i, −2i  ④ −1 + 2i, −1 − 2i
+ ① 두 항이 모두 0으로: 원점으로 모임 // ① Both terms decay: everything goes to the origin
+ ② e^(2t)가 이겨 고유벡터를 따라 멀어짐: 안장점 // ② e^(2t) wins, so solutions escape along its eigenvector: a saddle
+ ③ 커지지도 작아지지도 않고 닫힌 길을 돎 // ③ No growth or decay: closed loops round the origin
+ ④ e^(−t)로 줄며 돎: 원점으로 들어가는 소용돌이 // ④ Turning while shrinking like e^(−t): a spiral into the origin
= 대각화의 쓸모 // Why diagonalize?
C M = PDP^(−1)이면 M^n = PD^nP^(−1)인 까닭을 M^3으로 설명하고, 왜 계산이 쉬워지는지 말하세요. // Use M^3 to explain why M = PDP^(−1) gives M^n = PD^nP^(−1), and why this makes the work easier.
+ M^3 = PDP^(−1) PDP^(−1) PDP^(−1)
+ 이웃한 P^(−1)P가 단위행렬이 되어 사라짐 // Each neighbouring P^(−1)P is the identity and disappears
+ PD^3P^(−1)만 남음 // Only PD^3P^(−1) is left
+ 대각행렬은 대각선의 수만 n제곱하면 됨 // For a diagonal matrix, just raise the diagonal entries to the power n
= 이계 미분방정식 // A second-order equation
A x″ + 3x′ + 2x = 0, x(0) = 1, x′(0) = 0을 y = x′로 놓아 연립방정식으로 바꾸고 x(t)를 구하세요. // Rewrite x″ + 3x′ + 2x = 0, x(0) = 1, x′(0) = 0 as a system using y = x′, and find x(t).
+ x′ = y, y′ = −2x − 3y
+ λ^2 + 3λ + 2 = 0, λ = −1, −2
+ x = Ae^(−t) + Be^(−2t), A + B = 1, −A − 2B = 0
+ A = 2, B = −1: x = 2e^(−t) − e^(−2t)
= 빈칸이 있는 행렬 // A missing entry
T M = ⟦a,2;3,4⟧의 한 고윳값이 1입니다. a와 다른 고윳값을 구하고, 두 고윳값의 합과 곱이 행렬의 무엇과 같은지 확인하세요. // One eigenvalue of M = ⟦a,2;3,4⟧ is 1. Find a and the other eigenvalue, and check how their sum and product appear in the matrix.
+ (a − 1)(4 − 1) − 6 = 0, a = 3
+ (3 − λ)(4 − λ) − 6 = λ^2 − 7λ + 6 = 0, λ = 1, 6
+ 합 1 + 6 = 7은 대각선의 합 3 + 4 // The sum 1 + 6 = 7 is the diagonal sum 3 + 4
+ 곱 1 × 6 = 6은 행렬식 12 − 6 // The product 1 × 6 = 6 is the determinant 12 − 6
= 도시와 교외 // City and suburbs
R 해마다 도시 사람의 10%가 교외로, 교외 사람의 20%가 도시로 옮깁니다. M = ⟦0.9,0.2;0.1,0.8⟧이고 지금 도시 30만, 교외 60만 명입니다. // Each year 10% of city people move to the suburbs and 20% of suburban people move to the city, so M = ⟦0.9,0.2;0.1,0.8⟧. Now 300 thousand live in the city and 600 thousand in the suburbs.
?A M의 고윳값과 고유벡터를 구하세요. // Find the eigenvalues and eigenvectors of M.
+ (0.9 − λ)(0.8 − λ) − 0.02 = λ^2 − 1.7λ + 0.7 = 0
+ λ = 1, 0.7
+ λ = 1: (2, 1), λ = 0.7: (1, −1)
?T (30, 60)을 고유벡터의 합으로 써서 n년 뒤 도시의 인구를 식으로 쓰고, 5년 뒤를 구하세요. 0.7^5 ≈ 0.168 // Write (300, 600) as a sum of eigenvectors, give a formula for the city population after n years, and find it after 5 years. 0.7^5 ≈ 0.168
+ (30, 60) = 30(2, 1) − 30(1, −1) // (300, 600) = 300(2, 1) − 300(1, −1)
+ n년 뒤 도시: 60 − 30 × 0.7^n (만 명) // City after n years: 600 − 300 × 0.7^n (thousand)
+ 60 − 30 × 0.168 ≈ 55.0만 명 // 600 − 300 × 0.168 ≈ 550 thousand
?C 오랜 시간이 지나면 어떻게 되는지, 두 고윳값 1과 0.7의 역할로 설명하세요. // Explain what happens in the long run, using the roles of the eigenvalues 1 and 0.7.
+ 0.7^n은 0으로 가서 처음의 치우침이 사라짐 // 0.7^n goes to 0, so the initial imbalance fades
+ 고윳값 1의 부분은 변하지 않고 남음 // The part with eigenvalue 1 stays unchanged
+ 도시 60만, 교외 30만으로 (2, 1)의 비에 가까워짐 // It approaches 600 thousand and 300 thousand, in the ratio (2, 1)
= 이어진 두 물탱크 // Two connected tanks
R 이어진 두 탱크의 물에 녹은 물감의 양 x, y(g)는 x′ = −2x + y, y′ = x − 2y를 따르고 처음에 x = 10, y = 0입니다. t는 시간입니다. // The dye x, y (g) in two connected tanks follows x′ = −2x + y, y′ = x − 2y, starting at x = 10, y = 0, with t in hours.
~ gr; -0.3,3.4,-1.2,11.5; s0,10,0.08,8.55,0.16,7.35,0.24,6.37,0.32,5.55,0.4,4.86,0.48,4.28,0.56,3.79,0.64,3.37,0.72,3.01,0.8,2.7,0.88,2.43,0.96,2.2,1.04,1.99,1.12,1.81,1.2,1.64,1.28,1.5,1.36,1.37,1.44,1.25,1.52,1.15,1.6,1.05,1.68,0.964,1.76,0.886,1.84,0.814,1.92,0.749,2,0.689,2.08,0.634,2.16,0.584,2.24,0.538,2.32,0.496,2.4,0.457,2.48,0.422,2.56,0.389,2.64,0.359,2.72,0.331,2.8,0.305,2.88,0.282,2.96,0.26,3.04,0.24,3.12,0.221,3.2,0.204; d0,0,0.08,0.682,0.16,1.17,0.24,1.5,0.32,1.72,0.4,1.85,0.48,1.91,0.56,1.92,0.64,1.9,0.72,1.86,0.8,1.79,0.88,1.72,0.96,1.63,1.04,1.55,1.12,1.46,1.2,1.37,1.28,1.28,1.36,1.2,1.44,1.12,1.52,1.04,1.6,0.968,1.68,0.9,1.76,0.835,1.84,0.774,1.92,0.717,2,0.664,2.08,0.615,2.16,0.569,2.24,0.526,2.32,0.487,2.4,0.45,2.48,0.416,2.56,0.384,2.64,0.355,2.72,0.328,2.8,0.303,2.88,0.28,2.96,0.258,3.04,0.239,3.12,0.22,3.2,0.203; t0.42,6,x; t0.15,3.3,y; x1; x2; x3; y5; y10
?A 고윳값과 고유벡터를 구하세요. // Find the eigenvalues and eigenvectors.
+ (−2 − λ)^2 − 1 = 0
+ λ = −1, −3
+ λ = −1: (1, 1), λ = −3: (1, −1)
?T x(t), y(t)를 구하고 y가 가장 클 때를 구하세요. ln 3 ≈ 1.0986 // Find x(t) and y(t), and when y is greatest. ln 3 ≈ 1.0986
+ A + B = 10, A − B = 0에서 A = B = 5 // A + B = 10 and A − B = 0 give A = B = 5
+ x = 5e^(−t) + 5e^(−3t), y = 5e^(−t) − 5e^(−3t)
+ y′ = −5e^(−t) + 15e^(−3t) = 0, e^(2t) = 3
+ t = {1.0986|2} ≈ 0.549시간 // t = {1.0986|2} ≈ 0.549 hours
?C 시간이 지나면 두 탱크의 양이 거의 같아지면서 함께 줄어드는 까닭을 식으로 설명하세요. // Use the formulas to explain why the two amounts become almost equal and then decrease together.
+ 두 식의 차이는 10e^(−3t)로 빨리 사라짐 // Their difference, 10e^(−3t), dies away quickly
+ 5e^(−t)가 천천히 줄어 오래 남음 // 5e^(−t) decreases slowly and lasts longer
+ 그래서 (x, y)는 고유벡터 (1, 1)의 방향을 따라 0으로 감 // So (x, y) goes to 0 along the eigenvector (1, 1)
@ib11
= 차수와 변의 수 // Degrees and edges
A 꼭짓점이 5개인 연결된 그래프의 차수가 3, 3, 2, 4, 2입니다. 변의 수를 구하고, 오일러 회로와 오일러 트레일이 있는지 말하세요. // A connected graph with 5 vertices has degrees 3, 3, 2, 4 and 2. Find the number of edges, and say whether it has an Eulerian circuit or trail.
+ 3 + 3 + 2 + 4 + 2 = 14
+ 변은 14 ÷ 2 = 7개 // Edges: 14 ÷ 2 = 7
+ 홀수 차수가 둘이므로 회로는 없음 // Two vertices have odd degree, so there is no circuit
+ 두 홀수점 사이를 잇는 오일러 트레일은 있음 // There is an Eulerian trail from one odd vertex to the other
= 인접행렬 // An adjacency matrix
A 그림의 인접행렬 M을 (A, B, C, D의 차례로) 쓰고, M²에서 A행 D열과 A행 A열의 수를 구해 뜻을 말하세요. // Write the adjacency matrix M of the graph (in the order A, B, C, D). Find the entries of M² in row A, column D and in row A, column A, and say what they mean.
~ gr; -1,6.2,-0.8,4; =; !; s0,0,1.5,2.6,3,0,0,0; s3,0,5.4,0; p0,0; p1.5,2.6; p3,0; p5.4,0; n-0.4,0,A; n1.5,3.2,B; n3,-0.6,C; n5.8,0,D
+ M = ⟦0,1,1,0;1,0,1,0;1,1,0,1;0,0,1,0⟧
+ A행 D열: 0 + 0 + 1 + 0 = 1, 길이 2로 가는 길은 A–C–D 하나 // Row A, column D: 0 + 0 + 1 + 0 = 1; the only walk of length 2 is A–C–D
+ A행 A열: 0 + 1 + 1 + 0 = 2, A–B–A와 A–C–A // Row A, column A: 0 + 1 + 1 + 0 = 2: A–B–A and A–C–A
= 악수 정리 // The handshake lemma
C 파티에서 홀수 명과 악수한 사람의 수가 언제나 짝수인 까닭을 그래프로 설명하세요. // Use graphs to explain why the number of people at a party who shook an odd number of hands is always even.
+ 사람은 꼭짓점, 악수는 변, 악수한 수는 차수 // People are vertices, handshakes are edges, and the count for each person is a degree
+ 악수 한 번은 두 사람의 차수를 1씩 올리므로 차수의 합은 짝수 // Each handshake adds 1 to two degrees, so the sum of degrees is even
+ 짝수 차수의 합은 짝수이므로 홀수 차수의 합도 짝수 // Even degrees add to an even number, so the odd degrees must too
+ 홀수를 더해 짝수가 되려면 그 개수가 짝수여야 함 // Odd numbers add to an even total only if there is an even number of them
= 최소 신장 트리 // A minimum spanning tree
A 크루스칼의 방법으로 최소 신장 트리의 변을 고른 차례대로 쓰고 전체 길이를 구하세요. // Use Kruskal’s algorithm. List the edges of the minimum spanning tree in the order chosen, and find the total weight.
~ gr; -1,8.6,-1.2,5.3; =; !; s0,2,2.5,4,2.5,0,0,2; s2.5,4,5,4,5,0,2.5,0; s2.5,0,5,4,7.5,2,5,0; p0,2; p2.5,4; p2.5,0; p5,4; p5,0; p7.5,2; n-0.5,2,A; n2.5,4.7,B; n2.5,-0.7,C; n5,4.7,D; n5,-0.7,E; n8,2,F; c1.25,3,8; c1.25,1,5; c2.5,2,4; c3.75,4,9; c3.75,2,7; c3.75,0,10; c5,2,6; c6.25,3,2; c6.25,1,3
+ DF 2, EF 3, BC 4, AC 5
+ DE 6은 D–E–F–D가 닫히므로 버림 // Skip DE 6 because it closes D–E–F–D
+ CD 7로 둘을 이음 // CD 7 joins the two parts
+ 2 + 3 + 4 + 5 + 7 = 21
= 우체부 문제 // The Chinese postman
T 네 마을 사이의 길을 모두 한 번 이상 지나 처음 자리로 돌아오는 가장 짧은 길이를 구하세요. // Find the shortest route that uses every road at least once and returns to the start.
~ gr; -1,6,-0.9,4.6; =; !; s0,3.6,5,3.6,5,0,0,0,0,3.6; s0,3.6,5,0; s5,3.6,0,0; p0,3.6; p5,3.6; p5,0; p0,0; n-0.4,4,A; n5.4,4,B; n5.4,-0.4,C; n-0.4,-0.4,D; c2.5,3.6,5; c5,1.8,4; c2.5,0,6; c0,1.8,3; c1.25,2.7,7; c3.75,2.7,8
+ 모든 길의 합 5 + 4 + 6 + 3 + 7 + 8 = 33 // Total of all roads: 5 + 4 + 6 + 3 + 7 + 8 = 33
+ 네 점의 차수가 모두 3으로 홀수 // All four vertices have odd degree 3
+ 짝짓기: AB + CD = 11, AC + BD = 15, AD + BC = 7 // Pairings: AB + CD = 11, AC + BD = 15, AD + BC = 7
+ 가장 짧은 AD와 BC를 한 번 더 지남 // Repeat the shortest pairing, AD and BC
+ 33 + 7 = 40
= 길인가 마을인가 // Every road or every town?
C 우체부 문제와 외판원 문제의 차이를, 눈을 치우는 차와 택배 트럭을 예로 들어 설명하세요. 어느 쪽이 왜 더 어려운지도 쓰세요. // Use a snow plough and a delivery truck to explain how the Chinese postman and travelling salesman problems differ. Which is harder, and why?
+ 눈 치우는 차는 모든 길(변)을 지나야 함: 우체부 문제 // A snow plough must cover every road (edge): the postman problem
+ 택배 트럭은 모든 집(꼭짓점)에 들르면 됨: 외판원 문제 // A truck must visit every address (vertex): the salesman problem
+ 우체부 문제는 홀수점을 짝지으면 정확한 답이 나옴 // The postman problem is solved exactly by pairing odd vertices
+ 외판원 문제는 빠른 방법이 알려져 있지 않아 위와 아래의 한계로 어림함 // No fast exact method is known for the salesman problem, so we use upper and lower bounds
= 가장 가까운 곳부터 // Nearest neighbour
A 표는 다섯 도시 사이의 거리입니다. A에서 출발해 가장 가까운 도시부터 들르는 방법으로 돌아오는 길과 그 길이를 구하세요. // The table gives distances between five towns. Starting at A, use the nearest-neighbour method to find a round trip and its length.
~ tb; ,A,B,C,D,E/A,–,8,5,9,7/B,8,–,6,4,10/C,5,6,–,7,3/D,9,4,7,–,8/E,7,10,3,8,–
+ A에서 C (5), C에서 E (3) // A to C (5), C to E (3)
+ E에서 남은 B 10, D 8 중 D (8), D에서 B (4) // From E, B is 10 and D is 8, so D (8); then B (4)
+ B에서 A로 돌아옴 (8) // Back from B to A (8)
+ 5 + 3 + 8 + 4 + 8 = 28
= 아래쪽 한계 // A lower bound
T 표의 거리에서 꼭짓점 A를 지우는 방법으로 외판원 문제의 아래쪽 한계를 구하세요. 28인 길을 찾았다면 가장 짧은 길이에 대해 무엇을 말할 수 있을까요? // For the distances in the table, delete vertex A to find a lower bound for the travelling salesman problem. If a trip of length 28 is known, what can you say about the shortest trip?
~ tb; ,A,B,C,D,E/A,–,8,5,9,7/B,8,–,6,4,10/C,5,6,–,7,3/D,9,4,7,–,8/E,7,10,3,8,–
+ B, C, D, E의 최소 신장 트리: CE 3, BD 4, BC 6, 합 13 // Minimum spanning tree of B, C, D, E: CE 3, BD 4, BC 6, total 13
+ A에서 가장 짧은 두 변 5 + 7 = 12 // Two shortest edges at A: 5 + 7 = 12
+ 아래쪽 한계 13 + 12 = 25 // Lower bound 13 + 12 = 25
+ 가장 짧은 길이는 25 이상 28 이하 // The shortest length is at least 25 and at most 28
= 건물을 잇는 케이블 // Cabling a campus
R 다섯 건물을 인터넷 케이블로 이으려고 합니다. 표는 거리(m)입니다. // Five buildings are to be linked by internet cable. The table gives distances in metres.
~ tb; ,P,Q,R,S,T/P,–,30,50,60,90/Q,30,–,40,55,80/R,50,40,–,20,45/S,60,55,20,–,35/T,90,80,45,35,–
?A P에서 시작하는 프림의 방법으로 필요한 케이블의 가장 짧은 길이를 구하세요. // Use Prim’s algorithm from P to find the least length of cable needed.
+ PQ 30, QR 40, RS 20, ST 35
+ 30 + 40 + 20 + 35 = 125 m
?T R과 S 사이에 강이 있어 바로 이을 수 없다고 합니다. 새 최소 길이와 늘어난 길이를 구하세요. // A river makes it impossible to link R and S directly. Find the new least length and the increase.
+ PQ 30, QR 40, RT 45, TS 35
+ 30 + 40 + 45 + 35 = 150 m
+ 150 − 125 = 25 m 늘어남 // An increase of 150 − 125 = 25 m
?C 건물 다섯을 잇는 데 케이블이 꼭 4개면 되는 까닭과, 5개를 놓으면 좋은 점과 나쁜 점을 설명하세요. // Explain why exactly 4 cables are enough for five buildings, and one advantage and one disadvantage of using 5.
+ 첫 건물에서 시작해 케이블 하나마다 새 건물이 하나씩 이어짐 // Starting with one building, each cable joins one new building
+ 다섯째 케이블은 이미 이어진 둘을 잇는 고리를 만들어 비용만 늘어남 // A fifth cable makes a loop between buildings already linked, which costs more
+ 대신 고리 위의 하나가 끊겨도 인터넷이 이어짐 // But if one cable in the loop breaks, everything stays connected
= 박물관 관람 길 // A museum route
R 그림의 점은 전시실, 선은 문입니다. // In the picture the dots are museum rooms and the lines are doors.
~ gr; -1,6.4,-1.2,5.3; =; !; s0,2,2.5,4,2.5,0,0,2; s2.5,4,5,4,5,0,2.5,0; s2.5,0,5,4; p0,2; p2.5,4; p2.5,0; p5,4; p5,0; n-0.5,2,A; n2.5,4.7,B; n2.5,-0.7,C; n5,4.7,D; n5,-0.7,E
?A 각 전시실의 차수를 구하고, 차수의 합으로 문의 수를 확인하세요. // Find the degree of each room, and use their sum to check the number of doors.
+ A 2, B 3, C 4, D 3, E 2
+ 2 + 3 + 4 + 3 + 2 = 14, 문은 7개 // 2 + 3 + 4 + 3 + 2 = 14, so 7 doors
?T 모든 문을 꼭 한 번씩 지나는 길을 하나 찾고, 처음 자리로 돌아오게 하려면 문을 어디에 하나 더 내야 하는지 구하세요. // Find a route that uses every door exactly once. Where should one more door be added so that the route can return to its start?
+ 홀수점 B와 D에서 시작하고 끝나야 함 // It must start and end at the odd rooms B and D
+ 예: B–A–C–B–D–C–E–D // For example B–A–C–B–D–C–E–D
+ B와 D 사이에 문을 하나 더 냄 // Add a second door between B and D
+ 그러면 모든 차수가 짝수라 회로가 생김 // Then every degree is even, so a circuit exists
?C 처음과 끝이 아닌 전시실의 차수가 짝수여야 하는 까닭을 설명하세요. // Explain why every room that is not the start or end must have an even degree.
+ 지나가는 전시실은 들어갈 때 문 하나, 나올 때 다른 문 하나를 씀 // Passing through a room uses one door to enter and another to leave
+ 그래서 문을 둘씩 짝지어 쓰게 됨 // So its doors are used up in pairs
+ 홀수이면 문 하나가 남거나, 들어간 뒤 나올 수 없음 // With an odd number, one door is left over or you get stuck inside
`);
