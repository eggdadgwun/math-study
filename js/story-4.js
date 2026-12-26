/* 고1 공식의 유도 과정과 기원 이야기. 형식은 story-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.h1u1 = `
# 나머지정리: 나머지 = f(a) // Remainder theorem: remainder = f(a)
@ con:0
> 17 = 5 × 3 + 2 :: 수의 나눗셈을 곱셈으로 쓴 검산식부터 떠올린다 // Start from division of numbers written as a check
> f(x) = (x - a)Q(x) + R :: 다항식도 똑같다. 몫을 Q(x), 나머지를 R이라고 한다 // The same for polynomials, with quotient Q(x) and remainder R
> R은 수 || R is a number :: 나머지는 일차식 x − a 보다 차수가 낮아야 하므로 // Its degree must be below that of x − a
> f(a) = (a - a)Q(a) + R :: 이 식은 모든 x에서 참이므로 x에 a를 넣어도 된다 // The line is true for every x, so x = a is allowed
> f(a) = 0 × Q(a) + R :: a − a = 0
> f(a) = 0 + R :: 0에 무엇을 곱해도 0. 몫을 몰라도 된다! // Zero times anything is 0, so the quotient need not be known!
> R = f(a) :: 나머지정리 완성 // The remainder theorem
> f(a) = 0 → R = 0 :: 넣어서 0이 되면 나머지가 없다 // If the value is 0 there is no remainder
> f(x) = (x - a)Q(x) :: 그러니까 x − a 가 인수이다 (인수정리) // So x − a is a factor: the factor theorem
& 늦잠꾸러기 데카르트 // Descartes, who loved to sleep in
* 몸이 약했던 데카르트는 학교에서 특별히 늦잠을 허락받았대요. 침대에 누워 생각하는 버릇은 평생 갔고, 그 침대에서 수학 아이디어가 많이 나왔다고 전해져요. // Descartes was a sickly boy, and his school is said to have let him sleep late. Thinking in bed became a lifelong habit, and many ideas are said to have come to him there.
* 1637년 그는 "기하학"에 이렇게 적었어요. "a가 방정식의 근이면, 그 식은 x − a 로 나누어떨어진다." 바로 인수정리예요. 근을 하나 찾을 때마다 식이 한 단계 쉬워진다는 뜻이지요. // In 1637 he wrote in his Geometry that if a is a root, the polynomial can be divided by x − a. That is the factor theorem: each root you find makes the equation one step easier.
* 미지수를 x로, 아는 수를 a, b, c로 쓰는 습관도 이 책에서 퍼졌어요. 우리가 x를 구하느라 고생하는 데는 데카르트의 책임이 조금 있답니다! // The habit of writing unknowns as x and known numbers as a, b, c also spread from this book. So Descartes is a little to blame for all your hunting for x!
# (a + b)³ // (a + b)³
> (a + b)^3 = (a + b)(a + b)^2 :: 세 번 곱하는 것을 하나와 둘로 나눈다 // Split three factors into one and two
> = (a + b)(a^2 + 2ab + b^2) :: 중학교에서 배운 제곱 공식 // The square formula from middle school
> = a(a^2 + 2ab + b^2) + b(a^2 + 2ab + b^2) :: a로 한 번, b로 한 번 나누어 곱한다 // Multiply once by a, once by b
> = a^3 + 2a^2 b + ab^2 + b(a^2 + 2ab + b^2) :: 앞 괄호를 푼다 // Expand the first bracket
> = a^3 + 2a^2 b + ab^2 + a^2 b + 2ab^2 + b^3 :: 뒤 괄호를 푼다 // Expand the second
> = a^3 + 3a^2 b + ab^2 + 2ab^2 + b^3 :: a^2 b 가 2개와 1개, 모두 3개 // 2 and 1 make 3 of a^2 b
> = a^3 + 3a^2 b + 3ab^2 + b^3 :: ab^2 도 1개와 2개, 모두 3개 // 1 and 2 make 3 of ab^2
> a^3 + b^3 = (a + b)^3 - 3a^2 b - 3ab^2 :: 가운데 두 항을 반대쪽으로 옮긴다 // Move the two middle terms across
> = (a + b)^3 - 3ab(a + b) :: 공통인 −3ab 로 묶는다 // Take out −3ab
> = (a + b)((a + b)^2 - 3ab) :: 이번에는 a + b 로 묶는다 // Now take out a + b
> = (a + b)(a^2 + 2ab + b^2 - 3ab) :: 제곱을 푼다 // Expand the square
> = (a + b)(a^2 - ab + b^2) :: 2ab − 3ab = −ab. 세제곱의 합 공식까지 완성! // 2ab − 3ab = −ab, and the sum of cubes is done too!
& 비밀을 둘러싼 수학 결투 // A mathematical duel over a secret
* 1535년 이탈리아. 수학자들은 문제를 주고받으며 시합을 했어요. 말더듬이라는 뜻의 별명을 가진 타르탈리아는 삼차방정식 푸는 비법을 알아내 상대를 완전히 이겼지요. // Italy, 1535. Mathematicians fought duels with problems. Tartaglia, whose nickname means “stammerer”, had found how to solve cubics and beat his rival completely.
* 의사이자 도박사였던 카르다노가 졸라 댔어요. "비밀을 꼭 지킬 테니 알려 주시오!" 타르탈리아는 시로 바꾸어 알려 주었는데, 1545년 카르다노가 책에 실어 버렸어요. 누가 처음인지를 두고 큰 싸움이 났지요. // Cardano, doctor and gambler, begged for the secret and promised to keep it. Tartaglia told it in the form of a poem. In 1545 Cardano printed it in a book, and a great quarrel broke out.
* 그 책에서 카르다노가 풀이를 설명한 그림이 바로 정육면체를 여덟 조각으로 자른 (a + b)³ 그림이에요. 큰 정육면체 하나, 작은 정육면체 하나, 납작한 것 셋, 길쭉한 것 셋! // The picture he used there was a cube cut into eight blocks, our (a + b)³: one big cube, one small cube, three flat slabs and three long bars!
# a² + b² = (a + b)² − 2ab // a² + b² = (a + b)² − 2ab
@ con:1
> (a + b)^2 = (a + b)(a + b) :: 한 변이 a + b 인 정사각형의 넓이 // The area of a square of side a + b
> = a^2 + ab + ba + b^2 :: 네 조각으로 잘린다 // It is cut into four pieces
> = a^2 + 2ab + b^2 :: ab 와 ba 는 같은 넓이 // ab and ba have the same area
> (a + b)^2 - 2ab = a^2 + b^2 :: 양쪽에서 직사각형 2개, 2ab 를 뺀다 // Take the two rectangles, 2ab, from both sides
> (a - b)^2 = a^2 - 2ab + b^2 :: 차의 제곱도 견주어 본다 // Look at the square of the difference as well
> = (a + b)^2 - 2ab - 2ab :: a^2 + b^2 자리에 방금 구한 식을 넣는다 // Replace a^2 + b^2 by what we found
> (a - b)^2 = (a + b)^2 - 4ab :: 합과 곱만 알면 차도 안다 // Sum and product give the difference as well
& 점토판의 숙제와 뉴턴 // Homework on clay, and Newton
* 약 4000년 전 바빌로니아의 학생들은 점토판에 이런 숙제를 받았어요. "두 수의 합과 곱을 알려 줄 테니 두 수를 찾아라." 그들도 (a − b)² = (a + b)² − 4ab 와 같은 생각을 썼답니다. // About 4000 years ago students in Babylonia got homework on clay: here are the sum and product, find the two numbers. They used the idea we write as (a − b)² = (a + b)² − 4ab.
* 세월이 흘러 1660년대, 젊은 뉴턴은 노트에 문자를 서로 바꾸어도 그대로인 식을 모으고 있었어요. 그런 식은 몇 개라도 합과 곱으로 만들 수 있다는 사실을 알아챘지요. // Much later, in the 1660s, the young Newton was collecting in his notebook expressions that stay the same when letters are swapped. He saw that they can all be built from sums and products.
* 여러분이 a와 b를 모르면서 a² + b² 을 구하는 것은 4000년 된 기술에 뉴턴의 눈을 더한 것이에요. // When you find a² + b² without knowing a and b, you use a 4000-year-old trick with Newton’s eyes.
# (a + b + c)² // (a + b + c)²
@ square3
> (a + b + c)^2 = ((a + b) + c)^2 :: 세 개를 두 개처럼 본다. a + b 를 한 덩어리로 // See three as two: take a + b as one block
> = (a + b)^2 + 2(a + b)c + c^2 :: 제곱 공식을 그대로 쓴다 // Use the square formula as it is
> = a^2 + 2ab + b^2 + 2(a + b)c + c^2 :: 첫 괄호를 푼다 // Expand the first bracket
> = a^2 + 2ab + b^2 + 2ac + 2bc + c^2 :: 가운데 괄호를 푼다 // Expand the middle one
> = a^2 + b^2 + c^2 + 2ab + 2bc + 2ca :: 제곱끼리, 곱끼리 모아 쓴다 // Gather squares, then products
> 3 + 6 = 9 :: 그림으로 보면 정사각형 3조각과 직사각형 6조각, 모두 3 × 3 = 9조각 // In the picture: 3 squares and 6 rectangles make 3 × 3 = 9 pieces
& 초콜릿 상자 자르기 // Cutting a chocolate slab
* 네모난 초콜릿을 가로로 두 번, 세로로 두 번 자르면 아홉 조각. 대각선에 있는 세 조각만 정사각형이고 나머지는 둘씩 쌍둥이예요. 공식의 2ab, 2bc, 2ca가 바로 그 쌍둥이들이지요. // Cut a square chocolate twice across and twice down: nine pieces. Only the three on the diagonal are squares; the rest are twins, and they are 2ab, 2bc and 2ca.
* 고대 그리스의 유클리드는 문자 대신 이런 그림으로 식을 다루었어요. "선분 위의 정사각형은 조각들의 합과 같다"처럼 말이죠. 그에게 a² 은 진짜 정사각형이었어요. // Euclid in ancient Greece handled algebra through such pictures instead of letters. For him a² really was a square.
* 네 도막으로 자르면? 정사각형 4개와 쌍둥이 6쌍, 모두 16조각. 공식을 외우지 않아도 그림이 답을 말해 줘요. 한번 그려 볼래요? // And with four strips? Four squares and six pairs of twins, 16 pieces. The picture tells you without any memorizing. Want to draw it?`;

  W.h1u2 = `
# i² = −1 // i² = −1
@ turn
> 3 × 3 = 9,  (-3) × (-3) = 9 :: 양수도 음수도 제곱하면 양수 // Positive or negative, a square is positive
> x^2 = -1 :: 그래서 실수 중에는 답이 없다 // So no real number solves this
> 3 × (-1) = -3 :: 수직선에서 −1을 곱하면 0을 중심으로 반대편으로 간다 // On the number line, × (−1) sends 3 to the other side of 0
> × (-1) = 180° 회전 || × (-1) = a turn of 180° :: 반대편으로 가는 것을 반 바퀴 돌기로 본다 // See it as half a turn
> 같은 것을 두 번 곱해 180° || the same multiplication twice makes 180° :: x × x = −1 이 되는 x를 찾는 중 // We want x with x × x = −1
> 한 번은 180° ÷ 2 = 90° || once is 180° ÷ 2 = 90° :: 두 번 돌아 반 바퀴이면 한 번은 반의반 바퀴 // If two make a half turn, one makes a quarter turn
> × i = 90° 회전 || × i = a turn of 90° :: 이 회전에 i라는 이름을 붙인다. 수직선을 벗어나 위로 간다 // Name this turn i. It leaves the number line and points up
> i × i = -1 :: 반의반 바퀴 두 번 // Two quarter turns
> i^3 = i^2 × i = -i :: 세 번이면 아래쪽 // Three: pointing down
> i^4 = i^2 × i^2 = (-1) × (-1) = 1 :: 네 번이면 제자리. 그래서 네 박자로 되풀이된다 // Four: back again, so powers repeat in fours
& 구박받던 수의 역전승 // The outcast number that won
* 1545년 카르다노는 "합이 10, 곱이 40인 두 수"를 구하다 이상한 것을 만났어요. 5 + √−15 와 5 − √−15. 계산은 맞는데 그런 수는 본 적이 없었죠. 그는 "쓸모없이 교묘하다"며 책장을 넘겼어요. // In 1545 Cardano looked for two numbers with sum 10 and product 40 and met 5 + √−15 and 5 − √−15. The sums worked, yet nobody had seen such numbers. He called it as subtle as it is useless and moved on.
* 데카르트는 "상상의 수"라고 놀렸고 그 이름이 굳어 버렸어요. 그래도 봄벨리는 용감하게 계산 규칙을 만들었고, 오일러는 1777년에 i라는 이름을 붙였어요. // Descartes called them “imaginary”, and the name stuck. But Bombelli bravely wrote down rules for them, and in 1777 Euler gave the letter i.
* 1799년 노르웨이 출신 측량사 베셀이 지도를 만들다가 이 수를 평면 위의 화살표로 그렸어요. 상상의 수가 눈에 보이는 "회전"이 된 거예요! 지금은 전기, 휴대폰 신호, 양자역학까지 i 없이는 돌아가지 않아요. // In 1799 Wessel, a surveyor from Norway, drew them as arrows on a plane. The imaginary number became a visible turn! Today electricity, phone signals and quantum physics cannot do without i.
# 근과 계수의 관계 // Sum and product of roots
@ con:1
> ax^2 + bx + c = 0 의 두 근을 α, β || let α, β be the roots of ax^2 + bx + c = 0 :: 이름부터 붙인다 // Name them first
> ax^2 + bx + c = a(x - α)(x - β) :: 인수정리: 근마다 인수가 하나씩 // Factor theorem: one factor for each root
> (x - α)(x - β) = x^2 - βx - αx + αβ :: 괄호 두 개를 펼친다 // Expand the brackets
> = x^2 - (α + β)x + αβ :: x끼리 묶는다 // Collect x
> ax^2 + bx + c = ax^2 - a(α + β)x + aαβ :: a를 곱한다. 이 등식은 항등식이다 // Multiply by a; this is an identity
> b = -a(α + β) :: x의 계수끼리 같다 // The x coefficients agree
> α + β = -{b|a} :: 양쪽을 −a 로 나눈다 // Divide by −a
> c = aαβ :: 상수항끼리 같다 // The constants agree
> αβ = {c|a} :: 양쪽을 a로 나눈다 // Divide by a
& 왕의 암호 해독가 // The king’s codebreaker
* 프랑스의 비에트는 본래 변호사였어요. 수학은 취미! 하지만 문제에 빠지면 사흘 동안 책상에서 꼼짝하지 않았다고 전해져요. // Viète of France was a lawyer; maths was his hobby. Yet it is said that, gripped by a problem, he could sit at his desk for three days.
* 전쟁 중에 스페인 왕의 비밀 편지가 손에 들어왔어요. 500개가 넘는 기호로 쓴 암호였지요. 비에트가 풀어내자, 절대 풀릴 리 없다고 믿은 스페인 왕은 "프랑스가 마법을 쓴다"고 교황에게 일렀대요. // During a war he was handed secret letters of the king of Spain, in a code of more than 500 signs. Viète broke it. The Spanish king, sure it was unbreakable, is said to have complained to the Pope that France was using magic.
* 숨은 규칙을 찾는 눈으로 방정식을 보니, 계수 속에 근의 합과 곱이 암호처럼 숨어 있었어요. 풀지 않고도 읽을 수 있는 비밀 편지였던 거예요! // With the same eye he looked at equations and saw the sum and product of the roots hidden in the coefficients, a secret letter you can read without solving!
# 이차부등식의 해 // Solving quadratic inequalities
@ con:2
> (x - a)(x - b) < 0,  a < b :: 두 근을 a, b라 하고 작은 쪽을 a로 둔다 // Call the roots a and b, a the smaller
> (+) × (-) = (-),  (-) × (+) = (-) :: 곱이 음수가 되는 경우는 두 가지 // Two ways to get a negative product
> x - a > 0,  x - b < 0 → x > a,  x < b :: 첫째 경우 // First case
> a < x < b :: 둘 다 만족하는 곳은 사이 // Both hold in between
> x - a < 0,  x - b > 0 → x < a,  x > b :: 둘째 경우 // Second case
> a보다 작으면서 b보다 클 수는 없다 || x cannot be below a and above b :: a < b 이므로 이 경우는 없다. 답은 사이뿐 // Since a < b this never happens, so only “between” is left
> (x - a)(x - b) > 0 :: 이번에는 곱이 양수인 경우 // Now a positive product
> x - a > 0,  x - b > 0 → x > b :: 둘 다 양수: 큰 쪽보다 커야 한다 // Both positive: above the larger
> x - a < 0,  x - b < 0 → x < a :: 둘 다 음수: 작은 쪽보다 작아야 한다 // Both negative: below the smaller
> x < a 또는 x > b || x < a or x > b :: 그래서 바깥쪽 // So: outside
& 부등호는 누가 만들었을까 // Who made the inequality signs?
* 등호 = 는 1557년 웨일스의 레코드가 만들었어요. "똑같다"를 계속 쓰기 지겨워서, 세상에서 가장 똑같은 것이라며 나란한 두 줄을 골랐지요. // The sign = was made in 1557 by Recorde of Wales. Tired of writing “is equal to”, he chose two parallel lines, since nothing could be more equal.
* 부등호 < 와 > 는 1631년에 나온 해리엇의 책에 처음 보여요. 해리엇은 북아메리카를 탐험한 과학자로, 갈릴레오보다 몇 달 먼저 망원경으로 달을 그린 사람이기도 해요. // The signs < and > first appear in a book by Harriot, printed in 1631. He was a scientist who had explored in North America, and he drew the Moon through a telescope a few months before Galileo.
* 악어가 큰 쪽을 먹으려고 입을 벌린다고 외우죠? 이차부등식에서는 포물선이 땅(x축) 밑으로 들어간 구간이 < 0 이에요. 악어 대신 터널을 떠올려 보세요! // You may picture a crocodile opening its mouth to the bigger side. For quadratics picture a tunnel: < 0 is where the parabola runs below ground, the x-axis.
# (a + bi)(a − bi) = a² + b² // (a + bi)(a − bi) = a² + b²
> (a + bi)(a - bi) = a × a - a × bi + bi × a - bi × bi :: 하나씩 모두 곱한다 // Multiply every pair
> = a^2 - abi + abi - b^2 i^2 :: 정리해서 쓴다 // Tidy up
> = a^2 - b^2 i^2 :: 가운데 두 항이 서로 지운다 // The middle terms cancel
> = a^2 - b^2 × (-1) :: i² = −1 을 넣는다 // Use i² = −1
> = a^2 + b^2 :: 빼기의 빼기는 더하기. i가 사라졌다! // Minus a minus is plus. The i is gone!
> {1|a + bi} = {1 × (a − bi)|(a + bi)(a − bi)} :: 분수의 위아래에 같은 a − bi 를 곱해도 값은 그대로 // Multiplying top and bottom by a − bi changes nothing
> = {a − bi|a^2 + b^2} :: 분모에 방금 구한 식을 쓴다. 분모가 실수가 되었다 // Use the result below: now a real number
> = {a|a^2 + b^2} - {b|a^2 + b^2}i :: 실수부분과 허수부분으로 나누어 쓴다 // Split into real and imaginary parts
& 멍에를 멘 두 마리 소 // Two oxen under one yoke
* "켤레"는 신발 한 켤레의 그 켤레예요. 영어 conjugate는 라틴어로 "한 멍에에 함께 묶인"이라는 뜻이고요. 나란히 묶여 밭을 가는 두 마리 소를 떠올려 봐요. // The Korean word means a pair, as with shoes. The English word conjugate comes from the Latin for “yoked together”, like two oxen ploughing side by side.
* 이 말은 1821년 프랑스의 코시가 책에 써서 퍼졌어요. 코시는 논문을 어찌나 많이 썼는지, 학회지가 종잇값을 감당 못 해 길이를 제한했다는 이야기까지 있어요. // It spread through a book by Cauchy of France in 1821. He wrote so many papers that, the story goes, the journal had to limit their length to save on paper.
* 재미있는 사실 하나. a² + b² 은 그림에서 0부터 a + bi 까지 거리의 제곱이에요. 켤레를 곱했더니 피타고라스 정리가 튀어나온 거죠! // And a surprise: a² + b² is the square of the distance from 0 to a + bi. Multiply a pair and out jumps Pythagoras!`;

  W.h1u3 = `
# nPr = n(n − 1)…(n − r + 1) // nPr = n(n − 1)…(n − r + 1)
@ con:0
> 첫째 자리: n가지 || first place: n ways :: n명 중 누구나 설 수 있다 // Any of the n people
> 둘째 자리: n - 1 가지 || second place: n - 1 ways :: 한 명이 이미 섰다 // One is already standing
> 셋째 자리: n - 2 가지 || third place: n - 2 ways :: 두 명이 이미 섰다 // Two are standing
> r째 자리: n - (r - 1) 가지 || place r: n - (r - 1) ways :: 앞에 r − 1명이 섰다 // r − 1 are standing before it
> n - (r - 1) = n - r + 1 :: 괄호를 푼다 // Open the bracket
> nPr = n × (n - 1) × (n - 2) × … × (n - r + 1) :: 잇달아 정하므로 모두 곱한다 // Steps in a row, so multiply
> × {(n − r)!|(n − r)!} :: 1을 곱하는 것이라 값은 그대로 // This multiplies by 1, changing nothing
> 분자 = n × (n - 1) × … × (n - r + 1) × (n - r) × … × 1 = n! || top = n × (n - 1) × … × (n - r + 1) × (n - r) × … × 1 = n! :: 끊긴 줄이 1까지 이어졌다 // The broken chain now runs down to 1
> nPr = {n!|(n − r)!} :: 짧은 꼴 완성 // The short form
> r = n → nPn = {n!|0!} :: 모두 세우면 n! 이어야 한다 // Lining up everyone must give n!
> 0! = 1 :: 그러려면 0! 은 1일 수밖에 없다 // So 0! can only be 1
& 종소리에서 태어난 순열 // Permutations born from bells
* 17세기 영국의 교회 종지기들은 별난 놀이를 했어요. 종 여섯 개를 칠 때 순서를 한 번도 되풀이하지 않고 모두 쳐 보는 것! 6개면 720가지, 7개면 5040가지. 7개를 다 치는 데는 세 시간쯤 걸려요. // In 17th-century England church bell-ringers had a curious sport: ring the bells in every possible order without repeating one. Six bells give 720 orders, seven give 5040, about three hours of ringing.
* 종지기들은 악보 대신 순서를 바꾸는 규칙을 외웠어요. 수학자들이 책에 쓰기도 전에 순열을 온몸으로 연구한 셈이지요. // Instead of music they learned rules for swapping. They were studying permutations with their whole bodies before mathematicians put it in books.
* 느낌표 n! 은 1808년 프랑스의 크랑프가 썼어요. 인쇄하기 쉬워서였대요. 그런데 정말 놀랄 만해요. 카드 52장의 순서는 52! 가지로, 지구의 원자 수보다도 많거든요! // The exclamation mark n! is from Kramp of France in 1808, chosen because it was easy to print. It fits: the orders of 52 cards, 52!, outnumber the atoms of the Earth!
# nCr = {nPr|r!} // nCr = {nPr|r!}
@ con:1
> A B C, A C B, B A C, B C A, C A B, C B A :: 뽑힌 세 명이 같아도 줄을 세우면 여섯 가지 // The same three people can stand in six orders
> 3! = 3 × 2 × 1 = 6 :: 세 명을 세우는 방법의 수 // Ways to line up three
> 줄 세우기 = 뽑기 × 뽑힌 사람 세우기 || lining up = choosing × ordering the chosen :: 줄 세우기를 두 단계로 나눈다 // Split lining up into two steps
> nPr = nCr × r! :: 기호로 쓴다 // In symbols
> nCr = {nPr|r!} :: 양쪽을 r!로 나눈다 // Divide both sides by r!
> nCr = {n!|r!(n − r)!} :: nPr 자리에 {n!|(n − r)!} 을 넣는다 // Replace nPr by {n!|(n − r)!}
> nC(n - r) = {n!|(n − r)! r!} :: r 자리에 n − r 을 넣어 본다. n − (n − r) = r // Put n − r for r, since n − (n − r) = r
> nCr = nC(n - r) :: 분모의 순서만 바뀌었으니 같은 수 // Only the order below changed: the same number
& 여섯 가지 맛의 비밀 // The secret of six flavours
* 기원전 인도의 의학책에는 이런 말이 있어요. "단맛, 신맛, 짠맛, 매운맛, 쓴맛, 떫은맛. 여섯 가지 맛으로 63가지 조합을 만들 수 있다." 정말로 6 + 15 + 20 + 15 + 6 + 1 = 63이에요! // An ancient Indian medical text says that six tastes, sweet, sour, salty, hot, bitter and astringent, give 63 combinations. Indeed 6 + 15 + 20 + 15 + 6 + 1 = 63!
* 12세기 바스카라는 이런 문제들을 "릴라바티"라는 책에 모았어요. 릴라바티는 바스카라의 딸 이름이라고 해요. 물시계에 진주가 떨어져 구멍을 막는 바람에 결혼 시간을 놓친 딸을 달래려고 썼다는 전설이 전해져요. // In the 12th century Bhaskara gathered such problems in the book Lilavati, said to be his daughter’s name. Legend says a pearl blocked her water clock so that she missed her wedding hour, and he wrote the book to comfort her.
* 책의 문제는 "사랑스러운 소녀여, 말해 보아라…"처럼 시작해요. 지금 여러분이 푸는 조합 문제의 900살 많은 언니 오빠랍니다. // Its problems address a bright-eyed girl directly. They are the 900-year-old elder relatives of the combination problems you solve now.
# nCr = n−1Cr−1 + n−1Cr // Pascal’s rule
> 특별한 한 명 A를 정한다 || pick one special person, A :: n명 중 아무나 한 명. 경우를 나누기 위한 것 // Anyone; it is only to split the cases
> 뽑는 방법 = A가 뽑힘 + A가 안 뽑힘 || ways = A chosen + A not chosen :: 둘 중 하나이고 겹치지 않으므로 더한다 // One or the other, never both, so add
> A가 뽑힘: r - 1 명을 더 뽑는다 || A chosen: r - 1 more are needed :: A가 한 자리를 차지했다 // A takes one place
> n - 1 명 중에서 r - 1 명 || r - 1 out of n - 1 :: A를 뺀 나머지에서 고른다 // From everyone but A
> A가 안 뽑힘: r명을 모두 새로 뽑는다 || A not chosen: all r are still needed :: 자리가 그대로 남았다 // No place is taken
> n - 1 명 중에서 r명 || r out of n - 1 :: A를 뺀 나머지에서 고른다 // Again from everyone but A
> 5C2 = 4C1 + 4C2 = 4 + 6 = 10 :: 수로 확인. {5 × 4|2} = 10 과 같다 // Check with numbers: {5 × 4|2} = 10 as well
& 삼각형의 진짜 주인은? // Who really owns the triangle?
* 1654년, 도박을 좋아하는 귀족이 파스칼에게 물었어요. "게임을 도중에 그만두면 돈을 어떻게 나눠야 하오?" 파스칼은 페르마와 편지를 주고받으며 풀다가 수의 삼각형을 멋지게 사용했지요. // In 1654 a gambling nobleman asked Pascal how to split the money if a game stops halfway. Exchanging letters with Fermat, Pascal made brilliant use of a triangle of numbers.
* 그런데 이 삼각형은 훨씬 오래됐어요! 11세기 중국의 가헌과 페르시아의 알카라지도 알았고, 중국에서는 양휘의 삼각형, 이란에서는 하이얌의 삼각형이라고 불러요. // But the triangle is far older! Jia Xian in China and al-Karaji in Persia knew it in the 11th century. In China it is Yang Hui’s triangle, in Iran Khayyam’s.
* 규칙은 하나, 위의 두 수를 더하는 것뿐. 그런데 짝수만 색칠해 보세요. 삼각형 속에 삼각형이 끝없이 나타나는 멋진 무늬가 숨어 있어요. // It has a single rule: add the two numbers above. Now colour only the even numbers and a wonderful pattern of triangles inside triangles appears.`;

  W.h1u4 = `
# 행렬의 곱셈은 왜 행 × 열일까 // Why row × column?
@ con:1
> x = pu + qv,  y = ru + sv :: 첫째 기계: (u, v)를 넣으면 (x, y)가 나온다 // First machine: (u, v) goes in, (x, y) comes out
> x′ = ax + by,  y′ = cx + dy :: 둘째 기계: 그 (x, y)를 넣으면 (x′, y′)가 나온다 // Second machine: that (x, y) goes in, (x′, y′) comes out
> x′ = a(pu + qv) + b(ru + sv) :: x와 y 자리에 첫째 기계의 식을 넣는다 // Put the first machine in place of x and y
> = apu + aqv + bru + bsv :: 괄호를 푼다 // Open the brackets
> = (ap + br)u + (aq + bs)v :: u끼리, v끼리 모은다 // Collect u and v
> y′ = c(pu + qv) + d(ru + sv) :: 아래 식도 똑같이 한다 // Do the same below
> = (cp + dr)u + (cq + ds)v :: 역시 u끼리, v끼리 // Collect again
> ⟦a,b;c,d⟧ ⟦p,q;r,s⟧ = ⟦ap+br,aq+bs;cp+dr,cq+ds⟧ :: 계수를 표로 모으면 앞의 행 × 뒤의 열이 저절로 나온다 // Put the coefficients in a table: row × column appears by itself
& 변호사 케일리의 두 번째 직업 // Cayley the lawyer’s other job
* 영국의 케일리는 14년 동안 변호사로 일했어요. 돈을 벌면서 밤에는 수학을 했는데, 그 사이에 쓴 논문이 200편이 넘어요! 그의 절친은 같은 법률 일을 하던 실베스터. 둘은 법정 근처를 걸으며 수학 수다를 떨었지요. // Cayley of England was a lawyer for 14 years, doing maths at night, and still wrote over 200 papers in that time! His best friend Sylvester was in law too, and the two chatted about maths around the courts.
* 1858년 케일리는 두 번 옮기는 일을 한 번에 적고 싶었어요. 넣어서 정리했더니 행 × 열이 나왔죠. 일부러 어렵게 만든 게 아니라 자연스럽게 나온 규칙이에요. // In 1858 Cayley wanted to write two moves as one. He substituted, tidied up, and row × column came out. Nobody made it hard on purpose; it was simply there.
* 그때는 아무도 쓸모를 몰랐어요. 그런데 지금 게임 캐릭터가 고개를 돌릴 때마다 컴퓨터는 행렬을 1초에 수백만 번 곱해요. 인공지능도 거의 행렬 곱셈으로 생각한답니다! // Nobody then knew what it was good for. Today, whenever a game character turns its head, a computer multiplies matrices millions of times a second. AI, too, thinks mostly in matrix products!
# 덧셈은 왜 같은 자리끼리일까 // Why add place by place?
@ con:0
> 1월 표 A, 2월 표 B || January table A, February table B :: 행은 가게, 열은 물건 // Rows are shops, columns are items
> A의 1행 1열 = 가게 1의 물건 1 || A row 1, column 1 = item 1 at shop 1 :: 자리마다 뜻이 있다 // Each place has a meaning
> 두 달 합 = a₁₁ + b₁₁ || two months together = a₁₁ + b₁₁ :: 같은 가게의 같은 물건끼리만 더해야 말이 된다 // Only the same shop and item can be added sensibly
> A + B = ⟦a₁₁+b₁₁,a₁₂+b₁₂;a₂₁+b₂₁,a₂₂+b₂₂⟧ :: 네 자리를 모두 그렇게 한다 // Do so in all four places
> 2A = A + A = ⟦a₁₁+a₁₁,a₁₂+a₁₂;a₂₁+a₂₁,a₂₂+a₂₂⟧ :: 두 배는 자기를 한 번 더 더한 것 // Twice is adding itself once more
> 2A = ⟦2a₁₁,2a₁₂;2a₂₁,2a₂₂⟧ :: 그래서 실수배는 모든 칸에 곱한다 // So a multiple scales every entry
& 수를 낳는 "모체" // The “womb” of numbers
* 1850년 실베스터는 숫자가 네모나게 늘어선 것에 이름을 붙이고 싶었어요. 고른 말은 matrix, 라틴어로 "엄마의 배 속"! 그 네모에서 여러 가지 작은 식이 태어난다고 생각했거든요. // In 1850 Sylvester wanted a name for numbers in a rectangle. He chose matrix, Latin for “womb”, because he saw smaller expressions being born from it.
* 실베스터는 새 이름 붙이기를 좋아해서 자신을 "수학의 아담"이라고 불렀어요. 시도 썼는데, 같은 운으로 끝나는 줄이 수백 줄이나 되는 시였대요. // He loved naming things and called himself a mathematical Adam. He wrote poems too, one with hundreds of lines on the same rhyme.
* 사실 표로 계산하는 생각은 훨씬 오래됐어요. 2000년쯤 전 중국의 "구장산술"은 산가지를 네모나게 늘어놓고 벼의 값을 구했답니다. // Calculating in tables is far older. About 2000 years ago the Chinese “Nine Chapters” laid out counting rods in a rectangle to work out amounts of grain.
# AE = EA = A // AE = EA = A
> x′ = 1x + 0y = x,  y′ = 0x + 1y = y :: E = ⟦1,0;0,1⟧ 은 넣은 것을 그대로 내보내는 기계 // E = ⟦1,0;0,1⟧ is the machine that returns what you put in
> 1행: a × 1 + b × 0 = a,  a × 0 + b × 1 = b || row 1: a × 1 + b × 0 = a,  a × 0 + b × 1 = b :: AE를 행 × 열로 계산한다 // Compute AE row by column
> 2행: c × 1 + d × 0 = c,  c × 0 + d × 1 = d || row 2: c × 1 + d × 0 = c,  c × 0 + d × 1 = d :: 둘째 행도 그대로 // The second row stays as well
> AE = ⟦a,b;c,d⟧ = A :: 아무것도 바뀌지 않았다 // Nothing changed
> EA: 1 × a + 0 × c = a,  0 × a + 1 × c = c :: E를 앞에 놓아도 첫째 열이 그대로 // With E in front the first column stays
> 1 × b + 0 × d = b,  0 × b + 1 × d = d :: 둘째 열도 그대로 // So does the second
> EA = A :: 그래서 E는 앞에서도 뒤에서도 1처럼 일한다 // So E behaves like 1 on either side
& 아무것도 안 하는 영웅 // The hero who does nothing
* 0이나 1처럼 "아무 일도 안 하는 것"은 시시해 보이죠? 하지만 0이 없던 시절 사람들은 큰 수를 쓰느라 진땀을 뺐어요. 아무것도 아닌 것이 있어야 모든 것이 편해져요. // Things that do nothing, like 0 and 1, look dull. But before zero people sweated over writing big numbers. Having a “nothing” makes everything easier.
* 행렬 나라의 1이 바로 E예요. 독일어로 하나를 뜻하는 말 Einheit의 첫 글자라고 해요. 영어권에서는 identity(그대로)의 I라고 쓰지요. 캐나다 교과서에서 I를 보면 "아, E구나!" 하면 돼요. // In the land of matrices, 1 is called E, from the German Einheit, “unit”. English books write I for identity. When you see I in a Canadian textbook, think: that is E!
* 게임 프로그램도 캐릭터를 움직이기 전에 먼저 E를 준비해요. "아직 아무것도 안 했음"이 모든 움직임의 출발점이니까요. // Game programs also begin with E before moving a character. “Nothing done yet” is where every movement starts.`;

  W.h1u5 = `
# 두 점 사이의 거리 // Distance between two points
@ con:0
> A(x₁, y₁), B(x₂, y₂) :: 두 점을 정한다 // Take two points
> C(x₂, y₁) :: A에서 옆으로만, B에서 아래로만 가서 만나는 점 // Go only across from A and only down from B: they meet here
> ∠C = 90° :: 가로선과 세로선이 만나므로 // A horizontal and a vertical line meet
> AC = ∣x₂ - x₁∣,  BC = ∣y₂ - y₁∣ :: 가로와 세로의 길이 // The two legs
> AB^2 = AC^2 + BC^2 :: 피타고라스 정리 // Pythagoras’ theorem
> AB^2 = (x₂ - x₁)^2 + (y₂ - y₁)^2 :: 제곱하면 절댓값 기호는 필요 없다 // Squares need no absolute value signs
> AB = √((x₂ − x₁)^2 + (y₂ − y₁)^2) :: 거리는 양수이므로 양의 제곱근 // Distance is positive, so the positive root
& 천장의 파리 // The fly on the ceiling
* 침대에 누운 데카르트가 천장을 기어가는 파리를 보다가 생각했대요. "파리의 자리를 두 벽까지의 거리로 말할 수 있겠군!" 진짜인지는 모르지만, 좌표를 떠올리기에 이보다 좋은 이야기는 없어요. // Lying in bed, Descartes is said to have watched a fly on the ceiling and thought: I can tell where it is by its distances from two walls! It may be only a legend, but none explains coordinates better.
* 같은 때 페르마도 똑같은 생각을 했어요. 1637년 무렵, 두 사람 덕분에 그림(도형)과 글자(식)가 처음으로 같은 말을 쓰게 됐지요. // Fermat had the same idea at that time. Around 1637, thanks to both, pictures and formulas began to speak one language.
* 그래서 2000살 넘은 피타고라스 정리가 "빼고, 제곱하고, 더하고, 루트"라는 버튼 네 개짜리 공식이 되었어요. 지금도 게임 속 괴물은 이 공식으로 여러분이 가까이 왔는지 알아챈답니다! // So the ancient theorem of Pythagoras became four buttons: subtract, square, add, root. Monsters in games use it to notice you coming near!
# 내분점 {mx₂ + nx₁|m + n} // Dividing point {mx₂ + nx₁|m + n}
> AP : PB = m : n :: 수직선 위의 A(x₁), B(x₂) 사이에 점 P(x) // P(x) between A(x₁) and B(x₂) on a line
> AP = x - x₁,  PB = x₂ - x :: x₁ < x < x₂ 이므로 큰 것에서 작은 것을 뺀다 // Larger minus smaller, since x₁ < x < x₂
> (x - x₁) : (x₂ - x) = m : n :: 길이를 비에 넣는다 // Put the lengths into the ratio
> n(x - x₁) = m(x₂ - x) :: 안쪽 항끼리의 곱 = 바깥쪽 항끼리의 곱 // Product of the inner terms = product of the outer
> nx - nx₁ = mx₂ - mx :: 괄호를 푼다 // Open the brackets
> nx + mx = mx₂ + nx₁ :: x가 있는 항은 왼쪽, 없는 항은 오른쪽 // x terms left, the rest right
> (m + n)x = mx₂ + nx₁ :: x로 묶는다 // Take out x
> x = {mx₂ + nx₁|m + n} :: m + n 으로 나눈다 // Divide by m + n
> m = n = 1 → x = {x₁ + x₂|2} :: 1 : 1 이면 중점 // For 1 : 1 it is the midpoint
> y = {my₂ + ny₁|m + n} :: 평면에서는 y좌표에도 똑같이 한다 // In the plane do the same with y
& 지구를 들어 올리겠다는 큰소리 // A boast to lift the Earth
* 형과 동생이 시소를 타요. 무거운 형은 가운데 가까이, 가벼운 동생은 끝에 앉아야 균형이 맞죠. 무거울수록 받침점에 가까이! 내분점 공식은 바로 이 균형점의 자리예요. // Two brothers sit on a seesaw. The heavier must sit near the middle, the lighter at the end. The heavier, the closer to the pivot! The formula gives exactly that balance point.
* 기원전 3세기 아르키메데스가 이 지레의 원리를 증명하고 이렇게 외쳤대요. "나에게 설 자리와 긴 지레를 주시오. 지구를 움직여 보이겠소!" // In the 3rd century BC Archimedes proved the law of the lever and is said to have cried: give me a place to stand and a long lever, and I will move the Earth!
* 왕이 "그럼 배를 움직여 보라"고 하자, 사람과 짐을 가득 실은 배를 도르래로 혼자 끌었다는 이야기가 전해져요. 공식의 m과 n은 시소 양쪽에 올린 무게였던 거예요. // The king told him to move a ship, and he is said to have pulled a fully loaded one alone with pulleys. The m and n in the formula are the weights on the two ends.
# 수직이면 m × m′ = −1 // Perpendicular: m × m′ = −1
@ perp
> y = mx,  y = m′x :: 평행하게 옮겨도 각은 그대로이므로 원점을 지난다고 하자 // Sliding keeps angles, so let both pass through the origin
> A(1, m),  B(1, m′) :: 두 직선 위에서 x = 1 인 점 // The points with x = 1
> OA^2 = 1 + m^2 :: 원점에서 A까지의 거리 // Distance from the origin to A
> OB^2 = 1 + m′^2 :: 원점에서 B까지 // From the origin to B
> AB^2 = (m - m′)^2 :: x좌표가 같으므로 세로 차이뿐 // Same x, so only the vertical gap
> OA^2 + OB^2 = AB^2 :: 수직이면 O가 직각인 직각삼각형 // Perpendicular: a right angle at O
> 1 + m^2 + 1 + m′^2 = (m - m′)^2 :: 구한 것을 넣는다 // Put them in
> 2 + m^2 + m′^2 = m^2 - 2mm′ + m′^2 :: 오른쪽을 펼친다 // Expand the right side
> 2 = -2mm′ :: 양쪽에서 m^2 과 m′^2 을 뺀다 // Remove m^2 and m′^2 from both sides
> mm′ = -1 :: −2로 나눈다 // Divide by −2
& 끈 하나로 직각을 만든 사람들 // Making a right angle with a rope
* 고대 이집트에는 "밧줄 잡는 사람"이라는 직업이 있었어요. 나일강이 넘쳐 밭의 경계가 지워지면 밧줄을 들고 가서 다시 땅을 나누었지요. // Ancient Egypt had “rope-stretchers”. When the Nile flooded and washed away the borders of the fields, they came with ropes and measured the land again.
* 매듭 12개로 3, 4, 5 삼각형을 만들어 직각을 얻었다는 이야기가 유명해요. 확실한 기록은 없지만 정말로 되는 방법이니 끈으로 직접 해 보세요! // A famous story says they made right angles from a rope with 12 knots as a 3, 4, 5 triangle. There is no sure record, but it truly works. Try it with string!
* 좌표가 생긴 뒤에는 밧줄도 각도기도 필요 없어졌어요. 기울기 두 개를 곱해 −1인지만 보면 끝. 곱셈 한 번이 밧줄을 대신한 거예요. // With coordinates you need neither rope nor protractor: multiply two slopes and see if you get −1. One multiplication replaced the rope.
# 원의 방정식 // Equation of a circle
@ con:1
> 원 = 중심 C에서 거리가 r인 점들 || circle = points at distance r from the centre C :: 컴퍼스로 그리는 그대로 // Just what a compass draws
> C(a, b),  P(x, y) :: 중심과, 원 위를 도는 점 P // The centre and a point P moving round the circle
> CP = r :: 어디에 있어도 거리는 r // The distance is r wherever P is
> √((x − a)^2 + (y − b)^2) = r :: 두 점 사이의 거리 공식 // The distance formula
> (x - a)^2 + (y - b)^2 = r^2 :: 양쪽이 모두 0 이상이므로 제곱해도 뜻이 같다 // Both sides are not negative, so squaring keeps the meaning
> a = b = 0 → x^2 + y^2 = r^2 :: 중심이 원점이면 더 간단하다 // Simpler with the centre at the origin
& 마차 바퀴에서 방정식까지 // From cartwheels to equations
* 바퀴가 둥근 까닭은? 중심에서 땅까지의 거리가 늘 같아서 덜컹거리지 않기 때문이에요. 맨홀 뚜껑이 둥근 것도 비슷해요. 어떻게 돌려도 구멍에 빠지지 않거든요! // Why are wheels round? The centre stays at one height, so there is no bumping. Manhole covers are round for a similar reason: turn them as you like, they cannot fall in!
* 유클리드는 원을 "한 점에서 같은 거리에 있는 점들"이라고 말했어요. 2000년 가까이 원은 컴퍼스로 그리는 것이었지요. // Euclid described a circle by points equally far from one point. For nearly 2000 years a circle was something you drew with a compass.
* 17세기에 좌표가 생기자 유클리드의 그 한마디를 그대로 받아쓰기했더니 식이 되었어요. 컴퓨터는 컴퍼스를 못 쥐지만 이 식은 읽을 수 있어서, 화면의 동그란 버튼을 모두 이렇게 그린답니다. // With coordinates in the 17th century, that very sentence, written in symbols, became an equation. A computer cannot hold a compass, but it can read this, and so it draws every round button on your screen.
# 점과 직선 사이의 거리 // Distance from a point to a line
@ ptline
> 직선 ax + by + c = 0,  점 P(x₁, y₁) || line ax + by + c = 0,  point P(x₁, y₁) :: b ≠ 0 인 경우부터 한다 // First the case b ≠ 0
> Q(x₁, y₂): ax₁ + by₂ + c = 0 :: P에서 똑바로 위아래로 가서 직선과 만나는 점 // Go straight up or down from P to the line
> by₂ = -ax₁ - c → y₂ = {−ax₁ − c|b} :: y₂에 대해 푼다 // Solve for y₂
> y₁ - y₂ = {by₁ + ax₁ + c|b} :: 분모를 b로 맞춰 뺀다 // Subtract over the common denominator b
> PQ = {∣ax₁ + by₁ + c∣|∣b∣} :: 길이는 0 이상이므로 절댓값 // A length, so take absolute values
> 기울기 -{a|b}: 옆으로 ∣b∣, 위아래로 ∣a∣, 비스듬히 √(a^2 + b^2) || slope -{a|b}: ∣b∣ across, ∣a∣ up or down, √(a^2 + b^2) along :: 직선이 만드는 작은 직각삼각형 // The little right triangle made by the line
> d : PQ = ∣b∣ : √(a^2 + b^2) :: P에서 내린 수선의 삼각형과 닮았다 (두 각이 같다) // Similar to the triangle with the perpendicular from P, by two equal angles
> d = PQ × {∣b∣|√(a^2 + b^2)} :: d에 대해 정리한다 // Solve for d
> d = {∣ax₁ + by₁ + c∣|∣b∣} × {∣b∣|√(a^2 + b^2)} :: PQ를 넣는다 // Put in PQ
> d = {∣ax₁ + by₁ + c∣|√(a^2 + b^2)} :: ∣b∣가 약분된다. b = 0 인 세로선에서도 맞다 // ∣b∣ cancels. It also holds for vertical lines, b = 0
& 가장 짧은 길을 찾는 사람들 // Hunters of the shortest way
* 물에 빠진 사람을 구하는 구조대원은 해변에서 똑바로 헤엄쳐 나가요. 비스듬히 가면 더 머니까요. 수선이 가장 짧다는 걸 몸으로 아는 거죠. // A lifeguard swims straight out from the beach, for a slanted path is longer. They know in their bones that the perpendicular is shortest.
* 19세기 독일의 헤세는 직선의 식을 미리 √(a² + b²) 으로 나누어 두면, 점을 넣기만 해도 거리가 튀어나온다는 것을 널리 알렸어요. 아주 편한 "거리 자동계산 직선"이지요. // In the 19th century Hesse of Germany made it widely known that if you first divide the line’s equation by √(a² + b²), you just put in a point and out comes the distance: a line that measures for you.
* 오늘날 자율주행차는 이 공식으로 차선까지의 거리를 1초에 수십 번 재요. 차가 차선 한가운데를 달리는 건 헤세 덕분이기도 해요! // Self-driving cars use this formula many times a second to check how far the lane line is. A little thanks to Hesse for staying in the middle!
# 직선 y − y₁ = m(x − x₁) // Line y − y₁ = m(x − x₁)
@ ptslope
> 직선 위의 점 (x₁, y₁)과 움직이는 점 (x, y) || a fixed point (x₁, y₁) and a moving point (x, y) on the line :: 하나는 아는 점, 하나는 아무 점 // One is known, one is any point
> 기울기 = {y의 변화|x의 변화} || slope = {change in y|change in x} :: 중학교에서 배운 뜻 // The meaning from middle school
> {y − y₁|x − x₁} = m :: 직선에서는 어느 두 점으로 재도 기울기가 같다 // On a line, any two points give the same slope
> y - y₁ = m(x - x₁) :: 양쪽에 x − x₁ 을 곱한다 // Multiply both sides by x − x₁
> x = x₁, y = y₁ → 0 = 0 :: 분모가 0이라 빠졌던 아는 점도 이제 식을 만족한다 // The known point, excluded while the denominator was 0, now fits as well
> m = {y₂ − y₁|x₂ − x₁} :: 두 점을 알 때는 기울기부터 구해 같은 식에 넣는다 // Given two points, find m first and use the same line
& 등산로 표지판의 수학 // The maths on a road sign
* 산길에서 "경사 10%" 표지판을 본 적 있나요? 옆으로 100 m 갈 때 10 m 올라간다는 뜻, 바로 기울기 {1|10} 이에요. // Have you seen a road sign saying “10%”? It means 10 m up for every 100 m across: a slope of {1|10}.
* 지금 서 있는 곳과 경사만 알면 그 길이 어디로 가는지 다 말할 수 있어요. y − y₁ = m(x − x₁) 은 "여기서부터 이 경사로!"라는 말을 식으로 옮긴 것이에요. // Know where you stand and how steep it is, and you can say where the road goes. y − y₁ = m(x − x₁) simply says “from here, at this slope!”
* 이 식은 고2에서 다시 주인공이 돼요. 곡선에 딱 붙는 접선을 쓸 때 이 꼴을 그대로 쓰거든요. 미리 친해져 두면 미적분이 반가워질 거예요. // It returns as a star in calculus, where the tangent to a curve is written in exactly this form. Make friends with it now!`;

  W.h1u6 = `
# n(A∪B) = n(A) + n(B) − n(A∩B) // n(A∪B) = n(A) + n(B) − n(A∩B)
@ con:0
> x = A에만, y = 둘 다, z = B에만 || x = only in A, y = in both, z = only in B :: 벤 다이어그램의 세 방에 있는 개수 // The numbers in the three rooms of the diagram
> n(A) = x + y :: A는 왼쪽 방과 가운데 방 // A is the left and middle rooms
> n(B) = y + z :: B는 가운데 방과 오른쪽 방 // B is the middle and right rooms
> n(A) + n(B) = x + y + y + z :: 더하면 가운데 y가 두 번 들어간다 // Adding counts the middle twice
> n(A) + n(B) - y = x + y + z :: 한 번 뺀다 // Take it away once
> x + y + z = n(A∪B),  y = n(A∩B) :: 세 방을 합치면 합집합, 가운데 방은 교집합 // All three rooms are the union, the middle one the intersection
> n(A∪B) = n(A) + n(B) - n(A∩B) :: 바꾸어 쓰면 완성 // Rewrite: done
& 동그라미 두 개로 유명해진 사람 // Famous for two circles
* 1880년 영국의 존 벤은 논리 수업을 하다가 학생들이 헷갈리지 않게 동그라미를 겹쳐 그렸어요. 그 그림에 자기 이름이 붙어 교과서마다 실릴 줄은 몰랐을 거예요. // In 1880 John Venn of England drew overlapping circles so that logic would not confuse people. He could hardly have guessed that his name would end up in every textbook.
* 벤은 기계 만들기도 좋아했어요. 크리켓 공을 던지는 기계를 만들었는데, 케임브리지에 온 호주 선수들도 그 공을 제대로 치지 못해 쩔쩔맸대요! // Venn also liked building machines. He made one that bowled cricket balls, and it is said to have got the better of visiting Australian players in Cambridge!
* 집합 자체를 시작한 사람은 독일의 칸토어예요. 그는 "무한에도 크기가 다른 것이 있다"고 말해 모두를 놀라게 했지요. 자연수보다 실수가 더 많은 무한이랍니다. // Sets themselves began with Cantor of Germany, who shocked everyone by saying that some infinities are bigger than others: there are more real numbers than natural ones.
# 부분집합의 개수 2^n // Number of subsets 2^n
@ subsets
> 원소 1개: ∅ 과 자기 자신 → 2개 || 1 element: ∅ and itself → 2 :: 가장 작은 경우부터 // Start small
> 원소를 하나 더 넣으면 || add one more element :: 새 원소를 a라고 하자 // Call it a
> 예전 부분집합마다 a를 안 넣은 것과 넣은 것 || each old subset, without a and with a :: 하나가 둘로 갈라진다 // One splits into two
> 2 → 4 → 8 → 16 :: 원소가 하나 늘 때마다 2배 // It doubles with each element
> 2 × 2 × … × 2 = 2^n :: n개면 2를 n번 곱한다 // n elements: 2 multiplied n times
> 2^n - 1 :: 진부분집합은 자기 자신을 뺀 것 // Proper subsets leave out the set itself
> 2^(n − k) :: k개의 자리가 이미 정해졌으면 남은 n − k개만 고른다 // If k are settled, only n − k are free
& 체스판과 쌀알 // Rice on the chessboard
* 옛이야기에서 체스를 만든 사람이 왕에게 상을 청해요. "첫 칸에 쌀 한 톨, 다음 칸에 두 톨, 그다음은 네 톨, 이렇게 두 배씩 주십시오." 왕은 웃으며 허락했지요. // In an old tale the inventor of chess asks the king for a reward: one grain of rice on the first square, two on the next, then four, always doubling. The king laughs and agrees.
* 64칸을 다 채우려면 2^64 − 1 톨. 지금 전 세계가 1년에 거두는 쌀의 수백 배가 넘어요! 두 배씩 늘어나는 것의 무서운 힘이죠. 집합의 원소 64개도 부분집합을 그만큼이나 만들어요. // Filling 64 squares takes 2^64 − 1 grains, hundreds of times the world’s yearly rice crop! Such is the power of doubling, and a set of 64 elements has that many subsets, plus one.
* 라이프니츠는 1703년에 0과 1만으로 모든 수를 쓰는 법을 발표했어요. 넣으면 1, 빼면 0. 부분집합 하나가 0과 1로 된 암호 하나! 컴퓨터가 바로 이렇게 기억해요. // In 1703 Leibniz published how to write every number with 0 and 1. In is 1, out is 0, so each subset is one code of 0s and 1s, which is just how computers remember.
# 명제와 대우는 같다 // A statement equals its contrapositive
@ con:1
> p → q 가 참 = P ⊂ Q || p → q is true = P ⊂ Q :: p인 것은 모두 q라는 뜻 // Everything that is p is also q
> P ⊂ Q :: 작은 동그라미 P가 큰 동그라미 Q 안에 있다 // The small circle P lies inside the large circle Q
> Q의 밖에 있는 것을 하나 고른다 || take something outside Q :: ~q 인 것 // Something that is ~q
> 그것은 P 안에 있을 수 없다 || it cannot be in P :: P 안에 있으면 Q 안에도 있어야 하니까 // If it were in P, it would be in Q
> 그러니 P의 밖에 있다 || so it is outside P :: ~p 이다 // That is ~p
> ~q → ~p :: 대우도 참 // The contrapositive is true too
> 거꾸로도 똑같다: 대우의 대우는 처음 명제 || and back again: the contrapositive of the contrapositive is the original :: 그래서 참·거짓이 늘 함께 간다 // So they are always true or false together
& 명탐정의 무기 // The detective’s weapon
* "범인이라면 그 시각에 그 방에 있었다. 이 사람은 그 방에 없었다. 그러므로 범인이 아니다!" 추리 소설에 나오는 알리바이, 그게 바로 대우예요. // “The culprit was in the room at that time. This person was not. So this person is not the culprit!” The alibi in every detective story is a contrapositive.
* 논리를 처음 정리한 사람은 2300년쯤 전의 아리스토텔레스예요. 알렉산드로스 대왕의 가정교사였던 바로 그 사람이지요. // Logic was first set in order about 2300 years ago by Aristotle, the very man who tutored Alexander the Great.
* 1847년 불은 놀라운 생각을 했어요. "참은 1, 거짓은 0이라 하고 계산하면 어떨까?" 구두 수선공의 아들로 태어나 혼자 공부한 불의 논리는 약 90년 뒤 컴퓨터 회로가 되었답니다. // In 1847 Boole had a startling idea: call true 1 and false 0, and calculate. The son of a shoemaker, largely self-taught, he created a logic that became computer circuits about 90 years later.
# {a + b|2} ≥ √(ab) // {a + b|2} ≥ √(ab)
@ amgm
> a > 0,  b > 0 :: 양수라서 √(a), √(b)를 쓸 수 있다 // Positive, so √(a) and √(b) exist
> (√(a) - √(b))^2 ≥ 0 :: 실수의 제곱은 0 이상 // A real square is never negative
> (√(a))^2 - 2√(a)√(b) + (√(b))^2 ≥ 0 :: 차의 제곱을 펼친다 // Expand the square
> a - 2√(ab) + b ≥ 0 :: √(a)의 제곱은 a, √(a)√(b) = √(ab) // √(a) squared is a, and √(a)√(b) = √(ab)
> a + b ≥ 2√(ab) :: −2√(ab) 를 오른쪽으로 옮긴다 // Move −2√(ab) across
> {a + b|2} ≥ √(ab) :: 양쪽을 2로 나눈다 // Divide by 2
> √(a) - √(b) = 0 → a = b :: 처음 식이 0이 될 때만 등호가 된다 // Equality only when the first line is 0
& 소가죽으로 도시를 산 여왕 // The queen who bought a city with an oxhide
* 전설 속의 여왕 디도는 북아프리카에 도착해 땅을 팔라고 했어요. 그곳 왕이 놀렸지요. "소가죽 하나로 두를 수 있는 만큼만 가지시오." // The legendary queen Dido came to North Africa and asked to buy land. The local king teased her: take as much as one oxhide can enclose.
* 디도는 가죽을 아주 가늘게 잘라 긴 끈을 만들었어요. 그 끈으로 가장 넓게 두르려면? 직사각형 중에서는 정사각형이 최고이고, 어떤 모양이든 된다면 원이 최고예요. 그렇게 얻은 땅이 카르타고라는 큰 도시가 되었대요. // Dido cut the hide into thin strips and made a long cord. How do you enclose the most? Among rectangles the square wins; among all shapes, the circle. The land became, so they say, the great city of Carthage.
* 유클리드는 이 부등식을 반원 그림으로 보았어요. 반지름이 (a + b)/2, 안쪽에 세운 높이가 √ab. 반원 안의 높이는 절대로 반지름을 넘을 수 없죠. 식 한 줄이 그림 한 장! // Euclid saw this in a semicircle: the radius is (a + b)/2 and a height inside is √ab. A height in a semicircle can never beat the radius. One line of algebra, one picture!
# 드모르간의 법칙 // De Morgan’s laws
@ demorgan
> (A∪B)ᶜ 에 있다 || it is in (A∪B)ᶜ :: 아무 원소나 하나 골라 따라가 본다 // Follow any one element
> A∪B 에 없다 || it is not in A∪B :: 여집합의 뜻 // The meaning of complement
> A에도 없고 B에도 없다 || it is neither in A nor in B :: 하나에라도 있으면 합집합에 들어가 버리므로 // Being in either would put it in the union
> Aᶜ 에 있고 Bᶜ 에 있다 || it is in Aᶜ and in Bᶜ :: 각각 여집합으로 바꾸어 쓴다 // Rewrite with complements
> (A∪B)ᶜ = Aᶜ∩Bᶜ :: "그리고"이므로 교집합 // “And” means intersection
> A∩B 에 없다 = 둘 중 적어도 하나에는 없다 || not in A∩B = missing from at least one :: 둘째 법칙도 같은 방법 // The second law works the same way
> (A∩B)ᶜ = Aᶜ∪Bᶜ :: "또는"이므로 합집합 // “Or” means union
& x²년에 x살이었던 사람 // The man who was x years old in the year x²
* 드모르간은 나이를 물으면 이렇게 대답했대요. "나는 x²년에 x살이었습니다." 풀 수 있나요? 1806년에 태어나 1849년에 43살, 그리고 43² = 1849! // Asked his age, De Morgan would say: I was x years old in the year x². Can you solve it? Born in 1806, he was 43 in 1849, and 43² = 1849!
* 그의 법칙은 말로 하면 쉬워요. "짜장면 또는 짬뽕을 먹었다"가 거짓말이라면? 짜장면도 안 먹었고, 그리고 짬뽕도 안 먹은 거죠. "또는"을 부정하면 "그리고"가 돼요. // His law is easy in words. If “I ate noodles or rice” is false, then no noodles and no rice. Deny an “or” and you get an “and”.
* 드모르간은 최초의 프로그래머라고 불리는 에이다 러브레이스의 수학 선생님이기도 했어요. 지금도 프로그래머들은 긴 조건문을 줄일 때 스승의 이 법칙을 쓴답니다. // He also taught maths to Ada Lovelace, often called the first programmer. Programmers still use her teacher’s law to shorten long conditions.`;

  W.h1u7 = `
# f⁻¹의 그래프는 y = x 에 대칭 // f⁻¹ mirrors f in y = x
@ inverse2
> f(a) = b :: 점 (a, b)가 f의 그래프 위에 있다 // The point (a, b) is on the graph of f
> f^(−1)(b) = a :: 되돌리는 함수는 b를 넣으면 a // The inverse takes b back to a
> 점 (b, a)는 역함수의 그래프 위 || the point (b, a) is on the inverse’s graph :: 들어간 것과 나온 것이 바뀌었다 // Input and output have swapped
> 중점 = ({a + b|2}, {b + a|2}) || midpoint = ({a + b|2}, {b + a|2}) :: (a, b)와 (b, a)의 가운데 // Halfway between (a, b) and (b, a)
> 두 좌표가 같다 → y = x 위 || equal coordinates → on y = x :: 거울 위에 중점이 있다 // The midpoint is on the mirror
> 기울기 = {a − b|b − a} = -1 || slope = {a − b|b − a} = -1 :: 두 점을 잇는 직선의 기울기 // Slope of the line joining them
> -1 × 1 = -1 :: y = x (기울기 1)와 수직 // Perpendicular to y = x, slope 1
> 수직이등분된다 → 거울 대칭 || perpendicularly bisected → mirror image :: 점마다 그러므로 그래프 전체가 그렇다 // True for each point, so for the whole graph
& 양말과 신발, 그리고 라이프니츠 // Leibniz and his functions
* "함수(function)"라는 말은 1673년 무렵 라이프니츠가 처음 썼어요. 곡선이 "맡은 일"이라는 뜻이었지요. 우리말 함수의 함(函)은 상자! 넣으면 나오는 상자예요. // The word function was first used by Leibniz around 1673, for the job a curve does. The Korean word contains the character for “box”: put something in, something comes out.
* 라이프니츠는 곱셈, 나눗셈까지 하는 톱니바퀴 계산기도 만들었어요. "훌륭한 사람이 계산 때문에 시간을 버리는 것은 아깝다!"라고 했답니다. // Leibniz also built a calculator of gears that could multiply and divide. It is unworthy of excellent people, he said, to lose hours to calculation!
* 거울 y = x 는 종이로 직접 볼 수 있어요. 그래프를 진한 펜으로 그리고, y = x 를 따라 접어 불빛에 비춰 보세요. 뒤에서 비치는 것이 바로 역함수! // You can see the mirror with paper. Draw a graph in dark ink, fold along y = x and hold it to the light. What shines through is the inverse!
# (g∘f)⁻¹ = f⁻¹∘g⁻¹ // (g∘f)⁻¹ = f⁻¹∘g⁻¹
@ con:0
> f(a) = b,  g(b) = c :: a에서 b로, b에서 c로 두 번 간다 // From a to b, then b to c
> (g∘f)(a) = g(f(a)) = g(b) = c :: 한꺼번에 보면 a에서 c로 // In one go: a to c
> (g∘f)^(−1)(c) = a :: 되돌리면 c에서 a로 // The way back: c to a
> g^(−1)(c) = b :: 나중에 한 g부터 되돌린다 // First undo g, which came last
> f^(−1)(b) = a :: 그다음 f를 되돌린다 // Then undo f
> f^(−1)(g^(−1)(c)) = f^(−1)(b) = a :: 둘을 이어 붙인다 // Join the two
> (g∘f)^(−1) = f^(−1)∘g^(−1) :: 어떤 c에서도 같은 a로 가므로 같은 함수. 순서가 뒤집혔다! // Every c goes to the same a, so they are equal. The order has reversed!
& 헨젤과 그레텔의 돌아가는 길 // Hansel and Gretel’s way home
* 헨젤은 숲에 들어가며 조약돌을 하나씩 떨어뜨렸어요. 집에 갈 때는 마지막에 떨어뜨린 돌부터 거꾸로 주워야 하죠. 되돌아가는 길은 언제나 순서가 반대예요. // Hansel dropped pebbles on the way into the forest. Going home, you must follow them from the last one back. The way back is always in reverse order.
* 양말 신고 신발 신었다면? 벗을 때는 신발 먼저! 선물 포장도, 레고 분해도, 휴대폰의 "실행 취소" 버튼도 모두 마지막 일부터 되돌려요. // Socks on, then shoes. To undress: shoes first! Unwrapping a gift, taking LEGO apart, the “undo” button on your phone: all undo the last thing first.
* 기호 f⁻¹ 은 1813년 영국의 허셜이 썼어요. 천왕성을 발견한 천문학자 허셜의 아들이에요. 자신도 별을 관찰했고, 사진(photography)이라는 말을 널리 퍼뜨린 사람이기도 하지요. // The sign f⁻¹ was used in 1813 by John Herschel, son of the Herschel who discovered Uranus. He was an astronomer too, and he helped to spread the word photography.
# 유리함수의 점근선 // Asymptotes of a rational function
@ con:1
> x = 10, 100, 1000 → {1|x} = 0.1, 0.01, 0.001 :: x가 커질수록 0에 다가간다. 하지만 0은 되지 않는다 // As x grows it nears 0 but never gets there
> x = 0.1, 0.01, 0.001 → {1|x} = 10, 100, 1000 :: x가 0에 가까우면 끝없이 커진다 // Near x = 0 it grows without end
> y = {k|x} 의 점근선: x = 0, y = 0 || asymptotes of y = {k|x}: x = 0, y = 0 :: k를 곱해도 마찬가지 // Multiplying by k does not change that
> y - q = {k|x − p} :: 오른쪽으로 p, 위로 q 옮긴다 // Move right p and up q
> y = {k|x − p} + q :: q를 오른쪽으로 보낸다 // Move q across
> x = p,  y = q :: 그래프와 함께 점근선도 옮겨졌다 // The asymptotes moved with the graph
> 2x + 1 = 2x - 2 + 3 :: 이제 {2x + 1|x − 1}. 분모 x − 1 과 닮은 덩어리를 만들려고 −2 + 3 으로 쪼갠다 // Now {2x + 1|x − 1}: split 1 into −2 + 3 to build a copy of x − 1
> = 2(x - 1) + 3 :: 2로 묶는다 // Take out 2
> {2x + 1|x − 1} = {2(x − 1)|x − 1} + {3|x − 1} :: 분수를 둘로 나눈다 // Split the fraction
> = 2 + {3|x − 1} :: 약분하면 점근선 x = 1, y = 2 가 보인다 // Cancel, and you can read off x = 1 and y = 2
& 영원히 만나지 못하는 두 친구 // Two who never meet
* 고대 그리스의 제논은 이런 이야기를 했어요. "벽까지 남은 거리의 절반을 걷고, 또 절반을 걷고, 또 절반을 걸으면 언제 벽에 닿을까?" 늘 절반이 남으니 걸음마다 가까워지기만 하죠. // Zeno of ancient Greece told of walking half the way to a wall, then half of the rest, then half again. When do you touch the wall? Half is always left, and you only get nearer.
* 점근선도 그래요. 끝없이 다가가지만 만나지 않아요. 이름은 그리스어로 "함께 떨어지지 않는"이라는 뜻으로, 기원전 200년쯤 아폴로니우스의 책에 나와요. // Asymptotes are like that: ever nearer, never touching. The name is Greek for “not falling together” and appears in Apollonius around 200 BC.
* 생활 속에도 있어요. 식어 가는 코코아는 방 온도에 끝없이 다가가고, 피자를 나누는 친구가 늘수록 내 조각은 0에 다가가요. 그래도 0은 아니니 안심! // Everyday life has them too. Cooling cocoa creeps towards room temperature, and with more friends your slice of pizza creeps towards 0. But never quite 0, so relax!
# 무리함수 y = √(x − p) + q 의 시작점 // Where y = √(x − p) + q starts
@ sqrtfn
> y = x^2,  x ≥ 0 :: 포물선의 오른쪽 절반만 본다. 그래야 일대일대응 // Take only the right half of the parabola, so that it is one-to-one
> x = √(y) :: x에 대해 푼다. x ≥ 0 이므로 +만 // Solve for x; only +, since x ≥ 0
> y = √(x) :: x와 y를 바꾼다. 역함수이다 // Swap x and y: the inverse
> (0, 0) → (0, 0) :: 포물선의 꼭짓점이 거울에 비쳐 시작점이 되었다 // The vertex, mirrored, becomes the starting point
> y - q = √(x − p) :: 오른쪽으로 p, 위로 q 옮긴다 // Move right p and up q
> y = √(x − p) + q :: q를 옮겨 쓴다 // Move q across
> (0, 0) → (p, q) :: 시작점도 함께 옮겨진다 // The start moves too
> x - p ≥ 0 → x ≥ p :: 근호 안은 0 이상: 정의역 // Inside is not negative: the domain
> √(x − p) ≥ 0 → y ≥ q :: 근호의 값도 0 이상: 치역 // The root is not negative: the range
& 갈릴레오와 떨어지는 공 // Galileo and the falling ball
* 400년쯤 전 갈릴레오는 비스듬한 판에 공을 굴리며 시간을 쟀어요. 정확한 시계가 없어서 물통에서 흘러나온 물의 무게를 달아 시간을 재었답니다! // About 400 years ago Galileo rolled balls down a ramp and timed them. With no precise clock, he weighed the water that ran out of a vessel!
* 그가 찾은 규칙은 이래요. 시간이 2배면 거리는 4배, 3배면 9배. 거리는 시간의 제곱! 거꾸로 거리로 시간을 구하면 √ 함수가 나와요. 4배 높은 곳에서 떨어져도 시간은 2배뿐이지요. // He found that twice the time gives 4 times the distance, three times gives 9: distance goes with the square of time. Turn it round and time is a √ function: from 4 times the height, only twice the time.
* 근호 √ 는 1525년 독일의 루돌프가 책에 쓴 기호예요. 뿌리를 뜻하는 라틴어 radix의 첫 글자 r이 변한 것이라는 이야기도 있어요. 그래프도 한 점에서 뿌리처럼 뻗어 나가죠? // The sign √ is from a book by Rudolff of Germany in 1525. Some say it grew out of the r of radix, Latin for root. And does the graph not spread from a point like a root?`;
})(typeof window !== 'undefined' ? window : globalThis);
