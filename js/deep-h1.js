/* 고1 심화 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.deepText;

  W.h1u1 = `
# 비밀번호를 셋이 나누어 지키는 법 // Three keys for one secret
@ gr; -0.6,4.8,-3,22; P2,-3,7; p0,7,비밀//secret; p1,6; p2,9; p3,16; x1; x2; x3; x4; y7 :: 이차식은 세 점을 알면 하나로 정해진다. y절편이 비밀 수 // Three points fix one quadratic. Its y-intercept is the secret
k 3,4
~ 금고 비밀번호를 여러 명에게 나누어 맡기고 싶어요. 셋이 모이면 열리지만 둘만으로는 아무것도 알 수 없게요. 다항식이 그 일을 해내요. // You want to split a safe code among several people, so that any three can open it but two learn nothing. A polynomial can do it.
? 이차식 f(x)의 상수항이 비밀 수입니다. 세 사람이 f(1) = 6, f(2) = 9, f(3) = 16이라는 조각을 가지고 있을 때 비밀 수를 구하세요. // The secret is the constant term of a quadratic f(x). Three people hold f(1) = 6, f(2) = 9 and f(3) = 16. Find the secret.
- f(1) = 6이므로 f(x)를 x − 1로 나눈 나머지는 6이다 // f(1) = 6, so dividing f(x) by x − 1 leaves 6
- f(x) = 6 + a(x − 1) + b(x − 1)(x − 2)로 놓으면 하나씩 풀린다 // Write f(x) = 6 + a(x − 1) + b(x − 1)(x − 2) and the unknowns come one at a time
> f(2) = 6 + a = 9 → a = 3
> f(3) = 6 + 2a + 2b = 16 → b = 2
> f(x) = 6 + 3(x − 1) + 2(x − 1)(x − 2)
> f(0) = 6 − 3 + 4 = 7 :: 비밀 수는 7. f(x) = 2x^2 − 3x + 7 // The secret is 7, and f(x) = 2x^2 − 3x + 7
^ f(3) = 18 − 9 + 7 = 16으로 맞아요. // f(3) = 18 − 9 + 7 = 16, as given.
? 두 사람의 조각 f(1) = 6, f(2) = 9만 알 때 비밀 수가 100일 수도 있을까요? // Knowing only f(1) = 6 and f(2) = 9, could the secret be 100?
> f(0) = 6 − 3 + 2b = 3 + 2b = 100
> b = 48.5 :: 그런 이차식이 있다. 어떤 수도 될 수 있으니 두 조각으로는 아무것도 알 수 없다 // Such a quadratic exists. Any number is possible, so two pieces reveal nothing
? 다섯 명이 모여야 열리게 하려면 몇 차 다항식을 써야 할까요? // To require five people, what degree should the polynomial have?
> n차 다항식의 계수는 n + 1개 || Degree n has n + 1 coefficients
> n + 1 = 5 → n = 4 :: 사차식 // A quartic
! 조각을 두 개 알면 비밀에 절반쯤 다가간 것이다 :: 이차식에서는 두 조각을 알아도 상수항이 어떤 수든 될 수 있다 // With two pieces you are halfway to the secret :: For a quadratic, two pieces still allow any constant term at all
* n차 다항식은 n + 1개의 점으로 하나로 정해진다. // A polynomial of degree n is fixed by n + 1 points.
---
: 은행 금고를 한 사람이 혼자 열 수 있으면 위험해요. 세 명이 모여야만 열리게 하고 싶어요. // One person able to open a bank safe alone is dangerous. We want it to open only when three people meet.
? 비밀 수를 세 조각으로 자르면 될까요? // Could we just cut the code into three pieces?
: 그러면 한 조각만 알아도 비밀번호의 일부가 새어 나가요. 더 좋은 방법이 있어요. // Then each piece leaks part of the code. There is a better way.
$ f(x) = 2x^2 − 3x + 7 :: 비밀 수 칠을 이차식의 상수항에 숨겨요. // Hide the secret, seven, as the constant term of a quadratic.
$ (1, 6), (2, 9), (3, 16) :: 그리고 그래프 위의 점을 한 사람에게 하나씩 나누어 줘요. // Then hand each person one point of the graph.
: 세 점이 모이면 포물선이 딱 하나로 정해져요. 와이축과 만나는 곳이 비밀 수예요. // Three points settle the parabola, and where it crosses the y-axis is the secret.
: 두 점만으로는 포물선을 수없이 많이 그릴 수 있어요. 그래서 아무것도 알 수 없죠. // Through only two points there are endless parabolas, so two people learn nothing at all.
: 이것이 천구백칠십구년에 샤미르가 만든 비밀 분산이에요. 지금도 중요한 열쇠를 지키는 데 쓰인답니다. // This is Shamir's secret sharing, from nineteen seventy-nine. It still guards important keys today.
# 배수 판정법을 다항식으로 증명하기 // Divisibility tests are remainder theorems
@ tb; 자릿수//digits,7,2,9,1,4/x = 10,x^4,x^3,x^2,x,1/9로 나누면//mod 9,1,1,1,1,1/11로 나누면//mod 11,1,−1,1,−1,1 :: 72914 = 7x^4 + 2x^3 + 9x^2 + x + 4에 x = 10 // 72914 is 7x^4 + 2x^3 + 9x^2 + x + 4 at x = 10
k 3,4
~ 숫자를 모두 더해 9의 배수이면 그 수도 9의 배수예요. 어릴 때 외운 이 규칙, 사실은 나머지정리랍니다. // If the digits add to a multiple of 9, so is the number. That old rule is really the remainder theorem in disguise.
? 다항식의 나머지정리를 이용해 72914를 9로 나눈 나머지와 11로 나눈 나머지를 구하세요. // Use the remainder theorem to find the remainders when 72914 is divided by 9 and by 11.
- 72914를 x = 10에서의 다항식 값으로 본다 // See 72914 as the value of a polynomial at x = 10
- 9 = x − 1, 11 = x + 1 // 9 is x − 1 and 11 is x + 1
> f(x) = 7x^4 + 2x^3 + 9x^2 + x + 4
> f(x) = (x − 1)Q(x) + f(1) → 72914 = 9 × Q(10) + 23
> 23 = 9 × 2 + 5 → 5 :: 9로 나눈 나머지. f(1)은 각 자리 숫자의 합 // The remainder by 9. f(1) is the digit sum
> f(−1) = 7 − 2 + 9 − 1 + 4 = 17 :: x + 1로 나눈 나머지. 숫자를 번갈아 빼고 더한 값 // The remainder by x + 1: the alternating digit sum
> 17 = 11 + 6 → 6 :: 11로 나눈 나머지 // The remainder by 11
^ 72914 = 9 × 8101 + 5이고 72914 = 11 × 6628 + 6이에요. // 72914 = 9 × 8101 + 5 and 72914 = 11 × 6628 + 6.
? 다섯 자리 수 4a37b가 9와 11로 모두 나누어떨어질 때 a, b는? // The five-digit number 4a37b is divisible by both 9 and 11. Find a and b.
> 4 + a + 3 + 7 + b = 14 + a + b → a + b = 4 또는 13 || 14 + a + b → a + b = 4 or 13
> 4 − a + 3 − 7 + b = b − a → b − a = 0 또는 ±11 || b − a = 0 or ±11 :: 한 자리 숫자이므로 b = a // They are single digits, so b = a
> a = b = 2 :: 42372 = 99 × 428
? 오진법의 수 243(5)을 4로 나눈 나머지는? (243(5) = 2·5^2 + 4·5 + 3) // What is the remainder when the base-5 number 243 is divided by 4? (It means 2·5^2 + 4·5 + 3.)
> 4 = x − 1, x = 5 :: 오진법에서는 4가 9의 역할을 한다 // In base 5, the number 4 plays the part of 9
> 2 + 4 + 3 = 9 → 1 :: 나머지 1. 실제로 73 = 4 × 18 + 1 // Remainder 1. Indeed 73 = 4 × 18 + 1
! 숫자의 합 23이 나머지이다 :: 나머지는 나누는 수보다 작아야 한다. 23을 9로 한 번 더 나누어 5 // The digit sum 23 is the remainder :: A remainder must be smaller than the divisor. Divide 23 by 9 again to get 5
* 십진법의 수는 x = 10을 넣은 다항식이다. // A decimal number is a polynomial with x = 10 put in.
---
: 구의 배수인지 알려면 숫자를 모두 더해 보면 돼요. 그런데 왜 그럴까요? // To test for multiples of nine you add the digits. But why does it work?
$ 72914 = 7x^4 + 2x^3 + 9x^2 + x + 4 :: 엑스에 십을 넣으면 우리가 쓰는 수가 돼요. 수는 사실 다항식이었던 거예요. // Put ten in for x and you get the number. Every number was a polynomial all along.
? 그럼 구는 엑스로 어떻게 쓸까요? // Then how do we write nine with x?
$ 9 = x − 1 :: 십보다 일 작은 수니까 엑스 빼기 일. // One less than ten, so x minus one.
: 엑스 빼기 일로 나눈 나머지는 엑스에 일을 넣은 값이에요. 바로 나머지정리죠. // Dividing by x minus one leaves the value at one. That is the remainder theorem.
$ f(1) = 7 + 2 + 9 + 1 + 4 = 23 :: 일을 넣으면 계수의 합, 곧 숫자의 합이 나와요. // Putting in one gives the sum of the coefficients, which is the digit sum.
$ 11 = x + 1 :: 십일은 엑스 더하기 일. 이번에는 음수 일을 넣어서 번갈아 빼고 더해요. // Eleven is x plus one, so put in negative one and the signs alternate.
: 초등학교 때 외운 규칙 두 개가 같은 정리 하나에서 나왔네요. // Two rules from elementary school, and one theorem behind them both.
`;

  W.h1u2 = `
# 세제곱해서 1이 되는 세 수 // The three cube roots of 1
@ gr; -1.7,1.7,-1.5,1.5; =; O0,0,1,1; s1,0,-0.5,0.866,-0.5,-0.866,1,0; p1,0; p-0.5,0.866; p-0.5,-0.866; n1.3,0.2,1; n-0.8,1.1,ω; n-0.85,-1.1,ω^2 :: 복소평면에 찍으면 정삼각형이 된다 // Plotted on the complex plane they form an equilateral triangle
k 1,2,4
~ x^3 = 1의 답이 1 하나뿐일까요? 삼차방정식이니 답이 셋이어야 해요. 숨은 두 답은 허수이고, 놀랍도록 질서 있게 움직여요. // Is 1 the only answer to x^3 = 1? A cubic should have three. The other two are complex, and they behave with remarkable order.
? x^3 = 1의 한 허근을 ω라 할 때 ω^2024 + ω^2025 + ω^2026의 값을 구하세요. // Let ω be a non-real root of x^3 = 1. Find ω^2024 + ω^2025 + ω^2026.
- 인수분해하여 ω가 만족하는 간단한 식을 찾는다 // Factor to find a simple equation for ω
- ω^3 = 1이므로 지수를 3으로 나눈 나머지만 남긴다 // Since ω^3 = 1, keep only the exponent's remainder by 3
> x^3 − 1 = (x − 1)(x^2 + x + 1)
> ω^2 + ω + 1 = 0,  ω^3 = 1
> 2024 = 3 × 674 + 2 → ω^2024 = ω^2
> ω^2025 = 1, ω^2026 = ω
> ω^2 + 1 + ω = 0 :: 이어지는 세 거듭제곱의 합은 언제나 0 // Any three powers in a row add to 0
^ ω = {−1 + √(3)i|2} 를 제곱하면 {−1 − √(3)i|2}, 곧 켤레복소수예요. 둘을 더하면 −1이죠. // Squaring ω = {−1 + √(3)i|2} gives {−1 − √(3)i|2}, its conjugate. The two add to −1.
? (1 + ω)^6의 값은? // What is (1 + ω)^6?
> 1 + ω = −ω^2
> (−ω^2)^6 = ω^12 = 1
? x^2 + x + 1이 x^10 + x^5 + 1의 인수임을 보이세요. // Show that x^2 + x + 1 is a factor of x^10 + x^5 + 1.
> x = ω → ω^10 + ω^5 + 1 = ω + ω^2 + 1 = 0
> x = ω^2 → ω^20 + ω^10 + 1 = ω^2 + ω + 1 = 0 :: 두 근을 모두 넣어 0이므로 인수이다 // Both roots give 0, so it is a factor
! ω^3 = 1이니 ω = 1 :: 실수라면 그렇지만 ω는 허수이다. ω^2 + ω + 1 = 0을 만족한다 // ω^3 = 1, so ω = 1 :: True for real numbers, but ω is not real. It satisfies ω^2 + ω + 1 = 0
* ω^3 = 1과 ω^2 + ω + 1 = 0, 이 두 식이면 아무리 높은 거듭제곱도 풀린다. // With ω^3 = 1 and ω^2 + ω + 1 = 0, any power can be tamed.
---
: 세 번 곱해서 일이 되는 수를 찾아봐요. 일은 당연히 되죠. 그런데 둘이 더 있어요. // Find numbers whose cube is one. One itself, of course. But there are two more.
$ (x − 1)(x^2 + x + 1) = 0 :: 인수분해하면 숨어 있던 이차방정식이 보여요. // Factor, and a hidden quadratic appears.
: 판별식이 음수라 근은 허수예요. 그중 하나를 오메가라고 불러요. // Its discriminant is negative, so the roots are not real. Call one of them omega.
$ 1, ω, ω^2 :: 이 셋을 좌표에 찍으면 정삼각형이 돼요. // Plot these three and you get an equilateral triangle.
? 오메가를 한 번 더 곱하면 어디로 갈까요? // Multiply by omega once more. Where do you land?
: 다시 일로 돌아와요. 삼각형의 꼭짓점을 빙글빙글 도는 셈이에요. // Back at one. You simply walk around the corners of the triangle.
$ 2024 = 3 × 674 + 2 :: 그래서 이천 제곱이 넘어도 삼으로 나눈 나머지만 보면 돼요. // So even a power beyond two thousand needs only its remainder by three.
: 이어지는 셋을 더하면 언제나 영이에요. 삼각형의 한가운데가 원점이니까요. // Three in a row always add to zero, because the centre of the triangle is the origin.
# 미분 없이 최댓값 찾기, 판별식 작전 // Finding a maximum with the discriminant
@ gr; -5.5,5.5,-2.7,2.7; s-5.5,-0.704,-5.333,-0.7245,-5.167,-0.7462,-5,-0.7692,-4.833,-0.7936,-4.667,-0.8195,-4.5,-0.8471,-4.333,-0.8764,-4.167,-0.9077,-4,-0.9412,-3.833,-0.977,-3.667,-1.0154,-3.5,-1.0566,-3.333,-1.1009,-3.167,-1.1486,-3,-1.2,-2.833,-1.2554,-2.667,-1.3151,-2.5,-1.3793,-2.333,-1.4483,-2.167,-1.522,-2,-1.6,-1.833,-1.6815,-1.667,-1.7647,-1.5,-1.8462,-1.333,-1.92,-1.167,-1.9765,-1,-2,-0.833,-1.9672,-0.667,-1.8462,-0.5,-1.6,-0.333,-1.2,-0.167,-0.6486,0,0,0.167,0.6486,0.333,1.2,0.5,1.6,0.667,1.8462,0.833,1.9672,1,2,1.167,1.9765,1.333,1.92,1.5,1.8462,1.667,1.7647,1.833,1.6815,2,1.6,2.167,1.522,2.333,1.4483,2.5,1.3793,2.667,1.3151,2.833,1.2554,3,1.2,3.167,1.1486,3.333,1.1009,3.5,1.0566,3.667,1.0154,3.833,0.977,4,0.9412,4.167,0.9077,4.333,0.8764,4.5,0.8471,4.667,0.8195,4.833,0.7936,5,0.7692,5.167,0.7462,5.333,0.7245,5.5,0.704; p1,2; p-1,-2; d-5.5,2,5.5,2; d-5.5,-2,5.5,-2; x1; y2 :: y = {4x|x^2 + 1} 은 −2와 2 사이에 갇혀 있다 // y = {4x|x^2 + 1} is trapped between −2 and 2
k 3,5,6
~ 약을 먹고 x시간 뒤 핏속의 농도가 y = {4x|x^2 + 1} 이라고 해요. 가장 진할 때는 언제일까요? 이차함수가 아니어서 꼭짓점 공식이 통하지 않아요. // After x hours a medicine has concentration y = {4x|x^2 + 1}. When is it strongest? It is not a quadratic, so the vertex formula is no help.
? x가 실수일 때 y = {4x|x^2 + 1} 의 최댓값과 최솟값을 구하세요. // For real x, find the maximum and minimum of y = {4x|x^2 + 1}.
- "y가 이 값을 가질 수 있는가?"를 "실수 x가 있는가?"로 바꾼다 // Turn "can y take this value?" into "is there a real x?"
- x에 대한 이차방정식으로 고쳐 판별식을 쓴다 // Rewrite as a quadratic in x and use the discriminant
> yx^2 − 4x + y = 0 :: 양변에 x^2 + 1을 곱해 정리한다. x^2 + 1은 0이 아니다 // Multiply by x^2 + 1, which is never 0
> D = 16 − 4y^2 ≥ 0 :: y가 0이 아닐 때 실근이 있을 조건. y = 0은 x = 0에서 된다 // The condition for real roots when y is not 0. y = 0 happens at x = 0
> −2 ≤ y ≤ 2
> 최댓값 2 (x = 1), 최솟값 −2 (x = −1) || Maximum 2 (x = 1), minimum −2 (x = −1)
^ x = 1을 넣으면 {4|2} = 2. 그리고 y ≤ 2는 2(x − 1)^2 ≥ 0과 같은 말이에요. // At x = 1: {4|2} = 2. And y ≤ 2 says the same as 2(x − 1)^2 ≥ 0.
? y = {x^2 − x + 1|x^2 + x + 1} 의 값의 범위는? // Find the range of y = {x^2 − x + 1|x^2 + x + 1}.
> (y − 1)x^2 + (y + 1)x + (y − 1) = 0
> D = (y + 1)^2 − 4(y − 1)^2 = (3y − 1)(3 − y) ≥ 0
> {1|3} ≤ y ≤ 3
? 실수 x, y가 x^2 + xy + y^2 = 3을 만족할 때 x의 최댓값은? // Real numbers x and y satisfy x^2 + xy + y^2 = 3. What is the greatest x?
> y^2 + xy + (x^2 − 3) = 0 :: y에 대한 이차방정식 // A quadratic in y
> D = x^2 − 4(x^2 − 3) ≥ 0 → x^2 ≤ 4
> x = 2 :: 이때 y = −1 // Then y = −1
! 분모가 커지면 y는 작아지니 분모가 가장 작은 x = 0에서 최대 :: x = 0이면 분자도 0이라 y = 0이다 // A small bottom makes y big, so the maximum is at x = 0 :: At x = 0 the top is 0 too, so y = 0
* y가 될 수 있는 값 = 실근 x가 있게 하는 y의 값. // The values y can take are exactly those for which a real x exists.
---
: 약의 농도가 가장 높아지는 때를 알고 싶어요. 그런데 식이 분수라서 꼭짓점을 찾을 수가 없네요. // We want the moment when the medicine is strongest, but the formula is a fraction and has no vertex to read off.
: 질문을 뒤집어 볼게요. 와이가 삼이 될 수 있을까요? // So flip the question. Could y ever be three?
$ 3x^2 − 4x + 3 = 0 :: 와이에 삼을 넣고 정리하면 엑스의 이차방정식이 돼요. // Put three in for y and tidy up. It becomes a quadratic in x.
? 이 방정식에 실근이 있나요? // Does it have a real root?
$ D = 16 − 36 < 0 :: 판별식이 음수라 없어요. 그러니 와이는 절대로 삼이 될 수 없어요. // The discriminant is negative, so no. y can never be three.
$ 16 − 4y^2 ≥ 0 :: 이제 삼 대신 와이를 그대로 두고 물어봐요. 실근이 있으려면 이래야 해요. // Now keep y as a letter and ask the same thing. This is what real roots demand.
: 풀면 와이는 음수 이부터 이까지. 가장 진한 농도는 이, 한 시간 뒤예요. // So y runs from negative two to two. The strongest is two, after one hour.
: 근이 있는지 묻는 도구가 최댓값을 찾아 줬어요. 질문을 뒤집는 힘이죠. // A tool that asks whether roots exist has found a maximum for us. That is the power of flipping a question.
`;

  W.h1u3 = `
# 계단 오르기와 피보나치 수 // Climbing stairs and Fibonacci numbers
@ tb; 칸 수//steps,1,2,3,4,5,6,7,8/방법//ways,1,2,3,5,8,13,21,34 :: 계단의 칸 수에 따른 오르는 방법의 수. 앞의 두 수를 더하면 다음 수 // Ways to climb for each number of steps. Each is the sum of the two before
k 1,4
~ 계단을 한 번에 한 칸 또는 두 칸씩 올라요. 10칸짜리 계단을 오르는 방법은 몇 가지일까요? 하나하나 세다가는 끝이 없어요. // You climb one or two steps at a time. In how many ways can you climb 10 steps? Listing them would take forever.
? 한 번에 한 칸 또는 두 칸씩 10칸을 오르는 방법의 수를 구하세요. // In how many ways can you climb 10 steps taking 1 or 2 at a time?
- 마지막 걸음이 한 칸인지 두 칸인지로 나눈다 // Split by the last move: one step or two
- 두 경우는 동시에 일어나지 않으므로 더한다 // The two cases cannot both happen, so add
> a₁ = 1, a₂ = 2
> aₙ = aₙ₋₁ + aₙ₋₂ :: 마지막이 한 칸이면 그 전까지 n − 1칸, 두 칸이면 n − 2칸 // A last single leaves n − 1 steps, a last double leaves n − 2
> 1, 2, 3, 5, 8, 13, 21, 34, 55, 89
> a₁₀ = 89
^ 조합으로 세어도 1 + 9 + 28 + 35 + 15 + 1 = 89예요. 두 칸 걸음이 0번, 1번, …, 5번일 때죠. // Counting with combinations gives 1 + 9 + 28 + 35 + 15 + 1 = 89 for 0, 1, …, 5 double steps.
? 5칸째 계단이 부서져 밟을 수 없다면 10칸을 오르는 방법은? // If step 5 is broken and cannot be used, how many ways are there?
> 4칸까지: 5가지 || Up to step 4: 5 ways
> 4 → 6 :: 두 칸으로 건너뛸 수밖에 없다 // You must jump over with a double step
> 남은 4칸: 5가지 → 5 × 5 = 25 || The last 4 steps: 5 ways → 5 × 5 = 25
? 0과 1을 8개 늘어놓을 때 1이 이웃하지 않는 배열은 몇 가지일까요? // How many strings of eight 0s and 1s have no two 1s side by side?
> b₁ = 2, b₂ = 3, bₙ = bₙ₋₁ + bₙ₋₂ :: 끝이 0이면 앞은 자유, 끝이 1이면 그 앞은 0 // Ending in 0 leaves the rest free. Ending in 1 forces a 0 before it
> 2, 3, 5, 8, 13, 21, 34, 55
! 걸음마다 두 가지씩 고르니 2^10 = 1024가지 :: 걸음 수가 정해져 있지 않고, 합이 꼭 10이어야 한다 // Two choices per move, so 2^10 = 1024 :: The number of moves is not fixed, and they must total exactly 10
* 마지막 한 걸음으로 나누면 큰 문제가 작은 문제의 합이 된다. // Split by the last move and a big problem becomes a sum of smaller ones.
---
: 한 칸, 두 칸, 한 칸, 한 칸. 계단을 오르는 방법은 생각보다 많아요. // One step, two steps, one, one. There are more ways up a staircase than you think.
$ 1, 2, 3, 5 :: 네 칸까지는 직접 세어 볼 수 있어요. 하나, 둘, 셋, 다섯. // Up to four steps you can list them: one, two, three, five.
? 다섯 칸은 몇 가지일까요? 처음부터 다시 세야 할까요? // And five steps? Must we count again from scratch?
: 마지막 걸음만 생각해요. 꼭대기에 닿기 바로 전에는 넷째 칸이나 셋째 칸에 있었겠죠. // Think only of the last move. Just before the top you stood on step four or step three.
$ 5 + 3 = 8 :: 넷째 칸까지 온 다섯 가지와 셋째 칸까지 온 세 가지를 더하면 끝. // Five ways to reach step four, three ways to reach step three. Add them.
: 이 규칙을 열 칸까지 되풀이해요. 덧셈만 하면 돼요. // Repeat the rule up to ten steps. It is nothing but addition.
$ 89 :: 여든아홉 가지예요. // Eighty-nine ways.
: 앞의 두 수를 더해 만든 이 수들을 피보나치 수라고 해요. 토끼와 꽃잎과 컴퓨터 과학에도 나온답니다. // Numbers built by adding the previous two are the Fibonacci numbers. They turn up in rabbits, petals and computer science.
# 모두가 남의 선물을 받을 확률은? // What if nobody gets their own gift?
@ tb; 사람 수//people,1,2,3,4,5,6/모두 어긋남//no match,0,1,2,9,44,265/전체//all,1,2,6,24,120,720 :: 사람이 늘어도 비율은 0.368쯤에 머문다 // As people increase, the share settles near 0.368
k 1,2,5
~ 5명이 선물 바꾸기를 해요. 아무도 자기 선물을 뽑지 않아야 성공이에요. 성공할 확률은 얼마나 될까요? // Five people swap gifts by drawing. It works only if nobody draws their own. How likely is success?
? 5명 모두 다른 사람의 선물을 받는 경우의 수를 구하세요. // In how many ways can all five people receive someone else's gift?
- 여사건을 쓰되 겹쳐 뺀 것을 다시 더한다 // Use the complement, but add back what was removed twice
- k명을 정해 자기 것을 받게 하면 나머지는 마음대로 놓인다 // Fix k people with their own gift and the others are free
> 5! = 120
> − 5 × 24 + 10 × 6 − 10 × 2 + 5 × 1 − 1 :: 5명 중 1, 2, 3, 4, 5명이 자기 것을 받는 경우를 번갈아 빼고 더한다 // Subtract and add for 1, 2, 3, 4, 5 fixed people
> 120 − 120 + 60 − 20 + 5 − 1 = 44
^ {44|120} 은 약 0.367이에요. 세 번에 한 번쯤만 성공해요. // {44|120} is about 0.367, so it works only about one time in three.
? 5명 가운데 꼭 2명만 자기 선물을 받는 경우의 수는? // In how many ways do exactly 2 of the 5 get their own gift?
> 10 × 2 = 20 :: 2명을 고르고, 나머지 3명은 모두 어긋난다(2가지) // Choose the 2, then the other 3 must all miss (2 ways)
? n명의 경우의 수 Dₙ은 Dₙ = (n − 1)(Dₙ₋₁ + Dₙ₋₂)를 만족해요. D₆을 구하세요. // The count Dₙ for n people satisfies Dₙ = (n − 1)(Dₙ₋₁ + Dₙ₋₂). Find D₆.
> D₆ = 5 × (44 + 9) = 265
! 5 × 24 = 120을 빼면 0이니 불가능하다 :: 두 명이 함께 자기 것을 받는 경우를 두 번 뺐다. 다시 더해야 한다 // Subtracting 5 × 24 = 120 leaves 0, so it is impossible :: Cases with two matches were removed twice and must be added back
* 빼고, 더하고, 다시 뺀다. 겹친 만큼 바로잡는 것이 포함과 배제이다. // Subtract, add, subtract again. Correcting for overlaps is inclusion and exclusion.
---
: 선물 바꾸기를 했는데 내가 내 선물을 뽑으면 김이 빠지죠. 얼마나 자주 일어날까요? // Nothing is duller than drawing your own gift in a swap. How often does it happen?
$ 5! = 120 :: 다섯 명이 선물을 나누는 방법은 모두 백이십 가지예요. // Five people can receive the gifts in a hundred twenty ways.
: 여기서 누군가 자기 것을 받는 경우를 빼면 돼요. // From these, take away the cases where someone gets their own.
? 한 사람마다 스물네 가지니까 다섯 배를 빼면 영이 되는데요? // Each person accounts for twenty-four, and five times that leaves zero. What went wrong?
: 두 사람이 함께 자기 것을 받은 경우를 두 번 뺐기 때문이에요. 그만큼 다시 더해요. // Cases where two people match were removed twice. So put them back.
$ 120 − 120 + 60 − 20 + 5 − 1 = 44 :: 빼고 더하기를 되풀이하면 마흔네 가지가 남아요. // Keep correcting, and forty-four remain.
: 비율로는 삼분의 일이 조금 넘어요. // That is a little over a third.
: 놀라운 것은 백 명이 해도 이 비율이 거의 그대로라는 거예요. 궁금하면 자연상수 이를 배울 때 다시 만나요. // The surprise is that with a hundred people the share hardly changes. You will meet the reason again when you study the number e.
`;

  W.h1u4 = `
# 행렬로 잠그고 행렬로 여는 비밀 편지 // Locking and unlocking a message with matrices
@ tb; 글자//letters,숫자//numbers,잠근 수//locked/M · A,13 · 1,27 · 14/T · H,20 · 8,48 · 28 :: A = 1, B = 2, …, Z = 26으로 바꾼 뒤 행렬을 곱한다 // Letters become A = 1, B = 2, …, Z = 26, then a matrix multiplies them
k 3,4,5
~ MATH라고 쓴 쪽지를 27, 14, 48, 28로 바꾸어 보냈어요. 중간에 누가 훔쳐보아도 뜻을 알 수 없어요. 받은 친구는 어떻게 읽을까요? // The note MATH is sent as 27, 14, 48, 28. Anyone who peeks sees only numbers. How does your friend read it?
? 두 글자씩 묶어 열로 만든 뒤 A = ⟦2,1;1,1⟧을 곱해 잠갔습니다. 잠근 수를 푸는 행렬 B를 구하고 쪽지를 읽으세요. // Letters are taken in pairs as columns and multiplied by A = ⟦2,1;1,1⟧. Find the matrix B that undoes this, and read the note.
- BA = E이면 B(AX) = X가 되어 원래대로 돌아온다 // If BA = E, then B(AX) = X and the message returns
- B = ⟦p,q;r,s⟧로 놓고 BA = E를 푼다 // Let B = ⟦p,q;r,s⟧ and solve BA = E
> A⟦13;1⟧ = ⟦27;14⟧, A⟦20;8⟧ = ⟦48;28⟧ :: 보내는 쪽에서 한 일 // What the sender did
> 2p + q = 1, p + q = 0 → p = 1, q = −1
> 2r + s = 0, r + s = 1 → r = −1, s = 2
> B = ⟦1,−1;−1,2⟧
> B⟦27;14⟧ = ⟦13;1⟧, B⟦48;28⟧ = ⟦20;8⟧ :: M A T H
^ AB = ⟦2 − 1,−2 + 2;1 − 1,−1 + 2⟧ = ⟦1,0;0,1⟧. 순서를 바꾸어 곱해도 E예요. // AB = ⟦2 − 1,−2 + 2;1 − 1,−1 + 2⟧ = ⟦1,0;0,1⟧. It is E in the other order too.
? 같은 열쇠로 잠근 수 31, 23을 읽으세요. // Read the pair 31, 23 locked with the same key.
> ⟦1,−1;−1,2⟧⟦31;23⟧ = ⟦8;15⟧
> 8 → H, 15 → O
? ⟦1,2;2,4⟧는 왜 열쇠로 쓸 수 없을까요? // Why can ⟦1,2;2,4⟧ not be used as a key?
> ⟦1,2;2,4⟧⟦2;0⟧ = ⟦2;4⟧, ⟦1,2;2,4⟧⟦0;1⟧ = ⟦2;4⟧ :: 서로 다른 글자가 같은 수로 잠긴다. 되돌릴 수 없다 // Different letters lock to the same numbers, so it cannot be undone
! 뒤에서 곱해도 똑같이 풀린다 :: (AX)B는 크기가 맞지 않거나 다른 값이 된다. 앞에서 곱했으니 앞에서 풀어야 한다 // You may multiply by B on the right :: (AX)B may not even be defined. It was locked from the left, so unlock from the left
* 곱해서 E가 되는 짝이 있으면 행렬로 한 일을 되돌릴 수 있다. // If a matrix has a partner whose product is E, what it did can be undone.
---
: 친구에게 비밀 쪽지를 보내고 싶어요. 글자를 숫자로 바꾸는 것만으로는 금방 들켜요. // You want to send a friend a secret note. Turning letters into numbers alone is far too easy to crack.
$ ⟦2,1;1,1⟧⟦13;1⟧ = ⟦27;14⟧ :: 그래서 두 글자를 묶어 행렬을 곱해요. 엠과 에이가 이십칠과 십사로 섞였어요. // So take letters in pairs and multiply by a matrix. M and A are blended into twenty-seven and fourteen.
? 받은 사람은 어떻게 풀까요? 행렬에는 나눗셈이 없는데요. // How does your friend undo it? Matrices have no division.
: 나누는 대신, 곱하면 단위행렬이 되는 짝을 찾아요. // Instead of dividing, look for the partner whose product is the identity.
$ ⟦1,−1;−1,2⟧ :: 연립방정식을 풀면 이 행렬이 나와요. 이게 바로 열쇠예요. // Solving the equations gives this matrix. This is the key.
$ ⟦1,−1;−1,2⟧⟦27;14⟧ = ⟦13;1⟧ :: 열쇠를 곱하면 원래 글자가 돌아와요. // Multiply by the key and the letters come back.
: 모든 행렬에 열쇠가 있는 것은 아니에요. 서로 다른 글자를 같은 수로 뭉개는 행렬은 되돌릴 수 없어요. // Not every matrix has a key. One that squashes different letters into the same numbers can never be undone.
: 천구백이십구년에 수학자 힐이 실제로 이런 암호를 만들었답니다. // In nineteen twenty-nine the mathematician Hill really did build a cipher this way.
# 피보나치 수를 만드는 행렬 // The matrix that makes Fibonacci numbers
@ tb; 곱한 횟수//power,F^1,F^2,F^3,F^4,F^5/윗줄//top row,1 1,2 1,3 2,5 3,8 5/아랫줄//bottom row,1 0,1 1,2 1,3 2,5 3 :: 행렬 F^n의 윗줄과 아랫줄. 곱할 때마다 피보나치 수가 하나씩 나아간다 // The top and bottom rows of F^n. Each multiplication moves one place along the Fibonacci numbers
k 3,4
~ ⟦1,1;1,0⟧을 계속 곱해 보세요. 1, 1, 2, 3, 5, 8…. 행렬이 피보나치 수를 토해 내요. // Keep multiplying ⟦1,1;1,0⟧ by itself and out come 1, 1, 2, 3, 5, 8…, the Fibonacci numbers.
? F = ⟦1,1;1,0⟧일 때 F^n의 성분이 피보나치 수인 까닭을 설명하고, F^10을 곱셈 몇 번만으로 구하세요. (f₁ = f₂ = 1) // Explain why the entries of F^n are Fibonacci numbers for F = ⟦1,1;1,0⟧, and find F^10 with only a few multiplications. (f₁ = f₂ = 1)
- F를 한 번 더 곱하면 성분이 어떻게 바뀌는지 본다 // See what one more multiplication by F does
- F^10 = F^5F^5로 지수를 반씩 줄인다 // Halve the exponent: F^10 = F^5F^5
> ⟦a,b;b,c⟧⟦1,1;1,0⟧ = ⟦a + b,a;b + c,b⟧ :: 앞의 두 수를 더한 수가 새로 생긴다 // The sum of two neighbours appears
> F^n = ⟦fₙ₊₁,fₙ;fₙ,fₙ₋₁⟧
> F^5 = ⟦8,5;5,3⟧
> F^10 = F^5F^5 = ⟦64 + 25,40 + 15;40 + 15,25 + 9⟧
> ⟦89,55;55,34⟧ :: f₁₀ = 55, f₁₁ = 89
^ 피보나치 수를 차례로 쓰면 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89로 맞아요. // Listing them gives 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, as expected.
? F^20을 이용해 f₂₀을 구하세요. // Use F^20 to find f₂₀.
> F^20 = F^10F^10 → f₂₀ = 89 × 55 + 55 × 34
> 55 × (89 + 34) = 6765
? F^2 = F + E임을 확인하고 F^3을 F와 E로 나타내세요. // Check that F^2 = F + E, then write F^3 with F and E.
> ⟦2,1;1,1⟧ = ⟦1,1;1,0⟧ + ⟦1,0;0,1⟧
> F^3 = F^2 + F = 2F + E :: 황금비의 식 x^2 = x + 1과 똑같은 모양 // The same shape as the golden ratio's x^2 = x + 1
! F^10의 성분은 F의 성분을 10제곱한 것이다 :: 그러면 모두 1이나 0이다. 행렬의 거듭제곱은 행 × 열로 곱한다 // The entries of F^10 are the entries of F to the 10th :: They would all be 1 or 0. Matrix powers use row times column
* 되풀이되는 규칙은 행렬에 담고, 거듭제곱은 반씩 줄여 빠르게 구한다. // Put a repeating rule into a matrix, then reach high powers fast by halving.
---
: 앞의 두 수를 더해 다음 수를 만드는 피보나치 수. 백 번째를 알려면 아흔여덟 번을 더해야 할까요? // Each Fibonacci number is the sum of the two before it. To reach the hundredth, must we add ninety-eight times?
$ F = ⟦1,1;1,0⟧ :: 이 작은 행렬에 그 규칙이 통째로 들어 있어요. // This little matrix holds the whole rule.
$ F^2 = ⟦2,1;1,1⟧, F^3 = ⟦3,2;2,1⟧ :: 곱할 때마다 옆의 수를 더한 새 수가 나타나요. // Each multiplication adds two neighbours and makes the next number.
? 그럼 열 제곱도 열 번 곱해야 할까요? // So do we need ten multiplications for the tenth power?
: 아니에요. 다섯 제곱을 알면 그것을 한 번만 제곱하면 돼요. // No. Once you know the fifth power, just square it.
$ ⟦8,5;5,3⟧⟦8,5;5,3⟧ = ⟦89,55;55,34⟧ :: 단 한 번의 곱셈으로 다섯 단계를 건너뛰었어요. // One multiplication, and we jumped five places.
: 한 번 더 제곱하면 스무 번째, 또 하면 마흔 번째예요. // Square again for the twentieth, again for the fortieth.
: 컴퓨터가 아주 큰 피보나치 수를 순식간에 구하는 방법이 바로 이거랍니다. // This is how computers find enormous Fibonacci numbers in an instant.
`;

  W.h1u5 = `
# 두 원이 만나는 선을 빼기 한 번으로 // The common chord by one subtraction
@ gr; -5.7,8.4,-5.8,5.8; =; !; O0,0,5,5; O4,2,3,3; s1.9,5.2,5.6,-2.2; p0,0,O; p4,2,C; n5.9,-2.8,l :: 두 원의 교점을 지나는 직선 l // Line l passes through both meeting points
k 4,5
~ 기지국 두 곳의 전파가 닿는 원이 겹쳐요. 두 원이 만나는 두 점을 지나는 직선을 알고 싶은데, 교점을 구하려니 계산이 지저분해요. 뺄셈 한 번이면 끝난다면? // The ranges of two phone towers overlap. You want the line through the two meeting points, but finding them is messy. What if one subtraction were enough?
? 두 원 x^2 + y^2 = 25와 (x − 4)^2 + (y − 2)^2 = 9의 두 교점을 지나는 직선의 방정식과 두 교점 사이의 거리를 구하세요. // Find the line through the two meeting points of x^2 + y^2 = 25 and (x − 4)^2 + (y − 2)^2 = 9, and the distance between those points.
- 교점은 두 식을 모두 만족하므로 두 식의 차도 만족한다 // A meeting point satisfies both equations, so it satisfies their difference
- 빼면 x^2과 y^2이 사라져 직선이 된다 // Subtracting removes x^2 and y^2, leaving a line
- 현의 길이는 중심과 직선 사이의 거리로 구한다 // Get the chord length from the centre-to-line distance
> x^2 + y^2 − 8x − 4y + 11 = 0 :: 둘째 원을 전개 // Expand the second circle
> 8x + 4y − 36 = 0 → 2x + y − 9 = 0 :: 첫째 식에서 둘째 식을 뺀다 // First minus second
> d = {9|√(5)} :: 원점과 직선 사이의 거리 // Distance from the origin to the line
> 2√(25 − {81|5}) = 2√({44|5}) = {4√(55)|5} :: 약 5.93 // About 5.93
^ 직선 2x + y = 9의 기울기 −2와 두 중심을 이은 선의 기울기 {1|2} 의 곱은 −1. 수직이에요. // The slope −2 of 2x + y = 9 times the slope {1|2} between the centres is −1, so they are perpendicular.
? 두 원 x^2 + y^2 = 4와 x^2 + y^2 − 6x + k = 0의 공통인 현이 직선 x = 1일 때 k는? // The common chord of x^2 + y^2 = 4 and x^2 + y^2 − 6x + k = 0 is x = 1. Find k.
> 6x − k − 4 = 0
> x = {k + 4|6} = 1 → k = 2
? 두 원 x^2 + y^2 = 1, x^2 + y^2 − 10x + 23 = 0은 만나지 않아요. 그래도 빼면 직선이 나오는데, 그 직선은? // The circles x^2 + y^2 = 1 and x^2 + y^2 − 10x + 23 = 0 do not meet. Subtracting still gives a line. Which one?
> 10x − 24 = 0 → x = 2.4
> 2.4 > 1 :: 두 원 밖의 직선. 이 위의 점에서는 두 원에 그은 접선의 길이가 같다 // It lies outside both circles. From its points the tangents to the two circles are equally long
! 빼서 나온 직선은 두 원의 공통 접선이다 :: 두 교점을 지나는 직선이다. 접하는 원일 때만 접선이 된다 // The line you get is a common tangent :: It passes through the two meeting points. It is a tangent only when the circles touch
* 두 식을 모두 만족하는 점은 두 식의 차도 만족한다. // A point on both curves also satisfies the difference of the equations.
---
: 휴대전화 기지국 두 곳이 있어요. 전파가 닿는 범위는 원 모양이고, 두 원이 겹쳐 있어요. // Here are two phone towers. Each covers a circle, and the circles overlap.
: 두 원이 만나는 두 점을 지나는 직선을 찾고 싶어요. // We want the line through the two points where the circles meet.
? 두 교점을 꼭 구해야 할까요? // Do we have to find those points first?
: 교점은 첫째 식도 참, 둘째 식도 참이에요. 그러면 두 식을 뺀 식도 참이죠. // At a meeting point both equations are true. So their difference must be true as well.
$ 2x + y − 9 = 0 :: 빼는 순간 제곱이 모두 사라지고 직선만 남아요. // Subtract, and every square vanishes. Only a line is left.
: 교점을 구하지도 않았는데 교점을 지나는 직선이 나왔어요. // We never found the points, yet here is the line through them.
$ {4√(55)|5} :: 중심에서 직선까지의 거리와 피타고라스 정리로 현의 길이도 구했어요. // The distance to the centre and Pythagoras then give the length of the chord.
: 지피에스도 비슷한 방법을 써요. 위성마다 나오는 구의 식을 빼서 위치를 쉽게 푼답니다. // GPS does something similar. It subtracts the equations of spheres around satellites to make your position easy to solve.
# 신발끈으로 땅 넓이 구하기 // Measuring land with a shoelace
@ gr; -0.8,8.2,-0.8,7; =; !; s1,1,6,2,7,5,3,6,1,1; p1,1; p6,2; p7,5; p3,6; n0.7,0.4,(1, 1); n6.8,1.5,(6, 2); n7.3,5.6,(7, 5); n2.6,6.55,(3, 6) :: 네 꼭짓점의 좌표만 아는 땅 // A plot of land known only by its corners
k 1,3
~ 비뚤배뚤한 땅의 넓이를 구해야 해요. 가진 것은 꼭짓점의 좌표뿐. 신발끈을 묶듯 엇갈려 곱하면 어떤 다각형이든 넓이가 나와요. // You need the area of an awkward plot and have only its corner coordinates. Multiply crosswise, like lacing a shoe, and any polygon gives up its area.
? 꼭짓점이 (1, 1), (6, 2), (7, 5), (3, 6)인 사각형의 넓이를 구하세요. // Find the area of the quadrilateral with corners (1, 1), (6, 2), (7, 5), (3, 6).
- 원점과 두 점 (a, b), (c, d)로 만든 삼각형의 넓이는 {1|2} |ad − bc|이다 // The triangle from the origin to (a, b) and (c, d) has area {1|2} |ad − bc|
- 꼭짓점을 시계 반대 방향으로 돌며 ad − bc를 모두 더한다 // Go round anticlockwise and add every ad − bc
> 1 × 2 − 1 × 6 = −4
> 6 × 5 − 2 × 7 = 16
> 7 × 6 − 5 × 3 = 27
> 3 × 1 − 6 × 1 = −3
> {1|2}(−4 + 16 + 27 − 3) = 18
^ 둘러싼 직사각형 6 × 5 = 30에서 바깥 조각 2.5 + 2.5 + 2 + 5 = 12를 빼도 18이에요. // The surrounding rectangle is 6 × 5 = 30. The outside pieces are 2.5 + 2.5 + 2 + 5 = 12, leaving 18.
? 세 점 (2, 1), (5, 3), (3, 7)로 만든 삼각형의 넓이는? // What is the area of the triangle with corners (2, 1), (5, 3), (3, 7)?
> (2·3 − 1·5) + (5·7 − 3·3) + (3·1 − 7·2) = 1 + 26 − 11
> 16 ÷ 2 = 8
? 세 점 (1, 2), (3, 5), (7, k)의 신발끈 값이 0이 되는 k는? 무슨 뜻일까요? // For which k is the shoelace sum of (1, 2), (3, 5), (7, k) equal to 0? What does it mean?
> (5 − 6) + (3k − 35) + (14 − k) = 2k − 22
> k = 11 :: 넓이가 0이므로 세 점은 한 직선 위에 있다 // Zero area means the three points lie on one line
! 꼭짓점을 아무 순서로 넣어도 된다 :: 둘레를 따라 차례로 넣어야 한다. 건너뛰면 변이 엇갈린 도형이 된다 // The corners may go in any order :: Follow the boundary. Skipping around makes the sides cross
* 원점에서 본 삼각형을 더하고 빼면 어떤 다각형의 넓이도 나온다. // Add and subtract triangles seen from the origin and any polygon's area appears.
---
: 땅을 재는 사람은 자로 넓이를 재지 않아요. 꼭짓점의 좌표만 있으면 되거든요. // Surveyors do not measure area with a ruler. They only need the coordinates of the corners.
$ {1|2} |ad − bc| :: 원점과 두 점이 만드는 삼각형의 넓이예요. 엇갈려 곱하고 빼면 끝. // This is the area of a triangle with one corner at the origin. Cross multiply and subtract.
? 그런데 우리 땅은 원점과 상관없는 곳에 있는데요? // But our land is nowhere near the origin, is it?
: 괜찮아요. 원점에서 땅의 둘레를 따라가며 눈으로 훑는다고 생각해요. // That is fine. Imagine standing at the origin and sweeping your eyes along the boundary.
$ −4, 16, 27, −3 :: 앞으로 갈 때는 더해지고, 뒤로 갈 때는 저절로 빼져요. // Moving one way adds area, and moving back takes it away by itself.
: 땅 바깥쪽을 훑은 넓이는 더해졌다가 다시 빠져서 사라져요. // The part outside the land is added once and removed once, so it disappears.
$ 36 ÷ 2 = 18 :: 남은 것을 반으로 나누면 땅의 넓이예요. // Halve what is left and you have the area.
: 숫자를 엇갈려 잇는 모습이 신발끈 같아서 신발끈 공식이라고 불러요. // The criss-cross pattern looks like laces, so it is called the shoelace formula.
`;

  W.h1u6 = `
# 소수는 끝이 없다, 유클리드의 증명 // Euclid's proof that primes never end
@ tb; 가진 소수//our primes,곱 + 1//product+1,새 소수//new prime/2,3,3/2 · 3,7,7/2 · 3 · 7,43,43/2 · 3 · 7 · 43,1807,13 :: 가진 소수로는 나누어지지 않는 수가 늘 생긴다 // There is always a number none of our primes divide
k 4,5
~ 지금까지 찾은 가장 큰 소수는 4000만 자리가 넘어요. 그럼 진짜 마지막 소수는 어딘가에 있을까요? 2300년 전 유클리드가 컴퓨터 없이 답했어요. // The largest known prime has more than 40 million digits. Is there a true last prime somewhere? Euclid answered 2300 years ago, with no computer.
? 소수가 무한히 많음을 귀류법으로 증명하세요. // Prove by contradiction that there are infinitely many primes.
- "소수는 유한개이다"라고 가정하고 모순을 찾는다 // Assume there are only finitely many and look for a contradiction
- 모든 소수를 곱하고 1을 더한 수를 생각한다 // Consider the product of all of them, plus 1
> 소수가 p₁, p₂, …, pₙ뿐이라고 가정 || Suppose the only primes are p₁, p₂, …, pₙ
> N = p₁p₂…pₙ + 1
> N을 어떤 pₖ로 나누어도 나머지는 1 || N leaves remainder 1 on division by every pₖ
> N은 1보다 크므로 소인수가 있다 || N is more than 1, so it has a prime factor :: 그 소수는 목록에 없다. 모든 소수를 적었다는 가정에 어긋난다 // That prime is not on the list, which contradicts the assumption
> 따라서 소수는 무한히 많다 || So there are infinitely many primes
^ 2, 3, 5만 있다고 해 보면 30 + 1 = 31. 정말 목록에 없는 소수가 나와요. // Pretend 2, 3, 5 are all. Then 30 + 1 = 31, a prime not on the list.
? 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30031은 소수일까요? // Is 2 × 3 × 5 × 7 × 11 × 13 + 1 = 30031 prime?
> 30031 = 59 × 509 :: 소수가 아니다. 하지만 새 소수 59와 509가 나왔으니 증명은 그대로 옳다 // Not prime. But 59 and 509 are new primes, so the proof still works
? 귀류법으로 √(2) + 1이 무리수임을 보이세요. (√(2)는 무리수) // Prove by contradiction that √(2) + 1 is irrational. (√(2) is irrational.)
> √(2) + 1 = r (유리수)라 가정 || Suppose √(2) + 1 = r is rational
> √(2) = r − 1 :: 유리수에서 1을 빼면 유리수이다. √(2)가 무리수라는 사실에 어긋난다 // r − 1 is rational, but √(2) is not. Contradiction
! 소수를 모두 곱하고 1을 더하면 언제나 소수이다 :: 30031처럼 아닐 때도 있다. 중요한 것은 그 소인수가 새 소수라는 점이다 // The product of primes plus 1 is always prime :: Not always, as 30031 shows. What matters is that its prime factors are new
* 아니라고 가정해서 말이 안 되면, 처음 말이 참이다. // If assuming the opposite leads to nonsense, the original statement is true.
---
: 가장 큰 소수를 찾았다는 뉴스가 가끔 나와요. 그럼 언젠가는 마지막 소수를 찾게 될까요? // Now and then the news reports a new largest prime. Will someone find the last one some day?
: 유클리드는 반대로 생각했어요. 소수가 몇 개뿐이라고 일단 믿어 보는 거예요. // Euclid turned it around. Suppose, just for now, that there are only so many primes.
$ 2 × 3 × 5 + 1 = 31 :: 가진 소수를 모두 곱하고 일을 더해요. // Multiply every prime you have and add one.
? 이 수를 이나 삼이나 오로 나누면 나머지가 얼마일까요? // Divide this by two, three or five. What is the remainder?
: 언제나 일이에요. 그러니 가진 소수 가운데 어느 것으로도 나누어지지 않아요. // Always one. So none of your primes divides it.
: 하지만 일보다 큰 수라면 반드시 소인수가 있어야 해요. 목록에 없는 소수가 있다는 뜻이죠. // Yet every number above one must have a prime factor. So some prime is missing from your list.
$ 1807 = 13 × 139 :: 이 수처럼 그 자체는 소수가 아니어도 괜찮아요. 십삼이라는 새 소수를 데려왔으니까요. // It does not matter if the number itself is not prime, like this one. It still brings a new prime, thirteen.
: 모든 소수를 적었다는 말은 언제나 거짓이 돼요. 그래서 소수는 끝이 없어요. // Any claim to have listed them all is false. So the primes never end.
# 기사와 건달의 섬 // The island of knights and knaves
@ tb; A,B,A의 말//A says,맞나?//fits?/기사//knight,기사//knight,거짓//false,×/기사//knight,건달//knave,참//true,○/건달//knave,기사//knight,참//true,×/건달//knave,건달//knave,참//true,× :: A의 말: "우리 둘 가운데 적어도 한 명은 건달이다" // A says: "At least one of us is a knave"
k 4,5
~ 이 섬에는 언제나 참말만 하는 기사와 언제나 거짓말만 하는 건달이 살아요. 딱 한마디를 듣고 두 사람의 정체를 알아낼 수 있을까요? // On this island knights always tell the truth and knaves always lie. From a single sentence, can you tell who two people are?
? A가 말했습니다. "우리 둘(A와 B) 가운데 적어도 한 명은 건달이다." A와 B는 각각 누구일까요? // A says, "At least one of us (A and B) is a knave." What are A and B?
- 기사의 말은 참, 건달의 말은 거짓이므로 "A는 기사이다"와 "A의 말은 참이다"는 필요충분조건이다 // "A is a knight" and "A's statement is true" are equivalent
- A가 건달이라고 가정해 본다 // Try assuming A is a knave
> A가 건달 → A의 말은 거짓 || A is a knave → A's statement is false
> 거짓이면 "둘 다 기사이다" || False means "both are knights" :: "적어도 한 명은 건달"의 부정 // The negation of "at least one is a knave"
> A가 건달이라는 가정에 어긋난다 || This contradicts A being a knave
> A는 기사 → A의 말은 참 → B는 건달 || A is a knight → the statement is true → B is a knave
^ A가 기사이고 B가 건달이면 "적어도 한 명은 건달"은 참. 기사가 참말을 했으니 맞아요. // With A a knight and B a knave, "at least one knave" is true, just as a knight should say.
? C가 "나와 D는 같은 종류이다"라고 했어요. D는 누구일까요? // C says, "D and I are the same kind." What is D?
> C가 기사 → 참 → D도 기사 || C knight → true → D knight
> C가 건달 → 거짓 → D는 기사 || C knave → false → D knight :: C는 알 수 없지만 D는 어느 쪽이든 기사 // C stays unknown, but D is a knight either way
? "나는 건달이다"라고 말할 수 있는 사람이 이 섬에 있을까요? // Can anyone on the island say "I am a knave"?
> 기사가 말하면 거짓말, 건달이 말하면 참말 || From a knight it is a lie, from a knave it is true :: 아무도 말할 수 없다 // Nobody can say it
! "적어도 한 명은 건달"의 부정은 "적어도 한 명은 기사" :: "적어도 한 명"의 부정은 "한 명도 없다", 곧 "둘 다 기사"이다 // The negation of "at least one is a knave" is "at least one is a knight" :: The negation of "at least one" is "none", so "both are knights"
* 가정하고, 끝까지 따라가고, 모순이면 버린다. // Assume, follow it to the end, and throw it out if it breaks.
---
: 배를 타고 이상한 섬에 도착했어요. 기사는 참말만, 건달은 거짓말만 해요. 겉모습은 똑같고요. // You land on a strange island. Knights only tell the truth and knaves only lie, and they look exactly alike.
: 두 사람을 만났는데 에이가 이렇게 말해요. 우리 가운데 적어도 한 명은 건달이라고. // You meet two people, and A says that at least one of them is a knave.
? 에이가 건달이라면 어떻게 될까요? // What if A is a knave?
: 그러면 이 말은 거짓말이에요. 거짓이려면 둘 다 기사여야 해요. // Then the sentence is a lie. For it to be false, both would have to be knights.
: 그런데 우리는 에이가 건달이라고 했죠. 말이 안 돼요. 그러니 에이는 기사예요. // But we said A was a knave. That makes no sense. So A is a knight.
$ A → B :: 기사의 말은 참이니 건달이 정말 한 명 있어요. 에이는 아니니까 비가 건달이에요. // A knight's words are true, so there really is a knave. It is not A, so it must be B.
? 한마디만 듣고 둘 다 알아냈네요. 어떤 도구를 썼을까요? // One sentence told us everything. Which tool did it?
: 아니라고 가정하고 모순을 찾는 귀류법이에요. 수학의 증명과 탐정의 추리는 같은 길을 걷는답니다. // Proof by contradiction. A mathematician's proof and a detective's reasoning walk the same road.
`;

  W.h1u7 = `
# 세 번 하면 제자리로 오는 함수 // A function that returns after three turns
@ tb; x,f(x),f(f(x)),f(f(f(x)))/2,−1,{1|2},2/3,−{1|2},{2|3},3/−1,{1|2},2,−1 :: f(x) = {1|1 − x} 을 세 번 하면 언제나 처음 수 // Apply f(x) = {1|1 − x} three times and you are always back
k 2,3,4
~ 수를 하나 고르세요. 1에서 그 수를 빼고 역수를 구해요. 이것을 세 번 하면 어떤 수든 처음 수로 돌아와요! // Pick a number. Subtract it from 1 and take the reciprocal. Do that three times and you are back where you began, whatever you chose!
? f(x) = {1|1 − x} 일 때 f∘f∘f가 항등함수임을 보이고, f를 100번 합성한 함수의 x = 5에서의 값을 구하세요. (x는 0과 1이 아니다) // For f(x) = {1|1 − x}, show that f∘f∘f is the identity, and find the value at x = 5 after applying f 100 times. (x is not 0 or 1.)
- f(f(x))를 먼저 간단히 한다 // Simplify f(f(x)) first
- 3번마다 제자리이니 100을 3으로 나눈 나머지를 본다 // It repeats every 3, so use the remainder of 100 by 3
> 1 − {1|1 − x} = {−x|1 − x} = {x|x − 1}
> f(f(x)) = {x − 1|x} :: 위의 역수 // The reciprocal of that
> f(f(f(x))) = 1 ÷ (1 − {x − 1|x}) = 1 ÷ {1|x} = x :: 항등함수 // The identity
> 100 = 3 × 33 + 1 → f(5) = {1|1 − 5} = −{1|4}
^ 2로 해 보면 2 → −1 → {1|2} → 2. 정말 세 번 만에 돌아와요. // Try 2: 2 → −1 → {1|2} → 2. Three moves and home.
? f의 역함수를 구하세요. // Find the inverse of f.
> f∘(f∘f) = I → f의 역함수 = f∘f || f∘(f∘f) = I → the inverse is f∘f
> {x − 1|x} :: 계산하지 않고 바로 알 수 있다 // No extra work needed
? g(x) = {x − 1|x + 1} 은 몇 번 합성해야 처음으로 돌아올까요? // How many times must g(x) = {x − 1|x + 1} be applied to return to the start?
> g(g(x)) = −{1|x} :: 정리하면 이렇게 된다 // After simplifying
> g∘g를 두 번: −1 ÷ (−{1|x}) = x || Twice g∘g: −1 ÷ (−{1|x}) = x
> 4번 || 4 times
! f를 세 번 합성하면 f(x)의 세제곱이다 :: 합성은 결과를 다시 넣는 것이고, 곱하는 것이 아니다 // Applying f three times is the cube of f(x) :: Composing feeds the result back in. It does not multiply
* 제자리로 돌아오는 횟수를 알면 100번도 나머지만 보면 된다. // Know how many steps bring you home, and 100 steps shrink to a remainder.
---
: 마음속으로 수를 하나 골라 보세요. 영과 일은 빼고요. 저는 이를 골랐어요. // Pick a number in your head, but not zero or one. I will take two.
$ 2 → −1 :: 일에서 이를 빼면 음수 일, 뒤집어도 음수 일이에요. // One minus two is negative one, and flipping it changes nothing.
$ −1 → {1|2} :: 한 번 더 하면 일 빼기 음수 일은 이, 뒤집어서 이분의 일. // Again: one minus negative one is two, flipped to one half.
? 한 번만 더 하면 어떻게 될까요? // And once more?
$ {1|2} → 2 :: 이로 돌아왔어요! 우연일까요? // Back to two! Was that luck?
: 문자로 해 보면 어떤 수든 세 번 만에 돌아와요. 합성함수가 항등함수가 되는 거예요. // With a letter in place of the number, it always returns in three. The composition is the identity.
$ 100 = 3 × 33 + 1 :: 그래서 백 번을 해도 한 번 한 것과 같아요. // So a hundred turns are the same as one.
: 요일이 칠 일마다 돌아오듯, 이 함수는 셋마다 돌아와요. 규칙을 찾으면 큰 수가 무섭지 않아요. // Days of the week come back every seven, and this function every three. Find the cycle and big numbers lose their bite.
# 버튼을 계속 누르면 어디로 갈까? // Where does the button take you?
@ gr; -2.4,4.6,-0.5,4; =; j-2,4.4|R1,-2,0; d-0.4,-0.4,3.9,3.9; s0,0,0,1.414,1.414,1.414,1.414,1.848,1.848,1.848,1.848,1.962; p2,2; x2; y2 :: y = √(x + 2)와 y = x 사이를 계단처럼 오르면 (2, 2)로 간다 // Climbing between y = √(x + 2) and y = x leads to (2, 2)
k 5
~ 계산기에 아무 양수나 넣고 "2를 더하고 근호 씌우기"를 되풀이해 보세요. 어떤 수에서 시작해도 화면이 2에 멈춰요! // Type any positive number, then repeat "add 2, take the square root". Whatever you start with, the display settles on 2!
? f(x) = √(x + 2)를 끝없이 되풀이할 때 도착하는 수를 구하고, 왜 그 수로 가는지 그래프로 설명하세요. // Repeat f(x) = √(x + 2) forever. Find the number you reach, and use the graph to explain why.
- 도착한 수는 f를 해도 변하지 않는다: f(x) = x // The destination does not change under f: f(x) = x
- y = f(x)와 y = x의 그래프를 함께 그려 계단을 따라간다 // Draw y = f(x) and y = x and follow the staircase
> √(x + 2) = x
> x + 2 = x^2 → (x − 2)(x + 1) = 0 :: 양변을 제곱한다 // Square both sides
> x = 2 :: x = −1은 √(1) = 1이라 맞지 않는다. 무연근 // x = −1 fails, since √(1) = 1. It is extraneous
> 0 < x < 2 → x < f(x) < 2, x > 2 → 2 < f(x) < x || 0 < x < 2 → x < f(x) < 2, x > 2 → 2 < f(x) < x :: 어느 쪽에서든 2에 가까워진다 // From either side it moves towards 2
^ 0에서 시작하면 1.414, 1.848, 1.962, 1.990…. 빠르게 2로 다가가요. // Starting from 0: 1.414, 1.848, 1.962, 1.990…, closing in on 2.
? √(6 + √(6 + √(6 + …)))의 값은? // What is √(6 + √(6 + √(6 + …)))?
> x = √(6 + x) → x^2 − x − 6 = 0
> x = 3 :: x = −2는 음수라 버린다 // x = −2 is negative, so drop it
? "2로 나누고 3을 더하기"를 되풀이하면 어디로 갈까요? // Where does repeating "halve it and add 3" lead?
> x = {x|2} + 3 → x = 6
> 6에서 떨어진 거리는 매번 절반 || The distance from 6 halves each time :: 어떤 수에서 시작해도 6으로 간다 // So every start leads to 6
! f(x) = x의 해가 있으면 언제나 그 수로 간다 :: f(x) = 2x − 1은 x = 1이 그대로지만, 1.1에서 시작하면 점점 멀어진다 // If f(x) = x has a solution you always end up there :: f(x) = 2x − 1 fixes x = 1, but starting at 1.1 you move further and further away
* 되풀이의 끝은 y = f(x)와 y = x가 만나는 점에서 찾는다. // Look for the end of a repetition where y = f(x) meets y = x.
---
: 계산기를 꺼내 보세요. 아무 양수나 넣고 이를 더한 다음 루트를 눌러요. // Take out a calculator. Type any positive number, add two and press the root key.
: 나온 수로 또 하고, 또 해요. 화면이 점점 한 수로 다가가요. // Do it again with the answer, and again. The display creeps towards one number.
$ 0, 1.414, 1.848, 1.962 :: 영에서 시작했더니 이렇게 올라가요. // Starting from zero, it climbs like this.
? 어디에서 멈출까요? // Where will it stop?
: 멈춘다는 것은 넣은 수와 나온 수가 같다는 뜻이에요. // Stopping means the number that goes in equals the number that comes out.
$ √(x + 2) = x :: 이 방정식을 풀면 이가 나와요. 제곱해서 생긴 가짜 답은 버리고요. // Solve this and you get two. Squaring also makes a false answer, so throw that away.
: 그래프로 보면 곡선과 직선 사이를 계단처럼 올라가 만나는 점으로 빨려 들어가요. // On the graph you climb a staircase between the curve and the line, straight into their meeting point.
: 날씨 예보도 경제 예측도 이런 되풀이로 계산해요. 멈추는 점을 찾는 것이 중요한 까닭이죠. // Weather and economic models run on repetition like this, which is why finding the resting point matters.
`;
})(typeof window !== 'undefined' ? window : globalThis);
