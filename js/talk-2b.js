/* 중2 핵심 정리 음성 설명 대본 (2) */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.g2u6 = `
# 이등변삼각형
: 색종이를 반으로 접고 비스듬히 한 번 자른 다음 펼쳐 보세요. 두 변의 길이가 똑같은 삼각형이 나옵니다. 이것이 이등변삼각형이에요. // Fold a piece of paper in half, make one slanted cut, and unfold it. You get a triangle with two equal sides. That is an isosceles triangle.
: 접힌 선을 보세요. 왼쪽과 오른쪽이 완전히 포개졌었죠. 그래서 아래의 두 각도 똑같습니다. 이 두 각을 밑각, 꼭대기의 각을 꼭지각이라고 해요. // Look at the fold. The left half lay exactly on the right half, so the two bottom angles are equal. They are called base angles, and the one at the top is the vertex angle.
$ AB = AC  →  ∠B = ∠C :: 두 변이 같으면 두 밑각이 같다. 접었을 때 포개지니까요. 거꾸로 두 각이 같으면 두 변도 같습니다. // Equal sides give equal base angles, because they match when folded. It works the other way too: two equal angles give two equal sides.
$ ∠A + ∠B + ∠C = 180° :: 여기에 삼각형 세 각의 합이 180도라는 것을 더하면, 각 하나만 알아도 나머지를 모두 구할 수 있어요. // Add the fact that the three angles make 180 degrees, and knowing just one angle gives you all the others.
$ (180° − 40°) ÷ 2 = 70° :: 꼭지각이 40도라면, 180에서 40을 뺀 140도를 두 밑각이 똑같이 나누어 가져요. 그래서 하나는 70도입니다. // If the vertex angle is 40 degrees, the remaining 140 is shared equally by the two base angles. Each is 70.
? 그럼 한 각이 50도인 이등변삼각형의 꼭지각은 몇 도일까요? 조심하세요. // Now, one angle of an isosceles triangle is 50 degrees. What is the vertex angle? Be careful.
$ 180° − 2 × 50° = 80°,   50° :: 답이 두 가지예요. 50도가 밑각이면 꼭지각은 80도. 하지만 50도가 바로 꼭지각일 수도 있어요. 어느 각인지 말해 주지 않았으니 두 경우를 모두 생각해야 합니다. // There are two answers. If 50 is a base angle, the vertex angle is 80. But 50 could be the vertex angle itself. The question did not say which, so consider both.
: 접힌 선에는 비밀이 또 있어요. 이 선은 꼭지각을 반으로 나누고, 밑변도 반으로 나누고, 밑변과 직각으로 만납니다. 한 선이 세 가지 일을 하는 거죠. // The fold line has more secrets. It halves the vertex angle, halves the base, and meets the base at a right angle. One line does three jobs.
$ BC = 10  →  BD = 5,  ∠ADB = 90° :: 그래서 밑변이 10이면 이 선이 만나는 점까지는 5, 그리고 그곳의 각은 90도예요. 나중에 높이를 구할 때 아주 많이 씁니다. // So if the base is ten, the line meets it at five, at 90 degrees. You will use this very often to find heights.
: 정리하면, 두 변이 같으면 두 밑각이 같고, 꼭지각을 반으로 나눈 선은 밑변을 똑바로 반으로 자른다. // To sum up: equal sides give equal base angles, and the line that halves the vertex angle cuts the base in half at a right angle.
# 직각삼각형의 합동
: 두 삼각형이 완전히 똑같다고 말하려면 보통 세 가지를 확인해야 해요. 그런데 직각삼각형은 이미 직각 하나를 알고 있으니, 빗변과 하나만 더 보면 됩니다. // To say two triangles are exactly the same, we usually check three things. A right triangle already gives us one, the right angle, so we need only the hypotenuse and one more.
: 빗변은 직각의 맞은편에 있는 변이에요. 언제나 가장 깁니다. 기울어져 있으니까 빗변이라고 불러요. // The hypotenuse is the side across from the right angle. It is always the longest one.
$ RHA :: 첫 번째는 RHA. R은 직각, H는 빗변, A는 각이에요. 직각이고, 빗변이 같고, 예각 하나가 같으면 합동입니다. // The first test is RHA: a right angle, an equal hypotenuse, and one equal acute angle.
$ 90° + 35° + 55° = 180° :: 왜 그럴까요? 한 예각이 35도면 나머지 예각은 저절로 55도가 되죠. 그러면 빗변의 양쪽 끝각이 모두 같아져요. 변 하나와 양 끝각이 같으니 합동일 수밖에 없습니다. // Why? If one acute angle is 35, the other must be 55. So the angles at both ends of the hypotenuse match. One side and the angles at both its ends fix a triangle.
$ RHS :: 두 번째는 RHS. S는 변이에요. 직각이고, 빗변이 같고, 다른 한 변이 같으면 합동이에요. // The second is RHS, where S means side: a right angle, an equal hypotenuse, and one other equal side.
: 이것은 두 삼각형을 같은 변끼리 등을 맞대어 붙여 보면 알 수 있어요. 직각 두 개가 모여 180도가 되니 바닥이 곧은 선이 되고, 큰 삼각형은 두 빗변이 같은 이등변삼각형이 됩니다. 그러면 밑각이 같고, RHA로 이어지죠. // To see it, place the triangles back to back along the equal side. The two right angles make 180, so the bottom is straight, and the big triangle has two equal hypotenuses. It is isosceles, its base angles match, and we are back to RHA.
? 두 직각삼각형에서 예각 두 개가 모두 같으면 합동일까요? // If both acute angles of two right triangles match, are they congruent?
: 아니에요. 각이 모두 같으면 모양은 같지만 크기는 다를 수 있어요. 작은 삼각자와 칠판용 큰 삼각자를 생각해 보세요. 변의 길이가 하나는 꼭 같아야 합니다. // No. With equal angles the shape is the same but the size may differ, like a small set square and a giant one for the board. At least one side must match.
$ ∠AOP = ∠BOP  ↔  PA = PB :: 이 조건은 이런 데 쓰여요. 각을 반으로 나누는 선 위에 있는 점은 양쪽 변까지의 거리가 같아요. 직각이 있고, 빗변을 함께 쓰고, 각이 같으니 RHA예요. // Here is a use. A point on the line that halves an angle is equally far from both arms. There is a right angle, a shared hypotenuse and an equal angle: RHA.
: 문제에서 직각 표시와 빗변이 보이면 RHA와 RHS를 떠올리세요. 하나만 더 찾으면 끝입니다. // When you see a right angle and an equal hypotenuse, think RHA or RHS. Find just one more match and you are done.
# 외심
: 세 마을이 함께 쓸 우물을 파려고 해요. 어느 마을에서 가도 거리가 똑같은 곳은 어디일까요? 바로 그 자리가 외심입니다. // Three villages want to share one well. Where should it be, so that it is equally far from all three? That spot is the circumcentre.
: 두 마을부터 생각해 봐요. A와 B에서 똑같이 떨어진 점들은 모두 한 선 위에 있어요. 두 마을을 이은 선분을 똑바로 반으로 자르는 선, 수직이등분선이죠. // Start with two villages. All points equally far from A and B lie on one line: the one that cuts the segment A B in half at a right angle, the perpendicular bisector.
$ OA = OB,  OB = OC :: B와 C에 대해서도 똑같이 선을 그으면, 두 선이 만나는 점 O가 생겨요. 첫 번째 선 위에 있으니 A와 B까지 같고, 두 번째 선 위에 있으니 B와 C까지 같습니다. // Draw the same kind of line for B and C. The two lines meet at a point, O. Being on the first, it is equally far from A and B; being on the second, equally far from B and C.
$ OA = OB = OC :: 그러면 A, B, C까지 모두 같죠. 세 번째 변의 수직이등분선도 당연히 이 점을 지나요. // So all three distances are equal, and the bisector of the third side must pass through O as well.
: 이 점에 컴퍼스를 놓고 꼭짓점까지 벌려 돌리면 세 꼭짓점을 모두 지나는 원이 그려집니다. 바깥에서 삼각형을 감싸는 원이라 외접원, 그 중심이라 외심이에요. // Put a compass at O, open it to one corner, and the circle passes through all three. It wraps around the outside of the triangle, and O is its centre.
? 외심은 언제나 삼각형 안에 있을까요? // Is the circumcentre always inside the triangle?
: 아니에요. 예각삼각형이면 안에, 둔각삼각형이면 바깥에 있습니다. 그리고 직각삼각형이면 딱 빗변의 한가운데예요. // No. In an acute triangle it is inside; in an obtuse one it is outside; and in a right triangle it sits exactly at the middle of the hypotenuse.
$ {10|2} = 5 :: 그래서 빗변이 10인 직각삼각형은 외접원의 반지름이 바로 5예요. 계산할 것도 없죠. // So a right triangle with hypotenuse ten has a circumscribed circle of radius five. Hardly any work.
$ ∠BOC = 2 × ∠A :: 각에도 재미있는 관계가 있어요. O에서 꼭짓점들로 선을 그으면 길이가 모두 같으니 이등변삼각형 세 개가 생기고, 그것으로 따져 보면 예각삼각형에서 각 BOC는 각 A의 두 배입니다. // There is a nice angle fact too. The lines from O to the corners are equal, making three isosceles triangles. From them you can show that, in an acute triangle, angle B O C is twice angle A.
: 기억하세요. 외심은 변의 수직이등분선이 만나는 점, 꼭짓점까지의 거리가 같다. // Remember: the circumcentre is where the perpendicular bisectors of the sides meet, and it is equally far from the corners.
# 내심
: 이번에는 세 도로로 둘러싸인 삼각형 모양의 땅이에요. 세 도로에서 똑같이 떨어진 곳에 집을 짓고 싶다면 어디가 좋을까요? 그곳이 내심입니다. // Now picture a triangular piece of land bounded by three roads. Where is the spot equally far from all three roads? That is the incentre.
: 두 도로에서 똑같이 떨어진 점은 두 도로가 만드는 각을 정확히 반으로 나누는 선 위에 있어요. 그래서 이번에는 각의 이등분선을 긋습니다. // Points equally far from two roads lie on the line that halves the angle between them. So this time we draw angle bisectors.
$ ID = IE = IF = r :: 두 각의 이등분선이 만나는 점 I는 세 변까지의 거리가 모두 같아요. 여기서 거리는 똑바로 내린 수선의 길이입니다. // The bisectors meet at a point, I, whose distances to all three sides are equal. Distance here means the length of the perpendicular.
: 그 거리를 반지름으로 원을 그리면 세 변에 살짝 닿는 원이 돼요. 삼각형 안쪽에 꼭 끼는 원, 내접원이죠. 그래서 내심은 언제나 삼각형 안에 있어요. // Use that distance as a radius and the circle just touches all three sides. It fits snugly inside, so the incentre is always inside the triangle.
: 이제 넓이 공식을 만들어 볼게요. I에서 세 꼭짓점으로 선을 그으면 큰 삼각형이 작은 삼각형 세 개로 나뉩니다. // Now let's build an area formula. Join I to the three corners, and the big triangle splits into three smaller ones.
$ {1|2}ar + {1|2}br + {1|2}cr :: 작은 삼각형들의 밑변은 a, b, c이고, 높이는 모두 반지름 r이에요. 그래서 넓이는 각각 2분의 1 곱하기 밑변 곱하기 r이죠. // Their bases are the sides a, b and c, and every height is the radius r. So each area is one half times base times r.
$ △ABC = {1|2} × r × (a + b + c) :: 공통인 것을 묶으면, 넓이는 2분의 1 곱하기 반지름 곱하기 둘레입니다. 외울 필요 없이 세 조각을 더한 것뿐이에요. // Factor out what they share: the area is one half times the radius times the perimeter. It is only three pieces added up.
? 둘레가 24이고 내접원의 반지름이 2라면 넓이는 얼마일까요? // If the perimeter is 24 and the inscribed radius is 2, what is the area?
$ {1|2} × 2 × 24 = 24 :: 2분의 1 곱하기 2 곱하기 24, 답은 24예요. // One half times two times twenty-four gives twenty-four.
: 외심과 내심이 헷갈리죠? 외심은 꼭짓점까지 같고, 내심은 변까지 같아요. 바깥 원은 꼭짓점을 지나고 안쪽 원은 변에 닿는다, 원을 그려 보면 바로 구별됩니다. // Mixing up the two centres? The circumcentre is equally far from the corners, the incentre from the sides. Sketch the circles: the outer one goes through corners, the inner one touches sides.
# 평행사변형이 되는 조건
: 평행사변형은 마주 보는 두 쌍의 변이 모두 평행한 사각형이에요. 직사각형을 옆에서 살짝 민 모습이죠. // A parallelogram is a four-sided shape with both pairs of opposite sides parallel, like a rectangle pushed gently sideways.
: 이렇게 평행하기만 해도 저절로 따라오는 성질들이 있어요. 마주 보는 변의 길이가 같고, 마주 보는 각이 같고, 두 대각선은 서로를 반으로 나눕니다. // Being parallel brings other facts for free: opposite sides are equal, opposite angles are equal, and the diagonals cut each other in half.
$ △ABC ≡ △CDA :: 왜 그럴까요? 대각선을 하나 그으면 삼각형 두 개가 되는데, 평행선이라 엇각이 같고 대각선을 함께 쓰니 두 삼각형이 합동이에요. 그래서 변도 각도 같아지는 거죠. // Why? Draw one diagonal. Parallel lines give equal alternate angles and the diagonal is shared, so the two triangles are congruent. That makes the sides and angles match.
$ ∠A + ∠B = 180° :: 이웃한 두 각은 더하면 180도예요. 그래서 한 각이 70도면 옆의 각은 110도, 맞은편은 다시 70도입니다. // Neighbouring angles add up to 180. So if one is 70, the next is 110, and the opposite one is 70 again.
: 이제 거꾸로 물어볼게요. 어떤 사각형이 평행사변형인지 확인하려면 무엇을 보면 될까요? 다섯 가지 방법이 있고, 그중 하나만 맞으면 충분해요. // Now the reverse question. How can we tell that a shape is a parallelogram? There are five tests, and passing any one is enough.
: 하나, 두 쌍의 대변이 평행하다. 둘, 두 쌍의 대변의 길이가 같다. 셋, 두 쌍의 대각이 같다. 넷, 두 대각선이 서로를 이등분한다. // One, both pairs of opposite sides are parallel. Two, both pairs are equal in length. Three, both pairs of opposite angles are equal. Four, the diagonals cut each other in half.
$ AD ∥ BC,  AD = BC :: 다섯, 한 쌍의 대변이 평행하고 그 길이도 같다. 여기서 중요한 것은 같은 한 쌍이라는 거예요. // Five, one pair of opposite sides is parallel and also equal. The key point is that it must be the same pair.
? 한 쌍은 평행하고, 다른 쌍의 길이가 같으면 어떨까요? // What if one pair is parallel and the other pair is equal?
: 그러면 안 돼요. 양쪽 옆이 똑같이 기울어진 사다리꼴도 그 조건을 만족하거든요. 위아래가 평행하고 옆의 두 변은 길이가 같지만 평행사변형은 아니죠. // That is not enough. A trapezoid with equal slanted sides fits it too. Top and bottom are parallel and the two sides are equal, yet it is no parallelogram.
$ OA = OC,  OB = OD :: 대각선으로 확인할 때는 두 대각선이 서로를 반으로 나누는지 보세요. 대각선의 길이가 같다는 뜻이 아니에요. // When testing with diagonals, check that they halve each other. That does not mean the diagonals are equal in length.
: 문제에서 무엇이 주어졌는지 보고, 다섯 가지 중 가장 가까운 것 하나를 골라 확인하면 됩니다. // Look at what the problem gives you, choose the closest of the five tests, and check just that one.
# 여러 가지 사각형
: 사각형들을 가족이라고 생각해 봐요. 평행사변형이라는 집에 직사각형과 마름모라는 형제가 살고, 두 사람의 특징을 모두 물려받은 막내가 정사각형이에요. // Think of quadrilaterals as a family. In the house of parallelograms live two siblings, the rectangle and the rhombus. The youngest, the square, inherited the features of both.
: 직사각형은 네 각이 모두 직각이에요. 그래서 두 대각선의 길이가 같습니다. 텔레비전 화면의 크기를 잴 때 어느 쪽 대각선을 재도 같은 것처럼요. // A rectangle has four right angles, so its two diagonals are equal. That is why a TV size is the same whichever diagonal you measure.
: 마름모는 네 변의 길이가 모두 같아요. 그래서 두 대각선이 직각으로 만납니다. // A rhombus has four equal sides, so its diagonals meet at a right angle.
$ AB = AD,  OB = OD  →  AO ⊥ BD :: 왜 직각일까요? 대각선의 교점 O는 대각선을 반으로 나누죠. 삼각형 ABD는 두 변이 같은 이등변삼각형이고, 꼭대기에서 밑변의 가운데로 내린 선은 언제나 밑변과 직각이니까요. // Why a right angle? O is the midpoint of the diagonal. Triangle A B D has two equal sides, and the line from its top to the middle of its base always meets the base at a right angle.
$ {1|2} × 6 × 8 = 24 :: 대각선이 직각으로 만나니 마름모의 넓이도 쉬워요. 대각선을 곱해서 반. 6과 8이면 24입니다. 두 대각선으로 직사각형을 그리면 마름모가 딱 절반을 차지하거든요. // Because of that right angle, the area is easy: half the product of the diagonals. With six and eight it is twenty-four. The rhombus fills exactly half of a six by eight rectangle.
? 정사각형은 직사각형일까요, 아닐까요? // Is a square a rectangle, or not?
: 직사각형이 맞아요. 직사각형이 되려면 네 각이 직각이기만 하면 되는데, 정사각형도 그렇잖아요. 네 변까지 같으니 마름모이기도 합니다. // It is. A rectangle only needs four right angles, and a square has them. Its four sides are equal too, so it is also a rhombus.
: 하지만 거꾸로는 아니에요. 모든 직사각형이 정사각형은 아니죠. 강아지는 모두 동물이지만 동물이 모두 강아지는 아닌 것과 같아요. // It does not work backwards. Not every rectangle is a square, just as every puppy is an animal but not every animal is a puppy.
: 구별하는 열쇠는 대각선이에요. 평행사변형에서 시작해서 대각선의 길이가 같으면 직사각형, 대각선이 수직이면 마름모, 둘 다면 정사각형입니다. // The key is the diagonals. Start from a parallelogram: equal diagonals make a rectangle, perpendicular diagonals make a rhombus, and both together make a square.`;
  W.g2u7 = `
# 닮은 도형
: 휴대폰 사진을 두 손가락으로 확대하면 얼굴이 커지지만 모양은 그대로죠. 이렇게 모양은 같고 크기만 다른 두 도형을 닮은 도형이라고 해요. // Zoom a photo with two fingers. The face gets bigger, but its shape is unchanged. Two figures with the same shape and different sizes are called similar.
: 만약 가로로만 늘리면 얼굴이 넓적해지겠죠? 그건 닮음이 아니에요. 가로도 두 배, 세로도 두 배, 모든 길이가 똑같은 비율로 커져야 합니다. // Stretch it only sideways and the face looks squashed. That is not similar. Every length must grow by the same factor.
$ △ABC ∽ △DEF :: 닮음은 이 기호로 써요. 꼭짓점은 짝이 되는 순서대로 적습니다. A의 짝은 D, B의 짝은 E, C의 짝은 F예요. // We write similarity with this sign, listing matching corners in order. A pairs with D, B with E, and C with F.
$ AB : DE = BC : EF = CA : FD :: 순서를 맞춰 적으면 변의 짝도 바로 읽혀요. 앞의 두 글자끼리, 뒤의 두 글자끼리. 이 비가 모두 같고, 그 비를 닮음비라고 합니다. // Then the matching sides can be read straight from the names: first two letters with first two, last two with last two. All these ratios are equal, and that is the ratio of similarity.
$ ∠A = ∠D,  ∠B = ∠E,  ∠C = ∠F :: 각은 커지지 않아요. 사진을 확대해도 책상 모서리는 여전히 직각이죠. 길이는 변하고 각은 그대로입니다. // Angles do not grow. Zoom in and the corner of a desk is still a right angle. Lengths change, angles stay.
$ 4 : 6 = 2 : 3 :: 짝이 되는 변이 4와 6이라면 닮음비는 2 대 3이에요. 작은 쪽의 모든 변이 2라면 큰 쪽은 3이라는 뜻이죠. // If matching sides are four and six, the ratio is two to three. For every two on the small figure there are three on the large one.
? 작은 쪽의 다른 변이 8이면 큰 쪽의 짝은 얼마일까요? // If another side of the small one is eight, how long is its partner?
$ 2 : 3 = 8 : x  →  2x = 24  →  x = 12 :: 작은 것 대 큰 것, 순서를 양쪽 모두 똑같이 맞춰요. 안쪽끼리, 바깥쪽끼리 곱하면 2x는 24, x는 12입니다. // Keep the order small to large on both sides. Multiply the inner pair and the outer pair: two x is twenty-four, so x is twelve.
: 12가 8보다 크니 말이 되죠? 만약 순서를 섞어서 2 대 3은 x 대 8이라고 쓰면 5.33이 나오는데, 큰 쪽이 더 작아지니 이상하다는 것을 바로 알 수 있어요. // Twelve is bigger than eight, so it makes sense. If you mixed the order and wrote x to eight, you would get 5.33, and the larger figure would be smaller. That is a clear warning.
: 정리하면, 각은 그대로, 변은 모두 같은 비. 짝부터 맞추고 비례식을 세우세요. // To sum up: angles stay, sides all share one ratio. Match the pairs first, then write the proportion.
# 삼각형의 닮음 조건
: 닮았는지 알려면 세 각과 세 변을 다 재야 할까요? 다행히 삼각형은 조금만 확인해도 됩니다. 방법은 세 가지예요. // To show similarity, must we measure all three angles and all three sides? Luckily, triangles need far less. There are three tests.
$ AA:  ∠A = ∠D,  ∠B = ∠E :: 가장 많이 쓰는 것은 AA, 두 각이 같으면 닮음이에요. // The most useful is A A: two equal angles are enough.
: 왜 두 개면 충분할까요? 삼각형 세 각의 합은 180도니까, 두 각이 같으면 남은 한 각도 저절로 같아지기 때문이에요. // Why only two? The angles of a triangle add to 180, so if two match, the third matches automatically.
$ SSS:  3 : 6 = 4 : 8 = 5 : 10 :: 두 번째는 세 변의 비가 모두 같은 경우. 3, 4, 5와 6, 8, 10은 모두 1 대 2니까 닮음이에요. 비교할 때는 작은 변끼리, 큰 변끼리 짝지으세요. // Second, all three side ratios are equal. Three, four, five and six, eight, ten are all one to two, so they are similar. Pair the shortest with the shortest and the longest with the longest.
$ SAS:  AB : DE = AC : DF,  ∠A = ∠D :: 세 번째는 두 변의 비가 같고 그 사이에 낀 각이 같은 경우예요. 꼭 두 변 사이에 끼어 있는 각이어야 합니다. // Third, two side ratios are equal and so is the angle between them. It has to be the angle in between.
? 두 삼각형에서 각 하나만 같으면 닮음일까요? // If only one angle is equal, are two triangles similar?
: 아니에요. 60도 각이 하나씩 있어도 하나는 정삼각형, 하나는 직각삼각형일 수 있죠. 하나로는 부족해요. // No. Both may have a 60 degree angle, yet one could be equilateral and the other right-angled. One is not enough.
: 실제 문제에서는 두 삼각형이 겹쳐 있는 일이 많아요. 그럴 때 비법은 떼어 내서 따로 그리는 거예요. 같은 각이 같은 자리에 오도록 돌리거나 뒤집어서요. // In real problems the triangles often overlap. The trick is to pull them apart and draw them separately, turned or flipped so equal angles sit in the same place.
$ ∠A = ∠A,  ∠ADE = ∠C  →  △ADE ∽ △ACB :: 겹쳐 있으면 함께 쓰는 각이 하나 있죠. 그 각은 공짜로 같아요. 나머지 각 하나만 더 찾으면 AA로 끝입니다. // When they overlap, they often share an angle, and that one is equal for free. Find one more and A A finishes the job.
: 그러니 문제를 보면 먼저 같은 각을 찾으세요. 함께 쓰는 각, 직각, 평행선이 만드는 각, 맞꼭지각. 두 개만 모으면 닮음입니다. // So look for equal angles first: shared angles, right angles, angles made by parallel lines, vertically opposite angles. Collect two and you have similarity.
# 직각삼각형 속의 닮음
: 직각삼각형 하나에 선을 하나만 그으면, 닮은 삼각형이 세 개나 생기는 마술을 보여 줄게요. // Here is a magic trick. Draw just one line in a right triangle, and three similar triangles appear.
: 직각인 꼭짓점 A에서 빗변 BC로 똑바로 수선을 내려요. 만나는 점을 H라고 할게요. 그러면 왼쪽 작은 삼각형, 오른쪽 작은 삼각형, 그리고 처음의 큰 삼각형이 있습니다. // From the right-angled corner A, drop a perpendicular to the hypotenuse B C, meeting it at H. Now there is a left triangle, a right triangle, and the original big one.
$ △ABC ∽ △HBA ∽ △HAC :: 세 삼각형이 모두 닮았어요. 왼쪽 것은 큰 것과 각 B를 함께 쓰고 둘 다 직각이 있으니 AA. 오른쪽 것은 각 C를 함께 쓰니 역시 AA예요. // All three are similar. The left one shares angle B with the big one and both have a right angle, so A A. The right one shares angle C, so A A again.
$ AB : BH = BC : AB  →  AB^2 = BH × BC :: 왼쪽 것과 큰 것의 변을 비교해 봐요. 작은 것의 빗변은 AB, 큰 것의 빗변은 BC. 비례식을 곱셈으로 바꾸면, AB의 제곱은 BH 곱하기 BC가 됩니다. // Compare the left one with the big one. The small hypotenuse is A B, the big one is B C. Turn the proportion into a product: A B squared equals B H times B C.
: 말로 하면, 한 변의 제곱은 자기 바로 밑에 있는 조각 곱하기 빗변 전체예요. 오른쪽 변도 똑같아요. 자기 쪽 조각 곱하기 빗변 전체. // In words: a side squared equals the piece directly under it times the whole hypotenuse. The other side works the same with its own piece.
$ BH : AH = AH : CH  →  AH^2 = BH × CH :: 이번에는 작은 두 삼각형끼리 비교해요. 그러면 수선 AH의 제곱은 두 조각의 곱입니다. // Now compare the two small ones. The square of the height A H equals the product of the two pieces.
? 빗변이 4와 9로 나뉘었다면 수선의 길이는 얼마일까요? // If the hypotenuse is split into four and nine, how long is the height?
$ h^2 = 4 × 9 = 36  →  h = 6 :: 제곱이 36이니 길이는 6이에요. // Its square is thirty-six, so the height is six.
: 자주 하는 실수는 AB의 제곱을 두 조각의 곱으로 쓰는 거예요. 헷갈리면 이렇게 물어보세요. 구하려는 것이 변인가, 수선인가? 변이면 빗변 전체가 들어가고, 수선이면 조각끼리예요. // A common mistake is to use the two pieces for A B squared. Ask yourself: is it a side or the height? A side uses the whole hypotenuse; the height uses piece times piece.
: 공식을 잊어도 괜찮아요. 세 삼각형을 따로 그려 놓고 비례식을 세우면 언제든 다시 만들 수 있으니까요. // Do not worry if you forget the formulas. Draw the three triangles separately, write a proportion, and you can rebuild them any time.
# 평행선과 선분의 비
: 사다리를 옆에서 보면 발판들이 모두 평행하죠. 삼각형 안에도 밑변과 평행한 발판을 하나 놓아 볼게요. 그러면 꼭대기에 작은 삼각형이 생깁니다. // The rungs of a ladder are all parallel. Put one such rung inside a triangle, parallel to its base, and a small triangle appears at the top.
$ DE ∥ BC  →  △ADE ∽ △ABC :: 평행하니까 동위각이 같고, 꼭대기 각은 함께 써요. 그래서 작은 삼각형과 큰 삼각형은 닮음입니다. // Parallel lines give equal corresponding angles, and the top angle is shared. So the small and large triangles are similar.
$ AD : DB = AE : EC :: 그 결과 발판은 양쪽 옆변을 똑같은 비율로 나눕니다. 왼쪽이 2 대 3으로 나뉘면 오른쪽도 2 대 3이에요. // As a result, the rung divides both sides in the same ratio. If the left is split two to three, so is the right.
$ 4 : 6 = 6 : EC  →  EC = 9 :: 왼쪽이 4와 6, 오른쪽 위가 6이라면, 4 대 6은 6 대 EC. 4 곱하기 EC는 36이니 EC는 9예요. // Say the left pieces are four and six, and the upper right is six. Four is to six as six is to E C. Four times E C is thirty-six, so it is nine.
: 이제 아주 중요한 함정이에요. 평행한 두 선분의 길이, DE와 BC를 비교할 때는 조각끼리의 비를 쓰면 안 됩니다. // Now a very important trap. When you compare the parallel segments themselves, D E and B C, you must not use the ratio of the pieces.
$ DE : BC = AD : AB = 4 : 10 :: DE는 작은 삼각형의 변, BC는 큰 삼각형의 변이잖아요. 그러니 작은 삼각형 전체 대 큰 삼각형 전체, 4 대 10이에요. 4 대 6이 아닙니다. // D E belongs to the small triangle and B C to the whole big one. So use the full sides, four to ten, not four to six.
? D와 E가 각각 변의 한가운데라면 어떻게 될까요? // What if D and E are the midpoints of the two sides?
$ MN ∥ BC,  MN = {1|2}BC :: 닮음비가 1 대 2가 되니 가운데를 이은 선분은 밑변과 평행하고 길이는 딱 절반이에요. 밑변이 14면 7이죠. // The ratio becomes one to two. So the segment joining the midpoints is parallel to the base and exactly half as long. If the base is fourteen, it is seven.
: 정리할게요. 옆변의 조각끼리만 비교하면 위 대 아래. 평행한 선분이 나오면 위 대 전체. // To sum up: for pieces along the sides, use top to bottom. When the parallel segments are involved, use top to whole.
# 무게중심
: 두꺼운 종이로 삼각형을 오려서 연필 끝에 올려 보세요. 딱 한 점에서만 떨어지지 않고 균형이 잡혀요. 그 점이 무게중심입니다. // Cut a triangle from thick card and balance it on a pencil tip. There is just one point where it does not fall. That is the centroid.
: 어떻게 찾을까요? 꼭짓점에서 맞은편 변의 한가운데로 선을 그어요. 이 선이 중선입니다. 중선은 삼각형의 넓이를 정확히 반으로 나눠요. 밑변이 반씩이고 높이는 같으니까요. // How do we find it? Draw a line from a corner to the middle of the opposite side. This is a median. It halves the area, since the two parts have equal bases and the same height.
: 중선은 세 개 그을 수 있는데, 신기하게도 세 개가 한 점에서 만납니다. 그 점이 무게중심 G예요. // There are three medians, and remarkably they all pass through one point. That is the centroid, G.
$ AG : GD = 2 : 1 :: 무게중심은 중선을 2 대 1로 나눠요. 꼭짓점 쪽이 2, 변 쪽이 1이에요. // The centroid splits each median two to one, with the longer part on the side of the corner.
: 왜 2 대 1일까요? 두 변의 가운데 점을 이으면 밑변의 절반 길이인 평행한 선분이 되죠. 그 선분과 밑변 사이에 나비 모양으로 닮은 두 삼각형이 생기는데, 비가 1 대 2예요. 그래서 중선도 그 비로 나뉩니다. // Why two to one? Join two midpoints and you get a parallel segment half as long as the base. Between it and the base are two similar triangles in a bow-tie shape, in the ratio one to two. The medians are cut in that same ratio.
$ 12 × {2|3} = 8,  12 × {1|3} = 4 :: 중선 전체가 12라면 셋으로 나눈 것 중 두 몫, 8이 AG이고 한 몫, 4가 GD예요. // If the whole median is twelve, two of its three parts make A G, which is eight. The other part, G D, is four.
? 거꾸로 GD가 5라면 중선 전체는 얼마일까요? // Backwards now: if G D is five, how long is the whole median?
$ 5 × 3 = 15 :: 한 몫이 5이고 모두 세 몫이니 15예요. AG는 10이고요. // One part is five and there are three parts, so fifteen. A G is ten.
$ △ABC ÷ 6 :: 넓이도 재미있어요. 세 중선을 모두 그으면 작은 삼각형 여섯 개가 생기는데, 모양은 달라도 넓이는 모두 똑같습니다. // The areas are fun as well. The three medians make six small triangles. Their shapes differ, but their areas are all equal.
$ △GBC = {1|3} × △ABC :: 그래서 넓이가 36인 삼각형이면 조각 하나는 6, G와 밑변이 만드는 삼각형은 조각 두 개니까 12예요. // So in a triangle of area thirty-six, each piece is six, and the triangle formed by G and the base has two pieces, twelve.
: 기억하세요. 중선은 변의 가운데로 가는 선, 무게중심은 꼭짓점 쪽부터 2 대 1. // Remember: a median goes to the middle of a side, and the centroid cuts it two to one, starting from the corner.
# 길이, 넓이, 부피의 비
: 지름이 두 배인 피자는 양도 두 배일까요? 아니에요, 무려 네 배예요. 오늘은 그 까닭을 알아봅니다. // Does a pizza twice as wide have twice as much to eat? No, it has four times as much. Let's see why.
$ 1 × 1 = 1,  2 × 2 = 4 :: 한 변이 1인 정사각형을 두 배로 키워 봐요. 가로도 두 배, 세로도 두 배. 그 안에 작은 정사각형이 네 개 들어갑니다. // Take a one by one square and double it. The width doubles and the height doubles. Four small squares now fit inside.
: 넓이는 두 방향으로 커지니까 비를 두 번 곱하는 거예요. 그래서 닮음비의 제곱이 됩니다. // Area grows in two directions, so the ratio is multiplied twice. That is why we square it.
$ 1 × 1 × 1 = 1,  2 × 2 × 2 = 8 :: 부피는 가로, 세로, 높이, 세 방향이에요. 주사위를 두 배로 키우면 작은 주사위가 여덟 개 들어가죠. 그래서 세제곱입니다. // Volume grows in three directions: length, width and height. Double a cube and eight small ones fit inside. So we cube it.
$ m : n  →  m^2 : n^2  →  m^3 : n^3 :: 길이의 비가 m 대 n이면 넓이의 비는 제곱끼리, 부피의 비는 세제곱끼리예요. // If lengths are in the ratio m to n, areas go as the squares and volumes as the cubes.
$ 2 : 5  →  4 : 25  →  8 : 125 :: 닮음비가 2 대 5라면 넓이는 4 대 25, 부피는 8 대 125입니다. // For a ratio of two to five, areas are four to twenty-five and volumes are eight to one hundred twenty-five.
? 거꾸로 넓이의 비가 9 대 16이라면 부피의 비는 얼마일까요? // Backwards: if the areas are nine to sixteen, what is the ratio of the volumes?
$ 9 : 16 = 3^2 : 4^2  →  3 : 4  →  27 : 64 :: 먼저 길이로 돌아가야 해요. 9는 3의 제곱, 16은 4의 제곱이니 길이는 3 대 4. 그다음 세제곱하면 27 대 64입니다. // Go back to lengths first. Nine is three squared and sixteen is four squared, so lengths are three to four. Then cube them: twenty-seven to sixty-four.
: 원뿔 모양 컵에 물을 높이의 절반만 채우면 물의 양은 절반이 아니에요. 물의 모양이 컵과 닮았고 비가 1 대 2니까, 부피는 1 대 8. 겨우 8분의 1입니다. // Fill a cone-shaped cup to half its height, and it is not half full. The water is similar to the cup in the ratio one to two, so the volume is one to eight. Only an eighth!
: 둘레처럼 한 줄로 재는 것은 길이의 비, 겉넓이처럼 칠하는 것은 넓이의 비, 물이나 무게처럼 채우는 것은 부피의 비예요. 무엇을 재는지 먼저 물어보세요. // Things you measure along a line, like perimeter, follow the length ratio. Things you paint follow the area ratio. Things you fill follow the volume ratio. First ask what you are measuring.`;
  W.g2u8 = `
# 피타고라스 정리
: 운동장을 가로질러 가면 모서리로 돌아가는 것보다 빠르죠. 그 지름길이 정확히 얼마인지, 재지 않고도 알려 주는 것이 피타고라스 정리예요. // Cutting across a field is shorter than walking around its corner. The Pythagorean theorem tells you exactly how long the shortcut is, without measuring it.
: 직각삼각형에만 쓸 수 있어요. 직각의 맞은편에 있는 가장 긴 변이 빗변입니다. 문제를 풀 때는 언제나 빗변부터 찾으세요. // It works only in right triangles. The longest side, across from the right angle, is the hypotenuse. Always find it first.
$ a^2 + b^2 = c^2 :: 직각을 낀 두 변을 각각 제곱해서 더하면 빗변의 제곱이 됩니다. // Square the two sides that make the right angle, add them, and you get the square of the hypotenuse.
: 정말일까요? 한 변이 a 더하기 b인 큰 정사각형 상자에 똑같은 직각삼각형 네 개를 넣는다고 상상해 보세요. 네 귀퉁이에 놓으면 가운데에 빈칸이 하나 남는데, 한 변이 c인 정사각형이에요. // Is it really true? Imagine a big square box of side a plus b, holding four identical right triangles. Put them in the four corners, and the empty space in the middle is a square of side c.
: 이제 같은 삼각형 네 개를 밀어서 두 개씩 붙여 직사각형 두 개로 만들어요. 그러면 빈칸이 두 개, 한 변이 a인 정사각형과 b인 정사각형이 됩니다. // Now slide the same four triangles into two rectangles. The empty space becomes two squares, one of side a and one of side b.
$ c^2 = a^2 + b^2 :: 상자도 같고 삼각형도 같으니 빈 곳의 넓이도 같겠죠. 그래서 c의 제곱은 a의 제곱 더하기 b의 제곱. 증명 끝이에요. // The box is the same and the triangles are the same, so the empty area must be the same. Therefore c squared equals a squared plus b squared. That is a proof!
$ 6^2 + 8^2 = 36 + 64 = 100 = 10^2 :: 두 변이 6과 8이라면 36 더하기 64는 100. 제곱해서 100이 되는 수는 10이니 빗변은 10이에요. // For sides six and eight, thirty-six plus sixty-four is a hundred. The number whose square is a hundred is ten, so the hypotenuse is ten.
? 빗변이 17이고 한 변이 8이면 다른 변은 얼마일까요? // If the hypotenuse is seventeen and one side is eight, what is the other side?
$ 17^2 − 8^2 = 289 − 64 = 225 = 15^2 :: 이번에는 더하면 안 돼요. 빗변을 이미 알고 있으니 빗변의 제곱에서 뺍니다. 289 빼기 64는 225, 그래서 15예요. // Do not add this time. We already know the hypotenuse, so subtract from its square. 289 minus 64 is 225, and that is fifteen squared.
: 답이 나오면 빗변이 정말 가장 긴지 확인하세요. 17이 15보다 길죠. 빗변을 구할 때는 더하기, 다른 변을 구할 때는 빼기입니다. // Check that the hypotenuse really is the longest: seventeen beats fifteen. Add to find the hypotenuse; subtract to find another side.
# 자주 나오는 세 수
: 옛날 이집트 사람들은 밧줄에 같은 간격으로 매듭을 묶어 3, 4, 5로 삼각형을 만들어 직각을 얻었다는 이야기가 전해져요. 정말 3, 4, 5면 직각이 될까요? // There is a story that builders in ancient Egypt used a rope with evenly spaced knots, forming a triangle of three, four and five to get a right angle. Does it really work?
$ 3^2 + 4^2 = 9 + 16 = 25 = 5^2 :: 9 더하기 16은 25. 5의 제곱과 딱 맞죠. 그래서 직각삼각형이 됩니다. // Nine plus sixteen is twenty-five, which is five squared. So yes, it makes a right triangle.
: 이렇게 세 자연수가 피타고라스 정리에 딱 맞는 경우는 흔하지 않아요. 그래서 시험에 자주 나오는 것 몇 개는 얼굴을 익혀 두면 좋습니다. // Whole numbers that fit the theorem perfectly are fairly rare. So it helps to recognize the ones that appear most often.
$ 5, 12, 13 :: 5, 12, 13. 25 더하기 144는 169, 13의 제곱이에요. // Five, twelve, thirteen: twenty-five plus 144 is 169, thirteen squared.
$ 8, 15, 17   /   7, 24, 25 :: 그리고 8, 15, 17과 7, 24, 25. 맨 뒤의 가장 큰 수가 언제나 빗변입니다. // Then eight, fifteen, seventeen, and seven, twenty-four, twenty-five. The last and largest number is always the hypotenuse.
$ 3 × 3,  4 × 3,  5 × 3  =  9, 12, 15 :: 똑같이 몇 배를 해도 돼요. 삼각형을 확대하면 닮은 모양이라 직각은 그대로니까요. 3, 4, 5를 세 배 하면 9, 12, 15입니다. // You may multiply all three by the same number. An enlarged triangle keeps its shape and its right angle. Three times three, four, five is nine, twelve, fifteen.
? 두 변이 9와 12라면 빗변은 얼마일까요? 계산하지 말고 맞혀 보세요. // If two sides are nine and twelve, what is the hypotenuse? Try to say it without calculating.
: 둘 다 3으로 나누면 3과 4. 그러니 빗변은 5의 세 배, 15예요. 제곱을 계산할 필요가 없었죠. // Divide both by three to get three and four. So the hypotenuse is three times five, fifteen. No squares needed.
$ 3^2 + 5^2 = 34 ≠ 4^2 :: 함정을 볼게요. 직각을 낀 두 변이 3과 5면 나머지는 4일까요? 아니에요. 5는 빗변일 때만 3, 4, 5가 돼요. 여기서는 9 더하기 25, 34이고, 제곱해서 34가 되는 자연수는 없습니다. // Now a trap. If the two sides at the right angle are three and five, is the third one four? No. The five must be the hypotenuse. Here nine plus twenty-five is thirty-four, and no whole number squared gives that.
: 그래서 자리를 꼭 확인하세요. 큰 수가 빗변 자리에 있는지 본 다음에 써야 합니다. // So check the positions. Use a triple only after making sure the largest number sits on the hypotenuse.
: 외우는 것은 빠르게 풀기 위한 도구일 뿐이에요. 기억나지 않으면 제곱해서 더하면 됩니다. // Memorizing is only a shortcut. If you forget, just square and add.
# 넓이로 보기
: 피타고라스 정리의 제곱을 숫자가 아니라 진짜 정사각형으로 보면 훨씬 재미있어요. 직각삼각형의 세 변에 정사각형을 하나씩 붙여 봅시다. // The theorem is more fun if you see each square as a real square. Attach one to each side of a right triangle.
$ 9 + 16 = 25 :: 변이 3, 4, 5라면 정사각형의 넓이는 9, 16, 25. 작은 두 개의 넓이를 합치면 큰 것과 꼭 같습니다. 작은 두 정사각형을 물감으로 칠하는 양과 큰 것 하나를 칠하는 양이 같은 거예요. // With sides three, four and five, the areas are nine, sixteen and twenty-five. The two small ones together equal the big one. Painting the two small squares takes as much paint as the big one.
? 두 변 위의 정사각형 넓이가 9와 16이면, 빗변 위의 정사각형 넓이는 얼마일까요? // If the squares on two sides have areas nine and sixteen, what is the area of the square on the hypotenuse?
: 그냥 더해서 25예요. 여기서 9와 16을 또 제곱하면 안 됩니다. 이미 넓이, 그러니까 제곱한 값이니까요. // Just add: twenty-five. Do not square nine and sixteen again. They are areas, so they are already squared.
$ 25  →  5 :: 빗변의 길이를 물었다면 넓이가 25인 정사각형의 한 변, 5입니다. 넓이를 묻는지 길이를 묻는지 꼭 확인하세요. // If the question asks for the length of the hypotenuse, it is the side of a square of area twenty-five: five. Check whether they want an area or a length.
: 정사각형 말고 다른 모양을 붙여도 될까요? 반원을 붙여 봅시다. // Would other shapes work? Let's try half circles.
$ {1|2}π({a|2})^2 = {π|8}a^2 :: 지름이 a인 반원의 넓이는 8분의 파이 곱하기 a의 제곱이에요. 모든 반원에 8분의 파이가 똑같이 붙어 있죠. // A half circle on diameter a has area pi over eight times a squared. The same pi over eight appears in every one.
$ {π|8}a^2 + {π|8}b^2 = {π|8}c^2 :: 그러니 피타고라스 정리의 양쪽에 8분의 파이를 곱한 것과 같아요. 작은 두 반원의 합은 큰 반원입니다. // So it is just the theorem multiplied by pi over eight. The two small half circles add up to the big one.
: 정삼각형도, 심지어 똑같이 생긴 고양이 그림도 됩니다. 세 변에 닮은 모양을 붙이기만 하면 넓이가 변의 제곱에 비례하니까요. // Equilateral triangles work too, and even matching pictures of a cat. As long as the three shapes are similar, their areas are proportional to the squares of the sides.
: 정리하면, 두 변 위의 넓이를 더하면 빗변 위의 넓이. 넓이는 더하고, 길이는 더하지 않아요. // To sum up: areas on the two sides add to the area on the hypotenuse. The areas add, not the lengths.
# 삼각형의 종류 판별
: 각도기가 없는데 삼각형에 직각이 있는지 알 수 있을까요? 세 변의 길이만 알면 됩니다. // Can you tell whether a triangle has a right angle without a protractor? You can, if you know its three sides.
: 막대 두 개를 끝에서 이어 놓고 벌린다고 상상해 보세요. 직각에서 더 벌리면 맞은편 거리가 길어지고, 오므리면 짧아지죠. 그러니까 맞은편 변의 길이가 각의 크기를 알려 줍니다. // Imagine two sticks hinged at one end. Open them past a right angle and the gap gets longer; close them and it gets shorter. So the opposite side tells us how big the angle is.
$ c^2 = a^2 + b^2  →  90° :: 가장 긴 변의 제곱이 나머지 두 변의 제곱의 합과 같으면 딱 직각이에요. // If the longest side squared equals the sum of the other two squares, the angle is exactly 90 degrees.
$ c^2 > a^2 + b^2  →  > 90° :: 가장 긴 변의 제곱이 더 크면 너무 벌어진 거예요. 둔각삼각형입니다. // If the longest side squared is greater, the sticks are opened too wide. It is obtuse.
$ c^2 < a^2 + b^2  →  < 90° :: 더 작으면 오므라든 것이니 예각삼각형이에요. // If it is smaller, they are closed up, so the triangle is acute.
? 세 변이 4, 5, 7인 삼각형은 어떤 삼각형일까요? // What kind of triangle has sides four, five and seven?
$ 7^2 = 49,  4^2 + 5^2 = 41  →  49 > 41 :: 가장 긴 변은 7, 제곱하면 49. 나머지는 16 더하기 25로 41. 49가 더 크니 둔각삼각형이에요. // The longest is seven, and its square is forty-nine. The others give sixteen plus twenty-five, forty-one. Forty-nine is greater, so it is obtuse.
: 반드시 가장 긴 변을 따로 두고 비교하세요. 다른 변으로 비교하면 언제나 예각처럼 보입니다. 가장 큰 각은 가장 긴 변의 맞은편에 있고, 우리가 궁금한 것은 가장 큰 각이니까요. // Always keep the longest side on its own. If you use another side, it always looks acute. The largest angle lies across from the longest side, and that is the one we want to know about.
$ 3 + 4 < 8 :: 그리고 그 전에 삼각형이 될 수 있는지도 봐야 해요. 3, 4, 8은 짧은 두 변을 이어도 8에 못 미치니 삼각형이 아예 만들어지지 않습니다. // First, though, check that the triangle exists. With three, four and eight, the two short sides cannot even reach across, so there is no triangle.
: 가장 긴 변의 제곱이 크면 둔각, 같으면 직각, 작으면 예각. 많이 벌어질수록 길어진다고 기억하세요. // Greater means obtuse, equal means right, smaller means acute. Remember: the wider it opens, the longer the gap.
# 직각삼각형의 수선의 길이
: 직각삼각형을 빗변이 바닥에 오도록 눕혀 놓으면 높이는 얼마일까요? 넓이를 두 번 구하는 방법으로 풀 수 있어요. // Lay a right triangle down on its hypotenuse. How tall is it? We can find out by measuring the area twice.
$ {1|2} × a × b :: 처음 세워 놓은 모습에서는 직각을 낀 두 변이 밑변과 높이예요. 그래서 넓이는 2분의 1 곱하기 a 곱하기 b. // Standing up, the two sides at the right angle are the base and height. So the area is one half times a times b.
$ {1|2} × c × h :: 눕혀 놓으면 밑변은 빗변 c, 높이는 우리가 찾는 h예요. 넓이는 2분의 1 곱하기 c 곱하기 h. // Lying down, the base is the hypotenuse c, and the height is the h we want. The area is one half times c times h.
$ a × b = c × h :: 삼각형을 눕힌다고 넓이가 달라지지는 않죠. 둘은 같아요. 양쪽의 2분의 1을 지우면, 두 변의 곱은 빗변과 높이의 곱입니다. // Laying it down does not change its area, so the two are equal. Cancel the halves: the product of the two sides equals the hypotenuse times the height.
$ 3^2 + 4^2 = 25  →  c = 5 :: 두 변이 3과 4인 삼각형으로 해 봐요. 먼저 빗변이 필요하니 피타고라스 정리로 5를 구합니다. // Try sides three and four. We need the hypotenuse first, and the theorem gives five.
$ 3 × 4 = 5 × h  →  h = {12|5} = 2.4 :: 3 곱하기 4는 5 곱하기 h. 12를 5로 나누면 2.4입니다. // Three times four equals five times h. Twelve divided by five is 2.4.
? 높이가 3이나 4보다 클 수 있을까요? // Could this height be greater than three or four?
: 없어요. h는 꼭짓점에서 빗변까지 가장 짧은 길이라서 두 변보다 반드시 짧아요. 답이 두 변보다 크게 나왔다면 어딘가 틀린 겁니다. // No. It is the shortest way from the corner to the hypotenuse, so it must be shorter than both sides. If your answer is longer, something went wrong.
: 가장 흔한 실수는 a 곱하기 b를 2로 나누고 끝내는 것이에요. 그건 높이가 아니라 넓이입니다. 나눠야 할 것은 빗변 c예요. // The usual mistake is to divide a times b by two and stop. That is the area, not the height. The number to divide by is the hypotenuse.
: 넓이는 하나, 재는 방법은 둘. 이 생각은 다른 도형 문제에서도 아주 쓸모가 많아요. // One area, two ways to measure it. That idea is useful in many other geometry problems.`;
  W.g2u9 = `
# 합의 법칙과 곱의 법칙
: 경우의 수에서 가장 많이 헷갈리는 것이 더할까, 곱할까예요. 구별하는 질문은 하나뿐입니다. 하나만 고르면 일이 끝나는가? // The hardest choice in counting is whether to add or multiply. One question settles it: is the job finished after a single choice?
: 분식집에 갔어요. 김밥이 세 종류, 라면이 네 종류 있습니다. 배가 별로 안 고파서 하나만 먹으려고 해요. // You are at a snack bar with three kinds of rice rolls and four kinds of noodles. You are not very hungry, so you will order just one thing.
$ 3 + 4 = 7 :: 김밥 중 하나를 고르거나, 라면 중 하나를 고르면 끝이죠. 메뉴판에 있는 것이 모두 일곱 개니까 7가지예요. 또는이면 더하기. // Pick one roll or one noodle dish, and you are finished. There are seven items on the menu, so seven ways. Or means add.
: 이번에는 배가 고파서 김밥 하나와 라면 하나를 모두 먹으려고 해요. 김밥만 골라서는 주문이 끝나지 않죠. // Now you are hungry and want one roll and one noodle dish. Choosing the roll alone does not finish the order.
$ 3 × 4 = 12 :: 첫 번째 김밥에 라면 네 가지, 두 번째 김밥에도 네 가지, 세 번째에도 네 가지. 네 개씩 세 묶음이니 12가지입니다. 그리고이면 곱하기. // The first roll goes with four noodles, the second with four, and the third with four. Three groups of four make twelve. And means multiply.
? 윗옷이 네 벌, 바지가 세 벌이면 옷을 입는 방법은 몇 가지일까요? // With four shirts and three pairs of pants, how many outfits can you make?
$ 4 × 3 = 12 :: 윗옷만 입고 나갈 수는 없죠. 둘 다 골라야 끝나니 곱해서 12가지예요. // You cannot go out in only a shirt. Both choices are needed, so multiply: twelve.
: 더할 때는 조심할 점이 있어요. 겹치는 것이 있으면 두 번 세게 됩니다. 1부터 10까지에서 2의 배수 또는 3의 배수를 셀 때를 보세요. // Take care when adding: anything that belongs to both gets counted twice. Count the multiples of two or three from one to ten.
$ 5 + 3 − 1 = 7 :: 2의 배수가 다섯 개, 3의 배수가 세 개. 그런데 6은 양쪽에 모두 있으니 한 번 빼서 7개예요. // There are five multiples of two and three of three. But six is in both lists, so take away one: seven.
: 하나만 하면 끝나면 더하기, 둘 다 해야 끝나면 곱하기. 이 질문을 늘 먼저 하세요. // One choice finishes it, add. Both are needed, multiply. Always ask that first.
# 줄 세우기
: 친구 네 명이 사진을 찍으려고 한 줄로 서요. 서는 방법이 몇 가지나 될까요? 네다섯 가지? 생각보다 훨씬 많습니다. // Four friends line up for a photo. How many different line-ups are there? Four or five? Many more than you think.
: 자리에 의자를 네 개 놓았다고 생각하고, 의자마다 앉을 사람을 정해 봐요. // Imagine four chairs in a row, and decide who sits in each one.
$ 4 × 3 × 2 × 1 = 24 :: 첫 의자에는 네 명 중 누구나 앉을 수 있어요. 한 명이 앉았으니 둘째는 세 명 중 하나, 셋째는 두 명 중 하나, 마지막은 남은 한 명. 모두 정해야 끝나니까 곱해서 24가지예요. // Any of four can take the first chair. One is seated, so three are left for the second, two for the third, and one for the last. All must be filled, so multiply: twenty-four.
: 왜 네 번 모두 4를 곱하지 않을까요? 한 사람이 두 자리에 앉을 수는 없으니까요. 그래서 하나씩 줄어듭니다. // Why not four every time? Because one person cannot sit in two chairs. So the number drops by one each time.
$ 5 × 4 × 3 = 60 :: 다섯 명 중에서 세 명만 세운다면 의자가 세 개예요. 5부터 세 번만 곱해서 60가지. 끝까지 1까지 곱하는 것이 아니라 의자 수만큼만 곱해요. // If only three of five people line up, there are three chairs. Multiply just three numbers, starting from five: sixty. Go only as far as there are chairs.
? 네 명 A, B, C, D 중에서 A와 B가 꼭 이웃해야 한다면 어떻게 셀까요? // Among A, B, C and D, what if A and B must stand next to each other?
: A와 B를 끈으로 묶어 한 사람처럼 생각해요. 그러면 줄을 서는 것은 묶음, C, D, 이렇게 셋입니다. // Tie A and B together and treat them as one person. Now three things line up: the bundle, C and D.
$ (3 × 2 × 1) × 2 = 12 :: 셋을 세우는 방법은 6가지. 그런데 묶음 안에서도 A가 앞이거나 B가 앞일 수 있죠. 그래서 2를 더 곱해 12가지예요. // Three things can line up in six ways. But inside the bundle, either A or B may be in front. So multiply by two more: twelve.
: 마지막에 2를 곱하는 것을 정말 많이 잊어요. 묶었으면 묶음 안도 세어 준다, 꼭 기억하세요. // Many people forget that last two. If you tie them together, count inside the bundle as well.
: 자리가 정해진 사람이 있으면 그 사람을 먼저 앉히고 나머지만 세면 됩니다. 까다로운 조건부터 처리하는 것이 요령이에요. // If someone has a fixed place, seat that person first and count the rest. Deal with the fussy conditions first.
# 대표 뽑기
: 여섯 명 중에서 회장과 부회장을 뽑는 것과, 그냥 청소 당번 두 명을 뽑는 것. 둘 다 두 명을 뽑지만 경우의 수가 달라요. 왜 그럴까요? // From six people, choose a president and a vice-president. Or simply choose two people for clean-up. Both pick two, yet the counts are different. Why?
$ 6 × 5 = 30 :: 회장부터 생각해요. 회장은 여섯 명 중 하나, 부회장은 남은 다섯 명 중 하나. 곱해서 30가지입니다. // Start with the president: one of six. Then the vice-president: one of the remaining five. Multiply to get thirty.
: 여기서 민수가 회장이고 지수가 부회장인 것과, 지수가 회장이고 민수가 부회장인 것은 다른 결과예요. 맡은 일이 다르니까요. 그래서 둘 다 셉니다. // Here, Alex as president with Sam as vice is a different result from Sam as president with Alex as vice. The jobs differ, so both are counted.
: 그런데 청소 당번은 어떨까요? 민수와 지수, 지수와 민수. 이름을 부르는 순서만 다르지 똑같은 두 사람이죠. // But for clean-up duty? Alex and Sam, or Sam and Alex: only the order of calling changes. It is the same pair.
$ {6 × 5|2} = 15 :: 그래서 30가지 안에는 같은 짝이 두 번씩 들어 있어요. 2로 나누면 진짜 개수, 15가지입니다. // So among those thirty, each pair appears twice. Divide by two for the true count: fifteen.
? 다섯 명이 서로 한 번씩 모두 악수를 하면 악수는 모두 몇 번일까요? // If five people all shake hands with each other once, how many handshakes are there?
$ {5 × 4|2} = 10 :: 악수는 두 사람을 뽑는 것과 같아요. 내가 너와 하는 악수와 네가 나와 하는 악수는 같은 악수니까 2로 나누어 10번입니다. // A handshake is a choice of two people. Me shaking yours and you shaking mine are the same handshake, so divide by two: ten.
$ {5 × 4 × 3|3 × 2 × 1} = 10 :: 똑같은 자격으로 세 명을 뽑을 때는 2가 아니라 6으로 나눠요. 세 사람을 줄 세우는 방법이 여섯 가지라서, 같은 조가 여섯 번씩 세어졌거든요. // For three equal members, divide by six, not two. Three people can be ordered in six ways, so each group was counted six times.
: 스스로 물어보세요. 뽑힌 두 사람의 자리를 바꾸면 다른 결과인가? 다르면 그대로, 같으면 나눈다. // Ask yourself: if the chosen two swap places, is the result different? If so, leave it. If not, divide.
# 확률의 성질
: 내일 비가 올 확률이 30퍼센트라는 말, 자주 듣죠. 확률은 어떤 일이 얼마나 일어날 것 같은지를 0에서 1 사이의 수로 나타낸 거예요. // You often hear that there is a 30 percent chance of rain. A probability is a number from zero to one that says how likely something is.
$ {그 일이 일어나는 경우의 수|모든 경우의 수} || {number of ways it happens|number of all outcomes} :: 모든 경우가 똑같이 일어날 것 같을 때, 확률은 전체 중에서 원하는 경우가 차지하는 몫이에요. // When all outcomes are equally likely, a probability is the share of the outcomes that you want.
$ {3|6} = {1|2} :: 주사위에서 짝수가 나올 확률은 여섯 가지 중 2, 4, 6 세 가지니까 2분의 1입니다. // For an even number on a die, three of six outcomes work: two, four and six. So it is one half.
$ 0 ≤ P ≤ 1 :: 확률은 0보다 작을 수도, 1보다 클 수도 없어요. 몫이 전체보다 클 수는 없으니까요. 주사위에서 7이 나올 확률은 0, 6 이하가 나올 확률은 1이죠. // It cannot be below zero or above one, since a share cannot be larger than the whole. Rolling a seven has probability zero; rolling six or less has probability one.
: 그래서 답이 6분의 7처럼 나왔다면 다시 볼 필요도 없이 틀린 거예요. 좋은 검산 방법이죠. // So if you get seven sixths, you know at once that it is wrong. A handy check.
$ P(✗) = 1 − P(○) :: 일어나거나 일어나지 않거나, 둘 중 하나는 반드시 생기죠. 그래서 둘을 더하면 1이에요. 비가 올 확률이 0.3이면 오지 않을 확률은 0.7입니다. // Either it happens or it does not, so the two add up to one. If the chance of rain is 0.3, the chance of no rain is 0.7.
? 동전 세 개를 던질 때 적어도 하나가 앞면일 확률은 얼마일까요? // Toss three coins. What is the probability of at least one head?
: 적어도 하나는 하나, 둘, 셋을 모두 세야 해서 복잡해요. 그럴 때는 반대를 생각하세요. 반대는 하나도 앞면이 아닌 것, 즉 모두 뒷면이에요. // At least one covers one, two or three heads, which is a lot to count. So think of the opposite: no heads at all, all tails.
$ 1 − {1|8} = {7|8} :: 전체는 2 곱하기 2 곱하기 2로 여덟 가지, 모두 뒷면은 한 가지. 1에서 8분의 1을 빼면 8분의 7입니다. // There are two times two times two, eight outcomes, and only one is all tails. One minus one eighth is seven eighths.
: 적어도라는 말이 보이면 1에서 빼기. 이 한 줄이 계산을 아주 많이 줄여 줘요. // When you see at least one, subtract from one. That single habit saves a great deal of work.
# 연속하여 뽑기
: 주머니에 빨간 공 세 개와 파란 공 두 개가 있어요. 하나를 꺼내고 또 하나를 꺼냅니다. 첫 번째 공을 다시 넣느냐 마느냐에 따라 답이 달라져요. // A bag holds three red balls and two blue ones. Take one out, then another. The answer depends on whether you put the first one back.
$ {3|5} :: 첫 번째가 빨강일 확률은 다섯 개 중 세 개, 5분의 3이에요. 여기까지는 똑같습니다. // The chance that the first is red is three out of five. That part is the same either way.
$ {3|5} × {3|5} = {9|25} :: 다시 넣으면 주머니는 처음과 똑같아져요. 그래서 두 번째도 5분의 3. 둘 다 일어나야 하니 곱해서 25분의 9입니다. // Put it back, and the bag is just as before. So the second is three fifths too. Both must happen, so multiply: nine twenty-fifths.
? 다시 넣지 않으면 두 번째 확률은 어떻게 될까요? 빨간 공을 이미 하나 꺼냈어요. // If we do not put it back, what happens to the second probability? One red ball is already gone.
$ {2|4} :: 남은 공은 네 개, 그중 빨강은 두 개예요. 전체도 하나 줄고 빨강도 하나 줄었습니다. 두 수를 모두 줄여야 해요. // Four balls are left, and two of them are red. The total dropped by one and so did the reds. Both numbers must change.
$ {3|5} × {2|4} = {3|10} :: 5분의 3 곱하기 4분의 2, 약분하면 10분의 3이에요. 다시 넣을 때보다 조금 작죠. 빨간 공이 줄었으니 당연합니다. // Three fifths times two fourths reduces to three tenths. A little less than before, which makes sense with fewer red balls.
: 이번에는 하나는 빨강, 하나는 파랑일 확률이에요. 길이 두 개 있어요. 빨강 다음 파랑, 파랑 다음 빨강. // Now, one red and one blue. There are two paths: red then blue, or blue then red.
$ {3|5} × {2|4} + {2|5} × {3|4} = {6|20} + {6|20} = {3|5} :: 길을 따라가면서는 곱하고, 서로 다른 길끼리는 더해요. 20분의 6이 두 개니까 20분의 12, 5분의 3입니다. 한쪽 길만 세는 실수를 조심하세요. // Multiply along a path and add different paths. Two lots of six twentieths make twelve twentieths, three fifths. Do not forget the second path.
: 뽑기에서 먼저 뽑는 것이 유리할까요? 계산해 보면 넣지 않고 뽑아도 두 번째 사람이 빨강을 뽑을 확률은 똑같이 5분의 3이에요. // Is it better to draw first? If you work it out, the second person's chance of red is also three fifths, even without replacement.
$ {3|5} × {2|4} + {2|5} × {3|4} = {6|20} + {6|20} = {3|5} :: 첫 사람이 빨강일 때와 파랑일 때를 나누어 더하면 됩니다. 순서는 공평했네요. // Split it into two cases, first person red or first person blue, and add. So the order was fair after all.
: 정리할게요. 넣으면 그대로, 넣지 않으면 두 수 모두 줄이기. 길을 따라 곱하고, 길끼리 더하기. // To sum up: put back, nothing changes; keep it out, reduce both numbers. Multiply along paths, add between paths.`;
})(typeof window !== 'undefined' ? window : globalThis);
