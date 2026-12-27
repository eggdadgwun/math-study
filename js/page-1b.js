/* 중1 핵심 정리 페이지 (6~10단원). 형식은 page-lib.js 첫머리 */
(function (G) {
  const W = G.MS.pageText;

  W.g1u6 = `
# 직선, 반직선, 선분
~ 레이저 포인터를 하늘로 쏘면 빛은 한 점에서 시작해 끝없이 날아가요. 연필은 양쪽 끝이 있고요. 그럼 양쪽으로 모두 끝없이 뻗은 것은? 세상에는 없지만 머릿속에는 그릴 수 있어요. 바로 직선이에요. // Point a laser at the sky: the light starts at one point and never ends. A pencil has two ends. And something endless both ways? It exists only in our minds: a line.
= 세 가지 곧은 선 // Three straight things
% 이름 ; 끝점 ; 기호 읽기 ; 비슷한 것 / 직선 AB ; 없다 ; 양쪽 화살표 ; 끝없는 철길 / 반직선 AB ; A 하나 ; A에서 B쪽으로 ; 레이저 빛 / 선분 AB ; A와 B 둘 ; 화살표 없음 ; 연필 // name ; end points ; drawn with ; like / line AB ; none ; arrows both ways ; endless railway / ray AB ; only A ; an arrow from A through B ; laser beam / segment AB ; A and B ; no arrows ; a pencil
@ gr; -4,5,-1,1; G-4,0,5,0; p-2,0,A; p1,0,B; p3,0,C :: 한 직선 위의 세 점 // Three points on one line
= 같은 것과 다른 것 // Same or different?
+ 직선은 끝이 없으니 직선 AB, BC, CA가 모두 같아요. // A line has no ends, so lines AB, BC and CA are all the same.
+ 반직선은 시작점과 방향이 모두 같아야 같아요. 반직선 AB와 AC는 둘 다 A에서 오른쪽으로 가니 같지만, 반직선 AB와 BA는 시작점도 방향도 달라요. // Rays match only if the start and the direction both match. Rays AB and AC both leave A to the right, so they are the same. Rays AB and BA differ in both.
+ 선분은 양 끝점이 같아야 같아요. 선분 AB와 BA는 같지만 선분 AC는 달라요. // Segments match if their end points match. AB and BA are the same segment, AC is not.
= 두 점을 지나는 직선은 하나 // Two points fix one line
+ 못 하나로 막대를 벽에 고정하면 빙글빙글 돌지만, 못 두 개를 박으면 꼼짝도 안 해요. 점 하나를 지나는 직선은 끝없이 많고, 두 점을 지나는 직선은 딱 하나예요. // One nail lets a stick spin; two nails hold it still. Endless lines pass through one point, but only one passes through two.
+ 두 점 A, B를 잇는 선 가운데 가장 짧은 것이 선분 AB이고, 그 길이를 두 점 사이의 거리라고 해요. 선분을 똑같이 둘로 나누는 점이 중점이에요. // The shortest path from A to B is segment AB; its length is the distance between them. The point that halves it is the midpoint.
? 한 직선 위에 A, B, C, D가 차례로 있습니다. 반직선 BC와 같은 것은? 반직선 BA, BD, CB, CD // A, B, C, D lie in order on a line. Which equals ray BC: ray BA, BD, CB or CD?
> 반직선 BC: 시작점 B, 오른쪽 || ray BC: starts at B, goes right :: 시작점과 방향을 적는다 // Note the start and the direction
> BA는 왼쪽, CB와 CD는 시작점이 C || BA goes left; CB and CD start at C
> 반직선 BD || ray BD :: 시작점 B, 방향 오른쪽이 모두 같다 // Same start, same direction
? 어느 세 점도 한 직선 위에 있지 않은 다섯 점이 있습니다. 두 점을 지나는 직선과 반직선은 각각 몇 개일까요? // Five points, no three on a line. How many lines and how many rays pass through two of them?
@ reg; 5; ; ; all
> 5 × 4 = 20 :: 시작점 5가지, 방향을 정하는 점 4가지. 반직선은 순서가 중요하다 // 5 starts and 4 directions; order matters for rays
> 반직선 20개 || 20 rays
> 20 ÷ 2 = 10 :: 직선은 AB와 BA가 같으므로 2로 나눈다 // Lines AB and BA are the same, so halve
> 직선 10개 || 10 lines
? 선분 AB의 중점이 M, 선분 MB의 중점이 N이고 MN = 4 cm입니다. AN의 길이는? // M is the midpoint of AB, N the midpoint of MB, and MN = 4 cm. Find AN.
@ bar; 8:AM; 4:4; 4:NB
> MB = 2 × 4 = 8 :: N이 MB의 중점 // N halves MB
> AM = MB = 8 :: M이 AB의 중점 // M halves AB
> AN = AM + MN = 8 + 4 = 12 (cm)
! 반직선 AB = 반직선 BA :: 시작점과 방향이 모두 다르다 // Ray AB = ray BA :: Both the start and the direction differ
! AM = MB이면 M은 중점 :: M이 선분 AB 위에 있어야 한다 // AM = MB means M is the midpoint :: M must also lie on segment AB
& 한 점을 지나는 직선은 몇 개? :: 끝없이 많다 // How many lines pass through one point? :: Endlessly many
& 네 점(어느 세 점도 한 직선 위에 없음)을 잇는 선분은? :: 4 × 3 ÷ 2 = 6개 // Segments joining four points, no three in line? :: 4 × 3 ÷ 2 = 6
& AB = 10이고 M이 중점이면 AM은? :: 5 // AB = 10, M the midpoint. AM? :: 5
* 직선은 끝 없음, 반직선은 시작점과 방향, 선분은 양 끝점. // Line: no ends. Ray: start and direction. Segment: two ends.
# 각의 종류
~ 피자를 자르면 뾰족한 조각, 책 모서리처럼 반듯한 조각, 넓적한 조각이 나와요. 얼마나 벌어졌는지를 재는 것이 각도예요. 변이 아무리 길어도 벌어진 정도가 같으면 같은 각이에요! // Cut a pizza and some slices are narrow, some square like the corner of a book, some wide. An angle measures how far open it is. Longer sides do not make a bigger angle!
= 벌어진 정도로 이름 붙이기 // Names by size
% 이름 ; 크기 ; 어디에 있을까? / 예각 ; 0°보다 크고 90°보다 작다 ; 피자 한 조각 / 직각 ; 90° ; 책의 모서리 / 둔각 ; 90°보다 크고 180°보다 작다 ; 펼친 부채 / 평각 ; 180° ; 활짝 편 책 // name ; size ; where? / acute ; between 0° and 90° ; a pizza slice / right ; 90° ; the corner of a book / obtuse ; between 90° and 180° ; an open fan / straight ; 180° ; a book laid flat
@ an; 50; 50°; 130° :: 한 직선 위의 두 각: 예각 50°와 둔각 130°를 더하면 평각 180° // On a straight line an acute 50° and an obtuse 130° make 180°
= 각의 이름 읽기 // Reading an angle’s name
+ ∠ABC는 꼭짓점이 B인 각이에요. 가운데 글자가 항상 꼭짓점! A에서 B로 갔다가 C로 꺾어 가는 길이라고 생각하세요. // ∠ABC has its vertex at B. The middle letter is always the vertex: walk from A to B, then turn to C.
= 두 가지 180° 도구 // The straight-line tool
+ 한 직선 위에 모인 각을 모두 더하면 180°예요. 모르는 각을 x로 놓고 더하면 방정식이 돼요. // Angles sitting on a straight line add to 180°. Call an unknown x, add them up and you have an equation.
+ 비로 주어지면 전체를 몫만큼 나눠요. 180°를 2 : 3 : 4로 나누면 한 몫은 180° ÷ 9 = 20°. 그래서 40°, 60°, 80°예요. // If a ratio is given, share the total. Split 180° as 2 : 3 : 4: one share is 180° ÷ 9 = 20°, giving 40°, 60°, 80°.
@ bar; 2:40°; 3:60°; 4:80°
= 시계 속의 각 // Angles in a clock
+ 시계 한 바퀴는 360°, 숫자 사이 한 칸은 30°예요. 분침은 1분에 6°, 시침은 1분에 0.5° 움직여요. // A clock face is 360°, with 30° between numbers. The minute hand moves 6° a minute, the hour hand 0.5°.
? 한 직선 위의 세 각이 x + 20°, 2x, 3x − 20° 입니다. 가장 큰 각은? // Three angles on a line are x + 20°, 2x and 3x − 20°. What is the largest?
> (x + 20) + 2x + (3x − 20) = 180 :: 한 직선 위의 각의 합은 180° // They add to 180°
> 6x = 180 → x = 30
> 50°, 60°, 70° :: 각각에 x = 30을 넣는다 // Put x = 30 into each
> 70°
^ 50 + 60 + 70 = 180
? 직선 AB 위의 점 O에서 반직선 OC, OD를 그어 ∠AOC = 90°, ∠COD = {1|3}∠DOB 가 되었습니다. ∠COD는? (D는 ∠COB 안에 있음) // O is on line AB. Rays OC and OD give ∠AOC = 90° and ∠COD = {1|3}∠DOB, with D inside ∠COB. Find ∠COD.
@ bar; 90:90°; 22.5:?; 67.5:DOB
> ∠COB = 180° − 90° = 90° :: 평각에서 직각을 뺀다 // Straight angle minus right angle
> ∠COD = x,  ∠DOB = 3x :: 세 배 관계 // One is three times the other
> x + 3x = 90°
> x = 22.5°
? 시계가 2시 20분을 가리킬 때 두 바늘이 이루는 작은 각은? // What is the smaller angle between the hands at 2:20?
> 분침: 20 × 6° = 120° || minute hand: 20 × 6° = 120° :: 12를 기준으로 잰다 // Measured from 12
> 시침: 2 × 30° + 20 × 0.5° = 70° || hour hand: 2 × 30° + 20 × 0.5° = 70° :: 20분 동안 시침도 움직였다! // The hour hand moved too!
> 120° − 70° = 50°
! 변을 길게 그리면 각이 커진다 :: 각은 벌어진 정도이다 // Longer sides make a bigger angle :: An angle is only the opening
! 90°도 예각이다 :: 90°는 직각. 예각은 90°보다 작다 // 90° is acute :: 90° is a right angle; acute is less
& 평각의 {1|3} 은? :: 60° // One third of a straight angle? :: 60°
& 6시 정각의 두 바늘이 이루는 각은? :: 180° // Angle between the hands at 6:00? :: 180°
& 예각 두 개를 더하면 늘 둔각일까요? :: 아니요. 20° + 30° = 50° // Do two acute angles always make an obtuse one? :: No, 20° + 30° = 50°
* 예각 < 90° < 둔각 < 180°. 한 직선 위의 각의 합은 180°. // Acute < 90° < obtuse < 180°. Angles on a line add to 180°.
# 맞꼭지각과 수선
~ 가위를 벌려 보세요. 손잡이 쪽이 벌어진 만큼 날 쪽도 똑같이 벌어져요. 반대편에 있는 두 각이 늘 쌍둥이처럼 같거든요. // Open a pair of scissors. The blades open exactly as much as the handles. The two opposite angles are always twins.
= 맞꼭지각 // Vertical angles
@ an; 55; 55°; 125°; 55° :: 두 직선이 만나면 마주 보는 각끼리 같다 // When two lines cross, opposite angles are equal
+ 두 직선이 만나면 네 개의 각이 생겨요. 이웃한 두 각은 더해서 180°이고, 마주 보는 두 각(맞꼭지각)은 서로 같아요. // Two crossing lines make four angles. Neighbours add to 180°, and opposite ones (vertical angles) are equal.
+ 까닭은 간단해요. 55°의 왼쪽 이웃은 180° − 55° = 125°, 그 이웃은 180° − 125° = 55°. 한 바퀴 돌면 제자리로 와요. // The reason is simple: the neighbour of 55° is 180° − 55° = 125°, and its neighbour is 180° − 125° = 55°. You come back to where you began.
= 수직과 수선 // Perpendicular lines
+ 두 직선이 90°로 만나면 수직이라 하고, 한 직선을 다른 직선의 수선이라고 해요. 네 각 중 하나만 90°여도 나머지가 모두 90°가 돼요. // Lines meeting at 90° are perpendicular. If one of the four angles is 90°, all of them are.
+ 선분의 중점을 지나면서 그 선분에 수직인 직선은 수직이등분선이에요. 이름 그대로 "수직으로, 똑같이 둘로 나누는 선"이지요. // A line through the midpoint of a segment and perpendicular to it is the perpendicular bisector.
= 점과 직선 사이의 거리 // Distance from a point to a line
@ gr; -1,7,-0.6,4.6; G-1,0,7,0; G3,4,3,0; G3,4,6,0; p3,4,P; p3,0,H; p6,0,A :: PH가 가장 짧다. PA는 비스듬해서 더 길다 // PH is the shortest; the slanted PA is longer
+ 횡단보도는 왜 길에 똑바로 놓여 있을까요? 그래야 가장 짧게 건널 수 있으니까요. 점에서 직선까지 여러 길 가운데 수선이 가장 짧고, 그 길이를 거리라고 해요. // Why do crosswalks go straight across? It is the shortest way. Of all paths from a point to a line the perpendicular is shortest, and its length is the distance.
? 두 직선이 만나 생긴 맞꼭지각이 2x + 15°와 5x − 30°입니다. x와 이웃한 각의 크기는? // Vertical angles are 2x + 15° and 5x − 30°. Find x and the neighbouring angle.
> 2x + 15 = 5x − 30 :: 맞꼭지각은 같다 // Vertical angles are equal
> 45 = 3x → x = 15
> 2 × 15 + 15 = 45° :: 맞꼭지각의 크기 // The size of the vertical angles
> 180° − 45° = 135° :: 이웃한 각은 더해서 180° // Neighbours add to 180°
? 세 직선이 한 점에서 만나 생긴 각 중 세 각이 차례로 x, 2x, 60°입니다. 이 셋은 한 직선 위에 놓입니다. x는? // Three lines meet at a point, making angles x, 2x and 60° in a row along a straight line. Find x.
@ bar; 40:x; 80:2x; 60:60°
> x + 2x + 60° = 180° :: 세 각이 평각을 채운다 // Together they fill a straight angle
> 3x = 120°
> x = 40°
? 점 A(3, −4)에서 x축까지의 거리와 y축까지의 거리는? // How far is A(3, −4) from the x-axis and from the y-axis?
@ gr; -2,5,-5,2; G3,-4,3,0; G3,-4,0,-4; p3,-4,A
> x축까지: ∣−4∣ = 4 || to the x-axis: ∣−4∣ = 4 :: 위아래로 잰 길이 = y좌표의 절댓값 // Vertical length = absolute value of y
> y축까지: ∣3∣ = 3 || to the y-axis: ∣3∣ = 3 :: 옆으로 잰 길이 = x좌표의 절댓값 // Horizontal length = absolute value of x
! 마주 보는 것처럼 보이면 맞꼭지각이다 :: 두 "직선"이 만나 생긴 각이어야 한다. 반직선 여러 개로 생긴 각은 아니다 // Any angles facing each other are vertical :: They must come from two straight lines crossing
! x축까지의 거리는 x좌표 :: x축까지는 위아래로 재므로 y좌표의 절댓값 // Distance to the x-axis is x :: You measure vertically, so it is the absolute value of y
& 네 각 중 하나가 100°면 나머지는? :: 80°, 100°, 80° // One of four angles is 100°. The rest? :: 80°, 100°, 80°
& 두 직선이 만나 생긴 맞꼭지각은 몇 쌍? :: 2쌍 // Pairs of vertical angles from two lines? :: 2
& 세 직선이 한 점에서 만나면 맞꼭지각은 몇 쌍? :: 직선 두 개를 고르는 방법 3가지 × 2 = 6쌍 // And from three lines through a point? :: 3 pairs of lines × 2 = 6
* 마주 보면 같고, 이웃하면 합이 180°. 거리는 수선의 길이. // Opposite: equal. Neighbours: 180° in all. Distance is measured along the perpendicular.
# 공간에서의 위치 관계
~ 고속도로의 고가도로와 그 아래 길을 떠올려 보세요. 두 길은 만나지도 않고, 나란하지도 않아요. 평면에서는 절대 일어날 수 없는 이 신기한 관계가 꼬인 위치예요. // Picture an overpass and the road below it. The roads never meet, yet they are not parallel. That is impossible on a flat page. Such lines are called skew.
= 두 직선의 관계 // Two lines
% 관계 ; 만나나? ; 한 평면에 담기나? / 한 점에서 만난다 ; 만난다 ; ○ / 평행하다 ; 안 만난다 ; ○ / 꼬인 위치 ; 안 만난다 ; × // relation ; do they meet? ; in one plane? / intersecting ; yes ; ○ / parallel ; no ; ○ / skew ; no ; ×
+ "안 만난다"에는 두 가지가 있다는 것이 핵심이에요. 같은 방향이면 평행, 다른 방향이면 꼬인 위치예요. // The key point: “never meet” has two versions. Same direction means parallel, different directions means skew.
= 직육면체로 확인하기 // Check with a box
@ so; box :: 모서리 12개로 모든 관계를 볼 수 있다 // Its 12 edges show every relation
+ 교실도 커다란 직육면체예요. 앞쪽 바닥 모서리 하나를 고르고 나머지 11개를 살펴보세요. 양 끝에서 2개씩 모두 4개와 만나고, 나란한 것이 3개, 남은 4개가 꼬인 위치예요. // Your classroom is a big box. Pick one floor edge and look at the other 11: four meet it (two at each end), three are parallel, and the remaining four are skew.
$ 12 = 1 + 4 + 3 + 4 : 자기 자신, 만남, 평행, 꼬임 // 12 = 1 + 4 + 3 + 4: itself, meeting, parallel, skew
- 먼저 만나는 것을 지워요. // First cross out those that meet it.
- 그다음 평행한 것을 지워요. // Then cross out the parallel ones.
- 남은 것이 꼬인 위치예요. // What is left is skew.
= 직선과 평면, 평면과 평면 // Lines and planes
% 짝 ; 있을 수 있는 관계 / 직선과 평면 ; 한 점에서 만남, 평행, 직선이 평면에 포함됨 / 평면과 평면 ; 한 직선에서 만남, 평행, 일치 // pair ; possible relations / line and plane ; meet at a point, parallel, line lies in the plane / two planes ; meet in a line, parallel, the same
+ 깃대가 땅에 수직이라고 말하려면 한쪽에서만 봐서는 안 돼요. 깃대의 밑을 지나는 땅 위의 서로 다른 두 직선과 모두 수직이면 충분해요. // To say a flagpole is perpendicular to the ground, one view is not enough. It must be perpendicular to two different lines on the ground through its foot, and that is sufficient.
? 삼각기둥에서 밑면의 한 모서리 AB와 꼬인 위치에 있는 모서리는 몇 개일까요? // In a triangular prism, how many edges are skew to a base edge AB?
> 모서리는 모두 9개 || 9 edges in all :: 위 3, 아래 3, 옆 3 // 3 top, 3 bottom, 3 upright
> 만나는 것: 4개 || meeting AB: 4 :: A에서 2개, B에서 2개 // Two at A and two at B
> 평행한 것: 1개 || parallel: 1 :: 반대쪽 밑면의 마주 보는 모서리 // The matching edge of the other base
> 9 − 1 − 4 − 1 = 3 :: 자기 자신도 뺀다 // Remove AB itself too
? 직육면체에서 한 면과 평행한 모서리, 수직인 모서리는 각각 몇 개일까요? // In a box, how many edges are parallel to one face, and how many are perpendicular?
@ so; box
> 평행: 4개 || parallel: 4 :: 마주 보는 면의 네 모서리 // The four edges of the opposite face
> 수직: 4개 || perpendicular: 4 :: 두 면을 잇는 네 모서리 // The four edges joining the two faces
^ 면에 포함된 4개까지 4 + 4 + 4 = 12. 모서리 전체와 맞아요. // With the 4 edges in the face, 4 + 4 + 4 = 12: all the edges.
? 공간에서 한 직선 l에 수직인 두 직선은 늘 평행할까요? // In space, are two lines perpendicular to the same line l always parallel?
> 평면에서는 평행하다 || on a flat page they are parallel
> 공간: 방 모서리 세 개를 떠올린다 || in space: picture the three edges at a room corner :: 세로 모서리에 수직인 바닥 모서리 두 개 // Two floor edges, both perpendicular to the upright one
> 두 모서리는 서로 만난다 || those two meet each other
> 늘 평행한 것은 아니다 || not always parallel :: 만날 수도, 꼬인 위치일 수도 있다 // They may meet or be skew
! 만나지 않으면 평행하다 :: 공간에서는 꼬인 위치도 있다 // Lines that never meet are parallel :: In space they may be skew
! 면 위에서 떨어져 보이면 꼬인 위치 :: 연장했을 때 만나는지도 확인한다 // They look apart, so they are skew :: Check whether they meet when extended
& 정육면체에서 한 모서리와 평행한 모서리는? :: 3개 // Edges parallel to one edge of a cube? :: 3
& 한 평면에 수직인 두 평면은 늘 평행할까요? :: 아니요. 옆벽과 앞벽은 만나요 // Are two planes perpendicular to a third always parallel? :: No, two walls can meet
& 사각뿔에서 밑면의 한 모서리와 꼬인 위치인 모서리는? :: 2개 // Edges of a square pyramid skew to a base edge? :: 2
* 만나면 지우고, 평행하면 지우고, 남으면 꼬인 위치. // Cross out meeting, cross out parallel; the rest are skew.
# 동위각, 엇각과 평행
~ 기차 레일이 정확히 나란한지 어떻게 확인할까요? 끝까지 걸어가 볼 필요는 없어요. 침목 하나가 두 레일과 만나는 각만 재 보면 돼요! // How do you check that rails are truly parallel? No need to walk to the end. Just measure the angles where one tie crosses both rails!
= 위치로 짝짓기 // Matching by position
@ pl; a; b; cor :: 동위각: 두 교차로에서 같은 자리에 있는 각 // Corresponding angles: the same corner at each crossing
@ pl; a; b; alt :: 엇각: 두 직선 사이에서 서로 엇갈린 각 // Alternate angles: between the lines, on opposite sides
+ 두 직선이 다른 한 직선과 만나면 교차로가 두 개 생겨요. 두 교차로의 "오른쪽 위"끼리처럼 자리가 같으면 동위각, 두 직선 사이에서 Z자 모양으로 엇갈리면 엇각이에요. // A line crossing two others makes two junctions. Same corner at both: corresponding. Between the lines in a Z shape: alternate.
= 평행하면 같다, 같으면 평행하다 // Parallel means equal, equal means parallel
$ l ∥ m ↔ 동위각이 같다 ↔ 엇각이 같다 // l ∥ m ↔ corresponding angles equal ↔ alternate angles equal
+ 이름만 동위각이라고 해서 같은 것은 아니에요. 두 직선이 평행할 때만 크기가 같아요. // The name alone does not make them equal. They are equal only when the lines are parallel.
+ 두 직선 사이의 같은 쪽 두 각(동측내각)은 평행할 때 합이 180°예요. // Two angles between parallel lines on the same side add to 180°.
@ pl; 110°; 70°; co
= 꺾인 선은 보조선으로 // Bent lines need a helper line
- 꺾인 점을 지나고 두 직선과 평행한 선을 그어요. // Through the bend draw a line parallel to both.
- 엇각으로 위쪽 각과 아래쪽 각을 옮겨요. // Move the upper and lower angles with alternate angles.
- 꺾인 각은 두 각의 합이에요. // The bend is their sum.
? 평행한 두 직선 l, m에서 동위각이 3x − 10°와 2x + 25°입니다. x와 그 각의 크기는? // On parallel lines, corresponding angles are 3x − 10° and 2x + 25°. Find x and the angle.
> 3x − 10 = 2x + 25 :: 평행하면 동위각이 같다 // Parallel, so they are equal
> x = 35
> 3 × 35 − 10 = 95°
? 평행선 사이에 꺾인 선이 있습니다. 위 직선과 이루는 각이 35°, 아래 직선과 이루는 각이 50°이고 꺾인 점이 두 직선 사이에 있을 때 꺾인 각은? // A bent line runs between parallel lines, making 35° with the upper and 50° with the lower. Find the angle at the bend.
> 꺾인 점에 평행선을 긋는다 || draw a parallel through the bend :: 보조선 하나로 각이 둘로 나뉜다 // The helper line splits the angle in two
> 위쪽 조각 = 35° || upper part = 35° :: 엇각 // Alternate angles
> 아래쪽 조각 = 50° || lower part = 50° :: 엇각 // Alternate angles
> 35° + 50° = 85°
? 직사각형 종이테이프를 접었더니 접힌 부분의 각이 그림처럼 겹쳤습니다. 접은 선과 테두리가 이루는 각이 65°일 때, 접힌 두 테두리 사이의 각 x는? // A paper strip is folded. The fold makes 65° with the edge. Find the angle x between the edge and the folded edge.
> 접은 각 = 접기 전의 각 = 65° || folded angle = original angle = 65° :: 종이를 접으면 겹친 각은 똑같다 // Folding copies the angle
> 엇각 = 65° || alternate angle = 65° :: 테이프의 두 테두리는 평행하다 // The strip’s edges are parallel
> x = 180° − 65° − 65° = 50° :: 삼각형의 두 각이 65°이다 // The triangle has two 65° angles
! 동위각은 언제나 같다 :: 두 직선이 평행할 때만 같다 // Corresponding angles are always equal :: Only when the lines are parallel
! 동측내각도 같다 :: 합이 180°이다 // Same-side interior angles are equal too :: They add to 180°
& 엇각이 80°와 100°이면 두 직선은 평행할까요? :: 아니요. 엇각이 다르다 // Alternate angles 80° and 100°: parallel? :: No, they differ
& 동측내각이 75°와 105°이면? :: 합이 180°이므로 평행 // Same-side interior angles 75° and 105°? :: They add to 180°, so parallel
& l ∥ m, m ∥ n이면 l과 n은? :: 평행하다 // l ∥ m and m ∥ n. l and n? :: Parallel
* 평행 ↔ 동위각 같음 ↔ 엇각 같음. 꺾이면 평행선 하나 더! // Parallel ↔ equal corresponding ↔ equal alternate. A bend needs one more parallel!`;

  W.g1u7 = `
# 작도
~ 옛 그리스 사람들은 재미있는 게임을 했어요. 규칙은 딱 하나. "눈금 없는 자와 컴퍼스만 써라!" 숫자를 전혀 쓰지 않고도 완벽한 정삼각형과 직각을 그려 내는 게임이에요. // The ancient Greeks played a game with one rule: use only an unmarked ruler and a compass! Without a single number you can draw a perfect equilateral triangle or right angle.
= 도구가 하는 일 // What each tool does
% 도구 ; 할 수 있는 일 ; 하면 안 되는 일 / 눈금 없는 자 ; 두 점을 잇는다, 선을 연장한다 ; 길이를 잰다 / 컴퍼스 ; 원을 그린다, 길이를 옮긴다 ; 각을 잰다 // tool ; allowed ; not allowed / unmarked ruler ; join two points, extend a line ; measure a length / compass ; draw circles, carry a length ; measure an angle
= 길이가 같은 선분 // Copying a segment
- 자로 직선을 긋고 한 점 C를 잡아요. // Draw a line and mark C on it.
- 컴퍼스를 선분 AB의 길이만큼 벌려요. // Open the compass to the length AB.
- C에 컴퍼스를 꽂고 원을 그려 직선과 만나는 점을 D라 해요. CD = AB! // From C draw an arc; where it cuts the line is D. CD = AB!
= 크기가 같은 각 // Copying an angle
+ 각도기가 없는데 어떻게 각을 옮길까요? 비밀은 삼각형이에요. 세 변의 길이가 같은 삼각형을 옆에 하나 더 만들면 각도 저절로 똑같아져요. // Without a protractor, how do you copy an angle? The secret is a triangle: build another one with the same three sides, and the angle copies itself.
- 원래 각의 꼭짓점 O에서 원을 그려 두 변과 만나는 점 A, B를 찍어요. // From the vertex O draw an arc cutting the sides at A and B.
- 새 반직선의 시작점 P에서 같은 반지름으로 원을 그려 만나는 점을 D라 해요. // From the start P of a new ray draw the same arc, meeting it at D.
- AB의 길이를 컴퍼스로 재어, D에서 같은 반지름의 원을 그려요. 두 원이 만나는 점이 C예요. // Take AB on the compass and draw an arc from D. Call the crossing C.
- 반직선 PC를 그으면 ∠CPD = ∠AOB! // Draw ray PC. Now ∠CPD = ∠AOB!
= 평행선의 작도 // Constructing a parallel line
+ 직선 밖의 점 P를 지나는 평행선은 각 옮기기로 그려요. 동위각(또는 엇각)을 똑같이 만들면 두 직선이 저절로 평행해지니까요. // To draw a parallel through P, copy an angle. Equal corresponding (or alternate) angles force the lines to be parallel.
? 선분 AB를 한 변으로 하는 정삼각형을 작도하는 순서를 쓰고, 왜 정삼각형인지 설명하세요. // List the steps to construct an equilateral triangle on AB and explain why it works.
@ tri; ; ; ; AB; ; ; eq
> A를 중심으로 반지름 AB인 원을 그린다 || draw a circle, centre A, radius AB
> B를 중심으로 반지름 AB인 원을 그린다 || draw a circle, centre B, radius AB
> 만나는 점 C를 A, B와 잇는다 || join the crossing C to A and B
> AC = AB,  BC = AB :: 원 위의 점은 중심에서 거리가 모두 같다 // Every point of a circle is equally far from its centre
> AB = BC = CA :: 세 변이 같으므로 정삼각형 // Three equal sides
? 각의 이등분선을 작도했습니다. 꼭짓점 O에서 그린 원이 두 변과 만나는 점을 A, B라 하고, A와 B에서 같은 반지름으로 그린 원의 교점을 P라 할 때, OP가 각을 이등분하는 까닭은? // To bisect an angle, an arc from O meets the sides at A and B, and equal arcs from A and B cross at P. Why does OP bisect the angle?
> OA = OB :: 같은 원의 반지름 // Radii of one circle
> AP = BP :: 같은 반지름으로 그린 원 // Arcs drawn with equal radii
> OP = OP :: 두 삼각형이 함께 쓰는 변 // Shared side
> △AOP ≡ △BOP :: 세 변이 같다 (SSS) // Three equal sides (SSS)
> ∠AOP = ∠BOP :: 합동이면 대응하는 각도 같다 // Congruent triangles have equal angles
? 자와 컴퍼스로 작도할 수 있는 각을 고르세요: 60°, 30°, 45°, 75° // Which of these can be constructed: 60°, 30°, 45°, 75°?
> 60° :: 정삼각형의 한 각 // An angle of an equilateral triangle
> 30° = 60° ÷ 2 :: 각의 이등분선 // Bisect it
> 45° = 90° ÷ 2 :: 수직이등분선으로 90°를 만들고 이등분 // Make 90° with a perpendicular bisector, then bisect
> 75° = 45° + 30° :: 두 각을 이어 붙인다 // Put two angles side by side
> 모두 작도할 수 있다 || all of them
! 자로 5 cm를 재어 옮긴다 :: 작도에서는 눈금을 쓰지 않는다. 길이는 컴퍼스로 옮긴다 // Measuring 5 cm with the ruler :: No marks allowed; carry lengths with the compass
! 각을 옮길 때 각도기를 쓴다 :: 세 변이 같은 삼각형을 만들어 옮긴다 // Using a protractor to copy an angle :: Copy a triangle with the same three sides
& 각을 옮길 때 원(호)은 모두 몇 번 그릴까요? :: 새 각에 2번, 원래 각에 1번, 길이 재기에 1번 // How many arcs copy an angle? :: One on the original, one to take AB, two on the new angle
& 정삼각형 작도는 어느 합동 조건과 관계가 깊을까요? :: SSS // Which congruence test is behind these constructions? :: SSS
& 22.5°도 작도할 수 있을까요? :: 네. 45°를 이등분 // Can 22.5° be constructed? :: Yes, bisect 45°
* 자는 긋기만, 컴퍼스는 길이 옮기기. 각은 삼각형으로 옮긴다. // The ruler only joins, the compass carries lengths, and triangles carry angles.
# 삼각형의 변의 조건
~ 빨대 세 개를 3 cm, 4 cm, 10 cm로 잘라 삼각형을 만들어 보세요. 아무리 애써도 안 돼요. 짧은 두 빨대가 서로 손을 잡지 못하거든요! // Cut straws of 3, 4 and 10 cm and try to make a triangle. It will not work: the two short straws cannot reach each other!
= 손이 닿아야 삼각형 // The short sides must reach
$ (가장 긴 변) < (나머지 두 변의 합) // longest side < sum of the other two
% 세 변 ; 비교 ; 결과 / 3, 4, 10 ; 3 + 4 < 10 ; 닿지 않는다 / 3, 4, 7 ; 3 + 4 = 7 ; 납작하게 눕는다 / 3, 4, 5 ; 3 + 4 > 5 ; 삼각형! // sides ; compare ; result / 3, 4, 10 ; 3 + 4 < 10 ; they do not reach / 3, 4, 7 ; 3 + 4 = 7 ; lies flat / 3, 4, 5 ; 3 + 4 > 5 ; a triangle!
@ bar; 10:10 :: 긴 변 10 // The long side, 10
@ bar; 3:3; 4:4; 3:? :: 짧은 두 변을 이어도 3만큼 모자란다 // The two short sides still fall 3 short
= 나머지 한 변의 범위 // The range of the third side
+ 두 변이 a, b이고 나머지 변이 x일 때, x가 너무 길어도 안 되고 너무 짧아도 안 돼요. // With two sides a and b, the third side x can be neither too long nor too short.
- x가 가장 길면: x < a + b // If x is longest: x < a + b
- x가 가장 길지 않으면: (큰 것) < (작은 것) + x 이므로 x는 두 변의 차보다 커야 해요. // If not: larger < smaller + x, so x is more than their difference.
$ ∣a − b∣ < x < a + b
+ 손목을 접었다 펴는 것과 같아요. 두 팔 사이를 거의 0°로 접으면 끝 사이는 차에 가깝고, 거의 180°로 펴면 합에 가까워요. 딱 0°, 딱 180°는 삼각형이 아니라서 등호는 붙지 않아요. // Think of opening a hinge. Nearly closed, the ends are about the difference apart; nearly straight, about the sum. Exactly closed or straight is no triangle, so there is no equals sign.
? 세 변이 (4, 5, 8), (2, 6, 9), (7, 7, 7), (5, 5, 10)인 것 중 삼각형이 되는 것은? // Which make a triangle: (4, 5, 8), (2, 6, 9), (7, 7, 7), (5, 5, 10)?
> 4 + 5 = 9 > 8 → ○ :: 가장 긴 변 8과 비교한다 // Compare with the longest side, 8
> 2 + 6 = 8 < 9 → ×
> 7 + 7 = 14 > 7 → ○
> 5 + 5 = 10 → × :: 같으면 납작하게 누워 삼각형이 아니다 // Equal means flat, not a triangle
> (4, 5, 8), (7, 7, 7)
? 두 변의 길이가 5 cm, 9 cm이고 나머지 한 변이 자연수일 때, 만들 수 있는 삼각형은 몇 개일까요? // Two sides are 5 cm and 9 cm and the third is a whole number. How many triangles are possible?
@ tri; ; ; ; x; 9; 5
> 9 − 5 < x < 9 + 5
> 4 < x < 14 :: 4와 14는 들어가지 않는다 // 4 and 14 are not included
> x = 5, 6, 7, 8, 9, 10, 11, 12, 13
> 9개 || 9 triangles
? 삼각형의 세 변이 x, x + 2, x + 5일 때 자연수 x의 가장 작은 값은? // A triangle has sides x, x + 2, x + 5. What is the smallest whole x?
> 가장 긴 변은 x + 5 || the longest side is x + 5
> x + 5 < x + (x + 2) :: 나머지 두 변의 합보다 짧아야 한다 // Shorter than the other two together
> x + 5 < 2x + 2
> 3 < x :: x를 오른쪽, 수를 왼쪽으로 모은다 // Collect x on the right and numbers on the left
> 가장 작은 자연수는 4 || the smallest is 4
^ x = 4이면 4, 6, 9 이고 4 + 6 = 10 > 9. x = 3이면 3, 5, 8 이고 3 + 5 = 8이라 안 돼요. // x = 4 gives 4, 6, 9 with 4 + 6 = 10 > 9. x = 3 gives 3, 5, 8 with 3 + 5 = 8, which fails.
! 아무 두 변의 합만 확인한다 :: 가장 긴 변과 나머지 두 변의 합을 비교한다 // Checking any two sides :: Compare the longest with the other two
! 4 < x < 14에서 x = 4도 된다 :: 등호가 없으므로 안 된다 // x = 4 works in 4 < x < 14 :: No equals sign, so it does not
& 1, 2, 3으로 삼각형이 될까요? :: 안 돼요 (1 + 2 = 3) // Do 1, 2, 3 make a triangle? :: No (1 + 2 = 3)
& 두 변이 6, 6이면 x의 범위는? :: 0 < x < 12 // Two sides are 6 and 6. Range of x? :: 0 < x < 12
& 둘레가 12인 삼각형의 가장 긴 변은 몇보다 작을까요? :: 6 (나머지 두 변의 합보다 짧아야 하므로) // Perimeter 12: the longest side is less than? :: 6, half the perimeter
* 가장 긴 변 < 나머지 두 변의 합. x는 차와 합 사이. // Longest < sum of the others. x lies between the difference and the sum.
# 삼각형이 하나로 정해지는 경우
~ 전화로 친구에게 내가 그린 삼각형을 똑같이 그리게 하고 싶어요. 변 세 개, 각 세 개를 모두 불러 줘야 할까요? 놀랍게도 세 가지만 잘 골라 말하면 충분해요! // You want a friend on the phone to draw exactly your triangle. Must you read out all three sides and all three angles? Surprisingly, three well-chosen facts are enough!
= 세 가지 설명서 // Three sets of instructions
% 알려 주는 것 ; 그리는 방법 / 세 변 ; 한 변을 긋고 양 끝에서 나머지 길이로 원을 그려 만나게 한다 / 두 변과 끼인각 ; 각을 먼저 그리고 두 변의 길이만큼 자른다 / 한 변과 양 끝 각 ; 변을 긋고 양 끝에서 각을 그려 만나게 한다 // you know ; how to draw it / three sides ; draw one, then arcs from both ends / two sides and the included angle ; draw the angle, mark the lengths / one side and both end angles ; draw the side, then the angles from its ends
@ tri; ; 60°; ; 7; ; 5 :: 두 변 5, 7과 그 사이의 각 60° : 하나로 정해진다 // Sides 5 and 7 with 60° between them: only one triangle
= 하나로 정해지지 않는 경우 // When it is not fixed
+ 세 각만 알 때: 모양은 같지만 크기가 다른 삼각형이 끝없이 나와요. 사진을 확대하고 축소하는 것과 같아요. // Only three angles: the same shape in endless sizes, like zooming a photo.
@ sim; 4,,; 6,, :: 각이 모두 같아도 크기는 다를 수 있다 // Equal angles, different sizes
+ 두 변과 끼인각이 아닌 각: 두 개가 나오기도 하고, 아예 안 되기도 해요. 문이 경첩에서 흔들리듯 한 변이 두 곳에서 바닥에 닿을 수 있거든요. // Two sides and an angle not between them: there may be two triangles or none, because the swinging side can touch the base in two places.
= 숨은 정보 찾기 // Finding hidden information
+ 두 각을 알면 나머지 한 각도 알 수 있어요. 세 각의 합이 180°니까요. 그래서 한 변과 아무 두 각만 알아도 "양 끝 각"으로 바꿀 수 있어요. // Two angles give the third, since they add to 180°. So one side and any two angles can be turned into “both end angles”.
? 다음 중 △ABC가 하나로 정해지는 것은? ㄱ. AB = 4, BC = 5, CA = 10 / ㄴ. BC = 6, ∠B = 40°, ∠C = 70° / ㄷ. AB = 5, BC = 7, ∠A = 50° // Which fix △ABC? (a) AB = 4, BC = 5, CA = 10 (b) BC = 6, ∠B = 40°, ∠C = 70° (c) AB = 5, BC = 7, ∠A = 50°
> 4 + 5 = 9 < 10 :: ㄱ은 삼각형이 아예 안 된다 // (a) is not a triangle at all
> BC와 양 끝 각 ∠B, ∠C || BC with end angles ∠B and ∠C :: ㄴ은 하나로 정해진다 // (b) is fixed
> ∠A는 AB와 CA 사이의 각 || ∠A lies between AB and CA :: ㄷ은 AB와 BC의 끼인각 ∠B가 아니므로 약속된 조건이 아니다 // (c) gives ∠A, not the included angle ∠B, so it is not one of the three cases
> ㄴ || (b)
? AB = 8 cm, ∠A = 65°일 때, 한 가지를 더 알면 삼각형이 하나로 정해집니다. 알맞은 것을 모두 고르세요: ∠B, ∠C, AC, BC // Given AB = 8 cm and ∠A = 65°, which one extra fact fixes the triangle: ∠B, ∠C, AC or BC?
> ∠B → ○ :: AB의 양 끝 각이 된다 // Both end angles of AB
> ∠C → ○ :: ∠B = 180° − 65° − ∠C 로 구할 수 있다 // It gives ∠B = 180° − 65° − ∠C
> AC → ○ :: ∠A가 AB와 AC의 끼인각이다 // ∠A is between AB and AC
> BC → × :: ∠A가 AB와 BC 사이에 있지 않다 // ∠A is not between AB and BC
> ∠B, ∠C, AC
? 한 변이 6 cm이고 두 각이 50°, 60°인 삼각형은 모두 몇 가지일까요? // How many different triangles have a 6 cm side and two angles of 50° and 60°?
> 나머지 각: 180° − 110° = 70° || third angle: 180° − 110° = 70°
> 6 cm의 양 끝 각: (50°, 60°), (60°, 70°), (50°, 70°) || end angles of the 6 cm side: (50°, 60°), (60°, 70°), (50°, 70°) :: 각이 변의 어디에 있는지 말하지 않았다 // The question does not say where the angles are
> 3가지 || 3 triangles :: 6 cm인 변의 맞은편 각이 70°, 50°, 60°로 서로 다르다 // The angle facing the 6 cm side is 70°, 50° or 60°
! 세 각을 알면 하나로 정해진다 :: 크기가 다른 삼각형이 끝없이 많다 // Three angles fix a triangle :: Endless sizes are possible
! 두 변과 한 각이면 된다 :: 그 각이 두 변의 끼인각이어야 한다 // Two sides and an angle are enough :: The angle must be between them
& 정삼각형은 무엇 하나만 알면 정해질까요? :: 한 변의 길이 // What single fact fixes an equilateral triangle? :: One side
& 세 변을 알 때 먼저 확인할 것은? :: 가장 긴 변이 나머지 두 변의 합보다 짧은지 // With three sides, what must you check first? :: That the longest is shorter than the other two together
& ∠A = 100°, ∠B = 90°, AB = 5라면? :: 두 각의 합이 180°를 넘어 삼각형이 안 된다 // ∠A = 100°, ∠B = 90°, AB = 5? :: Over 180°, so impossible
* 세 변 / 두 변과 끼인각 / 한 변과 양 끝 각. // Three sides / two sides and the included angle / one side and both end angles.
# 합동과 대응
~ 붕어빵 틀에서 나온 붕어빵은 뒤집혀 있어도, 비스듬히 놓여 있어도 똑같은 붕어빵이에요. 도형도 밀고, 돌리고, 뒤집어서 완전히 겹치면 똑같은 도형, 합동이에요. // Fish-shaped buns from one mould are the same bun, flipped or turned. Shapes that match exactly after sliding, turning or flipping are congruent.
= 대응: 겹치는 짝 // Corresponding parts
+ 두 도형을 겹쳤을 때 만나는 점, 변, 각을 서로 대응한다고 해요. 합동이면 대응변의 길이가 같고, 대응각의 크기가 같아요. // Parts that land on each other correspond. Congruent shapes have equal corresponding sides and equal corresponding angles.
$ △ABC ≡ △DEF
@ tb; △ABC,A,B,C/△DEF,D,E,F :: 이름의 순서가 곧 짝을 알려 준다 // The order of the letters tells you the pairs
- 첫 번째끼리: A ↔ D 이므로 ∠A = ∠D // First letters: A ↔ D, so ∠A = ∠D
- 첫 번째와 두 번째: AB ↔ DE 이므로 AB = DE // First two: AB ↔ DE, so AB = DE
- 뒤의 두 개: BC ↔ EF 이므로 BC = EF // Last two: BC ↔ EF, so BC = EF
+ 그래서 △ABC ≡ △EFD라고 순서를 바꿔 쓰면 전혀 다른 뜻이 돼요. 그림을 보지 않고 순서만으로 답할 수 있다는 것이 이 기호의 힘이에요. // So writing △ABC ≡ △EFD means something quite different. The power of the notation is that you can answer without a picture.
= 합동과 넓이 // Congruence and area
% 말 ; 맞을까? ; 까닭 / 합동이면 넓이가 같다 ; ○ ; 완전히 겹치니까 / 넓이가 같으면 합동이다 ; × ; 2 × 6 직사각형과 3 × 4 직사각형 / 둘레가 같으면 합동이다 ; × ; 1 × 5와 2 × 4 직사각형 // statement ; true? ; why / congruent means equal area ; ○ ; they match exactly / equal area means congruent ; × ; 2 × 6 and 3 × 4 rectangles / equal perimeter means congruent ; × ; 1 × 5 and 2 × 4 rectangles
? △ABC ≡ △PQR이고 AB = 7, BC = 9, ∠A = 80°, ∠Q = 35°입니다. PQ, QR, ∠R을 구하세요. // △ABC ≡ △PQR with AB = 7, BC = 9, ∠A = 80°, ∠Q = 35°. Find PQ, QR and ∠R.
@ tb; △ABC,A,B,C/△PQR,P,Q,R
> PQ = AB = 7 :: 앞의 두 글자끼리 // First two letters
> QR = BC = 9 :: 뒤의 두 글자끼리 // Last two letters
> ∠P = ∠A = 80° :: 첫 글자끼리 // First letters
> ∠R = 180° − 80° − 35° = 65° :: 삼각형의 세 각의 합은 180° // Angles add to 180°
? 사각형 ABCD ≡ 사각형 EFGH이고 ∠A = 75°, ∠B = 95°, ∠G = 120°입니다. ∠H는? // Quadrilaterals ABCD ≡ EFGH with ∠A = 75°, ∠B = 95°, ∠G = 120°. Find ∠H.
> ∠E = 75°,  ∠F = 95° :: A ↔ E,  B ↔ F
> ∠H = 360° − (75° + 95° + 120°) :: 사각형의 네 각의 합은 360° // Angles of a quadrilateral add to 360°
> 70°
? △ABC ≡ △DEF이고 AB = 2x + 1, DE = 11, EF = 3y − 2, BC = 13입니다. x + y는? // △ABC ≡ △DEF with AB = 2x + 1, DE = 11, EF = 3y − 2, BC = 13. Find x + y.
> 2x + 1 = 11 → x = 5 :: AB ↔ DE
> 3y − 2 = 13 → y = 5 :: EF ↔ BC
> x + y = 10
! 그림에서 비슷한 자리에 있는 변끼리 짝짓는다 :: 뒤집혀 있을 수 있으니 이름의 순서로 짝짓는다 // Pairing sides that look alike in the picture :: It may be flipped; use the order of letters
! 모양이 같으면 합동이다 :: 크기도 같아야 한다 // Same shape means congruent :: The size must match too
& 반지름이 같은 두 원은? :: 합동 // Two circles with equal radii? :: Congruent
& 넓이가 같은 두 정사각형은? :: 한 변이 같으므로 합동 // Two squares with equal area? :: Equal sides, so congruent
& △ABC ≡ △DEF에서 CA의 대응변은? :: FD // △ABC ≡ △DEF: which side matches CA? :: FD
* 합동 기호의 순서가 짝을 알려 준다. // The order of letters names the pairs.
# 합동 조건
~ 쌍둥이인지 확인하려고 머리카락 한 올까지 비교할 필요는 없어요. 삼각형도 마찬가지예요. 여섯 가지(변 3개, 각 3개)를 다 재지 않고 세 가지만 맞으면 합동이라고 자신 있게 말할 수 있어요. // To confirm twins you need not compare every hair. Triangles are the same: instead of all six measurements, three right ones are enough to be sure.
= 세 가지 합격 도장 // Three passing stamps
% 조건 ; 같아야 하는 것 ; 기억법 / SSS ; 세 변 ; 변변변 / SAS ; 두 변과 그 끼인각 ; 변각변 (각이 가운데) / ASA ; 한 변과 양 끝 각 ; 각변각 (변이 가운데) // test ; what must match ; memory / SSS ; three sides ; side side side / SAS ; two sides and the included angle ; the angle is in the middle / ASA ; one side and both end angles ; the side is in the middle
@ tri; ; 40°; ; 8; ; 5 :: SAS : 5와 8 사이에 40°가 끼어 있다 // SAS: 40° sits between 5 and 8
@ tri; ; 50°; 60°; 7 :: ASA : 7의 양 끝에 50°와 60° // ASA: 50° and 60° at the ends of 7
= 안 되는 것들 // The ones that fail
+ AAA: 크기가 다를 수 있어요. SSA(끼인각이 아닌 각): 두 가지 삼각형이 나올 수 있어요. 끼인각인지 확인하는 것이 가장 중요해요. // AAA: sizes may differ. SSA (angle not between): two different triangles may fit. Always check that the angle is included.
= 증명 쓰는 법 // Writing a proof
- 합동임을 보일 두 삼각형을 정해요. // Name the two triangles.
- 같은 것 세 가지를 까닭과 함께 한 줄씩 써요. (주어진 조건, 공통인 변, 맞꼭지각, 엇각…) // Give three equal parts, one per line with a reason (given, shared side, vertical angles, alternate angles …).
- 어느 합동 조건인지 쓰고 ≡로 마무리해요. // Name the test and finish with ≡.
? 두 선분 AB와 CD가 점 O에서 만나고 OA = OB, OC = OD입니다. △AOC ≡ △BOD임을 보이세요. // Segments AB and CD cross at O with OA = OB and OC = OD. Show △AOC ≡ △BOD.
> OA = OB,  OC = OD :: 주어진 조건 // Given
> ∠AOC = ∠BOD :: 맞꼭지각 // Vertical angles
> △AOC ≡ △BOD (SAS) :: 각이 두 변 사이에 끼어 있다 // The angle lies between the two sides
? AB ∥ DC이고 AB = DC인 사각형 ABCD에서 △ABD ≡ △CDB임을 보이세요. // In quadrilateral ABCD, AB ∥ DC and AB = DC. Show △ABD ≡ △CDB.
@ qd; par; DC; ; ; ; ; AB; D,C,B,A; 02
> AB = CD :: 주어진 조건 // Given
> BD = DB :: 두 삼각형이 함께 쓰는 변 // Shared side
> ∠ABD = ∠CDB :: AB ∥ DC이므로 엇각이 같다 // Alternate angles, since AB ∥ DC
> △ABD ≡ △CDB (SAS) :: 끼인각이 맞는지 확인! ∠B는 AB와 BD 사이 // Check the angle is included: ∠ABD is between AB and BD
? 정삼각형 ABC의 변 BC, CA 위에 BD = CE가 되도록 점 D, E를 잡았습니다. △ABD ≡ △BCE임을 보이고 ∠AFE의 크기를 구하세요. (F는 AD와 BE의 교점) // On an equilateral triangle ABC take D on BC and E on CA with BD = CE. Show △ABD ≡ △BCE and find ∠AFE, where F is where AD meets BE.
> AB = BC :: 정삼각형의 변 // Sides of an equilateral triangle
> BD = CE :: 주어진 조건 // Given
> ∠ABD = ∠BCE = 60° :: 정삼각형의 각 // Angles of an equilateral triangle
> △ABD ≡ △BCE (SAS)
> ∠BAD = ∠CBE :: 대응각. ●로 표시하자 // Corresponding angles; mark them ●
> ∠AFE = ∠BAF + ∠ABF :: 삼각형 ABF의 외각 // Exterior angle of triangle ABF
> = ● + (60° − ●) = 60° :: ∠ABF = 60° − ∠CBE
^ D와 E를 어디에 잡아도 늘 60°! 신기하지요? // It is always 60°, wherever D and E are. Surprising, isn’t it?
! 두 변과 한 각이 같으니 SAS :: 그 각이 두 변 사이에 있어야 SAS // Two sides and an angle, so SAS :: The angle must be between them
! 세 각이 같으니 합동 :: 크기가 다를 수 있다. 한 변이 더 필요하다 // Three equal angles, so congruent :: Sizes may differ; a side is needed
& 두 직각삼각형에서 직각을 낀 두 변이 각각 같으면? :: SAS 합동 // Right triangles with equal legs? :: SAS
& 이등변삼각형 꼭지각의 이등분선이 만드는 두 삼각형은? :: SAS 합동 // Bisecting the apex angle of an isosceles triangle gives? :: SAS congruent triangles
& 한 변과 두 각이 같은데 양 끝 각이 아니라면? :: 나머지 각을 구해 ASA로 바꾼다 // One side and two angles, but not both at its ends? :: Find the third angle, then use ASA
* SSS, SAS(끼인각!), ASA(양 끝 각!). // SSS, SAS (included angle!), ASA (both ends!).`;

  W.g1u8 = `
# 대각선의 개수
~ 6명이 둥글게 앉았어요. 바로 옆 사람과는 이미 손을 잡고 있고, 나머지 모두와 실 전화기로 연결하고 싶어요. 실은 몇 가닥 필요할까요? 이 실이 바로 육각형의 대각선이에요! // Six people sit in a circle holding hands with their neighbours. They want string telephones to everyone else. How many strings? Those strings are exactly the diagonals of a hexagon!
= 한 꼭짓점에서 // From one corner
@ reg; 6; 6 − 3 = 3; ; 1 :: 한 꼭짓점에서 갈 수 있는 곳은 6 − 3 = 3곳 // From one corner you can reach 6 − 3 = 3 others
+ 꼭짓점 6개 가운데 자기 자신에게는 그을 수 없고, 양옆 꼭짓점과는 이미 변으로 이어져 있어요. 그래서 3개를 빼요. // You cannot join a corner to itself, and its two neighbours are already joined by sides. So subtract 3.
= 모두 세기 // Counting them all
+ 꼭짓점 6개에서 3개씩 그으면 6 × 3 = 18. 그런데 A에서 D로 그은 것과 D에서 A로 그은 것은 같은 실이에요. 두 번씩 셌으니 2로 나눠서 9개! // Six corners with 3 each makes 18. But A to D and D to A are the same string. Everything was counted twice, so halve it: 9!
$ {n(n − 3)|2}
@ tb; n,3,4,5,6,7,8/개수//count,0,2,5,9,14,20 :: 늘어나는 수가 2, 3, 4, 5, 6으로 하나씩 커진다 // The jumps grow by one each time: 2, 3, 4, 5, 6
= 거꾸로 구하기 // Working backwards
- 대각선의 수를 2배 해요. // Double the number of diagonals.
- 차이가 3인 두 자연수의 곱으로 나타내요. // Write it as a product of two whole numbers that differ by 3.
- 큰 쪽이 n이에요. // The larger one is n.
? 십각형의 한 꼭짓점에서 그을 수 있는 대각선의 수와 전체 대각선의 수를 구하세요. // For a decagon, how many diagonals leave one corner, and how many are there in all?
> 10 − 3 = 7 :: 자기 자신과 양옆을 뺀다 // Leave out itself and two neighbours
> {10 × 7|2} = 35 :: 두 번씩 세었으므로 반으로 // Counted twice, so halve
? 대각선이 모두 27개인 다각형의 이름은? // Which polygon has 27 diagonals?
> {n(n − 3)|2} = 27
> n(n − 3) = 54 :: 양쪽에 2를 곱한다 // Multiply both sides by 2
> 9 × 6 = 54 :: 차이가 3인 두 수를 찾는다 // Two numbers that differ by 3
> n = 9 → 구각형 || n = 9 → nonagon
? 8명이 원탁에 앉아 양옆 사람을 뺀 모두와 한 번씩 악수합니다. 악수는 몇 번? 모두가 서로 한 번씩 악수하면 몇 번? // Eight people at a round table shake hands with everyone except their neighbours. How many handshakes? And if everyone shakes with everyone?
> {8 × 5|2} = 20 :: 팔각형의 대각선과 같다 // The same as diagonals of an octagon
> 20 + 8 = 28 :: 이웃끼리의 악수 8번(변)을 더한다 // Add the 8 neighbour handshakes (the sides)
^ 모두가 악수: 8 × 7 ÷ 2 = 28. 같은 답이에요! // Everyone: 8 × 7 ÷ 2 = 28. The same answer!
! 육각형의 대각선은 6 × 3 = 18개 :: 두 번씩 세었으므로 9개 // A hexagon has 6 × 3 = 18 diagonals :: Each was counted twice: 9
! 한 꼭짓점에서 n − 2개 :: n − 2는 삼각형의 수, 대각선은 n − 3개 // n − 2 diagonals from a corner :: n − 2 counts triangles; diagonals are n − 3
& 오각형의 대각선은? :: 5개 (별 모양!) // Diagonals of a pentagon? :: 5 (a star!)
& 대각선이 하나도 없는 다각형은? :: 삼각형 // Polygon with no diagonals? :: The triangle
& 한 꼭짓점에서 9개를 그을 수 있는 다각형은? :: 십이각형 // 9 diagonals from one corner. Which polygon? :: A 12-sided one
* 한 꼭짓점에서 n − 3개, 전체는 n(n − 3)을 반으로. // n − 3 from each corner; in all, half of n(n − 3).
# 내각과 외각의 합
~ 삼각형 종이의 세 귀퉁이를 찢어 한데 모아 보세요. 뾰족한 삼각형이든 납작한 삼각형이든 언제나 한 직선, 180°가 돼요. 그럼 오각형은? 팔각형은? 삼각형만 알면 전부 알 수 있어요! // Tear the three corners off a paper triangle and put them together. Sharp or flat, they always make a straight line, 180°. What about a pentagon or an octagon? Knowing triangles is enough for all of them!
= 삼각형으로 자르기 // Cut into triangles
% 다각형 ; 삼각형의 수 ; 내각의 합 / 삼각형 ; 1 ; 180° / 사각형 ; 2 ; 360° / 오각형 ; 3 ; 540° / 육각형 ; 4 ; 720° / n각형 ; n − 2 ; 180° × (n − 2) // polygon ; triangles ; interior angles / triangle ; 1 ; 180° / quadrilateral ; 2 ; 360° / pentagon ; 3 ; 540° / hexagon ; 4 ; 720° / n-gon ; n − 2 ; 180° × (n − 2)
+ 한 꼭짓점에서 대각선을 모두 그으면 삼각형 n − 2개로 딱 나뉘어요. 변이 하나 늘 때마다 삼각형이 하나, 180°가 늘어나는 셈이에요. // All the diagonals from one corner cut the shape into n − 2 triangles. Every extra side adds one triangle, 180° more.
= 삼각형의 외각 // Exterior angle of a triangle
@ tri; 60°; 50°; 70°; ; ; ; ; 110° :: ∠C의 외각 = 180° − 70° = 110° = 60° + 50° // Exterior angle at C = 180° − 70° = 110° = 60° + 50°
$ (한 외각) = (이웃하지 않은 두 내각의 합) // exterior angle = sum of the two far interior angles
+ 외각과 내각을 더하면 180°, 세 내각을 더해도 180°. 똑같이 ∠C를 빼면 외각과 ∠A + ∠B가 같아져요. // Exterior plus interior is 180°, and the three interiors are 180°. Take ∠C off both and the exterior equals ∠A + ∠B.
= 외각의 합은 언제나 360° // Exterior angles always add to 360°
+ 다각형 둘레를 걷는 개미를 상상해 보세요. 꼭짓점마다 외각만큼 몸을 틀어요. 한 바퀴 돌아 처음 자리로 오면 몸도 꼭 한 바퀴, 360° 돈 거예요. 변이 3개든 100개든 똑같아요! // Imagine an ant walking round the edge. At each corner it turns by the exterior angle. Back at the start it has turned exactly once, 360°, whether there are 3 sides or 100!
? 칠각형의 내각의 합을 구하고, 여섯 내각의 합이 780°일 때 나머지 한 내각을 구하세요. // Find the sum of the interior angles of a heptagon. If six of them add to 780°, find the seventh.
> 180° × (7 − 2) = 900° :: 삼각형 5개 // 5 triangles
> 900° − 780° = 120°
? 삼각형 ABC에서 ∠A = 2x, ∠B = 3x + 10°이고 ∠C의 외각이 110°입니다. x는? // In triangle ABC, ∠A = 2x, ∠B = 3x + 10°, and the exterior angle at C is 110°. Find x.
> 2x + 3x + 10 = 110 :: 외각 = 이웃하지 않은 두 내각의 합 // Exterior angle = the two far interior angles
> 5x = 100
> x = 20°
^ ∠A = 40°, ∠B = 70°, ∠C = 70°. 합이 180°! // ∠A = 40°, ∠B = 70°, ∠C = 70°: total 180°!
? 내각의 합이 1440°인 다각형의 이름과 대각선의 수는? // A polygon’s interior angles add to 1440°. Name it and count its diagonals.
> 180° × (n − 2) = 1440°
> n − 2 = 8 → n = 10 :: 양쪽을 180으로 나눈다 // Divide both sides by 180
> 십각형, {10 × 7|2} = 35개 || decagon, {10 × 7|2} = 35 diagonals
? 삼각형 ABC에서 ∠B와 ∠C의 이등분선이 점 I에서 만나고 ∠A = 70°입니다. ∠BIC는? // In triangle ABC the bisectors of ∠B and ∠C meet at I, and ∠A = 70°. Find ∠BIC.
> ∠B + ∠C = 180° − 70° = 110°
> 반씩 더하면 55° || half of that is 55° :: 두 각을 각각 이등분했으므로 합도 반 // Each angle is halved, so the sum is halved
> ∠BIC = 180° − 55° = 125° :: 삼각형 IBC의 세 각의 합 // Angles of triangle IBC
! 외각의 합은 180° × n :: n과 관계없이 360° // Exterior angles add to 180° × n :: Always 360°
! 외각 = 360° − 내각 :: 외각 = 180° − 내각 // Exterior = 360° − interior :: Exterior = 180° − interior
& 십이각형의 외각의 합은? :: 360° // Sum of exterior angles of a 12-gon? :: 360°
& 내각의 합이 외각의 합의 2배인 다각형은? :: 720° 이므로 육각형 // Interior sum is twice the exterior sum? :: 720°, a hexagon
& 삼각형의 외각이 90°면 어떤 삼각형? :: 직각삼각형 // A triangle has a 90° exterior angle. What kind? :: A right triangle
* 내각의 합은 삼각형 n − 2개, 외각의 합은 언제나 한 바퀴. // Interior: n − 2 triangles. Exterior: always one full turn.
# 정다각형
~ 벌집은 왜 육각형일까요? 욕실 타일은 왜 정사각형이나 정육각형이 많을까요? 비밀은 한 내각의 크기에 있어요. 한 점에 모아 꼭 360°가 되어야 빈틈이 없거든요. // Why are honeycombs hexagons? Why are tiles usually squares or hexagons? The secret is the interior angle: they must meet at a point and make exactly 360°.
= 변도 각도 모두 같아야 // Equal sides and equal angles
+ 정다각형은 모든 변의 길이가 같고, 모든 내각의 크기도 같은 다각형이에요. 마름모는 변만 같고 직사각형은 각만 같아서 정사각형이 아니에요. // A regular polygon has all sides equal and all angles equal. A rhombus has only equal sides, a rectangle only equal angles.
= 외각부터 구하면 쉬워요 // Start with the exterior angle
$ 한 외각 = {360°|n},  한 내각 = 180° − {360°|n} // exterior = {360°|n},  interior = 180° − {360°|n}
% 정다각형 ; 한 외각 ; 한 내각 / 정삼각형 ; 120° ; 60° / 정사각형 ; 90° ; 90° / 정오각형 ; 72° ; 108° / 정육각형 ; 60° ; 120° / 정팔각형 ; 45° ; 135° // regular ; exterior ; interior / triangle ; 120° ; 60° / square ; 90° ; 90° / pentagon ; 72° ; 108° / hexagon ; 60° ; 120° / octagon ; 45° ; 135°
@ reg; 5; ; 108° :: 정오각형의 한 내각은 180° − 72° = 108° // Each interior angle of a regular pentagon is 180° − 72° = 108°
+ 변이 많아질수록 외각은 작아지고 내각은 180°에 가까워져요. 점점 원처럼 둥글어지는 거지요. // With more sides the exterior angle shrinks and the interior nears 180°. The shape looks more and more like a circle.
= 바닥 깔기의 비밀 // The secret of tiling
+ 정삼각형 6개(60° × 6), 정사각형 4개(90° × 4), 정육각형 3개(120° × 3)는 한 점에 모아 360°가 돼요. 정오각형은 108° × 3 = 324°라 틈이 생기고 4개면 겹쳐요. // Six triangles, four squares or three hexagons make 360° at a point. Pentagons give 108° × 3 = 324°, a gap, and four overlap.
? 정구각형의 한 외각과 한 내각을 구하세요. // Find the exterior and interior angles of a regular nonagon.
> 360° ÷ 9 = 40° :: 외각 9개가 모두 같고 합은 360° // Nine equal angles adding to 360°
> 180° − 40° = 140°
^ 내각의 합으로 확인: 180° × 7 ÷ 9 = 140°. 같아요! // Check with the sum: 180° × 7 ÷ 9 = 140°. Same!
? 한 내각이 156°인 정다각형의 변의 수는? // How many sides has a regular polygon with interior angle 156°?
> 180° − 156° = 24° :: 외각으로 바꾼다 // Turn it into the exterior angle
> 360° ÷ 24° = 15
> 정십오각형 || 15 sides
? 한 내각과 한 외각의 크기의 비가 7 : 2인 정다각형은? // The interior and exterior angles of a regular polygon are in the ratio 7 : 2. Which polygon?
@ bar; 7:7; 2:2
> 180° × {2|9} = 40° :: 내각 + 외각 = 180°를 9몫으로 나누어 2몫 // Share 180° into 9 parts and take 2
> 360° ÷ 40° = 9
> 정구각형 || regular nonagon
? 정오각형 ABCDE에서 대각선 AC를 그었습니다. ∠BAC의 크기는? // In a regular pentagon ABCDE draw the diagonal AC. Find ∠BAC.
> ∠B = 108° :: 정오각형의 한 내각 // Interior angle of a regular pentagon
> AB = BC → ∠BAC = ∠BCA :: 삼각형 ABC는 이등변삼각형 // Triangle ABC is isosceles
> (180° − 108°) ÷ 2 = 36°
! 변의 길이가 모두 같으면 정다각형 :: 각도 모두 같아야 한다 (마름모는 아님) // Equal sides make it regular :: The angles must match too (not a rhombus)
! 한 외각 = 180° ÷ n :: 360° ÷ n // Exterior angle = 180° ÷ n :: 360° ÷ n
& 정십이각형의 한 내각은? :: 150° // Interior angle of a regular 12-gon? :: 150°
& 한 외각이 50°인 정다각형이 있을까요? :: 없다. 360 ÷ 50이 자연수가 아니다 // Is there a regular polygon with exterior angle 50°? :: No, 360 ÷ 50 is not whole
& 정삼각형 2개, 정사각형, 정육각형은 한 점에 모일 수 있을까요? :: 60 + 60 + 90 + 120 = 330이라 안 되고, 정사각형을 하나 더 넣고 삼각형을 하나 빼면 360 // Can 2 triangles, a square and a hexagon meet at a point? :: 330°, no. One triangle, 2 squares and a hexagon make 360°
* 외각 먼저! 360° ÷ n. // Exterior angle first: 360° ÷ n.
# 원과 부채꼴
~ 피자 한 판의 {1|6} 조각을 먹었다면 넓이도 {1|6}, 둥근 테두리(크러스트)도 {1|6} 이에요. 부채꼴은 그냥 "원의 몇 분의 몇"만 알면 다 풀려요! // Eat {1|6} of a pizza and you eat {1|6} of the area and {1|6} of the crust. A sector is solved once you know what fraction of the circle it is!
= 원의 부분 이름 // Parts of a circle
% 이름 ; 뜻 ; 피자라면 / 호 ; 원 위의 두 점 사이의 둥근 부분 ; 크러스트 / 현 ; 원 위의 두 점을 이은 선분 ; 곧게 자른 선 / 부채꼴 ; 두 반지름과 호로 둘러싸인 모양 ; 피자 한 조각 / 활꼴 ; 현과 호로 둘러싸인 모양 ; 끝만 잘라 낸 조각 // name ; meaning ; on a pizza / arc ; the round part between two points ; the crust / chord ; the segment joining two points ; a straight cut / sector ; bounded by two radii and an arc ; a slice / segment ; bounded by a chord and an arc ; an edge cut off
@ sec; 60; r; x°; l :: 중심각 x°인 부채꼴 // A sector with central angle x°
= 비율 {x|360} 하나로 // One fraction does it all
$ l = 2πr × {x|360},  S = πr^2 × {x|360}
+ 둘레 2πr과 넓이 πr^2 에 똑같은 비율을 곱하기만 하면 돼요. 자주 쓰는 비율은 미리 약분해 두면 편해요. 30° → {1|12}, 45° → {1|8}, 60° → {1|6}, 90° → {1|4}, 120° → {1|3}. // Multiply the rim 2πr and the area πr^2 by the same fraction. Handy ones: 30° → {1|12}, 45° → {1|8}, 60° → {1|6}, 90° → {1|4}, 120° → {1|3}.
= 정비례하는 것과 아닌 것 // What is proportional
+ 한 원에서 중심각이 2배면 호의 길이도, 넓이도 2배예요. 하지만 현의 길이는 2배가 안 돼요. 중심각 60°일 때 현은 반지름 r, 180°일 때 현은 지름 2r. 각은 3배인데 현은 2배뿐이지요! // Double the angle and the arc and area double. The chord does not: at 60° it equals r, at 180° it is 2r. Three times the angle but only twice the chord!
? 반지름이 9 cm, 중심각이 80°인 부채꼴의 호의 길이와 넓이를 구하세요. // Find the arc and the area of a sector with radius 9 cm and angle 80°.
@ sec; 80; 9; 80°
> {80|360} = {2|9} :: 원의 {2|9} 만큼이다 // It is {2|9} of the circle
> 2π × 9 × {2|9} = 4π (cm)
> π × 9^2 × {2|9} = 18π (cm²)
? 한 원에서 중심각 50°인 부채꼴의 넓이가 15 cm²입니다. 넓이가 36 cm²인 부채꼴의 중심각은? // In one circle a 50° sector has area 15 cm². What angle gives 36 cm²?
> 50 : x = 15 : 36 :: 넓이는 중심각에 정비례한다 // Area is proportional to the angle
> 15x = 50 × 36 = 1800 :: 안쪽 곱 = 바깥쪽 곱 // Product of the means = product of the extremes
> x = 120°
? 반지름 6 cm인 원에서 호의 길이가 5π cm인 부채꼴의 중심각은? // In a circle of radius 6 cm, what central angle gives an arc of 5π cm?
> 2π × 6 = 12π :: 원 전체의 둘레 // The whole rim
> {5π|12π} = {5|12} :: 둘레의 {5|12} 이다 // It is {5|12} of the rim
> 360° × {5|12} = 150°
? 한 변이 8 cm인 정사각형 안에, 한 꼭짓점을 중심으로 반지름 8 cm인 부채꼴을 그렸습니다. 부채꼴 바깥 부분의 넓이는? // Inside a square of side 8 cm, draw a sector of radius 8 cm centred on a corner. Find the area outside the sector.
> 8 × 8 = 64 :: 정사각형 // The square
> π × 8^2 × {90|360} = 16π :: 꼭짓점의 각은 90° // The corner angle is 90°
> 64 − 16π (cm²)
! 현의 길이도 중심각에 정비례한다 :: 호와 넓이만 정비례한다 // Chords are proportional to the angle :: Only arcs and areas are
! 넓이를 2πr × {x|360} 로 :: 둘레 2πr은 호, 넓이는 πr^2 // Area = 2πr × {x|360} :: 2πr goes with the arc, πr^2 with the area
! 부채꼴의 둘레 = 호의 길이 :: 반지름 두 개도 더한다. l + 2r // Perimeter of a sector = arc :: Add the two radii: l + 2r
& 반원의 중심각은? :: 180° // Central angle of a half circle? :: 180°
& 부채꼴이면서 활꼴인 것은? :: 반원 // A shape that is both a sector and a segment? :: A half circle
& 반지름 6, 중심각 60°인 부채꼴의 둘레는? :: 2π + 12 // Perimeter of a 60° sector with radius 6? :: 2π + 12
* 부채꼴은 원의 {x|360}. 둘레에도 넓이에도 곱한다. // A sector is {x|360} of the circle: multiply the rim or the area by it.
# 호의 길이로 넓이 구하기
~ 중심각을 모르는데 크러스트의 길이만 안다면? 줄자로 크러스트를 재서 피자 조각의 넓이를 구할 수 있어요. 각도기는 필요 없어요! // What if you know the crust length but not the angle? A tape measure is enough to find the area of the slice. No protractor needed!
= 삼각형과 꼭 닮은 공식 // A formula like a triangle’s
@ sec; 70; r; ; l :: 반지름 r, 호의 길이 l // Radius r and arc l
$ S = {1|2} × r × l
+ 삼각형의 넓이 {1|2} × 밑변 × 높이와 똑같이 생겼지요? 호를 밑변, 반지름을 높이라고 생각하면 돼요. 부채꼴을 아주 얇게 자르면 진짜 삼각형들이 되기 때문이에요. // It looks just like {1|2} × base × height. Think of the arc as the base and the radius as the height. Sliced very thin, a sector really is a row of triangles.
= 언제 쓰면 좋을까? // When to use it
% 아는 것 ; 쓰는 공식 / 반지름, 중심각 ; S = πr^2 × {x|360} / 반지름, 호의 길이 ; S = {1|2}rl / 넓이, 반지름 → 호 ; l = {2S|r} / 넓이, 호 → 반지름 ; r = {2S|l} // you know ; use / radius and angle ; S = πr^2 × {x|360} / radius and arc ; S = {1|2}rl / area and radius → arc ; l = {2S|r} / area and arc → radius ; r = {2S|l}
+ 원 전체로 확인해 볼까요? 호가 둘레 2πr이면 {1|2} × r × 2πr = πr^2. 원의 넓이가 그대로 나와요! // Test it on a whole circle: the arc is 2πr, and {1|2} × r × 2πr = πr^2. The area of the circle, just as it should be!
? 반지름 8 cm, 호의 길이 3π cm인 부채꼴의 넓이와 중심각을 구하세요. // A sector has radius 8 cm and arc 3π cm. Find its area and angle.
> {1|2} × 8 × 3π = 12π (cm²) :: 중심각을 몰라도 넓이가 나온다 // No angle needed
> {3π|16π} = {3|16} :: 전체 둘레 2π × 8 = 16π 중의 비율 // Share of the rim 2π × 8 = 16π
> 360° × {3|16} = 67.5°
? 넓이가 24π cm², 호의 길이가 6π cm인 부채꼴의 반지름과 중심각은? // A sector has area 24π cm² and arc 6π cm. Find its radius and angle.
> {1|2} × r × 6π = 24π
> 3πr = 24π → r = 8 (cm) :: 양쪽을 3π로 나눈다 // Divide both sides by 3π
> 360° × {6π|16π} = 135°
? 반지름이 각각 10 cm와 6 cm이고 중심각이 같은 두 부채꼴로 만든 부채 모양 종이(가운데가 빈 모양)가 있습니다. 바깥 호가 5π, 안쪽 호가 3π일 때 넓이는? // A fan-shaped paper lies between two sectors with the same angle and radii 10 cm and 6 cm. The outer arc is 5π and the inner 3π. Find its area.
> {1|2} × 10 × 5π = 25π :: 큰 부채꼴 // The large sector
> {1|2} × 6 × 3π = 9π :: 비어 있는 작은 부채꼴 // The empty small sector
> 25π − 9π = 16π (cm²)
^ 사다리꼴처럼 {1|2} × (5π + 3π) × 4 = 16π 도 같은 답이에요! // Like a trapezoid: {1|2} × (5π + 3π) × 4 = 16π. The same!
! {1|2} 을 빼먹고 r × l로 계산한다 :: 삼각형처럼 {1|2} 이 있다 // Using r × l without {1|2} :: Like a triangle, it needs {1|2}
! l 자리에 중심각을 넣는다 :: l은 호의 길이이다 // Putting the angle in for l :: l is a length, the arc
& r = 3, l = 2π의 넓이는? :: 3π // Area for r = 3, l = 2π? :: 3π
& 넓이 10π, r = 5이면 l은? :: 4π // Area 10π and r = 5. l? :: 4π
& 반지름은 그대로, 호가 2배면 넓이는? :: 2배 // Same radius, double the arc. Area? :: Double
* 부채꼴 넓이 = {1|2} × 반지름 × 호. 삼각형을 떠올리자. // Sector area = {1|2} × radius × arc. Think of a triangle.`;

  W.g1u9 = `
# 다면체
~ 축구공, 주사위, 피라미드, 우유갑. 이 중 하나만 다각형으로만 둘러싸여 있지 않아요. 진짜 공은 둥글지만, 축구공을 평평한 조각들로 만들면 다면체가 돼요. 평평한 면으로만 이루어진 입체의 세계로 들어가 볼까요? // Dice, pyramids and milk cartons are closed in by flat faces only. A true ball is round, but a football made of flat patches is a polyhedron. Welcome to the world of solids with flat faces!
= 다면체의 가족 // The family
% 이름 ; 밑면 ; 옆면의 모양 ; 특징 / 각기둥 ; 2개 (합동) ; 직사각형 ; 위아래가 똑같다 / 각뿔 ; 1개 ; 삼각형 ; 한 점으로 모인다 / 각뿔대 ; 2개 (크기가 다름) ; 사다리꼴 ; 각뿔의 윗부분을 잘랐다 // name ; bases ; side faces ; feature / prism ; 2 (congruent) ; rectangles ; same top and bottom / pyramid ; 1 ; triangles ; ends in a point / frustum ; 2 (different sizes) ; trapezoids ; a pyramid with its top cut off
@ so; pyr :: 사각뿔: 면 5개라 오면체 // A square pyramid: five faces, so a pentahedron
+ 다면체는 면의 수로 부르기도 해요. 삼각기둥은 면이 5개라 오면체, 사각뿔도 면이 5개라 오면체예요. 모양은 달라도 별명이 같을 수 있어요. // Polyhedra are also named by the number of faces. A triangular prism and a square pyramid both have five faces, so both are pentahedra.
= 개수 세기 // Counting parts
% 입체 ; 꼭짓점 ; 모서리 ; 면 / n각기둥 ; 2n ; 3n ; n + 2 / n각뿔 ; n + 1 ; 2n ; n + 1 / n각뿔대 ; 2n ; 3n ; n + 2 // solid ; vertices ; edges ; faces / n-prism ; 2n ; 3n ; n + 2 / n-pyramid ; n + 1 ; 2n ; n + 1 / n-frustum ; 2n ; 3n ; n + 2
+ 외우지 말고 떠올리세요. 각기둥은 윗면에 n개, 아랫면에 n개, 옆에 세로로 n개라서 모서리가 3n개예요. // Do not memorize; picture it. A prism has n edges on top, n below and n upright: 3n.
$ (꼭짓점) − (모서리) + (면) = 2 // vertices − edges + faces = 2
? 육각뿔의 꼭짓점, 모서리, 면의 수를 구하고 오일러의 식을 확인하세요. // Count the vertices, edges and faces of a hexagonal pyramid and check Euler’s formula.
> 꼭짓점: 6 + 1 = 7 || vertices: 6 + 1 = 7 :: 밑면 6개와 꼭대기 1개 // 6 on the base and the top
> 모서리: 6 + 6 = 12 || edges: 6 + 6 = 12 :: 밑면 둘레 6개와 올라가는 6개 // 6 round the base and 6 going up
> 면: 6 + 1 = 7 || faces: 6 + 1 = 7 :: 옆면 6개와 밑면 1개 // 6 sides and the base
> 7 − 12 + 7 = 2 :: 식이 맞다 // It works
? 모서리가 21개인 각기둥의 이름과 면, 꼭짓점의 수는? // A prism has 21 edges. Name it and find its faces and vertices.
> 3n = 21 → n = 7 :: 각기둥의 모서리는 밑면 변의 수의 3배 // Edges are 3 times the sides of the base
> 칠각기둥 || heptagonal prism
> 면 7 + 2 = 9,  꼭짓점 2 × 7 = 14 || faces 7 + 2 = 9,  vertices 2 × 7 = 14
? 다음을 모두 만족하는 입체는? 밑면이 2개이고 평행하다. 옆면은 사다리꼴이다. 면이 8개이다. // Which solid has two parallel bases, trapezoid sides and 8 faces?
> 옆면이 사다리꼴 → 각뿔대 || trapezoid sides → frustum
> n + 2 = 8 → n = 6
> 육각뿔대 || hexagonal frustum
? 꼭짓점이 12개, 면이 8개인 다면체의 모서리의 수는? // A polyhedron has 12 vertices and 8 faces. How many edges?
> 12 − e + 8 = 2 :: 모서리를 e라 한다 // Call the edges e
> 20 − e = 2
> e = 18
! 원기둥도 다면체이다 :: 옆면이 굽어 있어 다면체가 아니다 // A cylinder is a polyhedron :: Its side is curved, so no
! 각뿔대의 두 밑면은 합동이다 :: 모양은 같지만 크기가 다르다 // The bases of a frustum are congruent :: Same shape, different sizes
& 면의 수가 가장 적은 다면체는? :: 사면체 // Polyhedron with the fewest faces? :: The tetrahedron
& 오각뿔대의 모서리는? :: 15개 // Edges of a pentagonal frustum? :: 15
& 팔면체인 각기둥은? :: 육각기둥 // Which prism is an octahedron? :: The hexagonal prism
* 기둥은 직사각형, 뿔은 삼각형, 뿔대는 사다리꼴 옆면. // Prisms have rectangles, pyramids triangles, frustums trapezoids.
# 정다면체
~ 주사위 게임을 좋아하나요? 어느 면이 나올 가능성도 똑같은 공정한 주사위 모양은 몇 가지나 만들 수 있을까요? 면도 꼭짓점도 모두 똑같은 완벽한 주사위는 우주를 통틀어 딱 다섯 가지뿐이에요! // Like board games? How many perfectly fair dice shapes exist, with all faces and all corners alike? In the whole universe there are only five!
= 두 가지 조건 // Two conditions
- 모든 면이 합동인 정다각형이다. // Every face is the same regular polygon.
- 각 꼭짓점에 모인 면의 수가 같다. // The same number of faces meets at every vertex.
+ 하나만 맞으면 안 돼요. 정사면체 두 개를 붙인 모양은 면이 모두 정삼각형이지만, 꼭짓점에 면이 3개 모인 곳도 있고 4개 모인 곳도 있어서 정다면체가 아니에요. // One is not enough. Glue two tetrahedra together: every face is an equilateral triangle, but some corners have 3 faces and others 4, so it is not regular.
= 다섯 형제 // The five
% 이름 ; 면의 모양 ; 한 꼭짓점에 ; 꼭짓점 ; 모서리 ; 면 / 정사면체 ; 정삼각형 ; 3개 ; 4 ; 6 ; 4 / 정육면체 ; 정사각형 ; 3개 ; 8 ; 12 ; 6 / 정팔면체 ; 정삼각형 ; 4개 ; 6 ; 12 ; 8 / 정십이면체 ; 정오각형 ; 3개 ; 20 ; 30 ; 12 / 정이십면체 ; 정삼각형 ; 5개 ; 12 ; 30 ; 20 // name ; face ; at a corner ; V ; E ; F / tetrahedron ; triangle ; 3 ; 4 ; 6 ; 4 / cube ; square ; 3 ; 8 ; 12 ; 6 / octahedron ; triangle ; 4 ; 6 ; 12 ; 8 / dodecahedron ; pentagon ; 3 ; 20 ; 30 ; 12 / icosahedron ; triangle ; 5 ; 12 ; 30 ; 20
= 왜 다섯 가지뿐일까? // Why only five?
+ 입체의 꼭짓점이 뾰족하게 솟으려면 두 가지가 필요해요. 면이 3개 이상 모여야 하고, 모인 각의 합이 360°보다 작아야 해요. 360°면 바닥처럼 납작해지거든요. // For a corner to stick up you need at least three faces, and their angles must total less than 360°. At 360° it lies flat like a floor.
% 면 ; 3개 ; 4개 ; 5개 ; 6개 / 정삼각형 60° ; 180° ○ ; 240° ○ ; 300° ○ ; 360° × / 정사각형 90° ; 270° ○ ; 360° × ; × ; × / 정오각형 108° ; 324° ○ ; 432° × ; × ; × / 정육각형 120° ; 360° × ; × ; × ; × // face ; 3 ; 4 ; 5 ; 6 / triangle 60° ; 180° ○ ; 240° ○ ; 300° ○ ; 360° × / square 90° ; 270° ○ ; 360° × ; × ; × / pentagon 108° ; 324° ○ ; 432° × ; × ; × / hexagon 120° ; 360° × ; × ; × ; ×
+ ○가 정확히 다섯 개! 그래서 정다면체도 다섯 가지예요. // Exactly five circles, so exactly five solids!
? 정이십면체의 모서리와 꼭짓점의 수를 계산으로 구하세요. // Work out the edges and vertices of an icosahedron.
> 20 × 3 = 60 :: 정삼각형 20개의 변을 모두 센다 // All sides of 20 triangles
> 60 ÷ 2 = 30 :: 모서리 하나를 두 면이 함께 쓴다 // Two faces share each edge
> 60 ÷ 5 = 12 :: 꼭짓점 하나에 면 5개가 모인다 // Five faces share each vertex
^ 12 − 30 + 20 = 2. 오일러의 식도 맞아요! // 12 − 30 + 20 = 2. Euler agrees!
? 다음을 모두 만족하는 정다면체는? 면은 정삼각형이고, 한 꼭짓점에 면이 4개 모인다. // Which regular solid has triangular faces, four at each vertex?
> 정삼각형 면: 정사면체, 정팔면체, 정이십면체 || triangles: tetrahedron, octahedron, icosahedron
> 한 꼭짓점에 4개 → 정팔면체 || four at a corner → octahedron :: 3개면 정사면체, 5개면 정이십면체 // 3 is the tetrahedron, 5 the icosahedron
? 정육면체의 각 면의 한가운데 점을 이으면 어떤 입체가 될까요? // Join the centres of the faces of a cube. What solid appears?
@ so; cube; mid
> 면이 6개 → 꼭짓점 6개 || 6 faces → 6 vertices :: 면의 중심이 새 꼭짓점이 된다 // Each centre becomes a vertex
> 정육면체의 꼭짓점 8개 → 면 8개 || 8 corners → 8 faces :: 한 꼭짓점 둘레의 세 면의 중심이 삼각형을 만든다 // Three centres round a corner make a triangle
> 정팔면체 || an octahedron
^ 거꾸로 정팔면체의 면의 중심을 이으면 정육면체가 돼요. 서로 짝꿍이에요! // Do the same to an octahedron and you get a cube. They are partners!
! 면이 모두 합동인 정다각형이면 정다면체 :: 한 꼭짓점에 모인 면의 수도 같아야 한다 // Equal regular faces are enough :: The number of faces at each vertex must match too
! 정다면체의 면은 어떤 정다각형이든 된다 :: 정삼각형, 정사각형, 정오각형뿐이다 // Any regular polygon can be a face :: Only triangles, squares and pentagons
& 면이 정오각형인 정다면체는? :: 정십이면체 // Which has pentagon faces? :: The dodecahedron
& 모서리의 수가 같은 짝은? :: 정육면체와 정팔면체(12), 정십이면체와 정이십면체(30) // Which pairs share the number of edges? :: Cube and octahedron (12), dodecahedron and icosahedron (30)
& 정사면체의 면의 중심을 이으면? :: 다시 정사면체 // Join the face centres of a tetrahedron? :: Another tetrahedron
* 4, 6, 8, 12, 20. 모인 각의 합이 360°보다 작아야 솟는다. // 4, 6, 8, 12, 20. Angles at a corner must total under 360°.
# 회전체
~ 도자기 물레 위에서 흙이 빙글빙글 돌면 둥근 그릇이 되지요? 종이 깃발을 막대에 붙이고 빨리 돌리면 원기둥이 나타나요. 납작한 도형이 돌아서 입체가 되는 마술이에요! // Clay on a spinning wheel becomes a round pot. Tape a paper flag to a stick, spin it fast, and a cylinder appears. Flat shapes turn into solids!
= 무엇을 돌리면 무엇이 될까? // What makes what?
% 돌리는 도형 ; 회전체 / 직사각형 ; 원기둥 / 직각삼각형 ; 원뿔 / 두 각이 직각인 사다리꼴 ; 원뿔대 / 반원 ; 구 // flat shape ; solid / rectangle ; cylinder / right triangle ; cone / right trapezoid ; frustum of a cone / half circle ; sphere
@ so; cone; 3; 4; 5 :: 직각삼각형 3, 4, 5를 높이 4를 축으로 돌린 원뿔 // Turn the 3, 4, 5 right triangle about the side 4 to get this cone
+ 돌리는 축을 회전축, 옆면을 만드는 선분을 모선이라고 해요. 원뿔의 모선은 비스듬한 선분(위 그림의 5)이에요. // The line you turn about is the axis. The segment that sweeps out the side is the slant (5 in the picture).
+ 축에서 떨어진 도형을 돌리면 가운데에 구멍이 생겨요. 도넛이나 휴지 심처럼요. // If the shape does not touch the axis the solid has a hole, like a donut or a cardboard tube.
= 칼로 잘라 보기 // Slicing
% 회전체 ; 축에 수직으로 ; 축을 포함해서 / 원기둥 ; 원 (모두 같은 크기) ; 직사각형 / 원뿔 ; 원 (크기가 변함) ; 이등변삼각형 / 원뿔대 ; 원 (크기가 변함) ; 사다리꼴 / 구 ; 원 ; 원 // solid ; across the axis ; through the axis / cylinder ; circle (all equal) ; rectangle / cone ; circle (sizes change) ; isosceles triangle / frustum ; circle (sizes change) ; trapezoid / sphere ; circle ; circle
+ 축을 포함해 자른 단면은 돌리기 전 도형을 양쪽에 붙인 모양이라 언제나 선대칭이에요. 넓이도 원래 도형의 2배고요. // A slice through the axis shows the original shape on both sides, so it is symmetric and has twice the area.
= 전개도 // Nets
+ 원기둥의 옆면을 펼치면 가로가 밑면의 둘레 2πr인 직사각형, 원뿔의 옆면을 펼치면 반지름이 모선 l이고 호가 2πr인 부채꼴이에요. // Unroll a cylinder’s side: a rectangle 2πr wide. Unroll a cone’s side: a sector with radius l and arc 2πr.
? 가로 3, 세로 5인 직사각형을 세로를 축으로 한 바퀴 돌렸습니다. 축을 포함하는 단면과 축에 수직인 단면의 넓이는? // A 3 by 5 rectangle is turned about its side of length 5. Find the areas of the slices through and across the axis.
@ so; cyl; 3; 5
> 반지름 3, 높이 5인 원기둥 || a cylinder, radius 3, height 5
> 6 × 5 = 30 :: 축을 포함한 단면은 가로가 지름 6인 직사각형 // Through the axis: a rectangle as wide as the diameter, 6
> π × 3^2 = 9π :: 축에 수직인 단면은 원 // Across: a circle
? 밑면의 반지름이 4, 모선이 12인 원뿔의 전개도에서 부채꼴의 중심각은? // A cone has base radius 4 and slant 12. What is the angle of the sector in its net?
@ so; cone; 4; ; 12
> 호의 길이 = 2π × 4 = 8π || arc = 2π × 4 = 8π :: 호는 밑면의 둘레와 맞붙는다 // The arc wraps round the base
> 2π × 12 = 24π :: 반지름이 12인 원 전체의 둘레 // The rim of a full circle of radius 12
> 360° × {8π|24π} = 120°
^ 지름길: 360° × {4|12} = 120°. 반지름 ÷ 모선만 알면 돼요. // Shortcut: 360° × {4|12} = 120°. Just radius ÷ slant.
? 직각을 낀 두 변이 3과 4, 빗변이 5인 직각삼각형을 빗변을 축으로 돌리면 어떤 모양이 되고, 가장 큰 단면(축에 수직)의 반지름은? // Turn the right triangle 3, 4, 5 about its hypotenuse. What appears, and what is the radius of the largest slice across the axis?
> 원뿔 두 개를 밑면끼리 붙인 모양 || two cones joined at their bases
> 반지름 = 직각 꼭짓점에서 빗변까지의 거리 || radius = distance from the right angle to the hypotenuse
> {1|2} × 3 × 4 = {1|2} × 5 × r :: 삼각형의 넓이를 두 가지로 쓴다 // Write the area in two ways
> 12 = 5r → r = {12|5}
! 원뿔을 아무렇게나 잘라도 원이나 삼각형 :: 비스듬히 자르면 타원 같은 다른 모양이 나온다 // Any slice of a cone is a circle or triangle :: Slanted slices give other curves such as ellipses
! 직각삼각형을 돌리면 늘 원뿔 하나 :: 빗변을 축으로 돌리면 원뿔 두 개를 붙인 모양 // Turning a right triangle always gives one cone :: About the hypotenuse you get two joined cones
& 어떤 평면으로 잘라도 단면이 원인 회전체는? :: 구 // Which solid has a circle in every slice? :: The sphere
& 구의 회전축은 몇 개? :: 끝없이 많다 // How many axes has a sphere? :: Endlessly many
& 원뿔대를 축을 포함해 자른 단면은? :: 등변사다리꼴 // Slice a frustum of a cone through its axis? :: An isosceles trapezoid
* 축에 수직이면 원, 축을 포함하면 선대칭. // Across the axis: circles. Through the axis: symmetric.
# 부피
~ 원뿔 모양 컵으로 같은 크기의 원기둥 컵에 물을 부으면 몇 번에 가득 찰까요? 두 번? 네 번? 정확히 세 번이에요! 직접 해 보면 깜짝 놀랄 거예요. // How many cone-cups of water fill a cylinder cup with the same base and height? Two? Four? Exactly three! Try it and be amazed.
= 기둥: 층층이 쌓기 // Prisms and cylinders: stacking layers
$ V = Sh (밑넓이 × 높이) // V = Sh (base area × height)
+ 밑면 모양의 종이를 높이만큼 쌓는다고 생각하면 돼요. 동전을 쌓으면 원기둥이 되는 것처럼요. 원기둥은 S = πr^2 이라 V = πr^2h 예요. // Think of stacking sheets shaped like the base, the way coins make a cylinder. For a cylinder S = πr^2, so V = πr^2h.
= 뿔: 기둥의 {1|3} // Pyramids and cones: {1|3} of it
@ so; cone; r; h :: V = {1|3}πr^2h
+ 밑면과 높이가 같은 기둥에 꼭 세 번 들어가요. 각뿔도 원뿔도 마찬가지예요. // It fits into the matching prism or cylinder exactly three times, for pyramids and cones alike.
= 구와 1 : 2 : 3 // Spheres and 1 : 2 : 3
$ V = {4|3}πr^3
@ bar; 1:1; 2:2; 3:3 :: 원뿔 : 구 : 원기둥 = 1 : 2 : 3 (구가 꼭 맞게 들어가는 원기둥) // cone : sphere : cylinder = 1 : 2 : 3 when the sphere just fits
+ 반지름 r인 구가 꼭 맞는 원기둥은 높이가 2r이에요. 부피는 πr^2 × 2r = 2πr^3. 같은 크기의 원뿔은 {2|3}πr^3, 구는 {4|3}πr^3 이니 1 : 2 : 3! // A cylinder that just fits a sphere has height 2r and volume 2πr^3. The cone is {2|3}πr^3 and the sphere {4|3}πr^3, so 1 : 2 : 3!
= 뿔대: 큰 뿔 − 작은 뿔 // Frustum: big minus small
- 잘려 나간 윗부분까지 되살려 큰 뿔을 그려요. // Rebuild the missing tip to get the big cone.
- 큰 뿔의 부피에서 작은 뿔의 부피를 빼요. // Subtract the small one from the big one.
? 밑면이 가로 6, 세로 4인 직사각형이고 높이가 7인 사각뿔의 부피는? // A pyramid has a 6 by 4 rectangular base and height 7. Find its volume.
> 6 × 4 = 24 :: 밑넓이부터 // Base area first
> {1|3} × 24 × 7 = 56 :: 뿔이므로 {1|3} // It is a pyramid, so {1|3}
? 지름이 6 cm인 구 모양 아이스크림을 반지름 3 cm, 높이 12 cm인 원뿔 모양 콘에 얹었습니다. 다 녹으면 콘에서 넘칠까요? // A ball of ice cream 6 cm across sits on a cone of radius 3 cm and height 12 cm. If it melts, will the cone overflow?
> {4|3}π × 3^3 = 36π :: 반지름은 지름의 반, 3 cm // The radius is half the diameter, 3 cm
> {1|3}π × 3^2 × 12 = 36π :: 콘의 부피 // Volume of the cone
> 딱 맞게 가득 찬다 || it fills exactly to the brim :: 부피가 똑같다! // The volumes are equal!
? 밑면의 반지름이 6, 높이가 12인 원뿔을 높이의 절반에서 밑면에 평행하게 잘랐습니다. 아래쪽 원뿔대의 부피는? // A cone with radius 6 and height 12 is cut parallel to its base at half its height. Find the volume of the lower part.
> {1|3}π × 6^2 × 12 = 144π :: 큰 원뿔 // The big cone
> {1|3}π × 3^2 × 6 = 18π :: 작은 원뿔은 반지름도 높이도 절반 // The small cone has half the radius and half the height
> 144π − 18π = 126π
^ 작은 뿔은 큰 뿔의 {18|144} = {1|8}. 길이가 절반이면 부피는 {1|2} 을 세 번 곱한 {1|8} 이에요. // The small cone is {18|144} = {1|8} of the big one: half in each of three directions.
? 반지름 5 cm인 원기둥 모양 그릇에 물이 들어 있습니다. 반지름 3 cm인 쇠공을 물에 완전히 넣으면 물의 높이는 몇 cm 올라갈까요? (넘치지 않음) // A cylinder of radius 5 cm holds water. A steel ball of radius 3 cm is fully sunk in it. How much does the water rise? (It does not overflow.)
> {4|3}π × 3^3 = 36π :: 공의 부피만큼 물이 밀려 올라간다 // The water pushed up equals the ball’s volume
> π × 5^2 × h = 36π :: 올라간 물은 높이 h인 원기둥 // The risen water is a cylinder of height h
> h = {36|25} = 1.44 (cm)
! 원뿔의 부피에 모선을 쓴다 :: 높이(수직인 길이)를 쓴다 // Using the slant in a cone’s volume :: Use the vertical height
! 지름을 반지름 자리에 넣는다 :: 지름이면 반으로 나눈 뒤 넣는다 // Putting the diameter in for r :: Halve it first
& 반지름이 2배가 되면 구의 부피는? :: 8배 // Double a sphere’s radius. Volume? :: 8 times
& 반구(반지름 3)의 부피는? :: 18π // Volume of a half ball, radius 3? :: 18π
& 부피 60π인 원기둥에 꼭 맞는 원뿔의 부피는? :: 20π // A cylinder holds 60π. The matching cone? :: 20π
* 기둥 Sh, 뿔은 그 {1|3}, 구는 {4|3}πr^3. // Prism Sh, pyramid {1|3} of it, sphere {4|3}πr^3.
# 겉넓이
~ 선물 상자를 포장하려면 종이가 얼마나 필요할까요? 상자를 칼로 잘라 바닥에 활짝 펼친 넓이만큼이에요. 겉넓이는 "입체의 포장지 넓이"랍니다. // How much paper wraps a gift box? As much as the box opened out flat on the floor. Surface area is the area of the wrapping paper.
= 전개도로 펼치기 // Unfold it
% 입체 ; 밑면 ; 옆면 ; 겉넓이 / 원기둥 ; 원 2개 ; 가로 2πr, 세로 h인 직사각형 ; 2πr^2 + 2πrh / 원뿔 ; 원 1개 ; 반지름 l인 부채꼴 ; πr^2 + πrl / 구 ; 없다 ; 펼칠 수 없다 ; 4πr^2 // solid ; bases ; side ; surface area / cylinder ; 2 circles ; a rectangle 2πr by h ; 2πr^2 + 2πrh / cone ; 1 circle ; a sector of radius l ; πr^2 + πrl / sphere ; none ; cannot be flattened ; 4πr^2
@ rc; 2πr; h; 2πrh :: 원기둥의 옆면을 펼친 모양. 가로가 밑면의 둘레 // The unrolled side of a cylinder: its width is the rim of the base
+ 휴지 심을 세로로 잘라 펼쳐 보세요. 직사각형이 되지요? 그 가로가 바로 둥근 입구의 둘레였던 부분이에요. // Cut a cardboard tube lengthwise and open it. It becomes a rectangle whose width was the round rim.
= 원뿔의 옆면 // The side of a cone
@ sec; 100; l; ; 2πr :: 반지름이 모선 l, 호가 2πr인 부채꼴 // A sector with radius l (the slant) and arc 2πr
$ {1|2} × l × 2πr = πrl
= 구는 큰 원 네 개 // A sphere is four big circles
+ 오렌지를 반으로 자른 면의 둘레를 따라 원을 여러 개 그려 두고, 껍질을 잘게 뜯어 채워 보세요. 신기하게도 원 네 개가 꼭 채워져요. 그래서 4πr^2! // Trace the cut face of an orange several times, then fill the circles with torn peel. Exactly four circles fill up. So 4πr^2!
? 밑면이 한 변 5 cm인 정사각형이고 높이가 8 cm인 사각기둥의 겉넓이는? // Find the surface area of a prism with a 5 cm square base and height 8 cm.
@ so; box; 5; 5; 8
> 5 × 5 × 2 = 50 :: 밑면은 위아래 두 개 // Top and bottom
> 5 × 4 = 20 :: 밑면의 둘레 = 옆면을 펼친 가로 // Base perimeter = width of the unrolled side
> 20 × 8 = 160 :: 옆넓이 // The side
> 50 + 160 = 210 (cm²)
? 밑면의 반지름이 6 cm이고 겉넓이가 96π cm²인 원뿔의 모선의 길이는? // A cone has base radius 6 cm and surface area 96π cm². Find its slant.
> π × 6^2 + π × 6 × l = 96π
> 36 + 6l = 96 :: 양쪽을 π로 나눈다 // Divide both sides by π
> 6l = 60 → l = 10 (cm)
? 반지름이 3 cm인 반구의 겉넓이는? // Find the surface area of a half ball with radius 3 cm.
> 4π × 3^2 ÷ 2 = 18π :: 둥근 부분은 구의 절반 // The round part is half a sphere
> π × 3^2 = 9π :: 평평한 단면도 겉이다! // The flat face is on the outside too!
> 18π + 9π = 27π (cm²)
? 한가운데에 반지름 1 cm인 구멍이 뚫린, 바깥 반지름 3 cm, 높이 10 cm인 원기둥 모양 통의 겉넓이는? // A tube has outer radius 3 cm, a hole of radius 1 cm and height 10 cm. Find its total surface area.
> (9π − π) × 2 = 16π :: 고리 모양 밑면 두 개 // Two ring-shaped bases
> 2π × 3 × 10 = 60π :: 바깥 옆면 // Outer side
> 2π × 1 × 10 = 20π :: 안쪽 옆면도 겉에 드러나 있다 // The inside wall is a surface too
> 16π + 60π + 20π = 96π (cm²)
! 원기둥의 밑면을 한 개만 더한다 :: 위아래 두 개 // Adding one base for a cylinder :: There are two
! 원뿔의 옆넓이에 높이 h를 쓴다 :: 모선 l을 쓴다 // Using height h for a cone’s side :: Use the slant l
! 반구의 겉넓이는 구의 절반 :: 단면인 원도 더한다. 3πr^2 // A half ball has half the surface :: Add the flat circle: 3πr^2
& 한 모서리가 4인 정육면체의 겉넓이는? :: 6 × 16 = 96 // Surface of a cube with edge 4? :: 6 × 16 = 96
& 반지름이 2배면 구의 겉넓이는? :: 4배 // Double the radius of a sphere. Surface? :: 4 times
& r = 2, h = 3인 원기둥의 옆넓이는? :: 12π // Side area of a cylinder with r = 2, h = 3? :: 12π
* 펼쳐서 밑넓이 + 옆넓이. 원뿔은 모선, 원기둥은 둘레를 쓴다. // Unfold it: bases + side. Cones use the slant, cylinders the rim.`;

  W.g1u10 = `
# 대푯값 고르기
~ 아홉 명이 사는 작은 마을의 한 달 용돈은 모두 1만 원쯤이에요. 어느 날 용돈이 100만 원인 친구가 이사 왔어요. 이제 "평균 용돈은 약 11만 원!" 정말 이 마을 아이들이 부자가 된 걸까요? // Nine kids in a village each get about $10 a month. Then a kid with $1000 moves in. Now “the average allowance is about $109!” Did the village really get rich?
~ 자료를 숫자 하나로 대표하는 방법은 여러 가지예요. 잘못 고르면 사람을 속일 수도 있답니다. // There are several ways to sum up data with one number. Choose badly and you can fool people.
= 세 명의 후보 // Three candidates
% 이름 ; 구하는 법 ; 좋은 점 ; 약한 점 / 평균 ; 모두 더해 개수로 나눈다 ; 모든 값을 쓴다 ; 튀는 값 하나에 크게 흔들린다 / 중앙값 ; 줄 세워 가운데 값 ; 튀는 값에 끄떡없다 ; 나머지 값은 무시한다 / 최빈값 ; 가장 많이 나온 값 ; 색깔, 신발 크기에도 쓴다 ; 여러 개거나 없을 수 있다 // name ; how ; strength ; weakness / mean ; add all, divide by how many ; uses every value ; one extreme value shakes it / median ; line up, take the middle ; ignores extremes ; ignores the other values too / mode ; the most frequent value ; works for colours and shoe sizes ; may be several or none
= 평균은 평평하게 고르기 // The mean levels things out
@ ce; 3,9,5,7,6 :: 높은 탑에서 덜어 낮은 탑에 얹으면 모두 6 // Move blocks from tall towers to short ones and all become 6
+ 평균은 모두가 똑같이 나눠 가졌을 때의 값이에요. 그래서 (평균) × (개수) = (총합)이 언제나 성립하고, 문제를 풀 때 이 식이 가장 쓸모 있어요. // The mean is what each would have after sharing equally. So mean × count = total, and that is the most useful form for problems.
= 중앙값 찾기 // Finding the median
- 반드시 작은 수부터 줄을 세워요. // Always sort first.
- 개수가 홀수면 한가운데 값이에요. // Odd count: the middle value.
- 개수가 짝수면 가운데 두 값의 평균이에요. // Even count: the mean of the two middle values.
? 12, 7, 15, 9, 7, 10 의 평균, 중앙값, 최빈값을 구하세요. // Find the mean, median and mode of 12, 7, 15, 9, 7, 10.
> 12 + 7 + 15 + 9 + 7 + 10 = 60
> 60 ÷ 6 = 10 :: 평균 // Mean
> 7, 7, 9, 10, 12, 15 :: 중앙값을 위해 줄을 세운다 // Sort for the median
> {9 + 10|2} = 9.5 :: 6개라서 셋째와 넷째 값의 평균 // Six values: average the 3rd and 4th
> 7 :: 최빈값: 두 번 나왔다 // Mode: it appears twice
? 네 번의 시험 평균이 82점입니다. 다섯 번의 평균이 85점이 되려면 다섯 번째에 몇 점을 받아야 할까요? // The mean of four tests is 82. What is needed on the fifth for a mean of 85?
> 82 × 4 = 328 :: 네 번의 총합 // Total of four
> 85 × 5 = 425 :: 다섯 번의 총합 // Total needed for five
> 425 − 328 = 97
> 97점 || 97 points
^ 다른 생각: 앞의 네 번에 3점씩 모자란 12점을 더해 85 + 12 = 97 // Another way: the first four are 3 short each, so 85 + 12 = 97
? 자료 3, 5, x, 8, 10 의 중앙값이 7입니다. x와 평균을 구하세요. (3 < 5 < x < 8 < 10) // The data 3, 5, x, 8, 10, in increasing order, have median 7. Find x and the mean.
> x = 7 :: 5개를 줄 세우면 셋째가 중앙값 // The 3rd of five is the median
> 3 + 5 + 7 + 8 + 10 = 33
> 33 ÷ 5 = 6.6
? 처음 이야기: 용돈이 1만 원인 아이 9명과 100만 원인 아이 1명의 평균과 중앙값은? 어느 것이 마을을 잘 나타낼까요? // The opening story: nine kids with $10 and one with $1000. Find the mean and median. Which describes the village better?
> (1 × 9 + 100) ÷ 10 = 10.9 (만 원) || (10 × 9 + 1000) ÷ 10 = 109 (dollars) :: 평균 // Mean
> 중앙값 = 1 (만 원) || median = 10 (dollars) :: 다섯째도 여섯째도 1만 원 // The 5th and 6th are both 10
> 중앙값 || the median :: 튀는 값 하나가 평균을 끌어올렸다 // One extreme value dragged the mean up
! 줄을 세우지 않고 가운데 값을 고른다 :: 먼저 크기순으로 놓는다 // Taking the middle without sorting :: Sort first
! 평균은 자료 중에 있는 값이다 :: 없을 수도 있다. 1과 2의 평균은 1.5 // The mean is one of the values :: Not always: the mean of 1 and 2 is 1.5
& 5, 5, 5, 5의 평균, 중앙값, 최빈값은? :: 모두 5 // Mean, median and mode of 5, 5, 5, 5? :: All 5
& 신발 가게 주인이 가장 궁금한 대푯값은? :: 최빈값 // Which does a shoe shop care about most? :: The mode
& 모든 값에 10을 더하면 평균은? :: 10 커진다 // Add 10 to every value. The mean? :: Goes up by 10
* 튀는 값이 있으면 중앙값, 골고루면 평균, 종류면 최빈값. // Extremes: median. Even data: mean. Categories: mode.
# 최빈값의 특징
~ 반에서 좋아하는 아이스크림을 투표했어요. 초코 9표, 딸기 6표, 바닐라 5표. "평균 맛"이란 건 없지만 "가장 인기 있는 맛"은 있지요. 그게 최빈값이에요! // The class votes for ice cream: chocolate 9, strawberry 6, vanilla 5. There is no “average flavour”, but there is a favourite. That is the mode!
= 가장 자주 나온 값 // The most frequent value
% 자료 ; 최빈값 ; 까닭 / 2, 3, 3, 5 ; 3 ; 혼자 두 번 나왔다 / 1, 1, 4, 4, 6 ; 1과 4 ; 똑같이 두 번씩 / 2, 5, 7, 9 ; 없다 ; 모두 한 번씩 / 빨강, 파랑, 빨강 ; 빨강 ; 수가 아니어도 된다 // data ; mode ; why / 2, 3, 3, 5 ; 3 ; the only one seen twice / 1, 1, 4, 4, 6 ; 1 and 4 ; both appear twice / 2, 5, 7, 9 ; none ; each appears once / red, blue, red ; red ; need not be numbers
+ 최빈값은 "값"이지 "횟수"가 아니에요. 2, 3, 3, 5의 최빈값은 3이지, 2번이라서 2가 아니에요. // The mode is the value, not how often it occurs. For 2, 3, 3, 5 it is 3, not 2.
= 최빈값이 빛나는 순간 // When the mode shines
+ 신발 가게에서 평균 크기 243.7 mm인 신발을 잔뜩 들여놓으면 망하겠죠? 가장 많이 팔리는 240 mm를 들여와야 해요. 급식 메뉴, 옷 크기, 노래 순위도 최빈값의 세계예요. // A shoe shop stocking only the average size, 243.7 mm, would go broke. It needs the size that sells most. Lunch menus, clothes sizes and song charts live by the mode too.
@ tb; mm,230,235,240,245,250/n,3,6,11,7,2 :: 가장 많이 팔린 240 mm가 최빈값 // 240 mm sold the most, so it is the mode
= 평균, 중앙값과 함께 쓰기 // With mean and median
- 최빈값이 하나로 주어지면, 그 값이 다른 값보다 더 많이 나와야 해요. // If the mode is given, that value must appear more often than any other.
- 모르는 값이 있으면 최빈값의 조건으로 먼저 정하고, 평균의 식을 세워요. // Use the mode to pin down an unknown first, then write the equation for the mean.
? 6, 8, 9, 6, 7, 8, 6, 10 의 최빈값과 중앙값은? // Find the mode and median of 6, 8, 9, 6, 7, 8, 6, 10.
> 6이 3번, 8이 2번 || 6 three times, 8 twice
> 최빈값 6 || mode 6
> 6, 6, 6, 7, 8, 8, 9, 10
> {7 + 8|2} = 7.5 :: 여덟 개이므로 넷째와 다섯째의 평균 // Eight values: average the 4th and 5th
? 자료 4, 7, a, 9, 7, 4 의 최빈값이 7 하나뿐일 때 a와 평균은? // The only mode of 4, 7, a, 9, 7, 4 is 7. Find a and the mean.
> 4도 두 번, 7도 두 번 || 4 and 7 both appear twice :: 지금은 최빈값이 두 개이다 // So far there are two modes
> a = 7 :: 7이 세 번이 되어야 혼자 최빈값이 된다 // 7 must appear a third time
> 4 + 7 + 7 + 9 + 7 + 4 = 38
> 38 ÷ 6 = {19|3}
? 자료 5, 9, x, 12, 9 의 평균과 최빈값이 같을 때 x는? // The mean and mode of 5, 9, x, 12, 9 are equal. Find x.
> 최빈값은 9 || the mode is 9 :: x가 5나 12여도 9는 두 번이라 함께 최빈값이 되지만, 먼저 9로 놓고 확인한다 // Even if x were 5 or 12 there would be a tie; start with 9 and check
> 5 + 9 + x + 12 + 9 = 45 :: 평균이 9이면 총합은 9 × 5 = 45 // Mean 9 means a total of 9 × 5 = 45
> 35 + x = 45
> x = 10 :: 10은 한 번뿐이므로 최빈값은 그대로 9이다 // 10 appears once, so the mode is still 9
! 최빈값은 언제나 하나이다 :: 여러 개일 수도, 없을 수도 있다 // There is always one mode :: There may be several or none
! 4가 3번 나왔으니 최빈값은 3 :: 값인 4가 최빈값이다 // 4 appears 3 times, so the mode is 3 :: The mode is the value, 4
& A, B, A, O, AB, A형의 최빈값은? :: A형 // Mode of blood types A, B, A, O, AB, A? :: A
& 1, 1, 2, 2, 3, 3의 최빈값은? :: 모두 두 번씩이라 없다 // Mode of 1, 1, 2, 2, 3, 3? :: All tie, so none
& 최빈값이 자료에 없는 값일 수 있을까요? :: 아니요. 늘 자료 속의 값이에요 // Can the mode be a value not in the data? :: No, it is always one of them
* 가장 많이 나온 "값". 여러 개일 수도, 없을 수도 있다. // The value seen most often. There may be several, or none.
# 도수분포표와 히스토그램
~ 전교생 500명의 키를 한 줄로 죽 적으면 아무도 읽지 않아요. 하지만 "150 이상 160 미만: 120명"처럼 상자에 나눠 담으면 한눈에 들어와요. 자료를 정리하는 옷장 서랍이 바로 계급이에요. // Nobody reads a list of 500 heights. Sort them into boxes such as “150 to under 160: 120 students” and you see it at a glance. Classes are the drawers of a data wardrobe.
= 서랍 이름표 // Labels on the drawers
% 말 ; 뜻 ; 예 (10 이상 20 미만, 7명) / 계급 ; 나눈 구간 ; 10 이상 20 미만 / 계급의 크기 ; 구간의 너비 ; 20 − 10 = 10 / 계급값 ; 구간의 한가운데 값 ; {10 + 20|2} = 15 / 도수 ; 그 구간에 든 자료의 수 ; 7 // word ; meaning ; example (10 to under 20, 7 people) / class ; an interval ; 10 to under 20 / class width ; how wide ; 20 − 10 = 10 / class mark ; the middle ; {10 + 20|2} = 15 / frequency ; how many are in it ; 7
+ "이상"은 그 수를 포함하고 "미만"은 포함하지 않아요. 딱 20인 사람은 "10 이상 20 미만"이 아니라 "20 이상 30 미만" 서랍에 들어가요. // “From 10” includes 10; “under 20” leaves 20 out. Someone at exactly 20 goes into the next drawer.
= 표에서 그림으로 // From table to picture
@ tb; 분//min,0~10,10~20,20~30,30~40/명//people,4,9,12,5 :: 등교하는 데 걸리는 시간 // Minutes needed to get to school and number of students
+ 히스토그램은 가로를 계급의 크기, 세로를 도수로 하는 직사각형을 빈틈없이 붙여 그려요. 막대그래프와 달리 칸 사이를 띄우지 않아요. 자료가 이어져 있으니까요. // A histogram draws touching rectangles: width = class width, height = frequency. Unlike a bar chart there are no gaps, because the data run continuously.
+ 직사각형 윗변의 가운데 점을 이으면 도수분포다각형이에요. 양 끝에 도수가 0인 계급을 하나씩 더 있다고 보고 바닥까지 이어요. // Join the midpoints of the tops to get a frequency polygon, adding an empty class at each end to reach the ground.
$ (넓이의 합) = (계급의 크기) × (도수의 총합) // total area = class width × total frequency
= 표로 평균 구하기 // The mean from a table
- 계급마다 계급값을 구해요. // Find the class mark of each class.
- (계급값) × (도수)를 모두 더해요. // Add up class mark × frequency.
- 도수의 총합으로 나눠요. // Divide by the total frequency.
+ 서랍에 담는 순간 정확한 값은 잊어버렸기 때문에, 모두 가운데 값이라고 치는 거예요. 그래서 이 평균은 어림한 값이에요. // Once in a drawer the exact values are lost, so we pretend everyone is at the middle. The mean is therefore an estimate.
? 위의 등교 시간 표에서 전체 학생 수, 도수가 가장 큰 계급의 계급값, 20분 이상 걸리는 학생의 비율을 구하세요. // From the table above find the number of students, the class mark of the fullest class, and the percentage who need 20 minutes or more.
> 4 + 9 + 12 + 5 = 30 :: 전체 // Everyone
> {20 + 30|2} = 25 (분) || {20 + 30|2} = 25 (min) :: 도수 12인 계급의 가운데 // The middle of the class with 12
> 12 + 5 = 17 :: 20분 이상인 두 계급 // The two classes from 20 up
> 17 ÷ 30 × 100 = 56.7 (%) :: 약 56.7% // About 56.7%
? 위의 표로 등교 시간의 평균을 구하세요. // Estimate the mean time from the same table.
@ tb; 계급값//mark,5,15,25,35/도수//count,4,9,12,5
> 5 × 4 = 20,  15 × 9 = 135 :: 계급값 × 도수 // Class mark × frequency
> 25 × 12 = 300,  35 × 5 = 175
> 20 + 135 + 300 + 175 = 630
> 630 ÷ 30 = 21 (분) || 630 ÷ 30 = 21 (min)
? 도수의 총합이 40인 히스토그램에서 계급의 크기가 5입니다. 직사각형 넓이의 합은? 도수가 12인 계급의 직사각형 넓이는 전체의 몇 %일까요? // A histogram has total frequency 40 and class width 5. Find the total area. What percent of it is the bar with frequency 12?
> 5 × 40 = 200 :: 계급의 크기 × 도수의 총합 // Width × total frequency
> 5 × 12 = 60 :: 그 계급의 넓이 // Area of that bar
> 60 ÷ 200 × 100 = 30 (%) :: 넓이의 비율은 도수의 비율 12 ÷ 40과 같다 // The same as 12 ÷ 40
! 20은 "10 이상 20 미만"에 들어간다 :: "미만"이므로 다음 계급에 들어간다 // 20 belongs to “10 to under 20” :: It goes to the next class
! 히스토그램의 칸 사이를 띄운다 :: 이어진 자료이므로 붙여 그린다 // Leaving gaps in a histogram :: The bars touch
& 40 이상 50 미만의 계급값은? :: 45 // Class mark of 40 to under 50? :: 45
& 계급의 크기가 6이고 계급값이 15인 계급은? :: 12 이상 18 미만 // Width 6 and mark 15. Which class? :: 12 to under 18
& 도수분포다각형과 가로축으로 둘러싸인 넓이는 히스토그램과? :: 같다 // Area under a frequency polygon compared with the histogram? :: Equal
* 이상은 포함, 미만은 빼고. 평균은 계급값으로 어림한다. // “From” includes, “under” excludes. Estimate the mean with class marks.
# 상대도수
~ 우리 반은 30명 중 12명이, 옆 반은 20명 중 9명이 안경을 써요. 안경 쓴 사람은 우리 반이 더 많아요. 그런데 "안경 쓴 반"이라는 별명은 누구에게 어울릴까요? // In our class 12 of 30 wear glasses; next door 9 of 20 do. We have more, but which class deserves the nickname “the glasses class”?
~ 사람 수가 다르니 그냥 비교하면 불공평해요. 비율로 바꿔야 해요. // The classes differ in size, so comparing counts is unfair. Compare shares.
= 전체를 1로 // Let the whole be 1
$ (상대도수) = {(그 계급의 도수)|(전체 도수)} // relative frequency = {class frequency|total frequency}
@ do; 30; 12 :: 우리 반: 12 ÷ 30 = 0.4 // Our class: 12 ÷ 30 = 0.4
@ do; 20; 9 :: 옆 반: 9 ÷ 20 = 0.45 // Next door: 9 ÷ 20 = 0.45
+ 사람 수는 우리 반이 많지만 비율은 옆 반이 높아요. 상대도수는 이렇게 크기가 다른 두 집단을 공평하게 비교하는 저울이에요. // We have more people but they have the larger share. Relative frequency is the fair scale for groups of different size.
= 세 가지를 자유롭게 오가기 // Moving between the three
% 구하는 것 ; 식 / 상대도수 ; 도수 ÷ 전체 / 도수 ; 전체 × 상대도수 / 전체 ; 도수 ÷ 상대도수 // to find ; do / relative frequency ; count ÷ total / count ; total × relative frequency / total ; count ÷ relative frequency
+ 모든 계급의 상대도수를 더하면 꼭 1이에요. 피자 조각을 모두 모으면 한 판이 되는 것과 같지요. 100을 곱하면 백분율(%)이 돼요. // All relative frequencies add to exactly 1, as all slices make one pizza. Multiply by 100 for percent.
= 표 빈칸 채우기 // Filling a table
- 도수와 상대도수를 둘 다 아는 줄을 찾아 전체를 구해요. // Find a row with both numbers and get the total.
- 전체로 나머지 줄을 채워요. // Use the total to fill the others.
- 상대도수의 합이 1인지 확인해요. // Check that the shares add to 1.
? 어느 계급의 도수가 14, 상대도수가 0.28입니다. 전체 도수와, 상대도수가 0.36인 다른 계급의 도수를 구하세요. // A class has frequency 14 and relative frequency 0.28. Find the total, and the frequency of a class with relative frequency 0.36.
> 14 ÷ 0.28 = 50 :: 전체 = 도수 ÷ 상대도수 // Total = count ÷ share
> 50 × 0.36 = 18 :: 도수 = 전체 × 상대도수 // Count = total × share
? 상대도수가 차례로 0.1, 0.25, x, 0.3이고 전체가 80명입니다. x인 계급의 학생은 몇 명일까요? // Relative frequencies are 0.1, 0.25, x and 0.3 for 80 students. How many are in the class with x?
@ bar; 10:0.1; 25:0.25; 35:x; 30:0.3
> 0.1 + 0.25 + x + 0.3 = 1 :: 상대도수의 합은 1 // They add to 1
> x = 1 − 0.65 = 0.35
> 80 × 0.35 = 28
> 28명 || 28 students
? 남학생 40명의 상대도수가 0.3, 여학생 60명의 상대도수가 0.45인 계급이 있습니다. 전체 100명에서 이 계급의 상대도수는? // In one class the relative frequency is 0.3 for 40 boys and 0.45 for 60 girls. What is it for all 100 students?
> 40 × 0.3 = 12 :: 남학생 수 // Boys
> 60 × 0.45 = 27 :: 여학생 수 // Girls
> (12 + 27) ÷ 100 = 0.39 :: 사람 수로 돌아가서 다시 나눈다 // Go back to counts, then divide
^ 0.3과 0.45의 평균 0.375가 아니에요! 여학생이 더 많아 0.45 쪽으로 끌려가요. // Not the average 0.375! There are more girls, so it is pulled towards 0.45.
! 두 집단의 상대도수를 그냥 더하거나 평균 낸다 :: 도수로 바꾸어 더한 뒤 전체로 나눈다 // Adding or averaging relative frequencies of two groups :: Turn them into counts first
! 상대도수가 크면 도수도 크다 :: 전체가 다르면 아닐 수 있다 // A larger share means a larger count :: Not if the totals differ
& 상대도수 0.24는 몇 %? :: 24% // 0.24 as a percent? :: 24%
& 전체 50명 중 상대도수 0.06이면? :: 3명 // 0.06 of 50 people? :: 3
& 상대도수의 합이 0.98로 나왔다면? :: 계산을 다시 확인. 합은 1이어야 한다 // Your shares add to 0.98. What now? :: Check again; the sum must be 1
* 도수 ÷ 전체. 모두 더하면 1. 크기가 다른 집단을 비교할 때! // Count ÷ total. They add to 1. Use it to compare groups of different size!`;
})(typeof window !== 'undefined' ? window : globalThis);
