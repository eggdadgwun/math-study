/* 개념 노트 (고2·고3). 형식은 notes-1.js 참고 */
(function (G) {
  const N = G.MS.noteText = G.MS.noteText || {};

  N.h2u1 = `
# 거듭제곱근과 지수의 확장 // Roots and wider exponents
지수는 0, 음수, 분수까지 넓힐 수 있습니다. 이때 밑은 양수로 생각합니다. // Exponents extend to 0, negatives and fractions, with a positive base.
= a^0 = 1,  a^(−n) = {1|a^n},  a^(1/2) = √(a)
# 로그의 뜻 // What a logarithm means
log_a N 은 a를 몇 제곱해야 N이 되는지를 나타냅니다. 밑은 1이 아닌 양수, 진수 N은 양수여야 합니다. // log_a N asks which power of a gives N. The base is positive and not 1; N must be positive.
= a^x = N ↔ x = log_a N
# 로그의 성질 // Laws of logarithms
곱은 덧셈, 나눗셈은 뺄셈, 거듭제곱은 앞으로 나옵니다. // Products become sums, quotients differences, and powers come to the front.
= log_a a = 1,  log_a 1 = 0
= log_2 6 + log_2 {4|3} = log_2 8 = 3
# 밑의 변환 // Change of base
밑이 다르면 같은 밑으로 바꾸어 계산합니다. // Convert different bases to a common one.
= log_a b = {log b|log a},  log_a b = {1|log_b a}
# 그래프 // Graphs
y = a^x 는 점 (0, 1)을 지나고 x축이 점근선입니다. y = log_a x 는 점 (1, 0)을 지나고 y축이 점근선입니다. 두 그래프는 y = x 에 대해 대칭입니다. // y = a^x passes through (0, 1) with the x-axis as asymptote. y = log_a x passes through (1, 0) with the y-axis as asymptote. They mirror in y = x.
# 방정식과 부등식 // Equations and inequalities
밑을 같게 만들어 지수나 진수를 비교합니다. 밑이 0과 1 사이이면 부등호 방향이 바뀝니다. // Match the bases and compare. For a base between 0 and 1 the inequality flips.
? 계산하세요: log_3 54 - log_3 2 // Calculate log_3 54 - log_3 2
> log_3 (54 ÷ 2) = log_3 27
> 27 = 3^3 이므로 3 // 27 = 3^3, so 3
? 푸세요: 4^x = 8 // Solve 4^x = 8
> 2^(2x) = 2^3
> 2x = 3 → x = {3|2}
? 푸세요: log_2 (x - 1) = 3 // Solve log_2 (x - 1) = 3
> x - 1 = 2^3 = 8
> x = 9 이고 진수가 양수이므로 답 // x = 9, and the argument is positive, so it is valid
! log_2 (4 + 4) 를 log_2 4 + log_2 4 로 나누기 → 합이 되는 것은 곱의 로그입니다. // Splitting log_2 (4 + 4) into log_2 4 + log_2 4. Only products split into sums.
! 로그방정식을 풀고 진수 조건을 확인하지 않기 → 진수가 0 이하인 답은 버립니다. // Skipping the domain check. Discard answers that make an argument zero or negative.
o log_5 1 = 0 이다. // log_5 1 = 0.
x 2^(-3) 은 음수이다. → {1|8} 로 양수입니다. // 2^(-3) is negative. → It is {1|8}, positive.
o y = ({1|2})^x 는 x가 커지면 작아진다. // y = ({1|2})^x decreases as x grows.`;

  N.h2u2 = `
# 일반각과 호도법 // General angles and radians
라디안은 호의 길이를 반지름으로 나눈 비율입니다. 한 바퀴는 {2πr|r} = 2π 이므로 360° = 2π라디안입니다. 도를 라디안으로 바꾸려면 {π|180} 를 곱합니다. // A radian measure is the ratio arc ÷ radius. A full turn is {2πr|r} = 2π, so 360° = 2π radians. Multiply degrees by {π|180} to get radians.
= 60° = {π|3},  90° = {π|2},  180° = π
# 부채꼴 // Sectors
라디안을 쓰면 공식이 간단해집니다. // Radians make the formulas short.
= l = rθ,  S = {1|2}r^2 θ = {1|2}rl
# 삼각함수의 정의 // Definitions
원점에서 거리가 r인 점 P(x, y)로 정합니다. // Defined with a point P(x, y) at distance r from the origin.
= sin θ = {y|r},  cos θ = {x|r},  tan θ = {y|x}
# 사분면별 부호 // Signs by quadrant
제1사분면은 모두, 제2는 sin만, 제3은 tan만, 제4는 cos만 양수입니다. // Quadrant 1: all positive. 2: only sin. 3: only tan. 4: only cos.
# 그래프의 주기와 최댓값 // Period and range
y = a sin(bx) + c 에서 a는 높이, b는 주기, c는 위아래 위치를 정합니다. // In y = a sin(bx) + c, a sets the height, b the period and c the vertical position.
= sin, cos : {2π|∣b∣},  tan : {π|∣b∣}
# 사인법칙과 코사인법칙 // Sine and cosine rules
마주 보는 변과 각을 알면 사인법칙, 두 변과 끼인각 또는 세 변을 알면 코사인법칙입니다. // Use the sine rule for a side and its opposite angle, the cosine rule for two sides with the included angle or three sides.
= {a|sin A} = {b|sin B} = {c|sin C} = 2R
= a^2 = b^2 + c^2 − 2bc cos A
? θ가 제2사분면의 각이고 sin θ = {3|5} 일 때 cos θ는? // θ is in Quadrant 2 and sin θ = {3|5}. Find cos θ.
> 1 - {9|25} = {16|25}
> 제2사분면에서 cos은 음수: cos θ = -{4|5} // cos is negative in Quadrant 2: cos θ = -{4|5}
? 두 변이 3, 5이고 끼인각이 60°인 삼각형의 나머지 변은? // Two sides are 3 and 5 with included angle 60°. Find the third side.
> a^2 = 3^2 + 5^2 − 2 × 3 × 5 × cos 60°
> 9 + 25 - 15 = 19
> a = √(19)
! sin θ만 보고 cos θ를 항상 양수로 쓰기 → 사분면을 먼저 확인합니다. // Always taking cos θ positive. Check the quadrant first.
! y = sin 2x 의 주기를 4π라고 하기 → 2π를 2로 나누어 π 입니다. // Saying y = sin 2x has period 4π. Divide 2π by 2: π.
o sin(−θ) = −sin θ 이다. // sin(−θ) = −sin θ.
x sin θ의 값은 2가 될 수 있다. → -1 과 1 사이입니다. // sin θ can equal 2. → It stays between -1 and 1.
o y = 3 cos x 의 최솟값은 -3 이다. // The minimum of y = 3 cos x is -3.`;

  N.h2u3 = `
# 등차수열 // Arithmetic sequences
일정한 수 d를 더해 만듭니다. 연속한 세 항 a, b, c에서 가운데 항은 양쪽의 평균입니다. // Add a constant d each time. In three consecutive terms the middle is the average of the others.
= aₙ = a + (n − 1)d,  2b = a + c
# 등차수열의 합 // Arithmetic sums
첫째항과 끝항의 평균에 항의 개수를 곱합니다. // Average of the first and last term times the number of terms.
= Sₙ = {n(a + l)|2}
# 등비수열 // Geometric sequences
일정한 수 r을 곱해 만듭니다. 연속한 세 항에서 가운데 항의 제곱은 양쪽의 곱입니다. // Multiply by a constant r. The square of the middle of three terms is the product of the others.
= aₙ = ar^(n−1),  b^2 = ac
= Sₙ = {a(r^n − 1)|r − 1} (r ≠ 1)
# 합과 일반항의 관계 // From sums to terms
n이 2 이상일 때 aₙ = Sₙ − Sₙ₋₁ 이고, 첫째항은 a₁ = S₁ 입니다. // For n ≥ 2, aₙ = Sₙ − Sₙ₋₁, and a₁ = S₁.
# 시그마 // Sigma notation
합은 나누고 상수는 밖으로 꺼낼 수 있습니다. // Sums split and constants come out.
= Σ(3k + 2) = 3Σk + 2n
# 수학적 귀납법 // Mathematical induction
① n = 1 일 때 확인 ② n = k 일 때 성립한다고 하고 n = k + 1 일 때도 성립함을 보입니다. 도미노와 같습니다. // ① Check n = 1. ② Assume n = k and prove n = k + 1. Like dominoes.
? 첫째항 5, 공차 3인 등차수열의 첫 10항의 합은? // Find the sum of the first 10 terms with first term 5 and difference 3.
> 제10항: 5 + 9 × 3 = 32 // 10th term: 5 + 9 × 3 = 32
> 10 × (5 + 32) ÷ 2 = 185
? 첫째항 3, 공비 2인 등비수열의 첫 6항의 합은? // Find the sum of the first 6 terms with first term 3 and ratio 2.
> 3 × (2^6 - 1) ÷ (2 - 1) = 189
? k = 1부터 10까지 (2k + 1)의 합은? // Find the sum of (2k + 1) for k = 1 to 10.
> 2 × 55 + 10 = 120
! 제n항에 d를 n번 더하기 → 첫째항에서 n − 1번만 더합니다. // Adding d n times for the nth term. Add it only n − 1 times.
! Σk^2 을 (Σk)^2 으로 계산하기 → 1 + 4 와 (1 + 2)^2 은 다릅니다. // Treating Σk^2 as (Σk)^2. 1 + 4 is not (1 + 2)^2.
o 4, 4, 4, … 는 등차수열이면서 등비수열이다. // 4, 4, 4, … is both arithmetic and geometric.
x 등비수열의 공비는 항상 양수이다. → 1, -2, 4, … 처럼 음수일 수 있습니다. // A common ratio is always positive. → It may be negative, as in 1, -2, 4, ….
o 1부터 100까지의 합은 5050이다. // The sum from 1 to 100 is 5050.`;

  N.h2u4 = `
# 극한의 뜻 // What a limit is
x가 a에 한없이 가까워질 때 f(x)가 가까워지는 값입니다. x = a 에서의 함숫값과는 관계가 없습니다. // The value f(x) approaches as x approaches a. The value at x = a itself does not matter.
# 좌극한과 우극한 // One-sided limits
왼쪽에서 다가간 값과 오른쪽에서 다가간 값이 같을 때만 극한이 있습니다. // The limit exists only when the left and right limits agree.
= x → a−,  x → a+
# 0/0 꼴 // The 0/0 form
인수분해로 약분하거나 근호가 있으면 유리화한 뒤 대입합니다. // Factor and cancel, or rationalize a root, then substitute.
# ∞/∞ 꼴 // The ∞/∞ form
분모의 최고차항으로 모두 나눕니다. 분자와 분모의 차수가 같으면 최고차항의 계수의 비입니다. // Divide everything by the highest power below. Equal degrees give the ratio of leading coefficients.
= lim (x→∞) {6x^2 + x|2x^2 − 5} = 3
# 미정계수 // Finding unknowns
극한값이 있고 분모가 0으로 가면 분자도 0으로 가야 합니다. // If the limit exists and the denominator tends to 0, so must the numerator.
# 연속과 사잇값 정리 // Continuity and the IVT
함숫값이 있고, 극한값이 있고, 둘이 같으면 연속입니다. 연속함수의 부호가 구간 양 끝에서 다르면 그 사이에 근이 있습니다. // Continuous: the value exists, the limit exists, and they agree. If a continuous function changes sign over an interval, it has a root inside.
? lim (x→2) {x^2 − 4|x − 2} 의 값은? // Find lim (x→2) {x^2 − 4|x − 2}.
> {(x − 2)(x + 2)|x − 2} = x + 2
> 2 + 2 = 4
? lim (x→1) {x^2 + ax − 3|x − 1} 이 존재할 때 a와 극한값은? // lim (x→1) {x^2 + ax − 3|x − 1} exists. Find a and the limit.
> 분자가 0: 1 + a - 3 = 0 → a = 2 // Numerator 0: 1 + a - 3 = 0 → a = 2
> {(x − 1)(x + 3)|x − 1} → 1 + 3 = 4
! 0/0 이 나오면 답을 0이나 1로 쓰기 → 아직 정해지지 않은 꼴이라 식을 바꿔야 합니다. // Answering 0 or 1 for 0/0. It is undetermined, so rewrite the expression.
! 함숫값이 없으면 극한도 없다고 하기 → 극한은 주변의 값으로 정해집니다. // Saying no value means no limit. Limits depend on nearby values.
o 다항함수는 모든 실수에서 연속이다. // Polynomials are continuous everywhere.
x 극한값이 있으면 그 점에서 연속이다. → 함숫값과 같아야 합니다. // If the limit exists the function is continuous. → It must equal the function value.
o 좌극한과 우극한이 다르면 극한은 존재하지 않는다. // If the one-sided limits differ, the limit does not exist.`;

  N.h2u5 = `
# 평균변화율과 미분계수 // Average and instantaneous rates
평균변화율은 두 점을 잇는 직선의 기울기, 미분계수는 두 점이 하나로 모일 때의 접선의 기울기입니다. // The average rate is the slope between two points; the derivative is the tangent's slope as the points merge.
= f′(a) = lim (h→0) {f(a + h) − f(a)|h}
# 미분 공식 // Differentiation rules
상수는 0이 되고, 항마다 따로 미분합니다. // Constants vanish; differentiate term by term.
= (x^n)′ = nx^(n−1),  (fg)′ = f′g + fg′
= (4x^3 - 5x + 7)′ = 12x^2 - 5
# 미분가능과 연속 // Differentiable and continuous
미분가능하면 연속이지만, 연속이라고 모두 미분가능한 것은 아닙니다. 뾰족한 점에서는 미분할 수 없습니다. // Differentiable implies continuous, but not the reverse. Sharp corners have no derivative.
# 접선의 방정식 // Tangent lines
= y − f(a) = f′(a)(x − a)
# 증가, 감소와 극값 // Increase, decrease, extrema
f′(x) > 0 이면 증가, f′(x) < 0 이면 감소합니다. f′(x) = 0 인 곳의 앞뒤 부호를 표로 정리합니다. // f′(x) > 0 means increasing, f′(x) < 0 decreasing. Make a sign table around the zeros of f′(x).
# 속도와 가속도 // Velocity and acceleration
위치를 미분하면 속도, 속도를 미분하면 가속도입니다. // Differentiate position for velocity, velocity for acceleration.
= v(t) = x′(t),  a(t) = v′(t)
? 곡선 y = x^3 - 2x 위의 점 (1, -1)에서의 접선은? // Find the tangent to y = x^3 - 2x at (1, -1).
> y′ = 3x^2 - 2, 기울기: 3 × 1 - 2 = 1 // y′ = 3x^2 - 2, slope: 3 × 1 - 2 = 1
> y + 1 = 1 × (x - 1) → y = x - 2
? f(x) = x^3 - 3x^2 + 1 의 극댓값과 극솟값은? // Find the local maximum and minimum of f(x) = x^3 - 3x^2 + 1.
> f′(x) = 3x^2 - 6x = 3x(x - 2)
> x = 0 에서 + → −, x = 2 에서 − → + // + to − at x = 0, − to + at x = 2
> 극댓값 f(0) = 1, 극솟값 f(2) = 8 - 12 + 1 = -3 // Max f(0) = 1, min f(2) = 8 - 12 + 1 = -3
! f′(a) = 0 이면 항상 극값이라고 하기 → y = x^3 의 x = 0 처럼 부호가 바뀌지 않으면 극값이 아닙니다. // Assuming f′(a) = 0 always gives an extremum. At x = 0 on y = x^3 the sign does not change.
! (fg)′ = f′g′ 으로 계산하기 → 한쪽씩 미분해 더합니다. // Writing (fg)′ = f′g′. Differentiate one at a time and add.
o 상수함수의 도함수는 0이다. // The derivative of a constant is 0.
x 극댓값은 항상 극솟값보다 크다. → 함수에 따라 작을 수도 있습니다. // A local maximum is always above a local minimum. → Not for every function.
o y = |x| 는 x = 0 에서 미분가능하지 않다. // y = |x| is not differentiable at x = 0.`;

  N.h2u6 = `
# 부정적분 // Antiderivatives
미분해서 f(x)가 되는 함수를 찾습니다. 상수는 미분하면 사라지므로 적분상수 C를 붙입니다. // Find functions whose derivative is f(x). Constants vanish when differentiated, so add C.
= ∫ x^n dx = {x^(n+1)|n + 1} + C
= ∫ (6x^2 − 4x + 1) dx = 2x^3 − 2x^2 + x + C
# 정적분 // Definite integrals
원시함수에 위끝을 넣은 값에서 아래끝을 넣은 값을 뺍니다. C는 서로 지워지므로 쓰지 않아도 됩니다. // Put in the upper limit, then subtract the value at the lower limit. C cancels.
= ∫[a, b] f(x) dx = [F(x)]⟨a, b⟩ = F(b) − F(a)
# 정적분의 성질 // Properties
위끝과 아래끝을 바꾸면 부호가 바뀌고, 구간은 이어 붙일 수 있습니다. // Swapping the limits changes the sign, and intervals can be joined.
= ∫[a, a] f(x) dx = 0
= ∫[a, c] f(x) dx + ∫[c, b] f(x) dx = ∫[a, b] f(x) dx
# 우함수와 기함수 // Even and odd functions
아래끝과 위끝이 −a, a이면 홀수 차수 항의 적분은 0, 짝수 차수 항은 0부터 a까지의 2배입니다. // From −a to a odd powers integrate to 0 and even powers to twice the integral from 0 to a.
# 넓이 // Area
x축 아래에 있으면 정적분이 음수이므로 −를 붙입니다. 두 곡선 사이는 (위) − (아래)를 적분합니다. // Below the axis the integral is negative, so change the sign. Between curves integrate top minus bottom.
= S = ∫[a, b] |f(x)| dx
# 속도와 거리 // Velocity and distance
속도를 적분하면 위치의 변화량, 속도의 절댓값을 적분하면 움직인 거리입니다. // Integrating velocity gives displacement; integrating its absolute value gives distance travelled.
? ∫[1, 3] (3x^2 − 2x) dx 의 값은? // Evaluate ∫[1, 3] (3x^2 − 2x) dx.
> [x^3 − x^2]⟨1, 3⟩
> (27 - 9) - (1 - 1) = 18
? y = x^2 - 2x 와 x축으로 둘러싸인 넓이는? // Find the area between y = x^2 - 2x and the x-axis.
> x = 0, 2 에서 만나고 그 사이는 x축 아래입니다. // It meets the axis at x = 0 and 2 and lies below between them.
> −∫[0, 2] (x^2 − 2x) dx = −[{x^3|3} − x^2]⟨0, 2⟩
> -({8|3} - 4) = {4|3}
! 부정적분에서 C를 빠뜨리기 → 부정적분에는 항상 붙입니다. // Forgetting C. An indefinite integral always needs it.
! 넓이를 구할 때 음수인 값을 그대로 쓰기 → 넓이는 항상 0 이상입니다. // Leaving a negative area. Areas are never negative.
o ∫[-1, 1] x^3 dx = 0 이다. // ∫[-1, 1] x^3 dx = 0.
x 정적분의 값은 항상 넓이와 같다. → x축 아래 부분은 음수로 계산됩니다. // A definite integral always equals the area. → Parts below the axis count as negative.
o 미분과 적분은 서로 반대인 계산이다. // Differentiation and integration undo each other.`;

  N.h3u1 = `
# 원순열 // Circular arrangements
돌려서 같아지는 것은 하나로 봅니다. 한 사람을 고정하고 나머지를 세웁니다. // Rotations count as one. Fix one person and arrange the rest.
= (n − 1)!
# 중복순열 // Ordered choices with repetition
같은 것을 여러 번 골라도 되고 순서를 생각합니다. 자리마다 n가지입니다. // Repeats allowed and order matters: n choices for each place.
= n × n × … × n = n^r
# 같은 것이 있는 순열 // Arrangements with equal items
전체 순열을 같은 것끼리 바꾸는 수로 나눕니다. // Divide all orders by the swaps among equal items.
= {n!|p! q!}
# 중복조합 // Unordered choices with repetition
순서 없이 중복을 허용해 고릅니다. x + y + z = r 의 음이 아닌 정수 해의 개수와 같습니다. // Choose without order, repeats allowed. It counts non-negative solutions of x + y + z = r.
= nHr = (n+r−1)Cr
# 이항정리 // Binomial theorem
전개식의 계수는 조합의 수이고 파스칼의 삼각형으로도 구합니다. // The coefficients are combinations, also found in Pascal's triangle.
= nC0 + nC1 + … + nCn = 2^n
? a, a, a, b, b 를 한 줄로 나열하는 경우의 수는? // How many ways can a, a, a, b, b be arranged?
> 5 × 4 × 3 × 2 × 1 ÷ (6 × 2) = 10
? x + y + z = 6 의 자연수 해의 개수는? // How many positive integer solutions has x + y + z = 6?
> 1씩 먼저 나누어 주면 남은 3을 세 문자에 나눕니다: 3H3 = 5C3 // Give 1 to each first; share the remaining 3: 3H3 = 5C3
> 5 × 4 ÷ 2 = 10
? (x + 2)^5 에서 x^3 의 계수는? // Find the coefficient of x^3 in (x + 2)^5.
> 5C2 × 2^2
> 10 × 4 = 40
! n^r 에서 n과 r을 바꾸기 → ‘자리마다 몇 가지?’라고 물으면 그 수가 밑입니다. // Swapping n and r in n^r. The base is the number of choices per place.
! 자연수 해인데 음이 아닌 정수 해처럼 세기 → 1씩 먼저 나누어 줍니다. // Counting positive solutions as non-negative ones. Give 1 to each first.
o 5명이 원탁에 앉는 경우의 수는 24이다. // 5 people can sit at a round table in 24 ways.
x 3H2 = 3C2 이다. → 3H2 = 4C2 = 6 입니다. // 3H2 = 3C2. → 3H2 = 4C2 = 6.
o (1 + 1)^4 = 16 은 4C0부터 4C4까지의 합이다. // (1 + 1)^4 = 16 is the sum of 4C0 to 4C4.`;

  N.h3u2 = `
# 확률의 덧셈정리 // Addition rule
겹치는 부분은 두 번 더해지므로 한 번 뺍니다. // The overlap is counted twice, so subtract it once.
= P(A∪B) = P(A) + P(B) − P(A∩B)
# 여사건 // Complements
‘적어도’, ‘~가 아닌’이 보이면 반대 경우를 먼저 생각합니다. // For “at least” or “not”, think of the opposite first.
= P(Aᶜ) = 1 − P(A)
# 조건부확률 // Conditional probability
A가 일어났다는 것을 알 때 B가 일어날 확률입니다. 전체가 A로 줄어든다고 생각합니다. // The chance of B knowing A happened. The whole space shrinks to A.
= P(B|A) = P(A∩B) ÷ P(A)
# 곱셈정리 // Multiplication rule
= P(A∩B) = P(A) × P(B|A)
# 독립과 종속 // Independent or dependent
한쪽이 일어나도 다른 쪽의 확률이 변하지 않으면 독립입니다. 곱으로 확인합니다. // Independent if one does not change the other's chance. Check with the product.
= P(A∩B) = P(A)P(B)
# 독립시행 // Repeated independent trials
어느 번에 성공할지 고르는 수를 곱해야 합니다. // Multiply by the ways to choose which trials succeed.
= nCr p^r (1 − p)^(n−r)
? 10개 중 불량품이 3개입니다. 넣지 않고 2개를 꺼낼 때 둘째가 불량품일 확률은? // 3 of 10 items are faulty. Two are drawn without replacement. Find P(second is faulty).
> 첫째 불량: {3|10} × {2|9} = {6|90} // First faulty: {3|10} × {2|9} = {6|90}
> 첫째 정상: {7|10} × {3|9} = {21|90} // First good: {7|10} × {3|9} = {21|90}
> {6|90} + {21|90} = {3|10}
? 주사위를 4번 던질 때 3의 배수가 정확히 2번 나올 확률은? // Roll a die 4 times. Find P(exactly two multiples of 3).
> 6 × ({1|3})^2 × ({2|3})^2 = {24|81} = {8|27}
! P(B|A)와 P(A|B)를 같다고 하기 → 나누는 확률이 다릅니다. // Treating P(B|A) and P(A|B) as equal. The denominators differ.
! 배반과 독립을 같은 말로 쓰기 → 배반은 함께 일어날 수 없는 것이고, 독립은 서로 영향이 없는 것입니다. // Mixing up exclusive and independent. Exclusive: cannot both happen. Independent: no influence.
o A, B가 독립이면 A와 Bᶜ도 독립이다. // If A and B are independent, so are A and Bᶜ.
x 확률이 0이 아닌 두 배반사건은 독립이다. → 한쪽이 일어나면 다른 쪽은 0이 되므로 종속입니다. // Exclusive events with non-zero probability are independent. → One rules out the other, so they are dependent.
o 동전을 두 번 던지는 것은 독립시행이다. // Tossing a coin twice is a set of independent trials.`;

  N.h3u3 = `
# 확률변수와 확률분포 // Random variables
X가 가질 수 있는 값마다 확률을 적은 표가 확률분포이고, 확률의 합은 1입니다. // A distribution lists the probability of each value of X. They total 1.
# 평균, 분산, 표준편차 // Mean, variance, standard deviation
= E(X) = Σ xp,  V(X) = E(X^2) − (E(X))^2
= E(aX + b) = aE(X) + b,  V(aX + b) = a^2 V(X)
# 이항분포 // Binomial distribution
성공 확률이 p인 독립시행을 n번 할 때 성공한 횟수의 분포입니다. // The number of successes in n independent trials with success chance p.
= B(n, p) : np,  np(1 − p)
# 정규분포 // Normal distribution
평균 m에 대해 대칭인 종 모양입니다. m은 위치, σ는 퍼진 정도를 정합니다. 표준화하면 확률표를 쓸 수 있습니다. // A bell curve symmetric about m. m sets the position and σ the spread. Standardize to use the table.
= Z = {X − m|σ}
# 표본평균 // Sample means
크기가 n인 표본의 평균은 모평균과 같은 평균을 가지고, 퍼진 정도는 √(n)으로 나눈 만큼 줄어듭니다. // Means of samples of size n centre on the population mean, with spread divided by √(n).
= E(X̄) = m,  σ(X̄) = {σ|√(n)}
# 모평균의 추정 // Estimating a mean
신뢰도 95%의 신뢰구간입니다. 표본이 클수록 구간이 짧아집니다. // The 95% confidence interval. Larger samples give shorter intervals.
= x̄ − 1.96 × {σ|√(n)} ≤ m ≤ x̄ + 1.96 × {σ|√(n)}
? X의 값이 1, 2, 3이고 확률이 {1|4}, {1|2}, {1|4} 일 때 E(X)와 V(X)는? // X takes 1, 2, 3 with probabilities {1|4}, {1|2}, {1|4}. Find E(X) and V(X).
> 1 × {1|4} + 2 × {1|2} + 3 × {1|4} = 2
> E(X^2): 1 × {1|4} + 4 × {1|2} + 9 × {1|4} = {9|2}
> {9|2} - 4 = {1|2}
? X가 N(70, 5^2)을 따를 때 P(X ≥ 80)은? // X ~ N(70, 5^2). Find P(X ≥ 80).
> Z = (80 - 70) ÷ 5 = 2
> 0.5 - 0.4772 = 0.0228
! V(2X + 3)을 2V(X) + 3 으로 계산하기 → 4V(X) 입니다. 더한 수는 영향이 없습니다. // Taking V(2X + 3) as 2V(X) + 3. It is 4V(X); added constants do nothing.
! 표준화할 때 분산으로 나누기 → 표준편차로 나눕니다. // Dividing by the variance when standardizing. Use the standard deviation.
o B(100, 0.5)의 평균은 50이다. // B(100, 0.5) has mean 50.
x 표본의 크기가 커지면 표본평균의 표준편차도 커진다. → 작아집니다. // Larger samples increase the spread of the mean. → They reduce it.
o 정규분포에서 P(X ≥ m) = 0.5 이다. // In a normal distribution P(X ≥ m) = 0.5.`;

  N.h3u4 = `
# 수렴과 발산 // Convergence and divergence
항이 한 값에 한없이 가까워지면 수렴, 아니면 발산합니다. 진동하는 것도 발산입니다. // Terms approaching one value converge; otherwise they diverge, oscillation included.
# 분수 꼴의 극한 // Limits of quotients
분모의 최고차항으로 분자와 분모를 나눕니다. 분자의 차수가 낮으면 0, 같으면 계수의 비, 높으면 발산합니다. // Divide by the highest power below. Lower degree on top: 0. Equal: ratio. Higher: diverges.
# ∞ − ∞ 꼴 // The ∞ − ∞ form
근호가 있으면 유리화합니다. // Rationalize when there is a root.
= √(n^2 + 4n) − n = {4n|√(n^2 + 4n) + n} → 2
# 등비수열의 극한 // Limits of r^n
r이 -1보다 크고 1보다 작으면 0, r = 1이면 1로 수렴합니다. 그 밖에는 발산합니다. // r^n tends to 0 for r strictly between -1 and 1, to 1 for r = 1, and diverges otherwise.
# 급수 // Series
부분합의 극한이 급수의 합입니다. 급수가 수렴하면 항은 0으로 가지만, 항이 0으로 간다고 모두 수렴하지는 않습니다. // A series' sum is the limit of its partial sums. Convergence forces terms to 0, but terms going to 0 is not enough.
# 등비급수 // Geometric series
= a + ar + ar^2 + … = {a|1 − r} (|r| < 1)
? lim (n→∞) {3n^2 − n|n^2 + 2} 의 값은? // Find lim (n→∞) {3n^2 − n|n^2 + 2}.
> n^2 으로 나눕니다: {3 − 1/n|1 + 2/n^2} // Divide by n^2: {3 − 1/n|1 + 2/n^2}
> (3 - 0) ÷ (1 + 0) = 3
? 순환소수 0.727272… 를 등비급수로 나타내어 분수로 고치세요. // Write 0.727272… as a geometric series and turn it into a fraction.
> 첫째항 0.72, 공비 0.01 // First term 0.72, ratio 0.01
> 0.72 ÷ (1 - 0.01) = {72|99} = {8|11}
! 공비를 확인하지 않고 합 공식 쓰기 → |r| < 1 일 때만 합이 있습니다. // Using the sum formula without checking r. It needs |r| < 1.
! ∞ − ∞ 를 0이라고 하기 → 두 식이 커지는 빠르기가 다를 수 있습니다. // Calling ∞ − ∞ zero. The two may grow at different rates.
o lim (n→∞) ({1|2})^n = 0 이다. // lim (n→∞) ({1|2})^n = 0.
x 항이 0에 가까워지는 급수는 항상 수렴한다. → 1 + {1|2} + {1|3} + … 은 발산합니다. // A series whose terms tend to 0 always converges. → 1 + {1|2} + {1|3} + … diverges.
o 1 + {1|2} + {1|4} + … = 2 이다. // 1 + {1|2} + {1|4} + … = 2.`;

  N.h3u5 = `
# e와 자연로그 // e and natural logs
e는 약 2.718인 무리수이고 밑이 e인 로그를 ln으로 씁니다. // e is an irrational number, about 2.718, and ln is the logarithm with base e.
= lim (x→0) (1 + x)^(1/x) = e
= lim (x→0) {e^x − 1|x} = 1,  lim (x→0) {ln(1 + x)|x} = 1
# 기본 미분 공식 // Basic derivatives
= (e^x)′ = e^x,  (ln x)′ = {1|x}
= (sin x)′ = cos x,  (cos x)′ = −sin x
= (a^x)′ = a^x ln a
# 몫의 미분 // Quotient rule
분자를 먼저 미분한 것에서 시작해 뺍니다. // Start with the derivative of the top, then subtract.
= {f|g} ′ = {f′g − fg′|g^2}
# 합성함수의 미분 // Chain rule
겉을 미분하고 속을 그대로 둔 뒤, 속의 미분을 곱합니다. // Differentiate the outside, keep the inside, then multiply by the inside's derivative.
= (e^(3x))′ = 3e^(3x),  (sin 2x)′ = 2 cos 2x
# 여러 가지 미분법 // Other techniques
음함수는 y도 x의 함수로 보고 미분하고, 매개변수로 나타낸 함수는 각각 미분해 나눕니다. // Implicit: treat y as a function of x. Parametric: divide the two derivatives.
# 이계도함수와 변곡점 // Second derivative
f″(x) > 0 이면 아래로 볼록, f″(x) < 0 이면 위로 볼록합니다. 부호가 바뀌는 점이 변곡점입니다. // f″(x) > 0 is concave up, f″(x) < 0 concave down. An inflection point is where the sign changes.
? y = x^2 e^x 을 미분하세요. // Differentiate y = x^2 e^x.
> y′ = 2x × e^x + x^2 × e^x
> y′ = (x^2 + 2x)e^x
? y = (2x + 1)^4 의 x = 0 에서의 미분계수는? // Find the derivative of y = (2x + 1)^4 at x = 0.
> y′ = 4(2x + 1)^3 × 2
> 4 × 1 × 2 = 8
? lim (x→0) {sin 5x|2x} 의 값은? // Find lim (x→0) {sin 5x|2x}.
> {sin 5x|5x} × {5|2} → 1 × {5|2} = {5|2}
! 속의 미분을 곱하지 않기 → (sin 2x)′ 은 cos 2x 가 아니라 2 cos 2x 입니다. // Forgetting the inner derivative. (sin 2x)′ is 2 cos 2x, not cos 2x.
! (cos x)′ 의 부호를 빠뜨리기 → −sin x 입니다. // Losing the sign of (cos x)′. It is −sin x.
o y = e^x 의 점 (0, 1)에서의 접선의 기울기는 1이다. // The tangent to y = e^x at (0, 1) has slope 1.
x (ln 3x)′ = {1|3x} 이다. → 속의 미분 3을 곱해 {1|x} 입니다. // (ln 3x)′ = {1|3x}. → Multiply by 3 to get {1|x}.
x f″(a) = 0 이면 항상 변곡점이다. → 부호가 바뀌는지 확인해야 합니다. // f″(a) = 0 always gives an inflection point. → Check that the sign changes.`;

  N.h3u6 = `
# 기본 적분 공식 // Basic integrals
미분 공식을 거꾸로 읽습니다. // Read the derivative rules backwards.
= ∫ e^x dx = e^x + C,  ∫ {1|x} dx = ln|x| + C
= ∫ sin x dx = −cos x + C,  ∫ cos x dx = sin x + C
# 치환적분 // Substitution
식 안에 어떤 함수와 그 도함수가 함께 있으면 그 함수를 t로 놓습니다. 정적분에서는 구간도 t의 값으로 바꿉니다. // When a function and its derivative both appear, call the function t. In a definite integral change the limits too.
= ∫ f(ax + b) dx = {1|a}F(ax + b) + C
= ∫ {f′(x)|f(x)} dx = ln|f(x)| + C
# 부분적분 // Integration by parts
로그, 다항, 삼각, 지수 순서에서 앞에 있는 것을 미분할 함수로 고르면 편합니다. // Choose the function to differentiate in the order log, polynomial, trig, exponential.
= ∫ u v′ dx = uv − ∫ u′ v dx
# 정적분과 급수 // Integrals as limits of sums
구간을 n등분한 직사각형의 넓이의 합의 극한이 정적분입니다. // The limit of n rectangle areas is the definite integral.
# 넓이와 부피 // Area and volume
단면의 넓이가 S(x)인 입체의 부피는 S(x)를 적분한 값입니다. // A solid with cross-section S(x) has volume equal to the integral of S(x).
= V = ∫[a, b] S(x) dx
? ∫[0, 1] 2x e^(x^2) dx 의 값은? // Evaluate ∫[0, 1] 2x e^(x^2) dx.
> t = x^2, 2x dx = dt, 구간은 0부터 1 // t = x^2, 2x dx = dt, limits 0 to 1
> ∫[0, 1] e^t dt = [e^t]⟨0, 1⟩ = e − 1
? ∫[0, 1] x e^x dx 의 값은? // Evaluate ∫[0, 1] x e^x dx.
> u = x, v′ = e^x
> [x e^x]⟨0, 1⟩ − ∫[0, 1] e^x dx = e − (e − 1) = 1
! 치환한 뒤 원래 구간을 그대로 쓰기 → t의 구간으로 바꿉니다. // Keeping the old limits after substituting. Convert them to t.
! ∫ sin x dx = cos x 로 쓰기 → 미분해 보면 −cos x 임을 알 수 있습니다. // Writing ∫ sin x dx = cos x. Differentiate to check: it is −cos x.
o ∫ e^(2x) dx = {1|2}e^(2x) + C 이다. // ∫ e^(2x) dx = {1|2}e^(2x) + C.
x 곱의 적분은 각각 적분해 곱하면 된다. → 부분적분이나 치환적분을 씁니다. // The integral of a product is the product of integrals. → Use parts or substitution.
o ∫[1, e] {1|x} dx = 1 이다. // ∫[1, e] {1|x} dx = 1.`;

  N.h3u7 = `
# 포물선 // Parabola
한 점(초점)과 한 직선(준선)까지의 거리가 같은 점들의 모임입니다. // Points equally far from a point (focus) and a line (directrix).
= y^2 = 4px : F(p, 0),  x = −p
= x^2 = 4py : F(0, p),  y = −p
# 타원 // Ellipse
두 초점까지의 거리의 합이 일정한 점들의 모임입니다. 합은 긴 축(장축)의 길이와 같습니다. // Points whose distances to two foci have a constant sum, equal to the major axis.
= {x^2|a^2} + {y^2|b^2} = 1,  c^2 = a^2 − b^2 (a > b)
b가 a보다 크면 초점은 y축 위에 있고 c^2 = b^2 − a^2 입니다. // If b is larger the foci lie on the y-axis and c^2 = b^2 − a^2.
# 쌍곡선 // Hyperbola
두 초점까지의 거리의 차가 일정한 점들의 모임입니다. 그래프는 점근선에 한없이 가까워집니다. // Points whose distances to two foci have a constant difference. The branches approach the asymptotes.
= {x^2|a^2} − {y^2|b^2} = 1,  c^2 = a^2 + b^2
= y = ±{b|a}x
# 접선 // Tangents
곡선 위의 점 (x₁, y₁)에서의 접선은 제곱 하나를 x₁x, y₁y로 바꾸어 씁니다. // At a point (x₁, y₁) on the curve, replace one of each square with x₁x and y₁y.
= y₁y = 2p(x + x₁),  {x₁x|a^2} + {y₁y|b^2} = 1
# 평행이동 // Shifts
식에 x − m, y − n이 있으면 중심과 초점도 함께 옮겨집니다. // With x − m and y − n the centre and foci move together.
? 포물선 y^2 = 12x 의 초점과 준선은? // Find the focus and directrix of y^2 = 12x.
> 4p = 12 → p = 3
> F(3, 0), x = -3
? 타원 {x^2|25} + {y^2|9} = 1 의 초점과 장축의 길이는? // Find the foci and major axis of {x^2|25} + {y^2|9} = 1.
> c^2: 25 - 9 = 16 → c = 4
> (±4, 0), 장축 2 × 5 = 10 // (±4, 0), major axis 2 × 5 = 10
! 타원과 쌍곡선의 c^2 을 섞기 → 타원은 빼고 쌍곡선은 더합니다. // Mixing the c^2 formulas. Subtract for ellipses, add for hyperbolas.
! 장축의 길이를 a라고 하기 → 중심에서 끝까지가 a이므로 2a 입니다. // Giving the major axis as a. It is 2a, from end to end.
o 타원 위의 점에서 두 초점까지의 거리의 합은 장축의 길이와 같다. // On an ellipse the two focal distances add up to the major axis.
x y^2 = -8x 는 오른쪽으로 열린다. → p가 음수라 왼쪽으로 열립니다. // y^2 = -8x opens right. → p is negative, so it opens left.
o 쌍곡선 x^2 − y^2 = 1 의 점근선은 y = ±x 이다. // The asymptotes of x^2 − y^2 = 1 are y = ±x.`;

  N.h3u8 = `
# 평면의 결정 // What fixes a plane
한 직선 위에 있지 않은 세 점, 한 직선과 그 밖의 한 점, 만나는 두 직선, 평행한 두 직선이 평면을 하나로 정합니다. // Three points not in line, a line and a point off it, two meeting lines, or two parallel lines.
# 직선과 평면의 수직 // A line perpendicular to a plane
평면 위의 평행하지 않은 두 직선과 수직이면 그 평면과 수직입니다. // It is enough to be perpendicular to two non-parallel lines in the plane.
# 삼수선의 정리 // Three perpendiculars theorem
점 P에서 평면에 내린 수선의 발 O, O에서 직선 l에 내린 수선의 발 H가 있으면 PH도 l과 수직입니다. // If PO is perpendicular to the plane and OH to line l in it, then PH is also perpendicular to l.
= PO ⊥ α,  OH ⊥ l → PH ⊥ l
# 이면각과 정사영 // Dihedral angles and projections
두 평면이 이루는 각은 교선에 수직인 두 직선이 이루는 각입니다. 기울어진 도형을 바닥에 비춘 넓이는 줄어듭니다. // The angle between planes is measured by lines perpendicular to their intersection. A tilted shape projects to a smaller area.
= S′ = S cos θ
# 공간좌표 // Coordinates in space
xy평면에 내린 수선의 발은 z = 0, xy평면에 대칭인 점은 z의 부호만 바뀝니다. // The foot on the xy-plane has z = 0; reflecting in it flips only the sign of z.
= (2, 3, 4) → (2, 3, 0), (2, 3, -4)
# 구의 방정식 // Spheres
= (x − a)^2 + (y − b)^2 + (z − c)^2 = r^2
? 두 점 A(1, 2, 3), B(3, -1, 9) 사이의 거리는? // Find the distance between A(1, 2, 3) and B(3, -1, 9).
> 2^2 + (-3)^2 + 6^2 = 49
> √(49) = 7
? 평면에서 거리가 3인 점 P의 수선의 발 O에서 직선 l까지의 거리가 4입니다. P에서 l까지의 거리는? // P is 3 above a plane at foot O, and O is 4 from line l in the plane. How far is P from l?
> 삼수선의 정리로 직각삼각형을 만듭니다: 3^2 + 4^2 = 25 // Three perpendiculars give a right triangle: 3^2 + 4^2 = 25
> 5
! 공간에서 만나지 않으면 평행하다고 하기 → 꼬인 위치를 확인합니다. // Calling non-meeting lines parallel. Check for skew lines.
! 거리 공식에서 z를 빠뜨리기 → 세 좌표의 차를 모두 제곱해 더합니다. // Dropping z in the distance. Square all three differences.
o 점 (1, 2, 0)은 xy평면 위에 있다. // (1, 2, 0) lies on the xy-plane.
x 한 평면에 평행한 두 직선은 서로 평행하다. → 만나거나 꼬인 위치일 수 있습니다. // Two lines parallel to a plane are parallel to each other. → They may meet or be skew.
o 정사영의 넓이는 원래 도형의 넓이보다 클 수 없다. // A projection is never larger than the original area.`;

  N.h3u9 = `
# 벡터의 뜻 // What a vector is
크기와 방향을 함께 가진 양입니다. 시작점이 달라도 크기와 방향이 같으면 같은 벡터입니다. // A quantity with size and direction. Vectors with the same size and direction are equal wherever they start.
# 덧셈, 뺄셈, 실수배 // Sum, difference, scalar multiple
덧셈은 이어 붙이기, 뺄셈은 반대 벡터를 더하기입니다. 음수를 곱하면 방향이 반대가 됩니다. // Add tip to tail; subtract by adding the opposite. A negative multiple reverses direction.
= AB + BC = AC,  AB = OB − OA
# 성분과 크기 // Components and length
= a = (a₁, a₂) → |a| = √(a₁² + a₂²)
# 평행한 벡터 // Parallel vectors
한 벡터가 다른 벡터의 실수배이면 평행합니다. // Two vectors are parallel when one is a multiple of the other.
= b = ka
# 내적 // Dot product
내적은 벡터가 아니라 수입니다. 예각이면 양수, 수직이면 0, 둔각이면 음수입니다. // The dot product is a number: positive for acute, 0 for perpendicular, negative for obtuse angles.
= a·b = |a||b|cos θ = a₁b₁ + a₂b₂
# 직선과 원의 벡터 표현 // Lines and circles
점 A를 지나고 방향벡터가 u인 직선은 p = a + tu 입니다. 법선벡터 n과 수직인 조건으로도 나타냅니다. // The line through A with direction u is p = a + tu. A normal vector n also describes it.
= n·(p − a) = 0
? a = (3, 1), b = (-1, 2) 일 때 2a − b 와 그 크기는? // a = (3, 1), b = (-1, 2). Find 2a − b and its length.
> (6, 2) − (-1, 2) = (7, 0)
> 7
? a = (1, 2), b = (3, 1) 이 이루는 각은? // Find the angle between a = (1, 2) and b = (3, 1).
> 내적: 1 × 3 + 2 × 1 = 5 // Dot product: 1 × 3 + 2 × 1 = 5
> |a| = √(5), |b| = √(10)
> cos θ = {5|√(50)} = {1|√(2)} → θ = 45°
? a = (2, k), b = (3, -1) 이 수직일 때 k는? // a = (2, k) and b = (3, -1) are perpendicular. Find k.
> 2 × 3 + k × (-1) = 0
> k = 6
! 내적의 결과를 벡터로 쓰기 → 성분끼리 곱한 뒤 더한 하나의 수입니다. // Writing a dot product as a vector. Multiply components and add to get one number.
! |a + b| = |a| + |b| 로 계산하기 → 방향이 같을 때만 같습니다. // Assuming |a + b| = |a| + |b|. Only when the directions match.
o a·a = |a|^2 이다. // a·a = |a|^2.
x a·b = 0 이면 둘 중 하나는 영벡터이다. → 수직이어도 0입니다. // If a·b = 0 one of them is zero. → Perpendicular vectors also give 0.
o (2, 4)와 (1, 2)는 평행하다. // (2, 4) and (1, 2) are parallel.`;
})(typeof window !== 'undefined' ? window : globalThis);
