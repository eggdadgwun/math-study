/* 서술형 연습 10문제 (중3 5~7단원) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@g3u5
= 세 변에서 삼각비 구하기 // Ratios from the sides
A ∠C = 90°인 직각삼각형 ABC에서 AB = 17, BC = 8입니다. sin A, cos A, tan A를 구하고 sin A = cos B임을 확인하세요. // In right triangle ABC with ∠C = 90°, AB = 17 and BC = 8. Find sin A, cos A and tan A, and check that sin A = cos B.
~ rt; ?; 8; 17; A
+ AC = √(17^2 − 8^2) = 15
+ sin A = {8|17}, cos A = {15|17}, tan A = {8|15}
+ cos B = {BC|AB} = {8|17}로 sin A와 같음 // cos B = {BC|AB} = {8|17}, the same as sin A
= 특수한 각의 값 // Special angles
A 다음을 계산하세요.  2 sin 60° × tan 30° + cos 45° × sin 45° // Evaluate.  2 sin 60° × tan 30° + cos 45° × sin 45°
+ sin 60° = {√(3)|2}, tan 30° = {√(3)|3}
+ 2 × {√(3)|2} × {√(3)|3} = 1
+ cos 45° × sin 45° = {√(2)|2} × {√(2)|2} = {1|2}
+ 1 + {1|2} = {3|2}
= 삼각비는 왜 크기와 상관없을까 // Why size does not matter
C 한 예각이 40°인 직각삼각형을 작게도 크게도 그릴 수 있습니다. 그런데도 sin 40°의 값이 하나로 정해지는 까닭을 닮음을 써서 설명하세요. // Right triangles with a 40° angle can be small or large. Use similarity to explain why sin 40° still has one fixed value.
+ 40°와 90°가 같으므로 AA로 모두 닮음 // They share angles of 40° and 90°, so all are similar by AA
+ 닮은 삼각형은 대응하는 변의 비가 같음 // Similar triangles have equal ratios of matching sides
+ 그래서 (높이) ÷ (빗변)이 크기와 상관없이 같음 // So opposite ÷ hypotenuse is the same at any size
+ 각이 달라져야만 값이 달라짐 // Only a change of angle changes the value
= 연줄의 길이 // The length of a kite string
A 연줄이 땅과 이루는 각이 52°이고 연은 손보다 45 m 높이 있습니다. 연줄의 길이와, 연 바로 아래까지의 거리를 소수 첫째 자리까지 구하세요. sin 52° ≈ 0.788, tan 52° ≈ 1.280 // A kite string makes a 52° angle with the ground, and the kite is 45 m above your hand. Find the length of the string and the distance to the point below the kite, to one decimal place. sin 52° ≈ 0.788, tan 52° ≈ 1.280
~ rt; d; 45; ?; 52°
+ sin 52° = {45|L}
+ L = 45 ÷ 0.788 ≈ 57.1 m
+ tan 52° = {45|d}
+ d = 45 ÷ 1.280 ≈ 35.2 m
= 두 곳에서 본 탑 // A tower from two places
T 평평한 땅에서 탑 꼭대기를 올려다본 각이 30°였습니다. 탑 쪽으로 40 m 걸어가니 60°가 되었습니다. 탑의 높이를 구하고, 처음 위치에서 탑까지의 거리도 구하세요. 눈높이는 생각하지 않습니다. // From flat ground, the angle of elevation of a tower is 30°. After walking 40 m towards it, the angle is 60°. Find the height of the tower and the starting distance. Ignore eye height.
~ gr; -5,68,-5,40; =; !; G0,0,60,0; G0,0,60,34.64; G40,0,60,34.64; G60,0,60,34.64; p0,0; p40,0; x40; t62,17,h; t6,3.5,30°; t44,4,60°
+ 처음 거리를 x라 하면 h = x tan 30° = (x − 40) tan 60° // Let the starting distance be x: h = x tan 30° = (x − 40) tan 60°
+ {x|√(3)} = √(3)(x − 40)
+ x = 3(x − 40)에서 x = 60 m // x = 3(x − 40) gives x = 60 m
+ h = {60|√(3)} = 20√(3) m
= 각이 커지면 // As the angle grows
C 각 A가 0°에서 90°로 커질 때 sin A, cos A, tan A가 어떻게 달라지는지, 반지름이 1인 사분원을 써서 설명하세요. // Use a quarter circle of radius 1 to explain how sin A, cos A and tan A change as angle A goes from 0° to 90°.
~ gr; -0.1,1.35,-0.1,1.35; =; Q1; G0,0,0.766,0.643; G0.766,0,0.766,0.643; p0.766,0.643; x1; y1; t0.8,0.3,sin A; t0.2,0.05,A
+ sin A는 점의 높이라 0에서 1로 커짐 // sin A is the height of the point, growing from 0 to 1
+ cos A는 점의 가로라 1에서 0으로 작아짐 // cos A is its horizontal distance, shrinking from 1 to 0
+ tan A는 {sin A|cos A}로 0에서 시작해 끝없이 커짐 // tan A = {sin A|cos A} starts at 0 and grows without limit
+ 90°에서는 cos A = 0이라 tan A가 정해지지 않음 // At 90° cos A = 0, so tan A is undefined
= 삼각형 땅의 넓이 // A triangular lot
A 두 변이 30 m와 24 m이고 끼인각이 45°인 삼각형 모양 땅의 넓이를 구하고, 끼인각이 135°로 바뀌면 넓이가 어떻게 되는지 설명하세요. // A triangular lot has sides 30 m and 24 m with a 45° angle between them. Find its area. What happens to the area if the angle is 135° instead?
+ S = {1|2} × 30 × 24 × sin 45°
+ 360 × {√(2)|2} = 180√(2) m²
+ 둔각이면 sin(180° − 135°) = sin 45° // For an obtuse angle use sin(180° − 135°) = sin 45°
+ 높이가 같으므로 넓이도 180√(2) m²로 같음 // The height is the same, so the area is also 180√(2) m²
= 정육각형의 넓이 // Area of a regular hexagon
T 반지름이 10 cm인 원에 내접하는 정육각형과 정십이각형의 넓이를 삼각비로 구하고, 원의 넓이(약 314 cm²)와 비교하세요. √(3) ≈ 1.732 // Use trigonometry to find the areas of a regular hexagon and a regular 12-sided polygon inscribed in a circle of radius 10 cm. Compare them with the circle, about 314 cm². √(3) ≈ 1.732
+ 정육각형은 끼인각 60°인 삼각형 6개 // The hexagon is 6 triangles with central angle 60°
+ 6 × {1|2} × 10^2 × {√(3)|2} = 150√(3) ≈ 259.8 cm²
+ 정십이각형은 끼인각 30°인 삼각형 12개 // The 12-sided polygon is 12 triangles with central angle 30°
+ 12 × {1|2} × 10^2 × {1|2} = 300 cm²
+ 변이 많아질수록 원의 넓이에 가까워짐 // More sides bring the area closer to the circle’s
= 장애인용 경사로 // An accessible ramp
R 건물 입구가 땅보다 0.75 m 높습니다. 경사로의 각은 5°보다 크면 안 됩니다. sin 5° ≈ 0.087, tan 5° ≈ 0.0875 // A doorway is 0.75 m above the ground. A ramp may not be steeper than 5°. sin 5° ≈ 0.087, tan 5° ≈ 0.0875
?A 경사로가 차지하는 바닥의 가장 짧은 길이와 그때 경사로 판의 길이를 구하세요. // Find the shortest ground length the ramp can have, and the length of the ramp surface then.
+ tan 5° = {0.75|x}
+ x = 0.75 ÷ 0.0875 ≈ 8.57 m
+ 판의 길이 0.75 ÷ 0.087 ≈ 8.62 m // Surface: 0.75 ÷ 0.087 ≈ 8.62 m
?T 입구 앞에 6 m의 자리밖에 없습니다. 중간에 1.5 m 길이의 평평한 곳을 두고 방향을 바꾸는 경사로를 설계하고, 규칙을 지키는지 계산으로 보이세요. // Only 6 m of space is available. Design a ramp that turns back at a flat landing 1.5 m long, and show by calculation that it meets the rule.
+ 한 줄에 쓸 수 있는 경사 길이 6 − 1.5 = 4.5 m // Each run can use 6 − 1.5 = 4.5 m
+ 두 줄이면 4.5 × 2 = 9 m // Two runs give 4.5 × 2 = 9 m
+ 9 > 8.57이므로 5°보다 완만함 // 9 > 8.57, so the slope is gentler than 5°
+ 한 줄마다 0.375 m씩 오름 // Each run rises 0.375 m
?C 각이 두 배가 되면 필요한 바닥 길이가 어떻게 되는지, 왜 규칙이 각을 제한하는지 설명하세요. // Explain roughly what happens to the ground length if the angle doubles, and why the rule limits the angle.
+ 각이 작을 때 tan은 각에 거의 비례하므로 바닥 길이는 거의 반 // For small angles tan is nearly proportional to the angle, so the length is about halved
+ 짧아지지만 가팔라짐 // The ramp is shorter but steeper
+ 휠체어를 밀어 올리기 힘들고 내려올 때 위험함 // Steep ramps are hard to climb and dangerous going down
= 드론으로 재는 강의 폭 // Measuring a river by drone
R 드론이 강 위 60 m 높이에 있습니다. 가까운 강가를 내려다본 각은 60°, 먼 강가를 내려다본 각은 30°이고, 두 곳은 드론에서 같은 쪽에 있습니다. // A drone hovers 60 m above the level of a river. The angle of depression to the near bank is 60° and to the far bank 30°. Both banks are on the same side of the drone.
~ gr; -5,112,-5,68; =; !; G0,0,103.92,0; G0,60,34.64,0; G0,60,103.92,0; G0,0,0,60; p0,60; p34.64,0; p103.92,0; y60
?A 드론 바로 아래에서 두 강가까지의 거리를 √를 써서 구하세요. // Find the distances from the point below the drone to each bank, using radicals.
+ 내려다본 각은 땅에서 올려다본 각과 같음 // The angle of depression equals the angle of elevation from the ground
+ 가까운 쪽 60 ÷ √(3) = 20√(3) m // Near bank: 60 ÷ √(3) = 20√(3) m
+ 먼 쪽 60 × √(3) = 60√(3) m // Far bank: 60 × √(3) = 60√(3) m
?T 강의 폭을 구하고, 드론이 20 m 내려가면 먼 강가를 내려다본 각의 tan 값이 어떻게 되는지 구하세요. // Find the width of the river. If the drone drops 20 m, what is the tangent of the new angle of depression to the far bank?
+ 60√(3) − 20√(3) = 40√(3) m, 약 69 m // 60√(3) − 20√(3) = 40√(3) m, about 69 m
+ 새 높이 60 − 20 = 40 m // New height: 60 − 20 = 40 m
+ {40|60√(3)} = {2√(3)|9} ≈ 0.385
+ tan 30° ≈ 0.577보다 작으므로 각이 작아짐 // This is less than tan 30° ≈ 0.577, so the angle is smaller
?C 드론의 높이를 5 m 잘못 알았다면 강의 폭은 얼마나 틀리는지 설명하세요. // If the height was wrong by 5 m, explain how far off the width would be.
+ 폭은 높이 × (√(3) − {1|√(3)}) = 높이 × {2√(3)|3} // Width = height × (√(3) − {1|√(3)}) = height × {2√(3)|3}
+ 높이에 비례함 // It is proportional to the height
+ 5 × 1.155 ≈ 5.8 m 틀림 // The error is 5 × 1.155 ≈ 5.8 m
@g3u6
= 원주각과 중심각 // Inscribed and central angles
A 원 O 위에 세 점 A, B, C가 있고 ∠BAC = 48°입니다. ∠BOC와 ∠OBC를 구하세요. 점 A가 같은 호 위에서 움직이면 ∠BAC는 어떻게 되나요? // A, B and C lie on circle O with ∠BAC = 48°. Find ∠BOC and ∠OBC. What happens to ∠BAC if A moves along the same arc?
~ ci; in; ?; 48°
+ ∠BOC = 2 × 48 = 96°
+ OB = OC이므로 ∠OBC = (180 − 96) ÷ 2 = 42° // OB = OC, so ∠OBC = (180 − 96) ÷ 2 = 42°
+ 같은 호에 대한 원주각은 같으므로 48° 그대로 // Angles on the same arc are equal, so it stays 48°
= 접선의 길이 // The length of a tangent
A 원 밖의 점 P에서 반지름 8 cm인 원 O에 접선 PA, PB를 그었습니다. PO = 17 cm일 때 PA의 길이와 사각형 PAOB의 넓이를 구하세요. // Tangents PA and PB are drawn from P to a circle with centre O and radius 8 cm. If PO = 17 cm, find PA and the area of quadrilateral PAOB.
~ ci; tan; ?; 8; 17
+ 접선과 반지름은 수직: ∠PAO = 90° // A tangent is perpendicular to the radius: ∠PAO = 90°
+ PA = √(17^2 − 8^2) = 15 cm
+ △PAO와 △PBO는 합동 // △PAO and △PBO are congruent
+ 넓이 2 × {1|2} × 15 × 8 = 120 cm² // Area: 2 × {1|2} × 15 × 8 = 120 cm²
= 반원에 대한 원주각 // The angle in a semicircle
C 지름 AB의 양 끝과 원 위의 다른 점 C를 이으면 늘 ∠ACB = 90°입니다. 이등변삼각형 두 개를 써서 까닭을 설명하세요. // Join the ends of diameter AB to any other point C on the circle. Use two isosceles triangles to explain why ∠ACB is always 90°.
+ OA = OC이므로 ∠OAC = ∠OCA = x // OA = OC, so ∠OAC = ∠OCA = x
+ OB = OC이므로 ∠OBC = ∠OCB = y // OB = OC, so ∠OBC = ∠OCB = y
+ △ABC의 내각의 합 2x + 2y = 180° // The angles of △ABC give 2x + 2y = 180°
+ ∠ACB = x + y = 90°
= 깨진 접시 // A broken plate
A 깨진 둥근 접시 조각에서 현의 길이가 24 cm, 현의 중점에서 호까지의 높이가 8 cm였습니다. 접시의 반지름을 구하세요. // On a piece of a broken round plate, a chord is 24 cm long and the arc rises 8 cm above its midpoint. Find the radius of the plate.
+ 현의 수직이등분선은 원의 중심을 지남 // The perpendicular bisector of a chord passes through the centre
+ 반지름 r에 대해 중심에서 현까지는 r − 8 // The centre is r − 8 from the chord
+ r^2 = (r − 8)^2 + 12^2
+ 16r = 208에서 r = 13 cm // 16r = 208 gives r = 13 cm
= 원에 내접하는 사각형 // A quadrilateral in a circle
T 원에 내접하는 사각형 ABCD에서 ∠A = (3x + 10)°, ∠B = (2x + 20)°, ∠C = (2x + 20)°입니다. 네 각을 모두 구하고, 이 사각형에 평행한 변이 있는지 알아보세요. // Quadrilateral ABCD is inscribed in a circle with ∠A = (3x + 10)°, ∠B = (2x + 20)° and ∠C = (2x + 20)°. Find all four angles, and decide whether any sides are parallel.
+ 마주 보는 각의 합 180°: 5x + 30 = 180, x = 30 // Opposite angles add to 180°: 5x + 30 = 180, so x = 30
+ ∠A = 100°, ∠B = 80°, ∠C = 80°
+ ∠D = 180 − 80 = 100°
+ ∠A + ∠B = 180°이므로 AD와 BC가 평행 // ∠A + ∠B = 180°, so AD is parallel to BC
= 중심 찾기 // Finding the centre
C 둥근 탁자의 중심을 직각자(ㄱ자) 하나만 가지고 찾는 방법을 설명하고, 왜 되는지 원의 성질로 말하세요. // Explain how to find the centre of a round table using only a carpenter’s square (a right angle), and say which circle property makes it work.
+ 직각의 꼭짓점을 테두리에 대고 두 변이 테두리와 만나는 점을 표시함 // Put the corner on the rim and mark where the two arms meet the rim
+ 두 점을 이은 선분은 지름 // The segment joining the marks is a diameter
+ 원주각이 90°이면 그 호는 반원이기 때문 // An inscribed angle of 90° stands on a semicircle
+ 다른 곳에서 한 번 더 하면 두 지름이 만나는 점이 중심 // Repeat elsewhere; the two diameters cross at the centre
= 두 접선이 이루는 각 // The angle between two tangents
A 점 P에서 원 O에 그은 두 접선의 접점이 A, B이고 ∠APB = 50°입니다. ∠AOB, ∠PAB를 구하고, 원 위의 점 C(긴 호 쪽)에 대해 ∠ACB를 구하세요. // Tangents from P touch circle O at A and B, and ∠APB = 50°. Find ∠AOB and ∠PAB. For a point C on the longer arc, find ∠ACB.
+ 사각형 PAOB에서 ∠AOB = 360 − 90 − 90 − 50 = 130° // In PAOB, ∠AOB = 360 − 90 − 90 − 50 = 130°
+ PA = PB이므로 ∠PAB = (180 − 50) ÷ 2 = 65° // PA = PB, so ∠PAB = (180 − 50) ÷ 2 = 65°
+ ∠ACB = 130 ÷ 2 = 65°
= 원에 외접하는 사각형 // A quadrilateral around a circle
T 원에 외접하는 사각형 ABCD는 AB + CD = AD + BC임을 보이고, AB = 9, BC = 11, CD = x + 4, AD = 2x일 때 둘레를 구하세요. // Quadrilateral ABCD is drawn around a circle, with every side tangent to it. Show that AB + CD = AD + BC. If AB = 9, BC = 11, CD = x + 4 and AD = 2x, find the perimeter.
+ 한 점에서 그은 두 접선의 길이는 같음: 꼭짓점마다 a, b, c, d // Two tangents from a point are equal; call them a, b, c, d at the vertices
+ AB + CD = (a + b) + (c + d), AD + BC = (a + d) + (b + c)로 같음 // AB + CD = (a + b) + (c + d) and AD + BC = (a + d) + (b + c), which are equal
+ 9 + x + 4 = 2x + 11에서 x = 2 // 9 + x + 4 = 2x + 11 gives x = 2
+ 둘레 9 + 11 + 6 + 4 = 30 // Perimeter: 9 + 11 + 6 + 4 = 30
= 원형 극장의 자리 // Seats in a round theatre
R 둥근 극장의 무대는 원의 한 현 AB이고 관객은 큰 호 쪽 테두리에 앉습니다. 원의 반지름은 20 m, AB = 20 m입니다. // In a round theatre the stage is a chord AB, and the audience sits along the rim on the longer arc. The radius is 20 m and AB = 20 m.
?A 중심각 ∠AOB와, 관객이 무대의 양 끝을 보는 각을 구하세요. // Find the central angle ∠AOB and the angle at which a person in the audience sees the two ends of the stage.
+ OA = OB = AB = 20이므로 정삼각형 // OA = OB = AB = 20, an equilateral triangle
+ ∠AOB = 60°
+ 원주각 60 ÷ 2 = 30° // The inscribed angle is 60 ÷ 2 = 30°
?T 무대를 45°로 보이게 하려면 AB를 몇 m로 해야 할까요? 그때 중심에서 무대까지의 거리도 구하세요. // How long must AB be so that the audience sees it at 45°? How far is the stage from the centre then?
+ 중심각이 90°가 되어야 함 // The central angle must be 90°
+ AB = √(20^2 + 20^2) = 20√(2) m, 약 28.3 m // AB = √(20^2 + 20^2) = 20√(2) m, about 28.3 m
+ 중심에서 현까지 거리는 현의 반과 같은 10√(2) m, 약 14.1 m // The distance from the centre is half the chord: 10√(2) m, about 14.1 m
?C 테두리에 앉은 사람은 모두 무대를 같은 크기의 각으로 보지만, 안쪽에 앉은 사람은 더 큰 각으로 보는 까닭을 설명하세요. // Explain why everyone on the rim sees the stage at the same angle, while someone sitting inside the circle sees it at a larger angle.
+ 같은 호 AB에 대한 원주각은 모두 같음 // Inscribed angles on the same arc AB are equal
+ 안쪽의 점 Q에서 선을 테두리까지 늘이면 삼각형이 생김 // From an inside point Q, extend a line to the rim to form a triangle
+ ∠AQB는 그 삼각형의 외각이라 원주각보다 큼 // ∠AQB is an exterior angle of that triangle, so it is larger than the inscribed angle
= 바퀴와 벨트 // Wheels and a belt
R 반지름이 3 cm와 8 cm인 두 바퀴의 중심 사이는 13 cm입니다. 두 바퀴에 곧은 막대를 걸쳐 같은 쪽에서 모두 닿게 합니다. // Two wheels of radius 3 cm and 8 cm have centres 13 cm apart. A straight bar touches both wheels on the same side.
~ gr; -4,22,-9,9; =; !; O0,0,3,3; O13,0,8,8; G-1.154,2.769,9.923,7.385; G0,0,13,0; G0,0,-1.154,2.769; G13,0,9.923,7.385; p0,0; p13,0
?A 두 접점 사이의 막대의 길이를 구하세요. // Find the length of the bar between the two points of contact.
+ 두 반지름은 막대에 수직이라 서로 평행 // Both radii are perpendicular to the bar, so they are parallel
+ 작은 원의 중심에서 막대에 평행한 선을 그으면 직각삼각형, 변은 13과 8 − 3 = 5 // A line from the small centre parallel to the bar makes a right triangle with sides 13 and 8 − 3 = 5
+ √(13^2 − 5^2) = 12 cm
?T 막대가 두 바퀴 사이를 가로질러 서로 다른 쪽에서 닿으려면 접점 사이의 길이는 얼마일까요? // If the bar crosses between the wheels and touches them on opposite sides, how long is it between the points of contact?
+ 반지름이 반대쪽을 향하므로 변은 8 + 3 = 11 // The radii point opposite ways, so the side is 8 + 3 = 11
+ √(13^2 − 11^2) = √(48)
+ 4√(3) cm, 약 6.9 cm // 4√(3) cm, about 6.9 cm
?C 중심 사이의 거리가 11 cm보다 짧아지면 (b)의 막대를 놓을 수 없는 까닭을 설명하세요. // Explain why the bar in (b) is impossible when the centres are less than 11 cm apart.
+ 3 + 8 = 11이므로 11 cm이면 두 바퀴가 바깥에서 닿음 // 3 + 8 = 11, so at 11 cm the wheels touch
+ 더 가까우면 겹쳐서 사이로 지나갈 자리가 없음 // Any closer and they overlap, leaving no gap
+ 식으로도 d^2 − 11^2이 음수가 되어 길이가 없음 // In the formula, d^2 − 11^2 becomes negative, so there is no length
@g3u7
= 표준편차 구하기 // Finding a standard deviation
A 다섯 학생의 턱걸이 횟수는 4, 7, 8, 10, 11입니다. 평균, 분산, 표준편차를 구하세요. // Five students did 4, 7, 8, 10 and 11 pull-ups. Find the mean, variance and standard deviation.
~ tb; 회//count,4,7,8,10,11/편차//deviation,?,?,?,?,?
+ 평균 40 ÷ 5 = 8 // Mean: 40 ÷ 5 = 8
+ 편차 −4, −1, 0, 2, 3 // Deviations −4, −1, 0, 2, 3
+ 분산 (16 + 1 + 0 + 4 + 9) ÷ 5 = 6 // Variance: (16 + 1 + 0 + 4 + 9) ÷ 5 = 6
+ 표준편차 √(6) ≈ 2.4 // Standard deviation: √(6) ≈ 2.4
= 상자그림 그리기 // Making a box plot
A 11일 동안의 최고 기온(°C)은 12, 15, 15, 17, 18, 20, 21, 23, 24, 27, 30입니다. 다섯 수 요약을 구해 상자그림을 설명하고, 사분위수 범위를 구하세요. // The high temperatures (°C) on 11 days were 12, 15, 15, 17, 18, 20, 21, 23, 24, 27 and 30. Find the five-number summary, describe the box plot, and find the interquartile range.
~ bx; 12,15,20,24,30; 123
+ 최솟값 12, 최댓값 30, 중앙값 20(여섯째) // Minimum 12, maximum 30, median 20 (the sixth value)
+ Q1은 앞 다섯 개의 가운데 15, Q3은 뒤 다섯 개의 가운데 24 // Q1 is 15, the middle of the first five; Q3 is 24, the middle of the last five
+ 상자는 15에서 24까지, 선은 20 // The box runs from 15 to 24 with a line at 20
+ 사분위수 범위 24 − 15 = 9°C // Interquartile range: 24 − 15 = 9°C
= 편차의 합은 왜 0일까 // Why deviations add to 0
C 편차를 그대로 평균 내지 않고 제곱하는 까닭을 설명하세요. 자료 2, 5, 11을 써도 좋습니다. // Explain why we square the deviations instead of simply averaging them. You may use the data 2, 5, 11.
+ 평균은 6, 편차는 −4, −1, 5 // The mean is 6 and the deviations are −4, −1, 5
+ 편차의 합은 늘 0이라 흩어진 정도를 알 수 없음 // Deviations always add to 0, so they cannot show the spread
+ 제곱하면 모두 0 이상이 되어 지워지지 않음 // Squares are never negative, so they do not cancel
+ 마지막에 제곱근을 씌워 처음 단위로 돌림 // Taking the square root at the end returns to the original unit
= 자료를 바꾸면 // Changing every value
A 어떤 시험의 평균은 62점, 표준편차는 8점입니다. 모두에게 5점을 더 주는 방법과 점수를 모두 1.1배 하는 방법에서 평균과 표준편차가 각각 어떻게 되는지 구하세요. // A test has mean 62 and standard deviation 8. Find the new mean and standard deviation if everyone gets 5 more marks, and if every mark is multiplied by 1.1.
+ 5점 더하기: 평균 62 + 5 = 67 // Adding 5: mean 62 + 5 = 67
+ 편차가 그대로이므로 표준편차 8 // Deviations do not change, so the standard deviation is 8
+ 1.1배: 평균 62 × 1.1 = 68.2 // Multiplying: mean 62 × 1.1 = 68.2
+ 편차도 1.1배: 8 × 1.1 = 8.8 // Deviations also grow: 8 × 1.1 = 8.8
= 빠진 두 수 // Two missing values
T 다섯 수 3, 5, 9, a, b의 평균은 6이고 분산은 8입니다. a와 b를 구하세요. // The numbers 3, 5, 9, a and b have mean 6 and variance 8. Find a and b.
+ 합 30에서 a + b = 13 // The sum is 30, so a + b = 13
+ 편차 제곱의 합 40: 9 + 1 + 9 + (a − 6)^2 + (b − 6)^2 = 40 // The squared deviations add to 40: 9 + 1 + 9 + (a − 6)^2 + (b − 6)^2 = 40
+ (a − 6)^2 + (7 − a)^2 = 21
+ 2a^2 − 26a + 64 = 0, a^2 − 13a + 32 = 0
+ a, b = {13 ± √(41)|2}
= 상관관계와 원인 // Correlation and cause
C 아이스크림이 많이 팔린 날에 물놀이 사고도 많았다는 산점도가 있습니다. “아이스크림이 사고의 원인이다.”가 왜 잘못된 결론인지 설명하세요. // A scatter plot shows that days with high ice cream sales also have more swimming accidents. Explain why “ice cream causes accidents” is a wrong conclusion.
~ sp; 2,1/3,2/4,2/5,4/6,4/7,5/8,7/9,7
+ 산점도는 함께 커지는 양의 상관관계만 보여 줌 // The plot shows only that both rise together: a positive correlation
+ 더운 날씨라는 다른 까닭이 둘 다를 늘림 // A third factor, hot weather, increases both
+ 더우면 아이스크림도, 수영하는 사람도 많아짐 // On hot days more people buy ice cream and more people swim
+ 상관관계가 있다고 원인과 결과인 것은 아님 // Correlation does not prove cause and effect
= 두 반의 비교 // Comparing two classes
A 1반은 평균 74점, 표준편차 5점, 2반은 평균 74점, 표준편차 12점입니다. 점수가 고른 반을 고르고, 90점을 넘는 학생과 60점보다 낮은 학생이 많을 것 같은 반을 까닭과 함께 쓰세요. // Class 1 has mean 74 and standard deviation 5. Class 2 has mean 74 and standard deviation 12. Which class has more even marks? Which is more likely to have students above 90 and below 60? Give reasons.
+ 표준편차가 작은 1반이 고름 // Class 1, with the smaller standard deviation, is more even
+ 1반에서 90은 (90 − 74) ÷ 5 = 3.2배 떨어져 드묾 // In class 1, 90 is (90 − 74) ÷ 5 = 3.2 standard deviations away, which is rare
+ 2반에서는 16 ÷ 12 ≈ 1.3배라 흔함 // In class 2 it is only 16 ÷ 12 ≈ 1.3 away
+ 높은 점수와 낮은 점수 모두 2반에 많을 것 // Class 2 is likely to have more of both
= 추세선으로 예측하기 // Predicting with a trend line
T 표는 나무의 나이와 줄기의 둘레입니다. 처음과 끝 점을 지나는 직선을 추세선으로 삼아 식을 구하고, 12년과 60년일 때를 예측하세요. 어느 예측을 더 믿을 수 있나요? // The table shows the age and trunk circumference of trees. Use the line through the first and last points as a trend line, find its equation, and predict the circumference at 12 and 60 years. Which prediction is more reliable?
~ tb; 년//years,5,8,10,15,20/cm,21,29,37,50,66
+ 기울기 (66 − 21) ÷ (20 − 5) = 3 // Slope: (66 − 21) ÷ (20 − 5) = 3
+ 21 = 3 × 5 + b에서 b = 6, y = 3x + 6 // 21 = 3 × 5 + b gives b = 6, so y = 3x + 6
+ 12년: 3 × 12 + 6 = 42 cm // 12 years: 3 × 12 + 6 = 42 cm
+ 60년: 3 × 60 + 6 = 186 cm // 60 years: 3 × 60 + 6 = 186 cm
+ 12년은 자료의 범위 안, 60년은 멀리 벗어나 믿기 어려움 // 12 years is inside the data range; 60 years is far outside it and less reliable
= 배송 시간 비교 // Comparing delivery times
R 두 배송 회사의 배송 시간(일)을 다섯 번씩 조사했습니다. 가: 3, 3, 4, 5, 5   나: 1, 2, 4, 6, 7 // Two delivery companies were timed (in days) on five orders. A: 3, 3, 4, 5, 5   B: 1, 2, 4, 6, 7
?A 두 회사의 평균과 분산을 구하세요. // Find the mean and variance for each company.
+ 둘 다 평균 20 ÷ 5 = 4일 // Both have mean 20 ÷ 5 = 4 days
+ 가: (1 + 1 + 0 + 1 + 1) ÷ 5 = 0.8 // A: (1 + 1 + 0 + 1 + 1) ÷ 5 = 0.8
+ 나: (9 + 4 + 0 + 4 + 9) ÷ 5 = 5.2 // B: (9 + 4 + 0 + 4 + 9) ÷ 5 = 5.2
?T 회사 나의 여섯째 배송이 10일 걸렸습니다. 새 평균과 중앙값을 구하고 어느 쪽이 더 많이 바뀌는지 비교하세요. // Company B’s sixth delivery took 10 days. Find its new mean and median, and compare which changed more.
+ 새 평균 30 ÷ 6 = 5 // New mean: 30 ÷ 6 = 5
+ 1, 2, 4, 6, 7, 10의 중앙값 (4 + 6) ÷ 2 = 5 // Median of 1, 2, 4, 6, 7, 10: (4 + 6) ÷ 2 = 5
+ 둘 다 4에서 5로 1일 늘어남 // Both rose by 1 day, from 4 to 5
+ 만약 30일이 걸렸다면 평균만 크게 늘고 중앙값은 그대로 5 // Had it taken 30 days, the mean would jump but the median would stay 5
?C 생일 선물을 5일 안에 꼭 받아야 한다면 어느 회사를 고를지 평균과 분산을 모두 써서 설명하세요. // A birthday present must arrive within 5 days. Which company would you choose? Use both the mean and the variance.
+ 처음 다섯 번의 평균은 같아 평균만으로는 고를 수 없음 // The first five means are equal, so the mean alone cannot decide
+ 가는 분산이 작아 늘 3~5일에 도착 // A has a small variance and always arrived in 3 to 5 days
+ 나는 6일, 7일 걸린 적이 있어 위험하므로 가 // B took 6 or 7 days at times, so A is safer
= 수면과 게임 시간 // Sleep and gaming
R 여덟 학생의 하루 게임 시간(시간)과 수면 시간(시간)입니다: (0, 9), (1, 9), (1, 8.5), (2, 8), (3, 7.5), (3, 7), (4, 6.5), (5, 8.5) // For eight students, the pairs show daily hours of gaming and of sleep: (0, 9), (1, 9), (1, 8.5), (2, 8), (3, 7.5), (3, 7), (4, 6.5), (5, 8.5)
~ sp; 0,9/1,9/1,8.5/2,8/3,7.5/3,7/4,6.5/5,8.5
?A 관계의 방향을 말하고, 수면 시간의 평균과 게임 시간의 중앙값을 구하세요. // Describe the direction of the relationship, and find the mean sleep time and the median gaming time.
+ 게임이 늘면 수면이 줄어드는 음의 상관관계 // More gaming goes with less sleep: a negative correlation
+ 수면 평균 64 ÷ 8 = 8시간 // Mean sleep: 64 ÷ 8 = 8 hours
+ 게임 중앙값 (2 + 3) ÷ 2 = 2.5시간 // Median gaming: (2 + 3) ÷ 2 = 2.5 hours
?T 다른 점들과 어긋나는 점을 찾고, 그 점을 빼면 수면 평균과 관계가 어떻게 달라지는지 알아보세요. // Find the point that does not fit the others. How do the mean sleep and the relationship change without it?
+ (5, 8.5)가 어긋남 // The outlier is (5, 8.5)
+ 빼면 평균 (64 − 8.5) ÷ 7 ≈ 7.9시간 // Without it the mean is (64 − 8.5) ÷ 7 ≈ 7.9 hours
+ 나머지 점은 거의 한 직선이라 음의 관계가 더 뚜렷해짐 // The remaining points are nearly on a line, so the negative correlation is stronger
?C 어긋난 점을 마음대로 빼면 안 되는 까닭과, 빼기 전에 무엇을 확인할지 쓰세요. // Explain why you should not just delete an outlier, and what you would check first.
+ 실제로 그런 학생이 있을 수 있음 // Such a student may really exist
+ 잘못 적거나 잰 값인지, 특별한 사정(방학 등)이 있는지 확인함 // Check for a recording mistake or a special reason, such as a holiday
+ 뺄 때는 뺐다는 사실과 까닭을 밝힘 // If it is removed, say so and give the reason
`);
