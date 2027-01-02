/* 중1 핵심 정리 페이지 (1~5단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g1u1 = `
# 소수와 합성수
~ 초콜릿 12조각은 2명, 3명, 4명, 6명이 똑같이 나눌 수 있어요. 그런데 13조각이라면? 혼자 다 먹거나, 13명이 한 조각씩 먹는 방법뿐이에요. 13은 도무지 쪼개지지 않는 고집쟁이 수예요. // You can share 12 pieces of chocolate equally among 2, 3, 4 or 6 people. But 13 pieces? Either one person eats them all or 13 people get one each. 13 is a stubborn number that refuses to split.
~ 이런 고집쟁이 수를 소수라고 불러요. 물질이 원자로 이루어지듯, 모든 자연수는 소수를 곱해서 만들어져요. // Stubborn numbers like this are called primes. Just as matter is built from atoms, every natural number is built by multiplying primes.
= 약수의 개수로 나누기 // Sort by counting factors
+ 자연수를 약수의 개수로 나누면 세 무리가 돼요. 약수가 1개인 수, 딱 2개인 수, 3개 이상인 수예요. // Count the factors of each natural number and three groups appear: one factor, exactly two factors, and three or more.
% 무리 ; 약수의 개수 ; 예 / 1 ; 1개 ; 1뿐 / 소수 ; 2개 ; 2, 3, 5, 7, 11 / 합성수 ; 3개 이상 ; 4, 6, 8, 9, 10 // group ; number of factors ; examples / 1 ; one ; only 1 / prime ; two ; 2, 3, 5, 7, 11 / composite ; three or more ; 4, 6, 8, 9, 10
+ 1을 소수에 넣지 않는 데는 까닭이 있어요. 1을 소수로 치면 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3 처럼 쪼개는 방법이 끝없이 많아져서 엉망이 되거든요. // There is a reason 1 is not called prime. If it were, 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3 and so on, so a number would split in endless ways.
+ 짝수 가운데 소수는 2 하나뿐이에요. 4, 6, 8 같은 다른 짝수는 1과 자기 자신 말고도 2로 나누어떨어지니까요. // The only even prime is 2. Every other even number has 2 as an extra factor.
= 체로 걸러 소수 찾기 // Sieving out the primes
+ 1부터 30까지 적고, 살아남은 가장 작은 수의 배수를 차례로 지워요. 끝까지 남는 수가 소수예요. // Write 1 to 30. Keep the smallest survivor and cross out its multiples, again and again. What is left is prime.
- 1을 지워요. // Cross out 1.
- 2는 남기고 4, 6, 8, … 을 지워요. // Keep 2 and cross out 4, 6, 8, …
- 3은 남기고 9, 15, 21, 27 을 지워요. (6, 12는 이미 지워졌어요.) // Keep 3 and cross out 9, 15, 21, 27. (6 and 12 are already gone.)
- 5는 남기고 25를 지워요. 다음 소수 7은 7 × 7 = 49로 30을 넘으니 여기서 끝! // Keep 5 and cross out 25. The next prime is 7, and 7 × 7 = 49 is past 30, so stop.
@ ce; 2,3,5,7,11,13,17,19,23,29 :: 30까지의 소수 10개 // The ten primes up to 30
= 왜 제곱까지만 보면 될까? // Why stop at the square?
+ 어떤 수가 a × b로 쪼개진다면 a와 b가 둘 다 클 수는 없어요. 예를 들어 97이 쪼개진다면 둘 중 하나는 반드시 10보다 작아야 해요. 둘 다 10 이상이면 곱이 100을 넘거나 같으니까요. // If a number splits as a × b, both parts cannot be large. If 97 split, one part would have to be under 10, because 10 × 10 is already 100.
+ 그래서 97은 2, 3, 5, 7로만 나누어 보면 충분해요. 네 번만 확인하면 소수인지 알 수 있어요. // So for 97 it is enough to try 2, 3, 5 and 7. Four checks settle it.
? 1, 2, 9, 13, 21, 27 가운데 소수를 모두 고르세요. // Pick all the primes from 1, 2, 9, 13, 21, 27.
@ ce; 1,2,9,13,21,27
> 1 → 소수 아님 || 1 → not prime :: 약수가 1개뿐이다 // It has only one factor
> 9 = 3 × 3,  21 = 3 × 7,  27 = 3 × 9 :: 3이라는 다른 약수가 있으므로 합성수 // Each has the extra factor 3, so they are composite
> 2, 13 :: 1과 자기 자신으로만 나누어떨어진다 // Only 1 and the number itself divide them
^ 홀수라고 모두 소수는 아니에요. 9, 21, 27이 그 증거예요. // Odd does not mean prime: 9, 21 and 27 prove it.
? 97은 소수일까요? 91은 어떨까요? // Is 97 prime? What about 91?
> 97 ÷ 2 → 1 남음,  97 ÷ 3 → 1 남음 || 97 ÷ 2 → 1 left,  97 ÷ 3 → 1 left :: 작은 소수부터 차례로 나누어 본다 // Try the small primes in order
> 97 ÷ 5 → 2 남음,  97 ÷ 7 → 6 남음 || 97 ÷ 5 → 2 left,  97 ÷ 7 → 6 left :: 모두 나머지가 있다 // Every one leaves a remainder
> 11 × 11 = 121 > 97 :: 다음 소수의 제곱이 97보다 크므로 그만한다 // The next prime squared is past 97, so stop
> 97은 소수 || 97 is prime
> 91 = 7 × 13 :: 91은 7로 나누어떨어지므로 합성수이다 // 7 divides 91, so it is composite
^ 91은 소수처럼 생긴 대표적인 함정 수예요. 7까지 꼭 나누어 보세요. // 91 looks prime and is a classic trap. Always test 7.
? 두 소수의 합이 25입니다. 두 소수의 곱을 구하세요. // Two primes add to 25. Find their product.
> 25는 홀수 || 25 is odd :: 홀수 + 홀수 = 짝수이므로, 합이 홀수이려면 하나는 짝수여야 한다 // Odd + odd is even, so one of them must be even
> 짝수인 소수 = 2 || the even prime = 2 :: 짝수인 소수는 2 하나뿐이다 // 2 is the only even prime
> 25 - 2 = 23 :: 나머지 한 수. 23도 소수이다 // The other number, and 23 is prime
> 2 × 23 = 46
? 자연수 n의 약수가 1과 n뿐이고 20 < n < 40 입니다. n을 모두 구하세요. // The only factors of n are 1 and n, and 20 < n < 40. Find every n.
> 21, 23, 25, 27, 29, 31, 33, 35, 37, 39 :: 짝수는 모두 2로 나누어떨어지므로 홀수만 본다 // Even numbers are out, so keep the odd ones
> 23, 25, 29, 31, 35, 37 :: 3의 배수 21, 27, 33, 39를 지운다 // Cross out multiples of 3
> 23, 29, 31, 37 :: 5의 배수 25, 35를 지운다 // Cross out multiples of 5
^ 다음은 7 × 7 = 49로 40을 넘으니 더 지울 것이 없어요. // 7 × 7 = 49 is past 40, so nothing more to cross out.
! 1은 소수이다 :: 1은 약수가 하나뿐이라 소수도 합성수도 아니다 // 1 is prime :: 1 has one factor, so it is neither prime nor composite
! 소수는 모두 홀수이다 :: 2는 짝수인 소수이다 // All primes are odd :: 2 is an even prime
! 51은 소수처럼 보인다 :: 5 + 1 = 6 이 3의 배수이므로 51 = 3 × 17 // 51 looks prime :: 5 + 1 = 6 is a multiple of 3, so 51 = 3 × 17
& 가장 작은 합성수는? :: 4 (약수 1, 2, 4) // Smallest composite number? :: 4 (factors 1, 2, 4)
& 30보다 큰 가장 작은 소수는? :: 31 // Smallest prime above 30? :: 31
& 143은 소수일까요? :: 아니요. 143 = 11 × 13 // Is 143 prime? :: No, 143 = 11 × 13
* 약수가 딱 2개면 소수. 1은 소수도 합성수도 아니다. // Exactly two factors means prime. 1 is neither prime nor composite.
# 거듭제곱
~ 종이 한 장을 반으로 접으면 2겹, 또 접으면 4겹, 또 접으면 8겹이 돼요. 만약 42번 접을 수 있다면 두께가 얼마나 될까요? 놀랍게도 지구에서 달까지 닿고도 남아요! // Fold a sheet of paper once: 2 layers. Again: 4. Again: 8. If you could fold it 42 times, how thick would it be? Thick enough to reach the Moon!
~ 2를 42번 곱하는 식을 다 쓰려면 손이 아프겠죠? 그래서 짧게 쓰는 방법이 거듭제곱이에요. // Writing 2 × 2 × 2 … forty-two times hurts your hand. Powers are the short way to write it.
= 밑과 지수 // Base and exponent
$ 2 × 2 × 2 × 2 × 2 = 2^5
+ 아래의 큰 수 2가 밑, 오른쪽 위의 작은 수 5가 지수예요. 밑은 "무엇을", 지수는 "몇 번" 곱하는지 알려 줘요. // The big 2 is the base and the small 5 is the exponent. The base says what to multiply, the exponent says how many times.
+ 2^5 은 "2의 5제곱"이라고 읽어요. 지수가 1이면 쓰지 않아요. 2^1 은 그냥 2예요. // Read 2^5 as “2 to the power 5”. An exponent of 1 is left out: 2^1 is just 2.
@ ce; 1,2,4,8,16,32,64; ×2 :: 2의 거듭제곱: 한 칸 갈 때마다 2배 // Powers of 2 double at every step
= 곱셈과 거듭제곱은 달라요 // Powers are not multiplication by the exponent
+ 덧셈을 되풀이하면 곱셈, 곱셈을 되풀이하면 거듭제곱이에요. 그래서 커지는 속도가 달라요. // Repeated adding is multiplication; repeated multiplying is a power. They grow at very different speeds.
% 식 ; 뜻 ; 값 / 2 × 5 ; 2 + 2 + 2 + 2 + 2 ; 10 / 2^5 ; 2 × 2 × 2 × 2 × 2 ; 32 / 5^2 ; 5 × 5 ; 25 // expression ; meaning ; value / 2 × 5 ; 2 + 2 + 2 + 2 + 2 ; 10 / 2^5 ; 2 × 2 × 2 × 2 × 2 ; 32 / 5^2 ; 5 × 5 ; 25
= 여러 가지 수의 거듭제곱 // Powers of different numbers
+ 서로 다른 수가 섞여 있으면 같은 것끼리 모아서 따로따로 거듭제곱으로 써요. // If different numbers are mixed, collect equal ones and write a power for each.
+ 분수의 거듭제곱은 분자도 분모도 똑같이 여러 번 곱해져요. 1보다 작은 분수는 곱할수록 점점 작아져요. // In a power of a fraction, both top and bottom are multiplied. A fraction below 1 keeps shrinking.
$ ({1|2})^3 = {1|2} × {1|2} × {1|2} = {1|8}
+ 10의 거듭제곱은 지수만큼 0이 붙어요. 10^2 = 100, 10^3 = 1000, 10^6 은 백만이에요. // A power of 10 has as many zeros as its exponent: 10^2 = 100, 10^3 = 1000, 10^6 is a million.
? 2 × 5 × 2 × 5 × 2 를 거듭제곱으로 나타내고 값을 구하세요. // Write 2 × 5 × 2 × 5 × 2 with powers and find its value.
> 2 × 2 × 2 × 5 × 5 :: 곱셈은 순서를 바꾸어도 되므로 같은 수끼리 모은다 // Order does not matter, so collect equal numbers
> 2^3 × 5^2 :: 2가 3번, 5가 2번 // Three 2s and two 5s
> 8 × 25 = 200
^ 2 × 5 = 10이 두 쌍, 2가 하나 남아 10 × 10 × 2 = 200. 같아요! // Two pairs of 2 × 5 = 10 and one 2 left: 10 × 10 × 2 = 200. It matches!
? 2^a = 32 이고 b^3 = 27 일 때 a + b를 구하세요. // If 2^a = 32 and b^3 = 27, find a + b.
> 32 = 2 × 2 × 2 × 2 × 2 = 2^5 :: 32를 2로 계속 나누면 5번 만에 1이 된다 // Divide 32 by 2 again and again: five times
> a = 5
> 27 = 3 × 3 × 3 = 3^3 :: 세 번 곱해서 27이 되는 수를 찾는다 // Which number multiplied three times makes 27?
> b = 3
> a + b = 8
? {8|27} 을 분수의 거듭제곱으로 나타내세요. // Write {8|27} as a power of a fraction.
> 8 = 2^3,  27 = 3^3 :: 분자와 분모를 따로 거듭제곱으로 쓴다 // Handle top and bottom separately
> {2|3} × {2|3} × {2|3} = ({2|3})^3 :: 지수가 3으로 같으므로 한꺼번에 묶을 수 있다 // Both exponents are 3, so they can share one
? 세균이 20분마다 2배로 늘어납니다. 1마리가 2시간 뒤에는 몇 마리가 될까요? // A bacterium doubles every 20 minutes. How many are there after 2 hours, starting with one?
@ ce; 1,2,4,8,16,32,?; ×2
> 120 ÷ 20 = 6 :: 2시간은 120분이므로 6번 늘어난다 // 2 hours is 120 minutes, so it doubles 6 times
> 1 × 2^6 = 64 :: 한 번 늘 때마다 2를 곱한다 // Multiply by 2 each time
> 64마리 || 64 bacteria
! 2^3 = 2 × 3 = 6 :: 2^3 = 2 × 2 × 2 = 8 // 2^3 = 2 × 3 = 6 :: 2^3 = 2 × 2 × 2 = 8
! 3 × 3 + 3 = 3^3 :: 더하기가 섞이면 거듭제곱이 아니다. 9 + 3 = 12 // 3 × 3 + 3 = 3^3 :: A plus sign breaks the power. 9 + 3 = 12
! 2 × 2 × 3 × 3 × 3 = 6^5 :: 밑이 다르면 합칠 수 없다. 2^2 × 3^3 // 2 × 2 × 3 × 3 × 3 = 6^5 :: Different bases cannot merge. 2^2 × 3^3
& 1^100 의 값은? :: 1 // Value of 1^100? :: 1
& 3^4 과 4^3 중 더 큰 것은? :: 3^4 = 81 이 4^3 = 64 보다 크다 // Larger: 3^4 or 4^3? :: 3^4 = 81 beats 4^3 = 64
& 10^5 에는 0이 몇 개? :: 5개 (100000) // How many zeros in 10^5? :: 5 (100000)
* 밑은 "무엇을", 지수는 "몇 번" 곱하는지. // The base says what, the exponent says how many times.
# 소인수분해 하는 법
~ 레고 작품을 끝까지 분해하면 똑같은 블록 더미가 나와요. 누가 어떤 순서로 분해해도 마지막에 남는 블록은 같지요. 수도 그래요! // Take a Lego model fully apart and you get the same pile of bricks, whatever order you work in. Numbers behave the same way!
~ 수를 더 쪼갤 수 없는 소수 블록까지 분해하는 일이 소인수분해예요. // Taking a number apart into its prime bricks is called prime factorization.
= 인수, 소인수, 소인수분해 // Factor, prime factor, prime factorization
+ 12 = 3 × 4 에서 3과 4는 12의 인수(약수)예요. 그중 소수인 인수를 소인수라고 해요. 12의 소인수는 2와 3이에요. // In 12 = 3 × 4, the 3 and 4 are factors of 12. Factors that are prime are prime factors: for 12 they are 2 and 3.
+ 소인수분해는 수를 소인수만의 곱으로 나타내는 거예요. 12 = 3 × 4 는 아직 끝난 게 아니에요. 4가 더 쪼개지니까요. // Prime factorization writes a number using prime factors only. 12 = 3 × 4 is not finished, because 4 still splits.
$ 12 = 2 × 2 × 3 = 2^2 × 3
= 두 가지 방법 // Two ways
+ 가지치기: 두 수의 곱으로 쪼개고, 소수가 아닌 가지를 또 쪼개요. 어떻게 시작해도 끝은 같아요. // Tree method: split into two factors, then split any branch that is not prime. Any start gives the same end.
% 시작 ; 다음 ; 끝 / 60 = 6 × 10 ; (2 × 3) × (2 × 5) ; 2^2 × 3 × 5 / 60 = 4 × 15 ; (2 × 2) × (3 × 5) ; 2^2 × 3 × 5 // start ; next ; end / 60 = 6 × 10 ; (2 × 3) × (2 × 5) ; 2^2 × 3 × 5 / 60 = 4 × 15 ; (2 × 2) × (3 × 5) ; 2^2 × 3 × 5
+ 나누기: 가장 작은 소수부터 차례로 나누어요. 몫이 소수가 되면 멈춰요. // Division method: keep dividing by the smallest prime that works and stop when the quotient is prime.
@ tb; 2,60/2,30/3,15/ ,5 :: 왼쪽은 나눈 소수, 오른쪽은 남은 수. 왼쪽의 2, 2, 3 과 마지막 몫 5를 곱한다 // Left: the prime you divide by. Right: what is left. Multiply 2, 2, 3 and the last 5
- 나누어떨어지는 가장 작은 소수로 나눠요. // Divide by the smallest prime that works.
- 몫을 또 나누고, 몫이 소수가 될 때까지 되풀이해요. // Divide the quotient again until it is prime.
- 나눈 소수들과 마지막 몫을 모두 곱해요. // Multiply all those primes and the last quotient.
- 같은 소수는 거듭제곱으로 묶고 작은 수부터 써요. // Group equal primes as powers, smallest first.
= 제곱수 만들기 // Making a perfect square
+ 36 = 2^2 × 3^2 처럼 어떤 수의 제곱인 수는 소인수의 지수가 모두 짝수예요. 똑같은 두 무리로 나눌 수 있어야 하니까요. // A perfect square such as 36 = 2^2 × 3^2 has only even exponents, because its primes must split into two equal piles.
+ 그래서 제곱수를 만들려면 지수가 홀수인 소인수를 하나씩 더 곱하거나 나누면 돼요. // So to make a square, multiply or divide by one more of each prime whose exponent is odd.
? 180을 소인수분해하세요. // Factorize 180.
> 180 ÷ 2 = 90,  90 ÷ 2 = 45 :: 짝수인 동안 2로 나눈다 // Divide by 2 while it is even
> 45 ÷ 3 = 15,  15 ÷ 3 = 5 :: 4 + 5 = 9 가 3의 배수이므로 3으로 나눈다 // 4 + 5 = 9 is a multiple of 3, so 3 works
> 5 :: 소수가 나왔으므로 멈춘다 // Prime, so stop
> 180 = 2^2 × 3^2 × 5 :: 나눈 수 2, 2, 3, 3 과 마지막 몫 5를 곱한다 // Multiply 2, 2, 3, 3 and the last 5
^ 4 × 9 × 5 = 180. 다시 곱해서 원래 수가 나오면 맞은 거예요. // 4 × 9 × 5 = 180. If multiplying gives the number back, you are right.
? 84의 소인수를 모두 구하세요. // Find all the prime factors of 84.
> 84 = 2 × 42 = 2 × 2 × 21 :: 2로 두 번 나눈다 // Divide by 2 twice
> 21 = 3 × 7
> 84 = 2^2 × 3 × 7
> 소인수: 2, 3, 7 || prime factors: 2, 3, 7 :: 소인수를 물으면 지수는 쓰지 않는다. 2^2 이 아니라 2이다 // Prime factors are listed without exponents: 2, not 2^2
? 60에 자연수를 곱해 어떤 자연수의 제곱이 되게 하려고 합니다. 곱할 수 있는 가장 작은 자연수는? // Multiply 60 by a natural number to get a perfect square. What is the smallest such number?
> 60 = 2^2 × 3 × 5
> 3과 5의 지수가 홀수 || 3 and 5 have odd exponents :: 2의 지수 2는 이미 짝수이다 // The exponent of 2 is already even
> 3 × 5 = 15 :: 모자란 3과 5를 하나씩 채운다 // Add one more 3 and one more 5
> 60 × 15 = 900 = 30^2 :: 2^2 × 3^2 × 5^2 = (2 × 3 × 5)^2 // 2^2 × 3^2 × 5^2 = (2 × 3 × 5)^2
? 72를 자연수 a로 나누어 어떤 자연수의 제곱이 되게 할 때, 가장 작은 a는? // Dividing 72 by a natural number a gives a perfect square. What is the smallest a?
> 72 = 2^3 × 3^2
> a = 2 :: 2의 지수 3이 홀수이므로 2 하나를 덜어 낸다 // The exponent of 2 is odd, so take away one 2
> 72 ÷ 2 = 36 = 6^2
! 60 = 4 × 15 가 답 :: 4와 15는 소수가 아니다. 2^2 × 3 × 5 // 60 = 4 × 15 is the answer :: 4 and 15 are not prime. 2^2 × 3 × 5
! 12의 소인수는 2^2, 3 :: 소인수는 2, 3 (지수는 개수일 뿐) // The prime factors of 12 are 2^2 and 3 :: They are 2 and 3; an exponent only counts
! 20 = 2^2 + 5 :: 소인수분해는 곱하기로만 쓴다. 2^2 × 5 // 20 = 2^2 + 5 :: Use multiplication only. 2^2 × 5
& 50을 소인수분해하면? :: 2 × 5^2 // Factorize 50. :: 2 × 5^2
& 100의 소인수는? :: 2, 5 // Prime factors of 100? :: 2 and 5
& 18에 어떤 가장 작은 수를 곱하면 제곱수가 될까요? :: 2 (18 = 2 × 3^2, 36 = 6^2) // Smallest number that turns 18 into a square? :: 2 (18 = 2 × 3^2, 36 = 6^2)
* 소수만 남을 때까지 쪼개고, 같은 소수는 거듭제곱으로 묶는다. // Split until only primes are left, then group equal ones as powers.
# 약수와 약수의 개수
~ 아이스크림 가게에 맛이 3가지, 토핑이 2가지 있으면 만들 수 있는 아이스크림은 3 × 2 = 6가지예요. 신기하게도 약수의 개수를 세는 방법이 이것과 똑같아요! // A shop with 3 flavours and 2 toppings can make 3 × 2 = 6 ice creams. Counting the factors of a number works in exactly the same way!
= 약수는 소인수를 골라 담은 것 // A factor is a choice of prime factors
+ 12 = 2 × 2 × 3 이에요. 12의 약수를 만들려면 이 블록에서 몇 개를 골라 곱하면 돼요. 2는 0개, 1개, 2개를 고를 수 있고, 3은 0개, 1개를 고를 수 있어요. // 12 = 2 × 2 × 3. To build a factor of 12, pick some of these bricks and multiply. You may take none, one or two 2s, and none or one 3.
+ 하나도 고르지 않으면 1이 돼요. 모두 고르면 12가 되고요. // Take nothing and you get 1. Take everything and you get 12.
= 표로 빠짐없이 찾기 // A table finds them all
@ tb; ×,1,2,4/1,1,2,4/3,3,6,12 :: 가로는 2^2 의 약수, 세로는 3의 약수. 만나는 칸이 12의 약수 // Across: factors of 2^2. Down: factors of 3. Every cell is a factor of 12
- 소인수분해를 해요. // Factorize the number.
- 가로줄에 첫 번째 소인수의 거듭제곱을 1부터 써요. // Across the top write the powers of the first prime, starting with 1.
- 세로줄에 두 번째 소인수의 거듭제곱을 1부터 써요. // Down the side write the powers of the second prime, starting with 1.
- 칸마다 곱하면 약수가 하나도 빠지지 않아요. // Multiply in each cell. No factor is missed.
= 개수만 알고 싶다면 // If you only need the count
+ 표의 칸 수를 세면 되니까, 가로 칸 수와 세로 칸 수를 곱하면 끝이에요. 2^m 의 약수는 1, 2, 2^2, …, 2^m 으로 m + 1개예요. 1이 있어서 하나 더 많지요. // Count the cells: columns times rows. The factors of 2^m are 1, 2, 2^2, …, 2^m, which is m + 1 of them. The extra one is the 1.
$ a^m × b^n → (m + 1) × (n + 1)개 // a^m × b^n → (m + 1) × (n + 1) factors
+ 소인수가 세 종류여도 똑같아요. 30 = 2 × 3 × 5 의 약수는 2 × 2 × 2 = 8개예요. // Three kinds of primes work the same way: 30 = 2 × 3 × 5 has 2 × 2 × 2 = 8 factors.
+ 재미있는 사실 하나! 36 같은 제곱수만 약수의 개수가 홀수예요. 약수는 보통 (1, 36), (2, 18)처럼 짝을 짓는데, 6은 자기 자신과 짝이 되거든요. // A fun fact: only square numbers such as 36 have an odd number of factors. Factors pair up like (1, 36) and (2, 18), but 6 pairs with itself.
? 72의 약수를 표로 모두 구하세요. // Use a table to find every factor of 72.
@ tb; ×,1,2,4,8/1,1,2,4,8/3,3,6,12,?/9,9,18,?,?
> 72 = 2^3 × 3^2
> 2^3 의 약수: 1, 2, 4, 8 || factors of 2^3: 1, 2, 4, 8 :: 가로줄 // Across the top
> 3^2 의 약수: 1, 3, 9 || factors of 3^2: 1, 3, 9 :: 세로줄 // Down the side
> 3 × 8 = 24,  9 × 4 = 36,  9 × 8 = 72 :: 빈칸을 채운다 // Fill the blanks
> 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72
^ 개수는 (3 + 1) × (2 + 1) = 12. 적은 약수도 12개! // The count is (3 + 1) × (2 + 1) = 12, and we listed 12!
? 2^4 × 7^2 의 약수의 개수를 구하세요. // How many factors does 2^4 × 7^2 have?
> 4 + 1 = 5 :: 2를 0개부터 4개까지 고르는 방법 // Ways to take 2: none up to four
> 2 + 1 = 3 :: 7을 0개부터 2개까지 고르는 방법 // Ways to take 7: none up to two
> 5 × 3 = 15 :: 두 가지 고르기를 함께 하므로 곱한다 // Both choices happen together, so multiply
? 2^3 × 5^a 의 약수가 16개일 때 a를 구하세요. // 2^3 × 5^a has 16 factors. Find a.
> (3 + 1) × (a + 1) = 16
> 4 × (a + 1) = 16
> a + 1 = 4 :: 양쪽을 4로 나눈다 // Divide both sides by 4
> a = 3
? 약수가 3개인 자연수 가운데 50보다 작은 수를 모두 구하세요. // Find every number below 50 that has exactly 3 factors.
> 3 = 2 + 1 :: 3은 1 × 3 으로만 쪼개지므로 소인수는 한 종류, 지수는 2이다 // 3 only splits as 1 × 3, so there is one prime and its exponent is 2
> 2^2 = 4,  3^2 = 9,  5^2 = 25,  7^2 = 49 :: (소수)^2 꼴의 수를 찾는다 // Look for squares of primes
> 11^2 = 121 > 50 :: 여기서 멈춘다 // Stop here
> 4, 9, 25, 49
! 2^3 × 3 의 약수는 3 × 1 = 3개 :: 지수에 1씩 더한다. 4 × 2 = 8개 // 2^3 × 3 has 3 × 1 = 3 factors :: Add 1 to each exponent. 4 × 2 = 8
! 4 × 3^2 의 약수는 2 × 3 = 6개 :: 4를 2^2 으로 고친 뒤 센다. 3 × 3 = 9개 // 4 × 3^2 has 2 × 3 = 6 factors :: Write 4 as 2^2 first. 3 × 3 = 9
& 3^5 의 약수의 개수는? :: 6개 // How many factors does 3^5 have? :: 6
& 40의 약수의 개수는? :: 40 = 2^3 × 5 이므로 4 × 2 = 8개 // How many factors does 40 have? :: 40 = 2^3 × 5, so 4 × 2 = 8
& 2^2 × 3^2 의 약수 중 가장 큰 홀수는? :: 9 (2를 하나도 고르지 않는다) // Largest odd factor of 2^2 × 3^2? :: 9 (take no 2s)
* 지수에 1씩 더해서 곱하면 약수의 개수. // Add 1 to each exponent, then multiply.
# 최대공약수와 최소공배수
~ 빨간 불은 4초마다, 파란 불은 6초마다 깜빡여요. 지금 동시에 깜빡였다면 다음에 함께 깜빡이는 건 몇 초 뒤일까요? 그리고 사과 12개와 귤 18개를 똑같이 나눠 담으려면 바구니는 몇 개까지 만들 수 있을까요? // A red light flashes every 4 seconds and a blue one every 6. They flash together now. When is the next time? And with 12 apples and 18 oranges, how many identical baskets can you make?
~ 앞의 문제는 최소공배수, 뒤의 문제는 최대공약수로 풀려요. // The first question needs the least common multiple, the second the greatest common divisor.
= 뜻부터 확실하게 // Get the meaning straight
% 이름 ; 뜻 ; 12와 18이라면 / 공약수 ; 두 수를 모두 나누는 수 ; 1, 2, 3, 6 / 최대공약수 ; 공약수 중 가장 큰 수 ; 6 / 공배수 ; 두 수 모두의 배수 ; 36, 72, 108, … / 최소공배수 ; 공배수 중 가장 작은 수 ; 36 // name ; meaning ; for 12 and 18 / common factor ; divides both ; 1, 2, 3, 6 / GCD ; largest common factor ; 6 / common multiple ; multiple of both ; 36, 72, 108, … / LCM ; smallest common multiple ; 36
+ 공약수 1, 2, 3, 6 은 모두 6의 약수이고, 공배수 36, 72, 108 은 모두 36의 배수예요. 그래서 최대공약수와 최소공배수만 알면 나머지는 저절로 나와요. // The common factors 1, 2, 3, 6 are exactly the factors of 6, and the common multiples are exactly the multiples of 36. Know the GCD and LCM and you know the rest.
= 소인수분해로 구하기 // Finding them from prime factors
@ vn; 2; 2 × 3; 3; ; 12; 18 :: 겹친 곳을 곱하면 최대공약수 6, 전체를 곱하면 최소공배수 2 × 2 × 3 × 3 = 36 // Multiply the overlap for the GCD, 6; multiply everything for the LCM, 2 × 2 × 3 × 3 = 36
+ 최대공약수는 두 수에 모두 들어 있는 블록만 모은 거예요. 그래서 공통인 소인수의 작은 지수를 골라요. // The GCD collects only the bricks found in both numbers: shared primes with the smaller exponent.
+ 최소공배수는 두 수를 모두 만들 수 있는 가장 작은 블록 상자예요. 그래서 모든 소인수의 큰 지수를 골라요. // The LCM is the smallest box of bricks that can build either number: every prime with the larger exponent.
$ 12 = 2^2 × 3,  18 = 2 × 3^2 → 2 × 3 = 6,  2^2 × 3^2 = 36
= 서로소 // Coprime numbers
+ 최대공약수가 1인 두 수를 서로소라고 해요. 8과 9는 둘 다 소수가 아니지만 공통 블록이 하나도 없어서 서로소예요. // Two numbers with GCD 1 are coprime. Neither 8 nor 9 is prime, but they share no bricks, so they are coprime.
+ 서로소인 두 수의 최소공배수는 그냥 두 수의 곱이에요. 8과 9라면 72지요. // The LCM of coprime numbers is simply their product: for 8 and 9 it is 72.
= 어떤 문제에 무엇을 쓸까? // Which one do I need?
% 이런 말이 나오면 ; 쓰는 것 / 똑같이 나누어 준다, 가장 큰 정사각형, 되도록 많은 사람 ; 최대공약수 / 다시 동시에, 처음으로 만난다, 가장 작은 정사각형 ; 최소공배수 // clue words ; use / share equally, largest square tile, as many people as possible ; GCD / together again, first time they meet, smallest square ; LCM
? 60과 84의 최대공약수와 최소공배수를 구하세요. // Find the GCD and LCM of 60 and 84.
> 60 = 2^2 × 3 × 5 :: 두 수를 소인수분해한다 // Factorize both
> 84 = 2^2 × 3 × 7
> 2^2 × 3 = 12 :: 최대공약수: 둘 다 가진 2^2 과 3 // GCD: both have 2^2 and 3
> 2^2 × 3 × 5 × 7 = 420 :: 최소공배수: 5와 7까지 모두 // LCM: include 5 and 7 too
^ 12 × 420 = 5040 이고 60 × 84 = 5040. 곱이 같으면 맞은 거예요. // 12 × 420 = 5040 and 60 × 84 = 5040. Equal products mean it is right.
? 가로 48 cm, 세로 36 cm인 종이에 가장 큰 정사각형 타일을 빈틈없이 붙이려고 합니다. 타일은 몇 장 필요할까요? // Cover a 48 cm by 36 cm sheet exactly with the largest possible square tiles. How many tiles?
@ rc; 48; 36
> 타일의 한 변은 48과 36의 공약수 || the side divides both 48 and 36 :: 남는 곳이 없으려면 가로와 세로를 모두 나누어떨어지게 해야 한다 // To leave no gap it must divide both lengths
> 48 = 2^4 × 3,  36 = 2^2 × 3^2
> 2^2 × 3 = 12 (cm) :: 가장 큰 타일이므로 최대공약수 // Largest tile, so take the GCD
> 48 ÷ 12 = 4,  36 ÷ 12 = 3 :: 가로로 4장, 세로로 3장 // 4 across and 3 down
> 4 × 3 = 12 (장) || 4 × 3 = 12 tiles
? 톱니가 24개, 36개인 두 톱니바퀴가 맞물려 돕니다. 같은 톱니가 처음으로 다시 만나려면 작은 바퀴는 몇 바퀴 돌아야 할까요? // Two gears with 24 and 36 teeth turn together. How many turns must the small gear make before the same teeth meet again?
> 24 = 2^3 × 3,  36 = 2^2 × 3^2
> 2^3 × 3^2 = 72 :: 지나간 톱니 수가 24의 배수이면서 36의 배수인 첫 순간 // The first time the teeth passed are a multiple of both
> 72 ÷ 24 = 3 :: 한 바퀴에 톱니 24개씩 지나간다 // 24 teeth pass per turn
> 3바퀴 || 3 turns
? 어떤 자연수로 50을 나누면 2가 남고, 65를 나누면 5가 남습니다. 이런 수 중 가장 큰 수는? // Dividing 50 by a number leaves 2, and dividing 65 leaves 5. What is the largest such number?
> 50 - 2 = 48,  65 - 5 = 60 :: 나머지를 빼면 나누어떨어진다 // Take the remainders away and it divides exactly
> 48 = 2^4 × 3,  60 = 2^2 × 3 × 5
> 2^2 × 3 = 12 :: 48과 60을 모두 나누는 가장 큰 수 // The largest number dividing both
^ 12는 나머지 2와 5보다 크니 알맞아요. 50 = 12 × 4 + 2, 65 = 12 × 5 + 5 // 12 is larger than both remainders, as it must be. 50 = 12 × 4 + 2 and 65 = 12 × 5 + 5
! 최대공약수니까 큰 지수를 고른다 :: 최대공약수는 공통인 것의 작은 지수, 최소공배수는 큰 지수 // GCD is “greatest”, so pick the larger exponent :: GCD uses the smaller exponent of shared primes; LCM uses the larger
! 서로소이려면 둘 다 소수여야 한다 :: 8과 9처럼 공약수가 1뿐이면 된다 // Coprime numbers must both be prime :: 8 and 9 are coprime: only 1 divides both
& 처음 질문: 4초와 6초마다 깜빡이는 불은 몇 초 뒤에 함께? :: 12초 // The opening question: lights every 4 and 6 seconds? :: After 12 seconds
& 사과 12개와 귤 18개로 만들 수 있는 똑같은 바구니는 최대 몇 개? :: 6개 (사과 2개, 귤 3개씩) // At most how many equal baskets from 12 apples and 18 oranges? :: 6 (2 apples and 3 oranges each)
& 두 수의 곱이 96, 최대공약수가 4이면 최소공배수는? :: 96 ÷ 4 = 24 // Product 96 and GCD 4. LCM? :: 96 ÷ 4 = 24
* 최대공약수 = 겹치는 것만(작은 지수), 최소공배수 = 있는 것 모두(큰 지수). // GCD = the overlap (smaller exponents). LCM = everything (larger exponents).`;

  W.g1u2 = `
# 정수와 유리수
~ 겨울의 오타와는 영하 20도, 여름은 영상 30도예요. 지하 2층 주차장, 지상 5층 집, 통장의 빚과 저금. 세상에는 0을 가운데 두고 반대쪽으로 뻗는 것이 정말 많아요. // Ottawa can be 20 degrees below zero in winter and 30 above in summer. Parking on basement level 2, an apartment on floor 5, debt and savings: many things stretch both ways from zero.
~ 그래서 0보다 작은 수가 필요해요. 바로 음수예요. // So we need numbers below zero: negative numbers.
= 부호로 방향 나타내기 // A sign shows the direction
+ 0을 기준으로 한쪽을 +, 반대쪽을 − 로 정해요. +3은 "양의 3", −3은 "음의 3"이라고 읽어요. 양의 부호 +는 보통 생략해요. // Choose one side of 0 as + and the other as −. Read +3 as “positive 3” and −3 as “negative 3”. The + is usually left out.
% + 로 쓰는 것 ; − 로 쓰는 것 / 영상 30도 ; 영하 20도 / 해발 100 m ; 해저 100 m / 이익 5000원 ; 손해 5000원 / 3일 뒤 ; 3일 전 // written with + ; written with − / 30° above zero ; 20° below zero / 100 m above sea level ; 100 m below / profit $50 ; loss $50 / 3 days later ; 3 days ago
= 수의 가족 나무 // The family of numbers
+ 정수는 양의 정수(자연수), 0, 음의 정수를 모두 모은 거예요. // The integers are the positive integers, 0 and the negative integers.
+ 유리수는 {정수|0이 아닌 정수} 꼴의 분수로 쓸 수 있는 수예요. 3도 {3|1}, 0도 {0|1}, −0.5도 −{1|2} 로 쓸 수 있으니 모두 유리수예요. // A rational number can be written as {integer|non-zero integer}. 3 is {3|1}, 0 is {0|1} and −0.5 is −{1|2}, so all of them are rational.
% 수 ; 자연수 ; 정수 ; 유리수 / 4 ; ○ ; ○ ; ○ / 0 ; × ; ○ ; ○ / −7 ; × ; ○ ; ○ / {2|3} ; × ; × ; ○ / −1.5 ; × ; × ; ○ // number ; natural ; integer ; rational / 4 ; ○ ; ○ ; ○ / 0 ; × ; ○ ; ○ / −7 ; × ; ○ ; ○ / {2|3} ; × ; × ; ○ / −1.5 ; × ; × ; ○
+ 모양에 속지 마세요. −{8|2} 는 분수처럼 생겼지만 약분하면 −4라서 정수예요. // Do not be fooled by looks. −{8|2} looks like a fraction but reduces to −4, an integer.
= 수직선에 자리 잡기 // A place on the number line
@ nl; -4; 4; 1; c-2.5; c0; c3; t-2.5:−2.5 :: 0의 왼쪽은 음수, 오른쪽은 양수 // Negatives lie left of 0, positives right
+ 모든 유리수는 수직선 위에 자기 자리가 하나씩 있어요. −2.5는 0에서 왼쪽으로 2칸 반 간 곳이에요. // Every rational number has its own spot. −2.5 is two and a half steps left of 0.
? −3, 0, {1|2}, 4, −1.5, −{6|3} 가운데 정수를 모두 고르세요. // Pick every integer from −3, 0, {1|2}, 4, −1.5, −{6|3}.
> −{6|3} = −2 :: 분수 꼴은 먼저 약분해 본다 // Reduce fractions first
> {1|2},  −1.5 → 정수 아님 || {1|2},  −1.5 → not integers :: 약분해도 딱 떨어지지 않는다 // They never become whole
> −3, 0, 4, −{6|3}
? 다음을 부호를 써서 나타내세요: 2층 아래로, 500원 손해, 출발 10분 뒤 // Write with signs: 2 floors down, a $5 loss, 10 minutes after the start
> −2층 || −2 floors :: 위를 +로 하면 아래는 − // Up is +, so down is −
> −500원 || −$5 :: 이익이 +이면 손해는 − // Profit is +, so a loss is −
> +10분 || +10 min :: 뒤를 +로 하면 전은 − // Later is +, so earlier is −
? −2와 {7|3} 사이에 있는 정수는 모두 몇 개일까요? // How many integers lie between −2 and {7|3}?
@ nl; -3; 4; 1; o-2; o2.33; s-2,2.33
> {7|3} = 2.33… :: 소수로 고쳐 자리를 찾는다 // Turn it into a decimal to place it
> −1, 0, 1, 2 :: "사이"이므로 −2는 빼고 센다 // “Between” leaves out −2
> 4개 || 4 integers
! 0은 양수이다 :: 0은 양수도 음수도 아니다. 하지만 정수이고 유리수이다 // 0 is positive :: 0 is neither positive nor negative, but it is an integer and rational
! 유리수는 분수이므로 5는 유리수가 아니다 :: 5 = {5|1} 이므로 유리수이다 // Rational means fraction, so 5 is not rational :: 5 = {5|1}, so it is rational
! 양수가 아니면 음수이다 :: 0도 있다. "양수가 아닌 수"는 0과 음수이다 // Not positive means negative :: There is also 0. “Not positive” means 0 or negative
& 가장 큰 음의 정수는? :: −1 // Largest negative integer? :: −1
& 자연수가 아닌 정수는? :: 0과 음의 정수 // Which integers are not natural numbers? :: 0 and the negative integers
& −{9|3} 은 정수일까요? :: 네, −3 이에요 // Is −{9|3} an integer? :: Yes, it is −3
* 정수는 모두 유리수. 0은 부호가 없는 기준점. // Every integer is rational. 0 is the signless starting point.
# 절댓값과 크기 비교
~ 학교에서 동쪽으로 3 km에 사는 민지와 서쪽으로 3 km에 사는 준호. 누가 더 멀리 살까요? 방향은 반대지만 거리는 똑같아요! // Minji lives 3 km east of school and Junho 3 km west. Who lives farther away? The directions are opposite, but the distances are equal!
~ 방향은 잊고 거리만 재는 자가 절댓값이에요. // Absolute value is a ruler that forgets direction and measures only distance.
= 절댓값은 0까지의 거리 // Distance from 0
@ nl; -4; 4; 1; c-3; c3; s-3,3 :: −3도 3도 0에서 3칸 // −3 and 3 are both 3 steps from 0
$ ∣−3∣ = 3,  ∣3∣ = 3,  ∣0∣ = 0
+ 거리는 음수가 될 수 없으니 절댓값은 항상 0 이상이에요. 절댓값이 0인 수는 0 하나뿐이에요. // A distance is never negative, so an absolute value is 0 or more. Only 0 has absolute value 0.
+ 절댓값이 3인 수는 3과 −3, 두 개예요. 0에서 3칸 떨어진 곳이 양쪽에 있으니까요. // Two numbers have absolute value 3: 3 and −3, one on each side.
= 크기 비교하는 법 // Comparing numbers
+ 수직선에서는 오른쪽에 있을수록 큰 수예요. 이 한 가지만 기억하면 돼요. // On the number line, farther right means larger. That is the only rule you need.
- 부호가 다르면: 음수 < 0 < 양수 // Different signs: negative < 0 < positive
- 둘 다 양수면: 절댓값이 큰 쪽이 크다 // Both positive: larger absolute value is larger
- 둘 다 음수면: 절댓값이 큰 쪽이 작다 // Both negative: larger absolute value is smaller
+ 왜 음수는 거꾸로일까요? 영하 20도가 영하 5도보다 더 춥지요? 숫자는 20이 크지만 온도는 더 낮아요. 0에서 왼쪽으로 멀리 갈수록 작아지기 때문이에요. // Why are negatives reversed? −20 degrees is colder than −5. The numeral 20 is bigger, but going farther left of 0 means getting smaller.
= 부등호 읽기 // Reading inequality signs
% 말 ; 식 / x는 3보다 크다 (초과) ; x > 3 / x는 3보다 작다 (미만) ; x < 3 / x는 3보다 크거나 같다 (이상, 작지 않다) ; x ≥ 3 / x는 3보다 작거나 같다 (이하, 크지 않다) ; x ≤ 3 // words ; symbols / x is greater than 3 ; x > 3 / x is less than 3 ; x < 3 / x is at least 3 (not less than 3) ; x ≥ 3 / x is at most 3 (not more than 3) ; x ≤ 3
? −{3|4} 과 −{2|3} 의 크기를 비교하세요. // Compare −{3|4} and −{2|3}.
> {3|4} = {9|12},  {2|3} = {8|12} :: 분모를 12로 같게 한다 // Use the common denominator 12
> {9|12} > {8|12} :: 절댓값은 {3|4} 이 더 크다 // {3|4} has the larger absolute value
> −{3|4} < −{2|3} :: 음수끼리는 절댓값이 큰 쪽이 작다 // Among negatives the larger absolute value is smaller
? 절댓값이 {5|2} 보다 작은 정수를 모두 구하세요. // Find every integer with absolute value less than {5|2}.
@ nl; -4; 4; 1; o-2.5; o2.5; s-2.5,2.5
> {5|2} = 2.5
> 0에서 거리가 2.5보다 가까운 곳 || closer than 2.5 to 0 :: −2.5와 2.5 사이 // Between −2.5 and 2.5
> −2, −1, 0, 1, 2 :: 0도 잊지 않는다 // Do not forget 0
? 절댓값이 같고 부호가 다른 두 수의 거리가 14입니다. 두 수는? // Two numbers have equal absolute values, opposite signs, and are 14 apart. Find them.
> 0에서 양쪽으로 똑같이 떨어져 있다 || equally far on both sides of 0 :: 절댓값이 같기 때문이다 // Because the absolute values match
> 14 ÷ 2 = 7 :: 전체 거리의 반이 0까지의 거리 // Half the gap is the distance to 0
> 7,  −7
? −4, {7|2}, 0, −{9|2}, 3 을 작은 수부터 차례로 쓰세요. // Put −4, {7|2}, 0, −{9|2}, 3 in increasing order.
> {7|2} = 3.5,  −{9|2} = −4.5 :: 소수로 고치면 견주기 쉽다 // Decimals make comparing easy
> −4.5 < −4 < 0 :: 음수 중에서는 −4.5가 더 왼쪽 // Among the negatives −4.5 is farther left
> 0 < 3 < 3.5
> −{9|2} < −4 < 0 < 3 < {7|2}
! ∣x∣ = 5 이면 x = 5 :: x = 5 또는 x = −5 // ∣x∣ = 5 means x = 5 :: x = 5 or x = −5
! −10은 10이 있으니 −2보다 크다 :: −10이 더 왼쪽이므로 −10 < −2 // −10 is bigger than −2 because 10 is bigger :: −10 is farther left, so −10 < −2
& ∣−8∣ + ∣3∣ 은? :: 8 + 3 = 11 // ∣−8∣ + ∣3∣? :: 8 + 3 = 11
& 절댓값이 가장 작은 정수는? :: 0 // Integer with the smallest absolute value? :: 0
& "x는 −1보다 작지 않다"를 식으로 쓰면? :: x ≥ −1 // Write “x is not less than −1”. :: x ≥ −1
* 절댓값은 0까지의 거리. 수직선에서 오른쪽이 더 크다. // Absolute value is distance from 0. Right on the number line is larger.
# 덧셈과 뺄셈
~ 용돈 5000원을 받고(+5000) 친구에게 빌린 3000원을 갚으면(−3000) 2000원이 남아요. 우리는 이미 양수와 음수의 덧셈을 매일 하고 있었던 거예요! // Get $50 (+50), pay back $30 you owed (−30), and $20 is left. You already add positives and negatives every day!
= 수직선 위의 산책 // A walk on the number line
+ 덧셈은 걷기예요. +를 더하면 오른쪽으로, −를 더하면 왼쪽으로 걸어요. // Adding is walking. Adding a positive goes right; adding a negative goes left.
@ nl; -4; 4; 1; c-3; s-3,2; c2; t-3:처음//start; t2:끝//end :: (−3) + (+5) = 2 : −3에서 오른쪽으로 5칸 // (−3) + (+5) = 2: five steps right from −3
= 부호에 따라 두 경우 // Two cases
% 경우 ; 하는 일 ; 예 / 부호가 같다 ; 절댓값을 더하고 그 부호를 붙인다 ; (−3) + (−4) = −7 / 부호가 다르다 ; 절댓값의 차에 큰 쪽 부호를 붙인다 ; (−7) + (+4) = −3 // case ; what to do ; example / same signs ; add the absolute values, keep the sign ; (−3) + (−4) = −7 / different signs ; subtract, take the sign of the larger ; (−7) + (+4) = −3
+ 부호가 다를 때는 줄다리기를 떠올려요. −팀 7명과 +팀 4명이 당기면 4명씩 힘이 맞서 사라지고, −팀이 3명만큼 이겨요. // For different signs think of tug of war: 7 on team − and 4 on team +. Four from each cancel and team − wins by 3.
= 뺄셈은 부호를 바꿔 더하기 // Subtracting means adding the opposite
$ a − (+b) = a + (−b),  a − (−b) = a + (+b)
+ 왜 음수를 빼면 더하기가 될까요? 규칙을 이어 가 보면 보여요. 빼는 수가 1씩 작아질 때마다 답은 1씩 커져요. // Why does subtracting a negative add? Follow the pattern: each time the number taken away drops by 1, the answer rises by 1.
@ tb; 4 − 2,4 − 1,4 − 0,4 − (−1),4 − (−2)/2,3,4,5,6 :: 한 칸 갈 때마다 1씩 커진다 // Up by 1 at each step
+ 생활에서도 그래요. 빚 6000원(−6000)을 누가 없애 주면(−) 나는 6000원만큼 부자가 되는 셈이에요. // Real life agrees: if someone cancels (−) your $60 debt (−60), you are $60 richer.
= 여러 수를 더할 때 // Adding many numbers
- 뺄셈을 모두 덧셈으로 고쳐요. // Turn every subtraction into an addition.
- 양수끼리, 음수끼리 모아요. // Collect the positives and the negatives.
- 각각 더한 뒤 마지막에 한 번만 겨뤄요. // Add each group, then combine once at the end.
? (−8) + (+3) 과 (−8) + (−3) 을 계산하세요. // Work out (−8) + (+3) and (−8) + (−3).
> 8 - 3 = 5 :: 부호가 다르므로 절댓값의 차 // Different signs: take the difference
> (−8) + (+3) = −5 :: 절댓값이 큰 −8의 부호를 따른다 // The sign follows −8
> 8 + 3 = 11 :: 부호가 같으므로 절댓값의 합 // Same signs: take the sum
> (−8) + (−3) = −11
? (−4) − (−9) + (−2) 를 계산하세요. // Work out (−4) − (−9) + (−2).
> (−4) + (+9) + (−2) :: 뺄셈만 부호를 바꿔 덧셈으로 고친다 // Change only the subtraction
> (+9) + (−6) :: 음수끼리 모은다: (−4) + (−2) = −6 // Collect negatives: (−4) + (−2) = −6
> 3 :: 9와 6의 차는 3, 부호는 + // Difference 3, sign +
? {1|2} − {2|3} + {3|4} 을 계산하세요. // Work out {1|2} − {2|3} + {3|4}.
> {6|12} − {8|12} + {9|12} :: 분모의 최소공배수 12로 통분한다 // The LCM of the denominators is 12
> {6|12} + {9|12} − {8|12} = {15|12} − {8|12} :: 양수끼리 먼저 모은다 // Collect the positives first
> {7|12}
? 어떤 수에서 −5를 빼야 할 것을 더했더니 −2가 되었습니다. 바르게 계산한 값은? // Instead of subtracting −5, someone added it and got −2. What is the correct answer?
> □ + (−5) = −2 :: 잘못한 계산을 그대로 식으로 쓴다 // Write the wrong calculation as it happened
> □ = −2 + 5 = 3 :: 거꾸로 되돌려 어떤 수를 찾는다 // Undo it to find the number
> 3 − (−5) = 3 + 5 = 8 :: 이제 바르게 계산한다 // Now calculate correctly
^ 원래 수는 3. 답을 3이라고 쓰고 끝내지 않도록 조심! // The number was 3, but do not stop there: the question wants 8.
! −5 − 3 = −2 :: −5에서 왼쪽으로 3칸 더 가므로 −8 // −5 − 3 = −2 :: Go 3 more to the left: −8
! 2 − (−6) = −4 :: 음수를 빼면 더해진다. 2 + 6 = 8 // 2 − (−6) = −4 :: Subtracting a negative adds. 2 + 6 = 8
& (−9) + 9 는? :: 0 // (−9) + 9? :: 0
& −6 − (−6) 은? :: 0 // −6 − (−6)? :: 0
& 기온이 −7도에서 3도로 올랐다면 몇 도 올랐을까요? :: 3 − (−7) = 10도 // From −7 to 3 degrees: how much warmer? :: 3 − (−7) = 10 degrees
* 뺄셈은 부호를 바꿔 더하기로. 부호가 다르면 줄다리기. // Turn subtraction into adding the opposite. Different signs play tug of war.
# 곱셈과 나눗셈
~ 하루에 2 cm씩 줄어드는 양초가 있어요. 3일 뒤에는 지금보다 6 cm 짧아요. 그럼 3일 전에는 어땠을까요? 지금보다 6 cm 길었겠지요! // A candle gets 2 cm shorter each day. In 3 days it will be 6 cm shorter. And 3 days ago? It was 6 cm longer!
~ "줄어듦(−2)"과 "3일 전(−3)"이 만나 "더 길다(+6)"가 되었어요. 음수 곱하기 음수가 양수인 까닭이 여기 숨어 있어요. // “Getting shorter (−2)” met “3 days ago (−3)” and became “longer (+6)”. That is why negative times negative is positive.
= 부호 규칙 // The sign rule
% 식 ; 양초 이야기 ; 답 / (−2) × (+3) ; 3일 뒤 ; −6 / (−2) × 0 ; 지금 ; 0 / (−2) × (−3) ; 3일 전 ; +6 // calculation ; candle story ; answer / (−2) × (+3) ; in 3 days ; −6 / (−2) × 0 ; now ; 0 / (−2) × (−3) ; 3 days ago ; +6
+ 부호가 같은 두 수의 곱은 +, 다른 두 수의 곱은 − 예요. 숫자 부분은 절댓값끼리 곱해요. // Same signs give +, different signs give −. For the size, multiply the absolute values.
+ 여러 개를 곱할 때는 음수의 개수만 세면 돼요. 음수 둘이 만나면 +가 되어 사라지니까, 짝수 개면 +, 홀수 개면 − 예요. // For many factors just count the negatives. Each pair cancels, so an even count gives + and an odd count gives −.
= 거듭제곱에서 괄호를 조심해요 // Mind the brackets in powers
% 식 ; 뜻 ; 값 / (−3)^2 ; (−3) × (−3) ; 9 / −3^2 ; −(3 × 3) ; −9 / (−3)^3 ; (−3) × (−3) × (−3) ; −27 // expression ; meaning ; value / (−3)^2 ; (−3) × (−3) ; 9 / −3^2 ; −(3 × 3) ; −9 / (−3)^3 ; (−3) × (−3) × (−3) ; −27
+ 지수는 바로 왼쪽에 있는 것만 데려가요. 괄호가 있으면 괄호 전체를, 없으면 숫자만 거듭제곱해요. // An exponent grabs only what is directly to its left: the whole bracket, or just the number.
= 나눗셈은 역수를 곱하기 // Dividing is multiplying by the reciprocal
+ 곱해서 1이 되는 두 수를 서로 역수라고 해요. {2|3} 의 역수는 {3|2}, −4의 역수는 −{1|4} 이에요. 부호는 그대로 두고 위아래만 뒤집어요. // Two numbers whose product is 1 are reciprocals. The reciprocal of {2|3} is {3|2}, and of −4 it is −{1|4}. Flip it, but keep the sign.
$ 6 ÷ (−{2|3}) = 6 × (−{3|2}) = −9
+ 0에는 역수가 없어요. 0에 무엇을 곱해도 1이 될 수 없으니까요. 그래서 0으로 나누는 것도 안 돼요. // 0 has no reciprocal, because nothing times 0 is 1. That is also why you cannot divide by 0.
? (−2) × (+5) × (−3) × (−1) 을 계산하세요. // Work out (−2) × (+5) × (−3) × (−1).
> 음수 3개 → − || 3 negatives → − :: −2, −3, −1. 홀수 개이므로 답은 음수 // −2, −3, −1: an odd count, so negative
> 2 × 5 × 3 × 1 = 30 :: 절댓값끼리 곱한다 // Multiply the absolute values
> −30
? {3|4} ÷ (−{9|8}) × (−2) 를 계산하세요. // Work out {3|4} ÷ (−{9|8}) × (−2).
> {3|4} × (−{8|9}) × (−2) :: 나눗셈만 역수의 곱셈으로 바꾼다 // Turn only the division into a multiplication
> 음수 2개 → + || 2 negatives → +
> {3|4} × {8|9} × 2 = {48|36} :: 분자끼리, 분모끼리 곱한다 // Multiply tops and bottoms
> {4|3} :: 12로 약분한다 // Divide top and bottom by 12
? (−1)^5 + (−1)^6 − (−2)^3 을 계산하세요. // Work out (−1)^5 + (−1)^6 − (−2)^3.
> (−1)^5 = −1 :: 음수를 홀수 번 곱하면 음수 // An odd number of negatives
> (−1)^6 = 1 :: 짝수 번 곱하면 양수 // An even number of negatives
> (−2)^3 = −8
> −1 + 1 − (−8) = 8 :: 음수를 빼면 더해진다 // Subtracting a negative adds
? 세 수 −4, {1|2}, −3 가운데 두 수를 골라 곱한 값 중 가장 큰 것과 가장 작은 것은? // Multiply two of −4, {1|2}, −3. What are the largest and smallest products?
> (−4) × (−3) = 12 :: 음수끼리 곱하면 양수이다 // Two negatives make a positive
> (−4) × {1|2} = −2,  (−3) × {1|2} = −{3|2}
> 가장 큰 값 12, 가장 작은 값 −2 || largest 12, smallest −2 :: −2 < −{3|2} // −2 < −{3|2}
! −2^4 = 16 :: 괄호가 없으면 2만 4번 곱한다. −16 // −2^4 = 16 :: Without brackets only the 2 is raised. −16
! −{2|3} 의 역수는 {3|2} :: 부호는 그대로. −{3|2} // The reciprocal of −{2|3} is {3|2} :: Keep the sign. −{3|2}
! 12 ÷ 2 × 3 = 12 ÷ 6 = 2 :: 왼쪽부터 차례로. 6 × 3 = 18 // 12 ÷ 2 × 3 = 12 ÷ 6 = 2 :: Go left to right. 6 × 3 = 18
& (−1)^100 은? :: 1 (짝수 번) // (−1)^100? :: 1 (even count)
& 0.5의 역수는? :: 0.5 = {1|2} 이므로 2 // Reciprocal of 0.5? :: 0.5 = {1|2}, so 2
& 세 수의 곱이 음수이면 음수는 몇 개일까요? :: 1개 또는 3개 // Three numbers have a negative product. How many are negative? :: 1 or 3
* 음수의 개수가 짝수면 +, 홀수면 −. 나눗셈은 뒤집어 곱하기. // Even number of negatives: +. Odd: −. To divide, flip and multiply.
# 계산 순서와 분배법칙
~ 양말을 신고 신발을 신는 것과 신발을 신고 양말을 신는 것. 순서가 바뀌면 큰일 나지요? 계산도 마찬가지예요. 2 + 3 × 4 를 앞에서부터 하면 20이지만, 바른 답은 14예요. // Socks then shoes, or shoes then socks? Order matters! It is the same in calculations. Going left to right 2 + 3 × 4 gives 20, but the right answer is 14.
= 모두가 지키는 순서 // The order everyone follows
- 괄호를 안쪽부터 풀어요. (소괄호 → 중괄호 → 대괄호) // Brackets first, from the inside out.
- 거듭제곱을 계산해요. (1 + 2)^2 은 괄호를 먼저 풀어 3^2 = 9 예요. // Then powers. For (1 + 2)^2 do the bracket first: 3^2 = 9.
- 곱셈과 나눗셈을 왼쪽부터 해요. // Then × and ÷, left to right.
- 덧셈과 뺄셈을 왼쪽부터 해요. // Then + and −, left to right.
+ 왜 곱셈이 덧셈보다 먼저일까요? 2 + 3 × 4 는 "낱개 2개와 4개들이 3봉지"예요. 봉지를 먼저 풀어 12개로 만든 뒤 낱개를 더해야 맞지요. // Why × before +? 2 + 3 × 4 means “2 loose candies and 3 bags of 4”. Open the bags first to get 12, then add the loose ones.
= 분배법칙 // The distributive law
$ a × (b + c) = a × b + a × c
+ 햄버거 세트 3개는 햄버거 3개와 콜라 3개예요. 3 × (햄버거 + 콜라) = 3 × 햄버거 + 3 × 콜라. 3이 모두에게 골고루 나누어지지요. // Three burger combos are 3 burgers and 3 drinks. 3 × (burger + drink) = 3 × burger + 3 × drink. The 3 is handed out to everyone.
@ bar; 60:6 × 10; 24:6 × 4 :: 6 × 14 를 6 × 10 과 6 × 4 로 나누어 계산하면 84 // 6 × 14 split into 6 × 10 and 6 × 4 makes 84
= 거꾸로도 써요 // It works backwards too
+ 37 × 6 + 37 × 4 처럼 똑같은 수가 곱해져 있으면 묶을 수 있어요. 37이 6개, 또 4개니까 모두 10개예요. // When the same number is multiplied twice, as in 37 × 6 + 37 × 4, collect it: six 37s and four more make ten 37s.
$ 37 × 6 + 37 × 4 = 37 × (6 + 4) = 370
? 7 − 2 × (−3)^2 ÷ 6 을 계산하세요. // Work out 7 − 2 × (−3)^2 ÷ 6.
> 7 − 2 × 9 ÷ 6 :: 거듭제곱부터: (−3)^2 = 9 // Powers first: (−3)^2 = 9
> 7 − 18 ÷ 6 :: 곱셈과 나눗셈은 왼쪽부터 // × and ÷ from the left
> 7 − 3
> 4
? 10 − [2 − (5 − (−1))] × 2 를 계산하세요. // Work out 10 − [2 − (5 − (−1))] × 2.
> 5 − (−1) = 6 :: 가장 안쪽 괄호부터 // Innermost bracket first
> 2 − 6 = −4 :: 그다음 바깥 괄호 // Then the next bracket out
> (−4) × 2 = −8 :: 곱셈이 뺄셈보다 먼저 // × comes before −
> 10 − (−8) = 18
? 25 × 98 을 분배법칙으로 쉽게 계산하세요. // Use the distributive law to work out 25 × 98.
@ bar; 95:25 × 100; 5:?
> 25 × (100 − 2) :: 98은 100보다 2 작다 // 98 is 2 less than 100
> 25 × 100 − 25 × 2 :: 25를 양쪽에 나누어 곱한다 // Hand the 25 to both parts
> 2500 − 50 = 2450
? a × b = 7, a × (b + c) = −5 일 때 a × c 를 구하세요. // If a × b = 7 and a × (b + c) = −5, find a × c.
> a × b + a × c = −5 :: 분배법칙으로 괄호를 푼다 // Open the bracket
> 7 + a × c = −5 :: a × b 자리에 7을 넣는다 // Put 7 in for a × b
> a × c = −5 − 7 = −12
^ a, b, c를 하나하나 몰라도 답이 나와요! // No need to know a, b and c themselves!
! 3 × (5 + 2) = 15 + 2 = 17 :: 3은 2에도 곱한다. 15 + 6 = 21 // 3 × (5 + 2) = 15 + 2 = 17 :: The 3 multiplies the 2 as well. 15 + 6 = 21
! 8 − 2 × 3 = 6 × 3 = 18 :: 곱셈 먼저. 8 − 6 = 2 // 8 − 2 × 3 = 6 × 3 = 18 :: × first. 8 − 6 = 2
& 6 + 12 ÷ 3 은? :: 6 + 4 = 10 // 6 + 12 ÷ 3? :: 6 + 4 = 10
& 1.7 × 13 − 1.7 × 3 은? :: 1.7 × 10 = 17 // 1.7 × 13 − 1.7 × 3? :: 1.7 × 10 = 17
& −(4 − 9) 는? :: −(−5) = 5 // −(4 − 9)? :: −(−5) = 5
* 괄호 → 거듭제곱 → ×÷ → +−. 괄호 앞의 수는 모두에게 나누어 준다. // Brackets → powers → ×÷ → +−. The number in front of a bracket goes to everyone inside.`;

  W.g1u3 = `
# 곱셈·나눗셈 기호 생략
~ 친구에게 "ㅇㅋ", "ㄱㅅ"이라고 줄여 쓰지요? 수학자들도 줄여 쓰기를 좋아해요. 3 × a × b 를 매번 쓰는 대신 3ab라고 써요. 서로 약속만 같으면 훨씬 빠르고 헷갈리지도 않아요. // You text “ok” and “thx” to save time. Mathematicians love short forms too: instead of 3 × a × b they write 3ab. If everyone agrees on the rules, it is quicker and clearer.
= 문자는 "아직 모르는 수"의 이름표 // A letter is a name tag for a number
+ 한 개에 500원인 사탕을 1개 사면 500 × 1, 2개면 500 × 2, 3개면 500 × 3 이에요. 몇 개인지 모를 때는 x개라고 하면 500 × x 하나로 모든 경우를 말할 수 있어요. // Candies cost 50 cents each. One costs 50 × 1, two cost 50 × 2, three cost 50 × 3. If the number is unknown, call it x, and 50 × x covers every case at once.
= 곱셈 기호를 빼는 약속 // Rules for dropping ×
% 약속 ; 원래 ; 줄여 쓰면 / 수는 문자 앞에 ; a × 3 ; 3a / 문자는 알파벳 순서로 ; c × a × b ; abc / 같은 문자는 거듭제곱으로 ; a × a × b ; a^2b / 1은 생략 ; 1 × a,  (−1) × a ; a,  −a / 괄호 앞에도 생략 ; (a + b) × 5 ; 5(a + b) // rule ; long form ; short form / number before letters ; a × 3 ; 3a / letters in alphabetical order ; c × a × b ; abc / equal letters become powers ; a × a × b ; a^2b / leave out 1 ; 1 × a,  (−1) × a ; a,  −a / the same with brackets ; (a + b) × 5 ; 5(a + b)
+ 단, 0.1 × a 는 0.1a예요. 0.a라고 쓰면 안 돼요. 0.1의 1은 생략하는 1이 아니라 숫자의 일부니까요. // But 0.1 × a is 0.1a, never 0.a. The 1 in 0.1 is part of the number.
+ 숫자끼리의 곱셈 기호는 뺄 수 없어요. 3 × 5 를 35라고 쓰면 삼십오가 되어 버려요! // You cannot drop × between two numbers. 3 × 5 written as 35 would be thirty-five!
= 나눗셈은 분수로 // Division becomes a fraction
$ a ÷ 5 = a × {1|5} = {a|5}
+ ÷ 바로 뒤에 있는 것 하나만 분모로 내려가요. a ÷ b × c 는 {ac|b} 이고, a ÷ (b × c) 라야 {a|bc} 예요. // Only the one thing right after ÷ goes to the bottom. a ÷ b × c is {ac|b}, while a ÷ (b × c) is {a|bc}.
- ÷ 를 "역수를 곱하기"로 고쳐요. // Change each ÷ into “times the reciprocal”.
- 부호, 숫자, 문자의 차례로 정리해요. // Tidy up: sign, number, letters.
- 분모에 갈 것과 분자에 갈 것을 나누어 써요. // Put things on the top or bottom where they belong.
? b × (−3) × a × a 를 기호 없이 쓰세요. // Write b × (−3) × a × a without signs.
> −3 × a × a × b :: 수를 맨 앞으로, 문자는 알파벳 순서로 // Number first, letters in order
> −3a^2b :: a가 두 번이므로 a^2 // Two a’s make a^2
? x ÷ y × 4 와 x ÷ (y × 4) 를 기호 없이 쓰세요. // Write x ÷ y × 4 and x ÷ (y × 4) without signs.
> x × {1|y} × 4 = {4x|y} :: y만 분모로 간다. 4는 곱해지므로 분자 // Only y goes down; the 4 multiplies, so it stays on top
> x × {1|4y} = {x|4y} :: 괄호 전체가 분모로 간다 // The whole bracket goes down
^ x = 8, y = 2 를 넣어 보면 16과 1. 전혀 다른 식이에요. // Try x = 8, y = 2: you get 16 and 1. Completely different!
? a = −2 일 때 a^2 − 3a 의 값을 구하세요. // Find a^2 − 3a when a = −2.
> (−2)^2 − 3 × (−2) :: 숨어 있던 ×를 되살리고, 음수는 괄호를 씌워 넣는다 // Bring back the hidden × and put the negative in brackets
> 4 − (−6) :: (−2)^2 = 4,  3 × (−2) = −6
> 4 + 6 = 10
? (a + b) ÷ 2 − c × (−1) 을 기호 없이 쓰세요. // Write (a + b) ÷ 2 − c × (−1) without signs.
> {a + b|2} − (−c) :: 괄호는 통째로 분자가 되고, c × (−1) = −c // The bracket becomes the top, and c × (−1) = −c
> {a + b|2} + c :: 음수를 빼면 더해진다 // Subtracting a negative adds
! a × 0.1 = 0.a :: 0.1a // a × 0.1 = 0.a :: 0.1a
! a + a + a = a^3 :: 더하면 3a, 곱하면 a^3 // a + a + a = a^3 :: Adding gives 3a; multiplying gives a^3
! 2 ÷ a ÷ b = {2b|a} :: a와 b로 모두 나눈다. {2|ab} // 2 ÷ a ÷ b = {2b|a} :: Divide by both. {2|ab}
& y × x × x 는? :: x^2y // y × x × x? :: x^2y
& 5a에 a = 4를 넣으면 54일까요? :: 아니요. 5 × 4 = 20 // Put a = 4 into 5a. Is it 54? :: No, 5 × 4 = 20
& −a는 언제나 음수일까요? :: 아니요. a = −3 이면 −a = 3 // Is −a always negative? :: No. If a = −3, then −a = 3
* 수 → 문자(알파벳 순) → 거듭제곱. ÷는 분수로. // Number → letters in order → powers. ÷ becomes a fraction.
# 상황을 식으로
~ 외계인에게 "사탕 3개 값에 봉투 값 100원을 더하면 얼마?"를 설명하려면 말이 길어져요. 하지만 3a + 100 이라고 쓰면 끝! 식은 온 우주에서 통하는 가장 짧은 문장이에요. // Explaining “three candies plus a 10-cent bag” to an alien takes many words. But 3a + 10 says it all. An expression is the shortest sentence in the universe.
= 말을 식으로 옮기는 세 걸음 // Three steps from words to symbols
- 구하는 것을 말로 된 식으로 먼저 써요. 예: (거스름돈) = (낸 돈) − (물건값) // Write it in words first: change = money paid − price.
- 아는 수와 문자를 그 자리에 넣어요. // Put the numbers and letters in their places.
- 기호를 생략하고 단위를 붙여요. // Drop the signs and add the unit.
+ 막히면 문자 대신 쉬운 수를 넣어 보세요. "한 개에 a원인 빵 3개"가 어려우면 "한 개에 1000원인 빵 3개"는 1000 × 3. 그러니까 a × 3 이에요. // Stuck? Try an easy number first. Three buns at $2 each is 2 × 3, so three buns at a dollars each is a × 3.
= 자주 나오는 관계 // Relations you will meet again and again
% 상황 ; 식 / 거리, 속력, 시간 ; (거리) = (속력) × (시간) / x의 a% ; {a|100}x / x원의 20% 할인 ; x − 0.2x = 0.8x / 십의 자리 a, 일의 자리 b인 수 ; 10a + b / 소금의 양 ; {농도|100} × (소금물의 양) // situation ; expression / distance, speed, time ; distance = speed × time / a% of x ; {a|100}x / 20% off a price x ; x − 0.2x = 0.8x / tens digit a, ones digit b ; 10a + b / amount of salt ; {percent|100} × (amount of solution)
+ 십의 자리가 a, 일의 자리가 b인 수를 ab라고 쓰면 안 돼요. ab는 a × b라는 뜻이니까요. 37은 10이 3개, 1이 7개라서 10 × 3 + 7 이에요. // Do not write ab for a two-digit number: ab means a × b. The number 37 is three tens and seven ones: 10 × 3 + 7.
= 단위 맞추기 // Matching units
+ 1시간은 60분, 1 km는 1000 m예요. 시속 60 km로 x분 가면 60 × x 가 아니라 60 × {x|60} = x km예요. 식을 쓰기 전에 단위부터 확인하세요. // An hour is 60 minutes. At 60 km/h for x minutes the distance is not 60 × x but 60 × {x|60} = x km. Check units before writing.
? 한 자루에 x원인 연필 5자루와 한 권에 y원인 공책 2권을 사고 10000원을 냈습니다. 거스름돈은? // You buy 5 pencils at x cents and 2 notebooks at y cents and pay 1000 cents. What is the change?
> 거스름돈 = 낸 돈 - 물건값 || change = paid - price :: 말로 된 식부터 // Words first
> 5x + 2y :: 연필값과 공책값을 더한다 // Pencils plus notebooks
> 10000 − (5x + 2y) (원) || 1000 − (5x + 2y) (cents) :: 물건값 전체를 빼므로 괄호를 씌운다 // Subtract the whole price, so use a bracket
? 정가가 a원인 신발을 30% 할인해서 샀습니다. 산 값은? // Shoes priced at a dollars are 30% off. What do you pay?
@ bar; 70:0.7a; 30:0.3a
> 30% → {30|100} = 0.3
> 0.3a :: 깎아 주는 돈 // The money taken off
> a − 0.3a = 0.7a :: 1개의 a에서 0.3개를 뺀다 // One a take away 0.3 of it
^ 30%를 깎으면 70%를 내는 거예요. a × 0.7. 같아요! // 30% off means paying 70%: a × 0.7. The same!
? 시속 x km로 2시간 걷고 나니 목적지까지 3 km가 남았습니다. 전체 거리는? // You walk at x km/h for 2 hours and 3 km remain. What is the whole distance?
> 걸은 거리 = x × 2 = 2x (km) || walked = x × 2 = 2x (km) :: 거리 = 속력 × 시간 // Distance = speed × time
> 2x + 3 (km) :: 남은 거리를 더한다. 단위가 모두 km인지 확인 // Add what is left; both are in km
? 농도 8%인 소금물 x g과 5%인 소금물 y g을 섞었습니다. 들어 있는 소금은 모두 몇 g일까요? // Mix x g of 8% salt water with y g of 5% salt water. How much salt is there?
> {8|100} × x = 0.08x :: 첫 번째 소금물 속의 소금 // Salt in the first
> {5|100} × y = 0.05y :: 두 번째 소금물 속의 소금 // Salt in the second
> 0.08x + 0.05y (g) :: 섞어도 소금은 사라지지 않으므로 더한다 // Mixing loses no salt, so add
! x원의 10%는 x − 0.1 :: 비율은 곱한다. 0.1x // 10% of x is x − 0.1 :: A percent multiplies. 0.1x
! 십의 자리 a, 일의 자리 b이면 ab :: 10a + b // Tens digit a and ones digit b gives ab :: 10a + b
& 한 변이 a인 정사각형의 둘레는? :: 4a // Perimeter of a square with side a? :: 4a
& x분은 몇 시간일까요? :: {x|60} 시간 // How many hours is x minutes? :: {x|60} hours
& 지금 a살인 사람의 5년 전 나이는? :: a − 5 살 // Someone is a years old. How old 5 years ago? :: a − 5
* 말로 된 식 → 문자 넣기 → 단위 확인. // Words → letters → units.
# 항, 계수, 차수
~ 기차는 칸칸이 이어져 있어요. 식도 그래요. 3x − 5y + 2 는 3x 칸, −5y 칸, 2 칸이 이어진 기차예요. 칸의 이름을 알면 식 이야기를 훨씬 정확하게 할 수 있어요. // A train is a chain of cars, and so is an expression. 3x − 5y + 2 is a train with the cars 3x, −5y and 2. Naming the parts lets us talk about them precisely.
= 식의 부품 이름 // Names of the parts
@ ce; 3x,−5y,2 :: 3x − 5y + 2 = 3x + (−5y) + 2 : 항이 3개 // 3x − 5y + 2 = 3x + (−5y) + 2: three terms
% 이름 ; 뜻 ; 3x − 5y + 2 에서는 / 항 ; +로 이어진 덩어리 하나하나 ; 3x, −5y, 2 / 상수항 ; 문자가 없는 항 ; 2 / 계수 ; 문자 앞에 곱해진 수 ; x의 계수 3, y의 계수 −5 / 차수 ; 문자를 곱한 횟수 ; 3x는 1차 // name ; meaning ; in 3x − 5y + 2 / term ; each chunk joined by + ; 3x, −5y, 2 / constant term ; a term with no letter ; 2 / coefficient ; number multiplying the letter ; 3 for x, −5 for y / degree ; how many letters are multiplied ; 3x has degree 1
+ 항을 셀 때는 뺄셈을 덧셈으로 고쳐 생각해요. 그래서 앞의 −는 그 항의 것이에요. 5y가 아니라 −5y가 항이지요. // To count terms, read subtraction as adding a negative. The minus belongs to the term: it is −5y, not 5y.
+ 숨어 있는 1을 찾으세요. −x의 계수는 −1, {x|4} 의 계수는 {1|4} 이에요. // Look for hidden numbers. The coefficient in −x is −1, and in {x|4} it is {1|4}.
= 차수로 식의 이름 짓기 // Naming an expression by its degree
+ x는 1번, x^2 은 2번 곱했으니 차수가 1과 2예요. 식 전체의 차수는 가장 큰 항의 차수를 따라가요. 반에서 가장 키 큰 친구의 키가 "최고 키"인 것과 같아요. // x is one letter and x^2 is two, so the degrees are 1 and 2. The whole expression takes the largest degree among its terms, like the tallest person setting the record.
% 식 ; 차수 ; 이름 / 2x + 1 ; 1 ; 일차식 / x^2 − 3x + 4 ; 2 ; 이차식 / 7 ; 0 ; 상수 // expression ; degree ; name / 2x + 1 ; 1 ; linear / x^2 − 3x + 4 ; 2 ; quadratic / 7 ; 0 ; constant
+ {1|x} 처럼 문자가 분모에 있는 식은 다항식이 아니에요. 그래서 {3|x} + 1 은 일차식이 아니에요. // An expression with a letter in the bottom, like {1|x}, is not a polynomial. So {3|x} + 1 is not linear.
? −x^2 + {x|2} − 6 의 항, x^2 의 계수, x의 계수, 상수항, 차수를 말하세요. // For −x^2 + {x|2} − 6 give the terms, both coefficients, the constant term and the degree.
> 항: −x^2, {x|2}, −6 || terms: −x^2, {x|2}, −6 :: 부호까지 함께 읽는다 // Keep the sign with each term
> −x^2 = −1 × x^2 → −1
> {x|2} = {1|2} × x → {1|2}
> 상수항 −6, 차수 2 || constant −6, degree 2 :: 가장 큰 차수는 x^2 의 2 // The largest degree is 2, from x^2
? 다음 중 일차식을 모두 고르세요: 5 − 2x, x^2 + x, {4|x} + 1, {x − 3|2}, 0 × x + 7 // Which are linear: 5 − 2x, x^2 + x, {4|x} + 1, {x − 3|2}, 0 × x + 7?
> x^2 + x :: 차수가 2 // Degree 2
> {4|x} + 1 :: 문자가 분모에 있어 다항식이 아니다 // A letter in the bottom: not a polynomial
> 0 × x + 7 = 7 :: x가 사라져 상수가 된다 // The x disappears
> 5 − 2x,  {x − 3|2} :: {x − 3|2} = {1|2}x − {3|2} 이므로 일차식 // {x − 3|2} = {1|2}x − {3|2}, so it is linear
? (a − 2)x^2 + (b + 1)x + 5 가 x에 대한 일차식이고 x의 계수가 4입니다. a + b는? // (a − 2)x^2 + (b + 1)x + 5 is linear in x and the coefficient of x is 4. Find a + b.
> a − 2 = 0 → a = 2 :: 일차식이려면 x^2 항이 없어야 한다 // Linear means no x^2 term
> b + 1 = 4 → b = 3 :: x의 계수가 4 // The coefficient of x is 4
> a + b = 5
! 3x − 5 의 항은 3x와 5 :: 부호까지 항이다. 3x와 −5 // The terms of 3x − 5 are 3x and 5 :: The sign belongs: 3x and −5
! x의 계수는 0 (숫자가 없으니까) :: 1 × x 이므로 계수는 1 // x has coefficient 0 because no number is shown :: x is 1 × x, so it is 1
! 2x와 x^2 은 같은 차수 :: 2x는 1차, x^2 은 2차 // 2x and x^2 have the same degree :: 2x has degree 1, x^2 has degree 2
& 4 − x의 x의 계수는? :: −1 // Coefficient of x in 4 − x? :: −1
& 식 6 − 2x + x 를 정리하면 항은 몇 개? :: 6 − x 로 2개 // Tidy 6 − 2x + x. How many terms? :: 6 − x, two terms
& 상수 9의 차수는? :: 0 // Degree of the constant 9? :: 0
* 항은 부호까지, 계수는 숨은 1까지, 차수는 가장 큰 것. // Terms keep their sign, coefficients may hide a 1, the degree is the largest one.
# 동류항끼리 계산
~ 냉장고에 사과 5개와 우유 3팩이 있어요. 사과 2개를 먹고 우유 4팩을 더 사면? 사과 3개, 우유 7팩이지요. "사과우유 10개"라고 하는 사람은 없어요! // The fridge has 5 apples and 3 cartons of milk. You eat 2 apples and buy 4 more cartons: 3 apples and 7 cartons. Nobody says “10 applemilks”!
~ 식에서도 같은 종류끼리만 더할 수 있어요. 이 "같은 종류"가 동류항이에요. // In expressions too, only the same kind can be combined. The same kind is called like terms.
= 동류항이 뭘까? // What are like terms?
+ 문자도 같고, 그 문자의 차수도 같은 항이 동류항이에요. 상수항끼리도 동류항이고요. // Like terms have the same letters with the same powers. Constants are like terms with each other.
% 두 항 ; 동류항? ; 까닭 / 3x, −7x ; ○ ; 둘 다 x / 2x, 2y ; × ; 문자가 다르다 / x, x^2 ; × ; 차수가 다르다 / 4, −9 ; ○ ; 둘 다 상수항 // two terms ; like? ; why / 3x, −7x ; ○ ; both x / 2x, 2y ; × ; different letters / x, x^2 ; × ; different degrees / 4, −9 ; ○ ; both constants
@ bar; 3:3x; 2:2x :: x상자 3개와 2개를 이으면 5개: 3x + 2x = (3 + 2)x = 5x // Three boxes of x and two more make five: 3x + 2x = (3 + 2)x = 5x
= 괄호 풀기 // Opening brackets
+ 괄호 앞의 수는 분배법칙으로 안의 모든 항에 곱해요. 앞에 −만 있으면 −1을 곱하는 것과 같아서 모든 부호가 뒤집혀요. // Multiply every term inside by the number in front. A lone minus means times −1, so every sign flips.
$ −(2x − 5) = −2x + 5
- 괄호를 풀어요. 안의 모든 항에 곱했는지 확인! // Open the brackets. Did every term get multiplied?
- 동류항끼리 모아요. 앞의 부호도 데려가요. // Collect like terms, carrying their signs.
- 계수끼리 계산하고 문자는 그대로 써요. // Combine the coefficients and keep the letter.
= 분수 꼴의 식 // Expressions in fraction form
+ 분모를 통분한 뒤 분자를 괄호로 묶어요. 괄호를 빼먹으면 뒤 항의 부호가 틀리기 쉬워요. // Use a common denominator and put each top in brackets. Forget the brackets and a sign goes wrong.
? 7x − 4 − 3x + 9 를 간단히 하세요. // Simplify 7x − 4 − 3x + 9.
> (7x − 3x) + (−4 + 9) :: x항끼리, 상수항끼리 모은다. 부호도 함께 옮긴다 // Collect x terms and constants with their signs
> (7 − 3)x + 5 :: 계수끼리 계산한다 // Combine the coefficients
> 4x + 5
^ x = 1을 넣어 보면 처음 식은 7 − 4 − 3 + 9 = 9, 답도 4 + 5 = 9. 맞아요! // Try x = 1: the original gives 7 − 4 − 3 + 9 = 9, and so does 4 + 5. Correct!
? 3(2x − 1) − 2(x − 5) 를 간단히 하세요. // Simplify 3(2x − 1) − 2(x − 5).
> 3(2x − 1) = 6x − 3 :: 3을 2x와 −1에 모두 곱한다 // Multiply both 2x and −1 by 3
> −2(x − 5) = −2x + 10 :: −2 × (−5) = +10 에 주의 // Watch out: −2 × (−5) = +10
> 6x − 3 − 2x + 10
> 4x + 7 :: 6x − 2x = 4x,  −3 + 10 = 7
? {2x − 1|3} − {x − 3|2} 을 간단히 하세요. // Simplify {2x − 1|3} − {x − 3|2}.
> {2(2x − 1)|6} − {3(x − 3)|6} :: 분모 3과 2의 최소공배수 6으로 통분한다 // Use 6, the LCM of 3 and 2
> {2(2x − 1) − 3(x − 3)|6} :: 분자는 괄호를 그대로 둔 채 하나로 // Join the tops and keep the brackets
> {4x − 2 − 3x + 9|6} :: −3 × (−3) = +9
> {x + 7|6}
? A = 2x − 3, B = −x + 4 일 때 3A − (A − 2B) 를 x로 나타내세요. // If A = 2x − 3 and B = −x + 4, write 3A − (A − 2B) in terms of x.
> 3A − A + 2B = 2A + 2B :: 먼저 A, B로 간단히 한다 // Simplify in A and B first
> 2(2x − 3) + 2(−x + 4) :: 이제 넣는다. 괄호를 꼭 씌운다 // Now substitute, using brackets
> 4x − 6 − 2x + 8
> 2x + 2
! 3x + 2 = 5x :: 동류항이 아니라 더 간단히 할 수 없다 // 3x + 2 = 5x :: Not like terms; it cannot be simplified
! −(x − 3) = −x − 3 :: 뒤 항의 부호도 바뀐다. −x + 3 // −(x − 3) = −x − 3 :: The second sign flips too. −x + 3
! 5x − x = 5 :: x는 1x이므로 4x // 5x − x = 5 :: x is 1x, so it is 4x
& 2a + 3b − 2a 는? :: 3b // 2a + 3b − 2a? :: 3b
& −2(3 − x) 는? :: −6 + 2x // −2(3 − x)? :: −6 + 2x
& x^2 + x^2 은? :: 2x^2 (x^4 이 아니에요) // x^2 + x^2? :: 2x^2 (not x^4)
* 문자와 차수가 같은 것끼리만. 괄호 앞 −는 모든 부호를 바꾼다. // Only the same letter and power combine. A minus in front flips every sign.
# 바르게 계산한 식 구하기
~ 탐정은 범인이 남긴 발자국을 거꾸로 따라가요. 이 문제도 똑같아요. 틀린 계산이라는 발자국을 거꾸로 따라가면 원래 식이 나타나요! // A detective follows footprints backwards. Do the same here: follow the wrong calculation back and the original expression appears!
= 두 번에 나누어 풀기 // Solve it in two parts
- 어떤 식을 A로 놓아요. // Call the unknown expression A.
- 잘못한 계산을 그대로 식으로 써요. (고쳐 쓰면 안 돼요!) // Write down the wrong calculation exactly as it happened.
- 거꾸로 되돌려 A를 구해요. // Undo it to find A.
- A로 바른 계산을 다시 해요. // Now do the correct calculation with A.
= 되돌리는 법 // How to undo
% 잘못한 일 ; 식 ; 되돌리기 / B를 더했다 ; A + B = C ; A = C − B / B를 뺐다 ; A − B = C ; A = C + B / 3을 곱했다 ; 3A = C ; A = {C|3} / 3으로 나누었다 ; {A|3} = C ; A = 3C // what went wrong ; equation ; undo / B was added ; A + B = C ; A = C − B / B was subtracted ; A − B = C ; A = C + B / multiplied by 3 ; 3A = C ; A = {C|3} / divided by 3 ; {A|3} = C ; A = 3C
+ 지름길도 있어요. 빼야 할 B를 더했다면 바른 답은 틀린 답에서 B를 두 번 뺀 것이에요. 한 번은 잘못 더한 것을 되돌리고, 또 한 번은 진짜로 빼는 거지요. // A shortcut: if B was added instead of subtracted, subtract B twice from the wrong answer. Once to undo, once for real.
$ A − B = C − 2B
? 어떤 식에서 3x − 2를 빼야 할 것을 더했더니 5x + 1이 되었습니다. 바르게 계산한 식은? // 3x − 2 should have been subtracted from an expression, but it was added, giving 5x + 1. Find the correct answer.
> A + (3x − 2) = 5x + 1 :: 틀린 계산을 그대로 쓴다 // Write the wrong calculation as it was
> A = 5x + 1 − (3x − 2) = 2x + 3 :: 더한 것을 다시 뺀다. −(−2) = +2 // Take it away again; −(−2) = +2
> (2x + 3) − (3x − 2) :: 이제 바른 계산 // Now the correct one
> −x + 5
^ 지름길: 5x + 1 − 2(3x − 2) = 5x + 1 − 6x + 4 = −x + 5. 같아요! // Shortcut: 5x + 1 − 2(3x − 2) = 5x + 1 − 6x + 4 = −x + 5. Same!
? 어떤 식에 x − 4를 더해야 할 것을 뺐더니 −2x + 7이 되었습니다. 바르게 계산한 식은? // x − 4 should have been added but was subtracted, giving −2x + 7. Find the correct answer.
> A − (x − 4) = −2x + 7
> A = −2x + 7 + (x − 4) = −x + 3 :: 뺀 것을 다시 더한다 // Add back what was subtracted
> (−x + 3) + (x − 4) = −1 :: x항이 서로 지워진다 // The x terms cancel
? 어떤 일차식에 2를 곱해야 할 것을 2로 나누었더니 3x − 1이 되었습니다. 바르게 계산한 식은? // A linear expression should have been multiplied by 2 but was divided by 2, giving 3x − 1. Find the correct answer.
> {A|2} = 3x − 1
> A = 2(3x − 1) = 6x − 2 :: 2로 나눈 것을 되돌리려면 2를 곱한다 // Undo ÷ 2 with × 2
> 2A = 2(6x − 2) = 12x − 4 :: 바른 계산: 2를 곱한다 // The correct step: × 2
^ 나누기 2를 곱하기 2로 바꾸는 거라 틀린 답의 4배가 돼요. 4(3x − 1) = 12x − 4 // The right answer is 4 times the wrong one: 4(3x − 1) = 12x − 4
! A를 구하고 끝낸다 :: 문제는 대부분 "바르게 계산한 식"을 묻는다 // Stopping once A is found :: The question usually wants the corrected answer
! A = 5x + 1 − 3x − 2 :: 식을 뺄 때는 괄호. 5x + 1 − (3x − 2) // A = 5x + 1 − 3x − 2 :: Use a bracket when subtracting: 5x + 1 − (3x − 2)
& A + 2x = 7x 이면 A는? :: 5x // If A + 2x = 7x, what is A? :: 5x
& 어떤 수에서 6을 빼야 하는데 더해서 20이 되었다면 바른 답은? :: 어떤 수 14, 답 8 // 6 was added instead of subtracted, giving 20. Correct answer? :: The number is 14, the answer 8
& 지름길로 확인하면? :: 20 − 2 × 6 = 8 // Check with the shortcut. :: 20 − 2 × 6 = 8
* 틀린 계산을 그대로 쓰고 → 되돌려 A → 바르게 다시. // Write the mistake → undo it to get A → do it right.`;

  W.g1u4 = `
# 방정식과 항등식
~ "나는 어떤 수보다 3 커서 10이 돼." 이 말은 어떤 수가 7일 때만 맞아요. 그런데 "나는 나와 같아"라는 말은 누가 해도 맞지요. 앞의 것이 방정식, 뒤의 것이 항등식이에요. // “Add 3 to me and you get 10” is true only for 7. But “I equal myself” is true for everyone. The first is an equation, the second an identity.
= 등식, 방정식, 항등식 // Equality, equation, identity
+ 등호 =로 두 식이 같음을 나타낸 것이 등식이에요. 왼쪽을 좌변, 오른쪽을 우변, 둘을 합쳐 양변이라고 해요. // An equality joins two expressions with =. They are the left side and the right side.
% 이름 ; 뜻 ; 예 / 방정식 ; 어떤 값에서만 참 ; x + 3 = 10 (x = 7일 때만) / 항등식 ; 모든 값에서 참 ; 2(x + 1) = 2x + 2 / 거짓인 등식 ; 어떤 값에서도 거짓 ; x + 1 = x // name ; meaning ; example / equation ; true only for some values ; x + 3 = 10 (only x = 7) / identity ; true for every value ; 2(x + 1) = 2x + 2 / never true ; false for every value ; x + 1 = x
+ 방정식을 참이 되게 하는 값을 해 또는 근이라고 해요. 해를 모두 찾는 일이 "방정식을 푼다"예요. // A value that makes an equation true is a solution or root. Finding all of them is solving.
= 하나씩 넣어 보기 // Trying values
@ tb; x,0,1,2,3/2x + 1,1,3,5,7/x + 3,3,4,5,6 :: 2x + 1 = x + 3 은 x = 2 에서만 양쪽이 5로 같다 // 2x + 1 = x + 3 holds only at x = 2, where both are 5
= 항등식인지 알아보기 // Testing for an identity
- 좌변과 우변을 각각 끝까지 정리해요. // Simplify each side completely.
- 똑같은 식이 되면 항등식이에요. // If they become identical, it is an identity.
- 다르면 방정식이거나, 해가 없는 등식이에요. // If not, it is an equation or has no solution.
$ ax + b = cx + d 가 항등식 → a = c,  b = d // ax + b = cx + d is an identity → a = c,  b = d
+ 왜 계수끼리 같아야 할까요? x = 0을 넣으면 b = d가 나오고, 그다음 x = 1을 넣으면 a = c가 나와요. 모든 x에서 참이니 이 두 값에서도 반드시 참이거든요. // Why must the coefficients match? Put x = 0 and you get b = d; then x = 1 gives a = c. True for every x means true for these two.
? x = −1, 0, 1, 2 가운데 3x − 2 = x 의 해는? // Which of x = −1, 0, 1, 2 solves 3x − 2 = x?
@ tb; x,−1,0,1,2/3x − 2,−5,−2,?,4
> x = −1: −5와 −1 || x = −1: −5 and −1 :: 양변이 다르다 // The sides differ
> x = 0: −2와 0 || x = 0: −2 and 0
> x = 1: 1과 1 || x = 1: 1 and 1 :: 양변이 같다! // Equal!
> x = 1 :: x = 2이면 4와 2라서 거짓 // x = 2 gives 4 and 2, false
? 다음은 방정식일까요, 항등식일까요? 4x − (x − 6) = 3(x + 2) // Equation or identity? 4x − (x − 6) = 3(x + 2)
> 좌변 = 4x − x + 6 = 3x + 6 || left = 4x − x + 6 = 3x + 6 :: 괄호 앞 −로 부호가 바뀐다 // The minus flips the signs
> 우변 = 3x + 6 || right = 3x + 6
> 항등식 || an identity :: 양변이 똑같은 식 // Both sides are the same expression
? ax − 6 = 2(x + b) + 3x 가 모든 x에 대해 참일 때 a, b는? // ax − 6 = 2(x + b) + 3x is true for every x. Find a and b.
> 2(x + b) + 3x = 5x + 2b :: 우변을 정리한다 // Simplify the right side
> a = 5 :: x의 계수끼리 같다 // Match the coefficients of x
> −6 = 2b → b = −3 :: 상수항끼리 같다 // Match the constants
! 2x + 3 도 방정식이다 :: 등호가 없으면 그냥 식이다 // 2x + 3 is an equation :: Without = it is only an expression
! x = 3을 넣어 참이면 항등식 :: 모든 값에서 참이어야 항등식 // True at x = 3 means identity :: It must be true for every value
& 5 = 5 는 등식일까요? :: 네, 언제나 참인 등식이에요 // Is 5 = 5 an equality? :: Yes, always true
& x = 4는 2x − 3 = 5의 해일까요? :: 네, 8 − 3 = 5 // Does x = 4 solve 2x − 3 = 5? :: Yes, 8 − 3 = 5
& 0 × x = 0 의 해는? :: 모든 수 // Solutions of 0 × x = 0? :: Every number
* 어떤 값에서만 참이면 방정식, 언제나 참이면 항등식. // True for some values: equation. True for all: identity.
# 등식의 성질
~ 시소 양쪽에 똑같은 무게의 친구가 앉아 수평이에요. 한쪽에만 강아지를 태우면 기울지요. 하지만 양쪽에 똑같은 강아지를 한 마리씩 태우면? 여전히 수평이에요! // Two equally heavy friends balance a seesaw. Put a puppy on one side and it tips. Put identical puppies on both sides and it stays level!
= 네 가지 규칙 // Four rules
@ sc; x + 3; 8 :: x + 3 = 8 은 수평인 저울. 양쪽에서 3씩 덜어 내도 수평이다 // x + 3 = 8 is a level scale. Take 3 off both sides and it stays level
% 하는 일 ; a = b 이면 / 같은 수를 더한다 ; a + c = b + c / 같은 수를 뺀다 ; a − c = b − c / 같은 수를 곱한다 ; ac = bc / 0이 아닌 같은 수로 나눈다 ; {a|c} = {b|c} // do this ; if a = b then / add the same number ; a + c = b + c / subtract the same number ; a − c = b − c / multiply by the same number ; ac = bc / divide by the same non-zero number ; {a|c} = {b|c}
= 왜 0으로는 나눌 수 없을까? // Why not divide by 0?
+ 0 × 5 = 0 × 7 은 참이에요. 양쪽을 0으로 나눌 수 있다면 5 = 7이 되어 버려요! 그래서 0으로 나누는 것은 금지예요. // 0 × 5 = 0 × 7 is true. If you could divide by 0 it would say 5 = 7! That is why it is forbidden.
+ 거꾸로 ac = bc에서 a = b라고 말하려면 c가 0이 아니라는 것을 먼저 확인해야 해요. // So before going from ac = bc to a = b, check that c is not 0.
= x만 남기는 작전 // The plan: leave x alone
+ 방정식을 푸는 목표는 저울 한쪽에 x만 남기는 거예요. x에게 일어난 일을 거꾸로 되돌리면 돼요. 옷을 입은 순서의 반대로 벗는 것과 같아요. // Solving means leaving x alone on one side. Undo what was done to x, in reverse order, like taking clothes off.
- x에 더해진 수가 있으면 양쪽에서 빼요. // If something was added to x, subtract it from both sides.
- x에 곱해진 수가 있으면 양쪽을 나눠요. // If x was multiplied, divide both sides.
? x − 4 = 9 를 등식의 성질로 푸세요. // Solve x − 4 = 9 using the balance rules.
@ sc; x − 4; 9
> x − 4 + 4 = 9 + 4 :: 양쪽에 4를 더해 −4를 없앤다 // Add 4 to both sides to remove −4
> x = 13
^ 13 − 4 = 9. 처음 식에 넣으면 참이에요. // 13 − 4 = 9. It works.
? 3x + 5 = 20 을 등식의 성질로 푸세요. // Solve 3x + 5 = 20 using the balance rules.
> 3x + 5 − 5 = 20 − 5 :: 양쪽에서 5를 뺀다 // Subtract 5 from both sides
> 3x = 15
> {3x|3} = {15|3} :: 양쪽을 3으로 나눈다 // Divide both sides by 3
> x = 5
? −{x|4} + 2 = 5 를 푸세요. // Solve −{x|4} + 2 = 5.
> −{x|4} = 3 :: 양쪽에서 2를 뺀다 // Subtract 2 from both sides
> −{x|4} × (−4) = 3 × (−4) :: 양쪽에 −4를 곱하면 분모와 −가 한꺼번에 사라진다 // Multiplying by −4 removes the 4 and the minus together
> x = −12
? 2a = 3b 일 때 {a|3} = {b|2} 인 까닭을 말하세요. // Explain why 2a = 3b gives {a|3} = {b|2}.
> {2a|6} = {3b|6} :: 양쪽을 6으로 나눈다 // Divide both sides by 6
> {a|3} = {b|2} :: 약분한다 // Reduce
! 3x = 12 에서 x = 12 − 3 :: 곱해진 3은 빼지 말고 나눈다. x = 4 // 3x = 12 gives x = 12 − 3 :: The 3 multiplies, so divide. x = 4
! 왼쪽에만 5를 더했다 :: 양쪽에 똑같이 해야 저울이 수평이다 // Adding 5 on the left only :: Do the same to both sides
& a = b이면 a − b는? :: 0 // If a = b, what is a − b? :: 0
& {x|7} = 2이면? :: x = 14 // {x|7} = 2? :: x = 14
& ac = bc이면 늘 a = b일까요? :: 아니요. c = 0이면 모른다 // Does ac = bc always give a = b? :: No, not if c = 0
* 양쪽에 똑같이! 단, 0으로는 나누지 않는다. // Do the same to both sides, but never divide by 0.
# 이항
~ 국경을 넘을 때 여권에 도장을 찍듯, 등호라는 국경을 넘으면 부호가 바뀌어요. 하지만 마술은 아니에요. 사실은 양쪽에 똑같은 일을 한 결과랍니다. // Crossing a border gets your passport stamped. Crossing the = sign changes a term’s sign. It is not magic: it is just doing the same thing to both sides.
= 이항의 정체 // What really happens
$ x + 7 = 3 → x + 7 − 7 = 3 − 7 → x = 3 − 7
+ 가운데 식을 건너뛰고 보면 왼쪽의 +7이 오른쪽으로 가서 −7이 된 것처럼 보여요. 이 지름길이 이항이에요. // Skip the middle step and the +7 on the left seems to jump over and become −7. That shortcut is called transposing.
% 왼쪽에 있던 것 ; 넘어가면 / + 5 ; − 5 / − 5 ; + 5 / + 2x ; − 2x / − 2x ; + 2x // on one side ; after crossing / + 5 ; − 5 / − 5 ; + 5 / + 2x ; − 2x / − 2x ; + 2x
= 이항하는 것과 나누는 것 // Crossing or dividing?
+ 이항은 더해진 항에게만 쓸 수 있어요. 3x의 3은 곱해진 수라서 부호를 바꿔 넘기지 않고, 양쪽을 3으로 나눠요. // Only added terms can cross. The 3 in 3x is a multiplier, so do not move it with a sign change. Divide both sides by 3.
% 식 ; 할 일 ; 답 / x + 3 = 12 ; 3을 이항 ; x = 9 / 3x = 12 ; 3으로 나누기 ; x = 4 / x − 3 = 12 ; −3을 이항 ; x = 15 / {x|3} = 12 ; 3을 곱하기 ; x = 36 // equation ; action ; answer / x + 3 = 12 ; move the 3 ; x = 9 / 3x = 12 ; divide by 3 ; x = 4 / x − 3 = 12 ; move the −3 ; x = 15 / {x|3} = 12 ; multiply by 3 ; x = 36
= 일차방정식 // Linear equations
+ 모두 왼쪽으로 이항해 정리했을 때 ax + b = 0 (a는 0이 아님) 꼴이 되면 x에 대한 일차방정식이에요. 겉모습에 x^2 이 있어도 이항하면 사라질 수 있어요. // Move everything left. If it becomes ax + b = 0 with a not 0, it is a linear equation. Even an x^2 may vanish when you do this.
? 5x − 8 = 2x + 7 을 푸세요. // Solve 5x − 8 = 2x + 7.
> 5x − 2x = 7 + 8 :: 2x는 왼쪽으로, −8은 오른쪽으로 이항한다 // Move 2x left and −8 right
> 3x = 15 :: 양변을 정리한다 // Simplify both sides
> x = 5 :: 3은 곱해진 수이므로 나눈다 // 3 multiplies, so divide
^ 왼쪽 25 − 8 = 17, 오른쪽 10 + 7 = 17. 같아요! // Left 25 − 8 = 17, right 10 + 7 = 17. Equal!
? 4 − 3x = 10 을 푸세요. // Solve 4 − 3x = 10.
> −3x = 10 − 4 :: 4를 이항한다. −3x의 −는 그대로 남는다 // Move the 4; the minus on 3x stays
> −3x = 6
> x = −2 :: 양쪽을 −3으로 나눈다 // Divide both sides by −3
? x^2 + 3x = x^2 + ax + 5 가 x에 대한 일차방정식이 되지 않는 a는? // For which a is x^2 + 3x = x^2 + ax + 5 not a linear equation?
> x^2 + 3x − x^2 − ax − 5 = 0 :: 모두 왼쪽으로 이항한다 // Move everything left
> (3 − a)x − 5 = 0 :: x^2 이 사라졌다 // The x^2 terms cancel
> 3 − a = 0 → a = 3 :: x의 계수가 0이면 일차방정식이 아니다 // If the coefficient of x is 0 it is not linear
! 2x = 6 → x = 6 − 2 :: 곱해진 수는 나눈다. x = 3 // 2x = 6 → x = 6 − 2 :: Divide by a multiplier. x = 3
! x − 5 = 1 → x = 1 − 5 :: 넘어가면 부호가 바뀐다. x = 1 + 5 // x − 5 = 1 → x = 1 − 5 :: The sign changes. x = 1 + 5
! 5 = x + 2 에서 x의 부호를 바꾼다 :: 가만히 있는 항은 그대로. 5 − 2 = x // In 5 = x + 2, changing the sign of x :: Terms that stay keep their sign. 5 − 2 = x
& 7x = 6x − 1 의 해는? :: x = −1 // Solve 7x = 6x − 1. :: x = −1
& −x = 8 의 해는? :: x = −8 // Solve −x = 8. :: x = −8
& 3 = 9 − x 의 해는? :: x = 6 // Solve 3 = 9 − x. :: x = 6
* 더해진 항은 부호 바꿔 이항, 곱해진 수는 나누기. // Added terms cross and change sign. Multipliers are divided away.
# 푸는 순서
~ 라면을 끓일 때도 순서가 있지요. 물, 스프, 면! 복잡한 방정식도 순서대로만 하면 누구나 똑같이 맛있는 답을 얻어요. // Even instant noodles have steps. A messy equation has them too, and following them gives everyone the same answer.
= 방정식 요리법 // The recipe
- 분수나 소수가 있으면 정수로 고쳐요. 분모의 최소공배수나 10, 100을 양변의 모든 항에 곱해요. // Clear fractions or decimals: multiply every term by the LCM of the denominators, or by 10 or 100.
- 괄호를 풀어요. // Open the brackets.
- x항은 왼쪽, 상수항은 오른쪽으로 이항해요. // Move x terms left and constants right.
- ax = b 꼴로 정리하고 a로 나눠요. // Tidy to ax = b and divide by a.
- 답을 처음 식에 넣어 확인해요. // Put the answer into the original equation to check.
= 모든 항에 곱해요 // Multiply every single term
+ 저울을 6배로 키우려면 위에 있는 물건이 모두 6배가 되어야 해요. 분수 옆에 있는 정수를 빼놓고 곱하면 저울이 기울어요. // To make a scale 6 times heavier, everything on it must be 6 times heavier. Skip the whole number and the scale tips.
% 바른 계산 ; 틀린 계산 / {x|2} + 1 = 4 → x + 2 = 8 ; {x|2} + 1 = 4 → x + 1 = 8 // right ; wrong / {x|2} + 1 = 4 → x + 2 = 8 ; {x|2} + 1 = 4 → x + 1 = 8
= 해가 특별한 경우 // Special cases
+ x항이 모두 사라질 때가 있어요. 0 × x = 0 이면 무엇을 넣어도 참이라 해가 끝없이 많고, 0 × x = 5 이면 어떤 수를 넣어도 거짓이라 해가 없어요. // Sometimes x disappears. 0 × x = 0 is true for everything: endless solutions. 0 × x = 5 is never true: no solution.
? 2(3x − 1) = 4x + 8 을 푸세요. // Solve 2(3x − 1) = 4x + 8.
> 6x − 2 = 4x + 8 :: 괄호를 푼다 // Open the bracket
> 6x − 4x = 8 + 2 :: 이항한다 // Move terms across
> 2x = 10
> x = 5
^ 왼쪽 2 × 14 = 28, 오른쪽 20 + 8 = 28. // Left 2 × 14 = 28, right 20 + 8 = 28.
? {x − 1|2} − {x|3} = 2 를 푸세요. // Solve {x − 1|2} − {x|3} = 2.
> 3(x − 1) − 2x = 12 :: 6을 모든 항에 곱한다. 분자는 괄호로 묶고, 오른쪽 2에도 곱한다 // Multiply every term by 6, bracket the top, and do not forget the 2
> 3x − 3 − 2x = 12
> x − 3 = 12
> x = 15
^ {14|2} − {15|3} = 7 − 5 = 2. 맞아요! // {14|2} − {15|3} = 7 − 5 = 2. Correct!
? 0.2x − 0.35 = 0.05x + 0.1 을 푸세요. // Solve 0.2x − 0.35 = 0.05x + 0.1.
> 20x − 35 = 5x + 10 :: 소수 둘째 자리까지 있으므로 100을 곱한다. 0.2는 20, 0.1은 10이 된다 // Two decimal places, so multiply by 100: 0.2 becomes 20 and 0.1 becomes 10
> 20x − 5x = 10 + 35
> 15x = 45
> x = 3
? x에 대한 두 방정식 3x − 5 = 4 와 2x + a = 11 의 해가 같을 때 a는? // 3x − 5 = 4 and 2x + a = 11 have the same solution. Find a.
> 3x = 9 → x = 3 :: 문자가 하나뿐인 쪽을 먼저 푼다 // Solve the one with a single letter first
> 2 × 3 + a = 11 :: 그 해를 다른 식에 넣는다 // Put it into the other
> a = 5
! 0.2x + 1 = 3 → 2x + 1 = 30 :: 1에도 10을 곱한다. 2x + 10 = 30 // 0.2x + 1 = 3 → 2x + 1 = 30 :: Multiply the 1 too. 2x + 10 = 30
! {x − 1|2} 에 6을 곱하면 3x − 1 :: 괄호를 씌운다. 3(x − 1) = 3x − 3 // 6 × {x − 1|2} = 3x − 1 :: Use a bracket: 3(x − 1) = 3x − 3
& {x|4} = {1|2} 의 해는? :: x = 2 // Solve {x|4} = {1|2}. :: x = 2
& 0.5x = 3 의 해는? :: x = 6 // Solve 0.5x = 3. :: x = 6
& x + 2 = x + 5 의 해는? :: 없다 // Solve x + 2 = x + 5. :: No solution
* 정수로 → 괄호 → 이항 → 나누기 → 확인. // Clear fractions → brackets → move → divide → check.
# 활용 문제의 식
~ 긴 문장제를 보면 한숨부터 나오나요? 사실 문장제는 방정식이 옷을 껴입은 것뿐이에요. 옷을 한 겹씩 벗기면 방금 풀던 쉬운 식이 나와요. // Do word problems make you sigh? They are just equations wearing coats. Take the coats off and an easy equation appears.
= 다섯 걸음 // Five steps
- 무엇을 구하는지 밑줄을 긋고 x로 놓아요. // Underline what is asked and call it x.
- 나머지 양을 모두 x로 나타내요. // Write every other quantity with x.
- "같은 것" 두 가지를 찾아 =로 이어요. // Find two things that are equal and join them with =.
- 방정식을 풀어요. // Solve.
- 답이 문제에 맞는지 확인하고 단위를 써요. // Check against the story and add the unit.
= 문제 종류별 열쇠 // A key for each kind
% 종류 ; 무엇이 같을까? ; 놓는 법 / 연속한 수 ; 합 ; x − 1, x, x + 1 / 나이 ; 몇 년 뒤의 나이 관계 ; 모두 똑같이 + x / 나누어 주기 ; 물건의 전체 개수 ; 사람 수를 x / 거리·속력 ; 시간의 합이나 거리 ; 거리를 x / 소금물 ; 소금의 양 ; 넣는 양을 x // kind ; what is equal? ; how to start / consecutive numbers ; the sum ; x − 1, x, x + 1 / ages ; the relation x years later ; everyone gets + x / sharing ; total number of things ; people = x / distance and speed ; total time or distance ; distance = x / salt water ; amount of salt ; amount added = x
+ 연속한 세 수는 가운데를 x로 놓으면 편해요. (x − 1) + x + (x + 1) = 3x로 상수가 싹 사라지거든요. // For three consecutive numbers call the middle one x: (x − 1) + x + (x + 1) = 3x and the constants vanish.
@ bar; 3:x − 1; 3.4:x; 3.8:x + 1 :: 합은 정확히 가운데 수의 3배 // The sum is exactly three times the middle one
? 연속한 세 홀수의 합이 57입니다. 가장 큰 수는? // Three consecutive odd numbers add to 57. What is the largest?
> x − 2,  x,  x + 2 :: 홀수는 2씩 차이 난다. 가운데를 x로 // Odd numbers differ by 2; call the middle one x
> (x − 2) + x + (x + 2) = 57
> 3x = 57 → x = 19
> 19 + 2 = 21 :: 구하는 것은 가장 큰 수! // The question asks for the largest!
^ 17 + 19 + 21 = 57
? 학생들에게 사탕을 4개씩 주면 6개가 남고, 5개씩 주면 3개가 모자랍니다. 학생은 몇 명이고 사탕은 몇 개일까요? // Giving 4 candies each leaves 6 over; giving 5 each is 3 short. How many students and candies?
> 학생 수를 x || students = x
> 4x + 6 :: 4개씩 주고 6개 남으므로 전체 사탕은 이만큼 // The total, counted the first way
> 5x − 3 :: 5개씩 주기에는 3개 모자라므로 전체는 이만큼 // The total, counted the second way
> 4x + 6 = 5x − 3 :: 같은 사탕을 두 번 센 것이므로 같다 // The same candies, so equal
> x = 9 :: 학생 9명, 사탕 4 × 9 + 6 = 42개 // 9 students and 4 × 9 + 6 = 42 candies
^ 5 × 9 − 3 = 42. 두 방법의 개수가 같아요. // 5 × 9 − 3 = 42. Both counts agree.
? 집에서 도서관까지 갈 때는 시속 3 km, 올 때는 같은 길을 시속 6 km로 와서 모두 1시간 30분 걸렸습니다. 거리는? // You walk to the library at 3 km/h and come back the same way at 6 km/h, 1 hour 30 minutes in all. How far is it?
> {x|3} + {x|6} = {3|2} :: 시간 = 거리 ÷ 속력. 1시간 30분은 {3|2} 시간 // Time = distance ÷ speed, and 1 h 30 min is {3|2} h
> 2x + x = 9 :: 양쪽에 6을 곱한다 // Multiply both sides by 6
> 3x = 9 → x = 3
> 3 km :: 갈 때 1시간, 올 때 30분. 맞다 // 1 hour there, 30 minutes back. Correct
? 10%의 소금물 200 g에 물을 넣어 8%로 만들려고 합니다. 물은 몇 g 넣어야 할까요? // How much water must be added to 200 g of 10% salt water to make it 8%?
> 200 × {10|100} = 20 :: 물을 넣어도 소금 20 g은 그대로이다 // The 20 g of salt does not change
> (200 + x) × {8|100} = 20 :: 물 x g을 넣으면 전체는 200 + x // With x g of water the total is 200 + x
> 8(200 + x) = 2000 :: 양쪽에 100을 곱한다 // Multiply both sides by 100
> 200 + x = 250
> x = 50 (g)
! 시속과 분을 그대로 섞는다 :: 1시간 30분은 1.3시간이 아니라 1.5시간 // Mixing hours and minutes :: 1 h 30 min is 1.5 h, not 1.3 h
! x를 구하고 바로 답으로 쓴다 :: 묻는 것이 x인지, x + 2인지 다시 읽는다 // Writing x as the answer at once :: Reread: is it x or x + 2 they want?
& 어떤 수의 2배에 3을 더하면 15. 어떤 수는? :: 6 // Twice a number plus 3 is 15. The number? :: 6
& 가로가 세로보다 4 cm 긴 직사각형의 둘레가 28 cm이면 세로는? :: 2(x + x + 4) = 28, x = 5 cm // A rectangle is 4 cm longer than wide with perimeter 28 cm. Width? :: 2(x + x + 4) = 28, so x = 5 cm
& 올해 12살과 40살. 몇 년 뒤 3배가 될까요? :: 40 + x = 3(12 + x), 2년 뒤 // Ages 12 and 40. When is one 3 times the other? :: 40 + x = 3(12 + x), in 2 years
* 구하는 것을 x로 놓고, 같은 양을 두 가지로 써서 =로 잇는다. // Call the unknown x, write one quantity in two ways, and join them with =.`;

  W.g1u5 = `
# 좌표평면
~ 영화관 표에 "F열 12번"이라고 적혀 있으면 단번에 자리를 찾지요? 게임 지도에서도 "(120, 45)로 모여!"라고 해요. 숫자 두 개만 있으면 평면 위 어디든 콕 집을 수 있어요. // A ticket saying “row F, seat 12” takes you straight to your seat. In a game someone calls “meet at (120, 45)!” Two numbers can pin down any place on a plane.
= 두 개의 수직선 // Two number lines
@ gr; -5,5,-4,4; p3,2,(3,2); p-2,3,(−2,3); p-4,-2,(−4,−2); p2,-3,(2,−3) :: 옆으로 먼저, 그다음 위아래로 // Go sideways first, then up or down
+ 가로 수직선이 x축, 세로 수직선이 y축, 둘이 만나는 곳이 원점 O(0, 0)이에요. // The horizontal line is the x-axis, the vertical one the y-axis, and they meet at the origin O(0, 0).
+ 점 (3, 2)는 원점에서 오른쪽 3칸, 위로 2칸이에요. 3이 x좌표, 2가 y좌표예요. (2, 3)과는 전혀 다른 곳이에요. // (3, 2) is 3 right and 2 up. 3 is the x-coordinate and 2 the y-coordinate. (2, 3) is a different place.
= 네 개의 사분면 // Four quadrants
+ 좌표축은 평면을 네 방으로 나눠요. 오른쪽 위에서 시작해 시계 반대 방향으로 1, 2, 3, 4번이에요. // The axes cut the plane into four rooms, numbered counterclockwise from the upper right.
% 사분면 ; 위치 ; x의 부호 ; y의 부호 / 제1사분면 ; 오른쪽 위 ; + ; + / 제2사분면 ; 왼쪽 위 ; − ; + / 제3사분면 ; 왼쪽 아래 ; − ; − / 제4사분면 ; 오른쪽 아래 ; + ; − // quadrant ; where ; sign of x ; sign of y / 1 ; upper right ; + ; + / 2 ; upper left ; − ; + / 3 ; lower left ; − ; − / 4 ; lower right ; + ; −
+ 축은 방과 방 사이의 벽이에요. 그래서 축 위의 점은 어느 사분면에도 속하지 않아요. x축 위의 점은 y좌표가 0, y축 위의 점은 x좌표가 0이에요. // The axes are the walls between rooms, so a point on an axis is in no quadrant. On the x-axis y is 0; on the y-axis x is 0.
= 좌표로 넓이 구하기 // Areas from coordinates
+ 축에 나란한 변이 있으면 좌표의 차가 바로 길이예요. (1, 2)와 (6, 2) 사이의 거리는 6 − 1 = 5 이지요. // If a side is parallel to an axis, its length is a difference of coordinates: from (1, 2) to (6, 2) is 6 − 1 = 5.
? 점 (−2, 5), (4, −1), (0, 3), (−3, −3)은 각각 어디에 있을까요? // Where are (−2, 5), (4, −1), (0, 3) and (−3, −3)?
> (−2, 5) → 제2사분면 || (−2, 5) → quadrant 2 :: (−, +) 는 왼쪽 위 // (−, +) is upper left
> (4, −1) → 제4사분면 || (4, −1) → quadrant 4 :: (+, −) 는 오른쪽 아래 // (+, −) is lower right
> (0, 3) → y축 위 || (0, 3) → on the y-axis :: x좌표가 0이므로 어느 사분면도 아니다 // x is 0, so no quadrant
> (−3, −3) → 제3사분면 || (−3, −3) → quadrant 3
? 점 (a − 2, a + 3)이 x축 위에 있을 때 이 점의 좌표는? // (a − 2, a + 3) lies on the x-axis. Find the point.
> a + 3 = 0 :: x축 위에서는 y좌표가 0 // On the x-axis y is 0
> a = −3
> a − 2 = −5 → (−5, 0)
? 점 (a, b)가 제2사분면에 있을 때 점 (ab, b − a)는 제몇 사분면에 있을까요? // (a, b) is in quadrant 2. Which quadrant holds (ab, b − a)?
> a < 0,  b > 0 :: 제2사분면은 (−, +) // Quadrant 2 is (−, +)
> ab < 0 :: 음수 × 양수 // Negative × positive
> b − a > 0 :: 양수에서 음수를 빼면 더 커진다 // Positive minus negative grows
> (−, +) → 제2사분면 || (−, +) → quadrant 2
? 세 점 A(−1, 3), B(−1, −2), C(4, −2)를 꼭짓점으로 하는 삼각형의 넓이는? // Find the area of the triangle A(−1, 3), B(−1, −2), C(4, −2).
@ gr; -3,6,-4,5; G-1,3,-1,-2; G-1,-2,4,-2; G4,-2,-1,3; p-1,3,A; p-1,-2,B; p4,-2,C
> AB = 3 − (−2) = 5 :: x좌표가 같으므로 세로 길이 // Same x, so a vertical length
> BC = 4 − (−1) = 5 :: y좌표가 같으므로 가로 길이 // Same y, so a horizontal length
> {1|2} × 5 × 5 = {25|2} :: B가 직각인 직각삼각형 // A right triangle with the right angle at B
! (2, 5)와 (5, 2)는 같은 점 :: 순서가 다르면 다른 점이다 // (2, 5) and (5, 2) are the same :: The order matters; they are different points
! (0, −4)는 제3사분면이나 제4사분면 :: y축 위의 점이라 어느 사분면도 아니다 // (0, −4) is in quadrant 3 or 4 :: It is on the y-axis, in no quadrant
& 원점의 좌표는? :: (0, 0) // Coordinates of the origin? :: (0, 0)
& ab > 0, a + b < 0이면 (a, b)는? :: 둘 다 음수, 제3사분면 // ab > 0 and a + b < 0. Where is (a, b)? :: Both negative: quadrant 3
& y축 위에 있고 y좌표가 −6인 점은? :: (0, −6) // Point on the y-axis with y = −6? :: (0, −6)
* (옆으로, 위로). 축 위의 점은 어느 사분면도 아니다. // (across, up). Points on an axis are in no quadrant.
# 대칭인 점
~ 물감을 떨어뜨린 종이를 반으로 접었다 펴면 똑같은 무늬가 반대쪽에 생겨요. 호수에 비친 산도 그래요. 좌표평면에서는 이런 거울 놀이를 부호 하나로 할 수 있어요! // Drop paint on paper, fold it and open it: the same pattern appears on the other side. A mountain mirrored in a lake is like that too. On the coordinate plane, one sign change does this mirror trick!
= 세 가지 거울 // Three mirrors
@ gr; -5,5,-4,4; p3,2,(3,2); p3,-2,(3,−2); p-3,2,(−3,2); p-3,-2,(−3,−2) :: (3, 2)를 비춘 세 점 // The three reflections of (3, 2)
% 무엇에 대해 ; 바뀌는 것 ; (3, 2)는 / x축 (가로 거울) ; y의 부호 ; (3, −2) / y축 (세로 거울) ; x의 부호 ; (−3, 2) / 원점 (반 바퀴 돌리기) ; 둘 다 ; (−3, −2) // about ; what changes ; (3, 2) becomes / x-axis (flat mirror) ; sign of y ; (3, −2) / y-axis (upright mirror) ; sign of x ; (−3, 2) / origin (half turn) ; both ; (−3, −2)
= 왜 그럴까? // Why?
+ x축을 접는 선으로 삼아 접으면 옆으로 간 거리는 그대로이고 위아래만 뒤집혀요. 그래서 y의 부호만 바뀌어요. // Fold along the x-axis: the sideways distance stays, only up and down swap. So only the sign of y changes.
+ 헷갈리면 이렇게 외우세요. "x축 대칭이면 x는 그대로!" 이름에 나온 문자는 바뀌지 않아요. // A memory trick: reflect in the x-axis and x stays! The letter in the name does not change.
+ x축으로 한 번, y축으로 또 한 번 접으면 원점 대칭이 돼요. 두 번 접었으니 부호도 둘 다 바뀌지요. // Fold in the x-axis, then the y-axis, and you get the reflection in the origin. Two folds, two sign changes.
? 점 (−4, 7)과 x축, y축, 원점에 대해 대칭인 점을 각각 구하세요. // Reflect (−4, 7) in the x-axis, the y-axis and the origin.
> (−4, −7) :: x축 대칭: y의 부호만 바꾼다 // x-axis: change the sign of y
> (4, 7) :: y축 대칭: x의 부호만 바꾼다 // y-axis: change the sign of x
> (4, −7) :: 원점 대칭: 둘 다 바꾼다 // Origin: change both
? 두 점 (a − 1, 4)와 (3, b + 2)가 원점에 대해 대칭일 때 a, b는? // (a − 1, 4) and (3, b + 2) are symmetric about the origin. Find a and b.
> a − 1 = −3 :: 원점 대칭이면 x좌표의 부호가 반대 // The x-coordinates are opposite
> a = −2
> b + 2 = −4 :: y좌표의 부호도 반대 // The y-coordinates are opposite too
> b = −6
? 점 A(3, 2)와 x축에 대해 대칭인 점 B, y축에 대해 대칭인 점 C를 이은 삼각형 ABC의 넓이는? // B is A(3, 2) reflected in the x-axis and C is A reflected in the y-axis. Find the area of triangle ABC.
@ gr; -5,5,-4,4; G3,2,3,-2; G3,2,-3,2; G3,-2,-3,2; p3,2,A; p3,-2,B; p-3,2,C
> B(3, −2),  C(−3, 2)
> AB = 2 − (−2) = 4,  AC = 3 − (−3) = 6
> {1|2} × 6 × 4 = 12 :: A에서 직각으로 만난다 // The right angle is at A
! x축 대칭이니까 x의 부호를 바꾼다 :: x축 대칭은 y의 부호를 바꾼다 // Reflecting in the x-axis changes x :: It changes the sign of y
! 원점 대칭은 (a, b) → (b, a) :: 자리를 바꾸는 게 아니라 부호를 바꾼다. (−a, −b) // Origin: (a, b) → (b, a) :: Change signs, do not swap. (−a, −b)
& (0, 5)와 x축에 대해 대칭인 점은? :: (0, −5) // Reflect (0, 5) in the x-axis. :: (0, −5)
& 자기 자신이 원점 대칭인 점은? :: 원점 (0, 0) // Which point is its own reflection in the origin? :: (0, 0)
& (2, 3)을 x축, y축으로 차례로 접으면? :: (−2, −3) // Fold (2, 3) in the x-axis, then the y-axis. :: (−2, −3)
* x축 대칭이면 x는 그대로, y축 대칭이면 y는 그대로. // Reflect in the x-axis: x stays. In the y-axis: y stays.
# 정비례
~ 편의점에서 한 개에 500원인 젤리를 사요. 2개면 1000원, 3개면 1500원. 개수가 2배면 값도 2배, 3배면 3배! 이렇게 늘 나란히 자라는 두 양을 정비례한다고 해요. // Jelly costs 50 cents each. Two cost 100, three cost 150. Double the number and the price doubles; triple it and the price triples. Two quantities growing in step are directly proportional.
= 표에서 비밀 찾기 // Find the secret in the table
@ tb; x,1,2,3,4,5/y,2,4,6,8,10 :: 어느 칸에서나 y ÷ x = 2 // In every column y ÷ x = 2
$ y = ax,  {y|x} = a
+ y ÷ x 가 어디서나 같은 수 a예요. a를 비례상수라고 불러요. 젤리라면 한 개의 값 500이 a예요. // y ÷ x is always the same number a, the constant of proportionality. For the jelly, a is the price of one.
+ y = 2x + 1 은 정비례가 아니에요. x = 1이면 3, x = 2이면 5라서 2배가 되지 않지요. // y = 2x + 1 is not direct proportion: x = 1 gives 3 and x = 2 gives 5, which is not double.
= 그래프는 원점을 지나는 직선 // The graph is a line through the origin
@ gr; -4,4,-6,6; P2,0; P0.5,0; P-1,0 :: 파랑 y = 2x, 빨강 y = 0.5x, 초록 y = −x // Blue y = 2x, red y = 0.5x, green y = −x
+ x = 0이면 y = a × 0 = 0 이니 반드시 원점을 지나요. x가 1 커질 때마다 y는 늘 a만큼 변하니까 휘지 않고 곧은 선이 되고요. // At x = 0, y = a × 0 = 0, so it passes the origin. Each step of 1 in x changes y by the same a, so the graph never bends.
% a의 부호 ; 방향 ; 지나는 사분면 / a > 0 ; 오른쪽 위로 ; 제1, 3사분면 / a < 0 ; 오른쪽 아래로 ; 제2, 4사분면 // sign of a ; direction ; quadrants / a > 0 ; up to the right ; 1 and 3 / a < 0 ; down to the right ; 2 and 4
+ ∣a∣가 클수록 y축에 가까워져 가팔라요. // The larger ∣a∣ is, the steeper the line.
= 그리고 구하는 법 // Drawing it and finding it
- 그리기: 원점과 다른 한 점만 찍어 직선으로 이어요. // To draw: mark the origin and one more point, then join them.
- 식 구하기: 지나는 점 하나를 y = ax에 넣어 a를 구해요. // To find the rule: put one point into y = ax and solve for a.
? y가 x에 정비례하고 x = 4일 때 y = −6입니다. x = −10일 때 y의 값은? // y is directly proportional to x, and y = −6 when x = 4. Find y when x = −10.
> y = ax :: 정비례라는 말을 식으로 // Write direct proportion as a rule
> −6 = 4a → a = −{3|2} :: x = 4, y = −6 을 넣는다 // Put in x = 4 and y = −6
> y = −{3|2} × (−10) = 15
? 그래프 y = ax 가 점 (3, 5)를 지납니다. 점 (−6, k)도 이 그래프 위에 있을 때 k는? // y = ax passes through (3, 5), and (−6, k) is on it too. Find k.
@ gr; -8,10,-12,8; P1.667,0; p3,5,(3,5); p-6,-10,(−6,k)
> 5 = 3a → a = {5|3}
> k = {5|3} × (−6) = −10
^ 3에서 −6은 −2배. 5의 −2배는 −10. 정비례는 배수로도 풀려요! // From 3 to −6 is × (−2), and 5 × (−2) = −10. Proportion can be done with multiples too!
? 휘발유 5 L로 60 km를 가는 자동차가 있습니다. x L로 y km를 갈 때 식을 쓰고, 200 km를 가려면 몇 L가 필요한지 구하세요. // A car goes 60 km on 5 L. Write y km in terms of x L, and find the fuel for 200 km.
> 60 ÷ 5 = 12 :: 1 L로 가는 거리가 비례상수 // Distance per litre is the constant
> y = 12x
> 200 = 12x → x = {50|3} :: y 자리에 200을 넣는다 // Put 200 in for y
> {50|3} L (약 16.7 L) || {50|3} L (about 16.7 L)
! x가 늘 때 y도 늘면 정비례 :: 2배, 3배로 함께 늘어야 한다. y = x + 1은 아니다 // If y grows when x grows, it is proportional :: It must double when x doubles. y = x + 1 does not
! a가 음수면 정비례가 아니다 :: y = −3x도 정비례이다 // A negative a is not proportional :: y = −3x is direct proportion too
& y = {x|3} 은 정비례일까요? :: 네, a = {1|3} // Is y = {x|3} direct proportion? :: Yes, a = {1|3}
& y = −4x는 어느 사분면을 지날까요? :: 제2, 4사분면 // Which quadrants does y = −4x cross? :: 2 and 4
& 정사각형의 넓이는 한 변의 길이에 정비례할까요? :: 아니요. 2배면 넓이는 4배 // Is a square’s area proportional to its side? :: No, doubling the side makes it 4 times
* y ÷ x가 늘 같으면 정비례. 원점을 지나는 직선. // y ÷ x never changes: a line through the origin.
# 반비례
~ 피자 한 판(12조각)을 친구들과 나눠 먹어요. 2명이면 6조각, 3명이면 4조각, 6명이면 2조각. 친구가 2배가 되면 내 몫은 절반으로 줄어요. 슬프지만 이게 반비례예요! // Share a 12-slice pizza. With 2 people you get 6 slices, with 3 you get 4, with 6 you get 2. Twice the friends, half the pizza. Sad, but that is inverse proportion!
= 곱이 늘 같다 // The product never changes
@ tb; x,1,2,3,4,6,12/y,12,6,4,3,2,1 :: 어느 칸에서나 x × y = 12 // In every column x × y = 12
$ xy = a,  y = {a|x}
+ x가 2배, 3배가 되면 y는 {1|2} 배, {1|3} 배가 돼요. 정비례는 나눈 값이 같고, 반비례는 곱한 값이 같아요. // When x doubles or triples, y becomes {1|2} or {1|3} of what it was. Direct: the quotient is constant. Inverse: the product is constant.
= 휘어진 두 갈래 곡선 // A curve in two pieces
@ gr; -7,7,-7,7; H6; p2,3,(2,3); p-3,-2,(−3,−2) :: y = {6|x} 의 그래프: 원점에 대해 대칭인 한 쌍의 매끄러운 곡선 // The graph of y = {6|x}: a pair of smooth curves symmetric about the origin
+ x에 0은 넣을 수 없어요. 0으로 나눌 수 없으니까요. 그래서 y축과 만나지 않아요. y가 0이 되는 일도 없어서 x축과도 만나지 않아요. // x cannot be 0, since you cannot divide by 0, so the curve never meets the y-axis. y is never 0 either, so it never meets the x-axis.
+ x가 100이면 y = 0.06, 1000이면 0.006. 축에 한없이 가까워지기만 할 뿐 절대 닿지 않아요. // At x = 100, y = 0.06; at 1000, 0.006. It gets endlessly close to the axis but never touches.
% a의 부호 ; 그래프가 있는 곳 / a > 0 ; 제1, 3사분면 / a < 0 ; 제2, 4사분면 // sign of a ; where the graph is / a > 0 ; quadrants 1 and 3 / a < 0 ; quadrants 2 and 4
+ ∣a∣가 클수록 원점에서 멀어져요. 정비례 그래프가 가팔라지는 것과 비교해 보세요. // The larger ∣a∣ is, the farther the curve is from the origin.
= 숨어 있는 직사각형 // The hidden rectangle
+ 그래프 위의 점에서 두 축에 수선을 내리면 직사각형이 생겨요. 가로 x, 세로 y라서 넓이는 xy = a. 어느 점을 골라도 넓이가 똑같아요! // From any point on the curve drop perpendiculars to both axes. The rectangle is x by y, so its area is xy = a: the same for every point!
? y가 x에 반비례하고 x = −3일 때 y = 8입니다. x = 6일 때 y는? // y is inversely proportional to x, and y = 8 when x = −3. Find y when x = 6.
> a = xy = (−3) × 8 = −24 :: 반비례는 곱이 늘 같다 // The product stays the same
> y = −{24|x}
> y = −{24|6} = −4
? y = {a|x} 의 그래프가 점 (2, −5)를 지날 때, x좌표와 y좌표가 모두 정수인 점은 몇 개일까요? // y = {a|x} passes through (2, −5). How many points on it have integer coordinates?
> a = 2 × (−5) = −10
> xy = −10 :: 곱해서 −10이 되는 두 정수를 찾는다 // Find integer pairs with product −10
> x = 1, 2, 5, 10, −1, −2, −5, −10 :: x는 10의 약수와 거기에 −를 붙인 수 // x is a factor of 10 or its negative
> 8개 || 8 points
? 톱니가 20개인 바퀴 A가 1분에 9번 돕니다. 맞물려 도는 바퀴 B의 톱니가 x개일 때 1분에 y번 돈다면 식은? B의 톱니가 15개이면 몇 번 돌까요? // Gear A has 20 teeth and turns 9 times a minute. Gear B meshes with it, has x teeth and turns y times. Find the rule, and y when B has 15 teeth.
> 20 × 9 = 180 :: 1분 동안 A의 톱니 180개가 지나간다 // 180 teeth of A pass each minute
> x × y = 180 :: B의 톱니도 똑같이 180개 지나가야 한다 // B must pass 180 teeth as well
> y = {180|x}
> y = {180|15} = 12 (번) || y = {180|15} = 12 (turns)
? 정비례 y = 3x와 반비례 y = {a|x} 의 그래프가 x좌표가 2인 점에서 만납니다. a는? // y = 3x and y = {a|x} meet at a point with x = 2. Find a.
@ gr; -5,5,-9,9; P3,0; H12; p2,6,(2,?); g-2,-6
> y = 3 × 2 = 6 :: 만나는 점은 두 그래프 모두의 점 // The meeting point is on both graphs
> a = 2 × 6 = 12
! x가 늘 때 y가 줄면 반비례 :: 곱이 일정해야 한다. y = 10 − x는 아니다 // If y shrinks as x grows, it is inverse :: The product must be constant. y = 10 − x is not
! 그래프를 x축에 붙여 그린다 :: 한없이 가까워지지만 만나지 않는다 // Drawing the curve onto the axis :: It gets close but never touches
& xy = −8은 반비례일까요? :: 네, y = −{8|x} // Is xy = −8 inverse proportion? :: Yes, y = −{8|x}
& y = {10|x} 에서 x = 0.5이면? :: 20 // y = {10|x} at x = 0.5? :: 20
& 넓이가 24인 직사각형의 가로 x와 세로 y는? :: 반비례 y = {24|x} // Width x and height y of a rectangle of area 24? :: Inverse: y = {24|x}
* x × y가 늘 같으면 반비례. 축에 닿지 않는 두 곡선. // x × y never changes: two curves that never touch the axes.
# 그래프 해석하기
~ 의사는 심장 박동 그래프만 보고도 환자의 상태를 알아요. 그래프는 말 없이 이야기를 들려주는 만화 같은 거예요. 읽는 법만 알면 되지요. // A doctor reads a heartbeat graph and knows how the patient is. A graph is a comic without words. You just need to know how to read it.
= 먼저 축부터 읽어요 // Read the axes first
+ 가로축이 시간이고 세로축이 "집에서 떨어진 거리"인지 "속력"인지에 따라 똑같은 모양도 전혀 다른 뜻이 돼요. 평평한 선이 거리 그래프에서는 "멈춤", 속력 그래프에서는 "같은 빠르기로 계속 달림"이에요! // The same shape means different things depending on the axis. A flat line is “stopped” on a distance graph but “steady speed” on a speed graph!
= 모양의 뜻 // What the shapes say
@ gr; -0.6,9,-0.6,5; G0,0,2,4; G2,4,4,4; G4,4,7,0 :: 시간과 집에서의 거리: 나갔다가(파랑), 머물다가(빨강), 돌아온다(초록) // Time and distance from home: going out (blue), staying (red), coming back (green)
% 모양 ; 뜻 / 오른쪽 위로 ; 늘어난다 / 수평 ; 변하지 않는다 / 오른쪽 아래로 ; 줄어든다 / 더 가파르다 ; 더 빨리 변한다 / 점점 완만해진다 ; 변하는 빠르기가 느려진다 // shape ; meaning / up to the right ; increasing / flat ; not changing / down to the right ; decreasing / steeper ; changing faster / flattening out ; changing more slowly
+ 위 그래프에서 나갈 때는 2만큼의 시간이, 돌아올 때는 3만큼의 시간이 걸렸어요. 같은 거리인데 돌아올 때 덜 가파르니 더 천천히 온 거예요. // Going out took 2 units of time and coming back took 3. The same distance with a gentler slope means a slower trip home.
= 물통 문제의 비밀 // The secret of water-tank problems
+ 물을 일정하게 부을 때, 그릇이 넓으면 천천히 차오르고 좁으면 빨리 차올라요. 넓은 그릇에서는 물이 옆으로 퍼지니까요. // Pour water at a steady rate: in a wide part it rises slowly, in a narrow part quickly, because it spreads out.
- 그릇을 아래에서 위로 훑으며 폭이 변하는 곳을 찾아요. // Scan the container from the bottom up and note where the width changes.
- 폭이 넓은 구간은 완만하게, 좁은 구간은 가파르게 그려요. // Wide parts: gentle. Narrow parts: steep.
- 폭이 서서히 변하면 그래프는 곡선이 돼요. // If the width changes gradually, the graph curves.
? 위의 그래프에서 시간이 1칸에 10분, 거리가 1칸에 200 m입니다. 집을 나가 머문 시간과 돌아올 때의 빠르기(1분에 몇 m)를 구하세요. // In the graph above, 1 unit of time is 10 minutes and 1 unit of distance is 200 m. How long was the stay, and how fast was the trip home in m per minute?
> 4 − 2 = 2칸 → 20분 || 4 − 2 = 2 units → 20 min :: 수평인 구간의 길이 // The length of the flat part
> 거리: 4 × 200 = 800 (m) || distance: 4 × 200 = 800 (m) :: 가장 높은 곳이 집에서 가장 먼 거리 // The highest point is the farthest
> 시간: (7 − 4) × 10 = 30 (분) || time: (7 − 4) × 10 = 30 (min)
> 800 ÷ 30 = {80|3} :: 1분에 약 26.7 m // About 26.7 m each minute
? 아래쪽은 넓고 위쪽은 좁은 원기둥 두 개를 이어 붙인 물통에 물을 일정하게 넣습니다. 시간과 물 높이의 그래프는? // A tank is a wide cylinder with a narrow one on top. Water flows in steadily. Describe the graph of height against time.
@ gr; -0.6,8,-0.6,6; G0,0,4,1.6; G4,1.6,6,5
> 처음: 완만한 직선 || first: a gentle line :: 넓은 곳은 천천히 차오르고, 폭이 일정하므로 직선 // Wide part, slow rise; constant width, straight line
> 나중: 가파른 직선 || then: a steep line :: 좁은 곳은 빨리 차오른다 // The narrow part fills quickly
> 꺾인 점 = 폭이 바뀌는 높이 || the corner = where the width changes
? 형과 동생이 같은 길을 갑니다. 형은 y = 200x, 동생은 y = 150x (x분, y m)입니다. 출발하고 12분 뒤 두 사람 사이의 거리는? // Two siblings walk the same road: y = 200x and y = 150x (x minutes, y metres). How far apart are they after 12 minutes?
> 200 × 12 = 2400
> 150 × 12 = 1800
> 2400 − 1800 = 600 (m)
^ 1분에 50 m씩 벌어지니 50 × 12 = 600. 두 그래프의 간격이 점점 벌어지는 까닭이에요. // The gap grows 50 m a minute: 50 × 12 = 600. That is why the two lines spread apart.
! 거리 그래프의 내리막은 언덕을 내려가는 것 :: 집으로 가까워진다는 뜻이다 // A falling distance graph means going downhill :: It means getting closer to home
! 가장 높은 점이 가장 빠른 때 :: 거리 그래프에서 빠르기는 높이가 아니라 가파른 정도 // The highest point is the fastest moment :: On a distance graph speed is steepness, not height
& 속력 그래프가 0에 닿으면? :: 멈춘 것 // A speed graph touches 0. What happened? :: It stopped
& 거리 그래프가 세로로 똑바로 설 수 있을까요? :: 아니요. 시간이 안 흘렀는데 움직인 셈이 된다 // Can a distance graph be perfectly vertical? :: No, that would be moving in no time
& 위로 갈수록 넓어지는 그릇의 물 높이 그래프는? :: 처음엔 가파르고 점점 완만한 곡선 // Water height in a bowl that widens upward? :: Steep at first, then flattening
* 축을 읽고 → 오르내림을 보고 → 가파른 정도로 빠르기를 읽는다. // Read the axes → see up or down → steepness tells the speed.`;
})(typeof window !== 'undefined' ? window : globalThis);
