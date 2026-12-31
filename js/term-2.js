/* 중간·기말고사용 응용(A)·심화(T) 문제 (고1~고3). 단원마다 4문제: A T A T. 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).TERM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).TERM_TEXT || []).concat(`
@h1u1
A 부피가 (x^3 + 6x^2 + 11x + 6) cm³인 직육면체 상자의 높이가 (x + 1) cm입니다. 밑면의 넓이를 인수분해한 꼴로 나타내고, x = 4일 때 상자의 부피를 구하세요. // A box has volume (x^3 + 6x^2 + 11x + 6) cm³ and height (x + 1) cm. Write the area of its base in factored form, and find the volume when x = 4.
+ (x^3 + 6x^2 + 11x + 6) ÷ (x + 1) = x^2 + 5x + 6
+ 밑면의 넓이 (x + 2)(x + 3) (cm²) // Base area (x + 2)(x + 3) (cm²)
+ x = 4일 때 5 × 6 × 7 = 210 (cm³) // At x = 4: 5 × 6 × 7 = 210 (cm³)
T 다항식 P(x)를 x − 1로 나눈 나머지는 3이고, x + 2로 나눈 나머지는 −3입니다. P(x)를 (x − 1)(x + 2)로 나눈 나머지를 구하세요. // Dividing the polynomial P(x) by x − 1 leaves 3, and dividing it by x + 2 leaves −3. Find the remainder when P(x) is divided by (x − 1)(x + 2).
+ 이차식으로 나누므로 나머지는 mx + n // Dividing by a quadratic leaves mx + n
+ P(1) = m + n = 3
+ P(−2) = −2m + n = −3
+ m = 2, n = 1이므로 2x + 1 // m = 2, n = 1, so 2x + 1
A 모서리가 x cm인 정육면체에서 한 모서리는 1 cm 늘리고, 하나는 1 cm 줄이고, 하나는 2 cm 늘려 직육면체를 만들었습니다. 부피의 변화를 전개한 식으로 쓰고, x = 5일 때 값을 구하세요. // Starting from a cube of side x cm, one edge is made 1 cm longer, one 1 cm shorter and one 2 cm longer. Write the change in volume in expanded form, and find it when x = 5.
+ (x + 1)(x − 1)(x + 2) = x^3 + 2x^2 − x − 2
+ 변화는 2x^2 − x − 2 // The change is 2x^2 − x − 2
+ 2 × 25 − 5 − 2 = 43 (cm³) 늘어난다 // It grows by 2 × 25 − 5 − 2 = 43 (cm³)
T x^3 + ax^2 + bx − 12가 x − 2와 x + 3으로 모두 나누어떨어집니다. 나머지 한 인수와 a, b의 값을 구하세요. // x^3 + ax^2 + bx − 12 is divisible by both x − 2 and x + 3. Find the remaining factor and the values of a and b.
+ 나머지 인수를 x + c라 하면 상수항은 (−2) × 3 × c = −12 // With remaining factor x + c, the constant term is (−2) × 3 × c = −12
+ c = 2이므로 나머지 인수는 x + 2 // c = 2, so the remaining factor is x + 2
+ (x − 2)(x + 2)(x + 3) = (x^2 − 4)(x + 3) = x^3 + 3x^2 − 4x − 12
+ a = 3, b = −4
@h1u2
A 물로켓의 t초 뒤 높이는 h = −5t^2 + 30t (m)입니다. 가장 높이 올라갔을 때의 높이와, 높이가 40 m 이상인 시간이 몇 초 동안인지 구하세요. // A water rocket is h = −5t^2 + 30t (m) high after t seconds. Find its greatest height and for how many seconds it is at least 40 m high.
+ h = −5(t − 3)^2 + 45이므로 최대 45 m // h = −5(t − 3)^2 + 45, so the greatest height is 45 m
+ −5t^2 + 30t ≥ 40에서 t^2 − 6t + 8 ≤ 0 // −5t^2 + 30t ≥ 40 gives t^2 − 6t + 8 ≤ 0
+ (t − 2)(t − 4) ≤ 0에서 2 ≤ t ≤ 4 // (t − 2)(t − 4) ≤ 0, so 2 ≤ t ≤ 4
+ 4 − 2 = 2초 동안 // 4 − 2 = 2 seconds
T 이차함수 y = x^2 + 2kx + k + 2의 그래프가 x축과 만나지 않게 하는 k의 값의 범위를 구하세요. // Find the range of k for which the graph of y = x^2 + 2kx + k + 2 does not meet the x-axis.
+ 꼭짓점의 y좌표가 0보다 커야 한다 // The y-coordinate of the vertex must be positive
+ y = (x + k)^2 − k^2 + k + 2이므로 −k^2 + k + 2 > 0 // y = (x + k)^2 − k^2 + k + 2, so −k^2 + k + 2 > 0
+ (k − 2)(k + 1) < 0
+ −1 < k < 2
A 어느 가게의 하루 이익은 빵의 값이 x달러일 때 P = −2x^2 + 40x − 150 (달러)입니다. 이익이 가장 큰 값과 그때의 이익, 이익이 0이 되는 값을 모두 구하세요. // When bread is priced at x dollars, a shop's daily profit is P = −2x^2 + 40x − 150 dollars. Find the price with the greatest profit, that profit, and every price where the profit is zero.
+ P = −2(x − 10)^2 + 50
+ 값이 10달러일 때 이익이 50달러로 가장 크다 // The greatest profit is $50, at a price of $10
+ P = 0에서 x^2 − 20x + 75 = 0, (x − 5)(x − 15) = 0 // P = 0 gives x^2 − 20x + 75 = 0, (x − 5)(x − 15) = 0
+ 5달러와 15달러 // $5 and $15
T 부등식 x^4 − 5x^2 + 4 < 0을 푸세요. // Solve the inequality x^4 − 5x^2 + 4 < 0.
+ X = x^2으로 놓으면 X^2 − 5X + 4 < 0 // Let X = x^2: X^2 − 5X + 4 < 0
+ (X − 1)(X − 4) < 0에서 1 < X < 4 // (X − 1)(X − 4) < 0, so 1 < X < 4
+ 1 < x^2 < 4
+ −2 < x < −1 또는 1 < x < 2 // −2 < x < −1 or 1 < x < 2
@h1u3
A 동아리 회원 8명 가운데 회장, 부회장, 총무를 한 명씩 뽑는 방법의 수와, 역할 없이 대표 3명을 뽑는 방법의 수를 구하고, 두 수가 몇 배 차이 나는지 까닭과 함께 쓰세요. // From 8 club members, find the number of ways to choose a president, a vice-president and a treasurer, and the number of ways to choose 3 representatives with no roles. How many times as large is the first, and why?
+ 역할이 다르면 순서가 있다: 8 × 7 × 6 = 336 // Different roles mean order matters: 8 × 7 × 6 = 336
+ 역할이 없으면 336 ÷ 6 = 56 // With no roles: 336 ÷ 6 = 56
+ 같은 세 명에게 역할을 주는 방법이 3! = 6가지라서 6배 // The same three people can take the roles in 3! = 6 ways, so 6 times
T 숫자 1, 2, 3, 4, 5에서 서로 다른 네 개를 골라 만드는 네 자리 수 가운데 3000보다 큰 짝수는 모두 몇 개인지 구하세요. // Four different digits from 1, 2, 3, 4 and 5 make a four-digit number. How many of these numbers are even and greater than 3000?
+ 일의 자리가 2이면 천의 자리는 3, 4, 5: 3 × 3 × 2 = 18 // Ends in 2: the first digit is 3, 4 or 5, giving 3 × 3 × 2 = 18
+ 일의 자리가 4이면 천의 자리는 3, 5: 2 × 3 × 2 = 12 // Ends in 4: the first digit is 3 or 5, giving 2 × 3 × 2 = 12
+ 18 + 12 = 30 (개) // 18 + 12 = 30 numbers
A 피자에 올릴 수 있는 토핑이 6가지 있습니다. 토핑을 2가지 이상 고르는 방법은 모두 몇 가지인가요? // A pizza shop offers 6 toppings. In how many ways can you choose at least 2 of them?
+ 토핑마다 올리거나 안 올리거나 2가지: 2^6 = 64 // Each topping is on or off: 2^6 = 64
+ 하나도 안 고르는 1가지와 하나만 고르는 6가지를 뺀다 // Take away 1 way with none and 6 ways with just one
+ 64 − 1 − 6 = 57 (가지) // 64 − 1 − 6 = 57 ways
T 원을 8등분하는 점 8개가 있습니다. 이 가운데 세 점을 꼭짓점으로 하는 삼각형은 모두 몇 개이고, 그 가운데 직각삼각형은 몇 개인지 구하세요. // Eight points divide a circle into 8 equal parts. How many triangles have three of these points as vertices, and how many of them are right triangles?
+ 삼각형: 8 × 7 × 6 ÷ 6 = 56 (개) // Triangles: 8 × 7 × 6 ÷ 6 = 56
+ 직각삼각형의 빗변은 원의 지름이다. 지름은 4개 // The hypotenuse of a right triangle is a diameter, and there are 4 diameters
+ 지름마다 나머지 꼭짓점은 6가지: 4 × 6 = 24 (개) // Each diameter leaves 6 choices for the third vertex: 4 × 6 = 24
@h1u4
A 영화관 P에는 어른 30명과 어린이 20명, Q에는 어른 25명과 어린이 40명이 왔습니다. 표는 어른 12달러, 어린이 8달러입니다. 행렬의 곱으로 두 영화관의 수입을 구하세요. // Theatre P had 30 adults and 20 children, and theatre Q had 25 adults and 40 children. Tickets cost $12 for adults and $8 for children. Use a matrix product to find each theatre's income.
+ ⟦30,20;25,40⟧⟦12;8⟧
+ P: 30 × 12 + 20 × 8 = 520 (달러) // P: 30 × 12 + 20 × 8 = 520 (dollars)
+ Q: 25 × 12 + 40 × 8 = 620 (달러) // Q: 25 × 12 + 40 × 8 = 620 (dollars)
T A = ⟦1,1;0,1⟧일 때 A^2과 A^3을 구하여 A^n을 추측하고, A^50의 네 성분의 합을 구하세요. // For A = ⟦1,1;0,1⟧, find A^2 and A^3, predict A^n, and find the sum of the four entries of A^50.
+ A^2 = ⟦1,2;0,1⟧,  A^3 = ⟦1,3;0,1⟧
+ A를 곱할 때마다 오른쪽 위 성분이 1씩 커지므로 A^n = ⟦1,n;0,1⟧ // Each multiplication by A adds 1 to the top right entry, so A^n = ⟦1,n;0,1⟧
+ A^50 = ⟦1,50;0,1⟧
+ 1 + 50 + 0 + 1 = 52
A 사과 2개와 배 1개의 무게는 80, 사과 5개와 배 3개의 무게는 220입니다. 연립방정식을 행렬로 나타내고 역행렬로 사과와 배 한 개의 무게를 구하세요. // 2 apples and 1 pear weigh 80 units, and 5 apples and 3 pears weigh 220. Write the system as a matrix equation and use an inverse matrix to find the weight of one apple and one pear.
+ ⟦2,1;5,3⟧⟦x;y⟧ = ⟦80;220⟧
+ 2 × 3 − 1 × 5 = 1이므로 역행렬은 ⟦3,−1;−5,2⟧ // 2 × 3 − 1 × 5 = 1, so the inverse is ⟦3,−1;−5,2⟧
+ x = 3 × 80 − 220 = 20
+ y = −5 × 80 + 2 × 220 = 40
T 행렬 A = ⟦a,2;−1,b⟧가 역행렬을 갖지 않고 a + b = 1, a > b입니다. a, b를 구하고 A^2 = A임을 보이세요. // The matrix A = ⟦a,2;−1,b⟧ has no inverse, and a + b = 1 with a > b. Find a and b, and show that A^2 = A.
+ 역행렬이 없으므로 ab + 2 = 0 // No inverse, so ab + 2 = 0
+ 합이 1, 곱이 −2이므로 a = 2, b = −1 // Sum 1 and product −2 give a = 2, b = −1
+ A^2 = ⟦4 − 2,4 − 2;−2 + 1,−2 + 1⟧
+ = ⟦2,2;−1,−1⟧ = A
@h1u5
A 좌표의 한 칸이 100 m인 지도에서 민지의 집은 A(−2, 1), 준호의 집은 B(6, 7)에 있습니다. 두 집 사이의 거리와, 두 사람이 같은 거리를 걸어 만나는 한가운데 지점의 좌표를 구하세요. // On a map where one unit is 100 m, Minji lives at A(−2, 1) and Junho at B(6, 7). Find the distance between their homes and the coordinates of the halfway point where they meet.
+ √(8^2 + 6^2) = 10 (칸) // √(8^2 + 6^2) = 10 (units)
+ 10 × 100 = 1000 (m)
+ 중점 ({−2 + 6|2}, {1 + 7|2}) = (2, 4) // Midpoint ({−2 + 6|2}, {1 + 7|2}) = (2, 4)
T 세 점 A(1, 1), B(7, 3), C(3, 7)을 꼭짓점으로 하는 삼각형이 어떤 삼각형인지 밝히고 넓이를 구하세요. // Decide what kind of triangle has vertices A(1, 1), B(7, 3) and C(3, 7), and find its area.
+ AB = √(36 + 4) = √(40),  AC = √(4 + 36) = √(40)
+ AB = AC인 이등변삼각형, BC = √(16 + 16) = 4√(2) // Isosceles with AB = AC, and BC = √(16 + 16) = 4√(2)
+ BC의 중점은 (5, 5), A까지의 높이는 √(16 + 16) = 4√(2) // The midpoint of BC is (5, 5), so the height from A is √(16 + 16) = 4√(2)
+ 넓이 4√(2) × 4√(2) ÷ 2 = 16 // Area 4√(2) × 4√(2) ÷ 2 = 16
A 점 (2, −1)에 있는 통신탑의 전파는 5 km까지 닿습니다. (좌표의 한 칸은 1 km) 전파가 닿는 경계의 방정식을 쓰고, P(5, 3)과 Q(6, 3)에서 전파가 닿는지 판단하세요. // A cell tower at (2, −1) reaches 5 km. (One unit is 1 km.) Write the equation of the boundary of its coverage, and decide whether P(5, 3) and Q(6, 3) are covered.
+ (x − 2)^2 + (y + 1)^2 = 25
+ P: 3^2 + 4^2 = 25, 꼭 경계 위라 닿는다 // P: 3^2 + 4^2 = 25, exactly on the boundary, so it is covered
+ Q: 4^2 + 4^2 = 32 > 25, 닿지 않는다 // Q: 4^2 + 4^2 = 32 > 25, so it is not covered
T 점 P(1, −4)를 지나고 직선 y = 2x + 3에 평행한 직선의 방정식을 구하고, 두 평행선 사이의 거리를 구하세요. // Find the equation of the line through P(1, −4) parallel to y = 2x + 3, and the distance between the two parallel lines.
+ 기울기가 2이므로 y = 2(x − 1) − 4 = 2x − 6 // Slope 2: y = 2(x − 1) − 4 = 2x − 6
+ P에서 2x − y + 3 = 0까지의 거리를 구한다 // Use the distance from P to 2x − y + 3 = 0
+ {2 + 4 + 3|√(5)} = {9|√(5)}
+ = {9√(5)|5}
@h1u6
A 학생 120명 가운데 축구를 하는 학생은 70명, 농구를 하는 학생은 50명, 둘 다 하지 않는 학생은 20명입니다. 둘 다 하는 학생의 수와 하나만 하는 학생의 수를 구하세요. // Of 120 students, 70 play soccer, 50 play basketball and 20 play neither. How many play both, and how many play exactly one?
+ 적어도 하나를 하는 학생: 120 − 20 = 100 (명) // Play at least one: 120 − 20 = 100 (students)
+ 둘 다: 70 + 50 − 100 = 20 (명) // Both: 70 + 50 − 100 = 20 (students)
+ 하나만: 100 − 20 = 80 (명) // Exactly one: 100 − 20 = 80 (students)
T “자연수 n에 대하여 n^2이 3의 배수이면 n도 3의 배수이다.”를 대우를 이용하여 증명하세요. // Use the contrapositive to prove: “For a natural number n, if n^2 is a multiple of 3, then n is a multiple of 3.”
+ 대우: n이 3의 배수가 아니면 n^2도 3의 배수가 아니다 // Contrapositive: if n is not a multiple of 3, then n^2 is not either
+ n = 3k + 1이면 n^2 = 3(3k^2 + 2k) + 1 // If n = 3k + 1, then n^2 = 3(3k^2 + 2k) + 1
+ n = 3k + 2이면 n^2 = 3(3k^2 + 4k + 1) + 1 // If n = 3k + 2, then n^2 = 3(3k^2 + 4k + 1) + 1
+ 어느 경우나 나머지가 1이므로 대우가 참이고, 원래 명제도 참이다 // The remainder is 1 in both cases. The contrapositive is true, so the statement is true
A 1번부터 100번까지의 사물함 가운데 번호가 4의 배수인 것에는 빨간 스티커, 6의 배수인 것에는 파란 스티커를 붙입니다. 스티커가 하나도 없는 사물함은 몇 개인가요? // Lockers are numbered 1 to 100. Multiples of 4 get a red sticker and multiples of 6 get a blue one. How many lockers have no sticker?
+ 4의 배수 25개, 6의 배수 16개 // 25 multiples of 4 and 16 multiples of 6
+ 둘 다인 12의 배수 8개 // 8 are multiples of both, that is of 12
+ 스티커가 있는 것 25 + 16 − 8 = 33 (개) // With a sticker: 25 + 16 − 8 = 33
+ 100 − 33 = 67 (개) // 100 − 33 = 67 lockers
T a > 0일 때 2a + {8|a} 의 최솟값과 그때의 a의 값을 구하세요. // For a > 0, find the minimum value of 2a + {8|a} and the value of a that gives it.
+ 두 양수의 산술평균은 기하평균보다 작지 않다 // The arithmetic mean of two positive numbers is at least their geometric mean
+ 2a + {8|a} ≥ 2√(2a × {8|a}) = 2√(16) = 8
+ 등호는 2a = {8|a}, 곧 a^2 = 4일 때 // Equality holds when 2a = {8|a}, that is a^2 = 4
+ a = 2일 때 최솟값 8 // The minimum is 8, at a = 2
@h1u7
A 환전소에서 x 미국 달러를 내면 수수료 4달러를 뺀 뒤 1달러에 1.25 캐나다 달러로 바꾸어 줍니다. 받는 돈 f(x)를 식으로 쓰고, 104 미국 달러를 낼 때 받는 돈과 250 캐나다 달러를 받으려면 내야 할 돈을 구하세요. // An exchange desk takes a fee of 4 US dollars from the x US dollars you pay, then gives 1.25 Canadian dollars for each remaining dollar. Write a formula for the amount f(x) you get. How much do you get for 104 US dollars, and how much must you pay to get 250 Canadian dollars?
+ f(x) = 1.25(x − 4)
+ f(104) = 1.25 × 100 = 125 (캐나다 달러) // f(104) = 1.25 × 100 = 125 (Canadian dollars)
+ 거꾸로: x = {y|1.25} + 4 // Working back: x = {y|1.25} + 4
+ 250 ÷ 1.25 + 4 = 204 (미국 달러) // 250 ÷ 1.25 + 4 = 204 (US dollars)
T f(x) = ax + b (a > 0)이고 (f∘f)(x) = 4x + 9입니다. a, b의 값을 구하고 답을 확인하세요. // f(x) = ax + b with a > 0, and (f∘f)(x) = 4x + 9. Find a and b, and check your answer.
+ (f∘f)(x) = a(ax + b) + b = a^2 x + ab + b
+ a^2 = 4, a > 0이므로 a = 2 // a^2 = 4 and a > 0, so a = 2
+ 2b + b = 9에서 b = 3 // 2b + b = 9, so b = 3
+ 확인: 2(2x + 3) + 3 = 4x + 9 // Check: 2(2x + 3) + 3 = 4x + 9
A 120 km 떨어진 곳까지 시속 x km로 가서 짐을 내리는 데 0.5시간이 걸립니다. 전체 시간 y시간을 식으로 쓰고, x = 80일 때의 시간과 전체가 2.5시간일 때의 속력을 구하세요. x가 아무리 커져도 y는 어떤 수보다 큰가요? // You drive 120 km at x km/h and then take 0.5 hours to unload. Write the total time y hours. Find y when x = 80, and the speed when the total is 2.5 hours. However large x becomes, y stays above what number?
+ y = {120|x} + 0.5
+ {120|80} + 0.5 = 2 (시간) // {120|80} + 0.5 = 2 (hours)
+ 2.5 = {120|x} + 0.5에서 x = 60, 시속 60 km // 2.5 = {120|x} + 0.5 gives x = 60, so 60 km/h
+ 언제나 0.5보다 크다. 점근선은 y = 0.5 // Always above 0.5: the asymptote is y = 0.5
T 함수 y = {2x + 3|x + 1} 의 그래프의 두 점근선을 구하고, 역함수를 구하세요. // Find the two asymptotes of the graph of y = {2x + 3|x + 1}, and find its inverse function.
+ {2x + 3|x + 1} = 2 + {1|x + 1}
+ 점근선은 x = −1과 y = 2 // The asymptotes are x = −1 and y = 2
+ y(x + 1) = 2x + 3에서 x = {3 − y|y − 2} // y(x + 1) = 2x + 3 gives x = {3 − y|y − 2}
+ 역함수는 y = {3 − x|x − 2} // The inverse is y = {3 − x|x − 2}
@h2u1
A 몸속 카페인의 양은 5시간마다 절반이 됩니다. 커피를 마셔 160 mg이 들어왔을 때, t시간 뒤의 양을 식으로 쓰고 15시간 뒤의 양을 구하세요. // The caffeine in your body halves every 5 hours. A coffee puts in 160 mg. Write a formula for the amount after t hours and find the amount after 15 hours.
+ C(t) = 160 × ({1|2})^(t ÷ 5)
+ 15시간이면 절반이 15 ÷ 5 = 3번 // In 15 hours it halves 15 ÷ 5 = 3 times
+ 160 ÷ 8 = 20 (mg)
T log 2 = a, log 3 = b일 때 log 72와 log₅ 12를 a, b로 나타내세요. // Given log 2 = a and log 3 = b, write log 72 and log₅ 12 in terms of a and b.
+ 72 = 2^3 × 3^2이므로 log 72 = 3a + 2b // 72 = 2^3 × 3^2, so log 72 = 3a + 2b
+ log 12 = 2a + b
+ log 5 = log {10|2} = 1 − a
+ log₅ 12 = {2a + b|1 − a}
A 1000달러를 해마다 6%씩 복리로 불립니다. n년 뒤의 금액을 식으로 쓰고, 1.06^12 = 2.012를 이용하여 12년 뒤와 24년 뒤의 금액을 달러 단위로 어림하세요. // $1000 grows at 6% compound interest per year. Write the amount after n years. Using 1.06^12 = 2.012, estimate the amounts after 12 and 24 years to the nearest dollar.
+ 1000 × 1.06^n
+ 12년 뒤 1000 × 2.012 = 2012 (달러) // After 12 years 1000 × 2.012 = 2012 (dollars)
+ 24년 뒤 1000 × 2.012^2 ≈ 4048 (달러) // After 24 years 1000 × 2.012^2 ≈ 4048 (dollars)
+ 12년마다 약 2배가 된다 // It roughly doubles every 12 years
T 부등식 4^x − 6 × 2^x + 8 < 0을 푸세요. // Solve the inequality 4^x − 6 × 2^x + 8 < 0.
+ X = 2^x (X > 0)이라 하면 X^2 − 6X + 8 < 0 // Let X = 2^x (X > 0): X^2 − 6X + 8 < 0
+ (X − 2)(X − 4) < 0에서 2 < X < 4 // (X − 2)(X − 4) < 0, so 2 < X < 4
+ 2^1 < 2^x < 2^2
+ 밑이 1보다 크므로 1 < x < 2 // The base is greater than 1, so 1 < x < 2
@h2u2
A 어느 항구의 물 깊이는 만조가 되고 t시간 뒤에 h = 3 cos (30t)° + 5 (m)입니다. 가장 깊을 때와 얕을 때의 깊이, 만조가 되풀이되는 주기, 만조 2시간 뒤의 깊이를 구하세요. // The depth of water in a harbour t hours after high tide is h = 3 cos (30t)° + 5 (m). Find the greatest and least depths, the time between high tides, and the depth 2 hours after high tide.
+ 최대 3 + 5 = 8 (m), 최소 −3 + 5 = 2 (m) // Greatest 3 + 5 = 8 (m), least −3 + 5 = 2 (m)
+ 주기 360 ÷ 30 = 12 (시간) // Period 360 ÷ 30 = 12 (hours)
+ 2시간 뒤 3 cos 60° + 5 = 3 × 0.5 + 5 = 6.5 (m) // After 2 hours 3 cos 60° + 5 = 3 × 0.5 + 5 = 6.5 (m)
T θ가 제2사분면의 각이고 sin θ = {3|5} 일 때, cos θ와 tan θ를 구하고 {cos θ|1 − sin θ} 의 값을 구하세요. // θ is in the second quadrant and sin θ = {3|5}. Find cos θ and tan θ, and the value of {cos θ|1 − sin θ}.
+ cos^2 θ = 1 − {9|25} = {16|25}
+ 제2사분면에서 코사인은 음수이므로 cos θ = −{4|5} // Cosine is negative in the second quadrant, so cos θ = −{4|5}
+ tan θ = −{3|4}
+ −{4|5} ÷ {2|5} = −2
A 등대에서 두 배까지의 거리가 각각 8 km, 5 km이고 두 배를 본 방향 사이의 각이 60°입니다. 등대와 두 배가 이루는 삼각형에서 두 배 사이의 거리를 구하세요. // Two boats are 8 km and 5 km from a lighthouse, and the angle between the directions to them is 60°. In the triangle formed by the lighthouse and the boats, find the distance between the boats.
+ d^2 = 8^2 + 5^2 − 2 × 8 × 5 × cos 60°
+ = 64 + 25 − 40 = 49
+ d = 7 (km)
T 0 ≤ x < 2π일 때 방정식 2 sin^2 x − sin x − 1 = 0의 해를 모두 구하세요. // Solve 2 sin^2 x − sin x − 1 = 0 for 0 ≤ x < 2π.
+ (2 sin x + 1)(sin x − 1) = 0
+ sin x = 1에서 x = {π|2} // sin x = 1 gives x = {π|2}
+ sin x = −{1|2} 에서 x = {7π|6}, {11π|6} // sin x = −{1|2} gives x = {7π|6}, {11π|6}
+ x = {π|2}, {7π|6}, {11π|6}
@h2u3
A 첫날 3 km를 걷고 날마다 전날보다 0.5 km씩 더 걷습니다. 20일째에 걷는 거리와 20일 동안 걸은 거리의 합을 구하세요. // You walk 3 km on the first day and 0.5 km more each day than the day before. Find the distance on day 20 and the total for the 20 days.
+ 등차수열: 3 + 19 × 0.5 = 12.5 (km) // Arithmetic sequence: 3 + 19 × 0.5 = 12.5 (km)
+ 합 {20 × (3 + 12.5)|2} // Total {20 × (3 + 12.5)|2}
+ = 155 (km)
T 차례로 등차수열을 이루는 세 수의 합이 18이고 곱이 192입니다. 세 수를 구하세요. // Three numbers form an arithmetic sequence. Their sum is 18 and their product is 192. Find them.
+ a − d, a, a + d라 하면 3a = 18, a = 6 // Call them a − d, a, a + d: 3a = 18, so a = 6
+ 6(36 − d^2) = 192에서 36 − d^2 = 32 // 6(36 − d^2) = 192 gives 36 − d^2 = 32
+ d = ±2
+ 세 수는 4, 6, 8 // The numbers are 4, 6, 8
A 12 m 높이에서 떨어뜨린 공이 튈 때마다 바로 전 높이의 절반까지 올라옵니다. 네 번째 튀어 오른 높이와, 공이 네 번째로 바닥에 닿을 때까지 움직인 거리를 구하세요. // A ball is dropped from 12 m and each bounce rises to half the height before it. Find the height of the 4th bounce, and the distance the ball has travelled when it hits the ground for the 4th time.
+ 튀어 오른 높이: 6, 3, 1.5, 0.75 (m) // Bounce heights: 6, 3, 1.5, 0.75 (m)
+ 네 번째는 12 × ({1|2})^4 = 0.75 (m) // The 4th is 12 × ({1|2})^4 = 0.75 (m)
+ 네 번째로 닿기 전에 세 번 오르내린다: 12 + 2 × (6 + 3 + 1.5) // It goes up and down three times before the 4th hit: 12 + 2 × (6 + 3 + 1.5)
+ = 33 (m)
T 등비수열의 첫째항부터 제3항까지의 합이 14, 제6항까지의 합이 126입니다. 공비가 실수일 때 첫째항과 공비를 구하세요. // In a geometric sequence, the sum of the first 3 terms is 14 and the sum of the first 6 terms is 126. The common ratio is a real number. Find the first term and the common ratio.
+ 뒤의 세 항의 합은 126 − 14 = 112 // The next three terms add to 126 − 14 = 112
+ 뒤의 세 항은 앞의 세 항에 r^3을 곱한 것: r^3 = 112 ÷ 14 = 8 // They are the first three times r^3: r^3 = 112 ÷ 14 = 8
+ r = 2
+ a(1 + 2 + 4) = 14에서 a = 2 // a(1 + 2 + 4) = 14, so a = 2
@h2u4
A 택배 요금은 무게 x kg이 4 kg보다 작으면 2x + 3달러, 4 kg 이상이면 ax − 1달러입니다. 4 kg에서 요금이 갑자기 뛰지 않으려면 a는 얼마여야 하고, 그때 6 kg의 요금은 얼마인가요? // Sending a parcel of x kg costs 2x + 3 dollars below 4 kg and ax − 1 dollars from 4 kg up. What must a be so that the price does not jump at 4 kg, and what does 6 kg cost then?
+ 4로 갈 때의 좌극한: 2 × 4 + 3 = 11 // Left-hand limit at 4: 2 × 4 + 3 = 11
+ 연속이려면 4a − 1 = 11, a = 3 // Continuous when 4a − 1 = 11, so a = 3
+ 3 × 6 − 1 = 17 (달러) // 3 × 6 − 1 = 17 (dollars)
T x → 2일 때 {x^2 + ax + b|x − 2} 의 극한값이 5입니다. 상수 a, b의 값을 구하세요. // As x → 2, the limit of {x^2 + ax + b|x − 2} is 5. Find the constants a and b.
+ 분모가 0으로 가므로 분자도 0으로 가야 한다: 4 + 2a + b = 0 // The bottom goes to 0, so the top must too: 4 + 2a + b = 0
+ x^2 + ax + b = (x − 2)(x + a + 2)
+ 극한값은 4 + a = 5이므로 a = 1 // The limit is 4 + a = 5, so a = 1
+ b = −4 − 2 = −6
A 약을 먹고 t시간 뒤의 혈액 속 농도는 C(t) = {6t|t^2 + 9} (mg/L)입니다. 3시간 뒤의 농도를 구하고, 시간이 아주 많이 지나면 농도가 어떻게 되는지 극한으로 설명하세요. // The concentration of a drug in the blood t hours after a dose is C(t) = {6t|t^2 + 9} (mg/L). Find it after 3 hours, and use a limit to describe what happens after a very long time.
+ C(3) = {18|18} = 1 (mg/L)
+ 분자와 분모를 t^2으로 나눈다: {6 ÷ t|1 + 9 ÷ t^2} // Divide top and bottom by t^2: {6 ÷ t|1 + 9 ÷ t^2}
+ t → ∞이면 0에 가까워진다. 약이 몸에서 빠져나간다 // As t → ∞ it approaches 0: the drug leaves the body
T x → 0일 때 {√(x + 9) − 3|x} 의 극한값을 구하고, 그 값이 y = √(x)의 그래프에서 무엇을 뜻하는지 설명하세요. // Find the limit of {√(x + 9) − 3|x} as x → 0, and explain what the value means on the graph of y = √(x).
+ 분자와 분모에 √(x + 9) + 3을 곱한다 // Multiply top and bottom by √(x + 9) + 3
+ {x|x(√(x + 9) + 3)} = {1|√(x + 9) + 3}
+ x → 0이면 {1|6} // As x → 0 this is {1|6}
+ y = √(x) 위의 점 (9, 3)에서의 접선의 기울기이다 // It is the slope of the tangent to y = √(x) at (9, 3)
@h2u5
A 한 공장에서 하루에 x톤(3 ≤ x ≤ 8)을 만들 때의 이익은 P(x) = −x^3 + 12x^2 − 36x + 50 (백 달러)입니다. 이익이 가장 큰 생산량과 그때의 이익을 구하세요. // A factory making x tonnes a day (3 ≤ x ≤ 8) earns P(x) = −x^3 + 12x^2 − 36x + 50 (hundred dollars). Find the output with the greatest profit, and that profit.
+ P′(x) = −3x^2 + 24x − 36 = −3(x − 2)(x − 6)
+ 구간 안에서는 x = 6에서 극대 // Inside the interval the maximum is at x = 6
+ P(6) = −216 + 432 − 216 + 50 = 50
+ 양 끝 P(3) = 23, P(8) = 18보다 크므로 6톤일 때 50백 달러 // That beats the ends P(3) = 23 and P(8) = 18, so 6 tonnes earns 50 hundred dollars
T 곡선 y = x^3 − 3x^2 + 2의 접선 가운데 기울기가 가장 작은 접선의 방정식을 구하세요. // Of all the tangents to the curve y = x^3 − 3x^2 + 2, find the equation of the one with the least slope.
+ y′ = 3x^2 − 6x = 3(x − 1)^2 − 3
+ x = 1일 때 기울기가 −3으로 가장 작다 // The slope is least, −3, at x = 1
+ 접점은 (1, 0) // The point of tangency is (1, 0)
+ y = −3(x − 1) = −3x + 3
A 직선 위를 움직이는 로봇의 t초 뒤 위치는 s = t^3 − 9t^2 + 24t (m)입니다. 로봇이 멈추는 때를 모두 구하고, 처음 5초 동안 실제로 움직인 거리를 구하세요. // A robot moving on a line is at s = t^3 − 9t^2 + 24t (m) after t seconds. Find every time it stops, and the actual distance it travels in the first 5 seconds.
+ v = 3t^2 − 18t + 24 = 3(t − 2)(t − 4)
+ t = 2, 4에서 멈추고 방향을 바꾼다 // It stops and turns at t = 2, 4
+ 위치: s(0) = 0, s(2) = 20, s(4) = 16, s(5) = 20 // Positions: s(0) = 0, s(2) = 20, s(4) = 16, s(5) = 20
+ 20 + 4 + 4 = 28 (m)
T 두 꼭짓점은 x축 위에 있고 나머지 두 꼭짓점은 포물선 y = 12 − x^2 위(y > 0)에 있는 직사각형의 넓이의 최댓값을 구하세요. // A rectangle has two vertices on the x-axis and two on the parabola y = 12 − x^2 with y > 0. Find its greatest possible area.
+ 오른쪽 위 꼭짓점을 (x, 12 − x^2)이라 하면 넓이는 A = 2x(12 − x^2) // With top right vertex (x, 12 − x^2), the area is A = 2x(12 − x^2)
+ A′ = 24 − 6x^2 = 0에서 x = 2 // A′ = 24 − 6x^2 = 0 gives x = 2
+ x < 2에서 늘고 x > 2에서 줄므로 최대이다 // A rises before x = 2 and falls after, so it is a maximum
+ A = 4 × 8 = 32
@h2u6
A 장난감 자동차의 t초 뒤 속도가 v = 6t − t^2 (m/s)입니다. 출발해서 다시 멈출 때까지 걸린 시간과 움직인 거리를 구하세요. // A toy car has velocity v = 6t − t^2 (m/s) after t seconds. Find how long it takes to stop again after starting, and how far it goes.
+ 6t − t^2 = 0에서 t = 0, 6이므로 6초 // 6t − t^2 = 0 gives t = 0, 6, so 6 seconds
+ ∫[0, 6] (6t − t^2) dt
+ t^3의 항까지 계산하면 3 × 36 − 216 ÷ 3 = 36 (m) // Evaluating: 3 × 36 − 216 ÷ 3 = 36 (m)
T 곡선 y = x^2과 직선 y = kx (k > 0)로 둘러싸인 도형의 넓이가 36입니다. k의 값을 구하세요. // The region between the curve y = x^2 and the line y = kx (k > 0) has area 36. Find k.
+ 교점은 x = 0, k // They meet at x = 0, k
+ ∫[0, k] (kx − x^2) dx = {k^3|2} − {k^3|3} = {k^3|6}
+ k^3 = 36 × 6 = 216
+ k = 6
A 빈 물탱크에 t분에 매분 3t^2 + 2 (L)의 빠르기로 물이 들어옵니다. 처음 4분 동안 들어온 물의 양과, 1분에 평균 몇 L씩 들어왔는지 구하세요. // Water flows into an empty tank at 3t^2 + 2 litres per minute at time t minutes. Find how much flows in during the first 4 minutes, and the average amount per minute.
+ ∫[0, 4] (3t^2 + 2) dt
+ 4^3 + 2 × 4 = 72 (L)
+ 72 ÷ 4 = 18 (L)
T 모든 실수 x에 대하여 ∫[1, x] f(t) dt = x^3 + ax − 3이 성립합니다. 상수 a와 f(2)의 값을 구하세요. // For every real x, ∫[1, x] f(t) dt = x^3 + ax − 3. Find the constant a and the value of f(2).
+ x = 1을 넣으면 왼쪽이 0이므로 1 + a − 3 = 0 // At x = 1 the left side is 0, so 1 + a − 3 = 0
+ a = 2
+ 양변을 미분하면 f(x) = 3x^2 + 2 // Differentiate both sides: f(x) = 3x^2 + 2
+ f(2) = 3 × 4 + 2 = 14
@h3u1
A 네 가지 맛의 아이스크림에서 6스쿱을 고릅니다. 같은 맛을 여러 번 골라도 되고 순서는 상관없습니다. 고르는 방법의 수와, 네 가지 맛을 모두 한 번 이상 고르는 방법의 수를 구하세요. // You choose 6 scoops from 4 flavours. Flavours may repeat and order does not matter. In how many ways can you choose, and in how many are all four flavours used?
+ 스쿱 6개와 칸막이 3개를 늘어놓는다: ₉C₃ = 84 // Arrange 6 scoops and 3 dividers: ₉C₃ = 84
+ 네 맛을 먼저 하나씩 고르면 2스쿱이 남는다 // Take one of each flavour first, leaving 2 scoops
+ ₅C₃ = 10 (가지) // ₅C₃ = 10 ways
T (2x − 1)^6의 전개식에서 x^4의 계수를 구하고, 모든 항의 계수의 합을 구하세요. // In the expansion of (2x − 1)^6, find the coefficient of x^4 and the sum of all the coefficients.
+ x^4의 항: ₆C₂ (2x)^4 (−1)^2 // The x^4 term: ₆C₂ (2x)^4 (−1)^2
+ 계수 15 × 16 = 240 // Coefficient 15 × 16 = 240
+ x = 1을 넣으면 계수의 합: (2 − 1)^6 = 1 // Put x = 1 for the sum: (2 − 1)^6 = 1
A 빨간 깃발 3개, 파란 깃발 2개, 흰 깃발 2개를 한 줄로 달아 신호를 만듭니다. 만들 수 있는 신호의 수와, 빨간 깃발로 시작하는 신호의 수를 구하세요. (같은 색 깃발은 구별하지 않습니다.) // Signals are made by hanging 3 red, 2 blue and 2 white flags in a row. Flags of one colour look the same. In how many ways can this be done, and how many signals start with red?
+ {7!|3! 2! 2!} = {5040|24} = 210
+ 맨 앞에 빨강을 두면 빨강 2, 파랑 2, 흰색 2가 남는다 // With red first, 2 red, 2 blue and 2 white are left
+ {6!|2! 2! 2!} = {720|8} = 90
T (1 + x)^n의 전개식에서 x^2의 계수가 45입니다. 자연수 n과 x^3의 계수를 구하세요. // In the expansion of (1 + x)^n, the coefficient of x^2 is 45. Find the natural number n and the coefficient of x^3.
+ {n(n − 1)|2} = 45
+ n(n − 1) = 90 = 10 × 9이므로 n = 10 // n(n − 1) = 90 = 10 × 9, so n = 10
+ x^3의 계수 {10 × 9 × 8|6} = 120 // Coefficient of x^3: {10 × 9 × 8|6} = 120
@h3u2
A 비가 올 확률은 0.3입니다. 비가 오면 버스가 늦을 확률은 0.5, 오지 않으면 0.1입니다. 버스가 늦을 확률과, 버스가 늦었을 때 비가 왔을 확률을 구하세요. // The probability of rain is 0.3. The bus is late with probability 0.5 if it rains and 0.1 if it does not. Find the probability that the bus is late, and the probability that it rained given that the bus was late.
+ 비가 오고 늦음: 0.3 × 0.5 = 0.15 // Rain and late: 0.3 × 0.5 = 0.15
+ 비가 안 오고 늦음: 0.7 × 0.1 = 0.07 // No rain and late: 0.7 × 0.1 = 0.07
+ 늦을 확률 0.15 + 0.07 = 0.22 // Late: 0.15 + 0.07 = 0.22
+ {0.15|0.22} = {15|22}
T 주사위 세 개를 동시에 던질 때, 나온 눈의 최댓값이 꼭 5일 확률을 구하세요. // Three dice are thrown. Find the probability that the largest number showing is exactly 5.
+ 모두 5 이하인 경우: 5^3 = 125 // All at most 5: 5^3 = 125
+ 모두 4 이하인 경우: 4^3 = 64 // All at most 4: 4^3 = 64
+ 최댓값이 꼭 5: 125 − 64 = 61 // Largest exactly 5: 125 − 64 = 61
+ {61|216}
A 자유투 성공률이 0.8인 선수가 자유투를 세 번 던집니다. 꼭 두 번 성공할 확률과 두 번 이상 성공할 확률을 구하세요. (던지는 일은 서로 독립입니다.) // A player makes free throws with probability 0.8 and takes three independent shots. Find the probability of making exactly two, and of making at least two.
+ 꼭 두 번: 3 × 0.8^2 × 0.2 = 0.384 // Exactly two: 3 × 0.8^2 × 0.2 = 0.384
+ 세 번 모두: 0.8^3 = 0.512 // All three: 0.8^3 = 0.512
+ 두 번 이상: 0.384 + 0.512 = 0.896 // At least two: 0.384 + 0.512 = 0.896
T 주머니에 흰 공 n개와 검은 공 4개가 있습니다. 두 개를 동시에 꺼낼 때 모두 흰 공일 확률이 {1|3} 입니다. n의 값을 구하세요. // A bag holds n white balls and 4 black balls. Two are taken out together, and the probability that both are white is {1|3}. Find n.
+ {n(n − 1)|(n + 4)(n + 3)} = {1|3}
+ 3n^2 − 3n = n^2 + 7n + 12
+ n^2 − 5n − 6 = 0에서 (n − 6)(n + 1) = 0 // n^2 − 5n − 6 = 0 gives (n − 6)(n + 1) = 0
+ n = 6. 확인: {6 × 5|10 × 9} = {1|3} // n = 6. Check: {6 × 5|10 × 9} = {1|3}
@h3u3
A 보험 회사가 보험료 50달러를 받고, 사고가 나면 2000달러를 줍니다. 한 해에 사고가 날 확률은 0.02입니다. 한 사람에게서 얻는 이익의 기댓값과, 1000명이 가입할 때 기대되는 이익을 구하세요. // An insurer charges $50 and pays $2000 if there is an accident. The probability of an accident in a year is 0.02. Find the expected profit per customer, and the expected profit from 1000 customers.
+ 주는 돈의 기댓값 2000 × 0.02 = 40 (달러) // Expected payout 2000 × 0.02 = 40 (dollars)
+ 한 사람당 이익 50 − 40 = 10 (달러) // Profit per customer 50 − 40 = 10 (dollars)
+ 1000 × 10 = 10000 (달러) // 1000 × 10 = 10000 (dollars)
T 확률변수 X는 1, 2, 3의 값을 가지고 P(X = 3) = {1|4}, E(X) = 2입니다. P(X = 1), P(X = 2)와 X의 분산을 구하세요. // A random variable X takes the values 1, 2 and 3, with P(X = 3) = {1|4} and E(X) = 2. Find P(X = 1), P(X = 2) and the variance of X.
+ P(X = 1) = a, P(X = 2) = b라 하면 a + b = {3|4} // Let P(X = 1) = a and P(X = 2) = b: a + b = {3|4}
+ a + 2b + {3|4} = 2에서 a + 2b = {5|4} // a + 2b + {3|4} = 2 gives a + 2b = {5|4}
+ b = {1|2}, a = {1|4}
+ 분산 (1 − 2)^2 × {1|4} + (3 − 2)^2 × {1|4} = {1|2} // Variance (1 − 2)^2 × {1|4} + (3 − 2)^2 × {1|4} = {1|2}
A 2000명이 치른 시험의 점수가 평균 70점, 표준편차 10점인 정규분포를 따릅니다. 80점 이상인 학생은 약 몇 명인가요? (P(0 ≤ Z ≤ 1) = 0.3413) // The marks of 2000 students are normally distributed with mean 70 and standard deviation 10. About how many scored 80 or more? (P(0 ≤ Z ≤ 1) = 0.3413)
+ Z = {80 − 70|10} = 1
+ P(Z ≥ 1) = 0.5 − 0.3413 = 0.1587
+ 2000 × 0.1587 = 317.4이므로 약 317명 // 2000 × 0.1587 = 317.4, so about 317 students
T 모표준편차가 12인 정규분포를 따르는 모집단에서 모평균을 신뢰도 95%로 추정합니다. 신뢰구간의 길이를 4 이하로 하려면 표본의 크기는 적어도 얼마여야 하나요? (P(|Z| ≤ 1.96) = 0.95) // A population is normal with standard deviation 12. You estimate its mean with 95% confidence. What is the smallest sample size that makes the interval at most 4 wide? (P(|Z| ≤ 1.96) = 0.95)
+ 길이 2 × 1.96 × {12|√(n)} ≤ 4 // Width 2 × 1.96 × {12|√(n)} ≤ 4
+ √(n) ≥ 47.04 ÷ 4 = 11.76
+ n ≥ 11.76^2 = 138.2976
+ 적어도 139 // At least 139
@h3u4
A 1년 뒤부터 해마다 1000달러씩 영원히 주는 장학금을 만들려고 합니다. 이자율은 한 해 5%입니다. 지금 얼마를 맡겨야 하는지 급수의 합으로 구하고, 답이 맞는지 이자로 확인하세요. // A scholarship is to pay $1000 every year forever, starting one year from now. Interest is 5% a year. Use the sum of a series to find how much must be deposited now, and check it using interest.
+ 지금의 가치는 {1000|1.05} + {1000|1.05^2} + {1000|1.05^3} + … // Its value now is {1000|1.05} + {1000|1.05^2} + {1000|1.05^3} + …
+ 첫째항과 공비로 구한 합은 {1000|1.05 − 1} // From the first term and ratio, the sum is {1000|1.05 − 1}
+ 1000 ÷ 0.05 = 20000 (달러) // 1000 ÷ 0.05 = 20000 (dollars)
+ 확인: 20000 × 0.05 = 1000, 이자만으로 줄 수 있다 // Check: 20000 × 0.05 = 1000, so interest alone pays it
T n → ∞일 때 √(n^2 + 6n) − n의 극한값을 구하세요. // Find the limit of √(n^2 + 6n) − n as n → ∞.
+ 분자와 분모에 √(n^2 + 6n) + n을 곱한다 // Multiply top and bottom by √(n^2 + 6n) + n
+ {6n|√(n^2 + 6n) + n}
+ n으로 나누면 {6|√(1 + 6 ÷ n) + 1} // Divide by n: {6|√(1 + 6 ÷ n) + 1}
+ n → ∞이면 {6|2} = 3 // As n → ∞: {6|2} = 3
A 그네가 처음에 80 cm 길이의 호를 그리며 움직이고, 다음부터는 바로 앞 길이의 90%씩 움직입니다. 멈출 때까지 움직인 거리의 합을 구하고, 처음 두 번 만에 전체의 몇 %를 움직이는지 구하세요. // A swing first moves along an arc of 80 cm, and each arc after that is 90% of the one before. Find the total distance until it stops, and what percent of that it covers in the first two arcs.
+ 첫째항 80, 공비 0.9인 등비급수 // A geometric series with first term 80 and ratio 0.9
+ 80 ÷ (1 − 0.9) = 800 (cm)
+ 처음 두 번 80 + 72 = 152 (cm) // First two arcs 80 + 72 = 152 (cm)
+ 152 ÷ 800 = 0.19이므로 19% // 152 ÷ 800 = 0.19, so 19%
T 급수 1 + {x|3} + {x^2|9} + {x^3|27} + …가 수렴하는 x의 값의 범위를 구하고, 합이 4가 되는 x의 값을 구하세요. // Find the range of x for which the series 1 + {x|3} + {x^2|9} + {x^3|27} + … converges, and the value of x that makes its sum 4.
+ 공비가 {x|3} 이므로 −1 < {x|3} < 1 // The ratio is {x|3}, so −1 < {x|3} < 1
+ −3 < x < 3
+ 합은 {3|3 − x} = 4 // The sum is {3|3 − x} = 4
+ 3 − x = {3|4} 이므로 x = {9|4}. 범위 안에 있다 // 3 − x = {3|4}, so x = {9|4}, which is in the range
@h3u5
A 세균의 수가 t시간 뒤에 P(t) = 100e^(0.2t)입니다. 5시간 뒤에 세균이 1시간에 몇 마리씩 늘어나고 있는지 e를 써서 나타내고, 그때의 세균의 수에 대한 비율을 구하세요. // A bacteria count after t hours is P(t) = 100e^(0.2t). At 5 hours, how fast is it growing per hour? Answer using e, and give the rate as a fraction of the count at that moment.
+ P′(t) = 100 × 0.2 × e^(0.2t) = 20e^(0.2t)
+ P′(5) = 20e, 1시간에 약 54마리 // P′(5) = 20e, about 54 per hour
+ {20e|100e} = 0.2이므로 그때 수의 20% // {20e|100e} = 0.2, which is 20% of the count
T x > 0일 때 f(x) = x^2 e^(−x)의 최댓값과 그때의 x의 값을 구하세요. // For x > 0, find the greatest value of f(x) = x^2 e^(−x) and the x where it occurs.
+ f′(x) = 2x e^(−x) − x^2 e^(−x) = x(2 − x)e^(−x)
+ 0 < x < 2에서 늘고 x > 2에서 준다 // It increases for 0 < x < 2 and decreases for x > 2
+ x = 2일 때 최댓값 4e^(−2) = {4|e^2} // At x = 2 the greatest value is 4e^(−2) = {4|e^2}
A 둥근 풍선에 1초에 36π cm³씩 공기를 넣습니다. 반지름이 3 cm인 순간에 반지름은 1초에 몇 cm씩 늘어나나요? 반지름이 6 cm일 때는 어떻게 되나요? // Air is pumped into a spherical balloon at 36π cm³ per second. How fast is the radius growing when it is 3 cm? And when it is 6 cm?
+ V = {4|3}πr^3을 시간 t로 미분하면 {dV|dt} = 4πr^2 {dr|dt} // Differentiate V = {4|3}πr^3 with respect to time: {dV|dt} = 4πr^2 {dr|dt}
+ r = 3: 36π ÷ 36π = 1 (cm/s)
+ r = 6: 36π ÷ 144π = {1|4} (cm/s)
+ 커질수록 반지름은 천천히 늘어난다 // The bigger the balloon, the slower its radius grows
T 곡선 x^2 + xy + y^2 = 7 위의 점 (1, 2)에서의 접선의 기울기를 구하세요. // Find the slope of the tangent to the curve x^2 + xy + y^2 = 7 at the point (1, 2).
+ 양변을 x로 미분: 2x + y + x y′ + 2y y′ = 0 // Differentiate with respect to x: 2x + y + x y′ + 2y y′ = 0
+ y′ = −{2x + y|x + 2y}
+ (1, 2)에서 −{4|5} // At (1, 2): −{4|5}
@h3u6
A 약이 몸에 매시간 10e^(−{t|2}) (mg)의 빠르기로 흡수됩니다. 처음 2 ln 2시간 동안 흡수된 양을 구하세요. // A drug is absorbed at 10e^(−{t|2}) mg per hour. Find how much is absorbed in the first 2 ln 2 hours.
+ ∫[0, 2 ln 2] 10e^(−{t|2}) dt
+ 부정적분은 −20e^(−{t|2}) // An antiderivative is −20e^(−{t|2})
+ t = 2 ln 2일 때 e^(−ln 2) = {1|2} // At t = 2 ln 2, e^(−ln 2) = {1|2}
+ 20 × (1 − {1|2}) = 10 (mg)
T ∫[0, 1] x e^(x^2) dx의 값을 구하세요. // Find the value of ∫[0, 1] x e^(x^2) dx.
+ u = x^2으로 놓으면 du = 2x dx // Let u = x^2, so du = 2x dx
+ x가 0에서 1까지 갈 때 u도 0에서 1까지 간다 // As x goes from 0 to 1, so does u
+ {1|2} ∫[0, 1] e^u du = {e − 1|2}
A 곡선 y = √(x) (0 ≤ x ≤ 4)를 x축을 중심으로 한 바퀴 돌려 만든 그릇이 있습니다. (단위는 cm) 그릇의 부피를 구하고, 깊이의 절반인 x = 2까지 채운 물의 양이 전체의 몇 분의 몇인지 구하세요. // A bowl is made by rotating y = √(x) (0 ≤ x ≤ 4) about the x-axis. (Units are cm.) Find its volume, and the fraction of it filled when water reaches half its depth, at x = 2.
+ ∫[0, 4] π(√(x))^2 dx = π ∫[0, 4] x dx
+ = 8π (cm³)
+ x = 2까지는 π × 2^2 ÷ 2 = 2π (cm³) // Up to x = 2: π × 2^2 ÷ 2 = 2π (cm³)
+ 전체의 {2|8} = {1|4} // That is {2|8} = {1|4} of the bowl
T ∫[0, π] x sin x dx의 값을 구하세요. // Find the value of ∫[0, π] x sin x dx.
+ 부분적분: u = x, v′ = sin x // Integrate by parts with u = x and v′ = sin x
+ [−x cos x] + ∫[0, π] cos x dx
+ 첫 부분은 −π cos π − 0 = π // The first part is −π cos π − 0 = π
+ 둘째 부분은 sin π − sin 0 = 0이므로 답은 π // The second is sin π − sin 0 = 0, so the answer is π
@h3u7
A 단면이 타원의 위쪽 절반인 다리의 폭은 20 m, 가운데 높이는 6 m입니다. 가운데에서 8 m 떨어진 곳의 높이를 구하고, 높이 3.5 m인 트럭이 그곳을 지날 수 있는지 판단하세요. // A bridge arch is the top half of an ellipse, 20 m wide and 6 m high in the middle. Find its height 8 m from the middle, and decide whether a truck 3.5 m high can pass there.
+ {x^2|100} + {y^2|36} = 1
+ x = 8: {y^2|36} = 1 − 0.64 = 0.36
+ y = 6 × 0.6 = 3.6 (m)
+ 3.5 < 3.6이므로 가까스로 지날 수 있다 // 3.5 < 3.6, so it can just pass
T 포물선 y^2 = 12x에 접하고 기울기가 1인 직선의 방정식과 접점의 좌표를 구하세요. // Find the equation of the line with slope 1 that is tangent to the parabola y^2 = 12x, and the point where it touches.
+ y = x + n을 넣으면 x^2 + (2n − 12)x + n^2 = 0 // Substitute y = x + n: x^2 + (2n − 12)x + n^2 = 0
+ 중근을 가지므로 (n − 6)^2 − n^2 = 0, n = 3 // A double root needs (n − 6)^2 − n^2 = 0, so n = 3
+ y = x + 3
+ x^2 − 6x + 9 = 0에서 접점은 (3, 6) // x^2 − 6x + 9 = 0, so it touches at (3, 6)
A 자동차 전조등의 반사경은 단면이 포물선이고 깊이가 10 cm, 입구의 지름이 40 cm입니다. 빛이 나란히 나아가게 하려면 전구를 꼭짓점에서 몇 cm 떨어진 곳에 두어야 하나요? // A headlight reflector has a parabolic cross-section 10 cm deep and 40 cm across the opening. How far from the vertex must the bulb be placed so that the light leaves in parallel rays?
+ 전구는 초점에 두어야 한다. y^2 = 4px라 한다 // The bulb must be at the focus. Let y^2 = 4px
+ 입구의 끝 (10, 20)을 지난다: 400 = 40p // The edge (10, 20) lies on it: 400 = 40p
+ p = 10 (cm)
T 두 점 F(4, 0), F′(−4, 0)에서의 거리의 합이 10인 점 P가 그리는 도형의 방정식을 구하고, ∠FPF′ = 90°가 되는 점 P가 있는지 판단하세요. // Point P moves so that its distances from F(4, 0) and F′(−4, 0) add to 10. Find the equation of its path, and decide whether ∠FPF′ can be 90°.
+ 타원이고 a = 5, c = 4이므로 b^2 = 25 − 16 = 9 // It is an ellipse with a = 5 and c = 4, so b^2 = 25 − 16 = 9
+ {x^2|25} + {y^2|9} = 1
+ 90°이려면 P가 F, F′을 지름의 양 끝으로 하는 원 x^2 + y^2 = 16 위에 있어야 한다 // For 90°, P must be on the circle x^2 + y^2 = 16 with diameter FF′
+ 원의 반지름 4는 b = 3과 a = 5 사이이므로 두 곡선은 만나고, 그런 P가 있다 // Its radius 4 is between b = 3 and a = 5, so the curves meet and such a P exists
@h3u8
A 드론이 조종사 O(0, 0, 0)에서 출발하여 A(3, 4, 12)로 곧게 날아간 뒤 B(6, 8, 0)에 곧게 내려앉았습니다. 날아간 거리를 구하세요. (단위는 m) // A drone flies straight from its pilot at O(0, 0, 0) to A(3, 4, 12), then straight down to land at B(6, 8, 0). Find the total distance flown. (Units are metres.)
+ OA = √(9 + 16 + 144) = 13
+ AB = √(3^2 + 4^2 + 12^2) = 13
+ 13 + 13 = 26 (m)
T 한 모서리의 길이가 4인 정육면체의 한 꼭짓점에서, 그 꼭짓점을 지나지 않는 대각선(마주 보는 두 꼭짓점을 이은 선분)까지의 거리를 구하세요. // In a cube with edge 4, find the distance from a vertex to a space diagonal that does not pass through it.
+ 그 꼭짓점과 대각선의 양 끝은 직각삼각형을 이룬다: 두 변은 4와 4√(2) // The vertex and the ends of the diagonal make a right triangle with legs 4 and 4√(2)
+ 빗변은 √(16 + 32) = 4√(3) // The hypotenuse is √(16 + 32) = 4√(3)
+ 넓이로 비교: 4√(3) × d = 4 × 4√(2) // Compare areas: 4√(3) × d = 4 × 4√(2)
+ d = {4√(2)|√(3)} = {4√(6)|3}
A 가로 5 m, 세로 4 m, 높이 3 m인 방에 길이 7 m인 곧은 막대를 세워 넣을 수 있나요? 좌표나 피타고라스 정리로 설명하세요. // Can a straight pole 7 m long fit inside a room 5 m by 4 m by 3 m high? Explain using coordinates or the Pythagorean theorem.
+ 가장 긴 선분은 (0, 0, 0)과 (5, 4, 3)을 잇는 대각선이다 // The longest segment joins (0, 0, 0) and (5, 4, 3)
+ √(25 + 16 + 9) = √(50)
+ 7^2 = 49 < 50이므로 비스듬히 넣을 수 있다 // 7^2 = 49 < 50, so it fits on a slant
T 두 점 A(1, 0, 2), B(3, 4, 6)을 지나는 직선이 xy평면과 만나는 점의 좌표를 구하세요. // Find the point where the line through A(1, 0, 2) and B(3, 4, 6) meets the xy-plane.
+ 방향벡터 (2, 4, 4) // Direction vector (2, 4, 4)
+ 직선 위의 점은 (1 + 2t, 4t, 2 + 4t) // A point on the line is (1 + 2t, 4t, 2 + 4t)
+ xy평면에서는 2 + 4t = 0이므로 t = −{1|2} // On the xy-plane 2 + 4t = 0, so t = −{1|2}
+ (0, −2, 0)
@h3u9
A 물체를 한 사람은 동쪽으로 6 N, 다른 사람은 북쪽으로 8 N의 힘으로 끕니다. 두 힘을 합한 힘의 크기와, 동쪽에서 북쪽으로 잰 각 θ에 대한 tan θ를 구하세요. 물체가 움직이지 않으려면 세 번째 힘은 어떠해야 하나요? // One person pulls an object east with 6 N and another pulls it north with 8 N. Find the size of the combined force and tan θ, where θ is measured from east toward north. What third force would keep the object still?
+ (6, 0) + (0, 8) = (6, 8)
+ 크기 √(36 + 64) = 10 (N) // Size √(36 + 64) = 10 (N)
+ tan θ = {8|6} = {4|3}
+ 세 번째 힘은 (−6, −8): 크기는 10 N, 방향은 반대 // The third force is (−6, −8): 10 N in the opposite direction
T ∣a∣ = 2, ∣b∣ = 3, a·b = 3인 두 벡터 a, b가 이루는 각의 크기와 ∣2a − b∣의 값을 구하세요. // Vectors a and b satisfy ∣a∣ = 2, ∣b∣ = 3 and a·b = 3. Find the angle between them and the value of ∣2a − b∣.
+ cos θ = {3|2 × 3} = {1|2} 이므로 θ = 60° // cos θ = {3|2 × 3} = {1|2}, so θ = 60°
+ ∣2a − b∣^2 = 4∣a∣^2 − 4a·b + ∣b∣^2
+ = 16 − 12 + 9 = 13
+ ∣2a − b∣ = √(13)
A 힘 F = (3, 4) (N)으로 수레를 바닥을 따라 d = (10, 0) (m)만큼 옮겼습니다. 한 일 F·d와, 힘과 움직인 방향이 이루는 각 θ에 대한 cos θ를 구하세요. // A force F = (3, 4) (N) moves a cart along the floor by d = (10, 0) (m). Find the work done F·d, and cos θ for the angle θ between the force and the motion.
+ F·d = 3 × 10 + 4 × 0 = 30 (J)
+ ∣F∣ = √(9 + 16) = 5,  ∣d∣ = 10
+ cos θ = {30|5 × 10} = {3|5}
T a = (4, 3), b = (1, 2)일 때 a + tb와 b가 서로 수직이 되는 실수 t를 구하고, 그때의 ∣a + tb∣가 가장 작은 값인 까닭을 설명하세요. // For a = (4, 3) and b = (1, 2), find the real number t that makes a + tb perpendicular to b. Explain why ∣a + tb∣ is then as small as possible.
+ (a + tb)·b = a·b + t∣b∣^2 = 10 + 5t
+ 10 + 5t = 0에서 t = −2 // 10 + 5t = 0 gives t = −2
+ a − 2b = (2, −1)이고 길이는 √(5) // a − 2b = (2, −1), with length √(5)
+ a + tb의 끝은 b와 평행한 직선 위를 움직이고, 원점에서 직선까지는 수직일 때 가장 가깝다 // The tip of a + tb moves on a line parallel to b, and the perpendicular gives the shortest distance from the origin
`);
