/* AP Statistics 단원. 형식은 more-lib.js 첫머리 */
(function (G) {
  const W = G.MS.moreText;

  W.st1 = `
# 모집단과 표본
+ 모집단은 알고 싶은 전체, 표본은 실제로 조사한 일부예요. // The population is everyone you want to know about; the sample is the part you actually ask.
+ 모집단의 수는 모수(p, μ), 표본에서 구한 수는 통계량(p̂, x̄)이에요. 모수는 고정, 통계량은 뽑을 때마다 달라져요. // A number about the population is a parameter (p, μ); from a sample it is a statistic (p̂, x̄). Parameters stay fixed; statistics vary.
? 학생 1200명 중 80명에게 물었습니다. 모집단과 표본은? // 80 of 1200 students are asked. Name the population and the sample.
> 모집단: 1200명 전체 // Population: all 1200
> 표본: 물어본 80명 // Sample: the 80 asked
? 위의 80명 중 52명이 아침을 먹었습니다. 표본비율은? // 52 of those 80 ate breakfast. Find the sample proportion.
> {52|80} = 0.65
? "전국 고등학생의 평균 키 170 cm"와 "우리가 잰 50명의 평균 168 cm" 중 통계량은? // Which is the statistic: “the national mean height, 170 cm” or “the mean of the 50 we measured, 168 cm”?
> 표본에서 구한 수 // The one from the sample
> 168 cm
# 무작위로 뽑는 네 가지 방법
+ 단순(제비뽑기), 층화(집단마다 몇 명씩), 군집(몇 집단을 통째로), 계통(몇 번째마다). // Simple (a draw), stratified (some from every group), cluster (whole groups), systematic (every k-th).
+ 층화는 "모든 집단에서 조금씩", 군집은 "몇 집단에서 모두"예요. // Stratified: some from all groups. Cluster: all from some groups.
? 학년마다 20명씩 무작위로 뽑으면? // Pick 20 at random from each grade. Which method?
> 모든 학년에서 조금씩 // Some from every grade
> 층화추출 // Stratified
? 30개 반 중 4개 반을 무작위로 골라 모두 조사하면? // Choose 4 of 30 classes at random and ask everyone in them. Which method?
> 고른 집단은 통째로 // Whole groups
> 군집추출 // Cluster
? 명단 600명에서 30명을 계통추출하려면 몇 번째마다? // Take a systematic sample of 30 from a list of 600. Every how many?
@ do; 40; 2
> 600 ÷ 30 = 20
> 처음 20명 중 하나를 무작위로 고르고 20번째마다 // Start at random in the first 20, then every 20th
# 편향
+ 한쪽으로 쏠리게 만드는 방법의 잘못이에요. 표본을 크게 해도 없어지지 않아요! // A fault in the method that pushes results one way. A bigger sample does not cure it!
+ 자발적 응답, 편한 대로 뽑기, 빠진 사람들, 무응답, 유도하는 질문을 조심해요. // Watch for volunteers, convenience samples, missed groups, non-response and leading questions.
? 방송에서 "전화 주세요"로 받은 의견 5000개는 믿을 만할까요? // A show gets 5000 opinions by “call us”. Can we trust them?
> 의견이 강한 사람만 전화한다 // Only people with strong feelings call
> 자발적 응답 편향, 많아도 소용없다 // Voluntary response bias; the large number does not help
? 도서관 앞에서만 "하루 독서 시간"을 물으면 어느 쪽으로 치우칠까요? // Ask about daily reading only outside a library. Which way is it biased?
> 책을 좋아하는 사람이 많다 // Many there love books
> 실제보다 길게 나온다 // Too long
? "건강에 해로운 탄산음료를 줄여야 할까요?"의 문제는? // What is wrong with “Should people cut down on harmful fizzy drinks?”
> "해로운"이 답을 이끈다 // “Harmful” pushes the answer
> 유도하는 질문 (응답 편향) // A leading question (response bias)
# 좋은 실험의 조건
+ 비교할 집단, 무작위 배정, 충분한 인원(반복), 조건 통제. 네 가지예요. // Four things: a group to compare with, random assignment, enough subjects, and control of other conditions.
+ 누가 진짜 약인지 모르게 하면(눈가림) 기대 때문에 생기는 차이를 막아요. // Blinding hides who gets the real treatment, so hopes do not change the result.
? 원하는 사람에게만 새 약을 주고 나머지와 비교했습니다. 무엇이 잘못일까요? // Only volunteers get the new drug and are compared with the rest. What is wrong?
> 처음부터 두 집단이 다를 수 있다 // The groups may differ from the start
> 무작위로 배정해야 한다 // Assign at random
? 40명을 두 집단으로 무작위 배정하는 방법은? // How do you randomly assign 40 people to two groups?
@ do; 40; 20
> 이름표 40장을 섞는다 // Shuffle 40 name slips
> 처음 20장은 치료, 나머지는 비교 집단 // First 20: treatment; the rest: control
? 나이에 따라 효과가 다를 것 같으면? // You expect the effect to depend on age. What should you do?
> 비슷한 나이끼리 묶고, 묶음 안에서 무작위 배정 // Group similar ages, then randomize within each group
> 블록 설계 // A block design
# 무엇을 결론 내릴 수 있을까
+ 무작위로 뽑으면 → 모집단 전체로 넓혀 말할 수 있어요. // Random selection → you may speak about the whole population.
+ 무작위로 배정하면 → 원인이라고 말할 수 있어요. 둘은 서로 다른 일이에요. // Random assignment → you may speak of cause. These are two different things.
? 무작위로 뽑은 500명을 조사했더니 운동하는 사람이 더 행복했습니다. 운동 때문일까요? // In a random sample of 500, people who exercise are happier. Is exercise the cause?
> 배정하지 않고 관찰만 했다 // Nothing was assigned, only observed
> 원인이라고 할 수 없다 // You cannot say so
? 지원자 60명을 무작위로 나눈 실험에서 약의 효과가 뚜렷했습니다. 무엇을 말할 수 있을까요? // 60 volunteers are randomly split and the drug clearly works. What can you conclude?
> 원인: 그렇다 (무작위 배정) // Cause: yes (random assignment)
> 모든 사람에게: 아직 (무작위로 뽑지 않음) // For everyone: not yet (not randomly selected)
? 두 결론을 모두 말하려면? // What do you need for both conclusions?
> 무작위로 뽑고, 무작위로 배정한다 // Select at random and assign at random`;

  W.st2 = `
# 표본비율
+ p̂ = {성공한 수|표본의 크기}. 모비율 p를 어림하는 값이에요. // p̂ = {successes|sample size}. It estimates the true proportion p.
+ 뽑을 때마다 달라지지만 p 주위에 모여요. // It changes from sample to sample but gathers around p.
? 250명 중 90명이 찬성했습니다. p̂ 은? // 90 of 250 agree. Find p̂.
@ bar; 90:90; 160:160
> {90|250} = 0.36
? p̂ = 0.45, n = 400 일 때 찬성한 사람은? // p̂ = 0.45 and n = 400. How many agreed?
> 0.45 × 400 = 180
? 60명 중 21명, 80명 중 28명을 합친 표본비율은? // Combine 21 of 60 and 28 of 80. Find the overall proportion.
> 21 + 28 = 49, 60 + 80 = 140
> {49|140} = 0.35
# 표본비율의 분포
+ 가운데는 p, 표준편차는 √({p(1 − p)|n}). n이 크면 종 모양이에요. // Centre p, standard deviation √({p(1 − p)|n}), and bell-shaped for large n.
+ np ≥ 10, n(1 − p) ≥ 10 인지 먼저 확인해요. // First check np ≥ 10 and n(1 − p) ≥ 10.
? p = 0.5, n = 100 일 때 표준편차는? // p = 0.5, n = 100. Find the standard deviation.
> {0.5 × 0.5|100} = 0.0025
> √(0.0025) = 0.05
? 위에서 p̂ 이 0.4와 0.6 사이일 확률은 약? // For that, about how likely is p̂ between 0.4 and 0.6?
@ gr; -3.5,3.5,-0.1,1.1; D-2,2|N; N
> {0.6 − 0.5|0.05} = 2 : 표준편차의 2배 // {0.6 − 0.5|0.05} = 2 standard deviations
> 약 95% // About 95%
? p = 0.03, n = 200 이면 종 모양으로 보아도 될까요? // p = 0.03, n = 200. Is the bell shape safe?
> 200 × 0.03 = 6 < 10
> 안 된다 // No
# 신뢰구간 만들기
+ p̂ ± z*√({p̂(1 − p̂)|n}). 95%이면 z* = 1.96 이에요. // p̂ ± z*√({p̂(1 − p̂)|n}), with z* = 1.96 for 95%.
+ 순서: 조건 확인 → 표준오차 → 오차한계 → 구간 → 말로 풀기. // Order: check conditions → standard error → margin → interval → say it in words.
? p̂ = 0.6, n = 150 일 때 표준오차는? // p̂ = 0.6, n = 150. Find the standard error.
> {0.6 × 0.4|150} = 0.0016
> √(0.0016) = 0.04
? 위의 95% 신뢰구간은? // Find the 95% interval.
@ nl; 0.5; 0.7; 0.05; c0.6
> 1.96 × 0.04 = 0.0784
> 0.522 부터 0.678 까지 // From 0.522 to 0.678
? 신뢰구간이 0.31부터 0.39까지일 때 p̂ 과 오차한계는? // An interval runs from 0.31 to 0.39. Find p̂ and the margin.
> {0.31 + 0.39|2} = 0.35
> 0.39 − 0.35 = 0.04
# 신뢰도의 뜻
+ 95%는 "이 방법으로 만든 구간 100개 중 약 95개가 참값을 담는다"는 뜻이에요. // 95% means about 95 of every 100 intervals made this way catch the true value.
+ "p가 이 구간에 있을 확률이 95%"라고 하면 틀려요. p는 움직이지 않아요. // “There is a 95% chance p is in this interval” is wrong: p does not move.
? 95% 신뢰구간을 60개 만들면 참값을 놓치는 것은 약 몇 개? // Make 60 intervals at 95%. About how many miss?
> 60 × 0.05 = 3
? 신뢰도를 95%에서 99%로 올리면 구간은? // Raise the confidence from 95% to 99%. What happens to the interval?
> z*가 1.96에서 2.576으로 커진다 // z* grows from 1.96 to 2.576
> 넓어진다 // It gets wider
? 구간이 0.52부터 0.60까지입니다. "과반이 찬성한다"고 할 만할까요? // The interval is 0.52 to 0.60. Is “a majority agree” convincing?
@ nl; 0.45; 0.65; 0.05; s0.52,0.6
> 모든 값이 0.5보다 크다 // Every value is above 0.5
> 그렇다 // Yes
# 표본의 크기 정하기
+ n = p(1 − p)({z*|E})^2, 나온 값은 무조건 올려요. // n = p(1 − p)({z*|E})^2, always rounded up.
+ p를 모르면 0.5를 써요. 그때 n이 가장 커서 안전해요. // If p is unknown use 0.5: it gives the largest, safest n.
? 95% 신뢰도로 오차한계 0.05 이하, p를 모를 때 n은? // 95% confidence, margin at most 0.05, p unknown. Find n.
> 0.25 × ({1.96|0.05})^2 = 384.16
> 385명 // 385
? 오차한계를 절반으로 줄이려면 표본은 몇 배? // To halve the margin, how many times the sample?
> 2^2 = 4
? p가 0.2쯤이라고 알 때 95%, 오차한계 0.04의 n은? // p is about 0.2. For 95% and margin 0.04, find n.
> 0.16 × ({1.96|0.04})^2 = 384.16
> 385명 // 385
# 두 비율의 차이
+ (p̂₁ − p̂₂) ± z*√({p̂₁(1 − p̂₁)|n₁} + {p̂₂(1 − p̂₂)|n₂}). 분산은 빼도 더해져요! // (p̂₁ − p̂₂) ± z*√({p̂₁(1 − p̂₁)|n₁} + {p̂₂(1 − p̂₂)|n₂}). Variances add even when you subtract!
+ 구간에 0이 들어 있으면 "차이가 있다"고 말하기 어려워요. // If 0 is inside the interval, you cannot claim a difference.
? 100명 중 60명, 200명 중 90명일 때 비율의 차이는? // 60 of 100 and 90 of 200. Find the difference of proportions.
> 0.6 − 0.45 = 0.15
? 위의 표준오차는? // Find its standard error.
> 0.0024 + 0.0012375 = 0.0036375
> 약 0.060 // About 0.060
? 차이의 95% 구간이 −0.02부터 0.11까지이면? // The 95% interval for the difference is −0.02 to 0.11. Conclude.
@ nl; -0.1; 0.15; 0.05; s-0.02,0.11
> 0이 들어 있다 // It contains 0
> 차이가 있다고 할 근거가 부족하다 // Not enough evidence of a difference`;

  W.st3 = `
# 귀무가설과 대립가설
+ H₀는 "차이가 없다, 그대로다"로 =를 써요. Hₐ는 밝히고 싶은 것으로 <, >, ≠ 를 써요. // H₀ says “no change” with =. Hₐ is what you want to show, with <, > or ≠.
+ 가설은 언제나 모수(p)에 대해 써요. p̂ 으로 쓰면 틀려요. // Hypotheses are always about the parameter p, never p̂.
? "합격률이 70%보다 높아졌다"를 검정할 때 가설은? // Test “the pass rate has risen above 70%”. Write the hypotheses.
> H₀: p = 0.7 // H₀: p = 0.7
> Hₐ: p > 0.7 // Hₐ: p > 0.7
? "동전이 공정하지 않다"의 가설은? // Write them for “the coin is not fair”.
> H₀: p = 0.5, Hₐ: p ≠ 0.5 // H₀: p = 0.5, Hₐ: p ≠ 0.5
> 방향을 모르므로 양쪽 // No direction given, so two-sided
? "H₀: p̂ = 0.3"은 왜 틀렸을까요? // Why is “H₀: p̂ = 0.3” wrong?
> p̂ 은 이미 알고 있는 표본의 값이다 // p̂ is the sample value we already know
> 모비율 p로 써야 한다 // It must be about p
# 검정통계량 z
+ z = {p̂ − p₀|√(p₀(1 − p₀)/n)}. H₀에서 표준편차의 몇 배나 떨어졌는지예요. // z = {p̂ − p₀|√(p₀(1 − p₀)/n)}: how many standard deviations from H₀.
+ 분모에는 p̂ 이 아니라 p₀를 써요. H₀가 맞다고 치고 계산하니까요. // Use p₀, not p̂, in the bottom, because we assume H₀ is true.
? p₀ = 0.5, n = 100, p̂ = 0.58 일 때 z는? // p₀ = 0.5, n = 100, p̂ = 0.58. Find z.
> {0.08|0.05} = 1.6
? p₀ = 0.2, n = 400, p̂ = 0.17 일 때 z는? // p₀ = 0.2, n = 400, p̂ = 0.17. Find z.
> √({0.2 × 0.8|400}) = 0.02
> {0.17 − 0.2|0.02} = −1.5
? p̂ 은 그대로인데 n이 4배가 되면 z는? // p̂ stays the same but n is 4 times larger. What happens to z?
> 표준편차가 절반이 된다 // The standard deviation halves
> 2배 // It doubles
# p-값과 판단
+ p-값: H₀가 맞다고 칠 때, 이만큼 또는 더 극단적인 결과가 나올 확률이에요. // p-value: the chance of a result this extreme or more, if H₀ is true.
+ p-값 ≤ α 이면 H₀를 버려요. 아니면 "버릴 근거가 부족하다"고 해요. "H₀가 맞다"가 아니에요. // If p ≤ α, reject H₀. Otherwise say “not enough evidence to reject”, never “H₀ is true”.
? p-값 0.03, α = 0.05 일 때 판단은? // p-value 0.03, α = 0.05. Decide.
> 0.03 < 0.05
> H₀를 버린다 // Reject H₀
? z = 2, Hₐ: p > p₀ 일 때 p-값은? (0부터 2까지 0.4772) // z = 2 and Hₐ: p > p₀. Find the p-value (0 to 2 has 0.4772).
@ gr; -3.5,3.5,-0.1,1.1; D2,3.5|N; N
> 0.5 − 0.4772 = 0.0228
? 위에서 Hₐ: p ≠ p₀ 이면? // And if Hₐ: p ≠ p₀?
@ gr; -3.5,3.5,-0.1,1.1; D2,3.5|N; D-3.5,-2|N; N
> 양쪽 꼬리: 2 × 0.0228 = 0.0456 // Both tails: 2 × 0.0228 = 0.0456
# 두 가지 오류와 검정력
+ 제1종 오류: 맞는 H₀를 버림(확률 α). 제2종 오류: 틀린 H₀를 못 버림(β). // Type I: rejecting a true H₀ (chance α). Type II: failing to reject a false H₀ (β).
+ 검정력 = 1 − β. 표본을 늘리거나 α를 키우면 커져요. // Power = 1 − β. It grows with a larger sample or larger α.
? 화재경보기에서 H₀: "불이 없다"일 때 제1종 오류는? // For a fire alarm with H₀: “no fire”, what is a Type I error?
> 불이 없는데 울린다 // It rings without a fire
? 같은 경보기의 제2종 오류는? // And its Type II error?
> 불이 났는데 울리지 않는다 // There is a fire but it stays silent
? β = 0.15 일 때 검정력은? // β = 0.15. Find the power.
@ bar; 85:?; 15:0.15
> 1 − 0.15 = 0.85
# 두 비율 비교
+ H₀: p₁ = p₂ 이면 두 표본을 합친 비율 p̂c 를 써요. // Under H₀: p₁ = p₂, use the pooled proportion p̂c.
+ z = {p̂₁ − p̂₂|√(p̂c(1 − p̂c)(1/n₁ + 1/n₂))} // z is the difference p̂₁ − p̂₂ divided by the pooled standard error
? 100명 중 30명, 100명 중 50명을 합친 비율은? // Pool 30 of 100 and 50 of 100.
> {80|200} = 0.4
? 위에서 표준오차와 z는? // Find the standard error and z.
> 0.4 × 0.6 × {2|100} = 0.0048
> √(0.0048) ≈ 0.0693
> z ≈ {−0.2|0.0693} ≈ −2.89
? z = −2.89 이고 α = 0.05 (양쪽)일 때 결론은? // With z = −2.89 and α = 0.05 (two-sided), conclude.
> 2.89 > 1.96
> H₀를 버린다: 두 비율이 다르다 // Reject H₀: the proportions differ`;

  W.st4 = `
# 이원표
+ 두 가지로 나눈 개수를 한 표에 모은 거예요. 줄마다, 칸마다의 합도 써요. // A table of counts split two ways, with row and column totals.
+ 비율을 비교할 때는 줄(또는 열)의 합으로 나눠요. // To compare, divide by the row (or column) total.
? 표에서 A 줄의 합과 1열의 합은? // Find the total of row A and of column 1.
@ tb; ,1,2/A,20,30/B,40,10
> A: 20 + 30 = 50 // A: 20 + 30 = 50
> 1열: 20 + 40 = 60 // Column 1: 20 + 40 = 60
? 위 표에서 A 중 1의 비율은? // In that table, what share of A is in column 1?
> {20|50} = 0.4
? 위 표에서 1 중 B의 비율은? // What share of column 1 is B?
> {40|60} = {2|3}
# 기대도수
+ 두 가지가 아무 관계 없다면 나왔을 개수: {줄의 합 × 열의 합|전체}. // The count you would expect with no link: {row total × column total|grand total}.
+ 모든 기대도수가 5보다 커야 검정을 쓸 수 있어요. 소수여도 괜찮아요. // Every expected count should be above 5. Decimals are fine.
? 줄의 합 50, 열의 합 60, 전체 100일 때 기대도수는? // Row total 50, column total 60, grand total 100. Find the expected count.
> {50 × 60|100} = 30
? 줄의 합 40, 열의 합 35, 전체 200이면? // Row 40, column 35, total 200?
> {40 × 35|200} = 7
? 줄의 합 12, 열의 합 30, 전체 120인 칸은 조건에 맞을까요? // Row 12, column 30, total 120. Is the condition met?
> {12 × 30|120} = 3 < 5 // The expected count is {12 × 30|120} = 3, below 5
> 맞지 않는다 // No
# 카이제곱 통계량
+ 칸마다 {(관측 − 기대)^2|기대} 를 구해 모두 더해요. // For each cell find {(observed − expected)^2|expected} and add them all.
+ 0이면 완전히 기대대로, 클수록 기대와 달라요. 음수는 될 수 없어요. // 0 means exactly as expected; larger means further away. It can never be negative.
? 관측 26, 기대 20인 칸의 값은? // Observed 26, expected 20. Find this cell’s part.
> {6^2|20} = 1.8
? 기대가 모두 25이고 관측이 30, 20, 20, 30일 때 통계량은? // All expected 25; observed 30, 20, 20, 30. Find the statistic.
> {25|25} = 1 이 4칸 // Each of 4 cells gives {25|25} = 1
> 4
? 표의 수가 20, 30, 40, 10일 때 통계량은? // Find it for the table 20, 30, 40, 10.
@ tb; ,1,2/A,20,30/B,40,10
> 기대: 30, 20, 30, 20 // Expected: 30, 20, 30, 20
> {100|30} + {100|20} + {100|30} + {100|20} = {50|3}
> 약 16.67 // About 16.67
# 자유도와 판단
+ 자유도 = (줄 수 − 1)(열 수 − 1). 합이 정해져 있어 그만큼만 자유롭게 정할 수 있어요. // Degrees of freedom = (rows − 1)(columns − 1): with fixed totals, only that many cells are free.
+ 언제나 오른쪽 꼬리만 봐요. 통계량이 경계값보다 크면 H₀를 버려요. // Only the right tail counts. Reject H₀ if the statistic is above the critical value.
? 3줄 4열 표의 자유도는? // Find the degrees of freedom of a 3 by 4 table.
> 2 × 3 = 6
? 2 × 2 표에서 통계량 5.2, 경계값 3.84 (5%)일 때? // A 2 by 2 table gives 5.2; the 5% critical value is 3.84. Decide.
> 5.2 > 3.84
> H₀를 버린다 // Reject H₀
? 2 × 3 표에서 통계량 4.7, 경계값 5.99 (5%)일 때? // A 2 by 3 table gives 4.7; the 5% critical value is 5.99. Decide.
> 4.7 < 5.99
> 관계가 있다고 할 근거가 부족하다 // Not enough evidence of a link
# 동질성과 독립성
+ 표본을 집단마다 따로 뽑으면 동질성, 한 표본을 두 가지로 나누면 독립성 검정이에요. // Separate samples from each group: homogeneity. One sample sorted two ways: independence.
+ 계산은 똑같고, 가설과 결론의 말만 달라요. // The arithmetic is identical; only the hypotheses and wording differ.
? 세 학교에서 100명씩 뽑아 등교 방법을 비교하면? // Take 100 students from each of three schools and compare how they travel. Which test?
> 표본이 3개 // Three samples
> 동질성 검정 // Homogeneity
? 시민 500명을 뽑아 나이대와 좋아하는 음악을 물으면? // Take one sample of 500 people and ask age group and favourite music. Which test?
> 표본 하나, 질문 두 가지 // One sample, two questions
> 독립성 검정 // Independence
? 독립성 검정의 H₀는? // Write H₀ for independence of those two.
> 나이대와 좋아하는 음악은 관계가 없다 // Age group and favourite music are not related`;

  W.st5 = `
# 표본평균의 표준오차
+ σ를 모르니 표본의 표준편차 s를 써서 {s|√(n)} 으로 구해요. // We do not know σ, so use the sample’s s: {s|√(n)}.
+ s는 자료 하나하나의 흩어짐, 표준오차는 평균의 흩어짐이에요. // s is the spread of single values; the standard error is the spread of the mean.
? s = 15, n = 25 일 때 표준오차는? // s = 15, n = 25. Find the standard error.
> {15|√(25)} = 3
? 표준오차를 1.5로 줄이려면 n은? // For it to be 1.5, what n is needed?
> √(n) = 10
> n = 100
? s = 8, 표준오차 2일 때 n은? // s = 8 and the standard error is 2. Find n.
> {8|2} = 4 가 √(n) // √(n) is {8|2} = 4
> n = 16
# t-분포
+ s로 어림한 만큼 불확실해서, 종 모양보다 꼬리가 두꺼워요. // Using s adds uncertainty, so the tails are fatter than the normal curve.
+ 자유도는 n − 1. 자유도가 커지면 표준정규분포에 가까워져요. // Degrees of freedom are n − 1. As they grow it approaches the normal curve.
? n = 18 일 때 자유도는? // n = 18. Find the degrees of freedom.
> 18 − 1 = 17
? 95%일 때 t*는 1.96보다 클까요, 작을까요? // For 95%, is t* larger or smaller than 1.96?
> 꼬리가 두꺼우니 더 멀리 가야 한다 // Fatter tails: you must go further out
> 크다 // Larger
? n = 10과 n = 50 중 t*가 큰 쪽은? // Which has the larger t*, n = 10 or n = 50?
> 자유도가 작을수록 꼬리가 두껍다 // Fewer degrees of freedom, fatter tails
> n = 10 // n = 10
# 모평균의 신뢰구간
+ x̄ ± t*{s|√(n)}. 자료가 크게 치우치거나 튀는 값이 없는지 먼저 봐요(특히 n < 30). // x̄ ± t*{s|√(n)}. First check for strong skew or outliers, especially if n < 30.
+ 결론은 "95% 신뢰도로 모평균은 …와 … 사이"라고 써요. // Conclude: “we are 95% confident the true mean is between … and …”.
? x̄ = 50, s = 6, n = 9, t* = 2.306 일 때 95% 구간은? // x̄ = 50, s = 6, n = 9, t* = 2.306. Find the 95% interval.
> 2.306 × 2 = 4.612
> 45.388 부터 54.612 까지 // From 45.388 to 54.612
? 구간이 12.4부터 15.6까지일 때 x̄와 오차한계는? // An interval is 12.4 to 15.6. Find x̄ and the margin.
> {12.4 + 15.6|2} = 14
> 15.6 − 14 = 1.6
? 광고가 "평균 60분"인데 95% 구간이 52부터 58까지이면? // An advert says “60 minutes on average” but the 95% interval is 52 to 58. Conclude.
@ nl; 50; 62; 2; s52,58; c60; t60:60
> 60이 구간 밖에 있다 // 60 lies outside
> 광고를 믿기 어렵다 // The claim is doubtful
# 모평균의 검정
+ t = {x̄ − μ₀|s/√(n)}. 비율의 z와 같은 생각이에요. // t = {x̄ − μ₀|s/√(n)}: the same idea as z for proportions.
+ 자유도 n − 1 의 t-분포에서 p-값을 찾아요. // Find the p-value from the t-distribution with n − 1 degrees of freedom.
? x̄ = 103, μ₀ = 100, s = 10, n = 25 일 때 t는? // x̄ = 103, μ₀ = 100, s = 10, n = 25. Find t.
> {10|5} = 2
> {3|2} = 1.5
? t = 1.5 이고 경계값이 1.711 (5%, 오른쪽)일 때? // t = 1.5 and the critical value is 1.711 (5%, right tail). Decide.
> 1.5 < 1.711
> H₀를 버릴 근거가 부족하다 // Not enough evidence to reject H₀
? 평균 500 mL라는 음료 16병의 평균이 494, s = 8 입니다. t는? // Bottles claim 500 mL; 16 bottles average 494 with s = 8. Find t.
> {8|4} = 2
> {494 − 500|2} = −3
# 짝지은 자료
+ 같은 사람의 전과 후처럼 짝이 있으면 먼저 차이를 구하고, 차이만 한 표본으로 다뤄요. // For pairs, like before and after for the same person, find the differences and treat them as one sample.
+ 사람마다 다른 점이 지워져 더 예민하게 찾아내요. // Personal differences cancel, so it detects changes better.
? 전 10, 12, 9, 후 13, 13, 11일 때 차이(후 − 전)는? // Before 10, 12, 9; after 13, 13, 11. Find the differences.
@ tb; ,1,2,3/x,10,12,9/y,13,13,11/d,?,?,?
> 3, 1, 2
? 위 차이의 평균은? // Find their mean.
> {3 + 1 + 2|3} = 2
? 차이의 평균 2, s = 1, n = 9 일 때 t는? // Differences have mean 2, s = 1, n = 9. Find t for H₀: 0.
> {1|3} 이 표준오차 // The standard error is {1|3}
> 2 ÷ {1|3} = 6
# 두 표본 비교
+ 서로 다른 두 집단이면 표준오차는 √({s₁^2|n₁} + {s₂^2|n₂}) 예요. // For two separate groups the standard error is √({s₁^2|n₁} + {s₂^2|n₂}).
+ 짝지은 자료인지 두 표본인지부터 정해요. // Decide first: paired or two samples?
? s₁ = 6, n₁ = 36, s₂ = 8, n₂ = 64 일 때 표준오차는? // s₁ = 6, n₁ = 36, s₂ = 8, n₂ = 64. Find the standard error.
> {36|36} + {64|64} = 2
> √(2) ≈ 1.41
? 두 평균이 75와 70, 표준오차가 2일 때 t는? // The means are 75 and 70 and the standard error is 2. Find t.
> {75 − 70|2} = 2.5
? 쌍둥이 20쌍에게 서로 다른 신발을 신긴 실험은 어느 쪽? // 20 pairs of twins wear different shoes. Paired or two samples?
> 쌍둥이끼리 짝이 있다 // Each twin has a partner
> 짝지은 자료 // Paired`;

  W.st6 = `
# 산점도 읽기
+ 방향(양·음), 모양(직선·곡선), 세기(모인 정도), 튀는 점. 네 가지를 말해요. // Describe four things: direction, form, strength and unusual points.
+ 무엇과 무엇의 관계인지 상황도 꼭 붙여요. // Always add the context: what against what.
? 그림을 설명하세요. // Describe the picture.
@ sp; 1,2/2,3/3,3.5/4,5/5,5.5/6,7/7,7.5
> 양의 방향, 직선 모양, 강하다 // Positive, straight and strong
> 튀는 점은 없다 // No unusual points
? 이 그림에서 튀는 점은? // Which point is unusual here?
@ sp; 1,1.5/2,2.5/3,3/4,4.5/5,5/6,1/7,7
> 다른 점은 오른쪽 위로 간다 // The others rise to the right
> x = 6 인 점 // The point at x = 6
? 이 그림은 직선 모양일까요? // Is this a straight-line pattern?
@ sp; 1,6.5/2,4/3,2.5/4,2/5,2.5/6,4/7,6.5
> 내려갔다 올라온다 // It falls, then rises
> 곡선 모양 // Curved
# 상관계수 r
+ −1과 1 사이. 부호는 방향, 크기는 직선에 모인 정도예요. // Between −1 and 1. The sign is the direction, the size is how closely points follow a line.
+ 단위를 바꾸거나 x와 y를 바꾸어도 r은 그대로예요. // Changing units or swapping x and y leaves r alone.
? r = −0.9 와 r = 0.6 중 더 강한 관계는? // Which is stronger, r = −0.9 or r = 0.6?
> 0.9 > 0.6
> r = −0.9 // r is −0.9
? 키를 cm에서 m로 바꾸면 r은? // Change heights from cm to m. What happens to r?
> 표준화하면 단위가 사라진다 // Standardizing removes the units
> 그대로 // Nothing
? 점들이 완벽한 ∪ 모양일 때 r = 0 이 나왔습니다. 관계가 없을까요? // Points form a perfect ∪ and r is 0. Is there no relationship?
@ sp; 1,6.5/2,4/3,2.5/4,2/5,2.5/6,4/7,6.5
> r은 직선 관계만 잰다 // r measures only straight-line patterns
> 관계는 있다 (곡선) // There is one: a curve
# 최소제곱 회귀직선
+ 잔차의 제곱의 합이 가장 작은 직선 ŷ = a + bx 예요. // The line ŷ = a + bx with the smallest sum of squared residuals.
+ b = r{s_y|s_x} 이고, 언제나 점 (x̄, ȳ)를 지나요. // b = r{s_y|s_x}, and it always passes through (x̄, ȳ).
? r = 0.8, s_x = 2, s_y = 5 일 때 기울기는? // r = 0.8, s_x = 2, s_y = 5. Find the slope.
> 0.8 × {5|2} = 2
? 위에서 x̄ = 10, ȳ = 50 이면 절편은? // With x̄ = 10 and ȳ = 50, find the intercept.
> 50 − 2 × 10 = 30
> ŷ = 30 + 2x // The line is ŷ = 30 + 2x
? ŷ = 30 + 2x (x: 공부 시간, y: 점수)의 기울기를 말로 풀면? // ŷ = 30 + 2x (x hours of study, y score). Put the slope in words.
> 공부를 1시간 더 하면 점수가 평균 2점 높을 것으로 예측된다 // For each extra hour, the predicted score is 2 points higher
# 잔차
+ 실제 − 예측(y − ŷ). 양수면 직선보다 위에 있어요. // actual − predicted (y − ŷ). Positive means above the line.
+ 잔차 그림에 무늬가 없어야 직선이 알맞아요. // A line fits well if the residual plot shows no pattern.
? ŷ = 30 + 2x 일 때 (8, 49)의 잔차는? // For ŷ = 30 + 2x, find the residual of (8, 49).
> 30 + 2 × 8 = 46
> 49 − 46 = 3
? 같은 직선에서 x = 5 인 점의 잔차가 −4 입니다. y는? // On the same line the residual at x = 5 is −4. Find y.
> 30 + 2 × 5 = 40
> 40 − 4 = 36
? 이 잔차 그림이면 직선이 알맞을까요? // With this residual plot, is a line a good model?
@ gr; 0,8,-2.5,2.5; p1,2; p2,0.5; p3,-1; p4,-1.5; p5,-1; p6,0.5; p7,2
> ∪ 모양의 무늬가 있다 // There is a ∪ pattern
> 알맞지 않다 // No
# 결정계수 r²
+ y가 흩어진 것 가운데 직선이 설명한 몫이에요. // The share of the variation in y that the line explains.
+ r² 에서 r을 구할 때는 기울기의 부호를 붙여요. // Going back from r² to r, take the sign of the slope.
? r = 0.7 일 때 r² 은? 말로 풀면? // r = 0.7. Find r² and explain it.
@ bar; 49:?; 51:51%
> 0.7^2 = 0.49
> y의 변동의 49%를 직선이 설명한다 // The line explains 49% of the variation in y
? r² = 0.64 이고 기울기가 음수일 때 r은? // r² = 0.64 and the slope is negative. Find r.
> √(0.64) = 0.8
> −0.8
? r² = 0.9 이면 x가 y의 원인일까요? // r² = 0.9. Does x cause y?
> 직선에 잘 맞는다는 뜻일 뿐이다 // It only says the line fits well
> 원인이라고 할 수 없다 // You cannot say so
# 조심할 점
+ 자료 범위 밖을 예측하는 것(외삽)은 위험해요. // Predicting outside the data (extrapolation) is risky.
+ 멀리 떨어진 점 하나가 직선을 크게 돌릴 수 있어요. // One far-away point can swing the line a lot.
? 5세부터 12세까지의 키로 만든 직선으로 30세의 키를 예측해도 될까요? // A line built on heights at ages 5 to 12 predicts height at 30. Is that fine?
> 30은 자료 범위 밖 // 30 is outside the data
> 안 된다: 어른은 계속 크지 않는다 // No: adults stop growing
? 아이스크림이 많이 팔리는 날 물놀이 사고도 많습니다. 원인일까요? // Days with more ice-cream sales have more swimming accidents. Is one the cause?
> 더운 날씨가 둘 다 늘린다 // Hot weather raises both
> 아니다: 숨은 변수 // No: a hidden variable
? 이 그림에서 직선의 기울기에 가장 큰 영향을 주는 점은? // Which point has the most influence on the slope?
@ sp; 1,3/1.5,3.5/2,3/2.5,3.4/3,3.1/9,7.5
> 혼자 멀리 떨어진 점 // The one far from the rest
> x = 9 인 점 // The point at x = 9`;
})(typeof window !== 'undefined' ? window : globalThis);
