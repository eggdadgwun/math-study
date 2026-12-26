/* 공식의 유도 과정과 기원 (고1~고3, AP). 형식은 why-1.js 참고 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.h1u1 = `
# 나머지정리: 나머지 = f(a) // Remainder theorem: remainder = f(a)
@ con:0
> f(x) = (x - a)Q(x) + R :: 나눗셈의 검산식. 1차식으로 나누니 R은 수 // Division written as a check; R is a number
> f(a) = (a - a)Q(a) + R :: x에 a를 넣는다 // Put x = a
> f(a) = 0 × Q(a) + R = R :: 몫을 몰라도 사라진다 // The quotient vanishes, whatever it is
> f(a) = 0 → R = 0 :: 나누어떨어지므로 x − a 는 인수 (인수정리) // Divides exactly, so x − a is a factor
* 데카르트가 1637년 "기하학"에서 a가 근이면 x − a 로 나누어떨어진다고 적었습니다. // Descartes stated in 1637 that if a is a root then x − a divides the polynomial.
# (a + b)³ // (a + b)³
> (a + b)(a^2 + 2ab + b^2) :: 하나를 따로 떼어 곱한다 // Multiply by one more a + b
> = a^3 + 2a^2 b + ab^2 + a^2 b + 2ab^2 + b^3 :: a로 한 번, b로 한 번 // Once by a, once by b
> = a^3 + 3a^2 b + 3ab^2 + b^3 :: 동류항을 모은다 // Collect like terms
> a^3 + b^3 = (a + b)^3 - 3ab(a + b) :: 가운데 두 항을 옮긴다 // Move the middle terms
> = (a + b)(a^2 - ab + b^2) :: a + b 로 묶는다 // Factor out a + b
* 정육면체를 여덟 조각으로 자른 모양입니다. 16세기 카르다노가 이 그림으로 삼차방정식의 풀이를 설명했습니다. // It is a cube cut into eight blocks. Cardano used that picture in the 16th century to explain how to solve cubics.
# a² + b² = (a + b)² − 2ab // a² + b² = (a + b)² − 2ab
@ con:1
> (a + b)^2 = a^2 + 2ab + b^2 :: 큰 정사각형은 네 조각 // The big square has four pieces
> a^2 + b^2 = (a + b)^2 - 2ab :: ab 직사각형 2개를 떼어 낸다 // Remove the two ab rectangles
* 합과 곱만 알아도 대칭인 식은 모두 구할 수 있습니다. 비에트와 뉴턴이 이 생각을 키웠습니다. // Any symmetric expression can be found from the sum and product alone, an idea grown by Viète and Newton.
# (a + b + c)² // (a + b + c)²
@ square3
> 한 변이 a + b + c 인 정사각형 || a square of side a + b + c :: 가로세로를 세 도막씩 자른다 // Cut each side into three
> a^2 + b^2 + c^2 :: 대각선 위의 정사각형 3개 // Three squares on the diagonal
> 2ab + 2bc + 2ca :: 나머지 직사각형은 둘씩 짝 // The other pieces come in pairs
> (a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca :: 조각 9개를 모두 더한다 // All nine pieces
* 중학교에서 본 (a + b)² 그림에 한 줄을 더한 것입니다. // It is the (a + b)² picture from middle school with one more strip.`;
  W.h1u2 = `
# i² = −1 // i² = −1
@ turn
> x^2 = -1 :: 실수는 제곱하면 0 이상이라 답이 없다 // No real number has a negative square
> × (-1) = 180° 회전 || × (-1) = turn 180° :: 수직선에서 3은 −3으로 // On the number line 3 goes to −3
> 두 번 해서 180° → 한 번은 90° || Twice makes 180° → once is 90° :: 그 90° 회전을 i라고 하자 // Call that quarter turn i
> i × i = -1 → i, -1, -i, 1, … :: 네 번이면 제자리 // Four times brings you back
* 16세기 이탈리아의 카르다노와 봄벨리가 삼차방정식을 풀다가 만났습니다. 데카르트가 "상상의 수"라고 불렀고, 기호 i는 오일러(1777), 평면에 그리는 법은 베셀(1799)과 아르강, 가우스가 만들었습니다. // Cardano and Bombelli met it in 16th-century Italy while solving cubics. Descartes called it imaginary, Euler wrote i in 1777, and Wessel (1799), Argand and Gauss drew it on a plane.
# 근과 계수의 관계 // Sum and product of roots
@ con:1
> ax^2 + bx + c = a(x - α)(x - β) :: 두 근이 α, β 이므로 // Because the roots are α and β
> = ax^2 - a(α + β)x + aαβ :: 펼친다 // Expand
> b = -a(α + β) → α + β = -{b|a} :: x의 계수를 견준다 // Compare the x terms
> c = aαβ → αβ = {c|a} :: 상수항을 견준다 // Compare the constants
* 프랑스의 비에트가 1500년대 말에 발견해 비에트의 공식이라고도 합니다. 그는 왕을 위해 적의 암호를 풀기도 했습니다. // Found by Viète of France in the late 1500s; hence Vieta’s formulas. He also broke enemy codes for the king.
# 이차부등식의 해 // Solving quadratic inequalities
@ con:2
> (x - a)(x - b) < 0 :: 곱이 음수면 두 식의 부호가 다르다 // A negative product means opposite signs
> x - a > 0,  x - b < 0 → a < x < b :: a < b 이므로 이 경우만 된다 // Only this case works, since a < b
> (x - a)(x - b) > 0 → x < a, x > b :: 부호가 같은 바깥쪽 // Outside, where the signs agree
* 그래프로 보면 x축 아래에 있는 부분과 위에 있는 부분입니다. 식과 그래프를 잇는 것은 데카르트에게서 온 생각입니다. // On the graph these are the parts below and above the x-axis, an idea that goes back to Descartes.
# (a + bi)(a − bi) = a² + b² // (a + bi)(a − bi) = a² + b²
> a^2 - abi + abi - b^2 i^2 :: 펼치면 가운데가 사라진다 // Expand: the middle cancels
> = a^2 - b^2 × (-1) = a^2 + b^2 :: i² = −1
> {1|a + bi} = {a - bi|a^2 + b^2} :: 그래서 분모를 실수로 바꿀 수 있다 // So a denominator can be made real
* "켤레"는 짝을 이룬다는 뜻으로, 19세기 초 코시가 쓰기 시작한 말입니다. // The word conjugate, meaning joined in a pair, was introduced by Cauchy in the early 1800s.`;
  W.h1u3 = `
# nPr = n(n − 1)…(n − r + 1) // nPr = n(n − 1)…(n − r + 1)
@ con:0
> n :: 첫째 자리는 n가지 // n choices for the first place
> n × (n - 1) :: 한 명을 썼으니 하나 줄었다 // One is used, so one fewer
> … × (n - r + 1) :: r번째에는 r − 1명을 이미 썼다 // By the rth place r − 1 are used
> nPr = {n!|(n - r)!} :: 남은 (n − r)! 을 위아래에 곱한 것 // Multiply top and bottom by (n − r)!
> n! = nPn = {n!|0!} → 0! = 1 :: 식이 맞으려면 0! 은 1 // For this to hold, 0! must be 1
* 8세기 아랍의 알칼릴이 사전을 만들며 글자의 배열을 세었고, 기호 n! 은 1808년 프랑스의 크랑프가 썼습니다. // In the 8th century al-Khalil counted letter arrangements for a dictionary; the sign n! is from Kramp of France, 1808.
# nCr = {nPr|r!} // nCr = {nPr|r!}
@ con:1
> nPr = nCr × r! :: 줄 세우기 = r명을 뽑고 줄 세우기 // Arranging = choosing r, then lining them up
> nCr = {nPr|r!} :: r!로 나눈다 // Divide by r!
> nCr = nC(n - r) :: 뽑는 사람을 정하면 남는 사람도 정해진다 // Choosing who goes also chooses who stays
* 12세기 인도의 바스카라가 책 "릴라바티"에 이 공식을 말로 적었습니다. // Bhaskara of India wrote this rule in words in his 12th-century book Lilavati.
# nCr = n−1Cr−1 + n−1Cr // Pascal’s rule
> 특별한 한 명 A를 정한다 || Pick one special person A :: n명 중 아무나 // Anyone of the n
> A를 뽑으면: 나머지에서 r - 1 명 || A is in: choose r - 1 more :: n − 1명 중에서 // From the other n − 1
> A를 빼면: 나머지에서 r 명 || A is out: choose r :: 역시 n − 1명 중에서 // Also from n − 1
> 두 경우를 더한다 || Add the two cases :: 파스칼의 삼각형에서 위의 두 수를 더하는 규칙 // The adding rule of Pascal’s triangle
* 파스칼(1654)보다 먼저 11세기 중국의 가헌과 페르시아의 알카라지도 이 삼각형을 알았습니다. // Long before Pascal (1654), Jia Xian in China and al-Karaji in Persia knew the triangle around the 11th century.`;
  W.h1u4 = `
# 행렬의 곱셈은 왜 행 × 열일까 // Why row × column?
@ con:1
> x′ = ax + by,  y′ = cx + dy :: 행렬은 (x, y)를 (x′, y′)로 옮기는 기계 // A matrix is a machine taking (x, y) to (x′, y′)
> x = pu + qv,  y = ru + sv :: 앞에 기계를 하나 더 붙인다 // Put another machine before it
> x′ = (ap + br)u + (aq + bs)v :: 넣어서 정리하면 계수가 행 × 열 // Substitute: the coefficients are row × column
> ⟦a,b;c,d⟧ ⟦p,q;r,s⟧ = ⟦ap+br,aq+bs;cp+dr,cq+ds⟧ :: 두 기계를 이은 하나의 기계 // One machine that does both
* 영국의 케일리가 1858년에 바로 이 까닭으로 곱셈을 정했습니다. 옷 입는 순서처럼 기계의 순서를 바꾸면 결과가 달라져서 AB와 BA가 다릅니다. // Cayley of England defined it this way in 1858. Like socks and shoes, the order of machines matters, so AB and BA differ.
# 덧셈은 왜 같은 자리끼리일까 // Why add place by place?
@ con:0
> 표 두 장 || two tables :: 1월과 2월의 판매표처럼 // Like sales for January and February
> 같은 가게, 같은 물건끼리 더한다 || add the same shop and item :: 자리마다 뜻이 같다 // Each place has the same meaning
> 2A = A + A :: 그래서 실수배는 모든 칸에 곱한다 // So a multiple scales every entry
* "행렬(matrix)"이라는 이름은 1850년 실베스터가 붙였습니다. 라틴어로 "자궁, 모체"라는 뜻입니다. // Sylvester coined the word matrix in 1850, from the Latin for womb.
# AE = EA = A // AE = EA = A
> x′ = 1x + 0y = x,  y′ = 0x + 1y = y :: E는 아무것도 바꾸지 않는 기계 // E is the machine that changes nothing
> ⟦a,b;c,d⟧ ⟦1,0;0,1⟧ = ⟦a,b;c,d⟧ :: 행 × 열로 확인 // Check row × column
> (AB)C = A(BC) :: 기계 셋을 이을 때 어디를 먼저 묶어도 결과는 같다 // Join three machines; how you group them does not matter
* 수에서 1이 하는 일을 행렬에서 하므로 단위행렬이라고 합니다. // It plays the part that 1 plays for numbers, so it is the identity matrix.`;
  W.h1u5 = `
# 두 점 사이의 거리 // Distance between two points
@ con:0
> x₂ - x₁,  y₂ - y₁ :: 가로와 세로의 길이 // The two legs
> d^2 = (x₂ - x₁)^2 + (y₂ - y₁)^2 :: 피타고라스 정리 // Pythagoras’ theorem
> d = √(d^2) :: 거리는 양수인 제곱근 // Distance is the positive root
* 데카르트와 페르마의 좌표(1637) 덕분에 피타고라스 정리가 거리 공식이 되었습니다. // Coordinates (Descartes and Fermat, 1637) turned Pythagoras’ theorem into a distance formula.
# 내분점 {mx₂ + nx₁|m + n} // Dividing point {mx₂ + nx₁|m + n}
> (x - x₁) : (x₂ - x) = m : n :: 선분을 m : n 으로 나누는 점 x // The point x splits the segment m : n
> n(x - x₁) = m(x₂ - x) :: 안끼리, 바깥끼리 곱한다 // Cross-multiply
> (m + n)x = mx₂ + nx₁ :: x를 모은다 // Collect x
> x = {mx₂ + nx₁|m + n} :: m = n 이면 가운데 {x₁ + x₂|2} // With m = n it is the midpoint {x₁ + x₂|2}
* 시소의 균형과 같습니다. 무거운 쪽(큰 수)에 더 가까워집니다. 아르키메데스의 지레의 원리입니다. // It is the balance point of a seesaw, closer to the heavier weight: Archimedes’ law of the lever.
# 수직이면 m × m′ = −1 // Perpendicular: m × m′ = −1
@ perp
> (1, m) :: 기울기 m인 직선 위의 점 // A point on the line of slope m
> (1, m) → (-m, 1) :: 90° 돌리면 가로와 세로가 바뀌고 하나는 부호가 바뀐다 // A quarter turn swaps the legs and flips one sign
> m′ = {1|-m} = -{1|m} :: 돌린 직선의 기울기 // Slope of the turned line
> m × m′ = -1 :: 완성 // Done
* 피타고라스 정리로도 증명됩니다. 세 점 (0, 0), (1, m), (1, m′)로 만든 삼각형이 직각이 될 조건을 써 보세요. // Pythagoras’ theorem proves it too: ask when (0, 0), (1, m), (1, m′) form a right triangle.
# 원의 방정식 // Equation of a circle
@ con:1
> 중심에서 거리가 r || distance r from the centre :: 원의 뜻 // What a circle means
> √((x - a)^2 + (y - b)^2) = r :: 거리 공식 // The distance formula
> (x - a)^2 + (y - b)^2 = r^2 :: 양쪽을 제곱한다 // Square both sides
* 컴퍼스로 그리던 원을 식 한 줄로 쓰게 된 것이 해석기하의 시작입니다. // Writing a compass-drawn circle as one line of algebra was the start of analytic geometry.
# 점과 직선 사이의 거리 // Distance from a point to a line
@ ptline
> k = ax₁ + by₁ + c :: 점 P를 직선의 식에 넣은 값. 0이면 직선 위 // Put P into the line; 0 means on the line
> PQ = {∣k∣|∣b∣} :: P에서 위아래로 직선까지 // Straight up or down to the line
> d : PQ = ∣b∣ : √(a^2 + b^2) :: 기울기 삼각형과 닮음 // Similar to the slope triangle
> d = {∣ax₁ + by₁ + c∣|√(a^2 + b^2)} :: PQ를 넣으면 b가 사라진다 // Put in PQ and b cancels
* 19세기에 독일의 헤세가 이 거리를 바로 읽을 수 있게 직선의 식을 √(a² + b²)로 나누어 쓰는 꼴을 널리 알렸습니다. // In the 19th century Hesse of Germany popularized dividing the line’s equation by √(a² + b²) so the distance can be read off.
# 직선 y − y₁ = m(x − x₁) // Line y − y₁ = m(x − x₁)
@ ptslope
> {y - y₁|x - x₁} = m :: 직선 위에서는 어디서나 기울기가 m // On a line the slope is m everywhere
> y - y₁ = m(x - x₁) :: 양쪽에 x − x₁ 을 곱한다 // Multiply by x − x₁
> m = {y₂ - y₁|x₂ - x₁} :: 두 점을 알면 기울기부터 구한다 // With two points, find the slope first
* 점 하나와 기울기로 직선을 정하는 이 꼴은 미적분에서 접선을 쓸 때 그대로 쓰입니다. // This point-and-slope form is just what calculus uses for tangents.`;
  W.h1u6 = `
# n(A∪B) = n(A) + n(B) − n(A∩B) // n(A∪B) = n(A) + n(B) − n(A∩B)
@ con:0
> n(A) + n(B) :: 겹친 곳을 두 번 세었다 // The overlap was counted twice
> - n(A∩B) :: 한 번 뺀다 // Take it away once
> n(A∪B) = n(A) + n(B) - n(A∩B) :: 모두 한 번씩 센 값 // Now each is counted once
* 겹친 원 그림은 영국의 존 벤이 1880년에 만들었습니다. 집합론은 1870년대 독일의 칸토어가 시작했습니다. // The overlapping circles are John Venn’s (1880). Set theory was begun by Cantor in Germany in the 1870s.
# 부분집합의 개수 2^n // Number of subsets 2^n
@ subsets
> 원소마다 넣기 / 빼기 || each element: in or out :: 2가지씩 // 2 choices each
> 2 × 2 × … × 2 = 2^n :: 원소가 n개 // n elements
> 2^(n - k) :: k개의 운명이 정해져 있으면 나머지만 고른다 // If k are already decided, only the rest are free
* 컴퓨터가 0과 1로 정보를 적는 방법과 똑같습니다. 라이프니츠가 1703년에 이진법을 발표했습니다. // It is how computers store data with 0 and 1. Leibniz published the binary system in 1703.
# 명제와 대우는 같다 // A statement equals its contrapositive
@ con:1
> p → q 는 P ⊂ Q || p → q means P ⊂ Q :: p를 만족하면 모두 q도 만족 // Everything in P is in Q
> Q 밖에 있으면 P 밖 || outside Q → outside P :: P가 Q 안에 있으므로 // Because P sits inside Q
> ~q → ~p :: 같은 그림을 밖에서 읽은 것 // The same picture read from outside
* 아리스토텔레스가 기원전 4세기에 논리를 정리했고, 불이 1847년에 논리를 식으로 계산하게 만들었습니다. // Aristotle organized logic in the 4th century BC, and Boole turned it into algebra in 1847.
# {a + b|2} ≥ √(ab) // {a + b|2} ≥ √(ab)
@ amgm
> (√(a) - √(b))^2 ≥ 0 :: 실수의 제곱은 0 이상 (a, b는 양수) // A square is never negative (a, b positive)
> a - 2√(ab) + b ≥ 0 :: 펼친다 // Expand
> {a + b|2} ≥ √(ab) :: 옮기고 2로 나눈다. a = b 일 때만 같다 // Rearrange; equal only when a = b
* 유클리드는 반원 그림으로 이것을 보았습니다. 반지름은 (a + b)/2, 안쪽 높이는 √ab 이고 반지름이 늘 더 깁니다. // Euclid saw it in a semicircle: the radius is (a + b)/2, the height inside is √ab, and the radius is never shorter.
# 드모르간의 법칙 // De Morgan’s laws
@ demorgan
> (A∪B)ᶜ :: A에도 B에도 없는 것 // In neither A nor B
> = A 밖이고 B 밖 || = outside A and outside B :: "또는"을 부정하면 "그리고" // Denying “or” gives “and”
> (A∪B)ᶜ = Aᶜ∩Bᶜ :: 기호로 쓴다 // In symbols
> (A∩B)ᶜ = Aᶜ∪Bᶜ :: 둘 다인 것이 아니면, 적어도 한쪽 밖 // Not in both means outside at least one
* 영국의 드모르간이 1847년에 식으로 썼지만, 중세의 논리학자 오컴도 말로 알고 있었습니다. 컴퓨터 회로를 줄일 때도 씁니다. // De Morgan of Britain wrote it in symbols in 1847, though the medieval logician Ockham knew it in words. It also simplifies computer circuits.`;
  W.h1u7 = `
# f⁻¹의 그래프는 y = x 에 대칭 // f⁻¹ mirrors f in y = x
@ inverse2
> f(a) = b ↔ f^(-1)(b) = a :: 역함수는 되돌리는 기계 // The inverse undoes the machine
> (a, b) → (b, a) :: 들어간 것과 나온 것이 바뀐다 // Input and output swap
> (a, b) 와 (b, a) 의 가운데는 y = x 위 || the midpoint of (a, b) and (b, a) is on y = x :: 두 좌표가 모두 {a + b|2} // Both coordinates are {a + b|2}
* "함수"라는 말은 라이프니츠가 1673년 무렵부터 썼고, 디리클레가 1837년에 지금과 같은 뜻으로 다듬었습니다. // Leibniz used the word function from about 1673; Dirichlet gave it nearly its modern meaning in 1837.
# (g∘f)⁻¹ = f⁻¹∘g⁻¹ // (g∘f)⁻¹ = f⁻¹∘g⁻¹
@ con:0
> a → f(a) → g(f(a)) :: 양말을 신고 신발을 신는다 // Socks on, then shoes
> g(f(a)) → f(a) → a :: 되돌릴 때는 신발부터 // Undo the shoes first
> (g∘f)^(-1) = f^(-1)∘g^(-1) :: 순서가 뒤집힌다 // The order reverses
* 1813년에 허셜이 f⁻¹ 기호를 썼습니다. 함수를 거꾸로 한 번 쓴다는 뜻이지 1/f 가 아닙니다. // Herschel introduced f⁻¹ in 1813. It means undoing f once, not 1/f.
# 유리함수의 점근선 // Asymptotes of a rational function
@ con:1
> y = {k|x} :: x가 커지면 0으로, x가 0에 가까우면 끝없이 커진다 // Near 0 for big x; huge near x = 0
> y - q = {k|x - p} :: 오른쪽으로 p, 위로 q 옮긴다 // Shift right p, up q
> x = p,  y = q :: 점근선도 함께 옮겨진다 // The asymptotes move too
> {2x + 1|x - 1} = {2(x - 1) + 3|x - 1} = 2 + {3|x - 1} :: 나눗셈으로 이 꼴을 만든다 // Divide to reach this form
* 점근선(asymptote)은 그리스어로 "함께 떨어지지 않는"이라는 뜻입니다. 기원전 200년쯤 아폴로니우스의 책에 나옵니다. // Asymptote is Greek for “not falling together”; it appears in Apollonius’ work around 200 BC.
# 무리함수 y = √(x − p) + q 의 시작점 // Where y = √(x − p) + q starts
@ sqrtfn
> y = √(x),  y ≥ 0 ↔ y^2 = x :: 누운 포물선의 위쪽 반 // The top half of a sideways parabola
> x - p ≥ 0 → x ≥ p :: 근호 안은 0 이상 // Inside the root must be 0 or more
> √(x - p) ≥ 0 → y ≥ q :: 근호의 값도 0 이상 // The root itself is 0 or more
> (0, 0) → (p, q) :: 오른쪽으로 p, 위로 q 옮긴 것 // Shifted right p and up q
* y = x² 의 오른쪽 반을 거울 y = x 에 비춘 모양이라 역함수이기도 합니다. // It mirrors the right half of y = x² in y = x, so the two are inverses.`;

  W.h2u1 = `
# a⁰ = 1, a⁻ⁿ, 분수 지수 // a⁰ = 1, negative and fractional powers
@ powers
> a^3 → a^2 → a^1 → a^0 :: 지수가 1 줄 때마다 ÷ a // Each step down divides by a
> a^0 = a ÷ a = 1 :: 규칙이 이어지게 정한다 // Defined so the pattern continues
> a^(-1) = 1 ÷ a = {1|a},  a^(-n) = {1|a^n} :: 계속 나눈다 // Keep dividing
> (a^(1/2))^2 = a^1 → a^(1/2) = √(a) :: 지수법칙을 지키려면 // To keep the power law
* 영국의 월리스와 뉴턴이 17세기에 음수와 분수 지수를 널리 썼습니다. // Wallis and Newton of England made negative and fractional powers common in the 17th century.
# log M + log N = log MN // log M + log N = log MN
@ con:1
> x = log_a M,  y = log_a N :: 이름을 붙인다 // Name them
> M = a^x,  N = a^y :: 로그의 뜻 // Meaning of a logarithm
> MN = a^x × a^y = a^(x + y) :: 지수법칙 // Power law
> log_a MN = x + y = log_a M + log_a N :: 다시 로그로 // Back to logarithms
> log_a M^k = k log_a M :: M = a^x 를 k제곱하면 a^(kx) // Raising a^x to k gives a^(kx)
* 스코틀랜드의 네이피어가 1614년에 발표했습니다. 곱셈을 덧셈으로 바꿔 주어, 라플라스는 "천문학자의 수명을 두 배로 늘렸다"고 했습니다. // Published by Napier of Scotland in 1614. It turned multiplying into adding; Laplace said it doubled the life of astronomers.
# 밑의 변환 log_a b = {log b|log a} // Change of base log_a b = {log b|log a}
> a^x = b :: x = log_a b 라고 놓는다 // Let x = log_a b
> log a^x = log b :: 양쪽에 같은 밑의 로그를 씌운다 // Take logs of both sides
> x log a = log b :: 지수가 앞으로 // The power comes to the front
> x = {log b|log a} :: a는 1이 아니어서 log a로 나눌 수 있다 // a is not 1, so log a is not 0
* 브리그스가 1624년에 밑이 10인 로그표를 냈습니다. 이 공식 덕분에 표 하나로 모든 밑의 로그를 구할 수 있었습니다. // Briggs published base-10 tables in 1624; with this formula one table served every base.
# 지수함수는 왜 늘 (0, 1)을 지날까 // Why every y = a^x passes (0, 1)
@ con:0
> x = 0 → a^0 = 1 :: 어떤 a라도 // For any a
> a > 1 → a^(x + 1) = a × a^x > a^x :: 곱할수록 커진다 // Each step grows
> 0 < a < 1 → a × a^x < a^x :: 곱할수록 작아진다 // Each step shrinks
* 체스판에 밀알을 1, 2, 4, 8, … 놓는 옛이야기가 이 함수의 무서운 속도를 알려 줍니다. // The old tale of grains 1, 2, 4, 8, … on a chessboard shows how fast it grows.
# log_a b = {1|log_b a} // log_a b = {1|log_b a}
> log_a a = 1,  log_a 1 = 0 :: a^1 = a, a^0 = 1 을 로그로 읽은 것 // a^1 = a and a^0 = 1 read as logs
> log_a b = {log_b b|log_b a} :: 밑을 b로 바꾼다 // Change the base to b
> = {1|log_b a} :: log_b b = 1
* "a를 몇 번 곱하면 b"와 "b를 몇 번 곱하면 a"가 서로 역수라는 뜻입니다. 2³ = 8 이니 8의 {1|3} 제곱은 2입니다. // Going from a to b and from b to a are reciprocal powers: 2³ = 8, so 8 to the {1|3} is 2.`;
  W.h2u2 = `
# 180° = π, l = rθ, S = {1|2}r²θ // 180° = π, l = rθ, S = {1|2}r²θ
@ con:0
> θ = {l|r} :: 호가 반지름의 몇 배인지로 각을 잰다 // Measure an angle by arc ÷ radius
> 한 바퀴 = {2πr|r} = 2π || full turn = {2πr|r} = 2π :: 반 바퀴는 π = 180° // Half a turn is π = 180°
> l = rθ :: 뜻을 그대로 옮긴 것 // Just the definition
> S = πr^2 × {θ|2π} = {1|2}r^2 θ :: 원의 {θ|2π} 만큼 // That share of the circle
* 로저 코츠가 1714년에 이 각의 단위가 자연스럽다고 적었고, "라디안"이라는 말은 1870년대에 제임스 톰슨이 썼습니다. // Roger Cotes saw in 1714 that this unit is natural; the word radian came from James Thomson in the 1870s.
# sin²θ + cos²θ = 1 // sin²θ + cos²θ = 1
@ con:2
> (cos θ, sin θ) :: 반지름 1인 원 위의 점 // A point on the circle of radius 1
> (cos θ)^2 + (sin θ)^2 = 1^2 :: 피타고라스 정리 // Pythagoras’ theorem
> tan θ = {sin θ|cos θ} :: 세로 ÷ 가로 // Up ÷ across
> tan^2 θ + 1 = {1|cos^2 θ} :: 첫 식을 cos²θ 로 나눈다 // Divide by cos²θ
* sin, cos 같은 줄임말은 17세기에 자리 잡았고, 오일러가 1748년에 삼각비를 원 위의 함수로 다루었습니다. // Short forms like sin and cos settled in the 17th century, and Euler treated them as functions in 1748.
# 주기 {2π|b}, 최댓값 ∣a∣ + c // Period {2π|b}, maximum ∣a∣ + c
@ con:1
> sin 은 2π마다 되풀이 || sin repeats every 2π :: 한 바퀴 // One turn
> b(x + {2π|b}) = bx + 2π :: x가 2π/b 만 늘어도 한 바퀴 // x needs only 2π/b more
> -1 ≤ sin bx ≤ 1 :: 원의 높이 // Heights on the circle
> -∣a∣ + c ≤ a sin bx + c ≤ ∣a∣ + c :: a배 하고 c만큼 올린다 // Stretch by a, lift by c
* 소리, 빛, 파도가 모두 이 모양입니다. 푸리에는 1822년에 어떤 되풀이도 sin과 cos를 더해 만들 수 있다고 주장했습니다. // Sound, light and tides look like this. In 1822 Fourier claimed any repeating pattern is a sum of sines and cosines.
# 사인법칙 {a|sin A} = 2R // Law of sines {a|sin A} = 2R
@ sinelaw
> BD = 2R 을 긋는다 || draw the diameter BD = 2R :: B를 지나는 지름 // Through B
> ∠D = ∠A :: 같은 호 BC에 대한 원주각 // Both stand on arc BC
> ∠BCD = 90° :: 반원에 대한 원주각 // Angle in a semicircle
> sin A = sin D = {a|2R} :: 직각삼각형 BCD // Right triangle BCD
> {a|sin A} = {b|sin B} = {c|sin C} = 2R :: 다른 각도 같은 방법으로 // The others work the same way
* 10세기 무렵 이슬람 천문학자들이 발견했고, 13세기 알투시가 책으로 정리했습니다. // Found by Islamic astronomers around the 10th century and set out by al-Tusi in the 13th.
# 코사인법칙 a² = b² + c² − 2bc cos A // Law of cosines a² = b² + c² − 2bc cos A
@ coslaw
> AH = b cos A,  CH = b sin A :: C에서 AB에 수선 CH를 내린다 // Drop CH from C to AB
> BH = c - b cos A :: AB에서 AH를 뺀다 // AB minus AH
> a^2 = (b sin A)^2 + (c - b cos A)^2 :: 직각삼각형 BCH // Right triangle BCH
> = b^2(sin^2 A + cos^2 A) + c^2 - 2bc cos A :: 펼쳐서 모은다 // Expand and collect
> a^2 = b^2 + c^2 - 2bc cos A :: sin² + cos² = 1. A = 90° 이면 피타고라스 // With A = 90° it is Pythagoras
* "원론" 2권 명제 12와 13이 같은 내용을 넓이로 말합니다. 15세기 알카시가 계산할 수 있는 꼴로 써서 프랑스에서는 알카시의 정리라고 부릅니다. // Propositions 12 and 13 of Book II say it with areas. Al-Kashi gave a form for computing in the 15th century, so in France it bears his name.
# tan의 주기는 π // tan has period π
@ tanperiod
> (x, y) → (-x, -y) :: 반 바퀴(π) 돌면 맞은편으로 간다 // Half a turn takes you to the opposite point
> {-y|-x} = {y|x} :: 부호가 둘 다 바뀌어 지워진다 // Both signs change and cancel
> tan(θ + π) = tan θ :: tan은 그 직선의 기울기이기 때문 // tan is the slope of that line
> tan bx → {π|∣b∣} :: x가 b배 빨리 돈다 // The angle turns b times as fast
* 탄젠트는 라틴어로 "닿는 것"입니다. 반지름 1인 원에 닿는 접선 위의 길이가 tan θ 이기 때문입니다. // Tangent is Latin for touching: tan θ is a length on the line that touches the unit circle.`;
  W.h2u3 = `
# 등차수열 aₙ = a + (n − 1)d // Arithmetic sequence aₙ = a + (n − 1)d
@ con:0
> a₁ = a,  a₂ = a + d,  a₃ = a + 2d :: 번호보다 하나 적게 더한다 // One fewer d than the position
> aₙ = a + (n - 1)d :: n번째까지 계단은 n − 1개 // n − 1 steps to the nth
> b - a = c - b → 2b = a + c :: 이어진 세 수 a, b, c // For three in a row
* 기원전 1650년쯤 이집트 린드 파피루스에 빵을 등차수열로 나누는 문제가 있습니다. // Egypt’s Rhind Papyrus (about 1650 BC) shares loaves in an arithmetic sequence.
# 등차수열의 합 {n(a + l)|2} // Arithmetic sum {n(a + l)|2}
@ stairs
> S = a + … + l :: 앞에서부터 // Forwards
> S = l + … + a :: 뒤에서부터 // Backwards
> 2S = (a + l) + (a + l) + … = n(a + l) :: 위아래 짝의 합이 모두 같다 // Every pair adds to the same
> S = {n(a + l)|2} = {n(2a + (n - 1)d)|2} :: l = a + (n − 1)d 를 넣는다 // Put l = a + (n − 1)d
* 어린 가우스가 1부터 100까지 더하라는 말에 101 × 50 = 5050 이라고 바로 답했다는 이야기로 유명합니다. // Famous from the story of young Gauss, who added 1 to 100 at once as 101 × 50 = 5050.
# 등비수열의 합 {a(rⁿ − 1)|r − 1} // Geometric sum {a(rⁿ − 1)|r − 1}
@ con:1
> S = a + ar + … + ar^(n - 1) :: 그대로 쓴다 // Write it out
> rS = ar + ar^2 + … + ar^n :: r을 곱하면 한 칸씩 밀린다 // Multiplying by r shifts it one place
> rS - S = ar^n - a :: 가운데가 모두 지워진다 // The middle cancels
> S = {a(r^n - 1)|r - 1} :: r이 1이 아닐 때 나눈다. r = 1 이면 na // Divide when r is not 1; if r = 1 it is na
* "원론" 9권 명제 35에 있습니다. 이자가 이자를 낳는 복리 계산도 이 식입니다. // It is Proposition 35 of Book IX; compound savings use it too.
# Σk = {n(n + 1)|2}, Σk² = {n(n + 1)(2n + 1)|6} // Σk and Σk²
@ con:2
> Σk = 1 + 2 + … + n = {n(1 + n)|2} :: 등차수열의 합 // An arithmetic sum
> (k + 1)^3 - k^3 = 3k^2 + 3k + 1 :: 세제곱의 차를 펼친다 // Expand a difference of cubes
> (n + 1)^3 - 1 = 3Σk^2 + 3Σk + n :: k = 1부터 n까지 더하면 왼쪽은 양 끝만 남는다 // Add from 1 to n: only the ends survive on the left
> Σk^2 = {n(n + 1)(2n + 1)|6} :: Σk 를 넣고 정리한다 // Put in Σk and tidy up
* 아르키메데스가 나선의 넓이를 구하려고 제곱의 합을 썼습니다. 기호 Σ는 1755년 오일러가 처음 썼습니다. // Archimedes needed sums of squares for his spiral. Euler introduced the sign Σ in 1755.
# 수학적 귀납법 // Mathematical induction
@ domino
> n = 1 일 때 참 || true for n = 1 :: 첫 도미노가 넘어진다 // The first domino falls
> n = k 이면 n = k + 1 도 참 || true for k → true for k + 1 :: 하나가 넘어지면 다음도 넘어진다 // Each knocks over the next
> 모든 n 에서 참 || true for all n :: 끝까지 넘어진다 // They all fall
* 파스칼이 1654년에 삼각형의 성질을 증명하며 또렷하게 썼고, 이름은 19세기에 드모르간이 붙였습니다. // Pascal used it clearly in 1654; De Morgan helped give it its name in the 19th century.
# 등비수열 aₙ = ar^(n − 1), b² = ac // Geometric sequence aₙ = ar^(n − 1), b² = ac
@ con:1
> a₁ = a,  a₂ = ar,  a₃ = ar^2 :: 번호보다 하나 적게 곱한다 // One fewer r than the position
> aₙ = ar^(n - 1) :: n번째까지 n − 1번 곱한다 // n − 1 multiplications
> {b|a} = {c|b} → b^2 = ac :: 이어진 세 수의 비가 같다 // Equal ratios for three in a row
* 바이올린과 피아노의 음도 이렇게 갑니다. 반음마다 진동수가 똑같은 배로 커져 열두 번이면 2배가 됩니다. // Piano notes do this: each semitone multiplies the frequency by the same number, and twelve of them make 2.
# Σ를 나누고 꺼내는 규칙 // Splitting Σ
> Σ(3k + 2) = (3 × 1 + 2) + (3 × 2 + 2) + … :: 풀어 쓴다 // Write it out
> = 3(1 + 2 + … + n) + (2 + 2 + … + 2) :: 순서를 바꿔 모은다 // Regroup
> = 3Σk + 2n :: 상수 2는 n번 더한 것 // The constant 2 is added n times
* Σ는 그리스 문자 S(시그마)로, 라틴어 "합(summa)"의 첫 글자입니다. // Σ is the Greek S, for the Latin summa, sum.`;
  W.h2u4 = `
# 극한 lim f(x) = L 의 뜻 // What lim f(x) = L means
@ con:0
> x ≠ a,  x → a :: a에는 닿지 않고 가까이만 간다 // Get close to a without landing on it
> ∣f(x) - L∣ :: 높이와 L 사이의 틈 // The gap between the height and L
> 틈을 원하는 만큼 줄일 수 있다 || the gap can be made as small as you like :: x를 a에 충분히 가까이 하면 // By taking x close enough to a
* 뉴턴과 라이프니츠는 "아주 작은 수"로 미적분을 했지만 흐릿했습니다. 코시(1821)와 바이어슈트라스가 이 뜻으로 단단하게 만들었습니다. // Newton and Leibniz worked with vaguely “tiny” numbers. Cauchy (1821) and Weierstrass made it solid with this idea.
# {0|0} 꼴에서 약분해도 되는 까닭 // Why we may cancel in {0|0}
> {x^2 - 1|x - 1} = {(x - 1)(x + 1)|x - 1} :: x = 1 이면 {0|0} // At x = 1 it is {0|0}
> x ≠ 1 → x + 1 :: 극한에서는 x가 1이 아니므로 나눌 수 있다 // In a limit x is never 1, so dividing is legal
> x → 1 → 2 :: 구멍의 높이가 극한값 // The height of the hole is the limit
* 버클리 주교는 1734년에 0도 아니고 0이기도 한 수를 "죽은 양의 유령"이라고 비꼬았습니다. 극한의 뜻이 이 비판에 답이 되었습니다. // In 1734 Bishop Berkeley mocked such quantities as “ghosts of departed quantities”. The idea of a limit answered him.
# 연속과 사잇값 정리 // Continuity and in-between values
@ con:1
> lim(x→a) f(x) = f(a) :: 다가간 높이와 실제 높이가 같다 // Where it heads is where it is
> 끊긴 곳이 없다 || no breaks :: 연필을 떼지 않고 그린다 // Drawn without lifting the pencil
> f(a) < 0 < f(b) → f(c) = 0 :: 아래에서 위로 가려면 0을 꼭 지난다 // To get from below to above you must cross 0
* 체코의 볼차노가 1817년에 증명했습니다. 눈으로는 당연하지만 증명은 어려웠던 정리입니다. // Bolzano of Prague proved it in 1817: obvious to the eye, hard to prove.
# {∞|∞} 꼴은 최고차항만 남는다 // In {∞|∞} only the top powers matter
> {6x^2 + x|2x^2 - 5} = {6 + 1/x|2 - 5/x^2} :: 위아래를 x²으로 나눈다 // Divide top and bottom by x²
> 1/x → 0,  5/x^2 → 0 :: x가 커지면 사라진다 // They fade as x grows
> → {6|2} = 3 :: 최고차항의 계수의 비 // Ratio of the leading coefficients
* 멀리서 산을 보면 돌멩이는 안 보이는 것과 같습니다. x가 아주 크면 x² 옆의 x는 보이지 않습니다. // From far away you see the mountain, not the pebbles: next to x², a lone x is too small to notice.`;
  W.h2u5 = `
# f′(a) = lim {f(a + h) − f(a)|h} // f′(a) = lim {f(a + h) − f(a)|h}
@ secant
> {f(a + h) - f(a)|h} :: 두 점 P, Q를 잇는 선의 기울기 // Slope of the line through P and Q
> h → 0 :: Q를 P로 당긴다 // Slide Q to P
> f′(a) :: 선은 접선이 되고 기울기는 f′(a) // The line becomes the tangent
* 페르마가 1630년대에 접선을 이렇게 구했고, 뉴턴(1660년대)과 라이프니츠(1684년 발표)가 미적분으로 완성했습니다. f′ 기호는 라그랑주의 것입니다. // Fermat found tangents this way in the 1630s; Newton (1660s) and Leibniz (published 1684) built calculus on it. The mark f′ is Lagrange’s.
# (x^n)′ = n x^(n−1) // (x^n)′ = n x^(n−1)
@ growsq
> (x + h)^2 = x^2 + 2xh + h^2 :: 한 변이 h 커진 정사각형 // A square whose side grew by h
> {(x + h)^2 - x^2|h} = 2x + h → 2x :: h → 0 // As h → 0
> (x + h)^n = x^n + nx^(n - 1)h + h^2(…) :: h를 하나만 고르는 방법이 n가지 // n ways to pick h exactly once
> {(x + h)^n - x^n|h} → nx^(n - 1) :: 나머지에는 h가 남아 사라진다 // The rest still has h, so it vanishes
* 카발리에리와 페르마, 월리스가 17세기 전반에 이 규칙을 알아냈습니다. // Cavalieri, Fermat and Wallis found the pattern in the first half of the 17th century.
# (fg)′ = f′g + fg′ // (fg)′ = f′g + fg′
@ growrect
> f(x + h)g(x + h) - f(x)g(x) :: 직사각형이 커진 만큼 // How much the rectangle grew
> = (f의 증가) × g + f × (g의 증가) + (작은 귀퉁이) || = (rise of f) × g + f × (rise of g) + (tiny corner) :: 새로 생긴 띠 두 개와 귀퉁이 // Two strips and a corner
> ÷ h, h → 0 :: 귀퉁이는 작은 것 × 작은 것이라 사라진다 // The corner is tiny × tiny and vanishes
> (fg)′ = f′g + fg′ :: 두 띠만 남는다 // The two strips remain
* 라이프니츠도 처음에는 (fg)′ = f′g′ 이라고 잘못 생각했다가 며칠 뒤 고쳤다고 합니다. // Even Leibniz first guessed (fg)′ = f′g′ and corrected himself soon after.
# 극값에서 f′ = 0 // f′ = 0 at a peak or valley
@ con:1
> 꼭대기 왼쪽: f′ > 0 || left of a peak: f′ > 0 :: 올라가는 중 // Climbing
> 꼭대기 오른쪽: f′ < 0 || right of a peak: f′ < 0 :: 내려가는 중 // Falling
> f′ = 0 :: +에서 −로 가려면 0을 지난다 // From + to − it passes 0
* 페르마는 이 생각으로 빛이 가장 빨리 가는 길을 찾아 굴절의 법칙을 설명했습니다. // Fermat used it to show that light takes the quickest path, explaining refraction.
# 접선의 방정식 // Equation of the tangent
@ con:0
> 기울기 f′(a), 점 (a, f(a)) || slope f′(a), point (a, f(a)) :: 직선을 정하는 두 가지 // The two things that fix a line
> {y - f(a)|x - a} = f′(a) :: 기울기의 뜻 // Meaning of slope
> y - f(a) = f′(a)(x - a) :: 곱해서 정리 // Multiply out
* 데카르트는 접선을 구하는 문제를 "내가 아는 가장 쓸모 있는 문제"라고 했습니다. // Descartes called finding tangents the most useful problem he knew.
# 위치 → 속도 → 가속도 // Position → velocity → acceleration
> {x(t + h) - x(t)|h} :: h초 동안의 평균 속도 // Average velocity over h seconds
> h → 0 → v(t) = x′(t) :: 바로 그 순간의 속도 // Velocity at that instant
> {v(t + h) - v(t)|h} → a(t) = v′(t) :: 속도가 변하는 빠르기 // How fast the velocity changes
* 갈릴레이가 떨어지는 물체의 속도가 고르게 커진다는 것을 알아냈고, 뉴턴은 이런 운동을 계산하려고 미적분을 만들었습니다. // Galileo found that falling things gain speed evenly; Newton built calculus to calculate such motion.`;
  W.h2u6 = `
# ∫ x^n dx = {x^(n+1)|n + 1} + C // ∫ x^n dx = {x^(n+1)|n + 1} + C
@ con:0
> (x^(n + 1))′ = (n + 1)x^n :: 미분을 거꾸로 // Differentiate, then read backwards
> ({x^(n + 1)|n + 1})′ = x^n :: 앞에 나온 n + 1 로 나눈다 // Divide by the n + 1 that appeared
> + C :: 상수는 미분하면 0이라 알 수 없다 // A constant disappears when you differentiate
* 기호 ∫ 는 1675년 라이프니츠가 합(summa)의 s를 길게 늘여 만들었습니다. // Leibniz made ∫ in 1675 by stretching the s of summa, sum.
# 미적분의 기본정리 // The fundamental theorem of calculus
@ ftc
> S(x) = a 부터 x 까지의 넓이 || S(x) = area from a to x :: 넓이를 함수로 본다 // See area as a function
> S(x + h) - S(x) ≈ f(x) × h :: 새로 생긴 얇은 띠는 높이 f(x), 너비 h // The new strip is f(x) tall and h wide
> S′(x) = f(x) :: h로 나누고 h → 0 // Divide by h, let h → 0
> S(x) = F(x) + C,  S(a) = 0 → C = -F(a) :: a에서는 넓이가 0 // At a the area is 0
> S(b) = F(b) - F(a) :: 완성 // Done
* 넓이를 구하는 일과 접선을 구하는 일이 서로 거꾸로라는 놀라운 사실입니다. 배로와 그레고리가 먼저 보았고, 뉴턴과 라이프니츠가 계산법으로 만들었습니다. // The surprise: finding areas and finding tangents undo each other. Barrow and Gregory glimpsed it; Newton and Leibniz made it a method.
# 두 곡선 사이의 넓이 // Area between two curves
@ key:4
> 얇은 막대 하나 = (f - g) × dx || one thin bar = (f - g) × dx :: 높이는 위 빼기 아래 // Height is top minus bottom
> ∫[a, b] (f(x) - g(x)) dx :: 모두 더한다 // Add them all
* 아르키메데스는 적분이 없던 때에 삼각형을 끝없이 채워 포물선으로 둘러싸인 넓이를 구했습니다. // Without integrals, Archimedes found the area cut off by a parabola by filling it with endless triangles.
# 구간을 나누어 더하기 // Splitting the interval
@ splitint
> ∫[a, a] f(x) dx = F(a) - F(a) = 0 :: 너비가 0이면 넓이도 0 // No width, no area
> (F(c) - F(a)) + (F(b) - F(c)) :: 두 조각의 넓이를 더한다 // Add the two pieces
> = F(b) - F(a) :: F(c)가 지워진다 // F(c) cancels
> S = ∫[a, b] ∣f(x)∣ dx :: x축 아래는 음수로 나오므로 부호를 바꿔 더한다 // Below the x-axis counts as negative, so flip it
* 정적분 기호에 위끝과 아래끝을 붙여 쓴 사람은 1822년 프랑스의 푸리에입니다. // Fourier of France, in 1822, was the one who put the limits on the integral sign.`;

  W.h3u1 = `
# 원순열 (n − 1)! // Circular arrangements (n − 1)!
@ round
> n! :: 한 줄로 세우는 방법 // Ways in a row
> 돌려서 겹치는 것이 n개씩 || n turns look the same :: 식탁을 한 자리씩 돌려도 같은 모양 // Rotating the table changes nothing
> {n!|n} = (n - 1)! :: n으로 나눈다 // Divide by n
* 한 사람을 먼저 앉혀 놓고 나머지 n − 1명을 줄 세운다고 생각해도 같습니다. // Or seat one person first and line up the other n − 1.
# 같은 것이 있는 순열 {n!|p! q!} // Repeated items {n!|p! q!}
> n! :: 모두 다르다고 이름표를 붙인다 // Pretend all are different
> ÷ p!,  ÷ q! :: 같은 것끼리 자리를 바꿔도 똑같다 // Swapping equal ones changes nothing
> {n!|p! q!} :: 겹쳐 센 만큼 나눈다 // Divide away the overcount
* 인도의 바스카라가 12세기에 숫자를 배열하는 문제에서 이 식을 썼습니다. // Bhaskara of India used it in the 12th century for arranging digits.
# 중복조합 nHr = (n+r−1)Cr // Repeated choice nHr = (n+r−1)Cr
@ con:1
> 공 r개, 막대 n - 1 개 || r balls, n - 1 bars :: 막대가 공을 n칸으로 나눈다 // The bars split the balls into n groups
> 자리는 모두 n + r - 1 || n + r - 1 places in all :: 공과 막대를 한 줄로 // Balls and bars in one row
> (n+r−1)Cr :: 그중 공이 앉을 r자리를 고른다 // Choose which r places hold balls
* 물리학자 에렌페스트가 1910년대에 "별과 막대" 그림으로 널리 알렸습니다. // The stars-and-bars picture was popularized in the 1910s by the physicist Ehrenfest.
# 이항정리 // The binomial theorem
@ con:1
> (a + b)(a + b)…(a + b) :: 괄호마다 a나 b 하나를 고른다 // Pick a or b from each bracket
> a^(n - r) b^r :: b를 r번 골랐다 // b was picked r times
> nCr :: 어느 r개의 괄호에서 b를 골랐는지 // Which r brackets gave b
> nC0 + nC1 + … + nCn = (1 + 1)^n = 2^n :: a = b = 1 을 넣는다 // Put a = b = 1
* 뉴턴이 1665년쯤 지수가 분수일 때까지 넓혔고, 이것이 미적분으로 가는 길을 열었습니다. // Around 1665 Newton extended it to fractional powers, which helped open the way to calculus.
# 중복순열 n^r // Repeated arrangements n^r
> n :: 첫 자리는 n가지 // n choices for the first place
> n × n :: 다시 써도 되니 둘째 자리도 n가지 // You may reuse, so n again
> n × n × … × n = n^r :: 자리가 r개 // r places
* 숫자 4자리 비밀번호가 10⁴ = 10000가지인 까닭입니다. 한 자리만 늘려도 10배 튼튼해집니다. // It is why a 4-digit code has 10⁴ = 10000 options; one more digit makes it 10 times stronger.`;
  W.h3u2 = `
# 조건부확률 {P(A∩B)|P(A)} // Conditional probability {P(A∩B)|P(A)}
@ con:0
> A가 일어났다 → A만 본다 || A happened → look only at A :: 전체가 A로 줄었다 // The whole shrinks to A
> P(B|A) = {n(A∩B)|n(A)} :: 그 안에서 B인 것 // The part of A that is also B
> = {P(A∩B)|P(A)} :: 위아래를 전체 개수로 나눈다 // Divide both by the total
> P(A∩B) = P(A) × P(B|A) :: 곱하면 곱셈정리 // Multiply: the product rule
* 드무아브르와 베이즈가 18세기에 다루었습니다. 베이즈의 글은 그가 죽은 뒤 1763년에 발표되었고, 지금은 스팸 메일을 거르는 데도 쓰입니다. // Studied by De Moivre and Bayes in the 18th century. Bayes’ essay appeared after his death, in 1763; today it helps filter spam.
# P(A∪B) = P(A) + P(B) − P(A∩B) // P(A∪B) = P(A) + P(B) − P(A∩B)
> n(A∪B) = n(A) + n(B) - n(A∩B) :: 겹친 곳은 두 번 세었으니 한 번 뺀다 // The overlap was counted twice
> P(A∪B) = P(A) + P(B) - P(A∩B) :: 모두 전체 개수로 나눈다 // Divide everything by the total
* 확률의 규칙을 몇 개의 공리로 정리한 사람은 1933년 러시아의 콜모고로프입니다. // Kolmogorov of Russia reduced probability to a few axioms in 1933.
# 독립이면 P(A)P(B) // Independent: P(A)P(B)
@ con:1
> P(B|A) = P(B) :: A가 일어나도 B의 확률이 그대로 // Knowing A changes nothing
> P(A∩B) = P(A) × P(B|A) = P(A)P(B) :: 곱셈정리에 넣는다 // Put it in the product rule
* 동전은 기억이 없습니다. 앞면이 다섯 번 나왔으니 이번엔 뒷면일 거라는 생각을 "도박사의 오류"라고 합니다. // Coins have no memory. Expecting tails after five heads is the gambler’s fallacy.
# 독립시행 nCr p^r (1 − p)^(n−r) // Repeated trials nCr p^r (1 − p)^(n−r)
@ trials
> p × p × (1 - p) :: ○○× 한 줄의 확률은 곱하기 // One order ○○× : multiply
> p^r (1 - p)^(n - r) :: 순서가 달라도 곱은 같다 // Any order gives the same product
> nCr :: ○의 자리를 고르는 방법의 수 // Ways to place the ○s
> nCr p^r (1 - p)^(n - r) :: 같은 확률을 nCr번 더한다 // Add it nCr times
* 야코프 베르누이의 책 "추측술"(1713)에 나와서 베르누이 시행이라고 부릅니다. // From Jacob Bernoulli’s The Art of Conjecturing (1713), so these are Bernoulli trials.`;
  W.h3u3 = `
# E(aX + b), V(aX + b) // E(aX + b), V(aX + b)
> E(aX + b) = Σ(ax + b)p = aΣxp + bΣp :: 펼쳐서 나눈다 // Expand and split
> = aE(X) + b :: Σp = 1
> (aX + b) - (aE(X) + b) = a(X - E(X)) :: 편차는 a배, b는 사라진다 // Deviations scale by a; b cancels
> V(aX + b) = a^2 V(X) :: 제곱하니 a² // Squaring gives a²
* 기댓값은 1657년 네덜란드의 하위헌스가 "공정한 내기의 값"으로 정리했습니다. // Huygens of the Netherlands defined expected value in 1657 as the fair price of a game.
# V(X) = E(X²) − (E(X))² // V(X) = E(X²) − (E(X))²
> V(X) = E((X - m)^2) :: 편차 제곱의 평균, m = E(X) // Mean squared deviation
> = E(X^2) - 2mE(X) + m^2 :: 펼친다 // Expand
> = E(X^2) - 2m^2 + m^2 = E(X^2) - m^2 :: E(X) = m
* 중학교에서 본 "제곱의 평균 − 평균의 제곱"과 같은 식입니다. // The same as “mean of squares − square of mean”.
# 이항분포의 np, np(1 − p) // Binomial np and np(1 − p)
@ con:0
> X = X₁ + X₂ + … + Xₙ :: 성공이면 1, 실패면 0인 작은 변수 n개 // n small variables: 1 for success, 0 for failure
> E(X₁) = 1 × p + 0 × (1 - p) = p :: 한 번의 평균 // Mean of one try
> V(X₁) = p - p^2 = p(1 - p) :: E(X₁²) = p 이므로 // Because E(X₁²) = p
> E(X) = np,  V(X) = np(1 - p) :: 서로 독립이라 n개를 더한다 // Independent, so add n of them
* 야코프 베르누이는 이 분포로 "많이 할수록 비율이 p에 가까워진다"는 큰수의 법칙을 20년 걸려 증명했습니다. // With it Jacob Bernoulli took twenty years to prove the law of large numbers.
# 표준화 Z = {X − m|σ} // Standardizing Z = {X − m|σ}
@ con:1
> E(X - m) = 0 :: 평균을 0으로 옮긴다 // Move the mean to 0
> V({X - m|σ}) = {1|σ^2} × σ^2 = 1 :: 폭을 1로 맞춘다 // Make the spread 1
> P(m ≤ X ≤ m + σ) = P(0 ≤ Z ≤ 1) = 0.3413 :: 표 하나로 모든 정규분포를 읽는다 // One table serves every normal curve
* 드무아브르가 1733년에 동전을 아주 많이 던질 때의 모양으로 이 곡선을 찾았고, 가우스가 1809년에 관측 오차에 써서 가우스 곡선이라고도 합니다. // De Moivre found the curve in 1733 from many coin tosses; Gauss used it for measurement errors in 1809, so it is also the Gaussian.
# 표본평균 σ(X̄) = {σ|√(n)} // Sample mean σ(X̄) = {σ|√(n)}
@ narrow
> X̄ = {X₁ + … + Xₙ|n} :: n개의 평균 // The mean of n values
> E(X̄) = {nm|n} = m :: 평균은 그대로 // Same mean
> V(X̄) = {nσ^2|n^2} = {σ^2|n} :: 독립인 분산을 더하고 n²으로 나눈다 // Add the variances, divide by n²
> σ(X̄) = {σ|√(n)} :: 많이 뽑을수록 좁아진다 // Bigger samples are tighter
> m ± 1.96{σ|√(n)} :: 가운데 95% 가 Z = ±1.96 안에 있다 // The middle 95% lies within Z = ±1.96
* 신뢰구간은 폴란드 출신의 네이만이 1937년에 만들었습니다. // Confidence intervals were created by Jerzy Neyman, born to a Polish family, in 1937.`;
  W.h3u4 = `
# |r| < 1 이면 rⁿ → 0 // |r| < 1 gives rⁿ → 0
@ con:0
> {1|r} = 1 + h,  h > 0 :: 0 < r < 1 이면 1/r 은 1보다 크다 // For 0 < r < 1, 1/r is above 1
> (1 + h)^n ≥ 1 + nh :: 이항정리의 앞 두 항만 남긴다 // Keep the first two binomial terms
> r^n ≤ {1|1 + nh} → 0 :: 분모가 끝없이 커진다 // The bottom grows without end
* (1 + h)ⁿ ≥ 1 + nh 는 베르누이의 부등식이라 불립니다. 음수 r은 부호만 번갈아 바뀝니다. // (1 + h)ⁿ ≥ 1 + nh is Bernoulli’s inequality. For negative r only the sign alternates.
# 등비급수 {a|1 − r} // Geometric series {a|1 − r}
@ con:1
> Sₙ = {a(1 - r^n)|1 - r} :: n개까지의 합 // Sum of the first n terms
> n → ∞ → r^n → 0 :: |r| < 1 이므로 // Since |r| < 1
> S = {a|1 - r} :: 완성 // Done
> 0.999… = {0.9|1 - 0.1} = 1 :: 그래서 0.999…는 정확히 1 // So 0.999… is exactly 1
* 제논은 "절반, 또 절반을 가야 하니 결코 도착하지 못한다"고 했습니다. 끝없는 합이 유한할 수 있다는 것이 그 답입니다. 아르키메데스는 {1|4} 씩 줄어드는 합으로 포물선의 넓이를 구했습니다. // Zeno argued you can never arrive, always having half of the way left. The answer is that endless sums can be finite. Archimedes used the series with ratio {1|4} for the parabola.
# 최고차항으로 나누는 까닭 // Why divide by the highest power
> {3n + 5|2n + 1} :: {∞|∞} 라 바로 알 수 없다 // {∞|∞} tells nothing
> = {3 + 5/n|2 + 1/n} :: 위아래를 n으로 나눠도 값은 같다 // Divide top and bottom by n
> → {3 + 0|2 + 0} = {3|2} :: 5/n, 1/n 은 0으로 // 5/n and 1/n go to 0
* 기호 ∞ 는 1655년 영국의 월리스가 처음 썼습니다. // The sign ∞ was first used by Wallis of England in 1655.
# √ 가 든 ∞ − ∞ // ∞ − ∞ with roots
> √(n^2 + 4n) - n :: ∞ − ∞ 라 알 수 없다 // ∞ − ∞ tells nothing
> = {(n^2 + 4n) - n^2|√(n^2 + 4n) + n} :: 합을 위아래에 곱하면 (a − b)(a + b) = a² − b² // Multiply by the sum: (a − b)(a + b) = a² − b²
> = {4|√(1 + 4/n) + 1} :: 위아래를 n으로 나눈다 // Divide by n
> → {4|1 + 1} = 2 :: 4/n 이 0으로 간다 // 4/n goes to 0
* 유리화와 똑같은 요령인데 이번에는 분자의 근호를 없앱니다. // The same trick as rationalizing, only now it clears the root on top.`;
  W.h3u5 = `
# lim {sin x|x} = 1 // lim {sin x|x} = 1
@ sector
> {1|2}sin x < {1|2}x < {1|2}tan x :: 작은 삼각형 < 부채꼴 < 큰 삼각형 (반지름 1) // Small triangle < sector < big triangle (radius 1)
> 1 < {x|sin x} < {1|cos x} :: {1|2}sin x 로 나눈다 // Divide by {1|2}sin x
> cos x < {sin x|x} < 1 :: 뒤집으면 부등호도 뒤집힌다 // Flip everything
> x → 0 → cos x → 1 :: 사이에 끼어 1이 된다 // Squeezed to 1
* 이 값이 깔끔하게 1이 되는 것이 바로 라디안을 쓰는 까닭입니다. 도로 재면 π/180 이 됩니다. // The clean 1 is exactly why we use radians; in degrees it would be π/180.
# (sin x)′ = cos x // (sin x)′ = cos x
@ circlespeed
> sin(x + h) - sin x = sin x(cos h - 1) + cos x sin h :: 덧셈정리로 펼친다 // Expand with the addition formula
> ÷ h → sin x × {cos h - 1|h} + cos x × {sin h|h} :: h로 나눈다 // Divide by h
> → sin x × 0 + cos x × 1 = cos x :: 두 극한은 0과 1 // The limits are 0 and 1
> (cos x)′ = -sin x :: 같은 방법. 처음에 내려가니 − // The same way; it starts by falling, so −
* 원 위를 도는 점의 속도는 반지름에서 90° 돌아간 방향입니다. 그래서 sin은 cos로, cos는 −sin으로 바뀝니다. 코츠가 18세기 초에 이 도함수를 다루었습니다. // A point on a circle moves at 90° to the radius, turning sin into cos and cos into −sin. Cotes worked with this in the early 1700s.
# e 의 탄생과 (e^x)′ = e^x // The birth of e and (e^x)′ = e^x
@ etangent
> (1 + {1|n})^n → e = 2.718… :: 1년 이자 100%를 n번으로 쪼개 받으면 // 100% yearly interest paid in n parts
> {a^(x + h) - a^x|h} = a^x × {a^h - 1|h} :: 어떤 지수함수든 자기 자신 × 상수 // Any exponential: itself × a constant
> a = e → {e^h - 1|h} → 1 :: 그 상수가 꼭 1이 되는 밑이 e // e is the base that makes it 1
> (e^x)′ = e^x,  (a^x)′ = a^x ln a :: a = e^(ln a) 로 쓰면 뒤의 식 // Write a = e^(ln a) for the second
* 야코프 베르누이가 1683년에 복리를 연구하다 이 수를 만났고, 오일러가 e라는 이름을 붙였습니다. // Jacob Bernoulli met this number in 1683 studying compound interest; Euler named it e.
# (ln x)′ = {1|x} // (ln x)′ = {1|x}
> y = ln x → x = e^y :: 거꾸로 쓴다 // Write it the other way
> 1 = e^y × y′ :: 양쪽을 x로 미분 // Differentiate both sides in x
> y′ = {1|e^y} = {1|x} :: e^y 는 바로 x // e^y is just x
* 17세기에 생뱅상과 사라사가 쌍곡선 y = 1/x 아래의 넓이가 로그처럼 움직인다는 것을 먼저 발견했습니다. // In the 17th century Saint-Vincent and Sarasa noticed that area under y = 1/x behaves like a logarithm.
# 합성함수: f′(g(x)) g′(x) // Chain rule: f′(g(x)) g′(x)
@ gears
> {dy|dx} = {dy|du} × {du|dx} :: u = g(x). 빠르기의 배수를 곱한다 // Rates multiply
> x가 1 돌면 u는 2, u가 1 돌면 y는 3 || x turns 1, u turns 2; u turns 1, y turns 3 :: 톱니바퀴처럼 // Like gears
> y는 2 × 3 = 6 || y turns 2 × 3 = 6 :: 그래서 곱하기 // Hence the product
> f′(g(x)) × g′(x) :: 겉의 배수 × 속의 배수 // Outer rate × inner rate
* 라이프니츠가 1676년의 글에서 썼습니다. dy/dx 기호가 분수처럼 생겨서 이 규칙이 당연해 보입니다. // Leibniz used it in a 1676 note; his dy/dx looks like a fraction, which makes the rule feel natural.
# 몫의 미분 {f′g − fg′|g²} // Quotient rule {f′g − fg′|g²}
> h = {f|g} → f = hg :: 곱으로 바꾼다 // Turn it into a product
> f′ = h′g + hg′ :: 곱의 미분법 // Product rule
> h′ = {f′ - hg′|g} = {f′ - (f/g)g′|g} :: h′ 에 대해 푼다 // Solve for h′
> = {f′g - fg′|g^2} :: 위아래에 g를 곱한다 // Multiply top and bottom by g
* 라이프니츠가 1684년 첫 미적분 논문에 곱과 몫의 규칙을 함께 실었습니다. // Leibniz printed the product and quotient rules together in his first calculus paper, 1684.
# lim {eˣ − 1|x} = 1 // lim {eˣ − 1|x} = 1
> (1 + x)^(1/x) → e :: e의 뜻에서 {1|n} 자리에 x // The definition of e with x for {1|n}
> {ln(1 + x)|x} = ln (1 + x)^(1/x) → ln e = 1 :: 로그를 씌운다 // Take the logarithm
> t = e^x - 1 → x = ln(1 + t) :: 새 이름을 붙인다 // Rename
> {e^x - 1|x} = {t|ln(1 + t)} → 1 :: 앞의 극한의 역수 // The reciprocal of the last limit
* x가 아주 작을 때 e^x 가 거의 1 + x 라는 뜻입니다. 작은 이자율을 어림할 때도 씁니다. // It says e^x is almost 1 + x for tiny x, handy for estimating small interest.`;
  W.h3u6 = `
# 치환적분은 합성함수 미분을 거꾸로 // Substitution is the chain rule backwards
@ con:0
> (F(g(x)))′ = f(g(x))g′(x) :: F′ = f 일 때 // When F′ = f
> ∫ f(g(x))g′(x) dx = F(g(x)) + C :: 거꾸로 읽는다 // Read it backwards
> t = g(x) → F(t) + C = ∫ f(t) dt :: g(x)를 t로 부른 것 // Just call g(x) by the name t
> ∫ {f′(x)|f(x)} dx = ln|f(x)| + C :: t = f(x) 로 놓은 경우 // The case t = f(x)
* 라이프니츠의 dx 기호 덕분에 dt = g′(x)dx 처럼 글자를 바꾸는 것만으로 계산이 됩니다. // Thanks to Leibniz’s dx, the work is just swapping letters: dt = g′(x)dx.
# 부분적분 ∫ uv′ = uv − ∫ u′v // By parts ∫ uv′ = uv − ∫ u′v
@ con:1
> (uv)′ = u′v + uv′ :: 곱의 미분법 // Product rule
> uv = ∫ u′v dx + ∫ uv′ dx :: 양쪽을 적분 // Integrate both sides
> ∫ uv′ dx = uv - ∫ u′v dx :: 옮긴다 // Rearrange
* 영국의 테일러가 1715년에 발표했습니다. 테일러 급수의 그 테일러입니다. // Published by Brook Taylor of England in 1715: the Taylor of Taylor series.
# ∫ {1|x} dx = ln|x| + C // ∫ {1|x} dx = ln|x| + C
> x > 0 : (ln x)′ = {1|x} :: 이미 아는 것 // Already known
> x < 0 : (ln(-x))′ = {-1|-x} = {1|x} :: 합성함수의 미분 // Chain rule
> ln|x| :: 두 경우를 한 번에 쓴다 // One way to write both
* x^n 의 적분 공식은 n = −1 에서 0으로 나누게 되어 쓸 수 없습니다. 그 빈자리를 로그가 채웁니다. // The rule for x^n fails at n = −1, where it divides by 0. The logarithm fills the gap.
# 막대를 쌓아 부피 구하기 // Volume from slices
> S(x) × dx :: 두께가 dx인 얇은 조각 // A slice of thickness dx
> V = ∫[a, b] S(x) dx :: 모두 더한다 // Add them all
* 카발리에리가 1635년에 카드 더미를 비스듬히 밀어도 부피가 같다는 생각으로 설명했습니다. // Cavalieri explained it in 1635: a leaning stack of cards keeps its volume.
# sin, e^x 의 적분과 f(ax + b) // Integrals of sin, e^x and f(ax + b)
> (-cos x)′ = sin x → ∫ sin x dx = -cos x + C :: 미분표를 거꾸로 읽는다 // Read the derivative table backwards
> (sin x)′ = cos x → ∫ cos x dx = sin x + C :: 같은 방법 // The same way
> (e^x)′ = e^x → ∫ e^x dx = e^x + C :: 자기 자신 // Itself
> (F(ax + b))′ = a f(ax + b) → ∫ f(ax + b) dx = {1|a}F(ax + b) + C :: 앞에 나온 a로 나눈다 // Divide by the a that came out
* 로베르발이 1630년대에 사인 곡선 아래의 넓이를 이미 구했습니다. // Roberval had already found the area under a sine curve in the 1630s.`;
  W.h3u7 = `
# 포물선 y² = 4px // Parabola y² = 4px
@ con:0
> 초점까지 거리 = 준선까지 거리 || distance to focus = distance to directrix :: 포물선의 뜻 // The definition
> √((x - p)^2 + y^2) = x + p :: 초점 (p, 0), 준선 x = −p // Focus (p, 0), directrix x = −p
> x^2 - 2px + p^2 + y^2 = x^2 + 2px + p^2 :: 양쪽을 제곱 // Square both sides
> y^2 = 4px :: 같은 것을 지운다 // Cancel
* 아폴로니우스가 기원전 200년쯤 "원뿔곡선론"에서 이름을 붙였습니다. 나란히 들어온 빛이 초점에 모이므로 위성 안테나와 전조등에 쓰입니다. // Named by Apollonius in his Conics (about 200 BC). Parallel rays meet at the focus, so dishes and headlights use it.
# 타원과 c² = a² − b² // Ellipse and c² = a² − b²
@ ellipse
> PF + PF′ = 2a :: 두 못에 건 실의 길이가 일정 // A loop of string on two pins
> 짧은 축 끝에서 PF = PF′ = a || at the end of the short axis PF = PF′ = a :: 실이 똑같이 나뉜다 // The string splits evenly
> b^2 + c^2 = a^2 → c^2 = a^2 - b^2 :: 피타고라스 정리 // Pythagoras’ theorem
> √((x - c)^2 + y^2) + √((x + c)^2 + y^2) = 2a :: 거리로 쓴다 // Written with distances
> {x^2|a^2} + {y^2|b^2} = 1 :: 하나를 옮기고 두 번 제곱해 정리 // Move one root over, square twice, tidy
* 케플러가 1609년에 행성이 태양을 초점으로 하는 타원을 돈다고 발표했습니다. // In 1609 Kepler announced that planets move on ellipses with the Sun at a focus.
# 쌍곡선의 점근선 y = ±{b|a}x // Asymptotes y = ±{b|a}x
@ con:1
> {y^2|b^2} = {x^2|a^2} - 1 :: 식을 y에 대해 쓴다 // Solve towards y
> {y^2|x^2} = {b^2|a^2} - {b^2|x^2} :: b²을 곱하고 x²으로 나눈다 // Multiply by b², divide by x²
> x → ∞ → {y|x} → ±{b|a} :: 뒤의 항이 0으로 간다 // The last term dies away
> c^2 = a^2 + b^2 :: ∣PF − PF′∣ = 2a 를 타원처럼 정리하면 // From ∣PF − PF′∣ = 2a, as for the ellipse
* 두 곳에서 온 신호의 시간 차이로 자리를 찾는 항법이 쌍곡선을 씁니다. // Navigation by the time difference of two signals uses hyperbolas.
# 접선 y₁y = 2p(x + x₁) // Tangent y₁y = 2p(x + x₁)
> 2y y′ = 4p → y′ = {2p|y₁} :: y² = 4px 를 미분 // Differentiate y² = 4px
> y - y₁ = {2p|y₁}(x - x₁) :: 점 (x₁, y₁)을 지난다 // Through (x₁, y₁)
> y₁y - y₁^2 = 2p(x - x₁) :: y₁을 곱한다 // Multiply by y₁
> y₁y = 2p(x + x₁) :: y₁² = 4px₁ 을 넣는다 // Put y₁² = 4px₁
* y²을 y₁y 로, 2x를 x + x₁로 하나씩 바꾸면 되는 규칙은 타원에서도 똑같이 통합니다. // Swap y² for y₁y and 2x for x + x₁; the same swap works for ellipses.
# 타원의 접선 {x₁x|a²} + {y₁y|b²} = 1 // Tangent to an ellipse
> {2x|a^2} + {2y y′|b^2} = 0 :: 타원의 식을 미분 // Differentiate the ellipse
> y′ = -{b^2 x₁|a^2 y₁} :: 점 (x₁, y₁)에서의 기울기 // Slope at (x₁, y₁)
> {x₁(x - x₁)|a^2} + {y₁(y - y₁)|b^2} = 0 :: 접선의 식에 넣고 정리 // Put it in the tangent line and tidy
> {x₁x|a^2} + {y₁y|b^2} = {x₁^2|a^2} + {y₁^2|b^2} = 1 :: 점이 타원 위에 있다 // The point is on the ellipse
* 타원의 한 초점에서 나온 소리는 접선에 튕겨 다른 초점으로 모입니다. 속삭이는 방이 이 원리입니다. // Sound from one focus bounces off the tangent to the other focus: that is how whispering galleries work.`;
  W.h3u8 = `
# 정사영 S′ = S cos θ // Projection S′ = S cos θ
@ con:0
> 접히는 선과 나란한 길이는 그대로 || lengths along the fold stay the same :: 기울지 않았다 // They are not tilted
> 기운 방향의 길이 l → l cos θ || tilted lengths l → l cos θ :: 직각삼각형의 밑변 // Base of a right triangle
> S′ = S cos θ :: 한 방향만 cos θ 배 // Only one direction shrinks
* 투시와 그림자 연구에서 자랐고, 1795년쯤 몽주가 입체를 평면에 그리는 화법기하학으로 정리했습니다. 처음에는 군사 비밀이었습니다. // It grew from the study of shadows; Monge turned drawing solids on paper into a science around 1795, at first a military secret.
# 공간에서의 거리 // Distance in space
@ box
> e^2 = Δx^2 + Δy^2 :: 바닥에서 피타고라스 // Pythagoras on the floor
> d^2 = e^2 + Δz^2 :: 세운 삼각형에서 한 번 더 // Once more, standing up
> d = √(Δx^2 + Δy^2 + Δz^2) :: 두 식을 합친다 // Combine them
> (x - a)^2 + (y - b)^2 + (z - c)^2 = r^2 :: 중심에서 거리가 늘 r이면 구 // Always r from the centre: a sphere
* 좌표를 세 개 쓰는 공간 기하는 18세기에 클레로와 오일러가 발전시켰습니다. // Geometry with three coordinates was developed by Clairaut and Euler in the 18th century.
# 삼수선의 정리 // Three perpendiculars theorem
@ perp3
> PO ⊥ α → PO ⊥ l :: 평면에 수직이면 그 위의 모든 직선에 수직 // Perpendicular to the plane, so to every line in it
> OH ⊥ l :: 주어진 것 // Given
> l ⊥ (평면 POH) || l ⊥ plane POH :: 만나는 두 직선 PO, OH에 모두 수직 // Perpendicular to two crossing lines
> PH ⊥ l :: PH는 그 평면 위에 있다 // PH lies in that plane
* 공간의 수직에 대한 성질은 "원론" 11권에서 시작합니다. // Perpendiculars in space begin in Book XI of the Elements.`;
  W.h3u9 = `
# 벡터의 덧셈 // Adding vectors
@ con:0
> a = (a₁, a₂) :: 오른쪽으로 a₁, 위로 a₂ // a₁ across, a₂ up
> 이어서 b = (b₁, b₂) || then b = (b₁, b₂) :: 이어 걷는다 // Keep walking
> a + b = (a₁ + b₁, a₂ + b₂) :: 가로끼리, 세로끼리 더한 것 // Across with across, up with up
* 뉴턴이 1687년 "프린키피아"에서 두 힘을 평행사변형으로 합쳤고, 벡터라는 말은 1840년대에 해밀턴이 썼습니다. // Newton added forces with a parallelogram in the Principia (1687); Hamilton coined the word vector in the 1840s.
# a·b = |a||b|cos θ = a₁b₁ + a₂b₂ // a·b = |a||b|cos θ = a₁b₁ + a₂b₂
@ dot
> |a - b|^2 = |a|^2 + |b|^2 - 2|a||b|cos θ :: 코사인법칙 // Law of cosines
> |a - b|^2 = (a₁ - b₁)^2 + (a₂ - b₂)^2 :: 성분으로 쓴다 // In components
> = |a|^2 + |b|^2 - 2(a₁b₁ + a₂b₂) :: 펼친다 // Expand
> |a||b|cos θ = a₁b₁ + a₂b₂ :: 두 식을 견준다 // Compare the two
> θ = 90° → a·b = 0 :: cos 90° = 0. 수직을 알아내는 방법 // The test for right angles
* 일의 양(힘 × 움직인 거리)이 바로 내적입니다. 1880년대에 미국의 기브스와 영국의 헤비사이드가 지금 꼴로 정리했습니다. // Work (force × distance moved) is a dot product. Gibbs and Heaviside gave it its present form in the 1880s.
# 직선 n·(p − a) = 0 // Line n·(p − a) = 0
> p - a :: 직선 위에서 A에서 P로 가는 벡터 // The vector from A to P along the line
> n ⊥ (p - a) :: n은 직선에 수직인 벡터 // n is perpendicular to the line
> n·(p - a) = 0 :: 수직이면 내적이 0 // Perpendicular means dot product 0
> n₁(x - a₁) + n₂(y - a₂) = 0 :: 성분으로 쓰면 직선의 식 // In components: the equation of a line
* 그래서 ax + by + c = 0 의 (a, b)는 언제나 직선에 수직인 벡터입니다. // So in ax + by + c = 0 the pair (a, b) is always perpendicular to the line.
# 벡터의 크기 // Length of a vector
> a = (a₁, a₂) :: 옆으로 a₁, 위로 a₂ // a₁ across, a₂ up
> |a|^2 = a₁^2 + a₂^2 :: 피타고라스 정리 // Pythagoras’ theorem
> AB = OB - OA :: A에서 O로 돌아갔다가 B로 간다 // Go back from A to O, then on to B
> b = ka :: 방향이 같거나 반대면 길이만 k배 // Same or opposite direction: only the length changes
* 화살표에 크기와 방향을 함께 담는 생각은 배의 항해와 힘의 계산에서 자랐습니다. // Arrows carrying both size and direction grew out of navigation and the study of forces.`;

  W.ap1 = `
# 음함수의 미분 // Implicit differentiation
@ con:0
> y = y(x) :: y도 x를 따라 움직이는 함수 // y is itself a function of x
> (y^n)′ = n y^(n - 1) × y′ :: 합성함수의 미분 // Chain rule
> x^2 + y^2 = 25 → 2x + 2y y′ = 0 :: 양쪽을 미분 // Differentiate both sides
> y′ = -{x|y} :: 반지름의 기울기 {y|x} 와 곱하면 −1, 곧 수직 // Times the radius slope {y|x} it is −1: perpendicular
* 데카르트가 1638년 페르마에게 "이 곡선의 접선을 구해 보라"며 x³ + y³ = 3axy 를 냈고, 페르마는 바로 풀었습니다. // In 1638 Descartes challenged Fermat to find tangents to x³ + y³ = 3axy, and Fermat did.
# 역함수의 미분 {1|f′(a)} // Inverse derivative {1|f′(a)}
@ con:1
> f(f^(-1)(x)) = x :: 갔다가 돌아오면 제자리 // There and back again
> f′(f^(-1)(x)) × (f^(-1))′(x) = 1 :: 양쪽을 미분 // Differentiate both sides
> (f^(-1))′(b) = {1|f′(a)} :: x = b 이면 f⁻¹(b) = a // At x = b, f⁻¹(b) = a
* 거울 y = x 에 비추면 가로와 세로가 바뀌어 기울기가 뒤집히는 것과 같은 말입니다. // It says what the mirror y = x shows: across and up swap, so the slope flips.
# (arctan x)′ = {1|1 + x²}, (arcsin x)′ // (arctan x)′ = {1|1 + x²}, (arcsin x)′
@ arctri
> y = arctan x → tan y = x :: 거꾸로 쓴다 // Write it backwards
> {1|cos^2 y} × y′ = 1 → y′ = cos^2 y :: 양쪽을 미분 // Differentiate
> cos^2 y = {1|1 + x^2} :: 밑변 1, 높이 x 인 삼각형의 빗변은 √(1 + x²) // Legs 1 and x, hypotenuse √(1 + x²)
> y = arcsin x → y′ = {1|cos y} = {1|√(1 - x^2)} :: 빗변 1, 높이 x // Hypotenuse 1, height x
* 인도의 마다바(14세기)와 스코틀랜드의 그레고리(1671)가 이것으로 arctan의 급수를 얻었고, x = 1 을 넣어 π/4 = 1 − 1/3 + 1/5 − … 를 찾았습니다. // Madhava of India (14th century) and Gregory of Scotland (1671) found the arctan series; at x = 1 it gives π/4 = 1 − 1/3 + 1/5 − ….
# (xy)′ = y + xy′ // (xy)′ = y + xy′
> (fg)′ = f′g + fg′ :: 곱의 미분법 // Product rule
> f = x → f′ = 1 :: x를 x로 미분 // x in terms of x
> g = y → g′ = y′ :: y는 x의 함수 // y is a function of x
> (xy)′ = 1 × y + x × y′ :: 넣는다 // Substitute
* 1을 빼먹고 y′ 만 쓰는 실수가 많습니다. 직사각형의 두 변이 함께 자란다고 생각하면 띠가 두 개입니다. // People often forget one half. Think of a rectangle whose two sides both grow: there are two strips.`;
  W.ap2 = `
# 관련 변화율 // Related rates
@ con:0
> A = πr^2 :: 늘 성립하는 식 // Always true
> A(t) = π(r(t))^2 :: 두 양 모두 시간의 함수 // Both depend on time
> {dA|dt} = 2πr × {dr|dt} :: 합성함수의 미분 // Chain rule
> 늘어난 띠 = 둘레 2πr × 두께 || new ring = rim 2πr × thickness :: 그림으로도 같은 답 // The picture agrees
* 뉴턴은 변하는 양을 "흐르는 양", 그 빠르기를 "유율"이라 부르며 미적분을 처음부터 이렇게 생각했습니다. // Newton thought of calculus this way from the start, calling quantities “fluents” and their rates “fluxions”.
# 로피탈 정리 // L’Hospital’s Rule
@ con:1
> f(a) = 0,  g(a) = 0 :: {0|0} 꼴 // The {0|0} form
> {f(x)|g(x)} = {f(x) - f(a)|g(x) - g(a)} :: 0을 빼도 같다 // Subtracting 0 changes nothing
> = {(f(x) - f(a)) / (x - a)|(g(x) - g(a)) / (x - a)} :: 위아래를 x − a 로 나눈다 // Divide both by x − a
> → {f′(a)|g′(a)} :: x → a 이면 미분계수 (g′(a)가 0이 아닐 때) // These are derivatives (when g′(a) is not 0)
* 1696년 로피탈이 쓴 첫 미적분 교과서에 실렸지만, 사실은 돈을 주고 배운 스승 요한 베르누이가 발견했습니다. // It appeared in L’Hospital’s 1696 book, the first calculus textbook, but was found by Johann Bernoulli, whom he paid for lessons.
# 선형 근사 // Linear approximation
@ key:4
> f′(a) ≈ {f(x) - f(a)|x - a} :: x가 a에 가까우면 // When x is near a
> f(x) ≈ f(a) + f′(a)(x - a) :: 곱하고 옮긴다 // Multiply and move
> √(4.1) ≈ 2 + {1|4} × 0.1 = 2.025 :: a = 4 // With a = 4
* 테일러 급수의 첫 두 항입니다. 뉴턴은 이 생각을 되풀이해 방정식의 근을 구했습니다. // These are the first two terms of a Taylor series. Newton repeated the idea to solve equations.`;
  W.ap3 = `
# y′ = ky 의 해는 Ae^(kt) // y′ = ky gives Ae^(kt)
@ con:1
> {1|y} dy = k dt :: y는 왼쪽, t는 오른쪽 // y left, t right
> ln|y| = kt + C :: 양쪽을 적분 // Integrate both sides
> |y| = e^(kt + C) = e^(C) × e^(kt) :: 로그를 푼다 // Undo the logarithm
> y = Ae^(kt),  y(0) = A :: 부호까지 합쳐 A라고 쓴다 // Fold the sign and e^(C) into A
* 맬서스가 1798년에 인구가 이렇게 는다고 주장했습니다. 방사성 원소도 이 식으로 줄어서 유물의 나이를 잴 수 있습니다. // Malthus claimed in 1798 that population grows this way. Radioactive decay follows it too, which is how old objects are dated.
# 변수분리가 되는 까닭 // Why separation works
@ con:0
> {dy|dx} = {x|y} → y × y′ = x :: y를 곱한다 // Multiply by y
> ∫ y y′ dx = ∫ x dx :: 양쪽을 x로 적분 // Integrate both in x
> ∫ y dy = ∫ x dx :: 치환적분: y′ dx = dy // Substitution: y′ dx = dy
> {y^2|2} = {x^2|2} + C :: 완성 // Done
* 라이프니츠가 1691년에 이 방법을 알렸습니다. dy와 dx를 나누어 옮기는 것은 치환적분을 짧게 쓴 것입니다. // Leibniz announced it in 1691. Moving dy and dx apart is shorthand for substitution.
# 로지스틱 {dy|dt} = ky(1 − {y|M}) // Logistic {dy|dt} = ky(1 − {y|M})
@ key:5
> y 가 작으면 1 - {y|M} ≈ 1 || small y: 1 - {y|M} ≈ 1 :: 처음에는 y′ = ky 처럼 는다 // At first it grows like y′ = ky
> y = M → y′ = 0 :: 자리가 다 차면 멈춘다 // It stops when full
> ky(1 - {y|M}) = -{k|M}(y - {M|2})^2 + {kM|4} :: 완전제곱식 // Complete the square
> y = {M|2} 에서 가장 빠름 || fastest at y = {M|2} :: 꼭짓점 // The vertex
* 벨기에의 페르휠스트가 1838년에 먹이와 땅에는 한계가 있다며 맬서스의 식을 고쳤습니다. // Verhulst of Belgium corrected Malthus in 1838: food and land have limits.
# 오일러 방법 // Euler’s method
@ key:4
> y′ ≈ {y(x + h) - y(x)|h} :: 미분의 뜻에서 h를 작은 수로 // The derivative with a small h
> y(x + h) ≈ y(x) + y′ × h :: 곱하고 옮긴다 // Rearrange
> 되풀이 || repeat :: 한 걸음마다 기울기를 새로 잰다 // Measure the slope again at each step
* 오일러가 1768년 책에 실었습니다. 지금도 컴퓨터는 이 방법을 다듬어 날씨와 우주선의 길을 계산합니다. // Published by Euler in 1768. Refined versions still compute weather and spacecraft paths.`;
  W.ap4 = `
# 평균값 {1|b − a}∫ f(x) dx // Average value {1|b − a}∫ f(x) dx
@ con:0
> {f(x₁) + … + f(xₙ)|n} :: 고르게 뽑은 n곳의 높이 평균 // Average the height at n even spots
> n = {b - a|Δx} :: 칸의 너비가 Δx // Each step is Δx wide
> = {1|b - a} × (f(x₁) + … + f(xₙ))Δx :: 바꿔 넣는다 // Substitute
> → {1|b - a} ∫[a, b] f(x) dx :: n → ∞ 이면 합이 적분이 된다 // As n → ∞ the sum becomes an integral
* 하루 평균 기온처럼 끊임없이 변하는 것의 평균을 구할 때 쓰입니다. 코시가 1820년대에 적분과 함께 다루었습니다. // It averages things that change nonstop, like temperature. Cauchy treated it with the integral in the 1820s.
# 원판과 구멍 난 원판 // Discs and washers
@ con:1
> πr^2 × dx :: 얇은 동전 하나의 부피 // Volume of one thin coin
> V = π ∫[a, b] r^2 dx :: 동전을 모두 더한다 // Add all the coins
> πR^2 - πr^2 :: 구멍이 있으면 안쪽 원을 뺀다 // With a hole, subtract the inner circle
> V = π ∫[a, b] (R^2 - r^2) dx :: 완성 // Done
* 케플러가 1615년에 포도주 통의 부피를 얇은 조각으로 재는 책을 썼습니다. 장사꾼이 통을 재는 방법이 미덥지 않았기 때문이라고 합니다. // Kepler wrote a book in 1615 on finding the volume of wine barrels by thin slices, reportedly unconvinced by a merchant’s way of measuring.
# 공으로 확인하기: {4|3}πr³ // Check on a ball: {4|3}πr³
@ ball
> y^2 = r^2 - x^2 :: 원의 식 // Circle equation
> V = π ∫[-r, r] (r^2 - x^2) dx :: 돌리면 공 // Spin it to get a ball
> = π(2r^3 - {2r^3|3}) = {4|3}πr^3 :: 중학교 공식이 나왔다 // The formula from middle school
* 아르키메데스가 저울과 상상력으로 찾은 답을 적분으로는 세 줄에 얻습니다. // What Archimedes found with a balance and imagination takes three lines with integrals.
# 평균 높이가 되는 곳 f(c)가 꼭 있다 // Somewhere f(c) equals the average
@ con:0
> 최솟값 ≤ 평균 ≤ 최댓값 || minimum ≤ average ≤ maximum :: 평균은 그 사이에 있다 // An average lies in between
> f 는 연속 || f is continuous :: 끊기지 않고 최솟값에서 최댓값까지 간다 // It travels from one to the other without a break
> f(c) = {1|b - a} ∫[a, b] f(x) dx :: 사잇값 정리로 평균을 꼭 지난다 // By the in-between theorem it must pass the average
* 고속도로에서 평균 시속 100 km로 갔다면 정확히 100 km인 순간이 꼭 있었다는 말과 같습니다. // If you averaged 100 km/h, at some instant you were doing exactly 100.`;
  W.ap5 = `
# 부분분수 // Partial fractions
@ con:0
> {1|x + a} - {1|x + b} = {(x + b) - (x + a)|(x + a)(x + b)} :: 거꾸로 통분해 본다 // Combine them first
> = {b - a|(x + a)(x + b)} :: x가 사라진다 // x cancels
> {1|(x + a)(x + b)} = {1|b - a}({1|x + a} - {1|x + b}) :: b − a 로 나눈다 // Divide by b − a
* 1702년에 라이프니츠와 요한 베르누이가 각각 적분을 하려고 만들었습니다. // Found in 1702 by Leibniz and by Johann Bernoulli, each trying to integrate fractions.
# 가리기 방법이 되는 까닭 // Why cover-up works
@ key:1
> {5x + 1|(x - 1)(x + 2)} = {A|x - 1} + {B|x + 2} :: 이렇게 나뉜다고 하자 // Suppose it splits like this
> 5x + 1 = A(x + 2) + B(x - 1) :: 분모를 곱한다 // Multiply out the denominator
> x = 1 → 6 = 3A :: B의 짝이 0이 되어 사라진다 // B’s factor becomes 0
> x = -2 → -9 = -3B :: 이번에는 A가 사라진다 // Now A disappears
* 영국의 전기공학자 헤비사이드가 19세기 말에 회로 계산에 즐겨 써서 헤비사이드의 방법이라고 합니다. // Named after Heaviside, the English engineer who used it on circuits in the late 1800s.
# ∫[1, ∞] {1|x^p} dx = {1|p − 1} // ∫[1, ∞] {1|x^p} dx = {1|p − 1}
@ key:4
> ∫[1, t] x^(-p) dx = {t^(1 - p) - 1|1 - p} :: p가 1이 아닐 때 // When p is not 1
> p > 1 → t^(1 - p) → 0 → {1|p - 1} :: 지수가 음수라 사라진다 // Negative power: it vanishes
> p < 1 → t^(1 - p) → ∞ :: 지수가 양수라 커진다 // Positive power: it grows
> p = 1 → ln t → ∞ :: 느리지만 끝없이 // Slowly, but without end
* 1641년쯤 토리첼리가 y = 1/x 을 돌린 끝없이 긴 나팔의 부피가 유한하다는 것을 보여 모두를 놀라게 했습니다. "가브리엘의 뿔"입니다. // Around 1641 Torricelli stunned people by showing that the endless horn from y = 1/x has finite volume: Gabriel’s Horn.
# 끝없이 높은 곳의 넓이 ∫[0, 1] {1|√(x)} dx = 2 // A finite area under an endless wall
> ∫[t, 1] x^(-1/2) dx = [2√(x)]⟨t, 1⟩ :: 0 대신 조금 떨어진 t에서 시작 // Start at t, a little away from 0
> = 2 - 2√(t) :: 넣고 뺀다 // Substitute
> t → 0 → 2 :: 벽은 끝없이 높지만 아주 얇다 // The wall is endlessly high but very thin
* 이렇게 문제되는 끝을 극한으로 바꾸는 방법은 1820년대에 코시가 정리했습니다. // Replacing the troublesome end by a limit was set out by Cauchy in the 1820s.`;
  W.ap6 = `
# {dy|dx} = {dy/dt|dx/dt} // {dy|dx} = {dy/dt|dx/dt}
@ key:1
> {dy|dt} = {dy|dx} × {dx|dt} :: 합성함수의 미분 // Chain rule
> {dy|dx} = {dy/dt|dx/dt} :: dx/dt 로 나눈다 (0이 아닐 때) // Divide by dx/dt when it is not 0
> {d|dx}({dy|dx}) = {d|dt}({dy|dx}) ÷ {dx|dt} :: 두 번째 미분도 같은 방법 // The second derivative works the same way
* 굴러가는 바퀴의 한 점이 그리는 사이클로이드가 매개변수의 스타였습니다. 1696년 베르누이의 "가장 빨리 미끄러지는 길" 문제의 답이기도 합니다. // The star was the cycloid, traced by a point on a rolling wheel. It also solved Bernoulli’s 1696 puzzle of the fastest slide.
# 속력과 곡선의 길이 // Speed and arc length
@ key:2
> Δs^2 ≈ Δx^2 + Δy^2 :: 짧은 조각은 거의 곧은 선 // A short piece is almost straight
> {Δs|Δt} ≈ √((Δx/Δt)^2 + (Δy/Δt)^2) :: Δt로 나눈다 // Divide by Δt
> 속력 = √((dx/dt)^2 + (dy/dt)^2) || speed = √((dx/dt)^2 + (dy/dt)^2) :: Δt → 0
> L = ∫ 속력 dt || L = ∫ speed dt :: 속력 × 시간을 모두 더한다 // Add up speed × time
* 데카르트는 굽은 선의 길이는 정확히 알 수 없다고 했지만, 1657년 닐이 한 곡선의 길이를 정확히 구해 뒤집었습니다. // Descartes thought curved lengths could never be known exactly; in 1657 Neile found one and proved him wrong.
# 극좌표와 넓이 {1|2}∫ r² dθ // Polar area {1|2}∫ r² dθ
@ con:1
> x = r cos θ,  y = r sin θ :: 직각삼각형에서 읽는다 // Read from the right triangle
> 얇은 조각 = {1|2}r^2 dθ || thin slice = {1|2}r^2 dθ :: 부채꼴의 넓이 // Area of a sector
> S = {1|2} ∫[α, β] r^2 dθ :: 모두 더한다 // Add them all
* 뉴턴과 야코프 베르누이(1691)가 썼습니다. 베르누이는 스스로 닮은 소용돌이를 사랑해 묘비에 새겨 달라고 했습니다. // Used by Newton and Jacob Bernoulli (1691). Bernoulli loved the self-similar spiral so much that he asked for it on his tomb.`;
  W.ap7 = `
# ∑ {1|n} 은 발산한다 // ∑ {1|n} diverges
@ harmonic
> {1|3} + {1|4} > {1|4} + {1|4} = {1|2} :: 2개씩 // Two terms
> {1|5} + {1|6} + {1|7} + {1|8} > 4 × {1|8} = {1|2} :: 4개씩 // Four terms
> 1 + {1|2} + {1|2} + {1|2} + … → ∞ :: {1|2} 이 끝없이 나온다 // Halves keep coming
* 프랑스의 오렘이 1350년쯤 찾은 증명입니다. 아주 느려서 항을 100만 개 더해도 14.4 정도입니다. // Found by Oresme of France around 1350. It is very slow: a million terms give only about 14.4.
# p-급수는 p > 1 일 때 수렴 // p-series converge for p > 1
@ con:0
> {1|2^p} + {1|3^p} + … < ∫[1, ∞] {1|x^p} dx :: 막대가 모두 곡선 아래에 들어간다 // The bars fit under the curve
> = {1|p - 1} :: 이상적분의 값 // The improper integral
> 합 < 1 + {1|p - 1} || sum < 1 + {1|p - 1} :: 넘지 못하는 벽이 있으니 수렴 // There is a ceiling, so it converges
* 오일러가 1734년에 ∑ 1/n² = π²/6 임을 밝혀 유명해졌습니다. 원이 없는데 π가 나왔으니까요. // Euler became famous in 1734 by showing ∑ 1/n² = π²/6: π with no circle in sight.
# 비판정법 // Ratio test
@ key:3
> |aₙ₊₁| ≈ L|aₙ| :: 뒤로 갈수록 거의 L배씩 // Far out, each term is about L times the last
> |aₙ| ≈ C × L^n :: 등비급수와 닮았다 // It looks geometric
> L < 1 → 수렴,  L > 1 → 발산 || L < 1 → converges,  L > 1 → diverges :: 등비급수의 규칙 그대로 // Just like a geometric series
> |{x^(n + 1)|x^n}| = |x| < 1 → R = 1 :: 거듭제곱급수에 쓰면 수렴 반지름 // Used on a power series it gives the radius
* 달랑베르(1768)와 코시(1821)가 만들었습니다. // Due to d’Alembert (1768) and Cauchy (1821).
# 교대급수 // Alternating series
@ key:4
> S₂ < S₄ < S₆ < … :: 짝수 번째 합은 올라간다 // Even sums climb
> S₁ > S₃ > S₅ > … :: 홀수 번째 합은 내려간다 // Odd sums fall
> S₂ₙ₊₁ - S₂ₙ = a₂ₙ₊₁ → 0 :: 틈이 0이 되어 한 점에서 만난다 // The gap closes, so they meet
* 라이프니츠가 1700년대 초에 증명했습니다. 리만은 1854년에, 이런 급수 가운데는 더하는 순서를 바꾸면 합이 달라지는 것이 있음을 보였습니다. // Leibniz proved it in the early 1700s. In 1854 Riemann showed that for some of these, changing the order changes the sum.
# 비교판정과 발산판정 // Comparison test and nth-term test
> aₙ = Sₙ - Sₙ₋₁ → S - S = 0 :: 합이 S로 수렴하면 항은 0으로 가야 한다 // If the sums settle at S, the terms must go to 0
> aₙ 이 0으로 안 가면 발산 || aₙ does not go to 0 → diverges :: 위의 말의 대우 // The contrapositive
> 0 < {1|n^2 + 1} < {1|n^2} :: 아는 급수와 견준다 // Compare with one you know
> ∑ {1|n^2} 이 수렴 → 더 작은 쪽도 수렴 || ∑ {1|n^2} converges → so does the smaller one :: 늘기만 하는데 넘지 못할 벽이 있다 // It only grows, yet it has a ceiling
* 거꾸로는 틀립니다. {1|n} 은 0으로 가지만 합은 발산합니다. // The reverse is false: {1|n} goes to 0, yet its sum diverges.`;
  W.ap8 = `
# 테일러 계수 f⁽ⁿ⁾(0) ÷ n! // Taylor coefficients f⁽ⁿ⁾(0) ÷ n!
@ con:0
> f(x) = c₀ + c₁x + c₂x^2 + c₃x^3 + … :: 끝없는 다항식이라고 하자 // Suppose f is an endless polynomial
> f(0) = c₀ :: x = 0 이면 나머지는 0 // At x = 0 the rest vanish
> f′(0) = c₁,  f″(0) = 2c₂,  f‴(0) = 3 × 2 × c₃ :: 미분하고 0을 넣기를 되풀이 // Differentiate, put 0, repeat
> cₙ = {f⁽ⁿ⁾(0)|n!} :: n번 미분하면 n! 이 앞에 쌓인다 // n derivatives pile up n!
* 테일러가 1715년에 발표했습니다. 그보다 300년쯤 앞서 인도 케랄라의 마다바 학파가 sin과 cos의 급수를 알고 있었습니다. // Published by Taylor in 1715. Some 300 years earlier Madhava’s school in Kerala, India, knew the series for sin and cos.
# e^x, sin x, cos x 의 급수 // Series for e^x, sin x, cos x
@ con:1
> e^x : 1, 1, 1, 1, … :: 몇 번을 미분해도 e^0 = 1 // Every derivative at 0 is 1
> sin x : 0, 1, 0, -1, … :: sin → cos → −sin → −cos 에 0을 넣는다 // Put 0 in sin → cos → −sin → −cos
> cos x : 1, 0, -1, 0, … :: 한 칸 밀린 모양 // Shifted by one
> n! 로 나누면 세 급수 || divide by n! for the three series :: 0인 항은 빠진다 // The zero terms drop out
* 오일러는 x에 ix를 넣어 e^(ix) = cos x + i sin x 를 얻었고, x = π 이면 e^(iπ) + 1 = 0 이라는 유명한 식이 됩니다. // Euler put ix for x and found e^(ix) = cos x + i sin x; at x = π this is the famous e^(iπ) + 1 = 0.
# ln(1 + x) 의 급수 // Series for ln(1 + x)
> {1|1 + x} = 1 - x + x^2 - x^3 + … :: 첫 항 1, 공비 −x 인 등비급수 // Geometric with first term 1 and ratio −x
> ln(1 + x) = x - {x^2|2} + {x^3|3} - … :: 항마다 적분 // Integrate term by term
> x = 0 → C = 0 :: ln 1 = 0
* 메르카토르가 1668년에 발표했습니다. 로그표를 만드는 고된 일이 이 식 덕분에 쉬워졌습니다. // Published by Nicholas Mercator in 1668; it made the hard labour of log tables much easier.
# 오차는 처음 버린 항보다 작다 // Error below the first dropped term
@ key:4
> S - Sₙ = ±(a₁ - a₂ + a₃ - …) :: 버린 항들의 합, a₁이 처음 버린 항 // The dropped terms, a₁ the first of them
> a₁ - (a₂ - a₃) - … < a₁ :: 괄호 안이 모두 양수 // Each bracket is positive
> |오차| < a₁ || |error| < a₁ :: 항이 줄어드는 교대급수일 때 // For alternating series with shrinking terms
* 계산기가 sin 값을 낼 때도 이렇게 오차를 따져 몇 항까지 더할지 정합니다. // Calculators and computers rely on error bounds like this to know when an answer is good enough.`;
})(typeof window !== 'undefined' ? window : globalThis);
