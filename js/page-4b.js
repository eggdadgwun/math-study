/* 고1 핵심 정리 페이지 (5~7단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.h1u5 = `
# 거리와 내분점
~ 지도 앱은 두 곳 사이의 거리를 어떻게 알까요? 두 곳의 좌표를 빼고, 제곱하고, 더하고, 루트! 피타고라스 할아버지가 여러분 휴대폰 속에 살아요. // How does a map app know the distance between two places? Subtract the coordinates, square, add, take the root. Pythagoras lives in your phone!
= 두 점 사이의 거리 // Distance between two points
$ d = √((x₂ − x₁)^2 + (y₂ − y₁)^2)
@ gr; -0.5,6.5,-0.5,6; G1,2,5,5; G1,2,5,2; G5,2,5,5; p1,2,A; p5,5,B :: 가로 4, 세로 3인 직각삼각형의 빗변이 거리 5 // Legs 4 and 3; the hypotenuse 5 is the distance
+ 빼는 순서는 상관없어요. 제곱하면 부호가 사라지니까요. // The order of subtraction does not matter, because squaring removes the sign.
= 내분점 // Points dividing a segment
$ P = ({mx₂ + nx₁|m + n}, {my₂ + ny₁|m + n})
@ bar; 1:1; 2:2 :: AB를 1 : 2 로 나누는 점은 A에 더 가깝다 // The point dividing AB in 1 : 2 is nearer A
- AP : PB = m : n 을 확인해요. // Read AP : PB = m : n.
- m은 B의 좌표에, n은 A의 좌표에 곱해요. 대각선으로! // Multiply m by B’s coordinate and n by A’s: crosswise!
- 더해서 m + n 으로 나눠요. // Add and divide by m + n.
+ 1 : 1 이면 두 좌표의 평균, 곧 중점이에요. // For 1 : 1 this is the average, the midpoint.
= 같은 거리에 있는 점 // Equally distant points
% 점의 위치 ; 이렇게 놓는다 / x축 위 ; (a, 0) / y축 위 ; (0, a) / y = x 위 ; (a, a) / y = 2x + 1 위 ; (a, 2a + 1) // where the point is ; call it / on the x-axis ; (a, 0) / on the y-axis ; (0, a) / on y = x ; (a, a) / on y = 2x + 1 ; (a, 2a + 1)
+ PA = PB 는 루트가 있어 불편하니 PA^2 = PB^2 으로 계산해요. // PA = PB has awkward roots, so use PA^2 = PB^2.
? (1, 2)와 (5, 5) 사이의 거리는? // Find the distance between (1, 2) and (5, 5).
> √((5 − 1)^2 + (5 − 2)^2) = √(16 + 9)
> √(25) = 5
? A(0, 1), B(6, 4)를 1 : 2로 내분하는 점은? // Which point divides A(0, 1), B(6, 4) in the ratio 1 : 2?
> x = {1 × 6 + 2 × 0|1 + 2} = 2
> y = {1 × 4 + 2 × 1|1 + 2} = 2
> (2, 2)
? x축 위에서 A(1, 3), B(5, 1)과 같은 거리에 있는 점은? // Which point on the x-axis is equally far from A(1, 3) and B(5, 1)?
> (a - 1)^2 + 9 = (a - 5)^2 + 1 :: P(a, 0), PA^2 = PB^2
> a^2 - 2a + 10 = a^2 - 10a + 26
> 8a = 16 → a = 2
> (2, 0)
? 평행사변형 ABCD에서 A(1, 1), B(4, 2), C(6, 5)일 때 D의 좌표는? // ABCD is a parallelogram with A(1, 1), B(4, 2), C(6, 5). Find D.
> 두 대각선의 중점이 같다 || the diagonals share a midpoint
> AC의 중점 ({7|2}, 3) || midpoint of AC ({7|2}, 3)
> 4 + x = 7,  2 + y = 6 :: BD의 중점의 두 배 // Twice the midpoint of BD
> D(3, 4)
! 1 : 2 내분에서 1을 A에 곱한다 :: 1은 B에, 2는 A에 곱한다 // In 1 : 2 multiply A by 1 :: 1 goes with B and 2 with A
! 거리 = (x의 차) + (y의 차) :: 제곱해서 더하고 루트 // Distance = (difference in x) + (difference in y) :: Square, add, take the root
! √(16 + 9) = 4 + 3 :: 25의 루트이므로 5 // √(16 + 9) = 4 + 3 :: It is √(25) = 5
& (0, 0)과 (5, 12)의 거리는? :: 13 // Distance from (0, 0) to (5, 12)? :: 13
& (2, 6)과 (4, 0)의 중점은? :: (3, 3) // Midpoint of (2, 6) and (4, 0)? :: (3, 3)
& 수직선 위 1과 11을 3 : 2로 내분하면? :: {3 × 11 + 2 × 1|5} = 7 // Divide 1 and 11 in 3 : 2? :: {3 × 11 + 2 × 1|5} = 7
* 거리는 피타고라스, 내분점은 대각선으로 곱해 더하고 나눈다. // Distance is Pythagoras; division points multiply crosswise, add, divide.
# 삼각형의 무게중심
~ 삼각형 모양 종이를 연필 끝에 올려 균형을 잡아 보세요. 떨어지지 않는 단 한 점! 놀랍게도 세 꼭짓점의 평균만 내면 그 자리를 알 수 있어요. // Balance a paper triangle on a pencil tip. Only one point works, and you find it just by averaging the three corners!
= 평균이 전부 // It is just the average
$ G = ({x₁ + x₂ + x₃|3}, {y₁ + y₂ + y₃|3})
@ gr; -1,7.5,-1.2,10; G0,0,6,0; G6,0,3,9; G3,9,0,0; G3,9,3,0; p3,3,G :: (0, 0), (6, 0), (3, 9)의 무게중심 (3, 3) // The centroid of (0, 0), (6, 0), (3, 9) is (3, 3)
= 왜 3으로 나눌까 // Why divide by 3?
- BC의 중점 M의 x좌표는 {x₂ + x₃|2} // The midpoint M of BC has x = {x₂ + x₃|2}
- G는 AM을 2 : 1 로 내분해요. // G divides AM in the ratio 2 : 1.
- {2 × M + 1 × A|3} 에서 2가 약분되어 {x₁ + x₂ + x₃|3} // In {2 × M + 1 × A|3} the 2 cancels, giving {x₁ + x₂ + x₃|3}
= 알아 두면 좋은 사실 // Useful facts
% 삼각형 ; 무게중심 / 세 변의 중점을 이은 삼각형 ; 처음 삼각형과 같다 / 세 변을 같은 비로 내분한 점의 삼각형 ; 처음 삼각형과 같다 / 처음 삼각형 ; 넓이를 똑같이 셋으로 나눈다 // triangle ; centroid / the one joining the midpoints ; the same centroid / joining points that divide each side in one ratio ; the same centroid / the triangle itself ; splits the area into three equal parts
? (0, 0), (6, 0), (3, 9)의 무게중심은? // Find the centroid of (0, 0), (6, 0), (3, 9).
> x = {0 + 6 + 3|3} = 3
> y = {0 + 0 + 9|3} = 3
> (3, 3)
? 두 꼭짓점이 (1, 2), (4, −1), 무게중심이 (2, 3)일 때 나머지 꼭짓점은? // Two vertices are (1, 2), (4, −1) and the centroid is (2, 3). Find the third.
> 1 + 4 + x = 6 → x = 1 :: 합은 평균의 3배 // The sum is 3 times the average
> 2 - 1 + y = 9 → y = 8
> (1, 8)
? A(2, 5), B(−1, 1), C(5, 0)의 무게중심 G와 원점 사이의 거리는? // G is the centroid of A(2, 5), B(−1, 1), C(5, 0). How far is it from the origin?
> G = ({6|3}, {6|3}) = (2, 2)
> √(2^2 + 2^2) = √(8)
> 2√(2)
? A(1, 7)이고 BC의 중점이 (4, 1)일 때 무게중심은? // A is (1, 7) and the midpoint of BC is (4, 1). Find the centroid.
> x = {2 × 4 + 1|3} = 3 :: 2 : 1 내분 // The 2 : 1 division
> y = {2 × 1 + 7|3} = 3
> (3, 3)
! 세 좌표의 합을 2로 나눈다 :: 점이 세 개이므로 3 // Divide the sum by 2 :: Three points, so 3
! G는 중선의 중점이다 :: 꼭짓점에서 2 : 1 인 점 // G is the midpoint of a median :: It is at 2 : 1 from the vertex
! x좌표와 y좌표를 한꺼번에 더한다 :: 따로 평균을 낸다 // Add x and y together :: Average them separately
& (3, 0), (0, 3), (0, 0)의 무게중심은? :: (1, 1) // Centroid of (3, 0), (0, 3), (0, 0)? :: (1, 1)
& 무게중심이 원점이면 x좌표의 합은? :: 0 // Centroid at the origin: sum of the x’s? :: 0
& 중선의 길이가 9이면 꼭짓점에서 G까지는? :: 6 // A median is 9. From the vertex to G? :: 6
* 무게중심 = 세 꼭짓점 좌표의 평균. // Centroid = the average of the three vertices.
# 직선의 방정식
~ 네비게이션의 "이 방향으로 직진하세요"에는 두 가지가 필요해요. 지금 있는 곳(한 점)과 방향(기울기). 직선도 이 둘이면 딱 정해져요! // “Go straight this way” needs two things: where you are (a point) and a direction (a slope). Those two fix a line!
= 식을 쓰는 여러 길 // Ways to write it
% 아는 것 ; 식 / 기울기 m, 한 점 (x₁, y₁) ; y − y₁ = m(x − x₁) / 두 점 ; m = {y₂ − y₁|x₂ − x₁} 를 먼저 구한다 / x절편 a, y절편 b ; {x|a} + {y|b} = 1 / 세로선 ; x = a // you know ; equation / slope m and a point (x₁, y₁) ; y − y₁ = m(x − x₁) / two points ; find m = {y₂ − y₁|x₂ − x₁} first / intercepts a and b ; {x|a} + {y|b} = 1 / vertical line ; x = a
= 평행과 수직 // Parallel and perpendicular
@ gr; -4,8,-2.5,6; =; P2,1; P-0.5,3; p0.8,2.6 :: 기울기 2와 −{1|2} : 곱이 −1 이라 직각 // Slopes 2 and −{1|2}: product −1, a right angle
$ 평행: m = m′, 절편은 다르다 // parallel: m = m′, different intercepts
$ 수직: m × m′ = −1 // perpendicular: m × m′ = −1
- 수직인 기울기는 뒤집고 부호를 바꿔요. {2|3} → −{3|2} // For the perpendicular slope, flip and change the sign: {2|3} → −{3|2}
= 수직이등분선 // Perpendicular bisector
- 중점을 구해요. // Find the midpoint.
- 수직인 기울기를 구해요. // Find the perpendicular slope.
- 점과 기울기로 식을 써요. // Write the line.
? (2, 3)을 지나고 기울기 4인 직선은? // Write the line through (2, 3) with slope 4.
> y - 3 = 4(x - 2)
> y = 4x - 5
? y = 2x + 1 에 수직이고 (4, 1)을 지나는 직선은? // Write the line through (4, 1) perpendicular to y = 2x + 1.
> 2 × m = -1 → m = -{1|2}
> y - 1 = -{1|2}(x - 4)
> y = -{1|2}x + 3
? A(1, 2), B(5, 4)의 수직이등분선은? // Find the perpendicular bisector of A(1, 2), B(5, 4).
> 중점 (3, 3), AB의 기울기 {1|2} || midpoint (3, 3), slope of AB {1|2}
> y - 3 = -2(x - 3) :: 수직인 기울기 −2 // Perpendicular slope −2
> y = -2x + 9
? 직선 (k + 1)x + (k − 2)y − 3k = 0 이 k의 값에 관계없이 지나는 점은? // Through which point does (k + 1)x + (k − 2)y − 3k = 0 always pass?
> k(x + y - 3) + (x - 2y) = 0 :: k로 묶는다 // Collect k
> x + y = 3,  x = 2y :: 모든 k에서 참 → 두 괄호가 0 // True for all k: both brackets are 0
> 3y = 3 → y = 1, x = 2
> (2, 1)
! 수직이면 기울기가 −m :: −{1|m} 이다 // Perpendicular slope is −m :: It is −{1|m}
! 평행은 기울기만 같으면 된다 :: 절편까지 같으면 겹친 직선 // Equal slopes are enough for parallel :: With equal intercepts it is the same line
! 세로선의 기울기는 0 :: 기울기가 없다. 0은 가로선 // A vertical line has slope 0 :: It has none; 0 is horizontal
& (1, 1), (3, 7)을 지나는 직선의 기울기는? :: 3 // Slope through (1, 1) and (3, 7)? :: 3
& y = 3에 수직이고 (2, 5)를 지나면? :: x = 2 // Perpendicular to y = 3 through (2, 5)? :: x = 2
& x절편 4, y절편 2인 직선은? :: {x|4} + {y|2} = 1 // Intercepts 4 and 2? :: {x|4} + {y|2} = 1
* 한 점과 기울기면 직선 하나. 수직이면 기울기의 곱이 −1. // A point and a slope fix a line. Perpendicular slopes multiply to −1.
# 점과 직선 사이의 거리
~ 물에 빠진 친구를 구하러 해안선에서 헤엄쳐 나갈 때, 가장 짧은 길은 해안선에 수직인 길. 수학에서 "거리"는 언제나 가장 짧은 길이에요. // To reach a friend in the water, the shortest swim is at right angles to the shore. In maths, “distance” always means the shortest way.
= 공식 // The formula
$ d = {∣ax₁ + by₁ + c∣|√(a^2 + b^2)}
@ gr; -1.5,4.5,-1,3.8; =; P-0.75,2.5; G0,0,1.2,1.6; p0,0; p1.2,1.6,H :: 원점에서 3x + 4y − 10 = 0 까지의 거리 OH = 2 // From the origin to 3x + 4y − 10 = 0: OH = 2
- 직선을 ax + by + c = 0 꼴로 고쳐요. 오른쪽은 꼭 0! // Rewrite the line as ax + by + c = 0, with 0 on the right.
- 점의 좌표를 왼쪽에 넣고 절댓값을 씌워요. // Put the point in and take the absolute value.
- √(a^2 + b^2) 으로 나눠요. 여기에 c는 없어요. // Divide by √(a^2 + b^2). No c here.
= 평행한 두 직선 // Two parallel lines
+ 어디서 재도 거리가 같으니, 한 직선에서 가장 쉬운 점(절편!)을 골라 다른 직선까지 재요. // The gap is the same everywhere, so take the easiest point, an intercept, and measure to the other line.
= 어디에 쓸까 // Where it is used
% 쓰임 ; 하는 일 / 삼각형의 넓이 ; 꼭짓점에서 밑변까지의 높이 / 원과 직선 ; 중심에서 직선까지의 거리와 반지름 비교 / 각의 이등분선 ; 두 변까지의 거리가 같은 점 // use ; what for / area of a triangle ; the height from a vertex / circle and line ; compare with the radius / angle bisector ; points equally far from both sides
? 원점과 3x + 4y − 10 = 0 사이의 거리는? // Find the distance from the origin to 3x + 4y − 10 = 0.
> {∣0 + 0 − 10∣|√(3^2 + 4^2)}
> {10|5} = 2
? (3, −1)과 y = 2x + 3 사이의 거리는? // Find the distance from (3, −1) to y = 2x + 3.
> 2x - y + 3 = 0
> {∣6 + 1 + 3∣|√(4 + 1)} = {10|√(5)} :: −y 에 −1을 넣으면 +1 // −y at −1 is +1
> 2√(5)
? x + y = 1 과 x + y = 5 사이의 거리는? // Find the distance between x + y = 1 and x + y = 5.
> x + y = 1 위의 점 (1, 0) || (1, 0) on x + y = 1
> {∣1 + 0 − 5∣|√(1 + 1)} = {4|√(2)}
> 2√(2)
? A(1, 1), B(5, 4), C(2, 6)인 삼각형의 넓이는? // Find the area of the triangle A(1, 1), B(5, 4), C(2, 6).
> AB = √(16 + 9) = 5
> 직선 AB: 3x - 4y + 1 = 0 || line AB: 3x - 4y + 1 = 0
> 높이 = {∣6 − 24 + 1∣|5} = {17|5} || height = {∣6 − 24 + 1∣|5} = {17|5}
> {1|2} × 5 × {17|5} = {17|2}
! y = 2x + 3 에서 a = 2, b = 3 :: 2x − y + 3 = 0 이므로 a = 2, b = −1 // In y = 2x + 3 take a = 2, b = 3 :: 2x − y + 3 = 0 gives a = 2, b = −1
! 절댓값을 빼먹어 거리가 음수 :: 거리는 0 이상 // Drop the absolute value and get a negative distance :: Distance is never negative
! √(a^2 + b^2 + c^2) 으로 나눈다 :: c는 들어가지 않는다 // Divide by √(a^2 + b^2 + c^2) :: c is not included
& (2, 5)와 x = 7의 거리는? :: 5 // Distance from (2, 5) to x = 7? :: 5
& 원점과 x + y = 2의 거리는? :: √(2) // From the origin to x + y = 2? :: √(2)
& 점을 넣은 값이 0이면? :: 점이 직선 위에 있다 // Substituting gives 0? :: The point is on the line
* 한쪽을 0으로, 점을 넣어 절댓값, √(a^2 + b^2)으로 나눈다. // Make one side 0, substitute, take the absolute value, divide by √(a^2 + b^2).
# 원과 직선
~ 원은 "중심에서 같은 거리에 있는 점들의 모임". 이 한마디를 식으로 옮기면 원의 방정식이 저절로 튀어나와요. // A circle is all points at one distance from the centre. Turn that sentence into symbols and out pops its equation.
= 원의 방정식 // Equation of a circle
$ (x − a)^2 + (y − b)^2 = r^2
+ x^2 + y^2 − 4x + 2y − 4 = 0 처럼 펼쳐져 있으면 완전제곱으로 묶어요. (x − 2)^2 + (y + 1)^2 = 9 // If it is expanded, like x^2 + y^2 − 4x + 2y − 4 = 0, complete the squares: (x − 2)^2 + (y + 1)^2 = 9
@ gr; -2,6,-5,3; O2,-1,3,3; G2,-1,5,-1; p2,-1,(2,−1); g5,-1 :: 중심 (2, −1), 반지름 3 // Centre (2, −1), radius 3
= 직선과의 관계 // Meeting a line
% 중심에서 직선까지 d ; 만나는 점 / d < r ; 2개 / d = r ; 1개, 접한다 / d > r ; 0개 // centre to line d ; common points / d < r ; 2 / d = r ; 1, tangent / d > r ; 0
+ 판별식으로도 할 수 있지만 d와 r을 비교하는 편이 훨씬 빨라요. // A discriminant works too, but comparing d with r is much faster.
= 접선 // Tangents
$ x^2 + y^2 = r^2 위의 점 (x₁, y₁) → x₁x + y₁y = r^2 // at (x₁, y₁) on x^2 + y^2 = r^2 → x₁x + y₁y = r^2
$ 기울기 m → y = mx ± r√(m^2 + 1) // slope m → y = mx ± r√(m^2 + 1)
= 잘린 현의 길이 // Length of a chord
- 중심에서 직선까지의 거리 d를 구해요. // Find the distance d from the centre.
- 반지름, d, 현의 절반이 직각삼각형이에요. // Radius, d and half the chord form a right triangle.
- 현 = 2√(r^2 − d^2) // chord = 2√(r^2 − d^2)
? 중심 (2, −1), 반지름 3인 원의 방정식은? // Write the circle with centre (2, −1), radius 3.
> (x - 2)^2 + (y - (-1))^2 = 3^2
> (x - 2)^2 + (y + 1)^2 = 9
? x^2 + y^2 = 25 위의 점 (3, 4)에서의 접선은? // Find the tangent to x^2 + y^2 = 25 at (3, 4).
> 반지름의 기울기 {4|3} → 접선의 기울기 -{3|4} || radius slope {4|3} → tangent slope -{3|4}
> y - 4 = -{3|4}(x - 3)
> 3x + 4y = 25 :: x₁x + y₁y = r^2 과 같다 // The same as x₁x + y₁y = r^2
? x^2 + y^2 = 5 와 y = 2x + k 가 접할 때 k는? // y = 2x + k touches x^2 + y^2 = 5. Find k.
> {∣k∣|√(4 + 1)} = √(5) :: d = r
> ∣k∣ = 5
> k = 5, -5
? 원 x^2 + y^2 = 25 가 직선 3x + 4y = 15 를 자른 현의 길이는? // How long is the chord cut from 3x + 4y = 15 by x^2 + y^2 = 25?
> d = {15|5} = 3
> √(25 - 9) = 4 :: 현의 절반 // Half the chord
> 8
! (x + 1)^2 + y^2 = 4 의 중심은 (1, 0) :: 부호가 반대, (−1, 0) // The centre of (x + 1)^2 + y^2 = 4 is (1, 0) :: Opposite sign: (−1, 0)
! 반지름이 9 :: 오른쪽은 r^2 이므로 3 // The radius is 9 :: The right side is r^2, so 3
! 원 밖의 점에 x₁x + y₁y = r^2 을 쓴다 :: 원 위의 점(접점)일 때만 // Use x₁x + y₁y = r^2 from outside :: Only for a point on the circle
& x^2 + y^2 = 7의 반지름은? :: √(7) // Radius of x^2 + y^2 = 7? :: √(7)
& (0, 2)에서 x^2 + y^2 = 4의 접선은? :: y = 2 // Tangent to x^2 + y^2 = 4 at (0, 2)? :: y = 2
& 중심 (3, 4)이고 원점을 지나는 원의 반지름은? :: 5 // Centre (3, 4) through the origin: radius? :: 5
* 중심까지의 거리 d와 반지름 r을 비교하라. d = r 이면 접한다. // Compare d with r. d = r means tangent.
# 도형의 이동
~ 게임에서 캐릭터를 오른쪽으로 3칸! 점은 x + 3 인데, 도형의 식에는 x − 3 을 넣어요. 왜 거꾸로일까요? 이 수수께끼를 풀어 봐요. // Move a character 3 to the right! A point becomes x + 3, yet the equation takes x − 3. Why backwards? Let us solve the riddle.
= 평행이동 // Translations
$ 점 (x, y) → (x + a, y + b) // point (x, y) → (x + a, y + b)
$ 식: x 대신 x − a, y 대신 y − b // equation: put x − a for x and y − b for y
+ 옮긴 뒤의 점 (X, Y)는 옮기기 전에 (X − a, Y − b) 였어요. 원래 식은 옮기기 전의 점이 지키는 약속이니 되돌려서 넣는 거예요. 수수께끼 해결! // The new point (X, Y) was at (X − a, Y − b). The old equation speaks about old points, so we go back before substituting. Riddle solved!
@ gr; -3,6,-4,3; O0,0,2,2; O3,-1,2,2; p0,0; p3,-1,(3,−1); p1.887,0.662; p1.113,-1.662 :: 원은 중심만 옮기면 된다 // For a circle just move the centre
= 대칭이동 // Reflections
% 무엇에 대해 ; 점 (x, y) ; 식에서 / x축 ; (x, −y) ; y 대신 −y / y축 ; (−x, y) ; x 대신 −x / 원점 ; (−x, −y) ; 둘 다 / 직선 y = x ; (y, x) ; x와 y를 바꾼다 // in ; point (x, y) ; in the equation / x-axis ; (x, −y) ; −y for y / y-axis ; (−x, y) ; −x for x / origin ; (−x, −y) ; both / line y = x ; (y, x) ; swap x and y
= 가장 짧은 길 // The shortest route
- 한 점을 거울(축)에 비춰요. // Reflect one point in the mirror line.
- 비친 점과 다른 점을 곧게 이어요. // Join the image and the other point.
- 그 길이가 답이에요. 꺾인 길을 펴면 직선이 되니까! // That length is the answer, since the bent path unfolds into a line!
? x^2 + y^2 = 4 를 x축으로 3, y축으로 −1만큼 옮기면? // Move x^2 + y^2 = 4 by 3 along x and −1 along y.
> x → x - 3,  y → y + 1
> (x - 3)^2 + (y + 1)^2 = 4
? y = 2x − 1 을 y축에 대해 대칭이동하면? // Reflect y = 2x − 1 in the y-axis.
> x → -x
> y = -2x - 1
? A(1, 2)에서 x축 위의 점 P를 거쳐 B(5, 4)로 갈 때 가장 짧은 길이는? // Go from A(1, 2) to B(5, 4) via a point P on the x-axis. Find the shortest length.
@ gr; -0.5,6,-3,5; G1,-2,5,4; G1,2,2.333,0; p1,2,A; p5,4,B; p1,-2,A′; p2.333,0
> A를 x축에 비추면 A′(1, -2) || reflect A in the x-axis: A′(1, -2) :: AP = A′P
> A′B = √(4^2 + 6^2) = √(52)
> 2√(13)
? 포물선 y = x^2 을 x축으로 a, y축으로 b만큼 옮겼더니 y = x^2 − 6x + 11 이 되었습니다. a, b는? // Moving y = x^2 by a and b gives y = x^2 − 6x + 11. Find a and b.
> x^2 - 6x + 9 + 2 = (x - 3)^2 + 2
> 꼭짓점 (0, 0) → (3, 2) || vertex (0, 0) → (3, 2)
> a = 3, b = 2
! 오른쪽으로 3 옮기면 (x + 3)^2 :: 식에서는 x − 3 // Right 3 gives (x + 3)^2 :: In the equation use x − 3
! x축에 대해 대칭이면 x의 부호를 바꾼다 :: y의 부호를 바꾼다 // Reflect in the x-axis by changing x :: Change y
! 점의 이동에도 x − a 를 쓴다 :: 점은 x + a // Use x − a for a point :: Points use x + a
& (3, −2)를 원점에 대해 대칭이동하면? :: (−3, 2) // Reflect (3, −2) in the origin? :: (−3, 2)
& y = 3x를 y = x에 대해 대칭이동하면? :: x = 3y // Reflect y = 3x in y = x? :: x = 3y
& (1, 4)를 x축으로 −2만큼 옮기면? :: (−1, 4) // Move (1, 4) by −2 along x? :: (−1, 4)
* 점은 더하고, 식은 뺀다. y = x 대칭은 x와 y를 바꾼다. // Points add, equations subtract. For y = x, swap x and y.`;

  W.h1u6 = `
# 집합과 원소
~ "키 큰 사람 모여라!" 몇 명이 모일까요? 160? 180? 아무도 몰라요. "키 170 cm 이상 모여라!" 이제 정확해요. 수학의 집합은 이렇게 기준이 칼같아요. // “Tall people, come here!” Who should come? Nobody knows. “Everyone 170 cm or over!” Now it is exact. A set in maths needs a rule as sharp as that.
= 집합인가 아닌가 // A set or not?
% 모임 ; 집합? ; 까닭 / 10보다 작은 소수 ; 집합 ; 2, 3, 5, 7로 분명 / 큰 수 ; 아니다 ; 기준이 없다 / 우리 반에서 생일이 1월인 사람 ; 집합 ; 확인할 수 있다 / 재미있는 영화 ; 아니다 ; 사람마다 다르다 // collection ; set? ; why / primes below 10 ; yes ; clearly 2, 3, 5, 7 / big numbers ; no ; no rule / classmates born in January ; yes ; it can be checked / fun films ; no ; people differ
= 두 기호 // Two symbols
$ 원소 ∈ 집합,  집합 ⊂ 집합 // element ∈ set,  set ⊂ set
@ vn; 1, 2; 3, 4; 5, 6; 7 :: 3 ∈ A 이고 3 ∈ B, 7은 어디에도 없다 // 3 ∈ A and 3 ∈ B; 7 is in neither
- 원소인지 물으면 ∈, 전부 들어 있는지 물으면 ⊂ // Ask “is it a member?” with ∈; “are all inside?” with ⊂
- 아무것도 없는 공집합 ∅ 은 모든 집합의 부분집합이에요. // The empty set ∅ is a subset of every set.
- 자기 자신도 부분집합이에요. A ⊂ A // Every set is a subset of itself: A ⊂ A
= 서로 같은 집합 // Equal sets
$ A ⊂ B 이고 B ⊂ A → A = B // A ⊂ B and B ⊂ A → A = B
+ 순서를 바꾸거나 같은 원소를 두 번 써도 같은 집합이에요. 있느냐 없느냐만 중요하니까요. // Reordering or repeating elements changes nothing: only being in or out counts.
? "10보다 작은 소수의 모임"의 원소는? // List the elements of “primes below 10”.
> 2부터 9까지 하나씩 확인 || check 2 to 9 one by one :: 4, 6, 8, 9는 나누어떨어진다 // 4, 6, 8, 9 have other divisors
> 2, 3, 5, 7
? "맛있는 과일의 모임"은 집합일까요? // Is “tasty fruit” a set?
> 맛있다는 기준이 사람마다 다르다 || people disagree on tasty
> 집합이 아니다 || Not a set
? A의 원소가 1, 2, 3 이고 B는 A의 두 원소의 합(같은 원소 두 번 가능)의 집합입니다. B의 원소의 개수는? // A has elements 1, 2, 3 and B is the set of sums of two elements of A (repeats allowed). How many elements has B?
@ tb; +,1,2,3/1,2,3,4/2,3,4,5/3,4,5,6
> 나오는 합: 2, 3, 4, 5, 6 || the sums: 2, 3, 4, 5, 6 :: 같은 값은 한 번만 // Count each value once
> 5
? A의 원소가 1, a + 2 이고 B의 원소가 1, 4, a 입니다. A ⊂ B 일 때 a의 값은? // A has elements 1 and a + 2; B has 1, 4 and a. Find a so that A ⊂ B.
> a + 2 는 4 또는 a || a + 2 is 4 or a
> a + 2 = a 는 불가능 → a + 2 = 4 || a + 2 = a is impossible → a + 2 = 4
> a = 2
^ A는 1, 4이고 B는 1, 4, 2. 포함돼요! // A is 1, 4 and B is 1, 4, 2: contained!
! 2 ⊂ A 라고 쓴다 :: 2는 원소이므로 2 ∈ A // Write 2 ⊂ A :: 2 is an element: 2 ∈ A
! 공집합의 원소는 0이다 :: 원소가 하나도 없다 // The empty set contains 0 :: It contains nothing
! 원소 1, 1, 2인 집합의 원소는 3개 :: 같은 것은 한 번만 세어 2개 // The set with 1, 1, 2 has 3 elements :: Repeats count once: 2
& 6의 약수의 집합의 원소는 몇 개? :: 4개 // How many divisors of 6? :: 4
& ∅ ⊂ A는 언제 참? :: 언제나 // When is ∅ ⊂ A true? :: Always
& x^2 = −1인 실수의 집합은? :: ∅ // Real numbers with x^2 = −1? :: ∅
* 기준이 분명해야 집합. 원소는 ∈, 집합은 ⊂. // A set needs a clear rule. ∈ for elements, ⊂ for sets.
# 부분집합의 개수
~ 토핑 10가지인 아이스크림 가게. 넣고 싶은 만큼 넣으면 몇 가지 아이스크림이 될까요? 1024가지! 매일 하나씩 먹어도 거의 3년이에요. // An ice cream shop has 10 toppings, any number allowed. How many different cups? 1024! One a day would last almost three years.
= 넣는다, 안 넣는다 // In or out
$ 원소가 n개 → 부분집합 2^n 개 // n elements → 2^n subsets
@ tb; 1,2,3,부분집합//subset/○,○,○,1 2 3/○,○,×,1 2/○,×,○,1 3/○,×,×,1/×,○,○,2 3/×,○,×,2/×,×,○,3/×,×,×,∅ :: 원소 3개면 2 × 2 × 2 = 8개 // 3 elements: 2 × 2 × 2 = 8
= 조건이 있을 때 // With conditions
% 조건 ; 개수 / 진부분집합 (자기 자신 빼고) ; 2^n − 1 / 특정한 k개를 꼭 포함 ; 2^(n − k) / 특정한 k개를 꼭 빼기 ; 2^(n − k) / 원소가 꼭 r개 ; nCr / 특정한 k개 중 적어도 하나 포함 ; 2^n − 2^(n − k) // condition ; count / proper subsets, not itself ; 2^n − 1 / must contain k given ones ; 2^(n − k) / must avoid k given ones ; 2^(n − k) / exactly r elements ; nCr / at least one of k given ones ; 2^n − 2^(n − k)
= 사이에 낀 집합 // Sets in between
- A ⊂ X ⊂ B 에서 A의 원소는 꼭 들어가요. // In A ⊂ X ⊂ B, everything in A is in.
- B 밖의 원소는 꼭 빠져요. // Everything outside B is out.
- 남은 n(B) − n(A) 개만 자유예요. // Only the remaining n(B) − n(A) are free.
? 원소가 4개인 집합의 부분집합의 개수는? // How many subsets has a set of 4 elements?
> 2 × 2 × 2 × 2 :: 원소마다 2가지 // 2 choices each
> 2^4 = 16
? 1, 2, 3, 4, 5의 부분집합 중 1을 포함하고 2를 포함하지 않는 것은? // How many subsets of 1, 2, 3, 4, 5 contain 1 but not 2?
> 1과 2는 정해졌다 → 3, 4, 5만 고른다 || 1 and 2 are settled → only 3, 4, 5 are free
> 2^3 = 8
? 진부분집합이 31개인 집합의 원소의 개수는? // A set has 31 proper subsets. How many elements?
> 2^n - 1 = 31 → 2^n = 32
> n = 5
? 1부터 6까지의 부분집합 중 가장 큰 원소가 5인 것은? // How many subsets of 1 to 6 have largest element 5?
> 5는 넣고 6은 뺀다 || 5 is in, 6 is out
> 1, 2, 3, 4는 자유 → 2^4 = 16 || 1, 2, 3, 4 are free → 2^4 = 16
! 공집합을 세지 않는다 :: ∅도 부분집합 // Leave out the empty set :: ∅ is a subset
! 부분집합의 개수는 2 × n :: 2를 n번 곱한 2^n // There are 2 × n subsets :: 2 multiplied n times: 2^n
! 진부분집합에서 ∅도 뺀다 :: 자기 자신만 뺀다 // Remove ∅ for proper subsets :: Remove only the set itself
& ∅의 부분집합은 몇 개? :: 1개 (∅ 자신) // How many subsets has ∅? :: 1, itself
& 원소 6개 중 2개짜리 부분집합은? :: 6C2 = 15 // 2-element subsets of 6? :: 6C2 = 15
& 원소가 하나 늘면 부분집합은? :: 2배가 된다 // One more element? :: Twice the subsets
* 원소마다 2가지 → 2^n. 정해진 원소는 빼고 센다. // Two choices each → 2^n. Leave out the settled ones.
# 집합의 연산
~ 떡볶이를 좋아하는 사람 20명, 튀김을 좋아하는 사람 15명. 합하면 35명? 둘 다 좋아하는 욕심쟁이들이 두 번 세어졌어요! // 20 like tteokbokki and 15 like fritters: 35 people? The greedy ones who like both were counted twice!
= 네 가지 연산 // Four operations
% 기호 ; 뜻 ; 말 / A∪B ; A에 있거나 B에 있다 ; 또는 / A∩B ; 둘 다에 있다 ; 그리고 / A − B ; A에만 있다 ; A이지만 B는 아니다 / Aᶜ ; 전체에서 A를 뺀 것 ; 아니다 // symbol ; meaning ; word / A∪B ; in A or in B ; or / A∩B ; in both ; and / A − B ; only in A ; A but not B / Aᶜ ; everything outside A ; not
@ vn; 1, 2; 3, 4; 5; 6 :: A는 1, 2, 3, 4, B는 3, 4, 5, 전체는 1~6 // A is 1, 2, 3, 4, B is 3, 4, 5, and everything is 1 to 6
= 개수 세기 // Counting
$ n(A∪B) = n(A) + n(B) − n(A∩B)
$ n(A − B) = n(A) − n(A∩B),  n(Aᶜ) = n(U) − n(A)
- 벤 다이어그램을 그려요. // Draw a Venn diagram.
- 겹친 곳부터 써 넣어요. 나머지는 빼면 나와요. // Fill in the overlap first; the rest follow by subtracting.
- 밖에 있는 사람도 잊지 마세요. // Remember those outside.
= 드모르간의 법칙 // De Morgan’s laws
$ (A∪B)ᶜ = Aᶜ∩Bᶜ,  (A∩B)ᶜ = Aᶜ∪Bᶜ
+ "아니다"가 괄호 안으로 들어가면 "또는"과 "그리고"가 서로 바뀌어요. // When “not” enters the bracket, “or” and “and” change places.
? A는 1, 2, 3, 4, B는 3, 4, 5일 때 A ∩ B는? // A is 1, 2, 3, 4 and B is 3, 4, 5. Find A ∩ B.
> A의 원소를 하나씩 B에서 찾는다 || look for each element of A in B
> 3, 4
? n(A) = 18, n(B) = 15, n(A ∩ B) = 7 일 때 n(A ∪ B)는? // If n(A) = 18, n(B) = 15 and n(A ∩ B) = 7, find n(A ∪ B).
@ vn; 11; 7; 8
> 18 + 15 - 7
> 26
? 40명 중 개를 기르는 사람 20명, 고양이 14명, 둘 다 없는 사람 11명입니다. 둘 다 기르는 사람은? // Of 40 people, 20 have a dog, 14 a cat and 11 neither. How many have both?
> 하나라도 기른다: 40 - 11 = 29 || have at least one: 40 - 11 = 29
> 29 = 20 + 14 - x → x = 5
> 5
? 30명 중 수학을 좋아하는 사람 22명, 영어를 좋아하는 사람 17명입니다. 둘 다 좋아하는 사람 수의 최댓값과 최솟값은? // Of 30 people, 22 like maths and 17 like English. Find the largest and smallest number liking both.
> 가장 많을 때: 영어 17명이 모두 수학도 → 17 || most: all 17 also like maths → 17
> 가장 적을 때: 모두가 하나는 좋아한다 → 22 + 17 - 30 = 9 || least: everyone likes at least one → 22 + 17 - 30 = 9
> 최댓값 17, 최솟값 9 || largest 17, smallest 9
! n(A∪B) = n(A) + n(B) :: 겹친 만큼 뺀다 // n(A∪B) = n(A) + n(B) :: Subtract the overlap
! (A∪B)ᶜ = Aᶜ∪Bᶜ :: ∪가 ∩로 바뀐다 // (A∪B)ᶜ = Aᶜ∪Bᶜ :: ∪ turns into ∩
! A − B = B − A :: A에만 있는 것과 B에만 있는 것은 다르다 // A − B = B − A :: Only in A is not only in B
& A ⊂ B이면 A∩B는? :: A // A ⊂ B. A∩B? :: A
& A∩Aᶜ는? :: ∅ // A∩Aᶜ? :: ∅
& n(U) = 20, n(A∪B) = 14이면 밖에는? :: 6 // n(U) = 20, n(A∪B) = 14. Outside? :: 6
* 또는은 ∪, 그리고는 ∩. 합집합은 겹친 것을 한 번 뺀다. // Or is ∪, and is ∩. For a union take the overlap away once.
# 명제와 조건
~ "모든 까마귀는 검다." 흰 까마귀 한 마리만 찾으면 이 말은 와르르! 수학에서는 예외 한 개가 큰소리 한마디를 무너뜨려요. // “All crows are black.” Find one white crow and it collapses! In maths a single exception brings down a grand claim.
= 명제와 조건의 차이 // Statement or condition?
% 문장 ; 무엇? / 2는 소수이다 ; 참인 명제 / 3 + 4 = 8 ; 거짓인 명제 / x는 짝수이다 ; 조건 (x에 따라 달라진다) / 수학은 재미있다 ; 명제가 아니다 // sentence ; what is it? / 2 is prime ; a true statement / 3 + 4 = 8 ; a false statement / x is even ; a condition, depending on x / maths is fun ; not a statement
= p → q 를 그림으로 // p → q as a picture
$ p → q 가 참 ⇄ P ⊂ Q // p → q is true ⇄ P ⊂ Q
@ nl; 0; 12; 1; c4; c8; c12; t4:4의 배수//multiples of 4 :: 4의 배수는 모두 짝수 안에 들어 있다 → "4의 배수이면 2의 배수" 는 참 // Every multiple of 4 lies among the evens → “a multiple of 4 is a multiple of 2” is true
- p를 만족하는 것들의 모임 P를 구해요. // Find P, the set where p holds.
- q를 만족하는 것들의 모임 Q를 구해요. // Find Q likewise.
- P가 Q 안에 쏙 들어가면 참, 삐져나온 것이 있으면 그것이 반례예요. // If P fits inside Q it is true; anything sticking out is a counterexample.
= 부정하기 // Negating
% 원래 말 ; 부정 / x = 3 ; x ≠ 3 / x > 5 ; x ≤ 5 / 그리고 ; 또는 / 모든 … 이다 ; 어떤 … 은 아니다 / 어떤 … 이다 ; 모든 … 이 아니다 // original ; negation / x = 3 ; x ≠ 3 / x > 5 ; x ≤ 5 / and ; or / all … are ; some … are not / some … are ; no … are
? "x가 4의 배수이면 x는 2의 배수이다"는 참일까요? // Is “if x is a multiple of 4 then x is a multiple of 2” true?
> x = 4k = 2 × 2k :: k는 정수 // k is an integer
> 언제나 2의 배수 → 참 || always a multiple of 2 → True
? "x^2 = 9 이면 x = 3 이다"의 반례는? // Give a counterexample to “if x^2 = 9 then x = 3”.
> x^2 = 9 → x = 3 또는 x = -3 || x^2 = 9 → x = 3 or x = -3
> x = -3
? "모든 학생은 안경을 썼다"의 부정은? // Negate “all students wear glasses”.
> 안경을 안 쓴 학생이 한 명만 있어도 깨진다 || one student without glasses breaks it
> 어떤 학생은 안경을 쓰지 않았다 || Some student does not wear glasses
? "a ≤ x ≤ a + 1 이면 0 ≤ x ≤ 4 이다"가 참이 되는 a의 범위는? // For which a is “if a ≤ x ≤ a + 1 then 0 ≤ x ≤ 4” true?
> P가 Q 안에 있어야 한다 || P must fit inside Q
> a ≥ 0,  a + 1 ≤ 4
> 0 ≤ a ≤ 3
! "모든 …이다"의 부정은 "모든 …이 아니다" :: "어떤 …은 아니다" // Negate “all are” as “none are” :: “Some are not”
! 맞는 예 하나로 참이라고 한다 :: 참은 모두 확인, 거짓은 반례 하나 // One example proves it true :: Truth needs all cases; falsity needs one counterexample
! x > 5 의 부정은 x < 5 :: 5도 들어가 x ≤ 5 // Negate x > 5 as x < 5 :: 5 counts too: x ≤ 5
& "소수는 모두 홀수이다"의 반례는? :: 2 // Counterexample to “all primes are odd”? :: 2
& "x > 0이고 y > 0"의 부정은? :: x ≤ 0 또는 y ≤ 0 // Negate “x > 0 and y > 0”? :: x ≤ 0 or y ≤ 0
& "x > 3이면 x > 1"은? :: 참 // “If x > 3 then x > 1”? :: True
* P가 Q 안에 있으면 참. 반례 하나면 거짓. // P inside Q: true. One counterexample: false.
# 역, 대우, 필요충분조건
~ 부산에 있으면 한국에 있다. 맞죠? 그럼 한국에 있으면 부산에 있다? 땡! 하지만 "한국에 없으면 부산에도 없다"는? 딩동댕! 이것이 대우의 힘이에요. // In Busan, so in Korea: right. In Korea, so in Busan? Wrong! But “not in Korea, so not in Busan”? Right! That is the power of the contrapositive.
= 네 형제 // Four relatives
% 이름 ; 모양 ; 참·거짓 / 명제 ; p → q ; 기준 / 역 ; q → p ; 다를 수 있다 / 이 ; ~p → ~q ; 역과 늘 같다 / 대우 ; ~q → ~p ; 명제와 늘 같다 // name ; form ; truth / statement ; p → q ; the reference / converse ; q → p ; may differ / inverse ; ~p → ~q ; same as the converse / contrapositive ; ~q → ~p ; same as the statement
= 필요와 충분 // Necessary and sufficient
@ bar; 2:Q; 2:P; 2:Q :: 작은 집합 P 쪽이 충분조건, 큰 집합 Q 쪽이 필요조건 // The smaller set P is sufficient, the larger Q necessary
- p → q 가 참이면 p는 충분조건 (화살을 쏘는 쪽) // p → q true: p is sufficient (it shoots the arrow)
- 화살을 맞는 q는 필요조건 // q, which is hit, is necessary
- 양쪽 다 참이면 필요충분조건, p ⇄ q // Both ways true: necessary and sufficient, p ⇄ q
= 돌아서 증명하기 // Proofs the other way round
% 방법 ; 어떻게 / 대우를 이용 ; ~q 라고 하고 ~p 를 보인다 / 귀류법 ; 결론이 거짓이라 하고 모순을 찾는다 // method ; how / contrapositive ; assume ~q, show ~p / contradiction ; assume the conclusion false, find a contradiction
? "비가 오면 땅이 젖는다"의 대우는? // Give the contrapositive of “if it rains, the ground gets wet”.
> 순서를 바꾸고 둘 다 부정한다 || swap and negate both
> 땅이 젖지 않았으면 비가 오지 않았다 || If the ground is not wet, it did not rain
? x = 2 는 x^2 = 4 이기 위한 어떤 조건일까요? // What kind of condition is x = 2 for x^2 = 4?
> x = 2 → x^2 = 4 : 참 || x = 2 → x^2 = 4 : true
> x^2 = 4 → x = 2 : 거짓 (x = -2) || x^2 = 4 → x = 2 : false (x = -2)
> 충분조건 || Sufficient
? "두 자연수의 곱이 홀수이면 두 수 모두 홀수이다"를 대우로 증명하세요. // Prove by contrapositive: if a product of two natural numbers is odd, both are odd.
> 대우: 하나라도 짝수이면 곱은 짝수 || contrapositive: if either is even, the product is even
> a = 2k → ab = 2(kb) :: 짝수인 쪽을 a라고 하자 // Let a be the even one
> 짝수 → 대우가 참이므로 명제도 참 || even → the contrapositive is true, so the statement is too
? √(2) 가 무리수임을 귀류법으로 보이세요. // Show by contradiction that √(2) is irrational.
> √(2) = {n|m} (기약분수)라고 하자 || suppose √(2) = {n|m} in lowest terms
> 2m^2 = n^2 → n은 짝수, n = 2k || 2m^2 = n^2 → n is even, n = 2k
> 2m^2 = 4k^2 → m^2 = 2k^2 → m도 짝수 || 2m^2 = 4k^2 → m^2 = 2k^2 → m is even too
> 둘 다 짝수면 기약분수가 아니다 → 모순! || both even means not in lowest terms → contradiction!
! 역도 참이라고 생각한다 :: 따로 확인해야 한다 // Assume the converse is true :: Check it separately
! 대우를 ~p → ~q 라고 쓴다 :: 순서도 바꾼다. ~q → ~p // Write ~p → ~q :: Swap as well: ~q → ~p
! 화살을 맞는 쪽이 충분조건 :: 쏘는 쪽이 충분조건 // The target of the arrow is sufficient :: The shooter is
& 정사각형이면 직사각형이다. 정사각형은? :: 충분조건 // Square, so rectangle: being a square is? :: Sufficient
& ab = 0은 a = 0이기 위한? :: 필요조건 // ab = 0 is what for a = 0? :: Necessary
& 명제가 거짓이면 대우는? :: 거짓 // The statement is false. Its contrapositive? :: False
* 대우는 늘 같이 간다. 쏘는 쪽이 충분, 맞는 쪽이 필요. // The contrapositive always agrees. Shooter sufficient, target necessary.
# 절대부등식
~ 끈 20 cm로 가장 넓은 밭을 만들려면? 길쭉한 밭, 납작한 밭, … 정답은 정사각형! 왜 그런지 한 줄로 증명하는 부등식이 있어요. // You have 20 cm of string. Which rectangle holds the most? Long? Flat? The square! One line of inequality proves it.
= 언제나 참인 부등식 // Always-true inequalities
$ a^2 ≥ 0 → (a − b)^2 ≥ 0 → a^2 + b^2 ≥ 2ab
+ 거의 모든 절대부등식의 비밀은 "실수의 제곱은 0 이상"이에요. // The secret behind nearly all of them: a real square is never negative.
= 산술평균과 기하평균 // Arithmetic and geometric means
$ a > 0, b > 0 → {a + b|2} ≥ √(ab)
@ gr; 0,10.5,0,12; H9; P1,0; p3,3,(3,3) :: 파랑 {9|x} 와 빨강 x : 만나는 x = 3 에서 합이 가장 작다 // Blue {9|x} and red x: the sum is least where they meet, x = 3
- 두 수가 모두 양수인지 확인해요. // Check that both are positive.
- 곱이 일정하면 합의 최솟값, 합이 일정하면 곱의 최댓값! // Fixed product: least sum. Fixed sum: greatest product.
- 등호가 되는 a = b 인 값이 정말 있는지 확인해요. // Check that a = b really can happen.
= 증명하는 두 방법 // Two ways to prove
% 방법 ; 이럴 때 / A − B ≥ 0 을 보인다 ; 다항식일 때 / A^2 − B^2 ≥ 0 을 보인다 ; 루트나 절댓값이 있을 때 (둘 다 0 이상) // method ; when / show A − B ≥ 0 ; polynomials / show A^2 − B^2 ≥ 0 ; roots or absolute values, both not negative
? a^2 + b^2 ≥ 2ab 인 까닭은? // Why is a^2 + b^2 ≥ 2ab?
> a^2 + b^2 - 2ab = (a - b)^2
> (a - b)^2 ≥ 0 :: 등호는 a = b // Equal when a = b
? x > 0 일 때 x + {9|x} 의 최솟값은? // For x > 0, find the minimum of x + {9|x}.
> x + {9|x} ≥ 2√(9) :: 곱이 x × {9|x} = 9 로 일정 // The product x × {9|x} = 9 is fixed
> 최솟값 6 (x = 3 일 때) || minimum 6 (at x = 3)
? 길이 20인 끈으로 만든 직사각형의 넓이의 최댓값은? // Find the greatest area of a rectangle made from a string of length 20.
> a + b = 10
> √(ab) ≤ {10|2} = 5
> ab ≤ 25 :: a = b = 5, 정사각형 // a = b = 5, a square
? x > 1 일 때 x + {4|x − 1} 의 최솟값은? // For x > 1, find the minimum of x + {4|x − 1}.
> (x - 1) + {4|x − 1} + 1 :: 곱이 일정하도록 1을 빼고 더한다 // Subtract and add 1 so the product is fixed
> ≥ 2√(4) + 1 = 5
> 최솟값 5 (x = 3) || minimum 5 (at x = 3)
! 음수에도 산술·기하평균을 쓴다 :: 두 수가 모두 양수일 때만 // Use the means with negatives :: Both must be positive
! (x + {1|x})(y + {4|y}) 처럼 등호 조건이 다른 것을 이어 쓴다 :: 등호가 동시에 되는지 확인 // Chain inequalities with different equality cases :: They must hold at once
! a^2 + b^2 > 2ab 라고 쓴다 :: a = b 이면 같으므로 ≥ // Write a^2 + b^2 > 2ab :: They can be equal, so ≥
& a, b > 0, ab = 16이면 a + b의 최솟값은? :: 8 // a, b > 0, ab = 16. Least a + b? :: 8
& x^2 + 2x + 3 > 0은 언제나 참? :: 참, (x + 1)^2 + 2 // Is x^2 + 2x + 3 > 0 always true? :: Yes: (x + 1)^2 + 2
& a + b = 6 (양수)이면 ab의 최댓값은? :: 9 // a + b = 6, positive. Greatest ab? :: 9
* 제곱은 0 이상. 양수 둘은 {a + b|2} ≥ √(ab), 등호는 a = b. // Squares are never negative. For positives {a + b|2} ≥ √(ab), equal when a = b.`;

  W.h1u7 = `
# 함수의 종류
~ 자판기를 생각해 봐요. 버튼 하나에 음료 하나. 콜라 버튼을 눌렀는데 콜라가 나왔다 사이다가 나왔다 하면 고장! 함수도 x 하나에 y가 딱 하나예요. // Think of a drinks machine: one button, one drink. If the cola button sometimes gives lemonade, it is broken! A function gives exactly one y for each x.
= 함수의 이름들 // Kinds of functions
% 종류 ; 뜻 ; 자판기로 말하면 / 일대일함수 ; x가 다르면 y도 다르다 ; 버튼마다 다른 음료 / 일대일대응 ; 일대일 + 치역 = 공역 ; 안 팔리는 음료도 없다 / 항등함수 ; f(x) = x ; 넣은 것이 그대로 나온다 / 상수함수 ; f(x) = c ; 무엇을 눌러도 물 // kind ; meaning ; as a machine / one-to-one ; different x, different y ; each button a different drink / bijection ; one-to-one and range = codomain ; no drink left without a button / identity ; f(x) = x ; you get back what you put in / constant ; f(x) = c ; water whatever you press
= 그래프로 가려내기 // Testing with the graph
@ gr; -3,3,-1,6; P1,0,0; Y4; p-2,4; p2,4 :: 가로선이 두 번 만나면 일대일이 아니다 // A horizontal line meeting it twice: not one-to-one
- 세로선을 그어 한 번씩만 만나면 함수예요. // Vertical lines meet it once each: it is a function.
- 가로선까지 많아야 한 번 만나면 일대일이에요. // Horizontal lines meet it at most once: one-to-one.
= 함수의 개수 // Counting functions
% 원소 m개 → n개 ; 개수 / 함수 ; n^m / 일대일함수 ; nPm / 일대일대응 (m = n) ; n! / 상수함수 ; n // m elements → n elements ; how many / functions ; n^m / one-to-one ; nPm / bijections (m = n) ; n! / constant ; n
? y = x^2 은 일대일함수일까요? // Is y = x^2 one-to-one?
> f(2) = 4,  f(-2) = 4 :: 다른 x가 같은 y로 // Different x, same y
> 아니다 || No
? 원소 3개에서 원소 3개로 가는 일대일대응의 개수는? // How many bijections are there from 3 elements to 3?
> 첫째 3가지, 둘째 2가지, 셋째 1가지 || 3 for the first, 2 for the second, 1 for the third
> 3 × 2 × 1 = 6
? 원소 2개에서 원소 3개로 가는 함수의 개수는? // How many functions are there from 2 elements to 3?
> 원소마다 3가지 || 3 choices each
> 3 × 3 = 9
? f(x) = ax + b 가 0 ≤ x ≤ 2 에서 1 ≤ y ≤ 5 로 가는 일대일대응일 때 a, b는? (a > 0) // f(x) = ax + b is a bijection from 0 ≤ x ≤ 2 to 1 ≤ y ≤ 5 with a > 0. Find a and b.
> a > 0 → f(0) = 1, f(2) = 5 :: 늘어나므로 끝은 끝으로 // It increases, so ends go to ends
> b = 1,  2a + 1 = 5
> a = 2, b = 1
! 같은 y가 두 번 나오면 함수가 아니다 :: 함수이다. 일대일이 아닐 뿐 // A repeated y means not a function :: It is one, just not one-to-one
! 2개 → 3개의 함수는 2^3개 :: 원소마다 3가지라 3^2 // Functions from 2 to 3 elements: 2^3 :: 3 choices each: 3^2
! 일대일함수면 일대일대응 :: 치역 = 공역까지 확인 // One-to-one means bijection :: Range must equal codomain too
& y = x^3은 일대일함수? :: 그렇다 // Is y = x^3 one-to-one? :: Yes
& 원소 4개에서 자신으로 가는 상수함수는? :: 4개 // Constant functions from 4 elements to themselves? :: 4
& f(x) = 5의 치역은? :: 5 하나 // Range of f(x) = 5? :: Just 5
* x 하나에 y 하나면 함수, 가로선이 한 번만 만나면 일대일. // One y per x: function. Horizontal lines meet once: one-to-one.
# 합성함수
~ 빵 → 토스터 → 잼 바르기. 순서를 바꿔 잼부터 바르고 토스터에 넣으면? 대참사! 합성함수도 순서가 생명이에요. // Bread → toaster → jam. Jam first and then the toaster? Disaster! With composite functions, order is everything.
= 이어 붙인 기계 // Machines in a row
$ (g∘f)(x) = g(f(x))
@ bar; 1:x; 1:f; 1:f(x); 1:g; 1:g(f(x)) :: x가 f를 먼저, g를 나중에 지난다 // x goes through f first, then g
+ 기호는 g∘f 지만 x에 가까운 f가 먼저 일해요. 옷장에서 몸에 가까운 옷부터 입는 것과 같아요. // The symbol is g∘f, but f, the one nearer x, works first, just as you put on the layer nearest your skin first.
= 지켜지는 법칙 // What holds
% 법칙 ; 참? / f∘g = g∘f ; 보통 아니다 / (f∘g)∘h = f∘(g∘h) ; 참 / f∘I = I∘f = f (I는 항등함수) ; 참 // law ; true? / f∘g = g∘f ; usually not / (f∘g)∘h = f∘(g∘h) ; yes / f∘I = I∘f = f, with I the identity ; yes
= 안쪽을 알고 바깥을 찾기 // Finding the outer function
- f(x) = t 라고 놓아요. // Let f(x) = t.
- x를 t로 나타내요. // Write x in terms of t.
- 식에 넣어 g(t)를 구하고, t를 x로 바꿔 써요. // Substitute to get g(t), then rename t as x.
? f(x) = 2x + 1, g(x) = x^2 일 때 (f∘g)(3)은? // For f(x) = 2x + 1 and g(x) = x^2, find (f∘g)(3).
> g(3) = 9
> f(9) = 19
? 위에서 (g∘f)(3)은? // Now find (g∘f)(3).
> f(3) = 7
> g(7) = 49 :: 19와 다르다! // Not 19!
? f(x) = x + 2, (g∘f)(x) = 3x + 1 일 때 g(x)는? // f(x) = x + 2 and (g∘f)(x) = 3x + 1. Find g(x).
> g(x + 2) = 3x + 1
> t = x + 2 → x = t - 2
> g(t) = 3(t - 2) + 1 = 3t - 5
> g(x) = 3x - 5
? f(x) = {1|1 − x} 일 때 f를 100번 합성한 함수의 x = 3 에서의 값은? // f(x) = {1|1 − x}. Apply f 100 times starting from 3.
> f(3) = -{1|2},  f(-{1|2}) = {2|3},  f({2|3}) = 3 :: 세 번이면 제자리! // Back after three!
> 100 = 3 × 33 + 1
> f(3) = -{1|2}
! (f∘g)(x) = f(x) × g(x) :: 곱이 아니라 f 안에 g(x)를 넣는다 // (f∘g)(x) = f(x) × g(x) :: Not a product; put g(x) inside f
! g∘f 는 g를 먼저 계산한다 :: x에 가까운 f가 먼저 // In g∘f do g first :: f, nearer x, comes first
! f∘g 와 g∘f 를 같다고 본다 :: 값을 넣어 확인 // Treat f∘g and g∘f as equal :: Test with a number
& f(x) = x + 1이면 (f∘f)(x)는? :: x + 2 // f(x) = x + 1. (f∘f)(x)? :: x + 2
& f(x) = 2x, g(x) = x − 3이면 (g∘f)(5)는? :: 7 // f(x) = 2x, g(x) = x − 3. (g∘f)(5)? :: 7
& f(x) = −x이면 (f∘f)(x)는? :: x // f(x) = −x. (f∘f)(x)? :: x
* 안쪽부터 차례로. g∘f 는 f 먼저. // Work from the inside. In g∘f, f goes first.
# 역함수
~ 암호를 거는 기계가 있으면 푸는 기계도 있어야죠. "2를 곱하고 6을 빼라"를 풀려면? 거꾸로, "6을 더하고 2로 나눠라"! // A machine that locks a message needs one that unlocks it. To undo “times 2, minus 6”: backwards, “plus 6, divided by 2”!
= 되돌리는 기계 // The undoing machine
$ f(a) = b ⇄ f^(−1)(b) = a
+ 두 개의 x가 같은 y로 가면 어디로 돌아가야 할지 몰라요. 그래서 일대일대응일 때만 역함수가 있어요. // If two x’s go to one y, the way back is unclear. So only bijections have inverses.
= 구하는 순서 // How to find it
- 일대일대응인지 확인해요. // Check that it is a bijection.
- x에 대해 풀어요. x = … // Solve for x.
- x와 y를 바꿔 써요. // Swap x and y.
- f의 치역이 역함수의 정의역이 돼요. // The range of f becomes the domain of the inverse.
= 거울에 비친 그래프 // Mirror-image graphs
@ gr; -7,8,-7,7; =; P2,-6; P0.5,3; P1,0; p6,6,(6,6) :: 파랑 y = 2x − 6, 빨강 y = {1|2}x + 3, 초록 거울 y = x // Blue y = 2x − 6, red y = {1|2}x + 3, green mirror y = x
% 성질 ; 식 / 두 번 되돌리면 ; 역함수의 역함수는 f / 되돌리면 제자리 ; f^(−1)(f(x)) = x / 합성의 역함수 ; (g∘f)^(−1) = f^(−1)∘g^(−1) // property ; formula / undo twice ; the inverse of the inverse is f / undoing returns ; f^(−1)(f(x)) = x / inverse of a composite ; (g∘f)^(−1) = f^(−1)∘g^(−1)
? y = 2x − 6 의 역함수는? // Find the inverse of y = 2x − 6.
> x = {1|2}y + 3 :: x에 대해 푼다 // Solve for x
> y = {1|2}x + 3
? f(x) = 3x + a 이고 f의 역함수에 7을 넣으면 2일 때 a는? // f(x) = 3x + a and its inverse takes 7 to 2. Find a.
> f(2) = 7 :: 역함수를 구할 필요가 없다 // No need to find the inverse
> 6 + a = 7 → a = 1
? f(x) = x^2 (x ≥ 0)의 역함수에 25를 넣으면? // f(x) = x^2 for x ≥ 0. What does the inverse give at 25?
> x^2 = 25,  x ≥ 0
> 5
? f(x) = x^2 − 2x (x ≥ 1)와 그 역함수의 그래프의 교점은? // Where do f(x) = x^2 − 2x (x ≥ 1) and its inverse meet?
> 늘어나는 함수이므로 교점은 y = x 위 || f increases, so they meet on y = x
> x^2 - 2x = x → x^2 - 3x = 0 → x = 0, 3
> x ≥ 1 → (3, 3)
! f^(−1)(x) = {1|f(x)} :: 되돌리는 함수이지 분수가 아니다 // f^(−1)(x) = {1|f(x)} :: It undoes f; it is not a fraction
! y = x^2 의 역함수는 y = √(x) :: x ≥ 0 으로 정의역을 좁혀야 한다 // The inverse of y = x^2 is y = √(x) :: Only after limiting x ≥ 0
! (g∘f)^(−1) = g^(−1)∘f^(−1) :: 순서가 뒤집힌다 // (g∘f)^(−1) = g^(−1)∘f^(−1) :: The order reverses
& f(4) = 9이면 f^(−1)(9)는? :: 4 // f(4) = 9. f^(−1)(9)? :: 4
& y = x + 5의 역함수는? :: y = x − 5 // Inverse of y = x + 5? :: y = x − 5
& y = {1|x}의 역함수는? :: 자기 자신 // Inverse of y = {1|x}? :: Itself
* x에 대해 풀고 x와 y를 바꾼다. 그래프는 y = x 에 대칭. // Solve for x and swap. The graphs mirror in y = x.
# 유리함수
~ 피자 한 판을 x명이 나누면 한 사람 몫은 {1|x}. 사람이 아무리 많아져도 몫은 0이 되지 않아요. 0에 끝없이 다가가기만 할 뿐! // Share one pizza among x people and each gets {1|x}. However many come, the share never reaches 0. It just creeps closer for ever!
= 기본 모양 // The basic shape
$ y = {k|x} → y = {k|x − p} + q
@ gr; -4,6,-3,9; H2,1,3; V1; Y3 :: y = {2|x − 1} + 3 의 점근선은 x = 1, y = 3 // y = {2|x − 1} + 3 has asymptotes x = 1 and y = 3
% k ; 그래프가 있는 곳 (점근선이 만든 네 방) / k > 0 ; 오른쪽 위와 왼쪽 아래 / k < 0 ; 왼쪽 위와 오른쪽 아래 / ∣k∣가 크다 ; 점근선의 교점에서 멀어진다 // k ; where it lies, in the four rooms made by the asymptotes / k > 0 ; upper right and lower left / k < 0 ; upper left and lower right / larger ∣k∣ ; farther from the crossing point
= 표준형으로 고치기 // Changing to standard form
- 분자에 분모와 같은 덩어리를 만들어요. // Make a copy of the denominator in the numerator.
- 남는 수를 맞춰 더하거나 빼요. // Fix the leftover number.
- 두 분수로 나누면 완성! // Split into two fractions.
$ {ax + b|cx + d} 의 점근선: x = −{d|c}, y = {a|c} // asymptotes of {ax + b|cx + d}: x = −{d|c}, y = {a|c}
= 대칭 // Symmetry
+ 점근선의 교점 (p, q)에 대해 점대칭이고, 그 점을 지나는 기울기 1과 −1인 직선에 대해서도 대칭이에요. // It is symmetric about the crossing point (p, q), and in the lines of slope 1 and −1 through it.
? y = {2|x − 1} + 3 의 점근선은? // Find the asymptotes of y = {2|x − 1} + 3.
> x - 1 = 0 → x = 1 :: 분모가 0이 되는 곳 // Where the denominator is 0
> y = 3 :: 분수가 0에 가까워진다 // The fraction tends to 0
> x = 1, y = 3
? y = {3x + 1|x − 2} 를 바꾸면? // Rewrite y = {3x + 1|x − 2}.
> 3x + 1 = 3(x - 2) + 7
> y = {7|x − 2} + 3
? y = {ax + 1|x + b} 의 점근선이 x = −2, y = 4 일 때 a, b는? // y = {ax + 1|x + b} has asymptotes x = −2 and y = 4. Find a and b.
> x = -b = -2 → b = 2
> y = a → a = 4 :: x의 계수의 비 // The ratio of the x-coefficients
> a = 4, b = 2
? 2 ≤ x ≤ 4 에서 y = {2x + 1|x − 1} 의 최댓값과 최솟값은? // Find the maximum and minimum of y = {2x + 1|x − 1} for 2 ≤ x ≤ 4.
> y = {3|x − 1} + 2 :: k = 3 > 0, 점근선의 오른쪽에서 줄어든다 // k = 3 > 0, so it falls to the right of the asymptote
> x = 2 → 5,  x = 4 → 3
> 최댓값 5, 최솟값 3 || maximum 5, minimum 3
! 점근선 x = −1 (y = {2|x − 1}) :: 분모를 0으로 만드는 x = 1 // Asymptote x = −1 for y = {2|x − 1} :: x = 1 makes the denominator 0
! 약분할 수 있는데 그대로 그린다 :: {x^2 − 1|x − 1} 은 구멍 뚫린 직선 x + 1 // Ignore cancelling :: {x^2 − 1|x − 1} is the line x + 1 with a hole
! y = {2x + 1|x − 1} 의 가로 점근선은 y = 0 :: 계수의 비 2 // The horizontal asymptote of y = {2x + 1|x − 1} is y = 0 :: The ratio of coefficients, 2
& y = −{1|x}가 지나는 사분면은? :: 2, 4 // Quadrants of y = −{1|x}? :: 2 and 4
& y = {1|x + 3}의 점근선은? :: x = −3, y = 0 // Asymptotes of y = {1|x + 3}? :: x = −3, y = 0
& y = {5x|x + 1}의 대칭의 중심은? :: (−1, 5) // Centre of y = {5x|x + 1}? :: (−1, 5)
* y = {k|x − p} + q 로 고치면 점근선 x = p, y = q 가 보인다. // In the form y = {k|x − p} + q you read off x = p and y = q.
# 무리함수
~ 놀이공원에서 자유 낙하! 떨어진 거리가 4배가 되어도 걸린 시간은 2배뿐. 시간은 √(거리)를 따라가거든요. 처음엔 빠르게, 점점 느리게 자라는 곡선이에요. // On a drop ride, falling four times as far takes only twice as long, since time follows √(distance). It is a curve that rises fast, then ever more slowly.
= 시작점과 방향 // Start and direction
$ y = √(a(x − p)) + q → (p, q) 에서 시작 // y = √(a(x − p)) + q → starts at (p, q)
@ gr; -1,10,-0.8,5; R1,2,1; p2,1,(2,1) :: y = √(x − 2) + 1 : (2, 1)에서 시작해 오른쪽 위로 // y = √(x − 2) + 1 starts at (2, 1) and goes up to the right
% 식 ; 뻗는 방향 / y = √(x) ; 오른쪽 위 / y = √(−x) ; 왼쪽 위 / y = −√(x) ; 오른쪽 아래 / y = −√(−x) ; 왼쪽 아래 // equation ; direction / y = √(x) ; right and up / y = √(−x) ; left and up / y = −√(x) ; right and down / y = −√(−x) ; left and down
= 정의역과 치역 // Domain and range
- √ 안 ≥ 0 을 풀면 정의역 // Inside ≥ 0 gives the domain
- √ 앞이 +면 y ≥ q, −면 y ≤ q // With + in front y ≥ q; with −, y ≤ q
- x의 계수가 1이 아니면 먼저 묶어요. 2x − 6 = 2(x − 3) // Factor first if x has a coefficient: 2x − 6 = 2(x − 3)
= 무리방정식의 함정 // The trap in root equations
+ 양쪽을 제곱하면 가짜 답이 끼어들 수 있어요. −3 ≠ 3 이지만 제곱하면 같아지니까요. 꼭 처음 식에 넣어 확인! // Squaring can let in false answers, as −3 ≠ 3 but their squares agree. Always check in the original!
? y = √(x − 2) + 1 의 정의역과 치역은? // Find the domain and range of y = √(x − 2) + 1.
> x - 2 ≥ 0 → x ≥ 2
> √ ≥ 0 → y ≥ 1
> x ≥ 2, y ≥ 1
? y = √(2x − 6) 의 시작점은? // Where does y = √(2x − 6) start?
> 2x - 6 = 2(x - 3)
> (3, 0)
? √(x + 3) = x − 3 을 푸세요. // Solve √(x + 3) = x − 3.
> x + 3 = x^2 - 6x + 9 :: 양쪽을 제곱 // Square both sides
> x^2 - 7x + 6 = 0 → x = 1, 6
> x = 1: √(4) = 2, 1 - 3 = -2 → 가짜 || x = 1: √(4) = 2, 1 - 3 = -2 → false
> x = 6 :: √(9) = 3, 6 − 3 = 3
? 직선 y = x + k 와 곡선 y = √(x) 가 두 점에서 만나는 k의 범위는? // For which k does y = x + k meet y = √(x) twice?
@ gr; -0.6,3,-0.5,2.2; R1; P1,0; P1,0.25; p0,0; p0.25,0.5; g1,1
> 접할 때: (x + k)^2 = x → x^2 + (2k - 1)x + k^2 = 0 || tangent: (x + k)^2 = x → x^2 + (2k - 1)x + k^2 = 0
> D = (2k - 1)^2 - 4k^2 = 1 - 4k = 0 → k = {1|4}
> 시작점 (0, 0)을 지날 때 k = 0 || through the start (0, 0): k = 0
> 0 ≤ k < {1|4}
! √(x^2) = x :: x가 음수면 −x. 곧 ∣x∣ // √(x^2) = x :: For negative x it is −x, so ∣x∣
! y = √(2x − 6) 은 6에서 시작 :: 2로 묶어 3 // y = √(2x − 6) starts at 6 :: Factor out 2: it is 3
! 제곱해서 나온 답을 모두 쓴다 :: 처음 식에 넣어 확인 // Keep every answer after squaring :: Check in the original
& y = √(4 − x)의 정의역은? :: x ≤ 4 // Domain of y = √(4 − x)? :: x ≤ 4
& √(x) = −2의 해는? :: 없다 // Solve √(x) = −2? :: No solution
& y = √(x)의 역함수는? :: y = x^2 (x ≥ 0) // Inverse of y = √(x)? :: y = x^2 (x ≥ 0)
* √ 안은 0 이상. 시작점 (p, q)와 방향만 알면 그린다. // Inside √ is not negative. Know the start (p, q) and the direction, and you can draw it.`;
})(typeof window !== 'undefined' ? window : globalThis);
