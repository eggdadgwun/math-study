/* 단원 시험 새 문제 (중1). 단원마다 8문제, 3회~10회에 하나씩. 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).TEST_TEXT = ((typeof window !== 'undefined' ? window : globalThis).TEST_TEXT || []).concat(`
@g1u1
T 1부터 20까지의 자연수를 모두 곱한 수를 3^k로 나누면 나누어떨어집니다. 이런 자연수 k 가운데 가장 큰 수를 구하고 까닭을 쓰세요. // The product of all whole numbers from 1 to 20 is divisible by 3^k. Find the greatest such k and explain why.
+ 3은 3의 배수에서만 나온다: 3, 6, 9, 12, 15, 18의 6개 // Factors of 3 come only from multiples of 3: 3, 6, 9, 12, 15, 18, which is 6 numbers
+ 9 = 3^2과 18 = 2 × 3^2은 3을 하나씩 더 가진다: 2개 더 // 9 = 3^2 and 18 = 2 × 3^2 each hold one more 3: 2 extra
+ 6 + 2 = 8이므로 k = 8 // 6 + 2 = 8, so k = 8
T 약수가 꼭 6개인 자연수 가운데 가장 작은 수를 구하세요. 어떤 꼴의 수가 되는지 먼저 밝히세요. // Find the smallest natural number with exactly 6 factors. First say what form such numbers must have.
+ 6 = 6 × 1 = 3 × 2이므로 소인수분해는 p^5 꼴이거나 p^2 × q 꼴이다 // 6 = 6 × 1 = 3 × 2, so the number looks like p^5 or p^2 × q
+ p^5 꼴에서 가장 작은 수는 2^5 = 32 // The smallest p^5 is 2^5 = 32
+ p^2 × q 꼴에서 가장 작은 수는 2^2 × 3 = 12 // The smallest p^2 × q is 2^2 × 3 = 12
+ 답은 12 (약수 1, 2, 3, 4, 6, 12) // The answer is 12 (factors 1, 2, 3, 4, 6, 12)
T 합이 84이고 최대공약수가 12인 두 자연수의 쌍은 모두 몇 쌍인지 구하고, 그 쌍을 모두 쓰세요. // Two natural numbers have sum 84 and greatest common factor 12. How many such pairs are there? List them all.
+ 두 수를 12a, 12b로 놓으면 a와 b는 서로소이다 // Write them as 12a and 12b, where a and b share no factor above 1
+ 12a + 12b = 84에서 a + b = 7 // 12a + 12b = 84 gives a + b = 7
+ (a, b)는 (1, 6), (2, 5), (3, 4)이고 모두 서로소이다 // (a, b) is (1, 6), (2, 5) or (3, 4), and each pair shares no factor
+ (12, 72), (24, 60), (36, 48)의 3쌍 // (12, 72), (24, 60) and (36, 48): 3 pairs
T 2^a × 3^2 × 5의 약수가 24개입니다. 자연수 a를 구하고, 이 수의 약수 가운데 짝수는 몇 개인지 구하세요. // 2^a × 3^2 × 5 has 24 factors. Find the natural number a. Then find how many of the factors are even.
+ (a + 1) × 3 × 2 = 24
+ a + 1 = 4이므로 a = 3 // a + 1 = 4, so a = 3
+ 홀수인 약수는 3^2 × 5의 약수로 3 × 2 = 6개 // The odd factors are the factors of 3^2 × 5: 3 × 2 = 6 of them
+ 짝수인 약수는 24 − 6 = 18개 // The even factors number 24 − 6 = 18
T 126과 어떤 수의 최대공약수는 18, 최소공배수는 630입니다. 어떤 수를 구하고 확인하세요. // The greatest common factor of 126 and a number is 18, and their least common multiple is 630. Find the number and check it.
+ 126 = 18 × 7, 어떤 수를 18 × b로 놓는다 // 126 = 18 × 7. Write the number as 18 × b
+ 최소공배수는 18 × 7 × b = 630이므로 b = 5 // The least common multiple is 18 × 7 × b = 630, so b = 5
+ 어떤 수는 18 × 5 = 90 // The number is 18 × 5 = 90
+ 확인: 7과 5는 서로소이므로 최대공약수가 18이 맞다 // Check: 7 and 5 share no factor, so the greatest common factor is 18
T 등대 세 개가 각각 6초, 8초, 9초마다 한 번씩 반짝입니다. 밤 9시에 세 등대가 동시에 반짝였습니다. 9시부터 9시 30분까지 동시에 반짝인 것은 처음을 넣어 모두 몇 번일까요? // Three lighthouses flash every 6, 8 and 9 seconds. At 9:00 p.m. all three flash together. Counting that first flash, how many times do they flash together from 9:00 to 9:30?
+ 6 = 2 × 3,  8 = 2^3,  9 = 3^2
+ 최소공배수 2^3 × 3^2 = 72, 곧 72초마다 // The least common multiple is 2^3 × 3^2 = 72, so every 72 seconds
+ 30분은 1800초이고 1800 ÷ 72 = 25 // 30 minutes is 1800 seconds, and 1800 ÷ 72 = 25
+ 처음 한 번을 더해 25 + 1 = 26번 // Adding the first one gives 25 + 1 = 26 times
T 두 분수 {35|12}, {49|18} 의 어느 것에 곱해도 자연수가 되는 분수 가운데 가장 작은 것을 구하세요. 분자와 분모를 어떻게 정했는지 설명하세요. // Find the smallest positive fraction that gives a natural number when multiplied by either {35|12} or {49|18}. Explain how you chose its top and bottom.
+ 분자는 12와 18을 모두 약분해야 하므로 공배수, 분모는 35와 49를 나누어야 하므로 공약수 // The top must cancel both 12 and 18, so it is a common multiple. The bottom must divide 35 and 49, so it is a common factor
+ 가장 작은 분수가 되려면 분자는 최소공배수 36, 분모는 최대공약수 7 // For the smallest fraction take the least common multiple 36 and the greatest common factor 7
+ 답은 {36|7}, 확인: {35|12} × {36|7} = 15, {49|18} × {36|7} = 14 // The answer is {36|7}. Check: {35|12} × {36|7} = 15 and {49|18} × {36|7} = 14
T 100 이하의 자연수 가운데 약수가 꼭 3개인 수를 모두 구하고, 왜 그 수들뿐인지 설명하세요. // Find every natural number up to 100 with exactly 3 factors, and explain why there are no others.
+ 약수가 3개이면 1, 자기 자신, 그 사이의 수 하나이다 // Three factors means 1, the number itself and one more between them
+ 약수의 개수가 3이려면 소수의 제곱 p^2이어야 한다 // To have 3 factors the number must be the square of a prime, p^2
+ 2^2 = 4, 3^2 = 9, 5^2 = 25, 7^2 = 49이고 11^2 = 121은 100을 넘는다 // 2^2 = 4, 3^2 = 9, 5^2 = 25, 7^2 = 49, while 11^2 = 121 is over 100
+ 4, 9, 25, 49의 4개 // 4, 9, 25 and 49: 4 numbers
@g1u2
T 절댓값이 3인 수 a와 절댓값이 7인 수 b가 있습니다. a − b의 값 가운데 가장 큰 값을 구하고, 다른 값보다 크다는 것을 보이세요. // The absolute value of a is 3 and the absolute value of b is 7. Find the greatest value of a − b, and show it is greater than the others.
+ a는 3 또는 −3, b는 7 또는 −7 // a is 3 or −3, and b is 7 or −7
+ 빼는 수가 작을수록 결과가 크므로 a = 3, b = −7 // Subtracting a smaller number gives a larger result, so take a = 3 and b = −7
+ 3 − (−7) = 10
+ 나머지 값은 −4, 4, −10이므로 10이 가장 크다 // The other values are −4, 4 and −10, so 10 is the greatest
T 1 − 2 + 3 − 4 + … + 99 − 100을 하나하나 더하지 않고 구하세요. 어떻게 묶었는지 설명하세요. // Find 1 − 2 + 3 − 4 + … + 99 − 100 without adding one number at a time. Explain how you grouped the terms.
+ 두 개씩 묶는다: (1 − 2) + (3 − 4) + … + (99 − 100) // Group in pairs: (1 − 2) + (3 − 4) + … + (99 − 100)
+ 묶음마다 −1이다 // Each pair is −1
+ 수가 100개이므로 묶음은 50개, 합은 −50 // There are 100 numbers, so 50 pairs, and the sum is −50
T 수직선에서 2까지의 거리가 5 이하인 정수를 모두 더한 값을 구하세요. 빨리 더하는 방법도 쓰세요. // Add all the integers whose distance from 2 on the number line is at most 5. Describe a quick way to add them.
+ 2 − 5 = −3부터 2 + 5 = 7까지의 정수이다 // They run from 2 − 5 = −3 to 2 + 5 = 7
+ 정수는 7 − (−3) + 1 = 11개 // There are 7 − (−3) + 1 = 11 integers
+ 2를 가운데로 대칭이므로 평균이 2이다 // They are balanced around 2, so their average is 2
+ 합은 11 × 2 = 22 // The sum is 11 × 2 = 22
T 두 수 a, b에 대하여 a ◎ b = a × b − a + b라고 약속합니다. (−3 ◎ 2) ◎ 4의 값을 구하세요. // For two numbers a and b, define a ◎ b = a × b − a + b. Find (−3 ◎ 2) ◎ 4.
+ −3 ◎ 2: (−3) × 2 − (−3) + 2 = −1
+ 그다음은 −1 ◎ 4이다 // Next work out −1 ◎ 4
+ (−1) × 4 − (−1) + 4 = 1
T {1|1 × 3} + {1|3 × 5} + {1|5 × 7} + {1|7 × 9} + {1|9 × 11} 의 값을 구하세요. {1|1 × 3} = {1|2} × (1 − {1|3})임을 이용하세요. // Find {1|1 × 3} + {1|3 × 5} + {1|5 × 7} + {1|7 × 9} + {1|9 × 11}. Use the fact that {1|1 × 3} = {1|2} × (1 − {1|3}).
+ 항마다 같은 방법으로 두 분수의 차로 바꾼다 // Turn every term into a difference in the same way
+ {1|2} × (1 − {1|3} + {1|3} − {1|5} + … + {1|9} − {1|11}) // {1|2} × (1 − {1|3} + {1|3} − {1|5} + … + {1|9} − {1|11})
+ 가운데 수들이 지워져 {1|2} × (1 − {1|11}) // The middle terms cancel, leaving {1|2} × (1 − {1|11})
+ {1|2} × {10|11} = {5|11}
T 수직선에서 점 A는 −{5|2}, 점 B는 3을 나타냅니다. A에서 B 쪽으로 선분 AB의 {2|3}만큼 간 점 P가 나타내는 수를 구하세요. // On a number line, A is at −{5|2} and B is at 3. Point P is {2|3} of the way from A to B. Find the number at P.
+ AB의 길이: 3 − (−{5|2}) = {11|2} // Length of AB: 3 − (−{5|2}) = {11|2}
+ {11|2} × {2|3} = {11|3}
+ −{5|2} + {11|3} = {7|6}
T 네 수 −6, −{1|2}, 2, 5에서 서로 다른 세 수를 골라 곱합니다. 가장 큰 곱과 가장 작은 곱의 차를 구하세요. // Choose three different numbers from −6, −{1|2}, 2 and 5 and multiply them. Find the difference between the greatest and the least product.
+ 양수가 되려면 음수를 두 개 고른다: (−6) × (−{1|2}) × 5 = 15가 가장 크다 // For a positive product use both negatives: (−6) × (−{1|2}) × 5 = 15 is the greatest
+ 음수가 되려면 음수를 하나 고른다: (−6) × 2 × 5 = −60이 가장 작다 // For a negative product use one negative: (−6) × 2 × 5 = −60 is the least
+ 15 − (−60) = 75
T (−1) + (−1)^2 + (−1)^3 + … + (−1)^99의 값을 구하세요. 끝의 지수가 100이면 어떻게 달라지는지도 쓰세요. // Find (−1) + (−1)^2 + (−1)^3 + … + (−1)^99. How does the answer change if the last exponent is 100?
+ 지수가 홀수이면 −1, 짝수이면 1이다 // An odd exponent gives −1 and an even one gives 1
+ 두 개씩 묶으면 0이 되고, 98개는 49묶음으로 모두 지워진다 // Each pair adds to 0, so the first 98 terms cancel in 49 pairs
+ 마지막 (−1)^99 = −1이 남아 합은 −1 // The last term (−1)^99 = −1 is left, so the sum is −1
+ 100까지 더하면 모두 짝이 맞아 0이 된다 // Going up to 100, every term has a partner and the sum is 0
@g1u3
T 검은 정사각형 타일을 가로, 세로 n개씩 놓고, 그 둘레를 같은 크기의 흰 타일로 한 줄 둘러쌉니다. 흰 타일의 개수를 n의 식으로 나타내고, 흰 타일이 52개일 때 n을 구하세요. // Black square tiles form an n by n square, and one ring of white tiles of the same size goes around it. Write the number of white tiles in terms of n. If there are 52 white tiles, find n.
+ 네 변에 n개씩, 모서리에 4개 // n tiles along each side and 4 at the corners
+ 흰 타일은 4n + 4개 // There are 4n + 4 white tiles
+ 4n + 4 = 52에서 n = 12 // 4n + 4 = 52 gives n = 12
T 값이 x달러인 신발의 가격을 20% 올렸다가, 다시 그 가격에서 25% 내렸습니다. 마지막 가격은 처음보다 몇 % 싼지 식으로 설명하세요. // Shoes cost x dollars. The price goes up by 20%, and then the new price goes down by 25%. Use an expression to explain what percent cheaper the final price is.
+ 올린 가격은 1.2x // After the rise: 1.2x
+ 내린 가격은 1.2x × 0.75 = 0.9x // After the cut: 1.2x × 0.75 = 0.9x
+ 0.9x는 처음 가격의 90%이므로 10% 싸다 // 0.9x is 90% of the first price, so it is 10% cheaper
T {x − 1|2} − {2x + 1|3} 을 간단히 하고, x = −11일 때의 값을 구하세요. // Simplify {x − 1|2} − {2x + 1|3}, then find its value when x = −11.
+ 분모를 6으로 맞춘다: {3(x − 1) − 2(2x + 1)|6} // Use the common denominator 6: {3(x − 1) − 2(2x + 1)|6}
+ {3x − 3 − 4x − 2|6} = {−x − 5|6}
+ x = −11을 넣으면 {11 − 5|6} = 1 // With x = −11: {11 − 5|6} = 1
T 백의 자리 숫자가 일의 자리 숫자보다 4 큰 세 자리 수가 있습니다. 이 수에서 백의 자리와 일의 자리를 바꾼 수를 빼면 항상 같은 값이 나온다는 것을 식으로 보이고 그 값을 구하세요. // In a three-digit number the hundreds digit is 4 more than the ones digit. Subtract the number made by swapping those two digits. Use expressions to show the result is always the same, and find it.
+ 백, 십, 일의 자리를 a, b, c라 하면 처음 수는 100a + 10b + c // With digits a, b, c the number is 100a + 10b + c
+ 바꾼 수는 100c + 10b + a // The swapped number is 100c + 10b + a
+ 빼면 99a − 99c = 99(a − c) // Subtracting gives 99a − 99c = 99(a − c)
+ a − c = 4이므로 항상 99 × 4 = 396 // Since a − c = 4, it is always 99 × 4 = 396
T 산길 x km를 올라갈 때는 시속 3 km, 같은 길을 내려올 때는 시속 6 km로 걸었습니다. 왕복하는 동안의 평균 속력을 구하고, 시속 4.5 km가 아닌 까닭을 설명하세요. // You walk x km up a trail at 3 km/h and back down the same trail at 6 km/h. Find the average speed for the whole trip, and explain why it is not 4.5 km/h.
+ 걸린 시간: {x|3} + {x|6} = {x|2} (시간) // Time: {x|3} + {x|6} = {x|2} hours
+ 전체 거리는 2x km // The total distance is 2x km
+ 평균 속력은 2x ÷ {x|2} = 4이므로 시속 4 km // Average speed: 2x ÷ {x|2} = 4, so 4 km/h
+ 느리게 걸은 시간이 더 길어서 두 속력의 한가운데보다 느리다 // More time is spent at the slow speed, so the average is below the midpoint
T 길이가 10 cm인 종이띠를 2 cm씩 겹치게 이어 붙입니다. 종이띠 n장을 이은 전체 길이를 식으로 나타내고, 15장일 때의 길이를 구하세요. // Paper strips 10 cm long are glued in a row, each overlapping the next by 2 cm. Write the total length of n strips, then find it for 15 strips.
+ 겹친 곳은 n − 1군데 // There are n − 1 overlaps
+ 10n − 2(n − 1) = 8n + 2
+ n = 15이면 8 × 15 + 2 = 122 (cm) // For n = 15: 8 × 15 + 2 = 122 (cm)
T 2x − y = 0이고 x는 0이 아닐 때, {x + 3y|2x + y} 의 값을 구하세요. // If 2x − y = 0 and x is not 0, find the value of {x + 3y|2x + y}.
+ y = 2x이므로 y 대신 2x를 넣는다 // y = 2x, so replace y with 2x
+ 분자는 x + 6x = 7x, 분모는 2x + 2x = 4x // The top is x + 6x = 7x and the bottom is 2x + 2x = 4x
+ {7x|4x} = {7|4}
T 가로 a m, 세로 b m인 직사각형 화단의 바깥 둘레에 폭 2 m인 길을 냅니다. 길의 넓이를 식으로 나타내고, 화단의 둘레가 40 m일 때 길의 넓이를 구하세요. // A rectangular flower bed is a m by b m, with a path 2 m wide all the way around the outside. Write the area of the path. Then find it when the perimeter of the bed is 40 m.
+ 네 변에 붙은 길: 2a + 2a + 2b + 2b = 4a + 4b // Along the four sides: 2a + 2a + 2b + 2b = 4a + 4b
+ 네 모서리의 정사각형: 4 × 4 = 16 // Four corner squares: 4 × 4 = 16
+ 길의 넓이는 4(a + b) + 16 // The path has area 4(a + b) + 16
+ 2(a + b) = 40에서 a + b = 20이므로 80 + 16 = 96 (m²) // 2(a + b) = 40 gives a + b = 20, so the area is 80 + 16 = 96 (m²)
@g1u4
T 3시와 4시 사이에 시계의 긴바늘과 짧은바늘이 꼭 겹치는 때는 3시 몇 분인지 방정식으로 구하세요. // Between 3:00 and 4:00, how many minutes after 3:00 do the minute hand and hour hand overlap exactly? Use an equation.
+ 1분에 긴바늘은 6°, 짧은바늘은 0.5° 움직인다 // Each minute the minute hand turns 6° and the hour hand 0.5°
+ 3시에 짧은바늘은 90° 앞에 있으므로 6x = 90 + 0.5x // At 3:00 the hour hand is 90° ahead, so 6x = 90 + 0.5x
+ 5.5x = 90
+ x = {180|11} (분), 약 16.4분 // x = {180|11} minutes, about 16.4
T 원가에 30%의 이익을 붙여 정가를 정했다가, 팔리지 않아 정가의 20%를 할인해 팔았더니 6달러의 이익이 남았습니다. 원가를 구하세요. // A shop adds 30% to the cost to set a price, then sells the item at 20% off that price and still makes a profit of $6. Find the cost.
+ 원가를 x달러라 하면 정가는 1.3x // Let the cost be x dollars. The marked price is 1.3x
+ 판 값은 1.3x × 0.8 = 1.04x // The selling price is 1.3x × 0.8 = 1.04x
+ 1.04x − x = 6, 곧 0.04x = 6 // 1.04x − x = 6, that is 0.04x = 6
+ x = 150 (달러) // x = 150 (dollars)
T 두 방정식 2x − 5 = 7과 ax − 4 = 2a + 8의 해가 같을 때 a의 값을 구하고 확인하세요. // The equations 2x − 5 = 7 and ax − 4 = 2a + 8 have the same solution. Find a and check your answer.
+ 2x − 5 = 7에서 x = 6 // 2x − 5 = 7 gives x = 6
+ 둘째 식에 넣으면 6a − 4 = 2a + 8 // Put it in the second equation: 6a − 4 = 2a + 8
+ 4a = 12이므로 a = 3 // 4a = 12, so a = 3
+ 확인: 3 × 6 − 4 = 14, 2 × 3 + 8 = 14 // Check: 3 × 6 − 4 = 14 and 2 × 3 + 8 = 14
T 둘레가 600 m인 호수를 두 사람이 같은 곳에서 동시에 출발하여 각각 1분에 70 m, 80 m씩 걷습니다. 반대 방향으로 돌 때와 같은 방향으로 돌 때, 처음 만나는 것은 각각 몇 분 뒤인지 구하세요. // Two people start together at one point of a 600 m path around a lake, walking 70 m and 80 m per minute. After how many minutes do they first meet if they walk in opposite directions? In the same direction?
+ 반대 방향: 두 사람이 걸은 거리의 합이 600이다 // Opposite directions: their distances add to 600
+ 70x + 80x = 600에서 x = 4 (분) // 70x + 80x = 600 gives x = 4 (minutes)
+ 같은 방향: 두 사람이 걸은 거리의 차가 600이다 // Same direction: their distances differ by 600
+ 80x − 70x = 600에서 x = 60 (분) // 80x − 70x = 600 gives x = 60 (minutes)
T 빈 물통을 채우는 데 A관은 6시간, B관은 4시간이 걸리고, 가득 찬 물통을 비우는 데 C관은 12시간이 걸립니다. 세 관을 모두 열면 빈 물통이 몇 시간 만에 가득 차는지 구하세요. // Pipe A fills an empty tank in 6 hours and pipe B in 4 hours. Pipe C empties a full tank in 12 hours. With all three open, how many hours does it take to fill the empty tank?
+ 한 시간에 A는 {1|6}, B는 {1|4}를 채우고 C는 {1|12}을 뺀다 // In one hour A fills {1|6}, B fills {1|4} and C drains {1|12}
+ {1|6} + {1|4} − {1|12} = {1|3}
+ {1|3}x = 1이므로 x = 3 (시간) // {1|3}x = 1, so x = 3 (hours)
T 각 자리 숫자의 합이 11인 두 자리 자연수가 있습니다. 십의 자리와 일의 자리를 바꾸면 처음 수보다 27이 커집니다. 처음 수를 구하세요. // The digits of a two-digit number add to 11. Swapping the digits makes the number 27 greater. Find the original number.
+ 십의 자리를 x라 하면 일의 자리는 11 − x // Let the tens digit be x. The ones digit is 11 − x
+ 10(11 − x) + x = 10x + (11 − x) + 27
+ 110 − 9x = 9x + 38, 18x = 72, x = 4 // 110 − 9x = 9x + 38, so 18x = 72 and x = 4
+ 처음 수는 47, 확인: 74 − 47 = 27 // The number is 47. Check: 74 − 47 = 27
T 길이가 24 cm인 양초는 한 시간에 2 cm씩, 18 cm인 양초는 한 시간에 1.25 cm씩 탑니다. 동시에 불을 붙이면 몇 시간 뒤에 길이가 같아지는지, 그때의 길이는 얼마인지 구하세요. // A 24 cm candle burns 2 cm per hour and an 18 cm candle burns 1.25 cm per hour. They are lit together. After how many hours are they the same length, and what is that length?
+ x시간 뒤의 길이는 24 − 2x, 18 − 1.25x // After x hours the lengths are 24 − 2x and 18 − 1.25x
+ 24 − 2x = 18 − 1.25x에서 0.75x = 6 // 24 − 2x = 18 − 1.25x gives 0.75x = 6
+ x = 8 (시간) // x = 8 (hours)
+ 길이는 24 − 16 = 8 (cm)이고 18 − 10 = 8로 같다 // The length is 24 − 16 = 8 (cm), and 18 − 10 = 8 agrees
T x에 대한 방정식 ax = x + 12의 해가 자연수가 되게 하는 자연수 a를 모두 구하세요. // Find every natural number a for which the solution of ax = x + 12 is a natural number.
+ (a − 1)x = 12
+ x가 자연수이려면 a − 1이 12의 약수여야 한다 // For x to be a natural number, a − 1 must be a factor of 12
+ a − 1 = 1, 2, 3, 4, 6, 12
+ a = 2, 3, 4, 5, 7, 13의 6개 // a = 2, 3, 4, 5, 7 or 13, which is 6 values
@g1u5
T 세 점 A(−2, 3), B(4, 3), C(1, −2)를 꼭짓점으로 하는 삼각형의 넓이를 구하세요. 밑변과 높이를 어떻게 정했는지 쓰세요. // Find the area of the triangle with vertices A(−2, 3), B(4, 3) and C(1, −2). Say how you chose the base and height.
~ gr; -4,6,-3,5; =; s-2,3,4,3,1,-2,-2,3; p-2,3,A; p4,3,B; p1,-2,C
+ A와 B는 y좌표가 같으므로 AB는 가로 선분이고 길이는 4 − (−2) = 6 // A and B have the same y-coordinate, so AB is horizontal with length 4 − (−2) = 6
+ C에서 AB까지의 높이는 3 − (−2) = 5 // The height from C to AB is 3 − (−2) = 5
+ 넓이는 {1|2} × 6 × 5 = 15 // The area is {1|2} × 6 × 5 = 15
T 정비례 관계 y = ax의 그래프가 두 점 (−4, 6), (b, −9)를 지날 때 a와 b의 값을 구하세요. // The graph of y = ax passes through (−4, 6) and (b, −9). Find a and b.
+ 6 = −4a이므로 a = −{3|2} // 6 = −4a, so a = −{3|2}
+ y = −{3|2}x에 (b, −9)를 넣는다: −9 = −{3|2}b // Put (b, −9) in y = −{3|2}x: −9 = −{3|2}b
+ b = 9 × {2|3} = 6이므로 b = 6 // b = 9 × {2|3} = 6, so b = 6
T 반비례 관계 y = {12|x} 의 그래프 위의 점 가운데 x좌표와 y좌표가 모두 정수인 점은 몇 개인지 구하세요. // How many points on the graph of y = {12|x} have integers for both coordinates?
+ x와 y가 정수이려면 x는 12의 약수이거나 그 음수여야 한다 // For both to be integers, x must be a factor of 12 or the negative of one
+ 양수인 x는 1, 2, 3, 4, 6, 12의 6개 // The positive values are 1, 2, 3, 4, 6, 12, which is 6
+ 음수도 6개이므로 모두 12개 // There are 6 negative ones too, so 12 points in all
T y = ax의 그래프와 y = {b|x} 의 그래프가 점 (2, 6)에서 만납니다. a, b를 구하고, 두 그래프가 만나는 다른 한 점도 구하세요. // The graphs of y = ax and y = {b|x} meet at (2, 6). Find a and b, and find the other point where they meet.
+ 6 = 2a에서 a = 3 // 6 = 2a gives a = 3
+ 6 = {b|2} 에서 b = 12 // 6 = {b|2} gives b = 12
+ 두 그래프는 모두 원점에 대하여 대칭이다 // Both graphs are symmetric about the origin
+ 다른 점은 (−2, −6), 확인: 3 × (−2) = −6, 12 ÷ (−2) = −6 // The other point is (−2, −6). Check: 3 × (−2) = −6 and 12 ÷ (−2) = −6
T 점 P(3, 6)과 x축에 대하여 대칭인 점을 Q, 원점에 대하여 대칭인 점을 R이라 합니다. 삼각형 PQR의 넓이를 구하세요. // Q is the reflection of P(3, 6) in the x-axis, and R is its reflection in the origin. Find the area of triangle PQR.
+ Q(3, −6), R(−3, −6)
+ PQ는 세로 선분으로 길이 12, QR은 가로 선분으로 길이 6 // PQ is vertical with length 12, and QR is horizontal with length 6
+ Q에서 직각이므로 넓이는 {1|2} × 12 × 6 = 36 // There is a right angle at Q, so the area is {1|2} × 12 × 6 = 36
T 8명이 일하면 15일이 걸리는 일이 있습니다. 모두 같은 빠르기로 일할 때, 이 일을 10일 만에 끝내려면 몇 명이 더 필요한지 관계식을 세워 구하세요. // A job takes 8 people 15 days. If everyone works at the same rate, how many more people are needed to finish in 10 days? Write a relationship first.
+ 사람 수 x와 날수 y의 곱이 일정하므로 반비례이다 // People times days stays the same, so x and y are inversely proportional
+ xy = 8 × 15 = 120
+ y = 10이면 x = 12 // When y = 10, x = 12
+ 12 − 8 = 4명이 더 필요하다 // 12 − 8 = 4 more people are needed
T 점 (ab, a + b)가 제4사분면 위의 점일 때, 점 (−a, b)는 제몇 사분면 위의 점인지 까닭과 함께 쓰세요. // The point (ab, a + b) is in Quadrant 4. Which quadrant contains (−a, b)? Give reasons.
+ 제4사분면이므로 ab > 0, a + b < 0 // In Quadrant 4, ab > 0 and a + b < 0
+ 곱이 양수이면 부호가 같고, 합이 음수이므로 둘 다 음수이다 // A positive product means equal signs, and a negative sum means both are negative
+ −a > 0, b < 0이므로 제4사분면 // −a > 0 and b < 0, so it is in Quadrant 4
T 45 km 길을 자전거로 달립니다. A는 시속 15 km, B는 시속 10 km로 동시에 출발합니다. 달린 거리 y km와 시간 x시간의 관계식을 각각 쓰고, B는 A보다 몇 분 늦게 도착하는지 구하세요. // Two cyclists start together on a 45 km route, A at 15 km/h and B at 10 km/h. Write y (km) in terms of x (hours) for each. How many minutes after A does B arrive?
+ A는 y = 15x, B는 y = 10x // A: y = 15x, and B: y = 10x
+ A는 45 = 15x에서 3시간 // A: 45 = 15x gives 3 hours
+ B는 45 = 10x에서 4.5시간 // B: 45 = 10x gives 4.5 hours
+ 1.5시간, 곧 90분 늦게 도착한다 // B arrives 1.5 hours later, which is 90 minutes
@g1u6
T 한 직선 위에 세 점 A, B, C가 있고 AB = 14 cm, BC = 6 cm입니다. AB의 중점을 M, BC의 중점을 N이라 할 때 MN의 길이로 될 수 있는 값을 모두 구하세요. // A, B and C are on one line with AB = 14 cm and BC = 6 cm. M is the midpoint of AB and N is the midpoint of BC. Find all possible lengths of MN.
+ MB = 7, BN = 3
+ C가 B의 바깥쪽에 있으면 MN = 7 + 3 = 10 (cm) // If C is beyond B, MN = 7 + 3 = 10 (cm)
+ C가 A와 B 사이에 있으면 MN = 7 − 3 = 4 (cm) // If C is between A and B, MN = 7 − 3 = 4 (cm)
+ 답은 10 cm 또는 4 cm // MN is 10 cm or 4 cm
T 다섯 점 가운데 세 점만 한 직선 위에 있고, 그 밖의 어느 세 점도 한 직선 위에 있지 않습니다. 두 점을 지나는 서로 다른 직선은 모두 몇 개인지 구하세요. // Among five points, exactly one set of three lies on a line, and no other three points are in line. How many different lines pass through at least two of the points?
+ 두 점씩 고르는 방법은 5 × 4 ÷ 2 = 10가지 // Choosing two points can be done in 5 × 4 ÷ 2 = 10 ways
+ 한 직선 위의 세 점에서 고른 3가지는 모두 같은 직선이다 // The 3 choices from the three points in line all give the same line
+ 10 − 3 + 1 = 8개 // 10 − 3 + 1 = 8 lines
T 직선 AB 위의 점 O에서 반직선 OC, OD를 차례로 그었더니 ∠AOC : ∠COD : ∠DOB = 2 : 3 : 4였습니다. ∠COD의 크기를 구하고, ∠AOD의 크기도 구하세요. // From point O on line AB, rays OC and OD are drawn in order so that ∠AOC : ∠COD : ∠DOB = 2 : 3 : 4. Find ∠COD and ∠AOD.
+ 세 각의 합은 평각 180° // The three angles make a straight angle, 180°
+ 2 + 3 + 4 = 9이므로 한 부분은 180 ÷ 9 = 20 (도) // 2 + 3 + 4 = 9, so one part is 180 ÷ 9 = 20 (degrees)
+ ∠COD = 60°, ∠AOD = 40° + 60° = 100° // ∠COD = 60° and ∠AOD = 40° + 60° = 100°
T 평행한 두 직선 l, m이 한 직선과 두 점 P, Q에서 만납니다. 직선의 같은 쪽에 있는 안쪽 두 각(동측내각)을 각각 이등분하는 두 선이 점 R에서 만날 때 ∠PRQ의 크기를 구하고 까닭을 쓰세요. // Parallel lines l and m meet a third line at P and Q. The two interior angles on the same side of that line are bisected, and the bisectors meet at R. Find ∠PRQ with reasons.
+ l ∥ m이므로 동측내각의 합은 180° // Since l ∥ m, the two interior angles add to 180°
+ 이등분한 각의 합 ∠RPQ + ∠RQP = 90° // Their halves add to 90°: ∠RPQ + ∠RQP = 90°
+ 삼각형 PRQ에서 ∠PRQ = 180° − 90° = 90° // In triangle PRQ, ∠PRQ = 180° − 90° = 90°
T 정육면체의 모서리 12개에서 두 개를 고를 때, 꼬인 위치에 있는 모서리의 쌍은 모두 몇 쌍인지 구하세요. // Choose two of the 12 edges of a cube. How many pairs of edges are skew?
+ 한 모서리와 만나는 모서리 4개, 평행한 모서리 3개 // Each edge meets 4 edges and is parallel to 3
+ 꼬인 위치는 11 − 4 − 3 = 4개 // So it is skew to 11 − 4 − 3 = 4 edges
+ 쌍을 두 번씩 세므로 12 × 4 ÷ 2 = 24쌍 // Every pair is counted twice, so 12 × 4 ÷ 2 = 24 pairs
T 삼각기둥 ABC-DEF에서 AD, BE, CF가 옆 모서리입니다. 모서리 AB와 꼬인 위치에 있는 모서리를 모두 쓰고, 그 밖의 모서리는 왜 아닌지 설명하세요. // In triangular prism ABC-DEF the side edges are AD, BE and CF. List every edge skew to AB, and explain why the other edges are not.
+ AC, BC, AD, BE는 AB와 만난다 // AC, BC, AD and BE meet AB
+ DE는 AB와 평행하다 // DE is parallel to AB
+ 만나지도 평행하지도 않은 모서리는 CF, DF, EF의 3개 // The edges that neither meet it nor are parallel to it are CF, DF and EF: 3 edges
T 서로 다른 네 직선이 한 점에서 만날 때 생기는 맞꼭지각은 모두 몇 쌍인지 구하세요. (평각보다 작은 각만 셉니다.) // Four different lines meet at one point. How many pairs of vertically opposite angles are formed? (Count only angles smaller than 180°.)
+ 두 직선이 만나면 맞꼭지각이 2쌍 생긴다 // Two crossing lines make 2 pairs
+ 네 직선에서 두 직선을 고르는 방법은 4 × 3 ÷ 2 = 6가지 // Two of the four lines can be chosen in 4 × 3 ÷ 2 = 6 ways
+ 6 × 2 = 12쌍 // 6 × 2 = 12 pairs
T 어떤 각의 여각(더해서 90°)이 그 각의 보각(더해서 180°)의 {1|4}입니다. 이 각의 크기를 구하고 확인하세요. // The complement of an angle (they add to 90°) is {1|4} of its supplement (they add to 180°). Find the angle and check.
+ 각을 x°라 하면 90 − x = {1|4}(180 − x) // Let the angle be x°: 90 − x = {1|4}(180 − x)
+ 360 − 4x = 180 − x
+ 3x = 180이므로 x = 60 // 3x = 180, so x = 60
+ 확인: 여각 30°, 보각 120°이고 120 ÷ 4 = 30 // Check: complement 30°, supplement 120°, and 120 ÷ 4 = 30
@g1u7
T 세 변의 길이가 x cm, 5 cm, 9 cm인 삼각형이 있습니다. x가 자연수일 때 될 수 있는 값은 몇 개인지 구하세요. // A triangle has sides x cm, 5 cm and 9 cm. If x is a natural number, how many values can it take?
+ x가 가장 길 때: x < 5 + 9 = 14 // If x is the longest side: x < 5 + 9 = 14
+ 9가 가장 길 때: 9 < x + 5에서 x > 4 // If 9 is the longest: 9 < x + 5 gives x > 4
+ 5부터 13까지 9개 // From 5 to 13: 9 values
T 둘레가 20 cm이고 세 변의 길이가 모두 자연수(cm)인 이등변삼각형은 모두 몇 개인지 구하고, 세 변의 길이를 쓰세요. // An isosceles triangle has perimeter 20 cm and all sides are whole numbers of centimetres. How many such triangles are there? List their sides.
+ 같은 두 변을 a라 하면 나머지 변은 20 − 2a // Let the equal sides be a. The third side is 20 − 2a
+ 20 − 2a > 0에서 a < 10, 20 − 2a < 2a에서 a > 5 // 20 − 2a > 0 gives a < 10, and 20 − 2a < 2a gives a > 5
+ a = 6, 7, 8, 9: (6, 6, 8), (7, 7, 6), (8, 8, 4), (9, 9, 2)
+ 모두 4개 // There are 4 triangles
T 정사각형 ABCD의 안쪽에 정삼각형 EBC가 있습니다. ∠AED의 크기를 구하세요. // Equilateral triangle EBC lies inside square ABCD. Find ∠AED.
+ ∠ABE = 90° − 60° = 30°
+ BA = BE이므로 ∠BEA = (180° − 30°) ÷ 2 = 75°, 같은 까닭으로 ∠CED = 75° // BA = BE, so ∠BEA = (180° − 30°) ÷ 2 = 75°. In the same way ∠CED = 75°
+ ∠AED = 360° − 60° − 75° − 75° = 150°
T ∠A = 90°이고 AB = AC인 직각이등변삼각형 ABC가 있습니다. 삼각형의 바깥을 지나고 A를 지나는 직선에 B, C에서 내린 수선의 발을 D, E라 합니다. BD = 5 cm, CE = 3 cm일 때 DE의 길이를 합동을 이용해 구하세요. // In triangle ABC, ∠A = 90° and AB = AC. A line through A stays outside the triangle, and D and E are the feet of the perpendiculars from B and C to it. If BD = 5 cm and CE = 3 cm, use congruence to find DE.
~ gr; -6,4,-0.8,6; =; !; G-6,0,4,0; s0,0,-5,3,3,5,0,0; d-5,3,-5,0; d3,5,3,0; n0,-0.5,A; n-5.4,3.3,B; n3.4,5.4,C; n-5,-0.5,D; n3,-0.5,E
+ ∠DAB + ∠EAC = 90°이고 ∠DAB + ∠DBA = 90°이므로 ∠DBA = ∠EAC // ∠DAB + ∠EAC = 90° and ∠DAB + ∠DBA = 90°, so ∠DBA = ∠EAC
+ AB = AC이고 양 끝 각이 같으므로 △ABD ≡ △CAE // AB = AC and the angles at both ends match, so △ABD ≡ △CAE
+ AD = CE = 3, AE = BD = 5
+ DE = 3 + 5 = 8 (cm)
T 길이가 3, 4, 5, 6, 8인 막대가 하나씩 있습니다. 세 개를 골라 만들 수 있는 삼각형은 모두 몇 개인지 구하세요. // You have one stick of each length 3, 4, 5, 6 and 8. How many different triangles can you make by choosing three sticks?
+ 세 개를 고르는 방법은 모두 10가지 // There are 10 ways to choose three sticks
+ 가장 긴 막대가 나머지 둘의 합보다 짧아야 한다 // The longest must be shorter than the sum of the other two
+ (3, 4, 8)은 3 + 4 < 8, (3, 5, 8)은 3 + 5 = 8이라 안 된다 // (3, 4, 8) fails because 3 + 4 < 8, and (3, 5, 8) fails because 3 + 5 = 8
+ 10 − 2 = 8개 // 10 − 2 = 8 triangles
T 다음에서 삼각형 ABC가 하나로 정해지는 것은 몇 개인지 구하고, 아닌 것은 까닭을 쓰세요. (가) AB = 5, BC = 6, CA = 12  (나) AB = 5, BC = 7, ∠B = 60°  (다) AB = 6, ∠A = 50°, ∠B = 70°  (라) ∠A = 40°, ∠B = 60°, ∠C = 80° // How many of these fix exactly one triangle ABC? Give a reason for each that does not. (i) AB = 5, BC = 6, CA = 12  (ii) AB = 5, BC = 7, ∠B = 60°  (iii) AB = 6, ∠A = 50°, ∠B = 70°  (iv) ∠A = 40°, ∠B = 60°, ∠C = 80°
+ (가) 5 + 6 < 12이므로 삼각형이 안 된다 // (i) 5 + 6 < 12, so there is no triangle
+ (나) 두 변과 끼인각, (다) 한 변과 양 끝 각이므로 하나로 정해진다 // (ii) two sides and the included angle, and (iii) one side and the angles at its ends, each fix one triangle
+ (라) 모양은 같고 크기가 다른 삼각형이 끝없이 많다 // (iv) there are endless triangles of the same shape and different sizes
+ 답은 2개 // The answer is 2
T 한 변이 6 cm인 정사각형 두 개가 있습니다. 한 정사각형의 꼭짓점이 다른 정사각형의 대각선의 교점 O에 놓여 비스듬히 겹쳐 있습니다. 겹친 부분의 넓이를 합동을 이용해 구하세요. // Two squares have side 6 cm. A corner of one sits at the centre O of the other, and it is turned at a slant. Use congruence to find the area where they overlap.
+ O에서 정사각형의 두 꼭짓점에 이은 선분은 길이가 같고 서로 수직이다 // The segments from O to two neighbouring corners of the square are equal and perpendicular
+ 겹친 부분 밖으로 나간 작은 삼각형과 안으로 들어온 작은 삼각형이 합동이다 (한 변과 양 끝 각) // The small triangle left out and the small triangle taken in are congruent (one side and the angles at its ends)
+ 그래서 겹친 넓이는 언제나 정사각형의 {1|4} // So the overlap is always {1|4} of the square
+ 36 ÷ 4 = 9 (cm²)
T 정삼각형 ABC의 변 AB, BC, CA 위에 AD = BE = CF가 되게 점 D, E, F를 잡습니다. ∠DEF의 크기를 구하고 까닭을 설명하세요. // Points D, E and F are on sides AB, BC and CA of equilateral triangle ABC with AD = BE = CF. Find ∠DEF and explain.
+ 변의 길이가 같으므로 BD = CE = AF // The sides are equal, so BD = CE = AF
+ ∠A = ∠B = ∠C = 60°이고 끼인 두 변이 같아 △ADF ≡ △BED ≡ △CFE // With ∠A = ∠B = ∠C = 60° between equal sides, △ADF ≡ △BED ≡ △CFE
+ DF = ED = FE이므로 △DEF는 정삼각형 // DF = ED = FE, so △DEF is equilateral
+ ∠DEF = 60°
@g1u8
T 정다각형의 한 내각과 한 외각의 크기의 비가 7 : 2입니다. 이 정다각형의 대각선은 모두 몇 개인지 구하세요. // In a regular polygon the ratio of an interior angle to an exterior angle is 7 : 2. How many diagonals does the polygon have?
+ 한 내각과 한 외각의 합은 180°이므로 외각은 180 × {2|9} = 40 (도) // Together they make 180°, so the exterior angle is 180 × {2|9} = 40 (degrees)
+ 외각의 합은 360°이므로 360 ÷ 40 = 9, 정구각형 // The exterior angles add to 360°, and 360 ÷ 40 = 9, so there are 9 sides
+ 대각선은 9 × 6 ÷ 2 = 27개 // It has 9 × 6 ÷ 2 = 27 diagonals
T 정오각형 ABCDE에 대각선을 모두 그으면 별 모양이 생깁니다. 별의 뾰족한 끝의 각 ∠CAD의 크기를 구하세요. // Drawing all the diagonals of regular pentagon ABCDE makes a star. Find ∠CAD, the angle at a tip of the star.
~ reg; 5; ; ; all
+ 한 내각은 540 ÷ 5 = 108 (도) // Each interior angle is 540 ÷ 5 = 108 (degrees)
+ 삼각형 ABC는 AB = BC인 이등변삼각형이므로 ∠BAC = (180° − 108°) ÷ 2 = 36° // Triangle ABC has AB = BC, so ∠BAC = (180° − 108°) ÷ 2 = 36°
+ 같은 방법으로 ∠EAD = 36° // In the same way ∠EAD = 36°
+ ∠CAD = 108° − 36° − 36° = 36°
T 어떤 다각형의 내각을 하나만 빼고 모두 더했더니 1000°였습니다. 이 다각형은 몇 각형이고, 빠뜨린 각은 몇 도인지 구하세요. // Someone adds all the interior angles of a polygon except one and gets 1000°. How many sides does the polygon have, and what is the missing angle?
+ 내각의 합은 180°의 배수이다 // The interior angle sum is a multiple of 180°
+ 빠뜨린 각은 0°보다 크고 180°보다 작으므로 합은 1000°와 1180° 사이, 곧 1080° // The missing angle is between 0° and 180°, so the sum is between 1000° and 1180°: it is 1080°
+ 180 × (n − 2) = 1080에서 n = 8, 팔각형 // 180 × (n − 2) = 1080 gives n = 8, an octagon
+ 빠뜨린 각은 1080 − 1000 = 80 (도) // The missing angle is 1080 − 1000 = 80 (degrees)
T 호의 길이가 6π cm, 넓이가 27π cm²인 부채꼴의 반지름과 중심각의 크기를 구하세요. // A sector has arc length 6π cm and area 27π cm². Find its radius and central angle.
+ S = {1|2}rl이므로 27π = {1|2} × r × 6π // S = {1|2}rl, so 27π = {1|2} × r × 6π
+ r = 9 (cm)
+ 2π × 9 × {x|360} = 6π
+ x = 120이므로 중심각은 120° // x = 120, so the central angle is 120°
T 밑면의 반지름이 4 cm인 원통 세 개를 서로 맞닿게 삼각형 모양으로 세우고 끈으로 팽팽하게 한 바퀴 묶습니다. 끈의 길이는 최소 몇 cm일까요? (매듭은 생각하지 않습니다.) // Three cans of radius 4 cm stand touching each other in a triangle. A string is pulled tight once around them. Find its shortest length, ignoring the knot.
+ 곧은 부분: 중심을 이은 정삼각형의 변과 같으므로 8 cm가 3개, 24 cm // Straight parts equal the sides of the triangle joining the centres: 3 pieces of 8 cm, or 24 cm
+ 굽은 부분: 세 곳의 중심각이 각각 120°이므로 모으면 원 하나 // Curved parts: three arcs of 120° make one full circle
+ 원의 둘레는 2π × 4 = 8π // The circle has circumference 2π × 4 = 8π
+ (24 + 8π) cm
T 정오각형과 정사각형이 한 변 AB를 공유하며 서로 반대쪽에 붙어 있습니다. 점 A에서 정오각형의 다른 변과 정사각형의 다른 변이 이루는 바깥쪽 각의 크기를 구하세요. // A regular pentagon and a square share side AB, on opposite sides of it. At A, find the outer angle between the pentagon’s other side and the square’s other side.
+ 정오각형의 한 내각은 108° // An interior angle of the pentagon is 108°
+ 정사각형의 한 내각은 90° // An interior angle of the square is 90°
+ 360 − 108 − 90 = 162 (도) // 360 − 108 − 90 = 162 (degrees)
T 한 변이 6 cm인 정삼각형 ABC가 직선 위에 변 BC를 대고 있습니다. 미끄러지지 않게 오른쪽으로 굴려 처음 모양으로 되돌아올 때까지, 꼭짓점 A가 움직인 거리를 구하세요. // Equilateral triangle ABC with side 6 cm rests on a line along side BC. It rolls to the right without slipping until it first looks as it did at the start, with BC on the line. Find the distance moved by vertex A.
+ 한 번 구를 때마다 120° 돌고, 모두 3번 구른다 // Each roll turns it 120°, and there are 3 rolls
+ C와 B가 중심일 때 A는 반지름 6인 호를 그리고, A가 중심일 때는 움직이지 않는다 // When C and B are the pivots A draws an arc of radius 6. When A itself is the pivot it does not move
+ 호 하나는 2π × 6 × {120|360} = 4π // One arc is 2π × 6 × {120|360} = 4π
+ 2 × 4π = 8π (cm)
T 한 꼭짓점에서 그을 수 있는 대각선이 9개인 정다각형의 한 내각의 크기를 구하세요. // In a regular polygon, 9 diagonals can be drawn from one vertex. Find the size of one interior angle.
+ n − 3 = 9에서 n = 12 // n − 3 = 9 gives n = 12
+ 한 외각은 360 ÷ 12 = 30 (도) // Each exterior angle is 360 ÷ 12 = 30 (degrees)
+ 한 내각은 180 − 30 = 150 (도) // Each interior angle is 180 − 30 = 150 (degrees)
@g1u9
T 반지름이 2 cm인 공 세 개가 꼭 맞게 들어가는 원기둥 모양의 통이 있습니다. 공을 넣고 남는 공간의 부피를 구하세요. // Three balls of radius 2 cm fit exactly in a cylindrical can. Find the volume of the space left over.
+ 통은 반지름 2 cm, 높이 12 cm이므로 π × 2^2 × 12 = 48π // The can has radius 2 cm and height 12 cm: π × 2^2 × 12 = 48π
+ 공 하나는 {4|3}π × 2^3 = {32|3}π, 세 개는 32π // One ball is {4|3}π × 2^3 = {32|3}π, so three make 32π
+ 48π − 32π = 16π (cm³)
T 밑면의 반지름이 5 cm, 모선의 길이가 12 cm인 원뿔이 있습니다. 옆면을 펼친 부채꼴의 중심각의 크기와 원뿔의 겉넓이를 구하세요. // A cone has base radius 5 cm and slant height 12 cm. Find the central angle of the sector made by its side, and the total surface area.
+ 부채꼴의 호는 밑면의 둘레 10π와 같다 // The arc of the sector equals the base circumference, 10π
+ 24π × {x|360} = 10π에서 x = 150, 중심각 150° // 24π × {x|360} = 10π gives x = 150, so the angle is 150°
+ 옆넓이 π × 5 × 12 = 60π, 밑넓이 25π // Side area π × 5 × 12 = 60π and base area 25π
+ 겉넓이 60π + 25π = 85π (cm²) // Total: 60π + 25π = 85π (cm²)
T 밑면이 가로 10 cm, 세로 8 cm인 직육면체 모양의 수조에 물이 6 cm 높이로 들어 있습니다. 한 모서리가 4 cm인 쇠 정육면체를 완전히 잠기게 넣으면 물의 높이는 몇 cm가 될까요? // A rectangular tank with a 10 cm by 8 cm base holds water 6 cm deep. An iron cube with edge 4 cm is put in and is completely covered. How deep is the water now?
+ 정육면체의 부피는 4^3 = 64 (cm³) // The cube has volume 4^3 = 64 (cm³)
+ 올라간 높이는 64 ÷ 80 = 0.8 (cm) // The water rises 64 ÷ 80 = 0.8 (cm)
+ 6 + 0.8 = 6.8 (cm)이고 4 cm보다 높아 정말 잠긴다 // 6 + 0.8 = 6.8 (cm), and this is more than 4 cm, so the cube really is covered
T 모서리가 24개인 각기둥이 있습니다. 이 각기둥의 면의 개수와 꼭짓점의 개수의 합을 구하세요. // A prism has 24 edges. Find the sum of its number of faces and its number of vertices.
+ n각기둥의 모서리는 3n개이므로 3n = 24, n = 8 // A prism with an n-sided base has 3n edges, so 3n = 24 and n = 8
+ 면은 n + 2 = 10개, 꼭짓점은 2n = 16개 // It has n + 2 = 10 faces and 2n = 16 vertices
+ 10 + 16 = 26
T 평행한 두 변이 3 cm, 6 cm이고 높이가 4 cm인 직각사다리꼴이 있습니다. 두 변에 수직인 변을 축으로 한 바퀴 돌린 회전체(원뿔대)의 부피를 구하세요. // A right trapezoid has parallel sides 3 cm and 6 cm and height 4 cm. It is turned once around the side perpendicular to them, making a frustum. Find its volume.
+ 원뿔대를 큰 원뿔에서 작은 원뿔을 뺀 것으로 본다 // See the frustum as a large cone minus a small cone
+ 반지름의 비가 3 : 6 = 1 : 2이므로 작은 원뿔의 높이는 4 cm, 큰 원뿔은 8 cm // The radii are 3 : 6 = 1 : 2, so the small cone is 4 cm high and the large one 8 cm
+ {1|3}π × 6^2 × 8 = 96π,  {1|3}π × 3^2 × 4 = 12π
+ 96π − 12π = 84π (cm³)
T 한 모서리가 6 cm인 정육면체에서 한 꼭짓점과 이웃한 세 꼭짓점을 지나는 평면으로 그 꼭짓점 쪽을 잘라 냅니다. 남은 입체의 부피를 구하세요. // A cube has edge 6 cm. A plane through the three corners next to one vertex cuts that vertex off. Find the volume of the solid that remains.
+ 잘라 낸 것은 삼각뿔이다. 밑면을 직각삼각형으로 보면 넓이는 {1|2} × 6 × 6 = 18 // The piece cut off is a pyramid. Its right-triangle base has area {1|2} × 6 × 6 = 18
+ 부피는 {1|3} × 18 × 6 = 36 // Its volume is {1|3} × 18 × 6 = 36
+ 6^3 − 36 = 180 (cm³)
T 바깥 반지름 5 cm, 안쪽 반지름 3 cm, 높이 10 cm인 속이 빈 원기둥 모양의 관이 있습니다. 물감에 완전히 담갔을 때 색이 묻는 넓이를 모두 구하세요. // A pipe is a hollow cylinder with outer radius 5 cm, inner radius 3 cm and height 10 cm. It is dipped completely in paint. Find the total painted area.
+ 바깥 옆면 2π × 5 × 10 = 100π // Outside: 2π × 5 × 10 = 100π
+ 안쪽 옆면 2π × 3 × 10 = 60π // Inside: 2π × 3 × 10 = 60π
+ 위아래 고리 (25π − 9π) × 2 = 32π // The two rings: (25π − 9π) × 2 = 32π
+ 100π + 60π + 32π = 192π (cm²)
T 밑면의 반지름이 6 cm, 높이가 12 cm인 원뿔 모양 그릇을 뒤집어 놓고 1분에 4π cm³씩 물을 넣습니다. 물의 높이가 6 cm가 된 뒤, 몇 분을 더 넣어야 가득 찰까요? // A cone-shaped container with radius 6 cm and height 12 cm stands on its tip. Water flows in at 4π cm³ per minute. After the water reaches a height of 6 cm, how many more minutes until it is full?
+ 가득 찬 부피 {1|3}π × 6^2 × 12 = 144π // Full volume: {1|3}π × 6^2 × 12 = 144π
+ 높이가 절반이면 물의 반지름도 절반인 3 cm이므로 {1|3}π × 3^2 × 6 = 18π // At half the height the radius is also half, 3 cm: {1|3}π × 3^2 × 6 = 18π
+ 남은 부피 144π − 18π = 126π // Left to fill: 144π − 18π = 126π
+ 126 ÷ 4 = 31.5 (분) // 126 ÷ 4 = 31.5 (minutes)
@g1u10
T 다섯 수의 평균이 12입니다. 이 가운데 한 수를 뺐더니 나머지 네 수의 평균이 11이 되었습니다. 뺀 수를 구하세요. // Five numbers have a mean of 12. When one is removed, the other four have a mean of 11. Find the number removed.
+ 다섯 수의 합은 12 × 5 = 60 // The five add to 12 × 5 = 60
+ 네 수의 합은 11 × 4 = 44 // The four add to 11 × 4 = 44
+ 뺀 수는 60 − 44 = 16 // The number removed is 60 − 44 = 16
T 네 수 3, 5, 10, x의 평균과 중앙값이 같습니다. 자연수 x의 값을 모두 구하세요. // The numbers 3, 5, 10 and x have equal mean and median. Find every natural number x.
+ 평균은 {18 + x|4} // The mean is {18 + x|4}
+ x가 10 이상이면 중앙값은 7.5이므로 18 + x = 30, x = 12 // If x is 10 or more the median is 7.5, so 18 + x = 30 and x = 12
+ x가 3과 10 사이이면 중앙값은 {5 + x|2} 이므로 18 + x = 10 + 2x, x = 8 // If x is between 3 and 10 the median is {5 + x|2}, so 18 + x = 10 + 2x and x = 8
+ x가 3 이하이면 중앙값은 4이므로 x = −2가 되어 자연수가 아니다. 답은 8과 12 // If x is 3 or less the median is 4, which gives x = −2, not a natural number. So x is 8 or 12
T A반 40명 가운데 상대도수 0.3만큼, B반 60명 가운데 상대도수 0.45만큼이 자전거로 통학합니다. 두 반을 합쳤을 때 자전거로 통학하는 학생의 상대도수를 구하고, 0.375가 아닌 까닭을 쓰세요. // In class A (40 students) the relative frequency of cycling to school is 0.3. In class B (60 students) it is 0.45. Find the relative frequency for both classes together, and explain why it is not 0.375.
+ A반 40 × 0.3 = 12명, B반 60 × 0.45 = 27명 // Class A: 40 × 0.3 = 12, and class B: 60 × 0.45 = 27
+ 합치면 100명 가운데 39명이므로 0.39 // Together 39 of 100, which is 0.39
+ 두 반의 인원이 달라서 그냥 평균을 내면 안 된다. 인원이 많은 B반 쪽에 가깝다 // The classes differ in size, so a plain average is wrong. The result is closer to the larger class B
T 어떤 도수분포표에서 도수가 6인 계급의 상대도수가 0.15입니다. 전체 도수를 구하고, 상대도수가 0.35인 계급의 도수를 구하세요. // In a frequency table, a class with frequency 6 has relative frequency 0.15. Find the total frequency, and the frequency of a class with relative frequency 0.35.
+ 전체 도수 = 6 ÷ 0.15 // Total = 6 ÷ 0.15
+ 6 ÷ 0.15 = 40
+ 40 × 0.35 = 14
T 다섯 자연수의 중앙값은 6, 최빈값은 8(하나뿐), 평균은 6입니다. 다섯 수를 모두 구하고 다른 답이 없음을 설명하세요. // Five natural numbers have median 6, a single mode of 8, and mean 6. Find all five, and explain why there is no other answer.
+ 작은 것부터 쓰면 가운데가 6이고, 8이 두 번 나와야 하므로 a, b, 6, 8, 8 // In order the middle is 6, and 8 must appear twice: a, b, 6, 8, 8
+ 합은 30이므로 a + b = 8 // The total is 30, so a + b = 8
+ a = b = 4이거나 b = 6이면 최빈값이 둘이 되고, a가 1 이하이면 b가 6보다 크다 // a = b = 4 or b = 6 would give two modes, and a of 1 or less makes b greater than 6
+ 남는 것은 3과 5뿐: 3, 5, 6, 8, 8 // Only 3 and 5 are left: 3, 5, 6, 8, 8
T 책 읽은 시간의 도수가 0~10시간 4명, 10~20시간 6명, 20~30시간 x명, 30~40시간 2명입니다. 계급값으로 구한 평균이 19시간일 때 x를 구하세요. // Reading times: 0–10 h, 4 students; 10–20 h, 6 students; 20–30 h, x students; 30–40 h, 2 students. The mean found from class midpoints is 19 hours. Find x.
+ 계급값의 합은 5 × 4 + 15 × 6 + 25x + 35 × 2 = 180 + 25x // Using midpoints the total is 5 × 4 + 15 × 6 + 25x + 35 × 2 = 180 + 25x
+ 180 + 25x = 19(12 + x)
+ 6x = 48이므로 x = 8 // 6x = 48, so x = 8
T 30명인 반에서 남학생의 평균은 70점, 여학생의 평균은 75점이고 전체 평균은 72점입니다. 남학생은 몇 명인지 구하세요. // In a class of 30, the boys’ mean mark is 70, the girls’ mean is 75 and the overall mean is 72. How many boys are there?
+ 남학생을 x명이라 하면 70x + 75(30 − x) = 72 × 30 // Let there be x boys: 70x + 75(30 − x) = 72 × 30
+ 2250 − 5x = 2160
+ x = 18 (명) // x = 18
+ 전체 평균이 70에 더 가까우므로 남학생이 더 많은 것이 맞다 // The overall mean is nearer 70, so it makes sense that there are more boys
T 학생 10명의 턱걸이 횟수의 평균을 6.4회로 계산했는데, 나중에 보니 9회를 4회로 잘못 적었습니다. 바르게 고친 평균을 구하세요. // The mean number of pull-ups by 10 students was worked out as 6.4. Later it turned out that a 9 had been written down as 4. Find the correct mean.
+ 잘못 구한 합은 6.4 × 10 = 64 // The wrong total is 6.4 × 10 = 64
+ 바른 합은 64 + (9 − 4) = 69 // The correct total is 64 + (9 − 4) = 69
+ 69 ÷ 10 = 6.9 (회) // 69 ÷ 10 = 6.9 pull-ups
`);
