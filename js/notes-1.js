/* 개념 노트 (중1·중2). 한 줄에 "한국어 // English", 두 언어가 같으면 한 번만 씁니다.
   # 소제목   (기호 없음) 설명   = 공식·예   ? 예제   > 풀이   ! 자주 하는 실수   o 맞는 말   x 틀린 말 */
(function (G) {
  const N = G.MS.noteText = G.MS.noteText || {};

  N.g1u1 = `
# 소수와 합성수 // Primes and composites
소수는 1보다 큰 자연수 중 약수가 1과 자기 자신, 딱 2개인 수입니다. 합성수는 약수가 3개 이상인 수입니다. // A prime has exactly two factors, 1 and itself. A composite number has three or more.
1은 약수가 1개뿐이라 소수도 합성수도 아닙니다. 짝수인 소수는 2 하나뿐입니다. // 1 has only one factor, so it is neither. The only even prime is 2.
= 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, …
# 거듭제곱 // Powers
같은 수를 여러 번 곱한 것을 밑과 지수로 씁니다. 2^3 에서 2가 밑, 3이 지수입니다. // A power writes repeated multiplication. In 2^3 the base is 2 and the exponent is 3.
= 3 × 3 × 3 × 3 = 3^4 = 81
# 소인수분해 하는 법 // How to factorize
작은 소수부터 차례로 나누어 몫이 소수가 될 때까지 계속합니다. 같은 소인수는 거듭제곱으로 묶고 작은 수부터 씁니다. // Divide by small primes until the quotient is prime. Group equal factors as powers, smallest first.
= 90 = 2 × 45 = 2 × 3 × 15 = 2 × 3^2 × 5
# 약수와 약수의 개수 // Factors and how many
a^m × b^n 의 약수는 a^m의 약수와 b^n의 약수를 하나씩 곱해 만듭니다. 지수에 1을 더해 곱하면 개수가 나옵니다. // Each factor of a^m × b^n is a factor of a^m times a factor of b^n. Add 1 to each exponent and multiply.
= (m + 1) × (n + 1)
# 최대공약수와 최소공배수 // GCD and LCM
최대공약수는 공통인 소인수의 작은 지수, 최소공배수는 모든 소인수의 큰 지수를 고릅니다. 공약수는 최대공약수의 약수이고, 공배수는 최소공배수의 배수입니다. // GCD: shared primes with the smaller exponent. LCM: every prime with the larger exponent. Common factors divide the GCD; common multiples are multiples of the LCM.
서로소는 최대공약수가 1인 두 수입니다. 두 수가 소수일 필요는 없습니다. (예: 8과 9) // Coprime numbers have GCD 1. They need not be prime themselves (8 and 9).
= (최대공약수) × (최소공배수) = (두 수의 곱) // GCD × LCM = product of the two numbers
? 72를 소인수분해하고 약수의 개수를 구하세요. // Factorize 72 and count its factors.
> 72 = 2 × 36 = 2^2 × 18 = 2^3 × 9 = 2^3 × 3^2
> (3 + 1) × (2 + 1) = 12
> 약수는 12개입니다. // It has 12 factors.
? 24와 60의 최대공약수와 최소공배수를 구하세요. // Find the GCD and LCM of 24 and 60.
> 24 = 2^3 × 3
> 60 = 2^2 × 3 × 5
> 최대공약수: 2^2 × 3 = 12 // GCD: 2^2 × 3 = 12
> 최소공배수: 2^3 × 3 × 5 = 120 // LCM: 2^3 × 3 × 5 = 120
! 2^3 을 2 × 3 = 6 으로 계산하기 → 2 × 2 × 2 = 8 입니다. // Reading 2^3 as 2 × 3 = 6. It is 2 × 2 × 2 = 8.
! 소인수분해에 합성수 남기기 (60 = 4 × 15) → 모두 소수가 될 때까지 나눕니다. // Leaving composites (60 = 4 × 15). Keep dividing until every factor is prime.
o 2는 소수 중 유일한 짝수이다. // 2 is the only even prime.
x 모든 홀수는 소수이다. → 9 = 3 × 3 은 홀수이지만 합성수입니다. // Every odd number is prime. → 9 = 3 × 3 is odd but composite.
x 1은 소수이다. → 약수가 1개뿐입니다. // 1 is prime. → It has only one factor.`;

  N.g1u2 = `
# 정수와 유리수 // Integers and rationals
정수는 양의 정수, 0, 음의 정수입니다. 유리수는 분자가 정수이고 분모가 0이 아닌 정수인 분수로 나타낼 수 있는 수입니다. 모든 정수는 유리수입니다. // Integers are positive, zero or negative whole numbers. Rationals can be written as a fraction of integers with a non-zero denominator. Every integer is rational.
= 3 = {3|1}, -0.5 = -{1|2}
# 절댓값과 크기 비교 // Absolute value and order
절댓값 |a|는 원점에서 a까지의 거리라서 항상 0 이상입니다. 음수끼리는 절댓값이 클수록 작습니다. // |a| is the distance from 0, so it is never negative. Among negatives, the larger absolute value is the smaller number.
= |-7| = 7, -7 < -3 < 0 < 2
# 덧셈과 뺄셈 // Adding and subtracting
부호가 같으면 절댓값을 더해 그 부호를, 다르면 절댓값의 차에 절댓값이 큰 쪽의 부호를 붙입니다. 뺄셈은 빼는 수의 부호를 바꾸어 더합니다. // Same signs: add and keep the sign. Different signs: subtract and take the sign of the larger absolute value. To subtract, add the opposite.
= (-5) + 3 = -2, 4 - (-6) = 4 + 6 = 10
# 곱셈과 나눗셈 // Multiplying and dividing
음수가 짝수 개면 곱은 +, 홀수 개면 −입니다. 나눗셈은 역수를 곱합니다. // An even number of negatives gives +, an odd number gives −. To divide, multiply by the reciprocal.
= (-2) × (-3) × (-4) = -24, 6 ÷ (-{2|3}) = 6 × (-{3|2}) = -9
# 계산 순서와 분배법칙 // Order and the distributive law
괄호 → 거듭제곱 → 곱셈·나눗셈 → 덧셈·뺄셈 순서입니다. 분배법칙을 쓰면 계산이 쉬워질 때가 많습니다. // Brackets → powers → × ÷ → + −. The distributive law often makes the work easier.
= a × (b + c) = a × b + a × c
? 계산하세요: {1|2} - {2|3} + {1|4} // Calculate {1|2} - {2|3} + {1|4}
> 분모 2, 3, 4의 최소공배수 12로 통분합니다. // The common denominator of 2, 3, 4 is 12.
> {6|12} - {8|12} + {3|12} = {1|12}
? 계산하세요: (-3)^2 - 12 ÷ (2 - 5) // Calculate (-3)^2 - 12 ÷ (2 - 5)
> 괄호 먼저: 2 - 5 = -3 // Bracket first: 2 - 5 = -3
> 거듭제곱: (-3)^2 = 9 // Power: (-3)^2 = 9
> 9 - 12 ÷ (-3) = 9 + 4 = 13
! -3^2 을 9로 계산하기 → 3만 제곱하므로 -9 입니다. (-3)^2 이 9입니다. // Taking -3^2 as 9. Only the 3 is squared, so it is -9; (-3)^2 is 9.
! 나눗셈에서 순서 바꾸기 → 12 ÷ 3 과 3 ÷ 12 는 다릅니다. // Swapping a division. 12 ÷ 3 is not 3 ÷ 12.
o 절댓값이 가장 작은 수는 0이다. // 0 has the smallest absolute value.
x -8 은 -5 보다 크다. → 수직선에서 -8 이 더 왼쪽에 있습니다. // -8 is greater than -5. → -8 lies further left.
x 절댓값이 4인 수는 4뿐이다. → 4와 -4, 두 개입니다. // Only 4 has absolute value 4. → Both 4 and -4 do.`;

  N.g1u3 = `
# 곱셈·나눗셈 기호 생략 // Leaving out × and ÷
수는 문자 앞에, 문자는 알파벳 순서로, 같은 문자의 곱은 거듭제곱으로 씁니다. 나눗셈은 분수로 씁니다. // Numbers go first, letters in alphabetical order, repeated letters as powers. Write division as a fraction.
= a × (-3) × b = -3ab, x ÷ 5 = {x|5}
# 상황을 식으로 // From words to expressions
단위와 관계를 먼저 말로 적고 문자를 넣습니다. // Say the relationship in words first, then put in letters.
= (거리) = (속력) × (시간),  x의 20% = 0.2x // distance = speed × time,  20% of x = 0.2x
# 항, 계수, 차수 // Terms, coefficients, degree
3x - 5 에서 항은 3x와 -5, x의 계수는 3, 상수항은 -5 입니다. 차수가 1인 다항식이 일차식입니다. // In 3x - 5 the terms are 3x and -5, the coefficient of x is 3 and the constant is -5. Degree 1 means linear.
# 동류항끼리 계산 // Combining like terms
문자와 차수가 모두 같은 항만 모을 수 있습니다. 괄호는 분배법칙으로 풉니다. // Only terms with the same letter and the same power combine. Remove brackets with the distributive law.
= 4x + 7 - 6x + 1 = -2x + 8
# 바르게 계산한 식 구하기 // Fixing a wrong calculation
잘못 계산한 대로 식을 세워 어떤 식을 먼저 구하고, 그다음 바르게 계산합니다. // Write what was actually done, find the unknown expression, then do the correct calculation.
? x = -3 일 때 x^2 - 2x 의 값을 구하세요. // Find x^2 - 2x when x = -3.
> 음수는 괄호를 씌워 넣습니다. // Use brackets for a negative.
> (-3)^2 - 2 × (-3) = 9 + 6 = 15
? 계산하세요: 3(2x - 1) - 2(x - 4) // Simplify 3(2x - 1) - 2(x - 4)
> 6x - 3 - 2x + 8
> 4x + 5
? 어떤 식에 x + 2 를 더할 것을 뺐더니 3x - 1 이 되었습니다. 바르게 계산하면? // x + 2 should have been added but was subtracted, giving 3x - 1. Find the correct result.
> 어떤 식: 3x - 1 + (x + 2) = 4x + 1 // Unknown: 3x - 1 + (x + 2) = 4x + 1
> 바른 계산: 4x + 1 + (x + 2) = 5x + 3 // Correct: 4x + 1 + (x + 2) = 5x + 3
! -(x - 4) 를 -x - 4 로 풀기 → 모든 항의 부호를 바꿔 -x + 4 입니다. // Writing -(x - 4) as -x - 4. Every sign flips: -x + 4.
! 3x + 2 를 5x 로 합치기 → 동류항이 아니어서 더 간단히 할 수 없습니다. // Turning 3x + 2 into 5x. They are not like terms.
o 2x 와 -7x 는 동류항이다. // 2x and -7x are like terms.
x x^2 과 2x 는 동류항이다. → 차수가 다릅니다. // x^2 and 2x are like terms. → Their powers differ.
x a ÷ b × c = {a|bc} 이다. → 앞에서부터 계산하면 {ac|b} 입니다. // a ÷ b × c = {a|bc}. → Work from the left: {ac|b}.`;

  N.g1u4 = `
# 방정식과 항등식 // Equations and identities
방정식은 문자의 값에 따라 참이 되기도 거짓이 되기도 하는 등식이고, 참이 되게 하는 값이 해(근)입니다. 항등식은 어떤 값을 넣어도 항상 참입니다. // An equation is true only for certain values, its solutions. An identity is true for every value.
= 항등식: 2(x + 1) = 2x + 2 // identity: 2(x + 1) = 2x + 2
# 등식의 성질 // Properties of equality
저울처럼 양쪽에 같은 일을 하면 균형이 유지됩니다. 0으로 나누는 것만은 안 됩니다. // Like a balance, doing the same to both sides keeps it level. Never divide by 0.
# 이항 // Moving terms
항을 반대쪽으로 옮기면 부호가 바뀝니다. 양변에 같은 수를 더하거나 빼는 과정을 줄여 쓴 것입니다. // A term changes sign when it crosses the equals sign, a shortcut for adding or subtracting on both sides.
= x - 5 = 3 → x = 3 + 5
# 푸는 순서 // Solving steps
① 분수·소수를 정수로 ② 괄호 풀기 ③ x항은 왼쪽, 상수항은 오른쪽 ④ x의 계수로 나누기 // ① Clear fractions and decimals ② expand ③ collect x on the left and constants on the right ④ divide by the coefficient.
# 활용 문제의 식 // Typical word problems
연속하는 세 정수는 x - 1, x, x + 1 / 십의 자리 a, 일의 자리 b인 수는 10a + b / 나누어 주는 문제는 전체 개수로 식을 세웁니다. // Consecutive integers: x - 1, x, x + 1. Two-digit number with digits a and b: 10a + b. Sharing problems: write the total two ways.
= (시간) = {거리|속력} // time = {distance|speed}
? 방정식 {x|2} - 1 = {x|3} + 2 를 푸세요. // Solve {x|2} - 1 = {x|3} + 2
> 양변에 6을 곱합니다: 3x - 6 = 2x + 12 // Multiply by 6: 3x - 6 = 2x + 12
> x = 18
? 학생들에게 연필을 4자루씩 주면 3자루가 남고 5자루씩 주면 6자루가 모자랍니다. 학생 수는? // Giving 4 pencils each leaves 3; giving 5 each is 6 short. How many students?
> 학생을 x명이라 하면 연필 수는 4x + 3 = 5x - 6 // With x students the pencils are 4x + 3 = 5x - 6
> x = 9
> 확인: 4 × 9 + 3 = 39, 5 × 9 - 6 = 39 // Check: 4 × 9 + 3 = 39, 5 × 9 - 6 = 39
! 양변에 6을 곱할 때 상수항 빠뜨리기 → 모든 항에 곱해야 합니다. // Forgetting to multiply the constant by 6. Every term is multiplied.
! 2x = 6 에서 x = 6 - 2 로 풀기 → 2는 곱해진 수이므로 나눕니다. x = 3 // Solving 2x = 6 as 6 - 2. The 2 multiplies x, so divide: x = 3.
o 3x = 3x 는 항등식이다. // 3x = 3x is an identity.
x a = b 이면 언제나 {a|c} = {b|c} 이다. → c가 0이면 안 됩니다. // If a = b then always {a|c} = {b|c}. → Not when c = 0.
o x = 2 는 5x - 4 = 6 의 해이다. // x = 2 solves 5x - 4 = 6.`;

  N.g1u5 = `
# 좌표평면 // The coordinate plane
가로축이 x축, 세로축이 y축, 만나는 점이 원점 O(0, 0)입니다. x축 위의 점은 y좌표가 0, y축 위의 점은 x좌표가 0입니다. // The horizontal axis is x, the vertical is y, meeting at O(0, 0). Points on the x-axis have y = 0; points on the y-axis have x = 0.
# 대칭인 점 // Reflected points
x축 대칭이면 y의 부호만, y축 대칭이면 x의 부호만, 원점 대칭이면 둘 다 바뀝니다. // Across the x-axis y flips; across the y-axis x flips; through the origin both flip.
= (3, 2) → (3, -2), (-3, 2), (-3, -2)
# 정비례 // Direct proportion
x가 2배, 3배가 되면 y도 2배, 3배가 됩니다. {y|x} 의 값이 a로 일정합니다. // When x doubles, y doubles. The ratio {y|x} is always a.
= y = ax
# 반비례 // Inverse proportion
x가 2배, 3배가 되면 y는 {1|2}배, {1|3}배가 됩니다. xy의 값이 a로 일정합니다. 그래프는 좌표축에 가까워지지만 만나지 않습니다. // When x doubles, y halves. The product xy is always a. The curve approaches the axes but never meets them.
= y = {a|x}
# 그래프 해석하기 // Reading a graph
오른쪽 위로 가면 증가, 수평이면 변화 없음, 오른쪽 아래로 가면 감소입니다. 가파를수록 빨리 변합니다. // Rising means increasing, flat means no change, falling means decreasing. Steeper means faster.
? y가 x에 정비례하고 x = 4 일 때 y = -12 입니다. x = -2 일 때 y는? // y is directly proportional to x, with y = -12 at x = 4. Find y at x = -2.
> a = -12 ÷ 4 = -3, y = -3x
> y = -3 × (-2) = 6
? y가 x에 반비례하고 x = 3 일 때 y = 8 입니다. x = 6 일 때 y는? // y is inversely proportional to x, with y = 8 at x = 3. Find y at x = 6.
> a = 3 × 8 = 24, y = {24|x}
> y = 24 ÷ 6 = 4
! 점 (0, 3)을 제1사분면이라고 하기 → 축 위의 점은 어느 사분면에도 속하지 않습니다. // Putting (0, 3) in Quadrant 1. Points on an axis are in no quadrant.
! x가 늘 때 y가 줄면 모두 반비례라고 하기 → xy가 일정해야 반비례입니다. // Calling every decreasing relation inverse. The product xy must be constant.
o y = -2x 의 그래프는 제2사분면과 제4사분면을 지난다. // y = -2x passes through Quadrants 2 and 4.
x y = {6|x} 의 그래프는 원점을 지난다. → x = 0 일 때 값이 없습니다. // y = {6|x} passes through the origin. → It has no value at x = 0.
o 점 (2, 3)은 y = {6|x} 의 그래프 위에 있다. // (2, 3) lies on y = {6|x}.`;

  N.g1u6 = `
# 직선, 반직선, 선분 // Lines, rays, segments
직선은 양쪽으로, 반직선은 한쪽으로 끝없이 뻗고, 선분은 양 끝이 있습니다. 반직선은 시작점과 방향이 모두 같아야 같은 반직선입니다. // A line goes on both ways, a ray one way, a segment has two ends. Two rays are equal only if start and direction match.
서로 다른 두 점을 지나는 직선은 오직 하나입니다. // Exactly one line passes through two different points.
# 각의 종류 // Kinds of angles
예각은 0°보다 크고 90°보다 작은 각, 직각은 90°, 둔각은 90°보다 크고 180°보다 작은 각, 평각은 180°입니다. // Acute: between 0° and 90°. Right: 90°. Obtuse: between 90° and 180°. Straight: 180°.
# 맞꼭지각과 수선 // Vertical angles and perpendiculars
맞꼭지각은 서로 같습니다. 점과 직선 사이의 거리는 그 점에서 직선에 내린 수선의 길이입니다. // Vertical angles are equal. The distance from a point to a line is the length of the perpendicular.
# 공간에서의 위치 관계 // Positions in space
두 직선은 한 점에서 만나거나, 평행하거나, 일치하거나, 꼬인 위치에 있습니다. 꼬인 위치의 두 직선은 한 평면 위에 있지 않습니다. // Two lines meet at a point, are parallel, coincide, or are skew. Skew lines do not lie in one plane.
# 동위각, 엇각과 평행 // Corresponding and alternate angles
동위각은 같은 위치에 있는 각, 엇각은 두 직선 사이에서 엇갈린 위치의 각입니다. 두 직선이 평행할 때만 각각 같습니다. 거꾸로 동위각이나 엇각이 같으면 두 직선은 평행합니다. // Corresponding angles sit in matching positions; alternate angles sit on opposite sides between the lines. They are equal only when the lines are parallel, and equal angles prove the lines parallel.
? 한 점에서 만나는 두 직선이 이루는 각이 2x + 10°, 그 맞꼭지각이 3x - 20° 입니다. x는? // Two vertical angles are 2x + 10° and 3x - 20°. Find x.
> 2x + 10 = 3x - 20
> x = 30
? 4시 20분에 시침과 분침이 이루는 작은 각은? // Find the smaller angle between the clock hands at 4:20.
> 시침: 30 × 4 + 0.5 × 20 = 130 // Hour hand: 30 × 4 + 0.5 × 20 = 130
> 분침: 6 × 20 = 120 // Minute hand: 6 × 20 = 120
> 130° − 120° = 10°
! 평행하지 않은데 동위각이 같다고 하기 → 평행 기호를 먼저 확인합니다. // Assuming corresponding angles are equal without parallel lines. Check that the lines are parallel first.
! 시침이 정각 위치에 멈춰 있다고 생각하기 → 분이 지나면 시침도 움직입니다. // Leaving the hour hand on the hour. It moves with the minutes too.
o 맞꼭지각의 크기는 항상 같다. // Vertical angles are always equal.
x 공간에서 만나지 않는 두 직선은 모두 평행하다. → 꼬인 위치일 수도 있습니다. // Lines in space that never meet are parallel. → They may be skew.
o 평행선에서 엇각의 크기는 같다. // Alternate angles on parallel lines are equal.`;

  N.g1u7 = `
# 작도 // Constructions
눈금 없는 자는 선을 긋거나 연장할 때, 컴퍼스는 원을 그리거나 길이를 옮길 때 씁니다. 각도기나 눈금은 쓰지 않습니다. // Use the unmarked ruler to draw lines and the compass to draw circles or copy lengths. No protractor, no markings.
# 삼각형의 변의 조건 // Triangle inequality
가장 긴 변이 나머지 두 변의 합보다 짧아야 합니다. 나머지 한 변 x의 범위는 두 변의 차와 합 사이입니다. // The longest side must be shorter than the sum of the others. A third side x lies between the difference and the sum.
= |a − b| < x < a + b
# 삼각형이 하나로 정해지는 경우 // When a triangle is fixed
세 변의 길이, 두 변과 끼인각, 한 변과 양 끝 각을 알 때 하나로 정해집니다. // Three sides, two sides with the included angle, or one side with both end angles.
# 합동과 대응 // Congruence and matching parts
합동 기호 ≡ 를 쓸 때는 대응하는 꼭짓점 순서를 맞춥니다. 순서만 보고도 같은 변과 각을 찾을 수 있습니다. // Write ≡ with matching vertices in the same order. The order alone tells you which sides and angles match.
= △ABC ≡ △DEF → BC = EF, ∠C = ∠F
# 합동 조건 // Congruence tests
S는 변(Side), A는 각(Angle)입니다. 각이 글자 S 사이에 있으면 반드시 끼인각이어야 합니다. // S is a side and A is an angle. In SAS the angle must be between the two sides.
= SSS, SAS, ASA
? 두 변이 5 cm, 9 cm 인 삼각형에서 나머지 한 변이 될 수 있는 자연수는 몇 개? // Two sides are 5 cm and 9 cm. How many whole-number lengths can the third side have?
> 9 - 5 = 4, 9 + 5 = 14
> 4 < x < 14 이므로 5부터 13까지 9개 // 4 < x < 14, so 5 to 13, which is 9 values
? AB = DE, ∠A = ∠D, ∠B = ∠E 이면 어떤 합동 조건인가요? // AB = DE, ∠A = ∠D, ∠B = ∠E. Which test applies?
> 변 AB의 양 끝 각이 ∠A와 ∠B 입니다. // ∠A and ∠B are at the two ends of AB.
> ASA
! 끼인각이 아닌데 SAS라고 하기 → 각이 두 변 사이에 있는지 그림에 표시합니다. // Using SAS with a non-included angle. Mark the figure and check the angle is between the sides.
! 세 각이 같으면 합동이라고 하기 → 모양만 같고 크기는 다를 수 있습니다. // Thinking three equal angles mean congruent. Shape matches, size may not.
o 세 변의 길이가 3, 4, 6이면 삼각형을 만들 수 있다. // Sides 3, 4, 6 can form a triangle.
x 세 변의 길이가 2, 3, 5이면 삼각형을 만들 수 있다. → 2 + 3 = 5 라서 겹쳐집니다. // Sides 2, 3, 5 can form a triangle. → 2 + 3 = 5, so it is flat.
o 합동인 두 도형은 넓이가 같다. // Congruent figures have equal area.`;

  N.g1u8 = `
# 대각선의 개수 // Number of diagonals
n각형의 한 꼭짓점에서는 자기 자신과 이웃한 두 점을 뺀 n − 3개를 그을 수 있습니다. 모두 세면 두 번씩 세므로 2로 나눕니다. // From one vertex you can draw n − 3 diagonals. Counting from every vertex counts each twice, so halve it.
= {n(n − 3)|2}
# 내각과 외각의 합 // Interior and exterior angle sums
한 꼭짓점에서 대각선을 그으면 삼각형 n − 2개로 나뉩니다. 외각의 합은 변의 개수와 관계없이 항상 360°입니다. // Diagonals from one vertex cut the polygon into n − 2 triangles. The exterior angles always total 360°.
= 180° × (n − 2),  360°
# 정다각형 // Regular polygons
모든 변과 모든 내각이 같습니다. 한 외각을 먼저 구하는 것이 빠릅니다. // All sides and angles are equal. Finding one exterior angle first is quickest.
= 360° ÷ n
# 원과 부채꼴 // Circles and sectors
한 원에서 호의 길이와 부채꼴의 넓이는 중심각에 정비례합니다. 현의 길이는 정비례하지 않습니다. // In one circle arc length and sector area are proportional to the central angle. Chord length is not.
= l = 2πr × {x|360},  S = πr^2 × {x|360}
# 호의 길이로 넓이 구하기 // Area from the arc
중심각을 몰라도 반지름과 호의 길이를 알면 넓이를 구할 수 있습니다. // You can find the area from the radius and arc without the angle.
= S = {1|2} × r × l
? 팔각형의 대각선의 개수와 내각의 합을 구하세요. // Find the number of diagonals and the interior angle sum of an octagon.
> 8 × 5 ÷ 2 = 20
> 180 × 6 = 1080
> 20개, 1080° // 20 diagonals, 1080°
? 한 내각이 150°인 정다각형은? // Which regular polygon has interior angles of 150°?
> 한 외각: 180 - 150 = 30 // Exterior angle: 180 - 150 = 30
> 360 ÷ 30 = 12
> 정십이각형 // A regular 12-gon
? 반지름 9 cm, 중심각 80°인 부채꼴의 둘레는? // Find the perimeter of a sector with radius 9 cm and angle 80°.
> 호: 2π × 9 × {80|360} = 4π // Arc: 2π × 9 × {80|360} = 4π
> 둘레: 4π + 18 (cm) // Perimeter: 4π + 18 (cm)
! 부채꼴의 둘레에 반지름 빠뜨리기 → 호의 길이에 반지름 2개를 더합니다. // Forgetting the radii in a sector's perimeter. Add two radii to the arc.
! 중심각이 2배면 현도 2배라고 하기 → 현은 중심각에 정비례하지 않습니다. // Doubling the chord with the angle. Chords are not proportional to angles.
o 모든 다각형의 외각의 합은 360°이다. // Exterior angles of any convex polygon total 360°.
x 사각형의 대각선은 4개이다. → 4 × 1 ÷ 2 = 2 개입니다. // A quadrilateral has 4 diagonals. → 4 × 1 ÷ 2 = 2.
o 반원은 활꼴이면서 부채꼴이다. // A semicircle is both a segment and a sector.`;

  N.g1u9 = `
# 다면체 // Polyhedra
다각형인 면으로만 둘러싸인 입체입니다. 각뿔대는 각뿔을 밑면에 평행하게 잘라 뾰족한 부분을 뺀 것입니다. // A solid with only polygon faces. A frustum is a pyramid with its tip cut off parallel to the base.
= (꼭짓점) − (모서리) + (면) = 2 // vertices − edges + faces = 2
# 정다면체 // Regular polyhedra
모든 면이 합동인 정다각형이고 각 꼭짓점에 모인 면의 수가 같습니다. 다섯 가지뿐입니다. // Congruent regular faces with the same number at every vertex. There are only five.
= 4, 6, 8, 12, 20
# 회전체 // Solids of revolution
회전축에 수직으로 자르면 단면은 항상 원이고, 회전축을 포함해 자르면 축에 대해 대칭인 합동인 도형이 나옵니다. // Cutting perpendicular to the axis gives circles. Cutting through the axis gives congruent symmetric shapes.
# 부피 // Volume
뿔은 밑면과 높이가 같은 기둥의 {1|3} 입니다. 원뿔 : 구 : 원기둥은 구가 꼭 맞게 들어갈 때 1 : 2 : 3 입니다. // A cone or pyramid is {1|3} of the matching prism. When a sphere just fits, cone : sphere : cylinder = 1 : 2 : 3.
= V = Sh,  V = {1|3}Sh,  V = {4|3}πr^3
# 겉넓이 // Surface area
전개도를 떠올려 밑넓이와 옆넓이를 나누어 구합니다. 원기둥의 옆면은 가로가 2πr인 직사각형입니다. // Picture the net: bases plus lateral area. A cylinder unrolls to a rectangle of width 2πr.
= 2πr^2 + 2πrh,  πr^2 + πrl,  4πr^2
? 밑면의 반지름 3 cm, 높이 7 cm인 원뿔의 부피는? // Find the volume of a cone with radius 3 cm and height 7 cm.
> {1|3} × π × 3^2 × 7 = 21π
> 21π cm^3
? 반지름 6 cm인 반구의 겉넓이는? // Find the surface area of a hemisphere of radius 6 cm.
> 굽은 면: 4π × 6^2 ÷ 2 = 72π // Curved part: 4π × 6^2 ÷ 2 = 72π
> 잘린 면: π × 6^2 = 36π // Flat part: π × 6^2 = 36π
> 72π + 36π = 108π
! 반구의 겉넓이에서 잘린 원을 빼먹기 → 평평한 면도 겉면입니다. // Forgetting the flat circle on a hemisphere.
! 원뿔의 부피에 모선의 길이 쓰기 → 부피에는 높이, 겉넓이에는 모선을 씁니다. // Using slant height for a cone's volume. Volume uses height; surface area uses slant height.
o 삼각뿔의 면은 4개이다. // A triangular pyramid has 4 faces.
x 구를 자른 단면은 항상 같은 크기의 원이다. → 중심을 지날 때 가장 큽니다. // All sections of a sphere are equal circles. → The largest passes through the centre.
x 각뿔대의 옆면은 삼각형이다. → 사다리꼴입니다. // A frustum's side faces are triangles. → They are trapezoids.`;

  N.g1u10 = `
# 대푯값 고르기 // Choosing an average
평균은 모든 값을 이용하지만 극단적인 값의 영향을 크게 받습니다. 중앙값은 극단적인 값에 강하고, 최빈값은 좋아하는 색처럼 수가 아닌 자료에도 쓸 수 있습니다. // The mean uses every value but is pulled by extremes. The median resists extremes. The mode works even for non-number data like favourite colours.
# 최빈값의 특징 // About the mode
최빈값은 두 개 이상일 수도 있고, 모든 값이 한 번씩만 나오면 없다고 합니다. // There may be several modes, or none if every value appears once.
# 도수분포표와 히스토그램 // Frequency tables and histograms
계급은 자료를 나눈 구간, 계급의 크기는 구간의 너비, 도수는 구간에 속하는 자료의 수입니다. // A class is an interval, its width is the class size, and the frequency is how many values fall in it.
= 히스토그램의 넓이의 합 = (계급의 크기) × (도수의 총합) // total histogram area = class width × total frequency
# 상대도수 // Relative frequency
전체에서 차지하는 비율이라 전체 수가 다른 두 집단을 비교할 때 편리합니다. 모두 더하면 1입니다. // It is the share of the total, handy for comparing groups of different sizes. They add up to 1.
= (상대도수) = {도수|전체 도수} // relative frequency = {frequency|total}
? 5, 9, 3, 7, 3, 9 의 평균, 중앙값, 최빈값은? // Find the mean, median and mode of 5, 9, 3, 7, 3, 9.
> 평균: (5 + 9 + 3 + 7 + 3 + 9) ÷ 6 = 6 // Mean: (5 + 9 + 3 + 7 + 3 + 9) ÷ 6 = 6
> 순서대로 3, 3, 5, 7, 9, 9 이므로 중앙값: (5 + 7) ÷ 2 = 6 // In order 3, 3, 5, 7, 9, 9. Median: (5 + 7) ÷ 2 = 6
> 최빈값: 3과 9 // Modes: 3 and 9
? 도수가 12인 계급의 상대도수가 0.3 입니다. 전체 도수는? // A class with frequency 12 has relative frequency 0.3. Find the total.
> 12 ÷ 0.3 = 40
! 크기순으로 놓지 않고 중앙값 찾기 → 반드시 먼저 정렬합니다. // Finding the median before sorting. Always sort first.
! 두 반의 상대도수를 그냥 평균 내기 → 인원이 다르면 도수로 바꾸어 더해야 합니다. // Averaging two relative frequencies. If the groups differ in size, convert to frequencies first.
o 상대도수의 총합은 항상 1이다. // Relative frequencies always total 1.
x 중앙값은 항상 자료 안에 있는 값이다. → 개수가 짝수면 두 값의 평균입니다. // The median is always one of the data values. → With an even count it is the mean of two.
x 평균은 항상 가장 좋은 대푯값이다. → 극단적인 값이 있으면 중앙값이 낫습니다. // The mean is always best. → With extremes the median is better.`;

  N.g2u1 = `
# 유리수의 소수 표현 // Rationals as decimals
유리수를 소수로 쓰면 유한소수이거나 순환소수입니다. 순환하지 않는 무한소수는 유리수가 아닙니다. // A rational number is a terminating or repeating decimal. A non-repeating infinite decimal is not rational.
= {3|8} = 0.375, {5|6} = 0.8333…
# 순환마디 읽기 // Reading the repeating block
순환마디는 소수점 아래에서 처음으로 되풀이되는 부분입니다. 교과서에서는 순환마디의 양 끝 숫자 위에 점을 찍어 나타냅니다. // The repeating block is the first part that repeats after the decimal point. Textbooks mark its ends with dots or a bar.
= 1.234234234… → 234
# 유한소수 판별 // Testing for termination
① 기약분수로 약분 ② 분모를 소인수분해 ③ 소인수가 2나 5뿐인지 확인 // ① Reduce ② factorize the denominator ③ check that only 2s and 5s appear.
= {21|60} = {7|20} = {7|2^2 × 5} = 0.35
# 순환소수를 분수로 // Repeating decimal to fraction
소수점 아래가 똑같은 두 식을 만들어 뺍니다. 바로 순환하면 분모는 순환마디 숫자 수만큼 9입니다. // Make two equations with identical tails and subtract. If it repeats right away, use one 9 per repeating digit.
= 0.454545… = {45|99} = {5|11}
# 순환하지 않는 숫자가 있을 때 // When some digits do not repeat
분자는 (전체 수) − (순환하지 않는 수), 분모는 순환마디 수만큼 9, 그 뒤에 순환하지 않는 숫자 수만큼 0입니다. // Numerator: whole number minus the non-repeating part. Denominator: a 9 per repeating digit then a 0 per non-repeating digit.
= 0.2777… = {27 − 2|90} = {25|90} = {5|18}
? {a|70} 가 유한소수가 되게 하는 가장 작은 자연수 a는? // Find the smallest positive integer a so that {a|70} terminates.
> 70 = 2 × 5 × 7
> 7을 없애야 하므로 a는 7의 배수, 가장 작은 값은 7 // The 7 must cancel, so a is a multiple of 7; the smallest is 7.
? 순환소수 0.135135135… 의 소수점 아래 50번째 숫자는? // What is the 50th decimal digit of 0.135135135…?
> 순환마디 135는 3개씩 반복됩니다. // The block 135 has length 3.
> 50 = 3 × 16 + 2
> 두 번째 숫자이므로 3 // The second digit of the block: 3
! 약분하지 않고 분모만 보기 → {6|15} = {2|5} 는 유한소수입니다. // Judging before reducing. {6|15} = {2|5} terminates.
! 0.2777… 을 {27|99} 로 바꾸기 → 순환마디는 7뿐입니다. // Turning 0.2777… into {27|99}. Only the 7 repeats.
o 0.999… = 1 이다. // 0.999… = 1.
x 모든 무한소수는 유리수이다. → π처럼 순환하지 않는 것도 있습니다. // Every infinite decimal is rational. → π never repeats.
o {7|12} 은 순환소수이다. // {7|12} is a repeating decimal.`;

  N.g2u2 = `
# 지수법칙 // Exponent laws
밑이 같을 때만 쓸 수 있습니다. 나눗셈에서 지수가 같으면 1, 뒤가 더 크면 분수가 됩니다. // They need equal bases. In division equal exponents give 1, and a larger second exponent gives a fraction.
= a^m × a^n = a^(m + n),  (a^m)^n = a^(mn)
= a^5 ÷ a^2 = a^3,  a^2 ÷ a^5 = {1|a^3}
= (ab)^n = a^n b^n
# 단항식의 곱셈과 나눗셈 // Multiplying and dividing monomials
계수는 계수끼리, 문자는 같은 문자끼리 계산합니다. 나눗셈은 분수로 쓰거나 역수를 곱합니다. // Work with coefficients and each letter separately. Write division as a fraction or multiply by the reciprocal.
= 12x^3 y ÷ 4x = 3x^2 y
# 다항식의 덧셈과 뺄셈 // Adding and subtracting polynomials
괄호를 풀고 동류항끼리 모읍니다. 여러 괄호가 겹치면 안쪽부터 풉니다. // Remove brackets and collect like terms. With nested brackets start inside.
# 단항식과 다항식 // Monomial times polynomial
전개는 분배법칙으로 하나씩 모두 곱하는 것입니다. 나눗셈도 각 항을 모두 나눕니다. // Expand by multiplying every term. When dividing, divide every term too.
= (6x^2 + 9x) ÷ 3x = 2x + 3
? 계산하세요: (2x^2)^3 ÷ 4x^4 // Simplify (2x^2)^3 ÷ 4x^4
> (2x^2)^3 = 8x^6
> 8x^6 ÷ 4x^4 = 2x^2
? 2^x = 32 일 때 x의 값은? // Find x if 2^x = 32.
> 32 = 2^5
> x = 5
? 계산하세요: 2x(3x - 1) - (x^2 - 4x) // Simplify 2x(3x - 1) - (x^2 - 4x)
> 6x^2 - 2x - x^2 + 4x
> 5x^2 + 2x
! a^2 × a^3 = a^6 으로 계산하기 → 지수는 더합니다. a^5 // Writing a^2 × a^3 = a^6. Add exponents: a^5.
! (3x)^2 = 3x^2 으로 쓰기 → 3도 제곱해서 9x^2 입니다. // Writing (3x)^2 = 3x^2. Square the 3 as well: 9x^2.
o (a^2)^4 = a^8 이다. // (a^2)^4 = a^8.
x a^3 + a^3 = a^6 이다. → 동류항의 덧셈이라 2a^3 입니다. // a^3 + a^3 = a^6. → Like terms add to 2a^3.
x a^4 ÷ a^4 = 0 이다. → 같은 수로 나누었으니 1입니다. // a^4 ÷ a^4 = 0. → Dividing equals gives 1.`;

  N.g2u3 = `
# 부등식과 해 // Inequalities and solutions
부등호로 크기 관계를 나타낸 식입니다. 참이 되게 하는 모든 값이 해입니다. // A statement using <, >, ≤ or ≥. Every value that makes it true is a solution.
= 이상 ≥,  이하 ≤,  초과 >,  미만 < // at least ≥,  at most ≤,  more than >,  less than <
# 부등식의 성질 // Properties
더하고 빼는 것, 양수를 곱하고 나누는 것은 방향을 바꾸지 않습니다. 음수를 곱하거나 나눌 때만 방향이 바뀝니다. // Adding, subtracting and multiplying or dividing by a positive keep the direction. Only a negative factor reverses it.
= 2 < 5 → -2 > -5
# 푸는 순서 // Solving steps
① 분수·소수·괄호 정리 ② 이항해서 ax > b 꼴 ③ a의 부호를 보고 나누기 // ① Clear fractions, decimals and brackets ② reach ax > b ③ divide, watching the sign of a.
# 수직선에 나타내기 // On a number line
≤, ≥ 는 그 수를 포함하므로 색칠한 점, <, > 는 포함하지 않으므로 빈 점으로 그립니다. // Use a filled dot for ≤ and ≥, an open dot for < and >.
# 활용 // Word problems
‘유리하다’는 비용이 더 적다는 뜻입니다. 사람 수나 개수는 자연수여야 하므로 마지막에 확인합니다. // “Better deal” means lower cost. People and items must be whole numbers, so check at the end.
? 부등식 5 - 2x ≥ 11 을 푸세요. // Solve 5 - 2x ≥ 11.
> -2x ≥ 6
> 음수로 나누어 방향을 바꿉니다: x ≤ -3 // Divide by a negative and flip: x ≤ -3
? 한 권에 900원인 공책이 다른 가게에서는 700원이고 왕복 교통비가 1800원입니다. 몇 권 이상 살 때 다른 가게가 유리할까요? // Notebooks cost 900 won here or 700 won elsewhere plus 1800 won travel. From how many is the other shop cheaper?
> 900x > 700x + 1800
> 200x > 1800 → x > 9
> 10권 이상 // 10 or more
! x > 9 의 답을 9권이라고 하기 → 9를 포함하지 않으므로 10권부터입니다. // Answering 9 for x > 9. It excludes 9, so 10.
! 이항만 했는데 부등호 바꾸기 → 이항할 때는 항의 부호만 바뀝니다. // Flipping the inequality when only moving a term. Only the term's sign changes.
o a < b 이면 a - 3 < b - 3 이다. // If a < b then a - 3 < b - 3.
x a < b 이면 -a < -b 이다. → 방향이 바뀌어 -a > -b 입니다. // If a < b then -a < -b. → It flips: -a > -b.
o x = 2 는 3x - 1 ≤ 5 의 해이다. // x = 2 satisfies 3x - 1 ≤ 5.`;

  N.g2u4 = `
# 미지수가 2개인 일차방정식 // Linear equations in two unknowns
해는 순서쌍 (x, y)이며 여러 개일 수 있습니다. 두 식을 동시에 만족시키는 것이 연립방정식의 해입니다. // Solutions are pairs (x, y), and there can be many. The system's solution fits both equations.
= x + y = 5 → (1, 4), (2, 3), (3, 2), …
# 대입법 // Substitution
한 식이 y = … 또는 x = … 꼴일 때 편리합니다. 괄호를 씌워 넣습니다. // Handy when one equation is already y = … or x = …. Substitute with brackets.
# 가감법 // Elimination
없애려는 문자의 계수의 절댓값을 같게 만든 뒤, 부호가 다르면 더하고 같으면 뺍니다. // Match the size of one coefficient, then add if the signs differ or subtract if they agree.
# 복잡한 연립방정식 // Messier systems
괄호는 풀고, 분수는 최소공배수를, 소수는 10의 거듭제곱을 곱해 정수로 만듭니다. // Expand brackets; multiply out fractions by the LCM and decimals by a power of 10.
# 해가 특별한 경우 // Special cases
두 식이 똑같아지면 해가 무수히 많고, 왼쪽만 같고 오른쪽이 다르면 해가 없습니다. // If the equations become identical there are infinitely many solutions. If only the left sides match, there are none.
= x + y = 2, 2x + 2y = 4 → ∞
= x + y = 2, 2x + 2y = 5 → ×
? 푸세요: y = 2x - 1, 3x + y = 9 // Solve y = 2x - 1, 3x + y = 9
> 3x + (2x - 1) = 9 → 5x = 10
> x = 2, y = 3
? 푸세요: 2x + 3y = 12, 5x - 2y = 11 // Solve 2x + 3y = 12, 5x - 2y = 11
> 첫 식에 2, 둘째 식에 3을 곱합니다: 4x + 6y = 24, 15x - 6y = 33 // Multiply by 2 and by 3: 4x + 6y = 24, 15x - 6y = 33
> 더하면 19x = 57 → x = 3 // Add: 19x = 57 → x = 3
> 2 × 3 + 3y = 12 → y = 2
! 식에 수를 곱할 때 오른쪽을 빠뜨리기 → 등호 양쪽의 모든 항에 곱합니다. // Forgetting the right side when multiplying. Multiply every term on both sides.
! x만 구하고 끝내기 → y까지 구하고 두 식에 모두 넣어 확인합니다. // Stopping at x. Find y and check in both equations.
o (3, 1)은 x + y = 4, x - y = 2 의 해이다. // (3, 1) solves x + y = 4, x - y = 2.
x 연립방정식의 해는 항상 하나이다. → 없거나 무수히 많을 수도 있습니다. // A system always has one solution. → It can have none or infinitely many.
o 두 직선의 교점의 좌표는 연립방정식의 해이다. // The intersection of the two lines is the solution.`;

  N.g2u5 = `
# 함수와 함숫값 // Functions and values
x의 값이 정해지면 y의 값이 오직 하나로 정해질 때 y는 x의 함수입니다. f(2)는 x = 2 일 때의 y의 값입니다. // y is a function of x when each x gives exactly one y. f(2) is the value of y at x = 2.
# 기울기 // Slope
x가 1만큼 커질 때 y가 변하는 양입니다. 기울기의 절댓값이 클수록 y축에 가깝고 가파릅니다. // How much y changes when x grows by 1. A larger absolute value means a steeper line.
= a = {y₂ − y₁|x₂ − x₁}
# x절편과 y절편 // Intercepts
x절편은 y = 0 일 때의 x의 값, y절편은 x = 0 일 때의 y의 값입니다. // The x-intercept is x when y = 0; the y-intercept is y when x = 0.
# 평행이동과 a, b의 부호 // Shifting and signs
y = ax + b 는 y = ax 를 y축 방향으로 b만큼 옮긴 것입니다. a는 방향을, b는 y축과 만나는 위치를 정합니다. // y = ax + b is y = ax moved up by b. a sets the direction; b sets where it crosses the y-axis.
# 직선의 식 구하기 // Finding the equation
두 점을 알면 기울기를 먼저 구한 뒤 한 점을 넣어 b를 구합니다. // From two points find the slope, then substitute one point to get b.
# 특별한 직선 // Special lines
직선 x = p 는 y축에 평행한 직선, y = q 는 x축에 평행한 직선입니다. // x = p is vertical and y = q is horizontal.
? 두 점 (1, 2), (3, 8)을 지나는 직선의 식은? // Find the line through (1, 2) and (3, 8).
> 기울기: (8 - 2) ÷ (3 - 1) = 3 // Slope: (8 - 2) ÷ (3 - 1) = 3
> y = 3x + b 에 (1, 2)를 넣으면 2 = 3 + b → b = -1 // Put (1, 2) in y = 3x + b: 2 = 3 + b → b = -1
> y = 3x - 1
? y = -2x + 6 과 x축, y축으로 둘러싸인 삼각형의 넓이는? // Find the area enclosed by y = -2x + 6 and the axes.
> x절편 3, y절편 6 // x-intercept 3, y-intercept 6
> {1|2} × 3 × 6 = 9
! 기울기를 (x의 증가량) ÷ (y의 증가량)으로 계산하기 → y가 분자입니다. // Dividing the change in x by the change in y. y goes on top.
! y = 3x - 1 의 y절편을 1이라고 하기 → 부호까지 포함해 -1 입니다. // Saying the y-intercept of y = 3x - 1 is 1. Keep the sign: -1.
o 기울기가 같고 y절편이 다르면 두 직선은 평행하다. // Equal slopes and different y-intercepts mean parallel lines.
x y = -x + 2 는 x가 커지면 y도 커진다. → 기울기가 음수라 작아집니다. // y rises with x in y = -x + 2. → The slope is negative, so it falls.
o y = 4 는 x축에 평행한 직선이다. // y = 4 is parallel to the x-axis.`;

  N.g2u6 = `
# 이등변삼각형 // Isosceles triangles
두 변이 같으면 두 밑각이 같고, 거꾸로 두 각이 같으면 이등변삼각형입니다. // Two equal sides give equal base angles, and two equal angles give an isosceles triangle.
= (밑각) = {180° − 꼭지각|2} // base angle = {180° − apex angle|2}
# 직각삼각형의 합동 // Congruent right triangles
빗변과 한 예각이 같으면 RHA 합동, 빗변과 다른 한 변이 같으면 RHS 합동입니다. // Hypotenuse and an acute angle: RHA. Hypotenuse and another side: RHS.
# 외심 // Circumcentre
세 변의 수직이등분선의 교점, 외접원의 중심입니다. 예각삼각형은 안쪽, 직각삼각형은 빗변의 중점, 둔각삼각형은 바깥에 있습니다. // Where the perpendicular bisectors meet; the centre of the outer circle. Inside for acute, the hypotenuse's midpoint for right, outside for obtuse triangles.
= OA = OB = OC
# 내심 // Incentre
세 내각의 이등분선의 교점, 내접원의 중심이며 항상 삼각형 안에 있습니다. // Where the angle bisectors meet; the centre of the inner circle, always inside.
= △ABC = {1|2} × r × (a + b + c)
# 평행사변형이 되는 조건 // Tests for a parallelogram
두 쌍의 대변이 평행 / 두 쌍의 대변이 같음 / 두 쌍의 대각이 같음 / 대각선이 서로 이등분 / 한 쌍의 대변이 평행하고 길이가 같음. 하나만 확인하면 됩니다. // Both pairs of sides parallel, both pairs of sides equal, both pairs of angles equal, diagonals bisecting each other, or one pair both parallel and equal. Any one is enough.
# 여러 가지 사각형 // The quadrilateral family
직사각형은 대각선의 길이가 같고, 마름모는 대각선이 수직입니다. 정사각형은 두 성질을 모두 가집니다. // Rectangles have equal diagonals, rhombuses have perpendicular ones, and squares have both.
? AB = AC 인 △ABC에서 ∠A = 50° 일 때 ∠C의 외각은? // In △ABC, AB = AC and ∠A = 50°. Find the exterior angle at C.
> 밑각: (180 - 50) ÷ 2 = 65 // Base angle: (180 - 50) ÷ 2 = 65
> 180 - 65 = 115
> 115°
? 세 변이 6, 8, 10인 직각삼각형의 내접원의 반지름은? // Find the inradius of a right triangle with sides 6, 8, 10.
> 넓이: {1|2} × 6 × 8 = 24 // Area: {1|2} × 6 × 8 = 24
> {1|2} × r × 24 = 24 → r = 2
! 외심과 내심의 공식 섞기 → 외심 O는 ∠BOC = 2∠A, 내심 I는 ∠BIC = 90° + {1|2}∠A 입니다. // Mixing the two formulas. Circumcentre O: ∠BOC = 2∠A. Incentre I: ∠BIC = 90° + {1|2}∠A.
! 내심에서 꼭짓점까지 거리가 같다고 하기 → 내심은 세 변까지의 거리가 같습니다. // Saying the incentre is equally far from the vertices. It is equally far from the sides.
o 직각삼각형의 외심은 빗변의 중점이다. // A right triangle's circumcentre is the midpoint of its hypotenuse.
x 대각선이 수직인 사각형은 모두 마름모이다. → 서로 이등분해야 합니다. // Every quadrilateral with perpendicular diagonals is a rhombus. → They must also bisect each other.
o 정사각형은 직사각형이면서 마름모이다. // A square is both a rectangle and a rhombus.`;

  N.g2u7 = `
# 닮은 도형 // Similar figures
대응하는 변의 비가 일정하고 대응하는 각이 같습니다. 기호 ∽ 를 쓰고 꼭짓점 순서를 맞춥니다. // Matching sides are in one ratio and matching angles are equal. Write ∽ with vertices in order.
= △ABC ∽ △DEF → AB : DE = BC : EF = CA : FD
# 삼각형의 닮음 조건 // Similarity tests
SSS는 세 변의 비, SAS는 두 변의 비와 끼인각, AA는 두 각이 같은 경우입니다. 문제에는 AA가 가장 자주 나옵니다. // SSS: three side ratios. SAS: two ratios and the included angle. AA: two equal angles, the most common.
# 직각삼각형 속의 닮음 // Similarity in a right triangle
직각인 꼭짓점 A에서 빗변 BC에 수선 AH를 그으면 닮은 삼각형이 세 개 생깁니다. // Dropping AH from the right angle A to hypotenuse BC makes three similar triangles.
= AB^2 = BH × BC,  AH^2 = BH × CH
# 평행선과 선분의 비 // Parallel lines and ratios
삼각형의 두 변의 중점을 이은 선분은 나머지 변과 평행하고 길이는 절반입니다. // The segment joining two midpoints is parallel to the third side and half as long.
= MN = {1|2}BC
# 무게중심 // Centroid
세 중선의 교점이며 중선을 2 : 1로 나눕니다. 세 중선은 삼각형을 넓이가 같은 6개로 나눕니다. // The medians meet at the centroid and are cut 2 : 1. They split the triangle into six equal areas.
# 길이, 넓이, 부피의 비 // Length, area, volume
= m : n,  m^2 : n^2,  m^3 : n^3
? △ABC ∽ △DEF 이고 AB = 6, DE = 9, BC = 8 일 때 EF는? // △ABC ∽ △DEF, AB = 6, DE = 9, BC = 8. Find EF.
> 닮음비 6 : 9 = 2 : 3 // Ratio 6 : 9 = 2 : 3
> EF = 8 × {3|2} = 12
? 닮은 두 컵의 높이의 비가 2 : 3 입니다. 작은 컵의 부피가 80 mL이면 큰 컵은? // Two similar cups have heights 2 : 3. The small one holds 80 mL. Find the large one.
> 부피의 비: 8 : 27 // Volume ratio: 8 : 27
> 80 × {27|8} = 270
> 270 mL
! 넓이의 비를 닮음비와 같다고 하기 → 넓이는 제곱, 부피는 세제곱입니다. // Using the length ratio for area. Square it for area, cube it for volume.
! AD : DB 와 DE : BC 를 같다고 하기 → DE ∥ BC 일 때 AD : AB = DE : BC 입니다. // Setting AD : DB = DE : BC. With DE ∥ BC it is AD : AB = DE : BC.
o 두 정삼각형은 항상 닮음이다. // Any two equilateral triangles are similar.
x 두 직사각형은 항상 닮음이다. → 가로와 세로의 비가 다를 수 있습니다. // Any two rectangles are similar. → Their proportions may differ.
o 합동인 두 도형의 닮음비는 1 : 1이다. // Congruent figures have ratio 1 : 1.`;

  N.g2u8 = `
# 피타고라스 정리 // The Pythagorean theorem
직각을 낀 두 변의 제곱의 합은 빗변의 제곱과 같습니다. 빗변은 직각의 맞은편에 있는 가장 긴 변입니다. // The squares of the two legs add up to the square of the hypotenuse, the longest side, opposite the right angle.
= a^2 + b^2 = c^2
# 자주 나오는 세 수 // Common triples
각각 2배, 3배 해도 성립합니다. // Multiples work too.
= 3, 4, 5 / 5, 12, 13 / 8, 15, 17 / 7, 24, 25
# 넓이로 보기 // As areas
세 변을 한 변으로 하는 정사각형을 그리면 작은 두 정사각형의 넓이의 합이 큰 정사각형의 넓이입니다. 반원을 그려도 성립합니다. // Squares drawn on the legs have the same total area as the square on the hypotenuse. It works for semicircles too.
# 삼각형의 종류 판별 // Classifying triangles
가장 긴 변의 제곱을 나머지 두 변의 제곱의 합과 비교합니다. // Compare the square of the longest side with the sum of the other two squares.
= 6^2 + 8^2 = 10^2
# 직각삼각형의 수선의 길이 // Height to the hypotenuse
넓이를 두 가지로 나타내면 두 변의 곱은 빗변과 높이의 곱과 같습니다. // Writing the area two ways gives leg × leg = hypotenuse × height.
= a × b = c × h
? 빗변이 17, 한 변이 8인 직각삼각형의 나머지 변은? // The hypotenuse is 17 and one leg is 8. Find the other leg.
> x^2 = 17^2 − 8^2
> 289 - 64 = 225
> x = 15
? 직각을 낀 두 변이 9, 12인 직각삼각형에서 빗변에 내린 수선의 길이는? // The legs are 9 and 12. Find the height to the hypotenuse.
> 빗변: 81 + 144 = 225 이므로 15 // Hypotenuse: 81 + 144 = 225, so 15
> 9 × 12 ÷ 15 = 7.2
! 빗변을 구할 때와 다른 변을 구할 때 구별하지 않기 → 빗변은 더하고, 다른 변은 뺍니다. // Not telling the cases apart. Add for the hypotenuse, subtract for a leg.
! 제곱을 구하고 멈추기 → x^2 = 25 이면 x = 5 입니다. // Stopping at the square. If x^2 = 25 then x = 5.
o 세 변이 9, 40, 41이면 직각삼각형이다. // Sides 9, 40, 41 make a right triangle.
x 세 변이 4, 5, 6이면 둔각삼각형이다. → 36 < 16 + 25 이므로 예각삼각형입니다. // Sides 4, 5, 6 are obtuse. → 36 < 16 + 25, so acute.
x 피타고라스 정리는 모든 삼각형에서 성립한다. → 직각삼각형에서만 성립합니다. // The theorem holds for every triangle. → Only for right triangles.`;

  N.g2u9 = `
# 합의 법칙과 곱의 법칙 // Adding and multiplying
동시에 일어나지 않는 ‘또는’은 더하고, 잇달아 일어나는 ‘그리고’는 곱합니다. // Add for “or” when both cannot happen; multiply for “and then”.
= 3 + 4 = 7,  3 × 4 = 12
# 줄 세우기 // Arranging in a row
n명을 한 줄로 세우는 방법은 n부터 1까지 곱합니다. 이웃해야 하는 사람은 한 묶음으로 생각하고, 묶음 안의 순서도 곱합니다. // To line up n people multiply n down to 1. Treat neighbours as one block and multiply by the orders inside it.
= 4 × 3 × 2 × 1 = 24
# 대표 뽑기 // Choosing representatives
회장과 부회장처럼 자격이 다르면 순서를 생각하고, 대표 2명처럼 자격이 같으면 2로 나눕니다. // Different roles: order matters. Same role for two people: divide by 2.
= n(n − 1),  {n(n − 1)|2}
# 확률의 성질 // Properties of probability
확률은 0 이상 1 이하입니다. 반드시 일어나면 1, 절대 일어나지 않으면 0입니다. // Probabilities lie from 0 to 1: certain is 1, impossible is 0.
= P(A가 일어나지 않음) = 1 − P(A) // P(not A) = 1 − P(A)
# 연속하여 뽑기 // Drawing twice
꺼낸 것을 다시 넣으면 두 번째 확률이 그대로이고, 넣지 않으면 전체 개수가 하나 줄어듭니다. // If you put it back the second probability stays the same. If not, the total drops by one.
? 5명 중 회장 1명, 부회장 1명을 뽑는 경우의 수와 대표 2명을 뽑는 경우의 수는? // From 5 people, count ways to pick a president and a vice-president, and ways to pick 2 representatives.
> 5 × 4 = 20
> 5 × 4 ÷ 2 = 10
? 빨간 공 3개, 파란 공 2개에서 꺼낸 것을 넣지 않고 두 번 뽑을 때 모두 빨간 공일 확률은? // From 3 red and 2 blue balls draw two without replacement. Find P(both red).
> {3|5} × {2|4} = {3|10}
? 동전 3개를 던질 때 적어도 하나가 앞면일 확률은? // Toss 3 coins. Find P(at least one head).
> 모두 뒷면: {1|2} × {1|2} × {1|2} = {1|8} // All tails: {1|2} × {1|2} × {1|2} = {1|8}
> 1 - {1|8} = {7|8}
! 주사위 두 개에서 (1, 2)와 (2, 1)을 하나로 세기 → 서로 다른 두 경우입니다. // Counting (1, 2) and (2, 1) as one outcome. They are different.
! 0으로 시작하는 두 자리 수 세기 → 십의 자리에는 0이 올 수 없습니다. // Counting two-digit numbers that begin with 0. The tens digit cannot be 0.
o 어떤 사건이 일어날 확률은 1보다 클 수 없다. // A probability can never exceed 1.
x 앞면이 세 번 나왔으니 다음은 뒷면이 나올 확률이 더 크다. → 항상 {1|2} 입니다. // After three heads, tails is more likely. → It is always {1|2}.
o 두 주사위를 던질 때 모든 경우는 36가지이다. // Two dice give 36 outcomes.`;
})(typeof window !== 'undefined' ? window : globalThis);
