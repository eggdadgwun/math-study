/* 고2 핵심 정리 페이지 (4~6단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.h2u4 = `
# 극한의 뜻
~ 맛집 앞에 줄을 섰는데 바로 내 앞에서 문을 닫았어요. 먹지는 못했지만 내가 "어디로 가고 있었는지"는 분명하죠? 극한은 도착한 곳이 아니라 "가고 있던 곳"이에요. // You queue for a famous restaurant and it closes just before your turn. You never got in, but where you were heading is perfectly clear. A limit is where you are heading, not where you arrive.
= 다가가는 값 // The value approached
$ lim (x→a) f(x) = L
@ tb; x,1.9,1.99,1.999,2,2.001,2.01/f(x),3.9,3.99,3.999,?,4.001,4.01 :: f(x) = {x^2 − 4|x − 2} : x = 2 에서는 값이 없지만 4로 다가간다 // f(x) = {x^2 − 4|x − 2} has no value at 2, yet heads for 4
+ x = a 에서 함숫값이 없어도, 다른 값이어도 극한은 상관하지 않아요. x는 a가 아니라 a의 "바로 옆"에만 있으니까요. // The value at x = a may be missing or different; the limit does not care, for x is only ever beside a.
@ gr; -1,4.5,-1,6.5; P1,2; x2; y4; o2,4; p2,1.5 :: 직선에 구멍 (2, 4), 점은 (2, 1.5) : 극한값은 구멍의 높이 4 // A hole at (2, 4) and a point at (2, 1.5): the limit is the height of the hole, 4
= 쉬운 경우와 어려운 경우 // Easy and hard cases
% 넣어 보니 ; 할 일 / 수가 나온다 ; 그것이 답 / {0|0} ; 약분이나 유리화 / {수|0} (0이 아닌 수) ; 끝없이 커지거나 작아진다 / {∞|∞} ; 최고차항으로 나눈다 // substituting gives ; do / a number ; that is the answer / {0|0} ; cancel or rationalize / {number|0}, not zero on top ; grows without end / {∞|∞} ; divide by the top power
= 극한의 계산 // Limits add and multiply
- 두 극한이 모두 있으면 합, 차, 곱의 극한은 따로 구해 계산해도 돼요. // If both limits exist, sums, differences and products may be done separately.
- 몫은 분모의 극한이 0이 아닐 때만! // Quotients only if the bottom limit is not 0!
? lim (x→3) (2x + 1) 은? // Find lim (x→3) (2x + 1).
> 이어진 함수이므로 그냥 넣는다 || no break, so just substitute
> 2 × 3 + 1 = 7
? 그래프에서 x → 2 일 때의 극한값은? // Read the limit as x → 2 from the graph.
@ gr; -1,4.5,-1,5; P-1,5; Y3; Y1; x2; y3; y1; o2,3; p2,1
> 점 (2, 1)은 x = 2 에서의 값일 뿐 || the dot (2, 1) is only the value at x = 2
> 곡선이 다가가는 높이는 3 || the curve heads for height 3
> 3
? lim (x→0) {1|x^2} 은? // Find lim (x→0) {1|x^2}.
@ tb; x,−0.1,−0.01,0,0.01,0.1/{1|x^2},100,10000,?,10000,100
> x = 0.1 → 100,  x = 0.01 → 10000
> 양쪽 모두 끝없이 커진다 || grows without end from both sides
> ∞ (수렴하지 않는다) || ∞ (no finite limit)
? lim (x→1) f(x) = 3 이고 lim (x→1) (f(x) + 2g(x)) = 11 일 때 lim (x→1) g(x) 는? // lim (x→1) f(x) = 3 and lim (x→1) (f(x) + 2g(x)) = 11. Find lim (x→1) g(x).
> 2g(x) = (f(x) + 2g(x)) - f(x)
> 2g(x) → 11 - 3 = 8
> 4
! 극한값 = 함숫값 :: 이어진 함수일 때만 같다 // The limit is the value :: Only where there is no break
! {0|0} 이니까 답은 0 (또는 1) :: 아직 모른다는 뜻. 더 정리한다 // {0|0} means 0, or 1 :: It means “not known yet”; simplify
! ∞ 는 아주 큰 수이다 :: 수가 아니라 끝없이 커진다는 뜻 // ∞ is a very large number :: It means growing without end
& lim (x→2) x^2은? :: 4 // lim (x→2) x^2? :: 4
& lim (x→5) 7은? :: 7 // lim (x→5) 7? :: 7
& f(1)이 없어도 lim (x→1) f(x)가 있을 수 있다? :: 그렇다 // Can lim (x→1) f(x) exist without f(1)? :: Yes
* 극한은 도착한 값이 아니라 다가가는 값. // A limit is the value approached, not the value reached.
# 좌극한과 우극한
~ 강 양쪽에서 다리를 놓아 가운데서 만나려면 높이가 같아야 해요. 왼쪽 3 m, 오른쪽 5 m라면? 다리는 실패! 극한도 양쪽이 만나야 있는 거예요. // Build a bridge from both banks and the halves must meet at one height. Left 3 m, right 5 m? Failure! A limit, too, exists only if both sides meet.
= 두 방향 // Two directions
$ x → a− (왼쪽에서),  x → a+ (오른쪽에서) // x → a− (from the left),  x → a+ (from the right)
$ 좌극한 = 우극한 = L ⇄ lim (x→a) f(x) = L // left = right = L ⇄ lim (x→a) f(x) = L
@ gr; -1,3.5,-0.5,4.5; J-1,1|P1,0; J1,3.5|P0.5,2.5; Y1; Y3; x1; y1; y3; o1,1; p1,3 :: x → 1 : 왼쪽은 1, 오른쪽은 3 → 극한이 없다 // x → 1: left 1, right 3, so no limit
= 꼭 양쪽을 봐야 할 함수 // When you must look both ways
% 함수 ; 왜 / ∣x∣ 가 들어 있다 ; 0의 앞뒤에서 식이 바뀐다 / [x] (x를 넘지 않는 가장 큰 정수) ; 정수마다 한 칸 뛴다 / 나누어 정의한 함수 ; 경계에서 식이 바뀐다 / {1|x} ; 왼쪽은 −∞, 오른쪽은 +∞ // function ; why / contains ∣x∣ ; the rule changes at 0 / [x], the greatest integer not above x ; jumps at every integer / defined in pieces ; the rule changes at the border / {1|x} ; −∞ on the left, +∞ on the right
= 읽는 순서 // Steps
- a의 왼쪽에서 쓰는 식을 골라 a를 넣어요. // Take the rule used left of a and put in a.
- a의 오른쪽에서 쓰는 식을 골라 a를 넣어요. // Do the same on the right.
- 두 값이 같으면 극한, 다르면 "없다". // Equal: that is the limit. Different: none.
? 그래프에서 x → 1 일 때 좌극한과 우극한은? // Read the left and right limits as x → 1.
@ gr; -1,3.5,-0.5,4.5; J-1,1|P1,1; J1,3.5|P-1,2; Y1; Y2; x1; y1; y2; p1,2; o1,1
> 왼쪽에서 따라가면 높이 2 || following from the left: height 2
> 오른쪽에서 따라가면 높이 1 || following from the right: height 1
> 좌극한 2, 우극한 1 || left 2, right 1
? lim (x→0+) {∣x∣|x} 와 lim (x→0−) {∣x∣|x} 는? // Find lim (x→0+) {∣x∣|x} and lim (x→0−) {∣x∣|x}.
> x > 0: {x|x} = 1
> x < 0: {−x|x} = -1
> 1, -1 :: 서로 달라 극한은 없다 // They differ, so no limit
? f(x) = x + a (x < 2), x^2 (x ≥ 2) 의 극한이 x = 2 에서 있을 때 a는? // f(x) = x + a (x < 2), x^2 (x ≥ 2) has a limit at x = 2. Find a.
> 좌극한 2 + a, 우극한 4 || left 2 + a, right 4
> 2 + a = 4 → a = 2
? lim (x→2−) [x] 와 lim (x→2+) [x] 는? ([x]는 x를 넘지 않는 가장 큰 정수) // Find lim (x→2−) [x] and lim (x→2+) [x], where [x] is the greatest integer not above x.
> x = 1.99 → [x] = 1
> x = 2.01 → [x] = 2
> 1, 2
! x → 2− 는 −2로 간다는 뜻 :: 2의 왼쪽에서 2로 간다 // x → 2− means towards −2 :: It means towards 2 from the left
! 한쪽만 구하고 극한이라고 한다 :: 양쪽이 같아야 한다 // Find one side and call it the limit :: Both must agree
! 속이 빈 점의 높이는 극한이 아니다 :: 빈 점이라도 다가가는 높이면 극한 // An open dot is not a limit :: It is, if the curve heads there
& lim (x→0−) {1|x}은? :: −∞ // lim (x→0−) {1|x}? :: −∞
& 좌극한 3, 우극한 3, f(a) = 7이면 극한은? :: 3 // Left 3, right 3, f(a) = 7. Limit? :: 3
& lim (x→1+) {x − 1|∣x − 1∣}은? :: 1 // lim (x→1+) {x − 1|∣x − 1∣}? :: 1
* 왼쪽과 오른쪽이 만나야 극한이 있다. // The limit exists only if left and right meet.
# 0/0 꼴
~ {0|0} 은 범인이 숨어 있다는 신호! 분자와 분모에 똑같은 옷을 입은 인수가 숨어 둘 다 0으로 만들고 있어요. 찾아서 지우면 사건 해결! // {0|0} is the sign of a hidden culprit: the same factor sits above and below, making both 0. Find it, cancel it, case closed!
= 약분해도 되나요? // May we cancel?
+ x → a 는 "x가 a에 가까워지지만 a는 아니다"라는 뜻이에요. x − a 는 0이 아니니 마음 놓고 나눠도 돼요. // x → a means x gets close to a but is not a. So x − a is not 0 and you may divide by it.
@ gr; -2,5,-1,8; P1,2; o3,5,5 :: {x^2 − x − 6|x − 3} 은 구멍 뚫린 직선 y = x + 2 // {x^2 − x − 6|x − 3} is the line y = x + 2 with a hole
= 범인 찾는 도구 // Tools
% 모양 ; 도구 / 다항식 ; 인수분해해서 (x − a)를 약분 / 근호 ; 켤레를 곱해 유리화 / 분수 속의 분수 ; 통분 // shape ; tool / polynomials ; factor and cancel (x − a) / roots ; rationalize with the conjugate / fractions inside ; common denominator
- 먼저 넣어서 정말 {0|0} 인지 확인해요. // First substitute to see that it really is {0|0}.
- 도구로 (x − a)를 찾아 지워요. // Find (x − a) and cancel it.
- 다시 넣어요. // Substitute again.
? lim (x→3) {x^2 − x − 6|x − 3} 은? // Find lim (x→3) {x^2 − x − 6|x − 3}.
> {(x − 3)(x + 2)|x − 3} = x + 2
> 3 + 2 = 5
? lim (x→0) {√(x + 4) − 2|x} 는? // Find lim (x→0) {√(x + 4) − 2|x}.
> {(x + 4) − 4|x(√(x + 4) + 2)} :: 켤레 √(x + 4) + 2 를 곱한다 // Multiply by the conjugate
> {1|√(x + 4) + 2} → {1|2 + 2}
> {1|4}
? lim (x→1) {x^3 − 1|x − 1} 은? // Find lim (x→1) {x^3 − 1|x − 1}.
> {(x − 1)(x^2 + x + 1)|x − 1} = x^2 + x + 1
> 3
? lim (x→0) {1|x}({1|x + 2} − {1|2}) 는? // Find lim (x→0) {1|x}({1|x + 2} − {1|2}).
> {1|x + 2} - {1|2} = {2 − (x + 2)|2(x + 2)} = {−x|2(x + 2)} :: 통분 // Common denominator
> x를 약분하면 {−1|2(x + 2)} || cancel x: {−1|2(x + 2)}
> -{1|4}
! {0|0} = 0 :: 정해지지 않은 꼴. 약분하고 다시 본다 // {0|0} = 0 :: Undecided: cancel and look again
! 유리화할 때 분자에만 곱한다 :: 위아래에 같은 것을 곱한다 // Multiply only the top :: Top and bottom both
! 약분 뒤에도 lim를 쓰지 않는다 :: x를 넣기 전까지 lim를 쓴다 // Drop lim too early :: Keep it until you substitute
& lim (x→2) {x^2 − 4|x − 2}는? :: 4 // lim (x→2) {x^2 − 4|x − 2}? :: 4
& lim (x→4) {x − 4|√(x) − 2}는? :: 4 // lim (x→4) {x − 4|√(x) − 2}? :: 4
& lim (x→0) {x^2 + 3x|x}는? :: 3 // lim (x→0) {x^2 + 3x|x}? :: 3
* {0|0} 이면 숨은 인수를 찾아 지우고 다시 넣는다. // At {0|0}, find the hidden factor, cancel, substitute again.
# ∞/∞ 꼴
~ 코끼리 등에 개미가 탔어요. 몸무게가 달라졌나요? x가 어마어마하게 커지면 x^2 옆의 x는 개미랍니다. 큰 녀석만 보면 돼요! // An ant rides an elephant. Did the weight change? When x is enormous, a lone x beside x^2 is just an ant. Look only at the big one!
= 큰 것만 남는다 // Only the big survive
@ tb; x,10,100,1000/{6x^2 + x|2x^2 − 5},3.13,3.006,3.0005 :: 점점 {6|2} = 3 에 가까워진다 // Heading for {6|2} = 3
% 차수 견주기 ; 극한 / 분자 = 분모 ; 최고차항의 계수의 비 / 분자 < 분모 ; 0 / 분자 > 분모 ; ∞ 또는 −∞ // compare degrees ; limit / top = bottom ; ratio of leading coefficients / top < bottom ; 0 / top > bottom ; ∞ or −∞
= 정식으로 쓰기 // Writing it properly
- 분모의 가장 높은 차수로 위아래를 모두 나눠요. // Divide top and bottom by the highest power below.
- {1|x}, {1|x^2} 은 0으로 가요. // {1|x} and {1|x^2} go to 0.
- 남은 수를 계산해요. // Work out what is left.
= ∞ − ∞ 꼴 // The ∞ − ∞ form
+ ∞ − ∞ 는 0이 아니에요! 근호가 있으면 유리화해서 {∞|∞} 로 바꿔요. // ∞ − ∞ is not 0! With roots, rationalize to turn it into {∞|∞}.
? lim (x→∞) {5x + 1|2x − 3} 은? // Find lim (x→∞) {5x + 1|2x − 3}.
> 위아래를 x로 나눈다 → {5 + 0|2 − 0} || divide by x → {5 + 0|2 − 0}
> {5|2}
? lim (x→∞) {3x + 7|x^2 + 1} 은? // Find lim (x→∞) {3x + 7|x^2 + 1}.
> x^2 으로 나눈다 → {0 + 0|1 + 0} || divide by x^2 → {0 + 0|1 + 0}
> 0
? lim (x→∞) (√(x^2 + 6x) − x) 는? // Find lim (x→∞) (√(x^2 + 6x) − x).
> {x^2 + 6x − x^2|√(x^2 + 6x) + x} = {6x|√(x^2 + 6x) + x} :: 유리화 // Rationalize
> {6|√(1 + 6/x) + 1} :: 위아래를 x로 나눈다 // Divide by x
> {6|1 + 1} = 3
? lim (x→−∞) {x|√(x^2 + 1) − 1} 은? // Find lim (x→−∞) {x|√(x^2 + 1) − 1}.
> x = -t,  t → ∞ → {−t|√(t^2 + 1) − 1} :: 음의 무한대는 양수로 바꾸어 // Turn it into a positive variable
> {−1|1 − 0} = -1 :: t로 나눈다 // Divide by t
! ∞ − ∞ = 0 :: 정해지지 않은 꼴. 위 예제는 3 // ∞ − ∞ = 0 :: Undecided: above it was 3
! x → −∞ 에서 √(x^2) = x :: 음수이므로 √(x^2) = −x // √(x^2) = x as x → −∞ :: x is negative: √(x^2) = −x
! 분자의 차수가 높은데 계수의 비를 답한다 :: ∞ 이다 // Give the ratio when the top degree is higher :: It is ∞
& lim (x→∞) {4x^2|x^2 + x}는? :: 4 // lim (x→∞) {4x^2|x^2 + x}? :: 4
& lim (x→∞) {x^2|x + 1}은? :: ∞ // lim (x→∞) {x^2|x + 1}? :: ∞
& lim (x→∞) {1 − 6x^3|2x^3}은? :: −3 // lim (x→∞) {1 − 6x^3|2x^3}? :: −3
* 차수가 같으면 계수의 비, 분모가 높으면 0, 분자가 높으면 ∞. // Same degree: ratio. Bottom higher: 0. Top higher: ∞.
# 미정계수
~ 분모가 0으로 달려가는데 답은 멀쩡한 4? 수상해요! 분자도 몰래 0으로 달려가지 않으면 불가능한 일. 이 단서 하나로 a를 잡아요. // The bottom races to 0 and yet the answer is a calm 4? Suspicious! It is only possible if the top secretly races to 0 too. That clue catches a.
= 결정적 단서 // The key clue
% 알고 있는 것 ; 알 수 있는 것 / 분모 → 0, 극한값이 있다 ; 분자 → 0 / 분자 → 0, 극한값이 0이 아니다 ; 분모 → 0 / x → ∞, 극한값이 0이 아닌 수 ; 분자와 분모의 차수가 같다 // known ; conclusion / bottom → 0 and a limit exists ; top → 0 / top → 0 and the limit is not 0 ; bottom → 0 / x → ∞ with a non-zero limit ; top and bottom have equal degree
= 왜 그럴까 // Why?
+ 분자 = {분자|분모} × 분모 → (극한값) × 0 = 0. 곱셈으로 바꾸면 한눈에 보여요. // top = {top|bottom} × bottom → (limit) × 0 = 0. Written as a product it is plain.
@ gr; -3,4,-3,8; P1,2; o2,4,4 :: {x^2 − 4|x − 2} : 분자에 a = −4 가 와야 구멍이 되고 극한 4가 생긴다 // {x^2 − 4|x − 2}: only a = −4 makes a hole with limit 4
= 푸는 순서 // Steps
- 분자에 x = a 를 넣어 = 0 이라고 놓아요. // Put x = a in the top and set it to 0.
- 한 문자를 다른 문자로 나타내 분자를 인수분해해요. // Write one letter with the other and factor.
- 약분한 뒤 극한값과 비교해요. // Cancel and compare with the limit.
? lim (x→2) {x^2 + a|x − 2} = 4 일 때 a는? // lim (x→2) {x^2 + a|x − 2} = 4. Find a.
> 분자 → 0: 4 + a = 0 → a = -4 || top → 0: 4 + a = 0 → a = -4
> {(x − 2)(x + 2)|x − 2} → 4 :: 잘 맞는다 // It fits
? lim (x→1) {x^2 + ax + b|x − 1} = 5 일 때 a, b는? // lim (x→1) {x^2 + ax + b|x − 1} = 5. Find a and b.
> 1 + a + b = 0 → b = -a - 1
> x^2 + ax - (a + 1) = (x - 1)(x + a + 1)
> 1 + a + 1 = 5 → a = 3, b = -4
? lim (x→∞) {ax^2 + 3x|2x^2 + 1} = 4 일 때 a는? // lim (x→∞) {ax^2 + 3x|2x^2 + 1} = 4. Find a.
> {a|2} = 4 :: 최고차항의 계수의 비 // Ratio of the leading coefficients
> a = 8
? 다항함수 f(x)가 lim (x→∞) {f(x)|x^2} = 2, lim (x→1) {f(x)|x − 1} = 6 을 만족할 때 f(x)는? // A polynomial has lim (x→∞) {f(x)|x^2} = 2 and lim (x→1) {f(x)|x − 1} = 6. Find f(x).
> 첫 조건: 이차식이고 x^2의 계수는 2 || first: quadratic with leading coefficient 2
> 둘째 조건: f(1) = 0 → f(x) = 2(x - 1)(x - k) || second: f(1) = 0 → f(x) = 2(x - 1)(x - k)
> 2(1 - k) = 6 → k = -2
> f(x) = 2(x - 1)(x + 2)
! 분모가 0이므로 극한이 없다 :: 분자도 0이면 있을 수 있다 // Bottom is 0, so no limit :: There may be one if the top is 0 too
! 분자 → 0 만으로 분모 → 0 이라고 한다 :: 극한값이 0이 아닐 때만 // Top → 0 forces bottom → 0 :: Only if the limit is not 0
! a만 구하고 확인하지 않는다 :: 넣어서 극한값을 다시 본다 // Stop without checking :: Substitute back
& lim (x→3) {x + a|x − 3}가 수렴하면 a는? :: −3 // lim (x→3) {x + a|x − 3} converges. a? :: −3
& 위의 극한값은? :: 1 // And the limit? :: 1
& lim (x→∞) {ax + 1|x − 5} = 7이면 a는? :: 7 // lim (x→∞) {ax + 1|x − 5} = 7. a? :: 7
* 분모가 0으로 가고 극한이 있으면, 분자도 0으로 간다. // If the bottom goes to 0 and a limit exists, so does the top.
# 연속과 사잇값 정리
~ 키가 150 cm였던 아이가 170 cm가 됐다면, 반드시 160 cm인 순간이 있었어요. 키는 건너뛰며 자라지 않으니까! 이 당연한 이야기가 정리의 이름을 가졌답니다. // A child once 150 cm tall is now 170 cm. There must have been a moment at exactly 160, since nobody grows in jumps! This obvious story has the dignity of a theorem.
= 연속의 세 조건 // Three conditions
- f(a)가 있다. (점이 찍혀 있다) // f(a) exists. (There is a dot)
- lim (x→a) f(x)가 있다. (양쪽이 만난다) // lim (x→a) f(x) exists. (Both sides meet)
- 두 값이 같다. (만나는 곳에 점이 있다) // They are equal. (The dot is where they meet)
$ lim (x→a) f(x) = f(a)
% 끊긴 모양 ; 어긴 조건 / 구멍 ; f(a)가 없거나 다른 곳에 있다 / 계단 ; 좌극한과 우극한이 다르다 / 하늘로 치솟음 ; 극한이 없다 // break ; condition broken / a hole ; f(a) is missing or elsewhere / a step ; left and right differ / shooting off ; no limit
= 사잇값 정리 // Intermediate value theorem
$ f가 [a, b]에서 연속, f(a)f(b) < 0 → f(c) = 0 인 c가 a와 b 사이에 있다 // f continuous on [a, b], f(a)f(b) < 0 → f(c) = 0 for some c between a and b
@ gr; -0.3,2.5,-6,6; P1,0,1,-5; p1,-3,f(1) = −3; p2,5; p1.516,0 :: y = x^3 + x − 5 : 아래에서 위로 가려면 x축을 지나야 한다 // y = x^3 + x − 5: to get from below to above you must cross the axis
+ 근이 "있다"는 것만 알려 줘요. 어디인지, 몇 개인지는 말하지 않아요. // It says only that a root exists, not where or how many.
= 최대·최소 정리 // Extreme values
+ 닫힌 구간에서 연속이면 최댓값과 최솟값을 반드시 가져요. 끊기거나 끝이 열려 있으면 장담 못 해요. // A continuous function on a closed interval always has a maximum and a minimum. With a break or open ends there is no promise.
? f(x) = {x^2 − 9|x − 3} (x ≠ 3), f(3) = k 가 연속일 때 k는? // f(x) = {x^2 − 9|x − 3} for x ≠ 3 and f(3) = k is continuous. Find k.
> lim (x→3) (x + 3) = 6 :: 약분하면 x + 3 // Cancelled: x + 3
> k = 6
? x^3 + x − 5 = 0 은 1과 2 사이에 근이 있을까요? // Has x^3 + x − 5 = 0 a root between 1 and 2?
> f(1) = -3 < 0,  f(2) = 5 > 0
> 다항함수는 연속 → 있다 || polynomials are continuous → Yes
? 아침 6시 기온이 −2°C, 낮 12시에 7°C였습니다. 그 사이 0°C인 때가 꼭 있을까요? // It was −2°C at 6 am and 7°C at noon. Was it 0°C at some time between?
> 기온은 건너뛰지 않고 이어서 변한다 || temperature changes without jumps
> −2 < 0 < 7 → 있다 || −2 < 0 < 7 → Yes
? f(x) = x^2 + a (x < 1), bx + 1 (x ≥ 1) 이 모든 x에서 연속이고 f(2) = 7 일 때 a, b는? // f(x) = x^2 + a (x < 1), bx + 1 (x ≥ 1) is continuous everywhere and f(2) = 7. Find a and b.
> f(2) = 2b + 1 = 7 → b = 3
> 1 + a = 3 + 1 → a = 3 :: x = 1 에서 양쪽이 같다 // Both sides agree at x = 1
! 극한이 있으면 연속 :: f(a)와 같아야 한다 // A limit makes it continuous :: It must equal f(a)
! f(a)f(b) > 0 이면 근이 없다 :: 두 번 지나갔을 수도 있다. 알 수 없다 // f(a)f(b) > 0 means no root :: It may cross twice: unknown
! y = {1|x} 에 −1과 1로 사잇값 정리를 쓴다 :: x = 0 에서 끊겨 쓸 수 없다 // Use it for y = {1|x} from −1 to 1 :: Broken at 0
& y = {1|x − 2}가 끊긴 곳은? :: x = 2 // Where does y = {1|x − 2} break? :: x = 2
& 다항함수가 끊긴 곳은? :: 없다 // Where do polynomials break? :: Nowhere
& f(0) = 3, f(1) = −1이고 연속이면 근은? :: 적어도 하나 // f(0) = 3, f(1) = −1, continuous. Roots? :: At least one
* 연속 = 극한값과 함숫값이 같다. 부호가 바뀌면 그 사이에 근이 있다. // Continuous: limit = value. If the sign changes, there is a root between.`;

  W.h2u5 = `
# 평균변화율과 미분계수
~ 서울에서 부산까지 400 km를 4시간에 갔다면 평균 시속 100 km. 그런데 과속 카메라가 찍는 건 "그 순간"의 속도죠. 평균에서 순간으로 넘어가는 다리가 바로 미분이에요! // 400 km in 4 hours is 100 km/h on average. But a speed camera catches the speed at one instant. The bridge from average to instant is the derivative!
= 두 기울기 // Two slopes
$ 평균변화율 = {f(b) − f(a)|b − a} // average rate = {f(b) − f(a)|b − a}
$ f′(a) = lim (h→0) {f(a + h) − f(a)|h} = lim (x→a) {f(x) − f(a)|x − a}
@ gr; -0.5,4.5,-2,17; P1,0,0; P5,-4; P2,-1; p1,1; p4,16 :: y = x^2 : 빨강은 두 점을 잇는 직선(기울기 5), 초록은 x = 1 의 접선(기울기 2) // y = x^2: red joins two points (slope 5), green is the tangent at x = 1 (slope 2)
= 점이 다가갈수록 // As the points close in
@ tb; h,1,0.1,0.01,0.001/기울기//slope,7,6.1,6.01,6.001 :: f(x) = x^2, x = 3 에서 3 + h 까지 : 기울기가 6으로 간다 // f(x) = x^2 from 3 to 3 + h: the slope heads for 6
= 모양 맞추기 // Matching the shape
- f 안에서 더해진 것과 분모가 똑같은지 봐요. // Is what is added inside f the same as the bottom?
- 다르면 똑같게 만들고, 곱한 수를 밖에서 고쳐요. // If not, make them equal and repair outside.
? f(x) = x^2 에서 x가 1에서 4까지 변할 때 평균변화율은? // For f(x) = x^2, find the average rate from x = 1 to 4.
> {16 − 1|4 − 1} = {15|3}
> 5
? f(x) = x^2 의 x = 3 에서의 미분계수를 정의로 구하세요. // Use the definition to find f′(3) for f(x) = x^2.
> {(3 + h)^2 − 9|h} = {6h + h^2|h} = 6 + h
> h → 0 → 6
? f′(2) = 5 일 때 lim (h→0) {f(2 + 3h) − f(2)|h} 는? // f′(2) = 5. Find lim (h→0) {f(2 + 3h) − f(2)|h}.
> {f(2 + 3h) − f(2)|3h} × 3 :: 분모를 3h로 맞춘다 // Make the bottom 3h
> 5 × 3 = 15
? f′(1) = 4 일 때 lim (h→0) {f(1 + h) − f(1 − h)|h} 는? // f′(1) = 4. Find lim (h→0) {f(1 + h) − f(1 − h)|h}.
> {f(1 + h) − f(1)|h} + {f(1 − h) − f(1)|−h} :: f(1)을 빼고 더한다 // Subtract and add f(1)
> 4 + 4 = 8
! 평균변화율 = f(4) − f(1) :: x의 변화로 나눈다 // Average rate = f(4) − f(1) :: Divide by the change in x
! f(2 + 3h) 의 극한도 5 :: 3배 빨리 가므로 15 // With f(2 + 3h) it is still 5 :: It moves 3 times as fast: 15
! h에 0을 먼저 넣는다 :: {0|0} 이 된다. 약분한 뒤에 넣는다 // Put h = 0 first :: You get {0|0}; cancel first
& f(x) = 3x + 1의 x = 5에서 미분계수는? :: 3 // Derivative of f(x) = 3x + 1 at x = 5? :: 3
& f(x) = 7의 미분계수는? :: 0 // Derivative of f(x) = 7? :: 0
& f′(a) = 2의 그림 뜻은? :: x = a에서 접선의 기울기가 2 // What does f′(a) = 2 mean on the graph? :: The tangent at x = a has slope 2
* 두 점의 기울기에서 두 점을 한 점으로 모으면 f′(a). // Slope through two points; bring them together and it is f′(a).
# 미분 공식
~ 매번 극한을 계산하면 손목이 아프겠죠? 다행히 규칙이 있어요. "지수를 앞으로 내리고, 지수는 하나 줄여라." 이 한 줄이면 다항식은 모두 끝! // Doing the limit each time would wear out your wrist. Luckily there is a rule: bring the power down in front, then lower it by one. That line finishes every polynomial!
= 기본 규칙 // The basic rules
% 함수 ; 도함수 ; 말로 / c (상수) ; 0 ; 안 변하면 기울기 0 / x^n ; nx^(n − 1) ; 지수를 앞으로, 하나 줄이기 / c f ; c f′ ; 상수배는 그대로 / f + g ; f′ + g′ ; 더하기는 따로따로 / f g ; f′g + fg′ ; 한 번에 하나씩만 미분 // function ; derivative ; in words / c, a constant ; 0 ; no change, slope 0 / x^n ; nx^(n − 1) ; power to the front, one less / c f ; c f′ ; multiples stay / f + g ; f′ + g′ ; term by term / f g ; f′g + fg′ ; differentiate one at a time
@ gr; -2.6,2.6,-5,8; P1,0,-3,1; P3,0,-3; p-1,3; p1,-1; o-1,0; o1,0 :: 파랑 y = x^3 − 3x + 1 의 꼭대기와 골짜기에서 빨강 y′ = 3x^2 − 3 이 0 // Where blue y = x^3 − 3x + 1 has its peak and valley, red y′ = 3x^2 − 3 is 0
= 곱의 미분 // The product rule
+ 직사각형의 가로와 세로가 함께 자라면, 늘어난 넓이는 옆 띠 하나와 위 띠 하나. 그래서 항이 두 개예요. // When both sides of a rectangle grow, the new area is one strip on the side and one on top. Hence two terms.
= 거듭제곱의 미분 // Powers of a bracket
$ ((ax + b)^n)′ = n(ax + b)^(n − 1) × a
- 겉을 먼저 미분하고 // Differentiate the outside first,
- 속을 미분한 a를 곱해요. // then multiply by a, the derivative of the inside.
? y = 2x^3 − 5x + 7 을 미분하세요. // Differentiate y = 2x^3 − 5x + 7.
> 2 × 3x^2 - 5 × 1 + 0
> y′ = 6x^2 - 5
? y = (x^2 + 1)(3x − 2) 의 x = 1 에서의 미분계수는? // Find the derivative of y = (x^2 + 1)(3x − 2) at x = 1.
> y′ = 2x(3x - 2) + (x^2 + 1) × 3
> 2 × 1 + 2 × 3 = 8 :: x = 1
? f(x) = x^3 + ax 이고 f′(2) = 10 일 때 a는? // f(x) = x^3 + ax and f′(2) = 10. Find a.
> f′(x) = 3x^2 + a
> 12 + a = 10 → a = -2
? x^10 + ax + b 가 (x − 1)^2 으로 나누어떨어질 때 a, b는? // (x − 1)^2 divides x^10 + ax + b. Find a and b.
> f(1) = 1 + a + b = 0
> f′(1) = 10 + a = 0 :: 제곱으로 나누어떨어지면 미분해도 x − 1 이 남는다 // If the square divides f, x − 1 still divides f′
> a = -10, b = 9
! (fg)′ = f′g′ :: f′g + fg′ // (fg)′ = f′g′ :: f′g + fg′
! (x^3)′ = 3x^3 :: 지수를 하나 줄인다. 3x^2 // (x^3)′ = 3x^3 :: Lower the power: 3x^2
! ((2x + 1)^3)′ = 3(2x + 1)^2 :: 속의 2를 곱해 6(2x + 1)^2 // ((2x + 1)^3)′ = 3(2x + 1)^2 :: Times the inner 2: 6(2x + 1)^2
& (5x)′은? :: 5 // (5x)′? :: 5
& (x^4 − x^2)′은? :: 4x^3 − 2x // (x^4 − x^2)′? :: 4x^3 − 2x
& (x × x^2)′을 곱의 미분으로 하면? :: x^2 + 2x^2 = 3x^2 // (x × x^2)′ by the product rule? :: x^2 + 2x^2 = 3x^2
* 지수를 앞으로, 하나 줄이기. 곱은 하나씩 번갈아 미분. // Power down, one less. For products differentiate one at a time.
# 미분가능과 연속
~ 자동차 도로를 만든다고 해 봐요. 끊긴 도로는 당연히 안 되고, 이어졌어도 뾰족하게 꺾이면 차가 튕겨 나가죠. "이어짐"은 연속, "부드러움"은 미분가능! // Build a road. A gap is out of the question, but even a joined road with a sharp corner throws the car off. Joined is continuous; smooth is differentiable!
= 관계 // How they relate
$ 미분가능 → 연속 (거꾸로는 아니다) // differentiable → continuous (not the reverse)
@ gr; -3,3,-0.7,3.2; A1; p0,0 :: y = ∣x∣ : 이어졌지만 뾰족하다. 왼쪽 기울기 −1, 오른쪽 1 // y = ∣x∣: joined but pointed. Slope −1 on the left, 1 on the right
% 그래프의 점 ; 연속? ; 미분가능? / 매끈한 곳 ; 예 ; 예 / 뾰족한 곳 ; 예 ; 아니요 / 접선이 세로로 선 곳 ; 예 ; 아니요 / 끊긴 곳 ; 아니요 ; 아니요 // point ; continuous? ; differentiable? / smooth ; yes ; yes / corner ; yes ; no / vertical tangent ; yes ; no / break ; no ; no
= 두 조각을 매끈하게 잇기 // Joining two pieces smoothly
- 값이 같다: 끊기지 않게 // Equal values: no gap
- 기울기가 같다: 꺾이지 않게 // Equal slopes: no corner
- 식이 두 개니 미지수도 두 개까지 구할 수 있어요. // Two equations, so up to two unknowns.
? f(x) = ∣x∣ 는 x = 0 에서 미분가능할까요? // Is f(x) = ∣x∣ differentiable at x = 0?
> 오른쪽 기울기 {h|h} = 1, 왼쪽 기울기 {−h|h} = -1 || right slope {h|h} = 1, left slope {−h|h} = -1
> 다르므로 아니다 || they differ: No
? f(x) = x^2 (x < 1), ax + b (x ≥ 1) 가 미분가능할 때 a, b는? // f(x) = x^2 (x < 1), ax + b (x ≥ 1) is differentiable. Find a and b.
> 값: 1 = a + b || values: 1 = a + b
> 기울기: 2 = a || slopes: 2 = a
> a = 2, b = -1
? f(x) = x∣x∣ 는 x = 0 에서? // What about f(x) = x∣x∣ at x = 0?
@ gr; -2.2,2.2,-4,4; J-2,0|P-1,0,0; J0,2|P1,0,0; p0,0
> {h∣h∣ − 0|h} = ∣h∣ → 0 :: 양쪽 모두 0 // 0 from both sides
> 미분가능하고 f′(0) = 0 || Differentiable, with f′(0) = 0
? f(x) = ∣x^2 − 4∣ 가 미분가능하지 않은 x는? // Where is f(x) = ∣x^2 − 4∣ not differentiable?
> x^2 - 4 = 0 → x = 2, -2 :: 접혀 올라간 곳 // Where the graph is folded up
> x = 2: 기울기 4와 -4 → 뾰족하다 || x = 2: slopes 4 and -4 → a corner
> x = 2, -2 || x = 2, -2 :: x = −2 도 같다 // The same at x = −2
! 연속이면 미분가능 :: ∣x∣ 를 떠올린다 // Continuous means differentiable :: Think of ∣x∣
! 기울기만 맞춘다 :: 끊겨 있으면 소용없다. 값부터 // Match only the slopes :: Useless with a gap; values first
! 절댓값이 있으면 무조건 미분 불가능 :: x∣x∣ 처럼 되는 것도 있다 // An absolute value is never differentiable :: x∣x∣ is
& y = ∣x − 3∣의 뾰족한 점은? :: x = 3 // Corner of y = ∣x − 3∣? :: x = 3
& 다항함수는 어디서나 미분가능? :: 그렇다 // Are polynomials differentiable everywhere? :: Yes
& 미분가능하지 않으면 연속이 아니다? :: 거짓 // Not differentiable means not continuous? :: False
* 미분가능 = 이어지고 매끈하다. 값과 기울기를 둘 다 맞춘다. // Differentiable = joined and smooth. Match both values and slopes.
# 접선의 방정식
~ 줄에 매단 공을 빙빙 돌리다 줄을 놓으면 공은 어디로 날아갈까요? 바깥쪽? 아니에요. 놓은 그 순간의 접선 방향으로 곧게 날아가요! // Whirl a ball on a string and let go. Does it fly outwards? No: straight along the tangent at that instant!
= 점과 기울기 // A point and a slope
$ y − f(a) = f′(a)(x − a)
@ gr; -2.5,4,-3,9; P1,0,0; P4,-4; p2,4,(2,4) :: y = x^2 의 (2, 4)에서의 접선 y = 4x − 4 // The tangent y = 4x − 4 to y = x^2 at (2, 4)
= 세 가지 문제 // Three kinds of question
% 주어진 것 ; 시작 / 접점 (a, f(a)) ; 바로 f′(a) / 기울기 m ; f′(t) = m 을 풀어 접점을 찾는다 / 곡선 밖의 점 ; 접점을 (t, f(t))로 놓는다 // given ; start / the point (a, f(a)) ; f′(a) at once / the slope m ; solve f′(t) = m for the point / a point off the curve ; call the point of contact (t, f(t))
- 언제나 주인공은 접점이에요. 모르면 t라고 이름부터 붙여요! // The point of contact is always the star. If you do not know it, name it t!
= 수직인 직선 // The normal
$ y − f(a) = −{1|f′(a)}(x − a)
? y = x^2 위의 점 (2, 4)에서의 접선은? // Find the tangent to y = x^2 at (2, 4).
> y′ = 2x → 기울기 4 || y′ = 2x → slope 4
> y - 4 = 4(x - 2)
> y = 4x - 4
? y = x^3 − 2x 의 접선 중 기울기가 1인 접점은? // Where has y = x^3 − 2x a tangent of slope 1?
> 3x^2 - 2 = 1 → x^2 = 1
> (1, -1), (-1, 1)
? 점 (0, −4)에서 y = x^2 에 그은 접선은? // Find the tangents from (0, −4) to y = x^2.
> 접점 (t, t^2): y - t^2 = 2t(x - t) || contact (t, t^2): y - t^2 = 2t(x - t)
> -4 - t^2 = -2t^2 → t^2 = 4 → t = 2, -2 :: (0, −4)를 넣는다 // Put in (0, −4)
> y = 4x - 4,  y = -4x - 4
? y = x^3 의 점 (1, 1)에서의 접선이 곡선과 다시 만나는 점은? // The tangent to y = x^3 at (1, 1) meets the curve again. Where?
> y = 3x - 2 :: 기울기 3 // Slope 3
> x^3 - 3x + 2 = (x - 1)^2 (x + 2) = 0 :: 접점은 중근 // The contact is a double root
> (-2, -8)
! 곡선 밖의 점에서 f′(0)을 쓴다 :: 기울기는 접점에서 잰다 // Use f′ at a point off the curve :: The slope belongs to the point of contact
! f(a)와 f′(a)를 바꾸어 쓴다 :: f(a)는 높이, f′(a)는 기울기 // Swap f(a) and f′(a) :: One is height, the other slope
! 접선은 곡선과 한 번만 만난다 :: 다시 만날 수 있다 // A tangent meets the curve once :: It may meet it again
& y = x^2 + 1의 x = 0에서 접선은? :: y = 1 // Tangent to y = x^2 + 1 at x = 0? :: y = 1
& y = x^3의 (0, 0)에서 접선은? :: y = 0 // Tangent to y = x^3 at (0, 0)? :: y = 0
& 접선의 기울기가 2이면 수직인 직선은? :: 기울기 −{1|2} // Tangent slope 2. Normal? :: Slope −{1|2}
* 접점과 f′. 접점을 모르면 (t, f(t)). // Contact point and f′. If unknown, use (t, f(t)).
# 증가, 감소와 극값
~ 롤러코스터 꼭대기에서 0.1초 동안 차는 수평이 돼요. 올라가다가(+), 잠깐 0, 내려가기(−). 그 "잠깐의 0"을 찾는 것이 극값 찾기예요! // At the top of a roller coaster you are level for a moment: climbing (+), an instant of 0, then falling (−). Finding that 0 is finding the extremum!
= 부호가 말해 준다 // The sign tells
$ f′ > 0 → 증가,  f′ < 0 → 감소 // f′ > 0 → increasing,  f′ < 0 → decreasing
@ tb; x,…,−1,…,1,…/f′,+,0,−,0,+/f,↗,2,↘,−2,↗ :: f(x) = x^3 − 3x 의 증감표 : 극대 2, 극소 −2 // Sign table for f(x) = x^3 − 3x: maximum 2, minimum −2
@ gr; -2.4,2.4,-4,4; P1,0,-3,0; p-1,2,(−1,2); p1,-2,(1,−2)
= 표 만들기 // Making the table
- f′(x) = 0 을 풀어요. // Solve f′(x) = 0.
- 그 값들로 x줄을 나누고 사이마다 부호를 정해요. // Split the x-line there and find the sign in each part.
- + → − 는 극대, − → + 는 극소, 안 바뀌면 극값이 아니에요. // + → − is a maximum, − → + a minimum, no change means neither.
= 삼차함수의 모양 // Shapes of cubics
% f′ = 0 의 판별식 ; 모양 / D > 0 ; 극대와 극소가 하나씩 / D = 0 ; 잠깐 평평, 극값 없음 / D < 0 ; 쭉 증가(또는 감소) // discriminant of f′ = 0 ; shape / D > 0 ; one maximum and one minimum / D = 0 ; flat for a moment, no extremum / D < 0 ; always rising, or always falling
? f(x) = x^3 − 3x 의 극댓값과 극솟값은? // Find the local maximum and minimum of f(x) = x^3 − 3x.
> f′(x) = 3x^2 - 3 = 3(x + 1)(x - 1)
> x = -1: + → −,  x = 1: − → +
> 극댓값 f(-1) = 2, 극솟값 f(1) = -2 || maximum f(-1) = 2, minimum f(1) = -2
? f(x) = x^3 은 x = 0 에서 극값을 가질까요? // Has f(x) = x^3 an extremum at x = 0?
> f′(x) = 3x^2 → f′(0) = 0
> 앞뒤 모두 + → 아니다 || + on both sides → No
? f(x) = x^3 + ax^2 + 3x 가 항상 증가할 a의 범위는? // For which a is f(x) = x^3 + ax^2 + 3x always increasing?
> 3x^2 + 2ax + 3 ≥ 0 (모든 x) || 3x^2 + 2ax + 3 ≥ 0 (all x)
> D = (2a)^2 - 4 × 3 × 3 = 4a^2 - 36 ≤ 0
> -3 ≤ a ≤ 3
? 방정식 x^3 − 3x = k 가 서로 다른 세 실근을 가질 k의 범위는? // For which k has x^3 − 3x = k three different real roots?
> y = x^3 − 3x 와 가로선 y = k 가 세 번 만나야 한다 || y = x^3 − 3x must meet the line y = k three times
> 극솟값 < k < 극댓값 || minimum < k < maximum
> -2 < k < 2
! f′(a) = 0 이면 극값 :: 부호가 바뀌는지 확인 // f′(a) = 0 means an extremum :: Check the sign change
! 극댓값이 언제나 최댓값 :: 구간의 끝이 더 클 수 있다 // A local maximum is the maximum :: The ends may be larger
! 극댓값을 물었는데 x를 답한다 :: 값은 f(x) // Answer with x when asked for the maximum value :: The value is f(x)
& f′의 부호가 − → +이면? :: 극소 // f′ goes − → +? :: A local minimum
& f(x) = −x^2 + 4x가 증가하는 구간은? :: x < 2 // Where is f(x) = −x^2 + 4x increasing? :: x < 2
& 삼차함수의 극값은 많아야 몇 개? :: 2개 // At most how many extrema has a cubic? :: 2
* f′ = 0 을 찾고, 부호가 바뀌는지 본다. // Find f′ = 0 and see if the sign changes.
# 속도와 가속도
~ 엘리베이터가 출발할 때 몸이 무거워지고, 멈출 때 가벼워지죠? 우리 몸이 느끼는 건 속도가 아니라 가속도예요. 위치 → 속도 → 가속도, 미분 두 번의 여행! // A lift makes you heavy as it starts up and light as it stops. Your body feels not velocity but acceleration. Position → velocity → acceleration: a trip by two derivatives!
= 미분의 사다리 // The ladder of derivatives
$ v(t) = x′(t),  a(t) = v′(t)
@ gr; -0.3,4.4,-3.5,5.5; P1,-6,9,0; P3,-12,9; p1,4; p3,0 :: 파랑 위치 x = t^3 − 6t^2 + 9t, 빨강 속도. 속도가 0일 때 위치가 꼭대기와 바닥 // Blue: position x = t^3 − 6t^2 + 9t. Red: velocity. When it is 0, the position turns
% v의 부호 ; 뜻 / v > 0 ; 앞으로 (또는 위로) / v = 0 ; 순간 멈춤 / v < 0 ; 뒤로 (또는 아래로) // sign of v ; meaning / v > 0 ; forwards, or up / v = 0 ; at rest for an instant / v < 0 ; backwards, or down
= 말을 식으로 // Words into equations
- "멈춘다", "방향을 바꾼다" → v = 0 (부호가 바뀌는지도!) // “stops”, “turns round” → v = 0, with a sign change
- "가장 높다" → v = 0 // “highest” → v = 0
- "땅에 닿는다" → 높이 = 0 // “hits the ground” → height = 0
- "속력" → ∣v∣ // “speed” → ∣v∣
? 위치 x = t^3 − 6t^2 + 9t 일 때 t = 2 에서의 속도는? // Position x = t^3 − 6t^2 + 9t. Find the velocity at t = 2.
> v = 3t^2 - 12t + 9
> 12 - 24 + 9 = -3 :: 뒤로 가는 중 // Moving backwards
? 위에서 방향이 바뀌는 때는? // When does it turn round?
> 3(t - 1)(t - 3) = 0
> t = 1, 3 :: 두 번 모두 부호가 바뀐다 // The sign changes at both
? 높이 30t − 5t^2 (m)인 공의 가장 높은 곳은? // A ball is 30t − 5t^2 metres up. Find its greatest height.
> v = 30 - 10t = 0 → t = 3
> 90 - 45 = 45
> 45 m
? 위의 공이 땅에 닿는 순간의 속도는? // How fast does it hit the ground?
> 30t - 5t^2 = 5t(6 - t) = 0 → t = 6
> v = 30 - 60 = -30
> −30 m/s :: 던진 속력 그대로, 방향만 아래로 // The launch speed again, but downwards
! 가장 높은 곳에서 가속도도 0 :: 속도만 0. 가속도는 계속 −10 // At the top acceleration is 0 too :: Only velocity is; acceleration stays −10
! v = 0 이면 반드시 방향이 바뀐다 :: 부호가 바뀌어야 한다 // v = 0 always means turning :: The sign must change
! 속력 = 속도 :: 속력은 크기만, ∣v∣ // Speed = velocity :: Speed is the size only, ∣v∣
& x = 4t + 1의 속도는? :: 4 (늘 같다) // Velocity of x = 4t + 1? :: 4, constant
& v = t^2 − 2t의 t = 3에서 가속도는? :: 4 // v = t^2 − 2t. Acceleration at t = 3? :: 4
& v > 0, a < 0이면? :: 앞으로 가면서 느려진다 // v > 0, a < 0? :: Moving forwards, slowing down
* 위치를 미분하면 속도, 한 번 더 하면 가속도. // Differentiate position for velocity, again for acceleration.`;

  W.h2u6 = `
# 부정적분
~ 동영상 거꾸로 감기! 미분한 결과만 보고 원래 함수를 맞히는 탐정 놀이가 적분이에요. 그런데 단서 하나가 영영 사라졌어요. 바로 상수! // Play the video backwards! Integration is detective work: you see the derivative and name the original. But one clue is lost for ever: the constant!
= 거꾸로 하는 규칙 // The rule in reverse
$ ∫ x^n dx = {x^(n + 1)|n + 1} + C
% 미분 ; 적분 / 지수를 앞으로 곱한다 ; 지수를 1 올린다 / 지수를 1 줄인다 ; 올린 지수로 나눈다 // differentiate ; integrate / multiply by the power ; raise the power by 1 / lower the power by 1 ; divide by the new power
= C는 왜? // Why C?
@ gr; -2.2,2.2,-2.5,6; P1,0,0; P1,0,2; P1,0,-2 :: x^2, x^2 + 2, x^2 − 2 : 미분하면 모두 2x. 기울기는 같고 높이만 다르다 // x^2, x^2 + 2, x^2 − 2 all have derivative 2x: same slopes, different heights
+ 어느 것이었는지 알 수 없으니 + C 로 모두 적어요. 한 점의 값을 알려 주면 그때 C가 정해져요. // We cannot tell which it was, so + C covers all. One known value settles C.
= 요령 // Tips
- 곱해진 식은 먼저 펼쳐요. // Expand products first.
- 항마다 따로 적분해요. 1은 x가 돼요. // Integrate term by term; 1 becomes x.
- 답을 미분해서 처음 식이 나오는지 확인! // Differentiate your answer to check!
? ∫ (4x^3 + 2) dx 는? // Find ∫ (4x^3 + 2) dx.
> 4 × {x^4|4} + 2x + C
> x^4 + 2x + C
? f′(x) = 6x − 1, f(0) = 3 일 때 f(x)는? // f′(x) = 6x − 1 and f(0) = 3. Find f(x).
> f(x) = 3x^2 - x + C
> f(0) = C = 3
> f(x) = 3x^2 - x + 3
? ∫ (x + 1)(x − 1) dx 는? // Find ∫ (x + 1)(x − 1) dx.
> ∫ (x^2 - 1) dx :: 펼친다 // Expand
> {x^3|3} - x + C
? f′(x) = 3x^2 − 6x 이고 f(x)의 극솟값이 1일 때 극댓값은? // f′(x) = 3x^2 − 6x and the local minimum of f is 1. Find the local maximum.
> f(x) = x^3 - 3x^2 + C
> f′ = 3x(x - 2) → x = 0 극대, x = 2 극소 || f′ = 3x(x - 2) → maximum at x = 0, minimum at x = 2
> f(2) = 8 - 12 + C = 1 → C = 5
> f(0) = 5
! + C 를 빼먹는다 :: 부정적분에는 꼭 붙인다 // Leave out + C :: Always write it
! ∫ (x + 1)(x − 1) dx 에서 따로 적분해 곱한다 :: 펼친 뒤 적분 // Integrate the factors and multiply :: Expand first
! ∫ x^2 dx = 2x + C :: 그것은 미분. {x^3|3} + C // ∫ x^2 dx = 2x + C :: That is differentiating: {x^3|3} + C
& ∫ 5 dx는? :: 5x + C // ∫ 5 dx? :: 5x + C
& ∫ 2x dx는? :: x^2 + C // ∫ 2x dx? :: x^2 + C
& (∫ f(x) dx)′은? :: f(x) // (∫ f(x) dx)′? :: f(x)
* 지수를 1 올리고 그 수로 나눈다. + C! // Raise the power by 1 and divide by it. + C!
# 정적분
~ 구불구불한 호수의 넓이는 어떻게 잴까요? 가느다란 띠로 잘라 모두 더하기! 그런데 그 어마어마한 덧셈이 "끝 − 처음" 뺄셈 한 번으로 끝난다면? 이것이 수학 역사상 최고의 마술이에요. // How do you measure a wiggly lake? Slice it into thin strips and add them all. Now imagine that enormous sum shrinking to one subtraction, end minus start: the best magic trick in maths.
= 계산하기 // How to compute
$ ∫[a, b] f(x) dx = [F(x)]⟨a, b⟩ = F(b) − F(a)
@ gr; -0.6,2.6,-1,14; F0,2|3,0,1; P3,0,1; p2,13 :: y = 3x^2 + 1 아래, x = 0 부터 2까지의 넓이 10 // The area under y = 3x^2 + 1 from 0 to 2 is 10
- 부정적분 F를 구해요. (C는 안 써도 돼요) // Find an antiderivative F. (No C needed)
- 위끝을 넣은 값에서 아래끝을 넣은 값을 빼요. // Value at the top minus value at the bottom.
+ C는 (F(b) + C) − (F(a) + C) 에서 저절로 지워져요. // C cancels by itself in (F(b) + C) − (F(a) + C).
= 넓이와 부호 // Area and sign
% 그래프 ; 정적분 / x축 위에 있다 ; 넓이 그대로 (+) / x축 아래에 있다 ; −(넓이) / 위아래가 섞였다 ; 위 넓이 − 아래 넓이 // graph ; integral / above the axis ; the area (+) / below ; −(area) / both ; area above − area below
? ∫[0, 2] (3x^2 + 1) dx 는? // Find ∫[0, 2] (3x^2 + 1) dx.
> [x^3 + x]⟨0, 2⟩
> (8 + 2) - 0 = 10
? ∫[1, 4] (2x − 5) dx 는? // Find ∫[1, 4] (2x − 5) dx.
> [x^2 - 5x]⟨1, 4⟩
> (16 - 20) - (1 - 5) = -4 - (-4)
> 0 :: 위아래 넓이가 같다 // Equal areas above and below
? ∫[0, a] 2x dx = 9 일 때 양수 a는? // ∫[0, a] 2x dx = 9. Find the positive a.
> [x^2]⟨0, a⟩ = a^2 = 9
> a = 3
? f(x) = 3x^2 + 2∫[0, 1] f(t) dt 일 때 f(x)는? // f(x) = 3x^2 + 2∫[0, 1] f(t) dt. Find f(x).
> ∫[0, 1] f(t) dt = k (수) → f(x) = 3x^2 + 2k || ∫[0, 1] f(t) dt = k (a number) → f(x) = 3x^2 + 2k :: 양 끝이 수이므로 적분은 수 하나 // Both ends are numbers, so the integral is one number
> k = [t^3 + 2kt]⟨0, 1⟩ = 1 + 2k → k = -1
> f(x) = 3x^2 - 2
! F(a) − F(b) 로 뺀다 :: 위끝 먼저, F(b) − F(a) // Subtract F(a) − F(b) :: Upper end first
! 정적분은 언제나 넓이 :: x축 아래는 음수 // An integral is always an area :: Below the axis it is negative
! −(1 − 5) 의 괄호를 빼먹는다 :: 아래끝 값은 통째로 괄호 // Drop the bracket in −(1 − 5) :: Bracket the whole lower value
& ∫[0, 3] 2 dx는? :: 6 // ∫[0, 3] 2 dx? :: 6
& ∫[−1, 1] x dx는? :: 0 // ∫[−1, 1] x dx? :: 0
& ∫[0, 1] x^2 dx는? :: {1|3} // ∫[0, 1] x^2 dx? :: {1|3}
* 거꾸로 미분하고, 위끝 − 아래끝. // Undo the derivative, then top minus bottom.
# 정적분의 성질
~ 서울 → 대전 → 부산. 나누어 가도 전체 거리는 같죠? 정적분도 중간역에서 쉬었다 가도 돼요. 거꾸로 가면 부호가 바뀌고요! // Seoul → Daejeon → Busan: stopping on the way does not change the total. Integrals may stop at a station too, and going backwards flips the sign!
= 구간 다루기 // Handling intervals
% 성질 ; 뜻 / ∫[a, a] f dx = 0 ; 움직이지 않으면 0 / ∫[b, a] f dx = −∫[a, b] f dx ; 거꾸로 가면 부호 반대 / ∫[a, c] f dx + ∫[c, b] f dx = ∫[a, b] f dx ; 중간역에서 이어 간다 / ∫[a, b] (f + g) dx = ∫[a, b] f dx + ∫[a, b] g dx ; 같은 구간이면 합칠 수 있다 // property ; meaning / ∫[a, a] f dx = 0 ; no move, no area / ∫[b, a] f dx = −∫[a, b] f dx ; backwards flips the sign / ∫[a, c] f dx + ∫[c, b] f dx = ∫[a, b] f dx ; joined at a station / ∫[a, b] (f + g) dx = ∫[a, b] f dx + ∫[a, b] g dx ; combine on the same interval
@ gr; -0.3,3.4,-1,10; D0,1|P1,0,0; F1,3|1,0,0; P1,0,0; V1; g1,1 :: 0에서 1, 1에서 3을 더하면 0에서 3까지 // From 0 to 1 plus 1 to 3 makes 0 to 3
= 위끝이 x인 적분 // When the top is x
$ {d|dx} ∫[a, x] f(t) dt = f(x)
- 양쪽을 x로 미분하면 f(x)가 나와요. // Differentiate both sides to get f(x).
- x = a 를 넣으면 왼쪽이 0이 되어 상수를 구할 수 있어요. // Put x = a: the left is 0, which gives the constant.
? ∫[0, 1] x^2 dx + ∫[1, 3] x^2 dx 는? // Find ∫[0, 1] x^2 dx + ∫[1, 3] x^2 dx.
> ∫[0, 3] x^2 dx :: 1에서 이어진다 // Joined at 1
> {27|3} = 9
? ∫[0, 5] f(x) dx = 8, ∫[0, 2] f(x) dx = 3 일 때 ∫[2, 5] f(x) dx 는? // ∫[0, 5] f(x) dx = 8 and ∫[0, 2] f(x) dx = 3. Find ∫[2, 5] f(x) dx.
> 전체 - 앞부분 || whole - first part
> 8 - 3 = 5
? ∫[1, x] f(t) dt = x^3 + ax − 3 일 때 a와 f(x)는? // ∫[1, x] f(t) dt = x^3 + ax − 3. Find a and f(x).
> x = 1 → 0 = 1 + a - 3 → a = 2
> 양쪽을 미분 → f(x) = 3x^2 + 2 || differentiate → f(x) = 3x^2 + 2
? ∫[0, 3] ∣x − 2∣ dx 는? // Find ∫[0, 3] ∣x − 2∣ dx.
> ∫[0, 2] (2 - x) dx + ∫[2, 3] (x - 2) dx :: 부호가 바뀌는 2에서 나눈다 // Split at 2, where the sign changes
> 2 + {1|2} = {5|2}
! 구간이 다른데 두 함수를 합친다 :: 같은 구간일 때만 // Combine functions on different intervals :: Only on the same one
! ∫ f × g = ∫ f × ∫ g :: 곱은 나눌 수 없다 // ∫ f × g = ∫ f × ∫ g :: Products do not split
! 절댓값을 그냥 벗긴다 :: 부호가 바뀌는 곳에서 구간을 나눈다 // Just drop the absolute value :: Split where the sign changes
& ∫[3, 3] x^5 dx는? :: 0 // ∫[3, 3] x^5 dx? :: 0
& ∫[1, 4] f dx = 6이면 ∫[4, 1] f dx는? :: −6 // ∫[1, 4] f dx = 6. ∫[4, 1] f dx? :: −6
& ∫[0, x] t^2 dt를 미분하면? :: x^2 // Differentiate ∫[0, x] t^2 dt? :: x^2
* 이어지면 합치고, 뒤집으면 부호가 바뀌고, 미분하면 돌아온다. // Joined intervals add, reversed ones change sign, and differentiating brings f back.
# 우함수와 기함수
~ 거울 대칭이면 반만 계산해서 2배! 반 바퀴 돌려 똑같으면 계산도 없이 0! 게으른 사람이 승리하는 단원이에요. // Mirror symmetry? Compute half and double it! Half-turn symmetry? The answer is 0 with no work at all! Here the lazy win.
= 두 가지 대칭 // Two symmetries
% 견주기 ; 우함수 ; 기함수 / 약속 ; f(−x) = f(x) ; f(−x) = −f(x) / 그래프 ; y축 대칭 ; 원점 대칭 / 보기 ; x^2, 5, x^4 + 1 ; x, x^3, 2x^5 − x / ∫[−a, a] f dx ; 2∫[0, a] f dx ; 0 // compare ; even ; odd / rule ; f(−x) = f(x) ; f(−x) = −f(x) / graph ; symmetric in the y-axis ; symmetric about the origin / examples ; x^2, 5, x^4 + 1 ; x, x^3, 2x^5 − x / ∫[−a, a] f dx ; 2∫[0, a] f dx ; 0
@ gr; -2,2,-6,6; D-1.7,0|P1,0,0,0; F0,1.7|1,0,0,0; P1,0,0,0 :: y = x^3 : 왼쪽은 아래(−), 오른쪽은 위(+), 넓이가 같아 더하면 0 // y = x^3: below on the left (−), above on the right (+): equal areas, total 0
= 다항식 가르기 // Sorting a polynomial
- 구간이 −a부터 a인지 확인해요. // Check that the interval is −a to a.
- 홀수 차수 항은 모두 지워요. // Delete all odd powers.
- 짝수 차수 항(상수 포함)만 0부터 적분해 2배! // Integrate the even powers (constants included) from 0 and double!
= 곱하면 // Products
+ 우 × 우 = 우, 기 × 기 = 우, 우 × 기 = 기. +와 −의 곱셈과 똑같아요! // even × even = even, odd × odd = even, even × odd = odd, just like + and −!
? ∫[−2, 2] (x^3 + 3x^2 − x) dx 는? // Find ∫[−2, 2] (x^3 + 3x^2 − x) dx.
> 2∫[0, 2] 3x^2 dx :: x^3 과 −x 는 0 // x^3 and −x give 0
> 2 × 8 = 16
? ∫[−1, 1] (x^5 − 4x^3 + 2x) dx 는? // Find ∫[−1, 1] (x^5 − 4x^3 + 2x) dx.
> 모두 홀수 차수 || all powers are odd
> 0
? f가 우함수이고 ∫[0, 3] f(x) dx = 7 일 때 ∫[−3, 3] f(x) dx 는? // f is even and ∫[0, 3] f(x) dx = 7. Find ∫[−3, 3] f(x) dx.
> 왼쪽도 7 || the left half is 7 too
> 14
? f(x) = f(x + 4)이고 f가 우함수이며 ∫[0, 2] f(x) dx = 3 일 때 ∫[−2, 10] f(x) dx 는? // f is even with f(x) = f(x + 4), and ∫[0, 2] f(x) dx = 3. Find ∫[−2, 10] f(x) dx.
> ∫[−2, 2] f(x) dx = 6 :: 우함수 // Even
> 길이 12는 주기 4의 3번 || length 12 is 3 periods of 4
> 6 × 3 = 18
! 구간이 −1부터 2인데 기함수라 0 :: 양쪽 길이가 같을 때만 // Odd on −1 to 2 gives 0 :: Only on a symmetric interval
! 상수항을 지운다 :: 상수는 우함수 (0차) // Delete the constant :: It is even (degree 0)
! x^3 + 1 은 기함수 :: 1 때문에 둘 다 아니다 // x^3 + 1 is odd :: The 1 makes it neither
& ∫[−5, 5] x^7 dx는? :: 0 // ∫[−5, 5] x^7 dx? :: 0
& ∫[−1, 1] 4 dx는? :: 8 // ∫[−1, 1] 4 dx? :: 8
& x × x^3은? :: 우함수 // x × x^3 is? :: Even
* −a부터 a까지: 짝수 차수는 2배, 홀수 차수는 0. // From −a to a: even powers double, odd powers vanish.
# 넓이
~ 두 곡선 사이에 낀 땅의 넓이는? 식빵처럼 세로로 얇게 썰어요. 한 조각의 높이는 "위 − 아래". 모두 더하면 끝! // What is the area trapped between two curves? Slice it like bread. Each slice is as tall as top minus bottom. Add them all!
= x축과의 넓이 // Area with the x-axis
$ S = ∫[a, b] ∣f(x)∣ dx
+ x축 아래 부분은 적분하면 음수가 돼요. 넓이는 음수일 수 없으니 부호를 바꿔 더해요. // Below the axis the integral is negative. Area cannot be, so flip the sign and add.
= 두 곡선 사이 // Between two curves
$ S = ∫[a, b] (위 − 아래) dx // S = ∫[a, b] (top − bottom) dx
@ gr; -2.5,3.2,-1,7; D-1,2|P1,2|P1,0,0; P1,2; P1,0,0; p-1,1; p2,4 :: 위 y = x + 2, 아래 y = x^2 : −1부터 2까지 // Top y = x + 2, bottom y = x^2, from −1 to 2
- 두 식을 같다고 놓고 만나는 x를 구해요. // Set them equal to find where they meet.
- 사이의 x 하나를 넣어 어느 쪽이 위인지 확인해요. // Test one x between to see which is on top.
- 위 − 아래를 적분해요. // Integrate top minus bottom.
= 빠른 공식 // A shortcut
$ y = a(x − α)(x − β) 와 x축: S = {∣a∣(β − α)^3|6} // y = a(x − α)(x − β) with the x-axis: S = {∣a∣(β − α)^3|6}
? y = 4 − x^2 과 x축 사이의 넓이는? // Find the area between y = 4 − x^2 and the x-axis.
> 4 - x^2 = 0 → x = -2, 2
> 2∫[0, 2] (4 - x^2) dx = 2(8 - {8|3})
> {32|3}
^ 빠른 공식: {4^3|6} = {64|6} = {32|3}. 같아요! // Shortcut: {4^3|6} = {64|6} = {32|3}. The same!
? y = x^2 과 y = x + 2 사이의 넓이는? // Find the area between y = x^2 and y = x + 2.
> x^2 - x - 2 = 0 → x = -1, 2
> ∫[−1, 2] (x + 2 - x^2) dx = {10|3} - (−{7|6}) :: 위가 직선 // The line is on top
> {9|2}
? y = x^3 − x 와 x축으로 둘러싸인 넓이는? // Find the area enclosed by y = x^3 − x and the x-axis.
@ gr; -1.6,1.6,-1.2,1.2; F-1,0|1,0,-1,0; D0,1|P1,0,-1,0; P1,0,-1,0
> x(x + 1)(x - 1) = 0 → x = -1, 0, 1
> ∫[−1, 0] (x^3 - x) dx = {1|4}
> 오른쪽도 같은 넓이 → {1|2} || the right part has equal area → {1|2} :: 원점 대칭 // Symmetric about the origin
? 직선 y = mx 가 y = x^2 과 둘러싼 넓이가 {4|3} 일 때 양수 m은? // The line y = mx and y = x^2 enclose an area {4|3}. Find the positive m.
> x^2 = mx → x = 0, m
> {m^3|6} = {4|3} → m^3 = 8 :: 빠른 공식 // The shortcut
> m = 2
! ∫[−1, 1] (x^3 − x) dx = 0 이니 넓이 0 :: 위와 아래를 나누어 더한다 // The integral is 0, so the area is 0 :: Add the two parts separately
! 아래 − 위로 적분해 음수 :: 순서를 바꾼다 // Integrate bottom − top and get a negative :: Swap them
! 교점을 구하지 않고 구간을 짐작한다 :: 두 식을 같다고 놓고 푼다 // Guess the interval :: Solve for the meeting points
& y = x^2, x축, x = 3 사이 넓이는? :: 9 // Area of y = x^2, the x-axis and x = 3? :: 9
& y = x(x − 6)과 x축 사이 넓이는? :: {6^3|6} = 36 // Area between y = x(x − 6) and the axis? :: {6^3|6} = 36
& 두 곡선이 0, 2에서 만나고 위 − 아래 = 3이면? :: 6 // Curves meet at 0 and 2 with top − bottom = 3? :: 6
* 만나는 곳을 찾고 ∫(위 − 아래). // Find where they meet, then ∫(top − bottom).
# 속도와 거리
~ 집에서 학교로 가다 준비물을 두고 와 다시 집에 왔어요. 만보기는 2000보, 그런데 위치는 그대로 집! 만보기가 재는 것과 지도가 보여 주는 것은 달라요. // You set off for school, forget something, and walk back home. The step counter says 2000, yet you are where you started. The counter and the map measure different things!
= 두 가지 물음 // Two questions
$ 위치의 변화 = ∫[a, b] v(t) dt // change in position = ∫[a, b] v(t) dt
$ 움직인 거리 = ∫[a, b] ∣v(t)∣ dt // distance travelled = ∫[a, b] ∣v(t)∣ dt
@ gr; -0.3,3.4,-3,4.8; F0,2|-2,4; D2,3|P-2,4; P-2,4; p2,0 :: v = 4 − 2t : 앞으로 4, 뒤로 1 → 위치 +3, 거리 5 // v = 4 − 2t: forward 4, back 1 → position +3, distance 5
% 물음 ; 만보기? 지도? ; 계산 / 어디에 있나 ; 지도 ; 처음 위치 + ∫ v dt / 얼마나 걸었나 ; 만보기 ; ∫ ∣v∣ dt // question ; counter or map? ; compute / where is it? ; map ; start + ∫ v dt / how far did it go? ; counter ; ∫ ∣v∣ dt
= 푸는 순서 // Steps
- v = 0 인 때를 찾아요. 방향이 바뀌는 곳! // Find when v = 0: where it turns.
- 거기에서 구간을 나눠요. // Split the interval there.
- 위치는 그대로 더하고, 거리는 모두 양수로 고쳐 더해요. // For position add as they are; for distance make every part positive.
? v = 2t + 1 일 때 t = 0 부터 3까지 움직인 거리는? // v = 2t + 1. How far does it go from t = 0 to 3?
> v > 0 이므로 그대로 적분 || v > 0, so integrate directly
> [t^2 + t]⟨0, 3⟩ = 12
? v = 4 − 2t 일 때 t = 0 부터 3까지의 위치의 변화는? // v = 4 − 2t. Find the change in position from t = 0 to 3.
> [4t - t^2]⟨0, 3⟩ = 12 - 9
> 3
? 위에서 실제로 움직인 거리는? // How far did it actually travel?
> v = 0 → t = 2
> [4t - t^2]⟨0, 2⟩ = 4,  [4t - t^2]⟨2, 3⟩ = 3 - 4 = -1
> 4 + 1 = 5
? 위의 점이 다시 출발한 곳으로 돌아오는 때는? // When is that point back where it started?
> ∫[0, T] (4 - 2t) dt = 4T - T^2 = 0
> T(4 - T) = 0 → T = 4 :: T = 0 은 출발할 때 // T = 0 is the start
! 거리를 ∫ v dt 로 구한다 :: 뒤로 간 만큼 빼져 버린다. ∣v∣ // Distance = ∫ v dt :: Backward motion is subtracted; use ∣v∣
! 처음 위치를 잊는다 :: ∫ v dt 는 변화량. 처음 위치를 더한다 // Forget the starting position :: ∫ v dt is only the change
! v의 그래프가 내려가면 뒤로 간다 :: 부호를 본다. v > 0 이면 앞으로 // A falling v-graph means moving back :: Look at the sign: v > 0 is forwards
& v = 5로 4초 가면? :: 20 // v = 5 for 4 seconds? :: 20
& 위치 변화가 0인데 거리가 10이면? :: 5만큼 갔다가 돌아왔을 수 있다 // Change 0, distance 10? :: Perhaps out 5 and back 5
& x(0) = 2, ∫[0, 3] v dt = 7이면 x(3)은? :: 9 // x(0) = 2, ∫[0, 3] v dt = 7. x(3)? :: 9
* 위치는 ∫ v, 거리는 ∫ ∣v∣. // Position uses ∫ v, distance uses ∫ ∣v∣.`;
})(typeof window !== 'undefined' ? window : globalThis);
