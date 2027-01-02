/* 고3 핵심 정리 페이지 (4~6단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.h3u4 = `
# 수렴과 발산
~ 1 m 앞의 벽으로 걸어가요. 첫걸음에 절반, 다음엔 남은 것의 절반, 또 절반… 벽에 닿지는 않지만 어디로 가고 있는지는 분명하죠? 그것이 수렴이에요. // Walk to a wall 1 m away: half of it, then half of what is left, and again… You never touch it, yet where you are heading is clear. That is convergence.
= 어디로 가고 있나 // Where is it heading?
$ lim (n→∞) aₙ = L
@ tb; n,1,2,10,100,1000/{1|n},1,0.5,0.1,0.01,0.001 :: {1|n} 은 0으로 다가간다 // {1|n} heads for 0
+ n이 한없이 커질 때 항이 한 수 L에 한없이 가까워지면 L에 수렴한다고 해요. L에 꼭 도착할 필요는 없어요. // If the terms come ever closer to one number L as n grows, the sequence converges to L. It need not ever reach L.
= 발산에는 세 가지 // Three ways to diverge
% 모습 ; 예 ; 처음 몇 항 / 끝없이 커진다 (∞) ; 2n ; 2, 4, 6, 8, … / 끝없이 작아진다 (−∞) ; −n^2 ; −1, −4, −9, … / 왔다 갔다 (진동) ; (−1)^n ; −1, 1, −1, 1, … // look ; example ; first terms / grows without end (∞) ; 2n ; 2, 4, 6, 8, … / falls without end (−∞) ; −n^2 ; −1, −4, −9, … / swings (oscillates) ; (−1)^n ; −1, 1, −1, 1, …
+ 진동해도 폭이 0으로 줄면 수렴해요! {(−1)^n|n} 은 −1, {1|2}, −{1|3}, … 로 왔다 갔다 하지만 0으로 가요. // Swings that shrink to nothing do converge! {(−1)^n|n} jumps −1, {1|2}, −{1|3}, … yet heads for 0.
= 극한끼리 계산하기 // Calculating with limits
- 두 수열이 모두 수렴하면 합, 차, 곱의 극한은 극한의 합, 차, 곱이에요. // If both sequences converge, the limit of a sum, difference or product is that of the limits.
- 몫은 분모의 극한이 0이 아닐 때만 돼요. // Quotients need a bottom limit that is not 0.
- 끼워 넣기: 양쪽이 같은 L로 가면 사이에 낀 것도 L로 가요. // Squeeze: if both sides go to L, so does whatever is between.
? {1|n} 은 수렴할까요? // Does {1|n} converge?
> 1, {1|2}, {1|3}, {1|4}, …
> 분모가 커질수록 0에 가까워진다 || the larger the bottom, the closer to 0
> 0으로 수렴 || converges to 0
? (−1)^n 은? // And (−1)^n?
> −1, 1, −1, 1, …
> 한 값에 다가가지 않는다 || it never settles on one value
> 발산 (진동) || diverges (oscillates)
? 2n − 5 는? // And 2n − 5?
> −3, −1, 1, 3, 5, …
> 2씩 끝없이 커진다 || grows by 2 for ever
> ∞로 발산 || diverges to ∞
? 모든 n에서 3 − {1|n} ≤ aₙ ≤ 3 + {2|n} 일 때 lim (n→∞) aₙ 은? // For every n, 3 − {1|n} ≤ aₙ ≤ 3 + {2|n}. Find lim (n→∞) aₙ.
> 3 - {1|n} → 3 - 0 = 3
> 3 + {2|n} → 3 + 0 = 3
> 3 :: 양쪽이 3으로 가니 사이에 낀 것도 3 // Both sides go to 3, so it is squeezed
! 왔다 갔다 하면 모두 발산 :: 폭이 0으로 줄면 수렴 // Anything that swings diverges :: Not if the swing shrinks to 0
! 극한에 도착해야 수렴 :: 한없이 가까워지면 된다 // It must reach the limit :: Coming ever closer is enough
! ∞로 수렴한다 :: ∞는 수가 아니므로 발산 // It converges to ∞ :: ∞ is no number: it diverges
& 모든 항이 5인 수열의 극한은? :: 5 // Limit of 5, 5, 5, …? :: 5
& 2 + {1|n} 의 극한은? :: 2 // Limit of 2 + {1|n}? :: 2
& 0, 1, 0, 1, … 은? :: 발산 (진동) // 0, 1, 0, 1, …? :: Diverges, oscillating
* 한 수로 한없이 다가가면 수렴, 나머지는 모두 발산. // Heading for one number is convergence; all else diverges.
# 분수 꼴의 극한
~ 재산이 100조인 부자에게 5천 원은 있으나 없으나 똑같아요. n이 아주 크면 n^2 옆의 5n도 그런 신세예요. // To someone with a hundred trillion won, five thousand is nothing. When n is huge, 5n beside n^2 is just as tiny.
= 가장 센 항만 남는다 // Only the strongest term survives
@ tb; n,10,100,1000/{4n − 1|2n + 5},1.56,1.946,1.9945 :: 2로 다가간다 // Heading for 2
- 분모의 가장 높은 차수를 찾아요. // Find the highest power in the bottom.
- 분자와 분모의 모든 항을 그것으로 나눠요. // Divide every term, top and bottom, by it.
- {1|n}, {1|n^2} 처럼 분모에 n이 남은 것은 0으로 가요. // Whatever still has n below, such as {1|n}, goes to 0.
= 차수를 보면 답이 보인다 // The powers tell the answer
% 분자와 분모의 차수 ; 극한 ; 예 / 분자 < 분모 ; 0 ; {n|n^2 + 1} → 0 / 분자 = 분모 ; 최고차 계수의 비 ; {3n^2|2n^2 + n} → {3|2} / 분자 > 분모 ; ∞ 또는 −∞ (발산) ; {n^2|n + 1} → ∞ // powers, top and bottom ; limit ; example / top < bottom ; 0 ; {n|n^2 + 1} → 0 / top = bottom ; ratio of leading coefficients ; {3n^2|2n^2 + n} → {3|2} / top > bottom ; ∞ or −∞, diverges ; {n^2|n + 1} → ∞
+ 거꾸로 "0이 아닌 수로 수렴한다"고 하면 분자와 분모의 차수가 같다는 뜻이에요! // The other way round: if it converges to a number other than 0, the powers must match!
? lim (n→∞) {4n − 1|2n + 5} 는? // Find lim (n→∞) {4n − 1|2n + 5}.
> n으로 나눈다: {4 − 1/n|2 + 5/n} || divide by n: {4 − 1/n|2 + 5/n}
> {4 − 0|2 + 0}
> 2
? lim (n→∞) {(n + 1)(2n − 1)|3n^2} 은? // Find lim (n→∞) {(n + 1)(2n − 1)|3n^2}.
> 분자를 펼친다: 2n^2 + n - 1 || expand the top: 2n^2 + n - 1
> n^2 으로 나눈다: {2 + 1/n − 1/n^2|3} || divide by n^2: {2 + 1/n − 1/n^2|3}
> {2|3}
? lim (n→∞) {an^2 + 5n|2n + 1} = b 일 때 a, b는? // lim (n→∞) {an^2 + 5n|2n + 1} = b. Find a and b.
> a ≠ 0 이면 분자의 차수가 더 높아 발산 → a = 0 || if a ≠ 0 the top has the higher power and it diverges → a = 0
> lim (n→∞) {5n|2n + 1} = {5|2}
> a = 0,  b = {5|2}
? lim (n→∞) {1 + 2 + 3 + … + n|n^2} 은? // Find lim (n→∞) {1 + 2 + 3 + … + n|n^2}.
> 1 + 2 + … + n = {n(n + 1)|2} :: 항의 수도 늘어나므로 먼저 합을 구한다 // The number of terms grows too, so add first
> {n^2 + n|2n^2} = {1 + 1/n|2}
> {1|2}
! {∞|∞} = 1 :: 나누어 정리하기 전에는 모른다 // {∞|∞} = 1 :: Unknown until you divide
! 분자만 나눈다 :: 위아래를 함께 나눈다 // Dividing only the top :: Divide both
! {1 + 2 + … + n|n^2} 의 각 항이 0으로 가니 0 :: 항의 수가 늘어나면 따로 볼 수 없다 // Each term of {1 + 2 + … + n|n^2} goes to 0, so 0 :: Not when the number of terms grows
& {6n + 1|3n − 2} 의 극한은? :: 2 // Limit of {6n + 1|3n − 2}? :: 2
& {5n|n^2 + 1} 의 극한은? :: 0 // Limit of {5n|n^2 + 1}? :: 0
& {n^2|n + 3} 은? :: ∞ (발산) // {n^2|n + 3}? :: ∞, diverges
* 분모의 최고차항으로 나누면 센 항만 남는다. // Divide by the bottom’s highest power; only the strongest terms stay.
# ∞ − ∞ 꼴
~ 빌딩 두 채가 끝없이 자라요. 높이의 차이는? 0일 수도, 2일 수도, 끝없이 벌어질 수도 있어요. "∞ − ∞"만 보고는 아무도 몰라요. // Two towers grow for ever. Their difference? It could be 0, or 2, or widen without end. From “∞ − ∞” alone nobody can tell.
= 뺄셈을 다른 모양으로 // Change the shape of the subtraction
@ tb; n,10,100,1000/차이//gap,1.83,1.98,1.998 :: 둘 다 끝없이 크지만 차이는 2로 간다 // Both are endless, yet the gap heads for 2
% 모양 ; 할 일 / √ 가 있다 ; 유리화해서 분수로 / 다항식이다 ; 최고차항으로 묶는다 // shape ; do / has a root ; rationalize into a fraction / polynomial ; take out the highest power
= 유리화 따라 하기 // Rationalizing step by step
$ √(n^2 + 4n) − n = {4n|√(n^2 + 4n) + n} → 2
- √(A) − B 에 {√(A) + B|√(A) + B} 를 곱해요. 1을 곱한 셈이라 값은 그대로! // Multiply √(A) − B by {√(A) + B|√(A) + B}; that is 1, so nothing changes.
- 분자는 A − B^2 이 되어 근호가 사라져요. // The top becomes A − B^2 and the root is gone.
- 이제 {∞|∞} 꼴. 최고차항으로 나눠요. // Now it is {∞|∞}: divide by the highest power.
+ 나눌 때 √(n^2 + 4n) ÷ n = √(1 + {4|n}). 근호 안으로 들어갈 때는 n^2 으로 나누는 거예요. // Note that √(n^2 + 4n) ÷ n = √(1 + {4|n}): inside the root you divide by n^2.
? lim (n→∞) (√(n^2 + 2n) − n) 은? // Find lim (n→∞) (√(n^2 + 2n) − n).
> {(n^2 + 2n) − n^2|√(n^2 + 2n) + n} = {2n|√(n^2 + 2n) + n} :: 합을 위아래에 곱한다 // Multiply top and bottom by the sum
> {2|√(1 + 2/n) + 1} :: n으로 나눈다 // Divide by n
> {2|1 + 1} = 1
? lim (n→∞) (n^2 − 5n) 은? // Find lim (n→∞) (n^2 − 5n).
> n^2(1 - {5|n}) :: 최고차항으로 묶는다 // Take out the highest power
> 1 - {5|n} → 1 이고 n^2 → ∞ || 1 - {5|n} → 1 while n^2 → ∞
> ∞ (발산) || ∞ (diverges)
? lim (n→∞) √(n)(√(n + 1) − √(n)) 은? // Find lim (n→∞) √(n)(√(n + 1) − √(n)).
> √(n + 1) - √(n) = {1|√(n + 1) + √(n)} :: 유리화. (n + 1) − n = 1 // Rationalize: (n + 1) − n = 1
> {√(n)|√(n + 1) + √(n)} = {1|√(1 + 1/n) + 1} :: √(n) 으로 나눈다 // Divide by √(n)
> {1|2}
? lim (n→∞) {1|√(n^2 + 6n) − n} 은? // Find lim (n→∞) {1|√(n^2 + 6n) − n}.
> 분모를 유리화: √(n^2 + 6n) - n = {6n|√(n^2 + 6n) + n} || the bottom: √(n^2 + 6n) - n = {6n|√(n^2 + 6n) + n}
> → {6|1 + 1} = 3
> {1|3}
! ∞ − ∞ = 0 :: 정리하기 전에는 모른다 // ∞ − ∞ = 0 :: Unknown until reshaped
! √(n^2 + 4n) = n + 2√(n) :: 근호는 더하기에서 나눌 수 없다 // √(n^2 + 4n) = n + 2√(n) :: Roots do not split over +
! 유리화할 때 분자에만 곱한다 :: 위아래에 같이 곱한다 // Multiplying only the top :: Multiply both
& √(n^2 + 8n) − n 의 극한은? :: 4 // Limit of √(n^2 + 8n) − n? :: 4
& n − n^2 은? :: −∞ (발산) // n − n^2? :: −∞, diverges
& √(n + 1) − √(n) 의 극한은? :: 0 // Limit of √(n + 1) − √(n)? :: 0
* √ 는 유리화, 다항식은 묶기. ∞ − ∞ 를 0으로 쓰지 않는다. // Roots: rationalize. Polynomials: factor. Never write ∞ − ∞ = 0.
# 등비수열의 극한
~ 복사기로 90% 크기로 줄여 복사하고, 그 복사본을 또 90%로… 스무 번쯤 하면 글씨가 거의 점이 돼요. 1보다 작은 수를 계속 곱하면 사라지거든요. // Copy a page at 90%, copy that copy at 90%, and so on. After twenty rounds the letters are specks. Keep multiplying by less than 1 and things vanish.
= r이 어디에 있느냐 // Where is r?
@ nl; -2; 2; 1; o-1; c1; s-1:1 :: −1 < r ≤ 1 일 때만 수렴한다 // It converges only for −1 < r ≤ 1
% r ; r^n 의 극한 ; 예 / r > 1 ; ∞ (발산) ; 2, 4, 8, … / r = 1 ; 1 ; 1, 1, 1, … / −1 < r < 1 ; 0 ; {1|2}, {1|4}, {1|8}, … / r = −1 ; 진동 (발산) ; −1, 1, −1, … / r < −1 ; 진동하며 커진다 (발산) ; −2, 4, −8, … // r ; limit of r^n ; example / r > 1 ; ∞, diverges ; 2, 4, 8, … / r = 1 ; 1 ; 1, 1, 1, … / −1 < r < 1 ; 0 ; {1|2}, {1|4}, {1|8}, … / r = −1 ; oscillates ; −1, 1, −1, … / r < −1 ; swings ever wider ; −2, 4, −8, …
= 수렴할 조건 // When does it converge?
- r^n 이 수렴: −1 < r ≤ 1 (1은 넣고 −1은 뺀다!) // r^n converges when −1 < r ≤ 1: include 1, leave out −1!
- a × r^(n − 1) 이 수렴: a = 0 이거나 −1 < r ≤ 1 // a × r^(n − 1) converges when a = 0 or −1 < r ≤ 1.
= 분수일 때 // In fractions
+ 3^n 과 2^n 이 섞여 있으면 밑이 가장 큰 3^n 으로 나눠요. 2^n ÷ 3^n = ({2|3})^n → 0 이니까요. // If 3^n and 2^n are mixed, divide by the larger one, 3^n, since 2^n ÷ 3^n = ({2|3})^n → 0.
? lim (n→∞) ({2|3})^n 은? // Find lim (n→∞) ({2|3})^n.
> −1 < {2|3} < 1
> 곱할수록 작아진다: 0.67, 0.44, 0.30, … || it shrinks: 0.67, 0.44, 0.30, …
> 0
? lim (n→∞) {3^n + 2^n|3^n − 1} 은? // Find lim (n→∞) {3^n + 2^n|3^n − 1}.
> 3^n 으로 나눈다: {1 + (2/3)^n|1 − (1/3)^n} || divide by 3^n: {1 + (2/3)^n|1 − (1/3)^n}
> {1 + 0|1 − 0}
> 1
? 수열 (x − 2)^n 이 수렴하는 x의 범위는? // For which x does (x − 2)^n converge?
> −1 < x - 2 ≤ 1 :: 1은 들어간다 // 1 is included
> 양쪽에 2를 더한다 || add 2 everywhere
> 1 < x ≤ 3
? r > 0 일 때 lim (n→∞) {r^n|1 + r^n} 을 r의 범위에 따라 구하면? // For r > 0, find lim (n→∞) {r^n|1 + r^n} for each range of r.
> 0 < r < 1: {0|1 + 0} = 0
> r = 1: {1|1 + 1} = {1|2}
> r > 1: {1|(1/r)^n + 1} → {1|0 + 1} = 1 :: r^n으로 나눈다 // Divide by r^n
> 0, {1|2}, 1
! 수렴 조건에 −1도 넣는다 :: −1이면 진동한다 // −1 also converges :: At −1 it oscillates
! r = 1 을 빠뜨린다 :: 1, 1, 1, … 은 1로 수렴 // Forgetting r = 1 :: 1, 1, 1, … converges to 1
! {5^n|3^n} = {5|3} :: ({5|3})^n → ∞ // {5^n|3^n} = {5|3} :: It is ({5|3})^n → ∞
& (−0.9)^n 의 극한은? :: 0 // Limit of (−0.9)^n? :: 0
& (1.01)^n 은? :: ∞ (발산) // (1.01)^n? :: ∞, diverges
& {2^n|2^n + 1} 의 극한은? :: 1 // Limit of {2^n|2^n + 1}? :: 1
* −1과 1 사이면 0, 딱 1이면 1, 나머지는 발산. // Between −1 and 1: 0. Exactly 1: 1. The rest diverge.
# 급수
~ 끝없이 많은 수를 더할 수 있을까요? 하루 종일 더해도 끝나지 않을 텐데! 그래서 "여기까지 더한 값"을 차례로 적고, 그 값들이 어디로 가는지를 봐요. // Can you add endlessly many numbers? You would never finish! So write down the running totals and watch where they head.
= 부분합의 극한 // The limit of the running totals
$ S = lim (n→∞) (a₁ + a₂ + … + aₙ)
@ tb; n,1,2,3,4/더하는 수//add,{1|2},{1|4},{1|8},{1|16}/여기까지//so far,{1|2},{3|4},{7|8},{15|16} :: 부분합이 1로 다가간다 // The totals head for 1
- 먼저 n개까지의 합 Sₙ 을 n의 식으로 구해요. // First find Sₙ, the sum of n terms, as a formula in n.
- 그다음 n → ∞ 로 보내요. // Then let n → ∞.
= 항이 0으로 가야 하지만 // The terms must go to 0, but…
% 아는 것 ; 말할 수 있는 것 / 급수가 수렴 ; aₙ → 0 이다 / aₙ → 0 이 아니다 ; 급수는 발산 / aₙ → 0 이다 ; 아직 모른다! // you know ; you may say / the series converges ; aₙ → 0 / aₙ does not go to 0 ; the series diverges / aₙ → 0 ; nothing yet!
+ 1 + {1|2} + {1|3} + {1|4} + … 는 항이 0으로 가는데도 합이 끝없이 커져요. {1|3} + {1|4} > {1|2}, {1|5} + … + {1|8} > {1|2}, … 처럼 {1|2} 보다 큰 묶음이 끝없이 나오거든요. // In 1 + {1|2} + {1|3} + {1|4} + … the terms go to 0, yet the sum is endless: {1|3} + {1|4} > {1|2}, {1|5} + … + {1|8} > {1|2}, … groups above {1|2} never stop coming.
= 이웃끼리 지우기 // Neighbours cancel
$ {1|n(n + 1)} = {1|n} − {1|n + 1}
@ ex; (1 − {1|2}) + ({1|2} − {1|3}); + ({1|3} − {1|4}) + …; = 1 − {1|n + 1} :: 가운데는 모두 지워지고 처음과 끝만 남는다 // The middle cancels; only the ends survive
? Σ {n|n + 1} 은 수렴할까요? // Does Σ {n|n + 1} converge?
> {n|n + 1} → 1 :: 항이 0으로 가지 않는다 // The terms do not go to 0
> 거의 1씩을 끝없이 더한다 || you keep adding almost 1
> 발산 || diverges
? Σ (n=1 → ∞) {1|n(n + 1)} 은? // Find Σ (n=1 → ∞) {1|n(n + 1)}.
> {1|n(n + 1)} = {1|n} - {1|n + 1}
> Sₙ = 1 - {1|n + 1} :: 가운데가 모두 지워진다 // The middle all cancels
> n → ∞ : 1
? Σ (a의 제n항 − 3)이 수렴할 때 a의 제n항의 극한은? // Σ (aₙ − 3) converges. Find the limit of aₙ.
> 급수가 수렴 → 더하는 항은 0으로 간다 || the series converges → its terms go to 0
> aₙ - 3 → 0
> 3
? Σ (n=1 → ∞) {2|n(n + 2)} 는? // Find Σ (n=1 → ∞) {2|n(n + 2)}.
> {2|n(n + 2)} = {1|n} - {1|n + 2} :: 통분하면 확인된다 // Check with a common denominator
> Sₙ = 1 + {1|2} - {1|n + 1} - {1|n + 2} :: 두 칸씩 떨어져 지워지니 앞에 2개, 뒤에 2개가 남는다 // Cancelling two apart leaves two at each end
> 1 + {1|2} = {3|2}
! aₙ → 0 이면 급수도 수렴 :: {1|n} 의 합은 끝없이 커진다 // aₙ → 0 means the series converges :: The sum of {1|n} is endless
! aₙ 의 극한이 급수의 합 :: 부분합 Sₙ 의 극한이 합 // The limit of aₙ is the sum :: The limit of Sₙ is
! 지워지고 남는 것은 늘 하나씩 :: 몇 칸 떨어져 지워지는지 써 보고 센다 // One term is always left at each end :: Write some terms and see
& Sₙ = {3n|n + 1} 이면 급수의 합은? :: 3 // Sₙ = {3n|n + 1}: the sum? :: 3
& Σ aₙ 이 수렴하면 aₙ 의 극한은? :: 0 // Σ aₙ converges: limit of aₙ? :: 0
& 2 + 2 + 2 + … 는? :: 발산 // 2 + 2 + 2 + …? :: Diverges
* 끝없는 합은 부분합의 극한. 항이 0으로 가는 것만으로는 부족하다. // An endless sum is the limit of running totals; terms going to 0 are not enough.
# 등비급수
~ 피자의 절반을 먹고, 남은 것의 절반을 먹고, 또 절반… 끝없이 먹어도 결국 피자 한 판! 끝없는 덧셈이 딱 1이 되는 순간이에요. // Eat half a pizza, then half of the rest, then half again… Eat for ever and it is still one pizza! An endless sum that is exactly 1.
= 언제 합이 있나 // When is there a sum?
$ a + ar + ar^2 + … = {a|1 − r}  (−1 < r < 1)
@ bar; 8:{1|2}; 4:{1|4}; 2:{1|8}; 1: ; 1:  :: {1|2} + {1|4} + {1|8} + … 는 막대 하나를 꼭 채운다 // {1|2} + {1|4} + {1|8} + … fills exactly one bar
+ −1 < r < 1 이면 r^n → 0 이라 {a(1 − r^n)|1 − r} 에서 r^n이 사라져요. // For −1 < r < 1, r^n → 0 and it vanishes from {a(1 − r^n)|1 − r}.
- 첫째항 a가 0이면 r과 상관없이 합은 0이에요. // If the first term a is 0 the sum is 0 for any r.
- r이 1 이상이거나 −1 이하이면 합이 없어요. // If r is 1 or more, or −1 or less, there is no sum.
= 끝없는 소수도 등비급수 // Repeating decimals are geometric
+ 0.333… = 0.3 + 0.03 + 0.003 + … = {0.3|1 − 0.1} = {1|3}. 그리고 0.999… = {0.9|1 − 0.1} = 1. 정확히 1이에요! // 0.333… = 0.3 + 0.03 + 0.003 + … = {0.3|1 − 0.1} = {1|3}. And 0.999… = {0.9|1 − 0.1} = 1, exactly 1!
= 도형에서 찾기 // In figures
- 첫 도형의 길이나 넓이 → 첫째항 a // The first length or area → a
- 닮음비를 찾아요. 길이의 비가 k면 넓이의 비는 k^2 → 공비 r // Find the similarity ratio: k for lengths means k^2 for areas → r
- {a|1 − r} 에 넣어요. // Put them into {a|1 − r}.
? 1 + {1|3} + {1|9} + … 는? // Find 1 + {1|3} + {1|9} + ….
> a = 1,  r = {1|3}
> {1|1 − 1/3} = 1 ÷ {2|3}
> {3|2}
? 공을 10 m에서 떨어뜨리면 매번 절반 높이로 튑니다. 움직인 거리는 모두? // A ball dropped from 10 m bounces to half its height each time. How far does it travel in all?
> 처음 내려온 거리 10 || the first fall: 10
> 그 뒤는 올라가고 내려오고: 2 × 5 + 2 × 2.5 + … || then up and down: 2 × 5 + 2 × 2.5 + …
> 2 × {5|1 − 0.5} = 20
> 10 + 20 = 30 → 30 m
? Σ ({x|2})^n 이 수렴하는 x의 범위는? // For which x does Σ ({x|2})^n converge?
> −1 < {x|2} < 1 :: 급수는 r = 1 도 안 된다 // For a series, r = 1 fails too
> −2 < x < 2
? 한 변이 4인 정사각형의 각 변의 중점을 이어 새 정사각형을 만들기를 끝없이 되풀이할 때 넓이의 합은? // Join the midpoints of a square of side 4 to make a new square, and repeat for ever. Find the sum of all the areas.
> 첫 넓이: 4^2 = 16 → a = 16 || first area: 4^2 = 16 → a = 16
> 다음 한 변: √(2^2 + 2^2) = 2√(2) → 넓이 8 || next side: √(2^2 + 2^2) = 2√(2) → area 8
> r = {8|16} = {1|2}
> {16|1 − 1/2} = 32
! r = 1 이어도 합이 있다 :: a를 끝없이 더하므로 발산 // r = 1 has a sum :: Adding a for ever diverges
! 공의 거리를 10 + 5 + 2.5 + … 로 센다 :: 튄 높이는 올라가고 내려와 두 번씩 // The ball travels 10 + 5 + 2.5 + … :: Each bounce counts twice, up and down
! 넓이의 공비에 길이의 비를 쓴다 :: 제곱해야 한다 // Using the length ratio for areas :: Square it
& 4 + 2 + 1 + … 는? :: 8 // 4 + 2 + 1 + …? :: 8
& 1 − {1|2} + {1|4} − … 는? :: {2|3} // 1 − {1|2} + {1|4} − …? :: {2|3}
& 1 + 2 + 4 + … 는? :: 발산 // 1 + 2 + 4 + …? :: Diverges
* −1 < r < 1 이면 끝없는 합은 {첫째항|1 − 공비}. // For −1 < r < 1 the endless sum is {first term|1 − ratio}.`;

  W.h3u5 = `
# e와 자연로그
~ 100원을 이자 100%로 1년 맡기면 200원. 반년마다 50%씩 나눠 받으면 225원! 매달, 매일, 매초로 쪼개면 끝없이 늘까요? 아니에요. 271.8…원에서 멈춰요. // 100 won at 100% a year makes 200. Paid as 50% twice, 225! Split it by month, day, second: does it grow for ever? No, it stops at 271.8….
= e는 어디서 왔나 // Where e comes from
$ e = lim (n→∞) (1 + {1|n})^n = 2.71828…
@ tb; n,1,2,12,365/(1 + {1|n})^n,2,2.25,2.613,2.715 :: 쪼갤수록 e로 다가간다 // Finer splitting heads for e
$ lim (x→0) (1 + x)^(1/x) = e
+ 모양이 중요해요: (1 + ■)^(1/■) 에서 두 ■가 똑같고 0으로 갈 때만 e! // The shape matters: in (1 + ■)^(1/■) both ■ must be the same and go to 0. Only then is it e!
= 자연로그 ln // The natural log
@ gr; -3,5,-3,5; =; E2.718; L2.718; P1,0; p0,1; p1,0 :: y = e^x 와 y = ln x 는 y = x 에 대해 서로 거울 // y = e^x and y = ln x mirror each other in y = x
- ln x 는 밑이 e인 로그: e를 몇 제곱하면 x가 되나? // ln x is the log with base e: what power of e gives x?
- ln e = 1, ln 1 = 0
- ln e^x = x, e^(ln x) = x (서로 되돌린다) // ln e^x = x and e^(ln x) = x: they undo each other.
= 꼭 기억할 두 극한 // Two limits to remember
$ lim (x→0) {e^x − 1|x} = 1,  lim (x→0) {ln(1 + x)|x} = 1
+ x가 0에 가까울 때 e^x 는 거의 1 + x, ln(1 + x)는 거의 x라는 뜻이에요. // Near 0, e^x is almost 1 + x and ln(1 + x) is almost x.
? lim (x→0) (1 + 2x)^(1/x) 은? // Find lim (x→0) (1 + 2x)^(1/x).
> 속이 2x이니 지수도 {1|2x} 여야 한다 || the inside is 2x, so the power should be {1|2x}
> (1 + 2x)^(1/x) = ((1 + 2x)^(1/2x))^2 :: {1|x} = {1|2x} × 2
> e^2
? lim (x→0) {e^(3x) − 1|x} 은? // Find lim (x→0) {e^(3x) − 1|x}.
> {e^(3x) − 1|3x} × 3 :: 분모를 3x로 맞추고 3을 곱한다 // Make the bottom 3x and multiply by 3
> 1 × 3 = 3
? ln e^5 과 e^(ln 7) 의 값은? // Find ln e^5 and e^(ln 7).
> ln e^5 = 5 × ln e = 5
> e^(ln 7) = 7 :: 로그의 뜻 그대로 // By the very meaning of a log
> 5, 7
? lim (x→0) {ln(1 + 4x)|e^(2x) − 1} 은? // Find lim (x→0) {ln(1 + 4x)|e^(2x) − 1}.
> 위: {ln(1 + 4x)|4x} × 4x || top: {ln(1 + 4x)|4x} × 4x
> 아래: {e^(2x) − 1|2x} × 2x || bottom: {e^(2x) − 1|2x} × 2x
> {1 × 4x|1 × 2x} → 2
! (1 + 2x)^(1/x) → e :: 속과 지수가 짝이 맞아야 한다. e^2 // (1 + 2x)^(1/x) → e :: Inside and power must match: e^2
! {e^(3x) − 1|x} → 1 :: 분모가 3x일 때 1. 답은 3 // {e^(3x) − 1|x} → 1 :: That needs 3x below; it is 3
! ln(a + b) = ln a + ln b :: 곱일 때만 ln ab = ln a + ln b // ln(a + b) = ln a + ln b :: Only ln ab = ln a + ln b
& ln {1|e} 은? :: −1 // ln {1|e}? :: −1
& ln 2 + ln 5는? :: ln 10 // ln 2 + ln 5? :: ln 10
& {ln(1 + 5x)|x} 의 x → 0 극한은? :: 5 // Limit of {ln(1 + 5x)|x} as x → 0? :: 5
* e는 이자를 쉬지 않고 붙일 때의 수, ln은 e를 되돌리는 로그. // e is what non-stop interest makes; ln is the log that undoes it.
# 기본 미분 공식
~ 놀이공원에서 "높이가 곧 기울기"인 미끄럼틀이 있다면? 높이 1에서 기울기 1, 높이 5에서 기울기 5! 그런 곡선은 딱 한 종류, e^x 예요. // Imagine a slide whose steepness always equals its height: 1 at height 1, 5 at height 5! Only one kind of curve does that: e^x.
= 네 가지 기본 // The basic four
$ (e^x)′ = e^x,  (ln x)′ = {1|x}
$ (sin x)′ = cos x,  (cos x)′ = −sin x
@ gr; -3,2.5,-1,7; E2.718; P1,1; p0,1 :: y = e^x 는 x = 0 에서 높이 1, 기울기 1 // y = e^x at x = 0: height 1, slope 1
= sin의 기울기는 cos // The slope of sin is cos
@ gr; -0.4,6.8,-1.5,1.5; S1; C1; p1.571,1; p4.712,-1; p0.785,0.707; p3.927,-0.707 :: 파랑 sin x의 꼭대기와 바닥에서 빨강 cos x는 0 // Where the blue sin x has a peak or valley the red cos x is 0
+ sin x가 올라가는 곳에서 cos x는 양수, 내려가는 곳에서는 음수. 기울기를 그린 것이 바로 cos x예요. // Where sin x rises cos x is positive, where it falls cos x is negative: cos x is the graph of the slope.
= 밑이 e가 아니면 // When the base is not e
$ (a^x)′ = a^x ln a,  (log_a x)′ = {1|x ln a}
% 함수 ; 도함수 / 3e^x ; 3e^x / 2^x ; 2^x ln 2 / 5 ln x ; {5|x} / −4 cos x ; 4 sin x // function ; derivative / 3e^x ; 3e^x / 2^x ; 2^x ln 2 / 5 ln x ; {5|x} / −4 cos x ; 4 sin x
? y = 3e^x − 2 ln x 를 미분하세요. // Differentiate y = 3e^x − 2 ln x.
> (3e^x)′ = 3e^x,  (2 ln x)′ = {2|x}
> y′ = 3e^x - {2|x}
? y = x sin x 를 미분하세요. // Differentiate y = x sin x.
> 곱의 미분: (x)′ sin x + x (sin x)′ || product rule: (x)′ sin x + x (sin x)′
> y′ = sin x + x cos x
? y = e^x 의 x = 0 에서의 접선은? // Find the tangent to y = e^x at x = 0.
@ gr; -3,2.5,-1,7; E2.718; P1,1; p0,1
> 점: (0, e^0) = (0, 1) || point: (0, e^0) = (0, 1)
> 기울기: y′ = e^0 = 1 || slope: y′ = e^0 = 1
> y = x + 1
? f(x) = e^x (x^2 − 3) 의 극값을 갖는 x는? // For which x does f(x) = e^x (x^2 − 3) have extrema?
> f′(x) = e^x (x^2 − 3) + e^x × 2x :: 곱의 미분 // Product rule
> = e^x (x^2 + 2x − 3) = e^x (x + 3)(x − 1) :: e^x는 늘 양수 // e^x is always positive
> f′ = 0 → x = -3, 1 (부호가 바뀐다) || f′ = 0 → x = -3, 1 (the sign changes)
> x = -3 (극대), x = 1 (극소) || x = -3 (max), x = 1 (min)
! (cos x)′ = sin x :: −sin x. cos은 처음에 내려간다 // (cos x)′ = sin x :: −sin x, for cos starts by falling
! (e^x)′ = x e^(x − 1) :: 지수에 x가 있으면 이 규칙이 아니다 // (e^x)′ = x e^(x − 1) :: That rule is for x in the base
! (2^x)′ = 2^x :: ln 2 를 곱한다 // (2^x)′ = 2^x :: Times ln 2
& (4 sin x)′은? :: 4 cos x // (4 sin x)′? :: 4 cos x
& y = ln x 의 x = 2 에서의 기울기는? :: {1|2} // Slope of y = ln x at x = 2? :: {1|2}
& (e^x)″은? :: e^x // (e^x)″? :: e^x
* e^x는 그대로, ln x는 {1|x}, sin은 cos, cos은 −sin. // e^x stays, ln x gives {1|x}, sin gives cos, cos gives −sin.
# 몫의 미분
~ 우리 반 간식 한 사람 몫 = 과자 ÷ 학생 수. 과자가 늘면 좋지만 전학생이 오면 줄어요. 분수의 변화는 위의 변화와 아래의 변화가 싸우는 일이에요. // Your share = snacks ÷ students. More snacks help, new students hurt. A change in a fraction is a tug of war between top and bottom.
= 공식 // The formula
$ ({f|g})′ = {f′g − fg′|g^2}
- 위를 미분하고 아래는 그대로: f′g // Differentiate the top, keep the bottom: f′g
- 빼기, 위는 그대로 아래를 미분: − fg′ // Minus: keep the top, differentiate the bottom: − fg′
- 아래를 제곱해 밑에 깔기: g^2 // Square the bottom and put it underneath: g^2
+ 빼기라서 순서가 중요해요. "위 먼저!" 하고 외워요. 과자(위)가 늘면 몫이 커지니 f′ 앞이 플러스예요. // It is a subtraction, so order matters: “top first!” More snacks means a bigger share, so f′ comes with a plus.
= 분자가 1이면 더 간단 // Simpler when the top is 1
$ ({1|g})′ = −{g′|g^2}
@ gr; -4,4,-3,3; H1 :: y = {1|x} 는 어디서나 내려간다. 기울기는 −{1|x^2} // y = {1|x} falls everywhere; its slope is −{1|x^2}
= tan x의 미분 // Differentiating tan x
- tan x = {sin x|cos x} 이므로 // Since tan x = {sin x|cos x}
- 분자: cos x × cos x − sin x × (−sin x) = cos^2 x + sin^2 x = 1 // top: cos x × cos x − sin x × (−sin x) = cos^2 x + sin^2 x = 1
$ (tan x)′ = {1|cos^2 x}
? y = {x|x + 1} 를 미분하세요. // Differentiate y = {x|x + 1}.
> f = x, f′ = 1, g = x + 1, g′ = 1
> {1 × (x + 1) − x × 1|(x + 1)^2}
> {1|(x + 1)^2}
? y = {e^x|x} 를 미분하세요. // Differentiate y = {e^x|x}.
> {e^x × x − e^x × 1|x^2}
> {e^x (x − 1)|x^2} :: e^x로 묶는다 // Take out e^x
? y = {1|x^2 + 1} 의 x = 1 에서의 미분계수는? // Find the derivative of y = {1|x^2 + 1} at x = 1.
> y′ = -{2x|(x^2 + 1)^2} :: 분자가 1인 공식 // The formula with 1 on top
> x = 1 : -{2|2^2}
> -{1|2}
? f(x) = {2x|x^2 + 1} 의 최댓값은? // Find the maximum of f(x) = {2x|x^2 + 1}.
> f′(x) = {2(x^2 + 1) − 2x × 2x|(x^2 + 1)^2} = {2 − 2x^2|(x^2 + 1)^2}
> f′(x) = 0 → x = 1, −1
> f(1) = 1, f(−1) = −1, x가 아주 크거나 작으면 0에 가깝다 || f(1) = 1, f(−1) = −1, and far away it is near 0
> 1
! ({f|g})′ = {f′|g′} :: 따로 미분해 나누지 않는다 // ({f|g})′ = {f′|g′} :: Never differentiate separately
! 분자를 fg′ − f′g 로 쓴다 :: f′g − fg′. 거꾸로 쓰면 부호가 반대 // Top as fg′ − f′g :: f′g − fg′, or the sign flips
! 분모를 제곱하지 않는다 :: g^2 // Not squaring the bottom :: It is g^2
& ({1|x})′은? :: −{1|x^2} // ({1|x})′? :: −{1|x^2}
& ({1|x + 2})′은? :: −{1|(x + 2)^2} // ({1|x + 2})′? :: −{1|(x + 2)^2}
& tan x의 x = 0 에서의 기울기는? :: 1 // Slope of tan x at x = 0? :: 1
* 위 미분 × 아래 − 위 × 아래 미분, 그리고 아래의 제곱으로 나눈다. // Top′ × bottom − top × bottom′, over the bottom squared.
# 합성함수의 미분
~ 러시아 인형(마트료시카)을 열 때는 겉부터 차례로 열죠? 합성함수도 똑같아요. 겉을 미분하고, 속을 미분하고, 모두 곱해요. // You open nesting dolls from the outside in. Do the same here: differentiate the outside, then the inside, and multiply.
= 겉과 속 // Outside and inside
$ (f(g(x)))′ = f′(g(x)) × g′(x)
@ ex; (2x + 1)^5; 5(2x + 1)^4 × 2 :: 겉은 ■^5, 속은 2x + 1. 속은 그대로 두고 겉을 미분한 뒤 × 2 // The outside is ■^5, the inside 2x + 1. Leave the inside alone, then × 2
- 속을 ■로 가려요. (2x + 1)^5 → ■^5 // Cover the inside with ■: (2x + 1)^5 → ■^5
- 겉을 미분: 5■^4 (■는 그대로) // Differentiate the outside: 5■^4, keeping ■
- 속의 미분을 곱하기: × 2 // Multiply by the derivative of the inside: × 2
= 왜 곱할까 // Why multiply?
+ 톱니바퀴를 떠올려요. x가 1 돌 때 u가 2 돌고, u가 1 돌 때 y가 3 돌면, x가 1 돌 때 y는 2 × 3 = 6 돌아요. 빠르기는 곱해져요. // Think of gears. If u turns 2 for each turn of x, and y turns 3 for each turn of u, then y turns 2 × 3 = 6 for each turn of x. Rates multiply.
$ {dy|dx} = {dy|du} × {du|dx}
= 자주 쓰는 모양 // Common shapes
% 함수 ; 도함수 / (ax + b)^n ; an(ax + b)^(n − 1) / e^(ax) ; ae^(ax) / sin ax ; a cos ax / ln f(x) ; {f′(x)|f(x)} / √(f(x)) ; {f′(x)|2√(f(x))} // function ; derivative / (ax + b)^n ; an(ax + b)^(n − 1) / e^(ax) ; ae^(ax) / sin ax ; a cos ax / ln f(x) ; {f′(x)|f(x)} / √(f(x)) ; {f′(x)|2√(f(x))}
? y = (2x + 1)^5 을 미분하세요. // Differentiate y = (2x + 1)^5.
> 겉: 5(2x + 1)^4 || outside: 5(2x + 1)^4
> 속: (2x + 1)′ = 2 || inside: (2x + 1)′ = 2
> 10(2x + 1)^4
? y = e^(−x^2) 을 미분하세요. // Differentiate y = e^(−x^2).
> 겉: e^(−x^2) 그대로 || outside: e^(−x^2), unchanged
> 속: (−x^2)′ = −2x || inside: (−x^2)′ = −2x
> y′ = -2x e^(−x^2)
? y = ln(cos x) 를 미분하세요. // Differentiate y = ln(cos x).
> 겉: {1|cos x} || outside: {1|cos x}
> 속: (cos x)′ = −sin x || inside: (cos x)′ = −sin x
> -{sin x|cos x} = -tan x
? y = sin^3 (2x) 를 미분하세요. // Differentiate y = sin^3 (2x).
> 세 겹: ■^3, sin ■, 2x || three layers: ■^3, sin ■, 2x
> 3 sin^2 (2x) × cos 2x × 2 :: 겉부터 차례로 // From the outside in
> 6 sin^2 (2x) cos 2x
! ((2x + 1)^5)′ = 5(2x + 1)^4 :: 속의 미분 2를 곱한다 // ((2x + 1)^5)′ = 5(2x + 1)^4 :: Times the inside derivative, 2
! 겉을 미분할 때 속도 함께 바꾼다 :: 속은 그대로 둔다 // Changing the inside while doing the outside :: Leave it as it is
! (e^(−x^2))′ = e^(−2x) :: 지수는 그대로, −2x는 앞에 곱한다 // (e^(−x^2))′ = e^(−2x) :: Keep the power; −2x multiplies in front
& (sin 3x)′은? :: 3 cos 3x // (sin 3x)′? :: 3 cos 3x
& (ln 5x)′은? :: {1|x} // (ln 5x)′? :: {1|x}
& (e^(4x))′은? :: 4e^(4x) // (e^(4x))′? :: 4e^(4x)
* 겉을 미분하고 속은 그대로, 그리고 속의 미분을 곱한다. // Differentiate the outside, keep the inside, times the inside’s derivative.
# 여러 가지 미분법
~ 개미가 종이 위를 기어가요. 몇 시에 가로 어디, 세로 어디에 있는지 따로 적었어요. 이 두 기록만으로 개미가 가는 방향의 기울기를 알 수 있을까요? 있어요! // An ant crawls on paper, and you note its across and up positions separately by time. Can you tell the slope of its path? Yes!
= 매개변수로 나타낸 함수 // Parametric curves
$ {dy|dx} = {dy/dt|dx/dt}
@ gr; -0.6,5,-1,9.5; P1,-2,1; P6,-15; p4,9 :: x = t + 1, y = t^2 이 그린 길과 t = 3 에서의 접선 // The path of x = t + 1, y = t^2 and its tangent at t = 3
+ 세로 빠르기 ÷ 가로 빠르기 = 기울기. 시간은 약분되어 사라져요. // Up speed ÷ across speed = slope. Time cancels out.
= 음함수 // Implicit functions
@ gr; -5.2,5.2,-4.2,4.2; O0,0,3.162,3.162; G0,0,1,3; P-0.3333,3.3333; p1,3 :: x^2 + y^2 = 10 위의 점 (1, 3)에서 접선은 반지름과 수직 // At (1, 3) on x^2 + y^2 = 10 the tangent is at right angles to the radius
- 양쪽을 x로 미분해요. // Differentiate both sides in x.
- y가 있는 항에는 y′ 이 하나씩 붙어요. (y^2)′ = 2y y′ (y도 x의 함수라 속의 미분을 곱하는 것) // Every y-term picks up a y′: (y^2)′ = 2y y′, for y is a function of x and the chain rule applies.
- y′ 에 대해 풀어요. // Solve for y′.
= 역함수 // Inverse functions
$ (f^(−1))′(b) = {1|f′(a)}  (b = f(a))
+ y = x 거울에 비추면 가로와 세로가 바뀌니 기울기 4는 {1|4} 이 돼요. // In the mirror y = x across and up swap, so slope 4 becomes {1|4}.
? x = t + 1, y = t^2 일 때 t = 3 에서 {dy|dx} 는? // x = t + 1, y = t^2. Find {dy|dx} at t = 3.
> {dx|dt} = 1,  {dy|dt} = 2t
> {dy|dx} = {2t|1} = 2t
> t = 3 : 6
? x^2 + y^2 = 10 위의 점 (1, 3)에서 접선의 기울기는? // Find the slope of the tangent to x^2 + y^2 = 10 at (1, 3).
> 2x + 2y y′ = 0 :: 양쪽을 x로 미분 // Differentiate both sides in x
> y′ = -{x|y}
> -{1|3}
? f(2) = 5, f′(2) = 4 일 때 역함수의 x = 5 에서의 미분계수는? // f(2) = 5 and f′(2) = 4. Find the derivative of the inverse at x = 5.
> f(2) = 5 → f^(−1)(5) = 2
> {1|f′(2)} = {1|4} :: 5가 아니라 2를 넣는다 // Put in 2, not 5
? y = x^x (x > 0) 을 미분하세요. // Differentiate y = x^x for x > 0.
> ln y = x ln x :: 밑과 지수에 모두 x가 있으면 로그를 씌운다 // With x in both base and power, take logs
> {y′|y} = ln x + x × {1|x} = ln x + 1 :: 양쪽을 미분 // Differentiate both sides
> y′ = x^x (ln x + 1)
! (y^2)′ = 2y :: 2y y′ // (y^2)′ = 2y :: 2y y′
! {dy|dx} = {dx/dt|dy/dt} :: 세로가 위 // {dy|dx} = {dx/dt|dy/dt} :: Up goes on top
! 역함수의 기울기에 {1|f′(5)} :: 짝이 되는 x = 2 를 넣는다 // Inverse slope {1|f′(5)} :: Use the partner, x = 2
& x = 2t, y = t^3, t = 1 에서 {dy|dx}는? :: {3|2} // x = 2t, y = t^3 at t = 1: {dy|dx}? :: {3|2}
& (xy)′은? (y는 x의 함수) :: y + xy′ // (xy)′, y a function of x? :: y + xy′
& f′(1) = 2면 역함수의 f(1)에서의 기울기는? :: {1|2} // f′(1) = 2: slope of the inverse at f(1)? :: {1|2}
* 매개변수는 나누고, 음함수는 y′을 붙이고, 역함수는 뒤집는다. // Parametric: divide. Implicit: attach y′. Inverse: flip.
# 이계도함수와 변곡점
~ 자전거로 굽은 길을 달려요. 핸들을 왼쪽으로 꺾다가 어느 순간 오른쪽으로 바꾸는 바로 그 자리! 거기가 변곡점이에요. // You cycle along a winding road, steering left, and then at one spot you switch to steering right. That spot is an inflection point.
= f″은 굽은 방향 // f″ tells the bend
@ gr; -1.6,1.6,-2.4,2.4; P1,0,-1.5,0; p0,0 :: x < 0 에서는 ∩, x > 0 에서는 ∪, 가운데가 변곡점 // ∩ for x < 0, ∪ for x > 0, the inflection point between
% f″(x) ; 모양 ; 기울기 f′ / 양수 ; 아래로 볼록 ∪ ; 점점 커진다 / 음수 ; 위로 볼록 ∩ ; 점점 작아진다 / 부호가 바뀐다 ; 변곡점 ; 커지다 작아지거나 그 반대 // f″(x) ; shape ; slope f′ / positive ; ∪, concave up ; growing / negative ; ∩, concave down ; shrinking / changes sign ; inflection point ; switches
+ 그릇처럼 물이 담기면 ∪, 우산처럼 흘러내리면 ∩! // ∪ holds water like a bowl; ∩ sheds it like an umbrella!
= 변곡점 찾기 // Finding inflection points
- f″(x) = 0 인 x를 찾아요. // Find where f″(x) = 0.
- 그 양쪽에서 f″의 부호가 바뀌는지 확인해요. // Check that f″ changes sign there.
- 바뀔 때만 변곡점! // Only then is it an inflection point!
= 극값도 가려낸다 // It also sorts extrema
$ f′(a) = 0, f″(a) > 0 → 극소,  f″(a) < 0 → 극대 // f′(a) = 0, f″(a) > 0 → minimum,  f″(a) < 0 → maximum
+ 평평한 곳인데 ∪ 모양이면 바닥, ∩ 모양이면 꼭대기니까요. // Flat inside a ∪ is a valley; flat inside a ∩ is a peak.
? f(x) = x^3 − 6x^2 의 변곡점은? // Find the inflection point of f(x) = x^3 − 6x^2.
@ gr; -1.6,6.6,-36,8; P1,-6,0,0; p2,-16,(2, −16)
> f′(x) = 3x^2 - 12x,  f″(x) = 6x - 12
> f″(x) = 0 → x = 2 (음수에서 양수로 바뀐다) || f″(x) = 0 → x = 2 (negative to positive)
> f(2) = 8 - 24 = -16 → (2, -16)
? f(x) = x^4 은 x = 0 에서 변곡점일까요? // Does f(x) = x^4 have an inflection point at x = 0?
@ gr; -1.7,1.7,-0.6,5; P1,0,0,0,0; p0,0
> f″(x) = 12x^2 → f″(0) = 0
> 양쪽에서 모두 양수 || positive on both sides :: 부호가 바뀌지 않는다 // No change of sign
> 아니다 || no
? f(x) = xe^(−x) 의 극값을 f″ 으로 판단하세요. // Use f″ to classify the extremum of f(x) = xe^(−x).
> f′(x) = e^(−x) − xe^(−x) = (1 − x)e^(−x) → x = 1
> f″(x) = −e^(−x) − (1 − x)e^(−x) = (x − 2)e^(−x)
> f″(1) = −{1|e} < 0 → 극대 || f″(1) = −{1|e} < 0 → maximum
> 극댓값 f(1) = {1|e} || maximum f(1) = {1|e}
? f(x) = x^3 + ax^2 + bx 의 변곡점이 (1, −2) 일 때 a, b는? // The inflection point of f(x) = x^3 + ax^2 + bx is (1, −2). Find a and b.
> f″(x) = 6x + 2a,  f″(1) = 0 → a = -3
> f(1) = 1 + a + b = -2 → b = 0
> a = -3,  b = 0
! f″(a) = 0 이면 변곡점 :: 부호가 바뀌어야 한다 // f″(a) = 0 means inflection :: The sign must change
! f″ > 0 이면 극대 :: ∪ 모양이므로 극소 // f″ > 0 is a maximum :: ∪ has a minimum
! f″(a) = 0 이면 극값이 아니다 :: 알 수 없다. x^4 은 극소! // f″(a) = 0 means no extremum :: Undecided: x^4 has a minimum!
& f″(x) = 2면 모양은? :: ∪ // f″(x) = 2: the shape? :: ∪
& y = x^3 의 변곡점은? :: (0, 0) // Inflection point of y = x^3? :: (0, 0)
& y = e^x 의 볼록한 방향은? :: 아래로 볼록 ∪ // How does y = e^x bend? :: ∪, concave up
* f″의 부호는 굽은 방향, 부호가 바뀌는 곳이 변곡점. // The sign of f″ is the bend; where it changes is an inflection point.`;

  W.h3u6 = `
# 기본 적분 공식
~ 영화를 거꾸로 돌리면 깨진 컵이 다시 붙어요. 적분은 미분 공식표를 거꾸로 돌리는 일! 새로 외울 것이 거의 없어요. // Play a film backwards and a broken cup mends itself. Integration is the derivative table played backwards, so there is hardly anything new to learn.
= 거꾸로 읽는 표 // The table backwards
$ ∫ e^x dx = e^x + C,  ∫ {1|x} dx = ln∣x∣ + C
$ ∫ sin x dx = −cos x + C,  ∫ cos x dx = sin x + C
% 미분하면 ; 그래서 적분하면 / (−cos x)′ = sin x ; ∫ sin x dx = −cos x + C / (tan x)′ = {1|cos^2 x} ; ∫ {1|cos^2 x} dx = tan x + C / ({a^x|ln a})′ = a^x ; ∫ a^x dx = {a^x|ln a} + C // differentiate ; so integrate / (−cos x)′ = sin x ; ∫ sin x dx = −cos x + C / (tan x)′ = {1|cos^2 x} ; ∫ {1|cos^2 x} dx = tan x + C / ({a^x|ln a})′ = a^x ; ∫ a^x dx = {a^x|ln a} + C
= 지수로 바꾸어 쓰기 // Rewrite as powers
$ ∫ x^n dx = {x^(n+1)|n + 1} + C  (n ≠ −1)
- √(x) = x^(1/2), {1|x^2} = x^(−2) 로 바꾸면 모두 같은 공식! // Write √(x) = x^(1/2) and {1|x^2} = x^(−2): one rule does them all!
- 단 하나 n = −1 만 예외. 그 빈자리를 ln∣x∣ 가 채워요. // The only exception is n = −1, and ln∣x∣ fills that gap.
= 넓이로 보기 // As an area
@ gr; -0.4,3.6,-0.4,1.4; D0,3.1416|S1; S1; p3.1416,0,π :: sin x의 산 하나의 넓이는 딱 2! // One hill of sin x has area exactly 2!
+ 답이 맞는지 궁금하면 미분해 보세요. 처음 식이 나오면 정답이에요. // Not sure? Differentiate your answer. If the original comes back, it is right.
? ∫ (e^x + {3|x}) dx 는? // Find ∫ (e^x + {3|x}) dx.
> ∫ e^x dx = e^x
> ∫ {3|x} dx = 3 ln∣x∣
> e^x + 3 ln∣x∣ + C
? ∫[0, π] sin x dx 는? // Find ∫[0, π] sin x dx.
@ gr; -0.4,3.6,-0.4,1.4; D0,3.1416|S1; S1; p3.1416,0,π
> [−cos x]⟨0, π⟩
> (−cos π) - (−cos 0) = 1 + 1
> 2
? ∫[1, 4] √(x) dx 는? // Find ∫[1, 4] √(x) dx.
@ gr; -0.5,5,-0.5,3; D1,4|R1; R1; p1,1; p4,2
> x^(1/2) → {2|3}x^(3/2) :: {3|2} 로 나누기 = {2|3} 곱하기 // Dividing by {3|2} is multiplying by {2|3}
> {2|3}(8 - 1) :: 4^(3/2) = 2^3 = 8
> {14|3}
? ∫[0, 1] {e^(2x) − 1|e^x + 1} dx 는? // Find ∫[0, 1] {e^(2x) − 1|e^x + 1} dx.
> e^(2x) - 1 = (e^x + 1)(e^x − 1) :: 합차 공식 // Difference of squares
> ∫[0, 1] (e^x − 1) dx = [e^x − x]⟨0, 1⟩
> (e - 1) - (1 - 0)
> e - 2
! ∫ sin x dx = cos x :: −cos x. 미분해서 확인 // ∫ sin x dx = cos x :: −cos x; check by differentiating
! ∫ {1|x} dx = {x^0|0} :: n = −1 은 예외. ln∣x∣ // ∫ {1|x} dx = {x^0|0} :: n = −1 is the exception: ln∣x∣
! ∫ {1|x^2} dx = ln x^2 :: x^(−2) → −{1|x} // ∫ {1|x^2} dx = ln x^2 :: x^(−2) → −{1|x}
& ∫ cos x dx는? :: sin x + C // ∫ cos x dx? :: sin x + C
& ∫[1, e] {1|x} dx는? :: 1 // ∫[1, e] {1|x} dx? :: 1
& ∫[0, 1] e^x dx는? :: e − 1 // ∫[0, 1] e^x dx? :: e − 1
* 미분표를 거꾸로 읽고, 미분해서 확인한다. // Read the derivative table backwards and check by differentiating.
# 치환적분
~ 긴 이름의 친구를 별명으로 부르면 편하죠? 복잡한 덩어리에 "t"라는 별명을 붙이면 어려운 적분이 갑자기 쉬워져요. // A nickname is handy for a friend with a long name. Call a messy lump “t” and a hard integral suddenly turns easy.
= 속과 "속의 미분"을 찾아라 // Spot the inside and its derivative
$ ∫ f(g(x)) g′(x) dx = ∫ f(t) dt  (t = g(x))
@ ex; ∫ {2x|x^2 + 1} dx; t = x^2 + 1,  dt = 2x dx; ∫ {1|t} dt :: 분모의 미분이 분자에 있다! // The derivative of the bottom sits on top!
- 속을 t로 놓아요. // Call the inside t.
- 양쪽을 미분해 dt = g′(x) dx 를 만들어요. // Differentiate: dt = g′(x) dx.
- x와 dx를 모두 t와 dt로 바꿔요. x가 남으면 안 돼요! // Turn every x and dx into t and dt, leaving no x behind!
- 적분하고 t를 원래대로 돌려놔요. // Integrate and put the old name back.
= 정적분이면 끝도 바꾼다 // Change the ends too
+ ∫[0, 2] 의 0과 2는 x의 값이에요. t의 세상으로 가면 끝도 t의 값으로 바꿔요. 그러면 되돌릴 필요가 없어요. // In ∫[0, 2] the 0 and 2 are values of x. In the world of t, change them to t-values; then there is no need to go back.
= 자주 나오는 두 모양 // Two frequent shapes
$ ∫ f(ax + b) dx = {1|a}F(ax + b) + C
$ ∫ {f′(x)|f(x)} dx = ln∣f(x)∣ + C
? ∫ (3x + 2)^4 dx 는? // Find ∫ (3x + 2)^4 dx.
> t = 3x + 2,  dt = 3 dx → dx = {1|3} dt
> {1|3} ∫ t^4 dt = {1|3} × {t^5|5}
> {(3x + 2)^5|15} + C
^ 미분하면 {5(3x + 2)^4 × 3|15} = (3x + 2)^4 // Differentiate: {5(3x + 2)^4 × 3|15} = (3x + 2)^4
? ∫[0, 2] {2x|x^2 + 1} dx 는? // Find ∫[0, 2] {2x|x^2 + 1} dx.
> t = x^2 + 1,  dt = 2x dx
> x = 0 → t = 1,  x = 2 → t = 5 :: 끝도 바꾼다 // Change the ends
> ∫[1, 5] {1|t} dt = ln 5 - ln 1
> ln 5
? ∫[0, π/2] sin^2 x cos x dx 는? // Find ∫[0, π/2] sin^2 x cos x dx.
> t = sin x,  dt = cos x dx
> x = 0 → t = 0,  x = {π|2} → t = 1
> ∫[0, 1] t^2 dt = {1|3}
? ∫[1, 2] x√(x − 1) dx 는? // Find ∫[1, 2] x√(x − 1) dx.
> t = x - 1 → x = t + 1, dx = dt :: 남은 x도 t로 바꾼다 // Turn the other x into t as well
> x = 1 → t = 0,  x = 2 → t = 1
> ∫[0, 1] (t + 1)t^(1/2) dt = ∫[0, 1] (t^(3/2) + t^(1/2)) dt
> {2|5} + {2|3} = {16|15}
! 끝을 바꾸지 않고 t로 계산한다 :: x의 끝을 t의 값으로 바꾼다 // Leaving the x-ends in a t-integral :: Convert them
! ∫ (3x + 2)^4 dx = {(3x + 2)^5|5} :: 3으로 한 번 더 나눈다 // ∫ (3x + 2)^4 dx = {(3x + 2)^5|5} :: Divide by 3 as well
! dx를 그냥 dt로 쓴다 :: dt = g′(x) dx 로 바꾼다 // Just writing dt for dx :: Use dt = g′(x) dx
& ∫ e^(2x) dx는? :: {1|2}e^(2x) + C // ∫ e^(2x) dx? :: {1|2}e^(2x) + C
& ∫ cos 3x dx는? :: {1|3} sin 3x + C // ∫ cos 3x dx? :: {1|3} sin 3x + C
& ∫ {cos x|sin x} dx는? :: ln∣sin x∣ + C // ∫ {cos x|sin x} dx? :: ln∣sin x∣ + C
* 속을 t로, dx를 dt로, 정적분이면 끝까지 바꾼다. // Inside to t, dx to dt, and the ends as well.
# 부분적분
~ 무거운 소파는 둘이 번갈아 들며 옮기죠. 부분적분도 어려운 적분을 두 함수가 역할을 바꿔 가며 쉬운 적분으로 옮기는 기술이에요. // Two people take turns shifting a heavy sofa. In integration by parts two functions swap roles to move a hard integral to an easy place.
= 곱의 미분을 거꾸로 // The product rule backwards
$ ∫ u v′ dx = uv − ∫ u′ v dx
@ ex; ∫ x cos x dx; u = x,  v′ = cos x; x sin x − ∫ sin x dx :: 미분하면 1이 되는 x를 u로 // Let u be x, which becomes 1
- 곱해진 두 함수 중 하나를 u, 하나를 v′ 으로 정해요. // Name one factor u and the other v′.
- u는 미분하고 v′ 은 적분해요. // Differentiate u, integrate v′.
- 남은 ∫ u′ v dx 가 더 쉬워지면 성공! // If ∫ u′ v dx is easier, you win!
= 누구를 u로? // Who should be u?
% 순서 ; 종류 ; 예 / 1 ; 로그 ; ln x / 2 ; 다항 ; x, x^2 / 3 ; 삼각 ; sin x / 4 ; 지수 ; e^x // order ; kind ; example / 1 ; logarithm ; ln x / 2 ; polynomial ; x, x^2 / 3 ; trigonometric ; sin x / 4 ; exponential ; e^x
+ 앞에 있을수록 u로 골라요. 로그는 적분하기 어렵지만 미분하면 {1|x} 로 간단해지고, e^x는 적분해도 그대로니까요. // The earlier in the list, the better as u. Logs are hard to integrate but become {1|x}; e^x does not mind being integrated.
= ln x 혼자 있을 때 // When ln x stands alone
+ 짝이 없으면 1을 불러와요. ln x = 1 × ln x 로 보고 v′ = 1 로 놓아요. // No partner? Invite 1: see ln x as 1 × ln x and let v′ = 1.
$ ∫ ln x dx = x ln x − x + C
? ∫ x cos x dx 는? // Find ∫ x cos x dx.
> u = x, v′ = cos x → u′ = 1, v = sin x
> x sin x - ∫ sin x dx
> x sin x + cos x + C
^ 미분하면 sin x + x cos x − sin x = x cos x // Differentiate: sin x + x cos x − sin x = x cos x
? ∫[1, e] ln x dx 는? // Find ∫[1, e] ln x dx.
@ gr; -0.4,4,-1.4,1.8; D1,2.71828|L2.71828; L2.71828; p2.71828,1; p1,0
> [x ln x − x]⟨1, e⟩
> (e × 1 - e) - (1 × 0 - 1) = 0 + 1
> 1
? ∫[0, 1] xe^(2x) dx 는? // Find ∫[0, 1] xe^(2x) dx.
> u = x, v′ = e^(2x) → u′ = 1, v = {1|2}e^(2x)
> [{x|2}e^(2x)]⟨0, 1⟩ - {1|2} ∫[0, 1] e^(2x) dx
> {e^2|2} - {1|2} × {e^2 − 1|2} = {e^2|2} - {e^2 − 1|4}
> {e^2 + 1|4}
? ∫ x^2 e^x dx 는? // Find ∫ x^2 e^x dx.
> x^2 e^x - ∫ 2x e^x dx :: u = x^2 . 차수가 하나 줄었다 // u = x^2; the power dropped by one
> ∫ 2x e^x dx = 2x e^x - ∫ 2e^x dx = 2x e^x - 2e^x :: 한 번 더 // Once more
> x^2 e^x - 2x e^x + 2e^x + C
> (x^2 − 2x + 2)e^x + C
! ∫ uv′ = ∫ u × ∫ v′ :: 곱은 따로 적분할 수 없다 // ∫ uv′ = ∫ u × ∫ v′ :: Products do not split
! u = e^x, v′ = x 로 놓는다 :: x^2이 생겨 더 어려워진다 // u = e^x, v′ = x :: That makes x^2 and gets worse
! 빼기 뒤의 부호를 놓친다 :: 두 번 하면 괄호를 쓴다 // Losing a sign after the minus :: Use brackets when repeating
& ∫ xe^x dx는? :: xe^x − e^x + C // ∫ xe^x dx? :: xe^x − e^x + C
& ∫ x ln x dx에서 u는? :: ln x // In ∫ x ln x dx, u is? :: ln x
& ∫ ln x dx는? :: x ln x − x + C // ∫ ln x dx? :: x ln x − x + C
* 미분하면 쉬워지는 것을 u로: uv − ∫ u′v. // Let u be what gets simpler: uv − ∫ u′v.
# 정적분과 급수
~ 디지털 사진을 크게 확대하면 작은 네모들이 보여요. 네모가 촘촘할수록 진짜 곡선 같죠. 정적분은 네모를 끝없이 촘촘하게 만든 사진이에요. // Zoom into a digital photo and you see little squares. The finer they are, the truer the curves. An integral is a picture with endlessly fine rectangles.
= 직사각형을 끝없이 얇게 // Rectangles, endlessly thin
@ tb; n,10,100,1000/넓이의 합//sum of areas,0.385,0.33835,0.33383 :: y = x^2 (0 ≤ x ≤ 1) 아래의 직사각형 n개. {1|3} 로 다가간다 // n rectangles under y = x^2 on 0 ≤ x ≤ 1, heading for {1|3}
$ lim (n→∞) Σ (k=1 → n) f({k|n}) × {1|n} = ∫[0, 1] f(x) dx
+ 0부터 1까지를 n등분하면 한 칸의 너비가 {1|n}, k번째 오른쪽 끝이 {k|n}, 높이가 f({k|n}). 너비 × 높이를 모두 더한 거예요. // Cut 0 to 1 into n parts: each is {1|n} wide, the kth right end is {k|n}, the height is f({k|n}). Add up width × height.
= 번역 사전 // A dictionary
% 급수의 말 ; 적분의 말 / {k|n} ; x / {1|n} ; dx / Σ (k=1 → n) ; ∫[0, 1] / a + {(b − a)k|n} ; x (구간이 a부터 b) / {b − a|n} ; dx (구간이 a부터 b) // in sums ; in integrals / {k|n} ; x / {1|n} ; dx / Σ (k=1 → n) ; ∫[0, 1] / a + {(b − a)k|n} ; x, on a to b / {b − a|n} ; dx, on a to b
= 따라 하기 // How to do it
- {k|n} 이 보이도록 식을 정리해요. // Tidy until you see {k|n}.
- 무엇을 x로 볼지 정하고, 그에 맞게 dx를 만들어요. // Decide what x is and match dx to it.
- k = 1 과 k = n 일 때의 x가 구간의 끝이에요 (n → ∞). // The x at k = 1 and at k = n, as n → ∞, are the ends.
? lim (n→∞) Σ (k=1 → n) {1|n}({k|n})^2 은? // Find lim (n→∞) Σ (k=1 → n) {1|n}({k|n})^2.
@ gr; -0.2,1.3,-0.15,1.3; F0,1|1,0,0; P1,0,0; p1,1
> {k|n} → x,  {1|n} → dx
> ∫[0, 1] x^2 dx
> {1|3}
? lim (n→∞) Σ (k=1 → n) {2|n}(1 + {2k|n}) 은? // Find lim (n→∞) Σ (k=1 → n) {2|n}(1 + {2k|n}).
> 1 + {2k|n} → x : 1부터 3까지 || 1 + {2k|n} → x: from 1 to 3
> {2|n} → dx :: 구간의 길이 2를 n등분 // Length 2 cut into n
> ∫[1, 3] x dx = {9 − 1|2} = 4
? lim (n→∞) {1|n}(e^(1/n) + e^(2/n) + … + e^(n/n)) 은? // Find lim (n→∞) {1|n}(e^(1/n) + e^(2/n) + … + e^(n/n)).
> Σ (k=1 → n) {1|n} e^(k/n)
> ∫[0, 1] e^x dx
> e - 1
? lim (n→∞) Σ (k=1 → n) {1|n + k} 는? // Find lim (n→∞) Σ (k=1 → n) {1|n + k}.
> {1|n + k} = {1|n} × {1|1 + k/n} :: 분모에서 n을 꺼낸다 // Take n out of the bottom
> ∫[0, 1] {1|1 + x} dx = [ln(1 + x)]⟨0, 1⟩
> ln 2
! {1|n} 을 버린다 :: dx가 된다. 없으면 만들어야 한다 // Dropping {1|n} :: It becomes dx; if missing, make it
! {2|n} 이 있는데 {k|n} 을 x로 놓고 2를 잊는다 :: x = {k|n} 이면 2를 앞에 남긴다 // With {2|n}, taking x = {k|n} and losing the 2 :: Keep the 2 in front
! 구간은 언제나 0부터 1 :: x로 본 것의 처음과 끝을 확인한다 // The interval is always 0 to 1 :: See where your x starts and ends
& Σ {1|n}({k|n})^3 의 극한은? :: {1|4} // Limit of Σ {1|n}({k|n})^3? :: {1|4}
& 구간 2부터 5를 n등분한 한 칸은? :: {3|n} // One of n parts of 2 to 5? :: {3|n}
& Σ {1|n} sin {kπ|n} 의 극한은? :: {2|π} // Limit of Σ {1|n} sin {kπ|n}? :: {2|π}
* {k|n} 은 x, {1|n} 은 dx: 급수를 넓이로 번역한다. // {k|n} is x, {1|n} is dx: translate the sum into an area.
# 넓이와 부피
~ 식빵 한 봉지의 부피는? 한 장의 넓이 × 두께를 모두 더하면 돼요. 끝없이 얇게 썬 식빵, 그것이 부피의 적분이에요. // The volume of a loaf? Add up slice area × thickness. Bread sliced endlessly thin: that is volume by integration.
= 넓이: 위 빼기 아래 // Area: top minus bottom
$ S = ∫[a, b] (위 − 아래) dx // S = ∫[a, b] (top − bottom) dx
@ gr; -0.6,1.6,-0.4,4; D0,1|E2.71828; E2.71828; p0,1; p1,2.718 :: y = e^x 아래, 0부터 1까지 // Under y = e^x from 0 to 1
- 만나는 점이나 끝을 찾아요. // Find the crossings or ends.
- 어느 쪽이 위인지 확인해요. // See which is on top.
- 위 − 아래를 적분해요. // Integrate top − bottom.
= 부피: 단면을 쌓기 // Volume: stack the slices
$ V = ∫[a, b] S(x) dx
% 단면 ; S(x) / 한 변 s인 정사각형 ; s^2 / 한 변 s인 정삼각형 ; {√(3)|4} s^2 / 지름 s인 반원 ; {π|8} s^2 // slice ; S(x) / square of side s ; s^2 / equilateral triangle of side s ; {√(3)|4} s^2 / half-disc of diameter s ; {π|8} s^2
@ so; pyr; ; :: 위로 갈수록 단면이 작아지는 입체 // A solid whose slices shrink towards the top
+ 카드 더미를 비스듬히 밀어도 부피는 같아요. 모든 높이에서 단면의 넓이가 같으니까요! // Push a pack of cards askew and its volume stays: every slice keeps its area!
= 곡선의 길이도 // Even the length of a curve
$ l = ∫[a, b] √(1 + (f′(x))^2) dx
+ 아주 짧은 조각은 직선 같아서 피타고라스로 길이를 재요. 그걸 모두 더한 거예요. // A tiny piece is almost straight, so measure it with Pythagoras and add them all.
? y = e^x, x = 0, x = 1, x축으로 둘러싸인 넓이는? // Find the area enclosed by y = e^x, x = 0, x = 1 and the x-axis.
@ gr; -0.6,1.6,-0.4,4; D0,1|E2.71828; E2.71828; p0,1; p1,2.718
> ∫[0, 1] e^x dx :: 0부터 1까지 x축 위에 있다 // It stays above the axis
> [e^x]⟨0, 1⟩ = e - 1
? 높이 x에서 단면이 한 변 x인 정사각형인 입체의 0 ≤ x ≤ 3 까지의 부피는? // At height x the slice is a square of side x. Find the volume for 0 ≤ x ≤ 3.
> S(x) = x^2
> ∫[0, 3] x^2 dx = {27|3}
> 9
^ 밑면이 9, 높이 3인 각뿔: {1|3} × 9 × 3 = 9 // A pyramid with base 9 and height 3: {1|3} × 9 × 3 = 9
? 깊이 x cm일 때 물의 겉넓이가 2x + 1 (cm²)인 그릇에 물을 4 cm 부으면? // At depth x cm the water surface is 2x + 1 (cm²). How much water fills the bowl to 4 cm?
> ∫[0, 4] (2x + 1) dx
> [x^2 + x]⟨0, 4⟩ = 16 + 4
> 20 cm³
? 밑면이 y = √(x), x = 4, x축으로 둘러싸인 도형이고, x축에 수직인 단면이 정사각형인 입체의 부피는? // The base is enclosed by y = √(x), x = 4 and the x-axis; slices at right angles to the x-axis are squares. Find the volume.
@ gr; -0.6,5,-0.5,2.8; D0,4|R1; R1; G2,0,2,1.414; p4,2
> 단면의 한 변 = √(x) || side of a slice = √(x) :: 밑면에서 세로의 길이 // The height across the base
> S(x) = (√(x))^2 = x
> ∫[0, 4] x dx = 8
! 부피 = ∫ (한 변의 길이) dx :: 단면의 "넓이"를 적분한다 // Volume = ∫ (side) dx :: Integrate the area of the slice
! 아래 − 위로 뺀다 :: 음수가 나오면 순서가 반대 // Bottom − top :: A negative answer means you swapped them
! 만나는 점을 확인하지 않는다 :: 위아래가 바뀌면 나누어 적분한다 // Not checking crossings :: Split where top and bottom swap
& 단면의 넓이가 늘 5, 높이 0부터 4까지의 부피는? :: 20 // Slices always 5, height 0 to 4: volume? :: 20
& y = sin x (0 ≤ x ≤ π)와 x축 사이 넓이는? :: 2 // Area between y = sin x and the axis, 0 ≤ x ≤ π? :: 2
& S(x) = 3x^2, 0부터 2까지의 부피는? :: 8 // S(x) = 3x^2 from 0 to 2: volume? :: 8
* 넓이는 높이를 모으고, 부피는 단면의 넓이를 모은다. // Area gathers heights; volume gathers slice areas.`;
})(typeof window !== 'undefined' ? window : globalThis);
