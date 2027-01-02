/* 서술형 연습 10문제 (중1). 형식은 exam-lib.js, 문제마다 = 제목 */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@g1u1
= 약수의 개수 세기 // Counting factors
A 180을 소인수분해하고, 180의 약수가 몇 개인지 구하세요. // Write 180 as a product of primes and find how many factors it has.
+ 180 = 2 × 2 × 3 × 3 × 5
+ 180 = 2^2 × 3^2 × 5
+ 2는 0~2번, 3은 0~2번, 5는 0~1번 고를 수 있음 // Choose 0–2 twos, 0–2 threes and 0–1 fives
+ (2 + 1) × (2 + 1) × (1 + 1) = 18, 약수는 18개 // (2 + 1) × (2 + 1) × (1 + 1) = 18, so 18 factors
= 바닥에 깔 가장 큰 타일 // The largest floor tile
A 가로 240 cm, 세로 180 cm인 현관 바닥에 똑같은 정사각형 타일을 자르지 않고 빈틈없이 깔려고 합니다. 가장 큰 타일의 한 변의 길이와 필요한 타일의 수를 구하세요. // An entrance floor is 240 cm by 180 cm. Identical square tiles must cover it with no gaps and no cutting. Find the side of the largest possible tile and the number of tiles.
~ rc; 240; 180
+ 240 = 2^4 × 3 × 5, 180 = 2^2 × 3^2 × 5
+ 최대공약수는 2^2 × 3 × 5 = 60, 한 변은 60 cm // The GCD is 2^2 × 3 × 5 = 60, so the side is 60 cm
+ 가로 240 ÷ 60 = 4장, 세로 180 ÷ 60 = 3장 // 240 ÷ 60 = 4 tiles across and 180 ÷ 60 = 3 tiles down
+ 4 × 3 = 12장 // 4 × 3 = 12 tiles
= 1은 소수일까 // Is 1 a prime number?
C 하준이는 “1은 1과 자기 자신으로만 나누어지니까 소수야.”라고 말합니다. 이 말이 왜 틀렸는지, 1을 소수로 치면 소인수분해에 어떤 문제가 생기는지 설명하세요. // Hajun says, “1 can only be divided by 1 and itself, so it is prime.” Explain why this is wrong, and what would go wrong with prime factorization if 1 counted as a prime.
+ 소수는 약수가 꼭 2개인 수 // A prime has exactly two factors
+ 1의 약수는 1 하나뿐 // The number 1 has only one factor, which is 1
+ 1이 소수라면 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3처럼 여러 가지로 써짐 // If 1 were prime, then 6 = 2 × 3 = 1 × 2 × 3 = 1 × 1 × 2 × 3 would all count
+ 소인수분해가 한 가지로 정해지지 않게 됨 // Prime factorization would no longer be unique
= 톱니바퀴가 다시 만날 때 // When the gears line up again
A 톱니가 24개인 바퀴와 36개인 바퀴가 맞물려 돕니다. 처음 맞물린 두 톱니가 다시 만날 때까지 두 바퀴는 각각 몇 번 돌까요? // A gear with 24 teeth meshes with a gear with 36 teeth. How many turns does each gear make before the same two teeth meet again?
+ 24 = 2^3 × 3, 36 = 2^2 × 3^2
+ 최소공배수는 2^3 × 3^2 = 72 // The LCM is 2^3 × 3^2 = 72
+ 작은 바퀴는 72 ÷ 24 = 3번 // The small gear makes 72 ÷ 24 = 3 turns
+ 큰 바퀴는 72 ÷ 36 = 2번 // The large gear makes 72 ÷ 36 = 2 turns
= 나머지에서 거꾸로 찾기 // Working back from remainders
T 어떤 자연수로 50을 나누면 2가 남고, 77을 나누면 5가 남습니다. 이런 자연수를 모두 구하세요. // Dividing 50 by a natural number leaves 2, and dividing 77 by the same number leaves 5. Find every such number.
+ 50 − 2 = 48과 77 − 5 = 72는 나누어떨어짐 // The number divides both 50 − 2 = 48 and 77 − 5 = 72
+ 48과 72의 최대공약수는 24 // The GCD of 48 and 72 is 24
+ 후보는 24의 약수 1, 2, 3, 4, 6, 8, 12, 24 // Candidates are the factors of 24: 1, 2, 3, 4, 6, 8, 12, 24
+ 나누는 수는 나머지 5보다 커야 함 // The divisor must be greater than the remainder 5
+ 답은 6, 8, 12, 24 // The numbers are 6, 8, 12 and 24
= 최대공약수와 최소공배수 고르기 // Choosing GCD or LCM
C 다음 두 상황에서 최대공약수와 최소공배수 중 무엇이 필요한지 고르고, 어떻게 알았는지 설명하세요. ① 길이 90 cm와 126 cm인 리본을 남김없이 같은 길이로 가장 길게 자르기 ② 8일마다 오는 손님과 12일마다 오는 손님이 다시 같은 날 만나는 때 // For each situation, decide whether you need the GCD or the LCM and explain how you know. ① Cutting ribbons of 90 cm and 126 cm into equal pieces, as long as possible, with none left over. ② Finding when a visitor who comes every 8 days and one who comes every 12 days next come on the same day.
+ ①은 두 길이를 모두 나누는 가장 큰 수이므로 최대공약수 // ① needs the largest number that divides both lengths: the GCD
+ 90 = 2 × 3^2 × 5와 126 = 2 × 3^2 × 7에서 2 × 3^2 = 18 cm // From 90 = 2 × 3^2 × 5 and 126 = 2 × 3^2 × 7 we get 2 × 3^2 = 18 cm
+ ②는 8의 배수이면서 12의 배수인 가장 작은 수이므로 최소공배수, 24일 뒤 // ② needs the smallest multiple of both 8 and 12: the LCM, 24 days
+ 나누는지, 반복해서 커지는지로 구별함 // Splitting up points to the GCD, repeating points to the LCM
= 사물함 문제 // The locker problem
A 1번부터 60번까지 사물함이 모두 닫혀 있습니다. 1번 학생은 모든 사물함을, 2번 학생은 2의 배수를, 3번 학생은 3의 배수를 … 이렇게 60번 학생까지 여닫습니다. 36번과 40번 사물함은 각각 몇 번 만져지고, 마지막에 열려 있을까요, 닫혀 있을까요? // Lockers 1 to 60 start closed. Student 1 changes every locker, student 2 every multiple of 2, student 3 every multiple of 3, and so on up to student 60. How many times are lockers 36 and 40 touched, and is each one open or closed at the end?
+ 사물함은 그 번호의 약수만큼 만져짐 // A locker is touched once for each factor of its number
+ 36 = 2^2 × 3^2, 약수는 3 × 3 = 9개 // 36 = 2^2 × 3^2 has 3 × 3 = 9 factors
+ 40 = 2^3 × 5, 약수는 4 × 2 = 8개 // 40 = 2^3 × 5 has 4 × 2 = 8 factors
+ 홀수 번이면 열리고 짝수 번이면 닫힘: 36번은 열림, 40번은 닫힘 // Odd means open and even means closed: 36 is open, 40 is closed
= 두 수를 찾아라 // Find the two numbers
T 두 자연수의 최대공약수는 12이고 최소공배수는 180입니다. 두 수의 합이 96일 때 두 수를 구하세요. // Two natural numbers have GCD 12 and LCM 180. Their sum is 96. Find the numbers.
+ 두 수를 12a, 12b(a와 b는 서로소)로 놓음 // Write the numbers as 12a and 12b, where a and b share no common factor
+ 12ab = 180에서 ab = 15 // From 12ab = 180, ab = 15
+ 12(a + b) = 96에서 a + b = 8 // From 12(a + b) = 96, a + b = 8
+ 곱이 15, 합이 8이므로 3과 5 // Product 15 and sum 8 give 3 and 5
+ 두 수는 36과 60 // The numbers are 36 and 60
= 학교 운동장에 깃발 세우기 // Flags around the field
R 가로 84 m, 세로 60 m인 직사각형 운동장 둘레에 같은 간격으로 깃발을 세웁니다. 네 모퉁이에는 꼭 깃발이 있어야 합니다. // Flags are placed at equal spacing around a rectangular field 84 m by 60 m. There must be a flag at each corner.
~ rc; 84; 60
?A 간격을 가장 넓게 하면 몇 m일까요? // What is the widest possible spacing?
+ 84 = 2^2 × 3 × 7, 60 = 2^2 × 3 × 5
+ 최대공약수는 2^2 × 3 = 12 // The GCD is 2^2 × 3 = 12
+ 간격은 12 m // The spacing is 12 m
?T 깃발이 40개 있습니다. 몇 m 간격으로 세우면 깃발을 가장 많이 쓸 수 있을까요? 간격은 자연수로 합니다. // You have 40 flags. Which whole-number spacing uses as many of them as possible?
+ 둘레는 2 × (84 + 60) = 288 m // The perimeter is 2 × (84 + 60) = 288 m
+ 간격은 12의 약수여야 모퉁이에 깃발이 놓임 // The spacing must be a factor of 12 so that flags land on the corners
+ 12 m면 288 ÷ 12 = 24개, 6 m면 288 ÷ 6 = 48개 // 12 m needs 288 ÷ 12 = 24 flags and 6 m needs 288 ÷ 6 = 48
+ 48개는 모자라므로 12 m 간격에 24개 // 48 is too many, so use 12 m spacing with 24 flags
?C 둘레에 세울 때 깃발 수가 ‘간격의 수 + 1’이 아니라 ‘간격의 수’와 같은 까닭을 설명하세요. // Explain why the number of flags around the field equals the number of gaps, not the number of gaps plus 1.
+ 한 바퀴 돌면 처음 깃발로 돌아옴 // Going once around brings you back to the first flag
+ 간격마다 시작하는 깃발이 하나씩 있음 // Each gap has exactly one flag at its start
+ 곧은 길에서는 끝에 하나가 더 필요해서 +1이 됨 // On a straight path one more flag is needed at the end, which gives the +1
= 매미의 비밀 // The secret of the cicadas
R 어떤 매미는 13년마다 땅 위로 나옵니다. 매미를 먹는 천적은 몇 년마다 수가 크게 늘어납니다. 올해 매미와 천적이 함께 나타났습니다. // Some cicadas come out of the ground every 13 years. The predators that eat them peak every few years. This year both appeared together.
?A 천적의 주기가 4년이면 몇 년 뒤에 다시 만날까요? 매미의 주기가 12년이었다면 몇 년 뒤일까요? // If the predators peak every 4 years, how long until both appear together again? What if the cicadas came every 12 years instead?
+ 13은 소수라 4와 공약수가 1뿐 // 13 is prime, so 4 and 13 share only the factor 1
+ 최소공배수는 4 × 13 = 52, 52년 뒤 // The LCM is 4 × 13 = 52, so 52 years
+ 12는 4의 배수라 12년 뒤 // 12 is a multiple of 4, so 12 years
?T 천적의 주기가 2년, 3년, 4년, 6년일 때 12년 매미와 13년 매미가 천적을 만나는 때를 모두 비교하세요. 어느 매미가 유리한가요? // Compare how often 12-year and 13-year cicadas meet predators with cycles of 2, 3, 4 and 6 years. Which cicadas do better?
+ 12년 매미: 2, 3, 4, 6이 모두 12의 약수라 나올 때마다 만남 // 12-year cicadas: 2, 3, 4 and 6 are all factors of 12, so they meet every time
+ 13년 매미: 26, 39, 52, 78년에 한 번 // 13-year cicadas: once every 26, 39, 52 and 78 years
+ 13년 매미가 훨씬 드물게 만나 유리함 // The 13-year cicadas meet predators far less often, so they do better
?C 14년이나 15년보다 13년이나 17년 주기가 살아남기 좋은 까닭을 약수라는 말을 써서 설명하세요. // Use the word factor to explain why a 13-year or 17-year cycle is safer than a 14-year or 15-year cycle.
+ 13과 17은 소수라 1과 자기 자신 말고는 약수가 없음 // 13 and 17 are prime, with no factors except 1 and themselves
+ 14는 2와 7, 15는 3과 5를 약수로 가져 그 주기의 천적을 매번 만남 // 14 has factors 2 and 7 and 15 has 3 and 5, so predators with those cycles are met every time
+ 약수가 적을수록 겹치는 해가 드묾 // Fewer factors means fewer shared years
@g1u2
= 해수면 아래와 위 // Below and above sea level
A 잠수부가 해수면 아래 18 m에 있습니다. 7 m 올라왔다가 12 m 내려갔고, 다시 처음보다 5 m 높은 곳으로 갔습니다. 해수면을 0으로 하여 12 m 내려간 뒤의 위치와 마지막에 움직인 거리를 구하세요. // A diver is 18 m below sea level. They rise 7 m, go down 12 m, and then move to a point 5 m higher than where they started. With sea level as 0, find their position after going down 12 m and the distance of the last move.
~ nl; -26; 2; 4; c-18
+ −18 + 7 = −11
+ −11 − 12 = −23, 해수면 아래 23 m // −11 − 12 = −23, which is 23 m below sea level
+ 마지막 위치는 −18 + 5 = −13 // The final position is −18 + 5 = −13
+ −13 − (−23) = 10, 10 m 올라감 // −13 − (−23) = 10, so they rise 10 m
= 계산 순서 지키기 // Keeping the order of operations
A 계산하세요. 단계마다 어떤 계산을 했는지 드러나게 쓰세요.  12 − (−3)^2 × 2 + (−20) ÷ 5 // Evaluate, making each step clear.  12 − (−3)^2 × 2 + (−20) ÷ 5
+ (−3)^2 = 9
+ 9 × 2 = 18, (−20) ÷ 5 = −4
+ 12 − 18 + (−4) = −10
= −3²과 (−3)² // −3² and (−3)²
C −3^2과 (−3)^2의 값을 각각 구하고, 왜 다른지 친구에게 설명하듯 쓰세요. // Find the values of −3^2 and (−3)^2, then explain the difference as if to a friend.
+ −3^2 = −(3 × 3) = −9
+ (−3)^2 = (−3) × (−3) = 9
+ 거듭제곱은 바로 앞에 붙은 것만 곱함 // An exponent applies only to what it is attached to
+ 괄호가 있으면 음의 부호까지 함께 곱함 // With brackets, the negative sign is multiplied too
= 도시의 기온 비교 // Comparing city temperatures
A 어느 날 최저 기온이 화이트호스 −27.5°C, 오타와 −14°C, 밴쿠버 3.5°C였습니다. 가장 따뜻한 곳과 가장 추운 곳의 차이, 세 도시의 평균 기온을 구하세요. // One day the low temperatures were −27.5°C in Whitehorse, −14°C in Ottawa and 3.5°C in Vancouver. Find the difference between the warmest and coldest cities, and the mean of the three.
+ 3.5 − (−27.5) = 31, 차이는 31°C // 3.5 − (−27.5) = 31, a difference of 31°C
+ −27.5 + (−14) + 3.5 = −38
+ −38 ÷ 3 ≈ −12.7, 평균은 약 −12.7°C // −38 ÷ 3 ≈ −12.7, so the mean is about −12.7°C
= 카드 네 장으로 가장 큰 값 // The greatest value from four cards
T 카드 −6, −2, {1|3}, 4 중에서 세 장을 골라 곱합니다. 가장 큰 곱과 가장 작은 곱을 구하고, 다른 경우보다 크거나 작은 까닭을 쓰세요. // Choose three of the cards −6, −2, {1|3} and 4 and multiply them. Find the greatest and least products, and justify your choices.
+ 음수를 2장 쓰면 곱이 양수 // Using both negatives makes the product positive
+ (−6) × (−2) × 4 = 48, (−6) × (−2) × {1|3} = 4에서 최댓값은 48 // (−6) × (−2) × 4 = 48 and (−6) × (−2) × {1|3} = 4, so the greatest is 48
+ 음수를 1장만 쓰면 곱이 음수 // Using one negative makes the product negative
+ (−6) × {1|3} × 4 = −8, (−2) × {1|3} × 4 = −{8|3}에서 최솟값은 −8 // (−6) × {1|3} × 4 = −8 and (−2) × {1|3} × 4 = −{8|3}, so the least is −8
= 음수 곱하기 음수 // A negative times a negative
C 3 × (−2) = −6, 2 × (−2) = −4, 1 × (−2) = −2, 0 × (−2) = 0의 규칙을 이어 가서 (−1) × (−2)와 (−2) × (−2)의 값을 찾고, 음수끼리 곱하면 양수가 되는 까닭을 설명하세요. // Continue the pattern 3 × (−2) = −6, 2 × (−2) = −4, 1 × (−2) = −2, 0 × (−2) = 0 to find (−1) × (−2) and (−2) × (−2). Use it to explain why a negative times a negative is positive.
+ 곱하는 수가 1씩 줄면 값은 2씩 커짐 // Each time the first number drops by 1, the product rises by 2
+ 0 다음은 2, 그다음은 4 // After 0 comes 2, then 4
+ (−1) × (−2) = 2, (−2) × (−2) = 4
+ 규칙이 깨지지 않으려면 음수끼리의 곱이 양수여야 함 // For the pattern to hold, a negative times a negative must be positive
= 용돈 장부 // The allowance book
A 한 주의 용돈 장부입니다: 월 +15, 화 −6.5, 수 −4.25, 목 +8, 금 −9.75 (달러). 주말에 남은 돈이 20달러가 되려면 처음에 얼마가 있어야 했을까요? // One week of an allowance book shows: Mon +15, Tue −6.5, Wed −4.25, Thu +8, Fri −9.75 (dollars). How much was there at the start if $20 was left at the end?
+ 들어온 돈 15 + 8 = 23 // Money in: 15 + 8 = 23
+ 나간 돈 6.5 + 4.25 + 9.75 = 20.5 // Money out: 6.5 + 4.25 + 9.75 = 20.5
+ 변화는 23 − 20.5 = 2.5 // The change is 23 − 20.5 = 2.5
+ 처음 돈은 20 − 2.5 = 17.5, 17.50달러 // The start was 20 − 2.5 = 17.5, or $17.50
= 절댓값으로 찾기 // Finding numbers from absolute values
T 두 정수 a와 b가 있습니다. a의 절댓값은 b의 절댓값의 3배이고, a − b = 16이며 a > 0입니다. 가능한 a와 b를 모두 구하세요. // Two integers a and b satisfy: the absolute value of a is 3 times that of b, a − b = 16, and a > 0. Find every possible pair.
+ a > 0이므로 a = 3b 또는 a = −3b // Since a > 0, either a = 3b or a = −3b
+ b가 양수일 때: 3b − b = 16에서 b = 8, a = 24 // If b is positive: 3b − b = 16 gives b = 8 and a = 24
+ b가 음수일 때: −3b − b = 16에서 b = −4, a = 12 // If b is negative: −3b − b = 16 gives b = −4 and a = 12
+ 검산: 24 − 8 = 16, 12 − (−4) = 16 // Check: 24 − 8 = 16 and 12 − (−4) = 16
= 미니 골프 점수 // Mini-golf scores
R 미니 골프는 기준 타수보다 적게 치면 음수, 많이 치면 양수로 적고 합이 작은 사람이 이깁니다. 표는 다섯 홀의 기록입니다. // In mini golf you write a negative number for finishing under par and a positive number for over par. The lowest total wins. The table shows five holes.
~ tb; 홀//Hole,1,2,3,4,5/지우//Jiwoo,−1,2,0,−2,3/민서//Minseo,1,−1,−1,2,0
?A 두 사람의 합계를 구하고 누가 앞서는지 쓰세요. // Find each player’s total and say who is ahead.
+ 지우: −1 + 2 + 0 − 2 + 3 = 2 // Jiwoo: −1 + 2 + 0 − 2 + 3 = 2
+ 민서: 1 − 1 − 1 + 2 + 0 = 1 // Minseo: 1 − 1 − 1 + 2 + 0 = 1
+ 1 < 2이므로 민서가 앞섬 // 1 < 2, so Minseo is ahead
?T 홀이 두 개 남았습니다. 한 홀에서 나올 수 있는 점수는 −2부터 3까지입니다. 민서가 남은 두 홀에서 합 1을 받으면, 지우는 어떤 점수를 받아야 이길까요? 가능한 방법을 모두 찾으세요. // Two holes remain, and a hole can score from −2 to 3. If Minseo scores a total of 1 on them, what must Jiwoo score to win? Find all the ways.
+ 민서의 최종 점수는 1 + 1 = 2 // Minseo finishes with 1 + 1 = 2
+ 지우는 2 + (두 홀의 합) < 2, 두 홀의 합이 음수여야 함 // Jiwoo needs 2 + (sum) < 2, so the two holes must have a negative sum
+ (−2, −2), (−2, −1), (−1, −1), (−2, 0), (−1, 0), (−2, 1)
+ 순서를 바꾼 것도 가능 // The order can also be switched
?C “마이너스 점수는 나쁜 점수”라고 생각하는 친구에게 골프에서 0이 무엇을 뜻하는지, 음수가 왜 좋은지 설명하세요. // A friend thinks a negative score is bad. Explain what 0 means in golf and why a negative score is good.
+ 0은 아무것도 없는 것이 아니라 기준 타수와 같다는 뜻 // 0 does not mean nothing; it means exactly par
+ 음수는 기준보다 적게 쳤다는 뜻 // A negative number means fewer strokes than par
+ 적게 칠수록 좋으므로 수직선에서 왼쪽일수록 좋음 // Fewer strokes is better, so further left on the number line is better
= 높은 산의 기온 // Temperature on a mountain
R 산에서는 1 km 올라갈 때마다 기온이 약 6.5°C씩 내려갑니다. 산기슭(높이 0.4 km)의 기온은 9°C입니다. // On a mountain the temperature drops about 6.5°C for every 1 km you climb. At the base, 0.4 km above sea level, it is 9°C.
?A 높이 2.4 km인 산장의 기온을 구하세요. // Find the temperature at a lodge 2.4 km above sea level.
+ 올라간 높이 2.4 − 0.4 = 2 km // The climb is 2.4 − 0.4 = 2 km
+ 변화는 2 × (−6.5) = −13 // The change is 2 × (−6.5) = −13
+ 9 + (−13) = −4, −4°C // 9 + (−13) = −4, so −4°C
?T 물병의 물은 0°C보다 추우면 업니다. 물이 얼기 시작하는 높이를 소수 첫째 자리까지 구하고, 꼭대기(높이 3.4 km)의 기온도 구하세요. // Water in a bottle freezes below 0°C. Find the height where freezing begins, to one decimal place, and the temperature at the top, 3.4 km above sea level.
+ 9°C 내려가려면 9 ÷ 6.5 ≈ 1.4 km 올라가야 함 // Dropping 9°C takes a climb of 9 ÷ 6.5 ≈ 1.4 km
+ 0.4 + 1.4 = 1.8 km 높이부터 언다 // Freezing begins at about 0.4 + 1.4 = 1.8 km
+ 꼭대기까지 3 km 올라가므로 9 + 3 × (−6.5) = −10.5, −10.5°C // The top is a 3 km climb, so 9 + 3 × (−6.5) = −10.5, or −10.5°C
?C 산장에서 산기슭으로 내려올 때의 기온 변화를 (−2) × (−6.5)로 쓸 수 있는 까닭을 설명하세요. // Explain why the temperature change going from the lodge down to the base can be written as (−2) × (−6.5).
+ 올라가면 양수, 내려가면 음수로 정하면 2 km 내려간 것은 −2 // If up is positive, going down 2 km is −2
+ 1 km마다의 변화는 −6.5 // The change for each km up is −6.5
+ (−2) × (−6.5) = 13, 내려오면 13°C 따뜻해짐 // (−2) × (−6.5) = 13, so it gets 13°C warmer on the way down
@g1u3
= 직사각형 밭의 식 // Expressions for a garden
A 가로가 (3x + 4) m, 세로가 5 m인 직사각형 밭이 있습니다. 둘레와 넓이를 x의 식으로 나타내고, x = 2일 때 값을 각각 구하세요. // A rectangular garden is (3x + 4) m long and 5 m wide. Write expressions for its perimeter and area, then evaluate both when x = 2.
~ rc; 3x + 4; 5; ; 10,5
+ 둘레 2(3x + 4) + 2 × 5 = 6x + 18 // Perimeter: 2(3x + 4) + 2 × 5 = 6x + 18
+ 넓이 5(3x + 4) = 15x + 20 // Area: 5(3x + 4) = 15x + 20
+ 둘레 6 × 2 + 18 = 30 m // Perimeter: 6 × 2 + 18 = 30 m
+ 넓이 15 × 2 + 20 = 50 m² // Area: 15 × 2 + 20 = 50 m²
= 화씨를 섭씨로 // Fahrenheit to Celsius
A 화씨 F도를 섭씨로 바꾸는 식은 {5|9}(F − 32)입니다. 오븐의 화씨 350도와 겨울 아침의 화씨 14도를 섭씨로 바꾸세요. // The expression {5|9}(F − 32) converts F degrees Fahrenheit to Celsius. Convert an oven at 350°F and a winter morning at 14°F.
+ 350 − 32 = 318, {5|9} × 318 ≈ 176.7
+ 오븐은 약 177°C // The oven is about 177°C
+ 14 − 32 = −18, {5|9} × (−18) = −10
+ 겨울 아침은 −10°C // The winter morning is −10°C
= 3a와 a³ // 3a and a³
C 3a와 a^3이 같다고 생각하는 친구가 있습니다. 두 식의 뜻이 어떻게 다른지 그림이나 수를 써서 설명하고, 값이 같아지는 경우도 하나 찾으세요. // A friend thinks 3a and a^3 are the same. Use a picture or numbers to explain how they differ, and find one value of a that makes them equal.
+ 3a는 a + a + a, 같은 것을 세 번 더함 // 3a means a + a + a, the same number added three times
+ a^3은 a × a × a, 같은 것을 세 번 곱함 // a^3 means a × a × a, the same number multiplied three times
+ a = 2이면 3a는 6, a^3은 8 // When a = 2, 3a is 6 but a^3 is 8
+ a = 0이면 둘 다 0 // When a = 0, both are 0
= 할인과 배송비 // Discount and shipping
A 한 벌에 a달러인 티셔츠를 n벌 사면 20% 할인해 주고, 배송비 6달러를 더합니다. 내야 할 돈을 식으로 나타내고, a = 15, n = 4일 때 얼마인지 구하세요. // T-shirts cost a dollars each. An order of n shirts gets 20% off, plus $6 for shipping. Write an expression for the total and evaluate it when a = 15 and n = 4.
+ 할인 전 값은 an // Before the discount: an
+ 20% 할인하면 0.8an // With 20% off: 0.8an
+ 배송비를 더하면 0.8an + 6 // With shipping: 0.8an + 6
+ 0.8 × 15 × 4 + 6 = 54, 54달러 // 0.8 × 15 × 4 + 6 = 54, so $54
= 잘못 뺀 식 // Subtracting by mistake
T 어떤 식에서 2x − 5를 빼야 할 것을 잘못하여 더했더니 7x + 1이 되었습니다. 바르게 계산한 식을 구하고, x = −1일 때 바른 값과 잘못된 값의 차이를 구하세요. // Instead of subtracting 2x − 5 from an expression, a student added it and got 7x + 1. Find the correct result, and find how far apart the correct and wrong values are when x = −1.
+ 어떤 식은 (7x + 1) − (2x − 5) = 5x + 6 // The original expression is (7x + 1) − (2x − 5) = 5x + 6
+ 바른 계산은 (5x + 6) − (2x − 5) = 3x + 11 // The correct result is (5x + 6) − (2x − 5) = 3x + 11
+ x = −1일 때 바른 값은 8, 잘못된 값은 −6 // At x = −1 the correct value is 8 and the wrong value is −6
+ 차이는 8 − (−6) = 14 // The difference is 8 − (−6) = 14
= 괄호 앞의 빼기 // A minus sign before brackets
C 한 학생이 8x − (3x − 4) = 5x − 4라고 썼습니다. 잘못된 곳을 찾아 고치고, x = 1을 넣어 확인하는 방법을 설명하세요. // A student wrote 8x − (3x − 4) = 5x − 4. Find and correct the mistake, and explain how putting in x = 1 can check it.
+ 괄호 앞의 빼기는 괄호 안의 모든 항의 부호를 바꿈 // The minus sign changes the sign of every term in the brackets
+ 8x − 3x + 4 = 5x + 4
+ x = 1이면 처음 식은 8 − (3 − 4) = 9 // At x = 1 the original is 8 − (3 − 4) = 9
+ 5x − 4는 1, 5x + 4는 9이므로 고친 식이 맞음 // 5x − 4 gives 1 but 5x + 4 gives 9, so the corrected form is right
= 도형을 잘라 넓이 구하기 // Area by cutting the shape
A 가로 (2x + 6) cm, 세로 8 cm인 직사각형 종이의 네 모퉁이에서 한 변이 2 cm인 정사각형을 잘라 냈습니다. 남은 넓이를 가장 간단한 식으로 나타내고, x = 5일 때 구하세요. // A square with side 2 cm is cut from each corner of a rectangular sheet (2x + 6) cm by 8 cm. Write the remaining area in simplest form and evaluate it when x = 5.
+ 직사각형은 8(2x + 6) = 16x + 48 // Rectangle: 8(2x + 6) = 16x + 48
+ 잘라 낸 넓이는 4 × 2^2 = 16 // Area removed: 4 × 2^2 = 16
+ 남은 넓이는 16x + 48 − 16 = 16x + 32 // Area left: 16x + 48 − 16 = 16x + 32
+ 16 × 5 + 32 = 112 cm²
= 달력 속의 규칙 // A pattern in the calendar
T 달력에서 가로 세 칸, 세로 세 칸의 정사각형을 고릅니다. 한가운데 수를 n이라 할 때, 아홉 수의 합은 늘 9n임을 보이고, 합이 135인 정사각형의 가장 작은 수를 구하세요. // Choose a 3-by-3 square of dates on a calendar. If the middle date is n, show that the nine dates always add to 9n. Then find the smallest date in the square whose sum is 135.
~ tb; n − 8,n − 7,n − 6/n − 1,n,n + 1/n + 6,n + 7,n + 8
+ 옆 칸은 1, 아래 칸은 7 차이 // Neighbours differ by 1 across and by 7 down
+ −8과 8, −7과 7, −6과 6, −1과 1이 서로 지워짐 // −8 and 8, −7 and 7, −6 and 6, −1 and 1 cancel
+ n이 9개 남아 합은 9n // Nine n’s are left, so the sum is 9n
+ 135 ÷ 9 = 15이므로 n = 15 // 135 ÷ 9 = 15, so n = 15
+ 가장 작은 수는 15 − 8 = 7 // The smallest date is 15 − 8 = 7
= 테이블과 의자 // Tables and chairs
R 식당에서 한 줄로 붙인 식탁 1개에 6명, 2개에 10명, 3개에 14명이 앉습니다. // In a restaurant, tables are pushed together in a row. One table seats 6, two seat 10 and three seat 14.
~ ce; 6,10,14,?; +4
?A 식탁 n개에 앉는 사람 수를 식으로 나타내고 식탁 12개일 때를 구하세요. // Write an expression for the number of people at n tables, then find it for 12 tables.
+ 식탁이 하나 늘 때마다 4명씩 늘어남 // Each extra table adds 4 people
+ 6 + 4(n − 1) = 4n + 2
+ 4 × 12 + 2 = 50, 50명 // 4 × 12 + 2 = 50 people
?T 70명이 옵니다. 한 줄로 모두 붙일 때와 식탁을 2개씩 묶어 따로 놓을 때 식탁이 각각 몇 개 필요한지 구해 비교하세요. // 70 people are coming. Compare the number of tables needed in one long row with the number needed in separate groups of two tables.
+ 한 줄: 4n + 2 = 70에서 n = 17 // One row: 4n + 2 = 70 gives n = 17
+ 2개씩 묶으면 한 묶음에 10명 // A group of two seats 10
+ 70 ÷ 10 = 7묶음, 식탁 14개 // 70 ÷ 10 = 7 groups, or 14 tables
+ 묶어서 놓으면 식탁 3개를 아낌 // Separate groups save 3 tables
?C 식 4n + 2에서 4와 2가 각각 식탁의 어느 자리를 뜻하는지 설명하세요. // Explain which seats the 4 and the 2 stand for in 4n + 2.
+ 4는 식탁마다 앞뒤 긴 쪽에 앉는 사람 // The 4 is the people along the two long sides of each table
+ 2는 줄의 양 끝에 앉는 사람 // The 2 is the two people at the ends of the row
+ 끝자리는 식탁 수가 늘어도 그대로 2 // The end seats stay at 2 no matter how many tables there are
= 생각한 수 맞히기 // A number trick
R 마술사가 말합니다. “수 하나를 생각해. 2를 곱하고, 10을 더하고, 반으로 나눠. 처음 생각한 수를 빼.” // A magician says, “Think of a number. Double it. Add 10. Divide by 2. Subtract your original number.”
?A 처음 수가 7일 때와 −4일 때 결과를 구하세요. // Find the result when the starting number is 7 and when it is −4.
+ 7 × 2 + 10 = 24, 24 ÷ 2 − 7 = 5
+ −4 × 2 + 10 = 2, 2 ÷ 2 − (−4) = 5
+ 둘 다 5 // Both results are 5
?T 처음 수를 x라 하고 결과가 늘 같음을 식으로 보이세요. 결과가 늘 8이 되게 하려면 무엇을 바꾸면 될까요? // Let the starting number be x and show that the result never changes. What would you change so that the result is always 8?
+ 2x + 10
+ {2x + 10|2} = x + 5
+ x + 5 − x = 5, x가 사라져 늘 5 // x + 5 − x = 5; the x disappears, so it is always 5
+ 10 대신 16을 더하면 결과는 늘 8 // Add 16 instead of 10 to always get 8
?C 수를 몇 개 넣어 보는 것과 문자로 보이는 것은 무엇이 다른지 설명하세요. // Explain the difference between testing a few numbers and using a letter.
+ 수를 넣는 것은 그 수에서만 맞음을 보여 줌 // Testing numbers only shows it works for those numbers
+ 문자 x는 어떤 수든 나타냄 // The letter x stands for any number
+ 그래서 식으로 보이면 모든 수에서 맞음이 확실함 // So the algebra shows it works for every number
@g1u4
= 분수가 있는 방정식 // An equation with fractions
A 방정식 {x|2} − {x − 1|3} = 2를 풀고 검산하세요. // Solve {x|2} − {x − 1|3} = 2 and check your solution.
+ 양변에 6을 곱하면 3x − 2(x − 1) = 12 // Multiply both sides by 6: 3x − 2(x − 1) = 12
+ 3x − 2x + 2 = 12
+ x = 10
+ 검산: 10 ÷ 2 − 9 ÷ 3 = 2 // Check: 10 ÷ 2 − 9 ÷ 3 = 2
= 이어지는 세 짝수 // Three even numbers in a row
A 이어지는 세 짝수의 합이 114입니다. 세 수를 구하세요. // Three consecutive even numbers add to 114. Find the numbers.
+ 가운데 수를 x라 하면 x − 2, x, x + 2 // Let the middle number be x: x − 2, x, x + 2
+ (x − 2) + x + (x + 2) = 3x = 114
+ x = 38
+ 세 수는 36, 38, 40 // The numbers are 36, 38 and 40
= 이항이란 무엇일까 // What “moving a term” really means
C 3x + 7 = 19를 풀 때 “7을 옆으로 넘기면 −7이 된다”고 외우는 친구가 있습니다. 저울을 떠올리며 이 말이 실제로 무엇을 하는 것인지 설명하세요. // To solve 3x + 7 = 19, a friend memorizes “move the 7 across and it becomes −7”. Think of a balance and explain what is really happening.
~ sc; 3x + 7; 19
+ 등식은 양쪽이 같은 저울과 같음 // An equation is like a balance with equal sides
+ 양쪽에서 똑같이 7을 빼면 균형이 유지됨 // Taking 7 from both sides keeps it balanced
+ 왼쪽은 7 − 7 = 0이 되어 사라지고 오른쪽은 19 − 7 = 12 // On the left 7 − 7 = 0, and on the right 19 − 7 = 12
+ 3x = 12에서 양쪽을 3으로 나눠 x = 4 // From 3x = 12, divide both sides by 3 to get x = 4
= 나이 이야기 // An age problem
A 지금 어머니는 41살, 아이는 13살입니다. 몇 년 뒤에 어머니의 나이가 아이의 나이의 2배보다 5살 많아질까요? // A mother is 41 and her child is 13. In how many years will the mother’s age be 5 more than twice the child’s age?
+ x년 뒤의 나이는 41 + x, 13 + x // In x years they are 41 + x and 13 + x
+ 41 + x = 2(13 + x) + 5
+ 41 + x = 2x + 31
+ x = 10, 10년 뒤 51살과 23살 // x = 10; in 10 years they are 51 and 23
= 소금물의 진하기 // Diluting salt water
T 12%의 소금물 300 g이 있습니다. 물을 몇 g 더 넣으면 8%의 소금물이 될까요? 또 물 대신 소금을 넣어 20%로 만들려면 소금이 몇 g 필요할까요? // There are 300 g of 12% salt water. How much water must be added to make it 8%? If salt is added instead, how much is needed to make it 20%?
+ 소금은 300 × 0.12 = 36 g // The salt is 300 × 0.12 = 36 g
+ 물을 넣어도 소금은 그대로: 0.08(300 + x) = 36 // Water does not change the salt: 0.08(300 + x) = 36
+ 300 + x = 450에서 x = 150, 물 150 g // 300 + x = 450 gives x = 150, so 150 g of water
+ 소금을 넣으면 소금과 전체가 모두 늘어남: 36 + y = 0.2(300 + y) // Adding salt changes both amounts: 36 + y = 0.2(300 + y)
+ 0.8y = 24에서 y = 30, 소금 30 g // 0.8y = 24 gives y = 30, so 30 g of salt
= 해가 없는 방정식 // Equations with no solution
C 2(x + 3) = 2x + 6과 2(x + 3) = 2x + 5를 각각 풀어 보고, 두 식이 보통의 방정식과 어떻게 다른지 설명하세요. // Try to solve 2(x + 3) = 2x + 6 and 2(x + 3) = 2x + 5. Explain how each one differs from an ordinary equation.
+ 첫째 식은 2x + 6 = 2x + 6, 0 = 0이 됨 // The first becomes 2x + 6 = 2x + 6, then 0 = 0
+ 어떤 x를 넣어도 참인 항등식, 해가 끝없이 많음 // It is an identity: true for every x
+ 둘째 식은 6과 5가 같다는 말이 되어 늘 거짓, 해가 없음 // The second says 6 equals 5, which is never true, so it has no solution
+ 보통의 일차방정식은 해가 하나 // An ordinary linear equation has exactly one solution
= 기차가 다리를 건널 때 // A train crossing a bridge
A 길이가 150 m인 기차가 일정한 속력으로 750 m 길이의 다리를 완전히 건너는 데 45초 걸렸습니다. 기차의 속력을 구하고, 같은 속력으로 1050 m 터널을 완전히 지나는 데 걸리는 시간을 구하세요. // A train 150 m long takes 45 seconds to cross a 750 m bridge completely at a steady speed. Find its speed, and the time it takes to pass completely through a 1050 m tunnel at the same speed.
+ 완전히 건너려면 다리 길이 + 기차 길이를 가야 함 // To cross completely it travels the bridge length plus its own length
+ 750 + 150 = 900, 900 ÷ 45 = 20, 초속 20 m // 750 + 150 = 900 and 900 ÷ 45 = 20, so 20 m per second
+ 터널은 1050 + 150 = 1200 m // For the tunnel it travels 1050 + 150 = 1200 m
+ 1200 ÷ 20 = 60초 // 1200 ÷ 20 = 60 seconds
= 함께 하는 일 // Working together
T 벽을 칠하는 데 서우는 6시간, 유나는 4시간 걸립니다. 서우가 혼자 1시간 칠한 뒤 둘이 함께 칠했습니다. 함께 칠한 시간과 서우가 칠한 부분이 전체의 얼마인지 구하세요. // Seo-u can paint a wall in 6 hours and Yuna in 4 hours. Seo-u paints alone for 1 hour, then they work together. Find how long they work together and what fraction of the wall Seo-u paints.
+ 한 시간에 서우는 {1|6}, 유나는 {1|4}을 칠함 // In one hour Seo-u paints {1|6} and Yuna {1|4}
+ {1|6} + ({1|6} + {1|4})x = 1
+ 양변에 12를 곱해 2 + 5x = 12, x = 2 // Multiply by 12: 2 + 5x = 12, so x = 2
+ 함께 2시간 // They work together for 2 hours
+ 서우는 3시간 칠했으므로 {3|6} = {1|2} // Seo-u works 3 hours in all: {3|6} = {1|2} of the wall
= 휴대전화 데이터 // Phone data
R 여행용 데이터 요금은 두 가지입니다. ① 기본 12달러에 1 GB마다 3달러 ② 기본 없이 1 GB마다 5달러 // There are two travel data plans. ① $12 plus $3 per GB ② no basic fee, $5 per GB
?A 두 요금이 같아지는 데이터 양을 구하세요. // Find the amount of data for which the plans cost the same.
+ x GB 쓰면 ① 12 + 3x, ② 5x // For x GB: ① 12 + 3x, ② 5x
+ 12 + 3x = 5x
+ x = 6, 6 GB에서 둘 다 30달러 // x = 6; at 6 GB both cost $30
?T 새 요금 ③은 데이터가 끝없고 40달러입니다. 데이터 양에 따라 어떤 요금이 가장 싼지 정리하세요. // A new plan ③ costs $40 with unlimited data. Describe which plan is cheapest for each amount of data.
+ 6 GB까지는 ②가 가장 쌈 // Up to 6 GB, plan ② is cheapest
+ ①과 ③이 같을 때: 12 + 3x = 40에서 x = {28|3}, 약 9.3 GB // ① equals ③ when 12 + 3x = 40, so x = {28|3}, about 9.3 GB
+ 6 GB보다 많고 약 9.3 GB보다 적으면 ① // Between 6 GB and about 9.3 GB, plan ①
+ 약 9.3 GB보다 많으면 ③ // Above about 9.3 GB, plan ③
?C 가족이 하루에 1 GB쯤 쓰고 일주일 여행합니다. 어떤 요금을 권할지 까닭과 함께 쓰세요. // A family uses about 1 GB a day on a one-week trip. Recommend a plan and give reasons.
+ 7 GB쯤 쓰면 ① 33달러, ② 35달러, ③ 40달러 // For about 7 GB: ① $33, ② $35, ③ $40
+ ①을 권함 // Recommend plan ①
+ 조금 더 써도 9 GB까지는 ①이 가장 싸다는 점까지 설명 // Note that ① stays cheapest up to about 9 GB, so a little extra use is safe
= 상자 접기 // Making a gift box
R 가로가 세로보다 6 cm 긴 직사각형 종이의 둘레가 76 cm입니다. // A rectangular sheet is 6 cm longer than it is wide. Its perimeter is 76 cm.
?A 종이의 가로와 세로를 구하세요. // Find the length and width.
+ 세로를 x라 하면 2(x + x + 6) = 76 // Let the width be x: 2(x + x + 6) = 76
+ 4x + 12 = 76
+ x = 16, 세로 16 cm, 가로 22 cm // x = 16: width 16 cm, length 22 cm
?T 네 모퉁이에서 한 변이 h cm인 정사각형을 잘라 뚜껑 없는 상자를 접습니다. 바닥의 둘레가 44 cm가 되게 하는 h와 상자의 부피를 구하세요. // Squares with side h cm are cut from the corners and the sides are folded up to make an open box. Find h so that the base has perimeter 44 cm, and find the volume of the box.
+ 바닥은 (22 − 2h) cm, (16 − 2h) cm // The base is (22 − 2h) cm by (16 − 2h) cm
+ 2(38 − 4h) = 44에서 38 − 4h = 22 // 2(38 − 4h) = 44 gives 38 − 4h = 22
+ h = 4
+ 부피는 14 × 8 × 4 = 448 cm³ // The volume is 14 × 8 × 4 = 448 cm³
?C h가 될 수 있는 값의 범위를 말하고, 방정식을 풀어 나온 답이 상황에 맞는지 왜 확인해야 하는지 설명하세요. // State which values of h are possible, and explain why a solution of an equation must be checked against the situation.
+ 길이는 양수이므로 h > 0 // Lengths are positive, so h > 0
+ 16 − 2h > 0에서 h < 8 // 16 − 2h > 0 gives h < 8
+ 식만 맞고 실제로 만들 수 없는 답이 나올 수 있음 // A number can satisfy the equation but be impossible to build
@g1u5
= 사분면과 대칭 // Quadrants and reflections
A 점 P(−4, 3)이 있습니다. x축에 대칭인 점 Q, y축에 대칭인 점 R의 좌표와 사분면을 쓰고, 삼각형 PQR의 넓이를 구하세요. // P is (−4, 3). Give the coordinates and quadrants of Q, its reflection in the x-axis, and R, its reflection in the y-axis. Then find the area of triangle PQR.
~ gr; -5,5,-4,4; G-4,3,-4,-3; G-4,3,4,3; G-4,-3,4,3; p-4,3,P; p-4,-3,Q; p4,3,R
+ Q(−4, −3), 제3사분면 // Q(−4, −3), Quadrant 3
+ R(4, 3), 제1사분면 // R(4, 3), Quadrant 1
+ PQ = 6, PR = 8이고 두 변은 수직 // PQ = 6 and PR = 8, and they are perpendicular
+ {1|2} × 6 × 8 = 24
= 비례식으로 약 만들기 // Mixing in proportion
A 물 5 L에 가루 비료 40 g을 섞습니다. 비료의 양 y g은 물의 양 x L에 정비례합니다. 식을 구하고, 물 12 L에 넣을 비료와 비료 100 g에 필요한 물을 구하세요. // Mix 40 g of fertilizer with 5 L of water. The amount of fertilizer, y g, is directly proportional to the water, x L. Find the equation, the fertilizer for 12 L of water, and the water for 100 g of fertilizer.
+ y = ax에 (5, 40)을 넣어 a = 8, y = 8x // Put (5, 40) into y = ax: a = 8, so y = 8x
+ x = 12이면 8 × 12 = 96 g // When x = 12, 8 × 12 = 96 g
+ 100 = 8x에서 x = 12.5, 물 12.5 L // 100 = 8x gives x = 12.5, so 12.5 L of water
= 정비례일까 아닐까 // Is it direct proportion?
C 택시 요금은 기본 4달러에 1 km마다 2달러입니다. 한 학생이 “거리가 늘면 요금도 느니까 정비례야.”라고 말합니다. 맞는지 판단하고 까닭을 설명하세요. // A taxi charges $4 plus $2 for each km. A student says, “The fare goes up as the distance goes up, so it is direct proportion.” Decide whether this is right and explain.
+ 정비례는 x가 2배이면 y도 2배가 되어야 함 // In direct proportion, doubling x must double y
+ 3 km는 10달러, 6 km는 16달러라 2배가 아님 // 3 km costs $10 but 6 km costs $16, which is not double
+ 0 km일 때 4달러라 그래프가 원점을 지나지 않음 // At 0 km the fare is $4, so the graph misses the origin
+ 정비례가 아님 // It is not direct proportion
= 직사각형의 넓이가 일정할 때 // Rectangles with the same area
A 넓이가 36 cm²인 직사각형의 가로를 x cm, 세로를 y cm라 합니다. 식을 쓰고, x = 4, 6, 9일 때 y를 구한 뒤 x가 3배가 되면 y는 어떻게 되는지 쓰세요. // A rectangle with area 36 cm² has length x cm and width y cm. Write the equation, find y when x = 4, 6 and 9, and say what happens to y when x is tripled.
~ gr; 0,13,0,13; J2.8,13|H36; p4,9; p6,6; p9,4
+ xy = 36, y = {36|x}
+ x = 4, 6, 9일 때 y = 9, 6, 4 // For x = 4, 6, 9 we get y = 9, 6, 4
+ 반비례 관계이므로 x가 3배이면 y는 {1|3}배 // It is inverse proportion, so tripling x makes y {1|3} as large
= 그래프 이야기 읽기 // Reading the story of a graph
T 그래프는 유진이가 집을 나선 뒤 시간(분)과 집에서 떨어진 거리(100 m 단위)를 나타냅니다. 구간마다 무슨 일이 있었는지, 가장 빨랐던 구간과 그 속력을 찾으세요. // The graph shows Yujin’s distance from home (in hundreds of metres) against time (minutes). Describe each part of the trip, and find the fastest part and its speed.
~ gr; 0,26,-2,14; G0,0,10,6; G10,6,14,6; G14,6,20,12; G20,12,24,0; x10; x14; x20; x24; y6; y12
+ 0~10분: 600 m를 가므로 분속 60 m // 0–10 min: 600 m, so 60 m per minute
+ 10~14분: 멈춰 있음 // 10–14 min: not moving
+ 14~20분: 600 m를 6분에, 분속 100 m // 14–20 min: 600 m in 6 minutes, 100 m per minute
+ 20~24분: 집으로 돌아옴, 1200 ÷ 4 = 300, 분속 300 m // 20–24 min: returning home, 1200 ÷ 4 = 300 m per minute
+ 돌아오는 구간이 가장 가파르고 가장 빠름 // The return trip is steepest, so it is fastest
= 물통 모양과 그래프 // Container shapes and graphs
C 같은 빠르기로 물을 넣을 때 원기둥 모양 통과 위로 갈수록 넓어지는 통의 물 높이 그래프는 어떻게 다를까요? 모양과 까닭을 설명하세요. // Water is poured at a steady rate. How do the graphs of water height differ for a cylinder and for a container that widens towards the top? Describe the shapes and explain why.
+ 원기둥은 밑넓이가 같아 높이가 일정하게 오름, 곧은 직선 // A cylinder has the same cross-section everywhere, so the height rises steadily: a straight line
+ 넓어지는 통은 위로 갈수록 높이가 느리게 오름 // In the widening container the height rises more and more slowly
+ 처음에는 가파르고 점점 완만해지는 곡선 // Its graph is a curve that starts steep and flattens
+ 같은 물이라도 넓은 곳에서는 낮게 퍼지기 때문 // The same water spreads out to a thinner layer where it is wide
= 톱니바퀴의 회전수 // Gear turns
A 톱니가 30개인 바퀴가 1분에 8번 돌 때, 맞물린 톱니 x개짜리 바퀴는 1분에 y번 돕니다. 식을 구하고, 톱니가 20개일 때 회전수와 12번 넘게 돌게 하려면 톱니가 몇 개보다 적어야 하는지 구하세요. // A gear with 30 teeth turns 8 times a minute. A meshed gear with x teeth turns y times a minute. Find the equation, the turns for a 20-tooth gear, and how few teeth it needs to turn more than 12 times a minute.
+ 지나가는 톱니 수가 같음: xy = 30 × 8 = 240 // The same number of teeth pass: xy = 30 × 8 = 240
+ y = {240|x}, x = 20이면 y = 12 // y = {240|x}, and x = 20 gives y = 12
+ y는 x가 작을수록 커지므로 톱니가 20개보다 적어야 함 // y grows as x shrinks, so it needs fewer than 20 teeth
= 넓이를 이등분하는 직선 // A line that halves the area
T 좌표평면에 O(0, 0), A(6, 0), B(6, 8)이 있습니다. 원점을 지나는 직선 y = ax가 삼각형 OAB의 넓이를 반으로 나눌 때 a를 구하세요. // On a coordinate plane, O is (0, 0), A is (6, 0) and B is (6, 8). A line y = ax through the origin cuts triangle OAB into two equal areas. Find a.
~ gr; 0,8,0,9; G0,0,6,0; G6,0,6,8; G6,8,0,0; p6,0,A; p6,8,B; p6,4,M
+ 삼각형 OAB의 넓이는 {1|2} × 6 × 8 = 24 // The area of triangle OAB is {1|2} × 6 × 8 = 24
+ 직선이 변 AB와 만나는 점을 M(6, m)이라 함 // Let the line meet side AB at M(6, m)
+ {1|2} × 6 × m = 12에서 m = 4 // {1|2} × 6 × m = 12 gives m = 4
+ M(6, 4)를 지나므로 a = {4|6} = {2|3} // The line passes through M(6, 4), so a = {4|6} = {2|3}
= 자전거 여행 계획 // Planning a bike trip
R 오타와에서 60 km 떨어진 공원까지 자전거로 갑니다. // You plan to cycle from Ottawa to a park 60 km away.
?A 시속 x km로 갈 때 걸리는 시간 y시간을 식으로 나타내고, 시속 15 km와 20 km일 때 시간을 구하세요. // Write an equation for the time y hours at x km/h, and find the times at 15 km/h and 20 km/h.
+ xy = 60, y = {60|x}
+ 시속 15 km: 60 ÷ 15 = 4시간 // At 15 km/h: 60 ÷ 15 = 4 hours
+ 시속 20 km: 60 ÷ 20 = 3시간 // At 20 km/h: 60 ÷ 20 = 3 hours
?T 아침 9시에 떠나 1시간 점심을 먹고 오후 2시 30분까지 닿으려면 속력은 적어도 얼마여야 할까요? // You leave at 9 a.m., stop 1 hour for lunch and must arrive by 2:30 p.m. What is the least speed you need?
+ 9시부터 2시 30분까지 5.5시간 // From 9:00 to 2:30 is 5.5 hours
+ 달리는 시간은 5.5 − 1 = 4.5시간 // Riding time is 5.5 − 1 = 4.5 hours
+ 60 ÷ 4.5 ≈ 13.3, 시속 약 13.3 km 이상 // 60 ÷ 4.5 ≈ 13.3, so at least about 13.3 km/h
?C 속력을 시속 10 km에서 15 km로 올릴 때와 20 km에서 25 km로 올릴 때 줄어드는 시간을 비교하고, 그래프의 모양으로 설명하세요. // Compare the time saved by going from 10 to 15 km/h with going from 20 to 25 km/h, and explain it using the shape of the graph.
+ 10에서 15: 6 − 4 = 2시간 줄어듦 // From 10 to 15: 6 − 4 = 2 hours saved
+ 20에서 25: 3 − 2.4 = 0.6시간 줄어듦 // From 20 to 25: 3 − 2.4 = 0.6 hours saved
+ 반비례 그래프는 처음에 가파르고 뒤로 갈수록 완만함 // An inverse graph is steep at first and flattens later
= 두 물탱크 // Two water tanks
R 물탱크 A에는 1분에 4 L씩 물이 들어갑니다. B에는 처음부터 18 L가 있고 1분에 2.5 L씩 들어갑니다. // Tank A fills at 4 L per minute from empty. Tank B already has 18 L and fills at 2.5 L per minute.
~ gr; 0,16,-9,64; P4,0; P2.5,18; x4; x8; x12; y20; y40; y60; p12,48
?A x분 뒤 두 탱크의 물의 양을 식으로 쓰고, 정비례인 쪽을 고르세요. // Write equations for the water in each tank after x minutes and say which one is direct proportion.
+ A: y = 4x
+ B: y = 2.5x + 18
+ A만 정비례, 원점을 지남 // Only A is direct proportion; it passes through the origin
?T 두 탱크의 물이 같아지는 때와 그때의 양을 구하고, 용량이 80 L라면 어느 쪽이 먼저 차는지 알아보세요. // Find when the tanks hold the same amount and how much. If each holds 80 L, which fills first?
+ 4x = 2.5x + 18에서 1.5x = 18 // 4x = 2.5x + 18 gives 1.5x = 18
+ x = 12, 12분 뒤 48 L // x = 12: after 12 minutes, 48 L each
+ A는 80 ÷ 4 = 20분 // A fills in 80 ÷ 4 = 20 minutes
+ B는 (80 − 18) ÷ 2.5 = 24.8분, A가 먼저 // B takes (80 − 18) ÷ 2.5 = 24.8 minutes, so A fills first
?C 두 그래프가 만나기 전과 만난 뒤에 무슨 일이 일어나는지 상황에 맞게 설명하세요. // Explain, in terms of the tanks, what happens before and after the two graphs meet.
+ 만나기 전에는 B의 그래프가 위, B에 물이 더 많음 // Before they meet, B’s graph is higher: B holds more water
+ 만나는 점은 양이 같은 때 // The meeting point is when the amounts are equal
+ A가 더 가파르므로 그 뒤로는 A가 더 많음 // A is steeper, so afterwards A holds more
`);
