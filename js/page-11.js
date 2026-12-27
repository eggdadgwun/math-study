/* IB 핵심 정리 페이지 (ib6~ib11). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.ib6 = `
# 복리
~ 눈사람을 만들 때 작은 눈덩이를 굴리면, 커질수록 한 바퀴에 붙는 눈도 많아져요. 돈도 똑같이 굴러갑니다. 이것이 복리예요! // Roll a small snowball and the bigger it gets, the more snow sticks each turn. Money rolls the same way: compound interest!
= 이자에도 이자가 붙는다 // Interest on interest
+ 100달러에 해마다 10%라면 첫해 이자는 10달러. 다음 해에는 110달러의 10%인 11달러가 붙어요. 1달러가 더 붙은 까닭은 이자에도 이자가 붙었기 때문이에요. // At 10% a year, $100 earns $10 first. Next year 10% of $110 is $11. The extra dollar is interest on the interest.
% 해 ; 단리 10% ; 복리 10% / 0 ; 100 ; 100 / 1 ; 110 ; 110 / 2 ; 120 ; 121 / 3 ; 130 ; 133.10 / 10 ; 200 ; 259.37 // year ; simple 10% ; compound 10% / 0 ; 100 ; 100 / 1 ; 110 ; 110 / 2 ; 120 ; 121 / 3 ; 130 ; 133.10 / 10 ; 200 ; 259.37
= 공식 // The formula
$ FV = PV × (1 + i)^n
+ PV는 처음 금액, FV는 나중 금액, i는 한 기간의 이율, n은 기간의 수예요. "한 기간"이 열쇠입니다! // PV is the starting amount, FV the final amount, i the rate per period and n the number of periods. “Per period” is the key!
= 1년에 여러 번 계산하면 // Compounding more often
- 이율은 나눠요: 연 12%를 매달이면 한 달에 1%. // Divide the rate: 12% a year monthly is 1% a month.
- 기간은 늘려요: 3년이면 36달. // Multiply the time: 3 years is 36 months.
% 연 12%를 ; 1년 뒤 몇 배 / 1년에 한 번 ; 1.12 / 3달마다 ; 1.03⁴ ≈ 1.1255 / 매달 ; 1.01¹² ≈ 1.1268 / 매일 ; ≈ 1.1275 // 12% a year ; factor after 1 year / once a year ; 1.12 / quarterly ; 1.03⁴ ≈ 1.1255 / monthly ; 1.01¹² ≈ 1.1268 / daily ; ≈ 1.1275
? $2000 를 연 5% 복리로 2년 맡기면? // $2000 at 5% a year, compounded yearly, for 2 years?
> 2000 × (1.05)^2 :: i = 0.05, n = 2
> = 2000 × 1.1025 = 2205 :: 첫해 이자 100, 둘째 해 이자 105 // Interest 100, then 105
? $1000 를 연 12%, 매달 복리로 1년 맡기면? // $1000 at 12% a year, compounded monthly, for 1 year?
> i = {12%|12} = 1%, n = 12 :: 이율은 나누고 기간은 곱한다 // Divide the rate, multiply the time
> 1000 × (1.01)^12 ≈ 1126.83
? 연 6% 복리로 돈이 두 배가 되려면 몇 년? // How many years to double at 6% a year?
> (1.06)^n = 2 :: 처음 금액은 상관없다 // The starting amount does not matter
> n = {ln 2|ln 1.06} ≈ 11.9 :: 로그로 지수를 내린다 // Logs bring the exponent down
> 12년 뒤 || after 12 years
^ (1.06)^12 ≈ 2.01
? $5000 가 4년 만에 $6000 가 되었습니다. 연이율은? // $5000 became $6000 in 4 years. Find the yearly rate.
> (1 + i)^4 = {6000|5000} = 1.2
> 1 + i = (1.2)^(1/4) ≈ 1.0466 :: 네제곱근을 구한다 // Take the fourth root
> 약 4.66% || about 4.66%
! 연 12% 매달 복리에서 i = 12% :: 한 달은 1% // Using i = 12% for monthly compounding :: One month is 1%
! 3년 동안 5%씩이면 15% 늘어난다 :: (1.05)^3 ≈ 1.158, 약 15.8% // 5% for 3 years is 15% :: (1.05)^3 ≈ 1.158, about 15.8%
! 계산기에서 PV와 FV를 모두 양수로 넣는다 :: 내는 돈은 −, 받는 돈은 + // PV and FV both positive in the calculator :: Money out is −, money in is +
& 연 8%를 3달마다 계산하면 한 기간의 이율은? :: 2% // 8% a year, quarterly: the rate per period? :: 2%
& 5년을 매달 계산하면 n은? :: 60 // 5 years monthly: n is? :: 60
& 100달러가 10%씩 두 번 늘면? :: $121 // $100 grows by 10% twice? :: $121
* 한 기간의 이율과 기간의 수, 둘만 맞추면 끝. // Get the rate per period and the number of periods right, and you are done.
# 실질 이자율과 감가상각
~ 저금통에 5달러를 넣고 10년 뒤에 꺼냈더니 여전히 5달러. 그런데 그동안 아이스크림은 5달러에서 7달러로 올랐어요. 내 돈은 정말 그대로일까요? // You put $5 in a jar and take out $5 ten years later. But ice cream went from $5 to $7. Is your money really the same?
= 물가가 오르면 돈의 힘이 준다 // Rising prices shrink money
+ 은행 이자가 5%라도 물가가 3% 오르면, 살 수 있는 물건은 약 2%만 늘어나요. 이것이 실질 이자율이에요. // Even with 5% interest, if prices rise 3% you can buy only about 2% more. That is the real rate.
$ 실질 이자율 ≈ 명목 이자율 − 물가 상승률 // real rate ≈ nominal rate − inflation rate
+ 정확히는 {1.05|1.03} ≈ 1.0194, 곧 약 1.94%예요. IB AI에서는 보통 빼는 방법을 씁니다. // Exactly, {1.05|1.03} ≈ 1.0194, about 1.94%. IB AI normally uses the subtraction.
% 예금 ; 물가 ; 실질 / 5% ; 3% ; +2% / 2% ; 2% ; 0% / 1% ; 4% ; −3% // savings ; inflation ; real / 5% ; 3% ; +2% / 2% ; 2% ; 0% / 1% ; 4% ; −3%
= 감가상각: 거꾸로 가는 복리 // Depreciation: compounding backwards
+ 새 차는 해마다 값이 떨어져요. 15%씩 준다면 해마다 0.85를 곱합니다. // A new car loses value each year. If it loses 15%, multiply by 0.85 each year.
$ 값 = PV × (1 − r)^n // value = PV × (1 − r)^n
- 줄어드는 비율을 1에서 빼요. // Take the rate from 1.
- 햇수만큼 거듭제곱해요. // Raise it to the number of years.
- 아무리 지나도 0이 되지는 않아요. 남은 것의 일부만 줄어드니까요. // It never quite reaches 0, because only part of what is left disappears.
? 예금 이율이 연 6%, 물가 상승률이 연 2.5%입니다. 실질 이자율은 약? // Savings pay 6% and inflation is 2.5%. Find the real rate, roughly.
> 6 − 2.5 = 3.5 :: 물가가 갉아먹는 만큼 뺀다 // Take away what inflation eats
> 약 3.5% || about 3.5%
? 위와 달리 이율 5%, 물가 3%일 때 $1000 를 2년 맡기면 실질 가치는 약? // With 5% interest and 3% inflation, what is $1000 worth in real terms after 2 years?
> 5 − 3 = 2 → 2%
> 1000 × (1.02)^2 = 1040.40 :: 오늘의 물가로 본 값 // In today’s prices
? $20000 짜리 차가 해마다 15%씩 값이 떨어집니다. 3년 뒤의 값은? // A $20000 car loses 15% a year. What is it worth after 3 years?
> 1 − 0.15 = 0.85 :: 남는 비율 // The share that stays
> 20000 × (0.85)^3 = 20000 × 0.614125
> = 12282.50
? 해마다 20%씩 값이 떨어지는 노트북이 처음 값의 절반 밑으로 내려가는 것은 몇 년 뒤? // A laptop loses 20% a year. After how many whole years is it below half its price?
@ ce; 1,0.8,0.64,0.512,0.41
> (0.8)^n < 0.5
> (0.8)^3 = 0.512, (0.8)^4 = 0.4096 :: 하나씩 넣어 본다 // Try values
> 4년 뒤 || after 4 years
^ {ln 0.5|ln 0.8} ≈ 3.1
! 15%씩 3년이면 45% 준다 :: 0.85를 세 번 곱하면 약 38.6% 준다 // 15% for 3 years is a 45% loss :: Three factors of 0.85 lose about 38.6%
! 10% 오르고 10% 내리면 제자리 :: 1.1 × 0.9 = 0.99, 1% 줄었다 // Up 10% then down 10% is level :: 1.1 × 0.9 = 0.99, down 1%
! 물가 상승률을 더한다 :: 돈의 힘을 갉아먹으니 뺀다 // Adding inflation :: It eats into money, so subtract
& 해마다 30%씩 줄면 곱하는 수는? :: 0.7 // Losing 30% a year means multiplying by? :: 0.7
& 이율 3%, 물가 4%이면 실질은? :: 약 −1% // 3% interest, 4% inflation: real rate? :: About −1%
& $1000 가 50%씩 두 번 줄면? :: $250 // $1000 halves twice? :: $250
* 실질 = 이율 − 물가. 줄어들 때는 (1 − r)을 거듭 곱한다. // Real = interest − inflation. For losses, keep multiplying by (1 − r).
# 연금
~ 매년 생일에 100달러씩 저금해요. 첫해에 넣은 돈은 오래 자라고, 마지막에 넣은 돈은 자랄 틈이 없어요. 나이가 다른 나무를 줄지어 심은 셈이죠! // You save $100 every birthday. The first deposit grows for years, the last has no time at all, like a row of trees planted one year apart!
= 하나씩 키워서 더한다 // Grow each one, then add
+ 해마다 연말에 100달러, 이율 10%, 3번이라면 // $100 at each year-end, 10%, three times:
% 넣은 때 ; 자란 햇수 ; 3년 끝의 값 / 1년 끝 ; 2 ; 100 × 1.1² = 121 / 2년 끝 ; 1 ; 100 × 1.1 = 110 / 3년 끝 ; 0 ; 100 // paid ; years to grow ; value at the end of year 3 / end of year 1 ; 2 ; 100 × 1.1² = 121 / end of year 2 ; 1 ; 100 × 1.1 = 110 / end of year 3 ; 0 ; 100
+ 모두 더하면 331달러. 100, 110, 121은 1.1배씩 커지는 등비수열이에요! // Together $331. And 100, 110, 121 is a geometric sequence with ratio 1.1!
= 등비수열의 합 // A geometric sum
$ FV = PMT × {(1 + i)^n − 1|i}
= 거꾸로: 지금 얼마가 있어야 할까 // Backwards: how much do we need now?
+ 앞으로 n번 PMT씩 받으려면 지금 필요한 돈이 현재가치 PV예요. 각각을 이자만큼 깎아서 더합니다. // To receive PMT n times in future, the amount needed now is the present value. Shrink each payment by its interest, then add.
$ PV = PMT × {1 − (1 + i)^(−n)|i}
- 기말(END): 기간 끝에 내기. 보통은 이것. // END: pay at the end of each period, the usual case.
- 기초(BEGIN): 기간 처음에 내기. 모두 한 기간씩 더 자라니 (1 + i)를 곱해요. // BEGIN: pay at the start. Each grows one more period, so multiply by (1 + i).
? 해마다 연말에 $100 씩, 연 10%로 3번 넣으면? // $100 at each year-end at 10%, 3 times?
> {(1.1)^3 − 1|0.1} = {0.331|0.1} = 3.31
> 100 × 3.31 = 331
? 매달 말 $200 씩 1년 동안 월 0.5%로 넣으면? 이자는 모두 얼마? // $200 at each month-end for a year at 0.5% a month? How much is interest?
> {(1.005)^12 − 1|0.005} ≈ 12.3356
> 200 × 12.3356 ≈ 2467.11
> 이자: 2467.11 − 2400 = 67.11 || interest: 2467.11 − 2400 = 67.11 :: 내가 넣은 돈은 200 × 12 // You put in 200 × 12
? 5년 뒤 $10000 를 모으려면 해마다 연말에 얼마씩? (연 4%) // To have $10000 in 5 years, how much each year-end at 4%?
> {(1.04)^5 − 1|0.04} ≈ 5.4163
> 10000 ÷ 5.4163 ≈ 1846.27 :: PMT에 대하여 푼다 // Solve for PMT
? 앞으로 3년 동안 해마다 연말에 $10000 씩 받으려면 지금 얼마가 필요할까요? (연 5%) // How much now pays $10000 at each year-end for 3 years at 5%?
> {1 − (1.05)^(−3)|0.05} ≈ 2.72325
> 10000 × 2.72325 ≈ 27232.48
^ 27232.48 → 18594.10 → 9523.81 → 0 : 해마다 1.05배 하고 10000을 뺀다 // Each year times 1.05, minus 10000
! 3번 모두 1.1^3 배 한다 :: 넣은 때가 달라 자란 햇수가 다르다 // Growing all three by 1.1^3 :: Each grows for a different time
! 매달 넣는데 연이율을 그대로 쓴다 :: 월 이율과 달 수로 맞춘다 // Monthly payments with the yearly rate :: Match them: monthly rate, months
! 계산기의 기초/기말 설정을 안 본다 :: 문제에 "처음에"가 있으면 BEGIN // Ignoring BEGIN/END on the calculator :: “At the start” means BEGIN
& 연말에 $100 씩 2번, 10%이면? :: $210 // $100 at year-end twice at 10%? :: $210
& 같은 조건에서 연초에 넣으면? :: $231 // The same at the start of each year? :: $231
& 이율이 0이면 $50 씩 12번은? :: $600 // With no interest, $50 twelve times? :: $600
* 저마다 자란 만큼 키워서 더하면 등비수열의 합. // Grow each payment by its own time and add: a geometric sum.
# 대출과 상환표
~ 1만 달러를 빌려 매달 300달러씩 갚는데, 첫 달에 빚은 200달러밖에 안 줄었어요. 나머지 100달러는 어디로 갔을까요? 범인은 이자! // You borrow $10000 and pay $300 a month, yet the debt falls only $200 at first. Where did the other $100 go? Interest took it!
= 한 줄씩 채우는 표 // A table, one row at a time
- 이자 = 남은 빚 × 한 기간의 이율 // interest = debt × rate per period
- 갚은 원금 = 낸 돈 − 이자 // principal paid = payment − interest
- 새 빚 = 남은 빚 − 갚은 원금 // new debt = debt − principal paid
% 달 ; 낸 돈 ; 이자 1% ; 원금 ; 남은 빚 / 0 ; – ; – ; – ; 10000 / 1 ; 300 ; 100 ; 200 ; 9800 / 2 ; 300 ; 98 ; 202 ; 9598 / 3 ; 300 ; 95.98 ; 204.02 ; 9393.98 // month ; payment ; 1% interest ; principal ; debt / 0 ; – ; – ; – ; 10000 / 1 ; 300 ; 100 ; 200 ; 9800 / 2 ; 300 ; 98 ; 202 ; 9598 / 3 ; 300 ; 95.98 ; 204.02 ; 9393.98
+ 빚이 줄면 이자가 줄고, 그만큼 원금을 더 갚아요. 그래서 뒤로 갈수록 빚이 빨리 녹습니다! // Less debt means less interest, so more goes to principal. The debt melts faster and faster!
= 매달 낼 돈 // The payment
$ PMT = PV × {i|1 − (1 + i)^(−n)}
+ 연금의 현재가치 공식을 뒤집은 것이에요. 은행이 보기에는 당신이 연금을 주는 셈이니까요. // It is the annuity present value turned round. To the bank, you are the one paying an annuity.
= 이자를 줄이는 법 // Paying less interest
+ 조금씩 더 내거나 기간을 줄이면 이자가 크게 줄어요. 첫 몇 달에 더 낸 돈이 가장 힘이 셉니다. // Pay a little extra or choose a shorter time and interest falls a lot. Extra money early on works hardest.
? $8000 를 월 1.5%로 빌려 매달 $500 씩 갚습니다. 첫 달 뒤 남은 빚은? // $8000 at 1.5% a month, paying $500. What is the debt after one month?
@ bar; 120; 380
> 8000 × 0.015 = 120 :: 이자 // Interest
> 500 − 120 = 380 :: 갚은 원금 // Principal paid
> 8000 − 380 = 7620
? $12000 를 빌려 3년 동안 매달 $380 씩 갚습니다. 이자는 모두 얼마? // $12000 is repaid with $380 a month for 3 years. How much interest in all?
> 380 × 36 = 13680
> 13680 − 12000 = 1680
? $1000 를 연 10%로 빌려 해마다 연말에 똑같이 두 번에 갚습니다. 한 번에 얼마? // $1000 at 10% a year is repaid in two equal year-end payments. How much each?
> 1 − (1.1)^(−2) ≈ 0.17355
> 1000 × {0.1|0.17355} ≈ 576.19
^ 1100 − 576.19 = 523.81, 523.81 × 1.1 ≈ 576.19
? $10000 를 월 1%로 빌려 매달 $300 씩 갚으면 몇 번 만에 다 갚을까요? // $10000 at 1% a month, paying $300. How many payments?
> 300 = 10000 × {0.01|1 − (1.01)^(−n)} → (1.01)^(−n) = {2|3} :: 1 − {100|300} = {2|3}
> n = {ln 1.5|ln 1.01} ≈ 40.7
> 41번 (마지막은 조금만) || 41 payments (the last one is smaller)
! 낸 돈 300이 모두 빚을 줄인다 :: 이자를 먼저 떼고 나머지만 // All $300 reduces the debt :: Interest comes off first
! 매달 이자가 100으로 똑같다 :: 남은 빚으로 다시 계산한다 // Interest stays at 100 every month :: Recalculate from the remaining debt
! 월 1%로 빌린 10000에 매달 100을 내면 언젠가 갚는다 :: 이자만 내는 것이라 영원히 그대로 // Paying 100 on 10000 at 1% clears it one day :: That covers interest only; the debt never moves
& 빚 5000, 월 2%의 첫 이자는? :: 100 // First interest on 5000 at 2% a month? :: 100
& 낸 돈 400 중 이자가 90이면 원금은? :: 310 // Payment 400, interest 90: principal? :: 310
& 같은 돈을 더 오래 나눠 갚으면 이자는? :: 늘어난다 // Spread over a longer time, total interest is? :: More
* 이자 먼저, 나머지가 원금. 빚이 줄수록 이자도 준다. // Interest first, the rest is principal. As debt falls, so does interest.`;

  W.ib7 = `
# 경계선은 수직이등분선
~ 동네에 피자 가게가 두 곳 있어요. 더 가까운 가게에서 시킨다면, 어디까지가 A 가게 손님일까요? 지도에 선 하나만 그으면 됩니다! // There are two pizza shops in town. If everyone orders from the nearer one, where does shop A’s area end? One line on the map decides it!
= 똑같이 먼 점들의 선 // The line of equal distance
+ 경계 위의 사람은 두 가게까지 거리가 똑같아요. 그런 점을 모두 모으면 선분 AB의 수직이등분선이 됩니다. // People on the border are equally far from both. All such points form the perpendicular bisector of AB.
- 가운데 점을 구해요: 좌표끼리 평균. // Find the midpoint: average the coordinates.
- AB의 기울기를 구해요. // Find the slope of AB.
- 뒤집고 부호를 바꿔 수직인 기울기를 얻어요. // Flip it and change the sign for the perpendicular slope.
- 가운데 점을 지나는 직선을 써요. // Write the line through the midpoint.
@ gr; -3,7,-1,5; =; P-2,5; G0,0,4,2; p0,0,A; p4,2,B; p2,1 :: A(0, 0)과 B(4, 2)의 경계 y = −2x + 5 // The border of A(0, 0) and B(4, 2): y = −2x + 5
% AB의 기울기 ; 경계의 기울기 / 2 ; −{1|2} / −{3|4} ; {4|3} / 0 (가로) ; 세로선 x = 가운데 / 없음 (세로) ; 가로선 y = 가운데 // slope of AB ; slope of the border / 2 ; −{1|2} / −{3|4} ; {4|3} / 0 (horizontal) ; vertical line x = middle / none (vertical) ; horizontal line y = middle
= 거리로도 구할 수 있다 // Using distance instead
$ (x − a)^2 + (y − b)^2 = (x − c)^2 + (y − d)^2
+ 펼치면 x^2, y^2 이 양쪽에서 지워지고 직선의 식만 남아요. // Expand, and x^2 and y^2 cancel, leaving a straight line.
? A(0, 0), B(4, 2)의 경계선은? // Find the border of A(0, 0) and B(4, 2).
> 가운데 점 (2, 1), AB의 기울기 {1|2} || midpoint (2, 1), slope of AB {1|2}
> 경계의 기울기 −2 || border slope −2 :: 곱해서 −1 // The product is −1
> y − 1 = −2(x − 2) → y = −2x + 5
? A(1, 3), B(5, 3)의 경계선은? // Find the border of A(1, 3) and B(5, 3).
> 높이가 같으니 AB는 가로 || equal heights, so AB is horizontal
> 가운데 x = 3 → 세로선 x = 3 || middle x = 3 → vertical line x = 3
? A(2, 1), B(6, 9)의 경계선은? // Find the border of A(2, 1) and B(6, 9).
> 가운데 점 (4, 5), 기울기 {8|4} = 2 || midpoint (4, 5), slope {8|4} = 2
> y − 5 = −{1|2}(x − 4)
> y = −{1|2}x + 7
? 경계선이 y = x + 1 이고 A(1, 4)일 때 B는? // The border is y = x + 1 and A is (1, 4). Find B.
@ gr; -3,9,-1,6; =; P1,1; p1,4,A; p3,2,B; p2,3
> AB는 경계에 수직 → 기울기 −1 → y = −x + 5 || AB is perpendicular → slope −1 → y = −x + 5 :: A(1, 4)를 지난다 // Through A(1, 4)
> x + 1 = −x + 5 → 가운데 점 (2, 3) || x + 1 = −x + 5 → midpoint (2, 3)
> B = (2 × 2 − 1, 2 × 3 − 4) = (3, 2) :: 가운데 점은 두 좌표의 평균 // The midpoint is the average
! 경계의 기울기를 AB와 같게 쓴다 :: 수직이므로 뒤집고 부호를 바꾼다 // Giving the border AB’s slope :: It is perpendicular: flip and change sign
! 경계가 A를 지나게 한다 :: 가운데 점을 지난다 // Drawing the border through A :: It passes through the midpoint
! 기울기 2의 수직은 −2 :: −{1|2} // Perpendicular to slope 2 is −2 :: It is −{1|2}
& (0, 0)과 (0, 10)의 경계는? :: y = 5 // The border of (0, 0) and (0, 10)? :: y = 5
& 기울기 −{1|3} 의 수직 기울기는? :: 3 // Perpendicular to slope −{1|3}? :: 3
& (2, 7)과 (6, 1)의 가운데 점은? :: (4, 4) // The midpoint of (2, 7) and (6, 1)? :: (4, 4)
* 가운데 점을 지나고, 뒤집고 부호 바꾼 기울기. // Through the midpoint, with the flipped slope and changed sign.
# 다이어그램 읽기
~ 기린의 무늬, 잠자리 날개, 말라서 갈라진 진흙. 자연 속 곳곳에 보로노이 다이어그램을 닮은 무늬가 숨어 있어요! // A giraffe’s coat, a dragonfly’s wing, cracked mud: patterns like Voronoi diagrams hide all over nature!
= 낱말 네 개면 충분 // Four words are enough
% 말 ; 뜻 / 사이트 ; 가게, 병원 같은 기준점 / 셀 ; 그 사이트가 가장 가까운 땅 / 변 ; 두 사이트에서 똑같이 먼 곳 / 꼭짓점 ; 세 사이트에서 똑같이 먼 점 // word ; meaning / site ; the given point, like a shop / cell ; the land nearest to that site / edge ; equally far from two sites / vertex ; equally far from three sites
+ 사이트가 5개이면 셀도 5개. 셀 하나에는 주인이 꼭 하나예요. // Five sites give five cells, and every cell has exactly one owner.
= 어느 셀에 있을까 // Which cell am I in?
- 지도에 점을 찍고 어느 칸인지 봐요. // Plot the point and see which cell it is in.
- 그림이 없으면 거리의 제곱을 견줘요. 제곱근은 필요 없어요! // Without a picture, compare squared distances. No square roots needed!
= 가까운 이웃 어림 // Nearest-neighbour estimates
+ 관측소가 없는 마을의 기온은? 그 마을이 들어 있는 셀의 관측소 값을 빌려 써요. 이것을 가장 가까운 이웃 보간이라고 합니다. // What is the temperature in a village with no station? Borrow the value from the station whose cell contains it. This is nearest-neighbour interpolation.
? 사이트 A(0, 0), B(6, 1), C(2, 6)일 때 점 (3, 2)는 어느 셀에? // Sites A(0, 0), B(6, 1), C(2, 6). Which cell holds (3, 2)?
@ gr; -3,10,-1,7; p0,0,A; p6,1,B; p2,6,C; p3,2,?
> A: 9 + 4 = 13
> B: 9 + 1 = 10 :: 거리의 제곱 // Squared distance
> C: 1 + 16 = 17
> 가장 작은 B의 셀 || the smallest, so B’s cell
? 위에서 A의 강수량이 12 mm, B가 20 mm, C가 15 mm라면 (3, 2)의 강수량은? // Rain at A, B, C is 12, 20 and 15 mm. Estimate it at (3, 2).
> (3, 2)는 B의 셀 || (3, 2) is in B’s cell
> 20 mm :: 가장 가까운 관측소의 값을 빌린다 // Borrow the nearest station’s value
? 어떤 점에서 A까지 5, B까지 5, C까지 8입니다. 이 점은 어디에 있을까요? // A point is 5 from A, 5 from B and 8 from C. Where is it?
> A와 B가 같고 C는 더 멀다 || equal to A and B, C is further
> A와 B의 셀 사이의 변 위 || on the edge between the cells of A and B
? 한 변이 10인 정사각형 땅(0 ≤ x, y ≤ 10)에 A(2, 2), B(8, 2), C(2, 8)이 있습니다. A의 셀은 땅의 몇 %? // In the square 0 ≤ x, y ≤ 10, sites are A(2, 2), B(8, 2), C(2, 8). What percent is A’s cell?
> A와 B의 경계: x = 5 || border of A and B: x = 5
> A와 C의 경계: y = 5 || border of A and C: y = 5
> A의 셀: 5 × 5 = 25 → 전체 100의 25% || A’s cell: 5 × 5 = 25 → 25% of 100
! 셀이 크면 사이트가 더 중요하다 :: 이웃 사이트가 멀리 있다는 뜻일 뿐 // A big cell means a more important site :: It only means the neighbours are far
! 두 관측소 값의 평균을 쓴다 :: 이 방법에서는 가장 가까운 하나만 // Averaging the stations :: This method uses only the nearest one
! 변 위의 점은 사이트에 가장 가까운 곳 :: 두 사이트에서 똑같이 먼 곳 // Edges are closest to the sites :: They are equally far from two sites
& 사이트가 8개이면 셀은? :: 8개 // 8 sites make how many cells? :: 8
& 꼭짓점에서 똑같이 먼 사이트는 보통 몇 개? :: 3개 // A vertex is usually equally far from how many sites? :: 3
& 원점에서 (3, 4)와 (5, 1) 중 가까운 것은? :: (3, 4), 25 < 26 // Which is nearer the origin, (3, 4) or (5, 1)? :: (3, 4), as 25 < 26
* 칸 = 가장 가까운 땅, 변 = 둘과 같은 거리, 꼭짓점 = 셋과 같은 거리. // Cell = nearest land, edge = equal to two, vertex = equal to three.
# 꼭짓점과 새로운 점
~ 새 병원을 짓는다면 어디가 좋을까요? 지금 병원들에서 가장 먼 동네, 가장 도움이 필요한 곳이겠죠. 보로노이 꼭짓점이 바로 그 자리를 알려 줘요! // Where should a new hospital go? In the place furthest from all the existing ones. Voronoi vertices point straight to it!
= 꼭짓점 구하기 // Finding a vertex
- 두 쌍을 골라 경계선 두 개를 구해요. // Pick two pairs and find two borders.
- 두 직선을 연립해서 만나는 점을 구해요. // Solve the two lines together.
- 세 사이트까지의 거리가 같은지 확인해요. // Check that the three distances match.
@ gr; -8,14,-1,12; p0,0,A; p6,0,B; p0,8,C; p3,4,V; G3,4,0,0; G3,4,6,0; G3,4,0,8 :: V에서 A, B, C까지 모두 5 // V is 5 from each of A, B and C
= 가장 큰 빈 원 // The largest empty circle
+ 사이트를 하나도 품지 않는 가장 큰 원의 중심은 꼭짓점에 있어요. 꼭짓점마다 가장 가까운 사이트까지의 거리를 재서 가장 큰 것을 고릅니다. 쓰레기장처럼 멀리 두고 싶은 것도 여기에! // The largest circle holding no site is centred at a vertex. Measure from each vertex to its nearest site and take the largest. A smelly dump also goes there!
+ 땅에 끝이 있으면 땅의 모서리나 가장자리가 더 멀 수도 있으니 문제의 범위를 확인하세요. // If the land has a boundary, a corner or side may be even further, so check the region.
= 새 사이트가 생기면 // Adding a new site
+ 새 가게 D가 들어서면 이웃 사이트와의 경계만 새로 그어요. D의 셀은 이웃들의 땅을 조금씩 떼어 만들어지고, 그 안의 옛 선은 지웁니다. // When shop D opens, draw borders only with its neighbours. D’s cell takes a bite from each, and old lines inside it are erased.
? A(0, 0), B(6, 0), C(0, 8)의 꼭짓점은? // Find the vertex for A(0, 0), B(6, 0), C(0, 8).
> A와 B: x = 3 || A and B: x = 3
> A와 C: y = 4 || A and C: y = 4
> (3, 4), 거리는 모두 5 || (3, 4), all at distance 5 :: √(9 + 16) = 5
? A(0, 0), B(4, 2), C(6, 0)의 꼭짓점은? // Find the vertex for A(0, 0), B(4, 2), C(6, 0).
> A와 C: x = 3 || A and C: x = 3
> A와 B: y = −2x + 5 || A and B: y = −2x + 5
> y = −1 → (3, −1)
^ 거리의 제곱은 모두 10 // All squared distances are 10
? 꼭짓점 P(4, 3)은 가장 가까운 사이트가 (0, 0), 꼭짓점 Q(9, 5)는 (9, 11)입니다. 쓰레기장은 어디에? // Vertex P(4, 3) has nearest site (0, 0); Q(9, 5) has nearest site (9, 11). Where should a dump go?
> P: √(16 + 9) = 5
> Q: 11 − 5 = 6
> 더 먼 Q || Q, the further one
? A(0, 0), B(8, 0)인 곳에 D(4, 4)가 새로 생깁니다. D의 셀의 경계와 꼭짓점은? // Sites are A(0, 0), B(8, 0). D(4, 4) is added. Find the borders of D’s cell and the vertex.
@ gr; -3,11,-2,6; p0,0,A; p8,0,B; p4,4,D; p4,0,V; J-1,4|P-1,4; J4,9|P1,-4
> A와 D: 가운데 (2, 2), 기울기 −1 → y = −x + 4 || A and D: midpoint (2, 2), slope −1 → y = −x + 4
> B와 D: 가운데 (6, 2), 기울기 1 → y = x − 4 || B and D: midpoint (6, 2), slope 1 → y = x − 4
> 만나는 점 (4, 0), 세 사이트까지 모두 4 || they meet at (4, 0), 4 from all three
! 세 점의 평균이 꼭짓점이다 :: 평균은 무게중심. 경계선이 만나는 점을 구한다 // The vertex is the average of the three points :: That is the centroid; intersect the borders
! 꼭짓점 중 가장 가까운 사이트까지 가까운 곳에 쓰레기장을 둔다 :: 가장 먼 곳에 // Putting the dump at the vertex with the smallest distance :: Choose the largest
! 경계선 세 개를 모두 구해야 한다 :: 두 개면 충분하다. 셋째도 같은 점을 지난다 // You need all three borders :: Two are enough; the third passes through the same point
& x = 2 와 y = 7 이 만나는 꼭짓점은? :: (2, 7) // Borders x = 2 and y = 7 meet at? :: (2, 7)
& 꼭짓점 (1, 1)과 사이트 (4, 5)의 거리는? :: 5 // Distance from vertex (1, 1) to site (4, 5)? :: 5
& 새 사이트를 넣으면 셀은 몇 개 늘까? :: 1개 // Adding a site adds how many cells? :: 1
* 경계선 두 개가 만나면 꼭짓점, 가장 먼 꼭짓점이 새 자리. // Two borders meet at a vertex, and the furthest vertex is the new spot.
# 사다리꼴 공식
~ 호수의 넓이를 재고 싶은데 자로 잴 수 없는 구불구불한 모양이에요. 같은 간격으로 폭을 재서 사다리꼴로 채우면 꽤 정확한 답이 나와요! // You want the area of a wiggly lake. Measure its width at equal steps, fill it with trapezoids, and the answer is surprisingly good!
= 사다리꼴을 이어 붙인다 // Join up trapezoids
+ 사다리꼴 하나의 넓이는 (왼쪽 높이 + 오른쪽 높이) × 폭 ÷ 2예요. 옆 사다리꼴과 높이를 나눠 쓰니 가운데 높이는 두 번씩 나옵니다. // One trapezoid is (left + right) × width ÷ 2. Neighbours share a height, so every middle height is counted twice.
$ 넓이 ≈ {h|2} × (양 끝의 합 + 2 × 가운데 합) // area ≈ {h|2} × (sum of the ends + 2 × sum of the middles)
@ gr; -0.5,4.5,-2,18; J0,4|P1,0,0; F0,4|1,0,0; p1,1; p2,4; p3,9; p4,16 :: y = x^2 아래의 넓이를 x = 1, 2, 3에서 나눠 본다 // Split the area under y = x^2 at x = 1, 2, 3
- 폭: h = (끝 − 처음) ÷ 조각 수 // Width: h = (end − start) ÷ number of strips
- 높이는 조각 수보다 하나 더 많아요: 4조각이면 5개. // There is one more height than strips: 4 strips, 5 heights.
= 진짜보다 클까 작을까 // Too big or too small?
% 곡선의 모양 ; 사다리꼴의 윗변 ; 어림값 / 아래로 볼록 (컵) ; 곡선 위 ; 크다 / 위로 볼록 (모자) ; 곡선 아래 ; 작다 / 직선 ; 딱 맞음 ; 정확하다 // curve ; top edge of the trapezoid ; estimate / concave up (cup) ; above the curve ; too big / concave down (cap) ; below the curve ; too small / straight ; exact fit ; exact
+ 조각을 두 배로 늘리면 오차는 보통 4분의 1쯤으로 줄어요. // Doubling the strips usually cuts the error to about a quarter.
? 폭이 1인 간격의 높이가 2, 3, 6, 11입니다. 넓이는? // Heights at steps of 1 are 2, 3, 6, 11. Estimate the area.
> 양 끝의 합 2 + 11 = 13, 가운데 합 3 + 6 = 9 || ends 2 + 11 = 13, middles 3 + 6 = 9
> {1|2}(13 + 18) = 15.5
? y = x^2 의 x = 0부터 4까지 넓이를 4조각으로 어림하면? // Estimate the area under y = x^2 from 0 to 4 with 4 strips.
> h = 1, 높이 0, 1, 4, 9, 16 || h = 1, heights 0, 1, 4, 9, 16
> {1|2}(16 + 2 × 14) = 22
? 위의 어림값의 퍼센트 오차는? // Find the percentage error of that estimate.
> ∫[0, 4] x^2 dx = {64|3} ≈ 21.333 :: 정확한 값 // The exact value
> {22 − 21.333|21.333} × 100 ≈ 3.13% :: 아래로 볼록이라 크게 나왔다 // Concave up, so too big
? 폭이 12 m인 강의 깊이를 3 m마다 재니 0, 2, 3.5, 1.5, 0 m였습니다. 물이 초속 0.5 m로 흐르면 1초에 흐르는 물은? // A river 12 m wide has depths 0, 2, 3.5, 1.5, 0 m every 3 m. The water moves at 0.5 m/s. How much flows each second?
> {3|2}(0 + 2(2 + 3.5 + 1.5)) = {3|2} × 14 = 21 :: 강의 단면의 넓이 (m²) // Cross-section in m²
> 21 × 0.5 = 10.5 :: 1초에 0.5 m만큼 밀려온다 // Each second 0.5 m of it passes
> 10.5 m³
! 모든 높이를 2배 한다 :: 양 끝은 한 번씩만 // Doubling every height :: The two ends count once
! 높이가 5개이니 5조각 :: 4조각 // 5 heights mean 5 strips :: 4 strips
! h를 곱하고 2로 나누지 않는다 :: 사다리꼴의 ÷ 2를 잊지 말 것 // Multiplying by h without halving :: Remember the ÷ 2
& 0부터 6까지 3조각이면 h는? :: 2 // From 0 to 6 with 3 strips, h is? :: 2
& 높이 4, 6, 4, 폭 1이면? :: 10 // Heights 4, 6, 4 with width 1? :: 10
& 위로 볼록한 곡선의 어림값은? :: 진짜보다 작다 // The estimate for a concave-down curve is? :: Too small
* 양 끝은 한 번, 가운데는 두 번, 그리고 h의 절반. // Ends once, middles twice, times half of h.`;

  W.ib8 = `
# 적합도 검정의 준비
~ 친구가 가져온 주사위에서 6이 자꾸 나와요. "운이 좋은 거야!" 정말일까요, 아니면 속임수일까요? 수학은 의심에도 규칙을 만들었답니다. // Your friend’s die keeps rolling sixes. “Just lucky!” Really, or is it loaded? Mathematics has made rules even for suspicion.
= 이야기와 자료를 맞춰 본다 // Compare a story with data
- H₀ : 자료가 주어진 비율을 따른다. ("주사위는 공정하다") // H₀: the data follow the given proportions (“the die is fair”).
- H₁ : 따르지 않는다. // H₁: they do not.
- 기대도수: H₀이 참이라면 몇 번 나와야 할까? // Expected counts: how many would there be if H₀ were true?
$ E = n × p
+ n은 전체 횟수, p는 그 칸의 확률이에요. 기대도수를 모두 더하면 언제나 n이 됩니다. 소수가 나와도 반올림하지 마세요! // n is the total and p the probability of that cell. Expected counts always add to n. They may be decimals: do not round!
= 자유도: 마음대로 정할 수 있는 칸 // Degrees of freedom: cells you may choose freely
+ 6칸의 합이 60이라면 5칸을 정하는 순간 마지막 칸은 저절로 정해져요. 그래서 자유도는 5. // If six cells add to 60, choosing five fixes the last. So there are 5 degrees of freedom.
$ 자유도 = (칸의 수) − 1 // degrees of freedom = (number of cells) − 1
= 작은 칸은 합친다 // Merge small cells
+ 기대도수가 5보다 작은 칸은 옆 칸과 합쳐요. 너무 작은 수로 나누면 값이 터무니없이 커지거든요. 합치면 칸의 수가 줄고 자유도도 줄어요. // Merge cells with expected counts below 5. Dividing by tiny numbers blows up the total. Merging lowers the number of cells, and so the degrees of freedom.
? 주사위를 60번 던집니다. 공정하다면 기대도수와 자유도는? // A die is rolled 60 times. If fair, find the expected counts and degrees of freedom.
> 60 × {1|6} = 10 (칸마다) || 60 × {1|6} = 10 (each cell)
> 6 − 1 = 5
? 사탕 회사가 빨강 40%, 노랑 35%, 초록 25%라고 합니다. 200개의 기대도수와 자유도는? // A company claims 40% red, 35% yellow, 25% green. For 200 sweets, find the expected counts and degrees of freedom.
@ bar; 80; 70; 50
> 80, 70, 50 :: 200에 비율을 곱한다 // 200 times each share
> 80 + 70 + 50 = 200, 자유도 3 − 1 = 2 || 80 + 70 + 50 = 200, degrees of freedom 3 − 1 = 2
? 동전 두 개를 함께 100번 던집니다. 앞면이 0, 1, 2개 나오는 기대도수는? // Two coins are tossed together 100 times. Find the expected counts for 0, 1, 2 heads.
> 확률은 {1|4}, {1|2}, {1|4} || probabilities {1|4}, {1|2}, {1|4} :: 앞뒤, 뒤앞은 두 가지 // HT and TH are two ways
> 25, 50, 25
? 기대도수가 4, 12, 20, 14입니다. 검정에 쓸 자유도는? // Expected counts are 4, 12, 20, 14. What are the degrees of freedom for the test?
> 4 < 5 → 옆 칸과 합쳐 16 || 4 < 5 → merge with its neighbour: 16
> 16, 20, 14 → 세 칸 || 16, 20, 14 → three cells
> 3 − 1 = 2 :: 관찰도수도 똑같이 합친다 // Merge the observed counts the same way
! 자유도는 60 − 1 = 59 :: 횟수가 아니라 칸의 수에서 1을 뺀다 // Degrees of freedom are 60 − 1 = 59 :: Subtract 1 from the number of cells, not rolls
! 기대도수 12.5를 13으로 반올림한다 :: 그대로 쓴다 // Rounding 12.5 to 13 :: Keep it as it is
! H₀을 "주사위가 이상하다"로 쓴다 :: H₀은 "맞다" 쪽 // H₀: “the die is loaded” :: H₀ says that it fits
& 요일 7칸의 자유도는? :: 6 // Degrees of freedom for 7 weekdays? :: 6
& 150번, 확률 0.2의 기대도수는? :: 30 // 150 trials with probability 0.2? :: 30
& 기대도수를 모두 더하면? :: 전체 횟수 n // The expected counts add to? :: The total n
* 기대도수 = n × p, 자유도 = 칸 − 1, 5보다 작으면 합치기. // Expected = n × p, degrees of freedom = cells − 1, merge below 5.
# χ² 계산과 결정
~ 기대와 관찰이 조금 다른 것은 당연해요. 문제는 "얼마나 다르면 수상한가"예요. χ²은 놀라움을 재는 온도계랍니다! // Some difference is natural. The question is how much is suspicious. χ² is a thermometer for surprise!
= 놀라움을 더한다 // Add up the surprise
$ χ² = Σ {(O − E)^2|E}
- 차이를 구해요: O − E // Find the difference: O − E
- 제곱해요: 음수와 양수가 서로 지우지 못하게. // Square it, so that plus and minus cannot cancel.
- E로 나눠요: 10개 중 5개 차이와 1000개 중 5개 차이는 놀라움이 다르니까요. // Divide by E: 5 out of 10 is more shocking than 5 out of 1000.
- 모든 칸을 더해요. // Add all cells.
= 결정하는 두 길 // Two ways to decide
% 비교 ; H₀ 기각 ; 기각하지 못함 / 임계값과 ; χ² > 임계값 ; χ² ≤ 임계값 / p값과 ; p < 유의수준 ; p ≥ 유의수준 // compare ; reject H₀ ; do not reject / with the critical value ; χ² > critical value ; χ² ≤ critical value / with the p-value ; p < significance level ; p ≥ significance level
% 자유도 ; 5% 임계값 / 1 ; 3.841 / 2 ; 5.991 / 3 ; 7.815 / 4 ; 9.488 / 5 ; 11.07 // degrees of freedom ; 5% critical value / 1 ; 3.841 / 2 ; 5.991 / 3 ; 7.815 / 4 ; 9.488 / 5 ; 11.07
= 맺음말도 점수다 // The conclusion earns marks
+ "χ² = 13.4 > 11.07 이므로 H₀을 기각한다. 주사위가 공정하지 않다는 충분한 증거가 있다." 이렇게 상황에 맞춰 써요. // “Since χ² = 13.4 > 11.07, reject H₀. There is sufficient evidence that the die is not fair.” Always write it in context.
? 관찰 12, 8, 기대 10, 10일 때 χ²은? // Observed 12, 8 and expected 10, 10. Find χ².
> {(12 − 10)^2|10} + {(8 − 10)^2|10}
> = 0.4 + 0.4 = 0.8
? 주사위 60번: 5, 8, 9, 8, 10, 20. 5% 수준에서 공정하다고 할 수 있을까요? // 60 rolls: 5, 8, 9, 8, 10, 20. Is the die fair at the 5% level?
> 차이: −5, −2, −1, −2, 0, 10 || differences: −5, −2, −1, −2, 0, 10
> {25 + 4 + 1 + 4 + 0 + 100|10} = 13.4
> 13.4 > 11.07 → H₀ 기각 || 13.4 > 11.07 → reject H₀ :: 자유도 5의 임계값 // Critical value for 5 degrees of freedom
? 기대 80, 70, 50인 사탕이 90, 60, 50개 나왔습니다. 5% 수준의 결론은? // Expected 80, 70, 50; observed 90, 60, 50. What do you conclude at 5%?
> {100|80} + {100|70} + 0 ≈ 1.25 + 1.43 = 2.68
> 2.68 < 5.991 → 기각하지 못함 || 2.68 < 5.991 → do not reject :: 자유도 2 // 2 degrees of freedom
> 회사의 말이 틀렸다는 증거가 부족하다 || not enough evidence against the company’s claim
? 동전이 50번 중 앞 30번일 때와, 500번 중 앞 300번일 때를 견주세요. (5%) // Compare 30 heads in 50 tosses with 300 heads in 500 at the 5% level.
> 50번: {25|25} + {25|25} = 2 < 3.841 || 50 tosses: {25|25} + {25|25} = 2 < 3.841
> 500번: {2500|250} + {2500|250} = 20 > 3.841 || 500 tosses: {2500|250} + {2500|250} = 20 > 3.841
> 비율은 같아도 많이 던질수록 증거가 강하다 || the share is the same, but more tosses give stronger evidence
! 기각하지 못했으니 H₀이 참이다 :: 증거가 부족할 뿐이다 // Not rejecting proves H₀ :: There is just not enough evidence
! O로 나눈다 :: 기대도수 E로 나눈다 // Dividing by O :: Divide by the expected count E
! p값이 크면 기각한다 :: p값이 작을수록 놀랍다. 작을 때 기각 // Rejecting when p is large :: Small p is surprising; reject when it is small
& O = E 이면 χ²은? :: 0 // If O = E everywhere, χ² is? :: 0
& p = 0.03, 유의수준 5%이면? :: 기각 // p = 0.03 at the 5% level? :: Reject
& p = 0.03, 유의수준 1%이면? :: 기각하지 못함 // p = 0.03 at the 1% level? :: Do not reject
* 차이² ÷ 기대를 모두 더해, 임계값보다 크면 기각. // Add difference² ÷ expected; reject if above the critical value.
# 순위 매기기
~ 달리기 시합에서 두 명이 똑같이 2등으로 들어왔어요. 둘 다 2등일까요, 3등일까요? 통계에서는 사이좋게 2.5등이에요! // Two runners tie for second. Are they both 2nd, or 3rd? In statistics they share: 2.5th!
= 순위만 남긴다 // Keep only the order
+ 점수 자체를 버리고 몇 번째인지만 봐요. 그러면 엉뚱하게 큰 값 하나가 전체를 흔들지 못합니다. // Throw away the scores and keep the positions. Then one wild value cannot shake everything.
- 큰 것부터 1, 2, 3, … 을 매겨요. (작은 것부터도 되지만 두 자료를 같은 방향으로!) // Rank 1, 2, 3, … from the largest. (Smallest first is fine too, but use the same direction for both lists!)
- 같은 값은 차지할 자리들의 평균을 나눠 가져요. // Tied values share the average of the places they fill.
- 다음 순위는 차지한 자리만큼 건너뛰어요. // The next rank skips the places already used.
= 나눠 갖는 셈 // How ties share
% 점수 ; 50 ; 40 ; 40 ; 30 / 자리 ; 1 ; 2 ; 3 ; 4 / 순위 ; 1 ; 2.5 ; 2.5 ; 4 // score ; 50 ; 40 ; 40 ; 30 / place ; 1 ; 2 ; 3 ; 4 / rank ; 1 ; 2.5 ; 2.5 ; 4
= 합으로 검산 // Check with the sum
$ 순위의 합 = {n(n + 1)|2} // sum of ranks = {n(n + 1)|2}
+ 4명이면 1 + 2 + 3 + 4 = 10. 위에서도 1 + 2.5 + 2.5 + 4 = 10! 같은 값이 있어도 합은 변하지 않아요. // For 4 people 1 + 2 + 3 + 4 = 10, and above 1 + 2.5 + 2.5 + 4 = 10! Ties never change the sum.
? 50, 40, 40, 30에 순위를 매기세요. // Rank 50, 40, 40, 30.
> 50 → 1
> 40, 40은 2, 3번째 자리 → {2 + 3|2} = 2.5 || 40, 40 fill places 2 and 3 → {2 + 3|2} = 2.5
> 30 → 4 :: 3이 아니라 4 // 4, not 3
? 7, 9, 9, 9, 3에 높은 것부터 순위를 매기세요. // Rank 7, 9, 9, 9, 3 from the largest.
> 9 세 개는 1, 2, 3번째 자리 → 2 || three 9s fill places 1, 2, 3 → 2
> 7 → 4, 3 → 5
> 4, 2, 2, 2, 5
^ 4 + 2 + 2 + 2 + 5 = 15 = {5 × 6|2}
? 친구가 다섯 값의 순위를 1, 2.5, 2.5, 4, 6이라고 했습니다. 맞을까요? // A friend ranks five values 1, 2.5, 2.5, 4, 6. Is that right?
> 1 + 2.5 + 2.5 + 4 + 6 = 16
> 합은 15여야 한다 → 틀렸다 || it should be 15 → wrong
> 마지막은 5 || the last must be 5
? x: 10, 20, 20, 30, 50과 y: 8, 6, 9, 9, 9에 저마다 높은 것부터 순위를 매기세요. // Rank x: 10, 20, 20, 30, 50 and y: 8, 6, 9, 9, 9, each from the largest.
@ tb; x,10,20,20,30,50/y,8,6,9,9,9
> x: 5, 3.5, 3.5, 2, 1 :: 20 두 개는 3, 4번째 // The 20s fill places 3 and 4
> y: 4, 5, 2, 2, 2 :: 9 세 개는 1, 2, 3번째 // The 9s fill places 1, 2, 3
^ 두 줄 모두 합이 15 // Both add to 15
! 같은 값 둘을 2, 3으로 나눠 준다 :: 똑같으니 2.5씩 // Giving ties 2 and 3 :: They are equal, so 2.5 each
! 2.5, 2.5 다음을 3으로 쓴다 :: 두 자리를 썼으니 4 // Writing 3 after 2.5, 2.5 :: Two places are used, so 4
! x는 큰 것부터, y는 작은 것부터 :: 같은 방향으로 해야 부호가 뒤집히지 않는다 // x from largest, y from smallest :: Use one direction or the sign flips
& 4, 5번째 자리를 나눠 가지면? :: 4.5 // Sharing places 4 and 5 gives? :: 4.5
& 6명의 순위의 합은? :: 21 // The ranks of 6 people add to? :: 21
& 네 명이 모두 같은 점수라면? :: 모두 2.5 // Four equal scores all get? :: 2.5
* 같은 값은 자리의 평균, 다음은 건너뛰기, 합으로 검산. // Ties share the average place, the next skips, and the sum checks it.
# 스피어만 순위상관계수
~ 심사위원 두 명이 케이크에 순위를 매겼어요. 두 사람의 입맛은 얼마나 비슷할까요? 순위의 차이만으로 −1에서 1까지 점수를 줄 수 있답니다. // Two judges rank some cakes. How alike are their tastes? The differences in rank alone give a score from −1 to 1.
= 순위 차이로 셈한다 // Compute from rank differences
$ rₛ = 1 − {6 Σd^2|n(n^2 − 1)}
- 두 자료에 저마다 순위를 매겨요. // Rank each list.
- 짝마다 차이 d를 구하고 제곱해서 더해요. // Find each difference d, square and add.
- 공식에 넣어요. n은 짝의 수! // Use the formula; n is the number of pairs!
+ 같은 값이 있으면 이 공식은 어림이에요. IB 시험에서는 계산기에 순위를 넣고 피어슨 r을 구하는 것이 정확합니다. // With ties this formula is only approximate. In IB, put the ranks into your calculator and find Pearson’s r.
= 값의 뜻 // What the value means
% rₛ ; 뜻 / 1 ; 순위가 완전히 같다 (늘 함께 커짐) / 0에 가까움 ; 순서에 관계가 없다 / −1 ; 순위가 정반대 // rₛ ; meaning / 1 ; ranks agree perfectly (always rise together) / near 0 ; no link in order / −1 ; ranks are exactly opposite
= 피어슨 r과 무엇이 다를까 // How does it differ from Pearson’s r?
@ gr; -0.3,3.3,-1,28; J0,3|P1,0,0,0; p1,1; p2,8; p3,27 :: y = x^3 위의 점: 직선은 아니지만 늘 올라가니 rₛ = 1 // Points on y = x^3: not a line, but always rising, so rₛ = 1
+ 피어슨 r은 "직선에 얼마나 가까운가", 스피어만은 "늘 함께 오르내리는가"를 재요. 그래서 곡선이나 이상값에는 스피어만이 튼튼합니다. // Pearson’s r asks “how close to a line?”, Spearman asks “do they always move together?” So Spearman copes well with curves and outliers.
? 순위가 1, 2, 3, 4와 2, 1, 4, 3일 때 rₛ는? // Ranks are 1, 2, 3, 4 and 2, 1, 4, 3. Find rₛ.
@ tb; A,1,2,3,4/B,2,1,4,3/d,-1,1,-1,1
> Σd^2 = 1 + 1 + 1 + 1 = 4
> 1 − {6 × 4|4 × 15} = 1 − 0.4 = 0.6
? 순위가 1, 2, 3, 4, 5와 5, 4, 3, 2, 1일 때는? // Ranks 1, 2, 3, 4, 5 and 5, 4, 3, 2, 1?
> d: −4, −2, 0, 2, 4 → Σd^2 = 40
> 1 − {240|5 × 24} = 1 − 2 = −1 :: 정반대 // Exactly opposite
? (1, 2), (2, 4), (3, 9), (4, 100)의 rₛ는? // Find rₛ for (1, 2), (2, 4), (3, 9), (4, 100).
> x도 y도 줄곧 커진다 → 순위가 같다 || both keep rising → equal ranks
> Σd^2 = 0 → rₛ = 1 :: 100이 1000이어도 그대로 // The same even if 100 were 1000
? 심사위원 두 명이 6개 케이크에 1, 2, 3, 4, 5, 6과 1, 3, 2, 4, 6, 5를 주었습니다. 5% 임계값이 0.829일 때 입맛이 비슷하다고 할 수 있을까요? // Two judges rank 6 cakes 1, 2, 3, 4, 5, 6 and 1, 3, 2, 4, 6, 5. The 5% critical value is 0.829. Do they agree?
> Σd^2 = 0 + 1 + 1 + 0 + 1 + 1 = 4
> 1 − {24|6 × 35} ≈ 0.886
> 0.886 > 0.829 → 비슷하다는 증거가 있다 || 0.886 > 0.829 → evidence that they agree
! 점수를 그대로 빼서 d를 구한다 :: 순위끼리 뺀다 // Finding d from the scores :: Subtract the ranks
! "1 −"를 잊는다 :: 0.4가 아니라 0.6 // Forgetting the “1 −” :: 0.6, not 0.4
! rₛ = 1 이면 점들이 직선 위에 있다 :: 늘 함께 커질 뿐, 곡선일 수 있다 // rₛ = 1 means the points lie on a line :: They only rise together; it may be a curve
& Σd^2 = 0 이면? :: rₛ = 1 // If Σd^2 = 0? :: rₛ = 1
& n = 5 일 때 n(n^2 − 1)은? :: 120 // n(n^2 − 1) for n = 5? :: 120
& 이상값이 있을 때 더 튼튼한 것은? :: 스피어만 // Which copes better with outliers? :: Spearman
* 순위 차이의 제곱을 더해 1에서 뺀다: 함께 오르내리는 정도. // Add squared rank differences, scale and take from 1: how much they move together.`;

  W.ib9 = `
# 푸아송 분포
~ 별똥별은 한 시간에 평균 3개쯤 떨어진대요. 그런데 오늘은 한 개도 못 볼 확률은 얼마일까요? 제멋대로 일어나는 일에도 법칙이 있어요! // Shooting stars fall about 3 an hour. What is the chance of seeing none tonight in an hour? Even random events obey a law!
= 언제 쓸까 // When to use it
- 일정하게: 평균 속도가 변하지 않는다. // Steady: the average rate does not change.
- 따로따로: 하나가 일어나도 다음에 영향이 없다. // Independent: one event does not affect the next.
- 하나씩: 두 개가 똑같은 순간에 겹치지 않는다. // Single: two never happen at exactly the same instant.
+ 전화, 별똥별, 책의 오타, 골의 수처럼 "횟수에 정해진 끝이 없는 것"에 어울려요. // It suits counts with no fixed maximum: calls, shooting stars, misprints, goals.
= 공식 // The formula
$ P(X = k) = {m^k|k!} × e^(−m)
@ gr; -0.5,8,-0.03,0.26; p0,0.05; p1,0.149; p2,0.224; p3,0.224; p4,0.168; p5,0.101; p6,0.05; p7,0.022 :: 평균 m = 3일 때 k마다의 확률 // Probabilities for each k when the mean is m = 3
+ m은 평균 횟수예요. 놀랍게도 분산도 m! 그래서 자료의 평균과 분산이 비슷하면 푸아송을 의심해 볼 수 있어요. // m is the mean count. Amazingly the variance is m too! So if data have mean ≈ variance, suspect Poisson.
% 분포 ; 횟수의 끝 ; 평균 ; 분산 / 이항 B(n, p) ; n까지 ; np ; np(1 − p) / 푸아송 Po(m) ; 끝이 없다 ; m ; m // distribution ; maximum ; mean ; variance / binomial B(n, p) ; n ; np ; np(1 − p) / Poisson Po(m) ; none ; m ; m
= 적어도 한 번 // At least one
$ P(X ≥ 1) = 1 − P(X = 0) = 1 − e^(−m)
? X ~ Po(2) 일 때 P(X = 0), P(X = 1)은? // X ~ Po(2). Find P(X = 0) and P(X = 1).
> {2^0|0!} e^(−2) = e^(−2) ≈ 0.135 :: 2^0 = 1, 0! = 1
> {2^1|1!} e^(−2) = 2e^(−2) ≈ 0.271
? 별똥별이 한 시간에 평균 3개일 때 적어도 하나를 볼 확률은? // Shooting stars average 3 an hour. Find P(at least one in an hour).
> 1 − P(X = 0) = 1 − e^(−3) :: 하나도 못 볼 확률을 뺀다 // Take away the chance of none
> ≈ 1 − 0.050 = 0.950
? X ~ Po(4) 일 때 P(X ≤ 2)는? // X ~ Po(4). Find P(X ≤ 2).
> e^(−4)(1 + 4 + {16|2}) :: k = 0, 1, 2를 더한다 // Add k = 0, 1, 2
> = 13e^(−4) ≈ 0.238
? X ~ Po(m) 이고 P(X = 2) = P(X = 3) 일 때 m은? // X ~ Po(m) and P(X = 2) = P(X = 3). Find m.
> {m^2|2} = {m^3|6} :: 양변의 e^(−m)이 지워진다 // e^(−m) cancels
> 6m^2 = 2m^3 → m = 3 :: m은 양수이므로 m^2으로 나눈다 // m is positive, so divide by m^2
! 0! = 0 :: 0! = 1. 그래서 P(X = 0) = e^(−m) // 0! = 0 :: 0! = 1, so P(X = 0) = e^(−m)
! P(X ≥ 3) = 1 − P(X ≤ 3) :: 3도 들어가야 하니 1 − P(X ≤ 2) // P(X ≥ 3) = 1 − P(X ≤ 3) :: 3 is included, so 1 − P(X ≤ 2)
! 표준편차가 m이다 :: 분산이 m, 표준편차는 √m // The standard deviation is m :: The variance is m, so it is √m
& Po(9)의 표준편차는? :: 3 // The standard deviation of Po(9)? :: 3
& 평균 2, 분산 7인 자료는 푸아송일까? :: 어울리지 않는다 // Mean 2, variance 7: is it Poisson? :: A poor fit
& Po(5)에서 P(X = 0)은? :: e^(−5) // P(X = 0) for Po(5)? :: e^(−5)
* 평균 m 하나로 모든 확률이 정해지고, 분산도 m. // One number m fixes every probability, and the variance is m too.
# 푸아송의 합과 시간
~ 빵집에 한 시간에 평균 4명이 와요. 30분이면 몇 명? 또 옆 가게 손님까지 합치면? 푸아송은 자르고 붙이기를 아주 잘해요! // A bakery gets 4 customers an hour on average. How many in half an hour? And together with the shop next door? Poisson loves being cut and joined!
= 시간을 자르고 늘인다 // Cut or stretch the time
+ 속도가 일정하니 평균은 시간에 비례해요. 문제의 시간에 맞게 m부터 다시 구하세요. // The rate is steady, so the mean is proportional to time. First rework m for the time in the question.
$ m = (단위 시간의 평균) × (시간) // m = (mean per unit time) × (time)
% 시간 ; 1시간에 4명일 때 m / 15분 ; 1 / 30분 ; 2 / 1시간 ; 4 / 3시간 ; 12 // time ; m at 4 per hour / 15 min ; 1 / 30 min ; 2 / 1 hour ; 4 / 3 hours ; 12
= 두 푸아송을 합친다 // Joining two
$ X ~ Po(a), Y ~ Po(b), 서로 독립 → X + Y ~ Po(a + b) // X ~ Po(a), Y ~ Po(b), independent → X + Y ~ Po(a + b)
@ bar; 4; 3 :: 1시간에 평균 4통의 이메일과 3통의 문자 → 모두 평균 7통 // Averages of 4 emails and 3 texts an hour → 7 messages
- 독립일 때만 합칠 수 있어요. // Only join them if they are independent.
- 뺄셈 X − Y는 푸아송이 아니에요. 음수가 나올 수 있으니까요. // X − Y is not Poisson: it can be negative.
- 2X도 아니에요. 홀수가 절대 안 나오니까요! // Nor is 2X: it can never be odd!
? 1시간에 평균 4명이 옵니다. 30분 동안 아무도 안 올 확률은? // 4 arrive per hour on average. Find P(none in 30 minutes).
> m = 4 × 0.5 = 2 :: 먼저 시간에 맞춘다 // Match the time first
> P(X = 0) = e^(−2) ≈ 0.135
? 1시간에 평균 3번 지진계가 울립니다. 20분 안에 적어도 한 번 울릴 확률은? // A detector beeps 3 times an hour on average. Find P(at least one beep in 20 minutes).
> m = 3 × {1|3} = 1
> 1 − e^(−1) ≈ 0.632
? X ~ Po(2), Y ~ Po(3) 이 독립일 때 P(X + Y = 1)은? // X ~ Po(2), Y ~ Po(3), independent. Find P(X + Y = 1).
> X + Y ~ Po(5)
> 5e^(−5) ≈ 0.034
^ (0, 1)과 (1, 0): 3e^(−5) + 2e^(−5) = 5e^(−5) // (0, 1) and (1, 0): 3e^(−5) + 2e^(−5) = 5e^(−5)
? 10분에 평균 0.5번 일어나는 일이 t분 동안 한 번도 없을 확률이 5%보다 작아지는 것은 몇 분부터? // Events average 0.5 per 10 minutes. From what time t is P(none in t minutes) below 5%?
> m = 0.05t :: 1분에 0.05번 // 0.05 per minute
> e^(−0.05t) < 0.05 → 0.05t > ln 20 ≈ 2.996
> t > 59.9 → 약 60분 || t > 59.9 → about 60 minutes
! 30분인데 m = 4를 그대로 쓴다 :: 시간이 절반이면 m도 절반 // Using m = 4 for 30 minutes :: Half the time, half the mean
! P(1시간에 0번) = 2 × P(30분에 0번) :: 두 30분이 모두 0번이어야 하니 곱한다 // P(0 in an hour) = 2 × P(0 in half an hour) :: Both halves need 0, so multiply
! Po(5) − Po(2) = Po(3) :: 뺄셈은 푸아송이 아니다 // Po(5) − Po(2) = Po(3) :: Differences are not Poisson
& 하루 평균 2번이면 일주일은? :: Po(14) // 2 a day on average: for a week? :: Po(14)
& Po(1) + Po(1) + Po(1), 독립이면? :: Po(3) // Three independent Po(1) added? :: Po(3)
& 1시간에 6번이면 10분은 m = ? :: 1 // 6 an hour: m for 10 minutes? :: 1
* 시간에 맞춰 m을 고치고, 독립이면 m끼리 더한다. // Scale m to the time; if independent, add the m’s.
# 전이행렬
~ 오늘 맑으면 내일도 맑을 확률 80%. 오늘 비가 오면 내일 맑을 확률 30%. 이 두 문장만으로 다음 주 날씨까지 내다볼 수 있어요! // Sunny today: 80% sunny tomorrow. Rain today: 30% sunny tomorrow. From just these two sentences we can look a week ahead!
= 기억력이 없는 사슬 // A chain with no memory
+ 내일은 오늘에만 달려 있고 어제는 잊어버려요. 이런 과정을 마르코프 연쇄라고 합니다. // Tomorrow depends only on today; yesterday is forgotten. Such a process is a Markov chain.
$ T = ⟦0.8,0.3;0.2,0.7⟧
- 열은 지금, 행은 다음이에요. // Columns are now, rows are next.
- 첫째 열: 지금 맑음 → 맑음 0.8, 비 0.2 // First column: sunny now → sunny 0.8, rain 0.2
- 둘째 열: 지금 비 → 맑음 0.3, 비 0.7 // Second column: rain now → sunny 0.3, rain 0.7
- 열마다 합은 1. 어디론가는 가야 하니까요. // Each column adds to 1, because you must go somewhere.
= 한 걸음씩 // Step by step
$ s₁ = T s₀,  s₂ = T^2 s₀,  sₙ = T^n s₀
+ 처음 상태를 세로로 쓰고 T를 왼쪽에서 곱해요. 행이 "지금"인 책도 있으니 합이 1인 쪽을 꼭 확인하세요. // Write the state as a column and multiply by T on the left. Some books use rows for “now”, so check which way adds to 1.
% 며칠 뒤 ; 맑을 확률 (오늘 맑음) / 1 ; 0.8 / 2 ; 0.7 / 3 ; 0.65 / 4 ; 0.625 // days later ; chance of sun (sunny today) / 1 ; 0.8 / 2 ; 0.7 / 3 ; 0.65 / 4 ; 0.625
? T = ⟦0.8,0.3;0.2,0.7⟧, 지금 A에 100명, B에 200명입니다. 한 걸음 뒤에는? // T = ⟦0.8,0.3;0.2,0.7⟧ with 100 at A and 200 at B. Where are they after one step?
> A: 100 × 0.8 + 200 × 0.3 = 140 :: 남은 사람 + 온 사람 // Those who stay + those who come
> B: 100 × 0.2 + 200 × 0.7 = 160
^ 140 + 160 = 300
? 해마다 A에서 10%, B에서 25%가 서로 옮겨 갑니다. 전이행렬은? // Each year 10% leave A for B and 25% leave B for A. Write the matrix.
> A 열: 0.9, 0.1 || column A: 0.9, 0.1 :: 남는 비율이 위 // Those staying go on top
> B 열: 0.25, 0.75 || column B: 0.25, 0.75
> T = ⟦0.9,0.25;0.1,0.75⟧
? 날씨의 T = ⟦0.8,0.3;0.2,0.7⟧ 에서 오늘 비가 옵니다. 모레 맑을 확률은? // With T = ⟦0.8,0.3;0.2,0.7⟧ it rains today. Find P(sunny in 2 days).
@ tr; 0.3; 0.7; 0.8; 0.2; 0.3; 0.7
> 비 → 맑음 → 맑음: 0.3 × 0.8 = 0.24 || rain → sun → sun: 0.3 × 0.8 = 0.24
> 비 → 비 → 맑음: 0.7 × 0.3 = 0.21 || rain → rain → sun: 0.7 × 0.3 = 0.21
> 0.45 :: T^2의 첫 행 둘째 열 // First row, second column of T^2
? T^2을 구하고, 그 열의 합이 1인지 확인하세요. // Find T^2 and check that its columns add to 1.
> 0.8 × 0.8 + 0.3 × 0.2 = 0.7
> 0.8 × 0.3 + 0.3 × 0.7 = 0.45
> T^2 = ⟦0.7,0.45;0.3,0.55⟧ :: 아래 행은 1에서 뺀 것 // The lower row is 1 minus the upper
^ 0.7 + 0.3 = 1, 0.45 + 0.55 = 1
! 행의 합을 1로 맞춘다 :: 이 단원에서는 열의 합이 1 // Making rows add to 1 :: Here the columns add to 1
! T^2의 칸을 제곱해서 구한다 :: 행렬의 곱셈을 해야 한다 // Squaring each entry for T^2 :: Use matrix multiplication
! 어제 날씨도 넣어 계산한다 :: 오늘 상태만 쓴다 // Using yesterday’s weather too :: Only today matters
& 열이 0.35와 □ 이면 □는? :: 0.65 // A column is 0.35 and □. Find □ :: 0.65
& 3걸음 뒤를 보려면 곱하는 것은? :: T^3 // To look 3 steps ahead, multiply by? :: T^3
& T의 1행 2열 칸의 뜻은? :: 지금 둘째 → 다음 첫째 // What does row 1, column 2 mean? :: From state 2 now to state 1 next
* 열 = 지금, 행 = 다음. n걸음 뒤는 T^n을 곱한다. // Columns = now, rows = next. For n steps multiply by T^n.
# 안정 상태
~ 두 도시 사람들이 해마다 이사를 다녀요. 그런데 몇 년이 지나면 신기하게 인구가 멈춰요. 이사는 계속하는데 말이에요! 어떻게 그럴까요? // People keep moving between two cities, yet after some years the populations stop changing, though the moving never stops! How?
= 나가는 수 = 들어오는 수 // Leaving = arriving
+ A에서 나가는 사람과 B에서 들어오는 사람이 같아지면 숫자는 그대로예요. 물이 들어오는 만큼 빠지는 욕조와 같죠. // When as many leave A as arrive, the numbers hold, like a bath filling as fast as it drains.
$ T s = s,  s의 합 = 1 // T s = s,  entries of s add to 1
- A의 비율을 a라 하면 B는 1 − a. // Let A’s share be a, so B’s is 1 − a.
- 나가는 양과 들어오는 양을 같게 놓아요. // Set leaving equal to arriving.
- a를 구하고 합이 1인지 확인해요. // Solve for a and check the sum.
= 처음은 잊힌다 // The start is forgotten
% 걸음 ; A에서 시작 ; B에서 시작 / 0 ; 1 ; 0 / 1 ; 0.8 ; 0.3 / 2 ; 0.7 ; 0.45 / 3 ; 0.65 ; 0.525 / 끝없이 ; 0.6 ; 0.6 // step ; start at A ; start at B / 0 ; 1 ; 0 / 1 ; 0.8 ; 0.3 / 2 ; 0.7 ; 0.45 / 3 ; 0.65 ; 0.525 / in the end ; 0.6 ; 0.6
+ 어디서 시작하든 0.6으로 모여요. 0.6과의 차이가 걸음마다 절반으로 줄어드는 것이 보이나요? 0.4, 0.2, 0.1, 0.05, … // Wherever you start you end at 0.6. See how the gap to 0.6 halves each step: 0.4, 0.2, 0.1, 0.05, …
= 고윳값으로 보면 // Through eigenvalues
+ T s = s 는 고윳값 1의 고유벡터를 찾는 식이에요. 다음 단원과 이어지는 다리랍니다! // T s = s asks for the eigenvector with eigenvalue 1: a bridge to the next unit!
? A의 20%가 B로, B의 30%가 A로 옮깁니다. 오랜 뒤 A의 비율은? // 20% of A move to B and 30% of B move to A. Find A’s long-run share.
@ bar; 3:0.6; 2:0.4
> 0.2a = 0.3(1 − a) :: 나가는 수 = 들어오는 수 // Leaving = arriving
> 0.5a = 0.3 → a = 0.6
? 모두 1000명이라면 저마다 몇 명? 해마다 몇 명이 옮길까요? // With 1000 people, how many are in each, and how many move each year?
> A: 600, B: 400
> 600 × 0.2 = 120, 400 × 0.3 = 120 :: 오가는 수가 같다 // Equal both ways
? T = ⟦0.9,0.25;0.1,0.75⟧ 의 안정 상태는? // Find the steady state of T = ⟦0.9,0.25;0.1,0.75⟧.
> 0.1a = 0.25(1 − a)
> 0.35a = 0.25 → a = {5|7}
> ({5|7}, {2|7})
? 세 방 A, B, C를 오가는 생쥐의 전이행렬이 ⟦0.5,0.25,0;0.5,0.5,0.5;0,0.25,0.5⟧ 입니다. 안정 상태는? // A mouse moves among rooms A, B, C with matrix ⟦0.5,0.25,0;0.5,0.5,0.5;0,0.25,0.5⟧. Find the steady state.
> a = 0.5a + 0.25b → a = 0.5b :: 첫 행 // First row
> c = 0.25b + 0.5c → c = 0.5b :: 셋째 행 // Third row
> 0.5b + b + 0.5b = 1 → b = 0.5
> (0.25, 0.5, 0.25)
! 안정되면 아무도 움직이지 않는다 :: 오가는 수가 같을 뿐 // In a steady state nobody moves :: The flows just balance
! T s = s 만 풀고 끝낸다 :: 답이 끝없이 많다. 합 = 1을 함께 쓴다 // Solving only T s = s :: There are endless answers; also use sum = 1
! 처음에 A가 많으면 끝에도 많다 :: 처음은 잊힌다 // More at A at first means more at the end :: The start is forgotten
& A에서 10%, B에서 10%씩 옮기면? :: 0.5와 0.5 // 10% move each way? :: 0.5 and 0.5
& 안정 상태에 T를 한 번 더 곱하면? :: 그대로 // Multiply a steady state by T once more? :: No change
& 안정 상태는 고윳값 몇의 고유벡터? :: 1 // It is an eigenvector for which eigenvalue? :: 1
* 나가는 수 = 들어오는 수, 그리고 합은 1. // Leaving = arriving, and the shares add to 1.`;

  W.ib10 = `
# 고윳값 구하기
~ 고무판에 화살표를 잔뜩 그리고 판을 잡아당겨요. 대부분의 화살표는 방향이 틀어지지만, 몇몇은 길이만 변하고 방향은 그대로! 그 배율이 고윳값이에요. // Draw many arrows on a rubber sheet and stretch it. Most turn, but a few only change length. Their stretch factor is the eigenvalue.
= 방향이 안 바뀌는 화살표 // Arrows that keep their direction
$ A v = λ v  (v ≠ 0)
+ λ(람다)는 배율이에요. λ = 5이면 5배로 늘고, λ = −1이면 뒤집히고, λ = 0이면 납작하게 사라져요. // λ (lambda) is the factor: 5 stretches five times, −1 flips, and 0 squashes to nothing.
= 구하는 식 // The equation to solve
- A의 대각선에서 λ를 빼요. // Subtract λ along the diagonal of A.
- 행렬식 = 0 으로 놓아요. // Set the determinant to 0.
- 이차방정식을 풀어요. // Solve the quadratic.
$ det(A − λI) = (a − λ)(d − λ) − bc = 0
= 빠른 길 // The short cut
$ λ^2 − (a + d)λ + (ad − bc) = 0
+ 두 고윳값의 합은 대각선의 합 a + d, 곱은 행렬식이에요. 답을 구한 뒤 이것으로 5초 만에 검산! // The two eigenvalues add to a + d and multiply to the determinant. A five-second check!
% 행렬 ; 합 ; 곱 ; 고윳값 / ⟦4,1;2,3⟧ ; 7 ; 10 ; 2, 5 / ⟦2,0;0,9⟧ ; 11 ; 18 ; 2, 9 / ⟦1,2;2,4⟧ ; 5 ; 0 ; 0, 5 / ⟦0,−1;1,0⟧ ; 0 ; 1 ; i, −i // matrix ; sum ; product ; eigenvalues / ⟦4,1;2,3⟧ ; 7 ; 10 ; 2, 5 / ⟦2,0;0,9⟧ ; 11 ; 18 ; 2, 9 / ⟦1,2;2,4⟧ ; 5 ; 0 ; 0, 5 / ⟦0,−1;1,0⟧ ; 0 ; 1 ; i, −i
? ⟦4,1;2,3⟧ 의 고윳값은? // Find the eigenvalues of ⟦4,1;2,3⟧.
> (4 − λ)(3 − λ) − 1 × 2 = 0 :: 대각선에서 λ를 뺀다 // Subtract λ on the diagonal
> λ^2 − 7λ + 10 = 0
> (λ − 2)(λ − 5) = 0 → λ = 2, 5
^ 2 + 5 = 7, 2 × 5 = 10
? ⟦1,2;3,2⟧ 의 고윳값은? // Find the eigenvalues of ⟦1,2;3,2⟧.
> 합 3, 곱 2 − 6 = −4 || sum 3, product 2 − 6 = −4
> λ^2 − 3λ − 4 = 0
> λ = 4, −1
? ⟦3,5;0,7⟧ 의 고윳값은? // Find the eigenvalues of ⟦3,5;0,7⟧.
> (3 − λ)(7 − λ) − 5 × 0 = 0
> λ = 3, 7 :: 아래가 0이면 대각선의 수가 그대로 고윳값 // With 0 below, the diagonal gives the eigenvalues
? ⟦k,2;2,1⟧ 의 고윳값 하나가 5일 때 k와 다른 고윳값은? // One eigenvalue of ⟦k,2;2,1⟧ is 5. Find k and the other.
> (k − 5)(1 − 5) − 4 = 0 :: λ = 5를 넣는다 // Put λ = 5
> k − 5 = −1 → k = 4
> 합이 4 + 1 = 5 이므로 다른 하나는 0 || the sum is 4 + 1 = 5, so the other is 0
! 모든 칸에서 λ를 뺀다 :: 대각선에서만 뺀다 // Subtracting λ everywhere :: Only on the diagonal
! 행렬식의 bc를 더한다 :: ad에서 bc를 뺀다 // Adding bc in the determinant :: Subtract bc
! λ^2 + 7λ + 10 으로 쓴다 :: 가운데는 −(합) // Writing λ^2 + 7λ + 10 :: The middle term is −(sum)
& ⟦6,0;0,−2⟧ 의 고윳값은? :: 6, −2 // The eigenvalues of ⟦6,0;0,−2⟧? :: 6, −2
& 합 8, 곱 15이면 고윳값은? :: 3, 5 // Sum 8, product 15: the eigenvalues? :: 3, 5
& 행렬식이 0이면 고윳값 하나는? :: 0 // If the determinant is 0, one eigenvalue is? :: 0
* 대각선에서 λ를 빼고 행렬식 = 0. 합과 곱으로 검산. // Subtract λ on the diagonal, set the determinant to 0, check with sum and product.
# 고유벡터 구하기
~ 배율은 알았어요. 그럼 "어느 방향의 화살표"가 그 배율로 늘어날까요? 숨은 방향을 찾아봅시다! // We know the stretch factors. But which arrows are stretched by them? Let us find the hidden directions!
= λ마다 한 번씩 // Once for each λ
- λ를 A − λI에 넣어요. // Put λ into A − λI.
- (A − λI)v = 0 의 첫 줄을 x, y의 식으로 써요. // Write the first row of (A − λI)v = 0 as an equation in x and y.
- x = 1처럼 쉬운 수를 넣어 y를 구해요. // Choose an easy x, like 1, and find y.
@ gr; -5,5,-3,3; P1,0; P-2,0; p1,1,(1‚ 1); p1,-2,(1‚ −2) :: ⟦4,1;2,3⟧ 의 고유벡터: (1, 1)은 5배, (1, −2)는 2배 // Eigenvectors of ⟦4,1;2,3⟧: (1, 1) grows 5 times, (1, −2) twice
+ 두 줄은 언제나 같은 식이에요. 하나가 다른 하나의 배수죠. 두 식이 서로 다르게 나왔다면 고윳값이 틀렸다는 신호! // Both rows always say the same thing: one is a multiple of the other. If they disagree, your eigenvalue is wrong!
= 답은 방향이다 // The answer is a direction
+ (1, 1)도 (2, 2)도 (−3, −3)도 모두 맞아요. 같은 직선 위의 화살표니까요. 다만 (0, 0)은 고유벡터가 아니에요. // (1, 1), (2, 2) and (−3, −3) are all correct: they lie on one line. But (0, 0) never counts.
$ ax + by = 0  →  v = (b, −a)
= 곱해 보면 바로 안다 // Multiply to check
$ ⟦4,1;2,3⟧⟦1;1⟧ = ⟦5;5⟧ = 5⟦1;1⟧
? ⟦4,1;2,3⟧ 에서 λ = 5 의 고유벡터는? // Find the eigenvector of ⟦4,1;2,3⟧ for λ = 5.
> A − 5I = ⟦−1,1;2,−2⟧
> −x + y = 0 → y = x
> v = (1, 1)
? 같은 행렬에서 λ = 2 의 고유벡터는? // And for λ = 2?
> A − 2I = ⟦2,1;2,1⟧
> 2x + y = 0 → y = −2x
> v = (1, −2)
^ (4 − 2, 2 − 6) = (2, −4) = 2(1, −2)
? ⟦1,2;3,2⟧ 의 고유벡터를 모두 구하세요. (λ = 4, −1) // Find both eigenvectors of ⟦1,2;3,2⟧ (λ = 4, −1).
> λ = 4: −3x + 2y = 0 → (2, 3)
> λ = −1: 2x + 2y = 0 → (1, −1)
^ (2 + 6, 6 + 6) = (8, 12) = 4(2, 3)
? (1, 3)은 ⟦2,1;3,4⟧ 의 고유벡터일까요? 나머지 고윳값과 고유벡터도 구하세요. // Is (1, 3) an eigenvector of ⟦2,1;3,4⟧? Find the other eigenvalue and eigenvector.
> (2 + 3, 3 + 12) = (5, 15) = 5(1, 3) → 맞다, λ = 5 || (2 + 3, 3 + 12) = (5, 15) = 5(1, 3) → yes, λ = 5
> 다른 고윳값 = (2 + 4) − 5 = 1 || other eigenvalue = (2 + 4) − 5 = 1 :: 합은 대각선의 합 // They add to the diagonal sum
> x + y = 0 → (1, −1)
! (0, 0)을 답으로 쓴다 :: 0이 아닌 벡터라야 한다 // Answering (0, 0) :: It must not be the zero vector
! 2x + y = 0 에서 (2, 1) :: 넣으면 5가 된다. (1, −2)가 맞다 // From 2x + y = 0 taking (2, 1) :: That gives 5; use (1, −2)
! 친구의 답 (−2, 4)는 (1, −2)와 달라서 틀렸다 :: −2배이므로 같은 방향의 답 // A friend’s (−2, 4) is wrong because mine is (1, −2) :: It is −2 times it, so equally right
& 3x − y = 0 의 고유벡터는? :: (1, 3) // An eigenvector from 3x − y = 0? :: (1, 3)
& A(2, 1) = (6, 3) 이면 λ는? :: 3 // If A(2, 1) = (6, 3), λ is? :: 3
& 고유벡터를 10배 하면? :: 여전히 고유벡터 // Ten times an eigenvector is? :: Still an eigenvector
* λ를 넣고 첫 줄만 풀면 방향이 나온다. 곱해서 확인! // Put in λ, solve the first row for a direction, and check by multiplying!
# 대각화와 거듭제곱
~ A를 100번 곱하라고요? 하나씩 하면 밤을 새우겠지만, 알맞은 안경을 쓰면 수 두 개의 거듭제곱으로 바뀌어요. 그 안경이 고유벡터랍니다. // Multiply A by itself 100 times? One by one it takes all night. Put on the right glasses and it is just two numbers to a power. The glasses are the eigenvectors.
= 안경 쓰기, 늘이기, 안경 벗기 // Glasses on, stretch, glasses off
$ A = P D P^(−1)
- P: 고유벡터를 세로로 세운 행렬 // P: the eigenvectors standing as columns
- D: 대각선에 고윳값, 나머지는 0 // D: eigenvalues on the diagonal, 0 elsewhere
- 순서를 맞춰요: P의 첫 열의 고윳값이 D의 첫 칸! // Match the order: the eigenvalue of P’s first column goes first in D!
$ A = ⟦4,1;2,3⟧ : P = ⟦1,1;1,−2⟧, D = ⟦5,0;0,2⟧
= 가운데가 지워지는 마술 // The vanishing middle
+ A^2 = P D P^(−1) P D P^(−1). 가운데 P^(−1)P는 "벗었다 바로 쓰기"라 사라지고 P D^2 P^(−1)만 남아요. 몇 번을 곱해도 마찬가지! // In A^2 = P D P^(−1) P D P^(−1) the middle P^(−1)P is glasses off and straight on again, so it vanishes and P D^2 P^(−1) is left. It works for any power!
$ A^n = P D^n P^(−1)
% n ; D^n의 대각선 (5와 2) / 1 ; 5, 2 / 2 ; 25, 4 / 3 ; 125, 8 / 10 ; 9765625, 1024 // n ; diagonal of D^n (from 5 and 2) / 1 ; 5, 2 / 2 ; 25, 4 / 3 ; 125, 8 / 10 ; 9765625, 1024
= 벡터 하나만 필요할 때 // When you need only one vector
+ 벡터를 고유벡터의 합으로 쪼개면 P^(−1)도 필요 없어요. 조각마다 λ^n배 해서 더하면 끝! // Split the vector into eigenvectors and you need no P^(−1). Multiply each piece by λ^n and add!
? ⟦1,2;3,2⟧ 의 P와 D를 쓰세요. (λ = 4: (2, 3), λ = −1: (1, −1)) // Write P and D for ⟦1,2;3,2⟧ (λ = 4: (2, 3), λ = −1: (1, −1)).
> P = ⟦2,1;3,−1⟧ :: 고유벡터를 세로로 // Eigenvectors as columns
> D = ⟦4,0;0,−1⟧ :: 같은 순서로 // In the same order
? D = ⟦5,0;0,2⟧ 일 때 D^3은? // Find D^3 for D = ⟦5,0;0,2⟧.
> 대각선의 수만 세제곱 || cube only the diagonal
> ⟦125,0;0,8⟧
? A = ⟦4,1;2,3⟧ 일 때 A^4⟦3;0⟧ 을 구하세요. // For A = ⟦4,1;2,3⟧, find A^4⟦3;0⟧.
> (3, 0) = 2(1, 1) + 1(1, −2) :: 고유벡터의 합으로 쪼갠다 // Split into eigenvectors
> 2 × 5^4(1, 1) + 2^4(1, −2) = 1250(1, 1) + 16(1, −2) :: 조각마다 λ^4배 // Each piece times λ^4
> = (1266, 1218)
? A = ⟦4,1;2,3⟧ 일 때 A^n의 1행 1열을 구하세요. // For A = ⟦4,1;2,3⟧, find the top-left entry of A^n.
> P^(−1) = {1|3}⟦2,1;1,−1⟧ :: det P = −3 이므로 // Since det P = −3
> P D^n 의 첫 행은 (5^n, 2^n) || the first row of P D^n is (5^n, 2^n)
> {2 × 5^n + 2^n|3} :: P^(−1)의 첫 열과 곱해 더한다 // Combine with the first column of P^(−1)
^ n = 1 : {10 + 2|3} = 4
! D의 순서를 P와 다르게 쓴다 :: 첫 열의 고유벡터와 첫 칸의 고윳값이 짝 // D in a different order from P :: Column 1 pairs with entry 1
! A^n = P^n D^n P^(−n) :: P는 그대로, D만 거듭제곱 // A^n = P^n D^n P^(−n) :: P stays; only D is powered
! A^3의 칸을 저마다 세제곱한다 :: 대각행렬일 때만 된다 // Cubing each entry of A :: That works only for diagonal matrices
& ⟦2,0;0,3⟧ 의 제곱은? :: ⟦4,0;0,9⟧ // The square of ⟦2,0;0,3⟧? :: ⟦4,0;0,9⟧
& P^(−1)P 는? :: 단위행렬 I // P^(−1)P is? :: The identity I
& λ = 0.5 이면 λ^n은 결국? :: 0으로 간다 // For λ = 0.5, λ^n goes to? :: 0
* 고유벡터를 세우고 고윳값을 늘어놓으면, 거듭제곱은 D만 한다. // Stand up the eigenvectors, line up the eigenvalues, and only D takes the power.
# 연립 미분방정식
~ 토끼가 늘면 여우도 늘고, 여우가 늘면 토끼가 줄어요. 서로 얽혀서 변하는 두 양, 고윳값을 알면 미래가 한눈에 보입니다! // More rabbits, more foxes; more foxes, fewer rabbits. Two tangled quantities, and eigenvalues reveal their future at a glance!
= 해의 모습 // What solutions look like
$ x′ = A x  →  x = C₁e^(λ₁t)v₁ + C₂e^(λ₂t)v₂
+ 고유벡터 방향에서는 얽힘이 풀려요. 저마다 자기 배율 λ로 커지거나 줄어들 뿐입니다. // Along the eigenvectors the tangle disappears: each part just grows or shrinks at its own rate λ.
- 고윳값과 고유벡터를 구해요. // Find eigenvalues and eigenvectors.
- 위의 꼴에 넣어 일반해를 써요. // Write the general solution.
- t = 0의 조건으로 C₁, C₂를 구해요. // Use t = 0 to find C₁ and C₂.
= 고윳값으로 보는 미래 // Reading the future
% 고윳값 ; 원점 근처의 모습 / 둘 다 음수 ; 모두 원점으로 빨려 든다 (안정) / 둘 다 양수 ; 모두 달아난다 (불안정) / 부호가 다름 ; 안장점: 들어오다 나간다 / a ± bi, a < 0 ; 소용돌이치며 들어온다 / a ± bi, a > 0 ; 소용돌이치며 나간다 / ± bi ; 원이나 타원을 돈다 // eigenvalues ; near the origin / both negative ; everything is pulled in (stable) / both positive ; everything runs away (unstable) / opposite signs ; saddle: in, then out / a ± bi, a < 0 ; spirals in / a ± bi, a > 0 ; spirals out / ± bi ; circles or ellipses
= 2계 미분방정식도 // Second-order equations too
+ x″가 있으면 y = x′ 라고 이름을 붙여요. 그러면 1계 두 개로 바뀌어 똑같이 풀 수 있어요. // If there is an x″, name y = x′. It becomes two first-order equations, solved the same way.
? x′ = 4x + y, y′ = 2x + 3y 의 일반해는? // Find the general solution of x′ = 4x + y, y′ = 2x + 3y.
> A = ⟦4,1;2,3⟧, λ = 5: (1, 1), λ = 2: (1, −2)
> x = C₁e^(5t) + C₂e^(2t)
> y = C₁e^(5t) − 2C₂e^(2t) :: 고유벡터의 둘째 수를 곱한다 // Use the second entries of the eigenvectors
? 위에서 x(0) = 3, y(0) = 0 이면? // Now let x(0) = 3 and y(0) = 0.
> C₁ + C₂ = 3, C₁ − 2C₂ = 0 :: t = 0, e^0 = 1
> C₂ = 1, C₁ = 2
> x = 2e^(5t) + e^(2t), y = 2e^(5t) − 2e^(2t)
? A = ⟦−3,1;1,−3⟧ 일 때 원점 근처의 모습은? // Describe the origin for A = ⟦−3,1;1,−3⟧.
> 합 −6, 곱 9 − 1 = 8 → λ = −2, −4 || sum −6, product 9 − 1 = 8 → λ = −2, −4
> 둘 다 음수 → 모두 원점으로 (안정) || both negative → everything goes to the origin (stable)
? x″ + 3x′ + 2x = 0 의 일반해는? // Find the general solution of x″ + 3x′ + 2x = 0.
> y = x′ → x′ = y, y′ = −2x − 3y
> A = ⟦0,1;−2,−3⟧ → λ^2 + 3λ + 2 = 0 :: 합 −3, 곱 2 // Sum −3, product 2
> λ = −1, −2
> x = C₁e^(−t) + C₂e^(−2t)
! e^(5t)에 고유벡터를 곱하지 않는다 :: x와 y의 비율을 정하는 것이 고유벡터 // Leaving out the eigenvector :: It fixes the ratio of x to y
! 고윳값 하나가 음수이면 안정 :: 둘 다 음수(실수부분)라야 안정 // One negative eigenvalue means stable :: Both (real parts) must be negative
! λ = ±3i 이면 원점으로 간다 :: 실수부분이 0이면 빙글빙글 돌기만 한다 // λ = ±3i goes to the origin :: With real part 0 it just circles
& λ = 3, −1 이면? :: 안장점 // λ = 3, −1? :: Saddle point
& λ = −1 ± 2i 이면? :: 소용돌이치며 들어온다 // λ = −1 ± 2i? :: Spirals in
& λ = −1, −5 일 때 더 빨리 사라지는 것은? :: e^(−5t) // With λ = −1, −5, which part fades faster? :: e^(−5t)
* 고윳값의 부호가 미래를, 고유벡터가 방향을 알려 준다. // The signs of the eigenvalues tell the future; the eigenvectors tell the directions.`;

  W.ib11 = `
# 그래프와 차수
~ 지하철 노선도는 진짜 지도와 달라요. 역과 역이 이어졌는지만 맞으면 되죠. 길이도 모양도 잊고 "이어짐"만 남긴 그림, 그것이 그래프예요. // A subway map is not a true map; only the links matter. Forget lengths and shapes, keep the connections: that is a graph.
= 꼭 알아야 할 말 // Words you need
% 말 ; 뜻 / 꼭짓점 ; 점 (역, 사람, 도시) / 변 ; 두 점을 잇는 선 / 차수 ; 한 점에 모인 변의 수 / 연결 그래프 ; 어디서든 어디로든 갈 수 있다 / 완전 그래프 ; 모든 점이 서로 이어졌다 / 트리 ; 고리가 없는 연결 그래프 // word ; meaning / vertex ; a point (station, person, city) / edge ; a line joining two points / degree ; number of edges at a vertex / connected ; you can get anywhere from anywhere / complete ; every pair is joined / tree ; connected with no cycles
= 악수 정리 // The handshake lemma
$ 차수의 합 = 2 × (변의 수) // sum of degrees = 2 × (number of edges)
+ 악수 한 번에는 손이 두 개 필요해요. 변 하나도 양 끝에서 한 번씩 세어지죠. 그래서 차수의 합은 언제나 짝수! // One handshake needs two hands, and one edge is counted at both ends. So the sum of degrees is always even!
- 차수가 홀수인 점의 수는 언제나 짝수예요. // The number of odd-degree vertices is always even.
- 완전 그래프의 변은 n(n − 1) ÷ 2개. // A complete graph has n(n − 1) ÷ 2 edges.
- 트리의 변은 n − 1개. // A tree has n − 1 edges.
? 변이 AB, BC, CD, DA, AC 입니다. 저마다의 차수와 합은? // Edges are AB, BC, CD, DA, AC. Find the degrees and their sum.
> A: AB, DA, AC → 3
> B: 2, C: 3, D: 2
> 3 + 2 + 3 + 2 = 10 = 2 × 5
? 차수가 3, 3, 2, 2, 4인 그래프의 변은 몇 개? // Degrees are 3, 3, 2, 2, 4. How many edges?
> 3 + 3 + 2 + 2 + 4 = 14
> 14 ÷ 2 = 7
? 5명이 저마다 정확히 3명과 악수할 수 있을까요? // Can each of 5 people shake hands with exactly 3 others?
> 차수의 합 = 5 × 3 = 15 || sum of degrees = 5 × 3 = 15
> 홀수 → 불가능 || odd → impossible :: 합은 언제나 짝수여야 한다 // The sum must be even
? 6개 팀이 서로 한 번씩 모두 겨룹니다. 경기 수는? 지금까지 11경기를 했다면 남은 경기는? // Six teams each play each other once. How many games? If 11 are done, how many are left?
> {6 × 5|2} = 15 :: 완전 그래프의 변 // Edges of a complete graph
> 15 − 11 = 4
! 변의 수 = 차수의 합 :: 양 끝에서 두 번 세었으니 2로 나눈다 // Edges = sum of degrees :: Counted at both ends, so halve it
! 그림이 다르면 다른 그래프 :: 이어진 방식이 같으면 같은 그래프 // A different drawing is a different graph :: Same connections, same graph
! 변이 엇갈리는 곳도 꼭짓점 :: 점이 찍혀 있어야 꼭짓점 // Where edges cross is a vertex :: Only marked points are vertices
& 변이 9개이면 차수의 합은? :: 18 // 9 edges: the sum of degrees? :: 18
& 꼭짓점 10개인 트리의 변은? :: 9개 // Edges of a tree with 10 vertices? :: 9
& 점 4개인 완전 그래프의 변은? :: 6개 // Edges of a complete graph on 4 points? :: 6
* 점과 선만 남기고, 차수를 더하면 변의 두 배. // Keep points and lines; the degrees add to twice the edges.
# 인접행렬과 길의 수
~ 컴퓨터는 그림을 못 봐요. 그래서 그래프를 숫자 표로 바꿔 줍니다. 그런데 이 표를 곱하면 놀랍게도 길의 수가 튀어나와요! // Computers cannot see pictures, so we turn a graph into a table of numbers. Multiply that table and, surprise, out pop the numbers of routes!
= 표 만들기 // Building the table
+ 이어져 있으면 1, 아니면 0. 방향이 없으면 대각선을 접은 거울처럼 양쪽이 똑같아요. // 1 if joined, 0 if not. Without directions the table is a mirror image across its diagonal.
% 삼각형 ABC ; A ; B ; C / A ; 0 ; 1 ; 1 / B ; 1 ; 0 ; 1 / C ; 1 ; 1 ; 0 // triangle ABC ; A ; B ; C / A ; 0 ; 1 ; 1 / B ; 1 ; 0 ; 1 / C ; 1 ; 1 ; 0
$ M = ⟦0,1,1;1,0,1;1,1,0⟧
- 한 행을 더하면 그 점의 차수예요. // A row adds to that vertex’s degree.
- 두 점 사이에 길이 두 개면 2라고 써요. // Two edges between a pair: write 2.
= 거듭제곱의 비밀 // The secret of powers
$ M^n의 (i, j) 칸 = i에서 j까지 변을 n개 지나는 길의 수 // entry (i, j) of M^n = number of walks of length n from i to j
+ 왜냐하면 곱셈이 "A에서 K로, K에서 B로"를 모든 K에 대해 곱하고 더하는 일이기 때문이에요. 같은 점이나 변을 다시 지나도 셉니다. // Because the product does “A to K, then K to B” for every K, multiplying and adding. Walks may repeat points and edges.
+ n번 안에 갈 수 있는 길을 모두 세려면 M + M^2 + … + M^n 을 봐요. // To count walks of at most n edges, look at M + M^2 + … + M^n.
? 변이 AB, BC뿐인 그래프의 인접행렬은? (순서 A, B, C) // Write the matrix for edges AB and BC only (order A, B, C).
> A 행: 0, 1, 0 || row A: 0, 1, 0
> B 행: 1, 0, 1 || row B: 1, 0, 1
> M = ⟦0,1,0;1,0,1;0,1,0⟧
? 삼각형 ABC에서 A에서 B까지 변 2개를 지나는 길의 수는? // In triangle ABC, how many walks of length 2 go from A to B?
> A 행 (0, 1, 1), B 열 (1, 0, 1) || row A (0, 1, 1), column B (1, 0, 1)
> 0 × 1 + 1 × 0 + 1 × 1 = 1 :: A → C → B
? 삼각형에서 M^2의 (A, A) 칸은? 무엇과 같을까요? // Find entry (A, A) of M^2 for the triangle. What does it equal?
> 0 + 1 × 1 + 1 × 1 = 2 :: A → B → A, A → C → A
> A의 차수와 같다 || it equals the degree of A :: 갔다가 바로 돌아오는 길 // Out and straight back
? 삼각형에서 A에서 출발해 변 3개를 지나 A로 돌아오는 길의 수는? // In the triangle, how many walks of length 3 return to A?
> M^2의 A 행: (2, 1, 1) || row A of M^2: (2, 1, 1)
> 2 × 0 + 1 × 1 + 1 × 1 = 2 :: M의 A 열과 곱한다 // Times column A of M
> A → B → C → A, A → C → B → A
! M^2의 칸은 M의 칸을 제곱한 것 :: 행과 열을 곱해 더한다 // Entries of M^2 are squares of entries of M :: Combine rows with columns
! 같은 변을 두 번 지나는 길은 빼야 한다 :: M^n은 되돌아가는 길도 센다 // Walks that reuse an edge must be removed :: M^n counts them too
! M^3은 3번 안에 가는 길의 수 :: 정확히 3번인 길만 // M^3 counts walks of at most 3 :: Exactly 3
& 행이 0, 1, 1, 1이면 차수는? :: 3 // A row 0, 1, 1, 1 gives degree? :: 3
& M^2의 대각선은 무엇일까? :: 차수 (변이 한 겹일 때) // The diagonal of M^2 shows? :: The degrees (with single edges)
& 변 4개를 지나는 길은 어디에서 볼까? :: M^4 // Where do you find walks of length 4? :: M^4
* 이어지면 1, n제곱하면 n걸음의 길의 수. // Joined is 1; the n-th power counts n-step walks.
# 최소 신장 트리
~ 마을 다섯 곳에 인터넷 선을 깔아요. 모든 집이 연결되기만 하면 되고 돈은 적게 들수록 좋아요. 욕심쟁이처럼 싼 것부터 고르면 될까요? 놀랍게도 정답! // Lay internet cable between five villages. Everyone must be connected as cheaply as possible. Can you just greedily take the cheapest? Amazingly, yes!
= 어떤 트리일까 // What kind of tree?
+ 모든 꼭짓점을 잇되 고리는 없는 트리, 그중 길이의 합이 가장 작은 것이 최소 신장 트리예요. 고리가 있으면 한 변을 빼도 여전히 이어져 있으니 낭비! // It joins every vertex with no cycles, and has the smallest total. A cycle is waste: remove one edge and all is still joined!
= 크루스칼: 싼 변부터 // Kruskal: cheapest edges first
- 변을 짧은 것부터 늘어놓아요. // List the edges from shortest to longest.
- 고리를 만들지 않으면 골라요. // Take one unless it makes a cycle.
- n − 1개를 고르면 끝. // Stop at n − 1 edges.
= 프림: 한 점에서 자라나기 // Prim: grow from one point
- 아무 점에서 시작해요. // Start at any vertex.
- 이미 이은 점들에서 나가는 가장 짧은 변을 골라요. // Take the shortest edge leaving what is already joined.
- 모든 점이 이어질 때까지 되풀이해요. 표에서는 이 방법이 편해요. // Repeat until all are joined. This one suits tables.
% 방법 ; 고르는 곳 ; 조심할 것 / 크루스칼 ; 그래프 전체 ; 고리 확인 / 프림 ; 지금 이어진 점의 둘레 ; 새 점으로 가는 변만 // method ; choose from ; take care / Kruskal ; the whole graph ; check for cycles / Prim ; around the joined part ; only edges to new vertices
? AB = 2, BC = 3, AC = 4, CD = 5, BD = 6 일 때 크루스칼로 구하세요. // Use Kruskal: AB = 2, BC = 3, AC = 4, CD = 5, BD = 6.
> AB 2, BC 3 고르기 || take AB 2, BC 3
> AC 4는 고리 A–B–C를 만든다 → 버림 || AC 4 makes the cycle A–B–C → skip
> CD 5 고르기 → 3개, 합 2 + 3 + 5 = 10 || take CD 5 → 3 edges, total 2 + 3 + 5 = 10
? AB = 7, AC = 3, AD = 9, BC = 4, BD = 5, CD = 8 을 A에서 시작해 프림으로 구하세요. // Use Prim from A: AB = 7, AC = 3, AD = 9, BC = 4, BD = 5, CD = 8.
@ tb; ,A,B,C,D/A,-,7,3,9/B,7,-,4,5/C,3,4,-,8/D,9,5,8,-
> A에서: 7, 3, 9 → AC 3 || from A: 7, 3, 9 → AC 3
> A, C에서: 7, 9, 4, 8 → BC 4 || from A, C: 7, 9, 4, 8 → BC 4
> D로: 9, 8, 5 → BD 5 || to D: 9, 8, 5 → BD 5
> 3 + 4 + 5 = 12
? 마을 8곳을 잇는 최소 신장 트리의 변은 몇 개? 길이가 모두 2 km라면? // How many edges join 8 villages in a minimum spanning tree? What if each is 2 km?
> 8 − 1 = 7
> 7 × 2 = 14 (km)
? 첫 문제에서 BD(6)를 반드시 넣어야 한다면 가장 짧은 합은? // In the first question, BD (6) must be included. What is the smallest total?
> BD 6을 먼저 고른다 || take BD 6 first
> AB 2, BC 3 고르기 → 3개 || take AB 2, BC 3 → 3 edges
> 6 + 2 + 3 = 11 :: 자유롭게 고른 10보다 1 길다 // One more than the free choice of 10
! 고리가 생겨도 짧으면 고른다 :: 이미 이어진 두 점이면 낭비 // Taking a short edge that makes a cycle :: Those points are already joined
! 프림에서 방금 이은 점에서만 고른다 :: 이어진 모든 점에서 나가는 변을 본다 // In Prim, looking only from the last vertex :: Look from every joined vertex
! 최소 신장 트리가 두 도시 사이의 가장 짧은 길이다 :: 전체의 합이 최소일 뿐이다 // The tree gives the shortest route between two cities :: Only the total is smallest
& 꼭짓점 12개이면 변은? :: 11개 // 12 vertices need how many edges? :: 11
& 크루스칼에서 맨 처음 고르는 변은? :: 가장 짧은 변 // Kruskal takes which edge first? :: The shortest
& 두 방법의 합은 다를까? :: 언제나 같다 // Do the two methods give different totals? :: Never
* 싼 것부터, 고리만 피해서, n − 1개. // Cheapest first, avoid cycles, n − 1 edges.
# 우체부와 외판원
~ 우체부는 모든 "길"을 지나야 하고, 외판원은 모든 "도시"를 들러야 해요. 비슷해 보이지만 하나는 쉽고, 하나는 컴퓨터도 쩔쩔매는 어려운 문제랍니다! // A postman must walk every street; a salesman must visit every city. They sound alike, but one is easy and the other makes computers sweat!
= 무엇을 모두 지나나 // Visiting all of what?
% 이름 ; 모두 지나는 것 ; 조건 / 오일러 회로 ; 변을 한 번씩, 제자리로 ; 모든 차수가 짝수 / 오일러 길 ; 변을 한 번씩 ; 홀수점이 2개 / 해밀턴 회로 ; 점을 한 번씩, 제자리로 ; 간단한 조건이 없다 // name ; covers ; condition / Eulerian circuit ; each edge once, back home ; all degrees even / Eulerian trail ; each edge once ; exactly 2 odd vertices / Hamiltonian cycle ; each vertex once, back home ; no simple test
= 우체부 문제 // The postman
- 차수가 홀수인 점을 찾아요. // Find the odd vertices.
- 홀수점끼리 짝지어 가장 짧은 길을 한 번 더 걸어요. // Pair them up and repeat the shortest path between them.
- 답 = 모든 변의 합 + 한 번 더 걷는 길 // Answer = all edges + the repeated path
+ 홀수점이 4개이면 짝짓는 방법 3가지를 모두 견줘서 가장 작은 것을 골라요. // With 4 odd vertices, compare all 3 pairings and take the smallest.
= 외판원 문제 // The salesman
- 위쪽 한계: 가장 가까운 이웃으로 계속 가고 끝에 돌아온다. // Upper bound: keep going to the nearest unvisited city, then return.
- 아래쪽 한계: 한 점을 지우고, 나머지의 최소 신장 트리 + 지운 점의 가장 짧은 변 두 개. // Lower bound: delete a vertex; minimum spanning tree of the rest + the two shortest edges at the deleted one.
$ 아래쪽 한계 ≤ 진짜 답 ≤ 위쪽 한계 // lower bound ≤ true answer ≤ upper bound
? 차수가 2, 4, 2, 4, 2인 연결 그래프에 오일러 회로가 있을까요? // A connected graph has degrees 2, 4, 2, 4, 2. Is there an Eulerian circuit?
> 2, 4, 2, 4, 2 는 모두 짝수 || 2, 4, 2, 4, 2 are all even
> 오일러 회로가 있다 || an Eulerian circuit exists :: 들어가면 꼭 나올 수 있다 // Every time you enter, you can leave
? AB = 5, AC = 6, BC = 4, BD = 2, CD = 3 인 마을에서 우체부가 모든 길을 지나 돌아오는 가장 짧은 거리는? // AB = 5, AC = 6, BC = 4, BD = 2, CD = 3. Find the shortest postman route.
> 차수: A 2, B 3, C 3, D 2 → 홀수점 B, C || degrees: A 2, B 3, C 3, D 2 → odd: B, C
> B에서 C까지: 곧장 4, D를 지나 2 + 3 = 5 → 4 || B to C: direct 4, through D 2 + 3 = 5 → 4
> 5 + 6 + 4 + 2 + 3 + 4 = 24
? AB = 3, BC = 4, CD = 5, AD = 8, AC = 6, BD = 7 일 때 A에서 시작해 외판원의 위쪽 한계를 구하세요. // AB = 3, BC = 4, CD = 5, AD = 8, AC = 6, BD = 7. Find an upper bound for the salesman from A.
@ tb; ,A,B,C,D/A,-,3,6,8/B,3,-,4,7/C,6,4,-,5/D,8,7,5,-
> A → B (3) → C (4) → D (5) :: 늘 가장 가까운 새 도시로 // Always to the nearest new city
> 돌아오기 DA 8 || return DA 8
> 3 + 4 + 5 + 8 = 20
? 같은 도시에서 A를 지워 아래쪽 한계를 구하세요. // For the same cities, delete A to find a lower bound.
> B, C, D의 최소 신장 트리: 4 + 5 = 9 || minimum spanning tree of B, C, D: 4 + 5 = 9
> A의 짧은 변 두 개: 3 + 6 = 9 || two shortest edges at A: 3 + 6 = 9
> 9 + 9 = 18 → 18 ≤ 답 ≤ 20 || 9 + 9 = 18 → 18 ≤ answer ≤ 20
! 가장 가까운 이웃으로 가면 언제나 최고 :: 위쪽 한계일 뿐이다 // Nearest neighbour is always best :: It is only an upper bound
! 외판원이 돌아오는 길을 빼먹는다 :: 제자리로 돌아와야 한다 // Forgetting the salesman’s trip home :: The tour ends where it began
! 홀수점이 있으면 우체부는 돌 수 없다 :: 어떤 길을 한 번 더 걸으면 된다 // With odd vertices the postman is stuck :: Repeat some streets
& 홀수점이 2개이면 한붓그리기는? :: 된다, 홀수점에서 홀수점으로 // Can you draw it in one stroke with 2 odd vertices? :: Yes, from one odd vertex to the other
& 위쪽 한계가 여러 개이면 가장 좋은 것은? :: 가장 작은 것 // Of several upper bounds, the best is? :: The smallest
& 아래쪽 한계가 여러 개이면? :: 가장 큰 것 // Of several lower bounds? :: The largest
* 우체부는 홀수점을 짝짓고, 외판원은 위아래 한계 사이에 가둔다. // The postman pairs odd vertices; the salesman is trapped between two bounds.`;
})(typeof window !== 'undefined' ? window : globalThis);
