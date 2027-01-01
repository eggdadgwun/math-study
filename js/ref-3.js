/* 자료실: 도형과 삼각비, 벡터. 형식은 js/ref.js 맨 위에 */
(globalThis.REF = globalThis.REF || []).push(['geo', String.raw`
@trig | 📐 | 삼각비의 표 // Table of sine, cosine and tangent
= g3u5:1,4,5 h2u2:3,6 h3u9:5
> 각을 넣으면 바로 계산하고, 아래 표에서도 찾을 수 있어요. 0°부터 90°까지 1° 간격이에요. // Type an angle for an instant answer, or read the table below. It runs from 0° to 90° in steps of 1°.
* trigtool
* trig

@exact | ⭐ | 특수각의 삼각함수 값 // Exact values for special angles
= g3u5:2,3 h2u2:1,3,4 pc3:1,5 pc4:1 ib2:1,2
| 각~Angle | 0° | 30° | 45° | 60° | 90°
- 라디안~radians | 0 | {π|6} | {π|4} | {π|3} | {π|2}
- sin | 0 | {1|2} | {√(2)|2} | {√(3)|2} | 1
- cos | 1 | {√(3)|2} | {√(2)|2} | {1|2} | 0
- tan | 0 | {√(3)|3} | 1 | √(3) | —
> 외우는 법: sin은 {√(0)|2}, {√(1)|2}, {√(2)|2}, {√(3)|2}, {√(4)|2} 차례이고 cos은 거꾸로예요. // Memory trick: sin goes {√(0)|2}, {√(1)|2}, {√(2)|2}, {√(3)|2}, {√(4)|2} and cos goes backwards.
# 단위원 // Unit circle
> 원 위의 점 (x, y)에서 x = cos θ, y = sin θ 예요. // At each point (x, y) on the circle, x = cos θ and y = sin θ.
* unitcircle
# 한 바퀴의 값 // All the way around
* around
# 사분면의 부호 // Signs by quadrant
| 사분면~Quadrant | sin | cos | tan
- 1 | + | + | +
- 2 | + | − | −
- 3 | − | − | +
- 4 | − | + | −

@trigid | 🧷 | 삼각함수 공식 // Trigonometric identities
= pc3:1,2,3,4,5 h2u2:3,4 h3u6:2 g3u5:1
| 이름~Name | 식~Formula
- 기본 관계~basic | sin^2 θ + cos^2 θ = 1, tan θ = {sin θ|cos θ}
- 나눈 꼴~divided forms | 1 + tan^2 θ = sec^2 θ, 1 + cot^2 θ = csc^2 θ
- 역수~reciprocals | csc θ = {1|sin θ}, sec θ = {1|cos θ}, cot θ = {1|tan θ}
- 사인의 덧셈정리~sum for sine | sin(A ± B) = sin A cos B ± cos A sin B
- 코사인의 덧셈정리~sum for cosine | cos(A ± B) = cos A cos B ∓ sin A sin B
- 탄젠트의 덧셈정리~sum for tangent | tan(A ± B) = {tan A ± tan B|1 ∓ tan A tan B}
- 사인의 배각~double angle, sine | sin 2θ = 2 sin θ cos θ
- 코사인의 배각~double angle, cosine | cos 2θ = cos^2 θ − sin^2 θ = 2cos^2 θ − 1 = 1 − 2sin^2 θ
- 탄젠트의 배각~double angle, tangent | tan 2θ = {2 tan θ|1 − tan^2 θ}
- 제곱을 낮추기~lowering powers | sin^2 θ = {1 − cos 2θ|2}, cos^2 θ = {1 + cos 2θ|2}
- 합성~combining | a sin θ + b cos θ = √(a^2 + b^2) sin(θ + α), cos α = {a|√(a^2 + b^2)}, sin α = {b|√(a^2 + b^2)}
# 각 바꾸기 // Changing the angle
| 각~Angle | sin | cos | tan
- −θ | −sin θ | cos θ | −tan θ
- 90° − θ | cos θ | sin θ | cot θ
- 90° + θ | cos θ | −sin θ | −cot θ
- 180° − θ | sin θ | −cos θ | −tan θ
- 180° + θ | −sin θ | −cos θ | tan θ
- 360° − θ | −sin θ | cos θ | −tan θ
# 역삼각함수 // Inverse functions
| 함수~Function | 넣는 수~Input | 나오는 각~Output
- arcsin x | −1 ≤ x ≤ 1 | −{π|2} ≤ y ≤ {π|2}
- arccos x | −1 ≤ x ≤ 1 | 0 ≤ y ≤ π
- arctan x | 모든 실수~all real | −{π|2} < y < {π|2}
# 삼각방정식의 해 (n은 정수) // Solving equations (n an integer)
| 식~Equation | 한 해가 α일 때 모든 해~All solutions from one solution α
- sin x = k | x = α + 2nπ, x = π − α + 2nπ
- cos x = k | x = ±α + 2nπ
- tan x = k | x = α + nπ

@triglaw | 🔺 | 삼각형 풀기: 사인법칙과 코사인법칙 // Solving triangles: sine and cosine laws
= h2u2:6 g3u5:4,5 g2u6:4
> 각 A의 맞은편 변을 a로 써요. R은 외접원, r는 내접원의 반지름, s = {a + b + c|2} 예요. // Side a is opposite angle A. R is the circumradius, r the inradius and s = {a + b + c|2}.
| 이름~Name | 식~Formula
- 사인법칙~sine law | {a|sin A} = {b|sin B} = {c|sin C} = 2R
- 코사인법칙~cosine law | a^2 = b^2 + c^2 − 2bc cos A
- 각 구하기~to find an angle | cos A = {b^2 + c^2 − a^2|2bc}
- 넓이 (두 변과 끼인각)~area (two sides, angle between) | S = {1|2}ab sin C
- 넓이 (세 변, 헤론의 공식)~area (three sides, Heron) | S = √(s(s − a)(s − b)(s − c))
- 넓이 (내접원)~area (inradius) | S = rs
- 넓이 (외접원)~area (circumradius) | S = {abc|4R}
- 사각형의 넓이 (대각선 p, q와 끼인각 θ)~quadrilateral (diagonals p, q, angle θ) | S = {1|2}pq sin θ
# 무엇을 쓸까 // Which law?
| 아는 것~You know | 쓰는 법칙~Use
- 두 각과 한 변~two angles and a side | 사인법칙~sine law
- 두 변과 끼인각~two sides and the angle between | 코사인법칙~cosine law
- 세 변~three sides | 코사인법칙~cosine law
- 두 변과 끼이지 않은 각~two sides and an angle not between | 사인법칙, 답이 0, 1, 2개일 수 있음~sine law, 0, 1 or 2 answers

@angles | 📎 | 각의 성질 // Angle facts
= g1u6:1,2,3,5 g2u7:4 g1u8:2
| 이름~Name | 크기~Size
- 예각~acute angle | 0° < θ < 90°
- 직각~right angle | 90°
- 둔각~obtuse angle | 90° < θ < 180°
- 평각~straight angle | 180°
- 맞꼭지각~vertically opposite angles | 서로 같음~equal
- 한 직선 위의 각~angles on a line | 합 180°~add to 180°
- 한 점 둘레의 각~angles at a point | 합 360°~add to 360°
# 평행한 두 직선과 한 직선 // Parallel lines and a transversal
| 이름~Name | 평행이면~If parallel | 모양~Shape
- 동위각~corresponding angles | 같음~equal | F
- 엇각~alternate angles | 같음~equal | Z
- 같은 쪽의 안쪽 각~co-interior angles | 합 180°~add to 180° | C
# 동위각과 엇각 // Corresponding and alternate angles
* fig pl; a; a; cor
* fig pl; b; b; alt
# 삼각형의 각 // Angles of a triangle
| 이름~Name | 식~Formula
- 세 내각의 합~sum of angles | 180°
- 한 외각~an exterior angle | 이웃하지 않는 두 내각의 합~sum of the two far interior angles

@space | 🧊 | 공간의 직선과 평면 // Lines and planes in space
= g1u6:4 h3u8:1,2,3,4 ib3:2
| 둘~Pair | 만남~Meet | 만나지 않음~Do not meet
- 직선과 직선~two lines | 한 점, 일치~one point, the same line | 평행 또는 꼬인 위치~parallel or skew
- 직선과 평면~line and plane | 한 점, 직선이 평면에 포함~one point, line lies in plane | 평행~parallel
- 평면과 평면~two planes | 한 직선, 일치~one line, the same plane | 평행~parallel
# 평면이 하나로 정해지는 때 // What fixes one plane
| 조건~Given
- 한 직선 위에 있지 않은 세 점~three points not on one line
- 한 직선과 그 밖의 한 점~a line and a point not on it
- 한 점에서 만나는 두 직선~two lines that cross
- 평행한 두 직선~two parallel lines
# 수직에 관한 정리 // Perpendicular facts
| 이름~Name | 내용~Statement
- 직선 ⊥ 평면~line ⊥ plane | 평면 위의 만나는 두 직선과 수직이면 충분~enough to be ⊥ to two crossing lines of the plane
- 삼수선의 정리~three perpendiculars | PO ⊥ α, OH ⊥ l 이면 PH ⊥ l~if PO ⊥ α and OH ⊥ l then PH ⊥ l
- 이면각~dihedral angle | 교선에 수직인 두 반직선이 이루는 각~angle between rays ⊥ to the line of intersection
- 정사영의 길이~projected length | l′ = l cos θ
- 정사영의 넓이~projected area | S′ = S cos θ

@congru | 🧩 | 합동 조건과 닮음 조건, 작도 // Congruence, similarity and construction
= g1u7:1,2,3,4,5 g2u6:2 g2u7:1,2,3
# 삼각형의 합동 // Congruent triangles
| 조건~Condition | 같은 것~What matches
- SSS | 세 변~three sides
- SAS | 두 변과 끼인각~two sides and the angle between
- ASA | 한 변과 양 끝 각~one side and the angles at its ends
- RHA | 직각삼각형: 빗변과 한 예각~right triangles: hypotenuse and an acute angle
- RHS | 직각삼각형: 빗변과 다른 한 변~right triangles: hypotenuse and one side
# 삼각형의 닮음 // Similar triangles
| 조건~Condition | 같은 것~What matches
- SSS | 세 쌍의 변의 비~ratios of all three sides
- SAS | 두 쌍의 변의 비와 끼인각~two side ratios and the angle between
- AA | 두 쌍의 각~two angles
! AAA는 합동 조건이 아니고, SSA는 삼각형이 둘 나올 수 있어요. // AAA does not give congruence, and SSA can give two different triangles.
# 삼각형이 되는 변의 길이 // When three lengths make a triangle
| 조건~Condition | 식~Formula
- 가장 긴 변 c~longest side c | c < a + b
- 나머지 한 변 x~third side x | ∣a − b∣ < x < a + b
# 기본 작도 // Basic constructions
| 그릴 것~To draw | 컴퍼스가 하는 일~What the compass does
- 길이가 같은 선분~equal segment | 길이를 재어 옮김~carries the length over
- 크기가 같은 각~equal angle | 같은 반지름의 호 2개, 벌어진 폭을 옮김~two equal arcs, then carries the opening
- 수직이등분선~perpendicular bisector | 양 끝에서 같은 반지름의 호~equal arcs from both ends
- 각의 이등분선~angle bisector | 두 변과 만난 점에서 같은 반지름의 호~equal arcs from the points on the two arms
- 평행선~parallel line | 동위각 또는 엇각을 옮김~copies a corresponding or alternate angle

@areas | 🟩 | 평면도형의 둘레와 넓이 // Perimeter and area of plane figures
= g1u8:4,5 g2u6:6 h2u2:2 g2u8:3 g3u5:5
| 도형~Shape | 넓이~Area | 둘레~Perimeter
- 직사각형~rectangle | ab | 2(a + b)
- 정사각형~square | a^2 | 4a
- 평행사변형~parallelogram | 밑변 × 높이~base × height | 2(a + b)
- 삼각형~triangle | {1|2} × 밑변 × 높이~{1|2} × base × height | a + b + c
- 정삼각형~equilateral triangle | {√(3)|4}a^2 (높이 {√(3)|2}a)~{√(3)|4}a^2 (height {√(3)|2}a) | 3a
- 마름모~rhombus | {1|2} × 두 대각선의 곱~{1|2} × product of diagonals | 4a
- 사다리꼴~trapezoid | {1|2}(a + b)h | 네 변의 합~sum of four sides
- 정육각형~regular hexagon | {3√(3)|2}a^2 | 6a
- 원~circle | πr^2 | 2πr
- 부채꼴 (x°)~sector (x°) | πr^2 × {x|360} | l + 2r, l = 2πr × {x|360}
- 부채꼴 (θ 라디안)~sector (θ radians) | {1|2}r^2 θ = {1|2}rl | l + 2r, l = rθ
# 부채꼴 // Sector
* fig sec; 60; r; x°; l

@polygons | 🛑 | 다각형의 각과 대각선 표 // Polygon angles and diagonals
= g1u8:1,2,3 g1u9:1
> n각형: 내각의 합은 180° × (n − 2), 외각의 합은 언제나 360°, 대각선은 {n(n − 3)|2}개예요. // For n sides: interior angles add to 180° × (n − 2), exterior angles always add to 360°, and there are {n(n − 3)|2} diagonals.
* polygons

@quads | 🔷 | 여러 가지 사각형 // Types of quadrilaterals
= g2u6:5,6
| 성질~Property | 평행사변형~Parallelogram | 직사각형~Rectangle | 마름모~Rhombus | 정사각형~Square
- 마주 보는 변이 평행하고 같음~opposite sides parallel and equal | ✓ | ✓ | ✓ | ✓
- 마주 보는 각이 같음~opposite angles equal | ✓ | ✓ | ✓ | ✓
- 대각선이 서로를 이등분~diagonals bisect each other | ✓ | ✓ | ✓ | ✓
- 네 각이 모두 직각~four right angles | — | ✓ | — | ✓
- 네 변이 모두 같음~four equal sides | — | — | ✓ | ✓
- 대각선의 길이가 같음~diagonals equal | — | ✓ | — | ✓
- 대각선이 수직~diagonals perpendicular | — | — | ✓ | ✓
# 평행사변형이 되는 조건 (하나만 맞으면 됨) // Tests for a parallelogram (any one is enough)
| 조건~Condition
- 두 쌍의 대변이 각각 평행~both pairs of opposite sides are parallel
- 두 쌍의 대변의 길이가 각각 같음~both pairs of opposite sides are equal
- 두 쌍의 대각의 크기가 각각 같음~both pairs of opposite angles are equal
- 두 대각선이 서로를 이등분~the diagonals bisect each other
- 한 쌍의 대변이 평행하고 길이가 같음~one pair of opposite sides is parallel and equal
# 등변사다리꼴 // Isosceles trapezoid
| 성질~Property
- 밑각의 크기가 같고, 대각선의 길이가 같음~base angles are equal and diagonals are equal

@centres | 🎯 | 삼각형의 외심, 내심, 무게중심 // Centres of a triangle
= g2u6:1,3,4 g2u7:5 h1u5:2
| 이름~Name | 만나는 선~Where these lines meet | 성질~Property
- 외심 O~circumcentre O | 세 변의 수직이등분선~perpendicular bisectors of the sides | OA = OB = OC = R
- 내심 I~incentre I | 세 내각의 이등분선~angle bisectors | 세 변까지의 거리가 r로 같음~the same distance r from every side
- 무게중심 G~centroid G | 세 중선~medians | 중선을 2 : 1로 나눔~divides each median 2 : 1
- 수심 H~orthocentre H | 세 높이~altitudes | 직각삼각형이면 직각인 꼭짓점~at the right angle of a right triangle
# 각과 넓이 // Angles and area
| 점~Point | 식~Formula
- 외심 (예각삼각형)~circumcentre (acute triangle) | ∠BOC = 2∠A
- 내심~incentre | ∠BIC = 90° + {1|2}∠A
- 내심과 넓이~incentre and area | S = {1|2}r(a + b + c)
- 무게중심의 좌표~coordinates of the centroid | ({x₁ + x₂ + x₃|3}, {y₁ + y₂ + y₃|3})
# 외심의 자리 // Where the circumcentre is
| 삼각형~Triangle | 자리~Place
- 예각삼각형~acute | 안쪽~inside
- 직각삼각형~right | 빗변의 한가운데~midpoint of the hypotenuse
- 둔각삼각형~obtuse | 바깥쪽~outside
! 이등변삼각형은 두 밑각이 같고, 꼭지각의 이등분선이 밑변을 수직이등분해요. // In an isosceles triangle the base angles are equal, and the bisector of the top angle cuts the base in half at 90°.

@similar | 🔎 | 닮음비와 길이의 비 // Similar figures and ratios
= g2u7:1,3,4,5,6 g2u8:5
| 닮음비가 m : n 일 때~Scale factor m : n | 비~Ratio
- 길이, 둘레, 높이~lengths, perimeter, height | m : n
- 넓이, 겉넓이~area, surface area | m^2 : n^2
- 부피~volume | m^3 : n^3
# 직각삼각형의 빗변에 내린 수선 (발 H) // Altitude to the hypotenuse (foot H)
> A가 직각이에요. // The right angle is at A.
| 식~Formula | 뜻~Meaning
- AB^2 = BH × BC | 왼쪽 변~left side
- AC^2 = CH × BC | 오른쪽 변~right side
- AH^2 = BH × CH | 수선~altitude
- AB × AC = BC × AH | 넓이의 2배~twice the area
# 평행선과 비 // Parallel lines and ratios
| 이름~Name | 식~Formula
- DE ∥ BC | AD : AB = AE : AC = DE : BC
- 중점 연결 (M, N이 중점)~midsegment (M, N midpoints) | MN ∥ BC, MN = {1|2}BC
- 내각의 이등분선 AD~angle bisector AD | AB : AC = BD : DC

@pythag | 📐 | 피타고라스 정리와 세 수 // Pythagorean theorem and triples
= g2u8:1,2,3,4,5 g3u5:2 h1u5:1
> 직각삼각형에서 a^2 + b^2 = c^2 이고, c는 빗변이에요. // In a right triangle a^2 + b^2 = c^2, where c is the hypotenuse.
# 빗변이 100보다 작은, 서로소인 세 수 // Basic triples with hypotenuse under 100
* triples
> 세 수에 같은 수를 곱해도 돼요: 3, 4, 5 → 6, 8, 10 → 9, 12, 15. // Any multiple works too: 3, 4, 5 → 6, 8, 10 → 9, 12, 15.
# 삼각형의 종류 (c가 가장 긴 변) // Type of triangle (c is the longest side)
| 식~Test | 종류~Type
- c^2 < a^2 + b^2 | 예각삼각형~acute
- c^2 = a^2 + b^2 | 직각삼각형~right
- c^2 > a^2 + b^2 | 둔각삼각형~obtuse
# 자주 쓰는 길이 // Useful lengths
| 도형~Shape | 길이~Length
- 45°, 45°, 90° | 1 : 1 : √(2)
- 30°, 60°, 90° | 1 : √(3) : 2
- 정사각형의 대각선~diagonal of a square | a√(2)
- 직육면체의 대각선~diagonal of a box | √(a^2 + b^2 + c^2)
- 정육면체의 대각선~diagonal of a cube | a√(3)
- 수선의 길이~altitude to the hypotenuse | h = {ab|c}

@solids | 🧊 | 입체도형의 부피와 겉넓이 // Volume and surface area of solids
= g1u9:3,4,5 g2u7:6 ap2:1 ap4:3
| 입체~Solid | 부피~Volume | 겉넓이~Surface area
- 각기둥~prism | 밑넓이 × 높이~base area × height | 2 × 밑넓이 + 옆넓이~2 × base area + lateral area
- 정육면체~cube | a^3 | 6a^2
- 직육면체~box | abc | 2(ab + bc + ca)
- 원기둥~cylinder | πr^2 h | 2πr^2 + 2πrh
- 각뿔~pyramid | {1|3} × 밑넓이 × 높이~{1|3} × base area × height | 밑넓이 + 옆넓이~base area + lateral area
- 원뿔 (모선 l)~cone (slant height l) | {1|3}πr^2 h, h = √(l^2 − r^2) | πr^2 + πrl
- 원뿔대 (반지름 R, r)~frustum (radii R, r) | {1|3}πh(R^2 + Rr + r^2) | πR^2 + πr^2 + π(R + r)l
- 구~sphere | {4|3}πr^3 | 4πr^2
- 반구~hemisphere | {2|3}πr^3 | 3πr^2
- 정사면체 (모서리 a)~regular tetrahedron (edge a) | {√(2)|12}a^3 | √(3)a^2
> 밑면의 반지름이 r, 높이가 2r일 때 부피의 비는 원뿔 : 구 : 원기둥 = 1 : 2 : 3 이에요. // With radius r and height 2r, cone : sphere : cylinder = 1 : 2 : 3 by volume.
# 회전시켜 얻는 입체 // Solids made by spinning
| 돌리는 도형~Shape | 나오는 입체~Solid
- 직사각형을 한 변으로~rectangle about a side | 원기둥~cylinder
- 직각삼각형을 직각을 낀 변으로~right triangle about a leg | 원뿔~cone
- 직각이 있는 사다리꼴을 높이로~right trapezoid about its height | 원뿔대~frustum
- 반원을 지름으로~semicircle about its diameter | 구~sphere

@polyhedra | 🎲 | 정다면체 다섯 가지 // The five regular polyhedra
= g1u9:1,2
> 어느 것이나 (꼭짓점) − (모서리) + (면) = 2 예요. // For every one, (vertices) − (edges) + (faces) = 2.
| 이름~Name | 면의 모양~Face | 한 꼭짓점의 면~Faces at a vertex | 꼭짓점~V | 모서리~E | 면~F
- 정사면체~tetrahedron | 정삼각형~triangle | 3 | 4 | 6 | 4
- 정육면체~cube | 정사각형~square | 3 | 8 | 12 | 6
- 정팔면체~octahedron | 정삼각형~triangle | 4 | 6 | 12 | 8
- 정십이면체~dodecahedron | 정오각형~pentagon | 3 | 20 | 30 | 12
- 정이십면체~icosahedron | 정삼각형~triangle | 5 | 12 | 30 | 20
# 각기둥과 각뿔 // Prisms and pyramids
| 이름~Name | 꼭짓점~V | 모서리~E | 면~F
- n각기둥~n-sided prism | 2n | 3n | n + 2
- n각뿔~n-sided pyramid | n + 1 | 2n | n + 1
- n각뿔대~n-sided frustum | 2n | 3n | n + 2

@circle | ⭕ | 원의 성질 // Circle theorems
= g3u6:1,2,3,4,5 h1u5:5
| 이름~Name | 내용~Statement
- 현과 수선~chord and centre | 중심에서 내린 수선은 현을 이등분~the perpendicular from the centre bisects the chord
- 현의 길이~chord length | 2√(r^2 − d^2) (d는 중심까지의 거리)~2√(r^2 − d^2), d = distance to the centre
- 같은 길이의 현~equal chords | 중심에서 같은 거리~are the same distance from the centre
- 접선~tangent | 접점을 지나는 반지름과 수직~perpendicular to the radius at the point of contact
- 밖의 한 점에서 그은 두 접선~two tangents from a point | 길이가 같음~have equal length
- 원주각~inscribed angle | 중심각의 {1|2}~{1|2} of the central angle
- 같은 호의 원주각~angles on the same arc | 모두 같음~are equal
- 반원의 원주각~angle in a semicircle | 90°
- 내접하는 사각형~cyclic quadrilateral | 마주 보는 두 각의 합 180°~opposite angles add to 180°
- 외접하는 사각형~tangential quadrilateral | AB + CD = AD + BC
- 접선과 현이 이루는 각~tangent–chord angle | 그 안쪽 호의 원주각과 같음~equals the inscribed angle on the arc inside it
# 원주각과 중심각 // Inscribed and central angles
* fig ci; in; 2a; a

@coord | 🗺️ | 좌표로 푸는 도형의 공식 // Coordinate geometry formulas
= h1u5:1,2,3,4,5,6 g2u5:5 g2u8:1 ib7:1
| 구할 것~To find | 식~Formula
- 두 점 사이의 거리~distance | √((x₂ − x₁)^2 + (y₂ − y₁)^2)
- 중점~midpoint | ({x₁ + x₂|2}, {y₁ + y₂|2})
- m : n 으로 내분하는 점~point dividing m : n | ({mx₂ + nx₁|m + n}, {my₂ + ny₁|m + n})
- 무게중심~centroid | ({x₁ + x₂ + x₃|3}, {y₁ + y₂ + y₃|3})
- 점과 직선 사이의 거리~point to line | {∣ax₁ + by₁ + c∣|√(a^2 + b^2)}
- 세 점으로 만든 삼각형의 넓이~area of a triangle | {1|2}∣x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)∣
# 원 // Circles
| 이름~Name | 식~Equation
- 중심 (a, b), 반지름 r~centre (a, b), radius r | (x − a)^2 + (y − b)^2 = r^2
- 일반형~general form | x^2 + y^2 + Ax + By + C = 0
- 일반형의 중심~centre of the general form | (−{A|2}, −{B|2})
- 일반형의 반지름~radius of the general form | {1|2}√(A^2 + B^2 − 4C)
- 원 x^2 + y^2 = r^2 위의 점 (x₁, y₁)에서 접선~tangent to x^2 + y^2 = r^2 at (x₁, y₁) | x₁x + y₁y = r^2
- 기울기 m인 접선~tangent with slope m | y = mx ± r√(m^2 + 1)
# 원과 직선 (d는 중심에서 직선까지) // Circle and line (d = centre to line)
| 조건~Condition | 만나는 점~Points shared
- d < r | 2
- d = r | 1 (접함)~1 (tangent)
- d > r | 0

@conics | 🛰️ | 이차곡선 // Conic sections
= h3u7:1,2,3,4,5 pc5:4
| 곡선~Curve | 식~Equation | 초점~Foci | 알아 둘 것~Also
- 포물선~parabola | y^2 = 4px | (p, 0) | 준선 x = −p, 꼭짓점 (0, 0)~directrix x = −p, vertex (0, 0)
- 포물선~parabola | x^2 = 4py | (0, p) | 준선 y = −p~directrix y = −p
- 타원 (a > b > 0)~ellipse (a > b > 0) | {x^2|a^2} + {y^2|b^2} = 1 | (±c, 0), c^2 = a^2 − b^2 | 거리의 합 2a, 긴지름 2a, 짧은지름 2b~distances add to 2a, axes 2a and 2b
- 타원 (b > a > 0)~ellipse (b > a > 0) | {x^2|a^2} + {y^2|b^2} = 1 | (0, ±c), c^2 = b^2 − a^2 | 거리의 합 2b~distances add to 2b
- 쌍곡선~hyperbola | {x^2|a^2} − {y^2|b^2} = 1 | (±c, 0), c^2 = a^2 + b^2 | 거리의 차 2a, 점근선 y = ±{b|a}x~distances differ by 2a, asymptotes y = ±{b|a}x
- 쌍곡선~hyperbola | {x^2|a^2} − {y^2|b^2} = −1 | (0, ±c), c^2 = a^2 + b^2 | 거리의 차 2b, 점근선 y = ±{b|a}x~distances differ by 2b, asymptotes y = ±{b|a}x
# 접선 // Tangent lines
| 곡선~Curve | 점 (x₁, y₁)에서~At (x₁, y₁) | 기울기 m~Slope m
- y^2 = 4px | y₁y = 2p(x + x₁) | y = mx + {p|m}
- {x^2|a^2} + {y^2|b^2} = 1 | {x₁x|a^2} + {y₁y|b^2} = 1 | y = mx ± √(a^2 m^2 + b^2)
- {x^2|a^2} − {y^2|b^2} = 1 | {x₁x|a^2} − {y₁y|b^2} = 1 | y = mx ± √(a^2 m^2 − b^2)
# 타원과 쌍곡선 그림 // Pictures of an ellipse and a hyperbola
* fig gr; -5,5,-3.4,3.4; O0,0,4,2; p3.46,0; p-3.46,0
* fig gr; -6,6,-4,4; B2,1.5; p2.5,0; p-2.5,0
! 평행이동하면 x 대신 x − m, y 대신 y − n을 넣어요. 초점도 똑같이 옮겨져요. // After a shift, replace x by x − m and y by y − n. The foci move the same way.

@vector | 🏹 | 벡터 공식 // Vector formulas
= h3u9:1,2,3,4,5,6 h3u8:5 ib3:1,3,4
| 구할 것~To find | 식~Formula
- 두 점으로 만든 벡터~vector between points | AB = OB − OA
- 크기 (평면)~length (plane) | ∣a∣ = √(a₁^2 + a₂^2)
- 크기 (공간)~length (space) | ∣a∣ = √(a₁^2 + a₂^2 + a₃^2)
- 단위벡터~unit vector | {a|∣a∣}
- 평행~parallel | b = ka (k ≠ 0)
- 내적~dot product | a·b = ∣a∣∣b∣cos θ = a₁b₁ + a₂b₂ (+ a₃b₃)
- 사이의 각~angle between | cos θ = {a·b|∣a∣∣b∣}
- 수직~perpendicular | a·b = 0
- b 방향으로 내린 길이~length of projection on b | {∣a·b∣|∣b∣}
- 합의 크기~length of a sum | ∣a + b∣^2 = ∣a∣^2 + 2a·b + ∣b∣^2
- 벡터곱~cross product | a × b = (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁)
- 벡터곱의 크기~length of a cross product | ∣a × b∣ = ∣a∣∣b∣sin θ (평행사변형의 넓이)~∣a × b∣ = ∣a∣∣b∣sin θ (area of the parallelogram)
# 벡터로 쓴 도형 // Figures in vector form
| 도형~Figure | 식~Equation
- 점 a를 지나고 방향 u인 직선~line through a, direction u | p = a + tu
- 점 a를 지나고 n에 수직인 직선, 평면~line or plane through a, normal n | n·(p − a) = 0
- 중심 c, 반지름 r인 원, 구~circle or sphere, centre c, radius r | ∣p − c∣ = r

@space3d | 📦 | 공간좌표와 직선, 평면의 방정식 // Lines, planes and spheres in 3D
= h3u8:4,5,6 ib3:1,2,3,4 ib10:2
| 구할 것~To find | 식~Formula
- 두 점 사이의 거리~distance | √((x₂ − x₁)^2 + (y₂ − y₁)^2 + (z₂ − z₁)^2)
- 내분점~point dividing m : n | ({mx₂ + nx₁|m + n}, {my₂ + ny₁|m + n}, {mz₂ + nz₁|m + n})
- 구~sphere | (x − a)^2 + (y − b)^2 + (z − c)^2 = r^2
- 직선 (매개변수)~line (parametric) | x = a₁ + tv₁, y = a₂ + tv₂, z = a₃ + tv₃
- 직선 (t 없이)~line (no t) | {x − a₁|v₁} = {y − a₂|v₂} = {z − a₃|v₃}
- 법선벡터 (a, b, c)인 평면~plane with normal (a, b, c) | ax + by + cz = d
- 세 점을 지나는 평면의 법선~normal of a plane through A, B, C | n = AB × AC
- 점과 평면 사이의 거리~point to plane | {∣ax₁ + by₁ + cz₁ − d∣|√(a^2 + b^2 + c^2)}
# 사이의 각 // Angles
| 둘~Pair | 식~Formula
- 두 직선 (방향 u, v)~two lines (directions u, v) | cos θ = {∣u·v∣|∣u∣∣v∣}
- 두 평면 (법선 n, m)~two planes (normals n, m) | cos θ = {∣n·m∣|∣n∣∣m∣}
- 직선과 평면~line and plane | sin θ = {∣n·v∣|∣n∣∣v∣}
# 좌표평면과 점 (a, b, c) // The point (a, b, c) and the coordinate planes
| 평면~Plane | 수선의 발~Foot | 대칭인 점~Mirror image
- xy | (a, b, 0) | (a, b, −c)
- yz | (0, b, c) | (−a, b, c)
- zx | (a, 0, c) | (a, −b, c)
# 두 직선의 위치 // Two lines
| 방향이 평행한가~Parallel directions? | 만나는가~Meet? | 이름~Name
- 예~yes | 예~yes | 일치~the same line
- 예~yes | 아니요~no | 평행~parallel
- 아니요~no | 예~yes | 한 점에서 만남~cross at one point
- 아니요~no | 아니요~no | 꼬인 위치~skew

@polar | 🌹 | 극좌표와 매개변수 곡선 // Polar and parametric curves
= pc4:1,2,3,4,5 pc5:1,2,3,4,5 ap6:1,2,3,4,5 h2u2:3
| 바꾸기~Converting | 식~Formula
- 극좌표 → 직교좌표~polar → rectangular | x = r cos θ, y = r sin θ
- 직교좌표 → 극좌표~rectangular → polar | r^2 = x^2 + y^2, tan θ = {y|x}
- 같은 점의 다른 이름~other names of the same point | (r, θ) = (r, θ + 2nπ) = (−r, θ + π)
# 극방정식의 모양 // Shapes of polar equations
| 식~Equation | 모양~Shape
- r = a | 중심이 원점인 원~circle about the origin
- θ = α | 원점을 지나는 직선~line through the origin
- r = a cos θ | 원점을 지나고 중심이 x축 위인 원, 지름 ∣a∣~circle through the origin, centre on the x-axis, diameter ∣a∣
- r = a sin θ | 원점을 지나고 중심이 y축 위인 원, 지름 ∣a∣~circle through the origin, centre on the y-axis, diameter ∣a∣
- r = a cos nθ, r = a sin nθ (n 홀수)~r = a cos nθ, r = a sin nθ (n odd) | 꽃잎 n장의 장미~rose with n petals
- r = a cos nθ, r = a sin nθ (n 짝수)~r = a cos nθ, r = a sin nθ (n even) | 꽃잎 2n장의 장미~rose with 2n petals
- r = a ± b cos θ (a < b) | 안쪽에 고리가 있는 리마송~limaçon with an inner loop
- r = a ± a cos θ | 심장형~cardioid
- r = a ± b cos θ (b < a < 2b) | 움푹 들어간 리마송~dimpled limaçon
- r = a ± b cos θ (a ≥ 2b) | 볼록한 리마송~convex limaçon
# 매개변수로 나타낸 곡선 // Parametric curves
| 곡선~Curve | x(t), y(t)
- (x₁, y₁)에서 (x₂, y₂)까지의 선분~segment from (x₁, y₁) to (x₂, y₂) | x = x₁ + (x₂ − x₁)t, y = y₁ + (y₂ − y₁)t, 0 ≤ t ≤ 1
- 중심 (h, k), 반지름 r인 원~circle, centre (h, k), radius r | x = h + r cos t, y = k + r sin t
- 타원~ellipse | x = h + a cos t, y = k + b sin t
- y = f(x) | x = t, y = f(t)
# 미적분 // Calculus
| 구할 것~To find | 식~Formula
- 기울기~slope | {dy|dx} = {dy/dt|dx/dt}
- 이계도함수~second derivative | {d^2 y|dx^2} = {(dy/dx)′|dx/dt} (′는 t로 미분)~{d^2 y|dx^2} = {(dy/dx)′|dx/dt} (′ means d/dt)
- 속력~speed | √((x′)^2 + (y′)^2)
- 곡선의 길이~arc length | ∫[a, b] √((x′)^2 + (y′)^2) dt
- 극좌표의 넓이~polar area | {1|2} ∫[α, β] r^2 dθ
- 두 극곡선 사이~between polar curves | {1|2} ∫[α, β] (R^2 − r^2) dθ

@voronoi | 🗼 | 보로노이 다이어그램 // Voronoi diagrams
= ib7:1,2,3
| 낱말~Word | 뜻~Meaning
- 사이트~site | 기준이 되는 점 (병원, 기지국 등)~a given point (hospital, cell tower)
- 셀~cell | 그 사이트가 가장 가까운 곳 모두~all places closest to that site
- 변~edge | 두 사이트에서 같은 거리, 수직이등분선의 일부~equal distance from 2 sites, part of a perpendicular bisector
- 꼭짓점~vertex | 세 사이트 이상에서 같은 거리~equal distance from 3 or more sites
# 경계선 구하기 // Finding an edge
| 차례~Step | 식~Formula
- 중점~midpoint | ({x₁ + x₂|2}, {y₁ + y₂|2})
- 두 점을 잇는 기울기~slope joining the sites | m = {y₂ − y₁|x₂ − x₁}
- 경계선의 기울기~slope of the edge | −{1|m}
- 경계선의 식~equation of the edge | 중점을 지나는 직선~the line through the midpoint
> 모든 사이트에서 가장 먼 곳 (쓰레기장 문제)은 다이어그램의 꼭짓점과 가장자리에서 찾아요. // The place farthest from every site (the toxic waste dump problem) is found at a vertex or on the boundary.
`]);
