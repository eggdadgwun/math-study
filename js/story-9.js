/* IB 단원 공식의 유도 과정과 기원 이야기. 형식은 story-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.ib1 = `
# 귀납법으로 1 + 2 + … + n = {n(n + 1)|2} // Induction for 1 + 2 + … + n = {n(n + 1)|2}
@ con:1
> n = 1 : 왼쪽 = 1 || n = 1: left side = 1 :: 첫 도미노를 확인한다 // Check the first domino
> 오른쪽 = {1 × (1 + 1)|2} = {2|2} = 1 || right side = {1 × (1 + 1)|2} = {2|2} = 1 :: 양쪽이 같으니 n = 1 에서 참 // Both sides agree, so n = 1 is true
> 1 + 2 + … + k = {k(k + 1)|2} 라고 가정 || assume 1 + 2 + … + k = {k(k + 1)|2} :: k번째 도미노가 쓰러졌다고 한다 // Suppose domino k has fallen
> 1 + 2 + … + k + (k + 1) = {k(k + 1)|2} + (k + 1) :: 양변에 다음 수 k + 1을 더한다 // Add the next number, k + 1, to both sides
> = {k(k + 1)|2} + {2(k + 1)|2} :: 분모를 2로 맞춘다 // Write both over 2
> = {k(k + 1) + 2(k + 1)|2} :: 분자끼리 더한다 // Add the tops
> = {(k + 1)(k + 2)|2} :: k + 1이 두 번 나오니 묶는다 // Take out the shared k + 1
> 공식에 n = k + 1을 넣은 것과 똑같다 || exactly the formula with n = k + 1 :: k + 1번째도 쓰러졌다. 그러니 모두 쓰러진다! // Domino k + 1 falls too, so they all fall!
& 1, 2, 4, 8, 16, 그다음은? // 1, 2, 4, 8, 16 … and then?
* 원 위에 점을 찍고 서로 모두 이어 보세요. 점이 1개면 1조각, 2개면 2조각, 3개면 4조각, 4개면 8조각, 5개면 16조각. 그다음은 당연히 32? // Put dots on a circle and join every pair. 1 dot gives 1 piece, 2 give 2, then 4, 8, 16. Next must be 32, right?
* 점 6개를 찍고 조심조심 세어 보면… 31조각이에요! 아무리 애써도 32는 안 나와요. 다섯 번이나 맞은 규칙이 여섯 번째에 배신한 거죠. // Draw 6 dots, count with care, and you get 31! However hard you try, never 32. A pattern that worked five times betrays you on the sixth.
* 그래서 수학자는 "계속 맞았으니 앞으로도 맞겠지"라고 말하지 않아요. 도미노처럼 다음으로 넘어가는 까닭까지 보여야 안심한답니다. // So mathematicians never say “it always worked, so it always will”. They want the reason each domino knocks over the next.
# 소수는 끝이 없다 // Primes never end
@ key:1
> 소수가 유한개뿐이라고 가정: p₁, p₂, …, pₙ || suppose there are finitely many primes: p₁, p₂, …, pₙ :: 보이고 싶은 것의 반대를 가정한다 // Assume the opposite of what we want
> N = p₁ × p₂ × … × pₙ + 1 :: 모든 소수를 곱하고 1을 더한 수를 만든다 // Multiply them all and add 1
> N ÷ p₁ 의 나머지 = 1 || N ÷ p₁ leaves 1 :: 앞의 곱은 p₁로 나누어떨어지고 1만 남는다 // The product divides exactly, and 1 is left over
> 어떤 소수로 나누어도 나머지가 1 || every prime on the list leaves 1 :: 똑같은 까닭으로 // For the same reason
> N은 1보다 크므로 소수로 나누어떨어져야 한다 || N is above 1, so some prime must divide it :: 1보다 큰 자연수는 모두 소수의 곱이다 // Every number above 1 is a product of primes
> 그 소수는 목록에 없다 → 모순 || that prime is not on the list → contradiction :: 목록에 모두 있다고 했는데! // But the list was meant to be complete!
> 소수는 끝이 없다 || the primes never end :: 처음 가정이 틀렸다 // The assumption was wrong
& 집 컴퓨터로 찾는 세계 신기록 // World records on home computers
* 소수가 끝이 없다면 가장 큰 소수도 없겠죠? 그래서 사람들은 "지금까지 찾은 것 가운데 가장 큰 소수" 기록을 겨뤄요. // If primes never end there is no largest one. So people compete for the largest found so far.
* 1996년에 시작된 메르센 소수 찾기 모임에서는 누구나 프로그램을 내려받아 노는 컴퓨터에게 계산을 시킬 수 있어요. 2024년 10월에는 자릿수가 4천1백만이 넘는 소수가 나왔답니다! // Since 1996 a project hunting Mersenne primes lets anyone lend a spare computer. In October 2024 it found a prime with over 41 million digits!
* 2300년쯤 전 유클리드의 책에 이미 "소수는 끝이 없다"는 증명이 실려 있어요. 그래서 기록을 세운 사람도 안심하고 다음 소수를 찾으러 떠나요. // Euclid’s book proved about 2300 years ago that there is always another one. So the hunters simply set off again.
# 4^n − 1 은 3의 배수 // 4^n − 1 is a multiple of 3
@ key:3
> n = 1 : 4^1 − 1 = 3 :: 3은 3의 배수이니 첫 단계는 참 // 3 is a multiple of 3, so the base case holds
> 4^k − 1 = 3m 이라고 가정 || assume 4^k − 1 = 3m :: m은 어떤 정수 // m is some integer
> 4^k = 3m + 1 :: 양변에 1을 더한다 // Add 1 to both sides
> 4^(k + 1) − 1 = 4 × 4^k − 1 :: 지수를 하나 떼어 낸다 // Split off one factor of 4
> = 4(3m + 1) − 1 :: 4^k 자리에 3m + 1을 넣는다 // Put 3m + 1 in place of 4^k
> = 12m + 4 − 1 :: 괄호를 푼다 // Expand
> = 12m + 3 :: 4 − 1 = 3
> = 3(4m + 1) :: 3으로 묶인다. 그러니 언제나 3의 배수! // A factor of 3 comes out, so always a multiple of 3!
& 세계의 끝을 알리는 탑 // The tower that ends the world
* 1883년 프랑스의 수학자 뤼카가 장난감을 만들고 이야기를 붙였어요. "어느 절에서 스님들이 금 원판 64개를 옮기고 있다. 다 옮기면 세계가 끝난다!" // In 1883 the French mathematician Lucas sold a toy with a legend: priests are moving 64 golden discs, and when they finish the world will end!
* 큰 원판을 작은 것 위에 놓을 수 없어서, n개를 옮기려면 2^n − 1번이 필요해요. 이것도 귀납법으로 증명한답니다. n개를 옮기려면 n − 1개를 두 번 옮기고 큰 것을 한 번! // No big disc may sit on a small one, so n discs take 2^n − 1 moves. Induction proves it: move n − 1 discs twice and the big one once!
* 64개면 1초에 하나씩 쉬지 않고 옮겨도 약 5800억 년. 안심하세요, 우주의 나이보다 40배나 길어요! // For 64 discs, one move a second takes about 580 billion years. Relax: that is some 40 times the age of the universe!`;

  W.ib2 = `
# 곱하면 각이 더해지는 까닭 // Why multiplying adds the angles
@ key:2
> z₁ = r₁(cos α + i sin α), z₂ = r₂(cos β + i sin β) :: 두 수를 극형식으로 쓴다 // Write both in polar form
> z₁z₂ = r₁r₂(cos α + i sin α)(cos β + i sin β) :: 길이끼리 앞으로 모은다 // Bring the lengths to the front
> = r₁r₂(cos α cos β + i cos α sin β + i sin α cos β + i^2 sin α sin β) :: 괄호를 하나씩 곱한다 // Multiply out term by term
> = r₁r₂(cos α cos β − sin α sin β + i(sin α cos β + cos α sin β)) :: i^2 = −1 을 쓰고, i가 있는 것끼리 묶는다 // Use i^2 = −1 and group the i terms
> cos α cos β − sin α sin β = cos(α + β) :: 코사인의 덧셈정리 // The cosine addition formula
> sin α cos β + cos α sin β = sin(α + β) :: 사인의 덧셈정리 // The sine addition formula
> z₁z₂ = r₁r₂(cos(α + β) + i sin(α + β)) :: 길이는 곱해지고 각은 더해졌다! // Lengths multiply and angles add!
& 땅을 재던 측량사의 화살표 // The surveyor’s arrows
* 카스파르 베셀은 덴마크에서 지도를 만들던 측량사였어요. 날마다 "이 방향으로 이만큼" 하고 길이와 각을 다뤘죠. // Caspar Wessel made maps in Denmark. Every working day was about lengths and angles: “this far, in that direction”.
* 1797년, 이 사람은 학술원에 발표했어요. "허수도 평면 위의 화살표로 그리면 됩니다. 곱하면 각이 더해지고요!" 전문 수학자가 아닌 사람의 놀라운 발견이었죠. // In 1797 Wessel told the Danish academy: draw imaginary numbers as arrows in the plane, and multiplying adds the angles! It was a startling find for someone outside the profession.
* 그런데 덴마크어로 쓴 글이라 거의 아무도 읽지 못했어요. 약 100년이 지나서야 사람들이 깜짝 놀라며 이름을 찾아 주었답니다. // But it was written in Danish, and hardly anyone noticed. It took about 100 years before people found it and gave Wessel the credit.
# 드무아브르 정리 (r cis θ)^n = r^n cis nθ // De Moivre’s theorem (r cis θ)^n = r^n cis nθ
@ con:1
> (r cis θ)^1 = r^1 cis(1 × θ) :: n = 1 일 때는 당연히 참 // Clearly true for n = 1
> (r cis θ)^k = r^k cis kθ 라고 가정 || assume (r cis θ)^k = r^k cis kθ :: 귀납법의 가정 // The inductive assumption
> (r cis θ)^(k + 1) = (r cis θ)^k × r cis θ :: 하나를 떼어 낸다 // Split off one factor
> = r^k cis kθ × r cis θ :: 가정을 넣는다 // Use the assumption
> = r^k × r cis(kθ + θ) :: 곱하면 길이는 곱하고 각은 더한다 // Multiply lengths, add angles
> = r^(k + 1) cis (k + 1)θ :: θ가 k개 더하기 1개 // k lots of θ plus one more
> 모든 자연수 n에서 참 || true for every natural number n :: 도미노가 모두 쓰러졌다 // Every domino has fallen
& 식 한 줄로 그리는 끝없는 해안선 // An endless coastline from one line
* 1980년 무렵 브누아 망델브로는 컴퓨터에게 아주 간단한 일을 시켰어요. "수를 제곱하고 c를 더해라. 그걸 자꾸 되풀이해라." // Around 1980 Benoit Mandelbrot gave a computer a simple job: square a number, add c, and repeat.
* 복소수를 제곱하면 각이 두 배가 되죠? 돌고, 옮기고, 또 돌고… 달아나지 않는 점만 검게 칠했더니 벌레 같은 이상한 그림이 나타났어요. // Squaring doubles the angle. Turn, shift, turn again … Colour black the points that never escape and a strange, beetle-like shape appears.
* 가장자리를 확대하면 소용돌이와 번개, 그리고 처음과 닮은 작은 벌레가 또 나와요. 아무리 확대해도 끝이 없답니다. 단 한 줄의 식이 만든 우주예요! // Zoom into the edge: spirals, lightning, and tiny copies of the beetle, without end. A whole universe from one line of algebra!
# 오일러의 공식 e^(iθ) = cos θ + i sin θ // Euler’s formula e^(iθ) = cos θ + i sin θ
@ key:1
> e^x = 1 + x + {x^2|2!} + {x^3|3!} + {x^4|4!} + … :: e^x의 매클로린 급수 // The Maclaurin series of e^x
> e^(iθ) = 1 + iθ + {(iθ)^2|2!} + {(iθ)^3|3!} + {(iθ)^4|4!} + … :: x 자리에 iθ를 넣는다 // Put iθ in place of x
> i^2 = −1, i^3 = −i, i^4 = 1 :: i를 곱할 때마다 이렇게 돈다 // Powers of i go round like this
> = 1 + iθ − {θ^2|2!} − i{θ^3|3!} + {θ^4|4!} + … :: i의 거듭제곱을 바꾼다 // Replace the powers of i
> = (1 − {θ^2|2!} + {θ^4|4!} − …) + i(θ − {θ^3|3!} + …) :: i가 없는 것과 있는 것을 나눈다 // Separate the terms without and with i
> 첫 괄호 = cos θ || first bracket = cos θ :: 코사인의 매클로린 급수 // The Maclaurin series of cosine
> 둘째 괄호 = sin θ || second bracket = sin θ :: 사인의 매클로린 급수 // The Maclaurin series of sine
> e^(iθ) = cos θ + i sin θ :: θ = π 이면 e^(iπ) = −1 // With θ = π, e^(iπ) = −1
& 열네 살의 비밀 공책 // A notebook at fourteen
* 라디오를 고치며 놀던 미국의 한 소년은 수학 공책을 만들고 있었어요. 열다섯 살이 되기 한 달 전, 그 공책에 커다란 글씨로 이렇게 적었죠. // A radio-mending American teenager kept a maths notebook. A month before turning fifteen, in big letters, went the words:
* "수학에서 가장 놀라운 공식!" 그 밑에 쓴 것이 바로 e^(iπ) + 1 = 0. 전혀 상관없어 보이던 0, 1, e, i, π가 한 줄에 모인 식이에요. // “The most remarkable formula in math.” Beneath it stood e^(iπ) + 1 = 0, where 0, 1, e, i and π, which seem strangers, meet on one line.
* 그 소년이 나중에 노벨 물리학상을 받은 리처드 파인만이에요. 여러분의 공책에는 어떤 식이 가장 크게 적힐까요? // The teenager was Richard Feynman, later a Nobel Prize winner in physics. Which formula will be biggest in your notebook?`;

  W.ib3 = `
# 직선의 식 r = a + tv // The line r = a + tv
@ con:0
> A를 직선 위의 한 점, P를 직선 위의 아무 점이라 한다 || let A be a point on the line and P any point on it :: A의 위치벡터는 a, P의 위치벡터는 r // Their position vectors are a and r
> OP = OA + AP :: O에서 P로 곧장 가나 A를 들러 가나 도착점은 같다 // Going straight or by way of A ends at the same place
> r = a + AP :: 이름을 바꿔 쓴다 // Use the names a and r
> AP는 방향벡터 v와 평행 || AP is parallel to the direction v :: A도 P도 직선 위에 있으므로 // Both A and P lie on the line
> AP = tv :: 평행한 벡터는 실수배 // Parallel vectors are multiples
> r = a + tv :: 넣으면 완성. t를 바꾸면 P가 직선 위를 움직인다 // Substitute; changing t slides P along the line
& 비행기끼리 말을 거는 하늘 // Planes that talk to each other
* 큰 여객기에는 서로에게 "나 여기 있어!" 하고 신호를 보내는 장치가 있어요. 1초쯤마다 상대의 거리와 높이를 알아내죠. // Large airliners carry a device that calls to others nearby, checking their distance and height about once a second.
* 컴퓨터는 두 비행기의 길을 앞으로 쭉 늘여 봐요. "지금 이대로 가면 몇 초 뒤에 가까워질까?" r = a + tv 에서 t를 미리 돌려 보는 셈이에요. // The computer runs both paths forward: how many seconds until they come close? It is like turning t ahead of time in r = a + tv.
* 위험하면 한쪽 조종사에게는 "올라가세요!", 다른 쪽에는 "내려가세요!"라고 말해 줘요. 둘이 같은 쪽으로 피하지 않게 서로 의논까지 한답니다! // If there is danger, one pilot hears “Climb!” and the other “Descend!” The two devices even agree first, so that both do not dodge the same way!
# 평면의 식 ax + by + cz = d // The plane ax + by + cz = d
@ con:1
> A(x₀, y₀, z₀)는 평면 위의 한 점, n = (a, b, c)는 수직인 벡터 || A(x₀, y₀, z₀) is on the plane and n = (a, b, c) is perpendicular to it :: 이 둘이 평면을 정한다 // These two fix the plane
> P(x, y, z)가 평면 위의 점이면 AP는 평면 안에 있다 || if P(x, y, z) is on the plane, AP lies in the plane :: 두 점이 모두 평면 위에 있으므로 // Both ends are on it
> n · AP = 0 :: n은 평면 안의 모든 화살표에 수직 // n is perpendicular to every arrow in the plane
> AP = (x − x₀, y − y₀, z − z₀) :: 끝점에서 시작점을 뺀다 // End minus start
> a(x − x₀) + b(y − y₀) + c(z − z₀) = 0 :: 내적을 성분으로 계산한다 // Work out the scalar product
> ax + by + cz − (ax₀ + by₀ + cz₀) = 0 :: 괄호를 풀고 수만 모은다 // Expand and gather the constants
> ax + by + cz = d :: d = ax₀ + by₀ + cz₀ 라고 이름 붙인다 // Name the constant d = ax₀ + by₀ + cz₀
& 실 한 가닥으로 그린 그림 // A picture drawn with one string
* 1525년 독일의 화가 뒤러가 신기한 장치를 책에 그렸어요. 벽의 못에 실을 묶고, 실 끝을 악기 류트에 대요. 못은 "눈", 실은 "빛"이에요. // In 1525 the German artist Dürer drew a curious machine. A string runs from a nail in the wall to a lute on a table. The nail is the eye and the string a ray of light.
* 그 사이에 창틀을 세우고, 실이 창틀 면을 뚫는 점을 종이에 콕 찍어요. 수십 번 되풀이하면 진짜처럼 보이는 류트 그림이 완성! // Between them stands a frame. Mark the point where the string crosses it, repeat dozens of times, and a lifelike lute appears!
* 직선(실)과 평면(창틀)이 만나는 점을 찾은 거예요. 오늘날 3D 만화와 게임도 똑같은 계산으로 화면을 그린답니다. 실 대신 식을 쓸 뿐이죠. // It finds where a line meets a plane. Today’s 3-D films and games draw their screens with the same idea, using equations for string.
# 점과 평면 사이의 거리 // Distance from a point to a plane
@ key:3
> 점 P(p, q, s), 평면 ax + by + cz = d || point P(p, q, s) and plane ax + by + cz = d :: 재고 싶은 두 가지 // What we want to measure between
> P에서 수직으로 내려간 직선 (p, q, s) + t(a, b, c) || the perpendicular line (p, q, s) + t(a, b, c) :: 가장 짧은 길은 법선 방향 // The shortest way follows the normal
> a(p + ta) + b(q + tb) + c(s + tc) = d :: 직선을 평면의 식에 넣는다 // Put the line into the plane
> ap + bq + cs + t(a^2 + b^2 + c^2) = d :: t가 있는 것끼리 묶는다 // Group the t terms
> t = {d − (ap + bq + cs)|a^2 + b^2 + c^2} :: t에 대하여 푼다 // Solve for t
> 거리 = ∣t∣ × √(a^2 + b^2 + c^2) || distance = ∣t∣ × √(a^2 + b^2 + c^2) :: 걸음 수 × 한 걸음의 길이 // Number of steps × length of one step
> = {∣ap + bq + cs − d∣|a^2 + b^2 + c^2} × √(a^2 + b^2 + c^2) :: t를 넣는다. 절댓값이니 순서는 상관없다 // Put in t; inside the modulus the order does not matter
> = {∣ap + bq + cs − d∣|√(a^2 + b^2 + c^2)} :: 제곱근 하나가 약분된다 // One square root cancels
& 달까지의 거리를 재는 거울 // A mirror that measures the Moon
* 1969년 아폴로 11호의 우주인들이 달에 가방만 한 거울 판을 놓고 왔어요. 빛이 오면 온 쪽으로 그대로 돌려보내는 특별한 거울이에요. // In 1969 the Apollo 11 crew left a suitcase-sized panel of mirrors on the Moon. It sends light straight back the way it came.
* 비밀은 서로 수직인 거울 세 장. 한 장에 부딪칠 때마다 빛의 방향에서 성분 하나의 부호가 뒤집혀요. 세 번이면 (a, b, c)가 (−a, −b, −c)! // The secret is three mirrors at right angles. Each bounce flips the sign of one component, so after three, (a, b, c) becomes (−a, −b, −c)!
* 레이저를 쏘고 돌아오는 시간을 재면 달까지의 거리를 몇 cm보다도 자세히 알 수 있어요. 덕분에 달이 해마다 약 3.8 cm씩 멀어진다는 것도 알았답니다. // Time a laser pulse there and back and you know the distance to within centimetres. That is how we learned the Moon drifts away about 3.8 cm a year.`;

  W.ib4 = `
# 전체 확률 P(B) = P(A)P(B∣A) + P(A′)P(B∣A′) // Total probability P(B) = P(A)P(B∣A) + P(A′)P(B∣A′)
@ key:0
> B는 A와 함께 일어나거나, A 없이 일어난다 || B happens either with A or without A :: 다른 길은 없다 // There is no other way
> P(B) = P(A ∩ B) + P(A′ ∩ B) :: 두 경우는 겹치지 않으니 더한다 // The cases do not overlap, so add
> P(B∣A) = {P(A ∩ B)|P(A)} :: 조건부확률의 뜻 // The meaning of conditional probability
> P(A ∩ B) = P(A)P(B∣A) :: 양변에 P(A)를 곱한다 // Multiply both sides by P(A)
> P(A′ ∩ B) = P(A′)P(B∣A′) :: A′ 에서도 똑같이 // The same for A′
> P(B) = P(A)P(B∣A) + P(A′)P(B∣A′) :: 둘을 넣는다. 가지를 따라 곱하고 끝에서 더한 것! // Substitute both: multiply along the branches, add at the ends!
& 염소와 자동차, 그리고 편지 만 통 // Goats, a car and ten thousand letters
* 문 세 개 중 하나 뒤에 자동차, 나머지 뒤에는 염소가 있어요. 하나를 고르면 사회자가 다른 문을 열어 염소를 보여 주고 물어요. "바꾸시겠어요?" // Behind one of three doors is a car; behind the others, goats. You pick one. The host opens another, shows a goat and asks, “Do you want to switch?”
* 1990년 메릴린 보스 사반트가 잡지에 "바꾸는 게 좋아요. 이길 확률이 두 배예요"라고 썼어요. 그러자 편지가 만 통쯤 쏟아졌죠. "틀렸소!" 수학 박사들까지도요. // In 1990 Marilyn vos Savant wrote in a magazine: switch, it doubles your chance. About ten thousand letters poured in, many saying “You are wrong!”, some from people with doctorates in maths.
* 가지를 그려 봐요. 처음에 염소를 고를 확률 {2|3}, 그때 바꾸면 반드시 자동차! 처음에 차를 고를 확률 {1|3}, 그때 바꾸면 꽝. 합치면 {2|3}. 나무 그림이 박사님들을 이겼어요! // Draw the tree. You first pick a goat with chance {2|3}, and switching then always wins. You first pick the car with chance {1|3}, and switching loses. Total {2|3}. The tree beat the doctors!
# 베이즈 정리 // Bayes’ theorem
@ con:0
> P(A∣B) = {P(A ∩ B)|P(B)} :: 조건부확률의 뜻: B의 세상에서 A의 몫 // Conditional probability: A’s share of the world of B
> P(A ∩ B) = P(A)P(B∣A) :: 거꾸로 A에서 출발해 가지를 따라간다 // Start from A instead and follow the branch
> P(A∣B) = {P(A)P(B∣A)|P(B)} :: 분자에 넣는다 // Put it on top
> P(B) = P(A)P(B∣A) + P(A′)P(B∣A′) :: 전체 확률 // Total probability
> P(A∣B) = {P(A)P(B∣A)|P(A)P(B∣A) + P(A′)P(B∣A′)} :: 분모에 넣는다 // Put it below
> 60% × 5% = 0.03, 40% × 10% = 0.04 이면 {0.03|0.07} = {3|7} || with 60% × 5% = 0.03 and 40% × 10% = 0.04: {0.03|0.07} = {3|7} :: 분자는 한 가지, 분모는 두 가지의 합 // One branch on top, both below
& 암호를 푸는 의심의 점수 // Keeping score of suspicion
* 제2차 세계대전 때 영국의 비밀 기지 블레츨리 파크. 앨런 튜링과 동료들은 날마다 바뀌는 독일 암호의 설정을 찾아야 했어요. 가능성은 어마어마하게 많았죠. // At Bletchley Park in the Second World War, Alan Turing and colleagues had to find settings of a German cipher that changed every day. The possibilities were enormous.
* 튜링은 증거마다 점수를 매겼어요. "이 글자가 겹쳤으니 이 설정이 조금 더 그럴듯하다. 몇 점 추가!" 증거가 나올 때마다 의심을 고치는 베이즈의 생각이에요. // Turing gave each clue a score: these letters match, so this setting is a little more likely. Updating belief with each clue is exactly Bayes’ idea.
* 점수가 충분히 쌓인 설정만 기계로 확인했더니 시간이 엄청나게 절약됐어요. 증거를 조금씩 모아 생각을 바꾸는 것, 명탐정도 암호 해독가도 똑같답니다! // Only settings with enough points were tested on the machines, saving precious time. Changing your mind bit by bit as evidence arrives: detectives and codebreakers alike!
# 평균 E(X) = ∫[a, b] x f(x) dx // The mean E(X) = ∫[a, b] x f(x) dx
@ key:3
> 막대로 나눌 때: E(X) = Σ (값 × 확률) || with bars: E(X) = Σ (value × probability) :: 이산확률변수의 평균 // The mean of a discrete variable
> 구간을 폭 Δx로 잘게 나눈다 || cut the range into strips of width Δx :: 이어진 값을 막대로 흉내 낸다 // Imitate continuous values with bars
> x 근처의 확률 ≈ f(x)Δx || probability near x ≈ f(x)Δx :: 가는 막대의 넓이 = 높이 × 폭 // Area of a thin bar = height × width
> E(X) ≈ Σ x f(x)Δx :: 값 x에 그 확률을 곱해 더한다 // Multiply each value by its probability and add
> Δx를 0에 가깝게 || let Δx shrink to 0 :: 막대를 끝없이 가늘게 // Make the bars endlessly thin
> E(X) = ∫[a, b] x f(x) dx :: 끝없이 가는 것의 합이 적분 // Such a sum is an integral
> f(x) = {x|2} (0 ≤ x ≤ 2) 이면 {8|6} = {4|3} || for f(x) = {x|2} on 0 ≤ x ≤ 2: {8|6} = {4|3} :: ∫[0, 2] {x^2|2} dx = {2^3|6}
& 왜 내가 기다리면 버스가 늦을까? // Why is the bus always late for me?
* 버스가 "평균 10분마다" 온대요. 아무 때나 정류장에 가면 평균 5분만 기다리면 되겠죠? 그런데 실제로는 더 오래 기다릴 때가 많아요. 운이 나쁜 걸까요? // Buses come every 10 minutes on average, so you should wait 5 on average. Yet it is often longer. Bad luck?
* 버스가 5분, 15분, 5분, 15분 간격으로 온다고 해 봐요. 평균은 10분이지만, 여러분은 긴 15분 사이에 도착할 확률이 세 배나 커요! 넓은 칸에 화살이 더 잘 맞는 것처럼요. // Say the gaps go 5, 15, 5, 15. The average is 10, but you are three times as likely to arrive in a 15-minute gap, just as a dart hits the wider space more often!
* 계산하면 평균 {3|4} × 7.5 + {1|4} × 2.5 = 6.25분. 5분보다 길죠. 버스 회사도 여러분도 거짓말을 안 했어요. 평균을 재는 방법이 달랐을 뿐! // The average wait is {3|4} × 7.5 + {1|4} × 2.5 = 6.25 minutes, more than 5. Neither you nor the bus company lied; you were averaging different things!`;

  W.ib5 = `
# 적분인자 I = e^(∫P dx) // The integrating factor I = e^(∫P dx)
@ con:0
> y′ + Py = Q :: 풀고 싶은 식 // The equation to solve
> I y′ + I P y = I Q :: 아직 모르는 함수 I를 양변에 곱한다 // Multiply by an unknown function I
> (I y)′ = I y′ + I′ y :: 곱의 미분법 // The product rule
> I P = I′ 이면 왼쪽이 (I y)′ 이 된다 || if I P = I′, the left side is (I y)′ :: 두 줄의 y 앞을 견준다 // Compare what multiplies y in the two lines
> {I′|I} = P :: 양변을 I로 나눈다 // Divide by I
> ln I = ∫P dx :: 양변을 적분한다. {I′|I} 의 적분은 ln I // Integrate; {I′|I} integrates to ln I
> I = e^(∫P dx) :: ln을 벗긴다. 이것이 우리가 찾던 풀! // Undo the ln: the glue we wanted!
> (I y)′ = I Q :: 이제 한 덩어리이니 적분할 수 있다 // One piece at last, ready to integrate
& 우유는 언제 넣을까? // When should the milk go in?
* 뜨거운 코코아를 5분 뒤에 마시려고 해요. 찬 우유를 지금 넣을까요, 마시기 바로 전에 넣을까요? 어느 쪽이 더 따뜻할까요? // You will drink your hot cocoa in 5 minutes. Add the cold milk now, or just before drinking? Which is warmer?
* 식는 속도는 방과의 온도 차이에 비례해요. 바로 y′ + ky = k × (방의 온도) 라는 식이죠. 뜨거울수록 빨리 식는다는 뜻이에요. // Cooling speed depends on the difference from the room: y′ + ky = k × (room temperature). The hotter it is, the faster it cools.
* 그러니 지금 넣는 게 이겨요! 우유 덕분에 온도가 먼저 내려가면 방에 빼앗기는 열이 줄거든요. 양도 많아져서 더 천천히 식고요. 오늘 저녁에 온도계로 실험해 볼까요? // So add it now! Cooler cocoa loses heat to the room more slowly, and there is more of it to cool. Why not test it tonight with a thermometer?
# y′ + 2y = 6 의 해가 3으로 모이는 까닭 // Why solutions of y′ + 2y = 6 settle at 3
@ key:1
> P = 2 이므로 I = e^(2x) || P = 2, so I = e^(2x) :: ∫2 dx = 2x
> e^(2x)y′ + 2e^(2x)y = 6e^(2x) :: 양변에 곱한다 // Multiply both sides
> (e^(2x)y)′ = 6e^(2x) :: 왼쪽이 한 덩어리 // The left side is one piece
> e^(2x)y = 3e^(2x) + C :: 적분한다. {6|2} = 3 // Integrate; {6|2} = 3
> y = 3 + Ce^(−2x) :: 모두 e^(2x)로 나눈다 // Divide everything by e^(2x)
> x가 커지면 e^(−2x) → 0 || as x grows, e^(−2x) → 0 :: 지수가 끝없이 작아진다 // The exponent keeps falling
> y → 3 :: C가 무엇이든 상관없다! // Whatever C is!
& 정답을 모른 채 내놓은 온도계 // The thermometer with no name on it
* 1701년 영국의 학술지에 이름 없는 글이 실렸어요. 얼음이 녹는 온도, 몸의 온도, 납이 녹는 온도를 한 줄로 늘어놓은 글이었죠. // In 1701 an unsigned paper appeared in an English journal. It lined up on one scale the melting of ice, the warmth of the body and the melting of lead.
* 그런데 그때 온도계로는 쇳물의 온도를 잴 수 없었어요. 녹아 버리니까요! 글쓴이는 꾀를 냈어요. "식는 데 걸리는 시간을 재고 거꾸로 계산하자." // But no thermometer of the day could survive molten metal! The author had a trick: time how long it takes to cool, then calculate backwards.
* 뜨거울수록 빨리 식는다는 규칙을 쓴 이 글의 주인은 바로 뉴턴이었어요. 온도가 결국 방의 온도로 모인다는 것, 위의 식과 똑같은 이야기예요. // The author, using the rule that hotter things cool faster, was Newton. Everything ends at room temperature, just as our solutions end at 3.
# 동차형에서 y = vx 가 통하는 까닭 // Why y = vx works for homogeneous equations
@ con:1
> y′ = f({y|x}) :: 기울기가 비율 {y|x} 만으로 정해진다 // The slope depends only on the ratio {y|x}
> v = {y|x} 라고 하면 y = vx || let v = {y|x}, so y = vx :: 자꾸 나오는 덩어리에 이름을 붙인다 // Name the piece that keeps appearing
> y′ = v × 1 + v′ × x :: 곱의 미분법. v도 x에 따라 변한다 // The product rule, since v changes with x
> v + x v′ = f(v) :: 두 식을 같게 놓는다 // Set the two equal
> x v′ = f(v) − v :: v를 옮긴다 // Move v across
> {1|f(v) − v} dv = {1|x} dx :: v는 왼쪽, x는 오른쪽으로 갈라졌다! // v on the left, x on the right: separated!
> f(v) = 1 + v 이면 dv = {1|x} dx → v = ln x + C || for f(v) = 1 + v: dv = {1|x} dx → v = ln x + C :: 적분한다 (x > 0) // Integrate, for x > 0
> y = x(ln x + C) :: v = {y|x} 를 되돌린다 // Put back v = {y|x}
& 해적선은 어떤 길로 쫓아올까? // Which way does the pirate ship come?
* 1732년 프랑스의 부게르가 재미있는 문제를 냈어요. 상선이 곧장 달아나고, 해적선은 늘 상선을 똑바로 바라보며 쫓아갑니다. 해적선이 지나간 자국은 어떤 모양일까요? // In 1732 the French scientist Bouguer posed a fun problem. A merchant ship flees in a straight line, and a pirate always steers straight at it. What curve does the pirate draw?
* 직선이 아니에요! 목표가 움직이니 해적선은 조금씩 방향을 틀며 휘어진 "추적 곡선"을 그려요. 강을 건너는 개가 주인만 보며 헤엄쳐도 비슷한 일이 생기죠. // Not a line! The target moves, so the pirate keeps turning and draws a “pursuit curve”. A dog swimming across a river towards its owner does something similar.
* 그 개의 길을 식으로 쓰면 기울기가 {y|x} 로만 된 동차형이 나와요. y = vx 한 줄이면 개가 어디로 떠내려갈지 알 수 있답니다! // Write the dog’s path as an equation and the slope depends only on {y|x}: homogeneous! With y = vx you can tell where the dog drifts.`;

  W.ib6 = `
# 복리 FV = PV × (1 + i)^n // Compound interest FV = PV × (1 + i)^n
@ con:0
> 1기간 뒤: PV + PV × i || after 1 period: PV + PV × i :: 처음 돈에 이자를 더한다 // The money plus its interest
> = PV(1 + i) :: PV로 묶는다 // Take out PV
> 2기간 뒤: PV(1 + i) + PV(1 + i) × i || after 2 periods: PV(1 + i) + PV(1 + i) × i :: 불어난 돈에 다시 이자가 붙는다 // Interest on the grown amount
> = PV(1 + i)(1 + i) = PV(1 + i)^2 :: 다시 묶는다 // Factor again
> 기간마다 × (1 + i) || every period: × (1 + i) :: 똑같은 일이 되풀이된다 // The same thing repeats
> FV = PV × (1 + i)^n :: n번 곱했다 // Multiplied n times
& 200년 뒤에 열어 보세요 // Do not open for 200 years
* 미국의 벤저민 프랭클린은 1790년에 세상을 떠나며 별난 유언을 남겼어요. 보스턴과 필라델피아에 1000파운드씩 줄 테니, 젊은 기술자들에게 빌려주며 200년 동안 불리라는 것이었죠! // When Benjamin Franklin died in 1790 the will held a surprise: 1000 pounds each for Boston and Philadelphia, to be lent to young craftspeople and grown for 200 years!
* 사람들은 웃었을지도 몰라요. 하지만 이자에 이자가 붙는 눈덩이는 지치지 않아요. 전쟁이 나고 전구와 비행기가 생기는 동안에도 조용히 굴러갔답니다. // Some may have laughed. But a snowball of interest never tires. Through wars, light bulbs and aeroplanes it quietly rolled on.
* 1990년에 열어 보니 두 도시의 돈은 모두 합쳐 약 650만 달러! 그 돈으로 학교를 돕고 장학금을 주었어요. 200년짜리 눈덩이가 도착한 거예요. // Opened in 1990, the two funds together held about 6.5 million dollars, which went to schools and scholarships. The 200-year snowball had arrived.
# 연금 FV = PMT × {(1 + i)^n − 1|i} // Annuity FV = PMT × {(1 + i)^n − 1|i}
@ con:1
> R = 1 + i :: 한 기간에 곱하는 수에 이름을 붙인다 // Name the growth factor
> FV = PMT + PMT × R + PMT × R^2 + … + PMT × R^(n − 1) :: 마지막 것은 0번, 처음 것은 n − 1번 자란다 // The last grows 0 times, the first n − 1 times
> R × FV = PMT × R + PMT × R^2 + … + PMT × R^n :: 양변에 R을 곱해 한 칸씩 민다 // Multiply by R to shift everything one place
> R × FV − FV = PMT × R^n − PMT :: 빼면 가운데가 모두 지워진다 // Subtract and the middle vanishes
> FV(R − 1) = PMT(R^n − 1) :: 양변을 묶는다 // Factor both sides
> FV = PMT × {R^n − 1|R − 1} :: R − 1로 나눈다 // Divide by R − 1
> FV = PMT × {(1 + i)^n − 1|i} :: R − 1 = i 이다 // Since R − 1 = i
& 염소 가죽에 적힌 끝나지 않는 약속 // An endless promise on goatskin
* 1648년 네덜란드에서 강둑을 지키는 사람들이 공사비가 필요했어요. 그래서 염소 가죽에 약속을 적어 팔았죠. "이 종이를 가진 사람에게 이자를 영원히 드립니다." // In 1648 the people who kept a Dutch river dyke needed building money. They sold a promise written on goatskin: whoever holds this will be paid interest for ever.
* 정말 영원히라고요? 네! 미국 예일 대학교가 그 가죽을 사서 간직하고 있는데, 2015년에 찾아가니 300년도 더 지난 약속대로 이자를 주었답니다. // For ever, really? Yes! Yale University now owns it, and in 2015, more than 300 years later, the interest was still paid.
* 이자는 1년에 몇 유로뿐이지만, 약속이 끝나지 않는 연금의 값도 식으로 구할 수 있어요. PMT ÷ i. n이 끝없이 커지면 공식이 이렇게 간단해지거든요! // It is only a few euros a year. Even an annuity that never ends has a price: PMT ÷ i. When n grows for ever the formula becomes that simple!
# 대출의 매달 낼 돈 // The loan payment
@ key:3
> 빌린 돈을 그대로 두면 n기간 뒤 PV(1 + i)^n || left alone, the debt grows to PV(1 + i)^n :: 빚도 복리로 자란다 // Debts compound too
> 낸 돈이 모인 값은 PMT × {(1 + i)^n − 1|i} || the payments grow to PMT × {(1 + i)^n − 1|i} :: 연금의 공식 // The annuity formula
> 다 갚으려면 둘이 같다 || to clear the debt they must be equal :: 끝에 남은 빚이 0 // Nothing left at the end
> PMT × {(1 + i)^n − 1|i} = PV(1 + i)^n :: 등식으로 쓴다 // As an equation
> PMT = PV × {i(1 + i)^n|(1 + i)^n − 1} :: i를 곱하고 (1 + i)^n − 1로 나눈다 // Multiply by i and divide by (1 + i)^n − 1
> PMT = PV × {i|1 − (1 + i)^(−n)} :: 분자와 분모를 (1 + i)^n으로 나눈다 // Divide top and bottom by (1 + i)^n
& 이자는 송아지였다 // Interest was a baby calf
* 4000년도 더 전, 지금의 이라크 땅에 살던 사람들은 보리와 은을 빌리고 점토판에 기록했어요. 갚을 때는 더 얹어 주어야 했죠. // More than 4000 years ago, people in what is now Iraq borrowed barley and silver and wrote it on clay tablets. They had to pay back extra.
* 수메르 말로 이자를 "마쉬"라고 했는데, 새끼 염소나 송아지라는 뜻도 있었대요. 가축이 새끼를 낳듯 돈도 새끼를 낳는다고 생각했나 봐요! // The Sumerian word for interest, “mash”, also meant a young goat or calf. Perhaps money was thought to have babies, just like a herd!
* 바빌로니아의 학생들은 점토판에 이런 숙제도 풀었어요. "이율이 20%일 때 은이 두 배가 되려면 몇 년?" 답은 약 3년 9개월. 여러분이 로그로 푸는 바로 그 문제예요! // Babylonian students even had this homework: at 20%, how long until silver doubles? About 3 years 9 months. It is the very question you solve with logs!`;

  W.ib7 = `
# 경계선이 수직이등분선인 까닭 // Why the border is a perpendicular bisector
@ con:0
> PA = PB :: 경계 위의 점 P는 두 가게에서 똑같이 멀다 // A border point P is equally far from both
> M을 AB의 가운데 점이라 한다 || let M be the midpoint of AB :: MA = MB
> PM은 두 삼각형에 공통 || PM is shared by both triangles :: 삼각형 PAM과 PBM // Triangles PAM and PBM
> △PAM ≡ △PBM :: 세 변의 길이가 저마다 같다 // Three pairs of equal sides
> ∠PMA = ∠PMB :: 합동이면 각도 같다 // Matching angles are equal
> ∠PMA + ∠PMB = 180° :: A, M, B는 한 직선 위에 있다 // A, M, B lie on a line
> ∠PMA = 90° :: 같은 각 둘의 합이 180° // Two equal angles adding to 180°
> P는 M을 지나 AB에 수직인 직선 위에 있다 || P lies on the perpendicular through M :: 바로 수직이등분선! // The perpendicular bisector!
& 펌프 손잡이를 떼어 낸 의사 // The doctor who took away a pump handle
* 1854년 런던의 한 동네에 콜레라가 번졌어요. 모두 나쁜 공기 탓이라고 했지만, 의사 존 스노는 물을 의심했죠. 집집마다 다니며 환자가 있는 집을 지도에 표시했어요. // In 1854 cholera struck a part of London. Most blamed bad air, but Dr John Snow suspected the water and marked on a map every house where someone was ill.
* 그리고 지도에 선을 하나 그렸어요. "이 안쪽은 브로드 가의 펌프까지 걷는 것이 가장 가까운 곳." 놀랍게도 환자 대부분이 그 선 안에 있었답니다! // On the map went a line: inside it, the Broad Street pump was the nearest on foot. Nearly all the cases were inside!
* 펌프의 손잡이를 떼어 물을 못 쓰게 했고, 나중에 그 우물이 더러웠다는 것이 밝혀졌어요. 가장 가까운 곳의 땅을 나눈 지도, 바로 보로노이 셀이 사람을 구한 거예요. // The pump handle was removed, and the well was later shown to be polluted. A map of “nearest places”, a Voronoi cell, had helped to save lives.
# 꼭짓점이 세 곳에서 똑같이 먼 까닭 // Why a vertex is equally far from three sites
@ key:2
> O는 A와 B의 경계 위 → OA = OB || O is on the border of A and B → OA = OB :: 경계선의 뜻 // The meaning of a border
> O는 B와 C의 경계 위 → OB = OC || O is on the border of B and C → OB = OC :: 두 경계선이 만나는 점이니까 // It is where the two borders meet
> OA = OB = OC :: 이어 쓴다 // Chain them together
> OA = OC 이므로 A와 C의 경계도 O를 지난다 || OA = OC, so the border of A and C passes through O too :: 셋째 선은 구할 필요가 없다 // No need to find the third line
> O를 중심으로 A, B, C를 지나는 원을 그릴 수 있다 || a circle centred at O passes through A, B and C :: 반지름은 OA // Its radius is OA
> 그 원 안에는 다른 사이트가 없다 || no other site is inside it :: 있다면 O는 그 사이트의 셀에 들어갔을 것 // Otherwise O would belong to that site’s cell
& 이름이 네 개인 그림 // A picture with four names
* 1908년 우크라이나 출신의 수학자 보로노이가 이 그림을 깊이 연구한 글을 냈어요. 그래서 보로노이 다이어그램! 그런데 독일의 디리클레가 50년도 더 전에 이미 썼다는군요. // In 1908 Voronoi, a mathematician from Ukraine, published a deep study of this picture, hence the name. But Dirichlet in Germany had used it more than 50 years before.
* 1911년에는 미국의 기상학자 티센이 비의 양을 어림하려고 똑같은 그림을 그렸어요. 그래서 날씨를 연구하는 사람들은 "티센 다각형"이라고 부르죠. // In 1911 the American weather scientist Thiessen drew the same picture to estimate rainfall, so weather people call them Thiessen polygons.
* 물리학자들은 결정 속 원자의 칸을 "위그너–자이츠 셀"이라고 해요. 서로 모르는 사람들이 똑같은 그림에 다다랐어요. 좋은 생각에는 문이 여러 개 있나 봐요! // Physicists call the cells of atoms in a crystal Wigner–Seitz cells. Strangers to one another, they all reached one picture. A good idea has many doors!
# 사다리꼴 공식 // The trapezoidal rule
@ con:1
> 첫 조각의 넓이 = {h|2}(y₀ + y₁) || first strip = {h|2}(y₀ + y₁) :: 사다리꼴: (윗변 + 아랫변) × 높이 ÷ 2 // A trapezoid: (sum of parallel sides) × width ÷ 2
> 둘째 = {h|2}(y₁ + y₂), 셋째 = {h|2}(y₂ + y₃), … || second = {h|2}(y₁ + y₂), third = {h|2}(y₂ + y₃), … :: 옆 조각과 높이를 나눠 쓴다 // Neighbours share a height
> 합 = {h|2}(y₀ + y₁ + y₁ + y₂ + y₂ + y₃ + …) || total = {h|2}(y₀ + y₁ + y₁ + y₂ + y₂ + y₃ + …) :: {h|2} 로 묶는다 // Take out {h|2}
> 가운데 높이는 두 번씩, 양 끝은 한 번 || middle heights appear twice, the ends once :: 끝에는 이웃이 하나뿐 // The ends have only one neighbour
> 넓이 ≈ {h|2}(양 끝의 합 + 2 × 가운데 합) || area ≈ {h|2}(sum of ends + 2 × sum of middles) :: 정리하면 공식 // Tidied up, the rule
> 2, 3, 6, 11, h = 1 : {1|2}(13 + 2 × 9) = 15.5 :: 수를 넣어 확인 // Try it with numbers
& 점토판 속의 목성 // Jupiter on a clay tablet
* 네덜란드 출신의 학자 오센드레이버르는 천문학자였다가 바빌로니아의 글자를 읽게 됐어요. 박물관의 점토판에는 이상하게도 "사다리꼴"이라는 말이 나왔죠. // Mathieu Ossendrijver, trained in astronomy, learned to read Babylonian writing. Oddly, some museum tablets about the sky mentioned a “trapezoid”.
* 오랜 궁금증 끝에 알아냈어요. 목성이 하루에 움직이는 빠르기가 60일 동안 천천히 줄어드는데, 바빌로니아 사람들은 그 그래프의 사다리꼴 넓이로 움직인 거리를 구했던 거예요! // After years of puzzling came the answer. Jupiter’s daily motion slows over 60 days, and the Babylonians found the distance moved as the area of a trapezoid under that graph!
* 2016년에 발표된 이 소식에 모두 놀랐어요. 속도 그래프의 넓이가 거리라는 생각은 1300년대 유럽에서 나왔다고 믿었는데, 1400년도 더 앞섰던 거죠. // The news in 2016 amazed everyone. “Area under speed is distance” was thought to come from Europe in the 1300s, yet this was over 1400 years older.`;

  W.ib8 = `
# 자유도가 (칸의 수) − 1 인 까닭 // Why degrees of freedom are cells − 1
@ key:0
> 칸이 k개, 관찰도수 O₁, O₂, …, 마지막 칸까지 || k cells with observed counts O₁, O₂, … up to the last :: 주사위라면 k = 6 // For a die k = 6
> 모두 더하면 전체 횟수 n || they add to the total n :: 어느 칸엔가는 반드시 들어간다 // Every result falls in some cell
> 앞의 k − 1칸은 마음대로 될 수 있다 || the first k − 1 can be anything :: 합이 n을 넘지만 않으면 // As long as they do not pass n
> 마지막 칸 = n − (앞의 k − 1칸의 합) || last cell = n − (sum of the first k − 1) :: 저절로 정해진다 // Forced
> 자유롭게 움직이는 칸은 k − 1개 || only k − 1 cells are free :: 이것이 자유도 // These are the degrees of freedom
> 기대도수의 합 = np₁ + np₂ + … = n(p₁ + p₂ + …) = n || sum of expected = np₁ + np₂ + … = n(p₁ + p₂ + …) = n :: 확률의 합은 1. 그래서 O − E 를 모두 더하면 늘 0 // Probabilities add to 1, so the differences O − E always add to 0
& 마지막 남은 초콜릿 // The last chocolate
* 초콜릿 6개가 든 상자를 여섯 친구가 하나씩 골라요. 첫 친구는 6가지, 둘째는 5가지… 신나게 고르죠. // Six friends share a box of 6 different chocolates. The first has 6 choices, the second 5, and so on.
* 그런데 마지막 친구는? 남은 것 하나를 받을 뿐, 고를 자유가 없어요! 고르는 자유가 있던 사람은 5명. 이것이 자유도 5예요. // And the last friend? Only one is left, so there is no freedom at all! Five people had a choice: 5 degrees of freedom.
* 1900년 카를 피어슨이 χ² 검정을 만들 때는 자유도를 어떻게 세는지 헷갈렸어요. 1922년에 젊은 피셔가 바로잡자 두 사람은 오랫동안 사이가 나빴답니다. 1을 빼느냐 마느냐로 싸운 셈이죠! // When Karl Pearson invented the χ² test in 1900, counting the freedom was not yet clear. In 1922 the young Fisher corrected it, and the two stayed at odds for years: a quarrel over what to subtract!
# 칸이 둘일 때 χ²은 z²과 같다 // With two cells χ² equals z²
@ con:0
> 관찰 O와 n − O, 기대 np와 nq (q = 1 − p) || observed O and n − O, expected np and nq (q = 1 − p) :: 성공과 실패 두 칸 // Two cells, success and failure
> (n − O) − nq = n − O − n + np = −(O − np) :: q = 1 − p 를 넣으면 둘째 차이는 첫째의 반대 // With q = 1 − p the second difference is minus the first
> χ² = {(O − np)^2|np} + {(O − np)^2|nq} :: 제곱하면 부호가 사라진다 // Squaring removes the sign
> = (O − np)^2 × {q + p|npq} :: 공통인 것을 묶고 통분한다 // Factor and use a common denominator
> = {(O − np)^2|npq} :: p + q = 1
> z = {O − np|√(npq)} :: 이항분포의 평균 np, 표준편차 √(npq) // The binomial has mean np and standard deviation √(npq)
> χ² = z^2 :: 그래서 3.841 = (1.96)^2 이다! // That is why 3.841 = (1.96)^2!
& 완두콩이 너무 얌전해요 // Peas that behaved too well
* 수도사 멘델은 완두콩을 수만 개나 세었어요. 노란 콩과 초록 콩이 3 : 1. 유전의 법칙이 담긴 아름다운 숫자였죠. // The monk Mendel counted tens of thousands of peas: yellow to green, 3 : 1. Beautiful numbers that held the laws of heredity.
* 그런데 1936년 통계학자 피셔가 멘델의 자료 전체에 χ² 검정을 해 보고 고개를 갸웃했어요. "잘 맞아요. 아니, 너무 잘 맞아요!" 이렇게 딱 맞을 확률은 만 번에 한 번도 안 됐거든요. // In 1936 the statistician Fisher ran a χ² test on all of Mendel’s data and frowned: they fit. No, they fit too well! The chance of so good a match was below one in ten thousand.
* 도와주던 사람이 기대에 맞춰 세었을까요? 애매한 콩을 뺐을까요? 지금도 의견이 갈려요. 하지만 멘델의 법칙은 옳았답니다. χ²은 "너무 안 맞는 것"뿐 아니라 "너무 맞는 것"도 알아채요! // Did a helper count what was hoped for? Were doubtful peas left out? People still argue, though Mendel’s laws were right. χ² can spot data that fit too badly, and too well!
# 스피어만 공식 rₛ = 1 − {6Σd^2|n(n^2 − 1)} // Spearman’s formula rₛ = 1 − {6Σd^2|n(n^2 − 1)}
@ con:1
> 두 순위 x, y는 모두 1, 2, …, n || both rank lists x and y are 1, 2, …, n :: 같은 값이 없다고 한다 // Assume no ties
> S = Σ(x − x̄)^2 = Σ(y − ȳ)^2 = {n(n^2 − 1)|12} :: 1부터 n까지의 수의 흩어짐은 둘이 같다 // Both contain the numbers 1 to n, so they spread equally
> d = x − y = (x − x̄) − (y − ȳ) :: 평균이 같으니 빼도 그대로 // The means are equal, so nothing changes
> Σd^2 = S + S − 2Σ(x − x̄)(y − ȳ) :: 제곱해서 펼치고 모두 더한다 // Square, expand and add
> Σ(x − x̄)(y − ȳ) = S − {Σd^2|2} :: 곱의 합에 대하여 푼다 // Solve for the sum of products
> r = {Σ(x − x̄)(y − ȳ)|S} :: 피어슨 상관계수. 분모 √(S × S) = S // Pearson’s r, where √(S × S) = S
> = 1 − {Σd^2|2S} :: 넣고 S로 나눈다 // Substitute and divide by S
> = 1 − {6Σd^2|n(n^2 − 1)} :: 2S = {n(n^2 − 1)|6} 이므로 // Since 2S = {n(n^2 − 1)|6}
& 군인에서 마음을 재는 학자로 // From soldier to measurer of minds
* 찰스 스피어만은 영국 군대의 장교였어요. 그런데 서른네 살 무렵 군복을 벗고 심리학 공부를 처음부터 시작했답니다. 늦었다고 생각하지 않았죠! // Charles Spearman was an officer in the British army. At about 34 the uniform came off, and the study of psychology began from scratch. Never too late!
* 학생들의 성적을 보다가 궁금해졌어요. "음악을 잘하는 아이는 수학도 잘할까?" 그런데 과목마다 점수 매기는 법이 달라서 견주기 어려웠죠. // Looking at pupils’ marks raised a question: do children good at music also do well in maths? But every subject was marked differently, so comparing was hard.
* 그래서 1904년, 점수 대신 "몇 등인가"만 견주자는 생각을 발표했어요. 우표 수집이든 달리기든 순위만 있으면 잴 수 있는 자가 태어난 거예요. // So in 1904 came the idea of comparing places instead of marks. Whether it is stamps or sprinting, if you can rank it, you can measure it.`;

  W.ib9 = `
# 푸아송 확률 {m^k|k!} e^(−m) // The Poisson probability {m^k|k!} e^(−m)
@ con:0
> 1시간을 아주 짧은 n칸으로 나눈다 || cut one hour into n tiny slots :: 한 칸에 두 번은 못 일어날 만큼 짧게 // So short that two events cannot share one
> 한 칸에서 일어날 확률 = {m|n} || chance in one slot = {m|n} :: 평균 m번을 n칸에 고르게 나눈다 // Spread the mean m over n slots
> P(X = k) = nCk ({m|n})^k (1 − {m|n})^(n − k) :: n번 시행하는 이항분포 // A binomial with n trials
> nCk × {1|n^k} = {n(n − 1)…(n − k + 1)|k! × n^k} → {1|k!} :: n이 아주 크면 분자의 k개 수가 모두 n과 거의 같다 // For huge n each of the k factors on top is almost n
> (1 − {m|n})^n → e^(−m) :: e의 뜻: 조금씩 n번 줄어든 것 // The meaning of e: shrinking a little, n times
> (1 − {m|n})^(−k) → 1 :: 1에 가까운 수를 몇 번만 곱했으니 // A few factors very close to 1
> P(X = k) = {m^k|k!} e^(−m) :: 모두 곱한다 // Multiply them together
& 따르릉! 전화선은 몇 개나 필요할까 // Ring ring! How many lines do we need?
* 100년도 더 전, 전화를 걸면 교환원이 선을 손으로 꽂아 이어 주었어요. 선이 모자라면 "통화 중입니다", 너무 많으면 돈 낭비. 몇 개가 알맞을까요? // Over 100 years ago an operator plugged in every phone call by hand. Too few lines and callers waited; too many wasted money. How many is right?
* 코펜하겐 전화 회사의 수학자 에를랑은 1909년에 답을 찾았어요. 사람들은 서로 의논하지 않고 제멋대로 전화하니, 걸려 오는 횟수는 푸아송 분포를 따른다는 것! // In 1909 Agner Erlang, a mathematician at the Copenhagen telephone company, found the answer. Callers do not consult each other, so the number of calls follows a Poisson distribution!
* 지금도 통화량의 단위를 "얼랑"이라고 해요. 놀이공원의 줄, 인터넷 서버, 응급실의 침대 수까지 모두 이 생각으로 정한답니다. // Phone traffic is still measured in “erlangs”. Theme-park queues, web servers and hospital beds are all planned with this idea.
# 푸아송끼리 더하면 푸아송 // Adding Poissons gives a Poisson
@ key:1
> P(X + Y = n) = Σ P(X = k)P(Y = n − k) :: k번과 n − k번으로 나누는 모든 방법을 더한다 (독립) // Add every split into k and n − k, using independence
> = Σ {a^k|k!} e^(−a) × {b^(n − k)|(n − k)!} e^(−b) :: 푸아송 확률을 넣는다 // Put in the Poisson probabilities
> = e^(−a)e^(−b) Σ {a^k b^(n − k)|k! (n − k)!} :: k와 상관없는 것을 앞으로 // Bring out what does not depend on k
> = {e^(−a − b)|n!} Σ {n!|k! (n − k)!} a^k b^(n − k) :: n!로 나누고 곱한다 // Divide and multiply by n!
> Σ {n!|k! (n − k)!} a^k b^(n − k) = (a + b)^n :: 이항정리! // The binomial theorem!
> P(X + Y = n) = {(a + b)^n|n!} e^(−a − b) :: 평균이 a + b인 푸아송 // Poisson with mean a + b
& 폭탄은 겨냥하고 떨어졌을까? // Were the bombs aimed?
* 1944년 런던에 날아오는 폭탄이 떨어졌어요. 지도에 표시하니 어떤 동네에는 몰려 있고 어떤 동네는 멀쩡했죠. 사람들은 수군댔어요. "겨냥하는 게 틀림없어!" // In 1944 flying bombs fell on London. On the map some areas had clusters and some had none. People whispered, “They must be aiming!”
* 통계학자 클라크는 런던 남쪽을 똑같은 네모 576칸으로 나누고 세어 보았어요. 떨어진 것은 537발, 한 칸에 평균 약 0.93발. // The statistician R. D. Clarke cut the south of London into 576 equal squares and counted: 537 hits, about 0.93 a square.
* 제멋대로 떨어졌다면 한 발도 안 맞은 칸은 576 × e^(−0.93) ≈ 227칸이어야 해요. 실제로는 229칸! 겨냥이 아니었던 거예요. 우연은 원래 군데군데 뭉쳐 보인답니다. // If the hits were random, about 576 × e^(−0.93) ≈ 227 squares should have none. The real count was 229! Nobody was aiming. Randomness naturally looks clumpy.
# 안정 상태 {q|p + q} // The steady state {q|p + q}
@ con:1
> A에서 나갈 확률 p, B에서 나갈 확률 q || chance of leaving A is p, of leaving B is q :: 남을 확률은 1 − p, 1 − q // Staying has 1 − p and 1 − q
> 안정되면 A의 비율 a가 그대로 || when steady, A’s share a does not change :: T s = s 의 뜻 // The meaning of T s = s
> a = a(1 − p) + (1 − a)q :: 남은 사람 + B에서 온 사람 // Those who stay + those from B
> a = a − ap + q − aq :: 괄호를 푼다 // Expand
> 0 = q − a(p + q) :: a를 지우고 묶는다 // Cancel a and group
> a = {q|p + q} :: a에 대하여 푼다 // Solve for a
> p = 0.2, q = 0.3 이면 {0.3|0.5} = 0.6 || for p = 0.2, q = 0.3: {0.3|0.5} = 0.6 :: 처음 상태는 어디에도 안 나온다! // The starting state appears nowhere!
& 시집의 글자를 2만 자나 센 사람 // Counting 20000 letters of poetry
* 1913년 러시아의 마르코프는 다른 수학자와 다투고 있었어요. "확률의 법칙은 서로 독립인 일에만 통한다"는 말을 꺾고 싶었죠. // In 1913 the Russian mathematician Markov was in a dispute. A rival claimed that the laws of chance need independent events, and Markov wanted to prove otherwise.
* 그래서 푸시킨의 유명한 시 「예브게니 오네긴」을 펴고 글자 2만 자를 하나하나 셌어요. 모음 다음에는 자음이 오기 쉽고, 자음 다음에는 모음이 오기 쉬웠죠. 앞 글자에 달려 있던 거예요! // So out came Pushkin’s famous poem Eugene Onegin, and 20000 letters were counted by hand. After a vowel a consonant is likely, and the other way round: each letter depends on the one before!
* 그래도 모음의 비율은 한곳으로 모였어요. 다툼에서 태어난 이 사슬은 이제 날씨 예보와 휴대전화의 다음 낱말 추천에 쓰인답니다. // Still, the share of vowels settled to one value. Born in a quarrel, this chain now helps with weather forecasts and the next-word suggestions on your phone.`;

  W.ib10 = `
# 고윳값의 식 det(A − λI) = 0 // The equation det(A − λI) = 0
@ con:0
> A v = λ v :: 방향이 안 바뀌는 화살표 // An arrow that keeps its direction
> A v = λ I v :: 단위행렬 I는 곱해도 그대로 // The identity I changes nothing
> A v − λ I v = 0 :: 한쪽으로 모은다 // Bring to one side
> (A − λI)v = 0 :: v로 묶는다. I 덕분에 행렬끼리 뺄 수 있다 // Factor out v; thanks to I we subtract matrices
> 만약 A − λI에 역행렬이 있다면 v = 0 || if A − λI had an inverse, then v = 0 :: 양변에 역행렬을 곱하면 0만 남는다 // Multiply by the inverse and only 0 is left
> v ≠ 0 이어야 하므로 역행렬이 없다 || v ≠ 0, so there is no inverse :: 0은 방향이 없으니 답이 아니다 // Zero has no direction, so it does not count
> det(A − λI) = 0 :: 역행렬이 없는 것은 행렬식이 0일 때 // No inverse means zero determinant
> λ^2 − (a + d)λ + (ad − bc) = 0 :: (a − λ)(d − λ) − bc 를 펼친 것 // Expanding (a − λ)(d − λ) − bc
& 검색 순서를 정하는 거대한 고유벡터 // The giant eigenvector behind search
* 1990년대, 인터넷에서 무언가를 찾으면 엉뚱한 것만 잔뜩 나왔어요. 대학원생 래리 페이지와 세르게이 브린은 다른 생각을 했죠. "중요한 페이지가 가리키는 페이지가 중요하다!" // In the 1990s, web searches returned heaps of junk. Two graduate students, Larry Page and Sergey Brin, had an idea: a page is important if important pages link to it!
* 그런데 중요도를 알려면 중요도를 알아야 하잖아요? 빙글빙글 도는 이 말을 식으로 쓰면 A v = v. 고윳값이 1인 고유벡터를 구하는 문제가 돼요! // But to know importance you must already know importance! Written as an equation, this circle is A v = v: find the eigenvector with eigenvalue 1!
* 페이지마다 한 줄씩, 어마어마하게 큰 행렬이지만 곱하기를 되풀이하면 답으로 모여요. 이렇게 태어난 것이 구글이랍니다. 여러분이 배우는 고유벡터가 회사를 만들었네요! // One row for every page makes an enormous matrix, but repeated multiplying closes in on the answer. That is how Google was born. An eigenvector started a company!
# A^n = P D^n P^(−1) // A^n = P D^n P^(−1)
@ key:2
> A v₁ = λ₁v₁, A v₂ = λ₂v₂ :: 고유벡터 두 개 // The two eigenvectors
> P = (v₁ v₂) 라고 세워 놓으면 A P = (λ₁v₁ λ₂v₂) || stand them up as P = (v₁ v₂): A P = (λ₁v₁ λ₂v₂) :: 행렬의 곱은 열마다 따로 계산된다 // A product works column by column
> (λ₁v₁ λ₂v₂) = P D :: D의 대각선이 λ₁, λ₂. 오른쪽에서 곱하면 열을 저마다 늘인다 // D has λ₁, λ₂ on its diagonal; on the right it scales each column
> A P = P D :: 두 줄을 잇는다 // Join the two lines
> A = P D P^(−1) :: 오른쪽에 P^(−1)을 곱한다 // Multiply by P^(−1) on the right
> A^2 = P D P^(−1) P D P^(−1) :: 두 번 곱한다 // Multiply twice
> = P D^2 P^(−1) :: P^(−1)P = I 라서 가운데가 사라진다 // P^(−1)P = I, so the middle vanishes
> A^n = P D^n P^(−1) :: 몇 번을 곱해도 가운데는 늘 사라진다 // However many times, the middle always vanishes
& 반은 독일어, 반은 영어 // Half German, half English
* 고윳값은 영어로 eigenvalue. 그런데 eigen은 영어가 아니에요! 독일어로 "자기만의, 고유한"이라는 뜻이랍니다. // Look at the word “eigenvalue”. “Eigen” is not English! It is German for “own” or “characteristic”.
* 1904년 무렵 독일의 힐베르트가 "아이겐베르트"라는 말을 썼어요. 영어로 옮기면서 뒷부분만 value로 바꾸고 앞은 그대로 두었더니 반반 섞인 말이 되었죠. // Around 1904 the German mathematician Hilbert wrote “Eigenwert”. Translators changed only the second half to “value”, leaving a word that is half and half.
* 행렬마다 자기만의 고유한 수가 있다는 뜻이니 꽤 멋진 이름이에요. 종도, 다리도, 기타 줄도 저마다 자기만의 떨림을 가졌는데, 그 빠르기도 고윳값으로 구한답니다! // Every matrix has numbers of its very own: a lovely name. Bells, bridges and guitar strings each have their own vibrations, and eigenvalues tell how fast they are!
# 연립 미분방정식의 해 // Solving x′ = A x
@ con:1
> x = e^(λt)v 라고 짐작해 본다 || guess x = e^(λt)v :: x′ = ax 의 해가 e^(at)이니 비슷하게 // Like e^(at), which solves x′ = ax
> x′ = λe^(λt)v :: v는 움직이지 않는 벡터이니 e^(λt)만 미분한다 // v is constant, so only e^(λt) is differentiated
> A x = e^(λt)A v :: 수 e^(λt)는 앞으로 나온다 // The number e^(λt) comes to the front
> A v = λ v 이면 A x = λe^(λt)v || if A v = λ v then A x = λe^(λt)v :: v가 고유벡터일 때 // When v is an eigenvector
> x′ = A x :: 두 식이 같다. 짐작이 맞았다! // The two agree, so the guess works!
> 고유벡터가 둘이니 해도 둘 || two eigenvectors give two solutions :: e^(λ₁t)v₁ 과 e^(λ₂t)v₂ // e^(λ₁t)v₁ and e^(λ₂t)v₂
> x = C₁e^(λ₁t)v₁ + C₂e^(λ₂t)v₂ :: 더하거나 몇 배 해도 여전히 해이다 // Sums and multiples are still solutions
& 전쟁이 나자 상어가 늘었다 // Sharks in wartime
* 제1차 세계대전 때 이탈리아의 바다에서는 고기잡이가 줄었어요. 그럼 우리가 먹는 물고기가 늘었을까요? 생물학자 단코나가 시장 기록을 보니, 이상하게도 상어 같은 사냥꾼의 비율이 늘어 있었어요. // During the First World War there was less fishing in the Adriatic Sea. Did the fish we eat increase? The biologist D’Ancona checked the market records and found, oddly, that the share of hunters such as sharks had risen.
* 단코나는 장인어른이 될 수학자 볼테라에게 물었어요. 볼테라는 먹이와 사냥꾼의 수를 서로 얽힌 미분방정식 두 개로 썼답니다. // D’Ancona asked a mathematician in the family, Vito Volterra, who wrote the numbers of prey and hunters as two tangled differential equations.
* 식이 말해 주었어요. "고기잡이가 줄면 사냥꾼이 이득을 본다." 미국의 로트카도 따로 같은 식을 찾아서, 지금은 로트카–볼테라 방정식이라고 불러요. // The equations answered: when fishing falls, the hunters gain. In America Lotka had found the same equations separately, so they are now called the Lotka–Volterra equations.`;

  W.ib11 = `
# 차수의 합 = 2 × 변의 수 // Sum of degrees = 2 × edges
@ con:0
> 변이 하나도 없으면 차수의 합 = 0 || with no edges the sum of degrees = 0 :: 점만 있는 그림에서 시작한다 // Start with points only
> A와 B를 잇는 변을 하나 그린다 || draw one edge joining A and B :: 한 개씩 그려 넣는다 // Add edges one by one
> A의 차수 + 1, B의 차수 + 1 || degree of A + 1, degree of B + 1 :: 변에는 끝이 두 개 있다 // An edge has two ends
> 차수의 합은 2만큼 커진다 || the sum grows by 2 :: 변 하나마다 똑같이 // The same for every edge
> 변을 m개 그리면 합 = 2m || after m edges the sum = 2m :: 0에서 시작해 2씩 m번 // From 0, add 2, m times
> 2m은 짝수 → 차수가 홀수인 점은 짝수 개 || 2m is even → an even number of odd vertices :: 홀수를 홀수 개 더하면 홀수가 되므로 // An odd number of odd numbers would add to an odd number
& 일곱 다리를 한 번씩만 건널 수 있을까? // Seven bridges, once each?
* 옛날 쾨니히스베르크라는 도시에는 강 가운데 섬이 있고 다리가 일곱 개 있었어요. 사람들은 산책하며 겨뤘죠. "모든 다리를 딱 한 번씩만 건너 볼 사람!" 아무도 성공하지 못했어요. // The old city of Königsberg had an island in its river and seven bridges. Strollers challenged each other: cross every bridge exactly once! Nobody managed it.
* 1736년 오일러는 산책 대신 종이를 폈어요. 땅은 점, 다리는 선. 어떤 땅에 들어왔으면 다른 다리로 나가야 하니, 지나가는 땅에는 다리가 짝수 개 있어야 해요. // In 1736 Euler took paper instead of a walk. Land became points and bridges became lines. If you come in by one bridge you leave by another, so land you pass through needs an even number.
* 그런데 네 땅의 다리 수는 5, 3, 3, 3. 모두 홀수! 그러니 불가능해요. 길이도 모양도 필요 없었던 이 풀이가 그래프 이론의 첫걸음이 되었답니다. // But the four pieces of land had 5, 3, 3 and 3 bridges, all odd! So it cannot be done. This solution, needing no lengths or shapes, was the first step of graph theory.
# 꼭짓점 n개인 트리의 변은 n − 1개 // A tree with n vertices has n − 1 edges
@ con:1
> 점 n개, 변 0개 → 조각이 n개 || n points, 0 edges → n pieces :: 저마다 외딴섬 // Each is its own island
> 서로 다른 조각을 잇는 변 하나를 그린다 || draw an edge joining two pieces :: 섬 사이에 다리를 놓는다 // Build a bridge between islands
> 조각의 수가 1 줄어든다 || the number of pieces drops by 1 :: 둘이 하나로 합쳐진다 // Two become one
> 같은 조각 안에서 이으면 고리가 생긴다 || joining inside a piece makes a cycle :: 이미 다른 길이 있으므로. 트리에서는 안 된다 // Another way already exists; not allowed in a tree
> n조각 → 1조각이 되려면 n − 1번 || from n pieces to 1 takes n − 1 edges :: 한 번에 1씩 줄어든다 // Dropping by 1 each time
> 트리의 변 = n − 1 || edges of a tree = n − 1 :: 하나 더 그리면 고리, 하나 빼면 끊어진다 // One more makes a cycle, one fewer breaks it
& 전봇대를 가장 싸게 세우는 법 // The cheapest way to string up electricity
* 1926년 무렵 지금의 체코에 있는 모라비아에서 마을마다 전기를 놓으려고 했어요. 전깃줄은 비싼데, 모든 마을을 가장 짧게 이으려면 어떻게 해야 할까요? // Around 1926 people in Moravia, now in Czechia, were bringing electricity to the villages. Wire was dear. How could every village be joined with the least of it?
* 젊은 수학자 보루프카가 답을 찾았어요. "마을마다 가장 가까운 이웃과 잇고, 생긴 덩어리마다 또 가장 가까운 덩어리와 이으시오." 욕심쟁이처럼 골라도 언제나 최고의 답이 나온답니다. // The young mathematician Borůvka had the answer: join each village to its nearest neighbour, then each clump to its nearest clump. Being greedy always gives the best answer here.
* 크루스칼과 프림의 방법은 그로부터 약 30년 뒤, 1956년과 1957년에 나왔어요. 지금은 인터넷 선을 놓을 때도, 사진 속 물체를 나눌 때도 쓰여요. // Kruskal’s and Prim’s methods came about 30 years later, in 1956 and 1957. Today they help to lay networks and even to pick out objects in photos.
# M^n이 길의 수를 세는 까닭 // Why M^n counts walks
@ key:1
> M의 (i, j) 칸 = i에서 j로 바로 가는 변의 수 || entry (i, j) of M = edges straight from i to j :: 변 1개짜리 길 // Walks of length 1
> i → K → j 로 가는 길의 수 = (i, K 칸) × (K, j 칸) || walks i → K → j = entry (i, K) × entry (K, j) :: 앞의 길마다 뒤의 길을 고른다: 곱의 법칙 // Each first step pairs with each second step
> 거쳐 가는 점 K를 모두 바꿔 가며 더한다 || add over every middle point K :: K가 다르면 다른 길: 합의 법칙 // Different K, different walk
> 이것은 M × M 의 (i, j) 칸 || this is entry (i, j) of M × M :: 행렬 곱셈의 정의와 똑같다 // Exactly how matrices multiply
> M^2 = 변 2개짜리 길의 수 || M^2 = walks of length 2 :: 첫 단계 // The first step done
> M^(k + 1) = M^k × M :: 변 k개를 간 다음 한 번 더 간다 // Walk k edges, then one more
> M^n = 변 n개짜리 길의 수 || M^n = walks of length n :: 귀납법으로 모든 n에서 참 // By induction, for every n
& 여섯 번만 건너면 누구든 아는 사이 // Six steps to anyone
* 1960년대에 심리학자 밀그램이 재미있는 실험을 했어요. 미국 한복판에 사는 사람들에게 편지를 주며, 멀리 보스턴 근처의 한 사람에게 전해 달라고 했죠. 단, 직접 아는 사람에게만 건넬 수 있어요. // In the 1960s the psychologist Stanley Milgram ran a fun experiment. People in the middle of America were given a letter for a stranger near Boston, but could pass it only to someone they knew.
* 수백 명을 거쳐야 할 것 같죠? 많은 편지가 중간에 사라졌지만, 도착한 편지는 평균 약 6번 만에 닿았어요! 세상은 생각보다 작답니다. // Would it take hundreds of people? Many letters were lost on the way, but those that arrived took only about 6 steps on average! It is a small world.
* 사람을 점, 아는 사이를 선이라 하면 이것은 "변 6개짜리 길이 있는가?"라는 물음이에요. M^6의 칸이 0이 아닌지 보면 되죠. 친구의 친구를 여섯 번, 여러분도 누구에게든 닿을 수 있을지 몰라요! // Make people points and friendships lines, and the question is whether a walk of 6 edges exists: is the entry of M^6 more than 0? Friend of a friend, six times over, and perhaps you can reach anyone!`;
})(typeof window !== 'undefined' ? window : globalThis);
