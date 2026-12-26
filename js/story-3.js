/* 중3 공식의 유도 과정과 기원 이야기. 형식은 story-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.g3u1 = `
# √(a) × √(b) = √(ab) // √(a) × √(b) = √(ab)
@ con:2
> (√(a) × √(b))^2 :: 두 수가 같은지 보려고 먼저 제곱해 본다 // To compare two numbers, square one first
> = √(a) × √(b) × √(a) × √(b) :: 제곱은 두 번 곱하는 것 // Squaring means multiplying twice
> = (√(a) × √(a)) × (√(b) × √(b)) :: 곱셈은 순서를 바꾸어도 되므로 끼리끼리 모은다 // Order does not matter, so gather the pairs
> = a × b :: √(a)는 제곱하면 a가 되는 수이다 // √(a) is the number whose square is a
> √(a) × √(b) > 0 :: 양수끼리의 곱이므로 양수 // A product of positives
> 제곱해서 ab가 되는 양수 = √(ab) || the positive number whose square is ab = √(ab) :: 그런 양수는 딱 하나뿐 // There is only one
> √(a) × √(b) = √(ab) :: 그러니 둘은 같은 수! // So they are the same number!
> √(a^2 × b) = √(a^2) × √(b) :: 방금 만든 규칙을 거꾸로 // Use the new rule backwards
> = a√(b)  (a > 0) :: 그래서 제곱인 수는 √ 밖으로 나온다 // That is why squares step outside
& 기호 √ 의 탄생 // How √ was born
* 500년 전에는 √ 라는 기호가 없었어요. 사람들은 "제곱근"을 뜻하는 라틴말 radix(뿌리)를 통째로 쓰거나 R에 줄을 그어 썼지요. 문제 하나를 쓰려면 종이가 금세 가득 찼어요. // 500 years ago there was no √. People wrote out the Latin word radix, “root”, or an R with a stroke. One problem could fill a page.
* 1525년 독일의 크리스토프 루돌프가 책에서 짧은 기호를 쓰기 시작했어요. 왜 이런 모양일까요? radix의 첫 글자 r을 흘려 쓴 것이라는 이야기가 유명하지만, 점에 꼬리가 붙은 모양이라는 의견도 있어요. 아무도 확실히는 몰라요! // In 1525 Christoff Rudolff of Germany began using a short sign in his book. Why that shape? A popular story says it is a hurried letter r, others see a dot with a tail. Nobody knows for sure!
* 그런데 √ 에는 지붕이 없어서 √2 + 3 이 어디까지인지 헷갈렸어요. 1637년 데카르트가 위에 가로줄을 덧붙여 지붕을 올려 주었지요. 오늘 여러분이 긋는 그 줄이 바로 데카르트의 지붕이에요. // But it had no roof, so nobody knew how far √ reached in √2 + 3. In 1637 Descartes added the bar on top. The line you draw today is Descartes’ roof.
# √2 는 분수가 아니다 // √2 is not a fraction
@ con:1
> √(2) = {m|n} 이라고 해 보자 || suppose √(2) = {m|n} :: 분수로 쓸 수 있다고 믿는 척한다. 약분은 모두 끝냈다 // Pretend it can be a fraction, fully reduced
> 2 = {m^2|n^2} :: 양쪽을 제곱한다 // Square both sides
> m^2 = 2 × n^2 :: 양쪽에 n^2을 곱한다 // Multiply by n^2
> m^2은 짝수 || m^2 is even :: 2 × (자연수) 꼴이므로 // It is 2 times a whole number
> m도 짝수 || so m is even :: 홀수 × 홀수는 홀수이니, 제곱해서 짝수가 되려면 짝수뿐 // Odd × odd is odd, so only an even number has an even square
> m = 2k :: 짝수라는 말을 식으로 쓴다 // Write “even” as a formula
> (2k)^2 = 2n^2 → 4k^2 = 2n^2 :: m 대신 2k를 넣는다 // Put 2k for m
> n^2 = 2k^2 :: 양쪽을 2로 나눈다 // Divide by 2
> n도 짝수 || so n is even too :: 방금과 똑같은 까닭 // By the same argument
> m과 n이 모두 짝수 → 2로 약분된다! || both even → they cancel by 2! :: 약분을 모두 끝냈다고 했는데! // But we had finished cancelling!
> 모순 → √(2)는 분수가 아니다 || contradiction → √(2) is not a fraction
& 바다에 빠진 비밀 // The secret at the bottom of the sea
* 피타고라스의 제자들은 "세상 모든 것은 자연수와 그 비로 되어 있다"고 굳게 믿었어요. 음악도, 별도, 도형도요. 그런데 어느 날 한 제자가 아주 평범한 정사각형의 대각선을 재려다가 소름 끼치는 사실을 알아냈지요. // The followers of Pythagoras firmly believed that everything was made of whole numbers and their ratios: music, stars, shapes. Then one of them tried to measure the diagonal of a plain square and found something chilling.
* 어떤 분수로도 딱 맞지 않는 거예요! 전설에 따르면 이 비밀을 바깥에 말한 히파소스는 배를 타고 가다가 바다에 빠졌대요. 벌을 받은 것인지, 지어낸 이야기인지는 아무도 몰라요. // No fraction fits! Legend says that Hippasus, who told the secret to outsiders, drowned at sea. Whether it was punishment or a made-up tale, nobody knows.
* 그들은 이런 수를 "말할 수 없는 수"라고 불렀어요. 하지만 지금 여러분은 √(2)라고 두 글자로 말할 수 있죠! 게다가 A4 종이의 긴 변 ÷ 짧은 변이 바로 √(2)예요. 비밀의 수가 공책 속에 숨어 있었네요. // They called such numbers “unspeakable”. Yet you can say it in two symbols: √(2)! And a sheet of A4 has long side ÷ short side = √(2). The secret number has been hiding in your notebook.
# 분모의 유리화 // Rationalizing a denominator
> {6|√(3)} :: 분모가 1.7320508… 이라는 끝없는 소수이다 // The denominator is the endless 1.7320508…
> {√(3)|√(3)} = 1 :: 같은 수로 나누면 1. 1은 곱해도 값이 변하지 않는다 // A number over itself is 1, and multiplying by 1 changes nothing
> {6|√(3)} = {6|√(3)} × {√(3)|√(3)} :: 그래서 이렇게 곱해도 된다 // So we may multiply like this
> = {6 × √(3)|√(3) × √(3)} :: 위는 위끼리, 아래는 아래끼리 // Tops together, bottoms together
> = {6√(3)|3} :: √(3) × √(3) = 3. 분모에서 √ 가 사라졌다! // The root is gone from below!
> = 2√(3) :: 6 ÷ 3 = 2
> {1|√(5) − 2}: 이번에는 √(5) + 2 를 곱한다 || {1|√(5) − 2}: this time multiply by √(5) + 2 :: √(5)만 곱하면 2√(5)가 새로 생기기 때문 // Multiplying by √(5) alone would create a new 2√(5)
> (√(5) - 2)(√(5) + 2) = 5 + 2√(5) - 2√(5) - 4 :: 네 번 곱하면 √ 가 있는 두 항이 서로 지워진다 // Of the four products, the two with roots cancel
> = 5 - 4 = 1
> {1|√(5) − 2} = √(5) + 2
& 계산기가 없던 날의 나눗셈 // Division before calculators
* 50년 전까지만 해도 학생들 가방에는 계산기 대신 제곱근표가 들어 있었어요. √(3) = 1.732 를 표에서 찾아 직접 손으로 계산했지요. // Until about 50 years ago students carried tables of square roots instead of calculators. They looked up √(3) = 1.732 and worked by hand.
* 6 ÷ 1.732 를 손으로 해 보세요. 어휴! 그런데 유리화하면 2 × 1.732 = 3.464. 순식간이죠? 유리화는 게으름뱅이의 발명품이 아니라 똑똑한 사람의 지름길이었어요. // Try 6 ÷ 1.732 by hand. Phew! But rationalized it is 2 × 1.732 = 3.464, done at once. It was a clever shortcut.
* 계산기가 있는 지금은 왜 할까요? 답을 견주기 위해서예요. {6|√(3)} 과 2√(3)이 같은 수라는 걸 한눈에 알기는 어려우니, 모두 같은 모양으로 쓰자고 약속한 거랍니다. // Why bother now that we have calculators? To compare answers. It is hard to see that {6|√(3)} and 2√(3) are the same, so everyone agrees to write them in one form.
# √(a²) = ∣a∣ // √(a²) = ∣a∣
> √(9) = 3 :: 제곱해서 9가 되는 수는 3과 −3이지만, √ 는 양수만 가리키기로 약속했다 // Both 3 and −3 square to 9, but √ is agreed to mean the positive one
> a = 3: √(3^2) = √(9) = 3 :: 양수를 넣으면 그대로 나온다 // A positive goes in and comes out the same
> a = -3: √((-3)^2) = √(9) = 3 :: 음수를 넣으면 부호가 바뀌어 나온다! // A negative comes out with its sign changed!
> a ≥ 0 이면 √(a^2) = a || if a ≥ 0 then √(a^2) = a
> a < 0 이면 √(a^2) = -a || if a < 0 then √(a^2) = -a :: a가 음수이므로 −a는 양수 // a is negative, so −a is positive
> ∣a∣ = a (a ≥ 0),  -a (a < 0) :: 절댓값의 뜻과 글자까지 똑같다 // Word for word the meaning of absolute value
> √(a^2) = ∣a∣ :: 두 줄을 한 줄로 // Two lines become one
& 1 = −1 사건 // The case of 1 = −1
* 어느 장난꾸러기가 칠판에 이렇게 적었어요. "(−1)^2 = 1^2. 양쪽에 √ 를 씌우자. 그러면 −1 = 1!" 교실이 발칵 뒤집혔지요. 도대체 어디가 틀렸을까요? // A joker wrote on the board: “(−1)^2 = 1^2. Take roots of both sides. So −1 = 1!” Uproar in class. Where is the mistake?
* 범인은 √((−1)^2) = −1 이라고 쓴 곳이에요. √ 라는 문에서는 음수가 절대로 나올 수 없거든요. √((−1)^2) = √(1) = 1. 그래서 1 = 1, 아무 일도 없었답니다. // The culprit is writing √((−1)^2) = −1. No negative can ever leave through the door √. It is √(1) = 1, so 1 = 1 and all is well.
* 제곱하면 부호가 지워져요. 지워진 것은 되돌릴 수 없죠. 그래서 절댓값 기호가 "원래 부호는 모르지만 크기는 이거야"라고 알려 주는 거예요. 이 세로줄 기호는 1841년 독일의 바이어슈트라스가 쓰기 시작했어요. // Squaring rubs out the sign, and what is rubbed out cannot be restored. The absolute value bars say, “I have lost the sign, but this was the size.” Weierstrass of Germany introduced them in 1841.`;

  W.g3u2 = `
# (a + b)² = a² + 2ab + b² // (a + b)² = a² + 2ab + b²
@ square
> (a + b)^2 = (a + b)(a + b) :: 제곱은 같은 것을 두 번 곱하는 것 // Squaring means multiplying by itself
> (a + b) = M 이라 하면 M(a + b) = Ma + Mb || let (a + b) = M: M(a + b) = Ma + Mb :: 분배법칙을 한 번 // Distribute once
> = (a + b)a + (a + b)b :: M을 되돌린다 // Put M back
> = a × a + b × a + a × b + b × b :: 분배법칙을 한 번 더 // Distribute again
> = a^2 + ab + ab + b^2 :: b × a와 a × b는 같다 // b × a equals a × b
> = a^2 + 2ab + b^2 :: 그림에서 ab 직사각형이 두 개인 것과 똑같다 // Just like the two ab rectangles in the picture
> b 자리에 -b: (a + (-b))^2 || put -b for b: (a + (-b))^2 :: 빼기는 음수를 더하기 // Subtracting is adding a negative
> = a^2 + 2a(-b) + (-b)^2
> (a - b)^2 = a^2 - 2ab + b^2 :: (−b)^2 = b^2 이라 끝은 + // (−b)^2 = b^2, so it ends with +
& 그림으로 대수를 한 사람들 // Algebra done in pictures
* 2300년 전 유클리드에게는 a, b 같은 문자식도, 등호도, 제곱 기호도 없었어요. 그런데 어떻게 이 공식을 알았을까요? 모래판에 정사각형을 그렸지요! // 2300 years ago Euclid had no letters-as-numbers, no equals sign, no exponents. So how did he know this formula? He drew a square!
* "원론" 2권에는 이런 문장이 나와요. "선분을 아무 데서나 자르면, 전체의 정사각형은 조각들의 정사각형과 조각들의 직사각형 두 개를 합친 것과 같다." 숨이 차죠? 그걸 지금은 (a + b)^2 = a^2 + 2ab + b^2, 한 줄로 써요. // Book 2 of the Elements says, in effect, that if you cut a line anywhere, the square on the whole equals the squares on the parts plus two rectangles made from the parts. Out of breath? Today it is one line: (a + b)^2 = a^2 + 2ab + b^2.
* 혹시 (a + b)^2 = a^2 + b^2 이라고 쓴 적 있나요? 온 세계 학생들이 하는 실수라 "새내기의 꿈"이라는 별명까지 있어요. 색종이로 정사각형을 만들어 보면 빈자리 두 개가 바로 보인답니다. // Ever written (a + b)^2 = a^2 + b^2? Students everywhere do, so it has a nickname: “the freshman’s dream”. Build it from paper and the two empty spaces show at once.
# (a + b)(a − b) = a² − b² // (a + b)(a − b) = a² − b²
@ diffsq
> (a + b)(a - b) = a(a - b) + b(a - b) :: 앞 괄호를 하나씩 나눠 곱한다 // Distribute the first bracket
> = a^2 - ab + ba - b^2 :: 네 번의 곱셈 // Four products
> = a^2 - b^2 :: −ab와 +ba가 서로 지워진다 // −ab and +ba cancel
> 그림으로: 큰 정사각형 a^2에서 귀퉁이 b^2을 오린다 || in a picture: cut the corner b^2 from the square a^2
> 남은 ㄱ자 모양을 두 조각으로 자른다 || cut the remaining L-shape into two :: a × (a − b)와 b × (a − b) // a × (a − b) and b × (a − b)
> 폭이 둘 다 a - b 이므로 이어 붙인다 || both are a - b wide, so join them
> 길이 a + b, 폭 a - b 인 직사각형 || a rectangle a + b long and a - b wide :: 넓이는 여전히 a^2 − b^2 // The area is still a^2 − b^2
& 곱셈을 뺄셈으로 바꾼 표 // The table that turned multiplying into subtracting
* 4000년 전 바빌로니아 학교의 학생들은 점토판에 숫자를 새기며 공부했어요. 60까지의 곱셈을 외우는 건 끔찍한 일! 그래서 그들은 곱셈표 대신 제곱표를 즐겨 썼지요. // 4000 years ago pupils in Babylonian schools pressed numbers into clay. Memorizing products up to 60 was dreadful, so they loved tables of squares.
* 47 × 53 을 해야 한다면? 한가운데는 50, 떨어진 거리는 3. 그러니 50^2 − 3^2 = 2500 − 9 = 2491! 제곱표에서 두 수를 찾아 빼기만 하면 끝이에요. // For 47 × 53 the middle is 50 and each is 3 away. So 50^2 − 3^2 = 2500 − 9 = 2491! Look up two squares and subtract.
* 이 비법은 아주 오래 살아남아서, 1800년대 유럽에서도 "제곱의 4분의 1 표"라는 책이 팔렸어요. 계산기가 없던 과학자들이 두꺼운 표를 펼쳐 놓고 곱셈을 뺄셈으로 바꾸었던 거죠. // The trick lived so long that books of “quarter squares” were still sold in Europe in the 1800s. Scientists without calculators opened these thick tables to turn multiplication into subtraction.
# 합이 p, 곱이 q // Sum p, product q
@ con:0
> (x + a)(x + b) = x(x + b) + a(x + b) :: 앞 괄호를 나눠 곱한다 // Distribute the first bracket
> = x^2 + bx + ax + ab
> = x^2 + (a + b)x + ab :: bx와 ax를 모은다 // Collect bx and ax
> 이것을 x^2 + px + q 와 견준다 || compare with x^2 + px + q
> p = a + b,  q = ab :: x의 계수는 합, 상수항은 곱 // The x coefficient is the sum, the constant the product
> 거꾸로: 합이 p, 곱이 q인 a, b를 찾으면 || backwards: find a, b with sum p and product q
> x^2 + px + q = (x + a)(x + b) :: 인수분해 완성 // Factored
> x^2 + 7x + 12: 곱 12, 합 7 → 3, 4 || x^2 + 7x + 12: product 12, sum 7 → 3, 4
& 점토판 속의 수수께끼 // A riddle in clay
* 이라크의 땅속에서 나온 손바닥만 한 점토판에는 이런 문제가 적혀 있어요. "가로와 세로를 더하면 얼마, 곱하면 얼마. 가로와 세로는?" 무려 3800년 전의 수학 숙제예요! // Small clay tablets dug up in Iraq carry problems like this: “Length and width add to so much and multiply to so much. What are they?” Maths homework 3800 years old!
* 바빌로니아 학생들은 이렇게 풀었어요. 합의 절반을 구하고, 제곱하고, 곱을 빼고, 그 제곱근을 절반에 더하고 빼기! 합 7, 곱 12라면 3.5^2 − 12 = 0.25, 제곱근은 0.5. 그래서 3.5 + 0.5 = 4, 3.5 − 0.5 = 3. 딱 맞죠? // Their recipe: halve the sum, square it, subtract the product, take the root, then add it to and take it from the half. For sum 7 and product 12: 3.5^2 − 12 = 0.25, root 0.5, so 3.5 + 0.5 = 4 and 3.5 − 0.5 = 3. It works!
* 눈치챘나요? 이건 바로 근의 공식이에요! 다음 단원에서 만날 그 공식을 바빌로니아 아이들은 x도 없이 말로 외우고 있었던 거예요. // Did you notice? That is the quadratic formula! The very one in the next unit, learned by Babylonian children in words, without any x.`;

  W.g3u3 = `
# 근의 공식 // The quadratic formula
@ complete
> ax^2 + bx + c = 0  (a ≠ 0)
> x^2 + {b|a}x + {c|a} = 0 :: 양쪽을 a로 나눈다. a는 0이 아니므로 괜찮다 // Divide by a, which is not 0
> x^2 + {b|a}x = -{c|a} :: 상수항을 오른쪽으로 옮긴다 // Move the constant right
> {b|a} 의 절반 = {b|2a} || half of {b|a} = {b|2a} :: 정사각형을 만들 준비 // Getting ready to build a square
> ({b|2a})^2 = {b^2|4a^2} :: 빈 귀퉁이의 넓이 // The area of the missing corner
> x^2 + {b|a}x + {b^2|4a^2} = {b^2|4a^2} - {c|a} :: 양쪽에 똑같이 더한다 // Add it to both sides
> (x + {b|2a})^2 = {b^2|4a^2} - {c|a} :: 왼쪽이 완전한 정사각형이 되었다 // The left side is a perfect square
> {c|a} = {4ac|4a^2} :: 오른쪽을 통분하려고 위아래에 4a를 곱한다 // Multiply top and bottom by 4a for a common denominator
> (x + {b|2a})^2 = {b^2 − 4ac|4a^2}
> x + {b|2a} = ±√({b^2 − 4ac|4a^2}) :: 제곱근을 씌운다. 두 개이므로 ± // Take square roots: two of them, so ±
> √(4a^2) = 2∣a∣ :: a가 음수여도 앞에 ±가 있어 2a로 써도 된다 // Even if a is negative, the ± lets us write 2a
> x + {b|2a} = {±√(b^2 − 4ac)|2a}
> x = -{b|2a} ± {√(b^2 − 4ac)|2a} :: {b|2a}를 옮긴다 // Move {b|2a} across
> x = {−b ± √(b^2 − 4ac)|2a} :: 분모가 같으니 하나로! 완성 // Same denominator, so combine. Done!
& 귀퉁이를 채운 도서관지기 // The scholar who filled in the corner
* 1200년 전 바그다드에는 "지혜의 집"이라는 거대한 도서관이 있었어요. 거기서 일하던 알콰리즈미는 상속, 장사, 땅 나누기 문제를 쉽게 풀어 줄 책을 썼지요. 책 이름에 든 "알자브르"라는 말이 영어 algebra(대수학)가 되었어요! // 1200 years ago in Baghdad there was a great library, the House of Wisdom. There al-Khwarizmi wrote a book to help with inheritance, trade and dividing land. The word al-jabr in its title became “algebra”!
* 그는 x^2 + 10x = 39 를 이렇게 풀었어요. 정사각형 x^2 을 그리고, 옆에 폭 5짜리 띠를 두 개 붙여요. 귀퉁이가 25만큼 비었네? 채우자! 39 + 25 = 64, 큰 정사각형의 한 변은 8, 그래서 x = 3. 글자 하나 없이 그림으로요! // He solved x^2 + 10x = 39 like this. Draw the square x^2 and attach two strips 5 wide. A corner of 25 is missing? Fill it! 39 + 25 = 64, so the large square has side 8 and x = 3. All in pictures, without a single letter!
* 그의 이름은 라틴말로 옮겨지며 "알고리즘"이 되었어요. 컴퓨터가 일을 하는 순서를 부르는 바로 그 말! 여러분이 근의 공식을 쓸 때마다 1200년 전 도서관지기의 귀퉁이를 함께 채우고 있는 거예요. // His own name, turned into Latin, became “algorithm”, the word for how computers do things! Each time you use the formula you are filling in his corner once more.
# 근의 개수와 b² − 4ac // Number of roots and b² − 4ac
@ con:1
> (x + {b|2a})^2 = {b^2 − 4ac|4a^2} :: 근의 공식을 만들던 중간 단계로 돌아가 보자 // Go back to a middle step of the formula
> 4a^2 > 0 :: a가 양수든 음수든 제곱하면 양수 // Positive whatever the sign of a
> 오른쪽의 부호 = b^2 - 4ac 의 부호 || the sign of the right = the sign of b^2 - 4ac :: 양수로 나누어도 부호는 그대로 // Dividing by a positive keeps the sign
> b^2 - 4ac > 0 → 제곱해서 양수가 되는 수는 2개 → 근 2개 || b^2 - 4ac > 0 → two numbers have that square → 2 roots
> b^2 - 4ac = 0 → 제곱해서 0이 되는 수는 0뿐 → 근 1개 || b^2 - 4ac = 0 → only 0 squares to 0 → 1 root :: x = −{b|2a}, 중근 // x = −{b|2a}, a double root
> b^2 - 4ac < 0 → 제곱해서 음수가 되는 실수는 없다 → 근 0개 || b^2 - 4ac < 0 → no real number has a negative square → 0 roots
& 이름을 지어 주는 사람 // The man who gave things names
* 이 값 b^2 − 4ac 에는 "판별식(discriminant)"이라는 멋진 이름이 있어요. 1851년에 이름을 붙인 사람은 영국의 실베스터. 새 이름 짓기를 너무 좋아해서 스스로를 "수학의 아담"이라고 불렀대요. // This value has a grand name, the discriminant. It was given in 1851 by Sylvester of England, who loved inventing names so much that he called himself “the mathematical Adam”.
* 우리가 배우는 "행렬(matrix)"이라는 말도 그가 지었어요. 시도 무척 좋아해서, 어떤 시에서는 거의 모든 줄의 끝소리를 똑같이 맞췄다는 이야기도 있지요. // He also coined the word “matrix”. And he adored poetry: he is known for a poem in which hundreds of lines end with the same rhyme.
* 실베스터는 유대인이라는 이유로 케임브리지에서 시험 성적이 전체 2등이었는데도 졸업장을 받지 못했어요. 그래도 포기하지 않고 수학을 했고, 35년이 지나서야 졸업장을 받았답니다. 이름 짓기의 달인은 끈기의 달인이기도 했네요. // Because he was Jewish, Cambridge refused him a degree even though he came second in the final examination. He never gave up on mathematics, and got the degree 35 years later. A master of names, and of patience.
# AB = 0 이면 A = 0 또는 B = 0 // If AB = 0 then A = 0 or B = 0
> AB = 0 :: 두 수를 곱했더니 0이 되었다 // Two numbers multiply to 0
> 첫째 경우: A = 0 → 이미 끝 || case 1: A = 0 → already done
> 둘째 경우: A ≠ 0 || case 2: A ≠ 0 :: 그러면 A로 나누어도 된다 // Then we may divide by A
> {AB|A} = {0|A} :: 양쪽을 A로 나눈다 // Divide both sides by A
> B = 0 :: 0을 나누면 언제나 0 // Zero divided by anything non-zero is 0
> A = 0 또는 B = 0 || A = 0 or B = 0 :: 어느 경우든 둘 중 하나는 0 // Either way one of them is 0
> (x - 2)(x - 3) = 0 → x - 2 = 0 또는 x - 3 = 0 || (x - 2)(x - 3) = 0 → x - 2 = 0 or x - 3 = 0
> AB = 6 이면? 1 × 6, 2 × 3, 12 × {1|2}, … || and AB = 6? 1 × 6, 2 × 3, 12 × {1|2}, … :: 가능성이 끝없이 많다. 그래서 꼭 0이어야 한다 // Endless possibilities. That is why it must be 0
& 0의 특별한 힘 // The special power of zero
* 옛날 사람들은 0을 수로 치지 않았어요. "아무것도 없는데 무슨 수야?" 그런데 1400년쯤 전 인도의 브라마굽타가 용감하게 0의 규칙을 책에 적었지요. "어떤 수에 0을 곱해도 0이다!" // People once refused to call 0 a number. “It is nothing, so how can it be a number?” Then about 1400 years ago Brahmagupta in India bravely wrote down its rules: “Any number times zero is zero!”
* 0은 곱셈 세계의 블랙홀이에요. 무엇을 곱해도 꿀꺽! 그래서 곱이 0이라면 범인은 반드시 0이에요. 이 단순한 사실 덕분에 어려운 이차방정식이 쉬운 일차방정식 두 개로 쪼개진답니다. // Zero is the black hole of multiplication: it swallows everything. So if a product is 0, the culprit must be a 0. That simple fact splits a hard quadratic into two easy linear equations.
* 모두 왼쪽으로 옮겨 "= 0"으로 만드는 습관은 부등호를 만든 영국의 해리엇이 400년 전에 즐겨 썼어요. 기억하죠? 신대륙에 다녀온 그 수학자예요! // The habit of moving everything left to get “= 0” was a favourite of England’s Harriot 400 years ago. Remember him? The one behind < and > who sailed to America!
# b가 짝수일 때: b = 2b′ // When b is even: b = 2b′
> x = {−b ± √(b^2 − 4ac)|2a}
> x = {−2b′ ± √((2b′)^2 − 4ac)|2a} :: b 자리에 2b′를 넣는다 // Put 2b′ for b
> (2b′)^2 = 4b′^2 :: 2도 제곱된다 // The 2 is squared too
> x = {−2b′ ± √(4b′^2 − 4ac)|2a}
> 4b′^2 - 4ac = 4(b′^2 - ac) :: 공통인 4를 묶는다 // Take out the common 4
> √(4(b′^2 - ac)) = 2√(b′^2 - ac) :: 4 = 2^2 이므로 2가 밖으로 나온다 // 4 = 2^2, so a 2 steps out
> x = {−2b′ ± 2√(b′^2 − ac)|2a}
> x = {−b′ ± √(b′^2 − ac)|a} :: 세 곳의 2를 모두 약분한다 // Cancel the 2 in all three places
& 틀리지 않으려고 만든 지름길 // A shortcut to avoid slips
* x^2 − 14x + 46 = 0 을 긴 공식으로 풀면 √(196 − 184), 짧은 공식으로는 √(49 − 46) = √(3). 어느 쪽이 실수가 적을까요? // For x^2 − 14x + 46 = 0 the long formula gives √(196 − 184), the short one √(49 − 46) = √(3). Which leaves less room for slips?
* 컴퓨터가 없던 때 "컴퓨터"는 사람의 직업 이름이었어요! 하루 종일 별의 위치나 대포알의 길을 손으로 계산하는 사람들이었지요. 숫자가 작아지는 공식은 그들에게 보물이었어요. // Before machines, “computer” was a job! People sat all day working out star positions or paths of shells by hand. Any formula that kept numbers small was a treasure.
* 새 공식을 외우는 게 부담스럽다면 원래 공식만 써도 괜찮아요. 이건 "마지막에 할 약분을 미리 해 둔 것"뿐이니까요. 같은 산꼭대기로 가는 조금 완만한 길이랍니다. // If one more formula feels like too much, keep the original. This is only the cancelling done in advance: a gentler path to the same summit.`;

  W.g3u4 = `
# 꼭짓점 (p, q) // The vertex (p, q)
@ con:0
> y = ax^2 위의 점 (s, t): t = as^2 || a point (s, t) on y = ax^2: t = as^2 :: 옮기기 전의 점 하나를 잡는다 // Take one point before moving
> 오른쪽 p, 위로 q 옮긴 점을 (x, y)라 하면 || after moving p right and q up, call it (x, y)
> x = s + p,  y = t + q
> s = x - p,  t = y - q :: 거꾸로 풀면 빼기가 된다. 그래서 식에 −p가 나온다! // Solving back gives minus: that is why −p appears!
> y - q = a(x - p)^2 :: t = as^2 에 넣는다 // Put them into t = as^2
> y = a(x - p)^2 + q :: q를 옮긴다 // Move q across
> (x - p)^2 ≥ 0 :: 제곱은 음수가 되지 않는다 // A square is never negative
> x = p 일 때 (x - p)^2 = 0,  y = q || at x = p, (x - p)^2 = 0 and y = q :: 제곱이 가장 작은 곳이 곡선의 끝점 // The curve turns where the square is smallest
> 꼭짓점 (p, q) || vertex (p, q)
& 대포알의 비밀을 푼 사람 // Who solved the cannonball?
* 400년 전 사람들은 대포알이 똑바로 날아가다가 힘이 다하면 뚝 떨어진다고 믿었어요. 만화영화의 코요테처럼요! 군인들도 화가들도 그렇게 그렸지요. // 400 years ago people believed a cannonball flew straight and then, tired out, dropped down, like a cartoon coyote. Soldiers and artists drew it that way.
* 갈릴레이는 정말 그런지 궁금했어요. 비스듬한 탁자에서 잉크를 묻힌 공을 굴려 자국을 살펴보았다고 해요. 공은 앞으로는 일정하게, 아래로는 점점 빠르게 떨어지며 매끄러운 곡선을 그렸지요. 바로 포물선! // Galileo wondered. He is said to have rolled an inked ball across a slanted surface and studied its trail. The ball moved forward steadily while falling faster and faster, tracing a smooth curve: a parabola!
* 그 곡선은 2000년 전 그리스의 메나이크모스가 원뿔을 잘라 이미 찾아 둔 것이었어요. 아무 쓸모 없어 보이던 곡선이 2000년을 기다렸다가 하늘을 나는 모든 것을 설명한 거예요. // That curve had been found nearly 2000 years earlier by the Greek Menaechmus, by slicing a cone. A seemingly useless curve waited all that time and then explained everything that flies.
# 축 x = −{b|2a} // Axis x = −{b|2a}
@ con:1
> y = ax^2 + bx + c
> = a(x^2 + {b|a}x) + c :: x가 있는 두 항만 a로 묶는다 // Factor a out of the two x terms
> {b|a} 의 절반의 제곱 = {b^2|4a^2} || half of {b|a}, squared = {b^2|4a^2}
> = a(x^2 + {b|a}x + {b^2|4a^2} - {b^2|4a^2}) + c :: 더하고 바로 빼서 값은 그대로 // Add and subtract, so the value stays
> = a(x + {b|2a})^2 - a × {b^2|4a^2} + c :: 뒤의 것은 a를 곱해 밖으로 // The last part leaves, multiplied by a
> = a(x + {b|2a})^2 - {b^2|4a} + c :: a 하나가 약분된다 // One a cancels
> x + {b|2a} = 0 → x = -{b|2a} :: 괄호가 0이 되는 곳이 축 // The axis is where the bracket is 0
> 근의 공식: x = -{b|2a} ± {√(b^2 − 4ac)|2a} || the roots: x = -{b|2a} ± {√(b^2 − 4ac)|2a} :: 두 근도 이 축에서 똑같은 거리만큼 떨어져 있다! // The roots sit equally far from this axis!
& 적의 배를 불태운 거울? // Mirrors that burned ships?
* 아르키메데스가 거대한 오목거울로 햇빛을 모아 로마 군함을 불태웠다는 전설이 있어요. 정말일까요? 지금까지 여러 사람이 실험했는데, 쉽지 않다는 쪽이 많아요. 하지만 거울의 원리는 진짜예요! // Legend says Archimedes set Roman ships on fire with huge curved mirrors. True? Many have tried the experiment, mostly finding it very hard. But the principle is real!
* 포물선 모양의 거울에 축과 나란하게 들어온 빛은 모두 한 점에 모여요. 그 점이 "초점". 영어 focus는 원래 라틴말로 "불을 피우는 곳", 즉 난로라는 뜻이에요! // Light entering a parabolic mirror parallel to its axis gathers at one point, the focus. The word is Latin for “hearth”, the place of fire!
* 거꾸로 초점에 전등을 놓으면 빛이 나란히 뻗어 나가요. 자동차 전조등과 손전등이 그렇죠. 위성 안테나는 우주에서 온 약한 신호를 초점으로 모으고요. 축 하나를 잘 찾으면 우주의 목소리도 들을 수 있어요. // Turn it around: put a lamp at the focus and the light goes out in a straight beam, as in headlights and torches. Satellite dishes gather faint signals from space at the focus. Find the axis and you can hear the universe.`;

  W.g3u5 = `
# 삼각비는 왜 각만으로 정해질까 // Why ratios depend only on the angle
@ con:0
> 직각삼각형 ABC와 AB′C′, ∠A는 공통 || right triangles ABC and AB′C′ sharing ∠A
> ∠C = ∠C′ = 90° :: 둘 다 직각 // Both have a right angle
> △ABC ∽ △AB′C′ :: 두 각이 같으면 닮음 (AA) // Two equal angles make them similar (AA)
> {BC|B′C′} = {AB|AB′} :: 닮은 삼각형은 대응변의 비가 같다 // Matching sides are in the same ratio
> BC × AB′ = AB × B′C′ :: 양쪽에 분모를 곱한다 // Multiply out the denominators
> {BC|AB} = {B′C′|AB′} :: 양쪽을 AB × AB′로 나눈다. 큰 삼각형에서도 작은 삼각형에서도 높이 ÷ 빗변이 같다! // Divide by AB × AB′: opposite ÷ hypotenuse agree in both!
> sin A = {높이|빗변} || sin A = {opposite|hypotenuse} :: 크기와 상관없이 각마다 값이 하나이므로 이름을 붙일 수 있다 // One value per angle, whatever the size, so it deserves a name
> cos A = {밑변|빗변},  tan A = {높이|밑변} || cos A = {adjacent|hypotenuse},  tan A = {opposite|adjacent} :: 같은 방법으로 // In the same way
& 활시위가 옷 주름이 된 사연 // How a bowstring became a fold
* 옛날 인도의 천문학자들은 원 안의 현을 "활시위(지야)"라고 불렀어요. 둥근 호가 활, 현이 줄처럼 보였거든요. 이 말이 아라비아로 건너가 소리만 비슷하게 "지바"가 되었지요. // Astronomers of old India called a chord a bowstring, jya, for an arc and its chord look like a bow. The word travelled to Arabia and, by sound alone, became jiba.
* 아랍 글자는 모음을 쓰지 않아서 지바는 ㅈㅂ만 남았어요. 12세기에 유럽 번역가가 이것을 "자이브", 즉 옷의 주름이나 품이라는 낱말로 잘못 읽었지요. 라틴말로 옷의 주름은 sinus! // Arabic is written without vowels, leaving only the consonants jb. In the 12th century a European translator read it as jaib, a fold in a garment. The Latin for that is sinus!
* 그렇게 sine이 태어났어요. 세계에서 가장 유명한 번역 실수죠! 그래도 뜻은 변하지 않았어요. 별을 재던 활시위가 지금은 게임 속 캐릭터를 움직이고 음악 파일을 만들고 있답니다. // So sine was born, perhaps the most famous slip in translation! The meaning survived, though. The bowstring that measured stars now moves game characters and encodes music.
# 특수각의 값 // Values for 30°, 45°, 60°
@ special
> 한 변이 1인 정사각형을 대각선으로 자른다 || cut a unit square along its diagonal :: 90°가 둘로 나뉘어 45° // 90° is halved into 45°
> 대각선^2 = 1^2 + 1^2 = 2 → √(2) || diagonal^2 = 1^2 + 1^2 = 2 → √(2)
> sin 45° = {1|√(2)} = {√(2)|2} :: 위아래에 √(2)를 곱해 유리화 // Multiply top and bottom by √(2)
> tan 45° = {1|1} = 1
> 한 변이 2인 정삼각형을 반으로 자른다 || cut an equilateral triangle of side 2 in half :: 60° 하나는 그대로, 꼭대기 60°는 30°로 // One 60° stays, the top 60° becomes 30°
> 밑변 = 2 ÷ 2 = 1 || base = 2 ÷ 2 = 1
> 높이^2 = 2^2 - 1^2 = 3 → √(3) || height^2 = 2^2 - 1^2 = 3 → √(3)
> sin 60° = {√(3)|2},  cos 60° = {1|2},  tan 60° = {√(3)|1} = √(3) :: 60°의 맞은편은 √(3) // √(3) is opposite 60°
> sin 30° = {1|2},  cos 30° = {√(3)|2} :: 30°에서 보면 맞은편이 1 // From 30° the opposite side is 1
> tan 30° = {1|√(3)} = {√(3)|3}
& 가장 위대한 책의 표 // The table in “The Greatest”
* 1900년쯤 전 알렉산드리아의 천문학자 프톨레마이오스는 밤하늘의 모든 움직임을 계산하고 싶었어요. 그러려면 각도마다 현의 길이가 필요했지요. 계산기도 없이, 0.5도마다, 180도까지! // About 1900 years ago the astronomer Ptolemy in Alexandria wanted to calculate every motion in the night sky. For that he needed the chord of every angle, in half-degree steps up to 180°, with no calculator!
* 그는 정사각형, 정삼각형, 정오각형처럼 정확히 아는 도형에서 시작했어요. 그다음 각을 더하고, 빼고, 반으로 나누는 규칙을 써서 표의 빈칸을 하나씩 채워 나갔지요. // He began with shapes he knew exactly, the square, the equilateral triangle, the regular pentagon, and then used rules for adding, subtracting and halving angles to fill the table bit by bit.
* 아랍 학자들은 그 책에 감탄해 "알마게스트", 가장 위대한 책이라고 불렀어요. 1400년 넘게 세계 최고의 천문학책이었지요. 그 거대한 표의 첫 벽돌이 바로 여러분이 외우는 30°, 45°, 60°예요. // Arab scholars were so impressed they called the book Almagest, “the greatest”. It led astronomy for over 1400 years. The first bricks of that giant table are the 30°, 45°, 60° you are learning.
# 넓이 {1|2}ab sin C // Area {1|2}ab sin C
@ con:2
> S = {1|2} × 밑변 × 높이 || S = {1|2} × base × height :: 늘 알던 공식에서 시작한다 // Start from the formula you know
> 밑변 BC = a, 꼭짓점 A에서 내린 높이 = h || base BC = a, height from A = h
> 왼쪽이나 오른쪽에 생긴 직각삼각형 AHC에서 빗변 = AC = b || in the right triangle AHC the hypotenuse is AC = b
> sin C = {h|b} :: 맞은편 ÷ 빗변 // Opposite ÷ hypotenuse
> h = b sin C :: 양쪽에 b를 곱한다. 재지 못한 높이를 알아냈다! // Multiply by b: the unmeasured height is found!
> S = {1|2} × a × b sin C = {1|2}ab sin C
> C가 둔각이면 H는 변 밖에 떨어진다 || if C is obtuse, H falls outside
> ∠ACH = 180° - C → h = b sin (180° - C) :: 바깥에 생긴 직각삼각형의 각을 쓴다 // Use the angle of the outside triangle
> S = {1|2}ab sin (180° - C)
& 산을 재러 떠난 사람들 // The people who measured mountains
* 200년 전 영국 사람들은 인도 땅 전체를 삼각형으로 뒤덮기로 했어요. 무게가 반 톤이나 되는 각도기를 끌고 정글과 늪을 지나며 한 변과 각도만 재 나갔지요. 수십 년이 걸린 엄청난 모험이었어요. // 200 years ago surveyors set out to cover all of India with triangles. Dragging an angle-measuring instrument weighing half a ton through jungle and swamp, they measured one side and then just angles. It took decades.
* 1850년대, 인도의 계산원 라다나트 시크다르가 멀리서 잰 각도들을 가지고 "15번 봉우리"의 높이를 계산했어요. 결과를 보고 깜짝 놀랐지요. 세계에서 가장 높은 산이었거든요! // In the 1850s the Indian computer Radhanath Sikdar worked on angles taken from far away to find the height of “Peak XV”. The result was astonishing: it was the highest mountain in the world!
* 그 산이 바로 에베레스트예요. 티베트 사람들은 초모룽마라고 부르지요. 산에 한 발짝도 오르지 않고 높이를 알아낸 힘, 그것이 삼각비랍니다. // That was Everest, which Tibetans call Chomolungma. Its height was found without setting foot on it. Such is the power of trigonometry.
# 0°와 90°의 값 // Values at 0° and 90°
@ quarter
> 반지름이 1인 사분원 위의 점 P || a point P on a quarter circle of radius 1
> sin A = {높이|1} = 높이 || sin A = {height|1} = height :: 1로 나누면 그대로 // Dividing by 1 changes nothing
> cos A = {밑변|1} = 밑변 || cos A = {base|1} = base
> A가 0°에 다가간다 → P가 (1, 0)에 다가간다 || A approaches 0° → P approaches (1, 0)
> sin 0° = 0,  cos 0° = 1 :: 높이는 0, 밑변은 1 // Height 0, base 1
> A가 90°에 다가간다 → P가 (0, 1)에 다가간다 || A approaches 90° → P approaches (0, 1)
> sin 90° = 1,  cos 90° = 0
> tan A = {높이|밑변} = {sin A|cos A} || tan A = {height|base} = {sin A|cos A}
> tan 0° = {0|1} = 0
> tan 90° = {1|0} → 정할 수 없다 || tan 90° = {1|0} → undefined :: 0 × □ = 1 이 되는 수는 없다 // No number satisfies 0 × □ = 1
& 놀이공원의 수학 // Mathematics at the funfair
* 1893년 미국 시카고 박람회. 프랑스의 에펠탑에 질 수 없다며 조지 페리스가 말도 안 되는 것을 만들었어요. 높이 80 m, 한 번에 2000명 넘게 타는 거대한 바퀴! 최초의 대관람차예요. // Chicago World’s Fair, 1893. Determined to outdo the Eiffel Tower, George Ferris built something outrageous: a giant wheel 80 m high, carrying over 2000 people at a time! The first Ferris wheel.
* 관람차의 가운데에서 여러분까지 선을 그어 보세요. 옆에 있을 때(0°)는 가운데와 높이가 똑같으니 높이 차이가 0. 꼭대기(90°)에서는 반지름만큼 올라가 1! 바로 sin 0° = 0, sin 90° = 1 이에요. // Draw a line from the hub to yourself. At the side (0°) you are level with the hub: height 0. At the top (90°) you are one radius up: 1! That is sin 0° = 0 and sin 90° = 1.
* 그럼 꼭대기를 지나 더 돌면요? 90°가 넘어도 바퀴는 멈추지 않죠. 고등학교에서는 삼각형을 떠나 이 바퀴 위에서 sin과 cos을 다시 만나요. 그때 이 관람차를 떠올려 주세요! // And past the top? The wheel does not stop at 90°. In high school sin and cos leave the triangle and ride this very wheel. Remember it then!`;

  W.g3u6 = `
# 현에 내린 수선은 현을 이등분 // A perpendicular from O halves the chord
@ con:0
> 중심 O에서 현 AB에 수선 OH를 내린다 || drop the perpendicular OH from O to chord AB
> OA = OB = r :: 둘 다 반지름 // Both are radii
> ∠OHA = ∠OHB = 90° :: 수선이므로 // Because OH is perpendicular
> OH = OH :: 함께 쓰는 변 // The shared side
> △OAH ≡ △OBH :: 직각, 빗변, 다른 한 변이 같다 (RHS) // Right angle, hypotenuse and one side (RHS)
> AH = BH :: 합동이면 짝이 되는 변이 같다. 이등분! // Matching sides: halved!
> AH^2 + OH^2 = OA^2 = r^2 :: 직각삼각형이므로 피타고라스 정리 // A right triangle, so Pythagoras
> OH가 같으면 AH도 같다 || equal OH gives equal AH :: r^2 − OH^2 이 같으므로. 그래서 거리가 같은 현은 길이도 같다 // r^2 − OH^2 is the same, so chords at equal distance are equal
& 바퀴 수리공의 문제 // The wheelwright’s puzzle
* 옛날 어느 마을, 마차 바퀴가 돌에 부딪혀 산산조각이 났어요. 남은 건 둥근 테두리 한 조각뿐. 똑같은 크기의 바퀴를 다시 만들어야 하는데 중심이 어디인지, 얼마나 큰지 알 길이 없었지요. // In an old village a cart wheel smashed on a rock. Only one curved piece of rim was left. The wheelwright had to make an identical wheel, but where was the centre, and how big was it?
* 영리한 수리공은 조각에 줄을 팽팽히 대고(현), 줄의 한가운데에서 직각으로 테두리까지 재었어요. 줄이 80 cm, 높이가 20 cm. "r^2 = (r − 20)^2 + 40^2, 그러니까 반지름은 50 cm!" // A clever one stretched a string across the piece (a chord) and measured straight up from its middle to the rim. String 80 cm, height 20 cm. “r^2 = (r − 20)^2 + 40^2, so the radius is 50 cm!”
* 식을 풀어 보면 정말 50이에요. 이 방법은 지금도 쓰여요. 땅에 묻힌 옛 우물의 크기를 추측하는 고고학자도, 굽은 철길의 반지름을 재는 기술자도 줄 하나로 시작한답니다. // Solve it and you really get 50. The method lives on: archaeologists guessing the size of a buried well and engineers measuring a curved railway both start with one string.
# 두 접선의 길이는 같다 // Two tangents are equal
> 접선 위에서 접점 A가 아닌 점은 모두 원 밖 || every tangent point except A is outside the circle :: 한 점에서만 만나므로 // It touches at only one point
> O에서 접선까지 가장 가까운 점은 A || so A is the nearest point of the tangent to O :: 다른 점은 모두 r보다 멀다 // All the others are farther than r
> 가장 짧은 거리는 수선 → OA ⊥ PA || the shortest distance is the perpendicular → OA ⊥ PA
> ∠OAP = ∠OBP = 90° :: B에서도 똑같이 // The same at B
> OA = OB :: 반지름 // Radii
> OP = OP :: 함께 쓰는 빗변 // The shared hypotenuse
> △OAP ≡ △OBP :: RHS 합동 // RHS congruence
> PA = PB
> ∠APB + ∠AOB + 90° + 90° = 360° :: 사각형 OAPB의 네 각 // The four angles of OAPB
> ∠APB + ∠AOB = 180°
& 달이 해를 딱 가리는 날 // The day the Moon exactly hides the Sun
* 낮이 갑자기 밤처럼 어두워지고 새들이 둥지로 돌아가요. 개기일식! 달이 해를 완전히 가린 거예요. 그런데 해는 달보다 400배나 커요. 어떻게 작은 달이 커다란 해를 가릴까요? // Day turns suddenly to night and birds return to their nests. A total solar eclipse! The Moon hides the Sun. Yet the Sun is 400 times wider. How can the small Moon cover it?
* 우리 눈에서 달의 양쪽 가장자리로 접선을 두 개 그어 보세요. 그 두 접선을 쭉 늘이면… 해의 가장자리에도 거의 딱 닿아요! 해가 400배 큰 대신 400배쯤 멀리 있거든요. 놀라운 우연이죠. // Draw two tangents from your eye to the edges of the Moon and extend them… they almost exactly touch the edges of the Sun! It is 400 times wider but also about 400 times farther away. What a coincidence.
* 2300년쯤 전 아리스타르코스는 이런 접선 그림과 월식 때의 지구 그림자를 써서 해와 달의 크기를 견주려고 했어요. 숫자는 많이 틀렸지만 "해가 지구보다 훨씬 크다"는 것은 맞혔지요. 접선 두 개로 우주를 잰 거예요. // Some 2300 years ago Aristarchus used such tangents, and Earth’s shadow on the Moon, to compare the Sun and Moon. His numbers were far off, but he rightly concluded the Sun is much larger than the Earth. He measured the heavens with two tangents.
# 원주각은 중심각의 절반 // Inscribed angle is half the central angle
@ inscribed
> P에서 중심 O를 지나는 지름 PQ를 긋는다 || draw the diameter PQ from P through O :: 이등변삼각형 두 개를 만드는 보조선 // A helper line making two isosceles triangles
> OP = OA → ∠OPA = ∠OAP = ● :: 반지름이 같으니 밑각이 같다 // Equal radii, equal base angles
> ∠AOQ = ● + ● = 2 × ● :: △OPA의 외각은 안쪽 두 각의 합 // Exterior angle of △OPA
> OP = OB → ∠OPB = ∠OBP = ▲
> ∠BOQ = 2 × ▲ :: 오른쪽도 똑같이 // The same on the right
> ∠AOB = 2 × ● + 2 × ▲ = 2(● + ▲)
> ∠APB = ● + ▲
> ∠AOB = 2∠APB → ∠APB = {1|2}∠AOB
> P가 어디 있든 ∠AOB는 그대로 → 원주각은 모두 같다 || ∠AOB does not depend on P → all inscribed angles are equal
> AB가 지름이면 {1|2} × 180° = 90° || if AB is a diameter: {1|2} × 180° = 90°
& 축구에서 가장 좋은 슛 자리 // The best spot to shoot from
* 축구 선수가 골대를 바라볼 때, 양쪽 기둥까지 벌어진 각이 클수록 골을 넣기 쉬워요. 그럼 각이 똑같은 자리를 모두 이으면 어떤 모양일까요? 직선? 아니에요. 바로 원이에요! // For a footballer, the wider the angle between the goalposts, the easier the shot. Join all the spots with the same angle and what shape appears? A line? No: a circle!
* 두 기둥을 지나는 원을 그리면, 그 원 위의 어디에서 차도 골대가 똑같은 각도로 보여요. 원주각은 모두 같으니까요. 원이 작을수록 각은 커지고요. 다음 경기에서 써먹어 보세요! // Draw a circle through both posts: from anywhere on it the goal fills the same angle, because inscribed angles are equal. The smaller the circle, the wider the angle. Use it in your next match!
* 반원의 각이 90°라는 사실은 2600년 전 탈레스가 알아냈다고 해요. 너무 기뻐서 소를 바쳤다는 이야기까지 전해지지요. 별을 보며 걷다가 우물에 빠졌다는 그 사람, 하늘만 보는 줄 알았더니 원도 열심히 보고 있었네요. // The 90° in a semicircle is credited to Thales, 2600 years ago, who is said to have sacrificed an ox in joy. He is also the one who fell into a well while stargazing. He evidently kept an eye on circles too.
# 내접사각형의 대각의 합 180° // Opposite angles add to 180°
@ cyc
> ∠A는 호 BCD를 보는 원주각 || ∠A is the inscribed angle on arc BCD :: 맞은편 C를 지나는 호 // The arc passing through C
> 호 BCD의 중심각 = 2∠A || central angle of arc BCD = 2∠A
> ∠C는 호 BAD를 보는 원주각 || ∠C is the inscribed angle on arc BAD
> 호 BAD의 중심각 = 2∠C || central angle of arc BAD = 2∠C
> 두 호를 합치면 원 전체 || the two arcs make the whole circle
> 2∠A + 2∠C = 360° :: 중심에서 한 바퀴 // One full turn at the centre
> ∠A + ∠C = 180° :: 양쪽을 2로 나눈다 // Halve
> C의 외각 = 180° - ∠C = ∠A || exterior angle at C = 180° - ∠C = ∠A :: 그래서 외각은 맞은편 내각과 같다 // So it equals the opposite interior angle
& 직사각형 하나로 피타고라스를! // Pythagoras from one rectangle!
* 삼각비의 표를 만든 프톨레마이오스는 원 안의 사각형에서 놀라운 규칙을 찾았어요. "두 대각선의 곱은, 마주 보는 변끼리의 곱을 더한 것과 같다!" AC × BD = AB × CD + BC × DA. // Ptolemy, the maker of the great table, found a wonderful rule for quadrilaterals in a circle: the product of the diagonals equals the sum of the products of opposite sides. AC × BD = AB × CD + BC × DA.
* 가장 쉬운 내접사각형인 직사각형에 써 볼까요? 가로 a, 세로 b, 대각선은 둘 다 c. 그러면 c × c = a × a + b × b. 어? c^2 = a^2 + b^2, 피타고라스 정리잖아요! // Try it on the easiest one, a rectangle with sides a, b and both diagonals c: c × c = a × a + b × b. Wait, c^2 = a^2 + b^2. That is Pythagoras!
* 단 한 줄로 가장 유명한 정리가 튀어나왔어요. 원 안에 들어가는 사각형이라는 평범한 조건 속에 이렇게 큰 보물이 숨어 있었던 거예요. // The most famous theorem pops out in a single line. Such a treasure was hiding inside the modest condition “fits in a circle”.
# 접선과 현이 만드는 각 // Angle between a tangent and a chord
@ tanchord
> 접점 A에서 지름 AD를 긋는다 || draw the diameter AD from the point of contact A
> ∠DAT = 90° :: 접선은 반지름에 수직 // A tangent is perpendicular to the radius
> ∠BAT + ∠DAB = 90° :: 현 AB가 직각을 둘로 나눈다 // Chord AB splits the right angle
> ∠BAT = 90° - ∠DAB
> ∠ABD = 90° :: AD가 지름이므로 반원의 원주각 // AD is a diameter: angle in a semicircle
> ∠ADB + ∠DAB = 90° :: 직각삼각형 ABD의 두 예각 // The acute angles of △ABD
> ∠ADB = 90° - ∠DAB
> ∠BAT = ∠ADB :: 둘 다 90° − ∠DAB // Both equal 90° − ∠DAB
> ∠ADB = ∠ACB :: 같은 호 AB의 원주각 // Inscribed angles on the same arc AB
> ∠BAT = ∠ACB
& 줄을 끊으면 돌은 어디로? // Cut the string: where does the stone go?
* 줄에 돌을 묶어 빙빙 돌리다가 줄을 탁 놓으면 돌은 어디로 날아갈까요? 바깥쪽으로? 빙글빙글 계속? 정답은 놓는 순간의 접선 방향으로 똑바로! 해머던지기 선수는 이걸 몸으로 알고 있어요. // Whirl a stone on a string and let go. Does it fly outwards? Keep circling? No: straight along the tangent at that instant! Hammer throwers know this in their bones.
* 비 오는 날 자전거 바퀴에서 튀는 물방울도, 불꽃을 튀기는 그라인더도 모두 접선을 그려요. 그림이 없던 "순간의 방향"을 접선이 보여 주는 거예요. // Drops flying off a wet bicycle wheel and sparks from a grinder all draw tangents. The tangent makes visible the direction of an instant.
* 원주각의 점 P를 접점 A로 살금살금 밀어 보세요. 각은 계속 같은데 마지막 순간 현이 접선으로 변해요. "점점 다가가면 어떻게 될까?" 이 질문은 나중에 고등학교에서 미분이라는 멋진 이름을 얻는답니다. // Slide the vertex P slowly towards A. The angle stays the same, and at the last instant the chord turns into the tangent. “What happens as we get closer and closer?” In high school that question earns a grand name: calculus.`;

  W.g3u7 = `
# 편차의 합은 0 // Deviations add to 0
@ con:0
> 변량 a, b, c의 평균 m = {a + b + c|3} || the mean of a, b, c is m = {a + b + c|3}
> a + b + c = 3m :: 양쪽에 3을 곱한다 // Multiply both sides by 3
> 편차: a - m,  b - m,  c - m || deviations: a - m,  b - m,  c - m
> (a - m) + (b - m) + (c - m) :: 모두 더해 본다 // Add them all
> = a + b + c - m - m - m :: 괄호를 풀고 모은다 // Open and collect
> = (a + b + c) - 3m
> = 3m - 3m = 0 :: 첫 줄에서 얻은 것을 넣는다 // Use what we found above
> 변량이 n개여도 합 = nm → nm - nm = 0 || with n values the total is nm → nm - nm = 0
& 세상에 "평균 사람"이 있을까? // Does the average person exist?
* 1940년대 미국 공군에 큰 문제가 생겼어요. 조종석이 "평균 조종사"의 몸에 딱 맞게 만들어졌는데 자꾸 사고가 나는 거예요. 도대체 왜? // The US Air Force once had a big problem. Cockpits were built to fit the “average pilot”, yet accidents kept happening. Why?
* 길버트 대니얼스라는 젊은 연구원이 조종사 4063명의 몸을 열 군데씩 재어 보았어요. 열 군데가 모두 평균에 가까운 사람은 몇 명이었을까요? 놀랍게도 0명! // A young researcher, Gilbert Daniels, looked at ten body measurements of 4063 pilots. How many were near average in all ten? Amazingly, none!
* 평균에 맞춘 자리는 아무에게도 맞지 않는 자리였던 거예요. 그 뒤로 의자와 페달은 움직일 수 있게 바뀌었지요. 평균만 보면 사람이 사라져요. 그래서 우리는 평균에서 얼마나 떨어졌는지, 편차를 함께 본답니다. // A seat for the average fitted nobody. After that, seats and pedals were made adjustable. Look only at the mean and the people vanish. That is why we also look at deviations.
# 분산 = 제곱의 평균 − 평균의 제곱 // Variance = mean of squares − square of mean
> 분산 = {(a − m)^2 + (b − m)^2 + (c − m)^2|3} || variance = {(a − m)^2 + (b − m)^2 + (c − m)^2|3} :: 변량이 3개일 때로 해 보자 // Try it with three values
> (a - m)^2 = a^2 - 2am + m^2 :: 곱셈 공식으로 푼다 // Expand with the special product
> 셋을 더하면 (a^2 + b^2 + c^2) - 2m(a + b + c) + 3m^2 || adding the three: (a^2 + b^2 + c^2) - 2m(a + b + c) + 3m^2 :: 같은 종류끼리 모은다 // Collect like parts
> a + b + c = 3m :: 평균의 뜻 // The meaning of the mean
> = (a^2 + b^2 + c^2) - 2m × 3m + 3m^2
> = (a^2 + b^2 + c^2) - 6m^2 + 3m^2
> = (a^2 + b^2 + c^2) - 3m^2
> 3으로 나누면 {a^2 + b^2 + c^2|3} - m^2 || divide by 3: {a^2 + b^2 + c^2|3} - m^2 :: 제곱의 평균 − 평균의 제곱! // Mean of squares − square of mean!
& 홍차 맛을 알아맞힌 부인 // The lady tasting tea
* 1920년대 영국의 어느 오후, 한 부인이 말했어요. "저는 우유를 먼저 넣었는지 홍차를 먼저 넣었는지 맛만 보고 알 수 있어요." 모두 웃었지만 한 사람은 눈을 반짝였지요. 통계학자 피셔였어요. // One afternoon in 1920s England a lady declared, “I can tell by taste whether the milk or the tea went in first.” Everyone laughed, except one man whose eyes lit up: the statistician Fisher.
* "시험해 봅시다!" 그는 여덟 잔을 아무렇게나 섞어 맛보게 했어요. 우연히 다 맞힐 확률은 {1|70} 밖에 안 되지요. 전해지는 이야기로는 부인이 모두 맞혔대요! // “Let us test it!” He gave her eight cups in random order. The chance of getting all right by luck is only {1|70}. As the story goes, she got every one!
* "분산(variance)"이라는 이름을 1918년에 붙인 사람이 바로 피셔예요. 컴퓨터가 없던 그 시절, 손잡이를 돌리는 계산기로 자료를 다루던 사람들에게 "제곱의 평균 − 평균의 제곱"은 일을 확 줄여 주는 고마운 지름길이었답니다. // It was Fisher who, in 1918, gave us the name “variance”. For people working with hand-cranked calculators, “mean of squares − square of mean” was a wonderful labour saver.
# 사분위수와 상자그림 // Quartiles and box plots
@ con:1
> 자료를 작은 것부터 줄 세운다 || sort the data from the smallest :: 줄 세우지 않으면 "가운데"가 아무 뜻이 없다 // Without sorting, “middle” means nothing
> 1, 3, 4, 6, 8, 9, 12
> 한가운데 = 6 = Q2 || the middle = 6 = Q2 :: 왼쪽 3개, 오른쪽 3개 // Three on each side
> 왼쪽 절반 1, 3, 4 의 가운데 = 3 = Q1 || the middle of the left half 1, 3, 4 = 3 = Q1 :: 반을 또 반으로 // Halve the half
> 오른쪽 절반 8, 9, 12 의 가운데 = 9 = Q3 || the middle of the right half 8, 9, 12 = 9 = Q3
> 사분위범위 = 9 - 3 = 6 || interquartile range = 9 - 3 = 6
> 12를 120으로 바꾸면? 범위는 11 → 119 || change 12 to 120: the range goes 11 → 119 :: 범위는 화들짝 놀라지만 // The range panics
> 사분위범위는 그대로 6 || the interquartile range stays 6 :: 가운데 절반만 보기 때문이다 // because it looks only at the middle half
& 연필로 이름을 바꾼 발명왕 // The inventor who loved a pencil
* 미국의 통계학자 존 튜키는 숫자가 빽빽한 표를 싫어했어요. "그림은 우리가 전혀 생각하지 못한 것을 보게 해 준다!" 그래서 연필과 종이만으로 빨리 그릴 수 있는 그림을 만들었지요. // The American statistician John Tukey disliked dense tables. A picture is most valuable, he said, when it makes us notice what we never expected. So he devised plots you could draw quickly with pencil and paper.
* 그것이 1970년대에 널리 알려진 상자그림이에요. 처음 이름은 "상자와 수염 그림". 양쪽에 삐죽 나온 선이 고양이 수염 같았거든요! // The box plot became known in the 1970s. Its first name was “box-and-whisker plot”, because the lines on each side stick out like a cat’s whiskers!
* 튜키는 말 만들기의 달인이기도 했어요. 컴퓨터의 가장 작은 정보 단위 "비트(bit)"라는 이름도 그가 지었답니다. 여러분의 휴대폰 속 수십억 비트가 모두 그가 이름 붙인 아이들이에요. // Tukey was also a master of words. He coined “bit”, the smallest unit of computer information. The billions of bits in your phone all carry the name he gave them.
# 왜 제곱했다가 제곱근을 씌울까 // Why square and then take a root?
> 편차의 합 = 0 || sum of deviations = 0 :: 그냥 더하면 아무것도 알 수 없다 // Plain adding tells us nothing
> -3, -1, 1, 3 → 9, 1, 1, 9 :: 제곱하면 마이너스가 사라져 차곡차곡 쌓인다 // Squaring removes the minus signs so they pile up
> 평균 = 20 ÷ 4 = 5 = 분산 || mean = 20 ÷ 4 = 5 = variance :: 게다가 멀리 떨어진 값일수록 훨씬 크게 센다 // And far-off values count much more
> 키(cm)라면 분산의 단위는 cm^2 || for heights in cm, the variance is in cm^2 :: 키를 넓이로 말하는 셈. 이상하다! // Heights as areas? Strange!
> √(5) = 2.2… cm :: 제곱했던 것을 되돌려 다시 cm로 // Undo the squaring to get back to cm
> 표준편차 = √(분산) || standard deviation = √(variance) :: "보통 평균에서 이만큼쯤 떨어져 있다"고 읽을 수 있다 // Read it as “typically about this far from the mean”
& 잃어버린 별과 오차 // Lost planets and errors
* 1801년 가우스가 사라진 천체 세레스를 찾아낸 이야기, 기억나나요? 그때 그의 비밀 무기가 바로 "오차의 제곱"이었어요. 관측에는 언제나 조금씩 실수가 있는데, 그 실수들을 어떻게 다루었을까요? // Remember how Gauss found the lost Ceres in 1801? His secret weapon was the square of errors. Every observation is slightly off. What did he do about that?
* 그는 "오차를 제곱해 모두 더한 것이 가장 작아지는 길"을 골랐어요. 그런데 1805년 프랑스의 르장드르가 같은 방법을 먼저 책으로 냈지요. 가우스가 "나는 예전부터 쓰고 있었는데"라고 하자 르장드르는 크게 화를 냈답니다. // He chose the path that makes the sum of the squared errors smallest. But in 1805 Legendre of France published the same method first. When Gauss remarked that he had long been using it, Legendre was furious.
* 누가 먼저였든 "제곱해서 더하기"는 세상을 바꿨어요. 1893년 피어슨이 "표준편차"라는 이름을 붙였고, 오늘날 인공지능도 자기 답의 오차를 제곱해 줄여 가며 배운답니다. // Whoever was first, squaring and adding changed the world. Pearson named the standard deviation in 1893, and today many AI systems learn by shrinking the squares of their errors.`;
})(typeof window !== 'undefined' ? window : globalThis);
