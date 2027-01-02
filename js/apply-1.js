/* 중1 응용 카드 (1~5단원). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.g1u1 = `
# 남김없이 나눠 담는 간식 꾸러미 // Snack bags with nothing left over
@ vn; 2 × 2; 2 × 2 × 3; 3; ; 48; 36 :: 겹친 곳이 두 수에 함께 들어 있는 소인수 // The overlap holds the prime factors that both numbers share
k 5,3
~ 생일잔치에 쓸 사탕 48개와 초콜릿 36개가 있어요. 꾸러미마다 똑같이 나누어 담고 하나도 남기지 않으려고 해요. // For a birthday party there are 48 candies and 36 chocolates. Every bag must be the same, with nothing left over.
? 꾸러미는 최대 몇 개까지 만들 수 있고, 한 꾸러미에는 무엇이 몇 개씩 들어갈까요? // What is the greatest number of bags, and what goes into each one?
- 꾸러미의 수는 48과 36을 모두 나누어떨어지게 해야 한다 // The number of bags must divide both 48 and 36
- "최대"이므로 최대공약수를 구한다 // "Greatest" means the greatest common divisor
- 각각을 꾸러미의 수로 나눈다 // Divide each amount by the number of bags
> 48 = 2^4 × 3 :: 소인수분해 // Prime factorization
> 36 = 2^2 × 3^2
> 2^2 × 3 = 12 :: 함께 들어 있는 소인수만 곱한다 // Multiply only the shared factors
> 48 ÷ 12 = 4, 36 ÷ 12 = 3 :: 한 꾸러미에 사탕 4개, 초콜릿 3개 // Each bag has 4 candies and 3 chocolates
> 꾸러미 12개 || 12 bags
^ 12 × 4 = 48, 12 × 3 = 36 // 12 × 4 = 48 and 12 × 3 = 36
? 가로 180 cm, 세로 120 cm인 벽에 되도록 큰 정사각형 타일을 빈틈없이 붙이려면 타일의 한 변은 몇 cm이고 몇 장이 필요할까요? // A wall is 180 cm by 120 cm. What is the largest square tile that covers it exactly, and how many are needed?
> 180 = 2^2 × 3^2 × 5, 120 = 2^3 × 3 × 5 :: 소인수분해 // Factor both
> 2^2 × 3 × 5 = 60 :: 한 변 60 cm // A side of 60 cm
> 3 × 2 = 6 :: 180 ÷ 60 = 3, 120 ÷ 60 = 2. 모두 6장 // 180 ÷ 60 = 3 and 120 ÷ 60 = 2, so 6 tiles
? 귤 62개를 나누어 주면 2개가 남고 사과 47개를 나누어 주면 2개가 남아요. 똑같이 받은 학생은 최대 몇 명일까요? // Sharing 62 oranges leaves 2 over, and sharing 47 apples leaves 2 over. What is the greatest possible number of students?
> 62 − 2 = 60, 47 − 2 = 45 :: 실제로 나누어 준 개수 // The amounts really handed out
> 60 = 2^2 × 3 × 5, 45 = 3^2 × 5 → 15 :: 최대공약수. 15명 // The greatest common divisor: 15 students
! 최소공배수 144를 구한다 :: 나누어 담는 문제는 약수이다. 꾸러미가 144개면 사탕이 모자란다 // Find the least common multiple, 144 :: Sharing is about divisors. With 144 bags there are not enough candies
* 똑같이 나누어 최대한 많이: 최대공약수. // Share equally among as many as possible: greatest common divisor.
---
: 생일잔치 준비를 맡았어요. 사탕 사십팔 개, 초콜릿 삼십육 개를 똑같은 꾸러미로 나누는데, 누구는 많고 누구는 적으면 큰일 나겠죠? // You are in charge of party bags: forty-eight candies and thirty-six chocolates. If the bags are not equal, there will be trouble!
$ 48 ÷ ? , 36 ÷ ? :: 꾸러미가 몇 개든 사탕도 초콜릿도 나머지 없이 나누어져야 해요. 두 수를 모두 나누는 수, 바로 공약수예요. // Whatever the number of bags, both must divide with no remainder. A number that divides both is a common divisor.
? 두 개로 나눠도 되고 세 개로 나눠도 되죠. 가장 많이 만들려면 어떤 공약수를 골라야 할까요? // Two bags would work, three would too. For the most bags, which common divisor should we pick?
: 가장 큰 것, 최대공약수예요. 하나씩 찾아봐도 되지만 소인수분해를 하면 빠르고 빠뜨리지 않아요. // The greatest one. You could hunt for it, but prime factors are faster and miss nothing.
$ 48 = 2 × 2 × 2 × 2 × 3 :: 사십팔은 이가 네 개, 삼이 하나예요. // Forty-eight has four twos and one three.
$ 36 = 2 × 2 × 3 × 3 :: 삼십육은 이가 두 개, 삼이 두 개고요. // Thirty-six has two twos and two threes.
$ 2 × 2 × 3 = 12 :: 둘 다 가진 것만 골라요. 이 두 개와 삼 하나, 곱하면 십이. 열두 꾸러미를 만들 수 있어요. // Take only what both have: two twos and one three. That makes twelve bags.
$ 48 ÷ 12 = 4, 36 ÷ 12 = 3 :: 한 꾸러미에 사탕 네 개, 초콜릿 세 개. 정말 하나도 남지 않네요! // Each bag gets four candies and three chocolates, with nothing left over!
: 똑같이 나누어 최대한 많이, 이 말이 보이면 최대공약수를 떠올리세요. 타일을 붙일 때도 마찬가지예요. // Share equally among as many as possible: think greatest common divisor. Tiling a wall works the same way.
# 두 버스가 다시 만나는 시각 // When do the two buses meet again?
@ tb; A,12,24,36,48/B,18,36,54,72 :: 9시부터 몇 분 뒤에 출발하는지. 36이 함께 나온다 // Minutes after 9:00. Both rows contain 36
k 5,3
~ 정류장에서 A 버스는 12분마다, B 버스는 18분마다 출발해요. 오전 9시에 두 버스가 함께 출발했어요. // From one stop, bus A leaves every 12 minutes and bus B every 18 minutes. At 9:00 they leave together.
? 두 버스가 그다음에 처음으로 함께 출발하는 시각은 언제일까요? // When is the next time they leave together?
- 출발하는 시각은 12의 배수와 18의 배수이다 // The departures are multiples of 12 and of 18
- "처음으로 함께"는 최소공배수이다 // "Next together" is the least common multiple
> 12 = 2^2 × 3, 18 = 2 × 3^2 :: 소인수분해 // Factor both
> 2^2 × 3^2 = 36 :: 두 수의 소인수를 빠짐없이, 더 많은 쪽만큼 곱한다 // Take every prime as often as the number that has more of it
> 9시 36분 || 9:36 :: 36분 뒤 // 36 minutes later
^ A는 3대, B는 2대째: 12 × 3 = 18 × 2 = 36 // A's 3rd and B's 2nd: 12 × 3 = 18 × 2 = 36
? 톱니가 24개, 36개인 두 톱니바퀴가 맞물려 돌아요. 처음 맞물린 톱니가 다시 만나려면 작은 바퀴는 몇 바퀴 돌아야 할까요? // Two gears with 24 and 36 teeth turn together. How many turns does the small gear make before the same teeth meet again?
> 24와 36의 최소공배수 = 72 || LCM of 24 and 36 = 72 :: 지나간 톱니의 수가 같아야 한다 // Both must pass the same number of teeth
> 72 ÷ 24 = 3 :: 작은 바퀴 3번, 큰 바퀴 2번 // 3 turns of the small gear, 2 of the large
? 4, 5, 6 어느 수로 나누어도 1이 남는 두 자리 자연수를 구하세요. // Find the two-digit number that leaves remainder 1 when divided by 4, 5 or 6.
> 4, 5, 6의 최소공배수 = 60 || LCM of 4, 5, 6 = 60 :: 1을 빼면 모두로 나누어떨어진다 // Take away 1 and all three divide it
> 60 + 1 = 61 :: 다음은 121로 세 자리이다 // The next, 121, has three digits
! 12 × 18 = 216분 뒤 :: 216분 뒤에도 만나지만 처음은 아니다. 겹치는 소인수는 한 번만 센다 // 12 × 18 = 216 minutes later :: They do meet then, but not for the first time. Count shared factors once
* 되풀이되는 일이 처음으로 겹치는 때: 최소공배수. // When repeating events first coincide: least common multiple.
---
: 정류장에 두 버스가 나란히 서 있다가 동시에 떠났어요. 다음에 또 이런 장면을 보려면 얼마나 기다려야 할까요? // Two buses stand side by side and leave at the same moment. How long until you see that again?
$ 12, 24, 36, 48 :: 에이 버스는 십이 분마다 떠나요. 십이의 배수죠. // Bus A leaves every twelve minutes: the multiples of twelve.
$ 18, 36, 54 :: 비 버스는 십팔의 배수예요. 어, 삼십육이 양쪽에 다 있네요. // Bus B leaves at the multiples of eighteen. Look, thirty-six is in both lists.
? 이렇게 써 보면 되는데, 왜 굳이 소인수분해를 배울까요? // Listing works. So why bother with prime factors?
: 수가 크면 목록이 끝없이 길어지거든요. 소인수분해는 수가 커도 금방 끝나요. // Because with big numbers the lists go on and on. Prime factors stay quick.
$ 12 = 2 × 2 × 3, 18 = 2 × 3 × 3 :: 십이가 되려면 이가 두 개, 십팔이 되려면 삼이 두 개 필요해요. // Twelve needs two twos. Eighteen needs two threes.
$ 2 × 2 × 3 × 3 = 36 :: 둘 다 만족시키는 가장 작은 재료는 이 두 개와 삼 두 개. 곱하면 삼십육 분이에요. // The smallest set that satisfies both is two twos and two threes: thirty-six minutes.
$ 9:36 :: 그래서 아홉 시 삼십육 분에 다시 나란히 출발합니다. // So they leave together again at nine thirty-six.
: 그냥 두 수를 곱하면 겹치는 재료를 두 번 세게 돼요. 처음 만나는 때를 지나쳐 버리죠. // Just multiplying the two numbers counts shared factors twice, and you sail past the first meeting.
: 나누어 담기는 최대공약수, 다시 만나기는 최소공배수. 이렇게 구별하세요. // Sharing out is the greatest common divisor. Meeting again is the least common multiple.
# 사물함 100개의 수수께끼 // The puzzle of the 100 lockers
@ do; 100; 10 :: 사물함 100개 가운데 마지막에 열려 있는 것은 노란색만큼뿐이다 // Of 100 lockers only as many as the yellow dots stay open
k 4,3
~ 닫힌 사물함 100개가 한 줄로 있어요. 첫째 학생은 모든 사물함을 건드리고, 둘째 학생은 2의 배수, 셋째 학생은 3의 배수… 이렇게 100번째 학생까지 지나가요. // There are 100 closed lockers in a row. Student 1 touches every locker, student 2 the multiples of 2, student 3 the multiples of 3, and so on up to student 100.
~ 건드린다는 것은 열려 있으면 닫고 닫혀 있으면 여는 거예요. // To touch a locker means to close it if open and open it if closed.
? 마지막에 열려 있는 사물함은 모두 몇 개일까요? // How many lockers are open at the end?
- 어떤 사물함을 몇 번 건드리는지 생각한다 // Work out how often one locker is touched
- 홀수 번 건드리면 열려 있다 // An odd number of touches leaves it open
- 약수의 개수가 홀수인 수를 찾는다 // Find the numbers with an odd number of divisors
> 12번: 1, 2, 3, 4, 6, 12 → 6번 || no. 12: 1, 2, 3, 4, 6, 12 → 6 touches :: 12번 사물함은 12의 약수 번째 학생만 건드린다 // Locker 12 is touched only by the divisors of 12
> 9번: 1, 3, 9 → 3번 || no. 9: 1, 3, 9 → 3 touches :: 약수는 보통 둘씩 짝이 되지만 3 × 3은 짝이 자기 자신이다 // Divisors usually pair up, but in 3 × 3 the 3 pairs with itself
> 제곱수만 열린다 || only squares stay open :: 약수의 개수가 홀수인 수는 제곱수뿐이다 // Only square numbers have an odd number of divisors
> 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 → 10 :: 10개 // 10 lockers
^ 36 = 2^2 × 3^2 의 약수의 개수는 3 × 3 = 9, 홀수가 맞아요. // 36 = 2^2 × 3^2 has 3 × 3 = 9 divisors, which is odd.
? 사물함과 학생이 50씩이라면 몇 개가 열려 있을까요? // What if there are 50 lockers and 50 students?
> 7 × 7 = 49, 8 × 8 = 64 :: 50 이하의 제곱수는 1부터 49까지 // Squares up to 50 run from 1 to 49
> 7 :: 7개 // 7 lockers
? 1번부터 30번 사물함 가운데 꼭 두 번만 건드려진 것은 몇 개일까요? // Among lockers 1 to 30, how many were touched exactly twice?
> 약수가 2개 = 소수 || 2 divisors = prime :: 1과 자기 자신만 약수인 수 // Only 1 and itself divide it
> 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 → 10 :: 10개 // 10 lockers
! 큰 번호일수록 많이 건드려진다 :: 97은 소수라서 두 번뿐이다. 번호의 크기가 아니라 약수의 개수가 중요하다 // Bigger numbers are touched more often :: 97 is prime, so only twice. What matters is the number of divisors
* 약수의 개수가 홀수인 수는 제곱수뿐이다. // Only square numbers have an odd number of divisors.
---
: 세계 여러 나라 학교에서 전해 내려오는 유명한 수수께끼예요. 사물함 백 개와 학생 백 명, 정말 다 해 봐야 답을 알 수 있을까요? // This famous puzzle is told in schools all over the world. One hundred lockers, one hundred students. Do we really have to act it all out?
: 어려운 문제를 만나면 하나만 골라 자세히 들여다봐요. 십이 번 사물함을 볼까요? // When a problem is big, pick one piece and look closely. Let's watch locker twelve.
$ 12 : 1, 2, 3, 4, 6, 12 :: 일, 이, 삼, 사, 육, 십이 번째 학생이 건드려요. 뭐죠? 십이의 약수예요! // Students one, two, three, four, six and twelve touch it. What are those? The divisors of twelve!
? 여섯 번 건드린 사물함은 열려 있을까요, 닫혀 있을까요? // After six touches, is it open or closed?
$ 1 × 12, 2 × 6, 3 × 4 :: 닫혀 있어요. 약수가 둘씩 짝을 지으니까 열고 닫고, 열고 닫고, 늘 짝수 번이에요. // Closed. Divisors come in pairs, so it is open, close, open, close: an even number of times.
$ 9 = 1 × 9, 3 × 3 :: 그런데 구는 달라요. 삼 곱하기 삼에서 삼은 짝이 자기 자신이죠. 그래서 약수가 세 개, 홀수예요. // But nine is different. In three times three, the three is its own partner. So nine has three divisors, an odd number.
$ 1, 4, 9, 16, … , 100 :: 이렇게 같은 수를 두 번 곱한 제곱수만 열려 있어요. 일부터 십까지 제곱하면 되니 모두 열 개! // Only squares like this stay open. Square one up to ten and there are ten of them!
: 큰 수라고 약수가 많은 건 아니에요. 구십칠은 소수라서 딱 두 번만 건드려져요. // A big number need not have many divisors. Ninety-seven is prime and is touched just twice.
: 백 번을 해 보는 대신 하나를 깊이 보았더니 답이 나왔어요. 수학자들이 자주 쓰는 방법이랍니다. // Instead of a hundred trials we looked deeply at one. Mathematicians do this all the time.
`;

  W.g1u2 = `
# 추운 도시의 기온 읽기 // Reading winter temperatures
@ nl; -20; 0; 5; c-18; c-12; c-5; c-13 :: 하루에 네 번 잰 기온 (°C) // The temperature, taken four times in one day (°C)
k 3,2
~ 오타와의 어느 겨울날, 기온을 네 번 쟀더니 아침 −18°C, 정오 −12°C, 오후 −5°C, 밤 −13°C였어요. // On a winter day in Ottawa the temperature was −18°C in the morning, −12°C at noon, −5°C in the afternoon and −13°C at night.
? 가장 높은 기온과 가장 낮은 기온의 차, 그리고 네 기온의 평균을 구하세요. // Find the difference between the highest and lowest temperatures, and the mean of all four.
- 음수의 크기를 비교한다 // Compare the negative numbers
- 차 = 큰 수 − 작은 수 // Difference = larger − smaller
- 평균 = 합 ÷ 4 // Mean = sum ÷ 4
> −18 < −13 < −12 < −5 :: 음수는 절댓값이 클수록 작다 // A negative number is smaller when its absolute value is larger
> −5 − (−18) = −5 + 18 = 13 :: 음수를 빼는 것은 더하는 것과 같다 // Subtracting a negative is adding
> −18 − 12 − 5 − 13 = −48 :: 네 기온의 합 // The sum of the four
> −48 ÷ 4 = −12 :: 평균은 −12°C // The mean is −12°C
> 차 13도, 평균 −12°C || difference 13 degrees, mean −12°C
^ 평균과의 차: −6, 0, +7, −1 을 더하면 0 // Distances from the mean: −6, 0, +7 and −1 add to 0
? 땅에서 1 km 올라갈 때마다 기온이 6°C씩 내려가요. 땅의 기온이 10°C일 때 3 km 위는 몇 °C일까요? // The air cools by 6°C for each km you climb. If it is 10°C on the ground, what is it 3 km up?
> 10 + 3 × (−6) :: 세 번 내려간다 // It drops three times
> 10 − 18 = −8 :: 영하 8°C // −8°C
? 겨울에 오타와의 시각은 서울보다 14시간 늦어요. 서울이 화요일 오전 8시일 때 오타와는 무슨 요일 몇 시일까요? // In winter Ottawa is 14 hours behind Seoul. When it is 8 a.m. Tuesday in Seoul, what day and time is it in Ottawa?
> 8 − 14 = −6 :: 0시보다 6시간 앞 // 6 hours before midnight
> 24 − 6 = 18 :: 전날인 월요일 오후 6시 // The day before: Monday, 6 p.m.
! −5 − 18 = −23 :: 빼는 수가 −18이므로 −5 − (−18) = 13 이다 // −5 − 18 = −23 :: The number subtracted is −18, so it is −5 − (−18) = 13
* 두 온도의 차는 수직선 위의 거리이다. 늘 큰 쪽에서 뺀다. // The difference of two temperatures is a distance on the number line. Subtract from the larger.
---
: 겨울 아침, 일기예보가 영하 십팔 도래요. 낮에는 영하 오 도까지 오른다고 하고요. 도대체 몇 도나 따뜻해지는 걸까요? // On a winter morning it is minus eighteen. By afternoon it will be minus five. How much warmer is that?
$ −18 < −13 < −12 < −5 :: 먼저 줄을 세워요. 영하 십팔 도가 가장 춥죠. 숫자가 커 보여도 앞에 마이너스가 있으면 더 작은 수예요. // First line them up. Minus eighteen is the coldest. The digits look bigger, but with a minus sign it is the smaller number.
? 수직선에서 마이너스 십팔부터 마이너스 오까지 몇 칸일까요? // On the number line, how many steps from minus eighteen to minus five?
$ −5 − (−18) = 13 :: 열세 칸이에요. 식으로는 마이너스 오에서 마이너스 십팔을 빼요. // Thirteen steps. As a calculation: minus five take away minus eighteen.
$ −5 + 18 = 13 :: 음수를 빼면 더하기로 바뀌는 까닭, 빚을 없애 주면 그만큼 부자가 되는 것과 같아요. // Why does subtracting a negative become adding? Taking away a debt makes you richer by that much.
$ −18 − 12 − 5 − 13 = −48 :: 평균도 구해 봐요. 모두 영하니까 절댓값끼리 더하고 마이너스를 붙이면 마이너스 사십팔. // Now the mean. All are below zero, so add the sizes and keep the minus: minus forty-eight.
$ −48 ÷ 4 = −12 :: 음수를 양수로 나누면 음수. 평균은 영하 십이 도예요. // A negative divided by a positive is negative. The mean is minus twelve.
: 답이 네 기온의 한가운데쯤에 있는지 꼭 보세요. 영하 오와 영하 십팔 사이니까 말이 되죠? // Check that it sits somewhere among the four. It is between minus five and minus eighteen, so it makes sense.
: 온도의 차는 수직선 위의 거리, 언제나 큰 쪽에서 작은 쪽을 뺀다! // A temperature difference is a distance: always larger minus smaller!
# 계단 오르기 가위바위보 // Rock-paper-scissors on the stairs
@ nl; -4; 20; 4; c0; c14; s0,14 :: 6번 이기고 4번 지면 0에서 14로 // 6 wins and 4 losses take you from 0 to 14
k 4,5
~ 계단에서 가위바위보를 해요. 이기면 3칸 올라가고 지면 1칸 내려가요. 비기면 다시 해요. // On a staircase, a win at rock-paper-scissors moves you up 3 steps and a loss moves you down 1. Ties are replayed.
? 10번 해서 6번 이겼다면 처음보다 몇 칸 위에 있을까요? // After 10 rounds with 6 wins, how many steps above the start are you?
- 올라가면 양수, 내려가면 음수로 나타낸다 // Up is positive, down is negative
- 진 횟수를 구한다 // Find the number of losses
- 곱해서 더한다 // Multiply and add
> 10 − 6 = 4 :: 진 횟수 // The losses
> 6 × (+3) = +18 :: 이긴 만큼 올라간다 // Up for the wins
> 4 × (−1) = −4 :: 진 만큼 내려간다 // Down for the losses
> 18 + (−4) = 14 :: 처음보다 14칸 위 // 14 steps above the start
^ 모두 이기면 30칸. 한 번 질 때마다 4칸씩 손해이므로 30 − 4 × 4 = 14 // All wins would be 30. Each loss costs 4 steps: 30 − 4 × 4 = 14
? 퀴즈에서 맞히면 5점을 얻고 틀리면 3점을 잃어요. 10문제 중 7문제를 맞히면 몇 점일까요? // A right answer earns 5 points and a wrong one loses 3. What is the score with 7 right out of 10?
> 7 × 5 + 3 × (−3) :: 틀린 문제는 3개 // 3 were wrong
> 35 − 9 = 26 :: 26점 // 26 points
? 위의 가위바위보에서 두 사람은 몇 칸 떨어져 있을까요? // In the staircase game, how far apart are the two players?
> 상대: 4 × 3 + 6 × (−1) = 6 || the other: 4 × 3 + 6 × (−1) = 6 :: 내가 이기면 상대는 진다 // When you win, the other loses
> 14 − 6 = 8 :: 8칸 // 8 steps
! 10 × 3 − 4 = 26 :: 진 4번은 3칸을 못 오르고 1칸을 더 내려가므로 6 × 3 − 4 × 1 이다 // 10 × 3 − 4 = 26 :: The 4 losses do not earn 3 steps at all: 6 × 3 − 4 × 1
* 얻는 것은 양수, 잃는 것은 음수로 써서 한 식에 담는다. // Write gains as positive and losses as negative, all in one expression.
---
: 계단에서 가위바위보 해 본 사람? 이기면 세 칸 위로, 지면 한 칸 아래로! 오늘은 직접 오르내리지 않고 어디 있을지 맞혀 봅시다. // Who has played this on the stairs? Win and go up three, lose and go down one! Today we predict where you end up without climbing.
$ +3, −1 :: 올라가는 것은 플러스, 내려가는 것은 마이너스. 방향을 부호로 바꾸는 순간 계산할 수 있게 돼요. // Up is plus, down is minus. Once directions become signs, we can calculate.
$ 10 − 6 = 4 :: 열 번 중에 여섯 번 이겼으니 진 건 네 번이에요. 이걸 빼먹기 쉬워요. // Six wins out of ten means four losses. That is easy to forget.
$ 6 × 3 = 18, 4 × (−1) = −4 :: 이겨서 열여덟 칸 위로, 져서 네 칸 아래로. // Eighteen up from the wins, four down from the losses.
? 이긴 순서가 달랐다면, 예를 들어 처음에 네 번을 내리 졌다면 결과도 달라질까요? // If the order were different, say four losses first, would you end somewhere else?
$ 18 + (−4) = −4 + 18 = 14 :: 똑같아요! 더하기는 순서를 바꿔도 같으니까요. 어떤 순서로 이겨도 열네 칸 위예요. // The same! Addition does not care about order. You always end fourteen steps up.
: 이렇게도 볼 수 있어요. 다 이기면 서른 칸인데, 이길 것을 한 번 지면 세 칸을 못 얻고 한 칸을 잃으니 네 칸 손해. 네 번 졌으니 열여섯 칸 손해예요. // Another view: all wins would be thirty. Each loss misses three and drops one, so it costs four. Four losses cost sixteen.
$ 30 − 16 = 14 :: 역시 열네 칸. 두 가지 방법으로 같은 답이 나오면 믿어도 되겠죠? // Fourteen again. When two methods agree, you can trust the answer.
: 퀴즈 점수도 용돈 기록도 모두 이렇게 쓸 수 있어요. 얻으면 플러스, 잃으면 마이너스! // Quiz scores and pocket money work the same way. Gains are plus, losses are minus!
# 머릿셈의 비밀 무기, 분배법칙 // The distributive law: a mental-math weapon
@ rc; 100 − 2; 25; 25 × 98 :: 25 × 100 인 넓은 판에서 25 × 2 만큼 잘라 낸다 // Cut 25 × 2 off a big 25 × 100 board
k 5
~ 한 권에 98센트인 공책을 25권 사려고 해요. 계산기도 종이도 없어요! // You want 25 notebooks at 98 cents each, with no calculator and no paper!
? 모두 얼마인지 머릿속으로 구하세요. // Find the total in your head.
- 98을 계산하기 쉬운 100 − 2 로 바꾼다 // Change 98 into the easier 100 − 2
- 분배법칙으로 나누어 곱한다 // Multiply each part with the distributive law
> 25 × 98 = 25 × (100 − 2) :: 값은 그대로, 모양만 바꾼다 // Same value, different look
> = 25 × 100 − 25 × 2 :: 분배법칙 // The distributive law
> = 2500 − 50 = 2450 (센트) || = 2500 − 50 = 2450 cents
> 24.50달러 || $24.50 :: 100센트 = 1달러 // 100 cents = $1
^ 한 권에 1달러씩 25달러를 내고 2센트씩 25번, 50센트를 돌려받는 것과 같아요. // It is like paying $25 and getting back 2 cents 25 times, which is 50 cents.
? 17 × 13 + 17 × 87 을 암산으로 구하세요. // Find 17 × 13 + 17 × 87 in your head.
> 17 × (13 + 87) :: 함께 곱해진 17을 밖으로 묶는다 // Pull out the shared 17
> 17 × 100 = 1700
? 네 번의 시험 점수 77, 85, 74, 88의 평균을 80을 기준으로 구하세요. // Find the mean of 77, 85, 74 and 88 by comparing with 80.
> −3, +5, −6, +8 :: 80과의 차 // The differences from 80
> (−3 + 5 − 6 + 8) ÷ 4 = 1 :: 차의 평균 // The mean of the differences
> 80 + 1 = 81 :: 큰 수를 더할 필요가 없다. 81점 // No big sums needed: 81
! 25 × (100 − 2) = 2500 − 2 :: 2에도 25를 곱해 2500 − 50 이다 // 25 × (100 − 2) = 2500 − 2 :: The 2 is multiplied by 25 as well: 2500 − 50
* 어려운 수는 쉬운 수와의 차로 바꾸고 양쪽에 모두 곱한다. // Replace a hard number by an easy one plus or minus a bit, and multiply both parts.
---
: 가게에서 구십팔 센트짜리 공책 스물다섯 권. 옆 친구가 계산기를 찾는 동안 여러분은 삼 초 만에 답할 수 있어요. 비결이 뭘까요? // Twenty-five notebooks at ninety-eight cents. While a friend looks for a calculator, you can answer in three seconds. What is the trick?
$ 98 = 100 − 2 :: 구십팔은 곱하기 싫은 수지만 백은 누구나 좋아하죠. 그래서 백에서 이를 뺀 것으로 바꿔요. // Nobody likes multiplying by ninety-eight, but everybody likes one hundred. So write it as one hundred minus two.
$ 25 × (100 − 2) :: 이건 일 달러짜리를 스물다섯 권 산 다음 한 권마다 이 센트씩 돌려받는 것과 같아요. // It is like paying one dollar for each and getting two cents back on every one.
? 그럼 모두 얼마를 돌려받을까요? 이 센트일까요? // So how much do you get back altogether? Two cents?
$ 25 × 100 − 25 × 2 :: 아니죠! 스물다섯 권 모두에서 받으니 오십 센트예요. 괄호 안의 두 수에 똑같이 곱해야 하는 까닭이에요. // No! You get it on all twenty-five: fifty cents. That is why you multiply both numbers in the brackets.
$ 2500 − 50 = 2450 :: 이천오백 센트에서 오십 센트를 빼면 이천사백오십 센트, 이십사 달러 오십 센트입니다. // Twenty-five hundred minus fifty is two thousand four hundred fifty cents: twenty-four dollars fifty.
$ 17 × 13 + 17 × 87 = 17 × 100 :: 거꾸로도 쓸 수 있어요. 두 곱셈에 똑같은 십칠이 있으면 밖으로 꺼내요. 안에는 딱 백이 남네요! // It works backwards too. If both products share a seventeen, pull it out. Inside you are left with exactly one hundred!
: 분배법칙은 시험에만 나오는 규칙이 아니라 계산을 쉽게 만드는 도구예요. // The distributive law is not just a rule for tests. It is a tool that makes arithmetic easy.
: 오늘 마트에 가면 구십구 센트짜리 물건으로 꼭 연습해 보세요. // Next time you are in a shop, practise with something that costs ninety-nine cents.
`;

  W.g1u3 = `
# 성냥개비로 만든 사각형 줄 // A row of matchstick squares
@ match :: 하나 늘 때마다 성냥개비가 3개씩 더 필요하다 // Each new square needs 3 more sticks
k 2,4
~ 성냥개비로 정사각형을 옆으로 이어 붙여요. 1개를 만드는 데 4개, 2개에는 7개, 3개에는 10개가 필요해요. // Matchsticks make a row of joined squares: 4 sticks for 1 square, 7 for 2, and 10 for 3.
? 정사각형 n개를 만드는 데 필요한 성냥개비의 수를 식으로 나타내고, 20개를 만들 때 몇 개가 필요한지 구하세요. // Write the number of sticks for n squares, and find how many are needed for 20.
- 하나 늘 때 몇 개가 더 필요한지 본다 // See how many more each square needs
- 처음 한 개를 따로 생각해 식을 쓴다 // Treat the first stick separately and write a formula
- n에 20을 넣는다 // Put 20 in for n
> 4, 7, 10, 13, … :: 3씩 늘어난다 // It grows by 3
> 1 + 3 × n :: 맨 왼쪽 1개를 세워 놓고 ㄷ 모양 3개씩 붙인다 // Stand up the first stick, then add 3 for every square
> 3n + 1 :: 곱셈 기호를 생략한다 // Leave out the multiplication sign
> 3 × 20 + 1 = 61 :: n = 20 // n = 20
^ n = 1: 4, n = 2: 7, n = 3: 10. 모두 맞아요. // n = 1: 4, n = 2: 7, n = 3: 10. All correct.
? 성냥개비로 정삼각형을 한 줄로 이어 붙이면 3개, 5개, 7개…가 필요해요. 정삼각형 15개에는 몇 개가 필요할까요? // A row of joined triangles needs 3, 5, 7, … sticks. How many for 15 triangles?
> 2n + 1 :: 처음 1개에 2개씩 붙인다 // One stick, then 2 for each triangle
> 2 × 15 + 1 = 31 :: 31개 // 31 sticks
? 성냥개비 100개로 이어 붙인 정사각형을 최대 몇 개 만들 수 있을까요? // What is the most joined squares you can make with 100 sticks?
> 100 − 1 = 99 :: 처음 세우는 1개를 뺀다 // Set aside the first stick
> 99 ÷ 3 = 33 :: 33개, 남는 것 없이 // 33 squares with none left over
! 정사각형 하나에 4개이므로 4n개이다 :: 이웃한 정사각형은 한 변을 함께 쓰므로 3n + 1 개이다 // Each square has 4 sticks, so 4n :: Neighbours share a side, so it is 3n + 1
* 늘어나는 만큼 × 개수 + 처음에 있던 것. // Growth × number + what was there at the start.
---
: 성냥개비로 정사각형을 만들어 볼게요. 하나에 네 개. 그럼 스무 개를 이어 붙이려면 여든 개가 필요할까요? // Let's build squares from matchsticks. One takes four. So do twenty joined squares take eighty?
$ 4, 7, 10, … :: 직접 세어 보면 네 개, 일곱 개, 열 개. 네 개씩이 아니라 세 개씩 늘어나네요. // Count them: four, seven, ten. It goes up by three, not four.
? 왜 세 개일까요? 두 번째 정사각형을 붙이는 장면을 떠올려 보세요. // Why three? Picture yourself adding the second square.
: 맞아요. 옆 정사각형의 한 변을 같이 쓰니까요. 새로 놓는 건 위, 아래, 오른쪽 세 개뿐이에요. // Right, it shares a side with its neighbour. Only the top, the bottom and the right are new.
$ 1 + 3 + 3 + 3 + … :: 그래서 이렇게 봐요. 맨 왼쪽에 하나를 세워 두고, 정사각형 하나마다 세 개씩 붙인다. // So see it like this: stand one stick at the far left, then add three for every square.
$ 3n + 1 :: 정사각형이 엔 개면 삼엔 더하기 일. 백 개든 천 개든 이 짧은 식 하나면 돼요. // For n squares it is three n plus one. A hundred or a thousand, this little formula covers them all.
$ 3 × 20 + 1 = 61 :: 엔에 이십을 넣으면 육십일 개. 여든 개보다 훨씬 적죠? // Put in twenty and you get sixty-one, far fewer than eighty.
: 식을 만들었으면 작은 수로 시험해 보세요. 엔에 일을 넣어 넷이 나오면 안심할 수 있어요. // Always test your formula with a small number. Put in one, get four, and relax.
: 규칙을 찾고, 늘어나는 만큼에 개수를 곱하고, 처음 것을 더한다. 문자의 힘을 느꼈나요? // Find the pattern, multiply the growth by the number, add the start. Do you feel the power of letters?
# 할인 위에 또 할인, 정말 이득일까? // A discount on a discount
@ bar; 72:0.72a; 8:−10%; 20:−20% :: 20% 깎고 남은 값에서 다시 10%를 깎는다 // Take off 20%, then 10% of what is left
k 2,4
~ 옷 가게 A는 "20% 할인에 추가 10% 할인!", 가게 B는 "30% 할인!"이라고 써 붙였어요. 정가는 a원으로 같아요. // Shop A says "20% off, then an extra 10% off!" Shop B says "30% off!" Both start from the same price a.
? 두 가게의 값을 a로 나타내고 어느 쪽이 더 싼지 말하세요. // Write both prices in terms of a. Which shop is cheaper?
- 20% 할인한 값은 a의 80%이다 // 20% off leaves 80% of a
- 추가 할인은 이미 깎인 값에 적용된다 // The extra discount applies to the reduced price
- 두 식의 계수를 비교한다 // Compare the coefficients
> a × 0.8 = 0.8a :: A의 첫 할인 // A's first discount
> 0.8a × 0.9 = 0.72a :: 0.8a의 90% // 90% of 0.8a
> a × 0.7 = 0.7a :: B의 값 // B's price
> 0.7a < 0.72a :: a가 양수이므로 B가 더 싸다 // a is positive, so B is cheaper
^ a = 50달러: A 36달러, B 35달러 // a = $50: A $36, B $35
? 값을 10% 올렸다가 다시 10% 내리면 원래 값 a와 같을까요? // If a price a goes up 10% and then down 10%, is it back to a?
> 1.1a × 0.9 = 0.99a :: 내릴 때는 커진 값의 10%를 깎는다 // The cut is 10% of the raised price
> 원래보다 1% 싸다 || 1% below the start
? 온타리오에서는 물건값에 13%의 세금이 붙어요. 20% 할인을 먼저 하고 세금을 붙이는 것과 세금을 먼저 붙이고 할인하는 것 중 어느 쪽이 쌀까요? // Ontario adds 13% tax. Is it cheaper to take 20% off first and then add tax, or the other way round?
> a × 0.8 × 1.13 = 0.904a :: 할인 먼저 // Discount first
> a × 1.13 × 0.8 = 0.904a :: 세금 먼저. 곱셈은 순서를 바꿔도 같다 // Tax first. Multiplication can be done in any order
> 똑같다 || the same
! 20% + 10% = 30% 할인이다 :: 기준이 되는 값이 달라 더할 수 없다. 실제로는 28% 할인이다 // 20% + 10% = 30% off :: The base changes, so you cannot add. It is really 28% off
* 거듭된 할인은 더하지 말고 남은 비율을 곱한다. // For repeated discounts, multiply what remains; do not add.
---
: 이십 퍼센트 할인에 십 퍼센트 추가 할인! 와, 삼십 퍼센트나 싸네? 잠깐만요, 정말 그럴까요? // Twenty percent off, plus an extra ten! Wow, thirty percent off? Wait a moment. Is it really?
$ a → 0.8a :: 정가를 에이라고 해요. 이십 퍼센트를 깎으면 팔십 퍼센트가 남으니 영 점 팔 에이. // Call the price a. Take off twenty percent and eighty percent is left: zero point eight a.
? 이제 십 퍼센트를 더 깎아요. 무엇의 십 퍼센트일까요? 처음 값일까요, 이미 싸진 값일까요? // Now ten percent more. Ten percent of what? The first price, or the one already reduced?
$ 0.8a × 0.9 = 0.72a :: 이미 싸진 값이에요! 그러니 남는 건 영 점 팔 에이의 구십 퍼센트, 영 점 칠이 에이예요. // The reduced one! So ninety percent of zero point eight a is left: zero point seven two a.
$ 1 − 0.72 = 0.28 :: 모두 합쳐 이십팔 퍼센트 할인. 삼십에서 이 퍼센트가 모자라요. // That is twenty-eight percent off in all, two short of thirty.
$ 0.7a < 0.72a :: 그냥 삼십 퍼센트 할인하는 가게가 조금 더 싸네요. 오십 달러짜리라면 일 달러 차이예요. // The plain thirty percent shop is slightly cheaper. On fifty dollars that is one dollar.
: 문자를 쓰면 값이 얼마든 한 번에 비교할 수 있어요. 오십 달러에도, 오백 달러에도 언제나 비 가게가 쌉니다. // With a letter we compare every price at once. At fifty dollars or five hundred, shop B always wins.
: 세금과 할인의 순서는 어떨까요? 둘 다 곱하기니까 순서를 바꿔도 똑같아요. 이제 계산대에서 걱정하지 마세요. // What about the order of tax and discount? Both are multiplications, so the order does not matter. No need to worry at the till.
: 퍼센트는 더하지 말고, 남은 비율을 곱한다. 꼭 기억하세요. // Do not add percentages. Multiply what remains. Remember that.
# 달력 속 숫자 마술 // Calendar number magic
@ tb; 9,10,11/16,17,18/23,24,25 :: 달력에서 고른 가로 3칸, 세로 3칸 // A 3 by 3 square cut from a calendar
k 2,4,3
~ 친구가 달력에서 가로 3칸, 세로 3칸의 정사각형을 고르고 아홉 수의 합을 말해요. 그러면 가운데 수를 바로 맞힐 수 있어요! // A friend picks a 3 by 3 square on a calendar and tells you the sum of its nine numbers. You instantly name the middle number!
? 합이 153일 때 가운데 수를 구하고, 이 마술이 늘 통하는 까닭을 식으로 설명하세요. // The sum is 153. Find the middle number, and show with algebra why the trick always works.
- 가운데 수를 x라 놓고 나머지를 x로 나타낸다 // Call the middle x and write the others with x
- 아홉 수를 더해 동류항을 모은다 // Add all nine and collect like terms
> x − 8, x − 7, x − 6 :: 윗줄은 한 주 전이므로 7씩 작다 // The top row is a week earlier, so 7 less
> x − 1, x, x + 1 :: 가운데 줄 // The middle row
> x + 6, x + 7, x + 8 :: 아랫줄은 7씩 크다 // The bottom row is 7 more
> 9x :: 상수항은 −8과 +8처럼 짝을 지어 모두 사라진다 // The constants cancel in pairs, such as −8 and +8
> 153 ÷ 9 = 17
^ 9 + 10 + 11 + 16 + 17 + 18 + 23 + 24 + 25 = 153 // 9 + 10 + 11 + 16 + 17 + 18 + 23 + 24 + 25 = 153
? 어떤 수에 2를 곱하고 6을 더한 다음 2로 나누고 처음 수를 빼 보세요. 누구나 3이 나와요. 까닭은 무엇일까요? // Take a number, double it, add 6, halve the result, and subtract the first number. Everyone gets 3. Why?
> {2x + 6|2} = x + 3 :: 두 항을 모두 2로 나눈다 // Halve both terms
> x + 3 − x = 3 :: x가 사라진다 // The x disappears
? 두 자리 자연수와 그 자리의 숫자를 바꾼 수의 합은 늘 어떤 수의 배수일까요? // Add a two-digit number to the number with its digits swapped. The sum is always a multiple of what?
> (10a + b) + (10b + a) :: 십의 자리 a, 일의 자리 b // Tens digit a, ones digit b
> = 11a + 11b = 11(a + b) :: 11의 배수 // A multiple of 11
! 십의 자리 a, 일의 자리 b인 수는 ab이다 :: ab는 a × b 이다. 10a + b 로 써야 한다 // A number with digits a and b is ab :: ab means a × b. Write 10a + b
* 가운데를 x로 놓으면 상수항이 짝지어 사라진다. // Put x in the middle and the constants cancel in pairs.
---
: 마술을 하나 배워 볼까요? 친구가 달력에서 아홉 칸을 고르고 합만 말하면, 여러분은 가운데 날짜를 바로 맞히는 거예요. // Want to learn a magic trick? A friend picks nine calendar squares and tells you only the sum. You name the middle date at once.
$ x :: 비밀은 가운데 수를 엑스라고 놓는 거예요. // The secret is to call the middle number x.
? 바로 위 칸의 수는 엑스보다 얼마나 작을까요? // How much smaller is the number right above it?
$ x − 7 :: 한 주 전이니까 칠이 작아요. 아래는 칠이 크고, 왼쪽은 일 작고, 오른쪽은 일 크죠. // It is a week earlier, so seven less. Below is seven more, left is one less, right is one more.
$ (x − 7) + (x + 7) = 2x :: 위와 아래를 더해 보세요. 마이너스 칠과 플러스 칠이 사라지고 이엑스만 남아요. // Add the one above and the one below. Minus seven and plus seven cancel, leaving two x.
$ 9x :: 마주 보는 칸끼리 모두 이렇게 짝이 돼요. 네 쌍에 가운데 하나까지, 합은 언제나 구엑스예요. // Every pair of opposite squares does the same. Four pairs and the middle make nine x, always.
$ 153 ÷ 9 = 17 :: 그러니 합을 구로 나누기만 하면 끝! 백오십삼이면 십칠일입니다. // So just divide the sum by nine! For one hundred fifty-three it is the seventeenth.
: 숫자 하나로 확인한 게 아니라 엑스로 보여 주었으니, 어느 달 어느 칸을 골라도 통한다는 게 증명된 거예요. // We used x, not one example, so it is proved for every month and every choice.
: 마술의 비밀은 대부분 이런 식이에요. 오늘 저녁 가족에게 꼭 해 보세요! // Many number tricks hide algebra like this. Try it on your family tonight!
`;

  W.g1u4 = `
# 먼저 출발한 동생 따라잡기 // Catching up with a head start
@ tb; ,분속//m per min,시간//minutes,거리//metres/동생//younger,60,x + 10,60(x + 10)/언니//older,160,x,160x :: 만나는 순간 두 거리가 같다 // When they meet, the distances are equal
k 5,4
~ 동생이 분속 60 m로 학교에 걸어갔어요. 10분 뒤 언니가 동생의 도시락을 들고 자전거로 분속 160 m로 뒤쫓아요. // A younger child walks to school at 60 m per minute. Ten minutes later an older sibling follows by bike at 160 m per minute with the forgotten lunch.
? 언니는 출발한 지 몇 분 만에, 집에서 몇 m 떨어진 곳에서 동생을 만날까요? // After how many minutes, and how far from home, does the older one catch up?
- 언니가 간 시간을 x분으로 놓는다 // Let the older one ride for x minutes
- 만났을 때 두 사람이 간 거리는 같다 // When they meet, both have gone the same distance
> 60(x + 10) = 160x :: 동생은 10분을 더 걸었다 // The younger one has walked 10 minutes longer
> 60x + 600 = 160x :: 괄호를 푼다 // Expand
> 600 = 100x :: 60x를 오른쪽으로 이항한다 // Move 60x to the right
> x = 6 :: 6분 뒤 // After 6 minutes
> 160 × 6 = 960 (m) :: 집에서 960 m // 960 m from home
^ 동생: 60 × 16 = 960. 같아요! // The younger one: 60 × 16 = 960. The same!
? 1800 m 떨어진 두 친구가 서로를 향해 분속 70 m, 80 m로 동시에 걸어요. 몇 분 뒤에 만날까요? // Two friends 1800 m apart walk towards each other at 70 and 80 m per minute. When do they meet?
> 70x + 80x = 1800 :: 두 거리의 합이 1800 // The distances add to 1800
> 150x = 1800, x = 12 :: 12분 뒤 // After 12 minutes
? 기차가 길이 600 m인 다리를 완전히 건너는 데 30초, 길이 840 m인 터널을 완전히 지나는 데 40초가 걸려요. 기차의 길이는 몇 m일까요? // A train takes 30 seconds to cross a 600 m bridge completely and 40 seconds to pass through an 840 m tunnel completely. How long is the train?
> {600 + x|30} = {840 + x|40} :: 완전히 건너려면 기차의 길이만큼 더 간다. 속력은 같다 // To clear the bridge it also travels its own length. The speed is the same
> 4(600 + x) = 3(840 + x) :: 양변에 120을 곱한다 // Multiply both sides by 120
> 2400 + 4x = 2520 + 3x, x = 120 :: 120 m // 120 m
! 60x = 160(x + 10) :: 먼저 출발한 쪽이 더 오래 걸었다. 10분은 동생에게 더한다 // 60x = 160(x + 10) :: The one who left first has walked longer, so the 10 belongs to the younger one
* 따라잡으면 거리가 같고, 마주 보고 만나면 거리의 합이 전체이다. // Catching up: equal distances. Meeting head-on: the distances add to the whole.
---
: 동생이 도시락을 두고 갔어요! 벌써 십 분이나 지났는데, 자전거로 달리면 금방 따라잡을 수 있을까요? // The lunch was left behind! Ten minutes have passed. Can a bike catch up soon?
$ x분 || x min :: 모르는 것은 언니가 달리는 시간이에요. 엑스 분이라고 합시다. // We do not know how long the older one rides. Call it x minutes.
? 그 순간까지 동생은 몇 분을 걸었을까요? 엑스보다 많을까요, 적을까요? // How long has the younger one walked by then? More than x, or less?
$ x + 10 :: 십 분 먼저 나갔으니 더 오래 걸었죠. 엑스 더하기 십 분이에요. // They left ten minutes earlier, so they walked longer: x plus ten.
$ 60(x + 10) = 160x :: 따라잡는 순간 두 사람은 같은 곳에 있어요. 집에서 온 거리가 똑같으니 등호로 이을 수 있어요. // At the moment of catching up they stand in the same place. The distances from home are equal, so join them with an equals sign.
$ 600 = 100x :: 정리하면 육백은 백엑스. 이 식에는 뜻이 있어요. 동생이 앞서간 육백 미터를 일 분에 백 미터씩 줄여 간다는 거예요. // It simplifies to six hundred equals one hundred x. That has a meaning: the six hundred metre lead shrinks by one hundred each minute.
$ x = 6, 160 × 6 = 960 :: 육 분 만에, 집에서 구백육십 미터 떨어진 곳에서 만나요. // They meet after six minutes, nine hundred sixty metres from home.
: 학교가 구백육십 미터보다 가까우면 이미 도착한 뒤겠죠? 답이 상황에 맞는지도 살펴보세요. // If the school is closer than that, it is already too late. Check that the answer fits the situation.
: 따라잡기는 거리가 같다, 마주 오기는 거리를 더한다. 무엇이 같은지 찾는 것이 방정식의 시작이에요. // Catching up means equal distances, meeting means adding them. Finding what is equal is where every equation begins.
# 남기도 하고 모자라기도 하는 사탕 // Too many or too few candies
@ ex; 5x + 8; 6x − 4 :: 사탕의 수를 두 가지로 나타낸 식 // The same candies written in two ways
k 5,3
~ 학생들에게 사탕을 5개씩 나누어 주면 8개가 남고, 6개씩 나누어 주면 4개가 모자라요. // Giving each student 5 candies leaves 8 over. Giving each 6 falls 4 short.
? 학생은 몇 명이고 사탕은 몇 개일까요? // How many students and how many candies are there?
- 학생 수를 x로 놓는다 // Let x be the number of students
- 변하지 않는 사탕의 수를 두 가지로 나타낸다 // The candies do not change, so write them in two ways
- 두 식을 등호로 잇는다 // Join the two with an equals sign
> 5x + 8 :: 나누어 주고 8개가 더 있다 // 8 more than was given out
> 6x − 4 :: 필요한 수보다 4개 적다 // 4 fewer than needed
> 5x + 8 = 6x − 4 :: 같은 사탕이다 // They are the same candies
> x = 12 :: 5x와 −4를 이항한다 // Move 5x and −4 across
> 5 × 12 + 8 = 68 :: 학생 12명, 사탕 68개 // 12 students and 68 candies
^ 6 × 12 − 4 = 68 // 6 × 12 − 4 = 68
? 긴 의자에 3명씩 앉으면 6명이 못 앉고, 4명씩 앉으면 빈 의자가 꼭 1개 남고 나머지는 꽉 차요. 학생은 몇 명일까요? // With 3 on each bench, 6 people have no seat. With 4 on each, exactly one bench is empty and the rest are full. How many people are there?
> 3x + 6 = 4(x − 1) :: 의자가 x개. 앉은 의자는 x − 1개 // x benches, and x − 1 of them are used
> 3x + 6 = 4x − 4, x = 10 :: 의자 10개 // 10 benches
> 3 × 10 + 6 = 36 :: 학생 36명 // 36 people
? 원가에 20%의 이익을 붙여 정가를 정하고, 정가에서 3달러를 깎아 팔았더니 5달러의 이익이 남았어요. 원가는 얼마일까요? // A shop adds 20% to the cost to set the price, then sells at $3 off and still makes $5. What was the cost?
> 0.2x − 3 = 5 :: 이익 = 붙인 이익 − 깎아 준 돈 // Profit = markup − discount
> 0.2x = 8, x = 40 :: 40달러 // $40
! 모자라니까 6x + 4 :: 6개씩 주려면 6x개가 필요한데 4개 부족하므로 실제 사탕은 6x − 4 이다 // It falls short, so 6x + 4 :: Giving 6 each needs 6x, and there are 4 fewer, so 6x − 4
* 변하지 않는 양을 두 가지로 써서 등호로 잇는다. // Write the unchanging amount in two ways and set them equal.
---
: 사탕을 다섯 개씩 주니 남고, 여섯 개씩 주니 모자라요. 이 두 마디만으로 학생 수와 사탕 수를 모두 알아낼 수 있을까요? // Five each leaves some over, six each is not enough. Can those two sentences tell us how many students and candies there are?
? 두 상황에서 변하지 않은 것은 무엇일까요? // What stays the same in both situations?
: 학생도 그대로, 사탕도 그대로예요. 나누어 주는 방법만 달라졌죠. 여기에 열쇠가 있어요. // The students and the candies. Only the way of sharing changed. That is the key.
$ 5x + 8 :: 학생이 엑스 명이면, 다섯 개씩 주는 데 오엑스 개를 쓰고 여덟 개가 남았으니 사탕은 오엑스 더하기 팔. // With x students, five each uses five x, and eight are left. So the candies number five x plus eight.
$ 6x − 4 :: 여섯 개씩 주려면 육엑스 개가 있어야 하는데 네 개가 모자라요. 그러니 실제 사탕은 육엑스 빼기 사예요. // Six each would need six x, but we are four short. So there are really six x minus four.
$ 5x + 8 = 6x − 4 :: 같은 사탕을 두 번 센 것이니 같아야 해요. 드디어 방정식이 나왔어요! // We counted the same candies twice, so they must be equal. There is our equation!
$ x = 12 :: 풀면 열두 명. 사실 한 명에게 하나씩 더 주려고 남은 여덟 개와 모자란 네 개, 모두 열두 개가 필요했던 거예요. // Twelve students. In fact, one more candy each took the eight left over plus four more: twelve.
$ 60 + 8 = 68 :: 사탕은 육십팔 개. 여섯 개씩이면 일흔두 개가 필요하니 정말 네 개가 모자라네요. // There are sixty-eight candies. Six each needs seventy-two, which really is four short.
: 모자라다는 말에 더하기를 하지 않도록 조심! 변하지 않는 것을 찾아 두 가지로 쓰면 됩니다. // Do not add when it says short! Find what does not change and write it in two ways.
# 둘이 함께 하면 몇 시간? // How long if two work together?
@ bar; 2:A {2|3}; 1:B {1|3} :: 2시간 동안 A가 {2|3}, B가 {1|3} 을 채운다 // In 2 hours A fills {2|3} and B fills {1|3}
k 5,2
~ 수영장에 물을 채우는 데 A 호스로는 3시간, B 호스로는 6시간이 걸려요. // Hose A fills a pool in 3 hours. Hose B takes 6 hours.
? 두 호스를 함께 틀면 몇 시간 만에 가득 찰까요? // How long does it take with both hoses on?
- 가득 찬 물의 양을 1로 놓는다 // Call the full pool 1
- 한 시간에 채우는 양을 분수로 쓴다 // Write what each fills in one hour as a fraction
- 두 양의 합이 1이 되는 시간을 구한다 // Find when the two amounts add to 1
> A: {1|3}, B: {1|6} :: 1시간에 채우는 양 // Filled in 1 hour
> {x|3} + {x|6} = 1 :: x시간 동안 함께 채운다 // Together for x hours
> 2x + x = 6 :: 양변에 6을 곱한다 // Multiply both sides by 6
> x = 2 :: 2시간 // 2 hours
^ {2|3} + {2|6} = {2|3} + {1|3} = 1 // {2|3} + {2|6} = {2|3} + {1|3} = 1
? 엄마는 42살, 딸은 12살이에요. 몇 년 뒤에 엄마의 나이가 딸의 3배가 될까요? // A mother is 42 and her daughter 12. In how many years will she be 3 times as old?
> 42 + x = 3(12 + x) :: 두 사람 모두 x살이 늘어난다 // Both grow x years older
> 42 + x = 36 + 3x, x = 3 :: 3년 뒤 45살과 15살 // In 3 years: 45 and 15
? 3시와 4시 사이에 시계의 긴바늘과 짧은바늘이 겹치는 때는 3시 몇 분일까요? // Between 3 and 4 o'clock, how many minutes after 3 do the hands overlap?
> 6x = 90 + 0.5x :: 1분에 긴바늘은 6°, 짧은바늘은 0.5°. 3시에 짧은바늘은 90°에 있다 // Each minute the long hand turns 6° and the short 0.5°. At 3:00 the short hand is at 90°
> 5.5x = 90, x = {180|11} :: 약 16분 22초 // About 16 min 22 s
! 3시간과 6시간의 평균인 4.5시간 :: 함께 하면 혼자보다 빨라야 한다. 시간이 아니라 1시간에 하는 양을 더한다 // The mean of 3 and 6 hours, 4.5 :: Together must be faster than alone. Add the work per hour, not the times
* 함께 하는 일은 전체를 1로 놓고 1시간에 하는 양을 더한다. // For shared work, call the whole job 1 and add what each does per hour.
---
: 호스 하나로는 세 시간, 다른 하나로는 여섯 시간. 둘 다 틀면 몇 시간일까요? 먼저 어림해 보세요. 세 시간보다 길까요, 짧을까요? // One hose takes three hours, the other six. What about both? Guess first: more than three hours or less?
: 도와주는 호스가 있으니 당연히 세 시간보다 짧아야죠. 평균을 내서 네 시간 반이라고 하면 이상한 거예요. // With help it must be less than three. So averaging to four and a half makes no sense.
$ 1 :: 물이 몇 리터인지는 몰라요. 그래서 가득 찬 수영장을 그냥 일이라고 불러요. // We do not know the litres, so simply call the full pool one.
$ {1|3}, {1|6} :: 세 시간 걸리는 호스는 한 시간에 삼분의 일, 여섯 시간 걸리는 호스는 육분의 일을 채워요. // The three-hour hose fills one third each hour, the six-hour hose one sixth.
? 그럼 엑스 시간 동안에는 각각 얼마나 채울까요? // How much does each fill in x hours?
$ {x|3} + {x|6} = 1 :: 삼분의 엑스와 육분의 엑스. 둘을 더해 딱 일이 되는 순간이 가득 차는 때예요. // X thirds and x sixths. The pool is full at the moment they add up to one.
$ 2x + x = 6, x = 2 :: 분모를 없애려고 육을 곱하면 삼엑스는 육, 엑스는 이. 두 시간이네요. // Multiply by six to clear the fractions: three x is six, so x is two. Two hours.
: 두 시간 동안 빠른 호스가 삼분의 이, 느린 호스가 삼분의 일. 합치면 하나, 딱 맞아요. // In two hours the fast hose fills two thirds and the slow one a third. Together, exactly one.
: 시간을 더하지 말고 한 시간에 하는 양을 더한다. 청소도 숙제도 함께 하면 얼마나 빨라지는지 계산해 보세요. // Do not add times. Add the work done each hour. Work out how much faster chores go with help!
`;

  W.g1u5 = `
# 지도에서 네 번째 꼭짓점 찾기 // The missing corner on the map
@ gr; -5,6,-5,4; =; G-3,2,4,2; G4,2,4,-3; p-3,2,A; p4,2,B; p4,-3,C; o-3,-3 :: 꽃밭의 세 꼭짓점 A, B, C // Three corners of the flower bed: A, B and C
k 1,2
~ 공원 지도를 좌표평면에 그렸어요. 직사각형 꽃밭의 세 꼭짓점은 A(−3, 2), B(4, 2), C(4, −3)이에요. 한 칸은 1 m예요. // A park map is drawn on a coordinate grid. Three corners of a rectangular flower bed are A(−3, 2), B(4, 2) and C(4, −3). One unit is 1 m.
? 네 번째 꼭짓점 D의 좌표와 꽃밭의 넓이를 구하세요. // Find the fourth corner D and the area of the bed.
- 직사각형의 변이 축과 나란한 것을 이용한다 // Use the fact that the sides are parallel to the axes
- 가로와 세로의 길이는 좌표의 차이다 // Lengths are differences of coordinates
> D의 x좌표 = −3 || x of D = −3 :: A의 바로 아래에 있다 // It is straight below A
> D의 y좌표 = −3 || y of D = −3 :: C와 같은 높이에 있다 // It is level with C
> D(−3, −3)
> 4 − (−3) = 7, 2 − (−3) = 5 :: 가로 7 m, 세로 5 m // 7 m wide and 5 m high
> 7 × 5 = 35 (m^2)
^ D는 제3사분면의 점: 두 좌표가 모두 음수 // D is in the third quadrant: both coordinates are negative
? 점 (2, 3)에 그린 별을 x축을 거울 삼아 비추면 어디에 생길까요? y축이라면요? // A star is at (2, 3). Where is its mirror image in the x-axis? In the y-axis?
> x축: (2, −3) || x-axis: (2, −3) :: 위아래가 뒤집혀 y의 부호가 바뀐다 // Up and down swap, so the sign of y changes
> y축: (−2, 3) || y-axis: (−2, 3) :: 좌우가 뒤집혀 x의 부호가 바뀐다 // Left and right swap, so the sign of x changes
? 세 점 (0, 0), (4, 0), (3, 5)를 꼭짓점으로 하는 삼각형의 넓이를 구하세요. // Find the area of the triangle with corners (0, 0), (4, 0) and (3, 5).
> 밑변 4, 높이 5 || base 4, height 5 :: 밑변이 x축 위에 있으므로 높이는 y좌표 // The base lies on the x-axis, so the height is the y-coordinate
> 4 × 5 ÷ 2 = 10
! 가로는 4 − 3 = 1 이다 :: −3에서 4까지는 0을 지나므로 4 − (−3) = 7 이다 // The width is 4 − 3 = 1 :: From −3 to 4 you pass 0, so it is 4 − (−3) = 7
* 나란한 길이는 좌표의 차. 음수를 뺄 때 조심한다. // Lengths along the axes are differences. Take care when subtracting negatives.
---
: 공원 관리인이 꽃밭을 그린 지도의 한쪽이 찢어졌어요. 네 모퉁이 가운데 세 개만 보이네요. 나머지 하나를 찾아 줄까요? // A gardener's map is torn. Only three of the four corners of the flower bed are visible. Shall we find the last one?
$ A(−3, 2), B(4, 2) :: 에이와 비는 와이좌표가 둘 다 이예요. 높이가 같으니 가로로 나란한 변이죠. // A and B both have height two, so the side between them is horizontal.
$ C(4, −3) :: 비와 씨는 엑스좌표가 둘 다 사. 똑바로 아래로 내려왔어요. // B and C both have x equal to four: straight down.
? 디는 에이의 바로 아래, 씨와 같은 높이에 있어요. 좌표가 무엇일까요? // D is straight below A and level with C. What are its coordinates?
$ D(−3, −3) :: 에이에게서 엑스좌표를, 씨에게서 와이좌표를 빌려 오면 돼요. 마이너스 삼, 마이너스 삼! // Borrow x from A and y from C: minus three, minus three!
$ 4 − (−3) = 7 :: 이제 넓이. 가로는 마이너스 삼에서 사까지예요. 영까지 세 칸, 거기서 또 네 칸, 모두 일곱 칸이죠. // Now the area. The width runs from minus three to four: three steps to zero and four more, seven in all.
$ 2 − (−3) = 5, 7 × 5 = 35 :: 세로는 다섯 칸. 넓이는 삼십오 제곱미터예요. // The height is five steps. The area is thirty-five square metres.
: 음수가 섞이면 그냥 빼고 싶은 유혹이 생겨요. 영을 지나가는지 꼭 생각하세요. // With negatives it is tempting to subtract carelessly. Ask yourself whether you cross zero.
: 게임 속 지도도, 드론이 날아가는 길도 모두 이렇게 좌표로 되어 있어요. // Maps in video games and the paths of drones are all made of coordinates like these.
# 기름 5 L로 몇 km? // How far on 5 litres?
@ gr; -1,10,-15,120; P12,0; p5,60; p7,84; x5; x7; y60; y84 :: 기름의 양과 거리는 정비례 // Fuel and distance are directly proportional
k 3,4
~ 어떤 자동차가 기름 5 L로 60 km를 달렸어요. 할머니 댁까지는 84 km예요. // A car goes 60 km on 5 L of fuel. Grandmother's house is 84 km away.
? 기름 x L로 갈 수 있는 거리 y km의 식을 세우고, 할머니 댁까지 필요한 기름의 양을 구하세요. // Write the distance y km in terms of the fuel x L, and find the fuel needed for the trip.
- 기름이 2배가 되면 거리도 2배: 정비례임을 확인한다 // Twice the fuel, twice the distance: direct proportion
- y = ax 에 아는 값을 넣어 a를 구한다 // Put known values into y = ax to find a
- y = 84 일 때 x를 구한다 // Find x when y = 84
> y = ax :: 정비례 // Direct proportion
> 60 = 5a, a = 12 :: 1 L로 12 km를 간다는 뜻 // It means 12 km per litre
> y = 12x
> 84 = 12x, x = 7 :: 7 L // 7 L
^ 60 ÷ 5 = 84 ÷ 7 = 12 // 60 ÷ 5 = 84 ÷ 7 = 12
? 벽화를 그리는 데 6명이 하면 8일이 걸려요. 4일 만에 끝내려면 몇 명이 필요할까요? (모두 같은 빠르기로 일해요.) // A mural takes 6 people 8 days. How many people are needed to finish in 4 days, if all work at the same rate?
> xy = 6 × 8 = 48 :: 사람이 2배면 날수는 절반: 반비례 // Twice the people, half the days: inverse proportion
> y = {48|x} :: x명이면 y일 // x people take y days
> 4 = {48|x}, x = 12 :: 12명 // 12 people
? 시소에서는 (몸무게) × (가운데까지의 거리)가 양쪽이 같으면 수평이 돼요. 40 kg인 사람이 1.5 m에 앉았다면 30 kg인 사람은 몇 m에 앉아야 할까요? // A seesaw balances when weight × distance from the middle is equal on both sides. A 40 kg person sits at 1.5 m. Where should a 30 kg person sit?
> 40 × 1.5 = 60 :: 양쪽의 곱이 60 // Both products are 60
> 30x = 60, x = 2 :: 2 m. 가벼운 사람이 더 멀리 앉는다 // 2 m. The lighter person sits farther out
! 사람이 늘면 날수도 늘어난다 :: 일을 나누어 하면 날수는 줄어든다. 곱이 일정한 반비례이다 // More people means more days :: Sharing the work takes fewer days. The product is constant: inverse proportion
* 나눈 값이 일정하면 정비례, 곱한 값이 일정하면 반비례. // Constant quotient: direct proportion. Constant product: inverse proportion.
---
: 할머니 댁에 가는 날! 그런데 기름이 넉넉할까요? 어제 달린 기록 하나만 있으면 알 수 있어요. // It is the day to visit grandmother! Is there enough fuel? One record from yesterday is all we need.
$ 5 L → 60 km :: 어제는 오 리터로 육십 킬로미터를 달렸어요. // Yesterday the car went sixty kilometres on five litres.
? 십 리터를 넣으면 몇 킬로미터를 갈까요? // How far would ten litres take it?
$ 10 L → 120 km :: 백이십 킬로미터. 두 배를 넣으면 두 배를 가요. 이런 관계가 정비례예요. // One hundred twenty. Double the fuel, double the distance. That is direct proportion.
$ y = ax :: 정비례의 식은 와이는 에이엑스. 에이만 찾으면 돼요. // Direct proportion is y equals a x. We only need a.
$ a = 60 ÷ 5 = 12 :: 에이는 십이. 그냥 숫자가 아니라 일 리터로 십이 킬로미터를 간다는 뜻이에요. // A is twelve, and it means something: twelve kilometres per litre.
$ 84 = 12x, x = 7 :: 팔십사 킬로미터를 가려면 칠 리터가 필요해요. // Eighty-four kilometres takes seven litres.
: 모든 것이 정비례는 아니에요. 사람이 많아지면 일하는 날은 줄어들죠. 그때는 곱이 일정한 반비례예요. // Not everything is direct. With more workers, fewer days are needed. There the product is constant: inverse proportion.
: 헷갈리면 한쪽을 두 배로 해 보세요. 다른 쪽도 두 배면 정비례, 절반이면 반비례입니다. // If you are unsure, double one side. If the other doubles, direct. If it halves, inverse.
# 그래프가 들려주는 자전거 여행 // A bike ride told by a graph
@ gr; -2,30,-0.6,6; J0,10|P0.2,0; J10,15|P2; J15,25|P0.3,-2.5; x10; x15; x25; y2; y5; g10,2; g15,2 :: 가로는 시간(분), 세로는 집에서의 거리(km) // Across: minutes. Up: km from home
k 5,3
~ 자전거를 타고 나간 25분 동안 집에서의 거리를 그래프로 그렸어요. // The graph shows the distance from home during a 25-minute bike ride.
~ 말은 한마디도 없지만 그래프를 읽으면 무슨 일이 있었는지 다 알 수 있어요. // There are no words, yet the graph tells you everything that happened.
? 쉰 시간은 몇 분이고, 어느 구간에서 더 빨리 달렸으며, 그때의 속력은 시속 몇 km일까요? // How long was the rest? In which part was the ride faster, and what was that speed in km/h?
- 거리가 변하지 않는 수평한 곳을 찾는다 // Look for a flat part, where the distance does not change
- 기울어진 정도를 비교한다 // Compare how steep the parts are
- 1분에 간 거리에 60을 곱해 시속으로 고친다 // Multiply the distance per minute by 60
> 10분 ~ 15분: 5분 쉼 || 10 to 15 min: a 5-minute rest :: 거리가 2 km에서 그대로이다 // The distance stays at 2 km
> 2 ÷ 10 = 0.2 :: 처음 구간: 1분에 0.2 km // First part: 0.2 km per minute
> (5 − 2) ÷ (25 − 15) = 0.3 :: 마지막 구간: 1분에 0.3 km. 더 가파르고 더 빠르다 // Last part: 0.3 km per minute. Steeper and faster
> 0.3 × 60 = 18 :: 시속 18 km // 18 km/h
^ 처음 구간은 0.2 × 60 = 12, 시속 12 km // The first part is 0.2 × 60 = 12 km/h
? 이 25분 동안의 평균 속력은 시속 몇 km일까요? // What was the average speed over the whole 25 minutes, in km/h?
> 5 ÷ 25 = 0.2 :: 쉰 시간도 넣는다 // Include the rest
> 0.2 × 60 = 12 :: 시속 12 km // 12 km/h
? 한 바퀴 도는 데 8분이 걸리는 대관람차를 맨 아래에서 타서 30분 동안 돌아요. 맨 꼭대기에 몇 번 갈까요? // A Ferris wheel takes 8 minutes per turn. You start at the bottom and ride for 30 minutes. How many times are you at the top?
> 4분, 12분, 20분, 28분 || 4, 12, 20 and 28 min :: 반 바퀴인 4분에 처음, 그 뒤로 8분마다 // First after half a turn, then every 8 minutes
> 4번 || 4 times
! 수평한 곳은 평평한 길을 달린 것이다 :: 세로는 집에서의 거리이다. 거리가 그대로이니 멈춰 있던 것이다 // The flat part is a level road :: The vertical axis is distance from home. It did not change, so the bike stood still
* 그래프는 축부터 읽는다. 가파르면 빠르고, 수평이면 멈춘 것이다. // Read the axes first. Steep means fast, flat means stopped.
---
: 여기 말없는 일기장이 있어요. 글자는 하나도 없고 선만 있는데, 읽을 줄 알면 자전거 여행이 눈앞에 펼쳐져요. // Here is a diary with no words, just a line. If you can read it, a whole bike ride unfolds.
: 가장 먼저 축을 봐요. 가로는 시간, 세로는 집에서 떨어진 거리. 이걸 건너뛰면 엉뚱한 이야기를 읽게 돼요. // First look at the axes: time across, distance from home up. Skip this and you will read the wrong story.
$ 0 ~ 10분: 0 → 2 km || 0 to 10 min: 0 → 2 km :: 처음 십 분 동안 이 킬로미터를 갔어요. // In the first ten minutes it goes two kilometres.
? 십 분에서 십오 분까지 선이 수평이에요. 평평한 길을 달린 걸까요? // From ten to fifteen minutes the line is flat. Was the road flat?
$ 10 ~ 15분: 2 km || 10 to 15 min: 2 km :: 아니에요! 거리가 그대로라는 건 멈춰 있었다는 뜻이에요. 물을 마시며 오 분을 쉬었나 봐요. // No! The distance did not change, so the bike stood still. Perhaps a five-minute drink break.
$ 15 ~ 25분: 2 → 5 km || 15 to 25 min: 2 → 5 km :: 그다음 십 분에는 삼 킬로미터. 같은 십 분인데 더 멀리 갔으니 선도 더 가팔라요. // Then three kilometres in ten minutes. Farther in the same time, so the line is steeper.
$ 0.3 × 60 = 18 :: 일 분에 영 점 삼 킬로미터, 육십을 곱하면 시속 십팔 킬로미터로 달렸네요. // Zero point three kilometres a minute, times sixty, is eighteen kilometres an hour.
: 만약 선이 아래로 내려간다면? 집으로 돌아오는 거예요. 내리막길이 아니랍니다. // What if the line went down? That would be riding home, not riding downhill.
: 축을 읽고, 수평과 가파름을 본다. 이제 여러분은 그래프의 이야기를 들을 수 있어요. // Read the axes, then look for flat and steep. Now you can hear what a graph is saying.
`;
})(typeof window !== 'undefined' ? window : globalThis);
