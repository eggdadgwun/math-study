/* 중2 응용 카드 (6~9단원). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.g2u6 = `
# 세 마을에서 똑같이 먼 놀이터 // A playground equally far from three towns
@ towns :: 세 마을은 직각삼각형의 꼭짓점에 있다 (단위 km) // The towns are the corners of a right triangle (in km)
k 3,2
~ 세 마을 A, B, C가 힘을 모아 놀이터를 하나 지으려고 해요. 어느 마을에서도 거리가 똑같아야 공평하겠죠? // Towns A, B and C are building one playground together. To be fair, it must be equally far from all three.
~ 마을 사이의 거리는 6 km, 8 km, 10 km이고, 6 km와 8 km인 두 길은 직각으로 만나요. // The towns are 6 km, 8 km and 10 km apart, and the 6 km and 8 km roads meet at a right angle.
? 놀이터를 어디에 지어야 하고, 각 마을에서 몇 km 떨어져 있을까요? // Where should the playground go, and how far is it from each town?
- "세 꼭짓점에서 같은 거리"인 점의 이름을 떠올린다 // Recall the name of the point equally far from three corners
- 직각삼각형에서 그 점이 어디 있는지 생각한다 // Think where it lies in a right triangle
- 거리를 구한다 // Find the distance
> 외심 || the circumcentre :: 세 꼭짓점에서 같은 거리에 있는 점, 세 변의 수직이등분선이 만나는 곳 // Equally far from all corners, where the perpendicular bisectors meet
> 빗변의 중점 || the midpoint of the hypotenuse :: 직각삼각형의 외심은 빗변의 한가운데에 있다 // In a right triangle the circumcentre is the middle of the hypotenuse
> 10 ÷ 2 = 5 (km) :: 빗변의 절반이 외접원의 반지름이다 // Half the hypotenuse is the radius
> 10 km 길의 한가운데, 5 km || halfway along the 10 km road, 5 km away
^ 직각을 원점에 놓으면 중점은 (4, 3). 원점까지 거리는 16 + 9 = 25, 곧 5이다 // Put the right angle at the origin: the midpoint is (4, 3), and 16 + 9 = 25 gives a distance of 5
? 직각으로 만나는 두 길이 10 km, 24 km이고 나머지 길이 26 km라면 놀이터는 각 마을에서 몇 km일까요? // The two roads at the right angle are 10 km and 24 km, and the third is 26 km. How far is the playground from each town?
> 26 ÷ 2 = 13 :: 가장 긴 26 km가 빗변. 답은 13 km // The longest road, 26 km, is the hypotenuse: 13 km
? 세 마을이 둔각삼각형을 이룬다면 놀이터는 삼각형의 안쪽일까요, 바깥쪽일까요? 까닭도 말해 보세요. // If the towns form an obtuse triangle, is the playground inside or outside? Say why.
> 바깥쪽 || outside :: 예각이면 안, 직각이면 빗변 위, 둔각이면 바깥 // Acute: inside. Right: on the hypotenuse. Obtuse: outside
> 가장 긴 변의 건너편 || beyond the longest side :: 직각보다 더 벌어지면 외심이 빗변을 넘어 밖으로 나간다 // Open the right angle wider and the point moves across the longest side
! 내심에 지으면 된다 :: 내심은 세 변(길)에서 같은 거리이다. 마을은 꼭짓점이므로 외심이다 // Build it at the incentre :: The incentre is equally far from the sides (roads). Towns are corners, so use the circumcentre
* 꼭짓점에서 같은 거리면 외심, 변에서 같은 거리면 내심. // Equal distance to corners: circumcentre. Equal distance to sides: incentre.
---
: 세 마을이 놀이터를 하나만 짓기로 했어요. 그런데 서로 우리 마을 가까이에 짓자고 해요. 수학으로 싸움을 말려 볼까요? // Three towns agree to build one playground, but each wants it close by. Can mathematics settle the argument?
$ OA = OB = OC :: 공평하려면 놀이터에서 세 마을까지의 거리가 모두 같아야 해요. // To be fair, the distances from the playground to all three towns must be equal.
: 먼저 에이와 비 두 마을만 생각해 봐요. 둘에게서 똑같이 먼 곳은 두 마을을 잇는 선의 수직이등분선 위에 있어요. // Start with just A and B. Every place equally far from both lies on the perpendicular bisector between them.
: 비와 씨도 마찬가지예요. 그러니 수직이등분선끼리 만나는 점은 세 마을 모두에게 공평한 점, 바로 외심입니다. // The same goes for B and C. So where the bisectors meet is fair for all three: the circumcentre.
? 우리 삼각형은 직각삼각형이에요. 외심은 어디에 있을까요? 직사각형의 반쪽이라고 생각해 보세요. // Our triangle has a right angle. Where is its circumcentre? Think of it as half of a rectangle.
$ 10 ÷ 2 = 5 :: 직사각형의 두 대각선은 길이가 같고 서로를 이등분하죠. 그래서 빗변의 한가운데가 세 꼭짓점에서 똑같이 먼 곳이에요. 거리는 십의 절반, 오 킬로미터. // A rectangle's diagonals are equal and cut each other in half. So the middle of the hypotenuse is equally far from all three corners: half of ten, five kilometres.
: 내심과 헷갈리지 마세요. 내심은 변, 그러니까 길에서 같은 거리에 있는 점이에요. 마을은 꼭짓점이니까 외심이죠. // Do not mix it up with the incentre, which is equally far from the sides, the roads. Towns are corners, so we need the circumcentre.
: 삼각형이 더 벌어져서 둔각이 되면 외심은 삼각형 밖으로 나가요. 그래도 공평하다는 것은 변하지 않아요. // If the triangle opens to an obtuse angle, the point moves outside. It is still perfectly fair.
: 깨진 접시 조각에서 원의 중심을 찾는 고고학자도 똑같은 방법을 써요. 세 점만 있으면 되니까요. // Archaeologists find the centre of a broken plate in the same way. All they need is three points on the rim.
# 삼각형 땅에 가장 큰 둥근 연못 // The largest round pond in a triangular garden
@ pond :: 세 변이 13 m, 14 m, 15 m인 정원 (넓이 84 m^2) // A garden with sides 13 m, 14 m and 15 m (area 84 m^2)
k 4
~ 세 변의 길이가 13 m, 14 m, 15 m인 삼각형 정원이 있어요. 넓이는 84 m^2예요. // A triangular garden has sides 13 m, 14 m and 15 m and an area of 84 m^2.
~ 이 안에 둥근 연못을 되도록 크게 만들고 싶어요. // The owner wants the largest possible round pond inside it.
? 연못의 중심은 어디이고, 반지름은 몇 m일까요? // Where is the centre of the pond, and what is its radius?
- 가장 큰 원은 세 변에 모두 닿는다 // The largest circle touches all three sides
- 중심에서 세 꼭짓점으로 선을 그어 삼각형을 셋으로 나눈다 // Join the centre to the corners to make three triangles
- 세 넓이의 합이 전체 넓이라는 식을 푼다 // Their areas add to the whole
> 내심 || the incentre :: 세 변에서 같은 거리 r에 있는 점 // The point at the same distance r from every side
> {1|2} × 13 × r + {1|2} × 14 × r + {1|2} × 15 × r = 84 :: 세 작은 삼각형의 높이는 모두 r이다 // All three small triangles have height r
> {1|2} × 42 × r = 84 :: 둘레는 13 + 14 + 15 = 42 // The perimeter is 13 + 14 + 15 = 42
> 21r = 84, r = 4 :: 반지름은 4 m // The radius is 4 m
^ {1|2} × 42 × 4 = 84 // {1|2} × 42 × 4 = 84
? 세 변이 5 m, 12 m, 13 m인 직각삼각형 땅이라면 가장 큰 연못의 반지름은 얼마일까요? // What is the largest radius in a right-angled plot with sides 5 m, 12 m and 13 m?
> {1|2} × 5 × 12 = 30 :: 직각을 낀 두 변으로 넓이를 구한다 // Area from the two sides at the right angle
> {1|2} × 30 × r = 30 :: 둘레는 5 + 12 + 13 = 30 // The perimeter is 5 + 12 + 13 = 30
> r = 2 :: 2 m // 2 m
? 둘레가 36 m인 삼각형 땅에 만든 가장 큰 연못의 반지름이 3 m예요. 이 땅의 넓이는 얼마일까요? // The largest pond in a triangular plot with perimeter 36 m has radius 3 m. What is the area of the plot?
> {1|2} × 36 × 3 = 54 :: 세 변의 길이를 몰라도 둘레만 알면 된다. 54 m^2 // You need only the perimeter, not each side: 54 m^2
! 무게중심을 중심으로 그린다 :: 세 변에 모두 닿으려면 세 변에서 같은 거리인 내심이어야 한다 // Centre it at the centroid :: To touch every side it must be the incentre, equally far from the sides
* 넓이 = {1|2} × 둘레 × 내접원의 반지름. // Area = {1|2} × perimeter × inradius.
---
: 삼각형 모양 정원에 둥근 연못을 최대한 크게 만들고 싶어요. 어디를 중심으로 파야 할까요? // You want the biggest round pond in a triangular garden. Where should you put the centre?
: 원을 풍선처럼 천천히 불어 본다고 상상해 봐요. 한 변에 닿으면 반대로 살짝 밀고, 또 닿으면 밀고. 더 못 커질 때는 세 변에 모두 닿아 있어요. // Imagine blowing up the circle like a balloon. When it touches a side, nudge it away and keep blowing. When it can grow no more, it touches all three sides.
$ r = r = r :: 그때 중심에서 세 변까지의 거리는 모두 반지름으로 같아요. 바로 내심이에요. // Then the centre is one radius from every side. That is the incentre.
? 반지름은 어떻게 구할까요? 우리가 아는 것은 세 변과 넓이뿐이에요. // How do we find the radius? All we know is the three sides and the area.
: 중심에서 세 꼭짓점으로 선을 그어 보세요. 피자처럼 세 조각이 나오는데, 조각마다 높이가 모두 반지름이에요! // Draw lines from the centre to the corners. You get three slices like a pizza, and every slice has the radius as its height!
$ {1|2} × 13r + {1|2} × 14r + {1|2} × 15r = 84 :: 밑변은 십삼, 십사, 십오. 세 조각의 넓이를 더하면 정원 전체인 팔십사예요. // The bases are thirteen, fourteen and fifteen. The three areas add up to the whole garden, eighty-four.
$ {1|2} × 42 × r = 84 :: 이분의 일과 반지름을 묶으면 세 밑변의 합, 곧 둘레 사십이가 나와요. // Pull out the half and the radius, and the bases add to the perimeter, forty-two.
$ r = 4 :: 이십일 아르가 팔십사니까 반지름은 사 미터. 지름이 팔 미터나 되는 커다란 연못이네요. // Twenty-one r is eighty-four, so the radius is four metres. That pond is eight metres across!
: 넓이는 이분의 일 곱하기 둘레 곱하기 내접원의 반지름. 셋 중 둘만 알면 나머지를 구할 수 있어요. // Area is half the perimeter times the inradius. Know any two and you can find the third.
# 종이테이프를 접으면 이등변삼각형 // Folding a paper strip
@ fold :: 테이프를 65°로 접은 모습. 주황색이 겹친 삼각형 // The strip folded at 65°. The overlap is the orange triangle
k 1,6
~ 폭이 일정한 종이테이프를 비스듬히 접었더니 겹친 부분이 삼각형이 되었어요. // Fold a paper strip at a slant and the part that overlaps is a triangle.
~ 접은 선과 테이프의 가장자리가 이루는 각을 재어 보니 65°였어요. // The angle between the fold and the edge of the strip is 65°.
? 겹친 삼각형의 세 각을 구하고, 어떤 삼각형인지 설명하세요. // Find the three angles of the overlap and say what kind of triangle it is.
- 접으면 각이 그대로 옮겨진다는 것을 쓴다 // Folding copies the angle
- 테이프의 두 가장자리는 평행하므로 엇각을 찾는다 // The edges are parallel, so look for alternate angles
- 두 각이 같으면 이등변삼각형임을 쓴다 // Two equal angles make an isosceles triangle
> 접은 각 = 65° || folded angle = 65° :: 접기 전과 접은 뒤의 각은 겹치므로 같다 // Before and after folding the angles match
> 엇각 = 65° || alternate angle = 65° :: 두 가장자리가 평행하다 // The two edges are parallel
> 두 각이 65°로 같다 || two angles are both 65° :: 그러므로 두 변의 길이도 같다: 이등변삼각형 // So two sides are equal: it is isosceles
> 180° − 65° × 2 = 50° :: 세 각은 65°, 65°, 50° // The angles are 65°, 65° and 50°
^ 65 + 65 + 50 = 180 // 65 + 65 + 50 = 180
? 접은 선이 가장자리와 이루는 각이 70°라면 겹친 삼각형의 꼭지각은 몇 도일까요? // If the fold makes 70° with the edge, what is the apex angle of the overlap?
> 180° − 70° × 2 = 40° :: 두 밑각이 70° // Both base angles are 70°
? 겹친 부분이 정삼각형이 되게 하려면 몇 도로 접어야 할까요? // At what angle must you fold to make the overlap equilateral?
> 밑각 = 60° || base angle = 60° :: 정삼각형의 각은 모두 60° // Every angle of an equilateral triangle is 60°
> 60°로 접는다 || fold at 60° :: 접은 각이 곧 밑각이다 // The fold angle is the base angle
! 접은 각 65°가 꼭지각이다 :: 65°는 접은 선에 붙은 두 밑각이고, 꼭지각은 50°이다 // The fold angle 65° is the apex :: 65° is each base angle on the fold, and the apex is 50°
* 평행한 테이프를 접으면 늘 이등변삼각형: 접은 각 = 엇각. // Folding a parallel strip always gives an isosceles triangle: fold angle = alternate angle.
---
: 지금 종이 한 장을 길게 잘라서 비스듬히 접어 보세요. 겹친 부분이 삼각형이 되죠? 놀랍게도 어떻게 접어도 늘 이등변삼각형이에요. // Cut a strip of paper and fold it at a slant. See the triangle where it overlaps? However you fold it, that triangle is always isosceles.
$ 65° :: 접은 선과 가장자리가 이루는 각을 재었더니 육십오 도였다고 해 봐요. // Suppose the fold meets the edge at sixty-five degrees.
: 첫 번째 열쇠는 접기예요. 접으면 원래 있던 각이 그대로 포개지니까, 접힌 쪽에도 똑같이 육십오 도가 생겨요. // The first key is folding. The angle lands exactly on itself, so there is another sixty-five degrees on the folded side.
? 두 번째 열쇠는 테이프의 두 가장자리예요. 두 가장자리는 어떤 관계일까요? // The second key is the two edges of the strip. How are they related?
$ 엇각 = 65° || alternate angle = 65° :: 평행하죠! 평행선에서는 엇각이 같으니까 삼각형 안의 다른 각도 육십오 도가 돼요. // They are parallel! Alternate angles are equal, so another angle inside the triangle is sixty-five too.
$ 65° = 65° :: 한 삼각형 안에 같은 각이 둘. 두 각이 같으면 마주 보는 두 변도 같으니 이등변삼각형입니다. // Two equal angles in one triangle. Then the sides facing them are equal, so it is isosceles.
$ 180° − 130° = 50° :: 꼭지각은 백팔십 도에서 두 밑각을 빼서 오십 도예요. // The apex is one hundred eighty minus the two base angles: fifty degrees.
: 육십오라는 숫자를 어디에도 특별히 쓰지 않았다는 걸 눈치챘나요? 그래서 몇 도로 접어도 언제나 성립해요. 이것이 증명의 힘이에요. // Did you notice nothing special about sixty-five? The argument works for any angle. That is the power of a proof.
: 접기가 나오면 같은 각을 표시하고, 평행선에서 엇각을 찾으세요. 시험에 정말 자주 나와요. // When you see folding, mark the equal angles and look for alternate angles. It comes up on tests all the time.
`;

  W.g2u7 = `
# 그림자로 나무의 높이 재기 // Measuring a tree by its shadow
@ shadow :: 막대와 나무, 같은 햇빛이 만든 닮은 삼각형 // The stick and the tree: similar triangles made by the same sunlight
k 2,1
~ 학교 마당의 큰 나무는 올라가서 잴 수 없어요. 그런데 햇빛이 비치는 날에는 땅에서 높이를 잴 수 있어요! // You cannot climb the big tree in the schoolyard to measure it. But on a sunny day you can do it from the ground!
~ 길이 1.5 m인 막대를 똑바로 세웠더니 그림자가 2 m였어요. 같은 때 나무의 그림자는 12 m였어요. // A 1.5 m stick standing straight has a 2 m shadow. At the same moment the tree's shadow is 12 m.
? 나무의 높이는 몇 m일까요? // How tall is the tree?
- 두 삼각형에서 같은 각을 찾아 닮음인지 확인한다 // Find equal angles to show the triangles are similar
- 대응하는 변끼리 짝을 짓는다 // Pair the matching sides
- 비례식을 세운다 // Write a proportion
> 직각, 햇빛의 각이 같다 || the right angle and the sun's angle match :: 해는 아주 멀어서 햇빛이 평행하다: AA 닮음 // The sun is so far away that its rays are parallel: AA
> 2 : 12 = 1.5 : h :: 그림자끼리, 높이끼리 짝을 짓는다 // Shadow with shadow, height with height
> 2h = 12 × 1.5 = 18 :: 안쪽끼리의 곱 = 바깥쪽끼리의 곱 // Product of the inside = product of the outside
> h = 9 (m)
^ 나무의 그림자는 막대의 6배. 1.5 × 6 = 9 // The tree's shadow is 6 times as long, and 1.5 × 6 = 9
? 바닥에 거울을 놓고 2 m 떨어져 섰더니 거울 속에 건물 꼭대기가 보였어요. 눈높이는 1.6 m, 거울에서 건물까지는 15 m예요. 건물의 높이는 얼마일까요? // You stand 2 m from a mirror on the ground and see the top of a building in it. Your eyes are 1.6 m high and the mirror is 15 m from the building. How tall is it?
> 2 : 15 = 1.6 : h :: 거울에 들어오고 나가는 빛의 각이 같으므로 닮음 // Light meets and leaves the mirror at equal angles, so the triangles are similar
> 2h = 24, h = 12 :: 12 m // 12 m
? 길이 1 m인 막대의 그림자가 1.5 m일 때, 나무의 그림자는 바닥에 6 m, 이어서 벽에 2 m 생겼어요. 나무의 높이는 얼마일까요? // A 1 m stick has a 1.5 m shadow. The tree's shadow covers 6 m of ground and then climbs 2 m up a wall. How tall is the tree?
> 6 ÷ 1.5 = 4 :: 바닥 그림자 6 m를 만든 부분의 높이 // The part of the tree that made the 6 m on the ground
> 4 + 2 = 6 :: 벽에 비친 2 m는 그대로 나무의 높이에 더한다. 6 m // The 2 m on the wall is added as it is: 6 m
! 2 : 12 = h : 1.5 :: 왼쪽이 막대 : 나무 순서이면 오른쪽도 막대 : 나무, 곧 1.5 : h 이다 // 2 : 12 = h : 1.5 :: If the left is stick : tree, the right must be too: 1.5 : h
* 같은 때의 그림자는 닮은 삼각형을 만든다. 순서를 맞춰 비례식! // Shadows at the same moment make similar triangles. Keep the order in the proportion!
---
: 이천육백 년 전, 탈레스라는 사람이 이집트의 피라미드 높이를 올라가지도 않고 쟀다고 전해져요. 도구는 막대기 하나와 그림자뿐이었죠. // Some twenty-six hundred years ago, the story goes, Thales measured an Egyptian pyramid without climbing it. His tools were a stick and a shadow.
$ 막대 1.5 : 그림자 2 || stick 1.5 : shadow 2 :: 우리도 해 봅시다. 일 점 오 미터 막대의 그림자가 이 미터였어요. // Let's do it too. A stick of one point five metres has a two metre shadow.
: 막대와 그림자, 그리고 햇빛이 삼각형을 만들어요. 나무도 똑같은 방식으로 더 큰 삼각형을 만들고요. // Stick, shadow and sunlight make a triangle. The tree makes a bigger one in the same way.
? 두 삼각형은 왜 닮았을까요? 같은 각을 두 개 찾아보세요. // Why are they similar? Try to find two equal angles.
$ 90° = 90°, a = a :: 막대도 나무도 똑바로 서 있으니 직각이 같고, 해가 아주 멀어서 햇빛은 나란히 들어와요. 그래서 햇빛이 땅과 이루는 각도 같아요. // Both stand upright, so there is a right angle in each. The sun is so far away that its rays are parallel, so they meet the ground at the same angle.
$ 2 : 12 = 1.5 : h :: 이제 짝을 지어요. 그림자끼리 이 대 십이, 높이끼리 일 점 오 대 에이치. 막대가 먼저면 끝까지 막대가 먼저예요. // Now pair them up. Shadows, two to twelve; heights, one point five to h. If the stick comes first, it comes first everywhere.
$ h = 9 :: 나무의 그림자가 여섯 배 기니까 높이도 여섯 배, 구 미터예요. // The tree's shadow is six times as long, so the tree is six times as tall: nine metres.
: 꼭 같은 시각에 재야 해요. 한 시간 뒤에는 해의 높이가 달라져서 그림자도 달라지니까요. // You must measure both at the same time. An hour later the sun has moved and the shadows have changed.
: 해가 없으면 거울로도 할 수 있어요. 이번 주말에 우리 집 앞 나무를 한번 재어 보세요! // No sun? A mirror works too. Try measuring a tree near your home this weekend!
# 지도 위의 넓이를 진짜 넓이로 // From map area to real area
@ rc; 4 cm; 2 cm; 8 cm^2 :: 축척 1 : 25000 지도에서의 공원 // The park on a 1 : 25000 map
k 6,1
~ 축척이 1 : 25000인 지도에서 공원의 넓이를 재어 보니 8 cm^2였어요. // On a map with scale 1 : 25000 a park measures 8 cm^2.
~ 길이는 25000배인데, 넓이도 25000배일까요? // Lengths are 25000 times bigger in real life. Are areas also 25000 times bigger?
? 공원의 실제 넓이는 몇 km^2일까요? // What is the park's real area in km^2?
- 지도의 1 cm가 실제로 얼마인지 구한다 // Find what 1 cm on the map really is
- 지도의 1 cm^2 가 실제로 얼마인지 구한다 // Find what 1 cm^2 on the map really is
- 8을 곱한다 // Multiply by 8
> 1 cm → 25000 cm = 250 m = 0.25 km :: 100 cm = 1 m // 100 cm = 1 m
> 1 cm^2 → 0.25 × 0.25 = 0.0625 (km^2) :: 가로와 세로가 모두 늘어난다 // Both the width and the height grow
> 8 × 0.0625 = 0.5 (km^2) :: 8칸이다 // There are 8 such squares
^ 4 cm × 2 cm 라면 실제로 1 km × 0.5 km = 0.5 km^2 // If it is 4 cm × 2 cm, it is really 1 km × 0.5 km = 0.5 km^2
? 지름 20 cm 피자는 12달러, 지름 30 cm 피자는 24달러예요. 어느 쪽이 더 이득일까요? // A 20 cm pizza is $12 and a 30 cm pizza is $24. Which is better value?
> 20 : 30 = 2 : 3 :: 닮음비 // The ratio of lengths
> 넓이의 비 4 : 9 || areas 4 : 9 :: 큰 피자는 2.25배 넓다 // The big one has 2.25 times the area
> 값은 2배, 양은 2.25배 || 2 times the price, 2.25 times the pizza :: 큰 피자가 이득 // The big pizza is better value
? 같은 지도에서 12 cm인 산책로를 시속 4 km로 걸으면 몇 분이 걸릴까요? // A trail is 12 cm on the same map. How many minutes does it take at 4 km/h?
> 12 × 0.25 = 3 (km) :: 길이이므로 0.25만 곱한다 // It is a length, so multiply by 0.25 once
> 3 ÷ 4 = 0.75 (시간) || 3 ÷ 4 = 0.75 h :: 0.75 × 60 = 45분 // 0.75 × 60 = 45 minutes
! 8 cm^2 × 25000 으로 구한다 :: 넓이는 길이의 비를 두 번 곱한다: 25000 × 25000 // Use 8 cm^2 × 25000 :: Areas use the length ratio twice: 25000 × 25000
* 길이가 k배면 넓이는 k^2 배, 부피는 k^3 배. // Lengths × k means areas × k^2 and volumes × k^3.
---
: 피자 가게에서 지름 이십 센티미터와 삼십 센티미터 중에 고민해 본 적 있죠? 숫자로는 십 센티미터 차이인데, 양은 두 배가 넘어요. 왜 그럴까요? // Ever hesitated between a twenty and a thirty centimetre pizza? Only ten centimetres more, yet more than double the food. Why?
$ 1 : 25000 :: 지도로 알아볼게요. 지도의 일 센티미터가 실제로는 이만 오천 센티미터, 그러니까 이백오십 미터예요. // Let's use a map. One centimetre stands for twenty-five thousand centimetres, which is two hundred fifty metres.
$ 0.25 km :: 킬로미터로 바꾸면 영 점 이오 킬로미터입니다. // In kilometres that is zero point two five.
? 그럼 지도 위의 가로 일, 세로 일 센티미터짜리 네모 한 칸은 실제로 얼마나 넓을까요? // So how big is a one by one centimetre square on the map in real life?
$ 0.25 × 0.25 = 0.0625 :: 가로만 늘어나는 게 아니라 세로도 늘어나요. 그래서 두 번 곱해야 해요. 이것이 오늘의 핵심이에요. // Not only the width grows, the height does too. So multiply twice. That is the heart of today's lesson.
$ 8 × 0.0625 = 0.5 :: 공원은 그런 칸이 여덟 개. 영 점 오 제곱킬로미터예요. // The park has eight such squares: half a square kilometre.
$ 4 : 9 :: 피자로 돌아가 볼까요? 지름이 이 대 삼이면 넓이는 사 대 구. 큰 피자가 두 배 하고도 사분의 일 더 많아요. 값이 두 배라면 큰 쪽이 이득이죠. // Back to pizza. Diameters two to three give areas four to nine. The big one is two and a quarter times as much. If it costs double, buy the big one.
: 길이인지 넓이인지부터 확인하세요. 산책로처럼 길이라면 한 번만 곱해야 해요. // First ask: is it a length or an area? For a trail, multiply only once.
: 길이는 한 번, 넓이는 두 번, 부피는 세 번. 이것만 기억하면 지도도 피자도 문제없어요. // Once for length, twice for area, three times for volume. Now maps and pizzas are easy.
# 반쯤 찬 컵의 비밀 // The secret of the half-full cone
@ cup :: 높이 12 cm인 컵에 물이 6 cm 높이까지 들어 있다 // The cup is 12 cm deep and the water 6 cm deep
k 6
~ 정수기 옆에 있는 원뿔 모양 종이컵의 높이는 12 cm예요. 여기에 물을 6 cm 높이까지 부었어요. // A cone-shaped paper cup by the water cooler is 12 cm deep. You pour in water to a depth of 6 cm.
~ 높이로는 딱 절반인데, 물의 양도 절반일까요? // It is half the depth. Is it half the water?
? 컵을 가득 채우려면 지금 있는 물의 몇 배를 더 부어야 할까요? // How many times the present amount must be added to fill the cup?
- 물의 모양과 컵의 모양이 닮음인지 본다 // See that the water and the cup are similar cones
- 닮음비에서 부피의 비를 구한다 // Turn the length ratio into a volume ratio
- 가득 찬 양에서 지금 있는 양을 뺀다 // Subtract what is already there
> 6 : 12 = 1 : 2 :: 물도 컵과 닮은 원뿔이다 // The water is a cone similar to the cup
> 1^3 : 2^3 = 1 : 8 :: 부피의 비는 세 번 곱한다 // Volumes use the cube
> 8 − 1 = 7 :: 지금 양을 1이라 하면 가득 찬 양은 8 // If the water is 1, a full cup is 8
> 7배 더 || 7 times as much again
^ 지금 물이 10 mL라면 컵은 80 mL, 더 부을 양은 70 mL // If there are 10 mL now, the cup holds 80 mL, so add 70 mL
? 가득 채우면 270 mL인 원뿔 컵에 높이의 {2|3} 까지 물을 부었어요. 물은 몇 mL일까요? // A cone cup holds 270 mL. It is filled to {2|3} of its depth. How much water is there?
> 2^3 : 3^3 = 8 : 27 :: 닮음비 2 : 3 // Length ratio 2 : 3
> 270 × {8|27} = 80 :: 80 mL // 80 mL
? 모양이 똑같은 찰흙 인형 두 개의 키가 10 cm와 15 cm예요. 작은 인형이 200 g이면 큰 인형은 몇 g일까요? // Two clay figures have the same shape and are 10 cm and 15 cm tall. The small one is 200 g. How heavy is the big one?
> 10 : 15 = 2 : 3 → 8 : 27 :: 무게는 부피에 비례한다 // Mass goes with volume
> 200 × {27|8} = 675 :: 675 g // 675 g
! 높이가 절반이니 물도 절반이다 :: 가로, 세로, 높이가 모두 절반이므로 {1|8} 이다 // Half the depth means half the water :: Width, depth and height are all halved, so it is {1|8}
* 닮은 입체의 부피의 비는 닮음비를 세 번 곱한다. // For similar solids, cube the length ratio to compare volumes.
---
: 원뿔 종이컵에 물을 반쯤 따랐는데 한 모금에 끝나 버린 적 있죠? 기분 탓이 아니에요. 정말로 물이 아주 적었던 거예요. // Ever half-filled a cone cup and finished it in one sip? It was not your imagination. There really was very little water.
$ 6 : 12 = 1 : 2 :: 컵의 높이는 십이, 물의 높이는 육 센티미터. 높이의 비는 일 대 이예요. // The cup is twelve centimetres deep and the water six. The heights are in the ratio one to two.
: 물의 모양을 잘 보세요. 물도 작은 원뿔이고, 컵을 그대로 줄여 놓은 모양이에요. 그래서 닮음입니다. // Look at the shape of the water. It is a small cone, the cup shrunk down. So they are similar.
? 높이가 절반이면 물 윗면의 반지름은 어떨까요? // If the depth is half, what about the radius of the water's surface?
$ {1|2} × {1|2} × {1|2} = {1|8} :: 반지름도 절반이에요! 가로도 절반, 세로도 절반, 높이도 절반. 절반을 세 번 곱하니 겨우 팔분의 일이죠. // The radius is half as well! Half as wide, half as deep, half as tall. Three halves multiplied is only one eighth.
$ 1 : 8 :: 물을 일이라고 하면 컵은 팔이에요. // If the water is one, the cup is eight.
$ 8 − 1 = 7 :: 이미 일이 들어 있으니 일곱 배를 더 부어야 가득 차요. 팔이 아니라 칠이라는 것, 조심하세요. // One is already there, so add seven more. Be careful: seven, not eight.
: 원기둥 컵이라면 이야기가 달라요. 옆이 곧게 서 있어서 높이가 절반이면 정말 물도 절반이에요. 닮음이 아니거든요. // A cylinder is different. Its sides are straight, so half the depth really is half the water. Those shapes are not similar.
: 닮은 입체에서는 길이의 비를 세 번 곱하면 부피의 비. 다음에 종이컵을 쓸 때 꼭 떠올려 보세요. // For similar solids, cube the length ratio to get volumes. Think of it next time you use a paper cone.
`;

  W.g2u8 = `
# 이 판자, 창문으로 들어갈까? // Will the board fit through the window?
@ window :: 창문의 대각선이 가장 넓은 틈이다 // The diagonal is the widest gap of the window
k 1,2
~ 가로 1.2 m, 세로 0.9 m인 직사각형 창문이 있어요. 폭이 1.4 m인 얇은 정사각형 판자를 방에 넣고 싶어요. // A rectangular window is 1.2 m wide and 0.9 m high. You want to bring in a thin square board 1.4 m wide.
~ 가로로도 세로로도 들어가지 않아요. 그럼 비스듬히 기울이면 어떨까요? // It does not fit flat or upright. What if you tilt it?
? 판자를 비스듬히 세워 창문으로 넣을 수 있을까요? // Can the board go through at a slant?
- 창문에서 가장 긴 길이는 대각선이다 // The longest length in a window is its diagonal
- 가로, 세로, 대각선이 이루는 직각삼각형을 본다 // Width, height and diagonal make a right triangle
- 대각선과 1.4를 비교한다 // Compare the diagonal with 1.4
> d^2 = 1.2^2 + 0.9^2 :: 대각선이 빗변이다 // The diagonal is the hypotenuse
> d^2 = 1.44 + 0.81 = 2.25 :: 제곱해서 더한다 // Square and add
> d = 1.5 :: 1.5 × 1.5 = 2.25 // 1.5 × 1.5 = 2.25
> 1.4 < 1.5 → 들어간다 || 1.4 < 1.5 → it fits :: 두께가 얇으므로 10 cm의 여유가 있다 // The board is thin, so there are 10 cm to spare
^ 0.9 : 1.2 : 1.5 = 3 : 4 : 5 // 0.9 : 1.2 : 1.5 = 3 : 4 : 5
? 가로 120 cm, 세로 50 cm인 간판의 대각선에 전구 줄을 달려면 줄은 몇 cm 필요할까요? // A sign is 120 cm by 50 cm. How long a string of lights runs along its diagonal?
> d^2 = 14400 + 2500 = 16900 :: 제곱해서 더한다 // Square and add
> d = 130 :: 5 : 12 : 13 의 10배. 130 cm // 10 times 5 : 12 : 13, so 130 cm
? 가로 4 cm, 세로 3 cm, 높이 12 cm인 상자에 넣을 수 있는 가장 긴 빨대는 몇 cm일까요? (굵기는 무시) // What is the longest straw that fits in a box 4 cm by 3 cm by 12 cm? (Ignore its thickness.)
> 4^2 + 3^2 = 25 → 5 :: 먼저 밑면의 대각선 // First the diagonal of the base
> 5^2 + 12^2 = 169 → 13 :: 밑면의 대각선과 높이로 다시 직각삼각형. 13 cm // That diagonal and the height make another right triangle: 13 cm
! d = 1.2 + 0.9 = 2.1 :: 길이를 그냥 더하면 돌아가는 길이다. 제곱해서 더하고 다시 제곱근을 찾는다 // d = 1.2 + 0.9 = 2.1 :: Adding gives the way around. Square, add, then undo the square
* 네모에서 가장 긴 길이는 대각선, 그것은 직각삼각형의 빗변. // The longest length in a rectangle is its diagonal, a hypotenuse.
---
: 이사할 때 침대나 식탁이 문에 걸려서 쩔쩔매는 장면, 본 적 있죠? 이럴 때 어른들은 물건을 비스듬히 기울여요. 왜 그럴까요? // Have you seen people stuck in a doorway with a table? They tilt it. Why does that help?
$ 1.2 < 1.4, 0.9 < 1.4 :: 판자의 폭은 일 점 사 미터. 창문의 가로보다도 세로보다도 커요. 반듯하게는 절대 안 들어가죠. // The board is one point four metres wide, more than the window's width and its height. Straight on it will never fit.
? 창문 안에서 가장 길게 그을 수 있는 선은 어떤 선일까요? // What is the longest line you can draw inside the window?
: 모서리에서 맞은편 모서리까지, 대각선이에요. 이 대각선을 빗변으로 하는 직각삼각형이 보이나요? // Corner to opposite corner: the diagonal. Do you see the right triangle with that as its hypotenuse?
$ d^2 = 1.44 + 0.81 = 2.25 :: 가로의 제곱 더하기 세로의 제곱은 대각선의 제곱. 더하면 이 점 이오예요. // Width squared plus height squared is the diagonal squared: two point two five.
$ d = 1.5 :: 제곱해서 이 점 이오가 되는 수는 일 점 오. 대각선은 일 점 오 미터입니다. // The number whose square is two point two five is one point five. The diagonal is one and a half metres.
$ 1.4 < 1.5 :: 판자보다 십 센티미터 길어요. 비스듬히 세우면 통과! // That is ten centimetres more than the board. Tilt it and it goes through!
: 가로와 세로를 그냥 더해서 이 점 일 미터라고 하면 안 돼요. 그건 모서리를 따라 돌아가는 길이에요. 지름길은 언제나 더 짧아요. // Do not just add to get two point one. That is the way around the corner. The shortcut is always shorter.
: 판자가 두꺼우면 조금 더 여유가 있어야 해요. 계산한 답을 실제에 맞춰 다시 생각하는 것까지가 응용이에요. // A thick board would need more room. Checking your answer against real life is part of applying mathematics.
# 미끄러지는 사다리 // The sliding ladder
@ ladder :: 점선은 처음, 갈색은 미끄러진 뒤 // Dashed: before. Brown: after sliding
k 1,2
~ 길이 2.5 m인 사다리를 벽에 기대었어요. 사다리의 발은 벽에서 0.7 m 떨어져 있어요. // A 2.5 m ladder leans on a wall with its foot 0.7 m from the wall.
~ 그런데 사다리 꼭대기가 벽을 따라 0.4 m 미끄러져 내려왔어요! // Then its top slides 0.4 m down the wall!
? 사다리의 발은 몇 m 더 밀려났을까요? // How much farther out does the foot move?
- 처음 꼭대기의 높이를 구한다 // Find the first height of the top
- 미끄러진 뒤의 높이를 구한다 // Find the height after sliding
- 사다리의 길이는 그대로라는 것을 써서 새 거리를 구한다 // Use the fixed ladder length to get the new distance
> 2.5^2 − 0.7^2 = 6.25 − 0.49 = 5.76 :: 사다리가 빗변이다 // The ladder is the hypotenuse
> 처음 높이 = 2.4 || first height = 2.4 :: 2.4 × 2.4 = 5.76 // 2.4 × 2.4 = 5.76
> 2.4 − 0.4 = 2 :: 미끄러진 뒤의 높이 // The height after sliding
> 6.25 − 4 = 2.25 → 1.5 :: 벽에서 발까지의 새 거리 // The new distance from the wall
> 1.5 − 0.7 = 0.8 (m) :: 더 밀려난 거리 // The extra distance
^ 1.5^2 + 2^2 = 2.25 + 4 = 6.25 = 2.5^2 // 1.5^2 + 2^2 = 2.25 + 4 = 6.25 = 2.5^2
? 50 m 연줄이 팽팽하게 펴져 있고, 연의 바로 아래 지점은 나에게서 30 m 떨어져 있어요. 연은 손보다 몇 m 높이 있을까요? // A 50 m kite string is tight, and the point below the kite is 30 m away from you. How far above your hand is the kite?
> 50^2 − 30^2 = 2500 − 900 = 1600 :: 연줄이 빗변 // The string is the hypotenuse
> 40 :: 40 × 40 = 1600. 40 m // 40 × 40 = 1600, so 40 m
? 연못 한가운데에 갈대가 물 위로 1 m 나와 있어요. 갈대를 옆으로 당기니 끝이 5 m 떨어진 물가의 수면에 딱 닿았어요. 연못의 깊이는 얼마일까요? // A reed in a pond sticks 1 m out of the water. Pulled sideways, its tip just touches the surface at the shore 5 m away. How deep is the pond?
> 깊이 x, 갈대 x + 1 || depth x, reed x + 1 :: 기울인 갈대가 빗변이 된다 // The slanted reed is the hypotenuse
> x^2 + 25 = (x + 1)^2 = x^2 + 2x + 1 :: 피타고라스 정리 // The Pythagorean theorem
> 2x = 24, x = 12 :: x^2 이 지워진다. 12 m // x^2 cancels: 12 m
! 꼭대기가 0.4 m 내려왔으니 발도 0.4 m 밀려난다 :: 변하지 않는 것은 사다리의 길이뿐이다. 다시 계산하면 0.8 m이다 // The top drops 0.4 m, so the foot moves 0.4 m :: Only the ladder's length stays fixed. Work it out: 0.8 m
* 움직이는 문제에서는 변하지 않는 길이를 찾아 두 번 쓴다. // When things move, find the length that stays fixed and use it twice.
---
: 사다리가 조금 미끄러졌어요. 꼭대기가 사십 센티미터 내려왔다면 발도 사십 센티미터 밀려났을까요? 느낌으로 먼저 찍어 보세요. // A ladder slips a little. If the top drops forty centimetres, does the foot also move forty? Make a guess first.
$ 0.7, 2.5 :: 처음 장면부터 볼게요. 발은 벽에서 영 점 칠 미터, 사다리의 길이는 이 점 오 미터예요. // Start with the first scene. The foot is zero point seven metres out, and the ladder is two and a half metres long.
? 셋 중에서 빗변은 어느 것일까요? 벽, 바닥, 사다리? // Which one is the hypotenuse: the wall, the floor or the ladder?
$ 6.25 − 0.49 = 5.76 = 2.4^2 :: 직각의 맞은편, 사다리예요. 빗변을 알고 있으니 이번에는 빼야 해요. 처음 높이는 이 점 사 미터. // The ladder, opposite the right angle. We know the hypotenuse, so this time we subtract. The first height is two point four metres.
$ 2.4 − 0.4 = 2 :: 꼭대기가 영 점 사 미터 내려왔으니 이제 높이는 이 미터예요. // The top came down zero point four, so now it is two metres high.
$ 6.25 − 4 = 2.25 = 1.5^2 :: 여기가 핵심! 사다리의 길이는 변하지 않아요. 그래서 똑같은 이 점 오로 한 번 더 계산해요. 발은 벽에서 일 점 오 미터. // Here is the key. The ladder has not changed length, so use two and a half again. The foot is now one and a half metres out.
$ 1.5 − 0.7 = 0.8 :: 영 점 칠에 있던 발이 일 점 오까지, 영 점 팔 미터나 밀려났어요. 꼭대기가 내려온 것의 두 배네요! // From zero point seven to one point five is zero point eight metres. That is twice as far as the top fell!
: 그래서 사다리가 미끄러지면 정말 위험해요. 쓸 때는 꼭 누가 아래를 잡아 주어야 해요. // That is why a slipping ladder is so dangerous. Someone should always hold the bottom.
: 무언가 움직이면 물어보세요. 변하지 않는 길이는 무엇이지? 그 길이로 직각삼각형을 두 번 그리면 됩니다. // When something moves, ask: which length stays the same? Then draw the right triangle twice.
# 상자 위를 기어가는 개미의 지름길 // The ant's shortest path on a box
@ ant :: 꺾인 길도 두 면을 펼치면 곧은 선이 된다 // Unfold the two faces and the bent path becomes straight
k 1,3
~ 앞면의 가로가 5 cm, 옆면의 가로가 3 cm, 높이가 6 cm인 상자가 있어요. // A box has a front face 5 cm wide, a side face 3 cm wide and a height of 6 cm.
~ 개미가 앞면의 왼쪽 아래 꼭짓점에서 출발해, 앞면과 옆면을 지나 옆면의 오른쪽 위 꼭짓점까지 기어가려고 해요. // An ant starts at the bottom left of the front, crosses the front and then the side, and ends at the top right of the side.
? 개미가 갈 수 있는 가장 짧은 길은 몇 cm일까요? // How long is the shortest such path?
- 꺾인 두 면을 한 평면으로 펼친다 // Unfold the two faces into one flat rectangle
- 두 점을 곧은 선으로 잇는다 // Join the two points with a straight line
- 직각삼각형의 빗변을 구한다 // Find the hypotenuse
> 가로 5 + 3 = 8, 세로 6 || width 5 + 3 = 8, height 6 :: 두 면을 나란히 펼친 직사각형 // The two faces laid side by side
> d^2 = 8^2 + 6^2 = 100 :: 평면에서는 곧은 선이 가장 짧다 // On a flat surface a straight line is shortest
> d = 10 (cm)
^ 모서리를 따라 5 + 3 + 6 = 14 cm를 가는 것보다 4 cm 짧다 // Following the edges is 5 + 3 + 6 = 14 cm, which is 4 cm more
? 둘레가 12 cm, 높이가 5 cm인 원기둥 통에 실을 아래에서 위로 꼭 한 바퀴 감아요. 가장 짧은 실은 몇 cm일까요? // A string winds exactly once around a can, from bottom to top. The can is 12 cm around and 5 cm high. What is the shortest string?
> 펼치면 가로 12, 세로 5 || unrolled: 12 wide, 5 high :: 옆면을 펼치면 직사각형 // The side of a cylinder unrolls to a rectangle
> 144 + 25 = 169 → 13 :: 13 cm // 13 cm
? 곧은 강가에서 2 km 떨어진 집에서 나와 강에서 물을 뜬 뒤, 강에서 4 km 떨어진 목장으로 가요. 집과 목장은 강의 같은 쪽에 있고 강을 따라 8 km 떨어져 있어요. 가장 짧은 길은 몇 km일까요? // From a house 2 km from a straight river you fetch water at the river and walk to a farm 4 km from it. Both are on the same side, 8 km apart along the river. What is the shortest route?
> 집을 강 건너로 뒤집는다 || reflect the house across the river :: 강까지의 거리가 같으므로 길의 길이는 변하지 않는다 // Its distance to the river is the same, so the route length does not change
> 가로 8, 세로 2 + 4 = 6 || 8 across, 2 + 4 = 6 down :: 뒤집은 집에서 목장까지 곧은 선 // A straight line from the reflected house to the farm
> 64 + 36 = 100 → 10 :: 10 km // 10 km
! 각 면의 대각선을 따로 구해 더한다 :: 펼쳐서 한 번에 곧은 선을 그어야 가장 짧다 // Add the diagonals of the two faces :: Unfold first and draw one straight line; that is the shortest
* 꺾인 길은 펼치고, 튕기는 길은 뒤집어 곧은 선으로 만든다. // Unfold a bent path, reflect a bouncing one, and make it straight.
---
: 개미 한 마리가 상자의 한쪽 꼭짓점에서 반대쪽 꼭짓점의 과자를 봤어요. 가장 빨리 가려면 어떻게 가야 할까요? // An ant at one corner of a box spots a crumb at the opposite corner. What is the fastest way there?
$ 5 + 3 + 6 = 14 :: 모서리를 따라가면 오, 삼, 육을 더해서 십사 센티미터. 분명히 더 짧은 길이 있을 거예요. // Along the edges it is five plus three plus six, fourteen centimetres. Surely there is something shorter.
? 문제는 길이 모서리에서 꺾인다는 거예요. 꺾이지 않게 할 방법이 없을까요? // The trouble is that the path bends at the edge. Can we get rid of the bend?
: 상자를 펼치면 돼요! 우유갑을 뜯어서 책상에 눕혀 놓듯이요. 펼쳐도 개미가 걷는 길이는 그대로예요. // Unfold the box! Like opening a milk carton flat on a table. The ant's path keeps the same length.
$ 5 + 3 = 8 :: 앞면과 옆면을 나란히 펼치면 가로 팔, 세로 육인 직사각형 하나가 돼요. // The front and side lie next to each other as one rectangle, eight wide and six high.
$ 8^2 + 6^2 = 100 :: 평평한 곳에서 가장 짧은 길은 곧은 선이죠. 그 선이 직각삼각형의 빗변이에요. 육십사 더하기 삼십육은 백. // On a flat surface the shortest path is straight, and it is a hypotenuse. Sixty-four plus thirty-six is one hundred.
$ d = 10 :: 십 센티미터! 모서리를 따라가는 것보다 사 센티미터나 짧아요. // Ten centimetres! Four less than following the edges.
: 다른 면으로 펼치면 길이가 또 달라질 수 있어요. 문제에서 어느 면을 지나는지 꼭 확인하세요. // Unfolding through other faces can give a different length. Always check which faces the question allows.
: 꺾인 길은 펼치고, 물을 뜨러 강에 들르는 길은 거울처럼 뒤집어요. 그러면 모두 곧은 선, 모두 피타고라스예요. // Unfold a bent path, and reflect one that visits a river. Then everything is a straight line, and everything is Pythagoras.
`;

  W.g2u9 = `
# 자물쇠는 얼마나 안전할까? // How safe is a combination lock?
@ ce; 10,10,10 :: 자리마다 0부터 9까지 열 가지 // Ten choices, 0 to 9, for each place
k 1,2,4
~ 자전거 자물쇠는 0부터 9까지의 숫자 세 자리로 열려요. 비밀번호를 모르는 사람이 아무렇게나 맞춰 본다고 해요. // A bike lock opens with three digits from 0 to 9. A stranger who does not know the code tries at random.
~ 그런데 그 사람이 "세 숫자가 모두 다르다"는 말을 엿들었어요! // Then the stranger overhears that all three digits are different!
? 한 번에 맞힐 확률은 각각 얼마이고, 엿들은 말 때문에 자물쇠는 얼마나 약해졌을까요? // What is the chance of opening it in one try, before and after? How much weaker did the lock become?
- 자리마다 고를 수 있는 수를 생각해 곱한다 // Count the choices for each place and multiply
- 모두 다르면 자리마다 하나씩 줄어든다 // If all differ, the choices drop by one each time
- 확률 = 1 ÷ 전체 경우의 수 // Probability = 1 ÷ number of codes
> 10 × 10 × 10 = 1000 :: 세 자리를 잇따라 정하므로 곱한다 // Three choices one after another, so multiply
> 확률 {1|1000} || probability {1|1000} :: 맞는 번호는 하나뿐이다 // Only one code is right
> 10 × 9 × 8 = 720 :: 이미 쓴 숫자는 뺀다 // Leave out digits already used
> 확률 {1|720} || probability {1|720} :: 280가지는 해 볼 필요가 없어졌다 // 280 codes no longer need trying
^ 1000 − 720 = 280. 전체의 28%가 사라졌어요. // 1000 − 720 = 280, so 28% of the codes are gone.
? 영어 대문자 2개 다음에 숫자 2개를 쓰는 비밀번호는 모두 몇 가지일까요? 같은 것을 또 써도 돼요. // How many codes have 2 capital letters followed by 2 digits, repeats allowed?
> 26 × 26 × 10 × 10 :: 자리마다 26가지 또는 10가지 // 26 or 10 choices for each place
> 67600 :: 676 × 100 // 676 × 100
? 서로 다른 세 숫자로 된 비밀번호의 끝자리가 짝수라는 것도 알려졌어요. 남은 후보는 몇 가지일까요? (첫 자리에 0도 올 수 있어요.) // It is also known that the last of the three different digits is even. How many codes remain? (0 may come first.)
> 끝자리: 0, 2, 4, 6, 8 → 5 || last: 0, 2, 4, 6, 8 → 5 :: 조건이 있는 자리부터 정한다 // Fill the place with the condition first
> 9 × 8 × 5 = 360 :: 남은 9개, 8개에서 고른다 // Then 9 and 8 digits are left
! 10 + 10 + 10 = 30 가지이다 :: 세 자리를 모두 정해야 번호 하나가 되므로 곱한다 // There are 10 + 10 + 10 = 30 codes :: One code needs all three places, so multiply
* 잇따라 고르면 곱하고, 다시 못 쓰면 하나씩 줄인다. // Multiply choices made in a row; drop one each time if nothing repeats.
---
: 여러분의 자전거 자물쇠는 안전한가요? 누군가 아무 번호나 돌려서 열 수도 있을까요? 오늘은 그 가능성을 숫자로 재 봅시다. // Is your bike lock safe? Could someone open it by luck? Today we measure that chance.
$ 10 × 10 × 10 = 1000 :: 첫 자리에 열 가지, 그 하나하나마다 둘째 자리 열 가지, 또 그마다 셋째 자리 열 가지. 가지가 뻗어 나가니까 곱해요. // Ten choices for the first, ten for the second with each of those, ten more for the third. The branches multiply.
$ {1|1000} :: 맞는 번호는 딱 하나. 한 번에 맞힐 확률은 천분의 일이에요. 꽤 든든하죠? // Only one code is right, so one try works one time in a thousand. Quite safe, right?
? 그런데 숫자 세 개가 모두 다르다는 비밀이 새어 나갔어요. 이제 첫 자리를 정하고 나면 둘째 자리에는 몇 가지가 남을까요? // But the secret is out: all three digits are different. Once the first is chosen, how many are left for the second?
$ 10 × 9 × 8 = 720 :: 아홉 가지, 그다음은 여덟 가지예요. 곱하면 칠백이십 가지로 줄어요. // Nine, and then eight. Multiply and it falls to seven hundred twenty.
$ 1000 − 720 = 280 :: 말 한마디에 이백팔십 가지가 사라졌어요. 작은 정보도 비밀을 약하게 만든답니다. // One careless remark removed two hundred eighty codes. Even a little information weakens a secret.
: 여기서 더하면 안 되는 까닭도 알겠죠? 더하기는 이것 또는 저것일 때, 곱하기는 이것 그리고 저것일 때 써요. // Do you see why we never add here? Add for this or that, multiply for this and then that.
: 조건이 붙은 자리가 있으면 그 자리부터 채우세요. 끝자리가 짝수라면 끝자리가 먼저예요. // If one place has a condition, fill it first. If the last digit must be even, start there.
: 그래서 비밀번호는 길수록, 글자를 섞을수록 튼튼해요. 한 자리 늘 때마다 가지가 몇 배로 불어나니까요. // That is why longer passwords with letters are stronger. Every extra place multiplies the number of codes.
# 주말 캠핑, 비를 만날 확률 // Will it rain on the camping trip?
@ tr; 0.3; 0.7; 0.4; 0.6; 0.4; 0.6 :: 첫 가지는 토요일, 둘째 가지는 일요일. 위로 가면 비 // First branch Saturday, second Sunday. Up means rain
k 4,1
~ 1박 2일 캠핑을 가요. 일기예보에 비 올 확률이 토요일은 30%, 일요일은 40%래요. // You are going camping for the weekend. The forecast says a 30% chance of rain on Saturday and 40% on Sunday.
~ 두 날의 날씨는 서로 영향을 주지 않는다고 해요. // Suppose the two days do not affect each other.
? 이틀 가운데 적어도 하루는 비가 올 확률을 구하세요. // Find the probability of rain on at least one of the two days.
- "적어도 하루"의 반대를 찾는다 // Find the opposite of "at least one day"
- 반대인 "이틀 모두 안 온다"의 확률을 곱해서 구한다 // Multiply to get "no rain on either day"
- 1에서 뺀다 // Subtract from 1
> 1 − 0.3 = 0.7, 1 − 0.4 = 0.6 :: 각각 비가 오지 않을 확률 // The chance of a dry day each time
> 0.7 × 0.6 = 0.42 :: 이틀 모두 비가 오지 않을 확률 // Both days dry
> 1 − 0.42 = 0.58 :: 적어도 하루는 비가 온다: 58% // Rain on at least one day: 58%
^ 0.3 × 0.4 + 0.3 × 0.6 + 0.7 × 0.4 = 0.12 + 0.18 + 0.28 = 0.58 // 0.3 × 0.4 + 0.3 × 0.6 + 0.7 × 0.4 = 0.12 + 0.18 + 0.28 = 0.58
? 자유투 성공률이 0.8과 0.5인 두 선수가 한 번씩 던져요. 적어도 한 명은 넣을 확률은 얼마일까요? // Two players with free-throw rates 0.8 and 0.5 each shoot once. What is the chance at least one scores?
> 0.2 × 0.5 = 0.1 :: 둘 다 못 넣을 확률 // Both miss
> 1 − 0.1 = 0.9 :: 90% // 90%
? 같은 캠핑에서 꼭 하루만 비가 올 확률은 얼마일까요? // On the same trip, what is the chance of rain on exactly one day?
> 0.3 × 0.6 = 0.18 :: 토요일만 온다 // Only Saturday
> 0.7 × 0.4 = 0.28 :: 일요일만 온다 // Only Sunday
> 0.18 + 0.28 = 0.46 :: 함께 일어날 수 없으므로 더한다. 46% // They cannot both happen, so add: 46%
! 0.3 + 0.4 = 0.7 :: 이틀 모두 오는 경우를 두 번 세었다. 1 − 0.7 × 0.6 = 0.58 이다 // 0.3 + 0.4 = 0.7 :: That counts rain on both days twice. It is 1 − 0.7 × 0.6 = 0.58
* "적어도"가 보이면 반대를 구해 1에서 뺀다. // When you see "at least one", find the opposite and subtract from 1.
---
: 신나는 주말 캠핑! 그런데 일기예보가 심상치 않아요. 토요일 삼십 퍼센트, 일요일 사십 퍼센트. 우산을 챙겨야 할까요? // A weekend of camping! But the forecast looks doubtful: thirty percent on Saturday, forty on Sunday. Should you pack an umbrella?
? 삼십 더하기 사십, 칠십 퍼센트라고 하면 될까요? 그럼 두 날 다 육십 퍼센트라면 백이십 퍼센트가 되는데요? // Is it thirty plus forty, seventy percent? Then what if both days were sixty? One hundred twenty percent?
: 말이 안 되죠. 그냥 더하면 이틀 모두 비가 오는 경우를 두 번 세게 돼요. 다른 길을 찾아야 해요. // That is impossible. Simply adding counts rain on both days twice. We need another way.
: 적어도 하루의 반대를 생각해 봐요. 하루도 안 온다, 그러니까 이틀 내내 맑은 거예요. 이건 딱 한 가지 경우죠. // Think of the opposite of at least one day: no rain at all, both days dry. That is just one case.
$ 0.7, 0.6 :: 토요일이 맑을 확률은 영 점 칠, 일요일이 맑을 확률은 영 점 육이에요. // Saturday is dry with probability zero point seven, Sunday with zero point six.
$ 0.7 × 0.6 = 0.42 :: 토요일도 맑고 그리고 일요일도 맑아야 하니까 곱해요. 사십이 퍼센트. // Dry on Saturday and dry on Sunday, so multiply: forty-two percent.
$ 1 − 0.42 = 0.58 :: 나머지가 모두 적어도 하루 비가 오는 경우예요. 오십팔 퍼센트! 절반이 넘으니 우산을 챙깁시다. // Everything else has rain at least once: fifty-eight percent! More than half, so take the umbrella.
: 실제 날씨는 어제와 오늘이 서로 영향을 줄 때가 많아요. 우리는 영향이 없다고 가정하고 계산했다는 것도 기억해 두세요. // Real weather often carries over from one day to the next. Remember that we assumed the days do not affect each other.
: 적어도라는 말이 보이면 반대를 구해서 일에서 뺀다. 확률에서 가장 쓸모 있는 지름길이에요. // When you see at least, find the opposite and subtract from one. It is the handiest shortcut in probability.
# 이 게임, 공정할까? // Is this game fair?
@ tb; 차//diff.,0,1,2,3,4,5/가짓수//ways,6,10,8,6,4,2 :: 주사위 두 개의 눈의 차가 나오는 36가지 // The 36 results, sorted by the difference of two dice
k 1,4
~ 친구가 게임을 하자고 해요. 주사위 두 개를 던져 눈의 차가 0, 1, 2이면 친구가 이기고, 3, 4, 5이면 내가 이겨요. // A friend offers a game with two dice. If the numbers differ by 0, 1 or 2 the friend wins. If by 3, 4 or 5, you win.
~ "세 가지씩이니까 공평하지?" 하고 친구가 말했어요. 정말일까요? // "Three results each, so it is fair!" says the friend. Is it?
? 두 사람이 이길 확률을 각각 구하고, 이길 때 얻는 점수를 어떻게 정하면 공정해질지 말하세요. // Find each player's chance of winning, and choose points for a win that make the game fair.
- 주사위 두 개의 모든 경우 36가지를 표로 센다 // List all 36 results of two dice
- 차마다 가짓수를 세어 확률을 구한다 // Count the ways for each difference
- 확률이 낮은 쪽에 점수를 더 준다 // Give more points to the less likely side
> 6 × 6 = 36 :: 두 주사위를 구별해서 센다 // Count the dice as different
> 6 + 10 + 8 = 24 :: 차가 0, 1, 2 인 경우 // Differences 0, 1 and 2
> 친구: {24|36} = {2|3} || friend: {24|36} = {2|3}
> 나: 1 − {2|3} = {1|3} || you: 1 − {2|3} = {1|3} :: 6 + 4 + 2 = 12가지 // 6 + 4 + 2 = 12 ways
> 친구 1점, 나 2점 || friend 1 point, you 2 points :: 이길 확률이 절반이니 점수는 두 배 // Half the chance, so double the points
^ 36판을 하면 친구 24 × 1 = 24점, 나 12 × 2 = 24점쯤 // In 36 games: friend about 24 × 1 = 24, you about 12 × 2 = 24
? 동전 3개를 던져 모두 같은 면이면 내가 이기고, 아니면 친구가 이겨요. 내가 이길 확률은 얼마일까요? // Three coins are tossed. You win if all three match, otherwise your friend wins. What is your chance?
> 2 × 2 × 2 = 8 :: 모든 경우 // All results
> {2|8} = {1|4} :: 앞앞앞, 뒤뒤뒤 두 가지 // Three heads or three tails
? 주사위 두 개의 합이 4의 배수이면 내가 이겨요. 공정하게 하려면 내가 이길 때 몇 점을 받아야 할까요? (친구는 이기면 1점) // You win if the sum of two dice is a multiple of 4. How many points should your win be worth if your friend's is worth 1?
> 합 4: 3, 합 8: 5, 합 12: 1 || sum 4: 3, sum 8: 5, sum 12: 1 :: 모두 9가지 // 9 ways in all
> {9|36} = {1|4} :: 친구는 {3|4} 으로 세 배 자주 이긴다 // Your friend wins with {3|4}, three times as often
> 3점 || 3 points :: 확률이 {1|3} 이므로 점수는 3배 // One third of the chance, so three times the points
! 차가 세 가지씩이므로 확률도 같다 :: 차마다 나오는 가짓수가 다르다. 일어날 가능성이 같은 36가지로 세어야 한다 // Three differences each, so equal chances :: Each difference has a different number of ways. Count the 36 equally likely results
* 공정한지는 종류의 수가 아니라 경우의 수로 따진다. // Judge fairness by the number of ways, not the number of labels.
---
: 친구가 웃으면서 게임을 하나 제안해요. 이럴 때 바로 좋다고 하면 안 돼요. 수학으로 먼저 살펴봐야죠. // A friend smiles and suggests a game. Do not say yes right away. Check it with mathematics first.
$ 0, 1, 2 | 3, 4, 5 :: 주사위 두 개의 차가 영, 일, 이면 친구가 이기고, 삼, 사, 오면 내가 이겨요. 언뜻 세 가지씩이라 공평해 보여요. // If the difference is zero, one or two, the friend wins; three, four or five and you win. Three each looks fair at first.
? 그런데 차가 영인 경우와 차가 오인 경우, 똑같이 자주 나올까요? 어떤 눈이 나와야 하는지 떠올려 보세요. // But do a difference of zero and a difference of five come up equally often? Think of the dice you need.
$ 6 × 6 = 36 :: 차가 오가 되려면 일과 육뿐이에요. 훨씬 드물겠죠? 정확히 알려면 서른여섯 가지를 모두 세어야 해요. // For five you need a one and a six, nothing else. That is much rarer. To be exact, count all thirty-six results.
$ 6 + 10 + 8 = 24 :: 차가 영인 경우 여섯, 일인 경우 열, 이인 경우 여덟. 친구는 스물네 가지나 이겨요. // Zero has six ways, one has ten, two has eight. The friend wins in twenty-four of them.
$ {24|36} = {2|3}, {12|36} = {1|3} :: 친구는 삼분의 이, 나는 삼분의 일. 친구가 두 배나 유리한 게임이었어요! // The friend wins two thirds of the time, you only one third. The game was twice as good for them!
$ 1점 × 2 = 2점 × 1 || 1 pt × 2 = 2 pts × 1 :: 그래도 고칠 수 있어요. 내가 이길 때 이 점을 받으면, 절반만 이겨도 점수가 비슷해져요. // We can fix it, though. If your win is worth two points, winning half as often comes out even.
: 핵심은 일어날 가능성이 똑같은 것끼리 세는 거예요. 차가 몇 가지인지가 아니라, 서른여섯 칸 가운데 몇 칸인지예요. // The key is to count things that are equally likely: not how many differences, but how many of the thirty-six squares.
: 게임을 만드는 사람들은 모두 이런 계산을 해요. 이번에는 여러분이 공정한 게임을 하나 만들어 보세요! // Everyone who designs games does this kind of calculation. Now try inventing a fair game of your own!
`;
})(typeof window !== 'undefined' ? window : globalThis);
