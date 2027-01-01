/* 자료실: 수와 식. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(['num', String.raw`
@prime | 🔍 | 소수표와 소인수분해 // Prime table and factor finder
= g1u1:1,3,4,5 g2u1:3 ib1:4
* primes
> 1은 소수도 합성수도 아니에요. 소수는 약수가 1과 자기 자신, 딱 2개예요. // 1 is neither prime nor composite. A prime has exactly two factors: 1 and itself.
# 소인수분해로 구하는 것 // What a factorization gives you
| 구할 것~To find | 방법~How | 예: 12 = 2^2 × 3, 18 = 2 × 3^2~Example: 12 = 2^2 × 3, 18 = 2 × 3^2
- 약수의 개수~number of factors | (지수 + 1)끼리 곱함~multiply every (exponent + 1) | 12: (2 + 1)(1 + 1) = 6
- 약수의 합~sum of factors | 소수마다 (1 + p + p^2 + …)를 구해 곱함~multiply (1 + p + p^2 + …) for each prime | 12: (1 + 2 + 4)(1 + 3) = 28
- 최대공약수~GCF | 공통인 소수에 작은 지수~shared primes, smaller exponent | 2 × 3 = 6
- 최소공배수~LCM | 모든 소수에 큰 지수~all primes, larger exponent | 2^2 × 3^2 = 36
! 50까지의 소수는 15개, 100까지는 25개예요. // There are 15 primes up to 50 and 25 up to 100.

@divis | ➗ | 배수 판정법 // Divisibility rules
= g1u1:3,4 g2u1:3 ib1:4
| 나누는 수~Divisor | 나누어떨어지는 조건~Rule | 예~Example
- 2 | 일의 자리가 0, 2, 4, 6, 8~last digit is 0, 2, 4, 6 or 8 | 358
- 3 | 각 자리 수의 합이 3의 배수~digit sum is a multiple of 3 | 471: 4 + 7 + 1 = 12
- 4 | 끝 두 자리가 4의 배수~last two digits are a multiple of 4 | 1,316: 16 = 4 × 4
- 5 | 일의 자리가 0 또는 5~last digit is 0 or 5 | 935
- 6 | 2의 배수이면서 3의 배수~divisible by both 2 and 3 | 534
- 7 | 일의 자리를 떼어 2배 한 뒤 남은 수에서 뺌~take off the last digit, double it, subtract from the rest | 364: 36 − 8 = 28
- 8 | 끝 세 자리가 8의 배수~last three digits are a multiple of 8 | 5,120: 120 = 8 × 15
- 9 | 각 자리 수의 합이 9의 배수~digit sum is a multiple of 9 | 738: 7 + 3 + 8 = 18
- 10 | 일의 자리가 0~last digit is 0 | 640
- 11 | 자릿수를 번갈아 빼고 더한 값이 0 또는 11의 배수~alternating sum of digits is 0 or a multiple of 11 | 2,728: 2 − 7 + 2 − 8 = −11

@squares | 🟦 | 제곱, 세제곱, 제곱근 표 // Squares, cubes and roots
= g1u1:2 g3u1:1,2,3,5 g3u2:2 g3u3:2 g2u8:1
> n^2 = a 이면 a의 제곱근은 ±n 이에요. 표에서 n^2 을 찾으면 제곱근을 거꾸로 알 수 있어요. // If n^2 = a, the square roots of a are ±n. Find a in the n^2 column to read its root backwards.
* squares
! √(n)과 세제곱근은 소수 셋째 자리까지 반올림한 값이에요. // √(n) and the cube root are rounded to 3 decimal places.

@powers | 🚀 | 거듭제곱 표 // Table of powers
= g1u1:2 g2u2:1 h2u1:1,2 h2u3:3
> 왼쪽에서 밑을, 위에서 지수를 찾아 만나는 칸을 읽어요. // Find the base on the left and the exponent on top.
* powers
# 2의 거듭제곱 더 보기 // More powers of 2
| n | 2^n | n | 2^n
- 9 | 512 | 15 | 32,768
- 10 | 1,024 | 16 | 65,536
- 11 | 2,048 | 20 | 1,048,576
- 12 | 4,096 | 30 | 1,073,741,824

@explaw | 🧮 | 지수법칙 // Laws of exponents
= g2u2:1,2 h2u1:1 g1u1:2 pc2:1
| 법칙~Law | 예~Example
- a^m × a^n = a^(m + n) | 2^3 × 2^4 = 2^7
- a^m ÷ a^n = a^(m − n) | 5^6 ÷ 5^2 = 5^4
- (a^m)^n = a^(mn) | (3^2)^4 = 3^8
- (ab)^n = a^n b^n | (2x)^3 = 8x^3
- ({a|b})^n = {a^n|b^n} | ({x|3})^2 = {x^2|9}
- a^0 = 1 (a ≠ 0) | 7^0 = 1
- a^(−n) = {1|a^n} (a ≠ 0) | 2^(−3) = {1|8}
- a^(1/n) = ⁿ√(a) (a > 0) | 27^(1/3) = 3
- a^(m/n) = (ⁿ√(a))^m (a > 0) | 8^(2/3) = 2^2 = 4
! 더하기에는 지수법칙이 없어요. 2^3 + 2^4 = 8 + 16 = 24 이고 2^7 = 128 이 아니에요. // There is no law for sums. 2^3 + 2^4 = 8 + 16 = 24, not 2^7 = 128.

@fracdec | 🍕 | 분수, 소수, 백분율 // Fractions, decimals and percents
= g2u1:1,2,3,4,5 g1u2:1
* fracdec
# 순환소수를 분수로 // Repeating decimals to fractions
| 모양~Shape | 분모~Denominator | 분자~Numerator | 예~Example
- 점 뒤가 모두 순환~all digits repeat | 순환하는 숫자의 수만큼 9~one 9 per repeating digit | 순환마디~the repeating block | 0.3636… = {36|99} = {4|11}
- 순환하지 않는 숫자가 있음~some digits do not repeat | 9 뒤에 순환하지 않는 숫자의 수만큼 0~9s, then one 0 per non-repeating digit | 전체 수 − 순환하지 않는 수~whole number − non-repeating part | 0.1666… = {16 − 1|90} = {1|6}
! 기약분수의 분모에 2와 5만 있으면 유한소수, 다른 소수가 있으면 순환소수예요. // In lowest terms, a denominator with only 2s and 5s gives a terminating decimal. Any other prime gives a repeating one.

@signs | ➕ | 부호와 계산 순서 // Signs and order of operations
= g1u2:2,3,4,5 g1u3:4,5 g2u2:3
| 계산~Operation | 규칙~Rule | 예~Example
- 같은 부호의 덧셈~adding, same sign | 절댓값을 더하고 그 부호를 씀~add the absolute values, keep the sign | (−3) + (−5) = −8
- 다른 부호의 덧셈~adding, different signs | 절댓값을 빼고 절댓값이 큰 쪽 부호~subtract, take the sign of the larger absolute value | (−9) + 4 = −5
- 뺄셈~subtracting | 빼는 수의 부호를 바꾸어 더함~add the opposite | 2 − (−6) = 2 + 6 = 8
- 곱셈, 나눗셈~multiplying, dividing | 음수가 짝수 개면 +, 홀수 개면 −~even number of negatives: +, odd: − | (−2) × (−3) × (−4) = −24
- 음수의 거듭제곱~power of a negative | 괄호를 살펴봄~look at the brackets | (−3)^2 = 9, −3^2 = −9
# 계산 순서 // Order of operations
| 차례~Step | 할 일~Do
- 1 | 거듭제곱~powers
- 2 | 괄호, 안쪽부터~brackets, inside first
- 3 | 곱셈과 나눗셈, 왼쪽부터~× and ÷, left to right
- 4 | 덧셈과 뺄셈, 왼쪽부터~+ and −, left to right
! 괄호 안에 거듭제곱이 있으면 괄호 안에서 먼저 계산해요. // If a bracket holds powers, work those out first inside it.
# 계산 법칙 // Number laws
| 법칙~Law | 덧셈~Addition | 곱셈~Multiplication
- 교환법칙~commutative | a + b = b + a | ab = ba
- 결합법칙~associative | (a + b) + c = a + (b + c) | (ab)c = a(bc)
- 분배법칙~distributive | a(b + c) = ab + ac | (a + b)c = ac + bc

@words | 💬 | 말을 식으로 바꾸기 // Turning words into algebra
= g1u3:1,2,3 g1u4:5 g2u3:1,5 g2u4:1
| 말~Words | 식~Algebra
- x보다 5만큼 큰 수~5 more than x | x + 5
- x의 3배보다 2 작은 수~2 less than 3 times x | 3x − 2
- x의 20%~20% of x | 0.2x
- x원에서 20% 할인한 값~x dollars with 20% off | 0.8x
- x원에 세금 13%를 더한 값~x dollars plus 13% tax | 1.13x
- 십의 자리 a, 일의 자리 b인 두 자리 수~two-digit number with tens a and ones b | 10a + b
- 연속하는 세 정수~three consecutive integers | n − 1, n, n + 1
- 연속하는 두 짝수~two consecutive even numbers | 2n, 2n + 2
- 연속하는 두 홀수~two consecutive odd numbers | 2n − 1, 2n + 1
# 부등호를 쓰는 말 // Words for inequalities
| 말~Words | 기호~Symbol
- x는 a 이상이다, 작지 않다, 적어도 a~x is at least a, not less than a | x ≥ a
- x는 a 이하이다, 크지 않다, 많아야 a~x is at most a, not more than a | x ≤ a
- x는 a 초과이다, a보다 크다~x is more than a, greater than a | x > a
- x는 a 미만이다, a보다 작다~x is less than a, below a | x < a
# 식의 이름 // Names of the parts
| 5x^2 − 3x + 7 에서~In 5x^2 − 3x + 7 | 값~Value
- 항~terms | 5x^2, −3x, 7
- x의 계수~coefficient of x | −3
- 상수항~constant term | 7
- 차수~degree | 2

@wordprob | 🚲 | 활용 문제에 쓰는 관계식 // Relationships for word problems
= g1u4:5 g2u3:5 g2u4:2,3 g3u3:6 g1u3:2
| 주제~Topic | 식~Formula | 식을 세우는 실마리~How to set up
- 거리, 속력, 시간~distance, speed, time | 거리 = 속력 × 시간~distance = speed × time | 만남: 간 거리의 합이 전체, 따라잡기: 간 거리가 같음~meeting: distances add up, catching up: distances are equal
- 소금물의 농도~concentration | 소금 = 소금물 × {농도|100}~salt = solution × {percent|100} | 섞기 전과 뒤의 소금의 양이 같음~the amount of salt does not change when mixing
- 할인과 이익~discount and profit | 판 값 = 원가 + 이익~price = cost + profit | 정가의 20% 할인은 0.8을 곱함~20% off means × 0.8
- 일의 양~shared work | 하루에 하는 일 = {1|걸리는 날 수}~work per day = {1|days needed} | 모두 더해 전체 일을 1로 둠~daily parts add up, whole job = 1
- 나이~ages | x년 뒤에는 모두 x살씩 더함~in x years everyone is x older | 나이의 차는 변하지 않음~the difference in age stays the same
- 입장권, 동전~tickets, coins | 개수의 식 하나, 값의 식 하나~one equation for count, one for value | x + y = 20, 5x + 8y = 124
- 직사각형~rectangle | 넓이 = 가로 × 세로~area = length × width | 둘레가 P이면 세로 = {P|2} − 가로~if the perimeter is P, width = {P|2} − length
- 쏘아 올린 물체 (m, 초)~launched object (m, s) | h = −4.9t^2 + vt + h₀ | 땅에 닿을 때 h = 0~on the ground h = 0
! 답을 구한 뒤 문제의 뜻에 맞는지 봐요. 길이나 개수는 음수가 될 수 없어요. // Check that the answer makes sense. A length or a count cannot be negative.

@identity | 🧩 | 곱셈 공식과 인수분해 공식 // Expanding and factoring formulas
= g3u2:1,2,3,4,5,6 h1u1:1,5 g3u3:2,3 g2u2:4
> 왼쪽에서 오른쪽으로 읽으면 전개, 오른쪽에서 왼쪽으로 읽으면 인수분해예요. // Read left to right to expand and right to left to factor.
| 인수분해한 식~Factored | 전개한 식~Expanded
- (a + b)^2 | a^2 + 2ab + b^2
- (a − b)^2 | a^2 − 2ab + b^2
- (a + b)(a − b) | a^2 − b^2
- (x + a)(x + b) | x^2 + (a + b)x + ab
- (ax + b)(cx + d) | acx^2 + (ad + bc)x + bd
- (a + b)^3 | a^3 + 3a^2 b + 3ab^2 + b^3
- (a − b)^3 | a^3 − 3a^2 b + 3ab^2 − b^3
- (a + b)(a^2 − ab + b^2) | a^3 + b^3
- (a − b)(a^2 + ab + b^2) | a^3 − b^3
- (a + b + c)^2 | a^2 + b^2 + c^2 + 2ab + 2bc + 2ca
- (a^2 + ab + b^2)(a^2 − ab + b^2) | a^4 + a^2 b^2 + b^4
- (a + b + c)(a^2 + b^2 + c^2 − ab − bc − ca) | a^3 + b^3 + c^3 − 3abc
# 모양을 바꾼 식 // Rearranged forms
| 구할 것~To find | 합과 곱으로~From the sum and product
- a^2 + b^2 | (a + b)^2 − 2ab
- (a − b)^2 | (a + b)^2 − 4ab
- a^3 + b^3 | (a + b)^3 − 3ab(a + b)
- x^2 + {1|x^2} | (x + {1|x})^2 − 2
# 인수분해 순서 // Order for factoring
| 차례~Step | 볼 것~Look for
- 1 | 공통인 인수~a common factor
- 2 | 항이 2개: a^2 − b^2, a^3 ± b^3~2 terms: a^2 − b^2, a^3 ± b^3
- 3 | 항이 3개: 완전제곱식 또는 합과 곱~3 terms: perfect square, or sum and product
- 4 | 3차 이상: 0이 되는 값을 찾아 조립제법~degree 3 or more: find a zero, then synthetic division

@polydiv | 🪜 | 나머지정리와 조립제법 // Remainder theorem and synthetic division
= h1u1:2,3,4,5 pc1:3
| 이름~Name | 내용~Statement
- 나눗셈의 식~division statement | f(x) = (나누는 식) × (몫) + (나머지)~f(x) = (divisor) × (quotient) + (remainder)
- 나머지의 차수~degree of remainder | 나누는 식의 차수보다 작음~less than the degree of the divisor
- 나머지정리~remainder theorem | f(x)를 x − a로 나눈 나머지 = f(a)~remainder of f(x) ÷ (x − a) is f(a)
- ax + b로 나눌 때~dividing by ax + b | 나머지 = f(−{b|a})~remainder = f(−{b|a})
- 인수정리~factor theorem | f(a) = 0 ↔ x − a가 인수~f(a) = 0 ↔ x − a is a factor
- 유리수 근 찾기~rational roots | ±{상수항의 약수|최고차항 계수의 약수}~±{factors of the constant|factors of the leading coefficient}
# 조립제법: (x^3 − 4x^2 + x + 6) ÷ (x − 2) // Synthetic division: (x^3 − 4x^2 + x + 6) ÷ (x − 2)
* fig tb; 2,1,−4,1,6/ , ,2,−4,−6/ ,1,−2,−3,0
> 맨 앞 계수를 내리고, 2를 곱해 다음 칸에 더하기를 되풀이해요. 몫은 x^2 − 2x − 3, 나머지는 0이에요. // Bring down the first coefficient, then multiply by 2 and add, again and again. The quotient is x^2 − 2x − 3 and the remainder is 0.
# 항등식의 미정계수 // Unknown coefficients of an identity
| 방법~Method | 하는 일~What to do
- 계수비교법~compare coefficients | 차수가 같은 항의 계수를 같게 놓음~set coefficients of equal powers equal
- 수치대입법~substitute values | 식이 간단해지는 x를 넣음~put in x values that make terms vanish

@surd | 🌱 | 제곱근의 계산 // Working with square roots
= g3u1:1,2,3,4,5,6
| 규칙~Rule | 예~Example
- (√(a))^2 = a (a ≥ 0) | (√(7))^2 = 7
- √(a^2) = ∣a∣ | √((−5)^2) = 5
- √(a)√(b) = √(ab) (a, b ≥ 0) | √(2)√(3) = √(6)
- √(a^2 b) = a√(b) (a ≥ 0) | √(12) = 2√(3)
- {√(a)|√(b)} = √({a|b}) (b > 0) | {√(10)|√(2)} = √(5)
- m√(a) + n√(a) = (m + n)√(a) | 2√(5) + 3√(5) = 5√(5)
- {a|√(b)} = {a√(b)|b} | {3|√(5)} = {3√(5)|5}
- {c|√(a) + √(b)} = {c(√(a) − √(b))|a − b} | {1|√(3) + √(2)} = √(3) − √(2)
# 자주 나오는 근호의 어림값 // Useful approximate values
| √(2) | √(3) | √(5) | √(6) | √(7) | √(10)
- 1.414 | 1.732 | 2.236 | 2.449 | 2.646 | 3.162
# 수의 갈래 // Number families
| 무리~Family | 예~Examples
- 자연수~natural numbers | 1, 2, 3
- 정수~integers | −2, 0, 5
- 유리수~rational numbers | {2|3}, −0.5, 0.333…
- 무리수~irrational numbers | √(2), π
- 실수~real numbers | 유리수와 무리수 모두~all rational and irrational numbers
! √(a + b) 는 √(a) + √(b) 와 달라요. √(9 + 16) = 5 이고 3 + 4 = 7 이에요. // √(a + b) is not √(a) + √(b). √(9 + 16) = 5 but 3 + 4 = 7.

@complex | 🌀 | 복소수의 계산과 극형식 // Complex numbers and polar form
= h1u2:1,2 ib2:1,2,3,4
> i^2 = −1 이고, 네 번 곱할 때마다 되풀이돼요: i, −1, −i, 1. // i^2 = −1 and the powers repeat every four: i, −1, −i, 1.
| 이름~Name | 식~Formula
- 덧셈~sum | (a + bi) + (c + di) = (a + c) + (b + d)i
- 곱셈~product | (a + bi)(c + di) = (ac − bd) + (ad + bc)i
- 켤레~conjugate | z = a + bi 이면 z̄ = a − bi~if z = a + bi then z̄ = a − bi
- 켤레와의 곱~product with conjugate | z z̄ = a^2 + b^2
- 나눗셈~division | 분모의 켤레를 위아래에 곱함~multiply top and bottom by the conjugate of the denominator
- 절댓값~modulus | ∣z∣ = √(a^2 + b^2)
- 편각~argument | tan θ = {b|a}, 사분면을 확인~tan θ = {b|a}, check the quadrant
- 극형식~polar form | z = r(cos θ + i sin θ) = re^(iθ)
- 극형식의 곱~product in polar form | 절댓값은 곱하고 편각은 더함~multiply moduli, add arguments
- 극형식의 나눗셈~quotient in polar form | 절댓값은 나누고 편각은 뺌~divide moduli, subtract arguments
- 드무아브르 정리~De Moivre’s theorem | (r(cos θ + i sin θ))^n = r^n (cos nθ + i sin nθ)
- n제곱근~nth roots | r^(1/n) (cos {θ + 2kπ|n} + i sin {θ + 2kπ|n}), k = 0, 1, …, n − 1
! n제곱근은 n개이고, 원 위에 같은 간격으로 놓여요. // There are n nth roots, equally spaced on a circle.

@matrix | 🔲 | 행렬의 계산 // Matrix operations
= h1u4:1,2,3,4,5 ib10:1,2,3 ib9:3 ib11:2
| 이름~Name | 식~Formula
- 덧셈~sum | ⟦a,b;c,d⟧ + ⟦p,q;r,s⟧ = ⟦a+p,b+q;c+r,d+s⟧
- 실수배~scalar multiple | k⟦a,b;c,d⟧ = ⟦ka,kb;kc,kd⟧
- 곱셈~product | ⟦a,b;c,d⟧ ⟦p,q;r,s⟧ = ⟦ap+br,aq+bs;cp+dr,cq+ds⟧
- 곱할 수 있는 조건~when a product exists | (m × n) 곱하기 (n × p) → (m × p)~(m × n) times (n × p) → (m × p)
- 단위행렬~identity matrix | E = ⟦1,0;0,1⟧, AE = EA = A
- 영행렬~zero matrix | O = ⟦0,0;0,0⟧, A + O = A
- 행렬식~determinant | det ⟦a,b;c,d⟧ = ad − bc
- 역행렬 (ad − bc ≠ 0)~inverse (ad − bc ≠ 0) | {1|ad − bc} ⟦d,−b;−c,a⟧
- 고윳값~eigenvalues | λ^2 − (a + d)λ + (ad − bc) = 0
- 고유벡터~eigenvector | (A − λE)v = O, v ≠ O
- 대각화~diagonalization | A = PDP⁻¹, Aⁿ = PDⁿP⁻¹
# 수와 다른 점 // Not like ordinary numbers
| 수에서는~Numbers | 행렬에서는~Matrices
- ab = ba | AB와 BA는 보통 다름~AB and BA are usually different
- ab = 0 이면 a = 0 또는 b = 0~if ab = 0 then a = 0 or b = 0 | 둘 다 O가 아니어도 AB = O일 수 있음~AB = O can happen with neither equal to O
- (a + b)^2 = a^2 + 2ab + b^2 | (A + B)^2 = A^2 + AB + BA + B^2

@seqform | 🎢 | 수열과 합의 공식 // Sequences and sums
= h2u3:1,2,3,4,5,6 h3u4:5,6 ib1:3 ib6:3
| 이름~Name | 등차수열~Arithmetic | 등비수열~Geometric
- 이웃한 항~neighbouring terms | 차가 d로 일정~constant difference d | 비가 r로 일정~constant ratio r
- 일반항~general term | aₙ = a + (n − 1)d | aₙ = ar^(n − 1)
- 가운데 항~middle term | 2b = a + c | b^2 = ac
- n항까지의 합~sum of n terms | Sₙ = {n(2a + (n − 1)d)|2} = {n(a + l)|2} | Sₙ = {a(r^n − 1)|r − 1} (r ≠ 1)
- 끝없이 더한 합~infinite sum | a = d = 0 이 아니면 발산~diverges unless a = d = 0 | {a|1 − r} (∣r∣ < 1)
# 자연수의 합 // Sums of natural numbers
| 합~Sum | 식~Formula | n = 10
- 1 + 2 + … + n | {n(n + 1)|2} | 55
- 1^2 + 2^2 + … + n^2 | {n(n + 1)(2n + 1)|6} | 385
- 1^3 + 2^3 + … + n^3 | ({n(n + 1)|2})^2 | 3,025
- 1 + 3 + 5 + … + (2n − 1) | n^2 | 100
- {1|1·2} + {1|2·3} + … + {1|n(n + 1)} | {n|n + 1} | {10|11}
# 합과 일반항, ∑의 성질 // Sums and terms, rules for ∑
| 식~Formula | 조건~Note
- aₙ = Sₙ − Sₙ₋₁ | n ≥ 2, a₁ = S₁
- ∑(aₖ + bₖ) = ∑aₖ + ∑bₖ | 더하기는 나눌 수 있음~sums can be split
- ∑caₖ = c∑aₖ | 상수는 밖으로~constants come out
- ∑c = cn (k = 1, …, n) | 상수를 n번 더함~a constant added n times

@setlogic | 🗂️ | 집합과 명제, 증명 // Sets, logic and proof
= h1u6:1,2,3,4,5,6 ib1:1,2,3 g2u9:1
| 기호~Symbol | 뜻~Meaning
- a ∈ A | a는 A의 원소~a is an element of A
- A ⊂ B | A는 B의 부분집합~A is a subset of B
- A ∪ B | 합집합: A 또는 B~union: in A or B
- A ∩ B | 교집합: A 그리고 B~intersection: in A and B
- A − B | 차집합: A에만~difference: in A only
- Aᶜ | 여집합: A가 아님~complement: not in A
- ∅ | 공집합~empty set
# 개수와 법칙 // Counting and laws
| 이름~Name | 식~Formula
- 부분집합의 개수~number of subsets | 2^n
- 꼭 들어갈 원소가 k개일 때~with k elements fixed | 2^(n − k)
- 합집합의 개수~size of a union | n(A∪B) = n(A) + n(B) − n(A∩B)
- 세 집합~three sets | n(A∪B∪C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(C∩A) + n(A∩B∩C)
- 드모르간의 법칙~De Morgan’s laws | (A∪B)ᶜ = Aᶜ∩Bᶜ, (A∩B)ᶜ = Aᶜ∪Bᶜ
# 명제 p → q 에서 // From the statement p → q
| 이름~Name | 모양~Form | 참인가~Truth
- 역~converse | q → p | 따로 확인~must be checked
- 이~inverse | ~p → ~q | 역과 같음~same as the converse
- 대우~contrapositive | ~q → ~p | 원래 명제와 같음~same as the original
- 필요충분조건~necessary and sufficient | p ↔ q | 양쪽이 모두 참~both directions are true
> p → q 가 참이면 p는 q이기 위한 충분조건, q는 p이기 위한 필요조건이에요. // If p → q is true, p is sufficient for q and q is necessary for p.
# 부정하는 말 // Negating
| 원래~Original | 부정~Negation
- 모든 x에 대해 p~for all x, p | 어떤 x에 대해 p가 아님~for some x, not p
- p 그리고 q~p and q | p가 아니거나 q가 아님~not p or not q
- x > a | x ≤ a
# 증명하는 방법 // Ways to prove
| 방법~Method | 하는 일~How
- 직접 증명~direct proof | 가정에서 한 줄씩 결론으로~go from the assumption to the conclusion step by step
- 대우 증명~by contrapositive | 결론의 부정에서 가정의 부정으로~show that not q gives not p
- 귀류법 (모순 증명)~by contradiction | 결론을 부정해 모순을 찾음~assume the opposite and find a contradiction
- 반례~counterexample | 거짓임은 예 하나로 충분~one example is enough to show it is false
- 수학적 귀납법~induction | n = 1에서 참, n = k에서 참이면 n = k + 1에서 참~true for n = 1, and true for k gives true for k + 1
# 절대부등식 // Inequalities that always hold
| 식~Inequality | 등호가 되는 때~Equality when
- {a + b|2} ≥ √(ab) (a, b > 0) | a = b
- a^2 + b^2 ≥ 2ab | a = b
- (a^2 + b^2)(x^2 + y^2) ≥ (ax + by)^2 | ay = bx
- ∣a∣ + ∣b∣ ≥ ∣a + b∣ | ab ≥ 0

@counting | 🎲 | 경우의 수 공식 // Counting formulas
= g2u9:1,2,3 h1u3:1,2,3,4,5 h3u1:1,2,3,4,5
| 상황~Situation | 식~Formula | 예~Example
- 또는 (동시에 일어나지 않음)~or (cannot both happen) | m + n | 버스 3, 기차 2 → 5~3 buses, 2 trains → 5
- 그리고~and | m × n | 윗옷 3, 바지 2 → 6~3 tops, 2 pants → 6
- n명을 한 줄로~n people in a row | n! | 4! = 24
- n명 중 r명을 한 줄로~r of n in a row | nPr = {n!|(n − r)!} | 5P2 = 20
- n명 중 r명 뽑기~choose r of n | nCr = {n!|r!(n − r)!} | 5C2 = 10
- 둥글게 앉기~around a circle | (n − 1)! | 5명: 4! = 24~5 people: 4! = 24
- 중복해서 줄 세우기~in a row with repeats | n^r | 숫자 비밀번호 4자리: 10^4~4-digit code: 10^4
- 같은 것이 있는 줄~some are identical | {n!|p!q!} | AABBB: {5!|2!3!} = 10
- 중복해서 뽑기~choose with repeats | nHr = (n + r − 1)Cr | 3H2 = 4C2 = 6
# 조건이 붙을 때 // With a condition
| 조건~Condition | 방법~How
- 이웃하게~side by side | 한 묶음으로 보고, 묶음 안의 순서를 곱함~treat them as one block, then multiply by the order inside
- 이웃하지 않게~not side by side | 나머지를 먼저 세우고 사이와 끝에 넣음~line up the others, then use the gaps
- 적어도 하나~at least one | 전체 − 하나도 없는 경우~total − none

@pascal | 🔺 | 계승과 조합 표 // Factorials and combinations
= h1u3:2,4 h3u1:4,5 h3u2:6 h3u3:3 g2u9:2,3
# nCr 표 (파스칼의 삼각형) // Table of nCr (Pascal’s triangle)
> 위의 칸과 그 왼쪽 칸을 더하면 아래 칸이 돼요. n번째 줄은 (a + b)^n 의 계수예요. // Each number is the sum of the one above it and the one above and to the left. Row n gives the coefficients of (a + b)^n.
* pascal
# 이항정리 // Binomial theorem
| 이름~Name | 식~Formula
- (a + b)^n 의 일반항~general term of (a + b)^n | nCr a^(n − r) b^r
- 계수의 합~sum of coefficients | nC0 + nC1 + … + nCn = 2^n
- 번갈아 더하고 뺀 합~alternating sum | nC0 − nC1 + nC2 − … = 0 (n ≥ 1)
- 대칭~symmetry | nCr = nC(n − r)
- 파스칼의 규칙~Pascal’s rule | nCr = (n − 1)C(r − 1) + (n − 1)Cr
# n! // n!
* factorials

@graphth | 🕸️ | 그래프 이론의 정리와 방법 // Graph theory results and methods
= ib11:1,2,3,4
| 이름~Name | 내용~Statement
- 차수의 합~sum of degrees | 2 × (변의 수)~2 × (number of edges)
- 홀수점의 수~number of odd vertices | 언제나 짝수 개~always even
- 오일러 회로~Eulerian circuit | 연결되어 있고 모든 차수가 짝수~connected and every degree is even
- 오일러 트레일~Eulerian trail | 연결되어 있고 홀수점이 꼭 2개~connected with exactly 2 odd vertices
- 해밀턴 회로~Hamiltonian cycle | 모든 꼭짓점을 한 번씩 지나 돌아옴~visits every vertex once and returns
- 나무~tree | 꼭짓점 n개이면 변은 n − 1개, 회로 없음~n vertices, n − 1 edges, no cycle
- 완전그래프 Kₙ~complete graph Kₙ | 변 {n(n − 1)|2}개~{n(n − 1)|2} edges
- 평면그래프 (연결)~connected planar graph | v − e + f = 2
- 인접행렬의 거듭제곱~power of the adjacency matrix | Aᵏ 의 (i, j) 칸 = i에서 j로 가는 길이 k인 길의 수~entry (i, j) of Aᵏ = number of walks of length k from i to j
# 방법 견주기 // Methods compared
| 방법~Method | 구하는 것~Finds | 하는 일~How
- 크루스칼~Kruskal | 최소 신장 트리~minimum spanning tree | 회로가 안 생기게 짧은 변부터~shortest edges first, never closing a cycle
- 프림~Prim | 최소 신장 트리~minimum spanning tree | 한 점에서 시작해 가장 가까운 새 점을 붙임~start at a vertex and add the nearest new one
- 우체부 문제~Chinese postman | 모든 변을 지나는 가장 짧은 길~shortest route using every edge | 홀수점끼리 가장 짧게 짝지어 더함~pair the odd vertices as cheaply as possible
- 외판원의 위쪽 한계~travelling salesman, upper bound | 가장 가까운 점 방법~nearest neighbour | 가까운 새 점으로 가다가 처음으로 돌아옴~go to the nearest new vertex, then return
- 외판원의 아래쪽 한계~travelling salesman, lower bound | 점 하나 지우기~delete a vertex | 남은 최소 신장 트리 + 지운 점의 짧은 변 2개~spanning tree of the rest + 2 shortest edges of the deleted vertex
`]);
