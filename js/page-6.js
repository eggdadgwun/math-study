/* 고3 핵심 정리 페이지 1: h3u1 ~ h3u3 (형식은 page-lib.js 참고) */
(function (G) {
  const W = G.MS.pageText;
  W.h3u1 = `
# 원순열
~ 생일 파티의 둥근 식탁! "내가 상석이야!" 하고 싶어도 둥근 식탁에는 첫째 자리가 없어요. 모두 한 칸씩 옮겨 앉아도 옆 사람은 그대로니까요. // A round birthday table! Nobody can claim the top seat, because there is none. If everyone shifts one chair, all the neighbours stay the same.
= 한 줄과 둥근 자리 // Rows and rounds
$ (n − 1)! = {n!|n}
@ ce; A,B,C,D :: 한 줄이면 ABCD, BCDA, CDAB, DABC 는 서로 다른 네 가지 // In a row ABCD, BCDA, CDAB and DABC are four different orders
+ 이 네 줄의 양 끝을 이어 둥글게 말면 모두 같은 모양이 돼요. 돌리면 겹치거든요. 그래서 4명이면 4번씩, n명이면 n번씩 겹쳐 세게 돼요. // Bend each row into a ring and all four become the same picture, for one turns into another. So with 4 people every seating is counted 4 times, with n people n times.
+ n!을 n으로 나누면 (n − 1)! 이에요. // Divide n! by n and you get (n − 1)!.
= 한 사람을 먼저 앉히기 // Seat one person first
- 아무나 한 사람을 앉혀요. 모든 자리가 똑같으니 방법은 1가지예요. // Seat anyone at all. Every chair is alike, so there is 1 way.
- 이제 그 사람이 기준! "그 사람의 오른쪽 첫째, 둘째…"가 생겨 나머지는 한 줄과 같아요. // Now that person is a landmark: first to the right, second to the right… and the rest are in a row.
- 나머지 n − 1명을 세우는 방법은 (n − 1)! // The other n − 1 can be placed in (n − 1)! ways.
= 원이 아닌 탁자 // Tables that are not round
% 탁자 ; 돌려서 같은 모양 ; 방법의 수 / 원 (4명) ; 4번 ; 4! ÷ 4 = 6 / 정사각형 (한 변에 1명씩 4명) ; 4번 ; 4! ÷ 4 = 6 / 긴 직사각형 (긴 변에 2명씩 4명) ; 2번 ; 4! ÷ 2 = 12 // table ; turns that look alike ; ways / round, 4 people ; 4 ; 4! ÷ 4 = 6 / square, 1 on each side ; 4 ; 4! ÷ 4 = 6 / long table, 2 on each long side ; 2 ; 4! ÷ 2 = 12
+ 비결은 하나! "몇 번 돌려야 모두 겹치나"로 n!을 나누면 돼요. // One secret: divide n! by the number of turns that leave the table looking the same.
? 5명이 둥근 탁자에 앉는 방법은? // How many ways can 5 people sit at a round table?
> 한 사람을 고정한다 || fix one person :: 돌려서 같은 것을 하나로 // So turns are not counted twice
> 나머지 4명을 줄 세운다: 4! || line up the other 4: 4!
> 4 × 3 × 2 × 1 = 24
^ 5! ÷ 5 = 120 ÷ 5 = 24
? 부부 3쌍이 둥근 탁자에 부부끼리 이웃하여 앉는 방법은? // Three couples sit at a round table with each couple together. How many ways?
> 부부를 한 덩어리로 묶는다 → 3덩어리 || tie each couple into a block → 3 blocks
> (3 - 1)! = 2 :: 덩어리 3개의 원순열 // Three blocks around a table
> 2 × 2 × 2 = 8 :: 부부마다 자리를 바꿀 수 있다 // Each couple can swap
> 2 × 8 = 16
? 정사각형 탁자의 한 변에 2명씩 8명이 앉는 방법은 원순열의 몇 배? // Eight people sit at a square table, 2 on each side. How many times the circular number is this?
> 원: 8! ÷ 8 || round: 8! ÷ 8 :: 8번 돌리면 모두 겹친다 // 8 turns look alike
> 정사각형: 8! ÷ 4 || square: 8! ÷ 4 :: 90°씩 4번만 겹친다 // Only the 4 quarter-turns look alike
> (8! ÷ 4) ÷ (8! ÷ 8) = 2
^ 한 변의 왼쪽 자리와 오른쪽 자리가 서로 다른 자리라서 2배 // Twice, because the left and right seat of a side are different
? 남학생 4명과 여학생 4명이 둥근 탁자에 번갈아 앉는 방법은? // Four boys and four girls sit alternately at a round table. How many ways?
> 남학생을 먼저 앉힌다: (4 - 1)! = 6 || seat the boys first: (4 - 1)! = 6
> 남학생 사이의 빈자리 4곳은 이제 서로 다르다 || the 4 gaps between them are now all different :: 남학생이 기준이 되었다 // The boys are landmarks
> 여학생: 4! = 24 || the girls: 4! = 24 :: 또 (4 − 1)! 로 세지 않는다 // Not (4 − 1)! again
> 6 × 24 = 144
! 원순열도 n! 이다 :: 돌려서 같은 n개를 하나로 센다 // Circular orders number n! :: The n turned copies count as one
! 둘째 무리도 (n − 1)! 로 센다 :: 첫 무리가 앉으면 자리가 구별된다 // Use (n − 1)! for the second group too :: Once the first group sits, the seats differ
! 네모 탁자도 (n − 1)! 이다 :: 겹치는 회전의 수로 나눈다 // A square table also has (n − 1)! :: Divide by the number of matching turns
& 4명이 둥근 탁자에? :: 6 // 4 people, round table? :: 6
& 7명의 원순열은 몇 팩토리얼? :: 6! // 7 people: which factorial? :: 6!
& 2명이 둥근 탁자에? :: 1 // 2 people, round table? :: 1
* 둥글면 한 사람을 기준으로 앉히고 나머지를 줄 세운다. // Round table: fix one person, then line up the rest.
# 중복순열
~ 휴대폰 비밀번호 네 자리는 왜 10000가지일까요? 7777처럼 같은 숫자를 또 써도 되기 때문이에요. 쓴 카드를 다시 돌려놓는 놀이예요. // Why are there 10000 four-digit PINs? Because you may reuse a digit, as in 7777. It is a game where every card goes back.
= 자리마다 n가지 // n choices for every place
$ n × n × … × n = n^r
@ ce; 10,10,10,10; × :: 자리마다 10가지, 곱하면 10⁴ = 10000 // Ten choices each: 10⁴ = 10000
+ 보통 순열은 하나를 쓰면 다음 자리에서 한 가지가 줄어요. 중복순열은 줄지 않으니 같은 수를 r번 곱해요. // In an ordinary permutation each use leaves one fewer. Here nothing runs out, so the same number is multiplied r times.
% 셈 ; 또 써도 되나 ; 1, 2, 3으로 두 자리 수 / 순열 ; 안 된다 ; 3 × 2 = 6 / 중복순열 ; 된다 ; 3 × 3 = 9 // count ; may we reuse ; two digits from 1, 2, 3 / permutation ; no ; 3 × 2 = 6 / with repetition ; yes ; 3 × 3 = 9
= 무엇이 지수일까 // Which number is the power?
+ 편지 3통을 우체통 2개에 넣어요. 2^3 일까요, 3^2 일까요? "고르는 쪽"이 누구인지 물어보세요. 편지는 저마다 우체통을 하나 골라요. // Post 3 letters in 2 boxes: 2^3 or 3^2? Ask who does the choosing. Each letter picks one box.
- 첫째 편지 2가지, 둘째 편지 2가지, 셋째 편지 2가지 // 1st letter 2 ways, 2nd letter 2 ways, 3rd letter 2 ways
- 2 × 2 × 2 = 2^3 = 8. 고르는 쪽(편지)이 지수! // 2 × 2 × 2 = 2^3 = 8. The choosers, the letters, make the power!
+ 빈 우체통은 있어도 되지만, 갈 곳이 없는 편지는 있으면 안 되죠. 반드시 하나를 고르는 쪽이 지수예요. // A box may stay empty, but no letter may stay homeless. Whatever must pick exactly one is the power.
= 함수의 개수 // Counting functions
+ 집합 X의 원소 r개가 Y의 원소 n개 중 하나씩을 골라 가리키는 것이 함수예요. 그래서 함수의 개수도 n^r! // A function lets each of the r elements of X point to one of the n elements of Y. So there are n^r functions!
? 숫자 1, 2, 3으로 중복을 허락해 만드는 네 자리 수는? // Four-digit numbers from 1, 2, 3 with repeats allowed?
> 자리가 4개, 자리마다 3가지 || 4 places, 3 choices each
> 3 × 3 × 3 × 3 = 3^4
> 81
? 서로 다른 편지 5통을 우체통 3개에 넣는 방법은? // Post 5 different letters in 3 boxes. How many ways?
> 고르는 쪽은 편지 → 지수는 5 || the letters choose → the power is 5
> 3^5 = 3 × 3 × 3 × 3 × 3
> 243
? 0, 1, 2로 중복을 허락해 만드는 세 자리 수는? // Three-digit numbers from 0, 1, 2 with repeats allowed?
> 백의 자리: 1, 2 → 2가지 || hundreds: 1 or 2 → 2 ways :: 0으로 시작하면 세 자리 수가 아니다 // Starting with 0 is not a three-digit number
> 십, 일의 자리: 3가지씩 || tens and ones: 3 ways each
> 2 × 3 × 3 = 18
? 편지 4통을 우체통 A, B에 넣을 때 빈 우체통이 없는 방법은? // Post 4 letters in boxes A and B so that neither is empty. How many ways?
> 모든 방법: 2^4 = 16 || all ways: 2^4 = 16
> A가 빈 경우 1, B가 빈 경우 1 || A empty: 1, B empty: 1 :: 모두 한 통에 몰린 경우 // All in one box
> 16 - 1 - 1 = 14
! 편지 5통, 우체통 3개는 5^3 :: 편지가 고르므로 3^5 // 5 letters, 3 boxes: 5^3 :: The letters choose: 3^5
! 0도 맨 앞에 올 수 있다 :: 맨 앞은 0을 빼고 센다 // 0 can lead :: Leave 0 out for the first place
! 순서가 없어도 n^r :: 순서가 있을 때만. 없으면 중복조합 // n^r works without order too :: Only with order; otherwise use nHr
& 동전을 5번 던진 결과의 수는? :: 32 // Outcomes of 5 coin flips? :: 32
& O, X 문제 10개에 답하는 방법은? :: 2^10 = 1024 // Ways to answer 10 true/false questions? :: 2^10 = 1024
& 원소 3개에서 원소 4개로 가는 함수는? :: 4^3 = 64 // Functions from 3 elements to 4? :: 4^3 = 64
* 다시 써도 되면 곱하는 수가 줄지 않는다: n^r. 고르는 쪽이 지수. // Reuse means the factor never shrinks: n^r, and the choosers are the power.
# 같은 것이 있는 순열
~ BANANA의 글자를 섞으면 몇 가지 단어가 될까요? A가 셋이나 있어서, A끼리 자리를 바꿔도 아무도 눈치채지 못해요! // How many words can you make by shuffling BANANA? It has three As, and if they swap places nobody can tell!
= 이름표를 붙였다 떼기 // Put labels on, then take them off
$ {n!|p! q!}
@ ce; A,A,B,C :: 두 A를 바꾸어도 똑같은 줄 // Swap the two As: the same row
- 똑같은 A 둘에 1번, 2번 이름표를 붙이면 모두 달라서 4! = 24가지 // Label the As 1 and 2. All different now: 4! = 24.
- 이름표를 떼면 두 줄씩 같아져요. A₁A₂BC 와 A₂A₁BC 가 모두 AABC. // Take the labels off and rows match in pairs: A₁A₂BC and A₂A₁BC are both AABC.
- 그래서 24 ÷ 2! = 12 // So 24 ÷ 2! = 12.
+ 같은 것이 p개면 p!번씩 겹쳐요. 2개면 2, 3개면 3이 아니라 6이에요! // With p equal items each row is counted p! times: 2 for two, but 6, not 3, for three!
= 가장 짧은 길 // Shortest paths
@ ce; →,→,→,→,↑,↑ :: 오른쪽 4번, 위 2번을 줄 세우면 길 하나 // Line up 4 rights and 2 ups: that is one path
+ 바둑판 길에서 돌아가지 않고 가려면 오른쪽 몇 번, 위로 몇 번이 정해져 있어요. 순서만 다를 뿐! 그래서 길의 수 = 화살표를 줄 세우는 방법의 수예요. // On a grid the shortest way always uses the same numbers of rights and ups; only the order differs. So paths = ways to line up arrows.
+ 어떤 점을 꼭 지나야 하면 그 점까지의 길의 수와 그 점부터의 길의 수를 곱해요. // If you must pass a point, multiply the paths to it by the paths from it.
= 순서가 정해진 것도 같은 것 // A fixed order means “the same”
+ "a는 b보다 앞에"처럼 순서가 정해졌다면 둘을 같은 글자 □, □로 보고 줄 세운 뒤, 앞에서부터 a, b를 넣으면 돼요. // If a must come before b, treat both as the same letter □, line up, then fill in a and b from the front.
? A, A, B, C를 한 줄로 놓는 방법은? // Ways to line up A, A, B, C?
> 4! = 24 :: 모두 다르다고 본다 // Pretend they all differ
> 24 ÷ 2! = 12 :: A 두 개가 바뀐 것은 같다 // Swapping the As changes nothing
> 12
? 오른쪽 4칸, 위로 2칸인 곳까지 가장 짧은 길은 몇 가지? // How many shortest paths lead 4 right and 2 up?
> → 4개와 ↑ 2개를 줄 세운다 || line up 4 → and 2 ↑
> {6!|4! 2!} = {6 × 5|2 × 1} :: 4!을 약분 // Cancel 4!
> 15
^ 6자리에서 ↑의 자리 2개를 고르는 6C2 = 15 와 같다 // Same as choosing 2 of 6 places for ↑: 6C2 = 15
? 1, 1, 2, 2, 3으로 만드는 다섯 자리 수는? // Five-digit numbers from 1, 1, 2, 2, 3?
> 5! = 120
> 120 ÷ 2! ÷ 2! = 120 ÷ 4 :: 1끼리, 2끼리 // The 1s and the 2s
> 30
? a, b, c, d, e를 한 줄로 놓을 때 a, b, c가 이 순서로 오는 방법은? // Line up a, b, c, d, e with a, b, c in this order. How many ways?
> a, b, c → □, □, □ :: 순서가 정해졌으니 같은 글자로 // Their order is fixed, so make them equal
> □, □, □, d, e → {5!|3!}
> = 5 × 4 = 20
^ a, b, c의 순서 6가지 중 1가지만 맞으므로 120 ÷ 6 = 20 // Only 1 of the 6 orders of a, b, c fits: 120 ÷ 6 = 20
! 같은 것이 3개면 3으로 나눈다 :: 3! = 6 으로 나눈다 // Three equal items: divide by 3 :: Divide by 3! = 6
! {n!|p! q!} 에서 분모를 더한다 :: 2! 2! = 4, 곱한다 // Add the factorials below :: Multiply: 2! 2! = 4
! 길 문제에서 4 × 2 = 8 :: 화살표를 줄 세워 15 // Paths 4 right, 2 up: 4 × 2 = 8 :: Line up arrows: 15
& BANANA를 섞으면? :: 6! ÷ (3! 2!) = 60 // Shuffle BANANA? :: 6! ÷ (3! 2!) = 60
& a, a, b를 줄 세우면? :: 3 // Line up a, a, b? :: 3
& 오른쪽 3, 위 3의 가장 짧은 길은? :: 20 // Shortest paths 3 right, 3 up? :: 20
* 모두 다르다고 세고, 같은 것끼리 바꾼 수로 나눈다. // Count as if all differ, then divide by the invisible swaps.
# 중복조합
~ 아이스크림 가게에서 세 가지 맛으로 다섯 덩이! 초코만 다섯 덩이여도 좋아요. 어떤 맛을 먼저 담았는지는 상관없고 "맛마다 몇 덩이"만 중요해요. // Five scoops from three flavours! Five chocolates are fine. The order of scooping does not matter, only how many of each.
= 막대와 공 // Bars and balls
$ nHr = (n+r−1)Cr
@ ce; ●,●,|,●,|,●,● :: 초코 2, 딸기 1, 바닐라 2 // Chocolate 2, strawberry 1, vanilla 2
- 덩이 5개를 공 ●로, 맛의 경계를 막대로 나타내요. 맛이 3가지면 막대는 2개! // Scoops are balls; bars separate the flavours. Three flavours need 2 bars!
- 공 5개와 막대 2개를 줄 세울 때마다 고르는 방법이 하나씩 정해져요. // Every row of 5 balls and 2 bars is exactly one choice.
- 7자리 중 공이 앉을 5자리를 고르면 7C5 = 7C2 = 21 // Choose 5 of 7 places for the balls: 7C5 = 7C2 = 21.
= 방정식으로 보기 // Seen as an equation
+ 맛마다의 개수를 x, y, z라 하면 x + y + z = 5. 그래서 "0 이상의 정수해의 개수" = 3H5. // Call the amounts x, y, z: then x + y + z = 5. So the number of whole-number solutions from 0 up is 3H5.
+ "하나 이상씩"이라면 미리 하나씩 나누어 주고 남은 것만 나눠요. // If everyone must get at least one, hand out one each first and share only the rest.
= 네 가지 세기 한눈에 // The four ways to count
% 뽑기 ; 순서 있음 ; 순서 없음 / 다시 못 고름 ; nPr ; nCr / 다시 고름 ; n^r ; nHr // choosing ; order matters ; order does not / no repeats ; nPr ; nCr / repeats ; n^r ; nHr
@ tb; 3개에서 2개//2 from 3,순서 O//ordered,순서 X//unordered/중복 X//no repeats,6,3/중복 O//repeats,9,6 :: 3개에서 2개를 고르는 네 가지 셈 // Choosing 2 from 3, counted in four ways
? 과일 3종류에서 5개를 고르는 방법은? (같은 것 여러 개 가능) // Choose 5 pieces from 3 kinds of fruit, repeats allowed. How many ways?
> 공 5개, 막대 2개 || 5 balls, 2 bars :: 종류 3 − 1 = 2 // Kinds 3 − 1 = 2
> 3H5 = 7C5 = 7C2
> {7 × 6|2 × 1} = 21
? x + y + z = 8 의 음이 아닌 정수해의 개수는? // How many solutions of x + y + z = 8 in whole numbers from 0?
> 공 8개를 x, y, z 세 칸에 나눈다 || share 8 balls among x, y, z
> 3H8 = 10C8 = 10C2
> {10 × 9|2 × 1} = 45
? 같은 공 7개를 상자 3개에, 빈 상자 없이 넣는 방법은? // Put 7 identical balls in 3 boxes with none empty. How many ways?
> 상자마다 1개씩 먼저 → 4개가 남는다 || one in each box first → 4 left
> 3H4 = 6C4 = 6C2 = 15
> 15
^ 공 7개 사이의 틈 6곳에 막대 2개를 꽂는 6C2 와 같다 // Same as putting 2 bars in the 6 gaps between 7 balls: 6C2
? x + y + z = 10, x ≥ 1, y ≥ 2, z ≥ 3 인 정수해의 개수는? // How many integer solutions has x + y + z = 10 with x ≥ 1, y ≥ 2, z ≥ 3?
> x = a + 1, y = b + 2, z = c + 3 (a, b, c ≥ 0) :: 필요한 만큼 먼저 준다 // Give out what is required first
> a + b + c = 10 - 6 = 4
> 3H4 = 6C4 = 15
! 3H5 = 5C3 :: (3 + 5 − 1)C5 = 7C5 // 3H5 = 5C3 :: (3 + 5 − 1)C5 = 7C5
! 막대는 종류의 수만큼 :: 하나 적다. 3칸이면 2개 // As many bars as kinds :: One fewer: 3 groups, 2 bars
! 서로 다른 공을 넣을 때도 nHr :: 다른 공이면 n^r // Different balls also use nHr :: For different balls it is n^r
& 2H3은? :: 4 // 2H3? :: 4
& 4H2는? :: 10 // 4H2? :: 10
& x + y = 6 의 음이 아닌 정수해는? :: 7개 // Solutions of x + y = 6 from 0 up? :: 7
* 순서 없이 또 고르면 공 r개와 막대 n − 1개를 줄 세운다. // Repeats without order: line up r balls and n − 1 bars.
# 이항정리
~ (a + b)^10 을 손으로 펼치면 하루가 다 가요. 하지만 "괄호마다 a나 b를 하나씩 고르기"라고 생각하면 원하는 항만 콕 집어낼 수 있어요. // Expanding (a + b)^10 by hand takes all day. See it as choosing a or b from each bracket, and you can pluck out just the term you want.
= 고르는 방법이 곧 계수 // Choices become coefficients
$ (a + b)^n = Σ nCr a^(n − r) b^r
@ tb; b의 개수//number of b,0,1,2,3/항//term,a^3,a^2b,ab^2,b^3/방법//ways,1,3,3,1 :: (a + b)³ : 괄호 3개에서 b를 몇 번 골랐나 // (a + b)³: how many of the 3 brackets gave b
+ a^2b 가 나오려면 괄호 셋 중 하나에서만 b를 골라야 해요. 그 방법이 3C1 = 3가지라서 3a^2b! // To get a^2b, take b from just one of three brackets. There are 3C1 = 3 ways, so 3a^2b!
= 파스칼의 삼각형 // Pascal’s triangle
% n ; 계수 ; 합 / 1 ; 1, 1 ; 2 / 2 ; 1, 2, 1 ; 4 / 3 ; 1, 3, 3, 1 ; 8 / 4 ; 1, 4, 6, 4, 1 ; 16 // n ; coefficients ; sum / 1 ; 1, 1 ; 2 / 2 ; 1, 2, 1 ; 4 / 3 ; 1, 3, 3, 1 ; 8 / 4 ; 1, 4, 6, 4, 1 ; 16
+ 이웃한 두 수를 더하면 아랫줄의 수! 합이 2, 4, 8, 16인 까닭은 a = b = 1 을 넣으면 (1 + 1)^n 이 되기 때문이에요. // Two neighbours add to the number below! The sums 2, 4, 8, 16 come from a = b = 1, which gives (1 + 1)^n.
$ nC0 + nC1 + … + nCn = 2^n
= 원하는 항 찾기 // Hunting one term
- 일반항 nCr a^(n − r) b^r 을 쓴다. 부호와 숫자도 함께! // Write the general term nCr a^(n − r) b^r, signs and numbers included!
- x의 지수만 모아 원하는 차수와 같다고 놓는다. // Collect the powers of x and set them equal to the one you want.
- r을 구해 계수를 계산한다. // Find r and work out the coefficient.
? (x + 1)^6 의 x^4 의 계수는? // Find the coefficient of x^4 in (x + 1)^6.
> 일반항: 6Cr x^(6 − r) × 1^r || general term: 6Cr x^(6 − r) × 1^r
> 6 - r = 4 → r = 2
> 6C2 = {6 × 5|2 × 1} = 15
? (2x − 1)^4 의 x^3 의 계수는? // Find the coefficient of x^3 in (2x − 1)^4.
> 일반항: 4Cr (2x)^(4 − r) (−1)^r || general term: 4Cr (2x)^(4 − r) (−1)^r
> 4 - r = 3 → r = 1
> 4C1 × 2^3 × (−1) = 4 × 8 × (−1) :: 2도 세제곱한다 // Cube the 2 as well
> -32
? (x + {1|x})^6 의 상수항은? // Find the constant term of (x + {1|x})^6.
> 일반항: 6Cr x^(6 − r) × {1|x^r} = 6Cr x^(6 − 2r) || general term: 6Cr x^(6 − r) × {1|x^r} = 6Cr x^(6 − 2r)
> 6 - 2r = 0 → r = 3 :: 상수항은 x⁰ // Constant means x⁰
> 6C3 = 20
? (1 + x)(1 + 2x)^5 의 x^2 의 계수는? // Find the coefficient of x^2 in (1 + x)(1 + 2x)^5.
> (1 + 2x)^5 의 x^2 항: 5C2 × 2^2 = 40 || x^2 in (1 + 2x)^5: 5C2 × 2^2 = 40
> (1 + 2x)^5 의 x 항: 5C1 × 2 = 10 || x in (1 + 2x)^5: 5C1 × 2 = 10
> 1 × 40 + 1 × 10 = 50 :: x²은 (1과 x²)에서, (x와 x)에서 나온다 // x² comes from 1 with x², and from x with x
! (2x)^3 = 2x^3 :: 8x^3. 숫자도 세제곱 // (2x)^3 = 2x^3 :: 8x^3: cube the number too
! (a + b)^3 = a^3 + b^3 :: 가운데 3a^2b + 3ab^2 이 있다 // (a + b)^3 = a^3 + b^3 :: The middle 3a^2b + 3ab^2 is missing
! 계수는 nCr 뿐 :: 앞의 숫자와 부호도 곱한다 // The coefficient is just nCr :: Multiply by the numbers and signs too
& (x + 1)^5 의 x^2 의 계수는? :: 10 // Coefficient of x^2 in (x + 1)^5? :: 10
& 5C0 + 5C1 + … + 5C5는? :: 32 // 5C0 + 5C1 + … + 5C5? :: 32
& (x − 1)^3 의 상수항은? :: −1 // Constant term of (x − 1)^3? :: −1
* 괄호마다 하나씩 고르는 방법의 수가 계수다. // The number of ways to choose is the coefficient.`;

  W.h3u2 = `
# 확률의 덧셈정리
~ "강아지를 좋아하는 사람 손!" 15명. "고양이를 좋아하는 사람 손!" 12명. 우리 반은 20명인데 27명? 두 번 손든 친구가 있었던 거예요. // Hands up for dogs: 15. Hands up for cats: 12. But the class has only 20 people! Someone raised a hand twice.
= 겹친 곳은 한 번만 // Count the overlap once
$ P(A∪B) = P(A) + P(B) − P(A∩B)
@ vn; 0.3; 0.2; 0.2; 0.3 :: P(A) = 0.5, P(B) = 0.4, 겹침 0.2 → 합친 곳 0.7 // P(A) = 0.5, P(B) = 0.4, overlap 0.2 → together 0.7
+ P(A) + P(B) 를 하면 가운데를 두 번 더하게 돼요. 한 번 빼면 딱 맞아요. // P(A) + P(B) adds the middle twice. Take it away once and it is right.
= 겹치지 않을 때: 배반사건 // No overlap: mutually exclusive events
@ vn; 3; ; 5 :: 주사위의 3과 5는 함께 나올 수 없다 // One die cannot show 3 and 5 at once
+ 둘이 동시에 일어날 수 없으면 P(A∩B) = 0 이라 그냥 더해요. // If both cannot happen together, P(A∩B) = 0 and you simply add.
$ P(A∪B) = P(A) + P(B)
= 말을 기호로 // From words to symbols
% 말 ; 기호 / A 또는 B ; A∪B / A 그리고 B ; A∩B / A가 아니다 ; Aᶜ / 둘 다 아니다 ; (A∪B)ᶜ // words ; symbols / A or B ; A∪B / A and B ; A∩B / not A ; Aᶜ / neither ; (A∪B)ᶜ
- 수학에서 "또는"은 둘 다인 경우도 넣어요. // In maths “or” includes the case of both.
- 확률이 1을 넘으면 겹친 곳을 빼지 않은 거예요! // A probability above 1 means you forgot the overlap!
? P(A) = 0.5, P(B) = 0.4, P(A∩B) = 0.2 일 때 P(A∪B)는? // P(A) = 0.5, P(B) = 0.4, P(A∩B) = 0.2. Find P(A∪B).
> P(A∪B) = P(A) + P(B) - P(A∩B)
> 0.5 + 0.4 - 0.2
> 0.7
? 1부터 20까지의 카드에서 2의 배수 또는 5의 배수가 나올 확률은? // From cards 1 to 20, find the probability of a multiple of 2 or of 5.
> 2의 배수 10장, 5의 배수 4장 || multiples of 2: 10, of 5: 4
> 둘 다: 10의 배수 2장 || both: 2 multiples of 10 :: 10, 20
> 10 + 4 - 2 = 12
> {12|20} = {3|5}
? 두 주사위의 합이 3 또는 10일 확률은? // Two dice: find the probability that the sum is 3 or 10.
> 합 3: (1,2), (2,1) → 2가지 || sum 3: (1,2), (2,1) → 2 ways
> 합 10: (4,6), (5,5), (6,4) → 3가지 || sum 10: (4,6), (5,5), (6,4) → 3 ways
> {2|36} + {3|36} = {5|36} :: 합이 동시에 3이고 10일 수는 없다 // A sum cannot be both
? P(A∪B) = 0.8, P(A) = 0.5, P(A∩B) = 0.1 일 때 B만 일어날 확률은? // P(A∪B) = 0.8, P(A) = 0.5, P(A∩B) = 0.1. Find the probability of B only.
> 0.8 = 0.5 + P(B) - 0.1 → P(B) = 0.4
> B만 = P(B) - P(A∩B) = 0.4 - 0.1 || B only = P(B) - P(A∩B) = 0.4 - 0.1
> 0.3
^ B만 = P(A∪B) − P(A) = 0.8 − 0.5 = 0.3 // B only = P(A∪B) − P(A) = 0.8 − 0.5 = 0.3
! 늘 P(A) + P(B) :: 겹치면 한 번 뺀다 // Always P(A) + P(B) :: Subtract the overlap once
! 겹친 곳을 두 번 뺀다 :: 한 번만 뺀다 // Subtract the overlap twice :: Only once
! "또는"은 둘 중 하나만 :: 둘 다여도 된다 // “Or” means exactly one :: Both is allowed too
& 주사위에서 2 또는 5가 나올 확률은? :: {1|3} // A die shows 2 or 5? :: {1|3}
& 주사위에서 짝수 또는 6일 확률은? :: {1|2} // A die shows an even number or 6? :: {1|2}
& 배반사건이면 P(A∩B)는? :: 0 // For exclusive events, P(A∩B)? :: 0
* 더하고, 겹친 곳은 한 번 뺀다. // Add, then take the overlap away once.
# 여사건
~ "적어도 한 문제는 틀릴 확률"을 물으면 1개 틀림, 2개 틀림, 3개 틀림… 끝이 없죠. 반대편은 딱 하나, "모두 맞힘"이에요. // “At least one wrong” means one wrong, two wrong, three wrong… it goes on. The opposite is a single case: all right.
= 반대쪽에서 빼기 // Subtract from the other side
$ P(A) = 1 − P(Aᶜ)
@ bar; 25:모두 6이 아님//no six; 11:적어도 하나//at least one :: 주사위 2개의 36가지: 25와 11 // The 36 results of two dice: 25 and 11
+ 일어나거나 일어나지 않거나 둘 중 하나! 그래서 두 확률의 합은 언제나 1이에요. // It happens or it does not. So the two always add to 1.
= 언제 쓸까 // When to use it
% 문제의 말 ; 반대쪽 / 적어도 하나가 ~ ; 하나도 ~ 아니다 / 서로 다르다 ; 모두 같다 (두 개일 때) / 3 이상 ; 2 이하 / 만나지 못한다 ; 만난다 // the question says ; the opposite / at least one ; none at all / different, for two things ; the same / 3 or more ; 2 or fewer / they miss each other ; they meet
- 반대말을 정확히! "적어도 하나가 6"의 반대는 "모두 6"이 아니라 "6이 하나도 없음"이에요. // Get the opposite right! Opposite to “at least one six” is “no six”, not “all sixes”.
- 세는 경우가 많은 쪽을 피하고 적은 쪽을 세요. // Avoid the side with many cases; count the small one.
? 주사위 2개를 던져 적어도 하나가 6일 확률은? // Two dice: find the probability of at least one 6.
> 반대: 6이 하나도 없다 || opposite: no 6 at all
> {5|6} × {5|6} = {25|36}
> 1 - {25|36} = {11|36}
? 빨강 4개, 파랑 3개에서 2개를 꺼낼 때 적어도 하나가 파랑일 확률은? // From 4 red and 3 blue balls take 2. Find the probability of at least one blue.
> 반대: 둘 다 빨강 || opposite: both red
> {4C2|7C2} = {6|21} = {2|7}
> 1 - {2|7} = {5|7}
^ 파랑 1개 4 × 3 = 12, 2개 3 → {15|21} = {5|7} // One blue 4 × 3 = 12, two blue 3 → {15|21} = {5|7}
? 두 주사위의 눈이 서로 다를 확률은? // Two dice: find the probability that they differ.
> 반대: 같다 → (1,1), …, (6,6) 6가지 || opposite: the same → (1,1), …, (6,6), 6 ways
> {6|36} = {1|6}
> 1 - {1|6} = {5|6}
? 4명 중 생일의 요일이 같은 사람이 있을 확률은? (요일은 모두 {1|7} 씩) // Among 4 people, find the probability that some share a birth weekday, each day having {1|7}.
> 반대: 4명의 요일이 모두 다르다 || opposite: all 4 weekdays differ
> {7 × 6 × 5 × 4|7^4} = {840|2401} = {120|343} :: 7로 약분 // Cancel 7
> 1 - {120|343} = {223|343} :: 약 65%. 생각보다 크다! // About 65%, more than you would think!
! "적어도 하나"의 반대는 "모두" :: "하나도 아니다" // The opposite of “at least one” is “all” :: It is “none”
! 1에서 빼는 것을 잊는다 :: 구한 것은 반대쪽의 확률 // Forgetting to subtract from 1 :: You found the opposite side
! 세 개가 "모두 같다"의 반대는 "모두 다르다" :: 둘만 같은 경우도 있다 // For three, “not all the same” is “all different” :: Two may match
& 비 올 확률 0.3이면 안 올 확률은? :: 0.7 // Rain has 0.3; no rain? :: 0.7
& 동전 3개, 적어도 하나가 앞면일 확률은? :: {7|8} // 3 coins, at least one head? :: {7|8}
& "3 이상"의 반대는? (정수) :: 2 이하 // The opposite of “3 or more”, in integers? :: 2 or fewer
* "적어도"가 보이면 1에서 반대쪽을 뺀다. // See “at least”? Take the opposite from 1.
# 조건부확률
~ 스무고개를 해요. "동물인가요?" "네!" 그 순간 물건은 모두 사라지고 동물만 남아요. 조건부확률은 정보를 듣고 세상을 좁히는 일이에요. // Twenty questions! “Is it an animal?” “Yes!” At once all other things vanish. Conditional probability is shrinking the world after a clue.
= 전체가 A로 줄어든다 // The whole shrinks to A
$ P(B∣A) = {P(A∩B)|P(A)}
@ vn; 4; 4; 5; 7; A; B :: A: 여학생, B: 안경. A일 때는 A의 원 8명만 남고, 그중 B는 4명 // A: girls, B: glasses. Given A, only the 8 inside A remain, and 4 of them are in B
+ 막대 ∣ 는 "~일 때"로 읽어요. P(B∣A)는 "A일 때 B일 확률". 뒤에 있는 것이 조건이에요. // Read the bar ∣ as “given”. P(B∣A) is the probability of B given A. The condition stands behind the bar.
= 표로 풀면 쉽다 // A table makes it easy
@ tb; 사람//people,안경//glasses,안경 없음//none,합//total/남//boys,5,7,12/여//girls,4,4,8/합//total,9,11,20 :: 20명의 안경 // Glasses among 20 students
- "여학생일 때 안경" → 여학생 줄만 봐요: {4|8} // “Glasses, given a girl” → look only at the girls’ row: {4|8}
- "안경일 때 여학생" → 안경 칸만 봐요: {4|9} // “A girl, given glasses” → look only at the glasses column: {4|9}
+ 분자는 똑같이 4인데 분모가 달라요. 무엇을 알고 있는지에 따라 확률이 달라지는 거예요. // The top is 4 both times, but the bottom differs. What you know changes the probability.
= P(B∣A)와 P(A∩B) // P(B∣A) versus P(A∩B)
% 기호 ; 뜻 ; 위 표에서 / P(여∩안경) ; 20명 중 둘 다 ; {4|20} / P(안경∣여) ; 여학생 8명 중 ; {4|8} // symbol ; meaning ; in the table / P(girl∩glasses) ; both, out of 20 ; {4|20} / P(glasses∣girl) ; out of the 8 girls ; {4|8}
? 남학생 12명 중 5명, 여학생 8명 중 4명이 안경을 썼습니다. 뽑힌 학생이 여학생일 때 안경을 썼을 확률은? // Glasses are worn by 5 of 12 boys and 4 of 8 girls. Given that a girl is picked, find the probability of glasses.
> 전체가 여학생 8명으로 줄었다 || the whole shrinks to the 8 girls
> {4|8} = {1|2}
? 위에서 안경 쓴 학생이 뽑혔을 때 남학생일 확률은? // Given that the student wears glasses, find the probability of a boy.
> 전체는 안경 쓴 5 + 4 = 9명 || the whole is 5 + 4 = 9 with glasses
> 그중 남학생 5명 || of these, 5 are boys
> {5|9}
? 주사위 눈이 짝수일 때 그 눈이 4 이상일 확률은? // A die shows an even number. Find the probability that it is 4 or more.
> 짝수: 2, 4, 6 → 3가지 || even: 2, 4, 6 → 3 cases
> 그중 4 이상: 4, 6 → 2가지 || 4 or more: 4, 6 → 2 cases
> {2|3}
^ P(A∩B) ÷ P(A) = {2|6} ÷ {3|6} = {2|3}
? 아이가 둘인 집에 딸이 적어도 하나 있을 때 둘 다 딸일 확률은? (딸과 아들은 {1|2} 씩) // A family with two children has at least one girl. Find the probability of two girls, with girls and boys equally likely.
> (첫째, 둘째) = 딸딸, 딸아들, 아들딸, 아들아들 || (1st, 2nd) = GG, GB, BG, BB
> "딸이 적어도 하나" → 3가지가 남는다 || “at least one girl” leaves 3 cases :: 아들아들만 지워진다 // Only BB is erased
> {1|3} :: {1|2} 이 아니다! // Not {1|2}!
! P(B∣A) = P(A∣B) :: 분모가 다르다 // P(B∣A) = P(A∣B) :: The bottoms differ
! 분모는 늘 전체 :: 조건 A의 개수가 분모 // The bottom is always the whole group :: It is the size of A
! P(A∩B)와 P(B∣A)는 같다 :: 앞은 전체 중, 뒤는 A 중 // P(A∩B) and P(B∣A) are the same :: One is out of everything, the other out of A
& P(A) = 0.5, P(A∩B) = 0.2 면 P(B∣A)는? :: 0.4 // P(A) = 0.5, P(A∩B) = 0.2: P(B∣A)? :: 0.4
& 주사위가 홀수일 때 3일 확률은? :: {1|3} // A die is odd; it is 3? :: {1|3}
& P(A∣A)는? :: 1 // P(A∣A)? :: 1
* 조건을 들으면 세상을 A로 줄이고 그 안에서 다시 센다. // Hear the clue, shrink the world to A, and count again.
# 곱셈정리
~ 비밀의 방에 가려면 첫 문을 통과하고, 이어서 둘째 문도 통과해야 해요. 이어지는 일의 확률은 갈수록 곱해져 작아져요. // To reach the secret room, pass door one and then door two. Probabilities of steps in a row multiply, getting smaller.
= 나뭇가지를 따라 곱하기 // Multiply along the branches
$ P(A∩B) = P(A) × P(B∣A)
@ tr; {3|10}; {7|10}; {2|9}; {7|9}; {3|9}; {6|9} :: 당첨 3개, 꽝 7개에서 넣지 않고 2번 뽑기 // 3 winners and 7 blanks, drawn twice without putting back
- 첫째 가지는 P(A), 둘째 가지는 "앞이 일어났을 때"의 확률 P(B∣A) // The first branch is P(A), the second is P(B∣A), given the first.
- 한 길을 따라가며 곱해요. // Multiply along one path.
- 목적지로 가는 길이 여럿이면 길마다 구해 더해요. // If several paths lead there, add them.
= 넣고 뽑기, 넣지 않고 뽑기 // With and without putting back
% 뽑기 ; 둘째도 당첨일 확률 / 다시 넣는다 ; {3|10} × {3|10} = {9|100} / 넣지 않는다 ; {3|10} × {2|9} = {1|15} // drawing ; both win / put back ; {3|10} × {3|10} = {9|100} / not put back ; {3|10} × {2|9} = {1|15}
= 결과를 보고 원인 맞히기 // From the result back to the cause
@ tr; 0.6; 0.4; 0.02; 0.98; 0.03; 0.97 :: 공장 A와 B, 불량과 정상 // Factories A and B, faulty and good
+ 불량품이 나왔어요. A에서 왔을까요? 불량으로 가는 길은 0.012와 0.012 두 개. 그중 A의 몫을 보면 돼요. 이것이 베이즈의 생각이에요. // A faulty item turns up. Did it come from A? Two paths lead to “faulty”, 0.012 and 0.012; just take A’s share. That is Bayes’ idea.
? 당첨 3개가 든 제비 10개에서 넣지 않고 2개를 뽑을 때 둘 다 당첨일 확률은? // From 10 tickets with 3 winners draw 2 without putting back. Find the probability that both win.
> 첫째: {3|10} || first: {3|10}
> 둘째: 남은 9개 중 당첨 2개 → {2|9} || second: 2 winners among 9 left → {2|9}
> {3|10} × {2|9} = {6|90} = {1|15}
? 공장 A(60%)의 불량률 2%, B(40%)의 불량률 3%일 때 전체 불량률은? // Factory A makes 60% with 2% faulty, B makes 40% with 3% faulty. Find the total fault rate.
> A를 지나는 길: 0.6 × 0.02 = 0.012 || through A: 0.6 × 0.02 = 0.012
> B를 지나는 길: 0.4 × 0.03 = 0.012 || through B: 0.4 × 0.03 = 0.012
> 0.012 + 0.012 = 0.024 → 2.4%
? 위에서 불량품이 나왔을 때 A에서 만들었을 확률은? // An item is faulty. Find the probability that it came from A.
> P(A∣불량) = {P(A∩불량)|P(불량)} || P(A∣faulty) = {P(A∩faulty)|P(faulty)}
> {0.012|0.024}
> {1|2} :: B가 불량률은 높지만 A가 더 많이 만든다 // B has the worse rate, but A makes more
? 100명 중 1명이 걸리는 병의 검사가 환자의 90%, 건강한 사람의 5%에서 양성입니다. 양성일 때 진짜 환자일 확률은? // A disease affects 1 in 100. A test is positive for 90% of the ill and 5% of the healthy. Given a positive, find the probability of being ill.
> 환자이고 양성: 0.01 × 0.9 = 0.009 || ill and positive: 0.01 × 0.9 = 0.009
> 건강한데 양성: 0.99 × 0.05 = 0.0495 || healthy but positive: 0.99 × 0.05 = 0.0495
> {0.009|0.009 + 0.0495} = {90|585} = {2|13}
^ 약 15%! 건강한 사람이 훨씬 많아서 잘못된 양성도 많다 // About 15%! The healthy are so many that false alarms pile up
! 넣지 않고 뽑아도 {3|10} × {3|10} :: 둘째는 {2|9} // Without putting back it is still {3|10} × {3|10} :: The second is {2|9}
! 가지를 따라 더한다 :: 길은 곱하고, 길끼리 더한다 // Add along a branch :: Multiply along, add between paths
! 양성이면 거의 확실히 환자 :: 병이 드물면 그렇지 않다 // A positive means almost surely ill :: Not when the disease is rare
& P(A) = 0.4, P(B∣A) = 0.5면 P(A∩B)는? :: 0.2 // P(A) = 0.4, P(B∣A) = 0.5: P(A∩B)? :: 0.2
& 빨강 2, 파랑 2에서 넣지 않고 2개, 둘 다 빨강은? :: {1|6} // 2 red, 2 blue, two drawn, both red? :: {1|6}
& 한 점에서 나온 가지의 확률의 합은? :: 1 // The branches from one point add to? :: 1
* 길을 따라 곱하고, 길끼리 더한다. // Multiply along a path, add between paths.
# 독립과 종속
~ 동전이 다섯 번 연속 앞면! "이번엔 꼭 뒷면이야!" 아니에요. 동전에는 기억이 없어서 여섯 번째도 반반이에요. // Five heads in a row! Surely tails now? No: a coin has no memory, and the sixth toss is still fifty-fifty.
= 서로 신경 쓰지 않는 사건 // Events that ignore each other
$ P(B∣A) = P(B)
$ P(A∩B) = P(A)P(B)
+ A가 일어났다는 소식을 들어도 B의 확률이 그대로면 독립, 달라지면 종속이에요. // If news of A leaves the probability of B unchanged they are independent; if it changes, dependent.
@ tb; 사건//event,앞//H,뒤//T/1,{1|12},{1|12}/2,{1|12},{1|12}/3,{1|12},{1|12} :: 동전과 주사위: 모든 칸이 {1|2} × {1|6} = {1|12} (4, 5, 6도 같음) // A coin and a die: every cell is {1|2} × {1|6} = {1|12}, and so for 4, 5, 6
= 확인하는 법 // How to check
- P(A), P(B), P(A∩B)를 각각 구해요. // Find P(A), P(B) and P(A∩B) separately.
- P(A) × P(B)와 P(A∩B)를 비교해요. // Compare P(A) × P(B) with P(A∩B).
- 같으면 독립, 다르면 종속. 느낌으로 정하지 않아요! // Equal: independent. Different: dependent. Never decide by feeling!
= 배반과 독립은 다르다 // Exclusive is not independent
% 구분 ; 배반 ; 독립 / 뜻 ; 함께 일어나지 않는다 ; 서로 영향이 없다 / P(A∩B) ; 0 ; P(A)P(B) / 하나가 일어나면 ; 다른 하나는 0 ; 다른 하나는 그대로 // kind ; exclusive ; independent / meaning ; never together ; no influence / P(A∩B) ; 0 ; P(A)P(B) / once one happens ; the other becomes 0 ; the other stays the same
+ A와 B가 독립이면 Aᶜ와 B, A와 Bᶜ, Aᶜ와 Bᶜ도 모두 독립이에요. // If A and B are independent, so are Aᶜ and B, A and Bᶜ, Aᶜ and Bᶜ.
? P(A) = 0.3, P(B) = 0.5, P(A∩B) = 0.15 일 때 독립일까요? // P(A) = 0.3, P(B) = 0.5, P(A∩B) = 0.15. Independent?
> P(A)P(B) = 0.3 × 0.5 = 0.15
> P(A∩B) = 0.15 와 같다 || the same as P(A∩B) = 0.15
> 독립 || independent
? 주사위에서 A: 짝수, B: 3 이하 일 때 독립일까요? // A die: A is even, B is 3 or less. Independent?
> P(A) = {3|6} = {1|2},  P(B) = {3|6} = {1|2}
> 짝수이면서 3 이하: 2뿐 → P(A∩B) = {1|6} || even and 3 or less: only 2 → P(A∩B) = {1|6}
> {1|2} × {1|2} = {1|4} ≠ {1|6} → 종속 || {1|2} × {1|2} = {1|4} ≠ {1|6} → dependent
? A와 B가 독립, P(A) = 0.4, P(B) = 0.5 일 때 P(A∪B)는? // A and B are independent, P(A) = 0.4, P(B) = 0.5. Find P(A∪B).
> P(A∩B) = 0.4 × 0.5 = 0.2 :: 독립이라 곱한다 // Independent, so multiply
> P(A∪B) = 0.4 + 0.5 - 0.2
> 0.7
? 명중률이 {3|4}, {2|3} 인 두 사람이 한 발씩 쏠 때 한 사람만 맞힐 확률은? // Two archers hit with probability {3|4} and {2|3}. Each shoots once. Find the probability that exactly one hits.
> 첫째만: {3|4} × {1|3} = {3|12} || only the first: {3|4} × {1|3} = {3|12}
> 둘째만: {1|4} × {2|3} = {2|12} || only the second: {1|4} × {2|3} = {2|12}
> {3|12} + {2|12} = {5|12} :: 두 경우는 겹치지 않는다 // The two cases do not overlap
! 배반이면 독립 :: 하나가 일어나면 다른 하나가 0이 되니 종속 // Exclusive means independent :: One makes the other 0, so dependent
! 언제나 P(A∩B) = P(A)P(B) :: 독립일 때만 // P(A∩B) = P(A)P(B) always :: Only when independent
! 앞면이 다섯 번 나왔으니 다음은 뒷면 :: 여전히 {1|2} // Five heads, so tails is due :: Still {1|2}
& 독립, P(A) = 0.6, P(B) = 0.5면 P(A∩B)는? :: 0.3 // Independent, 0.6 and 0.5: P(A∩B)? :: 0.3
& 독립이고 P(B) = 0.7이면 P(B∣A)는? :: 0.7 // Independent, P(B) = 0.7: P(B∣A)? :: 0.7
& 넣지 않고 두 번 뽑으면 독립? :: 종속 // Two draws without putting back? :: Dependent
* 소식을 들어도 확률이 그대로면 독립, 곱으로 확인한다. // Independent: the news changes nothing. Check with the product.
# 독립시행
~ 자유투를 세 번 던져 두 번 넣는다? ○○×, ○×○, ×○○. "언제 넣었나"가 세 가지라서 확률도 세 배예요. // Make two of three free throws? ○○×, ○×○, ×○○. There are three ways for “when”, so the probability is three times one of them.
= 한 줄의 확률 × 줄의 수 // One order × number of orders
$ nCr p^r (1 − p)^(n − r)
% 순서 ; 확률 (p = {2|3}) / ○○× ; {2|3} × {2|3} × {1|3} = {4|27} / ○×○ ; {2|3} × {1|3} × {2|3} = {4|27} / ×○○ ; {1|3} × {2|3} × {2|3} = {4|27} // order ; probability with p = {2|3} / ○○× ; {2|3} × {2|3} × {1|3} = {4|27} / ○×○ ; {2|3} × {1|3} × {2|3} = {4|27} / ×○○ ; {1|3} × {2|3} × {2|3} = {4|27}
+ 순서가 달라도 곱은 같으니 {4|27} 을 세 번 더해 {12|27}. 3은 3C2 = "성공한 두 번이 언제인지"를 고르는 수예요. // The product is the same in every order, so add {4|27} three times: {12|27}. The 3 is 3C2, the choices of when the two successes come.
= 조건 확인 // Check the conditions
- 같은 일을 되풀이하고, 매번 확률이 같다. // The same trial is repeated with the same probability.
- 앞의 결과가 뒤에 영향을 주지 않는다. // Earlier results do not affect later ones.
- 넣지 않고 뽑기는 확률이 바뀌므로 독립시행이 아니다. // Drawing without putting back changes the probability, so it does not qualify.
= 전체를 보면 // The whole picture
@ tb; 앞면//heads,0,1,2,3,4/방법//ways,1,4,6,4,1/확률//prob.,{1|16},{4|16},{6|16},{4|16},{1|16} :: 동전 4번: 이항정리의 계수가 그대로 // Four coins: the binomial coefficients appear
? 동전을 5번 던져 앞면이 2번 나올 확률은? // Five coin tosses: find the probability of exactly 2 heads.
> 5C2 = 10 :: 앞면이 나올 때를 고른다 // Choose when heads come
> ({1|2})^2 × ({1|2})^3 = {1|32}
> 10 × {1|32} = {5|16}
? 주사위를 3번 던져 6이 꼭 한 번 나올 확률은? // Three rolls of a die: find the probability of exactly one 6.
> 3C1 = 3
> {1|6} × ({5|6})^2 = {25|216}
> 3 × {25|216} = {25|72}
? 자유투 성공률이 {2|3} 인 선수가 4번 던져 3번 이상 넣을 확률은? // A player scores with probability {2|3}. Find the probability of 3 or more out of 4.
> 3번: 4C3 × ({2|3})^3 × {1|3} = 4 × {8|81} = {32|81} || three: 4C3 × ({2|3})^3 × {1|3} = 4 × {8|81} = {32|81}
> 4번: ({2|3})^4 = {16|81} || four: ({2|3})^4 = {16|81}
> {32|81} + {16|81} = {48|81} = {16|27}
? 동전을 던져 앞면이면 +2, 뒷면이면 −1만큼 움직입니다. 6번 뒤 원점에서 3만큼 오른쪽에 있을 확률은? // Move +2 for heads and −1 for tails. Find the probability of being at 3 after 6 tosses.
> 앞면 x번: 2x - (6 - x) = 3 || x heads: 2x - (6 - x) = 3
> 3x = 9 → x = 3
> 6C3 × ({1|2})^6 = {20|64}
> {5|16}
! nCr 을 빠뜨린다 :: 언제 성공했는지를 고르는 수를 곱한다 // Leaving out nCr :: Multiply by the ways to place the successes
! 실패의 확률을 곱하지 않는다 :: (1 − p)^(n − r) 도 곱한다 // Ignoring the failures :: Multiply by (1 − p)^(n − r)
! "3번 이상"은 3번만 :: 3번과 4번을 모두 더한다 // “3 or more” is just 3 :: Add 3 and 4
& 동전 3번 중 앞면 1번은? :: {3|8} // 1 head in 3 tosses? :: {3|8}
& 동전 4번 모두 앞면은? :: {1|16} // 4 heads in 4? :: {1|16}
& 10번 중 3번 성공하는 순서의 수는? :: 10C3 = 120 // Orders with 3 successes in 10? :: 10C3 = 120
* 한 줄의 확률에 줄의 수 nCr을 곱한다. // One order’s probability times the number of orders, nCr.`;

  W.h3u3 = `
# 확률변수와 확률분포
~ 뽑기 기계에서 나오는 상금은 돌려 봐야 알아요. 하지만 "얼마가 몇 %로 나오나"를 적은 표는 만들 수 있죠. 그 표가 확률분포예요. // You never know what a prize machine will pay. But you can write a table of how much comes how often: that is a probability distribution.
= 결과에 수 붙이기 // Give each outcome a number
@ tb; X,0,1,2/P,{1|4},{1|2},{1|4} :: 동전 2개의 앞면의 수 X // X is the number of heads on two coins
+ 앞뒤, 뒤앞은 둘 다 X = 1. 결과는 네 가지지만 X의 값은 0, 1, 2 세 가지예요. // HT and TH both give X = 1. There are four outcomes but only three values: 0, 1, 2.
$ p₁ + p₂ + … + pₙ = 1
- 확률은 모두 0 이상 1 이하 // Every probability lies from 0 to 1.
- 모두 더하면 1. 빈칸이 있으면 이것으로 구해요. // They add to 1; use that to fill a gap.
= 이산과 연속 // Discrete and continuous
% 종류 ; 이산 ; 연속 / 값 ; 하나씩 셀 수 있다 ; 구간의 모든 수 / 예 ; 주사위의 눈 ; 키, 기다린 시간 / 확률 ; 막대의 높이 ; 곡선 아래의 넓이 // kind ; discrete ; continuous / values ; can be counted ; every number in an interval / example ; the score on a die ; height, waiting time / probability ; height of a bar ; area under a curve
@ gr; -0.4,2.6,-0.3,1.3; F0,2|0.5,0; J0,2|P0.5,0; p2,1 :: f(x) = {1|2}x (0 ≤ x ≤ 2) : 전체 넓이 1 // f(x) = {1|2}x on 0 ≤ x ≤ 2: total area 1
+ 연속이면 한 점의 넓이는 0이라 P(X = 1) = 0. 그래서 P(X ≤ 1)과 P(X < 1)이 같아요. // For a continuous variable one point has no area, so P(X = 1) = 0 and P(X ≤ 1) = P(X < 1).
? P(X = 1) = a, P(X = 2) = 2a, P(X = 3) = 3a 일 때 a는? // P(X = 1) = a, P(X = 2) = 2a, P(X = 3) = 3a. Find a.
> a + 2a + 3a = 1 :: 확률의 합은 1 // Probabilities add to 1
> 6a = 1
> a = {1|6}
? 동전 2개를 던질 때 앞면의 수 X의 분포는? // Two coins are tossed. Find the distribution of the number of heads X.
> 앞앞, 앞뒤, 뒤앞, 뒤뒤: {1|4} 씩 || HH, HT, TH, TT: {1|4} each
> P(X = 0) = {1|4},  P(X = 2) = {1|4}
> P(X = 1) = {1|4} + {1|4} = {1|2}
^ {1|4} + {1|2} + {1|4} = 1
? 0 ≤ x ≤ 2 에서 f(x) = kx 가 확률밀도함수일 때 k는? // f(x) = kx on 0 ≤ x ≤ 2 is a density. Find k.
> 넓이 = 밑변 2, 높이 2k인 삼각형 || area = triangle, base 2 and height 2k
> {1|2} × 2 × 2k = 2k = 1
> k = {1|2}
? 위의 f(x) = {1|2}x 에서 P(1 ≤ X ≤ 2)는? // For f(x) = {1|2}x above, find P(1 ≤ X ≤ 2).
@ gr; -0.4,2.6,-0.3,1.3; F1,2|0.5,0; J0,2|P0.5,0; p1,0.5; p2,1
> 0 ≤ x ≤ 1 의 넓이: {1|2} × 1 × {1|2} = {1|4} || area on 0 ≤ x ≤ 1: {1|2} × 1 × {1|2} = {1|4}
> 1 - {1|4} = {3|4} :: 전체 1에서 뺀다 // Take it from 1
! 확률밀도 f(x)가 곧 확률 :: 넓이가 확률. f(x)는 1을 넘을 수도 있다 // f(x) is the probability :: The area is; f(x) may exceed 1
! 확률의 합을 확인하지 않는다 :: 1이 아니면 어딘가 틀렸다 // Not checking the total :: If it is not 1, something is wrong
! 앞면 0, 1, 2개는 {1|3} 씩 :: 1개가 두 배 자주 나온다 // 0, 1, 2 heads have {1|3} each :: 1 head comes twice as often
& P가 0.2, 0.5, ?일 때 ?는? :: 0.3 // P is 0.2, 0.5, ?: find ?. :: 0.3
& 연속확률변수에서 P(X = 3)은? :: 0 // Continuous X: P(X = 3)? :: 0
& 주사위 눈은 이산? 연속? :: 이산 // Is a die score discrete or continuous? :: Discrete
* 값마다 확률을 적은 표가 분포, 모두 더하면 1. // A distribution lists values with probabilities adding to 1.
# 평균, 분산, 표준편차
~ 1000원을 내면 {1|10} 의 확률로 5000원을 주는 뽑기, 할까요? 여러 번 하면 한 번에 평균 500원을 받는 셈이라 손해예요. 이 "평균 몫"이 기댓값이에요. // Pay 1000 won for a {1|10} chance of 5000 won? Over many tries you average 500 won each, so you lose. That average share is the expected value.
= 값 × 확률을 더하기 // Add value × probability
$ E(X) = x₁p₁ + x₂p₂ + … + xₙpₙ
@ tb; X,0,1,2/P,0.2,0.5,0.3/X × P,0,0.5,0.6 :: E(X) = 0 + 0.5 + 0.6 = 1.1
+ 자주 나오는 값에 무게를 더 실어 균형을 잡은 자리가 평균이에요. // The mean is the balance point when common values weigh more.
= 흩어진 정도 // How spread out
$ V(X) = E(X^2) − (E(X))^2,  σ(X) = √(V(X))
- E(X)를 구해요. // Find E(X).
- X^2 × P 를 모두 더해 E(X^2)을 구해요. // Add all X^2 × P to get E(X^2).
- E(X^2)에서 (E(X))^2을 빼면 분산, √ 를 씌우면 표준편차예요. // Subtract (E(X))^2 for the variance; take the root for the standard deviation.
= 모두에게 b를 더하고 a배 하면 // Add b to everyone, multiply by a
$ E(aX + b) = aE(X) + b,  V(aX + b) = a^2 V(X),  σ(aX + b) = ∣a∣σ(X)
% 바꾸기 ; 평균 ; 분산 ; 표준편차 / 모두 5점 더하기 ; +5 ; 그대로 ; 그대로 / 모두 2배 ; 2배 ; 4배 ; 2배 // change ; mean ; variance ; standard deviation / add 5 to all ; +5 ; same ; same / double all ; × 2 ; × 4 ; × 2
+ 모두 똑같이 5점을 받으면 서로의 거리는 그대로라 흩어짐이 변하지 않아요. // If everyone gets 5 more, the gaps between them stay, and so does the spread.
? X가 0, 1, 2일 확률이 0.2, 0.5, 0.3일 때 E(X)는? // X is 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find E(X).
> 0 × 0.2 + 1 × 0.5 + 2 × 0.3
> 0 + 0.5 + 0.6
> 1.1
? 위의 V(X)는? // Find V(X) for it.
> E(X^2) = 0 × 0.2 + 1 × 0.5 + 4 × 0.3 = 1.7 :: 값만 제곱하고 확률은 그대로 // Square the value, not the probability
> V(X) = 1.7 - 1.1^2 = 1.7 - 1.21
> 0.49
^ σ(X) = √(0.49) = 0.7
? E(X) = 5, V(X) = 4 일 때 Y = 3X − 2 의 평균과 표준편차는? // E(X) = 5, V(X) = 4. Find the mean and standard deviation of Y = 3X − 2.
> E(Y) = 3 × 5 - 2 = 13
> V(Y) = 3^2 × 4 = 36 :: −2는 영향이 없다 // The −2 does nothing
> σ(Y) = 6
? E(X) = 4, E(X^2) = 25 일 때 Y = −2X + 1 의 분산은? // E(X) = 4, E(X^2) = 25. Find the variance of Y = −2X + 1.
> V(X) = 25 - 4^2 = 9
> V(Y) = (−2)^2 × 9
> 36
! E(X^2) = (E(X))^2 :: 다르다. 그 차이가 분산! // E(X^2) = (E(X))^2 :: They differ, and the difference is the variance!
! V(3X) = 3V(X) :: 9V(X) // V(3X) = 3V(X) :: 9V(X)
! V(X + 5) = V(X) + 5 :: V(X) 그대로 // V(X + 5) = V(X) + 5 :: Just V(X)
& E(X) = 3일 때 E(2X + 1)은? :: 7 // E(X) = 3: E(2X + 1)? :: 7
& V(X) = 2일 때 V(3X)는? :: 18 // V(X) = 2: V(3X)? :: 18
& σ(X) = 4일 때 σ(−X)는? :: 4 // σ(X) = 4: σ(−X)? :: 4
* 평균은 (값 × 확률)의 합, 분산은 제곱의 평균 − 평균의 제곱. // Mean: sum of value × probability. Variance: mean of squares − square of mean.
# 이항분포
~ 주사위를 180번 던지면 6은 몇 번쯤 나올까요? 30번쯤! 하지만 꼭 30번은 아니죠. 얼마나 빗나갈지도 공식이 알려 줘요. // Roll a die 180 times: how many sixes? About 30, but rarely exactly 30. The formula even says how far off to expect.
= 성공한 횟수의 분포 // Counting successes
$ X ~ B(n, p):  P(X = r) = nCr p^r (1 − p)^(n − r)
@ tb; X,0,1,2,3,4/P,{1|16},{4|16},{6|16},{4|16},{1|16} :: B(4, {1|2}): 동전 4번의 앞면의 수 // B(4, {1|2}): heads in four tosses
+ n은 몇 번 하는지, p는 한 번에 성공할 확률. 두 수만 알면 분포 전체가 정해져요. // n is how many tries, p the chance of success in one. Those two numbers fix everything.
= 평균과 분산은 한 줄 // Mean and variance in one line
$ E(X) = np,  V(X) = np(1 − p),  σ(X) = √(np(1 − p))
@ bar; 30:6 (30번)//six (30); 150:그 밖 (150번)//others (150) :: 180번 중 6은 평균 180 × {1|6} = 30번 // In 180 rolls sixes average 180 × {1|6} = 30
- "n번 × 한 번의 확률"이 평균 // Mean = tries × chance of one.
- 거기에 실패의 확률을 한 번 더 곱하면 분산 // Multiply by the chance of failure for the variance.
= 이항분포인지 알아보기 // Is it binomial?
% 상황 ; 이항분포? / 동전 10번의 앞면의 수 ; 그렇다 / 넣지 않고 뽑은 빨간 공의 수 ; 아니다 (확률이 변한다) / 6이 나올 때까지 던진 횟수 ; 아니다 (n이 정해지지 않았다) // situation ; binomial? / heads in 10 tosses ; yes / red balls drawn without putting back ; no, the chance changes / rolls until the first 6 ; no, n is not fixed
? 주사위를 180번 던질 때 6이 나오는 횟수의 평균은? // Roll a die 180 times. Find the mean number of sixes.
> n = 180,  p = {1|6}
> E(X) = 180 × {1|6}
> 30
? 위의 표준편차는? // Find the standard deviation.
> V(X) = 180 × {1|6} × {5|6} = 30 × {5|6}
> V(X) = 25
> σ(X) = √(25) = 5
^ 보통 30 ± 5 번쯤 나온다는 뜻 // So expect about 30 ± 5 sixes
? 평균 12, 분산 3인 이항분포의 n과 p는? // A binomial distribution has mean 12 and variance 3. Find n and p.
> np = 12,  np(1 - p) = 3
> 12(1 - p) = 3 → 1 - p = {1|4} :: np 자리에 12를 넣는다 // Put 12 for np
> p = {3|4}
> n = 12 ÷ {3|4} = 16
? B(n, {1|2}) 에서 E(X^2) = 110 일 때 n은? // For B(n, {1|2}), E(X^2) = 110. Find n.
> E(X) = {n|2},  V(X) = {n|4}
> E(X^2) = V(X) + (E(X))^2 = {n|4} + {n^2|4} = 110
> n^2 + n = 440 → (n - 20)(n + 22) = 0
> n = 20
! 분산은 np :: np(1 − p) // The variance is np :: np(1 − p)
! 표준편차는 np(1 − p) :: √ 를 씌운다 // The standard deviation is np(1 − p) :: Take the root
! 넣지 않고 뽑아도 이항분포 :: 확률이 변하면 아니다 // Drawing without putting back is binomial :: Not if the chance changes
& B(100, 0.5)의 평균은? :: 50 // Mean of B(100, 0.5)? :: 50
& B(100, 0.5)의 표준편차는? :: 5 // Standard deviation of B(100, 0.5)? :: 5
& B(10, 0.2)의 분산은? :: 1.6 // Variance of B(10, 0.2)? :: 1.6
* n번 하면 평균 np, 분산은 거기에 (1 − p)를 한 번 더. // n tries: mean np, and times (1 − p) for the variance.
# 정규분포
~ 전교생을 키 순서로 세우면 가운데 키가 가장 많고 아주 크거나 작은 친구는 드물어요. 그래프로 그리면 종 모양! 자연이 가장 좋아하는 모양이에요. // Line up a school by height: most are in the middle, very tall or short ones are rare. Draw it and you get a bell, nature’s favourite shape.
= 종 모양의 두 숫자 // Two numbers make a bell
@ be; -1; 1; -1:m − σ; 0:m; 1:m + σ :: 가운데 색칠한 곳이 약 68% // The coloured middle is about 68%
- m은 종의 가운데 자리. 커지면 오른쪽으로 옮겨 가요. // m is the centre: a larger m moves the bell right.
- σ는 퍼진 정도. 커지면 낮고 넓게, 작아지면 높고 좁게! // σ is the spread: large means low and wide, small means tall and narrow!
- 전체 넓이는 언제나 1, 좌우는 똑같이 0.5씩. // The whole area is always 1, with 0.5 on each side.
% 범위 ; 비율 / m ± σ ; 약 68% / m ± 2σ ; 약 95% / m ± 3σ ; 약 99.7% // range ; share / m ± σ ; about 68% / m ± 2σ ; about 95% / m ± 3σ ; about 99.7%
= 표준화: 하나의 자로 재기 // Standardizing: one ruler for all
$ Z = {X − m|σ}
+ "평균에서 표준편차의 몇 배만큼 떨어졌나"가 z예요. 키든 점수든 z로 바꾸면 같은 표를 쓸 수 있어요. // z says how many standard deviations you are from the mean. Heights or scores, once turned into z, share one table.
@ be; 0; 2; 0:0; 2:2 :: P(0 ≤ Z ≤ 2) = 0.4772
= 넓이를 읽는 요령 // Reading areas
- P(Z ≥ 1) = 0.5 − P(0 ≤ Z ≤ 1) = 0.5 − 0.3413 = 0.1587
- 음수 쪽은 거울처럼 양수 쪽과 같아요: P(−1 ≤ Z ≤ 0) = P(0 ≤ Z ≤ 1) // The negative side mirrors the positive: P(−1 ≤ Z ≤ 0) = P(0 ≤ Z ≤ 1)
? 평균 60, 표준편차 8일 때 76점의 z는? // Mean 60, standard deviation 8. Find z for 76.
> 76 - 60 = 16 :: 평균에서 떨어진 거리 // Distance from the mean
> z = {16|8} = 2
? 평균 100, 표준편차 15일 때 85와 115 사이의 비율은 약? // Mean 100, standard deviation 15. About what share lies between 85 and 115?
@ be; -1; 1; -1:85; 0:100; 1:115
> 85 = 100 - 15,  115 = 100 + 15
> z = -1 부터 1 까지 || from z = -1 to 1
> 약 68% || about 68%
? 국어 80점(평균 70, 표준편차 10), 수학 75점(평균 60, 표준편차 12) 중 더 잘한 과목은? // Korean 80 (mean 70, sd 10) or maths 75 (mean 60, sd 12): which is the better result?
> 국어: {80 − 70|10} = 1 || Korean: {80 − 70|10} = 1
> 수학: {75 − 60|12} = 1.25 || maths: {75 − 60|12} = 1.25
> 수학 || maths :: z가 클수록 앞쪽 // The larger z ranks higher
? 평균 170, 표준편차 6인 키에서 182 이상은 1000명 중 약 몇 명? (P(0 ≤ Z ≤ 2) = 0.4772) // Heights have mean 170 and sd 6. About how many of 1000 are 182 or more? P(0 ≤ Z ≤ 2) = 0.4772.
@ be; 2; 4; 0:170; 2:182
> z = {182 − 170|6} = 2
> P(Z ≥ 2) = 0.5 - 0.4772 = 0.0228
> 1000 × 0.0228 = 22.8 → 약 23명 || 1000 × 0.0228 = 22.8 → about 23
! 점수가 높으면 더 잘한 것 :: z로 견준다 // The higher score is the better result :: Compare z
! P(Z ≥ 1) = 0.3413 :: 0.5 − 0.3413 = 0.1587 // P(Z ≥ 1) = 0.3413 :: 0.5 − 0.3413 = 0.1587
! σ 자리에 분산을 넣는다 :: N(m, σ²)의 둘째 수는 분산. √ 를 씌워 쓴다 // Dividing by the variance :: In N(m, σ²) the second number is the variance; take its root
& N(50, 16)의 표준편차는? :: 4 // Standard deviation of N(50, 16)? :: 4
& 평균과 같은 값의 z는? :: 0 // z for the mean itself? :: 0
& P(X ≥ m)은? :: 0.5 // P(X ≥ m)? :: 0.5
* z = {X − m|σ}: 평균에서 표준편차의 몇 배인지 잰다. // z = {X − m|σ}: how many standard deviations from the mean.
# 표본평균
~ 국의 간을 볼 때 솥을 다 마시지 않죠? 잘 저어 한 숟갈이면 돼요. 표본은 그 한 숟갈이고, 숟갈이 클수록 맛이 정확해요. // To taste soup you do not drink the pot: stir and take a spoonful. A sample is that spoonful, and a bigger spoon tells more.
= 표본평균도 확률변수 // The sample mean varies too
+ 뽑을 때마다 표본이 달라지니 평균 X̄ 도 달라져요. 그래서 X̄ 도 분포를 가져요! // Each sample is different, so its mean X̄ changes. X̄ has a distribution of its own!
@ tb; 뽑은 수//drawn,2와 2//2 and 2,2와 4//2 and 4,4와 4//4 and 4/X̄,2,3,4/P,{1|4},{1|2},{1|4} :: 2와 4가 반반인 모집단에서 2개씩 // Two draws from a population half 2s, half 4s
$ E(X̄) = m,  V(X̄) = {σ^2|n},  σ(X̄) = {σ|√(n)}
= 많이 뽑으면 왜 좁아질까 // Why bigger samples are tighter
+ 여러 개를 섞으면 큰 값과 작은 값이 서로 지워 줘요. 그래서 평균끼리는 덜 흩어져요. // Mix many values and the high and low ones cancel. So averages scatter less.
% n ; σ(X̄) (σ = 12) / 1 ; 12 / 4 ; 6 / 9 ; 4 / 36 ; 2 // n ; σ(X̄) when σ = 12 / 1 ; 12 / 4 ; 6 / 9 ; 4 / 36 ; 2
- 절반으로 줄이려면 4배, {1|3} 로 줄이려면 9배를 뽑아야 해요. // To halve it take 4 times as many, for a third 9 times.
= 종 모양이 된다 // It becomes a bell
+ 모집단이 정규분포이면 X̄ 도 정규분포예요. 아니더라도 n이 충분히 크면(보통 30 이상) 거의 종 모양이 돼요. // If the population is normal so is X̄. Even if not, a large n, usually 30 or more, makes it nearly a bell.
$ Z = {X̄ − m|σ/√(n)}
? 모평균 50, 모표준편차 12, n = 36 일 때 표본평균의 표준편차는? // Population mean 50, sd 12, n = 36. Find the standard deviation of the sample mean.
> {σ|√(n)} = {12|√(36)}
> {12|6} = 2
? 위에서 표본평균이 54 이상일 확률은? (z = 2 까지의 확률 0.4772) // Find the probability that this sample mean is 54 or more. P(0 ≤ Z ≤ 2) = 0.4772.
@ be; 2; 4; 0:50; 2:54
> z = {54 − 50|2} = 2 :: 12가 아니라 2로 나눈다 // Divide by 2, not by 12
> P(Z ≥ 2) = 0.5 - 0.4772
> 0.0228
? 표본평균의 표준편차를 3에서 1로 줄이려면 표본을 몇 배로? // To cut the standard deviation of the sample mean from 3 to 1, how many times larger must the sample be?
> {1|3} 배가 되려면 √(n) 이 3배 || for {1|3}, √(n) must be 3 times
> n은 3^2 = 9배 || n must be 3^2 = 9 times
> 9배 || 9 times
? 무게가 평균 200 g, 표준편차 20 g인 사과 16개를 상자에 담을 때 전체가 3360 g 이상일 확률은? (P(0 ≤ Z ≤ 2) = 0.4772, 정규분포) // Apples are normal with mean 200 g and sd 20 g. Find the probability that 16 weigh 3360 g or more in all. P(0 ≤ Z ≤ 2) = 0.4772.
> X̄ ≥ {3360|16} = 210 :: 합을 평균으로 바꾼다 // Turn the total into a mean
> σ(X̄) = {20|√(16)} = 5
> z = {210 − 200|5} = 2
> 0.5 - 0.4772 = 0.0228
! σ(X̄) = {σ|n} :: {σ|√(n)} // σ(X̄) = {σ|n} :: {σ|√(n)}
! 표본평균의 문제에서 σ로 나눈다 :: {σ|√(n)} 으로 나눈다 // Dividing by σ for a sample mean :: Divide by {σ|√(n)}
! 표본이 2배면 흩어짐이 절반 :: 4배여야 절반 // Twice the sample halves the spread :: It takes 4 times
& σ = 10, n = 25면 σ(X̄)는? :: 2 // σ = 10, n = 25: σ(X̄)? :: 2
& m = 30이면 E(X̄)는? :: 30 // m = 30: E(X̄)? :: 30
& σ² = 16, n = 4면 V(X̄)는? :: 4 // σ² = 16, n = 4: V(X̄)? :: 4
* 표본평균의 가운데는 m 그대로, 폭은 √(n) 으로 나눈다. // Sample means centre on m with the spread divided by √(n).
# 모평균의 추정
~ 던지기 고리 놀이예요. 말뚝(진짜 평균)은 보이지 않고, 우리는 표본으로 만든 고리를 던져요. 95%의 고리가 말뚝에 걸리게 만드는 것이 신뢰구간! // A ring-toss game. The peg, the true mean, is invisible; we throw rings made from samples. A 95% confidence interval is a ring that catches the peg 95 times in 100.
= 표본평균에서 양쪽으로 // Out from the sample mean both ways
$ x̄ − 1.96 × {σ|√(n)} ≤ m ≤ x̄ + 1.96 × {σ|√(n)}
@ be; -1.96; 1.96; -1.96:−1.96; 0:0; 1.96:1.96 :: 가운데 95%의 끝이 z = ±1.96 // The middle 95% ends at z = ±1.96
- 표본평균 x̄ 를 가운데에 둬요. // Put the sample mean x̄ in the centre.
- 1.96 × {σ|√(n)} 만큼 양쪽으로 벌려요. // Open up by 1.96 × {σ|√(n)} on both sides.
- 그 구간이 진짜 평균을 담고 있으리라 믿는 정도가 95%예요. // We are 95% confident that it holds the true mean.
= 95%의 진짜 뜻 // What 95% really means
+ 이미 구한 구간에 m이 들어 있는지는 "예" 아니면 "아니요"예요. 95%는 이 방법으로 구간을 100번 만들면 95번쯤은 m을 담는다는 "방법의 성적표"예요. // For one finished interval, m is either in or out. The 95% is a school report for the method: of 100 such intervals about 95 catch m.
= 길이를 바꾸는 것 // What changes the length
$ 길이 = 2 × 1.96 × {σ|√(n)} // length = 2 × 1.96 × {σ|√(n)}
% 바꾸기 ; 구간의 길이 / 신뢰도 95% → 99% (1.96 → 2.58) ; 길어진다 / n을 4배 ; 절반 / 표본평균만 바뀜 ; 그대로 (자리만 옮긴다) // change ; length / confidence 95% → 99%, 1.96 → 2.58 ; longer / n times 4 ; half / only the sample mean changes ; same, just moved
? 표본평균 70, σ = 10, n = 100 일 때 95% 신뢰구간은? // Sample mean 70, σ = 10, n = 100. Find the 95% confidence interval.
> {σ|√(n)} = {10|10} = 1
> 1.96 × 1 = 1.96
> 70 - 1.96 ≤ m ≤ 70 + 1.96
> 68.04 ≤ m ≤ 71.96
? 위 구간의 길이는? // Find the length of that interval.
> 71.96 - 68.04
> 3.92 :: 2 × 1.96 × 1
? σ = 5 이고 95% 신뢰구간의 길이를 1.96 이하로 하려면 n은? // σ = 5. Find n so that the 95% interval has length 1.96 or less.
> 2 × 1.96 × {5|√(n)} ≤ 1.96
> {10|√(n)} ≤ 1 → √(n) ≥ 10 :: 1.96으로 나눈다 // Divide by 1.96
> n ≥ 100
? 95% 신뢰구간이 46.08 ≤ m ≤ 53.92 이고 σ = 20 일 때 표본평균과 n은? // The 95% interval is 46.08 ≤ m ≤ 53.92 and σ = 20. Find the sample mean and n.
> x̄ = {46.08 + 53.92|2} = 50 :: 표본평균은 한가운데 // The sample mean is the middle
> 1.96 × {20|√(n)} = 53.92 - 50 = 3.92
> {20|√(n)} = 2 → √(n) = 10
> n = 100
! m이 이 구간에 있을 확률이 95% :: 방법이 100번 중 95번쯤 맞는다는 뜻 // m has a 95% chance of being in this interval :: The method succeeds about 95 times in 100
! 신뢰도를 높이면 구간이 짧아진다 :: 길어진다. 더 확실하려면 더 넓게 // More confidence, shorter interval :: Longer: to be surer, reach wider
! 길이 = 1.96 × {σ|√(n)} :: 양쪽이라 2배 // Length = 1.96 × {σ|√(n)} :: Twice that, for two sides
& 95%에 쓰는 z는? :: 1.96 // z for 95%? :: 1.96
& n을 9배로 하면 길이는? :: {1|3} // n times 9: the length becomes? :: {1|3}
& 구간 [10, 14]의 표본평균은? :: 12 // Sample mean of the interval [10, 14]? :: 12
* 표본평균 ± 1.96 × {σ|√(n)}: 넓을수록 확실하고, 많이 뽑을수록 좁다. // Sample mean ± 1.96 × {σ|√(n)}: wider is surer, larger samples are tighter.`;
})(typeof window !== 'undefined' ? window : globalThis);
