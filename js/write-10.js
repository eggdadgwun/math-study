/* 서술형 연습 10문제 (IB: 증명·복소수·벡터·확률·미분방정식) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@ib1
= 이웃한 홀수의 제곱 // Squares of neighbouring odd numbers
A 이웃한 두 홀수의 제곱의 차가 언제나 8의 배수임을 증명하고, 13^2 − 11^2으로 확인하세요. // Prove that the difference of the squares of two consecutive odd numbers is always a multiple of 8, and check with 13^2 − 11^2.
+ 두 홀수를 2n − 1, 2n + 1로 놓음 (n은 정수) // Let the odd numbers be 2n − 1 and 2n + 1, n an integer
+ (2n + 1)^2 − (2n − 1)^2 = 4n^2 + 4n + 1 − 4n^2 + 4n − 1 = 8n
+ n이 정수이므로 8의 배수 // n is an integer, so this is a multiple of 8
+ 169 − 121 = 48 = 8 × 6
= 합의 공식을 귀납법으로 // A sum by induction
A 모든 자연수 n에 대하여 1 × 2 + 2 × 3 + … + n(n + 1) = {n(n + 1)(n + 2)|3}임을 수학적 귀납법으로 증명하세요. // Prove by induction that 1 × 2 + 2 × 3 + … + n(n + 1) = {n(n + 1)(n + 2)|3} for every positive integer n.
+ n = 1: 왼쪽 2, 오른쪽 {1 × 2 × 3|3} = 2 // n = 1: left side 2, right side {1 × 2 × 3|3} = 2
+ n = k일 때 참이라고 가정함 // Assume it is true for n = k
+ n = k + 1: {k(k + 1)(k + 2)|3} + (k + 1)(k + 2)
+ = {(k + 1)(k + 2)(k + 3)|3}, n = k + 1일 때의 공식 // = {(k + 1)(k + 2)(k + 3)|3}, the formula for n = k + 1
+ 그러므로 모든 자연수에 대하여 참 // Hence it is true for all positive integers
= 예와 반례 // Examples and counterexamples
C n = 1, 2, 3, …을 넣으면 n^2 + n + 41은 41, 43, 47, 53처럼 소수가 나옵니다. 39번 확인하면 증명이 되는지, 거짓임을 보이려면 무엇이 필요한지 n = 40으로 설명하세요. // For small n the values of n^2 + n + 41 are prime, such as 43, 47, 53. Do 39 successful checks make a proof? What is needed to show the claim is false? Use n = 40.
+ 예를 아무리 많이 들어도 “모든 n”은 증명되지 않음 // No number of examples proves a claim about every n
+ n = 40: 40 × 41 + 41 = 41 × 41 = 41^2
+ 소수가 아니므로 거짓 // This is not prime, so the claim is false
+ 거짓임을 보이는 데는 반례 하나면 충분함 // One counterexample is enough to disprove it
= 모순으로 증명하기 // Proof by contradiction
A log₂ 3이 무리수임을 모순으로 증명하세요. // Prove by contradiction that log₂ 3 is irrational.
+ 유리수라고 가정: log₂ 3 = {p|q} (p, q는 자연수) // Suppose it is rational: log₂ 3 = {p|q} with p, q positive integers
+ 2^(p/q) = 3이므로 2^p = 3^q // Then 2^(p/q) = 3, so 2^p = 3^q
+ 왼쪽은 짝수, 오른쪽은 홀수 // The left side is even and the right side is odd
+ 모순이므로 log₂ 3은 무리수 // This is a contradiction, so log₂ 3 is irrational
= 나누어떨어짐 // Divisibility
T 7^n − 4^n이 모든 자연수 n에 대하여 3의 배수임을 귀납법으로 증명하고, 같은 방법으로 a^n − b^n은 어떤 수로 나누어떨어지는지 추측하세요. // Prove by induction that 7^n − 4^n is a multiple of 3 for every positive integer n. Then conjecture which number always divides a^n − b^n.
+ n = 1: 7 − 4 = 3
+ n = k일 때 7^k − 4^k = 3m이라고 가정 // Assume 7^k − 4^k = 3m
+ 7^(k+1) − 4^(k+1) = 7(7^k − 4^k) + 3 × 4^k
+ = 3(7m + 4^k)이므로 3의 배수, 모든 n에 대하여 참 // = 3(7m + 4^k), a multiple of 3, so it is true for all n
+ 3 = 7 − 4이므로 a^n − b^n은 a − b로 나누어떨어짐 // Since 3 = 7 − 4, a^n − b^n should be divisible by a − b
= 첫 도미노가 없다면 // Without the first domino
C 어떤 학생이 “모든 n에 대하여 n = n + 1”을 이렇게 증명했습니다. “k = k + 1이라고 하자. 양변에 1을 더하면 k + 1 = k + 2이다. 증명 끝.” 어디가 잘못인지 설명하세요. // A student “proves” that n = n + 1 for all n: “Suppose k = k + 1. Add 1 to both sides: k + 1 = k + 2. Done.” Explain what is wrong.
+ 다음으로 넘어가는 단계는 맞음 // The step from k to k + 1 is valid
+ n = 1일 때를 확인하지 않음: 1과 2는 같지 않음 // The case n = 1 was never checked, and 1 is not equal to 2
+ 첫 도미노가 넘어지지 않으면 뒤의 도미노도 넘어지지 않음 // If the first domino does not fall, none of the others do
+ 귀납법에는 시작과 다음 단계가 모두 필요함 // Induction needs both the base case and the inductive step
= 부등식의 귀납법 // Induction with an inequality
A n ≥ 5인 모든 자연수에 대하여 2^n > n^2임을 귀납법으로 증명하세요. // Prove by induction that 2^n > n^2 for all integers n ≥ 5.
+ n = 5: 32 > 25
+ 2^k > k^2 (k ≥ 5)이라고 가정하면 2^(k+1) > 2k^2 // Assume 2^k > k^2 with k ≥ 5; then 2^(k+1) > 2k^2
+ 2k^2 − (k + 1)^2 = (k − 1)^2 − 2
+ k ≥ 5이면 16 − 2 > 0보다 크거나 같으므로 양수 // For k ≥ 5 this is at least 14, so it is positive
+ 2^(k+1) > (k + 1)^2, 그러므로 모든 n ≥ 5에 대하여 참 // 2^(k+1) > (k + 1)^2, so it is true for all n ≥ 5
= 도함수의 규칙 // A pattern in derivatives
T f(x) = x e^x의 첫째, 둘째, 셋째 도함수를 구해 n번째 도함수를 추측하고, 귀납법으로 증명하세요. // Find the first three derivatives of f(x) = x e^x, conjecture the nth derivative, and prove it by induction.
+ (x + 1)e^x, (x + 2)e^x, (x + 3)e^x
+ 추측: n번째 도함수는 (x + n)e^x, n = 1일 때 참 // Conjecture: the nth derivative is (x + n)e^x; true for n = 1
+ k번째가 (x + k)e^x이면 한 번 더 미분: e^x + (x + k)e^x // If the kth is (x + k)e^x, differentiate again: e^x + (x + k)e^x
+ = (x + k + 1)e^x이므로 모든 n에 대하여 참 // = (x + k + 1)e^x, so it holds for every n
= 피자 나누기 // Cutting the plane
R 어느 둘도 평행하지 않고 어느 셋도 한 점에서 만나지 않게 직선을 그어 평면을 나눕니다. 그림은 직선 3개입니다. // Lines are drawn so that no two are parallel and no three meet at one point. The picture shows 3 lines.
~ gr; -5,5,-3.4,3.8; =; !; s-4.5,-2,4.5,-1.2; s-3.5,-3,1.5,3.5; s3.8,-3,-1.8,3.5
?A 직선이 1, 2, 3, 4개일 때 나누어진 부분의 수를 구하세요. // Find the number of regions for 1, 2, 3 and 4 lines.
+ 2, 4, 7
+ 4개일 때 7 + 4 = 11 // With 4 lines: 7 + 4 = 11
?T 직선 n개일 때 {n(n + 1)|2} + 1개임을 귀납법으로 증명하세요. (k + 1)번째 직선은 부분을 k + 1개 늘립니다. // Prove by induction that n lines make {n(n + 1)|2} + 1 regions. You may use that line number k + 1 adds k + 1 regions.
+ n = 1: 1 + 1 = 2
+ n = k일 때 {k(k + 1)|2} + 1이라고 가정 // Assume {k(k + 1)|2} + 1 for n = k
+ {k(k + 1)|2} + 1 + (k + 1) = {(k + 1)(k + 2)|2} + 1
+ n = k + 1일 때의 공식이므로 모든 n에 대하여 참 // This is the formula for n = k + 1, so it is true for all n
?C (k + 1)번째 직선이 부분을 k + 1개 늘리는 까닭을 설명하세요. // Explain why line number k + 1 adds k + 1 regions.
+ 새 직선은 이미 있는 k개와 서로 다른 k개의 점에서 만남 // The new line meets the k old lines at k different points
+ 이 점들이 새 직선을 k + 1조각으로 나눔 // These points split it into k + 1 pieces
+ 조각마다 지나가는 부분을 둘로 나누므로 k + 1개 늘어남 // Each piece cuts one region in two, adding k + 1 regions
= 3센트와 5센트 우표 // 3-cent and 5-cent stamps
R 3센트와 5센트 우표만 얼마든지 있습니다. // You have as many 3-cent and 5-cent stamps as you like.
?A 8, 9, 10센트를 만드는 방법을 쓰고, 7센트를 만들 수 없음을 보이세요. // Show how to make 8, 9 and 10 cents, and show that 7 cents is impossible.
+ 8 = 3 + 5
+ 9 = 3 + 3 + 3, 10 = 5 + 5
+ 7에서 5를 한 장 쓰면 2, 안 쓰면 7이 남는데 둘 다 3의 배수가 아님 // For 7: with one 5 there is 2 left, with none there is 7; neither is a multiple of 3
?T 8센트 이상은 모두 만들 수 있음을 귀납법으로 증명하세요. // Prove by induction that every amount of 8 cents or more can be made.
+ 시작: 8, 9, 10은 만들 수 있음 // Base cases: 8, 9 and 10 can be made
+ k ≥ 10이고 8부터 k까지 모두 만들 수 있다고 가정 // Let k ≥ 10 and assume every amount from 8 to k can be made
+ k + 1 = (k − 2) + 3이고 k − 2 ≥ 8 // k + 1 = (k − 2) + 3 and k − 2 ≥ 8
+ k − 2에 3센트를 한 장 붙이면 되므로 모두 가능 // Add one 3-cent stamp to k − 2, so every amount is possible
?C 시작하는 경우를 8 하나만 확인하면 왜 부족한지 설명하세요. // Explain why checking only 8 as a base case is not enough.
+ 한 번에 3씩 건너뛰어 증명하기 때문 // The proof moves forward in steps of 3
+ 8에서 시작하면 8, 11, 14, …만 증명됨 // Starting from 8 alone proves only 8, 11, 14, …
+ 9와 10에서 시작하는 줄도 따로 필요함 // The chains starting from 9 and 10 are needed too
@ib2
= 극형식으로 바꾸기 // Polar and exponential form
A z = −√(3) + i의 절댓값과 편각을 구하고, 극형식과 오일러 형식으로 쓰세요. // Find the modulus and argument of z = −√(3) + i, and write it in polar form and in Euler form.
+ 절댓값 √(3 + 1) = 2 // Modulus √(3 + 1) = 2
+ 제2사분면이므로 편각 π − {π|6} = {5π|6} // Quadrant II, so the argument is π − {π|6} = {5π|6}
+ 2(cos {5π|6} + i sin {5π|6})
+ 2e^(5πi/6)
= 곱과 몫 // Products and quotients
A z = 6(cos {π|3} + i sin {π|3}), w = 2(cos {π|6} + i sin {π|6})일 때 zw와 {z|w}를 a + bi 꼴로 구하세요. // For z = 6(cos {π|3} + i sin {π|3}) and w = 2(cos {π|6} + i sin {π|6}), find zw and {z|w} in the form a + bi.
+ zw: 절댓값 12, 편각 {π|3} + {π|6} = {π|2} // zw: modulus 12, argument {π|3} + {π|6} = {π|2}
+ zw = 12i
+ 몫: 절댓값 3, 편각 {π|3} − {π|6} = {π|6} // Quotient: modulus 3, argument {π|3} − {π|6} = {π|6}
+ {z|w} = {3√(3)|2} + {3|2}i
= i를 곱하면 // Multiplying by i
C 복소수에 i를 곱하면 복소평면에서 어떤 일이 일어나는지 z = 3 + 2i로 설명하고, i^2 = −1을 이 뜻으로 해석하세요. // Use z = 3 + 2i to explain what multiplying by i does in the complex plane, and interpret i^2 = −1 this way.
~ gr; -4.5,5,-1.2,4.4; =; G0,0,3,2; G0,0,-2,3; p3,2,z; p-2,3,iz
+ i(3 + 2i) = −2 + 3i
+ i의 절댓값은 1, 편각은 90° // i has modulus 1 and argument 90°
+ 그래서 길이는 그대로이고 시계 반대 방향으로 90° 돎 // So lengths stay the same and everything turns 90° counterclockwise
+ i를 두 번 곱하면 180° 돌아 −1을 곱한 것과 같음 // Multiplying by i twice turns 180°, which is multiplying by −1
= 큰 거듭제곱 // A high power
A 드무아브르 정리로 (√(3) − i)^6을 구하세요. // Use De Moivre’s theorem to find (√(3) − i)^6.
+ 절댓값 2, 편각 −{π|6} // Modulus 2, argument −{π|6}
+ 2^6 (cos(−π) + i sin(−π))
+ 2^6 × (−1) = −64
= 세제곱근의 삼각형 // A triangle of cube roots
T z^3 = 8i의 세 해를 a + bi 꼴로 구하고, 복소평면에서 세 해를 이은 삼각형의 넓이를 구하세요. // Find the three solutions of z^3 = 8i in the form a + bi, and the area of the triangle they form in the complex plane.
+ 8i는 절댓값 8, 편각 {π|2} + 2πk // 8i has modulus 8 and argument {π|2} + 2πk
+ z의 절댓값 2, 편각 {π|6}, {5π|6}, {3π|2} // z has modulus 2 and arguments {π|6}, {5π|6}, {3π|2}
+ √(3) + i, −√(3) + i, −2i
+ 밑변 2√(3), 높이 1 + 2 = 3 // Base 2√(3), height 1 + 2 = 3
+ 넓이 {1|2} × 2√(3) × 3 = 3√(3) // Area {1|2} × 2√(3) × 3 = 3√(3)
= 1의 n제곱근의 합 // The sum of the roots of unity
C 1의 5제곱근을 모두 더하면 0이 되는 까닭을, 복소평면의 그림과 등비급수의 두 가지 방법으로 설명하세요. // Explain in two ways, with the picture and with a geometric series, why the five fifth roots of 1 add to 0.
~ gr; -1.9,1.9,-1.35,1.35; =; O0,0,1,1; s0,0,1,0; s0,0,0.309,0.951; s0,0,-0.809,0.588; s0,0,-0.809,-0.588; s0,0,0.309,-0.951; p1,0; p0.309,0.951; p-0.809,0.588; p-0.809,-0.588; p0.309,-0.951
+ 다섯 개의 길이가 같고 72°씩 떨어져 있음 // The five arrows have equal length and are 72° apart
+ 모두 72° 돌려도 같은 다섯 개이므로 합도 그대로: 돌려도 변하지 않는 것은 0뿐 // Turning by 72° gives the same five, so the sum is unchanged; only 0 is unchanged by a turn
+ ω = e^(2πi/5)이면 1 + ω + ω^2 + ω^3 + ω^4 = {1 − ω^5|1 − ω} // With ω = e^(2πi/5): 1 + ω + ω^2 + ω^3 + ω^4 = {1 − ω^5|1 − ω}
+ ω^5 = 1이므로 분자가 0 // ω^5 = 1, so the numerator is 0
= 세배각 공식 // The triple-angle formula
A 드무아브르 정리를 써서 cos 3θ = 4 cos^3 θ − 3 cos θ를 보이세요. // Use De Moivre’s theorem to show that cos 3θ = 4 cos^3 θ − 3 cos θ.
+ cos 3θ + i sin 3θ = (cos θ + i sin θ)^3
+ 실수부: cos^3 θ − 3 cos θ sin^2 θ // Real part: cos^3 θ − 3 cos θ sin^2 θ
+ sin^2 θ = 1 − cos^2 θ를 넣음 // Substitute sin^2 θ = 1 − cos^2 θ
+ cos^3 θ − 3 cos θ + 3 cos^3 θ = 4 cos^3 θ − 3 cos θ
= 복소평면의 자취 // A locus in the complex plane
T ∣z − 4∣ = ∣z − 2i∣를 만족하는 점 z = x + yi의 자취를 구하고, 그 가운데 ∣z∣의 가장 작은 값을 구하세요. // Find the locus of points z = x + yi with ∣z − 4∣ = ∣z − 2i∣, and the smallest value of ∣z∣ on it.
+ 4와 2i에서 같은 거리에 있는 점: 두 점의 수직이등분선 // Points equally far from 4 and 2i: a perpendicular bisector
+ (x − 4)^2 + y^2 = x^2 + (y − 2)^2
+ −8x + 16 = −4y + 4, y = 2x − 3
+ 원점에서 직선까지의 거리 {3|√(2^2 + 1)} = {3|√(5)} ≈ 1.34 // Distance from the origin to the line: {3|√(2^2 + 1)} = {3|√(5)} ≈ 1.34
= 두 파동 더하기 // Adding two waves
R 두 스피커의 소리가 6 sin t와 6 sin(t + {π|3})입니다. 이는 6e^(it)과 6e^(i(t + π/3))의 허수부입니다. // Two speakers produce 6 sin t and 6 sin(t + {π|3}), the imaginary parts of 6e^(it) and 6e^(i(t + π/3)).
?A 1 + e^(πi/3)을 a + bi 꼴과 오일러 형식으로 쓰세요. // Write 1 + e^(πi/3) in the form a + bi and in Euler form.
+ 1 + {1|2} + {√(3)|2}i = {3|2} + {√(3)|2}i
+ 절댓값 √({9|4} + {3|4}) = √(3) // Modulus √({9|4} + {3|4}) = √(3)
+ 편각 {π|6}이므로 √(3)e^(πi/6) // Argument {π|6}, so √(3)e^(πi/6)
?T 두 소리의 합을 R sin(t + α) 꼴로 쓰고 진폭을 소수로 구하세요. // Write the sum of the sounds as R sin(t + α) and give the amplitude as a decimal.
+ 합은 6e^(it)(1 + e^(πi/3))의 허수부 // The sum is the imaginary part of 6e^(it)(1 + e^(πi/3))
+ = 6√(3)e^(i(t + π/6))의 허수부 // = the imaginary part of 6√(3)e^(i(t + π/6))
+ 6√(3) sin(t + {π|6}), 진폭 약 10.4 // 6√(3) sin(t + {π|6}), amplitude about 10.4
?C 합의 진폭이 6 + 6 = 12가 아닌 까닭을 화살표로 설명하고, 소리가 완전히 지워지려면 어떻게 해야 하는지 말하세요. // Use arrows to explain why the amplitude is not 6 + 6 = 12, and say when the sounds would cancel completely.
+ 두 화살표가 60° 벌어져 있어 이어 붙이면 꺾임 // The two arrows are 60° apart, so joined end to end they bend
+ 방향이 같을 때만 길이가 그대로 더해져 12가 됨 // Lengths add to 12 only when the directions agree
+ 180°(π) 어긋나면 반대 방향이라 합이 0 // If they differ by 180° (π) they point opposite ways and the sum is 0
= 게임 캐릭터 돌리기 // Turning a game character
R 게임 화면을 복소평면으로 봅니다. 깃발의 세 점은 2, 4, 4 + i입니다. // A game screen is treated as the complex plane. A flag has corners 2, 4 and 4 + i.
~ gr; -2.5,6,-1,5.2; =; s2,0,4,0,4,1,2,0; x2; x4; y1; y2; y4
?A 깃발을 원점을 중심으로 시계 반대 방향으로 90° 돌린 세 점을 구하세요. // Rotate the flag 90° counterclockwise about the origin and give its three corners.
+ i를 곱함 // Multiply by i
+ 2i, 4i
+ i(4 + i) = −1 + 4i
?T 점 4 + 3i를 원점이 아니라 1 + i를 중심으로 90° 돌린 점을 구하세요. // Rotate the point 4 + 3i by 90° about 1 + i instead of the origin.
+ 중심을 뺌: 4 + 3i − (1 + i) = 3 + 2i // Subtract the centre: 4 + 3i − (1 + i) = 3 + 2i
+ 돌림: i(3 + 2i) = −2 + 3i // Rotate: i(3 + 2i) = −2 + 3i
+ 중심을 더함: −2 + 3i + (1 + i) = −1 + 4i // Add the centre back: −2 + 3i + (1 + i) = −1 + 4i
?C 매번 {1 + i|2}를 곱하면 캐릭터가 어떻게 움직이는지, 8번 곱한 뒤의 위치로 설명하세요. // A character’s position is multiplied by {1 + i|2} each time. Describe its motion, using its position after 8 multiplications.
+ 절댓값 {√(2)|2}, 편각 45° // Modulus {√(2)|2}, argument 45°
+ 한 번에 45°씩 돌면서 원점에 약 0.71배로 가까워지는 소용돌이 // Each time it turns 45° and moves to about 0.71 of the distance: a spiral towards the origin
+ 8번이면 한 바퀴 돌아 같은 방향, 거리는 {1|16} // After 8 it has made one full turn: same direction, {1|16} of the distance
@ib3
= 두 점을 지나는 직선 // A line through two points
A 점 A(1, −2, 3)과 B(4, 0, −1)을 지나는 직선의 벡터방정식을 구하고, C(7, 2, −5)가 직선 위에 있는지 확인하세요. // Find a vector equation of the line through A(1, −2, 3) and B(4, 0, −1), and check whether C(7, 2, −5) lies on it.
+ 방향 AB = (3, 2, −4) // Direction AB = (3, 2, −4)
+ r = (1, −2, 3) + t(3, 2, −4)
+ 1 + 3t = 7에서 t = 2 // 1 + 3t = 7 gives t = 2
+ −2 + 4 = 2, 3 − 8 = −5도 맞으므로 직선 위에 있음 // −2 + 4 = 2 and 3 − 8 = −5 also agree, so C is on the line
= 두 직선의 교점과 각 // Where two lines meet
A 직선 r = (1, 0, 2) + s(2, 1, −1)과 r = (3, 3, −1) + t(2, −1, 1)의 교점과 두 직선이 이루는 예각을 구하세요. // Find where the lines r = (1, 0, 2) + s(2, 1, −1) and r = (3, 3, −1) + t(2, −1, 1) meet, and the acute angle between them.
+ 1 + 2s = 3 + 2t, s = 3 − t
+ s = 2, t = 1이고 z도 2 − 2 = 0, −1 + 1 = 0으로 같음 // s = 2, t = 1, and the z-values agree: 2 − 2 = 0, −1 + 1 = 0
+ 교점 (5, 2, 0) // They meet at (5, 2, 0)
+ cos θ = {4 − 1 − 1|√(6) × √(6)} = {1|3}, θ ≈ 70.5°
= 꼬인 위치 // Skew lines
C 평면에서는 만나지 않는 두 직선은 평행합니다. 공간에서는 왜 그렇지 않은지 상자의 모서리로 설명하고, 방정식으로 꼬인 위치임을 확인하는 방법을 쓰세요. // In a plane, lines that never meet are parallel. Use the edges of a box to explain why this is not so in space, and say how to check that lines are skew from their equations.
~ gr; -1,8,-0.6,4.8; =; !; s0,0,5,0,5,3,0,3,0,0; s0,3,1.8,4.2,6.8,4.2,5,3; s5,0,6.8,1.2,6.8,4.2; d0,0,1.8,1.2,6.8,1.2; d1.8,1.2,1.8,4.2; G0,0,5,0; G6.8,1.2,6.8,4.2
+ 앞면 아래의 가로 모서리와 오른쪽 면 뒤의 세로 모서리는 만나지도 평행하지도 않음 // The front bottom edge and the back right vertical edge neither meet nor are parallel
+ 한 평면에 함께 놓이지 않기 때문 // They do not lie in one plane
+ 확인 1: 방향벡터가 서로의 상수배가 아님 // Check 1: the directions are not multiples of each other
+ 확인 2: 두 식을 같게 놓은 연립방정식의 해가 없음 // Check 2: setting the equations equal gives no solution
= 세 점을 지나는 평면 // A plane through three points
A A(1, 0, 0), B(0, 2, 0), C(0, 0, 3)을 지나는 평면의 방정식과 삼각형 ABC의 넓이를 벡터곱으로 구하세요. // Use the cross product to find the plane through A(1, 0, 0), B(0, 2, 0), C(0, 0, 3) and the area of triangle ABC.
+ AB = (−1, 2, 0), AC = (−1, 0, 3)
+ AB × AC = (6, 3, 2)
+ A를 넣으면 6x + 3y + 2z = 6 // Using A: 6x + 3y + 2z = 6
+ 넓이 {1|2}√(36 + 9 + 4) = {7|2} // Area {1|2}√(36 + 9 + 4) = {7|2}
= 점과 평면 // A point and its mirror image
T 점 P(5, −1, 5)에서 평면 2x − y + 2z = 3에 내린 수선의 발과 거리를 구하고, 평면을 거울로 볼 때 P가 비친 점을 구하세요. // Find the foot of the perpendicular from P(5, −1, 5) to the plane 2x − y + 2z = 3 and the distance. If the plane is a mirror, where is the image of P?
+ 수선: (5 + 2t, −1 − t, 5 + 2t) // Perpendicular line: (5 + 2t, −1 − t, 5 + 2t)
+ 2(5 + 2t) − (−1 − t) + 2(5 + 2t) = 3에서 21 + 9t = 3, t = −2 // 2(5 + 2t) − (−1 − t) + 2(5 + 2t) = 3 gives 21 + 9t = 3, t = −2
+ 수선의 발 (1, 1, 1) // Foot (1, 1, 1)
+ 거리 2 × √(4 + 1 + 4) = 6 // Distance 2 × √(4 + 1 + 4) = 6
+ t = −4: 비친 점 (−3, 3, −3) // t = −4: the image is (−3, 3, −3)
= 내적과 벡터곱 // Dot product or cross product?
C 내적과 벡터곱은 결과가 무엇인지, 0이 되는 때가 언제인지, 각각 무엇을 구할 때 쓰는지 비교해 설명하세요. // Compare the dot and cross products: what kind of result each gives, when each is zero, and what each is used for.
+ 내적은 수, 벡터곱은 두 벡터에 수직인 벡터 // The dot product is a number; the cross product is a vector perpendicular to both
+ 내적이 0이면 수직, 벡터곱이 0벡터이면 평행 // Zero dot product: perpendicular; zero cross product: parallel
+ 내적은 각을, 벡터곱은 넓이와 평면의 법선을 구할 때 씀 // Use the dot product for angles, the cross product for areas and normals
+ a · b = b · a이지만 a × b = −(b × a) // a · b = b · a, but a × b = −(b × a)
= 직선과 평면 // A line and a plane
A 직선 r = (1, 2, 0) + t(1, 1, 2)와 평면 2x + y + z = 14의 교점과 이루는 각을 구하세요. // Find where the line r = (1, 2, 0) + t(1, 1, 2) meets the plane 2x + y + z = 14, and the angle between them.
+ 2(1 + t) + (2 + t) + 2t = 14, 4 + 5t = 14
+ t = 2: (3, 4, 4)
+ sin θ = {2 + 1 + 2|√(6) × √(6)} = {5|6}
+ θ ≈ 56.4°
= 두 직선 사이의 거리 // The gap between two lines
T 직선 r = s(1, 1, 0)과 r = (4, 1, 3) + t(0, 1, 1)이 만나지 않음을 보이고, 두 직선 사이의 가장 짧은 거리를 구하세요. // Show that the lines r = s(1, 1, 0) and r = (4, 1, 3) + t(0, 1, 1) do not meet, and find the shortest distance between them.
+ x에서 s = 4, y에서 4 = 1 + t이므로 t = 3 // From x, s = 4; from y, 4 = 1 + t, so t = 3
+ z는 0과 6으로 달라 만나지 않음 // The z-values are 0 and 6, so they do not meet
+ 두 방향에 수직: (1, 1, 0) × (0, 1, 1) = (1, −1, 1) // Perpendicular to both: (1, 1, 0) × (0, 1, 1) = (1, −1, 1)
+ 거리 {∣(4, 1, 3) · (1, −1, 1)∣|√(3)} = {6|√(3)} → 2√(3) // Distance {∣(4, 1, 3) · (1, −1, 1)∣|√(3)} = {6|√(3)} → 2√(3)
= 두 드론 // Two drones
R t초 뒤 드론 A는 (10, 20, 30) + t(3, 4, 0), 드론 B는 (40, −20, 30) + t(−3, 12, 0)에 있습니다. 단위는 m입니다. // After t seconds drone A is at (10, 20, 30) + t(3, 4, 0) and drone B is at (40, −20, 30) + t(−3, 12, 0), in metres.
?A 두 드론의 속력과 t = 0일 때 두 드론 사이의 거리를 구하세요. // Find the speed of each drone and the distance between them at t = 0.
+ A: √(9 + 16) = 5 m/s
+ B: √(9 + 144) ≈ 12.4 m/s
+ (30, −40, 0)이므로 50 m // (30, −40, 0), so 50 m
?T 두 드론이 부딪치는지 판단하고, B가 같은 길을 2초 늦게 출발하면 어떻게 되는지 구하세요. // Decide whether the drones collide. What happens if B flies the same path but starts 2 seconds later?
+ 10 + 3t = 40 − 3t에서 t = 5, 20 + 4t = −20 + 12t에서도 t = 5 // 10 + 3t = 40 − 3t gives t = 5, and 20 + 4t = −20 + 12t also gives t = 5
+ 5초 뒤 (25, 40, 30)에서 부딪침 // They collide after 5 s at (25, 40, 30)
+ 늦게 출발: 10 + 3t = 40 − 3(t − 2)에서 t = 6 // Starting late: 10 + 3t = 40 − 3(t − 2) gives t = 6
+ 20 + 4t = −20 + 12(t − 2)에서 t = 8로 서로 달라 부딪치지 않음 // 20 + 4t = −20 + 12(t − 2) gives t = 8; the times differ, so no collision
?C “두 길이 만나면 부딪친다”는 말이 왜 틀린지, 매개변수를 쓰는 방법과 함께 설명하세요. // Explain why “if the paths cross, they collide” is wrong, and how the parameters should be used.
+ 길이 만나는 점을 서로 다른 때에 지날 수 있음 // They may pass the crossing point at different times
+ 길의 교점을 구할 때는 s와 t를 따로 씀 // To find where paths cross, use different parameters s and t
+ 부딪치는지 볼 때는 같은 시각 t를 씀 // To test for a collision, use the same time t for both
= 태양광 지붕 // A solar roof
R 지붕의 한 면은 A(0, 0, 3), B(6, 0, 3), C(6, 4, 6)을 지나는 직사각형입니다. 단위는 m이고 z는 높이입니다. // One side of a roof is a rectangle with corners A(0, 0, 3), B(6, 0, 3) and C(6, 4, 6), in metres, with z the height.
?A 지붕 면의 넓이와 평면의 방정식을 구하세요. // Find the area of the roof and the equation of its plane.
+ AB = (6, 0, 0), BC = (0, 4, 3), 길이 6과 5 // AB = (6, 0, 0) and BC = (0, 4, 3), with lengths 6 and 5
+ 넓이 6 × 5 = 30 m² // Area 6 × 5 = 30 m²
+ 법선 (0, −3, 4), −3y + 4z = 12 // Normal (0, −3, 4), −3y + 4z = 12
?T 지붕이 땅과 이루는 각을 구하고, 햇빛의 방향이 (0, 1, −1)일 때 햇빛과 지붕의 법선이 이루는 예각을 구하세요. // Find the angle between the roof and the ground. If sunlight travels in the direction (0, 1, −1), find the acute angle between it and the normal of the roof.
+ 땅의 법선 (0, 0, 1): cos θ = {4|5}, θ ≈ 36.9° // Ground normal (0, 0, 1): cos θ = {4|5}, θ ≈ 36.9°
+ (0, 1, −1) · (0, −3, 4) = −7
+ cos φ = {7|5√(2)} ≈ 0.990
+ φ ≈ 8.1°
?C 햇빛이 지붕의 법선과 평행할 때 전기를 가장 많이 만드는 까닭을 설명하세요. // Explain why the most power is made when sunlight is parallel to the normal of the roof.
+ 법선과 평행하면 햇빛이 지붕에 똑바로(90°) 닿음 // Parallel to the normal means the light hits the roof head-on, at 90°
+ 비스듬하면 같은 햇빛이 더 넓은 곳에 퍼짐 // At a slant the same light is spread over a larger area
+ 1 m²가 받는 양은 cos φ에 비례하고 φ = 0일 때 최대 // The power per m² is proportional to cos φ, which is greatest at φ = 0
@ib4
= 전체 확률과 베이즈 // Total probability and Bayes
A 공장의 기계 A는 제품의 60%를 만들고 그중 2%가 불량, B는 40%를 만들고 그중 5%가 불량입니다. 불량률을 구하고, 불량품 하나가 B에서 나왔을 확률을 구하세요. // Machine A makes 60% of the products and 2% of them are defective; B makes 40% and 5% are defective. Find the overall defect rate, and the probability that a defective item came from B.
~ tr; 0.6; 0.4; 0.02; 0.98; 0.05; 0.95
+ 0.6 × 0.02 = 0.012, 0.4 × 0.05 = 0.02
+ 불량률 0.012 + 0.02 = 0.032 // Defect rate 0.012 + 0.02 = 0.032
+ {0.02|0.032} = 0.625
= 상수 구하기 // Finding the constant
A f(x) = kx(4 − x) (0 ≤ x ≤ 4)가 확률밀도함수일 때 k와 P(X ≤ 1)을 구하세요. // f(x) = kx(4 − x) for 0 ≤ x ≤ 4 is a probability density function. Find k and P(X ≤ 1).
+ ∫[0, 4] (4x − x^2) dx = 32 − {64|3} = {32|3}
+ k = {3|32}
+ {3|32} ∫[0, 1] (4x − x^2) dx = {3|32} × {5|3}
+ P(X ≤ 1) = {5|32}
= 밀도는 확률이 아니다 // Density is not probability
C f(x) = 2 (0 ≤ x ≤ 0.5)는 밀도함수입니다. 함숫값이 1보다 큰데도 괜찮은 까닭과, P(X = 0.3) = 0인 까닭을 설명하세요. // f(x) = 2 for 0 ≤ x ≤ 0.5 is a density. Explain why a value greater than 1 is allowed, and why P(X = 0.3) = 0.
~ gr; -0.12,0.7,-0.4,2.6; b0,0,0.5,2; x0.5; y1; y2
+ 확률은 높이가 아니라 넓이 // Probability is area, not height
+ 전체 넓이 2 × 0.5 = 1 // The total area is 2 × 0.5 = 1
+ x = 0.3에서는 폭이 0인 선분이라 넓이가 0 // At x = 0.3 there is only a line of width 0, so the area is 0
+ 확률은 0.29 ≤ X ≤ 0.31과 같은 구간에만 생김 // Only intervals such as 0.29 ≤ X ≤ 0.31 have positive probability
= 평균, 분산, 중앙값, 최빈값 // Mean, variance, median and mode
A f(x) = {x|8} (0 ≤ x ≤ 4)의 평균, 분산, 중앙값, 최빈값을 구하세요. // For f(x) = {x|8}, 0 ≤ x ≤ 4, find the mean, variance, median and mode.
+ 평균 ∫[0, 4] {x^2|8} dx = {64|24} = {8|3} // Mean ∫[0, 4] {x^2|8} dx = {64|24} = {8|3}
+ E(X^2) = ∫[0, 4] {x^3|8} dx = 8
+ 분산 8 − {64|9} = {8|9} // Variance 8 − {64|9} = {8|9}
+ 중앙값 {m^2|16} = {1|2}, m = √(8) ≈ 2.83 // Median {m^2|16} = {1|2}, m = √(8) ≈ 2.83
+ 최빈값은 f가 가장 큰 x = 4 // The mode is x = 4, where f is greatest
= 세 공급처 // Three suppliers
T 빵집은 달걀을 세 농장에서 50%, 30%, 20%씩 사고, 깨진 달걀의 비율은 1%, 4%, 10%입니다. 깨진 달걀 하나가 셋째 농장의 것일 확률을 구하고, 이 농장과 거래를 끊고 첫째 농장의 것을 그만큼 더 사면 깨지는 비율이 어떻게 되는지 구하세요. // A bakery buys 50%, 30% and 20% of its eggs from three farms, with 1%, 4% and 10% broken. Find the probability that a broken egg came from the third farm. How does the overall rate change if the first farm replaces the third?
+ 0.005 + 0.012 + 0.02 = 0.037
+ {0.02|0.037} ≈ 0.541
+ 20%만 파는 농장이 깨진 달걀의 절반 넘게 차지함 // A farm supplying only 20% causes over half the broken eggs
+ 바꾸면 0.7 × 0.01 + 0.3 × 0.04 = 0.019로 약 절반이 됨 // After the change: 0.7 × 0.01 + 0.3 × 0.04 = 0.019, about half as much
= 양성이면 병일까 // Does a positive test mean illness?
C 병에 걸린 사람은 1%이고, 검사는 환자의 90%를 양성, 건강한 사람의 5%를 양성으로 판정합니다. 10000명으로 바꾸어, 양성인 사람이 병에 걸렸을 확률이 90%가 아닌 까닭을 설명하세요. // 1% of people have a disease. A test is positive for 90% of the sick and 5% of the healthy. Use 10 000 people to explain why a person who tests positive does not have a 90% chance of being sick.
+ 환자 100명 중 양성 90명 // Of 100 sick people, 90 test positive
+ 건강한 9900명 중 양성 9900 × 0.05 = 495명 // Of 9900 healthy people, 9900 × 0.05 = 495 test positive
+ {90|90 + 495} ≈ 0.154
+ 건강한 사람이 훨씬 많아 5%라도 수가 큼; 90%는 거꾸로 된 조건부확률 // Healthy people are so many that even 5% is a large number; 90% is the reverse conditional probability
= 나누어 정한 밀도함수 // A piecewise density
A 밀도함수가 0 ≤ x ≤ 1에서 f(x) = x, 1 < x ≤ 2에서 f(x) = 2 − x입니다. 넓이가 1임을 확인하고 P(X > 1.5)와 P(0.5 ≤ X ≤ 1.5)를 구하세요. // A density is f(x) = x for 0 ≤ x ≤ 1 and f(x) = 2 − x for 1 < x ≤ 2. Check the total area, and find P(X > 1.5) and P(0.5 ≤ X ≤ 1.5).
~ gr; -0.4,2.5,-0.25,1.25; s0,0,1,1,2,0; x1; x2; y1
+ 삼각형의 넓이 {1|2} × 2 × 1 = 1 // Triangle area {1|2} × 2 × 1 = 1
+ P(X > 1.5) = {1|2} × 0.5 × 0.5 = 0.125
+ 대칭이므로 1 − 2 × 0.125 = 0.75 // By symmetry, 1 − 2 × 0.125 = 0.75
= 평균에서 거꾸로 // Working back from the mean
T f(x) = a + bx (0 ≤ x ≤ 2)는 밀도함수이고 평균은 {7|6}입니다. a, b와 중앙값을 구하세요. // f(x) = a + bx for 0 ≤ x ≤ 2 is a density with mean {7|6}. Find a, b and the median.
+ 넓이: 2a + 2b = 1 // Area: 2a + 2b = 1
+ 평균: 2a + {8|3}b = {7|6} // Mean: 2a + {8|3}b = {7|6}
+ 두 식을 빼면 {2|3}b = {1|6}, b = {1|4}, a = {1|4} // Subtract: {2|3}b = {1|6}, so b = {1|4} and a = {1|4}
+ {m|4} + {m^2|8} = {1|2}, m^2 + 2m − 4 = 0
+ m = −1 + √(5) ≈ 1.24
= 비와 지각 // Rain and being late
R 비가 올 확률은 0.3입니다. 비가 오면 버스가 0.4의 확률로, 비가 오지 않으면 0.1의 확률로 늦습니다. // It rains with probability 0.3. A bus is late with probability 0.4 when it rains and 0.1 when it does not.
~ tr; 0.3; 0.7; 0.4; 0.6; 0.1; 0.9
?A 버스가 늦을 확률을 구하세요. // Find the probability that the bus is late.
+ 0.3 × 0.4 + 0.7 × 0.1
+ 0.12 + 0.07 = 0.19
?T 버스가 늦었을 때와 늦지 않았을 때, 비가 왔을 확률을 각각 구해 0.3과 비교하세요. // Find the probability that it rained, given that the bus was late, and given that it was not. Compare each with 0.3.
+ 늦음: {0.12|0.19} ≈ 0.632 // Late: {0.12|0.19} ≈ 0.632
+ 늦지 않음: {0.18|0.81} ≈ 0.222 // Not late: {0.18|0.81} ≈ 0.222
+ 늦었으면 0.3에서 올라가고 늦지 않았으면 내려감 // It rises from 0.3 if the bus was late and falls if it was not
?C 베이즈 정리를 “새 정보로 생각을 고치는 방법”이라고 부르는 까닭을 이 결과로 설명하세요. // Use these results to explain why Bayes’ theorem is called “a way to update beliefs with new information”.
+ 처음의 생각은 0.3 // The first belief is 0.3
+ 버스가 늦었다는 소식을 들으면 0.632로 고침 // Hearing that the bus was late changes it to 0.632
+ 비 올 때 늦는 일이 네 배 흔하므로 늦은 버스는 비의 증거가 됨 // A late bus is four times as likely in rain, so it counts as evidence for rain
= 고객센터의 기다림 // Waiting on hold
R 전화를 기다리는 시간 T(분)의 밀도함수는 f(t) = {10 − t|50} (0 ≤ t ≤ 10)입니다. // The waiting time T (minutes) on a help line has density f(t) = {10 − t|50}, 0 ≤ t ≤ 10.
~ gr; -1.5,12,-0.05,0.25; J0,10|P-0.02,0.2; x5; x10; y0.2
?A 전체 넓이가 1임을 확인하고, 5분 넘게 기다릴 확률을 구하세요. // Check that the total area is 1, and find the probability of waiting more than 5 minutes.
+ {1|2} × 10 × 0.2 = 1
+ f(5) = 0.1
+ {1|2} × 5 × 0.1 = 0.25
?T 기다리는 시간의 중앙값과 평균을 구하세요. // Find the median and the mean waiting time.
+ m분 넘게 기다릴 확률 {(10 − m)^2|100} = {1|2} // P(T > m) = {(10 − m)^2|100} = {1|2}
+ m = 10 − √(50) ≈ 2.93분 // m = 10 − √(50) ≈ 2.93 minutes
+ ∫[0, 10] {10t − t^2|50} dt = {1|50}(500 − {1000|3})
+ 평균 {10|3} ≈ 3.33분 // Mean {10|3} ≈ 3.33 minutes
?C 평균이 중앙값보다 큰 까닭을 그래프로 설명하고, 회사가 “절반의 고객은 3분 안에 연결됩니다”라고 광고해도 되는지 판단하세요. // Use the graph to explain why the mean is greater than the median. May the company advertise “half of our callers are connected within 3 minutes”?
+ 짧은 시간이 많고 오른쪽으로 긴 꼬리가 있음 // Short waits are common and there is a long tail to the right
+ 몇 번의 긴 기다림이 평균을 오른쪽으로 끌어당김 // A few long waits pull the mean to the right
+ 중앙값 2.93분은 3분보다 짧으므로 사실임 // The median, 2.93 minutes, is below 3, so the claim is true
@ib5
= 적분인자 // Using an integrating factor
A y′ + {y|x} = 3x, y(1) = 3 (x > 0)을 적분인자로 푸세요. // Solve y′ + {y|x} = 3x, y(1) = 3, for x > 0 with an integrating factor.
+ 적분인자 e^(ln x) = x // Integrating factor e^(ln x) = x
+ (xy)′ = 3x^2
+ xy = x^3 + C, y(1) = 3에서 C = 2 // xy = x^3 + C, and y(1) = 3 gives C = 2
+ y = x^2 + {2|x}
= 동차형 // A homogeneous equation
A y′ = {x + y|x}, y(1) = 2 (x > 0)를 y = vx로 놓고 푸세요. // Solve y′ = {x + y|x}, y(1) = 2, for x > 0 using y = vx.
+ y′ = v + xv′, 오른쪽은 1 + v // y′ = v + xv′ and the right side is 1 + v
+ v′ = {1|x}, v = ln x + C
+ v(1) = 2에서 C = 2 // v(1) = 2 gives C = 2
+ y = x(ln x + 2)
= 방법 고르기 // Choosing the method
C 다음을 푸는 방법을 각각 고르고 까닭을 쓰세요.  ① y′ = xy  ② y′ + y = x  ③ y′ = {x^2 + y^2|xy} // Choose a method for each and give a reason.  ① y′ = xy  ② y′ + y = x  ③ y′ = {x^2 + y^2|xy}
+ ① 변수분리: x와 y를 양쪽으로 나눌 수 있음 // ① Separate variables: x and y can go on different sides
+ ② 적분인자 e^x: y′ + P(x)y = Q(x) 꼴 // ② Integrating factor e^x: it has the form y′ + P(x)y = Q(x)
+ ③ y = vx: 분자와 분모가 모두 이차라 {y|x}만의 식이 됨 // ③ y = vx: top and bottom both have degree 2, so it depends only on {y|x}
+ ③ {x^2 + y^2|xy} = {1|v} + v
= 삼각함수가 있는 일차방정식 // A linear equation with tan x
A y′ + y tan x = cos x, y(0) = 2 (0 ≤ x < {π|2})를 푸세요. // Solve y′ + y tan x = cos x, y(0) = 2, for 0 ≤ x < {π|2}.
+ ∫tan x dx = −ln(cos x)
+ 적분인자 {1|cos x} // Integrating factor {1|cos x}
+ ({y|cos x})′ = 1, {y|cos x} = x + C
+ y(0) = 2에서 C = 2, y = (x + 2)cos x // y(0) = 2 gives C = 2, so y = (x + 2)cos x
= 끝까지 풀기 // Solving a homogeneous equation fully
T y′ = {x^2 + y^2|xy}, y(1) = 2 (x > 0)를 풀고, x = e일 때 값을 구하세요. 구한 해가 미분방정식을 만족하는지 확인하세요. // Solve y′ = {x^2 + y^2|xy}, y(1) = 2, for x > 0 and find y when x = e. Verify that your solution satisfies the equation.
+ v + xv′ = {1|v} + v, v v′ = {1|x}
+ {v^2|2} = ln x + C, v(1) = 2에서 C = 2 // {v^2|2} = ln x + C, and v(1) = 2 gives C = 2
+ y = x√(2 ln x + 4), y(e) = e√(6)
+ y^2 = x^2(2 ln x + 4)를 미분: 2yy′ = 2x(2 ln x + 4) + 2x // Differentiate y^2 = x^2(2 ln x + 4): 2yy′ = 2x(2 ln x + 4) + 2x
+ yy′ = {y^2|x} + x이므로 y′ = {y^2 + x^2|xy} // yy′ = {y^2|x} + x, so y′ = {y^2 + x^2|xy}
= 적분인자의 비밀 // Why the integrating factor works
C y′ + P(x)y = Q(x)에 e^(∫P dx)을 곱하면 왜 바로 적분할 수 있는지, 곱의 미분법으로 설명하세요. // Use the product rule to explain why multiplying y′ + P(x)y = Q(x) by e^(∫P dx) makes it possible to integrate.
+ I = e^(∫P dx)이면 I′ = P × I // If I = e^(∫P dx), then I′ = P × I
+ 왼쪽은 I y′ + I P y = I y′ + I′ y // The left side becomes I y′ + I P y = I y′ + I′ y
+ 곱의 미분법으로 (I y)′ // By the product rule this is (I y)′
+ (I y)′ = I Q이므로 양변을 적분하면 됨 // So (I y)′ = I Q, and we integrate both sides
= 오일러 방법과 비교 // Euler’s method against the exact answer
A y′ = x + y, y(0) = 1을 간격 0.5의 오일러 방법으로 풀어 y(1)을 어림하고, 정확한 해 y = 2e^x − x − 1과 비교하세요. // Use Euler’s method with step 0.5 to estimate y(1) for y′ = x + y, y(0) = 1, and compare with the exact solution y = 2e^x − x − 1.
+ y(0.5) ≈ 1 + 0.5 × (0 + 1) = 1.5
+ y(1) ≈ 1.5 + 0.5 × (0.5 + 1.5) = 2.5
+ 정확한 값 2e − 2 ≈ 3.44 // Exact value 2e − 2 ≈ 3.44
+ 아래로 볼록해 접선이 곡선 아래에 있으므로 작게 나옴 // The curve is concave up, so tangent steps stay below it and the estimate is low
= 모두 한 직선으로 // All solutions approach one line
T y′ + 2y = 4x의 일반해를 구하고, 처음 값과 상관없이 모든 해가 가까워지는 직선을 찾으세요. y(0) = 3인 해도 구하세요. // Find the general solution of y′ + 2y = 4x and the line that every solution approaches, whatever its starting value. Also find the solution with y(0) = 3.
+ (e^(2x) y)′ = 4x e^(2x)
+ e^(2x) y = 2x e^(2x) − e^(2x) + C
+ y = 2x − 1 + C e^(−2x)
+ x → ∞이면 C e^(−2x) → 0이므로 직선 y = 2x − 1 // As x → ∞, C e^(−2x) → 0, so the line is y = 2x − 1
+ y(0) = −1 + C = 3, y = 2x − 1 + 4e^(−2x)
= 전류가 흐르기 시작할 때 // Switching on a circuit
R 스위치를 켜면 전류 I(A)는 2I′ + 10I = 20, I(0) = 0을 따릅니다. t는 초입니다. // After a switch is closed, the current I (A) satisfies 2I′ + 10I = 20 with I(0) = 0, t in seconds.
~ gr; -0.15,1.4,-0.3,2.5; J0,1.3|E0.0067379,2,-2; d0,2,1.38,2; x0.5; x1; y2
?A 미분방정식을 풀어 I(t)를 구하세요. // Solve the equation to find I(t).
+ I′ + 5I = 10, 적분인자 e^(5t) // I′ + 5I = 10, integrating factor e^(5t)
+ e^(5t) I = 2e^(5t) + C, C = −2
+ I = 2(1 − e^(−5t))
?T 전류가 마지막 값의 90%가 되는 때를 구하고, 99%가 되는 때는 그 몇 배인지 구하세요. // Find when the current reaches 90% of its final value. How many times as long does 99% take?
+ 마지막 값 2 A // Final value 2 A
+ e^(−5t) = 0.1, t = {ln 10|5} ≈ 0.461초 // e^(−5t) = 0.1, t = {ln 10|5} ≈ 0.461 s
+ e^(−5t) = 0.01, t = {ln 100|5} ≈ 0.921초 // e^(−5t) = 0.01, t = {ln 100|5} ≈ 0.921 s
+ 정확히 2배 // Exactly twice as long
?C 방정식을 풀지 않고도 마지막 전류를 알 수 있는 까닭을 설명하세요. // Explain how to find the final current without solving the equation.
+ 오래 지나면 전류가 거의 변하지 않아 I′ = 0 // After a long time the current hardly changes, so I′ = 0
+ 10I = 20, I = 2
+ 2보다 작으면 I′ > 0, 크면 I′ < 0이라 늘 2로 다가감 // Below 2, I′ > 0; above 2, I′ < 0; so it always moves towards 2
= 저축이 자라는 속도 // Savings that keep growing
R 은지는 1000달러로 시작해 해마다 2000달러를 고르게 계속 넣고, 돈은 연속으로 5%의 이자를 받습니다. A′ = 0.05A + 2000, A(0) = 1000입니다. // Eunji starts with $1000 and pays in $2000 a year at a steady rate, earning 5% interest continuously: A′ = 0.05A + 2000, A(0) = 1000.
?A 처음에 돈이 늘어나는 속도와 A(t)를 구하세요. // Find the initial rate of growth and A(t).
+ A′(0) = 0.05 × 1000 + 2000 = 2050달러/년 // A′(0) = 0.05 × 1000 + 2000 = 2050 dollars per year
+ (e^(−0.05t) A)′ = 2000e^(−0.05t)
+ A = −40000 + C e^(0.05t), C = 41000
+ A = 41000e^(0.05t) − 40000
?T 20 000달러가 되는 때를 구하고, 그중 이자가 얼마인지 구하세요. ln({60|41}) ≈ 0.3808 // Find when the account reaches $20 000 and how much of that is interest. ln({60|41}) ≈ 0.3808
+ e^(0.05t) = {60|41}
+ t = {0.3808|0.05} ≈ 7.62년 // t = {0.3808|0.05} ≈ 7.62 years
+ 넣은 돈 1000 + 2000 × 7.62 = 16240달러 // Paid in: 1000 + 2000 × 7.62 = 16240 dollars
+ 이자 20000 − 16240 = 3760달러 // Interest: 20000 − 16240 = 3760 dollars
?C 이 모형이 실제와 다른 점을 두 가지 말하고, 그래도 쓸모 있는 까닭을 설명하세요. // Give two ways the model differs from real life, and explain why it is still useful.
+ 돈은 연속이 아니라 달마다 한 번 넣고, 이자율은 바뀜 // Money goes in monthly, not continuously, and interest rates change
+ 달마다 넣는 것과 연속으로 넣는 것의 차이는 작음 // The gap between monthly and continuous payments is small
+ 식 하나로 언제 목표에 이르는지 쉽게 어림할 수 있음 // One formula gives a quick estimate of when a goal is reached
`);
