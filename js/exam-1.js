/* 시험 전용 문제 (중1, 중2 단원). 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT || []).concat(`
@g1u1
A 버스 정류장에 6번 버스는 12분마다, 11번 버스는 18분마다 옵니다. 오전 8시에 두 버스가 함께 왔다면, 다음에 함께 오는 시각을 구하세요. // At a bus stop, Route 6 comes every 12 minutes and Route 11 every 18 minutes. Both arrive at 8:00 a.m. When will they next arrive together?
+ 12 = 2^2 × 3,  18 = 2 × 3^2
+ 최소공배수 = 2^2 × 3^2 = 36 // LCM = 2^2 × 3^2 = 36
+ 36분 뒤인 오전 8시 36분 // 36 minutes later, at 8:36 a.m.
A 공책 84권과 연필 126자루를 남김없이 똑같이 나누어 선물 꾸러미를 가장 많이 만들려고 합니다. 꾸러미의 수와 한 꾸러미에 들어갈 공책, 연필의 수를 구하세요. // You have 84 notebooks and 126 pencils. You make as many identical gift bags as possible with nothing left over. How many bags are there, and what is in each bag?
+ 84 = 2^2 × 3 × 7,  126 = 2 × 3^2 × 7
+ 최대공약수 = 2 × 3 × 7 = 42, 꾸러미 42개 // GCF = 2 × 3 × 7 = 42, so 42 bags
+ 공책 84 ÷ 42 = 2권, 연필 126 ÷ 42 = 3자루 // 84 ÷ 42 = 2 notebooks and 126 ÷ 42 = 3 pencils in each
T 360 × n 이 어떤 자연수의 제곱이 되게 하는 가장 작은 자연수 n을 구하고, 그때 어떤 수의 제곱이 되는지 쓰세요. 까닭도 밝히세요. // Find the smallest natural number n so that 360 × n is a perfect square, and say which number it is the square of. Justify your answer.
+ 360 = 2^3 × 3^2 × 5
+ 제곱수는 소인수의 지수가 모두 짝수이다 // In a perfect square every prime has an even exponent
+ 홀수 지수인 2와 5를 하나씩 더 곱한다. n = 2 × 5 = 10 // 2 and 5 have odd exponents, so multiply by one more of each: n = 2 × 5 = 10
+ 360 × 10 = 3600 = 60^2 이므로 60의 제곱 // 360 × 10 = 3600 = 60^2, the square of 60
@g1u2
A 어느 날 아침 기온은 −18°C였습니다. 낮까지 11°C 올랐다가 밤까지 15°C 내려갔습니다. 밤 기온을 구하고, 낮 기온은 밤 기온보다 몇 °C 높은지 구하세요. // One morning it is −18°C. The temperature rises 11°C by noon, then falls 15°C by night. Find the night temperature and how much warmer noon was than night.
+ 낮 기온: −18 + 11 = −7 (°C) // Noon: −18 + 11 = −7 (°C)
+ 밤 기온: −7 − 15 = −22 (°C) // Night: −7 − 15 = −22 (°C)
+ 차: −7 − (−22) = 15 (°C) // Difference: −7 − (−22) = 15 (°C)
A 계산 과정을 보이며 구하세요:  (−2)^3 ÷ 4 − {3|2} × (−6) // Evaluate, showing each step:  (−2)^3 ÷ 4 − {3|2} × (−6)
+ (−2)^3 = −8
+ −8 ÷ 4 = −2
+ {3|2} × (−6) = −9
+ −2 − (−9) = 7
T 20문제짜리 퀴즈에서 맞히면 5점을 얻고 틀리면 3점을 잃습니다. 모든 문제에 답한 학생이 52점을 받았습니다. 몇 문제를 맞혔는지 구하고, 답이 맞는지 확인하세요. // A 20-question quiz gives 5 points for each right answer and takes away 3 for each wrong one. A student answers every question and scores 52. How many were right? Check your answer.
+ 모두 맞히면 20 × 5 = 100점 // All right would score 20 × 5 = 100
+ 한 문제를 틀리면 5 + 3 = 8점이 줄어든다 // Each wrong answer lowers the score by 5 + 3 = 8
+ (100 − 52) ÷ 8 = 6문제를 틀렸고 14문제를 맞혔다 // (100 − 52) ÷ 8 = 6 wrong, so 14 right
+ 확인: 14 × 5 − 6 × 3 = 52 // Check: 14 × 5 − 6 × 3 = 52
@g1u3
A 스케이트장을 빌리는 값은 기본 120달러에 한 사람당 8달러입니다. n명이 빌릴 때의 값을 식으로 쓰고, 25명일 때의 값을 구하세요. // Renting a rink costs $120 plus $8 per skater. Write an expression for the cost with n skaters, then find the cost for 25 skaters.
+ 120 + 8n (달러) // 120 + 8n (dollars)
+ n = 25 를 넣는다: 120 + 8 × 25 // Substitute n = 25: 120 + 8 × 25
+ 120 + 8 × 25 = 320 (달러) // 120 + 8 × 25 = 320 (dollars)
A 2(3x − 5) − 3(x − 4) 를 간단히 하고, x = −2 일 때의 값을 구하세요. // Simplify 2(3x − 5) − 3(x − 4), then evaluate it when x = −2.
+ 6x − 10 − 3x + 12
+ 3x + 2
+ 3 × (−2) + 2 = −4
T 이쑤시개로 정사각형을 옆으로 이어 붙입니다. 정사각형이 1개, 2개, 3개이면 이쑤시개는 4개, 7개, 10개입니다. 정사각형이 n개일 때의 식을 만들고, 이쑤시개 100개로 몇 개까지 만들 수 있는지 구하세요. // Squares are joined in a row with toothpicks. 1, 2 and 3 squares need 4, 7 and 10 toothpicks. Write an expression for n squares, and find how many squares 100 toothpicks can make.
+ 정사각형이 하나 늘 때마다 이쑤시개가 3개 는다 // Each extra square needs 3 more toothpicks
+ 4 + 3(n − 1) = 3n + 1
+ 3n + 1 = 100
+ 3n = 99, n = 33 (개) // 3n = 99, so n = 33 squares
@g1u4
A 방정식 5(x − 2) = 3x + 8 을 풀고 검산하세요. // Solve 5(x − 2) = 3x + 8 and check your solution.
+ 5x − 10 = 3x + 8
+ 2x = 18
+ x = 9
+ 검산: 5 × 7 = 35, 3 × 9 + 8 = 35 // Check: 5 × 7 = 35 and 3 × 9 + 8 = 35
A 요금제 가는 한 달 30달러에 1 GB마다 5달러, 요금제 나는 한 달 45달러에 1 GB마다 2달러입니다. 두 요금이 같아지는 데이터 양과 그때의 요금을 구하세요. // Plan A costs $30 a month plus $5 per GB. Plan B costs $45 a month plus $2 per GB. For how much data do they cost the same, and what is that cost?
+ 데이터를 x GB라 하면 30 + 5x = 45 + 2x // Let x be the number of GB: 30 + 5x = 45 + 2x
+ 3x = 15, x = 5 (GB)
+ 30 + 5 × 5 = 55 (달러) // 30 + 5 × 5 = 55 (dollars)
T 지우가 운하 옆길을 시속 12 km로 자전거를 타고 떠났습니다. 30분 뒤 민서가 같은 곳에서 시속 18 km로 뒤따라갔습니다. 민서는 떠난 지 몇 시간 만에, 출발점에서 몇 km 떨어진 곳에서 지우를 만나나요? // Jiwoo cycles along a canal path at 12 km/h. Half an hour later Minseo leaves the same place at 18 km/h. How long after leaving does Minseo catch up, and how far from the start?
+ 민서가 달린 시간을 t시간이라 하면 지우는 t + {1|2} 시간 // Let t be Minseo’s time in hours; Jiwoo rides for t + {1|2} hours
+ 거리가 같으므로 12(t + {1|2}) = 18t // Equal distances: 12(t + {1|2}) = 18t
+ 12t + 6 = 18t 에서 t = 1 (시간) // 12t + 6 = 18t gives t = 1 (hour)
+ 18 × 1 = 18 (km)
@g1u5
A 세 점 A(−3, −1), B(4, −1), C(2, 5)를 꼭짓점으로 하는 삼각형의 넓이를 구하세요. // Find the area of the triangle with vertices A(−3, −1), B(4, −1) and C(2, 5).
~ gr; -6,8,-2.5,6; G-3,-1,4,-1; G4,-1,2,5; G2,5,-3,-1; p-3,-1,A; p4,-1,B; p2,5,C
+ 밑변 AB = 4 − (−3) = 7 // Base AB = 4 − (−3) = 7
+ 높이 = 5 − (−1) = 6 // Height = 5 − (−1) = 6
+ 넓이 = {1|2} × 7 × 6 = 21 // Area = {1|2} × 7 × 6 = 21
A 페인트 3 L로 벽 24 m²를 칠합니다. 칠하는 넓이 y m²는 페인트 양 x L에 정비례합니다. 식을 구하고, 벽 100 m²를 칠하려면 몇 L가 필요한지 구하세요. // 3 L of paint covers 24 m². The area y m² is directly proportional to the amount x L. Find the equation and the paint needed for 100 m².
+ y = ax 에서 24 = 3a // From y = ax, 24 = 3a
+ a = 8, y = 8x
+ 8x = 100 에서 x = 12.5 (L) // 8x = 100 gives x = 12.5 (L)
T 정비례 그래프 y = 2x 와 반비례 그래프 y = {a|x} 가 만나는 한 점의 x좌표가 3입니다. a를 구하고, y = {a|x} 위에 x좌표와 y좌표가 모두 정수인 점이 몇 개인지 구하세요. // The graphs of y = 2x and y = {a|x} meet at a point with x-coordinate 3. Find a, then count the points on y = {a|x} whose coordinates are both integers.
+ 만나는 점의 y좌표는 2 × 3 = 6 // At the meeting point, y = 2 × 3 = 6
+ a = 3 × 6 = 18
+ x는 18의 약수여야 한다: 1, 2, 3, 6, 9, 18 // x must divide 18: 1, 2, 3, 6, 9, 18
+ 음수도 되므로 6 × 2 = 12 (개) // Negatives work too, so 6 × 2 = 12 points
@g1u6
A 두 직선이 한 점에서 만나 생긴 맞꼭지각의 크기가 (3x + 10)° 와 (5x − 30)° 입니다. x와 그 각의 크기, 이웃한 각의 크기를 구하세요. // Two lines cross and form vertically opposite angles of (3x + 10)° and (5x − 30)°. Find x, the size of these angles, and the size of an adjacent angle.
+ 맞꼭지각은 같다: 3x + 10 = 5x − 30 // Opposite angles are equal: 3x + 10 = 5x − 30
+ 2x = 40, x = 20
+ 3 × 20 + 10 = 70 (°)
+ 이웃한 각: 180 − 70 = 110 (°) // Adjacent angle: 180 − 70 = 110 (°)
A 두 직선 l, m이 평행하고 한 직선이 두 직선을 가로지릅니다. 같은 쪽 안에 있는 두 각이 (2x + 15)° 와 (3x − 10)° 입니다. x와 두 각의 크기를 구하세요. // Lines l and m are parallel and a transversal crosses them. The two interior angles on the same side are (2x + 15)° and (3x − 10)°. Find x and both angles.
+ 같은 쪽 안각의 합은 180°: (2x + 15) + (3x − 10) = 180 // Interior angles on the same side add to 180°: (2x + 15) + (3x − 10) = 180
+ 5x + 5 = 180, x = 35
+ 2 × 35 + 15 = 85 (°),  3 × 35 − 10 = 95 (°)
T 평행한 두 직선 l, m 위에 각각 점 A, B가 있고, 두 직선 사이의 점 P는 A, B보다 오른쪽에 있습니다. 직선 l의 오른쪽 방향과 AP가 이루는 각은 35°, 직선 m의 오른쪽 방향과 BP가 이루는 각은 50°입니다. ∠APB의 크기를 구하고 까닭을 쓰세요. // A lies on line l and B on line m, with l parallel to m. P is between the lines, to the right of A and B. AP makes 35° with the right-hand direction of l, and BP makes 50° with the right-hand direction of m. Find ∠APB and justify it.
+ P를 지나고 l, m에 평행한 직선을 긋는다 // Draw a line through P parallel to l and m
+ 엇각이므로 위쪽 각은 35° // By alternate angles the upper part is 35°
+ 엇각이므로 아래쪽 각은 50° // By alternate angles the lower part is 50°
+ ∠APB = 35° + 50° = 85°
@g1u7
A 세 변의 길이가 5 cm, 9 cm, x cm인 삼각형을 만들려고 합니다. x가 될 수 있는 자연수는 모두 몇 개인지 구하세요. // A triangle has sides 5 cm, 9 cm and x cm. How many natural numbers can x be?
+ x < 5 + 9 이므로 x < 14 // x < 5 + 9, so x < 14
+ x > 9 − 5 이므로 x > 4 // x > 9 − 5, so x > 4
+ 5, 6, …, 13 이므로 9개 // 5, 6, …, 13, which is 9 numbers
A 점 C는 선분 AE의 중점이면서 선분 BD의 중점입니다. △ABC와 △EDC가 합동임을 보이고, AB = 7 cm일 때 ED의 길이를 구하세요. // C is the midpoint of both AE and BD. Show that △ABC and △EDC are congruent, and find ED when AB = 7 cm.
+ AC = EC, BC = DC (중점) // AC = EC and BC = DC (midpoints)
+ ∠ACB = ∠ECD (맞꼭지각) // ∠ACB = ∠ECD (opposite angles)
+ 두 변과 끼인각이 같으므로 SAS 합동 // Two sides and the angle between them match: SAS
+ ED = AB = 7 (cm)
T 점 B, C, D가 한 직선 위에 차례로 있습니다. 직선의 같은 쪽에 정삼각형 ABC와 정삼각형 ECD를 그렸습니다. AD = BE임을 설명하세요. // B, C and D lie on a line in that order. Equilateral triangles ABC and ECD are drawn on the same side of the line. Prove that AD = BE.
+ AC = BC (정삼각형 ABC) // AC = BC (triangle ABC is equilateral)
+ CD = CE (정삼각형 ECD) // CD = CE (triangle ECD is equilateral)
+ ∠ACD = ∠ACE + 60° = ∠BCE
+ △ACD ≅ △BCE (SAS)
+ 대응하는 변이므로 AD = BE // Matching sides of congruent triangles, so AD = BE
@g1u8
A 반지름이 6 cm이고 중심각이 120°인 부채꼴의 호의 길이, 넓이, 둘레를 구하세요. π는 그대로 두세요. // A sector has radius 6 cm and central angle 120°. Find its arc length, area and perimeter. Leave π in your answers.
~ sec; 120; 6; 120°; ?
+ 호 = 2π × 6 × {120|360} = 4π (cm) // Arc = 2π × 6 × {120|360} = 4π (cm)
+ 넓이 = π × 6^2 × {120|360} = 12π (cm²) // Area = π × 6^2 × {120|360} = 12π (cm²)
+ 둘레 = 4π + 6 + 6 = 4π + 12 (cm) // Perimeter = 4π + 6 + 6 = 4π + 12 (cm)
A 한 외각의 크기가 40°인 정다각형이 있습니다. 변의 수, 한 내각의 크기, 내각의 크기의 합을 구하세요. // Each exterior angle of a regular polygon is 40°. Find the number of sides, one interior angle and the sum of the interior angles.
+ 360 ÷ 40 = 9, 정구각형 // 360 ÷ 40 = 9 sides
+ 한 내각 = 180° − 40° = 140° // One interior angle = 180° − 40° = 140°
+ 합 = 140° × 9 = 1260° // Sum = 140° × 9 = 1260°
T 지름 16인치 피자는 20달러, 지름 12인치 피자는 12달러입니다. 어느 피자가 값에 비해 더 많은지 계산으로 보이세요. // A pizza 16 inches across costs $20. One 12 inches across costs $12. Which is the better deal? Support your answer with calculations.
+ 큰 피자의 넓이: π × 8^2 = 64π // Large pizza: π × 8^2 = 64π
+ 작은 피자의 넓이: π × 6^2 = 36π // Small pizza: π × 6^2 = 36π
+ 1달러마다 64π ÷ 20 = 3.2π,  36π ÷ 12 = 3π // Per dollar: 64π ÷ 20 = 3.2π and 36π ÷ 12 = 3π
+ 3.2π > 3π 이므로 16인치 피자가 이득이다 // 3.2π > 3π, so the 16-inch pizza is the better deal
@g1u9
A 밑면의 반지름이 4 cm, 높이가 10 cm인 원기둥 모양 캔의 부피와 겉넓이를 구하세요. π는 그대로 두세요. // A cylindrical can has radius 4 cm and height 10 cm. Find its volume and surface area. Leave π in your answers.
~ so; cyl; 4; 10
+ 부피 = π × 4^2 × 10 = 160π (cm³) // Volume = π × 4^2 × 10 = 160π (cm³)
+ 두 밑면 = 2 × 16π = 32π,  옆면 = 8π × 10 = 80π // Two bases = 2 × 16π = 32π, side = 8π × 10 = 80π
+ 겉넓이 = 32π + 80π = 112π (cm²) // Surface area = 32π + 80π = 112π (cm²)
A 밑면의 반지름이 6 cm, 높이가 8 cm, 모선이 10 cm인 원뿔의 부피와 겉넓이를 구하세요. π는 그대로 두세요. // A cone has radius 6 cm, height 8 cm and slant height 10 cm. Find its volume and surface area. Leave π in your answers.
+ 부피 = {1|3} × π × 6^2 × 8 = 96π (cm³) // Volume = {1|3} × π × 6^2 × 8 = 96π (cm³)
+ 밑면 = 36π,  옆면 = π × 6 × 10 = 60π // Base = 36π, side = π × 6 × 10 = 60π
+ 겉넓이 = 36π + 60π = 96π (cm²) // Surface area = 36π + 60π = 96π (cm²)
T 반지름이 3 cm인 공 3개가 원기둥 통에 꼭 맞게 한 줄로 들어 있습니다. 통의 부피 가운데 비어 있는 부분은 전체의 얼마인지 구하세요. // Three balls of radius 3 cm fit exactly in a row inside a cylindrical tube. What fraction of the tube is empty?
+ 통의 반지름 3, 높이 6 × 3 = 18 // Tube: radius 3, height 6 × 3 = 18
+ 통의 부피 = π × 3^2 × 18 = 162π // Tube volume = π × 3^2 × 18 = 162π
+ 공 3개 = 3 × {4|3} × π × 3^3 = 108π // Three balls = 3 × {4|3} × π × 3^3 = 108π
+ 빈 부분 = {162 − 108|162} = {1|3} // Empty part = {162 − 108|162} = {1|3}
@g1u10
A 다섯 학생이 한 달 동안 읽은 책은 6, 7, 7, 8, 12권입니다. 평균, 중앙값, 최빈값을 구하세요. // Five students read 6, 7, 7, 8 and 12 books in a month. Find the mean, median and mode.
+ 평균 = {6 + 7 + 7 + 8 + 12|5} = 8 // Mean = {6 + 7 + 7 + 8 + 12|5} = 8
+ 순서대로 놓았을 때 가운데 값, 중앙값 = 7 // The middle value in order: median = 7
+ 가장 많이 나온 값, 최빈값 = 7 // The most frequent value: mode = 7
A 학생 20명의 등교 시간을 나타낸 표입니다. 20분 이상 걸리는 학생은 전체의 몇 %인지 구하고, 계급값을 써서 평균을 어림하세요. // The table shows travel times to school for 20 students. What percent take 20 minutes or more? Estimate the mean using class midpoints.
~ tb; 분//min, 0–10, 10–20, 20–30, 30–40/명//students, 4, 9, 5, 2
+ {5 + 2|20} × 100 = 35 (%)
+ 5 × 4 + 15 × 9 + 25 × 5 + 35 × 2 = 350
+ 350 ÷ 20 = 17.5 (분) // 350 ÷ 20 = 17.5 (minutes)
T 시험 5번의 평균이 78점입니다. 가장 낮은 점수를 빼면 평균이 82점이 됩니다. 가장 낮은 점수를 구하고, 6번 모두의 평균이 80점이 되려면 여섯 번째 시험에서 몇 점을 받아야 하는지 구하세요. // The mean of five tests is 78. Without the lowest mark it is 82. Find the lowest mark, and the mark needed on a sixth test to make the mean of all six 80.
+ 다섯 번의 합 = 5 × 78 = 390 // Total of five = 5 × 78 = 390
+ 네 번의 합 = 4 × 82 = 328 // Total of four = 4 × 82 = 328
+ 가장 낮은 점수 = 390 − 328 = 62 // Lowest mark = 390 − 328 = 62
+ 여섯 번째 = 6 × 80 − 390 = 90 // Sixth test = 6 × 80 − 390 = 90
@g2u1
A 순환소수 0.454545… 를 기약분수로 나타내세요. 풀이 과정을 모두 쓰세요. // Write the repeating decimal 0.454545… as a fraction in lowest terms. Show all steps.
+ x = 0.4545… 로 놓으면 100x = 45.4545… // Let x = 0.4545…, then 100x = 45.4545…
+ 100x − x = 45, 99x = 45
+ x = {45|99} = {5|11}
A 분수 {n|84} 이 유한소수가 되게 하는 가장 작은 자연수 n을 구하고, 그때의 소수를 쓰세요. // Find the smallest natural number n that makes {n|84} a terminating decimal, and write that decimal.
+ 84 = 2^2 × 3 × 7
+ 분모의 3과 7이 약분되어야 하므로 n = 3 × 7 = 21 // The 3 and 7 must cancel, so n = 3 × 7 = 21
+ {21|84} = {1|4} = 0.25
T {3|7} = 0.428571428571… 입니다. 소수점 아래 50번째 숫자와, 첫째 자리부터 50번째 자리까지 숫자의 합을 구하세요. // {3|7} = 0.428571428571… Find the 50th digit after the decimal point, and the sum of the first 50 digits after the decimal point.
+ 순환마디는 428571, 6자리 // The repeating block is 428571, with 6 digits
+ 50 = 6 × 8 + 2
+ 순환마디의 둘째 숫자이므로 50번째 숫자는 2 // It is the second digit of the block, so the 50th digit is 2
+ (4 + 2 + 8 + 5 + 7 + 1) × 8 + 4 + 2 = 222
@g2u2
A 간단히 하세요:  (2a^2 b)^3 ÷ 4a^4 b × 3ab^2 // Simplify:  (2a^2 b)^3 ÷ 4a^4 b × 3ab^2
+ (2a^2 b)^3 = 8a^6 b^3
+ 8a^6 b^3 ÷ 4a^4 b = 2a^2 b^2
+ 2a^2 b^2 × 3ab^2 = 6a^3 b^4
A 가로 6x m, 세로 (2x + 5) m인 직사각형 교실에 가로 3x m, 세로 2x m인 깔개를 깔았습니다. 깔개가 덮지 않은 넓이를 식으로 나타내세요. // A classroom floor is 6x m by (2x + 5) m. A rug 3x m by 2x m lies on it. Write an expression for the uncovered area.
+ 교실: 6x(2x + 5) = 12x^2 + 30x // Floor: 6x(2x + 5) = 12x^2 + 30x
+ 깔개: 3x × 2x = 6x^2 // Rug: 3x × 2x = 6x^2
+ 12x^2 + 30x − 6x^2 = 6x^2 + 30x (m²)
T 계산기 없이 2^10 × 5^8 이 몇 자리 자연수인지 구하세요. 풀이를 설명하세요. // Without a calculator, find how many digits 2^10 × 5^8 has. Explain your method.
+ 2와 5를 짝지으면 10이 된다 // Pairing a 2 with a 5 makes 10
+ 2^10 × 5^8 = 2^2 × 2^8 × 5^8 = 4 × 10^8
+ 4 × 10^8 = 400 000 000
+ 9자리 수 // It has 9 digits
@g2u3
A 부등식 {x − 1|2} − {x|3} > 1 을 푸세요. // Solve the inequality {x − 1|2} − {x|3} > 1.
+ 양변에 6을 곱한다: 3(x − 1) − 2x > 6 // Multiply by 6: 3(x − 1) − 2x > 6
+ x − 3 > 6
+ x > 9
A 승강기에는 500 kg까지 실을 수 있습니다. 몸무게가 80 kg인 직원이 한 개에 24 kg인 상자를 싣고 함께 탑니다. 상자를 한 번에 몇 개까지 실을 수 있나요? // An elevator can carry at most 500 kg. A worker of 80 kg rides with boxes of 24 kg each. How many boxes can go at once?
+ 상자를 x개라 하면 80 + 24x ≤ 500 // Let x be the number of boxes: 80 + 24x ≤ 500
+ 24x ≤ 420, x ≤ 17.5
+ x는 자연수이므로 17개 // x is a whole number, so at most 17 boxes
T 수영장에 한 번 갈 때마다 12달러를 내거나, 회원비 45달러를 내고 갈 때마다 7달러를 냅니다. 회원이 되는 것이 이득이려면 적어도 몇 번 가야 하는지 구하고, 그 횟수에서 두 값을 비교하세요. // A pool charges $12 a visit, or a $45 membership plus $7 a visit. What is the least number of visits that makes the membership cheaper? Compare both costs for that number.
+ x번 간다면 45 + 7x < 12x // For x visits: 45 + 7x < 12x
+ 5x > 45, x > 9
+ 적어도 10번 // At least 10 visits
+ 10번이면 회원 45 + 70 = 115달러, 비회원 12 × 10 = 120달러 // For 10 visits: member 45 + 70 = 115 dollars, non-member 12 × 10 = 120 dollars
@g2u4
A 연립방정식 3x + 2y = 16, 5x − 2y = 8 을 푸세요. // Solve the system 3x + 2y = 16, 5x − 2y = 8.
+ 두 식을 더한다: 8x = 24 // Add the equations: 8x = 24
+ x = 3
+ 9 + 2y = 16 에서 y = {7|2} // 9 + 2y = 16 gives y = {7|2}
A 학교 연극 입장권은 어른 14달러, 학생 9달러입니다. 200장을 팔아 2200달러를 모았습니다. 어른 표와 학생 표는 각각 몇 장 팔렸나요? // Tickets to a school play cost $14 for adults and $9 for students. 200 tickets bring in $2200. How many of each were sold?
+ 어른 x장, 학생 y장: x + y = 200, 14x + 9y = 2200 // x adults and y students: x + y = 200, 14x + 9y = 2200
+ 9x + 9y = 1800 을 빼면 5x = 400 // Subtract 9x + 9y = 1800: 5x = 400
+ x = 80
+ y = 200 − 80 = 120 이므로 어른 80장, 학생 120장 // y = 200 − 80 = 120, so 80 adult and 120 student tickets
T 배가 강을 따라 24 km를 내려가는 데 2시간, 같은 길을 거슬러 올라오는 데 3시간 걸렸습니다. 흐르지 않는 물에서 배의 속력과 강물의 속력을 구하고 확인하세요. // A boat takes 2 hours to go 24 km down a river and 3 hours to come back up. Find the boat’s speed in still water and the speed of the current. Check your answer.
+ 배 x km/h, 강물 y km/h: 내려갈 때 x + y = 12 // Boat x km/h, current y km/h. Downstream: x + y = 12
+ 올라올 때 x − y = 8 // Upstream: x − y = 8
+ 2x = 20, x = 10, y = 2
+ 확인: (10 + 2) × 2 = 24, (10 − 2) × 3 = 24 // Check: (10 + 2) × 2 = 24 and (10 − 2) × 3 = 24
@g2u5
A 두 점 (2, 1), (6, 9)를 지나는 직선의 식을 구하세요. // Find the equation of the line through (2, 1) and (6, 9).
+ 기울기 = {9 − 1|6 − 2} = 2 // Slope = {9 − 1|6 − 2} = 2
+ y = 2x + b 에 (2, 1)을 넣으면 1 = 4 + b, b = −3 // Put (2, 1) into y = 2x + b: 1 = 4 + b, so b = −3
+ y = 2x − 3
A 택시 요금은 기본 4달러에 1 km마다 2.5달러입니다. x km를 갈 때의 요금 y달러를 식으로 쓰고, 12 km의 요금과 29달러로 갈 수 있는 거리를 구하세요. // A taxi charges $4 plus $2.50 per km. Write an equation for the fare y dollars for x km. Find the fare for 12 km and the distance you can go for $29.
+ y = 2.5x + 4
+ 2.5 × 12 + 4 = 34 (달러) // 2.5 × 12 + 4 = 34 (dollars)
+ 2.5x + 4 = 29 에서 x = 10 (km) // 2.5x + 4 = 29 gives x = 10 (km)
T 두 직선 y = −x + 6, y = 2x 와 x축으로 둘러싸인 삼각형의 넓이를 구하세요. // Find the area of the triangle enclosed by the lines y = −x + 6 and y = 2x and the x-axis.
~ gr; -2,10,-1,6; P-1,6; P2,0; p2,4
+ −x + 6 = 2x 에서 x = 2, y = 4 // −x + 6 = 2x gives x = 2, y = 4
+ y = −x + 6 의 x절편은 6, y = 2x 의 x절편은 0 // The x-intercepts are 6 and 0
+ 밑변 6, 높이 4 // Base 6, height 4
+ 넓이 = {1|2} × 6 × 4 = 12 // Area = {1|2} × 6 × 4 = 12
@g2u6
A AB = AC인 이등변삼각형 ABC에서 ∠A = 40°입니다. ∠B의 이등분선이 AC와 만나는 점을 D라 할 때 ∠BDC를 구하세요. // In isosceles triangle ABC, AB = AC and ∠A = 40°. The bisector of ∠B meets AC at D. Find ∠BDC.
+ ∠B = ∠C = (180° − 40°) ÷ 2 = 70°
+ ∠DBC = 70° ÷ 2 = 35°
+ ∠BDC = 180° − 35° − 70° = 75°
A 평행사변형 ABCD에서 ∠A = (3x + 20)°, ∠B = (2x + 10)° 입니다. x와 ∠C의 크기를 구하세요. // In parallelogram ABCD, ∠A = (3x + 20)° and ∠B = (2x + 10)°. Find x and ∠C.
~ qd; lpar; ; ; (3x + 20)°; (2x + 10)°; ; ; A,B,C,D
+ 이웃한 두 각의 합은 180°: 5x + 30 = 180 // Adjacent angles add to 180°: 5x + 30 = 180
+ x = 30
+ ∠C = ∠A = 3 × 30 + 20 = 110 (°)
T 세 변의 길이가 5 cm, 12 cm, 13 cm인 직각삼각형에 꼭 맞게 들어가는 내접원의 반지름과, 삼각형에서 내접원을 뺀 부분의 넓이를 구하세요. // A right triangle has sides 5 cm, 12 cm and 13 cm. Find the radius of its inscribed circle and the area inside the triangle but outside the circle.
+ 삼각형의 넓이 = {1|2} × 5 × 12 = 30 (cm²) // Triangle area = {1|2} × 5 × 12 = 30 (cm²)
+ 내심으로 나누면 넓이 = {1|2} × r × (5 + 12 + 13) = 15r // Split from the incentre: area = {1|2} × r × (5 + 12 + 13) = 15r
+ 15r = 30, r = 2 (cm)
+ 남는 넓이 = 30 − 4π (cm²) // Area left = 30 − 4π (cm²)
@g2u7
A 햇빛이 비칠 때 길이 1.5 m인 막대의 그림자는 2 m이고, 나무의 그림자는 12 m입니다. 닮은 삼각형을 이용해 나무의 높이를 구하세요. // A 1.5 m pole casts a 2 m shadow while a tree casts a 12 m shadow. Use similar triangles to find the height of the tree.
+ 햇빛의 각도가 같고 둘 다 직각이므로 AA 닮음 // Same sun angle and a right angle each: similar by AA
+ {h|1.5} = {12|2}
+ h = 1.5 × 6 = 9 (m)
A ∠A = 90°인 직각삼각형 ABC의 꼭짓점 A에서 빗변 BC에 내린 수선의 발을 D라 합니다. BD = 4 cm, DC = 9 cm일 때 AD의 길이와 △ABC의 넓이를 구하세요. // In right triangle ABC with ∠A = 90°, D is the foot of the perpendicular from A to BC. BD = 4 cm and DC = 9 cm. Find AD and the area of △ABC.
+ △ABD ∽ △CAD 이므로 AD^2 = BD × DC // △ABD ∽ △CAD, so AD^2 = BD × DC
+ AD^2 = 4 × 9 = 36, AD = 6 (cm)
+ 넓이 = {1|2} × 13 × 6 = 39 (cm²) // Area = {1|2} × 13 × 6 = 39 (cm²)
T 모양이 닮은 두 통의 높이는 10 cm와 15 cm입니다. 작은 통에는 320 mL가 들어가고 겉넓이는 120 cm²입니다. 큰 통의 들이와 겉넓이를 구하세요. // Two similar containers are 10 cm and 15 cm tall. The small one holds 320 mL and has surface area 120 cm². Find the capacity and surface area of the large one.
+ 닮음비 10 : 15 = 2 : 3 // Scale factor 10 : 15 = 2 : 3
+ 부피의 비 8 : 27, 넓이의 비 4 : 9 // Volumes 8 : 27, areas 4 : 9
+ 320 × {27|8} = 1080 (mL)
+ 120 × {9|4} = 270 (cm²)
@g2u8
A 텔레비전 화면의 가로는 48인치, 세로는 36인치입니다. 화면의 대각선의 길이를 구하세요. // A TV screen is 48 inches wide and 36 inches high. Find the length of its diagonal.
~ rt; 48; 36; ?
+ d^2 = 48^2 + 36^2
+ d^2 = 2304 + 1296 = 3600
+ d = 60 (인치) // d = 60 (inches)
A 세 변의 길이가 10 cm, 10 cm, 12 cm인 이등변삼각형의 넓이를 구하세요. // Find the area of an isosceles triangle with sides 10 cm, 10 cm and 12 cm.
+ 높이는 밑변을 6 cm씩 나눈다 // The height splits the base into 6 cm and 6 cm
+ h^2 = 10^2 − 6^2 = 64, h = 8
+ 넓이 = {1|2} × 12 × 8 = 48 (cm²) // Area = {1|2} × 12 × 8 = 48 (cm²)
T 밑면이 가로 4 cm, 세로 3 cm이고 높이가 5 cm인 상자가 있습니다. 개미가 한 꼭짓점에서 가장 먼 꼭짓점까지 상자 겉면을 따라 갑니다. 가장 짧은 길의 길이를 구하세요. 펼친 그림을 모두 비교하세요. // A box has a 4 cm by 3 cm base and height 5 cm. An ant walks on the surface from one corner to the opposite corner. Find the shortest path. Compare every way to unfold the box.
~ so; box; 4; 3; 5
+ 두 면을 펼치면 길은 직각삼각형의 빗변이 된다 // Unfold two faces: the path is the hypotenuse of a right triangle
+ √((4 + 3)^2 + 5^2) = √(74)
+ √((4 + 5)^2 + 3^2) = √(90),  √((3 + 5)^2 + 4^2) = √(80)
+ 가장 짧은 길은 √(74) cm // The shortest path is √(74) cm
@g2u9
A 서로 다른 주사위 두 개를 던집니다. 눈의 합이 10 이상일 확률을 구하세요. // Two different dice are rolled. Find the probability that the sum is 10 or more.
+ 전체 6 × 6 = 36가지 // 6 × 6 = 36 outcomes in all
+ 합이 10은 3가지, 11은 2가지, 12는 1가지, 모두 6가지 // Sum 10: 3 ways, 11: 2 ways, 12: 1 way, 6 in all
+ {6|36} = {1|6}
A 숫자 카드 1, 2, 3, 4, 5 가운데 3장을 뽑아 세 자리 짝수를 만듭니다. 모두 몇 개인지 구하세요. // Three of the digit cards 1, 2, 3, 4, 5 are used to make a three-digit even number. How many are possible?
+ 일의 자리는 2 또는 4, 2가지 // The ones digit is 2 or 4: 2 ways
+ 남은 4장에서 백의 자리 4가지, 십의 자리 3가지 // From the 4 left: 4 ways for hundreds, 3 for tens
+ 2 × 4 × 3 = 24 (개) // 2 × 4 × 3 = 24 numbers
T 빨간 공 5개와 파란 공 3개가 든 주머니에서 공을 차례로 2개 꺼냅니다. 꺼낸 공은 다시 넣지 않습니다. 두 공의 색이 다를 확률과 같을 확률을 구하세요. // A bag has 5 red and 3 blue balls. Two are drawn one after the other without replacement. Find the probability that the colours differ, and that they match.
+ 빨강, 파랑 순서: {5|8} × {3|7} = {15|56} // Red then blue: {5|8} × {3|7} = {15|56}
+ 파랑, 빨강 순서: {3|8} × {5|7} = {15|56} // Blue then red: {3|8} × {5|7} = {15|56}
+ 다를 확률 = {15|56} + {15|56} = {15|28} // Different = {15|56} + {15|56} = {15|28}
+ 같을 확률 = 1 − {15|28} = {13|28} // Same = 1 − {15|28} = {13|28}
`);
