/* 중1 응용 카드 (6~10단원). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.g1u6 = `
# 평행한 두 길 사이의 꺾인 길 // The bent path between parallel roads
@ zigzag :: 두 큰길은 평행하고, 가운데에서 길이 한 번 꺾인다 // The two main roads are parallel and the path bends once
k 5,3
~ 평행한 두 큰길을 잇는 산책로가 가운데에서 한 번 꺾여요. 위쪽 큰길과 이루는 각은 35°, 아래쪽 큰길과 이루는 각은 50°예요. // A footpath joins two parallel roads and bends once in the middle. It makes 35° with the upper road and 50° with the lower road.
? 꺾인 곳의 각은 몇 도일까요? // What is the angle at the bend?
- 꺾인 점을 지나며 큰길과 평행한 선을 긋는다 // Draw a line through the bend parallel to the roads
- 나누어진 두 각을 엇각으로 찾는다 // Find the two parts as alternate angles
- 두 각을 더한다 // Add them
> 보조선을 긋는다 || draw a helping line :: 그림의 점선. 두 큰길과 모두 평행하다 // The dashed line, parallel to both roads
> 위쪽 각 = 35° || upper part = 35° :: 위 큰길과 점선 사이의 엇각 // Alternate angles between the upper road and the dashed line
> 아래쪽 각 = 50° || lower part = 50° :: 아래 큰길과 점선 사이의 엇각 // Alternate angles between the lower road and the dashed line
> 35° + 50° = 85°
^ 큰길과 이루는 각이 모두 0°에 가까우면 꺾인 각도 0°에 가까워져요. 더하는 것이 맞아요. // If both road angles shrink towards 0°, so does the bend. Adding makes sense.
? 위쪽 큰길과 이루는 각이 40°이고 꺾인 곳의 각이 100°라면 아래쪽 큰길과 이루는 각은 몇 도일까요? // If the path makes 40° with the upper road and the bend is 100°, what is the angle with the lower road?
> 40° + x = 100° :: 같은 보조선을 쓴다 // Use the same helping line
> x = 60°
? 길이 두 번 꺾여요. 위 큰길과 30°, 첫 번째 꺾인 각은 75°, 두 번째 꺾인 각은 80°예요. 지그재그로 꺾일 때 아래 큰길과 이루는 각은 몇 도일까요? // The path zigzags with two bends. It makes 30° with the upper road, then bends of 75° and 80°. What angle does it make with the lower road?
> 75° − 30° = 45° :: 첫 꺾인 점의 보조선이 75°를 30°와 45°로 나눈다 // The line at the first bend splits 75° into 30° and 45°
> 80° − 45° = 35° :: 45°는 엇각으로 둘째 꺾인 점에 옮겨 간다 // The 45° passes to the second bend as an alternate angle
> 35° :: 남은 35°가 다시 엇각으로 아래 큰길에 간다 // The remaining 35° passes to the lower road
! 180° − 35° − 50° = 95° :: 삼각형이 아니다. 평행선을 그어 엇각 두 개로 나누어야 한다 // 180° − 35° − 50° = 95° :: There is no triangle here. Draw a parallel line and use two alternate angles
* 평행선 사이에서 꺾이면 꺾인 점에 평행한 선을 긋는다. // If a line bends between parallels, draw another parallel through the bend.
---
: 공원의 두 큰길은 나란한데, 그 사이를 잇는 오솔길이 중간에 꺾여 있어요. 꺾인 곳의 각을 재지 않고 알 수 있을까요? // Two park roads run side by side, and the little path between them bends. Can we find the bend without measuring?
$ 35°, 50° :: 아는 것은 큰길과 이루는 두 각뿐이에요. 삼십오 도와 오십 도. // All we know is the two angles with the roads: thirty-five and fifty degrees.
? 평행선에서 배운 엇각을 쓰고 싶은데, 큰길에서 온 선이 중간에 꺾여서 다른 큰길까지 못 가요. 어떻게 하면 좋을까요? // We want alternate angles, but the line bends before it reaches the other road. What can we do?
: 없으면 만들면 돼요! 꺾인 점을 지나면서 큰길과 나란한 선을 하나 그어요. 이런 선을 보조선이라고 해요. // If something is missing, make it! Draw a line through the bend, parallel to the roads. We call it a helping line.
$ 35° :: 위의 큰길과 보조선은 평행하니까 엇각이 같아요. 꺾인 각의 위쪽 부분은 삼십오 도. // The upper road and the helping line are parallel, so alternate angles are equal. The upper part is thirty-five.
$ 50° :: 아래 큰길과 보조선도 평행하죠. 아래쪽 부분은 오십 도예요. // The lower road is parallel to it as well. The lower part is fifty.
$ 35° + 50° = 85° :: 두 조각을 붙이면 팔십오 도! // Put the two pieces together: eighty-five degrees!
: 백팔십 도에서 빼면 안 돼요. 여기에는 삼각형이 없으니까요. // Do not subtract from one hundred eighty. There is no triangle here.
: 두 번 꺾이면 보조선을 두 번 그으면 돼요. 막힐 때 선 하나를 더 긋는 용기, 도형 문제의 가장 큰 비밀이에요. // Two bends? Draw two helping lines. Daring to add one more line is the biggest secret in geometry.
# 시곗바늘 사이의 각 // The angle between clock hands
@ clock; 4; 20 :: 4시 20분. 짧은바늘은 4를 조금 지나 있다 // 4:20. The short hand is a little past the 4
k 2
~ 4시 20분이에요. 긴바늘은 숫자 4를 정확히 가리켜요. 그럼 두 바늘은 겹쳐 있을까요? // It is 4:20. The long hand points exactly at the 4. So do the two hands overlap?
? 4시 20분에 두 바늘이 이루는 작은 각은 몇 도일까요? // What is the smaller angle between the hands at 4:20?
- 두 바늘이 1분에 몇 도씩 도는지 구한다 // Find how far each hand turns in a minute
- 12시 방향에서 잰 각을 각각 구한다 // Find each hand's angle from the 12
- 차를 구한다 // Subtract
> 360° ÷ 60 = 6° :: 긴바늘이 1분에 도는 각 // The long hand each minute
> 30° ÷ 60 = 0.5° :: 짧은바늘은 1시간에 30° // The short hand turns 30° an hour
> 긴바늘: 20 × 6° = 120° || long hand: 20 × 6° = 120°
> 짧은바늘: 4 × 30° + 20 × 0.5° = 130° || short hand: 4 × 30° + 20 × 0.5° = 130° :: 20분 동안에도 조금 움직인다 // It creeps on during the 20 minutes
> 130° − 120° = 10°
^ 짧은바늘은 숫자 4(120°)를 10° 지나 있어요. // The short hand is 10° past the 4, which is at 120°.
? 7시 30분에 두 바늘이 이루는 작은 각은 몇 도일까요? // What is the smaller angle at 7:30?
> 긴바늘 180°, 짧은바늘 7 × 30° + 15° = 225° || long 180°, short 7 × 30° + 15° = 225° :: 30분 동안 짧은바늘은 15° 더 간다 // In 30 minutes the short hand moves 15° more
> 225° − 180° = 45° :: 예각이다 // It is acute
? 2시와 3시 사이에 두 바늘이 처음으로 직각을 이루는 때는 2시 몇 분일까요? // Between 2 and 3 o'clock, how many minutes after 2 do the hands first make a right angle?
> 6x − (60 + 0.5x) = 90 :: 긴바늘이 짧은바늘을 지나 90° 앞선다 // The long hand passes the short one and gets 90° ahead
> 5.5x = 150, x = {300|11} :: 약 27분 16초 // About 27 min 16 s
! 긴바늘이 4를 가리키니 0°이다 :: 짧은바늘은 20분 동안 10°를 더 갔다 // The long hand is on the 4, so 0° :: The short hand moved on 10° in those 20 minutes
* 긴바늘은 1분에 6°, 짧은바늘은 1분에 0.5°. // The long hand turns 6° a minute, the short hand 0.5°.
---
: 네 시 이십 분, 시계를 보세요. 긴바늘이 숫자 사를 딱 가리켜요. 두 바늘이 겹쳤을까요? // Look at a clock at twenty past four. The long hand points right at the four. Are the hands on top of each other?
? 네 시 정각에 짧은바늘은 사에 있었어요. 이십 분 동안 가만히 있었을까요? // At exactly four the short hand was on the four. Did it stand still for twenty minutes?
: 아니에요. 다섯 시가 되면 오에 가 있어야 하니까 아주 천천히 계속 움직이고 있어요. // No. By five it must reach the five, so it is always creeping along.
$ 30° ÷ 60 = 0.5° :: 한 시간에 숫자 한 칸, 삼십 도를 가요. 일 분이면 영 점 오 도죠. // It covers one number, thirty degrees, in an hour. That is half a degree a minute.
$ 360° ÷ 60 = 6° :: 긴바늘은 한 시간에 한 바퀴를 다 돌아요. 일 분에 육 도, 열두 배나 빠르네요. // The long hand goes all the way round in an hour: six degrees a minute, twelve times as fast.
$ 20 × 6° = 120° :: 십이 방향에서 재면 긴바늘은 백이십 도에 있어요. // Measured from the twelve, the long hand is at one hundred twenty.
$ 120° + 10° = 130° :: 짧은바늘은 네 시의 백이십 도에서 이십 분 동안 십 도를 더 갔으니 백삼십 도. // The short hand was at one hundred twenty and moved ten more: one hundred thirty.
$ 130° − 120° = 10° :: 차이는 십 도. 거의 겹쳤지만 아주 겹치지는 않았네요. // The difference is ten degrees. Almost together, but not quite.
: 답이 백팔십 도보다 크게 나오면 삼백육십 도에서 빼세요. 작은 쪽의 각을 묻는 거니까요. // If you get more than one hundred eighty, subtract from three hundred sixty, because we want the smaller angle.
# 교실에서 만나지 않는 모서리 // Edges that never meet
@ room :: 직육면체 교실. 빨간 모서리와 초록 모서리는 꼬인 위치 // A box-shaped classroom. The red and green edges are skew
k 4
~ 교실은 직육면체 모양이에요. 앞쪽 천장의 빨간 모서리를 따라 전선을 달았어요. // A classroom is a box. A wire runs along the red edge at the front of the ceiling.
~ 다른 모서리에도 전선을 달려고 하는데, 빨간 전선과 만나지도 않고 나란하지도 않은 모서리를 찾아야 해요. // A second wire must go along an edge that neither meets the red one nor runs parallel to it.
? 빨간 모서리와 꼬인 위치에 있는 모서리는 모두 몇 개일까요? // How many edges are skew to the red edge?
- 직육면체의 모서리는 모두 12개이다 // A box has 12 edges
- 만나는 모서리와 평행한 모서리를 센다 // Count the ones that meet it and the parallel ones
- 나머지가 꼬인 위치이다 // The rest are skew
> 만나는 모서리: 4개 || meeting: 4 :: 양 끝에서 2개씩 // Two at each end
> 평행한 모서리: 3개 || parallel: 3 :: 같은 방향의 모서리는 자신을 빼고 3개 // Three others in the same direction
> 12 − 1 − 4 − 3 = 4 :: 자기 자신도 뺀다 // Leave out the edge itself
> 4개 || 4 edges
^ 뒤쪽 벽의 세로 모서리 2개와 바닥의 앞뒤 방향 모서리 2개예요. // They are the 2 uprights at the back and the 2 floor edges running front to back.
? 삼각기둥에서 밑면의 한 모서리와 꼬인 위치에 있는 모서리는 몇 개일까요? // In a triangular prism, how many edges are skew to one edge of the base?
> 모서리 9개 || 9 edges :: 밑면 3, 윗면 3, 옆 3 // 3 below, 3 above, 3 upright
> 9 − 1 − 4 − 1 = 3 :: 만나는 것 4개, 평행한 것 1개 // 4 meet it and 1 is parallel
? 정육면체에서 꼬인 위치에 있는 모서리 두 개를 짝 지으면 모두 몇 쌍일까요? // How many pairs of skew edges does a cube have?
> 12 × 4 = 48 :: 모서리마다 4개씩 // 4 for every edge
> 48 ÷ 2 = 24 :: 한 쌍을 양쪽에서 두 번 세었다. 24쌍 // Each pair was counted from both sides: 24 pairs
! 만나지 않으면 평행하다 :: 평면에서만 그렇다. 공간에는 만나지도 평행하지도 않은 꼬인 위치가 있다 // Lines that do not meet are parallel :: That is true only in a plane. In space they may be skew
* 공간의 두 직선: 만난다, 평행하다, 아니면 꼬인 위치. // Two lines in space meet, are parallel, or are skew.
---
: 고가도로와 그 아래의 길을 떠올려 보세요. 두 길은 방향이 다른데도 절대 부딪치지 않아요. 종이 위에서는 있을 수 없는 일이죠! // Picture a highway bridge and the road below it. They point in different directions, yet never cross. On paper that is impossible!
: 이런 관계를 꼬인 위치라고 해요. 여러분이 앉아 있는 방에도 아주 많답니다. // We call this skew. The room you are sitting in is full of it.
$ 12 :: 상자 모양 방에는 모서리가 열두 개 있어요. 빨간 모서리 하나를 골랐어요. // A box-shaped room has twelve edges. We pick the red one.
? 빨간 모서리의 양 끝에서는 모서리가 몇 개씩 더 만날까요? // How many other edges meet it at each end?
$ 2 + 2 = 4 :: 한 꼭짓점에 모서리가 세 개씩 모이니까 자신을 빼면 두 개씩, 모두 네 개예요. // Three edges meet at every corner, so two others at each end: four.
$ 3 :: 같은 방향으로 뻗은 나란한 모서리는 세 개. // Three others run in the same direction.
$ 12 − 1 − 4 − 3 = 4 :: 전체에서 자신과 만나는 것, 나란한 것을 빼면 네 개가 남아요. 바로 꼬인 위치예요. // Take away itself, the four that meet it and the three parallel ones. Four are left, and they are skew.
: 하나씩 찾으면 빠뜨리기 쉬워요. 세기 쉬운 것을 빼는 방법이 훨씬 안전해요. // Hunting one by one, you may miss some. Subtracting the easy ones is safer.
: 지금 고개를 들어 천장의 모서리 하나를 골라 보세요. 꼬인 위치의 모서리 네 개, 찾았나요? // Now look up and choose an edge of the ceiling. Can you find its four skew edges?
`;

  W.g1u7 = `
# 강을 건너지 않고 강폭 재기 // The width of a river without crossing it
@ river; 18 :: 두 삼각형은 합동이다. 잴 수 없는 길이가 땅 위로 옮겨 온다 // The two triangles are congruent, so the width is copied onto dry land
k 5,4
~ 강 건너편 물가에 나무 P가 있어요. 나는 바로 맞은편 A에 서 있어요. 강을 건널 수는 없어요. // A tree P stands on the far bank and you stand straight across from it at A. You cannot cross.
~ 강을 따라 A에서 20걸음 걸어 B에 막대를 꽂고, 20걸음을 더 걸어 C에 섰어요. 이제 강을 등지고 똑바로 걷다가, 막대 B와 나무 P가 한 줄로 보이는 곳 D에서 멈췄더니 C에서 18 m였어요. // Walk 20 steps along the bank to B and plant a stick, then 20 more to C. Now walk straight away from the river until the stick B and the tree P line up. You stop at D, 18 m from C.
? 강의 폭 AP는 몇 m일까요? 까닭도 설명하세요. // What is the width AP of the river? Explain why.
- 두 삼각형 ABP와 CBD를 비교한다 // Compare triangles ABP and CBD
- 같은 변과 같은 각을 찾는다 // Find the equal sides and angles
- 합동이면 대응하는 변의 길이가 같다 // If congruent, matching sides are equal
> AB = CB :: 똑같이 20걸음 // 20 steps each
> ∠A = ∠C = 90° :: 두 번 모두 강과 직각 // Both are at right angles to the bank
> ∠ABP = ∠CBD :: 맞꼭지각 // Vertically opposite angles
> △ABP ≡ △CBD (ASA) :: 한 변과 양 끝 각이 같다 // One side and the angles at its ends
> AP = CD = 18 (m) :: 대응하는 변 // Matching sides
^ 걸음의 길이는 몰라도 돼요. 두 번이 같기만 하면 돼요. // The length of a step does not matter, as long as both walks are equal.
? 세 조각으로 깨진 삼각형 유리를 똑같이 새로 맞추려고 해요. 한 조각에는 온전한 변 하나와 그 양 끝 각이 남아 있어요. 이 조각만 가져가도 될까요? // A triangular pane broke into three pieces. One piece still has a complete side with both of its angles. Is it enough to take only that piece to the shop?
> 된다: ASA || yes: ASA :: 한 변과 양 끝 각이 정해지면 삼각형은 하나뿐이다 // One side and the angles at its ends fix the triangle
? 연못 양 끝 A, B 사이를 재려고 해요. 땅 위의 한 점 O에서 AO를 그대로 연장해 OC = OA, BO를 연장해 OD = OB가 되게 했더니 CD = 45 m였어요. AB는 몇 m이고, 어떤 합동 조건일까요? // To measure across a pond from A to B, pick a point O on land. Extend AO so that OC = OA, and BO so that OD = OB. Then CD = 45 m. How long is AB, and which condition do you use?
> OA = OC, OB = OD, ∠AOB = ∠COD :: 두 변과 그 끼인각 // Two sides and the angle between them
> SAS, AB = CD = 45 (m)
! 세 각이 같으므로 합동이다 :: 각만 같으면 크기가 다를 수 있다. 변이 적어도 하나는 같아야 한다 // All three angles match, so they are congruent :: Equal angles allow different sizes. At least one side must match
* 잴 수 없는 길이는 합동인 삼각형으로 옮겨서 잰다. // Copy a length you cannot reach with a congruent triangle.
---
: 강 건너편에 나무가 한 그루 서 있어요. 다리도 배도 없는데 강의 폭을 알아낼 수 있을까요? 옛날 탐험가들은 막대 하나로 해냈어요. // A tree stands across the river. No bridge, no boat. Can you find the width? Explorers of long ago did it with a stick.
: 비결은 강을 땅 위로 옮겨 오는 거예요. 똑같은 삼각형을 이쪽 땅에 하나 더 만드는 거죠. // The trick is to copy the river onto dry land by making an identical triangle on this side.
$ AB = CB :: 나무의 맞은편에서 강을 따라 스무 걸음, 막대를 꽂고 또 스무 걸음. 두 길이가 같아요. // From opposite the tree walk twenty steps, plant the stick, and walk twenty more. The two lengths are equal.
$ ∠A = ∠C = 90° :: 이제 강과 직각으로 걸어 들어가요. 처음 나무를 바라본 방향도 강과 직각이었죠. // Now walk away at a right angle to the river. You first faced the tree at a right angle too.
? 막대와 나무가 한 줄로 보이는 순간, 막대에 생기는 두 각은 어떤 관계일까요? // When the stick and the tree line up, how are the two angles at the stick related?
$ ∠ABP = ∠CBD :: 두 직선이 만나 생긴 맞꼭지각이니까 똑같아요! // Two lines cross there, so they are vertically opposite: equal!
$ ASA :: 한 변과 그 양 끝의 각이 모두 같으니 두 삼각형은 합동이에요. // One side and the angles at both ends match, so the triangles are congruent.
$ AP = CD = 18 :: 그러니 내가 걸어 들어간 십팔 미터가 바로 강의 폭이에요. 물에 발도 안 담갔는데 말이죠! // So the eighteen metres you walked is the width of the river. And your feet are still dry!
: 갈 수 없는 곳의 길이는 갈 수 있는 곳에 똑같이 만들어 잰다. 합동은 이렇게 쓰라고 있는 거예요. // If you cannot reach a length, build an equal one where you can. That is what congruence is for.
# 막대 네 개로 만들 수 있는 삼각형 // Triangles from four rods
@ rods :: 길이가 3, 5, 7, 9인 막대 // Rods of length 3, 5, 7 and 9
k 2,3
~ 길이가 3 cm, 5 cm, 7 cm, 9 cm인 막대가 하나씩 있어요. 이 가운데 세 개를 골라 삼각형을 만들어요. // There is one rod each of length 3 cm, 5 cm, 7 cm and 9 cm. Choose three to make a triangle.
? 만들 수 있는 삼각형은 모두 몇 가지일까요? // How many different triangles can be made?
- 세 개를 고르는 방법을 빠짐없이 적는다 // List every choice of three
- 가장 긴 변이 나머지 둘의 합보다 짧은지 본다 // Check that the longest is shorter than the other two together
> (3, 5, 7), (3, 5, 9), (3, 7, 9), (5, 7, 9) :: 하나씩 빼면 네 가지 // Leave out one at a time: four choices
> 7 < 3 + 5 = 8 :: 된다 // Works
> 9 > 3 + 5 = 8 :: 안 된다. 두 막대가 서로 닿지 못한다 // Fails: the short rods cannot reach each other
> 9 < 3 + 7 = 10, 9 < 5 + 7 = 12 :: 둘 다 된다 // Both work
> 3가지 || 3 triangles
^ 안 되는 것은 (3, 5, 9) 하나뿐이에요. // Only (3, 5, 9) fails.
? 두 변의 길이가 5 cm, 8 cm인 삼각형의 나머지 한 변이 될 수 있는 자연수는 몇 개일까요? // Two sides are 5 cm and 8 cm. How many whole numbers can the third side be?
> 8 − 5 < x < 8 + 5 :: 차보다 크고 합보다 작다 // More than the difference, less than the sum
> 4, 5, … , 12 → 9 :: 9개 // 9 numbers
? 성냥개비 12개를 모두 써서 만들 수 있는 삼각형은 몇 가지일까요? // How many different triangles use exactly 12 matchsticks?
> 가장 긴 변 < 6 || longest side < 6 :: 나머지 둘의 합보다 짧아야 하므로 12의 절반보다 작다 // It must be less than half of 12
> (5, 5, 2), (5, 4, 3), (4, 4, 4) → 3 :: 가장 긴 변이 5일 때와 4일 때 // Longest side 5 or 4
! 3 + 9 > 5 이니 (3, 5, 9)도 된다 :: 가장 긴 변을 나머지 둘의 합과 비교해야 한다. 9 > 3 + 5 // 3 + 9 > 5, so (3, 5, 9) works :: Compare the longest side with the sum of the others: 9 > 3 + 5
* 가장 긴 변은 나머지 두 변의 합보다 짧아야 한다. // The longest side must be shorter than the other two together.
---
: 막대 세 개만 있으면 언제나 삼각형을 만들 수 있을까요? 빨대를 잘라 직접 해 보면 깜짝 놀랄 거예요. // Do any three rods make a triangle? Cut some straws and try it. You may be surprised.
$ 3, 5, 9 :: 삼, 오, 구를 골라 볼게요. 가장 긴 구를 바닥에 놓고 양 끝에 삼과 오를 세워요. // Take three, five and nine. Lay the nine down and stand the others at its two ends.
? 두 막대를 가운데로 눕히면 서로 닿을까요? // If you lean them towards the middle, will they touch?
$ 3 + 5 = 8 < 9 :: 삼과 오를 완전히 눕혀도 팔밖에 안 돼요. 일이 모자라서 영원히 만날 수 없어요. // Even lying flat they cover only eight. They are one short and can never meet.
$ 3 + 5 = 8 > 7 :: 하지만 바닥이 칠이라면? 팔이 칠보다 기니까 가운데가 위로 솟으면서 삼각형이 돼요. // What if the base is seven? Eight is longer than seven, so they rise in the middle and form a triangle.
: 그래서 규칙은 하나예요. 가장 긴 변이 나머지 두 변의 합보다 짧아야 한다. 가장 긴 변만 확인하면 돼요. // So there is one rule: the longest side must be shorter than the other two together. Check only the longest.
$ (3, 5, 7), (3, 7, 9), (5, 7, 9) :: 네 가지 고르는 방법 가운데 이 세 가지만 삼각형이 됩니다. // Of the four possible choices, these three work.
: 지름길을 가는 게 돌아가는 것보다 늘 짧다는 말과 똑같아요. 한 변은 지름길, 두 변은 돌아가는 길이니까요. // It is the same as saying a shortcut is always shorter. One side is the shortcut, two sides are the detour.
# 컴퍼스 하나로 그리는 육각형 꽃 // A six-petal flower with one compass
@ reg; 6; ; ; o :: 중심에서 꼭짓점으로 이으면 정삼각형 6개 // Join the centre to the corners: 6 equilateral triangles
k 1,5
~ 반지름이 6 cm인 원을 그렸어요. 컴퍼스의 폭을 그대로 둔 채 원 위의 한 점에서 시작해 원을 따라 계속 점을 찍어 가요. // Draw a circle of radius 6 cm. Keep the compass at the same width and step it around the circle, marking points as you go.
~ 신기하게도 여섯 번 만에 정확히 처음 점으로 돌아와요! // Amazingly, after exactly six steps you are back at the start!
? 왜 꼭 여섯 번일까요? 그리고 여섯 점을 이은 육각형의 둘레는 몇 cm일까요? // Why exactly six? And what is the perimeter of the hexagon through the points?
- 중심과 이웃한 두 점이 만드는 삼각형을 본다 // Look at the triangle made by the centre and two neighbouring points
- 세 변의 길이를 비교한다 // Compare its three sides
- 중심에 모인 각을 센다 // Count the angles around the centre
> 반지름 = 반지름 = 컴퍼스의 폭 || radius = radius = compass width :: 세 변이 모두 6 cm // All three sides are 6 cm
> 정삼각형, 한 각은 60° || equilateral, each angle 60° :: 세 변이 같으면 세 각도 같다 // Equal sides give equal angles
> 360° ÷ 60° = 6 :: 중심을 여섯 개의 정삼각형이 꼭 채운다 // Six triangles fill the turn exactly
> 6 × 6 = 36 (cm) :: 육각형의 둘레 // The perimeter of the hexagon
^ 육각형의 둘레는 지름의 3배예요. 원의 둘레는 그보다 조금 긴 3.14배죠. // The hexagon's perimeter is 3 times the diameter, and the circle's is a little more: 3.14 times.
? 여섯 점을 하나씩 건너뛰며 이으면 어떤 삼각형이 될까요? // What triangle do you get by joining every second point?
> 정삼각형 || equilateral :: 세 변이 모두 이웃한 정삼각형 두 개의 같은 대각선이다. 합동(SAS)이므로 길이가 같다 // Each side crosses two neighbouring triangles in the same way, so by SAS all are equal
? 작은 정삼각형 하나의 넓이가 10 cm^2 라면, 한 점씩 건너뛰어 이은 큰 정삼각형의 넓이는 얼마일까요? // If one small triangle has area 10 cm^2, what is the area of the big triangle through every second point?
> 10 × 6 = 60 :: 육각형의 넓이 // The hexagon
> 60 ÷ 2 = 30 (cm^2) :: 바깥으로 나온 세 조각을 접으면 큰 삼각형을 꼭 덮는다 // Fold in the three outer pieces and they cover the big triangle exactly
! 60°를 재려면 각도기가 있어야 한다 :: 컴퍼스로 정삼각형을 그리면 60°가 정확히 나온다 // You need a protractor to make 60° :: Draw an equilateral triangle with a compass and you get exactly 60°
* 반지름으로 원을 나누면 정삼각형 6개: 60°가 여섯 번. // Step the radius around a circle: 6 equilateral triangles, 60° six times.
---
: 컴퍼스로 예쁜 꽃무늬를 그려 본 적 있나요? 폭을 바꾸지 않고 빙 돌리기만 해도 꽃잎이 딱 여섯 장 나와요. 다섯 장도 일곱 장도 아니고요. // Have you ever drawn a flower with a compass? Keep the width, go round, and you get exactly six petals. Not five, not seven.
? 우연일까요, 아니면 까닭이 있을까요? // Is it luck, or is there a reason?
$ OA = OB = AB :: 원의 중심과 이웃한 두 점을 이어 보세요. 두 변은 반지름이고, 나머지 한 변도 컴퍼스의 폭, 바로 반지름이에요. // Join the centre to two neighbouring points. Two sides are radii, and the third is the compass width, also the radius.
$ 60° :: 세 변이 같으니 정삼각형, 한 각은 육십 도입니다. // Three equal sides: an equilateral triangle, with sixty degrees in each corner.
$ 360° ÷ 60° = 6 :: 중심을 한 바퀴 돌면 삼백육십 도. 육십 도짜리 조각이 딱 여섯 개 들어가죠. 그래서 여섯 번이에요! // A full turn is three hundred sixty degrees, and exactly six pieces of sixty fit. That is why it is six!
$ 6 × 6 = 36 :: 육각형의 한 변은 반지름과 같은 육 센티미터, 둘레는 삼십육 센티미터예요. // Each side equals the radius, six centimetres, so the perimeter is thirty-six.
: 옛사람들은 자에 각도 표시가 없어도 이렇게 육십 도를 정확히 만들어 썼어요. // People long ago made a perfect sixty degrees this way, with no protractor at all.
: 벌집도, 눈송이도 육각형이죠. 컴퍼스를 꺼내서 직접 꽃을 그려 보세요. 까닭을 알고 그리면 더 예뻐 보일 거예요. // Honeycombs and snowflakes have six sides too. Take out a compass and draw the flower. Knowing why makes it even prettier.
`;

  W.g1u8 = `
# 모두 한 번씩 경기하면 몇 경기? // Everyone plays everyone once
@ reg; 6; ; ; all :: 점은 팀, 선은 경기. 모든 점을 잇는다 // Dots are teams, lines are games. Join every pair
k 1
~ 6개 팀이 농구 대회에 나왔어요. 모든 팀이 서로 한 번씩 경기해요. // Six teams enter a basketball tournament, and every pair plays once.
? 경기는 모두 몇 번 열릴까요? // How many games are played?
- 팀을 육각형의 꼭짓점, 경기를 두 점을 잇는 선으로 생각한다 // Make teams the corners of a hexagon and games the lines
- 변의 수와 대각선의 수를 더한다 // Add the sides and the diagonals
> 대각선: 6 × (6 − 3) ÷ 2 = 9 || diagonals: 6 × (6 − 3) ÷ 2 = 9 :: 한 꼭짓점에서 자신과 이웃 둘을 뺀 3개씩 // From each corner 3, leaving out itself and two neighbours
> 변: 6 || sides: 6 :: 이웃한 팀끼리의 경기 // Games between neighbours
> 9 + 6 = 15 :: 15경기 // 15 games
^ 한 팀이 5번씩: 6 × 5 ÷ 2 = 15 // Each team plays 5: 6 × 5 ÷ 2 = 15
? 모임에 온 8명이 모두 서로 한 번씩 악수하면 악수는 몇 번일까요? // Eight people all shake hands once with each other. How many handshakes?
> 8 × 7 ÷ 2 = 28 :: 한 사람이 7번, 한 악수를 두 번 세었으므로 2로 나눈다 // 7 each, and every handshake is counted twice
? 모두 한 번씩 경기했더니 45경기였어요. 몇 팀이 나왔을까요? // There were 45 games in all. How many teams took part?
> n(n − 1) ÷ 2 = 45, n(n − 1) = 90 :: 이웃한 두 수의 곱이 90 // Two neighbouring numbers with product 90
> 10 × 9 = 90 → n = 10 :: 10팀 // 10 teams
! 6 × 5 = 30경기 :: A 대 B와 B 대 A는 같은 경기이다. 2로 나눈다 // 6 × 5 = 30 games :: A against B is the same game as B against A. Divide by 2
* 사람은 점, 만남은 선: 두 번 센 것을 2로 나눈다. // People are dots, meetings are lines. Halve what you counted twice.
---
: 농구 대회에 여섯 팀이 나왔어요. 모두 한 번씩 겨루려면 체육관을 몇 번 빌려야 할까요? // Six teams are in a tournament and everyone plays everyone. How many times must we book the gym?
: 재미있게도 이건 도형 문제예요. 팀을 점으로, 경기를 선으로 그려 봐요. // Funnily enough, this is a geometry problem. Draw teams as dots and games as lines.
? 여섯 점을 육각형으로 놓으면, 경기는 육각형의 무엇무엇일까요? // Put six dots in a hexagon. Which lines of the hexagon are the games?
$ 변 6 + 대각선 || 6 sides + diagonals :: 변과 대각선을 모두 합친 것이에요. 변은 여섯 개죠. // The sides and the diagonals together. There are six sides.
$ 6 × 3 ÷ 2 = 9 :: 대각선은 한 꼭짓점에서 세 개씩. 여섯 곳이니 열여덟인데, 한 선을 양쪽 끝에서 두 번 세었으니 반으로 나눠 아홉 개. // Three diagonals leave each corner. That makes eighteen, but each was counted from both ends, so halve it: nine.
$ 6 + 9 = 15 :: 모두 열다섯 경기네요. // Fifteen games in all.
$ 6 × 5 ÷ 2 = 15 :: 다르게 세어 볼까요? 한 팀이 다섯 번씩 경기하고, 한 경기에는 두 팀이 나오니까 역시 열다섯. // Another way: each team plays five, and each game has two teams. Fifteen again.
: 둘로 나누는 걸 잊으면 서른 경기가 돼요. 에이 대 비, 비 대 에이를 다른 경기로 센 거죠. // Forget to halve and you get thirty, counting A against B and B against A as different games.
: 악수도, 전화 통화도, 건배도 모두 같은 문제예요. 점과 선으로 그리면 똑같은 그림이 되거든요. // Handshakes, phone calls and toasts are all the same problem. Drawn as dots and lines they look alike.
# 바닥을 빈틈없이 덮는 타일 // Tiles that leave no gaps
@ tiles :: 한 점에 모인 각이 꼭 360°가 되어야 한다 // The angles around a point must add to exactly 360°
k 2,3
~ 욕실 바닥에 한 가지 정다각형 타일만 써서 빈틈도 겹침도 없이 깔려고 해요. 가게에는 정삼각형, 정사각형, 정오각형, 정육각형 타일이 있어요. // A bathroom floor will be covered with one kind of regular tile, with no gaps and no overlaps. The shop has equilateral triangles, squares, regular pentagons and regular hexagons.
? 쓸 수 없는 타일은 어느 것이고, 그 까닭은 무엇일까요? // Which tile cannot be used, and why?
- 정다각형의 한 내각을 구한다 // Find one interior angle of each tile
- 한 점에 모아 360°를 만들 수 있는지 본다 // See whether copies fit around a point to make 360°
> 한 내각 = {180° × (n − 2)|n} || one angle = {180° × (n − 2)|n}
> 60°, 90°, 108°, 120° :: n = 3, 4, 5, 6
> 360 ÷ 60 = 6, 360 ÷ 90 = 4, 360 ÷ 120 = 3 :: 나누어떨어진다 // These divide exactly
> 360 ÷ 108 = 3 … 36 || 360 ÷ 108 = 3 rem 36 :: 3장을 놓으면 36°의 틈이 남는다 // Three leave a gap of 36°
> 정오각형 || the pentagon :: 쓸 수 없다 // It cannot be used
^ 정오각형 4장은 432°로 겹쳐요. // Four pentagons make 432° and overlap.
? 정팔각형 타일만으로는 깔 수 없지만, 다른 정다각형을 하나 섞으면 돼요. 한 점에 정팔각형 2장과 무엇 1장이 모일까요? // Regular octagons alone do not work, but one more shape helps. Two octagons and one of which shape meet at a point?
> 135° × 2 = 270° :: 정팔각형의 한 내각은 135° // An octagon has 135° angles
> 360° − 270° = 90° :: 정사각형 // A square
? 정삼각형 a장과 정육각형 b장을 한 점에 모아 빈틈없이 채우는 방법을 모두 구하세요. (둘 다 써야 해요.) // Find every way to fill the turn at a point with a triangles and b hexagons, using both.
> 60a + 120b = 360 → a + 2b = 6 :: 60으로 나눈다 // Divide by 60
> (a, b) = (4, 1), (2, 2) :: 두 가지 // Two ways
! 정오각형도 변이 같으니 깔 수 있다 :: 변이 아니라 한 점에 모인 각의 합이 360°인지 보아야 한다 // Pentagons have equal sides, so they work :: What matters is whether the angles at a point make 360°
* 한 점에 모인 각이 360°면 빈틈이 없다. // No gaps when the angles at a point add to 360°.
---
: 화장실 바닥을 한번 보세요. 네모나 육각형 타일은 많은데, 오각형 타일은 왜 없을까요? // Look at a bathroom floor. Squares and hexagons are common, but why never pentagons?
: 비밀은 타일의 꼭짓점이 모이는 한 점에 있어요. 그 점을 한 바퀴 돌면 삼백육십 도죠. // The secret is the point where corners meet. Once around it is three hundred sixty degrees.
? 정사각형 타일은 한 점에 몇 장이 모이나요? // How many square tiles meet at one point?
$ 90° × 4 = 360° :: 네 장이에요. 구십 도가 네 번, 딱 한 바퀴. // Four. Ninety degrees four times is exactly one turn.
$ 60° × 6 = 360°, 120° × 3 = 360° :: 정삼각형은 여섯 장, 정육각형은 세 장이 모이면 꼭 맞아요. 벌집이 바로 이 모양이죠. // Six triangles or three hexagons fit perfectly. That is a honeycomb.
$ 108° × 3 = 324° :: 정오각형의 한 각은 백팔 도예요. 세 장을 모으면 삼백이십사 도, 삼십육 도의 틈이 남아요. // A pentagon's angle is one hundred eight. Three make three hundred twenty-four, leaving a gap of thirty-six.
$ 108° × 4 = 432° :: 한 장 더 넣으면 넘쳐서 겹쳐 버려요. 그래서 오각형은 안 돼요. // One more and they overlap. So pentagons do not work.
: 그럼 정칠각형, 정팔각형은요? 각이 백이십 도보다 크면 세 장만 모아도 넘치니까 모두 안 돼요. 가능한 건 셋뿐이에요. // What about seven or eight sides? Any angle over one hundred twenty overflows with three tiles. So only three shapes work.
: 두 가지를 섞으면 더 멋진 무늬가 나와요. 팔각형 두 장과 작은 정사각형 한 장, 길에서 본 적 있죠? // Mix two shapes and you get fancier patterns. Two octagons and a small square: have you seen that on a pavement?
# 와이퍼가 닦는 넓이 // The area a wiper cleans
@ wiper :: 큰 부채꼴에서 작은 부채꼴을 뺀다 // A big sector minus a small one
k 4,5
~ 자동차 와이퍼의 길이는 50 cm이고, 그중 바깥쪽 40 cm에만 고무가 붙어 있어요. 와이퍼는 120°를 돌아요. // A car wiper is 50 cm long, but only the outer 40 cm has rubber. It turns through 120°.
? 와이퍼가 닦는 부분의 넓이를 구하세요. // Find the area that is wiped clean.
- 큰 부채꼴의 반지름과 작은 부채꼴의 반지름을 정한다 // Find the radius of the big and the small sector
- 두 부채꼴의 넓이를 구해 뺀다 // Subtract the two sector areas
> 50 − 40 = 10 :: 고무가 없는 안쪽의 길이 // The inner part has no rubber
> π × 50^2 × {120|360} − π × 10^2 × {120|360} :: 큰 부채꼴 − 작은 부채꼴 // Big sector − small sector
> = {1|3} π (2500 − 100) :: {120|360} = {1|3} 로 묶는다 // Take out {120|360} = {1|3}
> = 800π (cm^2) :: 약 2513 cm^2 // About 2513 cm^2
^ 원 전체라면 2400π, 그 {1|3} 은 800π // A full turn would be 2400π, and {1|3} of it is 800π
? 지름 40 cm 피자를 8조각으로, 지름 30 cm 피자를 6조각으로 똑같이 잘랐어요. 한 조각은 어느 쪽이 더 클까요? // A 40 cm pizza is cut into 8 equal slices and a 30 cm pizza into 6. Which slice is bigger?
> π × 20^2 ÷ 8 = 50π :: 반지름은 20 cm // Radius 20 cm
> π × 15^2 ÷ 6 = 37.5π :: 큰 피자의 조각이 더 크다 // The slice of the bigger pizza is larger
? 넓은 풀밭에 있는 한 변이 6 m인 정사각형 창고의 바깥 모퉁이에 염소를 4 m 줄로 묶었어요. 염소가 풀을 뜯을 수 있는 땅의 넓이는 얼마일까요? // A goat is tied with a 4 m rope to an outside corner of a 6 m square barn in a wide field. How much ground can it graze?
> 360° − 90° = 270° :: 창고가 직각만큼 막고 있다 // The barn blocks a right angle
> π × 4^2 × {270|360} = 12π (m^2) :: 줄이 벽보다 짧아 다음 모퉁이를 돌지 않는다 // The rope is shorter than the wall, so it never bends round the next corner
! 반지름을 40으로 놓는다 :: 40은 고무의 길이이다. 큰 반지름 50, 작은 반지름 10인 두 부채꼴의 차이다 // Use radius 40 :: 40 is only the rubber. Subtract sectors of radius 50 and 10
* 가운데가 빈 부채꼴은 큰 것에서 작은 것을 뺀다. // For a sector with a hole, subtract the small from the big.
---
: 비 오는 날 자동차 앞 유리에 와이퍼가 지나간 자리를 본 적 있죠? 부채처럼 생겼는데 안쪽은 비어 있어요. 넓이가 얼마나 될까요? // On a rainy day you have seen the wiped shape on a windshield. It looks like a fan with the inside missing. How big is it?
$ 50, 40 :: 와이퍼는 오십 센티미터인데 고무는 바깥쪽 사십 센티미터에만 있어요. // The wiper is fifty centimetres long, with rubber only on the outer forty.
? 그럼 안쪽의 닦이지 않는 작은 부채꼴은 반지름이 얼마일까요? // What is the radius of the small sector that stays dirty?
$ 50 − 40 = 10 :: 십 센티미터예요. 그러니 큰 부채꼴에서 작은 부채꼴을 도려낸 모양이죠. // Ten centimetres. So we cut a small sector out of a big one.
$ {120|360} = {1|3} :: 백이십 도는 한 바퀴의 삼분의 일. 원의 넓이도 삼분의 일만 구하면 돼요. // One hundred twenty degrees is a third of a turn, so we need a third of the circle's area.
$ {1|3} π × 2500 − {1|3} π × 100 :: 큰 것은 오십의 제곱, 작은 것은 십의 제곱. 둘 다 삼분의 일씩이에요. // The big one uses fifty squared, the small one ten squared, both times one third.
$ 800π :: 빼면 이천사백 파이의 삼분의 일, 팔백 파이. 신문지 한 장보다 조금 큰 넓이예요. // A third of twenty-four hundred pi is eight hundred pi, roughly the size of a sheet of newspaper.
: 반지름을 사십으로 놓고 싶은 유혹을 조심하세요. 사십의 제곱은 천육백, 오십의 제곱 빼기 십의 제곱은 이천사백. 아주 달라요. // Beware of using forty as the radius. Forty squared is sixteen hundred, but fifty squared minus ten squared is twenty-four hundred.
: 도넛도, 달리기 트랙도, 큰 것에서 작은 것을 뺀다! // Doughnuts, running tracks: always the big one minus the small one!
`;

  W.g1u9 = `
# 재료가 덜 드는 캔 // The can that uses less metal
@ cans :: 두 캔은 부피가 같다 (단위 cm) // Both cans hold the same amount (in cm)
k 4,5
~ 같은 양의 주스를 담는 두 캔이 있어요. A는 반지름 2 cm, 높이 9 cm이고, B는 반지름 3 cm, 높이 4 cm예요. // Two cans hold the same amount of juice. Can A has radius 2 cm and height 9 cm. Can B has radius 3 cm and height 4 cm.
? 부피가 정말 같은지 확인하고, 재료가 덜 드는 캔을 고르세요. // Check that the volumes are equal, and choose the can that needs less metal.
- 부피 = 밑넓이 × 높이 // Volume = base area × height
- 재료는 겉넓이이다: 밑넓이 2개 + 옆넓이 // Metal means surface area: two bases + the side
> A: π × 4 × 9 = 36π, B: π × 9 × 4 = 36π :: 부피가 같다 // The volumes are equal
> A: 2 × 4π + 4π × 9 = 44π :: 옆면은 가로가 원의 둘레 4π, 세로가 9인 직사각형 // The side unrolls to 4π by 9
> B: 2 × 9π + 6π × 4 = 42π :: 원의 둘레는 6π // The circumference is 6π
> B가 2π cm^2 적게 든다 || B saves 2π cm^2
^ 가늘고 긴 캔은 옆면이 넓고, 납작한 캔은 밑면이 넓어요. 가장 알뜰한 것은 그 사이에 있어요. // Tall thin cans have a big side and flat ones have big ends. The thriftiest lies between.
? 부피가 64 cm^3 인 두 상자 가운데 2 × 2 × 16 과 4 × 4 × 4 중 포장지가 덜 드는 것은 어느 것일까요? // Two boxes both hold 64 cm^3: 2 × 2 × 16 and 4 × 4 × 4. Which needs less wrapping?
> 2 × 4 + 8 × 16 = 136 :: 긴 상자: 밑넓이 4가 2개, 옆면은 둘레 8 × 16 // The long box: two bases of 4 and a side of 8 × 16
> 6 × 16 = 96 :: 정육면체가 덜 든다 // The cube needs less
? 반지름 3 cm, 높이 8 cm인 원뿔 과자 위에 반지름 3 cm인 반구 모양 아이스크림이 있어요. 아이스크림이 모두 녹으면 과자 밖으로 넘칠까요? // A cone of radius 3 cm and height 8 cm holds a half-ball of ice cream of radius 3 cm. If it all melts into the empty cone, does it overflow?
> 원뿔: {1|3} π × 9 × 8 = 24π || cone: {1|3} π × 9 × 8 = 24π
> 반구: {4|3} π × 27 ÷ 2 = 18π || half-ball: {4|3} π × 27 ÷ 2 = 18π
> 18π < 24π :: 넘치지 않는다 // It does not overflow
! 부피가 같으면 겉넓이도 같다 :: 모양이 다르면 겉넓이는 달라진다. 44π와 42π // Equal volumes mean equal surface areas :: The shape matters: 44π and 42π
* 담는 양은 부피, 만드는 재료는 겉넓이. // What it holds is volume. What it is made of is surface area.
---
: 마트에 가면 가늘고 긴 캔도 있고 통통한 캔도 있어요. 똑같은 양이 들어 있다면, 만드는 회사는 어떤 캔이 더 좋을까요? // In the shop there are tall slim cans and short fat ones. If they hold the same, which does the company prefer to make?
$ 36π = 36π :: 먼저 부피예요. 반지름 이에 높이 구, 반지름 삼에 높이 사. 둘 다 삼십육 파이로 똑같아요. // First the volume. Radius two and height nine, radius three and height four: both are thirty-six pi.
? 캔을 만드는 데 드는 철판은 부피일까요, 겉넓이일까요? // Is the metal for a can its volume or its surface?
: 겉을 감싸는 거니까 겉넓이죠. 캔을 가위로 잘라 펼친다고 생각해 보세요. 동그라미 두 개와 직사각형 하나가 나와요. // It wraps the outside, so it is surface. Imagine cutting a can open: two circles and one rectangle.
$ A: 8π + 36π = 44π :: 가는 캔은 동그라미 두 개가 팔 파이, 옆면이 삼십육 파이. 모두 사십사 파이. // The slim can has eight pi for the circles and thirty-six pi for the side: forty-four pi.
$ B: 18π + 24π = 42π :: 통통한 캔은 동그라미가 십팔 파이로 커졌지만 옆면이 이십사 파이로 확 줄었어요. 모두 사십이 파이! // The fat can has bigger circles, eighteen pi, but a much smaller side, twenty-four pi: forty-two pi!
$ 44π − 42π = 2π :: 한 개에 이 파이, 육 제곱센티미터쯤 아껴요. 백만 개를 만든다면 엄청나겠죠. // Two pi, about six square centimetres, saved on each. For a million cans that is a lot.
: 그런데 왜 가는 캔도 팔까요? 손에 쥐기 편하고 더 많아 보이니까요. 수학은 재료를 알려 주고, 선택은 사람이 해요. // Then why sell slim cans? They are easy to hold and look bigger. Mathematics tells the cost, people make the choice.
: 담는 양은 부피, 만드는 재료는 겉넓이. 문제를 읽을 때 무엇을 묻는지 꼭 구별하세요. // What it holds is volume, what it needs is surface. Always decide which one the question asks for.
# 공을 넣으면 물이 얼마나 넘칠까? // How much water spills when the ball goes in?
@ ball :: 공이 원기둥에 꼭 맞게 들어간다. 높이는 지름과 같다 // The ball just fits: the cylinder is as tall as the ball is wide
k 4
~ 밑면의 반지름이 3 cm, 높이가 6 cm인 원기둥 컵에 물이 가득 차 있어요. 여기에 반지름이 3 cm인 쇠공을 천천히 넣으면 꼭 맞게 들어가요. // A cylindrical cup of radius 3 cm and height 6 cm is full of water. A steel ball of radius 3 cm is lowered in and fits exactly.
? 넘친 물과 컵에 남은 물의 부피를 각각 구하세요. // Find the volume that spills and the volume that stays.
- 넘친 물의 부피는 공의 부피와 같다 // The spill equals the volume of the ball
- 원기둥의 부피에서 공의 부피를 뺀다 // Subtract the ball from the cylinder
> π × 9 × 6 = 54π :: 처음 물 // The water at first
> {4|3} π × 27 = 36π :: 공이 밀어낸 물 // Pushed out by the ball
> 54π − 36π = 18π :: 남은 물 // The water left
> 넘친 물 36π cm^3, 남은 물 18π cm^3 || spilled 36π cm^3, left 18π cm^3
^ 넘친 물 : 남은 물 = 2 : 1. 공은 원기둥의 {2|3} 를 차지해요. // Spilled : left = 2 : 1. The ball takes up {2|3} of the cylinder.
? 반지름 3 cm인 공 3개가 꼭 맞게 들어 있는 원기둥 통의 빈 공간의 부피는 얼마일까요? // Three balls of radius 3 cm fit exactly in a tube. How much space is empty?
> 통: π × 9 × 18 = 162π || tube: π × 9 × 18 = 162π :: 높이는 지름 6의 3배 // Its height is 3 diameters of 6
> 162π − 3 × 36π = 54π :: 54π cm^3, 전체의 {1|3} // 54π cm^3, which is {1|3} of the whole
? 반지름 6 cm인 쇠공을 녹여 반지름 2 cm인 구슬을 만들면 몇 개가 나올까요? // A steel ball of radius 6 cm is melted into beads of radius 2 cm. How many beads?
> {4|3} π × 216 ÷ ({4|3} π × 8) = 27 :: {4|3}π 는 지워지고 216 ÷ 8. 27개 // {4|3}π cancels, leaving 216 ÷ 8: 27 beads
! 반지름이 3배이니 구슬은 3개 나온다 :: 부피는 3 × 3 × 3 = 27배이다 // The radius is 3 times, so 3 beads :: The volume is 3 × 3 × 3 = 27 times
* 꼭 맞는 공은 원기둥의 {2|3}, 꼭 맞는 원뿔은 {1|3}. // A ball that fits fills {2|3} of its cylinder, a cone {1|3}.
---
: 욕조에 물을 가득 받아 놓고 풍덩 들어가면 물이 넘치죠? 옛날에 아르키메데스는 그걸 보고 부피를 재는 방법을 깨달았다고 전해져요. // Step into a full bath and water spills over. The story says Archimedes saw this and discovered how to measure volume.
? 물이 가득 찬 컵에 쇠공을 넣어요. 넘친 물의 양은 무엇과 같을까요? // Put a steel ball into a full cup. What is the spilled water equal to?
: 공의 부피와 똑같아요. 공이 차지한 자리만큼 물이 자리를 비켜 준 거니까요. // Exactly the volume of the ball. The water made room for it.
$ π × 9 × 6 = 54π :: 컵에 있던 물은 밑넓이 구 파이에 높이 육을 곱해서 오십사 파이. // The cup held nine pi times six, fifty-four pi.
$ {4|3} π × 27 = 36π :: 공의 부피는 삼분의 사 파이에 반지름을 세 번 곱한 것. 삼십육 파이가 넘쳐요. // The ball is four thirds pi times the radius cubed. Thirty-six pi spills out.
$ 54π − 36π = 18π :: 남은 물은 십팔 파이. 넘친 물의 딱 절반이네요. // Eighteen pi is left, exactly half of what spilled.
$ {36π|54π} = {2|3} :: 공은 자신이 꼭 들어가는 원기둥의 삼분의 이를 차지해요. 반지름이 얼마든 언제나요. // A ball takes up two thirds of the cylinder it fits in, whatever the radius.
: 아르키메데스는 이 사실이 너무 자랑스러워서 자기 무덤에 공과 원기둥을 새겨 달라고 했대요. // Archimedes was so proud of this that he asked for a ball and cylinder to be carved on his tomb.
: 원뿔은 삼분의 일, 공은 삼분의 이, 원기둥은 일. 이 세 수를 함께 기억하세요. // Cone one third, ball two thirds, cylinder one. Remember the three together.
# 축구공의 모서리는 몇 개? // How many edges on a soccer ball?
@ tb; 면//face,장수//how many,변//sides/정오각형//pentagon,12,5/정육각형//hexagon,20,6 :: 축구공을 만드는 가죽 조각 // The patches of a classic soccer ball
k 1,2
~ 옛날식 축구공은 정오각형 12장과 정육각형 20장을 꿰매어 만들어요. 한 꼭짓점에는 언제나 조각 3장이 모여요. // A classic soccer ball is sewn from 12 pentagons and 20 hexagons. Three patches always meet at a corner.
? 꿰매야 하는 모서리와 꼭짓점은 각각 몇 개일까요? // How many seams (edges) and corners are there?
- 조각을 모두 떼어 놓고 변을 센다 // Take the patches apart and count all the sides
- 모서리 하나는 두 조각이 함께 쓴다 // Two patches share each edge
- 꼭짓점 하나는 세 조각이 함께 쓴다 // Three patches share each corner
> 12 × 5 + 20 × 6 = 180 :: 떼어 놓은 조각들의 변의 수 // The sides of the separate patches
> 180 ÷ 2 = 90 :: 모서리 90개 // 90 edges
> 180 ÷ 3 = 60 :: 꼭짓점 60개 // 60 corners
^ (꼭짓점) − (모서리) + (면) = 60 − 90 + 32 = 2 // corners − edges + faces = 60 − 90 + 32 = 2
? 정삼각형 20개로 된 정이십면체는 한 꼭짓점에 면이 5개씩 모여요. 모서리와 꼭짓점은 몇 개일까요? // An icosahedron has 20 triangles, five at each corner. How many edges and corners has it?
> 20 × 3 ÷ 2 = 30 :: 모서리 // Edges
> 20 × 3 ÷ 5 = 12 :: 꼭짓점. 12 − 30 + 20 = 2 // Corners. 12 − 30 + 20 = 2
? 정육면체의 여덟 귀퉁이를 조금씩 잘라 냈어요. 새 입체도형의 면, 모서리, 꼭짓점은 각각 몇 개일까요? // The eight corners of a cube are sliced off a little. How many faces, edges and corners does the new solid have?
> 면: 6 + 8 = 14 || faces: 6 + 8 = 14 :: 귀퉁이마다 삼각형이 생긴다 // A triangle appears at each corner
> 꼭짓점: 8 × 3 = 24 || corners: 8 × 3 = 24 :: 귀퉁이 하나가 꼭짓점 셋으로 // One corner becomes three
> 모서리: 12 + 8 × 3 = 36 || edges: 12 + 8 × 3 = 36 :: 24 − 36 + 14 = 2 // 24 − 36 + 14 = 2
! 모서리는 180개이다 :: 두 조각이 한 모서리를 함께 쓰므로 2로 나눈다 // There are 180 edges :: Two patches share each edge, so divide by 2
* 떼어서 세고, 함께 쓰는 만큼 나눈다. // Count them apart, then divide by how many share.
---
: 축구공을 만드는 사람은 실로 몇 군데를 꿰매야 할까요? 공을 들고 하나씩 세면 어디까지 셌는지 금세 잊어버려요. // How many seams must a soccer-ball maker sew? Count them on the ball and you soon lose your place.
$ 12, 20 :: 가죽 조각은 오각형 열두 장, 육각형 스무 장이에요. // The patches are twelve pentagons and twenty hexagons.
: 똑똑하게 세는 방법! 공을 모두 뜯어서 조각을 책상에 늘어놓았다고 상상해요. // Here is a clever way. Imagine taking the ball apart and laying every patch on a table.
$ 12 × 5 + 20 × 6 = 180 :: 오각형의 변이 예순 개, 육각형의 변이 백스무 개. 변은 모두 백팔십 개예요. // Sixty sides from the pentagons, one hundred twenty from the hexagons: one hundred eighty.
? 이걸 다시 꿰매면 변 두 개가 만나 모서리 하나가 돼요. 모서리는 몇 개일까요? // Sew them back and two sides join into one edge. So how many edges?
$ 180 ÷ 2 = 90 :: 아흔 개! 꿰맬 곳은 아흔 군데예요. // Ninety! There are ninety seams.
$ 180 ÷ 3 = 60 :: 꼭짓점도 똑같이. 조각 세 장의 귀퉁이가 한 점에 모이니까 삼으로 나눠서 예순 개. // Corners work the same way. Three patch corners meet at one point, so divide by three: sixty.
$ 60 − 90 + 32 = 2 :: 꼭짓점 빼기 모서리 더하기 면은 언제나 이가 돼요. 오일러라는 수학자가 찾은 놀라운 규칙이에요. // Corners minus edges plus faces is always two. It is a wonderful rule found by Euler.
: 주사위로도 확인해 보세요. 팔 빼기 십이 더하기 육, 역시 이가 나와요! // Try it on a dice: eight minus twelve plus six. Two again!
`;

  W.g1u10 = `
# 평균 월급의 함정 // The trap in an average wage
@ ce; 3,3,3,4,4,5,34 :: 일곱 사람의 연봉 (만 달러) // Seven yearly salaries (in $10 000)
k 1,2
~ 어떤 회사의 구인 광고에 "우리 회사 평균 연봉 8만 달러!"라고 쓰여 있어요. // A job ad says, "Our average salary is $80 000!"
~ 실제 일곱 명의 연봉은 3만, 3만, 3만, 4만, 4만, 5만 달러, 그리고 사장님 34만 달러예요. // The seven real salaries are $30 000, $30 000, $30 000, $40 000, $40 000, $50 000 and, for the boss, $340 000.
? 광고는 거짓말일까요? 이 회사 직원의 연봉을 가장 잘 나타내는 대푯값은 무엇일까요? // Is the ad a lie? Which measure best describes what people earn there?
- 평균, 중앙값, 최빈값을 모두 구한다 // Find the mean, the median and the mode
- 아주 큰 값이 무엇을 바꾸었는지 본다 // See what the very large value changed
> (3 + 3 + 3 + 4 + 4 + 5 + 34) ÷ 7 = 56 ÷ 7 = 8 :: 평균은 정말 8만 달러 // The mean really is $80 000
> 중앙값: 4번째 값 = 4 || median: the 4th value = 4 :: 작은 것부터 늘어놓은 가운데 값 // The middle one in order
> 최빈값: 3 || mode: 3 :: 가장 많이 나온 값 // The most frequent
> 중앙값 4만 달러가 알맞다 || the median, $40 000, fits best :: 7명 중 6명은 평균보다 적게 받는다 // Six of the seven earn less than the mean
^ 사장님을 빼면 평균은 22 ÷ 6, 약 3만 7천 달러예요. // Without the boss the mean is 22 ÷ 6, about $37 000.
? 신발 가게에서 하루 동안 팔린 크기가 230 mm 2켤레, 235 mm 5켤레, 240 mm 3켤레였어요. 다음에 가장 많이 주문할 크기는 어떤 대푯값으로 정할까요? // A shoe shop sold 2 pairs of 230 mm, 5 of 235 mm and 3 of 240 mm. Which measure decides what to order most?
> 최빈값 235 mm || the mode, 235 mm :: 평균인 235.5 mm 신발은 없다 // The mean, 235.5 mm, is not a real size
? 8명의 평균이 70점이었는데, 2명이 더 와서 10명의 평균이 72점이 되었어요. 새로 온 2명의 평균은 몇 점일까요? // Eight students averaged 70. Two more joined and the average of ten became 72. What was the average of the two?
> 72 × 10 − 70 × 8 = 160 :: 늘어난 총점 // The total they added
> 160 ÷ 2 = 80 :: 80점 // 80
! 평균은 언제나 보통 사람을 나타낸다 :: 아주 크거나 작은 값이 있으면 평균이 끌려간다. 그때는 중앙값이 낫다 // The mean always describes a typical person :: Extreme values drag the mean. Then the median is better
* 튀는 값이 있으면 중앙값, 가장 흔한 것을 찾으면 최빈값. // Extreme values: use the median. Most common: use the mode.
---
: 평균 연봉이 팔만 달러라니, 정말 좋은 회사 같죠? 그런데 막상 들어가 보니 모두들 삼사만 달러를 받고 있어요. 광고가 거짓말을 한 걸까요? // An average of eighty thousand dollars sounds wonderful. But once you join, everyone earns thirty or forty thousand. Did the ad lie?
$ 3, 3, 3, 4, 4, 5, 34 :: 일곱 사람의 연봉이에요. 마지막 숫자, 눈에 확 띄죠? 사장님입니다. // Here are the seven salaries. The last one jumps out, does it not? That is the boss.
$ 56 ÷ 7 = 8 :: 모두 더하면 오십육, 칠로 나누면 팔. 평균은 정말 팔만 달러가 맞아요. // They add to fifty-six, and divided by seven that is eight. The average is true.
? 그런데 일곱 명 중 팔만 달러보다 많이 받는 사람은 몇 명일까요? // But how many of the seven earn more than eighty thousand?
: 딱 한 명, 사장님뿐이에요. 한 사람의 큰 값이 평균을 위로 확 끌어올린 거예요. // Just one: the boss. A single huge value pulled the average up.
$ 3, 3, 3, [4], 4, 5, 34 :: 이럴 때는 줄을 세워 한가운데 값을 봐요. 네 번째, 사만 달러. 이게 중앙값이에요. // In that case look at the middle of the line. The fourth is forty thousand: the median.
: 사장님이 삼백만 달러를 받아도 중앙값은 그대로예요. 튀는 값에 흔들리지 않거든요. // Even if the boss earned three million, the median would not move. Extreme values do not shake it.
: 광고는 거짓말은 아니었지만, 일부러 보기 좋은 숫자를 골랐어요. 평균이라는 말을 들으면 중앙값은요? 하고 물어보세요. // The ad did not lie, but it chose a flattering number. When someone says average, ask about the median.
: 집값도 연봉도 뉴스에서 중앙값을 쓰는 까닭이 바로 이것이랍니다. // That is why the news often reports the median for house prices and wages.
# 인원이 다른 두 학교 비교하기 // Comparing schools of different sizes
@ tb; 학교//school,전체//all,자전거//by bike/A,200,70/B,150,60 :: 자전거로 등교하는 학생 수 // Students who ride a bike to school
k 4
~ A 학교는 200명 중 70명이, B 학교는 150명 중 60명이 자전거로 등교해요. A 학교 학생이 "우리가 더 많이 타!"라고 자랑했어요. // At school A, 70 of 200 students ride a bike. At school B, 60 of 150 do. A student from A says, "We ride more!"
? 자전거로 등교하는 학생의 비율은 어느 학교가 더 높을까요? // Which school has the higher proportion of riders?
- 전체 인원이 다르니 그냥 비교할 수 없다 // The totals differ, so do not compare the counts directly
- 상대도수 = 그 도수 ÷ 전체 // Relative frequency = count ÷ total
> A: 70 ÷ 200 = 0.35 :: 100명 중 35명꼴 // 35 out of every 100
> B: 60 ÷ 150 = 0.4 :: 100명 중 40명꼴 // 40 out of every 100
> 0.35 < 0.4 :: B 학교의 비율이 더 높다 // School B has the higher proportion
^ 두 학교가 모두 600명이라면 A는 210명, B는 240명 // If both had 600 students: 210 at A and 240 at B
? 자유투 20개 중 12개를 넣은 선수와 36개 중 18개를 넣은 선수 가운데 누가 더 잘 넣었을까요? // One player made 12 of 20 free throws, another 18 of 36. Who shot better?
> 12 ÷ 20 = 0.6, 18 ÷ 36 = 0.5 :: 개수는 적어도 첫 번째 선수의 비율이 높다 // Fewer baskets, but the first player has the better rate
? 두 학교를 합치면 자전거로 등교하는 학생의 상대도수는 0.35와 0.4의 평균인 0.375일까요? // If the two schools are combined, is the relative frequency the mean of 0.35 and 0.4, that is 0.375?
> (70 + 60) ÷ (200 + 150) = 130 ÷ 350 :: 합쳐서 다시 나눈다 // Combine first, then divide
> 약 0.371 || about 0.371 :: 학생이 많은 A 쪽으로 조금 기운다. 0.375가 아니다 // It leans towards A, which has more students. Not 0.375
! 70 > 60 이므로 A의 비율이 높다 :: 전체의 크기가 다르면 상대도수로 비교한다 // 70 > 60, so A's proportion is higher :: With different totals, compare relative frequencies
* 전체가 다르면 나누어서 비교한다. // If the totals differ, divide before you compare.
---
: 에이 학교는 일흔 명, 비 학교는 예순 명이 자전거를 타요. 숫자만 보면 에이 학교의 승리! 그런데 정말 공평한 비교일까요? // Seventy riders at school A, sixty at school B. By the numbers A wins! But is that a fair comparison?
$ 200, 150 :: 에이 학교는 전체가 이백 명, 비 학교는 백오십 명이에요. 사람이 많으니 타는 사람도 많을 수밖에 없죠. // School A has two hundred students, B only one hundred fifty. More students naturally means more riders.
? 공평하게 비교하려면 어떻게 하면 좋을까요? // How could we compare them fairly?
: 전체를 일로 맞춰 주면 돼요. 그러려면 전체로 나누는 거예요. 이것이 상대도수입니다. // Make both totals equal to one. To do that, divide by the total. That is relative frequency.
$ 70 ÷ 200 = 0.35 :: 에이 학교는 영 점 삼오. 백 명 가운데 서른다섯 명꼴이에요. // School A is zero point three five: thirty-five in every hundred.
$ 60 ÷ 150 = 0.4 :: 비 학교는 영 점 사. 백 명 가운데 마흔 명꼴. 비 학교가 더 높네요! // School B is zero point four: forty in every hundred. B is higher!
: 그러니 에이 학교 학생의 말은 반만 맞아요. 타는 사람 수는 많지만, 타는 비율은 낮아요. // So the student from A was half right: more riders, but a lower rate.
: 하나 더 조심! 두 학교를 합친 비율을 구할 때 두 비율의 평균을 내면 안 돼요. 인원을 합친 다음 다시 나눠야 해요. // One more warning. To combine the schools, do not average the two rates. Add the students first, then divide again.
: 전체가 다르면 나누어서 비교하기. 타율도 할인율도 모두 이 생각이에요. // If the totals differ, divide first. Batting averages and discounts use the same idea.
# 버스 통학 시간 분석하기 // Analysing bus times
@ tb; 시간(분)//minutes,0~10,10~20,20~30,30~40/학생//students,4,9,12,5 :: 학생 30명의 버스 통학 시간 // The bus times of 30 students
k 3,1
~ 학생 30명의 버스 통학 시간을 조사했어요. 0분 이상 10분 미만 4명, 10분 이상 20분 미만 9명, 20분 이상 30분 미만 12명, 30분 이상 40분 미만 5명이에요. // Thirty students were asked how long their bus ride is: 4 take 0 to under 10 minutes, 9 take 10 to under 20, 12 take 20 to under 30, and 5 take 30 to under 40.
? 20분 이상 걸리는 학생은 전체의 몇 %이고, 중앙값은 어느 계급에 있을까요? 평균은 약 몇 분일까요? // What percentage take 20 minutes or more? Which class contains the median? About how long is the mean?
- 해당하는 계급의 도수를 더한다 // Add the frequencies you need
- 앞에서부터 누적해 15번째와 16번째를 찾는다 // Count up to the 15th and 16th students
- 각 계급의 가운데 값으로 평균을 어림한다 // Estimate the mean with the middle of each class
> (12 + 5) ÷ 30 ≈ 0.57 :: 약 57% // About 57%
> 4 + 9 = 13, 13 + 12 = 25 :: 15번째와 16번째는 모두 20분 이상 30분 미만 // The 15th and 16th are both in the 20-to-30 class
> 5 × 4 + 15 × 9 + 25 × 12 + 35 × 5 = 630 :: 가운데 값 × 도수의 합 // The sum of middle value × frequency
> 630 ÷ 30 = 21 :: 약 21분 // About 21 minutes
^ 4 + 9 + 12 + 5 = 30 // 4 + 9 + 12 + 5 = 30
? 오래 걸리는 순서로 5번째 학생은 적어도 몇 분 걸릴까요? // The student with the 5th longest ride takes at least how many minutes?
> 30분 이상 40분 미만이 5명 || 5 students in the 30-to-40 class :: 5번째도 이 계급에 있으므로 30분 이상 // The 5th is in this class too, so at least 30 minutes
? 다른 학교의 표가 물에 젖어 한 계급의 도수 8과 상대도수 0.25만 보여요. 조사한 학생은 모두 몇 명일까요? // Another table got wet. Only one class can be read: frequency 8, relative frequency 0.25. How many students were asked?
> 8 ÷ 0.25 = 32 :: 전체 = 도수 ÷ 상대도수. 32명 // Total = frequency ÷ relative frequency: 32 students
! 평균은 (5 + 15 + 25 + 35) ÷ 4 = 20 분이다 :: 계급마다 학생 수가 다르므로 도수를 곱해야 한다 // The mean is (5 + 15 + 25 + 35) ÷ 4 = 20 :: Classes have different numbers of students, so multiply by the frequency
* 표만 있으면 계급의 가운데 값으로 평균을 어림한다. // With only a table, estimate the mean using the middle of each class.
---
: 교육청에서 버스를 더 늘려야 할지 고민하고 있어요. 학생 서른 명의 통학 시간을 조사한 표가 있는데, 무엇을 알아낼 수 있을까요? // The school board wonders whether to add buses. Here is a table of thirty students' ride times. What can it tell us?
$ 12 + 5 = 17 :: 먼저 이십 분 넘게 타는 학생. 뒤의 두 계급을 더하면 열일곱 명이에요. // First, who rides twenty minutes or more? The last two classes add to seventeen.
$ 17 ÷ 30 ≈ 0.57 :: 서른 명 가운데 열일곱 명이니 약 오십칠 퍼센트. 절반이 넘네요. // Seventeen of thirty is about fifty-seven percent. More than half.
? 중앙값은 한가운데 학생의 시간이죠. 서른 명이면 몇 번째 학생을 봐야 할까요? // The median is the middle student's time. With thirty students, which ones do we look at?
$ 4, 13, 25, 30 :: 열다섯 번째와 열여섯 번째예요. 앞에서부터 세면 넷, 열셋, 스물다섯. 둘 다 이십 분대 계급에 들어 있어요. // The fifteenth and sixteenth. Counting up: four, thirteen, twenty-five. Both fall in the twenties class.
: 이제 평균. 그런데 문제가 있어요. 표에는 정확한 시간이 없고 몇 분대인지만 있어요. // Now the mean. But there is a problem: the table does not give exact times, only classes.
$ 5, 15, 25, 35 :: 그래서 한 계급의 학생은 모두 가운데 값만큼 걸린다고 생각해요. 어림이지만 꽤 믿을 만해요. // So pretend everyone in a class takes its middle value. It is an estimate, but a good one.
$ 630 ÷ 30 = 21 :: 가운데 값에 학생 수를 곱해서 더하면 육백삼십, 서른으로 나누면 이십일 분이에요. // Multiply each middle value by its students, add to get six hundred thirty, divide by thirty: twenty-one minutes.
: 가운데 값 네 개만 평균 내면 안 돼요. 학생이 많은 계급의 목소리가 더 커야 공평하니까요. // Do not just average the four middle values. Classes with more students must count for more.
`;
})(typeof window !== 'undefined' ? window : globalThis);
