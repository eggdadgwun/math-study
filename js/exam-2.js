/* 시험 전용 문제 (중3, 고1 단원). 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT || []).concat(`
@g3u1
A 간단히 하세요:  {6|√(3)} + √(27) − √(12) // Simplify:  {6|√(3)} + √(27) − √(12)
+ {6|√(3)} = 2√(3)
+ √(27) = 3√(3),  √(12) = 2√(3)
+ 2√(3) + 3√(3) − 2√(3) = 3√(3)
A 넓이가 12 m²와 27 m²인 정사각형 밭이 한 줄로 나란히 붙어 있습니다. 두 밭의 한 변의 길이의 합을 간단히 나타내고, √(3) ≈ 1.73 을 써서 어림하세요. // Two square gardens with areas 12 m² and 27 m² sit side by side. Write the total of their side lengths in simplest form, then estimate it using √(3) ≈ 1.73.
+ √(12) = 2√(3),  √(27) = 3√(3)
+ 2√(3) + 3√(3) = 5√(3) (m)
+ 5 × 1.73 = 8.65 (m)
T 3 + √(5) 의 정수 부분을 a, 소수 부분을 b라 합니다. a와 b를 구하고 b(b + 4)의 값을 구하세요. // Let a be the whole-number part of 3 + √(5) and b the fractional part. Find a and b, then the value of b(b + 4).
+ 2 < √(5) < 3 이므로 5 < 3 + √(5) < 6 // 2 < √(5) < 3, so 5 < 3 + √(5) < 6
+ a = 5
+ b = 3 + √(5) − 5 = √(5) − 2
+ b(b + 4) = (√(5) − 2)(√(5) + 2) = 5 − 4 = 1
@g3u2
A 2x^3 − 18x 를 끝까지 인수분해하고, x = 5 일 때의 값을 구하세요. // Factor 2x^3 − 18x completely, then use the factors to evaluate it at x = 5.
+ 2x(x^2 − 9)
+ 2x(x + 3)(x − 3)
+ 2 × 5 × 8 × 2 = 160
A 직사각형의 넓이는 6x^2 + 11x − 10 이고 세로는 3x − 2 입니다. 가로와 둘레를 식으로 나타내세요. // A rectangle has area 6x^2 + 11x − 10 and height 3x − 2. Write expressions for its width and its perimeter.
+ 6x^2 + 11x − 10 = (3x − 2)(2x + 5)
+ 가로 = 2x + 5 // Width = 2x + 5
+ 둘레 = 2(3x − 2 + 2x + 5) = 10x + 6 // Perimeter = 2(3x − 2 + 2x + 5) = 10x + 6
T x + y = 7, xy = 10 입니다. x와 y를 따로 구하지 않고 x^2 + y^2 과 x^2 − y^2 의 값을 구하세요. // Given x + y = 7 and xy = 10, find x^2 + y^2 and x^2 − y^2 without finding x and y first.
+ x^2 + y^2 = (x + y)^2 − 2xy = 49 − 20 = 29
+ (x − y)^2 = (x + y)^2 − 4xy = 49 − 40 = 9
+ x − y = ±3
+ x^2 − y^2 = (x + y)(x − y) = ±21
@g3u3
A 이차방정식 2x^2 − 5x − 1 = 0 을 근의 공식으로 푸세요. 답은 정확한 값으로 쓰세요. // Solve 2x^2 − 5x − 1 = 0 with the quadratic formula. Give exact answers.
+ a = 2, b = −5, c = −1
+ b^2 − 4ac = 25 + 8 = 33
+ x = {5 ± √(33)|4}
A 가로 12 m, 세로 8 m인 꽃밭 둘레에 폭이 일정한 길을 냈더니 꽃밭과 길을 합한 넓이가 140 m²가 되었습니다. 길의 폭을 구하세요. // A 12 m by 8 m garden is surrounded by a path of even width. The garden and path together cover 140 m². Find the width of the path.
+ 폭을 x m라 하면 (12 + 2x)(8 + 2x) = 140 // Let the width be x m: (12 + 2x)(8 + 2x) = 140
+ x^2 + 10x − 11 = 0
+ (x − 1)(x + 11) = 0
+ x > 0 이므로 x = 1 (m) // x > 0, so x = 1 (m)
T 입장권이 10달러일 때 200장이 팔립니다. 값을 1달러 올릴 때마다 10장씩 덜 팔립니다. 수입이 2240달러가 되는 값을 모두 구하고, 관객이 더 많은 쪽을 고르세요. // At $10 a ticket, 200 tickets are sold. Each $1 increase loses 10 sales. Find every price that brings in $2240, and choose the one with the larger audience.
+ x달러 올리면 (10 + x)(200 − 10x) = 2240 // With an increase of x dollars: (10 + x)(200 − 10x) = 2240
+ x^2 − 10x + 24 = 0
+ (x − 4)(x − 6) = 0, x = 4 또는 6 // (x − 4)(x − 6) = 0, so x = 4 or 6
+ 14달러이면 160장, 16달러이면 140장이므로 14달러 // $14 sells 160 and $16 sells 140, so choose $14
@g3u4
A y = −2x^2 + 8x − 3 을 완전제곱식을 써서 꼭짓점이 보이는 꼴로 바꾸고, 꼭짓점과 최댓값을 구하세요. // Complete the square to write y = −2x^2 + 8x − 3 in vertex form. State the vertex and the maximum value.
+ y = −2(x^2 − 4x) − 3
+ y = −2(x − 2)^2 + 5
+ 꼭짓점 (2, 5), 최댓값 5 // Vertex (2, 5), maximum value 5
A 찬 공의 t초 뒤 높이는 h = −5t^2 + 20t + 1 (m) 입니다. 가장 높을 때의 시각과 높이, 3초 뒤의 높이를 구하세요. // A kicked ball has height h = −5t^2 + 20t + 1 metres after t seconds. Find when it is highest, that height, and its height after 3 seconds.
+ h = −5(t − 2)^2 + 21
+ 2초일 때 21 m로 가장 높다 // Highest at 2 seconds, 21 m
+ t = 3: −45 + 60 + 1 = 16 (m)
T 곧은 벽을 한 변으로 하고 나머지 세 변에 울타리 40 m를 둘러 직사각형 마당을 만듭니다. 넓이가 가장 큰 마당의 크기와 넓이를 구하세요. // A rectangular yard uses a straight wall for one side and 40 m of fence for the other three. Find the dimensions and area of the largest possible yard.
+ 벽에 수직인 변을 x라 하면 다른 변은 40 − 2x // Let x be each side perpendicular to the wall; the other side is 40 − 2x
+ A = x(40 − 2x) = −2x^2 + 40x
+ A = −2(x − 10)^2 + 200
+ 10 m × 20 m 일 때 가장 넓고 200 m² // Largest at 10 m by 20 m, with area 200 m²
@g3u5
A 건물에서 50 m 떨어진 곳에서 꼭대기를 올려다본 각이 32°입니다. 눈높이는 1.5 m입니다. tan 32° = 0.62 를 써서 건물의 높이를 구하세요. // From 50 m away, the angle of elevation to the top of a building is 32°. Your eyes are 1.5 m above the ground. Find the height of the building, using tan 32° = 0.62.
~ rt; 50; h; ; 32°
+ tan 32° = {h|50}
+ h = 50 × 0.62 = 31 (m)
+ 눈높이를 더해 31 + 1.5 = 32.5 (m) // Add eye height: 31 + 1.5 = 32.5 (m)
A △ABC에서 AB = 8 cm, AC = 10 cm, ∠A = 60°입니다. 넓이와 BC의 길이를 구하세요. // In △ABC, AB = 8 cm, AC = 10 cm and ∠A = 60°. Find the area and the length of BC.
+ B에서 AC에 내린 높이 = 8 × {√(3)|2} = 4√(3) // Height from B to AC = 8 × {√(3)|2} = 4√(3)
+ 넓이 = {1|2} × 10 × 4√(3) = 20√(3) (cm²) // Area = {1|2} × 10 × 4√(3) = 20√(3) (cm²)
+ 수선의 발에서 C까지 10 − 8 × {1|2} = 6 // From the foot to C: 10 − 8 × {1|2} = 6
+ BC = √(48 + 36) = √(84) = 2√(21) (cm)
T 100 m 떨어진 해안의 두 지점 A, B에서 바다에 있는 배 S를 보았습니다. ∠SAB = 45°, ∠SBA = 30°입니다. 배와 해안 사이의 가장 짧은 거리를 정확한 값으로 구하세요. // From points A and B, 100 m apart on a straight shore, a boat S is seen with ∠SAB = 45° and ∠SBA = 30°. Find the exact shortest distance from the boat to the shore.
+ 배에서 해안에 내린 수선의 길이를 h라 한다 // Let h be the perpendicular distance from the boat to the shore
+ A에서 수선의 발까지 h, B에서 수선의 발까지 √(3) h // The foot is h from A and √(3) h from B
+ h + √(3) h = 100
+ h = {100|1 + √(3)} = 50(√(3) − 1) (m)
@g3u6
A 반지름이 10 cm인 원에서 길이가 16 cm인 현이 있습니다. 원의 중심에서 현까지의 거리를 구하세요. // A circle of radius 10 cm has a chord 16 cm long. Find the distance from the centre to the chord.
~ ci; ch; 10; d; 8
+ 중심에서 내린 수선은 현을 이등분한다: 16 ÷ 2 = 8 // The perpendicular from the centre bisects the chord: 16 ÷ 2 = 8
+ d^2 = 10^2 − 8^2 = 36
+ d = 6 (cm)
A 원 O에 내접하는 사각형 ABCD에서 ∠A = 85°, ∠B = 70°입니다. ∠C와 ∠D, 그리고 ∠A가 바라보는 호 BCD의 중심각을 구하세요. // Quadrilateral ABCD is inscribed in circle O with ∠A = 85° and ∠B = 70°. Find ∠C, ∠D and the central angle of arc BCD, which ∠A faces.
+ ∠C = 180° − 85° = 95°
+ ∠D = 180° − 70° = 110°
+ 중심각 = 2 × 85° = 170° // Central angle = 2 × 85° = 170°
T △ABC에 원이 내접하고 AB = 9, BC = 10, CA = 7 입니다. 원이 AB, BC, CA에 접하는 점을 각각 D, E, F라 할 때 AD, BE, CF의 길이를 구하세요. // A circle is inscribed in △ABC with AB = 9, BC = 10 and CA = 7. It touches AB, BC and CA at D, E and F. Find AD, BE and CF.
+ 한 점에서 그은 두 접선의 길이는 같다. AD = AF = x // Two tangents from a point are equal: let AD = AF = x
+ BE = 9 − x,  CE = 7 − x
+ (9 − x) + (7 − x) = 10, x = 3
+ AD = 3, BE = 6, CF = 4
@g3u7
A 자료 4, 6, 8, 10, 12 의 평균, 분산, 표준편차를 구하세요. // Find the mean, variance and standard deviation of 4, 6, 8, 10, 12.
+ 평균 = 40 ÷ 5 = 8 // Mean = 40 ÷ 5 = 8
+ 편차의 제곱의 합 = 16 + 4 + 0 + 4 + 16 = 40 // Sum of squared deviations = 16 + 4 + 0 + 4 + 16 = 40
+ 분산 = 40 ÷ 5 = 8 // Variance = 40 ÷ 5 = 8
+ 표준편차 = √(8) = 2√(2) // Standard deviation = √(8) = 2√(2)
A 자료 3, 5, 6, 8, 9, 11, 12, 15, 20 의 중앙값, 제1사분위수, 제3사분위수, 사분위범위를 구하세요. // For the data 3, 5, 6, 8, 9, 11, 12, 15, 20, find the median, Q1, Q3 and the interquartile range.
+ 중앙값 = 9 // Median = 9
+ Q1 = {5 + 6|2} = 5.5,  Q3 = {12 + 15|2} = 13.5
+ 사분위범위 = 13.5 − 5.5 = 8 // Interquartile range = 13.5 − 5.5 = 8
T 가 반 20명의 평균은 70점, 분산은 36입니다. 나 반 30명의 평균은 70점, 분산은 16입니다. 두 반을 합한 50명의 평균과 표준편차를 구하세요. // Class A has 20 students with mean 70 and variance 36. Class B has 30 students with mean 70 and variance 16. Find the mean and standard deviation of all 50 students.
+ 두 평균이 같으므로 전체 평균도 70점 // Both means are 70, so the overall mean is 70
+ 편차의 제곱의 합: 20 × 36 = 720,  30 × 16 = 480 // Squared deviations: 20 × 36 = 720 and 30 × 16 = 480
+ 분산 = {720 + 480|50} = 24 // Variance = {720 + 480|50} = 24
+ 표준편차 = √(24) = 2√(6) ≈ 4.9 // Standard deviation = √(24) = 2√(6) ≈ 4.9
@h1u1
A 다항식 f(x) = x^3 − 2x^2 + 3x + k 가 x − 2 로 나누어떨어집니다. k를 구하고 f(x)를 인수분해하세요. // The polynomial f(x) = x^3 − 2x^2 + 3x + k is divisible by x − 2. Find k and factor f(x).
+ 인수정리: f(2) = 0 // Factor theorem: f(2) = 0
+ 8 − 8 + 6 + k = 0, k = −6
+ f(x) = (x − 2)(x^2 + 3)
A x^3 − 7x + 6 을 완전히 인수분해하세요. // Factor x^3 − 7x + 6 completely.
+ f(1) = 1 − 7 + 6 = 0 이므로 x − 1 이 인수 // f(1) = 1 − 7 + 6 = 0, so x − 1 is a factor
+ (x − 1)(x^2 + x − 6)
+ (x − 1)(x + 3)(x − 2)
T 다항식 f(x)를 x − 1 로 나누면 나머지가 3, x + 2 로 나누면 나머지가 −3 입니다. f(x)를 (x − 1)(x + 2) 로 나눈 나머지를 구하세요. // Dividing f(x) by x − 1 leaves 3, and dividing by x + 2 leaves −3. Find the remainder when f(x) is divided by (x − 1)(x + 2).
+ 나머지를 ax + b 로 놓는다 (이차식으로 나누므로 일차 이하) // Let the remainder be ax + b, since the divisor has degree 2
+ f(1) = a + b = 3
+ f(−2) = −2a + b = −3
+ a = 2, b = 1 이므로 나머지는 2x + 1 // a = 2, b = 1, so the remainder is 2x + 1
@h1u2
A {3 + i|1 − 2i} 를 a + bi 꼴로 나타내세요. // Write {3 + i|1 − 2i} in the form a + bi.
+ 분모와 분자에 켤레복소수 1 + 2i 를 곱한다 // Multiply top and bottom by the conjugate 1 + 2i
+ 분자: (3 + i)(1 + 2i) = 1 + 7i // Numerator: (3 + i)(1 + 2i) = 1 + 7i
+ 분모: 1 + 4 = 5 이므로 {1|5} + {7|5}i // Denominator: 1 + 4 = 5, giving {1|5} + {7|5}i
A 이차방정식 x^2 − 4x + 1 = 0 의 두 근을 α, β라 합니다. 근을 구하지 않고 α^2 + β^2 과 {1|α} + {1|β} 의 값을 구하세요. // Let α and β be the roots of x^2 − 4x + 1 = 0. Without solving, find α^2 + β^2 and {1|α} + {1|β}.
+ α + β = 4, αβ = 1
+ α^2 + β^2 = 4^2 − 2 × 1 = 14
+ {1|α} + {1|β} = {α + β|αβ} = 4
T 모든 실수 x에 대하여 x^2 + 2kx + k + 6 > 0 이 되는 실수 k의 값의 범위를 구하세요. // Find all real k for which x^2 + 2kx + k + 6 > 0 for every real x.
+ 아래로 볼록하므로 x축과 만나지 않아야 한다 // The parabola opens up, so it must not touch the x-axis
+ D = (2k)^2 − 4(k + 6) = 4(k^2 − k − 6) < 0
+ (k − 3)(k + 2) < 0
+ −2 < k < 3
@h1u3
A 여학생 5명과 남학생 4명 가운데 여학생 2명, 남학생 2명을 대표로 뽑는 경우의 수를 구하세요. // From 5 girls and 4 boys, 2 girls and 2 boys are chosen as representatives. In how many ways?
+ 여학생: 5C2 = 10 // Girls: 5C2 = 10
+ 남학생: 4C2 = 6 // Boys: 4C2 = 6
+ 10 × 6 = 60 (가지) // 10 × 6 = 60 ways
A 6명이 한 줄로 서는데 A와 B는 이웃해야 합니다. 경우의 수를 구하세요. // Six people line up so that A and B stand next to each other. In how many ways?
+ A와 B를 한 묶음으로 보면 5명의 줄 세우기 // Treat A and B as one block: 5 items to arrange
+ 5! = 120
+ 묶음 안에서 2가지이므로 120 × 2 = 240 (가지) // 2 orders inside the block: 120 × 2 = 240 ways
T 교사 5명과 학생 6명 가운데 위원 4명을 뽑습니다. 교사가 적어도 1명 들어가는 경우의 수를 두 가지 방법으로 구해 답이 같은지 확인하세요. // A committee of 4 is chosen from 5 teachers and 6 students. Count the ways with at least one teacher in two different ways, and check that they agree.
+ 전체: 11C4 = 330 // All committees: 11C4 = 330
+ 교사가 없는 경우: 6C4 = 15 // No teachers: 6C4 = 15
+ 330 − 15 = 315
+ 교사 수로 나누면 5 × 20 + 10 × 15 + 10 × 6 + 5 × 1 = 315 // By number of teachers: 5 × 20 + 10 × 15 + 10 × 6 + 5 × 1 = 315
@h1u4
A A = ⟦2,1;0,3⟧, B = ⟦1,−1;2,4⟧ 일 때 AB와 BA를 구하고 서로 같은지 답하세요. // For A = ⟦2,1;0,3⟧ and B = ⟦1,−1;2,4⟧, find AB and BA. Are they equal?
+ AB = ⟦4,2;6,12⟧
+ BA = ⟦2,−2;4,14⟧
+ AB ≠ BA 이므로 행렬의 곱셈은 순서를 바꿀 수 없다 // AB ≠ BA, so the order of multiplication matters
A 가 가게는 머핀 3개와 쿠키 2개, 나 가게는 머핀 1개와 쿠키 4개를 한 상자에 담습니다. 머핀은 5달러, 쿠키는 8달러입니다. 행렬의 곱으로 두 상자의 값을 구하세요. // Shop A packs 3 muffins and 2 cookie bags in a box, and shop B packs 1 muffin and 4 cookie bags. A muffin costs $5 and a cookie bag $8. Use a matrix product to find the price of each box.
+ ⟦3,2;1,4⟧ ⟦5;8⟧
+ 3 × 5 + 2 × 8 = 31
+ 1 × 5 + 4 × 8 = 37 이므로 가 31달러, 나 37달러 // 1 × 5 + 4 × 8 = 37, so box A is $31 and box B is $37
T A = ⟦1,1;0,1⟧ 입니다. A^2, A^3 을 구해 A^n 을 추측하고, A^50 의 모든 성분의 합을 구하세요. // Let A = ⟦1,1;0,1⟧. Find A^2 and A^3, predict A^n, then find the sum of all entries of A^50.
+ A^2 = ⟦1,2;0,1⟧
+ A^3 = ⟦1,3;0,1⟧
+ 곱할 때마다 오른쪽 위가 1씩 커진다: A^n = ⟦1,n;0,1⟧ // Each multiplication adds 1 to the top right: A^n = ⟦1,n;0,1⟧
+ A^50 = ⟦1,50;0,1⟧, 합은 1 + 50 + 0 + 1 = 52 // A^50 = ⟦1,50;0,1⟧, and the sum is 1 + 50 + 0 + 1 = 52
@h1u5
A 점 (1, 5)를 지나고 직선 y = 2x − 1 에 수직인 직선의 식을 구하고, 원점에서 이 직선까지의 거리를 구하세요. // Find the equation of the line through (1, 5) perpendicular to y = 2x − 1, and its distance from the origin.
+ 수직인 기울기는 −{1|2} // The perpendicular slope is −{1|2}
+ y − 5 = −{1|2}(x − 1), 즉 x + 2y − 11 = 0 // y − 5 = −{1|2}(x − 1), that is x + 2y − 11 = 0
+ 거리 = {11|√(1 + 4)} = {11|√(5)} // Distance = {11|√(1 + 4)} = {11|√(5)}
A 원 x^2 + y^2 − 6x + 4y − 12 = 0 의 중심과 반지름을 구하고, 점 (3, 3)이 원 위에 있는지 확인하세요. // Find the centre and radius of the circle x^2 + y^2 − 6x + 4y − 12 = 0, and decide whether (3, 3) lies on it.
+ (x − 3)^2 + (y + 2)^2 = 25
+ 중심 (3, −2), 반지름 5 // Centre (3, −2), radius 5
+ (3 − 3)^2 + (3 + 2)^2 = 25 이므로 원 위에 있다 // (3 − 3)^2 + (3 + 2)^2 = 25, so it is on the circle
T 원 x^2 + y^2 = 5 에 접하고 기울기가 2인 직선의 식을 모두 구하세요. // Find the equations of all lines with slope 2 that are tangent to the circle x^2 + y^2 = 5.
+ y = 2x + k, 즉 2x − y + k = 0 으로 놓는다 // Let the line be y = 2x + k, that is 2x − y + k = 0
+ 중심에서 직선까지의 거리 = 반지름 // Distance from the centre = radius
+ {∣k∣|√(5)} = √(5), k = ±5
+ y = 2x + 5, y = 2x − 5
@h1u6
A 학생 40명 가운데 스케이트를 타는 학생은 22명, 하키를 하는 학생은 18명, 둘 다 하는 학생은 7명입니다. 둘 다 하지 않는 학생과 하나만 하는 학생의 수를 구하세요. // Of 40 students, 22 skate, 18 play hockey and 7 do both. How many do neither, and how many do exactly one?
+ 적어도 하나: 22 + 18 − 7 = 33 // At least one: 22 + 18 − 7 = 33
+ 둘 다 안 함: 40 − 33 = 7 (명) // Neither: 40 − 33 = 7 students
+ 하나만: 33 − 7 = 26 (명) // Exactly one: 33 − 7 = 26 students
A 명제 "x > 2 이면 x^2 > 4 이다"의 역과 대우를 쓰고, 각각 참인지 거짓인지 까닭과 함께 답하세요. // For “If x > 2, then x^2 > 4”, write the converse and the contrapositive. Decide whether each is true, with a reason.
+ 역: x^2 > 4 이면 x > 2 이다 // Converse: if x^2 > 4, then x > 2
+ 거짓. 반례 x = −3 // False: x = −3 is a counterexample
+ 대우: x^2 ≤ 4 이면 x ≤ 2 이다. 원래 명제가 참이므로 참 // Contrapositive: if x^2 ≤ 4, then x ≤ 2. True, because the original is true
T x > 0, y > 0 일 때 (x + {4|y})(y + {1|x}) 의 최솟값과 그때의 xy의 값을 구하세요. // For x > 0 and y > 0, find the minimum of (x + {4|y})(y + {1|x}) and the value of xy where it occurs.
+ 전개: xy + 1 + 4 + {4|xy} // Expand: xy + 1 + 4 + {4|xy}
+ 산술·기하평균: xy + {4|xy} ≥ 2√(4) = 4 // Arithmetic–geometric means: xy + {4|xy} ≥ 2√(4) = 4
+ 최솟값 5 + 4 = 9 // Minimum 5 + 4 = 9
+ xy = {4|xy} 일 때이므로 xy = 2 // Equality needs xy = {4|xy}, so xy = 2
@h1u7
A f(x) = 2x − 3, g(x) = x^2 + 1 일 때 (g∘f)(x) 와 f^(−1)(x) 를 구하고, f^(−1)(5) 의 값을 구하세요. // For f(x) = 2x − 3 and g(x) = x^2 + 1, find (g∘f)(x) and f^(−1)(x), then evaluate f^(−1)(5).
+ (g∘f)(x) = (2x − 3)^2 + 1 = 4x^2 − 12x + 10
+ f^(−1)(x) = {x + 3|2}
+ f^(−1)(5) = {5 + 3|2} = 4
A 함수 y = {2x + 1|x − 1} 의 두 점근선과 x절편, y절편을 구하세요. // For y = {2x + 1|x − 1}, find both asymptotes, the x-intercept and the y-intercept.
+ y = {3|x − 1} + 2
+ 점근선 x = 1, y = 2 // Asymptotes x = 1 and y = 2
+ x절편 −{1|2}, y절편 −1 // x-intercept −{1|2}, y-intercept −1
T 방정식 √(x + 3) = x − 3 을 풀고, 나온 값이 모두 해인지 확인하세요. // Solve √(x + 3) = x − 3 and check whether every value you find is a solution.
+ 양변을 제곱: x + 3 = x^2 − 6x + 9 // Square both sides: x + 3 = x^2 − 6x + 9
+ x^2 − 7x + 6 = 0, x = 1 또는 6 // x^2 − 7x + 6 = 0, so x = 1 or 6
+ x = 1: 왼쪽 2, 오른쪽 −2 이므로 해가 아니다 // x = 1: left side 2, right side −2, so it is rejected
+ x = 6: 3 = 3 이므로 해는 x = 6 // x = 6: 3 = 3, so the solution is x = 6
`);
