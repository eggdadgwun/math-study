/* 자료실: 함수와 방정식. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(['fun', String.raw`
@eqrules | ⚖️ | 등식과 부등식의 성질 // Rules for equations and inequalities
= g1u4:1,2,3,4 g2u3:1,2,3,4 h1u2:6
| 할 일~Do to both sides | 등식 a = b~Equation a = b | 부등식 a < b~Inequality a < b
- 같은 수를 더하거나 뺌~add or subtract c | a ± c = b ± c | a ± c < b ± c
- 양수를 곱하거나 나눔 (c > 0)~multiply or divide by c > 0 | ac = bc | ac < bc
- 음수를 곱하거나 나눔 (c < 0)~multiply or divide by c < 0 | ac = bc | ac > bc (방향이 바뀜)~ac > bc (sign flips)
# 일차방정식 ax = b 의 해 // Solutions of ax = b
| 조건~Condition | 해~Solution
- a ≠ 0 | x = {b|a}
- a = 0, b ≠ 0 | 해가 없음~no solution
- a = 0, b = 0 | 해가 수없이 많음 (항등식)~every number (an identity)
# 수직선에 나타내기 // On a number line
| 식~Inequality | 끝점~End point | 방향~Direction
- x > a | ○ (비움)~○ (open) | 오른쪽~right
- x ≥ a | ● (채움)~● (closed) | 오른쪽~right
- x < a | ○ (비움)~○ (open) | 왼쪽~left
- x ≤ a | ● (채움)~● (closed) | 왼쪽~left

@systems | ✖️ | 연립방정식의 해와 푸는 법 // Systems of equations
= g2u4:1,2,3,4,5 g2u5:4,5,6
> ax + by = c 와 a′x + b′y = c′ 의 계수를 견주면 풀지 않고도 해의 개수를 알 수 있어요. // Compare the coefficients of ax + by = c and a′x + b′y = c′ to count solutions without solving.
| 계수~Coefficients | 두 직선~Lines | 해~Solutions
- {a|a′} ≠ {b|b′} | 한 점에서 만남~cross at one point | 1개~one
- {a|a′} = {b|b′} ≠ {c|c′} | 평행~parallel | 없음~none
- {a|a′} = {b|b′} = {c|c′} | 겹침~the same line | 수없이 많음~infinitely many
# 푸는 법 고르기 // Choosing a method
| 방법~Method | 쓰기 좋은 때~Good when
- 대입법~substitution | x = … 또는 y = … 꼴이 있을 때~one equation is already x = … or y = …
- 가감법~elimination | 계수의 절댓값이 같거나 맞추기 쉬울 때~coefficients match or are easy to match
- 그래프~graphing | 해를 눈으로 보고 싶을 때~you want to see the solution
# 복잡한 식 다듬기 // Cleaning up first
| 모양~If there are | 할 일~Do
- 괄호~brackets | 분배법칙으로 풂~expand
- 분수~fractions | 분모의 최소공배수를 곱함~multiply by the LCM of the denominators
- 소수~decimals | 10, 100, …을 곱함~multiply by 10, 100, …

@linear | 📏 | 직선의 식 // Equations of lines
= g2u5:1,2,3,4,5,6 h1u5:3 pc1:1 g1u5:3
| 아는 것~You know | 식~Equation
- 기울기 m, y절편 b~slope m, y-intercept b | y = mx + b
- 기울기 m, 한 점 (x₁, y₁)~slope m, point (x₁, y₁) | y − y₁ = m(x − x₁)
- 두 점~two points | m = {y₂ − y₁|x₂ − x₁}, 그다음 위의 식~m = {y₂ − y₁|x₂ − x₁}, then use the line above
- x절편 a, y절편 b~x-intercept a, y-intercept b | {x|a} + {y|b} = 1
- y축에 평행~vertical line | x = p
- x축에 평행~horizontal line | y = q
- 일반형~general form | ax + by + c = 0, 기울기 −{a|b}~ax + by + c = 0, slope −{a|b}
# 두 직선 y = mx + b 와 y = m′x + b′ // Two lines y = mx + b and y = m′x + b′
| 관계~Relation | 조건~Condition
- 평행~parallel | m = m′, b ≠ b′
- 일치~the same | m = m′, b = b′
- 수직~perpendicular | mm′ = −1
# 그래프가 지나는 사분면 // Quadrants the line passes through
| 기울기~Slope | y절편 > 0~y-intercept > 0 | y절편 < 0~y-intercept < 0
- m > 0 | 1, 2, 3 | 1, 3, 4
- m < 0 | 1, 2, 4 | 2, 3, 4

@quadeq | 🎯 | 이차방정식과 이차부등식 // Quadratic equations and inequalities
= g3u3:1,2,3,4,5,6 h1u2:3,4,5,6 g3u4:4
| 이름~Name | 식~Formula
- 근의 공식~quadratic formula | x = {−b ± √(b^2 − 4ac)|2a}
- x의 계수가 짝수 (b = 2b′)~when b = 2b′ | x = {−b′ ± √(b′^2 − ac)|a}
- 판별식~discriminant | D = b^2 − 4ac
- 두 근의 합~sum of roots | α + β = −{b|a}
- 두 근의 곱~product of roots | αβ = {c|a}
- 두 근의 차~difference of roots | ∣α − β∣ = {√(D)|∣a∣}
- α, β가 근인 식~equation with roots α, β | x^2 − (α + β)x + αβ = 0
- 완전제곱식 만들기~completing the square | x^2 + bx = (x + {b|2})^2 − {b^2|4}
# 판별식과 그래프 (a > 0, α < β) // Discriminant and graph (a > 0, α < β)
| D의 부호~Sign of D | D > 0 | D = 0 | D < 0
- 근~roots | 서로 다른 두 실근~two real roots | 중근~one repeated root | 서로 다른 두 허근~two complex roots
- x축과 만나는 점~points on the x-axis | 2개~2 | 1개~1 | 없음~none
- ax^2 + bx + c > 0 | x < α 또는 x > β~x < α or x > β | x ≠ α 인 모든 실수~all real x except α | 모든 실수~all real x
- ax^2 + bx + c ≥ 0 | x ≤ α 또는 x ≥ β~x ≤ α or x ≥ β | 모든 실수~all real x | 모든 실수~all real x
- ax^2 + bx + c < 0 | α < x < β | 없음~none | 없음~none
- ax^2 + bx + c ≤ 0 | α ≤ x ≤ β | x = α | 없음~none
! a < 0 이면 먼저 양변에 −1을 곱해요. 부등호의 방향이 바뀌어요. // If a < 0, multiply both sides by −1 first. The inequality sign flips.

@quadfun | ⛲ | 이차함수의 그래프 // Quadratic functions
= g3u4:1,2,3,4,5,6 h1u2:5 pc1:2
| 모양~Form | 식~Equation | 바로 보이는 것~What you can read off
- 표준형~vertex form | y = a(x − p)^2 + q | 꼭짓점 (p, q), 축 x = p~vertex (p, q), axis x = p
- 일반형~standard form | y = ax^2 + bx + c | y절편 c, 축 x = −{b|2a}~y-intercept c, axis x = −{b|2a}
- 인수분해한 꼴~factored form | y = a(x − α)(x − β) | x절편 α, β, 축 x = {α + β|2}~x-intercepts α, β, axis x = {α + β|2}
# 계수의 부호와 그래프 // Signs of the coefficients
| 부호~Sign | 그래프~Graph
- a > 0 | 아래로 볼록, 최솟값~opens up, has a minimum
- a < 0 | 위로 볼록, 최댓값~opens down, has a maximum
- ∣a∣가 클수록~larger ∣a∣ | 폭이 좁음~narrower
- a와 b가 같은 부호~a and b have the same sign | 축이 y축의 왼쪽~axis is left of the y-axis
- a와 b가 다른 부호~a and b have different signs | 축이 y축의 오른쪽~axis is right of the y-axis
- c > 0 | y축과 원점 위에서 만남~crosses the y-axis above the origin
# 식 구하기 // Finding the equation
| 아는 것~You know | 쓰는 식~Start with
- 꼭짓점과 한 점~vertex and a point | y = a(x − p)^2 + q
- x절편 2개와 한 점~two x-intercepts and a point | y = a(x − α)(x − β)
- 세 점~three points | y = ax^2 + bx + c
# 일반형의 꼭짓점 // Vertex from standard form
| x좌표~x-coordinate | y좌표~y-coordinate
- −{b|2a} | c − {b^2|4a}

@parent | 🖼️ | 기본 함수의 그래프 모음 // Gallery of basic graphs
= g1u5:3,4,5 g2u5:1 g3u4:1 h1u7:1,4,5 h2u1:5 h2u2:5 pc1:4,5
# 일차함수 y = x 와 절댓값 y = ∣x∣ // Linear y = x and absolute value y = ∣x∣
* fig gr; -4,4,-3,4; P1,0; A1
# 이차함수 y = x^2 과 삼차함수 y = x^3 // Quadratic y = x^2 and cubic y = x^3
* fig gr; -3,3,-4,5; P1,0,0; P1,0,0,0; g1,1
# 반비례 y = {1|x} 과 제곱근 y = √(x) // Reciprocal y = {1|x} and root y = √(x)
* fig gr; -4,4,-4,4; H1; R1; g1,1
# 지수 y = 2^x 과 로그 y = log₂ x // Exponential y = 2^x and logarithm y = log₂ x
* fig gr; -4,5,-4,5; E2; L2
# 사인 y = sin x 와 코사인 y = cos x // Sine y = sin x and cosine y = cos x
* fig gr; -1,7,-1.6,1.6; S1; C1; p0.785,0.707; p3.927,-0.707
> 그림마다 파란 선이 제목의 첫째 함수, 빨간 선이 둘째 함수예요. // In each picture the blue curve is the first function in the title and the red one is the second.
| 함수~Function | 정의역~Domain | 치역~Range | 특징~Feature
- y = x^2 | 모든 실수~all real | y ≥ 0 | y축 대칭~symmetric about the y-axis
- y = x^3 | 모든 실수~all real | 모든 실수~all real | 원점 대칭~symmetric about the origin
- y = {1|x} | x ≠ 0 | y ≠ 0 | 점근선 x = 0, y = 0~asymptotes x = 0, y = 0
- y = √(x) | x ≥ 0 | y ≥ 0 | (0, 0)에서 시작~starts at (0, 0)
- y = ∣x∣ | 모든 실수~all real | y ≥ 0 | (0, 0)에서 꺾임~corner at (0, 0)
- y = a^x (a > 0, a ≠ 1) | 모든 실수~all real | y > 0 | (0, 1)을 지남, 점근선 y = 0~passes (0, 1), asymptote y = 0
- y = log_a x (a > 0, a ≠ 1) | x > 0 | 모든 실수~all real | (1, 0)을 지남, 점근선 x = 0~passes (1, 0), asymptote x = 0
- y = sin x, y = cos x | 모든 실수~all real | −1 ≤ y ≤ 1 | 주기 2π~period 2π
- y = tan x | x ≠ {π|2} + nπ | 모든 실수~all real | 주기 π~period π

@transform | ↔️ | 그래프 옮기기와 뒤집기 // Moving and flipping graphs
= g1u5:1,2 g3u4:2 h1u5:6 h1u7:4,5 h2u1:5 h2u2:5 h3u7:5 g2u5:4
| 바꾸기~Change | 점 (x, y)는~Point (x, y) goes to | y = f(x)는~y = f(x) becomes
- x축 방향 p, y축 방향 q 이동~shift p right and q up | (x + p, y + q) | y = f(x − p) + q
- x축 대칭~reflect in the x-axis | (x, −y) | y = −f(x)
- y축 대칭~reflect in the y-axis | (−x, y) | y = f(−x)
- 원점 대칭~reflect in the origin | (−x, −y) | y = −f(−x)
- 직선 y = x 대칭~reflect in y = x | (y, x) | x = f(y) (역함수)~x = f(y) (the inverse)
- 위아래로 a배 (a > 0)~vertical stretch by a > 0 | (x, ay) | y = af(x)
- 옆으로 k배 (k > 0)~horizontal stretch by k > 0 | (kx, y) | y = f({x|k})
! 도형의 식에서는 x 대신 x − p, y 대신 y − q를 넣어요. 점을 옮길 때와 부호가 반대예요. // In an equation, replace x by x − p and y by y − q. The signs are opposite to moving a point.
# 사분면의 부호 // Signs in the quadrants
| 사분면~Quadrant | 1 | 2 | 3 | 4
- (x, y) | (+, +) | (−, +) | (−, −) | (+, −)

@funclaw | 🔁 | 합성함수, 역함수, 유리·무리함수 // Composite, inverse, rational and radical functions
= h1u7:1,2,3,4,5 ap1:4 pc1:5
| 이름~Name | 뜻~Meaning
- 일대일함수~one-to-one | 다른 x는 다른 y로~different x give different y
- 일대일대응~bijection | 일대일이고 공역을 빠짐없이 씀~one-to-one and every output is used
- 항등함수~identity | f(x) = x
- 상수함수~constant | f(x) = c
- 합성함수~composite | (g∘f)(x) = g(f(x))
- 역함수가 있는 조건~when an inverse exists | 일대일대응일 때~only for a bijection
- 역함수의 값~value of an inverse | f(a) = b ↔ f⁻¹(b) = a
- 합성의 역함수~inverse of a composite | (g∘f)⁻¹ = f⁻¹∘g⁻¹
- 역함수의 그래프~graph of an inverse | 직선 y = x에 대해 대칭~mirror image in y = x
# 유리함수와 무리함수 // Rational and radical functions
| 식~Function | 정의역~Domain | 치역~Range | 기준~Anchor
- y = {k|x − p} + q | x ≠ p | y ≠ q | 점근선 x = p, y = q~asymptotes x = p, y = q
- y = {ax + b|cx + d} | x ≠ −{d|c} | y ≠ {a|c} | 점근선 x = −{d|c}, y = {a|c}~asymptotes x = −{d|c}, y = {a|c}
- y = √(a(x − p)) + q (a > 0) | x ≥ p | y ≥ q | (p, q)에서 오른쪽으로~starts at (p, q), goes right
- y = √(a(x − p)) + q (a < 0) | x ≤ p | y ≥ q | (p, q)에서 왼쪽으로~starts at (p, q), goes left

@polyrat | 🏔️ | 다항·유리함수의 생김새 // Behaviour of polynomial and rational functions
= pc1:1,2,3,4,5 h3u4:2
# 양 끝의 모습: 최고차항 ax^n // End behaviour: leading term ax^n
| 차수와 부호~Degree and sign | x → −∞ | x → ∞
- n 짝수, a > 0~n even, a > 0 | ∞ | ∞
- n 짝수, a < 0~n even, a < 0 | −∞ | −∞
- n 홀수, a > 0~n odd, a > 0 | −∞ | ∞
- n 홀수, a < 0~n odd, a < 0 | ∞ | −∞
# 근의 중복도 // Multiplicity of a zero
| (x − c)^k | x = c에서 그래프~Graph at x = c
- k = 1 | 곧게 뚫고 지나감~crosses straight through
- k 짝수~k even | 닿고 되돌아감~touches and turns back
- k = 3, 5, … | 납작해지며 뚫고 지나감~flattens, then crosses
# 유리함수 {p(x)|q(x)} 의 점근선 // Asymptotes of {p(x)|q(x)}
| 조건~Condition | 결과~Result
- 분모만 0~only the denominator is 0 | 수직 점근선~vertical asymptote
- 공통인수가 모두 지워짐~common factor cancels fully | 구멍~hole
- 분자의 차수 < 분모의 차수~degree top < degree bottom | y = 0
- 차수가 같음~equal degrees | y = 최고차항 계수의 비~y = ratio of leading coefficients
- 분자가 한 차수 높음~top is one degree higher | 비스듬한 점근선 (나눈 몫)~slant asymptote (the quotient)
# 변화율 // Rates of change
| 함수~Function | 같은 간격으로 볼 때~Over equal steps
- 일차함수~linear | 차이가 일정~differences are constant
- 이차함수~quadratic | 차이의 차이가 일정~second differences are constant
- n차함수~degree n | n번째 차이가 일정~nth differences are constant
- 지수함수~exponential | 비가 일정~ratios are constant

@loglaw | 🪵 | 로그의 법칙 // Laws of logarithms
= h2u1:2,3,4,5,6 pc2:2,3 h3u5:1
> log_a N = x 는 a^x = N 과 같은 말이에요 (a > 0, a ≠ 1, N > 0). // log_a N = x means a^x = N, with a > 0, a ≠ 1 and N > 0.
| 법칙~Law | 예~Example
- log_a 1 = 0, log_a a = 1 | log_5 5 = 1
- log_a MN = log_a M + log_a N | log_2 8 + log_2 4 = log_2 32 = 5
- log_a {M|N} = log_a M − log_a N | log_3 54 − log_3 2 = log_3 27 = 3
- log_a M^k = k log_a M | log 1000 = 3 log 10 = 3
- log_a b = {log_c b|log_c a} | log_4 8 = {log_2 8|log_2 4} = {3|2}
- log_a b = {1|log_b a} | log_8 2 = {1|3}
- a^(log_a b) = b | 2^(log₂ 5) = 5
# 방정식과 부등식 // Equations and inequalities
| 식~Given | a > 1 | 0 < a < 1
- a^x < a^y | x < y | x > y
- log_a x < log_a y | 0 < x < y | x > y > 0
! log(M + N) 은 log M + log N 이 아니에요. 로그를 푼 뒤에는 진수가 양수인지 꼭 확인해요. // log(M + N) is not log M + log N. After solving, check that what is inside each log is positive.

@logtable | 📒 | 상용로그표 // Common logarithm table
= h2u1:2,3,4,6 pc2:2,3
> log 3.45 는 왼쪽에서 3.4, 위에서 5를 찾아 만나는 칸이에요: 0.5378. // For log 3.45, find 3.4 on the left and 5 on top: 0.5378.
* logtool
> 1보다 작거나 10보다 큰 수는 a × 10^n 으로 고쳐요: log 345 = 2 + log 3.45 = 2.5378. // For numbers outside 1 to 10, write a × 10^n: log 345 = 2 + log 3.45 = 2.5378.
* logs

@evalues | 🌿 | e^x 과 ln x 의 값 // Values of e^x and ln x
= h3u5:1,2 ap3:4 ap8:3 ib9:1 ib5:1
> e = 2.718281828… 이고, ln x 는 밑이 e인 로그예요. // e = 2.718281828… and ln x is the logarithm with base e.
* evalues
| 바꾸기~Converting | 식~Formula
- 밑이 a인 거듭제곱~power with base a | a^x = e^(x ln a)
- 밑이 a인 로그~log with base a | log_a x = {ln x|ln a}
- 두 배가 되는 시간 (y = Ae^(kt))~doubling time (y = Ae^(kt)) | {ln 2|k} ≈ {0.693|k}
- 반감기 (y = Ae^(−kt))~half-life (y = Ae^(−kt)) | {ln 2|k} ≈ {0.693|k}

@models | 📈 | 자료에 맞는 함수 고르기 // Choosing a model
= pc2:1,2,3,4,5 ap3:4,6 h2u1:5 st6:4
| 자료의 모습~Pattern in the data | 모형~Model | 곧게 펴지는 그래프~Straight when you plot
- x가 +1 될 때 y가 +d~x + 1 gives y + d | y = a + dx | x, y
- x가 +1 될 때 y가 × r~x + 1 gives y × r | y = a r^x | x, log y
- x가 × c 될 때 y가 +k~x × c gives y + k | y = a + b log x | log x, y
- x가 × c 될 때 y가 × k~x × c gives y × k | y = a x^b | log x, log y
- 늘다가 한계에 다가감~grows, then levels off | y = {M|1 + Ae^(−kt)} | —
- 오르내림이 되풀이됨~goes up and down in cycles | y = a sin(bx + c) + d | —
> 잔차 = 실제 값 − 예상 값. 잔차가 0 위아래로 흩어져 있으면 좋은 모형이고, 휘어진 무늬가 보이면 다른 모형을 찾아요. // Residual = actual − predicted. Residuals scattered around 0 mean a good model. A curved pattern means you should try another one.

@planetdata | 🪐 | 실제 자료: 행성의 거리와 공전 주기 // Real data: planet distances and periods
= pc2:3,4,5 st6:1,3
> 지구를 1로 둔 값이에요. T^2 과 a^3 이 거의 같으니 T = a^(1.5) 이에요 (케플러 제3법칙). // Earth = 1. T^2 and a^3 are nearly equal, so T = a^(1.5) (Kepler’s third law).
* planets
! 거리와 주기는 NASA 행성 자료표의 값이고, 로그와 거듭제곱은 그 값으로 계산했어요. // Distances and periods are from the NASA planetary fact sheet. The logs and powers were worked out from them.

@popcanada | 🍁 | 실제 자료: 캐나다의 인구 // Real data: population of Canada
= pc2:1,4,5 ap3:4,6 g1u5:5 st6:1,4 g1u10:3
* popcanada
! 캐나다 통계청 (Canada Year Book 2012, 표 24.1)의 값을 백만 명으로 반올림했어요. 1971년부터는 인구 조사에서 빠진 사람을 더한 7월 1일 추정치라, 그 앞의 값과 세는 방법이 조금 달라요. // From Statistics Canada (Canada Year Book 2012, Table 24.1), rounded to millions. From 1971 the values are July 1 estimates adjusted for people the census missed, so they are counted a little differently from earlier ones.

@logscale | 🔊 | 로그 눈금을 쓰는 곳 // Where log scales are used
= h2u1:3,5 pc2:2,3
| 눈금~Scale | 식~Formula | 1 커지면~One step up means
- 소리의 크기 (dB)~sound level (dB) | L = 10 log {I|I₀} | 10 dB마다 세기가 10배~10 dB is 10 times the intensity
- 산성도 pH~acidity pH | pH = −log [H⁺] | H⁺ 농도가 {1|10}배~H⁺ is {1|10} as much
- 지진의 규모~earthquake magnitude | 에너지의 비 = 10^(1.5 × 규모의 차)~energy ratio = 10^(1.5 × difference) | 에너지가 약 32배~about 32 times the energy
- 별의 등급~star magnitude | 밝기의 비 = 10^(0.4 × 등급의 차)~brightness ratio = 10^(0.4 × difference) | 약 2.5배 어두움~about 2.5 times fainter
# 소리의 크기 어림값 // Typical sound levels
| 소리~Sound | dB | I ÷ I₀
- 겨우 들리는 소리~just audible | 0 | 1
- 속삭임~whisper | 30 | 10^3
- 보통 대화~conversation | 60 | 10^6
- 붐비는 도로~busy road | 80 | 10^8
- 록 콘서트~rock concert | 110 | 10^11
`]);
