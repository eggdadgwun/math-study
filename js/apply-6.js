/* 고3 응용 카드 (h3u1~h3u4). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.h3u1 = `
# 둥근 식탁에 둘러앉기 // Around a round table
@ table6 :: 돌려서 같아지면 한 가지로 센다 // Seatings that match after turning count once
k 1
~ 여섯 명이 둥근 식탁에 둘러앉아요. A와 B는 꼭 나란히 앉고 싶어요. // Six people sit around a round table. A and B want to sit side by side.
? A와 B가 이웃하게 앉는 방법은 몇 가지일까요? // In how many ways can they sit with A and B together?
- A와 B를 한 사람으로 묶는다 // Tie A and B into one person
- 원순열로 앉힌다 // Use circular permutations
- 묶음 안의 순서를 곱한다 // Multiply by the order inside the block
> (5 − 1)! = 24 :: 묶음과 나머지 4명, 모두 5명의 원순열 // The block and 4 others: 5 around a circle
> 24 × 2! = 48 :: AB 또는 BA // AB or BA
^ 전체는 5! = 120. A 옆의 두 자리 중 하나에 B가 앉을 확률은 {2|5}, 48 ÷ 120 = {2|5} // In all 5! = 120. B is in one of the 2 seats beside A out of 5: {2|5} = 48 ÷ 120
? 세 쌍의 부부가 부부끼리 이웃하게 둥근 식탁에 앉는 방법은 몇 가지일까요? // Three couples sit at a round table, each couple together. How many ways?
> (3 − 1)! × 2^3 = 16 :: 부부마다 순서가 2가지 // Each couple has 2 orders
? 여덟 명이 한 변에 두 명씩 앉는 정사각형 식탁에 앉는 방법은 몇 가지일까요? // Eight people sit at a square table, two on each side. How many ways?
> 7! × 2 = 10080 :: 돌려도 같지 않은 자리가 2가지 (변의 왼쪽과 오른쪽) // 2 kinds of seats: left or right on a side
! 여섯 명이니 6! = 720 :: 돌리면 같은 것을 6번씩 셌다. 6으로 나누어 5!이다 // Six people, so 6! = 720 :: Each seating was counted 6 times by turning. Divide by 6 to get 5!
* 둥글면 한 사람을 먼저 앉히고 나머지를 늘어놓는다. // At a round table, seat one person first and arrange the rest.
---
: 생일 파티에 여섯 명이 모였어요. 식탁이 둥글면 줄을 설 때와 세는 방법이 달라져요. 왜 그럴까요? // Six friends at a birthday party. A round table changes the counting. Why?
: 모두가 한 칸씩 옆으로 옮겨 앉아 보세요. 옆에 앉은 사람은 그대로죠? 그러니 같은 자리 배치예요. // Let everybody move one seat over. Your neighbours are the same, so it is the same seating.
? 여섯 명이면 이렇게 돌려서 같은 것이 몇 번씩 겹칠까요? // With six people, how many times is each seating repeated?
$ 6! ÷ 6 = 5! = 120 :: 여섯 번이요. 그래서 6으로 나눠요. 한 사람을 못으로 박아 놓고 나머지를 앉힌다고 생각해도 돼요. // Six. So divide by 6. Or think of nailing one person down and seating the rest.
$ (5 − 1)! = 24 :: A와 B는 붙어 앉아야 하니 하나로 묶어요. 다섯 덩어리의 원순열은 24가지. // A and B must be together, so tie them. Five things around a circle: 24 ways.
$ 24 × 2 = 48 :: 묶음 안에서 자리를 바꿀 수 있으니 두 배, 48가지예요. // The two can swap, so double it: 48.
$ 7! × 2 :: 정사각형 식탁은 조심하세요. 한 변의 왼쪽 자리와 오른쪽 자리는 돌려도 겹치지 않아서 2를 곱해 줘야 해요. // Careful with a square table. The left and right seats of a side never turn into each other, so multiply by 2.
: 식탁을 돌려서 겹치는 횟수만큼 나눈다. 이 생각 하나면 어떤 식탁이라도 셀 수 있어요. // Divide by the number of turns that look the same. That one idea counts any table.
# 도넛 다섯 개 고르기 // Choosing five doughnuts
@ ce; ●,●,/,●,/,●,● :: 도넛 5개를 칸막이 2개로 세 종류로 나눈다 // 5 doughnuts split into 3 kinds by 2 dividers
k 4,2
~ 도넛 가게에 초콜릿, 딸기, 설탕 세 종류가 있어요. 종류마다 얼마든지 있고, 모두 5개를 상자에 담아요. // A shop sells chocolate, strawberry and sugar doughnuts, with plenty of each. You fill a box with 5.
? 상자에 담는 방법은 몇 가지일까요? // How many different boxes are possible?
- 순서는 상관없고 같은 종류를 여러 번 골라도 된다 // Order does not matter, and repeats are allowed
- 도넛 5개와 칸막이 2개를 늘어놓는다 // Line up 5 doughnuts and 2 dividers
> x + y + z = 5 :: 세 종류의 개수. 0개도 된다 // The numbers of each kind; 0 is allowed
> ₃H₅ = ₇C₅ = {7 × 6|2 × 1} = 21 :: 7자리 중 칸막이 자리 2개 // Choose 2 of 7 places for the dividers
^ ●●/●/●● 는 초콜릿 2, 딸기 1, 설탕 2개라는 뜻이에요. // ●●/●/●● means 2 chocolate, 1 strawberry and 2 sugar.
? 세 종류를 모두 적어도 하나씩 담는 방법은 몇 가지일까요? // How many boxes have at least one of each kind?
> ₃H₂ = ₄C₂ = 6 :: 하나씩 먼저 담고 남은 2개를 고른다 // Put in one of each first, then choose the other 2
? 서로 다른 장난감 5개를 아이 3명에게 나누어 주는 방법은 몇 가지일까요? (못 받는 아이가 있어도 돼요.) // In how many ways can 5 different toys go to 3 children? (A child may get none.)
> 3^5 = 243 :: 장난감마다 3가지. 중복순열 // Each toy has 3 choices: permutations with repetition
! 도넛 5개도 3^5 = 243가지 :: 같은 종류의 도넛은 구별되지 않으므로 개수만 센다 // The doughnuts also give 3^5 = 243 :: Doughnuts of a kind look alike, so only the numbers count
* 물건이 똑같으면 칸막이, 물건이 다르면 거듭제곱. // Identical things: dividers. Different things: powers.
---
: 도넛 가게에서 다섯 개를 골라 상자에 담아요. 고르는 방법이 몇 가지나 될까요? // You pick five doughnuts for a box. How many ways are there?
? 고르는 순서가 중요할까요? 초콜릿을 먼저 담든 나중에 담든 상자는 똑같죠. // Does the order matter? Chocolate first or last, the box is the same.
$ (2, 1, 2),   (5, 0, 0),   (0, 3, 2) :: 그러니 종류마다 몇 개인지만 알면 상자 하나가 정해져요. // So a box is fixed by how many there are of each kind.
: 여기서 기막힌 생각! 도넛 다섯 개를 한 줄로 놓고, 칸막이 두 개로 나누는 거예요. // Here is a brilliant idea! Put the five in a row and split them with two dividers.
$ ●● / ● / ●● :: 첫 칸은 초콜릿, 가운데는 딸기, 마지막은 설탕. 칸막이를 옮기면 다른 상자가 돼요. // The first part is chocolate, the middle strawberry, the last sugar. Move a divider and you get another box.
$ ₇C₂ = 21 :: 모두 일곱 자리 중에서 칸막이 놓을 두 자리만 고르면 끝. 21가지예요! // Of seven places, choose two for the dividers. 21 boxes!
$ 3^5 = 243 :: 하지만 서로 다른 장난감 다섯 개라면 이야기가 달라요. 장난감마다 주인을 고르니까 243가지. // Five different toys are another story. Each toy chooses an owner: 243 ways.
: 문제를 읽을 때 먼저 물어보세요. 물건이 서로 똑같은가, 다른가? 답이 완전히 달라져요. // Always ask first: are the things alike or different? The answer changes completely.
# OTTAWA의 글자 섞기 // Shuffling the letters of OTTAWA
@ ce; O,T,T,A,W,A :: T가 2개, A가 2개 // Two Ts and two As
k 3,5
~ 캐나다의 수도 OTTAWA의 여섯 글자를 마음대로 섞어 새로운 "단어"를 만들어요. // Shuffle the six letters of OTTAWA, the capital of Canada, to make new "words."
? 만들 수 있는 배열은 모두 몇 가지일까요? // How many different arrangements are there?
- 여섯 글자를 모두 다르다고 보고 센다 // Count as if all six letters were different
- 같은 글자끼리 바꾼 것을 나누어 없앤다 // Divide away the swaps of equal letters
> 6! = 720
> 720 ÷ (2! × 2!) = 180 :: T끼리, A끼리 바꾸어도 똑같다 // Swapping the Ts or the As changes nothing
^ 자리로 세어도 T 자리 15 × A 자리 6 × O, W 2 = 180 // By places: 15 for the Ts × 6 for the As × 2 for O and W = 180
? 모음 O, A, A가 모두 이웃하는 배열은 몇 가지일까요? // In how many arrangements are the vowels O, A, A all together?
> {4!|2!} × {3!|2!} = 12 × 3 = 36 :: 묶음과 T, T, W를 늘어놓고, 묶음 안에서 O, A, A를 늘어놓는다 // Arrange the block with T, T, W, then O, A, A inside it
? 이항정리로 1.01^10 의 값을 소수점 아래 넷째 자리까지 어림해 보세요. // Use the binomial theorem to estimate 1.01^10 to 4 decimal places.
> (1 + 0.01)^10 = 1 + 10 × 0.01 + 45 × 0.0001 + 120 × 0.000001 + … :: 계수는 ₁₀C₁, ₁₀C₂, ₁₀C₃ // Coefficients ₁₀C₁, ₁₀C₂, ₁₀C₃
> ≈ 1.1046 :: 한 달 1% 이자의 10달 뒤 // 1% a month for 10 months
! 같은 글자가 4개이니 4!로 나눈다 :: T끼리와 A끼리만 바꿀 수 있다. 2! × 2!로 나눈다 // Four repeated letters, so divide by 4! :: Only T with T and A with A can swap: divide by 2! × 2!
* 모두 다르게 세고, 같은 것끼리의 순서로 나눈다. // Count them as different, then divide by the orders of equal ones.
---
: 오타와! 캐나다의 수도죠. 이 여섯 글자를 섞으면 몇 가지 이름이 나올까요? // Ottawa, the capital of Canada! How many names can you make by shuffling its six letters?
$ 6! = 720 :: 글자가 모두 다르다면 720가지예요. // If the letters were all different: 720.
? 그런데 T가 두 개 있어요. 두 T의 자리를 살짝 바꾸면 누가 알아챌까요? // But there are two Ts. If I secretly swap them, will anyone notice?
: 아무도 몰라요! 그러니 720가지 안에는 똑같은 것이 두 번씩 들어 있어요. // Nobody! So everything was counted twice.
$ 720 ÷ 2 ÷ 2 = 180 :: A도 두 개니까 또 두 번씩. 2로 나누고 또 2로 나누면 180가지. // There are two As as well, so twice again. Halve and halve again: 180.
$ (1 + 0.01)^10 :: 이 생각은 이항정리로 이어져요. 열 개의 괄호에서 0.01을 몇 번 고르는지 세는 게 바로 조합이거든요. // The same idea leads to the binomial theorem: count how many of the ten brackets give the 0.01.
$ 1 + 0.1 + 0.0045 + 0.00012 ≈ 1.1046 :: 네 항만 더해도 아주 정확해요. 계산기 없이 복리를 구했네요! // Just four terms are very accurate. Compound interest without a calculator!
: 여러분 이름의 글자로도 해 보세요. 같은 글자가 많을수록 가짓수가 확 줄어들어요. // Try it with your own name. The more repeated letters, the fewer arrangements.
`;

  W.h3u2 = `
# 양성이 나왔을 때 정말 병일 확률 // A positive test: am I really ill?
@ tb; ,양성//positive,음성//negative,합//total/병//ill,99,1,100/건강//well,495,9405,9900 :: 10000명이 검사를 받는다면 // If 10000 people take the test
k 3,4,5
~ 어떤 병에 걸린 사람은 전체의 1%예요. 검사는 병이 있으면 99%가 양성이고, 건강해도 5%는 잘못 양성이 나와요. // 1% of people have a disease. The test is positive for 99% of the ill, but also, wrongly, for 5% of the healthy.
? 양성이 나온 사람이 실제로 병에 걸렸을 확률은 얼마일까요? // If a person tests positive, what is the probability that they are really ill?
- 10000명으로 바꾸어 표를 만든다 // Turn it into a table for 10000 people
- 양성인 사람만 새로운 전체로 본다 // Look only at the people who tested positive
> 병이 있고 양성: 100 × 0.99 = 99 || ill and positive: 100 × 0.99 = 99
> 건강하고 양성: 9900 × 0.05 = 495 || well and positive: 9900 × 0.05 = 495
> P(병∣양성) = {99|99 + 495} = {1|6} || P(ill∣positive) = {99|99 + 495} = {1|6} :: 약 17% // About 17%
^ P(양성∣병) = 0.99와는 전혀 다른 확률이에요. // This is quite different from P(positive∣ill) = 0.99.
? 양성이 나온 사람이 한 번 더 검사해서 또 양성이 나왔어요. 두 검사가 독립일 때 병에 걸렸을 확률은 얼마일까요? // The person tests again and is positive again. If the tests are independent, what is the probability now?
> {99 × 0.99|99 × 0.99 + 495 × 0.05} = {98.01|122.76} ≈ 0.80 :: 양성인 594명이 새로운 전체 // Start from the 594 positives
? 문 세 개 중 하나 뒤에 자동차가 있어요. 하나를 고르자, 답을 아는 진행자가 나머지 중 염소가 있는 문을 열어 보여 줘요. 문을 바꾸면 자동차를 받을 확률은 얼마일까요? // A car is behind one of three doors. You choose one, and the host, who knows, opens another door with a goat. What is your chance if you switch?
> 처음에 맞혔을 확률 {1|3} → 바꾸면 진다 || first choice right, {1|3} → switching loses
> 처음에 틀렸을 확률 {2|3} → 바꾸면 이긴다 || first choice wrong, {2|3} → switching wins
> {2|3}
! 정확도가 99%이니 병일 확률도 99%이다 :: 건강한 사람이 훨씬 많아서 잘못된 양성도 많다 // 99% accurate means a 99% chance of being ill :: Healthy people are far more numerous, so false positives are many
* 조건부확률은 "누구 중에서"인지를 바꾸는 것이다. // Conditional probability changes who you are counting among.
---
: 검사에서 양성이 나왔어요. 검사는 99퍼센트 정확하대요. 그럼 병에 걸린 게 거의 확실할까요? // Your test is positive, and it is 99 percent accurate. So you are almost surely ill?
? 의사들에게 물어봐도 많이 틀리는 질문이에요. 여러분은 몇 퍼센트라고 생각하나요? // Even many doctors get this wrong. What is your guess?
$ 10000 → 100, 9900 :: 만 명을 상상해 봐요. 아픈 사람은 1퍼센트, 100명뿐이고 9900명은 건강해요. // Imagine ten thousand people. Only 100 are ill, and 9900 are healthy.
$ 100 × 0.99 = 99 :: 아픈 사람 중 99명이 양성. // Of the ill, 99 test positive.
$ 9900 × 0.05 = 495 :: 그런데 건강한 사람의 5퍼센트도 잘못 양성이 나와요. 무려 495명! // But 5 percent of the healthy are wrongly positive too: 495 people!
$ {99|594} = {1|6} :: 양성인 594명 중에 진짜 아픈 사람은 99명, 6분의 1이에요. 생각보다 훨씬 낮죠? // Of the 594 positives only 99 are ill: one sixth. Much lower than you thought?
: 그래서 의사는 다시 검사해요. 두 번 다 양성이면 약 80퍼센트로 뛰어올라요. // That is why doctors test again. After two positives it jumps to about 80 percent.
: 어려운 확률을 만났을 때는 만 명으로 바꿔서 표를 그리세요. 퍼센트보다 사람 수가 훨씬 이해하기 쉬워요. // When probability confuses you, imagine ten thousand people and make a table. Heads are easier than percentages.
# 같은 달에 태어난 친구가 있을까? // Does anyone share a birth month?
@ ce; 12,11,10,9,8 :: 다섯 명의 생일 달이 모두 다를 때 고를 수 있는 달 // Months still free if all five are different
k 2,6
~ 다섯 명이 모였어요. 태어난 달이 열두 달에 고르게 퍼져 있다고 해요. // Five people meet. Assume birth months are spread evenly over the twelve months.
? 적어도 두 명이 같은 달에 태어났을 확률은 얼마일까요? // What is the probability that at least two were born in the same month?
- "적어도"이므로 여사건을 생각한다 // "At least" suggests the complement
- 다섯 명이 모두 다른 달일 확률을 구한다 // Find the chance that all five are different
> {12 × 11 × 10 × 9 × 8|12^5} = {95040|248832} ≈ 0.38 :: 모두 다르다 // All different
> 1 − 0.38 = 0.62 :: 약 62% // About 62%
^ 13명이면 반드시 같은 달이 있어요. 달이 12개뿐이니까요. // With 13 people it is certain, since there are only 12 months.
? 주사위를 네 번 던질 때 6이 적어도 한 번 나올 확률은 얼마일까요? // In four rolls of a die, what is the chance of at least one 6?
> 1 − ({5|6})^4 = 1 − {625|1296} = {671|1296} ≈ 0.52
? 6이 적어도 한 번 나올 확률이 90% 이상이 되려면 주사위를 몇 번 이상 던져야 할까요? (log 2 = 0.301, log 3 = 0.477) // How many rolls make the chance of at least one 6 at least 90%? (log 2 = 0.301, log 3 = 0.477)
> ({5|6})^n ≤ 0.1
> n(log 6 − log 5) ≥ 1 :: log 6 = 0.778, log 5 = 0.699
> n ≥ {1|0.079} ≈ 12.7 → 13 :: 13번 // 13 rolls
! 네 번이니 {1|6} × 4 = {4|6} :: 두 번 이상 나오는 경우를 겹쳐 셌다. 여사건을 쓴다 // Four rolls, so {1|6} × 4 = {4|6} :: That double-counts rolls with several 6s. Use the complement
* "적어도 하나"는 1 − (하나도 없을 확률). // "At least one" is 1 − P(none).
---
: 친구 다섯 명이 모이면 생일이 같은 달인 사람이 있을까요? 열두 달이나 되는데 말이에요. // Five friends meet. Do any two share a birth month? There are twelve months, after all.
? 있을 확률이 절반보다 클까요, 작을까요? // Is the chance more or less than half?
: 바로 세면 두 명이 같을 때, 세 명이 같을 때, 끝도 없이 나눠야 해요. 이럴 땐 반대쪽을 보세요. // Counting directly means two the same, three the same, on and on. Look at the opposite instead.
$ {12|12} × {11|12} × {10|12} × {9|12} × {8|12} :: 모두 다를 확률! 둘째 사람은 열한 달, 셋째는 열 달 중에서 골라야 하죠. // The chance that all differ! The second has 11 free months, the third 10, and so on.
$ ≈ 0.38 :: 곱하면 0.38이에요. // Multiply: 0.38.
$ 1 − 0.38 = 0.62 :: 그러니 적어도 두 명이 같을 확률은 62퍼센트. 절반을 훌쩍 넘네요! // So at least two match with probability 62 percent. Well over half!
: 생일 날짜까지 똑같은 사람도 23명만 모이면 확률이 절반을 넘어요. 우리 반에서도 찾아보세요. // Even for the exact day, 23 people are enough to pass one half. Try it in your class.
$ 1 − ({5|6})^4 ≈ 0.52 :: 주사위 네 번에 6이 나온다에 거는 내기, 옛날 도박사들은 이걸로 돈을 땄어요. 아주 조금 유리하거든요. // Gamblers long ago bet on a 6 in four rolls. It is just slightly in their favour.
# 먼저 세 번 이기면 우승 // First to win three games
@ hist; 0:0.01; 1:0.077; 2:0.23; 3:0.346; 4:0.259; 5:0.078 :: 5번 던져 들어간 개수의 확률 (한 번에 0.6) // Chance of each number of baskets in 5 shots (0.6 each)
k 6,1,4
~ 자유투 성공률이 0.6인 선수가 5번 던져요. 던질 때마다 결과는 서로 영향을 주지 않아요. // A player makes free throws with probability 0.6 and shoots 5 times. The shots do not affect each other.
? 꼭 3번 성공할 확률은 얼마일까요? // What is the probability of exactly 3 baskets?
- 성공하는 3번을 고르는 경우의 수를 센다 // Count which 3 shots go in
- 한 경우의 확률을 곱한다 // Multiply by the probability of one such case
> ₅C₃ = 10
> 0.6^3 × 0.4^2 = 0.216 × 0.16 = 0.03456 :: 한 경우의 확률 // The probability of one case
> 10 × 0.03456 = 0.3456
^ 그래프의 막대를 모두 더하면 1이에요. // The bars in the graph add to 1.
? 한 경기를 이길 확률이 0.6인 팀이 먼저 3번 이기면 우승하는 대회에서 우승할 확률은 얼마일까요? // A team wins each game with probability 0.6. What is its chance of winning a first-to-3 series?
> 0.6^3 = 0.216 :: 3승 0패 // 3–0
> ₃C₁ × 0.6^3 × 0.4 = 0.2592 :: 3승 1패. 마지막은 반드시 이긴다 // 3–1. The last game must be a win
> ₄C₂ × 0.6^3 × 0.4^2 = 0.20736 :: 3승 2패 // 3–2
> 0.216 + 0.2592 + 0.20736 ≈ 0.683
? 실력이 같은 두 사람이 먼저 3번 이기면 상금을 모두 갖기로 했는데 A가 2 대 1로 앞선 채 멈추었어요. 상금을 어떻게 나누는 것이 공평할까요? // Two equal players agree that the first to 3 wins takes the prize. They must stop with A ahead 2–1. How should they share it fairly?
> B가 이기려면 두 번 모두 이겨야 한다: {1|4} || B must win both remaining games: {1|4}
> A : B = 3 : 1 :: A가 이길 확률은 {3|4} // A's chance is {3|4}
! 0.6^3 × 0.4^2 이 답이다 :: 어느 3번이 성공인지 10가지를 곱해야 한다 // The answer is 0.6^3 × 0.4^2 :: Multiply by the 10 ways to choose which 3 go in
* 독립시행은 (고르는 방법) × (한 경우의 확률). // Repeated trials: (ways to choose) × (chance of one case).
---
: 농구 선수가 자유투를 다섯 번 던져요. 한 번 넣을 확률이 0.6이면 다섯 번에 세 번쯤 들어가겠죠? 정말 세 번일 확률은 얼마나 될까요? // A player shoots five free throws at 0.6. About three go in, right? But how likely is exactly three?
$ ○○○✗✗ = 0.6^3 × 0.4^2 :: 먼저 앞의 세 번이 들어가고 뒤의 두 번이 안 들어갈 확률이에요. // First, the chance that the first three go in and the last two miss.
? 그런데 꼭 앞의 세 번이어야 할까요? // But must it be the first three?
$ ₅C₃ = 10 :: 아니죠. 어느 세 번이든 좋으니 다섯 번 중 세 번을 고르는 10가지. // No, any three will do: 10 ways to choose them.
$ 10 × 0.03456 = 0.3456 :: 곱하면 약 35퍼센트. 가장 잘 나오는 결과인데도 세 번에 한 번뿐이에요. // Multiply: about 35 percent. It is the likeliest result, yet it happens only one time in three.
$ 3 : 0,   3 : 1,   3 : 2 :: 먼저 세 번 이기는 대회라면 우승하는 길이 셋. 마지막 경기는 꼭 이겨야 한다는 것만 조심하세요. // In a first-to-three series there are three ways to win. Just remember the last game must be a win.
$ 0.6 → 0.683 :: 한 경기 60퍼센트가 대회에서는 68퍼센트가 돼요. 경기를 많이 할수록 실력이 드러나는 거예요. // 60 percent per game becomes 68 percent for the series. More games reveal who is better.
: 멈춘 내기의 상금을 나누는 문제는 파스칼과 페르마가 편지로 풀었어요. 바로 그 편지에서 확률론이 태어났답니다. // Pascal and Fermat solved the interrupted game by letter, and probability theory was born in those letters.
`;

  W.h3u3 = `
# 이 게임, 할 만할까? // Is this game worth playing?
@ tb; X (달러)//X ($),0,3,10/P,0.7,0.2,0.1 :: 한 번 돌릴 때 받는 돈 // What one spin pays
k 1,2
~ 축제의 돌림판 게임은 한 번에 2달러예요. 확률 0.1로 10달러, 0.2로 3달러를 받고, 나머지는 꽝이에요. // A spinner at the fair costs $2. You win $10 with probability 0.1, $3 with probability 0.2, and nothing otherwise.
? 한 번에 평균 얼마를 받고, 오래 하면 이익일까요, 손해일까요? // What is the average payout, and do you gain or lose in the long run?
- (값) × (확률)을 모두 더한다 // Add up value × probability
- 참가비와 비교한다 // Compare with the cost
> E(X) = 0 × 0.7 + 3 × 0.2 + 10 × 0.1 = 1.6
> 1.6 − 2 = −0.4 :: 한 번에 평균 40센트씩 잃는다 // You lose 40 cents per spin on average
^ 100번 하면 200달러를 내고 약 160달러를 받아요. // In 100 spins you pay $200 and get back about $160.
? 받는 돈 X의 분산과 표준편차를 구하세요. // Find the variance and standard deviation of X.
> E(X^2) = 9 × 0.2 + 100 × 0.1 = 11.8
> V(X) = 11.8 − 1.6^2 = 9.24, σ(X) ≈ 3.04 :: 평균보다 훨씬 크다. 결과가 들쭉날쭉하다 // Much larger than the mean: results vary wildly
? 1년에 0.2%의 확률로 일어나는 사고에 50000달러를 주는 보험의 보험료가 150달러예요. 보험 회사의 한 사람당 평균 이익은 얼마일까요? // An insurance policy costs $150 and pays $50 000 for an accident with a 0.2% yearly chance. What is the company's average profit per person?
> 50000 × 0.002 = 100 :: 평균으로 내주는 돈 // The average payout
> 150 − 100 = 50 :: 50달러 // $50
! 10달러를 받을 수 있으니 이익이다 :: 받을 수 있는 돈이 아니라 평균을 참가비와 비교한다 // You might win $10, so it pays :: Compare the mean, not the best prize, with the cost
* 기댓값은 오래 되풀이했을 때의 평균이다. // The expected value is the average over many repeats.
---
: 축제에서 돌림판을 만났어요. 2달러를 내면 10달러를 딸 수도 있대요! 해 볼까요? // A spinner at the fair! Pay 2 dollars and you could win 10. Shall we play?
? 운이 좋으면 따고 나쁘면 잃겠죠. 그럼 아주 많이 하면 어떻게 될까요? // Lucky and you win, unlucky and you lose. But what if you play many times?
$ 100번: 10달러 × 10,   3달러 × 20 || 100 spins: $10 × 10,   $3 × 20 :: 백 번 돌리면 10달러는 약 열 번, 3달러는 약 스무 번 나와요. // In 100 spins you get 10 dollars about ten times and 3 dollars about twenty times.
$ 100 + 60 = 160 :: 모두 160달러쯤. 한 번에 평균 1달러 60센트네요. // About 160 dollars in all: 1 dollar 60 per spin.
$ 0 × 0.7 + 3 × 0.2 + 10 × 0.1 = 1.6 :: 값에 확률을 곱해 더하면 바로 이 평균이 나와요. 이것이 기댓값! // Value times probability, added up, gives exactly this average. That is the expected value!
$ 1.6 < 2 :: 2달러를 내고 평균 1달러 60을 받으니 할수록 잃어요. // You pay 2 and get 1.60 on average. The more you play, the more you lose.
$ σ ≈ 3.04 :: 그런데도 사람들이 하는 까닭은 표준편차가 커서예요. 가끔 크게 따는 사람이 눈에 띄거든요. // Why do people still play? The standard deviation is large, so now and then somebody wins big and everybody notices.
: 게임도 보험도 복권도, 오래 하면 기댓값이 이겨요. 이제 숫자로 판단할 수 있겠죠? // Games, insurance, lotteries: in the long run the expected value wins. Now you can judge by the numbers.
# 비행기 표를 더 많이 파는 이유 // Why airlines sell too many tickets
@ be; 2; 3.5; 0:360; 2:372 :: 표를 산 400명 중 실제로 오는 사람의 수 // How many of 400 ticket holders actually turn up
k 3,4
~ 표를 산 사람이 실제로 올 확률은 0.9예요. 좌석이 372개인 비행기의 표를 400장 팔았어요. (P(0 ≤ Z ≤ 2) = 0.4772) // Each ticket holder turns up with probability 0.9. An airline sells 400 tickets for a plane with 372 seats. (P(0 ≤ Z ≤ 2) = 0.4772)
? 좌석이 모자랄 확률은 약 얼마일까요? // What is the approximate probability of too few seats?
- 오는 사람 수는 이항분포를 따른다 // The number who come is binomial
- n이 크므로 정규분포로 어림한다 // n is large, so use the normal distribution
- 표준화한다 // Standardize
> m = 400 × 0.9 = 360, σ = √(400 × 0.9 × 0.1) = 6
> z = {372 − 360|6} = 2
> P(X > 372) ≈ P(Z > 2) = 0.5 − 0.4772 = 0.0228 :: 약 2.3% // About 2.3%
^ 100번 날면 2번쯤 자리가 모자라요. // Seats run out on about 2 flights in 100.
? 키가 평균 170 cm, 표준편차 6 cm인 정규분포를 따르는 500명 중에서 182 cm보다 큰 사람은 약 몇 명일까요? // Heights of 500 people are normal with mean 170 cm and standard deviation 6 cm. About how many are taller than 182 cm?
> z = {182 − 170|6} = 2 → 0.0228
> 500 × 0.0228 ≈ 11 :: 약 11명 // About 11
? 점수가 평균 70, 표준편차 10인 정규분포를 따를 때, 상위 16%에 들려면 약 몇 점 이상이어야 할까요? (P(0 ≤ Z ≤ 1) = 0.34) // Marks are normal with mean 70 and standard deviation 10. About what mark is needed to be in the top 16%? (P(0 ≤ Z ≤ 1) = 0.34)
> P(Z ≥ z) = 0.16 → z = 1 :: 0.5 − 0.34 = 0.16
> 70 + 1 × 10 = 80
! 평균이 360명이니 자리는 절대 모자라지 않는다 :: 평균일 뿐이다. 표준편차 6만큼 오르내린다 // The mean is 360, so seats never run out :: That is only the mean. It varies with standard deviation 6
* B(n, p)에서 n이 크면 N(np, npq)로 어림한다. // For large n, treat B(n, p) as N(np, npq).
---
: 비행기를 타려는데 자리가 없대요. 항공사가 표를 좌석보다 많이 판 거예요. 왜 그런 일을 할까요? // You are at the gate, but there is no seat. The airline sold more tickets than seats. Why would it do that?
$ 0.9 :: 표를 사고도 안 오는 사람이 열 명 중 한 명쯤 있거든요. 빈자리로 날면 손해죠. // About one ticket holder in ten does not come, and empty seats cost money.
? 400장을 팔면 평균 몇 명이 올까요? // If 400 are sold, how many come on average?
$ 400 × 0.9 = 360 :: 360명. 좌석 372개면 넉넉해 보여요. // 360. With 372 seats that looks safe.
$ σ = √(400 × 0.9 × 0.1) = 6 :: 하지만 날마다 조금씩 달라요. 표준편차가 6명이네요. // But it changes from day to day. The standard deviation is 6.
$ z = {372 − 360|6} = 2 :: 372명은 평균에서 표준편차 두 개만큼 떨어져 있어요. // 372 is two standard deviations above the mean.
$ P(Z > 2) = 0.0228 :: 종 모양 그래프의 오른쪽 끝, 2.3퍼센트. 100번에 두 번쯤만 자리가 모자라요. // The right tail of the bell: 2.3 percent. Seats run out only about twice in a hundred flights.
: 항공사는 이 위험과 빈자리의 손해를 저울질해서 표의 수를 정해요. 정규분포가 결정을 돕는 거죠. // The airline weighs this risk against empty seats. The normal distribution helps it decide.
# 주스 공장의 검사 // Checking at the juice factory
@ be; -3.5; -2; -2:198; 0:200 :: 16병의 평균의 분포 // The distribution of the mean of 16 bottles
k 5,6
~ 주스 한 병의 양은 평균 200 mL, 표준편차 4 mL인 정규분포를 따라요. 검사원은 16병을 골라 평균을 재요. (P(0 ≤ Z ≤ 2) = 0.4772, P(0 ≤ Z ≤ 0.5) = 0.1915) // Bottles of juice hold amounts that are normal with mean 200 mL and standard deviation 4 mL. An inspector takes the mean of 16 bottles. (P(0 ≤ Z ≤ 2) = 0.4772, P(0 ≤ Z ≤ 0.5) = 0.1915)
? 16병의 평균이 198 mL보다 적을 확률은 얼마일까요? 한 병이 198 mL보다 적을 확률과 비교하세요. // What is the probability that the mean of 16 is under 198 mL? Compare with a single bottle.
- 표본평균의 표준편차는 σ를 √(n)으로 나눈 것이다 // The sample mean has standard deviation σ divided by √(n)
- 각각 표준화한다 // Standardize both
> {4|√(16)} = 1 :: 표본평균의 표준편차 // Standard deviation of the mean
> P(X̄ < 198) = P(Z < −2) = 0.0228
> P(X < 198) = P(Z < −0.5) = 0.3085 :: 한 병은 표준편차 4 // A single bottle: standard deviation 4
^ 한 병은 10병 중 3병이 모자라지만, 16병의 평균이 모자란 일은 드물어요. // 3 bottles in 10 are under, but a mean that low is rare.
? 다른 공장에서 64병을 재니 평균 250 mL였어요. 표준편차가 8 mL일 때 모평균의 신뢰도 95% 신뢰구간을 구하세요. // At another factory 64 bottles have a mean of 250 mL. With standard deviation 8 mL, find the 95% confidence interval for the true mean.
> 1.96 × {8|√(64)} = 1.96
> 248.04 ≤ m ≤ 251.96
? 이 신뢰구간의 길이를 1 mL 이하로 하려면 적어도 몇 병을 재야 할까요? // How many bottles are needed to make this interval at most 1 mL long?
> 2 × 1.96 × {8|√(n)} ≤ 1 → √(n) ≥ 31.36
> n ≥ 983.4… → 984 :: 984병 // 984 bottles
! 16병의 평균도 표준편차는 4이다 :: 평균을 내면 덜 흔들린다. 4 ÷ √(16) = 1 이다 // The mean of 16 also has standard deviation 4 :: Averages wobble less: 4 ÷ √(16) = 1
* 많이 모아 평균을 내면 √(n)배 덜 흔들린다. // Averaging n values makes the result √(n) times steadier.
---
: 주스 병에 200밀리리터라고 쓰여 있어요. 그런데 병마다 조금씩 달라요. 공장이 제대로 만들고 있는지 어떻게 검사할까요? // The label says 200 millilitres, but every bottle differs a little. How do you check the factory?
$ X < 198: 0.3085 :: 한 병만 재면 198보다 적은 일이 열 번에 세 번이나 돼요. 그걸로는 기계가 고장 났다고 말할 수 없죠. // A single bottle is below 198 three times in ten. That does not prove the machine is broken.
? 그럼 열여섯 병의 평균을 재면 어떨까요? 더 흔들릴까요, 덜 흔들릴까요? // What about the mean of sixteen bottles? Does it wobble more or less?
: 덜 흔들려요! 많은 병과 적은 병이 서로 지워 주니까요. // Less! The full ones and the short ones cancel out.
$ {4|√(16)} = 1 :: 표준편차가 4에서 1로 줄어들어요. 16의 제곱근인 4로 나눈 거예요. // The standard deviation falls from 4 to 1: divide by 4, the root of 16.
$ P(X̄ < 198) = 0.0228 :: 그래서 평균이 198보다 작을 확률은 2.3퍼센트뿐. 만약 이런 일이 생겼다면 기계를 의심해야겠죠! // So a mean below 198 has only a 2.3 percent chance. If it happens, suspect the machine!
$ 250 ± 1.96 :: 거꾸로 평균을 모를 때는 표본평균에 폭을 붙여서 이 사이에 있을 거라고 말해요. 신뢰구간이에요. // When the true mean is unknown, put a margin around the sample mean. That is a confidence interval.
: 구간을 반으로 줄이려면 네 배를 재야 해요. 정확함에는 값이 든답니다. // To halve the interval you must measure four times as many. Precision has its price.
`;

  W.h3u4 = `
# 매일 먹는 약은 계속 쌓일까? // Does a daily medicine keep piling up?
@ hist; 1:100; 2:140; 3:156; 4:162.4; 5:165; =166.7 :: 약을 먹은 직후 몸속의 양 (mg). 점선은 극한 // Amount in the body just after each dose (mg). The dashed line is the limit
k 6,1
~ 날마다 같은 시각에 약을 100 mg씩 먹어요. 하루가 지나면 몸속의 약은 40%만 남아요. // You take 100 mg of a medicine at the same time every day. After a day only 40% of what is in the body remains.
? 오래 먹으면 약을 먹은 직후 몸속의 양은 얼마에 가까워질까요? // In the long run, what does the amount just after a dose approach?
- 오늘 먹은 약, 어제 먹은 약, …을 더한다 // Add today's dose, what is left of yesterday's, and so on
- 등비급수의 합을 구한다 // Sum the geometric series
> 100 + 100 × 0.4 + 100 × 0.4^2 + … :: 첫째항 100, 공비 0.4 // First term 100, ratio 0.4
> |0.4| < 1 → 수렴 || |0.4| < 1 → it converges
> {100|1 − 0.4} = {500|3} ≈ 166.7 (mg)
^ 하루가 지나면 66.7, 다시 100을 먹으면 166.7. 딱 맞게 되풀이돼요. // A day later 66.7 is left, plus 100 makes 166.7. It repeats exactly.
? 0.999… 는 1보다 작을까요, 같을까요? // Is 0.999… less than 1 or equal to 1?
> 0.9 + 0.09 + 0.009 + … = {0.9|1 − 0.1} = 1 :: 정확히 1이다 // Exactly 1
? 10 m 높이에서 떨어뜨린 공이 떨어진 높이의 {3|5} 만큼 다시 튀어 올라요. 멈출 때까지 움직인 거리는 모두 얼마일까요? // A ball dropped from 10 m rebounds to {3|5} of the height each time. How far does it travel in all?
> 10 + 2(6 + 6 × {3|5} + …) :: 처음은 내려오기만, 그 뒤는 오르내린다 // First only down, then up and down
> 10 + 2 × {6|1 − 0.6} = 10 + 30 = 40 (m)
! 날마다 100 mg씩 더 먹으니 끝없이 늘어난다 :: 많이 쌓일수록 많이 빠져나가 166.7에서 멈춘다 // 100 mg more every day, so it grows forever :: The more there is, the more leaves. It levels off at 166.7
* 끝없이 더해도 공비가 1보다 작으면 끝이 있다. // Adding forever has a finite sum when the ratio is less than 1.
---
: 매일 약을 먹으면 몸속에 약이 점점 쌓여서 위험해지지 않을까요? 의사는 어떻게 안전한 양을 알까요? // If you take medicine every day, will it pile up dangerously? How do doctors know what is safe?
$ 100 → 40 → 16 → … :: 오늘 먹은 100은 내일 40, 모레 16. 점점 사라져요. // Today's 100 becomes 40 tomorrow and 16 the day after. It fades.
$ 100 + 40 + 16 + … :: 그래서 약을 먹은 직후에는 오늘 것, 어제 것, 그저께 것이 모두 더해져 있어요. // So just after a dose you have today's, yesterday's, and the day before's added together.
? 끝없이 많은 수를 더하는데 합이 유한할 수 있을까요? // Can endlessly many numbers have a finite sum?
$ S = 100 + 0.4S :: 전체 합을 S라고 하면, 어제까지의 합이 0.4배로 줄고 오늘 100을 더한 것도 S예요. // Call the sum S. Yesterday's S shrinks to 0.4 S, and adding today's 100 gives S again.
$ S = {100|0.6} ≈ 166.7 :: 풀면 약 167밀리그램. 더는 늘어나지 않아요! // Solve it: about 167 milligrams. It grows no further!
: 들어오는 양과 나가는 양이 같아지는 곳에서 멈춘 거예요. 욕조에 물을 틀고 마개를 조금 열어 둔 것과 같죠. // It stops where what comes in equals what goes out, like a bath with the tap on and the plug slightly open.
: 튀어 오르는 공이 끝없이 많이 튀어도 움직인 거리는 40미터. 무한이 유한 속에 담겨 있어요. // A ball that bounces endlessly many times travels only 40 metres. Infinity can fit inside the finite.
# 넓이는 0, 둘레는 무한 // Area zero, boundary infinite
@ sierp :: 가운데 삼각형을 계속 파낸다. 아래 수는 남은 넓이 // Keep removing the middle triangle. Below: the area left
k 4,6
~ 넓이가 1인 정삼각형에서 가운데 정삼각형을 파내고, 남은 삼각형마다 똑같이 되풀이해요. // From an equilateral triangle of area 1, remove the middle triangle. Repeat for every triangle that is left.
? n번 되풀이한 뒤 남은 넓이는 얼마이고, 끝없이 되풀이하면 어떻게 될까요? // What area is left after n steps, and what happens if you go on forever?
- 한 번에 넓이의 {1|4} 이 사라진다 // Each step removes {1|4} of the area
- 등비수열의 극한을 구한다 // Take the limit of a geometric sequence
> S_n = ({3|4})^n :: {3|4} 씩 남는다 // {3|4} remains each time
> lim (n→∞) ({3|4})^n = 0 :: |{3|4}| < 1
^ 4번이면 약 0.32, 10번이면 약 0.06 // After 4 steps about 0.32, after 10 about 0.06
? 남은 삼각형들의 둘레를 모두 더한 길이는 어떻게 될까요? (처음 둘레 L) // What happens to the total perimeter of the remaining triangles? (The first perimeter is L.)
> 삼각형 3배, 한 변 {1|2}배 || 3 times the triangles, {1|2} the side
> ({3|2})^n L → ∞ :: 공비가 1보다 크다 // The ratio is more than 1
? 초속 10 m인 토끼가 100 m 앞에서 초속 1 m로 가는 거북을 쫓아요. 토끼가 거북이 있던 곳에 닿을 때마다 거북은 조금 더 가 있어요. 토끼는 몇 m를 가서 거북을 따라잡을까요? // A rabbit at 10 m/s chases a tortoise 100 m ahead moving at 1 m/s. Each time it reaches where the tortoise was, the tortoise has moved on. After how many metres does it catch up?
> 100 + 10 + 1 + 0.1 + … = {100|1 − 0.1} = {1000|9} ≈ 111.1 (m) :: 끝없이 많은 걸음도 합은 유한하다 // Endlessly many stages, but a finite sum
! 끝없이 더하면 합도 끝없이 커진다 :: 공비의 크기가 1보다 작은 등비급수는 유한한 값이 된다 // Adding forever always gives infinity :: A geometric series with ratio of size less than 1 has a finite sum
* r^n 의 운명은 r이 1보다 작은지 큰지에 달렸다. // The fate of r^n depends on whether r is below or above 1.
---
: 삼각형에 구멍을 뚫고, 남은 삼각형에 또 구멍을 뚫고, 끝없이 계속해요. 마지막에는 무엇이 남을까요? // Punch a hole in a triangle, then in each piece that is left, and go on forever. What remains?
$ 1 → {3|4} → {9|16} → {27|64} :: 한 번 할 때마다 4등분한 것 중 하나가 사라져서 4분의 3만 남아요. // Each step removes one of four equal parts, leaving three quarters.
? 4분의 3을 끝없이 곱하면 어떻게 될까요? // What happens if you multiply three quarters forever?
$ ({3|4})^n → 0 :: 0으로 가요. 넓이가 완전히 사라지는 거예요! // It goes to 0. The area vanishes completely!
$ ({3|2})^n → ∞ :: 그런데 테두리의 길이는 한 번에 2분의 3배. 끝없이 길어져요. // But the boundary gets one and a half times longer each step. It grows without end.
: 넓이는 0인데 테두리는 무한히 긴 도형. 이상하죠? 이런 도형을 프랙털이라고 해요. // A shape with no area and an endless boundary. Strange! We call such shapes fractals.
$ 100 + 10 + 1 + 0.1 + … ≈ 111.1 :: 토끼와 거북의 수수께끼도 이제 풀려요. 따라잡는 단계는 끝없이 많지만 거리의 합은 111미터쯤으로 끝나요. // The rabbit and tortoise puzzle is solved too. There are endless stages, but the distances add up to about 111 metres.
: 휴대폰 속의 작은 안테나도 프랙털 모양이에요. 좁은 곳에 아주 긴 선을 넣을 수 있으니까요. // Tiny antennas in phones are fractals, because a very long line fits in a small space.
# 호수의 물고기는 몇 마리로 남을까? // How many fish will the lake settle at?
@ hist; 0:1000; 1:900; 2:820; 3:756; 4:705; =500 :: 해마다 물고기의 수. 점선은 극한 // Fish each year. The dashed line is the limit
k 4,2,3
~ 호수에 물고기가 1000마리 있어요. 해마다 20%가 줄고, 새로 100마리를 놓아줘요. // A lake has 1000 fish. Each year the number falls by 20%, and 100 new fish are released.
? 아주 오래 지나면 물고기는 몇 마리에 가까워질까요? // What number does the fish population approach?
- 다음 해의 수를 올해의 수로 나타낸다 // Write how next year follows from this year
- 변하지 않는 수를 찾아 그 차이를 등비수열로 본다 // Find the steady number and watch the difference from it
> 다음 해 = 0.8 × 올해 + 100 || next = 0.8 × this + 100
> x = 0.8x + 100 → x = 500 :: 변하지 않는 수 // The steady number
> a_n − 500 = 500 × 0.8^n :: 차이가 해마다 0.8배 // The gap shrinks by 0.8 each year
> n → ∞: a_n → 500
^ 1000 → 900 → 820 → 756. 500과의 차이 500, 400, 320, 256 // 1000 → 900 → 820 → 756: gaps from 500 are 500, 400, 320, 256
? 티셔츠 n장을 만드는 데 (500 + 3n) 달러가 들어요. 아주 많이 만들면 한 장에 드는 돈은 얼마에 가까워질까요? // Making n T-shirts costs 500 + 3n dollars. What does the cost per shirt approach for huge n?
> {500 + 3n|n} = {500|n} + 3 → 3 :: 3달러 // $3
? 가로 n m, 세로 (n + 6) m인 밭과 넓이가 같은 정사각형 밭의 한 변은 √(n^2 + 6n) m예요. n이 아주 크면 이 한 변은 n보다 몇 m 길까요? // A field n m by (n + 6) m has the same area as a square of side √(n^2 + 6n) m. For huge n, how much longer than n is that side?
> √(n^2 + 6n) − n = {6n|√(n^2 + 6n) + n} :: 분자와 분모에 √(n^2 + 6n) + n 을 곱한다 // Multiply top and bottom by √(n^2 + 6n) + n
> = {6|√(1 + 6/n) + 1} → {6|2} = 3 (m) :: 6 m의 꼭 절반 // Exactly half of the 6 m
! 해마다 20%씩 줄어드니 결국 0이 된다 :: 새로 놓아주는 100마리와 균형을 이루는 500에서 멈춘다 // It falls 20% a year, so it reaches 0 :: It balances with the 100 released, at 500
* 변하지 않는 수를 찾고 차이를 보면 등비수열이 된다. // Find the steady value; the gap from it is geometric.
---
: 호수의 물고기가 해마다 20퍼센트씩 줄어요. 큰일이네요! 그래서 해마다 100마리씩 새로 놓아주기로 했어요. 물고기는 다시 늘어날까요? // The lake loses 20 percent of its fish every year. So we release 100 new ones each year. Will the number recover?
$ 1000 → 900 → 820 → 756 :: 계속 줄어들어요. 그런데 줄어드는 양이 100, 80, 64로 점점 작아지네요. // It keeps falling, but by 100, then 80, then 64: less each time.
? 어디까지 줄어들다가 멈출까요? 멈췄다면 어떤 일이 일어나고 있는 걸까요? // Where will it stop? And what must be true when it stops?
$ x = 0.8x + 100 :: 멈췄다는 건 올해와 내년이 같다는 뜻이에요. 그래서 이 식을 풀면 돼요. // Stopping means next year equals this year. So solve this.
$ x = 500 :: 500마리! 500의 20퍼센트가 딱 100이니까 줄어든 만큼 채워지죠. // 500! Twenty percent of 500 is exactly 100, so losses and releases balance.
$ 500, 400, 320, 256 :: 500에서 얼마나 떨어져 있는지 보세요. 해마다 0.8배로 줄어드는 등비수열이에요. 그러니 0으로 가죠. // Look at the gap from 500. It shrinks by 0.8 each year, a geometric sequence going to 0.
: 만약 처음에 100마리만 있었다면? 이번에는 늘어나서 역시 500으로 가요. 어디서 시작하든 도착하는 곳은 같아요. // And if you had started with only 100? It would grow, again to 500. The destination is the same.
: 극한은 아주 먼 미래를 보여 주는 망원경이에요. // A limit is a telescope for looking into the far future.
`;
})(typeof window !== 'undefined' ? window : globalThis);
