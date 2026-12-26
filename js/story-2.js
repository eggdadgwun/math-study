/* 중2 공식의 유도 과정과 기원 이야기. 형식은 story-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.g2u1 = `
# 순환소수를 분수로 // Repeating decimal to fraction
@ con:2
> x = 0.272727… :: 끝없는 수에 x라는 이름을 붙인다. 이름이 있어야 계산할 수 있다 // Name the endless number x, so that we can calculate with it
> 순환마디 27은 2자리 || the block 27 has 2 digits :: 소수점을 두 칸 옮기면 묶음 하나가 통째로 앞으로 나온다 // Moving the point two places brings out one whole block
> 100x = 27.272727… :: 양쪽에 100을 곱했다. 소수점 아래는 여전히 272727… // Both sides times 100. After the point it is still 272727…
> 100x - x = 27.272727… - 0.272727… :: 아래위로 뺀다 // Subtract one from the other
> 27.272727… - 0.272727… = 27 :: 끝없는 꼬리가 모든 자리에서 똑같으므로 깨끗이 사라진다 // The endless tails match in every place and vanish
> 100x - x = 99x :: x가 100개에서 1개를 뺐다 // One hundred x’s minus one
> 99x = 27
> x = {27|99} :: 양쪽을 99로 나눈다. 9가 두 개인 까닭은 100 − 1 이기 때문 // Divide by 99. The two 9s come from 100 − 1
> x = {3|11} :: 9로 약분 // Reduce by 9
> 3 ÷ 11 = 0.2727… :: 거꾸로 나누어 확인 // Divide back to check
& 돛 달린 자동차를 만든 소수의 아버지 // The father of decimals and his car with sails
* 1600년쯤 네덜란드의 바닷가에서 놀라운 일이 벌어졌어요. 바퀴 달린 수레에 커다란 돛을 달고, 스무 명이 넘는 손님을 태운 채 말보다 빠르게 모래밭을 달린 거예요! 만든 사람은 시몬 스테빈. // Around 1600 something amazing raced along a Dutch beach: a carriage with wheels and huge sails, carrying more than twenty guests faster than horses! Its maker was Simon Stevin.
* 스테빈은 군대의 돈과 짐을 관리하는 일도 했는데, 분수 계산 때문에 모두가 골치를 앓았어요. "{7|16} 더하기 {5|12}? 으악!" 그래서 1585년, 얇은 책 "10분의 1"에서 모두를 구할 방법을 알렸지요. "10씩 나눈 자리를 쓰면 분수도 자연수처럼 계산할 수 있습니다!" // He also managed supplies for an army, where fractions drove everyone mad. “{7|16} plus {5|12}? Help!” In 1585 his thin book The Tenth told Europe the cure: use places that shrink by tens, and fractions add like whole numbers!
* 중국과 이슬람의 수학자들은 이미 비슷한 생각을 쓰고 있었지만, 유럽에 불을 붙인 건 이 책이었어요. 그런데 소수로 쓰자 새 수수께끼가 생겼지요. {1|3} 은 왜 끝나지 않을까? 그 끝없는 꼬리를 자르는 가위가 바로 위의 뺄셈이에요. // Chinese and Islamic mathematicians had used similar ideas before, but this book lit the fire in Europe. Decimals brought a new riddle: why does {1|3} never end? The subtraction above is the pair of scissors for that endless tail.
# 분모의 소인수가 2와 5뿐이면 유한소수 // Only 2s and 5s below → terminating
@ con:1
> 0.35 = {35|100} :: 끝나는 소수는 분모가 10, 100, 1000, … 인 분수이다 // A decimal that stops is a fraction over 10, 100, 1000, …
> 10 = 2 × 5
> 100 = 10 × 10 = 2^2 × 5^2 :: 10을 곱할 때마다 2와 5가 하나씩 늘어난다 // Each factor of 10 brings one 2 and one 5
> 10^n = 2^n × 5^n :: 그래서 10의 거듭제곱에는 2와 5가 똑같은 개수만큼 있다 // So a power of 10 has equally many 2s and 5s
> {1|20} = {1|2^2 × 5} :: 분모에 2는 둘, 5는 하나. 5가 하나 모자라다 // Two 2s but only one 5: a 5 is missing
> {1 × 5|2^2 × 5 × 5} = {5|100} = 0.05 :: 모자란 5를 위아래에 곱해 짝을 맞춘다. 끝! // Multiply top and bottom by the missing 5. Done!
> {1|3} = {□|10^n} ? :: 이번에는 3을 10의 거듭제곱으로 만들 수 있을까? // Can 3 be turned into a power of 10?
> 10^n = 3 × (무엇) ? || 10^n = 3 × (something) ? :: 그러려면 10^n 속에 3이 있어야 한다 // Then there would have to be a 3 inside 10^n
> 10^n에는 2와 5뿐 → 불가능 || 10^n has only 2s and 5s → impossible :: 소인수분해는 하나뿐이므로 3이 숨어 있을 곳이 없다 // Prime factorization is unique, so no 3 can hide there
> 기약분수의 분모가 2와 5뿐 ↔ 유한소수 || reduced denominator has only 2s and 5s ↔ terminating :: 약분해야 하는 까닭: 방해꾼 3이 분자와 지워질 수도 있으므로 // Why reduce first: a troublesome 3 might cancel with the top
& 손가락이 8개였다면 // If we had eight fingers
* 왜 하필 2와 5일까요? 답은 여러분의 손에 있어요. 손가락이 10개라서 사람들은 10씩 묶어 세었고, 10 = 2 × 5 니까요! // Why 2 and 5? Look at your hands. With ten fingers people counted in tens, and 10 = 2 × 5!
* 모두가 10을 쓴 건 아니에요. 미국 캘리포니아의 유키족은 손가락이 아니라 손가락 "사이"에 막대를 끼워 세었대요. 사이는 양손에 8개! 그래서 8씩 묶어 세었지요. 이 세계에서는 분모의 소인수가 2뿐일 때만 끝나요. // Not everyone used ten. The Yuki people of California counted the spaces between the fingers, not the fingers. There are 8, so they counted in eights! In their world only denominators made of 2s would stop.
* 바빌로니아 사람들은 60씩 묶었어요. 60 = 2^2 × 3 × 5 라서 {1|3} 도 딱 떨어졌지요. 시계를 보세요. {1|3} 시간은 정확히 20분! "끝나느냐 끝나지 않느냐"는 수의 성격이 아니라, 우리가 세는 방법의 성격이었던 거예요. // The Babylonians used sixty. Since 60 = 2^2 × 3 × 5, even {1|3} ended neatly. Look at a clock: {1|3} of an hour is exactly 20 minutes! Ending or not is less about the number than about how we count.
# 순환마디 앞에 다른 숫자가 있을 때 // When other digits come first
> x = 0.2777… :: 7이 되풀이되고, 2는 한 번만 나온다 // The 7 repeats; the 2 appears once
> 10x = 2.777… :: 2를 소수점 앞으로 내보냈다. 이제 뒤에는 꼬리 777…뿐 // Push the 2 in front of the point. Only the tail 777… is left behind it
> 100x = 27.777… :: 한 칸 더 옮겨도 꼬리는 여전히 777… // One more place, and the tail is still 777…
> 100x - 10x = 27.777… - 2.777… :: 꼬리가 같은 두 수를 뺀다. x를 그냥 빼면 꼬리가 달라 안 된다 // Subtract the two with equal tails. Plain x would not match
> 27.777… - 2.777… = 27 - 2 = 25 :: 분자의 "전체 − 앞부분"이 여기서 나온다 // Here is where “whole − first part” comes from
> 100x - 10x = 90x :: 분모의 90도 여기서! 100 − 10 = 90 // And here is the 90: 100 − 10 = 90
> 90x = 25
> x = {25|90} = {5|18} :: 5로 약분 // Reduce by 5
> 1000 - 10 = 990,  1000 - 100 = 900 :: 순환마디가 길면 9가, 앞부분이 길면 0이 늘어난다 // A longer block adds 9s; a longer first part adds 0s
& 1000까지의 역수를 모두 계산한 소년 // The boy who computed every reciprocal to 1000
* 230년쯤 전 독일에 계산을 너무나 사랑한 가난한 소년이 있었어요. 벽돌공의 아들 가우스예요. 그는 친구들이 노는 동안 이상한 취미에 빠졌지요. 1 ÷ 7, 1 ÷ 11, 1 ÷ 13, … 을 끝없이 나누어 순환마디를 적는 거예요. // Some 230 years ago a poor German boy loved calculating more than anything. He was Gauss, a bricklayer’s son. While others played he had an odd hobby: dividing 1 ÷ 7, 1 ÷ 11, 1 ÷ 13 … and writing down the repeating blocks.
* 그는 1000까지의 수에 대해 이런 표를 만들었다고 해요. 어떤 수는 순환마디가 짧고, 어떤 수는 수백 자리나 되었지요. "왜 {1|7} 은 6자리, {1|13} 도 6자리인데 {1|17} 은 16자리일까?" // He is said to have made such tables for numbers up to 1000. Some blocks were short, others hundreds of digits long. “Why do {1|7} and {1|13} have 6 digits, but {1|17} has 16?”
* 심심풀이처럼 보이던 이 표에서 그는 나머지의 규칙을 알아냈고, 스물네 살에 낸 책으로 "수론"이라는 학문을 새로 세웠어요. 지금 인터넷 쇼핑의 암호에도 그 규칙이 쓰인답니다. 쓸데없어 보이는 취미도 얕보면 안 돼요! // From that pastime he learned the laws of remainders, and his book at age 24 founded modern number theory. Those laws now guard online shopping. Never look down on a “useless” hobby!`;

  W.g2u2 = `
# a^m × a^n = a^(m + n) // a^m × a^n = a^(m + n)
@ con:0
> a^2 = a × a,  a^3 = a × a × a :: 거듭제곱의 뜻 그대로 풀어 쓴다 // Write out what a power means
> a^2 × a^3 = (a × a) × (a × a × a) :: 그대로 이어 붙인다 // Put them side by side
> = a × a × a × a × a :: 곱셈만 있으면 괄호는 없어도 된다 // With only multiplication, brackets are not needed
> = a^5 = a^(2 + 3) :: 세어 보면 2개 + 3개 // Count them: 2 + 3
> a^m × a^n = a^(m + n) :: m개와 n개를 이어 붙여도 똑같다 // The same with m and n of them
> (a^2)^3 = a^2 × a^2 × a^2 :: 이번에는 a^2 이 3번 // Now a^2 three times
> = a^(2 + 2 + 2) :: 방금 얻은 규칙으로 지수를 더한다 // Add the exponents with the rule just found
> = a^(2 × 3) = a^6 :: 같은 수를 여러 번 더하면 곱셈 // Adding the same number repeatedly is multiplying
> (ab)^3 = ab × ab × ab
> = (a × a × a) × (b × b × b) = a^3 b^3 :: 곱셈은 순서를 바꾸어도 되므로 끼리끼리 모은다 // Order does not matter, so gather like with like
& 우주를 모래로 가득 채우면? // What if you filled the universe with sand?
* 2200년 전 사람들은 "바닷가의 모래알은 셀 수 없이 많다"고 했어요. 아르키메데스는 빙긋 웃었지요. "셀 수 있습니다. 바닷가가 아니라 우주를 모래로 꽉 채워도요!" 그는 시라쿠사의 왕 겔론에게 이 이야기를 책으로 써 바쳤어요. // 2200 years ago people said the sands were beyond counting. Archimedes smiled: “They can be counted, even if sand filled the whole universe!” He wrote it up for King Gelon of Syracuse.
* 문제는 그때 그리스 숫자로는 만의 만 배쯤까지밖에 이름이 없었다는 거예요. 그래서 그는 큰 수를 묶고, 그 묶음을 또 묶는 방법을 만들었어요. 그러면서 "묶음의 곱은 단계를 더하면 된다"는 것을 알아냈지요. 바로 지수법칙이에요! // The trouble was that Greek number names ran out around ten thousand times ten thousand. So he built bundles, and bundles of bundles, and noticed that multiplying bundles just adds their levels. That is the exponent law!
* 그가 생각한 우주를 채우는 모래알은 지금의 표기로 10^63 개 정도예요. 0이 63개나 붙는 수를 이름 없던 시절에 다루었다니! 오른쪽 위의 작은 숫자는 한참 뒤인 1637년 데카르트의 책에서 자리를 잡았어요. // His answer, in today’s writing, is about 10^63 grains: a number with 63 zeros, handled before there was any way to write it! The small raised numbers became standard much later, with Descartes’ book of 1637.
# a^m ÷ a^n = a^(m − n) // a^m ÷ a^n = a^(m − n)
> a^5 ÷ a^2 = {a^5|a^2} :: 나눗셈을 분수로 쓴다. a는 0이 아니다 // Write the division as a fraction, with a not 0
> = {a × a × a × a × a|a × a} :: 풀어 쓴다 // Write it out
> {a|a} = 1 :: 위의 a 하나와 아래의 a 하나가 짝지어 1이 된다 // One a above pairs with one below to make 1
> = a × a × a = a^3 :: 두 쌍이 사라지고 위에 5 − 2 = 3개가 남는다 // Two pairs vanish, leaving 5 − 2 = 3 above
> m > n → a^(m - n) :: 위가 많으면 남는 것이 위에 있다 // More above: the rest stays above
> a^3 ÷ a^3 = {a × a × a|a × a × a} = 1 :: 개수가 같으면 모두 짝지어 1 // Equal numbers all pair up: 1
> a^2 ÷ a^5 = {a × a|a × a × a × a × a} :: 이번에는 아래가 더 많다 // Now there are more below
> = {1|a × a × a} = {1|a^3} :: 위에는 1이, 아래에 5 − 2 = 3개가 남는다 // 1 is left above and 5 − 2 = 3 below
> m < n → {1|a^(n − m)}
& 400년 동안 잠든 원고 // The manuscript that slept for 400 years
* 1484년 프랑스 리옹의 의사 니콜라 쉬케는 놀라운 원고를 썼어요. 문자를 거듭 곱한 횟수를 작은 숫자로 올려 쓰고, 심지어 0번 곱하기와 "음수 번" 곱하기까지 생각했지요! // In 1484 Nicolas Chuquet, a physician in Lyon, France, wrote an astonishing manuscript. He raised little numbers to count repeated multiplication, and even thought of multiplying zero times and a negative number of times!
* 하지만 원고는 인쇄되지 못했어요. 나중에 어떤 사람이 많은 부분을 베껴 자기 책에 넣었고, 진짜 원고는 도서관 어딘가에서 잠들었지요. 세상에 나온 것은 거의 400년이 지난 1880년이었어요. // It was never printed. Someone later copied large parts into his own book, while the real manuscript slept in a library. It was published only in 1880, almost 400 years later.
* 쉬케는 이런 이름도 지었어요. million 다음은 billion, trillion, quadrillion! 지금도 온 세계가 쓰는 말이죠. 지수에서 a^2 ÷ a^5 처럼 "빼면 음수가 되는" 경우의 비밀은 고등학교에서 만나요. 쉬케는 이미 알고 있었지만요. // He also used names that the world still uses: after million come billion, trillion, quadrillion! What happens when the subtraction goes negative, as in a^2 ÷ a^5, you will meet in high school. Chuquet already knew.`;

  W.g2u3 = `
# 양쪽에 같은 수를 더해도 그대로 // Adding the same keeps the order
> a < b → b - a > 0 :: "b가 더 크다"는 "b에서 a를 빼면 양수"라는 뜻이다 // “b is larger” means b minus a is positive
> (b + c) - (a + c) :: 양쪽에 c를 더한 뒤의 차이를 구해 본다 // Look at the difference after adding c to both
> = b + c - a - c :: 괄호를 푼다. 뒤 괄호의 부호가 모두 바뀐다 // Open the brackets; the second one flips its signs
> = b - a :: +c와 −c가 지워진다 // +c and −c cancel
> b - a > 0 이므로 a + c < b + c || b - a > 0, so a + c < b + c :: 차이가 그대로 양수이니 순서도 그대로 // The difference is still positive, so the order is unchanged
> c 대신 −c → a - c < b - c || use −c for c → a - c < b - c :: 빼는 것은 음수를 더하는 것. 같은 말이다 // Subtracting is adding a negative
> bc - ac = c × (b - a) :: 이제 양쪽에 c를 곱한 뒤의 차이. 분배법칙을 거꾸로 // Now the difference after multiplying by c
> c > 0 이면 (양수) × (양수) > 0 || if c > 0: positive × positive > 0
> a × c < b × c :: 양수를 곱해도 순서는 그대로 // A positive factor keeps the order
& 심장과 깃털의 저울 // The scale of the heart and the feather
* 고대 이집트 사람들은 죽은 뒤에 재판을 받는다고 믿었어요. 자칼 머리를 한 아누비스 신이 커다란 저울을 들고 나와요. 한쪽에는 그 사람의 심장, 다른 쪽에는 진실의 깃털 하나! // Ancient Egyptians believed in a trial after death. The jackal-headed god Anubis brings out a great scale: on one side your heart, on the other a single feather of truth!
* 거짓말을 많이 한 심장은 무거워서 저울이 기울고, 그러면 악어 머리의 괴물이 꿀꺽 삼켜 버린대요. 파피루스 그림에는 저울 옆에서 결과를 받아 적는 신까지 그려져 있어요. 재판을 기록으로 남긴 거죠. // A heart heavy with lies tips the scale, and a crocodile-headed monster gulps it down. The papyrus pictures even show a god beside the scale writing down the result, for the record.
* 이 저울이 바로 부등식이에요! 기울어진 저울의 양쪽에 똑같은 추를 하나씩 올려도 기운 방향은 그대로예요. 똑같이 덜어 내도 마찬가지고요. 그런데 "음수를 곱한다"는 마법을 부리면? 다음 카드에서 저울이 뒤집혀요! // That scale is an inequality! Put equal weights on both sides of a tilted scale and it still tilts the same way. But what if you cast the spell “multiply by a negative”? On the next card the scale flips!
# 음수를 곱하면 부등호가 뒤집힌다 // Multiplying by a negative flips it
@ con:0
> 2 < 5 → -2 > -5 :: 먼저 숫자로 본다. 큰 빚이 더 가난하다 // First with numbers: a bigger debt is poorer
> a < b :: 이제 어떤 수든 // Now any numbers
> a - a < b - a :: 양쪽에서 a를 뺀다. 빼기는 안전하다 // Subtract a from both sides; that is safe
> 0 < b - a
> 0 - b < b - a - b :: 이번에는 양쪽에서 b를 뺀다 // Now subtract b from both sides
> -b < -a :: 뒤집기를 쓴 적이 없는데 음수의 순서가 거꾸로 나왔다! // We never flipped anything, yet the negatives came out in reverse!
> -a > -b :: 오른쪽부터 읽은 것 // The same, read from the other end
> c가 양수 → -a × c > -b × c || c positive → -a × c > -b × c :: 양수를 곱하는 것은 안전하다 // A positive factor is safe
> a × (-c) > b × (-c) :: 그래서 어떤 음수를 곱해도 뒤집힌다 // So any negative factor flips it
& 신대륙으로 간 수학자의 악어 입 // The crocodile mouths of a sailor mathematician
* 1585년, 스물다섯 살의 영국 청년 토머스 해리엇은 배를 타고 대서양을 건넜어요. 아메리카에서 그는 원주민의 말을 배우고 동식물을 기록했지요. 그가 쓴 책에는 유럽 사람들이 낯설어하던 감자 비슷한 뿌리와 옥수수도 나와요. // In 1585 a 25-year-old Englishman, Thomas Harriot, crossed the Atlantic by ship. In America he learned the local people’s language and recorded plants and animals. His book describes maize and strange roots new to most English readers.
* 1609년에는 망원경으로 달을 보고 그림을 그렸어요. 유명한 갈릴레이보다 몇 달 빨랐지만, 그는 발표하지 않았어요. 해리엇은 놀라운 것을 많이 알아내고도 "나중에 책으로 내야지" 하고 미루는 사람이었거든요. // In 1609 he drew the Moon through a telescope, months before the famous Galileo, but never announced it. He kept discovering wonders and putting off publishing them.
* 그가 세상을 떠난 뒤 1631년에 나온 책에 < 와 > 가 등장해요. 벌어진 쪽이 큰 수! ≤ 와 ≥ 같은 기호는 약 100년 뒤 프랑스의 부게르가 썼어요. 그러니까 여러분, 좋은 것을 발견하면 미루지 말고 말하세요! // The signs < and > appeared in a book printed in 1631, after his death: the open side faces the larger number! Signs like ≤ and ≥ came about 100 years later from Bouguer of France. So if you discover something good, do not put off telling people!`;

  W.g2u4 = `
# 두 식을 더해도 되는 까닭 // Why we may add equations
@ con:1
> x + y = 7 :: 첫째 저울이 수평이다 // The first scale is level
> x - y = 3 :: 둘째 저울도 수평이다 // So is the second
> (x + y) + □ = 7 + □ :: 첫째 저울의 양쪽에 똑같은 것을 올려도 수평이다 // Put the same thing on both sides of the first scale: still level
> 왼쪽 □에 x - y, 오른쪽 □에 3 || left □: x - y, right □: 3 :: 둘째 식 덕분에 둘은 똑같은 무게이다! // Thanks to the second equation these weigh the same!
> (x + y) + (x - y) = 7 + 3 :: 그래서 식끼리 더해도 된다 // So equations may be added
> x + x + y - y = 10 :: 괄호를 풀고 모은다 // Open and collect
> 2x = 10 :: y가 지워졌다. 문자가 하나! // y has gone. One letter left!
> x = 5
> 5 + y = 7 → y = 2 :: 첫 식에 되돌려 넣는다 // Put it back into the first
> 5 - 2 = 3 :: 둘째 식에도 맞는지 확인 // Check with the second
& 잃어버린 별을 찾아라! // Find the lost planet!
* 1801년 1월 1일, 이탈리아의 천문학자 피아치가 새로운 천체 "세레스"를 발견했어요. 그런데 40일쯤 관측했을 때 세레스가 태양 쪽으로 숨어 버렸지요. 다시 나올 때 하늘 어디를 봐야 할까요? 온 유럽의 천문학자가 발을 동동 굴렀어요. // On January 1, 1801, the Italian astronomer Piazzi found a new object, Ceres. After about 40 days it slipped behind the glare of the Sun. Where in the sky would it come back? Astronomers all over Europe were desperate.
* 스물네 살 가우스가 몇 안 되는 관측 기록으로 방정식을 세우고 풀었어요. "여기를 보세요!" 그리고 그해 마지막 날, 세레스는 정말 그가 말한 자리 가까이에서 나타났어요. 가우스는 하루아침에 스타가 되었지요. // Gauss, aged 24, set up equations from the few observations and solved them. “Look here!” On the last day of that year, Ceres appeared close to where he had said. He was famous overnight.
* 그가 다른 소행성의 길을 계산할 때 문자를 하나씩 지워 나간 방법이 지금 "가우스 소거법"이라 불려요. 하지만 원조는 따로 있어요. 2000년쯤 전 중국의 "구장산술"이 대나무 막대를 네모나게 늘어놓고 똑같이 풀었거든요. 그 장의 이름이 "방정(方程)", 방정식이라는 말의 고향이에요! // When he tracked another asteroid he removed letters one by one, a method now called Gaussian elimination. But the original is older: the Chinese Nine Chapters, about 2000 years ago, did the same with bamboo rods in a square array. That chapter’s name, fangcheng, is where the Korean word for “equation” comes from!
# 해가 없거나 끝없이 많은 경우 // No solution, or endlessly many
> x + y = 2,  2x + 2y = 4 :: 첫 번째 사건. 단서 두 개를 견주어 보자 // Case one: compare the two clues
> 2 × (x + y) = 2 × 2 :: 첫 식의 양쪽을 2배 // Double both sides of the first
> 2x + 2y = 4 :: 둘째 식과 글자까지 똑같다! // Exactly the second equation!
> 단서는 사실 하나 || there is really only one clue
> x = 0 → y = 2,  x = 1 → y = 1,  x = 2 → y = 0, … :: x를 마음대로 골라도 y가 따라온다 → 해가 무수히 많다 // Choose any x and y follows: endlessly many
> x + y = 2,  2x + 2y = 5 :: 두 번째 사건 // Case two
> 2x + 2y = 4 :: 첫 식을 2배 // Double the first
> 4 = 5 ? :: 왼쪽은 똑같은데 오른쪽이 4와 5. 동시에 참일 수 없다 // The same left side equals both 4 and 5. Impossible
> 해가 없다 || no solution
> y = -x + 2,  y = -x + {5|2} :: 직선으로 보면 기울기가 같고 높이만 다르다 → 평행선 // As lines: same slope, different heights → parallel
& 앨리스의 작가가 여왕에게 보낸 책 // What Alice’s author sent the Queen
* "이상한 나라의 앨리스"를 쓴 루이스 캐럴은 사실 옥스퍼드 대학의 수학 선생님이었어요. 진짜 이름은 찰스 도지슨. 토끼 굴과 말하는 고양이 이야기를 쓰면서, 낮에는 학생들에게 방정식을 가르쳤지요. // Lewis Carroll, author of Alice in Wonderland, was really a mathematics teacher at Oxford named Charles Dodgson. By day he taught equations; otherwise he wrote about rabbit holes and grinning cats.
* 이런 전설이 있어요. 앨리스를 읽고 반한 빅토리아 여왕이 "다음 책도 꼭 보내 주시오"라고 했더니, 얼마 뒤 도착한 책은… "행렬식에 관한 초보적인 이론"! 연립방정식의 해가 하나인지, 없는지, 무수히 많은지 알아내는 수학책이었대요. // Legend says Queen Victoria adored Alice and asked for his next book. What arrived was… An Elementary Treatise on Determinants, a maths book about when a system has one solution, none, or endlessly many!
* 캐럴은 "그런 일은 없었다"고 손을 내저었어요. 하지만 그 책은 1867년에 정말로 나왔답니다. "4 = 5"처럼 말이 안 되는 결과가 나오면 해가 없다니, 이상한 나라에 딱 어울리는 수학 아닌가요? // Carroll himself denied it ever happened. But the book is real, from 1867. An answer like “4 = 5” meaning “no solution”: is that not perfect maths for Wonderland?`;

  W.g2u5 = `
# 기울기 {y₂ − y₁|x₂ − x₁} // Slope {y₂ − y₁|x₂ − x₁}
@ slope
> y = ax + b :: a가 "x가 1 늘 때 y가 느는 양"인지 확인해 보자 // Check that a is what y gains when x grows by 1
> x 대신 x + 1: a(x + 1) + b = ax + a + b || put x + 1: a(x + 1) + b = ax + a + b
> (ax + a + b) - (ax + b) = a :: 정말 a만큼 늘었다. x가 무엇이든! // It really gains a, whatever x is!
> y₁ = ax₁ + b :: 직선 위의 한 점 (x₁, y₁) // One point on the line
> y₂ = ax₂ + b :: 직선 위의 다른 점 (x₂, y₂) // Another point on it
> y₂ - y₁ = (ax₂ + b) - (ax₁ + b) :: 아래위로 뺀다 // Subtract
> = ax₂ + b - ax₁ - b :: 괄호를 푼다 // Open the brackets
> = ax₂ - ax₁ :: b가 지워진다. 높이가 어디서 시작하든 기울기와 상관없다 // b cancels: the starting height does not matter
> = a(x₂ - x₁) :: 공통인 a를 묶는다 // Take out the common a
> a = {y₂ - y₁|x₂ - x₁} :: 두 점의 x가 다르므로 x₂ − x₁ 로 나눌 수 있다 // The x’s differ, so we may divide by x₂ − x₁
& 수학이 취미였던 판사님 // The judge whose hobby was maths
* 400년 전 프랑스 툴루즈에 페르마라는 판사가 살았어요. 낮에는 재판을 하고, 저녁에는 촛불 아래에서 수학을 풀었지요. 수학자가 직업이 아니었는데도 역사상 가장 위대한 수학자 가운데 한 명이 되었어요. // 400 years ago in Toulouse, France, lived a judge named Fermat. By day he heard cases; by candlelight he did mathematics. It was never his job, yet he became one of the greatest mathematicians ever.
* 데카르트가 침대에서 좌표를 생각하던 무렵, 페르마도 혼자서 똑같은 생각에 다다랐어요. "문자가 두 개인 식은 선을 하나 그린다. 1차식이라면 그 선은 곧다!" 1636년쯤의 일이에요. // Around the time Descartes was thinking of coordinates in bed, Fermat reached the same idea alone: an equation in two unknowns draws a line, and if it is of the first degree the line is straight! This was about 1636.
* 하지만 그는 책을 내지 않고 친구들에게 편지만 썼어요. "나는 증명을 알지만 여백이 좁아 적지 않겠다"는 장난 같은 메모도 남겨서, 후배들이 그 문제 하나를 푸는 데 350년이 넘게 걸렸답니다! // He published almost nothing and just wrote letters. He even left a teasing note that he had a proof but the margin was too narrow. It took others more than 350 years to settle that one problem!
# 직선의 식 y = ax + b // The line y = ax + b
@ con:0
> y = ax :: 원점을 지나는 정비례 직선에서 시작한다 // Start with a proportional line through the origin
> x = 1 → a,  x = 2 → 2a,  x = 3 → 3a
> 모든 점을 위로 b만큼 옮긴다 || move every point up by b :: x는 그대로 두고 높이만 b 커진다 // Keep x; just raise the height by b
> x = 1 → a + b,  x = 2 → 2a + b,  x = 3 → 3a + b
> y = ax + b :: 어느 x에서나 원래 높이 ax에 b를 더한 것 // At every x, the old height ax plus b
> x = 0 → y = a × 0 + b = b :: y축과 만나는 높이가 b. 그래서 b가 y절편 // It meets the y-axis at height b: the y-intercept
> 계단 높이는 여전히 a || each step still rises a :: 모두 똑같이 올렸으므로 계단 모양은 변하지 않는다 // Everything rose equally, so the stairs keep their shape
> y = 0 → 0 = ax + b → x = -{b|a} :: x축과 만나는 곳은 x절편 // Where it meets the x-axis: the x-intercept
& 그래프를 300년 먼저 그린 주교 // The bishop who drew graphs 300 years early
* 1350년쯤 프랑스에 니콜 오렘이라는 학자가 있었어요. 훗날 주교가 되고 왕의 선생님이 된 사람이에요. 그는 이상한 질문에 빠졌지요. "빠르기가 점점 변하는 것을 그림으로 그릴 수 없을까?" // Around 1350 there was a French scholar, Nicole Oresme, later a bishop and adviser to a king. He was caught by an odd question: could you draw a picture of changing speed?
* 그는 가로로 시간을 긋고, 순간마다 그때의 빠르기만큼 막대를 세웠어요. 막대 끝을 이으니 비스듬한 직선이 나타났지요! 데카르트보다 거의 300년이나 앞서 그래프를 그린 거예요. // He drew time as a horizontal line and at each moment stood a bar as tall as the speed. The tops made a slanting straight line! He had drawn a graph almost 300 years before Descartes.
* "함수"라는 이름은 그 뒤 1690년대에 라이프니츠와 베르누이가 쓰기 시작했고, f(x)라는 짧은 기호는 1734년 오일러가 썼어요. 그림이 먼저, 이름은 나중! 이해가 안 될 때는 여러분도 오렘처럼 막대부터 세워 보세요. // The word “function” came in the 1690s with Leibniz and Bernoulli, and the short f(x) with Euler in 1734. Picture first, name later! When you are stuck, stand up some bars like Oresme.
# 기울기가 같으면 평행 // Equal slopes are parallel
> y = ax + b,  y = ax + c  (b ≠ c) :: 기울기는 같고 y절편은 다른 두 직선 // Same slope, different y-intercepts
> 두 직선이 만난다고 해 보자 || suppose they do meet :: 믿지 않으면서 믿는 척한다 // Pretend to believe it
> 만나는 점에서는 y가 같다: ax + b = ax + c || at that point the y’s are equal: ax + b = ax + c
> ax + b - ax = ax + c - ax :: 양쪽에서 ax를 뺀다 // Subtract ax from both sides
> b = c :: 어? b와 c는 다르다고 했는데! // Oh? But we said b and c differ!
> 말이 안 된다 → 만난다는 생각이 틀렸다 || nonsense → the pretence was wrong
> 만나지 않는 두 직선 = 평행 || lines that never meet = parallel
> (ax + c) - (ax + b) = c - b :: 게다가 두 직선의 높이 차이는 어디서나 똑같다. 기찻길처럼! // Besides, the gap between them is the same everywhere, like railway tracks!
& 판 전체를 거는 체스 // Betting the whole game
* 거짓이라고 믿는 척한 다음, 끝까지 따라가 "말도 안 돼!"에 이르는 방법을 귀류법이라고 해요. 명탐정이 자주 쓰죠. "당신이 범인이 아니라고 합시다. 그렇다면 같은 시각에 두 곳에 있어야 해요. 불가능하죠!" // Pretend something is true and follow it until you reach nonsense: that is proof by contradiction. Detectives love it. “Suppose you are innocent. Then you were in two places at once. Impossible!”
* 영국의 수학자 하디는 이 방법을 체스와 견주었어요. 체스 선수는 이기려고 졸 하나를 내주지만, 수학자는 판 전체를 내준다고요. "좋아, 네 말이 전부 맞다고 치자." 그러고는 멋지게 뒤집어 버려요! // The British mathematician Hardy compared it with chess. A chess player may sacrifice a pawn, but a mathematician offers the whole game. “Fine, suppose you are right about everything.” Then comes the turnaround!
* 하디는 비를 무척 싫어해서 장난도 쳤대요. 크리켓을 보러 갈 때 일부러 우산과 두꺼운 책을 잔뜩 들고 갔지요. "신이 나를 골탕 먹이려고 날씨를 맑게 할 거야!" 이것도 일종의 거꾸로 생각하기네요. // Hardy also played tricks on the weather. To cricket matches he brought umbrellas and piles of work, expecting that God would spite him with sunshine! Backwards thinking again.`;

  W.g2u6 = `
# 이등변삼각형의 두 밑각은 같다 // Base angles are equal
@ iso
> AB = AC :: 알고 있는 것은 이것 하나뿐 // This is all we know
> ∠A의 이등분선을 긋고 밑변과 만나는 점을 D라 한다 || bisect ∠A; let it meet the base at D :: 없던 선 하나를 더해 삼각형을 둘로 나눈다 // One extra line makes two triangles
> AB = AC :: 첫째: 주어진 변 // First: the given sides
> ∠BAD = ∠CAD :: 둘째: 반으로 나눈 각 // Second: the halved angle
> AD = AD :: 셋째: 함께 쓰는 변. 공짜로 얻은 단서 // Third: the shared side, a free clue
> △ABD ≡ △ACD :: 두 변과 끼인각이 같다 (SAS) // Two sides and the angle between (SAS)
> ∠B = ∠C :: 합동이면 짝이 되는 각이 같다 // Matching angles of congruent triangles
> BD = CD :: 짝이 되는 변도 같다. D는 중점! // Matching sides too: D is the midpoint!
> ∠ADB = ∠ADC :: 이 두 각도 짝 // These angles match as well
> ∠ADB + ∠ADC = 180° → ∠ADB = 90° :: 평각을 똑같이 나누면 90°. 그래서 AD ⊥ BC // A straight angle shared equally is 90°, so AD ⊥ BC
& 당나귀는 건널 수 없는 다리 // The bridge no donkey can cross
* 유클리드 "원론"의 다섯 번째 정리가 바로 "두 밑각은 같다"예요. 그런데 중세의 학생들이 여기서 와르르 무너졌어요. 그림이 다리처럼 생긴 데다 여기서 못 넘어가는 학생이 많아서 "당나귀의 다리"라는 별명이 붙었지요. // The fifth theorem in Euclid’s Elements is this very one. Medieval students collapsed here in crowds. The figure looks like a bridge, and so many failed to cross that it was nicknamed the Bridge of Donkeys.
* 유클리드는 선을 여러 개 그어 복잡하게 증명했어요. 그런데 600년쯤 뒤 파푸스가 단 한 줄로 끝내 버렸죠. "삼각형을 뒤집어서 자기 자신과 겹쳐 봐. AB는 AC에, AC는 AB에 딱 맞지? 그럼 ∠B는 ∠C와 같아!" // Euclid’s proof drew many lines. Some 600 years later Pappus did it in one: “Flip the triangle over and lay it on itself. AB fits AC and AC fits AB. So ∠B equals ∠C!”
* 1960년 무렵, 컴퓨터에게 기하 문제를 풀게 했더니 바로 이 뒤집기 증명을 스스로 찾아냈대요. 사람들은 깜짝 놀랐지요. 자, 위의 유도를 다 따라왔다면 여러분은 이미 다리를 건넌 거예요! // Around 1960 a computer program set to prove geometry theorems came up with this same flipping proof, to everyone’s surprise. If you followed the steps above, you have crossed the bridge!
# 외심: ∠BOC = 2∠A // Circumcentre: ∠BOC = 2∠A
@ circum
> OA = OB :: O는 변 AB의 수직이등분선 위에 있다 // O is on the perpendicular bisector of AB
> OA = OC :: O는 변 AC의 수직이등분선 위에도 있다 // And on that of AC
> △OAB는 이등변 → ∠OAB = ∠OBA = ● || △OAB is isosceles → ∠OAB = ∠OBA = ●
> △OCA도 이등변 → ∠OAC = ∠OCA = ▲ || △OCA too → ∠OAC = ∠OCA = ▲
> ∠A = ● + ▲ :: AO가 ∠A를 두 부분으로 나눈다 // AO splits ∠A into two parts
> AO를 늘여 BC와 만나는 점을 D라 한다 || extend AO to meet BC at D :: 외각을 만들기 위한 보조선 // A helper line that creates exterior angles
> ∠BOD = ● + ● :: △OAB의 외각은 안쪽 두 각의 합 // Exterior angle of △OAB = sum of the far angles
> ∠COD = ▲ + ▲ :: △OCA에서도 똑같이 // The same in △OCA
> ∠BOC = ∠BOD + ∠COD = 2 × ● + 2 × ▲
> = 2 × (● + ▲) = 2∠A :: 2를 묶으면 괄호 안이 ∠A // Take out the 2 and the bracket is ∠A
& 깨진 접시가 말해 준 비밀 // What the broken plate revealed
* 고고학자가 흙 속에서 접시 조각 하나를 파냈어요. 손바닥만 한 조각인데 박물관에는 커다란 접시가 온전히 그려져 있어요. 나머지는 상상해서 그린 걸까요? // An archaeologist digs up one piece of a plate, no bigger than a hand. Yet the museum drawing shows the whole plate. Did they just imagine the rest?
* 아니에요! 조각의 둥근 테두리에 점을 세 개 찍어요. 세 점을 이으면 삼각형, 그 삼각형의 외심이 바로 접시의 중심! 세 점만 있으면 원은 단 하나로 정해지니까요. 유클리드가 "원론" 4권에 적어 둔 방법 그대로예요. // No! Mark three points on the curved rim. They make a triangle, and its circumcentre is the centre of the plate! Three points fix exactly one circle, just as Euclid wrote in Book 4 of the Elements.
* 집에서도 해 볼 수 있어요. 컵을 종이에 대고 반쯤만 그린 뒤 친구에게 중심을 찾아 달라고 해 보세요. 수직이등분선 두 개면 끝! 이제 여러분도 고고학자예요. // Try it at home. Trace only half of a cup’s rim and ask a friend to find the centre. Two perpendicular bisectors and it is done! Now you are an archaeologist too.
# 내심: ∠BIC = 90° + {1|2}∠A // Incentre: ∠BIC = 90° + {1|2}∠A
> ∠IBA = ∠IBC = ● :: BI가 ∠B를 반으로 나눈다 // BI halves ∠B
> ∠ICA = ∠ICB = ▲ :: CI가 ∠C를 반으로 나눈다 // CI halves ∠C
> ∠B = 2 × ●,  ∠C = 2 × ▲
> ∠A + 2 × ● + 2 × ▲ = 180° :: 큰 삼각형 ABC의 세 각의 합 // Angle sum of the large triangle
> {1|2}∠A + ● + ▲ = 90° :: 모든 항을 반으로 나눈다 // Halve every term
> ● + ▲ = 90° - {1|2}∠A :: {1|2}∠A를 이항한다 // Move {1|2}∠A across
> ∠BIC + ● + ▲ = 180° :: 작은 삼각형 IBC의 세 각의 합 // Angle sum of the small triangle IBC
> ∠BIC = 180° - (● + ▲)
> = 180° - (90° - {1|2}∠A) :: 방금 구한 것을 넣는다 // Put in what we found
> = 180° - 90° + {1|2}∠A :: 괄호를 풀면 부호가 바뀐다 // Opening the bracket flips the sign
> = 90° + {1|2}∠A
& "이걸 배우면 뭐가 남나요?" // “What do I get for learning this?”
* 어느 날 유클리드에게 기하학을 배우던 학생이 첫 정리를 듣자마자 물었대요. "선생님, 이걸 배우면 저한테 뭐가 남나요?" 여러분도 한 번쯤 해 본 질문이죠? // One day a student of Euclid, having heard the very first theorem, asked: “Teacher, what do I get by learning this?” You may have asked that yourself!
* 유클리드는 하인을 불러 말했다고 전해져요. "저 학생에게 동전 한 닢을 주어라. 배운 것에서 꼭 이득을 얻어야 하는 모양이니." 학생의 얼굴이 빨개졌겠지요? // Euclid, the story goes, called a servant: “Give this young man a coin, since he must make a profit from what he learns.” The student’s face must have turned red!
* 그런데 내심에는 정말로 이득이 숨어 있어요. 삼각형 천에서 가장 큰 둥근 방석을 오려 내거나, 삼각형 땅에 가장 큰 둥근 연못을 파려면 내심을 찾아야 하거든요. 동전 한 닢보다 훨씬 큰 이득이에요! // But the incentre does pay. To cut the largest round cushion from a triangular cloth, or dig the largest round pond in a triangular plot, you need it. Worth far more than one coin!
# 넓이 = {1|2}r(a + b + c) // Area = {1|2}r(a + b + c)
@ incircle
> 내심 I와 꼭짓점 A, B, C를 잇는다 || join the incentre I to A, B and C :: 큰 삼각형이 세 조각으로 나뉜다 // The large triangle splits into three
> S = △IBC + △ICA + △IAB
> I에서 변까지의 거리 = r || distance from I to each side = r :: 내접원의 반지름은 변에 수직으로 닿는다. 그래서 높이가 된다 // The radius meets each side at 90°, so it is a height
> △IBC = {1|2} × a × r :: 밑변 BC = a, 높이 r // Base BC = a, height r
> △ICA = {1|2} × b × r :: 밑변 CA = b // Base CA = b
> △IAB = {1|2} × c × r :: 밑변 AB = c // Base AB = c
> S = {1|2}ar + {1|2}br + {1|2}cr :: 모두 더한다 // Add them
> = {1|2}r × (a + b + c) :: 공통인 {1|2}r 을 묶는다. 괄호 안은 둘레! // Take out {1|2}r; the bracket is the perimeter!
> 3, 4, 5: {1|2} × 1 × 12 = 6 :: 넓이 6인 직각삼각형에서 r = 1 로 확인 // Check with the 3, 4, 5 triangle: area 6, r = 1
& 자동판매기를 만든 수학자 // The mathematician who built a vending machine
* 2000년쯤 전 알렉산드리아의 신전 앞. 동전을 넣으면 "졸졸" 하고 성스러운 물이 딱 정해진 양만큼 나오는 상자가 있었어요. 세계 최초의 자동판매기! 그 장치를 책에 적은 사람은 헤론이에요. // About 2000 years ago, at a temple in Alexandria: drop in a coin and a measured splash of holy water trickles out. The first vending machine! The man who described it was Heron.
* 헤론은 증기로 빙글빙글 도는 공, 저절로 열리는 신전 문, 태엽 같은 무게추로 움직이는 인형극 무대도 설계했어요. 사람들은 마법이라고 생각했겠지만, 모두 수학과 물리였지요. // He also designed a ball spun by steam, temple doors that opened by themselves and a puppet theatre driven by falling weights. People must have thought it magic; it was all maths and physics.
* 그의 가장 유명한 공식은 세 변의 길이만으로 삼각형의 넓이를 구하는 "헤론의 공식"이에요. 그 증명의 첫걸음이 무엇이었을까요? 바로 위에서 본 S = {1|2}r(a + b + c)! 내접원을 그린 순간 비밀이 풀린 거예요. // His most famous formula finds a triangle’s area from its three sides alone. And the first step of its proof? The very S = {1|2}r(a + b + c) above! Drawing the incircle unlocked the secret.
# 평행사변형의 대변은 같다 // Opposite sides of a parallelogram
@ para
> AB ∥ DC,  AD ∥ BC :: 평행사변형의 약속. 길이에 대한 말은 아직 없다 // The definition says nothing about lengths
> 대각선 AC를 긋는다 || draw the diagonal AC :: 사각형을 삼각형 두 개로 바꾼다. 삼각형에는 합동 조건이 있으니까! // Turn it into two triangles, for which we have congruence tests!
> ∠BAC = ∠DCA :: AB ∥ DC 이므로 엇각 // Alternate angles, as AB ∥ DC
> ∠BCA = ∠DAC :: AD ∥ BC 이므로 엇각 // Alternate angles, as AD ∥ BC
> AC = CA :: 함께 쓰는 변 // The shared side
> △ABC ≡ △CDA :: 한 변과 그 양 끝 각이 같다 (ASA) // One side and the angles at its ends (ASA)
> AB = CD,  BC = DA :: 짝이 되는 변 // Matching sides
> ∠B = ∠D :: 짝이 되는 각 // Matching angles
> ∠A = ∠BAC + ∠DAC = ∠DCA + ∠BCA = ∠C :: 나머지 대각도 같다 // The other pair of angles is equal too
> 대각선의 교점 O: △OAB ≡ △OCD || diagonals meeting at O: △OAB ≡ △OCD :: AB = CD 이고 양 끝의 엇각이 같다 (ASA) // AB = CD with equal alternate angles at its ends (ASA)
> OA = OC,  OB = OD :: 그래서 대각선이 서로를 이등분한다 // So the diagonals halve each other
& 그림을 저절로 따라 그리는 막대 // Rods that copy a drawing by themselves
* 400년 전 독일의 크리스토프 샤이너는 신기한 도구를 만들었어요. 막대 네 개를 평행사변형으로 이어 붙이고, 한쪽 뾰족한 끝으로 그림을 따라가면 반대쪽 연필이 똑같은 그림을 더 크게 그려 내는 거예요! // 400 years ago Christoph Scheiner in Germany made a marvellous tool. Join four rods into a parallelogram, trace a picture with one tip, and a pencil at another point draws the same picture, only larger!
* 이 도구의 이름은 팬터그래프. 아무리 찌그러져도 대변이 늘 평행하고 길이가 같다는 성질이 비밀이에요. 그래서 연필이 언제나 정확한 비율로 움직이거든요. // It is called a pantograph. Its secret is that however the shape squashes, opposite sides stay parallel and equal, so the pencil always moves in exact proportion.
* 같은 원리가 지금도 여러분 곁에 있어요. 층층이 펼쳐지는 공구 상자, 전철 지붕에서 전깃줄에 닿는 장치, 각도를 바꿔도 불빛 방향이 그대로인 책상 스탠드. 평행사변형을 찾아보세요! // You meet the same principle every day: toolboxes that open in tiers, the arm on a train’s roof touching the wire, desk lamps whose head keeps its direction. Go parallelogram hunting!`;

  W.g2u7 = `
# 넓이의 비 m² : n² // Area ratio m² : n²
@ con:1
> 한 변이 1인 정사각형을 k배로 확대한다 || enlarge a unit square by k :: 먼저 가장 쉬운 도형으로 // Start with the easiest shape
> 가로 1 → k,  세로 1 → k || width 1 → k,  height 1 → k :: 닮음은 모든 길이를 똑같이 k배로 // Similarity multiplies every length by k
> 넓이 = k × k = k^2 || area = k × k = k^2 :: 두 방향으로 커지기 때문에 두 번 곱한다 // It grows in two directions, so multiply twice
> 다른 도형은 작은 정사각형으로 잘게 채운다 || fill any other shape with tiny squares :: 조각마다 k^2 배가 된다 // Each tiny piece becomes k^2 times as large
> 전체 넓이도 k^2 배 || so the whole area is k^2 times as large :: 모두 k^2 배이므로 묶어 낼 수 있다 // Every piece has the same factor, so take it out
> 닮음비 m : n → 넓이의 비 m^2 : n^2 || lengths m : n → areas m^2 : n^2 :: 같은 도형에서 m배, n배 한 것으로 본다 // See them as m-fold and n-fold enlargements
> 정육면체 1 × 1 × 1 → k × k × k = k^3 || cube 1 × 1 × 1 → k × k × k = k^3 :: 이번에는 세 방향 // Now three directions
> 부피의 비 m^3 : n^3 || volumes m^3 : n^3
& 걸리버의 점심은 몇 인분? // How many lunches for Gulliver?
* 소설 "걸리버 여행기"에서 걸리버는 키가 자기의 {1|12} 인 작은 사람들의 나라 릴리퍼트에 도착해요. 왕은 수학자들에게 명령했어요. "저 거인에게 하루에 몇 인분을 줘야 하는지 계산하라!" // In Gulliver’s Travels, Gulliver lands in Lilliput, where people are {1|12} his height. The emperor orders his mathematicians: “Work out how many meals this giant needs!”
* 12인분? 아니에요. 왕의 수학자들은 1728인분이라고 답했어요. 키가 12배면 몸의 부피는 12 × 12 × 12 = 1728배니까요! 1726년에 이 소설을 쓴 스위프트는 세제곱의 비를 정확히 알고 있었던 거예요. // Twelve? No: they answered 1728. Twelve times as tall means 12 × 12 × 12 = 1728 times the volume! Swift, who wrote it in 1726, knew his cubes.
* 그보다 약 90년 앞서 갈릴레이는 거인이 있을 수 없는 까닭을 밝혔어요. 키가 12배인 거인은 몸무게가 1728배인데, 뼈의 굵기(단면의 넓이)는 144배뿐! 서자마자 다리가 뚝 부러지고 말아요. 그래서 코끼리의 다리가 그렇게 굵은 거랍니다. // Some 90 years earlier Galileo had explained why giants cannot exist. Twelve times taller means 1728 times the weight on bones only 144 times as thick in cross-section. The legs would snap! That is why elephants have such stout legs.
# DE ∥ BC 이면 AD : AB = DE : BC // If DE ∥ BC then AD : AB = DE : BC
@ con:2
> DE ∥ BC :: 알고 있는 것 // What we know
> ∠ADE = ∠ABC :: AB가 두 평행선을 가로지르므로 동위각 // Corresponding angles, with AB crossing the parallels
> ∠A는 함께 쓴다 || ∠A is shared
> △ADE ∽ △ABC :: 두 각이 같다 (AA) // Two equal angles (AA)
> AD : AB = AE : AC = DE : BC :: 닮은 삼각형은 대응변의 비가 모두 같다 // Similar triangles have equal side ratios
> AB = AD + DB,  AC = AE + EC :: 이제 조각끼리의 비를 구한다 // Now for the ratio of the pieces
> {AD + DB|AD} = {AE + EC|AE} :: 비를 뒤집어 분수로 쓴다 // Turn the ratio over and write fractions
> 1 + {DB|AD} = 1 + {EC|AE} :: 분수를 둘로 나눈다 // Split each fraction
> {DB|AD} = {EC|AE} → AD : DB = AE : EC :: 양쪽에서 1을 뺀다 // Take 1 from both sides
> D가 중점이면 AD : AB = 1 : 2 → DE = {1|2}BC || D is the midpoint: AD : AB = 1 : 2 → DE = {1|2}BC :: 중점을 이은 선분의 정리는 여기서 저절로 나온다 // The midpoint theorem follows at once
& 미친 척한 과학자와 어둠 속의 그림 // The scientist who pretended to be mad
* 1000년 전, 이븐 알하이삼은 이집트의 지배자에게 큰소리를 쳤어요. "제가 나일강의 홍수를 막아 보겠습니다!" 하지만 직접 강을 보니 도저히 불가능했지요. 화가 난 왕에게 벌을 받을까 봐 그는 미친 척했고, 몇 년 동안 집에 갇혀 지냈다고 전해져요. // 1000 years ago Ibn al-Haytham boasted to the ruler of Egypt that he could tame the Nile floods. When he saw the river he knew it was hopeless. Fearing punishment, he is said to have pretended to be mad and was shut up at home for years.
* 어두운 방에서 그는 빛을 연구했어요. 벽의 작은 구멍으로 들어온 빛이 맞은편 벽에 바깥 풍경을 거꾸로 그려 놓는 것을 꼼꼼히 실험했지요. 구멍을 꼭짓점으로 하는 두 닮은 삼각형이 만드는 마술이에요! // In a dark room he studied light. He experimented carefully with how light through a small hole paints the outside world upside down on the far wall. It is the magic of two similar triangles meeting at the hole!
* 물체의 크기 : 그림의 크기 = 물체까지의 거리 : 벽까지의 거리. 바로 위의 비례식이에요. 이 어두운 방, 라틴말로 "카메라 오브스쿠라"가 오늘날 카메라라는 이름이 되었어요. 휴대폰으로 사진을 찍을 때마다 닮은 삼각형이 일하고 있답니다. // Object size : picture size = distance to object : distance to wall. That is the proportion above. The dark room, camera obscura in Latin, gave us the word “camera”. Similar triangles go to work every time you take a photo.
# 무게중심은 2 : 1 // The centroid divides 2 : 1
@ centroid
> 두 중선 BN과 CM이 만나는 점을 G라 한다 || let medians BN and CM meet at G :: M은 AB의 중점, N은 AC의 중점 // M is the midpoint of AB, N of AC
> MN ∥ BC,  MN = {1|2}BC :: 중점을 이은 선분의 성질 // The midpoint theorem
> ∠GMN = ∠GCB,  ∠GNM = ∠GBC :: MN ∥ BC 이므로 엇각 // Alternate angles
> △GMN ∽ △GCB :: 두 각이 같다 (AA) // Two equal angles (AA)
> GN : GB = MN : CB = 1 : 2 :: 닮음비 // The similarity ratio
> BG : GN = 2 : 1 :: 꼭짓점 쪽이 2 // The vertex side is the 2
> 다른 중선 AD도 BN을 2 : 1 로 나눈다 || the third median AD also cuts BN 2 : 1 :: 똑같은 방법을 BN과 AD에 쓴다 // Use the same argument on BN and AD
> BN을 2 : 1 로 나누는 점은 하나뿐 → G || only one point cuts BN 2 : 1 → G
> 세 중선은 한 점 G에서 만난다 || all three medians meet at G
& 혼자서 배를 끌어당긴 사람 // The man who pulled a ship alone
* "나에게 설 자리와 충분히 긴 지렛대를 주면 지구도 들어 올리겠다!" 아르키메데스가 이렇게 말했다고 해요. 왕은 코웃음을 쳤지요. "그럼 저 배부터 움직여 보게." // “Give me a place to stand and a long enough lever, and I will move the Earth!” Archimedes is said to have boasted. The king scoffed: “Then start with that ship.”
* 전해지는 이야기로는, 사람과 짐을 가득 실은 배가 뭍에 올라와 있었어요. 아르키메데스는 멀찍이 앉아 도르래 줄을 한 손으로 살살 당겼지요. 그러자 배가 마치 물 위를 가듯 스르르 미끄러져 왔대요! // As the story goes, a ship loaded with people and cargo lay ashore. Archimedes sat at a distance and gently pulled the rope of his pulleys with one hand. The ship slid towards him as smoothly as if on water!
* 힘과 균형의 달인이던 그는 삼각형의 균형점이 중선 위에 있다는 것도 증명했어요. 삼각형을 밑변과 평행하게 얇게 썰면, 조각마다 균형점이 한가운데이고, 그 점을 이은 것이 중선이니까요. 두꺼운 종이로 직접 확인해 보세요! // This master of balance also proved that a triangle’s balance point lies on its medians. Slice the triangle into thin strips parallel to the base: each balances at its middle, and those middles form the median. Test it with a piece of card!
# 직각삼각형 속의 닮음 AH² = BH × CH // Similar right triangles: AH² = BH × CH
@ key:2
> ∠BAC = 90°,  AH ⊥ BC
> ∠B + ∠C = 90° :: 직각삼각형 ABC의 두 예각 // The acute angles of △ABC
> ∠B + ∠BAH = 90° :: 직각삼각형 ABH의 두 예각 // The acute angles of △ABH
> ∠BAH = ∠C :: 둘 다 90° − ∠B // Both equal 90° − ∠B
> ∠AHB = ∠CHA = 90°
> △ABH ∽ △CAH :: 두 각이 같다 (AA). 짝은 A→C, B→A, H→H // Two equal angles (AA). Partners: A→C, B→A, H→H
> BH : AH = AH : CH :: 짝이 되는 변끼리 // Matching sides
> AH × AH = BH × CH :: 안쪽끼리의 곱 = 바깥쪽끼리의 곱 // Insides multiplied = outsides multiplied
> AH^2 = BH × CH
> △ABC ∽ △HBA → AB : HB = BC : BA :: 이번에는 큰 삼각형과 비교한다. ∠B를 함께 쓴다 // Now compare with the big triangle, sharing ∠B
> AB^2 = BH × BC
> AC^2 = CH × BC :: ∠C 쪽도 똑같이 // The same on the ∠C side
> AB^2 + AC^2 = (BH + CH) × BC = BC^2 :: 더해 보았더니… 피타고라스 정리! // Add them up and… it is Pythagoras’ theorem!
& 열두 살 아인슈타인의 보물 // The treasure of twelve-year-old Einstein
* 어린 알베르트 아인슈타인에게 삼촌 야코프가 수수께끼를 하나 냈어요. "직각삼각형에는 놀라운 비밀이 있단다. 세 변의 제곱 사이에 말이야. 왜 그런지 알아낼 수 있겠니?" // Young Albert Einstein’s uncle Jakob gave him a riddle: “Right triangles hide a wonderful secret about the squares of their sides. Can you find out why it is true?”
* 알베르트는 끙끙 앓으며 매달렸고, 마침내 닮은 삼각형을 써서 스스로 증명해 냈대요! 직각에서 빗변으로 선 하나를 내리면, 큰 것과 똑같이 생긴 작은 삼각형 두 개가 나타난다는 것을 알아챈 거예요. 바로 위의 방법이죠. // Albert struggled hard, and at last proved it himself with similar triangles! He saw that one line from the right angle to the hypotenuse makes two small copies of the large triangle: the very method above.
* 열두 살에는 기하학 책 한 권을 선물받고 밤새 읽었어요. 할아버지가 되어서도 그는 그 책을 "거룩한 기하학 소책자"라고 불렀답니다. 우주를 바꾼 과학자의 첫 보물이 바로 여러분이 지금 배우는 이것이었어요! // At twelve he was given a geometry book and devoured it. Even as an old man he called it his “holy geometry booklet”. The first treasure of the scientist who changed our universe was exactly what you are learning now!`;

  W.g2u8 = `
# 피타고라스 정리 a² + b² = c² // The Pythagorean theorem a² + b² = c²
@ pyth
> 한 변이 a + b 인 큰 정사각형을 그린다 || draw a large square with side a + b :: 네 변마다 a와 b로 나누는 점을 찍는다 // Mark on each side the point dividing it into a and b
> 네 점을 이으면 네 귀퉁이에 직각삼각형 4개 || join the four points: four right triangles in the corners :: 모두 직각을 낀 두 변이 a, b이므로 합동 (SAS). 빗변은 모두 c // All have legs a, b, so they are congruent (SAS) with hypotenuse c
> 가운데 사각형의 네 변은 모두 c || the middle shape has four sides c
> 귀퉁이의 두 예각 ● + ▲ = 90° || the acute angles: ● + ▲ = 90°
> 가운데의 각 = 180° - (● + ▲) = 90° || middle angle = 180° - (● + ▲) = 90° :: 한 변 위에 ●, 가운데 각, ▲ 가 평각을 이룬다. 그래서 정말 정사각형! // On each side ●, the middle angle and ▲ make a straight angle, so it really is a square!
> 큰 정사각형 = (a + b)^2 || large square = (a + b)^2 :: 첫 번째로 재는 방법 // Measure it one way
> = a(a + b) + b(a + b) = a^2 + ab + ab + b^2 :: 분배법칙으로 푼다 // Expand
> = a^2 + 2ab + b^2
> 큰 정사각형 = c^2 + 4 × {1|2}ab || large square = c^2 + 4 × {1|2}ab :: 두 번째로 재는 방법: 가운데 + 삼각형 네 개 // Measure it another way: middle + four triangles
> = c^2 + 2ab
> a^2 + 2ab + b^2 = c^2 + 2ab :: 같은 정사각형이므로 // The same square both times
> a^2 + b^2 = c^2 :: 양쪽에서 2ab를 뺀다 // Subtract 2ab from both sides
& 콩을 무서워한 사람과 대통령의 증명 // The man who feared beans and a president’s proof
* 2500년 전 피타고라스는 제자들과 비밀 모임을 만들었어요. 규칙이 아주 이상했지요. "콩을 먹지 말 것!" "흰 수탉을 만지지 말 것!" 그리고 "모든 것은 수이다!" 정리를 발견하고 기뻐서 소를 바쳤다는 전설도 있지만, 고기를 먹지 않았다니 앞뒤가 안 맞죠? // 2500 years ago Pythagoras and his followers formed a secret society with strange rules: “Do not eat beans!” “Do not touch a white cock!” And “All is number!” Legend says he sacrificed oxen in joy at the theorem, which hardly fits a man said to eat no meat.
* 사실 이 관계는 그보다 1000년도 더 전에 알려져 있었어요. 바빌로니아의 점토판 "플림프턴 322"에는 딱 맞는 세 수가 줄줄이 적혀 있거든요. 중국의 옛 책에도 위와 비슷한 그림이 있고요. 이름은 피타고라스가 가져갔지만 인류가 함께 찾은 보물이에요. // The relation was known more than 1000 years before him. The Babylonian tablet Plimpton 322 lists rows of numbers that fit, and an old Chinese book has a picture much like ours. Pythagoras got the name, but it is everyone’s treasure.
* 증명은 300가지가 넘어요. 그중 하나는 미국의 제20대 대통령 가필드가 국회의원이던 1876년에 발표했지요. 사다리꼴 하나로 끝나는 멋진 증명이에요. 여러분의 이름이 붙은 증명도 언젠가 나올지 몰라요! // There are more than 300 proofs. One, published in 1876, is by James Garfield, then a congressman and later the 20th US President: a neat proof with a single trapezium. One day there may be a proof with your name on it!
# 직각·예각·둔각 판별 // Right, acute or obtuse
@ con:1
> 길이 a, b인 두 막대를 직각으로 세운다 || set two rods a and b at a right angle :: 끝과 끝 사이의 거리를 d라 하면 // Let d be the distance between their ends
> d^2 = a^2 + b^2 :: 피타고라스 정리. 이것이 기준! // Pythagoras: this is our yardstick
> 각을 조금 오므린다 → 끝과 끝이 가까워진다 || close the angle a little → the ends come closer :: 가위를 오므리면 날 끝이 가까워지듯 // As the tips of scissors do
> c < d → c^2 < a^2 + b^2 → 예각 || c < d → c^2 < a^2 + b^2 → acute
> 각을 벌린다 → 끝과 끝이 멀어진다 || open the angle → the ends move apart
> c > d → c^2 > a^2 + b^2 → 둔각 || c > d → c^2 > a^2 + b^2 → obtuse
> 거꾸로 c^2 = a^2 + b^2 이면? || and if c^2 = a^2 + b^2? :: 각을 모르고 변만 안다고 하자 // Suppose only the sides are known
> 예각이면 작아야 하고 둔각이면 커야 하므로, 남은 것은 직각뿐 || acute would be smaller, obtuse larger, so only a right angle is left
> 가장 긴 변만 보면 된다 || the longest side is enough :: 가장 큰 각이 가장 긴 변의 맞은편에 있으므로 // The largest angle faces the longest side
& 매듭 열두 칸짜리 줄 // A rope with twelve spaces
* 집을 지을 때 벽이 바닥과 정확히 90°인지 어떻게 확인할까요? 옛날부터 내려오는 비법이 있어요. 줄에 같은 간격으로 매듭을 지어 12칸을 만들고, 세 사람이 3칸, 4칸, 5칸이 되도록 팽팽히 당기는 거예요. 짠! 정확한 직각이 나타나요. // How do builders check that a wall meets the floor at exactly 90°? There is an old trick. Tie equal knots in a rope to make 12 spaces and have three people pull it into sides of 3, 4 and 5. Ta-da! A perfect right angle.
* 이집트 사람들이 피라미드를 지을 때 이렇게 했다는 이야기가 유명하지만, 확실한 증거는 아직 없어요. 다만 "줄을 당기는 사람들"이라는 측량사가 있었던 것은 그림으로 남아 있답니다. // The tale that Egyptians did this for the pyramids is famous but not proven. We do know from paintings that there were surveyors called “rope stretchers”.
* 지금도 목수들은 줄자로 3 m, 4 m를 재고 대각선이 5 m인지 확인해요. 4.95 m가 나오면? 예각! 5.05 m면? 둔각! 방금 배운 판별법 그대로예요. 유클리드는 이 "거꾸로 정리"로 "원론" 1권을 끝맺었어요. // Carpenters still measure 3 m and 4 m and check that the diagonal is 5 m. If it reads 4.95? Acute! 5.05? Obtuse! That is the very test you just learned. Euclid chose this converse to end Book 1 of the Elements.
# 빗변에 내린 수선 ab = ch // Height to the hypotenuse: ab = ch
> 직각삼각형 하나를 두 가지로 놓는다 || place one right triangle in two ways :: 종이 삼각형을 돌려 놓아도 넓이는 그대로 // Turning a paper triangle does not change its area
> 첫째: 변 a를 바닥에 || first: leg a on the floor :: 직각이므로 변 b가 똑바로 선다 // The right angle makes leg b stand upright
> S = {1|2} × a × b
> 둘째: 빗변 c를 바닥에 || second: hypotenuse c on the floor :: 이번에는 높이가 수선 h // Now the height is the perpendicular h
> S = {1|2} × c × h
> {1|2}ab = {1|2}ch :: 같은 삼각형이므로 넓이가 같다 // Same triangle, same area
> ab = ch :: 양쪽에 2를 곱한다 // Multiply both sides by 2
> h = {ab|c} :: 양쪽을 c로 나눈다 // Divide by c
> 3, 4, 5: h = {3 × 4|5} = 2.4
& 강물이 지운 밭을 다시 그려라 // Redraw the fields the river erased
* 해마다 여름이면 나일강이 넘쳐 이집트의 밭을 덮었어요. 물이 빠지면 기름진 흙이 남아 농사가 잘됐지만, 큰 문제가 있었지요. 밭의 경계가 몽땅 지워진 거예요! "여기까지 내 땅이야!" "아니야, 내 땅이야!" // Every summer the Nile flooded the fields of Egypt. It left rich soil, but also a big problem: all the boundaries were gone! “My land goes up to here!” “No, it is mine!”
* 그리스의 역사가 헤로도토스는 이렇게 적었어요. 왕이 땅의 넓이에 따라 세금을 매겼는데, 강물이 밭을 깎아 가면 관리가 와서 줄어든 넓이를 다시 재고 세금을 깎아 주었다고요. 그는 여기서 기하학이 시작되었다고 생각했어요. // The Greek historian Herodotus wrote that the king taxed land by its area, and when the river took some away, officials came to re-measure it and lowered the tax. That, he thought, is how geometry began.
* 기하학을 뜻하는 영어 geometry는 "땅(geo)을 재다(metry)"라는 뜻이에요. 꼼꼼한 관리라면 같은 밭을 두 방향에서 재어 답이 같은지 확인했겠지요? "같은 것을 두 번 재서 식을 세운다", 바로 ab = ch의 비결이에요. // “Geometry” literally means measuring (metry) the earth (geo). A careful official would surely measure a field in two directions to see whether the answers agree. Measuring one thing twice to get an equation: that is the secret of ab = ch.`;

  W.g2u9 = `
# 곱의 법칙 m × n // The multiplication rule m × n
@ con:0
> 윗옷 A, B와 바지 1, 2, 3 || tops A, B and trousers 1, 2, 3 :: 작은 수로 모두 적어 보자 // List everything with small numbers
> A → A1, A2, A3 :: 윗옷 A마다 바지 세 가지 // Top A goes with three trousers
> B → B1, B2, B3 :: 윗옷 B에도 바지 세 가지 // So does top B
> 3 + 3 = 2 × 3 = 6 :: 3개짜리 가지가 2번. 같은 수를 더하면 곱셈! // Two branches of 3; repeated adding is multiplying!
> 첫째 일에 m가지, 그 하나하나마다 둘째 일에 n가지 || m ways first and, for each, n ways second
> n + n + … + n :: n을 m번 더한다 // n added m times
> = m × n
> 셋째 일이 k가지면 (m × n) × k || with a third choice of k: (m × n) × k :: 나온 결과마다 또 k개씩 가지가 뻗는다 // Each result branches k times again
& 점 여섯 개로 세상을 읽다 // Reading the world with six dots
* 루이 브라유는 세 살 때 아버지의 작업장에서 송곳에 눈을 다쳐 앞을 못 보게 되었어요. 학교에 갔지만 손으로 읽는 책은 글자를 크게 돋을새김한 것이라 너무 느렸지요. // At three, Louis Braille hurt his eye with an awl in his father’s workshop and became blind. At school, the books for touch had huge raised letters and were painfully slow to read.
* 그러다 군인들이 밤에 불빛 없이 읽으려고 만든 점 글자를 알게 되었어요. 그는 이것을 확 줄여, 손가락 끝에 쏙 들어오는 점 여섯 개로 바꾸었지요. 겨우 열다섯 살 때예요! 아이러니하게도 점을 찍는 도구는 송곳과 닮았어요. // Then he learned of a dot code invented so soldiers could read in the dark. He shrank it to six dots that fit under a fingertip. He was only fifteen! And the tool that punches the dots looks much like an awl.
* 점 여섯 개로 충분할까요? 점마다 "튀어나옴"과 "평평함" 두 가지니까 2 × 2 × 2 × 2 × 2 × 2 = 64가지! 알파벳, 숫자, 문장부호를 담고도 남아요. 곱의 법칙이 작은 점 여섯 개에 온 세상의 책을 담은 거예요. // Are six dots enough? Each is raised or flat, two ways, so 2 × 2 × 2 × 2 × 2 × 2 = 64 patterns: room for letters, numbers and punctuation. The multiplication rule packs all the world’s books into six dots.
# 대표 2명 뽑기 {n(n − 1)|2} // Choosing two {n(n − 1)|2}
> A, B, C, D 중 회장과 부회장 || president and vice-president from A, B, C, D :: 먼저 순서가 있는 경우부터 // Start with order
> 회장 4가지, 부회장 3가지 → 4 × 3 = 12 || 4 ways, then 3 ways → 4 × 3 = 12 :: 회장이 된 사람은 부회장이 될 수 없다 // The president cannot also be vice-president
> AB, BA, AC, CA, AD, DA, BC, CB, BD, DB, CD, DC :: 모두 적으면 12가지 // All twelve
> 대표 2명이면 AB와 BA는 같다 || for two representatives, AB and BA are the same
> 둘씩 짝지어진다: 12 ÷ 2 = 6 || they pair up: 12 ÷ 2 = 6 :: 모든 쌍이 정확히 두 번씩 나타났다 // Every pair appears exactly twice
> AB, AC, AD, BC, BD, CD
> n명이면 n × (n - 1) || with n people: n × (n - 1)
> {n(n - 1)|2} :: 역시 두 번씩 세었으므로 2로 나눈다 // Again counted twice, so halve
> 3명을 뽑으면 한 조가 3 × 2 × 1 = 6번 || choosing 3, each group appears 3 × 2 × 1 = 6 times :: 그래서 6으로 나눈다 // So divide by 6
& 1820가지 향수를 만든 인도의 학자 // The Indian scholar with 1820 perfumes
* 1500년쯤 전 인도에 바라하미히라라는 학자가 살았어요. 별과 날씨, 건축, 보석, 심지어 향수까지 모르는 게 없었지요. 그의 백과사전 같은 책에는 향수 만드는 법이 나와요. // About 1500 years ago in India lived the scholar Varahamihira, who knew about stars, weather, buildings, jewels and even perfume. His encyclopedic book explains how to mix scents.
* "열여섯 가지 재료 가운데 네 가지를 골라 섞는다." 그럼 향수는 모두 몇 가지일까요? 그는 1820가지라고 적었어요! 하나하나 섞어 보면 평생이 걸릴 텐데, 표를 만들어 계산한 거예요. // “Take sixteen ingredients and mix four of them.” How many perfumes is that? He wrote 1820! Mixing them all would take ages, so he worked it out with a table.
* 확인해 볼까요? 순서가 있다면 16 × 15 × 14 × 13 = 43680. 네 가지를 섞는 순서 4 × 3 × 2 × 1 = 24 로 나누면 43680 ÷ 24 = 1820. 딱 맞아요! 병에 넣고 섞어 버리면 순서는 상관없으니까 나누는 거랍니다. // Let us check. With order: 16 × 15 × 14 × 13 = 43680. Divide by the 4 × 3 × 2 × 1 = 24 orders: 43680 ÷ 24 = 1820. Exactly right! Once shaken in the bottle, order no longer matters, so we divide.
# 일어나지 않을 확률 1 − p // Not happening: 1 − p
@ con:1
> 모두 n가지, 그중 A가 일어나는 것이 a가지 || n outcomes in all, a of them give A
> p = {a|n} :: 확률의 뜻 // The meaning of probability
> 일어나지 않는 것은 n - a 가지 || n - a outcomes do not give A :: 결과는 일어나거나 안 일어나거나 둘 중 하나 // Each outcome either does or does not
> {n − a|n} :: 일어나지 않을 확률 // The probability of not A
> = {n|n} - {a|n} :: 분수를 둘로 나눈다 // Split the fraction
> = 1 - {a|n}
> = 1 - p
> 주사위에서 6이 아닐 확률 = 1 - {1|6} = {5|6} || not a six = 1 - {1|6} = {5|6}
& 도박꾼의 편지에서 태어난 수학 // Maths born from a gambler’s letter
* 1654년 프랑스의 귀족 드 메레는 고민에 빠졌어요. "주사위 하나를 네 번 던져 6이 적어도 한 번 나온다"에 걸면 조금씩 돈을 땄는데, 비슷해 보이는 다른 내기에서는 자꾸 잃었거든요. 그는 친구인 수학자 파스칼에게 물었어요. // In 1654 the French nobleman de Méré was puzzled. Betting on “at least one six in four throws of a die” he slowly won, yet with another bet that seemed just as good he kept losing. He asked his friend, the mathematician Pascal.
* 비밀은 거꾸로 생각하기! 네 번 모두 6이 안 나올 확률은 {5|6} 을 네 번 곱한 {625|1296}. 그러니 적어도 한 번 나올 확률은 1 − {625|1296} = {671|1296}, 약 0.518. 절반을 아주 살짝 넘어요. 그래서 조금씩 땄던 거죠. // The secret is to think backwards! No six in four throws: {5|6} multiplied four times, {625|1296}. So at least one six is 1 − {625|1296} = {671|1296}, about 0.518. Just over half, which is why he won slowly.
* 다른 내기는 주사위 두 개를 24번 던져 (6, 6)이 나오는 것이었는데, 계산하면 약 0.491! 절반이 안 돼요. 파스칼은 이런 문제로 판사 페르마와 편지를 주고받았고, 그 편지들이 확률이라는 학문을 낳았어요. 내기는 결국 수학이 이겨요. // The other bet, a double six in 24 throws of two dice, works out at about 0.491: under half! Pascal exchanged letters on such problems with the judge Fermat, and those letters gave birth to probability. In the end mathematics always wins the bet.
# 합의 법칙 m + n // The addition rule m + n
> 버스 3대 또는 지하철 4대 중 하나를 탄다 || take one of 3 buses or 4 trains
> 버스 1, 버스 2, 버스 3, 지하철 1, 지하철 2, 지하철 3, 지하철 4 || bus 1, bus 2, bus 3, train 1, train 2, train 3, train 4 :: 한 줄로 모두 적는다 // List them in one row
> 3 + 4 = 7 :: 겹치는 것이 없으니 이어서 세면 된다 // Nothing overlaps, so just count on
> 동시에 일어나지 않는 m가지와 n가지 → m + n || m ways and n ways that cannot both happen → m + n
> 겹치면? 주사위에서 짝수 또는 3의 배수 || overlapping? a die: even, or a multiple of 3
> 2, 4, 6 그리고 3, 6 || 2, 4, 6 and 3, 6 :: 6이 두 번 적혔다 // 6 is listed twice
> 3 + 2 - 1 = 4 :: 두 번 센 것을 한 번 뺀다 → 2, 3, 4, 6 // Take away the double count once → 2, 3, 4, 6
& "다투지 말고 계산해 봅시다!" // “Let us not argue. Let us calculate!”
* 라이프니츠는 여섯 살에 아버지를 여의고, 아버지가 남긴 서재에서 혼자 책을 읽으며 자랐어요. 라틴어도 그림책을 보며 스스로 익혔다고 해요. 열다섯 살쯤 대학에 들어갔지요. // Leibniz lost his father at six and grew up reading alone in the library he left. He is said to have taught himself Latin from an illustrated book, and entered university at about fifteen.
* 스무 살이던 1666년, 그는 "조합의 기술"이라는 글을 냈어요. 꿈이 엄청나게 컸지요. "모든 생각을 간단한 조각으로 나누고, 조각을 짝짓는 방법을 모두 세면 어떤 진리든 찾을 수 있다! 그러면 사람들은 싸우는 대신 이렇게 말할 것이다. 계산해 봅시다!" // In 1666, aged twenty, he published On the Art of Combinations. His dream was enormous: break every thought into simple pieces, count all the ways to combine them, and any truth can be found! Then, instead of quarrelling, people would say, “Let us calculate!”
* 그는 곱셈까지 하는 계산기를 만들고, 0과 1만으로 수를 쓰는 이진법도 연구했어요. 300년 뒤 바로 그 0과 1로 컴퓨터가 태어났으니, 꿈은 절반쯤 이루어진 셈이에요. "또는"은 더하기, "그리고"는 곱하기라는 작은 규칙에서 시작된 꿈이랍니다. // He built a machine that could multiply and studied writing numbers with only 0 and 1. Three centuries later computers were born from those 0s and 1s, so his dream half came true. And it began with a small rule: “or” adds, “and” multiplies.`;
})(typeof window !== 'undefined' ? window : globalThis);
