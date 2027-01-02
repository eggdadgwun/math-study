/* AP Calculus 핵심 정리 페이지 (ap1~ap4). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.ap1 = `
# 음함수
~ "나랑 동생 나이를 더하면 20!" 내 나이를 바로 말한 건 아니지만, 둘 사이의 약속은 분명하죠. x와 y가 이렇게 약속으로 묶인 식이 음함수예요. // “My age and my brother’s make 20!” That does not say my age outright, but the bond is clear. An equation that ties x and y together like this is implicit.
= 풀어 쓴 식과 묶어 둔 식 // Solved or left tied
% 양함수 ; 음함수 / y = x^2 + 1 ; x^2 + y^2 = 25 / x를 넣으면 y가 바로 나온다 ; x와 y의 관계만 말한다 / x마다 y는 하나 ; x마다 y가 여럿일 수 있다 // explicit ; implicit / y = x^2 + 1 ; x^2 + y^2 = 25 / put in x, get y at once ; only relates x and y / one y for each x ; maybe several ys for one x
$ x^2 + y^2 = 25
@ gr; -7,7,-6,6; O0,0,5,5; V3; p3,4,(3, 4); p3,-4,(3, −4) :: x = 3 인 점이 두 개! 그래서 원 전체는 함수 하나로 쓸 수 없다 // Two points have x = 3, so the whole circle is not one function
= 쪼개면 함수가 된다 // Cut it and you get functions
- x^2 + y^2 = 25 를 y에 대해 풀면 y = √(25 − x^2) (위 반원), y = −√(25 − x^2) (아래 반원) // Solve x^2 + y^2 = 25 for y: y = √(25 − x^2), the top half, and y = −√(25 − x^2), the bottom.
- 점 하나의 가까이만 보면 보통의 함수처럼 생겼어요. 그래서 미분도 할 수 있어요. // Close to one point it looks like an ordinary function, so we can differentiate.
+ x^3 + y^3 = 6xy 처럼 풀기 어려운 식도 많아요. 풀지 않고 그대로 미분하는 것이 다음 카드의 주제예요! // Many, such as x^3 + y^3 = 6xy, are hard to solve. Differentiating without solving is the next card!
= 점이 곡선 위에 있는지 확인 // Is the point on the curve?
+ 좌표를 넣어서 등식이 맞으면 곡선 위의 점이에요. // Put in the coordinates: if the equation holds, the point is on the curve.
? x^2 + y^2 = 9 를 y에 대해 풀면 식이 몇 개 나올까요? // Solve x^2 + y^2 = 9 for y. How many formulas do you get?
> y^2 = 9 - x^2
> y = √(9 − x^2),  y = −√(9 − x^2)
> 2개 || 2
? 점 (2, 1)은 x^3 + y^3 = 9 위에 있을까요? // Is (2, 1) on x^3 + y^3 = 9?
> 2^3 + 1^3 = 8 + 1
> 9 = 9 → 있다 || 9 = 9 → yes
? x^2 + y^2 = 13 에서 x = 2 인 점은? // Which points of x^2 + y^2 = 13 have x = 2?
> 4 + y^2 = 13 → y^2 = 9
> y = 3, −3
> (2, 3), (2, −3)
? 곡선 x^2 + xy + y^2 = 7 이 x축과 만나는 점과, x = 1 인 점은? // Where does x^2 + xy + y^2 = 7 meet the x-axis, and which points have x = 1?
> y = 0 : x^2 = 7 → (√(7), 0), (−√(7), 0)
> x = 1 : 1 + y + y^2 = 7 → y^2 + y - 6 = 0
> (y + 3)(y − 2) = 0 → (1, 2), (1, −3)
! x마다 y는 언제나 하나 :: 음함수에서는 여럿일 수 있다 // One y for every x :: An implicit curve may have several
! y^2 = 9 이면 y = 3 뿐 :: −3도 있다 // y^2 = 9 gives only y = 3 :: −3 as well
! 음함수는 꼭 풀어야 쓸 수 있다 :: 풀지 않고도 미분한다 // You must solve it first :: You can differentiate without solving
& (0, 5)는 x^2 + y^2 = 25 위에? :: 있다 // Is (0, 5) on x^2 + y^2 = 25? :: Yes
& xy = 6 에서 x = 2면 y는? :: 3 // xy = 6 with x = 2: y? :: 3
& y = 2x + 1 을 음함수로 쓰면? :: 2x − y + 1 = 0 // y = 2x + 1 in implicit form? :: 2x − y + 1 = 0
* 음함수는 x와 y의 약속을 적은 식, y가 여럿일 수 있다. // An implicit equation states a bond of x and y; there may be several ys.
# y를 미분하면 y′ 이 붙는다
~ 그림자는 나를 따라 움직여요. 내가 움직이면 그림자도 움직이죠. y는 x의 그림자예요. 그래서 y를 미분할 때마다 "그림자의 빠르기" y′ 이 따라 나와요. // Your shadow follows you. y is the shadow of x, so whenever you differentiate y, the shadow’s own rate y′ comes along.
= 왜 붙을까 // Why it appears
$ (y^2)′ = 2y y′,  (y^3)′ = 3y^2 y′
@ ex; (x^3)′ = 3x^2 × 1; (y^3)′ = 3y^2 × y′ :: 속의 미분을 곱하는 것. x의 미분은 1이라 안 보일 뿐 // Times the inside derivative; for x it is 1 and so invisible
+ y는 사실 y(x)예요. y^3 = (y(x))^3 은 합성함수라 겉의 미분 3y^2 에 속의 미분 y′ 을 곱해요. // y is really y(x), so y^3 = (y(x))^3 is a composite: outer 3y^2 times inner y′.
= 네 걸음 // Four steps
- 양쪽을 x로 미분해요. // Differentiate both sides in x.
- y가 있는 항마다 y′ 을 붙여요. 상수는 0! // Attach y′ to every y-term; constants give 0!
- y′ 이 있는 항을 한쪽에 모아 묶어요. // Collect the y′ terms and factor.
- 나누어서 y′ 을 구해요. // Divide to get y′.
= 원으로 확인 // Check on a circle
$ x^2 + y^2 = r^2 → y′ = −{x|y}
@ gr; -7,8,-6,7; O0,0,5,5; G0,0,3,4; P-0.75,6.25; p3,4,(3, 4) :: 반지름의 기울기 {4|3}, 접선의 기울기 −{3|4}. 곱하면 −1, 수직! // Radius slope {4|3}, tangent slope −{3|4}: their product is −1, perpendicular!
% 항 ; x로 미분하면 / x^2 ; 2x / y^2 ; 2y y′ / 5y ; 5y′ / sin y ; cos y × y′ / 7 ; 0 // term ; its derivative in x / x^2 ; 2x / y^2 ; 2y y′ / 5y ; 5y′ / sin y ; cos y × y′ / 7 ; 0
? y^4 을 x로 미분하면? // Differentiate y^4 in x.
> 겉: 4y^3 || outside: 4y^3
> 속의 미분 y′ 을 곱한다 || times the inside derivative y′
> 4y^3 y′
? x^2 + 3y^2 = 7 에서 y′ 은? // Find y′ from x^2 + 3y^2 = 7.
> 2x + 6y y′ = 0
> 6y y′ = −2x
> y′ = −{x|3y}
? y^2 = x^3 위의 점 (4, 8)에서 접선의 기울기는? // Find the slope of y^2 = x^3 at (4, 8).
> 2y y′ = 3x^2 → y′ = {3x^2|2y}
> {3 × 16|2 × 8}
> 3
? x^2 + y^2 = 25 위의 점 (3, 4)에서 y″ 의 값은? // Find y″ at (3, 4) on x^2 + y^2 = 25.
> y′ = −{x|y} → (3, 4)에서 −{3|4} || y′ = −{x|y} → −{3|4} at (3, 4)
> y″ = −{1 × y − x × y′|y^2} :: 몫의 미분, 여기서도 y에 y′ // Quotient rule, and y brings y′ again
> = −{4 + 9/4|16} = −{25/4|16}
> −{25|64}
! (y^2)′ = 2y :: 2y y′ // (y^2)′ = 2y :: 2y y′
! x에도 x′ 을 붙인다 :: x를 x로 미분하면 1 // Attach x′ to x too :: x in terms of x gives 1
! 상수 25를 그대로 둔다 :: 미분하면 0 // Leaving 25 as it is :: Its derivative is 0
& (3y^2)′은? :: 6y y′ // (3y^2)′? :: 6y y′
& (ln y)′은? :: {y′|y} // (ln y)′? :: {y′|y}
& x^2 + y^2 = 1 위의 (0, 1)에서의 기울기는? :: 0 // Slope of x^2 + y^2 = 1 at (0, 1)? :: 0
* y는 x를 따라 움직이니 미분할 때마다 y′ 을 붙인다. // y moves with x, so each derivative of y carries a y′.
# x와 y가 곱해진 항
~ 직사각형 화면의 가로도 세로도 함께 늘어나요. 넓이가 늘어난 만큼은 "오른쪽 띠"와 "위쪽 띠" 두 개! xy를 미분하면 항이 두 개 나오는 까닭이에요. // A screen grows in width and height at once. The new area is two strips, one on the right, one on top. That is why xy gives two terms.
= 띠 두 개 // Two strips
$ (xy)′ = y + x y′
@ rc; x; y; xy :: x가 늘면 높이 y인 띠, y가 늘면 너비 x인 띠 // Growing x adds a strip of height y; growing y adds one of width x
- (x)′ × y = 1 × y = y
- x × (y)′ = x y′
- 둘을 더해요. // Add the two.
= 앞에 빼기가 있으면 괄호! // A minus in front? Brackets!
@ ex; −(xy)′; −(y + x y′); −y − x y′ :: 빼기는 두 항 모두에 붙는다 // The minus reaches both terms
% 항 ; 미분 / xy ; y + x y′ / x^2 y ; 2xy + x^2 y′ / x y^2 ; y^2 + 2xy y′ / x^3 y^2 ; 3x^2 y^2 + 2x^3 y y′ // term ; derivative / xy ; y + x y′ / x^2 y ; 2xy + x^2 y′ / x y^2 ; y^2 + 2xy y′ / x^3 y^2 ; 3x^2 y^2 + 2x^3 y y′
= y′ 모으기 // Collect the y′
- y′ 이 있는 항은 왼쪽, 없는 항은 오른쪽 // y′ terms to the left, the rest to the right.
- 왼쪽을 y′ × (묶음) 으로 // Write the left as y′ × (bracket).
- 묶음으로 나누면 끝 // Divide by the bracket.
+ 점이 정해져 있으면 y′ 을 문자로 풀기 전에 먼저 숫자를 넣는 것이 훨씬 빨라요! (미분한 뒤에!) // With a given point, putting in the numbers right after differentiating is much faster than solving in letters!
? xy = 12 위의 점 (3, 4)에서 접선의 기울기는? // Find the slope of xy = 12 at (3, 4).
> y + x y′ = 0
> 4 + 3y′ = 0
> y′ = −{4|3}
^ y = {12|x} → y′ = −{12|x^2} = −{12|9} = −{4|3}
? x^2 y 를 x로 미분하면? // Differentiate x^2 y in x.
> (x^2)′ × y + x^2 × y′
> 2xy + x^2 y′
? x^2 − xy + y^2 = 3 위의 점 (2, 1)에서 y′ 은? // Find y′ at (2, 1) on x^2 − xy + y^2 = 3.
> 2x − (y + x y′) + 2y y′ = 0
> 4 - 1 - 2y′ + 2y′ = 0 → 3 = 0 ?! :: y′ 이 사라졌다 // The y′ has vanished
> −x + 2y = −2 + 2 = 0 → 기울기가 없다 || −x + 2y = −2 + 2 = 0 → no slope :: y′ 앞의 묶음이 0: 세로로 선 접선 // The bracket on y′ is 0: a vertical tangent
? x^2 + xy + y^2 = 7 위의 점 (1, 2)에서 접선의 식은? // Find the tangent to x^2 + xy + y^2 = 7 at (1, 2).
> 2x + y + x y′ + 2y y′ = 0
> 2 + 2 + y′ + 4y′ = 0 → y′ = −{4|5}
> y = −{4|5}(x − 1) + 2
! (xy)′ = y′ :: y + xy′ // (xy)′ = y′ :: y + xy′
! −(xy)′ = −y + xy′ :: −y − xy′. 괄호! // −(xy)′ = −y + xy′ :: −y − xy′: brackets!
! 미분하기 전에 점을 넣는다 :: 미분한 뒤에 넣는다 // Putting in the point first :: Differentiate, then substitute
& (5xy)′은? :: 5y + 5xy′ // (5xy)′? :: 5y + 5xy′
& xy = 1 위의 (1, 1)에서 기울기는? :: −1 // Slope of xy = 1 at (1, 1)? :: −1
& (x + y)′은? :: 1 + y′ // (x + y)′? :: 1 + y′
* x와 y의 곱은 띠 두 개: y + xy′. // A product of x and y makes two strips: y + xy′.
# 역함수의 미분
~ 한국 돈을 캐나다 돈으로 바꿀 때 1000원에 1달러라면, 거꾸로는 1달러에 1000원. 방향을 바꾸면 비율이 뒤집혀요. 기울기도 똑같아요! // If 1000 won buys 1 dollar, then going back 1 dollar buys 1000 won. Reverse the direction and the rate flips. So do slopes!
= 거울이 가로와 세로를 바꾼다 // The mirror swaps across and up
@ gr; -1,6,-1,6; =; P1,0,0; R1; P1,0; p2,4,(2, 4); p4,2,(4, 2) :: y = x^2 의 (2, 4)와 y = √(x) 의 (4, 2). 기울기는 4와 {1|4} // (2, 4) on y = x^2 and (4, 2) on y = √(x): slopes 4 and {1|4}
$ f(a) = b → (f⁻¹)′(b) = {1|f′(a)}
+ 기울기 = 세로 ÷ 가로. 거울에 비추면 가로 ÷ 세로가 되니 역수예요. // Slope is up ÷ across; in the mirror it becomes across ÷ up, the reciprocal.
= 세 걸음 // Three steps
- (f⁻¹)′(b)를 보면 먼저 f(a) = b 인 a를 찾아요. // For (f⁻¹)′(b), first find a with f(a) = b.
- f′(a)를 구해요. // Find f′(a).
- 뒤집어요. // Flip it.
+ 역함수의 식을 몰라도 돼요! f(x) = x^3 + 2x 처럼 거꾸로 풀기 힘든 함수도 a만 찾으면 끝이에요. // You never need the inverse’s formula! Even for f(x) = x^3 + 2x just find a.
= 주의할 곳 // Take care
% 상황 ; 역함수의 접선 / f′(a) = 5 ; 기울기 {1|5} / f′(a) = 0 (누운 접선) ; 세로로 서서 미분할 수 없다 / f가 늘어난다 ; 역함수도 늘어난다 // case ; tangent of the inverse / f′(a) = 5 ; slope {1|5} / f′(a) = 0, flat ; vertical, no derivative / f increases ; so does the inverse
? f(3) = 7, f′(3) = 5 일 때 (f⁻¹)′(7)은? // f(3) = 7, f′(3) = 5. Find (f⁻¹)′(7).
> f(3) = 7 → a = 3
> {1|f′(3)} = {1|5}
? f(x) = x^3 + 2x 일 때 (f⁻¹)′(3)은? // f(x) = x^3 + 2x. Find (f⁻¹)′(3).
> a^3 + 2a = 3 → a = 1 :: 작은 수부터 넣어 본다 // Try small numbers
> f′(x) = 3x^2 + 2 → f′(1) = 5
> {1|5}
? f(x) = e^x + x 일 때 (f⁻¹)′(1)은? // f(x) = e^x + x. Find (f⁻¹)′(1).
> e^a + a = 1 → a = 0
> f′(x) = e^x + 1 → f′(0) = 2
> {1|2}
? 표에서 f(2) = 6, f′(2) = 3, f(6) = 1, f′(6) = 8 이고 g = f⁻¹ 일 때, h(x) = x g(x) 의 h′(6)은? // f(2) = 6, f′(2) = 3, f(6) = 1, f′(6) = 8 and g = f⁻¹. Find h′(6) for h(x) = x g(x).
> h′(x) = g(x) + x g′(x) :: 곱의 미분 // Product rule
> g(6) = 2,  g′(6) = {1|f′(2)} = {1|3} :: f(6)과 f′(6)은 함정 // f(6) and f′(6) are decoys
> 2 + 6 × {1|3} = 4
! (f⁻¹)′(7) = {1|f′(7)} :: a = 3 을 넣는다 // (f⁻¹)′(7) = {1|f′(7)} :: Use a = 3
! f⁻¹ 은 {1|f} :: 거꾸로 가는 함수. 역수가 아니다 // f⁻¹ means {1|f} :: It is the function going back, not a reciprocal
! 기울기의 부호가 바뀐다 :: 뒤집힐 뿐 부호는 그대로 // The slope changes sign :: It flips over but keeps its sign
& f(1) = 4, f′(1) = −2면 (f⁻¹)′(4)는? :: −{1|2} // f(1) = 4, f′(1) = −2: (f⁻¹)′(4)? :: −{1|2}
& f(x) = 2x + 1의 역함수의 기울기는? :: {1|2} // Slope of the inverse of f(x) = 2x + 1? :: {1|2}
& f(x) = x^3 의 역함수의 x = 8에서의 기울기는? :: {1|12} // Slope of the inverse of x^3 at 8? :: {1|12}
* 짝이 되는 a를 먼저 찾고, 그곳의 기울기를 뒤집는다. // Find the partner a first, then flip the slope there.
# 역삼각함수의 미분
~ 계단의 가로와 높이를 재면 몇 도로 기울었는지 거꾸로 알아낼 수 있어요. "비율 → 각"으로 가는 arctan이에요. 놀랍게도 미분하면 삼각함수가 싹 사라져요! // Measure a stair’s run and rise and you can find its angle. arctan goes from ratio to angle, and, amazingly, its derivative has no trig in it at all!
= 공식 // The formulas
$ (arcsin x)′ = {1|√(1 − x^2)},  (arctan x)′ = {1|1 + x^2}
$ (arccos x)′ = −{1|√(1 − x^2)}
@ rt; 1; x; √(1 + x^2); θ :: tan θ = x 인 삼각형. cos θ = {1|√(1 + x^2)} // The triangle with tan θ = x, so cos θ = {1|√(1 + x^2)}
+ θ = arctan x 이면 tan θ = x. 양쪽을 미분하면 θ′ = cos^2 θ = {1|1 + x^2}. 삼각형에서 바로 읽을 수 있어요. // If θ = arctan x then tan θ = x, and differentiating gives θ′ = cos^2 θ = {1|1 + x^2}: just read it from the triangle.
= 모양으로 기억하기 // Remember by the shape
@ tb; x,0,1,2,10/{1|1 + x^2},1,{1|2},{1|5},{1|101} :: arctan의 기울기: 0에서 가장 가파르고 멀리 갈수록 눕는다 // The slope of arctan: steepest at 0, flatter further out
- arctan x는 −{π|2}와 {π|2} 사이에서 끝없이 천천히 올라가요. // arctan x climbs ever more slowly between −{π|2} and {π|2}.
- arcsin x는 −1 < x < 1 에서만 미분할 수 있고, 양 끝에서는 서 버려요. // arcsin x can be differentiated only for −1 < x < 1; at the ends it stands upright.
= 속이 있으면 // With something inside
$ (arctan u)′ = {u′|1 + u^2},  (arcsin u)′ = {u′|√(1 − u^2)}
% 함수 ; u ; 도함수 / arctan 3x ; 3x ; {3|1 + 9x^2} / arcsin (x^2) ; x^2 ; {2x|√(1 − x^4)} // function ; u ; derivative / arctan 3x ; 3x ; {3|1 + 9x^2} / arcsin (x^2) ; x^2 ; {2x|√(1 − x^4)}
? y = arctan(3x) 를 미분하세요. // Differentiate y = arctan(3x).
> u = 3x, u′ = 3
> {3|1 + (3x)^2} = {3|1 + 9x^2} :: 3x 전체를 제곱 // Square all of 3x
? y = arcsin(x^2) 를 미분하세요. // Differentiate y = arcsin(x^2).
> u = x^2, u′ = 2x
> {2x|√(1 − (x^2)^2)} = {2x|√(1 − x^4)}
? y = arctan x 의 x = 1 에서의 접선은? // Find the tangent to y = arctan x at x = 1.
> 점: arctan 1 = {π|4} || point: arctan 1 = {π|4}
> 기울기: {1|1 + 1} = {1|2} || slope: {1|1 + 1} = {1|2}
> y = {1|2}(x − 1) + {π|4}
? y = x arctan x − {1|2} ln(1 + x^2) 를 미분하세요. // Differentiate y = x arctan x − {1|2} ln(1 + x^2).
> (x arctan x)′ = arctan x + {x|1 + x^2}
> ({1|2} ln(1 + x^2))′ = {1|2} × {2x|1 + x^2} = {x|1 + x^2}
> arctan x :: 그래서 ∫ arctan x dx 도 알게 되었다! // So we also know ∫ arctan x dx!
! arctan x = {1|tan x} :: 거꾸로 가는 함수이지 역수가 아니다 // arctan x = {1|tan x} :: It is the inverse, not the reciprocal
! (arctan 3x)′ = {1|1 + 9x^2} :: 속의 미분 3을 곱한다 // (arctan 3x)′ = {1|1 + 9x^2} :: Times 3, the inside derivative
! (arctan 3x)′ = {3|1 + 3x^2} :: (3x)^2 = 9x^2 // (arctan 3x)′ = {3|1 + 3x^2} :: (3x)^2 = 9x^2
& arcsin x의 x = 0에서의 기울기는? :: 1 // Slope of arcsin x at 0? :: 1
& (arctan (x/2))′의 x = 0에서의 값은? :: {1|2} // Derivative of arctan (x/2) at 0? :: {1|2}
& arcsin x + arccos x의 도함수는? :: 0 // Derivative of arcsin x + arccos x? :: 0
* arctan은 {1|1 + x^2}, arcsin은 {1|√(1 − x^2)}, 속이 있으면 속의 미분을 곱한다. // arctan: {1|1 + x^2}. arcsin: {1|√(1 − x^2)}. Times the inside derivative.`;

  W.ap2 = `
# 관련 변화율
~ 풍선을 불어요. 1초마다 같은 양의 바람을 넣는데 처음엔 훅 커지다가 나중엔 잘 안 커지는 것 같죠? 부피와 반지름의 빠르기가 식으로 묶여 있기 때문이에요. // Blow up a balloon at a steady rate. It swells fast at first, then hardly seems to grow. The rates of volume and radius are tied together by a formula.
= 묶인 것은 빠르기도 묶인다 // Tied quantities, tied rates
$ A = πr^2 → {dA|dt} = 2πr {dr|dt}
@ ci; full; r; dr :: 반지름이 조금 자라면 둘레를 따라 얇은 띠가 생긴다. 띠의 넓이 = 둘레 2πr × 두께 // When r grows a little, a thin ring appears: rim 2πr × thickness
- 식의 양쪽을 시간 t로 미분해요. r도 A도 시간에 따라 변하니 모두 {d|dt} 가 붙어요. // Differentiate both sides in time t. Both r and A change with time, so each brings its rate.
= 빠르기의 사전 // A dictionary of rates
% 말 ; 기호 / 반지름이 1초에 3 cm씩 는다 ; {dr|dt} = 3 / 물이 1분에 5 L씩 샌다 ; {dV|dt} = −5 / 높이는 얼마나 빨리 변하나? ; {dh|dt} = ? / r = 4인 순간 ; 미분한 뒤 r에 4를 넣는다 // words ; symbols / the radius grows 3 cm a second ; {dr|dt} = 3 / water leaks 5 L a minute ; {dV|dt} = −5 / how fast is the height changing? ; {dh|dt} = ? / when r = 4 ; put 4 for r after differentiating
+ 줄어들면 꼭 −를 붙여요. 부호 하나가 "가까워진다"와 "멀어진다"를 가려요. // Shrinking needs a minus. That one sign separates “coming closer” from “moving away”.
= 자주 쓰는 식 // Handy formulas
@ tb; 도형//shape,식//formula,t로 미분//rate/원//circle,A = πr^2,2πr r′/공//ball,V = {4|3}πr^3,4πr^2 r′/정사각형//square,A = s^2,2s s′ :: 여기서 r′ = {dr|dt}, s′ = {ds|dt} // Here r′ = {dr|dt} and s′ = {ds|dt}
? 정사각형의 한 변이 1초에 3 cm씩 늘 때, 한 변이 10 cm인 순간 넓이의 변화율은? // The side of a square grows 3 cm a second. How fast is the area growing when the side is 10 cm?
> A = s^2 → {dA|dt} = 2s {ds|dt}
> 2 × 10 × 3
> 60 cm²/s
? 공의 반지름이 1초에 1 cm씩 늘 때 r = 3 에서 부피의 변화율은? // A ball’s radius grows 1 cm a second. How fast is its volume growing at r = 3?
> V = {4|3}πr^3 → {dV|dt} = 4πr^2 {dr|dt}
> 4π × 9 × 1
> 36π cm³/s
? xy = 20 이고 x가 1초에 2씩 늘 때, x = 4 에서 y의 변화율은? // xy = 20 and x grows 2 a second. How fast does y change at x = 4?
> x = 4 → y = 5
> {dx|dt} y + x {dy|dt} = 0 → 2 × 5 + 4 {dy|dt} = 0 :: 곱의 미분 // Product rule
> −{5|2} :: 줄어든다 // Shrinking
? 풍선에 1초에 100 cm³씩 바람을 넣습니다. r = 5 cm일 때 반지름은 얼마나 빨리 늘까요? // Air enters a round balloon at 100 cm³ a second. How fast is the radius growing at r = 5 cm?
> 100 = 4πr^2 {dr|dt} = 100π {dr|dt} :: 4 × 25 = 100
> {dr|dt} = {1|π} cm/s
^ r = 10 이면 {1|4π}. 커질수록 천천히 자란다 // At r = 10 it is {1|4π}: slower and slower
! {dA|dt} = 2πr :: {dr|dt} 를 곱한다 // {dA|dt} = 2πr :: Times {dr|dt}
! 줄어드는데 +로 쓴다 :: − 를 붙인다 // Writing + for something shrinking :: Use −
! 단위를 쓰지 않는다 :: 넓이는 cm²/s, 부피는 cm³/s // No units :: Area cm²/s, volume cm³/s
& s = 5, {ds|dt} = 2인 정사각형의 {dA|dt}는? :: 20 // Square with s = 5, {ds|dt} = 2: {dA|dt}? :: 20
& r = 1, {dr|dt} = 3인 원의 {dA|dt}는? :: 6π // Circle with r = 1, {dr|dt} = 3: {dA|dt}? :: 6π
& y = 3x, {dx|dt} = 4면 {dy|dt}는? :: 12 // y = 3x, {dx|dt} = 4: {dy|dt}? :: 12
* 식을 시간으로 미분하면 빠르기끼리의 식이 된다. // Differentiate a formula in time and you get a formula of rates.
# 푸는 순서
~ 벽에 기댄 사다리의 아래쪽이 미끄러져요! 아래는 천천히 움직이는데 위는 점점 무섭게 빨라져요. 이런 문제도 순서만 지키면 겁낼 것 없어요. // The foot of a ladder slides away! The foot moves slowly but the top falls faster and faster. Keep to the steps and there is nothing to fear.
= 다섯 걸음 // Five steps
- ① 그림을 그리고 변하는 것에 이름을 붙여요. // Draw it and name what changes.
- ② 언제나 맞는 식을 써요 (피타고라스, 닮음, 부피). // Write a formula that always holds: Pythagoras, similarity, volume.
- ③ 양쪽을 t로 미분해요. // Differentiate both sides in t.
- ④ 그 순간의 값을 넣어요. // Put in the values at that moment.
- ⑤ 풀고, 부호와 단위를 확인해요. // Solve; check sign and units.
= 값은 미분한 뒤에! // Numbers only after differentiating!
% 순서 ; 어떻게 되나 / 미분하기 전에 h = 2를 넣는다 ; V가 상수가 되어 {dV|dt} = 0. 틀렸다! / 미분한 뒤에 h = 2를 넣는다 ; 그 순간의 빠르기가 나온다 // order ; what happens / put h = 2 before differentiating ; V turns constant and {dV|dt} = 0: wrong! / put h = 2 after ; you get the rate at that moment
+ 영화 속 한 장면만 멈춰 놓고 보면 아무것도 움직이지 않아요. 먼저 움직이게(미분) 한 뒤에 그 장면을 봐야 해요. // A single paused frame shows no motion. Let it move first, by differentiating, and then look at the frame.
= 사다리 // The ladder
@ rt; x; y; 10 :: 길이 10인 사다리. x^2 + y^2 = 100 → x x′ + y y′ = 0 // A ladder of length 10: x^2 + y^2 = 100 → x x′ + y y′ = 0
+ 끝까지 변하지 않는 것(사다리의 길이 10)만 처음부터 수로 써도 돼요. // Only what never changes, here the length 10, may be a number from the start.
? 자동차가 교차로에서 동쪽으로 60 km/h, 자전거가 북쪽으로 25 km/h로 갑니다. 같이 출발해 1시간 뒤 둘 사이가 벌어지는 빠르기는? // From a crossing a car goes east at 60 km/h and a bicycle north at 25 km/h, starting together. How fast are they separating after 1 hour?
@ rt; 60; 25; z
> z^2 = x^2 + y^2 → z z′ = x x′ + y y′ :: 2는 약분 // The 2s cancel
> 1시간 뒤 z = √(3600 + 625) = 65 || after 1 hour z = √(3600 + 625) = 65
> 65z′ = 60 × 60 + 25 × 25 = 4225
> 65 km/h
? 높이와 반지름이 같은 원뿔 모양으로 모래가 1분에 12π m³씩 쌓입니다. h = 2 m일 때 높이의 변화율은? // Sand piles up at 12π m³ a minute in a cone whose height equals its radius. How fast is the height growing at h = 2 m?
@ so; cone1; r; h
> V = {1|3}πr^2 h = {1|3}πh^3 :: r = h 로 글자를 하나로 줄인다 // Use r = h to have one letter
> {dV|dt} = πh^2 {dh|dt} → 12π = 4π {dh|dt}
> 3 m/min
? 40 m 떨어진 곳에서 기구가 1초에 2 m씩 올라갑니다. 높이 30 m일 때 나와 기구 사이의 거리는 얼마나 빨리 늘까요? // A balloon rises 2 m a second, 40 m away from me. How fast does its distance from me grow at height 30 m?
@ rt; 40; h; z
> z^2 = 1600 + h^2 → z z′ = h h′
> h = 30 → z = 50
> 50z′ = 30 × 2 → 1.2 m/s
? 길이 10 m인 사다리의 아래 끝이 1초에 1 m씩 벽에서 멀어집니다. 아래 끝이 벽에서 6 m일 때 위 끝은 얼마나 빨리 내려올까요? // The foot of a 10 m ladder slides away at 1 m a second. How fast is the top falling when the foot is 6 m from the wall?
@ rt; 6; 8; 10
> x = 6 → y = √(100 − 36) = 8
> x x′ + y y′ = 0 → 6 × 1 + 8y′ = 0
> y′ = −0.75 → 1초에 0.75 m씩 내려온다 || y′ = −0.75 → falling 0.75 m a second
! 값을 먼저 넣고 미분한다 :: 미분이 먼저 // Numbers first, then differentiate :: Differentiate first
! 글자가 둘인 채로 미분하고 막힌다 :: 닮음이나 r = h 로 하나를 없앤다 // Two letters left in the formula :: Remove one by similarity or r = h
! z = 60 + 25 :: 직각이니 피타고라스로 65 // z = 60 + 25 :: Right angle, so Pythagoras: 65
& 미분은 어느 글자로? :: 시간 t // Differentiate in which letter? :: Time t
& 처음부터 수로 써도 되는 것은? :: 변하지 않는 것 // What may be a number from the start? :: What never changes
& x = 3, y = 4, x′ = 4이고 x² + y² = 25면 y′은? :: −3 // x = 3, y = 4, x′ = 4 on x² + y² = 25: y′? :: −3
* 그림, 식, 미분, 그다음에 숫자. // Picture, formula, derivative, and only then numbers.
# 로피탈 정리
~ 두 달리기 선수가 똑같이 출발선 0에 서 있어요. 아주 조금 뒤 누가 몇 배 앞서 있을까요? 출발하는 순간의 속도만 비교하면 돼요! // Two runners stand at 0. A blink later, how many times as far is one as the other? Just compare their speeds at the start!
= 빠르기의 비로 바꾸기 // Compare the rates
$ lim {f(x)|g(x)} = lim {f′(x)|g′(x)}
@ gr; -0.6,1.4,-1.5,4; P3,0; P2,0; p0,0 :: x = 0 에서 둘 다 0인 두 직선 3x, 2x. 높이의 비는 기울기의 비 {3|2} // 3x and 2x are both 0 at x = 0; the ratio of heights is that of slopes, {3|2}
- 먼저 넣어 봐요. {0|0} 이나 {∞|∞} 꼴인지 확인! // First substitute: is it {0|0} or {∞|∞}?
- 위는 위대로, 아래는 아래대로 미분해요. // Differentiate top and bottom, each on its own.
- 다시 넣어 봐요. 또 {0|0} 이면 한 번 더! // Substitute again; if it is still {0|0}, once more!
= 쓸 수 있는 꼴 // Where it works
% 꼴 ; 로피탈? / {0|0}, {∞|∞} ; 쓴다 / {3|0}, {0|5}, {2|7} ; 쓰면 안 된다 / 0 × ∞, ∞ − ∞ ; 분수로 바꾼 뒤에 / 1^(∞), 0^0, ∞^0 ; ln을 씌운 뒤에 // form ; l’Hospital? / {0|0}, {∞|∞} ; yes / {3|0}, {0|5}, {2|7} ; never / 0 × ∞, ∞ − ∞ ; after making a fraction / 1^(∞), 0^0, ∞^0 ; after taking ln
= 누가 더 빨리 크나 // Who grows fastest?
@ tb; x,10,100/ln x,2.3,4.6/x^2,100,10000/e^x,22026,2.7×10^43 :: 로그 < 거듭제곱 < 지수 // Logs < powers < exponentials
+ 로피탈을 쓰면 {ln x|x} → 0, {x^2|e^x} → 0 이 바로 나와요. // L’Hospital gives {ln x|x} → 0 and {x^2|e^x} → 0 at once.
? lim (x→0) {sin 5x|x} 는? // Find lim (x→0) {sin 5x|x}.
> 넣으면 {0|0} || substituting gives {0|0}
> {5 cos 5x|1}
> 5
? lim (x→∞) {ln x|x} 는? // Find lim (x→∞) {ln x|x}.
> {∞|∞} 꼴 || form {∞|∞}
> {1/x|1} = {1|x}
> 0
? lim (x→0) {e^x − 1 − x|x^2} 은? // Find lim (x→0) {e^x − 1 − x|x^2}.
> {0|0} → {e^x − 1|2x}
> 또 {0|0} → {e^x|2} || still {0|0} → {e^x|2}
> {1|2}
? lim (x→0) {1 − cos x|x sin x} 는? // Find lim (x→0) {1 − cos x|x sin x}.
> {0|0} → {sin x|sin x + x cos x}
> 또 {0|0} → {cos x|cos x + cos x − x sin x} || still {0|0} → {cos x|cos x + cos x − x sin x}
> {1|1 + 1 − 0} = {1|2}
! 몫의 미분법을 쓴다 :: 위와 아래를 따로 미분한다 // Using the quotient rule :: Differentiate top and bottom separately
! {2|0} 꼴에도 쓴다 :: {0|0}, {∞|∞} 만 // Using it on {2|0} :: Only {0|0} and {∞|∞}
! 또 {0|0} 이면 답이 없다 :: 한 번 더 쓴다 // Still {0|0} means no answer :: Do it again
& {x^2 − 4|x − 2}의 x → 2 극한은? :: 4 // Limit of {x^2 − 4|x − 2} as x → 2? :: 4
& {e^x − 1|x}의 x → 0 극한은? :: 1 // Limit of {e^x − 1|x} as x → 0? :: 1
& {x|e^x}의 x → ∞ 극한은? :: 0 // Limit of {x|e^x} as x → ∞? :: 0
* {0|0} 과 {∞|∞} 일 때만, 위아래를 따로 미분한다. // Only for {0|0} and {∞|∞}: differentiate top and bottom separately.
# 0 × ∞ 꼴
~ 줄다리기예요. 한쪽은 0으로, 한쪽은 ∞로 끌어당겨요. 누가 이길까요? 둘을 "분수"라는 저울에 올려야 승부가 나요. // A tug of war: one side pulls towards 0, the other towards ∞. Who wins? Put them on a scale, a fraction, to find out.
= 하나를 아래로 내린다 // Send one downstairs
$ f × g = {f|1/g} = {g|1/f}
@ tb; x,0.1,0.01,0.001/ln x,−2.3,−4.6,−6.9/x ln x,−0.23,−0.046,−0.0069 :: x가 이겨서 0으로 간다 // x wins and it goes to 0
- 0으로 가는 것이나 ∞로 가는 것 중 하나를 역수로 만들어 분모로! // Take the reciprocal of one factor and put it below!
- {0|0} 이나 {∞|∞} 가 되면 로피탈을 써요. // Now it is {0|0} or {∞|∞}: use l’Hospital.
- ln은 되도록 위에 남겨요. 미분하면 간단해지거든요. // Keep ln on top, for its derivative is simple.
= 지수에 있을 때는 ln // For powers, take ln
% 꼴 ; 할 일 / 0 × ∞ ; 분수로 / ∞ − ∞ ; 통분이나 유리화 / 1^(∞), 0^0, ∞^0 ; y로 놓고 ln y 의 극한 → 마지막에 e^(답) // form ; do / 0 × ∞ ; make a fraction / ∞ − ∞ ; common denominator or rationalize / 1^(∞), 0^0, ∞^0 ; call it y, find the limit of ln y, then e^(answer)
+ 1^(∞) 은 1이 아니에요! (1 + {1|n})^n 이 그 꼴인데 e로 가잖아요. // 1^(∞) is not 1! (1 + {1|n})^n has that form and goes to e.
= 0 × ∞ 의 답은 무엇이든 될 수 있다 // The answer can be anything
- x × {1|x} → 1 // x × {1|x} → 1
- x × {1|x^2} → ∞, x^2 × {1|x} → 0 (x → 0+) // x × {1|x^2} → ∞ and x^2 × {1|x} → 0, as x → 0+
? lim (x→0+) x ln x 는? // Find lim (x→0+) x ln x.
> {ln x|1/x} → {∞|∞} 꼴 || {ln x|1/x} → form {∞|∞}
> 로피탈: {1/x|−1/x^2} = −x || l’Hospital: {1/x|−1/x^2} = −x
> 0
? lim (x→∞) xe^(−x) 은? // Find lim (x→∞) xe^(−x).
> {x|e^x}
> {1|e^x}
> 0 :: 지수함수가 이긴다 // The exponential wins
? lim (x→∞) x sin {1|x} 은? // Find lim (x→∞) x sin {1|x}.
> {sin (1/x)|1/x} :: x를 {1|x} 로 바꾸어 아래로 // Send x below as {1|x}
> t = {1|x} → {sin t|t},  t → 0
> 1
? lim (x→0+) x^x 은? // Find lim (x→0+) x^x.
> y = x^x → ln y = x ln x :: 0^0 꼴이니 ln // Form 0^0: take ln
> x ln x → 0
> y → e^0 = 1
! 0 × ∞ = 0 :: 정하기 전에는 모른다 // 0 × ∞ = 0 :: Undecided until you work it out
! 곱을 그대로 두고 따로 미분한다 :: 분수로 바꾼 뒤에 // Differentiating a product piece by piece :: Make a fraction first
! ln y의 극한 0을 답으로 쓴다 :: e^0 = 1 로 되돌린다 // Answering 0, the limit of ln y :: Go back: e^0 = 1
& x²e^(−x)의 x → ∞ 극한은? :: 0 // Limit of x²e^(−x) as x → ∞? :: 0
& x × {3|x}의 x → ∞ 극한은? :: 3 // Limit of x × {3|x} as x → ∞? :: 3
& (1 + {1|x})^x의 x → ∞ 극한은? :: e // Limit of (1 + {1|x})^x as x → ∞? :: e
* 곱은 분수로, 지수는 ln으로 바꾼 뒤 로피탈. // Turn products into fractions and powers into ln, then use l’Hospital.
# 접선으로 어림하기
~ 지구는 둥근데 운동장은 평평해 보이죠? 아주 가까이에서는 둥근 것도 곧아 보여요. 그래서 곡선 대신 접선을 타고 가도 거의 같은 곳에 도착해요. // The Earth is round, but the playground looks flat. Up close, curves look straight. So ride the tangent instead of the curve and you arrive almost at the same spot.
= 접선을 타고 가기 // Ride the tangent
$ f(x) ≈ f(a) + f′(a)(x − a)
@ gr; -0.5,9,-0.5,3.6; R1; P0.25,1; p4,2,(4, 2) :: y = √(x) 와 (4, 2)에서의 접선. 4 가까이에서는 거의 붙어 있다 // y = √(x) and its tangent at (4, 2): near 4 they almost coincide
- 값을 쉽게 아는 가까운 a를 골라요. √(4.1) 이면 a = 4 // Pick a nearby a with an easy value: for √(4.1), a = 4.
- 출발한 높이 f(a) + 기울기 × 간 거리 // Starting height f(a) + slope × distance.
= 크게 나올까 작게 나올까 // Too big or too small?
% 모양 ; 접선의 자리 ; 어림값 / ∪ (f″ > 0) ; 곡선 아래 ; 참값보다 작다 / ∩ (f″ < 0) ; 곡선 위 ; 참값보다 크다 // shape ; tangent lies ; estimate / ∪, f″ > 0 ; below the curve ; too small / ∩, f″ < 0 ; above the curve ; too big
= 얼마나 정확할까 // How accurate?
@ tb; x,4.1,5,9/어림//estimate,2.025,2.25,3.25/참값//true,2.0248,2.236,3 :: 멀어질수록 틀린다 // The further, the worse
+ 작은 변화는 dy = f′(x) dx 로도 써요. "변한 양 ≈ 기울기 × 움직인 양"이라는 같은 말이에요. // Small changes are also written dy = f′(x) dx: change ≈ slope × step, the same idea.
? √(4.1) 을 어림하세요. // Estimate √(4.1).
> f(x) = √(x),  f′(4) = {1|2√(4)} = {1|4}
> 2 + {1|4} × 0.1
> 2.025
? 위 어림값은 참값보다 클까요, 작을까요? // Is that estimate too big or too small?
> √(x) 는 ∩ 모양 (f″ < 0) || √(x) is ∩-shaped, f″ < 0
> 접선이 위에 있다 → 크다 || the tangent is above → too big
? f(2) = 3, f′(2) = −4 일 때 f(1.9)를 어림하세요. // f(2) = 3, f′(2) = −4. Estimate f(1.9).
> 3 + (−4) × (1.9 − 2)
> 3 + 0.4 = 3.4
? 한 변이 10 cm인 정육면체의 모서리를 0.1 cm 크게 쟀습니다. 부피의 오차는 약 얼마이고 몇 %일까요? // A cube of edge 10 cm was measured 0.1 cm too long. About how large is the error in volume, and what percent?
> V = s^3 → dV = 3s^2 ds
> 3 × 100 × 0.1 = 30 cm³
> {30|1000} = 3% :: 모서리의 오차 1%가 3배가 되었다 // The 1% error in the edge has tripled
! f(a) + f′(a) × x :: x가 아니라 움직인 거리 x − a // f(a) + f′(a) × x :: Use the distance x − a, not x
! a = 4.1 을 고른다 :: 값을 아는 쉬운 수를 고른다 // Choosing a = 4.1 :: Choose an easy number you know
! 늘 참값과 같다 :: 가까운 곳에서만 비슷하다 // It is exact :: Only close by, and only nearly
& e^(0.1)의 어림값은? (a = 0) :: 1.1 // Estimate e^(0.1) from a = 0. :: 1.1
& sin 0.05의 어림값은? :: 0.05 // Estimate sin 0.05. :: 0.05
& f″ > 0이면 접선 어림은? :: 작다 // If f″ > 0 the estimate is? :: Too small
* 가까이에서는 곡선 ≈ 접선: 출발 높이 + 기울기 × 거리. // Up close, curve ≈ tangent: starting height + slope × distance.`;

  W.ap3 = `
# 미분방정식
~ 탐정이 범인의 발자국 "방향"만 보고 지나간 길을 알아내요. 기울기에 대한 단서로 함수를 찾아내는 것, 그것이 미분방정식이에요. // A detective works out a path from the directions of footprints. Finding a function from clues about its slope: that is a differential equation.
= 답이 함수인 방정식 // The answer is a function
% 방정식 ; 답의 종류 / 2x + 1 = 7 ; 수: x = 3 / y′ = 2x ; 함수: y = x^2 + C // equation ; kind of answer / 2x + 1 = 7 ; a number: x = 3 / y′ = 2x ; a function: y = x^2 + C
$ y′ = 2x → y = x^2 + C
@ gr; -2.6,2.6,-2.6,6; P1,0,0; P1,0,2; P1,0,-2 :: C가 다르면 위아래로 옮긴 곡선. 모두 해! // Different C, same curve shifted: all are solutions!
= 일반해와 특수해 // General and particular
- 일반해: C가 있는 곡선 가족 전체 // General solution: the whole family with C.
- 처음값(초기 조건): "이 점을 지난다"는 단서 // Initial condition: the clue “it passes through this point”.
- 특수해: 단서로 C를 정한 곡선 하나 // Particular solution: the one curve the clue picks.
= 해인지 확인하는 법 // Checking a solution
+ 어려운 풀이법을 몰라도 확인은 쉬워요. 함수를 미분해서 식의 양쪽에 넣어 보고 같으면 정답! // You can check without knowing how to solve: differentiate, put it into both sides, and see whether they agree!
? y = e^(3x) 은 y′ = 3y 의 해일까요? // Is y = e^(3x) a solution of y′ = 3y?
> 왼쪽: y′ = 3e^(3x) || left: y′ = 3e^(3x)
> 오른쪽: 3y = 3e^(3x) || right: 3y = 3e^(3x)
> 같다 → 해이다 || equal → yes
? y′ = 6x^2, y(1) = 5 의 해는? // Solve y′ = 6x^2, y(1) = 5.
> y = 2x^3 + C
> 5 = 2 + C → C = 3
> y = 2x^3 + 3
? y = sin 2x 가 y″ = ky 를 만족할 때 k는? // y = sin 2x satisfies y″ = ky. Find k.
> y′ = 2 cos 2x,  y″ = −4 sin 2x
> −4 sin 2x = k sin 2x
> k = −4
? y = e^(rx) 가 y″ − 5y′ + 6y = 0 의 해가 되는 r은? // For which r is y = e^(rx) a solution of y″ − 5y′ + 6y = 0?
> y′ = re^(rx),  y″ = r^2 e^(rx)
> e^(rx)(r^2 − 5r + 6) = 0 :: e^(rx)는 0이 아니다 // e^(rx) is never 0
> (r − 2)(r − 3) = 0 → r = 2, 3
! C를 빼먹는다 :: 일반해에는 꼭 C // Leaving out C :: The general solution needs it
! y′ = 3y 의 답을 y = {3|2}y^2 라 한다 :: y를 x처럼 적분할 수 없다 // y′ = 3y gives y = {3|2}y^2 :: You cannot integrate y as if it were x
! 처음값을 y′ 에 넣는다 :: y의 식에 넣어 C를 구한다 // Putting the starting value into y′ :: Use it in y to find C
& y′ = cos x의 일반해는? :: y = sin x + C // General solution of y′ = cos x? :: y = sin x + C
& y = x²은 xy′ = 2y의 해? :: 그렇다 // Is y = x² a solution of xy′ = 2y? :: Yes
& y′ = 0의 해는? :: y = C // Solutions of y′ = 0? :: y = C
* 답은 함수. 미분해서 넣어 보면 맞는지 알 수 있다. // The answer is a function; differentiate and substitute to check.
# 기울기장
~ 강물 곳곳에 작은 화살표가 떠 있어요. "여기서는 이쪽으로 흐릅니다." 종이배를 띄우면 어디로 갈지 보이죠? 그 화살표 지도가 기울기장이에요. // Little arrows float all over a river: here it flows this way. Drop in a paper boat and you can see where it will go. That map of arrows is a slope field.
= 점마다 짧은 선 하나 // One short dash per point
$ y′ = x → (1, 0): 1,  (−1, 0): −1
@ tb; y′ = x,x = −1,x = 0,x = 1,x = 2/y = 1,−1,0,1,2/y = 0,−1,0,1,2 :: 점마다 기울기를 적은 표. x가 같으면 기울기도 같다 // Slopes at each point: same x, same slope
- 점 (x, y)를 식에 넣어 기울기를 구해요. // Put the point (x, y) into the formula to get the slope.
- 그 자리에 그 기울기의 짧은 선을 그려요. // Draw a short dash with that slope there.
- 선들을 따라 부드럽게 이으면 해의 곡선! // Follow the dashes smoothly: a solution curve!
= 그림 보고 식 맞히기 // From picture to formula
% 그림의 특징 ; y′ 의 식 / 세로줄끼리 기울기가 같다 ; x만 있다 (y′ = 2x) / 가로줄끼리 기울기가 같다 ; y만 있다 (y′ = y) / 직선 y = x 위에서 모두 눕는다 ; x − y 처럼 y = x에서 0 / 어디서나 양수 ; 제곱이나 e^x // feature ; formula for y′ / same slope down each column ; only x, as in y′ = 2x / same slope along each row ; only y, as in y′ = y / flat all along y = x ; 0 when y = x, as in x − y / positive everywhere ; squares or e^x
= 해의 곡선 // A solution curve
@ gr; -2.6,2.6,-1.5,4.5; P0.5,0,0; P0.5,0,1; p0,1,(0, 1) :: y′ = x 의 해 y = {1|2}x^2 + C. (0, 1)을 지나는 것은 C = 1 // Solutions of y′ = x are y = {1|2}x^2 + C; through (0, 1), C = 1
+ 해의 곡선은 짧은 선을 가로질러 가지 않아요. 늘 선과 같은 방향으로 스치듯 지나가요. // A solution never cuts across a dash; it always glides along it.
? y′ = x − y 일 때 점 (3, 1)의 선분 기울기는? // For y′ = x − y, find the slope of the dash at (3, 1).
> 3 - 1
> 2
? y′ = x − y 에서 선분이 가로로 눕는 점들은? // For y′ = x − y, where are the dashes flat?
> x - y = 0
> 직선 y = x 위 || on the line y = x
? 가로줄마다 선분의 기울기가 같은 기울기장은 y′ = 2x, y′ = y 중 어느 것? // In which field, y′ = 2x or y′ = y, is the slope the same along each row?
> 가로줄 = y가 같은 점들 || a row = points with the same y
> y만으로 정해지는 y′ = y || the one fixed by y alone: y′ = y
? y′ = y(3 − y) 의 기울기장에서 (0, 1)을 지나는 해는 x가 커질 때 어디로 갈까요? // In the field of y′ = y(3 − y), where does the solution through (0, 1) go as x grows?
> 0 < y < 3 이면 기울기가 양수 → 올라간다 || slope positive for 0 < y < 3 → it rises
> y = 3 에서는 기울기 0 → 넘지 못한다 || slope 0 at y = 3 → it cannot cross
> 3에 다가간다 || towards 3
! 선분의 길이가 기울기 :: 길이는 모두 같고, 방향이 기울기 // The dash’s length is the slope :: Lengths are equal; the direction is the slope
! 점의 y좌표가 기울기 :: 식에 넣어서 나온 값이 기울기 // The y-coordinate is the slope :: The value from the formula is
! 세로줄마다 같으면 y만의 식 :: 세로줄은 x가 같으므로 x만의 식 // Same down columns means only y :: Columns share x, so only x
& y′ = xy의 (2, 3)에서 기울기는? :: 6 // Slope of y′ = xy at (2, 3)? :: 6
& y′ = y − 2에서 가로로 눕는 곳은? :: y = 2 // Where is y′ = y − 2 flat? :: y = 2
& y′ = x²의 기울기는 음수가 될 수 있나? :: 없다 // Can y′ = x² have negative slopes? :: No
* 점마다 기울기를 그린 지도, 해는 그 흐름을 따라간다. // A map of slopes; solutions go with the flow.
# 변수분리
~ 양말과 장갑이 뒤섞인 서랍! 양말은 왼쪽, 장갑은 오른쪽으로 나누면 정리가 쉬워요. y는 y끼리, x는 x끼리 모으는 것이 변수분리예요. // A drawer of mixed socks and gloves! Socks left, gloves right, and tidying is easy. Separation gathers the ys with ys and the xs with xs.
= 나누고 적분하기 // Separate, then integrate
$ {dy|dx} = {x|y} → y dy = x dx
- y가 있는 것은 모두 dy 쪽으로, x가 있는 것은 모두 dx 쪽으로 (곱하기와 나누기로만!) // All ys to dy, all xs to dx, using only multiplication and division!
- 양쪽에 ∫ 을 씌워 적분해요. // Put ∫ on both sides.
- 바로 그 자리에서 + C를 한쪽에 붙여요. // Add + C on one side right away.
- 처음값을 넣어 C를 구하고 y에 대해 풀어요. // Use the starting value for C, then solve for y.
= 나눌 수 있는 식, 없는 식 // Can it be separated?
% 식 ; 될까? / {dy|dx} = xy ; 된다: {1|y} dy = x dx / {dy|dx} = e^(x + y) ; 된다: e^(−y) dy = e^x dx / {dy|dx} = x + y ; 안 된다 (더하기로 묶여 있다) // equation ; possible? / {dy|dx} = xy ; yes: {1|y} dy = x dx / {dy|dx} = e^(x + y) ; yes: e^(−y) dy = e^x dx / {dy|dx} = x + y ; no, they are added
= C를 늦게 붙이면 // If C comes late
@ ex; ln∣y∣ = x^2 + C; ∣y∣ = e^(x² + C); y = Ae^(x²) :: 일찍 붙인 C는 곱해지는 수 A가 된다 // An early C becomes a multiplier A
+ 나중에 y = e^(x²) + C 라고 쓰면 틀려요. 위아래로 옮긴 곡선이 아니라 늘이고 줄인 곡선이 해거든요. // Writing y = e^(x²) + C at the end is wrong: the solutions are stretched copies, not shifted ones.
? {dy|dx} = 2xy, y(0) = 3 을 푸세요. // Solve {dy|dx} = 2xy, y(0) = 3.
> {1|y} dy = 2x dx → ln∣y∣ = x^2 + C
> y = Ae^(x²),  y(0) = A = 3
> y = 3e^(x²)
? {dy|dx} = {x^2|y^2}, y(0) = 2 를 푸세요. // Solve {dy|dx} = {x^2|y^2}, y(0) = 2.
> y^2 dy = x^2 dx → {y^3|3} = {x^3|3} + C
> y^3 = x^3 + D,  8 = 0 + D :: 3C를 D라 쓴다 // Write D for 3C
> y = (x^3 + 8)^(1/3)
? {dy|dx} = y^2, y(0) = 1 을 푸세요. // Solve {dy|dx} = y^2, y(0) = 1.
> {1|y^2} dy = dx → −{1|y} = x + C
> x = 0, y = 1 → C = −1
> y = {1|1 − x}
? {dy|dx} = {x|y}, y(3) = −5 를 푸세요. // Solve {dy|dx} = {x|y}, y(3) = −5.
> y dy = x dx → y^2 = x^2 + D
> 25 = 9 + D → D = 16
> y = −√(x^2 + 16) :: y(3)이 음수이니 −를 고른다 // y(3) is negative, so take the minus
! 더하기를 나누어 옮긴다 :: 곱하기와 나누기로만 옮긴다 // Splitting a sum :: Move things only by × and ÷
! C를 마지막에 붙인다 :: 적분하자마자 // Adding C at the end :: As soon as you integrate
! √ 의 부호를 늘 +로 :: 처음값에 맞는 쪽을 고른다 // Always the + root :: Choose the sign that fits the start
& {dy|dx} = y의 일반해는? :: y = Ae^x // General solution of {dy|dx} = y? :: y = Ae^x
& {dy|dx} = {1|y}를 나누면? :: y dy = dx // Separate {dy|dx} = {1|y}. :: y dy = dx
& y = 2e^x의 y(0)은? :: 2 // y(0) for y = 2e^x? :: 2
* y는 y끼리, x는 x끼리 모아 적분하고, C는 바로 붙인다. // ys with ys, xs with xs, integrate, and add C at once.
# 지수적 증가와 감소
~ 소문은 아는 사람이 많을수록 더 빨리 퍼져요. "많을수록 더 빨리 느는 것"은 모두 같은 식, y′ = ky 를 따라요. // The more people know a rumour, the faster it spreads. Whatever grows faster the more there is of it obeys y′ = ky.
= 비례하면 지수함수 // Proportional means exponential
$ y′ = ky → y = Ae^(kt)
@ gr; -0.5,5,-1,9; E1.5; E0.6065,0,8; p0,1; p0,8 :: k > 0 이면 증가(파랑), k < 0 이면 감소(빨강) // k > 0 grows, blue; k < 0 decays, red
- A는 처음 양 (t = 0) // A is the starting amount, at t = 0.
- k는 "가진 양의 몇 배 빠르기로 변하나" // k says how fast it changes compared with what is there.
= 2배가 되는 시간, 반감기 // Doubling time and half-life
$ 2배 시간 = {ln 2|k},  반감기 = {ln 2|∣k∣} // doubling time = {ln 2|k},  half-life = {ln 2|∣k∣}
@ tb; 시간//time,0,1T,2T,3T/남은 양//left,80,40,20,10 :: T는 반감기. 처음이 얼마든 T마다 절반 // T is the half-life: half every T, whatever you start with
+ 처음 양과 상관없다는 것이 지수함수의 특징! 80에서 40까지 걸린 시간과 2에서 1까지 걸린 시간이 똑같아요. // The start does not matter: 80 to 40 takes as long as 2 to 1. That is the mark of an exponential!
= 식는 코코아 // Cooling cocoa
$ 뉴턴의 냉각 법칙: T′ = −k(T − 방의 온도) // Newton’s law of cooling: T′ = −k(T − room)
+ 뜨거울수록 빨리 식어요. "방과의 온도 차"가 지수적으로 줄어드는 거예요. // The hotter it is, the faster it cools: the difference from the room decays exponentially.
? 반감기가 5년인 물질 80 g은 15년 뒤에 몇 g? // A substance has half-life 5 years. How much of 80 g is left after 15 years?
> 15 ÷ 5 = 3번 절반 || 15 ÷ 5 = 3 halvings
> 80 → 40 → 20 → 10
> 10 g
? y′ = 0.02y 일 때 2배가 되는 데 걸리는 시간은? (ln 2 ≈ 0.693) // y′ = 0.02y. Find the doubling time, with ln 2 ≈ 0.693.
> e^(0.02t) = 2 → 0.02t = ln 2
> t = {0.693|0.02}
> 약 34.7 || about 34.7
? y(0) = 50, y(2) = 200 인 지수 증가에서 y(3)은? // Exponential growth has y(0) = 50, y(2) = 200. Find y(3).
> 2시간에 4배 → 1시간에 2배 || 4 times in 2 → 2 times in 1 :: 2 × 2 = 4
> y(3) = 200 × 2
> 400
? 20°C인 방에서 90°C인 코코아가 10분 뒤 55°C가 되었습니다. 20분 뒤에는? // In a 20°C room cocoa at 90°C cools to 55°C in 10 minutes. What is it after 20 minutes?
> 방과의 차: 70 → 35 (10분에 절반) || above the room: 70 → 35, half in 10 minutes
> 20분 뒤 차: 17.5 || after 20 minutes: 17.5
> 20 + 17.5 = 37.5°C :: 온도 자체가 절반이 되는 것이 아니다 // It is the difference that halves, not the temperature
! 반감기가 두 번 지나면 모두 사라진다 :: {1|4} 이 남는다 // Two half-lives and it is gone :: {1|4} is left
! 2시간에 4배면 1시간에 2배 더하기 :: 곱해서 2배씩 // 4 times in 2 hours is an even addition :: It is × 2 each hour
! k = 0.02면 매년 정확히 2% :: e^(0.02) = 1.0202, 거의 2% // k = 0.02 is exactly 2% a year :: e^(0.02) = 1.0202, just about
& y = 5e^(3t)의 처음 양은? :: 5 // Starting amount of y = 5e^(3t)? :: 5
& 반감기 3일, 12일 뒤 남은 비율은? :: {1|16} // Half-life 3 days: share left after 12? :: {1|16}
& y′ = −4y는 증가? 감소? :: 감소 // Does y′ = −4y grow or decay? :: Decay
* 빠르기가 양에 비례하면 y = Ae^(kt), 같은 시간마다 같은 배수. // Rate proportional to amount: y = Ae^(kt), the same factor in equal times.
# 오일러 방법
~ 안개 속 산길, 앞이 한 걸음밖에 안 보여요. 발밑의 기울기를 재고 한 걸음, 또 재고 한 걸음. 이렇게만 가도 길을 거의 따라갈 수 있어요. // On a foggy mountain path you see just one step ahead. Measure the slope under your feet, take a step, measure again. You can follow the path quite well.
= 한 걸음의 규칙 // The rule for one step
$ 새 y = 지금 y + 기울기 × h // new y = old y + slope × h
@ gr; -0.2,1.3,-0.3,3.2; E2.71828; G0,1,0.5,1.5; G0.5,1.5,1,2.25; p0,1; p0.5,1.5; p1,2.25 :: y′ = y 를 h = 0.5 로 두 걸음. 진짜 곡선(파랑)보다 조금 아래 // Two steps of h = 0.5 for y′ = y, a little below the true blue curve
- 지금 점 (x, y)를 y′ 의 식에 넣어 기울기를 구해요. // Put (x, y) into y′ to get the slope.
- 기울기 × h 만큼 y를 바꾸고, x에는 h를 더해요. // Change y by slope × h and x by h.
- 새 점에서 다시! 표로 쓰면 실수가 없어요. // Again from the new point! A table avoids slips.
= 표로 정리하기 // Keep a table
% x ; y ; 기울기 y′ = y ; 기울기 × 0.5 / 0 ; 1 ; 1 ; 0.5 / 0.5 ; 1.5 ; 1.5 ; 0.75 / 1 ; 2.25 ; – ; – // x ; y ; slope y′ = y ; slope × 0.5 / 0 ; 1 ; 1 ; 0.5 / 0.5 ; 1.5 ; 1.5 ; 0.75 / 1 ; 2.25 ; – ; –
= 정확하게 하려면 // Getting closer
@ tb; h,0.5,0.1,0.01/y(1)의 어림//estimate,2.25,2.594,2.705 :: 참값은 e ≈ 2.718. 걸음이 작을수록 가까워진다 // The truth is e ≈ 2.718: smaller steps, better values
- 해가 ∪ 모양이면 접선이 아래라 작게, ∩ 모양이면 크게 나와요. // For a ∪ solution the tangent is below and the value too small; for ∩ too big.
? y′ = 2x, y(1) = 4, h = 0.1 일 때 y(1.1)의 어림값은? // y′ = 2x, y(1) = 4, h = 0.1. Estimate y(1.1).
> 기울기: 2 × 1 = 2 || slope: 2 × 1 = 2
> 4 + 2 × 0.1 = 4.2
? y′ = y, y(0) = 1, h = 0.5 로 두 걸음 가면? // y′ = y, y(0) = 1: take two steps of h = 0.5.
> 1 + 1 × 0.5 = 1.5
> 1.5 + 1.5 × 0.5 = 2.25 :: 새 기울기 1.5를 쓴다 // Use the new slope, 1.5
? 위 값은 참값 e ≈ 2.718보다 작습니다. 까닭은? // That is below the true e ≈ 2.718. Why?
> y = e^x 는 ∪ 모양 || y = e^x is ∪-shaped
> 접선은 늘 곡선 아래 || tangents lie below the curve
> 걸음마다 모자란다 || every step falls short
? y′ = x + y, y(0) = 1, h = 0.2 로 y(0.4)를 어림하세요. // y′ = x + y, y(0) = 1, h = 0.2. Estimate y(0.4).
> 첫 걸음: 기울기 0 + 1 = 1 → y = 1 + 0.2 = 1.2 || step 1: slope 0 + 1 = 1 → y = 1 + 0.2 = 1.2
> 둘째 걸음: x = 0.2, 기울기 0.2 + 1.2 = 1.4 → 1.2 + 0.28 || step 2: x = 0.2, slope 0.2 + 1.2 = 1.4 → 1.2 + 0.28
> 1.48
! 처음 기울기를 끝까지 쓴다 :: 걸음마다 새로 잰다 // Using the first slope throughout :: Measure it afresh each step
! h를 곱하지 않는다 :: 기울기 × h // Forgetting h :: It is slope × h
! x는 바꾸지 않는다 :: x도 h씩 는다 // Leaving x unchanged :: x grows by h too
& y = 2, 기울기 3, h = 0.1이면 새 y는? :: 2.3 // y = 2, slope 3, h = 0.1: new y? :: 2.3
& 0에서 1까지 h = 0.25면 몇 걸음? :: 4 // Steps from 0 to 1 with h = 0.25? :: 4
& 해가 직선이면 오일러 방법의 오차는? :: 0 // Error when the solution is a line? :: 0
* 기울기를 재고, 한 걸음, 다시 재고, 또 한 걸음. // Measure the slope, step, measure again, step again.
# 로지스틱 모형 (BC)
~ 연못에 토끼풀… 아니, 개구리밥을 띄웠어요. 처음엔 두 배씩 늘지만 연못이 꽉 차면? 자리가 없어 멈춰요. 세상의 진짜 성장은 대개 이런 S자 모양이에요. // Duckweed on a pond doubles at first. But when the pond is full, there is no room and it stops. Real growth usually makes such an S.
= 남은 자리가 브레이크 // The room left is the brake
$ {dy|dt} = ky(1 − {y|M})
@ tb; y,작다//small,{M|2},거의 M//near M,M/1 − {y|M},약 1//about 1,{1|2},약 0//about 0,0/빠르기//rate,지수처럼//like exp.,가장 빠름//fastest,느림//slow,0 :: M은 연못이 담을 수 있는 한계 // M is the most the pond can hold
- ky: 많을수록 빨리 는다 (가속 페달) // ky: more means faster, the accelerator.
- 1 − {y|M}: 남은 자리의 비율 (브레이크) // 1 − {y|M}: the share of room left, the brake.
= 가장 빠른 순간은 절반 // Fastest at half
@ gr; -40,560,-6,46; P-0.0006,0.3,0; p250,37.5,(250, 37.5) :: 가로는 y, 세로는 빠르기 y′. y′ = 0.3y(1 − {y|500}) 은 y = 250 에서 가장 크다 // Across y, up the rate y′: y′ = 0.3y(1 − {y|500}) peaks at y = 250
+ 빠르기를 y의 식으로 보면 이차함수! 0과 M에서 0이니 꼭짓점은 한가운데 {M|2}예요. // Seen as a function of y the rate is a parabola, 0 at 0 and M, so its vertex is halfway, {M|2}.
= 오래 지나면 // In the long run
% 처음 양 ; t → ∞ / 0 < y < M ; 늘어나 M에 다가간다 / y = M ; 그대로 / y > M ; 줄어들어 M에 다가간다 // start ; as t → ∞ / 0 < y < M ; grows towards M / y = M ; stays / y > M ; falls towards M
$ y = {M|1 + Ae^(−kt)}
? y′ = 0.3y(1 − {y|500}) 에서 t → ∞ 일 때 y는? // For y′ = 0.3y(1 − {y|500}), where does y go as t → ∞?
> 한계 M = 500 || the limit is M = 500
> 500
? 위에서 가장 빨리 느는 때의 y는? // At which y does it grow fastest?
> {M|2} = {500|2}
> 250
? y′ = 2y − 0.01y^2 의 한계는? // Find the limiting value of y′ = 2y − 0.01y^2.
> 2y(1 − 0.005y) = 2y(1 − {y|200}) :: 2y로 묶는다 // Take out 2y
> 200
? 학교 학생 600명에게 소문이 y′ = ky(1 − {y|600}) 으로 퍼집니다. 처음 100명이 알 때 1시간에 25명씩 늘었다면, 가장 빨리 퍼질 때는 1시간에 몇 명일까요? // A rumour spreads among 600 pupils by y′ = ky(1 − {y|600}). When 100 knew it, it gained 25 an hour. What is its fastest rate?
> 25 = k × 100 × {5|6} → k = 0.3 :: 1 − {100|600} = {5|6}
> 가장 빠를 때 y = 300 || fastest at y = 300
> 0.3 × 300 × {1|2} = 45 → 1시간에 45명 || 0.3 × 300 × {1|2} = 45 → 45 an hour
! 처음 수가 다르면 한계도 다르다 :: 어디서 시작해도 M // A different start gives a different limit :: Always M
! 가장 빠른 때는 y = M :: 그때는 0. {M|2} 에서 가장 빠르다 // Fastest at y = M :: There it is 0; fastest at {M|2}
! 2y − 0.01y^2 에서 M = 0.01 :: 묶어서 1 − {y|M} 꼴로 // For 2y − 0.01y^2, M = 0.01 :: Factor into 1 − {y|M} first
& y′ = y(1 − {y|80})의 한계는? :: 80 // Limit of y′ = y(1 − {y|80})? :: 80
& 한계가 1000이면 가장 빠른 때의 y는? :: 500 // Limit 1000: fastest at y =? :: 500
& y > M이면 y′의 부호는? :: 음수 // Sign of y′ when y > M? :: Negative
* 처음엔 지수처럼, 절반에서 가장 빠르고, 한계 M에서 멈춘다. // Exponential at first, fastest at half, stopping at the limit M.`;

  W.ap4 = `
# 함수의 평균값
~ 울퉁불퉁한 모래밭을 판자로 평평하게 골라요. 모래의 양은 그대로인데 높이가 하나로 같아졌죠? 그 높이가 평균값이에요. // Level a bumpy sandpit with a board. The sand is the same, but now it has one height. That height is the average value.
= 넓이를 고르게 편다 // Spread the area evenly
$ 평균값 = {1|b − a} ∫[a, b] f(x) dx // average = {1|b − a} ∫[a, b] f(x) dx
@ gr; -0.3,2.4,-1,13; F0,2|3,0,0; P3,0,0; Y4; p1.155,4 :: f(x) = 3x^2 의 0부터 2까지의 넓이 8 = 너비 2 × 높이 4 // The area 8 under f(x) = 3x^2 from 0 to 2 = width 2 × height 4
- 적분해서 전체 양(넓이)을 구해요. // Integrate to get the total, the area.
- 너비 b − a 로 나눠요. // Divide by the width b − a.
= 왜 이것이 평균일까 // Why it is an average
+ 하루의 기온을 24번 재서 더하고 24로 나누면 평균이죠? 1440번, 86400번 재면 더 정확해요. 끝없이 자주 재면 더하기가 적분이 돼요. // Take the temperature 24 times a day, add, divide by 24. Take it 1440 or 86400 times and it is better. Endlessly often, and the sum becomes an integral.
= 평균값과 평균변화율 // Average value, average rate
% 이름 ; 식 ; 뜻 / 평균값 ; {1|b − a} ∫[a, b] f(x) dx ; 높이의 평균 / 평균변화율 ; {f(b) − f(a)|b − a} ; 두 점을 잇는 기울기 // name ; formula ; meaning / average value ; {1|b − a} ∫[a, b] f(x) dx ; average height / average rate of change ; {f(b) − f(a)|b − a} ; slope between two points
- 속도 v(t)의 평균값 = 위치의 평균변화율. 둘이 만나는 멋진 곳! // The average value of the velocity v(t) is the average rate of change of position: here the two meet!
? f(x) = 3x^2 의 [0, 2]에서의 평균값은? // Find the average value of f(x) = 3x^2 on [0, 2].
> ∫[0, 2] 3x^2 dx = [x^3]⟨0, 2⟩ = 8
> {8|2} = 4
? f(x) = sin x 의 [0, π]에서의 평균값은? // Find the average value of f(x) = sin x on [0, π].
> ∫[0, π] sin x dx = 2
> {2|π} :: 약 0.64 // About 0.64
? 평균값이 6인 f에 대해 ∫[1, 4] f(x) dx 는? // f has average value 6 on [1, 4]. Find ∫[1, 4] f(x) dx.
> 넓이 = 평균 높이 × 너비 || area = average height × width
> 6 × 3 = 18
? f의 [0, 2]에서의 평균값이 5, [2, 6]에서의 평균값이 8일 때 [0, 6]에서의 평균값은? // f averages 5 on [0, 2] and 8 on [2, 6]. Find its average on [0, 6].
> 넓이: 5 × 2 = 10,  8 × 4 = 32 || areas: 5 × 2 = 10,  8 × 4 = 32
> {10 + 32|6} = 7
^ (5 + 8) ÷ 2 = 6.5 가 아니다. 너비가 다르기 때문 // Not (5 + 8) ÷ 2 = 6.5, for the widths differ
! {f(a) + f(b)|2} :: 직선일 때만 맞는다 // {f(a) + f(b)|2} :: True only for a straight line
! 너비로 나누지 않는다 :: 넓이 ÷ 너비 // Not dividing by the width :: Area ÷ width
! 평균변화율과 섞는다 :: 하나는 높이, 하나는 기울기 // Mixing it with the average rate :: One is a height, the other a slope
& f(x) = x의 [0, 4]에서 평균값은? :: 2 // Average of f(x) = x on [0, 4]? :: 2
& f(x) = 7의 [1, 9]에서 평균값은? :: 7 // Average of f(x) = 7 on [1, 9]? :: 7
& f(x) = 2x의 [1, 3]에서 평균값은? :: 4 // Average of f(x) = 2x on [1, 3]? :: 4
* 평균값 = 넓이 ÷ 너비, 고르게 편 높이. // Average value = area ÷ width: the levelled height.
# 적분의 평균값 정리
~ 아침에 5°C, 낮에 19°C였고 하루 평균이 12°C였다면? 온도계는 숫자를 건너뛰지 않으니 "딱 12°C"인 순간이 꼭 있었어요! // It was 5°C in the morning, 19°C at noon and 12°C on average. Thermometers do not skip numbers, so at some moment it was exactly 12°C!
= 평균 높이를 꼭 지난다 // It must pass the average height
$ f(c) = {1|b − a} ∫[a, b] f(x) dx
@ gr; -0.3,2.4,-1,13; P3,0,0; Y4; V1.155; p1.155,4,c :: y = 3x^2 는 평균 높이 4를 x = c 에서 지난다 // y = 3x^2 passes its average height 4 at x = c
+ 평균은 가장 낮은 값과 가장 높은 값 사이에 있어요. 끊기지 않은 곡선은 그 사이의 모든 높이를 지나가죠. // An average lies between the lowest and highest values, and an unbroken curve passes every height between.
= 찾는 법 // Finding c
- 평균값을 구해요. // Find the average value.
- f(x) = 평균값을 풀어요. // Solve f(x) = average.
- 구간 안의 답만 골라요. // Keep only answers inside the interval.
= 연속이어야 한다 // It must be continuous
@ gr; -0.4,4.5,-0.5,4; J0,2|P1; J2,4|P3; o2,1; p2,3; Y2 :: 1과 3만 가지는 함수. 평균은 2인데 높이가 2인 곳은 없다 // A function with only the values 1 and 3: its average 2 is never reached
% 정리 ; 말하는 것 / 적분의 평균값 정리 ; f의 높이가 평균과 같은 곳이 있다 / 미분의 평균값 정리 ; f의 기울기가 평균변화율과 같은 곳이 있다 // theorem ; says / mean value theorem for integrals ; somewhere the height equals the average / mean value theorem for derivatives ; somewhere the slope equals the average rate
? f(x) = 2x 의 [1, 5]에서 평균값을 갖는 c는? // f(x) = 2x on [1, 5]: find c where f takes its average value.
> {1|4} ∫[1, 5] 2x dx = {25 − 1|4} = 6
> 2c = 6 → c = 3
? f(x) = 3x^2 의 [0, 2]에서 c는? // Find c for f(x) = 3x^2 on [0, 2].
> 평균값 {8|2} = 4 || average {8|2} = 4
> 3c^2 = 4 → c = {2|√(3)} :: 음수는 구간 밖 // The negative root is outside
> {2√(3)|3} :: 약 1.155 // About 1.155
? 하루 평균 기온이 12°C이고 기온이 연속으로 변했다면, 꼭 12°C인 순간이 있을까요? // The day’s average was 12°C and temperature changes continuously. Was it exactly 12°C at some moment?
> 연속함수의 평균값 정리 || the theorem for continuous functions
> 있다 || yes
? f(x) = x^2 − 2x 의 [0, 3]에서 c를 모두 구하세요. // Find every c for f(x) = x^2 − 2x on [0, 3].
> ∫[0, 3] (x^2 − 2x) dx = 9 - 9 = 0 → 평균값 0 || ∫[0, 3] (x^2 − 2x) dx = 9 - 9 = 0 → average 0
> c^2 - 2c = 0 → c = 0, 2
> 0, 2 :: 하나보다 많을 수도 있다 // There can be more than one
! c는 늘 구간의 가운데 :: 직선일 때만 // c is always the midpoint :: Only for a straight line
! 연속이 아니어도 된다 :: 끊기면 건너뛸 수 있다 // It works without continuity :: A jump can skip the average
! 구간 밖의 답도 쓴다 :: 구간 안의 것만 // Keeping answers outside the interval :: Only those inside
& f(x) = x, [0, 6]의 c는? :: 3 // c for f(x) = x on [0, 6]? :: 3
& 상수함수의 c는? :: 구간의 모든 점 // c for a constant function? :: Every point
& c는 꼭 하나뿐? :: 여럿일 수 있다 // Is c unique? :: There may be several
* 연속이면 평균 높이를 꼭 한 번은 지난다. // A continuous function reaches its average height at least once.
# 원판 방법
~ 도자기 물레 위에서 흙이 빙글빙글 돌면 옆 선이 둥근 꽃병이 돼요. 꽃병을 얇게 썰면 한 장 한 장이 동그란 원판! // Clay spins on a wheel and a curved line becomes a vase. Slice the vase thinly and every slice is a round disc!
= 원판을 쌓는다 // Stack the discs
$ V = π ∫[a, b] r^2 dx
@ so; disc; r; dx :: 얇은 원판 하나의 부피 = πr^2 × dx // One thin disc: πr^2 × dx
- 곡선을 돌릴 축을 확인해요. // See which axis you spin about.
- 반지름 r = 축에서 곡선까지의 거리 // The radius r is the distance from axis to curve.
- r^2 을 적분하고 π를 곱해요. // Integrate r^2 and multiply by π.
= 어떤 입체가 될까 // What solid appears?
@ gr; -0.5,3.6,-0.5,3.5; F0,3|1,0; J0,3|P1,0; p3,3 :: y = x 를 x축 둘레로 돌리면 밑면의 반지름 3, 높이 3인 원뿔 // Spin y = x about the x-axis: a cone, base radius 3, height 3
% 돌리는 도형 ; 입체 / 축에 붙은 직사각형 ; 원기둥 / 축에 붙은 직각삼각형 ; 원뿔 / 반원 ; 공 // shape spun ; solid / rectangle on the axis ; cylinder / right triangle on the axis ; cone / half-disc ; ball
= y축 둘레로 돌릴 때 // About the y-axis
$ V = π ∫[c, d] x^2 dy
+ 원판이 옆으로 눕지 않고 가로로 쌓이니 y로 적분해요. x를 y의 식으로 바꾸는 것을 잊지 말아요. // Discs now stack upwards, so integrate in y, with x written in terms of y.
? y = x (0 ≤ x ≤ 3)를 x축 둘레로 돌린 부피는? // Spin y = x, 0 ≤ x ≤ 3, about the x-axis. Find the volume.
> π ∫[0, 3] x^2 dx = π × {27|3}
> 9π
^ 원뿔: {1|3}π × 3^2 × 3 = 9π // Cone: {1|3}π × 3^2 × 3 = 9π
? y = e^x (0 ≤ x ≤ 1)를 x축 둘레로 돌리면? // Spin y = e^x, 0 ≤ x ≤ 1, about the x-axis.
> π ∫[0, 1] (e^x)^2 dx = π ∫[0, 1] e^(2x) dx
> π [{1|2}e^(2x)]⟨0, 1⟩
> {π|2}(e^2 − 1)
? y = √(4 − x^2) (−2 ≤ x ≤ 2)를 돌리면 어떤 입체이고 부피는? // Spin y = √(4 − x^2), −2 ≤ x ≤ 2. What solid, and what volume?
@ so; sph; 2
> 반원을 돌리면 반지름 2인 공 || a half-disc makes a ball of radius 2
> π ∫[−2, 2] (4 − x^2) dx = π(16 − {16|3})
> {32|3}π
? y = x^2 (0 ≤ x ≤ 2)과 y축, y = 4 로 둘러싸인 부분을 y축 둘레로 돌린 부피는? // Spin the region between y = x^2 for 0 ≤ x ≤ 2, the y-axis and y = 4 about the y-axis.
> 반지름 x, x^2 = y || radius x, with x^2 = y
> π ∫[0, 4] y dy = π × {16|2}
> 8π
! π ∫ r dx :: 원의 넓이는 πr^2, 제곱! // π ∫ r dx :: A disc has area πr^2: square it!
! (e^x)^2 = e^(x²) :: e^(2x) // (e^x)^2 = e^(x²) :: e^(2x)
! y축 둘레인데 x로 적분한다 :: 원판이 쌓이는 방향은 y // Integrating in x about the y-axis :: The discs stack along y
& y = 2 (0 ≤ x ≤ 5)를 x축 둘레로? :: 20π // Spin y = 2, 0 ≤ x ≤ 5, about the x-axis? :: 20π
& y = √(x) (0 ≤ x ≤ 4)를 x축 둘레로? :: 8π // Spin y = √(x), 0 ≤ x ≤ 4? :: 8π
& 원판의 반지름은 어디서 어디까지? :: 축에서 곡선까지 // The radius runs from? :: Axis to curve
* 돌리면 단면이 원: πr^2 을 모은다. // Spin it and slices are discs: gather πr^2.
# 구멍 난 원판
~ 도넛이나 파인애플 통조림처럼 가운데가 뚫려 있다면? 큰 원에서 작은 원을 도려내면 돼요. 이 고리 모양을 와셔라고 불러요. // A hole in the middle, like a doughnut or a pineapple ring? Cut a small circle from a big one. The ring is called a washer.
= 큰 원 − 작은 원 // Big circle − small circle
$ V = π ∫[a, b] (R^2 − r^2) dx
@ gr; -0.3,1.4,-0.2,1.3; D0,1|R1|P1,0; R1; P1,0; p0,0; p1,1 :: y = √(x) (바깥)와 y = x (안쪽) 사이를 돌리면 가운데가 원뿔 모양으로 빈다 // Spin the region between y = √(x), outer, and y = x, inner: a cone-shaped hole is left
- R: 축에서 먼 곡선까지 // R: axis to the far curve.
- r: 축에서 가까운 곡선까지 // r: axis to the near curve.
- 각각 제곱한 뒤에 빼요! // Square each, then subtract!
= R^2 − r^2 과 (R − r)^2 // R^2 − r^2 is not (R − r)^2
% R = 3, r = 1 ; 값 / R^2 − r^2 ; 9 − 1 = 8 (맞다) / (R − r)^2 ; 4 (틀리다!) // R = 3, r = 1 ; value / R^2 − r^2 ; 9 − 1 = 8, right / (R − r)^2 ; 4, wrong!
= 축이 x축이 아닐 때 // When the axis is not the x-axis
@ gr; -0.4,1.4,-1.5,1.4; D0,1|P1,0,0; P1,0,0; Y-1; G0.8,-1,0.8,0.64; p0.8,0.64; p0.8,-1 :: y = −1 둘레로 돌리면 R = x^2 + 1, r = 1 // About y = −1: R = x^2 + 1, r = 1
- 축이 y = −1 이면 거리는 (곡선의 y) − (−1) = y + 1 // For the axis y = −1 the distance is y − (−1) = y + 1.
- 축이 위에 있으면 (축) − (곡선의 y). 거리는 늘 양수! // If the axis is above, take axis − y. Distances are positive!
? y = 2 와 y = 1 사이(0 ≤ x ≤ 3)를 x축 둘레로 돌리면? // Spin the region between y = 2 and y = 1, 0 ≤ x ≤ 3, about the x-axis.
> R = 2, r = 1
> π ∫[0, 3] (4 − 1) dx
> 9π
? y = √(x) 와 y = x 사이를 x축 둘레로 돌리면? // Spin the region between y = √(x) and y = x about the x-axis.
> 만나는 곳 x = 0, 1. 위는 √(x) || they meet at x = 0, 1, with √(x) on top
> π ∫[0, 1] (x − x^2) dx = π({1|2} − {1|3})
> {π|6}
? y = x^2 (0 ≤ x ≤ 1)과 x축 사이를 y = −1 둘레로 돌릴 때 식은? // Set up the volume when the region between y = x^2 for 0 ≤ x ≤ 1 and the x-axis spins about y = −1.
> R = x^2 + 1 :: 축 y = −1 에서 곡선까지 // From y = −1 to the curve
> r = 0 + 1 = 1 :: 축에서 x축까지 // From the axis to the x-axis
> π ∫[0, 1] ((x^2 + 1)^2 − 1) dx
? y = x 와 y = x^2 사이를 직선 y = 2 둘레로 돌린 부피는? // Spin the region between y = x and y = x^2 about y = 2. Find the volume.
> 축이 위: R = 2 − x^2, r = 2 − x || the axis is above: R = 2 − x^2, r = 2 − x :: 먼 쪽이 x^2 // x^2 is farther
> (2 − x^2)^2 − (2 − x)^2 = x^4 - 5x^2 + 4x
> π({1|5} − {5|3} + 2) = {8π|15}
! π ∫ (R − r)^2 dx :: 각각 제곱하고 뺀다 // π ∫ (R − r)^2 dx :: Square each, then subtract
! 늘 위 곡선이 R :: 축에서 먼 쪽이 R // The upper curve is always R :: The one farther from the axis is
! 축이 y = −1 인데 R = x^2 :: 거리이니 1을 더한다 // Axis y = −1 but R = x^2 :: Add 1 for the distance
& R = 5, r = 4인 고리의 넓이는? :: 9π // Area of a ring with R = 5, r = 4? :: 9π
& 축 y = 3에서 y = 1까지의 반지름은? :: 2 // Radius from the axis y = 3 to y = 1? :: 2
& 구멍이 없으면 r은? :: 0 // With no hole, r is? :: 0
* 먼 반지름의 제곱 − 가까운 반지름의 제곱. // Far radius squared − near radius squared.
# 단면을 아는 입체
~ 3D 프린터는 아래부터 한 겹씩 쌓아요. 한 겹의 모양만 알면 어떤 입체든 만들 수 있죠. 부피도 한 겹씩 더하면 돼요. // A 3D printer builds layer by layer. Know the shape of each layer and you can make any solid. Volume adds up the same way.
= 돌리지 않아도 된다 // No spinning needed
$ V = ∫[a, b] A(x) dx
@ gr; -0.5,4.8,-0.5,2.8; D0,4|R1; R1; G2.25,0,2.25,1.5; p2.25,1.5 :: 밑면을 위에서 본 모습. 빨간 선분이 그 자리 단면의 한 변 s = √(x) // The base from above: the red segment is the side s = √(x) of the slice there
- 밑면을 그리고, 단면이 서는 자리에 선분을 그어요. 그 길이가 s! // Draw the base and a segment where the slice stands. Its length is s!
- 단면의 모양에 따라 A(x)를 s로 써요. // Write A(x) with s, by the slice’s shape.
- 적분해요. π는 원일 때만! // Integrate. π appears only for circles!
= 단면의 넓이 표 // Slice areas
% 단면 ; A / 정사각형 ; s^2 / 반원 (지름 s) ; {π|8}s^2 / 정삼각형 ; {√(3)|4}s^2 / 직각이등변삼각형 (한 변 s) ; {1|2}s^2 // slice ; A / square ; s^2 / semicircle on diameter s ; {π|8}s^2 / equilateral triangle ; {√(3)|4}s^2 / right isosceles triangle with leg s ; {1|2}s^2
+ 반원은 지름이 s니 반지름은 {s|2}. {1|2}π({s|2})^2 = {π|8}s^2 이에요. // A semicircle on diameter s has radius {s|2}, so its area is {1|2}π({s|2})^2 = {π|8}s^2.
= 모양이 달라도 비는 같다 // Same base, fixed ratio
+ 밑면이 같으면 ∫ s^2 dx 는 한 번만 구하면 돼요. 정사각형이면 그대로, 반원이면 {π|8} 배, 정삼각형이면 {√(3)|4} 배! // For one base find ∫ s^2 dx just once: as it is for squares, times {π|8} for semicircles, times {√(3)|4} for equilateral triangles!
? 밑면이 y = √(x) 와 x축 사이(0 ≤ x ≤ 4), 단면이 정사각형일 때 부피는? // Base between y = √(x) and the x-axis, 0 ≤ x ≤ 4, square slices. Find the volume.
> s = √(x) → A = x
> ∫[0, 4] x dx
> 8
? 같은 밑면에 단면이 반원이면? // Same base, semicircular slices?
> A = {π|8}s^2 = {π|8}x
> {π|8} × 8
> π
? 단면의 넓이가 A(x) = 6 − x (0 ≤ x ≤ 6)인 입체의 부피는? // Slices have area A(x) = 6 − x for 0 ≤ x ≤ 6. Find the volume.
> ∫[0, 6] (6 − x) dx
> 36 - 18 = 18
? 밑면이 원 x^2 + y^2 = 9 의 내부이고 x축에 수직인 단면이 정사각형인 입체의 부피는? // The base is the disc x^2 + y^2 = 9 and slices at right angles to the x-axis are squares. Find the volume.
> s = 2√(9 − x^2) :: 위에서 아래까지 전체 길이 // The full length from top to bottom
> A = 4(9 − x^2)
> 4 ∫[−3, 3] (9 − x^2) dx = 4(54 − 18)
> 144
! 어떤 단면이든 π를 곱한다 :: 원일 때만 // Always multiply by π :: Only for circles
! 반원의 넓이를 {π|2}s^2 로 :: s는 지름이므로 {π|8}s^2 // Semicircle area {π|2}s^2 :: s is the diameter: {π|8}s^2
! 원 밑면에서 s = √(9 − x^2) :: 위아래 전체는 그 2배 // For a disc base s = √(9 − x^2) :: The whole width is twice that
& s = 4인 정사각형 단면의 넓이는? :: 16 // Square slice with s = 4? :: 16
& s = 4인 반원 단면의 넓이는? :: 2π // Semicircle slice with s = 4? :: 2π
& 단면이 늘 A이고 길이가 h면 부피는? :: Ah // Constant slice A over length h: volume? :: Ah
* 단면의 한 변을 밑면에서 읽고, 넓이로 바꾸어 적분한다. // Read the slice’s side from the base, turn it into an area, integrate.`;
})(typeof window !== 'undefined' ? window : globalThis);
