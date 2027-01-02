/* IB 핵심 정리 페이지 (ib1~ib5). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.ib1 = `
# 연역 증명
~ "홀수끼리 더하면 늘 짝수야." 친구가 "정말? 999억과 1조 1도?"라고 물으면 어떻게 할까요? 하나하나 더해 볼 수는 없으니, 모든 홀수를 한꺼번에 다루는 방법이 필요해요. // “Odd plus odd is always even.” A friend asks, “Really? Even for enormous numbers?” You cannot add them all, so you need a way to handle every odd number at once.
= 문자 하나로 모든 수를 잡는다 // One letter catches every number
+ 2k라고 쓰면 k가 어떤 정수이든 짝수예요. k = 3이면 6, k = 500이면 1000. 문자 하나가 짝수 전체를 대표합니다. // Whatever integer k is, 2k is even: 6 for k = 3, 1000 for k = 500. One letter stands for every even number.
% 말 ; 문자로 ; 보기 / 짝수 ; 2k ; 6, 1000 / 홀수 ; 2k + 1 ; 7, 1001 / 연속한 두 수 ; n, n + 1 ; 8, 9 / 5의 배수 ; 5k ; 35 / 서로 다른 두 홀수 ; 2a + 1, 2b + 1 ; 3, 11 // in words ; in letters ; examples / even ; 2k ; 6, 1000 / odd ; 2k + 1 ; 7, 1001 / two consecutive ; n, n + 1 ; 8, 9 / multiple of 5 ; 5k ; 35 / two odd numbers ; 2a + 1, 2b + 1 ; 3, 11
= 증명의 세 걸음 // Three steps of a proof
- 주어진 것을 문자로 써요. // Write what is given in letters.
- 식을 정리해서 원하는 모양으로 바꿔요. // Rearrange into the shape you want.
- 왜 그 모양이면 되는지 한 문장으로 끝맺어요. // Finish with a sentence saying why that shape is enough.
= 원하는 모양을 먼저 떠올리기 // Know your target
+ 짝수임을 보이려면 2 × (정수), 7의 배수임을 보이려면 7 × (정수)가 목표예요. 목표를 알면 어디에서 묶어야 할지 보여요. // To show “even”, aim for 2 × (integer); for a multiple of 7, aim for 7 × (integer). Knowing the target tells you what to factor out.
$ 목표: (찾는 수) × (정수) // target: (the number) × (an integer)
? 홀수와 홀수의 합이 짝수임을 증명하세요. // Prove that odd + odd is even.
> (2a + 1) + (2b + 1) :: 서로 다른 홀수일 수 있으니 문자도 다르게 // Different odd numbers need different letters
> = 2a + 2b + 2 :: 더한다 // Add
> = 2(a + b + 1) :: 2로 묶는다. a + b + 1은 정수 // Take out 2; a + b + 1 is an integer
> 2 × (정수) → 짝수 || 2 × (integer) → even
^ 3 + 11 = 14
? 연속한 세 정수의 합이 3의 배수임을 증명하세요. // Prove that three consecutive integers add to a multiple of 3.
> n + (n + 1) + (n + 2) :: 가장 작은 수를 n이라 한다 // Call the smallest n
> = 3n + 3
> = 3(n + 1) :: 3 × (정수) // 3 × (integer)
^ 4 + 5 + 6 = 15
? 홀수의 제곱이 홀수임을 증명하세요. // Prove that the square of an odd number is odd.
> (2k + 1)^2 = 4k^2 + 4k + 1 :: 펼친다 // Expand
> = 2(2k^2 + 2k) + 1 :: 앞의 두 항만 2로 묶는다 // Take 2 out of the first two terms
> 2 × (정수) + 1 → 홀수 || 2 × (integer) + 1 → odd
? 연속한 두 홀수의 제곱의 차가 8의 배수임을 증명하세요. // Prove that the squares of two consecutive odd numbers differ by a multiple of 8.
> (2k + 3)^2 − (2k + 1)^2 :: 홀수 2k + 1의 다음 홀수는 2k + 3 // The odd number after 2k + 1 is 2k + 3
> = (4k^2 + 12k + 9) − (4k^2 + 4k + 1) :: 펼친다 // Expand
> = 8k + 8 :: 제곱항이 사라진다 // The squares cancel
> = 8(k + 1) :: 8 × (정수) // 8 × (integer)
^ 7^2 − 5^2 = 24 = 8 × 3
! 3 + 5 = 8, 7 + 9 = 16 이니 증명 끝 :: 예는 증명이 아니다. 문자로 모든 경우를 다룬다 // 3 + 5 = 8 and 7 + 9 = 16, so it is proved :: Examples are not proof; letters cover all cases
! 두 홀수를 모두 2k + 1로 쓴다 :: 그러면 같은 수끼리만 더한 것. 2a + 1, 2b + 1로 쓴다 // Writing both odd numbers as 2k + 1 :: That only adds a number to itself; use 2a + 1 and 2b + 1
! 끝을 3n + 3에서 멈춘다 :: 3(n + 1)로 묶고 "3의 배수"라고 말해야 끝 // Stopping at 3n + 3 :: Factor to 3(n + 1) and say “a multiple of 3”
& 짝수 2a와 2b의 곱은 어떤 수의 배수? :: 4 // The product of 2a and 2b is always a multiple of? :: 4
& 2k + 1 다음 홀수는? :: 2k + 3 // The odd number after 2k + 1? :: 2k + 3
& 6k + 4는 짝수? 홀수? :: 짝수, 2(3k + 2) // Is 6k + 4 even or odd? :: Even: 2(3k + 2)
* 문자로 쓰고, 목표 모양으로 묶고, 까닭을 한 문장으로 말한다. // Use letters, factor into the target shape, and say why in one sentence.
# 반례와 모순 증명
~ "우리 반 아이들은 모두 안경을 썼어." 이 말을 깨려면 안경 안 쓴 친구 한 명만 데려오면 돼요. 반대로 "외계인은 없다"는 어떻게 보일까요? // “Everyone in our class wears glasses.” One friend without glasses destroys the claim. But how would you show that something can never exist?
= 반례: 하나로 깨뜨리기 // Counterexample: one is enough
+ "모든 …", "언제나 …"라는 말은 단 하나의 예외로 거짓이 됩니다. 반례를 쓸 때는 수를 넣어 정말 어긋나는 것까지 보여 줘야 해요. // A claim with “all” or “always” falls to a single exception. Show the numbers so that everyone sees it fail.
% 주장 ; 반례 / 소수는 모두 홀수이다 ; 2 / x² ≥ x 는 언제나 참 ; x = 0.5 / n² + n + 41 은 언제나 소수 ; n = 40 // claim ; counterexample / all primes are odd ; 2 / x² ≥ x is always true ; x = 0.5 / n² + n + 41 is always prime ; n = 40
@ gr; -0.5,2,-0.4,3; P1,0,0; P1,0; p0.5,0.25; g1,1 :: y = x²이 y = x보다 아래로 내려가는 곳이 반례 // Where y = x² dips below y = x we find counterexamples
= 모순 증명 // Proof by contradiction
+ "없다", "아니다"를 보일 때 편해요. 있다고 해 보고 끝까지 따라가면 말이 안 되는 곳에 닿습니다. 그러면 처음 가정이 틀린 것! // It suits claims of “never” or “not”. Suppose it did happen, follow it through, and you reach nonsense. So the supposition was wrong!
- 결론이 거짓이라고 가정해요. // Assume the conclusion is false.
- 논리대로 따라가요. // Follow the logic.
- 모순이 나오면, 가정이 틀렸으니 결론이 참이에요. // A contradiction means the assumption fails, so the conclusion is true.
= 부정하는 법 // How to negate
% 원래 말 ; 부정 / x > 3 ; x ≤ 3 / A 또는 B ; A도 아니고 B도 아니다 / 모두 그렇다 ; 하나는 그렇지 않다 / 유한개이다 ; 무한히 많다 // statement ; negation / x > 3 ; x ≤ 3 / A or B ; neither A nor B / all do ; at least one does not / finitely many ; infinitely many
? "모든 자연수 n에 대하여 n^2 ≥ 3n"의 반례를 찾으세요. // Find a counterexample to “n^2 ≥ 3n for every natural number n”.
> n = 1 : 1^2 = 1, 3 × 1 = 3 :: 작은 수부터 넣어 본다 // Try small numbers first
> 1 < 3 이므로 거짓 || 1 < 3, so the claim is false
? "x + y > 10 이면 x > 5 또는 y > 5" 를 모순으로 증명하세요. // Prove by contradiction: if x + y > 10 then x > 5 or y > 5.
> x ≤ 5 이고 y ≤ 5 라고 가정 || suppose x ≤ 5 and y ≤ 5 :: "또는"의 부정은 "이고" // The opposite of “or” uses “and”
> x + y ≤ 10 :: 두 식을 더한다 // Add the two
> x + y > 10 과 모순 → 결론은 참 || this contradicts x + y > 10 → the conclusion holds
? n^2이 짝수이면 n도 짝수임을 증명하세요. // Prove that if n^2 is even, then n is even.
> n이 홀수라고 가정: n = 2k + 1 || suppose n is odd: n = 2k + 1 :: 결론의 부정 // Negate the conclusion
> n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1 :: 홀수가 나온다 // It is odd
> n^2이 짝수라는 것과 모순 → n은 짝수 || this contradicts n^2 being even → n is even
? log_2 3 이 유리수가 아님을 증명하세요. // Prove that log_2 3 is not rational.
> log_2 3 = {p|q} 라고 가정 (p, q는 자연수) || suppose log_2 3 = {p|q} with p, q natural numbers :: 유리수라면 이렇게 쓸 수 있다. 값이 1보다 크니 양수 // A rational number can be written so; it is above 1, hence positive
> 2^p = 3^q :: 로그의 뜻대로 쓰고 q제곱한다 // Use the meaning of the log and raise to the power q
> 왼쪽은 짝수, 오른쪽은 홀수 || left side even, right side odd :: 3은 몇 번 곱해도 홀수 // Powers of 3 are always odd
> 모순 → 유리수가 아니다 || contradiction → not rational
! 반례를 여러 개 찾아야 한다 :: 하나면 충분하다 // You need many counterexamples :: One is enough
! "x > 5 또는 y > 5"의 부정을 "x < 5 또는 y < 5"라 한다 :: x ≤ 5 이고 y ≤ 5 // Negating “x > 5 or y > 5” as “x < 5 or y < 5” :: It is x ≤ 5 and y ≤ 5
! 모순 증명에서 결론을 참이라고 가정한다 :: 거짓이라고 가정해야 한다 // Assuming the conclusion is true :: You must assume it is false
& "소수는 모두 홀수"의 반례는? :: 2 // A counterexample to “all primes are odd”? :: 2
& "x ≥ 7"의 부정은? :: x < 7 // The negation of “x ≥ 7”? :: x < 7
& n = 40 일 때 n^2 + n + 41 은? :: 1681 = 41^2, 소수가 아니다 // n^2 + n + 41 at n = 40? :: 1681 = 41^2, not prime
* 거짓은 반례 하나로, "아니다"는 거꾸로 가정해서 보인다. // Break false claims with one example; prove “never” by assuming the opposite.
# 수학적 귀납법
~ 도미노가 끝없이 서 있어요. 모두 쓰러진다고 말하려면 무엇을 확인해야 할까요? 하나하나 볼 필요 없이 딱 두 가지면 됩니다! // Dominoes stand in a line without end. How can you be sure that they all fall? You need to check just two things!
= 두 단계 // The two steps
- ① 첫 단계: n = 1 일 때 참임을 확인해요. 첫 도미노! // ① Base case: check n = 1. The first domino!
- ② 귀납 단계: n = k 일 때 참이라고 가정하고 n = k + 1 일 때도 참임을 보여요. // ② Inductive step: assume it for n = k and show it for n = k + 1.
+ ②는 "k번째가 쓰러지면 다음도 쓰러진다"는 뜻이에요. ①로 1번이 쓰러지고, ②로 2번, 또 ②로 3번 … 끝이 없습니다. // Step 2 says “if number k falls, so does the next”. Step 1 topples number 1, step 2 topples number 2, then 3, and so on without end.
= 합의 공식을 증명하는 틀 // Template for sums
$ (k까지의 합) + (k + 1번째 항) = (공식에 k + 1을 넣은 것) // (sum up to k) + (term k + 1) = (the formula with k + 1)
+ 귀납 가정은 왼쪽의 긴 합을 짧은 공식으로 바꿔 줘요. 이것을 쓰지 않았다면 귀납법이 아니에요! // The assumption swaps the long sum for the short formula. If you never use it, it is not induction!
@ do; 25; 16 :: 노란 16개는 1 + 3 + 5 + 7, 흰 9개를 더하면 25 = 5 × 5 // 16 yellow dots are 1 + 3 + 5 + 7; add 9 white ones for 25 = 5 × 5
= 마지막 문장 // The closing sentence
+ IB 채점에서는 맺음말에도 점수가 있어요. "n = 1 일 때 참이고, n = k 일 때 참이면 n = k + 1 일 때도 참이므로 모든 자연수 n에 대하여 참이다." // IB gives a mark for the conclusion: “True for n = 1, and true for n = k implies true for n = k + 1, so it is true for all natural numbers n.”
? 1 + 3 + 5 + … + (2n − 1) = n^2 을 증명하세요. // Prove 1 + 3 + 5 + … + (2n − 1) = n^2.
> n = 1 : 왼쪽 1, 오른쪽 1^2 = 1 || n = 1: left 1, right 1^2 = 1 :: 첫 단계 // Base case
> 1 + 3 + … + (2k − 1) = k^2 이라고 가정 || assume 1 + 3 + … + (2k − 1) = k^2 :: 귀납 가정 // Inductive assumption
> 1 + 3 + … + (2k − 1) + (2k + 1) = k^2 + 2k + 1 :: 다음 항 2(k + 1) − 1 = 2k + 1 을 더한다 // Add the next term, 2(k + 1) − 1 = 2k + 1
> = (k + 1)^2 :: 공식에 k + 1을 넣은 것! // The formula with k + 1!
? 1 + 2 + … + n = {n(n + 1)|2} 을 증명하세요. // Prove 1 + 2 + … + n = {n(n + 1)|2}.
> n = 1 : {1 × 2|2} = 1
> {k(k + 1)|2} + (k + 1) :: 가정한 공식에 다음 항을 더한다 // Add the next term to the assumed formula
> = {k(k + 1) + 2(k + 1)|2} :: 분모를 2로 // Put over 2
> = {(k + 1)(k + 2)|2} :: k + 1로 묶는다. k 자리에 k + 1이 들어간 모습! // Factor out k + 1: the formula with k + 1!
? n ≥ 5 인 자연수에서 2^n > n^2 임을 증명하세요. // Prove 2^n > n^2 for n ≥ 5.
> n = 5 : 32 > 25 :: 첫 도미노는 5번 // The first domino is number 5
> 2^(k + 1) = 2 × 2^k > 2k^2 :: 가정 2^k > k^2을 쓴다 // Use the assumption 2^k > k^2
> 2k^2 − (k + 1)^2 = k^2 − 2k − 1 = (k − 1)^2 − 2 > 0 :: k ≥ 5 이면 16 − 2 이상 // For k ≥ 5 this is at least 16 − 2
> 2^(k + 1) > (k + 1)^2
? 1 × 2 + 2 × 3 + … + n(n + 1) = {n(n + 1)(n + 2)|3} 을 증명하세요. // Prove 1 × 2 + 2 × 3 + … + n(n + 1) = {n(n + 1)(n + 2)|3}.
> n = 1 : 1 × 2 = 2, {1 × 2 × 3|3} = 2
> {k(k + 1)(k + 2)|3} + (k + 1)(k + 2) :: 다음 항은 (k + 1)(k + 2) // The next term is (k + 1)(k + 2)
> = (k + 1)(k + 2)({k|3} + 1) :: 공통인 것을 묶는다 // Take out what they share
> = {(k + 1)(k + 2)(k + 3)|3} :: 원하던 모양 // The shape we wanted
^ n = 3 : 2 + 6 + 12 = 20 = {3 × 4 × 5|3}
! n = 1 을 확인하지 않는다 :: 첫 도미노가 없으면 아무것도 쓰러지지 않는다 // Skipping n = 1 :: Without the first domino nothing falls
! n = k + 1 의 식을 처음부터 참이라고 쓴다 :: 그것이 보일 목표다. k까지의 합에서 출발한다 // Starting from the k + 1 statement as if true :: It is the goal; start from the sum up to k
! 다음 항을 2k − 1 + 1 로 쓴다 :: k 자리에 k + 1을 넣는다: 2(k + 1) − 1 = 2k + 1 // Writing the next term as 2k − 1 + 1 :: Replace k by k + 1: 2(k + 1) − 1 = 2k + 1
& 귀납 단계에서 가정하는 것은? :: n = k 일 때 참 // What do we assume in the inductive step? :: It is true for n = k
& 3n − 2 의 k + 1번째 항은? :: 3k + 1 // Term k + 1 of 3n − 2? :: 3k + 1
& n ≥ 4 에서 증명하려면 첫 단계는? :: n = 4 // The base case for a claim about n ≥ 4? :: n = 4
* 첫 도미노를 넘기고, 하나가 다음을 넘긴다는 것을 보이면 끝! // Topple the first, show each topples the next, and you are done!
# 나누어떨어짐 증명
~ 4 − 1 = 3, 16 − 1 = 15, 64 − 1 = 63, 256 − 1 = 255. 모두 3의 배수네요! 4를 몇 번 곱해도 그럴까요? // 4 − 1 = 3, 16 − 1 = 15, 64 − 1 = 63, 256 − 1 = 255: all multiples of 3! Does it last forever?
= n = k 의 식을 숨은그림처럼 찾아낸다 // Find the n = k expression hiding inside
+ 4^(k + 1) − 1 안에는 4^k − 1 이 숨어 있어요. 4를 곱하면 4^(k + 1) − 4 가 되니, 3을 더해 주면 딱 맞습니다. // Inside 4^(k + 1) − 1 hides 4^k − 1. Multiply it by 4 to get 4^(k + 1) − 4, then add 3 to match.
$ 4^(k + 1) − 1 = 4(4^k − 1) + 3
+ 앞은 가정 때문에 3의 배수, 뒤는 3. 3의 배수끼리 더했으니 3의 배수! // The first part is a multiple of 3 by assumption, the second is 3. Added, still a multiple of 3!
= 문자로 바꾸어 넣는 방법 // The substitution way
- 4^k − 1 = 3m 이라고 놓아요. 즉 4^k = 3m + 1. // Let 4^k − 1 = 3m, so 4^k = 3m + 1.
- 4^(k + 1) − 1 = 4(3m + 1) − 1 = 12m + 3. // 4^(k + 1) − 1 = 4(3m + 1) − 1 = 12m + 3.
- 3(4m + 1)이니 3의 배수예요. // That is 3(4m + 1), a multiple of 3.
= 어떤 수를 쓸까 // Which way to use
% 보일 것 ; n = 1 의 값 ; 핵심 식 / 4ⁿ − 1 은 3의 배수 ; 3 ; 4(4ᵏ − 1) + 3 / 7ⁿ − 1 은 6의 배수 ; 6 ; 7(7ᵏ − 1) + 6 / 5ⁿ − 2ⁿ 은 3의 배수 ; 3 ; 5(5ᵏ − 2ᵏ) + 3 × 2ᵏ // claim ; value at n = 1 ; key line / 4ⁿ − 1 is a multiple of 3 ; 3 ; 4(4ᵏ − 1) + 3 / 7ⁿ − 1 is a multiple of 6 ; 6 ; 7(7ᵏ − 1) + 6 / 5ⁿ − 2ⁿ is a multiple of 3 ; 3 ; 5(5ᵏ − 2ᵏ) + 3 × 2ᵏ
? 4^n − 1 이 3의 배수임을 증명하세요. // Prove that 4^n − 1 is a multiple of 3.
> n = 1 : 4 − 1 = 3 :: 첫 단계 // Base case
> 4^k − 1 = 3m 이라고 가정 || assume 4^k − 1 = 3m :: m은 정수 // m is an integer
> 4^(k + 1) − 1 = 4(3m + 1) − 1 = 12m + 3 :: 4^k = 3m + 1 을 넣는다 // Put in 4^k = 3m + 1
> = 3(4m + 1)
? 7^n − 1 이 6의 배수임을 증명하세요. // Prove that 7^n − 1 is a multiple of 6.
> n = 1 : 7 − 1 = 6
> 7^(k + 1) − 1 = 7(7^k − 1) + 6 :: 7을 곱하면 −7이 되니 6을 더한다 // Multiplying gives −7, so add 6
> 6의 배수 + 6 → 6의 배수 || multiple of 6, plus 6 → multiple of 6
? n^3 − n 이 3의 배수임을 귀납법으로 증명하세요. // Prove by induction that n^3 − n is a multiple of 3.
> n = 1 : 1 − 1 = 0 = 3 × 0 :: 0도 3의 배수 // 0 is a multiple of 3 too
> (k + 1)^3 − (k + 1) = k^3 + 3k^2 + 3k + 1 − k − 1 :: 펼친다 // Expand
> = (k^3 − k) + 3k^2 + 3k :: k^3 − k 를 찾아 모은다 // Gather k^3 − k
> = (k^3 − k) + 3(k^2 + k) :: 둘 다 3의 배수 // Both are multiples of 3
? 3^(2n) + 7 이 8의 배수임을 증명하세요. // Prove that 3^(2n) + 7 is a multiple of 8.
> n = 1 : 9 + 7 = 16 = 8 × 2
> 3^(2k + 2) + 7 = 9 × 3^(2k) + 7 :: 3^2 = 9 를 떼어 낸다 // Split off 3^2 = 9
> = 9(3^(2k) + 7) − 56 :: 9 × 7 = 63 이니 56을 뺀다 // 9 × 7 = 63, so take away 56
> = 8의 배수 − 8 × 7 → 8의 배수 || = multiple of 8 − 8 × 7 → multiple of 8
! 4^(k + 1) = 4^k + 4 라고 쓴다 :: 4^(k + 1) = 4 × 4^k // Writing 4^(k + 1) = 4^k + 4 :: It is 4 × 4^k
! 0은 3의 배수가 아니라고 한다 :: 0 = 3 × 0 이므로 배수이다 // Saying 0 is not a multiple of 3 :: 0 = 3 × 0, so it is
! 가정을 쓰지 않고 끝낸다 :: "4^k − 1 이 3의 배수"를 어디에 썼는지 꼭 보여 준다 // Never using the assumption :: Show clearly where “4^k − 1 is a multiple of 3” is used
& 9^n − 1 은 언제나 무엇의 배수? :: 8 // 9^n − 1 is always a multiple of? :: 8
& 5^(k + 1) − 1 = 5(5^k − 1) + □ :: 4 // 5^(k + 1) − 1 = 5(5^k − 1) + □ :: 4
& 11^n − 4^n 을 언제나 나누는 수는? :: 7 // Which number always divides 11^n − 4^n? :: 7
* n = k 의 식을 찾아 묶으면, 남은 조각도 배수가 된다. // Pull out the n = k expression and the leftover is a multiple too.`;

  W.ib2 = `
# 절댓값과 편각
~ 보물 지도에 "동쪽으로 3걸음, 북쪽으로 4걸음"이라고 쓰여 있어요. 그런데 새라면 "이 방향으로 곧장 5걸음"이라고 말하겠죠? 복소수도 두 가지로 말할 수 있어요. // The treasure map says “3 steps east, 4 steps north”. A bird would say “5 steps straight that way”. Complex numbers can be described both ways too.
= 복소평면 // The complex plane
+ a + bi를 점 (a, b)로 찍어요. 가로는 실수부분, 세로는 허수부분이에요. 원점에서 점까지 화살표를 그리면 길이와 방향이 보입니다. // Plot a + bi at (a, b): real part across, imaginary part up. The arrow from 0 to the point has a length and a direction.
@ gr; -3,7,-1,5; G0,0,3,4; V3; Y4; p3,4,3 + 4i :: 길이는 5, 방향은 약 53° // Length 5, direction about 53°
$ r = ∣z∣ = √(a^2 + b^2),  tan θ = {b|a}
= 편각은 사분면을 보고 // Check the quadrant for the argument
% 점의 자리 ; 편각 (0°부터 360°) / 제1사분면 ; 기준각 / 제2사분면 ; 180° − 기준각 / 제3사분면 ; 180° + 기준각 / 제4사분면 ; 360° − 기준각 // position ; argument (0° to 360°) / quadrant 1 ; reference angle / quadrant 2 ; 180° − reference / quadrant 3 ; 180° + reference / quadrant 4 ; 360° − reference
+ 기준각은 x축과 이루는 뾰족한 각으로, tan 값에서 부호를 떼고 구해요. IB에서는 −180°에서 180° 사이로 쓰거나 라디안으로 쓰기도 하니 문제의 범위를 꼭 읽으세요. // The reference angle is the acute angle with the x-axis; find it from tan without signs. IB may ask for −180° to 180° or for radians, so read the range.
? z = 3 + 4i 의 절댓값은? // Find the modulus of z = 3 + 4i.
> r = √(3^2 + 4^2) :: 피타고라스 // Pythagoras
> = √(25) = 5
? z = −1 + i 의 편각은? // Find the argument of z = −1 + i.
> 기준각: tan = 1 → 45° || reference angle: tan = 1 → 45° :: 부호를 떼고 // Ignoring signs
> 점 (−1, 1)은 제2사분면 || (−1, 1) is in quadrant 2
> 180° − 45° = 135°
? z = −√3 − i 의 절댓값과 편각은? // Find the modulus and argument of z = −√3 − i.
> r = √(3 + 1) = 2
> 기준각: tan = {1|√3} → 30° || reference angle: tan = {1|√3} → 30°
> 제3사분면: 180° + 30° = 210° || quadrant 3: 180° + 30° = 210°
? ∣z − 2∣ = 3 을 만족하는 점 z는 어떤 모양을 이룰까요? // What shape do the points with ∣z − 2∣ = 3 make?
> ∣z − 2∣ 는 z와 2 사이의 거리 || ∣z − 2∣ is the distance from z to 2 :: 두 수의 차의 절댓값은 거리 // The modulus of a difference is a distance
> 점 2에서 거리가 3인 점들 || all points 3 away from the point 2
> 중심이 (2, 0), 반지름이 3인 원 || a circle, centre (2, 0), radius 3
! ∣3 − 4i∣ = √(9 − 16) :: 제곱하면 양수: √(9 + 16) = 5 // ∣3 − 4i∣ = √(9 − 16) :: Squares are positive: √(9 + 16) = 5
! tan θ = −1 이니 언제나 θ = 135° :: 315°일 수도 있다. 점을 찍어 본다 // tan θ = −1 means θ = 135° :: It could be 315°; plot the point
! 허수부분은 bi이다 :: 실수 b가 허수부분 // The imaginary part is bi :: It is the real number b
& ∣5 + 12i∣ 는? :: 13 // ∣5 + 12i∣? :: 13
& −2i 의 편각은? (0°부터 360°) :: 270° // The argument of −2i, from 0° to 360°? :: 270°
& −7의 편각은? :: 180° // The argument of −7? :: 180°
* 절댓값은 원점까지의 거리, 편각은 방향. 점부터 찍는다. // Modulus is distance from 0, argument is direction. Plot first.
# 극형식과 오일러 꼴
~ 같은 집 주소를 "가로 3칸, 세로 4칸"으로도, "5만큼 떨어진 53° 방향"으로도 말할 수 있어요. 덧셈에는 앞의 것이, 곱셈에는 뒤의 것이 훨씬 편하답니다! // One address, two ways: “3 across, 4 up” or “5 away at 53°”. The first is best for adding, the second for multiplying!
= 세 가지 옷 // Three outfits
% 이름 ; 모양 ; 잘하는 일 / 직교형식 ; a + bi ; 더하기, 빼기 / 극형식 ; r(cos θ + i sin θ) = r cis θ ; 곱하기, 거듭제곱 / 오일러 꼴 ; r e^(iθ) ; 곱하기, 미분 // name ; form ; good at / Cartesian ; a + bi ; adding, subtracting / polar ; r(cos θ + i sin θ) = r cis θ ; multiplying, powers / Euler ; r e^(iθ) ; multiplying, calculus
@ rt; r cos θ; r sin θ; r; θ :: 직각삼각형에서 가로는 r cos θ, 세로는 r sin θ // In the right triangle the base is r cos θ and the height r sin θ
= 바꾸는 법 // Converting
- a + bi → r cis θ : r은 피타고라스, θ는 그림으로. // a + bi → r cis θ: r by Pythagoras, θ from a sketch.
- r cis θ → a + bi : a = r cos θ, b = r sin θ 를 계산해요. // r cis θ → a + bi: work out a = r cos θ and b = r sin θ.
= 오일러의 공식 // Euler’s formula
$ e^(iθ) = cos θ + i sin θ
+ 오일러 꼴에서 θ는 라디안이에요. 지수법칙을 그대로 쓸 수 있어서 곱셈이 덧셈으로 바뀌는 까닭이 한눈에 보입니다: e^(iα) × e^(iβ) = e^(iα + iβ). 비밀은 유도·기원에 있어요. // Here θ is in radians. The exponent laws just work, which shows at once why multiplying adds angles. See the derivation for the secret.
+ θ = π를 넣으면 e^(iπ) = −1. 수학에서 가장 아름답다고 하는 식이에요. // Put θ = π and get e^(iπ) = −1, often called the most beautiful equation in mathematics.
? z = 1 + √3 i 를 극형식으로 쓰세요. // Write z = 1 + √3 i in polar form.
> r = √(1 + 3) = 2
> tan θ = √3, 제1사분면 → θ = 60° || tan θ = √3, quadrant 1 → θ = 60°
> z = 2 cis 60°
? 4 cis 150° 를 a + bi 꼴로 쓰세요. // Write 4 cis 150° as a + bi.
> a = 4 cos 150° = −2√3 :: cos 150° = −{√3|2}
> b = 4 sin 150° = 2 :: sin 150° = {1|2}
> −2√3 + 2i
? −5를 오일러 꼴로 쓰세요. // Write −5 in Euler form.
> r = 5 :: 길이는 양수 // Length is positive
> 왼쪽을 향하니 θ = π || it points left, so θ = π
> 5e^(iπ)
? z = 6e^(iπ/3) 을 a + bi 꼴로 쓰세요. // Write z = 6e^(iπ/3) as a + bi.
> {π|3} = 60° :: 라디안을 도로 // Radians to degrees
> 6 cos 60° = 3, 6 sin 60° = 3√3
> z = 3 + 3√3 i
! r cis θ 의 r에 음수를 쓴다 :: r은 길이이므로 양수. −2 cis 30° = 2 cis 210° // Using a negative r :: r is a length; −2 cis 30° = 2 cis 210°
! e^(i60) 이라고 쓴다 :: 오일러 꼴에서는 라디안: e^(iπ/3) // Writing e^(i60) :: Euler form uses radians: e^(iπ/3)
! cos θ − i sin θ 도 극형식이다 :: 가운데는 +. cis(−θ)로 고친다 // cos θ − i sin θ is already polar :: The sign must be +; write cis(−θ)
& 3 cis 90° 는? :: 3i // 3 cis 90°? :: 3i
& e^(2πi) 의 값은? :: 1 // The value of e^(2πi)? :: 1
& 2 cis 0° + 2 cis 180° 는? :: 0 // 2 cis 0° + 2 cis 180°? :: 0
* 더할 때는 a + bi, 곱할 때는 r cis θ. // Add with a + bi, multiply with r cis θ.
# 곱하면 돌고 늘어난다
~ 게임 속 캐릭터를 90° 돌리려면? 좌표에 i를 곱하기만 하면 돼요. 복소수의 곱셈은 알고 보면 "돌리기 + 늘이기" 기계랍니다. // To turn a game character by 90°, just multiply its position by i. Complex multiplication is really a “turn and stretch” machine.
= 길이는 곱하고, 각은 더하고 // Multiply lengths, add angles
$ r₁ cis α × r₂ cis β = r₁r₂ cis(α + β)
$ {r₁ cis α|r₂ cis β} = {r₁|r₂} cis(α − β)
@ gr; -3,3,-0.6,3; G0,0,1.73,1; G0,0,0.5,0.87; G0,0,0,2 :: 파랑 2 cis 30° × 빨강 cis 60° = 초록 2 cis 90° // Blue 2 cis 30° × red cis 60° = green 2 cis 90°
= 곱하는 수가 하는 일 // What each multiplier does
% 곱하는 수 ; 하는 일 / i ; 90° 돌리기 / −1 ; 180° 돌리기 / −i ; 90° 거꾸로 돌리기 / 2 ; 2배로 늘이기 / 1 + i ; 45° 돌리고 √2배 // multiplier ; what it does / i ; turn 90° / −1 ; turn 180° / −i ; turn 90° backwards / 2 ; double the length / 1 + i ; turn 45° and stretch by √2
+ (−1) × (−1) = 1 도 이렇게 보면 당연해요. 반 바퀴를 두 번 돌면 제자리니까요! // Seen this way (−1) × (−1) = 1 is obvious: two half turns bring you home!
= 켤레와 거꾸로 // Conjugates and reciprocals
+ z = r cis θ 의 켤레는 r cis(−θ). 실수축에 비친 거울이에요. 둘을 곱하면 각이 사라지고 r^2만 남습니다. // The conjugate of r cis θ is r cis(−θ), its mirror image in the real axis. Multiplied together the angles cancel and r^2 is left.
? 2 cis 40° × 3 cis 50° 를 a + bi 꼴로 나타내세요. // Find 2 cis 40° × 3 cis 50° as a + bi.
> 2 × 3 = 6, 40° + 50° = 90° :: 길이는 곱, 각은 합 // Multiply lengths, add angles
> 6 cis 90° = 6i
? {8 cis 200°|2 cis 80°} 는? // Find {8 cis 200°|2 cis 80°}.
> {8|2} = 4, 200° − 80° = 120° :: 길이는 나누고 각은 뺀다 // Divide lengths, subtract angles
> 4 cis 120° = −2 + 2√3 i :: cos 120° = −{1|2}, sin 120° = {√3|2}
? 점 (3, 1)을 원점 둘레로 90° 돌린 점은? // Turn the point (3, 1) by 90° about the origin.
@ gr; -4,4,-0.6,4; G0,0,3,1; G0,0,-1,3; p3,1; p-1,3
> i(3 + i) = 3i + i^2 :: 점을 3 + i로 보고 i를 곱한다 // See it as 3 + i and multiply by i
> = −1 + 3i → (−1, 3)
? z = 1 + i, w = √3 + i 로 cos 75° 의 값을 구하세요. // Use z = 1 + i and w = √3 + i to find cos 75°.
> z = √2 cis 45°, w = 2 cis 30° :: 극형식으로 // In polar form
> zw = 2√2 cis 75° :: 각을 더한다 // Add angles
> zw = (1 + i)(√3 + i) = (√3 − 1) + (√3 + 1)i :: 직접 곱한 것 // Multiplied directly
> cos 75° = {√3 − 1|2√2} :: 실수부분끼리 견준다 // Compare real parts
! cis 20° × cis 30° = cis 600° :: 각은 더한다: cis 50° // cis 20° × cis 30° = cis 600° :: Angles add: cis 50°
! 2 cis 40° + 3 cis 50° = 5 cis 90° :: 덧셈은 a + bi로 바꿔서 한다 // 2 cis 40° + 3 cis 50° = 5 cis 90° :: To add, change to a + bi
! 나눌 때 각도 나눈다 :: 각은 뺀다 // Dividing the angles too :: Subtract them
& cis 70° × cis 110° 는? :: −1 // cis 70° × cis 110°? :: −1
& 어떤 수에 −i를 두 번 곱하면 몇 도 돈 셈? :: 180° // Multiplying by −i twice turns it by? :: 180°
& 5 cis 20° 와 그 켤레의 곱은? :: 25 // The product of 5 cis 20° and its conjugate? :: 25
* 곱하기 = 돌리기 + 늘이기. 길이는 곱하고 각은 더한다. // Multiplying = turning + stretching: multiply lengths, add angles.
# 드무아브르 정리와 n제곱근
~ (1 + i)^20 을 손으로 펼치면 하루가 걸릴 거예요. 하지만 "45°씩 20번 돌기"로 보면 10초면 끝! // Expanding (1 + i)^20 by hand might take all day. Seen as “turn 45° twenty times” it takes ten seconds!
= 거듭제곱 // Powers
$ (r cis θ)^n = r^n cis nθ
+ 같은 돌리기를 n번 하니 각은 nθ, 같은 늘이기를 n번 하니 길이는 r^n이에요. 각이 360°를 넘으면 360°를 빼서 정리합니다. // The same turn n times gives nθ; the same stretch n times gives r^n. Take away 360° when the angle gets too big.
= n제곱근: 원 위의 피자 조각 // nth roots: slices of a pizza
- z^n = R cis φ 에서 첫 근의 길이는 R의 n제곱근, 각은 φ ÷ n. // For z^n = R cis φ the first root has length the nth root of R and angle φ ÷ n.
- 그다음은 360° ÷ n 씩 돌며 모두 n개. // Then keep turning by 360° ÷ n until you have n roots.
- 한 바퀴를 돌면 처음 근으로 돌아와요. // After a full turn you are back at the first.
@ reg; 6; z^6 = 1 :: 1의 여섯제곱근은 정육각형의 꼭짓점 // The sixth roots of 1 are the corners of a regular hexagon
= 1의 n제곱근의 합 // Adding the roots of 1
+ 정다각형의 꼭짓점을 향한 화살표를 모두 더하면 0이에요. 사방으로 똑같이 당기는 줄다리기와 같죠! // Arrows to the corners of a regular polygon add to 0, like a tug of war pulled equally in all directions!
? (1 + i)^8 의 값은? // Find (1 + i)^8.
> 1 + i = √2 cis 45°
> (√2)^8 = 16, 8 × 45° = 360° :: 길이는 거듭제곱, 각은 곱 // Power the length, multiply the angle
> 16 cis 360° = 16
? (2 cis 25°)^4 은? // Find (2 cis 25°)^4.
> 2^4 = 16, 4 × 25° = 100°
> 16 cis 100°
? z^3 = 8 의 근을 모두 구하세요. // Find all roots of z^3 = 8.
> 8 = 8 cis 0° → 첫 근 2 cis 0° = 2 || 8 = 8 cis 0° → first root 2 cis 0° = 2 :: 8의 세제곱근은 2 // The cube root of 8 is 2
> 간격 360° ÷ 3 = 120° || spacing 360° ÷ 3 = 120°
> 2 cis 120° = −1 + √3 i, 2 cis 240° = −1 − √3 i
^ 2 + (−1) + (−1) = 0
? z^4 = −16 의 근을 a + bi 꼴로 모두 구하세요. // Find all roots of z^4 = −16 as a + bi.
> −16 = 16 cis 180° :: 음수는 왼쪽을 향한다 // Negative numbers point left
> 첫 근: 2 cis 45° = √2 + √2 i || first root: 2 cis 45° = √2 + √2 i :: 180° ÷ 4 = 45°
> 90° 씩 돌린다: 45°, 135°, 225°, 315° || turn by 90°: 45°, 135°, 225°, 315°
> ±√2 ± √2 i (부호는 네 가지 모두) || ±√2 ± √2 i (all four sign choices)
! (2 cis 30°)^3 = 6 cis 90° :: 길이는 2^3 = 8 → 8 cis 90° // (2 cis 30°)^3 = 6 cis 90° :: The length is 2^3 = 8 → 8 cis 90°
! z^3 = 8 의 근은 2뿐이다 :: 복소수까지 3개 // z^3 = 8 has only the root 2 :: There are 3 complex roots
! 제곱근의 간격을 φ ÷ n 이라 한다 :: 첫 각이 φ ÷ n, 간격은 360° ÷ n // The spacing is φ ÷ n :: The first angle is φ ÷ n; the spacing is 360° ÷ n
& (cis 10°)^9 은? :: i // (cis 10°)^9? :: i
& z^5 = 1 의 이웃한 근 사이의 각은? :: 72° // The angle between neighbouring roots of z^5 = 1? :: 72°
& i^2026 은? :: −1 // i^2026? :: −1
* n번 곱하면 n번 돈다. 근은 원 위에 n개, 같은 간격으로. // Multiply n times, turn n times. The n roots sit evenly around a circle.`;

  W.ib3 = `
# 직선의 벡터 방정식
~ 드론이 (1, 2, 3)에서 떠서 1초마다 (3, −2, 2)만큼 날아가요. 10초 뒤에는 어디에 있을까요? 직선의 방정식은 바로 이 비행 계획서예요. // A drone starts at (1, 2, 3) and moves by (3, −2, 2) every second. Where is it after 10 seconds? The equation of a line is exactly this flight plan.
= 출발점 + 시간 × 방향 // Start + time × direction
$ r = a + tv
+ a는 직선 위의 아무 점, v는 방향벡터, t는 걸음 수예요. t에 모든 실수를 넣으면 직선 전체가 그려집니다. 음수는 뒤로 걷기! // a is any point on the line, v the direction, t the number of steps. Letting t be every real number draws the whole line. Negative means walking backwards!
@ gr; -1,8,-1,6; G-1,0,8,4.5; p1,1,t = 0; p3,2,t = 1; p5,3,t = 2 :: t가 1 늘 때마다 v만큼 옮겨 간다 // Each step of t moves you by v
= 같은 직선, 다른 옷 // Same line, different outfits
% 이름 ; (1, 2, 3) + t(3, −2, 2) 를 쓰면 / 벡터 방정식 ; r = (1, 2, 3) + t(3, −2, 2) / 매개변수 방정식 ; x = 1 + 3t, y = 2 − 2t, z = 3 + 2t / 대칭 방정식 ; {x − 1|3} = {y − 2|−2} = {z − 3|2} // name ; writing (1, 2, 3) + t(3, −2, 2) / vector form ; r = (1, 2, 3) + t(3, −2, 2) / parametric form ; x = 1 + 3t, y = 2 − 2t, z = 3 + 2t / Cartesian form ; {x − 1|3} = {y − 2|−2} = {z − 3|2}
= 답이 하나가 아니다 // More than one right answer
+ 출발점을 다른 점으로 잡거나 v를 2배로 늘여도 같은 직선이에요. 친구와 답이 달라 보이면, 방향이 실수배인지 그리고 한 점을 함께 지나는지 확인하세요. // Another start point, or v doubled, gives the same line. If your answer looks different from a friend’s, check that the directions are multiples and that they share a point.
+ v가 속도이면 ∣v∣는 빠르기예요. IB AI에서는 배와 비행기 문제로 자주 나와요. // If v is a velocity, ∣v∣ is the speed. IB AI loves this with ships and planes.
? 두 점 (1, 2, 3), (4, 0, 5)를 지나는 직선은? // Find the line through (1, 2, 3) and (4, 0, 5).
> v = (4 − 1, 0 − 2, 5 − 3) = (3, −2, 2) :: 끝 − 처음 // End − start
> r = (1, 2, 3) + t(3, −2, 2)
^ t = 1 : (4, 0, 5)
? 점 (7, −2, 7)은 위의 직선 위에 있을까요? // Is (7, −2, 7) on that line?
> 1 + 3t = 7 → t = 2 :: x좌표로 t를 구한다 // Find t from x
> y: 2 − 2 × 2 = −2, z: 3 + 2 × 2 = 7 :: 같은 t로 나머지도 맞는지 // Check the others with the same t
> 모두 맞으므로 직선 위에 있다 || all match, so it is on the line
? 배가 (2, 1)에서 1시간에 (3, 4) km씩 움직입니다. 빠르기와 3시간 뒤의 위치는? // A ship starts at (2, 1) and moves (3, 4) km each hour. Find its speed and its position after 3 hours.
@ gr; -6,20,-1,15; G2,1,11,13; p2,1; p11,13
> ∣(3, 4)∣ = √(9 + 16) = 5 → 시속 5 km || ∣(3, 4)∣ = √(9 + 16) = 5 → 5 km/h
> (2, 1) + 3(3, 4) = (11, 13)
? 직선 r = (1, 0, 2) + t(2, 1, −2) 위에서 원점에 가장 가까운 점은? // Which point of r = (1, 0, 2) + t(2, 1, −2) is nearest the origin?
> 점 P(1 + 2t, t, 2 − 2t) || the point P(1 + 2t, t, 2 − 2t)
> OP · v = 2(1 + 2t) + t − 2(2 − 2t) = 0 :: 가장 가까울 때 OP는 직선에 수직 // At the nearest point OP is perpendicular to the line
> 9t − 2 = 0 → t = {2|9} :: 정리한다 // Simplify
> P({13|9}, {2|9}, {14|9})
! 방향벡터로 점의 좌표를 쓴다 :: 두 점의 차가 방향벡터 // Using a point as the direction :: The direction is the difference of two points
! t를 좌표마다 다르게 구해도 된다 :: 한 점에는 t가 하나뿐 // Different t for each coordinate is fine :: One point has one t
! 빠르기를 (3, 4)라고 한다 :: 그것은 속도. 빠르기는 길이 5 // The speed is (3, 4) :: That is the velocity; the speed is its length, 5
& r = (0, 1, 2) + t(1, 1, 1) 에서 t = −2 인 점은? :: (−2, −1, 0) // The point with t = −2 on r = (0, 1, 2) + t(1, 1, 1)? :: (−2, −1, 0)
& (2, 4, −6)과 (−1, −2, 3)은 평행? :: 평행하다 (−2배) // Are (2, 4, −6) and (−1, −2, 3) parallel? :: Yes, a factor of −2
& x = 5 − t, y = 3t 의 방향벡터는? :: (−1, 3) // The direction of x = 5 − t, y = 3t? :: (−1, 3)
* 직선 = 지나는 점 + t × 방향. // A line = a point on it + t × direction.
# 두 직선의 위치 관계
~ 비행기 두 대가 하늘에 하얀 줄을 그었어요. 땅에서 보면 엇갈리지만 정말 부딪쳤을까요? 높이가 달랐다면 스쳐 지나간 거예요! // Two planes draw white trails that cross in the sky. Did they collide? Not if they flew at different heights!
= 공간의 세 가지 경우 // Three cases in space
% 이름 ; 방향 ; 만나는 점 / 평행 ; 실수배 ; 없다 (또는 완전히 겹침) / 만난다 ; 실수배가 아님 ; 한 점 / 꼬인 위치 ; 실수배가 아님 ; 없다 // name ; directions ; meeting point / parallel ; multiples ; none (or the same line) / intersecting ; not multiples ; one / skew ; not multiples ; none
+ 평면에서는 평행하지 않으면 반드시 만나지만, 공간에는 고가도로와 그 밑의 길처럼 "꼬인 위치"가 있어요. // In a plane, lines that are not parallel must meet. Space adds “skew” lines, like a flyover and the road beneath.
= 판정하는 순서 // How to decide
- 방향벡터가 실수배인지 봐요. 그렇다면 평행(또는 같은 직선). // Are the directions multiples? If so, parallel (or the same line).
- 아니라면 서로 다른 문자 t, s를 쓰고 x, y를 같게 놓아 t, s를 구해요. // If not, use different letters t and s, set x and y equal, and solve.
- 구한 t, s를 z에 넣어요. 맞으면 만나고, 안 맞으면 꼬인 위치! // Put t and s into z. If it fits they meet; if not they are skew!
= 만난다 ≠ 부딪친다 // Crossing is not colliding
+ 두 배의 길이 만나더라도 같은 시각에 그 점에 있어야 부딪쳐요. 길을 볼 때는 t와 s, 부딪침을 볼 때는 같은 t를 씁니다. // Paths may cross, but ships collide only if both are there at the same time. Use t and s for paths, one t for collisions.
$ 두 방향 사이의 각: cos θ = {∣u · v∣|∣u∣∣v∣} // angle between directions: cos θ = {∣u · v∣|∣u∣∣v∣}
? 두 직선 (1, 2, 0) + t(1, −1, 2) 와 (0, 5, 3) + s(2, −2, 4) 의 위치 관계는? // How are (1, 2, 0) + t(1, −1, 2) and (0, 5, 3) + s(2, −2, 4) related?
> (2, −2, 4) = 2(1, −1, 2) :: 방향이 실수배 // Directions are multiples
> (0, 5, 3) − (1, 2, 0) = (−1, 3, 3) 은 실수배가 아님 || (0, 5, 3) − (1, 2, 0) = (−1, 3, 3) is not a multiple :: 같은 직선은 아니다 // So not the same line
> 평행하다 || parallel
? (1, 1, 0) + t(1, 2, 1) 과 (4, 1, 1) + s(−1, 2, 1) 은 만날까요? // Do (1, 1, 0) + t(1, 2, 1) and (4, 1, 1) + s(−1, 2, 1) meet?
> x: 1 + t = 4 − s, y: 1 + 2t = 1 + 2s :: x, y를 같게 // Match x and y
> t = s → 2t = 3 → t = s = 1.5
> z: 1.5 와 1 + 1.5 = 2.5 → 다르다 || z: 1.5 and 1 + 1.5 = 2.5 → different
> 꼬인 위치 || skew
? 방향이 (1, 0, 1), (0, 1, 1)인 두 직선이 이루는 각은? // Find the angle between lines with directions (1, 0, 1) and (0, 1, 1).
> 내적 = 0 + 0 + 1 = 1 || scalar product = 0 + 0 + 1 = 1
> 길이는 모두 √2 → cos θ = {1|2} || both have length √2 → cos θ = {1|2}
> θ = 60°
? 배 A는 (0, 0) + t(3, 1), 배 B는 (10, 0) + t(−2, 1) 로 움직입니다 (t는 시간). 부딪칠까요? // Ship A follows (0, 0) + t(3, 1) and B follows (10, 0) + t(−2, 1), t in hours. Do they collide?
@ gr; -1,11,-1,4; G0,0,9,3; G10,0,4,3; p6,2
> x: 3t = 10 − 2t → t = 2 :: 같은 시각이므로 같은 t // Same time, so the same t
> y: A는 2, B는 2 → 같다 || y: A is at 2, B at 2 → equal
> 2시간 뒤 (6, 2)에서 부딪친다 || they collide at (6, 2) after 2 hours
! 두 직선에 같은 t를 써서 만나는지 본다 :: 만나는지 볼 때는 t와 s // Using the same t to look for intersection :: Use t and s
! x, y만 맞으면 만난다 :: z까지 확인해야 한다 // Matching x and y is enough :: Check z too
! 만나지 않으면 평행하다 :: 꼬인 위치일 수도 // Not meeting means parallel :: They may be skew
& (1, 2, 3)과 (3, 6, 9)는? :: 평행 // (1, 2, 3) and (3, 6, 9)? :: Parallel
& 내적이 0인 두 방향이 이루는 각은? :: 90° // The angle when the scalar product is 0? :: 90°
& 공간에서 평행하지 않고 만나지도 않으면? :: 꼬인 위치 // Neither parallel nor meeting in space? :: Skew
* 방향 → t, s → z 확인. 세 걸음이면 판정 끝. // Directions, then t and s, then check z: three steps decide.
# 벡터곱과 평면의 방정식
~ 책상이 기울었는지 알려면 다리 네 개를 잴 필요가 없어요. 책상 위에 연필을 똑바로 세워 보면 되죠. 그 연필의 방향 하나가 평면 전체를 설명해요! // To see whether a desk is tilted, stand a pencil upright on it. That one direction describes the whole plane!
= 법선벡터 // The normal vector
+ 평면에 수직인 벡터 n = (a, b, c)를 법선벡터라고 해요. 평면 위의 어떤 화살표와도 내적이 0이라는 것이 핵심! // A vector n = (a, b, c) perpendicular to the plane is a normal. Its scalar product with every arrow in the plane is 0!
$ n · (r − a) = 0  →  ax + by + cz = d
+ 그래서 평면의 식에서 x, y, z 앞의 수를 읽으면 곧 법선벡터예요. 2x − y + 3z = 5 라면 n = (2, −1, 3). // So the numbers in front of x, y, z are the normal. For 2x − y + 3z = 5, n = (2, −1, 3).
= 벡터곱으로 법선 만들기 // Making a normal with the vector product
$ u × v = (u₂v₃ − u₃v₂,  u₃v₁ − u₁v₃,  u₁v₂ − u₂v₁)
- 구하려는 칸을 손가락으로 가리고 나머지를 X자로 곱해 빼요. // Cover the row you want and cross-multiply the rest.
- 가운데 칸은 순서가 반대예요: u₃v₁이 먼저! // The middle one is reversed: u₃v₁ comes first!
- 나온 벡터와 u의 내적이 0인지 확인해요. // Check that its scalar product with u is 0.
% 벡터곱이 알려 주는 것 ; 식 / 방향 ; u와 v 모두에 수직 / 길이 ; ∣u∣∣v∣ sin θ = 평행사변형의 넓이 / 순서를 바꾸면 ; v × u = −(u × v) / 평행하면 ; 0 // the vector product tells you ; formula / direction ; perpendicular to both u and v / length ; ∣u∣∣v∣ sin θ = area of the parallelogram / swapped ; v × u = −(u × v) / if parallel ; 0
? 점 (1, 0, 2)를 지나고 법선벡터가 (2, 3, 4)인 평면은? // Find the plane through (1, 0, 2) with normal (2, 3, 4).
> 2x + 3y + 4z = d :: 법선벡터가 계수 // The normal gives the coefficients
> d = 2 × 1 + 3 × 0 + 4 × 2 = 10 :: 점을 넣는다 // Put in the point
> 2x + 3y + 4z = 10
? (1, 2, 0) × (3, 1, 2) 를 구하세요. // Find (1, 2, 0) × (3, 1, 2).
> x: 2 × 2 − 0 × 1 = 4
> y: 0 × 3 − 1 × 2 = −2 :: 가운데는 순서가 반대 // The middle is reversed
> z: 1 × 1 − 2 × 3 = −5
> (4, −2, −5)
^ (1, 2, 0) · (4, −2, −5) = 4 − 4 + 0 = 0
? 세 점 A(1, 0, 0), B(0, 2, 0), C(0, 0, 3)을 지나는 평면은? // Find the plane through A(1, 0, 0), B(0, 2, 0), C(0, 0, 3).
> AB = (−1, 2, 0), AC = (−1, 0, 3) :: 평면 위의 두 화살표 // Two arrows in the plane
> AB × AC = (6, 3, 2) :: 법선벡터 // The normal
> 6x + 3y + 2z = 6 :: A를 넣으면 d = 6 // A gives d = 6
^ B: 3 × 2 = 6, C: 2 × 3 = 6
? 위의 세 점으로 만든 삼각형의 넓이는? // Find the area of that triangle.
> ∣AB × AC∣ = √(36 + 9 + 4) = 7 :: 평행사변형의 넓이 // Area of the parallelogram
> 7 ÷ 2 = 3.5 :: 삼각형은 그 절반 // The triangle is half
! 가운데 성분을 u₁v₃ − u₃v₁ 로 쓴다 :: u₃v₁ − u₁v₃ // Writing the middle part as u₁v₃ − u₃v₁ :: It is u₃v₁ − u₁v₃
! 벡터곱의 답을 수 하나로 쓴다 :: 벡터곱은 벡터, 내적이 수 // Giving a single number for the vector product :: It is a vector; the scalar product is a number
! 평면의 식에서 상수 d를 법선벡터에 넣는다 :: x, y, z의 계수만 // Including d in the normal :: Only the coefficients of x, y, z
& x − 4z = 7 의 법선벡터는? :: (1, 0, −4) // The normal of x − 4z = 7? :: (1, 0, −4)
& (1, 0, 0) × (0, 1, 0) 은? :: (0, 0, 1) // (1, 0, 0) × (0, 1, 0)? :: (0, 0, 1)
& u × u 는? :: 0 // u × u? :: 0
* 두 화살표의 벡터곱이 법선, 법선이 곧 평면의 계수. // The vector product of two arrows is the normal, and the normal gives the coefficients.
# 교점, 각, 거리
~ 레이저 포인터를 벽에 쏘면 점 하나가 찍혀요. 빛은 직선, 벽은 평면. 컴퓨터 게임은 이 계산을 1초에 수백만 번 한답니다! // Point a laser at a wall and one dot appears. The beam is a line, the wall a plane. Video games do this sum millions of times a second!
= 직선과 평면이 만나는 점 // Where a line meets a plane
- 직선의 x, y, z를 t로 써요. // Write x, y, z of the line in terms of t.
- 평면의 식에 넣어 t를 구해요. // Put them into the plane and find t.
- t를 직선에 다시 넣으면 점이 나와요. // Put t back into the line.
+ 만약 t가 사라져서 0 = 5 처럼 되면 만나지 않는(평행한) 것이고, 0 = 0 이면 직선이 평면 안에 누워 있는 거예요. // If t vanishes and you get 0 = 5, they never meet; if 0 = 0, the line lies in the plane.
= 각 // Angles
% 무엇과 무엇 ; 식 / 직선과 직선 ; cos θ = {∣u · v∣|∣u∣∣v∣} / 평면과 평면 ; cos θ = {∣n₁ · n₂∣|∣n₁∣∣n₂∣} / 직선과 평면 ; sin θ = {∣n · v∣|∣n∣∣v∣} // between ; formula / line and line ; cos θ = {∣u · v∣|∣u∣∣v∣} / plane and plane ; cos θ = {∣n₁ · n₂∣|∣n₁∣∣n₂∣} / line and plane ; sin θ = {∣n · v∣|∣n∣∣v∣}
+ 직선과 평면만 sin인 까닭: 내적은 법선과의 각을 알려 주는데, 우리가 원하는 것은 평면과의 각, 곧 90°에서 뺀 나머지이기 때문이에요. // Why sin for a line and a plane? The scalar product gives the angle with the normal, but we want the rest of the 90°.
= 점과 평면 사이의 거리 // Distance from a point to a plane
$ 거리 = {∣ap + bq + cs − d∣|√(a^2 + b^2 + c^2)}  (점은 (p, q, s)) // distance = {∣ap + bq + cs − d∣|√(a^2 + b^2 + c^2)}  (point (p, q, s))
? 직선 r = (1, 1, 0) + t(1, 2, 1)과 평면 x + y + z = 10 이 만나는 점은? // Where does r = (1, 1, 0) + t(1, 2, 1) meet x + y + z = 10?
> (1 + t) + (1 + 2t) + t = 10 :: 넣는다 // Substitute
> 2 + 4t = 10 → t = 2
> (3, 5, 2)
^ 3 + 5 + 2 = 10
? 두 평면 x + y = 3, y + z = 1 이 이루는 각은? // Find the angle between the planes x + y = 3 and y + z = 1.
> n₁ = (1, 1, 0), n₂ = (0, 1, 1) :: 계수를 읽는다. 없는 문자는 0 // Read the coefficients; missing letters are 0
> cos θ = {1|√2 × √2} = {1|2}
> θ = 60°
? 점 (3, 1, 4)와 평면 2x + 2y + z = 3 사이의 거리는? // Find the distance from (3, 1, 4) to 2x + 2y + z = 3.
> 2 × 3 + 2 × 1 + 4 − 3 = 9 :: 점을 넣고 d를 뺀다 // Put in the point, take away d
> √(4 + 4 + 1) = 3 :: 법선벡터의 길이 // Length of the normal
> 9 ÷ 3 = 3
? 방향벡터가 (1, 0, 1)인 직선과 평면 z = 0 이 이루는 각은? // Find the angle between a line with direction (1, 0, 1) and the plane z = 0.
> n = (0, 0, 1), n · v = 1
> sin θ = {1|√2} :: 직선과 평면은 sin // Use sin for line and plane
> θ = 45°
! 직선과 평면의 각에 cos을 쓴다 :: sin을 쓰거나 90°에서 뺀다 // Using cos for a line and a plane :: Use sin, or subtract from 90°
! 거리를 음수로 답한다 :: 분자에 절댓값 // Giving a negative distance :: Take the absolute value on top
! t를 구하고 끝낸다 :: t를 직선에 넣어 점을 구한다 // Stopping at t :: Put t into the line to get the point
& 원점과 평면 x + 2y + 2z = 6 사이의 거리는? :: 2 // The distance from the origin to x + 2y + 2z = 6? :: 2
& n · v = 0 이면 직선과 평면은? :: 평행하거나 직선이 평면 안에 있다 // If n · v = 0, the line is? :: Parallel to the plane or inside it
& 법선벡터가 평행한 두 평면은? :: 평행하거나 같은 평면 // Two planes with parallel normals are? :: Parallel or the same
* 넣어서 t, 법선으로 각과 거리. // Substitute to get t; use the normal for angles and distances.`;

  W.ib4 = `
# 전체 확률
~ 급식 빵은 두 빵집에서 와요. 한 곳은 맛있지만 가끔 태우고, 다른 곳은 더 자주 태워요. 오늘 받은 빵이 탔을 확률은 얼마일까요? // School bread comes from two bakeries. One burns a loaf now and then, the other more often. What is the chance today’s loaf is burnt?
= 나무를 그려요 // Draw a tree
+ 먼저 어디에서 왔는지로 가지를 나누고, 그다음 결과로 또 나눠요. 한 점에서 뻗은 가지의 확률을 더하면 언제나 1이에요. // First branch by where it came from, then by the result. Branches leaving one point always add to 1.
@ tr; 0.6; 0.4; 0.05; 0.95; 0.1; 0.9 :: 윗가지 A 60%, 아랫가지 B 40%. 하늘색 끝이 불량 // Upper branch A 60%, lower branch B 40%. Blue ends are faulty
- 가지를 따라가며 곱해요. // Multiply along a branch.
- 원하는 끝에 닿는 가지들을 더해요. // Add the branches that reach the end you want.
$ P(B) = P(A)P(B∣A) + P(A′)P(B∣A′)
= 평균과 닮았다 // It is a kind of average
+ 불량률 5%와 10%의 평균은 7.5%지만, A에서 더 많이 오기 때문에 답은 5%쪽으로 끌려와요. "무게를 단 평균"이지요. // The plain average of 5% and 10% is 7.5%, but more comes from A, so the answer is pulled towards 5%. It is a weighted average.
? 상자 A(60%)의 불량률은 5%, B(40%)는 10%입니다. 불량일 확률은? // 60% come from A (5% faulty), 40% from B (10% faulty). Find P(faulty).
> A를 지나: 0.6 × 0.05 = 0.03 || through A: 0.6 × 0.05 = 0.03 :: 가지를 따라 곱한다 // Multiply along the branch
> B를 지나: 0.4 × 0.1 = 0.04 || through B: 0.4 × 0.1 = 0.04
> 0.03 + 0.04 = 0.07 :: 두 길을 더한다 // Add both ways
^ 1000개로: 600개 중 30개, 400개 중 40개 → 70개 // With 1000 items: 30 of 600 and 40 of 400 → 70
? 비 올 확률은 0.3. 비가 오면 0.8, 안 오면 0.2의 확률로 버스가 늦습니다. 늦을 확률은? // It rains with chance 0.3. The bus is late with chance 0.8 in rain and 0.2 otherwise. Find P(late).
> 0.3 × 0.8 = 0.24
> 0.7 × 0.2 = 0.14 :: 비가 안 올 확률은 1 − 0.3 // P(no rain) = 1 − 0.3
> 0.24 + 0.14 = 0.38
? 빨간 공 3개, 파란 공 2개에서 2개를 차례로 꺼냅니다 (다시 넣지 않음). 두 번째가 빨강일 확률은? // Take 2 balls in turn, without replacement, from 3 red and 2 blue. Find P(second is red).
> 빨강 → 빨강: {3|5} × {2|4} = {6|20} || red → red: {3|5} × {2|4} = {6|20}
> 파랑 → 빨강: {2|5} × {3|4} = {6|20} || blue → red: {2|5} × {3|4} = {6|20}
> {6|20} + {6|20} = {3|5} :: 첫 번째와 같다! 순서는 공평하다 // Same as the first: the order is fair
? 공장 세 곳이 50%, 30%, 20%를 만들고 불량률은 2%, 3%, 6%입니다. 전체 불량률은? // Three factories make 50%, 30%, 20% with fault rates 2%, 3%, 6%. Find the overall rate.
> 0.5 × 0.02 = 0.01
> 0.3 × 0.03 = 0.009
> 0.2 × 0.06 = 0.012
> 0.01 + 0.009 + 0.012 = 0.031 → 3.1%
! 5% + 10% = 15% :: 각각 0.6, 0.4를 곱한 뒤 더한다 // 5% + 10% = 15% :: Weight them by 0.6 and 0.4 first
! 가지를 따라 더한다 :: 따라갈 때는 곱하기, 끝끼리는 더하기 // Adding along a branch :: Multiply along, add across
! 둘째 가지에 P(A ∩ B)를 쓴다 :: 둘째 가지는 조건부확률 P(B∣A) // Writing P(A ∩ B) on the second branch :: It holds P(B∣A)
& P(A) = 0.7 이면 A′ 가지는? :: 0.3 // If P(A) = 0.7, the A′ branch is? :: 0.3
& 0.5 × 0.2 + 0.5 × 0.4 는? :: 0.3 // 0.5 × 0.2 + 0.5 × 0.4? :: 0.3
& 가지 끝의 확률을 모두 더하면? :: 1 // All the ends of the tree add to? :: 1
* 가지를 따라 곱하고, 끝에서 더한다. // Multiply along the branches, add at the ends.
# 베이즈 정리
~ 탄 빵을 하나 받았어요. 어느 빵집 것일까요? 이번에는 결과를 알고 원인을 거꾸로 묻습니다. 명탐정의 확률이에요! // You got a burnt loaf. Which bakery made it? Now you know the result and ask about the cause. Probability for detectives!
= 결과로 세상을 좁힌다 // The result shrinks the world
+ 탄 빵을 받았다면 이제 "탄 빵들만의 세상"이에요. 그 안에서 A 빵집의 몫이 얼마인지 보면 됩니다. // Once the loaf is burnt, only the burnt loaves matter. Ask what share of them came from A.
$ P(A∣B) = {A를 지나 B에 닿는 가지|B에 닿는 모든 가지의 합} // P(A∣B) = {the branch through A to B|the sum of all branches to B}
@ bar; 3:0.03; 4:0.04 :: 불량품 0.07 가운데 A의 몫은 0.03 // Of the 0.07 that is faulty, 0.03 comes from A
= 놀라운 병원 문제 // The surprising hospital problem
+ 1%만 걸리는 병을 90% 정확한 검사로 찾아요. 양성이면 90% 환자일까요? 1만 명으로 세어 봅시다. // A disease hits 1% of people and a test is 90% accurate. Is a positive person 90% likely to be ill? Count with 10000 people.
% 1만 명 ; 양성 ; 음성 / 환자 100명 ; 90 ; 10 / 건강 9900명 ; 990 ; 8910 // 10000 people ; positive ; negative / 100 ill ; 90 ; 10 / 9900 healthy ; 990 ; 8910
+ 양성 1080명 중 환자는 90명, 약 8%뿐! 건강한 사람이 워낙 많아서 그중 10%만 틀려도 환자보다 훨씬 많기 때문이에요. 그래서 병원은 다시 검사합니다. // Of 1080 positives only 90 are ill, about 8%! There are so many healthy people that a 10% error swamps the ill. That is why doctors test again.
? 불량률이 A(60%) 5%, B(40%) 10%입니다. 불량품이 A에서 왔을 확률은? // A (60%) is 5% faulty, B (40%) 10%. A faulty item: what is the chance it is from A?
> A 가지 0.6 × 0.05 = 0.03, B 가지 0.4 × 0.1 = 0.04 || A branch 0.6 × 0.05 = 0.03, B branch 0.4 × 0.1 = 0.04
> {0.03|0.03 + 0.04} = {3|7} :: A의 몫 ÷ 전체 // A’s share ÷ total
? 비 올 확률 0.3, 비 오면 0.8, 안 오면 0.2로 버스가 늦습니다. 오늘 늦었다면 비가 왔을 확률은? // Rain 0.3; late with 0.8 in rain, 0.2 otherwise. The bus was late. Find P(rain).
> 비 가지 0.24, 맑은 가지 0.14 || rain branch 0.24, dry branch 0.14
> {0.24|0.38} = {12|19} :: 약 0.63. 처음의 0.3보다 커졌다 // About 0.63, up from 0.3
? 2%가 걸리는 병의 검사가 환자의 95%, 건강한 사람의 5%에게 양성입니다. 양성일 때 환자일 확률은? // 2% are ill. The test is positive for 95% of the ill and 5% of the healthy. Find P(ill) given positive.
> 1만 명 중 환자의 양성: 200 × 0.95 = 190 || of 10000, ill positives: 200 × 0.95 = 190
> 건강한 사람의 양성: 9800 × 0.05 = 490 || healthy positives: 9800 × 0.05 = 490
> {190|680} = {19|68} :: 약 28% // About 28%
? 동전 셋 중 하나는 양쪽이 모두 앞면입니다. 하나를 골라 두 번 던졌더니 모두 앞면. 그 이상한 동전일 확률은? // One of three coins has two heads. A random coin is tossed twice and shows two heads. Find P(it is the odd coin).
> 이상한 동전: {1|3} × 1 = {1|3} || odd coin: {1|3} × 1 = {1|3}
> 보통 동전: {2|3} × {1|4} = {1|6} || fair coins: {2|3} × {1|4} = {1|6} :: 보통 동전 두 번 앞면은 {1|4} // Two heads from a fair coin: {1|4}
> {1|3} ÷ ({1|3} + {1|6}) = {1|3} ÷ {1|2} = {2|3}
! 검사가 90% 정확하니 양성이면 90% 환자 :: 병이 드물면 훨씬 낮다 // A 90% accurate test means 90% ill if positive :: Far less when the illness is rare
! 분모에 A 가지만 쓴다 :: B에 닿는 모든 가지를 더한다 // Using only the A branch below :: Add every branch that reaches B
! P(A∣B) = P(B∣A) :: 구름이면 비 올 확률과, 비면 구름이 있을 확률은 다르다 // P(A∣B) = P(B∣A) :: Rain given clouds is not clouds given rain
& 가지가 0.1과 0.3이면 첫 가지의 몫은? :: 0.25 // Branches 0.1 and 0.3: the share of the first? :: 0.25
& 두 가지가 같으면? :: {1|2} // If the two branches are equal? :: {1|2}
& P(A∣B)에서 이미 일어난 일은? :: B // In P(A∣B), which has already happened? :: B
* 결과에 닿는 가지만 남기고, 그 가운데 몫을 본다. // Keep only the branches that reach the result, and look at the share.
# 확률밀도함수
~ 버스가 정확히 3분 0.000…초 뒤에 올 확률은? 0이에요! 그런데 2분에서 4분 사이에 올 확률은 0이 아니죠. 시간처럼 이어진 값은 넓이로 확률을 잽니다. // What is the chance that the bus comes in exactly 3.000… minutes? Zero! But between 2 and 4 minutes is not zero. For continuous values, area measures probability.
= 막대가 곡선이 될 때 // When bars become a curve
+ 히스토그램의 막대를 점점 가늘게 하면 윗선이 매끈한 곡선이 돼요. 이 곡선이 확률밀도함수 f(x). 막대의 넓이가 확률이었듯 곡선 아래 넓이가 확률입니다. // Make the bars of a histogram thinner and thinner and the top becomes a smooth curve: the density f(x). As bar areas were probabilities, so is the area under the curve.
$ P(a ≤ X ≤ b) = ∫[a, b] f(x) dx
@ gr; -0.4,2.6,-0.2,1.2; J0,2|P0.5,0; F0.5,1.5|0.5,0; V2; g2,1 :: f(x) = {x|2} 에서 0.5와 1.5 사이의 넓이 // The area between 0.5 and 1.5 under f(x) = {x|2}
= 밀도함수의 조건 두 가지 // Two conditions
- f(x) ≥ 0 : 음수 확률은 없어요. // f(x) ≥ 0: no negative chances.
- 전체 넓이 = 1 : 어디엔가는 반드시 나와요. 모르는 상수 k는 이것으로 구합니다. // Total area = 1: it must land somewhere. Use this to find an unknown k.
+ 한 점의 넓이는 0이므로 P(X = 3) = 0. 그래서 ≤ 와 < 를 구별하지 않아도 돼요. // A single point has no area, so P(X = 3) = 0, and ≤ and < make no difference.
? f(x) = kx (0 ≤ x ≤ 2)가 밀도함수일 때 k는? // f(x) = kx on 0 ≤ x ≤ 2 is a density. Find k.
@ gr; -0.4,2.6,-0.2,1.2; J0,2|P0.5,0; F0,2|0.5,0
> ∫[0, 2] kx dx = k × {2^2|2} = 2k :: 전체 넓이 // Total area
> 2k = 1 → k = {1|2}
^ 삼각형: {1|2} × 2 × 1 = 1 // Triangle: {1|2} × 2 × 1 = 1
? 위의 X에서 P(X ≤ 1)은? // For this X, find P(X ≤ 1).
> ∫[0, 1] {x|2} dx = {1^2|4} :: {x^2|4} 에 넣는다 // Use {x^2|4}
> = {1|4}
? X가 [2, 10]에서 일정한 밀도를 가질 때 P(3 ≤ X ≤ 7)은? // X has constant density on [2, 10]. Find P(3 ≤ X ≤ 7).
> 높이는 1 ÷ (10 − 2) = {1|8} || height 1 ÷ (10 − 2) = {1|8} :: 직사각형의 넓이가 1 // The rectangle has area 1
> (7 − 3) × {1|8} = {1|2}
? f(x) = kx(3 − x) (0 ≤ x ≤ 3)일 때 k와 P(X ≤ 1)은? // f(x) = kx(3 − x) on 0 ≤ x ≤ 3. Find k and P(X ≤ 1).
> ∫[0, 3] (3x − x^2) dx = {27|2} − 9 = {9|2} :: k를 빼고 적분 // Integrate without k
> k = {2|9} :: 곱해서 1이 되게 // Make the product 1
> P(X ≤ 1) = {2|9} × ({3|2} − {1|3}) = {2|9} × {7|6} = {7|27}
! f(1) = 0.5 이니 X = 1일 확률은 0.5 :: 한 점의 확률은 0. 넓이로 구한다 // f(1) = 0.5 so P(X = 1) = 0.5 :: A single point has chance 0; use area
! f(x)는 1보다 클 수 없다 :: 폭이 좁으면 클 수 있다. 넓이만 1이면 된다 // f(x) cannot exceed 1 :: It can on a narrow range; only the area must be 1
! 구간 밖까지 적분한다 :: 구간 밖에서는 f(x) = 0 // Integrating beyond the range :: Outside it f(x) = 0
& [0, 5]에서 일정한 밀도의 높이는? :: {1|5} // The height of constant density on [0, 5]? :: {1|5}
& P(X < 2) = 0.3 이면 P(X ≥ 2)는? :: 0.7 // If P(X < 2) = 0.3, P(X ≥ 2) is? :: 0.7
& f(x) = 3x^2 (0 ≤ x ≤ 1)은 밀도함수? :: 그렇다, 넓이가 1 // Is f(x) = 3x^2 on 0 ≤ x ≤ 1 a density? :: Yes, area 1
* 확률 = 곡선 아래 넓이, 전체 = 1. // Probability = area under the curve, total = 1.
# 평균, 중앙값, 최빈값
~ 두꺼운 종이로 밀도함수의 모양을 오려 손가락 위에 올려 보세요. 딱 균형이 잡히는 곳이 바로 평균이에요! // Cut the density out of thick card and balance it on a finger. The balance point is the mean!
= 세 가지 가운데 // Three kinds of centre
% 이름 ; 뜻 ; 구하는 법 / 평균 E(X) ; 균형점 ; ∫ x f(x) dx / 중앙값 m ; 넓이를 반으로 가르는 곳 ; m까지의 넓이 = {1|2} / 최빈값 ; 가장 높은 곳 ; f′(x) = 0 또는 끝점 // name ; meaning ; how to find it / mean E(X) ; balance point ; ∫ x f(x) dx / median m ; cuts the area in half ; area up to m = {1|2} / mode ; highest point ; f′(x) = 0 or an endpoint
@ gr; -0.4,2.6,-0.2,1.2; J0,2|P0.5,0; F0,1.414|0.5,0; V1.414; V1.333; p1.414,0.707; p1.333,0.666 :: 평균 1.33과 중앙값 1.41. 색칠한 넓이가 절반 // Mean 1.33 and median 1.41. The shaded area is one half
= 분산 // Variance
$ Var(X) = E(X^2) − E(X)^2,  E(X^2) = ∫ x^2 f(x) dx
+ 이산확률변수의 Σ가 ∫로 바뀌었을 뿐이에요. "값 × 확률을 모두 더한다"는 생각은 똑같습니다. // Only Σ has turned into ∫. “Value × chance, all added up” is the same idea.
= 대칭이면 거저먹기 // Symmetry is a gift
+ 그래프가 좌우 대칭이면 평균과 중앙값은 계산할 것도 없이 대칭축이에요. 시험에서 시간을 아껴 줍니다. // If the graph is symmetric, the mean and median are both on the axis, no sums needed.
? f(x) = {x|2} (0 ≤ x ≤ 2)의 평균은? // Find the mean of f(x) = {x|2} on 0 ≤ x ≤ 2.
> E(X) = ∫[0, 2] x × {x|2} dx :: 값 x에 밀도를 곱한다 // Multiply the value x by the density
> = {2^3|6} = {4|3}
? 위의 분포의 중앙값은? // Find the median of this distribution.
> {m^2|4} = {1|2} :: m까지의 넓이가 절반 // The area up to m is one half
> m^2 = 2 → m = √2
? 위의 분포의 분산은? // Find the variance.
> E(X^2) = ∫[0, 2] {x^3|2} dx = {2^4|8} = 2
> Var(X) = 2 − ({4|3})^2 = 2 − {16|9} = {2|9}
? f(x) = {3|4}x(2 − x) (0 ≤ x ≤ 2)의 최빈값, 평균, 중앙값은? // Find the mode, mean and median of f(x) = {3|4}x(2 − x) on 0 ≤ x ≤ 2.
@ gr; -0.4,2.6,-0.2,1; J0,2|P-0.75,1.5,0; V1; g1,0.75
> f′(x) = {3|4}(2 − 2x) = 0 → x = 1 :: 가장 높은 곳 // The highest point
> 그래프가 x = 1에 대하여 대칭 || the graph is symmetric about x = 1 :: 근 0과 2의 한가운데 // Halfway between the roots 0 and 2
> 최빈값 = 평균 = 중앙값 = 1 || mode = mean = median = 1
! 평균은 구간의 한가운데 :: 대칭일 때만. 무거운 쪽으로 옮겨 간다 // The mean is the middle of the range :: Only with symmetry; it shifts to the heavier side
! E(X)를 ∫ f(x) dx 로 구한다 :: 그것은 언제나 1. x를 곱해야 한다 // Finding E(X) with ∫ f(x) dx :: That is always 1; multiply by x
! E(X^2) = E(X)^2 :: 그러면 분산이 늘 0이 된다 // E(X^2) = E(X)^2 :: Then the variance would always be 0
& [2, 8]에서 일정한 밀도의 평균은? :: 5 // The mean of constant density on [2, 8]? :: 5
& E(X) = 3, E(X^2) = 11 이면 분산은? :: 2 // E(X) = 3, E(X^2) = 11: the variance? :: 2
& f(x) = 2x (0 ≤ x ≤ 1)의 최빈값은? :: 1 // The mode of f(x) = 2x on 0 ≤ x ≤ 1? :: 1
* 평균은 균형점, 중앙값은 넓이의 반, 최빈값은 꼭대기. // The mean balances, the median halves the area, the mode is the peak.`;

  W.ib5 = `
# 적분인자의 원리
~ 퍼즐 조각 두 개가 아무리 봐도 안 맞아요. 그런데 마법의 풀을 바르면 하나로 딱 붙습니다. 그 풀이 적분인자예요. // Two puzzle pieces will not fit. Then a magic glue makes them one. That glue is the integrating factor.
= 곱의 미분을 거꾸로 읽기 // The product rule backwards
+ (I y)′ = I y′ + I′ y 예요. 그러니 왼쪽이 I y′ + I′ y 모양이면 한 덩어리로 묶어 적분할 수 있어요. // (I y)′ = I y′ + I′ y. So if the left side looks like I y′ + I′ y, it packs into one piece that we can integrate.
+ y′ + 2y 는 그 모양이 아니에요. 하지만 e^(2x)를 곱하면 e^(2x)y′ + 2e^(2x)y. 뒤의 2e^(2x)가 바로 앞의 e^(2x)를 미분한 것! // y′ + 2y does not have that shape. But times e^(2x) it is e^(2x)y′ + 2e^(2x)y, and 2e^(2x) is exactly the derivative of e^(2x)!
$ y′ + P(x)y = Q(x)  →  I = e^(∫P dx)  →  (I y)′ = I Q
= 자주 나오는 적분인자 // Common factors
% P(x) ; ∫P dx ; I / 3 ; 3x ; e^(3x) / −1 ; −x ; e^(−x) / {2|x} ; 2 ln x ; x^2 / 2x ; x^2 ; e^(x²) / −{1|x} ; −ln x ; {1|x} // P(x) ; ∫P dx ; I / 3 ; 3x ; e^(3x) / −1 ; −x ; e^(−x) / {2|x} ; 2 ln x ; x^2 / 2x ; x^2 ; e^(x²) / −{1|x} ; −ln x ; {1|x}
+ P에 {n|x}가 있으면 e^(n ln x) = x^n 으로 깔끔하게 바뀝니다. 여기서는 적분상수 C를 붙이지 않아도 돼요. 붙여도 양변에 같은 수를 곱할 뿐이니까요. // When P is {n|x}, e^(n ln x) tidies up to x^n. No constant C is needed here: it would only multiply both sides by the same number.
= 먼저 표준형으로 // Standard form first
$ x y′ + 2y = x^3  →  y′ + {2|x}y = x^2
? y′ + 3y = x 의 적분인자는? // Find the integrating factor of y′ + 3y = x.
> P = 3, ∫3 dx = 3x :: y 앞의 수를 읽는다 // Read what multiplies y
> I = e^(3x)
? x > 0 일 때 y′ + {2|x}y = 5 의 적분인자는? // Find the factor of y′ + {2|x}y = 5 for x > 0.
> ∫{2|x} dx = 2 ln x
> I = e^(2 ln x) = x^2 :: e와 ln이 서로 지운다 // e and ln undo each other
? x > 0 일 때 x y′ − y = x^2 의 적분인자는? // Find the factor of x y′ − y = x^2 for x > 0.
> y′ − {1|x}y = x :: 먼저 x로 나눈다 // Divide by x first
> ∫(−{1|x}) dx = −ln x :: 음수 부호도 P의 일부 // The minus belongs to P
> I = e^(−ln x) = {1|x}
? y′ + y tan x = 1 (0 < x < 90°)의 적분인자는? // Find the factor of y′ + y tan x = 1 for 0 < x < 90°.
> ∫tan x dx = −ln(cos x) :: tan x = {sin x|cos x}, 위가 아래의 미분에 음수 // tan x = {sin x|cos x}: the top is minus the derivative of the bottom
> I = e^(−ln(cos x)) = {1|cos x}
^ ({1|cos x})′ = {tan x|cos x} = I × P
! y′ − 5y = 1 에서 P = 5 :: P = −5 // P = 5 in y′ − 5y = 1 :: P = −5
! 2y′ + 6y = 4 에서 I = e^(6x) :: 2로 나누면 P = 3, I = e^(3x) // I = e^(6x) for 2y′ + 6y = 4 :: Divide by 2: P = 3 and I = e^(3x)
! e^(3 ln x) = 3x :: x^3 // e^(3 ln x) = 3x :: It is x^3
& y′ − 4y = 0 의 I는? :: e^(−4x) // I for y′ − 4y = 0? :: e^(−4x)
& y′ + {5|x}y = 1 의 I는? (x > 0) :: x^5 // I for y′ + {5|x}y = 1, x > 0? :: x^5
& (x^3 y)′ 을 펼치면? :: x^3 y′ + 3x^2 y // Expand (x^3 y)′ :: x^3 y′ + 3x^2 y
* I = e^(∫P dx) 를 곱하면 왼쪽이 (I y)′ 한 덩어리가 된다. // Multiply by I = e^(∫P dx) and the left side becomes (I y)′.
# 적분인자로 푸는 순서
~ 뜨거운 코코아가 식는 모습, 물통에 소금물이 섞이는 모습. "변하는 속도가 지금 양과 바깥의 영향으로 정해지는" 일은 모두 이 방법으로 풀려요. // Cocoa cooling, salt mixing into a tank: whenever the rate depends on the amount now plus something from outside, this method solves it.
= 네 걸음 // Four steps
- ① 표준형 y′ + P(x)y = Q(x)로 고쳐요. // ① Write it as y′ + P(x)y = Q(x).
- ② I = e^(∫P dx)를 구해요. // ② Find I = e^(∫P dx).
- ③ (I y)′ = I Q 라고 쓰고 양변을 적분해요. C를 꼭! // ③ Write (I y)′ = I Q and integrate both sides. Do not forget C!
- ④ I로 나눠 y를 구하고, 조건이 있으면 C를 정해요. // ④ Divide by I to get y, and use any condition to find C.
@ gr; -0.3,3,-0.4,5.4; J0,3|E0.1353,3,2; J0,3|E0.1353,3,-3; Y3 :: y′ + 2y = 6 의 해들. 어디에서 출발해도 3으로 모인다 // Solutions of y′ + 2y = 6 all head for 3, wherever they start
= 해의 두 부분 // Two parts of the answer
$ y = 3 + Ce^(−2x)
+ 3은 오래 지나면 머무는 값, Ce^(−2x)는 처음의 흔적이에요. 시간이 지나면 흔적은 사라집니다. 코코아가 결국 방의 온도가 되는 것처럼요. // 3 is where it settles; Ce^(−2x) is the memory of the start. The memory fades, just as cocoa ends up at room temperature.
? y′ + 2y = 6 의 일반해는? // Find the general solution of y′ + 2y = 6.
> I = e^(2x)
> (e^(2x) y)′ = 6e^(2x) :: 양변에 I를 곱했다 // Both sides times I
> e^(2x) y = 3e^(2x) + C :: 적분한다 // Integrate
> y = 3 + Ce^(−2x) :: I로 나누면 C도 나뉜다 // Dividing by I also divides C
^ y′ + 2y = −2Ce^(−2x) + 6 + 2Ce^(−2x) = 6
? 위의 식에서 y(0) = 5 이면? // Now let y(0) = 5.
> 3 + C = 5 → C = 2 :: x = 0, e^0 = 1
> y = 3 + 2e^(−2x)
? x > 0 일 때 y′ + {1|x}y = 3x, y(1) = 4 의 해는? // Solve y′ + {1|x}y = 3x, y(1) = 4, for x > 0.
> I = e^(ln x) = x
> (xy)′ = 3x^2 → xy = x^3 + C
> y = x^2 + {C|x}
> 1 + C = 4 → C = 3 → y = x^2 + {3|x}
? y′ + y = e^x, y(0) = 2 의 해는? // Solve y′ + y = e^x with y(0) = 2.
> I = e^x → (e^x y)′ = e^(2x) :: e^x × e^x = e^(2x)
> e^x y = {1|2}e^(2x) + C
> y = {1|2}e^x + Ce^(−x)
> {1|2} + C = 2 → C = {3|2} → y = {1|2}e^x + {3|2}e^(−x)
! 오른쪽 Q에는 I를 곱하지 않는다 :: 양변에 곱해야 등식이 지켜진다 // Forgetting to multiply Q by I :: Both sides must be multiplied
! y = 3 + C :: C도 I로 나눠서 Ce^(−2x) // y = 3 + C :: C is divided by I too: Ce^(−2x)
! C를 정한 뒤에 나눈다며 순서를 섞는다 :: 어느 쪽이든 되지만 식 하나에서 끝까지 // Mixing equations while finding C :: Either order works, but stay with one equation
& (e^x y)′ = e^x 이면 y는? :: 1 + Ce^(−x) // If (e^x y)′ = e^x, then y is? :: 1 + Ce^(−x)
& y′ + 5y = 20 의 해가 다가가는 값은? :: 4 // Solutions of y′ + 5y = 20 approach? :: 4
& (xy)′ = 2x 이면 y는? :: x + {C|x} // If (xy)′ = 2x, then y is? :: x + {C|x}
* 표준형 → I → (I y)′ = I Q → 적분하고 나누기. // Standard form → I → (I y)′ = I Q → integrate and divide.
# 동차형
~ 산비탈의 기울기가 "내가 서 있는 방향"만으로 정해진다면? 원점에서 뻗은 한 줄 위에서는 어디나 경사가 똑같아요. 이런 산이 동차형 미분방정식이에요. // Suppose a hill’s slope depends only on the direction you stand in from the centre. Along one ray the slope is the same everywhere. That hill is a homogeneous equation.
= 어떻게 알아볼까 // How to recognise it
+ y′ = f({y|x}) 로 쓸 수 있으면 동차형이에요. 분자와 분모의 모든 항의 차수가 같으면 그렇게 됩니다. // It is homogeneous if you can write y′ = f({y|x}). That works when every term, top and bottom, has the same degree.
% 식 ; 동차형일까 ; {y|x}로 쓰면 / {x + y|x} ; 예 ; 1 + {y|x} / {x² + y²|xy} ; 예 ; {x|y} + {y|x} / {x + 1|y} ; 아니요 ; 1의 차수가 다르다 // equation ; homogeneous? ; in terms of {y|x} / {x + y|x} ; yes ; 1 + {y|x} / {x² + y²|xy} ; yes ; {x|y} + {y|x} / {x + 1|y} ; no ; the 1 has another degree
= 바꾸어 넣기 // The substitution
- y = vx 로 놓아요. v = {y|x} 는 x에 따라 변해요. // Put y = vx, where v = {y|x} changes with x.
- 곱의 미분: y′ = v + x v′. // Product rule: y′ = v + x v′.
- v끼리, x끼리 모아 적분해요. // Separate v and x, then integrate.
- 끝에 v = {y|x} 를 되돌려요. // Finally put v = {y|x} back.
$ v + x v′ = f(v)  →  {1|f(v) − v} dv = {1|x} dx
? x > 0 일 때 y′ = {x + y|x} 를 푸세요. // Solve y′ = {x + y|x} for x > 0.
> v + x v′ = 1 + v :: y = vx 를 넣는다 // Substitute y = vx
> v′ = {1|x} :: v가 지워진다 // v cancels
> v = ln x + C
> y = x(ln x + C) :: v = {y|x}
? 위의 식에서 y(1) = 3 이면? // Now let y(1) = 3.
> 3 = 1 × (ln 1 + C) → C = 3 :: ln 1 = 0
> y = x(ln x + 3)
? x > 0 일 때 y′ = {x + 3y|x} 를 푸세요. // Solve y′ = {x + 3y|x} for x > 0.
> v + x v′ = 1 + 3v → x v′ = 1 + 2v
> {1|2} ln∣1 + 2v∣ = ln x + c :: 변수를 가르고 적분 // Separate and integrate
> 1 + 2v = Ax^2 :: 2를 곱하고 e를 씌운다 // Times 2, then exponentiate
> y = {x(Ax^2 − 1)|2} :: v = {y|x} 를 되돌린다 // Put v = {y|x} back
? x > 0, y > 0 일 때 y′ = {x^2 + y^2|xy}, y(1) = 2 를 푸세요. // Solve y′ = {x^2 + y^2|xy}, y(1) = 2, for x, y > 0.
> v + x v′ = {1|v} + v → x v′ = {1|v} :: x²으로 약분했다 // Cancelled x²
> v dv = {1|x} dx → {v^2|2} = ln x + C
> v(1) = 2 → C = 2 :: y(1) = 2 이므로 v(1) = 2 // y(1) = 2 gives v(1) = 2
> y^2 = x^2(2 ln x + 4) → y = x√(2 ln x + 4)
! y = vx 이면 y′ = v′x :: v x도 곱이다. y′ = v + x v′ // y = vx gives y′ = v′x :: It is a product: y′ = v + x v′
! v를 구하고 끝낸다 :: v = {y|x} 를 되돌려 y로 답한다 // Stopping at v :: Put v = {y|x} back and answer with y
! {x + 1|y} 도 동차형이다 :: 상수 1 때문에 아니다 // {x + 1|y} is homogeneous :: The constant 1 breaks it
& {2x − y|x} 를 v로 쓰면? :: 2 − v // {2x − y|x} in terms of v? :: 2 − v
& x v′ = 4 이면 v는? (x > 0) :: 4 ln x + C // If x v′ = 4 and x > 0, v is? :: 4 ln x + C
& y = vx, x = 2, v = 3 이면 y는? :: 6 // y = vx with x = 2, v = 3? :: 6
* 비율 {y|x} 에 v라는 이름을 붙이면 변수가 갈라진다. // Name the ratio {y|x} v, and the variables separate.
# 알맞은 방법 고르기
~ 공구함에 드라이버, 망치, 톱이 있어요. 시험에서 진짜 어려운 것은 쓰는 법이 아니라 "무엇을 꺼낼까"랍니다! // Your toolbox has a screwdriver, a hammer and a saw. In an exam the hard part is not using them but choosing one!
= 고르는 순서 // Order of questions
- y와 x를 양쪽으로 가를 수 있나요? → 변수분리 // Can you separate y and x? → separate variables
- y와 y′이 1차이고 y′ + P(x)y = Q(x) 꼴인가요? → 적분인자 // Is it y′ + P(x)y = Q(x)? → integrating factor
- {y|x} 만으로 쓸 수 있나요? → y = vx // Can it be written with {y|x} only? → y = vx
- 다 안 되면? → 오일러 방법이나 매클로린 급수로 어림 // None? → approximate with Euler’s method or a Maclaurin series
% 식 ; 방법 / y′ = xy ; 변수분리 / y′ + xy = x ; 적분인자 (변수분리도 됨) / y′ = {y|x} + {x|y} ; y = vx / y′ = x + y ; 적분인자 / y′ = x² + y² ; 어림 // equation ; method / y′ = xy ; separate / y′ + xy = x ; factor (separating works too) / y′ = {y|x} + {x|y} ; y = vx / y′ = x + y ; integrating factor / y′ = x² + y² ; approximate
= 급수로 어림하기 // Approximating with a series
+ 풀 수 없는 식도 y(0)을 알면 y′(0), y″(0), …을 차례로 구할 수 있어요. 그것을 매클로린 급수에 넣으면 훌륭한 어림이 됩니다. // Even an unsolvable equation gives y′(0), y″(0), … one after another from y(0). Feed them into a Maclaurin series for a fine estimate.
$ y ≈ y(0) + y′(0)x + {y″(0)|2}x^2 + {y‴(0)|6}x^3
= 꼭 검산 // Always check
+ 답을 원래 식에 넣어 보세요. 미분은 적분보다 쉬우니 1분이면 실수를 잡을 수 있어요. // Put the answer back in. Differentiating is easier than integrating, so one minute catches mistakes.
? y′ = x + y 는 어떤 방법으로 풀까요? // Which method solves y′ = x + y?
> x + y 는 곱으로 갈라지지 않는다 || x + y does not split into a product :: 변수분리는 안 된다 // So no separating
> y′ − y = x :: 1차 표준형 // Linear standard form
> 적분인자 I = e^(−x) || integrating factor I = e^(−x)
? y′ = 2xy, y(0) = 3 을 푸세요. // Solve y′ = 2xy with y(0) = 3.
> {1|y} dy = 2x dx :: 변수분리 // Separate
> ln∣y∣ = x^2 + c → y = Ae^(x²)
> A = 3 → y = 3e^(x²)
? y′ = x + y 를 풀고 y(0) = 0 인 해를 구하세요. // Solve y′ = x + y with y(0) = 0.
> (e^(−x) y)′ = xe^(−x) :: I = e^(−x)
> e^(−x) y = −xe^(−x) − e^(−x) + C :: 부분적분 // By parts
> y = −x − 1 + Ce^x
> C = 1 → y = e^x − x − 1
^ y′ = e^x − 1, x + y = e^x − 1
? y′ = x^2 + y^2, y(0) = 1 의 해를 x² 항까지 어림하세요. // Estimate the solution of y′ = x^2 + y^2, y(0) = 1, up to the x² term.
> y′(0) = 0 + 1 = 1
> y″ = 2x + 2y y′ → y″(0) = 2 × 1 × 1 = 2 :: 식을 한 번 더 미분 // Differentiate the equation once more
> y ≈ 1 + x + x^2 :: y″(0) ÷ 2 = 1
! y′ = x + y 를 dy ÷ y = x dx 로 가른다 :: 더하기는 가를 수 없다 // Splitting y′ = x + y as dy ÷ y = x dx :: A sum does not separate
! 적분인자를 y′ + y² = x 에 쓴다 :: y가 1차일 때만 // Using the factor on y′ + y² = x :: Only when y is to the first power
! 조건을 쓰지 않고 C를 남긴다 :: y(0)이 있으면 C를 구한다 // Leaving C when a condition is given :: Use y(0) to find it
& y′ = {y|x} 는 몇 가지 방법으로 풀릴까? :: 세 가지 모두 // How many of the three methods solve y′ = {y|x}? :: All three
& y′ + y = 3 은? :: 변수분리 또는 적분인자 // y′ + y = 3? :: Separate, or integrating factor
& y′ = e^(x + y) 는? :: 변수분리, e^x × e^y // y′ = e^(x + y)? :: Separate: e^x × e^y
* 가를 수 있나? 1차인가? {y|x} 인가? 차례로 묻는다. // Separable? Linear? In {y|x}? Ask in that order.`;
})(typeof window !== 'undefined' ? window : globalThis);
