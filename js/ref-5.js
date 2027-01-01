/* 자료실: 확률과 통계. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(['sta', String.raw`
@normal | 🔔 | 표준정규분포표 // Standard normal table
= h3u3:4,5,6 st2:2,3 st3:2,3 st5:1
> X가 평균 m, 표준편차 σ인 정규분포를 따르면 Z = {X − m|σ} 로 바꾸어 표에서 찾아요. // If X is normal with mean m and standard deviation σ, change it to Z = {X − m|σ} and use the table.
* normaltool
# P(0 ≤ Z ≤ z) 표 // Table of P(0 ≤ Z ≤ z)
> z = 1.96 은 왼쪽에서 1.9, 위에서 6을 찾아요: 0.4750. // For z = 1.96, find 1.9 on the left and 6 on top: 0.4750.
* normal
# 표에서 읽는 법 (z > 0) // Reading other areas (z > 0)
| 구할 확률~Probability | 계산~How
- P(Z ≤ z) | 0.5 + 표의 값~0.5 + table value
- P(Z ≥ z) | 0.5 − 표의 값~0.5 − table value
- P(−z ≤ Z ≤ z) | 2 × 표의 값~2 × table value
- P(a ≤ Z ≤ b), 0 < a < b | (b의 값) − (a의 값)~(value at b) − (value at a)
# 1, 2, 3 표준편차 // Within 1, 2 and 3 standard deviations
| 범위~Range | 들어 있는 비율~Share inside
- m ± σ | 68.3%
- m ± 2σ | 95.4%
- m ± 3σ | 99.7%
! AP 시험의 표는 왼쪽 끝부터의 넓이 P(Z ≤ z)를 줘요. 이 표의 값에 0.5를 더한 수예요. // The AP exam table gives the area from the far left, P(Z ≤ z). That is this table’s value plus 0.5.

@zstar | 🎚️ | 신뢰구간에 쓰는 z* 와 공식 // z* values and confidence intervals
= h3u3:5,6 st2:1,2,3,4,5,6 st3:3 st5:3,6
* zstar
# 신뢰구간 // Confidence intervals
| 추정할 것~Estimating | 신뢰구간~Interval
- 모평균 (σ를 앎)~mean (σ known) | x̄ ± z* × {σ|√(n)}
- 모평균 (σ를 모름)~mean (σ unknown) | x̄ ± t* × {s|√(n)}, 자유도 n − 1~x̄ ± t* × {s|√(n)}, df = n − 1
- 비율~proportion | p̂ ± z* × √({p̂(1 − p̂)|n})
- 두 비율의 차~difference of proportions | (p̂₁ − p̂₂) ± z* × √({p̂₁(1 − p̂₁)|n₁} + {p̂₂(1 − p̂₂)|n₂})
- 두 평균의 차~difference of means | (x̄₁ − x̄₂) ± t* × √({s₁^2|n₁} + {s₂^2|n₂})
# 표본의 크기 정하기 (오차 한계 E) // Choosing a sample size (margin of error E)
| 추정할 것~Estimating | 필요한 n~Needed n
- 모평균~mean | n ≥ ({z*σ|E})^2
- 비율~proportion | n ≥ ({z*|E})^2 × p(1 − p), p를 모르면 0.5~n ≥ ({z*|E})^2 × p(1 − p), use 0.5 if p is unknown
> 오차를 반으로 줄이려면 표본이 4배 필요해요. // To halve the margin of error you need 4 times the sample.

@ttable | 🍵 | t-분포표 // t-distribution table
= st5:1,2,3,4,5,6 st6:3
> 자유도를 왼쪽에서 찾아요. 위의 수는 오른쪽 꼬리의 확률이고, 그 아래 %는 신뢰구간의 신뢰도예요. // Find the degrees of freedom on the left. The top number is the right-tail area and the % is the matching confidence level.
* ttable
| 상황~Situation | 자유도~Degrees of freedom
- 한 표본, 짝지은 자료~one sample, paired data | n − 1
- 회귀직선의 기울기~slope of a regression line | n − 2
- 두 표본 (손으로 할 때)~two samples (by hand) | n₁ − 1 과 n₂ − 1 중 작은 쪽~the smaller of n₁ − 1 and n₂ − 1

@chitable | 🧮 | 카이제곱 분포표와 검정 // Chi-square table and tests
= st4:1,2,3,4,5 ib8:1,2
> 표의 값보다 χ^2 이 크면 그 유의수준에서 H₀을 기각해요. // If χ^2 is larger than the table value, reject H₀ at that level.
* chitable
| 검정~Test | 기대도수~Expected count | 자유도~Degrees of freedom
- 적합도~goodness of fit | n × p | 칸의 수 − 1~cells − 1
- 독립성, 동질성~independence, homogeneity | {(행의 합) × (열의 합)|전체}~{(row total) × (column total)|grand total} | (행 − 1)(열 − 1)~(rows − 1)(columns − 1)
> χ^2 = ∑ {(O − E)^2|E}, O는 관찰한 수, E는 기대한 수예요. 기대도수가 모두 5 이상인지 먼저 확인해요. // χ^2 = ∑ {(O − E)^2|E}, with O observed and E expected. First check that every expected count is at least 5.

@binomtab | 🪙 | 이항분포표 // Binomial probability table
= h3u2:6 h3u3:3 ib9:1
> P(X = k) = nCk p^k (1 − p)^(n − k) 의 값이에요. 평균은 np, 분산은 np(1 − p)예요. // Values of P(X = k) = nCk p^k (1 − p)^(n − k). The mean is np and the variance is np(1 − p).
# n = 5 // n = 5
* binom 5
# n = 10 // n = 10
* binom 10
! p가 0.5보다 크면 성공과 실패를 바꿔 읽어요: P(X = k, p) = P(X = n − k, 1 − p). // For p above 0.5, swap success and failure: P(X = k, p) = P(X = n − k, 1 − p).

@poisson | ☎️ | 푸아송 분포표 // Poisson probability table
= ib9:1,2
> P(X = k) = {m^k|k!} e^(−m) 의 값이에요. 평균과 분산이 모두 m이에요. // Values of P(X = k) = {m^k|k!} e^(−m). The mean and the variance are both m.
* poisson
| 알아 둘 것~Good to know | 식~Formula
- 독립인 둘의 합~sum of independent variables | 평균 a와 b → 평균 a + b~means a and b → mean a + b
- 시간을 k배로~time × k | 평균도 k배~mean × k
- 이항분포의 어림 (n이 크고 p가 작음)~approximates a binomial (large n, small p) | m = np

@problaw | 🎰 | 확률의 법칙 // Rules of probability
= g2u9:1,4,5 h3u2:1,2,3,4,5,6 ib4:1,2
| 이름~Name | 식~Formula
- 확률~probability | {원하는 경우의 수|모든 경우의 수}, 0 ≤ P ≤ 1~{favourable outcomes|all outcomes}, 0 ≤ P ≤ 1
- 여사건~complement | P(Aᶜ) = 1 − P(A)
- 덧셈정리~addition rule | P(A∪B) = P(A) + P(B) − P(A∩B)
- 배반사건~mutually exclusive | P(A∩B) = 0
- 조건부확률~conditional | P(B∣A) = {P(A∩B)|P(A)}
- 곱셈정리~multiplication rule | P(A∩B) = P(A)P(B∣A)
- 독립~independent | P(A∩B) = P(A)P(B)
- 독립시행~repeated trials | nCr p^r (1 − p)^(n − r)
- 전체 확률~total probability | P(A) = P(B)P(A∣B) + P(Bᶜ)P(A∣Bᶜ)
- 베이즈 정리~Bayes’ theorem | P(B∣A) = {P(B)P(A∣B)|P(A)}
# 연속하여 뽑기 // Drawing twice
| 방법~Method | 둘째 번의 확률~Second probability
- 다시 넣음~with replacement | 처음과 같음 (독립)~same as the first (independent)
- 다시 넣지 않음~without replacement | 전체가 하나 줄어듦 (종속)~one fewer in total (dependent)
# 주사위 두 개의 눈의 합 (36가지) // Sum of two dice (36 outcomes)
* dice
# 트럼프 카드 52장 // A deck of 52 cards
| 무엇~What | 장수~Count
- 무늬 하나 (♠ ♥ ♦ ♣)~one suit (♠ ♥ ♦ ♣) | 13
- 빨간 카드~red cards | 26
- 그림 카드 (J, Q, K)~face cards (J, Q, K) | 12
- 에이스~aces | 4

@dists | 📊 | 확률분포 한눈에 보기 // Probability distributions at a glance
= h3u3:1,2,3,4,5 ib4:3,4 ib9:1,2 st2:2
| 분포~Distribution | 확률~Probability | 평균~Mean | 분산~Variance
- 이산확률변수~discrete | P(X = x), 합은 1~P(X = x), sum 1 | ∑xp | ∑x^2 p − (평균)^2~∑x^2 p − (mean)^2
- 연속확률변수~continuous | ∫[a, b] f(x) dx, 전체 1~∫[a, b] f(x) dx, total 1 | ∫ xf(x) dx | ∫ x^2 f(x) dx − (평균)^2~∫ x^2 f(x) dx − (mean)^2
- 이항분포 B(n, p)~binomial B(n, p) | nCk p^k (1 − p)^(n − k) | np | np(1 − p)
- 기하분포~geometric | (1 − p)^(k − 1) p | {1|p} | {1 − p|p^2}
- 푸아송분포 Po(m)~Poisson Po(m) | {m^k|k!} e^(−m) | m | m
- 균등분포 [a, b]~uniform [a, b] | {1|b − a} | {a + b|2} | {(b − a)^2|12}
- 정규분포 N(m, σ^2)~normal N(m, σ^2) | 표준정규분포표~normal table | m | σ^2
- 표본평균 X̄~sample mean X̄ | n이 크면 정규분포에 가까움~close to normal for large n | m | {σ^2|n}
- 표본비율 p̂~sample proportion p̂ | n이 크면 정규분포에 가까움~close to normal for large n | p | {p(1 − p)|n}
# 바꾼 확률변수 // Changing the variable
| 식~Formula | 조건~Condition
- E(aX + b) = aE(X) + b | 언제나~always
- V(aX + b) = a^2 V(X) | 언제나~always
- E(X + Y) = E(X) + E(Y) | 언제나~always
- V(X ± Y) = V(X) + V(Y) | X, Y가 독립~X, Y independent
# 연속확률변수의 중앙값과 최빈값 // Median and mode of a continuous variable
| 이름~Name | 구하는 법~How
- 중앙값 M~median M | M까지의 넓이 = {1|2}~area up to M = {1|2}
- 최빈값~mode | f(x)가 가장 큰 x~x where f(x) is largest

@describe | 📋 | 자료를 나타내는 값 // Describing data
= g1u10:1,2,3,4 g3u7:1,2,3,4 h3u3:2
| 이름~Name | 구하는 법~How
- 평균~mean | {자료의 합|자료의 수}~{sum|number of values}
- 중앙값~median | 작은 것부터 늘어놓아 가운데 값. 짝수 개면 가운데 둘의 평균~middle value in order; for an even count, average the middle two
- 최빈값~mode | 가장 많이 나온 값. 여러 개일 수도 있음~most frequent value; there may be several
- 범위~range | 최댓값 − 최솟값~maximum − minimum
- 편차~deviation | 값 − 평균. 모두 더하면 0~value − mean; they add to 0
- 분산~variance | 편차의 제곱의 평균 = (제곱의 평균) − (평균)^2~mean of squared deviations = (mean of squares) − (mean)^2
- 표준편차~standard deviation | √(분산)~√(variance)
- 표본의 분산~sample variance | 편차의 제곱의 합 ÷ (n − 1)~sum of squared deviations ÷ (n − 1)
- 사분위수~quartiles | Q1, Q3: 아래 절반과 위 절반의 중앙값~Q1, Q3: medians of the lower and upper halves
- 사분위수 범위~interquartile range | Q3 − Q1
- 이상값 판정~outlier rule | Q1 − 1.5 × IQR 보다 작거나 Q3 + 1.5 × IQR 보다 큼~below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR
- 상대도수~relative frequency | {도수|전체 도수}, 합은 1~{frequency|total}, they add to 1
# 상자그림 // Box plot
* fig bx; 2,5,8,10,15
# 자료를 똑같이 바꾸면 // Changing every value
| 바꾸기~Change | 평균~Mean | 분산~Variance | 표준편차~Standard deviation
- 모두 + b~all + b | + b | 그대로~same | 그대로~same
- 모두 × a~all × a | × a | × a^2 | × ∣a∣
# 어떤 대푯값이 좋을까 // Which average?
| 자료~Data | 알맞은 값~Use
- 고르게 퍼져 있음~evenly spread | 평균~mean
- 아주 크거나 작은 값이 있음~has extreme values | 중앙값~median
- 옷 크기, 좋아하는 색처럼 고르는 것~choices such as sizes or colours | 최빈값~mode

@regress | 🖇️ | 상관과 회귀직선 // Correlation and regression
= st6:1,2,3,4,5,6 g3u7:5 pc2:4
| 이름~Name | 식~Formula
- 상관계수~correlation | r = {1|n − 1} ∑ ({x − x̄|s_x})({y − ȳ|s_y})
- 회귀직선~regression line | ŷ = a + bx
- 기울기~slope | b = r × {s_y|s_x}
- y절편~intercept | a = ȳ − bx̄
- 지나는 점~always passes through | (x̄, ȳ)
- 잔차~residual | 실제 y − 예상 ŷ~actual y − predicted ŷ
- 결정계수~coefficient of determination | r^2: y의 변동 가운데 직선이 설명하는 비율~r^2: share of the variation in y explained by the line
# r 읽기 (대략) // Reading r (rough guide)
| ∣r∣ | 직선 관계~Linear relationship
- 0.8 ~ 1 | 강함~strong
- 0.5 ~ 0.8 | 보통~moderate
- 0 ~ 0.5 | 약함~weak
# 조심할 점 // Be careful
| 상황~Situation | 까닭~Why
- 상관이 있어도~a strong correlation | 원인이라고 말할 수 없음~does not prove a cause
- 자료 범위 밖을 예측~predicting outside the data | 같은 관계가 이어진다는 보장이 없음~the pattern may not continue
- 이상값~outliers | 하나로도 r과 직선이 크게 바뀜~one point can change r and the line a lot

@spearman | 🏅 | 스피어만 순위상관과 기각값 // Spearman’s rank correlation
= ib8:3,4 st6:2
| 순서~Step | 할 일~Do
- 1 | 두 자료에 각각 순위를 매김. 같은 값은 순위의 평균~rank each list; ties share the average rank
- 2 | 순위의 차 d를 구함~find the differences d
- 3 | 같은 순위가 없으면 rₛ = 1 − {6∑d^2|n(n^2 − 1)}~if no ties, rₛ = 1 − {6∑d^2|n(n^2 − 1)}
- 4 | 같은 순위가 있으면 순위끼리 상관계수 r을 구함~with ties, find r of the ranks
# 기각값: ∣rₛ∣가 이 값 이상이면 관계가 있다고 봄 // Critical values: a relationship if ∣rₛ∣ is at least this
* spearman
> 순위를 나열하는 모든 경우를 세어 구한 값이에요. // Found by counting every possible order of the ranks.

@testflow | 🧑‍⚖️ | 가설검정의 차례와 통계량 // Hypothesis testing
= st3:1,2,3,4,5 st5:4,5,6 st4:4 ib8:2
| 차례~Step | 할 일~Do
- 1 | 가설: H₀은 "차이 없음" (=), Hₐ는 보이고 싶은 것 (≠, <, >)~hypotheses: H₀ says no difference (=), Hₐ is what you suspect (≠, <, >)
- 2 | 조건 확인: 무작위, 독립 (표본이 모집단의 10% 이하), 충분한 크기~check conditions: random, independent (sample at most 10% of population), large enough
- 3 | 검정통계량과 p-값 계산~compute the statistic and the p-value
- 4 | p < α 이면 H₀ 기각, 아니면 기각하지 못함~if p < α reject H₀, otherwise fail to reject
- 5 | 처음 상황의 말로 결론~state the conclusion in context
# 검정통계량 // Test statistics
| 검정~Test | 통계량~Statistic
- 비율 하나~one proportion | z = {p̂ − p₀|√(p₀(1 − p₀) ÷ n)}
- 비율 둘 (합친 비율 p̂)~two proportions (pooled p̂) | z = {p̂₁ − p̂₂|√(p̂(1 − p̂)(1/n₁ + 1/n₂))}
- 평균 하나~one mean | t = {x̄ − μ₀|s ÷ √(n)}
- 짝지은 자료~paired data | t = {d̄|s_(d) ÷ √(n)}
- 평균 둘~two means | t = {x̄₁ − x̄₂|√(s₁^2/n₁ + s₂^2/n₂)}
- 도수~counts | χ^2 = ∑ {(O − E)^2|E}
# 두 가지 오류 // Two kinds of error
| 사실~Truth | H₀을 기각~Reject H₀ | 기각하지 않음~Do not reject
- H₀이 참~H₀ is true | 제1종 오류 (확률 α)~Type I error (probability α) | 옳음~correct
- H₀이 거짓~H₀ is false | 옳음 (검정력 1 − β)~correct (power 1 − β) | 제2종 오류 (확률 β)~Type II error (probability β)
> 검정력은 표본이 클수록, α가 클수록, 실제 차이가 클수록 커져요. // Power grows with a larger sample, a larger α and a larger real difference.

@sampling | 🧺 | 표본 뽑기와 실험 설계 // Sampling and experiments
= st1:1,2,3,4,5 h3u3:5
| 방법~Method | 하는 일~How | 좋은 점~Strength
- 단순무작위~simple random | 모두에게 같은 기회, 번호를 뽑음~everyone has an equal chance, draw numbers | 가장 공정함~fairest
- 층화~stratified | 비슷한 무리로 나눈 뒤 무리마다 뽑음~split into similar groups, sample each | 모든 무리가 들어감~every group is included
- 집락 (군집)~cluster | 섞인 무리를 통째로 뽑음~choose whole mixed groups | 싸고 빠름~cheap and quick
- 계통~systematic | k번째마다~every kth person | 하기 쉬움~easy to do
# 편향 // Bias
| 종류~Type | 예~Example
- 자발적 응답~voluntary response | 하고 싶은 사람만 답하는 설문~only people who care reply
- 편의 추출~convenience | 가까운 친구에게만 물음~asking only nearby friends
- 포함 부족~undercoverage | 전화가 없는 집이 빠짐~homes without phones are missed
- 무응답~nonresponse | 뽑혔지만 답하지 않음~chosen but did not answer
- 질문의 표현~question wording | 한쪽 답으로 이끄는 질문~a question that pushes one answer
# 좋은 실험의 조건 // A good experiment
| 조건~Principle | 뜻~Meaning
- 비교~comparison | 대조군을 둠~has a control group
- 무작위 배정~random assignment | 누가 어느 쪽인지 제비로 정함~chance decides who gets what
- 반복~replication | 여러 사람에게 함~uses enough subjects
- 통제~control | 다른 조건을 같게 함~keeps everything else the same
# 무엇을 결론 내릴 수 있나 // What you can conclude
| 무엇을 했나~What was done | 할 수 있는 말~You may say
- 무작위로 뽑음~random sampling | 모집단 전체에 대해 말함~applies to the whole population
- 무작위로 배정함~random assignment | 원인과 결과를 말함~shows cause and effect

@markov | 🔄 | 마르코프 연쇄 // Markov chains
= ib9:3,4 ib10:3
| 이름~Name | 내용~Statement
- 전이행렬 T~transition matrix T | 열은 지금, 행은 다음. 각 열의 합은 1~columns: now, rows: next. Each column adds to 1
- 한 단계 뒤~after one step | s₁ = Ts₀
- n단계 뒤~after n steps | sₙ = Tⁿs₀
- 안정 상태~steady state | Ts = s, s의 합은 1~Ts = s, entries of s add to 1
# 두 상태일 때 // With two states
| T | 안정 상태~Steady state
- ⟦1−a,b;a,1−b⟧ | ({b|a + b}, {a|a + b})
`]);
