/* IB Mathematics 응용 카드 (ib1~ib11). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.ib1 = `
# 마음을 읽는 수 마술 // A mind-reading number trick
@ cells; x; 2x; 2x+10; x+5; 5 :: 무슨 수로 시작해도 끝은 5 // Whatever you start with, you end at 5
k 1,4
~ 친구에게 말해요. "수를 하나 생각해. 2배 하고, 10을 더하고, 2로 나누고, 처음 수를 빼. 답은 5지?" // Tell a friend: "Think of a number. Double it, add 10, halve it, subtract your number. You got 5!"
? 왜 어떤 수를 골라도 5가 나오는지 증명하세요. // Prove that every number gives 5.
- 몇 개를 해 보는 것으로는 모자라다. 문자로 놓는다 // A few trials are not enough. Use a letter
- 말하는 순서대로 식을 쓴다 // Write each step in order
> x → 2x → 2x + 10
> {2x + 10|2} = x + 5
> (x + 5) − x = 5 :: x가 사라졌으므로 어떤 수든 5이다 // x has gone, so it is 5 for every number
^ x = −3: −6, 4, 2, 2 − (−3) = 5. 음수도 돼요. // x = −3: −6, 4, 2, 2 − (−3) = 5. Negatives work too.
? 두 자리 자연수와 그 수를 거꾸로 쓴 수의 차가 늘 9의 배수임을 증명하세요. // Prove that a two-digit number minus its reversal is always a multiple of 9.
> (10a + b) − (10b + a) = 9a − 9b
> = 9(a − b) :: a − b 가 정수이므로 9의 배수 // a − b is an integer, so it is a multiple of 9
? 홀수의 제곱에서 1을 뺀 수는 늘 8의 배수임을 증명하세요. // Prove that an odd number squared, minus 1, is always a multiple of 8.
> (2n + 1)^2 − 1 = 4n^2 + 4n = 4n(n + 1)
> n(n + 1)은 이웃한 두 수의 곱이라 짝수 || n(n + 1) is a product of neighbours, so it is even
> 4 × 짝수 = 8의 배수 || 4 × even = a multiple of 8
! 1, 2, 3, 100을 넣어 모두 5였으니 증명 끝 :: 예는 증명이 아니다. 모든 수를 한꺼번에 다루려면 문자가 필요하다 // It worked for 1, 2, 3 and 100, so it is proved :: Examples are not a proof. A letter covers all numbers at once
* 문자는 모든 수를 한꺼번에 대신한다. // One letter stands for every number at once.
---
: 친구의 마음을 읽는 마술을 하나 가르쳐 줄게요. 수를 하나 생각해 보세요. 저한테 말하지 말고요! // Here is a trick for reading minds. Think of a number, and do not tell me!
: 2배 하고, 10을 더하고, 반으로 나누고, 처음 수를 빼세요. // Double it, add 10, halve it, and subtract the number you started with.
? 답이 5죠? 어떻게 알았을까요? // It is 5, isn't it? How did I know?
: 백 명에게 해 봐도 다 5였다고 해서 증명이 되지는 않아요. 백한 번째 사람이 틀릴지도 모르니까요. // A hundred friends getting 5 is not a proof. The next one might not.
$ x → 2x → 2x + 10 → x + 5 → 5 :: 그래서 여러분의 비밀 수를 x라고 불러요. 따라가면 마지막에 x가 사라져요! // So call your secret number x and follow it. At the end, x disappears!
: x가 사라졌다는 건 무슨 수를 골랐는지 아무 상관이 없다는 뜻이죠. 이것이 연역적 증명이에요. // If x is gone, it does not matter what you chose. That is a deductive proof.
$ 72 − 27 = 45 = 9 × 5 :: 두 자리 수를 뒤집어 빼면 늘 9의 배수예요. 이것도 문자로 놓으면 한 줄이면 돼요. // Reverse a two-digit number and subtract: always a multiple of 9. With letters it takes one line.
: 이제 여러분만의 마술을 만들어 보세요. 마지막에 x만 지워지게 하면 됩니다. // Now invent your own trick. Just make sure x cancels at the end.
# 40번 맞고 41번째에 틀린 공식 // Right 40 times, wrong the 41st
@ cells; 41; 43; 47; …; 1601; 1681 :: n^2 + n + 41 에 n = 0, 1, 2, … 를 넣은 값 // Values of n^2 + n + 41 for n = 0, 1, 2, …
k 2
~ n^2 + n + 41 에 0, 1, 2, …, 39를 넣으면 놀랍게도 모두 소수가 나와요. // Put 0, 1, 2, …, 39 into n^2 + n + 41 and, amazingly, every answer is prime.
? "n^2 + n + 41은 늘 소수이다"는 참일까요? // Is "n^2 + n + 41 is always prime" true?
- 거짓임을 보이려면 반례 하나면 된다 // One counterexample is enough to disprove it
- 41로 묶이는 n을 찾는다 // Look for an n where 41 factors out
> n = 40: 40^2 + 40 + 41 = 40 × 41 + 41
> = 41 × 41 = 1681 :: 소수가 아니다 // Not prime
> 거짓 || false
^ n = 41도 돼요: 41(41 + 1 + 1) = 41 × 43 // n = 41 works too: 41(41 + 1 + 1) = 41 × 43
? "a > b 이면 a^2 > b^2"이 거짓임을 보이세요. // Show that "if a > b then a^2 > b^2" is false.
> a = 1, b = −3: 1 > −3 이지만 1 < 9 || a = 1, b = −3: 1 > −3 but 1 < 9
? 13명이 모이면 태어난 달이 같은 두 사람이 반드시 있음을 모순으로 증명하세요. // Prove by contradiction that among 13 people, two share a birth month.
> 모두 다른 달에 태어났다고 가정한다 || suppose all are born in different months
> 그러면 달이 13개 이상 있어야 한다 || then there must be at least 13 months
> 달은 12개뿐이다 → 모순 || but there are only 12 → contradiction
! 40개나 맞았으니 거의 참이다 :: 수학에서 "거의"는 없다. 반례 하나로 거짓이 된다 // 40 successes, so it is nearly true :: There is no "nearly". One counterexample makes it false
* 참은 모두에게, 거짓은 하나로. // Truth needs every case; falsehood needs just one.
---
: 넣는 수마다 소수가 나오는 마법의 식이 있어요. 오일러라는 수학자가 찾았죠. // Here is a magic formula that keeps giving primes. Euler found it.
$ n^2 + n + 41:   41, 43, 47, 53, 61, … :: 0, 1, 2, 3을 넣어 보세요. 모두 소수예요. // Try 0, 1, 2, 3. All prime.
? 마흔 번이나 계속 맞았어요. 이제 믿어도 될까요? // It works forty times in a row. Can we trust it?
$ 40 × 41 + 41 = 41 × 41 :: 40을 넣는 순간 와르르! 41로 묶여 버려요. 소수가 아니죠. // Put in 40 and it collapses! 41 factors out, so it is not prime.
: 39개를 확인하고 멈췄다면 영원히 속았을 거예요. // If we had stopped checking a little earlier, we would have been fooled forever.
: 이렇게 약속을 깨는 단 하나를 반례라고 해요. 거짓을 밝히는 데는 하나면 충분해요. // The single case that breaks the promise is a counterexample. One is enough.
$ 13 > 12 :: 반대로, 13명 중 두 명은 생일의 달이 같다는 건 왜 참일까요? 모두 다르다고 해 보면 달이 13개 필요한데, 그런 달력은 없잖아요! // Why must two of 13 people share a birth month? If all differed we would need 13 months, and no calendar has them!
: 틀렸다고 가정하고 끝까지 가 보면 말이 안 되는 곳이 나와요. 이것이 모순 증명, 탐정의 방법이에요. // Assume the opposite and follow it until it makes no sense. That is proof by contradiction, the detective's way.
# 하노이의 탑 // The Tower of Hanoi
@ hanoi :: 원판 4개. 큰 원판은 작은 원판 위에 놓을 수 없다 // Four discs. A larger disc may never sit on a smaller one
k 3,4
~ 원판 n개를 한 번에 하나씩 옮겨 다른 기둥으로 모두 옮겨요. 큰 원판을 작은 원판 위에 놓을 수 없어요. // Move all n discs to another peg, one at a time, never placing a larger disc on a smaller one.
? 2^n − 1번이면 모두 옮길 수 있음을 수학적 귀납법으로 증명하세요. // Prove by induction that 2^n − 1 moves are enough.
- n = 1 일 때 확인한다 // Check n = 1
- k개를 옮길 수 있다고 하고 k + 1개를 옮긴다 // Assume k discs can be moved and handle k + 1
> n = 1: 2^1 − 1 = 1번 || n = 1: 2^1 − 1 = 1 move
> 위의 k개를 가운데로: 2^k − 1번 || top k discs aside: 2^k − 1 moves :: 귀납 가정 // Induction hypothesis
> 가장 큰 원판: 1번, 다시 k개를 그 위로: 2^k − 1번 || largest disc: 1 move; the k discs back on top: 2^k − 1
> 2(2^k − 1) + 1 = 2^(k + 1) − 1 :: n = k + 1 일 때도 참 // True for n = k + 1 as well
^ n = 2는 3번, n = 3은 7번, n = 4는 15번 // n = 2 takes 3, n = 3 takes 7, n = 4 takes 15
? 원판 64개를 1초에 하나씩 옮기면 얼마나 걸릴까요? (2^64 ≈ 1.8 × 10^19, 1년 ≈ 3.2 × 10^7초) // How long would 64 discs take at one move per second? (2^64 ≈ 1.8 × 10^19, 1 year ≈ 3.2 × 10^7 s)
> {1.8 × 10^19|3.2 × 10^7} ≈ 5.6 × 10^11 :: 약 5600억 년 // About 560 billion years
? 모든 자연수 n에 대하여 7^n − 1 이 6의 배수임을 귀납법으로 증명하세요. // Prove by induction that 7^n − 1 is a multiple of 6 for every natural number n.
> n = 1: 7 − 1 = 6
> 7^(k + 1) − 1 = 7(7^k − 1) + 6 :: 7^k − 1 이 6의 배수라고 가정 // Assume 7^k − 1 is a multiple of 6
> 6의 배수 + 6 = 6의 배수 || a multiple of 6, plus 6, is a multiple of 6
! n = k + 1 일 때를 그냥 참이라고 쓴다 :: k일 때 참이라는 가정을 써서 이끌어 내야 한다 // Just write that n = k + 1 is true :: It must be derived from the case k
* 첫 도미노를 넘기고, 하나가 다음을 넘김을 보인다. // Tip the first domino, then show each one tips the next.
---
: 전설에 따르면 어느 절의 스님들이 금 원판 64개를 옮기고 있대요. 다 옮기면 세상이 끝난다고 하죠! // Legend says monks are moving 64 golden discs, and when they finish, the world will end!
? 원판 하나는 한 번. 두 개는 몇 번일까요? // One disc takes one move. How many for two?
$ 1,   3,   7,   15 :: 세 번, 그다음은 일곱 번, 열다섯 번. 2의 거듭제곱에서 1을 뺀 수네요. // Three, then seven, then fifteen: one less than a power of 2.
: 그런데 64까지 언제 다 확인하죠? 이럴 때 귀납법, 도미노 쓰러뜨리기예요. // But we cannot check up to 64. This is where induction comes in: toppling dominoes.
$ (2^k − 1) + 1 + (2^k − 1) :: k개를 옮길 줄 안다고 쳐요. 그러면 위의 k개를 옆으로, 맨 밑을 한 번, 다시 k개를 위로! // Suppose you can move k discs. Then move the top k aside, the bottom one once, and the k back on top!
$ = 2^(k + 1) − 1 :: 더하면 딱 다음 공식. 도미노 하나가 다음 도미노를 넘어뜨렸어요. // Add up and you get exactly the next formula. One domino has tipped the next.
$ 2^64 − 1 ≈ 1.8 × 10^19 :: 1초에 하나씩 옮겨도 5600억 년. 세상 걱정은 안 해도 되겠네요! // At one a second it takes 560 billion years. We need not worry about the world!
: 첫 도미노 확인을 잊지 마세요. 아무도 첫 번째를 밀지 않으면 하나도 쓰러지지 않으니까요. // Never forget the first domino. If nobody pushes it, nothing falls.
`;

  W.ib2 = `
# 게임 캐릭터 돌리기 // Rotating a game character
@ gr; -4,6,-1.2,5.8; =; G0,0,4,2; G0,0,-2,4; p4,2,z; p-2,4,iz; x4; y4 :: i를 곱하면 원점을 중심으로 90° 돈다 // Multiplying by i turns a point 90° about the origin
k 3,1
~ 게임 화면에서 캐릭터가 z = 4 + 2i 자리에 있어요. 원점을 중심으로 시계 반대 방향으로 90° 돌리려고 해요. // In a game a character stands at z = 4 + 2i. It must turn 90° counterclockwise about the origin.
? 새 위치를 구하고, 원점에서의 거리가 그대로인지 확인하세요. // Find its new position and check that its distance from the origin is unchanged.
- 90° 도는 것은 i를 곱하는 것이다 // Turning by 90° is multiplying by i
> i(4 + 2i) = 4i + 2i^2 = −2 + 4i
> |z| = √(16 + 4) = 2√(5), |iz| = √(4 + 16) = 2√(5) :: 거리는 그대로 // The distance is the same
- 절댓값을 비교한다 // Compare the absolute values
^ (4, 2)와 (−2, 4)의 기울기는 {1|2} 과 −2. 곱이 −1이니 직각이에요. // The slopes are {1|2} and −2. Their product is −1, so it is a right angle.
? 2 cis 60° 를 곱하면 캐릭터는 어떻게 움직일까요? // What does multiplying by 2 cis 60° do to the character?
> 60° 돌고, 원점에서의 거리가 2배가 된다 || it turns 60° and doubles its distance from the origin
? 캐릭터를 45° 돌리면서 거리는 그대로 두려면 어떤 수를 곱해야 할까요? 1 + i 를 이용해 나타내세요. // Which number turns by 45° without changing the distance? Use 1 + i.
> 1 + i = √(2) cis 45°
> {1 + i|√(2)} :: 크기 1, 편각 45° // Size 1, angle 45°
! i를 곱하면 위로 1칸 간다 :: 더하면 움직이고, 곱하면 돈다 // Multiplying by i moves up 1 :: Adding moves; multiplying turns
* 복소수의 곱셈은 돌리기와 늘리기다. // Multiplying complex numbers turns and stretches.
---
: 게임 속 캐릭터가 빙글 돌아요. 컴퓨터는 어떻게 도는 자리를 계산할까요? // A game character spins around. How does the computer find the new place?
$ z = 4 + 2i :: 자리를 복소수로 써요. 오른쪽으로 4, 위로 2. // Write its place as a complex number: 4 right and 2 up.
? 여기에 i를 곱하면 어떻게 될까요? // What happens if we multiply by i?
$ i(4 + 2i) = −2 + 4i :: i 제곱이 마이너스 1이니까 마이너스 2 더하기 4i. 왼쪽으로 2, 위로 4예요. // i squared is minus 1, so we get minus 2 plus 4i: 2 left and 4 up.
: 그림을 보세요. 딱 90도 돌았어요! 거리도 그대로고요. // Look at the picture. Exactly 90 degrees! And the same distance.
$ i^2 = −1 :: 그래서 두 번 곱하면 180도, 반대편이에요. 마이너스 1을 곱한 것과 같죠. i 제곱이 마이너스 1인 까닭이 바로 이거예요! // Multiply twice and you turn 180, to the opposite side, the same as multiplying by minus 1. That is what i squared equals minus 1 means!
$ r cis θ :: 어떤 복소수든 곱하면 r배 늘리고 세타만큼 돌려요. // Any complex number multiplies by stretching r times and turning by theta.
: 어렵게만 보이던 허수가 사실은 돌리기 버튼이었어요. // The mysterious imaginary number turned out to be a rotate button.
# 회로 속의 저항과 코일 // A resistor and a coil in a circuit
@ gr; -0.7,5,-0.7,4.8; =; G0,0,3,0; G3,0,3,4; G0,0,3,4; p3,4,(3, 4); x3; y4 :: 가로는 저항 3, 세로는 코일 4. 빗변이 전체의 방해 // Across: resistor 3. Up: coil 4. The slanted side is the total opposition
k 1,2,3
~ 전기 기사는 교류 회로에서 전류를 방해하는 정도를 복소수로 써요. 저항 3과 코일 4를 이으면 Z = 3 + 4i (Ω)가 돼요. // Electricians write opposition to alternating current as a complex number. A resistor of 3 and a coil of 4 in series give Z = 3 + 4i (Ω).
? Z의 크기와 편각을 구하고, 전압이 10 V일 때 전류의 크기를 구하세요. // Find the size and angle of Z, and the size of the current for a voltage of 10 V.
- 절댓값과 편각을 구한다 // Find the modulus and argument
- 전류 = 전압 ÷ Z. 크기끼리 나눈다 // Current = voltage ÷ Z; divide the sizes
> |Z| = √(3^2 + 4^2) = 5
> arg Z = arctan {4|3} ≈ 53.1°
> {10|5} = 2 (A) :: 전류는 전압보다 53.1° 늦게 변한다 // The current lags 53.1° behind the voltage
^ {10|3 + 4i} = {10(3 − 4i)|25} = 1.2 − 1.6i, 크기는 √(1.44 + 2.56) = 2 // {10|3 + 4i} = {10(3 − 4i)|25} = 1.2 − 1.6i, of size √(1.44 + 2.56) = 2
? 축전기를 더해 Z = 3 + 4i − 4i 로 만들면 전류는 어떻게 될까요? // Adding a capacitor gives Z = 3 + 4i − 4i. What happens to the current?
> Z = 3 → {10|3} ≈ 3.33 (A) :: 코일과 축전기가 서로 지운다. 라디오 주파수를 맞추는 원리 // They cancel. This is how a radio is tuned
? 두 장치의 Z가 2 cis 30° 와 5 cis 40° 일 때 두 수의 곱과 몫 {5 cis 40°|2 cis 30°} 을 구하세요. // For 2 cis 30° and 5 cis 40°, find the product and the quotient {5 cis 40°|2 cis 30°}.
> 곱: 10 cis 70° || product: 10 cis 70° :: 크기는 곱하고 각은 더한다 // Multiply sizes, add angles
> 몫: 2.5 cis 10° || quotient: 2.5 cis 10°
! |3 + 4i| = 3 + 4 = 7 :: 두 방향이 직각이므로 피타고라스 정리로 5 // |3 + 4i| = 3 + 4 = 7 :: The directions are perpendicular: 5 by Pythagoras
* 크기는 피타고라스로, 각은 탄젠트로. // Size by Pythagoras, angle by tangent.
---
: 상상의 수라고 하면 쓸모없어 보이죠? 그런데 전기 기사는 매일 허수를 써요. // Imaginary numbers sound useless. But electrical engineers use them every day.
$ Z = 3 + 4i :: 저항은 실수로, 코일은 허수로 적어요. 코일은 전류를 막을 뿐 아니라 늦추기도 하거든요. // The resistor is real and the coil imaginary, because a coil also delays the current.
? 둘을 합치면 전류를 막는 힘은 7일까요? // Is the total opposition 7?
$ √(3^2 + 4^2) = 5 :: 아니요. 방향이 다르니까 직각삼각형의 빗변, 5예요. // No. The directions differ, so it is the hypotenuse, 5.
$ {10|5} = 2 :: 전압 10볼트를 5로 나누면 전류는 2암페어. // 10 volts divided by 5 gives 2 amps.
$ 53.1° :: 그리고 편각은 전류가 얼마나 늦는지를 말해 줘요. 숫자 하나에 크기와 시간이 다 들어 있죠. // And the angle tells how late the current is. One number carries both size and timing.
$ 4i − 4i = 0 :: 축전기는 코일과 정반대. 딱 맞으면 서로 지워져서 그 주파수만 크게 들려요. 라디오가 이렇게 방송을 골라요! // A capacitor is the exact opposite. When they cancel, one frequency comes through loud. That is how a radio picks a station!
: 상상의 수가 진짜 소리를 들려주고 있었네요. // The imaginary number has been playing you real music.
# 정육각형 타일의 꼭짓점 // The corners of a hexagonal tile
@ gr; -2.8,2.8,-2.4,2.4; =; O0,0,2,2; p2,0; p1,1.732; p-1,1.732; p-2,0; p-1,-1.732; p1,-1.732; x2 :: z^6 = 64 의 여섯 근은 정육각형을 이룬다 // The six roots of z^6 = 64 form a regular hexagon
k 4,2
~ 컴퓨터로 정육각형 타일을 그리려고 해요. 꼭짓점은 방정식 z^6 = 64 의 근이에요. // A program draws a regular hexagonal tile. Its corners are the solutions of z^6 = 64.
? 여섯 꼭짓점을 모두 구하고, 타일의 둘레를 구하세요. // Find all six corners and the perimeter of the tile.
- 64를 극형식으로 쓴다 // Write 64 in polar form
- 6제곱근은 60°씩 떨어져 있다 // The sixth roots are 60° apart
> |z| = 2, z = 2 cis (60°k), k = 0, 1, …, 5
> ±2, 1 ± √(3)i, −1 ± √(3)i
> 이웃한 근의 거리 2 → 둘레 12 || neighbours are 2 apart → perimeter 12 :: 정육각형은 정삼각형 6개 // A hexagon is six equilateral triangles
^ (1 + √(3)i)^6 = 2^6 cis 360° = 64
? (1 + i)^10 을 계산하세요. // Work out (1 + i)^10.
> 1 + i = √(2) cis 45°
> (√(2))^10 cis 450° = 32 cis 90° = 32i :: 드무아브르 정리 // De Moivre's theorem
? z^3 = 8i 의 근을 모두 구하세요. // Find all solutions of z^3 = 8i.
> 8i = 8 cis 90° → 2 cis 30°, 2 cis 150°, 2 cis 270°
> √(3) + i, −√(3) + i, −2i
! z^6 = 64 이면 z = ±2 뿐이다 :: 6차방정식의 근은 복소수에서 6개이다 // z^6 = 64 gives only z = ±2 :: A degree 6 equation has 6 complex roots
* n제곱근 n개는 원 위에 고르게 놓인다. // The n nth roots sit evenly around a circle.
---
: 방정식 하나로 정육각형을 그릴 수 있다면 믿어지나요? // Would you believe one equation can draw a hexagon?
$ z^6 = 64 :: 여섯 번 곱해서 64가 되는 수. 여러분은 몇 개나 알고 있나요? // A number that gives 64 when multiplied six times. How many do you know?
? 2와 마이너스 2. 정말 이 둘뿐일까요? // 2 and minus 2. Is that really all?
: 복소수로 가면 네 개가 더 숨어 있어요. 곱하기는 돌리기니까, 여섯 번 돌아서 제자리로 오는 수를 찾으면 돼요. // Among complex numbers four more are hiding. Multiplying turns, so look for numbers that come home after six turns.
$ 360° ÷ 6 = 60° :: 60도씩 여섯 번 돌면 한 바퀴. 120도씩 돌면 두 바퀴. 모두 제자리죠! // Six turns of 60 make a full circle. Six of 120 make two. All come home!
$ 2 cis 0°,  60°,  120°,  180°,  240°,  300° :: 크기는 2, 각은 60도씩. 점을 이으면 정육각형이 나타나요. // Size 2, every 60 degrees. Join the dots and a hexagon appears.
$ (1 + i)^10 = 32i :: 열 번 곱하기도 무섭지 않아요. 크기는 열 제곱, 각은 열 배. 끝! // Even a tenth power is easy: size to the tenth, angle times ten. Done!
: 원하는 정다각형이 있으면 지수만 바꾸세요. 5면 오각형, 8이면 팔각형이에요. // Want another shape? Change the power: 5 for a pentagon, 8 for an octagon.
`;

  W.ib3 = `
# 하늘에서 만나는 두 비행기 // Two planes in the sky
@ gr; -0.8,7,-0.8,6; =; G1,2,5,4; G5,0,5,4; p1,2,A; p5,0,B; p5,4,(5, 4) :: 바로 위에서 본 모습. 두 길이 만난다. 높이는? // Seen from above: the paths cross. But what about height?
k 1,2
~ 비행기 A는 (1, 2, 3) + t(2, 1, 0), B는 (5, 0, 1) + t(0, 2, 1)로 날아요. t는 분, 1칸은 1 km예요. // Plane A flies along (1, 2, 3) + t(2, 1, 0) and plane B along (5, 0, 1) + t(0, 2, 1), with t in minutes and 1 unit = 1 km.
? 두 비행기는 부딪칠까요? // Will the planes collide?
- 같은 시각 t에 세 좌표가 모두 같은지 본다 // Check whether all three coordinates agree at the same t
> 1 + 2t = 5 → t = 2
> y: 2 + 2 = 4, 0 + 2 × 2 = 4 :: 같다 // Equal
- x에서 구한 t를 y와 z에 넣는다 // Put the t from x into y and z
> z: 3 + 0 = 3, 1 + 2 = 3 :: 같다 // Equal
> 2분 뒤 (5, 4, 3)에서 부딪친다 || they collide after 2 minutes at (5, 4, 3)
^ 관제사는 곧바로 한 비행기의 높이를 바꾸게 해야 해요. // The controller must change one plane's height at once.
? B의 처음 높이가 1이 아니라 2라면 어떻게 될까요? // What if B starts at height 2 instead of 1?
> t = 2: B는 (5, 4, 4) → 1 km 위로 지나간다 || t = 2: B is at (5, 4, 4) → it passes 1 km above
? 두 직선 (0, 0, 0) + s(1, 1, 0) 과 (0, 0, 2) + t(1, −1, 0) 의 위치 관계와 가장 짧은 거리를 구하세요. // Describe how (0, 0, 0) + s(1, 1, 0) and (0, 0, 2) + t(1, −1, 0) lie, and find the shortest distance between them.
> 방향이 다르고 높이가 0과 2 → 꼬인 위치 || different directions, heights 0 and 2 → skew
> 가장 짧은 거리 2 || shortest distance 2
! 위에서 봤을 때 길이 만나면 부딪친다 :: 높이까지 같아야 만난다. 다르면 꼬인 위치이다 // If the paths cross from above, they collide :: The heights must agree too, or the lines are skew
* 공간에서는 세 좌표가 모두 맞아야 만난다. // In space, all three coordinates must match.
---
: 레이더 화면에서 두 비행기의 길이 만나고 있어요. 관제사의 손에 땀이 나네요. 정말 부딪칠까요? // Two paths cross on the radar. The controller is sweating. Will they really collide?
$ A: (1 + 2t,  2 + t,  3) :: 비행기 A는 1분에 옆으로 2, 앞으로 1. 높이는 3으로 그대로예요. // Each minute A goes 2 across and 1 forward, staying at height 3.
$ B: (5,  2t,  1 + t) :: B는 앞으로 가면서 1분에 1킬로미터씩 올라가요. // B goes forward and climbs 1 kilometre a minute.
? 먼저 무엇을 비교하면 좋을까요? // What should we compare first?
$ 1 + 2t = 5   →   t = 2 :: 가장 쉬운 x부터! 2분 뒤에 옆 위치가 같아져요. // The easiest one, x! They line up after 2 minutes.
$ y:  4 = 4,    z:  3 = 3 :: 이제 2분 뒤의 앞뒤와 높이. 헉, 모두 같아요! // Now the others at 2 minutes. Oh no, all the same!
: 만약 B가 1킬로미터만 높이 있었다면 머리 위로 지나갔을 거예요. 이렇게 만나지도 나란하지도 않은 것을 꼬인 위치라고 해요. // If B were 1 kilometre higher it would pass overhead. Lines that neither meet nor run parallel are called skew.
: 하늘의 길이 층마다 나누어져 있는 까닭이 바로 이것이랍니다. // This is exactly why the sky is divided into levels.
# 비스듬한 천막 지붕 // A slanting canopy
@ tent3 :: 세 기둥의 끝 A(4, 0, 0), B(0, 4, 0), C(0, 0, 2)에 천을 묶는다 // A cloth is tied at A(4, 0, 0), B(0, 4, 0) and C(0, 0, 2)
k 3,4
~ 세 점 A(4, 0, 0), B(0, 4, 0), C(0, 0, 2)에 삼각형 모양 천을 팽팽하게 묶어 그늘을 만들어요. 1칸은 1 m예요. // A triangular cloth is stretched between A(4, 0, 0), B(0, 4, 0) and C(0, 0, 2) to make shade. 1 unit is 1 m.
? 천의 넓이와 천이 있는 평면의 식을 구하세요. // Find the area of the cloth and the equation of its plane.
- 두 변의 벡터를 구해 벡터곱을 한다 // Take the cross product of two sides
- 벡터곱의 크기의 반이 삼각형의 넓이다 // Half its size is the triangle's area
> AB = (−4, 4, 0), AC = (−4, 0, 2)
> AB × AC = (8, 8, 16) :: 천에 수직인 벡터 // Perpendicular to the cloth
> 넓이 = {1|2}√(64 + 64 + 256) = 4√(6) ≈ 9.80 (m^2) || area = {1|2}√(64 + 64 + 256) = 4√(6) ≈ 9.80 (m^2)
> x + y + 2z = 4 :: 법선벡터 (1, 1, 2), 점 A를 지난다 // Normal (1, 1, 2), through A
^ B: 0 + 4 + 0 = 4, C: 0 + 0 + 4 = 4. 모두 평면 위에 있어요. // B: 0 + 4 + 0 = 4 and C: 0 + 0 + 4 = 4 are both on it.
? 해가 바로 위에 있을 때 그늘의 넓이는 얼마일까요? // What is the area of the shade when the sun is directly overhead?
> {1|2} × 4 × 4 = 8 (m^2) :: 바닥의 직각삼각형 // The right triangle on the ground
? 천과 땅이 이루는 각은 몇 도일까요? // What angle does the cloth make with the ground?
> cos θ = {2|√(6)} ≈ 0.816 :: 법선벡터 (1, 1, 2)와 (0, 0, 1)의 각 // The angle between the normals (1, 1, 2) and (0, 0, 1)
> θ ≈ 35.3° :: 8 ÷ 9.80 ≈ 0.816 과도 맞는다 // It agrees with 8 ÷ 9.80 ≈ 0.816
! 넓이는 |AB × AC| ≈ 19.6 이다 :: 그것은 평행사변형의 넓이다. 삼각형은 그 반이다 // The area is |AB × AC| ≈ 19.6 :: That is the parallelogram. The triangle is half
* 벡터곱은 수직인 방향과 넓이를 한꺼번에 준다. // The cross product gives a perpendicular direction and an area at once.
---
: 마당에 기둥 세 개를 이용해 세모난 천막을 치려고 해요. 천은 얼마나 필요할까요? // We want a triangular canopy tied at three points. How much cloth do we need?
$ AB = (−4, 4, 0),    AC = (−4, 0, 2) :: A에서 B로, A에서 C로 가는 두 화살표가 천의 두 변이에요. // The arrows from A to B and from A to C are two sides of the cloth.
? 비스듬히 떠 있는 삼각형이라 밑변과 높이를 재기 어려워요. 좋은 방법이 있을까요? // It floats at a slant, so base and height are awkward. Is there a better way?
$ AB × AC = (8, 8, 16) :: 벡터곱! 두 변에 모두 수직인 화살표가 나오고, 그 길이가 평행사변형의 넓이예요. // The cross product! It points perpendicular to both sides, and its length is the parallelogram's area.
$ {1|2}√(384) ≈ 9.80 :: 삼각형은 반이니까 약 9.8제곱미터의 천이 필요해요. // Halve it for the triangle: about 9.8 square metres.
$ x + y + 2z = 4 :: 수직인 화살표의 숫자가 평면의 식의 계수가 돼요. 1, 1, 2. // The numbers in the perpendicular arrow become the plane's coefficients: 1, 1, 2.
$ {8|9.80} ≈ 0.816 = cos 35.3° :: 그늘은 8제곱미터. 비율을 보면 얼마나 기울었는지까지 알 수 있어요. // The shade is 8 square metres, and the ratio even tells us the tilt.
: 화살표 두 개로 천의 넓이, 평면, 기울기까지 모두 구했네요! // From two arrows we got the area, the plane and the tilt!
# 비탈에 내려앉는 드론 // Landing a drone on a slope
@ land3 :: 비탈 x + y + 2z = 4 와 드론 P. 가장 짧은 길은 비탈에 수직이다 // The slope x + y + 2z = 4 and the drone P. The shortest way is perpendicular to the slope
k 4,3,1
~ 비탈이 평면 x + y + 2z = 4 위에 있고, 드론이 점 P(3, 3, 5)에 떠 있어요. 1칸은 10 m예요. // A hillside lies in the plane x + y + 2z = 4 and a drone hovers at P(3, 3, 5). 1 unit is 10 m.
? 드론에서 비탈까지의 가장 짧은 거리와 내려앉는 점을 구하세요. // Find the shortest distance from the drone to the slope and the landing point.
- 가장 짧은 길은 평면에 수직, 곧 (1, 1, 2) 방향이다 // The shortest way is perpendicular, along (1, 1, 2)
- 그 직선과 평면이 만나는 점을 찾는다 // Find where that line meets the plane
> (3 − t, 3 − t, 5 − 2t)
> (3 − t) + (3 − t) + 2(5 − 2t) = 4 → 16 − 6t = 4 → t = 2
> 내려앉는 점 (1, 1, 1) || landing point (1, 1, 1)
> 거리 2√(6) ≈ 4.90 → 49 m || distance 2√(6) ≈ 4.90 → 49 m :: 2 × √(1 + 1 + 4)
^ 1 + 1 + 2 × 1 = 4. 비탈 위의 점이 맞아요. // 1 + 1 + 2 × 1 = 4: it is on the slope.
? 점 (1, 1, 5)에서 물건을 곧장 아래로 떨어뜨리면 몇 m 떨어져 비탈에 닿을까요? // A parcel is dropped straight down from (1, 1, 5). How far does it fall?
> 1 + 1 + 2z = 4 → z = 1
> 5 − 1 = 4 → 40 m
? 드론이 (1, 2, 2) 방향으로 날 때 비탈과 이루는 각을 구하세요. // The drone flies in the direction (1, 2, 2). What angle does this make with the slope?
> sin θ = {1 + 2 + 4|3√(6)} ≈ 0.953 :: 법선벡터와의 각은 90° − θ // The angle with the normal is 90° − θ
> θ ≈ 72.3°
! 법선벡터와의 각이 곧 평면과의 각이다 :: 90°에서 빼야 한다. 그래서 cos 대신 sin을 쓴다 // The angle with the normal is the angle with the plane :: Subtract from 90°. That is why we use sin
* 평면까지 가장 짧은 길은 법선벡터를 따라가는 길이다. // The shortest way to a plane follows its normal.
---
: 배터리가 거의 다 된 드론이 있어요. 비탈의 어디로 가야 가장 빨리 내려앉을까요? // A drone is almost out of battery. Where on the slope can it land soonest?
? 곧장 아래로 가는 것이 가장 짧은 길일까요? // Is straight down the shortest?
: 평평한 땅이라면 그렇죠. 하지만 비탈이라면 비탈에 수직인 방향이 가장 짧아요. // On flat ground, yes. On a slope, the shortest way is perpendicular to the slope.
$ x + y + 2z = 4   →   (1, 1, 2) :: 그 방향은 식에 이미 쓰여 있어요. 계수를 읽기만 하면 돼요. // That direction is already in the equation. Just read the coefficients.
$ (3 − t,  3 − t,  5 − 2t) :: 드론에서 출발해 그 방향으로 가는 길이에요. // The route from the drone in that direction.
$ 16 − 6t = 4   →   t = 2 :: 비탈의 식에 넣으면 t는 2. 내려앉는 곳은 1, 1, 1이에요. // Put it into the slope: t is 2, landing at 1, 1, 1.
$ 2√(6) × 10 ≈ 49 :: 거리는 약 49미터. 배터리가 버틸 수 있겠죠? // About 49 metres. The battery should just hold!
: 공이 벽에 튈 때도, 빛이 거울에 닿을 때도, 주인공은 언제나 이 수직인 화살표랍니다. // When a ball bounces or light hits a mirror, the star is always this perpendicular arrow.
`;

  W.ib4 = `
# 스팸 메일을 잡아라 // Catching spam
@ tb; ,무료//free,없음//no,합//total/스팸//spam,200,200,400/보통//normal,30,570,600 :: 메일 1000통으로 생각하기. "무료"라는 말이 있는지 // Think of 1000 emails: does the word "free" appear?
k 1,2
~ 받는 메일의 40%는 스팸이에요. 스팸의 50%, 보통 메일의 5%에 "무료"라는 말이 들어 있어요. // 40% of your email is spam. The word "free" appears in 50% of spam and 5% of normal email.
? "무료"가 들어 있는 메일이 스팸일 확률은 얼마일까요? // If an email contains "free", what is the probability that it is spam?
- "무료"가 나오는 모든 길의 확률을 더한다 // Add every way "free" can happen
- 스팸인 길이 차지하는 비율을 구한다 // Find the share that is spam
> P(무료) = 0.4 × 0.5 + 0.6 × 0.05 = 0.23 || P(free) = 0.4 × 0.5 + 0.6 × 0.05 = 0.23
> P(스팸∣무료) = {0.20|0.23} ≈ 0.87 || P(spam∣free) = {0.20|0.23} ≈ 0.87
^ 1000통 가운데 "무료"는 230통, 그중 스팸은 200통 // Of 1000 emails, 230 say "free" and 200 of those are spam
? "무료"가 없는 메일이 스팸일 확률은 얼마일까요? // What is the probability that an email without "free" is spam?
> {0.20|0.77} ≈ 0.26 :: 40%에서 26%로 줄었다 // Down from 40% to 26%
? 공장 A, B, C가 부품의 50%, 30%, 20%를 만들고 불량률은 1%, 2%, 3%예요. 불량품이 C에서 왔을 확률은 얼마일까요? // Factories A, B and C make 50%, 30% and 20% of the parts, with defect rates 1%, 2% and 3%. What is the probability that a defective part came from C?
> 0.005 + 0.006 + 0.006 = 0.017
> {0.006|0.017} ≈ 0.35 :: 20%만 만들지만 불량의 35% // It makes 20% of the parts but 35% of the defects
! P(스팸∣무료) = P(무료∣스팸) = 0.5 :: 조건과 결과를 바꾸면 다른 확률이다 // P(spam∣free) = P(free∣spam) = 0.5 :: Swapping condition and event changes the probability
* 새 증거를 볼 때마다 확률을 고친다. // Update the probability with every new piece of evidence.
---
: 메일함은 누가 말해 주지 않아도 스팸을 척척 골라내요. 어떻게 아는 걸까요? // Your mailbox sorts out spam without being told. How does it know?
: 비밀은 250년도 더 된 베이즈의 정리예요. 낱말 하나하나를 증거로 쓰죠. // The secret is Bayes' theorem, over 250 years old. Every word is a piece of evidence.
? 무료라는 말이 들어 있으면 무조건 스팸일까요? // Is every email with the word free spam?
$ 1000 → 400 + 600 :: 메일 천 통을 상상해 봐요. 스팸 400통, 보통 600통. // Picture a thousand emails: 400 spam and 600 normal.
$ 400 × 0.5 = 200,    600 × 0.05 = 30 :: 무료가 들어 있는 건 스팸에서 200통, 보통 메일에서 30통이에요. // Free appears in 200 spam and 30 normal ones.
$ {200|230} ≈ 0.87 :: 그러니 무료라는 말을 보면 87퍼센트는 스팸. 처음 40퍼센트에서 껑충 뛰었네요! // So seeing free means 87 percent spam. Up from 40!
: 여기에 당첨이라는 말까지 있으면 확률은 더 올라가겠죠. 증거를 하나씩 더해 가는 거예요. // Add the word winner and it climbs higher still. Evidence piles up.
: 의사도, 탐정도, 인공지능도 이렇게 생각해요. 처음 생각을 증거로 조금씩 고치기! // Doctors, detectives and AI all think this way: start with a belief and let evidence adjust it.
# 버스를 기다리는 시간 // Waiting for the bus
@ gr; -1,12,-0.03,0.26; D0,10|P0.02,0; J0,10|P0.02,0; G10,0,10,0.2; G7.07,0,7.07,0.1414; x5; x10; y0.2 :: 확률밀도 f(x) = {x|50}. 초록 선은 넓이를 반으로 나누는 중앙값 // The density f(x) = {x|50}. The upright line inside marks the median, which halves the area
k 3,4
~ 버스를 기다리는 시간 X(분)의 확률밀도함수는 f(x) = {x|50} (0 ≤ x ≤ 10)이에요. // The waiting time X (minutes) for a bus has density f(x) = {x|50} for 0 ≤ x ≤ 10.
? 5분 안에 버스가 올 확률과, 기다리는 시간의 평균을 구하세요. // Find the probability that the bus comes within 5 minutes, and the mean waiting time.
- 확률은 그래프 아래의 넓이이다 // Probability is area under the graph
- 평균은 x f(x)의 적분이다 // The mean is the integral of x f(x)
> P(X ≤ 5) = ∫[0, 5] {x|50} dx = {25|100} = 0.25
> E(X) = ∫[0, 10] {x^2|50} dx = {1000|150} = {20|3} ≈ 6.67 (분) || E(X) = ∫[0, 10] {x^2|50} dx = {1000|150} = {20|3} ≈ 6.67 (min)
^ 전체 넓이 {1|2} × 10 × 0.2 = 1 // The whole area is {1|2} × 10 × 0.2 = 1
? 중앙값과 최빈값을 구하세요. // Find the median and the mode.
> {m^2|100} = {1|2} → m = 5√(2) ≈ 7.07
> 최빈값 10 || mode 10 :: 그래프가 가장 높은 곳 // Where the graph is highest
? f(x) = kx(4 − x) (0 ≤ x ≤ 4)가 확률밀도함수가 되는 k와 평균을 구하세요. // Find k so that f(x) = kx(4 − x) (0 ≤ x ≤ 4) is a density, and find the mean.
> k(32 − {64|3}) = {32k|3} = 1 → k = {3|32}
> 평균 2 || mean 2 :: 그래프가 x = 2 에 대하여 대칭 // The graph is symmetric about x = 2
! P(X = 5) = f(5) = 0.1 :: 한 점의 확률은 0이다. f(5)는 높이일 뿐 확률이 아니다 // P(X = 5) = f(5) = 0.1 :: A single point has probability 0. f(5) is a height, not a probability
* 확률은 높이가 아니라 넓이다. // Probability is area, not height.
---
: 버스 정류장에 섰어요. 5분 안에 버스가 올까요? // You arrive at the bus stop. Will the bus come within 5 minutes?
$ f(x) = {x|50} :: 이 그래프는 시간이 갈수록 올라가요. 오래 기다릴 가능성이 더 크다는 뜻이에요. 슬프네요. // This graph rises, so longer waits are more likely. How sad.
? 10분의 반인 5분. 그럼 확률도 반일까요? // 5 minutes is half of 10. So is the chance one half?
$ {5 × 0.1|2} = 0.25 :: 확률은 넓이예요. 5까지의 작은 삼각형은 전체의 4분의 1밖에 안 돼요. // Probability is area. The small triangle up to 5 is only a quarter of the whole.
$ E(X) = {20|3} ≈ 6.67 :: 평균은 6분 40초. 그래프를 종이로 오려서 손가락 위에 올렸을 때 균형이 잡히는 곳이에요. // The mean is 6 minutes 40 seconds: the point where a paper cut-out would balance on your finger.
$ 6.67 < 7.07 < 10 :: 평균, 중앙값, 최빈값이 모두 달라요. 그래프가 한쪽으로 치우쳐 있으니까요. // Mean, median and mode all differ, because the graph leans to one side.
: 딱 5분에 올 확률은 얼마일까요? 0이에요! 선에는 넓이가 없거든요. // And the chance of exactly 5 minutes? Zero! A line has no area.
: 그래서 연속확률에서는 언제나 언제부터 언제까지라고 물어야 해요. // So with continuous probability, always ask from when to when.
# 전구는 얼마나 오래갈까? // How long will the bulb last?
@ gr; -0.6,8,-0.07,0.58; D2,8|E0.60653,0,0.5; J0,8|E0.60653,0,0.5; x2; y0.5 :: 수명 X(천 시간)의 확률밀도. 색칠한 넓이가 P(X > 2) // Density of the lifetime X (thousands of hours). The shaded area is P(X > 2)
k 3,4,2
~ 전구의 수명 X(천 시간)의 확률밀도함수는 f(x) = 0.5e^(−0.5x) (x ≥ 0)이에요. // The lifetime X of a bulb, in thousands of hours, has density f(x) = 0.5e^(−0.5x) for x ≥ 0.
? 2천 시간보다 오래갈 확률과, 전구의 절반이 꺼지는 시간(중앙값)을 구하세요. (ln 2 ≈ 0.693) // Find the probability of lasting over 2000 hours, and the time by which half the bulbs have failed (ln 2 ≈ 0.693).
- 끝없이 이어지는 구간은 극한으로 적분한다 // Integrate to infinity with a limit
- 넓이가 0.5가 되는 곳을 찾는다 // Find where the area reaches 0.5
> P(X > 2) = ∫[2, ∞] 0.5e^(−0.5x) dx = e^(−1) ≈ 0.37
> 1 − e^(−0.5m) = 0.5 → m = 2 ln 2 ≈ 1.39 :: 약 1390시간 // About 1390 hours
^ 평균은 2천 시간인데 절반은 1390시간 전에 꺼져요. 몇몇이 아주 오래가기 때문이에요. // The mean is 2000 hours, yet half fail before 1390. A few last very long.
? 이미 2천 시간을 쓴 전구가 앞으로 2천 시간 더 갈 확률은 얼마일까요? // A bulb has already lasted 2000 hours. What is the chance of 2000 more?
> {P(X > 4)|P(X > 2)} = {e^(−2)|e^(−1)} = e^(−1) ≈ 0.37 :: 새 전구와 같다 // The same as a new bulb
? 전구 5개를 새로 달았어요. 2천 시간 뒤에 적어도 하나가 켜져 있을 확률은 얼마일까요? // Five new bulbs are installed. What is the chance that at least one is on after 2000 hours?
> 1 − (1 − 0.368)^5 ≈ 1 − 0.101 = 0.90
! 평균이 2천 시간이니 절반이 2천 시간 넘게 간다 :: 치우친 분포에서는 평균과 중앙값이 다르다. 37%만 넘는다 // The mean is 2000 hours, so half last longer :: In a skewed distribution mean and median differ: only 37% do
* 치우친 분포에서는 "평균"과 "보통"이 다르다. // In a skewed distribution the average is not the typical.
---
: 전구 상자에 평균 수명 2천 시간이라고 쓰여 있어요. 그럼 절반은 2천 시간을 넘길까요? // The box says average life 2000 hours. So do half last longer?
? 여러분의 생각은 어때요? // What do you think?
$ e^(−1) ≈ 0.37 :: 놀랍게도 37퍼센트뿐이에요! // Surprisingly, only 37 percent!
$ m = 2 ln 2 ≈ 1.39 :: 절반은 1390시간 전에 꺼져요. // Half have failed by 1390 hours.
: 왜냐하면 아주 오래가는 몇 개가 평균을 끌어올리거든요. 부자 한 명이 들어오면 방 안의 평균 재산이 뛰는 것처럼요. // A few very long-lived bulbs pull the average up, like one billionaire walking into a room.
$ {e^(−2)|e^(−1)} = e^(−1) :: 더 신기한 건 이거예요. 이미 2천 시간을 견딘 전구도 새 전구와 똑같아요. 나이를 기억하지 않죠. // Stranger still, a bulb that has survived 2000 hours is as good as new. It has no memory of its age.
: 물론 진짜 전구는 조금씩 낡아요. 모형은 갑자기 끊어지는 경우만 생각한 거예요. // Real bulbs do wear out a little. The model covers only sudden failures.
: 평균이라는 말을 들으면 한번 의심해 보세요. 보통은 그보다 짧을지도 모르니까요. // When you hear average, be a little suspicious. The typical value may be less.
`;

  W.ib5 = `
# 넘치기 전의 소금은 몇 g? // Salt in a filling tank
@ gr; -9,58,-25,205; J0,50|P-0.0132,4.16,0; p50,175; x50; y175 :: 가로는 시간(분), 세로는 소금(g) // Across: minutes. Up: grams of salt
k 1,2,4
~ 100 L짜리 통에 깨끗한 물 50 L가 있어요. 1 L에 소금 2 g이 든 물이 1분에 3 L씩 들어오고, 잘 섞인 물이 1분에 2 L씩 나가요. // A 100 L tank holds 50 L of pure water. Salt water with 2 g per litre enters at 3 L a minute, and the mixture leaves at 2 L a minute.
? 소금의 양 y(g)의 미분방정식을 세우고, 통이 가득 차는 순간의 소금의 양을 구하세요. // Set up the differential equation for the salt y (g), and find the amount when the tank is full.
- t분 뒤의 물은 50 + t L이다 // After t minutes there are 50 + t litres
- 적분인자를 곱해 왼쪽을 하나의 미분으로 만든다 // Multiply by an integrating factor to make the left side one derivative
> {dy|dt} = 6 − {2y|50 + t} → {dy|dt} + {2|50 + t}y = 6
> 적분인자 e^(2 ln(50 + t)) = (50 + t)^2 || integrating factor e^(2 ln(50 + t)) = (50 + t)^2
> (50 + t)^2 y = 2(50 + t)^3 + C, y(0) = 0 → C = −250000
> t = 50: y = 2 × 100 − {250000|10000} = 175 (g)
^ 농도는 1.75 g/L. 들어오는 물의 2 g/L보다 조금 작아 자연스러워요. // The concentration is 1.75 g/L, a little less than the incoming 2 g/L, as it should be.
? 나가는 물도 1분에 3 L라면 식은 어떻게 달라질까요? // How does the equation change if 3 L a minute also leaves?
> {dy|dt} = 6 − {3y|50} :: 물의 양이 그대로여서 변수분리로도 풀린다 // The volume is constant, so it separates too
? {dy|dx} + {y|x} = x^2 (x > 0)을 푸세요. // Solve {dy|dx} + {y|x} = x^2 for x > 0.
> 적분인자 x: (xy)′ = x^3 || integrating factor x: (xy)′ = x^3
> y = {x^3|4} + {C|x}
! 나가는 소금은 1분에 2 × 2 = 4 g이다 :: 나가는 물의 농도는 통 속의 농도 {y|50 + t} 이다 // 2 × 2 = 4 g leaves each minute :: The water leaving has the tank's concentration, {y|50 + t}
* 적분인자는 왼쪽을 곱의 미분으로 바꾸는 열쇠다. // The integrating factor turns the left side into the derivative of a product.
---
: 소금물이 들어오면서 통이 점점 차올라요. 넘치기 직전, 소금은 얼마나 있을까요? // Salt water pours in and the tank fills. How much salt is there just before it overflows?
$ 3 − 2 = 1 :: 1분에 3리터 들어오고 2리터 나가니까 물은 1리터씩 늘어요. 그러니 50분 뒤에 가득 차죠. // 3 litres in, 2 out: it gains 1 litre a minute, so it is full after 50 minutes.
$ y′ = 6 − {2y|50 + t} :: 소금은 1분에 6그램 들어오고, 통 속의 농도만큼 나가요. // 6 grams of salt come in each minute, and it leaves at the tank's concentration.
? y와 t가 뒤섞여서 양쪽으로 나눌 수가 없어요. 어떻게 할까요? // y and t are tangled and will not separate. What now?
$ (50 + t)^2 :: 마법의 열쇠, 적분인자를 곱해요. 그러면 왼쪽이 통째로 곱의 미분이 돼요. // Multiply by a magic key, the integrating factor. The whole left side becomes the derivative of a product.
$ ((50 + t)^2 y)′ = 6(50 + t)^2 :: 이제 양쪽을 적분하기만 하면 끝! // Now just integrate both sides!
$ 200 − 25 = 175 :: 가득 찼을 때 소금은 175그램이에요. // When it is full there are 175 grams.
: 풀리지 않는 자물쇠 앞에서는 알맞은 열쇠를 곱해 보세요. 그 열쇠는 언제나 y 앞의 식을 적분하면 나온답니다. // Facing a lock, multiply by the right key. It always comes from integrating what stands in front of y.
# 하늘에서 떨어지는 사람 // A skydiver's speed
@ gr; -2,25,-8,60; J0,24|E0.8187308,50,-50; Y50; p5,31.6; x5; x20; y50 :: 가로는 시간(초), 세로는 속력(m/s). 점선은 종단 속력 // Across: seconds. Up: speed (m/s). The dashed line is the terminal speed
k 2,1
~ 스카이다이버의 속력 v(m/s)는 {dv|dt} = 10 − 0.2v 를 따르고 처음에는 0이에요. 10은 중력, 0.2v는 공기의 저항이에요. // A skydiver's speed v (m/s) follows {dv|dt} = 10 − 0.2v, starting from 0. The 10 is gravity and 0.2v is air resistance.
? v를 t의 식으로 구하고, 5초 뒤의 속력을 구하세요. // Find v in terms of t, and the speed after 5 seconds.
- v′ + 0.2v = 10 꼴로 고친다 // Rewrite as v′ + 0.2v = 10
- 적분인자 e^(0.2t)을 곱한다 // Multiply by the integrating factor e^(0.2t)
> (e^(0.2t) v)′ = 10e^(0.2t)
> e^(0.2t) v = 50e^(0.2t) + C, v(0) = 0 → C = −50
> v = 50(1 − e^(−0.2t))
> v(5) = 50(1 − e^(−1)) ≈ 31.6 (m/s)
^ v′ = 10e^(−0.2t), 10 − 0.2v = 10e^(−0.2t). 같아요. // v′ = 10e^(−0.2t) and 10 − 0.2v = 10e^(−0.2t): they match.
? 아무리 오래 떨어져도 넘지 못하는 속력은 얼마일까요? // What speed is never passed, however long the fall?
> 10 − 0.2v = 0 → v = 50 (m/s) :: 시속 180 km // 180 km/h
? 낙하산을 펴면 {dv|dt} = 10 − 2v 로 바뀌어요. 속력 50 m/s에서 폈을 때 v의 식과 마지막 속력을 구하세요. // With the parachute open, {dv|dt} = 10 − 2v. If it opens at 50 m/s, find v and the final speed.
> v = 5 + Ce^(−2t), v(0) = 50 → C = 45
> v = 5 + 45e^(−2t) → 5 (m/s)
! 떨어질수록 끝없이 빨라진다 :: 저항도 함께 커져 중력과 비기는 순간 속력이 멈춘다 // The longer the fall, the faster, without end :: Resistance grows until it balances gravity
* 변화율이 0이 되는 곳이 마지막에 머무는 값이다. // Where the rate is 0 is where things settle.
---
: 4천 미터 하늘에서 뛰어내렸어요! 땅에 닿을 때까지 계속 빨라질까요? // You jump from 4000 metres! Do you keep getting faster all the way down?
? 빗방울이 그렇게 떨어진다면 총알처럼 아프겠죠? 왜 안 아플까요? // If raindrops did that, they would hit like bullets. Why do they not?
$ v′ = 10 − 0.2v :: 공기가 막기 때문이에요. 빨라질수록 더 세게 막죠. // Because the air pushes back, harder the faster you go.
$ v = 50(1 − e^(−0.2t)) :: 적분인자로 풀면 이 식이 나와요. 처음에는 쑥쑥 빨라지다가 점점 덜 빨라져요. // The integrating factor gives this. You speed up quickly at first, then less and less.
$ v(5) ≈ 31.6 :: 5초 만에 시속 100킬로미터가 넘어요! // After 5 seconds you are over 100 kilometres an hour!
$ 10 = 0.2v   →   v = 50 :: 중력과 공기가 비기면 더는 빨라지지 않아요. 초속 50미터, 시속 180킬로미터예요. // When gravity and air balance, you stop speeding up: 50 metres a second, or 180 kilometres an hour.
$ 5 + 45e^(−2t) :: 낙하산을 펴면 순식간에 초속 5미터로 줄어들어요. 살았네요! // Open the parachute and you drop quickly to 5 metres a second. Saved!
: 식을 다 풀지 않아도 마지막 속력은 알 수 있어요. 변화가 0이 되는 곳만 찾으면 되거든요. // You can find the final speed without solving: just look for where the change is 0.
# 방향만 보고 걷는 로봇 // A robot that only looks at direction
@ gr; -0.5,4.4,-0.9,5; =; J1,3.7|K; p1,0; p2.718,2.718,(e, e); x1 :: 로봇이 지나간 길 y = x ln x // The robot's path y = x ln x
k 3,4
~ 로봇이 원점에 있는 등대를 보며 걸어요. 점 (x, y)에서 움직이는 방향의 기울기가 1 + {y|x} 가 되게 해요. 점 (1, 0)에서 출발했어요. // A robot walks while watching a lighthouse at the origin. At (x, y) the slope of its path is 1 + {y|x}. It starts at (1, 0).
? 로봇이 지나가는 길의 식을 구하세요. // Find the equation of its path.
- 기울기가 {y|x} 만의 식이므로 동차형이다 // The slope depends only on {y|x}: it is homogeneous
- y = vx 로 놓는다 // Put y = vx
> {dy|dx} = v + x{dv|dx} = 1 + v
> x{dv|dx} = 1 → v = ln x + C
> y = x ln x + Cx, (1, 0) → C = 0
> y = x ln x
^ y′ = ln x + 1 = {y|x} + 1. 맞아요. // y′ = ln x + 1 = {y|x} + 1, as required.
? 로봇이 직선 y = x 와 만나는 곳은 어디일까요? // Where does it cross the line y = x?
> x ln x = x → ln x = 1 → (e, e)
? 다음 세 식은 어떤 방법으로 풀면 좋을까요? (1) y′ = xy (2) y′ + 2y = x (3) y′ = {x^2 + y^2|xy} // Which method suits each? (1) y′ = xy (2) y′ + 2y = x (3) y′ = {x^2 + y^2|xy}
> (1) 변수분리 || (1) separate the variables
> (2) 적분인자 || (2) integrating factor
> (3) 동차형 y = vx || (3) homogeneous, y = vx :: = {x|y} + {y|x}
! y = vx 이면 y′ = v 이다 :: v도 x에 따라 변한다. y′ = v + xv′ // If y = vx then y′ = v :: v changes with x too: y′ = v + xv′
* 식의 생김새를 보고 방법을 고른다. // Let the shape of the equation choose the method.
---
: 로봇이 등대를 보며 걸어요. 등대가 보이는 방향만으로 어디로 갈지 정한대요. 어떤 길이 그려질까요? // A robot decides where to go only from the direction of a lighthouse. What path does it draw?
$ y′ = 1 + {y|x} :: x분의 y는 바로 등대에서 로봇을 보는 방향이에요. // y over x is simply the direction from the lighthouse to the robot.
? x와 y가 섞여 있어 나눌 수 없는데, 무엇을 새 이름으로 부르면 좋을까요? // They will not separate. What deserves a new name?
$ v = {y|x},    y = vx :: 방향 자체를 v라고 불러요. 그러면 y는 vx가 되죠. // Call the direction itself v. Then y is v x.
$ v + xv′ = 1 + v :: 곱의 미분을 하면, 와, v가 양쪽에서 지워져요! // Use the product rule and, wow, v cancels on both sides!
$ v = ln x   →   y = x ln x :: 남은 건 아주 쉬운 식. 로봇은 이 곡선을 따라 걸었어요. // What is left is easy. The robot walked along this curve.
: 미분방정식을 만나면 세 가지를 차례로 물어보세요. 나눌 수 있나? 일차꼴인가? 방향만의 식인가? // Meeting a differential equation, ask three things. Does it separate? Is it linear? Does it depend only on direction?
: 열쇠가 셋이면 웬만한 문은 다 열린답니다. // With three keys you can open most doors.
`;

  W.ib6 = `
# 매달 이자가 붙으면? // What if interest comes monthly?
@ hist; 0:1000; 5:1349; 10:1819; 15:2454; 20:3310 :: 연 6%, 매달 복리로 맡긴 1000달러 (가로는 해) // $1000 at 6% a year, compounded monthly (across: years)
k 1,2
~ 1000달러를 연 이자율 6%로 10년 동안 맡겨요. // You deposit $1000 at 6% a year for 10 years.
? 1년에 한 번 이자가 붙을 때와 매달 붙을 때, 10년 뒤의 금액을 비교하세요. (1.06^10 ≈ 1.7908, 1.005^120 ≈ 1.8194) // Compare the amounts after 10 years with yearly and monthly compounding. (1.06^10 ≈ 1.7908, 1.005^120 ≈ 1.8194)
- 매달이면 이자율은 {6%|12} = 0.5%, 횟수는 120번 // Monthly: rate {6%|12} = 0.5%, 120 times
- 원금 × (1 + 이자율)^횟수 // Principal × (1 + rate)^times
> 해마다: 1000 × 1.06^10 ≈ 1790.85 (달러) || yearly: 1000 × 1.06^10 ≈ $1790.85
> 매달: 1000 × 1.005^120 ≈ 1819.40 (달러) || monthly: 1000 × 1.005^120 ≈ $1819.40
> 매달 붙으면 28.55달러 더 많다 || monthly gives $28.55 more
^ 매달 복리의 1년 실효 이자율은 1.005^12 − 1 ≈ 6.17% // The effective yearly rate for monthly compounding is 1.005^12 − 1 ≈ 6.17%
? 물가가 해마다 2%씩 오르면, 연 6%의 실질 이자율은 약 얼마일까요? // If prices rise 2% a year, what is the real rate for 6% a year?
> {1.06|1.02} − 1 ≈ 3.9% :: 그냥 빼면 4%지만 조금 작다 // Simple subtraction gives 4%; the truth is a little less
? 2배가 되는 데 매달 복리로 몇 달이 걸릴까요? (ln 2 ≈ 0.6931, ln 1.005 ≈ 0.004988) // How many months does it take to double with monthly compounding? (ln 2 ≈ 0.6931, ln 1.005 ≈ 0.004988)
> 1.005^n = 2 → n ≈ 139 :: 약 11년 7개월 // About 11 years 7 months
! 매달 6%씩 붙는다 :: 6%는 1년의 이자율이다. 한 달에는 0.5%씩 // It earns 6% each month :: 6% is per year: 0.5% a month
* 이자율과 횟수의 단위를 맞춘다. // Match the rate and the number of periods.
---
: 1000달러를 은행에 넣고 10년 동안 잊어버렸어요. 얼마가 되어 있을까요? // You put 1000 dollars in the bank and forget it for 10 years. How much is there?
$ 1000 × 1.06^10 ≈ 1790.85 :: 해마다 6퍼센트씩 붙으면 거의 1791달러. // At 6 percent each year, nearly 1791 dollars.
? 이자를 열두 번으로 나눠서 매달 준다면 손해일까요, 이익일까요? // What if the interest is paid in twelve parts, monthly? Better or worse?
$ 1000 × 1.005^120 ≈ 1819.40 :: 이익이에요! 이번 달 이자에도 다음 달부터 이자가 붙거든요. // Better! This month's interest starts earning its own interest next month.
: 이것이 복리, 이자의 이자예요. 눈덩이가 구를수록 커지는 것과 같죠. // That is compound interest: interest on interest, like a rolling snowball.
$ 1.005^12 − 1 ≈ 6.17% :: 그래서 은행을 비교할 때는 1년에 실제로 얼마가 붙는지, 실효 이자율을 봐야 해요. // So to compare banks, look at what you truly get in a year: the effective rate.
$ {1.06|1.02} ≈ 1.039 :: 하지만 물가도 오르죠. 진짜로 더 살 수 있게 된 건 3.9퍼센트예요. // But prices rise too. What you can really buy grows by only 3.9 percent.
: 가장 큰 비밀은 시간이에요. 20년이면 3310달러, 일찍 시작한 사람이 이깁니다! // The biggest secret is time. In 20 years it is 3310 dollars. Those who start early win!
# 매달 200달러씩 모으기 // Saving $200 every month
@ hist; 5:13954; 10:32776; 15:58164; 20:92408 :: 매달 200달러씩, 연 6%일 때 모인 돈(달러) // Dollars saved with $200 a month at 6% a year
k 3,1
~ 매달 말에 200달러씩 저금해요. 이자율은 연 6%, 매달 복리예요. // You save $200 at the end of every month at 6% a year, compounded monthly.
? 10년 뒤 모인 돈은 얼마이고, 그 가운데 이자는 얼마일까요? (1.005^120 ≈ 1.8194) // How much is there after 10 years, and how much of it is interest? (1.005^120 ≈ 1.8194)
- 마지막 200에는 이자가 없고 처음 200에는 119달의 이자가 붙는다 // The last $200 earns nothing; the first earns for 119 months
- 등비수열의 합으로 더한다 // Add them as a geometric series
> 200 × {1.005^120 − 1|0.005}
> = 200 × 163.88 ≈ 32776 (달러) || = 200 × 163.88 ≈ $32 776
> 넣은 돈 24000, 이자 약 8776 || paid in 24 000, interest about 8776
^ 이자가 없다면 24000. 그보다 많아야 맞아요. // Without interest it would be 24 000, so more is right.
? 10년 뒤에 50000달러를 모으려면 매달 얼마씩 넣어야 할까요? // How much a month would give $50 000 after 10 years?
> {50000|163.88} ≈ 305.1 (달러) || {50000|163.88} ≈ $305.10
? 10년만 넣고 멈춘 뒤 10년을 더 맡겨 두는 경우와, 10년 늦게 시작해 10년 동안 넣는 경우를 비교하세요. // Compare saving for 10 years then leaving it for 10 more, with starting 10 years later and saving for 10 years.
> 일찍: 32776 × 1.8194 ≈ 59633 || early: 32 776 × 1.8194 ≈ 59 633
> 늦게: 32776 || late: 32 776 :: 넣은 돈은 똑같이 24000이다 // Both paid in the same 24 000
! 24000 × 1.8194 :: 돈마다 맡긴 기간이 다르다. 하나씩 이자를 붙여 더해야 한다 // 24 000 × 1.8194 :: Each payment is there for a different time. Add them one by one
* 연금은 등비수열의 합이다. // An annuity is the sum of a geometric series.
---
: 매달 200달러씩 모으면 10년 뒤에 얼마가 될까요? 그냥 곱하면 24000달러죠. // Save 200 dollars a month for 10 years. Simple multiplication gives 24 thousand.
? 첫 달에 넣은 200달러와 마지막 달에 넣은 200달러는 똑같이 불어날까요? // Do the first 200 and the last 200 grow the same?
: 아니에요. 첫 돈은 119달 동안 일했고, 마지막 돈은 방금 들어왔어요. // No. The first has worked for 119 months; the last has only just arrived.
$ 200 + 200 × 1.005 + 200 × 1.005^2 + … :: 뒤에서부터 적어 보면 1.005씩 곱해지는 등비수열이에요. // Written from the back, it is a geometric series with ratio 1.005.
$ 200 × {1.005^120 − 1|0.005} ≈ 32776 :: 합의 공식으로 한 번에! 이자만 거의 8800달러예요. // The sum formula does it in one step. Nearly 8800 dollars is interest!
$ 59633   vs   32776 :: 일찍 시작한 사람과 10년 늦은 사람. 넣은 돈은 같은데 거의 두 배 차이가 나요. // The early starter against one ten years late. The same money put in, yet nearly double.
: 돈보다 시간이 더 열심히 일한 거예요. // Time worked harder than the money did.
: 용돈이 적어도 괜찮아요. 가장 큰 재산은 여러분의 나이랍니다. // Never mind if your allowance is small. Your greatest asset is your age.
# 자동차를 할부로 사면 // Buying a car on a loan
@ hist; 0:20000; 1:16000; 2:12800; 3:10240; 4:8192; 5:6554 :: 해마다 20%씩 떨어지는 자동차의 값(달러) // The car's value in dollars, falling 20% a year
k 4,2
~ 20000달러짜리 자동차를 연 6%(매달 복리)로 빌려 60달 동안 똑같이 나누어 갚아요. // You borrow $20 000 for a car at 6% a year, compounded monthly, and repay it in 60 equal monthly payments.
? 매달 얼마씩 갚아야 하고, 이자는 모두 얼마일까요? (1.005^(−60) ≈ 0.7414) // What is the monthly payment, and how much interest is paid in all? (1.005^(−60) ≈ 0.7414)
- 갚을 돈을 모두 지금의 값으로 바꾸면 빌린 돈과 같다 // All payments, valued today, equal the loan
- 그 식을 한 달 갚을 돈 P로 푼다 // Solve for the payment P
> 20000 = P × {1 − 0.7414|0.005} = P × 51.73
> P ≈ 386.66 (달러) || P ≈ $386.66
> 60 × 386.66 ≈ 23199 → 이자 약 3199 || 60 × 386.66 ≈ 23 199 → interest about 3199
^ 첫 달의 이자는 20000 × 0.005 = 100. 386.66 가운데 286.66만 빚을 줄여요. // In the first month the interest is 20 000 × 0.005 = 100, so only 286.66 reduces the debt.
? 자동차의 값은 해마다 20%씩 떨어져요. 3년 뒤의 값은 얼마일까요? // The car loses 20% of its value each year. What is it worth after 3 years?
> 20000 × 0.8^3 = 10240 (달러) || 20 000 × 0.8^3 = $10 240
? 3년 뒤 차를 팔아 남은 빚(24달치)을 갚으면 얼마가 남을까요? (1.005^(−24) ≈ 0.8872) // After 3 years you sell the car and pay off the remaining 24 months. What is left? (1.005^(−24) ≈ 0.8872)
> 남은 빚 386.66 × {1 − 0.8872|0.005} ≈ 8723 || remaining debt 386.66 × {1 − 0.8872|0.005} ≈ 8723
> 10240 − 8723 ≈ 1517 (달러) || 10 240 − 8723 ≈ $1517
! 남은 빚은 386.66 × 24 ≈ 9280 이다 :: 앞으로 낼 이자까지 더한 값이다. 지금 갚으면 그 이자는 내지 않는다 // The debt left is 386.66 × 24 ≈ 9280 :: That includes future interest, which you avoid by paying now
* 빌린 돈 = 앞으로 갚을 돈의 지금 값. // Loan = today's value of all future payments.
---
: 자동차를 샀는데 돈이 모자라서 빌렸어요. 한 달에 얼마씩 갚으면 될까요? // You borrow money for a car. How much a month will it cost?
$ {20000|60} ≈ 333 :: 이자가 없다면 333달러. 하지만 은행은 공짜로 빌려주지 않아요. // With no interest, 333 dollars. But banks do not lend for free.
? 5년 뒤에 갚는 386달러와 지금 갚는 386달러, 가치가 같을까요? // Is 386 dollars in five years worth the same as 386 today?
$ {P|1.005^60} :: 아니죠. 먼 훗날의 돈은 지금 값으로 줄여서 봐야 해요. 이걸 현재가치라고 해요. // No. Money far in the future must be shrunk to today's value: the present value.
$ P ≈ 386.66 :: 60번의 현재가치를 더해 20000과 같게 놓으면 한 달에 387달러쯤이에요. // Set the 60 present values equal to 20 thousand and the payment is about 387 dollars.
$ 100 + 286.66 :: 첫 달에는 100달러가 이자로 사라져요. 시간이 갈수록 이자는 줄고 빚이 빨리 줄어들죠. // In the first month 100 goes to interest. Later, less interest and faster progress.
$ 20000 → 10240 :: 그동안 자동차의 값은 3년 만에 절반이 돼요. 빚보다 차가 빨리 늙는 셈이에요. // Meanwhile the car loses half its value in 3 years.
: 그래서 빌리기 전에 꼭 물어보세요. 한 달에 얼마냐가 아니라, 모두 합쳐서 얼마냐고요. // So before borrowing, ask not how much a month, but how much in total.
`;

  W.ib7 = `
# 어느 병원이 더 가까울까? // Which hospital is nearer?
@ gr; -0.8,9,-0.8,6; =; p1,1,A; p7,3,B; J2.7,4.9|P-3,14; p3,4,P :: A와 B에서 같은 거리에 있는 점들은 수직이등분선 위에 있다 // Points equally far from A and B lie on the perpendicular bisector
k 1,2
~ 도시에 병원 A(1, 1)과 B(7, 3)이 있어요. 구급차는 더 가까운 병원으로 가야 해요. 1칸은 1 km예요. // A city has hospitals at A(1, 1) and B(7, 3). An ambulance must go to the nearer one. 1 unit is 1 km.
? 두 병원이 맡을 구역의 경계선의 식을 구하세요. // Find the equation of the boundary between the two hospitals' areas.
- 경계는 AB의 수직이등분선이다 // The boundary is the perpendicular bisector of AB
- 중점과 기울기를 구한다 // Find the midpoint and slope
> 중점 (4, 2) || midpoint (4, 2)
> AB의 기울기 {2|6} = {1|3} → 수직인 기울기 −3 || slope of AB {2|6} = {1|3} → perpendicular slope −3
> y − 2 = −3(x − 4) → y = −3x + 14
^ 경계 위의 (4, 2)에서 두 병원까지 모두 √(10) km // From (4, 2) both hospitals are √(10) km away
? P(3, 4)에서 사고가 났어요. 어느 병원으로 가야 할까요? // There is an accident at P(3, 4). Which hospital?
> PA^2 = 4 + 9 = 13, PB^2 = 16 + 1 = 17
> A :: 제곱끼리만 비교해도 된다 // Comparing squares is enough
? C(3, 7)에 새 병원이 생겼어요. A와 C의 경계선의 식을 구하고, P(3, 4)는 이제 어느 병원의 구역인지 구하세요. // A new hospital opens at C(3, 7). Find the boundary between A and C, and decide which area P(3, 4) is in now.
> 중점 (2, 4), 기울기 3 → 수직 −{1|3}: y = −{1|3}(x − 2) + 4 || midpoint (2, 4), slope 3 → perpendicular −{1|3}: y = −{1|3}(x − 2) + 4
> PC^2 = 9 < 13 → C
! 경계선은 A와 B를 잇는 선이다 :: 그 선을 직각으로 둘로 나누는 선이다 // The boundary is the line joining A and B :: It is the line that cuts AB in half at a right angle
* 똑같이 먼 점들이 모이면 경계가 된다. // Points equally far from both make the border.
---
: 삐뽀삐뽀! 구급차는 어느 병원으로 가야 할까요? 1분이라도 가까운 곳으로 가야 해요. // Sirens! Which hospital should the ambulance head to? Every minute counts.
? 두 병원까지의 거리가 똑같은 곳은 어디일까요? // Where are you equally far from both?
: 두 병원의 한가운데가 그렇죠. 그런데 거기서 옆으로 직각으로 걸어가도 계속 똑같이 멀어요. // Halfway between, of course. But walk off at a right angle and you stay equally far.
$ (4, 2),    m = −3 :: 그래서 경계는 중점을 지나고 AB에 수직인 선이에요. // So the border passes through the midpoint, perpendicular to AB.
$ y = −3x + 14 :: 이 선의 왼쪽은 A의 땅, 오른쪽은 B의 땅이에요. // Left of it is A's land, right of it is B's.
$ PA^2 = 13,    PB^2 = 17 :: 사고가 난 곳은 13이 더 작으니 A 병원! // For the accident, 13 is smaller, so hospital A!
: 병원이 많아지면 이런 경계선들이 모여 벌집 같은 지도가 돼요. 이것이 보로노이 다이어그램이에요. // With many hospitals these borders form a map like a honeycomb: a Voronoi diagram.
: 기린의 무늬도, 마른 땅의 갈라진 금도 이 모양과 꼭 닮았답니다. // A giraffe's patches and cracks in dry mud look just like it.
# 가장 멀리 떨어진 곳 찾기 // Finding the spot farthest from everyone
@ gr; -2.6,11,-2.6,9; =; p0,0,A; p8,0,B; p4,8,C; O4,3,5,5; p4,3,V :: 세 마을에서 똑같이 5 km 떨어진 V // V is exactly 5 km from all three towns
k 3,2
~ 세 마을 A(0, 0), B(8, 0), C(4, 8) 사이에 쓰레기 처리장을 지어요. 세 마을에서 되도록 멀리 떨어져야 해요. 1칸은 1 km예요. // A waste plant is to be built among the towns A(0, 0), B(8, 0) and C(4, 8), as far as possible from all of them. 1 unit is 1 km.
? 처리장을 지을 곳과, 마을까지의 거리를 구하세요. // Where should it go, and how far is it from the towns?
- 답은 경계선 셋이 만나는 꼭짓점이다 // The answer is the vertex where the borders meet
- 두 수직이등분선의 교점을 구한다 // Intersect two perpendicular bisectors
> AB의 경계: x = 4 || border of A and B: x = 4
> (4, k)에서 A와 C까지 같다: 16 + k^2 = (8 − k)^2 || equal distance from (4, k) to A and C: 16 + k^2 = (8 − k)^2
> 16 = 64 − 16k → k = 3
> V(4, 3), 거리 5 km || V(4, 3), distance 5 km
^ VA = √(16 + 9) = 5, VB = 5, VC = 8 − 3 = 5
? 이 문제에서는 왜 세 마을에서 똑같이 먼 점이 답일까요? // Why is the point equally far from all three the answer here?
> V에서 움직이면 어느 한 마을에 가까워진다 || move away from V in any direction inside the triangle and you get closer to some town
? 마을 D(4, −4)가 새로 생기면 (4, 3)은 여전히 괜찮을까요? // If a town D(4, −4) appears, is (4, 3) still fine?
> D까지의 거리 7 > 5 → 괜찮다 || distance to D is 7 > 5 → still fine :: 가장 가까운 마을까지의 거리는 그대로 5 // The nearest town is still 5 away
! 삼각형의 무게중심 (4, {8|3})이 답이다 :: 무게중심에서 세 마을까지의 거리는 서로 다르다. 외심이어야 한다 // The centroid (4, {8|3}) is the answer :: Its distances differ. It must be the circumcentre
* 가장 큰 빈 원의 중심은 보로노이 꼭짓점에 있다. // The largest empty circle is centred at a Voronoi vertex.
---
: 아무도 자기 동네 옆에 쓰레기 처리장이 생기길 바라지 않아요. 가장 공평한 자리는 어디일까요? // Nobody wants a waste plant next door. Where is the fairest place?
? 한 마을에서 멀어지면 다른 마을에 가까워져요. 언제 멈추면 될까요? // Moving away from one town brings you nearer another. When do you stop?
: 세 마을에서 똑같이 멀어졌을 때예요! 더 움직이면 누군가에게 가까워지니까요. // When you are equally far from all three! Any further step helps one and hurts another.
$ x = 4 :: A와 B에서 똑같이 먼 곳은 이 세로선 위. // Equally far from A and B: this vertical line.
$ 16 + k^2 = (8 − k)^2 :: 그중에서 C까지도 같은 곳을 찾아요. k 제곱은 양쪽에서 사라져요. // On it, find where C is just as far. The k squared cancels.
$ V(4, 3),   r = 5 :: 답은 4, 3. 세 마을에서 모두 5킬로미터예요. // The answer is 4, 3: 5 kilometres from every town.
: V를 중심으로 반지름 5인 원을 그리면 세 마을을 지나고 안은 텅 비어 있어요. 가장 큰 빈 원이죠. // Draw a circle of radius 5 around V: it passes through all three towns and is empty inside. The largest empty circle.
: 새 가게를 열 자리를 찾을 때도 이 방법을 써요. 경쟁자가 가장 먼 곳이니까요! // Businesses use it to place a new store: the spot farthest from every competitor!
# 연못의 넓이 재기 // Measuring a pond
@ gr; -2,23,-2.5,19; p0,0; p5,12; p10,16; p15,14; p20,0; G0,0,5,12; G5,12,10,16; G10,16,15,14; G15,14,20,0; x5; x10; x15; x20; y16 :: 5 m마다 잰 연못의 폭 0, 12, 16, 14, 0 (m) // Widths of the pond every 5 m: 0, 12, 16, 14, 0 (m)
k 4
~ 모양이 울퉁불퉁한 연못의 폭을 5 m마다 재었더니 0, 12, 16, 14, 0 m였어요. // The width of an irregular pond, measured every 5 m, is 0, 12, 16, 14 and 0 m.
? 사다리꼴 공식으로 연못의 넓이를 어림하세요. // Estimate the pond's area with the trapezoidal rule.
- 5 m 폭의 사다리꼴로 나눈다 // Cut it into trapezoids 5 m wide
- 양 끝은 반만, 가운데는 모두 더한다 // Count the ends half, the middle ones fully
> {5|2}(0 + 2(12 + 16 + 14) + 0)
> = {5|2} × 84 = 210 (m^2)
^ 폭이 가장 넓은 16 m로 20 m를 채우면 320. 그보다 작아야 맞아요. // A 20 m by 16 m rectangle is 320, so less is right.
? 연못의 깊이가 평균 1.5 m라면 물은 몇 m^3 일까요? // If the pond is 1.5 m deep on average, how much water is there?
> 210 × 1.5 = 315 (m^3)
? y = x^2 과 x축 사이의 넓이를 0부터 4까지 사다리꼴 4개로 어림하고, 참값보다 큰지 작은지와 백분율 오차를 구하세요. // Estimate the area under y = x^2 from 0 to 4 with 4 trapezoids. Is it too big or too small, and what is the percentage error?
> {1|2}(0 + 2(1 + 4 + 9) + 16) = 22
> 참값 {64|3} ≈ 21.33 → 크다 || true value {64|3} ≈ 21.33 → too big :: 아래로 볼록하면 사다리꼴이 곡선 위로 나온다 // For a curve bending up, the trapezoids stick out above
> {0.667|21.33} ≈ 3.1%
! 5 × (0 + 12 + 16 + 14 + 0)의 두 배를 한다 :: 가운데 값은 이웃한 두 사다리꼴에 한 번씩, 반씩 두 번 쓰인다 // Double 5 × (0 + 12 + 16 + 14 + 0) :: Each middle width is used as a half twice
* 잰 값만 있으면 식이 없어도 넓이를 안다. // With measurements alone, you can find an area without any formula.
---
: 공원의 연못은 동그라미도 네모도 아니에요. 넓이를 어떻게 알까요? // The park pond is neither a circle nor a square. How do we find its area?
: 줄자로 5미터마다 폭을 재요. 0, 12, 16, 14, 0. 이걸로 충분해요! // Measure the width every 5 metres: 0, 12, 16, 14, 0. That is enough!
? 점들을 이으면 어떤 도형이 보이나요? // Join the points. Which shapes do you see?
$ {0 + 12|2} × 5 = 30 :: 양 끝은 삼각형, 가운데는 사다리꼴. 하나씩 넓이를 구해 더해요. // Triangles at the ends and trapezoids between. Add them up.
$ {5|2}(0 + 2 × 42 + 0) = 210 :: 가운데 폭들은 왼쪽 도형과 오른쪽 도형에 한 번씩, 두 번 쓰여요. 그래서 2를 곱하죠. // Each middle width serves the shape on its left and on its right, so it counts twice.
$ 22   vs   21.33 :: 곡선이 휘면 조금 틀려요. 아래로 볼록한 곡선에서는 늘 조금 크게 나와요. // Curves make it slightly wrong. If the curve bends upwards, the answer is always a bit too big.
: 더 정확하게 하고 싶다면? 5미터 대신 1미터마다 재면 돼요. // Want better? Measure every metre instead of every five.
: 땅을 사고팔 때도, 강물의 양을 잴 때도 이렇게 해요. 식이 없는 진짜 세상의 적분이에요. // Land surveyors and river engineers do this. It is integration for the real world, where there are no formulas.
`;

  W.ib8 = `
# 이 주사위는 공정할까? // Is this die fair?
@ hist; 1:15; 2:22; 3:18; 4:25; 5:14; 6:26; =20 :: 주사위를 120번 던진 결과. 점선은 공정할 때의 기대도수 20 // Results of 120 rolls. The dashed line is the expected count, 20, for a fair die
k 1,2
~ 주사위를 120번 던졌더니 1부터 6까지 15, 22, 18, 25, 14, 26번 나왔어요. 6이 너무 많은 것 같아요. // A die rolled 120 times shows 1 to 6 with counts 15, 22, 18, 25, 14 and 26. There seem to be too many sixes.
? 주사위가 공정한지 유의수준 5%로 검정하세요. (자유도 5의 기각값 11.07) // Test whether the die is fair at the 5% level (critical value 11.07 for 5 degrees of freedom).
- 공정하면 기대도수는 모두 120 ÷ 6 // If fair, each expected count is 120 ÷ 6
- (실제 − 기대)^2 ÷ 기대 를 모두 더한다 // Add up (observed − expected)^2 ÷ expected
> 기대도수 20 || expected 20
> {25 + 4 + 4 + 25 + 36 + 36|20} = {130|20} = 6.5
> 자유도 6 − 1 = 5 || df = 6 − 1 = 5
> 6.5 < 11.07 → 공정하지 않다고 할 수 없다 || 6.5 < 11.07 → no evidence that it is unfair
^ 차이의 합: −5 + 2 − 2 + 5 − 6 + 6 = 0. 늘 0이 돼야 해요. // The gaps −5 + 2 − 2 + 5 − 6 + 6 add to 0, as they always must.
? 같은 비율로 1200번을 던졌다면(150, 220, …) 결론은 어떻게 될까요? // What if 1200 rolls gave the same proportions (150, 220, …)?
> χ^2 = 65 > 11.07 → 공정하지 않다 || χ^2 = 65 > 11.07 → not fair :: 자료가 많으면 작은 치우침도 보인다 // More data reveals smaller biases
? 60번 가운데 6이 몇 번 이상 나오면 의심스러울까요? 6과 나머지, 두 칸으로 나누어 χ^2 > 3.84 가 되는 가장 작은 수를 구하세요. // In 60 rolls, how many sixes are suspicious? Using two cells, six or not, find the smallest count above 10 with χ^2 > 3.84.
> 기대도수 10과 50: {d^2|10} + {d^2|50} = 0.12d^2 > 3.84 || expected 10 and 50: {d^2|10} + {d^2|50} = 0.12d^2 > 3.84
> d > 5.66 → 16번 || d > 5.66 → 16
! 공정하다고 증명되었다 :: 증거가 모자란 것이다. 더 많이 던져 보아야 한다 // This proves the die is fair :: It only means the evidence is weak. Roll more
* 기대한 모습에서 얼마나 벗어났는지를 한 수로 잰다. // One number measures how far reality strays from expectation.
---
: 보드게임에서 친구가 자꾸 6만 나와요. 혹시 이상한 주사위 아닐까요? // Your friend keeps rolling sixes. Is there something odd about the die?
$ 15, 22, 18, 25, 14, 26 :: 120번 던져 보니 정말 6이 26번으로 가장 많아요. // In 120 rolls, six really is the most common, with 26.
? 공정한 주사위라면 정확히 20번씩 나와야 할까요? // Would a fair die give exactly 20 of each?
: 아니에요. 공정해도 조금씩은 흔들려요. 문제는 이만큼 흔들려도 되느냐죠. // No. Even a fair die wobbles. The question is whether this much is normal.
$ {(26 − 20)^2|20} = 1.8 :: 칸마다 벗어난 만큼을 제곱해서 기대로 나눠요. 6의 놀라움은 1.8점. // Square each gap and divide by the expected count. Six scores 1.8 surprise points.
$ 6.5   <   11.07 :: 모두 더하면 6.5점. 공정한 주사위도 스무 번 중 한 번은 11점을 넘으니, 이 정도는 흔한 일이에요. // The total is 6.5. A fair die passes 11 once in twenty, so this is quite ordinary.
: 친구를 의심한 걸 사과해야겠네요. 하지만 증명된 건 아니에요. 천 번을 던지면 또 모르죠! // You owe your friend an apology. But it is not proof. After a thousand rolls, who knows!
: 사람의 눈은 우연 속에서도 무늬를 찾아요. 그래서 이런 검정이 필요하답니다. // Our eyes find patterns even in pure chance. That is why we need tests.
# 사탕 봉지의 약속 // The promise on the candy bag
@ tb; ,빨강//red,노랑//yellow,초록//green,파랑//blue/약속 %//claim %,30,20,20,30/실제//actual,75,30,45,50 :: 사탕 200개의 색 // The colours of 200 candies
k 1,2
~ 사탕 공장은 빨강 30%, 노랑 20%, 초록 20%, 파랑 30%로 넣는다고 해요. 200개를 세어 보니 75, 30, 45, 50개였어요. // A maker claims 30% red, 20% yellow, 20% green and 30% blue. Of 200 candies, the counts are 75, 30, 45 and 50.
? 공장의 말이 맞는지 유의수준 5%로 검정하세요. (자유도 3의 기각값 7.81) // Test the claim at the 5% level (critical value 7.81 for 3 degrees of freedom).
- 기대도수는 200 × 비율이다 // Expected count is 200 × proportion
- 칸마다 다른 기대도수로 나눈다 // Divide each by its own expected count
> 기대도수 60, 40, 40, 60 || expected 60, 40, 40, 60
> {225|60} + {100|40} + {25|40} + {100|60} = 3.75 + 2.5 + 0.625 + 1.667
> ≈ 8.54 > 7.81 → 공장의 말과 다르다 || ≈ 8.54 > 7.81 → the claim is rejected
^ p-값은 약 0.036, 0.05보다 작아요. // The p-value is about 0.036, below 0.05.
? 어느 색이 가장 크게 어긋났을까요? // Which colour is furthest from the claim?
> 빨강: 이바지한 값 3.75, 15개 더 많다 || red: it contributes 3.75, with 15 too many
? 사탕 20개만 세었다면 왜 이 검정을 쓰기 어려울까요? // Why would 20 candies be too few for this test?
> 기대도수 6, 4, 4, 6 → 5보다 작은 칸이 있다 || expected 6, 4, 4, 6 → some are below 5 :: 칸을 합치거나 더 많이 센다 // Combine cells or count more
! 기대도수는 모두 200 ÷ 4 = 50 이다 :: 색마다 약속한 비율이 다르다 // Every expected count is 200 ÷ 4 = 50 :: The claimed proportions differ by colour
* 기대도수는 귀무가설이 정해 준다. // The null hypothesis decides the expected counts.
---
: 좋아하는 색 사탕이 유난히 적은 것 같은 날, 있죠? 공장이 약속을 지키는지 세어 봅시다. // Ever feel your favourite colour is missing? Let's count and check the maker's promise.
$ 200 × 0.3 = 60,    200 × 0.2 = 40 :: 약속대로라면 빨강 60, 노랑 40, 초록 40, 파랑 60개여야 해요. // By the promise there should be 60 red, 40 yellow, 40 green and 60 blue.
$ 75,   30,   45,   50 :: 실제로는 빨강이 많고 노랑이 적네요. // In fact there is too much red and too little yellow.
? 빨강은 15개, 노랑은 10개 어긋났어요. 어느 쪽이 더 놀라울까요? // Red is off by 15 and yellow by 10. Which is more surprising?
$ {225|60} = 3.75,    {100|40} = 2.5 :: 기대도수로 나눠서 비교해요. 큰 칸에서는 조금 어긋나는 게 흔하니까요. // Divide by the expected count, since big cells naturally wobble more. Red wins.
$ 8.54 > 7.81 :: 모두 더하면 8.54. 기준을 살짝 넘었어요. 약속과 다르다고 할 근거가 있네요. // The total is 8.54, just over the line. There is evidence against the promise.
: 하지만 살짝 넘었을 뿐이니, 다른 봉지로도 확인해 보면 더 좋겠죠. 맛있는 연구예요! // But only just, so check another bag. What delicious research!
: 기억하세요. 칸마다 기대도수가 다를 수 있다는 것! // Remember: the expected counts may differ from cell to cell.
# 심사위원의 눈은 얼마나 비슷할까? // Do the judges agree?
@ tb; 선수//skater,A,B,C,D,E,F/1,1,2,3,4,5,6/2,2,1,3,5,4,6 :: 두 심사위원이 매긴 순위 // The rankings of two judges
k 4,3
~ 피겨스케이팅 심사위원 두 명이 여섯 선수의 순위를 매겼어요. 표의 순위를 보세요. // Two figure skating judges ranked six skaters as in the table.
? 두 심사위원의 순위가 얼마나 비슷한지 스피어만 순위상관계수로 구하세요. // Find Spearman's rank correlation to see how closely they agree.
- 선수마다 순위의 차 d를 구한다 // Find the difference in rank, d, for each skater
- r_s = 1 − {6Σd^2|n(n^2 − 1)} // r_s = 1 − {6Σd^2|n(n^2 − 1)}
> d: −1, 1, 0, −1, 1, 0 → Σd^2 = 4
> r_s = 1 − {24|6 × 35} = 1 − 0.114 ≈ 0.886
> 거의 비슷하게 보았다 || they agree strongly
^ 순위가 똑같으면 Σd^2 = 0, r_s = 1 이에요. // Identical rankings give Σd^2 = 0 and r_s = 1.
? 점수가 90, 85, 85, 70인 네 선수의 순위는 어떻게 매길까요? // How do you rank scores of 90, 85, 85 and 70?
> 1, 2.5, 2.5, 4 :: 같은 점수는 차지할 순위 2와 3의 평균 // Ties share the average of ranks 2 and 3
? (1, 1), (2, 4), (3, 9), (4, 16), (5, 100)의 r_s 는 얼마일까요? 피어슨 r은 1일까요? // What is r_s for (1, 1), (2, 4), (3, 9), (4, 16), (5, 100)? Is Pearson's r equal to 1?
> 늘 함께 커진다 → r_s = 1 || always increasing together → r_s = 1
> 직선이 아니므로 r < 1 || not a straight line, so r < 1 :: r ≈ 0.80
! 순위상관은 점수의 차이로 계산한다 :: 먼저 순위로 바꾸고 순위의 차를 쓴다 // Use the differences in scores :: Convert to ranks first, then use differences in rank
* 스피어만은 "함께 커지는가"만 보고 얼마나인지는 보지 않는다. // Spearman asks only whether they rise together, not by how much.
---
: 피겨스케이팅에서 두 심사위원이 같은 연기를 보고 순위를 매겨요. 얼마나 생각이 비슷할까요? // Two judges watch the same skating and rank it. How alike do they think?
? 점수가 아니라 순위만 알 때, 비슷한 정도를 어떻게 숫자로 만들까요? // With only ranks and no scores, how do we measure agreement?
$ d = −1, 1, 0, −1, 1, 0 :: 선수마다 두 순위의 차이를 적어요. 많아야 한 칸 차이네요. // Write the difference for each skater. Never more than one place.
$ Σd^2 = 4 :: 제곱해서 더하면 4. 완전히 반대로 매겼다면 70이 돼요. // Squares add to 4. If they had been completely opposite it would be 70.
$ 1 − {24|210} ≈ 0.886 :: 공식에 넣으면 0.886. 1에 가까우니 눈이 아주 비슷해요. // The formula gives 0.886, close to 1. Very similar eyes.
$ 70:   1 − {420|210} = −1 :: 완전히 반대라면 마이너스 1이 되고요. 공식이 잘 만들어졌죠? // Complete opposites give minus 1. A neat formula, isn't it?
: 순위의 좋은 점은 하나가 엄청나게 튀어도 끄떡없다는 거예요. 100점이든 1000점이든 1등은 1등이니까요. // Ranks do not care about wild values. Whether 100 or 1000 points, first is first.
: 그래서 영화의 인기 순위나 맛집 순위를 비교할 때 딱 좋답니다. // So they are perfect for comparing movie charts or favourite restaurants.
`;

  W.ib9 = `
# 메시지는 언제 올까? // When will the messages come?
@ hist; 0:0.05; 1:0.149; 2:0.224; 3:0.224; 4:0.168; 5:0.101; 6:0.05; 7:0.022 :: 1시간에 오는 메시지의 수 X ~ Po(3) // Messages in an hour, X ~ Po(3)
k 1,2
~ 내 휴대폰에는 메시지가 1시간에 평균 3개씩, 아무 때나 와요. 1시간에 오는 수 X는 푸아송분포 Po(3)를 따라요. // Messages reach your phone at random, 3 an hour on average. The number in an hour, X, follows Po(3).
? 1시간 동안 메시지가 하나도 안 올 확률과, 정확히 2개가 올 확률을 구하세요. (e^(−3) ≈ 0.0498) // Find the probability of no messages in an hour, and of exactly 2 (e^(−3) ≈ 0.0498).
- P(X = k) = {m^k e^(−m)|k!} 를 쓴다 // Use P(X = k) = {m^k e^(−m)|k!}
- m = 3, 0! = 1 // m = 3 and 0! = 1
> P(X = 0) = e^(−3) ≈ 0.050
> P(X = 2) = {9|2}e^(−3) ≈ 0.224
^ P(X = 3) = {27|6}e^(−3) = {9|2}e^(−3). 2개와 3개의 확률이 같아요. // P(X = 3) = {27|6}e^(−3) = {9|2}e^(−3): 2 and 3 are equally likely.
? 2시간짜리 영화를 보는 동안 메시지가 많아야 1개 올 확률은 얼마일까요? (e^(−6) ≈ 0.00248) // What is the chance of at most 1 message during a 2 hour movie? (e^(−6) ≈ 0.00248)
> 평균 6: P(X ≤ 1) = 7e^(−6) ≈ 0.017 || mean 6: P(X ≤ 1) = 7e^(−6) ≈ 0.017
? 내 메시지는 1시간에 평균 3개, 동생은 2개예요(독립). 둘이 합쳐 1시간에 하나도 안 올 확률과, 적어도 하나 올 확률은 얼마일까요? (e^(−5) ≈ 0.0067) // You get 3 an hour and your sibling 2, independently. What are the chances that together you get none in an hour, and at least one? (e^(−5) ≈ 0.0067)
> 합은 Po(5): P(0) = e^(−5) ≈ 0.0067 || the total is Po(5): P(0) = e^(−5) ≈ 0.0067
> 1 − 0.0067 ≈ 0.993
! 2시간이면 Po(3)를 두 번 곱하면 된다 :: 시간이 2배이면 평균을 2배로 해 Po(6)를 쓴다 // For 2 hours, double the Po(3) probability :: Double the mean instead: use Po(6)
* 시간이 늘면 평균이 그만큼 늘어난다. // Lengthen the time and the mean grows with it.
---
: 시험공부를 하는데 메시지가 자꾸 와요. 1시간 동안 조용할 확률은 얼마일까요? // You are studying and messages keep coming. What is the chance of a quiet hour?
? 평균 3개면, 매시간 꼭 3개씩 올까요? // If the average is 3, do exactly 3 come every hour?
: 아니죠. 어떤 때는 0개, 어떤 때는 7개. 이렇게 아무 때나 톡톡 생기는 일의 수를 세는 게 푸아송분포예요. // No. Sometimes none, sometimes seven. Counting things that pop up at random is the job of the Poisson distribution.
$ P(X = 0) = e^(−3) ≈ 0.050 :: 하나도 안 올 확률은 5퍼센트. 스무 시간에 한 번뿐이에요. // The chance of none is 5 percent, one hour in twenty.
$ P(2) = P(3) ≈ 0.224 :: 가장 흔한 건 2개와 3개. 재미있게도 확률이 똑같아요. // The most common are 2 and 3, with exactly the same chance.
$ 2h:   Po(6) :: 두 시간짜리 영화라면 평균을 6으로 바꾸기만 하면 돼요. // For a two hour movie, just change the mean to 6.
$ 3 + 2 = 5 :: 동생의 메시지까지 합치면? 평균끼리 더하면 끝이에요. // With your sibling's too? Just add the means.
: 공부할 때 조용하고 싶다면, 확률을 믿지 말고 휴대폰을 꺼 두는 게 가장 좋겠죠? // If you want quiet, do not trust probability. Switch the phone off!
# 두 피자 가게의 손님 // Two pizza shops
@ markov; 0.8; 0.2; 0.7; 0.3; A; B :: 다음 주에 손님이 옮겨 가는 확률 // The chance of switching next week
k 3,4
~ 피자 가게 A의 손님은 다음 주에 80%가 다시 A로, 20%가 B로 가요. B의 손님은 70%가 다시 B로, 30%가 A로 가요. 이번 주에는 반반이에요. // Of shop A's customers, 80% return next week and 20% switch to B. Of B's, 70% return and 30% switch to A. This week it is half and half.
? 다음 주 A의 손님은 몇 %일까요? 아주 오래 지나면 몇 %가 될까요? // What percentage goes to A next week, and in the very long run?
- A로 오는 길을 모두 더한다 // Add every way of ending at A
- 변하지 않는 비율 a를 찾는다 // Find the share a that no longer changes
> 0.5 × 0.8 + 0.5 × 0.3 = 0.55 :: 55%
> a = 0.8a + 0.3(1 − a) → 0.5a = 0.3
> a = 0.6 :: 60%
^ 60%에서: 0.6 × 0.8 + 0.4 × 0.3 = 0.6. 그대로예요. // From 60%: 0.6 × 0.8 + 0.4 × 0.3 = 0.6, unchanged.
? 처음에 모두 B의 손님이었다면 오랜 뒤에는 어떻게 될까요? // What if everyone started at B?
> 역시 60% || still 60% :: 안정 상태는 처음과 상관이 없다 // The steady state does not depend on the start
? A가 광고를 해서 B의 손님 40%를 끌어온다면 안정 상태의 비율은 얼마가 될까요? // If A's advertising attracts 40% of B's customers instead, what is the new steady state?
> a = 0.8a + 0.4(1 − a) → 0.6a = 0.4 → a = {2|3} ≈ 67%
! 80%가 다시 오니 결국 80%가 된다 :: 떠나는 사람과 오는 사람이 비기는 곳까지 간다 // 80% return, so it ends at 80% :: It settles where those leaving and arriving balance
* 안정 상태에서는 나가는 만큼 들어온다. // In the steady state, as many leave as arrive.
---
: 동네에 피자 가게가 둘 있어요. 손님은 매주 마음이 바뀌죠. 결국 누가 이길까요? // Two pizza shops, and customers keep changing their minds. Who wins in the end?
$ A: 0.8 / 0.2,    B: 0.7 / 0.3 :: A의 손님은 80퍼센트가 다시 오고, B는 70퍼센트가 다시 와요. // A keeps 80 percent, B keeps 70.
$ 0.5 × 0.8 + 0.5 × 0.3 = 0.55 :: 이번 주가 반반이면 다음 주 A는 55퍼센트. 남은 사람과 옮겨 온 사람을 더한 거예요. // From half and half, A has 55 percent next week: those who stayed plus those who came over.
? 이렇게 매주 늘어나면 언젠가 모두 A의 손님이 될까요? // If it keeps growing, will A end up with everyone?
$ 0.5 → 0.55 → 0.575 → 0.5875 → … :: 아니요. 늘어나는 폭이 반씩 줄어들어요. 60퍼센트에서 멈추죠. // No. Each gain is half the last, and it stops at 60 percent.
$ 0.6 × 0.2 = 0.12 = 0.4 × 0.3 :: 60퍼센트일 때는 A를 떠나는 사람과 A로 오는 사람이 12퍼센트로 똑같거든요. // At 60, the 12 percent leaving A equals the 12 percent arriving.
: 놀랍게도 모두 B에서 시작해도 결국 60퍼센트예요. 처음은 잊혀지는 거죠. // Amazingly, even if all began at B, it ends at 60. The start is forgotten.
: 검색 사이트가 웹페이지의 순위를 정할 때도 이 안정 상태를 써요. 여러분이 매일 쓰는 수학이에요. // Search engines rank web pages with this steady state. You use it every day.
# 내일의 날씨 맞히기 // Tomorrow's weather
@ markov; 0.9; 0.1; 0.5; 0.5; ☀; ☂ :: 오늘 날씨에서 내일 날씨로 // From today's weather to tomorrow's
k 3,4,1
~ 어떤 도시에서는 맑은 다음 날 맑을 확률이 0.9, 비 온 다음 날 맑을 확률이 0.5예요. // In a certain city, the chance of sun after a sunny day is 0.9, and after a rainy day 0.5.
? 오늘 맑다면 모레 맑을 확률은 얼마일까요? // If today is sunny, what is the chance of sun the day after tomorrow?
- 내일이 맑은 길과 비 오는 길로 나눈다 // Split by tomorrow: sunny or rainy
- 전이행렬을 두 번 곱한 것과 같다 // It equals applying the transition matrix twice
> 맑음 → 맑음 → 맑음: 0.9 × 0.9 = 0.81 || sun → sun → sun: 0.9 × 0.9 = 0.81
> 맑음 → 비 → 맑음: 0.1 × 0.5 = 0.05 || sun → rain → sun: 0.1 × 0.5 = 0.05
> 0.81 + 0.05 = 0.86
^ 비가 올 확률은 0.09 + 0.05 = 0.14. 더하면 1이에요. // The chance of rain is 0.09 + 0.05 = 0.14, and they add to 1.
? 1년(365일)에 맑은 날은 약 며칠일까요? // About how many sunny days are there in a year (365 days)?
> s = 0.9s + 0.5(1 − s) → 0.6s = 0.5 → s = {5|6}
> 365 × {5|6} ≈ 304 (일) || 365 × {5|6} ≈ 304
? 이 도시에는 천둥이 한 달에 평균 2번, 푸아송분포를 따라 쳐요. 석 달 동안 적어도 한 번 칠 확률을 구하세요. (e^(−6) ≈ 0.0025) // Thunderstorms follow a Poisson distribution with mean 2 a month. Find the chance of at least one in three months (e^(−6) ≈ 0.0025).
> 평균 6: 1 − e^(−6) ≈ 0.998 || mean 6: 1 − e^(−6) ≈ 0.998
! 모레 맑을 확률은 0.9 × 0.9 = 0.81 이다 :: 내일 비가 오고 모레 개는 길도 있다 // The chance is 0.9 × 0.9 = 0.81 :: It could also rain tomorrow and clear up
* 두 걸음 뒤는 모든 가운데 길을 더한다. // For two steps ahead, add every route in between.
---
: 모레 소풍을 가요. 오늘은 맑은데, 모레도 맑을까요? // There is a picnic the day after tomorrow. It is sunny today. Will it be then?
$ ☀ → ☀: 0.9,    ☂ → ☀: 0.5 :: 이 도시에서는 맑으면 다음 날도 대개 맑고, 비가 오면 반반이에요. // Here sun is usually followed by sun, and rain is followed by either, half and half.
? 모레가 맑게 되는 길은 몇 가지일까요? // How many ways lead to sun on the picnic day?
$ 0.9 × 0.9 = 0.81 :: 내일도 맑고 모레도 맑은 길. // Sunny tomorrow and sunny again.
$ 0.1 × 0.5 = 0.05 :: 그리고 내일 비가 왔다가 개는 길도 잊으면 안 돼요. // And do not forget rain tomorrow, then clearing.
$ 0.81 + 0.05 = 0.86 :: 더하면 86퍼센트. 도시락을 싸도 좋겠네요! // Together 86 percent. Pack the lunch!
$ s = {5|6} :: 아주 먼 날의 날씨는 오늘과 상관없이 늘 6분의 5, 약 83퍼센트가 돼요. // For a day far away, today no longer matters: always five sixths, about 83 percent.
: 그래서 일기예보는 며칠 뒤까지만 믿을 만해요. 시간이 지나면 오늘의 정보가 사라지거든요. // That is why forecasts are good only for a few days. Today's information fades with time.
`;

  W.ib10 = `
# 늘려도 방향이 안 바뀌는 화살표 // Arrows that keep their direction
@ gr; -2.6,4.4,-2.4,4; =; G0,0,1,1; G0,0,3,3; p3,3,(3, 3); p1,1; G0,0,1,-1; p1,-1,(1, −1) :: 행렬 ⟦2, 1; 1, 2⟧ 를 곱하면 (1, 1)은 3배, (1, −1)은 그대로 // The matrix ⟦2, 1; 1, 2⟧ stretches (1, 1) by 3 and leaves (1, −1) alone
k 1,2
~ 사진 앱이 행렬 M = ⟦2, 1; 1, 2⟧ 로 그림을 늘려요. 대부분의 화살표는 방향이 바뀌지만 바뀌지 않는 방향이 있어요. // A photo app stretches pictures with the matrix M = ⟦2, 1; 1, 2⟧. Most arrows change direction, but some do not.
? 방향이 바뀌지 않는 두 방향과, 그 방향으로 몇 배가 되는지 구하세요. // Find the two directions that do not change, and the stretch along each.
- det(M − λI) = 0 에서 고윳값을 구한다 // Get the eigenvalues from det(M − λI) = 0
- 고윳값마다 고유벡터를 구한다 // Find an eigenvector for each
> (2 − λ)^2 − 1 = 0 → λ = 3, 1
> λ = 3: −x + y = 0 → (1, 1) :: 3배 // 3 times
> λ = 1: x + y = 0 → (1, −1) :: 그대로 // Unchanged
^ M(1, 1) = (3, 3), M(1, −1) = (1, −1)
? 넓이가 5인 그림은 늘린 뒤 넓이가 얼마가 될까요? // A picture has area 5. What is its area afterwards?
> det M = 4 − 1 = 3 → 15 :: 고윳값의 곱 3 × 1 과 같다 // The same as the product of the eigenvalues, 3 × 1
? 화살표 (3, 1)은 어디로 갈까요? 고유벡터의 합으로 나누어 구하세요. // Where does the arrow (3, 1) go? Split it into eigenvectors.
> (3, 1) = 2(1, 1) + 1(1, −1)
> M(3, 1) = 2 × 3(1, 1) + 1(1, −1) = (7, 5)
! 모든 화살표가 3배가 된다 :: 고유벡터의 방향만 그렇다. 다른 화살표는 방향도 바뀐다 // Every arrow becomes 3 times as long :: Only along that eigenvector. Others change direction too
* 고유벡터는 행렬이 돌리지 못하는 방향이다. // An eigenvector is a direction the matrix cannot turn.
---
: 고무판에 그린 그림을 비스듬히 쭉 늘려 보세요. 화살표들이 이리저리 돌아가죠? // Stretch a picture on a rubber sheet at a slant. The arrows all swing around, don't they?
? 그런데 방향이 전혀 바뀌지 않는 화살표도 있을까요? // Could any arrow keep its direction?
$ M(1, 1) = (3, 3) :: 있어요! 1, 1 방향은 똑바로 3배로 늘어날 뿐이에요. // Yes! The direction 1, 1 is simply stretched to 3 times as long.
$ M(1, −1) = (1, −1) :: 1, 마이너스 1은 아예 꿈쩍도 안 해요. // And 1, minus 1 does not budge at all.
: 이런 특별한 방향을 고유벡터, 늘어나는 배수를 고윳값이라고 불러요. // These special directions are eigenvectors, and the stretches are eigenvalues.
$ (2 − λ)^2 = 1   →   λ = 3,  1 :: 찾는 법은 이 식 하나예요. // One equation finds them.
$ (3, 1) = 2(1, 1) + (1, −1) :: 이제 어떤 화살표든 특별한 두 방향으로 나누면 쉬워져요. 앞의 것만 3배 하면 끝! // Now any arrow is easy: split it into the two, and triple only the first.
: 얼굴을 알아보는 인공지능도 수많은 사진에서 이런 특별한 방향을 찾아낸답니다. // Face recognition also looks for such special directions in huge piles of photos.
# 토끼 가족은 얼마나 늘까? // How fast does the rabbit family grow?
@ tb; 달//month,0,1,2,3,4,5/새끼//young,3,0,6,6,18,30/어른//adult,0,3,3,9,15,33 :: 다음 달 새끼 = 2 × 어른, 다음 달 어른 = 새끼 + 어른 // Next young = 2 × adults; next adults = young + adults
k 3,1,2
~ 토끼는 한 달이 지나면 새끼가 어른이 되고, 어른 한 마리마다 새끼 2마리가 태어난다고 해요. (새끼, 어른)은 매달 행렬 M = ⟦0, 2; 1, 1⟧ 을 곱한 것이 돼요. 처음에는 (3, 0)이에요. // Suppose young rabbits become adults after a month and each adult gives 2 young. Then (young, adult) is multiplied by M = ⟦0, 2; 1, 1⟧ every month, starting from (3, 0).
? n달 뒤의 수를 식으로 나타내고, 5달 뒤의 수를 구하세요. // Find a formula for n months later, and the numbers after 5 months.
- 고윳값과 고유벡터를 구한다 // Find the eigenvalues and eigenvectors
- 처음을 고유벡터의 합으로 나눈다 // Split the start into eigenvectors
> λ^2 − λ − 2 = 0 → λ = 2, −1
> 고유벡터 (1, 1)과 (2, −1) || eigenvectors (1, 1) and (2, −1)
> (3, 0) = (1, 1) + (2, −1)
> n달 뒤: 2^n(1, 1) + (−1)^n(2, −1) || after n months: 2^n(1, 1) + (−1)^n(2, −1)
> n = 5: (32 − 2, 32 + 1) = (30, 33)
^ n = 1: (2 − 2, 2 + 1) = (0, 3), 표와 같아요. // n = 1: (2 − 2, 2 + 1) = (0, 3), as in the table.
? 오래 지나면 토끼의 수는 한 달에 몇 배가 되고, 새끼와 어른의 비는 어떻게 될까요? // In the long run, by what factor does it grow each month, and what is the ratio of young to adults?
> 2배, 1 : 1 || 2 times, 1 : 1 :: 큰 고윳값 2와 그 고유벡터가 이긴다 // The larger eigenvalue and its eigenvector win
? D = ⟦2, 0; 0, −1⟧ 일 때 D^10 을 구하고, 왜 대각행렬이 편한지 말하세요. // For D = ⟦2, 0; 0, −1⟧ find D^10, and say why diagonal matrices are convenient.
> D^10 = ⟦1024, 0; 0, 1⟧ :: 대각선의 수만 거듭제곱하면 된다 // Just raise the diagonal entries to the power
! M^5 은 성분을 5제곱하면 된다 :: 대각행렬일 때만 그렇다. 그래서 대각화를 한다 // For M^5, raise each entry to the 5th power :: Only for diagonal matrices. That is why we diagonalize
* 오래 지나면 가장 큰 고윳값이 모든 것을 정한다. // In the long run the largest eigenvalue decides everything.
---
: 토끼 세 마리로 시작했어요. 다섯 달 뒤에는 몇 마리가 될까요? // We start with three young rabbits. How many after five months?
$ (3, 0) → (0, 3) → (6, 3) → (6, 9) → … :: 한 달씩 계산해도 되지만, 100달 뒤라면 너무 힘들겠죠. // We can go month by month, but for 100 months that is a lot of work.
? 매달 똑같은 행렬을 곱하는데, 지름길이 없을까요? // We multiply by the same matrix every month. Is there a shortcut?
$ λ = 2,  −1 :: 특별한 두 방향을 찾아요. 하나는 매달 2배, 하나는 부호만 바뀌어요. // Find the two special directions. One doubles each month, the other only changes sign.
$ (3, 0) = (1, 1) + (2, −1) :: 처음의 토끼들을 이 두 방향으로 나눠요. // Split the starting rabbits into the two.
$ 2^n(1, 1) + (−1)^n(2, −1) :: 이제 n에 아무 수나 넣으면 돼요. 100달 뒤도 한 줄! // Now put in any n. Even 100 months takes one line!
$ n = 5:   (30, 33) :: 다섯 달 뒤 새끼 30, 어른 33마리. 모두 63마리예요! // After five months, 30 young and 33 adults: 63 in all!
: 시간이 지나면 2의 거듭제곱이 이기고 나머지는 티끌이 돼요. 가장 큰 고윳값이 미래를 정하는 거죠. // In time the power of 2 wins and the rest is dust. The largest eigenvalue decides the future.
# 붙어 있는 두 방의 온도 // Two rooms side by side
@ rooms2 :: 따뜻한 방 x와 옆방 y의 온도(바깥보다 높은 만큼) // The warm room x and its neighbour y, in degrees above outside
k 4,2
~ 두 방의 온도가 바깥보다 x, y만큼 높아요. 열이 새어 나가고 서로 오가서 x′ = −3x + y, y′ = x − 3y (시간 단위)가 돼요. 처음에는 x = 10, y = 0 이에요. // Two rooms are x and y degrees above the outside. Heat leaks out and flows between them, so x′ = −3x + y and y′ = x − 3y, with time in hours. At first x = 10 and y = 0.
? x와 y를 t의 식으로 구하세요. // Find x and y in terms of t.
- 행렬 ⟦−3, 1; 1, −3⟧ 의 고윳값을 구한다 // Find the eigenvalues of ⟦−3, 1; 1, −3⟧
- 해는 e^(λt) × 고유벡터의 합이다 // The solution is a sum of e^(λt) × eigenvector
> (−3 − λ)^2 = 1 → λ = −2, −4
> 고유벡터 (1, 1), (1, −1) || eigenvectors (1, 1), (1, −1)
> (10, 0) = 5(1, 1) + 5(1, −1)
> x = 5e^(−2t) + 5e^(−4t), y = 5e^(−2t) − 5e^(−4t)
^ t = 0: x = 10, y = 0. x′(0) = −30, 식으로도 −3 × 10 + 0 = −30 // t = 0: x = 10, y = 0, and x′(0) = −30 = −3 × 10 + 0
? 30분 뒤 두 방의 온도는 바깥보다 몇 도 높을까요? (e^(−1) ≈ 0.368, e^(−2) ≈ 0.135) // How many degrees above outside are the rooms after 30 minutes? (e^(−1) ≈ 0.368, e^(−2) ≈ 0.135)
> x ≈ 1.84 + 0.68 = 2.5, y ≈ 1.84 − 0.68 = 1.2 :: 옆방은 따뜻해졌다가 다시 식는다 // The neighbour warms up, then cools again
? 고윳값이 다음과 같을 때 오랜 뒤에는 어떻게 될까요? (1) −1, −5 (2) 2, −3 // What happens in the long run with eigenvalues (1) −1, −5 (2) 2, −3?
> (1) 모두 음수 → 0으로 간다 (안정) || (1) both negative → goes to 0 (stable)
> (2) 하나가 양수 → 멀어진다 (안장점) || (2) one positive → runs away (a saddle)
! x′ = −3x + y 이니 x = 10e^(−3t) 이다 :: y도 함께 변한다. 두 식을 같이 풀어야 한다 // x′ = −3x + y, so x = 10e^(−3t) :: y changes too. Solve them together
* 얽힌 두 식도 고유벡터 방향으로 보면 따로따로 풀린다. // Seen along the eigenvectors, tangled equations come apart.
---
: 따뜻한 방 옆에 추운 방이 있어요. 벽을 통해 열이 오가고, 바깥으로도 새어 나가요. // A warm room beside a cold one. Heat passes through the wall between them and leaks outside.
? 추운 방은 계속 추워질까요, 아니면 잠깐 따뜻해질까요? // Will the cold room just get colder, or warm up for a while?
$ x′ = −3x + y,    y′ = x − 3y :: 두 방의 온도가 서로의 식에 들어 있어요. 얽혀 있어서 따로 풀 수 없죠. // Each room appears in the other's equation. They are tangled.
$ x + y,    x − y :: 이럴 때는 다른 눈으로 봐요. 두 방의 합과 차이로요! // So look at them differently: at their sum and their difference!
$ e^(−2t),    e^(−4t) :: 합은 천천히 식고, 차이는 두 배 빨리 사라져요. 얽힌 실이 풀렸어요. // The sum cools slowly, and the difference vanishes twice as fast. Untangled.
$ y = 5e^(−2t) − 5e^(−4t) :: 추운 방은 잠깐 따뜻해졌다가 다시 식어요. 두 방은 금세 비슷한 온도가 되고요. // The cold room warms briefly, then cools. Soon the two rooms are alike.
: 여기서 합과 차이가 바로 고유벡터 1, 1과 1, 마이너스 1이에요. // That sum and difference are the eigenvectors 1, 1 and 1, minus 1.
: 고윳값의 부호만 봐도 앞날을 알 수 있어요. 음수면 잠잠해지고, 양수가 있으면 폭주! // The signs alone tell the future. All negative means calm. One positive and it runs wild!
`;

  W.ib11 = `
# 쾨니히스베르크의 일곱 다리 // The seven bridges
@ konig :: 땅 네 곳(A, B, C, D)과 다리 7개 // Four pieces of land (A, B, C, D) and 7 bridges
k 1
~ 옛 도시 쾨니히스베르크에는 다리가 7개 있었어요. 사람들은 모든 다리를 꼭 한 번씩 건너는 산책을 하고 싶어 했어요. // The old city of Königsberg had 7 bridges. People wanted a walk that crossed each bridge exactly once.
? 이런 산책이 가능할까요? 까닭을 설명하세요. // Is such a walk possible? Explain why.
- 땅을 점, 다리를 선으로 그리고 차수를 센다 // Draw land as points and bridges as lines, and count degrees
- 지나가는 곳마다 들어가는 다리와 나오는 다리가 짝을 이룬다 // Each place you pass through uses bridges in pairs
> 차수 A 5, B 3, C 3, D 3 || degrees A 5, B 3, C 3, D 3
> 홀수 점이 4개 || 4 odd vertices
> 불가능 (홀수 점은 0개나 2개여야 한다) || impossible (there must be 0 or 2 odd vertices)
^ 차수의 합 5 + 3 + 3 + 3 = 14 = 2 × 7 // The degrees add to 5 + 3 + 3 + 3 = 14 = 2 × 7
? B와 C 사이에 다리를 하나 더 놓으면 산책이 가능할까요? // What if one more bridge joins B and C?
> 차수 5, 4, 4, 3 → 홀수 점 2개 → 가능 || degrees 5, 4, 4, 3 → 2 odd vertices → possible
> A에서 시작해 D에서 끝난다 (또는 반대로) || start at A and end at D, or the other way round
? 7명이 서로 악수를 했는데 모두 꼭 3명과 했다고 해요. 가능할까요? // Seven people say each of them shook hands with exactly 3 others. Is it possible?
> 차수의 합 7 × 3 = 21 은 홀수 → 불가능 || degrees add to 7 × 3 = 21, odd → impossible :: 악수 하나마다 차수가 2씩 늘어난다 // Each handshake adds 2 to the total
! 열심히 찾으면 길이 있을 것이다 :: 차수만 세면 없다는 것이 증명된다 // Keep trying and you will find one :: Counting degrees proves there is none
* 한붓그리기: 홀수 점이 0개나 2개일 때만 된다. // A one-stroke drawing needs 0 or 2 odd vertices.
---
: 300년쯤 전, 어느 도시 사람들은 일요일마다 산책을 하며 내기를 했어요. 일곱 다리를 한 번씩만 건너서 돌 수 있을까? // About 300 years ago, people in one city had a Sunday puzzle: can you cross all seven bridges, each just once?
? 아무도 성공하지 못했어요. 길을 못 찾은 걸까요, 아예 없는 걸까요? // Nobody could. Had they missed the route, or does none exist?
: 오일러는 지도에서 땅을 점으로, 다리를 선으로 줄였어요. 집도 나무도 다 지워 버렸죠. // Euler shrank the land to points and the bridges to lines. No houses, no trees.
$ 5,  3,  3,  3 :: 점마다 붙은 다리의 수를 셌어요. 모두 홀수! // He counted the bridges at each point. All odd!
: 어떤 곳을 지나가려면 들어가는 다리와 나오는 다리, 이렇게 둘씩 필요해요. 홀수면 하나가 남죠. // To pass through a place you need one bridge in and one out. An odd number leaves one over.
: 남아도 되는 곳은 시작하는 곳과 끝나는 곳, 둘뿐이에요. 그런데 네 곳이 홀수니까 불가능! // Only the start and the end may be odd. Here there are four, so it is impossible!
$ 5, 4, 4, 3 :: 다리 하나만 더 놓으면 홀수가 둘로 줄어서 산책할 수 있어요. // Add one bridge and only two are odd, so the walk works.
: 이 작은 산책 문제에서 그래프 이론이 태어났어요. 지금은 지도 앱과 인터넷이 모두 그 위에서 움직이죠. // Out of this little stroll came graph theory, which now runs map apps and the whole internet.
# 다섯 마을에 인터넷 놓기 // Internet for five towns
@ net5; AC,AB,BD,DE :: 선 위의 수는 케이블 비용(만 달러). 빨간 선이 가장 싼 연결 // Numbers are cable costs (in $10 000s). The red lines are the cheapest network
k 3,2
~ 다섯 마을 A~E를 인터넷 케이블로 이어요. 선 위의 수는 비용(만 달러)이에요. 모든 마을이 이어지기만 하면 돼요. // Five towns A to E are to be joined by internet cable. The numbers are costs in $10 000s. Every town just has to be connected.
? 가장 적은 비용으로 모든 마을을 잇는 방법을 구하세요. // Find the cheapest way to connect every town.
- 가장 싼 선부터 고른다 (크러스컬) // Choose the cheapest edges first (Kruskal)
- 고리가 생기는 선은 건너뛴다 // Skip any edge that makes a cycle
> DE 2, AC 3, AB 4
> BC 5는 건너뛴다 || skip BC 5 :: A, B, C가 고리가 된다 // It would close a loop A, B, C
> BD 6 → 모두 이어졌다 || BD 6 → all connected
> 2 + 3 + 4 + 6 = 15 (만 달러) || 2 + 3 + 4 + 6 = 15, that is $150 000
^ 마을 5개를 잇는 데 선은 5 − 1 = 4개면 돼요. // Joining 5 towns takes 5 − 1 = 4 edges.
? BD 사이에 산이 있어 케이블을 놓을 수 없다면 비용은 얼마가 될까요? // If a mountain rules out BD, what is the new cost?
> 다음으로 싼 CD 7 → 2 + 3 + 4 + 7 = 16 || next cheapest is CD 7 → 2 + 3 + 4 + 7 = 16
? 인접행렬을 M이라고 할 때, M^2 에서 A행 D열의 수는 얼마이고 무슨 뜻일까요? // If M is the adjacency matrix, what is the entry of M^2 in row A, column D, and what does it mean?
> A−B−D, A−C−D → 2 :: 선 2개로 A에서 D로 가는 방법의 수 // The number of ways from A to D using 2 edges
! 싼 선 4개는 2, 3, 4, 5이다 :: 5는 고리를 만들어 E와 D가 떨어진 채로 남는다 // The four cheapest are 2, 3, 4, 5 :: The 5 makes a loop and leaves D and E cut off
* 싼 것부터, 고리는 빼고, 모두 이어질 때까지. // Cheapest first, no loops, until all are joined.
---
: 다섯 마을에 인터넷을 놓아요. 케이블은 비싸니까 되도록 적게 쓰고 싶어요. // Five towns need internet. Cable is expensive, so use as little as possible.
? 모든 마을끼리 직접 이어야 할까요? // Must every pair be joined directly?
: 아니요! 다른 마을을 거쳐서라도 이어지기만 하면 돼요. // No! Going through another town is fine.
$ 2,  3,  4 :: 욕심쟁이처럼 가장 싼 선부터 골라요. DE, AC, AB. // Be greedy: take the cheapest first. D E, A C, A B.
$ BC = 5   ✗ :: 다음은 5지만, A와 B와 C는 이미 이어져 있어요. 놓아 봤자 고리만 생기는 낭비예요. // Next is 5, but A, B and C are already joined. It would only make a wasteful loop.
$ BD = 6   ✓ :: 6을 놓으면 두 무리가 만나 모두 이어져요. // The 6 joins the two groups, and everyone is connected.
$ 2 + 3 + 4 + 6 = 15 :: 모두 15만 달러. 놀라운 건, 이렇게 욕심대로 골라도 정말로 가장 싸다는 거예요! // 150 thousand dollars in all. Amazingly, being greedy really does give the cheapest!
: 전깃줄, 수도관, 도로도 이렇게 놓아요. 이런 연결을 최소 신장 트리라고 부른답니다. // Power lines, pipes and roads are planned this way. It is called a minimum spanning tree.
# 눈 치우는 차의 하루 // The snowplough's route
@ net5; BD :: 선 위의 수는 도로의 길이(km). 빨간 도로는 두 번 지난다 // Numbers are road lengths (km). The red road is travelled twice
k 4,1
~ 눈 치우는 차가 A에서 출발해 모든 도로를 적어도 한 번씩 지나고 A로 돌아와야 해요. 도로의 길이는 AB 4, AC 3, BC 5, BD 6, CD 7, CE 8, DE 2 (km)예요. // A snowplough must start at A, clear every road at least once and return to A. The roads are AB 4, AC 3, BC 5, BD 6, CD 7, CE 8 and DE 2 (km).
? 가장 짧은 길의 길이를 구하세요. // Find the length of the shortest route.
- 홀수 점을 찾는다 // Find the odd vertices
- 홀수 점 사이의 가장 짧은 길을 한 번 더 지난다 // Repeat the shortest path between them
> 차수 A 2, B 3, C 4, D 3, E 2 → 홀수 점 B, D || degrees A 2, B 3, C 4, D 3, E 2 → odd: B and D
> 모든 도로의 합 4 + 3 + 5 + 6 + 7 + 8 + 2 = 35 || all roads: 4 + 3 + 5 + 6 + 7 + 8 + 2 = 35
> B에서 D로 가장 짧은 길 6 || shortest path from B to D: 6
> 35 + 6 = 41 (km)
^ BD를 한 번 더 지나면 모든 차수가 짝수가 돼요. // Repeating BD makes every degree even.
? A로 돌아오지 않아도 되고 B에서 출발해 D에서 끝내도 된다면 길이는 얼마일까요? // If it may start at B and end at D, how long is the route?
> 35 km :: 홀수 점에서 시작해 홀수 점에서 끝난다 // Start and end at the odd vertices
? 택배 기사는 도로가 아니라 다섯 마을을 모두 들르고 A로 돌아와요. A에서 늘 가장 가까운 곳으로 가는 방법으로 길이를 어림하세요. // A courier must visit all five towns, not every road, and return to A. Estimate the length by always going to the nearest unvisited town.
> A −3→ C −5→ B −6→ D −2→ E
> E에서 A로: E−C−A 11 → 27 (km) || back from E to A: E−C−A 11 → 27 (km) :: 가장 짧은 길의 상계 // An upper bound for the shortest tour
! 도로를 모두 지나는 문제와 마을을 모두 들르는 문제는 같다 :: 도로는 우체부 문제, 마을은 외판원 문제이다 // Covering every road and visiting every town are the same problem :: Roads: Chinese postman. Towns: travelling salesman
* 도로를 모두 지나려면 홀수 점을 짝지어 되풀이한다. // To cover every road, pair up the odd vertices and repeat.
---
: 오타와의 겨울, 눈이 펑펑 왔어요! 눈 치우는 차가 모든 길을 치우고 돌아오려면 몇 킬로미터를 달려야 할까요? // Winter in Ottawa, and it is snowing hard! How far must the plough drive to clear every road and come home?
$ 4 + 3 + 5 + 6 + 7 + 8 + 2 = 35 :: 도로를 모두 더하면 35킬로미터. 적어도 이만큼은 달려야죠. // All the roads add to 35 kilometres. That is the least possible.
? 딱 35킬로미터로, 같은 길을 두 번 지나지 않고 돌아올 수 있을까요? // Can it get home in exactly 35, never repeating a road?
$ B: 3,    D: 3 :: 차수를 세어 보니 B와 D가 홀수예요. 한붓그리기로 돌아올 수 없어요. // Count degrees: B and D are odd. No perfect loop.
$ B → D:  6 :: 그래서 B와 D 사이를 한 번 더 지나 줘요. 가장 짧은 길은 6킬로미터. // So drive between B and D once more, by the shortest path, 6 kilometres.
$ 35 + 6 = 41 :: 모두 41킬로미터면 돼요. 이보다 짧은 길은 없어요! // 41 kilometres in all, and nothing shorter exists!
: 택배 기사는 달라요. 길이 아니라 집을 모두 들러야 하죠. 이건 훨씬 어려워서 컴퓨터도 쩔쩔매요. // A courier is different: every house, not every road. That is far harder, even for computers.
: 비슷해 보이는 두 문제가 하나는 쉽고 하나는 아직도 어려운 수수께끼라니, 신기하지 않나요? // Two problems that look alike, one easy and one still a deep mystery. Isn't that strange?
`;
})(typeof window !== 'undefined' ? window : globalThis);
