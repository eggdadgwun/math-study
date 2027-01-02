/* AP Calculus 핵심 정리 페이지 (ap5~ap8). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.ap5 = `
# 부분분수
~ 레고 성을 통째로 옮기기는 힘들지만 블록으로 나누면 쉽죠. 복잡한 분수도 처음 만들어진 조각으로 되돌리면 적분이 쉬워져요. // A finished brick castle is hard to carry; loose bricks are easy. Take a complicated fraction back to its pieces and it is easy to integrate.
= 통분을 거꾸로 // Common denominators, backwards
$ {1|x(x + 1)} = {1|x} − {1|x + 1}
@ ex; {1|x} − {1|x + 1}; {(x + 1) − x|x(x + 1)}; {1|x(x + 1)} :: 위에서 아래로는 통분, 아래에서 위로가 부분분수 // Downwards: combining. Upwards: partial fractions
- 분모를 인수분해해요. // Factor the denominator.
- 인수마다 분수를 하나씩, 분자는 모르는 수 A, B로 써요. // One fraction per factor, with unknown A, B on top.
- 분모를 양쪽에 곱하고 A, B를 구해요. // Multiply by the denominator and find A, B.
= 분모의 모양에 따라 // By the shape of the denominator
% 분모 ; 나누는 꼴 / (x − 1)(x + 2) ; {A|x − 1} + {B|x + 2} / (x − 1)^2 ; {A|x − 1} + {B|(x − 1)^2} / x(x^2 + 1) ; {A|x} + {Bx + C|x^2 + 1} // denominator ; form / (x − 1)(x + 2) ; {A|x − 1} + {B|x + 2} / (x − 1)^2 ; {A|x − 1} + {B|(x − 1)^2} / x(x^2 + 1) ; {A|x} + {Bx + C|x^2 + 1}
+ AP BC 시험에는 첫째 줄, 서로 다른 일차식의 곱만 나와요. // The AP BC exam only uses the first row: different linear factors.
= 분자가 크면 먼저 나눗셈 // Top too big? Divide first
@ ex; {7|3} = 2 + {1|3}; {x^2|x^2 − 1} = 1 + {1|x^2 − 1} :: 가분수를 대분수로 바꾸는 것과 똑같다 // Just like turning an improper fraction into a mixed number
? {1|x − 1} + {2|x + 3} 을 하나로 합치면? // Combine {1|x − 1} + {2|x + 3}.
> {(x + 3) + 2(x − 1)|(x − 1)(x + 3)}
> {3x + 1|(x − 1)(x + 3)}
? {5|x(x + 5)} 를 나누세요. // Split {5|x(x + 5)}.
> 5 = A(x + 5) + Bx
> x = 0 → A = 1,  x = −5 → B = −1
> {1|x} − {1|x + 5}
? {x^2|x^2 − 1} 은 어떻게 시작할까요? // How do you start on {x^2|x^2 − 1}?
> 차수가 같다 → 먼저 나눈다 || same degree → divide first
> 1 + {1|x^2 − 1}
> {1|(x − 1)(x + 1)} 만 나눈다 || then split {1|(x − 1)(x + 1)}
? {2x^2 + 3x − 1|x(x + 1)} 을 나누세요. // Split {2x^2 + 3x − 1|x(x + 1)}.
> 2(x^2 + x) + x − 1 → 2 + {x − 1|x(x + 1)} :: 먼저 나눗셈 // Division first
> x − 1 = A(x + 1) + Bx → A = −1, B = 2
> 2 − {1|x} + {2|x + 1}
^ x = 1 : {4|2} = 2,  2 − 1 + 1 = 2
! {1|x(x + 1)} = {1|x} + {1|x + 1} :: 합치면 분자가 2x + 1 이 된다 // {1|x(x + 1)} = {1|x} + {1|x + 1} :: That combines to 2x + 1 on top
! 차수를 보지 않고 나눈다 :: 분자가 크거나 같으면 나눗셈부터 // Splitting without checking degrees :: Divide first if the top is as big
! x^2 + 1 도 일차식 둘로 나눈다 :: 실수에서는 인수분해되지 않는다 // Splitting x^2 + 1 into linear factors :: It does not factor over the reals
& {1|x} + {1|x − 1}을 합친 분자는? :: 2x − 1 // Top of {1|x} + {1|x − 1} combined? :: 2x − 1
& x² − 4를 인수분해하면? :: (x − 2)(x + 2) // Factor x² − 4. :: (x − 2)(x + 2)
& {x³|x² − 1}은 먼저 무엇을? :: 나눗셈 // First step for {x³|x² − 1}? :: Division
* 통분을 거꾸로: 인수마다 분수 하나씩. // Common denominators in reverse: one fraction per factor.
# 가리기 방법
~ 까꿍 놀이처럼 손으로 가리기만 하면 답이 나오는 마술! 그런데 마술에는 비밀이 있죠. 왜 되는지까지 알면 진짜 마술사예요. // Peekaboo! Cover part of a fraction with your hand and the answer appears. Know why it works and you are a real magician.
= 손으로 가리고 넣기 // Cover and substitute
$ {5x + 1|(x − 1)(x + 2)} = {A|x − 1} + {B|x + 2}
- A를 구하려면 (x − 1)을 가려요. // For A, cover (x − 1).
- 가린 것을 0으로 만드는 x = 1 을 남은 식에 넣어요: {5 + 1|1 + 2} = 2 // Put x = 1, which makes it 0, in what is left: {5 + 1|1 + 2} = 2.
- B는 (x + 2)를 가리고 x = −2: {−10 + 1|−2 − 1} = 3 // For B cover (x + 2), x = −2: {−10 + 1|−2 − 1} = 3.
= 마술의 비밀 // The secret
@ ex; 5x + 1 = A(x + 2) + B(x − 1); x = 1 → 6 = 3A; x = −2 → −9 = −3B :: 한쪽 묶음을 0으로 만들면 글자 하나만 남는다 // Make one bracket 0 and one letter is left
= 언제 쓸 수 있나 // When it works
% 분모 ; 가리기 / (x − 1)(x + 2) ; 된다 / x(x − 1)(x + 2) ; 된다. 세 번 가린다 / (x − 1)^2 ; 그대로는 안 된다 / x^2 + 1 ; 안 된다 // denominator ; cover-up? / (x − 1)(x + 2) ; yes / x(x − 1)(x + 2) ; yes, three times / (x − 1)^2 ; not directly / x^2 + 1 ; no
? {7x − 1|(x − 1)(x + 1)} 의 A와 B는? // Find A and B for {7x − 1|(x − 1)(x + 1)}.
> x = 1 : {7 − 1|1 + 1} = 3
> x = −1 : {−7 − 1|−1 − 1} = 4
> A = 3, B = 4
? {x + 10|(x − 2)(x + 4)} 를 나누세요. // Split {x + 10|(x − 2)(x + 4)}.
> x = 2 : {12|6} = 2
> x = −4 : {6|−6} = −1
> {2|x − 2} − {1|x + 4}
? {6|x(x − 1)(x + 2)} 의 {A|x} 에서 A는? // For {6|x(x − 1)(x + 2)}, find A in {A|x}.
> x를 가리고 x = 0 || cover x and put x = 0
> {6|(−1)(2)}
> −3
? {x^2 + 5|(x − 1)(x + 1)(x + 2)} 를 모두 나누세요. // Split {x^2 + 5|(x − 1)(x + 1)(x + 2)} fully.
> x = 1 : {6|2 × 3} = 1
> x = −1 : {6|(−2)(1)} = −3
> x = −2 : {9|(−3)(−1)} = 3
> {1|x − 1} − {3|x + 1} + {3|x + 2}
^ x = 0 : {5|−2} = −2.5,  −1 − 3 + 1.5 = −2.5
! (x − 1)을 가리고 x = −1 을 넣는다 :: 0이 되는 수는 1 // Covering (x − 1) and using x = −1 :: It is 0 at x = 1
! 가린 것도 0으로 계산한다 :: 가린 것은 빼고 나머지만 // Counting the covered factor as 0 :: Use only what is left
! 2x + 1 이 있을 때 x = 1 :: 0이 되는 수는 −{1|2} // For 2x + 1 use x = 1 :: It is 0 at −{1|2}
& {4|(x − 1)(x + 3)}의 {A|x − 1}에서 A는? :: 1 // A in {A|x − 1} for {4|(x − 1)(x + 3)}? :: 1
& {x|(x − 2)(x − 3)}의 {B|x − 3}에서 B는? :: 3 // B in {B|x − 3} for {x|(x − 2)(x − 3)}? :: 3
& x + 5를 가리면 x에 넣을 수는? :: −5 // Cover x + 5: use x =? :: −5
* 가린 인수를 0으로 만드는 수를 남은 식에 넣는다. // Put in the number that makes the covered factor 0.
# 부분분수로 적분하기
~ 큰 피자는 한입에 못 먹지만 조각내면 술술! 분수도 조각내면 하나하나가 ln이 되어 바로 적분돼요. // You cannot swallow a whole pizza, but slices go down easily! Cut the fraction and each slice integrates to a ln.
= 조각은 모두 ln // Every piece is a ln
$ ∫ {A|x − a} dx = A ln∣x − a∣ + C
- 분모가 일차식이면 답은 ln이에요. // A linear denominator gives a ln.
- x 앞에 수가 있으면 나누어요: ∫ {1|2x + 1} dx = {1|2} ln∣2x + 1∣ + C // Divide by the coefficient of x: ∫ {1|2x + 1} dx = {1|2} ln∣2x + 1∣ + C.
= 네 걸음 // Four steps
@ ex; {1|x(x + 1)}; {1|x} − {1|x + 1}; ln∣x∣ − ln∣x + 1∣; ln∣{x|x + 1}∣ + C :: 나누기 → 적분 → 로그 합치기 // Split → integrate → join the logs
= 어느 방법을 쓸까 // Which method?
% 적분 ; 방법 / ∫ {2x|x^2 − 1} dx ; 치환: 위가 아래의 미분 → ln∣x^2 − 1∣ / ∫ {1|x^2 − 1} dx ; 부분분수 / ∫ {1|x^2 + 1} dx ; arctan x // integral ; method / ∫ {2x|x^2 − 1} dx ; substitution: top is the derivative → ln∣x^2 − 1∣ / ∫ {1|x^2 − 1} dx ; partial fractions / ∫ {1|x^2 + 1} dx ; arctan x
+ 부분분수부터 시작하기 전에 "위가 아래의 미분인가?"를 먼저 확인하면 시간을 아낄 수 있어요. // Before splitting, check whether the top is the derivative of the bottom. It saves time.
? ∫ {1|x(x + 1)} dx 는? // Find ∫ {1|x(x + 1)} dx.
> ∫ ({1|x} − {1|x + 1}) dx
> ln∣x∣ − ln∣x + 1∣ + C
> ln∣{x|x + 1}∣ + C
? ∫[2, 3] {2|x^2 − 1} dx 는? // Find ∫[2, 3] {2|x^2 − 1} dx.
> {2|(x − 1)(x + 1)} = {1|x − 1} − {1|x + 1}
> [ln {x − 1|x + 1}]⟨2, 3⟩ = ln {1|2} − ln {1|3}
> ln {3|2}
? ∫ {7x − 1|(x − 1)(x + 1)} dx 는? // Find ∫ {7x − 1|(x − 1)(x + 1)} dx.
> {3|x − 1} + {4|x + 1}
> 3 ln∣x − 1∣ + 4 ln∣x + 1∣ + C
? 로지스틱 {dy|dt} = y(1 − y), y(0) = {1|2} 을 푸세요. // Solve the logistic {dy|dt} = y(1 − y), y(0) = {1|2}.
> {1|y(1 − y)} = {1|y} + {1|1 − y}
> ln y − ln(1 − y) = t + C :: {1|1 − y} 의 적분은 −ln(1 − y) // {1|1 − y} integrates to −ln(1 − y)
> {y|1 − y} = Ae^t,  t = 0 → A = 1
> y = {e^t|1 + e^t}
! ∫ {1|1 − x} dx = ln∣1 − x∣ :: x 앞이 −1이라 −ln∣1 − x∣ // ∫ {1|1 − x} dx = ln∣1 − x∣ :: The coefficient is −1: −ln∣1 − x∣
! 절댓값을 빼먹는다 :: ln 안은 양수라야 한다 // Dropping the absolute value :: ln needs a positive inside
! ln a − ln b = ln(a − b) :: ln {a|b} // ln a − ln b = ln(a − b) :: ln {a|b}
& ∫ {3|x + 2} dx는? :: 3 ln∣x + 2∣ + C // ∫ {3|x + 2} dx? :: 3 ln∣x + 2∣ + C
& ∫ {1|3x} dx는? :: {1|3} ln∣x∣ + C // ∫ {1|3x} dx? :: {1|3} ln∣x∣ + C
& ln 6 − ln 2는? :: ln 3 // ln 6 − ln 2? :: ln 3
* 조각내면 모두 ln, 마지막에 로그를 합친다. // Cut it up, get ln from each, then join the logs.
# 이상적분
~ 끝없이 긴 담장에 페인트를 칠한다면 페인트도 끝없이 필요할까요? 담장이 빠르게 낮아지면 페인트 한 통으로도 충분해요! // Painting an endless fence takes endless paint, right? Not if it gets low quickly enough: one tin may do!
= ∞는 수가 아니라서 // ∞ is not a number
$ ∫[1, ∞] f(x) dx = lim (t→∞) ∫[1, t] f(x) dx
@ gr; -0.4,6,-0.2,1.6; D1,4|I1,2|P0; I1,2; V1; V4; g1,1; p4,0.063 :: y = {1|x^2} 아래를 t까지 자른 뒤 (여기서는 t = 4) t를 멀리 보낸다 // Cut the area under y = {1|x^2} at t, here t = 4, then push t away
- ∞ 자리에 t를 써서 보통의 정적분을 해요. // Write t for ∞ and do an ordinary integral.
- t → ∞ 의 극한을 구해요. // Take the limit as t → ∞.
- 유한한 값이면 수렴, 아니면 발산! // A finite value: it converges. Otherwise it diverges!
= 끝없이 길어도 넓이는 1 // Endless, yet area 1
@ tb; t,2,10,100,1000/넓이//area,0.5,0.9,0.99,0.999 :: ∫[1, t] {1|x^2} dx = 1 − {1|t} → 1
= 양쪽 다 끝이 없으면 // Endless on both sides
$ ∫[−∞, ∞] f(x) dx = ∫[−∞, 0] f(x) dx + ∫[0, ∞] f(x) dx
+ 두 개로 나누어 따로 구해요. 하나라도 발산하면 전체가 발산이에요. // Split in two and do each. If either diverges, the whole diverges.
? ∫[1, ∞] {1|x^3} dx 는? // Find ∫[1, ∞] {1|x^3} dx.
> [−{1|2x^2}]⟨1, t⟩ = {1|2} − {1|2t^2}
> t → ∞
> {1|2}
? ∫[0, ∞] e^(−x) dx 는? // Find ∫[0, ∞] e^(−x) dx.
> [−e^(−x)]⟨0, t⟩ = 1 − e^(−t)
> t → ∞ : e^(−t) → 0
> 1
? ∫[1, ∞] {1|x} dx 는? // Find ∫[1, ∞] {1|x} dx.
> [ln x]⟨1, t⟩ = ln t
> ln t → ∞
> 발산 || diverges
? ∫[0, ∞] xe^(−x) dx 는? // Find ∫[0, ∞] xe^(−x) dx.
> 부분적분: −xe^(−x) + ∫ e^(−x) dx = −xe^(−x) − e^(−x) || by parts: −xe^(−x) + ∫ e^(−x) dx = −xe^(−x) − e^(−x)
> 0에서 t까지: −te^(−t) − e^(−t) + 1 || from 0 to t: −te^(−t) − e^(−t) + 1
> te^(−t) → 0 :: 로피탈 정리 // L’Hospital’s Rule
> 1
! ∞를 그냥 넣는다 :: t를 넣고 극한을 쓴다 // Substituting ∞ :: Use t and a limit
! 함수가 0으로 가면 넓이는 유한 :: {1|x} 은 0으로 가도 발산 // If f goes to 0 the area is finite :: {1|x} goes to 0 yet diverges
! ∞ − ∞ = 0 으로 지운다 :: 나누어 따로 수렴해야 한다 // Cancelling ∞ − ∞ = 0 :: Each half must converge
& ∫[1, ∞] {1|x²} dx는? :: 1 // ∫[1, ∞] {1|x²} dx? :: 1
& ∫[0, ∞] e^(−2x) dx는? :: {1|2} // ∫[0, ∞] e^(−2x) dx? :: {1|2}
& ∫[0, ∞] 1 dx는? :: 발산 // ∫[0, ∞] 1 dx? :: Diverges
* ∞ 대신 t, 마지막에 극한. 유한하면 수렴. // t in place of ∞, then the limit. Finite means convergent.
# p 로 판단하기
~ {1|x} 과 {1|x^2}. 거의 쌍둥이처럼 생겼는데 하나는 넓이가 끝없고 하나는 딱 1이에요. 운명을 가르는 숫자는 바로 지수 p! // {1|x} and {1|x^2} look like twins, yet one has endless area and the other exactly 1. The number that decides their fate is the power p!
= 갈림길은 p = 1 // The fork is at p = 1
$ ∫[1, ∞] {1|x^p} dx = {1|p − 1} (p > 1)
@ gr; -0.3,5,-0.2,2.2; I1,1; I1,2; p1,1 :: 파랑 {1|x}: 넓이가 끝없다. 빨강 {1|x^2}: 넓이 1. 빨리 내려앉아야 수렴! // Blue {1|x}: endless area. Red {1|x^2}: area 1. It must sink fast enough!
% 구간 ; p < 1 ; p = 1 ; p > 1 / 1부터 ∞까지 ; 발산 ; 발산 ; 수렴 / 0부터 1까지 ; 수렴 ; 발산 ; 발산 // interval ; p < 1 ; p = 1 ; p > 1 / 1 to ∞ ; diverges ; diverges ; converges / 0 to 1 ; converges ; diverges ; diverges
= 왜 0 근처에서는 거꾸로일까 // Why it reverses near 0
+ 1보다 작은 수는 제곱할수록 더 작아져요. 그래서 0 근처에서는 p가 클수록 {1|x^p} 이 더 높이 치솟아요. 멀리서는 p가 클수록 더 빨리 낮아지고요. // Numbers below 1 shrink when raised to powers, so near 0 a big p makes {1|x^p} shoot higher; far away a big p makes it sink faster.
= 견주어 보기 // Comparing
- 수렴하는 것보다 작으면 수렴 // Below something that converges: converges.
- 발산하는 것보다 크면 발산 // Above something that diverges: diverges.
- 큰 x에서는 가장 센 항만 봐도 돼요: {x|x^3 + 5} 는 {1|x^2} 처럼 행동해요. // For large x only the strongest terms matter: {x|x^3 + 5} behaves like {1|x^2}.
? ∫[1, ∞] {1|√(x)} dx 는 수렴할까요? // Does ∫[1, ∞] {1|√(x)} dx converge?
> p = {1|2} ≤ 1
> 발산 || diverges
? ∫[1, ∞] {1|x^(1.01)} dx 는? // And ∫[1, ∞] {1|x^(1.01)} dx?
> p = 1.01 > 1 → 수렴 || p = 1.01 > 1 → converges
> {1|0.01} = 100
? ∫[1, ∞] {1|x^2 + 1} dx 는? // And ∫[1, ∞] {1|x^2 + 1} dx?
> {1|x^2 + 1} < {1|x^2} → 수렴 || {1|x^2 + 1} < {1|x^2} → converges
> [arctan x]⟨1, ∞⟩ = {π|2} − {π|4}
> {π|4}
? ∫[2, ∞] {1|x(ln x)^2} dx 는? // Find ∫[2, ∞] {1|x(ln x)^2} dx.
> u = ln x, du = {1|x} dx
> ∫[ln 2, ∞] {1|u^2} du :: 치환하면 p = 2 // After substituting, p = 2
> {1|ln 2} :: 약 1.44 // About 1.44
! p = 1 이면 수렴 :: 발산한다. ln t → ∞ // p = 1 converges :: It diverges: ln t → ∞
! 0부터 1까지도 p > 1 이면 수렴 :: 거꾸로 p < 1 // From 0 to 1, p > 1 converges :: The reverse: p < 1
! 수렴하는 것보다 크면 발산 :: 그것만으로는 알 수 없다 // Above a convergent one means divergent :: That tells you nothing
& ∫[1, ∞] {1|x⁴} dx는? :: {1|3} // ∫[1, ∞] {1|x⁴} dx? :: {1|3}
& ∫[0, 1] {1|x²} dx는? :: 발산 // ∫[0, 1] {1|x²} dx? :: Diverges
& ∫[1, ∞] {1|x + 5} dx는? :: 발산 // ∫[1, ∞] {1|x + 5} dx? :: Diverges
* 멀리 갈 때는 p > 1, 0 근처에서는 p < 1 일 때 수렴. // Converges for p > 1 far out, for p < 1 near 0.
# 끝에서 치솟는 함수
~ 하늘 끝까지 닿는 탑인데 넓이는 겨우 2! 위로 갈수록 바늘처럼 가늘어지기 때문이에요. 단, 구간 가운데에 숨은 탑은 놓치기 쉬워요. 조심! // A tower to the sky with an area of just 2, because it thins to a needle. But a tower hidden mid-interval is easily missed. Watch out!
= 벽에서 조금 떨어져 시작 // Start a little away from the wall
$ ∫[0, 1] {1|√(x)} dx = lim (t→0+) ∫[t, 1] {1|√(x)} dx = 2
@ gr; -0.3,2.2,-0.3,4.5; I1,0.5; V1; g1,1 :: 0에 가까울수록 끝없이 높지만 점점 가늘어진다 // Endlessly high near 0, but ever thinner
- 문제되는 끝을 t로 바꿔요. // Replace the troublesome end by t.
- 적분하고, t를 그 끝으로 보내요. // Integrate, then send t to that end.
= 숨은 탑 찾기 // Find the hidden tower
@ gr; -2.2,2.2,-0.6,5; I1,2; V-1; V1; g-1,1; g1,1 :: y = {1|x^2} 은 구간 [−1, 1] 한가운데서 끝없이 치솟는다 // y = {1|x^2} shoots up in the middle of [−1, 1]
- 적분하기 전에 분모가 0이 되는 x가 구간 안에 있는지 꼭 확인! // Before integrating, look for an x in the interval that makes the denominator 0!
- 있으면 그 점에서 둘로 나누어요. // If there is one, split there.
- 둘 다 수렴해야 수렴이에요. // Both parts must converge.
= 이상적분인지 알아보기 // Is it improper?
% 적분 ; 이상적분? / ∫[1, 2] {1|x} dx ; 아니다 / ∫[0, 2] {1|x} dx ; 그렇다 (끝에서) / ∫[0, 3] {1|x − 1} dx ; 그렇다 (가운데 x = 1) // integral ; improper? / ∫[1, 2] {1|x} dx ; no / ∫[0, 2] {1|x} dx ; yes, at an end / ∫[0, 3] {1|x − 1} dx ; yes, inside at x = 1
? ∫[0, 1] {1|√(x)} dx 는? // Find ∫[0, 1] {1|√(x)} dx.
> [2√(x)]⟨t, 1⟩ = 2 − 2√(t)
> t → 0+
> 2
? ∫[0, 1] {1|x} dx 는? // Find ∫[0, 1] {1|x} dx.
> [ln x]⟨t, 1⟩ = −ln t
> t → 0+ : ∞
> 발산 || diverges
? ∫[−1, 1] {1|x^2} dx = −2 라는 계산은 왜 틀렸을까요? // Why is ∫[−1, 1] {1|x^2} dx = −2 wrong?
> 양수의 넓이가 음수일 수 없다 || a positive function cannot have negative area
> x = 0 에서 치솟는다 → 둘로 나눈다 || it blows up at x = 0 → split
> ∫[0, 1] {1|x^2} dx 가 발산 → 전체도 발산 || ∫[0, 1] {1|x^2} dx diverges → so does the whole
? ∫[0, 2] {1|(x − 1)^(2/3)} dx 는? // Find ∫[0, 2] {1|(x − 1)^(2/3)} dx.
> x = 1 에서 치솟는다. 적분하면 3(x − 1)^(1/3) || it blows up at x = 1; the integral is 3(x − 1)^(1/3)
> 0부터 1: 0 − (−3) = 3,  1부터 2: 3 − 0 = 3 || 0 to 1: 0 − (−3) = 3,  1 to 2: 3 − 0 = 3
> 6 :: 둘 다 수렴 // Both converge
! 구간 안을 살피지 않고 바로 적분 :: 분모가 0인 곳부터 찾는다 // Integrating without looking inside :: First find where the denominator is 0
! 한쪽이 ∞, 한쪽이 −∞ 면 0 :: 발산이다 // One side ∞, the other −∞ gives 0 :: It diverges
! 높이가 무한하면 넓이도 무한 :: 아주 가늘면 유한할 수 있다 // Infinite height, infinite area :: If thin enough it is finite
& ∫[0, 4] {1|√(x)} dx는? :: 4 // ∫[0, 4] {1|√(x)} dx? :: 4
& ∫[0, 3] {1|x − 2} dx에서 살필 곳은? :: x = 2 // Danger point of ∫[0, 3] {1|x − 2} dx? :: x = 2
& ∫[0, 1] ln x dx는? :: −1 // ∫[0, 1] ln x dx? :: −1
* 치솟는 곳을 먼저 찾아 나누고, 극한으로 다가간다. // Find where it blows up, split there, and approach by limits.`;

  W.ap6 = `
# 매개변수
~ 보물 지도에 길만 그려져 있으면 "언제 어디 있는지"는 몰라요. 시계를 든 매개변수 t는 길과 시간을 함께 알려 줘요. // A treasure map shows the path but not when you are where. A parameter t carries a clock: it tells path and time together.
= 시간마다 자리 하나 // One place for each time
$ x = t^2,  y = t^3
@ tb; t,−1,0,1,2/x = t^2,1,0,1,4/y = t^3,−1,0,1,8 :: 시간마다 x와 y를 따로 계산해 점을 찍는다 // Work out x and y separately for each time and plot
@ gr; -4,4,-1,6; P1,2,1; p-1,0; p0,1; p1,4 :: x = t − 1, y = t^2 이 그리는 길 y = (x + 1)^2. 점은 t = 0, 1, 2 일 때 // x = t − 1, y = t^2 traces y = (x + 1)^2; the dots are t = 0, 1, 2
= t 없애기 // Removing t
- 한 식을 t에 대해 풀어 다른 식에 넣어요. // Solve one equation for t and put it in the other.
- cos과 sin이 있으면 cos^2 t + sin^2 t = 1 을 써요. // With cos and sin use cos^2 t + sin^2 t = 1.
- x나 y의 범위를 확인해요. t를 없애면 범위가 사라져 보이거든요. // Check the range of x and y, which gets lost with t.
= 자주 만나는 길 // Common paths
% 매개변수 ; 길 / x = a + pt, y = b + qt ; 직선, 방향 (p, q) / x = r cos t, y = r sin t ; 원 / x = a cos t, y = b sin t ; 타원 // parameters ; path / x = a + pt, y = b + qt ; line, direction (p, q) / x = r cos t, y = r sin t ; circle / x = a cos t, y = b sin t ; ellipse
? x = t − 1, y = t^2 일 때 t = 3 의 위치는? // x = t − 1, y = t^2: where is it at t = 3?
> x = 3 - 1 = 2
> y = 3^2 = 9
> (2, 9)
? x = 2t, y = 4t^2 에서 t를 없애면? // Remove t from x = 2t, y = 4t^2.
> t = {x|2}
> y = 4({x|2})^2 = 4 × {x^2|4}
> y = x^2
? x = 2 cos t, y = 3 sin t 는 어떤 곡선? // What curve is x = 2 cos t, y = 3 sin t?
> cos t = {x|2},  sin t = {y|3}
> {x^2|4} + {y^2|9} = 1
> 타원 || an ellipse
? 두 점이 x = t, y = t^2 과 x = 2t − 1, y = 3t − 2 로 움직입니다. 두 점은 부딪칠까요? // Two points move by x = t, y = t^2 and x = 2t − 1, y = 3t − 2. Do they collide?
> x가 같을 때: t = 2t − 1 → t = 1 || equal x: t = 2t − 1 → t = 1
> t = 1 : y = 1, y = 3 − 2 = 1 → 같다 || t = 1 : y = 1, y = 3 − 2 = 1 → equal
> t = 1 에 (1, 1)에서 부딪친다 || they collide at (1, 1) when t = 1
! 길이 만나면 부딪친다 :: 같은 시각이어야 한다 // Paths that cross mean a collision :: It must be at the same time
! t가 축에 나타난다 :: 축은 x와 y뿐, t는 점에 적는다 // t is on an axis :: The axes are x and y; t labels the points
! x = t^2 의 길에 x < 0 도 있다 :: x ≥ 0 만 // x = t^2 reaches x < 0 :: Only x ≥ 0
& x = 3t, y = t + 1에서 t = 2의 위치는? :: (6, 3) // x = 3t, y = t + 1 at t = 2? :: (6, 3)
& x = cos t, y = sin t의 길은? :: 반지름 1인 원 // Path of x = cos t, y = sin t? :: Circle of radius 1
& x = t, y = 2t에서 t를 없애면? :: y = 2x // Remove t: x = t, y = 2t. :: y = 2x
* x와 y를 모두 t로: 길과 시간을 함께 적는다. // Both x and y in t: path and time together.
# 곡선의 기울기
~ 케이블카가 1초에 옆으로 2 m, 위로 1 m 가면 기울기는? {1|2}이죠. 시간은 저절로 사라져요. 매개변수 곡선의 기울기가 바로 이거예요. // A cable car goes 2 m across and 1 m up each second. Its slope is {1|2}, and the time drops out. That is the slope of a parametric curve.
= 세로 빠르기 ÷ 가로 빠르기 // Up rate ÷ across rate
$ {dy|dx} = {dy/dt|dx/dt}
@ rt; x′; y′; √(x′² + y′²); θ :: 속도의 가로와 세로. 기울기 = {y′|x′} // The across and up parts of the velocity: slope = {y′|x′}
% 조건 ; 접선 / y′(t) = 0, x′(t) ≠ 0 ; 가로로 눕는다 / x′(t) = 0, y′(t) ≠ 0 ; 세로로 선다 / 둘 다 0 ; 더 살펴본다 (극한) // condition ; tangent / y′(t) = 0, x′(t) ≠ 0 ; horizontal / x′(t) = 0, y′(t) ≠ 0 ; vertical / both 0 ; look closer, with a limit
= 두 번 미분 // The second derivative
$ {d^2 y|dx^2} = {d|dt}({dy|dx}) ÷ {dx|dt}
- 먼저 {dy|dx} 를 t의 식으로 구해요. // First find {dy|dx} in terms of t.
- 그것을 t로 미분해요. // Differentiate that in t.
- 또 한 번 {dx|dt} 로 나눠요! 이 마지막을 많이 빼먹어요. // Divide by {dx|dt} once more! Many forget this last step.
= 접선의 식 // The tangent line
- 그 t에서 점 (x, y)와 기울기 m을 구해 y − y₁ = m(x − x₁) 에 넣어요. // At that t find the point and slope m, and use y − y₁ = m(x − x₁).
? x = t^2 + 1, y = t^3 − t 일 때 t = 2 에서의 기울기는? // x = t^2 + 1, y = t^3 − t: find the slope at t = 2.
> x′ = 2t = 4,  y′ = 3t^2 − 1 = 11
> {11|4}
? 위 곡선에 가로 접선이 생기는 t는? // For which t does that curve have a horizontal tangent?
> 3t^2 − 1 = 0
> t = ±{1|√(3)} :: 이때 x′ = 2t 는 0이 아니다 // And x′ = 2t is not 0 there
? x = t^2, y = t^3 일 때 {d^2 y|dx^2} 은? // x = t^2, y = t^3: find {d^2 y|dx^2}.
> {dy|dx} = {3t^2|2t} = {3t|2}
> t로 미분: {3|2} || in t: {3|2}
> {3|2} ÷ 2t = {3|4t}
? x = 2 cos t, y = 3 sin t 의 t = {π|4} 에서 접선의 식은? // Find the tangent to x = 2 cos t, y = 3 sin t at t = {π|4}.
> 점: (√(2), {3√(2)|2}) || point: (√(2), {3√(2)|2})
> 기울기: {3 cos t|−2 sin t} = −{3|2} || slope: {3 cos t|−2 sin t} = −{3|2}
> y = −{3|2}(x − √(2)) + {3√(2)|2} = −{3|2}x + 3√(2)
! {x′|y′} :: 세로가 위: {y′|x′} // {x′|y′} :: Up goes on top: {y′|x′}
! {d^2 y|dx^2} = {y″|x″} :: {dy|dx} 를 t로 미분하고 x′ 으로 나눈다 // {d^2 y|dx^2} = {y″|x″} :: Differentiate {dy|dx} in t, then divide by x′
! t = 2 를 x 자리에 넣는다 :: t = 2 의 점을 먼저 구한다 // Using t = 2 as x :: First find the point at t = 2
& x′ = 5, y′ = 10이면 기울기는? :: 2 // x′ = 5, y′ = 10: slope? :: 2
& x = t², y = t의 t = 0에서 접선은? :: 세로 // Tangent of x = t², y = t at t = 0? :: Vertical
& x = 3t, y = t²의 {dy|dx}는? :: {2t|3} // {dy|dx} for x = 3t, y = t²? :: {2t|3}
* 기울기는 세로 빠르기 ÷ 가로 빠르기, 두 번째는 한 번 더 나눈다. // Slope: up rate ÷ across rate; for the second derivative divide once more.
# 속력과 길이
~ 드론이 동쪽으로 초속 3 m, 북쪽으로 초속 4 m로 동시에 날면 실제 빠르기는 7이 아니라 5! 피타고라스가 하늘에서도 일해요. // A drone flies 3 m/s east and 4 m/s north at once. Its real speed is not 7 but 5! Pythagoras works in the sky too.
= 속력은 빗변 // Speed is the hypotenuse
$ 속력 = √((x′)^2 + (y′)^2) // speed = √((x′)^2 + (y′)^2)
@ rt; 3; 4; 5 :: 가로 빠르기 3, 세로 빠르기 4, 속력 5 // Across 3, up 4, speed 5
% 말 ; 식 ; 종류 / 속도 ; (x′, y′) ; 벡터 (방향이 있다) / 속력 ; √((x′)^2 + (y′)^2) ; 수 (크기만) / 가속도 ; (x″, y″) ; 벡터 // word ; formula ; kind / velocity ; (x′, y′) ; vector, has direction / speed ; √((x′)^2 + (y′)^2) ; number, size only / acceleration ; (x″, y″) ; vector
= 움직인 길이 // Length travelled
$ L = ∫[a, b] √((x′)^2 + (y′)^2) dt
- 짧은 시간 동안 간 거리는 속력 × dt // In a short time the distance is speed × dt.
- 모두 더하면 움직인 전체 길이! // Add it all up: the total distance!
+ y = f(x) 꼴이면 x = t 로 놓아 L = ∫[a, b] √(1 + (f′(x))^2) dx 가 돼요. 같은 공식이에요. // For y = f(x), put x = t and get L = ∫[a, b] √(1 + (f′(x))^2) dx: the same formula.
= 자리의 변화와 움직인 거리 // Change of place, distance
+ 운동장 한 바퀴를 돌면 움직인 거리는 400 m, 자리의 변화는 0! 거리는 속력을, 자리의 변화는 속도를 적분해요. // One lap: distance 400 m, change of place 0! Integrate speed for distance and velocity for change of place.
? 속도가 (6, 8)일 때 속력은? // The velocity is (6, 8). Find the speed.
> √(6^2 + 8^2) = √(100)
> 10
? x = 5 cos t, y = 5 sin t 의 0 ≤ t ≤ π 까지의 길이는? // Find the length of x = 5 cos t, y = 5 sin t for 0 ≤ t ≤ π.
> 속력 = √(25 sin^2 t + 25 cos^2 t) = 5 || speed = √(25 sin^2 t + 25 cos^2 t) = 5
> ∫[0, π] 5 dt = 5π :: 반지름 5인 반원의 둘레 // Half the rim of a circle of radius 5
? x = t^2, y = {2|3}t^3 의 0 ≤ t ≤ 1 길이의 식은? // Set up the length of x = t^2, y = {2|3}t^3 for 0 ≤ t ≤ 1.
> x′ = 2t,  y′ = 2t^2
> √(4t^2 + 4t^4) = 2t√(1 + t^2)
> ∫[0, 1] 2t√(1 + t^2) dt
? 속도가 (2t, 3)인 점이 t = 0 에 (1, 2)에 있었습니다. t = 2 의 자리와 속력은? // A point has velocity (2t, 3) and is at (1, 2) when t = 0. Find its place and speed at t = 2.
> x = 1 + ∫[0, 2] 2t dt = 1 + 4 = 5
> y = 2 + ∫[0, 2] 3 dt = 2 + 6 = 8 → (5, 8) :: 처음 자리를 더한다 // Add the starting place
> 속력 = √(4^2 + 3^2) = 5 || speed = √(4^2 + 3^2) = 5
! 속력 = x′ + y′ :: 피타고라스로 // Speed = x′ + y′ :: Use Pythagoras
! √(a^2 + b^2) = a + b :: 3과 4면 7이 아니라 5 // √(a^2 + b^2) = a + b :: With 3 and 4 it is 5, not 7
! 처음 자리를 더하지 않는다 :: 적분은 변한 양만 준다 // Forgetting the start :: The integral gives only the change
& 속도 (−3, 4)의 속력은? :: 5 // Speed for velocity (−3, 4)? :: 5
& 속력이 늘 2면 7초 동안 간 거리는? :: 14 // Constant speed 2 for 7 s: distance? :: 14
& x = 3t, y = 4t, 0 ≤ t ≤ 2의 길이는? :: 10 // Length of x = 3t, y = 4t, 0 ≤ t ≤ 2? :: 10
* 속력은 피타고라스, 길이는 속력의 적분. // Speed by Pythagoras, length by integrating speed.
# 극좌표
~ "여기서 북동쪽으로 100 m!" 배와 비행기는 이렇게 길을 말해요. 방향과 거리, 이 두 가지가 극좌표예요. // “100 m north-east of here!” Ships and planes talk like this. A direction and a distance: those are polar coordinates.
= 거리와 각 // Distance and angle
$ x = r cos θ,  y = r sin θ
@ rt; x; y; r; θ :: 극좌표 (r, θ)와 직교좌표 (x, y)를 잇는 직각삼각형 // The right triangle joining (r, θ) and (x, y)
$ r^2 = x^2 + y^2,  tan θ = {y|x}
= 바꾸는 법 // Changing over
% 방향 ; 하는 일 / 극 → 직교 ; r cos θ, r sin θ 계산 / 직교 → 극 ; r = √(x^2 + y^2), 사분면을 보고 θ / 식 바꾸기 ; r을 곱해 r^2, r cos θ, r sin θ 를 만든다 // from → to ; do / polar → Cartesian ; compute r cos θ, r sin θ / Cartesian → polar ; r = √(x^2 + y^2), θ by the quadrant / equations ; multiply by r to make r^2, r cos θ, r sin θ
+ 한 점의 이름이 여럿이에요. (2, {π|2}), (2, {5π|2}), (−2, {3π|2}) 는 모두 같은 점! r이 음수면 반대쪽으로 가요. // One point has many names: (2, {π|2}), (2, {5π|2}) and (−2, {3π|2}) are all the same! A negative r goes the opposite way.
= 자주 나오는 곡선 // Curves to know
% 식 ; 모양 / r = 3 ; 원점이 중심인 원 / r = 4 sin θ ; 원점을 지나는 원 / r = 1 + cos θ ; 하트 모양 (심장형) / r = cos 2θ ; 꽃잎 4장 / r = θ ; 소용돌이 // equation ; shape / r = 3 ; circle centred at 0 / r = 4 sin θ ; circle through 0 / r = 1 + cos θ ; heart shape, a cardioid / r = cos 2θ ; four petals / r = θ ; spiral
? 극좌표 (6, {π|3})를 직교좌표로 바꾸세요. // Change the polar point (6, {π|3}) to Cartesian.
> x = 6 cos {π|3} = 3
> y = 6 sin {π|3} = 3√(3)
> (3, 3√(3))
? r = 4 sin θ 를 x, y의 식으로 바꾸세요. // Write r = 4 sin θ in x and y.
> r을 곱한다: r^2 = 4r sin θ || multiply by r: r^2 = 4r sin θ
> x^2 + y^2 = 4y
> x^2 + (y − 2)^2 = 4 :: 중심 (0, 2), 반지름 2 // Centre (0, 2), radius 2
? 직선 x = 3 을 극방정식으로 나타내면? // Write the line x = 3 in polar form.
> r cos θ = 3
> r = {3|cos θ}
? r = 1 + cos θ 의 θ = {π|2} 에서 접선의 기울기는? // Find the slope of r = 1 + cos θ at θ = {π|2}.
> x = (1 + cos θ)cos θ,  y = (1 + cos θ)sin θ :: θ를 매개변수로 본다 // Treat θ as the parameter
> x′ = −sin θ − 2 sin θ cos θ = −1,  y′ = cos θ + cos^2 θ − sin^2 θ = −1
> {−1|−1} = 1
! (−1, 1)의 θ = arctan(−1) = −{π|4} :: 제2사분면이니 {3π|4} // θ of (−1, 1) is arctan(−1) = −{π|4} :: Quadrant 2: {3π|4}
! 곡선의 기울기 = {dr|dθ} :: x, y로 바꾸어 {y′|x′} // The slope is {dr|dθ} :: Turn to x, y and use {y′|x′}
! r은 음수일 수 없다 :: 음수면 반대 방향 // r cannot be negative :: A negative r goes the opposite way
& (0, 5)의 극좌표는? :: (5, {π|2}) // Polar form of (0, 5)? :: (5, {π|2})
& r = 7은 어떤 곡선? :: 반지름 7인 원 // What curve is r = 7? :: Circle of radius 7
& (3, 4)의 r은? :: 5 // r for (3, 4)? :: 5
* 거리와 방향으로 자리를 말한다: x = r cos θ, y = r sin θ. // Place by distance and direction: x = r cos θ, y = r sin θ.
# 극좌표의 넓이
~ 피자를 아주아주 가늘게 썰어요. 조각마다 길이가 달라도 괜찮아요. 하나하나는 거의 부채꼴이니 모두 더하면 넓이가 돼요. // Slice a pizza ever so thinly. The slices may differ in length, but each is almost a sector, so add them up for the area.
= 가는 부채꼴 // Thin sectors
$ S = {1|2} ∫[α, β] r^2 dθ
@ sec; 40; r; dθ; r dθ :: 부채꼴의 넓이는 {1|2}r^2 × 각. 각이 아주 작은 dθ // A sector has area {1|2}r^2 × angle; here the angle is a tiny dθ
- 온 원의 넓이 πr^2 가운데 {dθ|2π} 만큼이니 {1|2}r^2 dθ // It is {dθ|2π} of the full πr^2, that is {1|2}r^2 dθ.
= 한 바퀴를 조심! // Mind the full turn!
% 곡선 ; 한 바퀴 / r = 3 ; 0 ≤ θ ≤ 2π / r = 2 sin θ ; 0 ≤ θ ≤ π (벌써 다 그려진다) / r = 1 + cos θ ; 0 ≤ θ ≤ 2π / r = cos 2θ 의 꽃잎 하나 ; −{π|4} ≤ θ ≤ {π|4} // curve ; once round / r = 3 ; 0 ≤ θ ≤ 2π / r = 2 sin θ ; 0 ≤ θ ≤ π, already complete / r = 1 + cos θ ; 0 ≤ θ ≤ 2π / one petal of r = cos 2θ ; −{π|4} ≤ θ ≤ {π|4}
= 두 곡선 사이 // Between two curves
$ S = {1|2} ∫[α, β] (R^2 − r^2) dθ
+ 구멍 난 원판처럼 각각 제곱한 뒤에 빼요. 만나는 각은 두 식을 같다고 놓아 구해요. // Like a washer: square each, then subtract. Set the two equal to find where they meet.
? r = 3 의 0 ≤ θ ≤ {π|3} 부분의 넓이는? // Find the area of r = 3 for 0 ≤ θ ≤ {π|3}.
@ sec; 60; 3; {π|3}
> {1|2} ∫[0, π/3] 9 dθ
> {9|2} × {π|3} = {3π|2}
? r = θ 의 0 ≤ θ ≤ 2 부분의 넓이는? // Find the area of r = θ for 0 ≤ θ ≤ 2.
> {1|2} ∫[0, 2] θ^2 dθ
> {1|2} × {8|3} = {4|3}
? r = 2 sin θ 전체의 넓이는? // Find the whole area of r = 2 sin θ.
> 0 ≤ θ ≤ π 에서 한 바퀴 || once round for 0 ≤ θ ≤ π
> {1|2} ∫[0, π] 4 sin^2 θ dθ = 2 × {π|2}
> π :: 반지름 1인 원 // A circle of radius 1
? 하트 모양 r = 1 + cos θ 전체의 넓이는? // Find the whole area of r = 1 + cos θ.
> {1|2} ∫[0, 2π] (1 + 2 cos θ + cos^2 θ) dθ
> ∫ cos θ 는 한 바퀴에 0, ∫ cos^2 θ 는 π || cos θ gives 0 and cos^2 θ gives π over a full turn
> {1|2}(2π + 0 + π) = {3π|2}
! ∫ r dθ :: {1|2}r^2 // ∫ r dθ :: {1|2}r^2
! 늘 0부터 2π까지 :: 2 sin θ 는 π까지만. 아니면 두 번 센다 // Always 0 to 2π :: Only to π for 2 sin θ, or you count twice
! (R − r)^2 :: R^2 − r^2
& r = 2, 0 ≤ θ ≤ π의 넓이는? :: 2π // Area of r = 2, 0 ≤ θ ≤ π? :: 2π
& r = 4, 0 ≤ θ ≤ 1의 넓이는? :: 8 // Area of r = 4, 0 ≤ θ ≤ 1? :: 8
& r = 6 cos θ는 반지름이 몇인 원? :: 3 // Radius of the circle r = 6 cos θ? :: 3
* 가는 부채꼴 {1|2}r^2 dθ 를 딱 한 바퀴만 모은다. // Gather thin sectors {1|2}r^2 dθ over exactly one turn.`;

  W.ap7 = `
# 부분합과 일반항 판정
~ 저금통에 끝없이 돈을 넣어요. 날마다 1원씩이면 끝없이 불어나죠. 돈이 안 불어나고 멈추려면 넣는 돈이 0에 가까워져야 해요. // Put money in a jar for ever. One coin a day and it grows without end. For the total to settle, the amounts must shrink to 0.
= 급수의 값은 부분합의 극한 // A series is the limit of its partial sums
$ Sₙ = a₁ + a₂ + … + aₙ → S
@ nl; 0; 1; 0.25; c0.5; c0.75; c0.875; o1; t0.5:S₁; t0.75:S₂; t0.875:S₃; t1:S :: {1|2} + {1|4} + {1|8} + … 의 부분합은 1로 다가간다 // Partial sums of {1|2} + {1|4} + {1|8} + … close in on 1
% 수열 ; 뜻 / aₙ ; n번째로 더하는 수 / Sₙ ; n개까지 더한 합 // sequence ; meaning / aₙ ; the nth number added / Sₙ ; the total after n
= 가장 먼저 하는 검사 // The very first check
$ a_n 이 0으로 안 가면 발산 // if a_n does not go to 0, it diverges
- lim aₙ ≠ 0 → 무조건 발산. 끝! // lim aₙ ≠ 0 → diverges. Done!
- lim aₙ = 0 → 아직 모른다. 다른 판정이 필요해요. // lim aₙ = 0 → undecided; use another test.
@ tb; 급수//series,aₙ → 0?,결과//result/{1|2^n},예//yes,수렴//converges/{1|n},예//yes,발산//diverges/{n|n + 1},아니요//no,발산//diverges :: 0으로 가도 둘로 갈린다 // Even when aₙ → 0 it can go either way
= 바로 합을 아는 급수 // Series you can add at once
$ 등비급수: a + ar + ar^2 + … = {a|1 − r} (∣r∣ < 1) // geometric: a + ar + ar^2 + … = {a|1 − r} (∣r∣ < 1)
? ∑ {3n|n + 2} 은 수렴할까요? // Does ∑ {3n|n + 2} converge?
> 항 → 3 || terms → 3
> 0이 아니다 → 발산 || not 0 → diverges
? 부분합이 Sₙ = 5 − {1|n} 인 급수의 합은? // A series has Sₙ = 5 − {1|n}. Find its sum.
> n → ∞ : {1|n} → 0
> 5
? ∑ (n=0 → ∞) 4({1|3})^n 은? // Find ∑ (n=0 → ∞) 4({1|3})^n.
> 첫 항 4, 공비 {1|3} || first term 4, ratio {1|3}
> {4|1 − 1/3} = 6
? ∑ (n=1 → ∞) {1|n(n + 1)} 의 합은? // Find ∑ (n=1 → ∞) {1|n(n + 1)}.
> {1|n(n + 1)} = {1|n} − {1|n + 1}
> Sₙ = (1 − {1|2}) + ({1|2} − {1|3}) + … = 1 − {1|n + 1} :: 가운데가 모두 지워진다 // The middle all cancels
> 1
! aₙ → 0 이면 수렴 :: {1|n} 은 0으로 가도 발산 // aₙ → 0 means convergent :: {1|n} goes to 0 yet diverges
! 급수의 합 = lim aₙ :: lim Sₙ // The sum is lim aₙ :: It is lim Sₙ
! n = 1 부터인데 첫 항을 n = 0 으로 :: 시작하는 번호를 확인 // Starting at n = 1 but using n = 0 :: Check the first index
& ∑ {n|2n + 1}은? :: 발산 // ∑ {n|2n + 1}? :: Diverges
& Sₙ = {2n|n + 1}이면 합은? :: 2 // Sₙ = {2n|n + 1}: sum? :: 2
& 1 + {1|2} + {1|4} + …은? :: 2 // 1 + {1|2} + {1|4} + …? :: 2
* 급수는 부분합의 극한, 항이 0으로 안 가면 바로 발산. // A series is the limit of partial sums; if terms do not go to 0 it diverges.
# p-급수
~ 1 + {1|2} + {1|3} + {1|4} + … 는 거북이처럼 느리지만 끝없이 커져요. 그런데 분모를 제곱하기만 하면 벽에 딱 막혀요! // 1 + {1|2} + {1|3} + {1|4} + … is slow as a turtle yet grows for ever. Square the denominators, though, and it hits a wall!
= p가 정한다 // p decides
$ ∑ {1|n^p} : p > 1 이면 수렴 // ∑ {1|n^p} : converges for p > 1
@ tb; 더한 항//terms added,10,100,1000/∑ {1|n},2.93,5.19,7.49/∑ {1|n^2},1.55,1.635,1.644 :: 위는 끝없이 늘고 아래는 {π^2|6} ≈ 1.645 에서 멈춘다 // The first grows for ever, the second stops at {π^2|6} ≈ 1.645
% p ; 급수 ; 결과 / p = {1|2} ; ∑ {1|√(n)} ; 발산 / p = 1 ; ∑ {1|n} (조화급수) ; 발산 / p = 1.5 ; ∑ {1|n√(n)} ; 수렴 / p = 2 ; ∑ {1|n^2} ; 수렴 // p ; series ; result / p = {1|2} ; ∑ {1|√(n)} ; diverges / p = 1 ; ∑ {1|n}, harmonic ; diverges / p = 1.5 ; ∑ {1|n√(n)} ; converges / p = 2 ; ∑ {1|n^2} ; converges
= 적분과 쌍둥이 // Twin of the integral
@ gr; -0.3,5.5,-0.2,1.4; I1,1; p1,1; p2,0.5; p3,0.333; p4,0.25; p5,0.2 :: 점은 {1|n}, 곡선은 {1|x}. 급수와 이상적분은 같은 운명 // Dots {1|n}, curve {1|x}: the series and the improper integral share one fate
- f가 양수이고 계속 줄어들면 ∑ f(n) 과 ∫[1, ∞] f(x) dx 는 함께 수렴하거나 함께 발산해요 (적분판정법). // If f is positive and decreasing, ∑ f(n) and ∫[1, ∞] f(x) dx converge or diverge together: the integral test.
= 지수를 정리해서 p 찾기 // Tidy the powers to find p
- {n|n^3} = {1|n^2} → p = 2 // {n|n^3} = {1|n^2} → p = 2
- {√(n)|n^2} = {1|n^(1.5)} → p = 1.5 // {√(n)|n^2} = {1|n^(1.5)} → p = 1.5
? ∑ {1|n^3} 은? // ∑ {1|n^3}?
> p = 3 > 1
> 수렴 || converges
? ∑ {1|√(n)} 은? // ∑ {1|√(n)}?
> p = {1|2} ≤ 1
> 발산 || diverges
? ∑ {n|n^(2.5)} 은? // ∑ {n|n^(2.5)}?
> {n|n^(2.5)} = {1|n^(1.5)}
> p = 1.5 > 1 → 수렴 || p = 1.5 > 1 → converges
? ∑ (n=2 → ∞) {1|n ln n} 은? // ∑ (n=2 → ∞) {1|n ln n}?
> 적분판정: ∫[2, ∞] {1|x ln x} dx || integral test: ∫[2, ∞] {1|x ln x} dx
> u = ln x → [ln u] → ∞
> 발산 || diverges
! p = 1 도 수렴 :: 조화급수는 발산 // p = 1 converges too :: The harmonic series diverges
! 2^n 도 p-급수 :: 밑이 n이어야 p-급수, {1|2^n} 은 등비급수 // {1|2^n} is a p-series :: That is geometric; a p-series has n as the base
! 적분의 값 = 급수의 합 :: 운명만 같고 값은 다르다 // The integral equals the sum :: Same fate, different values
& ∑ {1|n^(0.9)}은? :: 발산 // ∑ {1|n^(0.9)}? :: Diverges
& ∑ {5|n²}은? :: 수렴 // ∑ {5|n²}? :: Converges
& ∑ {n²|n³}은? :: 발산 // ∑ {n²|n³}? :: Diverges
* p > 1 이면 수렴, 1이면 이미 발산. // Converges for p > 1; at 1 it already diverges.
# 비교 판정
~ 키를 재지 않아도 "농구 선수보다 크다"면 큰 사람이죠. 모르는 급수도 아는 급수 옆에 세워 보면 알 수 있어요. // Taller than a basketball player? Then tall, no ruler needed. Stand an unknown series next to one you know.
= 직접 비교 // Direct comparison
$ {1|n^2 + 1} < {1|n^2}
@ tb; n,1,2,3,10/{1|n^2 + 1},{1|2},{1|5},{1|10},{1|101}/{1|n^2},1,{1|4},{1|9},{1|100} :: 작은 쪽은 수렴하는 큰 쪽 아래에 갇힌다 // The smaller is trapped below a larger one that converges
% 비교 ; 결론 / 수렴하는 것보다 작다 ; 수렴 / 발산하는 것보다 크다 ; 발산 / 수렴하는 것보다 크다 ; 모른다 / 발산하는 것보다 작다 ; 모른다 // comparison ; conclusion / below a convergent one ; converges / above a divergent one ; diverges / above a convergent one ; unknown / below a divergent one ; unknown
= 극한 비교 // Limit comparison
$ lim {aₙ|bₙ} = L (0 < L < ∞) → 운명이 같다 // lim {aₙ|bₙ} = L (0 < L < ∞) → same fate
- 가장 센 항만 남겨 비교할 상대 bₙ 을 골라요. // Choose bₙ by keeping only the strongest terms.
- 비의 극한이 0도 ∞도 아니면 둘은 같은 운명! // If the ratio’s limit is neither 0 nor ∞ they share one fate!
= 상대 고르기 // Choosing a partner
@ tb; aₙ,상대 bₙ//partner bₙ,결과//result/{2n + 1|n^3 + 4},{1|n^2},수렴//converges/{n|n^2 + 1},{1|n},발산//diverges/{1|2^n + 3},{1|2^n},수렴//converges :: 위아래에서 가장 센 항만 본다 // Look only at the strongest terms above and below
? ∑ {1|n^2 + 5} 은? // ∑ {1|n^2 + 5}?
> {1|n^2 + 5} < {1|n^2}
> ∑ {1|n^2} 수렴 → 수렴 || ∑ {1|n^2} converges → converges
? ∑ {1|√(n) − 0.5} 은? // ∑ {1|√(n) − 0.5}?
> {1|√(n) − 0.5} > {1|√(n)} :: 분모가 더 작다 // Smaller denominator
> ∑ {1|√(n)} 발산 → 발산 || ∑ {1|√(n)} diverges → diverges
? ∑ {2n + 1|n^3 + 4} 는? // ∑ {2n + 1|n^3 + 4}?
> 상대 {1|n^2}: 비 = {2n^3 + n^2|n^3 + 4} → 2 || partner {1|n^2}: ratio {2n^3 + n^2|n^3 + 4} → 2
> 수렴 || converges
? ∑ {1|2^n − n} 은? // ∑ {1|2^n − n}?
> {1|2^n} 보다 크니 직접 비교는 안 된다 || it is above {1|2^n}, so direct comparison fails
> 비 = {2^n|2^n − n} = {1|1 − n/2^n} → 1 || ratio {2^n|2^n − n} = {1|1 − n/2^n} → 1
> ∑ {1|2^n} 수렴 → 수렴 || ∑ {1|2^n} converges → converges
! 발산하는 것보다 작으니 발산 :: 알 수 없다 // Below a divergent one, so divergent :: You cannot tell
! 음수 항이 있어도 쓴다 :: 항이 모두 양수일 때만 // Using it with negative terms :: Only for positive terms
! 비의 극한 2가 1보다 크니 발산 :: 그것은 비판정법. 여기서는 같은 운명 // Ratio limit 2 > 1 so it diverges :: That is the ratio test; here it means same fate
& {n|n³ + 1}의 상대는? :: {1|n²} // Partner of {n|n³ + 1}? :: {1|n²}
& ∑ {1|n + 7}은? :: 발산 // ∑ {1|n + 7}? :: Diverges
& ∑ {1|3^n + 1}은? :: 수렴 // ∑ {1|3^n + 1}? :: Converges
* 아는 급수 옆에 세운다: 작으면 수렴에, 크면 발산에. // Stand it by a known series: below a convergent, above a divergent.
# 비판정법
~ 공을 떨어뜨리면 튈 때마다 높이가 줄어요. 다음 높이가 이전의 절반쯤이면 곧 멈추고, 1.1배면 하늘로 날아가겠죠. 이웃한 항의 "배수"를 보는 것이 비판정법! // A bouncing ball: if each bounce is about half the last it soon stops; if 1.1 times, it flies off. The ratio test looks at that multiplier!
= 이웃한 항의 배수 // The multiplier between neighbours
$ L = lim ∣{aₙ₊₁|aₙ}∣
% L ; 결론 / L < 1 ; 수렴 (게다가 절대수렴) / L > 1 ; 발산 / L = 1 ; 모른다. 다른 방법으로 // L ; conclusion / L < 1 ; converges, even absolutely / L > 1 ; diverges / L = 1 ; no answer, use another test
@ ce; 8,4,2,1; ×0.5 :: 배수가 0.5면 빠르게 줄어 수렴 // A multiplier of 0.5 shrinks fast and converges
= 약분의 기술 // The art of cancelling
@ tb; 비//ratio,약분하면//cancels to/{(n + 1)!|n!},n + 1/{x^(n + 1)|x^n},x/{3^n|3^(n + 1)},{1|3}/{n + 1|n},→ 1 :: 이 네 개만 익히면 거의 다 풀린다 // Master these four and you can do nearly all
= 어디에 좋을까 // Where it shines
- n!, 3^n, x^n 이 있으면 비판정법! // n!, 3^n or x^n: ratio test!
- {1|n^2} 처럼 n의 거듭제곱뿐이면 늘 L = 1 이라 소용없어요. 비교나 p-급수로! // Only powers of n, like {1|n^2}: always L = 1, no use. Compare instead!
? ∑ {n|3^n} 은? // ∑ {n|3^n}?
> {n + 1|3^(n + 1)} × {3^n|n} = {1|3} × {n + 1|n}
> L = {1|3} < 1 → 수렴 || L = {1|3} < 1 → converges
? ∑ {n!|10^n} 은? // ∑ {n!|10^n}?
> {(n + 1)!|10^(n + 1)} × {10^n|n!} = {n + 1|10}
> → ∞ → 발산 || → ∞ → diverges
? ∑ {1|n^2} 에 비판정법을 쓰면? // What does the ratio test say for ∑ {1|n^2}?
> {n^2|(n + 1)^2} → 1
> 모른다 || no answer
> p-급수로 보면 수렴 || as a p-series it converges
? ∑ {2^n n!|n^n} 은? // ∑ {2^n n!|n^n}?
> 비 = 2(n + 1) × {n^n|(n + 1)^(n + 1)} = 2 × ({n|n + 1})^n || ratio = 2(n + 1) × {n^n|(n + 1)^(n + 1)} = 2 × ({n|n + 1})^n
> ({n|n + 1})^n = {1|(1 + 1/n)^n} → {1|e}
> L = {2|e} ≈ 0.74 < 1 → 수렴 || L = {2|e} ≈ 0.74 < 1 → converges
! L = 1 이면 수렴 :: 알 수 없다 // L = 1 means convergent :: No answer
! {aₙ|aₙ₊₁} 로 거꾸로 :: 다음 항이 위 // Using {aₙ|aₙ₊₁} :: The next term goes on top
! (n + 1)! = n! + 1 :: (n + 1) × n! // (n + 1)! = n! + 1 :: (n + 1) × n!
& ∑ {1|n!}의 L은? :: 0 // L for ∑ {1|n!}? :: 0
& ∑ {5^n|2^n}은? :: 발산 // ∑ {5^n|2^n}? :: Diverges
& {(n + 1)!|n!}은? :: n + 1 // {(n + 1)!|n!}? :: n + 1
* 다음 항 ÷ 이번 항의 극한이 1보다 작으면 수렴. // Next ÷ this: a limit below 1 means convergence.
# 교대급수
~ 두 걸음 앞으로, 한 걸음 뒤로, 반 걸음 앞으로, 반의반 걸음 뒤로… 걸음이 점점 작아지면 한곳에 멈추게 돼요. // Two steps forward, one back, half forward, a quarter back… If the steps keep shrinking you end up in one place.
= 두 가지만 확인 // Just two checks
$ 1 − {1|2} + {1|3} − {1|4} + … = ln 2
- 크기 aₙ 이 계속 줄어드는가? // Do the sizes aₙ keep shrinking?
- aₙ → 0 인가? // Does aₙ → 0?
- 둘 다 맞으면 수렴! // Both yes: it converges!
@ nl; 0; 1; 0.25; c1; c0.5; c0.833; c0.583; t1:S₁; t0.5:S₂; t0.833:S₃; t0.583:S₄ :: 큰 쪽과 작은 쪽을 번갈아 오가며 ln 2 ≈ 0.693 으로 좁혀진다 // Swinging above and below, closing in on ln 2 ≈ 0.693
= 오차가 공짜로 // The error comes free
$ ∣S − Sₙ∣ < aₙ₊₁
+ 참값은 늘 이웃한 두 부분합 사이에 있어요. 그래서 오차는 처음 버린 항보다 작아요. // The true sum always lies between two neighbouring partial sums, so the error is less than the first term left out.
= 절대수렴과 조건수렴 // Absolute and conditional
% 급수 ; 절댓값을 붙이면 ; 이름 / ∑ {(−1)^n|n^2} ; 수렴 ; 절대수렴 / ∑ {(−1)^n|n} ; 발산 ; 조건수렴 // series ; with absolute values ; name / ∑ {(−1)^n|n^2} ; converges ; absolutely convergent / ∑ {(−1)^n|n} ; diverges ; conditionally convergent
? 1 − {1|2} + {1|3} − {1|4} + … 는? // 1 − {1|2} + {1|3} − {1|4} + …?
> 줄어든다, {1|n} → 0 || shrinking, {1|n} → 0
> 수렴 || converges
? 위 급수를 4항까지 더하면 오차는 얼마보다 작을까요? // Add four terms of it. The error is less than what?
> 처음 버린 항은 다섯째 || the first dropped term is the fifth
> {1|5}
? 위 급수는 절대수렴일까요? // Does it converge absolutely?
> 절댓값: 1 + {1|2} + {1|3} + … 발산 || absolute values: 1 + {1|2} + {1|3} + … diverges
> 아니다, 조건수렴 || no, conditionally
? ∑ {(−1)^n|n^3} 의 합을 오차 0.001 이하로 구하려면 몇 항이면 충분할까요? // How many terms of ∑ {(−1)^n|n^3} give an error of at most 0.001?
> 오차 < {1|(n + 1)^3} ≤ 0.001 || error < {1|(n + 1)^3} ≤ 0.001
> (n + 1)^3 ≥ 1000 → n + 1 ≥ 10
> 9항 || 9 terms
! 부호가 번갈면 무조건 수렴 :: 크기가 0으로 가야 한다 // Alternating always converges :: The sizes must go to 0
! 오차 < 마지막으로 더한 항 :: 처음 버린 항 // Error < the last term added :: The first term dropped
! 조건수렴은 발산의 한 종류 :: 수렴이다 // Conditional is a kind of divergence :: It does converge
& ∑ (−1)^n은? :: 발산 // ∑ (−1)^n? :: Diverges
& ∑ {(−1)^n|√(n)}은? :: 조건수렴 // ∑ {(−1)^n|√(n)}? :: Conditional
& 절대수렴하면 수렴하는가? :: 그렇다 // Does absolute convergence give convergence? :: Yes
* 번갈고, 줄고, 0으로 가면 수렴. 오차는 처음 버린 항보다 작다. // Alternating, shrinking, to 0: it converges, with error below the first dropped term.
# 수렴 반지름
~ 와이파이는 공유기에서 일정한 거리 안에서만 잡혀요. 거듭제곱급수도 중심에서 거리 R 안에서만 "연결"돼요. 경계는? 직접 가서 확인! // Wi-Fi works only within some distance of the router. A power series too connects only within distance R of its centre. At the edge? Go and check!
= 중심과 반지름 // Centre and radius
$ ∑ cₙ(x − a)^n : ∣x − a∣ < R 에서 수렴 // ∑ cₙ(x − a)^n converges for ∣x − a∣ < R
@ nl; 0; 4; 1; c1; o3; s1:3 :: 중심 2, 반지름 1. 왼쪽 끝 1은 되고 오른쪽 끝 3은 안 되는 경우 // Centre 2, radius 1; here the end 1 works and the end 3 does not
% R ; 뜻 / R = 0 ; 중심에서만 수렴 / 0 < R < ∞ ; 중심에서 R 안 + 끝점은 확인 / R = ∞ ; 모든 x에서 수렴 // R ; meaning / R = 0 ; only at the centre / 0 < R < ∞ ; within R, ends to be checked / R = ∞ ; for every x
= 세 걸음 // Three steps
- 비판정법으로 L을 x의 식으로 구해요. // Find L in terms of x by the ratio test.
- L < 1 을 풀면 ∣x − a∣ < R // Solve L < 1 to get ∣x − a∣ < R.
- 두 끝점을 하나씩 넣어, 다른 판정으로 확인! // Put in each end and use another test!
= 왜 끝점은 따로? // Why check the ends?
+ 끝점에서는 L = 1 이라 비판정법이 입을 다물어요. 보통 한쪽은 p-급수, 한쪽은 교대급수가 돼요. // At the ends L = 1 and the ratio test is silent. Usually one end is a p-series and the other alternates.
? ∑ {x^n|4^n} 의 수렴 반지름은? // Find the radius of ∑ {x^n|4^n}.
> L = {∣x∣|4} < 1
> ∣x∣ < 4 → R = 4
? ∑ {(x − 2)^n|n} 의 수렴 구간은? // Find the interval of ∑ {(x − 2)^n|n}.
> L = ∣x − 2∣ < 1 → 1 < x < 3
> x = 3 : ∑ {1|n} 발산 || x = 3 : ∑ {1|n} diverges
> x = 1 : ∑ {(−1)^n|n} 수렴 || x = 1 : ∑ {(−1)^n|n} converges
> 1 ≤ x < 3
? ∑ {x^n|n!} 의 수렴 반지름은? // Find the radius of ∑ {x^n|n!}.
> L = lim {∣x∣|n + 1} = 0
> 늘 1보다 작다 || always below 1
> R = ∞
? ∑ {(2x + 1)^n|n^2} 의 수렴 구간은? // Find the interval of ∑ {(2x + 1)^n|n^2}.
> ∣2x + 1∣ < 1 → −1 < x < 0 :: 반지름은 {1|2} // The radius is {1|2}
> x = 0 : ∑ {1|n^2} 수렴,  x = −1 : ∑ {(−1)^n|n^2} 수렴 || x = 0 : ∑ {1|n^2} converges,  x = −1 : ∑ {(−1)^n|n^2} converges
> −1 ≤ x ≤ 0
! 끝점을 확인하지 않는다 :: 두 끝을 하나씩 넣는다 // Not checking the ends :: Put in both, one at a time
! ∑ {x^n|4^n} 의 R = {1|4} :: ∣x∣ < 4 이니 4 // R of ∑ {x^n|4^n} is {1|4} :: ∣x∣ < 4, so 4
! ∣2x + 1∣ < 1 이면 R = 1 :: x 앞의 2로 나눠 {1|2} // ∣2x + 1∣ < 1 gives R = 1 :: Divide by the 2: {1|2}
& ∑ (3x)^n의 R은? :: {1|3} // R of ∑ (3x)^n? :: {1|3}
& ∑ n! x^n의 R은? :: 0 // R of ∑ n! x^n? :: 0
& 중심 5, R = 2면 끝점은? :: 3과 7 // Centre 5, R = 2: ends? :: 3 and 7
* 비판정법으로 R, 끝점은 하나씩 따로 확인. // R by the ratio test, and each end checked on its own.`;

  W.ap8 = `
# 곡선을 흉내 내는 다항식
~ 성대모사를 잘하려면 목소리 높이, 빠르기, 억양을 차례로 맞춰야 하죠. 다항식도 높이, 기울기, 휘어짐을 하나씩 맞추면 어떤 곡선이든 흉내 내요! // To imitate a voice you match pitch, pace, then tone. A polynomial matches height, slope, bend, one by one, and can copy any curve!
= 하나씩 맞추기 // Match them one by one
$ e^x ≈ 1 + x + {x^2|2}
@ gr; -2.6,2.2,-1.2,6; E2.71828; P1,1; P0.5,1,1; p0,1 :: 파랑 e^x, 빨강 1차, 초록 2차. 차수를 올리면 더 넓게 붙는다 // Blue e^x, red degree 1, green degree 2: higher degree hugs further
% 차수 ; 맞추는 것 ; e^x 의 다항식 / 0 ; 높이 ; 1 / 1 ; + 기울기 ; 1 + x / 2 ; + 휘어짐 ; 1 + x + {x^2|2} / 3 ; + 세 번째 미분 ; 1 + x + {x^2|2} + {x^3|6} // degree ; matches ; polynomial for e^x / 0 ; height ; 1 / 1 ; + slope ; 1 + x / 2 ; + bend ; 1 + x + {x^2|2} / 3 ; + third derivative ; 1 + x + {x^2|2} + {x^3|6}
= 왜 다항식일까 // Why polynomials?
+ 컴퓨터가 잘하는 것은 더하기와 곱하기. 다항식은 그 둘만으로 계산돼요. 그래서 계산기는 e^x 나 sin x 같은 함수를 이런 어림으로 구해요. // Computers add and multiply, and that is all a polynomial needs. Calculators find e^x and sin x by approximations of this kind.
= 가까울수록 정확하다 // Closer is better
@ tb; x,0.1,0.5,1,2/2차//degree 2,1.105,1.625,2.5,5/e^x,1.105,1.649,2.718,7.389 :: 중심 0에서 멀어질수록 벌어진다 // The gap grows away from the centre 0
? e^x 를 x = 0 에서 흉내 낸 1차식은? // Which degree 1 polynomial copies e^x at x = 0?
> 높이 e^0 = 1, 기울기 e^0 = 1 || height e^0 = 1, slope e^0 = 1
> 1 + x
? e^x 의 2차식은? // And degree 2?
> 두 번째 미분도 1 → 2c = 1 || the second derivative is 1 → 2c = 1
> 1 + x + {x^2|2}
? 위 2차식으로 e^0.2 를 어림하면? // Use it to estimate e^0.2.
> 1 + 0.2 + {0.04|2}
> 1.22 :: 참값 1.2214 // True value 1.2214
? cos x 를 x = 0 에서 흉내 낸 4차식을 만들고 cos 0.5 를 어림하세요. // Find the degree 4 polynomial for cos x at 0 and estimate cos 0.5.
> 0에서 차례로 미분한 값: 1, 0, −1, 0, 1 || derivatives at 0: 1, 0, −1, 0, 1
> 1 − {x^2|2} + {x^4|24}
> 1 − 0.125 + 0.0026 = 0.8776 :: 참값 0.87758 // True value 0.87758
! 2차 계수 = f″(0) :: {f″(0)|2} // The x² coefficient is f″(0) :: {f″(0)|2}
! 어디서나 잘 맞는다 :: 중심 가까이에서만 // It fits everywhere :: Only near the centre
! 1차 테일러 다항식은 새로운 것 :: 접선과 똑같다 // Degree 1 is something new :: It is just the tangent
& sin x의 1차식은? :: x // Degree 1 polynomial for sin x? :: x
& 1차 테일러 다항식의 다른 이름은? :: 접선 // Another name for degree 1? :: Tangent line
& e^x의 3차항은? :: {x³|6} // The x³ term of e^x? :: {x³|6}
* 높이, 기울기, 휘어짐을 차례로 맞춘 흉내쟁이 다항식. // A copycat polynomial: height, slope, bend, one after another.
# 계수 구하기
~ 상자를 하나씩 여는 마술! 미분하고 0을 넣으면 다른 항은 모두 사라지고 숨어 있던 계수 하나만 튀어나와요. // A box trick! Differentiate, put in 0, and every other term vanishes, leaving one hidden coefficient.
= 미분하고 0 넣기 // Differentiate, put 0
$ x^n 의 계수 = {f⁽ⁿ⁾(0)|n!} // coefficient of x^n = {f⁽ⁿ⁾(0)|n!}
@ ex; f(x) = c₀ + c₁x + c₂x^2 + c₃x^3; f′(0) = c₁; f″(0) = 2c₂; f‴(0) = 6c₃ :: 미분할 때마다 지수가 앞으로 나와 1 × 2 × 3 = 3! 이 쌓인다 // Each derivative brings the power down, piling up 1 × 2 × 3 = 3!
- 필요한 만큼 미분해요. // Differentiate as often as needed.
- 중심을 넣어 값을 구해요. // Put in the centre.
- n! 로 나누어 계수를 만들어요. // Divide by n!.
= 중심이 a라면 // With centre a
$ f(x) = f(a) + f′(a)(x − a) + {f″(a)|2!}(x − a)^2 + …
+ ln x 는 0에서 값이 없으니 중심을 1로 옮겨요. 중심을 옮기면 x 대신 (x − a)! // ln x has no value at 0, so move the centre to 1. Then use (x − a) for x!
= 계수에서 미분계수로 // From coefficient to derivative
$ f⁽ⁿ⁾(a) = n! × (계수) // f⁽ⁿ⁾(a) = n! × (coefficient)
@ tb; n,0,1,2,3,4/n!,1,1,2,6,24 :: 0! = 1 임을 기억! // Remember 0! = 1!
? f(0) = 2, f′(0) = −1, f″(0) = 6 일 때 2차 다항식은? // f(0) = 2, f′(0) = −1, f″(0) = 6. Find the degree 2 polynomial.
> 2 − x + {6|2!}x^2
> 2 − x + 3x^2
? ln x 의 x = 1 에서의 2차 다항식은? // Find the degree 2 polynomial of ln x at x = 1.
> f(1) = 0,  f′(1) = 1,  f″(1) = −1
> (x − 1) − {(x − 1)^2|2}
? 급수에서 x^3 의 계수가 5일 때 f‴(0)은? // The coefficient of x^3 is 5. Find f‴(0).
> {f‴(0)|3!} = 5
> f‴(0) = 30
? f(x) = √(x) 의 x = 4 에서의 2차 다항식으로 √(4.4) 를 어림하세요. // Use the degree 2 polynomial of √(x) at x = 4 to estimate √(4.4).
> f(4) = 2,  f′(4) = {1|4},  f″(4) = −{1|4 × 8} = −{1|32} :: f″(x) = −{1|4x√(x)}
> 2 + {1|4}(x − 4) − {1|64}(x − 4)^2
> 2 + 0.1 − 0.0025 = 2.0975 :: 참값 2.09762 // True value 2.09762
! 계수 = f⁽ⁿ⁾(0) :: n! 로 나눈다 // The coefficient is f⁽ⁿ⁾(0) :: Divide by n!
! 중심이 1인데 x^2 :: (x − 1)^2 // Centre 1 but writing x^2 :: (x − 1)^2
! f″(x)를 그대로 계수로 쓴다 :: 중심을 넣은 수를 쓴다 // Leaving f″(x) in the coefficient :: Put in the centre to get a number
& f″(0) = 10이면 x²의 계수는? :: 5 // f″(0) = 10: coefficient of x²? :: 5
& f⁗(0) = 24면 x⁴의 계수는? :: 1 // Fourth derivative at 0 is 24: coefficient of x⁴? :: 1
& (x − 3)²의 계수가 2면 f″(3)은? :: 4 // Coefficient of (x − 3)² is 2: f″(3)? :: 4
* n번 미분한 값을 n! 로 나누면 n차 계수. // The nth derivative over n! is the nth coefficient.
# 외워 둘 급수
~ 피아노 소나타를 치려면 도레미부터 손에 익어야 하죠. 급수의 도레미는 딱 네 개! 이것만 외우면 나머지는 만들어 써요. // Before sonatas come scales. The scales of series are just four! Know these and build the rest.
= 네 개의 기본 급수 // The four basics
$ e^x = 1 + x + {x^2|2!} + {x^3|3!} + …
$ sin x = x − {x^3|3!} + {x^5|5!} − …
$ cos x = 1 − {x^2|2!} + {x^4|4!} − …
$ {1|1 − x} = 1 + x + x^2 + x^3 + …
= 외우는 요령 // How to remember
% 함수 ; 차수 ; 부호 ; 팩토리얼 ; 되는 곳 / e^x ; 모두 ; 모두 + ; 있다 ; 모든 x / sin x ; 홀수 ; 번갈아 ; 있다 ; 모든 x / cos x ; 짝수 ; 번갈아 ; 있다 ; 모든 x / {1|1 − x} ; 모두 ; 모두 + ; 없다 ; ∣x∣ < 1 / ln(1 + x) ; 1차부터 ; 번갈아 ; 없다 (그냥 n) ; −1 < x ≤ 1 // function ; powers ; signs ; factorials ; valid / e^x ; all ; all + ; yes ; every x / sin x ; odd ; alternate ; yes ; every x / cos x ; even ; alternate ; yes ; every x / {1|1 − x} ; all ; all + ; no ; ∣x∣ < 1 / ln(1 + x) ; from 1 ; alternate ; no, just n ; −1 < x ≤ 1
@ gr; -4,4,-2.4,2.4; S1,1,0; P-0.16667,0,1,0; p0,0 :: 파랑 sin x, 빨강 x − {x^3|6}. 가운데에서는 하나처럼 보인다 // Blue sin x, red x − {x^3|6}: near the middle they look like one
- sin은 홀함수라 홀수 차수만, cos은 짝함수라 짝수 차수만! 대칭을 떠올리면 헷갈리지 않아요. // sin is odd, so odd powers; cos is even, so even powers! Symmetry keeps you right.
= 거꾸로 알아보기 // Recognise them backwards
- 숫자로 된 급수를 보면 "어느 함수에 무엇을 넣은 걸까?" 하고 생각해요. // See a series of numbers and ask: which function, with what put in?
? sin x 의 급수에서 처음 세 항은? // Write the first three terms for sin x.
> 홀수 차수, 부호 번갈아 || odd powers, alternating
> x − {x^3|6} + {x^5|120}
? 1 + 1 + {1|2!} + {1|3!} + … 의 값은? // Find 1 + 1 + {1|2!} + {1|3!} + ….
> e^x 에 x = 1 || e^x at x = 1
> e
? 1 − {π^2|2!} + {π^4|4!} − … 의 값은? // Find 1 − {π^2|2!} + {π^4|4!} − ….
> cos x 에 x = π || cos x at x = π
> −1
? lim (x→0) {sin x − x|x^3} 을 급수로 구하세요. // Use series to find lim (x→0) {sin x − x|x^3}.
> sin x − x = −{x^3|6} + {x^5|120} − …
> x^3 으로 나누면 −{1|6} + {x^2|120} − … || divide by x^3: −{1|6} + {x^2|120} − …
> −{1|6} :: 로피탈 세 번보다 빠르다 // Quicker than l’Hospital three times
! sin x = x − {x^2|2!} + … :: 홀수 차수만 // sin x = x − {x^2|2!} + … :: Odd powers only
! {1|1 − x} 급수에 x = 2 :: ∣x∣ < 1 일 때만 맞다 // Using x = 2 in {1|1 − x} :: Only for ∣x∣ < 1
! ln(1 + x) 의 분모에 n! :: 그냥 n // n! under ln(1 + x) :: Just n
& cos x의 x⁶ 계수는? :: −{1|720} // Coefficient of x⁶ in cos x? :: −{1|720}
& 1 + 2 + {2²|2!} + {2³|3!} + …은? :: e² // 1 + 2 + {2²|2!} + {2³|3!} + …? :: e²
& 1 + {1|2} + {1|4} + …은 어느 급수에 x = ? :: {1|1 − x}, x = {1|2} // 1 + {1|2} + {1|4} + … is which series? :: {1|1 − x}, x = {1|2}
* e^x, sin, cos, {1|1 − x}: 네 개만 외우면 나머지는 만든다. // e^x, sin, cos, {1|1 − x}: know four, build the rest.
# 바꿔 넣기
~ 붕어빵 틀 하나로 팥, 크림, 초코 붕어빵을 만들죠? 급수도 틀은 그대로, 속만 갈아 넣으면 돼요. // One waffle iron makes plain, cream or chocolate. With series too: keep the mould, change the filling.
= x 자리에 통째로 // Put it in whole for x
$ e^(−x) = 1 − x + {x^2|2!} − …
@ ex; e^(□) = 1 + □ + {□²|2!} + …; □ = −x → 1 − x + {x²|2!} − …; □ = x² → 1 + x² + {x⁴|2!} + … :: 네모에 같은 것을 통째로 넣는다 // Put the same thing in every box
= 할 수 있는 요리 // What you may do
% 하는 일 ; 보기 / 바꿔 넣기 ; e^x → e^(−x) / 곱하기 ; x sin x = x^2 − {x^4|6} + … / 항마다 미분 ; sin x → cos x / 항마다 적분 ; {1|1 + x^2} → arctan x // do ; example / substitute ; e^x → e^(−x) / multiply ; x sin x = x^2 − {x^4|6} + … / differentiate each term ; sin x → cos x / integrate each term ; {1|1 + x^2} → arctan x
- 처음부터 몇 번씩 미분하는 것보다 훨씬 빨라요! // Far quicker than differentiating again and again!
= 되는 곳도 바뀐다 // The valid range changes too
- {1|1 − □} 는 ∣□∣ < 1 일 때. □ = 2x 이면 ∣x∣ < {1|2} // {1|1 − □} needs ∣□∣ < 1. With □ = 2x, ∣x∣ < {1|2}.
- 미분하거나 적분해도 반지름 R은 그대로예요 (끝점은 달라질 수 있어요). // Differentiating or integrating keeps R, though the ends may change.
? e^(−x) 의 처음 네 항은? // Write the first four terms for e^(−x).
> e^x 의 x에 −x || put −x for x in e^x
> 1 − x + {x^2|2} − {x^3|6}
? {1|1 + x^2} 의 급수는? // Find the series for {1|1 + x^2}.
> {1|1 − (−x^2)} → □ = −x^2
> 1 − x^2 + x^4 − x^6 + …
? 위를 적분해 arctan x 의 급수를 구하세요. // Integrate it to get arctan x.
> x − {x^3|3} + {x^5|5} − … + C
> arctan 0 = 0 → C = 0
> x − {x^3|3} + {x^5|5} − {x^7|7} + …
? ∫[0, 1] e^(−x²) dx 를 급수의 처음 네 항으로 어림하세요. // Estimate ∫[0, 1] e^(−x²) dx with the first four terms.
> e^(−x²) = 1 − x^2 + {x^4|2} − {x^6|6} + …
> 1 − {1|3} + {1|10} − {1|42}
> 약 0.743 || about 0.743 :: 보통 방법으로는 적분할 수 없는 함수! 참값 0.7468 // Ordinary methods cannot integrate this! True value 0.7468
! x^2 자리의 항을 (x^2)^2 = x^2 로 :: x^4 // (x^2)^2 = x^2 :: x^4
! 적분하고 C를 잊는다 :: x = 0 을 넣어 정한다 // Forgetting C after integrating :: Fix it with x = 0
! e^(−x) 의 x² 항은 −{x²|2} :: (−x)² = x² 이므로 + // The x² term of e^(−x) is −{x²|2} :: (−x)² = x², so +
& sin(2x)의 첫 항은? :: 2x // First term of sin(2x)? :: 2x
& {1|1 − 3x}가 맞는 범위는? :: ∣x∣ < {1|3} // {1|1 − 3x} valid for? :: ∣x∣ < {1|3}
& x e^x의 x³ 계수는? :: {1|2} // Coefficient of x³ in x e^x? :: {1|2}
* 틀은 그대로, 속만 통째로 갈아 넣는다. // Keep the mould, swap the filling whole.
# 오차
~ 몸무게를 재고 "약 40 kg"이라고 하면 불안하지만 "40 kg, 많아야 0.5 kg 틀림"이면 믿을 수 있죠. 얼마나 틀릴 수 있는지까지 말해야 진짜 어림이에요! // “About 40 kg” is vague; “40 kg, off by at most 0.5” you can trust. A real estimate says how wrong it can be!
= 번갈아 나오면 쉽다 // Easy if signs alternate
$ ∣오차∣ < 처음 버린 항 // ∣error∣ < first dropped term
- 부호가 번갈고 항이 줄어들 때만 써요. // Only when signs alternate and terms shrink.
= 라그랑주 오차 // Lagrange error
$ ∣오차∣ ≤ {M|(n + 1)!}∣x − a∣^(n + 1) // ∣error∣ ≤ {M|(n + 1)!}∣x − a∣^(n + 1)
@ ex; n차까지 썼다//used degree n; 다음 항과 같은 모양//same shape as the next term; 계수만 M으로//with M on top :: 다음 항과 똑같이 생겼고, 미분계수 대신 가장 큰 값 M을 쓴다 // Just like the next term, but with the largest value M as its derivative
- M은 a와 x 사이에서 f의 (n + 1)번째 도함수의 크기의 최댓값이에요. // M is the largest size of the (n + 1)th derivative between a and x.
- sin과 cos은 몇 번을 미분해도 크기가 1 이하니 M = 1 // For sin and cos every derivative is at most 1, so M = 1.
= 어느 것을 쓸까 // Which one?
% 상황 ; 방법 / 교대급수이고 항이 줄어든다 ; 처음 버린 항 / 부호가 모두 같다, 도함수의 범위를 안다 ; 라그랑주 // situation ; use / alternating, shrinking terms ; first dropped term / same signs, derivative bound known ; Lagrange
@ tb; 더한 항//terms,x,x − {x³|6},+ {x⁵|120}/합//sum,1,0.8333,0.8417/오차//error,0.159,0.0081,0.0002 :: sin 1 을 어림한 것. 참값 0.84147. 항을 더할 때마다 오차가 뚝뚝 // Estimating sin 1, truly 0.84147: each term cuts the error sharply
? sin 0.1 ≈ 0.1 의 오차는 얼마보다 작을까요? // sin 0.1 ≈ 0.1: the error is less than what?
> 처음 버린 항 {x^3|3!} || first dropped term {x^3|3!}
> {0.001|6} ≈ 0.00017
? cos x 를 1 − {x^2|2} 로 어림할 때 x = 0.5 에서 오차의 한계는? // cos x ≈ 1 − {x^2|2}: bound the error at x = 0.5.
> 처음 버린 항 {x^4|4!} || first dropped term {x^4|4!}
> {0.0625|24} ≈ 0.0026
? 모든 도함수의 크기가 1 이하일 때, 3차 다항식으로 어림한 f(1)의 오차 한계는? (중심 0) // Every derivative has size at most 1. Bound the error in f(1) from the degree 3 polynomial at 0.
> M = 1, n + 1 = 4
> {1|4!} × 1^4 = {1|24}
? e^(0.5) 를 e^x 의 3차 다항식으로 어림할 때 라그랑주 오차의 한계는? (e^(0.5) < 2 를 쓰세요) // Bound the error in e^(0.5) from the degree 3 polynomial, using e^(0.5) < 2.
> 네 번째 도함수도 e^x → 0과 0.5 사이에서 2보다 작다: M = 2 || the fourth derivative is e^x, below 2 between 0 and 0.5: M = 2
> {2|4!} × 0.5^4 = {2|24} × 0.0625
> 약 0.0052 || about 0.0052 :: 진짜 오차는 0.0029로 한계 안 // The real error, 0.0029, is within it
! 라그랑주에서 n! 과 n제곱 :: 둘 다 n + 1 // n! and nth power in Lagrange :: Both use n + 1
! 부호가 같은 급수에 "처음 버린 항" :: 교대급수에서만 // First dropped term with same signs :: Only for alternating series
! 오차의 한계 = 진짜 오차 :: 많아야 그만큼이라는 뜻 // The bound is the error itself :: It means at most that much
& 4차까지 썼으면 라그랑주의 지수는? :: 5 // Used degree 4: power in Lagrange? :: 5
& sin의 M은? :: 1 // M for sin? :: 1
& 1 − {1|2!} + {1|4!}까지 쓴 cos 1의 오차 한계는? :: {1|720} // Error bound for cos 1 ≈ 1 − {1|2!} + {1|4!}? :: {1|720}
* 번갈면 처음 버린 항, 아니면 라그랑주로 "많아야 이만큼"을 말한다. // Alternating: first dropped term. Otherwise Lagrange says “at most this”.`;
})(typeof window !== 'undefined' ? window : globalThis);
