/* 단원 시험 새 문제 (고1). 단원마다 8문제, 3회~10회에 하나씩. 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).TEST_TEXT = ((typeof window !== 'undefined' ? window : globalThis).TEST_TEXT || []).concat(`
@h1u1
T x^3 + ax^2 + bx − 6이 (x − 1)(x − 2)로 나누어떨어질 때 a, b의 값과 나머지 한 일차 인수를 구하세요. // x^3 + ax^2 + bx − 6 is divisible by (x − 1)(x − 2). Find a, b and the remaining linear factor.
+ 나머지 인수를 x − c라 하면 상수항에서 1 × 2 × c = 6, c = 3 // Let the other factor be x − c. The constant term gives 1 × 2 × c = 6, so c = 3
+ (x − 1)(x − 2)(x − 3) = x^3 − 6x^2 + 11x − 6
+ a = −6, b = 11, 나머지 인수는 x − 3 // a = −6, b = 11, and the other factor is x − 3
T x^10 + x^5 + 1을 x^2 − 1로 나눈 나머지를 구하세요. // Find the remainder when x^10 + x^5 + 1 is divided by x^2 − 1.
+ 나머지를 ax + b라 하면 x^10 + x^5 + 1 = (x^2 − 1)Q(x) + ax + b // Let the remainder be ax + b: x^10 + x^5 + 1 = (x^2 − 1)Q(x) + ax + b
+ x = 1을 넣으면 a + b = 3 // Put x = 1: a + b = 3
+ x = −1을 넣으면 −a + b = 1 // Put x = −1: −a + b = 1
+ a = 1, b = 2이므로 나머지는 x + 2 // a = 1 and b = 2, so the remainder is x + 2
T a + b + c = 4, ab + bc + ca = 1, abc = −6일 때 a^3 + b^3 + c^3의 값을 구하세요. // If a + b + c = 4, ab + bc + ca = 1 and abc = −6, find a^3 + b^3 + c^3.
+ a^2 + b^2 + c^2 = 4^2 − 2 × 1 = 14
+ a^3 + b^3 + c^3 − 3abc = (a + b + c)(a^2 + b^2 + c^2 − ab − bc − ca)
+ 4 × (14 − 1) = 52
+ a^3 + b^3 + c^3 = 52 + 3 × (−6) = 34
T x + {1|x} = 3일 때 x^3 + {1|x^3} 과 x^4 + {1|x^4} 의 값을 구하세요. // If x + {1|x} = 3, find x^3 + {1|x^3} and x^4 + {1|x^4}.
+ x^2 + {1|x^2} = 3^2 − 2 = 7
+ x^3 + {1|x^3} = 3^3 − 3 × 3 = 18
+ x^4 + {1|x^4} = 7^2 − 2 = 47
T (x^2 + x − 3)^3을 전개했을 때 상수항과 x^2, x^4, x^6의 계수의 합을 구하세요. 모두 전개하지 않고 구하세요. // When (x^2 + x − 3)^3 is expanded, find the sum of the constant term and the coefficients of x^2, x^4 and x^6. Do not expand it.
+ x = 1을 넣으면 모든 계수의 합: (−1)^3 = −1 // Put x = 1 for the sum of all coefficients: (−1)^3 = −1
+ x = −1을 넣으면 (짝수 차수의 합) − (홀수 차수의 합): (−3)^3 = −27 // Put x = −1 for (even powers) − (odd powers): (−3)^3 = −27
+ 두 식을 더해 2로 나눈다: (−1 − 27) ÷ 2 = −14 // Add the two and halve: (−1 − 27) ÷ 2 = −14
T a^2(b − c) + b^2(c − a) + c^2(a − b)를 인수분해하세요. // Factor a^2(b − c) + b^2(c − a) + c^2(a − b).
+ a에 대하여 정리한다: (b − c)a^2 − (b^2 − c^2)a + bc(b − c) // Arrange in powers of a: (b − c)a^2 − (b^2 − c^2)a + bc(b − c)
+ (b − c)로 묶으면 (b − c)(a^2 − (b + c)a + bc) // Take out (b − c): (b − c)(a^2 − (b + c)a + bc)
+ (b − c)(a − b)(a − c)
T 103^3 − 9 × 103^2 + 27 × 103 − 27의 값을 인수분해를 이용해 구하세요. // Use factoring to find 103^3 − 9 × 103^2 + 27 × 103 − 27.
+ x = 103으로 놓으면 x^3 − 9x^2 + 27x − 27 // Let x = 103: x^3 − 9x^2 + 27x − 27
+ (x − 3)^3
+ 100^3 = 1000000
T n^3 + 20이 n + 2로 나누어떨어지는 자연수 n을 모두 구하세요. // Find every natural number n for which n^3 + 20 is divisible by n + 2.
+ n^3 + 20을 n + 2로 나눈 나머지는 (−2)^3 + 20 = 12 // The remainder of n^3 + 20 on division by n + 2 is (−2)^3 + 20 = 12
+ n^3 + 20 = (n + 2)Q(n) + 12이므로 n + 2는 12의 약수이다 // n^3 + 20 = (n + 2)Q(n) + 12, so n + 2 must divide 12
+ n + 2 = 3, 4, 6, 12
+ n = 1, 2, 4, 10
@h1u2
T (1 + i)^10을 a + bi 꼴로 나타내세요. // Write (1 + i)^10 in the form a + bi.
+ (1 + i)^2 = 1 + 2i − 1 = 2i
+ (1 + i)^10 = (2i)^5 = 32i^5
+ i^5 = i이므로 32i // i^5 = i, so the answer is 32i
T z^2 = 3 + 4i를 만족하는 복소수 z를 모두 구하세요. // Find every complex number z with z^2 = 3 + 4i.
+ z = a + bi (a, b는 실수)라 하면 a^2 − b^2 = 3, 2ab = 4 // Let z = a + bi with a, b real: a^2 − b^2 = 3 and 2ab = 4
+ b = {2|a} 를 넣으면 a^4 − 3a^2 − 4 = 0, (a^2 − 4)(a^2 + 1) = 0 // Put b = {2|a}: a^4 − 3a^2 − 4 = 0, so (a^2 − 4)(a^2 + 1) = 0
+ a는 실수이므로 a = 2, b = 1 또는 a = −2, b = −1 // a is real, so a = 2, b = 1 or a = −2, b = −1
+ z = 2 + i, z = −2 − i
T x^2 + x + 1 = 0의 한 근을 w라 할 때 w^100 + {1|w^100} 의 값을 구하세요. // Let w be a root of x^2 + x + 1 = 0. Find w^100 + {1|w^100}.
+ (w − 1)(w^2 + w + 1) = w^3 − 1 = 0이므로 w^3 = 1 // (w − 1)(w^2 + w + 1) = w^3 − 1 = 0, so w^3 = 1
+ 100 = 3 × 33 + 1이므로 w^100 = w // 100 = 3 × 33 + 1, so w^100 = w
+ w^2 + w + 1 = 0을 w로 나누면 w + {1|w} = −1 // Dividing w^2 + w + 1 = 0 by w gives w + {1|w} = −1
T x^2 − 2kx + k + 6 = 0이 서로 다른 두 양의 실근을 가질 때 실수 k의 값의 범위를 구하세요. // Find the real values of k for which x^2 − 2kx + k + 6 = 0 has two different positive real roots.
+ 판별식: k^2 − k − 6 > 0, (k − 3)(k + 2) > 0에서 k < −2 또는 k > 3 // Discriminant: k^2 − k − 6 > 0, so (k − 3)(k + 2) > 0 and k < −2 or k > 3
+ 두 근의 합 2k > 0에서 k > 0 // Sum of roots 2k > 0 gives k > 0
+ 두 근의 곱 k + 6 > 0에서 k > −6 // Product k + 6 > 0 gives k > −6
+ 모두 만족하는 범위는 k > 3 // All three together give k > 3
T 직선 y = mx − 1이 포물선 y = x^2 − 2x + 3에 접할 때 m의 값을 모두 구하세요. // The line y = mx − 1 is tangent to the parabola y = x^2 − 2x + 3. Find every value of m.
+ x^2 − 2x + 3 = mx − 1에서 x^2 − (m + 2)x + 4 = 0 // x^2 − 2x + 3 = mx − 1 gives x^2 − (m + 2)x + 4 = 0
+ 접하면 중근: (m + 2)^2 − 16 = 0 // Tangent means a double root: (m + 2)^2 − 16 = 0
+ m + 2 = ±4
+ m = 2 또는 m = −6 // m = 2 or m = −6
T 두 부등식 x^2 − 5x + 4 ≤ 0과 (x − 2)(x − a) < 0을 함께 만족하는 정수 x가 3 하나뿐일 때 실수 a의 값의 범위를 구하세요. // The only integer satisfying both x^2 − 5x + 4 ≤ 0 and (x − 2)(x − a) < 0 is 3. Find the range of the real number a.
+ 첫 부등식의 해는 1 ≤ x ≤ 4 // The first inequality gives 1 ≤ x ≤ 4
+ 3이 해이려면 a > 2이고 둘째 부등식의 해는 2 < x < a // For 3 to work we need a > 2, and the second gives 2 < x < a
+ 3은 들어가고 4는 빠져야 한다 // 3 must be included and 4 left out
+ 3 < a ≤ 4
T 0 ≤ x ≤ 2에서 이차함수 y = x^2 − 2ax + 5의 최솟값이 −3일 때 실수 a의 값을 구하세요. // On 0 ≤ x ≤ 2 the quadratic y = x^2 − 2ax + 5 has minimum −3. Find the real number a.
+ 축은 x = a. a < 0이면 최솟값은 x = 0일 때 5이므로 안 된다 // The axis is x = a. If a < 0 the minimum is 5 at x = 0, which fails
+ 0 ≤ a ≤ 2이면 5 − a^2 = −3에서 a^2 = 8이라 범위에 맞지 않는다 // If 0 ≤ a ≤ 2, 5 − a^2 = −3 gives a^2 = 8, outside the range
+ a > 2이면 x = 2일 때 9 − 4a = −3 // If a > 2, the minimum is at x = 2: 9 − 4a = −3
+ a = 3
T x^3 − 4x^2 + (k + 4)x − 2k = 0이 서로 다른 두 실근만 가질 때 실수 k의 값을 모두 구하세요. // x^3 − 4x^2 + (k + 4)x − 2k = 0 has exactly two different real roots. Find every real k.
+ x = 2를 넣으면 0이므로 (x − 2)(x^2 − 2x + k) = 0 // x = 2 makes it 0, so (x − 2)(x^2 − 2x + k) = 0
+ 이차방정식이 중근을 가지면 1 − k = 0, k = 1이고 근은 1과 2 // If the quadratic has a double root: 1 − k = 0, k = 1, with roots 1 and 2
+ 이차방정식의 한 근이 2이면 4 − 4 + k = 0, k = 0이고 근은 0과 2 // If 2 is a root of the quadratic: 4 − 4 + k = 0, k = 0, with roots 0 and 2
+ k = 0 또는 k = 1 // k = 0 or k = 1
@h1u3
T 숫자 0, 1, 2, 3, 4, 5 가운데 서로 다른 세 개를 써서 만들 수 있는 세 자리 짝수는 몇 개인지 구하세요. // How many three-digit even numbers can be made from three different digits among 0, 1, 2, 3, 4, 5?
+ 일의 자리가 0일 때: 5 × 4 = 20 // Units digit 0: 5 × 4 = 20
+ 일의 자리가 2 또는 4일 때: 백의 자리에는 0이 올 수 없으므로 2 × 4 × 4 = 32 // Units digit 2 or 4: 0 cannot be first, so 2 × 4 × 4 = 32
+ 20 + 32 = 52 (개) // 20 + 32 = 52
T A와 B를 포함한 8명 중에서 4명을 뽑을 때, A와 B 가운데 한 명만 뽑히는 경우의 수를 구하세요. // Four people are chosen from 8, including A and B. In how many ways is exactly one of A and B chosen?
+ A와 B 가운데 한 명을 고른다: 2가지 // Choose one of A and B: 2 ways
+ 나머지 6명 중에서 3명을 고른다: 20가지 // Choose 3 of the other 6: 20 ways
+ 2 × 20 = 40
T 가로 4칸, 세로 3칸으로 나누어진 모눈에서 정사각형이 아닌 직사각형은 모두 몇 개인지 구하세요. // In a grid 4 squares wide and 3 squares high, how many rectangles are not squares?
+ 세로선 5개 중 2개, 가로선 4개 중 2개를 고른다: 10 × 6 = 60 // Choose 2 of 5 vertical lines and 2 of 4 horizontal lines: 10 × 6 = 60
+ 정사각형: 한 변이 1칸 12개, 2칸 6개, 3칸 2개, 모두 20개 // Squares: 12 of side 1, 6 of side 2, 2 of side 3, 20 in all
+ 60 − 20 = 40 (개) // 60 − 20 = 40
T 네 명이 선물을 하나씩 가져와 섞은 뒤 하나씩 나누어 가집니다. 아무도 자기 선물을 받지 않는 경우의 수를 구하세요. // Four people each bring a gift, mix them up and take one each. In how many ways does nobody get their own gift?
+ 전체는 24가지 // There are 24 ways in all
+ 자기 것을 받은 사람이 딱 한 명: 4 × 2 = 8 // Exactly one person gets their own: 4 × 2 = 8
+ 딱 두 명: 6 × 1 = 6, 네 명 모두: 1. 세 명만은 있을 수 없다 // Exactly two: 6 × 1 = 6. All four: 1. Exactly three is impossible
+ 24 − 8 − 6 − 1 = 9
T SUNDAY의 여섯 글자를 한 줄로 배열할 때 양 끝에 모두 자음이 오는 경우의 수를 구하세요. (모음은 U와 A) // The six letters of SUNDAY are arranged in a row. In how many ways are both ends consonants? (The vowels are U and A.)
+ 자음은 S, N, D, Y의 네 개 // There are four consonants: S, N, D, Y
+ 양 끝에 놓는 방법: 4 × 3 = 12 // Fill the two ends: 4 × 3 = 12
+ 남은 네 글자를 가운데 놓는 방법: 24 // Arrange the remaining four letters: 24
+ 12 × 24 = 288
T 2 × 2 모눈의 네 칸을 4가지 색으로 칠합니다. 변을 맞댄 칸은 서로 다른 색이어야 하고 같은 색을 여러 번 써도 됩니다. 칠하는 방법의 수를 구하세요. // The four cells of a 2 × 2 grid are coloured with 4 colours. Cells sharing a side must differ, and colours may be reused. How many ways are there?
+ 마주 보는 두 칸(왼쪽 위, 오른쪽 아래)이 같은 색: 4 × 3 × 3 = 36 // The diagonal pair (top left, bottom right) match: 4 × 3 × 3 = 36
+ 그 두 칸이 다른 색: 4 × 3 × 2 × 2 = 48 // That pair differ: 4 × 3 × 2 × 2 = 48
+ 36 + 48 = 84
T 평면 위의 7개의 점 가운데 4개가 한 직선 위에 있고, 그 밖에는 어느 세 점도 한 직선 위에 있지 않습니다. 이 점들로 만들 수 있는 직선과 삼각형의 개수를 각각 구하세요. // Of 7 points in a plane, 4 lie on one line, and no other three are in line. How many lines and how many triangles do they determine?
+ 직선: 두 점을 고르는 21가지에서 겹친 6가지를 빼고 1개를 더한다 // Lines: 21 pairs, minus the 6 pairs on the common line, plus that 1 line
+ 21 − 6 + 1 = 16 (개) // 21 − 6 + 1 = 16 lines
+ 삼각형: 세 점을 고르는 35가지에서 한 직선 위의 세 점 4가지를 뺀다 // Triangles: 35 triples, minus the 4 triples on the line
+ 35 − 4 = 31 (개) // 35 − 4 = 31 triangles
T 집합 {1, 2, 3}에서 {1, 2, 3, 4, 5, 6}으로 가는 함수 f 가운데 f(1) < f(2) < f(3)인 것은 모두 몇 개인지, 그중 f(2) = 4인 것은 몇 개인지 구하세요. // How many functions f from {1, 2, 3} to {1, 2, 3, 4, 5, 6} satisfy f(1) < f(2) < f(3)? How many of these have f(2) = 4?
+ 서로 다른 세 수를 고르면 순서는 하나로 정해진다: 20개 // Choose three different values and the order is forced: 20
+ f(2) = 4이면 f(1)은 1, 2, 3 중 하나, f(3)은 5, 6 중 하나 // If f(2) = 4, then f(1) is 1, 2 or 3 and f(3) is 5 or 6
+ 3 × 2 = 6 (개) // 3 × 2 = 6
@h1u4
T A = ⟦2,1;1,3⟧일 때 A^2 = pA + qE를 만족하는 실수 p, q를 구하세요. // For A = ⟦2,1;1,3⟧, find real numbers p and q with A^2 = pA + qE.
+ A^2 = ⟦5,5;5,10⟧
+ pA + qE = ⟦2p + q,p;p,3p + q⟧
+ (1, 2) 성분에서 p = 5 // Entry (1, 2) gives p = 5
+ 10 + q = 5에서 q = −5. (2, 2) 성분도 15 − 5 = 10으로 맞다 // 10 + q = 5 gives q = −5. Entry (2, 2) agrees: 15 − 5 = 10
T A + B = ⟦3,1;1,3⟧, A − B = ⟦1,1;−1,1⟧일 때 A^2 − B^2을 구하세요. // If A + B = ⟦3,1;1,3⟧ and A − B = ⟦1,1;−1,1⟧, find A^2 − B^2.
+ AB = BA라고 할 수 없으므로 (A + B)(A − B)로 바로 구하면 안 된다 // AB = BA is not given, so (A + B)(A − B) cannot be used directly
+ A = ⟦2,1;0,2⟧, B = ⟦1,0;1,1⟧
+ A^2 = ⟦4,4;0,4⟧, B^2 = ⟦1,0;2,1⟧
+ A^2 − B^2 = ⟦3,4;−2,3⟧
T 이차정사각행렬 A가 A^2 = A를 만족할 때 (E + A)^3을 E와 A로 나타내세요. // A 2 × 2 matrix A satisfies A^2 = A. Write (E + A)^3 in terms of E and A.
+ EA = AE이므로 보통의 식처럼 전개할 수 있다 // EA = AE, so it expands like ordinary algebra
+ (E + A)^2 = E + 2A + A^2 = E + 3A
+ (E + A)^3 = (E + 3A)(E + A) = E + 4A + 3A^2
+ E + 7A
T A = ⟦1,2;0,3⟧, B = ⟦x,y;0,1⟧에 대하여 AB = BA가 되는 x와 y의 관계식을 구하고, x = 4일 때 y의 값을 구하세요. // For A = ⟦1,2;0,3⟧ and B = ⟦x,y;0,1⟧, find the relation between x and y that makes AB = BA. Then find y when x = 4.
+ AB = ⟦x,y + 2;0,3⟧
+ BA = ⟦x,2x + 3y;0,3⟧
+ y + 2 = 2x + 3y에서 x + y = 1 // y + 2 = 2x + 3y gives x + y = 1
+ x = 4이면 y = −3 // If x = 4, then y = −3
T A = ⟦0,−1;1,0⟧일 때 E + A + A^2 + A^3 + … + A^2026을 구하세요. // For A = ⟦0,−1;1,0⟧, find E + A + A^2 + A^3 + … + A^2026.
+ A^2 = −E, A^3 = −A, A^4 = E
+ 이어지는 네 개의 합 E + A − E − A = O // Any four in a row add to E + A − E − A = O
+ 모두 2027개이고 2024개는 4개씩 묶여 O가 된다 // There are 2027 terms, and 2024 of them cancel in fours
+ 남은 세 개는 E + A + A^2 = E + A − E = A, 답은 ⟦0,−1;1,0⟧ // The last three are E + A + A^2 = E + A − E = A, so the sum is ⟦0,−1;1,0⟧
T ⟦1,2;3,k⟧⟦x;y⟧ = ⟦0;0⟧이 x = y = 0 말고도 해를 가질 때 k의 값을 구하고, 그때의 해를 모두 나타내세요. // ⟦1,2;3,k⟧⟦x;y⟧ = ⟦0;0⟧ has solutions other than x = y = 0. Find k and describe all the solutions.
+ 첫째 행에서 x = −2y // The first row gives x = −2y
+ 둘째 행에 넣으면 −6y + ky = 0, (k − 6)y = 0 // Put it in the second row: −6y + ky = 0, so (k − 6)y = 0
+ y가 0이 아닌 해가 있으려면 k = 6 // A solution with nonzero y needs k = 6
+ 해는 x = −2t, y = t (t는 모든 실수) // The solutions are x = −2t, y = t for every real t
T 3 × 3 행렬 A의 (i, j) 성분이 i^2 − j^2입니다. A를 구하고, 모든 성분의 합이 0이 되는 까닭을 설명하세요. // The (i, j) entry of a 3 × 3 matrix A is i^2 − j^2. Write A, and explain why all its entries add to 0.
+ A = ⟦0,−3,−8;3,0,−5;8,5,0⟧
+ (j, i) 성분은 (i, j) 성분과 부호만 반대이다 // The (j, i) entry is the (i, j) entry with the sign changed
+ 대각선 성분은 0이고 나머지는 둘씩 짝지어 지워지므로 합은 0 // The diagonal is 0 and the rest cancel in pairs, so the sum is 0
T 두 카페 P, Q의 손님은 모두 1000명입니다. 매달 P 손님의 20%는 Q로, Q 손님의 30%는 P로 옮깁니다. 지금 500명씩일 때 두 달 뒤의 손님 수를 행렬로 구하고, 손님 수가 더 이상 변하지 않는 P의 손님 수를 구하세요. // Two cafés P and Q share 1000 customers. Each month 20% of P's customers switch to Q and 30% of Q's switch to P. Starting from 500 each, use a matrix to find the numbers after two months. For which number at P would nothing change any more?
+ ⟦0.8,0.3;0.2,0.7⟧⟦500;500⟧ = ⟦550;450⟧
+ ⟦0.8,0.3;0.2,0.7⟧⟦550;450⟧ = ⟦575;425⟧, P는 575명, Q는 425명 // ⟦0.8,0.3;0.2,0.7⟧⟦550;450⟧ = ⟦575;425⟧, so P has 575 and Q has 425
+ 변하지 않으려면 나가는 수와 들어오는 수가 같다: 0.2p = 0.3(1000 − p) // For no change, those leaving equal those arriving: 0.2p = 0.3(1000 − p)
+ p = 600 (명) // p = 600
@h1u5
T 두 점 A(1, 3), B(5, 1)에서 같은 거리에 있는 x축 위의 점 P의 좌표와 그 거리를 구하세요. // Find the point P on the x-axis that is equally far from A(1, 3) and B(5, 1), and find that distance.
+ P(a, 0)이라 하면 (a − 1)^2 + 9 = (a − 5)^2 + 1 // Let P(a, 0): (a − 1)^2 + 9 = (a − 5)^2 + 1
+ 8a = 16, a = 2, P(2, 0)
+ PA = √(1 + 9) = √(10)
T 직선 (k + 2)x + (1 − k)y − k − 5 = 0은 k의 값에 상관없이 한 점을 지납니다. 그 점을 구하고, 원점과 이 직선 사이의 거리가 가장 클 때의 거리를 구하세요. // The line (k + 2)x + (1 − k)y − k − 5 = 0 passes through one fixed point for every k. Find it, and find the greatest possible distance from the origin to the line.
+ k로 묶으면 (2x + y − 5) + k(x − y − 1) = 0 // Collect k: (2x + y − 5) + k(x − y − 1) = 0
+ 2x + y = 5, x − y = 1에서 (2, 1) // 2x + y = 5 and x − y = 1 give (2, 1)
+ 거리는 원점과 (2, 1)을 이은 선분이 직선과 수직일 때 가장 크다 // The distance is greatest when the segment from the origin to (2, 1) is perpendicular to the line
+ √(2^2 + 1^2) = √(5)
T 원 x^2 + y^2 = 25 위의 점 (3, 4)에서의 접선과 두 좌표축으로 둘러싸인 삼각형의 넓이를 구하세요. // Find the area of the triangle enclosed by the axes and the tangent to x^2 + y^2 = 25 at (3, 4).
+ 접선은 3x + 4y = 25 // The tangent is 3x + 4y = 25
+ x절편은 {25|3}, y절편은 {25|4} // The x-intercept is {25|3} and the y-intercept is {25|4}
+ {1|2} × {25|3} × {25|4} = {625|24}
T 원 x^2 + y^2 − 4x − 2y − 4 = 0이 직선 3x + 4y + k = 0을 잘라 만드는 현의 길이가 2√(5)일 때 k의 값을 모두 구하세요. // The circle x^2 + y^2 − 4x − 2y − 4 = 0 cuts a chord of length 2√(5) from the line 3x + 4y + k = 0. Find every k.
+ (x − 2)^2 + (y − 1)^2 = 9: 중심 (2, 1), 반지름 3 // (x − 2)^2 + (y − 1)^2 = 9: centre (2, 1), radius 3
+ 중심에서 직선까지의 거리는 √(9 − 5) = 2 // Distance from centre to line: √(9 − 5) = 2
+ |10 + k| ÷ 5 = 2에서 10 + k = ±10 // |10 + k| ÷ 5 = 2 gives 10 + k = ±10
+ k = 0 또는 k = −20 // k = 0 or k = −20
T 원 (x − 1)^2 + (y − 2)^2 = 4 위의 점과 직선 3x − 4y − 10 = 0 사이의 거리의 최댓값과 최솟값을 구하세요. // Find the greatest and least distances from a point on the circle (x − 1)^2 + (y − 2)^2 = 4 to the line 3x − 4y − 10 = 0.
+ 중심 (1, 2)에서 직선까지의 거리: |3 − 8 − 10| ÷ 5 = 3 // From the centre (1, 2) to the line: |3 − 8 − 10| ÷ 5 = 3
+ 반지름은 2이고 3 > 2이므로 만나지 않는다 // The radius is 2 and 3 > 2, so they do not meet
+ 최댓값은 3 + 2 = 5, 최솟값은 3 − 2 = 1 // Greatest: 3 + 2 = 5. Least: 3 − 2 = 1
T 직선 y = 2x + 1을 직선 y = x에 대하여 대칭이동한 뒤 x축의 방향으로 3만큼 평행이동한 직선이 점 (a, 5)를 지날 때 a의 값을 구하세요. // The line y = 2x + 1 is reflected in y = x and then moved 3 units in the x direction. The result passes through (a, 5). Find a.
+ 대칭이동하면 x = 2y + 1 // Reflected: x = 2y + 1
+ 평행이동하면 x − 3 = 2y + 1 // Translated: x − 3 = 2y + 1
+ (a, 5)를 넣으면 a − 3 = 11 // Put in (a, 5): a − 3 = 11
+ a = 14
T 세 점 A(1, 5), B(−2, 1), C(7, −3)을 꼭짓점으로 하는 삼각형에서 ∠A의 이등분선이 변 BC와 만나는 점 D의 좌표를 구하세요. // In the triangle with vertices A(1, 5), B(−2, 1), C(7, −3), the bisector of ∠A meets BC at D. Find D.
+ AB = √(9 + 16) = 5,  AC = √(36 + 64) = 10
+ 각의 이등분선의 성질: BD : DC = AB : AC = 1 : 2 // Angle bisector property: BD : DC = AB : AC = 1 : 2
+ D는 BC를 1 : 2로 내분한다: ({1 × 7 + 2 × (−2)|3}, {1 × (−3) + 2 × 1|3}) // D divides BC in the ratio 1 : 2: ({1 × 7 + 2 × (−2)|3}, {1 × (−3) + 2 × 1|3})
+ D(1, −{1|3})
T 두 점 A(−3, 0), B(3, 0)에 대하여 PA : PB = 2 : 1인 점 P가 그리는 도형의 방정식과 그 도형으로 둘러싸인 넓이를 구하세요. // For A(−3, 0) and B(3, 0), P moves so that PA : PB = 2 : 1. Find the equation of its path and the area it encloses.
+ PA = 2PB이므로 (x + 3)^2 + y^2 = 4((x − 3)^2 + y^2) // PA = 2PB gives (x + 3)^2 + y^2 = 4((x − 3)^2 + y^2)
+ 정리하면 x^2 + y^2 − 10x + 9 = 0 // This becomes x^2 + y^2 − 10x + 9 = 0
+ (x − 5)^2 + y^2 = 16, 반지름이 4인 원 // (x − 5)^2 + y^2 = 16, a circle of radius 4
+ 넓이는 16π // The area is 16π
@h1u6
T 1부터 50까지의 자연수 가운데 2와 3 중 꼭 하나로만 나누어떨어지는 수의 개수를 구하세요. // How many whole numbers from 1 to 50 are divisible by exactly one of 2 and 3?
+ 2의 배수 25개, 3의 배수 16개, 6의 배수 8개 // Multiples of 2: 25. Multiples of 3: 16. Multiples of 6: 8
+ 두 집합에 모두 들어 있는 8개를 양쪽에서 뺀다 // Take the 8 shared numbers out of both sets
+ (25 − 8) + (16 − 8) = 25 (개) // (25 − 8) + (16 − 8) = 25
T 집합 {1, 2, 3, 4, 5, 6}의 부분집합 가운데 소수를 적어도 하나 원소로 가지는 것은 몇 개인지 구하세요. // How many subsets of {1, 2, 3, 4, 5, 6} contain at least one prime number?
+ 전체 부분집합은 2^6 = 64개 // There are 2^6 = 64 subsets
+ 소수는 2, 3, 5. 소수가 없는 부분집합은 {1, 4, 6}의 부분집합 2^3 = 8개 // The primes are 2, 3, 5. Subsets with no prime are the 2^3 = 8 subsets of {1, 4, 6}
+ 64 − 8 = 56 (개) // 64 − 8 = 56
T 두 조건 p: |x − a| ≤ 2, q: −3 < x < 6에 대하여 p가 q이기 위한 충분조건이 되게 하는 정수 a는 몇 개인지 구하세요. // Let p be |x − a| ≤ 2 and q be −3 < x < 6. For how many integers a is p a sufficient condition for q?
+ p의 진리집합은 a − 2 ≤ x ≤ a + 2 // The truth set of p is a − 2 ≤ x ≤ a + 2
+ 이 집합이 q의 진리집합에 들어가야 한다: a − 2 > −3, a + 2 < 6 // It must lie inside that of q: a − 2 > −3 and a + 2 < 6
+ −1 < a < 4
+ a = 0, 1, 2, 3의 4개 // a = 0, 1, 2, 3, so 4 integers
T x > 1일 때 x + {9|x − 1} 의 최솟값과 그때의 x의 값을 구하세요. // For x > 1, find the minimum of x + {9|x − 1} and the x that gives it.
+ x − 1 > 0이므로 x + {9|x − 1} = (x − 1) + {9|x − 1} + 1 // x − 1 > 0, so write x + {9|x − 1} = (x − 1) + {9|x − 1} + 1
+ 산술평균과 기하평균의 관계: (x − 1) + {9|x − 1} ≥ 2√(9) = 6 // By AM-GM: (x − 1) + {9|x − 1} ≥ 2√(9) = 6
+ 최솟값은 7 // The minimum is 7
+ x − 1 = 3일 때, 곧 x = 4 // It occurs when x − 1 = 3, that is x = 4
T a > 0, b > 0일 때 (a + {1|b})(b + {4|a})의 최솟값을 구하세요. 두 괄호의 최솟값을 따로 구해 곱하면 안 되는 까닭도 쓰세요. // For a > 0 and b > 0, find the minimum of (a + {1|b})(b + {4|a}). Why is it wrong to apply AM-GM to each bracket and multiply?
+ 전개하면 ab + {4|ab} + 5 // Expand: ab + {4|ab} + 5
+ ab + {4|ab} ≥ 2√(4) = 4이므로 최솟값은 9 (ab = 2일 때) // ab + {4|ab} ≥ 2√(4) = 4, so the minimum is 9 (when ab = 2)
+ 따로 하면 등호가 되는 조건이 ab = 1과 ab = 4로 달라 동시에 성립할 수 없다 // Done separately, equality needs ab = 1 and ab = 4, which cannot both hold
T 실수 x, y가 x^2 + y^2 = 13을 만족할 때 2x + 3y의 최댓값과 그때의 x, y의 값을 구하세요. // Real numbers x and y satisfy x^2 + y^2 = 13. Find the maximum of 2x + 3y and the x and y that give it.
+ 코시-슈바르츠 부등식: (2x + 3y)^2 ≤ (2^2 + 3^2)(x^2 + y^2) // Cauchy-Schwarz: (2x + 3y)^2 ≤ (2^2 + 3^2)(x^2 + y^2)
+ (2x + 3y)^2 ≤ 13 × 13에서 −13 ≤ 2x + 3y ≤ 13 // (2x + 3y)^2 ≤ 13 × 13, so −13 ≤ 2x + 3y ≤ 13
+ 최댓값은 13 // The maximum is 13
+ {x|2} = {y|3} 일 때이므로 x = 2, y = 3 // It needs {x|2} = {y|3}, so x = 2, y = 3
T A, B, C 가운데 한 명이 창문을 깼습니다. A: "B가 깼어요." B: "나는 깨지 않았어요." C: "나는 깨지 않았어요." 한 명만 참말을 했다면 창문을 깬 사람은 누구인지 까닭과 함께 쓰세요. // One of A, B and C broke a window. A: "B did it." B: "I did not do it." C: "I did not do it." Only one is telling the truth. Who broke the window, and why?
+ A가 깼다면 B와 C의 말이 참 → 참이 2명이라 안 된다 // If A did it, B and C are both truthful: two truths, not allowed
+ B가 깼다면 A와 C의 말이 참 → 안 된다 // If B did it, A and C are truthful: not allowed
+ C가 깼다면 B의 말만 참 → 조건에 맞는다 // If C did it, only B is truthful: this fits
+ 답은 C // The answer is C
T A = {1, 2, a^2 − 2a}, B = {3, a − 1, a + 2}에 대하여 A ∩ B = {2, 3}일 때 a의 값과 A ∪ B를 구하세요. // Let A = {1, 2, a^2 − 2a} and B = {3, a − 1, a + 2}. If A ∩ B = {2, 3}, find a and A ∪ B.
+ 3이 A의 원소이므로 a^2 − 2a = 3, a = 3 또는 a = −1 // 3 is in A, so a^2 − 2a = 3, giving a = 3 or a = −1
+ a = −1이면 B = {3, −2, 1}이고 2가 없으므로 안 된다 // If a = −1, B = {3, −2, 1} has no 2, so it fails
+ a = 3이면 B = {3, 2, 5}로 조건에 맞는다 // If a = 3, B = {3, 2, 5}, which fits
+ a = 3, A ∪ B = {1, 2, 3, 5}
@h1u7
T f(x) = 2x − 3이고 (f∘g)(x) = 4x^2 + 1일 때 g(x)와 (g∘f)(2)를 구하세요. // If f(x) = 2x − 3 and (f∘g)(x) = 4x^2 + 1, find g(x) and (g∘f)(2).
+ 2g(x) − 3 = 4x^2 + 1
+ g(x) = 2x^2 + 2
+ f(2) = 1
+ (g∘f)(2) = g(1) = 4
T f(x) = {x|x + 1} 을 10번 합성한 함수의 x = 1에서의 함숫값을 구하세요. // Let f(x) = {x|x + 1}. Find the value at x = 1 after applying f ten times.
+ f(1) = {1|2}, f({1|2}) = {1|3}, f({1|3}) = {1|4}
+ f({1|n}) = {1|n + 1} 이므로 한 번 할 때마다 분모가 1씩 커진다 // f({1|n}) = {1|n + 1}, so each step adds 1 to the bottom
+ 10번 하면 {1|11} // After ten steps: {1|11}
T 함수 y = {2x + 1|x − 1} 의 그래프 위의 점 가운데 x좌표와 y좌표가 모두 정수인 점을 모두 구하세요. // Find every point on y = {2x + 1|x − 1} whose coordinates are both integers.
+ y = {3|x − 1} + 2
+ x − 1은 3의 약수: 1, −1, 3, −3 // x − 1 must divide 3: 1, −1, 3, −3
+ (2, 5), (0, −1), (4, 3), (−2, 1)
T 두 함수 y = √(x + 2)와 y = x + k의 그래프가 서로 다른 두 점에서 만날 때 실수 k의 값의 범위를 구하세요. // The graphs of y = √(x + 2) and y = x + k meet at two different points. Find the range of the real number k.
+ 직선이 끝점 (−2, 0)을 지나면 k = 2 // Through the end point (−2, 0): k = 2
+ 접할 때: x + 2 = (x + k)^2에서 x^2 + (2k − 1)x + k^2 − 2 = 0 // Tangent: x + 2 = (x + k)^2 gives x^2 + (2k − 1)x + k^2 − 2 = 0
+ (2k − 1)^2 − 4(k^2 − 2) = 0에서 −4k + 9 = 0, k = {9|4} // (2k − 1)^2 − 4(k^2 − 2) = 0 gives −4k + 9 = 0, so k = {9|4}
+ 2 ≤ k < {9|4}
T f(x) = x^2 − 4x + 6 (x ≥ 2)의 그래프와 그 역함수의 그래프가 만나는 두 점 사이의 거리를 구하세요. // The graph of f(x) = x^2 − 4x + 6 (x ≥ 2) meets the graph of its inverse at two points. Find the distance between them.
+ f는 증가하는 함수이므로 만나는 점은 직선 y = x 위에 있다 // f is increasing, so they meet on the line y = x
+ x^2 − 4x + 6 = x에서 x^2 − 5x + 6 = 0, x = 2 또는 3 // x^2 − 4x + 6 = x gives x^2 − 5x + 6 = 0, so x = 2 or 3
+ 두 점은 (2, 2), (3, 3) // The points are (2, 2) and (3, 3)
+ 거리는 √(1 + 1) = √(2) // The distance is √(1 + 1) = √(2)
T 집합 {1, 2, 3, 4}에서 자기 자신으로 가는 함수 f 가운데 모든 x에 대하여 f(f(x)) = x인 것은 모두 몇 개인지 구하세요. // How many functions f from {1, 2, 3, 4} to itself satisfy f(f(x)) = x for every x?
+ 각 원소는 자기 자신으로 가거나 다른 원소와 서로 맞바뀐다 // Each element either stays put or swaps with another
+ 맞바뀌는 쌍이 없을 때: 1개 // No swaps: 1
+ 한 쌍일 때: 6개, 두 쌍일 때: 3개 // One swap: 6. Two swaps: 3
+ 1 + 6 + 3 = 10 (개) // 1 + 6 + 3 = 10
T 함수 y = |x − 1| + |x − 4|의 그래프와 직선 y = 5로 둘러싸인 도형의 넓이를 구하세요. // Find the area enclosed by the graph of y = |x − 1| + |x − 4| and the line y = 5.
~ gr; -1,6,-1,7; s-1,7,1,3,4,3,6,7; d-1,5,6,5; x1; x4; y3; y5
+ x < 1이면 y = −2x + 5, 1 ≤ x ≤ 4이면 y = 3, x > 4이면 y = 2x − 5 // For x < 1, y = −2x + 5. For 1 ≤ x ≤ 4, y = 3. For x > 4, y = 2x − 5
+ y = 5와 만나는 점은 x = 0, x = 5 // It meets y = 5 at x = 0 and x = 5
+ 평행한 두 변이 5와 3, 높이가 2인 사다리꼴 // A trapezoid with parallel sides 5 and 3 and height 2
+ {1|2} × (5 + 3) × 2 = 8
T 함수 y = {8|x} (x > 0)의 그래프 위의 점 P와 원점 O 사이의 거리의 최솟값과 그때의 P의 좌표를 구하세요. // P is a point on y = {8|x} (x > 0). Find the least distance from P to the origin O, and the coordinates of P.
+ OP^2 = x^2 + {64|x^2}
+ 산술평균과 기하평균의 관계: x^2 + {64|x^2} ≥ 2√(64) = 16 // By AM-GM: x^2 + {64|x^2} ≥ 2√(64) = 16
+ OP의 최솟값은 4 // The least value of OP is 4
+ x^2 = 8일 때이므로 P(2√(2), 2√(2)) // It needs x^2 = 8, so P(2√(2), 2√(2))
`);
