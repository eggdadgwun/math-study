/* 중간·기말고사용 응용(A)·심화(T) 문제 (중1~중3). 단원마다 4문제: A T A T. 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).TERM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).TERM_TEXT || []).concat(`
@g1u1
A 가로 84 m, 세로 60 m인 직사각형 공원의 둘레에 같은 간격으로 나무를 심습니다. 네 모퉁이에는 꼭 심고 나무를 가장 적게 쓰려면 간격은 몇 m이고 나무는 몇 그루 필요한가요? // Trees are planted at equal spacing around a rectangular park 84 m by 60 m, with one at each corner. To use as few trees as possible, what is the spacing and how many trees are needed?
+ 84 = 2^2 × 3 × 7,  60 = 2^2 × 3 × 5
+ 간격은 최대공약수 2^2 × 3 = 12 (m) // Spacing is the GCF, 2^2 × 3 = 12 (m)
+ 둘레 2 × (84 + 60) = 288 (m) // Perimeter 2 × (84 + 60) = 288 (m)
+ 288 ÷ 12 = 24그루 // 288 ÷ 12 = 24 trees
T 540을 자연수 n으로 나누었더니 어떤 자연수의 제곱이 되었습니다. 이런 n을 모두 구하고, 빠진 것이 없는 까닭을 설명하세요. // Dividing 540 by a natural number n gives a perfect square. Find every such n and explain why none is missing.
+ 540 = 2^2 × 3^3 × 5
+ 몫은 540의 약수인 제곱수이므로 1, 4, 9, 36뿐이다 // The quotient is a square factor of 540, so it can only be 1, 4, 9 or 36
+ 540 ÷ 36 = 15,  540 ÷ 9 = 60,  540 ÷ 4 = 135,  540 ÷ 1 = 540
+ n = 15, 60, 135, 540
A 운동장에 모인 학생을 6명씩, 8명씩, 10명씩 줄 세우면 언제나 3명이 남습니다. 학생이 200명보다 많고 300명보다 적다면 모두 몇 명인가요? // Students in a field are lined up in rows of 6, then 8, then 10, and 3 are always left over. There are more than 200 and fewer than 300 students. How many are there?
+ 6, 8, 10의 최소공배수는 2^3 × 3 × 5 = 120 // LCM of 6, 8 and 10 is 2^3 × 3 × 5 = 120
+ 학생 수는 120의 배수보다 3 크다 // The number is 3 more than a multiple of 120
+ 120 × 2 + 3 = 243 (명) // 120 × 2 + 3 = 243 students
T 두 자연수의 곱은 1440이고 최소공배수는 120입니다. 두 수의 합이 84일 때 두 수를 구하세요. // Two natural numbers have product 1440 and LCM 120. Their sum is 84. Find the two numbers.
+ 최대공약수 = 1440 ÷ 120 = 12 // GCF = 1440 ÷ 120 = 12
+ 두 수를 12a, 12b라 하면 ab = 10이고 a, b는 서로소 // Write them as 12a and 12b: then ab = 10, with no common factor
+ (12, 120) 또는 (24, 60) // The pairs are (12, 120) and (24, 60)
+ 합이 84인 것은 24와 60 // The pair with sum 84 is 24 and 60
@g1u2
A 바다 밑 45 m에 있던 잠수함이 1분에 6 m씩 4분 동안 올라온 뒤 다시 13 m 내려갔습니다. 해수면을 0으로 하여 지금의 위치를 음수로 나타내고, 처음보다 몇 m 높은지 구하세요. // A submarine 45 m below sea level rises 6 m each minute for 4 minutes, then goes down 13 m. Taking sea level as 0, write its position now as a negative number, and find how much higher it is than at the start.
+ 올라온 뒤: −45 + 6 × 4 = −21 (m) // After rising: −45 + 6 × 4 = −21 (m)
+ 내려간 뒤: −21 − 13 = −34 (m) // After going down: −21 − 13 = −34 (m)
+ −34 − (−45) = 11 (m) 높다 // −34 − (−45) = 11 (m) higher
T 세 정수 a, b, c에 대하여 a + b = −3, b + c = 4, a + c = −5입니다. a, b, c를 구하세요. // For integers a, b and c, a + b = −3, b + c = 4 and a + c = −5. Find a, b and c.
+ 세 식을 더하면 a, b, c를 두 번씩 더한 −3 + 4 − 5 = −4 // Adding all three counts each number twice: −3 + 4 − 5 = −4
+ a + b + c = −2
+ c = −2 − (−3) = 1,  a = −2 − 4 = −6,  b = −2 − (−5) = 3
A 표준 시각이 오타와는 런던보다 5시간 느리고(−5), 서울은 런던보다 9시간 빠릅니다(+9). 서울에서 12월 1일 오전 10시에 떠난 비행기가 13시간 만에 오타와에 도착했습니다. 도착했을 때 오타와는 며칠 몇 시인가요? // Ottawa is 5 hours behind London (−5) and Seoul is 9 hours ahead (+9). A plane leaves Seoul at 10 a.m. on December 1 and lands in Ottawa 13 hours later. What are the date and time in Ottawa when it lands?
+ 오타와와 서울의 차: −5 − 9 = −14 (시간) // Ottawa minus Seoul: −5 − 9 = −14 (hours)
+ 떠날 때부터 센 도착 시각: 10 + 13 − 14 = 9 // Landing time: 10 + 13 − 14 = 9
+ 12월 1일 오전 9시. 떠난 시각보다 이른 시각이다 // 9 a.m. on December 1, earlier than the time it left
T 수직선 위에 A(−8)와 B(10)이 있습니다. 점 P에서 A까지의 거리가 B까지의 거리의 2배일 때, P가 나타내는 수를 모두 구하세요. // A is at −8 and B is at 10 on a number line. The distance from P to A is twice the distance from P to B. Find every possible position of P.
+ A와 B 사이의 거리는 10 − (−8) = 18 // The distance AB is 10 − (−8) = 18
+ P가 사이에 있으면 18을 2 : 1로 나누므로 −8 + 12 = 4 // Between them, P splits 18 as 2 : 1, so −8 + 12 = 4
+ P가 B의 오른쪽에 있으면 PB = 18이므로 10 + 18 = 28 // To the right of B, PB = 18, so 10 + 18 = 28
+ A의 왼쪽은 A에 더 가까워서 안 된다. 답은 4와 28 // Left of A is closer to A, so it fails. The answers are 4 and 28
@g1u3
A 티셔츠를 맞추는 데 10장까지는 한 장에 15달러, 10장을 넘는 것은 한 장에 11달러입니다. n장(n > 10)을 맞추는 값을 간단한 식으로 쓰고, 32장의 값을 구하세요. // Custom T-shirts cost $15 each for the first 10 and $11 for each one after that. Write a simplified expression for the cost of n shirts (n > 10) and find the cost of 32 shirts.
+ 15 × 10 + 11(n − 10)
+ = 11n + 40 (달러) // = 11n + 40 (dollars)
+ 11 × 32 + 40 = 392 (달러) // 11 × 32 + 40 = 392 (dollars)
T 연속한 다섯 홀수의 합은 언제나 5의 배수인지 문자를 써서 설명하세요. 그 합이 315일 때 가장 큰 홀수는 무엇인가요? // Use a variable to explain whether the sum of five consecutive odd numbers is always a multiple of 5. If the sum is 315, what is the largest of them?
+ 가운데 홀수를 n이라 하면 n − 4, n − 2, n, n + 2, n + 4 // Call the middle one n: n − 4, n − 2, n, n + 2, n + 4
+ 더하면 5n이므로 언제나 5의 배수 // They add to 5n, always a multiple of 5
+ n = 315 ÷ 5 = 63
+ 가장 큰 수는 63 + 4 = 67 // The largest is 63 + 4 = 67
A 정사각형 식탁 하나에는 한 변에 한 명씩 4명이 앉습니다. 식탁 n개를 한 줄로 이어 붙이면 몇 명이 앉을 수 있는지 식으로 쓰고, 식탁 24개일 때의 사람 수를 구하세요. // A square table seats 4, one on each side. Write an expression for the number of seats when n tables are pushed together in a row, and find the number for 24 tables.
+ 식탁마다 위와 아래에 2명씩 2n명 // Each table seats 2 at the top and bottom: 2n
+ 양 끝에 2명을 더해 2n + 2 // Add the 2 ends: 2n + 2
+ 2 × 24 + 2 = 50 (명) // 2 × 24 + 2 = 50 people
T “수를 하나 생각하고, 5를 더하고, 2배 하고, 4를 빼고, 2로 나눈 뒤, 처음 수를 빼세요.” 누가 하든 같은 수가 나오는 까닭을 문자로 설명하세요. 결과가 언제나 10이 되게 하려면 “5를 더하고”를 어떻게 고쳐야 하나요? // “Think of a number, add 5, double it, subtract 4, halve it, then subtract your first number.” Use a variable to explain why everyone gets the same result. How would you change “add 5” so that the result is always 10?
+ 처음 수를 x라 하면 2(x + 5) − 4 = 2x + 6 // With first number x: 2(x + 5) − 4 = 2x + 6
+ 반으로 나누면 x + 3, 처음 수를 빼면 언제나 3 // Halve to get x + 3. Subtract x and 3 always remains
+ a를 더하면 결과는 a − 2이다 // Adding a gives a − 2
+ a − 2 = 10이므로 “12를 더하고”로 고친다 // a − 2 = 10, so change it to “add 12”
@g1u4
A 형은 80달러가 있고 매주 5달러씩, 동생은 20달러가 있고 매주 9달러씩 모읍니다. 두 사람의 돈이 같아지는 것은 몇 주 뒤이고, 그때 얼마씩 있나요? // One brother has $80 and saves $5 a week. The other has $20 and saves $9 a week. After how many weeks do they have the same amount, and how much is it?
+ w주 뒤: 80 + 5w = 20 + 9w // After w weeks: 80 + 5w = 20 + 9w
+ 60 = 4w이므로 w = 15 // 60 = 4w, so w = 15
+ 80 + 5 × 15 = 155 (달러) // 80 + 5 × 15 = 155 (dollars)
T 책 한 권을 첫날 전체의 {1|4} 을 읽고, 둘째 날 남은 쪽수의 {1|3} 을 읽었더니 90쪽이 남았습니다. 이 책은 모두 몇 쪽인가요? // You read {1|4} of a book on the first day and {1|3} of the remaining pages on the second day. Then 90 pages are left. How many pages does the book have?
+ 첫날 뒤에는 {3|4}x쪽이 남는다 // After day one, {3|4}x pages remain
+ 둘째 날 뒤에는 {3|4}x의 {2|3} 인 {1|2}x쪽이 남는다 // After day two, {2|3} of {3|4}x, which is {1|2}x, remains
+ {1|2}x = 90
+ x = 180 (쪽) // x = 180 (pages)
A 올해 어머니는 41세, 딸은 13세입니다. 어머니의 나이가 딸의 나이의 2배가 되는 것은 몇 년 뒤인가요? 답이 맞는지 확인하세요. // This year a mother is 41 and her daughter is 13. In how many years will the mother be twice as old as her daughter? Check your answer.
+ x년 뒤: 41 + x = 2(13 + x) // After x years: 41 + x = 2(13 + x)
+ 41 + x = 26 + 2x에서 x = 15 // 41 + x = 26 + 2x gives x = 15
+ 확인: 56세와 28세, 28 × 2 = 56 // Check: 56 and 28, and 28 × 2 = 56
T 달력에서 세로로 나란한 세 날짜를 더했더니 48이었습니다. 세 날짜를 구하세요. 또 세로로 나란한 세 날짜의 합이 50이 될 수 없는 까닭을 설명하세요. // Three dates one above another on a calendar add up to 48. Find them. Also explain why three such dates can never add up to 50.
+ 가운데 날짜를 x라 하면 (x − 7) + x + (x + 7) = 3x // With middle date x: (x − 7) + x + (x + 7) = 3x
+ 3x = 48에서 x = 16 // 3x = 48 gives x = 16
+ 9일, 16일, 23일 // The 9th, 16th and 23rd
+ 합은 언제나 3의 배수인데 50은 3의 배수가 아니다 // The sum is always a multiple of 3, and 50 is not
@g1u5
A 축척이 1 : 50000인 지도에서 집과 도서관 사이가 6.4 cm입니다. 실제 거리는 몇 km인가요? 1분에 80 m를 걷는 사람은 몇 분 걸리나요? // On a map with scale 1 : 50 000, home and the library are 6.4 cm apart. What is the real distance in km? How long does the walk take at 80 m per minute?
+ 6.4 × 50000 = 320000 (cm)
+ 1 km는 100000 cm이므로 3.2 km, 곧 3200 m // 1 km is 100 000 cm, so it is 3.2 km, or 3200 m
+ 3200 ÷ 80 = 40 (분) // 3200 ÷ 80 = 40 (minutes)
T 직사각형 ABCD의 세 꼭짓점이 A(−3, −2), B(5, −2), C(5, 4)입니다. D의 좌표, 넓이, 두 대각선이 만나는 점의 좌표를 구하세요. // Three vertices of rectangle ABCD are A(−3, −2), B(5, −2) and C(5, 4). Find the coordinates of D, the area, and the point where the diagonals cross.
+ D는 A와 x좌표, C와 y좌표가 같다: D(−3, 4) // D shares its x with A and its y with C: D(−3, 4)
+ 가로 5 − (−3) = 8, 세로 4 − (−2) = 6 // Width 5 − (−3) = 8, height 4 − (−2) = 6
+ 넓이 8 × 6 = 48 // Area 8 × 6 = 48
+ 가로와 세로의 한가운데인 (1, 1) // Halfway along both sides: (1, 1)
A 페인트 3 L로 벽 24 m²를 칠합니다. 페인트 x L로 칠하는 넓이 y m²를 식으로 쓰고, 가로 9 m, 세로 4 m인 벽을 두 번 칠하는 데 필요한 양을 구하세요. // 3 L of paint covers 24 m² of wall. Write a formula for the area y m² covered by x L, and find how much is needed for two coats on a wall 9 m by 4 m.
+ 1 L로 24 ÷ 3 = 8 (m²)이므로 y = 8x // 1 L covers 24 ÷ 3 = 8 (m²), so y = 8x
+ 두 번 칠하는 넓이 9 × 4 × 2 = 72 (m²) // Two coats: 9 × 4 × 2 = 72 (m²)
+ 72 ÷ 8 = 9 (L)
T y = 4x의 그래프 위에 x좌표가 양수인 점 A가 있습니다. A에서 x축에 수직인 선분을 그어 만나는 점을 H라 합니다. 삼각형 OAH의 넓이가 50일 때 A의 좌표를 구하세요. (O는 원점) // Point A lies on the graph of y = 4x and has a positive x-coordinate. The vertical segment from A meets the x-axis at H. Triangle OAH has area 50. Find the coordinates of A. (O is the origin.)
+ A(k, 4k)라 하면 OH = k, AH = 4k // Let A be (k, 4k): OH = k and AH = 4k
+ 넓이는 k × 4k ÷ 2 = 2k^2 // Area is k × 4k ÷ 2 = 2k^2
+ 2k^2 = 50에서 k^2 = 25, k = 5 // 2k^2 = 50 gives k^2 = 25, so k = 5
+ A(5, 20)
@g1u6
A 평행한 두 도로를 곧은 길이 가로지릅니다. 이때 생기는 두 엇각이 (3x + 10)°와 (5x − 30)°입니다. x와 두 도로와 길이 이루는 예각의 크기를 구하세요. // A straight path crosses two parallel roads. A pair of alternate angles measures (3x + 10)° and (5x − 30)°. Find x and the acute angle between the path and the roads.
+ 평행하면 엇각이 같다: 3x + 10 = 5x − 30 // Alternate angles are equal: 3x + 10 = 5x − 30
+ 40 = 2x이므로 x = 20 // 40 = 2x, so x = 20
+ 3 × 20 + 10 = 70 (°)
T 직선 AB 위의 점 O에서 반직선 OC를 그었습니다. ∠AOC의 이등분선과 ∠COB의 이등분선이 이루는 각은 OC의 방향에 상관없이 언제나 같습니다. 그 크기를 구하고 까닭을 설명하세요. // Ray OC starts at a point O on line AB. The angle between the bisector of ∠AOC and the bisector of ∠COB is the same for every direction of OC. Find it and explain why.
+ ∠AOC = 2a, ∠COB = 2b라 한다 // Let ∠AOC = 2a and ∠COB = 2b
+ 직선이므로 2a + 2b = 180° // They form a straight line, so 2a + 2b = 180°
+ 두 이등분선 사이의 각은 a + b = 90° // The angle between the bisectors is a + b = 90°
A 빛이 거울과 35°를 이루며 들어가서 거울과 같은 각을 이루며 나옵니다. 들어가는 빛과 나오는 빛 사이의 각을 구하세요. 두 빛이 서로 수직이 되려면 거울과 몇 도로 들어가야 하나요? // Light meets a mirror at 35° to the surface and leaves at the same angle. Find the angle between the incoming and outgoing rays. At what angle to the mirror must light arrive for the two rays to be perpendicular?
+ 거울 면은 일직선이므로 180 − 35 − 35 = 110 (°) // The mirror is a straight line: 180 − 35 − 35 = 110 (°)
+ 수직이면 180 − 90 = 90을 두 각이 나누어 가진다 // For a right angle, the other two share 180 − 90 = 90
+ 90 ÷ 2 = 45 (°)
T 한 평면 위에 다섯 직선이 있습니다. 그 가운데 두 직선만 서로 평행하고, 어느 세 직선도 한 점에서 만나지 않습니다. 교점은 모두 몇 개인지 구하고 까닭을 설명하세요. // Five lines are drawn in a plane. Exactly two of them are parallel, and no three meet at one point. How many points of intersection are there? Explain.
+ 직선 다섯 개에서 두 개를 고르면 5 × 4 ÷ 2 = 10쌍 // Five lines make 5 × 4 ÷ 2 = 10 pairs
+ 평행한 한 쌍은 만나지 않는다 // The parallel pair never meets
+ 나머지 쌍은 서로 다른 점에서 만난다: 10 − 1 = 9개 // Every other pair meets at its own point: 10 − 1 = 9 points
@g1u7
A 연못의 양 끝 A, B 사이를 직접 잴 수 없습니다. 땅 위의 한 점 O를 잡아 AO를 같은 길이만큼 늘여 C를, BO를 같은 길이만큼 늘여 D를 잡았더니 CD = 24 m였습니다. AB의 길이를 구하고 까닭을 쓰세요. // You cannot measure straight across a pond from A to B. From a point O on land, you extend AO by its own length to C and BO by its own length to D, and find CD = 24 m. Find AB and give the reason.
+ OA = OC, OB = OD
+ ∠AOB = ∠COD (맞꼭지각) // ∠AOB = ∠COD (opposite angles)
+ △OAB ≡ △OCD (SAS)
+ AB = CD = 24 m
T 정삼각형 ABC의 변 BC 위에 점 D가 있습니다. AD를 한 변으로 하는 정삼각형 ADE를 E가 C 쪽에 오도록 그렸습니다. BD = CE임을 보이고 ∠ACE의 크기를 구하세요. // D is a point on side BC of equilateral triangle ABC. Equilateral triangle ADE is drawn on AD with E on the same side as C. Show that BD = CE and find ∠ACE.
+ AB = AC, AD = AE
+ ∠BAD = 60° − ∠DAC = ∠CAE
+ △ABD ≡ △ACE (SAS)이므로 BD = CE // △ABD ≡ △ACE (SAS), so BD = CE
+ ∠ACE = ∠ABD = 60°
A 길이가 7 m인 막대 두 개와 x m인 막대 한 개로 삼각형 틀을 만듭니다. 줄이 20 m뿐이라 둘레는 20 m 이하여야 합니다. 자연수 x는 몇 가지인가요? // A triangular frame uses two 7 m poles and one pole x m long. Only 20 m of rope is available, so the perimeter can be at most 20 m. How many whole-number values of x work?
+ 삼각형이 되려면 x < 7 + 7 = 14 // To make a triangle, x < 7 + 7 = 14
+ 둘레: 14 + x ≤ 20에서 x ≤ 6 // Perimeter: 14 + x ≤ 20 gives x ≤ 6
+ x = 1, 2, 3, 4, 5, 6의 6가지 // x = 1, 2, 3, 4, 5, 6: 6 values
T 정사각형 ABCD의 변 BC 위에 점 E, 변 CD 위에 점 F가 있고 BE = CF입니다. AE와 BF가 이루는 각의 크기를 구하고 증명하세요. // In square ABCD, E is on BC and F is on CD with BE = CF. Find the angle between AE and BF, and prove it.
+ AB = BC, BE = CF, ∠ABE = ∠BCF = 90°
+ △ABE ≡ △BCF (SAS)이므로 ∠BAE = ∠CBF // △ABE ≡ △BCF (SAS), so ∠BAE = ∠CBF
+ AE와 BF의 교점을 P라 하면 ∠PBE + ∠PEB = ∠BAE + ∠AEB = 90° // Let AE and BF meet at P: ∠PBE + ∠PEB = ∠BAE + ∠AEB = 90°
+ 따라서 ∠BPE = 180° − 90° = 90° // So ∠BPE = 180° − 90° = 90°
@g1u8
A 육상 트랙은 길이 100 m인 곧은 길 두 개와 반지름 30 m인 반원 두 개로 되어 있습니다. 안쪽 선을 따라 한 바퀴 도는 거리를 구하세요. 1 m 바깥쪽에서 도는 사람은 몇 m 더 달리나요? (π를 써서 답하세요.) // A running track has two straight parts of 100 m and two semicircles of radius 30 m. Find the distance once around the inside line. How much farther does someone running 1 m outside it go? (Leave π in your answers.)
+ 반원 두 개는 원 하나: 2π × 30 = 60π (m) // Two semicircles make one circle: 2π × 30 = 60π (m)
+ 한 바퀴 200 + 60π (m) // One lap is 200 + 60π (m)
+ 바깥쪽은 200 + 62π (m)이므로 2π m 더 달린다 // Outside it is 200 + 62π (m), so 2π m farther
T 지름 30 cm인 피자 한 판과 지름 20 cm인 피자 두 판의 값이 같습니다. 두께가 같다면 어느 쪽을 사는 것이 더 이득인가요? 넓이로 설명하세요. // One pizza with diameter 30 cm costs the same as two pizzas with diameter 20 cm. If they are equally thick, which is the better buy? Explain using area.
+ 큰 피자: π × 15^2 = 225π (cm²) // Large: π × 15^2 = 225π (cm²)
+ 작은 피자 두 판: 2 × π × 10^2 = 200π (cm²) // Two small: 2 × π × 10^2 = 200π (cm²)
+ 큰 피자 한 판이 25π cm² 더 넓어 이득이다 // One large pizza is better by 25π cm²
A 지름이 70 cm인 자전거 바퀴가 100번 구르면 몇 m를 가나요? 350π m를 가려면 바퀴가 몇 번 굴러야 하나요? (π를 써서 답하세요.) // How many metres does a bicycle wheel of diameter 70 cm travel in 100 turns? How many turns does it take to travel 350π m? (Leave π in your answer.)
+ 한 번에 70π cm = 0.7π m // One turn is 70π cm = 0.7π m
+ 100번이면 70π m // 100 turns: 70π m
+ 350 ÷ 0.7 = 500 (번) // 350 ÷ 0.7 = 500 (turns)
T 한 변이 12 cm인 정사각형 종이에서 똑같은 원을 빈틈없이 줄 맞춰 오려 냅니다. 가로세로 2개씩 4개를 오릴 때와 3개씩 9개를 오릴 때, 남는 종이의 넓이를 비교하고 까닭을 설명하세요. // Equal circles in touching rows are cut from a square sheet of side 12 cm. Compare the paper left over for 4 circles (2 by 2) and for 9 circles (3 by 3). Explain what you find.
+ 4개: 반지름 3 cm, 넓이의 합 4 × π × 3^2 = 36π (cm²) // 4 circles: radius 3 cm, total area 4 × π × 3^2 = 36π (cm²)
+ 9개: 반지름 2 cm, 넓이의 합 9 × π × 2^2 = 36π (cm²) // 9 circles: radius 2 cm, total area 9 × π × 2^2 = 36π (cm²)
+ 둘 다 144 − 36π (cm²)가 남는다 // Both leave 144 − 36π (cm²)
+ 원을 n^2개 오리면 반지름이 {6|n} 이라 넓이의 합이 언제나 36π // With n^2 circles the radius is {6|n}, so the total is always 36π
@g1u9
A 가로 25 m, 세로 10 m, 깊이 2 m인 직육면체 모양의 수영장에 1분에 2.5 m³씩 물을 넣습니다. 가득 차는 데 몇 시간 몇 분이 걸리나요? // A swimming pool is a rectangular prism 25 m by 10 m and 2 m deep. Water flows in at 2.5 m³ per minute. How many hours and minutes does it take to fill?
+ 부피 25 × 10 × 2 = 500 (m³) // Volume 25 × 10 × 2 = 500 (m³)
+ 500 ÷ 2.5 = 200 (분) // 500 ÷ 2.5 = 200 (minutes)
+ 200분 = 3시간 20분 // 200 minutes = 3 hours 20 minutes
T 밑면의 반지름이 3 cm, 높이가 8 cm인 원기둥 모양의 컵에 물이 가득 있습니다. 이 물을 밑면의 반지름이 6 cm인 원기둥 모양의 그릇에 모두 부으면 물의 높이는 몇 cm인가요? 반지름이 2배일 때 높이가 왜 그렇게 되는지 설명하세요. // A cylindrical cup with radius 3 cm and height 8 cm is full of water. All the water is poured into a cylinder with radius 6 cm. How high is the water? Explain what doubling the radius does to the height.
+ 물의 부피 π × 3^2 × 8 = 72π (cm³) // Volume of water π × 3^2 × 8 = 72π (cm³)
+ π × 6^2 × h = 72π에서 h = 72 ÷ 36 = 2 (cm) // π × 6^2 × h = 72π gives h = 72 ÷ 36 = 2 (cm)
+ 반지름이 2배면 밑넓이가 4배라서 높이는 {1|4} 이 된다 // Doubling the radius makes the base 4 times as large, so the height is {1|4} as much
A 앞면이 밑변 3 m, 높이 2 m인 삼각형이고 길이가 4 m인 삼각기둥 모양의 텐트가 있습니다. 한 사람에게 3 m³의 공간이 필요하다면 몇 명까지 잘 수 있나요? // A tent is a triangular prism 4 m long. Its front is a triangle with base 3 m and height 2 m. If each person needs 3 m³ of space, how many can sleep in it?
+ 앞면의 넓이 3 × 2 ÷ 2 = 3 (m²) // Area of the front 3 × 2 ÷ 2 = 3 (m²)
+ 부피 3 × 4 = 12 (m³) // Volume 3 × 4 = 12 (m³)
+ 12 ÷ 3 = 4 (명) // 12 ÷ 3 = 4 (people)
T 직육면체의 서로 다른 세 면의 넓이가 12 cm², 15 cm², 20 cm²입니다. 이 직육면체의 부피를 구하세요. // Three different faces of a rectangular prism have areas 12 cm², 15 cm² and 20 cm². Find its volume.
+ 세 모서리를 a, b, c라 하면 ab = 12, ac = 15, bc = 20 // With edges a, b and c: ab = 12, ac = 15, bc = 20
+ 모두 곱하면 부피를 두 번 곱한 것: 12 × 15 × 20 = 3600 // Multiplying all three gives the volume squared: 12 × 15 × 20 = 3600
+ 3600 = 60^2이므로 부피는 60 cm³ // 3600 = 60^2, so the volume is 60 cm³
+ 확인: 모서리는 3, 4, 5 cm이고 3 × 4 × 5 = 60 // Check: the edges are 3, 4 and 5 cm, and 3 × 4 × 5 = 60
@g1u10
A 농구 선수가 다섯 경기에서 평균 14점을 넣었습니다. 여섯 경기의 평균을 16점으로 올리려면 여섯째 경기에서 몇 점을 넣어야 하나요? // A basketball player averages 14 points over five games. How many points are needed in the sixth game to raise the average to 16?
+ 다섯 경기의 합 14 × 5 = 70 (점) // Total for five games 14 × 5 = 70 (points)
+ 여섯 경기에 필요한 합 16 × 6 = 96 (점) // Total needed for six 16 × 6 = 96 (points)
+ 96 − 70 = 26 (점) // 96 − 70 = 26 (points)
T 다섯 자연수의 평균과 중앙값이 모두 8이고, 최빈값은 10 하나뿐입니다. 10이 꼭 두 번 나올 때 다섯 수를 모두 구하세요. // Five natural numbers have mean 8 and median 8. The only mode is 10, and 10 appears exactly twice. Find all five numbers.
+ 작은 것부터 a, b, 8, 10, 10 // In order they are a, b, 8, 10, 10
+ a + b = 40 − 28 = 12
+ 최빈값이 10뿐이므로 a와 b는 서로 다르고 둘 다 8이 아니다 // 10 is the only mode, so a and b differ and neither is 8
+ b는 7 이하이므로 a = 5, b = 7. 다섯 수는 5, 7, 8, 10, 10 // b is at most 7, so a = 5 and b = 7. The numbers are 5, 7, 8, 10, 10
A 학생이 20명인 반의 평균은 72점, 30명인 반의 평균은 82점입니다. 두 반 전체의 평균을 구하고, 77점이 아닌 까닭을 설명하세요. // A class of 20 students averages 72 and a class of 30 averages 82. Find the average of all the students, and explain why it is not 77.
+ 점수의 합 20 × 72 + 30 × 82 = 3900 // Total of the marks 20 × 72 + 30 × 82 = 3900
+ 3900 ÷ 50 = 78 (점) // 3900 ÷ 50 = 78 (marks)
+ 82점인 반의 학생이 더 많아 평균이 그쪽으로 끌린다 // The class averaging 82 has more students and pulls the average toward it
T 수 10개의 평균이 7입니다. 모든 수를 2배 하고 3을 더하면 새 평균은 얼마인가요? 어떤 자료에서나 그렇게 되는 까닭을 설명하세요. // Ten numbers have mean 7. Every number is doubled and then increased by 3. What is the new mean? Explain why this works for any data.
+ 처음의 합 7 × 10 = 70 // Original total 7 × 10 = 70
+ 새 합은 2배에 3을 10번 더한 것: 2 × 70 + 3 × 10 = 170 // New total: double it and add 3 ten times: 2 × 70 + 3 × 10 = 170
+ 새 평균 170 ÷ 10 = 17 // New mean 170 ÷ 10 = 17
+ 합이 이렇게 바뀌므로 평균도 언제나 (2 × 평균 + 3) // The total always changes this way, so the mean is always 2 × mean + 3
@g2u1
A 컵 하나에 0.1666… L가 들어갑니다. 이 컵으로 1.5 L 물병을 가득 채우려면 몇 번 부어야 하나요? 순환소수를 분수로 고쳐 구하세요. // One cup holds 0.1666… L. How many cups fill a 1.5 L bottle? Change the repeating decimal to a fraction first.
+ x = 0.1666…이면 100x − 10x = 15 // If x = 0.1666…, then 100x − 10x = 15
+ x = {15|90} = {1|6}
+ {3|2} ÷ {1|6} = 9 (번) // {3|2} ÷ {1|6} = 9 (cups)
T 0.2333… × n과 0.2777… × n이 모두 자연수가 되게 하는 가장 작은 자연수 n을 구하세요. // Find the smallest natural number n for which 0.2333… × n and 0.2777… × n are both natural numbers.
+ 0.2333… = {21|90} = {7|30}
+ 0.2777… = {25|90} = {5|18}
+ n은 30과 18의 공배수여야 한다 // n must be a common multiple of 30 and 18
+ 최소공배수는 90이므로 n = 90 // The LCM is 90, so n = 90
A 자전거 바퀴가 한 번 구르면 1.8333… m를 갑니다. 110 m를 가려면 바퀴가 몇 번 굴러야 하나요? // One turn of a bicycle wheel covers 1.8333… m. How many turns does it take to travel 110 m?
+ 0.8333… = {75|90} = {5|6}
+ 1.8333… = {11|6}
+ 110 ÷ {11|6} = 60 (번) // 110 ÷ {11|6} = 60 (turns)
T 0.4999…를 분수로 나타내세요. 그 결과가 뜻하는 것을 설명하고, 0.4999… × 0.8의 값을 구하세요. // Write 0.4999… as a fraction. Explain what the result means, and find 0.4999… × 0.8.
+ x = 0.4999…이면 100x − 10x = 49.999… − 4.999… = 45 // If x = 0.4999…, then 100x − 10x = 49.999… − 4.999… = 45
+ x = {45|90} = {1|2}
+ 0.4999…와 0.5는 같은 수를 다르게 쓴 것이다 // 0.4999… and 0.5 are two ways to write the same number
+ {1|2} × 0.8 = 0.4
@g2u2
A 태양에서 지구까지는 약 1.5 × 10^8 km이고 빛은 1초에 약 3 × 10^5 km를 갑니다. 햇빛이 지구까지 오는 데 몇 분 몇 초가 걸리나요? // The Sun is about 1.5 × 10^8 km from Earth, and light travels about 3 × 10^5 km each second. How many minutes and seconds does sunlight take to reach us?
+ (1.5 × 10^8) ÷ (3 × 10^5) = 0.5 × 10^3
+ = 500 (초) // = 500 (seconds)
+ 500 = 60 × 8 + 20이므로 8분 20초 // 500 = 60 × 8 + 20, so 8 minutes 20 seconds
T (−2x^2 y)^3 ÷ □ = 4x^4 y일 때 □에 알맞은 식을 구하고, x = 2, y = −1일 때 그 값을 구하세요. // Find the expression □ in (−2x^2 y)^3 ÷ □ = 4x^4 y, and its value when x = 2 and y = −1.
+ (−2x^2 y)^3 = −8x^6 y^3
+ □ = −8x^6 y^3 ÷ 4x^4 y = −2x^2 y^2
+ 값: −2 × 4 × 1 = −8 // Value: −2 × 4 × 1 = −8
A 가로 (5a + 2b) m, 세로 3a m인 벽에 가로 2a m, 세로 b m인 창문이 하나 있습니다. 창문을 뺀 벽의 넓이를 식으로 쓰고, a = 2, b = 3일 때 넓이를 구하세요. // A wall is (5a + 2b) m wide and 3a m high, with one window 2a m by b m. Write an expression for the wall area without the window, and find it when a = 2 and b = 3.
+ 벽 전체: 3a(5a + 2b) = 15a^2 + 6ab // Whole wall: 3a(5a + 2b) = 15a^2 + 6ab
+ 창문을 빼면 15a^2 + 6ab − 2ab = 15a^2 + 4ab // Without the window: 15a^2 + 6ab − 2ab = 15a^2 + 4ab
+ 15 × 4 + 4 × 2 × 3 = 84 (m²)
T 4^5 + 4^5 + 4^5 + 4^5을 2의 거듭제곱으로 나타내고, 이 수를 8의 거듭제곱으로도 나타내세요. // Write 4^5 + 4^5 + 4^5 + 4^5 as a power of 2, and then as a power of 8.
+ 같은 수 네 개를 더했으므로 4 × 4^5 = 4^6 // Four equal terms: 4 × 4^5 = 4^6
+ 4^6 = (2^2)^6 = 2^12
+ 2^12 = (2^3)^4 = 8^4
@g2u3
A 최대 600 kg까지 실을 수 있는 엘리베이터에 몸무게 72 kg인 사람이 한 개에 25 kg인 상자를 싣고 탑니다. 한 번에 상자를 몇 개까지 실을 수 있나요? // An elevator can carry at most 600 kg. A person of 72 kg rides with boxes of 25 kg each. What is the greatest number of boxes in one trip?
+ 72 + 25x ≤ 600
+ 25x ≤ 528에서 x ≤ 21.12 // 25x ≤ 528, so x ≤ 21.12
+ 상자는 21개까지 // At most 21 boxes
T x에 대한 부등식 3x − a < 5를 만족하는 가장 큰 자연수가 4입니다. a의 값의 범위를 구하세요. // The greatest natural number satisfying 3x − a < 5 is 4. Find the range of values of a.
+ 3x < a + 5
+ x = 4는 해이다: 12 < a + 5에서 a > 7 // x = 4 works: 12 < a + 5 gives a > 7
+ x = 5는 해가 아니다: 15 ≥ a + 5에서 a ≤ 10 // x = 5 fails: 15 ≥ a + 5 gives a ≤ 10
+ 7 < a ≤ 10
A 사진을 인화하는 데 10장까지는 모두 5달러이고, 10장을 넘으면 한 장에 0.30달러씩 더 받습니다. 한 장에 평균 0.40달러 이하가 되게 하려면 적어도 몇 장을 인화해야 하나요? // Printing up to 10 photos costs $5 in all, and each photo after the tenth costs $0.30. At least how many photos must you print for the average cost to be $0.40 or less?
+ x장의 값: 5 + 0.3(x − 10) = 0.3x + 2 // Cost of x photos: 5 + 0.3(x − 10) = 0.3x + 2
+ 0.3x + 2 ≤ 0.4x
+ 2 ≤ 0.1x에서 x ≥ 20, 적어도 20장 // 2 ≤ 0.1x gives x ≥ 20, so at least 20 photos
T 연속한 세 짝수의 합이 80보다 크고 90보다 작습니다. 세 짝수를 모두 구하고, 다른 답이 없는 까닭을 설명하세요. // Three consecutive even numbers add to more than 80 and less than 90. Find them and explain why there is no other answer.
+ 가운데 짝수를 n이라 하면 합은 3n // Call the middle one n: the sum is 3n
+ 80 < 3n < 90이므로 n은 27, 28, 29 가운데 하나 // 80 < 3n < 90, so n is 27, 28 or 29
+ 짝수는 28뿐이므로 26, 28, 30 // Only 28 is even, so they are 26, 28, 30
@g2u4
A 어느 카페에서 커피 2잔과 머핀 3개는 17달러, 커피 4잔과 머핀 1개는 19달러입니다. 커피 한 잔과 머핀 한 개의 값을 구하세요. // At a cafe, 2 coffees and 3 muffins cost $17, and 4 coffees and 1 muffin cost $19. Find the price of one coffee and of one muffin.
+ 2x + 3y = 17,  4x + y = 19
+ 첫 식을 2배 하여 빼면 5y = 15, y = 3 // Double the first and subtract: 5y = 15, y = 3
+ 4x = 16에서 x = 4. 커피 4달러, 머핀 3달러 // 4x = 16 gives x = 4. Coffee $4, muffin $3
T 각 자리 숫자의 합이 12인 두 자리 자연수가 있습니다. 십의 자리와 일의 자리 숫자를 바꾼 수는 처음 수보다 18 큽니다. 처음 수를 구하세요. // The digits of a two-digit number add to 12. Swapping the digits makes the number 18 larger. Find the original number.
+ x + y = 12
+ (10y + x) − (10x + y) = 18에서 y − x = 2 // (10y + x) − (10x + y) = 18 gives y − x = 2
+ x = 5, y = 7
+ 처음 수는 57. 확인: 75 − 57 = 18 // The number is 57. Check: 75 − 57 = 18
A 구리가 60% 들어 있는 합금과 35% 들어 있는 합금을 녹여 섞어 구리가 50%인 합금 100 g을 만들려고 합니다. 각각 몇 g씩 필요한가요? // An alloy that is 60% copper is melted with one that is 35% copper to make 100 g of alloy that is 50% copper. How many grams of each are needed?
+ x + y = 100
+ 0.6x + 0.35y = 50
+ y = 100 − x를 넣으면 0.25x = 15, x = 60 // Substitute y = 100 − x: 0.25x = 15, so x = 60
+ 60% 합금 60 g, 35% 합금 40 g // 60 g of the 60% alloy and 40 g of the 35% alloy
T 연립방정식 (a − 1)x + 4y = 6, 3x + 2y = b의 해가 무수히 많습니다. a, b의 값을 구하고, b만 다른 수로 바꾸면 어떻게 되는지 설명하세요. // The system (a − 1)x + 4y = 6, 3x + 2y = b has infinitely many solutions. Find a and b, and explain what happens if only b is changed.
+ 두 식이 같은 직선이어야 하므로 둘째 식의 2배가 첫 식이다 // Both must be the same line, so the first is twice the second
+ a − 1 = 6에서 a = 7 // a − 1 = 6, so a = 7
+ 2b = 6에서 b = 3 // 2b = 6, so b = 3
+ b가 3이 아니면 평행한 두 직선이라 해가 없다 // If b is not 3 the lines are parallel and there is no solution
@g2u5
A 땅에서 기온이 20°C이고 100 m 올라갈 때마다 0.6°C씩 내려갑니다. 높이 x m에서의 기온 y°C를 식으로 쓰고, 기온이 8°C인 곳의 높이를 구하세요. // It is 20°C on the ground, and the temperature drops 0.6°C for every 100 m of height. Write the temperature y°C at height x m, and find the height where it is 8°C.
+ 1 m마다 0.006°C씩 내려간다 // It drops 0.006°C per metre
+ y = −0.006x + 20
+ 8 = −0.006x + 20에서 x = 12 ÷ 0.006 = 2000 (m) // 8 = −0.006x + 20 gives x = 12 ÷ 0.006 = 2000 (m)
T 직선 y = ax + 4와 x축, y축으로 둘러싸인 삼각형의 넓이가 4입니다. a의 값을 모두 구하세요. // The line y = ax + 4 and the two axes enclose a triangle of area 4. Find every value of a.
+ y절편이 4이므로 {1|2} × 4 × (밑변) = 4 // The y-intercept is 4, so {1|2} × 4 × base = 4
+ 밑변은 2이므로 x절편은 2 또는 −2 // The base is 2, so the x-intercept is 2 or −2
+ 2a + 4 = 0에서 a = −2 // 2a + 4 = 0 gives a = −2
+ −2a + 4 = 0에서 a = 2 // −2a + 4 = 0 gives a = 2
A 택시 요금은 기본 4.50달러에 1 km마다 1.80달러입니다. x km를 갈 때의 요금 y달러를 식으로 쓰고, 22.50달러로 갈 수 있는 거리를 구하세요. // A taxi charges $4.50 plus $1.80 per kilometre. Write the fare y dollars for x km, and find how far you can go for $22.50.
+ y = 1.8x + 4.5
+ 22.5 = 1.8x + 4.5에서 1.8x = 18 // 22.5 = 1.8x + 4.5 gives 1.8x = 18
+ x = 18 ÷ 1.8 = 10 (km)
T 두 점 A(1, 2), B(5, 4)를 이은 선분과 직선 y = mx + 1이 만나도록 하는 m의 값의 범위를 구하세요. // Find the range of m for which the line y = mx + 1 meets the segment joining A(1, 2) and B(5, 4).
+ 직선은 언제나 (0, 1)을 지난다 // The line always passes through (0, 1)
+ A를 지날 때 m = 2 − 1 = 1 // Through A: m = 2 − 1 = 1
+ B를 지날 때 5m + 1 = 4에서 m = {3|5} // Through B: 5m + 1 = 4 gives m = {3|5}
+ {3|5} ≤ m ≤ 1
@g2u6
A 평행사변형 모양의 공원 ABCD에 곧은 산책로 AC(30 m)와 BD(40 m)가 점 O에서 만납니다. BC = 22 m일 때, O에서 B, C를 거쳐 다시 O로 돌아오는 거리를 구하고 까닭을 쓰세요. // Park ABCD is a parallelogram. Straight paths AC (30 m) and BD (40 m) cross at O, and BC = 22 m. Find the distance from O to B to C and back to O, with a reason.
+ 평행사변형의 두 대각선은 서로를 이등분한다 // The diagonals of a parallelogram bisect each other
+ OB = 40 ÷ 2 = 20 (m),  OC = 30 ÷ 2 = 15 (m)
+ 20 + 22 + 15 = 57 (m)
T 평행사변형 ABCD에서 ∠A : ∠B = 2 : 3입니다. ∠C의 크기를 구하고, ∠A와 ∠B의 이등분선이 이루는 각의 크기를 구하세요. // In parallelogram ABCD, ∠A : ∠B = 2 : 3. Find ∠C, and find the angle between the bisectors of ∠A and ∠B.
+ ∠A + ∠B = 180°이므로 ∠A = 72°, ∠B = 108° // ∠A + ∠B = 180°, so ∠A = 72° and ∠B = 108°
+ 마주 보는 각은 같으므로 ∠C = 72° // Opposite angles are equal, so ∠C = 72°
+ 이등분선이 AB와 이루는 각은 36°와 54° // The bisectors make 36° and 54° with AB
+ 180 − 36 − 54 = 90 (°)
A 지붕의 옆모습이 AB = AC이고 꼭대기의 각이 110°인 이등변삼각형입니다. 지붕과 바닥 BC가 이루는 각을 구하고, 꼭대기 A에서 BC의 중점 D로 세운 기둥이 바닥과 이루는 각을 까닭과 함께 쓰세요. // A roof seen from the side is an isosceles triangle with AB = AC and a 110° angle at the top. Find the angle between the roof and the base BC. A post joins A to the midpoint D of BC. What angle does it make with the base, and why?
+ (180 − 110) ÷ 2 = 35 (°)
+ △ABD ≡ △ACD (SSS)이므로 ∠ADB = ∠ADC // △ABD ≡ △ACD (SSS), so ∠ADB = ∠ADC
+ 두 각의 합이 180°이므로 각각 90° // They add to 180°, so each is 90°
T 두 대각선의 길이가 12 cm, 16 cm인 마름모가 있습니다. 한 변의 길이가 10 cm일 때, 마주 보는 두 변 사이의 거리를 구하세요. // The diagonals of a rhombus are 12 cm and 16 cm long, and each side is 10 cm. Find the distance between two opposite sides.
+ 두 대각선은 수직이므로 넓이는 12 × 16 ÷ 2 = 96 (cm²) // The diagonals are perpendicular, so the area is 12 × 16 ÷ 2 = 96 (cm²)
+ 넓이는 밑변 × 높이로도 구한다: 10h = 96 // Area is also base × height: 10h = 96
+ h = 9.6 (cm)
@g2u7
A 가로 8 cm, 세로 12 cm인 사진을 모양 그대로 확대하여 가로를 20 cm로 만들었습니다. 새 세로의 길이를 구하고, 잉크가 처음의 몇 배 필요한지 구하세요. (잉크의 양은 넓이에 비례합니다.) // A photo 8 cm wide and 12 cm high is enlarged without changing its shape to a width of 20 cm. Find the new height and how many times as much ink is needed. (Ink is proportional to area.)
+ 닮음비 20 ÷ 8 = 2.5 // Scale factor 20 ÷ 8 = 2.5
+ 세로 12 × 2.5 = 30 (cm) // Height 12 × 2.5 = 30 (cm)
+ 잉크 2.5^2 = 6.25 (배) // Ink 2.5^2 = 6.25 (times)
T 넓이가 75 cm²인 삼각형 ABC에서 변 AB 위의 점 D와 변 AC 위의 점 E가 DE ∥ BC, AD : DB = 2 : 3을 만족합니다. 사각형 DBCE의 넓이를 구하세요. // Triangle ABC has area 75 cm². D on AB and E on AC satisfy DE ∥ BC and AD : DB = 2 : 3. Find the area of quadrilateral DBCE.
+ △ADE ∽ △ABC이고 닮음비는 2 : 5 // △ADE ∽ △ABC with ratio 2 : 5
+ 넓이의 비는 4 : 25 // The areas are in the ratio 4 : 25
+ △ADE = 75 × {4|25} = 12 (cm²)
+ 75 − 12 = 63 (cm²)
A 바닥에 거울을 놓고 깃대를 봅니다. 거울에서 2 m 떨어져 서자 거울 속에 깃대 끝이 보였습니다. 눈높이는 1.6 m이고 거울에서 깃대까지는 9 m입니다. 깃대의 높이를 구하세요. // You place a mirror on the ground. Standing 2 m from it, you see the top of a flagpole in it. Your eyes are 1.6 m high and the pole is 9 m from the mirror. Find the height of the pole.
+ 빛은 거울에서 같은 각으로 꺾이므로 두 직각삼각형은 닮음(AA) // Light leaves the mirror at the same angle, so the two right triangles are similar (AA)
+ h : 1.6 = 9 : 2
+ h = 1.6 × 9 ÷ 2 = 7.2 (m)
T AD ∥ BC인 사다리꼴 ABCD에서 AD = 4 cm, BC = 12 cm이고 두 대각선이 점 O에서 만납니다. O를 지나 BC에 평행한 직선이 AB, DC와 만나는 점을 E, F라 할 때 EF의 길이를 구하세요. // In trapezoid ABCD with AD ∥ BC, AD = 4 cm and BC = 12 cm. The diagonals meet at O. The line through O parallel to BC meets AB at E and DC at F. Find EF.
+ △AOD ∽ △COB이므로 AO : OC = 4 : 12 = 1 : 3 // △AOD ∽ △COB, so AO : OC = 4 : 12 = 1 : 3
+ △ABC에서 EO : BC = AO : AC = 1 : 4, EO = 3 (cm) // In △ABC, EO : BC = AO : AC = 1 : 4, so EO = 3 (cm)
+ 같은 방법으로 OF = 3 (cm) // In the same way OF = 3 (cm)
+ EF = 3 + 3 = 6 (cm)
@g2u8
A 대각선의 길이가 100 cm이고 가로와 세로의 비가 4 : 3인 텔레비전 화면이 있습니다. 가로와 세로의 길이를 구하세요. // A television screen has a diagonal of 100 cm, and its width and height are in the ratio 4 : 3. Find the width and the height.
+ 가로 4k, 세로 3k라 하면 16k^2 + 9k^2 = 100^2 // Let them be 4k and 3k: 16k^2 + 9k^2 = 100^2
+ 25k^2 = 10000에서 k = 20 // 25k^2 = 10000 gives k = 20
+ 가로 80 cm, 세로 60 cm // Width 80 cm, height 60 cm
T AD = 10 cm, AB = 6 cm인 직사각형 종이 ABCD를 꼭짓점 A를 지나는 선분 AE를 따라 접었더니 D가 변 BC 위의 점 P에 왔습니다. E가 변 CD 위에 있을 때 DE의 길이를 구하세요. // Rectangular paper ABCD has AD = 10 cm and AB = 6 cm. It is folded along AE, with E on side CD, so that D lands on point P of side BC. Find DE.
+ AP = AD = 10이므로 BP = √(100 − 36) = 8 // AP = AD = 10, so BP = √(100 − 36) = 8
+ PC = 10 − 8 = 2
+ DE = PE = x라 하면 x^2 = (6 − x)^2 + 2^2 // Let DE = PE = x: x^2 = (6 − x)^2 + 2^2
+ 12x = 40에서 x = {10|3} (cm) // 12x = 40 gives x = {10|3} (cm)
A 안쪽 치수가 30 cm, 40 cm, 120 cm인 직육면체 상자에 길이 125 cm인 낚싯대를 넣을 수 있나요? 계산으로 설명하세요. // Can a 125 cm fishing rod fit in a box that measures 30 cm by 40 cm by 120 cm inside? Explain with a calculation.
+ 바닥의 대각선 √(30^2 + 40^2) = 50 (cm) // Diagonal of the base √(30^2 + 40^2) = 50 (cm)
+ 상자의 대각선 √(50^2 + 120^2) = 130 (cm) // Diagonal of the box √(50^2 + 120^2) = 130 (cm)
+ 125 < 130이므로 비스듬히 넣을 수 있다 // 125 < 130, so it fits on a slant
T 빗변의 길이가 29 cm이고 둘레가 70 cm인 직각삼각형의 넓이를 구하세요. 두 변의 길이를 따로 구하지 않아도 됩니다. // A right triangle has hypotenuse 29 cm and perimeter 70 cm. Find its area. You do not need to find the two legs separately.
+ a + b = 70 − 29 = 41,  a^2 + b^2 = 29^2 = 841
+ (a + b)^2 = a^2 + 2ab + b^2이므로 2ab = 1681 − 841 = 840 // (a + b)^2 = a^2 + 2ab + b^2, so 2ab = 1681 − 841 = 840
+ 넓이 ab ÷ 2 = 420 ÷ 2 = 210 (cm²) // Area ab ÷ 2 = 420 ÷ 2 = 210 (cm²)
@g2u9
A 학교 가는 길에 신호등이 두 개 있습니다. 멈추지 않고 지나갈 확률이 첫째는 0.6, 둘째는 0.5이고 서로 영향을 주지 않습니다. 한 번도 멈추지 않을 확률과 적어도 한 번 멈출 확률을 구하세요. // There are two traffic lights on the way to school. You get through the first without stopping with probability 0.6 and the second with probability 0.5, independently. Find the probability of never stopping, and of stopping at least once.
+ 0.6 × 0.5 = 0.3
+ 적어도 한 번은 '한 번도 멈추지 않음'의 반대 // “At least once” is the opposite of “never”
+ 1 − 0.3 = 0.7
T 주사위를 두 번 던져 처음 나온 눈을 a, 두 번째 눈을 b라 합니다. 방정식 ax = b의 해가 정수일 확률을 구하세요. // A die is rolled twice, giving a and then b. Find the probability that the equation ax = b has an integer solution.
+ x = {b|a} 이므로 b가 a의 배수여야 한다 // x = {b|a}, so b must be a multiple of a
+ a = 1, 2, 3, 4, 5, 6일 때 b는 6, 3, 2, 1, 1, 1가지 // For a = 1, 2, 3, 4, 5, 6 there are 6, 3, 2, 1, 1, 1 values of b
+ 6 + 3 + 2 + 1 + 1 + 1 = 14
+ {14|36} = {7|18}
A 제비 10개 가운데 당첨 제비가 3개 있습니다. 두 사람이 차례로 하나씩 뽑고 뽑은 제비는 다시 넣지 않습니다. 둘 다 당첨되지 않을 확률과 적어도 한 명이 당첨될 확률을 구하세요. // There are 10 tickets and 3 of them win. Two people draw one each in turn without putting it back. Find the probability that neither wins, and that at least one wins.
+ 첫 사람이 당첨되지 않을 확률 {7|10} // First person does not win: {7|10}
+ 둘 다 당첨되지 않을 확률 {7|10} × {6|9} = {7|15} // Neither wins: {7|10} × {6|9} = {7|15}
+ 1 − {7|15} = {8|15}
T 1부터 20까지의 수가 적힌 카드에서 한 장을 뽑을 때, 3의 배수도 5의 배수도 아닐 확률을 구하세요. 두 가지를 그냥 더해서 빼면 왜 틀리는지도 설명하세요. // One card is drawn from cards numbered 1 to 20. Find the probability that it is neither a multiple of 3 nor a multiple of 5. Explain why simply adding the two counts would be wrong.
+ 3의 배수는 6장, 5의 배수는 4장 // 6 multiples of 3 and 4 multiples of 5
+ 15는 두 번 세어졌으므로 6 + 4 − 1 = 9장 // 15 is counted twice, so 6 + 4 − 1 = 9 cards
+ 20 − 9 = 11장이므로 {11|20} // 20 − 9 = 11 cards, so {11|20}
@g3u1
A 넓이가 50 cm²인 정사각형 타일과 18 cm²인 정사각형 타일을 옆으로 나란히 붙였습니다. 전체 가로의 길이와 두 타일의 한 변의 차를 근호로 나타내세요. // A square tile of area 50 cm² is placed side by side with a square tile of area 18 cm². Write the total width and the difference between their sides using radicals.
+ √(50) = 5√(2),  √(18) = 3√(2)
+ 가로 5√(2) + 3√(2) = 8√(2) (cm) // Width 5√(2) + 3√(2) = 8√(2) (cm)
+ 차 5√(2) − 3√(2) = 2√(2) (cm) // Difference 5√(2) − 3√(2) = 2√(2) (cm)
T √(60n)과 √({60|n})이 모두 자연수가 되게 하는 자연수 n을 모두 구하세요. // Find every natural number n for which √(60n) and √({60|n}) are both natural numbers.
+ 60 = 2^2 × 3 × 5
+ 60 ÷ n이 제곱수이려면 60 ÷ n = 1 또는 4 // For 60 ÷ n to be a square, 60 ÷ n = 1 or 4
+ n = 60 또는 n = 15 // n = 60 or n = 15
+ √(60 × 15) = 30, √(60 × 60) = 60이므로 둘 다 된다 // √(60 × 15) = 30 and √(60 × 60) = 60, so both work
A 길이가 L m인 진자가 한 번 왔다 갔다 하는 데 걸리는 시간은 약 2√(L)초입니다. L = 8일 때의 시간을 근호로 나타내고, 6초가 걸리는 진자의 길이를 구하세요. // A pendulum L m long takes about 2√(L) seconds for one full swing. Write the time for L = 8 in simplest radical form, and find the length that takes 6 seconds.
+ 2√(8) = 2 × 2√(2) = 4√(2) (초) // 2√(8) = 2 × 2√(2) = 4√(2) (seconds)
+ 2√(L) = 6에서 √(L) = 3 // 2√(L) = 6 gives √(L) = 3
+ L = 3^2 = 9 (m)
T x = √(5) + 2, y = √(5) − 2일 때 {x|y} + {y|x} 의 값을 구하세요. // Given x = √(5) + 2 and y = √(5) − 2, find the value of {x|y} + {y|x}.
+ x + y = 2√(5),  xy = 5 − 4 = 1
+ {x|y} + {y|x} = {x^2 + y^2|xy}
+ x^2 + y^2 = (x + y)^2 − 2xy = 20 − 2 = 18
+ 18 ÷ 1 = 18
@g3u2
A 한 변이 x m인 정사각형 텃밭의 가로를 5 m 늘리고 세로를 3 m 줄였습니다. 새 넓이를 전개한 식으로 쓰고, x = 20일 때 넓이가 얼마나 변했는지 구하세요. // A square garden of side x m is made 5 m longer and 3 m narrower. Write the new area in expanded form, and find how much the area changes when x = 20.
+ (x + 5)(x − 3) = x^2 + 2x − 15
+ 변한 넓이는 2x − 15 // The change is 2x − 15
+ 2 × 20 − 15 = 25 (m²) 늘어난다 // 2 × 20 − 15 = 25 (m²) more
T x^2 + kx + 24가 계수가 정수인 두 일차식의 곱으로 인수분해되게 하는 자연수 k를 모두 구하세요. // Find every natural number k for which x^2 + kx + 24 factors into two linear factors with integer coefficients.
+ (x + a)(x + b)에서 ab = 24, k = a + b // In (x + a)(x + b), ab = 24 and k = a + b
+ k가 양수이므로 a, b는 모두 양수 // k is positive, so a and b are both positive
+ (1, 24), (2, 12), (3, 8), (4, 6)
+ k = 25, 14, 11, 10
A 직사각형 모양 벽의 넓이가 (6x^2 + 11x + 3) m²이고 가로가 (3x + 1) m입니다. 세로와 둘레를 x의 식으로 나타내세요. // A rectangular wall has area (6x^2 + 11x + 3) m² and width (3x + 1) m. Write its height and its perimeter in terms of x.
+ 6x^2 + 11x + 3 = (3x + 1)(2x + 3)
+ 세로는 (2x + 3) m // The height is (2x + 3) m
+ 둘레 2(3x + 1 + 2x + 3) = 10x + 8 (m) // Perimeter 2(3x + 1 + 2x + 3) = 10x + 8 (m)
T 두 양수 a, b에 대하여 a − b = 4, a^2 + b^2 = 58입니다. 곱셈 공식을 이용하여 ab와 a + b의 값을 구하세요. // For positive numbers a and b, a − b = 4 and a^2 + b^2 = 58. Use expansion formulas to find ab and a + b.
+ (a − b)^2 = a^2 + b^2 − 2ab이므로 16 = 58 − 2ab // (a − b)^2 = a^2 + b^2 − 2ab, so 16 = 58 − 2ab
+ ab = 21
+ (a + b)^2 = 58 + 2 × 21 = 100
+ a, b가 양수이므로 a + b = 10 // a and b are positive, so a + b = 10
@g3u3
A 가로가 세로보다 4 m 긴 직사각형 텃밭의 넓이가 96 m²입니다. 이차방정식을 세워 가로와 세로의 길이를 구하세요. // A rectangular garden is 4 m longer than it is wide, and its area is 96 m². Set up a quadratic equation and find its length and width.
+ x(x + 4) = 96
+ x^2 + 4x − 96 = 0에서 (x − 8)(x + 12) = 0 // x^2 + 4x − 96 = 0 gives (x − 8)(x + 12) = 0
+ x > 0이므로 세로 8 m, 가로 12 m // x > 0, so it is 8 m wide and 12 m long
T 연속한 두 양의 홀수의 제곱의 합이 130입니다. 두 홀수를 구하세요. // The squares of two consecutive positive odd numbers add to 130. Find the two numbers.
+ x^2 + (x + 2)^2 = 130
+ 2x^2 + 4x − 126 = 0에서 x^2 + 2x − 63 = 0 // 2x^2 + 4x − 126 = 0, so x^2 + 2x − 63 = 0
+ (x − 7)(x + 9) = 0
+ x > 0이므로 7과 9. 확인: 49 + 81 = 130 // x > 0, so 7 and 9. Check: 49 + 81 = 130
A 25 m 높이의 옥상에서 위로 던진 공의 t초 뒤 높이는 h = −5t^2 + 20t + 25 (m)입니다. 공의 높이가 40 m인 때와 땅에 닿는 때를 구하세요. // A ball is thrown upward from a 25 m roof. Its height after t seconds is h = −5t^2 + 20t + 25 (m). Find when it is 40 m high and when it lands.
+ −5t^2 + 20t + 25 = 40에서 t^2 − 4t + 3 = 0 // −5t^2 + 20t + 25 = 40 gives t^2 − 4t + 3 = 0
+ t = 1, 3: 던진 지 1초 뒤와 3초 뒤 // t = 1, 3: after 1 second and after 3 seconds
+ h = 0에서 t^2 − 4t − 5 = 0, (t − 5)(t + 1) = 0 // h = 0 gives t^2 − 4t − 5 = 0, (t − 5)(t + 1) = 0
+ t > 0이므로 5초 뒤 // t > 0, so after 5 seconds
T x에 대한 이차방정식 x^2 + (k − 2)x + 9 = 0이 중근을 갖게 하는 k의 값을 모두 구하고, 그때의 중근을 각각 구하세요. // The equation x^2 + (k − 2)x + 9 = 0 has a double root. Find every possible k and the double root in each case.
+ 완전제곱식 (x ± 3)^2이어야 하므로 k − 2 = ±6 // It must be (x ± 3)^2, so k − 2 = ±6
+ k = 8 또는 k = −4 // k = 8 or k = −4
+ k = 8이면 (x + 3)^2 = 0, x = −3 // k = 8: (x + 3)^2 = 0, x = −3
+ k = −4이면 (x − 3)^2 = 0, x = 3 // k = −4: (x − 3)^2 = 0, x = 3
@g3u4
A 분수의 물줄기가 땅의 한 점에서 나와 포물선을 그리며 8 m 떨어진 곳에 떨어집니다. 가장 높은 곳은 4 m입니다. 나온 곳을 원점으로 하여 물줄기의 식을 구하고, 높이가 1.75 m인 곳은 나온 곳에서 몇 m 떨어졌는지 모두 구하세요. // Water from a fountain leaves the ground, follows a parabola and lands 8 m away. Its highest point is 4 m. Taking the start as the origin, find the equation of the path and every horizontal distance where the height is 1.75 m.
+ 꼭짓점은 (4, 4): y = a(x − 4)^2 + 4 // The vertex is (4, 4): y = a(x − 4)^2 + 4
+ (0, 0)을 지나므로 a = −{1|4} // It passes through (0, 0), so a = −{1|4}
+ −{1|4}(x − 4)^2 + 4 = 1.75에서 (x − 4)^2 = 9 // −{1|4}(x − 4)^2 + 4 = 1.75 gives (x − 4)^2 = 9
+ x = 1, 7이므로 1 m와 7 m // x = 1, 7, so at 1 m and 7 m
T 이차함수 y = x^2 − 4x + 1의 그래프를 오른쪽으로 3만큼, 아래로 2만큼 옮겼습니다. 옮긴 그래프의 꼭짓점과 y축과 만나는 점의 y좌표를 구하세요. // The graph of y = x^2 − 4x + 1 is moved 3 units right and 2 units down. Find the vertex of the new graph and the y-coordinate where it crosses the y-axis.
+ y = (x − 2)^2 − 3이므로 처음 꼭짓점은 (2, −3) // y = (x − 2)^2 − 3, so the vertex starts at (2, −3)
+ 옮기면 꼭짓점은 (5, −5) // After the move it is (5, −5)
+ y = (x − 5)^2 − 5
+ x = 0일 때 y = 25 − 5 = 20 // At x = 0, y = 25 − 5 = 20
A 공연 표가 10달러일 때 200명이 옵니다. 값을 1달러 올릴 때마다 10명씩 줄어듭니다. 수입이 가장 많아지는 표의 값과 그때의 수입을 구하세요. // At $10 a ticket, 200 people come to a show. Each $1 increase loses 10 people. Find the ticket price that gives the greatest revenue, and that revenue.
+ x달러 올리면 수입은 (10 + x)(200 − 10x) // After an increase of x dollars, revenue is (10 + x)(200 − 10x)
+ = −10x^2 + 100x + 2000
+ = −10(x − 5)^2 + 2250
+ x = 5, 표 값 15달러일 때 2250달러 // At x = 5 the price is $15 and the revenue is $2250
T 차가 12인 두 수가 있습니다. 두 수의 곱이 가장 작을 때 두 수와 그 곱을 구하고, 곱이 끝없이 작아질 수 없는 까닭을 설명하세요. // Two numbers differ by 12. Find the numbers that make their product as small as possible, and that product. Explain why the product cannot keep getting smaller.
+ 두 수를 x, x + 12라 하면 곱은 x^2 + 12x // Call them x and x + 12: the product is x^2 + 12x
+ = (x + 6)^2 − 36
+ x = −6일 때 가장 작다: 두 수는 −6과 6, 곱은 −36 // Smallest at x = −6: the numbers are −6 and 6 with product −36
+ (x + 6)^2은 0보다 작아질 수 없으므로 −36보다 작아지지 않는다 // (x + 6)^2 is never below 0, so the product is never below −36
@g3u5
A 길이가 50 m인 연줄이 팽팽하고 땅과 40°를 이룹니다. 줄을 잡은 손의 높이가 1.5 m일 때 연의 높이를 구하세요. (sin 40° = 0.64) // A kite string 50 m long is tight and makes a 40° angle with the ground. The hand holding it is 1.5 m high. How high is the kite? (sin 40° = 0.64)
+ 손에서 연까지의 높이는 50 × sin 40° // Height above the hand is 50 × sin 40°
+ 50 × 0.64 = 32 (m)
+ 32 + 1.5 = 33.5 (m)
T 바다 위 30 m 높이의 등대에서 같은 방향에 있는 두 배를 내려다본 각이 각각 45°와 30°입니다. 두 배 사이의 거리를 구하세요. // From a lighthouse 30 m above the sea, two boats in the same direction are seen at angles of depression 45° and 30°. Find the distance between the boats.
+ 가까운 배: 30 ÷ tan 45° = 30 (m) // Nearer boat: 30 ÷ tan 45° = 30 (m)
+ 먼 배: 30 ÷ tan 30° = 30√(3) (m) // Farther boat: 30 ÷ tan 30° = 30√(3) (m)
+ 30√(3) − 30 (m), 약 22 m // 30√(3) − 30 (m), about 22 m
A 길이가 6 m인 사다리는 땅과 75°를 이룰 때 가장 안전합니다. 사다리의 아래 끝을 벽에서 얼마나 떼어 놓아야 하고, 위 끝은 얼마나 높은 곳에 닿나요? (cos 75° = 0.26, sin 75° = 0.97) // A 6 m ladder is safest at 75° to the ground. How far from the wall should its foot be, and how high does it reach? (cos 75° = 0.26, sin 75° = 0.97)
+ 벽까지의 거리 6 × cos 75° = 6 × 0.26 // Distance from the wall 6 × cos 75° = 6 × 0.26
+ = 1.56 (m)
+ 닿는 높이 6 × 0.97 = 5.82 (m) // Height reached 6 × 0.97 = 5.82 (m)
T ∠C = 90°인 직각삼각형 ABC에서 sin A = {5|13} 이고 AB = 26 cm입니다. 삼각형의 둘레와 tan B를 구하세요. // In right triangle ABC with ∠C = 90°, sin A = {5|13} and AB = 26 cm. Find the perimeter and tan B.
+ BC = 26 × {5|13} = 10 (cm)
+ AC = √(26^2 − 10^2) = 24 (cm)
+ 둘레 26 + 10 + 24 = 60 (cm) // Perimeter 26 + 10 + 24 = 60 (cm)
+ tan B = {24|10} = {12|5}
@g3u6
A 둥근 창문을 가로지르는 유리 경계선의 길이가 16 cm이고, 창문의 중심에서 이 선까지의 거리가 6 cm입니다. 창문의 반지름과, 나뉜 두 조각 가운데 작은 조각의 가장 긴 높이를 구하세요. // A glass seam 16 cm long crosses a round window, 6 cm from its centre. Find the radius of the window and the greatest height of the smaller piece.
+ 중심에서 현에 내린 수선은 현을 이등분하므로 8 cm // The perpendicular from the centre halves the chord: 8 cm
+ 반지름 √(8^2 + 6^2) = 10 (cm) // Radius √(8^2 + 6^2) = 10 (cm)
+ 10 − 6 = 4 (cm)
T 원 밖의 점 P에서 그은 두 접선의 접점이 A, B이고 ∠APB = 50°입니다. 점 C가 원 위에서 P의 반대쪽 호 AB 위에 있을 때 ∠ACB의 크기를 구하세요. // Tangents from an outside point P touch a circle at A and B, and ∠APB = 50°. Point C is on arc AB on the far side from P. Find ∠ACB.
+ 접선과 반지름은 수직: ∠PAO = ∠PBO = 90° // Tangent and radius are perpendicular: ∠PAO = ∠PBO = 90°
+ ∠AOB = 360° − 90° − 90° − 50° = 130°
+ 원주각은 중심각의 반: ∠ACB = 65° // The inscribed angle is half the central angle: ∠ACB = 65°
A 둥근 광장의 가장자리에 단 카메라에서 광장 가장자리의 40 m 길이 무대(현)가 꼭 30°의 각으로 보입니다. 광장의 반지름을 구하고, 카메라를 가장자리의 다른 곳(무대의 같은 쪽)으로 옮기면 각이 어떻게 되는지 쓰세요. // From a camera on the edge of a round plaza, a 40 m stage that is a chord of the plaza is seen at an angle of exactly 30°. Find the radius of the plaza. What happens to the angle if the camera moves along the edge on the same side of the stage?
+ 중심각은 원주각의 2배인 60° // The central angle is twice 30°, which is 60°
+ 두 반지름과 무대는 정삼각형을 이루므로 반지름은 40 m // The two radii and the stage make an equilateral triangle, so the radius is 40 m
+ 같은 호에 대한 원주각이므로 그대로 30° // Inscribed angles on the same arc are equal, so it stays 30°
T 반지름이 9 cm, 4 cm인 두 원이 밖에서 접하면서 한 직선 위에 놓여 있습니다. 두 원이 직선과 만나는 두 점 사이의 거리를 구하세요. // Two circles of radius 9 cm and 4 cm rest on a line and touch each other from outside. Find the distance between the points where they touch the line.
+ 중심 사이의 거리는 9 + 4 = 13 (cm) // The centres are 9 + 4 = 13 (cm) apart
+ 중심의 높이의 차는 9 − 4 = 5 (cm) // Their heights differ by 9 − 4 = 5 (cm)
+ 직각삼각형에서 √(13^2 − 5^2) = 12 (cm) // In the right triangle, √(13^2 − 5^2) = 12 (cm)
@g3u7
A 두 학생의 다섯 번의 쪽지 시험 점수입니다. 민지: 7, 8, 8, 8, 9. 준호: 5, 7, 8, 9, 11. 평균과 분산을 구하고, 누구의 점수가 더 고른지 말하세요. // Two students' scores on five quizzes are: Minji 7, 8, 8, 8, 9 and Junho 5, 7, 8, 9, 11. Find each mean and variance, and say whose scores are more consistent.
+ 평균은 둘 다 40 ÷ 5 = 8 // Both means are 40 ÷ 5 = 8
+ 민지의 분산 (1 + 0 + 0 + 0 + 1) ÷ 5 = 0.4 // Minji's variance (1 + 0 + 0 + 0 + 1) ÷ 5 = 0.4
+ 준호의 분산 (9 + 1 + 0 + 1 + 9) ÷ 5 = 4 // Junho's variance (9 + 1 + 0 + 1 + 9) ÷ 5 = 4
+ 분산이 작은 민지의 점수가 더 고르다 // Minji's variance is smaller, so Minji is more consistent
T 네 수의 평균이 5이고 분산이 6입니다. 네 수를 모두 2배 하고 1을 더하면 평균과 분산은 어떻게 되는지 구하고 까닭을 설명하세요. // Four numbers have mean 5 and variance 6. Each is doubled and then 1 is added. Find the new mean and variance, and explain.
+ 평균 2 × 5 + 1 = 11 // Mean 2 × 5 + 1 = 11
+ 1을 더해도 평균과의 차는 그대로이고, 2배 하면 편차가 2배가 된다 // Adding 1 does not change distances from the mean. Doubling doubles each deviation
+ 분산은 편차의 제곱의 평균이므로 2^2 = 4배: 4 × 6 = 24 // Variance averages the squared deviations, so it is 2^2 = 4 times as large: 4 × 6 = 24
A 공부 시간(x시간)과 점수(y점)의 산점도에 두 점 (1, 60), (4, 75)를 지나는 추세선을 그었습니다. 추세선의 식을 구하고 6시간 공부했을 때의 점수를 예상하세요. 30시간일 때는 왜 믿을 수 없나요? // A trend line on a scatter plot of study time (x hours) and mark (y) passes through (1, 60) and (4, 75). Find its equation and predict the mark for 6 hours. Why can you not trust it for 30 hours?
+ 기울기 (75 − 60) ÷ (4 − 1) = 5 // Slope (75 − 60) ÷ (4 − 1) = 5
+ y = 5x + 55
+ 5 × 6 + 55 = 85 (점) // 5 × 6 + 55 = 85 (marks)
+ 30시간이면 205점이 되어 말이 안 된다. 자료에서 멀리 벗어난 예측이다 // At 30 hours it gives 205, which is impossible. That is far outside the data
T 다섯 수 3, 5, 6, 8, x의 평균과 중앙값이 같습니다. 자연수 x를 모두 구하세요. // The mean and median of 3, 5, 6, 8 and x are equal. Find every natural number x.
+ 평균은 {22 + x|5} // The mean is {22 + x|5}
+ x ≤ 5이면 중앙값은 5: 22 + x = 25에서 x = 3 // If x ≤ 5 the median is 5: 22 + x = 25 gives x = 3
+ x ≥ 6이면 중앙값은 6: 22 + x = 30에서 x = 8 // If x ≥ 6 the median is 6: 22 + x = 30 gives x = 8
+ x = 3, 8
`);
