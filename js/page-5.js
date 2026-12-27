/* 고2 핵심 정리 페이지 (1~3단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.h2u1 = `
# 거듭제곱근과 지수의 확장
~ 종이를 42번 접으면 두께가 달까지 닿아요. 2^42 의 힘! 그럼 2를 "반 번" 곱하면? 이상한 질문 같지만, 답은 √(2) 랍니다. // Fold a sheet of paper 42 times and it reaches the Moon: the power of 2^42! And what is 2 multiplied “half a time”? It sounds silly, yet the answer is √(2).
= 거듭제곱근 // Roots
+ n제곱해서 a가 되는 수가 a의 n제곱근이에요. 실수인 n제곱근은 n이 짝수냐 홀수냐에 따라 달라요. // An nth root of a is a number whose nth power is a. How many are real depends on whether n is even or odd.
% n ; a > 0 ; a = 0 ; a < 0 / 짝수 ; 2개 (+와 −) ; 1개 (0) ; 없다 / 홀수 ; 1개 ; 1개 (0) ; 1개 // n ; a > 0 ; a = 0 ; a < 0 / even ; 2, plus and minus ; 1, zero ; none / odd ; 1 ; 1, zero ; 1
= 지수를 넓히기 // Widening exponents
@ tb; 2^3,2^2,2^1,2^0,2^(−1),2^(−2)/8,4,2,1,0.5,0.25 :: 지수가 1 줄 때마다 반으로 // Each step down halves it
$ a^0 = 1,  a^(−n) = {1|a^n},  a^(m/n) = (n제곱근 a)^m  (a > 0) // a^0 = 1,  a^(−n) = {1|a^n},  a^(m/n) = (nth root of a)^m  (a > 0)
+ 모두 지수법칙이 계속 통하도록 정한 약속이에요. (a^(1/2))^2 = a^1 이어야 하니까 a^(1/2) = √(a). // All are chosen so that the power laws keep working: (a^(1/2))^2 must be a^1, so a^(1/2) = √(a).
= 계산 요령 // How to calculate
- 밑을 소수의 거듭제곱으로 고쳐요. 8 = 2^3, 27 = 3^3 // Write the base as a power of a prime: 8 = 2^3, 27 = 3^3
- 지수끼리 곱하고 더해요. // Multiply and add exponents.
- 음수 지수는 마지막에 분수로 바꿔요. // Turn negative exponents into fractions last.
? 8^(2/3) 의 값은? // Find 8^(2/3).
> (2^3)^(2/3) :: 8 = 2^3
> 2^2 = 4 :: 3 × {2|3} = 2
? 9^(−1/2) 의 값은? // Find 9^(−1/2).
> {1|9^(1/2)} = {1|√(9)}
> {1|3}
? 2^x = 5 일 때 8^x 의 값은? // If 2^x = 5, find 8^x.
> 8^x = (2^3)^x = (2^x)^3 :: 지수의 순서를 바꾼다 // Swap the order of the powers
> 5^3 = 125
? a^(1/2) + a^(−1/2) = 3 일 때 a + a^(−1) 의 값은? (a > 0) // If a^(1/2) + a^(−1/2) = 3, find a + a^(−1). (a > 0)
> (a^(1/2) + a^(−1/2))^2 = a + 2 + a^(−1) :: 가운데는 2a^0 = 2 // The middle is 2a^0 = 2
> 9 = a + a^(−1) + 2
> 7
! 2^(−3) = −8 :: 음수가 아니라 {1|8} // 2^(−3) = −8 :: It is {1|8}, not negative
! 16의 네제곱근은 2뿐이다 :: 실수에서 2와 −2 // The only fourth root of 16 is 2 :: Among real numbers, 2 and −2
! a^m × a^n = a^(mn) :: 곱은 지수의 합, a^(m + n) // a^m × a^n = a^(mn) :: Add: a^(m + n)
& 27^(1/3)은? :: 3 // 27^(1/3)? :: 3
& 4^(3/2)은? :: 8 // 4^(3/2)? :: 8
& (3^(1/2) × 3^(1/6))^3은? :: 3^2 = 9 // (3^(1/2) × 3^(1/6))^3? :: 3^2 = 9
* 0제곱은 1, 음수는 뒤집기, 분수는 거듭제곱근. // Power 0 gives 1, negative flips, a fraction means a root.
# 로그의 뜻
~ "2를 몇 번 곱하면 1024가 될까?" 이 질문에 이름을 붙인 것이 로그예요. 어려운 기호가 아니라, 물음표가 달린 질문이랍니다. // “How many 2s multiply to 1024?” A logarithm is just a name for that question. Not a scary symbol, a question mark!
= 질문을 읽는 법 // Reading the question
$ a^x = N ⇄ x = log_a N
+ log_a N 은 "a를 몇 제곱하면 N?"의 답이에요. 답은 언제나 지수예요. // log_a N answers “a to what power is N?” The answer is always an exponent.
@ tb; x,1,2,4,8,16,32/log_2 x,0,1,2,3,4,5 :: 위는 두 배씩, 아래는 1씩 // The top doubles while the bottom goes up by 1
= 로그가 있으려면 // When a log exists
% 자리 ; 조건 ; 까닭 / 밑 a ; a > 0, a ≠ 1 ; 1은 몇 제곱해도 1 / 진수 N ; N > 0 ; 양수의 거듭제곱은 늘 양수 // place ; condition ; why / base a ; a > 0, a ≠ 1 ; powers of 1 are always 1 / argument N ; N > 0 ; a power of a positive number is positive
= 상용로그 // Common logarithms
+ 밑이 10이면 밑을 안 써요. log 100 = 2, log 1000 = 3. 그래서 log N 의 정수 부분을 보면 N이 몇 자리 수인지 알 수 있어요. // Base 10 is not written: log 100 = 2, log 1000 = 3. The whole part of log N tells you how many digits N has.
- log N = 3.… 이면 1000 ≤ N < 10000, 네 자리 수 // log N = 3.… means 1000 ≤ N < 10000: four digits
- 자릿수 = 정수 부분 + 1 // digits = whole part + 1
? log_2 32 의 값은? // Find log_2 32.
> 2^x = 32 :: 질문으로 바꾼다 // Turn it into the question
> 2^5 = 32 → 5
? log_3 {1|9} 의 값은? // Find log_3 {1|9}.
> {1|9} = 3^(−2)
> -2
? log_x 16 = 4 일 때 x는? // If log_x 16 = 4, find x.
> x^4 = 16 → x = 2, -2 :: 실수에서 // Real values
> x > 0 → x = 2 :: 밑은 양수 // The base is positive
? 2^50 은 몇 자리 수일까요? (log 2 = 0.3010) // How many digits has 2^50? (log 2 = 0.3010)
> log 2^50 = 50 × 0.3010 = 15.05
> 10^15 < 2^50 < 10^16
> 16자리 || 16 digits
! log_2 8 = 4 (8 ÷ 2) :: 나누기가 아니라 "몇 제곱". 3이다 // log_2 8 = 4, from 8 ÷ 2 :: Not division: which power? 3
! log_2 (−4) = −2 :: 진수가 음수라 로그가 없다 // log_2 (−4) = −2 :: The argument is negative: no logarithm
! 자릿수 = log의 정수 부분 :: 1을 더한다. log 100 = 2 인데 세 자리 // digits = whole part :: Add 1: log 100 = 2 but 100 has three digits
& log_5 125는? :: 3 // log_5 125? :: 3
& log_4 2는? :: {1|2} // log_4 2? :: {1|2}
& log_7 1은? :: 0 // log_7 1? :: 0
* 로그 = 지수를 묻는 질문. 밑은 1이 아닌 양수, 진수는 양수. // A log asks for an exponent. Base positive and not 1, argument positive.
# 로그의 성질
~ 400년 전 천문학자들은 여덟 자리 수의 곱셈을 하루 종일 했어요. 로그가 나오자 곱셈이 덧셈으로 바뀌었죠. "수명이 두 배로 늘었다"고 할 만하죠? // 400 years ago astronomers multiplied eight-digit numbers all day. Then logs turned multiplying into adding. No wonder people said it doubled their lives!
= 세 가지 성질 // Three laws
% 안에서 하는 일 ; 밖으로 나오면 ; 식 / 곱하기 ; 더하기 ; log_a MN = log_a M + log_a N / 나누기 ; 빼기 ; log_a {M|N} = log_a M − log_a N / 거듭제곱 ; 앞에 곱하기 ; log_a M^k = k log_a M // inside ; outside ; formula / multiply ; add ; log_a MN = log_a M + log_a N / divide ; subtract ; log_a {M|N} = log_a M − log_a N / power ; times in front ; log_a M^k = k log_a M
@ bar; 2:log_2 4; 3:log_2 8 :: 2 + 3 = 5 = log_2 32 : 4 × 8 = 32
$ log_a a = 1,  log_a 1 = 0
= 지수법칙의 뒷면 // The other side of the power laws
+ a^x × a^y = a^(x + y) 를 "지수"의 눈으로 읽으면 log MN = log M + log N 이에요. 새 공식이 아니라 같은 식을 뒤에서 본 것! // Read a^x × a^y = a^(x + y) through its exponents and you get log MN = log M + log N. The same fact seen from behind!
= 요리 순서 // Steps
- 진수를 소인수분해해요. // Factor the arguments into primes.
- 곱은 더하기로, 거듭제곱은 앞으로 꺼내요. // Turn products into sums and bring powers forward.
- 같은 로그끼리 모아요. // Collect like logs.
? log_6 4 + log_6 9 의 값은? // Find log_6 4 + log_6 9.
> log_6 (4 × 9) = log_6 36
> 2
? log_2 24 − log_2 3 의 값은? // Find log_2 24 − log_2 3.
> log_2 {24|3} = log_2 8
> 3
? log 2 = a, log 3 = b 일 때 log 72 는? // If log 2 = a and log 3 = b, write log 72.
> 72 = 2^3 × 3^2
> 3 log 2 + 2 log 3
> 3a + 2b
? log 2 = a 일 때 log 5 는? // If log 2 = a, write log 5.
> 5 = {10|2} :: 10을 이용한다 // Use 10
> log 10 - log 2
> 1 - a
! log(M + N) = log M + log N :: 더하기가 되는 것은 곱 log MN // log(M + N) = log M + log N :: It is the product, log MN, that splits
! {log M|log N} = log M − log N :: 빼기가 되는 것은 log {M|N} // {log M|log N} = log M − log N :: That is log {M|N}
! (log M)^2 = 2 log M :: 거듭제곱은 진수에 있을 때만 앞으로 // (log M)^2 = 2 log M :: Only a power inside comes forward
& log_3 6 − log_3 2는? :: 1 // log_3 6 − log_3 2? :: 1
& log_2 {1|8}은? :: −3 // log_2 {1|8}? :: −3
& log 4 + log 25는? :: log 100 = 2 // log 4 + log 25? :: log 100 = 2
* 곱은 +, 나누기는 −, 거듭제곱은 앞으로. // Products add, quotients subtract, powers come forward.
# 밑의 변환
~ 계산기에 log_2 5 버튼이 없네요! 걱정 마세요. log 버튼 하나면 어떤 밑이든 구할 수 있어요. log 5 ÷ log 2, 끝! // No log_2 5 key on your calculator? No problem: one log key does every base. log 5 ÷ log 2. Done!
= 밑을 바꾸는 공식 // Change of base
$ log_a b = {log_c b|log_c a}
$ log_a b = {1|log_b a},  log_a b × log_b c = log_a c
+ 진수가 위로, 밑이 아래로. 원래 있던 높이를 그대로 기억하면 돼요. // Argument on top, base below, just at the heights they had before.
@ bar; 1:1; 0.585:0.585 :: log_2 3 = {log 3|log 2} = 약 1.585 // log_2 3 = {log 3|log 2} ≈ 1.585
= 자주 쓰는 모양 // Handy forms
% 모양 ; 결과 ; 보기 / 밑이 a^m, 진수가 b^n ; {n|m} log_a b ; log_4 8 = {3|2} / 꼬리 물기 ; 가운데가 지워진다 ; log_2 3 × log_3 8 = log_2 8 / 뒤집기 ; 역수 ; log_8 2 = {1|3} // form ; result ; example / base a^m, argument b^n ; {n|m} log_a b ; log_4 8 = {3|2} / a chain ; the middle cancels ; log_2 3 × log_3 8 = log_2 8 / swap ; reciprocal ; log_8 2 = {1|3}
= 어떤 밑으로 바꿀까 // Which base to choose
- 문제에 여러 번 나오는 수를 밑으로 골라요. // Pick a number that appears often.
- 값을 알려 준 로그의 밑으로 맞춰요. // Match the base of the logs you are given.
? log_4 8 의 값은? // Find log_4 8.
> {log_2 8|log_2 4} :: 둘 다 2의 거듭제곱 // Both are powers of 2
> {3|2}
? log_2 3 × log_3 8 의 값은? // Find log_2 3 × log_3 8.
> {log 3|log 2} × {log 8|log 3} = {log 8|log 2}
> log_2 8 = 3
? log_2 5 = a 일 때 log_5 20 은? // If log_2 5 = a, write log_5 20.
> {log_2 20|log_2 5} :: 밑을 2로 // Change to base 2
> log_2 20 = log_2 4 + log_2 5 = 2 + a
> {2 + a|a}
? 2^x = 3^y = 6 일 때 {1|x} + {1|y} 의 값은? // If 2^x = 3^y = 6, find {1|x} + {1|y}.
> x = log_2 6,  y = log_3 6
> {1|x} = log_6 2,  {1|y} = log_6 3 :: 밑과 진수를 바꾸면 역수 // Swapping gives the reciprocal
> log_6 2 + log_6 3 = log_6 6 = 1
! log_4 8 = 8 ÷ 4 = 2 :: {3|2} 이다 // log_4 8 = 8 ÷ 4 = 2 :: It is {3|2}
! {log 8|log 2} = log 4 :: 나눗셈은 그대로, 값은 3 // {log 8|log 2} = log 4 :: It stays a quotient, equal to 3
! log_a b 와 log_b a 를 같다고 본다 :: 서로 역수 // Treat log_a b and log_b a as equal :: They are reciprocals
& log_9 27은? :: {3|2} // log_9 27? :: {3|2}
& log_5 2 × log_2 5는? :: 1 // log_5 2 × log_2 5? :: 1
& log_2 7 = {log_3 □|log_3 2}의 □는? :: 7 // log_2 7 = {log_3 □|log_3 2}: what is □? :: 7
* 진수는 위, 밑은 아래. 뒤집으면 역수. // Argument on top, base below. Swapped means reciprocal.
# 그래프
~ 소문은 y = 2^x 처럼 퍼지고, 외국어 실력은 y = log x 처럼 늘어요. 하나는 갈수록 무섭게, 하나는 갈수록 느리게. 그런데 둘은 거울 속 쌍둥이랍니다! // Rumours spread like y = 2^x, while language skills grow like y = log x: one ever faster, one ever slower. Yet they are twins in a mirror!
= 쌍둥이 그래프 // Twin graphs
@ gr; -4,6,-4,6; =; E2; L2; P1,0; p0,1; p1,0,1 :: 파랑 y = 2^x, 빨강 y = log_2 x, 초록 y = x // Blue y = 2^x, red y = log_2 x, green y = x
% 성질 ; y = a^x ; y = log_a x / 꼭 지나는 점 ; (0, 1) ; (1, 0) / 점근선 ; x축 (y = 0) ; y축 (x = 0) / 정의역 ; 모든 실수 ; x > 0 / 치역 ; y > 0 ; 모든 실수 // property ; y = a^x ; y = log_a x / always through ; (0, 1) ; (1, 0) / asymptote ; x-axis, y = 0 ; y-axis, x = 0 / domain ; all reals ; x > 0 / range ; y > 0 ; all reals
= 밑이 방향을 정한다 // The base sets the direction
- a > 1 이면 오른쪽으로 갈수록 커져요. // With a > 1 it rises to the right.
- 0 < a < 1 이면 오른쪽으로 갈수록 작아져요. // With 0 < a < 1 it falls.
- 크기를 비교할 때는 먼저 밑을 같게, 그다음 밑이 1보다 큰지 봐요. // To compare sizes, equalize bases, then check whether the base is above 1.
= 옮긴 그래프 // Shifted graphs
$ y = a^(x − p) + q → 점근선 y = q // y = a^(x − p) + q → asymptote y = q
$ y = log_a (x − p) + q → 점근선 x = p // y = log_a (x − p) + q → asymptote x = p
? y = 2^x 을 x축으로 1, y축으로 3만큼 옮긴 그래프의 점근선은? // Move y = 2^x by 1 along x and 3 along y. Find the asymptote.
> y = 2^(x − 1) + 3
> 2^(x − 1) → 0 → y = 3 :: x가 아주 작아질 때 // When x is far to the left
? y = log_2 (x − 3) 의 점근선과 x절편은? // Find the asymptote and x-intercept of y = log_2 (x − 3).
> 진수가 0에 다가가는 곳 → x = 3 || where the argument nears 0 → x = 3
> x - 3 = 1 → x = 4 :: log_2 1 = 0
> x = 3, 4
? ({1|2})^3 과 ({1|2})^5 중 큰 것은? // Which is larger, ({1|2})^3 or ({1|2})^5?
> 밑이 1보다 작다 → 지수가 작은 쪽이 크다 || base below 1 → the smaller exponent wins
> ({1|2})^3 :: {1|8} > {1|32}
? −1 ≤ x ≤ 2 에서 y = 4^x − 2^(x + 1) + 3 의 최솟값과 최댓값은? // Find the minimum and maximum of y = 4^x − 2^(x + 1) + 3 for −1 ≤ x ≤ 2.
> t = 2^x → {1|2} ≤ t ≤ 4 :: 범위도 함께 바꾼다 // Change the interval as well
> y = t^2 - 2t + 3 = (t - 1)^2 + 2
> t = 1 → 2,  t = 4 → 11
> 최솟값 2, 최댓값 11 || minimum 2, maximum 11
! y = 2^x 가 언젠가 0이 된다 :: 늘 0보다 크다. 가까워질 뿐 // y = 2^x reaches 0 some day :: It is always positive, only getting near
! y = log_2 (x − 3) 의 점근선은 y축 :: 함께 옮겨져 x = 3 // The asymptote of y = log_2 (x − 3) is the y-axis :: It moved to x = 3
! t = 2^x 로 놓고 t의 범위를 잊는다 :: t > 0 이고 주어진 범위도 바꾼다 // Forget the range of t = 2^x :: t > 0, and convert the interval
& y = 3^x + 1의 치역은? :: y > 1 // Range of y = 3^x + 1? :: y > 1
& log_2 3과 log_2 5 중 큰 것은? :: log_2 5 // Larger: log_2 3 or log_2 5? :: log_2 5
& y = 5^x의 역함수는? :: y = log_5 x // Inverse of y = 5^x? :: y = log_5 x
* 지수는 (0, 1), 로그는 (1, 0). 밑이 1보다 크면 오르고 작으면 내린다. // Exponentials pass (0, 1), logs (1, 0). Base above 1 rises, below 1 falls.
# 방정식과 부등식
~ 세균 하나가 20분마다 둘로 갈라져요. 백만 마리가 되려면 몇 번 갈라져야 할까요? 2^x = 1000000. x가 지수에 숨은 방정식이에요! // One germ splits in two every 20 minutes. How many splits make a million? 2^x = 1000000: an equation with x hiding in the exponent!
= 밑을 맞춰라 // Match the bases
$ a^m = a^n ⇄ m = n,  log_a M = log_a N ⇄ M = N
% 모양 ; 방법 / 밑을 같게 할 수 있다 ; 지수끼리 비교 / a^(2x) 와 a^x 가 함께 있다 ; a^x = t (t > 0) / 밑을 같게 못 한다 ; 양쪽에 로그 / 로그의 합 ; 하나로 모아 진수끼리 비교 // shape ; method / bases can be matched ; compare exponents / a^(2x) with a^x ; a^x = t (t > 0) / bases cannot be matched ; take logs / sum of logs ; combine and compare arguments
= 부등식의 뒤집기 // Flipping the sign
$ a > 1: a^m > a^n → m > n
$ 0 < a < 1: a^m > a^n → m < n
@ gr; -2.5,3.5,-0.5,5; E0.5; Y2; p-1,2 :: y = ({1|2})^x : 2보다 높은 곳은 x < −1, 왼쪽이다 // y = ({1|2})^x is above 2 for x < −1, on the left
= 로그는 문지기가 있다 // Logs have a gatekeeper
- 풀기 전에 진수 > 0 인 범위를 적어요. // Before solving, write down where the arguments are positive.
- 방정식을 풀어요. // Solve.
- 나온 답 중 범위에 드는 것만 남겨요. // Keep only answers in that range.
? 3^(2x − 1) = 27 을 푸세요. // Solve 3^(2x − 1) = 27.
> 3^(2x − 1) = 3^3
> 2x - 1 = 3
> x = 2
? log_2 x + log_2 (x − 2) = 3 을 푸세요. // Solve log_2 x + log_2 (x − 2) = 3.
> x > 0, x > 2 → x > 2 :: 진수 조건부터 // Arguments first
> x(x - 2) = 2^3 = 8
> x^2 - 2x - 8 = 0 → (x - 4)(x + 2) = 0
> x = 4 :: −2 는 문지기에게 걸린다 // −2 is stopped by the gatekeeper
? ({1|3})^x > {1|9} 을 푸세요. // Solve ({1|3})^x > {1|9}.
> ({1|3})^x > ({1|3})^2
> x < 2 :: 밑이 1보다 작아 뒤집힌다 // Base below 1: the sign flips
? 4^x − 3 × 2^(x + 1) + 8 = 0 을 푸세요. // Solve 4^x − 3 × 2^(x + 1) + 8 = 0.
> t = 2^x → t^2 - 6t + 8 = 0 :: 3 × 2 × 2^x = 6t
> (t - 2)(t - 4) = 0 → t = 2, 4
> x = 1, 2
! 밑이 {1|3} 인데 부등호를 그대로 둔다 :: 밑이 1보다 작으면 뒤집는다 // Keep the sign with base {1|3} :: Flip it when the base is below 1
! 진수 조건을 확인하지 않는다 :: 가짜 답이 섞인다 // Skip checking the arguments :: False answers slip in
! t = 2^x = −3 에서 x를 구한다 :: 2^x 는 음수가 될 수 없다 // Solve 2^x = −3 :: 2^x is never negative
& 2^x = {1|16}이면? :: x = −4 // 2^x = {1|16}? :: x = −4
& log_3 (x − 1) = 2이면? :: x = 10 // log_3 (x − 1) = 2? :: x = 10
& 밑이 {1|2}인 로그에서 log x > 0이면? :: 0 < x < 1 // With base {1|2}, when is log x > 0? :: 0 < x < 1
* 밑을 맞추고, 밑이 1보다 작으면 뒤집고, 로그는 진수 > 0. // Match bases, flip if the base is below 1, and for logs check arguments > 0.`;

  W.h2u2 = `
# 일반각과 호도법
~ 스케이트보드의 "720"은 두 바퀴 회전! 360°를 넘는 각이 정말 있는 거예요. 수학도 한 바퀴를 넘어 마음껏 돌아 봅시다. // A “720” on a skateboard is two full turns, so angles beyond 360° really exist. Let maths spin past one turn as well!
= 돌고 또 돌고 // Round and round
$ θ = 360° × n + α  (n은 정수) // θ = 360° × n + α  (n an integer)
+ 시계 반대 방향이 +, 시계 방향이 −예요. 한 바퀴를 더하거나 빼도 멈춘 자리는 같아요. // Anticlockwise is +, clockwise is −. Adding or removing full turns ends in the same place.
= 라디안 // Radians
@ sec; 57.3; r; 1; r :: 호의 길이가 반지름과 같을 때의 각이 1라디안 (약 57°) // Arc equal to the radius: the angle is 1 radian, about 57°
$ θ = {l|r}  (호의 길이 ÷ 반지름) // θ = {l|r}  (arc ÷ radius)
$ 180° = {πr|r} = π (라디안) // 180° = {πr|r} = π (radians)
+ 반 바퀴의 호는 πr이고, 호의 길이가 딱 π인 것은 반지름이 1일 때뿐이에요. 하지만 각은 길이가 아니라 비율이라서, r이 약분되어 어떤 원에서나 180° = π라디안이에요. // Half a turn has an arc of πr, so the arc itself equals π only when the radius is 1. But the angle is a ratio, not a length: r cancels, so 180° = π radians in every circle.
% 도 ; 30° ; 45° ; 60° ; 90° ; 180° ; 270° ; 360° / 라디안 ; {π|6} ; {π|4} ; {π|3} ; {π|2} ; π ; {3π|2} ; 2π // degrees ; 30° ; 45° ; 60° ; 90° ; 180° ; 270° ; 360° / radians ; {π|6} ; {π|4} ; {π|3} ; {π|2} ; π ; {3π|2} ; 2π
= 바꾸기 // Converting
- 도 → 라디안: {π|180} 를 곱해요. // Degrees to radians: times {π|180}.
- 라디안 → 도: π 자리에 180°를 넣으면 끝! // Radians to degrees: just put 180° for π!
? 60°를 라디안으로 나타내세요. // Write 60° in radians.
> 60 × {π|180}
> {π|3}
? {3π|4} 를 도로 나타내세요. // Write {3π|4} in degrees.
> {3 × 180°|4}
> 135°
? 800°는 어느 사분면의 각일까요? // In which quadrant is 800°?
> 800° = 360° × 2 + 80°
> 80°는 0°와 90° 사이 || 80° is between 0° and 90°
> 제1사분면 || Quadrant 1
? θ가 제2사분면의 각일 때 {θ|2} 는 몇 사분면의 각일까요? // θ is in quadrant 2. In which quadrants can {θ|2} be?
> 360°n + 90° < θ < 360°n + 180°
> 180°n + 45° < {θ|2} < 180°n + 90° :: 모두 2로 나눈다 // Halve everything
> n이 짝수: 45°~90°, n이 홀수: 225°~270° || n even: 45° to 90°, n odd: 225° to 270°
> 제1 또는 제3사분면 || Quadrant 1 or 3
! 90°는 제1사분면의 각이다 :: 축 위의 각은 어느 사분면도 아니다 // 90° is in quadrant 1 :: Angles on an axis are in no quadrant
! π = 180 이라고 쓴다 :: π라디안 = 180° 이다. 수 π는 약 3.14 // Write π = 180 :: π radians = 180°; the number π is about 3.14
! −30° 는 없는 각이다 :: 시계 방향으로 30°, 330°와 같은 자리 // −30° does not exist :: It is 30° clockwise, the same place as 330°
& 210°는 라디안으로? :: {7π|6} // 210° in radians? :: {7π|6}
& {5π|6}는 몇 도? :: 150° // {5π|6} in degrees? :: 150°
& −400°와 같은 자리의 가장 작은 양의 각은? :: 320° // Smallest positive angle with the place of −400°? :: 320°
* 180° = π라디안. 한 바퀴를 더하거나 빼도 같은 자리. // 180° = π radians. Whole turns do not change the place.
# 부채꼴
~ 도로 재던 부채꼴 공식에는 {x|360} 이 귀찮게 붙어 있었죠. 라디안으로 바꾸는 순간, 그 꼬리표가 싹 사라져요! // Sector formulas in degrees always dragged {x|360} along. Switch to radians and that tag vanishes!
= 짧아진 공식 // Shorter formulas
$ l = rθ,  S = {1|2}r^2 θ = {1|2}rl
@ sec; 60; 6; {π|3}; 2π :: 반지름 6, 각 {π|3} → 호 6 × {π|3} = 2π // Radius 6, angle {π|3} → arc 6 × {π|3} = 2π
% 구하는 것 ; 도 ; 라디안 / 호의 길이 ; 2πr × {x|360} ; rθ / 넓이 ; πr^2 × {x|360} ; {1|2}r^2 θ // find ; degrees ; radians / arc ; 2πr × {x|360} ; rθ / area ; πr^2 × {x|360} ; {1|2}r^2 θ
= 삼각형처럼 보기 // See it as a triangle
+ S = {1|2} × 호 × 반지름. 부채꼴을 아주 가늘게 자르면 높이가 r인 삼각형들이고, 밑변을 다 모으면 호가 되니까요. // S = {1|2} × arc × radius. Slice a sector very finely and you get triangles of height r whose bases add up to the arc.
= 둘레가 정해진 부채꼴 // Fixed perimeter
- 둘레 = 2r + l. 반지름 두 개를 잊지 마세요! // Perimeter = 2r + l. Remember both radii!
- l을 r로 나타내 S를 r의 이차식으로 만들어요. // Write l with r so that S is a quadratic in r.
- 완전제곱으로 최댓값을 찾아요. // Complete the square for the maximum.
? 반지름 6, 중심각 {π|3} 인 부채꼴의 호의 길이는? // Radius 6, angle {π|3}. Find the arc.
> l = 6 × {π|3}
> 2π
? 위 부채꼴의 넓이는? // Find the area of that sector.
> {1|2} × 6 × 2π :: S = {1|2}rl
> 6π
? 둘레가 12인 부채꼴의 넓이가 가장 클 때 반지름은? // A sector has perimeter 12. Which radius gives the greatest area?
> l = 12 - 2r
> S = {1|2}r(12 - 2r) = -r^2 + 6r
> = -(r - 3)^2 + 9
> r = 3
? 넓이가 최대일 때 위 부채꼴의 중심각은? // What is the angle of that largest sector?
> l = 12 - 6 = 6
> θ = {l|r} = {6|3} = 2 :: 약 115° // About 115°
> 2라디안 || 2 radians
! l = rθ 에 60을 넣는다 :: 도가 아니라 {π|3} 를 넣는다 // Put 60 into l = rθ :: Use {π|3}, not degrees
! 둘레 = 호의 길이 :: 반지름 2개를 더한다 // Perimeter = arc :: Add two radii
! S = {1|2}rθ :: r^2 이다. {1|2}r^2 θ // S = {1|2}rθ :: r is squared: {1|2}r^2 θ
& r = 4, θ = 2이면 l은? :: 8 // r = 4, θ = 2. Arc? :: 8
& r = 4, l = 6이면 S는? :: 12 // r = 4, l = 6. Area? :: 12
& 호가 5π, 반지름이 6이면 각은? :: {5π|6} // Arc 5π, radius 6. Angle? :: {5π|6}
* l = rθ, S = {1|2}rl. 각은 꼭 라디안으로. // l = rθ, S = {1|2}rl, with the angle in radians.
# 삼각함수의 정의
~ 대관람차에 탔어요. 내 높이는 sin, 앞뒤 위치는 cos. 바퀴가 돌면 둘이 번갈아 커졌다 작아졌다! 삼각비가 삼각형을 탈출해 놀이공원으로 갔네요. // You ride a Ferris wheel: your height is sin, your sideways place cos. As it turns, they swell and shrink by turns. Trigonometry has escaped the triangle and gone to the fair!
= 원 위의 점으로 정하기 // Defined by a point on a circle
$ sin θ = {y|r},  cos θ = {x|r},  tan θ = {y|x}  (x ≠ 0)
@ gr; -6.5,6.5,-6,6; O0,0,5,5; G0,0,3,-4; G3,0,3,-4; p3,-4,(3, −4) :: 점 (3, −4) : r = 5, 높이 −4, 가로 3 // The point (3, −4): r = 5, height −4, across 3
+ 직각삼각형으로는 90°까지만 가능했지만, 점의 좌표로 정하면 어떤 각도 돼요. // A right triangle stops at 90°, but coordinates work for every angle.
= 셋 사이의 약속 // The ties between them
$ tan θ = {sin θ|cos θ},  sin^2 θ + cos^2 θ = 1
- 하나를 알면 sin^2 + cos^2 = 1 로 다른 하나의 크기를 구해요. // Knowing one, use sin^2 + cos^2 = 1 for the size of the other.
- 부호는 사분면을 보고 정해요. // Take the sign from the quadrant.
= 합과 곱 // Sum and product
$ (sin θ + cos θ)^2 = 1 + 2 sin θ cos θ
% 아는 것 ; 구할 수 있는 것 / sin θ + cos θ ; 제곱하면 sin θ cos θ / sin θ cos θ ; (sin θ − cos θ)^2 = 1 − 2 sin θ cos θ // known ; you can find / sin θ + cos θ ; square it for sin θ cos θ / sin θ cos θ ; (sin θ − cos θ)^2 = 1 − 2 sin θ cos θ
? 점 (3, −4)를 지나는 각 θ의 sin θ, cos θ는? // θ passes through (3, −4). Find sin θ and cos θ.
> r = √(9 + 16) = 5
> sin θ = -{4|5},  cos θ = {3|5}
? θ가 제2사분면의 각이고 sin θ = {3|5} 일 때 cos θ는? // θ is in quadrant 2 with sin θ = {3|5}. Find cos θ.
> cos^2 θ = 1 - {9|25} = {16|25}
> 제2사분면에서 x < 0 || in quadrant 2, x < 0
> -{4|5}
? sin θ + cos θ = {1|2} 일 때 sin θ cos θ는? // If sin θ + cos θ = {1|2}, find sin θ cos θ.
> 1 + 2 sin θ cos θ = {1|4} :: 양쪽을 제곱 // Square both sides
> 2 sin θ cos θ = -{3|4}
> -{3|8}
? {cos θ|1 + sin θ} + {1 + sin θ|cos θ} 를 간단히 하세요. // Simplify {cos θ|1 + sin θ} + {1 + sin θ|cos θ}.
> {cos^2 θ + (1 + sin θ)^2|(1 + sin θ)cos θ} :: 통분 // Common denominator
> cos^2 θ + 1 + 2 sin θ + sin^2 θ = 2 + 2 sin θ
> {2(1 + sin θ)|(1 + sin θ)cos θ} = {2|cos θ}
! r을 음수로 둔다 :: 거리이므로 언제나 양수 // Let r be negative :: It is a distance, always positive
! sin^2 θ = sin θ^2 :: (sin θ)^2 이라는 뜻이다 // sin^2 θ = sin θ^2 :: It means (sin θ)^2
! cos θ = {4|5} 로 끝낸다 :: 사분면을 보고 부호를 정한다 // Stop at cos θ = {4|5} :: The quadrant decides the sign
& (−1, 0)의 각의 cos은? :: −1 // cos for the point (−1, 0)? :: −1
& sin θ = 1이면 cos θ는? :: 0 // sin θ = 1. cos θ? :: 0
& (−2, 2)의 각의 tan은? :: −1 // tan for (−2, 2)? :: −1
* sin은 높이, cos은 가로, tan은 기울기. sin^2 + cos^2 = 1. // sin is height, cos is across, tan is slope. sin^2 + cos^2 = 1.
# 사분면별 부호
~ 올-싸-탄-코! 마법 주문 같죠? 1사분면은 올(all) 플러스, 2는 싸인, 3은 탄젠트, 4는 코사인. 부호 걱정을 날려 주는 네 글자 주문이에요. // Remember CAST, or “All Students Take Calculus”: quadrant 1 all positive, 2 sine, 3 tangent, 4 cosine. A spell against sign mistakes!
= 부호는 좌표의 부호 // Signs of the coordinates
@ tb; ,1,2,3,4/sin (y),+,+,−,−/cos (x),+,−,−,+/tan,+,−,+,− :: 위의 수는 사분면 // The top row is the quadrant
+ 외우기 전에 생각해요. sin은 높이라 위쪽(1, 2)이 +, cos은 가로라 오른쪽(1, 4)이 +예요. // Think before memorizing: sin is height, so + above (1, 2); cos is across, so + on the right (1, 4).
= 큰 각을 작은 각으로 // Big angles to small ones
% 각 ; sin ; cos ; tan / −θ ; −sin θ ; cos θ ; −tan θ / π − θ ; sin θ ; −cos θ ; −tan θ / π + θ ; −sin θ ; −cos θ ; tan θ / {π|2} − θ ; cos θ ; sin θ ; {1|tan θ} // angle ; sin ; cos ; tan / −θ ; −sin θ ; cos θ ; −tan θ / π − θ ; sin θ ; −cos θ ; −tan θ / π + θ ; −sin θ ; −cos θ ; tan θ / {π|2} − θ ; cos θ ; sin θ ; {1|tan θ}
- 어느 사분면인지 보고 부호를 정해요. // Find the quadrant and fix the sign.
- 가로축까지의 예각을 구해요. // Find the acute angle to the horizontal axis.
- 그 예각의 값에 부호를 붙여요. // Attach the sign to the value for that acute angle.
? sin θ < 0, cos θ > 0 이면 몇 사분면? // sin θ < 0 and cos θ > 0. Which quadrant?
> 아래쪽이고 오른쪽 || below and to the right
> 제4사분면 || Quadrant 4
? sin 210° 의 값은? // Find sin 210°.
> 210° = 180° + 30° → 제3사분면, sin은 − || 210° = 180° + 30° → quadrant 3, sin is −
> -sin 30° = -{1|2}
? cos {5π|3} 의 값은? // Find cos {5π|3}.
> {5π|3} = 2π - {π|3} → 제4사분면, cos은 + || {5π|3} = 2π - {π|3} → quadrant 4, cos is +
> cos {π|3} = {1|2}
? sin^2 10° + sin^2 20° + … + sin^2 80° 의 값은? // Find sin^2 10° + sin^2 20° + … + sin^2 80°.
> sin 80° = cos 10°, sin 70° = cos 20°, …
> sin^2 10° + sin^2 80° = sin^2 10° + cos^2 10° = 1 :: 짝을 지으면 1 // Each pair makes 1
> 4쌍 → 4 || 4 pairs → 4
! cos(−θ) = −cos θ :: cos은 좌우만 보므로 그대로 cos θ // cos(−θ) = −cos θ :: Across is unchanged: cos θ
! 150°의 예각을 세로축에서 잰다 :: 가로축까지 30° // Measure 150° from the vertical axis :: From the horizontal: 30°
! sin 210° = sin 30° :: 제3사분면이라 −를 붙인다 // sin 210° = sin 30° :: Quadrant 3 needs a minus
& tan 225°는? :: 1 // tan 225°? :: 1
& cos 120°는? :: −{1|2} // cos 120°? :: −{1|2}
& sin(π − θ)는? :: sin θ // sin(π − θ)? :: sin θ
* 부호는 사분면, 크기는 가로축까지의 예각. // Sign from the quadrant, size from the acute angle to the horizontal axis.
# 그래프의 주기와 최댓값
~ 심장 박동, 밀물과 썰물, 기타 소리. 되풀이되는 것에는 모두 파도가 숨어 있어요. 그 파도의 높이와 빠르기를 읽는 법을 배워요. // Heartbeats, tides, guitar strings: whatever repeats hides a wave. Learn to read its height and its speed.
= 세 숫자의 일 // What three numbers do
$ y = a sin bx + c
% 숫자 ; 하는 일 / a ; 위아래로 ∣a∣만큼 출렁인다 / b ; 주기 {2π|∣b∣} (클수록 빨리 돈다) / c ; 전체를 위로 c만큼 // number ; job / a ; swings ∣a∣ up and down / b ; period {2π|∣b∣}, larger is faster / c ; lifts everything by c
@ gr; -0.6,6.8,-4,4; S3,2; Y3; Y-3 :: y = 3 sin 2x : 최댓값 3, 최솟값 −3, 주기 π (그림에 두 번 나온다) // y = 3 sin 2x: maximum 3, minimum −3, period π (two waves shown)
$ 최댓값 ∣a∣ + c,  최솟값 −∣a∣ + c // maximum ∣a∣ + c,  minimum −∣a∣ + c
= 탄젠트는 다르다 // Tangent is different
+ y = a tan bx 는 주기가 {π|∣b∣} 이고, 끝없이 올라가므로 최댓값이 없어요. 점근선이 있지요. // y = a tan bx has period {π|∣b∣}, no maximum since it climbs for ever, and it has asymptotes.
= 식을 거꾸로 찾기 // Finding the equation
- (최댓값 + 최솟값) ÷ 2 = c // (max + min) ÷ 2 = c
- (최댓값 − 최솟값) ÷ 2 = ∣a∣ // (max − min) ÷ 2 = ∣a∣
- 2π ÷ 주기 = ∣b∣ // 2π ÷ period = ∣b∣
? y = 3 sin 2x 의 최댓값과 주기는? // Find the maximum and period of y = 3 sin 2x.
> -1 ≤ sin 2x ≤ 1 → 최댓값 3 || -1 ≤ sin 2x ≤ 1 → maximum 3
> {2π|2} = π
> 3, π
? y = −2 cos x + 5 의 최솟값은? // Find the minimum of y = −2 cos x + 5.
> cos x = 1 일 때 가장 작다 || smallest when cos x = 1
> -2 + 5 = 3
? y = a sin bx + 1 (a > 0, b > 0)의 최댓값이 5, 주기가 4π 일 때 a, b는? // y = a sin bx + 1 (a, b > 0) has maximum 5 and period 4π. Find a and b.
> a + 1 = 5 → a = 4
> {2π|b} = 4π → b = {1|2}
? y = sin^2 x + 2 cos x 의 최댓값은? // Find the maximum of y = sin^2 x + 2 cos x.
> 1 - cos^2 x + 2 cos x :: 한 가지 함수로 // One function only
> t = cos x → y = -(t - 1)^2 + 2,  -1 ≤ t ≤ 1
> t = 1 → 2
! y = 3 sin 2x 의 주기는 2π × 2 = 4π :: 2로 나눈다. π // The period of y = 3 sin 2x is 4π :: Divide by 2: π
! 최솟값 = −a (c가 있어도) :: −∣a∣ + c // Minimum = −a even with c :: −∣a∣ + c
! tan의 최댓값은 1 :: 최댓값이 없다 // The maximum of tan is 1 :: It has none
& y = cos 4x의 주기는? :: {π|2} // Period of y = cos 4x? :: {π|2}
& y = tan 3x의 주기는? :: {π|3} // Period of y = tan 3x? :: {π|3}
& y = −5 sin x − 1의 최댓값은? :: 4 // Maximum of y = −5 sin x − 1? :: 4
* a는 높이, b는 빠르기, c는 위치. 주기는 {2π|∣b∣}. // a is height, b is speed, c is position. Period {2π|∣b∣}.
# 사인법칙과 코사인법칙
~ 산꼭대기까지 직접 재지 않고, 두 곳에서 본 각만으로 높이를 구해요. 에베레스트의 높이도 이렇게 160 km 넘게 떨어진 곳에서 재었답니다! // Find a mountain’s height without climbing, just from angles seen at two places. Everest was measured this way from more than 160 km off!
= 두 법칙 // Two rules
$ {a|sin A} = {b|sin B} = {c|sin C} = 2R
$ a^2 = b^2 + c^2 − 2bc cos A
$ cos A = {b^2 + c^2 − a^2|2bc}
@ tri; A; B; C; a; b; c :: 각 A의 맞은편이 변 a. 짝을 맞추는 것이 시작 // Side a faces angle A: pairing them is step one
= 어느 것을 쓸까 // Which one to use?
% 아는 것 ; 법칙 / 한 변과 두 각 ; 사인법칙 / 외접원의 반지름이 나온다 ; 사인법칙 / 두 변과 끼인각 ; 코사인법칙 / 세 변 ; 코사인법칙 (cos A = … 꼴) // you know ; rule / a side and two angles ; sine rule / the circumradius appears ; sine rule / two sides and the angle between ; cosine rule / three sides ; cosine rule, cos A = …
+ 코사인법칙에서 A = 90° 이면 cos A = 0, 피타고라스 정리가 돼요. 코사인법칙은 피타고라스의 업그레이드! // With A = 90°, cos A = 0 and the cosine rule is Pythagoras. It is Pythagoras upgraded!
= 알아 두면 빨라요 // Time savers
- a : b : c = sin A : sin B : sin C // a : b : c = sin A : sin B : sin C
- 넓이 = {1|2}bc sin A = {abc|4R} // area = {1|2}bc sin A = {abc|4R}
- 가장 큰 각은 가장 긴 변의 맞은편 // the largest angle faces the longest side
? A = 30°, a = 5 인 삼각형의 외접원의 반지름은? // A = 30° and a = 5. Find the circumradius.
> 2R = {5|sin 30°} = 5 ÷ {1|2} = 10
> R = 5
? b = 5, c = 8, A = 60° 일 때 a는? // b = 5, c = 8, A = 60°. Find a.
> a^2 = 25 + 64 - 2 × 5 × 8 × {1|2} = 49
> a = 7
? 세 변이 3, 5, 7인 삼각형의 가장 큰 각은? // Sides 3, 5, 7. Find the largest angle.
> cos A = {9 + 25 − 49|2 × 3 × 5} = {−15|30} = -{1|2} :: 7의 맞은편 // Opposite 7
> 120°
? 삼각형 ABC에서 a cos A = b cos B 이면 어떤 삼각형일까요? // In △ABC, a cos A = b cos B. What kind of triangle is it?
> a × {b^2 + c^2 − a^2|2bc} = b × {a^2 + c^2 − b^2|2ac} :: 변으로 바꾼다 // Turn into sides
> a^2(b^2 + c^2 - a^2) = b^2(a^2 + c^2 - b^2) :: 양쪽에 2abc를 곱한다 // Multiply by 2abc
> c^2(a^2 - b^2) - (a^4 - b^4) = 0 → (a^2 - b^2)(c^2 - a^2 - b^2) = 0
> a = b 인 이등변삼각형 또는 C = 90° 인 직각삼각형 || isosceles with a = b, or right-angled at C
! {a|sin A} = R :: 2R 이다 // {a|sin A} = R :: It is 2R
! 두 변과 끼인각에 사인법칙 :: 짝이 없어 코사인법칙 // Sine rule for two sides and the angle between :: No pair is known: cosine rule
! cos A 가 음수면 잘못 풀었다 :: 둔각이면 음수가 맞다 // A negative cos A is a mistake :: For an obtuse angle it is right
& a = 4, sin A = {1|2}이면 R은? :: 4 // a = 4, sin A = {1|2}. R? :: 4
& b = 3, c = 4, A = 90°이면 a는? :: 5 // b = 3, c = 4, A = 90°. a? :: 5
& sin A : sin B : sin C = 2 : 3 : 4이면 a : b : c는? :: 2 : 3 : 4 // sin A : sin B : sin C = 2 : 3 : 4. a : b : c? :: 2 : 3 : 4
* 짝이 보이면 사인, 끼인각이나 세 변이면 코사인. // A pair in sight: sine. Angle between or three sides: cosine.`;

  W.h2u3 = `
# 등차수열
~ 계단은 한 칸마다 똑같이 높아져요. 용돈을 매주 1000원씩 모아도 똑같이 늘고요. "같은 수를 더하는 줄", 등차수열이에요. // Every stair rises by the same height. Saving 1000 won a week grows the same way. A line that keeps adding the same number: an arithmetic sequence.
= 계단의 식 // The staircase formula
$ aₙ = a + (n − 1)d
@ ce; 3,7,11,15; +4 :: 네 번째까지 +4를 세 번 // Three +4s to reach the fourth
+ n번째 칸까지 오르는 계단은 n − 1 개. 첫 칸은 오르지 않고 시작하니까요. // Reaching the nth takes n − 1 steps, since you start on the first.
= 식의 모양으로 알아보기 // Recognizing it
$ aₙ = dn + (a − d)
+ n의 일차식이면 등차수열이고, n의 계수가 바로 공차예요. aₙ = 4n − 1 이면 공차 4! // If it is linear in n it is arithmetic, and the coefficient of n is d. aₙ = 4n − 1 has d = 4!
= 등차중항 // The middle term
$ a, b, c 가 등차수열 ⇄ 2b = a + c // a, b, c arithmetic ⇄ 2b = a + c
- 세 수를 모를 때는 a − d, a, a + d 로 놓아요. 더하면 3a! // For three unknowns use a − d, a, a + d: the sum is 3a!
- 두 항을 알면 번호의 차로 공차를 구해요. // From two terms, divide by the gap in positions.
% 아는 것 ; 공차 / 제m항, 제n항 ; {aₙ − aₘ|n − m} // you know ; common difference / terms m and n ; {aₙ − aₘ|n − m}
? 3, 7, 11, … 의 제20항은? // Find the 20th term of 3, 7, 11, ….
> a = 3,  d = 4
> 3 + 19 × 4 = 79
? 제3항이 10, 제7항이 26인 등차수열의 공차는? // Term 3 is 10 and term 7 is 26. Find the common difference.
> 26 - 10 = 16 :: 네 칸 동안 늘어난 양 // Growth over four steps
> 16 ÷ 4 = 4
? 4, x, 18이 등차수열일 때 x는? // 4, x, 18 are arithmetic. Find x.
> 2x = 4 + 18 = 22
> x = 11
? 등차수열을 이루는 세 수의 합이 15, 곱이 80일 때 세 수는? // Three numbers in arithmetic sequence have sum 15 and product 80. Find them.
> (a - d) + a + (a + d) = 15 → a = 5
> 5(25 - d^2) = 80 → d^2 = 9
> 2, 5, 8
! aₙ = a + nd :: 첫째항에는 더하지 않으므로 n − 1 // aₙ = a + nd :: Nothing is added for the first: n − 1
! 10, 7, 4, … 의 공차는 3 :: 줄어들므로 −3 // The difference of 10, 7, 4, … is 3 :: It falls: −3
! 등차중항을 √(ac) 로 구한다 :: 더하는 수열은 평균 // The middle is √(ac) :: For adding sequences take the average
& aₙ = 5 − 2n의 공차는? :: −2 // Difference of aₙ = 5 − 2n? :: −2
& 2, 5, 8, …에서 50은 몇째? :: 17번째 // Where is 50 in 2, 5, 8, …? :: 17th
& 6과 14 사이에 하나를 넣어 등차수열로? :: 10 // One number between 6 and 14? :: 10
* 첫째항에서 공차를 n − 1번 더한다. // Add the difference n − 1 times.
# 등차수열의 합
~ 볼링핀은 1 + 2 + 3 + 4 = 10개. 그럼 100줄이면? 하나씩 더하지 말고, 똑같은 삼각형을 거꾸로 붙여 봐요. 네모가 되죠? // Bowling pins: 1 + 2 + 3 + 4 = 10. And 100 rows? Do not add one by one. Turn a copy upside down, join it, and you get a rectangle!
= 거꾸로 더하기 // Add it backwards
@ tb; 앞에서//forward,1,2,3,4/뒤에서//back,4,3,2,1/합//sum,5,5,5,5 :: 5가 4개 = 20, 반으로 10 // Four 5s make 20, half is 10
$ Sₙ = {n(a + l)|2} = {n(2a + (n − 1)d)|2}
= 언제 무엇을 // Which to use
% 아는 것 ; 공식 / 첫째항과 끝항 ; {n(a + l)|2} / 첫째항과 공차 ; {n(2a + (n − 1)d)|2} // you know ; formula / first and last terms ; {n(a + l)|2} / first term and difference ; {n(2a + (n − 1)d)|2}
+ Sₙ 은 n의 이차식이고 상수항이 없어요. Sₙ = 2n^2 + 3n 처럼요. // Sₙ is a quadratic in n with no constant term, such as Sₙ = 2n^2 + 3n.
= 합이 가장 클 때 // When the sum is greatest
- 첫째항이 양수이고 공차가 음수인 수열이에요. // The first term is positive and d is negative.
- 양수인 항까지만 더하면 합이 가장 커요. // Add just the positive terms.
- 0인 항이 있으면 거기까지 더해도 합이 같아요. // If a term is 0, including it changes nothing.
? 1 + 2 + … + 50 은? // Find 1 + 2 + … + 50.
> {50 × (1 + 50)|2}
> 25 × 51 = 1275
? 첫째항 2, 공차 3인 수열의 첫 10항의 합은? // First term 2, difference 3. Add the first 10 terms.
> l = 2 + 9 × 3 = 29
> {10 × (2 + 29)|2} = 155
? 첫째항 20, 공차 −3인 수열의 합이 가장 클 때는 몇 항까지? // First term 20, difference −3. How many terms give the greatest sum?
> aₙ = 23 - 3n > 0 → n < {23|3}
> n = 7 :: 7.67보다 작은 가장 큰 자연수 // The largest whole number below 7.67
? 100 이하의 자연수 중 3의 배수의 합은? // Add all multiples of 3 up to 100.
> 3, 6, …, 99 → 99 ÷ 3 = 33개 || 3, 6, …, 99 → 99 ÷ 3 = 33 terms
> {33 × (3 + 99)|2}
> 1683
! 항의 개수를 끝수로 센다 (3 + 6 + … + 99를 99개) :: 33개 // Count 99 terms in 3 + 6 + … + 99 :: There are 33
! 2로 나누는 것을 잊는다 :: 두 번 더했으므로 반 // Forget to halve :: It was added twice
! S₁₀ 을 a₁₀ 과 헷갈린다 :: S는 합, a는 한 항 // Mix up S₁₀ and a₁₀ :: S is a sum, a is one term
& 1 + 3 + … + 19는? :: 10^2 = 100 // 1 + 3 + … + 19? :: 10^2 = 100
& 첫째항 5, 끝항 25, 항이 6개인 합은? :: 90 // First 5, last 25, six terms? :: 90
& a₁ + a₉ = 10이면 S₉는? :: 45 // a₁ + a₉ = 10. S₉? :: 45
* (처음 + 끝) × 개수 ÷ 2. // (First + last) × number of terms ÷ 2.
# 등비수열
~ 연예인 소식을 한 사람이 세 명에게, 그 세 명이 또 세 명에게… 열 번이면 거의 6만 명! 곱해서 자라는 줄은 정말 무섭게 빨라요. // One person tells three friends, each tells three more… after ten rounds almost 60,000 hear it! Sequences that multiply grow frighteningly fast.
= 곱하는 줄 // Multiply each time
$ aₙ = ar^(n − 1),  b^2 = ac
@ ce; 2,6,18,54; ×3 :: 네 번째까지 ×3을 세 번 // Three ×3s to the fourth
% 견주기 ; 등차수열 ; 등비수열 / 하는 일 ; d를 더한다 ; r을 곱한다 / 일반항 ; a + (n − 1)d ; ar^(n − 1) / 가운데 항 ; 2b = a + c ; b^2 = ac / 합 ; 거꾸로 더하기 ; r을 곱해 빼기 // compare ; arithmetic ; geometric / does ; adds d ; multiplies by r / nth term ; a + (n − 1)d ; ar^(n − 1) / middle ; 2b = a + c ; b^2 = ac / sum ; add backwards ; multiply by r and subtract
= 합 // The sum
$ Sₙ = {a(r^n − 1)|r − 1}  (r ≠ 1),  Sₙ = na  (r = 1)
+ S에 r을 곱하면 한 칸씩 밀려서, 빼면 가운데가 몽땅 지워지고 양 끝만 남아요. // Multiply S by r and everything shifts one place; subtract and only the two ends survive.
= 저금통의 비밀 // The secret of savings
- 이자율이 연 5%이면 1년마다 1.05를 곱해요. // At 5% a year, multiply by 1.05 each year.
- 해마다 같은 돈을 넣으면 등비수열의 합이 돼요. // Paying in the same amount yearly gives a geometric sum.
? 2, 6, 18, … 의 제6항은? // Find the 6th term of 2, 6, 18, ….
> 2 × 3^5 = 2 × 243
> 486
? 1 + 2 + 4 + … + 512 는? // Find 1 + 2 + 4 + … + 512.
> 512 = 2^9 → 항은 10개 || 512 = 2^9 → 10 terms
> {2^10 − 1|2 − 1} = 1023
? 3, x, 48이 등비수열일 때 양수 x는? // 3, x, 48 are geometric. Find the positive x.
> x^2 = 3 × 48 = 144
> x = 12
? 첫 3항의 합이 7, 첫 6항의 합이 63인 등비수열의 공비는? (공비는 실수) // A geometric sequence has S₃ = 7 and S₆ = 63. Find the real ratio.
> S₆ = S₃ + r^3 S₃ = S₃(1 + r^3) :: 뒤의 세 항은 앞의 세 항에 r^3 을 곱한 것 // The next three are r^3 times the first three
> 1 + r^3 = 9 → r^3 = 8
> r = 2
! aₙ = ar^n :: 첫째항은 곱하지 않으므로 r^(n − 1) // aₙ = ar^n :: The first is not multiplied: r^(n − 1)
! 2 × 3^4 = 6^4 :: 거듭제곱 먼저, 2 × 81 = 162 // 2 × 3^4 = 6^4 :: Powers first: 2 × 81 = 162
! r = 1 에도 합 공식을 쓴다 :: 분모가 0. 합은 na // Use the sum formula with r = 1 :: The denominator is 0; the sum is na
& 81, 27, 9, …의 공비는? :: {1|3} // Ratio of 81, 27, 9, …? :: {1|3}
& 1, −2, 4, …의 제5항은? :: 16 // 5th term of 1, −2, 4, …? :: 16
& 5 + 5 + … (20개)는? :: 100 // 5 + 5 + … (20 terms)? :: 100
* 공비를 n − 1번 곱한다. 합은 r을 곱해 빼면 양 끝만 남는다. // Multiply n − 1 times. For sums, multiply by r and subtract: only the ends stay.
# 합과 일반항의 관계
~ 저금통에 어제까지 5000원, 오늘까지 7000원. 오늘 넣은 돈은? 2000원! "합의 차이 = 그날 넣은 것". 이 단원은 이게 다예요. // Your money box held 5000 won yesterday and 7000 today. What went in today? 2000! The difference of totals is today’s share. That is the whole idea.
= 오늘까지 − 어제까지 // Up to today minus up to yesterday
$ aₙ = Sₙ − Sₙ₋₁  (n ≥ 2),  a₁ = S₁
@ bar; 5:S₄; 2:a₅ :: S₅ 에서 S₄ 를 빼면 a₅ 만 남는다 // S₅ minus S₄ leaves a₅
= 왜 n ≥ 2 일까 // Why n ≥ 2?
+ 첫날에는 "어제까지"가 없어요. S₀ 은 정하지 않았으니 a₁ 은 S₁ 으로 따로 구해요. // On day one there is no “yesterday”. S₀ is not defined, so a₁ comes from S₁.
= 푸는 순서 // Steps
- n ≥ 2 에서 Sₙ − Sₙ₋₁ 을 계산해요. // Work out Sₙ − Sₙ₋₁ for n ≥ 2.
- a₁ = S₁ 을 구해요. // Find a₁ = S₁.
- 구한 식에 n = 1 을 넣어 a₁ 과 같은지 봐요. 같으면 한 식으로! // Put n = 1 in the formula; if it gives a₁, one formula is enough!
% Sₙ ; 첫째항부터 한 식? / n^2 + 3n (상수항 0) ; 그렇다 / n^2 + 3n + 1 (상수항 있음) ; 둘째항부터 // Sₙ ; one formula from the start? / n^2 + 3n, no constant ; yes / n^2 + 3n + 1, with a constant ; only from the second
? Sₙ = n^2 일 때 제5항은? // Sₙ = n^2. Find the 5th term.
> S₅ - S₄ = 25 - 16
> 9
? Sₙ = n^2 + 3n 일 때 일반항은? // Sₙ = n^2 + 3n. Find aₙ.
> n^2 + 3n - ((n - 1)^2 + 3(n - 1)) = 2n + 2
> a₁ = S₁ = 4,  2 × 1 + 2 = 4 :: 잘 맞는다 // It fits
> aₙ = 2n + 2
? Sₙ = 2^n + 1 일 때 첫째항과 제2항은? // Sₙ = 2^n + 1. Find the first two terms.
> a₁ = S₁ = 3
> a₂ = S₂ - S₁ = 5 - 3 = 2
> 3, 2
? Sₙ = 2aₙ − 1 일 때 a₅ 는? // Sₙ = 2aₙ − 1. Find a₅.
> n = 1: a₁ = 2a₁ - 1 → a₁ = 1
> aₙ = Sₙ - Sₙ₋₁ = 2aₙ - 2aₙ₋₁ → aₙ = 2aₙ₋₁ :: 공비 2인 등비수열 // Geometric with ratio 2
> a₅ = 2^4 = 16
! a₁ 을 확인하지 않는다 :: 상수항이 있으면 첫째항이 어긋난다 // Never check a₁ :: With a constant the first term does not fit
! aₙ = Sₙ₊₁ − Sₙ :: 그것은 다음 항 aₙ₊₁ // aₙ = Sₙ₊₁ − Sₙ :: That is the next term, aₙ₊₁
! Sₙ₋₁ 에서 한 곳만 n − 1 로 바꾼다 :: n이 있는 곳을 모두 바꾼다 // Change only one n in Sₙ₋₁ :: Change every n
& Sₙ = 3n이면 a₇은? :: 3 // Sₙ = 3n. a₇? :: 3
& S₁₀ = 50, S₉ = 41이면 a₁₀은? :: 9 // S₁₀ = 50, S₉ = 41. a₁₀? :: 9
& S₁₀ − S₇은 어떤 항들의 합? :: a₈ + a₉ + a₁₀ // S₁₀ − S₇ is the sum of? :: a₈ + a₉ + a₁₀
* 합의 차가 그 항. 첫째항은 S₁ 으로 따로. // The difference of sums is the term. Take the first from S₁.
# 시그마
~ Σ 는 겁나게 생겼지만 사실 게으른 사람을 위한 기호예요. "1부터 100까지 넣어서 다 더해!"를 한 글자로 줄인 것이거든요. // Σ looks scary, but it is for lazy people: one letter for “put in 1 to 100 and add it all up!”
= 읽는 법 // Reading it
$ Σ (k=1 → n) aₖ = a₁ + a₂ + … + aₙ
+ 아래는 시작 번호, 위는 끝 번호, 오른쪽은 무엇을 더할지예요. k는 자리만 맡은 문자라 i로 써도 같아요. // Below is the start, above the end, on the right what to add. The k is only a placeholder; i would do as well.
= 되는 것과 안 되는 것 // Allowed and not allowed
% 식 ; 되나? / Σ(aₖ + bₖ) = Σaₖ + Σbₖ ; 된다 / Σ c aₖ = c Σaₖ ; 된다 / Σ c = cn (1부터 n까지) ; 된다 / Σ aₖbₖ = Σaₖ × Σbₖ ; 안 된다! // formula ; allowed? / Σ(aₖ + bₖ) = Σaₖ + Σbₖ ; yes / Σ c aₖ = c Σaₖ ; yes / Σ c = cn, from 1 to n ; yes / Σ aₖbₖ = Σaₖ × Σbₖ ; no!
= 꼭 쓰는 세 공식 // Three sums to know
$ Σk = {n(n + 1)|2},  Σk^2 = {n(n + 1)(2n + 1)|6},  Σk^3 = ({n(n + 1)|2})^2
@ tb; n,1,2,3,4,5/Σk,1,3,6,10,15/Σk^3,1,9,36,100,225 :: 아랫줄은 윗줄의 제곱! 신기하죠? // The bottom row is the square of the one above. Magic!
= 도미노처럼 지우기 // Cancelling like dominoes
- {1|k(k + 1)} = {1|k} − {1|k + 1} 로 쪼개요. // Split {1|k(k + 1)} = {1|k} − {1|k + 1}.
- 차례로 쓰면 이웃끼리 지워져요. // Written in a row, neighbours cancel.
- 맨 앞과 맨 뒤만 남아요. // Only the first and last survive.
? Σ (k=1 → 5) (2k + 1) 은? // Find Σ (k=1 → 5) (2k + 1).
> 2 × 15 + 5 :: Σk = 15, 상수 1이 5개 // Σk = 15 and five 1s
> 35
? Σ (k=1 → 10) k^2 은? // Find Σ (k=1 → 10) k^2.
> {10 × 11 × 21|6}
> 385
? Σ (k=1 → 9) {1|k(k + 1)} 은? // Find Σ (k=1 → 9) {1|k(k + 1)}.
> (1 - {1|2}) + ({1|2} - {1|3}) + … + ({1|9} - {1|10})
> 1 - {1|10} = {9|10}
? 1 × 2 + 2 × 3 + 3 × 4 + … + 10 × 11 은? // Find 1 × 2 + 2 × 3 + … + 10 × 11.
> Σ (k=1 → 10) k(k + 1) = Σk^2 + Σk
> 385 + 55
> 440
! Σ (k=1 → 5) 3 = 3 :: 3을 다섯 번 더해 15 // Σ (k=1 → 5) 3 = 3 :: Five 3s: 15
! Σk^2 = (Σk)^2 :: 제곱의 합은 {n(n + 1)(2n + 1)|6} // Σk^2 = (Σk)^2 :: It is {n(n + 1)(2n + 1)|6}
! k = 3부터 시작하는데 공식을 그대로 쓴다 :: 1부터의 합에서 앞을 뺀다 // Use the formulas from k = 3 :: Take the first terms off the full sum
& Σ (k=1 → 4) k^2은? :: 30 // Σ (k=1 → 4) k^2? :: 30
& Σ (k=1 → 100) k는? :: 5050 // Σ (k=1 → 100) k? :: 5050
& Σaₖ = 7, Σbₖ = 2이면 Σ(aₖ − 2bₖ)는? :: 3 // Σaₖ = 7, Σbₖ = 2. Σ(aₖ − 2bₖ)? :: 3
* Σ는 "넣어서 모두 더하라". 덧셈과 상수배는 나누고, 곱은 못 나눈다. // Σ says “put in and add up”. Sums and multiples split; products do not.
# 수학적 귀납법
~ 도미노 1000개를 다 쓰러뜨리려면 1000번 밀어야 할까요? 아뇨! 첫 개를 밀고, "하나가 쓰러지면 다음도 쓰러진다"만 확인하면 돼요. 자연수는 끝이 없지만 증명은 두 단계! // Must you push 1000 dominoes one by one? No! Push the first and make sure each knocks over the next. The numbers never end, but the proof has two steps!
= 두 단계 // Two steps
- ① n = 1 일 때 참인지 확인해요. (첫 도미노) // ① Check n = 1. (The first domino)
- ② n = k 일 때 참이라고 하고, n = k + 1 일 때도 참임을 보여요. (옆 도미노) // ② Assume n = k and show n = k + 1. (The next domino)
- 두 가지가 다 되면 모든 자연수에서 참! // With both, it holds for all natural numbers!
@ ce; 1,2,3,…,k,k + 1 :: 하나가 다음을 쓰러뜨린다 // Each knocks over the next
= 왜 둘 다 필요할까 // Why both?
% 빠뜨리면 ; 생기는 일 / ①이 없다 ; 아무도 첫 도미노를 밀지 않았다 / ②가 없다 ; 첫 개만 쓰러지고 멈춘다 // missing ; what happens / ① ; nobody pushed the first / ② ; only the first falls
+ "모든 n에서 n = n + 1"은 ②만 보면 통과해요. 하지만 ①에서 1 = 2 가 거짓이라 무너지죠. // “n = n + 1 for all n” passes step ②, but fails ①, since 1 = 2 is false.
= ② 에서 할 일 // Doing step ②
+ 목표 식(n = k + 1)을 미리 적어 두고, 가정한 식에 다음 항을 더해 목표 모양으로 고쳐 가요. // Write the target for n = k + 1 first, then add the next term to your assumption and reshape it.
? 1 + 3 + … + (2n − 1) = n^2 의 첫 단계는? // Do the first step for 1 + 3 + … + (2n − 1) = n^2.
> 왼쪽: 1, 오른쪽: 1^2 = 1 || left: 1, right: 1^2 = 1
> n = 1 일 때 참 || True for n = 1
? 위 명제의 둘째 단계를 하세요. // Do the second step.
> 1 + 3 + … + (2k - 1) = k^2 이라고 하자 || assume 1 + 3 + … + (2k - 1) = k^2
> 양쪽에 다음 홀수 2k + 1 을 더한다: k^2 + 2k + 1 || add the next odd number 2k + 1: k^2 + 2k + 1
> = (k + 1)^2 → n = k + 1 에서도 참 || = (k + 1)^2 → true for n = k + 1
? 4^n − 1 이 3의 배수임을 귀납법으로 보이세요. // Show by induction that 4^n − 1 is a multiple of 3.
> n = 1: 4 - 1 = 3
> 4^k - 1 = 3m 이라고 하자 || assume 4^k - 1 = 3m
> 4^(k + 1) - 1 = 4 × 4^k - 1 = 4(3m + 1) - 1 = 12m + 3
> = 3(4m + 1) → 3의 배수 || = 3(4m + 1) → a multiple of 3
? n ≥ 5 일 때 2^n > n^2 임을 보이세요. // Show that 2^n > n^2 for n ≥ 5.
> n = 5: 32 > 25 :: 시작이 5인 도미노 // Dominoes starting at 5
> 2^k > k^2 이라고 하면 2^(k + 1) = 2 × 2^k > 2k^2 || assume 2^k > k^2; then 2^(k + 1) = 2 × 2^k > 2k^2
> 2k^2 - (k + 1)^2 = k^2 - 2k - 1 = (k - 1)^2 - 2 > 0 :: k ≥ 5 이면 16 − 2 이상 // For k ≥ 5 it is at least 16 − 2
> 2^(k + 1) > (k + 1)^2
! ① 을 건너뛴다 :: 첫 도미노가 없으면 아무 일도 없다 // Skip ① :: Without the first domino nothing falls
! ② 에서 n = k + 1 인 식을 참이라고 놓고 시작한다 :: 그것은 보여야 할 결론 // Start ② by assuming n = k + 1 :: That is what you must show
! 몇 개 넣어 맞으면 증명 끝 :: 예는 증명이 아니다 // A few examples prove it :: Examples are not a proof
& n ≥ 3에서 참임을 보일 때 첫 단계는? :: n = 3 // To prove it for n ≥ 3, first check? :: n = 3
& 1 + 2 + … + n의 ②에서 더할 항은? :: k + 1 // In ② for 1 + 2 + … + n, add which term? :: k + 1
& 2^n의 ②에서 2^(k + 1)은? :: 2 × 2^k // In ②, 2^(k + 1) is? :: 2 × 2^k
* 첫 도미노를 밀고, 하나가 다음을 쓰러뜨림을 보인다. // Push the first, and show each knocks over the next.`;
})(typeof window !== 'undefined' ? window : globalThis);
