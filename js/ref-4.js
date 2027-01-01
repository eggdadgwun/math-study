/* 자료실: 미적분. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(['cal', String.raw`
@limits | 🎯 | 극한의 공식과 푸는 법 // Limits
= h2u4:1,2,3,4,5,6 h3u4:1,2,3,4 h3u5:1 ap2:3,4 pc1:4,5
| 모양~Form | 푸는 법~What to do
- 그냥 넣어 값이 나옴~substitution works | 그 값이 극한~that value is the limit
- {0|0}, 다항식~{0|0}, polynomials | 인수분해하여 약분~factor and cancel
- {0|0}, 근호~{0|0}, roots | 유리화~rationalize
- {∞|∞} | 분모의 최고차항으로 나눔~divide by the highest power in the denominator
- ∞ − ∞ | 유리화하거나 통분~rationalize or combine
- 0 × ∞ | 분수로 바꿈~rewrite as a fraction
- {0|0}, {∞|∞} (미분 가능)~{0|0}, {∞|∞} (differentiable) | 로피탈: lim {f|g} = lim {f′|g′}~L’Hospital: lim {f|g} = lim {f′|g′}
# 외워 둘 극한 // Limits to remember
| 극한~Limit | 값~Value
- lim (x→0) {sin x|x} | 1
- lim (x→0) {tan x|x} | 1
- lim (x→0) {1 − cos x|x^2} | {1|2}
- lim (x→0) {e^x − 1|x} | 1
- lim (x→0) {a^x − 1|x} | ln a
- lim (x→0) {ln(1 + x)|x} | 1
- lim (x→0) (1 + x)^(1/x) | e
- lim (x→∞) (1 + {1|x})^x | e
- lim (x→∞) {ln x|x} | 0
- lim (x→∞) {x^n|e^x} | 0
# 등비수열 r^n 의 극한 // Limit of r^n
| r의 범위~Range of r | 극한~Limit
- ∣r∣ < 1 | 0
- r = 1 | 1
- r > 1 | ∞
- r ≤ −1 | 진동 (발산)~oscillates (diverges)
# 정리 // Theorems
| 이름~Name | 내용~Statement
- 극한이 있을 조건~limit exists when | 좌극한 = 우극한~left limit = right limit
- x = a에서 연속~continuous at x = a | lim (x→a) f(x) = f(a)
- 사잇값 정리~intermediate value theorem | 연속이고 f(a)f(b) < 0 이면 a와 b 사이에 근이 있음~continuous with f(a)f(b) < 0: a root lies between a and b
- 샌드위치 정리~squeeze theorem | f ≤ h ≤ g 이고 f, g → L 이면 h → L~if f ≤ h ≤ g and f, g → L then h → L
- 미정계수~unknown coefficients | 분모 → 0 이고 극한이 있으면 분자 → 0~if the bottom → 0 and the limit exists, the top → 0

@deriv | 📉 | 미분 공식 // Derivative table
= h2u5:1,2,3,4 h3u5:1,2,3,4,5,6 ap1:1,2,3,4,5 ap2:1 h3u5:2
> f′(a) = lim (h→0) {f(a + h) − f(a)|h} 는 x = a에서 접선의 기울기예요. // f′(a) = lim (h→0) {f(a + h) − f(a)|h} is the slope of the tangent at x = a.
| f(x) | f′(x) | f(x) | f′(x)
- c | 0 | x^n | nx^(n − 1)
- e^x | e^x | a^x | a^x ln a
- ln ∣x∣ | {1|x} | log_a ∣x∣ | {1|x ln a}
- sin x | cos x | cos x | −sin x
- tan x | sec^2 x | cot x | −csc^2 x
- sec x | sec x tan x | csc x | −csc x cot x
- arcsin x | {1|√(1 − x^2)} | arccos x | −{1|√(1 − x^2)}
- arctan x | {1|1 + x^2} | √(x) | {1|2√(x)}
# 규칙 // Rules
| 이름~Name | 식~Formula
- 합과 실수배~sum and constant multiple | (af + bg)′ = af′ + bg′
- 곱~product | (fg)′ = f′g + fg′
- 몫~quotient | ({f|g})′ = {f′g − fg′|g^2}
- 합성함수 (연쇄법칙)~chain rule | (f(g(x)))′ = f′(g(x)) g′(x)
- 음함수~implicit | y를 미분할 때마다 y′를 곱함: (y^2)′ = 2yy′~multiply by y′ whenever you differentiate y: (y^2)′ = 2yy′
- 역함수~inverse | (f⁻¹)′(b) = {1|f′(a)}, f(a) = b
- 로그 미분법~logarithmic | y′ = y(ln y)′
- 접선~tangent line | y − f(a) = f′(a)(x − a)
- 법선~normal line | y − f(a) = −{1|f′(a)}(x − a)
# 정리 // Theorems
| 이름~Name | 내용~Statement
- 미분가능과 연속~differentiable and continuous | 미분가능하면 연속. 거꾸로는 아님 (예: ∣x∣)~differentiable means continuous, not the other way (e.g. ∣x∣)
- 평균값 정리~mean value theorem | {f(b) − f(a)|b − a} = f′(c) 인 c가 a와 b 사이에 있음~some c between a and b has f′(c) = {f(b) − f(a)|b − a}
- 롤의 정리~Rolle’s theorem | f(a) = f(b) 이면 f′(c) = 0 인 c가 있음~if f(a) = f(b) then f′(c) = 0 for some c

@curve | 🎢 | 그래프 분석과 속도·가속도 // Curve sketching and motion
= h2u5:5,6 h3u5:6 h2u6:6 ap6:3 ap2:1,2 pc4:5
| f′의 부호~Sign of f′ | f″의 부호~Sign of f″ | 그래프~Graph
- + | + | 점점 가파르게 올라감~rises, getting steeper
- + | − | 점점 완만하게 올라감~rises, levelling off
- − | + | 점점 완만하게 내려감~falls, levelling off
- − | − | 점점 가파르게 내려감~falls, getting steeper
# 극값과 변곡점 // Extrema and inflection
| 찾는 것~Looking for | 조건~Test
- 극대~local maximum | f′가 + 에서 − 로, 또는 f′ = 0, f″ < 0~f′ goes + to −, or f′ = 0 and f″ < 0
- 극소~local minimum | f′가 − 에서 + 로, 또는 f′ = 0, f″ > 0~f′ goes − to +, or f′ = 0 and f″ > 0
- 변곡점~inflection point | f″의 부호가 바뀜~f″ changes sign
- 닫힌구간의 최대·최소~max and min on a closed interval | 극값과 양 끝 값을 모두 견줌~compare critical values and both ends
# 직선 위의 움직임 // Motion on a line
| 이름~Name | 식~Formula
- 속도~velocity | v(t) = x′(t)
- 가속도~acceleration | a(t) = v′(t) = x″(t)
- 속력~speed | ∣v(t)∣
- 위치의 변화량~displacement | ∫[a, b] v(t) dt
- 움직인 거리~distance travelled | ∫[a, b] ∣v(t)∣ dt
- 점점 빨라짐~speeding up | v와 a의 부호가 같음~v and a have the same sign
# 관련 변화율 푸는 순서 // Steps for related rates
| 차례~Step | 할 일~Do
- 1 | 그림을 그리고 변하는 양에 이름을 붙임~draw it and name what changes
- 2 | 양들을 잇는 식을 씀~write an equation linking them
- 3 | 양변을 t로 미분~differentiate both sides with respect to t
- 4 | 그 순간의 값을 넣음~put in the values at that moment

@integral | 📚 | 적분 공식 // Integral table
= h2u6:1,2,3,4,5 h3u6:1,2,3,4 ap5:1,2,3,4,5,6 ap3:1,3
> 부정적분에는 모두 적분상수 C를 붙여요. // Add a constant C to every indefinite integral.
| f(x) | ∫ f(x) dx | f(x) | ∫ f(x) dx
- x^n (n ≠ −1) | {x^(n + 1)|n + 1} | {1|x} | ln ∣x∣
- e^x | e^x | a^x | {a^x|ln a}
- sin x | −cos x | cos x | sin x
- tan x | −ln ∣cos x∣ | cot x | ln ∣sin x∣
- sec^2 x | tan x | csc^2 x | −cot x
- sec x tan x | sec x | csc x cot x | −csc x
- {1|√(1 − x^2)} | arcsin x | {1|1 + x^2} | arctan x
- {1|√(a^2 − x^2)} | arcsin {x|a} | {1|a^2 + x^2} | {1|a} arctan {x|a}
- sec x | ln ∣sec x + tan x∣ | ln x | x ln x − x
- {1|x^2 − a^2} | {1|2a} ln ∣{x − a|x + a}∣ | {1|x − a} | ln ∣x − a∣
# 방법 // Methods
| 이름~Name | 식~Formula
- 치환적분~substitution | ∫ f(g(x)) g′(x) dx = ∫ f(u) du, u = g(x)
- 일차식~linear inside | ∫ f(ax + b) dx = {1|a}F(ax + b) + C
- 분자가 분모의 도함수~top is derivative of bottom | ∫ {f′(x)|f(x)} dx = ln ∣f(x)∣ + C
- 부분적분~by parts | ∫ u v′ dx = uv − ∫ u′ v dx
- 부분분수~partial fractions | {px + q|(x − a)(x − b)} = {A|x − a} + {B|x − b}
- 가리기 방법~cover-up method | A = {pa + q|a − b}, B = {pb + q|b − a}
! 부분적분에서 u로 고를 차례: 로그 → 역삼각 → 다항식 → 삼각 → 지수. // Choosing u by parts: log → inverse trig → polynomial → trig → exponential.
# 정적분 // Definite integrals
| 이름~Name | 식~Formula
- 미적분의 기본정리~fundamental theorem | ∫[a, b] f(x) dx = F(b) − F(a)
- 위끝이 x일 때~variable upper limit | (∫[a, x] f(t) dt)′ = f(x)
- 위끝과 아래끝을 바꿈~swap the limits | ∫[b, a] f(x) dx = −∫[a, b] f(x) dx
- 이어 붙이기~join | ∫[a, c] f(x) dx + ∫[c, b] f(x) dx = ∫[a, b] f(x) dx
- 우함수~even function | ∫[−a, a] f(x) dx = 2∫[0, a] f(x) dx
- 기함수~odd function | ∫[−a, a] f(x) dx = 0
# 이상적분 // Improper integrals
| 식~Integral | 수렴하는 때~Converges when | 값~Value
- ∫[1, ∞] {1|x^p} dx | p > 1 | {1|p − 1}
- ∫[0, 1] {1|x^p} dx | p < 1 | {1|1 − p}
- ∫[0, ∞] e^(−kx) dx | k > 0 | {1|k}

@areavol | 🏺 | 적분으로 구하는 넓이와 부피 // Areas, volumes and averages
= h2u6:5,6 h3u6:5 ap4:1,2,3,4,5 ap6:5
| 구할 것~To find | 식~Formula
- x축과의 사이~area to the x-axis | ∫[a, b] ∣f(x)∣ dx
- 두 곡선 사이~area between curves | ∫[a, b] ∣f(x) − g(x)∣ dx
- 평균값~average value | {1|b − a} ∫[a, b] f(x) dx
- 단면의 넓이가 A(x)인 입체~solid with cross-section A(x) | ∫[a, b] A(x) dx
- 원판 방법~disc method | π ∫[a, b] r^2 dx
- 구멍 난 원판~washer method | π ∫[a, b] (R^2 − r^2) dx
- 곡선 y = f(x)의 길이~length of y = f(x) | ∫[a, b] √(1 + (f′(x))^2) dx
# 빠른 넓이 공식: 포물선 y = ax^2 + … // Quick areas with a parabola y = ax^2 + …
| 모양~Region | 넓이~Area
- 포물선과 직선이 x = α, β에서 만남~parabola and a line meeting at x = α, β | {∣a∣|6}(β − α)^3
- 두 포물선 (계수 a, a′)~two parabolas (coefficients a, a′) | {∣a − a′∣|6}(β − α)^3
# 단면의 모양 (한 변 s) // Cross-sections on a base of length s
| 단면~Cross-section | A(x)
- 정사각형~square | s^2
- 정삼각형~equilateral triangle | {√(3)|4}s^2
- 반원 (지름 s)~semicircle (diameter s) | {π|8}s^2
- 직각이등변삼각형 (직각을 낀 변 s)~right isosceles triangle (leg s) | {1|2}s^2

@numeric | 🔧 | 어림하는 방법 // Approximation methods
= ib7:4 ap2:5 ap3:2,5 h3u6:4 ap8:1
| 방법~Method | 식~Formula | 언제 크거나 작은가~Too big or too small
- 접선으로 어림~tangent line | f(x) ≈ f(a) + f′(a)(x − a) | f″ > 0 이면 작게 나옴~too small if f″ > 0
- 왼쪽 합~left sum | h(y₀ + y₁ + … + yₙ₋₁) | 증가함수면 작게 나옴~too small if increasing
- 오른쪽 합~right sum | h(y₁ + y₂ + … + yₙ) | 증가함수면 크게 나옴~too big if increasing
- 사다리꼴 공식~trapezoidal rule | {h|2}(y₀ + yₙ + 2(y₁ + … + yₙ₋₁)) | f″ > 0 이면 크게 나옴~too big if f″ > 0
- 중점 합~midpoint sum | h × (가운데 높이의 합)~h × (sum of middle heights) | f″ > 0 이면 작게 나옴~too small if f″ > 0
- 오일러 방법~Euler’s method | yₙ₊₁ = yₙ + h × f(xₙ, yₙ) | y″ > 0 이면 작게 나옴~too small if y″ > 0
> h = {b − a|n} 은 한 칸의 너비예요. // h = {b − a|n} is the width of one strip.
# 정적분과 급수 // Integrals as sums
| 식~Limit of a sum | 적분~Integral
- lim (n→∞) ∑ f({k|n}) × {1|n} | ∫[0, 1] f(x) dx
- lim (n→∞) ∑ f(a + {(b − a)k|n}) × {b − a|n} | ∫[a, b] f(x) dx

@diffeq | 🌡️ | 미분방정식의 종류와 해 // Differential equations
= ap3:1,2,3,4,5,6 ib5:1,2,3,4 ib10:4
| 모양~Form | 푸는 법~Method | 해~Solution
- y′ = f(x) | 적분~integrate | y = ∫ f(x) dx + C
- y′ = f(x)g(y) | 변수분리~separate variables | ∫ {1|g(y)} dy = ∫ f(x) dx
- y′ = ky | 변수분리~separate variables | y = Ae^(kt)
- y′ = k(y − T) | 변수분리 (뉴턴의 냉각)~separate (Newton’s cooling) | y = T + Ae^(kt)
- y′ = ky(1 − {y|M}) | 로지스틱~logistic | y = {M|1 + Ae^(−kt)}
- y′ + P(x)y = Q(x) | 적분인자 I = e^(∫P dx)~integrating factor I = e^(∫P dx) | Iy = ∫ IQ dx
- y′ = f({y|x}) | y = vx, y′ = v + xv′ | v에 대해 변수분리~separate in v
# 로지스틱에서 알아 둘 것 // Logistic facts
| 물음~Question | 답~Answer
- t → ∞ 일 때 y~y as t → ∞ | M
- 가장 빨리 느는 때~fastest growth | y = {M|2}
- 가장 큰 증가율~greatest rate | {kM|4}
# 연립 x′ = Ax 와 고윳값 λ₁, λ₂ // Systems x′ = Ax and eigenvalues λ₁, λ₂
| 고윳값~Eigenvalues | 원점 (평형점)~Origin (equilibrium)
- 둘 다 음수~both negative | 안정: 모두 원점으로~stable: everything goes to the origin
- 둘 다 양수~both positive | 불안정: 원점에서 멀어짐~unstable: everything moves away
- 부호가 다름~opposite signs | 안장점~saddle point
- a ± bi, a < 0 | 돌면서 원점으로~spirals in
- a ± bi, a > 0 | 돌면서 멀어짐~spirals out
- ±bi | 둘레를 계속 돎~keeps circling

@taylor | 🐛 | 테일러 급수 표 // Taylor series table
= ap8:1,2,3,4,5 h3u5:1
> f(x) = f(a) + f′(a)(x − a) + {f″(a)|2!}(x − a)^2 + {f‴(a)|3!}(x − a)^3 + … // f(x) = f(a) + f′(a)(x − a) + {f″(a)|2!}(x − a)^2 + {f‴(a)|3!}(x − a)^3 + …
| 함수~Function | 급수~Series | 수렴하는 x~Converges for
- e^x | 1 + x + {x^2|2!} + {x^3|3!} + … | 모든 실수~all real
- sin x | x − {x^3|3!} + {x^5|5!} − … | 모든 실수~all real
- cos x | 1 − {x^2|2!} + {x^4|4!} − … | 모든 실수~all real
- {1|1 − x} | 1 + x + x^2 + x^3 + … | −1 < x < 1
- {1|1 + x} | 1 − x + x^2 − x^3 + … | −1 < x < 1
- ln(1 + x) | x − {x^2|2} + {x^3|3} − … | −1 < x ≤ 1
- arctan x | x − {x^3|3} + {x^5|5} − … | −1 ≤ x ≤ 1
- (1 + x)^p | 1 + px + {p(p − 1)|2!}x^2 + … | −1 < x < 1
# 새 급수 만들기와 오차 // Building new series and the error
| 할 일~To do | 방법~How
- 바꿔 넣기~substitute | e^(−x^2) 은 e^x 의 x에 −x^2~for e^(−x^2), put −x^2 into e^x
- 미분, 적분~differentiate, integrate | 항마다 따로~term by term
- 교대급수의 오차~alternating series error | 버린 첫 항의 절댓값보다 작거나 같음~at most the size of the first term left out
- 라그랑주 오차~Lagrange error | {M|(n + 1)!}∣x − a∣^(n + 1), M은 ∣f⁽ⁿ⁺¹⁾∣의 최댓값~{M|(n + 1)!}∣x − a∣^(n + 1), M = max of ∣f⁽ⁿ⁺¹⁾∣

@converge | 🚦 | 급수의 수렴 판정법 // Convergence tests
= ap7:1,2,3,4,5,6 h3u4:5,6
| 판정법~Test | 쓰는 급수~Use for | 수렴~Converges | 발산~Diverges
- 일반항~nth term | 모든 급수, 맨 먼저~any series, try first | 알 수 없음~cannot tell | aₙ이 0으로 가지 않음~aₙ does not go to 0
- 등비급수~geometric | ∑ar^n | ∣r∣ < 1 | ∣r∣ ≥ 1
- p-급수~p-series | ∑{1|n^p} | p > 1 | p ≤ 1
- 적분~integral | 양수이고 감소하는 f(n)~positive, decreasing f(n) | ∫[1, ∞] f(x) dx 수렴~∫[1, ∞] f(x) dx converges | 적분이 발산~the integral diverges
- 비교~comparison | 양수 항~positive terms | 수렴하는 것보다 작음~smaller than a convergent one | 발산하는 것보다 큼~larger than a divergent one
- 극한비교~limit comparison | 양수 항, lim {aₙ|bₙ}이 양수~positive terms, lim {aₙ|bₙ} > 0 and finite | ∑bₙ이 수렴~∑bₙ converges | ∑bₙ이 발산~∑bₙ diverges
- 비판정법~ratio | n!, r^n이 있을 때~n! or r^n | L = lim ∣{aₙ₊₁|aₙ}∣ < 1 | L > 1
- 교대급수~alternating | 부호가 번갈아 바뀜~signs alternate | ∣aₙ∣이 줄어들며 0으로~∣aₙ∣ decreases to 0 | —
! 비판정법에서 L = 1이면 아무것도 알 수 없어요. 다른 방법을 써요. // If L = 1 the ratio test tells you nothing. Use another test.
# 절대수렴과 수렴 구간 // Absolute convergence and intervals
| 이름~Name | 뜻~Meaning
- 절대수렴~absolute convergence | ∑∣aₙ∣이 수렴 → ∑aₙ도 수렴~∑∣aₙ∣ converges → ∑aₙ converges
- 조건수렴~conditional convergence | ∑aₙ만 수렴 (예: 1 − {1|2} + {1|3} − …)~only ∑aₙ converges (e.g. 1 − {1|2} + {1|3} − …)
- 수렴 반지름 R~radius of convergence R | ∣x − a∣ < R 에서 수렴, 양 끝은 따로 확인~converges for ∣x − a∣ < R, check the ends separately
# 값을 아는 급수 // Series with known sums
| 급수~Series | 합~Sum
- 1 + {1|2} + {1|4} + {1|8} + … | 2
- 1 − {1|2} + {1|3} − {1|4} + … | ln 2
- 1 − {1|3} + {1|5} − {1|7} + … | {π|4}
- 1 + {1|4} + {1|9} + {1|16} + … | {π^2|6}
- 1 + 1 + {1|2!} + {1|3!} + … | e
`]);
