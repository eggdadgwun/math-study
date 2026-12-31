/* 단원 시험 새 문제 (고3). 단원마다 8문제, 3회~10회에 하나씩. 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).TEST_TEXT = ((typeof window !== 'undefined' ? window : globalThis).TEST_TEXT || []).concat(`
@h3u1
T 정사각형 모양의 식탁 한 변에 의자가 2개씩 놓여 있습니다. 8명이 둘러앉는 방법의 수를 구하세요. (돌려서 같아지면 한 가지로 본다) // A square table has 2 chairs on each side. In how many ways can 8 people sit around it? (Arrangements that match after turning count as one.)
+ 자리를 모두 다르게 보면 8! = 40320 (가지) // With all seats different: 8! = 40320 ways
+ 식탁을 90°씩 돌리면 같은 배열이 4번씩 나온다 // Turning by 90° shows each arrangement 4 times
+ 40320 ÷ 4 = 10080 (가지) // 40320 ÷ 4 = 10080 ways
T 다섯 숫자 1, 1, 2, 2, 3을 모두 써서 만들 수 있는 다섯 자리 짝수의 개수를 구하세요. // How many five-digit even numbers can be made using all of 1, 1, 2, 2, 3?
+ 일의 자리는 2여야 한다 // The units digit must be 2
+ 남은 1, 1, 2, 3을 앞의 네 자리에 놓는다: {4!|2!} = 12 // Arrange 1, 1, 2, 3 in the other four places: {4!|2!} = 12
+ 12개 // 12 numbers
T 집합 {1, 2, 3, 4}에서 {1, 2, 3, 4, 5}로 가는 함수 f 가운데 f(1) ≤ f(2) ≤ f(3) ≤ f(4)인 것의 개수를 구하세요. // How many functions f from {1, 2, 3, 4} to {1, 2, 3, 4, 5} satisfy f(1) ≤ f(2) ≤ f(3) ≤ f(4)?
+ 5개의 수에서 중복을 허락하여 4개를 고르면 크기 순서로 함수가 하나 정해진다 // Choosing 4 of the 5 numbers with repeats allowed fixes one function, in order of size
+ 중복조합: 5H4 = 8C4 // Combinations with repetition: 5H4 = 8C4
+ 70개 // 70 functions
T (x^2 + {2|x})^6의 전개식에서 상수항을 구하세요. // Find the constant term in the expansion of (x^2 + {2|x})^6.
+ 일반항: 6Ck × (x^2)^(6 − k) × ({2|x})^k = 6Ck × 2^k × x^(12 − 3k) // General term: 6Ck × (x^2)^(6 − k) × ({2|x})^k = 6Ck × 2^k × x^(12 − 3k)
+ 12 − 3k = 0에서 k = 4 // 12 − 3k = 0 gives k = 4
+ 6C4 × 2^4 = 15 × 16 = 240
T (1 + x)^4 (1 − 2x)^5의 전개식에서 x^2의 계수를 구하세요. // Find the coefficient of x^2 in (1 + x)^4 (1 − 2x)^5.
+ (1 + x)^4 = 1 + 4x + 6x^2 + …
+ (1 − 2x)^5 = 1 − 10x + 40x^2 − …
+ 1 × 40 + 4 × (−10) + 6 × 1 = 6
T 이항정리를 이용하여 11^10을 1000으로 나눈 나머지를 구하세요. // Use the binomial theorem to find the remainder when 11^10 is divided by 1000.
+ 11^10 = (1 + 10)^10 = 1 + 10C1 × 10 + 10C2 × 10^2 + 10C3 × 10^3 + …
+ 10^3이 들어 있는 항부터는 1000의 배수이다 // From the 10^3 term on, everything is a multiple of 1000
+ 1 + 100 + 4500 = 4601
+ 나머지는 601 // The remainder is 601
T x + y + z = 15를 만족하는 양의 홀수 x, y, z의 순서쌍 (x, y, z)의 개수를 구하세요. // How many ordered triples (x, y, z) of positive odd numbers satisfy x + y + z = 15?
+ x = 2a + 1, y = 2b + 1, z = 2c + 1 (a, b, c는 음이 아닌 정수) // x = 2a + 1, y = 2b + 1, z = 2c + 1 with a, b, c non-negative integers
+ 2(a + b + c) + 3 = 15에서 a + b + c = 6 // 2(a + b + c) + 3 = 15 gives a + b + c = 6
+ 3H6 = 8C2 = 28
T 학생 5명이 서로 다른 세 방에 들어갑니다. 빈방이 없도록 들어가는 방법의 수를 구하세요. // Five students go into three different rooms so that no room is empty. In how many ways can this happen?
+ 전체: 3^5 = 243 // All ways: 3^5 = 243
+ 정한 한 방이 비는 경우 2^5 = 32가지씩 3번 뺀다 // Subtract the cases where a given room is empty: 2^5 = 32, three times
+ 두 방이 비는 3가지는 두 번 뺐으므로 다시 더한다 // The 3 cases with two empty rooms were removed twice, so add them back
+ 243 − 96 + 3 = 150
@h3u2
T 두 사건 A, B가 서로 독립이고 P(A) = {1|3}, P(A ∪ B) = {2|3} 일 때 P(B)를 구하세요. // A and B are independent with P(A) = {1|3} and P(A ∪ B) = {2|3}. Find P(B).
+ P(B) = p라 하면 독립이므로 P(A ∩ B) = {1|3}p // Let P(B) = p. By independence P(A ∩ B) = {1|3}p
+ {1|3} + p − {1|3}p = {2|3}
+ {2|3}p = {1|3}
+ p = {1|2}
T 서로 다른 주사위 두 개를 던질 때 두 눈의 곱이 6의 배수일 확률을 구하세요. // Two different dice are rolled. Find the probability that the product is a multiple of 6.
+ 6이 하나라도 나오는 경우: 36 − 25 = 11 // At least one 6: 36 − 25 = 11
+ 6 없이 곱이 6의 배수: 3과 짝수(2, 4)의 짝, 2 × 2 = 4 // Without a 6: a 3 with an even number (2 or 4), 2 × 2 = 4
+ {15|36} = {5|12}
T 카드가 세 장 있습니다. 한 장은 양면이 빨강, 한 장은 양면이 파랑, 한 장은 빨강과 파랑입니다. 한 장을 뽑아 놓았더니 보이는 면이 빨강이었습니다. 뒷면도 빨강일 확률을 구하세요. // There are three cards: red on both sides, blue on both sides, and red on one side with blue on the other. A card is drawn and laid down, showing red. Find the probability that its other side is also red.
+ 보이는 면은 여섯 면 가운데 하나이고 모두 같은 정도로 일어난다 // The side you see is one of six equally likely sides
+ 빨간 면은 세 개이고, 그중 두 개는 뒷면도 빨강이다 // Three sides are red, and two of those have red behind them
+ {2|3}. 카드가 두 장 남았다고 {1|2} 이라 하면 틀린다 // {2|3}. Saying "two cards are left, so {1|2}" is wrong
T 주사위를 한 번 던져 3 이상이 나오면 2점을 얻고, 2 이하가 나오면 1점을 잃습니다. 0점에서 시작해 5번 던졌을 때 4점일 확률을 구하세요. // Roll a die: 3 or more earns 2 points, 2 or less loses 1. Starting from 0, find the probability of having 4 points after 5 rolls.
+ 3 이상이 k번이면 2k − (5 − k) = 4에서 k = 3 // With k results of 3 or more: 2k − (5 − k) = 4, so k = 3
+ 한 번에 3 이상일 확률은 {2|3} // The chance of 3 or more on one roll is {2|3}
+ 5C3 × ({2|3})^3 × ({1|3})^2 = 10 × {8|243} = {80|243}
T 공장에서 기계 A가 제품의 60%, 기계 B가 40%를 만듭니다. 불량률은 A가 2%, B가 5%입니다. 불량품 하나를 골랐을 때 B가 만든 것일 확률을 구하세요. // Machine A makes 60% of the products and B makes 40%. The defect rates are 2% for A and 5% for B. Given a defective product, find the probability that B made it.
+ A의 불량: 0.6 × 0.02 = 0.012 // Defective from A: 0.6 × 0.02 = 0.012
+ B의 불량: 0.4 × 0.05 = 0.02 // Defective from B: 0.4 × 0.05 = 0.02
+ {0.02|0.012 + 0.02} = {20|32}
+ {5|8}
T 1부터 9까지의 자연수 가운데 서로 다른 세 수를 뽑을 때 그 합이 홀수일 확률을 구하세요. // Three different numbers are drawn from 1 to 9. Find the probability that their sum is odd.
+ 전체: 9C3 = 84 // All: 9C3 = 84
+ 홀수 3개: 5C3 = 10 // Three odd: 5C3 = 10
+ 홀수 1개와 짝수 2개: 5 × 4C2 = 30 // One odd and two even: 5 × 4C2 = 30
+ {40|84} = {10|21}
T A부터 시작하여 A와 B가 번갈아 주사위를 던집니다. 먼저 6을 던지는 사람이 이깁니다. A가 이길 확률을 구하세요. // A and B take turns rolling a die, A first. Whoever rolls a 6 first wins. Find the probability that A wins.
+ A가 이길 확률을 p라 한다. 첫 번에 6이면 바로 이긴다: {1|6} // Let p be A's chance. A wins at once with a 6: {1|6}
+ A와 B가 모두 6이 아니면({25|36}) 처음과 같은 상황이 된다 // If both miss ({25|36}), the situation is as it was at the start
+ p = {1|6} + {25|36}p에서 {11|36}p = {1|6} // p = {1|6} + {25|36}p gives {11|36}p = {1|6}
+ p = {6|11}
T 네 명이 가위바위보를 한 번 할 때 승부가 나지 않을 확률을 구하세요. // Four people play rock-paper-scissors once. Find the probability that nobody wins or loses.
+ 전체: 3^4 = 81 // All: 3^4 = 81
+ 모두 같은 것을 내는 경우: 3 // All the same: 3
+ 세 가지가 모두 나오는 경우: 한 가지만 2명이므로 3 × {4!|2!} = 36 // All three shown, one of them by two people: 3 × {4!|2!} = 36
+ {39|81} = {13|27}
@h3u3
T 확률변수 X의 확률분포가 P(X = k) = ck (k = 1, 2, 3, 4)일 때 c, E(X), V(X)를 구하세요. // X has distribution P(X = k) = ck for k = 1, 2, 3, 4. Find c, E(X) and V(X).
+ c(1 + 2 + 3 + 4) = 1에서 c = {1|10} // c(1 + 2 + 3 + 4) = 1 gives c = {1|10}
+ E(X) = {1 + 4 + 9 + 16|10} = 3
+ E(X^2) = {1 + 8 + 27 + 64|10} = 10
+ V(X) = 10 − 3^2 = 1
T 이항분포 B(n, p)를 따르는 확률변수 X의 평균이 12, 분산이 3일 때 n과 p를 구하세요. // X follows the binomial distribution B(n, p) with mean 12 and variance 3. Find n and p.
+ np = 12, np(1 − p) = 3
+ 나누면 1 − p = {1|4} // Dividing gives 1 − p = {1|4}
+ p = {3|4}, n = 16
T 연속확률변수 X의 확률밀도함수가 f(x) = kx (0 ≤ x ≤ 4)일 때 k와 P(1 ≤ X ≤ 3)을 구하세요. // A continuous random variable X has density f(x) = kx for 0 ≤ x ≤ 4. Find k and P(1 ≤ X ≤ 3).
+ 넓이가 1이어야 한다: {1|2} × 4 × 4k = 1, k = {1|8} // The total area is 1: {1|2} × 4 × 4k = 1, so k = {1|8}
+ 1부터 3까지는 사다리꼴: {1|2} × ({1|8} + {3|8}) × 2 // From 1 to 3 it is a trapezoid: {1|2} × ({1|8} + {3|8}) × 2
+ {1|2}
T 정규분포를 따르는 X에 대하여 P(X ≤ 40) = P(X ≥ 60)이고 P(X ≥ 62) = 0.0228일 때 평균과 표준편차를 구하세요. (P(0 ≤ Z ≤ 2) = 0.4772) // X is normal with P(X ≤ 40) = P(X ≥ 60) and P(X ≥ 62) = 0.0228. Find its mean and standard deviation. (P(0 ≤ Z ≤ 2) = 0.4772)
+ 정규분포 곡선은 평균에 대하여 대칭: 평균은 {40 + 60|2} = 50 // The curve is symmetric about the mean: {40 + 60|2} = 50
+ 0.5 − 0.4772 = 0.0228이므로 62는 z = 2에 해당한다 // 0.5 − 0.4772 = 0.0228, so 62 matches z = 2
+ {62 − 50|σ} = 2
+ 표준편차는 6 // The standard deviation is 6
T 1부터 5까지의 수가 적힌 공 5개에서 2개를 동시에 꺼낼 때 큰 수를 X라 합니다. E(X)를 구하세요. // Two balls are drawn together from five balls numbered 1 to 5. Let X be the larger number. Find E(X).
+ 전체 5C2 = 10가지 // There are 5C2 = 10 pairs
+ X = 2, 3, 4, 5인 경우는 차례로 1, 2, 3, 4가지 // X = 2, 3, 4, 5 happens in 1, 2, 3, 4 ways
+ E(X) = {2 × 1 + 3 × 2 + 4 × 3 + 5 × 4|10} = {40|10} = 4
T 2, 4, 6이 적힌 카드가 한 장씩 있습니다. 한 장을 뽑아 보고 다시 넣는 일을 두 번 하여 얻은 두 수의 평균의 평균과 분산을 구하세요. // There is one card each with 2, 4 and 6. A card is drawn and put back, twice. Find the mean and variance of the average of the two numbers.
+ 모평균 4, 모분산 {4 + 0 + 4|3} = {8|3} // Population mean 4, population variance {4 + 0 + 4|3} = {8|3}
+ 표본평균의 평균은 모평균과 같다: 4 // The sample mean has the same mean: 4
+ 분산은 {8|3} ÷ 2 = {4|3} // Its variance is {8|3} ÷ 2 = {4|3}
T 모표준편차가 10인 정규분포를 따르는 모집단에서 모평균을 신뢰도 95%로 추정할 때, 신뢰구간의 길이가 2 이하가 되게 하는 표본의 크기의 최솟값을 구하세요. (P(∣Z∣ ≤ 1.96) = 0.95) // A normal population has standard deviation 10. Find the least sample size for which the 95% confidence interval for the mean has length at most 2. (P(∣Z∣ ≤ 1.96) = 0.95)
+ 길이는 2 × 1.96 × {10|√(n)} // The length is 2 × 1.96 × {10|√(n)}
+ {39.2|√(n)} ≤ 2에서 √(n) ≥ 19.6 // {39.2|√(n)} ≤ 2 gives √(n) ≥ 19.6
+ n ≥ 384.16
+ n은 자연수이므로 385 // n is a whole number, so 385
T 주사위 두 개를 720번 던질 때 눈의 합이 7인 횟수를 X라 합니다. P(X ≥ 140)을 정규분포를 이용해 구하세요. (P(0 ≤ Z ≤ 2) = 0.4772) // Two dice are rolled 720 times. Let X be the number of times the sum is 7. Use the normal distribution to find P(X ≥ 140). (P(0 ≤ Z ≤ 2) = 0.4772)
+ 한 번에 합이 7일 확률은 {6|36} = {1|6} // The chance of a sum of 7 is {6|36} = {1|6}
+ 평균 720 × {1|6} = 120, 분산 120 × {5|6} = 100, 표준편차 10 // Mean 720 × {1|6} = 120, variance 120 × {5|6} = 100, SD 10
+ {140 − 120|10} = 2
+ 0.5 − 0.4772 = 0.0228
@h3u4
T n → ∞일 때 {1 + 3 + 5 + … + (2n − 1)|2n^2 + 3n} 의 극한값을 구하세요. // Find the limit of {1 + 3 + 5 + … + (2n − 1)|2n^2 + 3n} as n → ∞.
+ 분자는 처음 n개의 홀수의 합: n^2 // The top is the sum of the first n odd numbers: n^2
+ {n^2|2n^2 + 3n} = {1|2 + 3/n}
+ 극한값은 {1|2} // The limit is {1|2}
T x > 0일 때 n → ∞에서 {x^(n + 1) + 1|x^n + 2} 의 극한값을 x의 범위에 따라 구하세요. // For x > 0, find the limit of {x^(n + 1) + 1|x^n + 2} as n → ∞, depending on x.
+ 0 < x < 1이면 x^n → 0이므로 {1|2} // If 0 < x < 1, x^n → 0 and the limit is {1|2}
+ x = 1이면 {1 + 1|1 + 2} = {2|3} // If x = 1: {1 + 1|1 + 2} = {2|3}
+ x > 1이면 분모와 분자를 x^n으로 나눈다: 극한값은 x // If x > 1, divide top and bottom by x^n: the limit is x
T 급수 {2 + 3|5} + {2^2 + 3^2|5^2} + {2^3 + 3^3|5^3} + …의 합을 구하세요. // Find the sum of {2 + 3|5} + {2^2 + 3^2|5^2} + {2^3 + 3^3|5^3} + ….
+ 공비가 {2|5} 인 등비급수와 공비가 {3|5} 인 등비급수로 나눈다. 모두 수렴한다 // Split into geometric series with ratios {2|5} and {3|5}. Both converge
+ {2|5} ÷ (1 − {2|5}) = {2|3}
+ {3|5} ÷ (1 − {3|5}) = {3|2}
+ {2|3} + {3|2} = {13|6}
T 제n항이 aₙ − {3n|n + 1} 인 급수가 2에 수렴할 때, n → ∞에서 {2aₙ + 1|aₙ − 1} 의 극한값을 구하세요. // The series with nth term aₙ − {3n|n + 1} converges to 2. Find the limit of {2aₙ + 1|aₙ − 1} as n → ∞.
+ 급수가 수렴하면 제n항은 0으로 간다. 합 2는 필요 없다 // If a series converges, its nth term goes to 0. The sum 2 is not needed
+ {3n|n + 1} → 3이므로 aₙ → 3 // {3n|n + 1} → 3, so aₙ → 3
+ {2 × 3 + 1|3 − 1} = {7|2}
T 원점에서 출발한 점이 오른쪽으로 1, 위로 {1|2}, 왼쪽으로 {1|4}, 아래로 {1|8}, 다시 오른쪽으로 {1|16}, …처럼 끝없이 움직입니다. 이 점이 가까워지는 곳의 좌표를 구하세요. // Starting at the origin, a point moves right 1, up {1|2}, left {1|4}, down {1|8}, right {1|16}, and so on forever. Find the coordinates it approaches.
~ gr; -0.2,1.3,-0.15,0.7; s0,0,1,0,1,0.5,0.75,0.5,0.75,0.375,0.8125,0.375,0.8125,0.40625,0.797,0.40625; p0,0; x1
+ x좌표: 1 − {1|4} + {1|16} − … 공비 −{1|4} // x: 1 − {1|4} + {1|16} − …, with ratio −{1|4}
+ 1 ÷ (1 + {1|4}) = {4|5}
+ y좌표: {1|2} − {1|8} + {1|32} − … = {1|2} ÷ (1 + {1|4}) = {2|5} // y: {1|2} − {1|8} + {1|32} − … = {1|2} ÷ (1 + {1|4}) = {2|5}
+ ({4|5}, {2|5})
T 급수 {1|1 × 3} + {1|2 × 4} + {1|3 × 5} + {1|4 × 6} + …의 합을 구하세요. // Find the sum of {1|1 × 3} + {1|2 × 4} + {1|3 × 5} + {1|4 × 6} + ….
+ {1|n(n + 2)} = {1|2}({1|n} − {1|n + 2})
+ 두 칸 건너 지워지므로 앞의 두 항 1과 {1|2} 이 남는다 // Terms cancel two places apart, leaving the first two: 1 and {1|2}
+ {1|2} × (1 + {1|2}) = {3|4}
T 두 변의 길이가 2인 직각이등변삼각형 안에 직각을 함께 쓰는 가장 큰 정사각형을 그립니다. 남은 두 삼각형에도 같은 방법으로 정사각형을 그리는 일을 끝없이 되풀이합니다. 모든 정사각형의 넓이의 합을 구하세요. // In a right isosceles triangle with legs 2, draw the largest square that shares the right angle. Do the same in the two triangles that remain, and repeat forever. Find the total area of all the squares.
+ 첫 정사각형은 한 변이 1, 넓이 1 // The first square has side 1 and area 1
+ 남은 두 삼각형은 두 변의 길이가 1: 정사각형의 넓이는 {1|4} 이 2개, 모두 {1|2} // The two triangles left have legs 1: two squares of area {1|4}, together {1|2}
+ 단계마다 개수는 2배, 넓이는 {1|4} 배이므로 공비는 {1|2} // Each stage has twice as many squares, each {1|4} the area, so the ratio is {1|2}
+ 1 ÷ (1 − {1|2}) = 2, 삼각형의 넓이와 같다 // 1 ÷ (1 − {1|2}) = 2, equal to the whole triangle
T √(2)n보다 크지 않은 가장 큰 정수를 aₙ이라 할 때 n → ∞에서 {aₙ|n} 의 극한값을 구하세요. // Let aₙ be the greatest integer not exceeding √(2)n. Find the limit of {aₙ|n} as n → ∞.
+ √(2)n − 1 < aₙ ≤ √(2)n
+ n으로 나누면 √(2) − {1|n} < {aₙ|n} ≤ √(2) // Divide by n: √(2) − {1|n} < {aₙ|n} ≤ √(2)
+ 양쪽이 모두 √(2)로 가므로 극한값은 √(2) // Both ends go to √(2), so the limit is √(2)
@h3u5
T x → 0일 때 {e^(3x) − 1|sin 2x} 의 극한값을 구하세요. // Find the limit of {e^(3x) − 1|sin 2x} as x → 0.
+ {e^(3x) − 1|3x} × {2x|sin 2x} × {3|2}
+ 앞의 두 분수는 모두 1로 간다 // The first two fractions both go to 1
+ 극한값은 {3|2} // The limit is {3|2}
T x → 0일 때 {1 − cos x|x^2} 의 극한값을 구하세요. // Find the limit of {1 − cos x|x^2} as x → 0.
+ 분모와 분자에 1 + cos x를 곱하면 {sin^2 x|x^2(1 + cos x)} // Multiply top and bottom by 1 + cos x: {sin^2 x|x^2(1 + cos x)}
+ ({sin x|x})^2 → 1, {1|1 + cos x} → {1|2}
+ 극한값은 {1|2} // The limit is {1|2}
T y = x^x (x > 0)를 로그를 이용해 미분하고, 접선의 기울기가 0이 되는 x를 구하세요. // Use logarithms to differentiate y = x^x (x > 0), and find where its tangent has slope 0.
+ 양변에 자연로그를 취하면 ln y = x ln x // Take natural logs: ln y = x ln x
+ {y′|y} = ln x + 1
+ y′ = x^x(ln x + 1)
+ ln x = −1에서 x = {1|e} // ln x = −1 gives x = {1|e}
T 매개변수로 나타낸 곡선 x = t − sin t, y = 1 − cos t에서 t = {π|2} 인 점에서의 접선의 방정식을 구하세요. // For the curve x = t − sin t, y = 1 − cos t, find the tangent at t = {π|2}.
+ {dy|dx} = {sin t|1 − cos t}
+ t = {π|2} 이면 기울기는 {1|1} = 1, 점은 ({π|2} − 1, 1) // At t = {π|2} the slope is {1|1} = 1 and the point is ({π|2} − 1, 1)
+ y − 1 = x − {π|2} + 1
+ y = x + 2 − {π|2}
T 곡선 y = xe^(−x)의 변곡점과 그 점에서의 접선이 x축과 만나는 점을 구하세요. // Find the inflection point of y = xe^(−x), and the point where the tangent there meets the x-axis.
+ y′ = (1 − x)e^(−x), y″ = (x − 2)e^(−x)
+ x = 2에서 y″의 부호가 바뀌므로 변곡점은 (2, 2e^(−2)) // y″ changes sign at x = 2, so the inflection point is (2, 2e^(−2))
+ 기울기는 −e^(−2)이므로 접선은 y = −e^(−2)(x − 2) + 2e^(−2) = e^(−2)(4 − x) // The slope is −e^(−2), so the tangent is y = −e^(−2)(x − 2) + 2e^(−2) = e^(−2)(4 − x)
+ (4, 0)
T 0 ≤ x ≤ π일 때 f(x) = sin x (1 + cos x)의 최댓값을 구하세요. // Find the maximum of f(x) = sin x (1 + cos x) for 0 ≤ x ≤ π.
+ f′(x) = cos x (1 + cos x) − sin^2 x = 2 cos^2 x + cos x − 1
+ (2 cos x − 1)(cos x + 1) = 0에서 cos x = {1|2}, x = {π|3} // (2 cos x − 1)(cos x + 1) = 0 gives cos x = {1|2}, x = {π|3}
+ 양 끝에서는 0이므로 최댓값은 f({π|3}) // The ends give 0, so the maximum is f({π|3})
+ {√(3)|2} × {3|2} = {3√(3)|4}
T 미분가능한 함수 f(x)가 모든 x에 대하여 f(2x + 1) = x^2 + 3을 만족할 때 f(5)와 f′(5)를 구하세요. // A differentiable function f satisfies f(2x + 1) = x^2 + 3 for every x. Find f(5) and f′(5).
+ 2x + 1 = 5에서 x = 2, f(5) = 7 // 2x + 1 = 5 gives x = 2, so f(5) = 7
+ 양변을 x로 미분하면 2f′(2x + 1) = 2x // Differentiate both sides: 2f′(2x + 1) = 2x
+ x = 2를 넣으면 2f′(5) = 4 // Put x = 2: 2f′(5) = 4
+ f′(5) = 2
T x > 0인 모든 x에 대하여 ln x ≤ kx가 성립하는 k의 최솟값을 구하세요. // Find the least k for which ln x ≤ kx holds for every x > 0.
+ {ln x|x} ≤ k이므로 f(x) = {ln x|x} 의 최댓값을 구한다 // {ln x|x} ≤ k, so find the maximum of f(x) = {ln x|x}
+ f′(x) = {1 − ln x|x^2} = 0에서 x = e // f′(x) = {1 − ln x|x^2} = 0 gives x = e
+ x < e에서 증가, x > e에서 감소하므로 최댓값은 f(e) = {1|e} // It rises for x < e and falls for x > e, so the maximum is f(e) = {1|e}
+ k의 최솟값은 {1|e} // The least k is {1|e}
@h3u6
T ∫[0, 1] x√(1 − x^2) dx의 값을 구하세요. // Evaluate ∫[0, 1] x√(1 − x^2) dx.
+ 1 − x^2 = u로 놓으면 −2x dx = du // Let 1 − x^2 = u: −2x dx = du
+ x가 0에서 1로 갈 때 u는 1에서 0으로 간다 // As x goes from 0 to 1, u goes from 1 to 0
+ {1|2} ∫[0, 1] √(u) du = {1|2} × {2|3}
+ {1|3}
T ∫[1, e] x ln x dx의 값을 구하세요. // Evaluate ∫[1, e] x ln x dx.
+ 부분적분: ln x를 미분하고 x를 적분한다 // By parts: differentiate ln x and integrate x
+ {x^2|2} ln x − ∫ {x|2} dx = {x^2|2} ln x − {x^2|4}
+ ({e^2|2} − {e^2|4}) − (0 − {1|4})
+ {e^2 + 1|4}
T ∫[0, π] e^x sin x dx의 값을 구하세요. // Evaluate ∫[0, π] e^x sin x dx.
+ I = ∫ e^x sin x dx라 하고 부분적분을 두 번 한다 // Let I = ∫ e^x sin x dx and integrate by parts twice
+ I = e^x sin x − e^x cos x − I
+ I = {1|2}e^x(sin x − cos x)
+ {1|2}e^π − (−{1|2}) = {e^π + 1|2}
T n → ∞일 때 {1|n + 1} + {1|n + 2} + {1|n + 3} + … + {1|2n} 의 극한값을 정적분으로 구하세요. // Use an integral to find the limit of {1|n + 1} + {1|n + 2} + {1|n + 3} + … + {1|2n} as n → ∞.
+ {1|n + k} = {1|n} × {1|1 + k/n}
+ 0부터 1까지를 n등분한 직사각형의 합: ∫[0, 1] {1|1 + x} dx // Rectangles on 0 to 1 cut into n parts: ∫[0, 1] {1|1 + x} dx
+ ln 2
T ∫[0, {π|2}] sin^3 x dx의 값을 구하세요. // Evaluate ∫[0, {π|2}] sin^3 x dx.
+ sin^3 x = (1 − cos^2 x) sin x
+ cos x = u로 놓으면 ∫[0, 1] (1 − u^2) du // Let cos x = u: ∫[0, 1] (1 − u^2) du
+ 1 − {1|3} = {2|3}
T 밑면이 곡선 y = √(sin x) (0 ≤ x ≤ π)와 x축으로 둘러싸인 도형이고, x축에 수직인 평면으로 자른 단면이 모두 정사각형인 입체의 부피를 구하세요. // A solid has as its base the region between y = √(sin x) (0 ≤ x ≤ π) and the x-axis. Every cross-section perpendicular to the x-axis is a square. Find its volume.
+ 단면의 한 변은 √(sin x), 넓이는 sin x // The side is √(sin x), so the area is sin x
+ V = ∫[0, π] sin x dx
+ (−cos π) − (−cos 0) = 2
T I = ∫[0, {π|2}] {sin x|sin x + cos x} dx의 값을 구하세요. (x를 {π|2} − x로 바꾼 식과 더해 보세요) // Find I = ∫[0, {π|2}] {sin x|sin x + cos x} dx. (Replace x by {π|2} − x and add.)
+ x를 {π|2} − x로 바꾸면 I = ∫[0, {π|2}] {cos x|cos x + sin x} dx // Replacing x by {π|2} − x: I = ∫[0, {π|2}] {cos x|cos x + sin x} dx
+ 두 식을 더하면 2I = ∫[0, {π|2}] 1 dx = {π|2} // Adding: 2I = ∫[0, {π|2}] 1 dx = {π|2}
+ I = {π|4}
T 점 P(x, y)의 위치가 x = e^t cos t, y = e^t sin t일 때 t = 0부터 t = ln 2까지 P가 움직인 거리를 구하세요. // P(x, y) moves with x = e^t cos t and y = e^t sin t. Find the distance it travels from t = 0 to t = ln 2.
+ x′ = e^t(cos t − sin t), y′ = e^t(sin t + cos t)
+ (x′)^2 + (y′)^2 = 2e^(2t), 속력은 √(2)e^t // (x′)^2 + (y′)^2 = 2e^(2t), so the speed is √(2)e^t
+ ∫[0, ln 2] √(2)e^t dt = √(2)(2 − 1) = √(2)
@h3u7
T 포물선 y^2 = 8x 위의 점 가운데 초점까지의 거리가 5인 점의 좌표를 모두 구하세요. // Find every point on y^2 = 8x whose distance to the focus is 5.
+ 초점 (2, 0), 준선 x = −2 // Focus (2, 0), directrix x = −2
+ 초점까지의 거리는 준선까지의 거리와 같다: x + 2 = 5, x = 3 // Distance to the focus equals distance to the directrix: x + 2 = 5, x = 3
+ y^2 = 24, y = ±2√(6)
+ (3, 2√(6)), (3, −2√(6))
T 타원 {x^2|25} + {y^2|9} = 1의 두 초점 F, F′과 타원 위의 점 P에 대하여 ∠FPF′ = 90°일 때 삼각형 FPF′의 넓이를 구하세요. // F and F′ are the foci of {x^2|25} + {y^2|9} = 1, and P is a point on it with ∠FPF′ = 90°. Find the area of triangle FPF′.
+ PF + PF′ = 10, 초점은 (±4, 0)이므로 FF′ = 8 // PF + PF′ = 10, and the foci (±4, 0) give FF′ = 8
+ PF^2 + PF′^2 = 64
+ 10^2 = 64 + 2 × PF × PF′에서 PF × PF′ = 18 // 10^2 = 64 + 2 × PF × PF′ gives PF × PF′ = 18
+ 넓이는 {1|2} × 18 = 9 // The area is {1|2} × 18 = 9
T 두 초점이 (5, 0), (−5, 0)이고 점근선이 y = ±{3|4}x인 쌍곡선의 방정식을 구하세요. // Find the hyperbola with foci (5, 0), (−5, 0) and asymptotes y = ±{3|4}x.
+ {x^2|a^2} − {y^2|b^2} = 1에서 a^2 + b^2 = 25, {b|a} = {3|4} // For {x^2|a^2} − {y^2|b^2} = 1: a^2 + b^2 = 25 and {b|a} = {3|4}
+ a = 4k, b = 3k라 하면 25k^2 = 25, k = 1 // With a = 4k and b = 3k: 25k^2 = 25, k = 1
+ {x^2|16} − {y^2|9} = 1
T 타원 {x^2|8} + {y^2|2} = 1 위의 점 (2, 1)에서의 접선과 x축, y축으로 둘러싸인 삼각형의 넓이를 구하세요. // Find the area of the triangle enclosed by the axes and the tangent to {x^2|8} + {y^2|2} = 1 at (2, 1).
+ 접선: {2x|8} + {y|2} = 1, 곧 x + 2y = 4 // Tangent: {2x|8} + {y|2} = 1, that is x + 2y = 4
+ x절편 4, y절편 2 // x-intercept 4, y-intercept 2
+ {1|2} × 4 × 2 = 4
T 포물선 y^2 − 4y − 8x + 12 = 0의 꼭짓점, 초점, 준선을 구하세요. // Find the vertex, focus and directrix of y^2 − 4y − 8x + 12 = 0.
+ y^2 − 4y + 4 = 8x − 8
+ (y − 2)^2 = 8(x − 1), 꼭짓점 (1, 2) // (y − 2)^2 = 8(x − 1), so the vertex is (1, 2)
+ 4p = 8, p = 2: 초점 (3, 2) // 4p = 8, p = 2: the focus is (3, 2)
+ 준선 x = −1 // The directrix is x = −1
T 점 (3, 0)을 지나고 직선 x = −3에 접하는 원의 중심이 그리는 도형의 방정식을 구하고, 중심의 x좌표가 3일 때 원의 반지름을 구하세요. // A circle passes through (3, 0) and touches the line x = −3. Find the equation of the path of its centre, and the radius when the centre has x-coordinate 3.
+ 중심에서 점 (3, 0)까지의 거리와 직선 x = −3까지의 거리는 모두 반지름이다 // From the centre, the distances to (3, 0) and to x = −3 both equal the radius
+ 초점이 (3, 0), 준선이 x = −3인 포물선: y^2 = 12x // A parabola with focus (3, 0) and directrix x = −3: y^2 = 12x
+ x = 3이면 반지름은 3 + 3 = 6 // If x = 3, the radius is 3 + 3 = 6
T 포물선 y^2 = 4x의 초점을 F라 하고 A(5, 3)이라 합니다. 포물선 위의 점 P에 대하여 PA + PF의 최솟값과 그때의 P의 좌표를 구하세요. // F is the focus of y^2 = 4x and A is (5, 3). For P on the parabola, find the least value of PA + PF and the coordinates of P.
+ PF는 P에서 준선 x = −1까지의 거리 PH와 같다 // PF equals the distance PH from P to the directrix x = −1
+ PA + PH는 A, P, H가 x축과 평행한 한 직선 위에 있을 때 가장 작다 // PA + PH is least when A, P, H lie on one line parallel to the x-axis
+ 최솟값은 5 + 1 = 6 // The least value is 5 + 1 = 6
+ y = 3이면 9 = 4x이므로 P({9|4}, 3) // With y = 3, 9 = 4x, so P({9|4}, 3)
T 쌍곡선 {x^2|9} − {y^2|16} = 1의 두 초점을 F, F′이라 하고 쌍곡선 위의 점 P가 PF = 4를 만족할 때 삼각형 PFF′의 넓이를 구하세요. // F and F′ are the foci of {x^2|9} − {y^2|16} = 1, and P on the hyperbola has PF = 4. Find the area of triangle PFF′.
+ 거리의 차는 6이므로 PF′ = 10 (PF′ = −2는 될 수 없다) // The distances differ by 6, so PF′ = 10 (−2 is impossible)
+ c^2 = 9 + 16 = 25이므로 FF′ = 10 // c^2 = 9 + 16 = 25, so FF′ = 10
+ PF′ = FF′ = 10인 이등변삼각형, 밑변 4에 대한 높이는 √(100 − 4) = 4√(6) // Isosceles with PF′ = FF′ = 10. The height on the base 4 is √(100 − 4) = 4√(6)
+ {1|2} × 4 × 4√(6) = 8√(6)
@h3u8
T 한 모서리의 길이가 2인 정육면체 ABCD-EFGH에서 꼭짓점 A와 평면 BDE 사이의 거리를 부피를 이용해 구하세요. // In cube ABCD-EFGH with edge 2, use volume to find the distance from vertex A to plane BDE.
+ 삼각뿔 ABDE의 부피: {1|3} × ({1|2} × 2 × 2) × 2 = {4|3} // Volume of pyramid ABDE: {1|3} × ({1|2} × 2 × 2) × 2 = {4|3}
+ △BDE는 한 변이 2√(2)인 정삼각형, 넓이 2√(3) // △BDE is equilateral with side 2√(2) and area 2√(3)
+ {1|3} × 2√(3) × d = {4|3}
+ d = {2|√(3)} = {2√(3)|3}
T 한 모서리의 길이가 6인 정사면체의 높이와 부피를 구하세요. // Find the height and volume of a regular tetrahedron with edge 6.
+ 꼭짓점에서 내린 수선의 발은 밑면의 무게중심이고, 밑면의 꼭짓점까지의 거리는 {2|3} × 3√(3) = 2√(3) // The foot of the height is the centroid of the base, 2√(3) = {2|3} × 3√(3) from a base vertex
+ 높이는 √(36 − 12) = 2√(6) // Height: √(36 − 12) = 2√(6)
+ {1|3} × 9√(3) × 2√(6) = 18√(2)
T 구 (x − 1)^2 + (y − 2)^2 + (z − 3)^2 = 25와 xy평면이 만나서 생기는 원의 중심과 넓이를 구하세요. // The sphere (x − 1)^2 + (y − 2)^2 + (z − 3)^2 = 25 meets the xy-plane in a circle. Find its centre and area.
+ z = 0을 넣으면 (x − 1)^2 + (y − 2)^2 = 16 // Put z = 0: (x − 1)^2 + (y − 2)^2 = 16
+ 중심은 (1, 2, 0), 반지름은 4 // Centre (1, 2, 0), radius 4
+ 넓이는 16π // The area is 16π
T 두 점 A(1, 2, 3), B(4, 6, 9)와 xy평면 위를 움직이는 점 P에 대하여 AP + PB의 최솟값을 구하세요. // P moves on the xy-plane. For A(1, 2, 3) and B(4, 6, 9), find the least value of AP + PB.
+ A를 xy평면에 대하여 대칭이동한 점은 A′(1, 2, −3) // Reflect A in the xy-plane: A′(1, 2, −3)
+ AP + PB = A′P + PB ≥ A′B
+ A′B = √(3^2 + 4^2 + 12^2) = 13
T 반지름이 6인 원판이 바닥과 60°의 각을 이루고 있습니다. 바닥에 수직으로 비춘 빛에 생기는 그림자의 넓이와 모양을 설명하세요. // A disc of radius 6 is tilted at 60° to the floor. Light shines straight down on it. Describe the shape of the shadow and find its area.
+ 정사영의 넓이는 36π × cos 60° = 18π // The projected area is 36π × cos 60° = 18π
+ 기울기가 없는 방향의 지름은 그대로 12, 가장 기울어진 방향은 12 × cos 60° = 6 // The diameter along the level direction stays 12, and along the steepest direction it becomes 12 × cos 60° = 6
+ 긴지름 12, 짧은지름 6인 타원이고 넓이 π × 6 × 3 = 18π와 맞다 // It is an ellipse with axes 12 and 6, and its area π × 6 × 3 = 18π agrees
T 한 변의 길이가 4인 정사각형 종이 ABCD를 대각선 AC를 따라 접어 두 평면 ABC와 ACD가 수직이 되게 했습니다. 두 꼭짓점 B와 D 사이의 거리를 구하세요. // Square paper ABCD with side 4 is folded along diagonal AC until planes ABC and ACD are perpendicular. Find the distance between B and D.
+ 대각선의 교점을 M이라 하면 BM = DM = 2√(2) // With M the centre of the square, BM = DM = 2√(2)
+ BM ⊥ AC이고 두 평면이 수직이므로 BM ⊥ DM // BM ⊥ AC and the planes are perpendicular, so BM ⊥ DM
+ BD = √(8 + 8) = 4
T 세 좌표평면에 모두 접하고 점 (1, 1, 2)를 지나는 구의 반지름을 모두 구하세요. // A sphere touches all three coordinate planes and passes through (1, 1, 2). Find every possible radius.
+ 중심은 (r, r, r), 반지름은 r (r > 0) // The centre is (r, r, r) with radius r (r > 0)
+ (1 − r)^2 + (1 − r)^2 + (2 − r)^2 = r^2
+ 2r^2 − 8r + 6 = 0, (r − 1)(r − 3) = 0
+ r = 1 또는 r = 3 // r = 1 or r = 3
T 정육면체의 두 대각선(마주 보는 꼭짓점을 이은 선분)이 이루는 예각의 크기를 θ라 할 때 cos θ의 값을 구하세요. // Let θ be the acute angle between two space diagonals of a cube. Find cos θ.
+ 한 모서리를 2로 놓으면 대각선의 길이는 2√(3)이고 두 대각선은 한가운데에서 만난다 // With edge 2 the diagonals have length 2√(3) and meet at the centre
+ 한가운데와 이웃한 두 꼭짓점이 만드는 삼각형의 변은 √(3), √(3), 2 // The centre and two neighbouring vertices form a triangle with sides √(3), √(3), 2
+ cos θ = {3 + 3 − 4|2 × √(3) × √(3)} = {1|3}
@h3u9
T ∣a∣ = 3, ∣b∣ = 2, ∣a − b∣ = √(7)인 두 벡터 a, b가 이루는 각의 크기와 ∣a + 2b∣를 구하세요. // Vectors a and b satisfy ∣a∣ = 3, ∣b∣ = 2 and ∣a − b∣ = √(7). Find the angle between them and ∣a + 2b∣.
+ ∣a − b∣^2 = 9 − 2 a · b + 4 = 7에서 a · b = 3 // ∣a − b∣^2 = 9 − 2 a · b + 4 = 7 gives a · b = 3
+ cos θ = {3|3 × 2} = {1|2}, θ = 60°
+ ∣a + 2b∣^2 = 9 + 4 × 3 + 4 × 4 = 37
+ ∣a + 2b∣ = √(37)
T 삼각형 ABC와 그 안의 점 P에 대하여 벡터 PA + 2PB + 3PC = 0일 때 세 삼각형 PBC, PCA, PAB의 넓이의 비를 구하세요. // P is inside triangle ABC and the vectors satisfy PA + 2PB + 3PC = 0. Find the ratio of the areas of triangles PBC, PCA and PAB.
+ BC를 3 : 2로 내분하는 점을 D라 하면 2PB + 3PC = 5PD // Let D divide BC in the ratio 3 : 2. Then 2PB + 3PC = 5PD
+ PA = −5PD이므로 P는 AD를 5 : 1로 내분한다 // PA = −5PD, so P divides AD in the ratio 5 : 1
+ △ABC의 넓이를 S라 하면 △PBC = {1|6}S // With S the area of △ABC: △PBC = {1|6}S
+ △PCA = {5|6} × {2|5}S = {1|3}S, △PAB = {5|6} × {3|5}S = {1|2}S이므로 비는 1 : 2 : 3 // △PCA = {5|6} × {2|5}S = {1|3}S and △PAB = {5|6} × {3|5}S = {1|2}S, so the ratio is 1 : 2 : 3
T a = (1, 2), b = (3, −1)일 때 ∣a + tb∣가 가장 작아지는 실수 t와 그 최솟값을 구하세요. // For a = (1, 2) and b = (3, −1), find the real t that makes ∣a + tb∣ least, and that least value.
+ ∣a + tb∣^2 = 10t^2 + 2t + 5
+ = 10(t + {1|10})^2 + {49|10}
+ t = −{1|10}
+ 최솟값은 √({49|10}) = {7√(10)|10} // The least value is √({49|10}) = {7√(10)|10}
T A(3, 0), B(0, 4)와 원점 O에 대하여 벡터 OP = s OA + t OB이고 s ≥ 0, t ≥ 0, 1 ≤ s + t ≤ 2일 때 점 P가 움직이는 영역의 넓이를 구하세요. // Let A(3, 0), B(0, 4) and O the origin. The vector OP = s OA + t OB with s ≥ 0, t ≥ 0 and 1 ≤ s + t ≤ 2. Find the area of the region P covers.
+ s + t = 1이면 P는 선분 AB 위에 있다 // When s + t = 1, P is on segment AB
+ s + t = 2이면 두 배로 늘인 삼각형의 변 위에 있다 // When s + t = 2, P is on the side of the triangle twice as large
+ 큰 삼각형의 넓이 4 × 6 = 24에서 작은 삼각형 6을 뺀다 // Take the small triangle, 6, from the large one, 4 × 6 = 24
+ 24 − 6 = 18
T 한 변의 길이가 2인 정육각형 ABCDEF에서 두 벡터 AC와 AD의 내적을 구하세요. // In regular hexagon ABCDEF with side 2, find the dot product of the vectors AC and AD.
+ AC = 2√(3), AD = 4
+ ∠ACD = 90°이고 CD = 2이므로 ∠CAD = 30° // ∠ACD = 90° and CD = 2, so ∠CAD = 30°
+ 2√(3) × 4 × {√(3)|2} = 12
T 점 C(4, 3)과 원점 O에 대하여 ∣CP∣ = 2를 만족하는 점 P가 있습니다. ∣OP∣의 최댓값과 최솟값을 구하세요. // Let C(4, 3) and O be the origin. P satisfies ∣CP∣ = 2. Find the greatest and least values of ∣OP∣.
+ P는 중심이 C이고 반지름이 2인 원 위에 있다 // P lies on the circle with centre C and radius 2
+ ∣OC∣ = √(16 + 9) = 5
+ 최댓값 5 + 2 = 7, 최솟값 5 − 2 = 3 // Greatest: 5 + 2 = 7. Least: 5 − 2 = 3
T 점 (1, 2)를 지나고 방향벡터가 (3, 4)인 직선과 방향벡터가 (4, 3)인 직선이 이루는 예각을 θ라 할 때 cos θ와, 원점에서 첫째 직선까지의 거리를 구하세요. // Line 1 passes through (1, 2) with direction (3, 4). Line 2 has direction (4, 3). Let θ be the acute angle between them. Find cos θ, and the distance from the origin to line 1.
+ cos θ = {3 × 4 + 4 × 3|5 × 5} = {24|25}
+ 첫째 직선: {x − 1|3} = {y − 2|4}, 곧 4x − 3y + 2 = 0 // Line 1: {x − 1|3} = {y − 2|4}, that is 4x − 3y + 2 = 0
+ 원점까지의 거리는 {2|5} // The distance from the origin is {2|5}
T AB = 6, AC = 4인 삼각형 ABC의 외심을 O라 할 때 벡터 AO와 BC의 내적을 구하세요. // Triangle ABC has AB = 6, AC = 4 and circumcentre O. Find the dot product of the vectors AO and BC.
+ O에서 AB에 내린 수선의 발은 AB의 중점이므로 AO · AB = 3 × 6 = 18 // The foot from O to AB is the midpoint of AB, so AO · AB = 3 × 6 = 18
+ 마찬가지로 AO · AC = 2 × 4 = 8 // Likewise AO · AC = 2 × 4 = 8
+ BC = AC − AB이므로 AO · BC = 8 − 18 // BC = AC − AB, so AO · BC = 8 − 18
+ −10
`);
