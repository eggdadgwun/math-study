/* 중2 단원. 형식은 more-lib.js 첫머리 */
(function (G) {
  const W = G.MS.moreText;

  W.g2u1 = `
# 유리수의 소수 표현
+ 분수를 나눗셈으로 바꾸면 딱 끝나거나(유한소수), 끝없이 되풀이돼요(순환소수). // Divide a fraction out: it either stops (terminating) or repeats for ever (recurring).
+ 나머지는 나누는 수보다 작아서 몇 가지뿐이에요. 같은 나머지가 다시 나오면 그때부터 되풀이돼요. // Remainders are smaller than the divisor, so there are only a few. When one comes back, the digits repeat.
? {3|8} 을 소수로 나타내세요. // Write {3|8} as a decimal.
> 3 ÷ 8 = 0.375
> 유한소수 // It terminates
? {5|11} 을 소수로 나타내세요. // Write {5|11} as a decimal.
> 5 ÷ 11 = 0.454545…
> 45가 되풀이되는 순환소수 // It recurs: 45 repeats
? {1|7} 의 소수에서 되풀이되는 숫자가 6개를 넘을 수 없는 까닭은? // Why can the repeating block of {1|7} have at most 6 digits?
> 나머지는 1, 2, 3, 4, 5, 6 뿐 // The remainders can only be 1, 2, 3, 4, 5, 6
> 늦어도 7번째에는 같은 나머지가 다시 나온다 // By the 7th step a remainder must return
# 순환마디 읽기
+ 순환마디는 소수점 아래에서 처음으로 되풀이되는 가장 짧은 묶음이에요. // The repeating block is the shortest group after the point that repeats.
+ n번째 숫자는 n을 순환마디의 길이로 나눈 나머지로 찾아요. // To find the n-th digit, divide n by the block length and look at the remainder.
? 2.3737… 의 순환마디는? // What is the repeating block of 2.3737…?
> 소수점 아래: 37, 37, … // After the point: 37, 37, …
> 37
? 0.527527… 의 소수점 아래 20번째 숫자는? // Find the 20th digit after the point of 0.527527….
@ ce; 5,2,7,5,2,7
> 순환마디 527은 3개: 20 = 3 × 6 + 2 // The block 527 has 3 digits: 20 = 3 × 6 + 2
> 두 번째 숫자 2 // The second digit, 2
? {2|11} 의 소수점 아래 첫째 자리부터 10번째 자리까지의 합은? // Add the first 10 digits after the point of {2|11}.
> {2|11} = 0.181818…
> 18이 5번: (1 + 8) × 5 = 45 // 18 appears 5 times: (1 + 8) × 5 = 45
# 유한소수 판별
+ 분모가 2와 5만의 곱이면 10, 100, 1000 … 으로 만들 수 있어 끝나요. // If the bottom has only 2s and 5s, it can become 10, 100, 1000 …, so the decimal ends.
+ 반드시 약분부터 하세요! // Always reduce the fraction first!
? {7|40} 은 유한소수일까요? // Does {7|40} terminate?
> 40 = 2^3 × 5
> 2와 5뿐이므로 유한소수 // Only 2s and 5s, so yes
? {9|60} 은? // What about {9|60}?
> {9|60} = {3|20},  20 = 2^2 × 5
> 유한소수 // It terminates
? {a|30} 이 유한소수가 되는 가장 작은 자연수 a는? // Find the smallest whole number a so that {a|30} terminates.
> 30 = 2 × 3 × 5 에서 3이 약분되어야 한다 // 30 = 2 × 3 × 5, and the 3 must cancel
> a = 3
# 순환소수를 분수로
+ 10, 100 … 을 곱해 소수점 아래를 똑같이 맞춘 뒤 빼면 꼬리가 사라져요. // Multiply by 10, 100 … so the tails match, then subtract: the tails vanish.
+ 0.999… = 1 이에요. 같은 수의 두 가지 이름이랍니다. // 0.999… = 1. They are two names for the same number.
? 0.777… 을 분수로 나타내세요. // Write 0.777… as a fraction.
> 10x = 7.777…,  x = 0.777…
> 빼면 9x = 7 // Subtract: 9x = 7
> x = {7|9}
? 0.4545… 를 기약분수로 나타내세요. // Write 0.4545… in lowest terms.
> 100x − x = 45
> x = {45|99} = {5|11}
? 1.222… 를 분수로 나타내세요. // Write 1.222… as a fraction.
> 10x − x = 12 − 1 = 11
> x = {11|9}
# 순환하지 않는 숫자가 있을 때
+ 소수점을 순환마디 바로 앞과 바로 뒤로 옮긴 두 식을 빼요. // Subtract the two equations with the point just before and just after the first block.
+ 분모에는 순환마디 숫자만큼 9, 순환하지 않는 숫자만큼 0을 써요. // The bottom gets a 9 for each repeating digit and a 0 for each non-repeating one.
? 0.1666… 을 분수로 나타내세요. // Write 0.1666… as a fraction.
> 100x − 10x = 16 − 1 = 15
> x = {15|90} = {1|6}
? 0.2353535… 를 분수로 나타내세요. // Write 0.2353535… as a fraction.
> 1000x − 10x = 235 − 2 = 233
> x = {233|990}
? 1.0444… 를 기약분수로 나타내세요. // Write 1.0444… in lowest terms.
> 100x − 10x = 104 − 10 = 94
> x = {94|90} = {47|45}`;

  W.g2u2 = `
# 지수법칙
+ 곱하면 지수를 더하고, 나누면 빼고, 거듭제곱의 거듭제곱은 곱해요. 헷갈리면 직접 펼쳐 세어 봐요. // Multiply: add exponents. Divide: subtract. Power of a power: multiply. If unsure, write it out and count.
+ 괄호 안이 곱이면 지수가 모두에게 가요. 숫자에도요! // If brackets hold a product, the power goes to every factor, numbers too!
? a^3 × a^5 을 간단히 하세요. // Simplify a^3 × a^5.
> 3 + 5 = 8
> a^8
? (2x^3)^4 을 간단히 하세요. // Simplify (2x^3)^4.
> 2^4 × x^(3 × 4)
> 16x^12
? 2^x × 8 = 2^10 일 때 x는? // 2^x × 8 = 2^10. Find x.
> 8 = 2^3
> x + 3 = 10
> x = 7
# 단항식의 곱셈과 나눗셈
+ 숫자는 숫자끼리, 같은 문자끼리 계산해요. // Work numbers with numbers and like letters together.
+ 나누기는 뒤집어서 곱해요. ÷ 가 여러 개이면 왼쪽부터 하나씩 뒤집어요. // Flip and multiply for ÷. With several ÷ signs, flip each one, from the left.
? 3x^2 × 4x^3 y 를 계산하세요. // Work out 3x^2 × 4x^3 y.
> 3 × 4 = 12,  x^2 × x^3 = x^5
> 12x^5 y
? 12a^5 ÷ 4a^2 을 계산하세요. // Work out 12a^5 ÷ 4a^2.
> {12a^5|4a^2}
> 3a^3
? 가로가 3ab 이고 넓이가 12a^2 b^3 인 직사각형의 세로는? // A rectangle has width 3ab and area 12a^2 b^3. Find its height.
@ rc; 3ab; ?; 12a^2 b^3
> 12a^2 b^3 ÷ 3ab
> 4ab^2
# 다항식의 덧셈과 뺄셈
+ 동류항끼리 모아요. x^2 과 x는 동류항이 아니에요. // Gather like terms. x^2 and x are not like terms.
+ 빼는 식은 모든 항의 부호를 바꿔서 더해요. // To subtract an expression, change every sign and add.
? (2x + 3y) + (4x − y) 를 계산하세요. // Work out (2x + 3y) + (4x − y).
> (2x + 4x) + (3y − y)
> 6x + 2y
? (3x^2 − x + 2) − (x^2 + 4x − 5) 를 계산하세요. // Work out (3x^2 − x + 2) − (x^2 + 4x − 5).
> 3x^2 − x + 2 − x^2 − 4x + 5
> 2x^2 − 5x + 7
? 5a − (2b − (a + b)) 를 간단히 하세요. // Simplify 5a − (2b − (a + b)).
> 안쪽부터: 2b − a − b = b − a // Inside first: 2b − a − b = b − a
> 5a − (b − a) = 6a − b
# 단항식과 다항식
+ 곱할 때는 분배법칙, 나눌 때는 다항식의 모든 항을 나눠요. // Multiply using the distributive law; divide every term of the polynomial.
+ 넓이 그림으로 생각하면 쉬워요. 큰 직사각형을 세로줄로 나눈 거예요. // Think of a big rectangle cut into columns.
? 2x(3x − 5) 를 전개하세요. // Expand 2x(3x − 5).
> 2x × 3x − 2x × 5
> 6x^2 − 10x
? (8x^2 y − 6xy) ÷ 2x 를 계산하세요. // Work out (8x^2 y − 6xy) ÷ 2x.
> {8x^2 y|2x} − {6xy|2x}
> 4xy − 3y
? x = 2, y = −1 일 때 x(x + y) − y(x − y) 의 값은? // Find x(x + y) − y(x − y) when x = 2 and y = −1.
> x^2 + xy − xy + y^2 = x^2 + y^2
> 4 + 1 = 5`;

  W.g2u3 = `
# 부등식과 해
+ ">"는 크다, "≥"는 크거나 같다(이상)예요. "미만"은 <, "이하"는 ≤. // “>” means greater than, “≥” at least. “Less than” is <, “at most” is ≤.
+ 해는 보통 수없이 많아서, 범위로 답해요. // There are usually endless solutions, so the answer is a range.
? "어떤 수 x의 2배에 3을 더하면 10 이상이다"를 부등식으로 쓰세요. // Write as an inequality: “twice x plus 3 is at least 10”.
> 2x + 3 ≥ 10
? x가 1, 2, 3, 4 일 때 3x − 1 > 5 의 해는? // For x = 1, 2, 3, 4, which solve 3x − 1 > 5?
> x = 2 → 5 > 5 는 거짓, x = 3 → 8 > 5 는 참 // At 2: 5 > 5 is false. At 3: 8 > 5 is true
> 3, 4
? 한 개 800원인 과자 x개를 샀더니 5000원보다 적게 들었습니다. 부등식은? // x snacks at 800 won each cost less than 5000 won. Write the inequality.
> 800x < 5000
# 부등식의 성질
+ 양쪽에 음수를 곱하거나 나눌 때만 방향이 뒤집혀요. // The sign flips only when you multiply or divide both sides by a negative number.
+ 까닭: 2 < 3 인데 −2 > −3 이에요. 0을 기준으로 거울처럼 뒤집히거든요. // Why: 2 < 3 but −2 > −3. Zero acts like a mirror.
? a < b 일 때 a − 5 와 b − 5 의 크기는? // If a < b, compare a − 5 and b − 5.
> 같은 수를 빼면 방향은 그대로 // Subtracting the same number keeps the direction
> a − 5 < b − 5
? a < b 일 때 −3a 와 −3b 의 크기는? // If a < b, compare −3a and −3b.
> 음수를 곱했으므로 뒤집힌다 // Multiplied by a negative, so it flips
> −3a > −3b
? −1 < x ≤ 2 일 때 5 − 2x 의 범위는? // If −1 < x ≤ 2, find the range of 5 − 2x.
> −4 ≤ −2x < 2
> 1 ≤ 5 − 2x < 7
# 푸는 순서
+ 방정식처럼 풀고, 마지막에 음수로 나눌 때만 방향을 바꿔요. // Solve like an equation; flip only if you divide by a negative at the end.
+ x를 계수가 양수가 되는 쪽으로 모으면 뒤집을 일이 없어요. // Gather x on the side where its coefficient is positive and you never need to flip.
? 3x − 4 > 5 를 푸세요. // Solve 3x − 4 > 5.
> 3x > 9
> x > 3
? 2(x − 1) ≤ 5x + 7 을 푸세요. // Solve 2(x − 1) ≤ 5x + 7.
> 2x − 2 ≤ 5x + 7
> −3x ≤ 9
> x ≥ −3
? {x|2} − {x|3} < 1 을 푸세요. // Solve {x|2} − {x|3} < 1.
> 6을 곱한다: 3x − 2x < 6 // Multiply by 6: 3x − 2x < 6
> x < 6
# 수직선에 나타내기
+ 같은 것을 포함하면(≤, ≥) 색칠한 점, 포함하지 않으면(<, >) 빈 점이에요. // Filled dot when equality is included (≤, ≥); open dot when it is not (<, >).
+ 정수인 해를 셀 때는 점이 비었는지부터 확인해요. // When counting whole-number solutions, first check whether the dot is open.
? 그림이 나타내는 부등식은? // Which inequality does the picture show?
@ nl; -4; 3; 1; c-2; r-2; c-2
> 색칠한 점, 오른쪽 // Filled dot, going right
> x ≥ −2
? x < 3 을 만족하는 자연수는? // Which natural numbers satisfy x < 3?
@ nl; -1; 5; 1; l3; o3
> 3은 빈 점이라 들어가지 않는다 // 3 is an open dot, so it is left out
> 1, 2
? x ≤ a 를 만족하는 자연수가 3개일 때 a의 범위는? // x ≤ a has exactly 3 natural-number solutions. What can a be?
> 1, 2, 3은 되고 4는 안 된다 // 1, 2, 3 work but 4 does not
> 3 ≤ a < 4
# 활용
+ "적어도, 최대, ~보다 유리하려면" 같은 말을 부등호로 바꿔요. // Turn words like “at least”, “at most” and “cheaper than” into signs.
+ 사람이나 물건의 수는 자연수여야 해요. 마지막에 꼭 맞는 자연수를 골라요. // Counts must be whole numbers, so choose the right whole number at the end.
? 10000원으로 1500원짜리 빵과 2000원짜리 우유 1개를 살 때 빵은 최대 몇 개? // With 10000 won you buy one milk (2000) and buns (1500 each). At most how many buns?
> 1500x + 2000 ≤ 10000
> x ≤ 5.3…
> 5개 // 5 buns
? 입장료가 한 명 3000원, 20명 단체권은 48000원입니다. 몇 명부터 단체권이 유리할까요? (20명 미만도 단체권을 살 수 있음) // Tickets are 3000 won each; a group ticket for 20 is 48000. From how many people is the group ticket cheaper? (Fewer than 20 may buy it.)
> 3000x > 48000
> x > 16
> 17명부터 // From 17 people
? 삼각형의 세 변이 x, x + 2, x + 5 일 때 x의 범위는? // A triangle has sides x, x + 2, x + 5. What can x be?
> 가장 긴 변 < 나머지의 합: x + 5 < x + x + 2 // Longest < sum of the others: x + 5 < x + x + 2
> x > 3`;

  W.g2u4 = `
# 미지수가 2개인 일차방정식
+ 해는 (x, y) 쌍이에요. 보통 수없이 많고, 그래프로 그리면 직선이 돼요. // A solution is a pair (x, y). There are endless ones, and together they form a line.
+ 자연수 해만 찾을 때는 표를 만들어 하나씩 넣어요. // For whole-number solutions, make a table and try values one by one.
? x + 2y = 8 의 자연수 해를 모두 구하세요. // Find all natural-number solutions of x + 2y = 8.
@ tb; y,1,2,3/x,6,4,?
> y = 1, 2, 3 → x = 6, 4, 2
> (6, 1), (4, 2), (2, 3)
? (3, a)가 2x − y = 1 의 해일 때 a는? // (3, a) solves 2x − y = 1. Find a.
> 6 − a = 1
> a = 5
? 100원과 500원 동전으로 1700원을 만드는 방법은 몇 가지? (두 동전 모두 1개 이상) // How many ways to make 1700 won with 100 and 500 won coins, using at least one of each?
> x + 5y = 17
> (12, 1), (7, 2), (2, 3) : 3가지 // (12, 1), (7, 2), (2, 3): 3 ways
# 대입법
+ 한 식을 "x = …" 꼴로 바꿔 다른 식에 통째로 넣어요. 괄호를 꼭 씌우세요! // Rewrite one equation as “x = …” and put all of it into the other. Use brackets!
+ 계수가 1이나 −1인 문자가 있으면 대입법이 편해요. // Substitution is easy when some letter has coefficient 1 or −1.
? y = 2x, x + y = 9 를 푸세요. // Solve y = 2x, x + y = 9.
@ ex; y = 2x; x + y = 9
> x + 2x = 9
> x = 3, y = 6
? x = y + 1, 3x − 2y = 7 을 푸세요. // Solve x = y + 1, 3x − 2y = 7.
> 3(y + 1) − 2y = 7
> y = 4, x = 5
? 2x + y = 7, 3x − 2y = 0 을 푸세요. // Solve 2x + y = 7, 3x − 2y = 0.
> y = 7 − 2x → 3x − 2(7 − 2x) = 0
> 7x = 14
> x = 2, y = 3
# 가감법
+ 없앨 문자의 계수를 같게 만든 뒤, 부호가 같으면 빼고 다르면 더해요. // Match the coefficients of one letter; subtract if the signs agree, add if they differ.
+ 저울 두 개를 합치거나 빼는 것과 같아서 균형이 유지돼요. // It is like adding or removing whole balanced scales, so balance is kept.
? x + y = 7, x − y = 3 을 푸세요. // Solve x + y = 7, x − y = 3.
@ ex; x + y = 7; x − y = 3
> 더하면 2x = 10 // Add: 2x = 10
> x = 5, y = 2
? 2x + 3y = 12, 2x − y = 4 를 푸세요. // Solve 2x + 3y = 12, 2x − y = 4.
> 빼면 4y = 8 // Subtract: 4y = 8
> y = 2, x = 3
? 3x + 2y = 7, 2x − 3y = −4 를 푸세요. // Solve 3x + 2y = 7, 2x − 3y = −4.
> 첫 식 × 3 : 9x + 6y = 21 // First × 3: 9x + 6y = 21
> 둘째 식 × 2 : 4x − 6y = −8 // Second × 2: 4x − 6y = −8
> 더하면 13x = 13 → x = 1, y = 2 // Add: 13x = 13 → x = 1, y = 2
# 복잡한 연립방정식
+ 괄호는 풀고, 분수는 최소공배수를, 소수는 10이나 100을 곱해 정수로 바꿔요. // Expand brackets, clear fractions with the LCM, and clear decimals with 10 or 100.
+ A = B = C 꼴은 두 개씩 짝지어 식 두 개로 만들어요. // For A = B = C, pair them up to make two equations.
? {x|2} + {y|3} = 3, x − y = 1 을 푸세요. // Solve {x|2} + {y|3} = 3, x − y = 1.
> 6을 곱한다: 3x + 2y = 18 // Multiply by 6: 3x + 2y = 18
> x = y + 1 → 5y = 15
> y = 3, x = 4
? 0.1x + 0.2y = 0.8, x − 2y = 0 을 푸세요. // Solve 0.1x + 0.2y = 0.8, x − 2y = 0.
> 10을 곱한다: x + 2y = 8 // Multiply by 10: x + 2y = 8
> 더하면 2x = 8 // Add: 2x = 8
> x = 4, y = 2
? x + y = 2x − y = 6 을 푸세요. // Solve x + y = 2x − y = 6.
> x + y = 6,  2x − y = 6
> 더하면 3x = 12 // Add: 3x = 12
> x = 4, y = 2
# 해가 특별한 경우
+ 두 직선으로 생각해요. 겹치면 해가 무수히 많고, 평행하면 해가 없어요. // Think of two lines. If they coincide there are endless solutions; if parallel, none.
+ 비를 비교해요. x, y의 비가 같고 상수의 비만 다르면 해가 없어요. // Compare ratios. If x and y have the same ratio but the constants do not, there is no solution.
? x + y = 2, 2x + 2y = 4 의 해는? // How many solutions do x + y = 2, 2x + 2y = 4 have?
> 첫 식에 2를 곱하면 둘째 식과 같다 // Twice the first is the second
> 해가 무수히 많다 // Endless solutions
? x − 2y = 1, 3x − 6y = 5 의 해는? // How many solutions do x − 2y = 1, 3x − 6y = 5 have?
@ gr; -3,5,-3,3; P0.5,-0.5; P0.5,-0.833
> 첫 식에 3을 곱하면 3x − 6y = 3 // Three times the first: 3x − 6y = 3
> 3 ≠ 5 : 해가 없다 // 3 ≠ 5, so no solution
? ax + 4y = 6, x + 2y = 3 의 해가 무수히 많을 때 a는? // ax + 4y = 6, x + 2y = 3 have endless solutions. Find a.
> 둘째 식 × 2 : 2x + 4y = 6 // Second × 2: 2x + 4y = 6
> a = 2`;

  W.g2u5 = `
# 함수와 함숫값
+ x 하나를 넣으면 y가 딱 하나 나오는 기계예요. // A function is a machine: put in one x and exactly one y comes out.
+ f(3)은 "x 자리에 3을 넣은 값"이에요. f 곱하기 3이 아니에요. // f(3) means “the value when x is 3”, not f times 3.
? f(x) = 3x − 2 일 때 f(4)는? // If f(x) = 3x − 2, find f(4).
> 3 × 4 − 2 = 10
? f(x) = −2x + 5 이고 f(a) = −1 일 때 a는? // f(x) = −2x + 5 and f(a) = −1. Find a.
> −2a + 5 = −1
> a = 3
? "자연수 x의 약수 y"는 함수일까요? // Is “y is a factor of the natural number x” a function?
> x = 6 이면 y = 1, 2, 3, 6 // For x = 6, y can be 1, 2, 3 or 6
> y가 하나로 정해지지 않으므로 함수가 아니다 // y is not unique, so it is not a function
# 기울기
+ 기울기 = {y가 늘어난 양|x가 늘어난 양}. 오른쪽으로 1칸 갈 때 위로 몇 칸 가는지예요. // Slope = {change in y|change in x}: how far up for each step to the right.
+ 어느 두 점을 골라도 같아요. 그래서 직선이에요. // Any two points give the same value. That is what makes it a line.
? 두 점 (1, 2), (4, 11)을 지나는 직선의 기울기는? // Find the slope through (1, 2) and (4, 11).
@ gr; -1,6,-2,13; P3,-1; p1,2,(1,2); p4,11
> {11 − 2|4 − 1} = {9|3} = 3
? y = −2x + 1 에서 x가 3 늘면 y는? // In y = −2x + 1, x goes up by 3. What happens to y?
> −2 × 3 = −6
> 6만큼 줄어든다 // y goes down by 6
? 세 점 (0, 1), (2, 5), (5, k)가 한 직선 위에 있을 때 k는? // (0, 1), (2, 5), (5, k) lie on one line. Find k.
> {5 − 1|2 − 0} = 2
> 1 + 2 × 5 = 11
> k = 11
# x절편과 y절편
+ x절편은 y = 0 을, y절편은 x = 0 을 넣어요. // For the x-intercept put y = 0; for the y-intercept put x = 0.
+ 두 절편을 이으면 그래프를 가장 빨리 그릴 수 있어요. // Joining the two intercepts is the fastest way to draw the line.
? y = 2x − 6 의 x절편과 y절편은? // Find the intercepts of y = 2x − 6.
@ gr; -2,6,-8,4; P2,-6; p3,0,?; p0,-6
> 0 = 2x − 6 → x = 3
> y절편: −6 // y-intercept: −6
? x절편이 4, y절편이 3인 직선과 두 축으로 둘러싸인 넓이는? // A line has intercepts x = 4 and y = 3. Find the area it cuts off with the axes.
@ rt; 4; 3; 
> {1|2} × 4 × 3 = 6
? y = ax + 8 의 x절편이 −2 일 때 a는? // y = ax + 8 has x-intercept −2. Find a.
> −2a + 8 = 0
> a = 4
# 평행이동과 a, b의 부호
+ y = ax 를 위로 b만큼 옮기면 y = ax + b 예요. 기울기는 그대로. // Move y = ax up by b to get y = ax + b. The slope stays.
+ a > 0 이면 오른쪽 위로, b > 0 이면 y축의 위쪽에서 만나요. // a > 0 rises to the right; b > 0 crosses the y-axis above 0.
? y = 3x 를 아래로 4만큼 옮긴 식은? // Move y = 3x down by 4.
> y = 3x − 4
? 오른쪽 아래로 내려가고 y절편이 양수인 직선에서 a, b의 부호는? // A line falls to the right and has a positive y-intercept. Give the signs of a and b.
@ gr; -4,4,-3,5; P-1,2
> a < 0,  b > 0
? a > 0, b < 0 일 때 y = ax + b 가 지나지 않는 사분면은? // If a > 0 and b < 0, which quadrant does y = ax + b miss?
> 아래에서 시작해 오른쪽 위로 올라간다 // It crosses below 0 and rises to the right
> 제2사분면 // Quadrant II
# 직선의 식 구하기
+ 기울기를 알면 y = ax + b 에 한 점을 넣어 b를 구해요. // Once you know the slope, put one point into y = ax + b to find b.
+ 두 점만 알면 기울기부터! 평행하면 기울기가 같아요. // Given two points, find the slope first. Parallel lines have equal slopes.
? 기울기 2, 점 (1, 5)를 지나는 직선은? // Slope 2 through (1, 5)?
> 5 = 2 + b → b = 3
> y = 2x + 3
? 두 점 (−1, 4), (2, −2)를 지나는 직선은? // Which line passes through (−1, 4) and (2, −2)?
@ gr; -4,5,-4,6; P-2,2; p-1,4; p2,-2
> {−2 − 4|2 − (−1)} = −2
> 4 = 2 + b → b = 2
> y = −2x + 2
? 20 cm 양초가 10분에 2 cm씩 탑니다. x분 뒤 길이 y의 식은? // A 20 cm candle burns 2 cm every 10 minutes. Give its length y after x minutes.
> 1분에 0.2 cm 줄어든다 // It loses 0.2 cm a minute
> y = 20 − 0.2x
# 특별한 직선
+ x = a 는 세로로 선 직선, y = b 는 가로로 누운 직선이에요. // x = a stands upright; y = b lies flat.
+ 두 직선의 교점은 연립방정식의 해예요. // Where two lines cross is the solution of the system.
? 점 (3, −2)를 지나고 x축에 평행한 직선은? // Which line through (3, −2) is parallel to the x-axis?
@ gr; -2,6,-4,3; P0,-2; p3,-2
> y좌표가 늘 −2 // y is always −2
> y = −2
? 두 직선 y = x + 1, y = −x + 5 의 교점은? // Where do y = x + 1 and y = −x + 5 cross?
@ gr; -1,6,-1,6; P1,1; P-1,5; p2,3
> x + 1 = −x + 5 → x = 2
> (2, 3)
? 네 직선 x = 1, x = 4, y = 0, y = 5 로 둘러싸인 넓이는? // Find the area enclosed by x = 1, x = 4, y = 0, y = 5.
@ rc; 3; 5
> 가로 4 − 1 = 3, 세로 5 // Width 4 − 1 = 3, height 5
> 3 × 5 = 15`;

  W.g2u6 = `
# 이등변삼각형
+ 두 변이 같으면 밑각도 같고, 거꾸로 두 각이 같으면 두 변도 같아요. // Equal sides give equal base angles, and equal angles give equal sides.
+ 꼭지각의 이등분선은 밑변을 수직이등분해요. 반으로 접은 자국이에요. // The bisector of the top angle cuts the base in half at 90°: it is the fold line.
? 꼭지각이 40°인 이등변삼각형의 밑각은? // The top angle of an isosceles triangle is 40°. Find a base angle.
@ tri; 40°; ?; ?; ; ; ; iso
> (180° − 40°) ÷ 2 = 70°
? 밑각이 65°일 때 꼭지각은? // A base angle is 65°. Find the top angle.
> 180° − 2 × 65° = 50°
? AB = AC인 삼각형에서 꼭지각의 이등분선이 밑변과 D에서 만납니다. BC = 10 이면 BD는? // AB = AC and the bisector of ∠A meets BC at D. If BC = 10, find BD.
> 밑변을 이등분한다 // It halves the base
> 10 ÷ 2 = 5
# 직각삼각형의 합동
+ 빗변과 한 예각이 같으면 RHA, 빗변과 다른 한 변이 같으면 RHS 합동이에요. // Equal hypotenuse and one acute angle: RHA. Equal hypotenuse and one other side: RHS.
+ 각의 이등분선 위의 점에서 두 변까지의 거리는 같아요. // A point on an angle bisector is equally far from both sides.
? 두 직각삼각형의 빗변이 10, 한 예각이 35°로 같습니다. 합동 조건은? // Two right triangles both have hypotenuse 10 and an angle of 35°. Which condition?
@ rt; ; ; 10; 35°
> RHA 합동 // RHA
? 빗변이 13, 한 변이 5로 같은 두 직각삼각형은? // Two right triangles both have hypotenuse 13 and a side 5. Which condition?
> RHS 합동 // RHS
? 각의 이등분선 위의 점 P에서 한 변까지의 거리가 6입니다. 다른 변까지의 거리는? // P is on an angle bisector, 6 from one side. How far is it from the other side?
> RHA 합동이므로 두 거리가 같다 // By RHA the distances are equal
> 6
# 외심
+ 세 변의 수직이등분선이 만나는 점으로, 세 꼭짓점까지의 거리가 같아요. // It is where the perpendicular bisectors of the sides meet, equally far from the three vertices.
+ 직각삼각형의 외심은 빗변의 한가운데예요. // In a right triangle it is the midpoint of the hypotenuse.
? 외심 O에서 A까지의 거리가 7입니다. B까지의 거리는? // The circumcentre O is 7 from A. How far from B?
> 외접원의 반지름으로 같다 // Both are radii of the circumcircle
> 7
? 빗변이 12인 직각삼각형의 외접원의 반지름은? // A right triangle has hypotenuse 12. Find the circumradius.
@ rt; ; ; 12
> 12 ÷ 2 = 6
? 외심 O에 대해 ∠A = 50° 일 때 ∠BOC는? // O is the circumcentre and ∠A = 50°. Find ∠BOC.
@ ci; in; ?; 50°
> 중심각은 원주각의 2배 // The angle at the centre is twice the angle at the circle
> 100°
# 내심
+ 세 각의 이등분선이 만나는 점으로, 세 변까지의 거리가 같아요. // It is where the angle bisectors meet, equally far from the three sides.
+ 넓이 = {1|2} × 내접원의 반지름 × 둘레 // Area = {1|2} × inradius × perimeter
? 둘레 24, 내접원의 반지름 2인 삼각형의 넓이는? // Perimeter 24 and inradius 2. Find the area.
> {1|2} × 2 × 24 = 24
? 세 변이 3, 4, 5인 직각삼각형의 내접원의 반지름은? // Find the inradius of the 3, 4, 5 right triangle.
@ rt; 4; 3; 5
> 넓이 6 = {1|2} × r × 12 // Area 6 = {1|2} × r × 12
> r = 1
? 내심 I에 대해 ∠A = 60° 일 때 ∠BIC는? // I is the incentre and ∠A = 60°. Find ∠BIC.
> 90° + {1|2} × 60°
> 120°
# 평행사변형이 되는 조건
+ 두 쌍의 대변이 평행 / 같다, 두 쌍의 대각이 같다, 대각선이 서로 이등분, 한 쌍의 대변이 평행하고 같다. 다섯 가지예요. // Five tests: both pairs of sides parallel; both pairs equal; both pairs of angles equal; diagonals bisect each other; one pair both parallel and equal.
+ 이웃한 두 각의 합은 180°예요. // Neighbouring angles add to 180°.
? 평행사변형에서 한 각이 70°이면 이웃한 각은? // One angle of a parallelogram is 70°. Find the next one.
@ qd; par; ; ; 70°; ?
> 180° − 70° = 110°
? AB = DC = 5, AB와 DC가 평행한 사각형 ABCD는? // In ABCD, AB = DC = 5 and AB is parallel to DC. What is it?
> 한 쌍의 대변이 평행하고 길이가 같다 // One pair is parallel and equal
> 평행사변형 // A parallelogram
? 평행사변형 ABCD의 두 대각선이 O에서 만나고 AC = 14 입니다. AO는? // The diagonals of a parallelogram meet at O and AC = 14. Find AO.
> 대각선은 서로를 이등분한다 // The diagonals bisect each other
> 14 ÷ 2 = 7
# 여러 가지 사각형
+ 직사각형은 대각선의 길이가 같고, 마름모는 대각선이 수직이에요. 정사각형은 둘 다예요. // A rectangle has equal diagonals, a rhombus has perpendicular ones, and a square has both.
+ 마름모의 넓이는 두 대각선의 곱의 절반이에요. // The area of a rhombus is half the product of its diagonals.
? 두 대각선이 6, 8인 마름모의 넓이는? // A rhombus has diagonals 6 and 8. Find its area.
@ qd; rho
> {1|2} × 6 × 8 = 24
? 평행사변형에서 두 대각선의 길이가 같으면? // A parallelogram has equal diagonals. What is it?
@ qd; rec
> 직사각형 // A rectangle
? 등변사다리꼴에서 아래 밑각이 65°일 때 위쪽 각은? // An isosceles trapezium has a lower angle of 65°. Find an upper angle.
@ qd; trap; ; ; 65°
> 평행선 사이의 같은 쪽 안의 각의 합은 180° // Interior angles between parallels add to 180°
> 115°`;

  W.g2u7 = `
# 닮은 도형
+ 모양은 같고 크기만 달라요. 대응하는 각은 같고, 변의 비는 모두 같아요. // Same shape, different size. Matching angles are equal and all side ratios agree.
+ 닮음비를 쓸 때는 도형의 순서를 지켜요. // Keep the order of the shapes when writing the ratio.
? 닮은 두 삼각형의 대응변이 4와 6입니다. 닮음비는? // Matching sides are 4 and 6. Find the ratio.
> 4 : 6 = 2 : 3
? 닮음비가 2 : 3 이고 작은 쪽의 변이 8일 때 큰 쪽의 대응변은? // The ratio is 2 : 3 and the smaller side is 8. Find the larger.
@ sim; ,8,; ,?,
> 2 : 3 = 8 : x
> x = 24 ÷ 2 = 12
? 모든 정사각형은 서로 닮았을까요? 모든 직사각형은? // Are all squares similar? All rectangles?
> 정사각형: 각과 변의 비가 늘 같다 → 닮음 // Squares: angles and ratios always match → similar
> 직사각형: 가로세로의 비가 다를 수 있다 → 아님 // Rectangles: the shape can differ → not always
# 삼각형의 닮음 조건
+ SSS(세 변의 비), SAS(두 변의 비와 끼인각), AA(두 각). // SSS (three ratios), SAS (two ratios and the angle between), AA (two angles).
+ 겹쳐 있는 삼각형은 따로 떼어 같은 방향으로 그려 봐요. // Pull overlapping triangles apart and draw them facing the same way.
? 두 삼각형의 변이 3, 4, 5와 6, 8, 10입니다. 닮았을까요? // Triangles have sides 3, 4, 5 and 6, 8, 10. Similar?
> {6|3} = {8|4} = {10|5} = 2
> SSS 닮음 // Similar by SSS
? 두 각이 50°, 60°인 삼각형과 60°, 70°인 삼각형은? // One triangle has 50° and 60°, another 60° and 70°. Similar?
@ tri; 50°; 60°; ?
> 첫째의 나머지 각: 70°,  둘째의 나머지 각: 50° // Third angles: 70° and 50°
> AA 닮음 // Similar by AA
? △ABC에서 AB = 6, AC = 9이고 AB 위의 AD = 3, AC 위의 AE = 2 입니다. 닮은 삼각형은? // In △ABC, AB = 6, AC = 9, with D on AB (AD = 3) and E on AC (AE = 2). Which triangle is similar?
> AE : AB = 2 : 6 = 1 : 3,  AD : AC = 3 : 9 = 1 : 3
> ∠A는 공통 → △AED ∽ △ABC (SAS) // ∠A is shared → △AED ∽ △ABC (SAS)
# 직각삼각형 속의 닮음
+ 직각에서 빗변에 수선을 내리면 닮은 삼각형이 3개 생겨요. // Drop a perpendicular from the right angle to the hypotenuse and three similar triangles appear.
+ (수선)² = 나뉜 두 조각의 곱, (변)² = 자기 쪽 조각 × 빗변 // height² = product of the two pieces; side² = its own piece × the hypotenuse
? 빗변이 수선으로 4와 9로 나뉘었습니다. 수선의 길이 h는? // The foot of the height splits the hypotenuse into 4 and 9. Find the height h.
@ bar; 4:4; 9:9
> h^2 = 4 × 9 = 36
> h = 6
? 빗변의 조각이 3과 9일 때, 3 쪽의 변의 길이 x는? // The pieces are 3 and 9. Find the side x next to the 3.
> x^2 = 3 × (3 + 9) = 36
> x = 6
? 두 변이 6, 8, 빗변이 10인 직각삼각형의 빗변에 내린 높이는? // Legs 6, 8 and hypotenuse 10. Find the height to the hypotenuse.
@ rt; 8; 6; 10
> 넓이로: 6 × 8 = 10 × h // By area: 6 × 8 = 10 × h
> h = 4.8
# 평행선과 선분의 비
+ 삼각형의 한 변에 평행한 선은 다른 두 변을 같은 비로 나눠요. // A line parallel to one side divides the other two sides in the same ratio.
+ 각의 이등분선은 맞은편 변을 양옆 두 변의 비로 나눠요. // An angle bisector divides the opposite side in the ratio of the two sides beside it.
? DE ∥ BC, AD = 4, DB = 6, AE = 6 일 때 EC는? // DE ∥ BC, AD = 4, DB = 6, AE = 6. Find EC.
> 4 : 6 = 6 : x
> x = 36 ÷ 4 = 9
? DE ∥ BC, AD = 2, AB = 5, BC = 10 일 때 DE는? // DE ∥ BC, AD = 2, AB = 5, BC = 10. Find DE.
> 2 : 5 = x : 10
> x = 20 ÷ 5 = 4
? AB = 6, AC = 9, BC = 10 이고 AD가 ∠A의 이등분선일 때 BD는? // AB = 6, AC = 9, BC = 10 and AD bisects ∠A. Find BD.
@ tri; ; ; ; 10; 9; 6
> BD : DC = 6 : 9 = 2 : 3
> 10 × {2|5} = 4
# 무게중심
+ 세 중선이 만나는 점이에요. 중선을 꼭짓점 쪽부터 2 : 1 로 나눠요. // It is where the medians meet, cutting each one 2 : 1 from the vertex.
+ 세 중선은 삼각형을 넓이가 같은 6조각으로 나눠요. // The three medians cut the triangle into 6 pieces of equal area.
? 중선 AD = 12 이고 G가 무게중심일 때 AG는? // Median AD = 12 and G is the centroid. Find AG.
@ bar; 2:?; 1:GD
> 12 × {2|3} = 8
? GD = 5 일 때 중선 AD의 길이는? // GD = 5. Find the median AD.
> 5 × 3 = 15
? 삼각형의 넓이가 30일 때 △GBC의 넓이는? // The triangle has area 30. Find the area of △GBC.
> 6조각 중 2조각 // 2 of the 6 pieces
> 30 × {2|6} = 10
# 길이, 넓이, 부피의 비
+ 닮음비가 m : n 이면 넓이는 m² : n², 부피는 m³ : n³ 이에요. // If the ratio is m : n, areas are m² : n² and volumes m³ : n³.
+ 가로도 세로도 함께 커지기 때문에 제곱이 돼요. // Width and height both grow, hence the square.
? 닮음비가 2 : 5 일 때 넓이의 비는? // The ratio is 2 : 5. Find the ratio of areas.
> 2^2 : 5^2 = 4 : 25
? 닮은 두 컵의 높이가 3 : 4, 작은 컵의 부피가 270입니다. 큰 컵은? // Similar cups have heights 3 : 4 and the small one holds 270. How much does the large one hold?
> 부피의 비 27 : 64 // Volume ratio 27 : 64
> 270 × {64|27} = 640
? 반지름 20 cm 피자가 반지름 10 cm 피자의 2배 값이면 어느 쪽이 이득일까요? // A pizza of radius 20 cm costs twice as much as one of radius 10 cm. Which is the better buy?
> 넓이는 2^2 = 4배 // The area is 2^2 = 4 times
> 큰 피자 // The big one`;

  W.g2u8 = `
# 피타고라스 정리
+ 직각삼각형에서만 써요. 가장 긴 변(빗변)이 혼자 한쪽에 있어요. // It works only for right triangles. The longest side (hypotenuse) stands alone on one side.
+ 한 변을 구할 때는 빗변의 제곱에서 빼요. // To find a shorter side, subtract from the square of the hypotenuse.
? 두 변이 6, 8인 직각삼각형의 빗변은? // Legs 6 and 8. Find the hypotenuse.
@ rt; 8; 6; ?
> 6^2 + 8^2 = 100
> 10
? 빗변 17, 한 변 8일 때 나머지 변은? // Hypotenuse 17 and one leg 8. Find the other leg.
@ rt; ?; 8; 17
> 17^2 − 8^2 = 289 − 64 = 225
> 15
? 가로 12, 세로 5인 직사각형의 대각선은? // Find the diagonal of a 12 by 5 rectangle.
@ rc; 12; 5
> 12^2 + 5^2 = 169
> 13
# 자주 나오는 세 수
+ (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25)를 알아 두면 빨라요. // Knowing (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25) saves time.
+ 모두 같은 수를 곱해도 직각삼각형이에요. (6, 8, 10)처럼요. // Multiply all three by the same number and it still works, like (6, 8, 10).
? 두 변이 9, 12일 때 빗변은? // Legs 9 and 12. Find the hypotenuse.
> 3 × (3, 4, 5) 이다 // It is 3 × (3, 4, 5)
> 3 × 5 = 15
? 빗변 26, 한 변 10일 때 나머지 변은? // Hypotenuse 26 and a leg 10. Find the other.
@ rt; ?; 10; 26
> 2 × (5, 12, 13)
> 2 × 12 = 24
? 벽에서 7 m 떨어진 곳에 25 m 사다리를 놓았습니다. 닿는 높이는? // A 25 m ladder stands 7 m from a wall. How high does it reach?
> (7, 24, 25)
> 24 m
# 넓이로 보기
+ 빗변 위의 정사각형 넓이 = 나머지 두 변 위의 정사각형 넓이의 합 // The square on the hypotenuse equals the two squares on the legs together
+ 반원이나 정삼각형을 그려도 넓이의 관계는 똑같아요. // It works for half disks or equilateral triangles on the sides too.
? 두 변 위의 정사각형 넓이가 9, 16입니다. 빗변 위의 정사각형은? // The squares on the legs have areas 9 and 16. Find the square on the hypotenuse.
> 9 + 16 = 25
? 빗변 위의 정사각형이 50, 한 변 위의 정사각형이 14일 때 나머지는? // The square on the hypotenuse is 50 and one other is 14. Find the third.
> 50 − 14 = 36
? 위 문제에서 넓이 36인 정사각형 쪽 변의 길이는? // How long is the side whose square has area 36?
> 6 × 6 = 36
> 6
# 삼각형의 종류 판별
+ 가장 긴 변의 제곱과 나머지 두 제곱의 합을 비교해요. // Compare the square of the longest side with the sum of the other two squares.
+ 같으면 직각, 크면 둔각, 작으면 예각이에요. // Equal: right. Larger: obtuse. Smaller: acute.
? 세 변이 7, 24, 25인 삼각형은? // What kind of triangle has sides 7, 24, 25?
> 7^2 + 24^2 = 625 = 25^2
> 직각삼각형 // Right
? 4, 5, 7은? // And 4, 5, 7?
> 4^2 + 5^2 = 41,  7^2 = 49
> 49 > 41 : 둔각삼각형 // 49 > 41: obtuse
? 6, 7, 8은? // And 6, 7, 8?
> 6^2 + 7^2 = 85,  8^2 = 64
> 64 < 85 : 예각삼각형 // 64 < 85: acute
# 직각삼각형의 수선의 길이
+ 넓이를 두 가지로 재면 돼요: 두 변의 곱 = 빗변 × 높이 // Measure the area in two ways: product of the legs = hypotenuse × height
+ 피타고라스로 빗변을 먼저 구한 뒤 써요. // Find the hypotenuse first with Pythagoras.
? 두 변 3, 4인 직각삼각형에서 빗변에 내린 수선은? // Legs 3 and 4. Find the height to the hypotenuse.
@ rt; 4; 3; 5
> 3 × 4 = 5 × h
> h = 2.4
? 두 변 15, 20이면? // And legs 15 and 20?
> 빗변: 5 × 5 = 25 // Hypotenuse: 5 × 5 = 25
> h = 300 ÷ 25 = 12
? 빗변 13, 한 변 5인 직각삼각형의 빗변에 내린 수선은? // Hypotenuse 13 and one leg 5. Find the height to the hypotenuse.
> 나머지 변 12 // The other leg is 12
> h = {5 × 12|13} = {60|13}`;

  W.g2u9 = `
# 합의 법칙과 곱의 법칙
+ "또는"이고 동시에 일어나지 않으면 더하고, "그리고, 잇달아"이면 곱해요. // “Or” with no overlap: add. “And then”: multiply.
+ 나뭇가지 그림을 그려 보면 왜 곱하는지 보여요. // A tree diagram shows why we multiply.
? 티셔츠 4벌, 바지 3벌로 옷을 입는 방법은? // 4 T-shirts and 3 trousers. How many outfits?
> 4 × 3 = 12
? 주사위를 던져 3 이하 또는 6이 나오는 경우는? // Roll a die. In how many ways is it at most 3, or a 6?
> 3 + 1 = 4
? A에서 B로 가는 길 3개, B에서 C로 가는 길 2개, A에서 C로 바로 가는 길 1개. A에서 C로 가는 방법은? // 3 roads from A to B, 2 from B to C, and 1 direct road from A to C. How many ways from A to C?
> B를 거침: 3 × 2 = 6 // Through B: 3 × 2 = 6
> 6 + 1 = 7
# 줄 세우기
+ 첫 자리는 n명, 다음은 n − 1 명 … 하나씩 줄어요. // n choices for the first place, n − 1 for the next, and so on.
+ 이웃해야 하면 한 덩어리로 묶고, 묶음 안의 순서를 곱해요. // If some must stand together, tie them into one block and multiply by the orders inside.
? 4명을 한 줄로 세우는 방법은? // In how many ways can 4 people line up?
@ ce; 4,3,2,1; ×
> 4 × 3 × 2 × 1 = 24
? 5명 중 3명을 뽑아 한 줄로 세우는 방법은? // Choose 3 of 5 people and line them up. How many ways?
@ ce; 5,4,3; ×
> 5 × 4 × 3 = 60
? 부모와 아이 2명이 한 줄로 설 때 부모가 이웃하는 방법은? // Two parents and 2 children line up with the parents together. How many ways?
> 부모를 하나로 묶으면 3덩어리: 3 × 2 × 1 = 6 // Parents as one block makes 3 blocks: 3 × 2 × 1 = 6
> 부모끼리 자리 바꾸기: 6 × 2 = 12 // Parents can swap: 6 × 2 = 12
# 대표 뽑기
+ 자격이 다르면(회장, 부회장) 순서가 있고, 같으면(대표 2명) 순서가 없어요. // Different roles (president, vice-president) have order; the same role (2 representatives) does not.
+ 순서가 없으면 겹쳐 센 만큼 나눠요. // Without order, divide by the number of repeats.
? 6명 중 회장과 부회장을 뽑는 방법은? // Choose a president and vice-president from 6. How many ways?
> 6 × 5 = 30
? 6명 중 대표 2명을 뽑는 방법은? // Choose 2 representatives from 6. How many ways?
> {6 × 5|2} = 15
? 8개 팀이 서로 한 번씩 모두 경기하면 몇 경기? // 8 teams each play every other team once. How many games?
> 두 팀 고르기: {8 × 7|2} = 28 // Choose two teams: {8 × 7|2} = 28
# 확률의 성질
+ 확률은 0과 1 사이. 반드시 일어나면 1, 절대 안 일어나면 0이에요. // A probability is between 0 and 1: certain is 1, impossible is 0.
+ "적어도 하나"는 1에서 "하나도 없는" 확률을 빼면 쉬워요. // For “at least one”, subtract the chance of “none” from 1.
? 비가 올 확률이 0.3일 때 오지 않을 확률은? // The chance of rain is 0.3. Find the chance of no rain.
@ bar; 3:0.3; 7:?
> 1 − 0.3 = 0.7
? 주사위 한 개를 던져 7이 나올 확률은? // Find the chance of rolling a 7 on one die.
> 7은 나올 수 없다 // It cannot happen
> 0
? 동전 3개를 던져 적어도 하나가 앞면일 확률은? // Toss 3 coins. Find the chance of at least one head.
> 모두 뒷면: {1|2} × {1|2} × {1|2} = {1|8} // All tails: {1|2} × {1|2} × {1|2} = {1|8}
> 1 − {1|8} = {7|8}
# 연속하여 뽑기
+ 꺼낸 것을 다시 넣으면 확률이 그대로, 넣지 않으면 전체도 줄고 그 색도 줄 수 있어요. // Put it back and the chances stay the same; keep it out and the numbers shrink.
+ 잇달아 일어나는 확률은 곱해요. // For one event after another, multiply.
? 빨강 3개, 파랑 2개에서 넣지 않고 2개를 꺼낼 때 모두 빨강일 확률은? // From 3 red and 2 blue, draw 2 without replacement. Chance both are red?
@ tr; {3|5}; {2|5}; {2|4}; {2|4}; {3|4}; {1|4}
> {3|5} × {2|4} = {3|10}
? 위에서 꺼낸 공을 다시 넣는다면? // What if the first ball is put back?
> {3|5} × {3|5} = {9|25}
? 제비 10개 중 당첨이 2개입니다. A가 먼저, B가 나중에 뽑을 때(넣지 않음) B가 당첨될 확률은? // 2 of 10 tickets win. A draws first, then B without replacement. Chance that B wins?
> A 당첨 후: {2|10} × {1|9} = {2|90},  A 꽝 후: {8|10} × {2|9} = {16|90} // After A wins: {2|10} × {1|9} = {2|90}, after A loses: {8|10} × {2|9} = {16|90}
> {18|90} = {1|5} : A와 같다! // {18|90} = {1|5}: the same as A!`;
})(typeof window !== 'undefined' ? window : globalThis);
