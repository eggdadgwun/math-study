/* 서술형 연습 10문제 (중2 6~9단원) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@g2u6
= 이등변삼각형의 각 // Angles in an isosceles triangle
A △ABC에서 AB = AC이고 ∠A = 36°입니다. ∠B의 이등분선이 AC와 만나는 점을 D라 할 때 ∠BDC를 구하고, BC와 길이가 같은 선분을 모두 찾으세요. // In △ABC, AB = AC and ∠A = 36°. The bisector of ∠B meets AC at D. Find ∠BDC, and find every segment as long as BC.
+ ∠B = ∠C = (180 − 36) ÷ 2 = 72°
+ ∠DBC = 72 ÷ 2 = 36°
+ ∠BDC = 180 − 36 − 72 = 72°
+ 두 밑각이 72°이므로 BD = BC // Two angles of 72° give BD = BC
+ ∠A = ∠ABD = 36°이므로 AD = BD, 답은 BD와 AD // ∠A = ∠ABD = 36° gives AD = BD, so the answer is BD and AD
= 평행사변형의 대각선 // Diagonals of a parallelogram
A 평행사변형 ABCD의 두 대각선이 점 O에서 만납니다. AO = 3x − 1, CO = x + 7, BD = 22일 때 x, AC, DO의 길이를 구하세요. // The diagonals of parallelogram ABCD meet at O. AO = 3x − 1, CO = x + 7 and BD = 22. Find x, AC and DO.
~ qd; par; ; ; ; ; ; ; A,B,C,D; 02
+ 대각선은 서로를 이등분하므로 3x − 1 = x + 7 // The diagonals bisect each other: 3x − 1 = x + 7
+ x = 4
+ AO = 11이므로 AC = 22 // AO = 11, so AC = 22
+ DO = 22 ÷ 2 = 11
= 정사각형은 마름모일까 // Is a square a rhombus?
C “모든 정사각형은 마름모이지만 모든 마름모가 정사각형은 아니다.”가 맞는 까닭을 정의와 성질을 써서 설명하세요. 마름모가 정사각형이 되려면 무엇이 더 필요한지도 쓰세요. // Use definitions and properties to explain why “every square is a rhombus, but not every rhombus is a square” is true. What extra condition makes a rhombus a square?
+ 마름모는 네 변의 길이가 같은 사각형 // A rhombus has four equal sides
+ 정사각형도 네 변이 같으므로 마름모 // A square also has four equal sides, so it is a rhombus
+ 마름모는 각이 60°, 120°일 수도 있어 정사각형이 아닐 수 있음 // A rhombus may have angles of 60° and 120°, so it need not be a square
+ 한 각이 90°이거나 두 대각선의 길이가 같으면 정사각형 // It becomes a square if one angle is 90° or its diagonals are equal
= 외심 찾기 // Finding the circumcentre
A 직각삼각형 ABC에서 ∠B = 90°, AC = 20 cm이고 M은 AC의 중점입니다. ∠A = 32°일 때 BM의 길이와 ∠MBC의 크기를 구하세요. // In right triangle ABC, ∠B = 90°, AC = 20 cm and M is the midpoint of AC. If ∠A = 32°, find BM and ∠MBC.
+ 직각삼각형의 외심은 빗변의 중점이므로 MA = MB = MC // The circumcentre of a right triangle is the midpoint of the hypotenuse: MA = MB = MC
+ BM = 20 ÷ 2 = 10 cm
+ ∠MBA = ∠A = 32°
+ ∠MBC = 90 − 32 = 58°
= 대각선에 내린 두 수선 // Two perpendiculars to a diagonal
T 평행사변형 ABCD의 두 꼭짓점 A와 C에서 대각선 BD에 내린 수선의 발을 E, F라 합니다. AECF가 평행사변형임을 보이세요. // In parallelogram ABCD, perpendiculars from A and C meet diagonal BD at E and F. Show that AECF is a parallelogram.
+ ∠AEB = ∠CFD = 90°, AB = CD
+ AB와 CD가 평행하므로 엇각 ∠ABE = ∠CDF // AB is parallel to CD, so ∠ABE = ∠CDF
+ 빗변과 한 예각이 같은 직각삼각형이므로 △ABE와 △CDF는 합동, AE = CF // The right triangles match in hypotenuse and an acute angle, so △ABE and △CDF are congruent and AE = CF
+ AE와 CF는 모두 BD에 수직이라 평행 // AE and CF are both perpendicular to BD, so they are parallel
+ 한 쌍의 대변이 평행하고 길이가 같으므로 평행사변형 // One pair of sides is parallel and equal, so AECF is a parallelogram
= 중점을 이은 사각형 // Joining the midpoints
C 아무 사각형이나 그려 네 변의 중점을 차례로 이으면 늘 평행사변형이 됩니다. 대각선을 하나 그어 까닭을 설명하세요. // Join the midpoints of the sides of any quadrilateral in order and you always get a parallelogram. Draw one diagonal and explain why.
+ 대각선은 사각형을 두 삼각형으로 나눔 // The diagonal splits it into two triangles
+ 삼각형의 두 변의 중점을 이은 선분은 나머지 변과 평행하고 길이는 반 // The segment joining two midpoints in a triangle is parallel to the third side and half as long
+ 두 삼각형 모두 나머지 변이 같은 대각선 // Both triangles share the diagonal as third side
+ 마주 보는 두 변이 평행하고 길이가 같으므로 평행사변형 // So two opposite sides are parallel and equal: a parallelogram
= 넓이가 같은 삼각형 // Triangles with equal areas
A 평행사변형 ABCD의 넓이는 60 cm²입니다. 변 BC 위의 점 P가 BP : PC = 2 : 3일 때 △ABP와 △APD의 넓이를 구하세요. // Parallelogram ABCD has area 60 cm². P is on BC with BP : PC = 2 : 3. Find the areas of △ABP and △APD.
+ △ABC는 평행사변형의 반이므로 30 cm² // △ABC is half the parallelogram: 30 cm²
+ △ABP는 △ABC의 {2|5}: 30 × {2|5} = 12 cm² // △ABP is {2|5} of △ABC: 30 × {2|5} = 12 cm²
+ △APD는 밑변 AD와 높이가 평행사변형과 같음 // △APD has the same base AD and height as the parallelogram
+ 60 ÷ 2 = 30 cm²
= 내심과 각 // The incentre and an angle
T △ABC의 내심을 I라 합니다. ∠BIC = 90° + {1|2}∠A임을 보이고, ∠BIC = 118°일 때 ∠A를 구하세요. // I is the incentre of △ABC. Show that ∠BIC = 90° + {1|2}∠A, then find ∠A when ∠BIC = 118°.
+ 내심은 각의 이등분선의 교점: ∠IBC = {1|2}∠B, ∠ICB = {1|2}∠C // The incentre lies on the angle bisectors: ∠IBC = {1|2}∠B and ∠ICB = {1|2}∠C
+ ∠BIC = 180° − {1|2}(∠B + ∠C)
+ ∠B + ∠C = 180° − ∠A를 넣으면 90° + {1|2}∠A // Put in ∠B + ∠C = 180° − ∠A to get 90° + {1|2}∠A
+ 118 = 90 + {1|2}∠A에서 ∠A = 56° // 118 = 90 + {1|2}∠A gives ∠A = 56°
= 우물의 위치 // Where to dig the well
R 세 집 A, B, C가 삼각형을 이룹니다. 우물을 하나 파려고 합니다. // Three houses A, B and C form a triangle. One well is to be dug.
?A 세 집에서 거리가 같은 점을 찾는 방법을 쓰고, 이 점의 이름을 말하세요. ∠A = 65°일 때 그 점 O에 대해 ∠BOC를 구하세요. // Describe how to find the point equally far from all three houses, and name it. If ∠A = 65°, find ∠BOC for this point O.
+ 두 변의 수직이등분선을 그어 만나는 점 // Draw the perpendicular bisectors of two sides; they meet at the point
+ 그 점은 외심 // It is the circumcentre
+ ∠BOC = 2 × 65 = 130°
?T 삼각형이 ∠A = 100°인 둔각삼각형이면 외심은 어디에 있을까요? 그때 ∠OBC를 구하세요. // If ∠A = 100°, where is the circumcentre? Find ∠OBC in that case.
+ 둔각삼각형의 외심은 삼각형의 바깥에 있음 // For an obtuse triangle it lies outside the triangle
+ △OAB와 △OAC는 이등변삼각형이고 ∠OAB + ∠OAC = 100° // △OAB and △OAC are isosceles, and ∠OAB + ∠OAC = 100°
+ ∠BOC = (180 − 2∠OAB) + (180 − 2∠OAC) = 360 − 200 = 160°
+ ∠OBC = (180 − 160) ÷ 2 = 10°
?C 우물을 외심에 파는 것과 내심에 파는 것이 각각 어떤 뜻에서 공평한지 설명하세요. 세 변은 길이라고 합니다. // The sides of the triangle are roads. Explain in what sense the circumcentre is fair and in what sense the incentre is fair.
+ 외심은 세 집(꼭짓점)에서 거리가 같음 // The circumcentre is equally far from the three houses
+ 내심은 세 길(변)에서 거리가 같음 // The incentre is equally far from the three roads
+ 집에서 걸어가는지, 길에서 관을 잇는지에 따라 고름 // The choice depends on whether you walk from the houses or connect from the roads
= 사각형 액자 만들기 // Building a picture frame
R 막대 네 개로 액자 틀을 만듭니다. 마주 보는 막대끼리 길이가 같습니다. // A picture frame is made from four strips. Opposite strips are equal in length.
?A 긴 막대가 (2x + 9) cm와 (4x − 7) cm, 짧은 막대가 (x + 12) cm입니다. 틀의 둘레를 구하세요. // The long strips are (2x + 9) cm and (4x − 7) cm and the short ones are (x + 12) cm. Find the perimeter of the frame.
+ 2x + 9 = 4x − 7에서 x = 8 // 2x + 9 = 4x − 7 gives x = 8
+ 긴 막대 25 cm, 짧은 막대 20 cm // Long strips 25 cm, short strips 20 cm
+ 2 × (25 + 20) = 90 cm
?T 틀의 한 각이 98°로 틀어졌습니다. 나머지 각을 모두 구하고, 두 대각선 중 어느 쪽이 더 긴지 까닭과 함께 쓰세요. // The frame has slipped so that one angle is 98°. Find the other angles, and say with a reason which diagonal is longer.
+ 마주 보는 변이 같으므로 평행사변형 // Opposite sides are equal, so it is a parallelogram
+ 마주 보는 각은 98°, 이웃한 각은 180 − 98 = 82° // The opposite angle is 98°, and the neighbours are 180 − 98 = 82°
+ 두 변의 길이가 같으면 끼인각이 클수록 마주 보는 선분이 긺 // With the same two sides, a larger angle between them gives a longer opposite side
+ 98°와 마주 보는 대각선이 더 긺 // The diagonal opposite the 98° angle is longer
?C 줄자만 가지고 틀이 직사각형인지 확인하는 방법과 까닭을 설명하세요. // Explain how to check that the frame is a rectangle using only a tape measure, and why it works.
+ 두 대각선의 길이를 잼 // Measure both diagonals
+ 평행사변형의 두 대각선이 같으면 SSS 합동으로 이웃한 두 각이 같음 // If a parallelogram has equal diagonals, SSS makes two neighbouring angles equal
+ 이웃한 각의 합이 180°이므로 모두 90° // Neighbouring angles add to 180°, so each is 90°
@g2u7
= 거울로 높이 재기 // Measuring height with a mirror
A 나무에서 9 m 떨어진 바닥에 거울을 놓고 거울에서 1.5 m 떨어져 섰더니 나무 꼭대기가 거울에 보였습니다. 눈높이는 1.6 m입니다. 나무의 높이를 구하고 두 삼각형이 닮은 까닭을 쓰세요. // A mirror lies on the ground 9 m from a tree. Standing 1.5 m from the mirror, you see the treetop in it. Your eyes are 1.6 m above the ground. Find the height of the tree and say why the triangles are similar.
+ 거울에서 들어오는 각과 나가는 각이 같음 // Light leaves the mirror at the same angle as it arrives
+ 둘 다 직각이 있으므로 AA 닮음 // Both triangles have a right angle, so they are similar by AA
+ {h|1.6} = {9|1.5} = 6
+ h = 1.6 × 6 = 9.6 m
= 평행선과 선분의 비 // Parallel lines and ratios
A △ABC에서 변 AB 위의 D, 변 AC 위의 E에 대해 DE와 BC가 평행합니다. AD = 6, DB = 4, DE = 9, AC = 15일 때 BC와 AE의 길이를 구하세요. // In △ABC, D is on AB, E is on AC and DE is parallel to BC. AD = 6, DB = 4, DE = 9 and AC = 15. Find BC and AE.
~ gr; -1,16,-1,10; =; !; G0,0,15,0; G0,0,3,9; G15,0,3,9; G1.2,3.6,10.2,3.6; p0,0,B; p15,0,C; p3,9,A; p1.2,3.6,D; p10.2,3.6,E
+ △ADE와 △ABC는 닮음, 닮음비 6 : 10 = 3 : 5 // △ADE and △ABC are similar with ratio 6 : 10 = 3 : 5
+ 9 : BC = 3 : 5에서 BC = 15 // 9 : BC = 3 : 5 gives BC = 15
+ AE : 15 = 3 : 5에서 AE = 9 // AE : 15 = 3 : 5 gives AE = 9
= 닮음 조건 고르기 // Which similarity condition?
C 두 삼각형이 닮았음을 보이는 세 가지 방법(SSS, SAS, AA)을 설명하고, 세 변이 4, 6, 8인 삼각형과 6, 9, 12인 삼각형이 닮았는지 알맞은 방법으로 판단하세요. // Describe the three ways (SSS, SAS, AA) to show that triangles are similar. Then use one to decide whether triangles with sides 4, 6, 8 and 6, 9, 12 are similar.
+ SSS: 세 쌍의 변의 비가 같음 // SSS: three pairs of sides in the same ratio
+ SAS: 두 쌍의 변의 비가 같고 끼인각이 같음 // SAS: two pairs of sides in the same ratio with equal angles between them
+ AA: 두 쌍의 각이 같음 // AA: two pairs of equal angles
+ 4 : 6 = 6 : 9 = 8 : 12 = 2 : 3이므로 SSS 닮음 // 4 : 6 = 6 : 9 = 8 : 12 = 2 : 3, so similar by SSS
= 지도 위의 공원 // A park on a map
A 축척이 1 : 5000인 지도에서 직사각형 공원은 가로 6 cm, 세로 4 cm입니다. 실제 둘레(m)와 넓이(m²)를 구하세요. // On a map with scale 1 : 5000, a rectangular park is 6 cm by 4 cm. Find its real perimeter in metres and area in square metres.
~ rc; 6; 4
+ 6 × 5000 = 30000 cm → 300 m, 4 × 5000 = 20000 cm → 200 m
+ 둘레 2 × (300 + 200) = 1000 m // Perimeter: 2 × (300 + 200) = 1000 m
+ 넓이 300 × 200 = 60000 m² // Area: 300 × 200 = 60000 m²
= 무게중심과 넓이 // The centroid and area
T △ABC에서 중선 AM과 BN이 점 G에서 만납니다. △ABC의 넓이가 54 cm²일 때 △GBM과 △GNM의 넓이를 구하세요. // In △ABC, medians AM and BN meet at G. The area of △ABC is 54 cm². Find the areas of △GBM and △GNM.
~ gr; -1,13,-1,10; !; G0,0,12,0; G0,0,4,9; G12,0,4,9; G4,9,6,0; G0,0,8,4.5; p0,0,B; p12,0,C; p4,9,A; p6,0,M; p8,4.5,N; p5.333,3,G
+ G는 무게중심이므로 AG : GM = 2 : 1, BG : GN = 2 : 1 // G is the centroid: AG : GM = 2 : 1 and BG : GN = 2 : 1
+ △ABM = 54 ÷ 2 = 27 cm²
+ △GBM = 27 × {1|3} = 9 cm²
+ △GNM과 △GBM은 높이가 같고 밑변의 비가 GN : BG = 1 : 2 // △GNM and △GBM share a height, with bases GN : BG = 1 : 2
+ △GNM = 9 ÷ 2 = 4.5 cm²
= 두 배로 키운 조각상 // Doubling a statue
C 조각가가 작은 조각상을 모든 길이가 2배가 되게 다시 만듭니다. “재료도 페인트도 2배면 돼.”라는 말이 틀린 까닭을 설명하세요. 작은 조각상에 재료 3 kg, 페인트 0.5 L가 들었다면 큰 것에는 얼마나 들까요? // A sculptor remakes a small statue with every length doubled. Explain why “we need twice the material and twice the paint” is wrong. If the small one used 3 kg of material and 0.5 L of paint, how much does the large one need?
+ 넓이는 2^2 = 4배, 부피는 2^3 = 8배가 됨 // Area becomes 2^2 = 4 times and volume 2^3 = 8 times as large
+ 페인트는 겉넓이에 따라 0.5 × 4 = 2 L // Paint follows surface area: 0.5 × 4 = 2 L
+ 재료는 부피에 따라 3 × 8 = 24 kg // Material follows volume: 3 × 8 = 24 kg
+ 가로, 세로, 높이가 저마다 2배가 되기 때문 // This is because length, width and height all double
= 원뿔 그릇의 물 // Water in a cone
A 높이 12 cm인 원뿔 모양 그릇에 물을 9 cm 높이까지 넣었습니다. 가득 채우면 320 mL일 때 지금 들어 있는 물은 몇 mL이고, 더 넣어야 할 물은 몇 mL일까요? // A cone-shaped cup 12 cm deep holds 320 mL when full. Water fills it to a depth of 9 cm. How many mL are in it now, and how much more fills it?
+ 물과 그릇은 닮음, 닮음비 9 : 12 = 3 : 4 // The water and the cup are similar with ratio 9 : 12 = 3 : 4
+ 부피의 비 3^3 : 4^3 = 27 : 64 // Volume ratio 3^3 : 4^3 = 27 : 64
+ 320 × {27|64} = 135 mL
+ 320 − 135 = 185 mL
= 직각삼각형 속의 정사각형 // A square inside a right triangle
T 직각을 낀 두 변이 6 cm, 12 cm인 직각삼각형에, 한 꼭짓점이 직각에 놓이고 마주 보는 꼭짓점이 빗변 위에 있는 정사각형을 그렸습니다. 한 변의 길이를 구하고, 정사각형이 삼각형 넓이의 얼마인지 구하세요. // A right triangle has legs 6 cm and 12 cm. A square has one corner at the right angle and the opposite corner on the hypotenuse. Find its side, and the fraction of the triangle it covers.
~ gr; -1,13,-1,7; =; !; G0,0,12,0; G0,0,0,6; G0,6,12,0; G4,0,4,4; G0,4,4,4
+ 한 변을 x라 하면 위의 작은 삼각형의 변은 6 − x와 x // Let the side be x; the small triangle at the top has legs 6 − x and x
+ 전체와 닮음: {6 − x|x} = {6|12} // It is similar to the whole: {6 − x|x} = {6|12}
+ 12 − 2x = x에서 x = 4 cm // 12 − 2x = x gives x = 4 cm
+ 16 ÷ 36 = {4|9}
= 그림자 놀이 // Shadow puppets
R 전등에서 40 cm 떨어진 곳에 높이 15 cm인 인형을 세우고, 전등에서 2 m 떨어진 벽에 그림자를 만듭니다. // A 15 cm puppet stands 40 cm from a lamp. Its shadow falls on a wall 2 m from the lamp.
~ gr; -10,225,-16,85; !; G0,0,200,75; G40,0,40,15; G200,0,200,75; G0,0,200,0; p0,0; x40; x200; t42,6,15; t202,38,?
?A 그림자의 높이를 구하세요. // Find the height of the shadow.
+ 전등에서의 거리의 비 40 : 200 = 1 : 5 // Distances from the lamp: 40 : 200 = 1 : 5
+ 두 삼각형은 닮음 // The two triangles are similar
+ 15 × 5 = 75 cm
?T 그림자가 높이 1.2 m가 되게 하려면 인형을 전등에서 몇 cm 떨어진 곳에 세워야 할까요? 그때 그림자의 넓이는 인형의 넓이의 몇 배일까요? // How far from the lamp must the puppet stand to make a shadow 1.2 m high? How many times the puppet’s area is the shadow then?
+ 120 ÷ 15 = 8배 // 120 ÷ 15 = 8 times as tall
+ 거리는 200 ÷ 8 = 25 cm // Distance: 200 ÷ 8 = 25 cm
+ 넓이는 8^2 = 64배 // Area: 8^2 = 64 times
?C 인형을 전등에 가까이 하면 그림자가 커지는 까닭을 닮음비로 설명하세요. // Use the ratio of similarity to explain why moving the puppet towards the lamp makes the shadow larger.
+ 그림자의 배율은 200 ÷ (인형까지의 거리) // The enlargement is 200 ÷ (distance to the puppet)
+ 나누는 수가 작아질수록 배율이 커짐 // Dividing by a smaller number gives a larger scale
+ 벽에 붙이면 배율이 1이 되어 실제 크기와 같음 // At the wall the scale is 1, so the shadow is life-size
= 종이의 비밀 // The secret of A4 paper
R A3 종이를 반으로 접으면 A4가 되고, 두 종이는 닮은꼴입니다. A4의 짧은 변을 1, 긴 변을 k라 합니다. // Folding A3 paper in half gives A4, and the two sheets are similar. Let A4 have short side 1 and long side k.
~ rc; k; 1; ; 1.414,1
?A A3의 두 변의 길이를 k로 나타내고, 닮음을 써서 k^2 = 2임을 보이세요. // Write the sides of A3 in terms of k, and use similarity to show that k^2 = 2.
+ A3의 짧은 변은 k, 긴 변은 2 // A3 has short side k and long side 2
+ 닮음이므로 1 : k = k : 2 // Similar shapes: 1 : k = k : 2
+ k^2 = 2
?T A4 한 장의 넓이가 624 cm²일 때 A3 한 장과 A5(A4의 반) 한 장의 넓이를 구하고, A3를 A4로 줄여 복사할 때 길이는 몇 %가 되는지 구하세요. k ≈ 1.414로 계산합니다. // One sheet of A4 has area 624 cm². Find the areas of A3 and A5 (half of A4). When A3 is reduced to A4 on a copier, what percent are the lengths? Use k ≈ 1.414.
+ A3는 624 × 2 = 1248 cm² // A3: 624 × 2 = 1248 cm²
+ A5는 624 ÷ 2 = 312 cm² // A5: 624 ÷ 2 = 312 cm²
+ 길이의 비는 1 : k이고 1 ÷ 1.414 ≈ 0.707 // Lengths are in the ratio 1 : k, and 1 ÷ 1.414 ≈ 0.707
+ 약 71% // About 71%
?C 넓이가 반이 되는데 길이는 왜 50%가 아니라 71%가 되는지 설명하세요. // Explain why halving the area gives lengths of about 71%, not 50%.
+ 넓이의 비는 길이의 비의 제곱 // The area ratio is the square of the length ratio
+ 길이가 50%이면 넓이는 0.5^2 = 0.25로 4분의 1 // With 50% lengths the area would be 0.5^2 = 0.25, a quarter
+ 0.707^2 ≈ 0.5이므로 71%일 때 넓이가 반 // 0.707^2 ≈ 0.5, so 71% gives half the area
@g2u8
= 사다리와 벽 // A ladder against a wall
A 길이 6.5 m인 사다리의 발이 벽에서 2.5 m 떨어져 있습니다. 사다리가 닿는 높이를 구하고, 발을 벽 쪽으로 0.9 m 당기면 닿는 높이가 얼마나 올라가는지 구하세요. // The foot of a 6.5 m ladder is 2.5 m from a wall. How high does it reach? If the foot is pushed 0.9 m closer to the wall, how much higher does it reach?
~ rt; 2.5; ?; 6.5
+ 6.5^2 − 2.5^2 = 36, 높이 6 m // 6.5^2 − 2.5^2 = 36, so 6 m
+ 새 거리 2.5 − 0.9 = 1.6 m // New distance: 2.5 − 0.9 = 1.6 m
+ 6.5^2 − 1.6^2 = 39.69, 높이 6.3 m // 6.5^2 − 1.6^2 = 39.69, so 6.3 m
+ 6.3 − 6 = 0.3 m 올라감 // It rises 6.3 − 6 = 0.3 m
= 좌표평면 위의 거리 // Distance on a grid
A 지도 좌표(1칸 = 1 km)에서 학교는 (−3, 2), 도서관은 (5, 8)에 있습니다. 두 곳의 직선거리와, 가로와 세로 길만 따라 갈 때의 거리를 비교하세요. // On a map grid (1 unit = 1 km), a school is at (−3, 2) and a library at (5, 8). Compare the straight-line distance with the distance along horizontal and vertical roads.
~ gr; -4,6,-2,9; =; G-3,2,5,8; G-3,2,5,2; G5,2,5,8; p-3,2; p5,8; x-3; x5; y2; y8
+ 가로 차이 5 − (−3) = 8, 세로 차이 8 − 2 = 6 // Horizontal: 5 − (−3) = 8; vertical: 8 − 2 = 6
+ √(8^2 + 6^2) = √(100) = 10 km
+ 길을 따르면 8 + 6 = 14 km, 4 km 더 김 // By road: 8 + 6 = 14 km, which is 4 km longer
= 직각삼각형인지 알아보기 // Is it a right triangle?
C 세 변이 9, 12, 15인 삼각형과 7, 10, 12인 삼각형이 각각 직각삼각형인지 판단하는 방법을 설명하세요. 직각삼각형이 아니면 예각인지 둔각인지도 말하세요. // Explain how to decide whether triangles with sides 9, 12, 15 and 7, 10, 12 are right triangles. If not, say whether they are acute or obtuse.
+ 가장 긴 변의 제곱을 나머지 두 변의 제곱의 합과 비교함 // Compare the square of the longest side with the sum of the other two squares
+ 9^2 + 12^2 = 225 = 15^2이므로 직각삼각형 // 9^2 + 12^2 = 225 = 15^2, so it is a right triangle
+ 7^2 + 10^2 = 149이고 12^2 = 144라 같지 않음 // 7^2 + 10^2 = 149 but 12^2 = 144, so they differ
+ 가장 긴 변의 제곱이 더 작으므로 예각삼각형 // The longest side’s square is smaller, so it is acute
= 정삼각형 표지판 // A triangular sign
A 한 변이 80 cm인 정삼각형 표지판이 있습니다. 높이와 넓이를 √를 써서 구하고, √(3) ≈ 1.73으로 넓이를 어림하세요. // A sign is an equilateral triangle with side 80 cm. Find its height and area using a square root, then estimate the area with √(3) ≈ 1.73.
~ tri; ; ; ; 80; 80; 80; eq
+ 높이는 밑변을 반으로 나눔: √(80^2 − 40^2) = √(4800) = 40√(3) cm // The height splits the base in half: √(80^2 − 40^2) = √(4800) = 40√(3) cm
+ 넓이 {1|2} × 80 × 40√(3) = 1600√(3) cm² // Area: {1|2} × 80 × 40√(3) = 1600√(3) cm²
+ 1600 × 1.73 = 2768, 약 2768 cm² // 1600 × 1.73 = 2768, about 2768 cm²
= 접은 직사각형 // A folded rectangle
T 가로 10 cm, 세로 8 cm인 직사각형 ABCD에서 변 AD를 접어 D가 변 BC 위의 점 F에 놓이게 했습니다. 접힌 선은 AE이고 E는 변 CD 위에 있습니다. BF, FC, EC의 길이를 구하세요. // Rectangle ABCD is 10 cm long (AD and BC) and 8 cm wide (AB and CD). It is folded along AE, with E on CD, so that D lands on a point F on BC. Find BF, FC and EC.
~ gr; -1,11,-1,9; =; !; G0,0,10,0; G0,0,0,8; G0,8,10,8; G10,0,10,8; G0,8,6,0; G0,8,10,3; G6,0,10,3; p0,8,A; p0,0,B; p10,0,C; p10,8,D; p10,3,E; p6,0,F
+ 접은 길이는 같으므로 AF = AD = 10 // Folding keeps lengths: AF = AD = 10
+ △ABF에서 BF = √(10^2 − 8^2) = 6 // In △ABF, BF = √(10^2 − 8^2) = 6
+ FC = 10 − 6 = 4
+ EC = x라 하면 EF = ED = 8 − x, x^2 + 4^2 = (8 − x)^2 // Let EC = x; then EF = ED = 8 − x and x^2 + 4^2 = (8 − x)^2
+ 16x = 48에서 EC = 3 cm // 16x = 48 gives EC = 3 cm
= 피타고라스 정리의 증명 // Proving the theorem
C 한 변이 a + b인 정사각형 안에, 두 변이 a와 b이고 빗변이 c인 직각삼각형 네 개를 모퉁이마다 놓았습니다. 이 그림으로 a^2 + b^2 = c^2이 되는 까닭을 설명하세요. // Four right triangles with legs a, b and hypotenuse c sit in the corners of a square with side a + b. Use this picture to explain why a^2 + b^2 = c^2.
~ gr; -0.5,7.5,-0.5,7.5; =; !; G0,0,7,0; G7,0,7,7; G7,7,0,7; G0,7,0,0; G3,0,7,3; G7,3,4,7; G4,7,0,4; G0,4,3,0; t1,0.7,a; t4.6,0.7,b; t5,2.6,c
+ 가운데 사각형은 한 변이 c이고 각이 모두 90°인 정사각형 // The middle shape has sides c and right angles, so it is a square
+ 큰 정사각형의 넓이는 (a + b)^2 = a^2 + 2ab + b^2 // The large square has area (a + b)^2 = a^2 + 2ab + b^2
+ 조각으로 보면 c^2 + 4 × {1|2}ab = c^2 + 2ab // As pieces it is c^2 + 4 × {1|2}ab = c^2 + 2ab
+ 양쪽에서 2ab를 빼면 a^2 + b^2 = c^2 // Remove 2ab from both to get a^2 + b^2 = c^2
= 원뿔의 높이 // The height of a cone
A 밑면의 반지름이 7 cm, 모선이 25 cm인 원뿔이 있습니다. 높이와 부피를 구하세요. 또 높이를 그대로 두고 반지름만 10 cm로 바꾸면 모선은 얼마가 될까요? // A cone has radius 7 cm and slant height 25 cm. Find its height and volume. If the height stays the same but the radius becomes 10 cm, what is the slant height?
~ rt; 7; ?; 25
+ 높이 √(25^2 − 7^2) = √(576) = 24 cm // Height: √(25^2 − 7^2) = √(576) = 24 cm
+ 부피 {1|3}π × 7^2 × 24 = 392π cm³ // Volume: {1|3}π × 7^2 × 24 = 392π cm³
+ 새 모선 √(24^2 + 10^2) = √(676) = 26 cm // New slant height: √(24^2 + 10^2) = √(676) = 26 cm
= 상자 속의 긴 막대 // The longest rod in a box
T 가로 12 cm, 세로 9 cm, 높이 8 cm인 상자에 넣을 수 있는 가장 긴 막대의 길이를 구하세요. 높이만 20 cm로 바꾼 상자에 26 cm 막대가 들어가는지도 판단하세요. // Find the longest thin rod that fits in a box 12 cm by 9 cm by 8 cm. Then decide whether a 26 cm rod fits if only the height is changed to 20 cm.
~ so; box; 12; 9; 8
+ 바닥의 대각선 √(12^2 + 9^2) = 15 cm // Diagonal of the base: √(12^2 + 9^2) = 15 cm
+ 상자의 대각선 √(15^2 + 8^2) = √(289) = 17 cm // Diagonal of the box: √(15^2 + 8^2) = √(289) = 17 cm
+ 높이 20 cm이면 √(15^2 + 20^2) = 25 cm // With height 20 cm: √(15^2 + 20^2) = 25 cm
+ 25 < 26이므로 들어가지 않음 // 25 < 26, so it does not fit
= 호수를 건너는 길 // Across the lake
R 가로 800 m, 세로 600 m인 직사각형 호수의 한 모퉁이 A에서 마주 보는 모퉁이 C까지 갑니다. 걸으면 분속 80 m, 카누로는 분속 40 m입니다. // You want to go from corner A of a rectangular lake, 800 m by 600 m, to the opposite corner C. You walk at 80 m per minute and paddle at 40 m per minute.
~ rc; 800; 600
?A 카누로 곧장 가는 시간과 호숫가를 따라 걷는 시간을 구하세요. // Find the time to paddle straight across and the time to walk around the shore.
+ 대각선 √(800^2 + 600^2) = 1000 m // Diagonal: √(800^2 + 600^2) = 1000 m
+ 카누 1000 ÷ 40 = 25분 // Canoe: 1000 ÷ 40 = 25 minutes
+ 걷기 1400 ÷ 80 = 17.5분 // Walking: 1400 ÷ 80 = 17.5 minutes
?T 긴 변을 따라 350 m 걷고 거기서 카누로 C까지 곧장 가면 몇 분 걸릴까요? 두 방법과 비교하세요. // You walk 350 m along the long side and then paddle straight to C. How long does it take? Compare with both routes in (a).
+ 남은 가로 800 − 350 = 450 m // Remaining length: 800 − 350 = 450 m
+ 카누 √(450^2 + 600^2) = 750 m // Canoe distance: √(450^2 + 600^2) = 750 m
+ 350 ÷ 80 + 750 ÷ 40 = 23.125분 // 350 ÷ 80 + 750 ÷ 40 = 23.125 minutes
+ 카누만 타는 것보다 빠르지만 걷기만 하는 것보다 느림 // Faster than only paddling but slower than only walking
?C 가장 짧은 길이 가장 빠른 길이 아닌 까닭을 설명하고, 카누의 속력이 얼마보다 빨라야 곧장 가는 것이 빠른지 쓰세요. // Explain why the shortest route is not the fastest here. How fast would the canoe have to be for the straight route to win?
+ 걸리는 시간은 거리와 속력에 모두 달려 있음 // Time depends on both distance and speed
+ 카누는 속력이 반이라 짧은 거리의 이득이 사라짐 // The canoe is half as fast, which cancels the shorter distance
+ 1000 ÷ 17.5 ≈ 57.1, 분속 약 57 m보다 빨라야 함 // 1000 ÷ 17.5 ≈ 57.1, so it must be faster than about 57 m per minute
= 텔레비전 고르기 // Choosing a TV
R 텔레비전의 크기는 대각선의 길이로 말합니다. 가로와 세로의 비는 16 : 9입니다. // TV size is given by the length of the diagonal. The width and height are in the ratio 16 : 9.
~ rc; 16x; 9x
?A 가로를 16x, 세로를 9x라 할 때 대각선을 x로 나타내고, 55인치 텔레비전의 x를 소수 첫째 자리까지 구하세요. // With width 16x and height 9x, write the diagonal in terms of x, and find x for a 55-inch TV to one decimal place.
+ √((16x)^2 + (9x)^2) = √(337)x
+ √(337) ≈ 18.4
+ 55 ÷ 18.4 ≈ 3.0
?T 폭 1.2 m인 벽장에 55인치 텔레비전이 들어갈까요? 1인치는 2.54 cm입니다. // Does a 55-inch TV fit in a cabinet 1.2 m wide? One inch is 2.54 cm.
+ 가로는 16 × 3.0 = 48인치쯤 // The width is about 16 × 3.0 = 48 inches
+ 48 × 2.54 ≈ 121.9 cm
+ 120 cm보다 크므로 들어가지 않음 // This is more than 120 cm, so it does not fit
?C 대각선이 2배가 되면 화면의 넓이는 어떻게 되는지, 대각선만 보고 고르면 왜 놀랄 수 있는지 설명하세요. // Explain what happens to the screen area when the diagonal doubles, and why comparing diagonals alone can be surprising.
+ 모양이 닮았으므로 가로와 세로도 2배 // The shapes are similar, so width and height also double
+ 넓이는 2^2 = 4배 // The area becomes 2^2 = 4 times as large
+ 대각선은 조금 늘어도 넓이는 훨씬 많이 늘어남 // A modest increase in diagonal gives a much bigger increase in area
@g2u9
= 옷 고르기 // Choosing an outfit
A 티셔츠 4벌, 바지 3벌, 모자 2개가 있습니다. 하나씩 골라 입는 방법의 수와, 모자를 쓰지 않아도 될 때의 방법의 수를 구하세요. // You have 4 T-shirts, 3 pairs of pants and 2 hats. How many outfits are there with one of each? How many if wearing a hat is optional?
+ 4 × 3 = 12
+ 모자까지 12 × 2 = 24가지 // With a hat: 12 × 2 = 24
+ 모자는 2개 중 하나 또는 쓰지 않음: 3가지 // The hat choice becomes 3: either hat or none
+ 12 × 3 = 36가지 // 12 × 3 = 36
= 적어도 하나 // At least one
A 동전 하나를 네 번 던질 때 앞면이 적어도 한 번 나올 확률을 구하세요. 또 앞면이 꼭 두 번 나올 확률도 구하세요. // A coin is tossed four times. Find the probability of at least one head, and the probability of exactly two heads.
+ 모든 경우 2^4 = 16 // Total outcomes: 2^4 = 16
+ 모두 뒷면인 경우는 1가지 // All tails happens 1 way
+ 1 − {1|16} = {15|16}
+ 앞면 두 번의 자리를 고르는 방법 6가지, {6|16} = {3|8} // There are 6 ways to place two heads: {6|16} = {3|8}
= 도박사의 착각 // The gambler’s mistake
C 동전을 다섯 번 던져 모두 앞면이 나왔습니다. 친구가 “이제 뒷면이 나올 차례야.”라고 말합니다. 이 생각이 맞는지 설명하세요. // A coin lands heads five times in a row. A friend says, “Tails is due now.” Explain whether this is right.
+ 동전은 앞의 결과를 기억하지 못함 // A coin has no memory of earlier tosses
+ 여섯째에 뒷면이 나올 확률도 {1|2} // The probability of tails on the sixth toss is still {1|2}
+ 여섯 번 모두 앞면일 확률 {1|64}과, 다섯 번 앞면이 이미 나온 뒤의 확률은 다름 // Six heads in a row has probability {1|64}, but that is different from one more head after five
+ 많이 던지면 비율이 {1|2}에 가까워질 뿐, 바로 채워 주지 않음 // Over many tosses the proportion approaches {1|2}, but nothing makes up for the past
= 한 줄로 서기 // Standing in a line
A 부모 2명과 아이 3명이 한 줄로 서서 사진을 찍습니다. 부모가 양 끝에 서는 방법의 수와, 부모가 이웃하여 서는 방법의 수를 구하세요. // Two parents and three children stand in a line for a photo. In how many ways can the parents stand at the two ends? In how many ways can they stand next to each other?
+ 양 끝에 부모 2가지, 가운데 아이 3 × 2 × 1 = 6가지 // Parents at the ends: 2 ways; children: 3 × 2 × 1 = 6 ways
+ 2 × 6 = 12가지 // 2 × 6 = 12
+ 부모를 한 묶음으로 보면 4 × 3 × 2 × 1 = 24가지 // Treat the parents as one block: 4 × 3 × 2 × 1 = 24
+ 묶음 안에서 2가지: 24 × 2 = 48가지 // 2 orders inside the block: 24 × 2 = 48
= 공정한 게임일까 // Is the game fair?
T 주사위 두 개를 던져 두 수의 곱이 짝수이면 유나가, 홀수이면 서우가 이깁니다. 이 게임이 공정한지 판단하고, 공정하게 고치는 규칙을 하나 만드세요. // Two dice are rolled. Yuna wins if the product is even and Seo-u wins if it is odd. Decide whether the game is fair, and invent a fair rule.
+ 곱이 홀수이려면 둘 다 홀수: 3 × 3 = 9가지 // The product is odd only if both are odd: 3 × 3 = 9 outcomes
+ 서우 {9|36} = {1|4}, 유나 {3|4} // Seo-u: {9|36} = {1|4}; Yuna: {3|4}
+ 공정하지 않음 // The game is not fair
+ 예: 합이 짝수이면 유나, 홀수이면 서우. 둘 다 {18|36} = {1|2} // Example: even sum for Yuna, odd sum for Seo-u; each is {18|36} = {1|2}
= 더하기와 곱하기 // Add or multiply?
C 확률을 더할 때와 곱할 때를 어떻게 구별하는지, 빨간 공 3개와 파란 공 2개와 노란 공 5개가 든 주머니를 예로 들어 설명하세요. // Use a bag with 3 red, 2 blue and 5 yellow balls to explain when probabilities are added and when they are multiplied.
+ 한 번 뽑아 빨강 또는 파랑: 함께 일어나지 않으므로 더함 // One draw, red or blue: they cannot both happen, so add
+ {3|10} + {2|10} = {1|2}
+ 뽑고 다시 넣어 두 번 뽑을 때 빨강 그리고 파랑: 이어서 일어나므로 곱함 // Two draws with replacement, red and then blue: one after another, so multiply
+ {3|10} × {2|10} = {3|50}
= 과녁의 확률 // Probability on a target
A 반지름이 2 cm, 4 cm, 6 cm인 세 원이 중심이 같은 과녁이 있습니다. 화살이 과녁 안에 아무 데나 꽂힐 때, 가운데 원과 가장 바깥 띠에 꽂힐 확률을 각각 구하세요. // A target has three circles with the same centre and radii 2 cm, 4 cm and 6 cm. A dart lands at a random point on it. Find the probability of hitting the centre circle, and of hitting the outermost ring.
+ 전체 넓이 36π cm² // Total area: 36π cm²
+ 가운데 {4π|36π} = {1|9} // Centre: {4π|36π} = {1|9}
+ 바깥 띠의 넓이 36π − 16π = 20π // Outer ring: 36π − 16π = 20π
+ {20π|36π} = {5|9}
= 네 자리 비밀번호 // A four-digit code
T 0부터 9까지의 숫자로 네 자리 비밀번호를 만듭니다. 숫자가 모두 다른 번호의 확률을 구하고, 같은 숫자가 있는 번호가 더 많은지 판단하세요. // A four-digit code uses digits 0 to 9. A code is chosen at random. Find the probability that all four digits differ. Are codes with a repeated digit more common?
+ 모든 번호 10^4 = 10000가지 // All codes: 10^4 = 10000
+ 모두 다른 번호 10 × 9 × 8 × 7 = 5040가지 // All different: 10 × 9 × 8 × 7 = 5040
+ 5040 ÷ 10000 = 0.504
+ 같은 숫자가 있는 번호는 0.496으로 조금 적음 // Codes with a repeat have probability 0.496, slightly less common
= 학교 축제 뽑기 // A prize draw
R 상자에 당첨권 3장과 꽝 7장이 있습니다. 두 사람이 차례로 한 장씩 뽑고, 뽑은 표는 다시 넣지 않습니다. // A box has 3 winning tickets and 7 losing ones. Two people draw one ticket each, one after the other, without putting tickets back.
~ tr; {3|10}; {7|10}; {2|9}; {7|9}; {3|9}; {6|9}
?A 두 사람 모두 당첨될 확률과 둘 중 적어도 한 사람이 당첨될 확률을 구하세요. // Find the probability that both win, and the probability that at least one wins.
+ 모두 당첨 {3|10} × {2|9} = {1|15} // Both win: {3|10} × {2|9} = {1|15}
+ 모두 꽝 {7|10} × {6|9} = {7|15} // Both lose: {7|10} × {6|9} = {7|15}
+ 적어도 한 명 1 − {7|15} = {8|15} // At least one: 1 − {7|15} = {8|15}
?T 둘째 사람이 당첨될 확률을 구해 첫째 사람과 비교하세요. // Find the probability that the second person wins, and compare it with the first.
+ 첫째 당첨 뒤 당첨 {3|10} × {2|9} = {6|90} // Win after a win: {3|10} × {2|9} = {6|90}
+ 첫째 꽝 뒤 당첨 {7|10} × {3|9} = {21|90} // Win after a loss: {7|10} × {3|9} = {21|90}
+ {6|90} + {21|90} = {27|90} = {3|10}
+ 첫째 사람과 같음 // The same as for the first person
?C “먼저 뽑아야 유리하다”는 친구에게 결과를 써서 설명하세요. // A friend insists it is better to draw first. Use your result to explain.
+ 뽑는 순서와 상관없이 확률은 {3|10} // Whatever the order, the probability is {3|10}
+ 둘째가 불리한 경우와 유리한 경우가 서로 비김 // The cases that hurt and help the second person balance out
+ 단, 첫째 결과를 보고 나면 둘째의 확률이 {2|9}나 {3|9}으로 바뀜 // But once the first result is seen, the second person’s chance becomes {2|9} or {3|9}
= 일기 예보와 소풍 // Weather and a picnic
R 토요일에 비가 올 확률은 40%, 일요일에 비가 올 확률은 30%이고 서로 영향을 주지 않는다고 합니다. // The chance of rain is 40% on Saturday and 30% on Sunday. Assume the two days do not affect each other.
?A 이틀 모두 비가 오지 않을 확률과 이틀 모두 비가 올 확률을 구하세요. // Find the probability of no rain on either day, and of rain on both days.
+ 비가 안 올 확률은 0.6과 0.7 // No rain: 0.6 and 0.7
+ 0.6 × 0.7 = 0.42
+ 0.4 × 0.3 = 0.12
?T 하루만 비가 올 확률을 두 가지 방법으로 구해 비교하세요. // Find the probability that it rains on exactly one day in two different ways.
+ 토요일만 0.4 × 0.7 = 0.28 // Saturday only: 0.4 × 0.7 = 0.28
+ 일요일만 0.6 × 0.3 = 0.18 // Sunday only: 0.6 × 0.3 = 0.18
+ 0.28 + 0.18 = 0.46
+ 다른 방법 1 − 0.42 − 0.12 = 0.46 // Another way: 1 − 0.42 − 0.12 = 0.46
?C 소풍을 하루만 간다면 언제가 좋을까요? 그리고 “두 날의 날씨가 서로 영향을 주지 않는다”는 가정이 실제로 맞을지 의견을 쓰세요. // Which day would you choose for a picnic? Comment on whether “the two days do not affect each other” is realistic.
+ 비 올 확률이 낮은 일요일 // Sunday, with the lower chance of rain
+ 실제로는 비구름이 이틀 이어지는 일이 많음 // In reality a rainy system often lasts more than a day
+ 그러면 곱해서 구한 값과 실제 확률이 다를 수 있음 // Then the multiplied values may differ from the true probabilities
`);
