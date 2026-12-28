/* 서술형 연습 10문제 (고3 확률과 통계·미적분 앞부분) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@h3u1
= 원탁에 앉기 // Around a round table
A 부부 4쌍(8명)이 원탁에 둘러앉습니다. 아무렇게나 앉는 방법의 수와, 부부끼리 이웃하게 앉는 방법의 수를 구하세요. // Four couples (8 people) sit around a round table. In how many ways can they sit with no rule, and with each couple side by side?
+ 돌려서 같은 것은 하나로 세므로 (8 − 1)! = 5040 // Rotations count as one, so (8 − 1)! = 5040
+ 부부를 한 묶음으로 보면 (4 − 1)! = 6 // Treat each couple as one block: (4 − 1)! = 6
+ 묶음마다 자리를 바꾸는 방법 2^4 = 16 // Each couple can swap: 2^4 = 16
+ 6 × 16 = 96가지 // 6 × 16 = 96 ways
= 같은 것이 있는 배열 // Arrangements with repeats
A BANANA의 여섯 글자를 한 줄로 놓는 방법의 수와, N끼리 이웃하지 않는 방법의 수를 구하세요. // In how many ways can the six letters of BANANA be arranged? In how many of them are the two N’s apart?
+ A 3개, N 2개: {6!|3! × 2!} = 60 // A three times, N twice: {6!|3! × 2!} = 60
+ N 둘을 한 묶음으로 보면 {5!|3!} = 20 // With the N’s as one block: {5!|3!} = 20
+ 60 − 20 = 40
= 중복조합은 왜 nCr로 바뀔까 // Why repeated choices become combinations
C 사과, 배, 감 3가지에서 중복을 허락하여 5개를 고르는 수가 7C2인 까닭을 ●와 |를 늘어놓는 그림으로 설명하세요. // You choose 5 fruits from apples, pears and plums, with repeats allowed. Use a row of dots and bars to explain why there are 7C2 choices.
~ ex; ● ● ┃ ● ┃ ● ●
+ 과일 5개를 ● 5개로, 종류의 경계를 막대 2개로 나타냄 // Five dots are the fruits and two bars separate the kinds
+ 그림은 사과 2, 배 1, 감 2를 뜻함 // The picture shows 2 apples, 1 pear and 2 plums
+ 고르는 방법과 ●와 막대의 배열이 하나씩 짝지어짐 // Each choice matches exactly one row of dots and bars
+ 7자리 중 막대 자리 2곳을 고르므로 7C2 = 21 // Choose 2 of the 7 places for the bars: 7C2 = 21
= 이항정리의 계수 // A coefficient from the binomial theorem
A (2x − 3)^5의 전개식에서 x^3의 계수를 구하고, 모든 계수의 합을 구하세요. // Find the coefficient of x^3 in (2x − 3)^5, and the sum of all its coefficients.
+ 일반항 5Cr (2x)^(5 − r) (−3)^r // General term: 5Cr (2x)^(5 − r) (−3)^r
+ x^3이 되려면 r = 2 // x^3 needs r = 2
+ 10 × 8 × 9 = 720
+ x = 1을 넣으면 합은 (2 − 3)^5 = −1 // Put x = 1: the sum is (2 − 3)^5 = −1
= 방정식의 해의 개수 // Counting whole-number solutions
T x + y + z = 12를 만족하는 음이 아닌 정수해의 개수, 자연수 해의 개수, x ≥ 3이고 y ≥ 2, z ≥ 0인 정수해의 개수를 구하세요. // For x + y + z = 12, count the solutions in non-negative integers, in positive integers, and in integers with x ≥ 3, y ≥ 2 and z ≥ 0.
+ 음이 아닌 정수: 14C2 = 91 // Non-negative: 14C2 = 91
+ 자연수: 하나씩 먼저 주고 남은 9를 나눔, 11C2 = 55 // Positive: give 1 to each, then share 9: 11C2 = 55
+ x에 3, y에 2를 먼저 주면 남은 것은 7 // Give 3 to x and 2 to y, leaving 7
+ 9C2 = 36
= 파스칼의 삼각형 // Pascal’s triangle
C 파스칼의 삼각형에서 위의 두 수를 더하면 아래 수가 되는 까닭을, 6명 중 3명을 뽑을 때 지우가 들어가는지로 나누어 설명하세요. // In Pascal’s triangle, two neighbours add to the number below. Explain why by choosing 3 of 6 people and asking whether Jiwoo is chosen.
+ 지우가 들어가면 나머지 5명 중 2명: 5C2 = 10 // If Jiwoo is in, choose 2 of the other 5: 5C2 = 10
+ 지우가 빠지면 5명 중 3명: 5C3 = 10 // If Jiwoo is out, choose 3 of the other 5: 5C3 = 10
+ 두 경우는 겹치지 않고 빠짐도 없음 // The two cases never overlap and cover everything
+ 6C3 = 10 + 10 = 20
= 중복순열과 조건 // Repeats with a condition
A 0, 1, 2, 3, 4를 중복을 허락하여 네 자리 수를 만듭니다. 만들 수 있는 수의 개수와, 그중 짝수의 개수를 구하세요. // Four-digit numbers are made from 0, 1, 2, 3, 4 with repeats allowed. How many are there, and how many are even?
+ 천의 자리에는 0이 올 수 없어 4가지 // The first digit cannot be 0: 4 choices
+ 4 × 5 × 5 × 5 = 500
+ 짝수는 일의 자리가 0, 2, 4의 3가지 // Even numbers end in 0, 2 or 4: 3 choices
+ 4 × 5 × 5 × 3 = 300
= 계수로 만든 합 // A sum of binomial coefficients
T nC0 + nC1 + … + nCn = 2^n을 이항정리로 보이고, 이를 써서 nC1 + nC2 + … + nCn > 1000이 되는 가장 작은 n을 구하세요. // Use the binomial theorem to show nC0 + nC1 + … + nCn = 2^n. Then find the least n with nC1 + nC2 + … + nCn > 1000.
+ (1 + x)^n에 x = 1을 넣음 // Put x = 1 in (1 + x)^n
+ 왼쪽은 2^n, 오른쪽은 계수의 합 // One side is 2^n and the other is the sum of the coefficients
+ 구하는 합은 2^n − 1 > 1000 // The required sum is 2^n − 1 > 1000
+ 2^9 = 512, 2^10 = 1024이므로 n = 10 // 2^9 = 512 and 2^10 = 1024, so n = 10
= 아이스크림 가게 // An ice cream shop
R 아이스크림 맛이 8가지 있고, 한 컵에 세 숟가락을 담습니다. // A shop has 8 flavours, and a cup holds three scoops.
?A 같은 맛을 여러 번 담아도 될 때(담는 순서는 상관없음), 컵의 종류의 수를 구하세요. // If flavours may repeat and order does not matter, how many different cups are possible?
+ 8가지에서 중복을 허락하여 3개 // Choose 3 from 8 kinds with repeats
+ 10C3
+ {10 × 9 × 8|3 × 2 × 1} = 120
?T 콘에 쌓을 때는 순서도 중요합니다. 같은 맛을 허락하는 콘의 수를 구하고, 세 맛이 모두 다른 콘은 전체의 몇 %인지 구하세요. // On a cone the order matters too. How many cones are there with repeats allowed, and what percent have three different flavours?
+ 8^3 = 512
+ 모두 다름 8 × 7 × 6 = 336 // All different: 8 × 7 × 6 = 336
+ 336 ÷ 512 ≈ 0.656, 약 65.6% // 336 ÷ 512 ≈ 0.656, about 65.6%
?C 512를 3!로 나누어도 컵의 수 120이 나오지 않는 까닭을 설명하세요. // Explain why dividing 512 by 3! does not give the 120 cups.
+ 세 맛이 모두 다른 컵만 콘 6개와 짝지어짐 // Only cups with three different flavours match 6 cones
+ 두 맛인 컵은 콘 3개, 한 맛인 컵은 콘 1개와 짝지어짐 // A cup with two flavours matches 3 cones, and one flavour matches just 1
+ 짝의 수가 서로 달라 한 수로 나눌 수 없음 // The numbers differ, so one division cannot work
= 비밀번호의 안전 // Password strength
R 자물쇠의 비밀번호는 0부터 9까지의 숫자 네 개를 차례로 누르는 것입니다. // A lock opens with four digits from 0 to 9 pressed in order.
?A 중복을 허락할 때와 서로 다른 숫자만 쓸 때의 비밀번호 수를 구하세요. // Find the number of codes if digits may repeat, and if all four must differ.
+ 중복 허락 10^4 = 10000 // With repeats: 10^4 = 10000
+ 서로 다름 10 × 9 × 8 × 7 = 5040 // All different: 10 × 9 × 8 × 7 = 5040
?T 자판에 지문이 남아 쓰인 숫자를 알게 되었습니다. 지문이 네 숫자일 때와 세 숫자일 때(하나는 두 번 씀) 가능한 비밀번호의 수를 구해 어느 쪽이 더 안전한지 비교하세요. // Fingerprints show which digits are used. Compare how many codes are possible when 4 digits show prints and when only 3 do (one is used twice). Which is safer?
+ 네 숫자: 4! = 24 // Four digits: 4! = 24
+ 세 숫자: 두 번 쓰는 숫자를 고르는 3가지 // Three digits: 3 ways to choose the one used twice
+ {4!|2!} = 12, 모두 3 × 12 = 36 // {4!|2!} = 12, so 3 × 12 = 36 in all
+ 세 숫자일 때가 더 안전 // Three prints leave more codes, so it is safer
?C 지문이 두 숫자만 남았다면 어떤지 계산하고, 결과가 왜 이렇게 되는지 설명하세요. // What if only two digits show prints? Calculate and explain the pattern.
+ 두 숫자로 만든 네 자리 2^4 = 16, 한 숫자만 쓴 2개를 빼면 14 // 2^4 = 16 codes from two digits, less 2 that use only one digit: 14
+ 숫자가 줄면 고르는 폭이 작아지지만 겹치는 방법이 늘어남 // Fewer digits means less choice but more ways to repeat
+ 그래서 세 숫자일 때 가장 많음 // The two effects balance best at three digits
@h3u2
= 덧셈정리 // The addition rule
A 1부터 60까지의 카드에서 하나를 뽑습니다. 4의 배수이거나 6의 배수일 확률과, 둘 다 아닐 확률을 구하세요. // One card is drawn from cards numbered 1 to 60. Find the probability that it is a multiple of 4 or 6, and that it is neither.
+ 4의 배수 15개, 6의 배수 10개, 12의 배수 5개 // Multiples of 4: 15; of 6: 10; of 12: 5
+ {15 + 10 − 5|60} = {1|3}
+ 여사건 1 − {1|3} = {2|3} // Complement: 1 − {1|3} = {2|3}
= 되돌려 넣지 않고 뽑기 // Drawing without replacement
A 주머니에 빨간 공 5개, 파란 공 3개가 있습니다. 되돌려 넣지 않고 두 번 뽑을 때 두 공의 색이 같을 확률과 다를 확률을 구하세요. // A bag has 5 red and 3 blue balls. Two are drawn without replacement. Find the probability that the colours are the same, and that they differ.
~ tr; {5|8} 빨강//{5|8} red; {3|8} 파랑//{3|8} blue; {4|7}; {3|7}; {5|7}; {2|7}
+ 빨강, 빨강 {5|8} × {4|7} = {5|14} // Red, red: {5|8} × {4|7} = {5|14}
+ 파랑, 파랑 {3|8} × {2|7} = {3|28} // Blue, blue: {3|8} × {2|7} = {3|28}
+ 같을 확률 {10|28} + {3|28} = {13|28} // Same: {10|28} + {3|28} = {13|28}
+ 다를 확률 {15|28} // Different: {15|28}
= 독립과 배반 // Independent or mutually exclusive?
C 두 사건이 배반이라는 것과 독립이라는 것의 차이를 주사위의 예로 설명하고, 확률이 0이 아닌 배반사건이 독립일 수 없는 까닭을 말하세요. // Use a die to explain the difference between mutually exclusive and independent events. Why can mutually exclusive events with non-zero probability never be independent?
+ 배반: 함께 일어날 수 없음, 예: 짝수와 홀수 // Mutually exclusive: cannot both happen, for example even and odd
+ 독립: 하나가 일어나도 다른 것의 확률이 그대로, 예: 짝수와 3의 배수 // Independent: one does not change the other’s probability, for example even and a multiple of 3
+ {1|2} × {1|3} = {1|6}이고 둘 다인 것은 6 하나 // {1|2} × {1|3} = {1|6}, and only 6 is both
+ 배반이면 하나가 일어날 때 다른 것의 확률이 0으로 바뀌므로 독립이 아님 // If they exclude each other, one happening makes the other’s probability 0, so they are not independent
= 표에서 구하는 조건부확률 // Conditional probability from a table
A 표는 학생 100명의 통학 방법입니다. 한 명을 뽑을 때 P(버스 ∣ 고학년)과 P(고학년 ∣ 버스)를 구하고, 학년과 버스 타기가 독립인지 판단하세요. // The table shows how 100 students get to school. For one student chosen at random, find P(bus ∣ senior) and P(senior ∣ bus), and decide whether grade and taking the bus are independent.
~ tb; ,버스//Bus,걷기//Walk/저학년//Junior,18,27/고학년//Senior,33,22
+ P(버스 ∣ 고학년) = {33|55} = {3|5} // P(bus ∣ senior) = {33|55} = {3|5}
+ P(고학년 ∣ 버스) = {33|51} = {11|17} // P(senior ∣ bus) = {33|51} = {11|17}
+ P(버스) = {51|100} = 0.51로 0.6과 다름 // P(bus) = {51|100} = 0.51, which is not 0.6
+ 독립이 아님 // They are not independent
= 연속 성공 // At least three successes
T 양궁 선수가 10점을 맞힐 확률은 {2|3}입니다. 5발 중 적어도 4발이 10점일 확률과, 10점을 적어도 한 번 맞힐 확률이 0.99보다 크려면 몇 발을 쏘아야 하는지 구하세요. // An archer hits the 10 with probability {2|3}. Find the probability of at least four 10s in 5 arrows. How many arrows are needed for the chance of at least one 10 to exceed 0.99?
+ 4발: 5C4 × {16|81} × {1|3} = {80|243} // Four: 5C4 × {16|81} × {1|3} = {80|243}
+ 5발: {32|243}, 합 {112|243} // Five: {32|243}; total {112|243}
+ 1 − ({1|3})^n > 0.99에서 3^n > 100 // 1 − ({1|3})^n > 0.99 gives 3^n > 100
+ 3^4 = 81, 3^5 = 243이므로 5발 // 3^4 = 81 and 3^5 = 243, so 5 arrows
= 도박사의 착각 // The gambler’s mistake
C 공정한 동전이 다섯 번 이어서 앞면이 나왔습니다. “이제 뒷면이 나올 차례”라는 말이 왜 틀렸는지 설명하고, 여섯 번 모두 앞면일 확률과 비교하세요. // A fair coin lands heads five times in a row. Explain why “tails is due next” is wrong, and compare with the probability of six heads in a row.
+ 던질 때마다 독립이라 동전은 앞의 결과를 기억하지 않음 // Tosses are independent; the coin has no memory
+ 다음 번이 뒷면일 확률은 여전히 {1|2} // The chance of tails next is still {1|2}
+ 여섯 번 모두 앞면일 확률 ({1|2})^6 = {1|64}은 던지기 전의 확률 // Six heads in a row, ({1|2})^6 = {1|64}, is a probability before any toss
+ 이미 다섯 번 나왔다면 남은 것은 한 번뿐 // Once five have happened, only one toss remains
= 자리 배치의 확률 // Probability from arrangements
A 남학생 3명과 여학생 4명이 한 줄로 섭니다. 남학생끼리 모두 이웃할 확률과, 양 끝이 모두 여학생일 확률을 구하세요. // Three boys and four girls line up at random. Find the probability that all the boys are together, and that both ends are girls.
+ 전체 7! = 5040 // All arrangements: 7! = 5040
+ 남학생 묶음 5! × 3! = 720 // Boys as one block: 5! × 3! = 720
+ {720|5040} = {1|7}
+ 양 끝 여학생 {4|7} × {3|6} = {2|7} // Both ends girls: {4|7} × {3|6} = {2|7}
= 공정한 나누기 // Splitting the prize fairly
T 실력이 같은 두 사람이 먼저 3번 이기면 상금 64달러를 갖기로 했는데 2 : 1에서 멈추었습니다. 앞선 사람이 이길 확률을 구해 상금을 나누고, 2 : 0이었다면 어떻게 나눌지도 구하세요. // Two equal players agree that the first to win 3 games takes $64, but they stop at 2 : 1. Split the prize by each player’s chance of winning. What if they had stopped at 2 : 0?
+ 앞선 사람이 지려면 두 번을 이어서 져야 함 // The leader loses only by losing twice in a row
+ 1 − ({1|2})^2 = {3|4}
+ 64 × {3|4} = 48달러와 16달러 // 64 × {3|4} = 48, so $48 and $16
+ 2 : 0이면 지려면 세 번을 이어서 져야 함 // From 2 : 0 the leader must lose three in a row
+ 64 × {7|8} = 56달러와 8달러 // 64 × {7|8} = 56, so $56 and $8
= 스팸 메일 거르기 // Filtering spam
R 받는 메일의 40%가 스팸입니다. “무료”라는 말은 스팸의 60%, 보통 메일의 5%에 들어 있습니다. // 40% of incoming mail is spam. The word “free” is in 60% of spam and 5% of normal mail.
~ tr; 0.4 스팸//0.4 spam; 0.6 보통//0.6 normal; 0.6; 0.4; 0.05; 0.95
?A 받은 메일에 “무료”가 들어 있을 확률을 구하세요. // Find the probability that a message contains “free”.
+ 스팸이고 무료 0.4 × 0.6 = 0.24 // Spam with “free”: 0.4 × 0.6 = 0.24
+ 보통이고 무료 0.6 × 0.05 = 0.03 // Normal with “free”: 0.6 × 0.05 = 0.03
+ 0.24 + 0.03 = 0.27
?T “무료”가 든 메일이 스팸일 확률과, “무료”가 없는 메일이 스팸일 확률을 구하세요. // Find the probability that a message with “free” is spam, and that a message without it is spam.
+ {0.24|0.27} = {8|9}, 약 0.889 // {0.24|0.27} = {8|9}, about 0.889
+ “무료”가 없는 확률 1 − 0.27 = 0.73 // Without “free”: 1 − 0.27 = 0.73
+ 스팸이고 없음 0.4 × 0.4 = 0.16 // Spam without it: 0.4 × 0.4 = 0.16
+ {0.16|0.73} ≈ 0.219
?C “무료”가 든 메일을 모두 지우면 생기는 문제를 수로 설명하고, 더 나은 방법을 제안하세요. // Use numbers to explain the problem with deleting every message that contains “free”, and suggest something better.
+ 지운 메일의 약 11%는 보통 메일 // About 11% of the deleted messages are normal
+ 1000통이면 보통 메일 30통을 잃음 // In 1000 messages, 30 normal ones would be lost
+ 다른 단서도 함께 보거나 지우지 않고 스팸함으로 옮김 // Use more clues, or move the messages to a spam folder instead
= 부품의 신뢰도 // Reliability of a machine
R 부품 A와 B가 하루 동안 고장 나지 않을 확률은 각각 0.9, 0.8이고 서로 독립입니다. // Parts A and B work for a day with probabilities 0.9 and 0.8, independently.
?A 둘 다 있어야 움직이는 기계(직렬)와 하나만 있어도 움직이는 기계(병렬)가 하루 동안 움직일 확률을 구하세요. // Find the probability of working all day for a machine that needs both parts (series) and one that needs only one (parallel).
+ 직렬 0.9 × 0.8 = 0.72 // Series: 0.9 × 0.8 = 0.72
+ 둘 다 고장 0.1 × 0.2 = 0.02 // Both fail: 0.1 × 0.2 = 0.02
+ 병렬 1 − 0.02 = 0.98 // Parallel: 1 − 0.02 = 0.98
?T 부품 B를 병렬로 여러 개 달아 하루 동안 움직일 확률이 0.999보다 크게 하려면 몇 개가 필요할까요? // How many copies of part B in parallel are needed for a probability above 0.999?
+ 모두 고장 날 확률 0.2^n // All fail: 0.2^n
+ 0.2^n < 0.001
+ 0.2^4 = 0.0016, 0.2^5 = 0.00032
+ 5개 // 5 parts
?C 실제로는 병렬로 달아도 계산보다 자주 고장 날 수 있습니다. 어떤 가정이 깨졌기 때문인지 예를 들어 설명하세요. // In practice a parallel system may fail more often than calculated. Give an example and say which assumption has broken down.
+ 서로 독립이라는 가정 // The assumption of independence
+ 정전이나 높은 온도는 모든 부품을 한꺼번에 고장 냄 // A power cut or overheating can stop every part at once
+ 그러면 확률을 곱할 수 없음 // Then the probabilities cannot simply be multiplied
@h3u3
= 확률분포의 평균과 분산 // Mean and variance of a distribution
A X의 분포가 표와 같을 때 a를 구하고, 평균과 분산, Y = 2X + 1의 평균과 표준편차를 구하세요. // For the distribution in the table, find a, the mean and variance of X, and the mean and standard deviation of Y = 2X + 1.
~ tb; X,0,1,2,3/P,0.1,0.3,a,0.2
+ a = 1 − 0.6 = 0.4
+ E(X) = 0.3 + 0.8 + 0.6 = 1.7
+ E(X^2) = 0.3 + 1.6 + 1.8 = 3.7, V(X) = 3.7 − 1.7^2 = 0.81
+ E(Y) = 2 × 1.7 + 1 = 4.4, σ(Y) = 2 × 0.9 = 1.8
= 이항분포 // The binomial distribution
A 씨앗이 싹틀 확률은 0.8입니다. 씨앗 100개를 심을 때 싹트는 수 X의 평균과 표준편차를 구하고, 정규분포로 P(X ≥ 84)를 어림하세요. P(0 ≤ Z ≤ 1) = 0.3413 // A seed sprouts with probability 0.8. For 100 seeds, find the mean and standard deviation of the number X that sprout, and use a normal curve to estimate P(X ≥ 84). P(0 ≤ Z ≤ 1) = 0.3413
+ X는 B(100, 0.8)을 따름 // X follows B(100, 0.8)
+ m = 100 × 0.8 = 80
+ σ = √(100 × 0.8 × 0.2) = 4
+ z = {84 − 80|4} = 1
+ 0.5 − 0.3413 = 0.1587
= 정규분포의 표준화 // Standardizing
C 키와 몸무게처럼 단위가 다른 두 값을 z점수로 비교할 수 있는 까닭을 설명하고, 평균 165 cm, 표준편차 6 cm인 집단의 174 cm와 평균 55 kg, 표준편차 8 kg인 집단의 63 kg을 비교하세요. // Explain why z-scores let you compare values with different units. Compare 174 cm in a group with mean 165 cm and SD 6 cm, with 63 kg in a group with mean 55 kg and SD 8 kg.
+ z는 평균에서 표준편차의 몇 배만큼 떨어졌는지를 나타냄 // z tells how many standard deviations a value is from the mean
+ 나누면 단위가 없어져 같은 자로 잴 수 있음 // Dividing removes the unit, so both use the same scale
+ 키 {174 − 165|6} = 1.5 // Height: {174 − 165|6} = 1.5
+ 몸무게 {63 − 55|8} = 1, 키가 더 두드러짐 // Weight: {63 − 55|8} = 1, so the height stands out more
= 정규분포의 확률 // Normal probabilities
A 빵 한 개의 무게는 평균 120 g, 표준편차 5 g인 정규분포를 따릅니다. 115 g 이상 130 g 이하일 확률과, 빵 500개 중 110 g보다 가벼운 것의 개수를 구하세요. P(0 ≤ Z ≤ 1) = 0.3413, P(0 ≤ Z ≤ 2) = 0.4772 // Loaves weigh 120 g on average with SD 5 g, normally distributed. Find the probability of a weight from 115 g to 130 g, and how many of 500 loaves weigh less than 110 g. P(0 ≤ Z ≤ 1) = 0.3413, P(0 ≤ Z ≤ 2) = 0.4772
~ be; -1; 2; -1:115; 0:120; 2:130
+ z = −1과 z = 2 // z = −1 and z = 2
+ 0.3413 + 0.4772 = 0.8185
+ 110 g은 z = −2: 0.5 − 0.4772 = 0.0228 // 110 g is z = −2: 0.5 − 0.4772 = 0.0228
+ 500 × 0.0228 = 11.4, 약 11개 // 500 × 0.0228 = 11.4, about 11 loaves
= 거꾸로 찾는 기준 // Working back to a cut-off
T 시험 점수는 평균 68점, 표준편차 12점인 정규분포를 따릅니다. 상위 10%에 들려면 몇 점 이상이어야 할까요? 표준편차가 6점인 시험이었다면 기준이 어떻게 달라지는지도 구하세요. P(0 ≤ Z ≤ 1.28) = 0.4 // Test scores are normal with mean 68 and SD 12. What score puts you in the top 10%? How would it change if the SD were 6? P(0 ≤ Z ≤ 1.28) = 0.4
~ be; 1.28; 4; 0:68; 1.28:?
+ 0.5 − 0.4 = 0.1이므로 z = 1.28 // 0.5 − 0.4 = 0.1, so z = 1.28
+ 68 + 1.28 × 12 = 83.36
+ 약 84점 이상 // About 84 or more
+ 표준편차 6: 68 + 1.28 × 6 = 75.68, 점수가 모여 있어 기준이 낮아짐 // With SD 6: 68 + 1.28 × 6 = 75.68; the scores are closer together, so the cut-off is lower
= 표본평균은 왜 덜 흩어질까 // Why sample means vary less
C 모집단에서 크기 n인 표본의 평균을 구하면 표준편차가 {σ|√(n)}로 작아집니다. 왜 그런지 말로 설명하고, 표준편차를 반으로 줄이려면 표본을 몇 배로 해야 하는지 쓰세요. // The mean of a sample of size n has standard deviation {σ|√(n)}. Explain in words why this is smaller than σ, and say how many times larger the sample must be to halve it.
+ 큰 값과 작은 값이 섞여 서로 지워짐 // High and low values in a sample balance each other
+ 표본이 클수록 평균이 모평균 가까이 모임 // Larger samples have means closer to the population mean
+ 반으로 줄이려면 √(n)이 2배 // To halve it, √(n) must double
+ n은 4배 // So n must be 4 times as large
= 모평균의 추정 // Estimating a mean
A 표준편차가 15분인 모집단에서 학생 100명을 뽑아 하루 독서 시간의 평균 42분을 얻었습니다. 모평균의 95% 신뢰구간을 구하고, 구간의 길이를 3분 이하로 하려면 몇 명이 필요한지 구하세요. (1.96 사용) // A sample of 100 students reads 42 minutes a day on average; the population SD is 15 minutes. Find the 95% confidence interval for the mean. How many students make the interval at most 3 minutes long? (Use 1.96.)
+ 1.96 × {15|√(100)} = 2.94
+ 39.06 ≤ m ≤ 44.94
+ 2 × 1.96 × {15|√(n)} ≤ 3에서 √(n) ≥ 19.6 // 2 × 1.96 × {15|√(n)} ≤ 3 gives √(n) ≥ 19.6
+ n ≥ 384.16이므로 385명 // n ≥ 384.16, so 385 students
= 게임의 기댓값 // Is the game worth it?
T 주사위 두 개를 던져 눈의 합이 7이면 9달러, 같은 눈이면 5달러를 받고 그 밖에는 받지 않습니다. 한 번 하는 값이 2.50달러일 때 할 만한지 판단하고, 공정한 게임이 되는 값을 구하세요. // Roll two dice: a total of 7 pays $9, doubles pay $5, and anything else pays nothing. A turn costs $2.50. Is it worth playing? What cost would make the game fair?
+ 합이 7일 확률 {6|36} = {1|6} // P(total of 7) = {6|36} = {1|6}
+ 같은 눈일 확률 {6|36} = {1|6}, 둘은 겹치지 않음 // P(doubles) = {6|36} = {1|6}, and the two cannot overlap
+ 9 × {1|6} + 5 × {1|6} = {7|3} ≈ 2.33달러 // 9 × {1|6} + 5 × {1|6} = {7|3} ≈ 2.33 dollars
+ 2.50달러보다 작아 한 번에 평균 17센트 손해, 공정한 값은 약 2.33달러 // Less than $2.50, so you lose about 17 cents a turn on average; a fair cost is about $2.33
= 비행기 예약 // Overbooking a flight
R 항공사는 좌석이 189석인 비행기에 표 200장을 팔았습니다. 손님이 나타날 확률은 0.9이고 서로 독립입니다. // An airline sells 200 tickets for a plane with 189 seats. Each passenger shows up with probability 0.9, independently.
~ be; 2.12; 4; 0:180; 2.12:189
?A 나타나는 손님 수 X의 평균과 표준편차를 구하세요. √(2) = 1.414 // Find the mean and standard deviation of the number X who show up. √(2) = 1.414
+ m = 200 × 0.9 = 180
+ σ = √(200 × 0.9 × 0.1) = √(18)
+ 3√(2) ≈ 4.24
?T 자리가 모자랄 확률 P(X > 189)를 정규분포로 어림하고, 1년에 300번 운항하면 몇 번쯤 생기는지 구하세요. P(0 ≤ Z ≤ 2.12) = 0.4830 // Estimate P(X > 189), the chance of too few seats, with a normal curve. About how often would it happen in 300 flights? P(0 ≤ Z ≤ 2.12) = 0.4830
+ z = {189 − 180|4.24} ≈ 2.12
+ 0.5 − 0.4830 = 0.017
+ 300 × 0.017 = 5.1, 약 5번 // 300 × 0.017 = 5.1, about 5 times
?C 가족 손님이 많은 휴가철에는 이 계산이 잘 맞지 않을 수 있습니다. 이항분포의 어떤 조건이 깨지는지 설명하세요. // In holiday season, with many families, this calculation may not fit well. Explain which binomial condition breaks down.
+ 가족은 함께 오거나 함께 안 오므로 독립이 아님 // Families come together or not at all, so passengers are not independent
+ 나타날 확률도 0.9와 다를 수 있음 // The chance of showing up may not be 0.9 either
+ 그러면 실제로는 더 넓게 흩어져 자리가 모자라는 일이 늘 수 있음 // Results then spread more widely, so shortages may be more common
= 전구의 수명 // Light-bulb lifetimes
R 전구의 수명은 평균 2000시간, 표준편차 80시간인 정규분포를 따릅니다. // Bulbs last 2000 hours on average with SD 80 hours, normally distributed.
?A 전구 하나의 수명이 1960시간보다 짧을 확률을 구하세요. P(0 ≤ Z ≤ 0.5) = 0.1915 // Find the probability that one bulb lasts less than 1960 hours. P(0 ≤ Z ≤ 0.5) = 0.1915
+ z = {1960 − 2000|80} = −0.5
+ 0.5 − 0.1915 = 0.3085
?T 전구 16개의 평균 수명이 1960시간보다 짧을 확률을 구하고, 앞의 답과 비교하세요. P(0 ≤ Z ≤ 2) = 0.4772 // Find the probability that the mean of 16 bulbs is less than 1960 hours, and compare. P(0 ≤ Z ≤ 2) = 0.4772
+ 표본평균의 표준편차 {80|√(16)} = 20 // SD of the sample mean: {80|√(16)} = 20
+ z = {1960 − 2000|20} = −2
+ 0.5 − 0.4772 = 0.0228
+ 하나일 때의 0.3085보다 훨씬 작음 // Much smaller than 0.3085 for one bulb
?C 가게가 16개를 재어 평균 1950시간을 얻었습니다. 회사의 “평균 2000시간”이라는 말을 의심할 만한지 까닭을 설명하세요. // A store tests 16 bulbs and gets a mean of 1950 hours. Explain whether this is a good reason to doubt the claimed mean of 2000 hours.
+ z = {1950 − 2000|20} = −2.5
+ 말이 맞다면 이런 평균은 100번에 한 번도 나오기 어려움 // If the claim is true, such a mean happens less than 1 time in 100
+ 의심할 만하지만, 표본을 고르게 뽑았는지 확인하고 더 재어 보아야 함 // It is a reason to doubt the claim, but check that the sample was random and test more bulbs
@h3u4
= 여러 꼴의 극한 // Limits of sequences
A 다음 극한을 구하세요.  ① lim {4n^2 − n|(2n + 1)(n − 3)}  ② lim {3^(n + 1) + 2^n|3^n − 2^n}  ③ lim (√(n^2 + 8n) − n) (n → ∞) // Find each limit as n → ∞.  ① lim {4n^2 − n|(2n + 1)(n − 3)}  ② lim {3^(n + 1) + 2^n|3^n − 2^n}  ③ lim (√(n^2 + 8n) − n)
+ ① n^2으로 나누면 {4|2} = 2 // ① Divide by n^2: {4|2} = 2
+ ② 3^n으로 나누면 (3 + ({2|3})^n) ÷ (1 − ({2|3})^n) // ② Divide by 3^n: (3 + ({2|3})^n) ÷ (1 − ({2|3})^n)
+ ({2|3})^n → 0이므로 3 // ({2|3})^n → 0, so the limit is 3
+ ③ {8n|√(n^2 + 8n) + n} → {8|2} = 4
= 등비급수 // A geometric series
A 급수 9 − 6 + 4 − {8|3} + …의 합을 구하고, 순환소수 0.363636…을 등비급수로 기약분수로 나타내세요. // Find the sum of 9 − 6 + 4 − {8|3} + …, and use a geometric series to write 0.363636… as a fraction in lowest terms.
+ r = −{2|3}, ∣r∣ < 1이므로 수렴 // r = −{2|3} and ∣r∣ < 1, so it converges
+ 9 ÷ (1 + {2|3}) = 9 × {3|5} = {27|5}
+ 0.36 + 0.0036 + …: 첫째항 0.36, 공비 0.01 // 0.36 + 0.0036 + …: first term 0.36, ratio 0.01
+ 0.36 ÷ 0.99 = {4|11}
= 항이 0으로 가도 // When the terms go to 0
C “aₙ → 0이면 급수 a₁ + a₂ + …는 수렴한다.”가 틀렸음을 1 + {1|2} + {1|3} + {1|4} + …로 설명하세요. // Use 1 + {1|2} + {1|3} + {1|4} + … to explain why “if aₙ → 0 then a₁ + a₂ + … converges” is false.
+ 항은 0으로 감 // The terms do go to 0
+ {1|3} + {1|4} > {1|2}, 다음 네 항의 합도 {1|2}보다 큼 // {1|3} + {1|4} > {1|2}, and the next four terms also add to more than {1|2}
+ {1|2}보다 큰 묶음을 끝없이 만들 수 있어 합이 한없이 커짐 // You can make endless groups each worth more than {1|2}, so the sum has no limit
+ 바른 것은 거꾸로: 급수가 수렴하면 aₙ → 0 // The true statement goes the other way: if the series converges, then aₙ → 0
= 수렴하는 x의 범위 // For which x does it converge?
A 급수 1 + (2x − 3) + (2x − 3)^2 + …가 수렴하는 x의 범위를 구하고, 합이 4가 되는 x를 구하세요. // For which x does 1 + (2x − 3) + (2x − 3)^2 + … converge? Find x when the sum is 4.
+ −1 < 2x − 3 < 1
+ 1 < x < 2
+ 합 {1|1 − (2x − 3)} = {1|4 − 2x} = 4 // Sum: {1|1 − (2x − 3)} = {1|4 − 2x} = 4
+ 4 − 2x = {1|4}, x = {15|8}, 범위 안에 있음 // 4 − 2x = {1|4} gives x = {15|8}, which is in the range
= 점화식의 극한 // Limit of a recurrence
T a₁ = 1, aₙ₊₁ = {1|2}aₙ + 3일 때 a₂, a₃을 구하고, aₙ − 6이 등비수열임을 보인 뒤 극한을 구하세요. // Let a₁ = 1 and aₙ₊₁ = {1|2}aₙ + 3. Find a₂ and a₃, show that aₙ − 6 is geometric, and find the limit.
+ a₂ = 3.5, a₃ = 4.75
+ aₙ₊₁ − 6 = {1|2}aₙ − 3 = {1|2}(aₙ − 6)
+ aₙ = 6 − 5 × ({1|2})^(n − 1)
+ ({1|2})^(n − 1) → 0이므로 극한은 6 // ({1|2})^(n − 1) → 0, so the limit is 6
= 0.999… = 1 // Is 0.999… equal to 1?
C 0.999…가 1과 같은 까닭을 등비급수로 설명하고, “1에 아주 가깝지만 같지는 않다”는 생각의 잘못을 말하세요. // Use a geometric series to explain why 0.999… equals 1. What is wrong with “it is very close to 1 but not equal”?
+ 0.9 + 0.09 + 0.009 + …, 공비 {1|10} // 0.9 + 0.09 + 0.009 + … has ratio {1|10}
+ 0.9 ÷ (1 − 0.1) = 1
+ 0.999…는 유한 번 쓴 수가 아니라 부분합의 극한을 나타내는 한 수 // 0.999… is not a number with finitely many 9s; it is the limit of the partial sums
+ 다르다면 두 수 사이에 다른 수가 있어야 하는데 하나도 없음 // If they were different there would be a number between them, and there is none
= 도형의 넓이의 합 // Adding areas for ever
A 한 변이 8 cm인 정삼각형의 각 변의 중점을 이어 안에 정삼각형을 그리는 일을 끝없이 되풀이합니다. 모든 삼각형의 둘레의 합과 넓이의 합을 구하세요. // Start with an equilateral triangle of side 8 cm. Join the midpoints of its sides to make a smaller one, and repeat for ever. Find the total of all the perimeters and of all the areas.
~ gr; -0.5,8.5,-0.5,7.5; =; !; G0,0,8,0; G8,0,4,6.928; G4,6.928,0,0; G2,3.464,6,3.464; G6,3.464,4,0; G4,0,2,3.464; G3,1.732,5,1.732; G5,1.732,4,3.464; G4,3.464,3,1.732
+ 둘레 24, 12, 6, …: 공비 {1|2} // Perimeters 24, 12, 6, …: ratio {1|2}
+ 24 ÷ (1 − {1|2}) = 48 cm
+ 넓이 16√(3), 4√(3), …: 공비 {1|4} // Areas 16√(3), 4√(3), …: ratio {1|4}
+ 16√(3) ÷ (1 − {1|4}) = {64√(3)|3} cm²
= 부분합으로 구하기 // Using partial sums
T 급수 {1|1 × 3} + {1|3 × 5} + {1|5 × 7} + …의 합을 구하고, 부분합과 합의 차가 0.01보다 작아지는 가장 작은 항의 수 n을 구하세요. // Find the sum of {1|1 × 3} + {1|3 × 5} + {1|5 × 7} + …, and the least number of terms n that brings the partial sum within 0.01 of it.
+ {1|(2k − 1)(2k + 1)} = {1|2}({1|2k − 1} − {1|2k + 1})
+ Sₙ = {1|2}(1 − {1|2n + 1}) → {1|2}
+ 차 {1|2(2n + 1)} < 0.01 // Difference: {1|2(2n + 1)} < 0.01
+ 2n + 1 > 50에서 n > 24.5, n = 25 // 2n + 1 > 50 gives n > 24.5, so n = 25
= 매일 먹는 약 // Taking a pill every day
R 날마다 같은 시각에 약 100 mg을 먹습니다. 하루가 지나면 몸속에 있던 약의 40%가 남습니다. // A patient takes 100 mg of a medicine at the same time every day. After a day, 40% of the medicine in the body remains.
?A 첫째, 둘째, 셋째 약을 먹은 바로 뒤 몸속의 양을 구하세요. // Find the amount in the body right after the first, second and third pills.
+ 100 mg
+ 100 × 0.4 + 100 = 140 mg
+ 140 × 0.4 + 100 = 156 mg
?T 오래 먹을 때 약을 먹은 바로 뒤의 양이 가까워지는 값을 구하고, 200 mg이 넘으면 위험할 때 안전한지, 하루 양을 얼마까지 늘려도 되는지 구하세요. // Find the value the amount approaches in the long run. If more than 200 mg is dangerous, is this safe, and what is the largest safe daily dose?
+ 100 + 100 × 0.4 + 100 × 0.4^2 + …
+ {100|1 − 0.4} ≈ 166.7 mg, 200보다 작아 안전 // {100|1 − 0.4} ≈ 166.7 mg, below 200, so it is safe
+ {D|0.6} ≤ 200
+ D ≤ 120 mg
?C 약을 계속 먹는데도 몸속의 양이 끝없이 늘지 않는 까닭을 설명하세요. // Explain why the amount in the body does not grow for ever even though the patient keeps taking pills.
+ 몸속에 많을수록 하루에 빠져나가는 양(60%)도 많아짐 // The more there is, the more the body removes each day (60%)
+ 빠져나가는 양이 먹는 양 100 mg과 같아지면 더 늘지 않음 // Growth stops when the amount removed equals the 100 mg taken
+ 공비 0.4가 1보다 작아 급수가 수렴함 // The ratio 0.4 is less than 1, so the series converges
= 돈이 도는 효과 // Money going around
R 도시가 관광객에게서 100만 달러를 벌었습니다. 주민은 번 돈의 75%를 다시 도시 안에서 쓰고, 이 일이 되풀이됩니다. // A town earns $1 million from tourists. People spend 75% of what they earn inside the town, and this repeats.
?A 처음 세 단계까지 도시 안에서 번 돈의 합을 구하세요. (단위: 만 달러) // Find the total earned in the town over the first three rounds. (Use thousands of dollars.)
+ 100, 75, 56.25 // 1000, 750, 562.5
+ 합 231.25만 달러 // Total: 2312.5 thousand dollars
?T 끝없이 되풀이될 때의 합은 처음의 몇 배일까요? 합이 처음의 5배가 되려면 몇 %를 도시 안에서 써야 할까요? // If this goes on for ever, how many times the first amount is the total? What percent must be spent in town to make the total 5 times the first amount?
+ {1|1 − 0.75} = 4배 // {1|1 − 0.75} = 4 times
+ {1|1 − r} = 5
+ r = 0.8, 80%
?C 실제로는 4배보다 작을 까닭을 두 가지 설명하세요. // Give two reasons why the real effect would be less than 4 times.
+ 세금과 저축, 인터넷 쇼핑으로 돈이 도시 밖으로 나감 // Taxes, saving and online shopping take money out of town
+ 사람마다 쓰는 비율이 달라 75%가 늘 지켜지지 않음 // The 75% is not the same for everyone or every round
+ 되풀이에는 시간이 걸려 끝까지 다 일어나지 않음 // Each round takes time, so the series is never completed
@h3u5
= 곱과 몫의 미분 // Product and quotient rules
A 미분하세요.  ① y = x^2 e^x  ② y = {ln x|x} (x > 0). 그리고 각각 y′ = 0이 되는 x를 구하세요. // Differentiate  ① y = x^2 e^x  and ② y = {ln x|x} (x > 0). In each case find where y′ = 0.
+ ① y′ = 2x e^x + x^2 e^x = x(x + 2)e^x
+ x = 0, −2
+ ② y′ = {1 − ln x|x^2}
+ ln x = 1에서 x = e // ln x = 1 gives x = e
= 합성함수의 미분 // The chain rule
A f(x) = √(3x^2 + 4)일 때 f′(x)를 구하고, x = 2에서의 접선의 식을 구하세요. // For f(x) = √(3x^2 + 4), find f′(x) and the tangent line at x = 2.
+ f′(x) = {1|2}(3x^2 + 4)^(−1/2) × 6x
+ f′(x) = {3x|√(3x^2 + 4)}
+ f(2) = 4, f′(2) = {6|4} = {3|2}
+ y = {3|2}(x − 2) + 4 = {3|2}x + 1
= e가 특별한 까닭 // What makes e special
C y = 2^x과 y = 3^x의 x = 0에서의 접선의 기울기는 약 0.693과 1.099입니다. 이를 써서 수 e가 어떤 수인지, 왜 미분에서 편리한지 설명하세요. // At x = 0, the tangents to y = 2^x and y = 3^x have slopes of about 0.693 and 1.099. Use this to explain what the number e is and why it is convenient in calculus.
~ gr; -2.5,2.5,-0.6,5; E2; E3; p0,1; y1
+ 2와 3 사이에 기울기가 꼭 1이 되는 밑이 있고 그것이 e ≈ 2.718 // Between 2 and 3 there is a base with slope exactly 1, and it is e ≈ 2.718
+ y = a^x의 도함수는 a^x × (x = 0에서의 기울기) // The derivative of y = a^x is a^x × (its slope at x = 0)
+ a = e이면 이 수가 1이라 y = e^x은 미분해도 그대로 // For a = e that factor is 1, so y = e^x is its own derivative
+ 다른 밑이면 ln a가 붙음 // Other bases bring in a factor ln a
= 음함수의 접선 // Tangent to an implicit curve
A 곡선 x^2 + 3y^2 = 21 위의 점 (3, 2)에서의 접선의 기울기와 식을 구하세요. // Find the slope and equation of the tangent to x^2 + 3y^2 = 21 at (3, 2).
~ gr; -6,8.5,-3.5,4.5; O0,0,4.583,2.646; P-0.5,3.5; p3,2,(3, 2)
+ 2x + 6y {dy|dx} = 0
+ {dy|dx} = −{x|3y}
+ (3, 2)에서 −{3|6} = −{1|2} // At (3, 2): −{3|6} = −{1|2}
+ y = −{1|2}x + {7|2}
= 최댓값을 주는 직사각형 // The largest rectangle under a curve
T 곡선 y = e^(−x)와 x축, y축 사이의 제1사분면에 한 꼭짓점이 곡선 위에 있는 직사각형을 그립니다. 넓이의 최댓값을 구하고, 최대임을 확인하세요. // In Quadrant I, a rectangle has two sides on the axes and a corner on y = e^(−x). Find its greatest area and confirm that it is a maximum.
~ gr; -0.5,4,-0.25,1.4; b0,0,1.5,0.223; J0,4|E0.36788,0,1; p1.5,0.223; y1
+ S(x) = x e^(−x)
+ S′(x) = (1 − x)e^(−x)
+ 0 < x < 1이면 양수, x > 1이면 음수 // Positive for 0 < x < 1 and negative for x > 1
+ x = 1에서 최댓값 {1|e} // Greatest at x = 1, with area {1|e}
= 이계도함수로 읽는 모양 // Reading shape from the second derivative
C 이계도함수의 부호가 그래프의 휘는 방향을 알려 주는 까닭을 접선의 기울기로 설명하고, 변곡점이 무엇인지 y = x^3 − 3x^2으로 보이세요. // Use tangent slopes to explain why the sign of the second derivative tells which way a graph bends. Show what an inflection point is with y = x^3 − 3x^2.
~ gr; -1.5,4,-5,3; P1,-3,0,0; x3
+ f″ > 0이면 기울기가 점점 커져 아래로 볼록 // If f″ > 0 the slopes increase, so the graph is concave up
+ f″ < 0이면 기울기가 점점 작아져 위로 볼록 // If f″ < 0 the slopes decrease, so it is concave down
+ y″ = 6x − 6은 x = 1에서 음에서 양으로 바뀜 // y″ = 6x − 6 changes from negative to positive at x = 1
+ 변곡점은 휘는 방향이 바뀌는 점 (1, −2) // The inflection point, where the bend changes, is (1, −2)
= 역함수의 기울기 // Slope of an inverse
A f(x) = x^3 + 2x − 1의 역함수를 g라 할 때 g(2)와 g′(2)를 구하세요. // Let g be the inverse of f(x) = x^3 + 2x − 1. Find g(2) and g′(2).
+ f(1) = 1 + 2 − 1 = 2이므로 g(2) = 1 // f(1) = 1 + 2 − 1 = 2, so g(2) = 1
+ f′(x) = 3x^2 + 2, f′(1) = 5
+ g′(2) = {1|f′(1)} = {1|5}
= 근의 개수 // How many solutions?
T 방정식 e^x = kx가 실근을 갖지 않는 양수 k의 범위를 구하세요. y = {e^x|x}의 증가와 감소를 써 보세요. // For which positive k does e^x = kx have no real solution? Study where y = {e^x|x} rises and falls.
~ gr; -1.5,2.5,-1,7; J-1.5,1.95|E2.71828; P2.71828,0; P1.6,0
+ x ≤ 0이면 왼쪽은 양수, 오른쪽은 0 이하라 근이 없음 // For x ≤ 0 the left side is positive and the right is not, so there is no solution
+ x > 0에서 y′ = {(x − 1)e^x|x^2} // For x > 0, y′ = {(x − 1)e^x|x^2}
+ x = 1에서 최솟값 e // The least value is e, at x = 1
+ 0 < k < e이면 실근이 없음 // There is no real solution for 0 < k < e
= 소문의 속도 // How fast a video spreads
R 영상을 본 사람의 수는 t일 뒤 N(t) = {5000|1 + 49e^(−t)}명입니다. // After t days, N(t) = {5000|1 + 49e^(−t)} people have seen a video.
~ gr; -0.6,9,-700,5600; J0,8.8|W5000,49,1; x2; x8
?A 처음 본 사람의 수와, 오랜 시간이 지난 뒤 가까워지는 수를 구하세요. // Find the number at the start and the number approached after a long time.
+ N(0) = {5000|50} = 100
+ t → ∞이면 e^(−t) → 0 // As t → ∞, e^(−t) → 0
+ 5000명에 가까워짐 // N approaches 5000
?T N이 2500명이 되는 때와 그때의 빠르기 N′(t)를 구하세요. ln 49 ≈ 3.89 // Find when N reaches 2500 and the rate N′(t) at that moment. ln 49 ≈ 3.89
+ 49e^(−t) = 1에서 t = ln 49 ≈ 3.9일 // 49e^(−t) = 1 gives t = ln 49 ≈ 3.9 days
+ N′(t) = {5000 × 49e^(−t)|(1 + 49e^(−t))^2}
+ 49e^(−t) = 1을 넣으면 {5000|4} = 1250 // Put in 49e^(−t) = 1: {5000|4} = 1250
+ 하루 1250명의 빠르기 // A rate of 1250 people per day
?C 이때 가장 빠르게 퍼지는 까닭을 본 사람과 아직 안 본 사람의 수로 설명하세요. // Use the numbers who have and have not seen it to explain why the video spreads fastest at this moment.
+ 처음에는 알려 줄 사람이 적어 느림 // At first few people can share it, so it is slow
+ 나중에는 아직 안 본 사람이 적어 느림 // Later few people are left who have not seen it
+ 둘이 반반일 때 새로 만나는 일이 가장 많음 // Half and half gives the most new contacts
= 진동하는 용수철 // A bouncing spring
R 용수철에 달린 추의 위치는 t초 뒤 x(t) = e^(−t) cos t (cm)입니다. // A weight on a spring is at x(t) = e^(−t) cos t (cm) after t seconds.
?A 속도 x′(t)를 구하고, t = 0일 때 위치와 속도를 구하세요. // Find the velocity x′(t), and the position and velocity at t = 0.
+ x′(t) = −e^(−t) cos t − e^(−t) sin t
+ x′(t) = −e^(−t)(sin t + cos t)
+ x(0) = 1 cm, x′(0) = −1 cm/s
?T 추가 처음으로 멈추는 때와 그때의 위치를 구하고, x″ + 2x′ + 2x = 0이 성립함을 확인하세요. // Find when the weight first stops and where it is. Then verify that x″ + 2x′ + 2x = 0.
+ sin t + cos t = 0에서 tan t = −1, t = {3π|4} // sin t + cos t = 0 gives tan t = −1, t = {3π|4}
+ x = −{√(2)|2}e^(−3π/4) ≈ −0.067 cm
+ x″ = 2e^(−t) sin t
+ x″ + 2x′ + 2x = e^(−t)(2 sin t − 2 sin t − 2 cos t + 2 cos t) = 0
?C e^(−t)과 cos t가 각각 움직임의 어떤 모습을 만드는지 설명하세요. // Explain what each of e^(−t) and cos t contributes to the motion.
+ cos t는 왔다 갔다 하는 움직임 // cos t makes the weight move back and forth
+ e^(−t)은 흔들리는 폭을 점점 줄임 // e^(−t) shrinks the size of the swing
+ 그래서 추가 0에 가까워지며 멈춤 // So the weight settles towards 0
`);
