/* 개념 노트 (중3·고1). 형식은 notes-1.js 참고 */
(function (G) {
  const N = G.MS.noteText = G.MS.noteText || {};

  N.g3u1 = `
# 제곱근의 뜻과 표현 // Square roots
‘a의 제곱근’은 제곱해서 a가 되는 모든 수, ‘제곱근 a’는 √(a) 하나입니다. 0의 제곱근은 0뿐이고 음수의 제곱근은 실수에서 없습니다. // The square roots of a are all numbers whose square is a; the symbol √(a) means only the non-negative one. 0 has one root, and negatives have no real root.
= 5의 제곱근: ±√(5),  제곱근 5: √(5) // square roots of 5: ±√(5),  the symbol: √(5)
# 제곱근의 성질 // Properties
√(a^2) 은 항상 0 이상이라 a가 음수이면 -a 가 됩니다. // √(a^2) is never negative, so for negative a it equals -a.
= (√(7))^2 = 7,  √((-7)^2) = 7
# 크기 비교 // Comparing sizes
양수는 제곱해서 비교합니다. a < b 이면 √(a) < √(b) 입니다. // Compare positives by squaring. If a < b then √(a) < √(b).
= 3 = √(9) < √(10) < 4 = √(16)
# 무리수와 실수 // Irrational and real numbers
√(2), π 처럼 순환하지 않는 무한소수가 무리수입니다. 서로 다른 두 실수 사이에는 무수히 많은 실수가 있습니다. // Non-repeating infinite decimals such as √(2) and π are irrational. Infinitely many reals lie between any two.
√(2)의 정수 부분은 1, 소수 부분은 √(2) - 1 입니다. // √(2) has integer part 1 and fractional part √(2) - 1.
# 곱셈, 나눗셈, 유리화 // Multiplying, dividing, rationalizing
제곱인 인수는 근호 밖으로 꺼냅니다. 분모의 근호는 같은 수를 곱해 없앱니다. // Take square factors outside. Clear a root below by multiplying top and bottom by it.
= √(18) = 3√(2),  {6|√(3)} = {6√(3)|3} = 2√(3)
# 덧셈과 뺄셈 // Adding and subtracting
근호 안이 같은 것끼리만 모읍니다. // Combine only equal radicals.
= 5√(2) - 2√(2) = 3√(2)
? 계산하세요: √(48) - √(27) + √(3) // Simplify √(48) - √(27) + √(3)
> √(48) = 4√(3), √(27) = 3√(3)
> 4√(3) - 3√(3) + √(3) = 2√(3)
? √(20) 의 정수 부분과 소수 부분은? // Find the integer and fractional parts of √(20).
> 16 < 20 < 25 → 4 < √(20) < 5
> 정수 부분 4, 소수 부분 √(20) - 4 // Integer part 4, fractional part √(20) - 4
! √(9 + 16) 을 √(9) + √(16) = 7 로 계산하기 → √(25) = 5 입니다. // Splitting √(9 + 16) into 3 + 4 = 7. It is √(25) = 5.
! √(16)의 제곱근을 ±4라고 하기 → √(16) = 4 이므로 4의 제곱근 ±2 입니다. // Saying the square roots of √(16) are ±4. √(16) = 4, whose roots are ±2.
o √(49)는 유리수이다. // √(49) is rational.
x 무리수와 무리수의 합은 항상 무리수이다. → √(2) + (-√(2)) = 0 입니다. // The sum of two irrationals is always irrational. → √(2) + (-√(2)) = 0.
x √(2) + √(3) = √(5) 이다. → 근호 안이 달라 더할 수 없습니다. // √(2) + √(3) = √(5). → Different radicals cannot be combined.`;

  N.g3u2 = `
# 곱셈 공식 // Special products
넓이 그림을 떠올리면 가운데 항 2ab를 빠뜨리지 않습니다. // Picture the area model and you will not lose the middle term 2ab.
= (a + b)^2 = a^2 + 2ab + b^2
= (a − b)^2 = a^2 − 2ab + b^2
= (a + b)(a − b) = a^2 − b^2
= (ax + b)(cx + d) = acx^2 + (ad + bc)x + bd
# 수의 계산에 이용 // Using them with numbers
= 102^2 = 100^2 + 2 × 100 × 2 + 2^2 = 10404
= 99 × 101 = 100^2 - 1 = 9999
# 인수분해의 순서 // Factoring order
① 공통인수 묶기 ② 제곱의 차인지 ③ 완전제곱식인지 ④ 합과 곱 찾기. 더 나눌 수 없을 때까지 합니다. // ① Common factor ② difference of squares ③ perfect square ④ sum and product. Continue until nothing factors.
# x^2 + px + q // x^2 + px + q
곱해서 q, 더해서 p가 되는 두 수를 찾습니다. q > 0이면 두 수의 부호가 같고 q < 0이면 다릅니다. // Find two numbers with product q and sum p. They share a sign if q > 0 and differ if q < 0.
= x^2 - 2x - 15 = (x - 5)(x + 3)
# ax^2 + bx + c // ax^2 + bx + c
a의 약수와 c의 약수를 대각선으로 곱해 더한 값이 b가 되는지 확인합니다. // Try factors of a and c; the cross products must add up to b.
= 2x^2 + 7x + 3 = (2x + 1)(x + 3)
# 완전제곱식이 될 조건 // Perfect square condition
x^2 + px + q 에서 q가 p의 절반의 제곱이면 됩니다. // x^2 + px + q is a perfect square when q is the square of half of p.
= x^2 + 10x + 25 = (x + 5)^2
? 인수분해하세요: 3x^2 - 12 // Factor 3x^2 - 12
> 3(x^2 - 4)
> 3(x + 2)(x - 2)
? 인수분해하세요: 6x^2 - x - 2 // Factor 6x^2 - x - 2
> (3x - 2)(2x + 1) 의 x항: 3x - 4x = -x // The x-term of (3x - 2)(2x + 1): 3x - 4x = -x
> (3x - 2)(2x + 1)
? 계산하세요: 53^2 - 47^2 // Calculate 53^2 - 47^2
> (53 + 47) × (53 - 47) = 100 × 6 = 600
! (a + b)^2 = a^2 + b^2 으로 쓰기 → 2ab가 빠졌습니다. // Writing (a + b)^2 = a^2 + b^2. The 2ab is missing.
! 3x^2 - 12 를 3(x^2 - 4) 에서 멈추기 → 괄호 안을 더 인수분해할 수 있습니다. // Stopping at 3(x^2 - 4). The bracket still factors.
o x^2 - 9 = (x + 3)(x - 3) 이다. // x^2 - 9 = (x + 3)(x - 3).
x x^2 + 4 = (x + 2)^2 이다. → 전개하면 x^2 + 4x + 4 입니다. // x^2 + 4 = (x + 2)^2. → That expands to x^2 + 4x + 4.
o x^2 + 6x + 9 는 완전제곱식이다. // x^2 + 6x + 9 is a perfect square.`;

  N.g3u3 = `
# 이차방정식 // Quadratic equations
모두 왼쪽으로 옮겨 ax^2 + bx + c = 0 (a ≠ 0) 꼴로 만듭니다. // Move everything to one side: ax^2 + bx + c = 0 with a ≠ 0.
# 푸는 방법 고르기 // Choosing a method
인수분해가 되면 인수분해, (x + p)^2 = q 꼴이면 제곱근, 둘 다 어려우면 근의 공식을 씁니다. // Factor if you can, take square roots for (x + p)^2 = q, otherwise use the formula.
= (x - 3)^2 = 5 → x = 3 ± √(5)
# 완전제곱식 만들기 // Completing the square
x의 계수의 절반의 제곱을 양변에 더합니다. // Add the square of half the x-coefficient to both sides.
= x^2 + 6x = 1 → x^2 + 6x + 9 = 10 → (x + 3)^2 = 10
# 근의 공식 // Quadratic formula
= x = {−b ± √(b^2 − 4ac)|2a}
x의 계수가 짝수 2b′이면 약분된 공식을 쓸 수 있습니다. // If the x-coefficient is 2b′ a shorter version works.
= x = {−b′ ± √(b′^2 − ac)|a}
# 근의 개수 // Number of roots
b^2 - 4ac 의 부호로 풀지 않고도 근의 개수를 압니다. // The sign of b^2 - 4ac tells the number of roots without solving.
= + : 2,  0 : 1,  − : 0
# 활용 // Word problems
길이, 개수, 나이는 양수여야 하므로 답이 되는 근만 고릅니다. // Lengths, counts and ages must be positive, so keep only the roots that fit.
? 푸세요: 2x^2 - 5x + 1 = 0 // Solve 2x^2 - 5x + 1 = 0
> a = 2, b = -5, c = 1
> (-5)^2 - 4 × 2 × 1 = 17
> x = {5 ± √(17)|4}
? 어떤 자연수와 그보다 3 큰 수의 곱이 70입니다. 이 수는? // A natural number times the number 3 larger is 70. Find it.
> x(x + 3) = 70 → x^2 + 3x - 70 = 0
> (x + 10)(x - 7) = 0
> 자연수이므로 x = 7 // It must be positive: x = 7
! x^2 = 5x 의 양변을 x로 나누기 → x = 0 을 잃습니다. x(x - 5) = 0 으로 풉니다. // Dividing x^2 = 5x by x. You lose x = 0. Use x(x - 5) = 0.
! (x - 1)(x - 2) = 6 에서 x - 1 = 6 이라고 하기 → 오른쪽이 0일 때만 나눌 수 있습니다. // Setting x - 1 = 6 from (x - 1)(x - 2) = 6. That only works when the right side is 0.
o x^2 - 4x + 4 = 0 은 중근을 가진다. // x^2 - 4x + 4 = 0 has a repeated root.
x 모든 이차방정식은 실수인 근이 2개이다. → x^2 + 1 = 0 은 없습니다. // Every quadratic has two real roots. → x^2 + 1 = 0 has none.
o x = -2 는 x^2 + 5x + 6 = 0 의 근이다. // x = -2 is a root of x^2 + 5x + 6 = 0.`;

  N.g3u4 = `
# y = ax^2 // y = ax^2
꼭짓점은 원점, 축은 y축입니다. a > 0이면 아래로 볼록, a < 0이면 위로 볼록하고 |a|가 클수록 폭이 좁습니다. // Vertex at the origin, axis on the y-axis. Opens up for a > 0 and down for a < 0; larger |a| is narrower.
# 평행이동 // Shifting
x축 방향으로 p, y축 방향으로 q만큼 옮기면 꼭짓점이 (p, q)가 됩니다. 폭과 모양은 그대로입니다. // Moving right p and up q puts the vertex at (p, q). The shape stays the same.
= y = a(x − p)^2 + q
# 일반형을 표준형으로 // General to vertex form
x^2의 계수로 묶은 뒤 절반의 제곱을 더하고 뺍니다. // Factor out the x^2 coefficient, then add and subtract the square of half.
= y = 2x^2 - 8x + 5 = 2(x^2 - 4x + 4 - 4) + 5 = 2(x - 2)^2 - 3
# 축과 만나는 점 // Meeting the axes
y절편은 c, x절편은 ax^2 + bx + c = 0 의 근입니다. // The y-intercept is c; the x-intercepts are the roots of ax^2 + bx + c = 0.
# 최댓값과 최솟값 // Maximum and minimum
a > 0이면 꼭짓점에서 최솟값, a < 0이면 꼭짓점에서 최댓값을 가집니다. // For a > 0 the vertex is the minimum; for a < 0 it is the maximum.
# 식 구하기 // Finding the equation
꼭짓점을 알면 y = a(x − p)^2 + q, x절편 두 개를 알면 y = a(x − m)(x − n) 으로 놓습니다. // Given the vertex use y = a(x − p)^2 + q; given two x-intercepts use y = a(x − m)(x − n).
? y = -x^2 + 6x - 4 의 꼭짓점과 최댓값은? // Find the vertex and maximum of y = -x^2 + 6x - 4.
> y = -(x^2 - 6x + 9 - 9) - 4
> y = -(x - 3)^2 + 5
> 꼭짓점 (3, 5), 최댓값 5 // Vertex (3, 5), maximum 5
? 꼭짓점이 (1, 2)이고 점 (3, 10)을 지나는 포물선의 식은? // A parabola has vertex (1, 2) and passes through (3, 10). Find it.
> 10 = a(3 - 1)^2 + 2 → 4a = 8 → a = 2
> y = 2(x - 1)^2 + 2
! y = (x + 3)^2 의 꼭짓점을 (3, 0)이라고 하기 → x + 3 = 0 에서 (-3, 0)입니다. // Reading the vertex of y = (x + 3)^2 as (3, 0). From x + 3 = 0 it is (-3, 0).
! -(x^2 - 6x + 9 - 9) 에서 -9를 그대로 꺼내기 → 앞의 −와 곱해 +9가 됩니다. // Taking out -9 unchanged from -(x^2 - 6x + 9 - 9). It becomes +9.
o y = 3x^2 은 y = x^2 보다 폭이 좁다. // y = 3x^2 is narrower than y = x^2.
x y = -2x^2 + 1 의 최솟값은 1이다. → 위로 볼록이므로 최댓값이 1입니다. // The minimum of y = -2x^2 + 1 is 1. → It opens down, so 1 is the maximum.
o y = (x - 2)^2 + 3 의 축은 직선 x = 2 이다. // The axis of y = (x - 2)^2 + 3 is x = 2.`;

  N.g3u5 = `
# 삼각비의 뜻 // Trigonometric ratios
직각삼각형에서 한 예각의 크기가 정해지면 변의 비도 정해집니다. 기준각의 맞은편이 높이(대변)입니다. // In a right triangle an acute angle fixes the side ratios. The side facing the angle is the opposite side.
= sin A = {높이|빗변},  cos A = {밑변|빗변},  tan A = {높이|밑변} // sin A = {opposite|hypotenuse},  cos A = {adjacent|hypotenuse},  tan A = {opposite|adjacent}
# 특수각을 외우는 법 // Remembering special angles
정사각형을 반으로 자르면 1 : 1 : √(2), 정삼각형을 반으로 자르면 1 : √(3) : 2 입니다. // Halving a square gives 1 : 1 : √(2); halving an equilateral triangle gives 1 : √(3) : 2.
# 0°와 90° // 0° and 90°
= sin 0° = 0,  cos 0° = 1,  tan 0° = 0
= sin 90° = 1,  cos 90° = 0
tan 90°의 값은 정할 수 없습니다. // tan 90° is undefined.
# 길이 구하기 // Finding lengths
빗변을 c라 하면 높이는 c × sin A, 밑변은 c × cos A 입니다. 나무나 건물의 높이는 tan을 씁니다. // With hypotenuse c, the height is c × sin A and the base c × cos A. Use tan for heights of trees and buildings.
# 삼각형의 넓이 // Area of a triangle
끼인각이 둔각이면 180° − C 의 사인을 씁니다. // For an obtuse included angle use the sine of 180° − C.
= S = {1|2}ab sin C
? sin A = {3|5} 일 때 cos A와 tan A의 값은? (A는 예각) // sin A = {3|5} with A acute. Find cos A and tan A.
> 빗변 5, 높이 3인 직각삼각형을 그리면 밑변은 4 // Draw hypotenuse 5 and height 3; the base is 4
> cos A = {4|5}, tan A = {3|4}
? 나무에서 10 m 떨어진 곳에서 꼭대기를 올려본각이 60°입니다. 눈높이가 1.5 m일 때 나무의 높이는? // From 10 m away the angle up to a treetop is 60°. Eye level is 1.5 m. Find the height.
> 10 × tan 60° = 10√(3)
> 10√(3) + 1.5 (m)
! 어느 각이든 같은 변을 높이로 보기 → 기준각이 바뀌면 대변도 바뀝니다. // Always using the same side as opposite. It changes with the angle.
! 눈높이를 더하지 않기 → 올려본각은 눈에서 잰 각입니다. // Forgetting eye level. The angle is measured from the eyes.
o sin 30° = cos 60° 이다. // sin 30° = cos 60°.
x A가 예각일 때 각이 커지면 cos A도 커진다. → cos은 작아집니다. // For acute A, cos A grows with the angle. → It decreases.
o A가 예각이면 sin A는 1보다 작다. // For acute A, sin A is less than 1.`;

  N.g3u6 = `
# 현의 성질 // Chords
중심에서 현에 내린 수선은 현을 이등분합니다. 중심에서 같은 거리에 있는 두 현은 길이가 같습니다. // A perpendicular from the centre bisects the chord. Chords equally far from the centre are equal.
= (현의 절반)^2 + (거리)^2 = (반지름)^2 // (half chord)^2 + (distance)^2 = (radius)^2
# 접선의 성질 // Tangents
접선은 접점을 지나는 반지름에 수직이고, 원 밖의 한 점에서 그은 두 접선의 길이는 같습니다. // A tangent is perpendicular to the radius at the contact point. Two tangents from one point are equal.
= PA = PB,  ∠APB + ∠AOB = 180°
# 원주각의 성질 // Inscribed angles
한 호에 대한 원주각은 모두 같고 중심각의 절반입니다. 지름에 대한 원주각은 90°입니다. // All inscribed angles on one arc are equal and half the central angle. On a diameter they are 90°.
= ∠APB = {1|2}∠AOB
# 원에 내접하는 사각형 // Cyclic quadrilaterals
마주 보는 두 각의 합은 180°이고, 한 외각은 그와 이웃한 내각의 대각과 같습니다. // Opposite angles add to 180°, and an exterior angle equals the interior angle opposite its neighbour.
# 접선과 현이 이루는 각 // Tangent–chord angle
접선과 현이 이루는 각은 그 각의 안쪽 호에 대한 원주각과 같습니다. // The angle between a tangent and a chord equals the inscribed angle on the arc inside it.
? 반지름 10인 원에서 길이가 16인 현과 중심 사이의 거리는? // In a circle of radius 10, how far is a chord of length 16 from the centre?
> 현의 절반은 8 // Half the chord is 8
> 100 - 64 = 36
> 거리는 6 // The distance is 6
? 원에 내접하는 사각형 ABCD에서 ∠A = 2x, ∠C = 3x 일 때 x는? // In cyclic quadrilateral ABCD, ∠A = 2x and ∠C = 3x. Find x.
> 2x + 3x = 180°
> x = 36°
! 원주각과 중심각을 반대로 쓰기 → 중심각이 더 커서 2배입니다. // Swapping the two. The central angle is the bigger one, twice as large.
! 현의 길이 전체를 피타고라스 정리에 넣기 → 절반을 넣어야 합니다. // Using the full chord in Pythagoras. Use half.
o 반원에 대한 원주각은 90°이다. // An angle in a semicircle is 90°.
x 모든 사각형은 원에 내접한다. → 마주 보는 각의 합이 180°일 때만 내접합니다. // Every quadrilateral is cyclic. → Only if opposite angles sum to 180°.
o 원의 중심에서 가까운 현일수록 길다. // The closer a chord is to the centre, the longer it is.`;

  N.g3u7 = `
# 산포도 // Spread
평균이 같아도 흩어진 정도는 다를 수 있습니다. 분산과 표준편차가 클수록 자료가 넓게 퍼져 있습니다. // Data can share a mean but spread differently. Larger variance or standard deviation means more spread.
# 분산 구하는 순서 // Steps for variance
① 평균 ② 편차 = 변량 − 평균 ③ 편차의 제곱 ④ 그 평균이 분산 ⑤ √ 를 씌우면 표준편차 // ① Mean ② deviation = value − mean ③ square ④ their mean is the variance ⑤ its root is the standard deviation.
= (분산) = (제곱의 평균) − (평균의 제곱) // variance = mean of squares − square of mean
# 자료를 똑같이 바꾸면 // Changing every value
모든 값에 같은 수를 더하면 평균만 변하고 흩어진 정도는 그대로입니다. 모두 k배 하면 표준편차도 |k|배가 됩니다. // Adding a constant moves the mean but not the spread. Multiplying by k multiplies the standard deviation by |k|.
# 사분위수와 상자그림 // Quartiles and box plots
상자의 길이가 사분위범위 Q3 − Q1 이고 자료의 가운데 약 50%가 들어 있습니다. // The box length is the interquartile range Q3 − Q1 and holds about the middle 50%.
# 산점도 // Scatter plots
점들이 오른쪽 위로 모이면 양, 오른쪽 아래로 모이면 음의 상관관계입니다. 직선에 가까울수록 강합니다. // Points rising to the right show positive correlation, falling show negative. Closer to a line means stronger.
? 자료 2, 4, 6, 8, 10 의 분산은? // Find the variance of 2, 4, 6, 8, 10.
> 평균: (2 + 4 + 6 + 8 + 10) ÷ 5 = 6 // Mean: (2 + 4 + 6 + 8 + 10) ÷ 5 = 6
> 편차: -4, -2, 0, 2, 4 // Deviations: -4, -2, 0, 2, 4
> (16 + 4 + 0 + 4 + 16) ÷ 5 = 8
? 자료 3, 5, 6, 8, 9, 12, 15 의 Q1, Q2, Q3는? // Find Q1, Q2, Q3 of 3, 5, 6, 8, 9, 12, 15.
> 가운데 값 Q2 = 8 // The middle value Q2 = 8
> 아래쪽 3, 5, 6 → Q1 = 5, 위쪽 9, 12, 15 → Q3 = 12 // Lower 3, 5, 6 → Q1 = 5; upper 9, 12, 15 → Q3 = 12
! 편차를 제곱하지 않고 평균 내기 → 편차의 합은 항상 0입니다. // Averaging deviations without squaring. They always sum to 0.
! 상관관계가 있으면 원인이라고 하기 → 함께 변할 뿐 원인이라는 뜻은 아닙니다. // Taking correlation as cause. They only vary together.
o 모든 값이 같으면 분산은 0이다. // If all values are equal the variance is 0.
x 평균이 클수록 분산도 크다. → 평균과 흩어진 정도는 관계가 없습니다. // A larger mean means a larger variance. → They are unrelated.
o 모든 값에 5를 더해도 표준편차는 그대로이다. // Adding 5 to every value keeps the standard deviation.`;

  N.h1u1 = `
# 다항식의 덧셈과 곱셈 // Adding and multiplying polynomials
내림차순으로 정리해 동류항끼리 계산합니다. // Write in descending powers and combine like terms.
= (a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3
= (a + b)(a^2 − ab + b^2) = a^3 + b^3
= (a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca
# 다항식의 나눗셈 // Division
나머지의 차수는 나누는 식의 차수보다 낮습니다. // The remainder has lower degree than the divisor.
= f(x) = (나누는 식) × (몫) + (나머지) // f(x) = divisor × quotient + remainder
# 항등식과 미정계수 // Identities and unknown coefficients
모든 x에 대해 성립하면 양쪽의 같은 차수 항의 계수가 같습니다. 편한 수를 대입해도 됩니다. // If true for all x, matching coefficients are equal. You may also substitute convenient values.
# 나머지정리와 인수정리 // Remainder and factor theorems
일차식 x − a로 나눈 나머지는 f(a), ax + b로 나눈 나머지는 f(−{b|a}) 입니다. 나머지가 0이면 인수입니다. // Dividing by x − a leaves f(a); dividing by ax + b leaves f(−{b|a}). Remainder 0 means a factor.
# 조립제법과 인수분해 // Synthetic division
상수항의 약수를 넣어 f(a) = 0 인 a를 찾고, 조립제법으로 몫을 구해 인수분해합니다. // Try factors of the constant to find f(a) = 0, then divide synthetically and factor the quotient.
? f(x) = x^3 - 2x^2 + 3x - 1 을 x - 2 로 나눈 나머지는? // Find the remainder when f(x) = x^3 - 2x^2 + 3x - 1 is divided by x - 2.
> f(2) = 8 - 8 + 6 - 1 = 5
? 인수분해하세요: x^3 - 7x + 6 // Factor x^3 - 7x + 6
> f(1) = 1 - 7 + 6 = 0
> (x - 1)(x^2 + x - 6)
> (x - 1)(x + 3)(x - 2)
? a + b = 5, ab = 3 일 때 a^2 + b^2 은? // If a + b = 5 and ab = 3, find a^2 + b^2.
> (a + b)^2 − 2ab
> 5^2 - 2 × 3 = 19
! x + 2로 나눈 나머지를 f(2)라고 하기 → x + 2 = 0 이 되는 f(-2)입니다. // Using f(2) for x + 2. It is f(-2), where x + 2 = 0.
! 조립제법에서 빠진 차수를 비워 두기 → 없는 항의 자리에는 0을 씁니다. // Skipping a missing power in synthetic division. Write 0 there.
o f(3) = 0 이면 x - 3 은 f(x)의 인수이다. // If f(3) = 0 then x - 3 is a factor of f(x).
x 이차식으로 나눈 나머지는 항상 상수이다. → 일차식일 수도 있습니다. // Dividing by a quadratic always leaves a constant. → It may be linear.
o a^2 + b^2 = (a − b)^2 + 2ab 이다. // a^2 + b^2 = (a − b)^2 + 2ab.`;

  N.h1u2 = `
# 복소수의 계산 // Complex arithmetic
실수부분끼리, 허수부분끼리 더하고, 곱할 때는 i^2 = -1 로 바꿉니다. i의 거듭제곱은 4개씩 반복됩니다. // Add real and imaginary parts separately; when multiplying replace i^2 with -1. Powers of i repeat every 4.
= i, −1, −i, 1, i, …
# 켤레복소수 // Conjugates
a + bi 의 켤레는 a − bi 입니다. 나눗셈은 분모의 켤레를 곱해 실수로 만듭니다. // The conjugate of a + bi is a − bi. Divide by multiplying by the conjugate of the denominator.
= (a + bi)(a − bi) = a^2 + b^2
# 판별식 // The discriminant
D = b^2 − 4ac 가 양수면 서로 다른 두 실근, 0이면 중근, 음수면 서로 다른 두 허근입니다. // D = b^2 − 4ac: positive gives two real roots, zero a repeated root, negative two imaginary roots.
# 근과 계수의 관계 // Roots and coefficients
근을 구하지 않고도 합과 곱을 알 수 있습니다. 두 근이 α, β이고 x^2의 계수가 1인 식은 다음과 같습니다. // You get the sum and product without solving. The monic quadratic with roots α and β is:
= x^2 − (α + β)x + αβ = 0
# 이차함수와 방정식 // Parabolas and equations
y = f(x) 와 x축이 만나는 점의 x좌표가 f(x) = 0 의 실근입니다. // Where y = f(x) meets the x-axis, x is a real root of f(x) = 0.
# 이차부등식 // Quadratic inequalities
아래로 볼록한 그래프가 x축보다 아래인 부분이 < 0, 위인 부분이 > 0 입니다. 0보다 작으면 두 근 사이, 크면 바깥입니다. // For an upward parabola, below the axis is < 0 and above is > 0: less than means between the roots, greater than means outside.
? 계산하세요: (2 + 3i)(1 - i) // Calculate (2 + 3i)(1 - i)
> 2 - 2i + 3i - 3i^2
> 2 + i + 3 = 5 + i
? x^2 - 4x + 2 = 0 의 두 근이 α, β일 때 α² + β² 은? // α and β are the roots of x^2 - 4x + 2 = 0. Find α² + β².
> α + β = 4, αβ = 2
> 4^2 - 2 × 2 = 12
? 부등식 x^2 - x - 6 < 0 을 푸세요. // Solve x^2 - x - 6 < 0.
> (x - 3)(x + 2) < 0
> -2 < x < 3
! √(-2) × √(-3) = √(6) 으로 계산하기 → √(2)i × √(3)i = -√(6) 입니다. // Writing √(-2) × √(-3) = √(6). It is √(2)i × √(3)i = -√(6).
! 두 근의 합을 {b|a} 라고 하기 → 앞에 −가 붙습니다. −{b|a} // Forgetting the minus in the sum of roots: −{b|a}.
o i^4 = 1 이다. // i^4 = 1.
x (x - 1)^2 > 0 의 해는 모든 실수이다. → x = 1 일 때는 0이라 빠집니다. // (x - 1)^2 > 0 for all real x. → Not at x = 1, where it is 0.
o x^2 + x + 1 = 0 은 실근이 없다. // x^2 + x + 1 = 0 has no real roots.`;

  N.h1u3 = `
# 합의 법칙과 곱의 법칙 // Sum and product rules
경우를 나누면 더하고, 단계를 이어서 하면 곱합니다. 두 규칙을 함께 쓰는 문제가 많습니다. // Separate cases add; successive steps multiply. Many problems use both.
# 순열 // Permutations
서로 다른 n개에서 r개를 골라 순서 있게 나열하는 수입니다. n부터 시작해 r개의 수를 곱합니다. // The number of ordered arrangements of r out of n. Multiply r numbers starting from n.
= 7P3 = 7 × 6 × 5 = 210,  n! = n(n − 1) … 2 · 1,  0! = 1
# 이웃하거나 이웃하지 않는 배열 // Together or apart
이웃하면 한 묶음으로 보고 묶음 안의 순서를 곱합니다. 이웃하지 않으면 다른 것을 먼저 세우고 사이사이에 넣습니다. // Together: treat as one block and multiply by the inner orders. Apart: line up the others, then place these in the gaps.
# 조합 // Combinations
순서를 생각하지 않고 고르는 수입니다. 순열을 r!로 나눈 것과 같습니다. // Choosing without order: permutations divided by r!.
= nCr = {nPr|r!},  nCr = nC(n − r)
# 적어도 // At least
전체에서 반대 경우를 뺍니다. // Subtract the opposite case from the total.
? 남학생 3명과 여학생 2명을 한 줄로 세울 때 여학생끼리 이웃하는 경우의 수는? // 3 boys and 2 girls stand in a row with the girls together. How many ways?
> 여학생을 한 묶음으로 보면 4묶음: 4 × 3 × 2 × 1 = 24 // Girls as one block, 4 items: 4 × 3 × 2 × 1 = 24
> 묶음 안의 순서 2가지: 24 × 2 = 48 // 2 orders inside: 24 × 2 = 48
? 남학생 4명, 여학생 3명 중 3명을 뽑을 때 여학생이 적어도 1명 포함되는 경우의 수는? // Pick 3 from 4 boys and 3 girls with at least one girl. How many ways?
> 전체: 7 × 6 × 5 ÷ 6 = 35 // Total: 7 × 6 × 5 ÷ 6 = 35
> 모두 남학생: 4 // All boys: 4
> 35 - 4 = 31
! 대표 2명을 뽑는데 순열을 쓰기 → 역할이 같으면 조합입니다. // Using permutations for two equal representatives. Same role means combinations.
! 이웃하는 묶음 안의 순서를 빠뜨리기 → 묶음 안에서 자리를 바꾸는 수를 곱합니다. // Forgetting the order inside the block. Multiply by it.
o 10C8 = 10C2 이다. // 10C8 = 10C2.
x 0! = 0 이다. → 0! = 1 로 정합니다. // 0! = 0. → 0! is defined as 1.
o 5P2 = 20 이다. // 5P2 = 20.`;

  N.h1u4 = `
# 행렬의 뜻 // What a matrix is
수를 직사각형 모양으로 배열한 것입니다. 가로줄이 행, 세로줄이 열이고 m개의 행, n개의 열이면 m × n 행렬입니다. // A rectangular array of numbers. Rows go across, columns go down; m rows and n columns make an m × n matrix.
두 행렬이 같다는 것은 꼴이 같고 모든 성분이 각각 같다는 뜻입니다. // Two matrices are equal when their sizes and every entry match.
# 덧셈, 뺄셈, 실수배 // Sum, difference, scalar multiple
같은 위치의 성분끼리 계산하고, 실수배는 모든 성분에 곱합니다. 꼴이 다르면 더할 수 없습니다. // Work entry by entry; a scalar multiplies every entry. Different sizes cannot be added.
= 2⟦1,-3;0,4⟧ = ⟦2,-6;0,8⟧
# 곱셈 // Multiplication
앞의 행과 뒤의 열을 차례로 곱해 더합니다. 앞의 열의 수와 뒤의 행의 수가 같아야 곱할 수 있습니다. // Multiply rows of the first by columns of the second and add. The first's columns must match the second's rows.
= ⟦a,b;c,d⟧ ⟦p;q⟧ = ⟦ap+bq;cp+dq⟧
# 곱셈의 성질 // Properties
일반적으로 AB와 BA는 다릅니다. 결합법칙과 분배법칙은 성립합니다. // AB and BA usually differ. The associative and distributive laws hold.
= (AB)C = A(BC),  A(B + C) = AB + AC
# 단위행렬과 영행렬 // Identity and zero matrices
단위행렬 E는 수의 1, 영행렬 O는 수의 0과 비슷합니다. // The identity E acts like 1 and the zero matrix O like 0.
= E = ⟦1,0;0,1⟧,  AE = EA = A
? A = ⟦1,2;3,4⟧, B = ⟦0,1;2,-1⟧ 일 때 AB는? // A = ⟦1,2;3,4⟧ and B = ⟦0,1;2,-1⟧. Find AB.
> 1행: 1 × 0 + 2 × 2 = 4, 1 × 1 + 2 × (-1) = -1 // Row 1: 1 × 0 + 2 × 2 = 4, 1 × 1 + 2 × (-1) = -1
> 2행: 3 × 0 + 4 × 2 = 8, 3 × 1 + 4 × (-1) = -1 // Row 2: 3 × 0 + 4 × 2 = 8, 3 × 1 + 4 × (-1) = -1
> AB = ⟦4,-1;8,-1⟧
? 같은 A, B로 BA를 구해 비교하세요. // Find BA for the same A and B and compare.
> BA = ⟦3,4;-1,0⟧
> AB ≠ BA
! 같은 위치끼리 곱하기 → 행렬의 곱은 행과 열을 곱해 더하는 것입니다. // Multiplying entry by entry. The product uses rows times columns.
! (A + B)^2 = A^2 + 2AB + B^2 으로 전개하기 → A^2 + AB + BA + B^2 입니다. // Expanding (A + B)^2 as A^2 + 2AB + B^2. It is A^2 + AB + BA + B^2.
o 2 × 3 행렬과 3 × 1 행렬은 이 순서로 곱할 수 있다. // A 2 × 3 and a 3 × 1 matrix can be multiplied in that order.
x AB = O 이면 A = O 또는 B = O 이다. → 둘 다 영행렬이 아니어도 곱이 O일 수 있습니다. // If AB = O then A = O or B = O. → Non-zero matrices can have product O.
o A + B = B + A 는 항상 성립한다. // A + B = B + A always holds.`;

  N.h1u5 = `
# 거리와 내분점 // Distance and division points
선분 AB를 m : n으로 내분하는 점은 반대쪽 비를 곱해 더합니다. 중점은 1 : 1일 때입니다. // The point dividing AB in m : n uses crossed weights. The midpoint is the 1 : 1 case.
= {mx₂ + nx₁|m + n},  {x₁ + x₂|2}
# 삼각형의 무게중심 // Centroid
세 꼭짓점의 좌표를 더해 3으로 나눕니다. // Add the three vertices' coordinates and divide by 3.
# 직선의 방정식 // Lines
기울기 m과 한 점을 알면 바로 씁니다. 평행하면 기울기가 같고, 수직이면 기울기의 곱이 -1 입니다. // Use the slope m and one point. Parallel lines share a slope; perpendicular slopes multiply to -1.
= y − y₁ = m(x − x₁)
# 점과 직선 사이의 거리 // Point to line distance
직선을 ax + by + c = 0 꼴로 고친 뒤 씁니다. // First write the line as ax + by + c = 0.
= {∣ax₁ + by₁ + c∣|√(a^2 + b^2)}
# 원과 직선 // Circles and lines
중심에서 직선까지의 거리 d와 반지름 r을 비교합니다. d < r이면 두 점, d = r이면 접하고, d > r이면 만나지 않습니다. // Compare the distance d from the centre with the radius r: d < r two points, d = r tangent, d > r none.
= (x − a)^2 + (y − b)^2 = r^2
# 도형의 이동 // Moving figures
x축으로 a, y축으로 b만큼 옮기면 식에서는 x 대신 x − a, y 대신 y − b를 넣습니다. // To shift a graph right a and up b, replace x by x − a and y by y − b.
? A(1, 2), B(7, 5)를 2 : 1로 내분하는 점은? // Find the point dividing A(1, 2), B(7, 5) in the ratio 2 : 1.
> x: (2 × 7 + 1 × 1) ÷ 3 = 5
> y: (2 × 5 + 1 × 2) ÷ 3 = 4
> (5, 4)
? 원 x^2 + y^2 - 4x + 6y - 3 = 0 의 중심과 반지름은? // Find the centre and radius of x^2 + y^2 - 4x + 6y - 3 = 0.
> (x - 2)^2 + (y + 3)^2 = 3 + 4 + 9 = 16
> 중심 (2, -3), 반지름 4 // Centre (2, -3), radius 4
? 점 (1, 2)와 직선 3x + 4y - 1 = 0 사이의 거리는? // Find the distance from (1, 2) to 3x + 4y - 1 = 0.
> 분자: 3 × 1 + 4 × 2 - 1 = 10 // Numerator: 3 × 1 + 4 × 2 - 1 = 10
> 분모: √(9 + 16) = 5 // Denominator: √(9 + 16) = 5
> 10 ÷ 5 = 2
! (x + 3)^2 에서 중심의 x좌표를 3이라고 하기 → -3 입니다. // Reading centre x = 3 from (x + 3)^2. It is -3.
! 원의 방정식에서 16을 반지름이라고 하기 → r^2 = 16 이므로 4입니다. // Taking 16 as the radius. r^2 = 16, so r = 4.
o 기울기가 2인 직선에 수직인 직선의 기울기는 -{1|2} 이다. // A line perpendicular to slope 2 has slope -{1|2}.
x 도형을 오른쪽으로 3만큼 옮기면 x 대신 x + 3 을 넣는다. → x - 3 을 넣습니다. // To move right 3, replace x by x + 3. → Use x - 3.
o 접선과 원의 중심 사이의 거리는 반지름과 같다. // The distance from the centre to a tangent equals the radius.`;

  N.h1u6 = `
# 집합과 원소 // Sets and elements
기준이 분명해 속하는지 아닌지 정할 수 있는 모임이 집합입니다. ‘큰 수의 모임’은 기준이 없어 집합이 아닙니다. // A set is a collection with a clear rule for membership. “Large numbers” is not a set.
= a ∈ A,  A ⊂ B,  ∅
# 부분집합의 개수 // Counting subsets
원소마다 넣거나 빼는 2가지이므로 2를 n번 곱합니다. 특정한 k개를 반드시 포함하면 n − k개만 고르면 됩니다. // Each element is in or out, so multiply 2 n times. If k elements are fixed, only n − k are free.
= 2^n,  2^(n − k)
# 집합의 연산 // Set operations
합집합은 또는, 교집합은 그리고, 여집합은 전체에서 뺀 나머지입니다. // Union is “or”, intersection is “and”, complement is everything else.
= n(A∪B) = n(A) + n(B) − n(A∩B)
= (A∪B)ᶜ = Aᶜ∩Bᶜ,  (A∩B)ᶜ = Aᶜ∪Bᶜ
# 명제와 조건 // Statements and conditions
참, 거짓을 판별할 수 있는 문장이 명제입니다. p → q 가 참이려면 p의 진리집합이 q의 진리집합에 포함되어야 합니다. 반례가 하나라도 있으면 거짓입니다. // A statement is definitely true or false. p → q is true when p's truth set is inside q's. One counterexample makes it false.
# 역, 대우, 필요충분조건 // Converse, contrapositive, conditions
대우는 원래 명제와 참·거짓이 항상 같지만 역은 다를 수 있습니다. p → q 가 참이면 p는 충분조건, q는 필요조건입니다. // The contrapositive always agrees with the original; the converse may not. If p → q is true, p is sufficient and q is necessary.
# 절대부등식 // Absolute inequalities
양수 a, b에서 산술평균은 기하평균 이상이고, a = b 일 때 같습니다. // For positive a and b the arithmetic mean is at least the geometric mean, equal when a = b.
= {a + b|2} ≥ √(ab)
? n(A) = 18, n(B) = 15, n(A∪B) = 25 일 때 n(A∩B)는? // n(A) = 18, n(B) = 15, n(A∪B) = 25. Find n(A∩B).
> 18 + 15 - 25 = 8
? 양수 x에 대하여 x + {9|x} 의 최솟값은? // For positive x find the minimum of x + {9|x}.
> 산술·기하평균: x + {9|x} ≥ 2√(9) // AM–GM: x + {9|x} ≥ 2√(9)
> 2 × √(9) = 6
> x = 3 일 때 최솟값 6 // Minimum 6 at x = 3
! 원소와 집합의 기호를 섞기 → 원소는 ∈, 집합은 ⊂ 를 씁니다. // Mixing symbols. Use ∈ for elements and ⊂ for sets.
! ‘또는’의 부정을 ‘또는’으로 쓰기 → ‘그리고’로 바뀝니다. // Negating “or” as “or”. It becomes “and”.
o 공집합은 모든 집합의 부분집합이다. // The empty set is a subset of every set.
x 명제가 참이면 역도 참이다. → x = 1 → x^2 = 1 은 참이지만 역은 거짓입니다. // If a statement is true so is its converse. → x = 1 → x^2 = 1 is true, but not its converse.
o 원소가 3개인 집합의 부분집합은 8개이다. // A set with 3 elements has 8 subsets.`;

  N.h1u7 = `
# 함수의 종류 // Kinds of functions
일대일함수는 x가 다르면 함숫값도 다른 함수, 일대일대응은 거기에 공역의 모든 값을 빠짐없이 가지는 함수입니다. // One-to-one: different x give different values. A bijection also reaches every value of the codomain.
항등함수는 f(x) = x, 상수함수는 f(x) = c 입니다. // The identity is f(x) = x; a constant function is f(x) = c.
# 합성함수 // Composition
(g∘f)(x) 는 f를 먼저, g를 나중에 적용합니다. 순서를 바꾸면 보통 결과가 달라집니다. // (g∘f)(x) applies f first and then g. Changing the order usually changes the result.
= (g∘f)(x) = g(f(x))
# 역함수 // Inverse functions
일대일대응일 때만 있습니다. x에 대해 풀고 x와 y를 바꿉니다. 그래프는 직선 y = x 에 대해 대칭입니다. // It exists only for bijections. Solve for x, then swap x and y. The graphs mirror each other in y = x.
= y = 2x - 6 → x = {1|2}y + 3 → y = {1|2}x + 3
# 유리함수 // Rational functions
y = {k|x} 를 옮긴 그래프입니다. 분자를 분모로 나누어 표준형으로 고칩니다. // A shifted y = {k|x}. Divide the numerator by the denominator to reach standard form.
= {2x + 1|x − 1} = {3|x − 1} + 2
# 무리함수 // Square root functions
근호 안이 0 이상이어야 하므로 정의역에 주의합니다. // The inside of the root must be at least 0, so watch the domain.
= y = √(x − p) + q → x ≥ p, y ≥ q
? f(x) = 2x + 1, g(x) = x^2 일 때 (g∘f)(1)과 (f∘g)(1)은? // f(x) = 2x + 1, g(x) = x^2. Find (g∘f)(1) and (f∘g)(1).
> g(f(1)) = g(3) = 9
> f(g(1)) = f(1) = 3
? y = {3x − 2|x − 2} 의 점근선은? // Find the asymptotes of y = {3x − 2|x − 2}.
> 3x − 2 = 3(x − 2) + 4
> y = {4|x − 2} + 3
> x = 2, y = 3
! (g∘f)(x)를 f(g(x))로 계산하기 → x에 가까운 f부터 적용합니다. // Reading (g∘f)(x) as f(g(x)). Apply f, nearest to x, first.
! f⁻¹(x)를 {1|f(x)} 로 생각하기 → 역함수는 역수가 아니라 거꾸로 가는 함수입니다. // Thinking f⁻¹(x) is {1|f(x)}. It reverses the function; it is not the reciprocal.
o f(2) = 5 이면 f⁻¹(5) = 2 이다. // If f(2) = 5 then f⁻¹(5) = 2.
x y = x^2 은 실수 전체에서 역함수를 가진다. → 2와 -2의 함숫값이 같아 일대일이 아닙니다. // y = x^2 has an inverse on all reals. → 2 and -2 share a value, so it is not one-to-one.
o y = {1|x} 의 점근선은 x축과 y축이다. // The asymptotes of y = {1|x} are the axes.`;
})(typeof window !== 'undefined' ? window : globalThis);
