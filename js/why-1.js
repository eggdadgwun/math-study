/* 공식의 유도 과정과 기원 (중2·중3, 중1은 story-1.js).
   # 제목 / @ 그림 (con:번호 = 그림 개념, key:번호 = 핵심 정리, 그 밖은 why-art.js 의 이름) / > 식 :: 까닭 / * 기원. 모두 "한국어 // English" */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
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
