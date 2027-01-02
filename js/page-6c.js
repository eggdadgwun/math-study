/* 고3 핵심 정리 페이지 (7~9단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.h3u7 = `
# 포물선
~ 강아지가 길(직선)과 나무(점)에서 똑같은 거리만큼 떨어져 걷고 싶대요. 그 발자국을 이으면? 놀랍게도 포물선이 돼요! // A puppy wants to stay equally far from a road and a tree. Join its footprints and you get, surprisingly, a parabola!
= 거리가 같은 점들 // Points at equal distances
$ (초점까지의 거리) = (준선까지의 거리) // (distance to the focus) = (distance to the directrix)
@ gr; -4,8,-7.5,7.5; =; T2; V-2; G2,0,5,6.325; G5,6.325,-2,6.325; p2,0,F; p5,6.325,P; p-2,6.325 :: y^2 = 8x : 빨강(초점까지)과 초록(준선까지)은 길이가 7로 같다 // y^2 = 8x: red to the focus and green to the directrix are both 7
= 식과 초점 // Equation and focus
$ y^2 = 4px : 초점 (p, 0), 준선 x = −p // y^2 = 4px : focus (p, 0), directrix x = −p
$ x^2 = 4py : 초점 (0, p), 준선 y = −p // x^2 = 4py : focus (0, p), directrix y = −p
% 식 ; 열린 쪽 ; 초점 / y^2 = 4px, p > 0 ; 오른쪽 ; (p, 0) / y^2 = 4px, p < 0 ; 왼쪽 ; (p, 0) / x^2 = 4py, p > 0 ; 위 ; (0, p) / x^2 = 4py, p < 0 ; 아래 ; (0, p) // equation ; opens ; focus / y^2 = 4px, p > 0 ; right ; (p, 0) / y^2 = 4px, p < 0 ; left ; (p, 0) / x^2 = 4py, p > 0 ; up ; (0, p) / x^2 = 4py, p < 0 ; down ; (0, p)
- 제곱이 없는 글자의 축에 초점이 있어요. y^2 = 8x 는 x축! // The focus lies on the axis of the letter without a square: for y^2 = 8x, the x-axis!
- 계수를 4로 나누면 p예요. 8 ÷ 4 = 2 // Divide the coefficient by 4 to get p: 8 ÷ 4 = 2
= 거리는 준선으로 바꿔 재기 // Trade distances
+ 초점까지의 거리는 비스듬해서 재기 어렵지만, 똑같은 준선까지의 거리는 가로로 재면 끝! y^2 = 4px 위의 점이면 PF = x + p (p > 0). // The distance to the focus is slanted and awkward, but the equal distance to the directrix is just horizontal! On y^2 = 4px with p > 0, PF = x + p.
? y^2 = 8x 의 초점과 준선은? // Find the focus and directrix of y^2 = 8x.
> 4p = 8 → p = 2
> 초점 (2, 0), 준선 x = −2 || focus (2, 0), directrix x = −2
? x^2 = −4y 의 초점은? // Find the focus of x^2 = −4y.
@ gr; -5,5,-5,2.5; P-0.25,0,0; Y1; p0,-1
> 4p = −4 → p = −1
> 제곱이 없는 y의 축 위에 있다 || it lies on the y-axis :: y에 제곱이 없다 // y has no square
> (0, −1)
? y^2 = 8x 위의 점 P의 x좌표가 5일 때 초점까지의 거리는? // P is on y^2 = 8x with x = 5. How far is it from the focus?
> 초점까지 = 준선 x = −2 까지 || to the focus = to the directrix x = −2
> 5 - (−2) = 7
^ P(5, √(40)), F(2, 0): √(3^2 + 40) = √(49) = 7
? 초점 F를 지나는 직선이 y^2 = 4x 와 만나는 두 점의 x좌표의 합이 6일 때 두 점 사이의 거리는? // A line through the focus F meets y^2 = 4x at two points whose x-coordinates add to 6. How far apart are they?
> p = 1 → PF = x₁ + 1, QF = x₂ + 1
> PQ = PF + QF = x₁ + x₂ + 2 :: F가 선분 PQ 위에 있다 // F lies on the segment PQ
> 6 + 2 = 8
! y^2 = 8x 의 초점은 (8, 0) :: 4로 나누어 (2, 0) // The focus of y^2 = 8x is (8, 0) :: Divide by 4: (2, 0)
! 초점과 준선이 같은 쪽 :: 꼭짓점을 사이에 두고 반대쪽 // Focus and directrix on the same side :: On opposite sides of the vertex
! x^2 = 4y 의 초점은 (1, 0) :: y축 위, (0, 1) // The focus of x^2 = 4y is (1, 0) :: On the y-axis, (0, 1)
& y^2 = 12x의 초점은? :: (3, 0) // Focus of y^2 = 12x? :: (3, 0)
& x^2 = 8y의 준선은? :: y = −2 // Directrix of x^2 = 8y? :: y = −2
& y^2 = 4x 위의 x = 3인 점에서 초점까지는? :: 4 // From x = 3 on y^2 = 4x to the focus? :: 4
* 초점까지의 거리는 준선까지의 거리로 바꿔 잰다. // Swap the distance to the focus for the distance to the directrix.
# 타원
~ 압정 두 개에 실을 헐렁하게 묶고 연필로 팽팽하게 당기며 한 바퀴 돌려 보세요. 멋진 타원이 나와요! 실의 길이가 변하지 않는 것이 비밀이에요. // Tie a loose string to two pins, pull it tight with a pencil and go round. Out comes a fine ellipse! The secret: the string never changes length.
= 거리의 합이 늘 같다 // The sum never changes
$ PF + PF′ = 2a
@ gr; -6,6,-4.6,4.6; O0,0,5,4; G-3,0,3,3.2; G3,0,3,3.2; p-3,0; p3,0,F; p3,3.2,P :: {x^2|25} + {y^2|16} = 1 : 두 선분의 길이의 합은 언제나 10 // {x^2|25} + {y^2|16} = 1: the two segments always total 10
$ {x^2|a^2} + {y^2|b^2} = 1,  c^2 = a^2 − b^2 (a > b)
= a, b, c의 직각삼각형 // The right triangle of a, b, c
@ rt; 3; 4; 5 :: 위 꼭짓점에서 초점까지는 딱 a. 그래서 b^2 + c^2 = a^2 // From the top of the ellipse to a focus is exactly a, so b^2 + c^2 = a^2
+ 연필이 맨 위 (0, b)에 있을 때 양쪽 실은 똑같이 a씩이에요. 그 순간 빗변 a, 높이 b, 밑변 c인 직각삼각형이 보여요. // With the pencil at the top (0, b) the string splits into a and a. There is a right triangle: hypotenuse a, height b, base c.
= 어느 쪽으로 길까 // Which way is it long?
% 비교 ; a^2 > b^2 (옆으로 길다) ; b^2 > a^2 (위로 길다) / 초점 ; (±c, 0) ; (0, ±c) / c^2 ; a^2 − b^2 ; b^2 − a^2 / 거리의 합 ; 2a ; 2b // compare ; a^2 > b^2, long across ; b^2 > a^2, long upwards / foci ; (±c, 0) ; (0, ±c) / c^2 ; a^2 − b^2 ; b^2 − a^2 / sum ; 2a ; 2b
- 분모가 큰 쪽이 긴 쪽, 초점은 언제나 긴 축 위에! // The larger number below is the long way, and the foci are always on the long axis!
? {x^2|100} + {y^2|36} = 1 의 초점은? // Find the foci of {x^2|100} + {y^2|36} = 1.
> 100 > 36 → x축 위 || 100 > 36 → on the x-axis
> c^2 = 100 - 36 = 64 → c = 8
> (8, 0), (−8, 0)
? 초점이 (3, 0), (−3, 0)이고 거리의 합이 10인 타원은? // Find the ellipse with foci (3, 0), (−3, 0) and sum of distances 10.
> 2a = 10 → a = 5,  c = 3
> b^2 = 25 - 9 = 16
> {x^2|25} + {y^2|16} = 1
? 위 타원 위의 점 P에서 한 초점까지 거리가 4일 때 다른 초점까지는? // On that ellipse P is 4 from one focus. How far is it from the other?
> PF + PF′ = 10
> 10 - 4 = 6
? 타원 {x^2|25} + {y^2|16} = 1 에서 한 초점 F′을 지나는 직선이 타원과 A, B에서 만날 때 삼각형 ABF의 둘레는? // A line through the focus F′ of {x^2|25} + {y^2|16} = 1 meets the ellipse at A and B. Find the perimeter of triangle ABF.
> 둘레 = AF + BF + AB = AF + BF + AF′ + BF′ || perimeter = AF + BF + AB = AF + BF + AF′ + BF′ :: F′이 AB 위에 있다 // F′ is on AB
> = (AF + AF′) + (BF + BF′) = 10 + 10
> 20
! c^2 = a^2 + b^2 :: 타원은 빼기. 초점이 안쪽에 있다 // c^2 = a^2 + b^2 :: Subtract: the foci are inside
! 초점은 늘 x축 위 :: 분모가 큰 쪽의 축 위 // Foci are always on the x-axis :: On the axis with the larger number below
! {x^2|25} 이니 a = 25 :: a^2 = 25, a = 5 // {x^2|25}, so a = 25 :: a^2 = 25, a = 5
& {x^2|25} + {y^2|9} = 1 의 초점은? :: (±4, 0) // Foci of {x^2|25} + {y^2|9} = 1? :: (±4, 0)
& {x^2|9} + {y^2|25} = 1 의 초점은? :: (0, ±4) // Foci of {x^2|9} + {y^2|25} = 1? :: (0, ±4)
& {x^2|16} + {y^2|7} = 1 의 거리의 합은? :: 8 // Sum of distances for {x^2|16} + {y^2|7} = 1? :: 8
* 타원은 거리의 합이 일정, c^2은 큰 것 빼기 작은 것. // Ellipse: constant sum; c^2 is the larger minus the smaller.
# 쌍곡선
~ 번개가 쳤어요! 나는 3초 뒤, 친구는 5초 뒤 천둥을 들었어요. 번개가 있던 곳은 "두 사람까지의 거리의 차가 일정한" 곡선 위! 그것이 쌍곡선이에요. // Lightning! I hear thunder after 3 s, my friend after 5 s. The strike lies on a curve where the difference of distances to us is fixed: a hyperbola.
= 거리의 차가 늘 같다 // The difference never changes
$ ∣PF − PF′∣ = 2a
@ gr; -9,9,-8,8; B3,4; P1.3333,0; P-1.3333,0; p5,0,F; p-5,0 :: {x^2|9} − {y^2|16} = 1 과 점근선 y = ±{4|3}x // {x^2|9} − {y^2|16} = 1 with its asymptotes y = ±{4|3}x
$ {x^2|a^2} − {y^2|b^2} = 1,  c^2 = a^2 + b^2
= 점근선이 길잡이 // Asymptotes are the guide
$ y = ±{b|a}x
- 가로 2a, 세로 2b인 직사각형을 원점을 가운데로 그려요. // Draw a rectangle 2a wide and 2b tall, centred at the origin.
- 대각선을 길게 늘이면 점근선! // Extend its diagonals: those are the asymptotes!
- 꼭짓점 (±a, 0)에서 시작해 점근선에 바짝 붙어 가요. // Start at the vertices (±a, 0) and hug the asymptotes.
+ 직사각형의 대각선의 절반이 바로 c예요. 그래서 c^2 = a^2 + b^2. // Half the diagonal of that rectangle is c, so c^2 = a^2 + b^2.
= 타원과 나란히 // Side by side with the ellipse
% 곡선 ; 타원 ; 쌍곡선 / 식 ; 더하기 ; 빼기 / 일정한 것 ; 거리의 합 2a ; 거리의 차 2a / c^2 ; a^2 − b^2 ; a^2 + b^2 / 초점의 자리 ; 안쪽 (c < a) ; 꼭짓점보다 바깥 (c > a) // curve ; ellipse ; hyperbola / equation ; plus ; minus / constant ; sum 2a ; difference 2a / c^2 ; a^2 − b^2 ; a^2 + b^2 / foci ; inside, c < a ; beyond the vertices, c > a
+ {y^2|b^2} − {x^2|a^2} = 1 처럼 y^2이 양수면 위아래로 열리고 초점도 y축 위에 있어요. // If y^2 is the positive one, as in {y^2|b^2} − {x^2|a^2} = 1, it opens up and down with foci on the y-axis.
? {x^2|9} − {y^2|16} = 1 의 초점은? // Find the foci of {x^2|9} − {y^2|16} = 1.
> c^2 = 9 + 16 = 25 → c = 5
> (5, 0), (−5, 0)
? 위 쌍곡선의 점근선은? // Find its asymptotes.
> a = 3, b = 4
> y = ±{b|a}x = ±{4|3}x
> y = ±{4|3}x
? 초점이 (√(5), 0), (−√(5), 0)이고 거리의 차가 4인 쌍곡선은? // Find the hyperbola with foci (√(5), 0), (−√(5), 0) and difference 4.
> 2a = 4 → a = 2,  c^2 = 5
> b^2 = 5 - 4 = 1
> {x^2|4} - y^2 = 1
? 점근선이 y = ±2x 이고 한 초점이 (5, 0)인 쌍곡선의 a^2, b^2은? // A hyperbola has asymptotes y = ±2x and a focus (5, 0). Find a^2 and b^2.
> {b|a} = 2 → b = 2a → b^2 = 4a^2
> a^2 + 4a^2 = 25 → a^2 = 5
> a^2 = 5,  b^2 = 20
! c^2 = a^2 − b^2 :: 쌍곡선은 더하기 // c^2 = a^2 − b^2 :: Add for a hyperbola
! 점근선은 y = ±{a|b}x :: {b|a}. 세로 ÷ 가로 // Asymptotes y = ±{a|b}x :: {b|a}: up ÷ across
! 점근선을 만나는 점도 있다 :: 한없이 가까워지지만 만나지 않는다 // It meets its asymptotes somewhere :: Ever closer, never touching
& {x^2|16} − {y^2|9} = 1 의 초점은? :: (±5, 0) // Foci of {x^2|16} − {y^2|9} = 1? :: (±5, 0)
& x^2 − y^2 = 1 의 점근선은? :: y = ±x // Asymptotes of x^2 − y^2 = 1? :: y = ±x
& {x^2|9} − {y^2|16} = 1 의 거리의 차는? :: 6 // Difference of distances for {x^2|9} − {y^2|16} = 1? :: 6
* 쌍곡선은 거리의 차가 일정, c^2 = a^2 + b^2, 점근선은 직사각형의 대각선. // Hyperbola: constant difference, c^2 = a^2 + b^2, asymptotes along the rectangle’s diagonals.
# 접선
~ 위성 접시에 부딪힌 전파는 접시의 한 점에서 어디로 튈까요? 그 점에 살짝 닿는 접선이 거울 역할을 해요. 그래서 접선을 알면 빛의 길을 알 수 있어요. // Where does a signal bounce when it hits a dish? The tangent at that point acts as the mirror. Know the tangent and you know the path of light.
= 하나씩만 바꾸기 // Swap just one of each
$ {x₁x|a^2} + {y₁y|b^2} = 1
@ gr; -4,5,-3.2,3.2; O0,0,2.828,1.414; P-0.5,2; p2,1,(2, 1) :: {x^2|8} + {y^2|2} = 1 위의 점 (2, 1)에서의 접선 // The tangent to {x^2|8} + {y^2|2} = 1 at (2, 1)
- x^2 = x × x 에서 하나를 접점의 x₁로 → x₁x // In x^2 = x × x, turn one x into x₁: x₁x
- y^2 도 y₁y 로 // Likewise y^2 becomes y₁y
- 제곱이 아닌 2x 는 x + x₁ 로 (x 둘 중 하나만 바꾼 셈) // A plain 2x becomes x + x₁, one of the two xs swapped
% 곡선 ; 점 (x₁, y₁)에서의 접선 / y^2 = 4px ; y₁y = 2p(x + x₁) / {x^2|a^2} + {y^2|b^2} = 1 ; {x₁x|a^2} + {y₁y|b^2} = 1 / {x^2|a^2} − {y^2|b^2} = 1 ; {x₁x|a^2} − {y₁y|b^2} = 1 // curve ; tangent at (x₁, y₁) / y^2 = 4px ; y₁y = 2p(x + x₁) / {x^2|a^2} + {y^2|b^2} = 1 ; {x₁x|a^2} + {y₁y|b^2} = 1 / {x^2|a^2} − {y^2|b^2} = 1 ; {x₁x|a^2} − {y₁y|b^2} = 1
= 기울기만 알 때 // When only the slope is known
$ 포물선 y^2 = 4px : y = mx + {p|m} // parabola y^2 = 4px : y = mx + {p|m}
$ 타원 : y = mx ± √(a^2 m^2 + b^2) // ellipse : y = mx ± √(a^2 m^2 + b^2)
+ 잊어버려도 괜찮아요. y = mx + n 을 곡선에 넣고 판별식 D = 0 으로 n을 구하면 되니까요. // Forgotten it? Put y = mx + n into the curve and use D = 0 to find n.
? {x^2|8} + {y^2|2} = 1 위의 점 (2, 1)에서의 접선은? // Find the tangent to {x^2|8} + {y^2|2} = 1 at (2, 1).
> {2x|8} + {1 × y|2} = 1
> {x|4} + {y|2} = 1 → x + 2y = 4
> x + 2y = 4
^ (2, 1)을 넣으면 2 + 2 = 4 // At (2, 1): 2 + 2 = 4
? y^2 = 4x 위의 점 (1, 2)에서의 접선은? // Find the tangent to y^2 = 4x at (1, 2).
@ gr; -2,6,-4.5,4.5; T1; P1,1; p1,2
> 4p = 4 → p = 1
> 2y = 2(x + 1)
> y = x + 1
? x^2 − y^2 = 3 위의 점 (2, 1)에서의 접선은? // Find the tangent to x^2 − y^2 = 3 at (2, 1).
> x^2 → 2x, y^2 → 1 × y
> 2x - y = 3
? 기울기가 1이고 {x^2|3} + y^2 = 1 에 접하는 직선은? // Find the tangents of slope 1 to {x^2|3} + y^2 = 1.
> a^2 = 3, b^2 = 1, m = 1
> √(3 × 1 + 1) = 2
> y = x + 2,  y = x - 2 :: 같은 기울기의 접선은 두 개 // Two tangents share the slope
! 접점이 아닌 점을 그대로 넣는다 :: 곡선 위의 점인지 먼저 확인 // Using a point not on the curve :: Check first that it lies on the curve
! y^2 = 4x 에서 y₁y = 4(x + x₁) :: 2p(x + x₁). 4의 절반 // For y^2 = 4x: y₁y = 4(x + x₁) :: It is 2p(x + x₁), half of 4
! 타원의 접선은 하나뿐 :: 기울기가 정해지면 양쪽에 두 개 // An ellipse has one tangent of a slope :: Two, one on each side
& x^2 + y^2 = 5 위의 (1, 2)에서의 접선은? :: x + 2y = 5 // Tangent to x^2 + y^2 = 5 at (1, 2)? :: x + 2y = 5
& y^2 = 8x 위의 (2, 4)에서의 접선은? :: y = x + 2 // Tangent to y^2 = 8x at (2, 4)? :: y = x + 2
& y^2 = 4x 의 기울기 1인 접선은? :: y = x + 1 // Tangent of slope 1 to y^2 = 4x? :: y = x + 1
* 접점을 알면 제곱 둘 중 하나를 접점의 좌표로 바꾼다. // Know the point? Swap one of each squared pair for its coordinate.
# 평행이동
~ 스티커를 떼어 다른 곳에 붙여도 모양은 그대로죠? 곡선도 그래요. 옮겨 붙이면 중심, 초점, 점근선이 모두 같은 만큼 따라가요. // Peel off a sticker and put it elsewhere: same shape. Curves too: move one, and its centre, foci and asymptotes all travel along.
= 식에서 빼면 그만큼 간다 // Subtract to move
$ x → x − m,  y → y − n
@ gr; -5.5,7.5,-6.2,4.2; O0,0,5,3; O1,-2,5,3; p0,0; p1,-2; p5,-2; p-3,-2; p-3.99,-1.808; p4.99,-0.192 :: 파랑을 오른쪽 1, 아래로 2 옮긴 빨강. 초점 (±4, 0)도 (5, −2), (−3, −2)로 // Red is blue moved right 1, down 2; the foci (±4, 0) go to (5, −2), (−3, −2)
- 원래 식(중심이 원점)의 초점을 먼저 구해요. // Find the focus of the original, centred at the origin.
- 모든 점에 (m, n)을 더해요. // Add (m, n) to every point.
= 펼친 식을 알아보기 // Recognizing an expanded equation
- x끼리, y끼리 모아요. // Gather the xs and the ys.
- 각각 완전제곱식으로 만들어요. 앞의 계수는 먼저 묶기! // Complete each square; take out the leading number first!
- 오른쪽을 1로 만들면 중심과 a, b가 보여요. // Make the right side 1 to read off the centre, a and b.
% 제곱의 계수 ; 어떤 곡선 / x^2, y^2 중 하나만 있다 ; 포물선 / 둘의 계수가 같다 ; 원 / 부호는 같고 크기가 다르다 ; 타원 / 부호가 다르다 ; 쌍곡선 // coefficients of the squares ; curve / only one of x^2, y^2 ; parabola / equal ; circle / same sign, different size ; ellipse / opposite signs ; hyperbola
? {(x − 1)^2|25} + {(y + 2)^2|9} = 1 의 중심과 초점은? // Find the centre and foci of {(x − 1)^2|25} + {(y + 2)^2|9} = 1.
> 중심 (1, −2) || centre (1, −2)
> c^2 = 25 - 9 = 16 → 원래 초점 (±4, 0) || c^2 = 25 - 9 = 16 → original foci (±4, 0)
> (5, −2), (−3, −2)
? (y − 3)^2 = 4(x + 1) 의 초점은? // Find the focus of (y − 3)^2 = 4(x + 1).
> y^2 = 4x 의 초점 (1, 0) || the focus of y^2 = 4x is (1, 0)
> 왼쪽 1, 위로 3 옮긴다 || move left 1, up 3
> (0, 3)
? x^2 + 4y^2 − 2x + 16y + 13 = 0 은 어떤 곡선? // What curve is x^2 + 4y^2 − 2x + 16y + 13 = 0?
> (x − 1)^2 − 1 + 4(y + 2)^2 − 16 + 13 = 0
> (x − 1)^2 + 4(y + 2)^2 = 4
> {(x − 1)^2|4} + (y + 2)^2 = 1 :: 4로 나눈다 // Divide by 4
> 중심 (1, −2)인 타원 || an ellipse centred at (1, −2)
? y^2 − 4y − 8x + 20 = 0 의 초점과 준선은? // Find the focus and directrix of y^2 − 4y − 8x + 20 = 0.
> (y − 2)^2 = 8x − 16 = 8(x − 2) :: y^2 − 4y = (y − 2)^2 − 4
> y^2 = 8x : 초점 (2, 0), 준선 x = −2 || y^2 = 8x : focus (2, 0), directrix x = −2
> 오른쪽 2, 위로 2 옮긴다 || move right 2, up 2
> 초점 (4, 2), 준선 x = 0 || focus (4, 2), directrix x = 0
! (y + 2)^2 이니 위로 2 :: y − (−2) 이므로 아래로 2 // (y + 2)^2 means up 2 :: It is y − (−2), so down 2
! 초점을 구할 때 중심을 더하지 않는다 :: 원래 초점에 이동을 더한다 // Leaving the shift out of the focus :: Add it to the original focus
! 4y^2 + 16y = 4(y + 4)^2 − 16 :: 4(y^2 + 4y) = 4(y + 2)^2 − 16 // 4y^2 + 16y = 4(y + 4)^2 − 16 :: 4(y^2 + 4y) = 4(y + 2)^2 − 16
& (x − 2)^2 = 4y 의 초점은? :: (2, 1) // Focus of (x − 2)^2 = 4y? :: (2, 1)
& x^2 − y^2 − 2x = 0 은 어떤 곡선? :: 쌍곡선 // What is x^2 − y^2 − 2x = 0? :: A hyperbola
& 중심 (3, 1)로 옮긴 타원의 x는 무엇으로 바뀌나? :: x − 3 // For an ellipse moved to centre (3, 1), x becomes? :: x − 3
* 원래 자리에서 구한 뒤, 모두 함께 옮긴다. // Work at the origin, then move everything together.`;

  W.h3u8 = `
# 평면의 결정
~ 네 다리 의자는 가끔 덜컹거려도 세 다리 의자는 절대 흔들리지 않아요. 세 점은 언제나 평면 하나에 딱 앉거든요! // Four-legged stools wobble, three-legged ones never do. Three points always sit on exactly one plane!
= 평면을 하나로 정하는 네 가지 // Four ways to fix a plane
% 주어진 것 ; 왜 하나일까 / 한 직선 위에 있지 않은 세 점 ; 세 다리 의자 / 직선과 그 밖의 한 점 ; 직선에서 두 점을 고르면 세 점 / 만나는 두 직선 ; 만나는 점과 양쪽에서 한 점씩 / 평행한 두 직선 ; 나란한 두 줄에 책받침을 얹기 // given ; why just one / three points not in a line ; a three-legged stool / a line and a point off it ; two points of the line make three / two crossing lines ; the crossing and a point on each / two parallel lines ; lay a board on two rails
+ 두 점만으로는 부족해요. 문을 떠올려 보세요. 경첩 두 개를 지나는 평면은 문이 열릴 때마다 달라지죠! // Two points are not enough. Think of a door: the plane through its two hinges changes as it swings!
= 공간의 두 직선 // Two lines in space
@ so; box :: 상자의 모서리에서 세 가지 관계를 모두 찾아보자 // Find all three relations among the edges of a box
% 관계 ; 만나나 ; 한 평면 위에 있나 / 만난다 ; 한 점에서 ; 있다 / 평행 ; 만나지 않는다 ; 있다 / 꼬인 위치 ; 만나지 않는다 ; 없다 // relation ; meet? ; in one plane? / crossing ; at one point ; yes / parallel ; no ; yes / skew ; no ; no
- 꼬인 위치는 입체교차로! 위의 길과 아래 길은 만나지도 나란하지도 않아요. // Skew lines are like a flyover: the upper and lower roads neither meet nor run parallel.
= 직선과 평면, 평면과 평면 // Lines and planes
- 직선과 평면: 포함된다, 한 점에서 만난다, 평행하다 // Line and plane: inside it, meeting at one point, or parallel.
- 두 평면: 한 직선(교선)에서 만나거나 평행하다 // Two planes: they meet in a line or are parallel.
? 한 평면 위에 있지 않은 4개의 점으로 정해지는 평면의 개수는? // Four points are not all in one plane. How many planes do they fix?
@ so; tet :: 뾰족한 입체를 떠올려 보자 // Picture a pointed solid
> 세 점마다 평면 하나 || every three points fix one plane
> 4C3 = 4 :: 어느 세 점도 한 직선 위에 있지 않다 // No three are in a line, or all four would share a plane
> 4
? 꼬인 위치의 두 직선은 평면을 정할까요? // Do two skew lines fix a plane?
> 만나지도 평행하지도 않다 || they neither meet nor run parallel
> 둘을 함께 담는 평면이 없다 || no plane holds both
> 정하지 못한다 || no
? 정육면체에서 한 모서리와 꼬인 위치인 모서리는 몇 개? // In a cube, how many edges are skew to a given edge?
@ so; cube
> 나머지 모서리 12 - 1 = 11 || other edges 12 - 1 = 11
> 만나는 것 4 (양 끝에서 2개씩), 평행한 것 3 || crossing 4 (2 at each end), parallel 3
> 11 - 4 - 3 = 4
? 공간의 서로 다른 5개의 점 중 4개만 한 평면 위에 있을 때 (어느 세 점도 한 직선 위에 없음) 정해지는 평면은 몇 개? // Of 5 points in space just 4 share a plane, and no three are in a line. How many planes are fixed?
> 세 점 고르기: 5C3 = 10 || choose three: 5C3 = 10
> 같은 평면 위의 4점에서 고른 4C3 = 4 는 모두 같은 평면 || the 4C3 = 4 choices from the flat four are all the same plane
> 10 - 4 + 1 = 7
! 세 점이면 언제나 평면 하나 :: 한 직선 위의 세 점은 안 된다 // Any three points fix a plane :: Not if they are in a line
! 만나지 않으면 평행 :: 공간에서는 꼬인 위치도 있다 // Not meeting means parallel :: In space they may be skew
! 한 직선에 수직인 두 직선은 평행 :: 공간에서는 만나거나 꼬일 수도 있다 // Two lines perpendicular to a third are parallel :: In space they may cross or be skew
& 두 점을 지나는 평면은 몇 개? :: 끝없이 많다 // Planes through two points? :: Endlessly many
& 삼각기둥의 모서리는 몇 개? :: 9 // Edges of a triangular prism? :: 9
& 두 평면이 만나면 생기는 것은? :: 직선 (교선) // Two planes meet in a? :: Line
* 한 직선 위에 있지 않은 세 점이 평면 하나를 정한다. // Three points not in a line fix one plane.
# 직선과 평면의 수직
~ 깃대가 똑바로 섰는지 어떻게 알까요? 앞에서 한 번, 옆에서 한 번! 두 방향에서 똑바르면 모든 방향에서 똑바른 거예요. // How do you know a flagpole is upright? Look once from the front, once from the side! Upright from two directions means upright from all.
= 두 직선이면 충분하다 // Two lines are enough
$ l ⊥ a, l ⊥ b (a, b는 평면 α 위에서 만난다) → l ⊥ α // l ⊥ a, l ⊥ b (a and b cross in the plane α) → l ⊥ α
- 평면 위에서 만나는 두 직선을 찾아요. // Find two crossing lines in the plane.
- 둘 다와 수직인지 확인해요. // Check that the line is at right angles to both.
- 그러면 평면 위의 모든 직선과 수직이에요! // Then it is at right angles to every line in the plane!
+ 하나로는 부족해요. 깃대가 옆으로 기울어도 앞에서 보면 똑바로 보일 수 있으니까요. // One is not enough: a pole leaning sideways towards you can still look upright.
= 왜 "만나는" 두 직선일까 // Why must they cross?
+ 평행한 두 직선은 같은 방향이라 한 방향을 두 번 잰 것과 같아요. 방향이 다른 두 직선이어야 평면을 다 채워요. // Parallel lines point the same way, so you test one direction twice. Only two different directions span the plane.
= 거꾸로 쓰기 // Using it backwards
@ so; box; 4; 3; 12 :: 옆 모서리는 밑면에 수직 → 밑면의 대각선과도 수직 // The upright edge is perpendicular to the base, so also to its diagonal
$ l ⊥ α → l 은 α 위의 모든 직선과 수직 // l ⊥ α → l is perpendicular to every line in α
- 그래서 직각삼각형이 생기고 피타고라스 정리를 쓸 수 있어요. // So right triangles appear and Pythagoras works.
? 한 직선이 평면 위의 평행한 두 직선과 수직이면 평면과 수직일까요? // A line is perpendicular to two parallel lines in a plane. Must it be perpendicular to the plane?
> 평행한 두 직선은 방향이 하나 || parallel lines have only one direction
> 옆으로 기울어 있을 수 있다 || the line may still lean sideways
> 꼭 그렇지는 않다 || not necessarily
? 정육면체 ABCD-EFGH에서 AE는 AC와 수직일까요? // In the cube ABCD-EFGH, is AE perpendicular to AC?
> AE ⊥ AB, AE ⊥ AD :: 정사각형의 두 변 // Sides of squares
> AE ⊥ (면 ABCD) || AE ⊥ face ABCD
> AC는 그 면 위에 있다 → 수직 || AC lies in that face → yes
? 한 모서리 2인 정육면체에서 AE = 2, AC = 2√(2) 일 때 CE는? // In a cube of edge 2, AE = 2 and AC = 2√(2). Find CE.
@ rt; 2√(2); 2; CE
> AE ⊥ AC → 삼각형 EAC는 직각삼각형 || AE ⊥ AC → triangle EAC is right-angled
> CE^2 = 2^2 + (2√(2))^2 = 4 + 8 = 12
> 2√(3)
? 바닥에 수직인 기둥 PO = 8 이고 바닥의 점 A, B에서 OA = 6, OB = 15 입니다. PA + PB는? // A post PO = 8 stands at right angles to the floor; points A and B on the floor have OA = 6, OB = 15. Find PA + PB.
> PO ⊥ OA, PO ⊥ OB :: 바닥의 모든 직선과 수직 // Perpendicular to every line on the floor
> PA = √(64 + 36) = 10
> PB = √(64 + 225) = 17
> 27
! 평면 위의 한 직선과 수직이면 평면과 수직 :: 만나는 두 직선이 필요하다 // Perpendicular to one line in the plane is enough :: You need two crossing lines
! 그림에서 비스듬해 보이면 수직이 아니다 :: 입체 그림은 각이 달라 보인다 // It looks slanted, so it is not a right angle :: Drawings of solids distort angles
! 만나야만 수직 :: 꼬인 위치여도 90°일 수 있다 // Lines must meet to be perpendicular :: Skew lines can be at 90° too
& 확인할 직선은 최소 몇 개? :: 2개 (만나는) // How many lines must you check? :: 2 that cross
& 벽 모서리의 세로선은 바닥의 모든 직선과? :: 수직 // The upright corner of a room and any line on the floor are? :: Perpendicular
& 한 모서리 1인 정육면체의 대각선은? :: √(3) // Diagonal of a unit cube? :: √(3)
* 만나는 두 직선과 수직이면 평면 전체와 수직. // Perpendicular to two crossing lines is perpendicular to the whole plane.
# 삼수선의 정리
~ 하늘에 뜬 드론에서 곧은 길까지 가장 가까운 곳은? 드론 바로 아래 땅을 찾고, 거기서 길까지 가장 짧게 걸으면 그 자리가 바로 정답이에요! // A drone hovers near a straight road. Which point of the road is nearest to it? Find the ground right below, walk the shortest way to the road, and you are there!
= 수직이 세 번 // Three right angles
$ PO ⊥ α,  OH ⊥ l → PH ⊥ l
@ rt; OH; PO; PH :: 삼각형 POH는 O에서 직각 // Triangle POH has its right angle at O
- PO: 공중의 P에서 바닥으로 똑바로 내려온다. // PO: straight down from P to the floor.
- OH: 바닥에서 O로부터 직선 l까지 수직으로 간다. // OH: along the floor from O, at right angles to the line l.
- PH: 비스듬한 선분도 l과 수직이 된다! // PH: the slanted segment is also at right angles to l!
= 왜 그럴까 // Why it works
+ l은 OH와 수직이고, PO가 바닥과 수직이니 l은 PO와도 수직이에요. 만나는 두 직선 OH, PO와 모두 수직이면 평면 POH 전체와 수직! PH는 그 평면 안에 있어요. // l is perpendicular to OH, and also to PO, since PO is perpendicular to the floor. So l is perpendicular to the whole plane POH, and PH lies in it.
= 직각삼각형이 두 개 // Two right triangles
% 삼각형 ; 직각 ; 쓰는 식 / POH ; O ; PH^2 = PO^2 + OH^2 / PHA (A는 l 위의 점) ; H ; PA^2 = PH^2 + HA^2 // triangle ; right angle at ; use / POH ; O ; PH^2 = PO^2 + OH^2 / PHA, with A on l ; H ; PA^2 = PH^2 + HA^2
+ 거꾸로도 성립해요. PO ⊥ α, PH ⊥ l 이면 OH ⊥ l 이에요. // The reverse holds too: PO ⊥ α and PH ⊥ l give OH ⊥ l.
? PO = 5, OH = 12 일 때 PH는? // PO = 5, OH = 12. Find PH.
@ rt; 12; 5; ?
> PH^2 = 5^2 + 12^2 = 169
> 13
? PH = 10, OH = 6 일 때 P에서 평면까지의 거리는? // PH = 10, OH = 6. How far is P from the plane?
@ rt; 6; ?; 10
> PO^2 = 100 - 36 = 64
> 8
? PO = 4, OH = 3 이고 l 위의 점 A가 AH = 12 일 때 PA는? // PO = 4, OH = 3, and A on l has AH = 12. Find PA.
> PH = √(16 + 9) = 5 :: 삼각형 POH // Triangle POH
> PH ⊥ l → PA^2 = 5^2 + 12^2 = 169 :: 삼각형 PHA // Triangle PHA
> 13
? 밑면이 가로 4, 세로 3이고 높이가 3.2 인 직육면체에서 윗면의 꼭짓점 P(O의 바로 위)에서 O를 지나지 않는 밑면의 대각선까지의 거리는? // A box has base 4 by 3 and height 3.2. P is right above the base corner O. How far is P from the base diagonal that misses O?
> 대각선의 길이 √(16 + 9) = 5 || the diagonal is √(16 + 9) = 5
> OH = {4 × 3|5} = 2.4 :: 삼각형의 넓이를 두 가지로 // Two ways to write the triangle’s area
> PH^2 = 3.2^2 + 2.4^2 = 10.24 + 5.76 = 16
> 4
! 직각이 H에 있다 (삼각형 POH) :: PO가 바닥과 수직이니 직각은 O // In triangle POH the right angle is at H :: It is at O
! PH = PO + OH :: 피타고라스로 구한다 // PH = PO + OH :: Use Pythagoras
! OH가 l과 수직인지 확인하지 않는다 :: 셋 중 둘을 확인해야 나머지가 나온다 // Not checking OH ⊥ l :: Two of the three must be known
& PO = 3, OH = 4면 PH는? :: 5 // PO = 3, OH = 4: PH? :: 5
& P에서 직선 l까지의 거리는 PO? PH? :: PH // Is the distance from P to l equal to PO or PH? :: PH
& PO = OH = 1이면 PH는? :: √(2) // PO = OH = 1: PH? :: √(2)
* 바닥으로 수직, 직선으로 수직, 그러면 비스듬한 선도 수직. // Straight down, straight across, and the slanted line is perpendicular too.
# 이면각과 정사영
~ 노트북을 펼쳐 보세요. 화면과 자판 사이의 벌어진 각이 이면각! 해가 머리 위에 있을 때 기울어진 판의 그림자는 진짜보다 작아요. // Open a laptop: the angle between screen and keyboard is a dihedral angle! And with the Sun overhead, a tilted board casts a shadow smaller than itself.
= 두 평면이 이루는 각 // The angle between two planes
@ an; 60; 60° :: 펼친 책을 책등 쪽에서 본 모습. 책등에 수직인 두 선분 사이의 각 // An open book seen from the spine end: the angle between two lines at right angles to the spine
- 교선(책등)을 찾아요. // Find the line where the planes meet, the spine.
- 교선 위의 한 점에서 양쪽 면에 교선과 수직인 선을 하나씩 그어요. // From one point of it draw a perpendicular in each plane.
- 그 두 선 사이의 각이 이면각! // The angle between those two lines is the dihedral angle!
= 그림자는 cos θ 배 // Shadows shrink by cos θ
$ l′ = l cos θ,  S′ = S cos θ
@ rt; 10 cos 30°; ; 10; 30° :: 길이 10인 막대의 그림자는 밑변 // The shadow of a stick of length 10 is the base
+ 넓이도 cos θ 배인 까닭: 교선과 나란한 길이는 그대로, 기울어진 방향만 cos θ 배로 줄거든요. // Areas also shrink by cos θ: lengths along the fold stay, only the tilted direction shrinks.
% θ ; cos θ ; 넓이 20의 그림자 / 0° ; 1 ; 20 / 45° ; {√(2)|2} ; 10√(2) / 60° ; {1|2} ; 10 / 90° ; 0 ; 0 (선분으로 보인다) // θ ; cos θ ; shadow of area 20 / 0° ; 1 ; 20 / 45° ; {√(2)|2} ; 10√(2) / 60° ; {1|2} ; 10 / 90° ; 0 ; 0, a mere line
= 거꾸로 각 구하기 // Backwards: find the angle
+ 넓이와 그림자를 알면 cos θ = {S′|S}. 이면각을 직접 찾기 어려울 때 아주 좋아요. // Know the area and its shadow and cos θ = {S′|S}, handy when the angle is hard to see.
? 넓이 20인 도형이 바닥과 60°를 이룰 때 바로 위에서 비춘 그림자의 넓이는? // A shape of area 20 is tilted at 60° to the floor. Find its shadow’s area under light from straight above.
> S′ = 20 × cos 60°
> 20 × {1|2} = 10
? 길이 10인 선분이 평면과 30°를 이룰 때 정사영의 길이는? // A segment of length 10 makes 30° with a plane. How long is its projection?
@ rt; ?; ; 10; 30°
> 10 × cos 30°
> 10 × {√(3)|2} = 5√(3)
? 정사면체의 옆면과 밑면이 이루는 각의 cos은? // Find the cosine of the angle between a side face and the base of a regular tetrahedron.
> 옆면 3개의 그림자가 밑면을 똑같이 셋으로 나눈다 || the shadows of the 3 side faces split the base equally
> 그림자 한 개 = {1|3}S, 옆면 = S || one shadow = {1|3}S, a face = S
> cos θ = {1|3}
? 밑면의 반지름 3인 원기둥을 밑면과 60°를 이루는 평면으로 비스듬히 자른 단면의 넓이는? (옆면만 자른다) // A cylinder of base radius 3 is cut through its side by a plane at 60° to the base. Find the area of the cut.
> 단면의 그림자 = 밑면의 원, 넓이 9π || the shadow of the cut is the base circle, area 9π
> S × cos 60° = 9π
> S = 9π ÷ {1|2} = 18π
! 그림자의 넓이 = S × cos^2 θ :: 한 방향만 줄어드니 cos θ 한 번 // Shadow area = S × cos^2 θ :: Only one direction shrinks: cos θ once
! 교선과 수직이 아닌 선으로 각을 잰다 :: 꼭 수직인 두 선분 // Measuring with lines not perpendicular to the fold :: They must be perpendicular
! 원래 넓이 = 그림자 × cos θ :: 그림자 ÷ cos θ // Original = shadow × cos θ :: Shadow ÷ cos θ
& 넓이 8, 각 60°의 그림자는? :: 4 // Area 8 at 60°: shadow? :: 4
& 그림자가 원래의 {√(2)|2} 배면 각은? :: 45° // Shadow is {√(2)|2} of the original: angle? :: 45°
& 평면에 수직인 막대의 정사영은? :: 점 // Projection of a stick perpendicular to the plane? :: A point
* 이면각은 교선에 수직인 두 선분의 각, 그림자는 cos θ 배. // Dihedral angle: between two perpendiculars to the fold. Shadows: times cos θ.
# 공간좌표
~ "3번가 5번지에서 만나!" 그런데 거기가 30층 건물이라면? "12층!"까지 말해야 만날 수 있어요. 공간에서는 수가 하나 더 필요해요. // Meet me at 3rd Street, number 5! But if it is a 30-storey tower you must also say “12th floor”. Space needs one more number.
= 가로, 세로, 높이 // Across, along, up
$ P(x, y, z)
@ so; box; x; y; z :: 원점에서 x만큼, y만큼, 그리고 z만큼 올라간다 // From the origin go x, then y, then z up
% 어디로 ; 수선의 발 ; 대칭인 점 / xy평면 ; (x, y, 0) ; (x, y, −z) / yz평면 ; (0, y, z) ; (−x, y, z) / zx평면 ; (x, 0, z) ; (x, −y, z) / x축 ; (x, 0, 0) ; (x, −y, −z) / 원점 ; (0, 0, 0) ; (−x, −y, −z) // to ; foot ; mirror image / xy-plane ; (x, y, 0) ; (x, y, −z) / yz-plane ; (0, y, z) ; (−x, y, z) / zx-plane ; (x, 0, z) ; (x, −y, z) / x-axis ; (x, 0, 0) ; (x, −y, −z) / origin ; (0, 0, 0) ; (−x, −y, −z)
+ 외우는 비결: 이름에 있는 글자는 그대로, 없는 글자만 바뀐다! // The trick: letters in the name stay; the missing ones change!
= 거리는 피타고라스 두 번 // Distance: Pythagoras twice
$ AB = √((x₂ − x₁)^2 + (y₂ − y₁)^2 + (z₂ − z₁)^2)
@ so; box; 2; 3; 6 :: 가로 2, 세로 3, 높이 6인 상자의 대각선은 √(4 + 9 + 36) = 7 // A box 2 by 3 by 6 has diagonal √(4 + 9 + 36) = 7
= 내분점과 중점 // Dividing points and midpoints
$ m : n 내분점 = ({mx₂ + nx₁|m + n}, {my₂ + ny₁|m + n}, {mz₂ + nz₁|m + n}) // the point dividing m : n = ({mx₂ + nx₁|m + n}, {my₂ + ny₁|m + n}, {mz₂ + nz₁|m + n})
- 평면에서 쓰던 공식에 z를 하나 더 붙였을 뿐이에요. // It is the plane formula with z added.
? 두 점 (0, 0, 0), (2, 3, 6) 사이의 거리는? // How far apart are (0, 0, 0) and (2, 3, 6)?
@ so; box; 2; 3; 6
> √(2^2 + 3^2 + 6^2) = √(4 + 9 + 36)
> √(49) = 7
? (1, −2, 5)를 yz평면에 대해 대칭이동하면? // Reflect (1, −2, 5) in the yz-plane.
> yz평면이니 y, z는 그대로 || yz-plane: y and z stay
> x의 부호만 바꾼다 || change only the sign of x
> (−1, −2, 5)
? A(1, 0, 2), B(4, 6, −1)을 1 : 2로 내분하는 점은? // Find the point dividing A(1, 0, 2), B(4, 6, −1) in the ratio 1 : 2.
> x = {1 × 4 + 2 × 1|3} = 2
> y = {1 × 6 + 2 × 0|3} = 2,  z = {1 × (−1) + 2 × 2|3} = 1
> (2, 2, 1)
? xy평면 위의 점 P에 대해 A(1, 2, 3), B(4, 6, 9)일 때 AP + PB의 가장 작은 값은? // P moves on the xy-plane, A(1, 2, 3), B(4, 6, 9). Find the least AP + PB.
> A를 xy평면에 비춘다: A′(1, 2, −3) || mirror A in the xy-plane: A′(1, 2, −3) :: AP = A′P
> A′B = √(3^2 + 4^2 + 12^2) = √(169) :: 곧은 길이 가장 짧다 // The straight way is shortest
> 13
! xy평면에 대칭이면 x, y의 부호를 바꾼다 :: z만 바뀐다 // Reflecting in the xy-plane changes x and y :: Only z changes
! x축에 대칭이면 x가 바뀐다 :: x는 그대로, y와 z가 바뀐다 // Reflecting in the x-axis changes x :: x stays; y and z change
! 1 : 2 내분점은 A에서 먼 쪽 :: A에 더 가깝다 // The 1 : 2 point is nearer B :: It is nearer A
& (3, 4, 5)에서 xy평면까지의 거리는? :: 5 // Distance from (3, 4, 5) to the xy-plane? :: 5
& (3, 4, 5)에서 z축까지의 거리는? :: 5 // Distance from (3, 4, 5) to the z-axis? :: 5
& (0, 0, 0)과 (4, 2, 6)의 중점은? :: (2, 1, 3) // Midpoint of (0, 0, 0) and (4, 2, 6)? :: (2, 1, 3)
* z 하나를 더할 뿐, 거리도 내분점도 평면과 같은 공식. // Just add z: distances and dividing points work as before.
# 구의 방정식
~ 줄 끝에 매단 강아지가 공중을 날 수 있다면? 줄의 길이만큼 떨어진 모든 곳이 공 모양을 이뤄요. 같은 거리의 점들, 그것이 구! // If a dog on a lead could fly, all the places it can reach at full stretch would form a ball’s surface. Points at equal distance: a sphere!
= 원에 z만 더하기 // A circle plus z
$ (x − a)^2 + (y − b)^2 + (z − c)^2 = r^2
@ so; sph; r :: 중심 (a, b, c)에서 거리가 늘 r인 점들 // All points at distance r from (a, b, c)
% 식 ; 중심 ; 반지름 / x^2 + y^2 + z^2 = 9 ; (0, 0, 0) ; 3 / (x − 1)^2 + (y + 2)^2 + z^2 = 5 ; (1, −2, 0) ; √(5) // equation ; centre ; radius / x^2 + y^2 + z^2 = 9 ; (0, 0, 0) ; 3 / (x − 1)^2 + (y + 2)^2 + z^2 = 5 ; (1, −2, 0) ; √(5)
= 펼친 식에서 찾기 // From the expanded form
- x끼리, y끼리, z끼리 모아 완전제곱식으로! // Gather xs, ys and zs and complete the squares!
- 더한 수는 오른쪽에도 더해요. // What you add on the left, add on the right.
- 오른쪽이 r^2 이니 √ 를 씌우면 반지름. // The right side is r^2; take the root.
= 평면으로 자르면 원 // Cut by a plane: a circle
@ ci; ch; 5; 3; 4 :: 옆에서 본 모습: 구의 반지름 5, 중심에서 평면까지 3, 잘린 원의 반지름 4 // Seen from the side: sphere radius 5, plane 3 from the centre, circle radius 4
$ (잘린 원의 반지름)^2 = r^2 − d^2 // (radius of the cut)^2 = r^2 − d^2
+ xy평면과 만나는 원은 z = 0 을 넣으면 바로 나와요. 좌표평면에 접하면 중심에서 그 평면까지의 거리가 반지름이에요. // For the circle on the xy-plane just put z = 0. If the sphere touches a coordinate plane, the distance from the centre to it is the radius.
? 중심 (1, 2, −1), 반지름 3인 구의 방정식은? // Find the sphere with centre (1, 2, −1) and radius 3.
> 중심의 좌표를 뺀다 || subtract the centre’s coordinates
> (x − 1)^2 + (y − 2)^2 + (z + 1)^2 = 9
? x^2 + y^2 + z^2 − 4x + 2z = 4 의 반지름은? // Find the radius of x^2 + y^2 + z^2 − 4x + 2z = 4.
> (x^2 − 4x + 4) + y^2 + (z^2 + 2z + 1) = 4 + 4 + 1
> (x − 2)^2 + y^2 + (z + 1)^2 = 9
> 3
? 중심에서 거리 3인 평면으로 반지름 5인 구를 자른 원의 넓이는? // A sphere of radius 5 is cut by a plane 3 from its centre. Find the area of the circle.
@ ci; ch; 5; 3; ?
> 원의 반지름^2 = 25 - 9 = 16 || (radius of the circle)^2 = 25 - 9 = 16
> 16π
? 점 (6, 0, 8)에서 구 x^2 + y^2 + z^2 = 36 에 그은 접선의 길이는? // Find the length of a tangent from (6, 0, 8) to the sphere x^2 + y^2 + z^2 = 36.
@ ci; tan; ?; 6; 10
> 중심까지의 거리 √(36 + 64) = 10 || distance to the centre √(36 + 64) = 10
> 접점에서 반지름과 접선은 수직 || radius and tangent meet at a right angle
> √(100 − 36) = 8
! 반지름 = 9 :: r^2 = 9 이므로 3 // The radius is 9 :: r^2 = 9, so 3
! (z + 1)^2 이면 중심의 z는 1 :: −1 // (z + 1)^2 gives centre z = 1 :: It is −1
! 잘린 원의 반지름 = r − d :: √(r^2 − d^2) // Radius of the cut = r − d :: √(r^2 − d^2)
& x^2 + y^2 + z^2 = 16의 반지름은? :: 4 // Radius of x^2 + y^2 + z^2 = 16? :: 4
& 중심 (2, 3, 5)인 구가 xy평면에 접하면 반지름은? :: 5 // Centre (2, 3, 5), touching the xy-plane: radius? :: 5
& 중심을 지나는 평면으로 반지름 2인 구를 자르면 원의 넓이는? :: 4π // A sphere of radius 2 cut through its centre: area? :: 4π
* 구는 중심에서 거리가 같은 점들, 자르면 원이고 피타고라스로 푼다. // A sphere is all points at one distance; cuts are circles, solved with Pythagoras.`;

  W.h3u9 = `
# 벡터의 뜻
~ 보물 지도에 "10걸음 가시오"라고만 적혀 있다면? 어느 쪽으로요?! "북쪽으로 10걸음"이라야 보물을 찾죠. 크기와 방향을 함께 가진 것이 벡터예요. // A treasure map says only “walk 10 steps”. Which way?! “10 steps north” finds the treasure. Size with direction: that is a vector.
= 크기와 방향 // Size and direction
@ ve; -1,8,-1,5; 1,1,3,3,a; 4,1,6,3,b :: 시작점이 달라도 크기와 방향이 같으니 a = b // Different starts, same size and direction: a = b
% 크기만 (스칼라) ; 크기와 방향 (벡터) / 온도, 시간, 넓이 ; 힘, 바람, 이동 / 빠르기 시속 60 km ; 속도 동쪽으로 시속 60 km // size only, scalar ; size and direction, vector / temperature, time, area ; force, wind, movement / speed 60 km/h ; velocity 60 km/h east
= 같은 벡터, 반대 벡터 // Equal and opposite vectors
- 같다: 크기도 방향도 같다. 어디에 그렸는지는 상관없다! // Equal: same size, same direction. Where it is drawn does not matter!
- 반대 벡터: 크기는 같고 방향이 거꾸로. BA = −AB // Opposite: same size, reversed. BA = −AB
- 영벡터 0: 크기가 0. AA = 0 // The zero vector 0 has size 0: AA = 0
= 도형 속의 벡터 // Vectors in figures
@ qd; par; AB; BC; ; ; ; DC; A,B,C,D :: 평행사변형에서 마주 보는 변은 같은 벡터: AB = DC, AD = BC // In a parallelogram opposite sides are equal vectors: AB = DC, AD = BC
+ 글자의 순서가 방향이에요. AB = DC 는 맞지만 AB = CD 는 반대 방향이라 틀려요! // The order of the letters is the direction. AB = DC is right, AB = CD points the wrong way!
? 그림의 두 화살표는 같은 벡터일까요? // Are the two arrows the same vector?
@ ve; -1,8,-1,5; 1,1,3,3,a; 4,1,6,3,b
> a: 오른쪽 2, 위 2 || a: right 2, up 2
> b: 오른쪽 2, 위 2 || b: right 2, up 2
> 같다 || yes
? 평행사변형 ABCD에서 AB와 같은 벡터는? // In the parallelogram ABCD, which vector equals AB?
> 마주 보는 변은 평행하고 길이가 같다 || opposite sides are parallel and equal
> A → B 와 같은 방향은 D → C || the same direction as A → B is D → C
> DC
? 한 변이 1인 정사각형 ABCD에서 벡터 AC의 크기는? // In a square ABCD of side 1, find the size of the vector AC.
@ rt; 1; 1; AC
> AC는 대각선 || AC is a diagonal
> √(1^2 + 1^2) = √(2)
? 한 변이 2인 정육각형의 중심을 O라 할 때 벡터 OA와 같은 벡터는 꼭짓점을 이어 만든 변 중 몇 개? (정육각형 ABCDEF) // ABCDEF is a regular hexagon of side 2 with centre O. How many of its sides, with a direction chosen, equal the vector OA?
@ reg; 6; O; ; o; E,F,A,B,C,D
> OA와 평행한 변은 CB와 EF || the sides parallel to OA are CB and EF
> 길이는 모두 2 || all have length 2
> 2개 || 2
! 길이가 같으면 같은 벡터 :: 방향도 같아야 한다 // Equal length means equal vectors :: The direction must match too
! 시작점이 다르면 다른 벡터 :: 크기와 방향만 본다 // Different starts mean different vectors :: Only size and direction count
! AB = BA :: BA = −AB // AB = BA :: BA = −AB
& 온도는 벡터일까? :: 아니다 // Is temperature a vector? :: No
& −(−AB)는? :: AB // −(−AB)? :: AB
& AB의 크기가 3이면 BA의 크기는? :: 3 // AB has size 3: BA? :: 3
* 벡터는 크기와 방향. 어디서 시작하는지는 상관없다. // A vector is size and direction; where it starts does not matter.
# 덧셈, 뺄셈, 실수배
~ 집 → 편의점 → 학교로 가도, 집 → 학교로 바로 가도 도착하는 곳은 같아요. 벡터의 덧셈은 "결국 어디로 갔나"를 묻는 일이에요. // Home → shop → school, or home → school: you end at the same place. Adding vectors asks only where you finally got to.
= 이어 붙이면 덧셈 // Join end to end to add
$ AB + BC = AC
@ ve; -0.6,6.4,-0.5,4.6; 0,0,4,1,a; 4,1,5,4,b; 0,0,5,4,a + b :: 이어 걸은 뒤, 처음에서 끝까지 화살표 하나 // Walk both, then draw one arrow from start to end
- 앞의 끝과 뒤의 시작이 같은 글자면 그 글자가 사라져요. AB + BC → AC // If the end of one is the start of the next, that letter vanishes: AB + BC → AC
- 같은 점에서 출발하면 평행사변형의 대각선이 합이에요. // From a common start, the sum is the diagonal of the parallelogram.
= 뺄셈은 도착 빼기 출발 // Subtraction: end minus start
$ AB = OB − OA
@ ve; -0.6,6,-0.5,4.6; 1,3.6,a; 5,1.5,b; 1,3.6,5,1.5,b − a :: a의 끝에서 b의 끝으로 가는 화살표가 b − a // The arrow from the tip of a to the tip of b is b − a
+ A에서 O로 돌아갔다가(−OA) B로 가는(OB) 길이라고 생각하면 외울 필요가 없어요. // Go back from A to O, −OA, then on to B, OB. No need to memorize.
= 실수배 // Multiples
% k ; ka / 2 ; 같은 방향으로 2배 / {1|2} ; 같은 방향으로 절반 / −1 ; 크기는 같고 반대 방향 / 0 ; 영벡터 // k ; ka / 2 ; same way, twice as long / {1|2} ; same way, half as long / −1 ; same length, opposite way / 0 ; the zero vector
- 계산은 문자식과 똑같아요: 2(a + b) − a = a + 2b // Work as with letters: 2(a + b) − a = a + 2b
? AB + BC + CD 는? // Find AB + BC + CD.
> AB + BC = AC
> AC + CD = AD
> AD
? AB − AC 는? // Find AB − AC.
> -AC = CA :: 빼기는 반대로 가기 // Minus means going the other way
> CA + AB = CB :: 순서를 바꾸어 이어 붙인다 // Reorder and join
> CB
? M이 AB의 중점일 때 OM을 OA, OB로 나타내면? // M is the midpoint of AB. Write OM with OA and OB.
> OM = OA + {1|2}AB
> = OA + {1|2}(OB − OA)
> {1|2}OA + {1|2}OB
? 삼각형 ABC의 무게중심을 G라 할 때 GA + GB + GC 는? // G is the centroid of triangle ABC. Find GA + GB + GC.
> M이 BC의 중점이면 GB + GC = 2GM || with M the midpoint of BC, GB + GC = 2GM
> AG : GM = 2 : 1 → GA = −2GM :: 무게중심의 성질. 방향이 반대 // The centroid’s ratio, in the opposite direction
> −2GM + 2GM = 0 (영벡터) || −2GM + 2GM = 0 (the zero vector)
! AB − AC = BC :: CB. 도착이 앞 글자 // AB − AC = BC :: CB: you end at the first one’s tip
! ∣a + b∣ = ∣a∣ + ∣b∣ :: 방향이 같을 때만 // ∣a + b∣ = ∣a∣ + ∣b∣ :: Only for the same direction
! −2a는 크기가 −2배 :: 크기는 2배, 방향이 반대 // −2a has size −2 times :: Twice the size, opposite way
& AB + BA는? :: 0 (영벡터) // AB + BA? :: 0, the zero vector
& OB − OA는? :: AB // OB − OA? :: AB
& 3a − 2(a − b)는? :: a + 2b // 3a − 2(a − b)? :: a + 2b
* 이어 붙이면 덧셈, 도착 − 출발이 뺄셈. // Join to add; end − start to subtract.
# 성분과 크기
~ 게임 캐릭터를 움직이는 명령은 "→ 3, ↑ 4". 화살표를 그릴 필요 없이 수 두 개면 돼요. 이 두 수가 벡터의 성분이에요. // A game character moves by “→ 3, ↑ 4”. No arrow needed, just two numbers: the components of a vector.
= 가로 얼마, 세로 얼마 // How far across, how far up
$ a = (a₁, a₂) → ∣a∣ = √(a₁^2 + a₂^2)
@ ve; -1,5,-1,5; 0,0,3,4,a :: a = (3, 4), 크기는 √(9 + 16) = 5 // a = (3, 4) has size √(9 + 16) = 5
+ 두 점이 주어지면 AB = (B의 좌표) − (A의 좌표). 도착에서 출발을 빼요. // Given two points, AB = (coordinates of B) − (coordinates of A): end minus start.
= 성분끼리 계산 // Work part by part
% 계산 ; 방법 ; 예: a = (1, 3), b = (2, −1) / a + b ; 가로끼리, 세로끼리 ; (3, 2) / a − b ; 순서대로 뺀다 ; (−1, 4) / 2a ; 둘 다 2배 ; (2, 6) // operation ; how ; with a = (1, 3), b = (2, −1) / a + b ; across with across, up with up ; (3, 2) / a − b ; subtract in order ; (−1, 4) / 2a ; double both ; (2, 6)
= 크기를 1로 만들기 // Make the size 1
$ 방향이 같은 단위벡터 = {1|∣a∣}a // unit vector in the same direction = {1|∣a∣}a
- 크기를 구해요. // Find the size.
- 각 성분을 크기로 나눠요. // Divide each part by it.
- 원하는 크기가 있으면 다시 곱해요. // Want another size? Multiply by it.
? a = (6, −8) 의 크기는? // Find the size of a = (6, −8).
> √(6^2 + (−8)^2) = √(36 + 64)
> √(100) = 10
? a = (1, 3), b = (2, −1) 일 때 3a + 2b 는? // a = (1, 3), b = (2, −1). Find 3a + 2b.
> 3a = (3, 9),  2b = (4, −2)
> (3 + 4, 9 − 2)
> (7, 7)
? a = (3, 4)와 방향이 같은 단위벡터는? // Find the unit vector in the direction of a = (3, 4).
> ∣a∣ = 5
> ({3|5}, {4|5})
^ {9|25} + {16|25} = 1
? 두 벡터 a = (2, 1), b = (−1, 3)에 대해 (5, 6) = ma + nb 일 때 m, n은? // a = (2, 1), b = (−1, 3) and (5, 6) = ma + nb. Find m and n.
> 가로: 2m - n = 5,  세로: m + 3n = 6 || across: 2m - n = 5,  up: m + 3n = 6
> m = 6 - 3n → 12 - 6n - n = 5 → n = 1
> m = 3,  n = 1
! ∣(3, 4)∣ = 7 :: √(9 + 16) = 5 // ∣(3, 4)∣ = 7 :: √(9 + 16) = 5
! AB = (A의 좌표) − (B의 좌표) :: 도착 B에서 출발 A를 뺀다 // AB = (A) − (B) :: End B minus start A
! (−8)^2 = −64 :: 64. 크기는 음수가 될 수 없다 // (−8)^2 = −64 :: 64; a size is never negative
& ∣(5, 12)∣는? :: 13 // ∣(5, 12)∣? :: 13
& A(1, 2), B(4, 1)일 때 AB는? :: (3, −1) // A(1, 2), B(4, 1): AB? :: (3, −1)
& (0, −2)와 방향이 같은 단위벡터는? :: (0, −1) // Unit vector along (0, −2)? :: (0, −1)
* 성분끼리 계산하고, 크기는 피타고라스로. // Work part by part; use Pythagoras for the size.
# 평행한 벡터
~ 사진의 가로와 세로를 똑같이 2배로 늘리면 비스듬한 선의 방향은 그대로예요. (2, 3)과 (4, 6)은 같은 방향! // Enlarge a photo 2 times both ways and slanted lines keep their direction. (2, 3) and (4, 6) point the same way!
= 실수배면 평행 // Multiples are parallel
$ b = ka (k ≠ 0) ↔ a ∥ b
@ ve; -5,7,-4,6.5; 2,3,a; 4,6,2a; -2,-3,−a :: a, 2a, −a 는 모두 한 직선 위 // a, 2a and −a all lie along one line
- k > 0: 같은 방향 // k > 0: same direction
- k < 0: 반대 방향 (그래도 평행!) // k < 0: opposite direction, yet still parallel!
$ (a₁, a₂) ∥ (b₁, b₂) ↔ a₁b₂ = a₂b₁
+ 비가 같다는 뜻이에요. 분모가 0이 될까 걱정되면 엇갈려 곱한 식을 쓰면 안전해요. // It says the ratios agree. Cross-multiplying is safe even when something is 0.
= 세 점이 한 직선 위에? // Are three points in a line?
- AB와 AC를 구해요. // Find AB and AC.
- AC = kAB 가 되는 k가 있는지 봐요. // Look for k with AC = kAB.
- 있으면 한 직선 위! 둘 다 A에서 출발하고 방향이 같으니까요. // If so, they are in a line: both start at A and share a direction.
= 비교표 // Compare
% 두 벡터 ; 평행? ; k / (1, 2), (3, 6) ; 그렇다 ; 3 / (4, −6), (−2, 3) ; 그렇다 ; −{1|2} / (1, 2), (2, 3) ; 아니다 ; 없다 // two vectors ; parallel? ; k / (1, 2), (3, 6) ; yes ; 3 / (4, −6), (−2, 3) ; yes ; −{1|2} / (1, 2), (2, 3) ; no ; none
? (2, 3)과 (k, 9)가 평행할 때 k는? // (2, 3) and (k, 9) are parallel. Find k.
> 9 = 3 × 3 → 3배 || 9 = 3 × 3 → 3 times
> k = 2 × 3 = 6
^ 2 × 9 = 3 × 6 = 18
? A(1, 1), B(3, 4), C(7, 10)은 한 직선 위에 있을까요? // Are A(1, 1), B(3, 4), C(7, 10) in a line?
@ ve; -0.6,14,-0.6,11; 1,1,3,4,AB; 3,4,7,10,BC
> AB = (2, 3),  AC = (6, 9)
> AC = 3AB
> 그렇다 || yes
? (4, −6)과 방향이 반대이고 크기가 절반인 벡터는? // Find the vector opposite to (4, −6) and half its size.
> k = −{1|2} :: 반대라서 음수 // Opposite, so negative
> (−2, 3)
? 평행하지 않은 두 벡터 a, b에 대해 (x − 1)a + 2b 와 3a + b 가 평행할 때 x는? // a and b are not parallel, and (x − 1)a + 2b is parallel to 3a + b. Find x.
> (x − 1)a + 2b = k(3a + b)
> b를 견주면 k = 2 || compare b: k = 2 :: a와 b가 평행하지 않으니 계수끼리 같아야 한다 // As a and b are not parallel, the coefficients must match
> x - 1 = 6 → x = 7
! 방향이 반대면 평행이 아니다 :: k < 0 이어도 평행 // Opposite directions are not parallel :: They are, with k < 0
! AB와 CD가 평행하면 A, B, C, D는 한 직선 위 :: 나란한 다른 직선일 수 있다 // AB parallel to CD puts all four points in a line :: They may be on two separate parallels
! (2, 3)과 (3, 2)는 평행 :: 2 × 2 ≠ 3 × 3 // (2, 3) and (3, 2) are parallel :: 2 × 2 ≠ 3 × 3
& (1, −2)와 (−3, 6)은 평행? :: 그렇다 // Are (1, −2) and (−3, 6) parallel? :: Yes
& (5, k)와 (1, 2)가 평행하면 k는? :: 10 // (5, k) parallel to (1, 2): k? :: 10
& a와 −3a의 방향은? :: 반대 // Directions of a and −3a? :: Opposite
* 한 벡터가 다른 벡터의 몇 배이면 평행. // Parallel means one is a multiple of the other.
# 내적
~ 수레를 앞으로 끌 때 줄을 위로 당기면 힘이 낭비돼요. 앞으로 가는 데 쓰인 힘만 세는 곱셈, 그것이 내적이에요. // Pull a cart with the rope pointing upwards and strength is wasted. The dot product counts only the part that helps you go forward.
= 두 가지 얼굴 // Two faces
$ a·b = ∣a∣∣b∣cos θ = a₁b₁ + a₂b₂
@ ve; -0.6,6,-0.6,4.4; 5,0,b; 3,3,a; 3,0,3,3 :: a를 b 위에 비춘 그림자(3) × b의 길이(5) = 15 // Shadow of a on b (3) × length of b (5) = 15
- 길이와 각을 알면 ∣a∣∣b∣cos θ // Lengths and angle known: ∣a∣∣b∣cos θ
- 성분을 알면 a₁b₁ + a₂b₂ // Components known: a₁b₁ + a₂b₂
- 결과는 화살표가 아니라 수! // The answer is a number, not an arrow!
= 부호가 각을 말해 준다 // The sign tells the angle
% a·b ; θ ; 느낌 / 양수 ; 예각 ; 같은 쪽을 본다 / 0 ; 90° ; 서로 도움이 안 된다 / 음수 ; 둔각 ; 서로 방해한다 // a·b ; θ ; feeling / positive ; acute ; looking the same way / 0 ; 90° ; no help to each other / negative ; obtuse ; working against each other
$ cos θ = {a·b|∣a∣∣b∣}
= 크기를 구할 때도 // For sizes too
$ ∣a∣^2 = a·a,  ∣a + b∣^2 = ∣a∣^2 + 2a·b + ∣b∣^2
+ (a + b)^2 을 펼치는 것과 똑같아요. 크기가 나오면 일단 제곱하기! // Just like expanding (a + b)^2. When a size appears, square it first!
? a = (2, 5), b = (−1, 3) 일 때 a·b 는? // a = (2, 5), b = (−1, 3). Find a·b.
> 2 × (−1) + 5 × 3
> −2 + 15 = 13
? ∣a∣ = 4, ∣b∣ = 3, 사이의 각이 60°일 때 a·b 는? // ∣a∣ = 4, ∣b∣ = 3, the angle is 60°. Find a·b.
> 4 × 3 × cos 60°
> 12 × {1|2} = 6
? 위에서 ∣a + b∣ 는? // Find ∣a + b∣ for these.
> ∣a + b∣^2 = 16 + 2 × 6 + 9 = 37
> √(37)
? a = (1, 2), b = (3, k)에 대해 a와 b − a 가 수직일 때 k는? // a = (1, 2), b = (3, k), and a is perpendicular to b − a. Find k.
> b - a = (2, k − 2)
> a·(b − a) = 2 + 2(k − 2) = 0 :: 수직이면 내적이 0 // Perpendicular means 0
> 2k - 2 = 0 → k = 1
! 내적은 벡터 :: 수이다 // A dot product is a vector :: It is a number
! a·b = 0 이면 a나 b가 0 :: 수직이어도 0 // a·b = 0 means a or b is 0 :: Or they are perpendicular
! ∣a + b∣^2 = ∣a∣^2 + ∣b∣^2 :: 2a·b 를 더한다 // ∣a + b∣^2 = ∣a∣^2 + ∣b∣^2 :: Add 2a·b
& (3, 4)·(4, −3)은? :: 0 (수직) // (3, 4)·(4, −3)? :: 0, perpendicular
& ∣a∣ = 5일 때 a·a는? :: 25 // ∣a∣ = 5: a·a? :: 25
& (1, 0)과 (1, 1)이 이루는 각은? :: 45° // Angle between (1, 0) and (1, 1)? :: 45°
* 내적은 수: ∣a∣∣b∣cos θ = 성분끼리 곱해 더하기. 0이면 수직. // A dot product is a number: ∣a∣∣b∣cos θ, or multiply parts and add. Zero means perpendicular.
# 직선과 원의 벡터 표현
~ 기차가 A역을 떠나 한 방향으로 달려요. 1시간 뒤, 2시간 뒤, 그리고 1시간 전의 자리를 모두 이으면 곧은 철길! t가 시간인 셈이에요. // A train leaves station A in one direction. Join where it is after 1 hour, 2 hours, and where it was an hour before: a straight track! Here t is time.
= 한 점과 방향 // A point and a direction
$ p = a + tu
@ ve; -3,7,-1,5; 1,2,4,1,u; 1,2,-2,3,−u :: 점 (1, 2)에서 방향벡터 u = (3, −1)만큼 앞으로도 뒤로도 간다 // From (1, 2) step forwards or backwards by the direction u = (3, −1)
$ {x − x₁|u₁} = {y − y₁|u₂}
+ x = x₁ + tu₁, y = y₁ + tu₂ 에서 t를 없애면 위의 식이 돼요. // Remove t from x = x₁ + tu₁, y = y₁ + tu₂ and you get this.
= 한 점과 법선벡터 // A point and a normal
$ n·(p − a) = 0 → n₁(x − x₁) + n₂(y − y₁) = 0
- 법선벡터 n은 직선과 수직인 화살표예요. // A normal n is an arrow at right angles to the line.
- 직선 위의 어떤 화살표 p − a 와도 내적이 0! // Its dot product with any arrow p − a along the line is 0!
- 그래서 3x + 4y = 10 을 보면 바로 (3, 4)가 법선벡터. // So in 3x + 4y = 10 you can read the normal (3, 4) at once.
% 주어진 것 ; 쓰는 식 / 방향벡터 u ; 나란히 간다 → 비가 같다 / 법선벡터 n ; 수직이다 → 내적이 0 / 두 직선의 각 ; 방향벡터끼리의 내적으로 cos θ // given ; use / direction u ; runs along it → equal ratios / normal n ; at right angles → dot product 0 / angle of two lines ; cos θ from the directions
= 원 // Circles
$ ∣p − c∣ = r
@ gr; -0.5,6.5,-2,4; O3,1,2,2; G3,1,4.414,2.414; p3,1,c; p4.414,2.414,p :: 중심 (3, 1)에서 거리가 늘 2 // Always 2 from the centre (3, 1)
+ (p − a)·(p − b) = 0 은 AB를 지름으로 하는 원이에요. 지름을 보는 원 위의 각은 늘 90°니까요! // (p − a)·(p − b) = 0 is the circle with diameter AB, for a diameter is always seen at 90°!
? 점 (1, 2)를 지나고 방향벡터가 (3, −1)인 직선은? // Find the line through (1, 2) with direction (3, −1).
> x = 1 + 3t,  y = 2 - t
> {x − 1|3} = {y − 2|−1} :: t를 없앤다 // Remove t
> x + 3y = 7
^ (1, 2): 1 + 6 = 7
? 점 (2, 1)을 지나고 법선벡터가 (3, 4)인 직선은? // Find the line through (2, 1) with normal (3, 4).
> 3(x − 2) + 4(y − 1) = 0
> 3x + 4y = 10
? ∣p − c∣ = 2, c = (3, 1) 이 나타내는 도형은? // What figure is ∣p − c∣ = 2 with c = (3, 1)?
> 점 (3, 1)에서 거리가 2인 점들 || points at distance 2 from (3, 1)
> 중심 (3, 1), 반지름 2인 원 || a circle, centre (3, 1), radius 2
? 두 직선 {x − 1|1} = {y|2} 와 {x|3} = {y + 1|1} 이 이루는 예각은? // Find the acute angle between {x − 1|1} = {y|2} and {x|3} = {y + 1|1}.
> 방향벡터 (1, 2), (3, 1) || directions (1, 2), (3, 1)
> cos θ = {1 × 3 + 2 × 1|√(5) × √(10)} = {5|5√(2)} = {1|√(2)}
> 45°
! 법선벡터를 방향벡터 자리에 넣는다 :: 법선은 수직, 내적 0을 쓴다 // Using a normal as a direction :: A normal is perpendicular; use dot product 0
! 방향벡터는 하나뿐 :: 실수배는 모두 방향벡터. (3, −1)과 (−6, 2) // There is one direction vector :: Any multiple works: (3, −1) or (−6, 2)
! ∣p − c∣ = 2 는 선분 :: 거리가 일정하니 원 // ∣p − c∣ = 2 is a segment :: Constant distance: a circle
& 2x − 5y = 1의 법선벡터는? :: (2, −5) // A normal of 2x − 5y = 1? :: (2, −5)
& y = 3x의 방향벡터는? :: (1, 3) // A direction of y = 3x? :: (1, 3)
& ∣p∣ = 5가 나타내는 도형은? :: 원점이 중심, 반지름 5인 원 // What is ∣p∣ = 5? :: The circle of radius 5 about the origin
* 방향이면 나란히, 법선이면 내적 0, 거리가 일정하면 원. // Direction: along it. Normal: dot product 0. Constant distance: circle.`;
})(typeof window !== 'undefined' ? window : globalThis);
