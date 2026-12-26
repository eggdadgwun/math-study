/* IB 전용 단원(ib1~ib11)의 핵심 정리·예제·실수·OX, 만화. 형식은 notes-1.js, story-1.js 와 같음 */
(function (G) {
  const MS = G.MS, N = MS.noteText = MS.noteText || {};
  N.ib1 = `
# 연역 증명 // Deductive proof
몇 개를 확인하는 것은 증명이 아닙니다. 문자로 놓고 언제나 성립함을 보입니다. // Checking a few cases is not a proof. Use letters and show it always works.
= 짝수 2k,  홀수 2k + 1,  연속한 수 n, n + 1 // even 2k,  odd 2k + 1,  consecutive n, n + 1
# 반례와 모순 증명 // Counterexample and contradiction
"언제나"가 거짓임은 예 하나로 보입니다. // One example is enough to break an “always”.
모순 증명은 결론이 거짓이라고 가정해 말이 안 되는 결과를 끌어냅니다. // For contradiction, assume the conclusion is false and reach something impossible.
= 결론을 부정 → 모순 → 결론은 참 // deny the conclusion → contradiction → it is true
# 수학적 귀납법 // Mathematical induction
= ① n = 1 일 때 참 // ① true for n = 1
= ② n = k 일 때 참 → n = k + 1 일 때 참 // ② true for n = k → true for n = k + 1
두 가지를 모두 보이면 모든 자연수에 대하여 참입니다. // With both steps it holds for every natural number.
# 나누어떨어짐 증명 // Divisibility proofs
n = k 의 식이 보이도록 고쳐 쓰는 것이 비결입니다. // The trick is to rewrite so the n = k expression appears.
= a^(k + 1) − 1 = a(a^k − 1) + (a − 1)
? 홀수와 홀수의 합이 짝수임을 증명하세요. // Prove that odd + odd is even.
> (2a + 1) + (2b + 1) = 2a + 2b + 2
> = 2(a + b + 1) 이므로 짝수 // = 2(a + b + 1), which is even
? 1 + 3 + 5 + … + (2n − 1) = n^2 에서 n = k + 1 로 갈 때 더하는 항은? // In 1 + 3 + 5 + … + (2n − 1) = n^2, which term is added to go to n = k + 1?
> 2(k + 1) − 1 = 2k + 1
> k^2 + 2k + 1 = (k + 1)^2 이므로 성립 // k^2 + 2k + 1 = (k + 1)^2, so it holds
? 4^n − 1 은 언제나 어떤 수의 배수일까요? // Every 4^n − 1 is a multiple of which number?
> n = 1 : 4 − 1 = 3
> 4^(k + 1) − 1 = 4(4^k − 1) + 3 → 3의 배수 // 4^(k + 1) − 1 = 4(4^k − 1) + 3 → a multiple of 3
! 예를 여러 개 확인하고 증명했다고 하기 → 문자로 모든 경우를 다뤄야 합니다. // Calling a few checked cases a proof. Letters must cover every case.
! 귀납법에서 n = 1 을 빠뜨리기 → 첫 도미노가 쓰러지지 않으면 아무 일도 일어나지 않습니다. // Skipping n = 1 in induction. If the first domino stands, nothing falls.
o 반례는 하나만 찾아도 충분하다. // A single counterexample is enough.
x 귀납법은 n = k 일 때만 보이면 된다. → n = k 에서 n = k + 1 로 넘어가는 것을 보여야 합니다. // Induction only needs n = k. → You must show how n = k leads to n = k + 1.
o "x > 3 또는 y > 3"의 부정은 "x ≤ 3 이고 y ≤ 3"이다. // The opposite of “x > 3 or y > 3” is “x ≤ 3 and y ≤ 3”.`;

  N.ib2 = `
# 절댓값과 편각 // Modulus and argument
복소수를 평면의 점으로 보면 원점까지의 거리가 절댓값, 양의 실수축에서 잰 각이 편각입니다. // Plot the number as a point: its distance from 0 is the modulus, its angle from the positive real axis is the argument.
= r = ∣z∣ = √(a^2 + b^2),  tan θ = {b|a}
# 극형식과 오일러 꼴 // Polar and Euler form
= z = r(cos θ + i sin θ) = r cis θ = r e^(iθ)
= a = r cos θ,  b = r sin θ
# 곱하면 돌고 늘어난다 // Multiplying turns and stretches
길이는 곱하고 각은 더합니다. 나눗셈은 거꾸로입니다. // Multiply lengths and add angles. Division does the opposite.
= r₁ cis α × r₂ cis β = r₁r₂ cis(α + β)
# 드무아브르 정리와 n제곱근 // De Moivre and nth roots
= (r cis θ)^n = r^n cis nθ
n제곱근은 n개이고, 원 위에 같은 간격으로 놓입니다. // There are n nth roots, evenly spaced on a circle.
= 간격 = {360°|n} // spacing = {360°|n}
? z = −1 + i 를 극형식으로 나타내세요. // Write z = −1 + i in polar form.
> r = √(1 + 1) = √2
> 제2사분면이므로 θ = 135° → √2 cis 135° // Second quadrant, so θ = 135° → √2 cis 135°
? 2 cis 40° × 3 cis 50° 를 계산하세요. // Find 2 cis 40° × 3 cis 50°.
> 6 cis 90° = 6i
? (1 + i)^8 의 값은? // Find (1 + i)^8.
> (√2)^8 = 16,  8 × 45° = 360°
> 16 cis 360° = 16
! 편각을 tan 만으로 정하기 → 어느 사분면인지 꼭 그림으로 확인합니다. // Finding the argument from tan alone. Always check the quadrant with a sketch.
! 곱할 때 각도 곱하기 → 각은 더합니다. // Multiplying the angles too. Angles are added.
o i를 곱하면 원점을 중심으로 90° 돈다. // Multiplying by i turns a number 90° about 0.
x z^5 = 1 의 근은 1 하나뿐이다. → 복소수까지 생각하면 근은 5개입니다. // z^5 = 1 has only one root. → Among complex numbers there are 5.
o cis θ 의 절댓값은 언제나 1이다. // The modulus of cis θ is always 1.`;

  N.ib3 = `
# 직선의 벡터 방정식 // Vector equation of a line
지나는 점 하나와 방향 하나면 직선이 정해집니다. // One point and one direction fix a line.
= r = a + tv
= x = a₁ + tv₁,  y = a₂ + tv₂,  z = a₃ + tv₃
# 두 직선의 위치 관계 // Two lines in space
방향벡터가 실수배이면 평행합니다. 아니면 만나거나 꼬인 위치입니다. // Proportional directions mean parallel. Otherwise they meet or are skew.
= 평행 / 한 점에서 만남 / 꼬인 위치 // parallel / meet at a point / skew
# 벡터곱과 평면의 방정식 // Vector product and planes
벡터곱은 두 벡터에 모두 수직이므로 법선벡터가 됩니다. // The vector product is perpendicular to both vectors, so it serves as a normal.
= u × v = (u₂v₃ − u₃v₂,  u₃v₁ − u₁v₃,  u₁v₂ − u₂v₁)
= n = (a, b, c) → ax + by + cz = d
# 교점, 각, 거리 // Meeting point, angle, distance
직선의 x, y, z를 평면의 식에 넣어 t를 구합니다. // Put the line’s x, y, z into the plane and solve for t.
= 직선과 평면의 각: sin θ = {∣n · v∣|∣n∣∣v∣} // line and plane: sin θ = {∣n · v∣|∣n∣∣v∣}
? 두 점 (1, 2, 3), (4, 0, 5) 를 지나는 직선의 방정식은? // Find the line through (1, 2, 3) and (4, 0, 5).
> v = (4 − 1, 0 − 2, 5 − 3) = (3, −2, 2)
> r = (1, 2, 3) + t(3, −2, 2)
? 점 (1, 0, 2) 를 지나고 법선벡터가 (2, 3, 4) 인 평면은? // Find the plane through (1, 0, 2) with normal (2, 3, 4).
> d = 2 × 1 + 3 × 0 + 4 × 2 = 10
> 2x + 3y + 4z = 10
? 직선 r = (1, 1, 0) + t(1, 2, 1) 과 평면 x + y + z = 10 이 만나는 점은? // Where does r = (1, 1, 0) + t(1, 2, 1) meet x + y + z = 10?
> (1 + t) + (1 + 2t) + t = 10 → t = 2
> (3, 5, 2)
! 두 직선에 같은 문자 t를 쓰기 → 걸음 수가 다르니 t, s로 구별합니다. // Using t for both lines. They need different letters, t and s.
! 평면의 방향벡터라고 (a, b, c)를 쓰기 → (a, b, c)는 평면에 수직인 법선벡터입니다. // Treating (a, b, c) as a direction in the plane. It is the normal, perpendicular to the plane.
o 공간에서 두 직선은 평행하지 않아도 만나지 않을 수 있다. // In space two lines can miss each other without being parallel.
x u × v 와 v × u 는 같다. → 방향이 반대입니다. // u × v equals v × u. → They point in opposite directions.
o 방향벡터 (1, 2, 3)과 (2, 4, 6)은 같은 방향이다. // (1, 2, 3) and (2, 4, 6) give the same direction.`;

  N.ib4 = `
# 전체 확률 // Total probability
원인마다 가지를 나누어, 가지를 따라 곱하고 끝에서 더합니다. // Split by cause, multiply along each branch, and add at the ends.
= P(B) = P(A)P(B∣A) + P(A′)P(B∣A′)
# 베이즈 정리 // Bayes’ theorem
결과를 알고 원인을 묻습니다. 그 결과에 이르는 가지 가운데 A를 지난 몫입니다. // We know the result and ask about the cause: A’s share among all branches reaching it.
= P(A∣B) = {P(A)P(B∣A)|P(A)P(B∣A) + P(A′)P(B∣A′)}
# 확률밀도함수 // Density functions
f(x) ≥ 0 이고 전체 넓이가 1입니다. 확률은 높이가 아니라 넓이입니다. // f(x) ≥ 0 with total area 1. Probability is area, not height.
= P(a ≤ X ≤ b) = ∫[a, b] f(x) dx
# 평균, 중앙값, 최빈값 // Mean, median, mode
= E(X) = ∫ x f(x) dx,  Var(X) = E(X^2) − E(X)^2
= 중앙값 m: 왼쪽 넓이가 {1|2} // median m: area to the left is {1|2}
? 상자 A(60%)의 불량률은 5%, 상자 B(40%)는 10%입니다. 불량일 확률은? // 60% come from A (5% faulty) and 40% from B (10% faulty). Find P(faulty).
> 0.6 × 0.05 = 0.03,  0.4 × 0.1 = 0.04
> 0.03 + 0.04 = 0.07
? 위에서 고른 것이 불량일 때, A에서 왔을 확률은? // The chosen item is faulty. Find the chance it came from A.
> {0.03|0.07} = {3|7}
? 0 ≤ x ≤ 2 에서 f(x) = kx 가 밀도함수일 때 k는? // f(x) = kx is a density on 0 ≤ x ≤ 2. Find k.
> 삼각형의 넓이 {1|2} × 2 × 2k = 1 // triangle area {1|2} × 2 × 2k = 1
> k = {1|2}
! P(A∣B)와 P(B∣A)를 같다고 하기 → 조건이 다르면 확률도 다릅니다. // Treating P(A∣B) and P(B∣A) as equal. A different condition gives a different chance.
! f(x)의 값을 확률로 읽기 → 확률은 넓이입니다. f(x)는 1보다 클 수도 있어요. // Reading f(x) as a probability. Probability is area; f(x) may even be above 1.
o 연속확률변수에서 P(X = 3) = 0 이다. // For a continuous variable, P(X = 3) = 0.
x 검사가 90% 정확하면 양성인 사람의 90%가 환자이다. → 병이 드물면 훨씬 적을 수 있습니다. // If a test is 90% accurate, 90% of positives are ill. → If the illness is rare it can be far fewer.
o 밀도함수의 그래프 아래 전체 넓이는 언제나 1이다. // The total area under a density function is always 1.`;

  N.ib5 = `
# 적분인자의 원리 // How the factor works
왼쪽을 곱의 미분 한 덩어리로 만들기 위해 곱하는 식입니다. // It is chosen so that the left side becomes the derivative of a product.
= y′ + P(x)y = Q(x) → I = e^(∫P dx)
= (I y)′ = I y′ + I P y
# 적분인자로 푸는 순서 // Steps for solving
= ① 표준형 ② I 구하기 ③ (I y)′ = I Q ④ 적분하고 I로 나누기 // ① standard form ② find I ③ (I y)′ = I Q ④ integrate, divide by I
적분상수 C는 I로 나누기 전에 붙입니다. // Add C before dividing by I.
# 동차형 // Homogeneous equations
y′ 이 {y|x} 만의 식이면 y = vx 로 바꿉니다. // If y′ depends only on {y|x}, put y = vx.
= y′ = v + x v′
# 알맞은 방법 고르기 // Choosing a method
= y끼리 x끼리 모인다 → 변수분리 // y’s and x’s separate → separate variables
= y′ + P(x)y = Q(x) → 적분인자 // y′ + P(x)y = Q(x) → integrating factor
= y′ = f({y|x}) → y = vx
? y′ + 2y = 6 을 푸세요. // Solve y′ + 2y = 6.
> I = e^(2x),  (e^(2x) y)′ = 6e^(2x)
> e^(2x) y = 3e^(2x) + C → y = 3 + Ce^(−2x)
? x > 0 일 때 y′ + {1|x}y = 3x 를 푸세요. // Solve y′ + {1|x}y = 3x for x > 0.
> I = e^(ln x) = x,  (xy)′ = 3x^2
> xy = x^3 + C → y = x^2 + {C|x}
? x > 0 일 때 y′ = {x + y|x} 를 푸세요. // Solve y′ = {x + y|x} for x > 0.
> y = vx : v + x v′ = 1 + v → v′ = {1|x}
> v = ln x + C → y = x(ln x + C)
! C를 맨 끝에 붙이기: y = x^2 + C → I로 나누면 C도 함께 나뉩니다. // Adding C at the very end: y = x^2 + C. Dividing by I divides C too.
! 표준형으로 고치지 않고 P를 읽기 → 먼저 y′ 앞의 수를 1로 만듭니다. // Reading P before using standard form. First make the coefficient of y′ equal to 1.
o y′ − 3y = x 의 적분인자는 e^(−3x)이다. // The integrating factor of y′ − 3y = x is e^(−3x).
x y = vx 이면 y′ = v 이다. → v도 x의 함수이므로 y′ = v + x v′ 입니다. // If y = vx then y′ = v. → v also depends on x, so y′ = v + x v′.
o y′ + 2y = 6 의 해는 x가 커지면 3에 가까워진다. // Solutions of y′ + 2y = 6 approach 3 as x grows.`;

  N.ib6 = `
# 복리 // Compound interest
이자가 원금에 붙어 다음 이자를 낳습니다. // Interest joins the principal and earns more interest.
= FV = PV × (1 + {r|100k})^(kn)
= r: 연이율(%),  k: 1년에 몇 번,  n: 햇수 // r: yearly rate (%),  k: times a year,  n: years
# 실질 이자율과 감가상각 // Real rate and depreciation
= 실질 이자율 ≈ 이자율 − 물가 상승률 // real rate ≈ interest rate − inflation
= 감가상각: V = P(1 − {r|100})^n // depreciation: V = P(1 − {r|100})^n
# 연금 // Annuities
기간마다 같은 돈을 넣으면 등비수열의 합이 됩니다. // Equal payments every period make a geometric series.
= FV = PMT × {(1 + i)^n − 1|i}
# 대출과 상환표 // Loans and amortization
이자 = 남은 빚 × i 를 먼저 내고, 나머지로 원금을 갚습니다. // Pay interest = balance × i first; the rest reduces the loan.
= PV = PMT × {1 − (1 + i)^(−n)|i}
= 총이자 = 낸 돈 − 빌린 돈 // total interest = total paid − amount borrowed
? $1000 를 연 10% 복리로 2년 맡기면? // $1000 at 10% a year compounded for 2 years?
> 1000 × 1.1^2 = 1210
? 해마다 연말에 $100 씩 연 10% 로 3번 넣으면? // $100 at the end of each year for 3 years at 10%?
> 100 × 1.21 + 100 × 1.1 + 100 = 331
? $10000 를 월 1% 로 빌려 $300 를 갚으면 첫 달 뒤 남은 빚은? // Borrow $10000 at 1% a month and pay $300. What is owed after one month?
> 이자 10000 × 0.01 = 100, 원금 300 − 100 = 200 // interest 10000 × 0.01 = 100, off the loan 300 − 100 = 200
> 10000 − 200 = 9800
! 연이율 12%를 매달 12%로 쓰기 → 12로 나누어 1%입니다. // Using 12% a year as 12% a month. Divide by 12: it is 1%.
! 계산기에서 PV와 PMT의 부호를 같게 넣기 → 나가는 돈은 음수, 들어오는 돈은 양수입니다. // Giving PV and PMT the same sign on a calculator. Money out is negative, money in is positive.
o 같은 연이율이면 자주 계산할수록 조금 더 불어난다. // At the same yearly rate, compounding more often gives a little more.
x 10% 오르고 10% 내리면 처음과 같다. → 1.1 × 0.9 = 0.99 이므로 1% 줄어듭니다. // Up 10% then down 10% returns to the start. → 1.1 × 0.9 = 0.99, a 1% loss.
o 대출을 갚을 때 처음에는 이자의 몫이 크다. // Early loan payments are mostly interest.`;

  N.ib7 = `
# 경계선은 수직이등분선 // Borders are perpendicular bisectors
두 점에서 거리가 같은 점을 모으면 수직이등분선입니다. // All points equally far from two sites form the perpendicular bisector.
= 중점 ({x₁ + x₂|2}, {y₁ + y₂|2}),  기울기 m × m′ = −1 // midpoint ({x₁ + x₂|2}, {y₁ + y₂|2}),  slopes m × m′ = −1
# 다이어그램 읽기 // Reading the diagram
칸 안의 점은 그 칸의 주인과 가장 가깝습니다. 그래서 값을 모를 때 주인의 값을 빌려 씁니다. // A point in a cell is nearest to that cell’s site, so unknown values are borrowed from the site.
= 칸 안: 가장 가까운 점 하나,  변 위: 둘,  꼭짓점: 셋 // inside: one nearest,  on an edge: two,  at a vertex: three
# 꼭짓점과 새로운 점 // Vertices and new sites
가장 넓은 빈 원의 중심은 꼭짓점(또는 가장자리)입니다. // The largest empty circle is centred at a vertex (or on the boundary).
= 꼭짓점 = 세 점을 지나는 원의 중심 // vertex = centre of the circle through three sites
# 사다리꼴 공식 // Trapezoidal rule
= 넓이 ≈ {h|2}(양 끝의 합 + 2 × 가운데 합),  h = {b − a|n} // area ≈ {h|2}(ends + 2 × middle ones),  h = {b − a|n}
아래로 볼록하면 실제보다 크게, 위로 볼록하면 작게 나옵니다. // It overestimates when the curve is concave up and underestimates when concave down.
? A(0, 0), B(4, 2) 의 경계선은? // Find the border between A(0, 0) and B(4, 2).
> 중점 (2, 1), AB의 기울기 {1|2} → −2 // midpoint (2, 1), slope of AB {1|2} → −2
> y − 1 = −2(x − 2) → y = −2x + 5
? A(0, 0), B(6, 0), C(0, 8) 의 꼭짓점은? // Find the vertex for A(0, 0), B(6, 0), C(0, 8).
> x = 3, y = 4 → (3, 4)
> 거리는 √(9 + 16) = 5 // distance √(9 + 16) = 5
? 높이가 2, 3, 6, 11 이고 폭이 1일 때 넓이는? // Heights 2, 3, 6, 11 with width 1. Find the area.
> {1|2}(2 + 11 + 2(3 + 6)) = 15.5
! 가운데 높이를 한 번만 더하기 → 가운데 높이는 양쪽 사다리꼴에 쓰이므로 2배입니다. // Counting inner heights once. Each belongs to two trapezoids, so double them.
! 경계선의 기울기를 AB의 기울기로 쓰기 → 수직이므로 −1 ÷ 기울기입니다. // Using the slope of AB for the border. It is perpendicular: −1 ÷ slope.
o 보로노이 꼭짓점에서 가까운 세 점까지의 거리는 같다. // A Voronoi vertex is equally far from its three sites.
x 칸이 넓을수록 점이 많이 들어 있다. → 칸마다 점(주인)은 하나뿐입니다. // Bigger cells contain more sites. → Every cell has exactly one site.
o 조각을 더 많이 나누면 어림이 더 정확해진다. // More strips give a better estimate.`;

  N.ib8 = `
# 적합도 검정의 준비 // Setting up the test
H₀: 자료가 말한 분포를 따른다. 기대도수는 전체 × 확률입니다. // H₀: the data follow the claimed distribution. Expected count = total × probability.
= E = n × p,  자유도 = 칸의 수 − 1 // E = n × p,  df = cells − 1
# χ² 계산과 결정 // Computing and deciding
= χ^2 = Σ {(O − E)^2|E}
= χ^2 > 기각값 또는 p-값 < 유의수준 → H₀ 기각 // χ^2 > critical value, or p-value < level → reject H₀
# 순위 매기기 // Ranking
같은 값이면 차지한 자리의 평균을 줍니다. // Tied values share the average of their places.
= 50, 40, 40, 30 → 1, 2.5, 2.5, 4
# 스피어만 순위상관계수 // Spearman’s coefficient
순위끼리 구한 상관계수입니다. 휘어져 있어도 늘 커지기만 하면 1입니다. // It is the correlation of the ranks. It is 1 whenever both always rise, even along a curve.
= 같은 순위가 없으면 rₛ = 1 − {6Σd^2|n(n^2 − 1)} // with no ties, rₛ = 1 − {6Σd^2|n(n^2 − 1)}
? 주사위를 60번 던지는 적합도 검정에서 기대도수와 자유도는? // A die is rolled 60 times for a goodness-of-fit test. Find the expected counts and df.
> 60 × {1|6} = 10,  6 − 1 = 5
? O = 12, 8 이고 E = 10, 10 일 때 χ^2 은? // O = 12, 8 and E = 10, 10. Find χ^2.
> {2^2|10} + {(−2)^2|10} = 0.8
? 순위 1, 2, 3, 4 와 2, 1, 4, 3 의 rₛ 는? // Find rₛ for ranks 1, 2, 3, 4 and 2, 1, 4, 3.
> d = −1, 1, −1, 1 → Σd^2 = 4
> 1 − {6 × 4|4 × 15} = 0.6
! 자유도를 n − 1 로 쓰기 (n은 자료의 수) → 칸의 수에서 1을 뺍니다. // Using n − 1 with n the number of data. Subtract 1 from the number of cells.
! 같은 점수에 서로 다른 순위 주기 → 평균 순위를 똑같이 줍니다. // Giving tied scores different ranks. Give both the average rank.
o 관찰도수의 합과 기대도수의 합은 같다. // Observed and expected counts have the same total.
x rₛ = 1 이면 점들이 한 직선 위에 있다. → 늘 커지기만 하면 됩니다. 휘어져도 1이에요. // rₛ = 1 means the points lie on a line. → They only need to keep rising; a curve is fine.
o 스피어만 계수는 유난히 큰 값 하나에 덜 흔들린다. // Spearman’s coefficient is less affected by one extreme value.`;

  N.ib9 = `
# 푸아송 분포 // Poisson distribution
일정한 평균으로, 서로 상관없이, 하나씩 일어나는 일의 횟수입니다. // It counts events that happen singly, independently and at a constant average rate.
= P(X = k) = {m^k|k!} e^(−m)
= E(X) = Var(X) = m
# 푸아송의 합과 시간 // Sums and time spans
= X ~ Po(a), Y ~ Po(b) 독립 → X + Y ~ Po(a + b) // X ~ Po(a), Y ~ Po(b) independent → X + Y ~ Po(a + b)
시간이 3배면 평균도 3배입니다. // Three times the time means three times the mean.
# 전이행렬 // Transition matrix
열은 "지금", 행은 "다음"입니다. 각 열의 합은 1입니다. // Columns are “now”, rows are “next”. Each column adds to 1.
= 다음 상태 = T × 지금 상태,  n단계 뒤 = T^n s // next = T × now,  after n steps = T^n s
# 안정 상태 // Steady state
오래 지나면 처음과 상관없이 같은 비율에 머뭅니다. // In the long run the shares settle, whatever the start.
= T s = s,  s의 합 = 1 // T s = s,  entries of s add to 1
? X ~ Po(2) 일 때 P(X = 0), P(X = 1) 은? // For X ~ Po(2), find P(X = 0) and P(X = 1).
> P(X = 0) = e^(−2),  P(X = 1) = 2e^(−2)
? 1시간에 평균 4번이면 30분 동안 한 번도 없을 확률은? // With 4 per hour on average, what is the chance of none in 30 minutes?
> 30분의 평균은 2 → e^(−2) // the mean for 30 minutes is 2 → e^(−2)
? A의 20%가 B로, B의 30%가 A로 옮길 때 안정 상태에서 A의 비율은? // 20% of A moves to B and 30% of B moves to A. Find A’s share in the steady state.
> 0.2a = 0.3(1 − a)
> a = 0.6
! 시간이 바뀌었는데 평균을 그대로 쓰기 → 평균을 먼저 시간에 맞춥니다. // Keeping the mean when the time changes. Rescale the mean first.
! 전이행렬의 행과 열을 바꾸어 쓰기 → IB에서는 열의 합이 1입니다. // Swapping rows and columns. In IB each column adds to 1.
o 푸아송 분포의 평균과 분산은 같다. // A Poisson variable has equal mean and variance.
x 안정 상태가 되면 아무도 옮기지 않는다. → 계속 옮기지만 나가는 수와 들어오는 수가 같습니다. // In a steady state nobody moves. → They still move, but as many leave as arrive.
o P(X ≥ 1) = 1 − P(X = 0) 이다. // P(X ≥ 1) = 1 − P(X = 0).`;

  N.ib10 = `
# 고윳값 구하기 // Finding eigenvalues
= det(A − λI) = 0
= λ^2 − (a + d)λ + (ad − bc) = 0
두 고윳값의 합은 a + d, 곱은 행렬식입니다. // The two eigenvalues add to a + d and multiply to the determinant.
# 고유벡터 구하기 // Finding eigenvectors
λ를 넣고 (A − λI)v = 0 을 풉니다. 두 줄은 같은 식이 됩니다. // Put λ into (A − λI)v = 0. The two rows say the same thing.
= 고유벡터는 실수배를 해도 고유벡터 // any multiple of an eigenvector is one too
# 대각화와 거듭제곱 // Diagonalization and powers
P의 열에 고유벡터, D의 대각선에 고윳값을 같은 순서로 놓습니다. // Put eigenvectors in the columns of P and eigenvalues on the diagonal of D, in the same order.
= A = P D P⁻¹ → A^n = P D^n P⁻¹
# 연립 미분방정식 // Coupled differential equations
= x′ = A x → x = A₁e^(λ₁t) v₁ + A₂e^(λ₂t) v₂
= 둘 다 음수: 안정,  둘 다 양수: 불안정,  부호가 다름: 안장점 // both negative: stable,  both positive: unstable,  mixed: saddle
? a = 4, b = 1, c = 2, d = 3 인 행렬의 고윳값은? // Find the eigenvalues when a = 4, b = 1, c = 2, d = 3.
> λ^2 − 7λ + 10 = 0
> (λ − 2)(λ − 5) = 0 → λ = 2, 5
? 위의 행렬에서 λ = 5 의 고유벡터는? // Find an eigenvector for λ = 5 above.
> (4 − 5)x + y = 0 → y = x
> v = (1, 1)
? 고윳값이 −1, −3 인 연립 미분방정식의 해는 오랜 뒤 어떻게 될까요? // A system has eigenvalues −1 and −3. What happens in the long run?
> e^(−t) → 0,  e^(−3t) → 0
> 모두 원점으로 간다 (안정) // everything goes to the origin (stable)
! 영벡터를 고유벡터라고 하기 → 고유벡터는 0이 아니어야 합니다. // Calling the zero vector an eigenvector. Eigenvectors must not be zero.
! P와 D의 순서를 다르게 쓰기 → 첫 열의 고유벡터와 첫 고윳값이 짝이어야 합니다. // Ordering P and D differently. Column 1 must match eigenvalue 1.
o 고윳값의 곱은 행렬식과 같다. // The product of the eigenvalues equals the determinant.
x 고윳값은 언제나 실수이다. → 회전하는 행렬은 허수 고윳값을 가집니다. // Eigenvalues are always real. → A rotation has imaginary ones.
o 고유벡터 (1, 2)를 (3, 6)으로 써도 된다. // The eigenvector (1, 2) may be written as (3, 6).`;

  N.ib11 = `
# 그래프와 차수 // Graphs and degrees
점(꼭짓점)과 선(변)으로 이루어진 그림입니다. 꼭짓점에 모인 변의 수가 차수입니다. // A picture of vertices joined by edges. The number of edges at a vertex is its degree.
= 차수의 합 = 2 × 변의 수 // sum of degrees = 2 × edges
= 완전그래프: {n(n − 1)|2},  트리: n − 1 // complete graph: {n(n − 1)|2},  tree: n − 1
# 인접행렬과 길의 수 // Adjacency matrix and walks
i행 j열에 두 점을 잇는 변의 수를 적습니다. // Row i, column j holds the number of edges between them.
= M^n 의 칸 = 길이가 n인 길의 수 // entry of M^n = number of walks of length n
# 최소 신장 트리 // Minimum spanning tree
크루스칼은 가장 짧은 변부터, 프림은 이어진 덩어리에서 가장 가까운 점부터 고릅니다. // Kruskal takes the shortest edge anywhere; Prim grows one connected piece by its nearest vertex.
= 고리를 만들지 않고 n − 1개 // n − 1 edges, no cycles
# 우체부와 외판원 // Postman and salesman
우체부는 모든 길을, 외판원은 모든 점을 지나 돌아옵니다. // The postman must use every edge; the salesman must visit every vertex.
= 우체부: 전체 길이 + 홀수 점끼리 잇는 가장 짧은 길 // postman: total + shortest path joining the odd vertices
= 외판원: 아래 한계 ≤ 답 ≤ 위 한계 // salesman: lower bound ≤ answer ≤ upper bound
? 차수가 3, 3, 2, 2 인 그래프의 변은 몇 개? // Degrees 3, 3, 2, 2. How many edges?
> (3 + 3 + 2 + 2) ÷ 2 = 5
? AB = 2, BC = 3, AC = 4, CD = 5, BD = 6 의 최소 신장 트리는? // Find the minimum spanning tree for AB = 2, BC = 3, AC = 4, CD = 5, BD = 6.
> AB, BC 고르고 AC는 고리라서 버리고 CD // take AB, BC; skip AC (a loop); take CD
> 2 + 3 + 5 = 10
? 모든 길의 합이 20이고 홀수 점 A, C 사이가 4일 때 우체부의 거리는? // Roads total 20 and the odd vertices A and C are 4 apart. How far does the postman walk?
> 20 + 4 = 24
! 크루스칼에서 고리가 생겨도 짧다고 고르기 → 이미 이어진 두 점은 다시 잇지 않습니다. // Taking a short edge that closes a loop. Never join two points already connected.
! 오일러와 해밀턴을 섞기 → 오일러는 모든 변, 해밀턴은 모든 꼭짓점입니다. // Mixing up Euler and Hamilton. Euler uses every edge; Hamilton visits every vertex.
o 차수가 홀수인 꼭짓점의 수는 언제나 짝수이다. // The number of odd-degree vertices is always even.
x 가장 가까운 이웃 방법은 언제나 가장 짧은 순회를 준다. → 위 한계를 줄 뿐, 더 짧은 길이 있을 수 있습니다. // The nearest-neighbour method always gives the shortest tour. → It only gives an upper bound.
o 모든 차수가 짝수이면 한붓그리기로 돌아올 수 있다. // If every degree is even you can draw it in one stroke and return.`;

  Object.assign(MS.comic, {
    ib1: [['🁢', 'n = 1', '첫 도미노를 톡!', 'Tap the first domino!'], ['➡️', 'k → k + 1', '하나가 다음을 쓰러뜨려요.', 'Each knocks over the next.'], ['🤔', 'n = 100 ?', '백 번째도 쓰러질까?', 'Will number 100 fall?'], ['🎉', '∎', '끝없이 모두 쓰러져요!', 'They all fall, forever!']],
    ib2: [['🧭', '3 + 4i', '동쪽 3, 북쪽 4.', 'East 3, north 4.'], ['📏', 'r = 5', '곧장 가면 5!', 'Straight there: 5!'], ['🌀', '× i', 'i를 곱하면 90° 빙글.', 'Multiply by i: spin 90°.'], ['🎉', 'i^4 = 1', '네 번 돌면 제자리!', 'Four spins and you are back!']],
    ib3: [['✈️', 'a = (1, 2, 3)', '비행기가 여기서 출발!', 'The plane starts here!'], ['➡️', 'v = (3, −2, 2)', '1초에 이만큼 날아요.', 'It moves this much each second.'], ['⏱️', 'r = a + tv', 't초 뒤의 자리를 알 수 있어요.', 'We know where it is after t seconds.'], ['🎉', 't = 2', '구름 평면과 여기서 만나요!', 'It meets the cloud layer here!']],
    ib4: [['🔍', 'P(A∣B) = ?', '발자국의 주인은 누구?', 'Whose footprint is this?'], ['🌳', '0.03, 0.04', '두 가지 길이 있어요.', 'There are two branches.'], ['➗', '{0.03|0.07}', 'A를 지난 몫을 봐요.', 'Look at A’s share.'], ['🎉', '{3|7}', '범인일 확률을 알아냈어요!', 'We found the chance!']],
    ib5: [['🧩', "y' + 2y = 6", '왼쪽이 따로 놀아요.', 'The left side will not fit together.'], ['🪄', '× e^(2x)', '마법의 식을 곱해요!', 'Multiply by the magic factor!'], ['📦', '(e^(2x) y)′', '한 상자에 쏙!', 'It all fits in one box!'], ['🎉', 'y = 3 + Ce^(−2x)', '적분하면 끝!', 'Integrate and done!']],
    ib6: [['❄️', '$100', '작은 눈덩이 하나.', 'One small snowball.'], ['⛄', '$110', '굴리면 10% 커져요.', 'Roll it: 10% bigger.'], ['🏔️', '$121', '커진 만큼 더 붙어요!', 'The bigger it is, the more it gains!'], ['🎉', '100 × 1.1^n', '이것이 복리!', 'That is compound interest!']],
    ib7: [['🍕', 'A, B, C', '피자 가게가 세 곳.', 'Three pizza shops.'], ['🏠', '?', '우리 집은 어디서 시킬까?', 'Which one should we call?'], ['✂️', 'A ↔ B', '딱 가운데에 선을 그어요.', 'Draw a line exactly halfway.'], ['🎉', '⬡', '가장 가까운 가게 지도 완성!', 'A map of nearest shops!']],
    ib8: [['🎲', '6, 6, 6 …', '이 주사위 수상해요!', 'This die looks suspicious!'], ['📋', 'E = 10', '60번이면 10번씩이어야죠.', '60 rolls: 10 of each expected.'], ['➗', 'χ^2 = 14', '어긋난 점수를 더했더니…', 'Add up the mismatch…'], ['🎉', '14 > 11.07', '공평하지 않아요!', 'Not a fair die!']],
    ib9: [['🌠', 'm = 3', '한 시간에 평균 3개.', '3 an hour on average.'], ['🔭', 'P(X = 0) = e^(−3)', '하나도 못 볼 확률은 5%쯤.', 'About a 5% chance of none.'], ['☀️', '☀️ → 🌧️', '내일은 오늘만 보고 정해져요.', 'Tomorrow depends only on today.'], ['🎉', 'T s = s', '오래 지나면 늘 같은 비율!', 'In time the shares settle!']],
    ib10: [['🌪️', 'A v', '행렬이 화살표를 휙휙 돌려요.', 'The matrix swings the arrows.'], ['🏹', 'v = (1, 1)', '어? 이 화살표는 안 돌아요!', 'Wait, this one does not turn!'], ['📏', 'A v = 5v', '5배로 늘어나기만 해요.', 'It only gets 5 times longer.'], ['🎉', 'λ = 5', '이것이 고윳값!', 'That is an eigenvalue!']],
    ib11: [['🏝️', 'A, B, C, D', '섬이 네 개.', 'Four islands.'], ['🌉', '2, 3, 4, 5', '다리마다 값이 달라요.', 'Bridges have different costs.'], ['✂️', 'A–C ✕', '고리가 되는 다리는 빼요.', 'Skip any bridge that makes a loop.'], ['🎉', '2 + 3 + 5 = 10', '가장 싸게 모두 이었어요!', 'All joined at the lowest cost!']]
  });
  for (let i = 1; i < 12; i++) MS.canada['ib' + i] = ['IB Math', 'IB 과목에서만 배워요', 'Taught only in IB'];
})(typeof window !== 'undefined' ? window : globalThis);
