/* 서술형 연습 10문제 (중3 1~4단원) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@g3u1
= 근호가 있는 식의 계산 // Calculating with radicals
A √(75) − 2√(48) + {9|√(3)}을 간단히 하세요. // Simplify √(75) − 2√(48) + {9|√(3)}.
+ √(75) = 5√(3)
+ 2√(48) = 2 × 4√(3) = 8√(3)
+ {9|√(3)} = {9√(3)|3} = 3√(3)
+ 5√(3) − 8√(3) + 3√(3) = 0
= 제곱근의 크기 비교 // Comparing square roots
A 세 수 4, √(17), 3 + √(2)의 크기를 비교하여 작은 것부터 쓰세요. 계산기를 쓰지 않고 까닭을 보이세요. // Put 4, √(17) and 3 + √(2) in order from least to greatest. Do not use a calculator, and show your reasons.
+ 4 = √(16) < √(17)
+ 1.4^2 = 1.96이므로 √(2) > 1.4, 3 + √(2) > 4.4 // 1.4^2 = 1.96, so √(2) > 1.4 and 3 + √(2) > 4.4
+ 4.2^2 = 17.64이므로 √(17) < 4.2 // 4.2^2 = 17.64, so √(17) < 4.2
+ 4 < √(17) < 3 + √(2)
= √(a^2)은 늘 a일까 // Is √(a^2) always a?
C 친구가 “제곱하고 근호를 씌우면 처음 수로 돌아오니까 √(a^2) = a야.”라고 말합니다. a = −5를 넣어 틀린 점을 보이고 바른 식을 설명하세요. // A friend says, “Squaring and then taking the root brings you back, so √(a^2) = a.” Use a = −5 to show what is wrong, and explain the correct statement.
+ √((−5)^2) = √(25) = 5, −5가 아님 // √((−5)^2) = √(25) = 5, not −5
+ 근호는 음이 아닌 제곱근만 나타냄 // The root sign means only the non-negative square root
+ a ≥ 0이면 a, a < 0이면 −a // It equals a when a ≥ 0 and −a when a < 0
+ 곧 a의 절댓값 // In other words, the absolute value of a
= 정사각형 두 개를 하나로 // Two squares into one
A 한 변이 3 cm와 5 cm인 정사각형 종이를 잘라 붙여 넓이가 같은 큰 정사각형 하나를 만듭니다. 큰 정사각형의 한 변과 둘레를 구하고, 한 변이 5와 6 가운데 어느 자연수에 더 가까운지 쓰세요. // Square papers with sides 3 cm and 5 cm are cut and joined into one larger square. Find its side and perimeter, and decide whether the side is closer to 5 or 6.
~ gr; -0.5,8.5,-0.5,5.5; =; !; G0,0,8,0; G0,0,0,3; G0,3,3,3; G3,0,3,5; G3,5,8,5; G8,5,8,0; t0.9,1.3,9; t4.9,2.3,25
+ 넓이 9 + 25 = 34 // Area: 9 + 25 = 34
+ 한 변 √(34) cm, 둘레 4√(34) cm // Side √(34) cm, perimeter 4√(34) cm
+ 5.5^2 = 30.25 < 34
+ 5.5보다 크므로 6에 더 가까움 // It is more than 5.5, so it is closer to 6
= √2는 유리수가 아니다 // √2 is not rational
T √(2) = {a|b} (a, b는 서로소인 자연수)라고 가정하면 어떤 모순이 생기는지 보여, √(2)가 유리수가 아님을 설명하세요. // Suppose √(2) = {a|b}, where a and b are natural numbers with no common factor. Show the contradiction this leads to, so that √(2) cannot be rational.
+ 제곱하면 a^2 = 2b^2 // Squaring gives a^2 = 2b^2
+ a^2이 짝수이므로 a도 짝수, a = 2k // a^2 is even, so a is even: a = 2k
+ 4k^2 = 2b^2에서 b^2 = 2k^2, b도 짝수 // 4k^2 = 2b^2 gives b^2 = 2k^2, so b is even too
+ a와 b가 모두 짝수이면 서로소라는 가정에 모순 // Both even contradicts having no common factor
= 분모의 유리화 // Rationalizing the denominator
C {1|√(5) − √(3)}의 분모를 유리화할 때 √(5) − √(3)이 아니라 √(5) + √(3)을 곱하는 까닭을 설명하고, 계산을 끝까지 하세요. // Explain why you multiply by √(5) + √(3), not √(5) − √(3), to rationalize {1|√(5) − √(3)}. Then finish the calculation.
+ (√(5) − √(3))^2에는 √(15)가 남아 근호가 없어지지 않음 // (√(5) − √(3))^2 still contains √(15), so the radical does not disappear
+ 합과 차의 곱은 제곱의 차가 되어 근호가 사라짐 // A sum times a difference gives a difference of squares, with no radicals
+ (√(5) − √(3))(√(5) + √(3)) = 5 − 3 = 2
+ 답은 {√(5) + √(3)|2} // The answer is {√(5) + √(3)|2}
= 바다에서 보이는 거리 // How far can you see?
A 해발 h m에서 보이는 수평선까지의 거리는 약 √(13h) km입니다. 높이 52 m인 등대와 208 m인 언덕에서 보이는 거리를 각각 구하고, 높이가 4배일 때 거리가 몇 배인지 쓰세요. // From h metres above sea level you can see about √(13h) km to the horizon. Find the distance from a 52 m lighthouse and from a 208 m hill. How does the distance change when the height is 4 times as large?
+ 등대 √(13 × 52) = √(676) = 26 km // Lighthouse: √(13 × 52) = √(676) = 26 km
+ 언덕 √(13 × 208) = √(2704) = 52 km // Hill: √(13 × 208) = √(2704) = 52 km
+ 높이가 208 ÷ 52 = 4배 // The height is 208 ÷ 52 = 4 times as large
+ 거리는 √(4) = 2배 // The distance is √(4) = 2 times as large
= 자연수가 되는 근호 // When a root is a natural number
T √(72n)이 자연수가 되는 가장 작은 자연수 n과, √(60 − n)이 자연수가 되는 자연수 n의 개수를 구하세요. // Find the smallest natural number n for which √(72n) is a natural number. Then find how many natural numbers n make √(60 − n) a natural number.
+ 72 = 2^3 × 3^2
+ 2가 하나 더 있어야 하므로 n = 2, √(144) = 12 // One more 2 is needed, so n = 2 and √(144) = 12
+ 60 − n이 60보다 작은 제곱수여야 함: 1, 4, 9, 16, 25, 36, 49 // 60 − n must be a perfect square below 60: 1, 4, 9, 16, 25, 36, 49
+ n은 7개 // There are 7 values of n
= 정사각형 타일 벽 // A wall of square tiles
R 넓이가 8 cm²인 작은 타일과 넓이가 18 cm²인 큰 타일이 있습니다. 모두 정사각형입니다. // Small square tiles have area 8 cm² and large square tiles have area 18 cm².
?A 두 타일을 나란히 놓았을 때 전체 가로를 간단히 나타내세요. // Find the total width of one small and one large tile side by side, in simplest form.
+ √(8) = 2√(2), √(18) = 3√(2)
+ 2√(2) + 3√(2) = 5√(2) cm
+ √(26)이 아님 // It is not √(26)
?T 작은 타일만 한 줄로 놓은 길이와 큰 타일만 한 줄로 놓은 길이가 같아지는 가장 적은 장수를 구하고, 그 길이가 25 cm를 넘는지 판단하세요. // Find the smallest numbers of tiles for which a row of only small tiles is as long as a row of only large tiles. Is that length more than 25 cm?
+ 2√(2) × a = 3√(2) × b에서 2a = 3b // 2√(2) × a = 3√(2) × b gives 2a = 3b
+ 가장 작은 경우 a = 3, b = 2 // The smallest case is a = 3, b = 2
+ 길이 6√(2) = √(72) // Length 6√(2) = √(72)
+ 72 < 625이므로 25 cm보다 짧음 // 72 < 625, so it is shorter than 25 cm
?C √(8) + √(18) = √(26)이라고 쓴 친구에게 왜 틀렸는지 타일 그림이나 수로 설명하세요. // Explain, using the tiles or numbers, to a friend who wrote √(8) + √(18) = √(26).
+ √(26)은 5와 6 사이, 5.1쯤 // √(26) is between 5 and 6, about 5.1
+ 5√(2) = √(50)은 7.1쯤이라 다름 // 5√(2) = √(50) is about 7.1, so they differ
+ 넓이를 더하는 것과 변의 길이를 더하는 것은 다름 // Adding areas is not the same as adding side lengths
= 흔들리는 진자 // A swinging pendulum
R 길이가 L m인 진자가 한 번 왔다 갔다 하는 시간은 약 2√(L)초입니다. // A pendulum L metres long takes about 2√(L) seconds for one full swing.
?A 길이가 0.25 m, 1 m, 2 m인 진자의 시간을 구하고, 유리수와 무리수로 나누세요. // Find the time for pendulums of length 0.25 m, 1 m and 2 m, and sort the answers into rational and irrational numbers.
+ 2√(0.25) = 1초, 2√(1) = 2초 // 2√(0.25) = 1 s and 2√(1) = 2 s
+ 2√(2)초 // 2√(2) s
+ 1과 2는 유리수, 2√(2)는 무리수 // 1 and 2 are rational; 2√(2) is irrational
?T 한 번 흔들리는 데 3초 걸리는 진자의 길이를 구하고, 길이를 1 m 늘이면 시간이 얼마나 늘어나는지 소수 둘째 자리까지 어림하세요. √(13) ≈ 3.606 // Find the length of a pendulum that takes 3 seconds. If it is made 1 m longer, about how much longer is each swing, to two decimal places? √(13) ≈ 3.606
+ 2√(L) = 3에서 √(L) = 1.5 // 2√(L) = 3 gives √(L) = 1.5
+ L = 1.5^2 = 2.25 m
+ 새 시간 2√(3.25) = √(13) ≈ 3.606 // New time: 2√(3.25) = √(13) ≈ 3.606
+ 약 0.61초 늘어남 // About 0.61 s longer
?C 길이가 2배일 때 시간이 2배가 되지 않는 까닭과, 시간을 2배로 하려면 어떻게 해야 하는지 설명하세요. // Explain why doubling the length does not double the time, and what you must do to double the time.
+ 2√(2L) = √(2) × 2√(L)이므로 약 1.4배 // 2√(2L) = √(2) × 2√(L), so about 1.4 times as long
+ 근호 안에서 4배가 되어야 밖에서 2배 // A factor of 4 inside the root becomes 2 outside
+ 길이를 4배로 늘여야 함 // The length must be 4 times as large
@g3u2
= 차례로 인수분해 // Factoring step by step
A 다음을 인수분해하세요.  ① 3x^2 − 12x + 12  ② 6x^2 − x − 2 // Factor completely.  ① 3x^2 − 12x + 12  ② 6x^2 − x − 2
+ ① 공통인수 3을 먼저 묶음: 3(x^2 − 4x + 4) // ① Take out the common factor first: 3(x^2 − 4x + 4)
+ 3(x − 2)^2
+ ② 곱이 −12, 합이 −1인 두 수는 −4와 3: 6x^2 − 4x + 3x − 2 // ② Product −12 and sum −1 give −4 and 3: 6x^2 − 4x + 3x − 2
+ (3x − 2)(2x + 1)
= 곱셈 공식으로 빠르게 // Quick products
A 곱셈 공식을 써서 계산하세요.  ① 103 × 97  ② 1.02^2  ③ 58^2 − 42^2 // Use product formulas.  ① 103 × 97  ② 1.02^2  ③ 58^2 − 42^2
+ ① (100 + 3)(100 − 3) = 10000 − 9 = 9991
+ ② (1 + 0.02)^2 = 1 + 0.04 + 0.0004 = 1.0404
+ ③ (58 + 42)(58 − 42) = 100 × 16 = 1600
= (a + b)^2과 a^2 + b^2 // (a + b)^2 and a^2 + b^2
C (a + b)^2 = a^2 + b^2이라고 쓴 친구에게 넓이 그림과 수의 예를 써서 잘못을 설명하세요. // A friend wrote (a + b)^2 = a^2 + b^2. Explain the mistake with an area picture and a number example.
~ gr; -0.5,7.5,-0.5,7.5; =; !; G0,0,7,0; G7,0,7,7; G7,7,0,7; G0,7,0,0; G4,0,4,7; G0,4,7,4; t1.5,2,a²; t4.8,2,ab; t1.3,5.5,ab; t5,5.5,b²
+ 한 변이 a + b인 정사각형은 네 조각으로 나뉨 // A square with side a + b splits into four pieces
+ a^2, b^2 말고 ab인 직사각형이 두 개 더 있음 // Besides a^2 and b^2 there are two rectangles of area ab
+ (a + b)^2 = a^2 + 2ab + b^2
+ a = 2, b = 3이면 25와 13으로 다름 // With a = 2 and b = 3 they are 25 and 13
= 직사각형의 변 찾기 // Finding the sides of a rectangle
A 넓이가 (2x^2 + 7x + 6) cm²이고 세로가 (x + 2) cm인 직사각형의 가로와 둘레를 식으로 나타내고, x = 5일 때 둘레를 구하세요. // A rectangle has area (2x^2 + 7x + 6) cm² and width (x + 2) cm. Write its length and perimeter, and find the perimeter when x = 5.
+ 2x^2 + 7x + 6 = (x + 2)(2x + 3)
+ 가로는 (2x + 3) cm // The length is (2x + 3) cm
+ 둘레 2(x + 2 + 2x + 3) = 6x + 10 // Perimeter: 2(x + 2 + 2x + 3) = 6x + 10
+ 6 × 5 + 10 = 40 cm
= 이어지는 두 홀수 // Two consecutive odd numbers
T 이어지는 두 홀수의 제곱의 차는 늘 8의 배수임을 보이고, 제곱의 차가 72인 두 홀수를 구하세요. // Show that the difference of the squares of two consecutive odd numbers is always a multiple of 8. Then find the pair whose squares differ by 72.
+ 두 홀수를 2n − 1, 2n + 1로 놓음 // Write the numbers as 2n − 1 and 2n + 1
+ (2n + 1)^2 − (2n − 1)^2 = 4n × 2 = 8n
+ n이 자연수이므로 8의 배수 // n is a natural number, so this is a multiple of 8
+ 8n = 72에서 n = 9 // 8n = 72 gives n = 9
+ 17과 19. 검산: 361 − 289 = 72 // 17 and 19. Check: 361 − 289 = 72
= 인수분해를 검산하는 법 // Checking a factorization
C 한 학생이 x^2 − 5x − 6 = (x − 2)(x − 3)이라고 했습니다. 전개하지 않고 틀렸음을 알아내는 방법과, 전개해서 확인하는 방법을 모두 설명하고 바르게 고치세요. // A student wrote x^2 − 5x − 6 = (x − 2)(x − 3). Explain how to spot the mistake without expanding, how to confirm it by expanding, and give the correct answer.
+ 상수항을 보면 (−2) × (−3) = 6으로 −6이 아님 // The constants give (−2) × (−3) = 6, not −6
+ 전개하면 x^2 − 5x + 6 // Expanding gives x^2 − 5x + 6
+ 곱이 −6, 합이 −5인 두 수는 −6과 1 // Product −6 and sum −5 need −6 and 1
+ (x − 6)(x + 1)
= 역수의 합 // A sum with a reciprocal
A x + {1|x} = 5일 때 x^2 + {1|x^2}과 (x − {1|x})^2의 값을 구하세요. // If x + {1|x} = 5, find x^2 + {1|x^2} and (x − {1|x})^2.
+ (x + {1|x})^2 = x^2 + 2 + {1|x^2}
+ x^2 + {1|x^2} = 25 − 2 = 23
+ (x − {1|x})^2 = x^2 − 2 + {1|x^2}
+ 23 − 2 = 21
= 완전제곱식 만들기 // Making perfect squares
T 다항식 x^2 + (k − 1)x + 16이 완전제곱식이 되는 k를 모두 구하고, x^2 − 6x + a가 (x + b)(x − 1)로 인수분해될 때 a, b를 구하세요. // Find every k that makes x^2 + (k − 1)x + 16 a perfect square. Then find a and b if x^2 − 6x + a factors as (x + b)(x − 1).
+ 16 = 4^2이므로 가운데 계수는 8 또는 −8 // 16 = 4^2, so the middle coefficient is 8 or −8
+ k − 1 = 8이면 k = 9, k − 1 = −8이면 k = −7 // k − 1 = 8 gives k = 9 and k − 1 = −8 gives k = −7
+ (x + b)(x − 1) = x^2 + (b − 1)x − b
+ b − 1 = −6에서 b = −5, a = −b = 5 // b − 1 = −6 gives b = −5, and a = −b = 5
= 대수 타일 // Algebra tiles
R 넓이가 x^2인 정사각형 타일, 넓이가 x인 막대 타일, 넓이가 1인 작은 타일이 있습니다. // You have square tiles of area x^2, strips of area x and small unit tiles of area 1.
~ gr; -0.5,7.5,-0.5,5.5; =; !; G0,0,6,0; G6,0,6,5; G6,5,0,5; G0,5,0,0; G3,0,3,5; G0,3,6,3; G4,0,4,5; G5,0,5,5; G0,4,6,4; t1,1.5,x²
?A x^2 타일 1개, x 타일 5개, 1 타일 6개로 직사각형을 만들 때 두 변의 길이를 구하세요. // Find the sides of the rectangle made from one x^2 tile, five x tiles and six unit tiles.
+ 넓이는 x^2 + 5x + 6 // The area is x^2 + 5x + 6
+ 곱이 6, 합이 5인 수는 2와 3 // Product 6 and sum 5 give 2 and 3
+ (x + 2)와 (x + 3) // The sides are (x + 2) and (x + 3)
?T x^2 타일 1개와 1 타일 12개가 있을 때, x 타일을 몇 개 써야 직사각형이 될까요? 가능한 경우를 모두 찾으세요. // With one x^2 tile and twelve unit tiles, how many x tiles make a rectangle? Find every possibility.
+ 12 = 1 × 12 = 2 × 6 = 3 × 4
+ x 타일의 수는 두 수의 합 // The number of x tiles is the sum of the pair
+ 13개, 8개, 7개 // 13, 8 or 7 tiles
+ (x + 1)(x + 12), (x + 2)(x + 6), (x + 3)(x + 4)
?C x^2 + 5x + 5는 왜 이 타일들로 직사각형을 만들 수 없는지 설명하세요. // Explain why x^2 + 5x + 5 cannot be made into a rectangle with these tiles.
+ 1 타일 5개로 만들 수 있는 직사각형은 1 × 5뿐 // Five unit tiles form only a 1-by-5 rectangle
+ 그러면 x 타일이 1 + 5 = 6개 필요함 // That needs 1 + 5 = 6 strips
+ 5개로는 맞지 않아 정수 범위에서 인수분해되지 않음 // Only 5 are available, so it does not factor over the integers
= 액자와 매트 // A picture and its mat
R 가로 (2x + 3) cm, 세로 (2x − 3) cm인 그림 둘레에 폭이 x cm인 종이 매트를 두릅니다. // A picture (2x + 3) cm by (2x − 3) cm is surrounded by a paper mat of width x cm.
~ rc; 4x + 3; 4x − 3; (2x + 3)(2x − 3); 27,21
?A 그림의 넓이와 매트까지 포함한 전체 넓이를 전개한 식으로 나타내세요. // Write expanded expressions for the area of the picture and for the total area including the mat.
+ 그림 (2x + 3)(2x − 3) = 4x^2 − 9 // Picture: (2x + 3)(2x − 3) = 4x^2 − 9
+ 전체는 (4x + 3) cm, (4x − 3) cm // The whole is (4x + 3) cm by (4x − 3) cm
+ (4x + 3)(4x − 3) = 16x^2 − 9
?T 매트의 넓이가 432 cm²일 때 x와 그림의 크기를 구하세요. // The mat has area 432 cm². Find x and the size of the picture.
+ 매트 (16x^2 − 9) − (4x^2 − 9) = 12x^2 // Mat: (16x^2 − 9) − (4x^2 − 9) = 12x^2
+ 12x^2 = 432에서 x^2 = 36 // 12x^2 = 432 gives x^2 = 36
+ x = 6
+ 그림은 15 cm, 9 cm // The picture is 15 cm by 9 cm
?C x가 {3|2}보다 커야 하는 까닭과, x^2 = 36에서 −6을 버리는 까닭을 설명하세요. // Explain why x must be greater than {3|2}, and why −6 is rejected when x^2 = 36.
+ 세로 2x − 3이 양수여야 함 // The width 2x − 3 must be positive
+ 2x − 3 > 0에서 x > {3|2} // 2x − 3 > 0 gives x > {3|2}
+ x는 매트의 폭이므로 음수가 될 수 없음 // x is the width of the mat, so it cannot be negative
@g3u3
= 두 가지 방법으로 풀기 // Solving in two ways
A x^2 − 6x + 5 = 0을 인수분해로 풀고, 완전제곱식으로도 풀어 답이 같은지 확인하세요. // Solve x^2 − 6x + 5 = 0 by factoring, then by completing the square, and check that the answers agree.
+ (x − 1)(x − 5) = 0
+ x = 1 또는 x = 5 // x = 1 or x = 5
+ x^2 − 6x + 9 = 4, (x − 3)^2 = 4
+ x − 3 = ±2, 답이 같음 // x − 3 = ±2, the same answers
= 이어지는 두 자연수 // Two consecutive numbers
A 이어지는 두 자연수의 제곱의 합이 145입니다. 두 수를 구하세요. // The squares of two consecutive natural numbers add to 145. Find the numbers.
+ x^2 + (x + 1)^2 = 145
+ 2x^2 + 2x − 144 = 0, x^2 + x − 72 = 0
+ (x + 9)(x − 8) = 0
+ x는 자연수이므로 8, 두 수는 8과 9 // x is a natural number, so x = 8; the numbers are 8 and 9
= 0이 아닌 곱 // When the product is not zero
C 한 학생이 (x − 2)(x − 5) = 4를 x − 2 = 4 또는 x − 5 = 4로 풀었습니다. 왜 안 되는지 설명하고 바르게 푸세요. // A student solved (x − 2)(x − 5) = 4 by writing x − 2 = 4 or x − 5 = 4. Explain why this fails, then solve it correctly.
+ 곱이 0일 때만 둘 중 하나가 0이라고 할 수 있음 // Only when a product is 0 must one factor be 0
+ 곱이 4인 두 수는 1과 4, 2와 2, {1|2}과 8처럼 끝없이 많음 // Infinitely many pairs multiply to 4: 1 and 4, 2 and 2, {1|2} and 8, …
+ 전개해 정리하면 x^2 − 7x + 6 = 0 // Expand and collect: x^2 − 7x + 6 = 0
+ (x − 1)(x − 6) = 0, x = 1 또는 x = 6 // (x − 1)(x − 6) = 0, so x = 1 or x = 6
= 근의 개수 알아보기 // Counting solutions
A 다음 이차방정식이 해를 몇 개 갖는지 b^2 − 4ac로 판단하고, 해가 있으면 구하세요.  ① 4x^2 − 12x + 9 = 0  ② x^2 + 2x + 4 = 0  ③ x^2 − 4x + 1 = 0 // Use b^2 − 4ac to decide how many real solutions each equation has, and find them.  ① 4x^2 − 12x + 9 = 0  ② x^2 + 2x + 4 = 0  ③ x^2 − 4x + 1 = 0
+ ① 144 − 144 = 0, 해 1개 // ① 144 − 144 = 0: one solution
+ x = {12|8} = {3|2}
+ ② 4 − 16 = −12 < 0, 실수인 해가 없음 // ② 4 − 16 = −12 < 0: no real solution
+ ③ 16 − 4 = 12 > 0, 해 2개 // ③ 16 − 4 = 12 > 0: two solutions
+ x = {4 ± √(12)|2} = 2 ± √(3)
= 한 근을 알 때 // When one solution is known
T x^2 + ax − 12 = 0의 한 근이 −2입니다. a와 다른 한 근을 구하고, 두 근에 각각 1을 더한 수를 근으로 갖는 이차방정식을 하나 만드세요. // One solution of x^2 + ax − 12 = 0 is −2. Find a and the other solution. Then write a quadratic equation whose solutions are each 1 more.
+ 4 − 2a − 12 = 0에서 a = −4 // 4 − 2a − 12 = 0 gives a = −4
+ x^2 − 4x − 12 = (x + 2)(x − 6) = 0
+ 다른 근은 6 // The other solution is 6
+ 새 근은 −1과 7 // The new solutions are −1 and 7
+ (x + 1)(x − 7) = x^2 − 6x − 7 = 0
= 근의 공식은 어디서 왔을까 // Where the quadratic formula comes from
C x^2 + 6x + 2 = 0을 완전제곱식으로 푸는 과정을 쓰고, 각 단계가 ax^2 + bx + c = 0에서는 무엇이 되는지 나란히 설명하세요. // Solve x^2 + 6x + 2 = 0 by completing the square, and beside each step describe what happens for ax^2 + bx + c = 0.
+ 상수항을 옮김: x^2 + 6x = −2, 일반식은 a로 나눈 뒤 옮김 // Move the constant: x^2 + 6x = −2; in general, divide by a first
+ x의 계수의 반의 제곱을 더함: 9, 일반식은 ({b|2a})^2 // Add the square of half the x-coefficient: 9; in general ({b|2a})^2
+ (x + 3)^2 = 7, 일반식은 오른쪽이 {b^2 − 4ac|4a^2} // (x + 3)^2 = 7; in general the right side is {b^2 − 4ac|4a^2}
+ 제곱근을 풀어 x = −3 ± √(7), 일반식은 근의 공식 // Take roots: x = −3 ± √(7); in general, the quadratic formula
= 다이빙대 // A diving board
A 높이 10 m인 다이빙대에서 뛰어오른 선수의 t초 뒤 높이는 h = −5t^2 + 5t + 10 (m)입니다. 물에 닿는 때와, 다이빙대와 같은 높이에 다시 오는 때를 구하세요. // A diver jumps from a 10 m platform. After t seconds the height is h = −5t^2 + 5t + 10 (m). Find when the diver reaches the water, and when they pass the platform height again.
~ gr; -0.3,2.4,-1,13; J0,2|P-5,5,10; Y10; y10
+ −5t^2 + 5t + 10 = 0, t^2 − t − 2 = 0
+ (t − 2)(t + 1) = 0, t > 0이므로 t = 2초 // (t − 2)(t + 1) = 0 and t > 0, so t = 2 s
+ −5t^2 + 5t + 10 = 10에서 t(t − 1) = 0 // −5t^2 + 5t + 10 = 10 gives t(t − 1) = 0
+ t = 1초 // t = 1 s
= 계수를 잘못 본 두 사람 // Two misread equations
T x^2 + bx + c = 0을 푸는데 민아는 b를 잘못 보아 근이 −3과 8이 나왔고, 지호는 c를 잘못 보아 근이 4와 6이 나왔습니다. 처음 방정식을 구하고 바르게 푸세요. // Solving x^2 + bx + c = 0, Mina misread b and got solutions −3 and 8, while Jiho misread c and got 4 and 6. Find the original equation and solve it.
+ 민아: c는 맞음, (x + 3)(x − 8)의 상수항 −24 // Mina read c correctly: the constant of (x + 3)(x − 8) is −24
+ 지호: b는 맞음, (x − 4)(x − 6)의 x의 계수 −10 // Jiho read b correctly: the x-coefficient of (x − 4)(x − 6) is −10
+ x^2 − 10x − 24 = 0
+ (x − 12)(x + 2) = 0
+ x = 12 또는 x = −2 // x = 12 or x = −2
= 대각선의 개수 // How many diagonals?
R n각형의 대각선의 개수는 {n(n − 3)|2}입니다. // An n-sided polygon has {n(n − 3)|2} diagonals.
~ reg; 6; ; ; all
?A 대각선이 35개인 다각형을 구하세요. // Which polygon has 35 diagonals?
+ n(n − 3) = 70
+ n^2 − 3n − 70 = (n − 10)(n + 7) = 0
+ n > 0이므로 십각형 // n > 0, so it has 10 sides
?T 대각선이 꼭 50개인 다각형이 있는지 알아보세요. // Is there a polygon with exactly 50 diagonals?
+ n^2 − 3n − 100 = 0
+ b^2 − 4ac = 9 + 400 = 409
+ 20^2 = 400, 21^2 = 441이므로 409는 제곱수가 아님 // 20^2 = 400 and 21^2 = 441, so 409 is not a perfect square
+ n이 자연수가 되지 않으므로 없음 // n is not a natural number, so no such polygon exists
?C 식을 2로 나누는 까닭과, n(n − 1) ÷ 2명의 악수 문제와 무엇이 다른지 설명하세요. // Explain why the formula divides by 2, and how it differs from counting n(n − 1) ÷ 2 handshakes.
+ 대각선 하나를 양 끝에서 한 번씩 두 번 셈 // Each diagonal is counted twice, once from each end
+ 한 꼭짓점은 자신과 이웃한 두 점을 뺀 n − 3개와 이어짐 // Each vertex connects to n − 3 others, leaving out itself and its two neighbours
+ 악수는 자신만 빼므로 n − 1명 // In handshakes only you are left out, so n − 1
= 기차표 값 올리기 // Raising a fare
R 버스 표가 3달러일 때 하루에 800명이 탑니다. 표값을 10센트 올릴 때마다 손님이 20명씩 줄어듭니다. // At $3 a ticket, a bus carries 800 riders a day. For each 10-cent increase, 20 fewer people ride.
?A 10센트씩 x번 올렸을 때 하루 수입을 식으로 나타내고, 수입이 2500달러가 되는 x를 모두 구하세요. // Write the daily income after x increases of 10 cents, and find every x that gives $2500.
+ 수입 (3 + 0.1x)(800 − 20x) // Income: (3 + 0.1x)(800 − 20x)
+ 2400 + 20x − 2x^2 = 2500
+ x^2 − 10x + 50 = 0
+ 100 − 200 < 0이므로 그런 x는 없음 // 100 − 200 < 0, so no such x exists
?T 수입이 2432달러가 되는 표값을 모두 구하고, 회사와 손님 모두에게 좋은 값을 고르세요. // Find every ticket price that gives $2432, and choose the one that suits both the company and the riders.
+ 2400 + 20x − 2x^2 = 2432, x^2 − 10x + 16 = 0
+ (x − 2)(x − 8) = 0, x = 2 또는 8 // (x − 2)(x − 8) = 0, so x = 2 or 8
+ 표값 3.20달러 또는 3.80달러 // The price is $3.20 or $3.80
+ 수입이 같다면 3.20달러가 손님도 많고 값도 쌈 // The income is the same, so $3.20 is cheaper and carries more riders
?C (a)에서 해가 없다는 것이 회사에 어떤 뜻인지 설명하세요. // Explain what “no solution” in (a) means for the company.
+ 어떤 표값으로도 하루 2500달러를 벌 수 없음 // No ticket price brings in $2500 a day
+ 식 2400 + 20x − 2x^2의 최댓값이 2500보다 작음 // The greatest value of 2400 + 20x − 2x^2 is less than 2500
+ 최댓값은 x = 5일 때 2450달러 // The maximum is $2450, at x = 5
@g3u4
= 꼭짓점과 절편 // Vertex and intercepts
A y = x^2 − 4x − 5의 꼭짓점, 축, x절편, y절편을 구하고 그래프의 모양을 설명하세요. // Find the vertex, axis of symmetry, x-intercepts and y-intercept of y = x^2 − 4x − 5, and describe the graph.
~ gr; -3,7,-10,6; P1,-4,-5
+ y = (x − 2)^2 − 9
+ 꼭짓점 (2, −9), 축 x = 2 // Vertex (2, −9), axis x = 2
+ (x + 1)(x − 5) = 0에서 x절편 −1과 5 // (x + 1)(x − 5) = 0 gives x-intercepts −1 and 5
+ y절편 −5, 아래로 볼록 // y-intercept −5; it opens upward
= 세 점으로 식 구하기 // Finding the equation
A 꼭짓점이 (−1, 8)이고 점 (1, 0)을 지나는 포물선의 식을 구하고, 다른 x절편을 구하세요. // A parabola has vertex (−1, 8) and passes through (1, 0). Find its equation and its other x-intercept.
+ y = a(x + 1)^2 + 8
+ 0 = 4a + 8에서 a = −2 // 0 = 4a + 8 gives a = −2
+ y = −2(x + 1)^2 + 8
+ 축 x = −1에 대칭이므로 다른 절편은 −3 // By symmetry about x = −1, the other intercept is −3
= a, p, q의 역할 // What a, p and q do
C y = a(x − p)^2 + q에서 a, p, q를 바꾸면 그래프가 어떻게 달라지는지 y = x^2과 비교하여 설명하고, y = −2(x + 3)^2 + 1을 예로 드세요. // Compared with y = x^2, explain how a, p and q change the graph of y = a(x − p)^2 + q. Use y = −2(x + 3)^2 + 1 as an example.
+ a의 부호는 열리는 방향, 절댓값은 폭: −2이면 위로 볼록하고 더 좁음 // The sign of a gives the direction and its size the width: −2 opens downward and is narrower
+ p만큼 옆으로 이동: p = −3이므로 왼쪽으로 3 // p shifts it sideways: p = −3 moves it 3 left
+ q만큼 위아래로 이동: 위로 1 // q shifts it up or down: up 1
+ 꼭짓점은 (−3, 1) // The vertex is (−3, 1)
= 평행이동한 포물선 // Moving a parabola
A y = 2x^2을 x축의 방향으로 3만큼, y축의 방향으로 −5만큼 평행이동한 그래프의 식을 전개한 꼴로 쓰고, 이 그래프가 점 (1, 3)을 지나는지 확인하세요. // Shift y = 2x^2 right 3 and down 5. Write the new equation in expanded form, and check whether it passes through (1, 3).
+ y = 2(x − 3)^2 − 5
+ y = 2x^2 − 12x + 13
+ x = 1이면 2 − 12 + 13 = 3 // At x = 1: 2 − 12 + 13 = 3
+ 지남 // It does pass through the point
= 합이 정해진 두 수 // Two numbers with a fixed sum
T 합이 28인 두 수의 곱의 최댓값을 구하세요. 또 차가 10인 두 수의 곱의 최솟값도 구하고, 두 경우에 최대와 최소가 다르게 나오는 까닭을 말하세요. // Find the greatest product of two numbers whose sum is 28. Then find the least product of two numbers whose difference is 10, and explain why one has a maximum and the other a minimum.
+ x(28 − x) = −(x − 14)^2 + 196, 최댓값 196 // x(28 − x) = −(x − 14)^2 + 196, maximum 196
+ x(x + 10) = (x + 5)^2 − 25, 최솟값 −25 // x(x + 10) = (x + 5)^2 − 25, minimum −25
+ 첫째는 14와 14, 둘째는 −5와 5 // The first uses 14 and 14, the second −5 and 5
+ x^2의 계수가 음수이면 위로 볼록해 최댓값, 양수이면 최솟값 // A negative x^2 coefficient gives a maximum, a positive one a minimum
= x절편의 개수 // How many x-intercepts?
C 이차함수의 그래프가 x축과 만나는 점의 개수를 꼭짓점과 열리는 방향만 보고 알아내는 방법을 설명하고, b^2 − 4ac와 연결하세요. // Explain how to tell the number of x-intercepts from the vertex and the direction of opening alone, and connect this with b^2 − 4ac.
+ 꼭짓점이 x축에서 열리는 방향의 반대쪽에 있으면 2개 // Two if the vertex is on the side of the x-axis away from the opening
+ 꼭짓점이 x축 위에 있으면 1개 // One if the vertex is on the x-axis
+ 열리는 방향 쪽에 있으면 만나지 않아 0개 // None if the vertex is on the same side as the opening
+ b^2 − 4ac가 양수, 0, 음수인 경우와 차례로 같음 // These match b^2 − 4ac positive, zero and negative
= 축구공의 궤적 // The path of a soccer ball
A 땅에서 찬 공이 옆으로 x m 갔을 때 높이는 y = −0.05x^2 + 1.2x (m)입니다. 가장 높은 곳의 높이와, 공이 떨어지는 곳까지의 거리를 구하세요. 20 m 떨어진 곳에서 높이 2.4 m인 골대를 넘을까요? // A ball kicked from the ground is y = −0.05x^2 + 1.2x metres high after travelling x metres. Find its greatest height and how far away it lands. Does it clear a 2.4 m crossbar 20 m away?
~ gr; -1,26,-1,9; J0,24|P-0.05,1.2,0; x20; G20,0,20,2.4
+ −0.05x(x − 24)이므로 24 m에서 떨어짐 // −0.05x(x − 24), so it lands 24 m away
+ 축은 x = 12, 높이 −0.05 × 144 + 1.2 × 12 = 7.2 m // The axis is x = 12: −0.05 × 144 + 1.2 × 12 = 7.2 m
+ x = 20이면 −20 + 24 = 4 m // At x = 20: −20 + 24 = 4 m
+ 4 > 2.4이므로 넘음 // 4 > 2.4, so it clears the bar
= 포물선 속의 직사각형 // A rectangle under a parabola
T 포물선 y = 12 − x^2과 x축으로 둘러싸인 곳에, 한 변이 x축 위에 있고 나머지 두 꼭짓점이 포물선 위에 있는 직사각형을 그립니다. 둘레의 최댓값과 그때의 직사각형의 넓이를 구하세요. // A rectangle sits under y = 12 − x^2 with one side on the x-axis and two corners on the parabola. Find its greatest perimeter, and its area then.
~ gr; -4.5,4.5,-1,13; P-1,0,12; G-1,0,-1,11; G-1,11,1,11; G1,11,1,0
+ 오른쪽 위 꼭짓점을 (a, 12 − a^2)이라 함 // Let the upper right corner be (a, 12 − a^2)
+ 둘레 2(2a + 12 − a^2) = −2a^2 + 4a + 24 // Perimeter: 2(2a + 12 − a^2) = −2a^2 + 4a + 24
+ −2(a − 1)^2 + 26이므로 a = 1일 때 최댓값 26 // −2(a − 1)^2 + 26, so the maximum is 26 at a = 1
+ 넓이 2 × 11 = 22 // Area: 2 × 11 = 22
= 분수대의 물줄기 // Fountain jets
R 분수대의 물줄기는 높이 1 m인 꼭지에서 나와, 옆으로 2 m 떨어진 곳에서 가장 높은 3 m가 됩니다. // A fountain jet leaves a nozzle 1 m high and reaches its greatest height, 3 m, at 2 m to the side.
~ gr; -0.5,5.5,-0.5,3.6; J0,4.45|P-0.5,2,1; p0,1; p2,3; x2; y1; y3
?A 물줄기를 포물선으로 보고 식을 구하세요. // Find the equation of the jet as a parabola.
+ 꼭짓점 (2, 3): y = a(x − 2)^2 + 3 // Vertex (2, 3): y = a(x − 2)^2 + 3
+ (0, 1)을 넣어 1 = 4a + 3 // Put in (0, 1): 1 = 4a + 3
+ a = −0.5, y = −0.5(x − 2)^2 + 3
?T 물이 바닥에 닿는 곳은 꼭지에서 몇 m 떨어져 있을까요? 물이 튀지 않도록 0.5 m 여유를 두면 둥근 연못의 지름은 적어도 얼마여야 할까요? √(6) ≈ 2.45로 계산합니다. // How far from the nozzle does the water land? Allowing 0.5 m for splashing on each side, what is the least diameter of a round pool with jets going out in all directions? Use √(6) ≈ 2.45.
+ 0 = −0.5(x − 2)^2 + 3에서 (x − 2)^2 = 6 // 0 = −0.5(x − 2)^2 + 3 gives (x − 2)^2 = 6
+ x = 2 + √(6) ≈ 4.45 m
+ 반지름 4.45 + 0.5 = 4.95 m // Radius: 4.45 + 0.5 = 4.95 m
+ 지름은 약 9.9 m // The diameter is about 9.9 m
?C 물의 세기를 바꾸지 않고 꼭지만 1 m 높이면 식과 닿는 곳이 어떻게 달라지는지 설명하세요. // Explain how the equation and the landing point change if only the nozzle is raised by 1 m.
+ 그래프 전체가 위로 1 이동: y = −0.5(x − 2)^2 + 4 // The whole graph moves up 1: y = −0.5(x − 2)^2 + 4
+ 가장 높은 곳은 여전히 옆으로 2 m // The highest point is still 2 m to the side
+ 더 오래 떨어지므로 닿는 곳은 2 + √(8) ≈ 4.83 m로 멀어짐 // The water falls longer, so it lands farther away, at 2 + √(8) ≈ 4.83 m
= 현수교의 줄 // The cable of a bridge
R 다리의 두 탑은 80 m 떨어져 있고, 줄은 탑의 높이 25 m인 곳에 매달려 가운데에서 다리 위 5 m까지 내려옵니다. 줄의 모양은 포물선입니다. // Two bridge towers stand 80 m apart. A cable hangs from 25 m up each tower and dips to 5 m above the deck in the middle. The cable is a parabola.
~ gr; -45,45,-3,30; J-40,40|P0.0125,0,5; G-40,0,-40,25; G40,0,40,25; p0,5; p40,25; x-40; x40
?A 가운데의 다리 위 점을 원점으로 하여 줄의 식을 구하세요. // Take the middle of the deck as the origin and find the equation of the cable.
+ 꼭짓점 (0, 5): y = ax^2 + 5 // Vertex (0, 5): y = ax^2 + 5
+ (40, 25)를 넣어 1600a = 20 // Put in (40, 25): 1600a = 20
+ a = 0.0125, y = 0.0125x^2 + 5
?T 다리에서 줄까지 10 m마다 세로 줄을 답니다(탑 자리는 빼고). 세로 줄은 몇 개이고, 길이의 합은 몇 m일까요? // Vertical cables join the deck to the main cable every 10 m, not counting the towers. How many are there, and what is their total length?
+ x = −30, −20, −10, 0, 10, 20, 30에 7개 // At x = −30, −20, −10, 0, 10, 20, 30: 7 cables
+ 길이 5, 6.25, 10, 16.25 // Lengths 5, 6.25, 10, 16.25
+ 5 + 2 × (6.25 + 10 + 16.25) = 70 m
?C 원점을 왼쪽 탑의 바닥으로 잡으면 식의 어떤 부분이 바뀌고 어떤 부분이 그대로인지, 왜 가운데를 고르면 편한지 설명하세요. // If the origin were at the foot of the left tower, explain which parts of the equation change and which stay, and why the middle is a convenient choice.
+ 꼭짓점이 (40, 5)가 되어 y = 0.0125(x − 40)^2 + 5 // The vertex becomes (40, 5): y = 0.0125(x − 40)^2 + 5
+ 모양을 정하는 0.0125는 그대로 // The 0.0125, which sets the shape, stays the same
+ 가운데로 잡으면 축이 y축이라 x항이 없고 좌우가 대칭 // With the middle as origin the axis is the y-axis, so there is no x term and both sides match
`);
