/* 고3 핵심 정리 음성 설명 대본 (1) */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.h3u1 = `
# 원순열
: 가족 다섯 명이 둥근 식탁에 앉아요. 모두가 한 칸씩 옆으로 옮겨 앉으면 새로운 자리 배치일까요? 내 왼쪽과 오른쪽 사람은 그대로니, 같은 배치예요. // Five people sit at a round table. If everyone moves one seat over, is it a new arrangement? Your neighbours are the same, so no.
$ 5! = 120 :: 한 줄이라면 120가지예요. // In a row there would be 120.
: 하지만 둥근 식탁에서는 돌려서 겹치는 배치가 다섯 개씩 있습니다. 한 칸, 두 칸, 돌리는 방법이 다섯 가지니까요. // At a round table each arrangement appears five times, once for each rotation.
$ {5!|5} = 4! = 24 :: 그래서 5로 나누면 4 팩토리얼, 24가지예요. // So divide by five: four factorial, twenty-four.
: 더 쉬운 생각이 있어요. 아빠를 먼저 한 자리에 앉혀 버리는 거예요. 그러면 식탁을 돌릴 수 없으니 나머지 네 명은 그냥 한 줄처럼 앉으면 됩니다. // An easier view: seat one person first. Now the table cannot turn, and the other four sit as if in a row.
$ (n − 1)! :: 그래서 n 빼기 1의 팩토리얼. 기준이 된 한 명을 뺀 수예요. // Hence n minus one factorial, leaving out the person we fixed.
? 엄마와 아빠가 꼭 옆에 앉는다면 몇 가지일까요? // What if two of them must sit together?
$ (4 − 1)! × 2! = 6 × 2 = 12 :: 둘을 묶어 네 덩어리로 보면 3 팩토리얼, 둘이 자리를 바꾸는 2를 곱해 12예요. // Tie them: four blocks give three factorial, times two for swapping, twelve.
$ 1 × 4! = 24 :: 둘이 마주 앉는 경우라면, 여섯 명일 때 한 명을 앉히면 맞은편은 딱 한 자리로 정해지고 나머지 네 명만 세우면 됩니다. // If two sit opposite in a group of six, seat one and the other's place is fixed. Then arrange the remaining four.
$ 5! × 3 = 360 :: 네모난 식탁은 조심하세요. 긴 쪽에 두 명씩, 짧은 쪽에 한 명씩 여섯 명이 앉으면, 돌려도 같아지지 않는 첫 자리가 세 군데예요. 그래서 원순열 120에 3을 곱해 360입니다. // Careful with rectangular tables. With two on each long side and one on each short side, six people have three truly different first seats. So multiply 120 by three: 360.
: 둥글면 한 명을 먼저 앉히고 나머지를 줄 세운다. // For a circle, seat one person, then line up the rest.
# 중복순열
: 자전거 자물쇠의 비밀번호를 만들어요. 숫자를 한 번 썼다고 못 쓰는 것이 아니죠. 1111도 되고 3131도 됩니다. // Set a bicycle lock code. Using a digit once does not forbid it again: 1111 and 3131 are fine.
$ 3 × 3 × 3 × 3 = 3^4 = 81 :: 1, 2, 3으로 네 자리를 만들면, 자리마다 언제나 세 가지. 그래서 3을 네 번 곱해 81이에요. // With one, two and three in four places, there are always three choices each: eighty-one.
$ 5 × 4 × 3    ↔    5 × 5 × 5 :: 순열에서는 5, 4, 3으로 하나씩 줄어들었지만, 다시 쓸 수 있으면 5, 5, 5로 줄어들지 않습니다. // In permutations the choices shrink: five, four, three. When you may reuse, they stay five, five, five.
$ n^r :: 고를 수 있는 것이 n가지, 자리가 r개면 n의 r제곱이에요. // With n choices and r places, it is n to the power r.
? 편지 세 통을 우체통 두 개에 넣는 방법은 2의 세제곱일까요, 3의 제곱일까요? // Three letters into two mailboxes: is it two cubed or three squared?
$ 2 × 2 × 2 = 2^3 = 8 :: 누가 고르는지 보세요. 편지마다 우체통을 고르죠. 편지 하나에 두 가지씩 세 번, 8가지예요. // Ask who does the choosing. Each letter picks a mailbox: two choices, three times, eight.
: 우체통이 편지를 고른다고 하면, 한 편지가 두 우체통에 동시에 들어갈 수도 있게 되어 말이 안 됩니다. // If boxes chose letters, one letter could be in two boxes at once, which makes no sense.
: 그래서 고르는 쪽의 수가 지수로 올라가요. // So the number of choosers is the exponent.
$ 0, 1, 2:   2 × 3 × 3 = 18 :: 0이 들어 있으면 맨 앞자리만 조심하세요. 0을 빼고 두 가지, 나머지 자리는 세 가지씩이니 세 자리 수는 18개입니다. // If zero is included, watch the first place. Two choices there and three each after: eighteen three-digit numbers.
$ f: A → B,    4^3 = 64 :: 함수의 개수도 같은 문제예요. 원소 세 개가 각각 갈 곳 네 군데 중 하나를 고르니 4의 세제곱입니다. // Counting functions is the same: each of three elements picks one of four targets, four cubed.
: 다시 써도 되면 줄지 않고, 고르는 쪽이 지수. // Reuse means no shrinking, and the choosers go in the exponent.
# 같은 것이 있는 순열
: 이름표 A, A, B, C를 한 줄로 놓아 봐요. 똑같이 생긴 A 두 장은 자리를 바꿔도 아무도 모르겠죠. // Line up the tags A, A, B, C. Swap the two identical A's and nobody can tell.
$ A₁, A₂, B, C   →   4! = 24 :: 먼저 A에 몰래 번호를 붙여 모두 다르다고 하면 24가지예요. // First secretly number the A's so that all differ: twenty-four.
$ A₁A₂BC,   A₂A₁BC :: 그런데 번호를 지우면 이 둘은 똑같아집니다. 모든 배열이 두 번씩 세어진 거예요. // Rub out the numbers and these two become one. Every arrangement was counted twice.
$ {4!|2!} = 12 :: 그래서 2로 나누어 12가지. // So divide by two: twelve.
? A가 세 장이라면 3으로 나눌까요? // With three A's, do we divide by three?
$ {n!|p! q!} :: 아니에요. 세 장이 서로 자리를 바꾸는 방법은 여섯 가지니까 3 팩토리얼로 나눕니다. 같은 것이 여러 종류면 종류마다 나눠요. // No. Three can swap among themselves in six ways, so divide by three factorial, and do it for each kind.
$ {7!|3! 2!} = {5040|12} = 420 :: 일곱 글자 중 같은 것이 세 개, 두 개면 5040 나누기 12, 420입니다. // Seven letters with three alike and two alike: 5040 over twelve, 420.
$ → → → → ↑ ↑ ↑:   {7!|4! 3!} = 35 :: 바둑판 길 찾기도 똑같아요. 오른쪽 네 번, 위로 세 번을 어떤 순서로 하는지의 문제라 35가지예요. // Grid paths are the same: four rights and three ups in some order, thirty-five.
$ {4!|2! 2!} × {3!|2!} = 6 × 3 = 18 :: 가운데의 한 점을 꼭 지나야 하면, 거기까지의 길과 거기서부터의 길을 곱합니다. // If you must pass a certain point, multiply the paths to it by the paths from it.
$ □, □, 3, 4   →   {4!|2!} = 12 :: 1부터 4까지를 놓는데 1이 꼭 2보다 앞이라면, 1과 2를 같은 빈칸으로 생각하세요. 빈칸 두 개를 배열한 다음 1, 2 순서로 채우면 되니 12가지예요. // Arrange one to four with one always before two. Treat both as identical blanks, arrange, then fill them in order: twelve ways.
: 모두 다르다고 세고, 같은 것끼리 바꾼 수로 나눈다. // Count as if all differ, then divide by the swaps of equal ones.
# 중복조합
: 아이스크림 가게에서 세 가지 맛 중 다섯 숟갈을 고릅니다. 같은 맛을 여러 번 골라도 되고 순서는 상관없어요. 몇 가지일까요? // Pick five scoops from three flavours. Repeats are fine and order does not matter. How many ways?
: 하나하나 쓰면 복잡하니 그림으로 바꿔 봅시다. 숟갈은 공, 맛을 나누는 칸막이는 막대예요. // Listing is messy, so draw it. Scoops are balls, and bars separate the flavours.
$ ● ● | ● | ● ● :: 첫째 맛 두 숟갈, 둘째 한 숟갈, 셋째 두 숟갈이라는 뜻이에요. 맛이 셋이면 칸막이는 두 개면 됩니다. // Two of the first, one of the second, two of the third. Three flavours need only two bars.
? 그럼 공 다섯 개와 막대 두 개를 한 줄로 놓는 방법은 몇 가지일까요? // So how many ways to line up five balls and two bars?
$ 7C2 = 21 :: 일곱 자리 중 막대가 놓일 두 자리를 고르면 끝이에요. 21가지입니다. // Choose two of the seven places for the bars: twenty-one.
$ nHr = (n + r − 1)Cr :: 공 r개와 막대 n 빼기 1개. 그래서 이 공식이 나와요. // R balls and n minus one bars. That is where the formula comes from.
$ x + y + z = 5,   x, y, z ≥ 0   →   21 :: 방정식의 음이 아닌 정수해의 개수도 똑같은 문제예요. x, y, z가 맛별 숟갈의 수죠. // Counting whole-number solutions, zero allowed, is the same: x, y and z are the scoops of each flavour.
$ x, y, z ≥ 1:   x = x′ + 1   →   x′ + y′ + z′ = 2   →   4C2 = 6 :: 모두 1 이상이어야 하면 하나씩 먼저 나눠 주고 시작해요. 남은 2개를 나누니 6가지입니다. // If each must be at least one, hand out one apiece first. Two remain to share: six ways.
$ 3H5 ≠ 5H3 :: 어느 쪽이 종류이고 어느 쪽이 고르는 개수인지 헷갈리기 쉬워요. 종류가 앞, 고르는 개수가 뒤입니다. // Do not mix the two numbers. Kinds come first, and how many you pick comes second.
: 순서 없이 또 고르면 공과 막대. // Repeats without order: balls and bars.
# 이항정리
: x 더하기 1을 여섯 번 곱하면 항이 몇 개나 나올까요? 다 펼치지 않고도 원하는 항의 계수만 집어낼 수 있어요. // Multiply x plus one by itself six times. Without expanding it all, you can pick out just the coefficient you want.
$ (a + b)(a + b)(a + b) :: 세 개부터 볼까요. 펼친다는 것은 괄호마다 a나 b를 하나씩 골라 곱하는 거예요. // Start with three. Expanding means picking a or b from each bracket and multiplying.
$ a^2 b:   3C1 = 3 :: a 제곱 b가 되려면 세 괄호 중 b를 낼 하나를 고르면 되니 세 가지. 그래서 계수가 3입니다. // For a squared b, choose which bracket gives the b: three ways. So the coefficient is three.
$ (a + b)^n = Σ nCr a^(n−r) b^r :: n개여도 같아요. b를 낼 괄호 r개를 고르는 조합의 수가 계수예요. // The same for n: the coefficient counts the choices of r brackets that give b.
$ (x + 1)^6:   x^4   →   6C2 = 15 :: x의 네제곱은 여섯 괄호 중 두 개가 1을 낸 것. 15입니다. // For x to the fourth, two of six brackets give one: fifteen.
? 2x 더하기 1의 다섯제곱에서 x 세제곱의 계수도 조합만 쓰면 될까요? // For two x plus one to the fifth, is the x cubed coefficient just a combination?
$ 5C2 × (2x)^3 × 1^2 = 10 × 8x^3 = 80x^3 :: 아니에요. 2x를 통째로 세제곱하니 2의 세제곱 8도 곱해야 해요. 80입니다. // No. The whole of two x is cubed, so multiply by eight: eighty.
$ (x + {1|x})^6:   6Cr x^(6 − 2r)   →   r = 3,   20 :: x분의 1이 섞이면 지수를 먼저 정리하세요. 상수항은 지수가 0일 때, r이 3이니 20이에요. // With one over x, tidy the exponent first. The constant term has exponent zero, so r is three, and it is twenty.
$ 1 / 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1 :: 파스칼의 삼각형은 위의 두 수를 더해 만들어요. 마지막 괄호가 a를 낼 때와 b를 낼 때를 더하는 것이라 그렇습니다. // Pascal's triangle adds the two numbers above, because the last bracket gives either a or b.
$ nC0 + nC1 + … + nCn = (1 + 1)^n = 2^n :: a와 b에 1을 넣으면 계수의 합이 바로 2의 n제곱이 돼요. // Put one for both, and the coefficients add to two to the n.
: 괄호마다 하나씩 고르는 방법의 수가 계수다. // The coefficient is the number of ways to choose from the brackets.`;
  W.h3u2 = `
# 확률의 덧셈정리
: 반에서 강아지를 키우는 학생이 절반, 고양이를 키우는 학생이 열에 넷이에요. 그럼 둘 중 하나라도 키우는 학생은 열에 아홉일까요? // Half the class has a dog and four in ten have a cat. So do nine in ten have one or the other?
: 둘 다 키우는 학생이 있으면 그 학생을 두 번 센 것이 됩니다. // Anyone with both would be counted twice.
$ P(A∪B) = P(A) + P(B) − P(A∩B) :: 그래서 더한 다음 겹친 부분을 한 번 빼 줘요. // So add, then subtract the overlap once.
$ 0.5 + 0.4 − 0.2 = 0.7 :: 둘 다 키우는 학생이 0.2라면 0.7, 열에 일곱입니다. // If two in ten have both, it is 0.7.
? 겹친 부분을 빼면 둘 다 키우는 학생은 빠지는 것이 아닐까요? // Doesn't subtracting remove the students with both?
: 아니에요. 두 번 세었으니 한 번 빼도 한 번은 남아 있습니다. // No. They were counted twice, so one count remains.
$ P(A∩B) = 0   →   P(A∪B) = P(A) + P(B) :: 동시에 일어날 수 없으면 배반사건이라고 하고, 그때는 그냥 더하면 돼요. 주사위 하나에서 2와 5가 같이 나올 수는 없으니까요. // Events that cannot happen together are mutually exclusive; then just add. One die cannot show two and five at once.
$ {6|20} + {5|20} − {1|20} = {10|20} = {1|2} :: 1부터 20까지에서 3의 배수 또는 4의 배수를 뽑을 확률은? 3의 배수 여섯 개, 4의 배수 다섯 개, 12는 겹쳐요. 답은 2분의 1. // From one to twenty, a multiple of three or four? Six and five, with twelve in both: one half.
$ 0.6 + 0.7 = 1.3 > 1 ✗ :: 확률이 1을 넘었다면 겹친 부분을 빼지 않은 거예요. 답이 0과 1 사이인지 꼭 보세요. // A probability above one means you forgot the overlap. Always check it lies between zero and one.
: 더하고, 겹친 곳은 한 번 뺀다. // Add, and subtract the overlap once.
# 여사건
: 생일이 같은 친구가 적어도 한 쌍 있을 확률. 직접 세려면 끝이 없어요. 이럴 때는 반대편을 보면 됩니다. // The chance that at least two classmates share a birthday: counting directly never ends. So look at the opposite.
$ P(A) + P(Aᶜ) = 1 :: 일어나거나 일어나지 않거나, 둘 중 하나니 더하면 1이에요. // It happens or it does not, so the two add to one.
$ P(A) = 1 − P(Aᶜ) :: 그러니 반대쪽이 쉬우면 그것을 구해서 1에서 빼요. // If the opposite is easier, find it and take it from one.
? 주사위 두 개를 던져 적어도 하나가 6일 때, 반대는 무엇일까요? // Two dice, at least one six. What is the opposite?
$ {5|6} × {5|6} = {25|36} :: 둘 다 6이 아닌 것. 25 나누기 36이에요. "둘 다 6"이 반대가 아닙니다. // Neither is a six: twenty-five over thirty-six. The opposite is not "both sixes".
$ 1 − {25|36} = {11|36} :: 1에서 빼면 36분의 11이에요. // From one, that leaves eleven over thirty-six.
$ {1|6} + {1|6} = {12|36} ✗ :: 6분의 1을 두 번 더하면 둘 다 6인 경우를 두 번 세게 돼서 틀려요. // Adding one sixth twice counts double sixes twice.
$ 1 − {4C2|7C2} = 1 − {6|21} = {5|7} :: 뽑기에서도 같아요. 남 4명, 여 3명 중 두 명을 뽑아 적어도 한 명이 여학생일 확률은, 모두 남학생인 확률을 빼서 7분의 5입니다. // The same for choosing: with four boys and three girls, take away the chance of two boys. Five sevenths.
: "곱이 짝수"도 좋은 예예요. 반대는 곱이 홀수, 그러니까 모두 홀수인 한 가지 경우뿐이죠. // "The product is even" is another good one. Its opposite, an odd product, means simply that all are odd.
: 적어도, 아닌, 이상이라는 말이 보이면 어느 쪽이 세기 쉬운지 먼저 비교하세요. // With "at least", "not" or "or more", first compare which side is easier to count.
: 1에서 반대쪽을 뺀다. // One minus the opposite.
# 조건부확률
: 친구가 뽑은 카드를 살짝 보고 "하트야"라고 알려 줬어요. 그 순간 전체는 52장이 아니라 하트 13장으로 줄어듭니다. 소식을 들으면 세상이 작아져요. // Your friend peeks at the card and says, "It's a heart." At once the whole is no longer 52 cards but 13. News shrinks the world.
$ P(B|A) :: A가 일어났다는 것을 알 때 B의 확률. 세로 막대 뒤에 있는 것이 알고 있는 사실이에요. // The probability of B, knowing that A happened. What comes after the bar is what we know.
: 스무 명의 반이에요. 남학생 12명 중 5명, 여학생 8명 중 4명이 안경을 썼습니다. // A class of twenty: 5 of 12 boys and 4 of 8 girls wear glasses.
$ {4|8} = {1|2} :: 뽑힌 학생이 여학생이라는 것을 알았다면, 전체는 여학생 8명. 그중 안경은 4명이니 2분의 1이에요. // Told that the student is a girl, the whole is eight girls, and four wear glasses: one half.
? 거꾸로 안경 쓴 학생이라는 것을 알았을 때 여학생일 확률은 같을까요? // Is it the same for being a girl, given glasses?
$ {4|5 + 4} = {4|9} :: 아니에요. 이번에는 전체가 안경 쓴 9명이 됩니다. 9분의 4. 무엇을 알고 있는지에 따라 분모가 달라져요. // No. Now the whole is the nine with glasses: four ninths. What you know decides the denominator.
$ {4|20} :: 여학생이면서 안경을 쓸 확률은 또 달라요. 아무 소식도 없으니 전체는 20명입니다. // A girl with glasses, with no news at all, is out of twenty.
$ P(B|A) = {P(A∩B)|P(A)} :: 이것을 확률로 쓴 것이 공식이에요. 분모는 줄어든 세상, 분자는 그 안에 있는 B. // Written with probabilities, that is the formula: the shrunken world below, and the part of B inside it on top.
$ 0.99,   {99|99 + 999} ≈ 0.09 :: 1000명 중 1명꼴인 병을 99퍼센트 맞히는 검사로 양성이 나와도, 실제로 아플 확률은 10퍼센트도 안 돼요. 건강한 사람이 워낙 많아 잘못 나온 양성이 더 많기 때문입니다. // If a disease hits one in a thousand and a test is 99 percent accurate, a positive result still means under ten percent. Healthy people are so many that false alarms outnumber true ones.
: 조건을 들으면 세상을 줄이고 그 안에서 다시 센다. // Hear the condition, shrink the world, and count again inside.
# 곱셈정리
: 제비 열 개 중 당첨이 세 개예요. 내가 먼저 뽑는 것과 나중에 뽑는 것, 어느 쪽이 유리할까요? 끝에서 답을 알려 줄게요. // Ten lots, three winners. Is it better to draw first or second? The answer comes at the end.
$ {3|10} :: 첫 번째가 당첨일 확률은 10분의 3. // The first wins with probability three tenths.
? 뽑은 것을 다시 넣지 않으면, 이어서 두 번째도 당첨일 확률은 얼마일까요? // Without putting it back, what is the chance that the second also wins?
$ {2|9} :: 하나가 빠졌으니 아홉 개 중 당첨은 두 개, 9분의 2예요. // One is gone, so two winners among nine: two ninths.
$ {3|10} × {2|9} = {6|90} = {1|15} :: 이어지는 일이니 곱해서 15분의 1입니다. // One after another, so multiply: one fifteenth.
$ P(A∩B) = P(A) × P(B|A) :: 이것이 곱셈정리예요. 조건부확률의 식에 분모를 곱한 것뿐입니다. // That is the multiplication rule: just the conditional formula with the denominator multiplied over.
$ {7|10} × {3|9} = {21|90} :: 이제 처음의 질문이에요. 첫 번째가 꽝이고 두 번째가 당첨인 길도 있죠. 90분의 21. // Now the opening question. The second can also win after a losing first draw: twenty-one over ninety.
$ {6|90} + {21|90} = {27|90} = {3|10} :: 두 길을 더하면 10분의 3. 첫 번째와 똑같습니다! 제비뽑기는 순서와 상관없이 공평해요. // Add the two paths: three tenths, the same as the first! Drawing lots is fair in any order.
: 나무 그림을 그리면 쉬워요. 가지를 따라가며 곱하고, 끝에서 원하는 길끼리 더합니다. // Draw a tree: multiply along the branches, then add the paths you want.
$ {3|10} × {3|10} :: 뽑은 것을 다시 넣는다면 두 번째도 10분의 3이에요. 넣는지 안 넣는지를 문제에서 꼭 확인하세요. // If you put it back, the second is three tenths again. Always check whether it goes back.
: 길을 따라 곱하고, 길끼리 더한다. // Multiply along a path, add between paths.
# 독립과 종속
: 동전을 던져 앞면이 다섯 번 연속 나왔어요. 다음은 뒷면이 나올 차례일까요? 동전에는 기억이 없습니다. 여전히 2분의 1이에요. // Five heads in a row. Is tails due? A coin has no memory. It is still one half.
$ P(B|A) = P(B) :: A가 일어났다는 소식을 들어도 B의 확률이 그대로면, 둘은 독립이에요. // If news of A leaves the chance of B unchanged, they are independent.
$ P(A∩B) = P(A) × P(B) :: 이것을 곱셈정리에 넣으면 그냥 곱이 돼요. 그래서 확인은 곱으로 합니다. // Put that into the multiplication rule and it is a plain product. So we test with products.
$ 0.3 × 0.5 = 0.15 ✓ :: 0.3과 0.5의 곱이 0.15인데 둘 다 일어날 확률도 0.15라면 독립입니다. // Three tenths times one half is 0.15. If the chance of both is also 0.15, they are independent.
? 동시에 일어날 수 없는 배반사건은 독립일까요? // Are mutually exclusive events independent?
$ P(A∩B) = 0 ≠ P(A)P(B) :: 아니에요. 오히려 강하게 얽혀 있습니다. A가 일어나면 B는 절대 안 일어난다는 큰 소식이 되니까요. 이름이 비슷해 정말 많이 헷갈립니다. // No, they are strongly linked. If A happens, B certainly does not, and that is big news. Many people confuse the two.
$ A = {2, 4, 6},  B = {3, 6}:   {1|2} × {1|3} = {1|6} ✓ :: 주사위에서 짝수와 3의 배수를 볼까요. 2분의 1 곱하기 3분의 1은 6분의 1, 둘 다인 것은 6 하나로 6분의 1. 독립이에요. // On a die, take even numbers and multiples of three. The product is one sixth, and only six is both. Independent.
: 느낌으로 정하지 말고 꼭 계산으로 확인하세요. // Do not trust your feeling; calculate.
: A와 B가 독립이면 A와 B가 아닌 것도 독립이에요. 소식이 쓸모없는 것은 반대쪽에도 마찬가지니까요. // If A and B are independent, so are A and "not B". Useless news is useless for the opposite as well.
$ 1 − 0.4 × 0.5 = 0.8 :: 두 사람이 따로 문제를 풀어 맞힐 확률이 0.6과 0.5라면, 적어도 한 명이 맞힐 확률은 둘 다 틀리는 것을 빼서 0.8입니다. // Two people solve independently with chances 0.6 and 0.5. At least one succeeds with 0.8: one minus both failing.
: 소식을 들어도 그대로면 독립, 곱으로 확인한다. // Unchanged by the news means independent, and the product is the test.
# 독립시행
: 자유투 성공률이 3분의 2인 선수가 네 번 던져 딱 세 번 넣을 확률은 얼마일까요? // A player makes two of every three free throws. What is the chance of exactly three in four shots?
$ O O O X:   ({2|3})^3 × {1|3} = {8|81} :: 먼저 한 가지 순서만 봐요. 넣고, 넣고, 넣고, 실패. 곱하면 81분의 8입니다. // Take one order first: in, in, in, miss. Multiply: eight over eighty-one.
? 그럼 이것이 답일까요? // Is that the answer?
$ XOOO,  OXOO,  OOXO,  OOOX :: 실패가 첫 번째일 수도, 두 번째일 수도 있죠. 네 가지 순서가 있고 확률은 모두 같아요. // The miss could come first, second, third or last. Four orders, all with the same chance.
$ 4C3 × {8|81} = {32|81} :: 그래서 4를 곱해 81분의 32입니다. // So multiply by four: thirty-two over eighty-one.
$ nCr p^r (1 − p)^(n−r) :: 한 줄의 확률에 줄의 수를 곱한 것, 이것이 독립시행의 공식이에요. // The chance of one order times the number of orders: that is the formula.
$ 5C2 × ({1|2})^5 = {10|32} = {5|16} :: 동전을 다섯 번 던져 앞면이 두 번이면 32분의 10, 16분의 5예요. 조합을 빠뜨리는 실수가 가장 많습니다. // Two heads in five tosses: ten over thirty-two, five sixteenths. Forgetting the combination is the top mistake.
$ 3C2 × p^2 q × p :: 말이 바뀌면 조심하세요. "네 번째에 세 번째 성공"은 마지막이 성공으로 정해져 있으니, 앞의 세 번에서 두 번을 고릅니다. // Watch the wording. "Third success on the fourth shot" fixes the last one as a success, so choose two among the first three.
$ 2h − (3 − h) = 3   →   h = 2   →   3C2 × ({1|2})^3 = {3|8} :: 앞면이면 앞으로 2칸, 뒷면이면 뒤로 1칸. 세 번 던져 3칸 앞에 있으려면? 먼저 앞면이 몇 번인지 방정식으로 구해요. 두 번이니 확률은 8분의 3입니다. // Heads forward two, tails back one. After three tosses, what is the chance of being three ahead? First solve for the number of heads: two. So three eighths.
: 한 줄의 확률에 줄의 수를 곱한다. // One order's chance, times the number of orders.`;
  W.h3u3 = `
# 확률변수와 확률분포
: 뽑기 기계에서 나오는 상품의 값은 뽑을 때마다 달라요. 이렇게 우연에 따라 정해지는 수를 확률변수라고 하고 X로 씁니다. // The prize from a capsule machine varies each time. A number decided by chance is a random variable, X.
: 동전 두 개를 던져 앞면의 수를 X라고 해 볼까요? // Toss two coins and let X be the number of heads.
$ X = 0, 1, 2 :: X가 될 수 있는 값은 0, 1, 2예요. // X can be zero, one or two.
? 세 값의 확률은 모두 3분의 1일까요? // Is each one third?
$ {1|4},  {2|4},  {1|4} :: 아니에요. 앞뒤와 뒤앞, 두 가지가 모두 1이니 가운데가 두 배입니다. 4분의 1, 4분의 2, 4분의 1. // No. Head-tail and tail-head both give one, so the middle is double.
: 이렇게 값마다 확률을 적은 표가 확률분포예요. // A table of values with their probabilities is a probability distribution.
$ {1|4} + {2|4} + {1|4} = 1 :: 모두 더하면 언제나 1. 반드시 셋 중 하나는 일어나니까요. // They always add to one, since something must happen.
$ a + 2a + 3a = 1   →   a = {1|6} :: 그래서 모르는 수가 있어도 구할 수 있어요. 6a가 1이니 6분의 1입니다. // That finds unknowns: six a is one, so a is one sixth.
$ P(X ≥ 2) = 2a + 3a = {5|6} :: 범위의 확률은 해당하는 칸을 더하면 돼요. 2 이상이면 2도 들어갑니다. // For a range, add the matching cells. "Two or more" includes two.
$ P(a ≤ X ≤ b) = 넓이 || P(a ≤ X ≤ b) = area :: 키나 시간처럼 이어진 값이면 표를 만들 수 없어요. 그때는 곡선 아래의 넓이가 확률이고, 전체 넓이가 1입니다. // For continuous values like height or time, no table is possible. Then the area under a curve is the probability, and the whole area is one.
: 이어진 값에서는 딱 한 값일 확률이 0이에요. 선 하나의 넓이는 0이니까요. 그래서 등호가 있든 없든 확률이 같습니다. // There, the chance of one exact value is zero, since a line has no area. So including the endpoint makes no difference.
: 값마다 확률을 적은 표, 모두 더하면 1. // Values with their probabilities, adding to one.
# 평균, 분산, 표준편차
: 천 원짜리 뽑기에서 만 원에 당첨될 확률이 20분의 1이에요. 할 만한 게임일까요? 오래 했을 때 한 번에 평균 얼마가 나오는지 보면 됩니다. // A game costs 1000 won and pays 10,000 with chance one in twenty. Worth it? Look at the average payout over many games.
$ 10000 × {1|20} = 500 :: 한 번에 평균 500원. 천 원을 내고 500원을 받는 셈이니 손해예요. // Five hundred per game on average. You pay a thousand for five hundred.
$ E(X) = Σ xp :: 이렇게 값에 확률을 곱해 모두 더한 것이 평균, 기댓값입니다. // Multiply each value by its probability and add: that is the mean, or expected value.
$ 0 × 0.2 + 1 × 0.5 + 2 × 0.3 = 1.1 :: 0, 1, 2일 확률이 0.2, 0.5, 0.3이면 평균은 1.1이에요. X가 1.1이 될 수는 없지만 괜찮아요. 평균이니까요. // Here it is 1.1. X can never be 1.1, but that is fine for an average.
$ E(X^2) = 1 × 0.5 + 4 × 0.3 = 1.7 :: 분산은 제곱의 평균부터 구해요. 값만 제곱하고 확률은 그대로 둡니다. // For the variance, first find the mean of the squares. Square the values, not the probabilities.
$ V(X) = 1.7 − 1.1^2 = 0.49,    σ = 0.7 :: 거기서 평균의 제곱을 빼면 0.49, 루트를 씌우면 표준편차 0.7이에요. // Subtract the square of the mean: 0.49. The root, 0.7, is the standard deviation.
? 모든 상금을 두 배로 하고 3을 더하면 평균과 분산은 어떻게 될까요? // Double every prize and add three. What happens?
$ E(2X + 3) = 2 × 1.1 + 3 = 5.2 :: 평균은 똑같이 따라가요. 두 배 하고 3을 더해 5.2. // The mean follows along: 5.2.
$ V(2X + 3) = 2^2 × 0.49 = 1.96 :: 더하기는 흩어짐을 바꾸지 않으니 3은 사라지고, 분산은 제곱이라 4배입니다. 여기에 3을 더하거나 2만 곱하면 틀려요. // Adding does not change the spread, so the three disappears, and the variance is multiplied by four. Not by two, and no plus three.
: 평균은 값 곱하기 확률의 합, 분산은 제곱의 평균 빼기 평균의 제곱. // Mean: sum of value times probability. Variance: mean of squares minus square of the mean.
# 이항분포
: 주사위를 180번 던지면 6은 몇 번쯤 나올까요? 6분의 1이니까 30번쯤이라고 바로 떠오르죠? 그 느낌이 정확히 공식이에요. // Roll a die 180 times. About how many sixes? One in six, so about thirty. That feeling is exactly the formula.
$ X ~ B(n, p) :: 성공할 확률이 p인 일을 서로 영향 없이 n번 할 때, 성공한 횟수의 분포를 이항분포라고 해요. 괄호 안의 앞은 횟수, 뒤는 확률입니다. // Repeat something with success chance p, n times independently. The number of successes is binomial. First the count, then the chance.
$ E(X) = np = 180 × {1|6} = 30 :: 평균은 n p, 30이에요. // The mean is n p, thirty.
: 왜 그냥 곱하면 될까요? 한 번 던질 때 평균 6분의 1번 나오니, 그것을 180번 더한 거예요. // Why just multiply? Each roll gives one sixth of a six on average, and we add that 180 times.
$ V(X) = np(1 − p) = 30 × {5|6} = 25,    σ = 5 :: 분산은 거기에 1 빼기 p를 한 번 더 곱해요. 25, 표준편차는 5입니다. // For the variance multiply once more by one minus p: twenty-five, so the standard deviation is five.
? p가 1이면 분산은 얼마일까요? // If p is one, what is the variance?
: 0이에요. 언제나 성공하니 흩어질 것이 없죠. 1 빼기 p가 곱해져 있는 까닭을 느낄 수 있어요. // Zero. Every try succeeds, so nothing varies. That is why one minus p is there.
$ np = 12,  np(1 − p) = 9   →   1 − p = {3|4},   p = {1|4},   n = 48 :: 평균과 분산을 알려 주면 나누세요. 1 빼기 p가 바로 나옵니다. p는 4분의 1, n은 48이에요. // Given mean and variance, divide them to get one minus p. So p is a quarter and n is forty-eight.
$ E(X^2) = V(X) + (E(X))^2 = 25 + 900 = 925 :: X 제곱의 평균은 분산의 식을 거꾸로 써서 구합니다. 평균을 제곱하기만 하면 안 돼요. // For the mean of X squared, turn the variance formula around. Squaring the mean alone is not enough.
: 넣지 않고 뽑는 제비뽑기는 매번 확률이 달라지니 이항분포가 아니에요. // Drawing without replacement changes the chance each time, so it is not binomial.
: 평균은 n p, 분산은 거기에 1 빼기 p를 한 번 더. // Mean n p, and for the variance one more factor, one minus p.
# 정규분포
: 사람들의 키를 모아 그리면 가운데가 높고 양쪽으로 내려가는 종 모양이 돼요. 자연에서 가장 자주 만나는 모양이라 이름도 정규분포입니다. // Plot people's heights and you get a bell: high in the middle, falling on both sides. It appears so often that it is called normal.
$ N(m, σ^2) :: 평균 m은 종의 한가운데 자리, 표준편차 시그마는 종의 폭이에요. 괄호 안의 뒤는 표준편차가 아니라 분산이니 조심하세요. // The mean m is where the centre stands, and sigma is the width. Careful: the second number in the brackets is the variance.
: 시그마가 크면 종이 낮고 넓게 퍼지고, 작으면 높고 뾰족해요. 전체 넓이가 늘 1이라서 그렇습니다. // A larger sigma makes a low, wide bell; a smaller one, tall and narrow. The total area is always one.
? 국어 76점과 수학 76점. 평균과 폭이 다르면 어느 쪽을 더 잘한 걸까요? // You scored seventy-six in two subjects with different means and spreads. Which was better?
$ Z = {X − m|σ} :: 비교하려면 같은 자로 재야 하죠. 평균에서 표준편차의 몇 배만큼 떨어졌는지, 그것이 z입니다. // To compare, use the same ruler: how many standard deviations above the mean. That is z.
$ {76 − 60|8} = 2 :: 평균 60, 표준편차 8이면 z는 2. 표준편차 두 개만큼 위라는 뜻이에요. // With mean sixty and standard deviation eight, z is two.
$ P(0 ≤ Z ≤ 1) = 0.3413,    P(0 ≤ Z ≤ 2) = 0.4772 :: 표에는 가운데에서 z까지의 넓이가 나와 있어요. // The table gives the area from the middle to z.
$ P(X ≥ 76) = 0.5 − 0.4772 = 0.0228 :: 76점 이상일 확률은 오른쪽 절반 0.5에서 빼면 돼요. 2.28퍼센트입니다. // For seventy-six or more, subtract from the right half: 2.28 percent.
$ P(52 ≤ X ≤ 76) = 0.3413 + 0.4772 = 0.8185 :: 평균을 사이에 두면 양쪽을 더해요. 52점은 z가 빼기 1인데, 좌우가 같으니 1과 같은 넓이입니다. // If the mean lies between, add the two sides. Fifty-two has z of negative one, with the same area as one.
: 더할지 뺄지 외우지 말고, 종을 그리고 색칠해 보세요. // Do not memorize when to add or subtract. Sketch the bell and shade it.
: z는 평균에서 표준편차의 몇 배인지. // Z says how many standard deviations from the mean.
# 표본평균
: 국 맛을 보려고 냄비를 다 마시지는 않죠. 잘 저어서 한 숟갈만 떠도 알 수 있어요. 표본을 뽑는 것이 바로 이 한 숟갈입니다. // To taste soup, you do not drink the whole pot. Stir it well and one spoon will do. A sample is that spoon.
: 전국 학생의 평균 키가 궁금할 때 36명을 뽑아 평균을 내요. 이 표본평균은 뽑을 때마다 조금씩 다른 확률변수입니다. // To learn the average height of a country's students, take thirty-six and average them. That sample mean changes with each sample, so it is a random variable.
$ E(X̄) = m :: 표본평균들의 평균은 전체의 평균과 똑같아요. 크게 나올 때도 작게 나올 때도 있지만 가운데는 맞습니다. // On average, sample means equal the true mean. Some are high, some low, but the centre is right.
$ σ(X̄) = {σ|√(n)} :: 흩어짐은 루트 n으로 나눈 만큼 줄어들어요. 여러 명을 평균 내면 큰 사람과 작은 사람이 서로 지워 주니까요. // The spread shrinks by root n, because averaging lets tall and short balance out.
$ {12|√(36)} = {12|6} = 2 :: 표준편차가 12이고 36명을 뽑으면 2예요. 36으로 나누면 안 됩니다. // With sigma twelve and thirty-six people: two. Do not divide by thirty-six.
? 흩어짐을 반으로 줄이려면 사람을 두 배로 뽑으면 될까요? // To halve the spread, is it enough to double the sample?
$ √(4n) = 2√(n) :: 네 배가 필요해요. 루트가 붙어 있으니까요. 정확해지는 데는 생각보다 많은 노력이 듭니다. // You need four times as many, because of the root. Precision costs more than you expect.
$ P(X̄ ≥ 53) :   z = {53 − 50|2} = 1.5 :: 평균 50에서 표본평균이 53 이상일 확률은 z가 1.5. 한 사람의 확률을 구할 때는 12로, 평균의 확률을 구할 때는 2로 나눠요. 이 구별이 핵심입니다. // For a sample mean of fifty-three or more, z is 1.5. For one person divide by twelve; for the mean divide by two. That distinction is the key.
$ V(X̄) = {σ^2|n} :: 분산이라면 루트 없이 n으로 나눕니다. // For the variance, divide by n with no root.
: 가운데는 그대로, 폭은 루트 n으로 나눈다. // Same centre, width divided by root n.
# 모평균의 추정
: 물고기를 작살로 잡으려면 정확히 맞혀야 하지만, 그물을 던지면 조금 빗나가도 잡을 수 있어요. 신뢰구간은 모평균을 잡으려고 던지는 그물입니다. // With a spear you must hit the fish exactly; with a net you may miss a little. A confidence interval is a net thrown to catch the true mean.
$ x̄ − 1.96 × {σ|√(n)}  ≤  m  ≤  x̄ + 1.96 × {σ|√(n)} :: 표본평균을 가운데 두고, 양쪽으로 1.96 곱하기 루트 n분의 시그마만큼 그물을 펼쳐요. // Put the sample mean in the centre and spread the net 1.96 times sigma over root n on each side.
: 1.96은 정규분포에서 가운데 95퍼센트가 들어가는 z의 값이에요. 99퍼센트라면 2.58입니다. // 1.96 is the z that holds the middle 95 percent of the bell. For 99 percent it is 2.58.
$ 70 ± 1.96 × {10|√(100)} = 70 ± 1.96 :: 표본평균 70, 시그마 10, 100명이면 1.96만큼. // With mean seventy, sigma ten and a hundred people, the reach is 1.96.
$ 68.04 ≤ m ≤ 71.96 :: 그래서 68.04부터 71.96까지예요. // So from 68.04 to 71.96.
? 95퍼센트라는 말은, 이 구간에 학생의 95퍼센트가 들어 있다는 뜻일까요? // Does 95 percent mean that 95 percent of the students lie in this interval?
: 아니에요. 똑같은 방법으로 그물을 백 번 던지면 95번쯤은 모평균을 잡는다는 뜻입니다. 그물마다 자리가 달라지고, 물고기는 가만히 있어요. // No. It means that if we threw such nets a hundred times, about ninety-five would catch the true mean. The nets move; the fish stays still.
$ 2 × 1.96 × {σ|√(n)} :: 구간의 길이는 한쪽의 두 배예요. 확신을 높이면 그물이 넓어지고, 사람을 많이 뽑으면 좁아집니다. // The length is twice the reach. More confidence widens the net; a larger sample narrows it.
$ 2 × 1.96 × {10|√(n)} ≤ 2   →   √(n) ≥ 19.6   →   n ≥ 384.16   →   385 :: 길이를 2 이하로 하려면 몇 명이 필요할까요? 384명으로는 모자라니 올려서 385명입니다. // To keep the length within two, how many people? 384 is not quite enough, so round up to 385.
: 넓을수록 확실하고, 많이 뽑을수록 좁다. // Wider is surer, and more data makes it narrower.`;
  W.h3u4 = `
# 수렴과 발산
: 피자를 절반 먹고, 남은 것의 절반을 먹고, 또 그 절반을 먹어요. 남은 피자는 0에 가까워지지만 0이 되지는 않죠. 이렇게 한 수로 끝없이 다가가는 것이 수렴입니다. // Eat half a pizza, then half of what is left, and so on. What remains nears zero without reaching it. Heading endlessly to one number is convergence.
$ {1|n}:   1,  0.5,  0.33,  …,  0.001,  …   →   0 :: n분의 1은 n이 커질수록 0에 다가가요. 한 번도 0이 되지 않지만 극한은 정확히 0입니다. // One over n approaches zero. It never is zero, but the limit is exactly zero.
$ 2n + 1   →   ∞ :: 끝없이 커지면 발산이에요. 무한대는 수가 아니라 "끝없이 커진다"는 말이라 수렴이라고 하지 않아요. // Growing without end is divergence. Infinity is not a number but a way of saying "grows forever".
$ −n^2   →   −∞ :: 끝없이 작아져도 발산. // Falling without end is divergence too.
? 1, 빼기 1, 1, 빼기 1을 되풀이하는 수열은 어떨까요? 커지지도 작아지지도 않는데요. // What about one, negative one, one, negative one? It neither grows nor falls.
$ (−1)^n:   −1, 1, −1, 1, … :: 한 수로 다가가지 않으니 이것도 발산이에요. 진동한다고 합니다. // It never settles, so it diverges as well. We say it oscillates.
$ {(−1)^n|n}:   −1,  {1|2},  −{1|3},  {1|4},  …   →   0 :: 하지만 왔다 갔다 하면서도 폭이 점점 줄면 수렴할 수 있어요. 흔들리다가 멈추는 그네처럼요. // But something that swings with shrinking width can converge, like a swing coming to rest.
$ lim aₙ = 3,  lim bₙ = 2   →   lim (aₙ + bₙ) = 5 :: 둘 다 수렴하면 극한도 더하고 빼고 곱하고 나눌 수 있습니다. 분모가 0으로 가지만 않으면요. // If both converge, you may add, subtract, multiply and divide limits, unless a denominator goes to zero.
: 하나라도 발산하면 이 규칙을 쓰면 안 돼요. 무한대 빼기 무한대를 0이라고 하는 실수가 여기서 나옵니다. // If either one diverges, the rules do not apply. That is where the false "infinity minus infinity is zero" comes from.
$ −{1|n} ≤ {sin n|n} ≤ {1|n}   →   0 :: 구하기 어려운 수열은 양쪽에서 끼워요. 사인은 빼기 1과 1 사이니까, 왼쪽과 오른쪽이 모두 0으로 가면 가운데도 0으로 갈 수밖에 없습니다. // Squeeze a hard sequence between two easy ones. Sine stays between negative one and one. Both sides go to zero, so the middle must too.
: 한 수로 다가가면 수렴, 나머지는 모두 발산. // Heading to one number converges; all else diverges.
# 분수 꼴의 극한
: 분자도 분모도 끝없이 커지면 누가 이길까요? 두 달리기 선수의 빠르기를 비교하듯 가장 센 항만 보면 됩니다. // If top and bottom both grow forever, who wins? Compare their strongest terms, like two runners' speeds.
$ {4n − 1|2n + 5} :: n이 백만이면 빼기 1과 더하기 5는 먼지예요. 거의 4백만 나누기 2백만이죠. // At a million, the minus one and plus five are dust. It is nearly four million over two million.
$ = {4 − 1/n|2 + 5/n}   →   {4|2} = 2 :: 정확하게 하려면 분모의 최고차인 n으로 모두 나눠요. n분의 1은 0으로 가니 남는 것은 2입니다. // To be exact, divide everything by n. The small fractions vanish and two remains.
$ {3n + 1|n^2 + 2} = {3/n + 1/n^2|1 + 2/n^2}   →   {0|1} = 0 :: 분모의 차수가 높으면 0이에요. // If the bottom has the higher degree, zero.
$ {n^2 + 1|n + 3}   →   ∞ :: 분자의 차수가 높으면 발산. // If the top is higher, it diverges.
? 나눌 때 분자의 최고차항으로 나누면 안 될까요? // Why not divide by the highest power on top?
: 분모가 0으로 갈 수 있어서 위험해요. 언제나 분모를 기준으로 나누면 분모가 얌전한 수로 남습니다. // The bottom might go to zero. Using the denominator's power keeps the bottom a tame number.
$ {√(9n^2 + n)|n} = √(9 + 1/n)   →   3 :: 루트 안의 9n 제곱은 밖으로 나오면 3n이니 일차로 생각하세요. n을 루트 안으로 넣을 때는 제곱해서 넣습니다. // Nine n squared under a root acts like three n, first degree. When n goes inside the root, square it.
$ {1 + 2 + … + n|n^2} = {n(n + 1)|2n^2}   →   {1|2} :: 합이 있으면 먼저 공식으로 정리해요. n이 끝없이 커지면 더하는 개수도 늘어나니, 각각을 0으로 보내서 0이라고 하면 틀립니다. // If there is a sum, use a formula first. The number of terms grows too, so sending each one to zero is wrong.
$ {2^n + 3^n|3^n}   →   ({2|3})^n + 1   →   1 :: 거듭제곱이면 밑이 가장 큰 것으로 나누면 됩니다. // For powers, divide by the one with the largest base.
: 분모의 최고차항으로 나누면 센 항만 남는다. // Divide by the bottom's highest power and only the strong survive.
# ∞ − ∞ 꼴
: 끝없이 큰 것에서 끝없이 큰 것을 빼면 0일까요? 꼭 그렇지 않아요. 두 비행기가 모두 하늘 높이 올라가도 둘 사이의 거리는 얼마든지 다를 수 있죠. // Endless minus endless: is it zero? Not necessarily. Two planes may both climb high, yet the gap between them can be anything.
$ (n + 5) − n = 5,    n^2 − n → ∞ :: 앞의 것은 언제나 5, 뒤의 것은 끝없이 커져요. 그래서 바로 답할 수 없고 모양을 바꿔야 합니다. // The first is always five; the second grows forever. So we must rewrite before answering.
$ √(n^2 + 2n) − n :: 루트가 있으면 유리화예요. 분모가 1인 분수라고 생각하고 부호만 바꾼 짝을 곱합니다. // With a root, rationalize. Think of it as a fraction over one and multiply by the partner.
$ = {(n^2 + 2n) − n^2|√(n^2 + 2n) + n} = {2n|√(n^2 + 2n) + n} :: 위에서 n 제곱이 사라지고 2n만 남았어요. 이제 아는 분수 꼴이죠. // The n squared vanishes on top, leaving two n. Now it is an ordinary quotient.
$ = {2|√(1 + 2/n) + 1}   →   {2|1 + 1} = 1 :: n으로 나누면 2분의 2, 1이에요. // Divide by n: two over two, one.
? 분모에서 왜 1 더하기 1일까요? 루트는 사라지지 않나요? // Why one plus one at the bottom?
: 루트 안의 1이 살아 있으니까요. 루트 n 제곱도 n과 같은 세기라는 것을 잊고 1만 쓰는 실수가 많습니다. // The one inside the root survives. The root of n squared is as strong as n. Many people forget it and write just one.
$ n^2 − 5n = n^2(1 − 5/n)   →   ∞ :: 루트가 없는 다항식이면 최고차항으로 묶어요. 괄호는 1로 가니 끝없이 커집니다. // For a polynomial, factor out the top power. The bracket goes to one, so it grows forever.
$ √(n^2 + an) − n   →   {a|2} = 3   →   a = 6 :: 극한값을 알려 주고 a를 묻기도 해요. 방금 계산을 문자로 하면 2분의 a가 되니, 3이면 a는 6이에요. // Sometimes the limit is given. With a letter the result is a over two, so if it is three, a is six.
$ {1|√(n + 1) − √(n)} = √(n + 1) + √(n)   →   ∞ :: 분모에 빼기가 있어도 똑같이 유리화하면 풀려요. // If the difference is at the bottom, rationalize in the same way.
: 루트는 유리화, 다항식은 묶기. 0이라고 바로 쓰지 않는다. // Roots, rationalize; polynomials, factor. Never just write zero.
# 등비수열의 극한
: 고무공을 떨어뜨리면 튀어 오르는 높이가 매번 80퍼센트로 줄어요. 끝없이 튀면 결국 0에 가까워지죠. 그런데 매번 120퍼센트라면? 우주까지 갈 거예요. // A ball bounces to 80 percent of its height each time and settles toward zero. At 120 percent, it would reach space!
$ ({2|3})^n:   0.67, 0.44, 0.30, …   →   0 :: 곱하는 수가 1보다 작으면 0으로 사라져요. // Multiply by less than one again and again, and it fades to zero.
$ 1^n = 1   →   1 :: 1이면 언제나 1이니 1로 수렴. // One stays one, so it converges to one.
$ 2^n   →   ∞ :: 1보다 크면 끝없이 커집니다. // Above one, it grows forever.
? 음수면 어떨까요? 빼기 2분의 1과 빼기 1과 빼기 2. // And negatives? Negative a half, negative one, negative two.
$ (−{1|2})^n → 0,    (−1)^n: 1, −1, …,    (−2)^n: 4, −8, 16, … :: 빼기 2분의 1은 흔들리며 0으로 가지만, 빼기 1은 계속 왔다 갔다, 빼기 2는 점점 크게 흔들려요. 뒤의 둘은 발산입니다. // Negative a half swings into zero, negative one swings forever, and negative two swings wider and wider. The last two diverge.
$ −1 < r ≤ 1 :: 그래서 수렴하는 범위는 빼기 1보다 크고 1 이하. 1은 들어가고 빼기 1은 들어가지 않아요. // So it converges for r greater than negative one up to and including one. One is in; negative one is out.
$ (2x − 1)^n:   −1 < 2x − 1 ≤ 1   →   0 < x ≤ 1 :: 안에 식이 들어 있으면 식 전체를 r로 보고 부등식을 풀면 됩니다. // If there is an expression inside, treat it as r and solve.
$ x(x + 1)^n:   x = 0  또는  −1 < x + 1 ≤ 1 || x(x + 1)^n:   x = 0  or  −1 < x + 1 ≤ 1 :: 앞에 x가 곱해져 있으면 첫째항이 0인 경우도 잊지 마세요. 0에 무엇을 곱해도 0으로 수렴하니까요. // If there is an x in front, remember that a first term of zero also converges.
$ {3^(n+1) + 2^n|3^n − 2^n}   →   {3 + 0|1 − 0} = 3 :: 분수면 밑이 가장 큰 3의 n제곱으로 나눠요. 3의 n 더하기 1제곱은 3이 하나 더 있으니 3이 남습니다. // In a quotient, divide by three to the n, the largest. Three to the n plus one leaves a three.
: 빼기 1과 1 사이면 0, 딱 1이면 1, 나머지는 발산. // Between negative one and one, zero; exactly one, one; otherwise it diverges.
# 급수
: 끝없이 많은 수를 더하면 끝없이 커질 것 같죠? 그런데 피자를 절반, 4분의 1, 8분의 1, 이렇게 끝없이 먹어도 한 판을 넘지 못해요. // Adding endlessly many numbers should give something endless, right? But eat a half, a quarter, an eighth and so on forever, and you never pass one pizza.
$ S₁ = {1|2},  S₂ = {3|4},  S₃ = {7|8},  …   →   1 :: 한 번에 다 더할 수 없으니, 여기까지 더한 값을 차례로 적어요. 이것이 부분합입니다. 부분합이 1로 가니 급수의 합은 1이에요. // We cannot add all at once, so list the running totals, the partial sums. They approach one, so the sum is one.
$ Σ aₙ = lim (n→∞) Sₙ :: 급수의 합이란 부분합의 극한. 이것이 정의예요. // The sum of a series is, by definition, the limit of its partial sums.
$ Σ {1|n(n + 1)}:   Sₙ = 1 − {1|n + 1}   →   1 :: 두 분수의 차로 나누면 가운데가 지워져 부분합이 간단해져요. 합은 1입니다. // Split each into a difference, the middle cancels, and the sum is one.
$ aₙ = Sₙ − Sₙ₋₁   →   S − S = 0 :: 급수가 수렴하면 항은 반드시 0으로 가요. 거의 다 더했으면 더할 것이 남지 않아야 하니까요. // If a series converges, its terms must go to zero. Near the end there should be almost nothing left to add.
? 그럼 거꾸로 항이 0으로 가면 급수는 언제나 수렴할까요? // So if the terms go to zero, must the series converge?
$ 1 + {1|2} + ({1|3} + {1|4}) + ({1|5} + … + {1|8}) + … > 1 + {1|2} + {1|2} + {1|2} + … :: 아니에요! n분의 1을 더해 봐요. 묶어 보면 2분의 1보다 큰 묶음이 끝없이 나와서 끝없이 커집니다. 항은 0으로 가는데도요. // No! Add up one over n. Group the terms and each group exceeds a half, endlessly. It grows forever, though the terms go to zero.
$ {n|n + 1} → 1 ≠ 0   →   발산 || {n|n + 1} → 1 ≠ 0   →   diverges :: 그래서 쓸 수 있는 것은 이쪽뿐이에요. 항이 0으로 가지 않으면 바로 발산. // So the test works only one way: if the terms do not go to zero, it diverges at once.
$ Σ (aₙ − 3) = 5   →   aₙ → 3 :: 이런 문제도 많아요. 수렴한다고 했으니 안의 것이 0으로 가고, 그래서 a n은 3으로 갑니다. // A common question: since it converges, the inside goes to zero, so a n goes to three.
: 끝없는 합은 부분합의 극한. 항이 0으로 가는 것만으로는 부족하다. // An endless sum is the limit of partial sums; terms going to zero is not enough.
# 등비급수
: 0.999가 끝없이 이어지면 1보다 작을까요, 1과 같을까요? 등비급수가 이 오래된 다툼을 끝내 줍니다. // Is 0.999 repeating less than one or equal to it? The geometric series settles this old argument.
$ Sₙ = {a(1 − r^n)|1 − r} :: 등비수열의 합 공식에서 시작해요. // Start from the sum of a geometric sequence.
$ |r| < 1:   r^n → 0   →   S = {a|1 − r} :: r이 빼기 1과 1 사이면 r의 n제곱이 0으로 사라지고, 첫째항 나누기 1 빼기 공비만 남습니다. // If r lies between negative one and one, its power fades away, leaving first term over one minus ratio.
$ 1 + {1|3} + {1|9} + … = {1|1 − 1/3} = {3|2} :: 첫째항 1, 공비 3분의 1이면 2분의 3이에요. // First term one and ratio one third give three halves.
$ 0.9 + 0.09 + 0.009 + … = {0.9|1 − 0.1} = 1 :: 0.999는 첫째항 0.9, 공비 0.1. 0.9 나누기 0.9는 정확히 1입니다! 가까운 것이 아니라 같은 수예요. // For 0.999 repeating, the first term is 0.9 and the ratio 0.1. That is exactly one. Not close to it: equal.
? 1 더하기 2 더하기 4 더하기 8. 이 공식을 쓰면 1 나누기 빼기 1, 빼기 1이 나와요. 맞을까요? // For one plus two plus four plus eight, the formula gives negative one. Can that be?
: 말이 안 되죠. 공비가 2라서 수렴하지 않는데 공식을 쓴 거예요. 언제나 공비부터 확인하고, 확인했다고 답에 쓰세요. // Nonsense! The ratio is two, so it does not converge. Always check the ratio first, and say so in your answer.
$ Σ (n=1 → ∞) 5 × ({1|2})^n = {5/2|1 − 1/2} = 5 :: 첫째항도 조심해요. n이 1부터니 첫째항은 5가 아니라 2분의 5입니다. // Watch the first term. N starts at one, so it is five halves, not five.
$ 10 + 2 × (8 + 6.4 + …) = 10 + 2 × {8|1 − 0.8} = 90 :: 10미터에서 떨어뜨려 80퍼센트씩 튀는 공이 움직인 거리예요. 처음은 내려오기만 하고, 그다음부터는 올라갔다 내려오니 두 배. 모두 90미터입니다. // A ball dropped from ten metres, bouncing to 80 percent: it falls once, then goes up and down each time, so double. Ninety metres in all.
$ {π|1 − 1/4} :: 도형이 끝없이 이어지는 문제는 길이의 비가 2분의 1이면 넓이의 비는 제곱해서 4분의 1. 이것이 공비가 됩니다. // For endless nested figures, a length ratio of a half gives an area ratio of a quarter. That is the common ratio.
: 공비가 빼기 1과 1 사이면, 첫째항 나누기 1 빼기 공비. // If the ratio is between negative one and one: first term over one minus ratio.`;
})(typeof window !== 'undefined' ? window : globalThis);
