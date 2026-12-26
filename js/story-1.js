/* 중1 공식의 유도 과정(한 줄에 한 가지씩만 바꿈)과 기원 이야기.
   # 제목 / @ 그림 / > 식 || 영어 식 :: 까닭 / & 이야기 제목 / * 이야기 문단 (여러 줄 가능). 형식은 why-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.g1u1 = `
# 약수의 개수 (m + 1)(n + 1) // Number of factors (m + 1)(n + 1)
@ con:1
> 12 = 2 × 2 × 3 = 2^2 × 3^1 :: 쉬운 수 12로 시작한다. 먼저 소인수분해 // Start with an easy number, 12, and factorize it
> 12의 약수 = 2 몇 개 × 3 몇 개 || factor of 12 = some 2s × some 3s :: 약수에 5나 7이 들어 있으면 12를 나눌 수 없으므로, 재료는 2와 3뿐이다 // A factor containing 5 or 7 could not divide 12, so the only ingredients are 2 and 3
> 2를 0개: 1,  1개: 2,  2개: 4 || no 2s: 1,  one 2: 2,  two 2s: 4 :: 12에는 2가 두 개뿐이므로 세 개는 쓸 수 없다. 고르는 방법은 3가지 // 12 has only two 2s, so three is impossible: 3 choices
> 3을 0개: 1,  1개: 3 || no 3s: 1,  one 3: 3 :: 고르는 방법은 2가지 // 2 choices
> 1 × 1,  2 × 1,  4 × 1 → 1, 2, 4 :: 3을 고르지 않을 때 만들어지는 약수 3개 // Taking no 3 gives three factors
> 1 × 3,  2 × 3,  4 × 3 → 3, 6, 12 :: 3을 하나 고를 때 만들어지는 약수 3개 // Taking one 3 gives three more
> 3 + 3 = 3 × 2 = 6 :: 3개짜리 줄이 2줄이므로 곱셈이 된다 // Two rows of three: multiply
> 겹치는 것은 없을까? || could any be the same? :: 소인수분해는 하나뿐이므로, 고른 개수가 다르면 다른 수이다 // Prime factorization is unique, so different choices give different numbers
> a^m: 0개, 1개, …, m개 → m + 1가지 || a^m: 0, 1, …, m of them → m + 1 choices :: 이제 일반적인 수로. "0개"가 있어서 하나 더 많다 // Now in general: the extra one is “take none”
> b^n: 0개, 1개, …, n개 → n + 1가지 || b^n: 0, 1, …, n of them → n + 1 choices :: 같은 까닭 // For the same reason
> (m + 1) × (n + 1) :: m + 1개짜리 줄이 n + 1줄 // n + 1 rows of m + 1
& 수의 원자를 찾은 사람들 // The people who found the atoms of numbers
* 지금부터 2300년 전, 이집트의 바닷가 도시 알렉산드리아에 유클리드라는 선생님이 살았어요. 어느 날 왕이 물었대요. "기하학을 쉽게 배우는 길은 없소?" 유클리드의 대답은 이랬다고 전해져요. "기하학에는 왕을 위한 지름길이 없습니다." // About 2300 years ago, in the seaside city of Alexandria in Egypt, lived a teacher named Euclid. The king is said to have asked, “Is there no easy way to learn geometry?” Euclid answered, so the story goes, “There is no royal road to geometry.”
* 그 고집쟁이 선생님이 쓴 책 "원론"에는 도형만 있는 게 아니었어요. 모든 수는 소수로 쪼개진다는 이야기도 있었지요. 세상 모든 물건이 원자로 되어 있듯, 모든 수는 소수로 되어 있다는 거예요. // That stubborn teacher’s book, the Elements, was not only about shapes. It also says every number breaks into primes, just as everything in the world is made of atoms.
* 그런데 "쪼개는 방법이 정말 단 하나뿐일까?" 하는 물음을 빈틈없이 정리한 사람은 2000년도 더 지나서 나타났어요. 1801년, 스물네 살의 독일 청년 가우스였지요. 우리가 약수를 겹치지 않게 셀 수 있는 것은 바로 이 "단 하나" 덕분이에요. // But is there really only one way to break a number up? A complete and careful answer came more than 2000 years later, in 1801, from Gauss, a 24-year-old German. That “only one way” is exactly why our count never repeats a factor.
# 최대공약수 × 최소공배수 = 두 수의 곱 // GCD × LCM = product of the numbers
@ con:2
> A = 12,  B = 18 :: 먼저 숫자로 해 본다 // First with numbers
> 12 = 6 × 2,  18 = 6 × 3 :: 최대공약수 6을 꺼낸다 // Take out the GCD, 6
> 2와 3은 서로소 || 2 and 3 are coprime :: 공통인 수가 더 있었다면 6이 최대가 아니었을 것이다 // If they still shared something, 6 would not have been the greatest
> A = G × a,  B = G × b :: 이제 문자로. G는 최대공약수, a와 b는 서로소 // Now with letters: G is the GCD, and a, b are coprime
> A의 배수 = G × a × (무엇) || multiple of A = G × a × (something) :: 공배수는 먼저 A의 배수여야 한다 // A common multiple must be a multiple of A
> G × a × (무엇) 이 G × b 로 나누어떨어진다 || G × a × (something) is divisible by G × b :: B의 배수이기도 해야 한다 // And a multiple of B
> a × (무엇) 이 b 로 나누어떨어진다 || a × (something) is divisible by b :: 양쪽에서 G를 지운다 // Cancel G
> (무엇) = b, 2b, 3b, … || (something) = b, 2b, 3b, … :: a는 b와 공통인 수가 없으니 도와줄 수 없다. (무엇)이 혼자 b의 배수여야 한다 // a shares nothing with b, so the something must do it alone
> L = G × a × b :: 가장 작은 것을 고르면 최소공배수 // The smallest choice gives the LCM
> G × L = G × (G × a × b) :: 두 수를 곱해 본다 // Multiply the two
> = (G × a) × (G × b) :: 곱셈은 순서를 바꾸어 묶어도 된다 // Multiplication can be regrouped
> = A × B :: 괄호 안이 바로 처음 두 수! // The brackets are the original numbers!
> 6 × 36 = 216 = 12 × 18 :: 숫자로 확인 // Check with numbers
& 가장 오래된 컴퓨터 프로그램 // The oldest computer program
* 컴퓨터가 없던 시절에도 "프로그램"이 있었다면 믿을 수 있나요? 유클리드의 "원론"에는 최대공약수를 찾는 방법이 순서대로 적혀 있어요. "큰 수에서 작은 수를 빼라. 두 수가 같아질 때까지 되풀이하라." // Would you believe there were programs before computers? Euclid’s Elements gives step-by-step orders for the GCD: “Take the smaller from the larger. Repeat until they are equal.”
* 해 볼까요? 18과 12 → 6과 12 → 6과 6. 끝! 최대공약수는 6이에요. 소인수분해를 몰라도 뺄셈만 할 줄 알면 돼요. // Try it: 18 and 12 → 6 and 12 → 6 and 6. Done! The GCD is 6. You need no factorizing, only subtraction.
* 놀랍게도 2300년이 지난 지금도 이 방법은 은퇴하지 않았어요. 인터넷에서 비밀번호를 지키는 암호 계산에 이 호제법을 다듬은 방법이 쓰이고 있답니다. // After 2300 years it still has not retired. A refined version of this algorithm is used in the codes that protect passwords on the internet.
# 소수는 끝없이 많다 // There are endlessly many primes
> 소수가 2, 3, 5 뿐이라고 해 보자 || Suppose 2, 3, 5 were the only primes :: 틀렸다는 것을 보이려고 일부러 믿는 척한다 // Pretend to believe it in order to show it is false
> 2 × 3 × 5 = 30 :: 목록에 있는 소수를 모두 곱한다 // Multiply every prime on the list
> 30 + 1 = 31 :: 1을 더한 새로운 수를 만든다 // Add 1 to make a new number
> 31 = 2 × 15 + 1 :: 30은 2로 나누어떨어지므로 31을 2로 나누면 1이 남는다 // 30 is divisible by 2, so 31 leaves 1
> 31 = 3 × 10 + 1 :: 3으로 나누어도 1이 남는다 // Dividing by 3 leaves 1 too
> 31 = 5 × 6 + 1 :: 5로 나누어도 1이 남는다 // And so does 5
> 31도 1보다 크므로 소인수가 있다 || 31 is bigger than 1, so it has a prime factor :: 모든 수는 소수로 쪼개진다 // Every number breaks into primes
> 그 소인수는 2, 3, 5가 아니다 || that prime is not 2, 3 or 5 :: 셋 다 1이 남았으니까 // All three left remainder 1
> 목록에 없는 소수가 있다! || a prime is missing from the list! :: "이게 전부"라던 말이 틀렸다 // “That is all of them” was wrong
> 2 × 3 × 5 × 7 × … + 1 :: 목록이 아무리 길어도 똑같이 할 수 있다. 그래서 소수는 끝이 없다 // The trick works for any list, however long, so primes never end
& 끝없는 보물찾기 // The endless treasure hunt
* 유클리드 시대 사람들은 궁금했어요. "2, 3, 5, 7, 11, … 이 고집쟁이 수들은 언젠가 바닥날까?" 수가 커질수록 소수가 점점 드물어지거든요. 100까지는 25개나 있지만, 뒤로 갈수록 한참을 가야 하나 만나요. // People in Euclid’s day wondered: will the stubborn numbers 2, 3, 5, 7, 11, … ever run out? They do get rarer. There are 25 below 100, but farther on you walk a long way to meet one.
* 유클리드는 하나하나 찾아다니는 대신 멋진 함정을 팠어요. "좋아, 네가 소수를 전부 적어 왔다고? 그럼 다 곱하고 1을 더해 볼게." 그 순간 목록에 없던 소수가 튀어나와요. 누가 어떤 목록을 가져와도 유클리드가 이겨요! // Instead of searching one by one, Euclid set a clever trap. “You have written down every prime? Then let me multiply them all and add 1.” Out jumps a prime that was not on the list. Whatever list you bring, Euclid wins!
* 보물찾기는 지금도 계속돼요. 세계 곳곳의 사람들이 집에 있는 컴퓨터를 모아 더 큰 소수를 찾고 있어요. 2024년에 발견된 소수는 자릿수가 4천만 개가 넘어요. 종이에 다 쓰면 책이 수십 권이 될 거예요! // The hunt goes on today. People around the world join their home computers to look for bigger primes. One found in 2024 has more than 40 million digits. Printed out, it would fill a shelf of books!`;

  W.g1u2 = `
# (음수) × (음수) = (양수) // Negative × negative = positive
@ minus
> (-2) × 3 = (-2) + (-2) + (-2) = -6 :: 양수를 곱하는 것은 여러 번 더하는 것. 2000원씩 잃는 일이 세 번 // Times a positive means adding repeatedly: losing 2, three times
> (-2) × 2 = -4 :: 한 번 줄이면 -6에서 2만큼 커진다 // One time fewer: 2 more than -6
> (-2) × 1 = -2 :: 또 2만큼 커진다 // Up by 2 again
> (-2) × 0 = 0 :: 또 2만큼 커진다 // Up by 2 again
> (-2) × (-1) = 0 + 2 = 2 :: 규칙이 갑자기 바뀔 까닭이 없으니 또 2만큼 커진다 // The pattern has no reason to stop, so up by 2 again
> (-2) × (-3) = 6 :: 두 번 더 가면 4, 6 // Two more steps: 4, then 6
> 정말 그럴까? 분배법칙으로 확인 || Is it really so? Check with the distributive law :: 규칙만 보고 믿기에는 찜찜하니 다른 길로도 가 본다 // A pattern alone is not proof, so take another road
> (-2) × (3 + (-3)) = (-2) × 0 = 0 :: 괄호 안이 0이므로 // The bracket is 0
> (-2) × 3 + (-2) × (-3) = 0 :: 같은 식을 분배법칙으로 풀어도 0이어야 한다 // Opened with the distributive law it must still be 0
> -6 + (-2) × (-3) = 0 :: 앞의 곱은 이미 알고 있다 // We already know the first product
> (-2) × (-3) = 6 :: -6과 더해서 0이 되는 수는 6 하나뿐 // Only 6 added to -6 gives 0
& "말도 안 되는 수"가 진짜 수가 되기까지 // How “absurd” numbers became real
* 옛날 중국의 계산 관리들은 대나무 막대로 셈을 했어요. 받을 것은 빨간 막대, 줄 것은 검은 막대! 빨강과 검정이 하나씩 만나면 서로 지워졌지요. 세계에서 가장 먼저 음수를 자유롭게 쓴 사람들이에요. // Officials in ancient China calculated with small rods: red for what you gain, black for what you owe. A red and a black cancelled out. They were among the first people to use negative numbers freely.
* 628년 인도의 천문학자 브라마굽타는 더 재미있게 설명했어요. 양수는 "재산", 음수는 "빚"! 그는 "빚과 빚의 곱은 재산"이라고 당당하게 책에 썼어요. // In 628 the Indian astronomer Brahmagupta made it livelier: positives are “fortunes” and negatives are “debts”. He boldly wrote that the product of two debts is a fortune.
* 그런데 유럽의 수학자들은 1000년이 지나도록 못마땅해했어요. 16세기 독일의 슈티펠은 음수를 "말도 안 되는 수"라고 불렀지요. 그러니 음수가 헷갈린다고 속상해하지 마세요. 천재들도 수백 년 동안 헷갈렸으니까요! // European mathematicians grumbled about them for another thousand years. In the 16th century Stifel of Germany called them “absurd numbers”. So do not feel bad if negatives confuse you. They confused geniuses for centuries!
# 나눗셈은 역수를 곱하기 // Dividing is multiplying by the reciprocal
> 6 ÷ 2 = 3 ↔ 3 × 2 = 6 :: 나눗셈은 "무엇에 2를 곱하면 6이 될까?"라는 질문이다 // Division asks: what times 2 makes 6?
> 6 ÷ {2|3} = □ ↔ □ × {2|3} = 6 :: 분수로 나눌 때도 똑같은 질문 // The same question with a fraction
> □ × {2|3} × {3|2} = 6 × {3|2} :: □만 남기고 싶다. {2|3} 을 없애려고 양쪽에 {3|2} 을 곱한다 // We want □ alone, so multiply both sides by {3|2}
> {2|3} × {3|2} = {6|6} = 1 :: 위아래를 뒤집은 수를 곱하면 1이 된다 // A fraction times its flip is 1
> □ × 1 = 6 × {3|2} :: 1을 곱하면 그대로 // Times 1 changes nothing
> □ = 6 × {3|2} = {18|2} = 9 :: 그래서 나눗셈이 "뒤집어 곱하기"로 바뀌었다 // So division became “flip and multiply”
> 9 × {2|3} = 6 :: 확인! {2|3} 짜리 조각 9개를 모으면 정말 6이다 // Check: nine pieces of {2|3} really make 6
> a ÷ {c|d} = a × {d|c} :: 어떤 수로 해도 똑같은 길을 걷는다 // The same walk works for any numbers
& 나눗셈을 싫어한 바빌로니아 학생들 // The Babylonian students who avoided division
* 4000년 전 바빌로니아(지금의 이라크)의 학교에는 종이도 연필도 없었어요. 학생들은 젖은 진흙판에 갈대로 꾹꾹 눌러 숙제를 했지요. 그 진흙판이 구워지고 굳어서 지금까지 남아 있어요. 4000년 된 숙제인 셈이에요! // 4000 years ago, schools in Babylonia (now Iraq) had no paper or pencils. Students pressed reeds into wet clay. Some of those tablets survive: homework that is 4000 years old!
* 그 진흙판을 읽어 보니 재미있는 표가 나왔어요. "2의 짝은 30, 3의 짝은 20, 4의 짝은 15, …" 곱해서 60이 되는 짝, 바로 역수표였어요. 바빌로니아 사람들은 60을 한 묶음으로 셌거든요. // Among them were curious tables: “for 2, 30; for 3, 20; for 4, 15 …” Pairs that multiply to 60. They were tables of reciprocals, because Babylonians counted in sixties.
* 나눗셈은 어려우니까, 표에서 짝을 찾아 곱하기로 바꿔 버린 거예요. 여러분이 "뒤집어서 곱하기"를 할 때마다, 4000년 전 친구들과 똑같은 꾀를 쓰고 있는 셈이지요. // Division was hard, so they looked up the partner and multiplied instead. Whenever you flip and multiply, you use the same trick as students 4000 years ago.
# 분배법칙 a(b + c) = ab + ac // Distributive law a(b + c) = ab + ac
@ distrib
> 세로 a, 가로 b + c 인 직사각형을 그린다 || draw a rectangle, a tall and b + c wide :: 곱셈을 넓이로 바꾸어 생각한다 // Turn the multiplication into an area
> 전체 넓이 = a × (b + c) || whole area = a × (b + c) :: 세로 × 가로 // Height × width
> 가로가 b, c가 되도록 세로로 자른다 || cut it so the widths are b and c :: 종이를 잘라도 버리지 않으면 넓이는 그대로 // Cutting without throwing away keeps the area
> 왼쪽 = a × b || left part = a × b :: 세로는 여전히 a // It is still a tall
> 오른쪽 = a × c || right part = a × c :: 여기도 세로는 a // Also a tall
> a × (b + c) = a × b + a × c :: 자르기 전과 자른 뒤의 넓이가 같다 // The area before and after cutting is the same
> 7 × 12 = 7 × (10 + 2) = 70 + 14 = 84 :: 숫자로 확인. 암산할 때 이미 쓰고 있었다! // Check with numbers. You already use it in your head!
& 구구단을 몰랐던 이집트의 서기 // The Egyptian scribe who had no times tables
* 3600년 전쯤 이집트에 아메스라는 서기가 있었어요. 파라오의 창고에 쌓인 빵과 곡식을 세는 일이 그의 일이었지요. 그런데 이집트 사람들은 구구단을 외우지 않았어요. 그들이 할 줄 아는 건 "2배 하기"와 "더하기"뿐! // About 3600 years ago there was an Egyptian scribe named Ahmes, whose job was counting bread and grain. Egyptians did not memorize times tables. All they needed was doubling and adding!
* 13 × 7 을 하고 싶으면 이렇게 했어요. 1배는 7, 2배는 14, 4배는 28, 8배는 56. 그런데 13 = 1 + 4 + 8 이니까, 7 + 28 + 56 = 91. 끝! // For 13 × 7 they wrote: once 7, twice 14, four times 28, eight times 56. Since 13 = 1 + 4 + 8, the answer is 7 + 28 + 56 = 91. Done!
* 눈치챘나요? (1 + 4 + 8) × 7 = 1 × 7 + 4 × 7 + 8 × 7. 이름은 몰랐지만 그들은 매일 분배법칙을 쓰고 있었던 거예요. 훗날 유클리드는 이것을 직사각형 그림 한 장으로 멋지게 설명했어요. 바로 위에 있는 그 그림이에요. // Did you notice? (1 + 4 + 8) × 7 = 1 × 7 + 4 × 7 + 8 × 7. They used the distributive law every day without a name for it. Later Euclid explained it with a single rectangle, the very picture above.
# 절댓값과 음수 빼기 // Absolute value and subtracting a negative
@ absline
> ∣3∣ = 3 :: 절댓값은 0에서 그 수까지의 거리. 3은 0에서 3칸 // Absolute value is distance from 0, and 3 is 3 steps away
> ∣-3∣ = 3 :: -3도 0에서 3칸. 방향은 묻지 않는다 // -3 is 3 steps away too; direction is not asked
> 4 - (-6) = □ :: 이제 음수를 빼 보자. 답을 □라 하면 // Now subtract a negative; call the answer □
> □ + (-6) = 4 :: 뺄셈은 덧셈을 거꾸로 묻는 것이다. (7 - 2 = 5 이면 5 + 2 = 7 이듯) // Subtraction asks an addition backwards, as 7 - 2 = 5 means 5 + 2 = 7
> □ + (-6) + 6 = 4 + 6 :: □만 남기려고 양쪽에 6을 더한다 // Add 6 to both sides to free □
> (-6) + 6 = 0 :: 반대수끼리는 지워진다 // Opposites cancel
> □ = 4 + 6 = 10 :: 음수를 뺐더니 더하기가 되었다! // Subtracting a negative became adding!
> a - (-b) = a + b :: 어떤 수로 해도 같은 길이다 // The same path for any numbers
& 방향을 잊어버린 자 // The ruler that forgets direction
* 이런 상상을 해 보세요. 사막 한가운데 우물(0)이 있어요. 동쪽으로 3일 간 사람과 서쪽으로 3일 간 사람. 둘 다 목이 마르기는 마찬가지예요! 우물까지 똑같이 3일이 걸리니까요. 방향은 반대지만 "얼마나 먼가"는 같아요. // Imagine a well (0) in the middle of a desert. One traveller has gone 3 days east, another 3 days west. Both are equally thirsty: the well is 3 days away for each! Opposite directions, same distance.
* 수학자들도 "방향은 빼고 크기만" 말하고 싶을 때가 많았어요. 그런데 기호가 없어서 매번 말로 길게 써야 했지요. 1841년 독일의 바이어슈트라스가 수 양쪽에 막대기 두 개를 세우는 기호 ∣x∣ 를 썼어요. // Mathematicians often wanted to speak of size without direction, but had no sign for it and wrote it out in words. In 1841 Weierstrass of Germany used two upright bars, ∣x∣.
* 바이어슈트라스는 원래 시골 학교 선생님이었어요. 수학뿐 아니라 체육과 글씨 쓰기까지 가르치면서, 밤마다 혼자 연구했지요. 나중에 그는 베를린의 유명한 교수가 되었어요. 막대기 두 개에는 그런 끈기가 숨어 있답니다. // Weierstrass began as a country schoolteacher who taught not only mathematics but gymnastics and handwriting, and did research alone at night. He later became a famous professor in Berlin. Those two little bars hide a lot of patience.`;

  W.g1u3 = `
# 동류항끼리만 더하는 까닭 // Why only like terms combine
@ con:0
> 3x = x + x + x :: 3x는 x가 3개라는 뜻 // 3x means three x’s
> 2x = x + x :: 2x는 x가 2개 // 2x means two
> 3x + 2x = (x + x + x) + (x + x) :: 그대로 이어 쓴다 // Write them side by side
> = x + x + x + x + x = 5x :: 세어 보면 x가 5개 // Count: five x’s
> 3x + 2x = (3 + 2)x :: 분배법칙 (b + c)a = ba + ca 를 거꾸로 쓴 것과 같다 // It is the distributive law used backwards
> 3x + 2 = x + x + x + 1 + 1 :: 그럼 3x + 2는? x 3개와 1 두 개 // What about 3x + 2? Three x’s and two 1s
> x와 1은 서로 다른 것 || x and 1 are different things :: x가 1일 때만 같다. x = 10이면 32인데 5x는 50이다 // They match only if x is 1. For x = 10 it is 32, but 5x is 50
> 3x + 2 는 더 줄일 수 없다 || 3x + 2 cannot be shortened :: 묶을 공통 문자가 없다 // There is no common letter to take out
& 묘비에 새겨진 방정식 // An equation on a tombstone
* 1700년도 더 전, 알렉산드리아에 디오판토스라는 수학자가 살았어요. 그는 모르는 수를 짧은 기호로 써서 문제를 푼 첫 번째 사람들 가운데 하나예요. 그런데 그가 언제 태어나 언제 죽었는지는 아무도 몰라요. 대신 이런 수수께끼가 전해져요. // More than 1700 years ago there lived in Alexandria a mathematician named Diophantus, one of the first to use a short sign for an unknown number. Nobody knows when he was born or died. Instead, a riddle has come down to us.
* "나그네여, 여기 디오판토스가 잠들다. 그의 인생의 {1|6} 은 소년이었고, {1|12} 이 더 지나 수염이 났고, {1|7} 이 더 지나 결혼했다. 5년 뒤 아들을 얻었으나, 아들은 아버지의 반만큼 살고 떠났다. 아버지는 슬픔 속에 4년을 더 살았다." 그는 몇 살까지 살았을까요? // “Traveller, here lies Diophantus. A sixth of his life was boyhood, a twelfth more and his beard grew, a seventh more and he married. Five years later came a son, who lived half as long as his father. The father mourned four years more.” How old did he live to be?
* 나이를 x라 하고 x가 든 항끼리 모으면 풀 수 있어요. (답은 84살!) 모르는 수를 x로 쓰는 습관은 한참 뒤인 1637년 프랑스의 데카르트 책에서 퍼졌고, 그보다 조금 앞서 비에트가 문자로 식을 쓰는 법을 닦아 놓았지요. 비에트는 적국의 암호 편지를 풀어낸 암호 해독가이기도 했어요. 문자 다루기의 달인이었던 셈이에요! // Call his age x, collect the terms with x, and you can solve it. (He lived to 84!) Using x for the unknown spread much later, from Descartes’ book of 1637. A little earlier Viète of France had shown how to calculate with letters. He was also a codebreaker who read enemy letters: a true master of symbols!
# −(a − b) = −a + b // −(a − b) = −a + b
> -(a - b) = (-1) × (a - b) :: 괄호 앞의 −는 "−1을 곱한다"를 줄여 쓴 것 // A minus before a bracket is short for “times −1”
> a - b = a + (-b) :: 뺄셈을 덧셈으로 고쳐 두면 실수가 없다 // Turn the subtraction into an addition to stay safe
> (-1) × (a + (-b)) = (-1) × a + (-1) × (-b) :: 분배법칙: −1을 두 항 모두에게 // Distributive law: −1 goes to both terms
> (-1) × a = -a
> (-1) × (-b) = +b :: 음수 × 음수 = 양수 // Negative × negative = positive
> -(a - b) = -a + b :: 모으면 완성 // Put together
> -(10 - 3) = -7,  -10 + 3 = -7 :: 숫자로 확인 // Check with numbers
& 창고 상자에 그어진 표시 // Marks on warehouse crates
* 500년도 더 전 독일의 항구 창고를 상상해 보세요. 상자가 산더미처럼 쌓여 있고, 일꾼이 저울로 하나씩 무게를 재요. 정해진 무게보다 무거우면 "+", 가벼우면 "−"라고 분필로 슥 그어 놓았을지도 몰라요. // Imagine a German warehouse more than 500 years ago. Crates are piled high and a worker weighs each one. Perhaps he chalks “+” if it is over the set weight and “−” if it is under.
* 1489년 요하네스 비트만이라는 사람이 장사하는 이들을 위한 계산책을 냈어요. 그 책에 +와 −가 인쇄되어 있었지요. 처음에는 "더하라, 빼라"가 아니라 이렇게 "남는다, 모자란다"는 표시로 쓰였어요. // In 1489 Johannes Widmann printed an arithmetic book for merchants with + and − in it. At first they did not mean “add” and “subtract” but “too much” and “too little”.
* 그러니 −(a − b)는 "a − b만큼 모자란다"는 뜻이라고 볼 수 있어요. a만큼 모자라는데 b는 도로 채워졌으니, −a에 +b! 부호가 뒤집히는 게 당연해 보이지 않나요? // So −(a − b) can be read as “short by a − b”. Short by a, but b has been given back: −a and +b. Now the flipped sign looks natural, doesn’t it?
# 거리 = 속력 × 시간 // Distance = speed × time
> 1시간에 60 km씩 간다 || 60 km in each hour :: 시속 60 km라는 말의 뜻 // That is what 60 km/h means
> 2시간: 60 + 60 = 120,  3시간: 60 + 60 + 60 = 180 || 2 h: 60 + 60 = 120,  3 h: 60 + 60 + 60 = 180 :: 시간마다 60씩 더한다 // Add 60 for every hour
> 거리 = 60 × 시간 || distance = 60 × time :: 같은 수를 여러 번 더하면 곱셈 // Repeated adding is multiplying
> 거리 = 속력 × 시간 || distance = speed × time :: 60 자리에 어떤 속력이 와도 된다 // Any speed can stand where 60 was
> {거리|시간} = {속력 × 시간|시간} || {distance|time} = {speed × time|time} :: 이번에는 속력을 구하려고 양쪽을 시간으로 나눈다 // To find speed, divide both sides by time
> 속력 = {거리|시간} || speed = {distance|time} :: 오른쪽의 시간이 약분되어 사라진다 // Time cancels on the right
> {거리|속력} = {속력 × 시간|속력} || {distance|speed} = {speed × time|speed} :: 시간을 구하려면 양쪽을 속력으로 나눈다 // To find time, divide both sides by speed
> 시간 = {거리|속력} || time = {distance|speed} :: 식 하나만 알면 나머지는 만들 수 있다 // Know one formula and you can make the others
& 스톱워치가 없던 갈릴레이 // Galileo without a stopwatch
* 400년 전 이탈리아의 갈릴레이는 큰 고민이 있었어요. "공이 얼마나 빨리 굴러가는지 재고 싶은데, 시계가 너무 엉터리야!" 그때는 1초를 잴 수 있는 시계가 없었거든요. // 400 years ago Galileo of Italy had a problem: “I want to measure how fast a ball rolls, but no clock is good enough!” Nothing then could measure a single second.
* 그래서 그는 물을 썼어요. 큰 물통에 가는 관을 달아 놓고, 공이 구르기 시작할 때 물을 받고, 도착하는 순간 멈췄지요. 그리고 받은 물의 무게를 저울로 쟀어요. 물이 2배면 시간도 2배! 기발한 물 스톱워치예요. // So he used water. He let a thin stream run into a cup while the ball rolled and stopped it at the end. Then he weighed the water. Twice the water meant twice the time: a clever water stopwatch!
* 비탈길에서 공을 백 번도 넘게 굴리며, 그는 거리와 시간의 관계를 수로 밝혀냈어요. "자연이라는 책은 수학의 언어로 쓰여 있다"는 것이 그의 생각이었지요. 자동차 계기판의 km/h도 그 책의 한 구절이에요. // Rolling balls down a slope again and again, he found how distance and time are related in numbers. Nature’s book, he thought, is written in the language of mathematics. The km/h on a dashboard is one of its phrases.`;

  W.g1u4 = `
# 이항하면 부호가 바뀌는 까닭 // Why moving a term flips its sign
@ balance
> x - 5 = 3 :: 양쪽의 무게가 같은 저울 // A level scale
> x만 남기고 싶다 || we want x alone :: -5가 귀찮게 붙어 있다 // The -5 is in the way
> x - 5 + 5 = 3 + 5 :: 왼쪽의 -5를 없애려고 5를 더한다. 저울이 기울지 않도록 오른쪽에도! // Add 5 to remove -5, and add it on the right too so the scale stays level
> x + 0 = 3 + 5 :: 왼쪽에서 -5 + 5 = 0 // On the left -5 + 5 = 0
> x = 3 + 5 :: 0은 쓰지 않는다 // Drop the 0
> x - 5 = 3 → x = 3 + 5 :: 처음과 끝만 보면 -5가 넘어가 +5가 된 것 같다 // Look at the first and last lines only: -5 seems to have crossed as +5
> x + a = b → x = b - a :: 더해진 a도 똑같다. 양쪽에서 a를 뺀 것 // The same with + a: subtract a from both sides
> x = 8 :: 확인: 8 - 5 = 3 // Check: 8 - 5 = 3
& 바그다드 "지혜의 집"의 비밀 // The secret of the House of Wisdom
* 1200년 전 바그다드는 세계에서 가장 크고 화려한 도시 가운데 하나였어요. 그곳에는 "지혜의 집"이라 불리는 곳이 있었고, 학자들이 그리스와 인도의 책을 모아 번역하고 연구했지요. 그중 한 사람이 알콰리즈미예요. // 1200 years ago Baghdad was one of the largest and richest cities in the world. In its House of Wisdom scholars gathered, translated and studied books from Greece and India. One of them was al-Khwarizmi.
* 그는 유산을 나누고 땅을 재고 장사하는 사람들을 위해 방정식 책을 썼어요. 제목에 "알자브르"라는 말이 들어 있었는데, "부러진 뼈를 맞추다, 제자리로 되돌리다"라는 뜻이에요. 식에서 빠진(뺀) 것을 반대쪽에 채워 넣는 일, 바로 이항이지요! // He wrote a book on equations for people dividing inheritances, measuring land and trading. Its title contains al-jabr, “restoring”, a word also used for setting broken bones. Putting back what was taken away, on the other side: that is exactly moving a term!
* 유럽 사람들은 이 "알자브르"를 algebra(대수학)라고 불렀고, 그의 이름 알콰리즈미는 algorithm(알고리즘)이 되었어요. 오늘 여러분이 항 하나를 넘길 때마다, 1200년 전 바그다드의 학자가 빙긋 웃고 있을지도 몰라요. // Europeans turned al-jabr into “algebra”, and his name into “algorithm”. Each time you move a term today, a scholar in Baghdad 1200 years ago may be smiling.
# ax = b 이면 x = b ÷ a // If ax = b then x = b ÷ a
> 3x = 12 :: 똑같은 상자 3개의 무게가 12 // Three equal boxes weigh 12
> {3x|3} = {12|3} :: 양쪽을 똑같이 세 몫으로 나누면 한 몫씩도 같다 // Split both sides into three equal shares; one share still balances
> {3x|3} = x :: 상자 3개를 셋으로 나누면 1개 // Three boxes in three shares: one box
> x = 4
> ax = b :: 이제 문자로. a가 0이 아닐 때만! // Now with letters, but only if a is not 0
> {ax|a} = {b|a} :: 양쪽을 a로 나눈다 // Divide both sides by a
> x = {b|a} :: a ÷ a = 1 // a ÷ a = 1
> a = 0 이면? 0 × x = b || if a = 0: 0 × x = b :: 왼쪽은 늘 0. b가 0이면 아무 수나 해, 아니면 해가 없다. 그래서 나누면 안 된다 // The left is always 0. If b is 0 every number works; otherwise none does. So never divide
& 이집트의 "아하!"와 쌍둥이 선 // Egypt’s “aha!” and the twin lines
* 1858년, 스코틀랜드 사람 헨리 린드가 이집트 여행 중에 낡은 파피루스 두루마리를 하나 샀어요. 알고 보니 3500년도 더 된 수학 문제집이었어요! 첫머리에는 "모든 비밀에 들어가는 문" 같은 거창한 말이 적혀 있었지요. // In 1858 Henry Rhind, a Scot travelling in Egypt, bought an old papyrus scroll. It turned out to be a maths book more than 3500 years old! It opens grandly, promising the way into all secrets.
* 그 안에는 이런 문제가 있어요. "아하(어떤 양)에 그 {1|7} 을 더하면 19가 된다. 아하는 얼마인가?" 이집트 사람들은 일단 7이라고 찍었어요. 7 + 1 = 8. 그런데 19가 되어야 하니까 19 ÷ 8 배로 늘리면 끝! 재치 있는 찍기 기술이에요. // Inside is this problem: “Aha (a quantity) and its {1|7} make 19. What is aha?” The Egyptians guessed 7 first. 7 + 1 = 8, but it should be 19, so scale up by 19 ÷ 8. A clever way to guess!
* 그럼 등호 =는 누가 만들었을까요? 1557년 영국의 의사 로버트 레코드예요. "~와 같다"를 계속 쓰기가 지겨워서, 길이가 같은 나란한 선 두 개를 그었대요. "이 두 선보다 더 똑같은 것은 없으니까"라고 이유까지 적어 두었지요. // And who made the equals sign? Robert Recorde, a doctor in Britain, in 1557. Tired of writing “is equal to” over and over, he drew two parallel lines of the same length, because, he explained, no two things can be more equal.`;

  W.g1u5 = `
# 정비례 y = ax // Direct proportion y = ax
@ con:1
> x가 2배 → y도 2배,  x가 3배 → y도 3배 || double x → double y,  triple x → triple y :: 정비례의 뜻에서 출발한다 // Start from the meaning
> x = 1 일 때 y = a 라고 하자 || let y = a when x = 1 :: 1개의 값을 a라고 이름 붙인다 // Name the value for one
> x = 2 → y = 2a,  x = 3 → y = 3a :: 2배, 3배가 되므로 // Doubled and tripled
> x → y = x × a = ax :: x배가 되면 y도 a의 x배 // x times as many gives x times a
> {y|x} = {ax|x} = a :: 어느 점에서나 y ÷ x는 a로 같다 // y ÷ x is a at every point
> x = 0 → y = a × 0 = 0 :: 그래서 그래프는 원점을 지난다 // So the graph passes the origin
> x가 1 늘 때: a(x + 1) - ax || when x grows by 1: a(x + 1) - ax :: 한 칸 옆으로 갈 때 y가 얼마나 변할까? // How much does y change in one step?
> = ax + a - ax = a :: 어디서 출발해도 늘 a만큼. 계단의 높이가 모두 같다 // Always a, wherever you start: equal stairs
> 그래프는 곧은 직선 || the graph is a straight line :: 계단이 고르니 휘어질 수 없다 // Even stairs cannot bend
& 그림자로 피라미드를 잰 사람 // The man who measured a pyramid by its shadow
* 2600년 전 그리스의 탈레스가 이집트를 여행했어요. 하늘을 찌르는 피라미드 앞에서 사람들이 물었대요. "저 높이를 어떻게 재지? 꼭대기에서 줄을 내릴 수도 없고." // 2600 years ago Thales of Greece travelled to Egypt. Before the towering pyramid, people asked: “How could anyone measure that? You cannot drop a rope from the top.”
* 전해지는 이야기에 따르면 탈레스는 모래 위에 막대기 하나를 세웠어요. 그리고 기다렸지요. 막대기의 그림자가 막대기의 키와 똑같아지는 순간, 피라미드의 그림자도 피라미드의 높이와 같아지니까요! // The story goes that Thales stood a stick in the sand and waited. The moment its shadow was exactly as long as the stick, the pyramid’s shadow would equal the pyramid’s height too!
* 같은 시각에는 물건의 높이와 그림자의 길이가 정비례한다는 것을 알아챈 거예요. 그 뒤 기원전 4세기에 에우독소스가 "비례"를 빈틈없는 이론으로 다듬었고, 유클리드가 그것을 "원론"에 담았어요. 막대기 하나에서 시작된 생각이지요. // He had noticed that, at any one moment, height and shadow are proportional. In the 4th century BC Eudoxus made proportion a careful theory, and Euclid put it in his Elements. It all began with a stick.
# 반비례 y = {a|x} // Inverse proportion y = {a|x}
@ inverse
> x가 2배 → y는 {1|2} 배,  x가 3배 → y는 {1|3} 배 || double x → y becomes {1|2},  triple x → y becomes {1|3} :: 반비례의 뜻에서 출발한다 // Start from the meaning
> x = 1 일 때 y = a 라고 하자 || let y = a when x = 1
> x = 2 → y = {a|2},  x = 3 → y = {a|3} :: 절반, 삼분의 일이 된다 // A half, a third
> x → y = {a|x} :: x배가 되면 a를 x로 나눈 값 // x times as much divides a by x
> x × y = x × {a|x} = a :: 양쪽에 x를 곱하면 곱이 늘 a // Multiply by x: the product is always a
> 가로 x, 세로 y인 직사각형의 넓이가 a || a rectangle x by y has area a :: 길쭉해지거나 납작해져도 넓이는 그대로 // Tall or flat, its area stays the same
> x = 10 → {a|10},  x = 1000 → {a|1000} :: x가 커지면 y는 0에 가까워진다. 하지만 0은 아니다 // As x grows y nears 0, but is never 0
> x = 0.1 → 10a,  x = 0.001 → 1000a :: x가 0에 가까워지면 y는 끝없이 커진다 // As x nears 0, y grows without end
> x = 0 은 넣을 수 없다 || x = 0 is not allowed :: 0으로 나눌 수 없으므로 y축과 만나지 않는다 // You cannot divide by 0, so the curve never meets the y-axis
& 공기로 만든 용수철 // A spring made of air
* 360년 전쯤 영국의 로버트 보일은 공기에 푹 빠져 있었어요. "공기는 눈에 안 보이지만 용수철처럼 튕기는 것 같아!" 그는 J 모양으로 굽은 긴 유리관을 만들고, 짧은 쪽 끝을 막아 공기를 가두었어요. // About 360 years ago Robert Boyle in England was fascinated by air. “It is invisible, yet it seems to push back like a spring!” He had a long glass tube bent into a J, closed at the short end to trap some air.
* 그리고 긴 쪽으로 무거운 수은을 조금씩 부었지요. 누르는 힘이 2배가 되자 갇힌 공기는 절반으로 줄었어요. 3배가 되자 삼분의 일! 누르는 힘과 부피를 곱하면 언제나 거의 같은 수가 나왔어요. 1662년 그는 이 결과를 책으로 냈어요. // Into the long side he poured heavy mercury, little by little. Twice the pressure squeezed the air to half; three times, to a third! Pressure times volume always came out nearly the same. In 1662 he published it.
* 이 곡선 자체는 그보다 2000년 앞서 그리스 사람들이 알고 있었어요. 원뿔을 비스듬히 자르면 나타나는 "쌍곡선"이거든요. 원뿔을 자른 모양과 갇힌 공기가 같은 곡선을 그린다니, 신기하지 않나요? 주사기 끝을 막고 눌러 보세요. 보일의 용수철을 직접 느낄 수 있어요! // The curve itself was known to the Greeks 2000 years earlier: it is a hyperbola, which appears when you slice a cone. A sliced cone and trapped air drawing the same curve! Block the end of an empty syringe (no needle) and push: you can feel Boyle’s spring yourself.
# 좌표평면 // The coordinate plane
@ con:0
> 수직선: 수 하나 ↔ 점 하나 || number line: one number ↔ one point :: 직선 위에서는 수 하나면 자리를 말할 수 있다 // On a line a single number names a place
> 평면에서는 수 하나로 부족하다 || on a plane one number is not enough :: "3"이라고만 하면 옆으로 3인 점이 위아래로 끝없이 많다 // “3 across” still leaves endless points up and down
> 세로 수직선을 하나 더 놓는다 || add an upright number line :: 두 수직선이 0에서 직각으로 만나게 한다 // Let them cross at 0 at a right angle
> 옆으로 x, 위로 y → (x, y) || x across, y up → (x, y) :: 이제 수의 짝 하나가 점 하나 // Now one pair of numbers is one point
> 점에서 두 축에 수선을 내리면 → x와 y || drop perpendiculars to the axes → x and y :: 거꾸로 점 하나에서 수의 짝 하나를 읽는다 // Backwards: every point gives one pair
> 점 ↔ 수의 짝 || points ↔ pairs of numbers :: 그림을 수로, 수를 그림으로 바꿀 수 있게 되었다! // Pictures become numbers and numbers become pictures!
& 침대에 누운 데카르트와 파리 // Descartes in bed and the fly
* 프랑스의 데카르트는 어릴 때 몸이 약해서 학교에서도 특별히 늦잠을 허락받았대요. 덕분에 그는 평생 아침에 침대에 누워 생각하는 버릇이 생겼지요. (부럽죠?) // Descartes of France was a sickly child and, they say, was allowed to sleep late at school. All his life he liked to lie in bed in the morning, thinking. (Jealous?)
* 어느 날 그가 천장에 붙은 파리를 보다가 생각했다는 이야기가 있어요. "저 파리의 자리를 어떻게 말하면 정확할까? 아하! 이쪽 벽에서 얼마, 저쪽 벽에서 얼마라고 하면 되겠구나!" 정말 있었던 일인지는 알 수 없지만, 생각만큼은 진짜 천재적이에요. // A tale says that one day he watched a fly on the ceiling. “How could I say exactly where it is? Aha! So far from this wall and so far from that one!” Nobody knows if it really happened, but the idea is genius.
* 1637년 그는 도형을 식으로 푸는 방법을 책으로 냈어요. 같은 때 페르마도 비슷한 생각을 하고 있었고요. 지금 여러분이 하는 게임 속 캐릭터의 위치, 지도 앱의 파란 점, 모두 그 천장의 파리 자손들이랍니다. // In 1637 he published a way to solve geometry with equations. Fermat was having similar ideas at the same time. The characters in your games and the blue dot in your map app are all descendants of that fly.`;

  W.g1u6 = `
# 맞꼭지각은 같다 // Vertical angles are equal
@ vert
> ∠a + ∠b = 180° :: 한 직선 위에 나란히 놓인 두 각은 평각을 채운다 // Two angles side by side on a line fill a straight angle
> ∠c + ∠b = 180° :: 이번에는 다른 직선을 본다. 여기에도 ∠b가 끼어 있다 // Now look along the other line; ∠b is there too
> ∠a = 180° - ∠b :: 첫 식에서 ∠b를 이항한다 // Move ∠b in the first line
> ∠c = 180° - ∠b :: 둘째 식에서도 ∠b를 이항한다 // And in the second
> ∠a = ∠c :: 둘 다 똑같이 180° - ∠b 이므로 서로 같다 // Both equal 180° - ∠b, so they equal each other
> ∠b = ∠d 도 같은 방법으로 || ∠b = ∠d in the same way :: 남은 한 쌍도 ∠a를 가운데 두고 똑같이 한다 // Do the same for the other pair, with ∠a between them
& "당연한 걸 왜 증명해요?" // “Why prove the obvious?”
* 2600년 전까지 사람들은 도형을 "써먹기만" 했어요. 이집트 사람은 밭을 재고, 바빌로니아 사람은 별을 쟀지요. "왜 그런데?"라고 묻는 사람은 별로 없었어요. // Until about 2600 years ago people simply used shapes. Egyptians measured fields, Babylonians measured the stars. Few asked, “But why?”
* 그때 탈레스라는 이상한 사람이 나타났어요. 가위처럼 엇갈린 두 직선의 마주 보는 각이 같다는 건 누구나 눈으로 알 수 있잖아요? 그런데 탈레스는 "눈으로 보기에 그렇다"가 아니라 "그럴 수밖에 없는 까닭"을 찾으려 했다고 해요. // Then came an odd man named Thales. Anyone can see that the opposite angles of crossed lines look equal. But Thales, we are told, wanted not “it looks so” but “it cannot be otherwise”.
* 돈 버는 재주도 있었대요. 이듬해 올리브가 풍년일 거라 짐작하고, 겨울에 기름 짜는 기계를 싸게 몽땅 빌려 두었다가 큰돈을 벌었다는 이야기가 전해져요. "학자도 마음만 먹으면 부자가 될 수 있어. 관심이 없을 뿐이지!" 하고 보여 준 셈이에요. // He could make money too. Expecting a great olive harvest, he cheaply rented all the olive presses in winter, and made a fortune, the story says. He had shown that scholars could be rich if they cared to!
# 평행하면 엇각이 같다 // Parallel lines give equal alternate angles
@ con:1
> l ∥ m :: 두 직선이 나란하다 // The two lines are parallel
> l을 방향을 바꾸지 않고 밀면 m에 겹친다 || slide l without turning and it lands on m :: 나란하다는 것은 방향이 같다는 뜻이다 // Parallel means the same direction
> 가로지르는 직선과의 교차점도 함께 미끄러진다 || its crossing with the third line slides along :: 가로지르는 직선을 따라서 민다 // Slide it along the crossing line
> 동위각 ∠a = ∠b || corresponding ∠a = ∠b :: 미는 동안 각이 변하지 않으므로 겹친다 (이 사실은 기본 약속으로 받아들인다) // The angle does not change while sliding (we accept this as a basic fact)
> ∠a = ∠c :: ∠c는 ∠a의 맞꼭지각 // ∠c is vertical to ∠a
> ∠b = ∠a = ∠c :: 둘 다 ∠a와 같다 // Both equal ∠a
> ∠b = ∠c :: ∠b와 ∠c가 바로 엇각! // And ∠b and ∠c are alternate angles!
> ∠b + (∠c의 옆각) = 180° || ∠b + (neighbour of ∠c) = 180° :: ∠c와 그 옆각은 평각이므로, 같은 쪽 안의 두 각은 합이 180° // ∠c and its neighbour make 180°, so same-side interior angles add to 180°
& 아들아, 평행선만은 건드리지 마라 // Son, stay away from parallel lines
* 유클리드는 몇 가지 약속에서 모든 도형의 성질을 끌어냈어요. 그런데 다섯 번째 약속, 평행선에 관한 것만 유난히 길고 복잡했어요. "이건 약속이 아니라 증명할 수 있는 거 아냐?" 그 뒤 2000년 동안 수많은 수학자가 도전했다가 모두 실패했어요. // Euclid drew all of geometry from a few promises. But the fifth, about parallels, was oddly long. “Surely this can be proved?” For 2000 years mathematicians tried, and all failed.
* 헝가리의 수학자 볼리아이도 평생 매달리다 지쳤어요. 아들 야노시마저 이 문제에 빠지자 그는 편지를 썼어요. "제발 평행선만은 그만두어라. 네 건강과 평화와 행복을 모두 빼앗아 갈 것이다!" // The Hungarian mathematician Bolyai wore himself out on it. When his son János took it up, he wrote begging him to give up the parallels, for they would rob him of health, peace and happiness!
* 아들은 듣지 않았어요. 그리고 1823년 답장을 보냈지요. "저는 무(無)에서 새로운 우주를 만들어 냈습니다!" 평행선의 약속을 바꾸면 휘어진 세계의 새 기하학이 태어난다는 것을 알아낸 거예요. 러시아의 로바쳅스키도 같은 발견을 했고요. 훗날 아인슈타인은 이런 휘어진 기하학으로 우주를 설명했답니다. // The son did not listen. In 1823 he wrote back that out of nothing he had created a new universe! Change the promise about parallels and a new geometry of curved worlds is born. Lobachevsky in Russia found it too. Later Einstein used curved geometry to explain the universe.
# 각을 360°로 나눈 까닭 // Why a turn is 360°
> 한 바퀴를 몇 조각으로 나눌까? || how many parts for one full turn? :: 사실 몇으로 나누든 상관없다. 편한 수를 고르면 된다 // Any number would do, so choose a handy one
> 100조각이라면: 100 ÷ 3 = 33.33… || with 100: 100 ÷ 3 = 33.33… :: 똑같이 셋으로 나누기도 어렵다 // You cannot even split it neatly in three
> 360조각이라면: 360 ÷ 2 = 180,  ÷ 3 = 120,  ÷ 4 = 90 || with 360: ÷ 2 = 180,  ÷ 3 = 120,  ÷ 4 = 90 :: 척척 나누어떨어진다 // It divides beautifully
> 360 = 2^3 × 3^2 × 5 :: 소인수분해를 해 보면 // Factorize it
> (3 + 1) × (2 + 1) × (1 + 1) = 24 :: 약수가 무려 24개! 100은 9개뿐이다 // 24 factors! 100 has only 9
> 360 ÷ 2 = 180° :: 반 바퀴는 평각 // Half a turn is a straight angle
> 360 ÷ 4 = 90° :: 반의반 바퀴는 직각 // A quarter turn is a right angle
& 하늘을 올려다본 바빌로니아 사람들 // The Babylonians who watched the sky
* 전깃불이 없던 옛날, 밤하늘은 세상에서 가장 멋진 텔레비전이었어요. 바빌로니아 사람들은 매일 밤 별을 기록했지요. 같은 시각에 보이는 별자리는 날마다 아주 조금씩 움직이다가, 1년이 지나면 제자리로 돌아왔어요. // Before electric light, the night sky was the best television in the world. The Babylonians kept records every night. The stars seen at the same hour shifted a tiny bit each day and came back after a year.
* 1년은 약 365일. 그리고 바빌로니아 사람들은 60을 한 묶음으로 세기를 좋아했어요. 60 × 6 = 360이니 1년과도 비슷하고 나누기도 좋은 완벽한 수였지요. 정확히 누가 언제 정했는지는 기록이 없지만, 학자들은 이 두 가지가 360의 뿌리라고 짐작해요. // A year is about 365 days, and Babylonians liked counting in sixties. 60 × 6 = 360 is close to a year and divides perfectly. No record says who decided it, but scholars think these are the roots of 360.
* 이 습관은 지금도 여러분 손목에 살아 있어요. 1시간은 60분, 1분은 60초! 시계를 볼 때마다 우리는 4000년 전 바빌로니아 사람들처럼 세고 있는 거예요. // The habit still lives on your wrist: 60 minutes, 60 seconds! Each time you check a clock you count like a Babylonian from thousands of years ago.`;

  W.g1u7 = `
# 삼각형의 변: ∣a − b∣ < x < a + b // Triangle sides: ∣a − b∣ < x < a + b
@ con:2
> A에서 B로 가는 가장 짧은 길 = 선분 AB || the shortest way from A to B = segment AB :: 곧장 가는 것이 가장 빠르다 // Going straight is quickest
> A → C → B 는 돌아가는 길 || A → C → B is a detour :: C를 들르면 더 길어진다 // Visiting C makes it longer
> x < a + b :: 곧은 길 x가, 돌아가는 길 a + b보다 짧다 // The straight side x is shorter than the detour a + b
> a < x + b :: 이번에는 a를 곧은 길로 보고 똑같이 말한다 // Now treat a as the straight side
> a - b < x :: b를 이항한다 // Move b across
> b < x + a :: 마지막으로 b를 곧은 길로 본다 // Finally treat b as the straight side
> b - a < x :: a를 이항한다 // Move a across
> ∣a - b∣ < x :: a - b와 b - a 중 양수인 쪽이 바로 ∣a - b∣. 음수인 쪽은 저절로 성립한다 // Whichever of a - b and b - a is positive is ∣a - b∣; the other is automatic
> ∣a - b∣ < x < a + b :: 아래쪽과 위쪽을 이어 붙인다 // Join the lower and upper limits
& 배고픈 당나귀도 아는 정리 // The theorem even a hungry donkey knows
* 유클리드가 "삼각형의 두 변을 더하면 나머지 한 변보다 길다"를 정성껏 증명하자, 에피쿠로스 학파 사람들이 깔깔 웃었대요. "그건 당나귀도 알아! 배고픈 당나귀를 삼각형 한 꼭짓점에 세우고 다른 꼭짓점에 건초를 놓아 봐. 두 변을 돌아가지 않고 곧장 가잖아!" // When Euclid carefully proved that two sides of a triangle together are longer than the third, the Epicureans laughed. “Even a donkey knows that! Put a hungry donkey at one corner and hay at another. It walks straight there, not round the other two sides!”
* 그러자 유클리드를 편드는 사람들이 이렇게 받아쳤어요. "당나귀는 그렇다는 것을 알 뿐, 왜 그런지는 모르지." 아는 것과 까닭을 말할 수 있는 것은 다르다는 거예요. // Euclid’s defenders answered: the donkey knows that it is so, but not why. Knowing something and being able to give the reason are different.
* 그러니까 이 페이지를 끝까지 읽은 여러분은 이제 당나귀를 이긴 거예요. 축하해요! 🐴 // So if you have read this page to the end, you have beaten the donkey. Congratulations! 🐴
# 합동 조건 SSS, SAS, ASA // Congruence: SSS, SAS, ASA
@ con:1
> SSS: 밑변 BC를 긋는다 || SSS: draw the base BC :: 세 변의 길이만 알고 있다고 하자 // Suppose only the three sides are known
> B에서 반지름 AB인 원, C에서 반지름 AC인 원 || circle from B with radius AB, from C with radius AC :: A는 두 원 위에 모두 있어야 한다 // A must lie on both circles
> 두 원은 밑변의 위와 아래, 두 점에서 만난다 || they meet above and below the base :: 아래쪽은 위쪽을 뒤집은 것이라 같은 모양이다 // The lower one is the mirror image: the same triangle
> 삼각형은 하나 → SSS || only one triangle → SSS
> SAS: ∠B를 그리고 두 변에서 길이만큼 자른다 || SAS: draw ∠B and mark both lengths :: 두 변의 끝점 A와 C가 딱 정해진다 // The ends A and C are fixed
> A와 C를 잇는 선분은 하나 → SAS || only one segment joins A and C → SAS :: 두 점을 잇는 직선은 하나뿐이다 // Two points fix one line
> ASA: BC를 긋고 양 끝에서 각을 그린다 || ASA: draw BC and an angle at each end :: 반직선 두 개가 생긴다 // This gives two rays
> 두 반직선은 한 점에서만 만난다 → ASA || the rays meet at one point → ASA :: 서로 다른 두 직선은 두 번 만날 수 없다 // Two different lines cannot meet twice
> AAA: 밑변을 2배로 해도 각은 그대로 || AAA: double the base and the angles stay :: 크기가 정해지지 않으므로 합동 조건이 아니다 // The size is not fixed, so it is not a test
& 바다 위의 배까지 몇 걸음? // How many steps to the ship?
* 바닷가 언덕에 선 탈레스에게 사람들이 물었어요. "저 배가 얼마나 멀리 있지? 헤엄쳐서 줄자를 댈 수도 없고!" 배가 적의 배라면 거리를 아는 게 정말 중요했겠지요. // People asked Thales on the shore: “How far away is that ship? We cannot swim out with a tape measure!” If it was an enemy ship, it mattered a lot.
* 전해지는 방법은 이래요. 해안의 두 곳에서 배를 바라보는 각을 재고, 육지 쪽에 똑같은 각으로 삼각형을 하나 더 만들어요. 한 변(두 곳 사이의 거리)과 양 끝 각이 같으니 두 삼각형은 합동! 이제 육지에 있는 쌍둥이 삼각형을 발로 걸어서 재면 끝이에요. // One version goes like this: measure the angles to the ship from two places on the shore, then copy the triangle onto the land. One side and both end angles match, so the triangles are congruent! Now just pace out the twin on dry land.
* 바다에 나가지 않고 바다 위의 거리를 재다니, 마술 같지요? 합동은 "갈 수 없는 곳을 재는 자"였던 거예요. 오늘날 지도를 만드는 측량사들도 거의 같은 생각을 써요. // Measuring across the sea without getting wet: like magic! Congruence was a ruler for places you cannot reach. Surveyors who make maps still use much the same idea.`;

  W.g1u8 = `
# 삼각형의 세 각의 합 180° // Angles of a triangle add to 180°
@ tri180
> 꼭짓점 A를 지나고 밑변 BC와 평행한 선을 긋는다 || draw a line through A parallel to BC :: 그림에 없던 선 하나를 더하는 것이 열쇠! 이런 선을 보조선이라 한다 // The key is one extra line, called a helper line
> A에 각이 세 개 나란히 놓인다 || three angles now sit side by side at A :: 왼쪽, 가운데(∠A), 오른쪽 // Left, middle (∠A) and right
> 왼쪽 각 = ∠B || left angle = ∠B :: 변 AB가 두 평행선을 가로지르므로 엇각 // AB crosses the parallels: alternate angles
> 오른쪽 각 = ∠C || right angle = ∠C :: 변 AC가 두 평행선을 가로지르므로 엇각 // AC crosses the parallels: alternate angles
> (왼쪽) + ∠A + (오른쪽) = 180° || (left) + ∠A + (right) = 180° :: 세 각이 새로 그은 직선 위에 빈틈없이 놓였다 // The three fill the new straight line
> ∠B + ∠A + ∠C = 180° :: 왼쪽과 오른쪽을 ∠B, ∠C로 바꾼다 // Replace left and right by ∠B and ∠C
> 어떤 삼각형이든 똑같다 || the same for every triangle :: 각의 크기를 하나도 쓰지 않았기 때문이다 // We never used the size of any angle
& 수학 금지령을 어긴 소년 // The boy who broke the maths ban
* 400년 전 프랑스에 블레즈 파스칼이라는 소년이 있었어요. 아버지는 아들이 너무 약해서 걱정이었지요. 그래서 "열다섯 살까지는 수학 금지!"라고 하고 수학책을 모두 치워 버렸어요. // 400 years ago in France lived a boy named Blaise Pascal. His father worried about his poor health, banned mathematics until he was fifteen, and put away all the books.
* 하지만 하지 말라고 하면 더 궁금하잖아요? 열두 살 파스칼은 쉬는 시간마다 방바닥에 숯으로 도형을 그렸어요. 이름을 모르니 원은 "동그라미", 선은 "막대기"라고 불렀지요. // But a ban only makes you curious, right? In his playtime twelve-year-old Pascal drew shapes on the floor with charcoal. Not knowing the real names, he called circles “rounds” and lines “bars”.
* 누나가 쓴 전기에 따르면, 어느 날 아버지가 몰래 들여다보니 아들은 혼자 힘으로 삼각형의 세 각의 합에 관한 유클리드의 정리를 알아내고 있었어요! 아버지는 눈물을 글썽이며 금지령을 풀고 "원론"을 선물했대요. 파스칼은 훗날 계산기를 발명하고 확률을 연구한 대수학자가 되었답니다. // According to his sister’s biography, his father looked in one day and found him working out, all alone, Euclid’s theorem on the angles of a triangle! Moved to tears, he lifted the ban and gave him the Elements. Pascal went on to invent a calculating machine and help found probability.
# 내각의 합 180° × (n − 2) // Interior angles 180° × (n − 2)
@ con:0
> 사각형: 대각선 1개 → 삼각형 2개 || quadrilateral: 1 diagonal → 2 triangles :: 작은 것부터 해 본다 // Begin small
> 오각형: 한 꼭짓점에서 대각선 2개 → 삼각형 3개 || pentagon: 2 diagonals from one corner → 3 triangles :: 삼각형이 하나 늘었다 // One more triangle
> n각형: 한 꼭짓점에서 대각선 n - 3개 || n-gon: n - 3 diagonals from one corner :: 자기 자신과 양옆 두 점으로는 못 긋는다 // Not to itself or its two neighbours
> 삼각형의 수 = (n - 3) + 1 = n - 2 || triangles = (n - 3) + 1 = n - 2 :: 선을 한 번 그을 때마다 조각이 하나씩 늘고, 처음 조각이 1개 // Each cut adds one piece to the first piece
> 내각의 합 = 180° × (n - 2) || interior sum = 180° × (n - 2) :: 다각형의 각을 모으면 삼각형들의 각을 모두 모은 것과 같다 // The polygon’s angles are exactly all the triangles’ angles
> 꼭짓점마다 내각 + 외각 = 180° || at each corner interior + exterior = 180° :: 이제 외각의 합. 한 직선 위의 두 각이다 // Now the exterior angles: two angles on a line
> n개를 모두 더하면 180° × n || all n corners: 180° × n
> 외각의 합 = 180° × n - 180° × (n - 2) || exterior sum = 180° × n - 180° × (n - 2) :: 전체에서 내각의 합을 뺀다 // Subtract the interior sum
> = 180° × n - 180° × n + 360° :: 괄호를 푼다. −180° × (−2) = +360° // Open the bracket: −180° × (−2) = +360°
> = 360° :: n이 사라졌다! 변이 몇 개든 늘 360° // n has vanished! Always 360°
> 정n각형의 한 외각 = {360°|n} || regular exterior angle = {360°|n} :: n개가 모두 같으므로 똑같이 나눈다 // All n are equal, so share
& 거북이가 가르쳐 준 기하학 // Geometry taught by a turtle
* 1960년대 말 미국의 시모어 패퍼트와 동료들은 아이들을 위한 컴퓨터 언어 "로고"를 만들었어요. 주인공은 거북이! "앞으로 100, 오른쪽으로 90" 하고 말하면 거북이가 바닥을 기어가며 선을 그렸지요. // In the late 1960s Seymour Papert and colleagues in America made Logo, a computer language for children. Its star was a turtle! Say “forward 100, right 90” and the turtle crawled along drawing a line.
* 아이들은 스스로 거북이가 되어 교실을 걸어 다녔어요. 정사각형을 그리려면 90°씩 네 번 돌아야 해요. 그럼 정삼각형은? 많은 아이가 "60°!"라고 했다가 거북이가 엉뚱한 데로 가서 깜짝 놀랐대요. 거북이가 도는 각은 내각 60°가 아니라 외각 120°거든요. // Children became turtles themselves and walked round the classroom. A square needs four turns of 90°. A triangle? Many said “60°!” and were surprised when the turtle wandered off. The turtle turns by the exterior angle, 120°, not the interior 60°.
* 어떤 모양이든 한 바퀴 돌아 처음 자리, 처음 방향으로 돌아오면 거북이는 모두 360° 돈 거예요. 공식을 외우지 않아도 걸어 보면 알 수 있지요. 여러분도 거실에서 거북이가 되어 보세요! // Whatever the shape, a turtle back at its starting place and direction has turned 360° in all. You do not need the formula; just walk it. Try being a turtle in your living room!
# 대각선의 개수 {n(n − 3)|2} // Diagonals {n(n − 3)|2}
@ diag
> 꼭짓점 하나를 고른다 (n = 6) || pick one corner (n = 6) :: 육각형으로 해 보자 // Try a hexagon
> 갈 수 없는 곳: 자기 자신 1, 양옆 2 || cannot go to: itself 1, neighbours 2 :: 양옆으로 이으면 대각선이 아니라 변이다 // Joining neighbours gives a side, not a diagonal
> 6 - 3 = 3 :: 한 꼭짓점에서 대각선 3개 // Three diagonals from one corner
> 6 × 3 = 18 :: 꼭짓점 여섯 개에서 모두 세면 // Count from all six corners
> A에서 센 AC = C에서 센 CA || AC counted at A = CA counted at C :: 대각선마다 끝이 둘이라 두 번 세었다 // Each has two ends, so it was counted twice
> 18 ÷ 2 = 9 :: 반으로 나눈다 // Halve it
> n - 3 → n(n - 3) → {n(n - 3)|2} :: 6을 n으로 바꾸어 똑같이 // The same with n in place of 6
> n = 3: {3 × 0|2} = 0 :: 삼각형에는 대각선이 없다. 공식이 맞는다! // A triangle has none. The formula agrees!
& 대법관들의 악수 // The judges’ handshakes
* 미국 대법원에는 백 년도 더 된 전통이 있어요. 아홉 명의 대법관은 재판을 시작하기 전이나 회의를 하기 전에, 서로 빠짐없이 악수를 해요. 의견이 달라 다투더라도 "우리는 한 팀"이라는 뜻이지요. // The United States Supreme Court has a tradition more than a century old. Before going to the bench or into conference, the nine justices each shake hands with every other. They may disagree, but they are one team.
* 그럼 악수는 모두 몇 번일까요? 한 사람이 8명과 악수하니 9 × 8 = 72. 하지만 나와 너의 악수는 한 번이니까 반으로 나눠 36번! // How many handshakes is that? Each shakes with 8, so 9 × 8 = 72. But mine with you is the same as yours with me, so halve it: 36!
* 아홉 명이 둥글게 서 있다고 하면, 옆 사람과의 악수 9번은 구각형의 "변", 나머지 27번은 구각형의 "대각선"이에요. {9 × 6|2} = 27. 대각선 공식은 사실 악수 공식이었던 거예요! // If the nine stand in a circle, the 9 handshakes with neighbours are the sides of a nonagon and the other 27 are its diagonals: {9 × 6|2} = 27. The diagonal formula was a handshake formula all along!
# 원의 둘레 2πr // Circumference 2πr
> 접시, 바퀴, 동전의 둘레를 실로 잰다 || measure plates, wheels and coins with string :: 직접 해 보자 // Try it yourself
> 둘레 ÷ 지름 = 3.14… || circumference ÷ diameter = 3.14… :: 큰 원이든 작은 원이든 늘 똑같은 값이 나온다! // Big or small, the same number comes out!
> 원을 2배로 확대하면 지름도 2배, 둘레도 2배 || enlarge a circle 2 times: diameter ×2, circumference ×2 :: 모든 원은 서로를 확대한 모양이라 비가 변하지 않는다 // Every circle is an enlargement of every other, so the ratio cannot change
> π = {둘레|지름} || π = {circumference|diameter} :: 이 변하지 않는 값에 이름을 붙였다 // Give the constant a name
> π × 지름 = 둘레 || π × diameter = circumference :: 양쪽에 지름을 곱한다 // Multiply both sides by the diameter
> 지름 = 2r || diameter = 2r :: 지름은 반지름의 2배 // The diameter is twice the radius
> 둘레 = π × 2r = 2πr || circumference = π × 2r = 2πr :: 수를 앞으로 옮겨 정리한다 // Put the number in front
& π에 인생을 바친 사람들 // People who gave their lives to π
* 2200년 전 아르키메데스는 원을 재는 기발한 방법을 생각했어요. 원 안에 정육각형을 그리고, 바깥에도 하나 그려요. 원은 그 사이에 갇히지요! 변의 수를 12, 24, 48, 96개로 늘려 가며 원을 점점 조여서, π가 {223|71} 과 {22|7} 사이라는 것을 알아냈어요. 계산기도, 소수점도 없던 때에요! // 2200 years ago Archimedes had a clever idea. Draw a hexagon inside the circle and another outside: the circle is trapped! He doubled the sides to 12, 24, 48 and 96, squeezing tighter, and showed that π lies between {223|71} and {22|7}, with no calculator and no decimals!
* 독일 출신의 루돌프 판 쾰런은 같은 방법으로 평생 계산해서 1600년쯤 π를 소수점 아래 35자리까지 구했어요. 그는 너무 자랑스러워서 그 숫자를 묘비에 새기게 했답니다. // Ludolph van Ceulen spent much of his life on the same method and by about 1600 had π to 35 decimal places. He was so proud that the digits were carved on his tombstone.
* π라는 기호는 1706년 영국의 존스가 처음 이 뜻으로 썼고, 오일러가 쓰면서 온 세계로 퍼졌어요. 둘레를 뜻하는 그리스 말의 첫 글자예요. 매년 3월 14일은 파이의 날! 이날은 원 모양 파이를 먹어도 수학 공부랍니다. // The sign π was first used this way by Jones in Britain in 1706 and spread when Euler took it up. It is the first letter of the Greek word for the rim. March 14 is Pi Day: eating a round pie counts as maths homework!
# 원의 넓이 πr² // Area of a circle πr²
@ slices
> 원을 똑같은 부채꼴 8조각으로 자른다 || cut the circle into 8 equal slices :: 피자처럼 // Like a pizza
> 위아래로 번갈아 끼운다 || lay them point up, point down :: 울퉁불퉁한 평행사변형 모양이 된다 // You get a bumpy parallelogram
> 16조각, 32조각, 64조각, … || 16, 32, 64, … slices :: 얇게 자를수록 위아래가 곧아지고 옆면이 똑바로 선다 // Thinner slices make the edges straighter and the sides upright
> 끝없이 얇게 → 직사각형 || endlessly thin → a rectangle :: 조각을 옮겼을 뿐이므로 넓이는 원과 같다 // We only moved pieces, so the area is still the circle’s
> 위쪽 변 + 아래쪽 변 = 2πr || top edge + bottom edge = 2πr :: 둥근 테두리가 위와 아래에 반씩 나뉘어 있다 // The rim is shared between top and bottom
> 가로 = 2πr ÷ 2 = πr || width = 2πr ÷ 2 = πr :: 한쪽에는 둘레의 절반 // Half the rim on each
> 세로 = r || height = r :: 조각의 곧은 변이 반지름이었다 // The straight edge of a slice is the radius
> S = πr × r = πr^2 :: 직사각형의 넓이 = 가로 × 세로 // Width × height
& "내 원을 밟지 마시오!" // “Do not disturb my circles!”
* 기원전 212년, 시칠리아의 도시 시라쿠사가 로마 군대에게 함락되었어요. 이 도시를 2년이나 지켜 낸 것은 아르키메데스가 만든 기중기와 투석기였지요. 로마 장군은 "그 천재만은 살려 두어라" 하고 명령했다고 해요. // In 212 BC the city of Syracuse in Sicily fell to the Romans. For two years it had been defended by cranes and catapults designed by Archimedes. The Roman general is said to have ordered: “Spare that genius.”
* 그때 일흔이 넘은 아르키메데스는 바닥에 원을 그려 놓고 생각에 푹 빠져 있었어요. 한 병사가 들이닥치자 그가 말했대요. "내 원을 밟지 마시오!" 화가 난 병사가 그만 칼을 휘둘렀다고 전해져요. // Archimedes, over seventy, was lost in thought over circles drawn in the dust. When a soldier burst in, he said, according to legend, “Do not disturb my circles!” The angry soldier struck him down.
* 그 원으로 그가 이미 증명해 놓은 것이 바로 이 공식이에요. "원의 넓이는, 밑변이 원의 둘레이고 높이가 반지름인 직각삼각형과 같다." {1|2} × 2πr × r = πr^2. 목숨보다 원을 사랑한 사람의 선물이지요. // This is the very formula he had proved: a circle has the same area as a right triangle whose base is the circumference and whose height is the radius. {1|2} × 2πr × r = πr^2. A gift from a man who loved circles more than life.
# 부채꼴의 호와 넓이 // Arc and area of a sector
@ con:1
> 원을 1°짜리 360조각으로 자른다 || cut the circle into 360 slices of 1° :: 한 조각은 원의 {1|360} // One slice is {1|360} of the circle
> 1° 조각의 호 = 2πr × {1|360} || arc of a 1° slice = 2πr × {1|360} :: 둘레를 360으로 나눈다 // Divide the rim by 360
> x° 이면 x조각 → l = 2πr × {x|360} || x° has x slices → l = 2πr × {x|360} :: 한 조각의 x배 // x times one slice
> S = πr^2 × {x|360} :: 넓이도 똑같이 x조각 // The same for the area
> πr^2 = {1|2} × r × 2πr :: 이제 l을 써서 바꿔 본다. r × 2πr 의 절반이 πr² // Now bring in l: half of r × 2πr is πr²
> S = {1|2} × r × 2πr × {x|360} :: πr² 자리에 넣는다 // Put it in for πr²
> S = {1|2} × r × (2πr × {x|360}) :: 뒤의 셋을 괄호로 묶는다 // Bracket the last part
> S = {1|2}rl :: 괄호 안이 바로 l이었다! // The bracket is exactly l!
& 우물 하나로 지구를 잰 도서관장 // The librarian who measured the Earth with a well
* 2200년 전 알렉산드리아 도서관의 관장 에라토스테네스는 이상한 이야기를 들었어요. "남쪽 도시 시에네에서는 하짓날 정오에 햇빛이 깊은 우물 바닥까지 똑바로 비친대요. 그림자가 없어진대요!" // 2200 years ago Eratosthenes, head of the Library of Alexandria, heard something odd: “In Syene, down south, at noon on the summer solstice the sun shines straight to the bottom of a deep well. Shadows vanish!”
* 그런데 같은 시각 알렉산드리아에서는 막대기에 그림자가 생겼어요. 그 각도는 7.2°. "그렇다면 두 도시를 지구 중심에서 보면 중심각이 7.2°인 부채꼴이구나! {7.2|360} = {1|50}. 두 도시 사이의 거리를 50배 하면 지구의 둘레다!" // But at that moment in Alexandria a stick did cast a shadow, at an angle of 7.2°. “Then, seen from the centre of the Earth, the two cities make a sector of 7.2°! {7.2|360} = {1|50}. So 50 times the distance between them is the distance round the Earth!”
* 두 도시 사이는 약 5000스타디온, 그래서 지구 둘레는 25만 스타디온. 옛 단위의 길이가 확실하지 않지만, 흔히 쓰는 값으로 바꾸면 진짜 값 4만 km와 꽤 가까워요. 우물과 막대기와 부채꼴만으로 지구를 잰 거예요! // The cities were about 5000 stadia apart, so the Earth is 250,000 stadia round. We are not sure how long his stadion was, but common guesses come fairly close to the true 40,000 km. A well, a stick and a sector measured the Earth!`;

  W.g1u9 = `
# 뿔의 부피 {1|3}Sh // Volume of a pyramid or cone {1|3}Sh
@ cube3
> 한 모서리가 a인 정육면체를 준비한다 || take a cube with edge a :: 부피는 a × a × a = a³ // Its volume is a × a × a = a³
> 한 꼭짓점 P를 고른다 || pick one corner P :: P와 닿지 않는 면이 정확히 3개 있다 // Exactly 3 faces do not touch P
> P에서 그 세 면으로 각각 뿔을 만든다 || make a pyramid from P to each of them :: 세 뿔이 빈틈도 겹침도 없이 정육면체를 채운다 // The three fill the cube with no gaps or overlaps
> 세 뿔은 모두 합동 || the three pyramids are congruent :: 밑면이 똑같은 정사각형이고, 정육면체를 돌리면 서로 겹친다 // Equal square bases, and turning the cube swaps them
> 뿔 하나 = {1|3} × a^3 || one pyramid = {1|3} × a^3 :: 똑같은 셋으로 나누었으므로 // One of three equal parts
> = {1|3} × a^2 × a = {1|3} × (밑넓이) × (높이) || = {1|3} × a^2 × a = {1|3} × base × height :: 밑넓이는 a², 높이는 a // The base is a², the height a
> 다른 뿔은? 얇게 썰어 비교한다 || other pyramids? compare thin slices :: 밑넓이와 높이가 같은 두 뿔은 어느 높이에서 썰어도 단면의 넓이가 같다 // With equal base and height, slices at each height have equal areas
> 단면이 늘 같으면 부피도 같다 || equal slices everywhere → equal volumes :: 동전 더미를 비스듬히 밀어도 부피는 그대로인 것처럼 // Like pushing a pile of coins sideways
> V = {1|3}Sh :: 그래서 모든 각뿔과 원뿔에 통한다 // So it holds for every pyramid and cone
& 기도서 속에 숨어 있던 천재의 편지 // A genius’s letter hidden in a prayer book
* 1906년 덴마크의 학자 하이베르가 이스탄불에서 낡은 기도서를 들여다보다가 숨이 멎을 뻔했어요. 기도문 아래에 희미하게, 지워진 다른 글씨가 보였거든요. 그건 사라진 줄 알았던 아르키메데스의 글이었어요! // In 1906 the Danish scholar Heiberg was studying an old prayer book in Istanbul when he almost stopped breathing. Under the prayers were faint traces of erased writing: a lost work of Archimedes!
* 옛날에는 양피지가 너무 비싸서, 700여 년 전 누군가가 수학책의 글씨를 긁어내고 그 위에 기도문을 쓴 거예요. 하마터면 영영 사라질 뻔했지요. // Parchment was so expensive that, some 700 years earlier, someone had scraped off the mathematics and written prayers on top. It was nearly lost forever.
* 그 글에서 아르키메데스는 이렇게 고백해요. 뿔이 기둥의 {1|3} 이라는 것을 증명한 사람은 에우독소스지만, 증명 없이 먼저 말한 데모크리토스에게도 큰 공을 돌려야 한다고요. 원자를 처음 상상한 바로 그 데모크리토스예요. 아마 그는 입체를 원자처럼 얇게 썰어 생각했겠지요? // In it Archimedes says that Eudoxus proved a cone is {1|3} of its cylinder, but much credit belongs to Democritus, who stated it first without proof. That is the same Democritus who imagined atoms. Perhaps he thought of solids as sliced as thin as atoms.
# 구의 부피 {4|3}πr³ // Volume of a sphere {4|3}πr³
@ sphere
> 반지름 r인 반구와, 반지름 r · 높이 r인 원기둥을 나란히 놓는다 || put a half ball of radius r beside a cylinder of radius r and height r :: 원기둥에서는 꼭짓점이 아래로 가게 원뿔을 파낸다 // From the cylinder scoop out a cone with its tip at the bottom
> 둘을 바닥에서 높이 h인 곳에서 자른다 || cut both at height h :: 단면의 넓이를 비교하려고 // To compare the slices
> 반구의 단면: 반지름을 s라 하면 s^2 + h^2 = r^2 || half ball: if its slice has radius s, then s^2 + h^2 = r^2 :: 중심, 단면의 중심, 단면의 가장자리가 직각삼각형을 이룬다 (중2에서 배우는 피타고라스 정리) // Centre, slice centre and slice edge make a right triangle (Pythagoras, coming in Grade 8)
> s^2 = r^2 - h^2 → 넓이 π(r^2 - h^2) || s^2 = r^2 - h^2 → area π(r^2 - h^2) :: h^2 을 이항하고 π를 곱한다 // Move h^2 and multiply by π
> 파낸 원뿔의 단면: 반지름 h || the scooped cone: radius h :: 원뿔은 높이도 r, 반지름도 r이라 높이 h에서 반지름도 h // The cone is r tall and r wide, so at height h its radius is h
> 남은 고리의 넓이 = πr^2 - πh^2 || ring left over = πr^2 - πh^2 :: 원기둥의 원에서 원뿔의 원을 뺀다 // Cylinder circle minus cone circle
> π(r^2 - h^2) = πr^2 - πh^2 :: 분배법칙! 어느 높이에서 잘라도 두 단면이 똑같다 // The distributive law! The slices match at every height
> 반구의 부피 = 원기둥 - 원뿔 || half ball = cylinder - cone :: 단면이 늘 같으면 부피도 같다 // Equal slices, equal volumes
> = πr^2 × r - {1|3}πr^2 × r :: 둘 다 높이가 r // Both have height r
> = πr^3 - {1|3}πr^3 = {2|3}πr^3
> 구 = 2 × {2|3}πr^3 = {4|3}πr^3 || sphere = 2 × {2|3}πr^3 = {4|3}πr^3 :: 반구 두 개를 붙인다 // Two half balls
& 가시덤불 속의 묘비 // The tomb in the brambles
* 아르키메데스는 수많은 것을 발명했지만, 가장 자랑스러워한 건 기계가 아니었어요. "구는 자신이 꼭 맞게 들어가는 원기둥의 정확히 {2|3} 이다!" 그는 이 발견이 너무 좋아서, 묘비에 구와 원기둥을 새겨 달라고 했대요. // Archimedes invented many things, but what made him proudest was no machine: “A sphere is exactly {2|3} of the cylinder it just fits in!” He loved it so much that he asked for a sphere and cylinder on his tomb.
* 137년이 흘렀어요. 로마의 정치가 키케로가 시칠리아에 부임해 그의 무덤을 찾았지만, 도시 사람들은 "그런 건 없다"고 했지요. 그래도 키케로는 포기하지 않고 성문 밖 무덤들을 뒤졌어요. // 137 years passed. The Roman statesman Cicero, posted to Sicily, looked for the tomb, but the townspeople said there was no such thing. He kept searching among the graves outside the gates.
* 그러다 가시덤불 위로 삐죽 솟은 작은 기둥을 발견했어요. 거기에 구와 원기둥이 새겨져 있었지요! 이름이 지워졌어도 수학이 주인을 알려 준 거예요. 여러분이라면 묘비에, 아니 티셔츠에 어떤 도형을 새기고 싶나요? // Then he saw a small column poking out of the brambles, and on it a sphere and a cylinder! Mathematics had told him whose it was. What shape would you choose for your tomb… or at least your T-shirt?
# 구의 겉넓이 4πr² // Surface of a sphere 4πr²
@ spheresurf
> 구의 겉면을 아주 작은 조각으로 나눈다 || divide the surface into tiny patches :: 축구공보다 훨씬 잘게. 조각은 거의 평평하다 // Much smaller than football patches; each is almost flat
> 조각마다 중심과 이어 가느다란 뿔을 만든다 || join each patch to the centre to make a thin pyramid :: 성게처럼 뿔이 빽빽하게 모인다 // Like a sea urchin packed with spikes
> 뿔 하나의 부피 = {1|3} × (조각의 넓이) × r || one pyramid = {1|3} × (patch area) × r :: 높이는 중심에서 겉면까지, 곧 반지름 // Its height is the distance to the surface, the radius
> 모두 더하면 {1|3} × (조각 1 + 조각 2 + …) × r || add them all: {1|3} × (patch 1 + patch 2 + …) × r :: {1|3} 과 r이 공통이므로 묶는다 // {1|3} and r are common, so take them out
> 구의 부피 = {1|3} × S × r || sphere volume = {1|3} × S × r :: 조각의 넓이를 모두 더하면 겉넓이 S // The patches add up to the surface S
> {4|3}πr^3 = {1|3}Sr :: 이미 아는 부피를 넣는다 // Put in the volume we know
> 4πr^3 = Sr :: 양쪽에 3을 곱한다 // Multiply both sides by 3
> S = 4πr^2 :: 양쪽을 r로 나눈다 // Divide both sides by r
& 오렌지 껍질 실험 // The orange-peel experiment
* 먹기 전에 잠깐! 오렌지를 반으로 잘라 종이에 대고 원을 네 개 그려 보세요. 이제 껍질을 잘게 뜯어 원 안에 빈틈없이 채워요. 하나, 둘, 셋, … 넷! 신기하게도 거의 딱 네 개가 채워져요. // Before you eat it, wait! Cut an orange in half and trace the cut circle four times. Tear the peel into small bits and fill the circles. One, two, three … four! It fills almost exactly four.
* 아르키메데스는 오렌지 대신 생각으로 이것을 알아냈어요. 책 "구와 원기둥에 관하여"에 "구의 겉넓이는 가장 큰 원의 네 배"라고 적었지요. 게다가 구의 겉넓이는 꼭 맞는 원기둥의 옆넓이 2πr × 2r과도 똑같아요! // Archimedes did it by thought alone. In On the Sphere and Cylinder he wrote that a sphere’s surface is four times its greatest circle. It also equals the side of the cylinder that just fits, 2πr × 2r!
* 이 사실은 지도 만들 때도 쓰여요. 지구 표면을 원기둥에 옮겨 펼치면, 모양은 찌그러져도 나라의 넓이는 정확한 세계지도를 만들 수 있거든요. 오렌지 껍질과 세계지도가 같은 수학이라니! // Map makers use this fact. Carry the Earth’s surface onto a cylinder and unroll it: shapes get squashed, but every country keeps its true area. Orange peel and world maps share the same maths!
# 원뿔의 겉넓이 πr² + πrl // Surface of a cone πr² + πrl
@ con:2
> 원뿔의 옆면을 모선을 따라 자른다 || cut the side of the cone along a slant line :: 고깔모자를 펼치는 것과 같다 // Like opening a party hat
> 펼치면 부채꼴 || it opens into a sector :: 꼭짓점에서 가장자리까지 거리가 어디나 모선 l로 같기 때문이다 // Every point of the rim is the same distance l from the tip
> 부채꼴의 반지름 = l || radius of the sector = l
> 부채꼴의 호 = 2πr || arc of the sector = 2πr :: 호는 밑면인 원의 둘레와 꼭 붙어 있었다 // The arc was glued to the rim of the base
> 부채꼴의 넓이 = {1|2} × (반지름) × (호) || sector area = {1|2} × radius × arc :: 앞에서 배운 공식 // The formula we already know
> = {1|2} × l × 2πr
> = πrl :: {1|2} × 2 = 1
> 밑면의 원 = πr^2 || base circle = πr^2
> 겉넓이 = πr^2 + πrl || surface = πr^2 + πrl :: 밑면과 옆면을 더한다 // Base plus side
& 와플이 아이스크림을 구한 날 // The day a waffle saved the ice cream
* 1904년 미국 세인트루이스의 만국박람회. 무더운 날이라 아이스크림 가게는 불이 났어요. 그런데 큰일! 그릇이 다 떨어진 거예요. // The 1904 World’s Fair in St. Louis. It was hot and the ice cream stand was mobbed. Then, disaster: they ran out of dishes!
* 옆에서 와플을 팔던 시리아 출신의 어니스트 함위가 재빨리 얇은 와플을 돌돌 말아 고깔을 만들어 건넸대요. "여기에 담으세요!" 아이스크림콘의 탄생 이야기예요. 비슷한 때 자기가 먼저 만들었다는 사람이 여럿이라 누가 진짜 처음인지는 아무도 몰라요. // Ernest Hamwi, a Syrian selling waffles next door, quickly rolled a thin waffle into a cone. “Put it in this!” That is one story of the ice cream cone. Several others claimed to be first, so nobody really knows.
* 납작한 와플 조각을 말면 원뿔, 원뿔을 펼치면 부채꼴! 와플 장수의 손놀림이 바로 위의 유도 과정을 거꾸로 한 것이에요. 그 넓이가 πrl이라는 것은 2200년 전 아르키메데스가 이미 증명해 두었고요. // Roll a flat sector and you get a cone; unroll a cone and you get a sector. The waffle seller did our derivation backwards! That the area is πrl had been proved by Archimedes 2200 years ago.
# 꼭짓점 − 모서리 + 면 = 2 // Vertices − edges + faces = 2
> 정육면체: 8 - 12 + 6 = 2 || cube: 8 - 12 + 6 = 2 :: 먼저 몇 개를 세어 본다 // First count a few
> 사각뿔: 5 - 8 + 5 = 2 || square pyramid: 5 - 8 + 5 = 2 :: 또 2! 우연일까? // 2 again! A coincidence?
> 입체를 고무로 만들었다고 하고 한 면을 떼어 낸다 || imagine a rubber solid and remove one face :: 구멍을 벌려 바닥에 납작하게 편다. 꼭짓점과 모서리의 수는 그대로, 면만 1개 준다 // Stretch the hole and flatten it. Only the faces drop by 1
> 이제 v - e + f = 1 인지 보면 된다 || now we need v - e + f = 1 :: 떼어 낸 면 1개를 나중에 돌려준다 // We give the missing face back later
> 삼각형이 아닌 면에 대각선을 긋는다 || draw diagonals in faces that are not triangles :: 모서리 +1, 면 +1 → -1 + 1 = 0 이라 값은 그대로 // Edge +1 and face +1: -1 + 1 = 0, no change
> 바깥쪽 삼각형을 뗀다 (바깥 변이 1개일 때) || remove an outer triangle (one outer side) :: 모서리 1개와 면 1개가 사라진다. -(-1) + (-1) = 0, 그대로 // One edge and one face go: no change
> 바깥쪽 삼각형을 뗀다 (바깥 변이 2개일 때) || remove an outer triangle (two outer sides) :: 꼭짓점 1, 모서리 2, 면 1이 사라진다. -1 + 2 - 1 = 0, 그대로 // One vertex, two edges and one face go: -1 + 2 - 1 = 0, no change
> 마지막 삼각형 하나: 3 - 3 + 1 = 1 || the last triangle: 3 - 3 + 1 = 1 :: 값이 한 번도 변하지 않았으니 처음에도 1이었다 // The value never changed, so it was 1 all along
> 1 + 1 = 2 :: 처음에 떼어 낸 면을 돌려준다. v - e + f = 2 // Give back the removed face: v - e + f = 2
& 강물에 빠진 비밀 노트 // The secret notebook that fell in the river
* 1750년 오일러는 친구 골드바흐에게 편지를 썼어요. "면으로 둘러싸인 입체에서는 꼭짓점 − 모서리 + 면이 언제나 2라네. 이렇게 간단한 것을 왜 지금까지 아무도 몰랐을까?" 오일러는 나중에 앞을 거의 못 보게 되었지만, 머릿속으로 계산하며 오히려 더 많은 논문을 쓴 사람이에요. // In 1750 Euler wrote to his friend Goldbach that for solids with flat faces, vertices − edges + faces is always 2, and was surprised nobody had noticed. Euler later went almost blind, yet he calculated in his head and wrote more than ever.
* 그런데 사실 100년도 더 전에 데카르트가 거의 같은 것을 알아냈어요! 그가 스웨덴에서 세상을 떠난 뒤 원고가 든 상자가 파리로 오다가 센강에 빠졌지요. 건져 낸 종이를 한 장 한 장 빨래처럼 널어 말렸다고 해요. // But more than a century earlier Descartes had found nearly the same thing! After he died in Sweden, the chest with his papers fell into the Seine on its way to Paris. The sheets were fished out and hung up to dry like laundry.
* 라이프니츠가 그 노트를 베껴 두었는데, 원본은 사라지고 베낀 것마저 잊혔다가 1860년에야 발견되었어요. 수학에는 이렇게 보물찾기 같은 이야기가 숨어 있어요. 축구공으로도 확인해 보세요. 60 − 90 + 32 = 2! // Leibniz copied the notes. The original vanished and the copy was forgotten until 1860. Mathematics is full of treasure hunts. Check with a football: 60 − 90 + 32 = 2!
# 기둥의 부피 Sh 와 겉넓이 // Prisms and cylinders: volume Sh and surface
@ con:2
> 한 모서리가 1인 정육면체의 부피를 1로 정한다 || a cube with edge 1 has volume 1 :: 부피를 재는 기본 블록 // The basic block
> 밑면에 블록을 한 층 깐다 || cover the base with one layer :: 밑넓이가 S이면 한 층에 S개만큼 // A base of area S holds S blocks
> 한 층의 부피 = S × 1 = S || one layer = S × 1 = S
> 높이가 h이면 h층 || height h means h layers :: 기둥은 위로 가도 밑면과 똑같은 모양이라 층마다 같다 // Every layer is the same, because a prism does not change on the way up
> V = S × h
> 원기둥: S = πr^2 → V = πr^2h || cylinder: S = πr^2 → V = πr^2h :: 둥근 밑면은 아주 작은 블록으로 채운다고 생각한다 // Fill the round base with very tiny blocks
> 옆면을 세로로 잘라 펼치면 직사각형 || cut the side and unroll it: a rectangle :: 이번에는 겉넓이 // Now the surface
> 가로 = 밑면의 둘레 = 2πr,  세로 = h || width = rim of the base = 2πr,  height = h :: 펼치기 전에 둥근 가장자리와 붙어 있었다 // It was joined to the round rim
> 옆넓이 = 2πr × h = 2πrh || side = 2πr × h = 2πrh
> 겉넓이 = πr^2 × 2 + 2πrh || surface = πr^2 × 2 + 2πrh :: 위아래 원 두 개를 더한다 // Add the two circles
> = 2πr^2 + 2πrh
& 목욕탕에서 뛰쳐나온 과학자 // The scientist who ran out of the bath
* 시라쿠사의 왕이 금 세공인에게 순금을 주고 왕관을 만들게 했어요. 그런데 소문이 돌았지요. "금을 빼돌리고 은을 섞었대!" 왕은 아르키메데스에게 말했어요. "왕관을 부수지 말고 진짜인지 알아내시오." // The king of Syracuse gave a goldsmith pure gold for a crown. Then came a rumour: he had stolen some and mixed in silver! The king told Archimedes: “Find out, but do not break the crown.”
* 무게는 저울로 재면 돼요. 하지만 울퉁불퉁한 왕관의 부피는 어떻게 재지요? Sh 같은 공식을 쓸 수 없는 모양이잖아요. 고민하던 그가 욕조에 몸을 담그자 물이 넘쳤어요. "아하! 넘친 물의 부피가 바로 내 몸의 부피다!" // Weight is easy with a scale. But the volume of a bumpy crown? No formula like Sh fits. Puzzling over it, he stepped into a bath and the water overflowed. “Aha! The water that spills has exactly the volume of my body!”
* 로마의 비트루비우스가 전하는 이야기로는, 그는 너무 기뻐서 옷도 안 입고 거리로 뛰쳐나가 "유레카!(찾았다!)" 하고 외쳤대요. 왕관을 물에 넣어 올라간 물은 원기둥 그릇에서 Sh로 잴 수 있지요. 공식이 없는 모양도 공식이 있는 모양으로 바꿔 버린 거예요! // As the Roman Vitruvius tells it, he was so happy that he ran naked through the streets shouting “Eureka! (I have found it!)” Sink the crown in a cylinder of water, and the rise can be measured with Sh. He turned a shape with no formula into one that has!`;

  W.g1u10 = `
# 평균 = 합 ÷ 개수 // Mean = total ÷ count
@ con:0
> 자료 4, 7, 10 || data 4, 7, 10 :: 사탕을 4개, 7개, 10개 가진 세 친구 // Three friends with 4, 7 and 10 candies
> 모두 한 상자에 모은다: 4 + 7 + 10 = 21 || put them all in one box: 4 + 7 + 10 = 21 :: 옮겨 담아도 전체 개수는 변하지 않는다 // Moving them does not change the total
> 똑같이 m개씩 나눠 가진다: m + m + m || share so everyone gets m: m + m + m :: 평균은 "모두 같다면 몇 개일까?"라는 질문이다 // The mean asks: if all were equal, how many each?
> m + m + m = 3 × m = 21 :: 나누기 전과 뒤의 전체는 같다 // The total is the same before and after
> m = {21|3} = 7
> m × n = (합) || m × n = (total) :: 이제 n명으로. m을 n번 더한 것이 전체 // Now n people: n copies of m make the total
> m = {(합)|n} || m = {(total)|n} :: 양쪽을 n으로 나눈다 // Divide both sides by n
> (4 - 7) + (7 - 7) + (10 - 7) = 0 :: 재미있는 사실: 평균보다 모자란 것과 남는 것은 늘 딱 비긴다 // Fun fact: what is below and above the mean always balances
& 황소의 무게를 맞혀라! // Guess the weight of the ox!
* 1906년 영국의 시골 장터. 살찐 황소 한 마리를 세워 놓고 무게 맞히기 대회가 열렸어요. 표를 산 사람은 약 800명. 농부도 있고 아무것도 모르는 구경꾼도 있었지요. // At a country fair in England in 1906, a fat ox stood on show in a weight-guessing contest. About 800 people bought tickets, farmers and clueless visitors alike.
* 여든네 살의 과학자 골턴은 "보통 사람들은 엉터리로 맞힐 거야" 하고 생각하며 표를 모두 얻어 와 조사했어요. 그런데 깜짝! 모든 답의 가운데 값은 1207파운드, 진짜 무게는 1198파운드. 거의 똑같았어요. 평균은 더 가까웠고요! // The scientist Galton, aged 84, expected ordinary people to be hopeless and collected the tickets to study them. Surprise! The middle guess was 1207 pounds; the true weight was 1198. Nearly the same, and the mean was even closer!
* 너무 크게 부른 사람과 너무 작게 부른 사람의 실수가 서로 지워진 거예요. 위의 마지막 줄 "모자란 것과 남는 것이 비긴다"가 바로 이 마법의 비밀이지요. 가족끼리 병 속의 사탕 개수를 맞히고 평균을 내 보세요! // Guesses that were too high and too low cancelled each other. The last line above, where shortfalls and extras balance, is the secret. Try guessing the candies in a jar with your family, then take the mean!
# 상대도수의 합은 1 // Relative frequencies add to 1
> 도수가 a, b, c인 계급 세 개 || three classes with counts a, b, c :: 예를 들어 5명, 8명, 7명 // For example 5, 8 and 7 people
> 전체 n = a + b + c || total n = a + b + c :: 누구나 한 계급에만 들어간다 // Everyone is in exactly one class
> 상대도수: {a|n},  {b|n},  {c|n} || relative frequencies: {a|n},  {b|n},  {c|n} :: 각각을 전체로 나눈다 // Divide each by the total
> {a|n} + {b|n} + {c|n} = {a + b + c|n} :: 분모가 같은 분수의 덧셈 // Same denominator, so add the tops
> = {n|n} :: 분자가 바로 전체 n // The top is the total n
> = 1
> {5|20} + {8|20} + {7|20} = {20|20} = 1 :: 숫자로 확인 // Check with numbers
& 포로수용소의 동전 던지기 // Coin tosses in a wartime camp
* 제2차 세계대전 때, 수학자 존 케리치는 덴마크를 방문했다가 전쟁이 터져 수용소에 갇혔어요. 할 일이 없던 그는 동료와 함께 동전을 던지기 시작했지요. 한 번, 두 번, … 무려 1만 번! // During World War II the mathematician John Kerrich was visiting Denmark when it was occupied, and he was interned in a camp. With nothing to do, he and a fellow prisoner began tossing a coin. Once, twice … ten thousand times!
* 처음에는 엉망이었어요. 앞면이 많이 나오기도, 적게 나오기도 했지요. 그런데 횟수가 늘수록 앞면의 상대도수가 점점 0.5로 다가갔어요. 1만 번 던진 결과는 앞면 5067번, 상대도수 0.5067! // At first it was messy: too many heads, then too few. But as the tosses mounted, the relative frequency of heads crept towards 0.5. After 10,000 tosses: 5067 heads, 0.5067!
* 뒷면은 4933번, 0.4933. 둘을 더하면? 물론 정확히 1이에요. 상대도수는 이렇게 "확률"로 가는 다리가 되어 줘요. 여러분도 동전을 100번 던져서 표로 만들어 보세요. // Tails: 4933, or 0.4933. Together? Exactly 1, of course. Relative frequency is the bridge to probability. Toss a coin 100 times and make your own table.
# 히스토그램 넓이의 합 // Total area of a histogram
> 막대 하나의 가로 = 계급의 크기 c || width of one bar = class width c :: 모든 계급의 크기가 같다고 하자 // Suppose all classes are equally wide
> 막대 하나의 세로 = 도수 || height of one bar = its count
> 막대의 넓이: c × a,  c × b,  c × d || bar areas: c × a,  c × b,  c × d :: 도수가 a, b, d라면 // For counts a, b, d
> c × a + c × b + c × d :: 모두 더한다 // Add them
> = c × (a + b + d) :: c가 공통이므로 분배법칙을 거꾸로 // c is common: the distributive law backwards
> = (계급의 크기) × (도수의 총합) || = (class width) × (total count) :: 괄호 안은 전체 도수 // The bracket is the total
> 도수분포다각형: 잘려 나간 삼각형 = 새로 생긴 삼각형 || frequency polygon: triangle cut off = triangle added :: 윗변의 가운데를 이으므로 이웃한 두 직각삼각형이 합동이다 // Joining midpoints makes neighbouring right triangles congruent
> 다각형의 넓이도 같다 || so the polygon has the same area :: 잘린 만큼 채워진다 // What is cut off is filled in
& 등불을 든 여인의 비밀 무기 // The secret weapon of the lady with the lamp
* 1854년 크림전쟁의 병원. 간호사 나이팅게일은 밤마다 등불을 들고 다친 병사들을 돌봤어요. 그런데 그녀는 이상한 점을 발견했지요. 병사들은 총에 맞아서가 아니라, 더러운 병원에서 병에 걸려 더 많이 죽고 있었어요! // In 1854, in a hospital of the Crimean War, the nurse Florence Nightingale walked the wards with a lamp every night. She noticed something strange: more soldiers were dying of diseases caught in dirty hospitals than of wounds!
* "숫자만 보여 주면 높은 분들은 하품만 할 거야." 그래서 나이팅게일은 달마다 죽은 사람의 수를 색칠한 부채꼴의 넓이로 그렸어요. 파란 부분(병으로 죽은 사람)이 무섭도록 넓었지요. 누구나 한눈에 알아봤어요. // Tables of numbers would only make important people yawn. So she drew the deaths of each month as the area of coloured wedges. The blue part, deaths from disease, was shockingly large. Anyone could see it at a glance.
* 그림의 힘으로 병원은 깨끗해졌고 수많은 목숨을 구했어요. 그녀는 영국 통계학회의 첫 여성 회원이 되었답니다. 넓이로 수를 나타내는 그림, 히스토그램도 같은 생각이에요. "히스토그램"이라는 이름은 그 뒤 1890년대에 칼 피어슨이 붙였어요. // The power of a picture helped clean up hospitals and saved many lives. She became the first woman member of Britain’s statistical society. Showing numbers as areas is the idea of the histogram too, a name coined later, in the 1890s, by Karl Pearson.`;
})(typeof window !== 'undefined' ? window : globalThis);
