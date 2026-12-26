/* AP Statistics 단원(st1~st6)의 핵심 정리·예제·실수·OX, 유도와 기원, 만화. 형식은 notes-1.js, why-1.js 와 같음 */
(function (G) {
  const MS = G.MS, N = MS.noteText = MS.noteText || {}, W = MS.whyText = MS.whyText || {};
  N.st1 = `
# 모집단과 표본 // Population and sample
알고 싶은 전체가 모집단, 실제로 조사한 일부가 표본입니다. // The population is everyone we care about; the sample is the part we actually ask.
모집단의 수는 모수, 표본으로 계산한 수는 통계량입니다. // A number for the population is a parameter; one from the sample is a statistic.
= 모수 p, μ, σ ← 통계량 p̂, x̄, s // parameters p, μ, σ ← statistics p̂, x̄, s
# 무작위로 뽑는 네 가지 방법 // Four random methods
단순무작위: 번호표 뽑기. 층화: 비슷한 사람끼리 나눈 뒤 모든 층에서 조금씩. // Simple random: draw numbers. Stratified: split into similar groups, take some from every one.
군집: 작은 덩어리를 골라 통째로. 계통: 일정한 간격으로. // Cluster: pick whole groups. Systematic: take people at a fixed step.
= 층화: 모든 층에서 일부 // Stratified: some from all
= 군집: 일부 덩어리에서 모두 // Cluster: all from some
# 편향 // Bias
한쪽으로 치우친 방법은 사람을 더 많이 조사해도 고쳐지지 않습니다. // A one-sided method is not fixed by asking more people.
= 자발적 응답, 무응답, 빠진 사람들, 질문 표현 // voluntary response, nonresponse, undercoverage, wording
# 좋은 실험의 조건 // A good experiment
비교할 집단을 두고, 무작위로 배정하고, 충분히 여러 명에게 되풀이합니다. // Compare groups, assign at random, and repeat on enough people.
= 비교 + 무작위 배정 + 반복 + 다른 조건 통제 // compare + random assignment + replicate + control
# 무엇을 결론 내릴 수 있을까 // What can we conclude
= 무작위 추출 → 모집단으로 넓힐 수 있다 // random sampling → speak for the population
= 무작위 배정 → 원인이라고 말할 수 있다 // random assignment → claim a cause
? 1학년 200명, 2학년 300명에서 학생 수에 비례하게 50명을 뽑으면 각각 몇 명일까요? // Take 50 in proportion from 200 first-years and 300 second-years. How many of each?
> 50 ÷ 500 = {1|10}
> 200 × {1|10} = 20,  300 × {1|10} = 30
? 100명을 새 비료와 옛 비료에 무작위로 나눈 밭 실험에서 차이가 뚜렷했습니다. 비료 때문이라고 말할 수 있을까요? // 100 plots were randomly given new or old fertilizer and the difference was clear. Can we credit the fertilizer?
> 무작위로 배정했으므로 다른 조건은 고르게 섞였습니다. // Random assignment mixes the other conditions evenly.
> 예, 원인이라고 말할 수 있습니다. // Yes, we can claim cause.
? 200번 다시 섞었더니 실제 차이만큼 큰 차이가 4번 나왔습니다. p-값은? // In 200 reshuffles, a difference as big as the real one came up 4 times. Find the p-value.
> {4|200} = 0.02
> 우연으로 보기 어렵습니다. // Hard to blame on chance.
! 사람을 많이 조사하면 편향이 없어진다고 생각하기 → 뽑는 방법을 고쳐야 합니다. // Thinking a big sample removes bias. Fix how people are chosen.
! 관찰만 하고 원인이라고 말하기 → 숨은 다른 변수가 있을 수 있습니다. // Claiming cause from observation. Another hidden variable may be at work.
o 층화추출은 모든 층에서 사람을 뽑는다. // A stratified sample takes people from every stratum.
x 무작위 추출과 무작위 배정은 같은 것이다. → 추출은 누구를 조사할지, 배정은 무엇을 받을지를 정합니다. // Random sampling and random assignment are the same. → Sampling decides who is studied; assignment decides what they get.
o 원하는 사람만 답하는 온라인 투표는 치우치기 쉽다. // An online poll open to anyone who wants is likely to be biased.`;

  N.st2 = `
# 표본비율 // Sample proportion
표본에서 "그렇다"의 비율입니다. 뽑을 때마다 조금씩 달라집니다. // The share of “yes” in the sample. It changes a little with every sample.
= p̂ = {x|n}
# 표본비율의 분포 // Distribution of p̂
np ≥ 10, n(1 − p) ≥ 10 이면 정규분포에 가깝습니다. // It is nearly normal when np ≥ 10 and n(1 − p) ≥ 10.
= 평균 p,  표준편차 √({p(1 − p)|n}) // mean p,  standard deviation √({p(1 − p)|n})
# 신뢰구간 만들기 // Building the interval
p를 모르므로 p̂을 넣어 표준오차를 구합니다. // We do not know p, so use p̂ in the standard error.
= p̂ ± z × √({p̂(1 − p̂)|n})
= 90%: 1.645,  95%: 1.96,  99%: 2.576
# 신뢰도의 뜻 // What confidence means
같은 방법을 되풀이하면 만든 구간의 95%쯤이 p를 포함합니다. // Repeat the method many times and about 95% of the intervals contain p.
= 신뢰도 ↑ → 구간이 넓어짐,  n ↑ → 구간이 좁아짐 // confidence ↑ → wider,  n ↑ → narrower
# 표본의 크기 정하기 // Choosing the sample size
p̂을 모르면 가장 안전한 0.5를 넣고, 결과는 올림합니다. // If p̂ is unknown use the safest value 0.5, and round up.
= n ≥ ({z|E})^2 × p̂(1 − p̂)
# 두 비율의 차이 // Difference of two proportions
구간이 0을 포함하면 차이가 있다고 말할 수 없습니다. // If the interval contains 0 we cannot claim a difference.
= (p̂₁ − p̂₂) ± z × √({p̂₁(1 − p̂₁)|n₁} + {p̂₂(1 − p̂₂)|n₂})
? 100명 중 50명이 찬성했습니다. 95% 신뢰구간은? // 50 of 100 people agree. Find the 95% interval.
> √({0.5 × 0.5|100}) = 0.05
> 0.5 ± 1.96 × 0.05 = 0.5 ± 0.098
> (0.402, 0.598)
? 95% 신뢰도로 오차한계를 0.05 이하로 하려면 몇 명이 필요할까요? // How many people give a 95% margin of at most 0.05?
> ({1.96|0.05})^2 × 0.25 = 384.16
> 올림해서 385명 // Round up: 385
? 신뢰구간이 (0.42, 0.50) 일 때 p̂과 오차한계는? // An interval is (0.42, 0.50). Find p̂ and the margin.
> p̂ = (0.42 + 0.50) ÷ 2 = 0.46
> E = 0.50 − 0.46 = 0.04
! "p가 이 구간에 있을 확률이 95%"라고 말하기 → p는 정해진 수입니다. 95%는 방법이 맞힐 비율이에요. // Saying “p has a 95% chance of being here”. p is fixed; 95% is how often the method works.
! 표본의 크기를 반올림하기 → 384.16명이면 385명으로 올림합니다. // Rounding the sample size normally. For 384.16 take 385.
o 표본의 크기를 4배로 하면 오차한계는 절반이 된다. // Four times the sample halves the margin of error.
x 신뢰도를 높이면 구간이 좁아진다. → 더 자주 맞히려면 그물을 넓혀야 합니다. // Higher confidence makes the interval narrower. → To catch it more often, the net must be wider.
o p̂은 신뢰구간의 한가운데에 있다. // p̂ is in the middle of the interval.`;

  N.st3 = `
# 귀무가설과 대립가설 // Null and alternative
H₀는 "달라진 것이 없다", Hₐ는 알아보고 싶은 주장입니다. // H₀ says “nothing has changed”; Hₐ is the claim we look for.
= H₀: p = p₀,   Hₐ: p > p₀  /  p < p₀  /  p ≠ p₀
# 검정통계량 z // The test statistic z
p̂이 p₀에서 표준편차 몇 개만큼 떨어졌는지 셉니다. H₀가 참이라고 보므로 p₀을 넣습니다. // How many standard deviations p̂ is from p₀. We assume H₀, so p₀ goes in the formula.
= z = {p̂ − p₀|√(p₀(1 − p₀) ÷ n)}
# p-값과 판단 // p-value and decision
H₀가 참일 때 이만큼 또는 더 치우친 결과가 나올 확률입니다. // The chance, if H₀ is true, of a result at least this extreme.
= p-값 ≤ α → H₀ 기각,  p-값 > α → 기각하지 못함 // p-value ≤ α → reject H₀,  p-value > α → fail to reject
# 두 가지 오류와 검정력 // Two errors and power
α를 줄이면 β가 커집니다. 표본을 늘리면 검정력이 커집니다. // Lowering α raises β. A larger sample raises the power.
= 제1종 오류: 확률 α,  제2종 오류: 확률 β // Type I: chance α,  Type II: chance β
= 검정력 = 1 − β // power = 1 − β
# 두 비율 비교 // Comparing two proportions
H₀에서는 두 비율이 같으므로 자료를 합쳐서 비율을 구합니다. // Under H₀ the two are equal, so pool the data.
= p̂ = {x₁ + x₂|n₁ + n₂}
= z = {p̂₁ − p̂₂|√(p̂(1 − p̂)(1/n₁ + 1/n₂))}
? 동전을 100번 던져 앞면이 60번 나왔습니다. H₀: p = 0.5 의 z는? // 100 tosses give 60 heads. Find z for H₀: p = 0.5.
> √({0.5 × 0.5|100}) = 0.05
> z = (0.6 − 0.5) ÷ 0.05 = 2
? z = 2, P(Z ≥ 2) = 0.0228 입니다. Hₐ: p ≠ 0.5 의 p-값과 유의수준 0.05의 결론은? // z = 2 and P(Z ≥ 2) = 0.0228. Find the p-value for Hₐ: p ≠ 0.5 and decide at 0.05.
> 양쪽 꼬리: 2 × 0.0228 = 0.0456 // Both tails: 2 × 0.0228 = 0.0456
> 0.0456 < 0.05 → H₀ 기각 // 0.0456 < 0.05 → reject H₀
? 50명 중 30명, 50명 중 20명이 찬성했습니다. 합동표본비율은? // 30 of 50 and 20 of 50 agree. Find the pooled proportion.
> {30 + 20|50 + 50}
> 0.5
! p-값을 "H₀가 참일 확률"이라고 읽기 → H₀가 참이라고 놓고 계산한 확률입니다. // Reading the p-value as “the chance H₀ is true”. It is computed assuming H₀ is true.
! "H₀를 받아들인다"고 쓰기 → "기각하지 못한다"고 씁니다. 증거가 모자랄 뿐이에요. // Writing “accept H₀”. Write “fail to reject”: the evidence was just not enough.
o H₀에는 언제나 등호가 들어간다. // H₀ always contains the equals sign.
x p-값이 클수록 H₀에 반대되는 강한 증거이다. → 작을수록 강한 증거입니다. // A larger p-value is stronger evidence against H₀. → A smaller one is.
o 불이 났는데 화재경보기가 울리지 않는 것은 제2종 오류와 같다. // An alarm that stays silent in a fire is like a Type II error.`;

  N.st4 = `
# 이원표 // Two-way tables
두 가지 기준으로 센 표입니다. 가로 합, 세로 합, 전체를 먼저 적습니다. // A table that counts by two features. Write the row, column and grand totals first.
# 기대도수 // Expected counts
두 기준이 아무 상관이 없다면 칸마다 몇 명일지 구합니다. // How many each cell would hold if the two features had nothing to do with each other.
= E = {(행의 합) × (열의 합)|전체} // E = {(row total) × (column total)|grand total}
# 카이제곱 통계량 // The chi-square statistic
기대도수가 모두 5 이상일 때 씁니다. // Use it when every expected count is at least 5.
= χ^2 = Σ {(O − E)^2|E}
# 자유도와 판단 // Degrees of freedom and decision
합이 정해져 있으므로 마음대로 채울 수 있는 칸은 이만큼뿐입니다. // With the totals fixed, only this many cells are free.
= 자유도 = (행 − 1)(열 − 1) // df = (rows − 1)(columns − 1)
= χ^2 이 크다 → p-값이 작다 → H₀ 기각 // large χ^2 → small p-value → reject H₀
# 동질성과 독립성 // Homogeneity and independence
계산은 똑같고, 자료를 모은 방법과 가설의 말이 다릅니다. // The arithmetic is identical; how the data were collected differs.
= 여러 표본, 변수 하나 → 동질성 // several samples, one variable → homogeneity
= 표본 하나, 변수 둘 → 독립성 // one sample, two variables → independence
? 전체 200명, 행의 합 80, 열의 합 50인 칸의 기대도수는? // Grand total 200, row total 80, column total 50. Find the expected count.
> {80 × 50|200}
> 20
? 관찰도수 30, 기대도수 20인 칸이 χ^2 에 보태는 값은? // A cell has O = 30 and E = 20. What does it add to χ^2?
> {(30 − 20)^2|20} = {100|20}
> 5
? 2행 3열의 표에서 χ^2 = 7.2 입니다. 기준값이 5.991 일 때 결론은? // A 2-by-3 table gives χ^2 = 7.2 and the critical value is 5.991. Decide.
> 자유도 = (2 − 1)(3 − 1) = 2 // df = (2 − 1)(3 − 1) = 2
> 7.2 > 5.991 → H₀ 기각 // 7.2 > 5.991 → reject H₀
! (O − E)^2 을 O로 나누기 → 기대도수 E로 나눕니다. // Dividing (O − E)^2 by O. Divide by the expected count E.
! 표에 비율(%)을 넣고 계산하기 → 반드시 사람 수로 계산합니다. // Putting percentages in the table. Always use counts.
o χ^2 은 음수가 될 수 없다. // χ^2 can never be negative.
x 3행 4열인 표의 자유도는 12이다. → (3 − 1)(4 − 1) = 6 입니다. // A 3-by-4 table has 12 degrees of freedom. → (3 − 1)(4 − 1) = 6.
o 모든 칸에서 O = E 이면 χ^2 = 0 이다. // If O = E in every cell, χ^2 = 0.`;

  N.st5 = `
# 표본평균의 표준오차 // Standard error of the mean
σ를 모르므로 표본의 s를 대신 씁니다. // We do not know σ, so use s from the sample.
= {s|√(n)}
# t-분포 // The t-distribution
s도 어림한 값이라 정규분포보다 꼬리가 두껍습니다. 자유도가 커지면 정규분포에 가까워집니다. // s is itself an estimate, so the tails are fatter than normal. More degrees of freedom bring it closer to normal.
= 자유도 = n − 1 // df = n − 1
# 모평균의 신뢰구간 // Interval for a mean
= x̄ ± t* × {s|√(n)}
표본이 무작위이고, 자료가 정규분포에 가깝거나 n ≥ 30 이어야 합니다. // The sample should be random, and the data near normal or n ≥ 30.
# 모평균의 검정 // Test for a mean
= H₀: μ = μ₀,   t = {x̄ − μ₀|s ÷ √(n)}
# 짝지은 자료 // Paired data
같은 사람의 전과 후처럼 짝이 있으면, 차이를 먼저 구해 한 표본으로 다룹니다. // With natural pairs such as before and after, take differences first and treat them as one sample.
= d = (뒤) − (전),   H₀: 차이의 평균 = 0 // d = after − before,   H₀: mean difference = 0
# 두 표본 비교 // Two independent samples
= t = {x̄₁ − x̄₂|√(s₁^2/n₁ + s₂^2/n₂)}
? n = 25, x̄ = 80, s = 10, t* = 2.064 일 때 95% 신뢰구간은? // n = 25, x̄ = 80, s = 10, t* = 2.064. Find the 95% interval.
> {10|√(25)} = 2
> 80 ± 2.064 × 2 = 80 ± 4.128
> (75.872, 84.128)
? n = 16, x̄ = 53, s = 8 일 때 H₀: μ = 50 의 t는? // n = 16, x̄ = 53, s = 8. Find t for H₀: μ = 50.
> 8 ÷ 4 = 2
> t = (53 − 50) ÷ 2 = 1.5
? 네 사람의 전과 후의 차이가 3, 5, −1, 5 입니다. 차이의 평균은? // Before-and-after differences are 3, 5, −1, 5. Find their mean.
> 3 + 5 − 1 + 5 = 12
> 12 ÷ 4 = 3
! s를 √(n) 으로 나누지 않기 → 평균이 흔들리는 폭은 {s|√(n)} 입니다. // Using s without dividing by √(n). The mean varies by {s|√(n)}.
! 전과 후를 두 표본으로 계산하기 → 짝지은 자료는 차이로 한 표본 검정을 합니다. // Treating before and after as two samples. Use one-sample methods on the differences.
o 자유도가 커질수록 t-분포는 정규분포에 가까워진다. // As the degrees of freedom grow, t gets closer to normal.
x 표준오차를 두 개 더할 때는 그냥 더한다. → 제곱해서 더한 뒤 제곱근을 구합니다. // Two standard errors are simply added. → Square them, add, then take the root.
o 95% 신뢰구간 밖의 값은 유의수준 0.05의 양측검정에서 기각된다. // A value outside the 95% interval is rejected by a two-sided test at 0.05.`;

  N.st6 = `
# 산점도 읽기 // Reading a scatterplot
방향, 모양, 센 정도, 튀는 점을 차례로 말합니다. // Describe direction, form, strength and unusual points.
# 상관계수 r // The correlation r
단위가 없고, x와 y를 바꾸어도 같습니다. 직선 관계만 잽니다. // It has no units and stays the same if x and y swap. It only measures straight-line patterns.
= −1 ≤ r ≤ 1
# 최소제곱 회귀직선 // Least-squares line
잔차의 제곱의 합이 가장 작은 직선이고, 늘 (x̄, ȳ)를 지납니다. // The line with the smallest sum of squared residuals. It always passes through (x̄, ȳ).
= ŷ = a + bx
= b = r × {s_y|s_x},  a = ȳ − bx̄
# 잔차 // Residuals
잔차 그림에 무늬가 없으면 직선이 알맞습니다. // If the residual plot shows no pattern, a line is suitable.
= 잔차 = y − ŷ // residual = y − ŷ
# 결정계수 r² // The coefficient r²
= r^2 = 0.64 → y의 변화의 64%를 직선이 설명 // r^2 = 0.64 → the line explains 64% of the variation in y
# 조심할 점 // Cautions
자료의 범위 밖을 예상하는 것(외삽)은 위험하고, 상관이 있다고 원인은 아닙니다. // Predicting outside the data (extrapolation) is risky, and correlation is not causation.
? ŷ = 20 + 5x 에서 x = 6, 실제 y = 53 일 때 잔차는? // For ŷ = 20 + 5x with x = 6 and actual y = 53, find the residual.
> ŷ = 20 + 30 = 50
> 53 − 50 = 3
? r = 0.8, s_x = 2, s_y = 10, x̄ = 5, ȳ = 60 일 때 회귀직선은? // r = 0.8, s_x = 2, s_y = 10, x̄ = 5, ȳ = 60. Find the line.
> b = 0.8 × {10|2} = 4
> a = 60 − 4 × 5 = 40
> ŷ = 40 + 4x
? r = −0.7 이면 직선은 y의 변화의 몇 %를 설명할까요? // If r = −0.7, what share of the variation in y does the line explain?
> r^2 = (−0.7)^2 = 0.49
> 49%
! 잔차를 ŷ − y 로 구하기 → 실제 − 예상, 곧 y − ŷ 입니다. // Taking residuals as ŷ − y. It is actual − predicted: y − ŷ.
! r = 0 이면 아무 관계도 없다고 하기 → 직선 관계가 없을 뿐, 휘어진 관계는 있을 수 있습니다. // Saying r = 0 means no relation. It only means no straight-line relation; a curve is possible.
o 회귀직선은 언제나 점 (x̄, ȳ)를 지난다. // The regression line always passes through (x̄, ȳ).
x r = −0.9 는 r = 0.5 보다 약한 관계이다. → 부호는 방향일 뿐, 0.9가 더 강합니다. // r = −0.9 is weaker than r = 0.5. → The sign is only direction; 0.9 is stronger.
o x의 단위를 cm에서 m로 바꾸어도 r은 같다. // Changing x from cm to m does not change r.`;

  /* ---------- 유도 과정과 기원 ---------- */
  W.st1 = `
# 비례 층화추출의 사람 수 // Sizes in a proportional stratified sample
@ key:1
> 뽑는 비율 = {n|N} || sampling fraction = {n|N} :: 전체 N명 가운데 n명 // n out of all N
> A층에서 뽑는 수 = (A층의 사람 수) × {n|N} || from stratum A = (size of A) × {n|N} :: 모든 층에 같은 비율을 쓴다 // Use the same fraction in every stratum
> 더하면 N × {n|N} = n || total N × {n|N} = n :: 층의 사람 수를 모두 더하면 N // The strata add to N
* 1936년 미국의 한 잡지는 200만 명이 넘는 답을 모으고도 대통령 선거를 틀리게 예측했습니다. 전화번호부와 자동차 등록부로 사람을 골라 치우쳤기 때문이에요. // In 1936 an American magazine collected over two million answers and still predicted the election wrongly: names came from phone books and car lists, so the sample was one-sided.
# 왜 무작위로 배정할까 // Why assign at random
@ con:1
> 차이 = 처리의 효과 + 원래 있던 차이 + 우연 || difference = effect + earlier differences + chance :: 두 집단의 결과가 다른 까닭은 세 가지 // Three reasons results differ
> 무작위 배정 → 원래 있던 차이 ≈ 0 || random assignment → earlier differences ≈ 0 :: 나이, 건강, 습관이 고르게 섞인다 // Age, health and habits mix evenly
> 우연은 p-값으로 잰다 || measure chance with a p-value :: 남는 것은 처리의 효과 // What remains is the effect
* 피셔는 1920년대 영국의 농업 연구소에서 밭마다 비료를 무작위로 정하는 방법을 만들었습니다. 홍차에 우유를 먼저 넣었는지 맛으로 알 수 있다는 사람을 시험한 이야기도 유명해요. // Fisher developed random assignment in the 1920s at an English farm research station, giving fertilizers to plots at random. He is also famous for testing a person who claimed to taste whether milk went in before the tea.`;

  W.st2 = `
# p̂의 평균과 표준편차 // Mean and standard deviation of p̂
@ con:0
> X ~ B(n, p) → E(X) = np,  σ(X) = √(np(1 − p)) :: 찬성한 사람 수는 이항분포 // The number of yes answers is binomial
> p̂ = {X|n} :: 비율은 n으로 나눈 것 // The proportion divides by n
> E(p̂) = {np|n} = p :: 평균도 n으로 나눈다 // The mean divides by n
> σ(p̂) = {√(np(1 − p))|n} = √({p(1 − p)|n}) :: 표준편차도 n으로 나누어 정리 // So does the standard deviation; simplify
* 드무아브르는 1733년에 동전 던지기 같은 이항분포가 종 모양 곡선에 가까워짐을 밝혔습니다. 여론조사의 "오차범위"가 바로 이 식에서 나와요. // In 1733 de Moivre showed that binomial counts, like coin tosses, approach the bell curve. The margin of error in polls comes from this formula.
# 95% 신뢰구간 // The 95% interval
@ con:1
> P(−1.96 ≤ {p̂ − p|SE} ≤ 1.96) = 0.95 :: 정규분포의 가운데 95% (SE는 표준오차) // The middle 95% of the normal curve (SE is the standard error)
> −1.96 SE ≤ p̂ − p ≤ 1.96 SE :: SE를 곱한다 // Multiply by SE
> p̂ − 1.96 SE ≤ p ≤ p̂ + 1.96 SE :: p만 가운데 남긴다 // Leave p alone in the middle
* 네이만이 1937년에 신뢰구간이라는 생각을 발표했습니다. "구간이 p를 잡을 비율"로 뜻을 분명히 했어요. // Neyman introduced confidence intervals in 1937, making clear that the level is how often the intervals catch p.
# 필요한 표본의 크기 // Sample size needed
@ key:4
> z × √({p̂(1 − p̂)|n}) ≤ E :: 오차한계가 E 이하 // The margin is at most E
> {z^2 × p̂(1 − p̂)|n} ≤ E^2 :: 양쪽을 제곱 // Square both sides
> n ≥ ({z|E})^2 × p̂(1 − p̂) :: n에 대해 푼다 // Solve for n
> p̂(1 − p̂) ≤ 0.25 :: p̂ = 0.5 일 때 가장 크므로 모르면 0.5를 넣는다 // Largest at p̂ = 0.5, so use that when unsure
* 그래서 여론조사는 보통 1000명쯤 묻습니다. 95% 신뢰도에서 오차가 약 3%포인트예요. 나라의 인구가 아주 많아도 거의 같은 수면 됩니다! // That is why polls ask about 1000 people: the 95% margin is about 3 points. Even for a huge country, nearly the same number is enough!`;

  W.st3 = `
# z 통계량 // The z statistic
@ key:1
> p̂의 평균 = p₀,  표준편차 = √({p₀(1 − p₀)|n}) || mean of p̂ = p₀,  sd = √({p₀(1 − p₀)|n}) :: H₀가 참이라고 놓는다 // Assume H₀ is true
> z = (p̂ − 평균) ÷ 표준편차 || z = (p̂ − mean) ÷ sd :: 표준화 // Standardize
> z = {p̂ − p₀|√(p₀(1 − p₀) ÷ n)} :: 표준편차 몇 개만큼 떨어졌는지 // How many standard deviations away
* 네이만과 이건 피어슨이 1930년쯤 두 가설과 두 가지 오류를 함께 따지는 방법을 만들었습니다. 재판에서 "무죄로 보고 시작한다"는 것과 같은 생각이에요. // Neyman and Egon Pearson built the theory of two hypotheses and two errors around 1930. It works like a court: innocent until the evidence is strong.
# 합동표본비율 // The pooled proportion
@ key:4
> H₀: p₁ = p₂ = p :: 두 집단의 비율이 같다고 놓는다 // Suppose both groups share one p
> p̂ = {x₁ + x₂|n₁ + n₂} :: 그렇다면 자료를 모두 합친 것이 가장 좋은 추정 // Then all the data together estimate it best
> V(p̂₁ − p̂₂) = {p(1 − p)|n₁} + {p(1 − p)|n₂} :: 서로 독립이면 차이의 분산은 분산의 합 // For independent samples the variances add
> = p(1 − p)(1/n₁ + 1/n₂) :: 묶고 p에 p̂을 넣는다 // Factor, then put p̂ for p
* 새 약과 가짜 약(위약)을 비교하는 의학 실험, 웹사이트의 두 화면을 비교하는 A/B 시험이 모두 이 검정을 씁니다. // Medical trials comparing a drug with a placebo, and website A/B tests, both use this.
# 검정력은 왜 1 − β 일까 // Why power is 1 − β
@ con:1
> 실제로 H₀가 거짓일 때 || when H₀ is really false :: 할 수 있는 판단은 두 가지 // Two decisions are possible
> P(기각하지 못함) = β || P(fail to reject) = β :: 제2종 오류 // Type II error
> P(기각) = 1 − β || P(reject) = 1 − β :: 두 확률의 합은 1 // The two chances add to 1
* 유의수준 0.05는 피셔가 편하다고 쓴 뒤 널리 퍼진 관습입니다. 자연의 법칙은 아니에요. // The 0.05 level is a habit that spread after Fisher called it convenient. It is not a law of nature.`;

  W.st4 = `
# 기대도수 // Expected counts
@ con:0
> P(행) = {행의 합|전체},  P(열) = {열의 합|전체} || P(row) = {row total|total},  P(column) = {column total|total}
> P(행이면서 열) = P(행) × P(열) || P(row and column) = P(row) × P(column) :: H₀: 서로 독립이면 곱한다 // H₀: independent, so multiply
> E = 전체 × P(행) × P(열) || E = total × P(row) × P(column) :: 사람 수로 바꾼다 // Turn it into a count
> E = {(행의 합) × (열의 합)|전체} || E = {(row total) × (column total)|total} :: 전체 하나가 약분된다 // One total cancels
* 칼 피어슨이 1900년에 카이제곱 검정을 발표했습니다. 주사위가 공평한지, 유전 법칙이 맞는지를 숫자로 따질 수 있게 되었어요. // Karl Pearson published the chi-square test in 1900. It let people check with numbers whether dice are fair or a law of heredity fits.
# 자유도 (행 − 1)(열 − 1) // Degrees of freedom (r − 1)(c − 1)
@ key:3
> 한 줄에서 마지막 칸은 저절로 정해진다 || the last cell of a row is forced :: 가로 합이 정해져 있으므로 // The row total is fixed
> 한 열에서도 마지막 칸은 저절로 정해진다 || the last cell of a column is forced :: 세로 합이 정해져 있으므로 // The column total is fixed
> (행 − 1)(열 − 1) || (rows − 1)(columns − 1) :: 마음대로 채울 수 있는 칸의 수 // The number of cells we can fill freely
* 피어슨은 처음에 자유도를 잘못 세었고, 1922년에 피셔가 바로잡았습니다. 큰 학자도 실수를 해요! // Pearson first counted the degrees of freedom wrongly; Fisher corrected it in 1922. Great scholars make mistakes too!
# 왜 E로 나눌까 // Why divide by E
@ key:2
> 10명 예상에서 5명 차이: {25|10} = 2.5 || off by 5 when expecting 10: {25|10} = 2.5 :: 절반이나 어긋났다 // Off by half
> 1000명 예상에서 5명 차이: {25|1000} = 0.025 || off by 5 when expecting 1000: {25|1000} = 0.025 :: 거의 맞았다 // Almost right
> χ^2 = Σ {(O − E)^2|E} :: 예상한 크기에 견주어 어긋난 정도를 모은다 // Add the gaps relative to what was expected
* χ는 그리스 문자 "카이"입니다. 제곱을 더해 만든 값이라 χ^2 이라고 써요. // χ is the Greek letter chi. The statistic adds squares, so it is written χ^2.`;

  W.st5 = `
# t 통계량 // The t statistic
@ con:0
> z = {x̄ − μ₀|σ ÷ √(n)} :: σ를 알면 정규분포 // With σ known this is normal
> t = {x̄ − μ₀|s ÷ √(n)} :: σ를 모르니 s로 바꾼다 // σ is unknown, so replace it with s
> s는 표본마다 달라진다 → 꼬리가 두꺼워진다 || s changes from sample to sample → fatter tails :: 그래서 t-분포를 쓴다 // So we use the t-distribution
* 고셋은 아일랜드의 기네스 맥주 회사에서 보리를 연구하며 작은 표본을 다루는 이 방법을 찾았습니다. 회사 규칙 때문에 1908년에 "Student"라는 이름으로 발표했어요. // Gosset found this while studying barley at the Guinness brewery in Dublin, where samples were small. Company rules made him publish in 1908 under the name “Student”.
# 두 표본의 표준오차 // Standard error for two samples
@ key:5
> V(x̄₁) = {σ₁^2|n₁},  V(x̄₂) = {σ₂^2|n₂} :: 표본평균의 분산 // Variance of each mean
> V(x̄₁ − x̄₂) = V(x̄₁) + V(x̄₂) :: 서로 독립이면 빼도 분산은 더해진다 // Independent: variances add even when subtracting
> SE = √({s₁^2|n₁} + {s₂^2|n₂}) :: σ 대신 s, 그리고 제곱근 // Use s for σ and take the root
* 피타고라스 정리와 닮았지요? 서로 독립인 흔들림은 직각으로 만나는 두 변처럼 더해집니다. // It looks like Pythagoras: independent wobbles add like the two legs of a right triangle.
# 왜 n − 1 일까 // Why n − 1
@ key:1
> (x₁ − x̄) + (x₂ − x̄) + … + (xₙ − x̄) = 0 :: 편차의 합은 언제나 0 // Deviations always add to 0
> n − 1 개를 알면 마지막 하나가 정해진다 || knowing n − 1 of them fixes the last :: 자유로운 정보는 n − 1 개 // Only n − 1 are free
> s^2 = {Σ(x − x̄)^2|n − 1} :: 그래서 n − 1 로 나눈다 // So divide by n − 1
* 이렇게 나누면 분산을 평균적으로 딱 맞게 어림합니다. 독일의 베셀 이름을 따서 "베셀 보정"이라고 불러요. // Dividing this way estimates the variance correctly on average. It is called Bessel’s correction after the German astronomer.`;

  W.st6 = `
# 왜 (x̄, ȳ)를 지날까 // Why the line passes through (x̄, ȳ)
@ key:2
> Σ(y − a − bx)^2 을 가장 작게 || make Σ(y − a − bx)^2 smallest :: 잔차의 제곱의 합 // The sum of squared residuals
> Σ(y − a − bx) = 0 :: a로 미분해서 0 (a의 이차식의 꼭짓점) // Derivative in a is 0 (vertex of a quadratic in a)
> nȳ − na − bnx̄ = 0 :: Σy = nȳ, Σx = nx̄
> a = ȳ − bx̄ :: n으로 나눈다. 곧 ȳ = a + bx̄ // Divide by n: that is, ȳ = a + bx̄
* 르장드르가 1805년에 혜성의 길을 계산하려고 최소제곱법을 발표했습니다. 가우스는 자기가 1795년부터 썼다고 해서 다툼이 있었어요. // Legendre published least squares in 1805 to work out the paths of comets. Gauss claimed to have used it since 1795, and a quarrel followed.
# 기울기 b = r × {s_y|s_x} // Slope b = r × {s_y|s_x}
@ con:0
> X = {x − x̄|s_x},  Y = {y − ȳ|s_y} :: 두 변수를 표준화한다 // Standardize both variables
> ΣX^2 = ΣY^2 = n − 1,  ΣXY = (n − 1)r :: s와 r을 정한 방법에서 // From the definitions of s and r
> Σ(Y − mX)^2 = (n − 1)(1 − 2mr + m^2) :: 펼쳐서 정리 // Expand and tidy
> m = r :: m의 이차식은 m = r 에서 가장 작다 // This quadratic in m is smallest at m = r
> {ŷ − ȳ|s_y} = r × {x − x̄|s_x} → b = r × {s_y|s_x} :: 원래 단위로 되돌린다 // Go back to the original units
* 골턴은 1886년에 키 큰 부모의 아이는 부모보다 평균 쪽에 가깝다는 것을 보고 "평균으로의 회귀"라고 불렀습니다. 회귀라는 이름이 여기서 왔어요. r은 늘 1 이하라서 그렇습니다. // In 1886 Galton noticed that children of tall parents are closer to average than their parents and called it regression towards the mean. That is where the name comes from: r is never above 1.
# r² 의 뜻 // The meaning of r²
@ key:4
> Σ(Y − rX)^2 = (n − 1)(1 − 2r^2 + r^2) :: 위의 식에 m = r // Put m = r above
> = (n − 1)(1 − r^2) :: 직선을 쓰고도 남은 흔들림 // The variation left after using the line
> 처음 흔들림 = n − 1 || variation at the start = n − 1 :: 직선이 없을 때 // Without the line
> 설명된 비율 = 1 − (1 − r^2) = r^2 || share explained = 1 − (1 − r^2) = r^2
* 칼 피어슨이 1890년대에 골턴의 생각을 이어받아 r의 식을 다듬었습니다. // Karl Pearson built on Galton’s idea and shaped the formula for r in the 1890s.`;

  Object.assign(MS.comic, {
    st1: [['🍲', 'N', '맛을 보고 싶어요.', 'We want to taste a pot of soup.'], ['🥄', '🎲', '잘 저어야 해요!', 'Stir it well: that is randomness!'], ['😋', 'n', '한 숟가락이면 충분!', 'One spoon is enough!'], ['🎉', 'n → N', '냄비 전체의 맛을 알았어요.', 'Now we know the whole pot.']],
    st2: [['🐟', 'p = ?', '물고기가 어디 있을까?', 'Where is the fish?'], ['🎣', 'p̂ = 0.5', '작살로는 놓치기 쉬워요.', 'A spear easily misses.'], ['🕸️', '0.5 ± 0.098', '그물을 던져요!', 'Throw a net!'], ['🎉', '(0.402, 0.598)', '100번에 95번쯤 잡혀요.', 'It works about 95 times in 100.']],
    st3: [['🪙', 'H₀: p = 0.5', '공평한 동전이라고 믿어요.', 'We trust the coin is fair.'], ['😮', '{60|100}', '앞면이 60번이나?', '60 heads in 100?'], ['📏', 'z = 2', '표준편차 2개만큼 멀어요.', '2 standard deviations away.'], ['🎉', '0.0456 < 0.05', '공평하다고 보기 어려워요!', 'Hard to call it fair!']],
    st4: [['🍕', '30 : 20', '1반은 피자를 더 골랐어요.', 'Class 1 chose more pizza.'], ['🤔', 'E = 25', '똑같다면 25명일 텐데.', 'With no difference it would be 25.'], ['➗', '{(30 − 25)^2|25} = 1', '어긋난 점수는 1점.', 'This cell scores 1.'], ['🎉', 'χ^2', '모든 칸의 점수를 더해요!', 'Add the scores of all cells!']],
    st5: [['🌾', 'n = 16', '보리를 조금만 재 봤어요.', 'We measured just a little barley.'], ['😟', 'σ = ?', '진짜 σ를 몰라요.', 'We do not know σ.'], ['🔔', 's → t', 's를 쓰고 두꺼운 종으로!', 'Use s and the fatter bell!'], ['🎉', 't = {53 − 50|2} = 1.5', '작은 표본도 문제없어요.', 'Small samples are no problem.']],
    st6: [['📍', '(x, y)', '점들이 흩어져 있어요.', 'Dots are scattered about.'], ['📏', 'ŷ = a + bx', '줄 하나를 놓아요.', 'Lay down one line.'], ['🟥', 'Σ(y − ŷ)^2', '어긋난 만큼 네모를 그려요.', 'Draw a square for each gap.'], ['🎉', 'b = r × {s_y|s_x}', '네모의 합이 가장 작은 줄!', 'The line with the least total area!']]
  });
  for (let i = 1; i < 7; i++) MS.canada['st' + i] = ['AP Statistics', 'AP·IB 과목에서만 배워요', 'Taught only in AP and IB'];
})(typeof window !== 'undefined' ? window : globalThis);
