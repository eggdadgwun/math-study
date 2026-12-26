/* 중1 단원: 핵심 정리마다 자세한 설명 2개 이상과 예제 3개. 형식은 more-lib.js 첫머리 */
(function (G) {
  const W = G.MS.moreText;

  W.g1u1 = `
# 소수와 합성수
+ 소수인지 알아보려면 2, 3, 5, 7 … 로 차례로 나누어 봐요. 나누는 소수를 두 번 곱한 값이 그 수보다 커지면 멈춰도 돼요. // To test a number, divide by 2, 3, 5, 7 … in turn. Stop once the prime times itself is bigger than the number.
+ 1은 소수도 합성수도 아니에요. 그래서 자연수는 1, 소수, 합성수 세 무리로 나뉘어요. // 1 is neither. So the natural numbers split into 1, primes and composites.
? 1, 2, 9, 13, 21 가운데 소수를 모두 고르세요. // Pick all the primes from 1, 2, 9, 13, 21.
@ ce; 1,2,9,13,21
> 9 = 3 × 3,  21 = 3 × 7 은 합성수, 1은 둘 다 아님 // 9 = 3 × 3 and 21 = 3 × 7 are composite; 1 is neither
> 소수: 2, 13 // Primes: 2, 13
? 97은 소수일까요? // Is 97 prime?
> 2, 3, 5, 7 로 모두 나누어떨어지지 않는다 // 2, 3, 5 and 7 all leave a remainder
> 다음 소수 11은 11 × 11 = 121 > 97 이므로 그만 // The next prime is 11 and 11 × 11 = 121 > 97, so stop
> 97은 소수 // 97 is prime
? 20보다 작은 소수는 모두 몇 개일까요? // How many primes are less than 20?
> 2, 3, 5, 7, 11, 13, 17, 19
> 8개 // 8 of them
# 거듭제곱
+ 2^3 은 2 × 3 이 아니라 2를 3번 곱한 수예요. // 2^3 is not 2 × 3. It is three 2s multiplied together.
+ 분수를 거듭제곱하면 분자와 분모가 모두 거듭제곱돼요. 1은 몇 번을 곱해도 1이에요. // Raising a fraction to a power raises both top and bottom. 1 to any power is 1.
? 2 × 2 × 2 × 5 × 5 를 거듭제곱으로 나타내세요. // Write 2 × 2 × 2 × 5 × 5 with powers.
> 2가 3번, 5가 2번 // three 2s and two 5s
> 2^3 × 5^2
? 2^5 과 5^2 중 어느 것이 더 클까요? // Which is larger, 2^5 or 5^2?
> 2^5 = 32,  5^2 = 25
> 2^5 이 더 크다 // 2^5 is larger
? 종이를 한 번 접을 때마다 겹이 2배가 됩니다. 6번 접으면 몇 겹일까요? // Each fold doubles the layers of paper. How many layers after 6 folds?
@ ce; 1,2,4,8,16,32,?; ×2
> 2 × 2 × 2 × 2 × 2 × 2 = 2^6
> 64겹 // 64 layers
# 소인수분해 하는 법
+ 어떤 순서로 나누어도 결과는 하나뿐이에요. 그래서 소인수분해는 수의 지문과 같아요. // Whatever order you divide in, the result is the same. A prime factorization is like a number’s fingerprint.
+ 답에는 소수만 있어야 해요. 4나 6이 남아 있으면 더 나누세요. // Only primes may appear in the answer. If a 4 or 6 is left, keep dividing.
? 60을 소인수분해하세요. // Factorize 60 into primes.
> 60 = 2 × 30 = 2 × 2 × 15
> 60 = 2^2 × 3 × 5
? 126의 소인수를 모두 구하세요. // Find all the prime factors of 126.
> 126 = 2 × 63 = 2 × 3^2 × 7
> 소인수: 2, 3, 7 // Prime factors: 2, 3, 7
? 48에 가장 작은 자연수를 곱해 어떤 수의 제곱이 되게 하려면 무엇을 곱해야 할까요? // What is the smallest number to multiply 48 by to get a perfect square?
> 48 = 2^4 × 3
> 3의 지수가 홀수이므로 3을 곱한다 // The exponent of 3 is odd, so multiply by 3
> 48 × 3 = 144 = 12^2
# 약수와 약수의 개수
+ 지수에 1을 더하는 까닭: 2^3 의 약수는 1, 2, 2^2, 2^3 으로 4개예요. 안 쓰는 경우(1)도 세기 때문이에요. // Why add 1: the factors of 2^3 are 1, 2, 2^2, 2^3, which is four. Using none (1) counts too.
+ 가로에 한 소인수의 약수, 세로에 다른 소인수의 약수를 놓고 표를 만들면 빠짐없이 찾을 수 있어요. // Put the factors of one prime power across and the other down. The table finds every factor.
? 12의 약수를 표로 모두 구하세요. // Use a table to find every factor of 12.
@ tb; ×,1,2,4/1,1,2,4/3,3,6,?
> 12 = 2^2 × 3
> 1, 2, 3, 4, 6, 12
? 2^3 × 5^2 의 약수의 개수는? // How many factors does 2^3 × 5^2 have?
> (3 + 1) × (2 + 1) = 12
? 3^n × 7 의 약수가 10개일 때 n은? // 3^n × 7 has 10 factors. Find n.
> (n + 1) × (1 + 1) = 10
> n + 1 = 5
> n = 4
# 최대공약수와 최소공배수
+ 똑같이 나누어 주거나 가장 큰 정사각형으로 덮는 문제는 최대공약수, 다시 만나거나 동시에 시작하는 문제는 최소공배수예요. // Sharing equally or tiling with the biggest square uses the GCD. Meeting again or starting together uses the LCM.
+ 한쪽에만 있는 소인수는 최대공약수에는 넣지 않고 최소공배수에는 넣어요. // A prime found in only one number is left out of the GCD but goes into the LCM.
? 18과 30의 최대공약수를 구하세요. // Find the GCD of 18 and 30.
> 18 = 2 × 3^2,  30 = 2 × 3 × 5
> 2 × 3 = 6
? 사탕 36개와 초콜릿 48개를 되도록 많은 친구에게 똑같이 나누어 줍니다. 몇 명에게 줄 수 있을까요? // 36 candies and 48 chocolates are shared equally among as many friends as possible. How many friends?
> 36 = 2^2 × 3^2,  48 = 2^4 × 3
> 최대공약수 = 2^2 × 3 = 12 // GCD = 2^2 × 3 = 12
> 12명 // 12 friends
? 두 버스가 8분, 12분마다 떠납니다. 9시에 함께 떠났다면 다음에 함께 떠나는 시각은? // Two buses leave every 8 and 12 minutes. They leave together at 9:00. When do they next leave together?
> 8 = 2^3,  12 = 2^2 × 3
> 최소공배수 = 2^3 × 3 = 24 // LCM = 2^3 × 3 = 24
> 9시 24분 // 9:24`;

  W.g1u2 = `
# 정수와 유리수
+ 정수도 분모가 1인 분수로 쓸 수 있으니 모두 유리수예요. // Every integer is a fraction with bottom 1, so every integer is rational.
+ 0은 양수도 음수도 아니에요. 기준점이라고 생각하세요. // 0 is neither positive nor negative. Think of it as the starting point.
? −3, 0, {1|2}, 4, −1.5 가운데 정수를 모두 고르세요. // Pick all the integers from −3, 0, {1|2}, 4, −1.5.
> {1|2} 과 −1.5 는 정수가 아니다 // {1|2} and −1.5 are not integers
> −3, 0, 4
? {6|3} 은 정수일까요? // Is {6|3} an integer?
> {6|3} = 2
> 약분하면 정수이다 // After reducing, yes
? 영하 5도와 해발 300 m를 부호를 써서 나타내세요. // Write 5 degrees below zero and 300 m above sea level with signs.
@ nl; -6; 6; 2; c-5; t-5:−5
> −5도 // −5 degrees
> +300 m
# 절댓값과 크기 비교
+ 절댓값은 0에서 얼마나 떨어졌는지예요. 거리라서 음수가 될 수 없어요. // Absolute value is the distance from 0. A distance is never negative.
+ 음수끼리는 절댓값이 클수록 작은 수예요. 빚이 많을수록 가난한 것처럼요! // Among negatives, a larger absolute value means a smaller number: a bigger debt means less money!
? ∣−7∣ 과 ∣4∣ 를 구하세요. // Find ∣−7∣ and ∣4∣.
@ nl; -8; 5; 1; c-7; c4
> 0에서 −7까지의 거리는 7 // −7 is 7 away from 0
> ∣−7∣ = 7,  ∣4∣ = 4
? −{2|3} 과 −{3|4} 의 크기를 비교하세요. // Compare −{2|3} and −{3|4}.
> {2|3} = {8|12},  {3|4} = {9|12}
> 음수는 절댓값이 큰 쪽이 작다 // The negative with the larger absolute value is smaller
> −{3|4} < −{2|3}
? 절댓값이 3보다 작은 정수는 모두 몇 개일까요? // How many integers have an absolute value less than 3?
@ nl; -4; 4; 1; o-3; o3; s-3,3
> −2, −1, 0, 1, 2
> 5개 // 5 of them
# 덧셈과 뺄셈
+ 수직선에서 +는 오른쪽, −는 왼쪽으로 걸어요. // On the number line, + walks right and − walks left.
+ 빼기는 부호를 바꾸어 더하기로 고쳐요. 음수를 빼는 것은 빚을 없애 주는 것과 같아서 더해져요. // Turn a subtraction into adding the opposite. Taking away a debt makes you richer, so it adds.
? (−3) + (+5) 를 계산하세요. // Work out (−3) + (+5).
@ nl; -4; 4; 1; c-3; s-3,2; o2
> −3에서 오른쪽으로 5칸 // From −3 walk 5 to the right
> 2
? (−4) − (−9) 를 계산하세요. // Work out (−4) − (−9).
> (−4) + (+9)
> 5
? {1|2} − {2|3} + {1|6} 을 계산하세요. // Work out {1|2} − {2|3} + {1|6}.
> {3|6} − {4|6} + {1|6}
> 0
# 곱셈과 나눗셈
+ 음수의 개수를 세요. 짝수 개면 +, 홀수 개면 − 예요. // Count the negatives. An even count gives +, an odd count gives −.
+ 나눗셈은 역수를 곱해요. 역수를 구할 때 부호는 바꾸지 않아요. // To divide, multiply by the reciprocal. The reciprocal keeps the same sign.
? (−2) × (−3) × (−4) 를 계산하세요. // Work out (−2) × (−3) × (−4).
> 음수가 3개(홀수) → − // Three negatives (odd) → −
> −24
? {3|4} ÷ (−{9|8}) 을 계산하세요. // Work out {3|4} ÷ (−{9|8}).
> {3|4} × (−{8|9})
> −{24|36} = −{2|3}
? (−2)^4 과 −2^4 은 같을까요? // Are (−2)^4 and −2^4 equal?
> (−2)^4 = 16 : −2를 4번 곱함 // (−2)^4 = 16: four (−2)s multiplied
> −2^4 = −16 : 2만 4번 곱함 // −2^4 = −16: only the 2 is raised
> 서로 다르다 // They are different
# 계산 순서와 분배법칙
+ 거듭제곱 → 괄호 → 곱셈·나눗셈 → 덧셈·뺄셈 순서로 해요. // Order: powers, brackets, × and ÷, then + and −.
+ 분배법칙을 쓰면 100에 가까운 수의 곱셈이 쉬워져요. // The distributive law makes multiplying numbers near 100 easy.
? 5 − 3 × (−2) 를 계산하세요. // Work out 5 − 3 × (−2).
> 곱셈 먼저: 3 × (−2) = −6 // Multiply first: 3 × (−2) = −6
> 5 − (−6) = 11
? 7 × 98 을 분배법칙으로 계산하세요. // Use the distributive law to find 7 × 98.
@ bar; 88:7 × 100; 12:7 × 2
> 7 × (100 − 2)
> 700 − 14 = 686
? (−3)^2 − 12 ÷ (−4) 를 계산하세요. // Work out (−3)^2 − 12 ÷ (−4).
> 9 − 12 ÷ (−4)
> 9 − (−3) = 12`;

  W.g1u3 = `
# 곱셈·나눗셈 기호 생략
+ 숫자를 앞에, 문자는 알파벳 순서로 써요. 1은 생략하지만 0.1의 1은 생략하지 않아요. // Put the number first and letters in alphabetical order. Drop a 1, but never the 1 in 0.1.
+ 나눗셈은 분수로 써요. 바로 뒤에 있는 것만 분모로 내려가요. // Write division as a fraction. Only what comes right after ÷ goes to the bottom.
? b × 3 × a 를 기호 없이 쓰세요. // Write b × 3 × a without signs.
> 3ab
? x × x × (−1) 을 기호 없이 쓰세요. // Write x × x × (−1) without signs.
> −x^2
? a ÷ 5 × b 를 기호 없이 쓰세요. // Write a ÷ 5 × b without signs.
> a × {1|5} × b
> {ab|5}
# 상황을 식으로
+ 헷갈리면 문자 대신 쉬운 숫자를 넣어 본 뒤, 그 자리에 문자를 되돌려 놓아요. // If stuck, try an easy number first and then put the letter back in its place.
+ 단위를 맞추는 것을 잊지 마세요. m와 cm, 시간과 분이 섞이면 틀려요. // Match the units. Mixing m with cm or hours with minutes gives a wrong answer.
? 한 개에 a원인 빵 3개를 사고 5000원을 냈습니다. 거스름돈은? // You buy 3 buns at a won each and pay 5000 won. What is the change?
> 빵값: 3a // Cost: 3a
> 5000 − 3a (원) // 5000 − 3a won
? 시속 60 km로 x시간 달린 거리는? // How far do you go in x hours at 60 km/h?
> 거리 = 속력 × 시간 // distance = speed × time
> 60x (km)
? 가로가 x, 세로가 y인 직사각형의 둘레와 넓이는? // Find the perimeter and area of an x by y rectangle.
@ rc; x; y
> 둘레: 2(x + y) // Perimeter: 2(x + y)
> 넓이: xy // Area: xy
# 항, 계수, 차수
+ 항은 + 로 끊어 읽은 덩어리예요. 앞의 부호까지 그 항에 들어가요. // Terms are the pieces between + signs. The sign in front belongs to the term.
+ 차수는 문자를 곱한 횟수예요. 가장 큰 차수가 그 식의 차수예요. // The degree counts how many times the letter is multiplied. The largest one is the degree of the expression.
? 3x − 5y + 2 의 항과 상수항을 말하세요. // Name the terms and the constant of 3x − 5y + 2.
@ ce; 3x,−5y,2
> 항: 3x, −5y, 2 // Terms: 3x, −5y, 2
> 상수항: 2 // Constant: 2
? 4x^2 − x + 7 의 차수와 x의 계수는? // Find the degree and the coefficient of x in 4x^2 − x + 7.
> 차수: 2 // Degree: 2
> −x = −1 × x 이므로 계수는 −1 // −x = −1 × x, so the coefficient is −1
? (a − 2)x^2 + 3x + 1 이 일차식이 되려면 a는? // For which a is (a − 2)x^2 + 3x + 1 linear?
> x^2 이 없어져야 하므로 a − 2 = 0 // x^2 must vanish, so a − 2 = 0
> a = 2
# 동류항끼리 계산
+ 사과끼리, 배끼리 더하듯 문자와 차수가 모두 같은 것끼리만 더해요. // Like adding apples to apples, only add terms with the same letters and the same powers.
+ 괄호 앞이 − 이면 괄호 안의 부호가 모두 바뀌어요. // A − before brackets changes every sign inside.
? 5x + 3 − 2x + 4 를 간단히 하세요. // Simplify 5x + 3 − 2x + 4.
> (5x − 2x) + (3 + 4)
> 3x + 7
? 2(3x − 1) − (x − 5) 를 간단히 하세요. // Simplify 2(3x − 1) − (x − 5).
> 6x − 2 − x + 5
> 5x + 3
? {x + 1|2} + {x − 2|3} 을 간단히 하세요. // Simplify {x + 1|2} + {x − 2|3}.
> {3(x + 1) + 2(x − 2)|6}
> {5x − 1|6}
# 바르게 계산한 식 구하기
+ 어떤 식을 A로 놓고, 잘못한 계산을 그대로 식으로 써요. // Call the unknown expression A and write the wrong calculation exactly as it was done.
+ 거꾸로 풀어 A를 찾은 뒤, 그제야 바른 계산을 해요. // Undo it to find A, and only then do the right calculation.
? 어떤 식에서 2x + 1 을 빼야 할 것을 더했더니 5x + 4 가 되었습니다. 어떤 식 A는? // Someone added 2x + 1 instead of subtracting it and got 5x + 4. Find the expression A.
> A + (2x + 1) = 5x + 4
> A = 5x + 4 − (2x + 1) = 3x + 3
? 위 문제에서 바르게 계산한 식은? // In the question above, what is the right answer?
> A − (2x + 1) = 3x + 3 − 2x − 1
> x + 2
? 어떤 식에 3을 곱해야 할 것을 3으로 나누었더니 2x − 1 이 되었습니다. 바른 답은? // Someone divided by 3 instead of multiplying by 3 and got 2x − 1. What is the right answer?
> A = 3(2x − 1) = 6x − 3
> 3A = 18x − 9`;

  W.g1u4 = `
# 방정식과 항등식
+ 방정식은 어떤 값을 넣을 때만 참, 항등식은 무엇을 넣어도 참이에요. // An equation is true only for certain values; an identity is true for every value.
+ 좌변과 우변을 각각 정리해서 똑같으면 항등식이에요. // Tidy both sides. If they come out the same, it is an identity.
? 2x + 1 = 7 은 방정식일까요, 항등식일까요? // Is 2x + 1 = 7 an equation or an identity?
@ sc; 2x + 1; 7
> x = 3 일 때만 참 // True only when x = 3
> 방정식 // An equation
? 3(x + 2) = 3x + 6 은? // What about 3(x + 2) = 3x + 6?
> 좌변 = 3x + 6 = 우변 // Left side = 3x + 6 = right side
> 항등식 // An identity
? ax + 4 = 5x + b 가 항등식이 되려면? // When is ax + 4 = 5x + b an identity?
> x의 계수끼리, 상수끼리 같다 // The coefficients of x match and so do the constants
> a = 5,  b = 4
# 등식의 성질
+ 저울의 양쪽에 똑같이 하면 늘 균형이 맞아요. // Do the same thing to both pans and the scale stays balanced.
+ 단, 0으로는 나눌 수 없어요. // But you can never divide by 0.
? x − 4 = 9 를 등식의 성질로 푸세요. // Solve x − 4 = 9 using the balance rules.
@ sc; x − 4; 9
> 양쪽에 4를 더한다 // Add 4 to both sides
> x = 13
? {x|3} = 5 를 푸세요. // Solve {x|3} = 5.
> 양쪽에 3을 곱한다 // Multiply both sides by 3
> x = 15
? a = b 일 때 2a − 1 = 2b − 1 이 참인 까닭은? // Why does a = b give 2a − 1 = 2b − 1?
> 양쪽에 2를 곱한다: 2a = 2b // Multiply both sides by 2: 2a = 2b
> 양쪽에서 1을 뺀다: 2a − 1 = 2b − 1 // Subtract 1 from both: 2a − 1 = 2b − 1
# 이항
+ 이항은 양쪽에서 같은 수를 빼는 일을 줄여 쓴 거예요. 그래서 부호가 바뀌어요. // Moving a term is short for subtracting it from both sides. That is why its sign changes.
+ 곱해진 수는 이항이 아니라 나누기로 없애요. // A number that multiplies x is removed by dividing, not by moving it.
? x + 7 = 3 에서 7을 이항하세요. // Move the 7 in x + 7 = 3.
> x = 3 − 7
> x = −4
? 5x = 2x + 9 를 푸세요. // Solve 5x = 2x + 9.
> 5x − 2x = 9
> 3x = 9
> x = 3
? 4 − x = 10 을 푸세요. // Solve 4 − x = 10.
> −x = 10 − 4 = 6
> x = −6
# 푸는 순서
+ 괄호 풀기 → 분수·소수 없애기 → x는 왼쪽, 수는 오른쪽 → 나누기 // Expand brackets, clear fractions or decimals, x to the left and numbers to the right, then divide
+ 분모의 최소공배수를 모든 항에 곱해요. 정수 항에도 꼭 곱하세요! // Multiply every term by the LCM of the bottoms, whole-number terms too!
? 3(x − 2) = x + 4 를 푸세요. // Solve 3(x − 2) = x + 4.
> 3x − 6 = x + 4
> 2x = 10
> x = 5
? {x|2} + 1 = {x|3} + 2 를 푸세요. // Solve {x|2} + 1 = {x|3} + 2.
> 6을 곱한다: 3x + 6 = 2x + 12 // Multiply by 6: 3x + 6 = 2x + 12
> x = 6
? 0.3x − 0.5 = 1.3 을 푸세요. // Solve 0.3x − 0.5 = 1.3.
> 10을 곱한다: 3x − 5 = 13 // Multiply by 10: 3x − 5 = 13
> 3x = 18
> x = 6
# 활용 문제의 식
+ 구하는 것을 x로 놓고, 같은 양을 두 가지로 나타내 = 로 이어요. // Call the unknown x, describe one quantity in two ways and join them with =.
+ 답을 구한 뒤에는 문제에 다시 넣어 말이 되는지 확인해요. // Put your answer back into the story and check that it makes sense.
? 연속한 세 자연수의 합이 42 입니다. 가장 작은 수는? // Three consecutive whole numbers add to 42. Find the smallest.
@ bar; 1:x; 1.1:x + 1; 1.2:x + 2
> x + (x + 1) + (x + 2) = 42
> 3x = 39
> x = 13
? 올해 아버지는 40살, 아이는 12살입니다. 아버지의 나이가 아이의 3배가 되는 것은 몇 년 뒤일까요? // A father is 40 and the child is 12. In how many years will the father be 3 times as old?
> 40 + x = 3(12 + x)
> 40 + x = 36 + 3x
> x = 2,  2년 뒤 // x = 2, so in 2 years
? 갈 때는 시속 4 km, 올 때는 같은 길을 시속 6 km로 걸어 모두 5시간 걸렸습니다. 한쪽 길의 거리는? // You walk out at 4 km/h and back the same way at 6 km/h, taking 5 hours. How long is the path one way?
> {x|4} + {x|6} = 5
> 3x + 2x = 60
> x = 12 (km)`;

  W.g1u5 = `
# 좌표평면
+ (x, y)는 "옆으로 x, 위로 y"라는 길 안내예요. 순서를 바꾸면 다른 곳에 도착해요. // (x, y) is a direction: across x, then up y. Swap them and you arrive somewhere else.
+ 축 위의 점은 어느 사분면에도 들어가지 않아요. // Points on an axis belong to no quadrant.
? 점 (−2, 3)은 제몇 사분면일까요? // Which quadrant is (−2, 3) in?
@ gr; -4,4,-4,4; p-2,3
> x는 음수, y는 양수: 왼쪽 위 // x negative, y positive: upper left
> 제2사분면 // Quadrant II
? x축 위에 있고 x좌표가 5인 점은? // Which point is on the x-axis with x-coordinate 5?
> x축 위에서는 y = 0 // On the x-axis y = 0
> (5, 0)
? 점 (a, b)가 제4사분면에 있을 때 ab의 부호는? // (a, b) is in quadrant IV. What is the sign of ab?
> a > 0,  b < 0
> ab < 0
# 대칭인 점
+ x축에 대해 접으면 y의 부호만, y축에 대해 접으면 x의 부호만 바뀌어요. // Folding along the x-axis changes only the sign of y; along the y-axis only x.
+ 원점에 대한 대칭은 두 번 접은 것과 같아서 둘 다 바뀌어요. // Symmetry about the origin is like folding twice, so both signs change.
? 점 (3, 2)와 x축에 대해 대칭인 점은? // Reflect (3, 2) in the x-axis.
@ gr; -5,5,-4,4; p3,2; p3,-2,?
> y의 부호만 바꾼다 // Change only the sign of y
> (3, −2)
? 점 (−1, 4)와 원점에 대해 대칭인 점은? // Reflect (−1, 4) in the origin.
> (1, −4)
? 점 (a, 5)와 (2, b)가 y축에 대해 대칭일 때 a + b는? // (a, 5) and (2, b) are symmetric about the y-axis. Find a + b.
> a = −2,  b = 5
> a + b = 3
# 정비례
+ x가 2배, 3배가 되면 y도 2배, 3배가 돼요. y ÷ x 는 늘 a로 같아요. // Double x and y doubles. y ÷ x is always a.
+ 그래프는 원점을 지나는 직선이고, a의 절댓값이 클수록 가팔라요. // The graph is a line through the origin; the larger the size of a, the steeper.
? y가 x에 정비례하고 x = 3 일 때 y = 12 입니다. 식을 구하세요. // y is directly proportional to x, and y = 12 when x = 3. Find the formula.
> a = 12 ÷ 3 = 4
> y = 4x
? 그래프 y = 2x 가 점 (k, 10)을 지날 때 k는? // y = 2x passes through (k, 10). Find k.
@ gr; -1,7,-1,12; P2,0; p5,10,(k,10)
> 10 = 2k
> k = 5
? 6분에 4 km를 가는 자동차가 같은 빠르기로 15분 동안 가는 거리는? // A car goes 4 km in 6 minutes. How far does it go in 15 minutes at the same speed?
> 1분에 {4|6} = {2|3} km // {4|6} = {2|3} km each minute
> {2|3} × 15 = 10 (km)
# 반비례
+ x가 2배가 되면 y는 절반이 돼요. x × y 가 늘 a로 같아요. // Double x and y halves. x × y is always a.
+ 그래프는 두 축에 가까워지지만 만나지 않는 한 쌍의 곡선이에요. // The graph is a pair of curves that approach the axes but never touch them.
? y가 x에 반비례하고 x = 2 일 때 y = 9 입니다. 식을 구하세요. // y is inversely proportional to x, and y = 9 when x = 2. Find the formula.
> a = 2 × 9 = 18
> y = {18|x}
? y = {12|x} 의 그래프 위의 점 중 x좌표가 −3 인 점은? // Which point on y = {12|x} has x = −3?
@ gr; -7,7,-9,9; H12; p-3,-4,?
> y = 12 ÷ (−3) = −4
> (−3, −4)
? 4명이 6일 걸리는 일을 3명이 하면 며칠 걸릴까요? (모두 같은 빠르기) // 4 people finish a job in 6 days. How long for 3 people at the same rate?
> 일의 양: 4 × 6 = 24 // Work: 4 × 6 = 24
> 24 ÷ 3 = 8 (일) // 24 ÷ 3 = 8 days
# 그래프 해석하기
+ 먼저 가로축과 세로축이 무엇인지 읽어요. // First read what each axis shows.
+ 오르면 늘어남, 평평하면 그대로, 가파르면 빨리 변하는 거예요. // Going up means increasing, flat means no change, steep means changing fast.
? 시간과 거리의 그래프가 평평한 부분은 무엇을 뜻할까요? // In a distance–time graph, what does a flat part mean?
@ gr; -0.5,7,-0.5,5; G0,0,2,3; G2,3,4,3; G4,3,6,4.5
> 시간은 가는데 거리가 그대로 // Time passes but distance does not change
> 멈춰 있다 // Standing still
? 5분에 400 m, 15분에 1200 m를 간 직선 그래프입니다. 1분에 몇 m씩 갔을까요? // A straight graph passes 400 m at 5 min and 1200 m at 15 min. How many metres per minute?
> {1200 − 400|15 − 5} = {800|10}
> 80 m
? 폭이 아래는 좁고 위는 넓은 그릇에 물을 일정하게 부으면 높이는 어떻게 변할까요? // Water flows steadily into a vase that is narrow below and wide above. How does the height change?
> 좁은 곳은 빨리 차오른다 // It rises fast where it is narrow
> 처음엔 가파르고 점점 완만해진다 // Steep at first, then flatter`;

  W.g1u6 = `
# 직선, 반직선, 선분
+ 반직선은 시작점과 방향이 모두 같아야 같은 반직선이에요. // Two rays are the same only if both the starting point and the direction match.
+ 두 점을 지나는 직선은 하나뿐이고, 두 점 사이의 거리는 선분의 길이예요. // Exactly one line passes through two points; the distance between them is the length of the segment.
? 한 직선 위에 세 점 A, B, C가 차례로 있습니다. 반직선 AB와 같은 것은 반직선 AC일까요, BA일까요? // A, B, C lie in order on a line. Is ray AB the same as ray AC or ray BA?
> 시작점 A, 방향 오른쪽이 같은 것 // Same start A and same direction
> 반직선 AC // Ray AC
? 어느 세 점도 한 직선 위에 있지 않은 네 점으로 만들 수 있는 직선은 몇 개? // Four points, no three in line. How many lines can be drawn through pairs?
> 4 × 3 ÷ 2 = 6
? AB = 12 cm이고 M은 AB의 중점, N은 MB의 중점입니다. AN의 길이는? // AB = 12 cm, M is the midpoint of AB and N of MB. Find AN.
@ bar; 6:6; 3:3; 3:3
> AM = 6,  MN = 3
> AN = 6 + 3 = 9 (cm)
# 각의 종류
+ 예각은 90°보다 작고, 둔각은 90°와 180° 사이예요. // Acute angles are less than 90°; obtuse angles are between 90° and 180°.
+ 평각은 180°라서, 한 직선 위의 각을 모두 더하면 180°예요. // A straight angle is 180°, so the angles on one line add to 180°.
? 한 직선 위의 두 각 중 하나가 65° 입니다. 다른 하나는? // Two angles on a line; one is 65°. Find the other.
@ an; 65; 65°; ?
> 180° − 65° = 115°
? 세 각이 x, 2x, 3x 이고 한 직선 위에 있습니다. x는? // Three angles x, 2x, 3x make a straight line. Find x.
@ bar; 1:x; 2:2x; 3:3x
> 6x = 180°
> x = 30°
? 3시일 때 시계의 두 바늘이 이루는 작은 각은? // What is the smaller angle between the hands at 3 o’clock?
> 한 칸은 360° ÷ 12 = 30° // One hour mark is 360° ÷ 12 = 30°
> 3 × 30° = 90°
# 맞꼭지각과 수선
+ 맞꼭지각이 같은 까닭: 둘 다 같은 각과 더해 180°가 되기 때문이에요. // Vertical angles are equal because each adds to 180° with the same angle.
+ 점과 직선 사이의 거리는 수선의 길이, 곧 가장 짧은 길이예요. // The distance from a point to a line is measured along the perpendicular: the shortest way.
? 두 직선이 만나 한 각이 40° 입니다. 맞꼭지각은? // Two lines cross; one angle is 40°. Find the vertical angle.
@ an; 40; 40°; ; ?
> 40°
? 맞꼭지각이 3x + 10° 와 5x − 30° 입니다. x는? // Vertical angles are 3x + 10° and 5x − 30°. Find x.
> 3x + 10 = 5x − 30
> 2x = 40
> x = 20°
? 직선 두 개가 만날 때 한 각이 90°이면 나머지 세 각은? // Two lines cross and one angle is 90°. What are the others?
> 맞꼭지각 90°, 옆의 각 180° − 90° = 90° // Vertical 90°; neighbours 180° − 90° = 90°
> 모두 90° // All 90°
# 공간에서의 위치 관계
+ 공간의 두 직선은 만나거나, 평행하거나, 꼬인 위치예요. // In space two lines either meet, are parallel, or are skew.
+ 꼬인 위치는 만나지도 않고 평행하지도 않은 것. 한 평면에 담을 수 없어요. // Skew lines neither meet nor are parallel. No single plane holds both.
? 직육면체에서 한 모서리와 꼬인 위치에 있는 모서리는 몇 개? // In a box, how many edges are skew to one edge?
@ so; box
> 모서리 12개 중 자기 1개, 만나는 4개, 평행한 3개 // Of 12 edges: itself 1, meeting 4, parallel 3
> 12 − 1 − 4 − 3 = 4
? 직육면체의 한 모서리와 평행한 면은 몇 개? // How many faces of a box are parallel to one edge?
> 모서리를 포함하는 면 2개, 만나는 면 2개 // 2 faces contain it and 2 faces meet it
> 6 − 2 − 2 = 2
? 한 평면에 수직인 두 직선은 서로 어떤 관계일까요? // Two lines are both perpendicular to one plane. How are they related?
> 책상 위에 똑바로 세운 연필 두 자루를 떠올린다 // Picture two pencils standing upright on a desk
> 평행하다 // They are parallel
# 동위각, 엇각과 평행
+ 두 직선이 평행할 때만 동위각과 엇각이 각각 같아요. // Corresponding and alternate angles are equal only when the lines are parallel.
+ 꺾인 선이 나오면 꺾인 점을 지나는 평행선을 하나 더 그어요. // For a bent line, draw one more parallel line through the bend.
? 평행한 두 직선에서 엇각 하나가 70°입니다. 다른 하나는? // Lines are parallel and one alternate angle is 70°. Find the other.
@ pl; 70°; ?; alt
> 70°
? 평행한 두 직선 사이의 같은 쪽 안의 각 중 하나가 110°입니다. 다른 하나는? // Between two parallel lines, one of the interior angles on the same side is 110°. Find the other.
@ pl; 110°; ?; co
> 두 각의 합은 180° // They add to 180°
> 70°
? 평행선 사이에서 꺾인 각의 위쪽이 30°, 아래쪽이 45°일 때 꺾인 각은? // A line bends between parallels: it makes 30° with the top line and 45° with the bottom. Find the bend.
> 꺾인 점에 평행선을 긋는다: 30° 와 45° 로 나뉜다 // Draw a parallel through the bend: it splits into 30° and 45°
> 30° + 45° = 75°`;

  W.g1u7 = `
# 작도
+ 눈금 없는 자는 직선을 긋는 데만, 컴퍼스는 원을 그리거나 길이를 옮기는 데 써요. // The unmarked ruler only draws lines; the compass draws circles and carries lengths.
+ 같은 각을 옮기는 작도는 세 변의 길이가 같은 삼각형을 옮기는 거예요. // Copying an angle really copies a triangle with the same three sides.
? 길이가 5 cm인 선분을 자의 눈금 없이 옮기려면 무엇을 쓸까요? // How do you copy a segment without reading a ruler?
> 컴퍼스로 길이를 잰다 // Open the compass to its length
> 새 점에서 같은 반지름으로 원을 그린다 // Draw an arc of the same radius from the new point
? 정삼각형을 작도하는 방법은? // How do you construct an equilateral triangle?
@ tri; ; ; ; a; a; a; eq
> 선분 AB를 긋고, A와 B에서 반지름 AB인 원을 그린다 // Draw AB, then circles of radius AB about A and B
> 만나는 점이 C : 세 변이 모두 AB // They meet at C: all three sides equal AB
? 90°의 각을 작도한 뒤 45°를 만들려면? // You have a 90° angle. How do you make 45°?
> 각의 이등분선을 작도한다 // Construct the angle bisector
> 90° ÷ 2 = 45°
# 삼각형의 변의 조건
+ 가장 긴 변이 나머지 두 변의 합보다 짧아야 해요. 아니면 두 변이 서로 닿지 못해요. // The longest side must be shorter than the other two together, or they cannot reach each other.
+ 합과 같아도 안 돼요. 납작하게 누워 버려요. // Equal is not enough either: the triangle falls flat.
? 3, 5, 9 로 삼각형을 만들 수 있을까요? // Can 3, 5, 9 make a triangle?
> 3 + 5 = 8 < 9
> 만들 수 없다 // No
? 두 변이 4, 7 일 때 나머지 한 변 x의 범위는? // Two sides are 4 and 7. What can the third side x be?
@ tri; ; ; ; x; 7; 4
> 7 − 4 < x < 7 + 4
> 3 < x < 11
? 2, 3, 4, 5 cm 막대 중 3개를 골라 만들 수 있는 삼각형은 몇 가지? // Choose 3 of the rods 2, 3, 4, 5 cm. How many triangles can be made?
> (2, 3, 4), (2, 4, 5), (3, 4, 5) 는 된다 // (2, 3, 4), (2, 4, 5), (3, 4, 5) work
> (2, 3, 5)는 2 + 3 = 5 라서 안 된다 // (2, 3, 5) fails since 2 + 3 = 5
> 3가지 // 3 triangles
# 삼각형이 하나로 정해지는 경우
+ 세 변 / 두 변과 끼인각 / 한 변과 양 끝 각. 이 세 가지면 누가 그려도 똑같아요. // Three sides; two sides and the angle between; one side and the angles at its ends. Everyone draws the same triangle.
+ 세 각만 알면 크기가 다른 삼각형이 수없이 나와요. // Three angles alone give endless triangles of different sizes.
? AB = 5, BC = 7, ∠B = 60° 이면 하나로 정해질까요? // Do AB = 5, BC = 7, ∠B = 60° fix the triangle?
@ tri; ; 60°; ; 7; ; 5
> ∠B는 두 변 사이의 끼인각이다 // ∠B is between the two sides
> 하나로 정해진다 // Yes, one triangle
? ∠A = 50°, ∠B = 60°, ∠C = 70° 이면? // And ∠A = 50°, ∠B = 60°, ∠C = 70°?
> 모양은 같고 크기가 다른 삼각형이 많다 // Many triangles with the same shape but different sizes
> 하나로 정해지지 않는다 // Not fixed
? AB = 6, ∠A = 40°, ∠C = 80° 이면? // And AB = 6, ∠A = 40°, ∠C = 80°?
> ∠B = 180° − 40° − 80° = 60°
> 한 변과 양 끝 각을 알게 되므로 정해진다 // Now one side and both end angles are known: fixed
# 합동과 대응
+ 기호로 쓸 때는 대응하는 꼭짓점의 순서를 맞춰요. // When writing ≡, list matching vertices in the same order.
+ 합동이면 넓이가 같지만, 넓이가 같다고 합동은 아니에요. // Congruent shapes have equal areas, but equal areas do not make shapes congruent.
? △ABC ≡ △DEF 이고 BC = 8, ∠A = 50° 입니다. EF와 ∠D는? // △ABC ≡ △DEF, BC = 8, ∠A = 50°. Find EF and ∠D.
> B ↔ E, C ↔ F 이므로 EF = BC = 8 // B ↔ E, C ↔ F, so EF = BC = 8
> A ↔ D 이므로 ∠D = 50° // A ↔ D, so ∠D = 50°
? 두 정사각형이 합동이려면 무엇만 같으면 될까요? // What must match for two squares to be congruent?
> 각은 이미 모두 90° // The angles are already 90°
> 한 변의 길이 // One side length
? 가로 6, 세로 4인 직사각형과 가로 8, 세로 3인 직사각형은 합동일까요? // Is a 6 by 4 rectangle congruent to an 8 by 3 rectangle?
> 넓이는 24로 같다 // Both areas are 24
> 변의 길이가 다르므로 합동이 아니다 // The sides differ, so no
# 합동 조건
+ SSS, SAS, ASA. SAS의 A는 꼭 두 변 사이에 끼인 각이어야 해요. // SSS, SAS, ASA. In SAS the angle must be between the two sides.
+ 증명할 때는 같은 것 세 가지를 까닭과 함께 적고, 어느 조건인지 써요. // In a proof list three equal parts with reasons, then name the condition.
? 두 삼각형에서 두 변이 5, 8로 같고 끼인각이 모두 40° 입니다. 합동 조건은? // Two triangles share sides 5 and 8 with 40° between them. Which condition?
@ tri; ; 40°; ; 8; ; 5
> 변, 끼인각, 변 // Side, angle between, side
> SAS 합동 // SAS
? 이등변삼각형 ABC(AB = AC)에서 밑변의 중점을 M이라 하면 △ABM ≡ △ACM 인 까닭은? // In △ABC with AB = AC, M is the midpoint of BC. Why is △ABM ≡ △ACM?
> AB = AC,  BM = CM,  AM은 공통 // AB = AC, BM = CM, AM is shared
> SSS 합동 // SSS
? 한 변과 두 각이 각각 같으면 늘 합동일까요? (각의 위치도 서로 대응) // If one side and two angles match in position, are the triangles always congruent?
> 두 각이 같으면 나머지 한 각도 같다 // Two equal angles make the third equal
> 양 끝 각이 같아지므로 ASA 합동 // So both end angles match: ASA`;

  W.g1u8 = `
# 대각선의 개수
+ 한 꼭짓점에서는 자기와 양옆 두 점을 뺀 n − 3 개를 그을 수 있어요. // From one vertex you can draw n − 3 diagonals: not to itself or its two neighbours.
+ 모두 세면 양쪽 끝에서 두 번 세므로 2로 나눠요. // Counting from every vertex counts each one twice, so divide by 2.
? 육각형의 한 꼭짓점에서 그을 수 있는 대각선은? // How many diagonals from one vertex of a hexagon?
@ reg; 6
> 6 − 3 = 3
? 팔각형의 대각선은 모두 몇 개? // How many diagonals does an octagon have?
> {8 × (8 − 3)|2} = {40|2}
> 20
? 대각선이 모두 9개인 다각형은? // Which polygon has 9 diagonals?
> n(n − 3) = 18
> 6 × 3 = 18 이므로 육각형 // 6 × 3 = 18, so a hexagon
# 내각과 외각의 합
+ 한 꼭짓점에서 대각선을 그으면 삼각형 n − 2 개로 나뉘어요. // Diagonals from one vertex cut the polygon into n − 2 triangles.
+ 외각의 합은 언제나 360°. 다각형을 한 바퀴 도는 것과 같아요. // Exterior angles always add to 360°: it is one full turn around the shape.
? 오각형의 내각의 크기의 합은? // Find the sum of the interior angles of a pentagon.
> 180° × (5 − 2) = 540°
? 사각형의 세 내각이 80°, 95°, 100° 입니다. 나머지 한 각은? // Three angles of a quadrilateral are 80°, 95°, 100°. Find the fourth.
> 360° − (80° + 95° + 100°)
> 85°
? 삼각형의 두 내각이 50°, 65° 입니다. 나머지 꼭짓점의 외각은? // Two angles of a triangle are 50° and 65°. Find the exterior angle at the third vertex.
> 외각 = 이웃하지 않은 두 내각의 합 // Exterior angle = sum of the two far angles
> 50° + 65° = 115°
# 정다각형
+ 한 외각은 360° ÷ n. 내각보다 외각부터 구하면 쉬워요. // One exterior angle is 360° ÷ n. It is easier to find it first.
+ 한 내각은 180°에서 한 외각을 빼요. // One interior angle is 180° minus one exterior angle.
? 정육각형의 한 내각의 크기는? // Find one interior angle of a regular hexagon.
@ reg; 6; ; ?
> 외각: 360° ÷ 6 = 60° // Exterior: 360° ÷ 6 = 60°
> 180° − 60° = 120°
? 한 외각이 40°인 정다각형은? // One exterior angle is 40°. Which regular polygon?
> 360° ÷ 40° = 9
> 정구각형 // A regular 9-gon
? 한 내각이 한 외각의 3배인 정다각형은? // One interior angle is 3 times the exterior angle. Which regular polygon?
> 외각 x, 내각 3x : 4x = 180° → x = 45° // exterior x, interior 3x: 4x = 180° → x = 45°
> 360° ÷ 45° = 8,  정팔각형 // 360° ÷ 45° = 8, a regular octagon
# 원과 부채꼴
+ 호의 길이와 넓이는 중심각에 정비례해요. 현의 길이는 정비례하지 않아요! // Arc length and area are proportional to the central angle. Chord length is not!
+ 부채꼴은 원을 {x|360} 만큼 잘라 낸 조각이에요. // A sector is the {x|360} part of the circle.
? 반지름 6, 중심각 60°인 부채꼴의 호의 길이는? // Radius 6, angle 60°. Find the arc length.
@ sec; 60; 6; 60°; ?
> 2π × 6 × {60|360}
> 2π
? 반지름 4, 중심각 90°인 부채꼴의 넓이는? // Radius 4, angle 90°. Find the area.
@ sec; 90; 4; 90°
> π × 4^2 × {90|360}
> 4π
? 중심각 40°인 호가 6 cm일 때, 같은 원에서 중심각 100°인 호는? // A 40° arc is 6 cm. How long is a 100° arc of the same circle?
> 40 : 100 = 6 : x
> x = 600 ÷ 40 = 15 (cm)
# 호의 길이로 넓이 구하기
+ 부채꼴을 아주 잘게 잘라 엇갈려 놓으면 직사각형에 가까워져요. 그래서 {1|2} × 반지름 × 호예요. // Cut a sector into thin slices and alternate them: nearly a rectangle. So the area is {1|2} × radius × arc.
+ 삼각형의 넓이 "밑변 × 높이 ÷ 2"와 꼭 닮았어요. // It looks just like the triangle area, base × height ÷ 2.
? 반지름 5, 호의 길이 4π 인 부채꼴의 넓이는? // Radius 5 and arc 4π. Find the area.
@ sec; 144; 5; ; 4π
> {1|2} × 5 × 4π
> 10π
? 넓이 12π, 반지름 6 인 부채꼴의 호의 길이는? // Area 12π and radius 6. Find the arc length.
> {1|2} × 6 × l = 12π
> l = 4π
? 호의 길이 3π, 넓이 12π 인 부채꼴의 반지름은? // Arc 3π and area 12π. Find the radius.
> {1|2} × r × 3π = 12π
> r = 8`;

  W.g1u9 = `
# 다면체
+ 각기둥은 위아래가 합동, 각뿔은 한 점으로 모이고, 각뿔대는 각뿔의 윗부분을 자른 거예요. // A prism has matching top and bottom, a pyramid meets at a point, and a frustum is a pyramid with its top cut off.
+ 어떤 다면체든 (꼭짓점) − (모서리) + (면) = 2 예요. // For these solids, vertices − edges + faces = 2.
? 오각기둥의 면, 모서리, 꼭짓점의 수는? // Count the faces, edges and vertices of a pentagonal prism.
> 면 5 + 2 = 7,  모서리 5 × 3 = 15,  꼭짓점 5 × 2 = 10 // Faces 5 + 2 = 7, edges 5 × 3 = 15, vertices 5 × 2 = 10
> 확인: 10 − 15 + 7 = 2 // Check: 10 − 15 + 7 = 2
? 면이 7개인 각뿔은? // Which pyramid has 7 faces?
> 옆면 7 − 1 = 6 // Side faces 7 − 1 = 6
> 육각뿔 // A hexagonal pyramid
? 꼭짓점 8개, 모서리 12개인 다면체의 면의 수는? // A solid has 8 vertices and 12 edges. How many faces?
@ so; box
> 8 − 12 + f = 2
> f = 6
# 정다면체
+ 모든 면이 합동인 정다각형이고, 꼭짓점마다 모이는 면의 수가 같아요. // Every face is the same regular polygon and the same number of faces meet at each vertex.
+ 한 꼭짓점에 모인 각의 합이 360°보다 작아야 솟아오르기 때문에 5가지뿐이에요. // The angles at a vertex must add to less than 360° to form a corner, so only five exist.
? 정사면체의 모서리는 몇 개? // How many edges does a tetrahedron have?
> 삼각형 4개의 변: 4 × 3 = 12 // Sides of 4 triangles: 4 × 3 = 12
> 두 면이 함께 쓰므로 12 ÷ 2 = 6 // Each is shared by two faces: 12 ÷ 2 = 6
? 한 면이 정사각형인 정다면체는? // Which regular solid has square faces?
@ so; box
> 90° × 3 = 270° < 360° 만 가능 // Only 90° × 3 = 270° < 360° works
> 정육면체 // The cube
? 정육각형으로는 왜 정다면체를 만들 수 없을까요? // Why can no regular solid have hexagon faces?
> 한 꼭짓점에 적어도 3개: 120° × 3 = 360° // At least 3 meet: 120° × 3 = 360°
> 평평해져서 솟지 않는다 // It lies flat and never rises
# 회전체
+ 회전축을 포함해 자르면 좌우가 똑같은 모양, 축에 수직으로 자르면 언제나 원이에요. // Cut through the axis: a symmetric shape. Cut perpendicular to it: always a circle.
+ 직사각형 → 원기둥, 직각삼각형 → 원뿔, 반원 → 구 // rectangle → cylinder, right triangle → cone, half disk → sphere
? 밑변 3, 높이 4인 직각삼각형을 높이를 축으로 돌리면? // Spin a right triangle with base 3 and height 4 about its height.
@ so; cone; 3; 4
> 반지름 3, 높이 4인 원뿔 // A cone with radius 3 and height 4
? 위 원뿔을 축을 포함한 평면으로 자른 단면의 넓이는? // Cut that cone through its axis. Find the area of the section.
> 밑변 6, 높이 4인 이등변삼각형 // An isosceles triangle with base 6 and height 4
> {1|2} × 6 × 4 = 12
? 반지름 5인 구를 자른 단면 중 가장 큰 것의 넓이는? // What is the largest flat section of a sphere of radius 5?
@ so; sph; 5
> 중심을 지나게 자른다 // Cut through the centre
> π × 5^2 = 25π
# 부피
+ 기둥은 밑넓이 × 높이, 뿔은 그 {1|3} 이에요. // A prism or cylinder is base × height; a pyramid or cone is {1|3} of that.
+ 꼭 맞는 원기둥 안에서 원뿔 : 구 : 원기둥 = 1 : 2 : 3 이에요. // Inside a snug cylinder, cone : sphere : cylinder = 1 : 2 : 3.
? 반지름 3, 높이 10인 원기둥의 부피는? // Find the volume of a cylinder with radius 3 and height 10.
@ so; cyl; 3; 10
> π × 3^2 × 10 = 90π
? 밑면이 한 변 6인 정사각형이고 높이가 5인 사각뿔의 부피는? // A pyramid has a square base of side 6 and height 5. Find its volume.
@ so; pyr; 6; 5
> {1|3} × 36 × 5 = 60
? 반지름 3인 구의 부피는? // Find the volume of a sphere of radius 3.
@ so; sph; 3
> {4|3} × π × 3^3 = 36π
# 겉넓이
+ 전개도를 펼쳐서 생각해요. 원기둥의 옆면은 가로가 2πr인 직사각형이에요. // Unfold it. The side of a cylinder is a rectangle of width 2πr.
+ 원뿔의 옆면은 부채꼴이라 π × 반지름 × 모선이에요. // The side of a cone is a sector: π × radius × slant height.
? 반지름 2, 높이 5인 원기둥의 겉넓이는? // Find the surface area of a cylinder with radius 2 and height 5.
@ so; cyl; 2; 5
> 밑면 둘: 2 × 4π = 8π,  옆면: 4π × 5 = 20π // Two bases: 2 × 4π = 8π, side: 4π × 5 = 20π
> 28π
? 반지름 3, 모선 5인 원뿔의 겉넓이는? // Find the surface area of a cone with radius 3 and slant height 5.
@ so; cone; 3; ; 5
> 밑면: 9π,  옆면: π × 3 × 5 = 15π // Base: 9π, side: π × 3 × 5 = 15π
> 24π
? 반지름 4인 구의 겉넓이는? // Find the surface area of a sphere of radius 4.
> 4π × 4^2 = 64π`;

  W.g1u10 = `
# 대푯값 고르기
+ 평균은 모든 값을 골고루 나눈 값이라, 아주 크거나 작은 값 하나에도 크게 흔들려요. // The mean shares everything out equally, so a single extreme value can move it a lot.
+ 중앙값은 크기순으로 놓고 가운데 값. 짝수 개이면 가운데 두 수의 평균이에요. // The median is the middle after sorting. With an even count, take the mean of the middle two.
? 3, 9, 5, 7, 6 의 평균은? // Find the mean of 3, 9, 5, 7, 6.
> 3 + 9 + 5 + 7 + 6 = 30
> 30 ÷ 5 = 6
? 8, 2, 5, 11 의 중앙값은? // Find the median of 8, 2, 5, 11.
@ ce; 2,5,8,11
> 가운데 두 수: 5, 8 // Middle two: 5, 8
> {5 + 8|2} = 6.5
? 용돈이 1, 2, 2, 3, 42 만 원입니다. 평균과 중앙값 중 어느 것이 더 알맞을까요? // Allowances are 1, 2, 2, 3 and 42. Is the mean or the median a better summary?
> 평균 = 50 ÷ 5 = 10, 중앙값 = 2 // Mean = 50 ÷ 5 = 10, median = 2
> 42 때문에 평균이 커졌으므로 중앙값 // 42 pulls the mean up, so use the median
# 최빈값의 특징
+ 가장 많이 나온 값이에요. 숫자가 아닌 자료(좋아하는 색)에도 쓸 수 있어요. // It is the value seen most often, and it works even for non-numbers such as favourite colours.
+ 최빈값은 여러 개일 수도 있고, 모두 한 번씩이면 없어요. // There can be several modes, or none if everything appears once.
? 4, 7, 4, 9, 7, 4 의 최빈값은? // Find the mode of 4, 7, 4, 9, 7, 4.
> 4가 3번, 7이 2번 // 4 appears 3 times, 7 twice
> 4
? 2, 3, 3, 5, 5, 8 의 최빈값은? // Find the mode of 2, 3, 3, 5, 5, 8.
> 3과 5가 두 번씩 // 3 and 5 appear twice each
> 3, 5
? 6, 8, x, 10, 8 의 최빈값과 평균이 같을 때 x는? // The mode and the mean of 6, 8, x, 10, 8 are equal. Find x.
> x가 무엇이든 8이 가장 많거나 같이 많다. 최빈값을 8로 놓는다 // Whatever x is, 8 is a most common value, so take the mode as 8
> 6 + 8 + x + 10 + 8 = 40
> x = 8,  최빈값은 정말 8 // x = 8, and the mode really is 8
# 도수분포표와 히스토그램
+ 자료를 같은 폭의 계급으로 묶어 몇 개씩인지 세요. "이상, 미만"을 조심! // Group the data into classes of equal width and count. Watch “at least” and “less than”.
+ 히스토그램의 직사각형 넓이의 합은 (계급의 크기) × (전체 도수)예요. // The total area of a histogram is class width × total frequency.
? 도수가 4, 9, x, 5 이고 전체가 30명입니다. x는? // Frequencies are 4, 9, x, 5 and the total is 30. Find x.
@ bar; 4:4; 9:9; 12:?; 5:5
> x = 30 − (4 + 9 + 5)
> 12
? 계급 10 이상 20 미만의 계급값은? // Find the midpoint of the class from 10 up to 20.
> {10 + 20|2} = 15
? 계급값 5, 15, 25 의 도수가 2, 5, 3 일 때 평균은? // Midpoints 5, 15, 25 have frequencies 2, 5, 3. Find the mean.
@ tb; x,5,15,25/n,2,5,3
> 5 × 2 + 15 × 5 + 25 × 3 = 160
> 160 ÷ 10 = 16
# 상대도수
+ 전체를 1로 보았을 때의 비율이에요. 모두 더하면 반드시 1이 돼요. // It is the share when the whole is 1. All of them add to exactly 1.
+ 전체 인원이 다른 두 반을 비교할 때는 도수보다 상대도수가 공정해요. // To compare two groups of different sizes, relative frequency is fairer than counts.
? 40명 중 10명이 안경을 썼습니다. 상대도수는? // 10 of 40 students wear glasses. Find the relative frequency.
@ do; 40; 10
> 10 ÷ 40 = 0.25
? 상대도수가 0.3 인 계급의 도수가 12명일 때 전체는 몇 명? // A class has relative frequency 0.3 and 12 people. How many people in all?
> 12 ÷ 0.3 = 40 (명) // 12 ÷ 0.3 = 40 people
? 1반은 25명 중 8명, 2반은 30명 중 9명이 자전거로 통학합니다. 비율이 더 높은 반은? // 8 of 25 in class 1 and 9 of 30 in class 2 cycle to school. Which class has the higher share?
> 1반: 8 ÷ 25 = 0.32 // Class 1: 8 ÷ 25 = 0.32
> 2반: 9 ÷ 30 = 0.3 // Class 2: 9 ÷ 30 = 0.3
> 1반 // Class 1`;
})(typeof window !== 'undefined' ? window : globalThis);
