/* 고3 단원. 형식은 more-lib.js 첫머리 */
(function (G) {
  const W = G.MS.moreText;

  W.h3u1 = `
# 원순열
+ 돌려서 같으면 하나로 세요. n명이면 n번씩 겹치니 n!을 n으로 나눠 (n − 1)! 이에요. // Rotations count once. Each seating repeats n times, so n! ÷ n = (n − 1)!.
+ 한 사람을 먼저 앉혀 자리를 고정한다고 생각해도 돼요. // Or seat one person first to fix the circle.
? 5명이 둥근 탁자에 앉는 방법은? // Seat 5 people at a round table. How many ways?
> (5 − 1)! → 4 × 3 × 2 × 1 = 24
? 부부 3쌍이 둥근 탁자에 부부끼리 이웃하여 앉는 방법은? // 3 couples sit at a round table, partners together. How many ways?
> 3묶음의 원순열: 2 × 1 = 2 // 3 blocks in a circle: 2 × 1 = 2
> 부부마다 자리 바꾸기: 2^3 = 8 // Each couple can swap: 2^3 = 8
> 2 × 8 = 16
? 정사각형 탁자의 한 변에 2명씩 8명이 앉는 방법은 원순열의 몇 배? // 8 people sit 2 on each side of a square table. How many times the round-table count?
> 돌려서 같은 것은 4개뿐: 8! ÷ 4 // Only 4 rotations match: 8! ÷ 4
> 원순열은 8! ÷ 8 이므로 2배 // The round table gives 8! ÷ 8, so twice as many
# 중복순열
+ 고른 것을 또 고를 수 있어 매번 n가지. 모두 n^r 이에요. // Repeats allowed, so n choices each time: n^r.
+ "누가 고르는가"를 지수로 놓아요. 편지 3통을 우체통 2개에 → 2^3. // The things that choose go in the exponent: 3 letters into 2 boxes gives 2^3.
? 숫자 1, 2, 3으로 중복을 허락해 만드는 네 자리 수는? // How many 4-digit numbers use 1, 2, 3 with repeats?
@ ce; 3,3,3,3; ×
> 3^4 = 81
? 서로 다른 편지 5통을 우체통 3개에 넣는 방법은? // Put 5 different letters into 3 postboxes. How many ways?
> 편지마다 3가지 // 3 choices for each letter
> 3^5 = 243
? 0, 1, 2로 중복을 허락해 만드는 세 자리 수는? // How many 3-digit numbers use 0, 1, 2 with repeats?
@ ce; 2,3,3; ×
> 백의 자리는 0이 안 된다 // The first digit cannot be 0
> 2 × 3 × 3 = 18
# 같은 것이 있는 순열
+ 같은 것끼리 자리를 바꿔도 달라지지 않으니, 그 수만큼 나눠요. // Swapping identical items changes nothing, so divide by those swaps.
+ 가장 짧은 길 문제도 "→ 몇 개, ↑ 몇 개를 줄 세우기"예요. // Shortest-path problems are the same: arrange the → and ↑ steps.
? A, A, B, C를 한 줄로 놓는 방법은? // Arrange A, A, B, C in a row.
> {4 × 3 × 2 × 1|2} = 12
? 오른쪽 4칸, 위로 2칸인 곳까지 가장 짧은 길은 몇 가지? // How many shortest paths go 4 right and 2 up?
@ rc; 4; 2
> → 4개와 ↑ 2개 줄 세우기 // Arrange 4 → and 2 ↑
> {6 × 5|2} = 15
? 1, 1, 2, 2, 3으로 만드는 다섯 자리 수는? // How many 5-digit numbers use 1, 1, 2, 2, 3?
> {120|2 × 2} = 30
# 중복조합
+ 순서 없이 또 고를 수 있어요. nHr = (n + r − 1)Cr. 막대와 공을 줄 세우는 것과 같아요. // Choose with repeats, order ignored: nHr = (n + r − 1)Cr. It is arranging bars and balls.
+ x + y + z = r 의 음이 아닌 정수해의 개수가 바로 3Hr 이에요. // The number of non-negative solutions of x + y + z = r is 3Hr.
? 과일 3종류에서 5개를 고르는 방법은? (같은 것 여러 개 가능) // Pick 5 pieces from 3 kinds of fruit, repeats allowed.
@ ce; ●,●,∣,●,∣,●,●
> 3H5 = 7C2 // 3H5 is 7C2
> {7 × 6|2} = 21
? x + y + z = 8 의 음이 아닌 정수해의 개수는? // How many non-negative integer solutions has x + y + z = 8?
> 3H8 = 10C2 // 3H8 is 10C2
> {10 × 9|2} = 45
? 같은 공 7개를 상자 3개에, 빈 상자 없이 넣는 방법은? // Put 7 identical balls into 3 different boxes with none empty.
> 1개씩 먼저 넣으면 4개가 남는다 // Put 1 in each first; 4 are left
> 3H4 = 6C2 → {6 × 5|2} = 15
# 이항정리
+ (a + b)^n 에서 b를 r번 고르는 방법이 nCr 이라, 그것이 계수예요. // In (a + b)^n there are nCr ways to choose b r times, so that is the coefficient.
+ 일반항 nCr a^(n − r) b^r 에서 원하는 차수가 되는 r을 찾아요. // In the general term nCr a^(n − r) b^r, find the r with the power you want.
? (x + 1)^6 의 x^4 의 계수는? // Find the coefficient of x^4 in (x + 1)^6.
> 6C2 // 6C2
> {6 × 5|2} = 15
? (2x − 1)^4 의 x^3 의 계수는? // Find the coefficient of x^3 in (2x − 1)^4.
> 4 × (2x)^3 × (−1)
> −32
? (x + {1|x})^6 의 상수항은? // Find the constant term of (x + {1|x})^6.
> x가 3번, {1|x} 이 3번 // x three times and {1|x} three times
> {6 × 5 × 4|3 × 2 × 1} = 20`;

  W.h3u2 = `
# 확률의 덧셈정리
+ P(A∪B) = P(A) + P(B) − P(A∩B). 겹친 부분을 두 번 셌으니 한 번 빼요. // P(A∪B) = P(A) + P(B) − P(A∩B): the overlap was counted twice, so subtract it once.
+ 겹치지 않으면(배반사건) 그냥 더해요. // With no overlap (exclusive events), just add.
? P(A) = 0.5, P(B) = 0.4, P(A∩B) = 0.2 일 때 P(A∪B)는? // P(A) = 0.5, P(B) = 0.4, P(A∩B) = 0.2. Find P(A∪B).
@ vn; 0.3; 0.2; 0.2; 0.3
> 0.5 + 0.4 − 0.2 = 0.7
? 1부터 20까지의 카드에서 2의 배수 또는 5의 배수가 나올 확률은? // Draw a card from 1 to 20. Find the chance of a multiple of 2 or 5.
> 10 + 4 − 2 = 12
> {12|20} = {3|5}
? 두 주사위의 합이 3 또는 10일 확률은? // Two dice: find the chance that the sum is 3 or 10.
> 합 3은 2가지, 합 10은 3가지 // Sum 3: 2 ways. Sum 10: 3 ways
> {5|36}
# 여사건
+ "적어도", "~가 아닐" 이 나오면 반대쪽을 먼저 생각해요. // At “at least” or “not”, think of the opposite first.
+ P(A) = 1 − P(A가 아님) // P(A) = 1 − P(not A)
? 주사위 2개를 던져 적어도 하나가 6일 확률은? // Roll two dice. Find the chance of at least one 6.
> 하나도 6이 아님: {5|6} × {5|6} = {25|36} // No 6: {5|6} × {5|6} = {25|36}
> 1 − {25|36} = {11|36}
? 빨강 4개, 파랑 3개에서 2개를 꺼낼 때 적어도 하나가 파랑일 확률은? // Draw 2 from 4 red and 3 blue. Chance of at least one blue?
> 모두 빨강: {4 × 3|7 × 6} = {2|7} // Both red: {4 × 3|7 × 6} = {2|7}
> 1 − {2|7} = {5|7}
? 두 주사위의 눈이 서로 다를 확률은? // Chance that two dice show different numbers?
> 1 − {6|36} = {5|6}
# 조건부확률
+ P(B∣A) = {P(A∩B)|P(A)}. A가 일어난 세상만 남기고 다시 나누는 거예요. // P(B∣A) = {P(A∩B)|P(A)}: keep only the world where A happened, then share again.
+ 표를 그려 A에 해당하는 줄만 보면 쉬워요. // Make a table and look only at the row for A.
? 남학생 12명 중 5명, 여학생 8명 중 4명이 안경을 썼습니다. 뽑힌 학생이 여학생일 때 안경을 썼을 확률은? // 5 of 12 boys and 4 of 8 girls wear glasses. Given a girl is picked, what is the chance they wear glasses?
@ tb; ,Yes,No/B,5,7/G,4,4
> 여학생 줄만 본다 // Look only at the girls’ row
> {4|8} = {1|2}
? 위에서 안경 쓴 학생이 뽑혔을 때 남학생일 확률은? // Given the student wears glasses, what is the chance it is a boy?
> 안경 쓴 9명 중 남학생 5명 // 5 of the 9 with glasses
> {5|9}
? 주사위 눈이 짝수일 때 그 눈이 4 이상일 확률은? // A die shows an even number. Chance it is 4 or more?
> 짝수 2, 4, 6 중 4, 6 // Among 2, 4, 6: the 4 and 6
> {2|3}
# 곱셈정리
+ P(A∩B) = P(A) × P(B∣A). 나뭇가지를 따라가며 곱해요. // P(A∩B) = P(A) × P(B∣A): multiply along the branches.
+ 여러 길로 갈 수 있으면 길마다 곱한 뒤 더해요. // If several branches lead there, multiply along each and add.
? 당첨 3개가 든 제비 10개에서 넣지 않고 2개를 뽑을 때 둘 다 당첨일 확률은? // 3 of 10 tickets win. Draw 2 without replacement. Chance both win?
> {3|10} × {2|9} = {1|15}
? 공장 A(60%)의 불량률 2%, B(40%)의 불량률 3%일 때 전체 불량률은? // Factory A makes 60% (2% faulty), B 40% (3% faulty). Find the overall faulty rate.
@ tr; 0.6; 0.4; 0.02; 0.98; 0.03; 0.97
> 0.6 × 0.02 + 0.4 × 0.03 = 0.024
> 2.4%
? 위에서 불량품이 나왔을 때 A에서 만들었을 확률은? // A faulty item is found. Chance it came from A?
> {0.012|0.024} = {1|2}
# 독립과 종속
+ 하나가 일어나도 다른 하나의 확률이 그대로면 독립. P(A∩B) = P(A)P(B)로 확인해요. // Independent: one happening does not change the other. Check P(A∩B) = P(A)P(B).
+ 배반과 독립은 달라요. 배반이면 하나가 일어나면 다른 하나는 절대 안 일어나요. // Exclusive is not independent: if one happens, the other cannot.
? P(A) = 0.3, P(B) = 0.5, P(A∩B) = 0.15 일 때 독립일까요? // P(A) = 0.3, P(B) = 0.5, P(A∩B) = 0.15. Independent?
> 0.3 × 0.5 = 0.15
> 독립 // Yes
? 주사위에서 A: 짝수, B: 3 이하 일 때 독립일까요? // One die, A: even, B: at most 3. Independent?
> P(A∩B)는 2만 되므로 {1|6} // Only 2 is in both: {1|6}
> {1|2} × {1|2} = {1|4} 과 다르다 → 종속 // {1|2} × {1|2} = {1|4} differs → dependent
? A와 B가 독립, P(A) = 0.4, P(B) = 0.5 일 때 P(A∪B)는? // A, B independent with P(A) = 0.4, P(B) = 0.5. Find P(A∪B).
> P(A∩B): 0.4 × 0.5 = 0.2 // P(A∩B): 0.4 × 0.5 = 0.2
> 0.4 + 0.5 − 0.2 = 0.7
# 독립시행
+ 같은 일을 n번 되풀이할 때 r번 성공할 확률은 nCr p^r (1 − p)^(n − r) 이에요. // For r successes in n repeats: nCr p^r (1 − p)^(n − r).
+ nCr 은 "언제 성공했는가"를 고르는 방법의 수예요. // nCr counts which tries were the successes.
? 동전을 5번 던져 앞면이 2번 나올 확률은? // Toss a coin 5 times. Chance of exactly 2 heads?
> 5C2 → 10가지 // 5C2 → 10 ways
> 10 × ({1|2})^5 = {5|16}
? 주사위를 3번 던져 6이 꼭 한 번 나올 확률은? // Roll a die 3 times. Chance of exactly one 6?
> 3 × {1|6} × ({5|6})^2 = {25|72}
? 자유투 성공률이 {2|3} 인 선수가 4번 던져 3번 이상 넣을 확률은? // A player scores with chance {2|3}. Chance of at least 3 in 4 shots?
> 3번: 4 × ({2|3})^3 × {1|3} = {32|81} // Three: 4 × ({2|3})^3 × {1|3} = {32|81}
> 4번: ({2|3})^4 = {16|81} // Four: ({2|3})^4 = {16|81}
> {48|81} = {16|27}`;

  W.h3u3 = `
# 확률변수와 확률분포
+ 결과마다 수를 붙인 것이 확률변수예요. 확률을 모두 더하면 1! // A random variable puts a number on each outcome. The probabilities add to 1!
+ 연속확률변수는 넓이가 확률이에요. 한 점의 확률은 0이에요. // For a continuous one, area is probability, so a single point has probability 0.
? P(X = 1) = a, P(X = 2) = 2a, P(X = 3) = 3a 일 때 a는? // P(X = 1) = a, P(X = 2) = 2a, P(X = 3) = 3a. Find a.
@ bar; 1:a; 2:2a; 3:3a
> 6a = 1
> a = {1|6}
? 동전 2개를 던질 때 앞면의 수 X의 분포는? // Toss 2 coins. Give the distribution of the number of heads X.
@ tb; X,0,1,2/P,?,?,?
> 0, 1, 2 → {1|4}, {1|2}, {1|4}
? 0 ≤ x ≤ 2 에서 f(x) = kx 가 확률밀도함수일 때 k는? // f(x) = kx on 0 ≤ x ≤ 2 is a probability density. Find k.
@ rt; 2; 2k; 
> 삼각형의 넓이: {1|2} × 2 × 2k = 2k // Triangle area: {1|2} × 2 × 2k = 2k
> 2k = 1 → k = {1|2}
# 평균, 분산, 표준편차
+ E(X)는 (값 × 확률)의 합, V(X) = E(X^2) − (E(X))^2 이에요. // E(X) adds value × probability; V(X) = E(X²) − (E(X))².
+ E(aX + b) = aE(X) + b, V(aX + b) = a^2 V(X). 더한 b는 흩어짐을 바꾸지 않아요. // E(aX + b) = aE(X) + b, V(aX + b) = a² V(X). Adding b does not change the spread.
? X가 0, 1, 2일 확률이 0.2, 0.5, 0.3일 때 E(X)는? // X is 0, 1, 2 with chances 0.2, 0.5, 0.3. Find E(X).
> 0 × 0.2 + 1 × 0.5 + 2 × 0.3 = 1.1
? 위의 V(X)는? // Find V(X) for it.
> E(X^2): 0.5 + 4 × 0.3 = 1.7 // Mean of squares: 0.5 + 4 × 0.3 = 1.7
> 1.7 − 1.1^2 = 0.49
? E(X) = 5, V(X) = 4 일 때 Y = 3X − 2 의 평균과 표준편차는? // E(X) = 5, V(X) = 4. Find the mean and standard deviation of Y = 3X − 2.
> 평균 3 × 5 − 2 = 13 // Mean 3 × 5 − 2 = 13
> 표준편차 3 × 2 = 6 // Standard deviation 3 × 2 = 6
# 이항분포
+ 성공 확률 p인 일을 n번 독립으로 할 때 성공 횟수예요. B(n, p)로 써요. // It is the number of successes in n independent tries with chance p, written B(n, p).
+ 평균 np, 분산 np(1 − p). // Mean np, variance np(1 − p).
? 주사위를 180번 던질 때 6이 나오는 횟수의 평균은? // Roll a die 180 times. Find the mean number of 6s.
> 180 × {1|6} = 30
? 위의 표준편차는? // And its standard deviation?
> 180 × {1|6} × {5|6} = 25
> √(25) = 5
? 평균 12, 분산 3인 이항분포의 n과 p는? // A binomial distribution has mean 12 and variance 3. Find n and p.
> 1 − p = {3|12} = {1|4} // 1 − p is {3|12} = {1|4}
> p = {3|4}, n = 16
# 정규분포
+ 평균을 가운데로 좌우가 같은 종 모양이에요. 평균에서 표준편차의 1배 안에 약 68%, 2배 안에 약 95%가 있어요. // A bell, symmetric about the mean. About 68% lies within 1 standard deviation and 95% within 2.
+ z = {x − m|σ} 로 바꾸면 어떤 정규분포든 같은 표를 써요. // z = {x − m|σ} lets every normal distribution share one table.
? 평균 60, 표준편차 8일 때 76점의 z는? // Mean 60, standard deviation 8. Find z for 76.
> {76 − 60|8} = 2
? 평균 100, 표준편차 15일 때 85와 115 사이의 비율은 약? // Mean 100, standard deviation 15. About what share lies between 85 and 115?
@ gr; -3.5,3.5,-0.1,1.1; D-1,1|N; N
> z는 −1과 1 // z runs from −1 to 1
> 약 68% // About 68%
? 국어 80점(평균 70, 표준편차 10), 수학 75점(평균 60, 표준편차 12) 중 더 잘한 과목은? // Korean 80 (mean 70, sd 10) or maths 75 (mean 60, sd 12): which is the better result?
> 국어 {80 − 70|10} = 1,  수학 {75 − 60|12} = 1.25 // Korean {80 − 70|10} = 1, maths {75 − 60|12} = 1.25
> 수학 // Maths
# 표본평균
+ 표본평균의 평균은 m 그대로, 표준편차는 {σ|√(n)} 으로 작아져요. // The sample mean keeps the mean m, but its spread shrinks to {σ|√(n)}.
+ 표본을 4배로 늘려야 흩어짐이 절반이 돼요. // You need 4 times the sample to halve the spread.
? 모평균 50, 모표준편차 12, n = 36 일 때 표본평균의 표준편차는? // Mean 50, standard deviation 12, n = 36. Find the standard deviation of the sample mean.
> {12|√(36)} = 2
? 위에서 표본평균이 54 이상일 확률은? (z = 2 까지의 확률 0.4772) // Chance that the sample mean is at least 54? (0 to z = 2 has 0.4772)
> {54 − 50|2} = 2
> 0.5 − 0.4772 = 0.0228
? 표본평균의 표준편차를 3에서 1로 줄이려면 표본을 몇 배로? // To cut that spread from 3 to 1, how many times the sample?
> 3배 작게 → 3^2 = 9 // 3 times smaller → 3^2 = 9
> 9배 // 9 times
# 모평균의 추정
+ 표본평균 ± 1.96{σ|√(n)} 이 95% 신뢰구간이에요. // The 95% interval is sample mean ± 1.96{σ|√(n)}.
+ 신뢰도를 높이면 구간이 길어지고, 표본을 늘리면 짧아져요. // More confidence: longer interval. More data: shorter.
? 표본평균 70, σ = 10, n = 100 일 때 95% 신뢰구간은? // Sample mean 70, σ = 10, n = 100. Find the 95% interval.
@ nl; 67; 73; 1; c70
> 1.96 × {10|10} = 1.96
> 68.04 ≤ m ≤ 71.96
? 위 구간의 길이는? // How long is that interval?
> 2 × 1.96 = 3.92
? σ = 5 이고 95% 신뢰구간의 길이를 1.96 이하로 하려면 n은? // σ = 5 and the 95% interval should be at most 1.96 long. Find n.
> 2 × 1.96 × {5|√(n)} ≤ 1.96
> √(n) ≥ 10
> n은 100 이상 // n is at least 100`;

  W.h3u4 = `
# 수렴과 발산
+ n이 한없이 커질 때 한 값에 다가가면 수렴, 아니면 발산이에요. 왔다 갔다 하는 것(진동)도 발산이에요. // It converges if it settles towards one value; otherwise it diverges. Oscillating counts as diverging.
+ 먼저 몇 항을 적어 보면 감이 와요. // Write out a few terms to get a feel.
? {1|n} 은 수렴할까요? // Does {1|n} converge?
@ gr; 0,9,-0.2,1.3; p1,1; p2,0.5; p3,0.333; p4,0.25; p5,0.2; p6,0.167; p7,0.143; p8,0.125
> 1, 0.5, 0.33, 0.25 …
> 0으로 수렴 // It converges to 0
? (−1)^n 은? // And (−1)^n?
@ gr; 0,9,-1.6,1.6; p1,-1; p2,1; p3,-1; p4,1; p5,-1; p6,1; p7,-1; p8,1
> −1, 1, −1, 1 …
> 진동하므로 발산 // It oscillates, so it diverges
? 2n − 5 는? // And 2n − 5?
> −3, −1, 1, 3 …
> 끝없이 커지므로 발산 // It grows without limit, so it diverges
# 분수 꼴의 극한
+ 분모의 가장 높은 차수로 나누면 작은 항은 모두 0으로 가요. // Divide by the highest power in the bottom; the small terms all go to 0.
+ 차수가 같으면 최고차 계수의 비가 답이에요. // With equal degrees the answer is the ratio of leading coefficients.
? lim (n→∞) {4n − 1|2n + 5} 는? // Find lim (n→∞) {4n − 1|2n + 5}.
> 위는 4, 아래는 2로 간다 // The top goes to 4, the bottom to 2
> 2
? lim (n→∞) {(n + 1)(2n − 1)|3n^2} 은? // Find lim (n→∞) {(n + 1)(2n − 1)|3n^2}.
> 분자의 최고차항 2n^2 // The leading term on top is 2n^2
> {2|3}
? lim (n→∞) {an^2 + 5n|2n + 1} = b 일 때 a, b는? // lim (n→∞) {an^2 + 5n|2n + 1} = b. Find a and b.
> a가 0이 아니면 발산하므로 a = 0 // If a is not 0 it diverges, so a = 0
> b = {5|2}
# ∞ − ∞ 꼴
+ √ 가 있으면 유리화, 다항식이면 최고차항으로 묶어요. // With a root, rationalize; with a polynomial, take out the leading term.
+ ∞ − ∞ 를 0이라고 하면 안 돼요! // Never say ∞ − ∞ is 0!
? lim (n→∞) (√(n^2 + 2n) − n) 은? // Find lim (n→∞) (√(n^2 + 2n) − n).
> {2n|√(n^2 + 2n) + n}
> {2|1 + 1} = 1
? lim (n→∞) (n^2 − 5n) 은? // Find lim (n→∞) (n^2 − 5n).
> n^2(1 − {5|n})
> ∞
? lim (n→∞) √(n)(√(n + 1) − √(n)) 은? // Find lim (n→∞) √(n)(√(n + 1) − √(n)).
> {√(n)|√(n + 1) + √(n)}
> {1|1 + 1} = {1|2}
# 등비수열의 극한
+ −1 < r < 1 이면 0, r = 1 이면 1, 나머지는 발산해요. // −1 < r < 1: limit 0. r = 1: limit 1. Otherwise it diverges.
+ 분수이면 밑의 절댓값이 가장 큰 것으로 나눠요. // In a fraction, divide by the power with the largest base.
? lim (n→∞) ({2|3})^n 은? // Find lim (n→∞) ({2|3})^n.
> 0 < {2|3} < 1
> 0
? lim (n→∞) {3^n + 2^n|3^n − 1} 은? // Find lim (n→∞) {3^n + 2^n|3^n − 1}.
> 3^n 으로 나눈다 // Divide by 3^n
> {1 + 0|1 − 0} = 1
? 수열 (x − 2)^n 이 수렴하는 x의 범위는? // For which x does (x − 2)^n converge?
> −1 < x − 2 ≤ 1
> 1 < x ≤ 3
# 급수
+ 끝없이 더한 값은 "부분합의 극한"이에요. // An endless sum is the limit of its partial sums.
+ 급수가 수렴하면 일반항은 0으로 가요. 거꾸로는 아니에요. {1|n} 이 그 예예요. // If a series converges its terms go to 0, but not the reverse: {1|n} is the example.
? Σ {n|n + 1} 은 수렴할까요? // Does Σ {n|n + 1} converge?
> 일반항이 1로 간다. 0이 아니다 // The terms go to 1, not 0
> 발산 // It diverges
? Σ (n=1 → ∞) {1|n(n + 1)} 은? // Find Σ (n=1 → ∞) {1|n(n + 1)}.
> 부분합: 1 − {1|n + 1} // Partial sum: 1 − {1|n + 1}
> 1
? Σ (a의 제n항 − 3)이 수렴할 때 a의 제n항의 극한은? // If Σ (aₙ − 3) converges, what is the limit of aₙ?
> 일반항 aₙ − 3 → 0 // The term aₙ − 3 → 0
> 3
# 등비급수
+ −1 < r < 1 일 때만 합이 있고, 그 값은 {a|1 − r} 예요. // Only for −1 < r < 1 is there a sum: {a|1 − r}.
+ 정사각형을 절반씩 칠해 가면 {1|2} + {1|4} + … = 1 이 보여요. // Shading a square half by half shows {1|2} + {1|4} + … = 1.
? 1 + {1|3} + {1|9} + … 는? // Find 1 + {1|3} + {1|9} + ….
> {1|1 − 1/3} // {1|1 − 1/3}
> {3|2}
? 공을 10 m에서 떨어뜨리면 매번 절반 높이로 튑니다. 움직인 거리는 모두? // A ball dropped from 10 m bounces to half its height each time. Total distance?
> 10 + 2(5 + 2.5 + …)
> 10 + 2 × 10 = 30 (m)
? Σ ({x|2})^n 이 수렴하는 x의 범위는? // For which x does Σ ({x|2})^n converge?
> −1 < {x|2} < 1
> −2 < x < 2`;

  W.h3u5 = `
# e와 자연로그
+ (1 + {1|n})^n 이 다가가는 수가 e ≈ 2.718 이에요. 이자를 쉬지 않고 붙이면 나와요. // (1 + {1|n})^n approaches e ≈ 2.718, the number from interest added non-stop.
+ x → 0 일 때 {e^x − 1|x} 과 {ln(1 + x)|x} 는 1로 가요. // As x → 0, both {e^x − 1|x} and {ln(1 + x)|x} go to 1.
? lim (x→0) (1 + 2x)^(1/x) 은? // Find lim (x→0) (1 + 2x)^(1/x).
> (1 + 2x)의 {1|2x} 제곱이 e // (1 + 2x) to the power {1|2x} gives e
> e^2
? lim (x→0) {e^(3x) − 1|x} 은? // Find lim (x→0) {e^(3x) − 1|x}.
> 3 × {e^(3x) − 1|3x}
> 3
? ln e^5 과 e^(ln 7) 의 값은? // Find ln e^5 and e^(ln 7).
> 서로 되돌리는 함수 // They undo each other
> 5, 7
# 기본 미분 공식
+ (e^x)′ = e^x, (ln x)′ = {1|x}, (sin x)′ = cos x, (cos x)′ = −sin x. // (e^x)′ = e^x, (ln x)′ = {1|x}, (sin x)′ = cos x, (cos x)′ = −sin x.
+ e^x 는 높이와 기울기가 같은 유일한 모양이라 특별해요. // e^x is special: its slope equals its height everywhere.
? y = 3e^x − 2 ln x 를 미분하세요. // Differentiate y = 3e^x − 2 ln x.
> y′ = 3e^x − {2|x}
? y = x sin x 를 미분하세요. // Differentiate y = x sin x.
> y′ = sin x + x cos x
? y = e^x 의 x = 0 에서의 접선은? // Find the tangent to y = e^x at x = 0.
@ gr; -3,3,-1,6; E2.718; P1,1; p0,1
> 점 (0, 1), 기울기 1 // Point (0, 1), slope 1
> y = x + 1
# 몫의 미분
+ ({f|g})′ = {f′g − fg′|g^2}. 분자는 빼기라 순서가 중요해요. // ({f|g})′ = {f′g − fg′|g^2}. The top is a difference, so the order matters.
+ (tan x)′ = {1|cos^2 x} 도 여기서 나와요. // (tan x)′ = {1|cos² x} comes from it.
? y = {x|x + 1} 를 미분하세요. // Differentiate y = {x|x + 1}.
> {1(x + 1) − x|(x + 1)^2}
> {1|(x + 1)^2}
? y = {e^x|x} 를 미분하세요. // Differentiate y = {e^x|x}.
> {xe^x − e^x|x^2}
> {e^x(x − 1)|x^2}
? y = {1|x^2 + 1} 의 x = 1 에서의 미분계수는? // For y = {1|x^2 + 1}, find the derivative at x = 1.
> y′ = −{2x|(x^2 + 1)^2}
> −{2|4} = −{1|2}
# 합성함수의 미분
+ 겉을 미분하고(안은 그대로) 속을 미분해 곱해요. 양파 껍질처럼요. // Differentiate the outside (leave the inside), then multiply by the derivative of the inside, like peeling an onion.
+ 속의 미분을 빠뜨리는 것이 가장 흔한 실수예요. // Forgetting the inside derivative is the most common slip.
? y = (2x + 1)^5 을 미분하세요. // Differentiate y = (2x + 1)^5.
> 5(2x + 1)^4 × 2
> 10(2x + 1)^4
? y = e^(−x^2) 을 미분하세요. // Differentiate y = e^(−x^2).
> e^(−x^2) × (−2x)
> −2xe^(−x^2)
? y = ln(cos x) 를 미분하세요. // Differentiate y = ln(cos x).
> {1|cos x} × (−sin x)
> −tan x
# 여러 가지 미분법
+ 매개변수: {dy|dx} = {y′(t)|x′(t)}. 음함수: y를 미분할 때 y′ 을 붙여요. // Parametric: {dy|dx} = {y′(t)|x′(t)}. Implicit: attach y′ when differentiating y.
+ 역함수의 기울기는 원래 기울기의 역수예요. // The slope of an inverse is the reciprocal of the original slope.
? x = t + 1, y = t^2 일 때 t = 3 에서 {dy|dx} 는? // x = t + 1, y = t^2. Find {dy|dx} at t = 3.
> {2t|1} = 2t
> 6
? x^2 + y^2 = 10 위의 점 (1, 3)에서 접선의 기울기는? // Find the slope of x^2 + y^2 = 10 at (1, 3).
@ gr; -5,5,-5,5; O0,0,3.162,3.162; P-0.333,3.333; p1,3
> 2x + 2yy′ = 0 → y′ = −{x|y}
> −{1|3}
? f(2) = 5, f′(2) = 4 일 때 역함수의 x = 5 에서의 미분계수는? // f(2) = 5 and f′(2) = 4. Find the derivative of the inverse at 5.
> 기울기의 역수 // The reciprocal slope
> {1|4}
# 이계도함수와 변곡점
+ f″ > 0 이면 아래로 볼록(∪), f″ < 0 이면 위로 볼록(∩)이에요. // f″ > 0: concave up (∪). f″ < 0: concave down (∩).
+ 볼록한 방향이 바뀌는 점이 변곡점. f″ = 0 만으로는 부족하고 부호가 바뀌어야 해요. // An inflection point is where the bending switches. f″ = 0 is not enough: its sign must change.
? f(x) = x^3 − 6x^2 의 변곡점은? // Find the inflection point of f(x) = x^3 − 6x^2.
@ gr; -2,7,-36,8; P1,-6,0,0; p2,-16
> f″(x) = 6x − 12 = 0 → x = 2
> (2, −16)
? f(x) = x^4 은 x = 0 에서 변곡점일까요? // Does f(x) = x^4 have an inflection point at 0?
> f″(x) = 12x^2 은 양쪽에서 양수 // f″(x) = 12x^2 is positive on both sides
> 아니다 // No
? f(x) = xe^(−x) 의 극값을 f″ 으로 판단하세요. // Use f″ to classify the extremum of f(x) = xe^(−x).
> f′(x) = (1 − x)e^(−x) → x = 1
> f″(x) = (x − 2)e^(−x), x = 1 에서 음수 // f″(x) = (x − 2)e^(−x) is negative at 1
> 극댓값 {1|e} // Local maximum {1|e}`;

  W.h3u6 = `
# 기본 적분 공식
+ 미분 공식을 거꾸로 읽어요. 지수가 −1이면 ln∣x∣ 가 나와요. // Read the derivative rules backwards. The power −1 gives ln∣x∣.
+ 답을 미분해서 처음으로 돌아오는지 늘 확인할 수 있어요. // You can always check by differentiating your answer.
? ∫ (e^x + {3|x}) dx 는? // Find ∫ (e^x + {3|x}) dx.
> e^x + 3 ln∣x∣ + C
? ∫[0, π] sin x dx 는? // Find ∫[0, π] sin x dx.
@ gr; 0,3.3,-0.3,1.3; D0,3.1416|S1; S1
> [−cos x]⟨0, π⟩
> 1 + 1 = 2
? ∫[1, 4] √(x) dx 는? // Find ∫[1, 4] √(x) dx.
> [{2|3}x^(3/2)]⟨1, 4⟩
> {2|3}(8 − 1) = {14|3}
# 치환적분
+ 속과 "속의 미분"이 함께 보이면 속을 t로 놓아요. // When you see an inside and its derivative together, call the inside t.
+ 정적분이면 위아래 끝도 t의 값으로 바꿔요. // In a definite integral change the limits to t-values too.
? ∫ (3x + 2)^4 dx 는? // Find ∫ (3x + 2)^4 dx.
> t = 3x + 2, dt = 3 dx
> {(3x + 2)^5|15} + C
? ∫[0, 2] {2x|x^2 + 1} dx 는? // Find ∫[0, 2] {2x|x^2 + 1} dx.
> t = x^2 + 1, 구간은 1부터 5 // t = x² + 1, limits 1 to 5
> ln 5
? ∫[0, π/2] sin^2 x cos x dx 는? // Find ∫[0, π/2] sin² x cos x dx.
> t = sin x, 구간은 0부터 1 // t = sin x, limits 0 to 1
> ∫[0, 1] t^2 dt = {1|3}
# 부분적분
+ 곱의 미분을 거꾸로 쓴 것이에요. 미분하면 간단해지는 쪽을 u로 놓아요. (로그 → 다항 → 삼각 → 지수) // It is the product rule backwards. Let u be the part that gets simpler: log → polynomial → trig → exponential.
+ ln x 만 있으면 1 × ln x 로 봐요. // For ln x alone, think 1 × ln x.
? ∫ x cos x dx 는? // Find ∫ x cos x dx.
> u = x, v′ = cos x
> x sin x − ∫ sin x dx
> x sin x + cos x + C
? ∫[1, e] ln x dx 는? // Find ∫[1, e] ln x dx.
> [x ln x − x]⟨1, e⟩
> (e − e) − (0 − 1) = 1
? ∫[0, 1] xe^(2x) dx 는? // Find ∫[0, 1] xe^(2x) dx.
> [{1|2}xe^(2x)]⟨0, 1⟩ − {1|2}∫[0, 1] e^(2x) dx
> {e^2|2} − {e^2 − 1|4} = {e^2 + 1|4}
# 정적분과 급수
+ 가는 직사각형의 넓이를 끝없이 더한 것이 정적분이에요. // A definite integral is endless thin rectangles added up.
+ {k|n} 을 x로, {1|n} 을 dx로 바꿔 읽어요. // Read {k|n} as x and {1|n} as dx.
? lim (n→∞) Σ (k=1 → n) {1|n}({k|n})^2 은? // Find lim (n→∞) Σ (k=1 → n) {1|n}({k|n})^2.
@ gr; -0.1,1.15,-0.1,1.2; D0,1|P1,0,0; P1,0,0
> ∫[0, 1] x^2 dx = {1|3}
? lim (n→∞) Σ (k=1 → n) {2|n}(1 + {2k|n}) 은? // Find lim (n→∞) Σ (k=1 → n) {2|n}(1 + {2k|n}).
> x = 1 + {2k|n} : 1부터 3까지 // x = 1 + {2k|n} runs from 1 to 3
> ∫[1, 3] x dx = 4
? lim (n→∞) {1|n}(e^(1/n) + e^(2/n) + … + e^(n/n)) 은? // Find lim (n→∞) {1|n}(e^(1/n) + e^(2/n) + … + e^(n/n)).
> ∫[0, 1] e^x dx = e − 1
# 넓이와 부피
+ 부피는 단면의 넓이를 쌓은 것: V = ∫[a, b] S(x) dx. 식빵 조각을 떠올려요. // Volume stacks cross-sections: V = ∫[a, b] S(x) dx, like slices of bread.
+ 넓이는 위에서 아래를 빼서 적분해요. // For area integrate upper minus lower.
? y = e^x, x = 0, x = 1, x축으로 둘러싸인 넓이는? // Find the area under y = e^x from x = 0 to x = 1.
@ gr; -1.5,2,-0.5,5; D0,1|E2.718; E2.718
> ∫[0, 1] e^x dx = e − 1
? 높이 x에서 단면이 한 변 x인 정사각형인 입체의 0 ≤ x ≤ 3 까지의 부피는? // At height x the slice is a square of side x. Find the volume for 0 ≤ x ≤ 3.
> ∫[0, 3] x^2 dx = 9
? 깊이 x cm일 때 물의 겉넓이가 2x + 1 (cm²)인 그릇에 물을 4 cm 부으면? // The water surface at depth x cm is 2x + 1 (cm²). How much water fills 4 cm?
> ∫[0, 4] (2x + 1) dx = 20
> 20 cm³`;

  W.h3u7 = `
# 포물선
+ 초점까지의 거리와 준선까지의 거리가 같은 점들이에요. y^2 = 4px 의 초점은 (p, 0). // Points equally far from the focus and the directrix. y^2 = 4px has focus (p, 0).
+ 위성 안테나가 이 모양이에요. 들어온 신호가 초점에 모여요. // Satellite dishes use it: signals gather at the focus.
? y^2 = 8x 의 초점과 준선은? // Find the focus and directrix of y^2 = 8x.
> 4p = 8 → p = 2
> 초점 (2, 0), 준선 x = −2 // Focus (2, 0), directrix x = −2
? x^2 = −4y 의 초점은? // Find the focus of x^2 = −4y.
@ gr; -5,5,-6,2; P-0.25,0,0; p0,-1,F
> 4p = −4 → p = −1
> (0, −1)
? y^2 = 8x 위의 점 P의 x좌표가 5일 때 초점까지의 거리는? // P on y^2 = 8x has x = 5. How far is it from the focus?
> 준선까지의 거리와 같다: 5 + 2 = 7 // Same as to the directrix: 5 + 2 = 7
# 타원
+ 두 초점까지의 거리의 합이 일정한 점들이에요. 실과 압정 두 개로 그릴 수 있어요. // Points whose distances to two foci add to a constant. Draw it with string and two pins.
+ {x^2|a^2} + {y^2|b^2} = 1, a > b 이면 c^2 = a^2 − b^2, 거리의 합은 2a예요. // For {x^2|a^2} + {y^2|b^2} = 1 with a > b: c^2 = a^2 − b^2 and the sum is 2a.
? {x^2|100} + {y^2|36} = 1 의 초점은? // Find the foci of {x^2|100} + {y^2|36} = 1.
@ gr; -11,11,-7,7; O0,0,10,6; p8,0,F; p-8,0,F′
> 100 − 36 = 64
> (8, 0), (−8, 0)
? 초점이 (3, 0), (−3, 0)이고 거리의 합이 10인 타원은? // Foci (3, 0), (−3, 0) and distance sum 10?
> a = 5,  b^2 = 25 − 9 = 16 // a = 5, and b² is 25 − 9 = 16
> {x^2|25} + {y^2|16} = 1
? 위 타원 위의 점 P에서 한 초점까지 거리가 4일 때 다른 초점까지는? // P on that ellipse is 4 from one focus. How far from the other?
> 10 − 4 = 6
# 쌍곡선
+ 두 초점까지의 거리의 차가 일정한 점들이에요. // Points whose distances to two foci differ by a constant.
+ {x^2|a^2} − {y^2|b^2} = 1 이면 c^2 = a^2 + b^2, 점근선은 y = ±{b|a}x 예요. // For {x^2|a^2} − {y^2|b^2} = 1: c^2 = a^2 + b^2, asymptotes y = ±{b|a}x.
? {x^2|9} − {y^2|16} = 1 의 초점은? // Find the foci of {x^2|9} − {y^2|16} = 1.
> 9 + 16 = 25
> (5, 0), (−5, 0)
? 위 쌍곡선의 점근선은? // Find its asymptotes.
> y = ±{4|3}x
? 초점이 (√(5), 0), (−√(5), 0)이고 거리의 차가 4인 쌍곡선은? // Foci (√(5), 0), (−√(5), 0) and distance difference 4?
> a = 2,  b^2 = 5 − 4 = 1 // a = 2, and b² is 5 − 4 = 1
> {x^2|4} − y^2 = 1
# 접선
+ 접점 (x₁, y₁)을 알면 x^2 을 x₁x 로, y^2 을 y₁y 로 하나씩 바꿔요. // Knowing the contact point (x₁, y₁), change x^2 to x₁x and y^2 to y₁y.
+ 포물선 y^2 = 4px 에서는 y₁y = 2p(x + x₁) 이에요. // For the parabola y^2 = 4px it is y₁y = 2p(x + x₁).
? {x^2|8} + {y^2|2} = 1 위의 점 (2, 1)에서의 접선은? // Find the tangent to {x^2|8} + {y^2|2} = 1 at (2, 1).
@ gr; -5,5,-3,3; O0,0,2.828,1.414; P-0.5,2; p2,1
> {2x|8} + {y|2} = 1
> x + 2y = 4
? y^2 = 4x 위의 점 (1, 2)에서의 접선은? // Find the tangent to y^2 = 4x at (1, 2).
> 2y = 2(x + 1)
> y = x + 1
? x^2 − y^2 = 3 위의 점 (2, 1)에서의 접선은? // Find the tangent to x^2 − y^2 = 3 at (2, 1).
> 2x − y = 3
> y = 2x − 3
# 평행이동
+ x 대신 x − m, y 대신 y − n 을 넣어요. 초점도 꼭짓점도 똑같이 옮겨져요. // Replace x by x − m and y by y − n. Foci and vertices move the same way.
+ 펼친 식은 x끼리 y끼리 완전제곱식으로 묶어요. // For expanded equations, complete the squares.
? {(x − 1)^2|25} + {(y + 2)^2|9} = 1 의 중심과 초점은? // Find the centre and foci of {(x − 1)^2|25} + {(y + 2)^2|9} = 1.
@ gr; -5,7,-6,2; O1,-2,5,3; p1,-2; p5,-2,F; p-3,-2,F′
> 중심 (1, −2), 25 − 9 = 16 → 옆으로 4 // Centre (1, −2), 25 − 9 = 16 → 4 sideways
> (5, −2), (−3, −2)
? (y − 3)^2 = 4(x + 1) 의 초점은? // Find the focus of (y − 3)^2 = 4(x + 1).
> y^2 = 4x 의 초점 (1, 0)을 옮긴다 // Move the focus (1, 0) of y² = 4x
> (0, 3)
? x^2 + 4y^2 − 2x + 16y + 13 = 0 은 어떤 곡선? // What curve is x^2 + 4y^2 − 2x + 16y + 13 = 0?
> (x − 1)^2 + 4(y + 2)^2 = 4
> {(x − 1)^2|4} + (y + 2)^2 = 1
> 중심 (1, −2)인 타원 // An ellipse with centre (1, −2)`;

  W.h3u8 = `
# 평면의 결정
+ 한 직선 위에 있지 않은 세 점이면 평면이 하나로 정해져요. 세 다리 의자가 흔들리지 않는 까닭이에요. // Three points not on one line fix a plane. That is why a three-legged stool never wobbles.
+ 직선과 그 밖의 한 점, 만나는 두 직선, 평행한 두 직선으로도 정해져요. // So do a line and a point off it, two crossing lines, or two parallel lines.
? 한 평면 위에 있지 않은 4개의 점으로 정해지는 평면의 개수는? // 4 points are not in one plane, and no 3 on a line. How many planes?
@ so; pyr
> 3개씩 고르기: 4C3 → 4개 // Choose 3 each time: 4C3 → 4
? 꼬인 위치의 두 직선은 평면을 정할까요? // Do two skew lines fix a plane?
> 만나지도 평행하지도 않다 // They neither meet nor are parallel
> 한 평면에 담을 수 없다 // No plane holds both
? 정육면체에서 한 모서리와 꼬인 위치인 모서리는 몇 개? // In a cube, how many edges are skew to a given edge?
@ so; box
> 평행 3개, 만나는 것 4개 // 3 are parallel and 4 meet it
> 12 − 1 − 3 − 4 = 4
# 직선과 평면의 수직
+ 평면 위의 만나는 두 직선과 수직이면 그 평면의 모든 직선과 수직이에요. // Perpendicular to two crossing lines of a plane means perpendicular to every line in it.
+ 깃대가 바로 섰는지 두 방향에서 재면 되는 까닭이에요. // So checking a flagpole from two directions is enough.
? 한 직선이 평면 위의 평행한 두 직선과 수직이면 평면과 수직일까요? // A line is perpendicular to two parallel lines of a plane. Is it perpendicular to the plane?
> 만나는 두 직선이어야 한다 // The two lines must cross
> 꼭 그렇지는 않다 // Not necessarily
? 정육면체 ABCD-EFGH에서 AE는 AC와 수직일까요? // In a cube ABCD-EFGH, is AE perpendicular to AC?
> AE는 AB, AD와 수직 → 평면 ABCD와 수직 // AE ⟂ AB and AD → AE ⟂ plane ABCD
> AC는 그 평면 위에 있으므로 수직 // AC lies in it, so yes
? 한 모서리 2인 정육면체에서 AE = 2, AC = 2√(2) 일 때 CE는? // In a cube of edge 2, AE = 2 and AC = 2√(2). Find CE.
@ rt; 2√(2); 2; ?
> 4 + 8 = 12
> 2√(3)
# 삼수선의 정리
+ 공중의 점 P, 바닥의 발 O, 직선 위의 발 H. PO ⟂ 평면, OH ⟂ l 이면 PH ⟂ l 이에요. // P in the air, foot O on the floor, H on the line. If PO ⟂ plane and OH ⟂ l, then PH ⟂ l.
+ 직각삼각형 POH를 찾는 것이 핵심이에요. // The key is to find the right triangle POH.
? PO = 5, OH = 12 일 때 PH는? // PO = 5 and OH = 12. Find PH.
@ rt; 12; 5; ?
> 25 + 144 = 169
> 13
? PH = 10, OH = 6 일 때 P에서 평면까지의 거리는? // PH = 10 and OH = 6. How far is P from the plane?
> 100 − 36 = 64
> 8
? PO = 4, OH = 3 이고 l 위의 점 A가 AH = 12 일 때 PA는? // PO = 4, OH = 3, and A on l has AH = 12. Find PA.
> PH: 16 + 9 = 25 → 5 // PH: 16 + 9 = 25 → 5
> PH ⟂ l 이므로 25 + 144 = 169 // PH ⟂ l, so 25 + 144 = 169
> 13
# 이면각과 정사영
+ 두 평면의 각은 교선에 수직인 두 선분 사이의 각이에요. 책을 펼친 각도예요. // The angle between planes is measured between lines perpendicular to the fold, like an open book.
+ 그림자의 넓이 = 원래 넓이 × cos θ // Shadow area = original area × cos θ
? 넓이 20인 도형이 바닥과 60°를 이룰 때 바로 위에서 비춘 그림자의 넓이는? // A shape of area 20 is tilted 60° to the floor. Find its shadow from straight above.
> 20 × {1|2} = 10
? 길이 10인 선분이 평면과 30°를 이룰 때 정사영의 길이는? // A segment of length 10 makes 30° with a plane. How long is its projection?
@ rt; ?; ; 10; 30°
> 10 × {√(3)|2} = 5√(3)
? 정사면체의 옆면과 밑면이 이루는 각의 cos은? // Find cos of the angle between a side and the base of a regular tetrahedron.
> 세 옆면의 그림자가 밑면을 꼭 채운다 // The three side shadows exactly fill the base
> 그림자 하나는 밑면의 {1|3} // Each shadow is {1|3} of the base
> {1|3}
# 공간좌표
+ z(높이)가 하나 더 생길 뿐, 거리와 내분점 공식은 평면과 같아요. // There is just one more number z; the distance and division formulas are the same.
+ xy평면에 대한 대칭은 z의 부호만 바꿔요. // Reflection in the xy-plane changes only the sign of z.
? 두 점 (0, 0, 0), (2, 3, 6) 사이의 거리는? // Find the distance between (0, 0, 0) and (2, 3, 6).
@ so; box; 2; 3; 6
> 4 + 9 + 36 = 49
> 7
? (1, −2, 5)를 yz평면에 대해 대칭이동하면? // Reflect (1, −2, 5) in the yz-plane.
> x의 부호만 바꾼다 // Change only the sign of x
> (−1, −2, 5)
? A(1, 0, 2), B(4, 6, −1)을 1 : 2로 내분하는 점은? // Divide A(1, 0, 2), B(4, 6, −1) in the ratio 1 : 2.
> {4 + 2|3} = 2,  {6 + 0|3} = 2,  {−1 + 4|3} = 1
> (2, 2, 1)
# 구의 방정식
+ 중심에서 같은 거리에 있는 점들: (x − a)^2 + (y − b)^2 + (z − c)^2 = r^2 // Points equally far from the centre: (x − a)^2 + (y − b)^2 + (z − c)^2 = r^2
+ 평면으로 자르면 원이 나오고, 반지름은 피타고라스로 구해요. // A plane cuts it in a circle; find its radius with Pythagoras.
? 중심 (1, 2, −1), 반지름 3인 구의 방정식은? // Centre (1, 2, −1), radius 3?
@ so; sph; 3
> (x − 1)^2 + (y − 2)^2 + (z + 1)^2 = 9
? x^2 + y^2 + z^2 − 4x + 2z = 4 의 반지름은? // Find the radius of x^2 + y^2 + z^2 − 4x + 2z = 4.
> (x − 2)^2 + y^2 + (z + 1)^2 = 4 + 4 + 1 // (x − 2)² + y² + (z + 1)² equals 4 + 4 + 1 = 9
> 3
? 중심에서 거리 3인 평면으로 반지름 5인 구를 자른 원의 넓이는? // A plane 3 from the centre cuts a sphere of radius 5. Find the area of the circle.
@ ci; ch; 5; 3
> 25 − 9 = 16
> 16π`;

  W.h3u9 = `
# 벡터의 뜻
+ 크기와 방향이 함께 있는 양이에요. 바람, 힘, 이동이 그래요. // A vector has size and direction, like wind, force or a move.
+ 시작점이 달라도 크기와 방향이 같으면 같은 벡터예요. // Vectors with the same size and direction are equal, wherever they start.
? 그림의 두 화살표는 같은 벡터일까요? // Are the two arrows the same vector?
@ ve; -1,8,-1,5; 1,1,3,3,a; 4,1,6,3,b
> 둘 다 오른쪽 2, 위 2 // Both go 2 right and 2 up
> 같다 // Yes
? 평행사변형 ABCD에서 AB와 같은 벡터는? // In parallelogram ABCD, which vector equals AB?
@ qd; par
> 방향까지 같은 것 // It must have the same direction
> DC (CD가 아니다) // DC (not CD)
? 한 변이 1인 정사각형 ABCD에서 벡터 AC의 크기는? // In a unit square ABCD, find the size of vector AC.
> √(1 + 1) = √(2)
# 덧셈, 뺄셈, 실수배
+ 이어 붙이면 덧셈: AB + BC = AC. 가운데 문자가 사라져요. // Join tip to tail to add: AB + BC = AC. The middle letter vanishes.
+ AB = OB − OA. "도착 − 출발"로 외워요. // AB = OB − OA: finish minus start.
? AB + BC + CD 는? // Simplify AB + BC + CD.
> AC + CD = AD
? AB − AC 는? // Simplify AB − AC.
> AB + CA = CA + AB
> CB
? M이 AB의 중점일 때 OM을 OA, OB로 나타내면? // M is the midpoint of AB. Write OM with OA and OB.
> OA + {1|2}(OB − OA)
> {OA + OB|2}
# 성분과 크기
+ 가로로 얼마, 세로로 얼마를 적은 것이 성분이에요. 크기는 피타고라스로 구해요. // Components say how far across and up. The size comes from Pythagoras.
+ 크기로 나누면 길이가 1인 단위벡터가 돼요. // Divide by the size to get a unit vector.
? a = (6, −8) 의 크기는? // Find the size of a = (6, −8).
> 36 + 64 = 100
> 10
? a = (1, 3), b = (2, −1) 일 때 3a + 2b 는? // a = (1, 3), b = (2, −1). Find 3a + 2b.
> (3, 9) + (4, −2)
> (7, 7)
? a = (3, 4)와 방향이 같은 단위벡터는? // Find the unit vector in the direction of (3, 4).
@ ve; -1,5,-1,5; 0,0,3,4,a
> 크기 5로 나눈다 // Divide by the size 5
> ({3|5}, {4|5})
# 평행한 벡터
+ b = ka 이면 평행해요. k > 0 이면 같은 방향, k < 0 이면 반대 방향이에요. // b = ka means parallel: same direction for k > 0, opposite for k < 0.
+ 세 점이 한 직선 위에 있는지도 AB와 AC가 평행한지로 알아요. // Three points are in line when AB and AC are parallel.
? (2, 3)과 (k, 9)가 평행할 때 k는? // (2, 3) and (k, 9) are parallel. Find k.
> 9 = 3 × 3
> k = 6
? A(1, 1), B(3, 4), C(7, 10)은 한 직선 위에 있을까요? // Are A(1, 1), B(3, 4), C(7, 10) in line?
> AB = (2, 3), AC = (6, 9) // AB is (2, 3) and AC is (6, 9)
> AC는 AB의 3배 → 그렇다 // AC is 3 times AB → yes
? (4, −6)과 방향이 반대이고 크기가 절반인 벡터는? // Find the vector opposite to (4, −6) with half its size.
> −{1|2}(4, −6)
> (−2, 3)
# 내적
+ a·b = ∣a∣∣b∣cos θ = a₁b₁ + a₂b₂. 결과는 벡터가 아니라 수예요. // a·b = ∣a∣∣b∣cos θ = a₁b₁ + a₂b₂. The result is a number, not a vector.
+ 내적이 0이면 수직이에요. // Dot product 0 means perpendicular.
? a = (2, 5), b = (−1, 3) 일 때 a·b 는? // a = (2, 5), b = (−1, 3). Find a·b.
> 2 × (−1) + 5 × 3 = 13
? ∣a∣ = 4, ∣b∣ = 3, 사이의 각이 60°일 때 a·b 는? // ∣a∣ = 4, ∣b∣ = 3 with 60° between. Find a·b.
> 4 × 3 × {1|2} = 6
? 위에서 ∣a + b∣ 는? // For those, find ∣a + b∣.
> 제곱하면 16 + 2 × 6 + 9 = 37 // Its square is 16 + 2 × 6 + 9 = 37
> √(37)
# 직선과 원의 벡터 표현
+ 직선은 한 점과 방향벡터로: p = a + tu. t를 바꾸면 점이 직선을 따라 움직여요. // A line is a point and a direction: p = a + tu. As t changes, the point slides along.
+ 원은 ∣p − c∣ = r, 곧 "중심에서 거리가 r"이에요. // A circle is ∣p − c∣ = r: distance r from the centre.
? 점 (1, 2)를 지나고 방향벡터가 (3, −1)인 직선은? // Line through (1, 2) with direction (3, −1)?
> {x − 1|3} = {y − 2|−1}
? 점 (2, 1)을 지나고 법선벡터가 (3, 4)인 직선은? // Line through (2, 1) with normal (3, 4)?
@ gr; -3,6,-2,5; P-0.75,2.5; G2,1,3.5,3; p2,1
> 3(x − 2) + 4(y − 1) = 0
> 3x + 4y = 10
? ∣p − c∣ = 2, c = (3, 1) 이 나타내는 도형은? // What does ∣p − c∣ = 2 with c = (3, 1) describe?
> (x − 3)^2 + (y − 1)^2 = 4
> 중심 (3, 1), 반지름 2인 원 // A circle with centre (3, 1) and radius 2`;
})(typeof window !== 'undefined' ? window : globalThis);
