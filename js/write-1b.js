/* 서술형 연습 10문제 (중1 6~10단원) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@g1u6
= 직선 위의 각 // Angles on a line
A 한 직선 위에 세 각 (2x + 10)°, (3x − 5)°, (x + 25)°가 빈틈없이 놓여 있습니다. x와 세 각의 크기를 구하세요. // Three angles (2x + 10)°, (3x − 5)° and (x + 25)° fit together exactly along a straight line. Find x and the three angles.
+ (2x + 10) + (3x − 5) + (x + 25) = 180
+ 6x + 30 = 180, x = 25
+ 세 각은 60°, 70°, 50° // The angles are 60°, 70° and 50°
+ 검산: 60 + 70 + 50 = 180 // Check: 60 + 70 + 50 = 180
= 중점의 중점 // Midpoint of a midpoint
A 선분 AB의 길이는 24 cm입니다. M은 AB의 중점, N은 MB의 중점, P는 AN의 중점입니다. AN과 MP의 길이를 구하세요. // Segment AB is 24 cm long. M is the midpoint of AB, N is the midpoint of MB, and P is the midpoint of AN. Find AN and MP.
~ gr; -1,25,-4,4; !; G0,0,24,0; p0,0,A; p9,0,P; p12,0,M; p18,0,N; p24,0,B
+ AM = MB = 12
+ MN = 6이므로 AN = 12 + 6 = 18 cm // MN = 6, so AN = 12 + 6 = 18 cm
+ AP = 18 ÷ 2 = 9
+ MP = 12 − 9 = 3 cm
= 만나지 않으면 평행일까 // Never meeting, but parallel?
C 두 직선이 만나지 않으면 늘 평행하다고 말할 수 있을까요? 직육면체의 모서리를 예로 들어 설명하세요. // If two lines never meet, are they always parallel? Use the edges of a box to explain.
~ so; box; 5; 3; 3
+ 같은 평면 위에서 만나지 않으면 평행 // Lines that never meet in the same plane are parallel
+ 공간에서는 한 평면 위에 있지 않은 두 직선도 만나지 않음 // In space, lines that are not in one plane also never meet
+ 윗면의 앞 모서리와 밑면의 옆 모서리처럼 방향이 다름 // For example, the front edge of the top and a side edge of the bottom point in different directions
+ 이런 관계를 꼬인 위치라 함 // Such lines are called skew lines
= 평행선과 꺾인 길 // Parallel lines and a bend
A 두 직선 l과 m이 평행합니다. 동위각의 크기가 (4x − 15)°와 (2x + 35)°일 때 x와 그 각을 구하고, 이 각과 한 직선 위에서 이웃한 각도 구하세요. // Lines l and m are parallel. Two corresponding angles are (4x − 15)° and (2x + 35)°. Find x, the angle, and the angle next to it on the line.
~ pl; (4x − 15)°; (2x + 35)°; cor
+ 평행하므로 동위각이 같음: 4x − 15 = 2x + 35 // Parallel lines make corresponding angles equal: 4x − 15 = 2x + 35
+ 2x = 50, x = 25
+ 각은 4 × 25 − 15 = 85° // The angle is 4 × 25 − 15 = 85°
+ 이웃한 각은 180 − 85 = 95° // The next angle is 180 − 85 = 95°
= 종이띠 접기 // Folding a paper strip
T 긴 종이띠를 비스듬히 접었더니 접힌 선과 띠의 가장자리가 이루는 각이 65°였습니다. 겹쳐진 삼각형의 세 각을 모두 구하고, 어떤 삼각형인지 말하세요. // A long paper strip is folded at a slant. The fold makes a 65° angle with the edge of the strip. Find all three angles of the triangle where the paper overlaps, and name the kind of triangle.
+ 접은 각은 접기 전의 각과 같으므로 65° // Folding keeps the angle, so the folded angle is 65°
+ 띠의 두 가장자리는 평행하므로 엇각도 65° // The edges are parallel, so the alternate angle is also 65°
+ 나머지 각은 180 − 65 − 65 = 50° // The third angle is 180 − 65 − 65 = 50°
+ 두 각이 같으므로 이등변삼각형 // Two equal angles make it isosceles
= 평행한지 확인하는 법 // How to test for parallel lines
C 목수가 긴 판자 두 장이 평행한지 확인하려고 합니다. 두 판자를 가로지르는 막대 하나와 각도기만 있을 때 어떻게 하면 되는지, 왜 그 방법이 맞는지 설명하세요. // A carpenter wants to check that two long boards are parallel using one stick laid across them and a protractor. Describe what to do and why it works.
+ 막대를 두 판자에 가로질러 놓음 // Lay the stick across both boards
+ 같은 쪽 위의 각, 곧 동위각을 두 곳에서 잼 // Measure the corresponding angles at the two crossings
+ 두 각이 같으면 평행, 다르면 평행이 아님 // Equal angles mean parallel; unequal angles mean not parallel
+ 엇각을 재어도 같은 방법으로 확인할 수 있음 // Alternate angles can be used in the same way
= 시곗바늘이 이루는 각 // Clock hands
A 3시 30분에 시침과 분침이 이루는 작은 쪽의 각을 구하세요. // Find the smaller angle between the hour hand and the minute hand at 3:30.
+ 분침은 6을 가리킴, 12에서 180° // The minute hand points to 6, which is 180° from 12
+ 시침은 1시간에 30°, 30분에 15° 움직임 // The hour hand moves 30° an hour, so 15° in 30 minutes
+ 시침은 3 × 30 + 15 = 105° // The hour hand is at 3 × 30 + 15 = 105°
+ 180 − 105 = 75°
= 꺾인 점의 각 // The angle at the bend
T 평행한 두 길 사이를 꺾인 지름길이 잇습니다. 위쪽 길과 지름길이 이루는 각은 35°, 아래쪽 길과 지름길이 이루는 각은 48°이고, 두 각은 같은 쪽을 향합니다. 꺾인 곳의 각을 구하고, 쓴 보조선을 설명하세요. // A bent shortcut joins two parallel roads. It makes a 35° angle with the upper road and a 48° angle with the lower road, both opening to the same side. Find the angle at the bend and describe the extra line you used.
+ 꺾인 점을 지나고 두 길에 평행한 선을 그음 // Draw a line through the bend parallel to both roads
+ 위쪽 엇각이 35° // The upper alternate angle is 35°
+ 아래쪽 엇각이 48° // The lower alternate angle is 48°
+ 꺾인 곳의 각은 35 + 48 = 83° // The angle at the bend is 35 + 48 = 83°
= 도시의 길 // Streets in a town
R 1번가와 2번가는 평행하고 메이플로가 두 거리를 비스듬히 지나갑니다. 1번가와 메이플로가 이루는 각은 (3x + 5)°이고, 2번가에서 그 엇각은 (5x − 35)°입니다. // First Street and Second Street are parallel, and Maple Road cuts across both. The angle at First Street is (3x + 5)°, and its alternate angle at Second Street is (5x − 35)°.
~ pl; (3x + 5)°; (5x − 35)°; alt
?A x와 각의 크기를 구하세요. // Find x and the size of the angle.
+ 엇각이 같으므로 3x + 5 = 5x − 35 // Alternate angles are equal: 3x + 5 = 5x − 35
+ 2x = 40, x = 20
+ 각은 3 × 20 + 5 = 65° // The angle is 3 × 20 + 5 = 65°
?T 오크로는 메이플로와 2번가가 만나는 곳을 지나고, 메이플로와 2번가가 이루는 큰 쪽의 각을 이등분합니다. 오크로와 1번가가 이루는 각을 구하세요. // Oak Road passes through the corner of Maple Road and Second Street and bisects the larger angle there. Find the angle Oak Road makes with First Street.
+ 큰 쪽의 각은 180 − 65 = 115° // The larger angle is 180 − 65 = 115°
+ 이등분하면 115 ÷ 2 = 57.5° // Half of it is 115 ÷ 2 = 57.5°
+ 1번가와 2번가가 평행하므로 오크로는 1번가와도 57.5°로 만남 // The streets are parallel, so Oak Road also meets First Street at 57.5°
?C 1번가와 2번가가 평행하지 않다면 (a)의 방법을 쓸 수 없는 까닭을 설명하세요. // Explain why the method in (a) would fail if the two streets were not parallel.
+ 엇각의 위치는 있지만 크기가 같다는 보장이 없음 // Alternate angles still exist, but they need not be equal
+ 엇각이 같은 것은 평행선에서만 성립함 // They are equal only for parallel lines
+ 그러면 식 3x + 5 = 5x − 35를 세울 수 없음 // So the equation 3x + 5 = 5x − 35 could not be written
= 상자 속의 위치 관계 // Positions in a box
R 직육면체 모양의 방이 있습니다. 바닥의 네 점은 A, B, C, D이고 그 바로 위 천장의 점은 E, F, G, H입니다. // A room is a rectangular box. Its floor corners are A, B, C, D, and E, F, G, H are the ceiling corners directly above them.
?A 모서리 AB와 평행한 모서리, 수직으로 만나는 모서리를 모두 쓰세요. // List every edge parallel to AB, and every edge that meets AB at a right angle.
+ 평행: DC, EF, HG // Parallel: DC, EF, HG
+ A에서 수직: AD, AE // At right angles at A: AD, AE
+ B에서 수직: BC, BF // At right angles at B: BC, BF
?T AB와 꼬인 위치에 있는 모서리를 모두 찾고, 12개의 모서리가 빠짐없이 나누어지는지 확인하세요. // Find every edge skew to AB, and check that all 12 edges are accounted for.
+ 만나지도 평행하지도 않은 모서리: DH, CG, EH, FG // Edges that neither meet AB nor are parallel to it: DH, CG, EH, FG
+ 꼬인 위치는 4개 // There are 4 skew edges
+ 자신, 평행, 만남, 꼬임 차례로 1 + 3 + 4 + 4 = 12 // Itself, parallel, meeting, skew: 1 + 3 + 4 + 4 = 12
?C “한 직선에 수직인 두 직선은 서로 평행하다”는 말이 공간에서는 왜 틀릴 수 있는지 이 방을 예로 들어 설명하세요. // Use this room to explain why “two lines perpendicular to the same line are parallel” can be false in space.
+ AB에 AD와 AE가 모두 수직 // AD and AE are both perpendicular to AB
+ 그런데 AD와 AE는 A에서 만나 평행하지 않음 // Yet AD and AE meet at A, so they are not parallel
+ 한 평면 위에서만 맞는 말 // The statement is true only within one plane
@g1u7
= 삼각형이 될까 // Will it make a triangle?
A 길이가 3 cm, 5 cm, 7 cm, 9 cm인 막대가 하나씩 있습니다. 세 개를 골라 만들 수 있는 삼각형은 모두 몇 가지인지 구하세요. // You have one stick of each length: 3 cm, 5 cm, 7 cm and 9 cm. How many different triangles can you make by choosing three of them?
+ 고르는 방법은 (3, 5, 7), (3, 5, 9), (3, 7, 9), (5, 7, 9) // The choices are (3, 5, 7), (3, 5, 9), (3, 7, 9) and (5, 7, 9)
+ 가장 긴 변이 나머지 두 변의 합보다 짧아야 함 // The longest side must be shorter than the sum of the other two
+ 3 + 5 = 8 < 9이므로 (3, 5, 9)는 안 됨 // 3 + 5 = 8 < 9, so (3, 5, 9) fails
+ 나머지 셋은 되므로 3가지 // The other three work, so 3 triangles
= 합동인 삼각형의 각과 변 // Matching parts of congruent triangles
A △ABC와 △DEF가 합동이고 A는 D, B는 E, C는 F에 대응합니다. AB = 2x + 1, DE = 11, EF = 9, ∠A = 50°, ∠E = 70°일 때 x, BC의 길이, ∠C를 구하세요. // △ABC is congruent to △DEF with A matching D, B matching E and C matching F. AB = 2x + 1, DE = 11, EF = 9, ∠A = 50° and ∠E = 70°. Find x, BC and ∠C.
+ AB = DE이므로 2x + 1 = 11, x = 5 // AB = DE, so 2x + 1 = 11 and x = 5
+ BC = EF = 9
+ ∠B = ∠E = 70°
+ ∠C = 180 − 50 − 70 = 60°
= 세 각이 같으면 합동일까 // Are equal angles enough?
C “세 각이 모두 같은 두 삼각형은 합동이다.”가 왜 틀렸는지 예를 들어 설명하고, 합동이 되려면 무엇을 더 알아야 하는지 쓰세요. // Give an example to show why “two triangles with the same three angles are congruent” is false, and say what else you need to know.
+ 한 변이 3 cm인 정삼각형과 5 cm인 정삼각형은 각이 모두 60° // Equilateral triangles with sides 3 cm and 5 cm both have angles of 60°
+ 크기가 달라 포갤 수 없음 // Their sizes differ, so they do not match
+ 각은 모양만 정하고 크기는 정하지 못함 // Angles fix the shape but not the size
+ 대응하는 변 하나의 길이가 같으면 ASA로 합동 // If one matching side is also equal, they are congruent by ASA
= 정사각형 속의 두 삼각형 // Two triangles in a square
A 정사각형 ABCD의 변 BC 위에 점 E, 변 CD 위에 점 F가 있고 BE = CF입니다. △ABE와 △BCF가 합동임을 보이세요. // In square ABCD, E is on BC and F is on CD with BE = CF. Show that △ABE and △BCF are congruent.
~ gr; -1,7,-1,7; =; !; G0,0,6,0; G6,0,6,6; G6,6,0,6; G0,6,0,0; G0,6,3,0; G0,0,6,3; p0,6,A; p0,0,B; p6,0,C; p6,6,D; p3,0,E; p6,3,F
+ 정사각형의 변이므로 AB = BC // Sides of a square: AB = BC
+ 주어진 조건에서 BE = CF // Given: BE = CF
+ 끼인각은 ∠ABE = ∠BCF = 90° // The angles between them: ∠ABE = ∠BCF = 90°
+ 두 변과 끼인각이 같으므로 SAS 합동 // Two sides and the angle between them match, so SAS
= 두 선이 만드는 각 // The angle where the lines cross
T 정사각형 ABCD의 변 BC 위에 E, 변 CD 위에 F가 있고 BE = CF입니다. AE와 BF가 만나는 점을 P라 할 때 ∠APB의 크기를 구하고 까닭을 쓰세요. // In square ABCD, E is on BC and F is on CD with BE = CF. AE and BF cross at P. Find ∠APB and justify your answer.
~ gr; -1,7,-1,7; =; !; G0,0,6,0; G6,0,6,6; G6,6,0,6; G0,6,0,0; G0,6,3,0; G0,0,6,3; p0,6,A; p0,0,B; p6,0,C; p6,6,D; p3,0,E; p6,3,F; p2.4,1.2,P
+ △ABE와 △BCF는 SAS 합동이므로 ∠BAE = ∠CBF // △ABE and △BCF are congruent by SAS, so ∠BAE = ∠CBF
+ ∠ABP + ∠CBF = 90°
+ 그래서 ∠ABP + ∠BAE = 90° // So ∠ABP + ∠BAE = 90°
+ △ABP에서 ∠APB = 180 − 90 = 90° // In △ABP, ∠APB = 180 − 90 = 90°
= 각의 이등분선 작도 // Constructing an angle bisector
C 컴퍼스와 눈금 없는 자로 각 XOY의 이등분선을 그리는 순서를 쓰고, 왜 반으로 나누어지는지 합동으로 설명하세요. // Write the steps for bisecting angle XOY with a compass and straightedge, and use congruence to explain why it works.
+ O를 중심으로 호를 그려 두 변과 만나는 점을 A, B라 함 // Draw an arc centred at O to meet the two sides at A and B
+ A와 B에서 같은 반지름의 호를 그려 만나는 점을 P라 하고 OP를 그음 // Draw equal arcs from A and B meeting at P, then draw OP
+ OA = OB, AP = BP, OP는 공통이므로 SSS 합동 // OA = OB, AP = BP and OP is shared, so △OAP and △OBP are congruent by SSS
+ 대응하는 각 ∠AOP = ∠BOP // The matching angles ∠AOP and ∠BOP are equal
= 연못의 폭 재기 // Measuring across a pond
A 연못 양쪽의 나무 A와 B 사이를 재려고 합니다. 한 점 O에 서서 AO를 똑같이 늘여 C를, BO를 똑같이 늘여 D를 잡았더니 CD = 27 m, CO = 18 m였습니다. AB와 AO의 길이를 구하고 까닭을 쓰세요. // You want the distance between trees A and B on opposite sides of a pond. From a point O you extend AO by its own length to C and BO by its own length to D. You measure CD = 27 m and CO = 18 m. Find AB and AO with reasons.
~ gr; -4,4,-3,3; !; G-3,2,3,-2; G3,2,-3,-2; G-3,2,3,2; G-3,-2,3,-2; p-3,2,A; p3,2,B; p0,0,O; p3,-2,C; p-3,-2,D
+ AO = CO, BO = DO
+ 맞꼭지각이므로 ∠AOB = ∠COD // Vertically opposite angles: ∠AOB = ∠COD
+ SAS 합동 // Congruent by SAS
+ AB = CD = 27 m, AO = 18 m
= 이등변삼각형 두 개 // Two isosceles triangles
T △ABC에서 AB = AC이고, 변 AB 위의 점 D와 변 AC 위의 점 E가 AD = AE입니다. BE와 CD의 길이가 같음을 보이고, ∠ABE = 25°, ∠A = 40°일 때 ∠DCB를 구하세요. // In △ABC, AB = AC. D is on AB and E is on AC with AD = AE. Show that BE = CD. If ∠ABE = 25° and ∠A = 40°, find ∠DCB.
+ AB = AC, AE = AD, ∠A는 공통 // AB = AC, AE = AD, and ∠A is shared
+ △ABE와 △ACD는 SAS 합동이므로 BE = CD // △ABE and △ACD are congruent by SAS, so BE = CD
+ ∠ACD = ∠ABE = 25°
+ ∠ACB = (180 − 40) ÷ 2 = 70°
+ ∠DCB = 70 − 25 = 45°
= 다리를 받치는 삼각형 // Triangles in a bridge
R 다리의 옆면에 곧은 막대로 삼각형 모양을 만듭니다. 막대는 4 m, 6 m가 있고 셋째 막대는 자연수 길이로 잘라 씁니다. // The side of a bridge is built from triangles of straight bars. Two bars are 4 m and 6 m long, and the third is cut to a whole-number length.
?A 셋째 막대로 쓸 수 있는 길이를 모두 구하세요. // Find every possible length for the third bar.
+ 길이를 x라 하면 6 − 4 < x < 6 + 4 // If the length is x, then 6 − 4 < x < 6 + 4
+ 2 < x < 10
+ x = 3, 4, 5, 6, 7, 8, 9
?T 세 막대의 합이 가장 짧은 경우와 이등변삼각형이 되는 경우를 모두 찾아 막대의 합을 구하세요. // Find the total length for the shortest triangle and for every isosceles triangle.
+ 가장 짧은 경우 x = 3, 합은 4 + 6 + 3 = 13 m // Shortest: x = 3, total 4 + 6 + 3 = 13 m
+ 이등변삼각형은 x = 4 또는 x = 6 // Isosceles: x = 4 or x = 6
+ 합은 4 + 6 + 4 = 14 m, 4 + 6 + 6 = 16 m // The totals are 4 + 6 + 4 = 14 m and 4 + 6 + 6 = 16 m
?C 네모난 틀은 찌그러지는데 삼각형 틀은 찌그러지지 않는 까닭을 합동 조건으로 설명하세요. // Use a congruence condition to explain why a triangular frame keeps its shape while a rectangular one can lean.
+ 세 변의 길이가 정해지면 SSS로 삼각형이 하나로 정해짐 // Three fixed sides give only one triangle, by SSS
+ 그래서 막대 길이가 그대로면 각도 바뀌지 않음 // So if the bars keep their lengths, the angles cannot change
+ 사각형은 네 변이 같아도 각이 바뀔 수 있음 // A four-sided frame can change its angles even with fixed sides
= 정삼각형 두 개로 만든 그림 // A design from two equilateral triangles
R 정사각형 ABCD의 안쪽에 정삼각형 ABP를 그렸습니다. // Equilateral triangle ABP is drawn inside square ABCD.
~ gr; -1,7,-1,7; =; !; G0,0,6,0; G6,0,6,6; G6,6,0,6; G0,6,0,0; G0,0,3,5.196; G6,0,3,5.196; G3,5.196,0,6; G3,5.196,6,6; p0,0,A; p6,0,B; p6,6,C; p0,6,D; p3,5.196,P
?A ∠PAD와 ∠ADP의 크기를 구하세요. // Find ∠PAD and ∠ADP.
+ ∠PAD = 90 − 60 = 30°
+ AP = AB = AD이므로 △APD는 이등변삼각형 // AP = AB = AD, so △APD is isosceles
+ ∠ADP = (180 − 30) ÷ 2 = 75°
?T △APD와 △BPC가 합동임을 보이고, ∠DPC를 구하세요. // Show that △APD and △BPC are congruent, then find ∠DPC.
+ AP = BP, AD = BC, ∠PAD = ∠PBC = 30°
+ SAS 합동이므로 PD = PC // Congruent by SAS, so PD = PC
+ ∠PDC = 90 − 75 = 15°
+ ∠DPC = 180 − 15 − 15 = 150°
?C 정사각형의 크기가 달라져도 ∠DPC가 그대로인 까닭을 설명하세요. // Explain why ∠DPC stays the same if the square is made larger or smaller.
+ 풀이에 변의 길이를 한 번도 수로 쓰지 않음 // The solution never uses an actual side length
+ 정사각형의 90°와 정삼각형의 60°만 씀 // It uses only the 90° of a square and the 60° of an equilateral triangle
+ 크기가 달라도 이 각들은 그대로 // Those angles are the same at any size
@g1u8
= 다각형의 대각선 // Diagonals of a polygon
A 한 꼭짓점에서 그을 수 있는 대각선이 9개인 다각형이 있습니다. 이 다각형의 이름, 대각선의 총수, 내각의 합을 구하세요. // A polygon has 9 diagonals from each vertex. Name the polygon, and find its total number of diagonals and the sum of its interior angles.
+ n − 3 = 9에서 n = 12, 십이각형 // n − 3 = 9 gives n = 12, a 12-sided polygon
+ 대각선은 {12 × 9|2} = 54개 // It has {12 × 9|2} = 54 diagonals
+ 내각의 합은 180 × (12 − 2) = 1800° // The interior angles add to 180 × (12 − 2) = 1800°
= 별 모양의 색칠한 부분 // A shaded shape
A 한 변이 8 cm인 정사각형 안에, 네 꼭짓점을 중심으로 반지름이 4 cm인 사분원을 그려 잘라 냈습니다. 남은 부분의 넓이와 둘레를 π를 써서 나타내세요. // From a square with side 8 cm, a quarter circle of radius 4 cm centred at each corner is cut away. Find the area and perimeter of what is left, in terms of π.
+ 사분원 네 개는 반지름 4 cm인 원 하나 // Four quarter circles make one circle of radius 4 cm
+ 넓이는 8^2 − π × 4^2 = (64 − 16π) cm² // The area is 8^2 − π × 4^2 = (64 − 16π) cm²
+ 남은 둘레는 호 네 개뿐 // The perimeter is made only of the four arcs
+ 2π × 4 = 8π cm
= 외각의 합은 왜 360°일까 // Why do exterior angles add to 360°?
C 어떤 다각형이든 외각의 합이 360°인 까닭을 설명하세요. 다각형의 둘레를 한 바퀴 걷는다고 생각해도 좋습니다. // Explain why the exterior angles of any convex polygon add to 360°. You may imagine walking once around it.
~ reg; 5
+ 꼭짓점마다 외각만큼 방향을 틂 // At each vertex you turn through the exterior angle
+ 한 바퀴 돌면 처음 방향으로 돌아옴 // After one lap you face your starting direction again
+ 한 바퀴 돈 것이므로 돈 각의 합은 360° // You have made one full turn, so the turns add to 360°
+ 변의 수와 상관없음. 식으로는 180n − 180(n − 2) = 360 // The number of sides does not matter: 180n − 180(n − 2) = 360
= 와이퍼가 닦는 넓이 // Area cleaned by a wiper
A 자동차 와이퍼의 전체 길이는 50 cm이고 고무 부분은 바깥쪽 40 cm입니다. 와이퍼가 120° 회전할 때 고무가 닦는 넓이를 π를 써서 구하세요. // A windshield wiper is 50 cm long, and its rubber blade is the outer 40 cm. Find the area cleaned when it turns through 120°, in terms of π.
+ 큰 부채꼴: π × 50^2 × {120|360} = {2500|3}π // Large sector: π × 50^2 × {120|360} = {2500|3}π
+ 고무가 없는 안쪽 반지름은 50 − 40 = 10 cm // The inner radius without rubber is 50 − 40 = 10 cm
+ 작은 부채꼴: π × 10^2 × {120|360} = {100|3}π // Small sector: π × 10^2 × {120|360} = {100|3}π
+ {2500|3}π − {100|3}π = 800π cm²
= 울타리 밖의 강아지 // A dog tied to a shed
T 가로 4 m, 세로 3 m인 창고의 한 모퉁이에 길이 5 m인 줄로 강아지를 묶었습니다. 강아지가 갈 수 있는 바깥 땅의 넓이를 π를 써서 구하세요. // A dog is tied to one corner of a 4 m by 3 m shed with a 5 m rope. Find the area of ground outside the shed it can reach, in terms of π.
+ 창고가 막지 않는 270°는 반지름 5 m // For 270° the shed does not block it: radius 5 m
+ π × 5^2 × {270|360} = {75|4}π
+ 4 m 변을 돌면 줄이 1 m 남아 사분원 {1|4}π // Around the 4 m side, 1 m of rope is left: a quarter circle of {1|4}π
+ 3 m 변을 돌면 2 m 남아 {1|4}π × 2^2 = π // Around the 3 m side, 2 m is left: {1|4}π × 2^2 = π
+ 모두 {75|4}π + {1|4}π + π = 20π m² // Total: {75|4}π + {1|4}π + π = 20π m²
= 어떤 정다각형이 바닥을 채울까 // Which regular polygons tile a floor?
C 정삼각형, 정사각형, 정육각형으로는 바닥을 빈틈없이 덮을 수 있지만 정오각형으로는 할 수 없습니다. 내각의 크기를 써서 까닭을 설명하세요. // Regular triangles, squares and hexagons can cover a floor with no gaps, but regular pentagons cannot. Use interior angles to explain why.
+ 한 점에 모인 각의 합이 꼭 360°여야 함 // The angles meeting at a point must add to exactly 360°
+ 60°는 6개, 90°는 4개, 120°는 3개가 모이면 360° // Six 60° angles, four 90° angles or three 120° angles make 360°
+ 정오각형의 한 내각은 108° // Each interior angle of a regular pentagon is 108°
+ 3개면 324°, 4개면 432°라 360°가 되지 않음 // Three make 324° and four make 432°, so 360° is impossible
= 운동장 트랙 // A running track
A 트랙은 길이 80 m인 직선 구간 두 개와 양 끝의 반원으로 되어 있습니다. 안쪽 선의 반지름은 25 m, 바깥쪽 선의 반지름은 26 m입니다. 두 선의 길이의 차이를 구하세요. π는 3.14로 계산합니다. // A track has two straight 80 m sections and a semicircle at each end. The inner line has radius 25 m and the outer line has radius 26 m. Find the difference between their lengths. Use 3.14 for π.
+ 안쪽: 2 × 80 + 2 × 3.14 × 25 = 317 m // Inner: 2 × 80 + 2 × 3.14 × 25 = 317 m
+ 바깥쪽: 2 × 80 + 2 × 3.14 × 26 = 323.28 m // Outer: 2 × 80 + 2 × 3.14 × 26 = 323.28 m
+ 차이는 323.28 − 317 = 6.28 m // The difference is 323.28 − 317 = 6.28 m
+ 반지름이 1 m 늘면 2π m 길어짐 // One extra metre of radius adds 2π m
= 부채꼴의 중심각 찾기 // Finding a central angle
T 반지름이 9 cm인 부채꼴의 둘레가 (18 + 6π) cm입니다. 중심각과 넓이를 구하세요. // A sector of radius 9 cm has perimeter (18 + 6π) cm. Find its central angle and its area.
+ 둘레는 반지름 두 개와 호: 호의 길이는 6π cm // The perimeter is two radii plus the arc, so the arc is 6π cm
+ 원의 둘레는 2π × 9 = 18π // The full circumference is 2π × 9 = 18π
+ 6π는 18π의 {1|3}이므로 중심각은 120° // 6π is {1|3} of 18π, so the angle is 120°
+ 넓이는 81π × {1|3} = 27π cm² // The area is 81π × {1|3} = 27π cm²
= 로봇이 그리는 다각형 // A robot that draws polygons
R 로봇은 “10 cm 앞으로 가고 오른쪽으로 a° 돌기”를 되풀이하며 선을 그립니다. // A robot repeats the instruction “go forward 10 cm, then turn right a°” and draws as it moves.
?A 정구각형을 그리려면 a는 얼마여야 하고, 로봇이 그린 선의 길이는 몇 cm일까요? // What must a be to draw a regular 9-sided polygon, and how long is the line it draws?
+ 도는 각은 외각과 같음 // The turning angle is the exterior angle
+ 360 ÷ 9 = 40, a = 40
+ 9 × 10 = 90 cm
?T a = 24일 때와 a = 50일 때 로봇이 몇 번 만에 처음 자리로 돌아오는지 알아보세요. // How many steps does the robot take to return to its start when a = 24? When a = 50?
+ a = 24: 360 ÷ 24 = 15번, 정십오각형 // a = 24: 360 ÷ 24 = 15 steps, a regular 15-sided polygon
+ a = 50: 360 ÷ 50 = 7.2라 한 바퀴로는 돌아오지 못함 // a = 50: 360 ÷ 50 = 7.2, so one turn is not enough
+ 50과 360의 최소공배수는 1800, 1800 ÷ 50 = 36번 // The LCM of 50 and 360 is 1800, and 1800 ÷ 50 = 36 steps
+ 다섯 바퀴 돌아 별 모양을 그림 // It makes 5 full turns and draws a star
?C 한 내각이 a = 40일 때의 정구각형에서 140°인 까닭과, 변의 수가 많아질수록 내각이 어떻게 되는지 설명하세요. // Explain why each interior angle of the 9-sided polygon is 140°, and what happens to the interior angle as the number of sides grows.
+ 내각과 외각은 한 직선 위에 있어 합이 180° // Interior and exterior angles lie on a line and add to 180°
+ 180 − 40 = 140
+ 변이 많아지면 외각 360 ÷ n이 작아짐 // With more sides, the exterior angle 360 ÷ n gets smaller
+ 내각은 180°에 가까워지지만 180°가 되지는 않음 // The interior angle approaches 180° but never reaches it
= 피자 조각의 크기 // Slices of pizza
R 지름 40 cm인 피자를 8조각으로, 지름 30 cm인 피자를 6조각으로 똑같이 나눕니다. // A pizza 40 cm across is cut into 8 equal slices, and one 30 cm across is cut into 6 equal slices.
?A 두 조각의 중심각과 넓이를 π를 써서 구하세요. // Find the central angle and area of a slice from each pizza, in terms of π.
+ 큰 피자: 360 ÷ 8 = 45°, 작은 피자: 360 ÷ 6 = 60° // Large: 360 ÷ 8 = 45°; small: 360 ÷ 6 = 60°
+ 큰 조각 π × 20^2 ÷ 8 = 50π cm² // Large slice: π × 20^2 ÷ 8 = 50π cm²
+ 작은 조각 π × 15^2 ÷ 6 = 37.5π cm² // Small slice: π × 15^2 ÷ 6 = 37.5π cm²
?T 두 조각에서 바삭한 테두리(호)의 길이를 비교하고, 넓이 1 cm²마다 테두리가 더 긴 쪽을 찾으세요. // Compare the crust (arc) lengths of the slices, and decide which slice has more crust for each cm² of area.
+ 큰 조각의 호 40π ÷ 8 = 5π cm // Large arc: 40π ÷ 8 = 5π cm
+ 작은 조각의 호 30π ÷ 6 = 5π cm, 서로 같음 // Small arc: 30π ÷ 6 = 5π cm, the same
+ 5π ÷ 50π = 0.1, 5π ÷ 37.5π ≈ 0.133
+ 작은 조각이 테두리가 더 많은 편 // The small slice has more crust for its size
?C 중심각이 더 큰 조각이 늘 더 큰 것은 아닌 까닭을 설명하세요. // Explain why the slice with the larger central angle is not always the larger slice.
+ 넓이는 중심각과 반지름 둘 다에 따라 달라짐 // Area depends on both the central angle and the radius
+ 반지름은 제곱되어 영향이 더 큼 // The radius is squared, so it has a stronger effect
+ 여기서도 45° 조각이 60° 조각보다 큼 // Here the 45° slice is larger than the 60° slice
@g1u9
= 삼각기둥 텐트 // A prism-shaped tent
A 텐트는 밑면이 이등변삼각형인 삼각기둥입니다. 삼각형의 밑변은 1.6 m, 높이는 1.5 m, 빗변은 1.7 m이고 텐트의 길이는 2 m입니다. 부피와, 바닥까지 포함한 겉넓이를 구하세요. // A tent is a triangular prism. The triangular end has base 1.6 m, height 1.5 m and equal sides 1.7 m, and the tent is 2 m long. Find its volume and its surface area including the floor.
+ 밑넓이 {1|2} × 1.6 × 1.5 = 1.2 m² // End area: {1|2} × 1.6 × 1.5 = 1.2 m²
+ 부피 1.2 × 2 = 2.4 m³ // Volume: 1.2 × 2 = 2.4 m³
+ 옆면 (1.6 + 1.7 + 1.7) × 2 = 10 m² // Sides: (1.6 + 1.7 + 1.7) × 2 = 10 m²
+ 겉넓이 2 × 1.2 + 10 = 12.4 m² // Surface area: 2 × 1.2 + 10 = 12.4 m²
= 아이스크림콘 // An ice cream cone
A 반지름 3 cm, 높이 12 cm인 원뿔 모양 콘 위에 반지름 3 cm인 반구 모양 아이스크림이 있습니다. 반구가 녹아 콘에 흘러들면 넘칠까요? π를 써서 답하세요. // A cone of radius 3 cm and height 12 cm holds a hemisphere of ice cream of radius 3 cm on top. The cone is empty inside. If the ice cream melts into it, will it overflow? Answer in terms of π.
~ so; cone; 3; 12
+ 콘의 부피 {1|3}π × 3^2 × 12 = 36π cm³ // Cone: {1|3}π × 3^2 × 12 = 36π cm³
+ 반구의 부피 {1|2} × {4|3}π × 3^3 = 18π cm³ // Hemisphere: {1|2} × {4|3}π × 3^3 = 18π cm³
+ 18π < 36π이므로 넘치지 않고 콘의 반을 채움 // 18π < 36π, so it does not overflow; it fills half the cone
= 원뿔의 부피가 3분의 1인 까닭 // Why one third?
C 밑면과 높이가 같은 원기둥과 원뿔이 있습니다. 모래나 물을 써서 원뿔의 부피가 원기둥의 {1|3}임을 확인하는 실험을 설명하고, 밑면의 반지름을 2배로 할 때와 높이를 2배로 할 때 부피가 어떻게 달라지는지 쓰세요. // A cylinder and a cone have the same base and height. Describe an experiment with sand or water that shows the cone has {1|3} the volume. Then explain how the volume changes if the radius is doubled and if the height is doubled.
+ 원뿔에 가득 채워 원기둥에 부으면 세 번 만에 꼭 참 // Filling the cone and pouring it into the cylinder takes exactly three pours
+ 그래서 V = {1|3}πr^2 h // So V = {1|3}πr^2 h
+ 반지름은 제곱되므로 2배이면 부피는 4배 // The radius is squared, so doubling it makes the volume 4 times as large
+ 높이가 2배이면 부피는 2배 // Doubling the height doubles the volume
= 물에 잠긴 돌 // A stone under water
A 밑면의 반지름이 5 cm인 원기둥 그릇에 물이 8 cm 높이로 있습니다. 돌을 완전히 잠기게 넣었더니 물 높이가 11 cm가 되었습니다. 돌의 부피를 구하고, 같은 부피의 원뿔(밑면 반지름 5 cm)의 높이를 구하세요. // A cylindrical jar of radius 5 cm holds water 8 cm deep. When a stone is completely under water, the depth is 11 cm. Find the volume of the stone, and the height of a cone of radius 5 cm with the same volume.
+ 올라간 높이 11 − 8 = 3 cm // The water rises 11 − 8 = 3 cm
+ 돌의 부피 π × 5^2 × 3 = 75π cm³ // Stone: π × 5^2 × 3 = 75π cm³
+ {1|3}π × 5^2 × h = 75π
+ h = 9 cm
= 펼친 원뿔 // Unrolling a cone
T 원뿔 모양 종이컵의 모선은 12 cm이고, 펼치면 중심각이 120°인 부채꼴이 됩니다. 밑면의 반지름을 구하고, 필요한 종이의 넓이를 구하세요. // A paper cone cup has slant height 12 cm and unrolls into a sector with central angle 120°. Find the radius of its opening and the area of paper used.
~ sec; 120; 12; 120°
+ 부채꼴의 호의 길이는 2π × 12 × {120|360} = 8π // The arc is 2π × 12 × {120|360} = 8π
+ 호의 길이는 밑면의 둘레와 같음: 2πr = 8π // The arc equals the circumference of the opening: 2πr = 8π
+ r = 4 cm
+ 종이의 넓이 π × 12^2 × {120|360} = 48π cm² // Paper: π × 12^2 × {120|360} = 48π cm²
= 회전체의 단면 // Cross-sections of a solid of revolution
C 직각삼각형을 직각을 낀 한 변을 축으로 한 바퀴 돌립니다. 어떤 입체가 생기는지, 축을 품은 평면과 축에 수직인 평면으로 자를 때 단면이 각각 무엇인지 설명하세요. // A right triangle is spun once around one of the sides that form the right angle. What solid is made? Describe its cross-section when cut by a plane containing the axis, and by a plane perpendicular to the axis.
+ 원뿔이 생김 // A cone is made
+ 축을 품은 평면으로 자르면 이등변삼각형 // A plane containing the axis gives an isosceles triangle
+ 축의 양쪽에 똑같은 직각삼각형이 놓이기 때문 // The same right triangle appears on both sides of the axis
+ 축에 수직으로 자르면 원, 꼭짓점에 가까울수록 작아짐 // A perpendicular plane gives a circle that shrinks towards the tip
= 정다면체의 꼭짓점과 모서리 // Vertices and edges
A 정이십면체는 정삼각형 20개로 되어 있고 한 꼭짓점에 5개씩 모입니다. 모서리의 수와 꼭짓점의 수를 계산으로 구하고, (꼭짓점) − (모서리) + (면)의 값을 확인하세요. // An icosahedron is made of 20 equilateral triangles, with 5 meeting at each vertex. Calculate the number of edges and vertices, then check the value of vertices − edges + faces.
+ 변은 모두 20 × 3 = 60개, 두 면이 하나씩 함께 쓰므로 60 ÷ 2 = 30개 // The triangles have 20 × 3 = 60 sides, shared in pairs: 60 ÷ 2 = 30 edges
+ 꼭짓점도 60개인데 5개씩 모이므로 60 ÷ 5 = 12개 // They have 60 corners meeting in fives: 60 ÷ 5 = 12 vertices
+ 12 − 30 + 20 = 2
= 포장 상자 고르기 // Choosing a package
T 부피가 모두 64 cm³인 상자가 있습니다. ① 4 × 4 × 4 ② 2 × 4 × 8 ③ 1 × 8 × 8 (cm). 종이가 가장 적게 드는 상자를 찾고, 알게 된 점을 쓰세요. // Three boxes all have volume 64 cm³: ① 4 × 4 × 4 ② 2 × 4 × 8 ③ 1 × 8 × 8 (cm). Which uses the least cardboard? Say what you notice.
+ ① 6 × 4^2 = 96 cm²
+ ② 2 × (2 × 4 + 4 × 8 + 2 × 8) = 112 cm²
+ ③ 2 × (1 × 8 + 8 × 8 + 1 × 8) = 160 cm²
+ 정육면체가 가장 적게 듦 // The cube uses the least
+ 부피가 같으면 납작할수록 겉넓이가 커짐 // For the same volume, flatter boxes have more surface
= 물탱크 만들기 // Building a water tank
R 원기둥 모양 물탱크는 밑면의 반지름이 2 m, 높이가 5 m입니다. 뚜껑도 있습니다. // A cylindrical water tank has radius 2 m and height 5 m, with a lid.
~ so; cyl; 2; 5
?A 부피와 겉넓이를 π를 써서 구하세요. // Find its volume and surface area in terms of π.
+ 부피 π × 2^2 × 5 = 20π m³ // Volume: π × 2^2 × 5 = 20π m³
+ 밑면 두 개 2 × 4π = 8π, 옆면 2π × 2 × 5 = 20π // Two ends: 2 × 4π = 8π; curved side: 2π × 2 × 5 = 20π
+ 겉넓이 8π + 20π = 28π m² // Surface area: 8π + 20π = 28π m²
?T 같은 부피의 탱크를 반지름 1 m로 만들면 높이와 겉넓이는 얼마일까요? 어느 쪽이 재료가 적게 드나요? // A tank with the same volume has radius 1 m. Find its height and surface area. Which tank uses less material?
+ π × 1^2 × h = 20π에서 h = 20 m // π × 1^2 × h = 20π gives h = 20 m
+ 겉넓이 2 × π + 2π × 1 × 20 = 42π m² // Surface area: 2 × π + 2π × 1 × 20 = 42π m²
+ 28π < 42π이므로 반지름 2 m 탱크가 적게 듦 // 28π < 42π, so the 2 m tank uses less
?C 재료만 생각하면 안 되는 까닭을 두 가지 쓰고, 어떤 탱크를 권할지 말하세요. // Give two reasons why material is not the only thing to consider, and recommend a tank.
+ 20 m 탱크는 너무 높아 넘어지기 쉽고 만들기 어려움 // A 20 m tank is very tall, hard to build and may tip
+ 넓은 탱크는 자리를 많이 차지함 // A wide tank takes up more ground
+ 계산 결과와 상황을 함께 들어 하나를 권함 // Recommends one tank using both the numbers and the situation
= 구슬과 원기둥 // Balls in a can
R 반지름이 r인 구가 꼭 맞게 들어가는 원기둥이 있습니다. 원기둥의 높이는 구의 지름과 같습니다. // A sphere of radius r fits exactly inside a cylinder whose height equals the diameter of the sphere.
?A r = 6 cm일 때 구와 원기둥의 부피를 π를 써서 구하세요. // Find the volumes of the sphere and cylinder when r = 6 cm, in terms of π.
+ 구 {4|3}π × 6^3 = 288π cm³ // Sphere: {4|3}π × 6^3 = 288π cm³
+ 원기둥의 높이는 12 cm // The cylinder is 12 cm high
+ 원기둥 π × 6^2 × 12 = 432π cm³ // Cylinder: π × 6^2 × 12 = 432π cm³
?T 부피의 비와 겉넓이의 비를 r을 써서 구하고, 무엇을 알게 되었는지 쓰세요. // Use r to find the ratio of the volumes and the ratio of the surface areas. What do you notice?
+ 부피의 비 {4|3}πr^3 : 2πr^3 = 2 : 3 // Volumes: {4|3}πr^3 : 2πr^3 = 2 : 3
+ 원기둥의 겉넓이 2πr^2 + 2πr × 2r = 6πr^2 // Cylinder surface: 2πr^2 + 2πr × 2r = 6πr^2
+ 겉넓이의 비 4πr^2 : 6πr^2 = 2 : 3 // Surface areas: 4πr^2 : 6πr^2 = 2 : 3
+ 부피도 겉넓이도 2 : 3으로 같음 // Both ratios are 2 : 3
?C r이 달라져도 비가 바뀌지 않는 까닭을 설명하세요. // Explain why the ratio does not depend on r.
+ 두 부피에 모두 πr^3이 들어 있어 비에서 지워짐 // Both volumes contain πr^3, which cancels in the ratio
+ 크기가 달라도 두 도형이 함께 같은 비율로 커짐 // When r grows, both solids grow by the same factor
+ 남는 수는 {4|3}과 2뿐 // Only {4|3} and 2 are left
@g1u10
= 줄기와 잎 그림 // A stem-and-leaf plot
A 표는 한 반 12명의 윗몸 일으키기 기록(회)을 줄기와 잎 그림으로 나타낸 것입니다. 중앙값과 최빈값을 구하고, 30회 이상인 학생이 전체의 몇 %인지 구하세요. // The table is a stem-and-leaf plot of sit-ups done by 12 students. Find the median and mode, and the percent of students who did 30 or more.
~ tb; 줄기//Stem,잎//Leaf/1,5 8/2,0 3 6 6 9/3,1 4 5/4,0 2
+ 작은 것부터 15, 18, 20, 23, 26, 26, 29, 31, 34, 35, 40, 42 // In order: 15, 18, 20, 23, 26, 26, 29, 31, 34, 35, 40, 42
+ 중앙값은 (26 + 29) ÷ 2 = 27.5회 // The median is (26 + 29) ÷ 2 = 27.5
+ 최빈값은 26회 // The mode is 26
+ 30회 이상은 5명, 5 ÷ 12 ≈ 0.417, 약 41.7% // 5 students did 30 or more: 5 ÷ 12 ≈ 0.417, about 41.7%
= 도수분포표에서 평균 // Mean from a frequency table
A 표는 학생 25명이 일주일 동안 운동한 시간입니다. 빈칸을 채우고 계급값을 써서 평균을 구하세요. // The table shows the hours 25 students exercised in a week. Fill in the missing number, then use the class midpoints to find the mean.
~ tb; 시간//hours,0–2,2–4,4–6,6–8/명//students,4,9,?,5
+ 25 − 4 − 9 − 5 = 7명 // 25 − 4 − 9 − 5 = 7 students
+ 계급값은 1, 3, 5, 7 // The midpoints are 1, 3, 5 and 7
+ 1 × 4 + 3 × 9 + 5 × 7 + 7 × 5 = 101
+ 101 ÷ 25 = 4.04시간 // 101 ÷ 25 = 4.04 hours
= 평균이 어울리지 않을 때 // When the mean misleads
C 한 마을의 집값은 40, 42, 45, 45, 48, 50, 210 (만 달러)입니다. 평균과 중앙값을 구하고, 이 마을의 보통 집값을 말할 때 어느 쪽이 어울리는지 설명하세요. // House prices in a village are 40, 42, 45, 45, 48, 50 and 210 (tens of thousands of dollars). Find the mean and median, and explain which one better describes a typical house.
+ 평균 (40 + 42 + 45 + 45 + 48 + 50 + 210) ÷ 7 ≈ 68.6 // Mean: (40 + 42 + 45 + 45 + 48 + 50 + 210) ÷ 7 ≈ 68.6
+ 중앙값은 45 // The median is 45
+ 210 하나가 평균을 크게 끌어올림 // The single value 210 pulls the mean up
+ 일곱 집 중 여섯 집이 평균보다 싸므로 중앙값이 어울림 // Six of the seven houses cost less than the mean, so the median fits better
= 상대도수로 비교하기 // Comparing with relative frequency
A 1학년 200명 중 70명, 2학년 250명 중 80명이 자전거로 학교에 옵니다. 상대도수를 구해 어느 학년이 자전거를 더 많이 타는 편인지 비교하고, 두 학년 전체의 상대도수도 구하세요. // In Grade 7, 70 of 200 students cycle to school. In Grade 8, 80 of 250 do. Use relative frequencies to compare the grades, and find the relative frequency for both grades together.
+ 1학년 70 ÷ 200 = 0.35 // Grade 7: 70 ÷ 200 = 0.35
+ 2학년 80 ÷ 250 = 0.32 // Grade 8: 80 ÷ 250 = 0.32
+ 수는 2학년이 많지만 비율은 1학년이 높음 // Grade 8 has more cyclists, but Grade 7 has the higher proportion
+ 전체 150 ÷ 450 ≈ 0.333 // Together: 150 ÷ 450 ≈ 0.333
= 조건에 맞는 자료 만들기 // Building a data set
T 자연수 다섯 개의 평균은 7, 중앙값은 8, 최빈값은 9이고 9는 두 번 나옵니다. 가능한 자료를 모두 구하세요. // Five natural numbers have mean 7, median 8 and mode 9, and 9 appears twice. Find every possible data set.
+ 합은 5 × 7 = 35 // The sum is 5 × 7 = 35
+ 작은 것부터 a, b, 8, 9, 9 // In order: a, b, 8, 9, 9
+ a + b = 35 − 26 = 9
+ a와 b는 서로 다르고 b < 8 // a and b are different, and b < 8
+ (2, 7), (3, 6), (4, 5)의 세 가지 // Three sets: (2, 7), (3, 6) or (4, 5) with 8, 9, 9
= 눈속임 그래프 // A misleading graph
C 한 광고의 막대그래프에서 A사의 판매량은 98, B사는 100인데 세로축이 95부터 시작해 B사 막대가 훨씬 길어 보입니다. 막대의 길이가 몇 배로 보이는지, 이 그래프가 왜 오해를 부르는지, 어떻게 고칠지 설명하세요. // In an advertisement’s bar graph, company A sold 98 and company B sold 100, but the vertical axis starts at 95. How many times as long does B’s bar look? Explain why the graph misleads and how to fix it.
+ 그려진 길이는 98 − 95 = 3과 100 − 95 = 5 // The drawn lengths are 98 − 95 = 3 and 100 − 95 = 5
+ B가 약 1.7배로 보임 // B looks about 1.7 times as long
+ 실제로는 100 ÷ 98 ≈ 1.02, 2%쯤 차이 // In fact 100 ÷ 98 ≈ 1.02, a difference of about 2%
+ 세로축을 0부터 그리거나 축이 잘렸음을 표시함 // Start the axis at 0, or clearly mark that it is cut
= 히스토그램 읽기 // Reading a histogram
A 히스토그램은 40명의 100 m 달리기 기록(초)입니다. 기록이 16초보다 빠른 학생은 전체의 몇 %이고, 빠른 쪽에서 20번째 학생은 어느 계급에 있을까요? // The histogram shows the 100 m times (seconds) of 40 students. What percent ran faster than 16 seconds, and which class contains the 20th fastest student?
~ tb; 초//seconds,12–14,14–16,16–18,18–20,20–22/명//students,3,11,14,8,4
+ 16초보다 빠른 학생은 3 + 11 = 14명 // Faster than 16 s: 3 + 11 = 14 students
+ 14 ÷ 40 = 0.35, 35% // 14 ÷ 40 = 0.35, which is 35%
+ 16~18초 계급까지는 14 + 14 = 28명 // Up to the 16–18 class there are 14 + 14 = 28 students
+ 20번째는 16초 이상 18초 미만 // The 20th is in the 16–18 second class
= 새 학생이 들어오면 // When a new student joins
T 9명의 키의 평균은 158 cm입니다. 한 명이 더 들어와 평균이 159 cm가 되었습니다. 새 학생의 키를 구하세요. 또 그 뒤 키가 163 cm인 학생이 나가면 평균은 얼마가 될까요? 소수 첫째 자리까지 구하세요. // Nine students have a mean height of 158 cm. One more joins and the mean becomes 159 cm. How tall is the new student? If a student who is 163 cm tall then leaves, what is the mean, to one decimal place?
+ 9명의 합 9 × 158 = 1422 // Total for nine: 9 × 158 = 1422
+ 10명의 합 10 × 159 = 1590 // Total for ten: 10 × 159 = 1590
+ 새 학생 1590 − 1422 = 168 cm // New student: 1590 − 1422 = 168 cm
+ 나간 뒤 (1590 − 163) ÷ 9 ≈ 158.6 cm // After one leaves: (1590 − 163) ÷ 9 ≈ 158.6 cm
= 잠자는 시간 조사 // A sleep survey
R 표는 학생 30명이 하루에 자는 시간입니다. // The table shows how long 30 students sleep each night.
~ tb; 시간//hours,5–6,6–7,7–8,8–9,9–10/명//students,2,7,12,6,3
?A 7시간 이상 자는 학생의 비율과 계급값으로 구한 평균을 구하세요. // Find the percent who sleep 7 hours or more, and the mean using class midpoints.
+ (12 + 6 + 3) ÷ 30 = 0.7, 70% // (12 + 6 + 3) ÷ 30 = 0.7, which is 70%
+ 5.5 × 2 + 6.5 × 7 + 7.5 × 12 + 8.5 × 6 + 9.5 × 3 = 226
+ 226 ÷ 30 ≈ 7.5시간 // 226 ÷ 30 ≈ 7.5 hours
?T 8시간 이상 자는 학생을 적어도 절반으로 늘리려면 몇 명이 더 8시간 이상 자야 할까요? 다른 반은 40명 중 14명이 8시간 이상 잡니다. 어느 반이 나은가요? // How many more students must sleep 8 hours or more to make that at least half the class? In another class, 14 of 40 sleep 8 hours or more. Which class does better now?
+ 지금 8시간 이상은 6 + 3 = 9명 // Now 6 + 3 = 9 students sleep 8 hours or more
+ 절반은 15명이므로 6명 더 // Half is 15, so 6 more students
+ 이 반 9 ÷ 30 = 0.3, 다른 반 14 ÷ 40 = 0.35 // This class 9 ÷ 30 = 0.3; the other 14 ÷ 40 = 0.35
+ 다른 반이 조금 나음 // The other class does slightly better
?C 계급값으로 구한 평균이 진짜 평균과 조금 다를 수 있는 까닭을 설명하세요. // Explain why the mean from class midpoints may differ a little from the true mean.
+ 표만으로는 한 사람 한 사람의 시간을 알 수 없음 // The table hides each student’s exact time
+ 한 계급의 모두가 가운데 값이라고 치고 계산함 // We pretend everyone in a class has the middle value
+ 실제로 한쪽에 몰려 있으면 차이가 생김 // If the real values bunch to one side, the result is off
= 농구 선수 고르기 // Choosing a basketball player
R 두 선수가 다섯 경기에서 넣은 점수입니다. 하나: 12, 14, 15, 15, 19   두리: 5, 8, 15, 20, 27 // Two players scored these points in five games. Hana: 12, 14, 15, 15, 19   Duri: 5, 8, 15, 20, 27
?A 두 선수의 평균과 중앙값을 구하세요. // Find the mean and median for each player.
+ 하나 75 ÷ 5 = 15, 중앙값 15 // Hana: 75 ÷ 5 = 15, median 15
+ 두리 75 ÷ 5 = 15, 중앙값 15 // Duri: 75 ÷ 5 = 15, median 15
+ 평균과 중앙값이 모두 같음 // Their means and medians are the same
?T 범위를 비교하고, 여섯째 경기에서 두리가 몇 점을 넣어야 평균이 17점이 되는지 구하세요. // Compare their ranges, and find how many points Duri needs in a sixth game for a mean of 17.
+ 하나의 범위 19 − 12 = 7, 두리의 범위 27 − 5 = 22 // Ranges: Hana 19 − 12 = 7, Duri 27 − 5 = 22
+ 여섯 경기의 합은 6 × 17 = 102 // Six games need a total of 6 × 17 = 102
+ 102 − 75 = 27점 // 102 − 75 = 27 points
?C 꼭 15점쯤 필요한 경기와 25점 넘게 필요한 경기에 각각 누구를 내보낼지 까닭과 함께 쓰세요. // Whom would you choose when you need about 15 points for sure, and when you need more than 25? Give reasons.
+ 고른 점수가 필요하면 범위가 작은 하나 // For a steady score choose Hana, whose range is small
+ 25점이 넘은 적이 있는 사람은 두리뿐 // Only Duri has ever scored more than 25
+ 평균이 같아도 흩어진 정도가 다르면 선택이 달라짐 // Equal means with different spread can lead to different choices
`);
