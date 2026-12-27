/* 중2 핵심 정리 페이지 (1~3단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g2u1 = `
# 유리수의 소수 표현
~ 계산기에 1 ÷ 4를 넣으면 0.25로 딱 끝나요. 그런데 1 ÷ 3을 넣으면 0.33333333… 화면이 모자랄 때까지 3이 이어져요. 계산기가 고장 난 걸까요? // Type 1 ÷ 4 into a calculator and it stops at 0.25. Type 1 ÷ 3 and the 3s run off the edge of the screen. Is the calculator broken?
~ 아니에요! 분수를 소수로 바꾸면 딱 끝나거나, 끝없이 되풀이되거나, 둘 중 하나예요. 왜 다른 길은 없는지 나머지를 보면 알 수 있어요. // Not at all! A fraction written as a decimal either stops or repeats forever. The remainders show why there is no third way.
= 분수는 나눗셈이다 // A fraction is a division
+ {3|8} 은 3 ÷ 8 과 같아요. 직접 나누면 0.375에서 나머지가 0이 되어 끝나요. 이렇게 끝나는 소수를 유한소수라고 해요. // {3|8} is the same as 3 ÷ 8. Divide and the remainder becomes 0 at 0.375. A decimal that stops is called terminating.
+ {5|6} 은 5 ÷ 6 = 0.8333… 으로 3이 끝없이 이어져요. 끝나지 않는 소수가 무한소수, 그 가운데 같은 숫자 묶음이 되풀이되는 것이 순환소수예요. // {5|6} is 5 ÷ 6 = 0.8333… with endless 3s. A decimal that never stops is infinite, and if a block of digits keeps coming back it is a repeating decimal.
% 소수 ; 종류 ; 분수로 / 0.375 ; 유한소수 ; {3|8} / 0.8333… ; 순환소수 ; {5|6} / 3.141592… ; 순환하지 않는 무한소수 ; 쓸 수 없음 (π) // decimal ; kind ; as a fraction / 0.375 ; terminating ; {3|8} / 0.8333… ; repeating ; {5|6} / 3.141592… ; infinite, not repeating ; impossible (π)
= 왜 반드시 되풀이될까? // Why must it repeat?
+ 3 ÷ 7을 손으로 나누어 봐요. 나머지는 7보다 작아야 하니 1, 2, 3, 4, 5, 6 여섯 가지뿐이에요. (0이면 끝나요.) // Divide 3 by 7 by hand. A remainder must be less than 7, so only 1, 2, 3, 4, 5, 6 are possible. (0 would mean it stops.)
@ ce; 3,2,6,4,5,1,3 :: 3 ÷ 7 의 나머지: 여섯 개를 다 쓰고 나면 3으로 돌아온다 // Remainders in 3 ÷ 7: after using all six we are back at 3
+ 같은 나머지가 다시 나오면 그다음 나눗셈도 똑같아요. 그래서 몫의 숫자도 똑같이 되풀이돼요. 의자 여섯 개에 일곱 명이 앉으려면 누군가는 겹쳐 앉아야 하는 것과 같은 까닭이에요. // When a remainder comes back, every later step is the same too, so the digits repeat. It is like seating seven people on six chairs: two of them must share.
$ {3|7} = 0.428571428571…
= 유리수와 소수의 관계 // Rationals and decimals
+ 정수가 아닌 유리수는 유한소수이거나 순환소수예요. 거꾸로 유한소수와 순환소수는 모두 분수로 고칠 수 있으니 유리수예요. // A rational number that is not an integer is a terminating or a repeating decimal. Going back, both kinds can be turned into fractions, so both are rational.
+ π처럼 끝나지도 되풀이되지도 않는 소수는 분수로 쓸 수 없어요. 이런 수를 무리수라 하고 중3에서 만나요. // A decimal such as π that neither stops nor repeats is no fraction. Such numbers are irrational, and you meet them in Grade 9.
? {3|8} 을 소수로 나타내세요. // Write {3|8} as a decimal.
> 3 ÷ 8 :: 분수는 나눗셈이다 // A fraction is a division
> 30 ÷ 8 = 3 … 6 || 30 ÷ 8 = 3 rem 6 :: 3에 0을 붙여 나눈다. 소수 첫째 자리는 3 // Bring down a 0. The first decimal digit is 3
> 60 ÷ 8 = 7 … 4 || 60 ÷ 8 = 7 rem 4 :: 소수 둘째 자리는 7 // The second digit is 7
> 40 ÷ 8 = 5 :: 셋째 자리는 5, 나머지가 0이므로 끝 // The third digit is 5 and the remainder is 0, so stop
> {3|8} = 0.375
^ 0.375 × 8 = 3. 맞아요! // 0.375 × 8 = 3. Correct!
? {5|11} 을 소수로 나타내세요. // Write {5|11} as a decimal.
> 50 ÷ 11 = 4 … 6 || 50 ÷ 11 = 4 rem 6 :: 첫째 자리 4 // First digit 4
> 60 ÷ 11 = 5 … 5 || 60 ÷ 11 = 5 rem 5 :: 둘째 자리 5. 나머지가 처음의 5로 돌아왔다! // Second digit 5, and the remainder is 5 again!
> {5|11} = 0.454545… :: 여기서부터 45가 되풀이된다 // From here 45 repeats
? {1|7} 의 소수에서 되풀이되는 숫자가 6개를 넘을 수 없는 까닭을 말해 보세요. // Why can the repeating block of {1|7} have at most 6 digits?
> 나머지 < 7 || remainder < 7 :: 나머지는 나누는 수보다 작다 // A remainder is less than the divisor
> 1, 2, 3, 4, 5, 6 :: 0이 되면 끝나 버리므로 가능한 나머지는 여섯 가지 // 0 would end it, so six remainders are possible
> 늦어도 7번째에는 같은 나머지 || a repeat by the 7th step at the latest :: 여섯 가지를 다 쓰면 겹칠 수밖에 없다 // Once all six are used, one must return
> {1|7} = 0.142857142857… :: 실제로 꼭 6개가 되풀이된다 // In fact exactly 6 digits repeat
! 무한소수는 모두 유리수가 아니다 :: 되풀이되는 무한소수는 유리수이다 // No infinite decimal is rational :: Infinite decimals that repeat are rational
! {1|3} = 0.3 :: {1|3} 은 0.333… 이고, 0.3은 {3|10} 이다 // {1|3} = 0.3 :: {1|3} is 0.333…, while 0.3 is {3|10}
! 0.101001000… 은 규칙이 있으니 순환소수이다 :: 같은 묶음이 되풀이되지 않으므로 순환소수가 아니다 // 0.101001000… has a pattern, so it repeats :: No fixed block comes back, so it is not repeating
& {7|20} 은 유한소수일까요? :: 네, 0.35 // Does {7|20} terminate? :: Yes, 0.35
& {2|3} 를 소수로 쓰면? :: 0.666… // {2|3} as a decimal? :: 0.666…
& 13으로 나눌 때 되풀이되는 숫자는 최대 몇 개? :: 12개 (나머지가 1부터 12까지) // At most how many digits repeat when dividing by 13? :: 12 (remainders 1 to 12)
* 분수를 소수로 쓰면 끝나거나 되풀이된다. 나머지의 종류가 정해져 있기 때문이다. // A fraction either stops or repeats, because there are only so many remainders.
# 순환마디 읽기
~ 노래의 후렴처럼, 순환소수에도 끝없이 되풀이되는 부분이 있어요. 그 부분만 알면 백만 번째 숫자도 바로 맞힐 수 있답니다. // Like the chorus of a song, a repeating decimal has a part that keeps coming back. Know that part and you can name even the millionth digit.
~ 후렴에 해당하는 숫자 묶음이 순환마디예요. // That chorus is called the repeating block.
= 순환마디 찾기 // Finding the block
+ 소수점 아래에서 처음으로 되풀이되는 가장 짧은 묶음을 찾아요. 소수점 위의 숫자는 넣지 않아요. // Look after the decimal point for the shortest block that repeats first. Digits before the point do not count.
% 순환소수 ; 순환마디 ; 길이 / 0.777… ; 7 ; 1 / 2.3737… ; 37 ; 2 / 0.1666… ; 6 ; 1 / 1.234234… ; 234 ; 3 // decimal ; block ; length / 0.777… ; 7 ; 1 / 2.3737… ; 37 ; 2 / 0.1666… ; 6 ; 1 / 1.234234… ; 234 ; 3
+ 교과서에서는 순환마디의 양 끝 숫자 위에 점을 찍어요. 1.234234… 는 2와 4 위에 점을 찍고, 0.777… 처럼 한 자리면 점도 하나만 찍어요. 캐나다에서는 묶음 전체 위에 가로줄을 그어요. // Korean textbooks put a dot over the first and last digit of the block: over 2 and 4 in 1.234234…, and a single dot in 0.777…. In Canada a bar is drawn over the whole block.
= 멀리 있는 숫자 맞히기 // Naming a far-away digit
+ 0.527527… 은 5, 2, 7이 세 자리마다 되풀이돼요. 그러니 자리 번호를 3으로 나눈 나머지만 보면 돼요. // In 0.527527… the digits 5, 2, 7 come round every three places, so only the remainder on dividing by 3 matters.
@ tb; 1,2,3,4,5,6,7/5,2,7,5,2,7,5 :: 윗줄은 자리 번호, 아랫줄은 숫자 // Top row: place number. Bottom row: digit
- 순환마디의 길이를 세요. (3) // Count the length of the block. (3)
- 자리 번호를 길이로 나누어 나머지를 구해요. // Divide the place number by the length and take the remainder.
- 나머지가 1이면 첫째, 2면 둘째 숫자예요. 나머지가 0이면 묶음의 마지막 숫자예요. // Remainder 1 is the first digit, 2 the second. Remainder 0 means the last digit of the block.
= 앞부분이 있을 때 // When something comes first
+ 0.1666… 처럼 되풀이되지 않는 숫자가 앞에 있으면, 그 숫자의 개수를 먼저 빼고 세요. // If non-repeating digits come first, as in 0.1666…, take away how many there are before you count.
? 2.3737… 의 순환마디를 구하세요. // Find the repeating block of 2.3737….
> 소수점 아래: 3737… || after the point: 3737… :: 소수점 위의 2는 보지 않는다 // Ignore the 2 in front
> 37 :: 처음으로 되풀이되는 가장 짧은 묶음. 73이나 3737이 아니다 // The first and shortest block, not 73 or 3737
? 0.527527… 의 소수점 아래 20번째 숫자를 구하세요. // Find the 20th digit after the point in 0.527527….
> 순환마디 527, 길이 3 || block 527, length 3
> 20 = 3 × 6 + 2 :: 묶음이 6번 지나가고 2칸 더 간다 // Six full blocks and two more places
> 2 :: 묶음의 둘째 숫자 // The second digit of the block
^ 6묶음이면 18번째까지. 19번째 5, 20번째 2. 맞아요! // Six blocks reach place 18; the 19th is 5 and the 20th is 2. Correct!
? {2|11} 의 소수점 아래 첫째 자리부터 10번째 자리까지의 합을 구하세요. // Add the first 10 digits after the point in {2|11}.
> 2 ÷ 11 = 0.181818… :: 나누어 순환마디를 찾는다 // Divide to find the block
> 1 + 8 = 9 :: 한 묶음의 합 // The sum of one block
> 10 ÷ 2 = 5 :: 10자리에는 두 자리 묶음이 5번 // Ten places hold five blocks of two
> 9 × 5 = 45
? 0.2454545… 의 소수점 아래 50번째 숫자를 구하세요. // Find the 50th digit after the point in 0.2454545….
> 순환하지 않는 숫자 1개 (2) || one non-repeating digit (2) :: 순환마디는 45 // The block is 45
> 50 - 1 = 49 :: 되풀이가 시작된 뒤로 49번째 // It is the 49th place once the repeating starts
> 49 = 2 × 24 + 1 :: 나머지가 1 // Remainder 1
> 4 :: 순환마디 45의 첫째 숫자 // The first digit of the block 45
! 1.212121… 의 순환마디는 12이다 :: 소수점 아래에서 처음 나오는 21이다 // The block of 1.212121… is 12 :: It is 21, the first block after the point
! 0.555… 의 순환마디는 55이다 :: 가장 짧은 묶음이므로 5이다 // The block of 0.555… is 55 :: Take the shortest, 5
! 나머지가 0이면 첫째 숫자이다 :: 나머지가 0이면 묶음의 마지막 숫자이다 // Remainder 0 means the first digit :: Remainder 0 means the last digit of the block
& 0.0909… 의 순환마디는? :: 09 // Repeating block of 0.0909…? :: 09
& {1|7} = 0.142857… 의 30번째 숫자는? :: 7 (30은 6의 배수) // 30th digit of {1|7} = 0.142857…? :: 7 (30 is a multiple of 6)
& 0.8333… 의 순환마디는? :: 3 // Repeating block of 0.8333…? :: 3
* 소수점 아래에서 처음 되풀이되는 가장 짧은 묶음. 먼 자리는 나머지로 찾는다. // The first and shortest block after the point. Use remainders for far-away digits.
# 유한소수 판별
~ {7|40} 과 {7|30}, 어느 쪽이 딱 끝나는 소수일까요? 끝까지 나누어 보지 않고도 3초 만에 알아내는 비법이 있어요. // Which one stops, {7|40} or {7|30}? There is a way to tell in three seconds without dividing.
~ 비밀은 분모 속에 숨은 소수예요. // The secret is in the primes hidden in the denominator.
= 끝나는 소수의 정체 // What a terminating decimal really is
+ 0.35는 {35|100} 이에요. 끝나는 소수는 모두 분모가 10, 100, 1000, … 인 분수로 쓸 수 있어요. // 0.35 is {35|100}. Every decimal that stops can be written over 10, 100, 1000, ….
$ 10 = 2 × 5,  100 = 2^2 × 5^2,  1000 = 2^3 × 5^3
+ 10의 거듭제곱 속에는 2와 5뿐이에요. 그러니 분모를 10의 거듭제곱으로 만들려면 분모의 소인수도 2나 5뿐이어야 해요. // Powers of 10 contain only 2s and 5s. So a denominator can become a power of 10 only if its own primes are just 2 and 5.
= 판별하는 순서 // The three steps
- 기약분수로 약분해요. (가장 중요!) // Reduce to lowest terms. (Most important!)
- 분모를 소인수분해해요. // Factorize the denominator.
- 소인수가 2나 5뿐이면 유한소수, 다른 소수가 하나라도 있으면 순환소수예요. // Only 2s and 5s: it terminates. Any other prime: it repeats.
% 분수 ; 약분 ; 분모 ; 판정 / {7|40} ; {7|40} ; 2^3 × 5 ; 유한소수 / {7|30} ; {7|30} ; 2 × 3 × 5 ; 순환소수 / {21|60} ; {7|20} ; 2^2 × 5 ; 유한소수 // fraction ; reduced ; denominator ; result / {7|40} ; {7|40} ; 2^3 × 5 ; terminates / {7|30} ; {7|30} ; 2 × 3 × 5 ; repeats / {21|60} ; {7|20} ; 2^2 × 5 ; terminates
= 모자란 2나 5를 채워 소수로 // Fill in the missing 2s or 5s
+ {7|20} 의 분모 2^2 × 5 에는 5가 하나 모자라요. 분자와 분모에 5를 곱하면 분모가 100이 돼요. // The denominator of {7|20} is 2^2 × 5, one 5 short. Multiply top and bottom by 5 to get 100.
$ {7|20} = {7 × 5|20 × 5} = {35|100} = 0.35
= 왜 약분이 먼저일까? // Why reduce first?
+ {21|60} 의 분모 60 = 2^2 × 3 × 5 에는 3이 있어요. 하지만 분자 21에도 3이 있어 약분하면 사라져요. 약분을 안 하면 틀린 답이 나와요. // In {21|60} the denominator 60 = 2^2 × 3 × 5 has a 3. But 21 has a 3 too, so it cancels. Skip the reducing and you get it wrong.
? {7|40} 은 유한소수일까요? // Does {7|40} terminate?
> 40 = 2^3 × 5 :: 이미 기약분수이므로 바로 분모를 소인수분해 // It is already reduced, so factorize the denominator
> 2와 5뿐 → 유한소수 || only 2 and 5 → terminates
> {7 × 25|40 × 25} = {175|1000} = 0.175 :: 5가 두 개 모자라므로 25를 곱한다 // Two 5s are missing, so multiply by 25
? {9|60} 은 유한소수일까요? // Does {9|60} terminate?
> {9|60} = {3|20} :: 3으로 약분한다 // Reduce by 3
> 20 = 2^2 × 5
> 유한소수, {15|100} = 0.15 || terminates, {15|100} = 0.15 :: 소인수가 2와 5뿐 // The only primes are 2 and 5
? {a|30} 이 유한소수가 되는 가장 작은 자연수 a를 구하세요. // Find the smallest natural number a that makes {a|30} terminate.
> 30 = 2 × 3 × 5 :: 방해꾼은 3 // The troublemaker is 3
> a는 3의 배수 || a must be a multiple of 3 :: 분자에 3이 있어야 약분되어 사라진다 // Only a 3 on top can cancel it
> a = 3 :: 가장 작은 3의 배수 // The smallest multiple of 3
^ {3|30} = {1|10} = 0.1. 정말 끝나요! // {3|30} = {1|10} = 0.1. It really stops!
? {n|84} 가 유한소수가 되는 두 자리 자연수 n의 개수를 구하세요. // How many two-digit natural numbers n make {n|84} terminate?
> 84 = 2^2 × 3 × 7 :: 방해꾼은 3과 7 // The troublemakers are 3 and 7
> n은 21의 배수 || n must be a multiple of 21 :: 3과 7이 모두 약분되어야 한다 // Both 3 and 7 have to cancel
> 21, 42, 63, 84 :: 두 자리 수만 고른다. 105는 세 자리 // Two-digit ones only; 105 is too big
> 4개 || 4 numbers
! {3|15} 의 분모에 3이 있으므로 순환소수이다 :: 약분하면 {1|5} = 0.2, 유한소수이다 // {3|15} has a 3 below, so it repeats :: Reduced, it is {1|5} = 0.2 and terminates
! 분모의 소인수가 2와 5 둘 다 있어야 한다 :: 하나만 있어도 된다. {1|8} = 0.125 // The denominator needs both 2 and 5 :: One of them is enough: {1|8} = 0.125
! 분자의 소인수도 확인해야 한다 :: 약분한 뒤에는 분모만 보면 된다 // Check the primes of the numerator too :: After reducing, only the denominator matters
& {1|16} 은 끝날까요? :: 네. 16 = 2^4, 0.0625 // Does {1|16} stop? :: Yes. 16 = 2^4, giving 0.0625
& {5|12} 는? :: 순환소수. 12 = 2^2 × 3 // And {5|12}? :: It repeats. 12 = 2^2 × 3
& {a|14} 가 유한소수가 되는 가장 작은 a는? :: 7 // Smallest a that makes {a|14} terminate? :: 7
* 먼저 약분! 분모의 소인수가 2와 5뿐이면 끝난다. // Reduce first! If the denominator has only 2s and 5s, it stops.
# 순환소수를 분수로
~ 0.777… 은 끝이 없는데 어떻게 분수로 쓸 수 있을까요? 끝없는 꼬리를 싹둑 자르는 마술이 있어요. // 0.777… never ends, so how can it be a fraction? There is a magic trick that snips off the endless tail.
~ 비결은 꼬리가 똑같은 수를 하나 더 만들어서 빼 버리는 거예요! // The trick is to make another number with the very same tail, and subtract!
= 꼬리 자르기 // Cutting off the tail
- 순환소수를 x라고 해요. x = 0.777… // Call the decimal x. x = 0.777…
- 순환마디가 1자리니까 10을 곱해요. 10x = 7.777… // The block has 1 digit, so multiply by 10. 10x = 7.777…
- 아래위로 빼면 소수점 아래가 모두 사라져요. 9x = 7 // Subtract, and everything after the point disappears. 9x = 7
- x를 구해요. x = {7|9} // Solve for x. x = {7|9}
= 몇을 곱해야 할까? // Multiply by what?
+ 순환마디의 길이만큼 소수점을 옮기면 꼬리가 다시 똑같아져요. 그래서 1자리면 10, 2자리면 100, 3자리면 1000을 곱해요. // Move the point by the length of the block and the tail matches again. So use 10 for 1 digit, 100 for 2, 1000 for 3.
% 순환마디 ; 곱하는 수 ; 빼고 나면 / 1자리 ; 10 ; 9x / 2자리 ; 100 ; 99x / 3자리 ; 1000 ; 999x // block ; multiply by ; after subtracting / 1 digit ; 10 ; 9x / 2 digits ; 100 ; 99x / 3 digits ; 1000 ; 999x
$ 0.454545… = {45|99} = {5|11}
+ 그래서 바로 순환하는 소수는 순환마디를 분자에, 순환마디의 길이만큼 9를 분모에 쓰면 돼요. 마지막에 약분도 잊지 마세요. // So if it repeats straight away, put the block on top and as many 9s as its length below. Do not forget to reduce.
= 0.999… 는 정말 1일까? // Is 0.999… really 1?
+ x = 0.999… 라 하면 10x = 9.999…, 빼면 9x = 9, x = 1 이에요. "1보다 아주 조금 작은 수" 같지만, 둘 사이에 들어갈 수가 하나도 없으니 같은 수예요. // Let x = 0.999…. Then 10x = 9.999…, and subtracting gives 9x = 9, so x = 1. It feels slightly smaller than 1, but no number fits between them, so they are equal.
+ 못 믿겠다면 {1|3} = 0.333… 의 양쪽에 3을 곱해 보세요. 왼쪽은 1, 오른쪽은 0.999… 예요! // Not convinced? Multiply {1|3} = 0.333… by 3. The left is 1 and the right is 0.999…!
? 0.777… 을 분수로 나타내세요. // Write 0.777… as a fraction.
> x = 0.777…
> 10x = 7.777… :: 순환마디가 1자리 // The block has 1 digit
> 10x - x = 7 :: 꼬리 0.777… 이 똑같아서 사라진다 // The tails are equal and vanish
> 9x = 7
> x = {7|9}
? 0.4545… 를 기약분수로 나타내세요. // Write 0.4545… as a fraction in lowest terms.
> x = 0.4545…
> 100x = 45.4545… :: 순환마디가 2자리 // The block has 2 digits
> 99x = 45 :: 아래위로 뺀다 // Subtract
> x = {45|99} = {5|11} :: 9로 약분한다 // Reduce by 9
^ 5 ÷ 11 = 0.4545… 맞아요! // 5 ÷ 11 = 0.4545…. Correct!
? 1.222… 를 분수로 나타내세요. // Write 1.222… as a fraction.
> x = 1.222…
> 10x = 12.222…
> 9x = 12 - 1 = 11 :: 정수 부분 1도 함께 뺀다 // Subtract the whole part 1 as well
> x = {11|9}
^ 1 + {2|9} = {11|9}. 다른 길로도 같은 답이에요. // 1 + {2|9} = {11|9}. The same answer by another road.
? 0.333… + 0.1212… 를 분수로 계산하세요. // Work out 0.333… + 0.1212… as a fraction.
> 0.333… = {3|9} = {1|3}
> 0.1212… = {12|99} = {4|33}
> {1|3} + {4|33} = {11|33} + {4|33} :: 33으로 통분한다 // Common denominator 33
> = {15|33} = {5|11}
^ {5|11} = 0.4545… 이고, 0.3333… + 0.1212… 도 0.4545… 예요. // {5|11} = 0.4545…, just what 0.3333… + 0.1212… looks like.
! 0.777… = {7|10} :: {7|10} 은 0.7이다. 0.777… = {7|9} // 0.777… = {7|10} :: {7|10} is 0.7; 0.777… = {7|9}
! 0.4545… 에 10을 곱하면 된다 :: 4.5454… 는 꼬리가 달라 사라지지 않는다. 100을 곱한다 // Multiply 0.4545… by 10 :: 4.5454… has a different tail. Multiply by 100
! 0.999… < 1 :: 0.999… = 1, 같은 수의 두 이름이다 // 0.999… < 1 :: 0.999… = 1: two names for one number
& 0.555… 는? :: {5|9} // 0.555…? :: {5|9}
& 0.2727… 을 기약분수로? :: {27|99} = {3|11} // 0.2727… in lowest terms? :: {27|99} = {3|11}
& 0.123123… 은? :: {123|999} = {41|333} // 0.123123…? :: {123|999} = {41|333}
* 꼬리가 같은 두 수를 빼면 꼬리가 사라진다. 바로 순환하면 분모는 9, 99, 999. // Subtract two numbers with the same tail and the tail is gone. If it repeats at once, use 9, 99, 999.
# 순환하지 않는 숫자가 있을 때
~ 0.2777… 은 2가 한 번만 나오고 7이 되풀이돼요. 앞에 낀 2 때문에 한 번 곱하는 것만으로는 꼬리가 안 맞아요. 어떻게 할까요? // In 0.2777… the 2 appears once and the 7 repeats. Because of that 2, multiplying once does not line up the tails. What now?
~ 간단해요. 꼬리만 남은 수를 두 개 만들면 돼요. 곱하기를 두 번 하는 거예요. // Easy: make two numbers that have only the tail after the point. Multiply twice.
= 두 번 곱하기 // Multiply twice
- x = 0.2777… 이라고 해요. // Let x = 0.2777….
- 소수점을 순환마디 바로 앞으로 옮겨요. 10x = 2.777… // Move the point to just before the block. 10x = 2.777…
- 소수점을 첫 순환마디 바로 뒤로 옮겨요. 100x = 27.777… // Move it to just after the first block. 100x = 27.777…
- 두 식을 빼요. 90x = 27 − 2 = 25 // Subtract the two. 90x = 27 − 2 = 25
- x = {25|90} = {5|18}
= 공식이 보인다! // The rule appears!
$ 0.2777… = {27 − 2|90}
+ 분자는 (첫 순환마디까지의 전체 수) − (순환하지 않는 수)예요. 100x − 10x 의 오른쪽에서 나온 것이지요. // The top is the whole number up to the end of the first block, minus the non-repeating number. It comes from the right side of 100x − 10x.
+ 분모는 순환하는 숫자마다 9, 순환하지 않는 숫자마다 0이에요. 100 − 10 = 90 이기 때문이에요. // The bottom has a 9 for each repeating digit and a 0 for each non-repeating decimal digit, because 100 − 10 = 90.
% 순환소수 ; 순환 안 함 ; 순환 ; 분모 / 0.2777… ; 1개 ; 1개 ; 90 / 0.2353535… ; 1개 ; 2개 ; 990 / 0.12444… ; 2개 ; 1개 ; 900 // decimal ; not repeating ; repeating ; bottom / 0.2777… ; 1 ; 1 ; 90 / 0.2353535… ; 1 ; 2 ; 990 / 0.12444… ; 2 ; 1 ; 900
= 정수 부분이 있으면? // What about a whole part?
+ 정수 부분도 "순환하지 않는 수"에 넣어서 빼요. 하지만 분모의 0은 소수점 아래에서만 세요. // The whole part joins the non-repeating number you subtract, but the 0s in the bottom count only digits after the point.
$ 1.2333… = {123 − 12|90} = {111|90} = {37|30}
? 0.1666… 을 분수로 나타내세요. // Write 0.1666… as a fraction.
> 10x = 1.666…,  100x = 16.666… :: 꼬리가 0.666… 으로 같다 // Both tails are 0.666…
> 90x = 16 - 1 = 15 :: 아래위로 뺀다 // Subtract
> x = {15|90} = {1|6}
^ 1 ÷ 6 = 0.1666… 맞아요! // 1 ÷ 6 = 0.1666…. Correct!
? 0.2353535… 를 분수로 나타내세요. // Write 0.2353535… as a fraction.
> 10x = 2.3535… :: 순환마디 35의 바로 앞 // Just before the block 35
> 1000x = 235.3535… :: 첫 순환마디의 바로 뒤 // Just after the first block
> 990x = 235 - 2 = 233
> x = {233|990} :: 더 약분되지 않는다 // It does not reduce
? 1.0444… 를 기약분수로 나타내세요. // Write 1.0444… in lowest terms.
> 10x = 10.444…,  100x = 104.444…
> 90x = 104 - 10 = 94 :: 순환하지 않는 수는 1.0에서 10 // The non-repeating number is 10, from 1.0
> x = {94|90} = {47|45}
? 어떤 기약분수를 소수로 고치는데 분모를 잘못 보아 0.4333… 이 되었고, 분자를 잘못 보아 0.5454… 가 되었습니다. 바르게 고친 소수를 구하세요. // Turning a reduced fraction into a decimal, one student misread the denominator and got 0.4333…; another misread the numerator and got 0.5454…. Find the correct decimal.
> 0.4333… = {43 − 4|90} = {39|90} = {13|30} :: 분모를 잘못 보았으니 분자 13은 바르다 // Only the denominator was wrong, so the numerator 13 is right
> 0.5454… = {54|99} = {6|11} :: 분자를 잘못 보았으니 분모 11은 바르다 // Only the numerator was wrong, so the denominator 11 is right
> {13|11} :: 바른 것끼리 모은다 // Put the correct parts together
> 13 ÷ 11 = 1.181818…
! 0.2777… = {27|90} :: 순환하지 않는 2를 빼야 한다. {27 − 2|90} // 0.2777… = {27|90} :: Subtract the 2 that does not repeat: {27 − 2|90}
! 0.2353535… 의 분모는 909이다 :: 9를 먼저, 0을 뒤에 쓴다. 990 // The bottom for 0.2353535… is 909 :: 9s come first, then 0s: 990
! 1.0444… 의 분모에서 0은 2개이다 :: 소수점 아래에서 순환하지 않는 숫자는 0 하나뿐이라 90이다 // 1.0444… needs two 0s below :: Only one decimal digit does not repeat, so it is 90
& 0.8333… 은? :: {83 − 8|90} = {75|90} = {5|6} // 0.8333…? :: {83 − 8|90} = {75|90} = {5|6}
& 0.12444… 의 분모는 약분 전에? :: 900 // Bottom of 0.12444… before reducing? :: 900
& 2.1555… 는? :: {215 − 21|90} = {194|90} = {97|45} // 2.1555…? :: {215 − 21|90} = {194|90} = {97|45}
* (전체 − 순환하지 않는 수), 분모는 9 먼저 그다음 0. // Whole minus non-repeating; below, 9s first and then 0s.`;

  W.g2u2 = `
# 지수법칙
~ 세균 하나가 한 시간마다 2배로 늘어요. 3시간 뒤에는 2^3 마리, 거기서 4시간이 더 지나면? 2^3 × 2^4 마리예요. 이걸 매번 계산해야 할까요? // One germ doubles every hour. After 3 hours there are 2^3. After 4 more? 2^3 × 2^4. Must we work this out every time?
~ 모두 7시간이 지났으니 그냥 2^7 이에요! 지수끼리만 간단히 계산하는 규칙이 지수법칙이에요. // Seven hours have passed, so it is simply 2^7! The exponent laws let you work with the small numbers only.
= 곱하면 더하기 // Multiply: add the exponents
$ a^3 × a^4 = a^(3 + 4) = a^7
+ a가 3개, 이어서 4개니까 모두 7개예요. 곱셈인데 지수는 더하는 까닭은 "개수를 세기" 때문이에요. // Three a’s and then four more make seven. We add because we are counting how many.
@ bar; 3:a × a × a; 4:a × a × a × a :: 3개와 4개를 이어 붙이면 7개 // Three and four joined make seven
= 거듭제곱의 거듭제곱은 곱하기 // Power of a power: multiply
$ (a^3)^4 = a^3 × a^3 × a^3 × a^3 = a^12
+ a가 3개씩 든 묶음이 4개니까 3 × 4 = 12개예요. // Four bundles with three a’s in each: 3 × 4 = 12.
= 나누면 빼기 // Divide: subtract
+ 분수로 쓰고 위아래에서 같은 개수를 지워요. 어느 쪽이 더 많은지에 따라 세 가지로 나뉘어요. // Write a fraction and cancel equal numbers above and below. Three cases, depending on which has more.
% 경우 ; 식 ; 결과 / 위가 많다 ; a^5 ÷ a^2 ; a^3 / 똑같다 ; a^4 ÷ a^4 ; 1 / 아래가 많다 ; a^2 ÷ a^5 ; {1|a^3} // case ; expression ; result / more on top ; a^5 ÷ a^2 ; a^3 / equal ; a^4 ÷ a^4 ; 1 / more below ; a^2 ÷ a^5 ; {1|a^3}
= 괄호의 지수는 모두에게 // The outer exponent reaches everyone
$ (2x^3)^4 = 2^4 × (x^3)^4 = 16x^12
+ 괄호 안이 곱이나 나눗셈이면 지수가 안의 모두에게 가요. 숫자와 부호도 빠뜨리지 마세요. (−x)^2 = x^2, (−x)^3 = −x^3 이에요. // If the bracket holds a product or a quotient, the exponent reaches every part, numbers and signs too: (−x)^2 = x^2 and (−x)^3 = −x^3.
+ 하지만 덧셈에는 안 통해요. (a + b)^2 은 a^2 + b^2 이 아니에요. a = b = 1 을 넣으면 4와 2로 달라요. // It does not work for sums. (a + b)^2 is not a^2 + b^2: with a = b = 1 they are 4 and 2.
? a^3 × a^5 을 간단히 하세요. // Simplify a^3 × a^5.
> a^3 × a^5 = a^(3 + 5) :: a가 3개, 5개 더 // Three a’s and five more
> = a^8
? (2x^3)^4 을 간단히 하세요. // Simplify (2x^3)^4.
> (2x^3)^4 = 2^4 × (x^3)^4 :: 지수 4가 2와 x^3 모두에게 간다 // The 4 reaches both 2 and x^3
> = 16 × x^12 :: 3 × 4 = 12
> = 16x^12
? 2^x × 8 = 2^10 일 때 x를 구하세요. // Find x if 2^x × 8 = 2^10.
> 8 = 2^3 :: 밑을 2로 맞춘다 // Make the base 2
> 2^x × 2^3 = 2^(x + 3)
> x + 3 = 10 :: 밑이 같으면 지수도 같다 // Same base, so same exponent
> x = 7
^ 2^7 × 8 = 128 × 8 = 1024 = 2^10 // 2^7 × 8 = 128 × 8 = 1024 = 2^10
? 2^9 × 5^7 은 몇 자리의 자연수일까요? // How many digits does 2^9 × 5^7 have?
> 2^9 × 5^7 = 2^2 × 2^7 × 5^7 :: 2와 5를 같은 개수로 짝지으려고 2를 두 개 떼어 놓는다 // Split off two 2s so that 2s and 5s pair up
> = 2^2 × (2 × 5)^7 :: 지수가 같으면 묶을 수 있다 // Equal exponents can share a bracket
> = 4 × 10^7 = 40000000 :: 4 뒤에 0이 7개 // 4 followed by seven 0s
> 8자리 || 8 digits
! a^3 × a^4 = a^12 :: 곱하면 지수는 더한다. a^7 // a^3 × a^4 = a^12 :: Add when multiplying: a^7
! a^3 + a^4 = a^7 :: 덧셈에는 지수법칙이 없다. 더 줄일 수 없다 // a^3 + a^4 = a^7 :: There is no exponent law for sums. It stays as it is
! (3x)^2 = 3x^2 :: 3도 제곱한다. 9x^2 // (3x)^2 = 3x^2 :: Square the 3 too: 9x^2
& (x^2)^5 × x는? :: x^11 // (x^2)^5 × x? :: x^11
& a^6 ÷ a^6 은? :: 1 // a^6 ÷ a^6? :: 1
& (−2a^2)^3 은? :: −8a^6 // (−2a^2)^3? :: −8a^6
* 곱하면 더하고, 나누면 빼고, 거듭제곱의 거듭제곱은 곱한다. // Multiply: add. Divide: subtract. Power of a power: multiply.
# 단항식의 곱셈과 나눗셈
~ 가로 3x, 세로 4x인 타일 벽의 넓이는 얼마일까요? 숫자는 12, x는 두 번. 그래서 12x^2 이에요. 식의 곱셈은 끼리끼리 모으기 놀이예요. // What is the area of a wall 3x wide and 4x tall? The numbers give 12 and x appears twice: 12x^2. Multiplying expressions is a sorting game.
~ 나눗셈은 뒤집어서 곱셈으로 바꾸면 끝! // For division, just flip and multiply!
= 곱셈: 끼리끼리 // Multiplying: like with like
- 부호를 정해요. 음수가 홀수 개면 −, 짝수 개면 +. // Fix the sign: an odd number of negatives gives −, an even number +.
- 계수(숫자)끼리 곱해요. // Multiply the numbers.
- 같은 문자끼리 지수법칙으로 모아요. // Collect each letter with the exponent laws.
$ 3x^2 × (−4x^3 y) = −12x^5 y
@ rc; 3x; 4x; 12x^2 :: 넓이 = 3x × 4x = 12x^2 // Area = 3x × 4x = 12x^2
= 나눗셈: 두 가지 방법 // Dividing: two ways
+ 분수로 쓰는 방법: 12a^5 ÷ 4a^2 = {12a^5|4a^2} = 3a^3. 숫자는 약분하고 문자는 개수만큼 지워요. // As a fraction: 12a^5 ÷ 4a^2 = {12a^5|4a^2} = 3a^3. Reduce the numbers and cancel the letters.
+ 역수를 곱하는 방법: 나누는 식이 분수일 때 편해요. // Times the reciprocal: handy when the divisor is a fraction.
$ 6x^3 ÷ {2|3}x = 6x^3 × {3|2x} = 9x^2
+ {2|3}x 의 역수는 {3|2}x 가 아니라 {3|2x} 예요. {2|3}x = {2x|3} 이므로 x도 함께 뒤집혀요. // The reciprocal of {2|3}x is {3|2x}, not {3|2}x. Since {2|3}x = {2x|3}, the x flips too.
= 섞여 있을 때 // Mixed calculations
- 거듭제곱부터 풀어요. // Work out the powers first.
- 나눗셈을 모두 역수의 곱셈으로 바꿔요. // Turn every division into multiplication by the reciprocal.
- 부호, 숫자, 문자 순서로 정리해요. // Tidy up: sign, numbers, letters.
+ ÷ 뒤의 하나만 뒤집어요. A ÷ B × C 는 A × {1|B} × C 이지, A ÷ (B × C) 가 아니에요. // Flip only what follows the ÷. A ÷ B × C is A × {1|B} × C, not A ÷ (B × C).
? 3x^2 × 4x^3 y 를 계산하세요. // Work out 3x^2 × 4x^3 y.
> 3 × 4 = 12 :: 숫자끼리 // Numbers
> x^2 × x^3 = x^5 :: 문자끼리. 지수는 더한다 // Letters: add the exponents
> 12x^5 y
? 12a^5 ÷ 4a^2 을 계산하세요. // Work out 12a^5 ÷ 4a^2.
> {12a^5|4a^2} :: 분수로 쓴다 // Write it as a fraction
> 12 ÷ 4 = 3 :: 숫자는 약분 // Reduce the numbers
> a^5 ÷ a^2 = a^3 :: 지수는 뺀다 // Subtract the exponents
> 3a^3
^ 3a^3 × 4a^2 = 12a^5. 곱해서 되돌아가면 맞아요. // 3a^3 × 4a^2 = 12a^5. Multiply back to check.
? 가로가 3ab 이고 넓이가 12a^2 b^3 인 직사각형의 세로를 구하세요. // A rectangle is 3ab wide with area 12a^2 b^3. Find its height.
@ rc; 3ab; ?; 12a^2b^3
> 세로 = 넓이 ÷ 가로 || height = area ÷ width
> 12a^2 b^3 ÷ 3ab
> 12 ÷ 3 = 4,  a^2 ÷ a = a,  b^3 ÷ b = b^2 :: 끼리끼리 나눈다 // Divide like with like
> 4ab^2
? (−2x^2 y)^3 ÷ 4x^5 y × 3y 를 계산하세요. // Work out (−2x^2 y)^3 ÷ 4x^5 y × 3y.
> (−2x^2 y)^3 = −8x^6 y^3 :: 거듭제곱부터. 음수를 세 번 곱하면 음수 // Powers first. A negative cubed is negative
> −8x^6 y^3 × {1|4x^5 y} × 3y :: ÷ 바로 뒤의 식만 뒤집는다 // Flip only the part right after ÷
> 숫자: −8 × {1|4} × 3 = −6 || numbers: −8 × {1|4} × 3 = −6
> 문자: x^6 ÷ x^5 = x,  y^3 ÷ y × y = y^3 || letters: x^6 ÷ x^5 = x,  y^3 ÷ y × y = y^3
> −6xy^3
! {2|3}x 의 역수는 {3|2}x 이다 :: x도 아래로 내려가 {3|2x} 이다 // The reciprocal of {2|3}x is {3|2}x :: The x goes below too: {3|2x}
! 12a ÷ 2a × 3 = 12a ÷ 6a = 2 :: 앞에서부터 차례로. 6 × 3 = 18 // 12a ÷ 2a × 3 = 12a ÷ 6a = 2 :: Work from the left: 6 × 3 = 18
! 3x^2 × 2x^3 = 5x^5 :: 숫자는 곱하고 지수를 더한다. 6x^5 // 3x^2 × 2x^3 = 5x^5 :: Multiply the numbers, add the exponents: 6x^5
& 5ab × 2a는? :: 10a^2 b // 5ab × 2a? :: 10a^2 b
& 8x^4 ÷ (−2x)는? :: −4x^3 // 8x^4 ÷ (−2x)? :: −4x^3
& □ × 3x = 15x^3 y 일 때 □는? :: 5x^2 y // □ × 3x = 15x^3 y. What is □? :: 5x^2 y
* 숫자는 숫자끼리, 문자는 문자끼리. 나눗셈은 바로 뒤의 식만 뒤집는다. // Numbers with numbers, letters with letters. Flip only what follows the ÷.
# 다항식의 덧셈과 뺄셈
~ 사과 3개와 배 2개가 든 바구니에, 사과 4개와 배 1개가 든 바구니를 합치면 사과 7개, 배 3개! 사과와 배를 섞어 "10개"라고 하면 뭐가 뭔지 알 수 없죠. // Tip a basket of 3 apples and 2 pears into one of 4 apples and 1 pear: 7 apples and 3 pears. Saying just “10” would hide what is what.
~ 다항식도 똑같아요. 같은 종류(동류항)끼리만 더해요. // Polynomials work the same way: add only like terms.
= 덧셈: 괄호를 벗기고 끼리끼리 // Adding: drop the brackets, collect like terms
$ (2x + 3y) + (4x − y) = 6x + 2y
+ 앞에 +가 있는 괄호는 그냥 벗겨도 돼요. x는 x끼리, y는 y끼리 모아요. // Brackets after a + can simply be dropped. Then collect x with x and y with y.
= 뺄셈: 모든 부호를 뒤집기 // Subtracting: flip every sign
+ 괄호 앞의 −는 "안의 것을 모두 뺀다"는 뜻이에요. 그래서 괄호 안 모든 항의 부호가 바뀌어요. // A minus before a bracket takes away everything inside, so every sign inside flips.
$ −(x^2 + 4x − 5) = −x^2 − 4x + 5
+ 세로로 맞추어 쓰면 실수가 줄어요. 빼는 줄의 부호를 바꾸어 적은 뒤 더하세요. // Writing in columns prevents slips. Change the signs of the second row, then add.
% x^2 ; x ; 상수 / 3 ; −1 ; 2 / −1 ; −4 ; 5 / 2 ; −5 ; 7 // x^2 ; x ; constant / 3 ; −1 ; 2 / −1 ; −4 ; 5 / 2 ; −5 ; 7
+ 위 표는 (3x^2 − x + 2) − (x^2 + 4x − 5) 를 계수만 적은 거예요. 셋째 줄은 부호를 바꾼 줄, 마지막 줄이 답 2x^2 − 5x + 7 이에요. // The table shows (3x^2 − x + 2) − (x^2 + 4x − 5) by coefficients. The second row of numbers has its signs flipped, and the last row is the answer, 2x^2 − 5x + 7.
= 이차식 // Quadratic expressions
+ 가장 높은 차수가 2인 다항식이 이차식이에요. x^2 과 x는 다른 종류라서 더할 수 없어요. x = 10 이면 x^2 = 100, x = 10 이니 전혀 다른 물건이지요. // A polynomial whose highest power is 2 is quadratic. x^2 and x are different kinds: for x = 10 one is 100 and the other is 10.
= 괄호가 겹치면 안쪽부터 // Nested brackets: inside first
- 가장 안쪽 괄호를 풀고 정리해요. // Open the innermost bracket and tidy up.
- 한 겹씩 바깥으로 나와요. 풀 때마다 앞의 부호를 확인해요. // Move outward one layer at a time, checking the sign in front.
? (2x + 3y) + (4x − y) 를 계산하세요. // Work out (2x + 3y) + (4x − y).
> 2x + 3y + 4x - y :: 앞이 +이므로 괄호를 그냥 벗긴다 // After a + the brackets just drop
> (2x + 4x) + (3y - y) :: 동류항끼리 모은다 // Collect like terms
> 6x + 2y
? (3x^2 − x + 2) − (x^2 + 4x − 5) 를 계산하세요. // Work out (3x^2 − x + 2) − (x^2 + 4x − 5).
> 3x^2 - x + 2 - x^2 - 4x + 5 :: 뒤 괄호 안의 부호를 모두 바꾼다 // Flip every sign in the second bracket
> (3x^2 - x^2) + (-x - 4x) + (2 + 5)
> 2x^2 - 5x + 7
^ x = 1 을 넣어 확인: 4 − 0 = 4, 2 − 5 + 7 = 4. 같아요! // Test with x = 1: 4 − 0 = 4 and 2 − 5 + 7 = 4. They match!
? 5a − (2b − (a + b)) 를 간단히 하세요. // Simplify 5a − (2b − (a + b)).
> 2b - (a + b) = 2b - a - b = b - a :: 안쪽 괄호부터 // Inside bracket first
> 5a - (b - a) :: 정리한 것을 넣는다 // Put it back
> 5a - b + a :: 앞이 −이므로 부호를 바꾼다 // Minus in front, so flip the signs
> 6a - b
? 어떤 식에서 2x − 3y를 빼야 할 것을 잘못하여 더했더니 5x + y가 되었습니다. 바르게 계산하면? // Instead of subtracting 2x − 3y from an expression, someone added it and got 5x + y. What is the correct result?
> A + (2x - 3y) = 5x + y :: 어떤 식을 A라 한다 // Call the expression A
> A = 5x + y - (2x - 3y) :: 더한 것을 되돌린다 // Undo the addition
> A = 5x + y - 2x + 3y = 3x + 4y
> A - (2x - 3y) = 3x + 4y - 2x + 3y :: 이제 바르게 뺀다 // Now subtract properly
> x + 7y
! −(x − 3) = −x − 3 :: 뒤의 항도 부호가 바뀐다. −x + 3 // −(x − 3) = −x − 3 :: The second sign flips too: −x + 3
! 2x^2 + 3x = 5x^3 :: 동류항이 아니므로 더할 수 없다 // 2x^2 + 3x = 5x^3 :: They are not like terms and cannot be added
! 어떤 식 문제에서 A를 구하고 끝낸다 :: 바르게 계산한 결과까지 구해야 한다 // Stop after finding A :: You still have to do the correct calculation
& (x + 2y) − (x − 2y)는? :: 4y // (x + 2y) − (x − 2y)? :: 4y
& 3(a − 2b) − 2a는? :: a − 6b // 3(a − 2b) − 2a? :: a − 6b
& (x^2 + 1) − (x^2 − x)는 이차식? :: 아니요. x + 1 // Is (x^2 + 1) − (x^2 − x) quadratic? :: No, it is x + 1
* 동류항끼리만 모으고, 빼는 괄호는 모든 부호를 뒤집는다. // Collect like terms only; subtracting a bracket flips every sign.
# 단항식과 다항식
~ 한 사람에게 연필 3자루와 공책 5권씩, 모두 2명에게 나눠 주려면? 연필 6자루, 공책 10권. 연필만 2배 하고 공책을 잊으면 안 되겠죠! // Give 3 pencils and 5 notebooks to each of 2 people: 6 pencils and 10 notebooks. Doubling only the pencils would be unfair!
~ 전개도 같아요. 괄호 밖의 식은 안의 모두와 만나야 해요. // Expanding is the same: whatever is outside must meet everyone inside.
= 곱하기: 분배법칙 // Multiplying: the distributive law
$ 2x(3x − 5) = 2x × 3x − 2x × 5 = 6x^2 − 10x
@ bar; 3:2x × 3x; 2:2x × 5 :: 세로가 2x로 같은 두 칸으로 나누어 생각한다 // Think of two parts with the same height 2x
+ 곱을 풀어서 합으로 쓰는 것을 전개한다고 하고, 그 결과를 전개식이라고 해요. // Writing a product as a sum is called expanding.
= 나누기: 모든 항을 나누기 // Dividing: divide every term
$ (6x^2 + 9x) ÷ 3x = {6x^2|3x} + {9x|3x} = 2x + 3
+ 피자 6판과 콜라 9병을 3팀에 나누면 한 팀에 피자 2판, 콜라 3병이에요. 피자만 나누고 콜라 9병을 그대로 두면 안 되겠죠? // Share 6 pizzas and 9 colas among 3 teams: 2 pizzas and 3 colas each. You cannot split only the pizza.
+ 분수식으로 나눌 때는 역수를 각 항에 곱해요. (x^2 − 2x) ÷ {1|3}x = (x^2 − 2x) × {3|x} = 3x − 6 // To divide by a fraction, multiply each term by its reciprocal: (x^2 − 2x) ÷ {1|3}x = (x^2 − 2x) × {3|x} = 3x − 6
= 식의 값 // Finding a value
- 먼저 식을 간단히 정리해요. // Simplify first.
- 문자에 수를 넣어요. 음수는 꼭 괄호를 씌워요. // Put in the numbers, with brackets round negatives.
- 거듭제곱, 곱셈, 덧셈 순서로 계산해요. // Powers, then products, then sums.
? 2x(3x − 5) 를 전개하세요. // Expand 2x(3x − 5).
> 2x × 3x - 2x × 5 :: 2x를 두 항 모두에 곱한다 // 2x multiplies both terms
> 6x^2 - 10x
? (8x^2 y − 6xy) ÷ 2x 를 계산하세요. // Work out (8x^2 y − 6xy) ÷ 2x.
> {8x^2 y|2x} − {6xy|2x} :: 두 항을 각각 나눈다 // Divide each term
> 4xy − 3y
^ 2x(4xy − 3y) = 8x^2 y − 6xy. 되돌아왔어요! // 2x(4xy − 3y) = 8x^2 y − 6xy. Back to the start!
? x = 2, y = −1 일 때 x(x + y) − y(x − y) 의 값을 구하세요. // Find x(x + y) − y(x − y) when x = 2 and y = −1.
> x^2 + xy - xy + y^2 :: −y × (−y) = +y^2
> x^2 + y^2 :: xy가 지워져 간단해졌다 // The xy terms cancel
> 2^2 + (-1)^2 = 4 + 1 = 5 :: 음수에는 괄호 // Brackets round the negative
^ 처음 식에 바로 넣어도 2 × 1 − (−1) × 3 = 2 + 3 = 5 // Straight into the original: 2 × 1 − (−1) × 3 = 2 + 3 = 5
? 윗변 a, 아랫변 a + 2b, 높이 4a인 사다리꼴의 넓이를 전개하세요. // Expand the area of a trapezium with parallel sides a and a + 2b and height 4a.
@ qd; trap; a + 2b; ; ; ; 4a; a
> {1|2} × (a + a + 2b) × 4a :: (윗변 + 아랫변) × 높이 ÷ 2 // Sum of the parallel sides × height ÷ 2
> {1|2} × (2a + 2b) × 4a = (a + b) × 4a :: {1|2} 을 먼저 곱한다 // Use the {1|2} first
> 4a^2 + 4ab
! 3x(x + 2) = 3x^2 + 2 :: 뒤의 2에도 곱한다. 3x^2 + 6x // 3x(x + 2) = 3x^2 + 2 :: Multiply the 2 as well: 3x^2 + 6x
! (6x + 9) ÷ 3 = 2x + 9 :: 모든 항을 나눈다. 2x + 3 // (6x + 9) ÷ 3 = 2x + 9 :: Divide every term: 2x + 3
! −2x(x − 4) = −2x^2 − 8x :: 음수 × 음수 = 양수. −2x^2 + 8x // −2x(x − 4) = −2x^2 − 8x :: Negative × negative is positive: −2x^2 + 8x
& a(a − b + 1)은? :: a^2 − ab + a // a(a − b + 1)? :: a^2 − ab + a
& (10ab − 5b) ÷ 5b는? :: 2a − 1 // (10ab − 5b) ÷ 5b? :: 2a − 1
& x = −3 일 때 x(x − 1)은? :: 12 // x(x − 1) when x = −3? :: 12
* 밖의 식은 안의 모든 항과 만난다. 곱할 때도, 나눌 때도. // What is outside meets every term inside, in multiplying and in dividing.`;

  W.g2u3 = `
# 부등식과 해
~ 놀이공원 표지판에 "키 120 cm 이상만 탈 수 있어요"라고 적혀 있어요. 탈 수 있는 키는 120, 121, 135.5, … 끝없이 많아요. 등호로는 이 규칙을 쓸 수 없어요. // A sign at the fair says “You must be at least 120 cm tall”. Heights that work: 120, 121, 135.5, … endlessly many. An equals sign cannot say this.
~ "이상, 이하, 크다, 작다"를 식으로 쓰는 것이 부등식이에요. // An inequality writes “at least, at most, more than, less than” as mathematics.
= 부등호와 말 // Signs and words
% 기호 ; 읽기 ; 그 수를 포함? / x > 3 ; 3보다 크다, 3 초과 ; 아니요 / x < 3 ; 3보다 작다, 3 미만 ; 아니요 / x ≥ 3 ; 3보다 크거나 같다, 3 이상 ; 네 / x ≤ 3 ; 3보다 작거나 같다, 3 이하 ; 네 // sign ; read as ; includes 3? / x > 3 ; more than 3 ; no / x < 3 ; less than 3 ; no / x ≥ 3 ; at least 3 ; yes / x ≤ 3 ; at most 3 ; yes
+ "작지 않다"는 "크거나 같다"예요. 키가 120보다 작지 않으면 120이어도 되니까요. // “Not less than” means “greater than or equal”: a height not less than 120 may be exactly 120.
= 부등식의 해 // Solutions
+ x에 수를 넣었을 때 부등식이 참이 되면 그 수는 해예요. 방정식의 해는 보통 하나지만, 부등식의 해는 범위 전체예요. // If a number makes the inequality true, it is a solution. An equation usually has one, but an inequality has a whole range.
@ nl; 0; 6; 1; o2; r2 :: 3x − 1 > 5 의 해는 2보다 큰 모든 수 // Solutions of 3x − 1 > 5: every number above 2
= 말을 식으로 바꾸기 // From words to signs
- 무엇을 x로 할지 정해요. // Decide what x stands for.
- 문장을 앞에서부터 식으로 옮겨요. // Translate the sentence from the start.
- "이상, 이하, 초과, 미만"에 맞는 부등호를 골라요. 그 수가 들어가는지 꼭 확인! // Choose the sign, checking whether the number itself is included.
+ 부등식을 읽을 때는 벌어진 쪽이 큰 쪽이에요. 배고픈 악어가 더 큰 먹이 쪽으로 입을 벌린다고 생각하면 쉬워요. // The open side faces the larger number. Think of a hungry crocodile opening its mouth towards the bigger meal.
? "어떤 수 x의 2배에 3을 더하면 10 이상이다"를 부등식으로 쓰세요. // Write as an inequality: “twice a number x, plus 3, is at least 10”.
> 2x :: x의 2배 // Twice x
> 2x + 3 :: 3을 더한다 // Add 3
> 2x + 3 ≥ 10 :: "이상"은 10이어도 된다 // “At least” includes 10
? x가 1, 2, 3, 4 일 때 3x − 1 > 5 의 해를 구하세요. // For x = 1, 2, 3, 4, find the solutions of 3x − 1 > 5.
@ tb; x,1,2,3,4/3x − 1,2,5,8,11
> 3 × 2 - 1 = 5 :: x = 2 이면 5 > 5 이므로 거짓 // For x = 2 we get 5 > 5, which is false
> 3 × 3 - 1 = 8 > 5 :: x = 3 은 참 // x = 3 works
> x = 3, 4 :: 표에서 5보다 큰 것은 8과 11 // Only 8 and 11 are above 5
? 한 개 800원인 과자 x개를 샀더니 5000원보다 적게 들었습니다. 부등식으로 쓰세요. // You bought x snacks at 800 won each and spent less than 5000 won. Write an inequality.
> 800x :: 과자값 // The cost
> 800x < 5000 :: "보다 적게"는 5000을 포함하지 않는다 // “Less than” leaves out 5000
^ 6개면 4800원으로 참, 7개면 5600원으로 거짓이에요. // 6 snacks cost 4800 (true), 7 cost 5600 (false).
? 다음 중 x = −2 를 해로 가지는 것은? ① 2x + 5 > 1  ② 3 − x ≤ 5  ③ x^2 < 4 // Which has x = −2 as a solution? ① 2x + 5 > 1  ② 3 − x ≤ 5  ③ x^2 < 4
> ① 2 × (-2) + 5 = 1 :: 1 > 1 은 거짓 // 1 > 1 is false
> ② 3 - (-2) = 5 :: 5 ≤ 5 는 참. 등호가 있으므로 // 5 ≤ 5 is true, because equality is allowed
> ③ (-2)^2 = 4 :: 4 < 4 는 거짓 // 4 < 4 is false
> ②
! 5 ≥ 5 는 거짓이다 :: "크거나 같다"이므로 참이다 // 5 ≥ 5 is false :: “Greater than or equal” makes it true
! "최대 10개"는 x < 10 이다 :: 10개도 되므로 x ≤ 10 이다 // “At most 10” is x < 10 :: 10 is allowed, so x ≤ 10
! 부등식의 해는 하나이다 :: 보통 범위 전체가 해이다 // An inequality has one solution :: Usually a whole range works
& "x는 7보다 작지 않다"는? :: x ≥ 7 // “x is not less than 7”? :: x ≥ 7
& x = 4 는 2x − 3 ≥ 5 의 해일까요? :: 네, 5 ≥ 5 // Is x = 4 a solution of 2x − 3 ≥ 5? :: Yes, 5 ≥ 5
& 자연수 가운데 x < 4 의 해는? :: 1, 2, 3 // Natural numbers with x < 4? :: 1, 2, 3
* 그 수가 들어가면 ≥, ≤, 안 들어가면 >, <. 해는 보통 범위이다. // Included: ≥ or ≤. Not included: > or <. The solution is usually a range.
# 부등식의 성질
~ 온도계를 보세요. 영하 2도와 영하 5도, 어느 쪽이 더 따뜻할까요? 5가 2보다 크지만, 영하 5도가 더 추워요! 음수의 세계에서는 순서가 거꾸로예요. // Look at a thermometer. Which is warmer, −2 or −5 degrees? 5 is bigger than 2, yet −5 is colder! In the land of negatives the order is reversed.
~ 부등식에서 딱 하나 조심할 것이 바로 이 "뒤집힘"이에요. // That flip is the one thing to watch for in inequalities.
= 더하고 빼는 것은 안전 // Adding and subtracting are safe
$ a < b → a + c < b + c,  a − c < b − c
+ 형이 동생보다 3살 많으면 10년 뒤에도 3살 많아요. 똑같이 더하거나 빼면 누가 큰지는 변하지 않아요. // If you are 3 years older than your brother, you still will be in ten years. Adding the same to both changes nothing about who is older.
= 양수를 곱하고 나누는 것도 안전 // Positive multiplying is safe
+ 2 < 5 의 양쪽에 3을 곱하면 6 < 15. 간격은 벌어지지만 순서는 그대로예요. // Multiply 2 < 5 by 3: 6 < 15. The gap grows but the order stays.
= 음수를 곱하거나 나누면 뒤집힌다! // Negative multiplying flips it!
$ 2 < 5 → −2 > −5
@ nl; -6; 6; 1; c2; c5; c-2; c-5; t2:2; t5:5; t-2:−2; t-5:−5 :: 0을 거울로 생각하면 왼쪽과 오른쪽이 바뀐다 // Think of 0 as a mirror: left and right swap
+ −1을 곱하면 모든 점이 0의 반대쪽으로 건너가요. 오른쪽에 멀리 있던 수가 왼쪽으로 가장 멀리 가니까 순서가 뒤집혀요. // Times −1 sends every point across 0. The one farthest right ends up farthest left, so the order flips.
% 한 일 ; 2 < 5 는 ; 방향 / 양쪽에 + 4 ; 6 < 9 ; 그대로 / 양쪽에 − 4 ; −2 < 1 ; 그대로 / 양쪽에 × 3 ; 6 < 15 ; 그대로 / 양쪽에 × (−3) ; −6 > −15 ; 뒤집힘 // what you do ; 2 < 5 becomes ; direction / + 4 ; 6 < 9 ; same / − 4 ; −2 < 1 ; same / × 3 ; 6 < 15 ; same / × (−3) ; −6 > −15 ; flipped
= 범위에 식 씌우기 // Working on a range
+ −1 < x ≤ 2 에서 5 − 2x 의 범위는 x에 한 일을 순서대로 세 부분에 모두 해 주면 돼요. 등호는 자기 수를 따라다녀요. // For the range of 5 − 2x when −1 < x ≤ 2, do to all three parts what is done to x. Each equals sign travels with its own number.
? a < b 일 때 a − 5 와 b − 5 의 크기를 비교하세요. // If a < b, compare a − 5 and b − 5.
> a < b
> a - 5 < b - 5 :: 같은 수를 빼도 방향은 그대로 // Subtracting the same keeps the direction
? a < b 일 때 −3a 와 −3b 의 크기를 비교하세요. // If a < b, compare −3a and −3b.
> a < b
> -3a > -3b :: 음수를 곱했으므로 뒤집힌다 // Multiplied by a negative, so it flips
^ a = 1, b = 2 를 넣으면 −3 > −6. 맞아요! // With a = 1, b = 2: −3 > −6. Correct!
? −1 < x ≤ 2 일 때 5 − 2x 의 범위를 구하세요. // Find the range of 5 − 2x when −1 < x ≤ 2.
> -4 ≤ -2x < 2 :: −2를 곱해 뒤집는다. 작은 수부터 다시 쓴다 // Times −2 flips it; rewrite with the smaller number first
> 5 - 4 ≤ 5 - 2x < 5 + 2 :: 세 부분에 5를 더한다 // Add 5 to all three parts
> 1 ≤ 5 - 2x < 7 :: 2에 붙어 있던 등호가 1로 갔다 // The equality that belonged to 2 is now at 1
^ x = 2 를 넣으면 5 − 4 = 1 이고 x = 2 는 되니까 1은 포함돼요. // x = 2 gives 5 − 4 = 1, and x = 2 is allowed, so 1 is included.
? 4 − 3a > 4 − 3b 일 때 a와 b의 크기를 비교하세요. // If 4 − 3a > 4 − 3b, compare a and b.
> -3a > -3b :: 양쪽에서 4를 뺀다. 그대로 // Subtract 4: no change
> a < b :: 양쪽을 −3으로 나눈다. 뒤집힘! // Divide by −3: flip!
! a < b 이면 −a < −b :: 음수를 곱했으므로 −a > −b // If a < b then −a < −b :: Times a negative, so −a > −b
! 음수를 더하면 뒤집힌다 :: 더하고 빼는 것은 음수여도 그대로이다 // Adding a negative flips it :: Adding and subtracting never flip it
! a < b 이면 ac < bc :: c가 양수일 때만 그렇다. 음수면 뒤집히고 0이면 같다 // If a < b then ac < bc :: Only for positive c. Negative flips it; zero makes both 0
& a > b 일 때 {a|4} 와 {b|4} 는? :: {a|4} > {b|4} // If a > b, compare {a|4} and {b|4}. :: {a|4} > {b|4}
& −2x < 6 의 양쪽을 −2로 나누면? :: x > −3 // Divide −2x < 6 by −2. :: x > −3
& 1 ≤ x < 3 일 때 2x + 1 의 범위는? :: 3 ≤ 2x + 1 < 7 // Range of 2x + 1 when 1 ≤ x < 3? :: 3 ≤ 2x + 1 < 7
* 음수를 곱하거나 나눌 때만 방향이 뒤집힌다. // Only multiplying or dividing by a negative flips the sign.
# 푸는 순서
~ 방정식 3x − 4 = 5 를 풀 수 있나요? 그럼 3x − 4 > 5 도 이미 거의 풀 줄 아는 거예요. 똑같이 이항하고 똑같이 나누면 되니까요. // Can you solve 3x − 4 = 5? Then you almost know how to solve 3x − 4 > 5. Move terms and divide in the same way.
~ 마지막에 "음수로 나누나?" 하고 한 번만 물어보세요. // Just ask one question at the end: “Am I dividing by a negative?”
= 네 단계 // Four steps
- 괄호를 풀고, 분수나 소수는 양쪽에 같은 양수를 곱해 정수로 만들어요. // Open brackets; clear fractions or decimals by multiplying both sides by a positive number.
- x가 있는 항은 왼쪽, 수는 오른쪽으로 이항해요. // Move x terms to the left and numbers to the right.
- 양쪽을 정리해서 ax > b 꼴로 만들어요. // Simplify to the form ax > b.
- a로 나눠요. a가 음수면 부등호를 뒤집어요. // Divide by a. If a is negative, flip the sign.
= 뒤집지 않는 요령 // How to avoid flipping
+ 2x − 2 ≤ 5x + 7 에서 x를 오른쪽으로 모으면 −9 ≤ 3x, 바로 −3 ≤ x 예요. 계수가 양수가 되는 쪽으로 모으면 뒤집을 일이 없어요. // In 2x − 2 ≤ 5x + 7, collect x on the right: −9 ≤ 3x, so −3 ≤ x. Gather x where its coefficient is positive and nothing flips.
+ −3 ≤ x 와 x ≥ −3 은 같은 말이에요. 읽는 방향만 달라요. // −3 ≤ x and x ≥ −3 say the same thing, read from different ends.
= 분수와 소수 없애기 // Clearing fractions and decimals
+ 분모의 최소공배수를 모든 항에 곱해요. 수로만 된 항에도 꼭 곱해야 해요! // Multiply every term by the LCM of the denominators, including the plain numbers!
$ {x|2} − {x|3} < 1 → 3x − 2x < 6
+ 소수는 10, 100을 곱해요. 0.2x + 1 > 0.5 는 10을 곱해 2x + 10 > 5 가 돼요. // For decimals multiply by 10 or 100: 0.2x + 1 > 0.5 becomes 2x + 10 > 5.
? 3x − 4 > 5 를 푸세요. // Solve 3x − 4 > 5.
> 3x > 5 + 4 :: −4를 이항한다 // Move −4 across
> 3x > 9
> x > 3 :: 3은 양수이므로 방향은 그대로 // 3 is positive, so no flip
^ x = 4 를 넣으면 8 > 5 참, x = 3 이면 5 > 5 거짓. 맞아요! // x = 4 gives 8 > 5 (true) and x = 3 gives 5 > 5 (false). Correct!
? 2(x − 1) ≤ 5x + 7 을 푸세요. // Solve 2(x − 1) ≤ 5x + 7.
> 2x - 2 ≤ 5x + 7 :: 괄호를 푼다 // Open the bracket
> 2x - 5x ≤ 7 + 2 :: 이항한다 // Move the terms
> -3x ≤ 9
> x ≥ -3 :: −3으로 나누므로 뒤집는다 // Dividing by −3, so flip
^ x = 0: −2 ≤ 7 참. 0은 −3 이상이니 맞아요. // x = 0: −2 ≤ 7 is true, and 0 is at least −3.
? {x|2} − {x|3} < 1 을 푸세요. // Solve {x|2} − {x|3} < 1.
> 6 × {x|2} - 6 × {x|3} < 6 × 1 :: 2와 3의 최소공배수 6을 모든 항에 곱한다 // Multiply every term by 6, the LCM of 2 and 3
> 3x - 2x < 6
> x < 6
? ax + 6 < 0 의 해가 x > 2 일 때 상수 a의 값을 구하세요. // The solution of ax + 6 < 0 is x > 2. Find the constant a.
> ax < -6 :: 6을 이항한다 // Move 6 across
> a < 0 :: 해의 부등호가 뒤집혔으므로 a는 음수이다 // The sign flipped, so a is negative
> x > -{6|a} :: 음수 a로 나누면 뒤집힌다 // Dividing by the negative a flips it
> -{6|a} = 2 → a = -3 :: 주어진 해와 견준다 // Compare with the given solution
^ −3x + 6 < 0 을 풀면 x > 2. 맞아요! // Solving −3x + 6 < 0 gives x > 2. Correct!
! {x|2} − 1 < 3 → x − 1 < 6 :: −1에도 2를 곱한다. x − 2 < 6 // {x|2} − 1 < 3 → x − 1 < 6 :: Multiply the −1 too: x − 2 < 6
! 이항하면 부등호가 바뀐다 :: 이항은 항의 부호만 바꾼다. 부등호는 그대로이다 // Moving a term flips the inequality :: Only the term’s own sign changes
! −x > 4 → x > −4 :: −1로 나누므로 x < −4 // −x > 4 → x > −4 :: Dividing by −1 flips it: x < −4
& −2x + 1 ≥ 7 의 해는? :: x ≤ −3 // Solve −2x + 1 ≥ 7. :: x ≤ −3
& 0.3x < 1.2 의 해는? :: x < 4 // Solve 0.3x < 1.2. :: x < 4
& 4x − 1 > 4x − 5 의 해는? :: 모든 수. 0 > −4 는 늘 참 // Solve 4x − 1 > 4x − 5. :: Every number, since 0 > −4 is always true
* 방정식처럼 풀고, 마지막에 음수로 나눌 때만 뒤집는다. // Solve it like an equation; flip only when dividing by a negative.
# 수직선에 나타내기
~ x > 3 의 해는 끝없이 많아서 다 적을 수 없어요. 하지만 그림이라면 점 하나와 화살표 하나로 끝! // The solutions of x > 3 are too many to list. A picture does it with one dot and one arrow!
~ 문제는 점을 칠할까, 비워 둘까예요. 작은 동그라미 하나가 답을 바꿔요. // The question is whether to fill the dot. That tiny circle changes the answer.
= 색칠한 점과 빈 점 // Filled and open dots
@ nl; -1; 6; 1; c3; r3 :: x ≥ 3 : 3을 포함하므로 색칠한 점 // x ≥ 3: 3 is included, so the dot is filled
@ nl; -1; 6; 1; o3; l3 :: x < 3 : 3을 포함하지 않으므로 빈 점 // x < 3: 3 is not included, so the dot is open
+ 빈 점은 "여기까지 오지만 여기는 아니야"라는 뜻이에요. 2.9도, 2.999도 되지만 3은 안 돼요. // An open dot says “right up to here, but not here”. 2.9 works, 2.999 works, but 3 does not.
% 부등식 ; 점 ; 화살표 / x > a ; 빈 점 ; 오른쪽 / x ≥ a ; 색칠한 점 ; 오른쪽 / x < a ; 빈 점 ; 왼쪽 / x ≤ a ; 색칠한 점 ; 왼쪽 // inequality ; dot ; arrow / x > a ; open ; right / x ≥ a ; filled ; right / x < a ; open ; left / x ≤ a ; filled ; left
= 정수인 해 세기 // Counting whole-number solutions
+ "자연수인 해", "정수인 해"를 물으면 수직선에 점을 찍어 세요. 끝점이 들어가는지가 가장 중요해요. // When asked for natural or whole solutions, mark them on the line and count. Everything depends on whether the endpoint is in.
= 개수로 범위 찾기 // From a count back to a range
+ x ≤ a 를 만족하는 자연수가 1, 2, 3 세 개라면 a는 어디에 있을까요? 3은 들어가고 4는 안 들어가야 해요. // If x ≤ a holds for exactly three natural numbers 1, 2, 3, where is a? 3 must be in and 4 must be out.
@ nl; 0; 6; 1; c3; o4; s3,4 :: a는 3 이상 4 미만 // a is at least 3 and less than 4
- 양 끝 후보(3과 4)를 찾아요. // Find the two candidates, 3 and 4.
- a가 꼭 3이면? 1, 2, 3으로 3개. 되니까 색칠! // If a is exactly 3, we get 1, 2, 3. It works, so fill it.
- a가 꼭 4이면? 4도 들어가 4개. 안 되니까 빈 점! // If a is exactly 4, then 4 joins in. It fails, so leave it open.
? 그림이 나타내는 부등식을 쓰세요. // Write the inequality shown.
@ nl; -4; 4; 1; c-1; r-1
> 색칠한 점 → −1을 포함 || filled dot → −1 is included
> 오른쪽 화살표 → 더 큰 수 || arrow to the right → larger numbers
> x ≥ -1
? x < 3 을 만족하는 자연수를 모두 구하세요. // Find every natural number with x < 3.
@ nl; -1; 5; 1; o3; l3
> 3은 빈 점 → 포함하지 않음 || 3 is open → not included
> 1, 2 :: 자연수는 1부터 시작한다. 0은 넣지 않는다 // Natural numbers start at 1, so leave out 0
? x ≤ a 를 만족하는 자연수가 3개일 때 a의 범위를 구하세요. // Exactly three natural numbers satisfy x ≤ a. Find the range of a.
> 1, 2, 3 :: 가장 작은 자연수부터 세 개 // The first three natural numbers
> a = 3 → 1, 2, 3 :: 3개이므로 된다 // Three, so it works
> a = 4 → 1, 2, 3, 4 :: 4개이므로 안 된다 // Four, so it fails
> 3 ≤ a < 4
? x < a 를 만족하는 자연수가 3개일 때 a의 범위를 구하세요. // Exactly three natural numbers satisfy x < a. Find the range of a.
> 1, 2, 3 :: 이번에도 이 세 수여야 한다 // The same three numbers
> a = 3 → 1, 2 :: x < 3 에는 3이 없으므로 안 된다 // x < 3 leaves out 3, so it fails
> a = 4 → 1, 2, 3 :: x < 4 는 딱 3개이므로 된다 // x < 4 gives exactly three, so it works
> 3 < a ≤ 4
^ 앞 문제와 등호의 자리가 서로 바뀌었어요. 끝점을 직접 넣어 보는 것이 가장 안전해요. // The equality has moved to the other end. Testing the endpoints is the safest way.
! x > 2 는 색칠한 점으로 그린다 :: 2를 포함하지 않으므로 빈 점이다 // Draw x > 2 with a filled dot :: 2 is not included, so the dot is open
! x < 3 의 해 가운데 가장 큰 수는 2이다 :: 정수 가운데서만 그렇다. 2.9나 2.99도 해이다 // The largest solution of x < 3 is 2 :: Only among integers; 2.9 and 2.99 work too
! −2 < x 는 왼쪽 화살표이다 :: x가 −2보다 크므로 오른쪽이다 // −2 < x points left :: x is larger than −2, so it points right
& x ≤ 2 의 자연수 해는 몇 개? :: 2개 (1, 2) // How many natural numbers satisfy x ≤ 2? :: Two (1, 2)
& −2 ≤ x < 2 인 정수는 몇 개? :: 4개 (−2, −1, 0, 1) // How many integers satisfy −2 ≤ x < 2? :: Four (−2, −1, 0, 1)
& 빈 점은 어떤 부등호? :: > 와 < // Which signs use an open dot? :: > and <
* 포함하면 색칠한 점, 아니면 빈 점. 끝점은 직접 넣어 확인한다. // Filled if included, open if not. Test the endpoints yourself.
# 활용
~ 용돈 10000원으로 간식을 사려고 해요. 딱 맞게 쓸 필요는 없고 넘지만 않으면 돼요. 이런 문제가 바로 부등식이 빛나는 순간이에요. // You have 10000 won for snacks. You need not spend it exactly, only not go over. This is where inequalities shine.
~ 답을 낸 뒤에는 꼭 "3.7개를 살 수 있나?" 하고 생각해 보세요! // And at the end always ask: “Can I really buy 3.7 of them?”
= 말 속의 부등호 // Inequality words
% 말 ; 부등호 / 적어도 a, a 이상 ; ≥ a / 최대 a, a를 넘지 않게 ; ≤ a / a보다 적게, a 미만 ; < a / A가 B보다 유리하다 ; (A의 비용) < (B의 비용) // words ; sign / at least a ; ≥ a / at most a, no more than a ; ≤ a / less than a ; < a / A is the better deal than B ; (cost of A) < (cost of B)
= 네 단계 // Four steps
- 구하려는 것을 x로 놓아요. // Let x be what you want.
- 비교하는 두 양을 식으로 써요. // Write the two amounts being compared.
- 알맞은 부등호로 잇고 풀어요. // Join them with the right sign and solve.
- 사람, 물건의 수는 자연수! 범위에 맞는 자연수를 고르고 검산해요. // People and things come in whole numbers. Pick one that fits, and check.
= 자주 나오는 세 가지 // Three common types
+ 유리한 방법 고르기: 두 방법의 비용을 각각 식으로 쓰고 작은 쪽을 찾아요. // Better deal: write each cost and see which is smaller.
+ 거리·속력·시간: 시간 = {거리|속력} 을 써서 "몇 시간 이내"를 부등식으로 만들어요. // Distance, speed, time: use time = {distance|speed} for “within so many hours”.
+ 도형: 삼각형이 되려면 가장 긴 변이 나머지 두 변의 합보다 짧아야 해요. // Shapes: in a triangle the longest side is shorter than the other two together.
? 10000원으로 1500원짜리 빵과 2000원짜리 우유 1개를 살 때 빵은 최대 몇 개 살 수 있을까요? // With 10000 won you buy one milk at 2000 won and some bread at 1500 won each. At most how many?
> 1500x + 2000 ≤ 10000 :: 빵을 x개. 가진 돈을 넘지 않아야 한다 // x loaves; the total must not go over
> 1500x ≤ 8000
> x ≤ {8000|1500} = 5.33… :: 양수로 나누므로 그대로 // Positive divisor, no flip
> 5개 || 5 loaves :: 자연수여야 하므로 // It must be a whole number
^ 5개: 7500 + 2000 = 9500 원, 6개: 11000원으로 넘어요. // 5 loaves: 7500 + 2000 = 9500. 6 loaves would be 11000, too much.
? 입장료가 한 명 3000원, 20명 단체권은 48000원입니다. 20명 미만도 단체권을 살 수 있을 때, 몇 명부터 단체권이 유리할까요? // Entry is 3000 won each, or 48000 won for a 20-person group ticket that smaller groups may also buy. From how many people is the group ticket the better deal?
> 3000x > 48000 :: 따로 사는 값이 단체권보다 비싸야 단체권이 유리하다 // The group ticket wins when separate tickets cost more
> x > 16
> 17명부터 || from 17 people :: 16명이면 48000원으로 똑같다. 유리하려면 더 많아야 한다 // At 16 the cost is equal; “better” needs more
^ 17명: 51000원 > 48000원 // 17 people: 51000 won > 48000 won
? 삼각형의 세 변이 x, x + 2, x + 5 일 때 x의 범위를 구하세요. // A triangle has sides x, x + 2 and x + 5. Find the range of x.
> x + 5 < x + (x + 2) :: 가장 긴 변 x + 5 는 나머지 두 변의 합보다 짧다 // The longest side is shorter than the other two together
> x + 5 < 2x + 2
> 5 - 2 < 2x - x :: x를 오른쪽으로 모으면 뒤집지 않아도 된다 // Collect x on the right, so nothing flips
> x > 3
^ x = 3 이면 3, 5, 8로 납작해지고, x = 4 이면 4, 6, 9로 삼각형이 돼요. // x = 3 gives 3, 5, 8, which is flat; x = 4 gives 4, 6, 9, a real triangle.
? 올라갈 때는 시속 3 km, 내려올 때는 같은 길을 시속 4 km로 걸어 3시간 30분 이내에 돌아오려고 합니다. 최대 몇 km까지 올라갈 수 있을까요? // You walk up at 3 km/h and back down the same path at 4 km/h, and must return within 3 hours 30 minutes. How far up can you go at most?
> {x|3} + {x|4} ≤ {7|2} :: 시간 = 거리 ÷ 속력. 3시간 30분 = {7|2} 시간 // Time = distance ÷ speed, and 3 h 30 min = {7|2} h
> 4x + 3x ≤ 42 :: 모든 항에 12를 곱한다 // Multiply every term by 12
> 7x ≤ 42
> x ≤ 6
> 6 km :: 거리는 자연수가 아니어도 되지만 여기서는 딱 떨어진다 // Distances need not be whole, but here it comes out neatly
^ 2시간 올라가고 1시간 30분 내려오면 3시간 30분! // 2 hours up and 1 hour 30 minutes down: 3 hours 30 minutes!
! x ≤ 5.33… 이므로 답은 5.33개 :: 개수는 자연수이므로 5개이다 // x ≤ 5.33…, so the answer is 5.33 :: Items are whole, so 5
! x > 16 이므로 16명부터 유리하다 :: 16명이면 값이 같다. 17명부터이다 // x > 16, so from 16 people :: At 16 the prices are equal; it is from 17
! 5.33을 반올림한다 :: 최대일 때는 버리고, 최소일 때는 올린다 // Round 5.33 to the nearest :: For a maximum round down; for a minimum round up
& 한 개 700원짜리를 5000원으로 최대 몇 개? :: 7개 (4900원) // At 700 each, at most how many for 5000? :: 7 (4900)
& "적어도 80점"은? :: x ≥ 80 // “At least 80 points”? :: x ≥ 80
& 세 변이 3, 5, x (x가 가장 긴 변)이면 x의 범위는? :: 5 ≤ x < 8 // Sides 3, 5, x with x the longest. Range of x? :: 5 ≤ x < 8
* 비교하는 두 양을 식으로 쓰고, 마지막에 알맞은 자연수를 고른다. // Write the two amounts, solve, then pick the whole number that fits.`;
})(typeof window !== 'undefined' ? window : globalThis);
