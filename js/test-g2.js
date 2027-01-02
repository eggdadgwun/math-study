/* 단원 시험 새 문제 (중2). 단원마다 8문제, 3회~10회에 하나씩. 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).TEST_TEXT = ((typeof window !== 'undefined' ? window : globalThis).TEST_TEXT || []).concat(`
@g2u1
T {7|13} 을 소수로 나타내면 0.538461538461…입니다. 소수점 아래 첫째 자리부터 50째 자리까지의 숫자를 모두 더한 값을 구하세요. // As a decimal, {7|13} = 0.538461538461…. Find the sum of the first 50 digits after the decimal point.
+ 순환마디 538461은 6자리이고 숫자의 합은 5 + 3 + 8 + 4 + 6 + 1 = 27 // The repeating block 538461 has 6 digits, with sum 5 + 3 + 8 + 4 + 6 + 1 = 27
+ 50 = 6 × 8 + 2이므로 8번 되풀이되고 두 자리가 남는다 // 50 = 6 × 8 + 2, so there are 8 full blocks and 2 more digits
+ 남는 두 숫자는 5와 3 // The extra digits are 5 and 3
+ 27 × 8 + 5 + 3 = 224
T 분수 {n|84} 가 유한소수가 되게 하는 100보다 작은 자연수 n을 모두 구하고, 그런 까닭을 설명하세요. // Find every natural number n below 100 for which {n|84} is a terminating decimal, and explain why.
+ 84 = 2^2 × 3 × 7
+ 분모에 2와 5만 남아야 하므로 3과 7이 약분되어야 한다 // Only 2s and 5s may stay in the denominator, so 3 and 7 must cancel
+ n은 21의 배수이다 // n must be a multiple of 21
+ 21, 42, 63, 84의 4개 // 21, 42, 63 and 84: 4 values
T 방정식 0.333…x + 0.1 = 0.5666…을 풀어 x를 분수로 나타내세요. // Solve 0.333…x + 0.1 = 0.5666… and give x as a fraction.
+ 0.333… = {1|3},  0.5666… = {51|90} = {17|30}
+ {1|3}x = {17|30} − {3|30} = {14|30}
+ x = {14|30} × 3 = {7|5}
T 서로 다른 한 자리 자연수 a, b (a > b)에 대하여 두 순환소수 0.abab…와 0.baba…의 합이 0.777…입니다. 될 수 있는 (a, b)를 모두 구하세요. // For different digits a > b from 1 to 9, the repeating decimals 0.abab… and 0.baba… add to 0.777…. Find all possible (a, b).
+ {10a + b|99} + {10b + a|99} = {11(a + b)|99} = {a + b|9}
+ {a + b|9} = {7|9} 이므로 a + b = 7 // {a + b|9} = {7|9}, so a + b = 7
+ (6, 1), (5, 2), (4, 3)의 3쌍 // (6, 1), (5, 2) and (4, 3): 3 pairs
T {1|5} 과 {5|6} 사이의 분수 가운데 분모가 30이고 분자가 자연수인 것 중에서, 유한소수로 나타낼 수 있는 것은 몇 개인지 구하세요. // Among the fractions between {1|5} and {5|6} with denominator 30 and a whole numerator, how many are terminating decimals?
+ {6|30} 과 {25|30} 사이이므로 분자는 7부터 24까지 // They lie between {6|30} and {25|30}, so the numerator runs from 7 to 24
+ 30 = 2 × 3 × 5이므로 분자가 3의 배수여야 한다 // 30 = 2 × 3 × 5, so the numerator must be a multiple of 3
+ 9, 12, 15, 18, 21, 24의 6개 // 9, 12, 15, 18, 21 and 24: 6 fractions
T {a|140} 는 유한소수이고, 기약분수로 고치면 {3|b} 입니다. a가 50보다 작은 자연수일 때 될 수 있는 (a, b)를 모두 구하세요. // {a|140} is a terminating decimal, and in lowest terms it is {3|b}. If a is a natural number below 50, find all possible (a, b).
+ 140 = 2^2 × 5 × 7이므로 a는 7의 배수이다 // 140 = 2^2 × 5 × 7, so a is a multiple of 7
+ 약분한 분자가 3이므로 a는 3의 배수이기도 하다. a는 21의 배수 // The reduced numerator is 3, so a is also a multiple of 3, hence of 21
+ {21|140} = {3|20},  {42|140} = {3|10}
+ (21, 20), (42, 10)
T 0.41666… × n이 어떤 자연수의 제곱이 되게 하는 가장 작은 자연수 n을 구하세요. // Find the smallest natural number n for which 0.41666… × n is the square of a natural number.
+ 0.41666… = {416 − 41|900} = {375|900} = {5|12}
+ {5|12} × n이 자연수이려면 n은 12의 배수: n = 12k // For {5|12} × n to be natural, n = 12k
+ 그러면 값은 5k이고, 제곱수가 되는 가장 작은 k는 5 // The value is then 5k, and the smallest k making it a square is 5
+ n = 60, 값은 25 = 5^2 // n = 60, and the value is 25 = 5^2
T 0.444… < {n|15} < 0.888… 을 만족하는 자연수 n은 몇 개인지 구하세요. // How many natural numbers n satisfy 0.444… < {n|15} < 0.888…?
+ 0.444… = {4|9},  0.888… = {8|9}
+ 분모를 45로 맞추면 20 < 3n < 40 // With denominator 45: 20 < 3n < 40
+ n = 7, 8, 9, 10, 11, 12, 13으로 7개 // n = 7, 8, 9, 10, 11, 12, 13: 7 values
@g2u2
T 2^12 × 5^10은 몇 자리 자연수인지 구하세요. // How many digits does 2^12 × 5^10 have?
+ 2와 5를 짝지어 10을 만든다: 2^2 × (2 × 5)^10 // Pair 2s with 5s to make 10s: 2^2 × (2 × 5)^10
+ 4 × 10^10
+ 4 뒤에 0이 10개이므로 11자리 // A 4 followed by 10 zeros, so 11 digits
T 2^(x + 2) + 2^x = 80을 만족하는 자연수 x를 구하세요. // Find the natural number x with 2^(x + 2) + 2^x = 80.
+ 2^(x + 2) = 4 × 2^x
+ 4 × 2^x + 2^x = 5 × 2^x
+ 5 × 2^x = 80에서 2^x = 16 = 2^4 // 5 × 2^x = 80 gives 2^x = 16 = 2^4
+ x = 4
T 2^x = A일 때 4^(x + 1) − 8^x ÷ 2^x를 A를 써서 간단히 나타내세요. // If 2^x = A, write 4^(x + 1) − 8^x ÷ 2^x as simply as possible using A.
+ 4^(x + 1) = 4 × 4^x = 4 × (2^x)^2 = 4A^2
+ 8^x ÷ 2^x = A^3 ÷ A = A^2
+ 4A^2 − A^2 = 3A^2
T 세 수 2^40, 3^30, 5^20의 크기를 비교하여 작은 것부터 쓰고, 방법을 설명하세요. // Put 2^40, 3^30 and 5^20 in order from least to greatest, and explain your method.
+ 지수의 최대공약수는 10이므로 지수를 10으로 맞춘다 // The exponents share the factor 10, so make every exponent 10
+ 2^40 = 16^10,  3^30 = 27^10,  5^20 = 25^10
+ 지수가 같으면 밑이 클수록 크다: 16 < 25 < 27 // With equal exponents the larger base wins: 16 < 25 < 27
+ 2^40 < 5^20 < 3^30
T 밑면의 반지름이 2a, 높이가 9b인 원기둥 모양의 찰흙으로 밑면의 반지름이 3a, 높이가 4b인 원뿔을 몇 개 만들 수 있는지 구하세요. // A clay cylinder has radius 2a and height 9b. How many cones of radius 3a and height 4b can be made from it?
+ 원기둥: π × (2a)^2 × 9b = 36πa^2 b // Cylinder: π × (2a)^2 × 9b = 36πa^2 b
+ 원뿔: {1|3}π × (3a)^2 × 4b = 12πa^2 b // Cone: {1|3}π × (3a)^2 × 4b = 12πa^2 b
+ 36πa^2 b ÷ 12πa^2 b = 3 (개) // 36πa^2 b ÷ 12πa^2 b = 3 cones
T 어떤 다항식에서 2x^2 − 3x + 1을 빼야 할 것을 잘못하여 더했더니 5x^2 + x − 4가 되었습니다. 바르게 계산한 식을 구하세요. // Someone should have subtracted 2x^2 − 3x + 1 from a polynomial but added it instead and got 5x^2 + x − 4. Find the correct result.
+ 처음 다항식: (5x^2 + x − 4) − (2x^2 − 3x + 1) // The polynomial: (5x^2 + x − 4) − (2x^2 − 3x + 1)
+ 3x^2 + 4x − 5
+ 바른 계산: (3x^2 + 4x − 5) − (2x^2 − 3x + 1) // Correct: (3x^2 + 4x − 5) − (2x^2 − 3x + 1)
+ 답: x^2 + 7x − 6 // Answer: x^2 + 7x − 6
T 2^2026 + 3^2026의 일의 자리 숫자를 구하세요. 규칙을 어떻게 썼는지 보이세요. // Find the ones digit of 2^2026 + 3^2026. Show the patterns you used.
+ 2의 거듭제곱: 2, 4, 8, 6이 되풀이된다 // Powers of 2 end in 2, 4, 8, 6 over and over
+ 3의 거듭제곱: 3, 9, 7, 1이 되풀이된다 // Powers of 3 end in 3, 9, 7, 1 over and over
+ 2026 = 4 × 506 + 2이므로 둘째 숫자인 4와 9 // 2026 = 4 × 506 + 2, so take the second digits, 4 and 9
+ 4 + 9 = 13이므로 일의 자리는 3 // 4 + 9 = 13, so the ones digit is 3
T (2x^a y^3)^b = 8x^6 y^c일 때 자연수 a, b, c를 구하고 a + b + c의 값을 구하세요. // If (2x^a y^3)^b = 8x^6 y^c for natural numbers a, b and c, find them and give a + b + c.
+ 2^b = 8이므로 b = 3 // 2^b = 8, so b = 3
+ x의 지수: 3a = 6이므로 a = 2 // Exponent of x: 3a = 6, so a = 2
+ y의 지수: c = 3 × 3 = 9 // Exponent of y: c = 3 × 3 = 9
+ 2 + 3 + 9 = 14
@g2u3
T x에 대한 부등식 ax + 6 > 0의 해가 x < 3일 때 a를 구하고, 부등식 (a + 1)x ≥ 4를 푸세요. // The inequality ax + 6 > 0 has the solution x < 3. Find a, then solve (a + 1)x ≥ 4.
+ ax > −6에서 부등호의 방향이 바뀌었으므로 a < 0, x < −{6|a} // From ax > −6 the sign was reversed, so a < 0 and x < −{6|a}
+ −{6|a} = 3이므로 a = −2 // −{6|a} = 3, so a = −2
+ (a + 1)x ≥ 4는 −x ≥ 4 // (a + 1)x ≥ 4 becomes −x ≥ 4
+ x ≤ −4
T 동네 문구점의 공책은 한 권에 1.20달러이고 할인점은 0.90달러입니다. 할인점까지 왕복 버스비가 4달러일 때, 공책을 몇 권 이상 사면 할인점이 더 싼지 구하세요. // A notebook costs $1.20 at the corner shop and $0.90 at a discount store, but the bus there and back costs $4. How many notebooks must you buy for the discount store to be cheaper?
+ n권을 산다면 0.9n + 4 < 1.2n // For n notebooks: 0.9n + 4 < 1.2n
+ 0.3n > 4
+ n > 13.3…
+ 14권 이상 // At least 14 notebooks
T 농도가 8%인 소금물 300 g에 물을 더 넣어 농도를 5% 이하로 만들려고 합니다. 물을 적어도 몇 g 넣어야 할까요? // Water is added to 300 g of 8% salt water to bring it to 5% or less. At least how many grams of water are needed?
+ 소금은 300 × 0.08 = 24 (g) // Salt: 300 × 0.08 = 24 (g)
+ 물 x g을 넣으면 24 ≤ 0.05(300 + x) // Adding x g of water: 24 ≤ 0.05(300 + x)
+ 480 ≤ 300 + x
+ x ≥ 180이므로 적어도 180 g // x ≥ 180, so at least 180 g
T 박물관 입장료는 한 사람에 10달러이고, 25명 이상의 단체는 20%를 할인해 줍니다. 25명이 안 되는 모임이 25명 단체권을 사는 것이 더 유리한 것은 몇 명부터인지 구하세요. // Museum tickets are $10 each, with 20% off for groups of 25 or more. From how many people is a group smaller than 25 better off buying 25 group tickets?
+ 25명 단체권: 10 × 0.8 × 25 = 200 (달러) // 25 group tickets: 10 × 0.8 × 25 = 200 (dollars)
+ x명이 따로 사면 10x달러 // x separate tickets cost 10x dollars
+ 10x > 200에서 x > 20 // 10x > 200 gives x > 20
+ 21명부터 (24명까지) // From 21 people (up to 24)
T 두 부등식 2x − 1 > 5와 3x + 1 ≤ 19를 모두 만족하는 정수 x를 모두 구하고, 그 합을 구하세요. // Find every integer x that satisfies both 2x − 1 > 5 and 3x + 1 ≤ 19, and give their sum.
+ 2x > 6에서 x > 3 // 2x > 6 gives x > 3
+ 3x ≤ 18에서 x ≤ 6 // 3x ≤ 18 gives x ≤ 6
+ 함께 만족하는 정수는 4, 5, 6 // Integers in both: 4, 5, 6
+ 4 + 5 + 6 = 15
T −1 < x ≤ 3일 때 5 − 2x의 값의 범위를 구하고, 그 범위에 있는 정수의 개수를 구하세요. // If −1 < x ≤ 3, find the range of 5 − 2x and count the integers in that range.
+ −2를 곱하면 방향이 바뀐다: −6 ≤ −2x < 2 // Multiplying by −2 reverses the signs: −6 ≤ −2x < 2
+ 5를 더하면 −1 ≤ 5 − 2x < 7 // Adding 5: −1 ≤ 5 − 2x < 7
+ 정수는 −1부터 6까지 8개 // The integers run from −1 to 6: 8 of them
T 10 km 길을 처음에는 시속 4 km로 걷다가 도중에 시속 8 km로 달려 2시간 안에 도착하려고 합니다. 달리는 거리는 적어도 몇 km여야 할까요? // You cover 10 km by walking at 4 km/h and then running at 8 km/h. To arrive within 2 hours, at least how far must you run?
+ 달리는 거리를 x km라 하면 {10 − x|4} + {x|8} ≤ 2 // Let the running distance be x km: {10 − x|4} + {x|8} ≤ 2
+ 20 − 2x + x ≤ 16
+ −x ≤ −4에서 x ≥ 4 // −x ≤ −4 gives x ≥ 4
+ 적어도 4 km // At least 4 km
T 원가가 40달러인 가방의 정가는 60달러입니다. 할인해서 팔더라도 원가의 20% 이상의 이익을 남기려면 정가의 몇 %까지 할인할 수 있을까요? // A bag that cost the shop $40 is priced at $60. What is the greatest percent discount on the price that still leaves a profit of at least 20% of the cost?
+ 받아야 할 값은 40 × 1.2 = 48 (달러) 이상 // The selling price must be at least 40 × 1.2 = 48 (dollars)
+ x% 할인하면 60(1 − {x|100}) ≥ 48 // With x% off: 60(1 − {x|100}) ≥ 48
+ 60 − 0.6x ≥ 48, 0.6x ≤ 12
+ x ≤ 20이므로 20%까지 // x ≤ 20, so up to 20%
@g2u4
T 연립방정식 ax + by = 11, bx − ay = 2의 해가 x = 2, y = 1일 때 a와 b의 값을 구하세요. // The system ax + by = 11, bx − ay = 2 has the solution x = 2, y = 1. Find a and b.
+ 해를 넣으면 2a + b = 11, 2b − a = 2 // Substitute: 2a + b = 11 and 2b − a = 2
+ a = 2b − 2를 첫 식에 넣으면 4b − 4 + b = 11 // Put a = 2b − 2 in the first: 4b − 4 + b = 11
+ 5b = 15이므로 b = 3, a = 4 // 5b = 15, so b = 3 and a = 4
+ 확인: 4 × 2 + 3 × 1 = 11, 3 × 2 − 4 × 1 = 2 // Check: 4 × 2 + 3 × 1 = 11 and 3 × 2 − 4 × 1 = 2
T 두 연립방정식 (2x + y = 7, ax + by = 4)와 (x − y = 2, ax − by = 8)의 해가 서로 같습니다. a와 b의 값을 구하세요. // The systems (2x + y = 7, ax + by = 4) and (x − y = 2, ax − by = 8) have the same solution. Find a and b.
+ 공통인 해는 2x + y = 7과 x − y = 2도 만족한다 // The shared solution satisfies both 2x + y = 7 and x − y = 2
+ 더하면 3x = 9, x = 3, y = 1 // Adding gives 3x = 9, so x = 3 and y = 1
+ 3a + b = 4, 3a − b = 8
+ 더하면 6a = 12이므로 a = 2, b = −2 // Adding gives 6a = 12, so a = 2 and b = −2
T 6년 전 어머니의 나이는 딸의 나이의 5배였고, 내년에는 3배가 됩니다. 지금 두 사람의 나이를 구하세요. // Six years ago a mother was 5 times as old as her daughter. Next year she will be 3 times as old. Find their ages now.
+ 어머니를 x살, 딸을 y살이라 한다: x − 6 = 5(y − 6), x + 1 = 3(y + 1) // Mother x, daughter y: x − 6 = 5(y − 6) and x + 1 = 3(y + 1)
+ x = 5y − 24, x = 3y + 2
+ 5y − 24 = 3y + 2에서 y = 13 // 5y − 24 = 3y + 2 gives y = 13
+ 어머니 41살, 딸 13살 // The mother is 41 and the daughter is 13
T 둘레가 2.4 km인 호수를 A와 B가 같은 곳에서 동시에 출발하여 걷습니다. 반대 방향으로 걸으면 15분 만에, 같은 방향으로 걸으면 2시간 만에 처음 만납니다. A가 더 빠를 때 두 사람의 속력은 각각 1분에 몇 m인지 구하세요. // A and B start together and walk around a 2.4 km lake path. In opposite directions they first meet after 15 minutes; in the same direction, after 2 hours. A is faster. Find each speed in metres per minute.
+ 반대 방향: 15(x + y) = 2400에서 x + y = 160 // Opposite: 15(x + y) = 2400, so x + y = 160
+ 같은 방향: 120(x − y) = 2400에서 x − y = 20 // Same: 120(x − y) = 2400, so x − y = 20
+ 더하면 2x = 180 // Adding gives 2x = 180
+ A는 90 m, B는 70 m // A walks 90 m and B walks 70 m per minute
T 어떤 일을 A가 4일, B가 6일 하면 끝나고, A가 6일, B가 3일 해도 끝납니다. B가 혼자 하면 며칠이 걸리는지 구하세요. // A job is finished if A works 4 days and B works 6 days, or if A works 6 days and B works 3 days. How many days would B need alone?
+ 하루에 하는 일의 양을 x, y라 하면 4x + 6y = 1, 6x + 3y = 1 // Let the daily amounts be x and y: 4x + 6y = 1 and 6x + 3y = 1
+ 둘째 식의 2배에서 첫 식을 빼면 8x = 1, x = {1|8} // Twice the second minus the first: 8x = 1, so x = {1|8}
+ 6y = 1 − {1|2} 이므로 y = {1|12} // 6y = 1 − {1|2}, so y = {1|12}
+ B는 혼자 12일 // B alone needs 12 days
T 연립방정식 {2|x} + {3|y} = 2, {4|x} − {3|y} = 1을 푸세요. 치환을 이용하고 답을 확인하세요. // Solve {2|x} + {3|y} = 2 and {4|x} − {3|y} = 1. Use a substitution and check your answer.
+ {1|x} = A, {1|y} = B로 놓으면 2A + 3B = 2, 4A − 3B = 1 // Let {1|x} = A and {1|y} = B: 2A + 3B = 2 and 4A − 3B = 1
+ 더하면 6A = 3, A = {1|2}, B = {1|3} // Adding: 6A = 3, so A = {1|2} and B = {1|3}
+ x = 2, y = 3
+ 확인: {2|2} + {3|3} = 2, {4|2} − {3|3} = 1 // Check: {2|2} + {3|3} = 2 and {4|2} − {3|3} = 1
T 연립방정식 3x + y = 10, ax − y = 6의 해에서 y의 값이 x의 값의 2배입니다. a의 값을 구하세요. // In the solution of 3x + y = 10 and ax − y = 6, the value of y is twice the value of x. Find a.
+ y = 2x를 첫 식에 넣으면 5x = 10 // Put y = 2x in the first equation: 5x = 10
+ x = 2, y = 4
+ 2a − 4 = 6이므로 a = 5 // 2a − 4 = 6, so a = 5
T 어느 학교의 작년 학생 수는 500명이었습니다. 올해 남학생은 6% 늘고 여학생은 4% 줄어 전체가 10명 늘었습니다. 올해의 남학생과 여학생 수를 각각 구하세요. // A school had 500 students last year. This year the number of boys rose by 6% and the number of girls fell by 4%, so the total rose by 10. Find this year’s numbers of boys and girls.
+ 작년 남학생 x명, 여학생 y명: x + y = 500, 0.06x − 0.04y = 10 // Last year x boys and y girls: x + y = 500 and 0.06x − 0.04y = 10
+ 둘째 식에 100을 곱하면 6x − 4y = 1000 // Multiply the second by 100: 6x − 4y = 1000
+ 10x = 3000이므로 x = 300, y = 200 // 10x = 3000, so x = 300 and y = 200
+ 올해 남학생 300 × 1.06 = 318명, 여학생 200 × 0.96 = 192명 // This year: 300 × 1.06 = 318 boys and 200 × 0.96 = 192 girls
@g2u5
T 두 직선 y = x + 2, y = −x + 6과 x축으로 둘러싸인 삼각형의 넓이를 구하세요. // Find the area of the triangle enclosed by y = x + 2, y = −x + 6 and the x-axis.
~ gr; -4,8,-1,6; P1,2; P-1,6; p2,4
+ x절편은 −2와 6이므로 밑변은 6 − (−2) = 8 // The x-intercepts are −2 and 6, so the base is 6 − (−2) = 8
+ x + 2 = −x + 6에서 x = 2, y = 4 // x + 2 = −x + 6 gives x = 2 and y = 4
+ 높이는 4이고 넓이는 {1|2} × 8 × 4 = 16 // The height is 4 and the area is {1|2} × 8 × 4 = 16
T 세 점 (−1, 5), (2, −1), (a, −7)이 한 직선 위에 있을 때 a의 값을 구하세요. // The points (−1, 5), (2, −1) and (a, −7) lie on one line. Find a.
+ 기울기는 {−1 − 5|2 − (−1)} = −2 // The slope is {−1 − 5|2 − (−1)} = −2
+ 나머지 두 점의 기울기도 같다: {−7 − (−1)|a − 2} = −2 // The other pair has the same slope: {−7 − (−1)|a − 2} = −2
+ −6 = −2(a − 2)
+ a = 5
T 세 직선 y = 2x − 1, y = −x + 5, y = ax + 1로 삼각형이 만들어지지 않게 하는 a의 값을 모두 구하세요. // Find every value of a for which the lines y = 2x − 1, y = −x + 5 and y = ax + 1 do not form a triangle.
+ 두 직선이 평행하면 삼각형이 안 된다: a = 2 또는 a = −1 // Parallel lines give no triangle: a = 2 or a = −1
+ 세 직선이 한 점에서 만나도 안 된다. 앞의 두 직선의 교점은 (2, 3) // Three lines through one point give none either. The first two meet at (2, 3)
+ 3 = 2a + 1에서 a = 1 // 3 = 2a + 1 gives a = 1
+ a는 2, −1, 1 // a is 2, −1 or 1
T 일차함수 y = 3x − 4의 그래프를 y축의 방향으로 k만큼 평행이동하면 점 (2, 7)을 지납니다. k를 구하고, 옮긴 그래프의 x절편을 구하세요. // The graph of y = 3x − 4 is moved k units in the y-direction and then passes through (2, 7). Find k and the x-intercept of the new graph.
+ 옮긴 식은 y = 3x − 4 + k // The new equation is y = 3x − 4 + k
+ 7 = 6 − 4 + k에서 k = 5 // 7 = 6 − 4 + k gives k = 5
+ y = 3x + 1
+ 0 = 3x + 1에서 x절편은 −{1|3} // 0 = 3x + 1 gives the x-intercept −{1|3}
T 길이가 20 cm인 양초에 불을 붙이고 15분 뒤에 재었더니 17 cm였습니다. 일정하게 탈 때, x분 뒤의 길이 y cm의 식을 구하고 다 타는 데 걸리는 시간을 구하세요. // A 20 cm candle measures 17 cm after burning for 15 minutes. If it burns steadily, write the length y (cm) after x minutes and find how long it lasts.
+ 1분에 3 ÷ 15 = 0.2 (cm)씩 줄어든다 // It loses 3 ÷ 15 = 0.2 (cm) each minute
+ y = 20 − 0.2x
+ y = 0이면 0.2x = 20 // When y = 0, 0.2x = 20
+ x = 100 (분) // x = 100 (minutes)
T 일차함수 y = ax + b (a < 0)에서 x의 범위가 −2 ≤ x ≤ 4일 때 y의 범위는 −5 ≤ y ≤ 7입니다. a와 b를 구하세요. // For y = ax + b with a < 0, when −2 ≤ x ≤ 4 the range is −5 ≤ y ≤ 7. Find a and b.
+ a < 0이면 x가 가장 작을 때 y가 가장 크다 // Since a < 0, y is greatest when x is least
+ 두 점 (−2, 7), (4, −5)를 지난다 // The graph passes through (−2, 7) and (4, −5)
+ 기울기는 {−5 − 7|4 − (−2)} = −2이므로 a = −2 // The slope is {−5 − 7|4 − (−2)} = −2, so a = −2
+ 7 = −2 × (−2) + b에서 b = 3 // 7 = −2 × (−2) + b gives b = 3
T 세 점 O(0, 0), A(8, 0), B(2, 6)을 꼭짓점으로 하는 삼각형이 있습니다. 원점을 지나고 이 삼각형의 넓이를 이등분하는 직선의 식을 구하세요. // A triangle has vertices O(0, 0), A(8, 0) and B(2, 6). Find the equation of the line through the origin that halves its area.
+ 꼭짓점 O를 지나 넓이를 이등분하는 직선은 AB의 중점을 지난다 // A line through vertex O halves the area when it passes through the midpoint of AB
+ AB의 중점은 (5, 3) // The midpoint of AB is (5, 3)
+ 기울기는 {3|5}이므로 y = {3|5}x // The slope is {3|5}, so y = {3|5}x
T 240 km 떨어진 두 도시에서 두 기차가 마주 보고 동시에 출발합니다. A에서 떠난 기차는 시속 60 km, B에서 떠난 기차는 시속 100 km입니다. x시간 뒤 두 기차의 A로부터의 거리를 식으로 쓰고, 언제 어디에서 만나는지 구하세요. // Two trains leave cities A and B, 240 km apart, at the same time and head towards each other at 60 km/h (from A) and 100 km/h (from B). Write each train’s distance from A after x hours. When and where do they meet?
+ A에서 떠난 기차: y = 60x // Train from A: y = 60x
+ B에서 떠난 기차: y = 240 − 100x // Train from B: y = 240 − 100x
+ 60x = 240 − 100x에서 x = 1.5 (시간) // 60x = 240 − 100x gives x = 1.5 (hours)
+ A에서 60 × 1.5 = 90 (km) 떨어진 곳 // They meet 60 × 1.5 = 90 (km) from A
@g2u6
T AB = AC이고 ∠A = 36°인 이등변삼각형 ABC에서 ∠B의 이등분선이 AC와 만나는 점을 D라 합니다. BC = 5 cm일 때 AD의 길이를 구하고 까닭을 밝히세요. // In triangle ABC, AB = AC and ∠A = 36°. The bisector of ∠B meets AC at D. If BC = 5 cm, find AD with reasons.
+ ∠B = ∠C = (180° − 36°) ÷ 2 = 72°, ∠ABD = ∠DBC = 36°
+ ∠A = ∠ABD = 36°이므로 AD = BD // ∠A = ∠ABD = 36°, so AD = BD
+ ∠BDC = 36° + 36° = 72° = ∠C이므로 BD = BC // ∠BDC = 36° + 36° = 72° = ∠C, so BD = BC
+ AD = BD = BC = 5 (cm)
T 세 변의 길이가 5 cm, 12 cm, 13 cm인 직각삼각형의 내접원의 반지름과 외접원의 반지름의 합을 구하세요. // A right triangle has sides 5 cm, 12 cm and 13 cm. Find the sum of its inradius and circumradius.
+ 넓이는 {1|2} × 5 × 12 = 30 // The area is {1|2} × 5 × 12 = 30
+ {1|2} × r × (5 + 12 + 13) = 30에서 r = 2 // {1|2} × r × (5 + 12 + 13) = 30 gives r = 2
+ 직각삼각형의 외심은 빗변의 중점이므로 반지름은 13 ÷ 2 = 6.5 // The circumcentre of a right triangle is the midpoint of the hypotenuse, so its radius is 13 ÷ 2 = 6.5
+ 2 + 6.5 = 8.5 (cm)
T AB = 6 cm, BC = 9 cm인 평행사변형 ABCD에서 ∠B의 이등분선이 AD와 만나는 점을 E, ∠C의 이등분선이 AD와 만나는 점을 F라 합니다. EF의 길이를 구하세요. // In parallelogram ABCD, AB = 6 cm and BC = 9 cm. The bisector of ∠B meets AD at E and the bisector of ∠C meets AD at F. Find EF.
+ ∠AEB = ∠EBC (엇각) = ∠ABE이므로 AE = AB = 6 // ∠AEB = ∠EBC (alternate angles) = ∠ABE, so AE = AB = 6
+ 같은 방법으로 DF = DC = 6 // In the same way DF = DC = 6
+ AE + DF − AD = EF
+ 6 + 6 − 9 = 3 (cm)
T 두 대각선의 길이가 10 cm, 24 cm이고 한 변의 길이가 13 cm인 마름모가 있습니다. 마주 보는 두 변 사이의 거리를 구하세요. // A rhombus has diagonals 10 cm and 24 cm and side 13 cm. Find the distance between opposite sides.
+ 넓이는 {1|2} × 10 × 24 = 120 // The area is {1|2} × 10 × 24 = 120
+ 마름모도 평행사변형이므로 넓이 = 변 × 높이 // A rhombus is a parallelogram, so area = side × height
+ 13h = 120
+ h = {120|13} (cm)
T 예각삼각형 ABC의 외심을 O, 내심을 I라 합니다. ∠BOC = 100°일 때 ∠BIC의 크기를 구하세요. // O is the circumcentre and I is the incentre of acute triangle ABC. If ∠BOC = 100°, find ∠BIC.
+ ∠BOC = 2∠A이므로 ∠A = 50° // ∠BOC = 2∠A, so ∠A = 50°
+ ∠IBC + ∠ICB = (180° − 50°) ÷ 2 = 65°
+ ∠BIC = 180° − 65° = 115°
T 평행사변형 ABCD의 안쪽에 점 P가 있습니다. 삼각형 PAB, PCD, PBC의 넓이가 각각 14, 11, 9 cm²일 때 삼각형 PDA의 넓이를 구하고 까닭을 설명하세요. // P is a point inside parallelogram ABCD. Triangles PAB, PCD and PBC have areas 14, 11 and 9 cm². Find the area of triangle PDA and explain.
+ P를 지나 AB에 평행한 선을 그으면 △PAB + △PCD는 전체의 절반이다 // A line through P parallel to AB shows △PAB + △PCD is half the parallelogram
+ 같은 까닭으로 △PBC + △PDA도 절반이다 // For the same reason △PBC + △PDA is half too
+ 14 + 11 = 25
+ △PDA = 25 − 9 = 16 (cm²)
T AB = 8 cm, AC = 11 cm인 삼각형 ABC의 내심 I를 지나고 BC에 평행한 직선이 AB, AC와 만나는 점을 D, E라 합니다. 삼각형 ADE의 둘레를 구하세요. // In triangle ABC, AB = 8 cm and AC = 11 cm. The line through the incentre I parallel to BC meets AB at D and AC at E. Find the perimeter of triangle ADE.
+ ∠DIB = ∠IBC = ∠DBI이므로 DI = DB // ∠DIB = ∠IBC = ∠DBI, so DI = DB
+ 같은 방법으로 EI = EC // In the same way EI = EC
+ 둘레 = AD + DI + IE + EA = AB + AC // Perimeter = AD + DI + IE + EA = AB + AC
+ 8 + 11 = 19 (cm)
T 정사각형 ABCD의 대각선 AC 위에 점 E가 있고 ∠ABE = 25°입니다. ∠DEC의 크기를 구하세요. // E lies on diagonal AC of square ABCD and ∠ABE = 25°. Find ∠DEC.
+ AB = AD, ∠BAE = ∠DAE = 45°, AE는 공통이므로 △ABE ≡ △ADE // AB = AD, ∠BAE = ∠DAE = 45° and AE is shared, so △ABE ≡ △ADE
+ ∠ADE = ∠ABE = 25°
+ ∠DEC는 △AED의 외각이므로 45° + 25° = 70° // ∠DEC is an exterior angle of △AED: 45° + 25° = 70°
@g2u7
T 삼각형 ABC의 변 AB 위에 ∠ACD = ∠B가 되는 점 D가 있습니다. AD = 4 cm, DB = 5 cm일 때 AC의 길이를 구하세요. // D is on side AB of triangle ABC with ∠ACD = ∠B. If AD = 4 cm and DB = 5 cm, find AC.
+ ∠A는 공통이고 ∠ACD = ∠B이므로 △ACD ∽ △ABC // ∠A is shared and ∠ACD = ∠B, so △ACD ∽ △ABC
+ AC : AB = AD : AC
+ AC^2 = 4 × 9 = 36
+ AC = 6 (cm)
T 넓이가 60 cm²인 평행사변형 ABCD에서 BC의 중점을 E, AE와 BD가 만나는 점을 P라 합니다. 삼각형 ABP의 넓이를 구하세요. // Parallelogram ABCD has area 60 cm². E is the midpoint of BC, and AE meets BD at P. Find the area of triangle ABP.
+ AD ∥ BE이므로 △PBE ∽ △PDA, 닮음비 BE : DA = 1 : 2 // AD ∥ BE, so △PBE ∽ △PDA with ratio BE : DA = 1 : 2
+ BP : PD = 1 : 2
+ △ABD = 30
+ △ABP = 30 × {1|3} = 10 (cm²)
T AD ∥ BC인 사다리꼴 ABCD에서 AD = 6 cm, BC = 12 cm입니다. 두 대각선의 교점 O를 지나고 밑변에 평행한 직선이 AB, DC와 만나는 점을 E, F라 할 때 EF의 길이를 구하세요. // In trapezoid ABCD, AD ∥ BC, AD = 6 cm and BC = 12 cm. The line through the intersection O of the diagonals, parallel to the bases, meets AB at E and DC at F. Find EF.
+ △AOD ∽ △COB이므로 AO : OC = 6 : 12 = 1 : 2 // △AOD ∽ △COB, so AO : OC = 6 : 12 = 1 : 2
+ △ABC에서 EO : BC = AO : AC = 1 : 3이므로 EO = 4 // In △ABC, EO : BC = AO : AC = 1 : 3, so EO = 4
+ 같은 방법으로 OF : BC = DO : DB = 1 : 3이므로 OF = 4 // In the same way OF : BC = DO : DB = 1 : 3, so OF = 4
+ EF = 4 + 4 = 8 (cm)
T 삼각형 ABC에서 AB = 9 cm, AC = 6 cm, BC = 10 cm이고, ∠A의 이등분선이 BC와 만나는 점을 D라 합니다. C를 지나고 AD에 평행한 직선을 그어 BD의 길이를 구하세요. // In triangle ABC, AB = 9 cm, AC = 6 cm and BC = 10 cm. The bisector of ∠A meets BC at D. Draw a line through C parallel to AD to find BD.
+ 이 직선이 BA의 연장선과 만나는 점을 E라 하면 ∠AEC = ∠BAD = ∠DAC = ∠ACE // Let it meet BA extended at E. Then ∠AEC = ∠BAD = ∠DAC = ∠ACE
+ 따라서 AE = AC = 6 // So AE = AC = 6
+ BD : DC = BA : AE = 9 : 6 = 3 : 2
+ BD = 10 × {3|5} = 6 (cm)
T 넓이가 48 cm²인 삼각형 ABC의 무게중심을 G, BC의 중점을 M이라 합니다. 삼각형 GMC의 넓이를 구하고 까닭을 설명하세요. // Triangle ABC has area 48 cm², centroid G, and M is the midpoint of BC. Find the area of triangle GMC and explain.
+ AM은 중선이므로 △AMC = 48 ÷ 2 = 24 // AM is a median, so △AMC = 48 ÷ 2 = 24
+ AG : GM = 2 : 1
+ △GMC = 24 × {1|3} = 8 (cm²)
T 부피가 54π cm³인 원뿔을 밑면에 평행한 두 평면으로 높이가 삼등분되게 잘랐습니다. 가운데 입체의 부피를 구하세요. // A cone of volume 54π cm³ is cut by two planes parallel to its base so that its height is split into three equal parts. Find the volume of the middle piece.
+ 꼭대기에서 잰 세 원뿔의 닮음비는 1 : 2 : 3 // Measured from the tip, the three cones have ratio 1 : 2 : 3
+ 부피의 비는 1 : 8 : 27 // Their volumes are 1 : 8 : 27
+ 가운데 입체는 8 − 1 = 7이므로 전체의 {7|27} // The middle piece is 8 − 1 = 7 parts, or {7|27} of the whole
+ 54π × {7|27} = 14π (cm³)
T 두 구의 겉넓이의 비가 4 : 9입니다. 작은 구의 부피가 32 cm³일 때 큰 구의 부피를 구하세요. // Two spheres have surface areas in the ratio 4 : 9. The smaller has volume 32 cm³. Find the volume of the larger.
+ 넓이의 비가 2^2 : 3^2이므로 닮음비는 2 : 3 // Areas are 2^2 : 3^2, so the scale ratio is 2 : 3
+ 부피의 비는 2^3 : 3^3 = 8 : 27 // Volumes are 2^3 : 3^3 = 8 : 27
+ 32 × {27|8} = 108 (cm³)
T 길이가 1 m인 막대의 그림자가 0.8 m일 때, 나무의 그림자는 땅 위에 4 m, 이어서 수직인 담벼락에 2.5 m 높이까지 생겼습니다. 나무의 높이를 구하세요. // When a 1 m stick casts a 0.8 m shadow, a tree’s shadow stretches 4 m along the ground and then 2.5 m up a vertical wall. Find the height of the tree.
+ 담벼락의 그림자 꼭대기에서 땅에 평행한 선을 그어 나무를 두 부분으로 나눈다 // Draw a level line from the top of the wall shadow to split the tree in two
+ 아랫부분은 2.5 m // The lower part is 2.5 m
+ 윗부분은 땅 위 그림자 4 m에 해당하므로 4 ÷ 0.8 = 5 (m) // The upper part matches the 4 m ground shadow: 4 ÷ 0.8 = 5 (m)
+ 5 + 2.5 = 7.5 (m)
@g2u8
T ∠A = 90°, AB = 6 cm, AC = 8 cm인 직각삼각형 ABC에서 A에서 BC에 내린 수선의 발을 H, BC의 중점을 M이라 합니다. HM의 길이를 구하세요. // In right triangle ABC, ∠A = 90°, AB = 6 cm and AC = 8 cm. H is the foot of the perpendicular from A to BC, and M is the midpoint of BC. Find HM.
+ BC^2 = 6^2 + 8^2 = 100이므로 BC = 10 // BC^2 = 6^2 + 8^2 = 100, so BC = 10
+ △ABH ∽ △CBA이므로 AB^2 = BH × BC, BH = 3.6 // △ABH ∽ △CBA, so AB^2 = BH × BC and BH = 3.6
+ BM = 5
+ HM = 5 − 3.6 = 1.4 (cm)
T 직각삼각형의 세 변을 지름으로 하는 반원을 그렸습니다. 빗변 위의 반원의 넓이는 50π cm², 한 변 위의 반원의 넓이는 18π cm²입니다. 나머지 한 변의 길이를 구하세요. // Semicircles are drawn with the sides of a right triangle as diameters. The one on the hypotenuse has area 50π cm² and the one on a leg has area 18π cm². Find the other leg.
+ 피타고라스 정리에서 작은 두 반원의 넓이의 합은 큰 반원의 넓이와 같다 // By the Pythagorean theorem the two smaller areas add to the largest
+ 나머지 반원은 50π − 18π = 32π // The other semicircle has area 50π − 18π = 32π
+ {1|2}πr^2 = 32π에서 r = 8 // {1|2}πr^2 = 32π gives r = 8
+ 변의 길이는 2 × 8 = 16 (cm) // The leg is 2 × 8 = 16 (cm)
T 직사각형 ABCD의 안쪽에 점 P가 있고 PA = 1, PB = 4, PC = 8입니다. PD의 길이를 구하세요. PA^2 + PC^2과 PB^2 + PD^2을 비교하세요. // P is inside rectangle ABCD with PA = 1, PB = 4 and PC = 8. Find PD. Compare PA^2 + PC^2 with PB^2 + PD^2.
+ P에서 네 변까지의 거리를 a, b, c, d라 하면 네 거리의 제곱은 모두 이 가운데 이웃한 둘의 제곱의 합이다 // Let the distances to the four sides be a, b, c, d. Each squared distance to a corner is a sum of two neighbouring squares
+ 그래서 PA^2 + PC^2 = PB^2 + PD^2 = a^2 + b^2 + c^2 + d^2 // So PA^2 + PC^2 = PB^2 + PD^2 = a^2 + b^2 + c^2 + d^2
+ 1 + 64 = 16 + PD^2, PD^2 = 49
+ PD = 7
T 밑면의 둘레가 8 cm, 높이가 12 cm인 원기둥의 아래쪽 점 A에서 바로 위쪽 점 B까지 옆면을 따라 실을 꼭 두 바퀴 감습니다. 실의 가장 짧은 길이를 구하세요. // A cylinder has base circumference 8 cm and height 12 cm. A thread winds exactly twice around the side, from point A at the bottom to point B directly above it at the top. Find its shortest length.
+ 옆면을 두 번 이어 펼치면 가로 16 cm, 세로 12 cm인 직사각형 // Unroll the side twice in a row: a rectangle 16 cm by 12 cm
+ 가장 짧은 실은 이 직사각형의 대각선 // The shortest thread is its diagonal
+ 16^2 + 12^2 = 400
+ 20 cm
T 한 변이 7 cm인 정사각형의 네 귀퉁이에서 합동인 직각삼각형 네 개를 잘라 냈더니 한 변이 5 cm인 정사각형이 남았습니다. 잘라 낸 직각삼각형 하나의 넓이와, 직각을 낀 두 변의 길이를 구하세요. // Four congruent right triangles are cut from the corners of a square with side 7 cm, leaving a square with side 5 cm. Find the area of one triangle and the lengths of its two shorter sides.
+ 넷의 넓이는 49 − 25 = 24이므로 하나는 6 cm² // The four together: 49 − 25 = 24, so each is 6 cm²
+ 두 변을 x, y라 하면 x + y = 7 // Let the shorter sides be x and y: x + y = 7
+ {1|2}xy = 6에서 xy = 12 // {1|2}xy = 6 gives xy = 12
+ 합이 7, 곱이 12이므로 3 cm와 4 cm이고 3^2 + 4^2 = 25 // Sum 7 and product 12 give 3 cm and 4 cm, and 3^2 + 4^2 = 25
T 직각을 낀 한 변이 9이고 세 변이 모두 자연수인 직각삼각형을 모두 찾으세요. // Find every right triangle with whole-number sides that has 9 as one of its two shorter sides.
+ 빗변을 c, 나머지 변을 b라 하면 c^2 − b^2 = 81 // With hypotenuse c and other side b: c^2 − b^2 = 81
+ (c − b)(c + b) = 81, 곱해서 81인 두 수는 1 × 81, 3 × 27, 9 × 9 // (c − b)(c + b) = 81, and 81 = 1 × 81 = 3 × 27 = 9 × 9
+ 1, 81이면 c = 41, b = 40이고 3, 27이면 c = 15, b = 12이다. 9, 9이면 b = 0이라 안 된다 // 1 and 81 give c = 41, b = 40. 3 and 27 give c = 15, b = 12. 9 and 9 give b = 0, which is not allowed
+ (9, 40, 41), (9, 12, 15)의 2개 // (9, 40, 41) and (9, 12, 15): 2 triangles
T 평행한 두 변이 7 cm, 17 cm이고 나머지 두 변이 모두 13 cm인 등변사다리꼴의 넓이를 구하세요. // An isosceles trapezoid has parallel sides 7 cm and 17 cm, and the other two sides are both 13 cm. Find its area.
+ 윗변의 양 끝에서 수선을 내리면 양쪽에 (17 − 7) ÷ 2 = 5 (cm)씩 남는다 // Dropping perpendiculars from the shorter side leaves (17 − 7) ÷ 2 = 5 (cm) at each end
+ 높이는 13^2 − 5^2 = 144에서 12 cm // The height comes from 13^2 − 5^2 = 144, so 12 cm
+ {1|2} × (7 + 17) × 12 = 144 (cm²)
T 세 변이 13 cm, 14 cm, 15 cm인 삼각형에서 14 cm인 변을 밑변으로 할 때의 높이와 삼각형의 넓이를 구하세요. // A triangle has sides 13 cm, 14 cm and 15 cm. Find its height on the 14 cm side, and its area.
+ 밑변을 x와 14 − x로 나누면 13^2 − x^2 = 15^2 − (14 − x)^2 // The height splits the base into x and 14 − x: 13^2 − x^2 = 15^2 − (14 − x)^2
+ 169 = 29 + 28x에서 x = 5 // 169 = 29 + 28x gives x = 5
+ 높이는 169 − 25 = 144에서 12 cm // The height comes from 169 − 25 = 144, so 12 cm
+ 넓이는 {1|2} × 14 × 12 = 84 (cm²) // The area is {1|2} × 14 × 12 = 84 (cm²)
@g2u9
T 주사위 두 개를 동시에 던질 때 나온 두 눈의 수의 합이 4의 배수일 확률을 구하세요. // Two dice are rolled. Find the probability that the sum is a multiple of 4.
+ 모든 경우는 6 × 6 = 36가지 // There are 6 × 6 = 36 outcomes
+ 합이 4: 3가지, 합이 8: 5가지, 합이 12: 1가지 // Sum 4: 3 ways, sum 8: 5 ways, sum 12: 1 way
+ {3 + 5 + 1|36} = {1|4}
T 주사위를 두 번 던져 처음 나온 눈을 a, 두 번째 나온 눈을 b라 합니다. x에 대한 방정식 ax = b의 해가 정수일 확률을 구하세요. // A die is rolled twice, giving a and then b. Find the probability that the solution of ax = b is an integer.
+ x = {b|a} 가 정수이려면 a가 b의 약수여야 한다 // x = {b|a} is an integer when a divides b
+ a = 1: 6가지, a = 2: 3가지, a = 3: 2가지, a = 4, 5, 6: 1가지씩 // a = 1: 6 ways, a = 2: 3 ways, a = 3: 2 ways, a = 4, 5, 6: 1 way each
+ 6 + 3 + 2 + 3 = 14
+ {14|36} = {7|18}
T 0, 1, 2, 3, 4가 하나씩 적힌 카드 5장에서 3장을 뽑아 세 자리 자연수를 만들 때, 짝수는 모두 몇 개인지 구하세요. // Three of the five cards 0, 1, 2, 3, 4 are used to make a three-digit number. How many even numbers can be made?
+ 일의 자리가 0: 백의 자리 4가지, 십의 자리 3가지로 12개 // Ones digit 0: 4 choices for hundreds and 3 for tens, 12 numbers
+ 일의 자리가 2 또는 4: 백의 자리는 0을 빼고 3가지, 십의 자리 3가지로 2 × 3 × 3 = 18개 // Ones digit 2 or 4: hundreds has 3 choices (not 0) and tens has 3, giving 2 × 3 × 3 = 18
+ 12 + 18 = 30개 // 12 + 18 = 30 numbers
T A와 B가 과녁을 맞힐 확률은 각각 {2|3}, {3|4} 입니다. 한 번씩 쏠 때 꼭 한 사람만 맞힐 확률을 구하세요. // A and B hit a target with probabilities {2|3} and {3|4}. Each shoots once. Find the probability that exactly one of them hits.
+ A만 맞힘: {2|3} × {1|4} = {1|6} // Only A hits: {2|3} × {1|4} = {1|6}
+ B만 맞힘: {1|3} × {3|4} = {1|4} // Only B hits: {1|3} × {3|4} = {1|4}
+ {1|6} + {1|4} = {5|12}
T 동전을 한 번 던질 때마다 수직선 위의 점이 앞면이면 오른쪽으로 1, 뒷면이면 왼쪽으로 1만큼 움직입니다. 원점에서 출발하여 동전을 네 번 던졌을 때 다시 원점에 있을 확률을 구하세요. // A point on a number line moves 1 to the right for heads and 1 to the left for tails. Starting at the origin, find the probability that it is back at the origin after four tosses.
+ 원점으로 돌아오려면 앞면 2번, 뒷면 2번 // It returns when there are 2 heads and 2 tails
+ 앞면이 나올 두 번을 고르는 방법은 4 × 3 ÷ 2 = 6가지 // The 2 heads can be placed in 4 × 3 ÷ 2 = 6 ways
+ 모든 경우는 2^4 = 16가지 // There are 2^4 = 16 outcomes
+ {6|16} = {3|8}
T 길이가 2, 3, 4, 5, 6인 막대에서 세 개를 고를 때, 고른 막대로 삼각형을 만들 수 있을 확률을 구하세요. // Three sticks are chosen from lengths 2, 3, 4, 5 and 6. Find the probability that they form a triangle.
+ 세 개를 고르는 방법은 10가지 // There are 10 ways to choose three
+ 안 되는 것: (2, 3, 5), (2, 3, 6), (2, 4, 6)의 3가지 // Those that fail: (2, 3, 5), (2, 3, 6), (2, 4, 6), which is 3
+ {10 − 3|10} = {7|10}
T 세 사람이 가위바위보를 한 번 할 때 승부가 나지 않을(비길) 확률을 구하세요. // Three people play one round of rock-paper-scissors. Find the probability that it is a draw.
+ 모든 경우는 3 × 3 × 3 = 27가지 // There are 3 × 3 × 3 = 27 outcomes
+ 모두 같은 것을 내는 경우 3가지 // All the same: 3 ways
+ 모두 다른 것을 내는 경우 3 × 2 × 1 = 6가지 // All different: 3 × 2 × 1 = 6 ways
+ {3 + 6|27} = {1|3}
T 주머니에 빨간 공 4개와 파란 공 3개가 있습니다. 꺼낸 공을 다시 넣지 않고 두 개를 차례로 꺼낼 때, 두 공의 색이 서로 다를 확률을 구하세요. // A bag holds 4 red and 3 blue balls. Two are drawn one after the other without replacement. Find the probability that they are different colours.
+ 빨강, 파랑 차례: {4|7} × {3|6} = {2|7} // Red then blue: {4|7} × {3|6} = {2|7}
+ 파랑, 빨강 차례: {3|7} × {4|6} = {2|7} // Blue then red: {3|7} × {4|6} = {2|7}
+ {2|7} + {2|7} = {4|7}
`);
