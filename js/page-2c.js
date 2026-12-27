/* 중2 핵심 정리 페이지 (6~7단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g2u6 = `
# 이등변삼각형
~ 색종이를 반으로 접고 비스듬히 한 번만 잘라 펼쳐 보세요. 늘 양쪽이 똑같은 삼각형이 나와요. 자로 재지 않았는데 왜 두 변이 같을까요? // Fold a sheet of paper in half, make one slanted cut and open it. You always get a triangle with matching sides. Why, when you measured nothing?
~ 접은 자국 속에 이등변삼각형의 비밀이 다 들어 있어요. // The fold line holds every secret of the isosceles triangle.
= 이름부터 알기 // Names first
+ 두 변의 길이가 같은 삼각형이 이등변삼각형이에요. 같은 두 변 사이의 각이 꼭지각, 꼭지각과 마주 보는 변이 밑변, 밑변의 양 끝 각이 밑각이에요. // An isosceles triangle has two equal sides. The angle between them is the apex angle, the side facing it is the base, and the angles at its ends are the base angles.
= 두 밑각은 같다 // The base angles are equal
@ tri; 40°; 70°; 70°; ; ; ; iso :: 꼭지각 40° 이면 남은 140° 를 똑같이 나눈다 // Apex 40°: the other 140° is shared equally
$ (밑각) = {180° − 꼭지각|2} // base angle = {180° − apex|2}
$ (꼭지각) = 180° − 2 × (밑각) // apex = 180° − 2 × base angle
+ 거꾸로도 돼요. 두 각이 같은 삼각형은 그 두 각과 마주 보는 두 변의 길이가 같아요. 그래서 각만 보고도 이등변삼각형을 찾아낼 수 있어요. // It works backwards too: if two angles are equal, the sides facing them are equal. So angles alone can reveal an isosceles triangle.
= 접은 자국의 네 가지 역할 // One fold, four jobs
+ 꼭지각의 이등분선은 밑변을 수직이등분해요. 접은 자국 하나가 동시에 네 가지 일을 해요. // The bisector of the apex angle cuts the base in half at a right angle. One fold does four jobs at once.
% 접은 자국 AD는 ; 뜻 / 꼭지각의 이등분선 ; ∠BAD = ∠CAD / 밑변의 중점을 지난다 ; BD = CD / 밑변과 수직 ; ∠ADB = 90° / 넓이를 반으로 ; △ABD = △ACD // the fold AD is ; meaning / the bisector of the apex ; ∠BAD = ∠CAD / through the midpoint of the base ; BD = CD / perpendicular to the base ; ∠ADB = 90° / a line halving the area ; △ABD = △ACD
= 각을 쫓아가기 // Chasing angles
- 길이가 같은 변에 같은 표시를 해요. // Mark the equal sides.
- 이등변삼각형마다 두 밑각에 같은 문자를 써요. // In each isosceles triangle, give both base angles the same letter.
- 외각은 안쪽 두 각의 합이라는 성질로 다음 각을 구해요. // Use “exterior angle = sum of the two far angles” to reach the next one.
? 꼭지각이 40°인 이등변삼각형의 밑각을 구하세요. // The apex angle is 40°. Find a base angle.
> 180° - 40° = 140° :: 두 밑각의 합 // The two base angles together
> 140° ÷ 2 = 70° :: 두 밑각은 같다 // They are equal
? 밑각이 65°일 때 꼭지각을 구하세요. // A base angle is 65°. Find the apex angle.
> 65° × 2 = 130° :: 밑각은 두 개 // There are two of them
> 180° - 130° = 50°
? AB = AC인 삼각형에서 꼭지각의 이등분선이 밑변과 D에서 만납니다. BC = 10 이면 BD는? // In a triangle with AB = AC, the bisector of the apex meets the base at D. If BC = 10, find BD.
> BD = CD :: 꼭지각의 이등분선은 밑변을 이등분한다 // The bisector halves the base
> BD = 10 ÷ 2 = 5
? AB = AC인 △ABC의 변 AC 위에 BC = BD = AD 가 되도록 점 D를 잡았습니다. ∠A의 크기를 구하세요. // In △ABC with AB = AC, D lies on AC so that BC = BD = AD. Find ∠A.
> ∠A = x 라 하면 ∠ABD = x || let ∠A = x, then ∠ABD = x :: AD = BD 이므로 △ABD는 이등변삼각형 // △ABD is isosceles because AD = BD
> ∠BDC = x + x = 2x :: △ABD의 외각 // Exterior angle of △ABD
> ∠C = 2x :: BC = BD 이므로 △BCD도 이등변삼각형 // △BCD is isosceles because BC = BD
> ∠ABC = 2x :: AB = AC 이므로 두 밑각이 같다 // Base angles of △ABC
> x + 2x + 2x = 180° → x = 36°
^ 각이 36°, 72°, 72°. 정오각형 별 속에 숨어 있는 바로 그 삼각형이에요! // 36°, 72°, 72°: the very triangle hidden in a five-pointed star!
! 한 각이 50°인 이등변삼각형의 꼭지각은 80°이다 :: 50°가 꼭지각일 수도 있다. 두 경우를 모두 본다 // An isosceles triangle with a 50° angle has apex 80° :: The 50° may be the apex itself. Check both cases
! 꼭지각 40°이면 밑각은 180° ÷ 2 − 40° = 50° :: 먼저 빼고 나눈다. 140° ÷ 2 = 70° // Apex 40° gives 180° ÷ 2 − 40° = 50° :: Subtract first, then halve: 140° ÷ 2 = 70°
! 밑각 B의 이등분선도 마주 보는 변을 이등분한다 :: 꼭지각의 이등분선만 그렇다 // The bisector of a base angle also halves the opposite side :: Only the bisector of the apex does
& 꼭지각이 90°이면 밑각은? :: 45° // Apex 90°: base angles? :: 45°
& 두 각이 55°, 70°인 삼각형은? :: 나머지가 55°이므로 이등변삼각형 // A triangle with angles 55° and 70°? :: The third is 55°, so it is isosceles
& 정삼각형도 이등변삼각형일까요? :: 네. 두 변이 같으니까 // Is an equilateral triangle isosceles? :: Yes, it has two equal sides
* 두 변이 같으면 두 밑각이 같다. 꼭지각의 이등분선은 밑변을 수직이등분한다. // Equal sides, equal base angles. The apex bisector cuts the base in half at 90°.
# 직각삼각형의 합동
~ 길이가 같은 사다리 두 개를 벽에 기대요. 바닥에서 똑같은 각도로 세웠다면, 닿는 높이도 똑같겠죠? 직각삼각형은 직각 덕분에 단서 두 개만으로도 합동을 알 수 있어요. // Lean two equal ladders against a wall at the same angle. They reach the same height, right? Thanks to the right angle, two clues are enough for right triangles.
~ 이미 "한 각은 90°"라는 단서를 공짜로 받았으니까요! // After all, “one angle is 90°” is a clue you get for free!
= 두 가지 합동 조건 // Two tests
% 이름 ; 같은 것 ; 글자의 뜻 / RHA ; 빗변과 한 예각 ; 직각(R), 빗변(H), 각(A) / RHS ; 빗변과 다른 한 변 ; 직각(R), 빗변(H), 변(S) // name ; what matches ; letters / RHA ; hypotenuse and one acute angle ; Right angle, Hypotenuse, Angle / RHS ; hypotenuse and one other side ; Right angle, Hypotenuse, Side
@ rt; ; ; 10; 35° :: RHA : 빗변 10과 한 예각 35° 면 하나로 정해진다 // RHA: hypotenuse 10 and one angle 35° fix the triangle
@ rt; 5; ; 13 :: RHS : 빗변 13과 한 변 5 면 하나로 정해진다 // RHS: hypotenuse 13 and one side 5 fix the triangle
+ 두 조건 모두 빗변이 꼭 같아야 해요. 빗변은 직각과 마주 보는 가장 긴 변이에요. // Both tests need equal hypotenuses. The hypotenuse is the longest side, facing the right angle.
= RHA가 되는 까닭 // Why RHA works
+ 한 예각이 35°로 같으면 나머지 각도 90° − 35° = 55°로 저절로 같아요. 그러면 빗변의 양 끝 각이 모두 같으니 결국 ASA 합동이에요. // If one acute angle is 35° in both, the other is 90° − 35° = 55° in both. Then the angles at both ends of the hypotenuse match, which is just ASA.
= RHS가 되는 까닭 // Why RHS works
+ 두 삼각형을 같은 변끼리 등을 맞대어 붙여 봐요. 직각이 두 개 모여 180°니까 큰 삼각형이 돼요. 빗변끼리 길이가 같으니 이등변삼각형이고, 밑각이 같으니 RHA로 합동이에요! // Put the two triangles back to back along the equal side. Two right angles make 180°, so they form one big triangle. Its two sides are the equal hypotenuses, so it is isosceles, its base angles match, and RHA finishes the job!
= 각의 이등분선의 비밀 // The secret of the angle bisector
+ 각의 이등분선 위의 점 P에서 두 변에 수선을 내리면 직각삼각형 두 개가 생겨요. 빗변 OP를 함께 쓰고 각이 반씩이라 RHA 합동! 그래서 두 변까지의 거리가 같아요. // Drop perpendiculars to both sides from a point P on an angle bisector. Two right triangles appear, sharing the hypotenuse OP with equal half-angles: RHA! So P is equally far from both sides.
+ 거꾸로 두 변까지의 거리가 같은 점은 각의 이등분선 위에 있어요. 이번에는 RHS로 알 수 있어요. // Going back, a point equally far from both sides lies on the bisector. RHS shows it.
? 두 직각삼각형의 빗변이 10, 한 예각이 35°로 같습니다. 합동 조건을 말하세요. // Two right triangles both have hypotenuse 10 and an acute angle of 35°. Which test applies?
> 직각, 빗변, 한 예각 || right angle, hypotenuse, one acute angle :: 같은 것을 차례로 적는다 // List what matches
> RHA 합동 || RHA
? 빗변이 13, 한 변이 5로 같은 두 직각삼각형은 합동일까요? // Two right triangles both have hypotenuse 13 and one side 5. Are they congruent?
> 직각, 빗변, 다른 한 변 || right angle, hypotenuse, one other side
> RHS 합동 || yes, by RHS
? 각의 이등분선 위의 점 P에서 한 변까지의 거리가 6입니다. 다른 변까지의 거리를 구하세요. // A point P on an angle bisector is 6 from one side. How far is it from the other?
> △PAO ≡ △PBO :: 빗변 OP가 공통, 반씩 나눈 각이 같다 (RHA) // They share OP and have equal half-angles (RHA)
> PB = PA = 6
? ∠A = 90°이고 AB = AC인 삼각형의 꼭짓점 A를 지나는 직선에 B, C에서 내린 수선의 발이 D, E입니다. BD = 5, CE = 3 이고 D와 E가 A의 양쪽에 있을 때 DE를 구하세요. // In a triangle with ∠A = 90° and AB = AC, a line passes through A. The feet of the perpendiculars from B and C are D and E, on opposite sides of A. If BD = 5 and CE = 3, find DE.
> AB = CA :: 두 직각삼각형 ABD와 CAE의 빗변 // The hypotenuses of △ABD and △CAE
> ∠BAD + ∠CAE = 90° :: 평각 180°에서 ∠A = 90°를 뺀다 // 180° minus the right angle at A
> ∠BAD + ∠ABD = 90° → ∠ABD = ∠CAE
> △ABD ≡ △CAE :: RHA 합동 // By RHA
> AD = CE = 3,  AE = BD = 5 :: 대응하는 변 // Matching sides
> DE = 3 + 5 = 8
! 두 예각이 같으면 RHA 합동이다 :: 빗변의 길이가 같아야 한다. 각만 같으면 크기가 다를 수 있다 // Equal acute angles give RHA :: The hypotenuses must be equal; angles alone do not fix the size
! 직각을 낀 두 변이 같으면 RHS이다 :: 빗변이 아니므로 SAS 합동이다 // Two equal legs give RHS :: No hypotenuse is used, so that is SAS
! 직각이 없어도 RHS를 쓸 수 있다 :: 직각삼각형에서만 쓴다 // RHS works without a right angle :: Only for right triangles
& R은 무엇의 첫 글자? :: Right angle, 직각 // What does R stand for? :: Right angle
& 각의 두 변에서 거리가 같은 점은 어디에? :: 각의 이등분선 위 // Where are points equally far from the sides of an angle? :: On its bisector
& 빗변 8, 한 변 8인 직각삼각형은? :: 없다. 빗변이 가장 길어야 한다 // A right triangle with hypotenuse 8 and a side 8? :: Impossible; the hypotenuse must be longest
* 직각 + 빗변 + (예각 하나 또는 변 하나)면 합동. // Right angle + hypotenuse + one acute angle or one side: congruent.
# 외심
~ 세 마을이 함께 쓸 소방서를 지으려고 해요. 어느 마을에서 불이 나도 똑같은 거리를 달려가려면 어디에 지어야 할까요? // Three villages will share a fire station. Where should it stand so that it is equally far from all three?
~ 세 마을을 꼭짓점으로 하는 삼각형의 외심이 답이에요! // The answer is the circumcentre of the triangle they form!
= 외심 찾는 법 // Finding it
- 두 점에서 같은 거리에 있는 점은 모두 두 점을 이은 선분의 수직이등분선 위에 있어요. // Points equally far from two points lie on the perpendicular bisector of the segment joining them.
- 변 AB의 수직이등분선과 변 BC의 수직이등분선을 그어 만나는 점 O를 찾아요. // Draw the perpendicular bisectors of AB and BC and mark where they meet, O.
- OA = OB 이고 OB = OC 이니 OA = OC. 그래서 셋째 수직이등분선도 저절로 O를 지나요! // OA = OB and OB = OC, so OA = OC. The third bisector passes through O by itself!
$ OA = OB = OC = R
+ O를 중심으로 세 꼭짓점을 모두 지나는 원을 그릴 수 있어요. 이 원이 외접원이고 R이 외접원의 반지름이에요. // A circle centred at O passes through all three vertices. This is the circumcircle, and R is its radius.
= 어디에 있을까? // Where does it lie?
% 삼각형 ; 외심의 자리 / 예각삼각형 ; 삼각형의 안 / 직각삼각형 ; 빗변의 중점 / 둔각삼각형 ; 삼각형의 바깥 // triangle ; place of O / acute ; inside / right ; midpoint of the hypotenuse / obtuse ; outside
+ 직각삼각형에서는 빗변이 외접원의 지름이에요. 그래서 외접원의 반지름 = 빗변의 절반이에요. // In a right triangle the hypotenuse is a diameter, so R is half the hypotenuse.
@ gr; -1.5,7.5,-2,6; O3,2,3.6056,3.6056; G0,0,6,0; G6,0,0,4; G0,4,0,0; p3,2,O :: 빗변의 중점 O에서 세 꼭짓점까지의 거리가 같다 // The midpoint O of the hypotenuse is equally far from all three vertices
= 외심과 각 // Angles at the circumcentre
+ OA = OB = OC 이므로 △OAB, △OBC, △OCA는 모두 이등변삼각형이에요. 밑각에 같은 표시를 하면 두 공식이 나와요. // Since OA = OB = OC, the triangles OAB, OBC and OCA are all isosceles. Mark their base angles and two rules appear.
$ ∠OAB + ∠OBC + ∠OCA = 90°
$ ∠BOC = 2∠A
? 외심 O에서 A까지의 거리가 7입니다. B까지의 거리를 구하세요. // O is the circumcentre and OA = 7. Find OB.
> OA = OB = OC :: 모두 외접원의 반지름 // All are radii of the circumcircle
> OB = 7
? 빗변이 12인 직각삼각형의 외접원의 반지름을 구하세요. // Find the circumradius of a right triangle with hypotenuse 12.
> 외심 = 빗변의 중점 || O = midpoint of the hypotenuse
> 12 ÷ 2 = 6
? 외심 O에 대해 ∠A = 50° 일 때 ∠BOC를 구하세요. // O is the circumcentre and ∠A = 50°. Find ∠BOC.
> ∠BOC = 2 × ∠A
> 2 × 50° = 100°
? 외심 O에 대해 ∠OAB = 25°, ∠OBC = 30° 일 때 ∠C의 크기를 구하세요. // O is the circumcentre, ∠OAB = 25° and ∠OBC = 30°. Find ∠C.
> 25° + 30° + ∠OCA = 90° :: 세 밑각의 합 // The three base angles add to 90°
> ∠OCA = 35°
> ∠OCB = ∠OBC = 30° :: △OBC는 이등변삼각형 // △OBC is isosceles
> ∠C = 35° + 30° = 65°
^ ∠AOB = 180° − 2 × 25° = 130° = 2 × 65°. 맞아요! // ∠AOB = 180° − 2 × 25° = 130° = 2 × 65°. Correct!
! 외심은 세 각의 이등분선의 교점이다 :: 그것은 내심이다. 외심은 세 변의 수직이등분선 // O is where the angle bisectors meet :: That is the incentre; O uses the perpendicular bisectors of the sides
! 외심은 늘 삼각형 안에 있다 :: 둔각삼각형이면 바깥에 있다 // O is always inside :: For an obtuse triangle it is outside
! 외심에서 세 변까지의 거리가 같다 :: 세 꼭짓점까지의 거리가 같다 // O is equally far from the sides :: It is equally far from the vertices
& 직각삼각형의 외접원 반지름이 5이면 빗변은? :: 10 // A right triangle has R = 5. Hypotenuse? :: 10
& ∠BOC = 140°이면 ∠A는? (예각삼각형) :: 70° // ∠BOC = 140°. ∠A? (acute triangle) :: 70°
& 깨진 접시의 중심은 어떻게 찾을까요? :: 테두리의 세 점을 잡아 외심을 찾는다 // How do you find the centre of a broken plate? :: Take three points on the rim and find the circumcentre
* 외심은 수직이등분선의 교점, 세 꼭짓점까지 같은 거리. // Circumcentre: perpendicular bisectors meet; equal distance to the vertices.
# 내심
~ 삼각형 모양의 종이에서 가장 큰 원을 오려 내고 싶어요. 중심을 어디에 두어야 할까요? 어느 변에도 똑같이 닿아야 가장 커요. // You want to cut the largest circle out of a triangular sheet. Where should its centre be? It must just touch every side.
~ 그 중심이 바로 내심이에요. // That centre is the incentre.
= 내심 찾는 법 // Finding it
- 각의 두 변에서 같은 거리에 있는 점은 각의 이등분선 위에 있어요. // Points equally far from both sides of an angle lie on its bisector.
- ∠B와 ∠C의 이등분선을 그어 만나는 점 I를 찾아요. // Draw the bisectors of ∠B and ∠C and mark where they meet, I.
- I는 세 변에서 모두 같은 거리에 있으니 ∠A의 이등분선도 I를 지나요. // I is equally far from all three sides, so the bisector of ∠A passes through it too.
+ I에서 변까지의 거리 r을 반지름으로 원을 그리면 세 변에 모두 닿아요. 이 원이 내접원이에요. // A circle about I with that distance r as radius touches all three sides. It is the incircle.
= 외심과 내심 견주기 // Circumcentre and incentre compared
% 견줄 것 ; 외심 O ; 내심 I / 만나는 선 ; 세 변의 수직이등분선 ; 세 각의 이등분선 / 같은 거리 ; 세 꼭짓점까지 ; 세 변까지 / 자리 ; 안, 빗변, 바깥 ; 언제나 안 / 각 ; ∠BOC = 2∠A ; ∠BIC = 90° + {1|2}∠A // compare ; circumcentre O ; incentre I / lines ; perpendicular bisectors of sides ; bisectors of angles / equal distance ; to the vertices ; to the sides / place ; inside, on the hypotenuse, outside ; always inside / angle ; ∠BOC = 2∠A ; ∠BIC = 90° + {1|2}∠A
= 넓이 공식 // The area formula
+ I와 세 꼭짓점을 이으면 삼각형 세 개로 나뉘어요. 밑변은 a, b, c 이고 높이는 모두 r이에요. // Join I to the vertices: three triangles with bases a, b, c and the same height r.
$ S = {1|2}ar + {1|2}br + {1|2}cr = {1|2}r(a + b + c)
+ 그래서 넓이와 둘레를 알면 r을 구할 수 있어요. // So area and perimeter together give r.
= 접선의 길이 // Lengths to the touching points
+ 한 꼭짓점에서 내접원이 닿는 두 점까지의 거리는 같아요. 직각삼각형 두 개가 합동이기 때문이에요. 그래서 세 변을 x, y, z 두 개씩의 합으로 나눌 수 있어요. // From a vertex, the two touching points are equally far, because two right triangles are congruent. So each side splits into two of three lengths x, y, z.
? 둘레 24, 내접원의 반지름 2인 삼각형의 넓이를 구하세요. // A triangle has perimeter 24 and inradius 2. Find its area.
> S = {1|2} × r × (둘레) || S = {1|2} × r × perimeter
> {1|2} × 2 × 24 = 24
? 세 변이 3, 4, 5인 직각삼각형의 내접원의 반지름을 구하세요. // Find the inradius of the right triangle with sides 3, 4, 5.
@ rt; 4; 3; 5
> S = {1|2} × 4 × 3 = 6 :: 직각을 낀 두 변으로 넓이를 구한다 // Area from the two legs
> {1|2} × r × (3 + 4 + 5) = 6r :: 같은 넓이를 r로 나타낸다 // The same area in terms of r
> 6r = 6 → r = 1
? 내심 I에 대해 ∠A = 60° 일 때 ∠BIC를 구하세요. // I is the incentre and ∠A = 60°. Find ∠BIC.
> ∠B + ∠C = 180° - 60° = 120°
> ∠IBC + ∠ICB = 120° ÷ 2 = 60° :: 이등분선이 반으로 나눈다 // The bisectors halve them
> ∠BIC = 180° - 60° = 120°
^ 공식으로도 90° + 30° = 120° // The formula agrees: 90° + 30° = 120°
? 세 변이 AB = 9, BC = 12, CA = 11 인 삼각형의 내접원이 BC와 닿는 점을 D라 할 때 BD를 구하세요. // In a triangle with AB = 9, BC = 12, CA = 11, the incircle touches BC at D. Find BD.
> BD = x 라 하면 CD = 12 - x || let BD = x, then CD = 12 - x
> AB에서: A까지 9 - x || on AB: 9 - x is left to A :: B에서 두 접점까지의 거리는 같다 // B is equally far from its two touching points
> AC에서: A까지 11 - (12 - x) = x - 1 || on AC: 11 - (12 - x) = x - 1 is left to A
> 9 - x = x - 1 :: A에서 두 접점까지의 거리도 같다 // A is equally far from its two as well
> 2x = 10 → x = 5
^ 5 + 7 = 12, 5 + 4 = 9, 7 + 4 = 11. 모두 맞아요! // 5 + 7 = 12, 5 + 4 = 9, 7 + 4 = 11. All correct!
! 내심에서 세 꼭짓점까지의 거리가 같다 :: 세 변까지의 거리가 같다 // I is equally far from the vertices :: It is equally far from the sides
! ∠BIC = 2∠A :: 그것은 외심이다. 내심은 90° + {1|2}∠A // ∠BIC = 2∠A :: That is for the circumcentre; here it is 90° + {1|2}∠A
! 넓이 = r × (둘레) :: {1|2} 을 잊지 않는다 // Area = r × perimeter :: Do not forget the {1|2}
& 넓이 30, 둘레 30이면 내접원의 반지름은? :: 2 // Area 30, perimeter 30. Inradius? :: 2
& ∠BIC = 115°이면 ∠A는? :: 50° // ∠BIC = 115°. ∠A? :: 50°
& 외심과 내심이 같은 점인 삼각형은? :: 정삼각형 // In which triangle do O and I coincide? :: The equilateral triangle
* 내심은 각의 이등분선의 교점, 세 변까지 같은 거리. 넓이 = {1|2}r × 둘레. // Incentre: angle bisectors meet; equal distance to the sides. Area = {1|2}r × perimeter.
# 평행사변형이 되는 조건
~ 문을 접었다 펴는 철문이나 공구 상자를 보면 작은 평행사변형이 잔뜩 있어요. 아무리 찌그러져도 마주 보는 변은 늘 나란해요. // Folding gates and toolboxes are full of little parallelograms. However they squash, opposite sides stay parallel.
~ 어떤 사각형이 평행사변형인지 확인하려면 무엇을 재면 될까요? 다 잴 필요는 없어요! // What must you measure to be sure a shape is a parallelogram? Not everything!
= 평행사변형의 성질 // What a parallelogram has
@ qd; par; 8; 5; 60°; 120° :: 마주 보는 변과 각은 같고, 이웃한 각의 합은 180° // Opposite sides and angles are equal; neighbouring angles add to 180°
+ 두 쌍의 대변이 평행한 사각형이 평행사변형이에요. 이 약속 하나에서 대변의 길이가 같고, 대각의 크기가 같고, 대각선이 서로를 이등분한다는 성질이 모두 나와요. // A parallelogram has two pairs of parallel sides. From this alone it follows that opposite sides are equal, opposite angles are equal, and the diagonals halve each other.
= 다섯 가지 조건: 하나면 충분! // Five tests: one is enough!
% 조건 ; 예 (대각선의 교점은 O) / 두 쌍의 대변이 평행 ; AB ∥ DC, AD ∥ BC / 두 쌍의 대변이 같다 ; AB = DC, AD = BC / 두 쌍의 대각이 같다 ; ∠A = ∠C, ∠B = ∠D / 대각선이 서로 이등분 ; OA = OC, OB = OD / 한 쌍의 대변이 평행하고 같다 ; AB ∥ DC, AB = DC // test ; example (diagonals meet at O) / both pairs of sides parallel ; AB ∥ DC, AD ∥ BC / both pairs of sides equal ; AB = DC, AD = BC / both pairs of angles equal ; ∠A = ∠C, ∠B = ∠D / diagonals halve each other ; OA = OC, OB = OD / one pair parallel and equal ; AB ∥ DC, AB = DC
= 함정: "한 쌍이 평행, 다른 쌍이 같다" // The trap: “one pair parallel, the other pair equal”
@ qd; trap; 9; 5; 65°; 65° :: 등변사다리꼴 : 위아래가 평행하고 옆의 두 변이 같지만 평행사변형이 아니다 // An isosceles trapezium: top and bottom parallel, slanted sides equal, yet not a parallelogram
+ 다섯째 조건은 반드시 "같은 한 쌍"이 평행하고 길이도 같아야 해요. // In the fifth test it must be the same pair that is both parallel and equal.
= 넓이도 나눠요 // Sharing the area
+ 두 대각선은 평행사변형을 넓이가 같은 삼각형 4개로 나눠요. 대각선이 서로를 이등분하므로 밑변과 높이가 같은 삼각형이 이어지거든요. // The two diagonals cut a parallelogram into 4 triangles of equal area, because neighbours have equal bases on the same diagonal and the same height.
? 평행사변형에서 한 각이 70°이면 이웃한 각은 몇 도일까요? // One angle of a parallelogram is 70°. Find its neighbour.
> 이웃한 두 각의 합 = 180° || neighbouring angles add to 180° :: 평행선에서 같은 쪽 안의 두 각 // Same-side interior angles of parallel lines
> 180° - 70° = 110°
? AB = DC = 5이고 AB와 DC가 평행한 사각형 ABCD는 평행사변형일까요? // In ABCD, AB = DC = 5 and AB is parallel to DC. Is it a parallelogram?
> AB ∥ DC,  AB = DC :: 같은 한 쌍이 평행하고 길이도 같다 // The same pair is both parallel and equal
> 평행사변형 || yes, a parallelogram :: 다섯째 조건 // The fifth test
? 평행사변형 ABCD의 두 대각선이 O에서 만나고 AC = 14 입니다. AO를 구하세요. // The diagonals of parallelogram ABCD meet at O and AC = 14. Find AO.
> AO = OC :: 대각선은 서로를 이등분한다 // The diagonals halve each other
> 14 ÷ 2 = 7
? 평행사변형 ABCD에서 AB = 6, AD = 10 이고 ∠A의 이등분선이 BC와 E에서 만납니다. EC를 구하세요. // In parallelogram ABCD, AB = 6 and AD = 10. The bisector of ∠A meets BC at E. Find EC.
> ∠DAE = ∠BEA :: AD ∥ BC 이므로 엇각 // Alternate angles, since AD ∥ BC
> ∠BAE = ∠DAE = ∠BEA :: 이등분선이므로 // Because of the bisector
> BE = BA = 6 :: 두 각이 같으므로 △BAE는 이등변삼각형 // Two equal angles make △BAE isosceles
> EC = 10 - 6 = 4 :: BC = AD = 10
! 한 쌍이 평행하고 다른 쌍의 길이가 같으면 된다 :: 등변사다리꼴일 수 있다. 같은 쌍이어야 한다 // One pair parallel and the other pair equal is enough :: It may be an isosceles trapezium; it must be the same pair
! 평행사변형의 두 대각선은 길이가 같다 :: 서로 이등분할 뿐, 같은 것은 직사각형이다 // The diagonals of a parallelogram are equal :: They only halve each other; equal diagonals mean a rectangle
! 이웃한 각은 같다 :: 마주 보는 각이 같고, 이웃한 각은 합이 180°이다 // Neighbouring angles are equal :: Opposite angles are equal; neighbours add to 180°
& ∠A = 100°이면 ∠C는? :: 100° // ∠A = 100°. ∠C? :: 100°
& 넓이 40인 평행사변형에서 △OAB의 넓이는? :: 10 // Area 40. Area of △OAB? :: 10
& ∠A : ∠B = 2 : 1 이면 ∠A는? :: 120° // ∠A : ∠B = 2 : 1. ∠A? :: 120°
* 다섯 조건 중 하나만 확인하면 평행사변형. "같은 한 쌍이 평행하고 같다"를 조심! // Any one of five tests is enough. Watch “the same pair, parallel and equal”.
# 여러 가지 사각형
~ 정사각형은 직사각형일까요? "아니, 정사각형은 정사각형이지!"라고 하고 싶지만, 정사각형은 직사각형이면서 마름모예요. 강아지가 동물이면서 포유류인 것처럼요. // Is a square a rectangle? You may want to say “no, a square is a square!”, but it is a rectangle and a rhombus as well, just as a puppy is both a mammal and an animal.
~ 사각형 가족의 족보를 그려 볼까요? // Shall we draw the family tree of the quadrilaterals?
= 사각형의 족보 // The family tree
+ 사각형 → 사다리꼴 → 평행사변형 → 직사각형과 마름모 → 정사각형. 아래로 갈수록 조건이 하나씩 더해지고, 위의 성질을 모두 물려받아요. // Quadrilateral → trapezium → parallelogram → rectangle and rhombus → square. Each step adds a condition and inherits everything above it.
% 이름 ; 약속 / 사다리꼴 ; 한 쌍의 대변이 평행 / 평행사변형 ; 두 쌍의 대변이 평행 / 직사각형 ; 네 각이 모두 같다 (90°) / 마름모 ; 네 변이 모두 같다 / 정사각형 ; 네 각도 네 변도 모두 같다 // name ; definition / trapezium ; one pair of parallel sides / parallelogram ; two pairs of parallel sides / rectangle ; four equal angles (90°) / rhombus ; four equal sides / square ; four equal angles and four equal sides
= 대각선으로 구별하기 // Telling them apart by diagonals
% 사각형 ; 서로 이등분 ; 길이가 같다 ; 수직 / 평행사변형 ; ○ ; × ; × / 직사각형 ; ○ ; ○ ; × / 마름모 ; ○ ; × ; ○ / 정사각형 ; ○ ; ○ ; ○ / 등변사다리꼴 ; × ; ○ ; × // shape ; halve each other ; equal ; perpendicular / parallelogram ; ○ ; × ; × / rectangle ; ○ ; ○ ; × / rhombus ; ○ ; × ; ○ / square ; ○ ; ○ ; ○ / isosceles trapezium ; × ; ○ ; ×
+ 그래서 평행사변형에 "대각선이 같다"를 더하면 직사각형, "대각선이 수직이다"를 더하면 마름모가 돼요. // So a parallelogram with equal diagonals is a rectangle, and one with perpendicular diagonals is a rhombus.
= 마름모의 넓이 // Area of a rhombus
@ qd; rho; ; ; 55°; 125° :: 네 변이 모두 같은 평행사변형 // A parallelogram with four equal sides
+ 대각선이 서로 수직으로 이등분하므로, 두 대각선을 가로와 세로로 하는 직사각형의 꼭 절반이에요. // Its diagonals cross at right angles in their middles, so it fills exactly half the rectangle with those lengths.
$ S = {1|2} × (대각선) × (다른 대각선) // S = {1|2} × (one diagonal) × (the other)
= 넓이가 같은 삼각형 // Triangles of equal area
+ 밑변이 같고 꼭짓점이 밑변과 평행한 직선 위에서 움직이면 넓이는 그대로예요. 밑변과 높이가 모두 변하지 않으니까요. // If the base stays and the top slides along a line parallel to it, the area does not change: base and height are the same.
? 두 대각선이 6, 8인 마름모의 넓이를 구하세요. // Find the area of a rhombus with diagonals 6 and 8.
> 마름모의 두 대각선은 서로 수직 || the diagonals of a rhombus are perpendicular :: 그래서 두 대각선을 가로, 세로로 하는 직사각형의 절반이다 // So it is half the rectangle built on the diagonals
> {1|2} × 6 × 8 = 24
^ 3, 4를 낀 직각삼각형 네 개: 4 × 6 = 24. 같아요! // Four right triangles with legs 3 and 4: 4 × 6 = 24. It matches!
? 평행사변형에서 두 대각선의 길이가 같으면 어떤 사각형일까요? // What is a parallelogram with equal diagonals?
> AB = DC, BC 는 공통, AC = DB || AB = DC, BC is shared, AC = DB
> △ABC ≡ △DCB :: 세 변이 같다 (SSS) // Three equal sides (SSS)
> ∠B = ∠C,  ∠B + ∠C = 180° → 90° :: 이웃한 두 각이 같으면서 합이 180° // Neighbours are equal and add to 180°
> 직사각형 || a rectangle
? 등변사다리꼴에서 아래 밑각이 65°일 때 위쪽 각을 구하세요. // A base angle of an isosceles trapezium is 65°. Find an upper angle.
@ qd; trap; ; ; 65°; 65°
> 위각 + 아래각 = 180° || upper + lower = 180° :: 위아래가 평행하므로 // Because top and bottom are parallel
> 180° - 65° = 115°
? 마름모 ABCD에서 ∠A = 70° 이고 대각선의 교점이 O일 때 ∠ABO를 구하세요. // In rhombus ABCD, ∠A = 70° and the diagonals meet at O. Find ∠ABO.
> ∠AOB = 90° :: 마름모의 대각선은 수직이다 // Diagonals of a rhombus are perpendicular
> ∠BAO = 70° ÷ 2 = 35° :: 대각선은 각을 이등분한다 // A diagonal bisects the angle
> ∠ABO = 90° - 35° = 55°
! 정사각형은 직사각형이 아니다 :: 네 각이 같으므로 직사각형이기도 하다 // A square is not a rectangle :: Its four angles are equal, so it is one
! 대각선이 수직이면 마름모이다 :: 평행사변형이라는 조건이 함께 있어야 한다 // Perpendicular diagonals mean a rhombus :: It must also be a parallelogram
! 마름모의 넓이 = 대각선 × 대각선 :: 절반이다 // Area of a rhombus = product of diagonals :: It is half of that
& 대각선이 같고 수직인 평행사변형은? :: 정사각형 // A parallelogram with equal, perpendicular diagonals? :: A square
& 이웃한 두 변이 같은 평행사변형은? :: 마름모 // A parallelogram with two equal neighbouring sides? :: A rhombus
& 한 각이 90°인 평행사변형은? :: 직사각형 // A parallelogram with one angle of 90°? :: A rectangle
* 대각선을 보라! 같으면 직사각형, 수직이면 마름모, 둘 다면 정사각형. // Look at a parallelogram’s diagonals: equal → rectangle, perpendicular → rhombus, both → square.`;

  W.g2u7 = `
# 닮은 도형
~ 사진을 손가락으로 벌려 확대하면 얼굴은 그대로인데 크기만 커져요. 하지만 옆으로만 늘리면 얼굴이 찌그러지죠. 모양이 그대로인 확대만 "닮음"이에요. // Spread two fingers on a photo: the face stays the same, only bigger. Stretch it sideways and the face is squashed. Only enlarging without squashing is “similar”.
~ 지도, 설계도, 모형 비행기도 모두 진짜와 닮은 도형이에요. // Maps, blueprints and model planes are all similar to the real thing.
= 닮음의 뜻 // What similar means
+ 한 도형을 일정한 비율로 확대하거나 축소한 것이 다른 도형과 합동이면 두 도형은 닮은 도형이에요. 기호는 ∽ 를 써요. // If enlarging or shrinking one figure by a fixed factor makes it congruent to another, the two are similar, written ∽.
@ sim; 4,5,3; 8,10,6 :: 모든 변이 똑같이 2배, 각은 그대로 // Every side is doubled, the angles stay the same
= 닮음비 // Similarity ratio
$ △ABC ∽ △DEF → AB : DE = BC : EF = CA : FD
+ 대응변의 길이의 비가 닮음비예요. 이름을 쓸 때 대응하는 꼭짓점의 순서를 맞추면, 이름만 보고도 짝을 찾을 수 있어요. // The ratio of matching sides is the similarity ratio. If the vertices are named in matching order, the names alone show the pairs.
@ tb; △ABC,A,B,C/△DEF,D,E,F :: 같은 자리에 있는 글자끼리 짝 // Letters in the same place are partners
= 비례식 풀기 // Solving a proportion
- 짝이 되는 변을 찾아요. // Find the matching sides.
- 작은 것 : 큰 것 = 작은 것 : 큰 것 순서로 써요. // Write small : large = small : large.
- 안쪽끼리의 곱 = 바깥쪽끼리의 곱으로 풀어요. // Product of the insides = product of the outsides.
$ 2 : 3 = 8 : x → 2x = 24 → x = 12
= 언제나 닮은 도형들 // Always similar
+ 모든 원, 모든 정사각형, 모든 정삼각형처럼 모양이 하나로 정해진 도형은 언제나 닮음이에요. 직사각형, 마름모, 이등변삼각형은 홀쭉이도 뚱뚱이도 있어서 늘 닮은 것은 아니에요. // Figures with only one possible shape are always similar: all circles, all squares, all equilateral triangles. Rectangles, rhombuses and isosceles triangles can be thin or fat, so they are not always similar.
+ 합동은 닮음비가 1 : 1 인 특별한 닮음이에요. // Congruence is similarity with ratio 1 : 1.
? 닮은 두 삼각형의 대응변이 4와 6입니다. 닮음비를 구하세요. // Matching sides of two similar triangles are 4 and 6. Find the ratio.
> 대응변의 비 = 닮음비 || ratio of matching sides = similarity ratio :: 비를 구한 뒤 가장 간단한 자연수로 줄인다 // Write the ratio, then reduce it
> 4 : 6 = 2 : 3 :: 가장 간단한 자연수의 비로 쓴다 // Use the simplest whole numbers
? 닮음비가 2 : 3 이고 작은 쪽의 변이 8일 때 큰 쪽의 대응변을 구하세요. // The ratio is 2 : 3 and a side of the smaller is 8. Find the matching side of the larger.
> 2 : 3 = 8 : x
> 2x = 3 × 8 = 24
> x = 12
^ 2가 8이 되려면 4배, 3의 4배는 12. 맞아요! // 2 becomes 8 by × 4, and 3 × 4 = 12. Correct!
? 모든 정사각형은 서로 닮았을까요? 모든 직사각형은 어떨까요? // Are all squares similar? What about all rectangles?
> 정사각형: 각은 모두 90°, 변의 비도 늘 같다 → 모두 닮음 || squares: angles 90° and sides always in one ratio → always similar
> 직사각형: 2 × 3 과 2 × 7 || rectangles: 2 × 3 and 2 × 7 :: 각은 같아도 변의 비가 다르다 // Same angles, different side ratios
> 직사각형은 늘 닮은 것은 아니다 || rectangles are not always similar
? 가로 20, 세로 30인 직사각형에서 짧은 변과 평행하게 잘라 원래와 닮은 작은 직사각형을 만들려고 합니다. 잘라 낸 직사각형의 긴 변이 20일 때 짧은 변은? // From a 20 by 30 rectangle you cut a strip parallel to the short side so that the strip is similar to the original. Its long side is 20. Find its short side.
> 짧은 변 : 긴 변 = 20 : 30 = 2 : 3 || short : long = 20 : 30 = 2 : 3 :: 원래 직사각형의 모양 // The shape of the original
> x : 20 = 2 : 3 :: 잘라 낸 것도 같은 모양 // The strip has the same shape
> 3x = 40 → x = {40|3}
! 2 : 3 = x : 8 로 쓴다 :: 작은 쪽의 변이 8이면 2 : 3 = 8 : x // Write 2 : 3 = x : 8 :: If the smaller side is 8, it is 2 : 3 = 8 : x
! 닮음비가 2 : 3 이면 각도 2 : 3 이다 :: 각의 크기는 변하지 않는다 // Ratio 2 : 3 means the angles are 2 : 3 too :: Angles do not change
! 각이 모두 같은 사각형은 닮음이다 :: 삼각형만 그렇다. 직사각형은 변의 비도 봐야 한다 // Quadrilaterals with equal angles are similar :: Only triangles; for rectangles check side ratios too
& 닮음비 1 : 1 은? :: 합동 // Ratio 1 : 1 means? :: Congruent
& 1 : 50000 지도에서 4 cm는 실제로? :: 200000 cm = 2 km // 4 cm on a 1 : 50000 map is? :: 200000 cm = 2 km
& 모든 원은 닮았을까요? :: 네 // Are all circles similar? :: Yes
* 각은 그대로, 변은 모두 같은 비. 짝을 맞추어 비례식을 쓴다. // Same angles, one ratio for every side. Match the pairs, then write the proportion.
# 삼각형의 닮음 조건
~ 셜록 홈스가 멀리 있는 나무의 높이를 재려고 해요. 나무에 오르지 않고, 지팡이의 그림자만으로! 지팡이와 나무가 만드는 두 삼각형이 닮았다는 것만 알면 끝이에요. // Sherlock wants the height of a distant tree without climbing it, using only the shadow of a cane. All that is needed is to know that two triangles are similar.
~ 그런데 여섯 가지(변 셋, 각 셋)를 다 확인해야 할까요? 아니에요! // Must we check all six things, three sides and three angles? No!
= 세 가지 지름길 // Three shortcuts
% 조건 ; 확인할 것 ; 합동 조건과 견주면 / SSS 닮음 ; 세 쌍의 변의 비가 같다 ; 길이 대신 비 / SAS 닮음 ; 두 쌍의 변의 비와 끼인각이 같다 ; 길이 대신 비 / AA 닮음 ; 두 쌍의 각이 같다 ; 변은 필요 없다! // test ; check ; compared with congruence / SSS ; three equal side ratios ; ratios instead of lengths / SAS ; two equal ratios and the angle between ; ratios instead of lengths / AA ; two pairs of equal angles ; no sides needed!
+ 각이 두 개만 같으면 남은 한 각은 180°에서 빼니까 저절로 같아요. 그래서 AA면 충분하고, 가장 자주 쓰여요. // If two angles match, the third matches automatically from 180°. So AA is enough, and it is the one used most.
@ tri; ; 50°; 60°
@ tri; 70°; ; 60° :: 남은 각을 구하면 둘 다 50°, 60°, 70° → AA 닮음 // Find the missing angles: both are 50°, 60°, 70° → AA
= 겹친 삼각형 떼어 보기 // Pulling apart overlapping triangles
- 두 삼각형이 함께 쓰는 각(공통각)을 찾아 표시해요. // Mark the angle both triangles share.
- 같은 각이 하나 더 있는지, 또는 공통각을 낀 변의 비가 같은지 봐요. // Look for one more equal angle, or equal ratios of the sides beside the shared one.
- 작은 삼각형을 떼어 큰 삼각형과 같은 방향으로 다시 그려요. 뒤집힌 경우가 많아요! // Redraw the small one facing the same way as the large. It is often flipped!
- 이름의 순서를 맞추어 비례식을 써요. // Name them in matching order and write the proportion.
= 큰 변은 큰 변끼리 // Long with long
+ 변의 짝을 모를 때는 짧은 변부터 차례로 늘어놓고 비를 구해요. 6, 8, 10과 3, 4, 5는 순서대로 2배씩이에요. // If you do not know the pairs, list sides from short to long: 6, 8, 10 against 3, 4, 5 gives 2 every time.
? 두 삼각형의 변이 3, 4, 5와 6, 8, 10입니다. 닮았을까요? // Two triangles have sides 3, 4, 5 and 6, 8, 10. Are they similar?
@ sim; 4,5,3; 8,10,6
> 3 : 6 = 1 : 2,  4 : 8 = 1 : 2,  5 : 10 = 1 : 2 :: 짧은 변부터 짝짓는다 // Pair them from the shortest
> SSS 닮음, 닮음비 1 : 2 || similar by SSS, ratio 1 : 2
? 두 각이 50°, 60°인 삼각형과 60°, 70°인 삼각형은 닮았을까요? // One triangle has angles 50° and 60°, another 60° and 70°. Similar?
> 180° - 50° - 60° = 70° :: 첫 삼각형의 남은 각 // Third angle of the first
> 180° - 60° - 70° = 50° :: 둘째 삼각형의 남은 각 // Third angle of the second
> 둘 다 50°, 60°, 70° → AA 닮음 || both 50°, 60°, 70° → similar by AA
? △ABC에서 AB = 6, AC = 9이고 AB 위의 AD = 3, AC 위의 AE = 2 입니다. 닮은 삼각형을 찾으세요. // In △ABC, AB = 6 and AC = 9. D is on AB with AD = 3 and E is on AC with AE = 2. Find the similar triangles.
> ∠A는 공통 || ∠A is shared
> AD : AB = 3 : 6 = 1 : 2,  AE : AC = 2 : 9 :: 이대로 짝지으면 비가 다르다 // Paired this way, the ratios differ
> AE : AB = 2 : 6 = 1 : 3,  AD : AC = 3 : 9 = 1 : 3 :: 뒤집어서 짝지으면 비가 같다! // Flip the pairing and they agree!
> △AED ∽ △ABC :: SAS 닮음. A→A, E→B, D→C // By SAS: A→A, E→B, D→C
? △ABC의 변 BC 위의 점 D에 대해 ∠BAD = ∠C 이고 AB = 6, BC = 9 입니다. BD를 구하세요. // D lies on side BC of △ABC with ∠BAD = ∠C, AB = 6 and BC = 9. Find BD.
> ∠B는 공통,  ∠BAD = ∠C || ∠B is shared,  ∠BAD = ∠C
> △DBA ∽ △ABC :: AA 닮음. D→A, B→B, A→C // By AA: D→A, B→B, A→C
> BD : BA = BA : BC :: 대응변의 비 // Ratio of matching sides
> BD : 6 = 6 : 9
> 9 × BD = 36 → BD = 4
! 각 하나가 같으면 닮음이다 :: 두 각이 같거나, 끼인각과 두 변의 비가 같아야 한다 // One equal angle is enough :: You need two angles, or the angle between two sides in equal ratio
! SAS에서 아무 각이나 같으면 된다 :: 비가 같은 두 변 사이의 끼인각이어야 한다 // Any equal angle works in SAS :: It must lie between the two sides compared
! 겹친 삼각형은 늘 같은 쪽 변끼리 짝이다 :: 뒤집혀 있을 수 있으니 같은 각을 먼저 표시한다 // In overlapping triangles, sides on the same line always pair up :: They may be flipped; mark equal angles first
& 예각이 하나 같은 두 직각삼각형은? :: AA 닮음 // Two right triangles with one equal acute angle? :: Similar by AA
& 변이 2, 3, 4와 4, 6, 9는? :: 닮음이 아니다. 4 : 9 만 다르다 // Sides 2, 3, 4 and 4, 6, 9? :: Not similar; 4 : 9 differs
& 정삼각형 두 개는? :: 언제나 닮음 // Two equilateral triangles? :: Always similar
* 두 각만 같으면 닮음(AA). 겹쳤으면 떼어서 같은 방향으로. // Two equal angles are enough (AA). If they overlap, pull them apart.
# 직각삼각형 속의 닮음
~ 피자 한 조각 같은 직각삼각형의 직각에서 빗변으로 선을 하나만 그어 보세요. 신기하게도 크기가 다른 쌍둥이 삼각형이 세 개 생겨요! // Draw a single line from the right angle of a right triangle to its hypotenuse. Like magic, three triangles of the same shape appear!
~ 큰 것 하나, 중간 것 하나, 작은 것 하나. 모두 닮았어요. // One large, one medium, one small, and all similar.
= 왜 모두 닮았을까? // Why are they all similar?
@ gr; -1,14,-1.5,7; G0,0,13,0; G0,0,4,6; G4,6,13,0; G4,0,4,6; =; p4,6,A; p0,0,B; p13,0,C; p4,0,H :: ∠A = 90°, AH ⊥ BC. 큰 △ABC 안에 △HBA와 △HAC // ∠A = 90°, AH ⊥ BC. Inside △ABC are △HBA and △HAC
+ △ABC와 △HBA는 ∠B를 함께 쓰고 직각이 하나씩 있어요 → AA. △ABC와 △HAC는 ∠C를 함께 쓰고 직각이 있어요 → AA. 그래서 셋이 모두 닮음! // △ABC and △HBA share ∠B and each has a right angle → AA. △ABC and △HAC share ∠C and each has a right angle → AA. So all three are similar!
$ △ABC ∽ △HBA ∽ △HAC
= 공식 세 가지 // Three rules
$ AB^2 = BH × BC
$ AC^2 = CH × CB
$ AH^2 = BH × CH
+ 외우는 법: 변의 제곱은 "그 변과 같은 쪽 조각 × 빗변 전체", 가운데 수선의 제곱은 "두 조각의 곱"이에요. // To remember: a side squared is “the piece on its side × the whole hypotenuse”; the middle height squared is “piece × piece”.
= 비례식에서 나오는 과정 // Where the rule comes from
- △HBA ∽ △HAC 에서 짝을 맞춰요. BH ↔ AH, HA ↔ HC // In △HBA ∽ △HAC the partners are BH ↔ AH and HA ↔ HC
- 비례식을 써요. BH : AH = AH : CH // Write the proportion BH : AH = AH : CH
- 안쪽끼리, 바깥쪽끼리 곱해요. AH^2 = BH × CH // Multiply insides and outsides: AH^2 = BH × CH
= 넓이로 구하는 높이 // The height from the area
$ AB × AC = BC × AH
+ 같은 삼각형의 넓이를 두 가지로 나타낸 것이에요. 세 변을 모두 알 때는 이 식이 가장 빨라요. // It is one triangle’s area written in two ways, and the quickest route when all three sides are known.
? 빗변이 수선으로 4와 9로 나뉘었습니다. 수선의 길이 h를 구하세요. // The height cuts the hypotenuse into 4 and 9. Find the height h.
> h^2 = 4 × 9 = 36 :: 두 조각의 곱 // Piece × piece
> h = 6 :: 길이이므로 양수. 6 × 6 = 36 // A length is positive, and 6 × 6 = 36
? 빗변의 조각이 3과 9일 때, 3 쪽의 변의 길이 x를 구하세요. // The pieces of the hypotenuse are 3 and 9. Find the side x next to the 3.
> 빗변 = 3 + 9 = 12 || hypotenuse = 3 + 9 = 12 :: 조각이 아니라 전체를 곱한다 // Use the whole, not the piece
> x^2 = 3 × 12 = 36
> x = 6
? 두 변이 6, 8, 빗변이 10인 직각삼각형의 빗변에 내린 높이를 구하세요. // A right triangle has legs 6 and 8 and hypotenuse 10. Find the height to the hypotenuse.
> 6 × 8 = 10 × h :: 넓이의 2배를 두 가지로 // Twice the area in two ways
> h = 4.8
? 위의 직각삼각형(6, 8, 10)에서 수선의 발이 빗변을 나누는 두 조각의 길이를 구하세요. // In that triangle (6, 8, 10), find the two pieces of the hypotenuse.
> 6^2 = p × 10 → p = 3.6 :: 6 쪽의 조각 // The piece next to 6
> 8^2 = q × 10 → q = 6.4 :: 8 쪽의 조각 // The piece next to 8
^ 3.6 + 6.4 = 10, 3.6 × 6.4 = 23.04 = 4.8^2. 완벽해요! // 3.6 + 6.4 = 10 and 3.6 × 6.4 = 23.04 = 4.8^2. Perfect!
! AB^2 = BH × CH :: 두 조각의 곱은 수선의 제곱 AH^2 이다 // AB^2 = BH × CH :: Piece × piece is the height squared, AH^2
! 3과 9로 나뉘면 x^2 = 3 × 9 :: 변의 제곱은 3 × 12 이다 // Pieces 3 and 9 give x^2 = 3 × 9 :: A side squared is 3 × 12
! 직각이 없어도 쓸 수 있다 :: 직각에서 빗변에 수선을 내렸을 때만 쓴다 // It works in any triangle :: Only for the height from a right angle to the hypotenuse
& 두 조각이 2와 8이면 수선은? :: 4 // Pieces 2 and 8. Height? :: 4
& 조각이 4와 5일 때 4 쪽의 변은? :: 6 (4 × 9 = 36) // Pieces 4 and 5. Side next to 4? :: 6 (4 × 9 = 36)
& 닮은 삼각형은 모두 몇 개? :: 3개 // How many similar triangles are there? :: 3
* 변² = 자기 쪽 조각 × 빗변, 수선² = 조각 × 조각. // Side² = own piece × hypotenuse; height² = piece × piece.
# 평행선과 선분의 비
~ 공책의 줄 위에 자를 비스듬히 놓아 보세요. 줄 간격이 같으면 자도 똑같은 길이로 잘려요. 평행선은 비율을 배달하는 우체부예요. // Lay a ruler at a slant across lined paper. Equal line spacing cuts the ruler into equal pieces. Parallel lines deliver ratios like a postman.
~ 이 성질만 있으면 막대를 정확히 7등분하는 것도 문제없어요! // With this you can even cut a stick into exactly 7 equal parts!
= 삼각형 속의 평행선 // A parallel line inside a triangle
@ gr; -0.5,8.5,-0.8,5.5; G0,0,8,0; G0,0,3,5; G3,5,8,0; G1.2,2,6,2; p3,5,A; p0,0,B; p8,0,C; p1.2,2,D; p6,2,E :: DE ∥ BC 이면 △ADE ∽ △ABC // If DE ∥ BC then △ADE ∽ △ABC
$ AD : AB = AE : AC = DE : BC
$ AD : DB = AE : EC
+ 두 식은 비슷해 보이지만 달라요. DE가 들어가면 반드시 전체 AB와 비교하고, 조각끼리 비교할 때는 DE가 없어요. // The two look alike but differ. When DE is involved, compare with the whole AB. When comparing pieces, DE is not there.
= 평행선 사이의 비 // Between parallel lines
+ 세 평행선을 두 직선이 가로지르면, 한 직선이 a : b 로 잘릴 때 다른 직선도 a : b 로 잘려요. // If two lines cross three parallels and one is cut in the ratio a : b, so is the other.
$ l ∥ m ∥ n → a : b = a′ : b′
= 중점을 이으면 절반 // Join midpoints, get half
$ M, N이 중점 → MN ∥ BC,  MN = {1|2}BC // M, N midpoints → MN ∥ BC,  MN = {1|2}BC
+ 평행선과 비의 성질에서 비가 1 : 2 인 특별한 경우예요. 거꾸로 한 변의 중점에서 평행선을 그으면 다른 변의 중점도 지나요. // This is the special case with ratio 1 : 2. Backwards: a parallel through one midpoint also passes the other midpoint.
= 각의 이등분선 // The angle bisector
$ AD가 ∠A의 이등분선 → AB : AC = BD : DC // AD bisects ∠A → AB : AC = BD : DC
+ 이등분선은 맞은편 변을 반으로 나누는 것이 아니라 양옆 두 변의 비로 나눠요. 긴 변 쪽 조각이 더 길어요. // The bisector does not halve the opposite side. It cuts it in the ratio of the two neighbouring sides, with the longer piece next to the longer side.
? DE ∥ BC, AD = 4, DB = 6, AE = 6 일 때 EC를 구하세요. // DE ∥ BC, AD = 4, DB = 6, AE = 6. Find EC.
> 4 : 6 = 6 : EC :: 조각끼리의 비 // Ratio of pieces
> 4 × EC = 36
> EC = 9
? DE ∥ BC, AD = 2, AB = 5, BC = 10 일 때 DE를 구하세요. // DE ∥ BC, AD = 2, AB = 5, BC = 10. Find DE.
> AD : AB = DE : BC :: DE가 있으므로 전체 AB를 쓴다 // DE is involved, so use the whole AB
> 2 : 5 = DE : 10
> 5 × DE = 20 → DE = 4
? AB = 6, AC = 9, BC = 10 이고 AD가 ∠A의 이등분선일 때 BD를 구하세요. // AB = 6, AC = 9, BC = 10 and AD bisects ∠A. Find BD.
> BD : DC = 6 : 9 = 2 : 3 :: 양옆 두 변의 비 // Ratio of the neighbouring sides
> BD = 10 × {2|5} = 4 :: 10을 2 : 3 으로 나눈다 // Share 10 in the ratio 2 : 3
^ 4 : 6 = 2 : 3. 맞아요! // 4 : 6 = 2 : 3. Correct!
? 사다리꼴 ABCD에서 AD ∥ BC, AD = 6, BC = 12 입니다. AB를 위에서부터 1 : 2 로 나누는 점을 지나 밑변과 평행한 선분 EF의 길이를 구하세요. // In trapezium ABCD, AD ∥ BC, AD = 6, BC = 12. EF is parallel to them through the point dividing AB in the ratio 1 : 2 from the top. Find EF.
> A에서 DC와 평행한 선을 긋는다 || draw a line from A parallel to DC :: 평행사변형과 삼각형으로 나눈다 // Split it into a parallelogram and a triangle
> 평행사변형 쪽 = 6 || parallelogram part = 6
> 삼각형의 밑변 = 12 - 6 = 6 || base of the triangle = 12 - 6 = 6
> 삼각형 쪽 = 6 × {1|3} = 2 || triangle part = 6 × {1|3} = 2 :: 위에서 {1|3} 지점 // One third of the way down
> EF = 6 + 2 = 8
^ 위에서 아래까지 6에서 12로 6 늘어요. {1|3} 지점이면 2 늘어 8. 맞아요! // From top to bottom the width grows by 6. A third of the way it has grown 2, making 8. Correct!
! AD : DB = DE : BC :: DE가 있으면 AD : AB = DE : BC // AD : DB = DE : BC :: With DE, use AD : AB = DE : BC
! 각의 이등분선은 맞은편 변을 반으로 나눈다 :: 이등변삼각형일 때만 그렇다 // An angle bisector halves the opposite side :: Only when the two sides are equal
! 비만 같으면 눈으로 봐서 평행이 아니어도 된다 :: 비가 같으면 정말로 평행하다. 거꾸로도 성립한다 // Equal ratios do not guarantee parallel lines :: They do: the statement works both ways
& BC = 14 이고 두 변의 중점을 이으면? :: 7 // BC = 14. The segment joining the midpoints of the other sides? :: 7
& AD : DB = 1 : 2, BC = 9 이면 DE는? :: 3 // AD : DB = 1 : 2 and BC = 9. DE? :: 3
& AB = AC 이면 이등분선은 BC를? :: 1 : 1, 반으로 나눈다 // If AB = AC, the bisector cuts BC? :: 1 : 1, in half
* 조각끼리면 AD : DB, 평행한 선분이 나오면 AD : AB. // Pieces: AD : DB. With the parallel segment: AD : AB.
# 무게중심
~ 두꺼운 종이로 삼각형을 오려 연필 끝에 올려 보세요. 딱 한 점에서만 떨어지지 않고 균형을 잡아요. 그 점을 계산으로 찾을 수 있을까요? // Cut a triangle from thick card and balance it on a pencil tip. It stays only at one point. Can we find that point by geometry?
~ 그 점이 무게중심이에요. 서커스 묘기의 비밀이 중2 수학에 있답니다! // That point is the centroid. The secret of the circus trick is in Grade 8 maths!
= 중선과 무게중심 // Medians and the centroid
+ 꼭짓점과 마주 보는 변의 중점을 이은 선분이 중선이에요. 세 중선은 언제나 한 점에서 만나고, 그 점이 무게중심 G예요. // A median joins a vertex to the midpoint of the opposite side. The three medians always meet at one point, the centroid G.
@ gr; -1,10,-1,7; G0,0,9,0; G0,0,3,6; G3,6,9,0; G3,6,4.5,0; G0,0,6,3; p3,6,A; p0,0,B; p9,0,C; p4.5,0,D; p4,2,G :: AD는 중선. AG : GD = 2 : 1 // AD is a median, and AG : GD = 2 : 1
$ AG : GD = 2 : 1
+ 꼭짓점 쪽이 언제나 2예요. 그래서 AG는 중선의 {2|3}, GD는 중선의 {1|3} 이에요. // The part next to the vertex is always the 2. So AG is {2|3} of the median and GD is {1|3}.
= 넓이도 공평하게 // The area is shared fairly
+ 중선 하나는 삼각형의 넓이를 반으로 나눠요. 밑변이 반씩이고 높이가 같으니까요. // One median halves the area: equal bases and the same height.
+ 세 중선은 넓이를 똑같은 6조각으로 나눠요. 그래서 △GAB, △GBC, △GCA는 각각 2조각씩, 전체의 {1|3} 이에요. // Three medians cut it into 6 equal pieces. So △GAB, △GBC and △GCA have two pieces each, {1|3} of the whole.
% 부분 ; 조각 ; 전체의 / △GBD ; 1 ; {1|6} / △GBC ; 2 ; {1|3} / △ABD ; 3 ; {1|2} // part ; pieces ; of the whole / △GBD ; 1 ; {1|6} / △GBC ; 2 ; {1|3} / △ABD ; 3 ; {1|2}
= 세 중심 구별하기 // Three different centres
% 이름 ; 만나는 선 ; 기억할 것 / 외심 ; 변의 수직이등분선 ; 꼭짓점까지 같은 거리 / 내심 ; 각의 이등분선 ; 변까지 같은 거리 / 무게중심 ; 중선 ; 2 : 1 // name ; lines ; remember / circumcentre ; perpendicular bisectors ; equal distance to vertices / incentre ; angle bisectors ; equal distance to sides / centroid ; medians ; 2 : 1
+ 정삼각형에서는 셋이 모두 한 점이고, 이등변삼각형에서는 셋이 모두 접은 자국 위에 있어요. // In an equilateral triangle all three coincide; in an isosceles one all lie on the fold line.
? 중선 AD = 12 이고 G가 무게중심일 때 AG를 구하세요. // The median AD = 12 and G is the centroid. Find AG.
> AG : GD = 2 : 1
> AG = 12 × {2|3} = 8
? GD = 5 일 때 중선 AD의 길이를 구하세요. // GD = 5. Find the median AD.
> AG = 2 × 5 = 10
> AD = 10 + 5 = 15
? 삼각형의 넓이가 30일 때 △GBC의 넓이를 구하세요. // The triangle has area 30. Find the area of △GBC.
> 세 중선은 넓이를 6등분하고, △GBC는 그중 2조각 || the medians make 6 equal parts and △GBC is 2 of them
> 30 ÷ 3 = 10 :: 6조각 가운데 2조각 // Two of the six pieces
? 직각삼각형의 빗변이 18입니다. 직각인 꼭짓점 A에서 무게중심 G까지의 거리를 구하세요. // A right triangle has hypotenuse 18. Find the distance from the right-angle vertex A to the centroid G.
> D는 빗변의 중점 = 외심 || D is the midpoint of the hypotenuse = circumcentre :: 직각삼각형의 외심은 빗변의 중점 // True in every right triangle
> AD = 18 ÷ 2 = 9 :: 외심에서 세 꼭짓점까지 같은 거리 // Equal distance to all vertices
> AG = 9 × {2|3} = 6
! AG : GD = 1 : 2 :: 꼭짓점 쪽이 2이다 // AG : GD = 1 : 2 :: The part near the vertex is the 2
! AG = {1|2}AD :: 전체를 3으로 나눈 것 가운데 2이므로 {2|3} // AG = {1|2}AD :: Two of three parts: {2|3}
! 무게중심은 각의 이등분선의 교점이다 :: 중선의 교점이다. 각의 이등분선은 내심 // The centroid is where angle bisectors meet :: Medians meet there; bisectors give the incentre
& AG = 14 이면 GD는? :: 7 // AG = 14. GD? :: 7
& △GAB = 8 이면 전체 넓이는? :: 24 // △GAB = 8. The whole area? :: 24
& 넓이 48인 삼각형을 세 중선으로 나눈 한 조각은? :: 8 // One of the six pieces when the area is 48? :: 8
* 중선 셋의 교점. 꼭짓점 쪽부터 2 : 1, 넓이는 6등분. // Medians meet; 2 : 1 from the vertex; six equal areas.
# 길이, 넓이, 부피의 비
~ 지름 20 cm 피자 두 판과 지름 40 cm 피자 한 판의 값이 같아요. 어느 쪽을 살까요? 지름이 2배면 넓이는 2배가 아니라 4배예요! // Two 20 cm pizzas cost the same as one 40 cm pizza. Which should you buy? Twice as wide does not mean twice the area. It means four times!
~ 닮음비를 알면 넓이와 부피는 계산하지 않고도 비교할 수 있어요. // Know the similarity ratio and you can compare areas and volumes without working them out.
= 비가 변하는 규칙 // How the ratio changes
$ 길이 m : n,  넓이 m^2 : n^2,  부피 m^3 : n^3 // length m : n,  area m^2 : n^2,  volume m^3 : n^3
+ 넓이는 가로도 m배, 세로도 m배라서 m × m배. 부피는 높이까지 m배라서 m × m × m배예요. // Area grows in width and height, so m × m. Volume grows in depth too, so m × m × m.
@ tb; 1,2,3,4/1,4,9,16/1,8,27,64 :: 닮음비가 1, 2, 3, 4배면 넓이는 둘째 줄, 부피는 셋째 줄 // For length factors 1, 2, 3, 4: areas in row two, volumes in row three
% 재는 것 ; 비 / 변, 높이, 둘레, 모선 ; m : n / 밑넓이, 옆넓이, 겉넓이 ; m² : n² / 부피, 들이, 같은 재료의 무게 ; m³ : n³ // quantity ; ratio / sides, height, perimeter ; m : n / base, side and surface areas ; m² : n² / volume, capacity, weight of the same material ; m³ : n³
= 거꾸로 찾기 // Going backwards
- 넓이의 비를 보면 어떤 수의 제곱인지 찾아 닮음비로 돌아가요. 9 : 25 → 3 : 5 // From an area ratio, find the squares: 9 : 25 → 3 : 5
- 부피의 비는 세제곱을 찾아요. 8 : 27 → 2 : 3 // From a volume ratio, find the cubes: 8 : 27 → 2 : 3
- 닮음비를 얻으면 어디로든 갈 수 있어요. // Once you have the length ratio you can go anywhere.
= 잘린 뿔 // Cut cones
+ 원뿔을 높이의 절반에서 자르면 위쪽 작은 뿔은 전체와 닮음비 1 : 2, 부피 1 : 8 이에요. 그래서 아래쪽(원뿔대)은 8 − 1 = 7, 위 : 아래 = 1 : 7 이에요. // Cut a cone at half its height: the small top is 1 : 2 in length and 1 : 8 in volume. The bottom is 8 − 1 = 7, so top : bottom = 1 : 7.
@ bar; 1:1; 7:7 :: 높이의 절반에서 잘랐을 때 위와 아래의 부피 // Volumes of the top and bottom when cut at half height
? 닮음비가 2 : 5 일 때 넓이의 비를 구하세요. // The similarity ratio is 2 : 5. Find the ratio of areas.
> 넓이의 비는 닮음비의 제곱 || area ratio = square of the similarity ratio :: 가로와 세로가 모두 커지므로 // Both width and height grow
> 2^2 : 5^2 = 4 : 25
? 닮은 두 컵의 높이가 3 : 4이고 작은 컵의 부피가 270입니다. 큰 컵의 부피를 구하세요. // Two similar cups have heights 3 : 4. The smaller holds 270. How much does the larger hold?
> 3^3 : 4^3 = 27 : 64 :: 부피의 비 // Ratio of volumes
> 27 : 64 = 270 : x
> x = 640 :: 27이 270이 되려면 10배 // 27 becomes 270 by × 10
? 반지름 20 cm 피자가 반지름 10 cm 피자의 2배 값이면 어느 쪽이 이득일까요? // A pizza of radius 20 cm costs twice as much as one of radius 10 cm. Which is the better deal?
> 닮음비 10 : 20 = 1 : 2 || ratio 10 : 20 = 1 : 2
> 넓이의 비 1 : 4 || areas 1 : 4 :: 큰 피자의 양은 4배 // Four times as much pizza
> 값은 2배, 양은 4배 → 큰 피자 || twice the price, four times the pizza → the large one
? 높이 12 cm 인 원뿔 모양 그릇에 1분에 똑같은 양씩 물을 넣습니다. 높이 4 cm 까지 차는 데 2분이 걸렸다면, 가득 채우려면 몇 분이 더 걸릴까요? // Water flows at a steady rate into a cone-shaped cup 12 cm tall. It takes 2 minutes to reach 4 cm. How many more minutes to fill it?
> 4 : 12 = 1 : 3 :: 물이 이루는 원뿔과 그릇은 닮음 // The water and the cup are similar cones
> 1^3 : 3^3 = 1 : 27 :: 부피의 비 // Ratio of volumes
> 2 × 27 = 54 :: 가득 차는 데 걸리는 전체 시간 // Total time to fill
> 54 - 2 = 52
> 52분 || 52 minutes
! 닮음비 1 : 2 이면 부피도 1 : 2 이다 :: 1 : 8 이다 // Ratio 1 : 2 makes volumes 1 : 2 :: They are 1 : 8
! 둘레의 비는 m² : n² 이다 :: 둘레는 길이이므로 m : n 이다 // Perimeters are m² : n² :: A perimeter is a length: m : n
! 절반 높이에서 자르면 위와 아래의 부피는 1 : 8 이다 :: 1 : 8 은 위와 전체이다. 위와 아래는 1 : 7 // Cut at half height, top : bottom is 1 : 8 :: That is top : whole; top : bottom is 1 : 7
& 넓이의 비 16 : 49 이면 닮음비는? :: 4 : 7 // Areas 16 : 49. Length ratio? :: 4 : 7
& 모형 자동차가 {1|10} 크기면 겉넓이는? :: {1|100} // A {1|10} scale model has what fraction of the surface? :: {1|100}
& 닮음비 1 : 3, 작은 쪽 겉넓이 5이면 큰 쪽은? :: 45 // Ratio 1 : 3, small surface 5. Large? :: 45
* 길이 m : n → 넓이는 제곱, 부피는 세제곱. // Length m : n → square for area, cube for volume.`;
})(typeof window !== 'undefined' ? window : globalThis);
