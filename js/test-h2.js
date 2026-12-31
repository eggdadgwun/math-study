/* 단원 시험 새 문제 (고2). 단원마다 8문제, 3회~10회에 하나씩. 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).TEST_TEXT = ((typeof window !== 'undefined' ? window : globalThis).TEST_TEXT || []).concat(`
@h2u1
T 2^x = 3일 때 (8^x − 8^(−x)) ÷ (2^x + 2^(−x))의 값을 구하세요. // If 2^x = 3, find (8^x − 8^(−x)) ÷ (2^x + 2^(−x)).
+ 8^x = (2^x)^3 = 27, 8^(−x) = {1|27}
+ 27 − {1|27} = {728|27}, 3 + {1|3} = {10|3}
+ {728|27} × {3|10} = {364|45}
T 3^a = 5^b = 15일 때 {1|a} + {1|b} 의 값을 구하세요. // If 3^a = 5^b = 15, find {1|a} + {1|b}.
+ 3^a = 15에서 3 = 15^(1/a), 5^b = 15에서 5 = 15^(1/b) // 3^a = 15 gives 3 = 15^(1/a), and 5^b = 15 gives 5 = 15^(1/b)
+ 두 식을 곱하면 15 = 15^(1/a + 1/b) // Multiply: 15 = 15^(1/a + 1/b)
+ {1|a} + {1|b} = 1
T log₂ 3 × log₃ 4 × log₄ 5 × … × log₁₅ 16의 값을 구하세요. // Find log₂ 3 × log₃ 4 × log₄ 5 × … × log₁₅ 16.
+ 밑을 10으로 바꾸면 {log 3|log 2} × {log 4|log 3} × … × {log 16|log 15} // Change to base 10: {log 3|log 2} × {log 4|log 3} × … × {log 16|log 15}
+ 이웃한 것끼리 약분되어 {log 16|log 2} 만 남는다 // Neighbours cancel, leaving {log 16|log 2}
+ log₂ 16 = 4
T 3^50은 몇 자리의 수이고, 가장 높은 자리의 숫자는 무엇인지 구하세요. (log 3 = 0.4771, log 7 = 0.8451, log 8 = 0.9031) // How many digits does 3^50 have, and what is its first digit? (log 3 = 0.4771, log 7 = 0.8451, log 8 = 0.9031)
+ log 3^50 = 50 × 0.4771 = 23.855
+ 10^23 ≤ 3^50 < 10^24이므로 24자리의 수 // 10^23 ≤ 3^50 < 10^24, so it has 24 digits
+ log 7 < 0.855 < log 8이므로 7 × 10^23 < 3^50 < 8 × 10^23 // log 7 < 0.855 < log 8, so 7 × 10^23 < 3^50 < 8 × 10^23
+ 가장 높은 자리의 숫자는 7 // The first digit is 7
T 방정식 4^x − 10 × 2^x + 16 = 0의 모든 해의 합을 구하세요. // Find the sum of all solutions of 4^x − 10 × 2^x + 16 = 0.
+ 2^x = t (t > 0)로 놓으면 t^2 − 10t + 16 = 0 // Let 2^x = t (t > 0): t^2 − 10t + 16 = 0
+ (t − 2)(t − 8) = 0, t = 2 또는 8 // (t − 2)(t − 8) = 0, so t = 2 or 8
+ x = 1, x = 3
+ 1 + 3 = 4
T 밑이 {1|2} 인 로그에 대하여 log (x − 1) > −3을 만족하는 정수 x는 몇 개인지 구하세요. // With logarithms to base {1|2}, how many integers x satisfy log (x − 1) > −3?
+ 진수 조건: x − 1 > 0 // The argument must be positive: x − 1 > 0
+ −3은 ({1|2})^(−3) = 8의 로그이다 // −3 is the logarithm of ({1|2})^(−3) = 8
+ 밑이 1보다 작으므로 부등호의 방향이 바뀐다: x − 1 < 8 // The base is less than 1, so the inequality flips: x − 1 < 8
+ 1 < x < 9에서 정수는 7개 // 1 < x < 9 contains 7 integers
T 1 ≤ x ≤ 16일 때 y = (log₂ x)^2 − 4 log₂ x + 5의 최댓값과 최솟값을 구하세요. // For 1 ≤ x ≤ 16, find the maximum and minimum of y = (log₂ x)^2 − 4 log₂ x + 5.
+ log₂ x = t로 놓으면 0 ≤ t ≤ 4 // Let log₂ x = t. Then 0 ≤ t ≤ 4
+ y = t^2 − 4t + 5 = (t − 2)^2 + 1
+ 최솟값은 t = 2, 곧 x = 4일 때 1 // The minimum is 1, at t = 2, that is x = 4
+ 최댓값은 t = 0 또는 4, 곧 x = 1 또는 16일 때 5 // The maximum is 5, at t = 0 or 4, that is x = 1 or 16
T 직선 y = −x + 3이 y = 2^x의 그래프와 만나는 점을 A, y = log₂ x의 그래프와 만나는 점을 B라 할 때 삼각형 OAB의 넓이를 구하세요. (O는 원점) // The line y = −x + 3 meets y = 2^x at A and y = log₂ x at B. Find the area of triangle OAB, where O is the origin.
~ gr; -1,4,-1,4; s-1,0.5,-0.5,0.707,0,1,0.5,1.414,1,2,1.5,2.828,1.9,3.732; s0.5,-1,0.707,-0.5,1,0,1.414,0.5,2,1,2.828,1.5,3.732,1.9; s-0.8,3.8,3.8,-0.8; p1,2,A; p2,1,B
+ x = 1이면 2^1 = 2 = −1 + 3이므로 A(1, 2) // At x = 1: 2^1 = 2 = −1 + 3, so A(1, 2)
+ 두 그래프와 직선은 모두 y = x에 대하여 대칭이므로 B(2, 1) // The two graphs mirror each other in y = x, and so does the line, so B(2, 1)
+ 넓이는 {1|2}|1 × 1 − 2 × 2| = {3|2} // Area: {1|2}|1 × 1 − 2 × 2| = {3|2}
@h2u2
T sin θ + cos θ = {1|3} 일 때 sin^3 θ + cos^3 θ의 값을 구하세요. // If sin θ + cos θ = {1|3}, find sin^3 θ + cos^3 θ.
+ 양변을 제곱하면 1 + 2 sin θ cos θ = {1|9} // Square: 1 + 2 sin θ cos θ = {1|9}
+ sin θ cos θ = −{4|9}
+ sin^3 θ + cos^3 θ = (sin θ + cos θ)(1 − sin θ cos θ)
+ {1|3} × {13|9} = {13|27}
T 둘레의 길이가 20 cm인 부채꼴 가운데 넓이가 가장 큰 것의 넓이와 중심각의 크기를 구하세요. // Among sectors with perimeter 20 cm, find the greatest possible area and its central angle.
+ 반지름을 r라 하면 호의 길이는 20 − 2r (0 < r < 10) // With radius r the arc length is 20 − 2r (0 < r < 10)
+ S = {1|2}r(20 − 2r) = −(r − 5)^2 + 25
+ r = 5일 때 넓이의 최댓값은 25 cm² // The greatest area is 25 cm², at r = 5
+ 호의 길이 10, 중심각은 {10|5} = 2 (라디안) // The arc is 10, so the angle is {10|5} = 2 (radians)
T sin^2 1° + sin^2 2° + sin^2 3° + … + sin^2 89°의 값을 구하세요. // Find sin^2 1° + sin^2 2° + sin^2 3° + … + sin^2 89°.
+ sin 89° = cos 1°, sin 88° = cos 2°, …
+ 짝을 지으면 sin^2 1° + sin^2 89° = 1, 이런 쌍이 44개 // In pairs: sin^2 1° + sin^2 89° = 1, and there are 44 pairs
+ 남은 것은 sin^2 45° = {1|2} // Left over: sin^2 45° = {1|2}
+ 44 + {1|2} = {89|2}
T 0 ≤ x < 2π일 때 방정식 2 cos^2 x + 3 sin x − 3 = 0을 푸세요. // Solve 2 cos^2 x + 3 sin x − 3 = 0 for 0 ≤ x < 2π.
+ cos^2 x = 1 − sin^2 x를 넣으면 2 sin^2 x − 3 sin x + 1 = 0 // Put cos^2 x = 1 − sin^2 x: 2 sin^2 x − 3 sin x + 1 = 0
+ (2 sin x − 1)(sin x − 1) = 0
+ sin x = {1|2} 에서 x = {π|6}, {5π|6} // sin x = {1|2} gives x = {π|6}, {5π|6}
+ sin x = 1에서 x = {π|2} // sin x = 1 gives x = {π|2}
T 세 변의 길이가 7, 8, 13인 삼각형에서 가장 큰 각의 크기, 넓이, 외접원의 반지름을 구하세요. // A triangle has sides 7, 8 and 13. Find its largest angle, its area and its circumradius.
+ 가장 큰 각 A는 길이가 13인 변의 대각: cos A = {49 + 64 − 169|2 × 7 × 8} = −{1|2} // The largest angle A faces the side 13: cos A = {49 + 64 − 169|2 × 7 × 8} = −{1|2}
+ A = 120°
+ 넓이: {1|2} × 7 × 8 × sin 120° = 14√(3) // Area: {1|2} × 7 × 8 × sin 120° = 14√(3)
+ 2R = {13|sin 120°} 에서 R = {13√(3)|3} // 2R = {13|sin 120°} gives R = {13√(3)|3}
T 삼각형 ABC에서 a cos A = b cos B가 성립할 때 이 삼각형은 어떤 삼각형인지 구하세요. // In triangle ABC, a cos A = b cos B. What kind of triangle is it?
+ 코사인법칙: a × {b^2 + c^2 − a^2|2bc} = b × {c^2 + a^2 − b^2|2ca} // Cosine rule: a × {b^2 + c^2 − a^2|2bc} = b × {c^2 + a^2 − b^2|2ca}
+ 정리하면 a^2(b^2 + c^2 − a^2) = b^2(c^2 + a^2 − b^2) // This becomes a^2(b^2 + c^2 − a^2) = b^2(c^2 + a^2 − b^2)
+ (a^2 − b^2)(c^2 − a^2 − b^2) = 0
+ a = b인 이등변삼각형 또는 ∠C = 90°인 직각삼각형 // Isosceles with a = b, or right-angled with ∠C = 90°
T 방정식 sin x = {x|10} 의 실근은 모두 몇 개인지 그래프를 이용해 구하세요. // Use graphs to find how many real solutions sin x = {x|10} has.
+ −1 ≤ sin x ≤ 1이므로 −10 ≤ x ≤ 10에서만 만난다 // −1 ≤ sin x ≤ 1, so they can meet only for −10 ≤ x ≤ 10
+ x > 0일 때: 0 < x < π에서 1개, 2π < x < 3π에서 2개 // For x > 0: one in 0 < x < π and two in 2π < x < 3π
+ 두 그래프 모두 원점에 대하여 대칭이므로 x < 0에서도 3개 // Both graphs are symmetric about the origin, so there are 3 for x < 0 as well
+ x = 0까지 더하면 3 + 3 + 1 = 7 (개) // With x = 0: 3 + 3 + 1 = 7
T 원에 내접하는 사각형 ABCD에서 AB = 5, BC = 3, ∠B = 120°이고 CD = DA입니다. 사각형의 넓이를 구하세요. // ABCD is inscribed in a circle with AB = 5, BC = 3, ∠B = 120° and CD = DA. Find its area.
+ AC^2 = 25 + 9 − 2 × 5 × 3 × (−{1|2}) = 49, AC = 7
+ ∠D = 180° − 120° = 60°이고 CD = DA이므로 △ACD는 정삼각형 // ∠D = 180° − 120° = 60° and CD = DA, so △ACD is equilateral
+ {1|2} × 5 × 3 × sin 120° = {15√(3)|4},  {√(3)|4} × 49 = {49√(3)|4}
+ 넓이는 {64√(3)|4} = 16√(3) // The area is {64√(3)|4} = 16√(3)
@h2u3
T 등차수열의 첫째항부터 제10항까지의 합이 100, 제20항까지의 합이 400일 때 제30항까지의 합을 구하세요. // An arithmetic sequence has sum 100 for its first 10 terms and 400 for its first 20 terms. Find the sum of its first 30 terms.
+ 10개씩 묶은 합도 등차수열을 이룬다 // Sums of blocks of ten also form an arithmetic sequence
+ 첫 묶음 100, 둘째 묶음 400 − 100 = 300, 셋째 묶음 500 // Blocks: 100, then 400 − 100 = 300, then 500
+ 100 + 300 + 500 = 900
T 수열의 첫째항부터 제n항까지의 합이 Sₙ = n^2 + 3n + 1일 때 a₁ + a₁₀의 값을 구하세요. // The sum of the first n terms of a sequence is Sₙ = n^2 + 3n + 1. Find a₁ + a₁₀.
+ a₁ = S₁ = 5
+ n ≥ 2일 때 aₙ = Sₙ − Sₙ₋₁ = 2n + 2 // For n ≥ 2, aₙ = Sₙ − Sₙ₋₁ = 2n + 2
+ a₁₀ = 22. a₁은 이 식(4가 나옴)으로 구하면 안 된다 // a₁₀ = 22. The formula would give 4 for a₁, so do not use it there
+ 5 + 22 = 27
T 1 × 1 + 2 × 2 + 3 × 2^2 + 4 × 2^3 + … + 10 × 2^9의 값을 구하세요. // Find 1 × 1 + 2 × 2 + 3 × 2^2 + 4 × 2^3 + … + 10 × 2^9.
+ S = 1 × 1 + 2 × 2 + … + 10 × 2^9, 2S = 1 × 2 + 2 × 2^2 + … + 10 × 2^10
+ 빼면 S − 2S = 1 + 2 + 2^2 + … + 2^9 − 10 × 2^10 // Subtract: S − 2S = 1 + 2 + 2^2 + … + 2^9 − 10 × 2^10
+ −S = 1023 − 10240
+ S = 9217
T a₁ = 1, aₙ₊₁ = 2aₙ + 3으로 정의된 수열의 일반항과 a₁₀을 구하세요. // A sequence has a₁ = 1 and aₙ₊₁ = 2aₙ + 3. Find a formula for aₙ, and a₁₀.
+ 양변에 3을 더하면 aₙ₊₁ + 3 = 2(aₙ + 3) // Add 3 to both sides: aₙ₊₁ + 3 = 2(aₙ + 3)
+ aₙ + 3은 첫째항이 4, 공비가 2인 등비수열 // aₙ + 3 is geometric with first term 4 and ratio 2
+ aₙ = 4 × 2^(n − 1) − 3 = 2^(n + 1) − 3
+ a₁₀ = 2^11 − 3 = 2045
T 수열 {1|1}, {1|2}, {2|1}, {1|3}, {2|2}, {3|1}, {1|4}, {2|3}, {3|2}, {4|1}, … 의 제50항을 구하세요. // Find the 50th term of {1|1}, {1|2}, {2|1}, {1|3}, {2|2}, {3|1}, {1|4}, {2|3}, {3|2}, {4|1}, ….
+ 분자와 분모의 합이 같은 것끼리 묶으면 묶음마다 1개, 2개, 3개, … // Group terms whose top and bottom have the same sum: 1, 2, 3, … terms per group
+ 9번째 묶음까지 45개 // The first 9 groups hold 45 terms
+ 제50항은 10번째 묶음의 5번째이고, 이 묶음의 합은 11 // The 50th term is 5th in the 10th group, where top and bottom add to 11
+ {5|6}
T 모든 자연수 n에 대하여 11^n − 4^n이 7의 배수임을 수학적 귀납법으로 증명하세요. // Prove by induction that 11^n − 4^n is a multiple of 7 for every natural number n.
+ n = 1일 때 11 − 4 = 7로 7의 배수이다 // For n = 1: 11 − 4 = 7, a multiple of 7
+ n = k일 때 11^k − 4^k = 7m이라 가정한다 // Assume 11^k − 4^k = 7m for n = k
+ 11^(k + 1) − 4^(k + 1) = 11(11^k − 4^k) + 7 × 4^k
+ = 7(11m + 4^k)이므로 n = k + 1일 때도 7의 배수이다. 따라서 모든 n에 대하여 성립한다 // = 7(11m + 4^k), a multiple of 7, so it holds for n = k + 1 and hence for every n
T 두 수 3과 48 사이에 양수 세 개를 넣어 다섯 수가 차례로 등비수열이 되게 할 때, 넣은 세 수의 합을 구하세요. // Three positive numbers are put between 3 and 48 so that the five numbers form a geometric sequence. Find the sum of the three numbers.
+ 공비를 r라 하면 3r^4 = 48, r^4 = 16 // With ratio r: 3r^4 = 48, so r^4 = 16
+ 넣은 수가 모두 양수이므로 r = 2 // All are positive, so r = 2
+ 6 + 12 + 24 = 42
T 첫째항이 25, 공차가 −3인 등차수열의 첫째항부터 제n항까지의 합이 가장 클 때의 n과 그 합을 구하세요. // An arithmetic sequence has first term 25 and difference −3. For which n is the sum of the first n terms greatest, and what is that sum?
+ aₙ = 28 − 3n
+ 양수인 항까지만 더할 때 가장 크다: 28 − 3n > 0에서 n ≤ 9 // The sum is greatest when only positive terms are added: 28 − 3n > 0 gives n ≤ 9
+ a₉ = 1
+ n = 9일 때 {9 × (25 + 1)|2} = 117 // For n = 9: {9 × (25 + 1)|2} = 117
@h2u4
T x → 3일 때 {x^2 − 9|√(x + 1) − 2} 의 극한값을 구하세요. // Find the limit of {x^2 − 9|√(x + 1) − 2} as x → 3.
+ 분모와 분자에 √(x + 1) + 2를 곱하면 분모는 x − 3 // Multiply top and bottom by √(x + 1) + 2. The bottom becomes x − 3
+ {(x − 3)(x + 3)(√(x + 1) + 2)|x − 3} = (x + 3)(√(x + 1) + 2)
+ 6 × 4 = 24
T 다항함수 f(x)가 x → ∞일 때 {f(x)|x^2} → 2, x → 1일 때 {f(x)|x − 1} → 3을 만족합니다. f(2)를 구하세요. // A polynomial f(x) satisfies {f(x)|x^2} → 2 as x → ∞ and {f(x)|x − 1} → 3 as x → 1. Find f(2).
+ 첫 조건에서 f(x) = 2x^2 + ax + b // The first condition gives f(x) = 2x^2 + ax + b
+ 둘째 조건에서 f(1) = 0이므로 f(x) = (x − 1)(2x + c) // The second needs f(1) = 0, so f(x) = (x − 1)(2x + c)
+ x → 1일 때 2x + c → 2 + c = 3, c = 1 // As x → 1, 2x + c → 2 + c = 3, so c = 1
+ f(2) = 1 × 5 = 5
T x → ∞일 때 √(4x^2 + 8x) − 2x의 극한값을 구하세요. 0이라고 답하면 왜 틀렸는지도 쓰세요. // Find the limit of √(4x^2 + 8x) − 2x as x → ∞. Explain why "0" is wrong.
+ √(4x^2 + 8x) − 2x = {(4x^2 + 8x) − 4x^2|√(4x^2 + 8x) + 2x} = {8x|√(4x^2 + 8x) + 2x}
+ 분모와 분자를 x로 나누면 {8|√(4 + 8/x) + 2} // Divide top and bottom by x: {8|√(4 + 8/x) + 2}
+ 극한값은 {8|4} = 2 // The limit is {8|4} = 2
+ ∞ − ∞는 정해진 값이 아니다. 두 식이 커지는 빠르기의 차가 남을 수 있다 // ∞ − ∞ is not a fixed value. A difference can remain between two growing expressions
T x → 2일 때 |x^2 − 4| ÷ (x − 2)의 좌극한과 우극한을 구하고, 극한이 있는지 판단하세요. // For |x^2 − 4| ÷ (x − 2) as x → 2, find the left and right limits and decide whether the limit exists.
+ x > 2이면 x^2 − 4 > 0이므로 식은 x + 2, 우극한은 4 // For x > 2, x^2 − 4 > 0 and the expression is x + 2, so the right limit is 4
+ x가 2보다 조금 작으면 x^2 − 4 < 0이므로 식은 −(x + 2), 좌극한은 −4 // For x just below 2, x^2 − 4 < 0 and it is −(x + 2), so the left limit is −4
+ 두 값이 다르므로 극한은 존재하지 않는다 // They differ, so the limit does not exist
T f(x) = {x^2 + ax − 6|x − 2} (x ≠ 2), f(2) = b가 모든 실수에서 연속일 때 a, b의 값을 구하세요. // f(x) = {x^2 + ax − 6|x − 2} for x ≠ 2 and f(2) = b. Find a and b so that f is continuous everywhere.
+ x → 2일 때 분모 → 0이므로 분자도 0: 4 + 2a − 6 = 0, a = 1 // As x → 2 the bottom → 0, so the top must too: 4 + 2a − 6 = 0, a = 1
+ {(x − 2)(x + 3)|x − 2} = x + 3 → 5
+ a = 1, b = 5
T 방정식 x^3 − 3x + 1 = 0이 서로 다른 세 실근을 가짐을 사잇값 정리로 보이고, 가장 큰 근이 있는 이어지는 두 정수 사이를 구하세요. // Use the intermediate value theorem to show that x^3 − 3x + 1 = 0 has three different real roots. Between which consecutive integers is the greatest one?
+ f(x) = x^3 − 3x + 1은 모든 실수에서 연속 // f(x) = x^3 − 3x + 1 is continuous everywhere
+ f(−2) = −1, f(−1) = 3, f(0) = 1, f(1) = −1, f(2) = 3
+ 부호가 (−2, −1), (0, 1), (1, 2)에서 바뀌므로 각각 근이 있다 // The sign changes in (−2, −1), (0, 1) and (1, 2), so each contains a root
+ 삼차방정식의 근은 많아야 3개이므로 이것이 전부이고, 가장 큰 근은 1과 2 사이에 있다 // A cubic has at most 3 roots, so these are all. The greatest lies between 1 and 2
T 모든 양수 x에 대하여 4x − 1 < x f(x) < 4x + 3일 때 x → ∞에서 f(x)의 극한값을 구하세요. // For every positive x, 4x − 1 < x f(x) < 4x + 3. Find the limit of f(x) as x → ∞.
+ x > 0이므로 x로 나누면 4 − {1|x} < f(x) < 4 + {3|x} // x > 0, so divide by x: 4 − {1|x} < f(x) < 4 + {3|x}
+ x → ∞일 때 양쪽이 모두 4로 간다 // As x → ∞ both ends go to 4
+ 사이에 끼인 f(x)의 극한값도 4 // Squeezed between them, f(x) also has limit 4
T 포물선 y = x^2 위의 점 P(t, t^2) (t > 0)와 원점 O에 대하여 선분 OP의 수직이등분선이 y축과 만나는 점의 y좌표를 g(t)라 합니다. t → 0일 때 g(t)의 극한값을 구하세요. // P(t, t^2) (t > 0) is on y = x^2 and O is the origin. The perpendicular bisector of OP meets the y-axis at height g(t). Find the limit of g(t) as t → 0.
+ OP의 중점은 ({t|2}, {t^2|2}), 기울기는 t이므로 수직인 기울기는 −{1|t} // The midpoint of OP is ({t|2}, {t^2|2}). Its slope is t, so the perpendicular slope is −{1|t}
+ y − {t^2|2} = −{1|t}(x − {t|2})
+ x = 0을 넣으면 g(t) = {t^2|2} + {1|2} // Put x = 0: g(t) = {t^2|2} + {1|2}
+ t → 0일 때 g(t) → {1|2} // As t → 0, g(t) → {1|2}
@h2u5
T 곡선 y = x^3 + ax^2 + bx 위의 x = 1인 점에서의 접선이 y = 2x + 1일 때 a, b의 값을 구하세요. // The tangent to y = x^3 + ax^2 + bx at x = 1 is y = 2x + 1. Find a and b.
+ 접점의 y좌표는 3: 1 + a + b = 3 // The point of contact has y = 3: 1 + a + b = 3
+ y′ = 3x^2 + 2ax + b에서 기울기: 3 + 2a + b = 2 // y′ = 3x^2 + 2ax + b, so the slope gives 3 + 2a + b = 2
+ 두 식을 빼면 a = −3 // Subtracting gives a = −3
+ a = −3, b = 5
T f(x) = x^3 − x일 때 h → 0에서 {f(2 + 3h) − f(2 − h)|h} 의 극한값을 구하세요. // For f(x) = x^3 − x, find the limit of {f(2 + 3h) − f(2 − h)|h} as h → 0.
+ f(2)를 빼고 더하면 3 × {f(2 + 3h) − f(2)|3h} + {f(2 − h) − f(2)|−h} // Subtract and add f(2): 3 × {f(2 + 3h) − f(2)|3h} + {f(2 − h) − f(2)|−h}
+ 극한값은 3f′(2) + f′(2) = 4f′(2) // The limit is 3f′(2) + f′(2) = 4f′(2)
+ f′(x) = 3x^2 − 1, f′(2) = 11
+ 4 × 11 = 44
T f(x) = x^3 − 3x^2 + ax가 실수 전체에서 증가할 때 실수 a의 값의 범위를 구하세요. // Find the real values of a for which f(x) = x^3 − 3x^2 + ax is increasing on all real numbers.
+ f′(x) = 3x^2 − 6x + a ≥ 0이 모든 x에서 성립해야 한다 // f′(x) = 3x^2 − 6x + a ≥ 0 must hold for every x
+ 판별식: 9 − 3a ≤ 0 // Discriminant: 9 − 3a ≤ 0
+ a ≥ 3
+ a = 3이면 f′(x) = 3(x − 1)^2이고 x = 1에서만 0이므로 증가한다 // For a = 3, f′(x) = 3(x − 1)^2 is 0 only at x = 1, so f still increases
T 삼차함수 f(x)가 x = −1에서 극댓값 5, x = 1에서 극솟값 1을 가질 때 f(x)를 구하세요. // A cubic f(x) has a local maximum 5 at x = −1 and a local minimum 1 at x = 1. Find f(x).
+ f′(x) = 3a(x + 1)(x − 1) = 3ax^2 − 3a
+ f(x) = ax^3 − 3ax + d
+ f(−1) = 2a + d = 5, f(1) = −2a + d = 1에서 a = 1, d = 3 // f(−1) = 2a + d = 5 and f(1) = −2a + d = 1 give a = 1, d = 3
+ f(x) = x^3 − 3x + 3
T 방정식 x^3 − 3x^2 − 9x + k = 0이 서로 다른 두 양의 근과 한 음의 근을 가질 때 정수 k는 몇 개인지 구하세요. // For how many integers k does x^3 − 3x^2 − 9x + k = 0 have two different positive roots and one negative root?
+ f(x) = x^3 − 3x^2 − 9x + k, f′(x) = 3(x + 1)(x − 3)
+ 극소는 x = 3에서 f(3) = k − 27, 음수여야 한다 // The local minimum f(3) = k − 27 must be negative
+ 양의 근이 둘, 음의 근이 하나이려면 f(0) = k > 0이어야 한다 // Two positive roots and one negative root need f(0) = k > 0
+ 0 < k < 27에서 26개 // 0 < k < 27 contains 26 integers
T x ≥ 0인 모든 x에 대하여 x^3 − 12x + k ≥ 0이 성립하는 k의 최솟값을 구하세요. // Find the least k for which x^3 − 12x + k ≥ 0 for every x ≥ 0.
+ f(x) = x^3 − 12x + k, f′(x) = 3(x + 2)(x − 2)
+ x ≥ 0에서 f는 x = 2일 때 가장 작다 // For x ≥ 0, f is least at x = 2
+ f(2) = 8 − 24 + k = k − 16 ≥ 0
+ k의 최솟값은 16 // The least k is 16
T 두 곡선 y = x^2과 y = −(x − 2)^2에 동시에 접하는 직선의 방정식을 모두 구하세요. // Find every line tangent to both y = x^2 and y = −(x − 2)^2.
+ y = x^2 위의 점 (t, t^2)에서의 접선: y = 2tx − t^2 // Tangent to y = x^2 at (t, t^2): y = 2tx − t^2
+ −(x − 2)^2 = 2tx − t^2에서 x^2 + (2t − 4)x + 4 − t^2 = 0 // −(x − 2)^2 = 2tx − t^2 gives x^2 + (2t − 4)x + 4 − t^2 = 0
+ 중근 조건: (t − 2)^2 − (4 − t^2) = 2t^2 − 4t = 0, t = 0 또는 2 // Double root: (t − 2)^2 − (4 − t^2) = 2t^2 − 4t = 0, so t = 0 or 2
+ y = 0, y = 4x − 4
T 반지름이 3인 구에 내접하는 원뿔의 부피의 최댓값을 구하세요. // Find the greatest volume of a cone inscribed in a sphere of radius 3.
+ 원뿔의 높이를 h, 밑면의 반지름을 r라 하면 r^2 = 9 − (h − 3)^2 = 6h − h^2 // With height h and base radius r: r^2 = 9 − (h − 3)^2 = 6h − h^2
+ V = {π|3}(6h^2 − h^3) (0 < h < 6)
+ V′ = {π|3}(12h − 3h^2) = πh(4 − h), h = 4일 때 최대 // V′ = {π|3}(12h − 3h^2) = πh(4 − h), so the maximum is at h = 4
+ V = {π|3}(96 − 64) = {32π|3}
@h2u6
T f(x) = 6x^2 + x ∫[0, 1] f(t) dt를 만족하는 다항함수 f(x)를 구하세요. // Find the polynomial f(x) with f(x) = 6x^2 + x ∫[0, 1] f(t) dt.
+ 정적분은 상수이므로 ∫[0, 1] f(t) dt = k라 하면 f(x) = 6x^2 + kx // The definite integral is a constant. Let ∫[0, 1] f(t) dt = k, so f(x) = 6x^2 + kx
+ k = ∫[0, 1] (6t^2 + kt) dt = 2 + {k|2}
+ k = 4
+ f(x) = 6x^2 + 4x
T ∫[0, 3] |x^2 − 2x| dx의 값을 구하세요. // Evaluate ∫[0, 3] |x^2 − 2x| dx.
+ 0 ≤ x ≤ 2에서 x^2 − 2x ≤ 0, 2 ≤ x ≤ 3에서 x^2 − 2x ≥ 0 // x^2 − 2x ≤ 0 on 0 ≤ x ≤ 2 and x^2 − 2x ≥ 0 on 2 ≤ x ≤ 3
+ ∫[0, 2] (−x^2 + 2x) dx = {4|3}
+ ∫[2, 3] (x^2 − 2x) dx = {4|3}
+ {4|3} + {4|3} = {8|3}
T 곡선 y = x^3 − 3x^2 + 2x와 x축으로 둘러싸인 도형의 넓이를 구하세요. 0부터 2까지의 정적분과 다른 까닭도 쓰세요. // Find the area enclosed by y = x^3 − 3x^2 + 2x and the x-axis. Why does it differ from the integral from 0 to 2?
~ gr; -0.6,2.6,-0.9,0.9; V-0.25,2.25,1,-3,2,0; x1; x2
+ x(x − 1)(x − 2) = 0에서 x = 0, 1, 2 // x(x − 1)(x − 2) = 0 gives x = 0, 1, 2
+ ∫[0, 1] (x^3 − 3x^2 + 2x) dx = {1|4}, ∫[1, 2] (x^3 − 3x^2 + 2x) dx = −{1|4}
+ 넓이는 {1|4} + {1|4} = {1|2} // The area is {1|4} + {1|4} = {1|2}
+ 정적분은 x축 아래를 음수로 더하므로 0이 된다 // The integral counts the part below the axis as negative, so it gives 0
T x → 1일 때 {1|x − 1} ∫[1, x] (3t^2 + 2t + 1) dt의 극한값을 구하세요. // Find the limit of {1|x − 1} ∫[1, x] (3t^2 + 2t + 1) dt as x → 1.
+ F(t)를 f(t) = 3t^2 + 2t + 1의 한 부정적분이라 하면 {F(x) − F(1)|x − 1} // Let F be an antiderivative of f(t) = 3t^2 + 2t + 1: the expression is {F(x) − F(1)|x − 1}
+ x → 1일 때 이 값은 F′(1) = f(1) // As x → 1 this tends to F′(1) = f(1)
+ 3 + 2 + 1 = 6
T 곡선 y = x^2 위의 점 (2, 4)에서의 접선과 이 곡선, x축으로 둘러싸인 도형의 넓이를 구하세요. // Find the area enclosed by y = x^2, its tangent at (2, 4) and the x-axis.
+ 접선은 y = 4x − 4, x절편은 1 // The tangent is y = 4x − 4, with x-intercept 1
+ 곡선 아래의 넓이: ∫[0, 2] x^2 dx = {8|3} // Area under the curve: ∫[0, 2] x^2 dx = {8|3}
+ 접선 아래의 삼각형: {1|2} × 1 × 4 = 2 // Triangle under the tangent: {1|2} × 1 × 4 = 2
+ {8|3} − 2 = {2|3}
T ∫[−2, 2] (x^5 − 4x^3 + 3x^2 + x − 1) dx의 값을 전개하지 않고 짝수 차수와 홀수 차수를 나누어 구하세요. // Evaluate ∫[−2, 2] (x^5 − 4x^3 + 3x^2 + x − 1) dx by separating even and odd powers.
+ 홀수 차수의 항 x^5, −4x^3, x는 대칭 구간에서 적분하면 0 // The odd powers x^5, −4x^3 and x integrate to 0 over a symmetric interval
+ 남은 것은 2 ∫[0, 2] (3x^2 − 1) dx // What remains is 2 ∫[0, 2] (3x^2 − 1) dx
+ 2 × (8 − 2) = 12
T 함수 f(x)는 모든 x에 대하여 f(x + 2) = f(x)이고 −1 ≤ x ≤ 1에서 f(x) = x^2입니다. ∫[0, 10] f(x) dx의 값을 구하세요. // f(x + 2) = f(x) for every x, and f(x) = x^2 for −1 ≤ x ≤ 1. Evaluate ∫[0, 10] f(x) dx.
+ 한 주기의 적분은 어디에서 시작해도 같다: ∫[−1, 1] x^2 dx = {2|3} // The integral over one period is the same wherever it starts: ∫[−1, 1] x^2 dx = {2|3}
+ 0부터 10까지는 주기가 5번 // From 0 to 10 there are 5 periods
+ 5 × {2|3} = {10|3}
T F(x) = ∫[0, x] (t^2 − 4t + 3) dt의 극댓값과 극솟값을 구하세요. // Find the local maximum and local minimum of F(x) = ∫[0, x] (t^2 − 4t + 3) dt.
+ F′(x) = x^2 − 4x + 3 = (x − 1)(x − 3)
+ F′의 부호가 x = 1에서 양에서 음으로, x = 3에서 음에서 양으로 바뀐다 // F′ changes from positive to negative at x = 1 and from negative to positive at x = 3
+ 극댓값 F(1) = {1|3} − 2 + 3 = {4|3} // Local maximum F(1) = {1|3} − 2 + 3 = {4|3}
+ 극솟값 F(3) = 9 − 18 + 9 = 0 // Local minimum F(3) = 9 − 18 + 9 = 0
`);
