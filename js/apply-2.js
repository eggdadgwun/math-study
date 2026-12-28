/* 중2 응용 카드 (1~5단원). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.g2u1 = `
# 타율만 보고 안타 수 맞히기 // Hits from a batting average
@ tb; 타율//average,0.272727…/타수//at bats,20 ~ 30/안타//hits,? :: 아는 것 두 가지로 모르는 것 하나를 찾는다 // Two facts we know, one to find
k 4,3
~ 야구 중계를 보는데 화면에 어떤 선수의 타율이 0.272727… 로 나왔어요. 타율은 안타 수를 타수로 나눈 값이에요. // A baseball broadcast shows a batting average of 0.272727… The average is hits divided by at bats.
~ 안타가 몇 개인지는 화면에 없어요. 그런데 아나운서가 "타수는 20번과 30번 사이"라고 말했어요. // The screen does not show the hits, but the announcer says there were between 20 and 30 at bats.
? 이 선수의 타수와 안타 수를 구하세요. // Find the player's at bats and hits.
- 되풀이되는 소수를 기약분수로 바꾼다 // Turn the repeating decimal into a fraction in lowest terms
- 타수는 기약분수의 분모의 배수라는 것을 쓴다 // Use the fact that the at bats are a multiple of its denominator
- 20과 30 사이의 배수를 고른다 // Choose the multiple between 20 and 30
> x = 0.272727… :: 타율을 x라 한다 // Call the average x
> 100x = 27.272727… :: 되풀이되는 숫자가 27 두 개이므로 100을 곱한다 // Two digits repeat, so multiply by 100
> 99x = 27 :: 100x에서 x를 빼면 소수점 아래가 사라진다 // Subtract x from 100x and the decimals vanish
> x = {27|99} = {3|11} :: 9로 약분한다 // Divide both by 9
> 타수 = 11의 배수 || at bats = a multiple of 11 :: {3|11} 은 11번에 3개, 22번에 6개, 33번에 9개와 같다 // {3|11} means 3 in 11, 6 in 22, 9 in 33
> 타수 22, 안타 6 || 22 at bats, 6 hits :: 20과 30 사이의 11의 배수는 22뿐이다 // Only 22 is between 20 and 30
^ 6 ÷ 22 = 0.272727… 맞아요! // 6 ÷ 22 = 0.272727… Correct!
? 다른 선수의 타율은 0.41666… 이고 타수는 30번과 40번 사이예요. 안타는 몇 개일까요? // Another player's average is 0.41666… with between 30 and 40 at bats. How many hits?
> 1000x − 100x = 416.666… − 41.666… :: 6 하나만 되풀이되므로 소수점을 6 앞과 뒤로 옮긴다 // Only the 6 repeats, so move the point to just before and just after one 6
> 900x = 375, x = {375|900} = {5|12} :: 75로 약분한다 // Divide both by 75
> 타수 36, 안타 15 || 36 at bats, 15 hits :: 30과 40 사이의 12의 배수는 36이다 // The multiple of 12 between 30 and 40 is 36
^ 15 ÷ 36 = 0.41666… // 15 ÷ 36 = 0.41666…
? 타율이 정확히 0.285714285714… 가 되려면 타수는 적어도 몇 번이어야 할까요? // What is the smallest number of at bats that gives exactly 0.285714285714…?
> x = {285714|999999} :: 여섯 숫자가 되풀이되므로 1000000x − x 를 쓴다 // Six digits repeat, so use 1000000x − x
> x = {2|7} :: 142857로 약분한다. 142857 × 2 = 285714, 142857 × 7 = 999999 // Divide both by 142857: 142857 × 2 = 285714 and 142857 × 7 = 999999
> 타수 7번 || 7 at bats :: 기약분수의 분모가 가장 작은 타수이다 // The denominator in lowest terms is the smallest possible
! {27|99} 이니까 타수는 99번이다 :: 약분한 {3|11} 의 11의 배수가 모두 후보이다 // It is {27|99}, so there were 99 at bats :: Every multiple of 11 is possible, because {27|99} = {3|11}
* 되풀이되는 소수는 기약분수로 바꾸면 숨은 개수가 보인다. // Turn a repeating decimal into lowest terms and the hidden counts appear.
---
: 야구를 보다가 타율이 영 점 이칠이칠이칠로 끝없이 이어지는 선수를 봤어요. 안타가 몇 개인지 숫자 하나로 알아낼 수 있을까요? 우리 탐정이 되어 봅시다. // You see a player whose average is zero point two seven two seven, on and on. Can one number tell us how many hits they had? Let's be detectives.
$ 타율 = {안타|타수} || average = {hits|at bats} :: 먼저 타율이 무엇인지부터 볼게요. 안타 수를 타수로 나눈 값, 그러니까 원래는 분수예요. 소수를 분수로 되돌리면 단서가 나오겠죠. // First, what is an average? It is hits divided by at bats, so it began life as a fraction. Turn the decimal back into a fraction and we get a clue.
$ x = 0.272727… :: 타율을 엑스라고 이름 붙여요. // Let's name the average x.
$ 100x = 27.272727… :: 이와 칠, 두 숫자가 되풀이되니까 백을 곱해요. 그러면 소수점 아래 꼬리가 똑같아져요. // Two digits, two and seven, repeat, so multiply by one hundred. Now both numbers have exactly the same tail.
$ 99x = 27, x = {3|11} :: 꼬리가 똑같으니 빼면 사라져요. 구십구 엑스는 이십칠, 약분하면 십일분의 삼이에요. // The tails match, so subtracting wipes them out. Ninety-nine x is twenty-seven, which reduces to three elevenths.
? 십일분의 삼이라고 해서 타수가 꼭 열한 번이었을까요? 스물두 번에 여섯 개라면 어떨까요? // Does three elevenths mean exactly eleven at bats? What about six hits in twenty-two?
$ {3|11} = {6|22} = {9|33} :: 맞아요. 셋 다 같은 타율이에요. 그래서 타수는 십일의 배수라는 것까지만 알 수 있어요. // Right, all three give the same average. So all we know is that the at bats are a multiple of eleven.
$ 20 < 22 < 30 :: 여기서 두 번째 단서를 써요. 이십과 삼십 사이의 십일의 배수는 이십이 하나뿐이죠. 타수는 스물두 번, 안타는 여섯 개입니다. // Now use the second clue. The only multiple of eleven between twenty and thirty is twenty-two. So twenty-two at bats and six hits.
: 많이 하는 실수는 구십구분의 이십칠에서 멈추고 타수를 아흔아홉 번이라고 하는 거예요. 꼭 끝까지 약분하세요. // A common slip is to stop at twenty-seven over ninety-nine and say ninety-nine at bats. Always reduce all the way.
: 되풀이되는 소수를 기약분수로 바꾸면 숨은 개수가 보인다. 이것이 오늘의 비법이에요. // Turn a repeating decimal into lowest terms, and the hidden counts appear. That is today's trick.
# 리본을 딱 떨어지게 나누기 // Cutting ribbon so it comes out even
@ bar; 1:{7|4}; 1:{7|4}; 1:{7|4}; 1:… :: 21 m를 12명에게 나누면 한 사람에 {7|4} m // 21 m shared by 12 people is {7|4} m each
k 3,1
~ 학교 축제에서 21 m짜리 리본을 모둠원에게 똑같이 나누어 주려고 해요. 계산기로 나온 길이가 끝없이 이어지면 자로 정확히 잴 수가 없어요. // For a school fair, a 21 m ribbon is shared equally. If the calculator shows an endless decimal, you cannot measure the length exactly with a ruler.
~ 모둠 인원은 12명, 14명, 15명, 18명 가운데 하나로 정할 수 있어요. // The group may have 12, 14, 15 or 18 people.
? 한 사람의 길이가 유한소수가 되지 않는 인원은 몇 명일까요? // Which group size does not give a terminating decimal?
- 한 사람의 길이를 분수로 쓴다 // Write each share as a fraction
- 반드시 먼저 약분한다 // Reduce it first, always
- 분모의 소인수가 2와 5뿐인지 본다 // See whether the denominator has only the primes 2 and 5
> {21|12} = {7|4} :: 4 = 2 × 2. 2뿐이므로 끝난다: 1.75 m // 4 = 2 × 2, only 2s, so it stops: 1.75 m
> {21|14} = {3|2} :: 약분하면 7이 사라진다: 1.5 m // The 7 cancels: 1.5 m
> {21|15} = {7|5} :: 약분하면 3이 사라진다: 1.4 m // The 3 cancels: 1.4 m
> {21|18} = {7|6} :: 6 = 2 × 3. 약분해도 3이 남는다: 1.1666… m // 6 = 2 × 3. A 3 is left even after reducing: 1.1666… m
> 18명 || 18 people :: 딱 떨어지지 않는 인원은 18명이다 // Only 18 does not come out even
^ 21 ÷ 18 = 1.1666… 으로 끝나지 않아요. // 21 ÷ 18 = 1.1666… never stops.
? 리본이 9 m이고 인원 후보가 6명, 12명, 24명, 27명이면 어느 것이 안 될까요? // The ribbon is 9 m and the choices are 6, 12, 24 or 27 people. Which one fails?
> {9|6} = {3|2}, {9|12} = {3|4}, {9|24} = {3|8} :: 분모에 2만 남으므로 모두 된다 // Only 2s remain, so all three work
> {9|27} = {1|3} :: 3이 남는다. 27명은 안 된다 // A 3 remains, so 27 people fails
? 리본 x m를 84명에게 똑같이 나누어 유한소수가 되게 하는 가장 작은 자연수 x를 구하세요. // Find the smallest whole number x so that x m shared by 84 people is a terminating decimal.
> 84 = 2^2 × 3 × 7 :: 분모를 소인수분해한다 // Factor the denominator
> x는 3 × 7의 배수 || x is a multiple of 3 × 7 :: 3과 7이 약분되어 사라져야 한다 // The 3 and the 7 must both cancel
> x = 21 :: {21|84} = {1|4} = 0.25 // {21|84} = {1|4} = 0.25
! 15에는 3이 있으니 {21|15} 은 유한소수가 아니다 :: 먼저 약분하면 {7|5} 이므로 유한소수이다 // 15 contains a 3, so {21|15} does not stop :: Reduce first: {7|5} does stop
* 딱 떨어지는지 보려면 약분하고 나서 분모의 2와 5를 확인한다. // To see if it stops, reduce first, then check the denominator for only 2s and 5s.
---
: 리본을 똑같이 자르려는데 계산기에 일 점 일육육육이 끝없이 나오면 자로 잴 수가 없겠죠? 오늘은 재기 좋은 인원을 미리 골라 봅시다. // You want to cut equal ribbons, but the calculator shows one point one six six six forever. You cannot measure that! Let's pick a group size that works.
$ {21|12}, {21|14}, {21|15}, {21|18} :: 이십일 미터를 네 가지 인원으로 나눈 분수예요. 직접 나눠 볼 수도 있지만, 더 빠른 길이 있어요. // Here is twenty-one metres shared four ways. You could divide each one, but there is a quicker way.
$ 10 = 2 × 5 :: 소수로 끝난다는 건 분모를 십, 백, 천으로 만들 수 있다는 뜻이에요. 십은 이와 오로만 되어 있으니, 분모에 이와 오만 있으면 되죠. // A decimal stops when the denominator can become ten, a hundred or a thousand. Ten is made of two and five, so the denominator may contain only twos and fives.
? 그럼 십오에는 삼이 들어 있으니까 열다섯 명은 안 되는 걸까요? // Fifteen contains a three. So does fifteen people fail?
$ {21|15} = {7|5} = 1.4 :: 아니에요! 이십일에도 삼이 있어서 약분하면 삼이 사라져요. 오분의 칠, 일 점 사 미터로 딱 떨어집니다. // No! Twenty-one also has a three, so it cancels. Seven fifths is one point four metres, exactly.
$ {21|12} = {7|4}, {21|14} = {3|2} :: 열두 명은 사분의 칠, 열네 명은 이분의 삼. 분모에 이만 남으니 둘 다 괜찮아요. // Twelve people gives seven quarters, and fourteen gives three halves. Only twos are left, so both are fine.
$ {21|18} = {7|6} :: 열여덟 명은 육분의 칠이에요. 육은 이 곱하기 삼, 약분을 다 했는데도 삼이 남았어요. 그래서 끝나지 않아요. // Eighteen gives seven sixths. Six is two times three, and that three is still there after reducing. So it never stops.
: 순서가 중요해요. 약분이 먼저, 분모 보기는 그다음. 순서를 바꾸면 멀쩡한 인원을 버리게 돼요. // Order matters: reduce first, then look at the denominator. Swap them and you throw away good answers.
: 약분하고 나서 이와 오만 남았는지 확인하기. 이것만 기억하면 돼요. // Reduce, then check that only twos and fives are left. That is all you need.
# 100번째 숫자 알아내기 // The 100th digit
@ tb; 1,2,3,4,5,6/4,2,8,5,7,1 :: {3|7} 의 순환마디: 윗줄은 자리, 아랫줄은 숫자. 7번째에는 다시 4 // The repeating block of {3|7}: places on top, digits below. The 7th digit is 4 again
k 2,1
~ 과학관 전광판이 {3|7} 의 소수점 아래 숫자를 1초에 하나씩 보여 줘요. 1초에 4, 2초에 2, 3초에 8 … // A science-centre display shows the decimal digits of {3|7}, one each second: 4, then 2, then 8 …
~ 100초까지 지켜볼 필요는 없어요. 되풀이를 이용하면 앉은자리에서 알 수 있거든요. // There is no need to watch for 100 seconds. The repetition lets you work it out from your seat.
? 100초에 나오는 숫자와, 100초까지 나온 숫자를 모두 더한 값을 구하세요. // Find the digit at 100 seconds and the sum of all digits shown up to then.
- 순환마디와 그 길이를 찾는다 // Find the repeating block and its length
- 100을 순환마디의 길이로 나누어 몫과 나머지를 본다 // Divide 100 by that length and read the quotient and remainder
- 몫은 몇 바퀴, 나머지는 몇 번째 숫자인지 알려 준다 // The quotient counts full rounds and the remainder gives the position
> {3|7} = 0.428571428571… :: 순환마디는 428571, 여섯 자리 // The block is 428571, six digits
> 100 ÷ 6 = 16 … 4 || 100 ÷ 6 = 16 rem 4 :: 16바퀴를 돌고 4번째 // 16 full rounds and then the 4th place
> 100번째 숫자 = 5 || 100th digit = 5 :: 4, 2, 8, 5 의 네 번째 // The fourth of 4, 2, 8, 5
> 4 + 2 + 8 + 5 + 7 + 1 = 27 :: 한 바퀴의 합 // The sum of one round
> 27 × 16 = 432 :: 16바퀴의 합 // The sum of 16 rounds
> 432 + (4 + 2 + 8 + 5) = 451 :: 남은 네 숫자를 더한다 // Add the four digits left over
^ 6 × 16 + 4 = 100 이니 숫자를 빠짐없이 셌어요. // 6 × 16 + 4 = 100, so every digit was counted.
? 전광판이 {5|11} 의 숫자를 보여 준다면 75초의 숫자와 75초까지의 합은 얼마일까요? // If it shows {5|11} instead, what are the digit at 75 seconds and the sum up to then?
> {5|11} = 0.454545… :: 순환마디 45, 두 자리 // The block is 45, two digits
> 75 ÷ 2 = 37 … 1 || 75 ÷ 2 = 37 rem 1 :: 37바퀴 뒤 첫 번째 숫자이므로 4 // After 37 rounds comes the first digit, 4
> 9 × 37 + 4 = 337 :: 한 바퀴의 합은 9 // Each round adds 9
? {1|6} 의 소수점 아래 50번째 숫자와 50번째까지의 합을 구하세요. // Find the 50th decimal digit of {1|6} and the sum of the first 50 digits.
> {1|6} = 0.1666… :: 첫 자리 1은 되풀이되지 않는다 // The first digit, 1, does not repeat
> 50번째 숫자 = 6 || 50th digit = 6 :: 둘째 자리부터는 모두 6 // From the second digit on, every digit is 6
> 1 + 6 × 49 = 295 :: 6은 50 − 1 = 49개 // There are 50 − 1 = 49 sixes
! 100 ÷ 6 의 나머지가 4이니 답은 4이다 :: 나머지 4는 네 번째 자리라는 뜻이고, 그 자리의 숫자는 5이다 // The remainder is 4, so the digit is 4 :: The remainder 4 means the fourth place, and the digit there is 5
* 아주 먼 자리의 숫자는 순환마디의 길이로 나눈 나머지가 알려 준다. // The remainder on dividing by the block length tells you any far-off digit.
---
: 전광판에 칠분의 삼의 숫자가 일 초에 하나씩 나와요. 백 초 뒤의 숫자가 궁금하다고 정말 백 초를 기다려야 할까요? // A display shows the digits of three sevenths, one per second. To know the hundredth digit, must you really wait a hundred seconds?
$ {3|7} = 0.428571428571… :: 나눠 보면 사이팔오칠일, 이 여섯 숫자가 계속 돌아와요. 놀이공원의 회전목마처럼요. // Divide and you get four two eight five seven one, coming round again and again like a merry-go-round.
$ 6, 12, 18, … , 96 :: 여섯 번마다 한 바퀴가 끝나요. 그러니까 구십육 번째에서도 딱 한 바퀴가 끝나죠. // Every six seconds a round is finished. So a round also ends exactly at ninety-six.
$ 100 ÷ 6 = 16 … 4 || 100 ÷ 6 = 16 rem 4 :: 백을 육으로 나누면 몫이 십육, 나머지가 사. 열여섯 바퀴를 돌고 네 칸 더 갔다는 뜻이에요. // One hundred divided by six is sixteen, remainder four. Sixteen full rounds, then four more steps.
? 네 칸 더 갔을 때 나오는 숫자는 무엇일까요? 처음부터 손가락으로 세어 보세요. // Which digit is four steps in? Count with your finger from the start.
$ 4, 2, 8, 5 :: 사, 이, 팔, 오. 네 번째는 오예요. 나머지가 사라고 해서 답이 사는 아니에요. 나머지는 자리를 알려 줄 뿐이에요. // Four, two, eight, five. The fourth is five. The remainder is four, but the answer is not four. The remainder only tells you the place.
$ 27 × 16 + 19 = 451 :: 합도 바퀴로 세요. 한 바퀴의 합이 이십칠, 열여섯 바퀴면 사백삼십이, 남은 네 숫자의 합 십구를 더해서 사백오십일입니다. // Count the sum by rounds too. One round adds twenty-seven, sixteen rounds make four hundred thirty-two, plus nineteen for the last four digits: four hundred fifty-one.
: 요일을 구할 때 칠로 나누는 것도 똑같은 생각이에요. 되풀이되는 것은 나머지로 잡는다! // Finding a day of the week by dividing by seven is the same idea. When something repeats, catch it with a remainder!
`;

  W.g2u2 = `
# 저장 공간에 사진이 몇 장? // How many photos fit?
@ bar; 6:2^6; 10:2^10 :: 2를 6개, 다시 10개 곱하면 모두 16개 // Six 2s and then ten more make sixteen 2s
k 1
~ 컴퓨터는 2의 거듭제곱으로 크기를 세요. 1 GB는 2^10 MB예요. // Computers count in powers of 2: 1 GB is 2^10 MB.
~ 64 GB 메모리 카드에 한 장이 4 MB인 사진을 가득 담으려고 해요. // You want to fill a 64 GB memory card with photos of 4 MB each.
? 사진을 모두 몇 장 담을 수 있을까요? 2의 거듭제곱으로 구하세요. // How many photos fit? Work with powers of 2.
- 모든 수를 2의 거듭제곱으로 바꾼다 // Write every number as a power of 2
- 단위를 MB로 맞춘다 // Change everything to MB
- 전체를 한 장의 크기로 나눈다 // Divide the total by the size of one photo
> 64 = 2^6, 4 = 2^2 :: 밑을 2로 맞춘다 // Use the same base, 2
> 2^6 × 2^10 = 2^16 (MB) :: 밑이 같은 곱셈은 지수를 더한다 // Same base multiplied: add the exponents
> 2^16 ÷ 2^2 = 2^14 :: 밑이 같은 나눗셈은 지수를 뺀다 // Same base divided: subtract the exponents
> 2^14 = 16384 (장) || 2^14 = 16384 photos :: 2^10 = 1024, 2^4 = 16 이므로 1024 × 16 // 2^10 = 1024 and 2^4 = 16, so 1024 × 16
^ 16384 × 4 = 65536 = 64 × 1024 // 16384 × 4 = 65536 = 64 × 1024
? 같은 카드에 한 편이 512 MB인 영상은 몇 편 들어갈까요? // How many 512 MB videos fit on the same card?
> 512 = 2^9 :: 2를 아홉 번 곱한 수 // Nine 2s multiplied
> 2^16 ÷ 2^9 = 2^7 = 128 :: 지수를 뺀다 // Subtract the exponents
? 1초에 32 MB씩 보내는 선으로 이 카드를 가득 채우는 데 걸리는 시간은 몇 분 몇 초일까요? // How long does it take to fill the card through a cable that sends 32 MB each second?
> 2^16 ÷ 2^5 = 2^11 = 2048 (초) || 2^16 ÷ 2^5 = 2^11 = 2048 seconds :: 32 = 2^5 // 32 = 2^5
> 2048 = 60 × 34 + 8 :: 34분 8초 // 34 minutes 8 seconds
! 2^6 × 2^10 = 2^60 :: 곱셈에서는 지수를 더한다. 2^16 이다 // 2^6 × 2^10 = 2^60 :: When multiplying, add the exponents: 2^16
* 큰 수도 밑을 맞추면 지수의 덧셈과 뺄셈으로 끝난다. // With one common base, huge numbers become adding and subtracting exponents.
---
: 새 휴대폰을 살 때 육십사 기가, 백이십팔 기가라는 말을 들어 봤죠? 왜 하필 그런 숫자일까요? 컴퓨터가 이를 곱하며 세기 때문이에요. // You have heard of sixty-four or one hundred twenty-eight gigabyte phones. Why those numbers? Because computers count by multiplying twos.
$ 1 GB = 2^10 MB :: 일 기가바이트는 이의 십제곱 메가바이트예요. 이것이 오늘의 첫 번째 재료입니다. // One gigabyte is two to the tenth megabytes. That is our first ingredient.
$ 64 = 2^6, 4 = 2^2 :: 나머지 수도 이의 거듭제곱으로 바꿔요. 육십사는 이의 육제곱, 사는 이의 제곱이에요. 언어를 하나로 통일하는 거죠. // Turn the other numbers into powers of two as well. Sixty-four is two to the sixth, four is two squared. Now they all speak one language.
$ 2^6 × 2^10 = 2^16 :: 카드 전체의 크기예요. 이를 여섯 개 곱하고 열 개 더 곱했으니 모두 열여섯 개, 그래서 지수를 더해요. // This is the whole card. Six twos, then ten more twos, is sixteen twos. That is why we add the exponents.
? 이제 사진 한 장의 크기로 나누어야 해요. 지수는 어떻게 될까요? // Now divide by the size of one photo. What happens to the exponents?
$ 2^16 ÷ 2^2 = 2^14 :: 위에 이가 열여섯 개, 아래에 두 개. 두 개가 지워지니 열네 개가 남아요. 그래서 지수를 빼는 거예요. // Sixteen twos on top, two below. Two of them cancel and fourteen remain. That is why we subtract.
$ 2^14 = 1024 × 16 = 16384 :: 이의 십제곱이 천이십사라는 것만 외워 두면 편해요. 거기에 십육을 곱해서 만 육천삼백팔십사 장! // Just remember that two to the tenth is one thousand twenty-four. Times sixteen is sixteen thousand three hundred eighty-four photos!
: 지수끼리 곱해서 이의 육십제곱이라고 하면 안 돼요. 그건 세상의 모든 사진보다도 많은 수예요. 답이 말이 되는지 늘 살펴보세요. // Do not multiply the exponents to get two to the sixtieth. That is more than all the photos in the world. Always ask if the answer makes sense.
: 밑을 맞추고, 곱하면 더하고, 나누면 뺀다. 큰 수가 무섭지 않죠? // Match the base, add to multiply, subtract to divide. Big numbers are not so scary, are they?
# 연못을 뺀 잔디밭의 넓이 // Lawn around a pond
@ lawn :: 전체에서 연못의 넓이를 뺀다 // Take the pond away from the whole
k 4,3
~ 공원 설계도의 직사각형 땅은 가로 (4a + 3) m, 세로 2a m예요. 그 안에 가로 (2a + 1) m, 세로 a m인 연못을 만들고 나머지에는 잔디를 심어요. // A park plan is a rectangle (4a + 3) m by 2a m. Inside it is a pond (2a + 1) m by a m, and the rest is lawn.
~ a의 값은 아직 정하지 않았어요. 문자로 식을 만들어 두면 a가 정해지는 순간 바로 답을 알 수 있어요. // The value of a is not fixed yet. With a formula ready, the answer is instant once a is chosen.
? 잔디밭의 넓이를 a에 관한 식으로 나타내고, a = 2일 때의 넓이를 구하세요. // Write the lawn area in terms of a, then find it when a = 2.
- 전체 넓이와 연못의 넓이를 따로 식으로 쓴다 // Write the whole area and the pond area separately
- 분배법칙으로 전개한다 // Expand using the distributive law
- 큰 넓이에서 작은 넓이를 빼고 동류항을 모은다 // Subtract and collect like terms
> 2a(4a + 3) = 8a^2 + 6a :: 전체 땅 // The whole rectangle
> a(2a + 1) = 2a^2 + a :: 연못 // The pond
> (8a^2 + 6a) − (2a^2 + a) :: 연못의 식을 괄호로 묶어서 뺀다 // Keep the pond in brackets when subtracting
> = 8a^2 + 6a − 2a^2 − a :: 괄호를 풀면 두 항의 부호가 모두 바뀐다 // Removing the brackets changes both signs
> = 6a^2 + 5a :: 동류항끼리 모은다 // Collect like terms
> 6 × 4 + 5 × 2 = 34 (m^2) :: a = 2 를 넣는다 // Put in a = 2
^ a = 2: 전체 11 × 4 = 44, 연못 5 × 2 = 10, 44 − 10 = 34 // a = 2: whole 11 × 4 = 44, pond 5 × 2 = 10, and 44 − 10 = 34
? 연못을 가로 3a m, 세로 a m로 바꾸면 잔디밭의 넓이는 어떻게 될까요? // If the pond is 3a m by a m instead, what is the lawn area?
> 8a^2 + 6a − 3a^2 :: 연못의 넓이는 3a × a = 3a^2 // The pond is 3a × a = 3a^2
> = 5a^2 + 6a :: 동류항만 계산한다 // Only like terms combine
? 처음 잔디밭과 넓이가 같고 세로가 a m인 직사각형 밭을 새로 만들어요. 가로는 몇 m일까요? // A new rectangular field has the same area as the first lawn and a height of a m. How wide is it?
> (6a^2 + 5a) ÷ a :: 넓이를 세로로 나누면 가로 // Area divided by height is width
> = 6a + 5 :: 두 항을 모두 a로 나눈다 // Divide both terms by a
! 8a^2 + 6a − 2a^2 + a :: 뺄 때는 괄호 안의 모든 항의 부호가 바뀌어 − 2a^2 − a 이다 // 8a^2 + 6a − 2a^2 + a :: Subtracting changes every sign in the brackets: − 2a^2 − a
* 전체에서 빼기: 식은 괄호로 묶어서 뺀다. // Whole minus part: keep the part in brackets when you subtract.
---
: 공원에 연못을 만들고 남은 땅에 잔디를 심으려고 해요. 잔디를 얼마나 사야 할까요? 모양이 복잡해 보여도 방법은 아주 간단해요. // A park gets a pond, and the rest becomes lawn. How much grass should we buy? The shape looks awkward, but the method is simple.
$ 잔디 = 전체 − 연못 || lawn = whole − pond :: 쿠키를 찍어 낸 반죽을 떠올려 보세요. 남은 반죽은 전체에서 쿠키를 뺀 만큼이죠. // Think of dough after cutting out a cookie. What is left is the whole minus the cookie.
$ 2a(4a + 3) = 8a^2 + 6a :: 전체 땅은 가로 곱하기 세로예요. 이에이를 괄호 안의 두 항에 모두 나누어 곱해요. // The whole rectangle is width times height. Two a multiplies both terms in the brackets.
$ a(2a + 1) = 2a^2 + a :: 연못도 똑같이 구해요. 이에이 제곱 더하기 에이. // The pond works the same way: two a squared plus a.
? 이제 뺄 차례예요. 연못의 식을 뺄 때 무엇을 조심해야 할까요? // Time to subtract. What must we be careful about?
$ (8a^2 + 6a) − (2a^2 + a) :: 괄호예요! 연못 전체를 빼는 것이니까 두 항을 모두 빼야 해요. 괄호를 안 쓰면 뒤의 에이를 더해 버리기 쉬워요. // Brackets! We take away the whole pond, so both terms must go. Without brackets it is easy to add the last a by mistake.
$ = 6a^2 + 5a :: 팔에서 이를 빼서 육에이 제곱, 육에서 일을 빼서 오에이. 제곱이 있는 항과 없는 항은 섞지 않아요. // Eight take away two is six a squared, and six take away one is five a. Never mix the squared terms with the plain ones.
$ a = 2 : 24 + 10 = 34 :: 에이가 이라면 삼십사 제곱미터. 실제 숫자로 전체 사십사에서 연못 십을 빼 봐도 삼십사, 딱 맞죠? // When a is two, it is thirty-four square metres. Check with numbers: forty-four minus ten is also thirty-four.
: 식을 만들어 두면 설계가 바뀌어도 숫자만 넣으면 돼요. 이것이 문자를 쓰는 진짜 이유예요. // Once you have the formula, a new design needs only a new number. That is the real reason we use letters.
# 상자를 빈틈없이 채우기 // Packing a crate
@ so; box; 8a; 6a; 4a :: 한 모서리가 2a인 작은 상자로 채운다 // Fill it with cubes of edge 2a
k 2,1
~ 이삿짐 센터의 큰 상자는 가로 8a, 세로 6a, 높이 4a예요. 여기에 한 모서리의 길이가 2a인 정육면체 상자를 빈틈없이 넣으려고 해요. // A moving crate measures 8a by 6a by 4a. We want to fill it with cubes of edge 2a, leaving no gaps.
? 작은 상자는 모두 몇 개 들어갈까요? // How many cubes fit?
- 두 부피를 단항식으로 쓴다 // Write both volumes as monomials
- 큰 부피를 작은 부피로 나눈다 // Divide the big volume by the small one
- 한 줄, 한 층씩 세어 확인한다 // Check by counting rows and layers
> 8a × 6a × 4a = 192a^3 :: 수는 수끼리, 문자는 문자끼리 곱한다 // Numbers with numbers, letters with letters
> (2a)^3 = 8a^3 :: 2도 세 번 곱한다 // The 2 is cubed as well
> 192a^3 ÷ 8a^3 = 24 :: a^3 은 약분되어 사라진다 // The a^3 cancels
> 24개 || 24 cubes :: a가 얼마이든 개수는 같다 // The number is the same whatever a is
^ 가로 4개, 세로 3개, 높이 2개: 4 × 3 × 2 = 24 // 4 along, 3 across, 2 up: 4 × 3 × 2 = 24
? 반지름 r, 높이 h인 컵과 반지름 2r, 높이 3h인 물통이 있어요. 모두 원기둥일 때 물통은 컵의 몇 배일까요? // A cup has radius r and height h, a jug has radius 2r and height 3h. Both are cylinders. How many cups fill the jug?
> 컵: πr^2h || cup: πr^2h :: 밑넓이 × 높이 // Base area × height
> 물통: π(2r)^2 × 3h = 12πr^2h || jug: π(2r)^2 × 3h = 12πr^2h :: (2r)^2 = 4r^2 // (2r)^2 = 4r^2
> 12πr^2h ÷ πr^2h = 12 :: 12배 // 12 cups
? 반지름 3r인 원기둥 어항에 반지름 r, 높이 h인 컵으로 물을 18번 부으면 물의 높이는 얼마일까요? // Water from a cup of radius r and height h is poured 18 times into a cylindrical tank of radius 3r. How deep is the water?
> 18 × πr^2h = 18πr^2h :: 부은 물의 양 // The water poured in
> π(3r)^2 = 9πr^2 :: 어항의 밑넓이 // The base of the tank
> 18πr^2h ÷ 9πr^2 = 2h :: 부피 ÷ 밑넓이 = 높이 // Volume ÷ base area = height
! (2a)^3 = 2a^3 :: 괄호 전체를 세 번 곱하므로 8a^3 이다 // (2a)^3 = 2a^3 :: The whole bracket is cubed, so it is 8a^3
* 몇 개 들어가는지는 부피끼리 나누면 문자가 사라지며 나온다. // Divide the volumes: the letters cancel and the count is left.
---
: 이삿짐을 쌀 때 큰 상자에 작은 상자가 몇 개 들어갈지 미리 알면 참 편하겠죠? 상자 크기를 숫자가 아니라 에이로 적어 두어도 개수를 셀 수 있어요. // When you pack to move, it helps to know how many small boxes fit in a big one. We can count them even when sizes are written with the letter a.
$ 8a × 6a × 4a = 192a^3 :: 큰 상자의 부피예요. 숫자 팔, 육, 사를 곱하면 백구십이, 에이는 세 번 곱하니 에이의 세제곱이에요. // The crate's volume. Eight times six times four is one hundred ninety-two, and three a's make a cubed.
? 작은 상자의 한 모서리는 이에이예요. 부피는 이에이 세제곱일까요, 팔에이 세제곱일까요? // The small cube has edge two a. Is its volume two a cubed, or eight a cubed?
$ (2a)^3 = 2a × 2a × 2a = 8a^3 :: 펼쳐 쓰면 바로 보여요. 이도 세 번, 에이도 세 번 곱하니 팔에이 세제곱입니다. // Write it out and you see it. The two is used three times and the a three times: eight a cubed.
$ 192a^3 ÷ 8a^3 = 24 :: 나누면 에이의 세제곱끼리 지워지고 스물넷만 남아요. // Divide, the a cubed parts cancel, and only twenty-four is left.
: 여기서 재미있는 점! 문자가 사라졌다는 건 에이가 일 센티미터든 일 미터든 언제나 스물네 개라는 뜻이에요. // Here is the fun part. The letter is gone, so it is always twenty-four, whether a is one centimetre or one metre.
$ 4 × 3 × 2 = 24 :: 직접 쌓아서 확인해 볼까요? 가로로 네 개, 세로로 세 개, 위로 두 층. 역시 스물네 개예요. // Let's check by stacking: four along, three across, two layers. Twenty-four again.
: 부피로 나눌 때는 각 모서리도 딱 나누어떨어지는지 꼭 보세요. 안 그러면 빈틈이 생겨서 실제로는 그만큼 못 넣어요. // When you divide volumes, also check that each edge divides evenly. If not, there are gaps and fewer boxes really fit.
: 부피끼리 나누면 문자가 사라지고 개수가 남는다. 컵으로 어항을 채울 때도 똑같이 써 보세요. // Divide volumes, the letters vanish and the count remains. Try the same idea with cups and a fish tank.
`;

  W.g2u3 = `
# 회원권은 몇 번부터 이득일까? // When does a membership pay off?
@ gr; -1,16,-10,130; P8,0; P5,30; p10,80; x10; y80 :: 파랑은 그냥 갈 때, 빨강은 회원일 때. 10번에서 만난다 // Blue: no membership. Red: member. They meet at 10 visits
k 5,3
~ 동네 스케이트장은 한 번에 8달러예요. 회원권을 30달러에 사면 한 번에 5달러만 내면 돼요. // The local rink costs $8 a visit. With a $30 membership each visit costs only $5.
~ 조금만 가면 회원권이 손해이고, 많이 가면 이득이에요. 그 갈림길은 어디일까요? // For a few visits the membership loses money, for many it saves. Where is the turning point?
? 몇 번 이상 가야 회원권을 사는 것이 이득일까요? // From how many visits is the membership cheaper?
- 간 횟수를 x로 놓고 두 요금을 식으로 쓴다 // Let x be the visits and write both costs
- "이득"을 부등호로 바꾼다 // Turn "cheaper" into an inequality sign
- 풀고 나서 횟수는 자연수임을 생각한다 // Solve, then remember visits are whole numbers
> 8x > 30 + 5x :: 그냥 낸 돈이 회원 요금보다 커야 이득 // The usual cost must be more than the member cost
> 8x − 5x > 30 :: 5x를 왼쪽으로 옮긴다 // Move 5x to the left
> 3x > 30 :: 한 번에 3달러씩 아낀다는 뜻 // Each visit saves $3
> x > 10 :: 양수 3으로 나누므로 방향은 그대로 // Dividing by positive 3 keeps the direction
> 11번 이상 || 11 visits or more :: 10번이면 똑같으므로 11번부터 이득 // At 10 they are equal, so 11 is the first gain
^ 10번: 80과 80. 11번: 88과 85. 맞아요! // 10 visits: 80 and 80. 11 visits: 88 and 85. Correct!
? 택배 회사 A는 한 상자에 6달러, B는 가입비 14달러에 한 상자 4달러예요. 몇 상자부터 B가 쌀까요? // Courier A charges $6 a box. B charges $14 to join and $4 a box. From how many boxes is B cheaper?
> 6x > 14 + 4x :: A의 요금이 더 커야 한다 // A must cost more
> 2x > 14, x > 7 :: 8상자부터 // From 8 boxes
? 입장료는 10달러이고 20명 이상 단체는 20% 할인돼요. 20명이 안 되어도 20명분 단체표를 살 수 있다면, 몇 명부터 그 편이 쌀까요? // Entry is $10, with 20% off for groups of 20 or more. A smaller group may still buy 20 group tickets. From how many people is that cheaper?
> 20 × 8 = 160 :: 단체표 20장의 값. 한 장은 10 × 0.8 = 8 // The price of 20 group tickets at 10 × 0.8 = 8 each
> 10x > 160 :: 그냥 사는 값이 더 커야 한다 // Buying separately must cost more
> x > 16 :: 17명부터 // From 17 people
! x > 10 이므로 답은 10번이다 :: 10은 들어가지 않는다. 가장 작은 자연수는 11이다 // x > 10, so the answer is 10 :: 10 is not included. The smallest whole number is 11
* 두 요금을 식으로 쓰고 부등호로 이으면 갈림길이 보인다. // Write both costs, join them with an inequality, and the turning point appears.
---
: 회원권 사면 싸다는데, 정말일까요? 한두 번 가고 말 거라면 오히려 손해죠. 몇 번부터 이득인지 정확히 따져 봅시다. // They say a membership saves money. Really? If you go only once or twice, you lose. Let's find exactly when it pays.
$ 8x :: 엑스 번 간다고 해요. 회원권이 없으면 한 번에 팔 달러씩, 팔엑스 달러를 내요. // Say you go x times. Without a membership you pay eight dollars each time: eight x.
$ 30 + 5x :: 회원이면 처음에 삼십 달러를 내고, 갈 때마다 오 달러씩이에요. // A member pays thirty dollars first, then five each time.
$ 8x > 30 + 5x :: 이득이라는 말은 그냥 낸 돈이 더 많다는 뜻이에요. 그래서 이렇게 부등호를 씁니다. // Paying off means the usual cost is bigger. So the sign goes this way.
? 풀기 전에 생각해 봐요. 한 번 갈 때마다 삼 달러를 아끼는데, 처음 낸 삼십 달러를 되찾으려면 몇 번 가야 할까요? // Think before solving. You save three dollars each visit. How many visits to win back the thirty dollars?
$ 3x > 30, x > 10 :: 열 번이죠! 식을 풀어도 똑같아요. 삼엑스가 삼십보다 크니 엑스는 십보다 커요. // Ten! The algebra agrees: three x is more than thirty, so x is more than ten.
$ x = 11 :: 그런데 답은 열한 번이에요. 열 번째에는 양쪽이 팔십 달러로 똑같아서 아직 이득이 아니거든요. // But the answer is eleven. At ten visits both cost eighty dollars, so there is no gain yet.
: 부등식 문제에서 마지막 한 걸음이 제일 중요해요. 경계가 들어가는지, 자연수여야 하는지 꼭 물어보세요. // In inequality problems the last step matters most. Ask if the boundary counts, and if the answer must be a whole number.
: 통신 요금, 구독 서비스, 택배까지 모두 이 방법으로 비교할 수 있어요. 오늘 집에서 하나 찾아보세요. // Phone plans, subscriptions, couriers: you can compare them all this way. Find one at home today.
# 마지막 시험에서 몇 점이 필요할까? // What do I need on the last test?
@ ce; 78,85,80,? :: 네 번의 평균이 82점 이상이 되려면 // The mean of four tests must be at least 82
k 5,1
~ 이번 학기 수학 시험은 네 번이에요. 지금까지 78점, 85점, 80점을 받았어요. // There are four math tests this term. So far the marks are 78, 85 and 80.
~ 평균 82점 이상을 목표로 세웠어요. // The goal is a mean of at least 82.
? 마지막 시험에서 몇 점 이상 받아야 할까요? // What mark is needed on the last test?
- 모르는 점수를 x라 한다 // Call the unknown mark x
- 평균 = 합 ÷ 개수로 식을 쓴다 // Use mean = total ÷ number
- "이상"은 등호가 있는 부등호로 쓴다 // "At least" needs a sign that includes equality
> {78 + 85 + 80 + x|4} ≥ 82 :: 평균이 82 이상 // The mean is at least 82
> 243 + x ≥ 328 :: 양변에 4를 곱한다 // Multiply both sides by 4
> x ≥ 85 :: 243을 뺀다 // Subtract 243
> 85점 이상 || at least 85 :: 85점도 목표를 이룬다 // 85 itself reaches the goal
^ (78 + 85 + 80 + 85) ÷ 4 = 328 ÷ 4 = 82 // (78 + 85 + 80 + 85) ÷ 4 = 328 ÷ 4 = 82
? 두 번의 시험에서 88점, 91점을 받았어요. 세 번의 평균이 90점 이상이려면 세 번째에 몇 점 이상이어야 할까요? // Two tests gave 88 and 91. What third mark makes the mean of three at least 90?
> 88 + 91 + x ≥ 270 :: 90 × 3 = 270 // 90 × 3 = 270
> x ≥ 91 :: 179를 뺀다 // Subtract 179
? 학기 성적은 과제 60%, 기말시험 40%예요. 과제가 80점일 때 학기 성적이 85점 이상이려면 기말시험은 몇 점 이상이어야 할까요? (점수는 자연수) // The final mark is 60% coursework and 40% exam. With 80 in coursework, what whole-number exam mark gives at least 85?
> 0.6 × 80 + 0.4x ≥ 85 :: 비중을 곱해서 더한다 // Multiply by the weights and add
> 0.4x ≥ 37 :: 48을 뺀다 // Subtract 48
> x ≥ 92.5 :: 0.4로 나눈다 // Divide by 0.4
> 93점 이상 || at least 93 :: 자연수이므로 올린다 // Round up to a whole number
! 82 × 3 − 243 으로 구한다 :: 시험은 모두 네 번이므로 82 × 4 − 243 이다 // Use 82 × 3 − 243 :: There are four tests, so use 82 × 4 − 243
* 목표 평균 × 전체 횟수 = 필요한 총점. 모자란 만큼이 답이다. // Target mean × number of tests = total needed. The shortfall is the answer.
---
: 시험이 하나 남았어요. 평균 팔십이 점을 넘기려면 몇 점을 받아야 할까? 이런 고민, 한 번쯤 해 봤죠? // One test is left. What mark do I need to reach an average of eighty-two? You have surely wondered this before.
$ 78, 85, 80, x :: 모르는 점수를 엑스라고 하고 네 칸을 채워 놓아요. // Call the unknown mark x and line up all four.
$ {78 + 85 + 80 + x|4} ≥ 82 :: 평균은 모두 더해서 개수로 나눈 값이죠. 이상이라는 말에는 같다도 들어가니까 등호가 붙은 부등호를 써요. // A mean is the total divided by the number. At least includes equal, so the sign carries a line under it.
? 지금까지의 시험은 세 번인데, 왜 사로 나눌까요? // We have written three tests so far. Why divide by four?
: 목표가 네 번의 평균이니까요. 아직 안 본 시험도 한 자리를 차지해요. 여기서 삼으로 나누는 실수가 아주 많아요. // Because the goal is the mean of four tests. The one you have not written yet still counts. Dividing by three is a very common slip.
$ 243 + x ≥ 328 :: 양변에 사를 곱해요. 삼백이십팔은 팔십이 점짜리 네 장, 그러니까 필요한 총점이에요. // Multiply both sides by four. Three hundred twenty-eight is four lots of eighty-two: the total you need.
$ x ≥ 85 :: 이미 모은 점수가 이백사십삼 점이니 모자란 것은 팔십오 점. 팔십오 점 이상이면 성공입니다. // You already have two hundred forty-three, so you are eighty-five short. Eighty-five or more does it.
: 다르게도 볼 수 있어요. 팔십이에서 사 점 모자라고, 삼 점 남고, 이 점 모자라니까 모두 삼 점이 빚이에요. 그래서 팔십이보다 삼 점 더, 팔십오 점이죠. // Here is another way to see it. Compared with eighty-two you are four under, three over, two under: three points in debt. So you need three more than eighty-two, which is eighty-five.
: 필요한 총점을 먼저 구하고 모자란 만큼을 찾는다. 공부 계획을 세울 때 꼭 써 보세요. // Find the total you need, then the shortfall. Use it when you plan your studying.
# 제시간에 돌아올 수 있는 거리 // How far can we go and still be back?
@ tb; ,거리//km,시속//km per h,시간//hours/가기//out,x,3,{x|3}/오기//back,x,4,{x|4} :: 시간 = 거리 ÷ 속력. 두 시간의 합이 {7|4} 을 넘지 않게 // Time = distance ÷ speed. The two times must not add to more than {7|4}
k 5,3
~ 가족이 산책로를 걸어요. 갈 때는 오르막이라 시속 3 km, 같은 길을 돌아올 때는 내리막이라 시속 4 km로 걸어요. // A family walks a trail. Uphill going out they walk 3 km/h, and downhill coming back 4 km/h on the same path.
~ 1시간 45분 안에 출발한 곳으로 돌아와야 해요. // They must be back within 1 hour 45 minutes.
? 최대 몇 km 떨어진 곳까지 갔다 올 수 있을까요? // What is the greatest distance they can go?
- 거리를 x km라 하고 시간 = 거리 ÷ 속력을 쓴다 // Let the distance be x km and use time = distance ÷ speed
- 1시간 45분을 시간으로 바꾼다 // Change 1 h 45 min into hours
- 두 시간의 합이 제한 시간 이하라는 식을 푼다 // Solve: the two times add to at most the limit
> 1시간 45분 = {7|4} 시간 || 1 h 45 min = {7|4} h :: 45분은 {3|4} 시간 // 45 minutes is {3|4} of an hour
> {x|3} + {x|4} ≤ {7|4} :: 가는 시간 + 오는 시간 // Time out + time back
> 4x + 3x ≤ 21 :: 양변에 12를 곱한다 // Multiply both sides by 12
> 7x ≤ 21, x ≤ 3 :: 최대 3 km // At most 3 km
^ 갈 때 1시간, 올 때 {3|4} 시간: 합이 꼭 1시간 45분 // 1 h out and {3|4} h back: exactly 1 h 45 min
? 시속 4 km로 가게에 갔다가 같은 속력으로 돌아와요. 가게에서 15분을 쓰고 1시간 안에 돌아오려면 가게는 몇 km 이내여야 할까요? // You walk to a shop and back at 4 km/h and spend 15 minutes there. To be back within an hour, how far can the shop be?
> {x|4} + {x|4} + {1|4} ≤ 1 :: 15분은 {1|4} 시간 // 15 minutes is {1|4} hour
> {x|2} ≤ {3|4} :: {1|4} 을 뺀다 // Subtract {1|4}
> x ≤ 1.5 :: 1.5 km 이내 // Within 1.5 km
? 10% 소금물 200 g에 물을 넣어 8% 이하로 만들려면 물을 몇 g 이상 넣어야 할까요? // How much water must be added to 200 g of 10% salt water to make it 8% or less?
> 200 × 0.1 = 20 (g) :: 소금의 양은 변하지 않는다 // The salt does not change
> 20 ≤ 0.08(200 + x) :: 새 소금물의 8% 이하 // At most 8% of the new amount
> 20 ≤ 16 + 0.08x :: 괄호를 푼다 // Expand
> x ≥ 50 :: 4 ÷ 0.08 = 50 // 4 ÷ 0.08 = 50
! 1시간 45분 = 1.45시간 :: 45분은 {45|60} = 0.75시간이므로 1.75시간이다 // 1 h 45 min = 1.45 h :: 45 minutes is {45|60} = 0.75 h, so it is 1.75 h
* 단위를 시간으로 맞추고, 걸린 시간의 합을 제한과 비교한다. // Match the units, then compare the total time with the limit.
---
: 산책을 나갔다가 해가 지기 전에 돌아와야 해요. 어디까지 가도 될까요? 등산할 때는 정말 중요한 계산이에요. // You go for a walk and must be back before dark. How far can you go? On a real hike this matters a lot.
$ 시간 = {거리|속력} || time = {distance|speed} :: 열쇠는 이 식이에요. 십이 킬로미터를 시속 삼 킬로미터로 걸으면 네 시간, 나누기라는 걸 바로 알 수 있죠. // This is the key. Walk twelve kilometres at three kilometres an hour and it takes four hours. So you divide.
$ {x|3}, {x|4} :: 거리를 엑스라고 하면 갈 때는 삼분의 엑스 시간, 올 때는 사분의 엑스 시간이에요. // If the distance is x, going takes x over three hours and coming back takes x over four.
? 한 시간 사십오 분은 몇 시간일까요? 일 점 사오 시간이라고 하면 될까요? // How many hours is one hour forty-five minutes? Is it one point four five?
$ 45분 = {45|60} = {3|4} 시간 || 45 min = {45|60} = {3|4} h :: 안 돼요! 한 시간은 백 분이 아니라 육십 분이니까요. 사십오 분은 사분의 삼 시간, 그래서 모두 사분의 칠 시간입니다. // No! An hour has sixty minutes, not a hundred. Forty-five minutes is three quarters, so the total is seven quarters of an hour.
$ {x|3} + {x|4} ≤ {7|4} :: 가는 시간과 오는 시간을 더해서 사분의 칠을 넘지 않게 해요. // Time out plus time back must not go over seven quarters.
$ 4x + 3x ≤ 21, x ≤ 3 :: 분모를 없애려고 십이를 곱해요. 칠엑스는 이십일 이하, 엑스는 삼 이하. 최대 삼 킬로미터까지 갈 수 있어요. // Multiply by twelve to clear the fractions. Seven x is at most twenty-one, so x is at most three. Three kilometres is the limit.
: 확인해 볼까요? 삼 킬로미터면 갈 때 한 시간, 올 때 사십오 분. 정말 딱 맞네요. // Let's check. Three kilometres takes one hour out and forty-five minutes back. A perfect fit.
: 실제로는 쉬는 시간도 넣어야 안전해요. 쉬는 시간은 왼쪽에 그냥 더하면 됩니다. 식은 상황에 맞게 고쳐 쓰는 거예요. // In real life, allow for a rest too. Just add it on the left side. You shape the equation to fit the situation.
`;

  W.g2u4 = `
# 표를 몇 장씩 팔았을까? // How many tickets of each kind?
@ tb; ,장수//number,한 장//each/어른//adult,x,$15/청소년//youth,y,$9/합계//total,12,$132 :: 장수로 식 하나, 돈으로 식 하나 // One equation from the number, one from the money
k 1,3
~ 연극 표를 12장 팔아 132달러를 받았어요. 어른 표는 15달러, 청소년 표는 9달러예요. // Twelve theatre tickets brought in $132. Adult tickets cost $15 and youth tickets $9.
~ 그런데 어른 표와 청소년 표를 각각 몇 장 팔았는지 적어 두지 않았어요! // But nobody wrote down how many of each were sold!
? 어른 표와 청소년 표는 각각 몇 장 팔렸을까요? // How many adult and youth tickets were sold?
- 모르는 두 가지를 x와 y로 놓는다 // Name the two unknowns x and y
- 장수의 합과 돈의 합으로 식을 두 개 만든다 // Make one equation for the number and one for the money
- 한 문자를 없앤다 // Eliminate one letter
> x + y = 12 :: 장수의 합 // The number of tickets
> 15x + 9y = 132 :: 받은 돈의 합 // The money
> 9x + 9y = 108 :: 첫 식에 9를 곱해 y의 계수를 맞춘다 // Multiply the first by 9 to match the y terms
> 6x = 24, x = 4 :: 두 식을 빼면 y가 사라진다 // Subtract and y disappears
> y = 8 :: 12 − 4 // 12 − 4
^ 4 + 8 = 12, 15 × 4 + 9 × 8 = 60 + 72 = 132 // 4 + 8 = 12 and 15 × 4 + 9 × 8 = 60 + 72 = 132
? 농구 경기에서 2점 슛과 3점 슛을 합해 11개 넣어 26점을 얻었어요. 각각 몇 개일까요? // A player makes 11 baskets, some worth 2 and some worth 3, for 26 points. How many of each?
> x + y = 11, 2x + 3y = 26 :: 개수와 점수 // The number and the points
> 2x + 2y = 22 → y = 4 :: 첫 식에 2를 곱해 뺀다 // Double the first equation and subtract
> x = 7 :: 2점 7개, 3점 4개 // Seven 2s and four 3s
? 20문제 퀴즈에서 맞히면 5점을 얻고 틀리면 2점을 잃어요. 모두 답해서 65점을 받았다면 몇 문제를 맞혔을까요? // In a 20-question quiz a right answer earns 5 points and a wrong one loses 2. Someone who answered all of them scored 65. How many were right?
> x + y = 20, 5x − 2y = 65 :: 잃는 점수는 빼기 // Lost points are subtracted
> 2x + 2y = 40 :: 첫 식에 2를 곱한다 // Double the first equation
> 7x = 105, x = 15 :: 두 식을 더하면 y가 사라진다 // Add and y disappears
! x + y = 132 :: 132는 장수가 아니라 돈이다. 장수의 합은 12이다 // x + y = 132 :: 132 is money, not tickets. The tickets add to 12
* 모르는 것이 둘이면 식도 둘: 개수로 하나, 값으로 하나. // Two unknowns need two equations: one for the count, one for the value.
---
: 연극이 끝나고 돈을 세어 보니 백삼십이 달러예요. 그런데 어른 표와 청소년 표를 몇 장씩 팔았는지 아무도 적지 않았네요. 우리가 되찾아 줍시다. // After the play the cash box holds one hundred thirty-two dollars. But nobody noted how many adult and youth tickets were sold. Let's recover it.
$ x + y = 12 :: 어른 표를 엑스 장, 청소년 표를 와이 장이라고 해요. 모두 열두 장이라는 것이 첫 번째 단서예요. // Let x be adult tickets and y youth tickets. Twelve in total is our first clue.
? 이 식 하나만으로 답을 알 수 있을까요? 한 장과 열한 장, 두 장과 열 장... 어때요? // Is this one equation enough? One and eleven, two and ten... what do you think?
$ 15x + 9y = 132 :: 후보가 너무 많죠. 그래서 두 번째 단서, 돈을 써요. 어른 표에서 십오엑스, 청소년 표에서 구와이 달러가 들어왔어요. // Too many answers fit. So use the second clue, the money: fifteen x from adults and nine y from youth.
$ 9x + 9y = 108 :: 이제 한 문자를 없앨 차례예요. 첫 식에 구를 곱하면 구와이가 똑같이 생겨요. 이것은 열두 장이 모두 청소년 표였다면 백팔 달러라는 뜻이기도 해요. // Now remove a letter. Multiply the first equation by nine and both have nine y. It also says: if all twelve were youth tickets, you would have one hundred eight dollars.
$ 6x = 24, x = 4 :: 빼면 육엑스는 이십사. 어른 표는 한 장에 육 달러씩 더 비싸니까, 더 들어온 이십사 달러는 어른 표 네 장 때문이에요. // Subtract: six x is twenty-four. An adult ticket costs six dollars more, so the extra twenty-four dollars came from four adult tickets.
$ y = 12 − 4 = 8 :: 나머지 여덟 장이 청소년 표네요. // The other eight are youth tickets.
: 꼭 두 식에 모두 넣어 확인하세요. 장수는 맞는데 돈이 틀리는 경우가 많거든요. 육십 더하기 칠십이는 백삼십이, 완벽해요. // Always check both equations. Often the count is right but the money is not. Sixty plus seventy-two is one hundred thirty-two. Perfect.
: 모르는 것이 둘이면 단서도 둘. 농구 점수에도 퀴즈 점수에도 그대로 쓸 수 있어요. // Two unknowns, two clues. It works for basketball scores and quiz marks as well.
# 강물의 빠르기 알아내기 // How fast is the river?
@ tb; ,시간//time,속력//speed/거슬러//up,3 h,x − y/따라//down,2 h,x + y :: 거리는 두 번 모두 24 km // The distance is 24 km both ways
k 1,3
~ 배가 24 km 떨어진 두 마을을 오가요. 강물을 거슬러 올라갈 때는 3시간, 따라 내려올 때는 2시간이 걸렸어요. // A boat travels between two towns 24 km apart: 3 hours against the current and 2 hours with it.
~ 배의 엔진은 늘 똑같이 돌았어요. 시간이 달라진 것은 오로지 강물 때문이에요. // The engine ran the same way all along. Only the river made the difference.
? 흐르지 않는 물에서의 배의 속력과 강물의 속력을 구하세요. // Find the boat's speed in still water and the speed of the river.
- 배의 속력을 x, 강물의 속력을 y로 놓는다 // Let x be the boat's speed and y the river's
- 거스르면 x − y, 따라가면 x + y // Against the current x − y, with it x + y
- 속력 = 거리 ÷ 시간으로 두 식을 만든다 // Use speed = distance ÷ time for both trips
> x − y = 24 ÷ 3 = 8 :: 거슬러 갈 때는 강물이 배를 민다 // The river pushes the boat back
> x + y = 24 ÷ 2 = 12 :: 따라갈 때는 강물이 배를 돕는다 // The river helps the boat along
> 2x = 20, x = 10 :: 두 식을 더하면 y가 사라진다 // Add and y disappears
> y = 2 :: 12 − 10 // 12 − 10
> 배 시속 10 km, 강물 시속 2 km || boat 10 km/h, river 2 km/h
^ 8 × 3 = 24, 12 × 2 = 24 // 8 × 3 = 24 and 12 × 2 = 24
? 비행기가 2400 km를 맞바람을 받으며 4시간, 뒷바람을 받으며 3시간에 날았어요. 바람의 속력은 얼마일까요? // A plane flies 2400 km in 4 hours against the wind and 3 hours with it. How fast is the wind?
> x − y = 600, x + y = 800 :: 거리 ÷ 시간 // Distance ÷ time
> 2y = 200, y = 100 :: 두 식을 빼면 x가 사라진다. 시속 100 km // Subtract and x disappears: 100 km/h
? 둘레가 2400 m인 호수를 두 사람이 같은 곳에서 동시에 출발해 돌아요. 반대 방향이면 12분 뒤에 만나고, 같은 방향이면 60분 뒤에 빠른 사람이 한 바퀴를 앞서 만나요. 두 사람의 분속을 구하세요. // Two people start together around a 2400 m lake. In opposite directions they meet after 12 minutes. In the same direction the faster one is a full lap ahead after 60 minutes. Find both speeds in m/min.
> 12x + 12y = 2400 → x + y = 200 :: 반대 방향: 걸은 거리의 합이 한 바퀴 // Opposite: the distances add to one lap
> 60x − 60y = 2400 → x − y = 40 :: 같은 방향: 차가 한 바퀴 // Same way: the difference is one lap
> x = 120, y = 80 :: 더해서 2x = 240 // Adding gives 2x = 240
! 올 때와 갈 때 배의 속력이 달라졌다 :: 배의 속력은 같고, 강물이 더해지거나 빠질 뿐이다 // The boat's own speed changed :: Its own speed is the same; the river is added or taken away
* 도와주면 더하고 막으면 뺀다: x + y 와 x − y. // Help is added, hindrance is subtracted: x + y and x − y.
---
: 무빙워크 위에서 걸어 본 적 있나요? 같은 걸음인데 앞으로 갈 때는 훨씬 빠르고, 거꾸로 걸으면 제자리인 것 같죠. 강 위의 배도 똑같아요. // Have you walked on a moving walkway? The same steps feel fast one way and almost still the other way. A boat on a river is just like that.
$ x − y, x + y :: 배의 속력을 엑스, 강물의 속력을 와이라고 해요. 거슬러 가면 강물만큼 빼고, 따라가면 강물만큼 더해요. // Let x be the boat and y the river. Against the current subtract y, with it add y.
$ 24 ÷ 3 = 8, 24 ÷ 2 = 12 :: 실제로 간 속력은 거리 나누기 시간이에요. 올라갈 때는 시속 팔, 내려올 때는 시속 십이 킬로미터. // Actual speed is distance over time: eight kilometres an hour going up, twelve coming down.
? 배가 혼자 힘으로 가는 속력은 팔과 십이 사이의 어디쯤일까요? // Somewhere between eight and twelve lies the boat's own speed. Where?
$ x − y = 8, x + y = 12 :: 두 식을 나란히 놓고 보면 와이의 부호가 반대예요. 더하기만 해도 와이가 사라지겠죠? // Put the equations side by side. The y terms have opposite signs, so simply adding removes y.
$ 2x = 20, x = 10 :: 이엑스는 이십, 엑스는 십. 정말 팔과 십이의 한가운데네요. 강물이 똑같은 만큼 더하고 뺐으니 당연한 일이에요. // Two x is twenty, so x is ten: exactly halfway between eight and twelve. Of course, since the river adds and takes the same amount.
$ y = 2 :: 가운데에서 떨어진 만큼, 시속 이 킬로미터가 강물의 속력입니다. // The distance from the middle, two kilometres an hour, is the river.
: 조심할 점! 올 때와 갈 때 배가 스스로 빨라지거나 느려진 게 아니에요. 바뀐 건 강물이 돕느냐 막느냐뿐이에요. // Be careful. The boat itself did not speed up or slow down. Only the river changed from hindering to helping.
: 비행기와 바람, 호수를 도는 두 사람도 모두 합과 차로 풀려요. 도와주면 더하고, 막으면 뺀다! // Planes and wind, or two people around a lake, all come down to a sum and a difference. Help adds, hindrance subtracts!
# 두 소금물을 섞어 원하는 농도로 // Mixing to get the strength you want
@ bar; 200:5%; 300:10% :: 두 소금물을 섞어 8% 500 g을 만든다 // Two solutions are mixed to make 500 g at 8%
k 1,4
~ 과학 실험에 8% 소금물 500 g이 필요해요. 그런데 과학실에는 5% 소금물과 10% 소금물밖에 없어요. // An experiment needs 500 g of 8% salt water, but the lab has only 5% and 10%.
? 두 소금물을 각각 몇 g씩 섞어야 할까요? // How many grams of each should be mixed?
- 5%를 x g, 10%를 y g 섞는다고 한다 // Mix x g of the 5% and y g of the 10%
- 전체 무게로 식 하나, 소금의 양으로 식 하나를 만든다 // One equation for the total mass, one for the salt
- 소수 계수를 정수로 고쳐 푼다 // Clear the decimals and solve
> x + y = 500 :: 소금물의 무게 // The mass of the mixture
> 0.05x + 0.1y = 500 × 0.08 = 40 :: 소금의 무게는 섞어도 그대로 // The salt is the same before and after
> 5x + 10y = 4000 :: 양변에 100을 곱한다 // Multiply both sides by 100
> 5y = 1500, y = 300 :: 첫 식 × 5인 5x + 5y = 2500을 뺀다 // Subtract 5x + 5y = 2500
> x = 200 :: 5%는 200 g, 10%는 300 g // 200 g of 5% and 300 g of 10%
^ 소금 10 + 30 = 40 g, 40 ÷ 500 = 8% // Salt 10 + 30 = 40 g, and 40 ÷ 500 = 8%
? 지방이 1%인 우유와 3.5%인 우유를 섞어 2% 우유 500 mL를 만들려면 각각 몇 mL씩 필요할까요? // How much 1% milk and 3.5% milk make 500 mL of 2% milk?
> x + y = 500, x + 3.5y = 1000 :: 둘째 식은 양변에 100을 곱한 것 // The second has been multiplied by 100
> 2.5y = 500, y = 200 :: 두 식을 뺀다 // Subtract
> x = 300 :: 1% 300 mL, 3.5% 200 mL // 300 mL of 1% and 200 mL of 3.5%
? 구리가 60%인 합금과 80%인 합금을 녹여 구리 65%인 합금 400 g을 만들어요. 각각 몇 g씩 필요할까요? // Alloys with 60% and 80% copper are melted into 400 g with 65% copper. How much of each?
> x + y = 400, 60x + 80y = 26000 :: 400 × 65 = 26000 // 400 × 65 = 26000
> 20y = 2000, y = 100 :: 첫 식 × 60 을 뺀다 // Subtract 60 times the first
> x = 300 :: 65는 60에 가까우니 60% 쪽이 더 많다 // 65 is closer to 60, so more of the 60% is used
! 0.05x + 0.1y = 8 :: 오른쪽도 소금의 무게여야 한다: 500 × 0.08 = 40 // 0.05x + 0.1y = 8 :: The right side must also be grams of salt: 500 × 0.08 = 40
* 섞기 문제는 전체의 양과 녹아 있는 것의 양, 두 저울을 쓴다. // Mixing problems use two scales: the total amount and the amount dissolved.
---
: 진한 주스와 묽은 주스를 섞어 딱 알맞은 맛을 만들어 본 적 있죠? 오늘은 감이 아니라 계산으로 딱 맞춰 봅시다. // Have you mixed strong and weak juice to get it just right? Today we do it by calculation instead of by taste.
$ x + y = 500 :: 오 퍼센트 소금물을 엑스 그램, 십 퍼센트를 와이 그램 섞어요. 첫 번째 저울은 전체 무게, 오백 그램입니다. // Mix x grams of the five percent and y grams of the ten percent. The first scale weighs everything: five hundred grams.
? 물과 섞이면 소금은 눈에 안 보이죠. 섞고 나서 소금의 양은 변했을까요? // Once dissolved, you cannot see the salt. Did its amount change?
$ 0.05x + 0.1y = 40 :: 그대로예요! 이것이 두 번째 저울이에요. 왼쪽은 두 그릇에 있던 소금, 오른쪽은 오백 그램의 팔 퍼센트인 사십 그램. // It did not! That is the second scale. On the left is the salt from both bowls, on the right is eight percent of five hundred: forty grams.
$ 5x + 10y = 4000 :: 소수는 헷갈리니 백을 곱해서 없애요. 오른쪽 사십에도 꼭 곱해야 해요. // Decimals are messy, so multiply by a hundred. Do not forget the forty on the right.
$ 5y = 1500, y = 300 :: 첫 식에 오를 곱해서 빼면 엑스가 사라지고, 와이는 삼백이에요. // Multiply the first equation by five and subtract. The x is gone and y is three hundred.
$ x = 200 :: 오 퍼센트는 이백 그램. 팔은 오보다 십에 더 가까우니까 십 퍼센트가 더 많이 들어가는 게 맞겠죠? // So two hundred grams of the five percent. Eight is closer to ten than to five, so using more of the ten percent makes sense.
: 이렇게 답의 크기를 짐작해 보면 실수를 금방 잡을 수 있어요. // Guessing the size of the answer like this catches mistakes quickly.
: 농도끼리 더하면 절대 안 돼요. 더할 수 있는 건 무게뿐이에요. 전체의 저울 하나, 소금의 저울 하나. 기억하세요! // Never add the percentages themselves. Only masses can be added. One scale for the whole, one for the salt. Remember that!
`;

  W.g2u5 = `
# 물탱크는 언제 비워질까? // When will the tank be empty?
@ gr; -3,37,-15,135; P-4,120; p8,88,(8,88); p0,120; p30,0; x30; y120 :: 1분마다 4 L씩 줄어드는 직선 // A line that drops 4 L every minute
k 2,3,5
~ 물 120 L가 든 탱크의 마개를 열었더니 물이 일정하게 빠져나가요. 8분 뒤에 재어 보니 88 L가 남았어요. // A tank holds 120 L. The plug is opened and water drains steadily. After 8 minutes 88 L are left.
? 남은 물의 양을 시간에 관한 식으로 나타내고, 탱크가 비는 시각을 구하세요. // Write the water left as a function of time and find when the tank is empty.
- 1분에 얼마씩 변하는지 구한다 (기울기) // Find the change per minute (the slope)
- 처음의 양을 찾는다 (y절편) // Find the starting amount (the y-intercept)
- 비었다는 것은 y = 0 이라는 뜻이다 (x절편) // Empty means y = 0 (the x-intercept)
> {88 − 120|8} = −4 :: 1분에 4 L씩 줄어든다 // It loses 4 L each minute
> y = −4x + 120 :: x는 분, y는 남은 물(L) // x in minutes, y in litres
> 0 = −4x + 120 :: 비었을 때 y = 0 // Empty: y = 0
> x = 30 :: 30분 뒤에 빈다 // It is empty after 30 minutes
^ 120 − 4 × 8 = 88, 120 − 4 × 30 = 0 // 120 − 4 × 8 = 88 and 120 − 4 × 30 = 0
? 길이 24 cm인 양초에 불을 붙였더니 3시간 뒤 18 cm가 되었어요. 몇 시간 뒤에 다 탈까요? // A 24 cm candle is 18 cm long after burning for 3 hours. After how many hours is it gone?
> {18 − 24|3} = −2 :: 1시간에 2 cm씩 짧아진다 // It shrinks 2 cm an hour
> y = −2x + 24 :: 처음 길이는 24 // It starts at 24
> x = 12 :: y = 0 일 때. 12시간 뒤 // When y = 0: after 12 hours
? 휴대폰 배터리가 20분 뒤 74%, 50분 뒤 56%였어요. 일정하게 줄어든다면 처음에는 몇 %였고, 20%가 되는 것은 몇 분 뒤일까요? // A phone battery shows 74% after 20 minutes and 56% after 50 minutes. If it drops steadily, what was it at first, and when does it reach 20%?
> {56 − 74|50 − 20} = −0.6 :: 두 점 사이의 기울기 // The slope between the two points
> 74 = −0.6 × 20 + b, b = 86 :: 처음에는 86% // It started at 86%
> 20 = −0.6x + 86, x = 110 :: 110분 뒤 // After 110 minutes
! 물이 줄어드니 x도 줄어든다 :: 시간 x는 늘어나고 물 y가 줄어든다. 그래서 기울기가 음수이다 // The water drops, so x drops :: Time x grows while water y drops, so the slope is negative
* 일정하게 변하면 직선이다: 기울기는 빠르기, y절편은 처음. // Steady change is a straight line: slope is the rate, y-intercept is the start.
---
: 욕조의 마개를 뽑아 놓고 언제 다 빠지나 기다려 본 적 있죠? 두 번만 재어 보면 기다리지 않고도 알 수 있어요. // Have you ever pulled the bath plug and waited? Measure just twice and you can know without waiting.
$ (0, 120), (8, 88) :: 처음에 백이십 리터, 팔 분 뒤에 팔십팔 리터. 이 두 번의 측정이 그래프 위의 두 점이에요. // One hundred twenty litres at first, eighty-eight after eight minutes. These two measurements are two points on a graph.
$ {88 − 120|8} = −4 :: 팔 분 동안 삼십이 리터가 줄었으니 일 분에 사 리터씩이에요. 줄어드니까 마이너스를 붙여요. 이것이 기울기입니다. // Thirty-two litres in eight minutes is four litres a minute. It is going down, so it is negative. That is the slope.
$ y = −4x + 120 :: 처음 양에서 시간마다 사 리터씩 빼는 식이에요. 백이십이 와이절편, 그러니까 출발점이죠. // Start with one hundred twenty and take away four each minute. One hundred twenty is the y-intercept, the starting point.
? 탱크가 비었다는 말을 식으로 쓰면 무엇이 영일까요? 엑스일까요, 와이일까요? // Empty means something equals zero. Is it x or y?
$ 0 = −4x + 120, x = 30 :: 남은 물, 와이가 영이에요. 풀면 엑스는 삼십. 삼십 분 뒤에 빕니다. 그래프에서는 엑스축과 만나는 곳이에요. // The water left, y, is zero. Solve and x is thirty. It is empty after thirty minutes, where the graph meets the x-axis.
$ 0 ≤ x ≤ 30 :: 삼십 분이 지나면 이 식은 쓸 수 없어요. 물이 마이너스가 될 수는 없으니까요. 식을 쓸 수 있는 범위도 함께 생각해요. // After thirty minutes the formula no longer works, because water cannot be negative. Always think about where a formula applies.
: 하나 더! 정말로 일정하게 줄어드는지도 확인해야 해요. 그래야 직선을 믿고 앞일을 내다볼 수 있어요. // One more thing. Check that the change really is steady. Only then can you trust the line to predict.
: 기울기는 빠르기, 와이절편은 처음, 엑스절편은 끝. 직선 하나에 이야기가 다 들어 있네요. // The slope is the rate, the y-intercept the start, the x-intercept the end. One line tells the whole story.
# 섭씨와 화씨를 이어 주는 직선 // The line between °C and °F
@ gr; -50,120,-60,240; P1.8,32; p0,32; p100,212; x100; y32; y212 :: 물이 어는점과 끓는점, 두 점이 직선을 정한다 // Freezing and boiling water fix the line
k 5,1
~ 캐나다의 날씨는 섭씨로 말하지만 오븐은 화씨로 되어 있는 경우가 많아요. // Canadian weather is given in Celsius, but many ovens are marked in Fahrenheit.
~ 물은 0°C = 32°F에서 얼고 100°C = 212°F에서 끓어요. 두 눈금의 관계는 일차함수예요. // Water freezes at 0°C = 32°F and boils at 100°C = 212°F. The two scales are related by a linear function.
? 섭씨 x도를 화씨 y도로 바꾸는 식을 만들고, 오븐의 356°F가 섭씨 몇 도인지 구하세요. // Find the formula from x °C to y °F, and convert an oven setting of 356°F to Celsius.
- 아는 두 온도를 두 점으로 쓴다 // Write the two known temperatures as points
- 기울기와 y절편을 구한다 // Find the slope and the y-intercept
- y = 356 을 넣어 x를 구한다 // Put in y = 356 and solve for x
> (0, 32), (100, 212) :: (섭씨, 화씨) 순서 // In the order (Celsius, Fahrenheit)
> {212 − 32|100 − 0} = 1.8 :: 섭씨 1도에 화씨 1.8도씩 오른다 // Each 1°C is 1.8°F
> y = 1.8x + 32 :: y절편은 32 // The y-intercept is 32
> 356 = 1.8x + 32 :: y = 356 // y = 356
> 1.8x = 324, x = 180 :: 섭씨 180도 // 180°C
^ 1.8 × 180 + 32 = 324 + 32 = 356 // 1.8 × 180 + 32 = 324 + 32 = 356
? 오늘 기온이 25°C예요. 미국에 사는 친구에게 화씨로 알려 주세요. // Today is 25°C. Tell a friend in the United States in Fahrenheit.
> y = 1.8 × 25 + 32 :: x = 25 // x = 25
> y = 77 :: 화씨 77도 // 77°F
? 섭씨와 화씨의 숫자가 똑같아지는 온도가 있어요. 몇 도일까요? // At one temperature both scales show the same number. Which one?
> x = 1.8x + 32 :: y = x 인 곳을 찾는다 // Look for y = x
> −0.8x = 32 :: 1.8x를 왼쪽으로 옮긴다 // Move 1.8x to the left
> x = −40 :: −40°C = −40°F // −40°C = −40°F
! 화씨는 섭씨의 1.8배이다 :: 0도에서 이미 32만큼 다르므로 32를 더해야 한다 // Fahrenheit is 1.8 times Celsius :: They already differ by 32 at 0°C, so add 32
* 두 점만 알면 두 눈금을 이어 주는 직선의 식을 만들 수 있다. // Two known points are enough to link two scales by a line.
---
: 쿠키를 굽는데 레시피에는 백팔십 도, 오븐에는 삼백오십 도 근처 눈금이 있어요. 오븐이 이상한 걸까요? 아니에요. 단위가 다를 뿐이에요. // A cookie recipe says one hundred eighty degrees, but the oven dial goes past three hundred fifty. Is it broken? No, the units are different.
$ (0, 32), (100, 212) :: 우리가 확실히 아는 온도가 둘 있어요. 물이 어는 온도와 끓는 온도. 이것을 점으로 적어요. // We know two temperatures for sure: where water freezes and where it boils. Write them as points.
? 섭씨가 백 도 오를 때 화씨는 몇 도 오를까요? // When Celsius rises by a hundred, how much does Fahrenheit rise?
$ {212 − 32|100} = 1.8 :: 삼십이에서 이백십이까지, 백팔십 도 올라요. 그러니 섭씨 일 도에 화씨 일 점 팔 도씩입니다. // From thirty-two to two hundred twelve is one hundred eighty. So each degree Celsius is one point eight Fahrenheit.
$ y = 1.8x + 32 :: 섭씨 영 도일 때 이미 삼십이에서 출발하니까 삼십이를 더해요. 이 삼십이를 빼먹는 실수가 가장 많아요. // At zero Celsius it already starts at thirty-two, so add thirty-two. Forgetting it is the most common mistake.
$ 356 = 1.8x + 32 :: 이번에는 화씨를 알고 섭씨를 찾으니까 와이 자리에 삼백오십육을 넣어요. // Now we know Fahrenheit and want Celsius, so three hundred fifty-six goes in for y.
$ 1.8x = 324, x = 180 :: 먼저 삼십이를 빼고, 그다음에 일 점 팔로 나눠요. 딱 백팔십 도, 쿠키 온도네요! // Take away thirty-two first, then divide by one point eight. One hundred eighty: cookie temperature!
: 재미있는 사실 하나. 영하 사십 도에서는 두 눈금의 숫자가 똑같아요. 식에서 와이와 엑스를 같다고 놓으면 나와요. 직접 풀어 보세요. // A fun fact: at minus forty the two scales agree. Set y equal to x in the formula and you will find it. Try it.
: 두 점을 알면 직선을 알고, 직선을 알면 모든 온도를 바꿀 수 있어요. 환율도 신발 크기도 같은 생각으로 바꿔 보세요. // Know two points and you know the line. Know the line and you can convert anything, even currencies or shoe sizes.
# 어느 요금제가 나에게 맞을까? // Which phone plan suits me?
@ gr; -1,14,-8,82; P5,20; P2,35; p5,45; x5; y45 :: 파랑 A, 빨강 B. 두 직선이 만나는 곳이 갈림길 // Blue is A, red is B. They cross at the turning point
k 5,2
~ 요금제 A는 기본료 20달러에 1 GB마다 5달러, 요금제 B는 기본료 35달러에 1 GB마다 2달러예요. // Plan A is $20 plus $5 per GB. Plan B is $35 plus $2 per GB.
~ 어느 쪽이 싼지는 데이터를 얼마나 쓰느냐에 따라 달라요. // Which is cheaper depends on how much data you use.
? 두 요금이 같아지는 사용량을 구하고, 언제 어느 요금제가 유리한지 설명하세요. // Find the usage where the costs are equal, and explain when each plan is better.
- 두 요금을 일차함수로 쓴다 // Write both costs as linear functions
- 두 직선이 만나는 점을 구한다 // Find where the lines meet
- 만나는 점의 왼쪽과 오른쪽을 비교한다 // Compare the left and right of that point
> y = 5x + 20 (A) :: 기울기 5는 1 GB의 값 // The slope 5 is the price per GB
> y = 2x + 35 (B) :: 기본료가 비싸고 기울기는 작다 // A higher start but a gentler slope
> 5x + 20 = 2x + 35 :: 요금이 같을 때 // When the costs are equal
> 3x = 15, x = 5 :: 이때 y = 45 // Then y = 45
> 5 GB보다 적으면 A, 많으면 B || under 5 GB choose A, over 5 GB choose B :: 가파른 직선이 만나는 점 뒤에서 더 비싸진다 // After the crossing the steeper line costs more
^ 4 GB: A 40, B 43. 6 GB: A 50, B 47 // 4 GB: A 40, B 43. 6 GB: A 50, B 47
? 택시 A는 기본 4달러에 1 km마다 2달러, 택시 B는 기본 7달러에 1 km마다 1.5달러예요. 몇 km에서 요금이 같아질까요? // Taxi A is $4 plus $2 per km. Taxi B is $7 plus $1.50 per km. At what distance do they cost the same?
> 2x + 4 = 1.5x + 7 :: 요금이 같을 때 // When the costs are equal
> 0.5x = 3, x = 6 :: 6 km, 그때 요금은 16달러 // 6 km, costing $16
? 요금제 C는 데이터를 마음껏 쓰고 60달러예요. 요금제 B가 셋 중 가장 싼 것은 몇 GB에서 몇 GB 사이일까요? // Plan C is unlimited for $60. Between which amounts of data is plan B the cheapest of the three?
> 2x + 35 = 60, x = 12.5 :: B와 C가 같아지는 곳 // Where B equals C
> 5 < x < 12.5 :: 5 GB까지는 A, 12.5 GB부터는 C가 유리하다 // A wins up to 5 GB and C from 12.5 GB
! 기본료가 싼 A가 늘 유리하다 :: 기울기가 크면 많이 쓸수록 비싸진다 // A has the lower base fee, so it is always better :: A steeper slope costs more as you use more
* 두 직선이 만나는 점이 선택을 바꾸는 갈림길이다. // Where two lines cross, the better choice changes.
---
: 휴대폰 가게에서 두 요금제를 내밀어요. 하나는 기본료가 싸고, 하나는 데이터가 싸요. 어느 쪽을 골라야 할까요? // The phone shop offers two plans. One has a low base fee, the other has cheap data. Which should you take?
$ A: y = 5x + 20 :: 에이는 이십 달러에서 시작해서 일 기가에 오 달러씩 올라가요. 시작은 낮지만 가파른 직선이에요. // Plan A starts at twenty and climbs five dollars per gigabyte. A low start but a steep line.
$ B: y = 2x + 35 :: 비는 삼십오 달러에서 시작하지만 이 달러씩만 올라가요. 높이 시작해서 완만하게 가죠. // Plan B starts at thirty-five but climbs only two dollars. A high start and a gentle line.
? 가파른 직선이 아래에서 출발하면, 언젠가 완만한 직선을 만날까요? // If the steep line starts lower, will it ever meet the gentle one?
$ 5x + 20 = 2x + 35 :: 반드시 만나요. 그 점에서는 두 요금이 같으니 등호로 이어 줍니다. // It must. At that point the costs are equal, so join them with an equals sign.
$ x = 5, y = 45 :: 풀면 오 기가, 사십오 달러. 처음에 십오 달러 싸게 출발했지만 일 기가마다 삼 달러씩 따라잡혀서 다섯 번 만에 같아진 거예요. // Five gigabytes, forty-five dollars. A began fifteen dollars cheaper but lost three dollars per gigabyte, so it was caught after five.
$ x < 5 : A, x > 5 : B :: 오 기가보다 적게 쓰면 에이, 많이 쓰면 비. 정확히 오 기가라면 아무거나 골라도 돼요. // Use less than five and choose A, more and choose B. At exactly five either is fine.
: 그래서 답은 한마디로 말할 수 없어요. 내가 얼마나 쓰는지를 먼저 알아야 해요. 수학은 답을 고르는 기준을 만들어 주는 거예요. // So there is no single answer. You first need to know how much you use. Mathematics gives you the rule for choosing.
: 두 직선을 그리고 만나는 점을 찾는다. 앞으로 물건을 고를 때 꼭 써먹으세요. // Draw two lines and find where they cross. Use it the next time you have to choose.
`;
})(typeof window !== 'undefined' ? window : globalThis);
