/* 공식의 유도 과정과 기원 (중1~중3).
   # 제목 / @ 그림 (con:번호 = 그림 개념, key:번호 = 핵심 정리, 그 밖은 why-art.js 의 이름) / > 식 :: 까닭 / * 기원. 모두 "한국어 // English" */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.g1u1 = `
# 약수의 개수 (m + 1)(n + 1) // Number of factors (m + 1)(n + 1)
@ con:1
> 12 = 2^2 × 3 :: 약수는 2와 3만 골라 곱해 만든다 // A factor is built only from the 2s and 3s
> 2^0, 2^1, 2^2 → 3 :: 2를 0개, 1개, 2개 고르는 3가지 // Choose none, one or two 2s: 3 ways
> 3^0, 3^1 → 2 :: 3을 0개, 1개 고르는 2가지 // Choose none or one 3: 2 ways
> 3 × 2 = 6 :: 고르는 방법을 곱한다 // Multiply the choices
> a^m × b^n → (m + 1)(n + 1) :: "0개"가 있어서 1씩 더한다 // The +1 is the choice of taking none
* 모든 수가 소수의 곱으로 단 한 가지로 쪼개지기 때문에 가능한 공식입니다. 이 생각의 뿌리는 기원전 300년쯤 유클리드의 "원론"에 있고, 가우스가 1801년에 빈틈없이 증명했습니다. // It works because every number splits into primes in exactly one way. The idea goes back to Euclid’s Elements (about 300 BC), and Gauss gave a complete proof in 1801.
# 최대공약수 × 최소공배수 = 두 수의 곱 // GCD × LCM = product of the numbers
@ con:2
> A = G × a,  B = G × b :: 최대공약수 G를 꺼내면 a, b는 서로소 // Take out the GCD, G; then a and b share nothing
> L = G × a × b :: 최소공배수는 G, a, b를 한 번씩만 // The LCM needs G, a and b once each
> G × L = G × G × a × b = (G × a)(G × b) :: 순서를 바꿔 묶는다 // Regroup
> G × L = A × B :: 완성 // Done
* 최대공약수를 구하는 가장 오래된 방법도 "원론"에 있습니다. 큰 수에서 작은 수를 되풀이해 빼는 유클리드 호제법입니다. // The oldest way to find a GCD is also in the Elements: keep subtracting the smaller number from the larger, Euclid’s algorithm.
# 소수는 끝없이 많다 // There are endlessly many primes
> 2, 3, 5 가 전부라고 해 보자 || Suppose 2, 3, 5 were all of them :: 거짓인지 보려고 일단 믿어 본다 // Believe it for a moment to test it
> 2 × 3 × 5 + 1 = 31 :: 모두 곱하고 1을 더한다 // Multiply them all and add 1
> 31 ÷ 2, 31 ÷ 3, 31 ÷ 5 → 나머지 1 || 31 ÷ 2, 31 ÷ 3, 31 ÷ 5 → remainder 1 :: 어느 소수로도 나누어떨어지지 않는다 // None of the primes divides it
> 목록에 없는 소수가 또 있다 || There is a prime missing from the list :: 목록이 아무리 길어도 똑같다 // It works for any list, however long
* 유클리드의 "원론" 9권 명제 20입니다. 2300년이 지난 지금도 가장 아름다운 증명으로 꼽힙니다. // Proposition 20 of Book IX of Euclid’s Elements, still called one of the most beautiful proofs after 2300 years.`;
  W.g1u2 = `
# (음수) × (음수) = (양수) // Negative × negative = positive
@ minus
> (-2) × 3 = -6 :: 2씩 잃는 일이 3번 // Losing 2, three times
> (-2) × 2 = -4,  (-2) × 1 = -2,  (-2) × 0 = 0 :: 곱하는 수가 1 줄 때마다 값은 2씩 커진다 // Each time the multiplier drops by 1 the answer rises by 2
> (-2) × (-1) = 2 :: 규칙이 그대로 이어지면 0 다음은 2 // Keep the pattern: after 0 comes 2
> (-2) × (3 + (-3)) = 0 → -6 + (-2) × (-3) = 0 :: 분배법칙으로도 확인 // The distributive law agrees
> (-2) × (-3) = 6 :: -6과 더해 0이 되는 수는 6뿐 // Only 6 cancels -6
* 7세기 인도의 브라마굽타가 재산(양수)과 빚(음수)으로 부호 규칙을 적었습니다. 중국의 "구장산술"은 그보다 앞서 빨강과 검정 막대로 양수와 음수를 나타냈습니다. // In the 7th century Brahmagupta of India wrote the sign rules as fortunes and debts. Earlier still, China’s Nine Chapters used red and black rods for positive and negative.
# 나눗셈은 역수를 곱하기 // Dividing is multiplying by the reciprocal
> 6 ÷ {2|3} = □ :: □ × {2|3} = 6 이라는 뜻 // It means □ × {2|3} = 6
> □ × {2|3} × {3|2} = 6 × {3|2} :: 양쪽에 {3|2} 을 곱한다 // Multiply both sides by {3|2}
> □ = 6 × {3|2} = 9 :: {2|3} × {3|2} = 1 이라 사라진다 // {2|3} × {3|2} = 1 disappears
* 고대 이집트와 바빌로니아 사람들도 나눗셈 대신 역수를 곱했습니다. 바빌로니아 점토판에는 역수표가 남아 있습니다. // Ancient Babylonians divided this way too: clay tablets with tables of reciprocals survive.
# 분배법칙 a(b + c) = ab + ac // Distributive law a(b + c) = ab + ac
@ distrib
> a × (b + c) :: 세로 a, 가로 b + c 인 직사각형의 넓이 // Area of a rectangle a tall and b + c wide
> a × b + a × c :: 세로줄로 잘라도 넓이는 그대로 // Cut it in two; the area is the same
> a(b + c) = ab + ac :: 완성 // Done
* 유클리드의 "원론" 2권 첫 명제가 바로 이 그림입니다. // This very picture is the first proposition of Book II of Euclid’s Elements.
# 절댓값과 음수 빼기 // Absolute value and subtracting a negative
@ absline
> ∣-3∣ = 3,  ∣3∣ = 3 :: 절댓값은 0에서 떨어진 거리라 음수가 없다 // It is the distance from 0, so never negative
> 4 - (-6) = □ → □ + (-6) = 4 :: 뺄셈은 덧셈을 거꾸로 한 것 // Subtraction undoes addition
> □ = 4 + 6 = 10 :: 양쪽에 6을 더한다 // Add 6 to both sides
> a - (-b) = a + b :: 빚을 없애 주면 그만큼 버는 것과 같다 // Taking away a debt is a gain
* 절댓값 기호 ∣x∣ 는 1841년 독일의 바이어슈트라스가 썼습니다. // The sign ∣x∣ was used by Weierstrass of Germany in 1841.`;
  W.g1u3 = `
# 동류항끼리만 더하는 까닭 // Why only like terms combine
@ con:0
> 3x + 2x = (3 + 2)x :: 분배법칙을 거꾸로 // The distributive law backwards
> = 5x :: x가 든 상자 3개와 2개는 5개 // 3 boxes and 2 boxes make 5 boxes
> 3x + 2 :: 2에는 x가 없어서 묶을 수 없다 // 2 has no x, so nothing can be taken out
* 3세기 디오판토스는 모르는 수를 줄임 기호로 썼고, 프랑스의 비에트(1591)가 문자로 식을 쓰는 법을 널리 퍼뜨렸습니다. 모르는 수를 x로 쓰는 습관은 데카르트(1637)에게서 왔습니다. // Diophantus (3rd century) used a shorthand for the unknown, Viète (1591) spread the use of letters, and writing the unknown as x comes from Descartes (1637).
# −(a − b) = −a + b // −(a − b) = −a + b
> -(a - b) = (-1) × (a - b) :: 앞의 −는 −1을 곱한 것 // The minus in front means × (−1)
> = (-1) × a + (-1) × (-b) :: 분배법칙 // Distributive law
> = -a + b :: 음수 × 음수 = 양수 // Negative × negative is positive
* 더하기·빼기 기호 +, −는 1489년 독일 비트만의 책에 처음 인쇄되어 나왔습니다. // The signs + and − first appeared in print in Widmann’s book in Germany in 1489.
# 거리 = 속력 × 시간 // Distance = speed × time
> {거리|시간} = 속력 || {distance|time} = speed :: 속력은 1시간에 간 거리 // Speed is the distance covered in one hour
> 거리 = 속력 × 시간 || distance = speed × time :: 양쪽에 시간을 곱한다 // Multiply both sides by time
> 시간 = {거리|속력} || time = {distance|speed} :: 다시 속력으로 나눈다 // Then divide by speed
* 속력을 거리와 시간의 비로 또렷하게 다룬 사람은 17세기의 갈릴레이입니다. // Galileo, in the 17th century, made speed a precise matter of distance and time.`;
  W.g1u4 = `
# 이항하면 부호가 바뀌는 까닭 // Why moving a term flips its sign
@ balance
> x - 5 = 3 :: 양쪽이 같은 저울 // A level scale
> x - 5 + 5 = 3 + 5 :: 양쪽에 똑같이 5를 더한다 // Add 5 to both sides
> x = 3 + 5 :: 왼쪽의 −5가 사라지고 오른쪽에 +5가 생긴 것처럼 보인다 // The −5 seems to have crossed over as +5
* "대수학(algebra)"은 820년쯤 페르시아 수학자 알콰리즈미의 책 제목에 나오는 "알자브르"에서 온 말입니다. 빠진 것을 채워 넣는다는 뜻으로, 바로 이항을 가리킵니다. // “Algebra” comes from al-jabr in the title of al-Khwarizmi’s book (about 820). It means restoring: exactly this move.
# ax = b 이면 x = b ÷ a // If ax = b then x = b ÷ a
> ax = b :: a가 0이 아닐 때 // When a is not 0
> {ax|a} = {b|a} :: 양쪽을 a로 나눈다 // Divide both sides by a
> x = {b|a} :: a ÷ a = 1 // a ÷ a = 1
* 기원전 1650년쯤 이집트의 린드 파피루스에도 이런 문제가 "아하(어떤 양)"라는 이름으로 나옵니다. 등호 =는 1557년 영국의 레코드가 처음 썼습니다. // Such problems appear in Egypt’s Rhind Papyrus (about 1650 BC) as “aha”, a quantity. The sign = was first used by Robert Recorde in 1557.`;
  W.g1u5 = `
# 정비례 y = ax // Direct proportion y = ax
@ con:1
> {y|x} = a :: 어느 점에서나 y ÷ x 가 같다 // y ÷ x is the same at every point
> y = ax :: 양쪽에 x를 곱한다 // Multiply both sides by x
> x = 0 → y = 0 :: 그래서 언제나 원점을 지난다 // So it always passes the origin
> x + 1 → y + a :: x가 1 늘면 늘 a만큼 올라가므로 곧은 선 // Each step right climbs the same a: a straight line
* 비례는 기원전 4세기 그리스의 에우독소스가 엄밀하게 다듬어 "원론" 5권에 실렸습니다. // Proportion was made rigorous by Eudoxus in the 4th century BC and fills Book V of the Elements.
# 반비례 y = {a|x} // Inverse proportion y = {a|x}
@ inverse
> x × y = a :: 넓이가 a로 똑같은 직사각형들 // Rectangles that all have area a
> y = {a|x} :: 양쪽을 x로 나눈다 // Divide both sides by x
> x → 0 이면 y 는 끝없이 커짐 || x → 0 makes y grow without end :: 그래서 축에 닿지 않는다 // So it never touches the axes
* 이 곡선은 쌍곡선입니다. 1662년 보일은 기체의 압력과 부피가 반비례한다고 발표했습니다. // The curve is a hyperbola. In 1662 Boyle announced that the pressure and volume of a gas are inversely proportional.
# 좌표평면 // The coordinate plane
@ con:0
> (x, y) :: 옆으로 얼마, 위로 얼마, 두 수로 점 하나 // Two numbers, across and up, name one point
> 점 ↔ 수의 짝 || points ↔ pairs of numbers :: 도형을 식으로 풀 수 있게 된다 // Now shapes can be handled with equations
* 데카르트가 1637년 "기하학"에서 식과 도형을 이었고, 페르마도 같은 때 같은 생각을 했습니다. "데카르트 좌표"라는 이름이 여기서 왔습니다. // Descartes joined equations to shapes in his Geometry (1637), and Fermat had the same idea at that time. Hence “Cartesian” coordinates.`;
  W.g1u6 = `
# 맞꼭지각은 같다 // Vertical angles are equal
@ vert
> ∠a + ∠b = 180° :: 한 직선 위의 두 각 // Two angles on one straight line
> ∠c + ∠b = 180° :: 다른 직선 위의 두 각 (c는 a의 맞은편) // On the other line, where c is opposite a
> ∠a = 180° - ∠b = ∠c :: 둘 다 180°에서 같은 각을 뺀 것 // Both are 180° minus the same angle
* 기원전 6세기 그리스의 탈레스가 처음 알아냈다고 전해집니다. // Tradition credits Thales of Greece, 6th century BC.
# 평행하면 엇각이 같다 // Parallel lines give equal alternate angles
@ con:1
> l ∥ m → 동위각이 같다 || l ∥ m → corresponding angles are equal :: 직선을 그대로 밀면 겹친다 (약속으로 받아들임) // Slide one line onto the other (accepted as a basic fact)
> 동위각 = 엇각 || corresponding = alternate :: 두 각은 맞꼭지각이다 // The two are vertical angles
> l ∥ m → 엇각이 같다 || l ∥ m → alternate angles are equal :: 완성 // Done
* 평행선의 성질은 유클리드의 다섯째 공준에서 나옵니다. 2000년 동안 이것을 증명하려던 노력 끝에 19세기에 비유클리드 기하학이 태어났습니다. // It rests on Euclid’s fifth postulate. Two thousand years of trying to prove that postulate led to non-Euclidean geometry in the 19th century.
# 각을 360°로 나눈 까닭 // Why a turn is 360°
> 60 × 6 = 360 :: 바빌로니아 사람들은 60씩 묶어 세었다 // Babylonians counted in sixties
> 360 = 2^3 × 3^2 × 5 :: 약수가 24개라 똑같이 나누기 쉽다 // It has 24 factors, so it divides neatly
> 180° = 360° ÷ 2 :: 평각은 반 바퀴 // A straight angle is half a turn
* 60진법은 바빌로니아에서 왔고, 1년이 360일에 가깝다는 점도 영향을 주었을 것으로 봅니다. 시계의 60분, 60초도 같은 뿌리입니다. // Base 60 comes from Babylon, and a year being close to 360 days probably helped. The 60 minutes and 60 seconds of a clock share this root.`;
  W.g1u7 = `
# 삼각형의 변: ∣a − b∣ < x < a + b // Triangle sides: ∣a − b∣ < x < a + b
@ con:2
> x < a + b :: 두 점을 잇는 가장 짧은 길은 곧은 선이므로 돌아가는 길이 더 길다 // The straight path is shortest, so the detour is longer
> a < x + b → a - b < x :: 다른 변에도 같은 말을 쓴다 // Say the same for another side
> b < x + a → b - a < x :: 나머지 변에도 // And for the last side
> ∣a - b∣ < x < a + b :: 세 줄을 하나로 // Put the three together
* "원론" 1권 명제 20입니다. "배고픈 당나귀도 풀밭까지 곧장 간다"며 너무 당연하다고 놀림받았지만 유클리드는 그래도 증명했습니다. // This is Proposition 20 of Book I. Critics joked that even a hungry donkey walks straight to the hay, yet Euclid proved it anyway.
# 합동 조건 SSS, SAS, ASA // Congruence: SSS, SAS, ASA
@ con:1
> SSS :: 밑변 양 끝에서 컴퍼스로 원을 그리면 만나는 곳이 한쪽에 하나뿐 // Arcs from both ends of the base meet at only one point on each side
> SAS :: 두 변의 길이와 벌어진 정도가 정해지면 끝점도 정해진다 // Two lengths and the opening fix the end points
> ASA :: 양 끝 각에서 뻗은 두 직선은 한 점에서만 만난다 // Lines from the two angles meet at one point only
> AAA ✗ :: 각만으로는 크기가 정해지지 않는다 // Angles alone do not fix the size
* "원론" 1권의 명제 4(SAS), 8(SSS), 26(ASA)입니다. 탈레스가 ASA로 바다 위 배까지의 거리를 쟀다고 전해집니다. // Propositions 4 (SAS), 8 (SSS) and 26 (ASA) of Book I. Thales is said to have measured the distance to a ship with ASA.`;
  W.g1u8 = `
# 삼각형의 세 각의 합 180° // Angles of a triangle add to 180°
@ tri180
> 꼭짓점 A를 지나고 밑변과 평행한 선을 긋는다 || Draw a line through A parallel to the base :: 보조선 하나 // One helper line
> ∠B, ∠C 가 A 옆으로 옮겨진다 || ∠B and ∠C move up beside A :: 엇각이라 크기가 같다 // They are alternate angles
> ∠A + ∠B + ∠C = 180° :: 세 각이 한 직선을 채운다 // Together they fill a straight line
* 피타고라스 학파의 증명으로 전해지며 "원론" 1권 명제 32에 실려 있습니다. // Credited to the Pythagoreans and given as Proposition 32 of Book I.
# 내각의 합 180° × (n − 2) // Interior angles 180° × (n − 2)
@ con:0
> n - 2 :: 한 꼭짓점에서 대각선을 그으면 삼각형이 n − 2개 // Diagonals from one corner cut n − 2 triangles
> 180° × (n - 2) :: 삼각형마다 180° // Each triangle has 180°
> 180° × n - 180° × (n - 2) = 360° :: 외각의 합은 꼭짓점마다의 180°에서 내각을 뺀 것 // Exterior angles: 180° at each corner minus the interior ones
> 정n각형의 한 외각 = {360°|n} || regular exterior angle = {360°|n} :: 똑같이 나눈다 // Share it equally
* 외각의 합이 360°인 것은 도형을 한 바퀴 걸으면 몸이 꼭 한 바퀴 돌기 때문입니다. // The exterior angles add to 360° because walking round the shape turns you exactly once.
# 대각선의 개수 {n(n − 3)|2} // Diagonals {n(n − 3)|2}
@ diag
> n - 3 :: 한 꼭짓점에서 자기 자신과 양옆 두 점은 뺀다 // From one corner, skip itself and its two neighbours
> n(n - 3) :: 꼭짓점 n개에서 모두 센다 // Count from all n corners
> {n(n - 3)|2} :: 양 끝에서 한 번씩, 두 번 세었으니 반 // Each was counted from both ends, so halve it
* 두 번 센 뒤 반으로 나누는 방법은 악수 문제와 조합 nC2에서도 똑같이 쓰입니다. // Counting twice and halving is the same trick used for handshakes and nC2.
# 원의 둘레 2πr // Circumference 2πr
> π = {둘레|지름} || π = {circumference|diameter} :: 모든 원은 닮아서 이 비가 똑같다. 그 값을 π라고 부르기로 했다 // All circles are similar, so this ratio never changes. We named it π
> 둘레 = π × 2r || circumference = π × 2r :: 양쪽에 지름을 곱한다 // Multiply by the diameter
* 아르키메데스는 기원전 250년쯤 정96각형으로 π가 {223|71} 과 {22|7} 사이임을 밝혔습니다. 기호 π는 1706년 존스가 쓰고 오일러가 널리 퍼뜨렸습니다. // Around 250 BC Archimedes used 96-sided polygons to trap π between {223|71} and {22|7}. The symbol π was used by Jones in 1706 and made popular by Euler.
# 원의 넓이 πr² // Area of a circle πr²
@ slices
> 원을 얇은 부채꼴로 잘라 번갈아 놓는다 || Cut thin slices and lay them head to tail :: 얇을수록 직사각형에 가까워진다 // Thinner slices look more like a rectangle
> 가로 = πr || width = πr :: 둘레 2πr 의 절반 // Half of the rim 2πr
> 세로 = r || height = r :: 부채꼴의 반지름 // The radius
> S = πr × r = πr^2 :: 가로 × 세로 // Width × height
* 아르키메데스는 "원의 넓이는 밑변이 둘레이고 높이가 반지름인 직각삼각형과 같다"고 증명했습니다. 같은 말입니다. // Archimedes proved the circle equals a right triangle with the circumference as base and the radius as height: the same statement.
# 부채꼴의 호와 넓이 // Arc and area of a sector
@ con:1
> {x|360} :: 부채꼴은 원 전체의 이만큼 // The sector is this share of the circle
> l = 2πr × {x|360},  S = πr^2 × {x|360} :: 둘레와 넓이에 같은 비율을 곱한다 // Take that share of rim and area
> S = {1|2} × r × (2πr × {x|360}) :: πr² 을 {1|2} × r × 2πr 로 쓴다 // Write πr² as {1|2} × r × 2πr
> S = {1|2}rl :: 괄호 안이 바로 l // The bracket is l
* 밑변이 l, 높이가 r인 삼각형의 넓이와 같은 꼴입니다. 부채꼴을 아주 얇은 삼각형들로 보면 당연합니다. // It looks like a triangle with base l and height r: a sector is many very thin triangles.`;
  W.g1u9 = `
# 뿔의 부피 {1|3}Sh // Volume of a pyramid or cone {1|3}Sh
@ cube3
> 정육면체 = 똑같은 뿔 3개 || cube = 3 equal pyramids :: 한 꼭짓점에서 맞은편 세 면으로 뻗은 뿔 // From one corner to the three opposite faces
> 뿔 = {1|3} × (밑넓이) × (높이) || pyramid = {1|3} × base × height :: 셋이 같으므로 3으로 나눈다 // Equal, so divide by 3
> V = {1|3}Sh :: 높이마다 단면의 넓이가 같으면 부피도 같으므로 다른 뿔에도 맞는다 // If slices match at every height so do volumes, so it holds for every pyramid and cone
* 데모크리토스가 처음 알아냈고 에우독소스가 증명했다고 아르키메데스가 적었습니다. 단면으로 비교하는 원리는 카발리에리(1635)의 이름으로 불립니다. // Archimedes says Democritus found it and Eudoxus proved it. Comparing slices is known as Cavalieri’s principle (1635).
# 구의 부피 {4|3}πr³ // Volume of a sphere {4|3}πr³
@ sphere
> 반구의 단면 = π(r^2 - h^2) || hemisphere slice = π(r^2 - h^2) :: 높이 h에서 피타고라스 정리 // Pythagoras at height h
> 원기둥에서 뒤집힌 원뿔을 뺀 단면 = πr^2 - πh^2 || cylinder minus cone slice = πr^2 - πh^2 :: 두 단면이 늘 같다 // The slices always match
> 반구 = πr^3 - {1|3}πr^3 = {2|3}πr^3 || hemisphere = πr^3 - {1|3}πr^3 = {2|3}πr^3 :: 원기둥에서 원뿔을 뺀다 (높이 r) // Cylinder minus cone, height r
> V = {4|3}πr^3 :: 두 배 // Double it
* 아르키메데스는 구가 꼭 맞는 원기둥의 {2|3} 라는 사실을 가장 자랑스러워해서, 묘비에 구와 원기둥을 새겨 달라고 했다고 합니다. // Archimedes was so proud that a sphere is {2|3} of its cylinder that he asked for the figure on his tomb.
# 구의 겉넓이 4πr² // Surface of a sphere 4πr²
@ spheresurf
> 구 = 뾰족한 뿔이 빽빽하게 모인 것 || sphere = many thin pyramids :: 꼭짓점은 모두 중심, 높이는 r // Tips at the centre, height r
> V = {1|3} × S × r :: 밑면을 모두 더하면 겉넓이 S // The bases add up to the surface S
> {4|3}πr^3 = {1|3}Sr :: 구의 부피를 넣는다 // Put in the volume
> S = 4πr^2 :: S에 대해 푼다 // Solve for S
* 아르키메데스가 기원전 3세기 "구와 원기둥에 관하여"에서 밝혔습니다. 가장 큰 원 4개의 넓이와 꼭 같습니다. // Archimedes showed it in On the Sphere and Cylinder. It equals exactly four great circles.
# 원뿔의 겉넓이 πr² + πrl // Surface of a cone πr² + πrl
@ con:2
> 옆면 = 반지름 l 인 부채꼴 || side = a sector of radius l :: 원뿔을 잘라 펼친다 // Cut and unroll the cone
> 호의 길이 = 2πr || arc = 2πr :: 밑면의 둘레와 맞붙어 있었다 // It was joined to the rim of the base
> {1|2} × l × 2πr = πrl :: 부채꼴의 넓이 {1|2} × 반지름 × 호 // Sector area {1|2} × radius × arc
> πr^2 + πrl :: 밑면의 원을 더한다 // Add the base circle
* 이 공식도 아르키메데스의 같은 책에 나옵니다. // This too is in the same book by Archimedes.
# 꼭짓점 − 모서리 + 면 = 2 // Vertices − edges + faces = 2
> 한 면을 떼고 평평하게 편다 || Remove a face and flatten the rest :: v − e + f = 2 대신 1이 되는지 본다 // Now we need v − e + f = 1
> 대각선을 그어 삼각형으로 나눈다 || Add diagonals to make triangles :: 모서리와 면이 1씩 늘어 값은 그대로 // One edge and one face more: no change
> 바깥 삼각형을 하나씩 뗀다 || Remove outer triangles one at a time :: 모서리 1과 면 1, 또는 꼭짓점 1, 모서리 2, 면 1이 줄어 값은 그대로 // Lose 1 edge and 1 face, or 1 vertex, 2 edges and 1 face: no change
> 3 - 3 + 1 = 1 :: 마지막 삼각형 하나. 뗀 면을 더하면 2 // One triangle is left; give back the removed face to get 2
* 오일러가 1750년에 발견했고, 이 펼치기 증명은 코시(1811)의 것입니다. 정다면체가 5개뿐이라는 사실은 "원론"의 마지막에 나옵니다. // Euler found it in 1750; this flattening proof is Cauchy’s (1811). That there are only five regular solids closes the Elements.
# 기둥의 부피 Sh 와 겉넓이 // Prisms and cylinders: volume Sh and surface
@ con:2
> 밑면에 높이 1인 층을 깐다 → S || One layer of height 1 on the base → S :: 층 하나의 부피는 밑넓이와 같은 수 // One layer holds as many unit cubes as the base area
> V = S × h :: 층이 h개 // h layers
> 옆면을 펼치면 가로 2πr, 세로 h || Unrolled side: 2πr wide, h tall :: 가로는 밑면의 둘레 // Its width is the rim of the base
> 2πr^2 + 2πrh :: 원 두 개와 옆면 // Two circles and the side
* 기원전 1850년쯤 이집트의 모스크바 파피루스에는 윗부분을 자른 피라미드의 부피까지 나옵니다. // Egypt’s Moscow Papyrus (about 1850 BC) even has the volume of a pyramid with its top cut off.`;
  W.g1u10 = `
# 평균 = 합 ÷ 개수 // Mean = total ÷ count
@ con:0
> m + m + … + m = 총합 || m + m + … + m = total :: 모두 똑같이 나눠 가질 때의 값 m // The value m if everyone had the same
> m × n = 총합 || m × n = total :: n개를 더했으니 // n of them
> m = {총합|n} || m = {total|n} :: n으로 나눈다 // Divide by n
* 여러 번 잰 값을 평균 내는 습관은 16세기 말 천문학자 튀코 브라헤가 관측 오차를 줄이려고 쓰면서 널리 퍼졌습니다. // Averaging repeated measurements spread after astronomer Tycho Brahe used it in the late 1500s to reduce error.
# 상대도수의 합은 1 // Relative frequencies add to 1
> {a|n} + {b|n} + {c|n} :: 도수를 전체 n으로 나눈 것들 // Each count divided by the total n
> = {a + b + c|n} :: 분모가 같으니 더한다 // Same denominator, so add
> = {n|n} = 1 :: 도수를 모두 더하면 전체 // All counts make the total
* 자료를 막대로 그리는 히스토그램의 이름은 1890년대 영국의 칼 피어슨이 붙였습니다. // The name histogram was coined by Karl Pearson in Britain in the 1890s.
# 히스토그램 넓이의 합 // Total area of a histogram
> 막대 하나 = (계급의 크기) × (도수) || one bar = (class width) × (count) :: 가로 × 세로 // Width × height
> c × a + c × b + … = c × (a + b + …) :: 계급의 크기 c가 모두 같아 묶는다 // The width c is shared, so take it out
> = (계급의 크기) × (도수의 총합) || = (class width) × (total count) :: 도수분포다각형의 넓이도 이것과 같다 // The frequency polygon has the same area
* 영국의 플레이페어가 1786년에 막대그래프를 처음 책으로 냈고, 나이팅게일은 그림으로 병원의 위생을 바꾸게 했습니다. // Playfair of Britain published the first bar charts in 1786, and Florence Nightingale used diagrams to win cleaner hospitals.`;

  W.g2u1 = `
# 순환소수를 분수로 // Repeating decimals to fractions
@ con:2
> x = 0.272727… :: 끝없는 꼬리에 이름을 붙인다 // Name the endless tail
> 100x = 27.272727… :: 순환마디가 2자리라 100을 곱해 꼬리를 맞춘다 // Two repeating digits, so × 100 lines up the tails
> 100x - x = 27 :: 똑같은 꼬리는 빼면 사라진다 // Identical tails cancel
> x = {27|99} = {3|11} :: 그래서 순환마디 자리 수만큼 9가 생긴다 // That is why the 9s appear
* 소수로 쓰는 법은 1585년 플랑드르의 스테빈이 유럽에 널리 알렸습니다. 중국과 이슬람 수학자들은 그 전부터 썼습니다. // Decimals were promoted in Europe by Simon Stevin in 1585; Chinese and Islamic mathematicians used them earlier.
# 분모의 소인수가 2와 5뿐이면 유한소수 // Only 2s and 5s below → terminating
@ con:1
> 유한소수 = {수|10^n} || terminating = {number|10^n} :: 0.05 = {5|100} 처럼 // For example 0.05 = {5|100}
> 10^n = 2^n × 5^n :: 10의 소인수는 2와 5뿐 // The only primes in 10 are 2 and 5
> {1|2^2 × 5} = {1 × 5|2^2 × 5^2} = {5|100} :: 모자란 5를 채우면 된다 // Supply the missing 5
> {1|3} :: 3은 아무리 곱해도 10의 거듭제곱이 되지 않는다 // No multiple turns 3 into a power of 10
* 우리가 10씩 묶어 세기 때문에 생긴 규칙입니다. 60씩 묶던 바빌로니아에서는 {1|3} 도 딱 떨어졌습니다. // The rule exists because we count in tens. For the Babylonians, counting in sixties, {1|3} ended neatly.
# 순환마디 앞에 다른 숫자가 있을 때 // When other digits come before the repeating part
> x = 0.2777… :: 7이 되풀이되고 2는 아니다 // 7 repeats, 2 does not
> 10x = 2.777…,  100x = 27.777… :: 꼬리가 똑같은 두 수를 만든다 // Make two numbers with the same tail
> 100x - 10x = 27 - 2 :: 꼬리가 사라진다 // The tails cancel
> x = {27 - 2|90} = {25|90} = {5|18} :: 그래서 분모가 90, 분자는 전체 − 앞부분 // Hence 90 below and whole − front above
* 순환하는 자리마다 9, 순환하지 않는 자리마다 0을 쓰는 요령은 바로 이 뺄셈에서 나옵니다. // The rule of a 9 for each repeating digit and a 0 for each other digit is just this subtraction.`;
  W.g2u2 = `
# a^m × a^n = a^(m + n) // a^m × a^n = a^(m + n)
@ con:0
> a^2 × a^3 = (a × a) × (a × a × a) :: 거듭제곱의 뜻 그대로 // Just what a power means
> = a^5 :: a가 2 + 3개 // 2 + 3 copies of a
> (a^2)^3 = a^2 × a^2 × a^2 = a^6 :: 2개씩 3묶음이라 곱하기 // 3 groups of 2, so multiply
> (ab)^3 = ab × ab × ab = a^3 b^3 :: a끼리, b끼리 모은다 // Gather the a’s and the b’s
* 지수를 작은 숫자로 올려 쓰는 법은 데카르트(1637)가 자리 잡게 했습니다. 아르키메데스는 "모래알을 세는 사람"에서 이미 이 법칙으로 우주의 모래알 수를 어림했습니다. // Raised exponents settled in with Descartes (1637). Archimedes already used this law in The Sand Reckoner to estimate the grains of sand that fill the universe.
# a^m ÷ a^n = a^(m − n) // a^m ÷ a^n = a^(m − n)
> {a^5|a^2} = {a × a × a × a × a|a × a} :: 풀어 쓴다 // Write it out
> = a^3 :: 위아래에서 2개씩 지운다 // Cancel two above and below
> {a^2|a^5} = {1|a^3} :: 아래가 더 많으면 아래에 남는다 // If there are more below, they stay below
* 이 규칙을 끝까지 밀면 a^0 = 1 과 음수 지수가 나옵니다. 고등학교에서 만나요. // Push this rule further and you get a^0 = 1 and negative powers, which you will meet in high school.`;
  W.g2u3 = `
# 양쪽에 같은 수를 더해도 그대로 // Adding the same number keeps the sign
> a < b → b - a > 0 :: b가 더 크다는 뜻 // This is what “b is bigger” means
> (b + c) - (a + c) = b - a > 0 :: c는 서로 지워진다 // c cancels
> a + c < b + c :: 두 점이 똑같이 옮겨 갔을 뿐, 순서는 그대로 // Both points slid the same way, so the order stays
> c > 0 → bc - ac = c(b - a) > 0 :: 양수를 곱해도 그대로 // A positive multiplier keeps it too
* 크고 작음을 "빼서 0보다 큰가"로 따지는 방법은 고등학교의 부등식 증명에서도 그대로 쓰입니다. // Checking size by asking whether the difference is above 0 is the standard way to prove inequalities in high school.
# 음수를 곱하면 부등호가 뒤집힌다 // Multiplying by a negative flips the sign
@ con:0
> a < b :: 수직선에서 a가 왼쪽 // a lies to the left
> a - b < 0 :: 양쪽에서 b를 뺀다 // Subtract b from both sides
> -b < -a :: 다시 양쪽에서 a를 뺀다 // Now subtract a from both sides
> -a > -b :: 거꾸로 읽으면 뒤집힌 부등호. 0을 거울로 좌우가 바뀐 것 // Read it backwards: flipped, like a mirror at 0
* 부등호 <, > 는 영국의 해리엇이 쓴 책(1631)에 처음 나왔습니다. ≤, ≥ 꼴은 약 100년 뒤 프랑스의 부게르가 썼습니다. // The signs < and > first appeared in Harriot’s book (1631). The signs for “or equal” came about a century later with Bouguer in France.`;
  W.g2u4 = `
# 두 식을 더해도 되는 까닭 // Why we may add two equations
@ con:1
> x + y = 7,  x - y = 3 :: 두 저울이 모두 평평하다 // Two level scales
> (x + y) + (x - y) = 7 + 3 :: 같은 것에 같은 것을 더하면 여전히 같다 // Equals added to equals stay equal
> 2x = 10 → x = 5 :: y가 사라진다 // y vanishes
> y = 7 - 5 = 2 :: 되돌려 넣는다 // Put it back
* 2000년쯤 전 중국 "구장산술" 8장 "방정"이 막대를 표처럼 늘어놓고 이 방법을 썼습니다. "방정식"이라는 말이 여기서 왔고, 서양에서는 가우스 소거법이라고 부릅니다. // Chapter 8 of China’s Nine Chapters, about 2000 years old, did this with rods laid out in a table. The West calls it Gaussian elimination.
# 해가 없거나 끝없이 많은 경우 // No solution, or endlessly many
> x + y = 2 → 2x + 2y = 4 :: 양쪽을 2배 // Double both sides
> 2x + 2y = 4 와 같은 식 → 해가 무수히 많다 || the same equation → endless solutions :: 두 직선이 겹친다 // The lines coincide
> 2x + 2y = 5 → 4 = 5 ? :: 있을 수 없으니 해가 없다. 두 직선은 평행 // Impossible: no solution, parallel lines
* 식과 직선을 이어 보는 눈은 데카르트와 페르마의 좌표에서 시작됐습니다. // Seeing equations as lines began with the coordinates of Descartes and Fermat.`;
  W.g2u5 = `
# 기울기 {y₂ − y₁|x₂ − x₁} // Slope {y₂ − y₁|x₂ − x₁}
@ slope
> y₁ = ax₁ + b,  y₂ = ax₂ + b :: 두 점이 모두 직선 위 // Both points lie on the line
> y₂ - y₁ = a(x₂ - x₁) :: 빼면 b가 사라진다 // Subtract and b disappears
> a = {y₂ - y₁|x₂ - x₁} :: 어느 두 점을 골라도 a로 같다 // Any two points give the same a
* 어느 두 점으로 구해도 같은 것은 직각삼각형들이 서로 닮았기 때문입니다. 식을 그래프로 그리는 일은 17세기 데카르트와 페르마에게서 시작됐습니다. // Any two points agree because the right triangles are similar. Graphing equations began with Descartes and Fermat in the 17th century.
# 직선의 식 y = ax + b // The line y = ax + b
@ con:0
> x = 0 → y = b :: 그래서 b는 y절편 // So b is the y-intercept
> x 가 1 늘면 y 는 a 늘어남 || x up by 1 → y up by a :: a(x + 1) + b 에서 ax + b 를 빼면 a // a(x + 1) + b minus ax + b is a
> y = ax → y = ax + b :: 정비례 직선을 위로 b만큼 밀어 올린 것 // The line y = ax lifted by b
* "함수"라는 말은 1690년대 라이프니츠와 베르누이가 쓰기 시작했고, f(x)는 오일러가 1734년에 썼습니다. // The word function came from Leibniz and Bernoulli in the 1690s; f(x) is from Euler, 1734.
# 기울기가 같으면 평행 // Equal slopes are parallel
> ax + b = ax + c :: 만난다고 해 보자 // Suppose they meet
> b = c :: 그런데 y절편이 다르니 있을 수 없다 // But the intercepts differ: impossible
> 만나지 않음 → 평행 || never meet → parallel :: 완성 // Done
* 거짓이라고 해 보고 모순을 찾는 이런 증명을 귀류법이라 합니다. 그리스 수학자들이 즐겨 썼습니다. // Assuming the opposite and finding a contradiction is a favourite Greek method: proof by contradiction.`;
  W.g2u6 = `
# 이등변삼각형의 두 밑각은 같다 // Base angles of an isosceles triangle
@ iso
> AB = AC :: 주어진 것 // Given
> ∠BAD = ∠CAD :: 꼭지각을 반으로 나누는 AD를 긋는다 // Draw AD, halving the top angle
> △ABD ≡ △ACD :: AD는 함께 쓰는 변 (SAS) // AD is shared (SAS)
> ∠B = ∠C,  BD = CD,  AD ⊥ BC :: 겹치니까 모두 같다 // They overlap, so all these match
* "원론" 1권 명제 5입니다. 중세 학생들이 여기서 막히곤 해서 "당나귀의 다리"라고 불렸습니다. // Proposition 5 of Book I. Medieval students often got stuck there, so it was called the Bridge of Asses.
# 외심: ∠BOC = 2∠A // Circumcentre: ∠BOC = 2∠A
@ circum
> OA = OB = OC :: 수직이등분선 위의 점은 양 끝에서 거리가 같다 // Points on a perpendicular bisector are equally far from both ends
> △OAB, △OCA :: 둘 다 이등변삼각형이라 밑각이 같다 // Both isosceles, so base angles match
> ∠BOC = (● + ●) + (▲ + ▲) :: AO를 늘이면 두 외각이 생긴다 // Extend AO: two exterior angles
> ∠BOC = 2(● + ▲) = 2∠A :: ● + ▲ 가 ∠A // ● + ▲ is ∠A
* 삼각형에 원을 두르는 방법은 "원론" 4권에 나옵니다. 고고학자는 깨진 접시 조각의 외심을 찾아 원래 크기를 알아냅니다. // Drawing a circle around a triangle is in Book IV. Archaeologists use it to find the size of a broken plate.
# 내심: ∠BIC = 90° + {1|2}∠A // Incentre: ∠BIC = 90° + {1|2}∠A
> 2● + 2▲ + ∠A = 180° :: ●, ▲ 는 ∠B, ∠C의 절반 // ● and ▲ are half of ∠B and ∠C
> ● + ▲ = 90° - {1|2}∠A :: 반으로 나눈다 // Halve it
> ∠BIC = 180° - (● + ▲) :: 삼각형 IBC // Triangle IBC
> ∠BIC = 90° + {1|2}∠A :: 넣어서 정리 // Substitute
* 각의 이등분선 위의 점이 두 변에서 같은 거리에 있다는 사실에서 나옵니다. "원론" 4권 명제 4입니다. // It follows from the angle bisector being equally far from both sides: Book IV, Proposition 4.
# 넓이 = {1|2}r(a + b + c) // Area = {1|2}r(a + b + c)
@ incircle
> △IBC + △ICA + △IAB :: 내심 I에서 세 조각으로 나눈다 // Split into three pieces from I
> {1|2}ar + {1|2}br + {1|2}cr :: 높이는 모두 내접원의 반지름 r // Every height is the inradius r
> S = {1|2}r(a + b + c) :: {1|2}r 로 묶는다 // Factor out {1|2}r
* 헤론이 1세기에 세 변만으로 넓이를 구하는 공식을 증명할 때도 이 식을 썼습니다. // Heron used this step in the 1st century when proving his formula for area from three sides.
# 평행사변형의 대변은 같다 // Opposite sides of a parallelogram
@ para
> AC 를 긋는다 || Draw AC :: 대각선 하나로 삼각형 2개 // One diagonal, two triangles
> ∠BAC = ∠DCA,  ∠BCA = ∠DAC :: 평행하니 엇각이 같다 // Parallel sides give equal alternate angles
> △ABC ≡ △CDA :: AC는 함께 쓰는 변 (ASA) // AC is shared (ASA)
> AB = CD,  BC = DA,  ∠B = ∠D :: 대응하는 변과 각 // Matching parts
* "원론" 1권 명제 34입니다. // Proposition 34 of Book I.`;
  W.g2u7 = `
# 넓이의 비 m² : n² // Ratio of areas m² : n²
@ con:1
> 가로 m배, 세로 m배 || width × m, height × m :: 닮음은 모든 길이를 같은 배로 // Similar means every length scales alike
> 넓이 = m × m = m^2 배 || area × m × m = m^2 :: 두 방향으로 커진다 // It grows in two directions
> 부피 = m × m × m = m^3 배 || volume × m^3 :: 세 방향으로 커진다 // Three directions
* 갈릴레이는 1638년에 이 사실로 거인이 있을 수 없는 까닭을 설명했습니다. 키가 2배면 무게는 8배인데 뼈의 굵기는 4배뿐이기 때문입니다. // In 1638 Galileo used this to explain why giants cannot exist: twice the height means 8 times the weight on bones only 4 times as thick.
# DE ∥ BC 이면 AD : AB = DE : BC // If DE ∥ BC then AD : AB = DE : BC
@ con:2
> ∠ADE = ∠B,  ∠AED = ∠C :: 평행하니 동위각이 같다 // Corresponding angles
> △ADE ∽ △ABC :: 두 각이 같다 (AA) // Two equal angles (AA)
> AD : AB = AE : AC = DE : BC :: 닮으면 변의 비가 모두 같다 // Similar triangles share one ratio
> DE = {1|2}BC :: D, E가 중점이면 비가 1 : 2 // At midpoints the ratio is 1 : 2
* 탈레스의 정리라고도 합니다. 탈레스는 막대의 그림자로 피라미드의 높이를 쟀다고 전해집니다. // Often named after Thales, who is said to have measured a pyramid from its shadow.
# 무게중심은 2 : 1 // The centroid divides 2 : 1
@ centroid
> MN ∥ BC,  MN = {1|2}BC :: M, N은 AB, AC의 중점 // M and N are midpoints of AB and AC
> △GMN ∽ △GCB :: 엇각이 같다 // Alternate angles are equal
> GN : GB = MN : CB = 1 : 2 :: 닮음비 // Ratio of similarity
> BG : GN = 2 : 1 :: 완성 // Done
* 아르키메데스가 "평면의 평형"에서 삼각형의 무게중심이 중선 위에 있음을 증명했습니다. 두꺼운 종이를 그 점에 받치면 정말 균형이 잡힙니다. // Archimedes proved the balance point lies on the medians in On the Equilibrium of Planes. Card really does balance there.
# 직각삼각형 속의 닮음 AH² = BH × CH // Altitude rule AH² = BH × CH
@ key:2
> ∠BAH = ∠C :: 둘 다 90° − ∠B // Both are 90° − ∠B
> △ABH ∽ △CAH :: 두 각이 같다 (AA) // Two equal angles
> BH : AH = AH : CH :: 변의 비 // Ratio of sides
> AH^2 = BH × CH :: 안끼리, 바깥끼리 곱한다. AB² = BH × BC 도 같은 방법 // Cross-multiply. AB² = BH × BC works the same way
* "원론" 6권 명제 8에서 나오며, 피타고라스 정리의 또 다른 증명이 됩니다. // From Proposition 8 of Book VI; it gives another proof of Pythagoras’ theorem.`;
  W.g2u8 = `
# 피타고라스 정리 a² + b² = c² // Pythagoras’ theorem a² + b² = c²
@ pyth
> (a + b)^2 :: 한 변이 a + b 인 큰 정사각형 // A big square with side a + b
> = c^2 + 4 × {1|2}ab :: 기울어진 정사각형 c² 과 직각삼각형 4개 // A tilted square c² and four right triangles
> a^2 + 2ab + b^2 = c^2 + 2ab :: 양쪽을 풀어 쓴다 // Expand both sides
> a^2 + b^2 = c^2 :: 2ab 를 뺀다 // Take away 2ab
* 바빌로니아 사람들은 피타고라스보다 1000년도 더 앞서 이 관계를 알았습니다(점토판 플림프턴 322). 중국의 "주비산경"에도 비슷한 그림이 있고, 지금은 증명이 300가지가 넘습니다. // Babylonians knew it over 1000 years before Pythagoras (tablet Plimpton 322). China’s Zhoubi has a similar picture, and there are now over 300 proofs.
# 직각·예각·둔각 판별 // Right, acute or obtuse
@ con:1
> a, b 를 직각으로 세우면 c^2 = a^2 + b^2 || a and b at 90°: c^2 = a^2 + b^2 :: 기준이 되는 삼각형 // The reference triangle
> 각을 오므리면 c가 짧아진다 || Close the angle: c shrinks :: c² < a² + b² → 예각 // c² < a² + b² → acute
> 각을 벌리면 c가 길어진다 || Open the angle: c grows :: c² > a² + b² → 둔각 // c² > a² + b² → obtuse
* 정리를 거꾸로 써도 된다는 증명은 "원론" 1권의 마지막 명제 48입니다. 나중에 코사인법칙으로 하나가 됩니다. // The converse is Proposition 48, the last of Book I. Later the law of cosines unites all three cases.
# 빗변에 내린 수선 ab = ch // Height on the hypotenuse ab = ch
> S = {1|2}ab :: a를 밑변으로 본 넓이 // Area with base a
> S = {1|2}ch :: c를 밑변으로 본 같은 넓이 // The same area with base c
> ab = ch :: 2를 곱해 견준다 // Compare
* 같은 것을 두 방법으로 재서 식을 만드는 것은 기하에서 아주 자주 쓰는 비결입니다. // Measuring one thing in two ways is a favourite trick in geometry.`;
  W.g2u9 = `
# 곱의 법칙 m × n // Multiplication principle m × n
@ con:0
> 첫째를 고르는 방법 m가지 || m ways to choose first :: 가지가 m개 뻗는다 // m branches
> 가지마다 n가지 || n ways on each branch :: 다시 n개씩 뻗는다 // Each splits into n
> n + n + … + n = m × n :: 같은 수를 m번 더하면 곱셈 // Adding n, m times, is multiplying
* 인도의 핑갈라는 기원전에 이미 시의 긴 음절과 짧은 음절을 배열하는 방법을 세었습니다. // In ancient India Pingala counted the patterns of long and short syllables in verse.
# 대표 2명 뽑기 {n(n − 1)|2} // Choosing two {n(n − 1)|2}
> n(n - 1) :: 회장과 부회장처럼 순서가 있으면 // With roles, such as president and vice-president
> (A, B) = (B, A) :: 자격이 같으면 두 번씩 세었다 // With equal roles each pair was counted twice
> {n(n - 1)|2} :: 2로 나눈다 // Halve it
* n명이 서로 한 번씩 악수하는 횟수와 똑같습니다. // It is also the number of handshakes among n people.
# 일어나지 않을 확률 1 − p // Chance of not happening 1 − p
@ con:1
> p = {a|n} :: n가지 중 a가지 // a cases out of n
> {n - a|n} :: 나머지 n − a 가지 // The other n − a cases
> = 1 - {a|n} = 1 - p :: 나누어 쓴다 // Split the fraction
* 확률은 1654년 파스칼과 페르마가 중단된 내기의 돈을 어떻게 나눌지 편지로 주고받으며 시작됐습니다. // Probability began in 1654 when Pascal and Fermat wrote letters about how to share the stakes of an unfinished game.
# 합의 법칙 m + n // Addition principle m + n
> A 또는 B: 겹치지 않는 두 경우 || A or B: two cases that never overlap :: 버스 3대나 지하철 4대 중 하나를 탄다 // Take one of 3 buses or one of 4 trains
> 하나를 고르는 방법 = 3 + 4 = 7 || ways to choose one = 3 + 4 = 7 :: 이어 붙여서 센다 // Count on
> 겹치면 겹친 만큼 뺀다 || If they overlap, subtract the overlap :: 두 번 세었으니까 // They were counted twice
* "또는"은 더하기, "그리고"는 곱하기. 17세기 라이프니츠는 이런 세는 법으로 스무 살에 "조합의 기술"이라는 글을 썼습니다. // “Or” adds and “and” multiplies. Leibniz wrote On the Art of Combinations about such counting when he was about twenty.`;

  W.g3u1 = `
# √(a) × √(b) = √(ab) // √(a) × √(b) = √(ab)
@ con:2
> √(a) × √(b) × √(a) × √(b) = a × b :: 두 번 곱해 본다 // Multiply it by itself
> √(a) × √(b) > 0 :: 양수끼리의 곱 // A product of positives
> √(a) × √(b) = √(ab) :: 제곱해서 ab가 되는 양수는 하나뿐 // Only one positive number squares to ab
> √(a^2 b) = √(a^2) × √(b) = a√(b) :: 그래서 제곱인 수는 밖으로 나온다 // So squares can step outside
* 근호 √ 는 1525년 독일의 루돌프가 처음 썼고, 위의 가로줄은 데카르트가 붙였습니다. // The sign √ was first used by Rudolff in Germany in 1525; Descartes added the bar on top.
# √2 는 분수가 아니다 // √2 is not a fraction
@ con:1
> √(2) = {m|n} :: 약분을 다 끝낸 분수라고 해 보자 // Suppose it is a fraction in lowest terms
> m^2 = 2n^2 :: 제곱해서 정리. m²이 짝수면 m도 짝수 // Square it. m² is even, so m is even
> (2k)^2 = 2n^2 → n^2 = 2k^2 :: m = 2k 로 놓으면 n도 짝수 // Put m = 2k: then n is even too
> 둘 다 짝수 → 모순 || both even → contradiction :: 약분이 끝났다는 말과 어긋난다 // It was in lowest terms
* 피타고라스 학파가 발견하고 크게 놀랐습니다. 모든 것이 수의 비라고 믿었기 때문입니다. 비밀을 흘린 히파소스가 바다에 빠져 죽었다는 전설도 있습니다. // It shocked the Pythagoreans, who believed everything was a ratio of whole numbers. Legend says Hippasus drowned for revealing it.
# 분모의 유리화 // Rationalizing a denominator
> {6|√(3)} :: 분모에 끝없는 소수 // An endless decimal below
> = {6 × √(3)|√(3) × √(3)} :: 위아래에 √3 을 곱해도 값은 같다 // Multiply top and bottom by √3
> = {6√(3)|3} = 2√(3) :: 분모가 자연수가 되었다 // The denominator is whole
* 계산기가 없던 때에는 1.732…로 나누는 것보다 1.732…를 곱하는 편이 훨씬 쉬웠습니다. // Before calculators, multiplying by 1.732… was far easier than dividing by it.
# √(a²) = ∣a∣ // √(a²) = ∣a∣
> √(9) = 3 :: √ 는 제곱해서 9가 되는 두 수 3, −3 중 양수만 가리킨다 // The sign √ names only the positive one of 3 and −3
> √((-3)^2) = √(9) = 3 :: 들어간 수는 −3 인데 나온 수는 3 // −3 went in, 3 came out
> √(a^2) = a (a ≥ 0),  -a (a < 0) :: 음수면 부호를 바꿔 양수로 // A negative a changes sign
> √(a^2) = ∣a∣ :: 두 경우를 한 번에 // Both cases in one
* √ 하나에 답이 둘이면 계산이 헷갈리므로 양수로 약속한 것입니다. 음수 쪽은 −√9 라고 따로 씁니다. // One sign with two answers would be confusing, so √ is agreed to be positive; the other is written −√9.`;
  W.g3u2 = `
# (a + b)² = a² + 2ab + b² // (a + b)² = a² + 2ab + b²
@ square
> (a + b)(a + b) :: 한 변이 a + b 인 정사각형 // A square of side a + b
> = a × a + a × b + b × a + b × b :: 분배법칙을 두 번 // Distribute twice
> = a^2 + 2ab + b^2 :: ab 직사각형이 2개 // Two ab rectangles
> (a - b)^2 = a^2 - 2ab + b^2 :: b 자리에 −b 를 넣는다 // Put −b for b
* "원론" 2권 명제 4가 이 그림입니다. 바빌로니아 점토판에서도 이 관계로 문제를 풉니다. // This is Proposition 4 of Book II of the Elements. Babylonian tablets use it too.
# (a + b)(a − b) = a² − b² // (a + b)(a − b) = a² − b²
@ diffsq
> a^2 - b^2 :: 큰 정사각형에서 작은 정사각형을 오려 낸다 // Cut a small square from a big one
> 남은 두 조각을 이어 붙인다 || Join the two pieces left :: 가로 a + b, 세로 a − b 인 직사각형 // A rectangle a + b by a − b
> (a + b)(a - b) = a^2 - ab + ab - b^2 :: 식으로도 가운데가 사라진다 // In algebra the middle terms cancel
* 옛 바빌로니아 사람들은 곱셈을 제곱표로 바꿔 계산했습니다. 이 공식 덕분에 99 × 101 = 100² − 1 처럼 쉽게 됩니다. // Babylonians turned multiplication into tables of squares. This makes 99 × 101 = 100² − 1 easy.
# 합이 p, 곱이 q // Sum p, product q
@ con:0
> (x + a)(x + b) :: 가로 x + a, 세로 x + b // Width x + a, height x + b
> = x^2 + (a + b)x + ab :: 네 조각을 더한다 // Add the four pieces
> x^2 + px + q → a + b = p,  ab = q :: 거꾸로 읽으면 인수분해 // Read backwards: factoring
* 합과 곱을 알고 두 수를 찾는 문제는 기원전 1800년쯤 바빌로니아 점토판에 이미 있습니다. // Finding two numbers from their sum and product appears on Babylonian tablets from about 1800 BC.`;
  W.g3u3 = `
# 근의 공식 // The quadratic formula
@ complete
> ax^2 + bx + c = 0 → x^2 + {b|a}x = -{c|a} :: a로 나누고 상수를 옮긴다 // Divide by a and move the constant
> x^2 + {b|a}x + {b^2|4a^2} = {b^2|4a^2} - {c|a} :: x의 계수의 절반을 제곱해 더한다 (빈 귀퉁이 채우기) // Add the square of half the coefficient: fill the corner
> (x + {b|2a})^2 = {b^2 - 4ac|4a^2} :: 왼쪽이 정사각형이 된다 // The left side is now a square
> x + {b|2a} = {±√(b^2 - 4ac)|2a} :: 제곱근을 구한다 // Take square roots
> x = {-b ± √(b^2 - 4ac)|2a} :: 옮기면 끝 // Move it over: done
* 바빌로니아 사람들이 4000년 전에 말로 풀었고, 알콰리즈미가 820년쯤 정사각형의 귀퉁이를 채우는 그림으로 설명했습니다. 지금 같은 식은 17세기에 자리 잡았습니다. // Babylonians solved these in words 4000 years ago, and al-Khwarizmi (about 820) explained it by filling the corner of a square. The modern form settled in the 17th century.
# 근의 개수와 b² − 4ac // Number of roots and b² − 4ac
@ con:1
> x = {-b ± √(b^2 - 4ac)|2a} :: ± 뒤의 값만 본다 // Look only after the ±
> b^2 - 4ac > 0 → 근 2개 || b^2 - 4ac > 0 → 2 roots :: 더한 것과 뺀 것이 다르다 // Plus and minus differ
> b^2 - 4ac = 0 → 근 1개 (중근) || b^2 - 4ac = 0 → 1 root :: ±0 이라 하나로 겹친다 // ±0 is a single root
> b^2 - 4ac < 0 → 근 없음 || b^2 - 4ac < 0 → no real root :: 음수의 제곱근은 실수가 아니다 // No real square root
* 이 값을 판별식(discriminant)이라 부른 사람은 1851년 영국의 실베스터입니다. // The name discriminant was given by Sylvester of England in 1851.
# AB = 0 이면 A = 0 또는 B = 0 // If AB = 0 then A = 0 or B = 0
> A ≠ 0 이라고 하자 || Suppose A ≠ 0 :: A가 0이면 이미 끝 // If A = 0 we are done
> {AB|A} = {0|A} :: 양쪽을 A로 나눈다 // Divide by A
> B = 0 :: 둘 중 하나는 꼭 0 // One of them must be 0
* 식을 한쪽으로 모아 "= 0"으로 놓고 인수분해하는 방법은 17세기 초 영국의 해리엇이 즐겨 썼습니다. // Setting an equation to 0 and factoring was championed by Harriot in England in the early 1600s.
# b가 짝수일 때: b = 2b′ // When b is even: b = 2b′
> x = {-2b′ ± √(4b′^2 - 4ac)|2a} :: 근의 공식에 b = 2b′ 를 넣는다 // Put b = 2b′ in the formula
> √(4b′^2 - 4ac) = 2√(b′^2 - ac) :: 4를 밖으로 꺼낸다 // Take out the 4
> x = {-b′ ± √(b′^2 - ac)|a} :: 위아래를 2로 나눈다 // Divide top and bottom by 2
* 새 공식이 아니라 약분을 미리 해 둔 것입니다. 손으로 계산하던 때에 수를 작게 하려고 즐겨 썼습니다. // Not a new formula, only the cancelling done in advance to keep the numbers small by hand.`;
  W.g3u4 = `
# 꼭짓점 (p, q) // The vertex (p, q)
@ con:0
> y = ax^2 :: 꼭짓점이 (0, 0) // Vertex at (0, 0)
> (x - p)^2 ≥ 0 :: x = p 일 때 가장 작은 0 // Smallest, 0, at x = p
> x = p → y = q :: 거기가 꼭짓점 // That is the vertex
> y - q = a(x - p)^2 :: 오른쪽으로 p, 위로 q 옮기면 x 대신 x − p, y 대신 y − q // Shift right p and up q: x becomes x − p, y becomes y − q
* 포물선은 기원전 4세기 메나이크모스가 원뿔을 잘라 발견했고, 갈릴레이가 17세기에 던진 공의 길이 포물선임을 밝혔습니다. // Menaechmus found the parabola by slicing a cone in the 4th century BC; Galileo showed in the 1600s that thrown balls follow it.
# 축 x = −{b|2a} // Axis x = −{b|2a}
@ con:1
> y = a(x^2 + {b|a}x) + c :: a로 묶는다 // Factor out a
> = a(x + {b|2a})^2 - {b^2|4a} + c :: 절반의 제곱을 더하고 뺀다 // Add and subtract the square of half
> x = -{b|2a} :: 괄호가 0이 되는 곳이 축 // The axis is where the bracket is 0
> x = 0 → y = c :: 그래서 y절편은 c // So the y-intercept is c
* 두 근의 한가운데이기도 합니다. 근의 공식에서 ± 부분을 지우면 바로 −b/2a 입니다. // It is also midway between the roots: drop the ± part of the quadratic formula.`;
  W.g3u5 = `
# 삼각비는 왜 각만으로 정해질까 // Why ratios depend only on the angle
@ con:0
> ∠A 가 같은 직각삼각형들 || right triangles with the same ∠A :: 두 각이 같으니 모두 닮음 (AA) // Two equal angles: all similar
> {높이|빗변} = {높이′|빗변′} || {opp|hyp} = {opp′|hyp′} :: 닮으면 변의 비가 같다 // Similar triangles share ratios
> sin A = {높이|빗변} || sin A = {opp|hyp} :: 그래서 각마다 값이 하나로 정해진다 // So each angle has one value
* 기원전 2세기 히파르코스가 별을 재려고 현의 표를 만들었습니다. sine은 산스크리트어 "활시위"가 아랍어와 라틴어로 옮겨지다 "옷 주름(sinus)"으로 잘못 번역된 말입니다. // Hipparchus made tables of chords for astronomy in the 2nd century BC. Sine began as the Sanskrit for bowstring and was mistranslated through Arabic into the Latin sinus, a fold.
# 특수각의 값 // Values for 30°, 45°, 60°
@ special
> 1^2 + 1^2 = (√(2))^2 :: 정사각형을 대각선으로 자르면 1, 1, √2 // Half a square: 1, 1, √2
> sin 45° = {1|√(2)} = {√(2)|2} :: 유리화한다 // Rationalize
> 2^2 - 1^2 = 3 :: 한 변이 2인 정삼각형을 반으로 자르면 높이가 √3 // Half an equilateral triangle of side 2 has height √3
> sin 30° = {1|2},  sin 60° = {√(3)|2} :: 1, √3, 2 에서 읽는다 // Read from 1, √3, 2
* 프톨레마이오스가 2세기 "알마게스트"에서 이런 도형들로부터 시작해 0.5도 간격의 표를 만들었습니다. // Ptolemy’s Almagest (2nd century) started from such figures to build a table in half-degree steps.
# 넓이 {1|2}ab sin C // Area {1|2}ab sin C
@ con:2
> S = {1|2} × a × h :: 밑변 a, 높이 h // Base a, height h
> sin C = {h|b} → h = b sin C :: 왼쪽 직각삼각형에서 // From the right triangle
> S = {1|2}ab sin C :: h 자리에 넣는다 // Replace h
* 높이를 직접 잴 수 없는 땅의 넓이를 각도기 하나로 구할 수 있어 측량에 쓰입니다. // Surveyors use it when the height of a plot cannot be measured directly.
# 0°와 90°의 값 // Values at 0° and 90°
@ quarter
> sin A = 높이,  cos A = 밑변 || sin A = height,  cos A = base :: 빗변을 1로 맞춘다 // Make the hypotenuse 1
> A → 0° : 높이 → 0,  밑변 → 1 || A → 0° : height → 0,  base → 1 :: 삼각형이 납작해진다 // The triangle goes flat
> A → 90° : 높이 → 1,  밑변 → 0 || A → 90° : height → 1,  base → 0 :: 삼각형이 홀쭉해진다 // The triangle goes thin
> tan A = {높이|밑변} → tan 90° 는 없다 || tan A = {height|base} → no tan 90° :: 0으로 나눌 수 없다 // You cannot divide by 0
* 삼각형으로는 0°와 90°를 만들 수 없어 원을 씁니다. 이 생각이 고등학교의 "각이 큰 삼각함수"로 이어집니다. // No triangle has 0° or two 90° angles, so we use a circle: the road to the trig functions of high school.`;
  W.g3u6 = `
# 현에 내린 수선은 현을 이등분 // A perpendicular from O halves the chord
@ con:0
> OA = OB = r :: 둘 다 반지름 // Both are radii
> ∠OHA = ∠OHB = 90°,  OH = OH :: 함께 쓰는 변 // A shared side
> △OAH ≡ △OBH :: 직각삼각형, 빗변과 한 변 (RHS) // Right triangles, hypotenuse and a side (RHS)
> AH = BH,  AH^2 + OH^2 = r^2 :: 직각삼각형이라 피타고라스 정리도 쓴다 // A right triangle, so Pythagoras applies too
* "원론" 3권 명제 3입니다. 바퀴 조각에서 바퀴의 중심을 찾을 때 쓸 수 있습니다. // Proposition 3 of Book III. It finds the centre of a wheel from a broken piece.
# 두 접선의 길이는 같다 // Two tangents are equal
> ∠OAP = ∠OBP = 90° :: 접선은 반지름에 수직 // A tangent is perpendicular to the radius
> OA = OB,  OP = OP :: 반지름, 함께 쓰는 변 // Radii and a shared side
> △OAP ≡ △OBP → PA = PB :: RHS 합동 // RHS congruence
> ∠APB + ∠AOB = 180° :: 사각형의 각 360° 에서 직각 2개를 뺀다 // 360° minus two right angles
* 접선이 반지름에 수직인 까닭: 접점 말고 다른 점은 모두 원 밖이라 중심에서 더 멉니다. 가장 짧은 거리가 수선이지요. // Why perpendicular? Every other point of the tangent is outside the circle, so farther from O; the shortest path is the perpendicular.
# 원주각은 중심각의 절반 // Inscribed angle is half the central angle
@ inscribed
> OP = OA → ∠OPA = ∠OAP = ● :: 반지름끼리 이등변삼각형 // Radii make an isosceles triangle
> ∠AOQ = 2● :: 외각은 두 내각의 합 // Exterior angle = two interior angles
> ∠BOQ = 2▲ :: 오른쪽도 똑같이 // The same on the right
> ∠AOB = 2(● + ▲) = 2∠APB :: 더한다 // Add them
> 180° ÷ 2 = 90° :: 반원이면 중심각이 180° // For a semicircle the central angle is 180°
* "원론" 3권 명제 20입니다. 반원에 대한 각이 직각이라는 사실은 탈레스가 발견하고 소를 바쳐 기뻐했다는 이야기가 전해집니다. // Proposition 20 of Book III. It is said Thales sacrificed an ox when he found that the angle in a semicircle is right.
# 내접사각형의 대각의 합 180° // Opposite angles add to 180°
@ cyc
> ∠A = {1|2} × (호 BCD) || ∠A = {1|2} × (arc BCD) :: 원주각 // Inscribed angle
> ∠C = {1|2} × (호 BAD) || ∠C = {1|2} × (arc BAD) :: 원주각 // Inscribed angle
> ∠A + ∠C = {1|2} × 360° = 180° :: 두 호를 합치면 한 바퀴 // The two arcs make a full turn
* "원론" 3권 명제 22입니다. 프톨레마이오스는 이런 사각형으로 삼각비 표를 만들었습니다. // Proposition 22 of Book III. Ptolemy built his trig tables on such quadrilaterals.
# 접선과 현이 만드는 각 // Angle between a tangent and a chord
@ tanchord
> 지름 AD 를 긋는다 → ∠DAT = 90° || Draw the diameter AD → ∠DAT = 90° :: 접선은 반지름에 수직 // A tangent is perpendicular to the radius
> ∠BAT = 90° - ∠DAB :: 직각에서 뺀다 // Take it from the right angle
> ∠ABD = 90° → ∠D = 90° - ∠DAB :: 반원에 대한 원주각 // Angle in a semicircle
> ∠BAT = ∠D = ∠C :: 같은 호 AB에 대한 원주각은 같다 // Angles on the same arc AB are equal
* "원론" 3권 명제 32입니다. // Proposition 32 of Book III of the Elements.`;
  W.g3u7 = `
# 편차의 합은 0 // Deviations add to 0
@ con:0
> (a - m) + (b - m) + (c - m) :: 변량에서 평균을 뺀 것들 // Each value minus the mean
> = (a + b + c) - 3m :: 모아서 정리 // Regroup
> = 3m - 3m = 0 :: 합은 평균 × 개수 // The total is mean × count
* 그래서 편차를 그냥 평균 내면 늘 0입니다. 흩어진 정도를 보려고 제곱을 하는 까닭이 여기 있습니다. // So the plain average of deviations is always 0. That is why we square them.
# 분산 = 제곱의 평균 − 평균의 제곱 // Variance = mean of squares − square of mean
> {(a - m)^2 + (b - m)^2|2} :: 편차 제곱의 평균 (2개일 때) // Mean squared deviation, for two values
> = {a^2 + b^2|2} - 2m × {a + b|2} + m^2 :: 펼쳐서 모은다 // Expand and collect
> = {a^2 + b^2|2} - 2m^2 + m^2 :: {a + b|2} = m
> = {a^2 + b^2|2} - m^2 :: 개수가 많아도 똑같다 // It works for any count
* 표준편차라는 이름은 1893년 칼 피어슨이, 분산은 1918년 피셔가 붙였습니다. // Karl Pearson named the standard deviation in 1893, and Fisher named the variance in 1918.
# 사분위수와 상자그림 // Quartiles and box plots
@ con:1
> Q2 = 중앙값 || Q2 = median :: 줄 세워 반으로 나눈다 // Line up and halve
> Q1, Q3 :: 반을 다시 반으로 // Halve each half
> Q3 - Q1 :: 가운데 절반이 퍼진 폭. 튀는 값에 흔들리지 않는다 // The width of the middle half, unmoved by extreme values
* 상자그림은 미국의 존 튜키가 1970년대에 자료를 한눈에 보려고 만들었습니다. // John Tukey of the USA created the box plot in the 1970s to see data at a glance.
# 왜 제곱했다가 제곱근을 씌울까 // Why square and then take a root?
> 편차의 합 = 0 || sum of deviations = 0 :: 그냥 더하면 늘 0이라 쓸모가 없다 // Plain sums always vanish
> (편차)^2 ≥ 0 || (deviation)^2 ≥ 0 :: 제곱하면 부호가 사라져 쌓인다 // Squares lose the sign and add up
> 분산의 단위 = cm^2 || unit of variance = cm^2 :: 키(cm)를 제곱해 버렸다 // The heights in cm were squared
> 표준편차 = √(분산) || standard deviation = √(variance) :: 다시 cm로 돌아온다 // Back to cm
* 오차를 제곱해 더하는 생각은 르장드르(1805)와 가우스(1809)의 최소제곱법에서 왔습니다. // Adding squared errors comes from the least squares of Legendre (1805) and Gauss (1809).`;
})(typeof window !== 'undefined' ? window : globalThis);
