/* 고3 심화 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.deepText;

  W.h3u1 = `
# 대각선을 넘지 않는 길 세기, 카탈란 수 // Paths that never cross: Catalan numbers
@ gr; -0.5,4.8,-0.8,4.6; =; !; s0,0,4,0; s0,1,4,1; s0,2,4,2; s0,3,4,3; s0,4,4,4; s0,0,0,4; s1,0,1,4; s2,0,2,4; s3,0,3,4; s4,0,4,4; d0,0,4,4; p0,0,A; p4,4,B :: 대각선 위쪽으로 넘어가지 않고 A에서 B까지 간다 // Go from A to B without stepping above the diagonal
k 3
~ 극장 매표소에 8명이 줄을 섰어요. 4명은 5달러짜리, 4명은 10달러짜리를 냈고 표는 5달러. 거스름돈이 없는 매표소가 한 번도 멈추지 않을 확률은? // Eight people queue for $5 tickets. Four have a $5 bill and four have a $10. The booth starts with no change. What is the chance it never gets stuck?
? 4 × 4 모눈에서 오른쪽과 위로만 움직여 A에서 B까지 갈 때, 대각선 위쪽으로 넘어가지 않는 길의 수를 구하세요. // On a 4 × 4 grid you move only right and up from A to B. How many paths never go above the diagonal?
- 5달러는 오른쪽, 10달러는 위로 생각한다 // Read a $5 bill as "right" and a $10 bill as "up"
- 전체에서 "넘어간 길"을 뺀다 // Subtract the paths that do cross
- 넘어간 길은 뒤집어서 센다 // Count the crossing paths by reflecting them
> 전체: 8C4 = 70 || All: 8C4 = 70
> 처음 넘어간 순간 뒤의 길을 모두 뒤집는다 (오른쪽 ↔ 위) || After the first crossing, swap every right and up
> 도착점이 (4, 4)에서 (3, 5)로 바뀐다 → 8C3 = 56 || The end moves from (4, 4) to (3, 5) → 8C3 = 56 :: (3, 5)로 가는 길은 반드시 대각선을 넘으므로 하나씩 짝이 맞는다 // Every path to (3, 5) must cross, so they match one to one
> 70 − 56 = 14 → 확률 {14|70} = {1|5} || 70 − 56 = 14 → probability {14|70} = {1|5}
^ 1 × 1은 1가지, 2 × 2는 6 − 4 = 2가지, 3 × 3은 20 − 15 = 5가지. 그려서 확인할 수 있어요. // A 1 × 1 grid gives 1, a 2 × 2 gives 6 − 4 = 2 and a 3 × 3 gives 20 − 15 = 5. You can draw them.
? 괄호 네 쌍을 바르게 늘어놓는 방법은 몇 가지일까요? 예: (())()() // In how many ways can four pairs of brackets be written correctly? For example (())()()
> 여는 괄호는 오른쪽, 닫는 괄호는 위 → 14 || Open is right, close is up → 14 :: 어느 순간에도 닫는 괄호가 더 많으면 안 된다 // At no moment may there be more closed than open
? n × n 모눈에서의 수를 식으로 나타내세요. // Write a formula for an n × n grid.
> 2nCn − 2nC(n − 1)
> {1|n + 1} × 2nCn :: n = 4이면 70 ÷ 5 = 14 // For n = 4: 70 ÷ 5 = 14
! 절반은 위쪽, 절반은 아래쪽이니 70 ÷ 2 = 35 :: 대각선을 여러 번 넘나드는 길이 있다. 한쪽에만 있는 길은 {1|5} 뿐이다 // Half are above and half below, so 70 ÷ 2 = 35 :: Many paths weave across. Only {1|5} stay on one side
* 나쁜 경우를 뒤집어 다른 도착점으로 보내면 셀 수 있다. // Reflect the bad cases to a new end point and they become easy to count.
---
: 매표소에 거스름돈이 하나도 없어요. 첫 손님이 십 달러를 내면 바로 멈춰 버려요. // The booth has no change at all. If the first customer hands over a ten, it is stuck at once.
? 여덟 명이 어떤 순서로 서야 끝까지 멈추지 않을까요? // In which orders can all eight buy without a stop?
: 오 달러를 받으면 오른쪽으로, 십 달러를 받으면 위로 한 칸 간다고 해 봐요. // Say you move right for a five and up for a ten.
: 대각선 위로 넘어가면 거스름돈이 모자란 거예요. // Step above the diagonal and you have run out of change.
$ 8C4 = 70 :: 모든 길은 일흔 가지. 여기서 넘어간 길을 빼야 해요. // There are seventy paths. We need to remove the ones that cross.
: 넘어간 길은 세기 어려워요. 그래서 처음 넘은 순간부터 거울에 비추듯 뒤집어요. // Crossing paths are hard to count, so from the first crossing on we flip the path as in a mirror.
$ 8C3 = 56 :: 그러면 모두 같은 다른 점에 도착해요. 그 점으로 가는 길은 쉽게 셀 수 있죠. // Now they all end at the same new point, and paths to that point are easy to count.
$ {14|70} = {1|5} :: 남은 길은 열넷. 매표소가 무사할 확률은 오분의 일이에요. // Fourteen are left. The booth survives with probability one fifth.
: 이 십사 같은 수를 카탈란 수라고 해요. 괄호를 늘어놓는 방법에도, 다각형을 삼각형으로 자르는 방법에도 나온답니다. // Numbers like this fourteen are called Catalan numbers. They also count bracket patterns and ways to cut a polygon into triangles.
# 파스칼의 삼각형에서 홀수만 칠하면 // Colour only the odd numbers in Pascal's triangle
@ tb; 홀수인 자리//odd ones,n,개수//count/1,0,1/1 1,1,2/1 · 1,2,2/1 1 1 1,3,4/1 · · · 1,4,2/1 1 · · 1 1,5,4/1 · 1 · 1 · 1,6,4/1 1 1 1 1 1 1 1,7,8 :: 1은 홀수, 점은 짝수. 삼각형 무늬가 되풀이된다 // 1 marks odd, a dot marks even. The triangle pattern repeats
k 5
~ 파스칼의 삼각형에서 홀수만 색칠해 보세요. 삼각형 속에 삼각형, 그 속에 또 삼각형. 계산만 했는데 프랙털 그림이 나타나요. // Colour the odd numbers in Pascal's triangle. You get triangles inside triangles inside triangles: a fractal, from nothing but addition.
? (1 + x)^13의 전개식에서 계수가 홀수인 항은 몇 개인지 13개의 계수를 구하지 않고 알아내세요. // How many coefficients of (1 + x)^13 are odd? Find out without computing them all.
- 홀수와 짝수만 따지면 (1 + x)^2은 1 + x^2과 같다 // If only odd and even matter, (1 + x)^2 behaves like 1 + x^2
- 13을 2의 거듭제곱의 합으로 쪼갠다 // Split 13 into powers of 2
> (1 + x)^2 = 1 + 2x + x^2 → 1 + x^2 :: 가운데 계수 2는 짝수라 지워진다 // The middle coefficient 2 is even and drops out
> (1 + x)^4 → 1 + x^4, (1 + x)^8 → 1 + x^8 :: 제곱을 되풀이한다 // Square again and again
> 13 = 8 + 4 + 1
> (1 + x)^13 → (1 + x^8)(1 + x^4)(1 + x)
> 2 × 2 × 2 = 8 :: 겹치는 항이 없으므로 홀수인 계수는 8개 // No terms collide, so 8 coefficients are odd
^ 13C0부터 쓰면 1, 13, 78, 286, 715, 1287, 1716, …. 홀수는 1, 13, 715, 1287과 대칭인 네 개로 모두 8개예요. // They begin 1, 13, 78, 286, 715, 1287, 1716, …. The odd ones are 1, 13, 715, 1287 and their four mirror images: 8.
? 계수가 모두 홀수인 것은 n이 어떤 수일 때일까요? // For which n are all the coefficients odd?
> 홀수의 개수 2^k = n + 1 || Number of odd ones 2^k = n + 1
> n = 1, 3, 7, 15, … :: 2의 거듭제곱보다 1 작은 수 // One less than a power of 2
? 100C50은 홀수일까요, 짝수일까요? // Is 100C50 odd or even?
> 100 = 64 + 32 + 4 → (1 + x^64)(1 + x^32)(1 + x^4)
> 50 = 32 + 16 + 2 :: 64, 32, 4로는 50을 만들 수 없으므로 짝수 // 64, 32 and 4 cannot make 50, so it is even
! n이 홀수이면 홀수인 계수가 많다 :: 홀짝이 아니라 이진법으로 썼을 때 1의 개수가 정한다. n = 9이면 4개뿐이다 // An odd n has many odd coefficients :: What counts is the number of 1s in binary. For n = 9 there are only 4
* 이진법으로 썼을 때 1이 k개이면 홀수인 계수는 2^k개. // If n has k ones in binary, exactly 2^k coefficients are odd.
---
: 파스칼의 삼각형을 크게 쓰고 홀수에만 색을 칠해 봐요. // Write a large Pascal's triangle and colour only the odd numbers.
: 처음에는 아무렇게나 칠해지는 것 같다가, 갑자기 삼각형 무늬가 떠올라요. // At first it looks random. Then suddenly triangles appear.
? 왜 이런 무늬가 생길까요? // Where does the pattern come from?
$ (1 + x)^2 → 1 + x^2 :: 비밀은 이 한 줄이에요. 가운데 이 엑스는 짝수라서 색이 사라지죠. // This one line is the secret. The middle term, two x, is even, so its colour vanishes.
$ (1 + x)^4 → 1 + x^4 :: 한 번 더 제곱해도 양 끝만 남아요. // Square again and still only the two ends remain.
: 그래서 네 번째 줄, 여덟 번째 줄, 열여섯 번째 줄은 양 끝만 홀수예요. 거기서 새 삼각형이 시작돼요. // So rows four, eight and sixteen are odd only at the ends, and there new triangles begin.
$ 13 = 8 + 4 + 1 :: 열세 번째 줄은 세 조각의 곱이라 홀수가 여덟 개. // Row thirteen is a product of three such pieces, so it has eight odd numbers.
: 이 무늬의 이름은 시에르핀스키 삼각형. 이진법과 프랙털과 조합이 한 그림에서 만났어요. // The pattern is the Sierpinski triangle. Binary numbers, fractals and combinations all meet in one picture.
`;

  W.h3u2 = `
# 문을 바꿀까, 말까? 몬티 홀 문제 // Switch doors or stay? The Monty Hall problem
@ tb; 자동차가 있는 문//car behind,1번//door 1,2번//door 2,3번//door 3/사회자가 여는 문//host opens,2 · 3,3,2/그대로 있으면//stay,○,×,×/바꾸면//switch,×,○,○ :: 내가 1번을 골랐을 때. 바꾸면 세 번 가운데 두 번 이긴다 // You picked door 1. Switching wins two times out of three
k 3,4
~ 문 세 개 가운데 하나에 자동차, 나머지에는 염소가 있어요. 내가 하나를 고르자 사회자가 다른 문을 열어 염소를 보여 주며 물어요. "바꾸시겠어요?" // Behind one of three doors is a car, behind the others are goats. You pick one. The host opens another, shows a goat and asks, "Do you want to switch?"
? 자동차가 어디 있는지 아는 사회자가 언제나 염소가 있는 문을 연다고 할 때, 바꾸면 이길 확률을 조건부확률로 구하세요. // The host knows where the car is and always opens a goat door. Use conditional probability to find the chance of winning by switching.
- 내가 1번을 고르고 사회자가 3번을 연 경우를 생각한다 // Say you chose door 1 and the host opened door 3
- 자동차의 위치마다 사회자가 3번을 열 확률을 구한다 // For each place of the car, find the chance he opens door 3
> 1번에 자동차: {1|3} × {1|2} = {1|6} || Car at 1: {1|3} × {1|2} = {1|6} :: 2번과 3번 가운데 아무거나 연다 // He may open 2 or 3
> 2번에 자동차: {1|3} × 1 = {1|3} || Car at 2: {1|3} × 1 = {1|3} :: 3번을 열 수밖에 없다 // He has to open 3
> 3번에 자동차: 0 || Car at 3: 0
> {1|3} ÷ ({1|6} + {1|3}) = {2|3} :: 2번에 있을 조건부확률 // The conditional probability that it is behind 2
^ 처음 고른 문이 맞을 확률은 {1|3}. 처음에 틀렸다면 바꾸는 순간 반드시 이겨요. 그래서 1 − {1|3} = {2|3} 이에요. // Your first pick is right with chance {1|3}. If it was wrong, switching always wins: 1 − {1|3} = {2|3}.
? 문이 100개이고 사회자가 염소가 있는 98개를 열어 보여요. 바꾸면 이길 확률은? // With 100 doors the host opens 98 goat doors. What is the chance of winning by switching?
> 1 − {1|100} = {99|100}
? 사회자가 자동차의 위치를 모르고 아무 문이나 열었는데 우연히 염소였다면? // What if the host does not know, opens a door at random, and it just happens to be a goat?
> 1번에 자동차: {1|3} × {1|2} = {1|6}, 2번에 자동차: {1|3} × {1|2} = {1|6} || Car at 1: {1|3} × {1|2} = {1|6}, car at 2: {1|3} × {1|2} = {1|6}
> {1|6} ÷ ({1|6} + {1|6}) = {1|2} :: 바꾸나 마나 똑같다. 사회자가 알고 있다는 것이 정보이다 // Switching makes no difference. The host's knowledge is the information
! 문이 두 개 남았으니 확률은 {1|2} 씩이다 :: 사회자가 문을 고른 방법이 두 문을 다르게 만든다 // Two doors remain, so each has chance {1|2} :: The way the host chose makes the two doors unequal
* 무엇을 보았는지뿐 아니라 왜 그것을 보게 되었는지도 따진다. // Ask not only what you saw, but why you came to see it.
---
: 세 문 가운데 하나를 골랐어요. 사회자가 웃으며 다른 문을 열자 염소가 나와요. 바꾸시겠어요? // You have chosen one of three doors. The host smiles, opens another, and out comes a goat. Will you switch?
? 남은 문은 두 개. 반반 아닌가요? // Two doors left. Is it not fifty-fifty?
: 문이 백 개라고 상상해 봐요. 하나를 골랐더니 사회자가 아흔여덟 개를 열고 딱 하나만 남겨요. // Imagine a hundred doors. You pick one, and the host opens ninety-eight, leaving just one closed.
: 왜 하필 그 문을 남겼을까요? 거의 틀림없이 거기에 자동차가 있기 때문이에요. // Why did he leave that one? Almost certainly because the car is there.
$ {1|3} :: 세 개일 때도 같아요. 처음 고른 문이 맞을 확률은 삼분의 일 그대로예요. // It is the same with three. Your first door is right one time in three, and nothing changes that.
$ 1 − {1|3} = {2|3} :: 그러니 나머지 확률은 모두 남은 문으로 몰려요. // So all the rest of the chance gathers behind the other door.
: 천구백구십년에 이 답이 잡지에 실리자 수천 명이 틀렸다고 항의 편지를 보냈어요. 수학자들도 있었죠. // When a magazine printed this answer in nineteen ninety, thousands wrote in to say it was wrong. Some were mathematicians.
: 직감이 틀릴 때, 조건부확률이 길을 알려 줘요. // When intuition fails, conditional probability shows the way.
# 도박꾼은 왜 결국 파산할까? // Why the gambler always goes broke
@ gr; -0.6,11.5,-0.15,1.2; s0,0,10,1; s0,0,0.25,0.0019,0.5,0.004,0.75,0.0063,1,0.0088,1.25,0.0116,1.5,0.0148,1.75,0.0182,2,0.0221,2.25,0.0263,2.5,0.031,2.75,0.0362,3,0.0419,3.25,0.0483,3.5,0.0553,3.75,0.0631,4,0.0717,4.25,0.0812,4.5,0.0918,4.75,0.1034,5,0.1164,5.25,0.1307,5.5,0.1465,5.75,0.164,6,0.1834,6.25,0.2048,6.5,0.2285,6.75,0.2548,7,0.2839,7.25,0.316,7.5,0.3516,7.75,0.391,8,0.4346,8.25,0.4829,8.5,0.5363,8.75,0.5954,9,0.6608,9.25,0.7332,9.5,0.8133,9.75,0.9019,10,1; x5; x10; y1; n4,0.68,p = {1|2}; n9.6,0.35,p = 0.4 :: 가로는 가진 돈, 세로는 목표에 닿을 확률 // Across: money in hand. Up: chance of reaching the goal
k 1,4,5
~ 동전 던지기로 1달러씩 걸어요. 5달러로 시작해 10달러가 되면 그만둘 거예요. 이길 확률이 0.5에서 0.4로 조금만 낮아지면 어떻게 될까요? // You bet $1 a time, starting with $5, and will stop at $10. What happens if your chance of winning each bet slips from 0.5 to 0.4?
? 가진 돈이 k달러일 때 파산하기 전에 N달러에 닿을 확률을 Pₖ라 합니다. 이길 확률이 {1|2} 일 때 Pₖ를 구하세요. // Let Pₖ be the probability of reaching $N before going broke, starting with $k. Find Pₖ when each bet is won with probability {1|2}.
- 첫 판의 결과로 경우를 나눈다 // Split by the result of the first bet
- P₀ = 0, Pₙ = 1에서 시작하는 수열로 본다 // Treat it as a sequence with known ends, 0 and 1
> Pₖ = {1|2}Pₖ₊₁ + {1|2}Pₖ₋₁
> Pₖ₊₁ − Pₖ = Pₖ − Pₖ₋₁ :: 차가 일정하다. 등차수열 // Constant differences: an arithmetic sequence
> Pₖ = {k|N} :: k = 0이면 0, k = N이면 1 // 0 at k = 0 and 1 at k = N
> k = 5, N = 10 → {1|2}
^ k = 1, N = 2이면 한 판으로 끝나고 확률은 {1|2}. 식과 같아요. // For k = 1, N = 2 one bet decides it: {1|2}, as the formula says.
? 이길 확률이 0.4이면 Pₖ₊₁ − Pₖ = 1.5(Pₖ − Pₖ₋₁)이에요. 5달러에서 시작해 10달러에 닿을 확률은? // With winning chance 0.4, Pₖ₊₁ − Pₖ = 1.5(Pₖ − Pₖ₋₁). Starting at $5, what is the chance of reaching $10?
> P₅ : P₁₀ = (1 + 1.5 + … + 1.5^4) : (1 + 1.5 + … + 1.5^9)
> {1.5^5 − 1|1.5^10 − 1} = {1|1.5^5 + 1}
> 1 ÷ 8.59 ≈ 0.116 :: 50%에서 12%로 떨어진다 // It drops from 50% to 12%
? 공정한 게임이라도 상대가 돈이 끝없이 많은 카지노라면? // What if the game is fair, but the other side is a casino with endless money?
> N → ∞ → {k|N} → 0
> 파산할 확률 → 1 || Chance of going broke → 1 :: 공정해도 멈추지 않으면 결국 잃는다 // Even a fair game ruins you if you never stop
! 한 판의 차이가 0.1이니 결과의 차이도 0.1쯤이다 :: 작은 차이가 판마다 곱해져 크게 벌어진다 // Each bet differs by 0.1, so the result differs by about 0.1 :: A small edge multiplies with every bet
* 한 걸음 앞의 경우로 나누면 확률은 수열이 된다. // Split by the next step and a probability becomes a sequence.
---
: 오 달러를 들고 게임장에 갔어요. 한 판에 일 달러. 십 달러가 되면 집에 갈 거예요. // You walk into the arcade with five dollars, one dollar a game, and plan to go home at ten.
? 이길 확률이 정확히 반이라면 성공할 확률도 반일까요? // If each game is exactly even, is your chance of success also one half?
$ Pₖ = {1|2}Pₖ₊₁ + {1|2}Pₖ₋₁ :: 첫 판만 생각해요. 이기면 한 칸 위, 지면 한 칸 아래에서 다시 시작해요. // Think only of the first game. Win and you restart one step up, lose and you restart one step down.
: 이웃한 두 값의 평균이 가운데 값이라는 뜻이에요. 그러면 곧은 직선이죠. // Each value is the average of its neighbours, and that means a straight line.
$ {5|10} = {1|2} :: 그래서 공정한 게임이라면 정말 반반이에요. // So with a fair game it really is even.
? 그런데 이길 확률이 사십 퍼센트라면요? // But what if you win only forty percent of the time?
$ 1 ÷ 8.59 ≈ 0.116 :: 겨우 십이 퍼센트로 떨어져요. 조금 불리했을 뿐인데요. // It falls to a mere twelve percent, for what looked like a small disadvantage.
: 카지노는 한 판에 아주 조금만 유리하면 돼요. 나머지는 되풀이가 해 주니까요. // A casino needs only a tiny edge per game. Repetition does the rest.
`;

  W.h3u3 = `
# 스티커를 다 모으려면 몇 봉지나 사야 할까? // How many packs to collect every sticker?
@ tb; 모은 종류//kinds so far,0,1,2,3,4,5/더 필요한 봉지//packs needed,1,1.2,1.5,2,3,6 :: 6종 가운데 새 스티커 하나를 더 얻는 데 필요한 평균 봉지 수 // Average packs needed for one more new sticker, out of 6 kinds
k 1,2
~ 과자 한 봉지에 스티커가 한 장. 모두 6종이에요. 다 모으려면 6봉지면 될까요? 마지막 한 장이 왜 그렇게 안 나오는지 수학이 알려 줘요. // One sticker per snack pack, six kinds in all. Will six packs do? Mathematics explains why the last one is so hard to get.
? 6종의 스티커가 같은 확률로 나올 때, 모두 모으는 데 필요한 봉지 수의 기댓값을 구하세요. // Six kinds of sticker are equally likely. Find the expected number of packs needed to collect them all.
- 확률이 p인 일이 처음 일어날 때까지 시도하는 횟수의 기댓값은 {1|p} 이다 // The expected number of tries until something with probability p first happens is {1|p}
- 새 스티커를 하나씩 얻는 단계로 나누어 더한다 // Split into stages, one for each new sticker, and add
> E = 1 + (1 − p)E → E = {1|p} :: 첫 시도에서 실패하면 처음과 같은 상황이 된다 // If the first try fails, you are back where you started
> k종을 가지고 있을 때 새것이 나올 확률 = {6 − k|6} || With k kinds in hand, the chance of a new one = {6 − k|6}
> {6|6} + {6|5} + {6|4} + {6|3} + {6|2} + {6|1}
> 1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7
^ 2종이면 1 + 2 = 3봉지. 직접 해 봐도 평균이 3쯤 나와요. // With 2 kinds it is 1 + 2 = 3 packs. Try it with a coin and you will average about 3.
? 이미 4종을 모았어요. 앞으로 필요한 봉지 수의 기댓값은? // You already have 4 kinds. How many more packs do you expect to need?
> {6|2} + {6|1} = 9 :: 남은 두 장이 전체의 절반을 넘는다 // The last two take more than half of the total
? 주사위를 6이 나올 때까지 던져요. 10번 안에 나올 확률은 얼마일까요? (({5|6})^10 = 0.1615) // You roll a die until a 6 appears. What is the chance it comes within 10 rolls? (({5|6})^10 = 0.1615)
> 1 − 0.1615 = 0.8385 :: 평균은 6번이지만 여섯 명 가운데 한 명쯤은 10번을 넘긴다 // The average is 6, yet about one person in six needs more than 10
! 6종이니 6봉지가 평균이다 :: 6봉지로 다 모을 확률은 {6!|6^6}, 1.5%쯤이다 // Six kinds, so six packs on average :: The chance of finishing in six packs is {6!|6^6}, about 1.5%
* 오래 걸리는 일은 단계로 나누고, 기댓값끼리 더한다. // Break a long wait into stages and add the expected values.
---
: 스티커를 모으고 있어요. 다섯 장은 금방 모았는데 마지막 한 장이 안 나와요. 운이 나쁜 걸까요? // You are collecting stickers. Five came quickly, but the last one refuses to appear. Bad luck?
: 아니에요. 원래 그래요. // No. That is how it always goes.
$ {6 − k|6} :: 모은 종류가 늘수록 새 스티커가 나올 확률은 줄어들어요. // The more kinds you have, the smaller the chance of a new one.
? 확률이 육분의 일이면 평균 몇 번 해야 할까요? // If the chance is one in six, how many tries on average?
: 여섯 번이에요. 확률의 역수죠. // Six. It is the reciprocal of the probability.
$ 1 + 1.2 + 1.5 + 2 + 3 + 6 = 14.7 :: 여섯 단계를 더하면 평균 열다섯 봉지쯤. // Add up all six stages and you need about fifteen packs on average.
: 그 가운데 마지막 한 장에만 여섯 봉지가 들어가요. // And six of those go to the last sticker alone.
: 과자 회사는 이 계산을 알고 있어요. 이제 여러분도 알게 됐네요. 친구와 바꾸는 것이 가장 똑똑한 방법이랍니다. // The snack company knows this sum. Now you do too. Trading with a friend is the smartest move of all.
# 솔직하게 말하기 어려운 질문을 조사하는 법 // How to survey a question nobody wants to answer
@ tb; 동전//coin,할 대답//answer,비율//share/앞면//heads,사실대로//truth,{1|2} × p/뒷면//tails,늘 "예"//say "yes",{1|2} :: "예"의 비율 = {1|2}p + {1|2} // Share of "yes" = {1|2}p + {1|2}
k 3,5,6
~ "시험에서 부정행위를 한 적이 있나요?" 이렇게 물으면 아무도 솔직하게 답하지 않아요. 비밀을 지키면서 진짜 비율을 알아낼 수 있을까요? // "Have you ever cheated on a test?" Ask that and nobody will be honest. Can you learn the true share while keeping every secret?
? 동전을 던져 앞면이면 사실대로, 뒷면이면 무조건 "예"라고 답하게 했더니 400명 중 260명이 "예"라고 했습니다. 실제 비율 p를 추정하고 95% 신뢰구간을 구하세요. (√(0.65 × 0.35) = 0.477) // Each person flips a coin: heads, answer truthfully; tails, always say "yes". Of 400 people, 260 said yes. Estimate the true share p and give a 95% confidence interval. (√(0.65 × 0.35) = 0.477)
- "예"의 비율 q를 p로 나타낸다 // Write the share q of "yes" in terms of p
- q의 신뢰구간을 구한 다음 p로 바꾼다 // Find an interval for q, then convert to p
> q = {1|2}p + {1|2} → p = 2q − 1
> q = {260|400} = 0.65 → p = 0.3
> 1.96 × {0.477|√(400)} ≈ 0.047 :: q의 오차 // The margin for q
> 0.603 ≤ q ≤ 0.697
> 0.206 ≤ p ≤ 0.394 :: p의 오차는 2배가 된다 // The margin for p is twice as big
^ p = 0.3이면 "예"는 400 × (0.15 + 0.5) = 260명이에요. // With p = 0.3 the "yes" count is 400 × (0.15 + 0.5) = 260.
? "예"라고 답한 사람이 실제로 부정행위를 했을 확률은? (p = 0.3) // What is the probability that someone who said "yes" really cheated? (p = 0.3)
> 부정행위를 한 사람은 앞뒤와 상관없이 "예" → 0.3 || A person who cheated says "yes" either way → 0.3
> {0.3|0.65} ≈ 0.46 :: 절반도 되지 않으니 아무도 의심받지 않는다 // Less than half, so nobody can be accused
? p의 오차를 0.047로 줄이려면 몇 명에게 물어야 할까요? // How many people must you ask to bring the margin for p down to 0.047?
> 오차는 {1|√(n)} 에 비례 → 절반이 되려면 n은 4배 || The margin goes as {1|√(n)} → half the margin needs 4 times as many
> 400 × 4 = 1600 :: 비밀을 지키는 값이다 // The price of keeping secrets
! 65%가 "예"라고 했으니 65%가 부정행위를 했다 :: 절반은 동전 때문에 "예"라고 했다. 이를 빼면 30%이다 // 65% said yes, so 65% cheated :: Half said yes because of the coin. Take them out and it is 30%
* 한 사람의 답에는 잡음을 섞고, 전체에서 잡음을 빼낸다. // Put noise in each answer, and take the noise out of the total.
---
: 부정행위를 한 적이 있나요. 이렇게 물으면 솔직하게 답할 사람이 있을까요? // Have you ever cheated? Would anyone answer that honestly?
: 그래서 동전을 하나씩 나누어 줘요. 결과는 자기만 보고요. // So give everyone a coin. Only they see how it lands.
: 앞면이면 사실대로, 뒷면이면 무조건 예라고 답해요. // Heads, tell the truth. Tails, just say yes.
? 누가 예라고 하면, 그 사람이 정말 했다는 뜻일까요? // If someone says yes, does it mean they did it?
: 알 수 없어요. 동전 때문일 수도 있으니까요. 그래서 마음 놓고 답할 수 있어요. // Nobody can tell. It may just be the coin. So everyone can answer without fear.
$ q = {1|2}p + {1|2} :: 하지만 전체로 보면 동전의 몫은 정확히 알고 있어요. // But for the whole group, we know exactly how much the coin added.
$ p = 2 × 0.65 − 1 = 0.3 :: 그만큼 빼면 진짜 비율 삼십 퍼센트가 드러나요. // Take it away and the true share appears: thirty percent.
: 한 사람의 비밀은 지키면서 모두의 진실은 알아낸 거예요. 지금도 휴대전화 회사들이 개인 정보를 지킬 때 비슷한 방법을 써요. // Each secret stays safe, and the truth about the group comes out. Phone companies use a similar idea today to protect personal data.
`;

  W.h3u4 = `
# 책상 밖으로 끝없이 튀어나가는 책 // Books that lean out as far as you like
@ gr; -0.5,2.7,-0.25,1.5; b0,0,1,0.25; b0.125,0.25,1.125,0.5; b0.29167,0.5,1.29167,0.75; b0.54167,0.75,1.54167,1; b1.04167,1,2.04167,1.25; s-0.4,0,1,0,1,-0.2; d2.04167,-0.2,2.04167,1.25; n1.5,-0.13,{25|24} :: 맨 아래 책은 책상 위. 위의 책 네 권이 {25|24} 만큼 나간다 // The bottom book sits on the desk. The four above reach out {25|24} of a book
k 1,5
~ 똑같은 책을 풀 없이 쌓아요. 맨 위 책이 책상 밖으로 완전히 나가게 할 수 있을까요? 놀랍게도 1 km라도 나갈 수 있어요! // Stack identical books with no glue. Can the top one hang completely past the desk? Surprisingly, it can go as far as a kilometre!
? 길이가 1인 책 n권을 가장 멀리 내밀어 쌓을 때 나가는 길이가 {1|2} + {1|4} + {1|6} + … + {1|2n} 임을 설명하고, 이 값이 끝없이 커짐을 보이세요. // Explain why n books of length 1 can overhang by {1|2} + {1|4} + {1|6} + … + {1|2n}, and show that this grows without limit.
- 위에서부터 생각한다. 위의 k권의 무게중심이 바로 아래 책의 끝에 오면 가장 멀리 나간다 // Work from the top. The farthest reach has the centre of mass of the top k books right above the edge of the next one
- 항을 묶어 {1|2} 보다 크거나 같은 덩어리를 만든다 // Group the terms into blocks of at least {1|2}
> 맨 위 1권: 무게중심은 한가운데 → {1|2} || Top book: centre of mass at the middle → {1|2}
> k번째 책을 더하면 {1|2k} 만큼 더 나간다 || Adding the k-th book gains {1|2k} :: 무게 k − 1과 1의 균형: {1|2} × {1|k} // Balancing weights k − 1 and 1: {1|2} × {1|k}
> {1|2}(1 + {1|2} + {1|3} + … + {1|n})
> {1|3} + {1|4} > {1|2}, {1|5} + … + {1|8} > {1|2}, … :: 이런 덩어리가 끝없이 나온다 // Such blocks never run out
> 합은 끝없이 커진다 || The sum grows without limit
^ 4권이면 {1|2} + {1|4} + {1|6} + {1|8} = {25|24}. 1보다 크니 맨 위 책은 책상 밖으로 완전히 나가요. // Four books: {1|2} + {1|4} + {1|6} + {1|8} = {25|24}, more than 1, so the top book is entirely past the edge.
? 1 + {1|2} + {1|3} + … 에서 분모가 2의 거듭제곱인 항만 남기면? // What if you keep only the terms whose bottoms are powers of 2?
> 1 + {1|2} + {1|4} + {1|8} + … = 2 :: 같은 0으로 가는 항이라도 빠르게 작아지면 합이 있다 // Terms that shrink fast enough do have a finite sum
? 처음 2^10항의 합은 적어도 얼마일까요? // At least how large is the sum of the first 2^10 terms?
> 1 + {1|2} + (덩어리 9개 × {1|2}) || 1 + {1|2} + (9 blocks × {1|2})
> 1 + 10 × {1|2} = 6 :: 1024항을 더해도 겨우 7.5쯤. 아주 느리게 커진다 // With 1024 terms the real sum is only about 7.5. It grows very slowly
! 더하는 항이 0으로 가니 합은 어떤 수에 다가간다 :: 항이 0으로 가는 것은 필요조건일 뿐이다 // The terms go to 0, so the sum settles :: That is necessary, but not enough
* 0으로 가는 것만으로는 모자란다. 얼마나 빨리 가느냐가 합을 정한다. // Going to 0 is not enough. How fast you go decides the sum.
---
: 책을 여러 권 쌓아서 책상 밖으로 내밀어 봐요. 풀도 못도 없이요. // Stack some books and lean them out over the edge of a desk. No glue, no nails.
? 맨 위 책을 책상 밖으로 완전히 내보낼 수 있을까요? // Can the top book end up completely past the edge?
: 비결은 위에서부터 생각하는 거예요. 한 권이면 딱 절반까지 나가요. // The trick is to think from the top down. One book can reach out by exactly half.
$ {1|2} + {1|4} + {1|6} + {1|8} :: 그다음은 사분의 일, 육분의 일, 팔분의 일씩 더 나가요. // The next ones add a quarter, a sixth, an eighth.
$ {25|24} :: 네 권이면 벌써 한 권 길이를 넘어요. // With four, you are already past the length of a book.
? 점점 조금씩만 늘어나는데, 언젠가 멈추지 않을까요? // The gains keep shrinking. Will it not stop somewhere?
$ {1|3} + {1|4} > {1|2} :: 묶어 보면 이분의 일보다 큰 덩어리가 끝없이 나와요. 멈추지 않아요. // Group the terms and blocks bigger than one half keep coming forever. It never stops.
: 이것이 조화급수예요. 다만 책 두 권 길이만큼 나가려면 서른한 권이나 필요해요. 끝없이 커지지만 아주 느리답니다. // This is the harmonic series. But to reach two book lengths you already need thirty-one books. It grows forever, only very slowly.
# 앞면이 나올 때까지, 끝없는 합 n ÷ 2^n // Until heads appears: the sum of n over 2^n
@ tb; {1|2},{1|4},{1|8},{1|16},…/ ,{1|4},{1|8},{1|16},…/ , ,{1|8},{1|16},…/ , , ,{1|16},… :: 세로로 더하면 {n|2^n}, 가로로 더하면 차례로 1, {1|2}, {1|4}, {1|8} // Columns add to {n|2^n}. Rows add to 1, {1|2}, {1|4}, {1|8}
k 1,6
~ 동전을 앞면이 나올 때까지 던져요. 평균 몇 번이나 던질까요? 식으로 쓰면 끝없는 합이 되는데, 공비가 없어서 공식이 통하지 않아요. // You flip a coin until heads appears. How many flips on average? It is an endless sum, but it is not geometric, so the formula does not apply.
? {1|2} + {2|4} + {3|8} + {4|16} + … + {n|2^n} + …의 합을 구하세요. // Find the sum {1|2} + {2|4} + {3|8} + {4|16} + … + {n|2^n} + ….
- 전체를 S라 하고 공비 {1|2} 을 곱해 한 칸 밀어 뺀다 // Call the sum S, multiply by {1|2}, shift by one place and subtract
- {n|2^n} 이 0으로 가는지도 확인한다 // Check that {n|2^n} goes to 0
> S = {1|2} + {2|4} + {3|8} + {4|16} + …
> {1|2}S = {1|4} + {2|8} + {3|16} + …
> S − {1|2}S = {1|2} + {1|4} + {1|8} + … = 1 :: 등비급수만 남는다 // Only a geometric series remains
> S = 2 :: 평균 2번 // Two flips on average
^ 5번째 항까지 더하면 0.5 + 0.5 + 0.375 + 0.25 + 0.15625 = 1.78125. 2로 다가가고 있어요. // Five terms give 0.5 + 0.5 + 0.375 + 0.25 + 0.15625 = 1.78125, heading for 2.
? {1|3} + {2|9} + {3|27} + …의 합은? // What is {1|3} + {2|9} + {3|27} + …?
> S − {1|3}S = {1|3} + {1|9} + … = {1|2}
> S = {1|2} ÷ {2|3} = {3|4}
? n번째에 처음 앞면이 나오면 2^n달러를 주는 게임이 있어요. 받는 돈의 기댓값은? // A game pays $2^n if the first heads comes on flip n. What is the expected payout?
> 2 × {1|2} + 4 × {1|4} + 8 × {1|8} + … = 1 + 1 + 1 + …
> 끝없이 커진다 || It has no limit :: 상트페테르부르크의 역설. 하지만 절반은 2달러만 받는다 // The St Petersburg paradox. Yet half the time you win only $2
! 끝없이 더하니 합은 구할 수 없다 :: 항이 충분히 빨리 작아지면 합은 정해진 수에 다가간다 // Endless adding can have no answer :: If the terms shrink fast enough, the sum approaches a fixed number
* 공비를 곱해 한 칸 밀고 빼면, 복잡한 합이 등비급수로 바뀐다. // Multiply by the ratio, shift, subtract, and a messy sum turns geometric.
---
: 앞면이 나올 때까지 동전을 던져요. 운이 좋으면 한 번, 나쁘면 열 번도 던지겠죠. // Flip a coin until you see heads. With luck it takes one flip, without luck perhaps ten.
? 평균은 몇 번일까요? // What is the average?
$ 1 × {1|2} + 2 × {1|4} + 3 × {1|8} + … :: 한 번일 확률은 이분의 일, 두 번일 확률은 사분의 일. 이렇게 끝없이 더해요. // One flip has chance one half, two flips one quarter, and so on forever.
: 공비가 일정하지 않아서 공식을 바로 쓸 수 없어요. // The ratio is not constant, so no ready formula fits.
$ {1|2}S :: 그래서 전체를 반으로 줄이고 한 칸 옆으로 밀어요. // So halve the whole sum and slide it over by one place.
: 원래 것에서 빼면 어려운 부분이 모두 사라지고 등비급수만 남아요. // Subtract it from the original. Everything awkward cancels, and a geometric series is left.
$ S = 2 :: 답은 딱 이. 평균 두 번이면 앞면이 나와요. // The answer is exactly two. On average, heads takes two flips.
: 확률이 이분의 일이면 평균 두 번, 육분의 일이면 여섯 번. 역수라는 규칙이 여기서 나와요. // Chance one half, two tries. Chance one sixth, six tries. This is where the reciprocal rule comes from.
`;

  W.h3u5 = `
# e^π와 π^e, 누가 더 클까? // Which is bigger: e^π or π^e?
@ gr; -0.5,8.6,-0.42,0.5; s0.75,-0.3836,0.877,-0.1489,1.005,0.005,1.133,0.1099,1.26,0.1834,1.387,0.236,1.515,0.2742,1.643,0.3021,1.77,0.3226,1.898,0.3376,2.025,0.3484,2.152,0.3562,2.28,0.3615,2.407,0.3649,2.535,0.3669,2.663,0.3678,2.79,0.3678,2.917,0.367,3.045,0.3657,3.172,0.3639,3.3,0.3618,3.428,0.3594,3.555,0.3568,3.683,0.354,3.81,0.3511,3.938,0.3481,4.065,0.345,4.193,0.3419,4.32,0.3387,4.447,0.3355,4.575,0.3324,4.703,0.3292,4.83,0.3261,4.958,0.3229,5.085,0.3198,5.213,0.3168,5.34,0.3137,5.468,0.3107,5.595,0.3078,5.723,0.3048,5.85,0.302,5.978,0.2991,6.105,0.2963,6.232,0.2936,6.36,0.2909,6.487,0.2882,6.615,0.2856,6.743,0.283,6.87,0.2805,6.998,0.278,7.125,0.2756,7.253,0.2732,7.38,0.2708,7.508,0.2685,7.635,0.2662,7.763,0.264,7.89,0.2618,8.018,0.2596,8.145,0.2575,8.273,0.2554,8.4,0.2534; p2.718,0.368; p3.1416,0.3644; d2.718,0,2.718,0.368; x1; n2.7,-0.07,e; n3.5,0.43,x = π; x5 :: y = {ln x|x} 의 그래프. x = e에서 가장 높다 // The graph of y = {ln x|x}, highest at x = e
k 1,3
~ e는 약 2.718, π는 약 3.142. 두 수로 만든 e^π와 π^e는 모두 23쯤이에요. 계산기 없이 누가 큰지 알 수 있을까요? // e is about 2.718 and π is about 3.142. Both e^π and π^e come to about 23. Can you tell which is larger without a calculator?
? 함수 f(x) = {ln x|x} 를 이용해 e^π와 π^e의 크기를 비교하세요. // Use the function f(x) = {ln x|x} to compare e^π and π^e.
- 양변에 로그를 취하면 같은 함수의 두 값을 비교하는 문제가 된다 // Take logs, and it becomes a comparison of two values of one function
- f의 최댓값을 미분으로 찾는다 // Use the derivative to find the maximum of f
> e^π ? π^e → π ln e ? e ln π → {ln e|e} ? {ln π|π}
> f′(x) = {1 − ln x|x^2} :: 몫의 미분 // The quotient rule
> x < e에서 증가, x > e에서 감소 || Rises for x < e, falls for x > e
> f(e) > f(π) → {ln e|e} > {ln π|π}
> e^π > π^e
^ 실제로 e^π = 23.14…, π^e = 22.45…예요. // In fact e^π = 23.14… and π^e = 22.45….
? 2^x = x^2의 양수인 해는 모두 몇 개일까요? // How many positive solutions does 2^x = x^2 have?
> {ln 2|2} = {ln x|x}
> x = 2, x = 4 :: f는 e의 왼쪽과 오른쪽에서 같은 값을 한 번씩 갖는다. 그래서 두 개뿐 // f takes the value once on each side of e, so only these two
? 합이 10인 양수들의 곱을 가장 크게 하려면 몇 개로 똑같이 나누어야 할까요? // To make the product of positive numbers with sum 10 as large as possible, into how many equal parts should you split 10?
> ({10|n})^n → ln = n ln {10|n} = 10 f({10|n}) :: 조각의 크기가 e에 가까울수록 크다 // Bigger as each part gets closer to e
> n = 4 → 2.5^4 ≈ 39.06, n = 3 → 37.04 :: 4개 // 4 parts
! 밑이 큰 쪽이 크니 π^e :: 밑과 지수가 함께 바뀐다. 둘 다 e보다 크거나 같으면 e에 가까운 밑 쪽이 크다 // The larger base wins, so π^e :: Both base and exponent change. From e upward, the base closer to e wins
* 크기 비교가 어려우면 하나의 함수의 두 값으로 바꾼다. // When a comparison is hard, turn it into two values of one function.
---
: 이의 파이 제곱과 파이의 이 제곱. 하나는 지수가 크고 하나는 밑이 커요. // One has the bigger exponent, the other has the bigger base: e to the pi, and pi to the e.
? 계산기 없이 어떻게 비교할까요? // How can we compare them without a calculator?
: 로그를 취하고 나누면, 두 수가 똑같은 모양의 식이 돼요. // Take logs and divide, and both sides take the same shape.
$ {ln e|e}, {ln π|π} :: 함수 하나에 이를 넣은 값과 파이를 넣은 값이에요. // One function, once with e put in and once with pi.
$ f′(x) = {1 − ln x|x^2} :: 미분해 보면 엑스가 이일 때 꼭대기예요. // Differentiate, and the peak is at x equals e.
: 파이는 꼭대기를 지나 내려가는 길에 있어요. // Pi sits just past the peak, on the way down.
$ e^π > π^e :: 그래서 이의 파이 제곱이 더 커요. // So e to the pi is the larger.
: 파이가 아니라 어떤 양수를 넣어도 마찬가지예요. 꼭대기는 언제나 이니까요. // Put any other positive number in place of pi and e still wins. The peak is always at e.
# 사다리는 모퉁이를 돌 수 있을까? // Can the ladder turn the corner?
@ gr; -1.5,11.5,-0.8,12.8; =; !; s0,12.4,0,0,11,0; s1,12.4,1,8,11,8; d0,10,5,0; p1,8; n0.5,11.4,1; n9.6,4,8; n4.7,4.6,L; n3.4,0.95,θ :: 점선이 사다리. 안쪽 모퉁이에 닿는 순간 // The dashed line is the ladder, just touching the inner corner
k 3,4,5
~ 폭이 8 m인 복도에서 폭이 1 m인 복도로 꺾어지는 모퉁이가 있어요. 수평으로 든 사다리는 얼마나 길어도 지나갈 수 있을까요? // A corridor 8 m wide turns into one 1 m wide. How long a ladder, held level, can get around the corner?
? 폭이 a = 1, b = 8인 두 복도가 직각으로 만날 때, 안쪽 모퉁이에 닿으며 두 바깥벽 사이에 걸친 선분의 길이의 최솟값을 구하세요. // Corridors of widths a = 1 and b = 8 meet at a right angle. Find the least length of a segment touching the inner corner and reaching both outer walls.
- 가장 좁은 순간이 사다리의 길이를 정한다. 최솟값을 찾는 문제이다 // The tightest moment sets the limit, so look for a minimum
- 벽과 이루는 각 θ로 길이를 나타낸다 // Write the length with the angle θ to the wall
> L(θ) = {1|cos θ} + {8|sin θ} :: 모퉁이에서 두 벽까지의 길이의 합 // Two pieces, one from the corner to each wall
> L′(θ) = {sin θ|cos^2 θ} − {8 cos θ|sin^2 θ} = 0
> sin^3 θ = 8 cos^3 θ → tan θ = 2
> cos θ = {1|√(5)}, sin θ = {2|√(5)}
> L = √(5) + 4√(5) = 5√(5) :: 약 11.18 m // About 11.18 m
^ θ를 조금 바꾸어 tan θ = 1이면 9√(2), 약 12.73. 정말 더 길어요. // At tan θ = 1 the length is 9√(2), about 12.73, which is indeed longer.
? 두 복도의 폭이 모두 2 m이면? // What if both corridors are 2 m wide?
> tan^3 θ = 1 → θ = 45°
> {2|cos 45°} + {2|sin 45°} = 4√(2) :: 약 5.66 m // About 5.66 m
? 울타리(높이 8 m)가 건물에서 1 m 떨어져 있어요. 울타리 너머로 건물에 기대는 가장 짧은 사다리는? // A fence 8 m high stands 1 m from a building. What is the shortest ladder that clears the fence and leans on the building?
> L = {8|sin θ} + {1|cos θ} :: 똑같은 식 // The same formula
> 5√(5)
! 최솟값을 구했으니 5√(5)보다 긴 사다리만 지나간다 :: 가장 좁은 자리의 길이가 5√(5)이므로 그보다 짧거나 같아야 지나간다 // The minimum is 5√(5), so only longer ladders pass :: The tightest spot allows 5√(5), so the ladder must be that long or shorter
* 지나갈 수 있는 가장 긴 것 = 길을 막는 길이의 최솟값. // The longest thing that fits equals the smallest gap along the way.
---
: 이사하는 날, 긴 사다리를 들고 복도 모퉁이를 돌아야 해요. 걸리지 않을까요? // It is moving day, and a long ladder has to go round a corner. Will it jam?
? 얼마나 긴 사다리까지 돌 수 있을까요? // How long can the ladder be?
: 모퉁이를 도는 동안 사다리에게 주어진 길이는 각도에 따라 계속 바뀌어요. // As you turn, the room available keeps changing with the angle.
$ L(θ) = {1|cos θ} + {8|sin θ} :: 안쪽 모퉁이에서 양쪽 벽까지, 두 조각의 합이에요. // It is two pieces, from the inner corner to each wall.
: 가장 좁은 순간을 무사히 지나면 끝까지 지나갈 수 있어요. 그래서 최솟값을 찾아요. // Survive the tightest moment and you are through. So we look for the minimum.
$ tan θ = 2 :: 미분해서 영이 되는 곳은 탄젠트가 이일 때예요. // The derivative is zero where the tangent is two.
$ 5√(5) ≈ 11.18 :: 십일 미터가 조금 넘어요. 이보다 짧으면 지나가요. // A little over eleven metres. Anything shorter gets through.
: 가장 큰 것을 묻는데 최솟값을 구했어요. 질문을 뒤집어 보는 것이 비결이었답니다. // We were asked for the longest and found it with a minimum. The trick was to turn the question around.
`;

  W.h3u6 = `
# 채울 수는 있지만 칠할 수는 없는 나팔 // The horn you can fill but never paint
@ gr; -0.6,8.6,-1.25,1.25; J1,8.4|H1; J1,8.4|H-1; d1,-1,1,1; x1 :: y = {1|x} (x ≥ 1)을 x축을 중심으로 돌린 나팔. 오른쪽으로 끝없이 이어진다 // y = {1|x} (x ≥ 1) spun around the x-axis: a horn that never ends
k 1,5
~ 끝없이 길어지는 나팔이 있어요. 물감 π만큼이면 속을 가득 채울 수 있는데, 겉을 칠하려면 물감이 끝없이 필요해요. 말이 될까요? // Here is a horn that goes on forever. A volume π of paint fills it, yet painting its surface would need endless paint. How can that be?
? 곡선 y = {1|x} (1 ≤ x ≤ t)을 x축을 중심으로 돌린 입체의 부피 V(t)와, 곡선 아래의 넓이 A(t)를 구하고 t → ∞일 때를 비교하세요. // Spin y = {1|x} (1 ≤ x ≤ t) around the x-axis. Find the volume V(t) and the area A(t) under the curve, and compare them as t → ∞.
- 단면은 반지름이 {1|x} 인 원이다 // Each cross-section is a circle of radius {1|x}
- 겉넓이는 옆에서 본 넓이보다 크다 // The surface is larger than the area you see from the side
> V(t) = π∫[1, t] {1|x^2} dx = π(1 − {1|t})
> t → ∞ → V → π :: 정해진 값에 다가간다 // It approaches a fixed value
> A(t) = ∫[1, t] {1|x} dx = ln t
> t → ∞ → ln t → ∞ :: 끝없이 커진다 // It grows without limit
> 겉넓이 > 2πA(t) → ∞ || Surface > 2πA(t) → ∞ :: 둘레 {2π|x} 를 따라 더한 것보다 크다 // It exceeds the sum of the circumferences {2π|x}
^ t = 100이면 부피는 0.99π로 거의 다 찼는데 A는 ln 100 = 4.6…. t = 10000이면 9.2…로 계속 커져요. // At t = 100 the volume is already 0.99π while A is ln 100 = 4.6…. At t = 10000, A is 9.2… and still rising.
? y = {1|x^2} (x ≥ 1)의 아래 넓이는 어떻게 될까요? // What about the area under y = {1|x^2} for x ≥ 1?
> ∫[1, t] {1|x^2} dx = 1 − {1|t} → 1 :: 끝없이 길어도 넓이는 1 // Endlessly long, yet the area is 1
? y = e^(−x) (x ≥ 0)를 x축을 중심으로 돌리면 부피는? // Spin y = e^(−x) (x ≥ 0) around the x-axis. What is the volume?
> π∫[0, t] e^(−2x) dx = {π|2}(1 − e^(−2t)) → {π|2}
! 끝없이 긴 입체는 부피도 끝이 없다 :: 충분히 빨리 가늘어지면 부피는 정해진 값에 다가간다 // An endless solid must have endless volume :: If it thins out fast enough, the volume settles
* 끝없이 이어져도, 얼마나 빨리 작아지는지가 합을 정한다. // Even when something never ends, how fast it shrinks decides the total.
---
: 천육백사십일년, 토리첼리는 이상한 나팔을 생각해 냈어요. 길이가 끝이 없는 나팔이에요. // In sixteen forty-one Torricelli thought of a strange horn, one whose length never ends.
? 끝없이 긴 나팔에 물을 가득 채우려면 물이 끝없이 필요할까요? // Would it take endless water to fill it?
$ V = π(1 − {1|t}) :: 단면인 원의 넓이를 적분하면 이렇게 돼요. // Integrate the circular cross-sections and you get this.
: 티가 아무리 커져도 파이를 넘지 못해요. 물 한 통이면 가득 차요. // However large t grows, it never passes pi. One bucket fills it.
$ A = ln t :: 그런데 옆모습의 넓이는 로그예요. 느리지만 끝없이 커지죠. // But the area seen from the side is a logarithm. Slowly, it grows forever.
? 채울 수는 있는데 칠할 수는 없다니, 어떻게 된 걸까요? // You can fill it but not paint it. What is going on?
: 진짜 물감에는 두께가 있어요. 나팔이 물감 알갱이보다 가늘어지면 칠이 들어갈 수 없죠. // Real paint has thickness. Where the horn is narrower than a drop, no paint can enter.
: 수학의 면에는 두께가 없어요. 그래서 넓이와 부피는 전혀 다른 이야기를 할 수 있답니다. // A mathematical surface has none. So area and volume are free to tell completely different stories.
# 22 ÷ 7이 π보다 크다는 것을 적분으로 // Proving that 22/7 is more than π
@ gr; -0.12,1.2,-0.0007,0.0036; s0,0,0.025,4e-7,0.05,0.0000051,0.075,0.000023,0.1,0.000065,0.125,0.0001409,0.15,0.0002585,0.175,0.0004216,0.2,0.0006302,0.225,0.00088,0.25,0.0011633,0.275,0.001469,0.3,0.0017842,0.325,0.0020948,0.35,0.0023864,0.375,0.0026455,0.4,0.0028601,0.425,0.0030208,0.45,0.0031204,0.475,0.0031554,0.5,0.003125,0.525,0.0030317,0.55,0.0028809,0.575,0.0026802,0.6,0.0024395,0.625,0.0021699,0.65,0.0018831,0.675,0.0015911,0.7,0.0013052,0.725,0.0010357,0.75,0.000791,0.775,0.0005776,0.8,0.0003996,0.825,0.0002585,0.85,0.0001534,0.875,0.0000811,0.9,0.0000362,0.925,0.0000125,0.95,0.0000027,0.975,2e-7,1,0; x0.5; x1 :: 아주 얇은 언덕의 넓이가 바로 {22|7} − π // The area of this very thin hill is exactly {22|7} − π
k 1,4
~ {22|7} = 3.142857…은 π와 아주 가까워요. 그런데 π보다 클까요, 작을까요? 소수를 외우지 않고 증명할 수 있어요. // {22|7} = 3.142857… is very close to π. Is it larger or smaller? You can prove the answer without knowing any decimals.
? ∫[0, 1] {x^4(1 − x)^4|1 + x^2} dx의 값을 구하고, {22|7} > π임을 보이세요. // Evaluate ∫[0, 1] {x^4(1 − x)^4|1 + x^2} dx and use it to show {22|7} > π.
- 분자를 분모로 나누어 다항식과 나머지로 쪼갠다 // Divide to get a polynomial and a remainder
- {1|1 + x^2} 의 적분은 x = tan θ로 놓는다 // For {1|1 + x^2} substitute x = tan θ
> {x^4(1 − x)^4|1 + x^2} = x^6 − 4x^5 + 5x^4 − 4x^2 + 4 − {4|1 + x^2}
> ∫[0, 1] (x^6 − 4x^5 + 5x^4 − 4x^2 + 4) dx = {1|7} − {2|3} + 1 − {4|3} + 4 = {22|7}
> ∫[0, 1] {1|1 + x^2} dx = ∫[0, {π|4}] 1 dθ = {π|4} :: dx = (1 + tan^2 θ) dθ
> 값 = {22|7} − π || Value = {22|7} − π
> 0 < x < 1에서 식이 양수 → {22|7} − π > 0 || The integrand is positive for 0 < x < 1 → {22|7} − π > 0
^ x = 1을 넣어 보면 왼쪽은 0, 오른쪽은 1 − 4 + 5 − 4 + 4 − 2 = 0. 나눗셈이 맞아요. // At x = 1 the left side is 0 and the right is 1 − 4 + 5 − 4 + 4 − 2 = 0. The division checks.
? 1 + x^2이 1과 2 사이인 것을 이용해 {22|7} − π의 범위를 구하세요. (∫[0, 1] x^4(1 − x)^4 dx = {1|630}) // Since 1 + x^2 lies between 1 and 2, bound {22|7} − π. (∫[0, 1] x^4(1 − x)^4 dx = {1|630})
> {1|1260} < {22|7} − π < {1|630}
> 3.1412 < π < 3.1421 :: 적분만으로 소수점 아래 두 자리까지 알아냈다 // Two decimals of π from an integral alone
? ∫[0, 1] √(1 − x^2) dx를 x = sin θ로 놓아 구하세요. // Evaluate ∫[0, 1] √(1 − x^2) dx with x = sin θ.
> ∫[0, {π|2}] cos^2 θ dθ = {π|4} :: 반지름이 1인 원의 4분의 1 // A quarter of the unit circle
! 3.142857 > 3.141592이니 증명 끝 :: π의 소수를 어떻게 알았는지가 빠졌다. 적분은 π의 값을 몰라도 증명한다 // 3.142857 > 3.141592, so it is proved :: That assumes you know the digits of π. The integral needs no such knowledge
* 양수인 함수의 적분은 양수. 이 단순한 사실이 부등식을 증명한다. // The integral of a positive function is positive. That simple fact proves an inequality.
---
: 파이 대신 칠분의 이십이를 쓰기도 해요. 아주 가까우니까요. // People often use twenty-two sevenths in place of pi. It is very close.
? 그럼 정확히 어느 쪽이 더 클까요? // But which of them is larger?
: 이상하게 생긴 적분 하나가 답을 줘요. // One odd-looking integral gives the answer.
$ {x^4(1 − x)^4|1 + x^2} :: 영과 일 사이에서 이 식은 언제나 양수예요. 넓이도 당연히 양수죠. // Between zero and one this is always positive, so the area under it is positive too.
: 이제 나눗셈을 해서 하나씩 적분해 봐요. // Now divide it out and integrate piece by piece.
$ {22|7} − π :: 앞의 다항식에서 칠분의 이십이가, 나머지에서 파이가 나왔어요. // The polynomial part gives twenty-two sevenths, and the remainder gives pi.
: 넓이가 양수이니 칠분의 이십이가 파이보다 커요. 증명 끝! // The area is positive, so twenty-two sevenths is greater than pi. Done!
: 언덕의 높이가 천분의 삼밖에 안 돼요. 두 수가 그만큼 가깝다는 뜻이기도 하죠. // The hill is only about three thousandths high. That is another way to see how close the two numbers are.
`;

  W.h3u7 = `
# 종이를 접으면 나타나는 포물선 // Folding paper into a parabola
@ gr; -5,5,-1.7,5; =; !; P0.25,0,0; d-4.8,-1,4.8,-1; p0,1,F; s-0.5,-1.5,3.4,2.4; p2,-1,Q; p2,1,P; d0,1,2,-1; d2,1,2,-1; n-3.6,-1.45,l :: Q를 F에 겹쳐 접으면 접은 선이 포물선에 접한다 // Fold Q onto F, and the crease touches the parabola
k 1,4
~ 종이에 점 F를 찍고, 아래 가장자리의 점이 F에 닿도록 접었다 펴요. 여러 번 되풀이하면 접은 선들 사이로 포물선이 저절로 떠올라요! // Mark a point F on paper. Fold so that a point of the bottom edge lands on F, unfold, repeat. A parabola appears among the creases by itself!
? F(0, 1)이고 가장자리가 y = −1일 때, 가장자리 위의 점 Q(2a, −1)을 F에 겹쳐 접은 선의 방정식을 구하고, 이 선이 포물선 x^2 = 4y에 접함을 보이세요. // Let F be (0, 1) and the edge y = −1. Q(2a, −1) on the edge is folded onto F. Find the crease and show that it is tangent to x^2 = 4y.
- 접은 선은 FQ의 수직이등분선이다 // The crease is the perpendicular bisector of FQ
- 포물선의 식과 연립하여 중근을 확인한다 // Solve with the parabola and look for a double root
> 중점 (a, 0), FQ의 기울기 −{1|a} || Midpoint (a, 0), slope of FQ −{1|a}
> y = a(x − a) :: 수직이므로 기울기 a // Perpendicular, so the slope is a
> {x^2|4} = ax − a^2 → x^2 − 4ax + 4a^2 = 0
> (x − 2a)^2 = 0 :: 중근. 접점은 (2a, a^2), 곧 Q의 바로 위 // A double root. The contact point (2a, a^2) is directly above Q
^ a = 1이면 접은 선은 y = x − 1, 접점은 (2, 1)이에요. 그림과 같아요. // For a = 1 the crease is y = x − 1 and it touches at (2, 1), as in the picture.
? 왜 접점 P에서 PF = PQ일까요? // Why is PF = PQ at the contact point P?
> P는 FQ의 수직이등분선 위의 점 || P lies on the perpendicular bisector of FQ :: 그래서 초점과 준선에서 같은 거리. 포물선의 정의 그대로 // So it is equally far from focus and directrix, which is the definition
? 가장자리 대신 원을 쓰고, F를 원 안에 두면 어떤 곡선이 나올까요? (중심 O, 반지름 r) // Use a circle instead of an edge, with F inside it (centre O, radius r). What curve appears?
> PF = PQ, OP + PQ = r
> OP + PF = r :: 두 점까지의 거리의 합이 일정하다. 타원! // Constant sum of distances: an ellipse!
! 접은 선들이 모여 포물선 위의 점을 만든다 :: 접은 선은 포물선의 접선이다. 곡선은 접선들이 감싼 모양이다 // The creases lie along the parabola :: Each crease is a tangent. The curve is the shape they wrap around
* 점 하나와 선 하나, 그리고 접기. 이것만으로 포물선이 된다. // One point, one line and a fold. That is all a parabola needs.
---
: 종이 한 장과 연필만 준비하세요. 아래쪽 가장자리 가까이에 점을 하나 찍어요. // Get a sheet of paper and a pencil. Mark one point near the bottom edge.
: 가장자리의 한 점이 그 점에 닿도록 접었다가 펴요. 자리를 옮겨 가며 스무 번쯤 해 봐요. // Fold so that a spot on the edge touches the point, then unfold. Move along and do it about twenty times.
? 접은 자국 사이로 무엇이 보이나요? // What do you see among the creases?
: 매끄러운 포물선이에요. 곡선은 하나도 그리지 않았는데 말이에요. // A smooth parabola, though you never drew a curve.
$ y = a(x − a) :: 접은 선의 식은 이렇게 간단해요. 두 점의 한가운데를 수직으로 지나는 선이죠. // The crease has this simple equation. It crosses halfway between the two points at a right angle.
$ (x − 2a)^2 = 0 :: 포물선과 연립하면 중근이 나와요. 딱 한 점에서 닿는다는 뜻이에요. // Solve it with the parabola and you get a double root. They touch at just one point.
: 그러니 접은 선은 모두 포물선의 접선이에요. // So every crease is a tangent.
: 가장자리를 원으로 바꾸면 타원이, 점을 원 밖에 두면 쌍곡선이 나와요. 이차곡선 세 형제가 종이접기로 모두 만들어진답니다. // Use a circle for the edge and you get an ellipse. Put the point outside and you get a hyperbola. All three conics can be folded.
# 숫자 하나로 정해지는 세 곡선, 이심률 // One number, three curves: eccentricity
@ gr; -4,4.4,-3.9,3.9; =; !; d-3,-3.8,-3,3.8; O1,0,2,1.732; p0,0,F; s0.66,3.6,0.382,3.36,0.122,3.12,-0.118,2.88,-0.338,2.64,-0.54,2.4,-0.722,2.16,-0.886,1.92,-1.03,1.68,-1.154,1.44,-1.26,1.2,-1.346,0.96,-1.414,0.72,-1.462,0.48,-1.49,0.24,-1.5,0,-1.49,-0.24,-1.462,-0.48,-1.414,-0.72,-1.346,-0.96,-1.26,-1.2,-1.154,-1.44,-1.03,-1.68,-0.886,-1.92,-0.722,-2.16,-0.54,-2.4,-0.338,-2.64,-0.118,-2.88,0.122,-3.12,0.382,-3.36,0.66,-3.6; s-1.074,3.7,-1.176,3.453,-1.275,3.207,-1.369,2.96,-1.46,2.713,-1.545,2.467,-1.625,2.22,-1.698,1.973,-1.765,1.727,-1.825,1.48,-1.877,1.233,-1.92,0.987,-1.955,0.74,-1.98,0.493,-1.995,0.247,-2,0,-1.995,-0.247,-1.98,-0.493,-1.955,-0.74,-1.92,-0.987,-1.877,-1.233,-1.825,-1.48,-1.765,-1.727,-1.698,-1.973,-1.625,-2.22,-1.545,-2.467,-1.46,-2.713,-1.369,-2.96,-1.275,-3.207,-1.176,-3.453,-1.074,-3.7; n2.9,2.2,e = 0.5; n2.2,3.05,e = 1; n-2,3.4,2 :: 점선은 x = −3. 안쪽부터 e = 0.5, 1, 2인 곡선 // The dashed line is x = −3. From the inside: e = 0.5, 1 and 2
k 1,2,3
~ 행성은 타원, 던진 공은 포물선, 태양을 스쳐 다시 오지 않는 혜성은 쌍곡선. 세 곡선이 사실은 숫자 하나만 다른 같은 가족이에요. // Planets follow ellipses, thrown balls follow parabolas, and comets that never return follow hyperbolas. The three are one family, told apart by a single number.
? 초점 F(0, 0)까지의 거리가 직선 x = −d까지의 거리의 e배인 점 P(x, y)가 그리는 도형을 e = {1|2}, d = 3일 때 구하세요. // P(x, y) moves so that its distance to the focus F(0, 0) is e times its distance to the line x = −d. Find its path for e = {1|2}, d = 3.
- 정의를 그대로 식으로 쓰고 제곱한다 // Write the definition as an equation and square it
- 완전제곱식으로 고쳐 모양을 본다 // Complete the square and read the shape
> √(x^2 + y^2) = {1|2}(x + 3)
> 4x^2 + 4y^2 = x^2 + 6x + 9
> 3(x − 1)^2 + 4y^2 = 12
> {(x − 1)^2|4} + {y^2|3} = 1 :: 타원. 중심 (1, 0), a = 2, c = 1 // An ellipse with centre (1, 0), a = 2, c = 1
> {c|a} = {1|2} = e :: 이심률이 바로 그 배수이다 // The eccentricity is that same multiple
^ 타원 위의 점 (3, 0)에서 F까지 3, 직선 x = −3까지 6. 정말 절반이에요. // From (3, 0) on the ellipse it is 3 to F and 6 to x = −3. Exactly half.
? e = 1이면 어떤 곡선일까요? (d = 3) // Which curve do you get for e = 1? (d = 3)
> x^2 + y^2 = (x + 3)^2
> y^2 = 6x + 9 :: 포물선 // A parabola
? 지구 궤도는 a = 1억 4960만 km, e = 0.0167이에요. 태양에 가장 가까울 때와 가장 멀 때의 거리의 차는? // Earth's orbit has a = 149.6 million km and e = 0.0167. By how much do its greatest and least distances from the Sun differ?
> (a + c) − (a − c) = 2c = 2ae
> 2 × 149.6 × 0.0167 ≈ 5.0 :: 약 500만 km. 그래도 계절의 까닭은 거리가 아니라 자전축의 기울기이다 // About 5 million km. Yet the seasons come from Earth's tilt, not from distance
! 이심률이 클수록 큰 타원이다 :: 이심률은 크기가 아니라 납작한 정도이다. 0이면 원, 1에 가까우면 길쭉하다 // A bigger eccentricity means a bigger ellipse :: It measures flatness, not size. 0 is a circle, and near 1 is long and thin
* e < 1 타원, e = 1 포물선, e > 1 쌍곡선. // e < 1 ellipse, e = 1 parabola, e > 1 hyperbola.
---
: 타원, 포물선, 쌍곡선. 정의가 셋 다 달라서 외우기 힘들었죠? // Ellipse, parabola, hyperbola. Three different definitions to remember, right?
? 하나로 묶을 수는 없을까요? // Could one definition cover them all?
: 점 하나와 직선 하나를 놓아요. 점까지의 거리가 직선까지의 거리의 몇 배인지만 정하는 거예요. // Take one point and one line. Just decide how many times farther, or nearer, the point should be.
$ e = 1 :: 똑같으면 우리가 아는 포물선이에요. // If the distances are equal, it is our old friend the parabola.
$ e = {1|2} :: 절반으로 하면 점 쪽으로 오므라들어 닫혀요. 타원이죠. // Make it half and the curve bends in around the point and closes. An ellipse.
$ e = 2 :: 두 배로 하면 벌어져서 두 갈래로 나뉘어요. 쌍곡선이에요. // Make it double and it opens out into two branches. A hyperbola.
: 이 배수의 이름이 이심률이에요. 지구는 영 점 영일칠, 거의 원이에요. 핼리 혜성은 영 점 구칠, 아주 길쭉하고요. // That multiple is the eccentricity. Earth's is zero point zero one seven, almost a circle. Halley's comet has zero point nine seven, long and thin.
: 일을 넘는 순간 혜성은 다시 돌아오지 않아요. 숫자 하나가 만남과 헤어짐을 정하는 셈이에요. // Once it passes one, a comet never returns. A single number decides between meeting again and goodbye.
`;

  W.h3u8 = `
# 정육면체를 잘라 정육각형 만들기 // Cutting a cube into a regular hexagon
@ gr; -2.5,2.5,-2.5,2.5; =; !; s0,2,1.732,1,1.732,-1,0,-2,-1.732,-1,-1.732,1,0,2; s0,0,1.732,1; s0,0,-1.732,1; s0,0,0,-2; d0.866,1.5,1.732,0,0.866,-1.5,-0.866,-1.5,-1.732,0,-0.866,1.5,0.866,1.5 :: 꼭짓점 쪽에서 본 정육면체와 단면인 정육각형(점선) // A cube seen from a corner, with the hexagonal cut dashed
k 1,2,4
~ 정육면체의 면은 모두 정사각형이에요. 그런데 칼로 단 한 번만 자르면 단면이 정육각형이 될 수 있어요. 어디를 잘라야 할까요? // Every face of a cube is a square. Yet with one straight cut the section can be a regular hexagon. Where do you cut?
? 한 모서리의 길이가 2인 정육면체에서 꼭짓점 O(0, 0, 0)과 마주 보는 꼭짓점 G(2, 2, 2)를 이은 대각선의 한가운데를 지나고 이 대각선에 수직인 평면으로 자릅니다. 단면의 모양과 넓이를 구하세요. // A cube of edge 2 has opposite vertices O(0, 0, 0) and G(2, 2, 2). Cut it with the plane through the midpoint of OG, perpendicular to OG. Find the shape and area of the section.
- 평면 위의 점은 O와 G에서 같은 거리에 있다 // Points of the plane are equally far from O and G
- 모서리와 만나는 점을 모두 찾는다 // Find every point where it meets an edge
> x^2 + y^2 + z^2 = (x − 2)^2 + (y − 2)^2 + (z − 2)^2 → x + y + z = 3
> (2, 1, 0), (2, 0, 1), (1, 0, 2), (0, 1, 2), (0, 2, 1), (1, 2, 0) :: 여섯 모서리의 중점 // The midpoints of six edges
> 이웃한 두 점 사이의 거리 √(2), 중심 (1, 1, 1)에서의 거리도 모두 √(2) || Neighbours are √(2) apart, and each is √(2) from the centre (1, 1, 1)
> 정육각형, 넓이 6 × {√(3)|4} × 2 = 3√(3) || A regular hexagon with area 6 × {√(3)|4} × 2 = 3√(3)
^ (2, 1, 0)과 (2, 0, 1)의 거리는 √(0 + 1 + 1) = √(2)로 맞아요. // From (2, 1, 0) to (2, 0, 1): √(0 + 1 + 1) = √(2), as claimed.
? 같은 방향으로 x + y + z = 2인 평면으로 자르면? // What if the plane is x + y + z = 2?
> (2, 0, 0), (0, 2, 0), (0, 0, 2) :: 세 꼭짓점을 지난다 // It passes through three vertices
> 한 변이 2√(2)인 정삼각형, 넓이 2√(3) || An equilateral triangle with side 2√(2) and area 2√(3)
? 이 정육각형을 xy평면에 정사영하면 넓이는? // What is the area of the hexagon's projection on the xy-plane?
> (2, 1), (2, 0), (1, 0), (0, 1), (0, 2), (1, 2) → 4 − {1|2} − {1|2} = 3
> cos θ = {3|3√(3)} = {√(3)|3} :: 단면과 밑면이 이루는 각 // The angle between the section and the base
! 정육면체에는 면이 여섯 개이니 어떤 단면도 육각형이다 :: 단면은 삼각형, 사각형, 오각형, 육각형이 될 수 있고, 정육각형은 대각선에 수직이고 한가운데일 때만 나온다 // Six faces, so every section is a hexagon :: Sections can have 3, 4, 5 or 6 sides. The regular hexagon needs the plane perpendicular to a diagonal at its midpoint
* 두 점에서 같은 거리인 점들은 평면을 이룬다. // The points equally far from two given points form a plane.
---
: 치즈가 정육면체 모양이에요. 칼로 한 번만 잘라서 정육각형을 만들어 보라면 어떻게 할까요? // Here is a cube of cheese. Can you make a regular hexagon with a single cut?
? 어디를 잘라야 할까요? // Where would you cut?
: 꼭짓점 하나를 바닥에 대고 반대쪽 꼭짓점이 똑바로 위를 보게 세워요. // Stand it on one corner, with the opposite corner pointing straight up.
: 그리고 딱 가운데 높이에서 수평으로 잘라요. // Then slice level, exactly halfway up.
$ x + y + z = 3 :: 좌표로 쓰면 두 꼭짓점에서 같은 거리인 점들이에요. // In coordinates it is every point equally far from the two corners.
$ (2, 1, 0), (2, 0, 1), (1, 0, 2) :: 만나는 점은 모서리 여섯 개의 한가운데예요. // It meets six edges, each at its midpoint.
: 여섯 점이 모두 가운데에서 같은 거리, 이웃끼리도 같은 거리. 완벽한 정육각형이에요. // All six are the same distance from the centre and from their neighbours. A perfect hexagon.
: 조금 위에서 자르면 삼각형이 되고요. 정사각형뿐인 입체 속에 육각형이 숨어 있었네요. // Cut a little higher and you get a triangle. A solid made only of squares was hiding a hexagon.
# 오렌지를 쌓으면 높이가 얼마일까? // How tall is a pile of oranges?
@ gr; -2.6,2.8,-1.4,3.2; =; !; O-1,0,1,1; O1,0,1,1; O0,1.633,1,1; s-1,0,1,0; s-1,0,0,1.633,1,0; d0,0,0,1.633; n0.3,0.55,h; s-2.3,-1,2.3,-1 :: 옆에서 본 모습. 아래 세 개 위에 하나를 올렸다 // Seen from the side: one ball resting on three
k 2,4,6
~ 시장의 오렌지는 왜 늘 똑같은 모양으로 쌓여 있을까요? 400년 전 케플러는 그것이 가장 빽빽한 방법이라고 믿었어요. 증명에는 400년이 걸렸지요. // Why are oranges always stacked the same way? Four hundred years ago Kepler believed it was the tightest packing possible. Proving it took 400 years.
? 반지름이 1인 공 세 개를 서로 닿게 바닥에 놓고 그 위에 같은 공을 하나 올렸습니다. 바닥에서 꼭대기까지의 높이를 구하세요. // Three balls of radius 1 sit on the floor touching each other, and a fourth rests on top. Find the height from the floor to the very top.
- 서로 닿은 공의 중심 사이의 거리는 2이다 // Centres of touching balls are 2 apart
- 네 중심은 한 모서리가 2인 정사면체를 이룬다 // The four centres form a regular tetrahedron with edge 2
> 밑면의 꼭짓점에서 무게중심까지: {2|3} × √(3) = {2√(3)|3} || From a base vertex to the centroid: {2|3} × √(3) = {2√(3)|3}
> h = √(4 − {4|3}) = √({8|3}) = {2√(6)|3} :: 약 1.633 // About 1.633
> 1 + {2√(6)|3} + 1 = 2 + {2√(6)|3} :: 아래 공의 반지름과 위 공의 반지름을 더한다. 약 3.633 // Add the radius below and above. About 3.633
^ 공을 똑바로 위에 쌓으면 4예요. 오목한 곳에 놓으니 0.37만큼 낮아졌어요. // Stacked straight up it would be 4. Resting in the hollow saves about 0.37.
? 공 네 개를 정사각형으로 놓고 그 위에 하나를 올리면 높이는? // Four balls form a square, and a fifth rests on top. What is the height?
> 정사각형의 대각선의 절반 √(2) → h = √(4 − 2) = √(2) || Half the diagonal is √(2) → h = √(4 − 2) = √(2)
> 2 + √(2) :: 약 3.414. 세 개일 때보다 더 깊이 앉는다 // About 3.414. It sits lower than on three balls
? 세 공과 바닥 사이의 틈에 들어가는 가장 큰 작은 공의 반지름 r는? (바닥에 닿아 있다) // What is the radius r of the largest ball that fits in the gap between the three balls while touching the floor?
> (1 + r)^2 = ({2√(3)|3})^2 + (1 − r)^2 :: 중심 사이의 거리와 높이의 차 // Distance between centres, and difference in height
> 4r = {4|3} → r = {1|3}
! 높이는 중심의 높이의 차 {2√(6)|3} 이다 :: 바닥에서 아래 중심까지 1, 위 중심에서 꼭대기까지 1을 더해야 한다 // The height is just {2√(6)|3}, the gap between centres :: Add 1 below the lower centres and 1 above the upper one
* 공의 문제는 중심을 이어 다면체의 문제로 바꾼다. // Join the centres and a problem about balls becomes one about polyhedra.
---
: 과일 가게에 가면 오렌지가 피라미드처럼 쌓여 있어요. 아무렇게나 쌓은 게 아니에요. // At the market, oranges are piled in pyramids. It is not by accident.
? 세 개 위에 하나를 올리면 높이가 얼마나 될까요? // Put one on top of three. How high does it reach?
: 둥근 공은 다루기 어려우니 중심끼리 선으로 이어요. // Round balls are awkward, so join their centres with lines.
$ 1 + 1 = 2 :: 서로 닿은 공은 중심 사이의 거리가 언제나 이예요. // Touching balls always have centres exactly two apart.
: 네 중심을 모두 이으면 모서리가 이인 정사면체가 나타나요. // Join all four and a regular tetrahedron appears, with every edge equal to two.
$ √(4 − {4|3}) = {2√(6)|3} :: 정사면체의 높이는 피타고라스 정리 한 번이면 돼요. // Its height takes just one use of Pythagoras.
: 여기에 위아래 반지름을 더하면 약 삼 점 육삼. // Add a radius at the bottom and one at the top: about three point six three.
: 케플러는 이렇게 쌓는 것이 가장 빽빽하다고 믿었어요. 이천십사년에야 컴퓨터까지 써서 증명이 확인되었답니다. // Kepler believed no packing is tighter. Only in two thousand fourteen was the proof finally checked, with the help of computers.
`;

  W.h3u9 = `
# 영화 추천은 두 벡터의 각도로 // Movie recommendations are angles between vectors
@ gr; -0.6,6.4,-0.6,6.4; =; s0,0,5,1; s0,0,4,2; s0,0,1,5; p5,1; n5.8,1,나//me; p4,2,민수//Min; p1,5,수아//Sua; x5; y5 :: 가로는 액션, 세로는 로맨스 점수. 각이 작을수록 취향이 비슷하다 // Across: action score. Up: romance score. A smaller angle means more similar taste
k 3,5
~ 영화 앱은 내가 좋아할 영화를 어떻게 알까요? 취향을 벡터로 바꾸고, 나와 각도가 가장 작은 사람을 찾아요. // How does a movie app know what you will like? It turns taste into a vector and finds the person at the smallest angle to you.
? (액션, 로맨스) 점수가 나 (5, 1), 민수 (4, 2), 수아 (1, 5)입니다. 내적으로 두 벡터가 이루는 각의 코사인값을 구해 나와 취향이 더 비슷한 사람을 찾으세요. // (Action, romance) scores: me (5, 1), Min (4, 2), Sua (1, 5). Use the dot product to find the cosine of each angle, and decide whose taste is closer to mine.
- cos θ가 1에 가까울수록 같은 방향이다 // The closer cos θ is to 1, the more they point the same way
- 크기로 나누면 점수를 후하게 주는 버릇이 사라진다 // Dividing by the lengths removes generous scoring
> 나 · 민수 = 5 × 4 + 1 × 2 = 22 || me · Min = 5 × 4 + 1 × 2 = 22
> cos θ = {22|√(26) × √(20)} ≈ 0.965 :: 약 15° // About 15°
> 나 · 수아 = 5 × 1 + 1 × 5 = 10 || me · Sua = 5 × 1 + 1 × 5 = 10
> cos θ = {10|√(26) × √(26)} = {5|13} ≈ 0.385 :: 약 67° // About 67°
> 민수가 더 비슷하다 || Min is closer
^ 그래프에서도 민수의 화살표가 내 화살표 바로 옆에 있어요. // On the graph too, Min's arrow lies right beside mine.
? 지호의 점수는 (10, 2)예요. 나와의 cos θ는? 거리로 비교하면 어떤 문제가 생길까요? // Jiho scores (10, 2). What is cos θ with me? What goes wrong if we compare by distance?
> (10, 2) = 2(5, 1) → cos θ = 1 :: 취향이 똑같다. 점수만 두 배로 준다 // Identical taste, with double the scores
> 거리는 √(26)이고 민수와의 거리는 √(2) || The distance is √(26), while Min is only √(2) away :: 거리로는 지호가 멀어 보인다 // By distance, Jiho looks far away
? 평균 점수 3을 빼서 나 (2, −2), 수아 (−2, 2)로 바꾸면 cos θ는? // Subtract the middle score 3, giving me (2, −2) and Sua (−2, 2). What is cos θ now?
> {−4 − 4|√(8) × √(8)} = −1 :: 정반대의 취향이 뚜렷하게 드러난다 // Opposite tastes show up clearly
! 내적이 클수록 비슷하다 :: 점수를 크게 준 사람은 누구와도 내적이 크다. 크기로 나누어야 한다 // A bigger dot product means more similar :: Someone with high scores gets a big product with everybody. Divide by the lengths
* 비슷한 정도 = 내적 ÷ 크기의 곱 = cos θ. // Similarity = dot product ÷ product of lengths = cos θ.
---
: 영화 앱을 켜면 추천 목록이 떠요. 신기하게도 취향에 딱 맞죠. // Open a movie app and a list appears that somehow suits you perfectly.
? 앱은 여러분의 마음을 어떻게 읽었을까요? // How did it read your mind?
$ (5, 1) :: 액션에 오 점, 로맨스에 일 점. 취향을 화살표로 바꾼 거예요. // Five for action, one for romance. Your taste has become an arrow.
: 다른 사람들도 모두 화살표예요. 이제 나와 방향이 가장 비슷한 화살표를 찾으면 돼요. // Everyone else is an arrow too. Now find the arrow that points most nearly your way.
$ cos θ = {a · b|∣a∣∣b∣} :: 방향이 얼마나 비슷한지는 내적이 알려 줘요. // The dot product tells us how alike two directions are.
$ 0.965 > 0.385 :: 민수는 거의 일에 가깝고, 수아는 훨씬 작아요. // Min is nearly one, and Sua is much less.
: 그래서 앱은 민수가 좋아한 영화를 나에게 보여 줘요. // So the app shows me the films that Min enjoyed.
: 실제로는 숫자가 두 개가 아니라 수백 개예요. 화살표가 수백 차원 공간에 있어도 내적은 똑같이 계산한답니다. // The real app uses hundreds of numbers instead of two. Even in hundreds of dimensions, the dot product works just the same.
# 외심, 무게중심, 수심은 한 줄에 선다 // Three centres, one line: Euler's line
@ gr; -5.6,5.8,-4.6,6; =; !; O0,0,5,5; s-3,4,-4,-3,4,-3,-3,4; p0,0,O; p-1,-0.6667,G; p-3,-2,H; d-3.9,-2.6,1.2,0.8; n-3.3,4.5,A; n-4.6,-3.3,B; n4.6,-3.3,C :: O는 외심, G는 무게중심, H는 수심 // O circumcentre, G centroid, H orthocentre
k 2,5
~ 어떤 삼각형을 그려도 외심, 무게중심, 수심은 신기하게 한 직선 위에 있어요. 도형으로 증명하면 길지만 벡터로는 세 줄이에요. // Draw any triangle. Its circumcentre, centroid and orthocentre always fall on one line. The geometric proof is long. With vectors it takes three lines.
? 외심 O를 원점으로 하고 세 꼭짓점의 위치벡터를 a, b, c라 합니다. h = a + b + c인 점 H가 수심임을 보이고, O, G, H가 한 직선 위에 있음을 증명하세요. // Put the origin at the circumcentre O and let the vertices have position vectors a, b, c. Show that the point H with h = a + b + c is the orthocentre, and prove that O, G and H are in line.
- 외심이 원점이므로 ∣a∣ = ∣b∣ = ∣c∣이다 // Because O is the circumcentre, ∣a∣ = ∣b∣ = ∣c∣
- 수직임은 내적이 0임으로 보인다 // Show perpendicularity with a zero dot product
> 벡터 AH = h − a = b + c, 벡터 BC = c − b || vector AH = h − a = b + c, vector BC = c − b
> (b + c) · (c − b) = ∣c∣^2 − ∣b∣^2 = 0 :: AH ⊥ BC. 다른 두 꼭짓점도 마찬가지 // AH ⊥ BC, and the same for the other vertices
> g = {a + b + c|3} = {1|3}h
> O, G, H는 한 직선 위에 있고 OG : GH = 1 : 2 || O, G, H are in line, with OG : GH = 1 : 2
^ 그림에서 a = (−3, 4), b = (−4, −3), c = (4, −3)이면 h = (−3, −2), g = (−1, −{2|3})예요. // In the picture a = (−3, 4), b = (−4, −3), c = (4, −3), so h = (−3, −2) and g = (−1, −{2|3}).
? 직각삼각형에서 수심과 외심은 각각 어디에 있을까요? // Where are the orthocentre and circumcentre of a right triangle?
> ∠A = 90° → O는 BC의 중점, b + c = 0 || ∠A = 90° → O is the midpoint of BC, b + c = 0
> h = a :: 수심은 직각인 꼭짓점 A. 오일러 선은 중선이 된다 // The orthocentre is A itself, and the line is a median
? 정삼각형에서는 어떻게 될까요? // What happens in an equilateral triangle?
> a + b + c = 0 → h = 0 = g :: 세 점이 한 점으로 모여 직선이 정해지지 않는다 // All three points coincide, so there is no line
! 원점을 아무 데나 잡아도 h = a + b + c :: ∣a∣ = ∣b∣ = ∣c∣를 썼으므로 원점이 외심이어야 한다 // h = a + b + c works for any origin :: The proof used ∣a∣ = ∣b∣ = ∣c∣, so the origin must be the circumcentre
* 원점을 잘 고르면 긴 증명이 짧은 식이 된다. // Choose the origin well and a long proof becomes a short formula.
---
: 삼각형에는 중심이 여러 개 있어요. 외심, 무게중심, 수심. 정하는 방법이 모두 달라요. // A triangle has several centres: circumcentre, centroid, orthocentre. Each is defined in its own way.
: 그런데 아무 삼각형이나 그려서 세 점을 찍으면 언제나 한 줄로 늘어서요. // Yet draw any triangle, mark all three, and they always line up.
? 우연일 리는 없겠죠? // That cannot be chance, can it?
$ ∣a∣ = ∣b∣ = ∣c∣ :: 외심을 원점으로 잡아요. 그러면 세 꼭짓점까지의 거리가 모두 같아져요. // Put the origin at the circumcentre. Then all three vertices are equally far away.
$ h = a + b + c :: 이제 세 벡터를 그냥 더해 봐요. // Now simply add the three vectors.
$ (b + c) · (c − b) = 0 :: 내적이 영이니 수직. 그러니 더한 점이 바로 수심이에요. // The dot product is zero, so it is perpendicular. The sum is exactly the orthocentre.
: 무게중심은 그 합을 삼으로 나눈 점이에요. 같은 방향, 삼분의 일 거리. // The centroid is that sum divided by three. Same direction, one third of the way.
: 그래서 셋은 한 줄에 설 수밖에 없어요. 천칠백육십오년에 오일러가 찾아낸 직선이에요. // So they have no choice but to line up. Euler found this line in seventeen sixty-five.
`;
})(typeof window !== 'undefined' ? window : globalThis);
