/* AP Calculus 공식의 유도 과정과 기원 이야기. 형식은 story-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.ap1 = `
# 음함수의 미분 // Implicit differentiation
@ con:0
> x^2 + y^2 = 25 :: 반지름 5인 원에서 시작 // Start from a circle of radius 5
> y = y(x) :: 원 위를 걸으면 x가 변할 때 y도 따라 변한다 // Walk along the circle: as x changes, so does y
> (x^2)′ = 2x :: x를 x로 미분하는 것은 늘 하던 대로 // Differentiating x in x is as usual
> (y^2)′ = 2y × y′ :: 겉을 미분하고, 속 y의 미분 y′을 곱한다 // Outside first, then times y′, the derivative of the inside y
> (25)′ = 0 :: 변하지 않는 수 // A number that never changes
> 2x + 2y y′ = 0 :: 셋을 모은다 // Put the three together
> 2y y′ = -2x :: 2x를 옮긴다 // Move 2x across
> y′ = -{x|y} :: 2y로 나누고 2를 약분 // Divide by 2y and cancel the 2
> {y|x} × (-{x|y}) = -1 :: 반지름의 기울기 {y|x} 와 곱하면 −1, 곧 접선은 반지름과 수직! // Times the radius slope {y|x} it is −1: tangent and radius are perpendicular!
& 데카르트의 도전장 // Descartes throws down a challenge
* 1638년, 콧대 높은 데카르트는 페르마의 접선 구하는 방법이 못마땅했어요. "그 방법으로 이것도 풀 수 있나 보시지!" 하며 x³ + y³ = 3axy 라는 고약한 곡선을 내밀었어요. // In 1638 proud Descartes was not impressed by Fermat’s way of finding tangents. “Try it on this!” he said, and sent the nasty curve x³ + y³ = 3axy.
* 나뭇잎처럼 생긴 이 곡선은 y = … 로 풀기가 무척 어려워요. 그런데 페르마는 풀지 않고도 접선을 척 구해 보냈답니다. // This leaf-shaped curve is very hard to solve for y. Yet Fermat sent back its tangents without solving it at all.
* 데카르트도 결국 그 방법을 인정할 수밖에 없었어요. "풀지 말고 그대로 미분하자!" 오늘 우리가 쓰는 비법과 같은 생각이에요. // Descartes had to admit that it worked. Do not solve, just differentiate as it stands: the very idea we use today.
# 역함수의 미분 {1|f′(a)} // Inverse derivative {1|f′(a)}
@ con:1
> g = f^(-1) 이라 하자 || let g = f^(-1) :: 이름을 짧게 // A shorter name
> f(g(x)) = x :: g로 갔다가 f로 돌아오면 제자리 // Go by g, return by f, and you are back
> (f(g(x)))′ = (x)′ = 1 :: 양쪽을 x로 미분 // Differentiate both sides
> f′(g(x)) × g′(x) = 1 :: 왼쪽은 합성함수: 겉의 미분 × 속의 미분 // The left is a composite: outside × inside
> g′(x) = {1|f′(g(x))} :: f′(g(x))로 나눈다 (0이 아닐 때) // Divide by f′(g(x)), when it is not 0
> x = b → g(b) = a :: f(a) = b 이므로 거꾸로 가면 a // Since f(a) = b, going back gives a
> (f^(-1))′(b) = {1|f′(a)} :: b를 넣어 완성 // Put in b: done
& 거꾸로 돌린 영화 // The film run backwards
* 1896년 뤼미에르 형제는 일꾼들이 담을 무너뜨리는 짧은 영화를 틀었어요. 쿵! 먼지가 펄펄 날렸죠. // In 1896 the Lumière brothers showed a short film of workers knocking down a wall. Crash! Dust everywhere.
* 그런데 필름을 거꾸로 돌리자 먼지가 모여들고 담이 벌떡 일어섰어요! 관객들은 깜짝 놀라 입을 다물지 못했답니다. // Then they ran the film backwards: the dust gathered and the wall sprang up! The audience gaped.
* 역함수는 거꾸로 돌린 영화예요. 앞으로 돌릴 때 1초에 5칸을 가면, 거꾸로 볼 때는 한 칸에 {1|5}초. 그래서 빠르기가 뒤집혀요. // An inverse function is a film in reverse. If going forward covers 5 steps a second, then looking back each step takes {1|5} of a second. The rate flips over.
# (arctan x)′ = {1|1 + x²}, (arcsin x)′ // (arctan x)′ = {1|1 + x²}, (arcsin x)′
@ arctri
> y = arctan x → tan y = x :: "tan이 x가 되는 각이 y"를 거꾸로 쓴다 // y is the angle whose tangent is x: write it the other way
> {1|cos^2 y} × y′ = 1 :: 양쪽을 미분. (tan y)′ = {1|cos² y} × y′ // Differentiate: (tan y)′ = {1|cos² y} × y′
> y′ = cos^2 y :: cos² y 를 곱한다 // Multiply by cos² y
> 밑변 1, 높이 x → 빗변 √(1 + x^2) || base 1, height x → hypotenuse √(1 + x^2) :: tan y = x 인 직각삼각형을 그린다. 피타고라스! // Draw the right triangle with tan y = x and use Pythagoras!
> cos y = {1|√(1 + x^2)} :: 밑변 ÷ 빗변 // Base ÷ hypotenuse
> (arctan x)′ = {1|1 + x^2} :: 제곱하면 √ 가 사라진다 // Squaring removes the root
> y = arcsin x → sin y = x :: 이번에는 arcsin // Now arcsin
> cos y × y′ = 1 → y′ = {1|cos y} :: 양쪽을 미분하고 나눈다 // Differentiate and divide
> 빗변 1, 높이 x → 밑변 √(1 - x^2) = cos y || hypotenuse 1, height x → base √(1 - x^2) = cos y :: 다시 피타고라스. 구간 안에서 cos y는 0 이상 // Pythagoras again; cos y is not negative in range
> (arcsin x)′ = {1|√(1 - x^2)} :: 완성 // Done
& π를 100자리까지! // π to 100 places!
* 14세기 인도 케랄라의 마다바와 1671년 스코틀랜드의 그레고리는 서로 모른 채 같은 보물을 캤어요. arctan x = x − x³/3 + x⁵/5 − … 라는 끝없는 식이에요. // Madhava in 14th-century Kerala and Gregory of Scotland in 1671, unknown to each other, dug up the same treasure: arctan x = x − x³/3 + x⁵/5 − ….
* x에 1을 넣으면 π/4 = 1 − 1/3 + 1/5 − …! 원을 그리지 않고 π를 구하다니! 하지만 너무 느려서 수백 항을 더해도 겨우 두 자리쯤 맞아요. // Put x = 1 and π/4 = 1 − 1/3 + 1/5 − …! π without drawing a circle! But it is so slow that hundreds of terms give only about two decimals.
* 1706년 영국의 마친은 arctan을 영리하게 섞어 손으로 π를 100자리까지 구했어요. 오늘 배운 {1|1 + x²} 이 그 모든 일의 씨앗이랍니다. // In 1706 Machin of England mixed arctans cleverly and found 100 digits of π by hand. The seed of it all is today’s {1|1 + x²}.
# (xy)′ = y + xy′ // (xy)′ = y + xy′
> 가로 x, 세로 y인 직사각형 → 넓이 xy || rectangle x by y → area xy :: 그림으로 생각한다 // Think in pictures
> x가 h만큼, y가 k만큼 늘면 (x + h)(y + k) || x grows by h, y by k: (x + h)(y + k) :: 새 넓이 // The new area
> = xy + hy + xk + hk :: 펼친다 // Expand
> 늘어난 넓이 = hy + xk + hk || extra area = hy + xk + hk :: 처음 넓이 xy를 뺀다. 옆 띠, 위 띠, 구석 // Take away xy: a side strip, a top strip, a corner
> ÷ h → y + x × {k|h} + k :: x가 늘어난 만큼 h로 나눈다 // Divide by h, the growth of x
> h → 0 : {k|h} → y′, k → 0 :: 구석 조각은 사라진다 // The corner fades away
> (xy)′ = y + x y′ :: 띠 두 개만 남는다 // Two strips remain
& 라이프니츠도 틀렸다 // Even Leibniz slipped
* 1675년 11월, 라이프니츠는 막 미적분을 만들던 중이었어요. 공책에 이렇게 물었죠. "곱을 미분하면 미분의 곱이 될까?" // In November 1675 Leibniz was just inventing calculus. In his notes he wondered: is the derivative of a product the product of the derivatives?
* 그럴듯하죠? 하지만 x × x 만 해 봐도 1 × 1 = 1 이 되어 틀려요. 답은 2x인데! 라이프니츠도 곧 틀린 것을 알아차렸어요. // It sounds right, but try x × x: you get 1 × 1 = 1, while the answer is 2x! Leibniz soon noticed it was wrong.
* 며칠 뒤 라이프니츠는 바른 규칙을 찾아냈어요. 천재도 공책에는 틀린 줄이 있어요. 여러분의 공책에 줄 그은 자국이 있어도 자랑스러워하세요! // Before long the right rule was found. Even a genius has wrong lines in the notebook, so be proud of the crossings-out in yours!`;
  W.ap2 = `
# 관련 변화율 // Related rates
@ con:0
> A = πr^2 :: 원이면 언제나 맞는 식 // True of every circle
> A(t) = π × (r(t))^2 :: 물결이 퍼지면 r도 A도 시간에 따라 변한다 // As a ripple spreads, r and A change with time
> {dA|dt} = π × 2r(t) × {dr|dt} :: 합성함수: 겉 (…)²의 미분 × 속 r의 미분 // Composite: derivative of the square × that of r
> {dA|dt} = 2πr × {dr|dt} :: 보기 좋게 정리 // Tidy up
> 새로 생긴 띠의 둘레 ≈ 2πr || rim of the new ring ≈ 2πr :: 그림으로 확인: 띠를 펴면 긴 직사각형 // Check by picture: unroll the ring into a long rectangle
> 띠의 넓이 ≈ 2πr × 두께 || area of the ring ≈ 2πr × thickness :: 1초 동안의 두께가 {dr|dt} 이니 같은 답! // Its thickness in one second is {dr|dt}: the same answer!
& 전염병이 준 방학 // The plague holiday
* 1665년 영국에 무서운 흑사병이 돌아 대학이 문을 닫았어요. 스물두 살의 뉴턴은 짐을 싸서 시골집으로 돌아갔지요. // In 1665 the plague closed the universities of England. Newton, aged 22, packed up and went home to the countryside.
* 숙제도 시험도 없는 긴 방학에 뉴턴은 생각하고 또 생각했어요. "모든 것은 흐른다. 흐르는 양에는 흐르는 빠르기가 있다!" // In that long break without homework or exams Newton thought and thought. Everything flows, and whatever flows has a rate of flow!
* 뉴턴은 변하는 양을 "흐르는 양", 그 빠르기를 "유율"이라 불렀어요. 그러니 관련 변화율은 문제집의 한 단원이 아니라 미적분이 태어난 모습 그대로랍니다. // Newton called changing quantities “fluents” and their rates “fluxions”. So related rates are not just a chapter in a workbook: they are how calculus was born.
# 로피탈 정리 // L’Hospital’s Rule
@ con:1
> f(a) = 0,  g(a) = 0 :: 넣으면 {0|0} 이라 바로는 알 수 없다 // Substituting gives {0|0}: no answer yet
> {f(x)|g(x)} = {f(x) - 0|g(x) - 0} :: 0을 빼도 그대로 // Subtracting 0 changes nothing
> = {f(x) - f(a)|g(x) - g(a)} :: 0 대신 f(a), g(a)를 쓴다 // Write f(a) and g(a) for the zeros
> = {(f(x) - f(a)) / (x - a)|(g(x) - g(a)) / (x - a)} :: 위아래를 똑같이 x − a 로 나눈다 // Divide top and bottom by x − a
> 위: 두 점을 잇는 기울기 → f′(a) || top: slope between two points → f′(a) :: x → a 이면 미분계수의 뜻 그대로 // As x → a this is the definition of the derivative
> 아래: → g′(a) || bottom: → g′(a) :: 아래도 똑같이 // Likewise below
> → {f′(a)|g′(a)} :: g′(a)가 0이 아닐 때 완성 // Done, when g′(a) is not 0
& 돈으로 산 정리 // The rule that was bought
* 프랑스의 귀족 로피탈은 수학을 무척 사랑했어요. 1694년, 젊은 천재 요한 베르누이에게 편지를 썼죠. "해마다 300리브르를 줄 테니 새로 찾은 것을 나에게만 알려 주시오." // The French nobleman L’Hospital loved mathematics. In 1694 came a letter to young Johann Bernoulli: 300 livres a year, if you tell your discoveries to me alone.
* 돈이 필요했던 베르누이는 그러기로 했어요. 2년 뒤 로피탈이 쓴 세계 첫 미적분 교과서에 이 정리가 실렸고, 이름도 "로피탈 정리"가 되었지요. // Bernoulli needed the money and agreed. Two years later the rule appeared in L’Hospital’s book, the first calculus textbook, and took that name.
* 로피탈이 세상을 떠난 뒤 베르누이는 "그건 내 거야!" 하고 외쳤지만 아무도 믿지 않았어요. 200년이 더 지나 옛 강의 노트와 편지가 나오고서야 진실이 밝혀졌답니다. // After L’Hospital died Bernoulli cried “It was mine!”, but few believed it. Only some 200 years later did old lecture notes and letters reveal the truth.
# 선형 근사 // Linear approximation
@ key:4
> f′(a) = lim (x→a) {f(x) - f(a)|x - a} :: 미분계수의 뜻 // What the derivative means
> f′(a) ≈ {f(x) - f(a)|x - a} :: x가 a에 아주 가까우면 거의 같다 // Nearly equal when x is close to a
> f′(a)(x - a) ≈ f(x) - f(a) :: x − a 를 곱한다 // Multiply by x − a
> f(x) ≈ f(a) + f′(a)(x - a) :: f(a)를 옮긴다. 접선의 식이다! // Move f(a): this is the tangent line!
> f(x) = √(x), a = 4 → f(4) = 2, f′(4) = {1|2√(4)} = {1|4} :: √(4.1)을 구해 보자 // Let us find √(4.1)
> √(4.1) ≈ 2 + {1|4} × 0.1 = 2.025 :: 참값은 2.02485 // The true value is 2.02485
& 주판과 겨룬 물리학자 // The physicist against the abacus
* 물리학자 파인만이 브라질의 식당에서 주판 장수와 계산 시합을 했대요. 덧셈은 주판의 완승! 곱셈도 주판이 이겼어요. // The physicist Feynman told of a calculating contest with an abacus seller in a restaurant in Brazil. Adding? The abacus won easily. Multiplying? It won again.
* 약이 오른 주판 장수가 마지막으로 외쳤어요. "1729.03의 세제곱근!" 파인만은 빙긋 웃었죠. 12 × 12 × 12 = 1728 이라는 것을 알았거든요. // Then the seller demanded the cube root of 1729.03. Feynman smiled, knowing that 12 × 12 × 12 = 1728.
* 1.03만 더 크니까 12에 아주 조금만 더하면 돼요. 접선으로 어림해 12.002를 말했을 때, 주판 장수는 땀을 뻘뻘 흘리며 12를 놓고 있었답니다! // It is just 1.03 more, so add a tiny bit to 12. By the tangent idea came 12.002, while the seller, dripping with sweat, had only reached 12!`;
  W.ap3 = `
# y′ = ky 의 해는 Ae^(kt) // y′ = ky gives Ae^(kt)
@ con:1
> {dy|dt} = ky :: 늘어나는 빠르기가 지금의 양에 비례 // The rate is proportional to the amount
> {1|y} dy = k dt :: y는 왼쪽, t는 오른쪽으로 // y to the left, t to the right
> ∫ {1|y} dy = ∫ k dt :: 양쪽에 적분 기호 // Integrate both sides
> ln∣y∣ = kt + C :: 적분상수는 하나로 모은다 // One constant is enough
> ∣y∣ = e^(kt + C) :: ln을 없애려고 e의 지수로 올린다 // Raise e to both sides to undo ln
> ∣y∣ = e^(C) × e^(kt) :: 지수의 합은 곱으로 // A sum in the power is a product
> y = ±e^(C) × e^(kt) = Ae^(kt) :: ±e^(C) 는 그냥 어떤 수이니 A라 부른다 // ±e^(C) is just some number: call it A
> t = 0 → y(0) = A × 1 = A :: A는 처음 양이었다! // A was the starting amount!
& 얼음 속 사람의 나이 // The age of the ice man
* 1991년 알프스를 오르던 두 등산객이 얼음에서 사람을 발견했어요. 신고를 받은 사람들은 얼마 전에 조난당한 사람인 줄 알았죠. // In 1991 two hikers in the Alps found a body in the ice. People thought it was a climber lost not long ago.
* 과학자들은 몸속의 탄소-14를 쟀어요. 살아 있을 때는 늘 채워지지만 죽고 나면 y′ = ky 를 따라 줄어들고, 약 5730년마다 절반이 되거든요. // Scientists measured the carbon-14. Living things keep topping it up; after death it falls by y′ = ky, halving about every 5730 years.
* 남은 양은 절반을 조금 넘었어요. 놀랍게도 5000년도 더 된 사람이었던 거예요! "외치"라는 이름을 얻은 이 사람은 피라미드보다도 나이가 많답니다. 이 시계를 만든 리비는 1960년에 노벨상을 받았어요. // A little over half was left: this person had lived more than 5000 years ago! “Ötzi” is older than the pyramids. Libby, who built this clock, won the Nobel Prize in 1960.
# 변수분리가 되는 까닭 // Why separation works
@ con:0
> {dy|dx} = {x|y} :: dy와 dx를 정말 떼어도 될까? // May we really pull dy and dx apart?
> y × {dy|dx} = x :: 떼지 말고 y를 곱하기만 한다 // Do not split: just multiply by y
> ∫ y × {dy|dx} dx = ∫ x dx :: 양쪽을 x로 적분한다. 정당하다! // Integrate both in x: perfectly legal!
> {dy|dx} dx = dy :: 치환적분에서 늘 쓰던 규칙 // The rule we always use in substitution
> ∫ y dy = ∫ x dx :: 떼어서 옮긴 것과 똑같은 모양이 되었다 // Exactly what splitting gives
> {y^2|2} = {x^2|2} + C :: 양쪽을 적분 // Integrate each side
> y^2 - x^2 = 2C :: 2를 곱하고 정리하면 쌍곡선 가족 // Times 2: a family of hyperbolas
& 기호 하나가 이긴 나라 // The country won by a symbol
* 뉴턴은 미분을 글자 위의 점 하나로 썼고, 라이프니츠는 dy/dx 라고 분수처럼 썼어요. "왜 저렇게 길게 써?" 하는 사람도 있었죠. // Newton wrote a derivative as a dot over a letter; Leibniz wrote dy/dx like a fraction. Why so long, some asked?
* 그런데 1691년 라이프니츠는 이 기호의 마법을 보여 주었어요. dy는 이쪽, dx는 저쪽! 분수처럼 떼어 옮기면 어려운 방정식이 스르르 풀렸거든요. // But in 1691 Leibniz showed the magic in the sign: dy here, dx there! Move them like a fraction and hard equations melt away.
* 유럽 대륙은 이 기호로 날개를 달았고, 점을 고집한 영국은 100년 넘게 뒤처졌다고 해요. 좋은 기호는 대신 생각해 주는 친구랍니다. // With it the Continent took wing, while Britain, loyal to the dot, is said to have lagged a century. A good symbol is a friend who thinks for you.
# 로지스틱 {dy|dt} = ky(1 − {y|M}) // Logistic {dy|dt} = ky(1 − {y|M})
@ key:5
> {dy|dt} = ky :: 자리가 넉넉할 때 // When there is plenty of room
> 남은 자리의 비율 = 1 - {y|M} || share of room left = 1 - {y|M} :: 한계 M 가운데 y만큼 찼다 // y of the limit M is taken
> {dy|dt} = ky × (1 - {y|M}) :: 빠르기에 남은 자리의 비율을 곱한다 // Multiply the rate by the room left
> y 가 작으면 1 - {y|M} ≈ 1 || small y: 1 - {y|M} ≈ 1 :: 처음에는 지수처럼 // At first like an exponential
> y = M → {dy|dt} = 0 :: 꽉 차면 멈춘다 // It stops when full
> ky - {k|M}y^2 :: 가장 빠른 곳을 찾으려고 펼친다: y의 이차식 // To find the fastest point, expand: a quadratic in y
> = -{k|M}(y^2 - My) :: −{k|M} 로 묶는다 // Factor out −{k|M}
> = -{k|M}(y - {M|2})^2 + {kM|4} :: 완전제곱식으로 // Complete the square
> y = {M|2} 에서 가장 빠름 || fastest at y = {M|2} :: 꼭짓점! // The vertex!
& 순록 섬의 비극 // The island of reindeer
* 1944년 베링 해의 외딴 섬 세인트매슈에 순록 29마리가 도착했어요. 늑대도 없고 맛있는 이끼는 가득! 순록들에게는 천국이었죠. // In 1944, 29 reindeer landed on lonely St Matthew Island in the Bering Sea. No wolves, and thick tasty lichen: reindeer heaven.
* 순록은 지수함수처럼 불어나 1963년에는 6000마리나 되었어요. 하지만 이끼는 다 사라져 갔고, 혹독한 겨울이 지나자 겨우 42마리만 남았어요. // They grew like an exponential to 6000 by 1963. But the lichen was gone, and after one harsh winter just 42 were left.
* 벨기에의 페르휠스트는 이미 1838년에 말했어요. "땅과 먹이에는 한계가 있다!" 그래서 식에 브레이크 (1 − y/M)을 달았지요. 이 작은 괄호가 자연의 경고랍니다. // Verhulst of Belgium had said it back in 1838: land and food have limits! So a brake, (1 − y/M), was fitted. That little bracket is nature’s warning.
# 오일러 방법 // Euler’s method
@ key:4
> y′(x) = lim (h→0) {y(x + h) - y(x)|h} :: 미분의 뜻 // What a derivative means
> y′(x) ≈ {y(x + h) - y(x)|h} :: h를 0으로 보내지 말고 작은 수로 멈춘다 // Do not send h to 0; stop at a small number
> h × y′(x) ≈ y(x + h) - y(x) :: h를 곱한다 // Multiply by h
> y(x + h) ≈ y(x) + h × y′(x) :: y(x)를 옮긴다 // Move y(x)
> 새 y = 지금 y + h × 기울기 || new y = old y + h × slope :: 말로 하면 이것 // In words
> 새 점에서 다시 기울기를 재고 되풀이 || measure the slope at the new point, repeat :: 걸음마다 방향을 고친다 // Correct the direction at each step
& 우주선을 집으로 데려온 옛날 방법 // The old method that brought a spaceship home
* 1962년, 미국의 우주비행사 글렌이 지구를 도는 비행을 앞두고 있었어요. 새 컴퓨터가 길을 계산했지만 글렌은 말했죠. "캐서린에게 확인해 달라고 하세요!" // In 1962 the astronaut John Glenn was about to orbit the Earth. A new computer had worked out the path, but Glenn said: get Katherine to check the numbers!
* 캐서린 존슨은 계산을 하나하나 손으로 다시 해냈어요. 영화 "히든 피겨스"에는 존슨이 칠판 앞에서 "오일러 방법… 오래됐지만 통해!" 하고 깨닫는 장면이 나와요. // Katherine Johnson went through it all by hand. In the film Hidden Figures there is a scene at the blackboard where Johnson realises that old Euler’s method will do it.
* 오일러는 1768년에 이 방법을 책에 실었어요. 그 무렵 거의 앞을 보지 못했지만 머릿속으로 계산을 계속했답니다. 200년 뒤 우주선을 돕게 될 줄은 몰랐겠죠! // Euler published it in 1768, nearly blind by then but still calculating in the head, and could hardly have guessed it would help a spaceship two centuries later!`;
  W.ap4 = `
# 평균값 {1|b − a}∫ f(x) dx // Average value {1|b − a}∫ f(x) dx
@ con:0
> n곳에서 높이를 잰다: f(x₁), f(x₂), …, f(xₙ) || measure the height at n spots: f(x₁), f(x₂), …, f(xₙ) :: a부터 b까지 고른 간격으로 // Evenly spaced from a to b
> 평균 ≈ {f(x₁) + f(x₂) + … + f(xₙ)|n} || average ≈ {f(x₁) + f(x₂) + … + f(xₙ)|n} :: 우리가 아는 보통의 평균 // The ordinary average
> Δx = {b - a|n} → n = {b - a|Δx} :: 한 칸의 너비로 n을 바꿔 쓴다 // Rewrite n with the width of one step
> {1|n} = {Δx|b - a} :: 뒤집는다 // Flip it
> 평균 ≈ {1|b - a} × (f(x₁)Δx + … + f(xₙ)Δx) || average ≈ {1|b - a} × (f(x₁)Δx + … + f(xₙ)Δx) :: {1|n} 자리에 넣는다 // Put it in for {1|n}
> f(xᵢ)Δx = 가는 직사각형의 넓이 || f(xᵢ)Δx = area of a thin rectangle :: 높이 × 너비 // Height × width
> n → ∞ : 합 → ∫[a, b] f(x) dx || n → ∞ : sum → ∫[a, b] f(x) dx :: 정적분의 뜻 // The meaning of the integral
> 평균 = {1|b - a} ∫[a, b] f(x) dx || average = {1|b - a} ∫[a, b] f(x) dx :: 완성 // Done
& 소의 몸무게를 맞혀라! // Guess the weight of the ox!
* 1906년 영국의 가축 박람회에서 소의 몸무게 맞히기 대회가 열렸어요. 약 800명이 표를 사서 저마다 숫자를 적었죠. 농부도, 정육점 주인도, 소를 잘 모르는 사람도요. // At a livestock fair in England in 1906 people could guess the weight of an ox. About 800 bought tickets: farmers, butchers, and folk who knew nothing of oxen.
* 여든네 살의 과학자 골턴은 그 표를 모두 빌려 와 분석했어요. 많은 사람의 짐작은 틀릴 거라고 생각했거든요. // The 84-year-old scientist Galton borrowed all the tickets, expecting the crowd to be hopeless.
* 그런데 모두의 평균이 진짜 무게와 겨우 1파운드(약 0.5 kg)쯤 달랐어요! 큰 쪽 실수와 작은 쪽 실수가 서로 지워진 거예요. 울퉁불퉁한 것을 고르게 펴는 힘, 그것이 평균이에요. // Yet the average of them all was within about 1 pound of the truth! Errors above and below had cancelled. Smoothing out bumps is the power of an average.
# 원판과 구멍 난 원판 // Discs and washers
@ con:1
> 입체를 두께 dx로 얇게 썬다 || slice the solid into thickness dx :: 축과 수직으로 칼질한다 // Cut at right angles to the axis
> 한 조각 = 납작한 원기둥 || one slice = a flat cylinder :: 돌려서 만들었으니 단면은 원 // It was spun, so each slice is round
> 한 조각의 부피 = πr^2 × dx || volume of a slice = πr^2 × dx :: 밑넓이 × 높이 // Base area × height
> V = ∫[a, b] πr^2 dx = π ∫[a, b] r^2 dx :: 조각을 모두 더하고 π는 앞으로 // Add all the slices; π comes out in front
> 구멍이 있으면: 큰 원 πR^2, 구멍 πr^2 || with a hole: big circle πR^2, hole πr^2 :: 단면이 고리 모양 // The slice is a ring
> 고리의 넓이 = πR^2 - πr^2 = π(R^2 - r^2) || ring area = πR^2 - πr^2 = π(R^2 - r^2) :: 큰 원에서 구멍을 뺀다 // Take the hole from the big circle
> V = π ∫[a, b] (R^2 - r^2) dx :: 고리를 모두 쌓는다 // Stack all the rings
& 결혼식 날 화가 난 천문학자 // The astronomer who fumed at a wedding
* 1613년, 케플러의 결혼 잔치에 쓸 포도주가 도착했어요. 장사꾼은 통 옆구멍에 막대기를 비스듬히 쑥 넣더니 젖은 길이만 보고 값을 매겼어요. // In 1613 wine arrived for Kepler’s wedding. The merchant pushed a rod slantwise through the hole of a barrel and set the price from the wet length alone.
* "잠깐! 길쭉한 통이나 뚱뚱한 통이나 막대 길이가 같으면 값도 같다고요?" 케플러는 신랑인 것도 잊고 머리를 굴리기 시작했어요. // “Wait! A long barrel and a fat one cost the same if the rod reads the same?” Forgetting the party, Kepler began to think.
* 1615년 케플러는 통을 얇은 원판으로 썰어 부피를 구하는 책을 펴냈어요. 뜻밖에도 그 지방의 통은 꽤 알맞은 모양이었대요. 결혼식의 투덜거림이 적분의 조상이 된 거예요! // In 1615 came a book that sliced barrels into thin discs. It turned out that the local barrels had rather a good shape after all. A wedding grumble became an ancestor of the integral!
# 공으로 확인하기: {4|3}πr³ // Check on a ball: {4|3}πr³
@ ball
> x^2 + y^2 = r^2 → y^2 = r^2 - x^2 :: 원의 식을 y²에 대해 푼다 // Solve the circle for y²
> 원판 하나 = πy^2 dx = π(r^2 - x^2) dx || one disc = πy^2 dx = π(r^2 - x^2) dx :: 원판의 반지름이 y // y is the radius of the disc
> V = π ∫[-r, r] (r^2 - x^2) dx :: 왼쪽 끝부터 오른쪽 끝까지 // From the left end to the right
> = π[r^2 x - {x^3|3}]⟨-r, r⟩ :: r은 정해진 수라서 r²의 적분은 r²x // r is fixed, so r² integrates to r²x
> = π((r^3 - {r^3|3}) - (-r^3 + {r^3|3})) :: r과 −r을 넣어 뺀다 // Put in r and −r and subtract
> = π(2r^3 - {2r^3|3}) :: 괄호를 푼다 // Open the brackets
> = π × {6r^3 - 2r^3|3} = {4|3}πr^3 :: 통분하면 중학교 때 외운 공식! // Common denominator: the formula from middle school!
& 기도책 밑에 숨은 보물 // The treasure beneath a prayer book
* 1906년 덴마크의 학자 하이베르는 이스탄불에서 낡은 기도책을 살펴보다 눈이 휘둥그레졌어요. 글자 밑에 지워진 다른 글자가 희미하게 보였거든요. // In 1906 the Danish scholar Heiberg studied an old prayer book in Istanbul and stared: beneath the writing were the ghosts of other letters.
* 양피지가 귀하던 시절, 누군가 옛 책을 긁어 내고 그 위에 기도문을 쓴 거예요. 지워진 글은 바로 1000년 넘게 사라졌던 아르키메데스의 "방법"이었어요! // Parchment was costly, so someone had scraped off an old book to write prayers. The erased text was Archimedes’ lost “Method”!
* 거기에는 공을 얇은 조각으로 썰어 상상의 저울에 올려 부피를 구하는 비법이 적혀 있었어요. 2200년 전에 적분의 문 앞까지 갔던 거예요. 우리는 그 문을 일곱 줄로 지나왔네요! // It told how to slice a ball and weigh the slices on an imaginary balance. 2200 years ago Archimedes stood at the door of the integral, and we have just walked through it in seven lines!
# 평균 높이가 되는 곳 f(c)가 꼭 있다 // Somewhere f(c) equals the average
@ con:0
> 최솟값 m, 최댓값 M → m ≤ f(x) ≤ M || minimum m, maximum M → m ≤ f(x) ≤ M :: 닫힌 구간의 연속함수는 둘 다 가진다 // A continuous function on a closed interval has both
> m(b - a) ≤ ∫[a, b] f(x) dx ≤ M(b - a) :: 낮은 직사각형 ≤ 넓이 ≤ 높은 직사각형 // Low rectangle ≤ area ≤ high rectangle
> m ≤ {1|b - a} ∫[a, b] f(x) dx ≤ M :: b − a 로 나눈다. 가운데가 평균값 // Divide by b − a: the middle is the average
> f 는 m에서 M까지 끊기지 않고 간다 || f goes from m to M without a break :: 연속이므로 // Because it is continuous
> 그 사이의 높이를 모두 지난다 || it passes every height between :: 사잇값 정리 // The intermediate value theorem
> f(c) = {1|b - a} ∫[a, b] f(x) dx 인 c가 있다 || so some c has f(c) = {1|b - a} ∫[a, b] f(x) dx :: 평균 높이도 그중 하나! // The average height is one of them!
& 딱 걸린 과속 운전자 // The speeder who was caught
* 고속도로의 "구간 단속"을 아나요? 입구와 출구에 카메라가 있고, 그 사이에는 아무도 없어요. 한 운전자가 생각했죠. "카메라 앞에서만 천천히 가면 돼!" // Do you know average-speed cameras? One at the start of a stretch, one at the end, nothing between. A driver thinks: I just slow down at the cameras!
* 그런데 벌금 고지서가 날아왔어요. 10 km를 5분 만에 지났으니 평균 시속이 120 km. 제한은 100 km인데 말이에요! // Then a fine arrives. 10 km in 5 minutes is an average of 120 km/h, and the limit is 100!
* 속도계의 바늘은 숫자를 건너뛰지 못해요. 평균이 120이면 정확히 120으로 달린 순간이 꼭 있었다는 뜻이죠. 운전자를 잡은 것은 카메라가 아니라 평균값 정리였어요! // A speedometer needle cannot skip numbers. An average of 120 means there was a moment at exactly 120. It was not the camera but the mean value theorem that caught them!`;
  W.ap5 = `
# 부분분수 // Partial fractions
@ con:0
> {1|x + a} - {1|x + b} :: 답부터 짐작하고 거꾸로 통분해 본다 // Guess the answer first and combine it
> = {(x + b)|(x + a)(x + b)} - {(x + a)|(x + a)(x + b)} :: 분모를 똑같이 // Make the denominators equal
> = {(x + b) - (x + a)|(x + a)(x + b)} :: 분자끼리 뺀다 // Subtract the tops
> = {b - a|(x + a)(x + b)} :: x − x = 0, x가 사라졌다! // x − x = 0: the x is gone!
> {1|b - a}({1|x + a} - {1|x + b}) = {1|(x + a)(x + b)} :: 양쪽을 b − a 로 나누면 완성 // Divide both sides by b − a: done
> a = 0, b = 1 → {1|x(x + 1)} = {1|x} - {1|x + 1} :: 수를 넣어 확인 // Check with numbers
& 거장의 틀린 예언 // A master’s wrong prophecy
* 1702년 라이프니츠와 요한 베르누이는 저마다 분수를 쪼개 적분하는 방법을 찾아냈어요. 분모를 일차식과 이차식으로 인수분해하기만 하면 끝! // In 1702 Leibniz and Johann Bernoulli each found how to integrate fractions by breaking them up. Just factor the denominator into linear and quadratic pieces!
* 그런데 라이프니츠는 고개를 갸웃했어요. "x⁴ + 1 은 그렇게 쪼개지지 않을 텐데? 그럼 이 방법이 안 통하는 분수도 있겠군." // But Leibniz frowned: x⁴ + 1 surely does not break up like that, so there must be fractions where the method fails.
* 아뿔싸, 사실은 쪼개져요! x⁴ + 1 = (x² + √2 x + 1)(x² − √2 x + 1). 한번 펼쳐 보세요. 미적분을 만든 거장이 놓친 것을 여러분은 확인할 수 있어요! // Oops, it does! x⁴ + 1 = (x² + √2 x + 1)(x² − √2 x + 1). Multiply it out: you can check what the master himself missed!
# 가리기 방법이 되는 까닭 // Why cover-up works
@ key:1
> {5x + 1|(x - 1)(x + 2)} = {A|x - 1} + {B|x + 2} :: 이렇게 나뉜다고 하자 // Suppose it splits like this
> (x - 1)(x + 2)를 양쪽에 곱한다 || multiply both sides by (x - 1)(x + 2) :: 분모를 없앤다 // To clear the denominators
> 5x + 1 = A(x + 2) + B(x - 1) :: 자기 분모만 약분된다 // Each loses only its own denominator
> x = 1 → 5 + 1 = A × 3 + B × 0 :: B의 짝이 0이 되어 사라진다 // B’s partner becomes 0
> 6 = 3A → A = 2 :: 3은 가리고 남은 (x + 2)에 1을 넣은 값 // The 3 is what is left, x + 2, at x = 1
> x = -2 → -10 + 1 = A × 0 + B × (-3) :: 이번에는 A가 사라진다 // Now A vanishes
> -9 = -3B → B = 3 :: 가리기 = 이 계산을 눈으로 하는 것 // Covering up is this sum done by eye
& 학교를 일찍 떠난 천재 // The genius who left school early
* 영국의 헤비사이드는 열여섯 살에 학교를 그만두고 전신 기사가 되었어요. 병을 앓아 귀도 잘 들리지 않았죠. 하지만 혼자 책을 읽으며 전기의 비밀을 파고들었어요. // Heaviside of England left school at sixteen and became a telegraph operator, hard of hearing from an illness, yet dug into the secrets of electricity alone with books.
* 헤비사이드의 계산은 번개처럼 빨랐지만 "왜 되는지"를 증명하지 않아 수학자들이 화를 냈어요. 대답이 걸작이에요. "소화가 되는 원리를 모른다고 저녁을 굶으란 말이오?" // The sums were quick as lightning but without proofs, and mathematicians grumbled. The reply was in this spirit: should I refuse my dinner because I do not understand digestion?
* 손으로 가리는 이 비법에도 헤비사이드의 이름이 붙어 있어요. 우리는 방금 왜 되는지까지 증명했으니 저녁도 먹고 소화도 이해한 셈이네요! // The cover-up trick bears Heaviside’s name. As we have just proved why it works, we get our dinner and understand digestion as well!
# ∫[1, ∞] {1|x^p} dx = {1|p − 1} // ∫[1, ∞] {1|x^p} dx = {1|p − 1}
@ key:4
> ∫[1, t] {1|x^p} dx = ∫[1, t] x^(-p) dx :: ∞ 대신 t, 분수는 음수 지수로 // t for ∞, and a negative power for the fraction
> = [{x^(1 - p)|1 - p}]⟨1, t⟩ :: 지수를 1 올리고 그 수로 나눈다 (p ≠ 1) // Raise the power by 1 and divide by it, p ≠ 1
> = {t^(1 - p) - 1|1 - p} :: t와 1을 넣어 뺀다 // Put in t and 1 and subtract
> p > 1 → 1 - p < 0 → t^(1 - p) → 0 :: 음수 지수는 분모로 가서 0이 된다 // A negative power goes below and dies away
> {0 - 1|1 - p} = {1|p - 1} :: 위아래에 −1을 곱한다. 수렴! // Multiply top and bottom by −1: it converges!
> p < 1 → t^(1 - p) → ∞ :: 양수 지수라 끝없이 커진다. 발산 // A positive power grows for ever: diverges
> p = 1 → ∫[1, t] {1|x} dx = ln t → ∞ :: 이때만 ln. 느리지만 끝없이 // Only here is it ln: slow but endless
& 채울 수는 있는데 칠할 수는 없는 나팔 // The horn you can fill but not paint
* 1641년쯤 이탈리아의 토리첼리는 y = 1/x 을 빙글 돌려 끝없이 긴 나팔을 상상했어요. 계산해 보니 깜짝 놀랄 일! 끝이 없는데 부피는 겨우 π였어요. // Around 1641 Torricelli of Italy imagined y = 1/x spun into an endless horn. The sum was a shock: it never ends, yet its volume is only π.
* 더 이상한 건 겉넓이가 무한대라는 거예요. 그러니까 페인트를 부어 가득 채울 수는 있는데, 겉을 칠하기에는 페인트가 모자라요! // Stranger still, its surface is infinite. You can fill it with paint, but never have enough paint to coat it!
* 철학자 홉스는 이런 이야기를 이해하려면 "미쳐야 한다"며 화를 냈어요. 사람들은 이 신기한 나팔에 천사의 이름을 붙여 "가브리엘의 뿔"이라고 불러요. // The philosopher Hobbes grumbled that to make sense of it one would have to be mad. The strange horn was later named after an angel: Gabriel’s Horn.
# 끝없이 높은 곳의 넓이 ∫[0, 1] {1|√(x)} dx = 2 // A finite area under an endless wall
> x → 0 이면 {1|√(x)} → ∞ || as x → 0, {1|√(x)} → ∞ :: 0에서 벽이 끝없이 높다 // The wall at 0 is endlessly high
> ∫[t, 1] {1|√(x)} dx (0 < t < 1) :: 위험한 0 대신 조금 떨어진 t에서 시작 // Start at t, a little away from the danger at 0
> {1|√(x)} = x^(-1/2) :: 지수로 바꾼다 // Write it as a power
> ∫ x^(-1/2) dx = {x^(1/2)|1/2} = 2√(x) :: 지수를 1 올려 {1|2}, 그 수로 나눈다 // Raise the power by 1 to {1|2} and divide by it
> [2√(x)]⟨t, 1⟩ = 2√(1) - 2√(t) = 2 - 2√(t) :: 넣어서 뺀다 // Substitute and subtract
> t → 0 : 2√(t) → 0 → 2 :: 끝없이 높아도 넓이는 딱 2 // Endlessly high, yet the area is exactly 2
& 너무 많이 써서 규칙이 생긴 수학자 // So many papers they made a rule
* 프랑스의 코시는 "∞를 그냥 넣지 말고 극한으로 다가가자"고 정리한 사람이에요. 덕분에 이상적분이 튼튼해졌죠. // Cauchy of France taught us not to plug in ∞ but to approach it by limits. That put improper integrals on solid ground.
* 그런데 이 사람, 논문을 너무 많이 썼어요! 평생 약 800편. 어떤 때는 매주 학술지에 새 글을 보냈대요. // But Cauchy wrote far too much! About 800 papers in one lifetime, sometimes a new one every week.
* 인쇄비를 걱정한 과학 아카데미가 "논문은 4쪽까지"라는 규칙을 만들었는데, 코시 때문이라는 이야기가 전해져요. 끝없는 것을 유한하게 줄이는 솜씨는 아카데미도 만만치 않네요! // Worried about printing costs, the Academy set a limit of four pages, and the story goes that Cauchy was the reason. So the Academy too knew how to make the endless finite!`;
  W.ap6 = `
# {dy|dx} = {dy/dt|dx/dt} // {dy|dx} = {dy/dt|dx/dt}
@ key:1
> Δt 동안 옆으로 Δx, 위로 Δy || in Δt: Δx across, Δy up :: 점이 조금 움직였다 // The point has moved a little
> 기울기 ≈ {Δy|Δx} || slope ≈ {Δy|Δx} :: 세로 ÷ 가로 // Up ÷ across
> = {Δy ÷ Δt|Δx ÷ Δt} :: 위아래를 똑같이 Δt로 나눈다 // Divide top and bottom by Δt
> Δt → 0 : {dy|dx} = {dy/dt|dx/dt} :: 위는 세로 빠르기, 아래는 가로 빠르기 (0이 아닐 때) // Rate up over rate across, when that is not 0
> m = {dy|dx} 라 하자. m도 t의 식 || let m = {dy|dx}, also a formula in t :: 두 번 미분하려고 // To differentiate again
> {dm|dx} = {dm/dt|dx/dt} :: 방금 만든 규칙을 m에 한 번 더 쓴다 // Use the new rule once more, on m
> {d^2 y|dx^2} = {d|dt}({dy|dx}) ÷ {dx|dt} :: 그래서 마지막에 한 번 더 나눈다 // That is why you divide once more at the end
& 발톱을 보면 사자를 안다 // Knowing the lion by its claw
* 1696년 요한 베르누이가 온 유럽에 문제를 냈어요. "두 점 사이를 가장 빨리 미끄러져 내려오는 미끄럼틀은 어떤 모양일까?" 곧은 길은 답이 아니에요! // In 1696 Johann Bernoulli set all Europe a puzzle: what shape of slide gets you from one point to another fastest? Not the straight one!
* 뉴턴은 조폐국에서 일하고 지쳐 돌아온 저녁에 문제를 받고는, 다음 날 새벽까지 다 풀어 버렸대요. 이름도 쓰지 않고 답을 보냈지요. // Newton, it is told, got the puzzle on coming home tired from work at the Mint and had solved it before morning, sending the answer without a name.
* 하지만 베르누이는 바로 알아봤어요. "발톱 자국만 봐도 사자인 줄 알겠군!" 답은 구르는 바퀴의 한 점이 그리는 사이클로이드, 매개변수 곡선의 스타예요. // Bernoulli knew at once: I recognise the lion by its claw! The answer was the cycloid, traced by a point on a rolling wheel: the star of parametric curves.
# 속력과 곡선의 길이 // Speed and arc length
@ key:2
> 짧은 시간 Δt 동안 Δx, Δy 움직인다 || in a short time Δt we move Δx, Δy :: 길을 잘게 자른다 // Cut the path into tiny pieces
> Δs^2 ≈ Δx^2 + Δy^2 :: 짧은 조각은 거의 곧으니 피타고라스 // A tiny piece is almost straight: Pythagoras
> {Δs^2|Δt^2} ≈ {Δx^2|Δt^2} + {Δy^2|Δt^2} :: 모두 Δt²으로 나눈다 // Divide all by Δt²
> {Δs|Δt} ≈ √((Δx/Δt)^2 + (Δy/Δt)^2) :: 양쪽에 √ // Take the root of both sides
> 속력 = √((dx/dt)^2 + (dy/dt)^2) || speed = √((dx/dt)^2 + (dy/dt)^2) :: Δt → 0
> ds = 속력 × dt || ds = speed × dt :: 거리 = 속력 × 시간 // Distance = speed × time
> L = ∫[a, b] √((dx/dt)^2 + (dy/dt)^2) dt :: 조각을 모두 더한다 // Add up all the pieces
& 스무 살이 뒤집은 상식 // Overturned at twenty
* "굽은 선의 길이는 사람이 절대로 정확히 알 수 없다." 1637년, 위대한 데카르트가 책에 이렇게 적었어요. 아리스토텔레스 때부터 모두 그렇게 믿었죠. // The length of a curve can never be known exactly by human minds, wrote the great Descartes in 1637. People had believed so since Aristotle.
* 그런데 겨우 20년 뒤인 1657년, 영국의 윌리엄 닐이 y² = x³ 이라는 곡선의 길이를 정확히 구해 냈어요. 그때 닐은 스무 살쯤이었답니다! // Yet only 20 years later, in 1657, William Neile of England found the exact length of the curve y² = x³, at about twenty years old!
* 유명한 사람이 "절대로 안 된다"고 해도 끝난 게 아니에요. 자를 구부리는 대신 길을 잘게 자르는 생각이 상식을 뒤집었어요. // When someone famous says never, it is not the end. Instead of bending the ruler, cut the road into tiny pieces: that idea overturned it all.
# 극좌표와 넓이 {1|2}∫ r² dθ // Polar area {1|2}∫ r² dθ
@ con:1
> cos θ = {x|r},  sin θ = {y|r} :: 직각삼각형의 밑변 x, 높이 y, 빗변 r // Right triangle: base x, height y, hypotenuse r
> x = r cos θ,  y = r sin θ :: r을 곱한다 // Multiply by r
> 도형을 각 dθ씩 가늘게 자른다 || cut the shape into slices of angle dθ :: 피자처럼! // Like a pizza!
> 한 조각은 온 원의 {dθ|2π} || one slice is {dθ|2π} of a circle :: 한 바퀴가 2π이므로 // A full turn is 2π
> 조각의 넓이 = πr^2 × {dθ|2π} || slice area = πr^2 × {dθ|2π} :: 조각 안에서는 r이 거의 그대로 // r hardly changes within a slice
> = {1|2}r^2 dθ :: π를 약분 // Cancel π
> S = {1|2} ∫[α, β] r^2 dθ :: 조각을 모두 더한다 // Add up the slices
& 묘비에 잘못 새긴 소용돌이 // The wrong spiral on the tombstone
* 스위스의 야코프 베르누이는 아무리 키워도 모양이 그대로인 소용돌이를 사랑했어요. 앵무조개에서도 볼 수 있는 "로그 나선"이에요. // Jacob Bernoulli of Switzerland loved the spiral that keeps its shape however much you enlarge it, the logarithmic spiral seen in the nautilus shell.
* "내 묘비에 이 소용돌이를 새겨 주시오. 나는 변해도 같은 모습으로 다시 일어나리라!" 하고 부탁했죠. // The wish was: carve it on my tomb, with the words “though changed, I rise again the same!”
* 그런데 돌을 깎는 사람이 그만 간격이 일정한 다른 소용돌이(아르키메데스 나선)를 새겨 버렸어요! 지금도 바젤에 가면 이 실수를 볼 수 있어요. 여러분이 그 자리에 있었다면 r의 식을 적어 주었을 텐데요. // But the stonemason carved the wrong one, an Archimedean spiral with even gaps! You can still see it in Basel. Had you been there, you could have written down the right formula for r.`;
  W.ap7 = `
# ∑ {1|n} 은 발산한다 // ∑ {1|n} diverges
@ harmonic
> 1 + {1|2} + {1|3} + {1|4} + {1|5} + … :: 항은 0으로 가는데 합은? // The terms go to 0, but the sum?
> {1|3} + {1|4} > {1|4} + {1|4} = {1|2} :: 2개를 묶고, 작은 쪽으로 바꾼다 // Bundle two and swap in the smaller
> {1|5} + {1|6} + {1|7} + {1|8} > 4 × {1|8} = {1|2} :: 이번에는 4개 // Now four
> {1|9} + … + {1|16} > 8 × {1|16} = {1|2} :: 그다음은 8개 // Then eight
> 묶음마다 {1|2} 보다 크다 || every bundle beats {1|2} :: 두 배씩 긴 묶음을 끝없이 만들 수 있다 // We can make bundles twice as long for ever
> 합 > 1 + {1|2} + {1|2} + {1|2} + … → ∞ || sum > 1 + {1|2} + {1|2} + {1|2} + … → ∞ :: {1|2} 을 끝없이 더하면 어떤 수도 넘는다 // Endless halves pass any number
& 무너지지 않는 책 다리 // The bridge of books
* 책을 책상 끝에 쌓되 위로 갈수록 바깥으로 밀어 보세요. 맨 위 책은 책상에서 얼마나 멀리 나갈 수 있을까요? 한 권 길이? 두 권? // Stack books at a table’s edge, pushing each higher one further out. How far can the top one reach? One book’s length? Two?
* 답은 "얼마든지!"예요. 위에서부터 {1|2}, {1|4}, {1|6}, {1|8}… 권씩 내밀면 되는데, 이것은 1 + 1/2 + 1/3 + … 의 절반이라 끝없이 커지거든요. 다만 세 권 길이만 나가려 해도 책이 200권 넘게 필요해요! // As far as you like! From the top shift by {1|2}, {1|4}, {1|6}, {1|8}… of a book: that is half of 1 + 1/2 + 1/3 + …, which never stops. But reaching just three lengths takes over 200 books!
* 이 느림보 합이 끝없이 커진다는 것을 1350년쯤 프랑스의 오렘이 묶음 마술로 증명했어요. 100만 개를 더해도 겨우 14.4쯤이니, 계산만 해 보았다면 깜빡 속았을 거예요. // Around 1350 Oresme of France proved with the bundle trick that this slowcoach grows for ever. A million terms make only about 14.4, so mere calculating would have fooled everyone.
# p-급수는 p > 1 일 때 수렴 // p-series converge for p > 1
@ con:0
> {1|n^p} = 너비 1, 높이 {1|n^p} 인 막대의 넓이 || {1|n^p} = area of a bar, width 1, height {1|n^p} :: 합을 그림으로 바꾼다 // Turn the sum into a picture
> n = 2부터 막대를 곡선 y = {1|x^p} 의 왼쪽 아래에 끼운다 || from n = 2 fit the bars under y = {1|x^p} :: 오른쪽 위 꼭짓점이 곡선에 닿는다 // Each top right corner touches the curve
> {1|2^p} + {1|3^p} + … < ∫[1, ∞] {1|x^p} dx :: 막대가 모두 곡선 아래에 있다 // All bars lie below the curve
> = {1|p - 1} :: 이상적분의 값 (p > 1) // The improper integral, for p > 1
> 합 < 1 + {1|p - 1} || sum < 1 + {1|p - 1} :: 빼 두었던 첫째 막대 1을 더한다 // Add back the first bar, 1
> 부분합은 늘기만 하는데 천장이 있다 → 수렴 || partial sums only grow, but have a ceiling → converges :: 갈 곳은 한 점뿐 // They must settle somewhere
> p ≤ 1 → {1|n^p} ≥ {1|n} → 발산 || p ≤ 1 → {1|n^p} ≥ {1|n} → diverges :: 조화급수보다 크거나 같다 // At least as big as the harmonic series
& 고향의 숙제를 푼 청년 // The youth who solved his home town’s riddle
* 1 + 1/4 + 1/9 + 1/16 + … 은 정확히 얼마일까요? 이탈리아의 멩골리가 낸 이 문제에 유럽의 천재들이 80년 넘게 쩔쩔맸어요. 스위스 바젤의 베르누이 형제도 두 손을 들었죠. // What exactly is 1 + 1/4 + 1/9 + 1/16 + …? This riddle by Mengoli of Italy baffled Europe’s best for over 80 years. Even the Bernoulli brothers of Basel gave up.
* 1734년, 바젤 출신의 스물일곱 살 오일러가 답을 찾았어요. 놀랍게도 π²/6! 동그라미가 하나도 없는데 π가 툭 튀어나온 거예요. // In 1734 Euler, a 27-year-old from Basel, found it. Amazingly, π²/6! Not a circle in sight, and out popped π.
* 오일러는 하룻밤 사이에 유럽의 스타가 되었어요. 이 문제는 지금도 고향 이름을 따서 "바젤 문제"라고 불러요. 참, p = 3 일 때의 정확한 모습은 아직도 다 알려지지 않았답니다! // Euler became famous all over Europe. It is still called the Basel problem after the home town. And for p = 3 nobody has yet found so neat an answer!
# 비판정법 // Ratio test
@ key:3
> ∣aₙ₊₁∣ ÷ ∣aₙ∣ → L :: 이웃한 항의 배수가 L에 다가간다 // The multiplier between neighbours tends to L
> L < 1 이면 L < r < 1 인 r을 고른다 || if L < 1 choose r with L < r < 1 :: 조금 여유를 둔다 // Leave a little room
> 어느 항 뒤로는 ∣aₙ₊₁∣ < r∣aₙ∣ || beyond some term ∣aₙ₊₁∣ < r∣aₙ∣ :: 배수가 L에 가까우니 r보다 작다 // The multiplier is near L, so below r
> ∣aₙ₊₂∣ < r^2∣aₙ∣, ∣aₙ₊₃∣ < r^3∣aₙ∣, … :: 되풀이 // Repeat
> 합 < ∣aₙ∣(1 + r + r^2 + …) || tail < ∣aₙ∣(1 + r + r^2 + …) :: 공비 r < 1 인 등비급수보다 작다 → 수렴 // Below a geometric series with r < 1 → converges
> L > 1 → 항이 점점 커진다 → 발산 || L > 1 → the terms grow → diverges :: 0으로 가지 않으니까 // They do not go to 0
> ∑ x^n : ∣{x^(n + 1)|x^n}∣ = ∣x∣ < 1 → R = 1 :: 거듭제곱급수에 쓰면 수렴 반지름 // On a power series it gives the radius
& 성당 계단에 버려진 아기 // The baby on the church steps
* 1717년 파리의 추운 11월, 생장르롱 성당 계단에 갓난아기가 놓여 있었어요. 사람들은 성당 이름을 따서 아기를 "장 르롱"이라고 불렀지요. // One cold November in 1717 a newborn lay on the steps of the church of Saint-Jean-le-Rond in Paris. The baby was named Jean le Rond after the church.
* 유리 가게를 하던 가난한 부부가 아기를 사랑으로 길렀어요. 그 아이가 자라 프랑스 최고의 수학자 달랑베르가 되었답니다! 유명해진 뒤에도 오랫동안 길러 준 어머니의 집에서 살았어요. // A poor glazier’s family raised the child with love, and it grew up to be d’Alembert, one of France’s finest mathematicians, who lived on in that foster mother’s house long after becoming famous!
* 달랑베르는 1768년에 이웃한 항의 비를 보는 방법을 썼어요. "앞의 것과 다음 것을 견주어 보라." 시작이 어땠는지보다 다음 걸음이 중요하다는 말처럼 들리지 않나요? // In 1768 d’Alembert used the ratio of neighbouring terms. Compare each with the next: it almost says that the next step matters more than where you began.
# 교대급수 // Alternating series
@ key:4
> S = a₁ - a₂ + a₃ - a₄ + …,  a₁ > a₂ > a₃ > … → 0 :: 번갈고, 줄고, 0으로 // Alternating, shrinking, to 0
> S₄ - S₂ = a₃ - a₄ > 0 :: 짝수 번째 합은 올라간다 // Even sums climb
> S₃ - S₁ = -a₂ + a₃ < 0 :: 홀수 번째 합은 내려간다 // Odd sums fall
> S₂ₙ₊₁ - S₂ₙ = a₂ₙ₊₁ > 0 :: 홀수 쪽이 늘 위에 있다 // The odd ones stay on top
> S₂ < S₄ < S₆ < … < S₅ < S₃ < S₁ :: 아래와 위에서 서로 다가온다 // Closing in from below and above
> a₂ₙ₊₁ → 0 :: 둘 사이의 틈이 0이 된다 // The gap closes
> 두 줄이 한 점 S에서 만난다 → 수렴 || both meet at one point S → converges :: S는 늘 이웃한 두 합 사이에 있다 // S always lies between neighbours
& 더하는 순서를 바꾸면 답이 바뀐다?! // Change the order, change the answer?!
* 3 + 5 와 5 + 3 은 같죠. 그런데 끝없이 더할 때는 놀라운 일이 벌어져요. 1 − 1/2 + 1/3 − 1/4 + … 는 약 0.693이에요. // 3 + 5 equals 5 + 3. But with endless sums something astonishing happens. 1 − 1/2 + 1/3 − 1/4 + … is about 0.693.
* 이 항들을 하나도 빼지 않고 순서만 바꾸면 합을 1로도, 100으로도, −7로도 만들 수 있어요! 1854년 독일의 리만이 증명했답니다. // Keep every term but reorder them, and you can make the sum 1, or 100, or −7! Riemann of Germany showed this in 1854.
* 비법은 이래요. 100을 만들고 싶으면 +만 골라 100을 넘을 때까지 더하고, −를 하나 넣고, 다시 +를 더하고… +만 모아도 끝이 없으니 언제나 할 수 있어요. 무한의 세계에서는 순서도 숫자만큼 중요하답니다. // The trick: for 100, add + terms until you pass 100, put in one −, then + again… The + terms alone never run out, so it always works. In the land of infinity, order matters as much as numbers.
# 비교판정과 발산판정 // Comparison test and nth-term test
> Sₙ = a₁ + … + aₙ₋₁ + aₙ = Sₙ₋₁ + aₙ :: 부분합의 뜻 // What a partial sum is
> aₙ = Sₙ - Sₙ₋₁ :: 옮긴다 // Rearrange
> 수렴하면 Sₙ → S, Sₙ₋₁ → S || if it converges, Sₙ → S and Sₙ₋₁ → S :: 한 칸 차이라 같은 곳으로 간다 // One step apart, same destination
> aₙ → S - S = 0 :: 수렴하면 항은 반드시 0으로 // Convergent means terms go to 0
> aₙ 이 0으로 안 가면 발산 || aₙ does not go to 0 → diverges :: 위의 말의 대우 // The contrapositive
> 0 < {1|n^2 + 1} < {1|n^2} :: 이제 비교: 분모가 크면 분수는 작다 // Now compare: bigger bottom, smaller fraction
> 작은 쪽의 부분합 < ∑ {1|n^2} || smaller partial sums < ∑ {1|n^2} :: 넘지 못할 천장 // A ceiling it cannot pass
> 늘기만 하는데 천장이 있다 → 수렴 || only grows, has a ceiling → converges :: 완성 // Done
& 1 − 1 + 1 − 1 + … 은 얼마? // What is 1 − 1 + 1 − 1 + …?
* 1703년 이탈리아의 그란디는 이상한 합을 들여다봤어요. (1 − 1) + (1 − 1) + … 로 묶으면 0, 1 − (1 − 1) − (1 − 1) − … 로 묶으면 1이 되잖아요! // In 1703 Grandi of Italy stared at an odd sum. Bundled as (1 − 1) + (1 − 1) + … it is 0; bundled as 1 − (1 − 1) − (1 − 1) − … it is 1!
* 그란디는 답이 1/2이라고 했어요. 두 형제가 보석 하나를 해마다 번갈아 가지면 각자 절반을 가진 셈이라는 비유까지 들었죠. 라이프니츠도 솔깃했어요. // Grandi said 1/2, comparing it to two brothers who inherit one gem and keep it in alternate years, so each owns half. Even Leibniz was tempted.
* 100년도 더 지나서야 수학자들은 깔끔하게 정리했어요. "항이 0으로 가지 않으니 합이 없다. 발산!" 가장 간단한 판정법이 태어나기까지 이렇게 긴 말다툼이 있었답니다. // Only a century later was it settled: the terms do not go to 0, so there is no sum. It diverges! The simplest of tests grew out of a very long argument.`;
  W.ap8 = `
# 테일러 계수 f⁽ⁿ⁾(0) ÷ n! // Taylor coefficients f⁽ⁿ⁾(0) ÷ n!
@ con:0
> f(x) = c₀ + c₁x + c₂x^2 + c₃x^3 + … :: 끝없는 다항식으로 쓸 수 있다고 하자 // Suppose f is an endless polynomial
> x = 0 → f(0) = c₀ :: 나머지는 모두 0 // All the rest are 0
> f′(x) = c₁ + 2c₂x + 3c₃x^2 + … :: 한 번 미분하면 c₀가 사라진다 // One derivative removes c₀
> x = 0 → f′(0) = c₁ :: 다시 0을 넣는다 // Put in 0 again
> f″(x) = 2c₂ + 3 × 2 c₃x + … → f″(0) = 2c₂ :: 한 번 더 // Once more
> f‴(x) = 3 × 2 × 1 c₃ + … → f‴(0) = 6c₃ :: 앞에 3 × 2 × 1 = 3! 이 쌓인다 // 3 × 2 × 1 = 3! piles up in front
> f⁽ⁿ⁾(0) = n! × cₙ :: n번 하면 n! // After n times, n!
> cₙ = {f⁽ⁿ⁾(0)|n!} :: n! 로 나눈다 // Divide by n!
& 발표하지 않은 발견 // The discovery kept in a drawer
* 1671년 스코틀랜드의 그레고리는 여러 함수를 끝없는 다항식으로 바꾸는 비법을 알아냈어요. 그런데 뉴턴도 비슷한 것을 했다는 소문을 들었죠. // In 1671 Gregory of Scotland knew how to turn many functions into endless polynomials. Then came word that Newton had something similar.
* "뉴턴이 먼저 발표하게 하자." 예의 바른 그레고리는 기다리기로 했어요. 그런데 뉴턴은 발표하지 않았고, 그레고리는 4년 뒤 서른여섯 살에 세상을 떠났어요. // Let Newton publish first, thought courteous Gregory, and waited. But Newton did not, and four years later Gregory died, only 36.
* 40년쯤 지난 1715년 테일러가 같은 생각을 책으로 펴내 이름을 남겼답니다. 사실 인도의 마다바 학파는 300년이나 앞서 sin과 cos의 급수를 알고 있었어요. 좋은 생각은 나눠야 꽃이 펴요! // Some 40 years on, in 1715, Taylor printed the idea and gave it a name. And Madhava’s school in India had known the series for sin and cos 300 years before. Ideas bloom when shared!
# e^x, sin x, cos x 의 급수 // Series for e^x, sin x, cos x
@ con:1
> f = e^x → f′ = f″ = f‴ = … = e^x :: 아무리 미분해도 그대로 // Never changes when differentiated
> x = 0 → 1, 1, 1, 1, … :: e^0 = 1
> e^x = 1 + {x|1!} + {x^2|2!} + {x^3|3!} + … :: 저마다 n! 로 나눈다 // Divide each by n!
> sin x → cos x → -sin x → -cos x → sin x :: 네 번 만에 되돌아온다 // Back after four steps
> x = 0 → 0, 1, 0, -1, 0, 1, … :: 짝수 번째는 모두 0 // Every even one is 0
> sin x = x - {x^3|3!} + {x^5|5!} - … :: 홀수 차수만 남는다 // Only odd powers stay
> cos x : 1, 0, -1, 0, 1, … :: 한 칸 밀린 순서 // The same list shifted by one
> cos x = 1 - {x^2|2!} + {x^4|4!} - … :: 짝수 차수만 남는다 // Only even powers stay
& 교수님도 모르겠다고 한 식 // The formula that puzzled the professor
* 오일러는 e^x 의 급수에 x 대신 ix를 넣어 봤어요. 그랬더니 항들이 저절로 두 패로 갈라져 cos과 sin이 되었어요! e^(ix) = cos x + i sin x. // Euler put ix for x in the series of e^x. The terms sorted themselves into two teams, cos and sin! e^(ix) = cos x + i sin x.
* 여기에 π를 넣으면 e^(iπ) + 1 = 0. e, i, π, 1, 0. 수학의 다섯 스타가 한 줄에 모였어요. // Put in π and get e^(iπ) + 1 = 0: e, i, π, 1 and 0, the five stars of mathematics in a single line.
* 19세기 하버드의 퍼스 교수는 강의에서 이와 같은 식을 증명한 뒤 칠판을 한참 바라보다 말했대요. "여러분, 틀림없이 참입니다. 하지만 무슨 뜻인지는 모르겠습니다. 증명했으니 진리라는 것만 압니다!" // In the 19th century Professor Peirce of Harvard proved such a formula in class, gazed at the board, and said something like: it is surely true, we cannot understand it, but we have proved it, so it must be the truth!
# ln(1 + x) 의 급수 // Series for ln(1 + x)
> 1 + r + r^2 + r^3 + … = {1|1 - r} (∣r∣ < 1) :: 등비급수에서 시작 // Start from the geometric series
> r = -x → {1|1 + x} = 1 - x + x^2 - x^3 + … :: r 자리에 −x // Put −x for r
> ∫ {1|1 + x} dx = ln(1 + x) + C :: 왼쪽을 적분 // Integrate the left
> ∫ (1 - x + x^2 - …) dx = x - {x^2|2} + {x^3|3} - … :: 오른쪽은 항마다 적분 // Integrate the right term by term
> ln(1 + x) + C = x - {x^2|2} + {x^3|3} - … :: 둘은 같다 // They are equal
> x = 0 → ln 1 + C = 0 → C = 0 :: 0을 넣어 C를 정한다 // Put in 0 to fix C
> ln(1 + x) = x - {x^2|2} + {x^3|3} - {x^4|4} + … :: 완성 // Done
& 뉴턴의 비밀 공책 // Newton’s secret notebook
* 젊은 뉴턴은 이 급수를 혼자 찾아내고는 너무 신이 나서 로그를 50자리 넘게 손으로 계산했어요. 나중에 "부끄러울 만큼 많이 했다"고 고백했죠. // Young Newton found this series alone and was so thrilled that logarithms were worked out by hand to over 50 places, later confessing to being ashamed of how many.
* 하지만 아무에게도 말하지 않았어요. 그런데 1668년 메르카토르(지도를 만든 사람과는 다른 사람!)가 같은 급수를 책으로 펴낸 거예요. // But nobody was told. Then in 1668 Nicholas Mercator, not the map-maker, printed the same series!
* "앗, 나도 알고 있던 건데!" 깜짝 놀란 뉴턴은 서둘러 자기 방법을 글로 써서 선생님께 보였어요. 그 글이 무한급수로 가득한 미적분의 첫 원고랍니다. // “But I knew that!” Startled, Newton hurried to write up the method for the teachers to see. That paper, full of infinite series, was an early manuscript of calculus.
# 오차는 처음 버린 항보다 작다 // Error below the first dropped term
@ key:4
> S = (더한 항들) + (버린 항들) || S = (terms added) + (terms dropped) :: 어디선가 멈췄다 // We stopped somewhere
> 오차 = S - Sₙ = ±(a₁ - a₂ + a₃ - a₄ + …) || error = S - Sₙ = ±(a₁ - a₂ + a₃ - a₄ + …) :: 버린 항에 새로 번호를 붙인다. a₁이 처음 버린 항 // Renumber the dropped ones: a₁ is the first
> = ±((a₁ - a₂) + (a₃ - a₄) + …) :: 둘씩 묶으면 괄호가 모두 양수 // Paired, every bracket is positive
> 그래서 크기 > 0 || so its size > 0 :: 항이 줄어들므로 a₁ > a₂ // As terms shrink, a₁ > a₂
> = ±(a₁ - (a₂ - a₃) - (a₄ - a₅) - …) :: 이번에는 한 칸 밀어 묶는다 // Now bundle one place along
> a₁에서 양수를 자꾸 뺀다 || positives are taken from a₁ :: 괄호 안이 모두 양수 // Each bracket is positive
> ∣오차∣ < a₁ || ∣error∣ < a₁ :: 처음 버린 항보다 작다! // Less than the first dropped term!
& 70년 동안 아무도 몰랐던 실수 // The mistake nobody saw for 70 years
* 영국의 윌리엄 섕크스는 급수로 π를 계산하는 데 푹 빠졌어요. 아침마다 계산하고 오후마다 검산하며 1873년에 707자리까지 발표했지요. // William Shanks of England was devoted to computing π by series, calculating every morning, checking every afternoon, and in 1873 published 707 digits.
* 모두 감탄했어요. 그런데 1940년대에 퍼거슨이 다시 계산해 보니 528번째 자리부터 틀려 있었던 거예요! 뒤의 180자리가 모두 헛수고였죠. // Everyone was amazed. But in the 1940s Ferguson worked it out again and found it wrong from the 528th place! The last 180 digits were all in vain.
* 식의 오차는 "처음 버린 항보다 작다"고 정확히 알 수 있지만, 사람의 실수는 공식으로 알 수 없어요. 그래서 검산은 다른 방법으로 해 보는 게 최고랍니다! // The error of a formula is known: less than the first dropped term. Human slips obey no formula, so the best check is to do it a different way!`;
})(typeof window !== 'undefined' ? window : globalThis);
