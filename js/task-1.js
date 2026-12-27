/* OCDSB 방식의 여러 부분 과제 (중학교 단원). 형식은 js/exam-lib.js 맨 위 */
(typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT = ((typeof window !== 'undefined' ? window : globalThis).EXAM_TEXT || []).concat(`
@g1u1
R 학교 바비큐를 준비합니다. 핫도그 빵은 한 봉지에 8개, 소시지는 한 봉지에 12개입니다. // You are planning a school barbecue. Hot dog buns come in packs of 8 and wieners in packs of 12.
?A 빵과 소시지의 수가 똑같아지려면 각각 적어도 몇 봉지를 사야 하나요? // What is the least number of packs of each you can buy to have the same number of buns and wieners?
+ 8 = 2^3,  12 = 2^2 × 3
+ 최소공배수 = 2^3 × 3 = 24 // LCM = 2^3 × 3 = 24
+ 빵 24 ÷ 8 = 3봉지, 소시지 24 ÷ 12 = 2봉지 // 24 ÷ 8 = 3 packs of buns and 24 ÷ 12 = 2 packs of wieners
?T 100명이 한 개씩 먹습니다. 빵과 소시지의 수를 똑같이 맞추면서 가장 적게 사는 계획을 세우세요. 몇 개가 남나요? // 100 people will eat one each. Make a plan that keeps the numbers equal and buys as little as possible. How many are left over?
+ 24의 배수 가운데 100 이상인 가장 작은 수를 찾는다: 24 × 5 = 120 // Looks for the smallest multiple of 24 that is at least 100: 24 × 5 = 120
+ 빵 120 ÷ 8 = 15봉지, 소시지 120 ÷ 12 = 10봉지 // 120 ÷ 8 = 15 packs of buns and 120 ÷ 12 = 10 packs of wieners
+ 남는 것 120 − 100 = 20개 // Left over: 120 − 100 = 20 of each
?C 샘은 “두 수의 최소공배수는 언제나 두 수의 곱”이라고 합니다. 샘의 말이 맞는 예와 틀리는 예를 하나씩 들고, 언제 맞는지 설명하세요. // Sam says, “The LCM of two numbers is always their product.” Give one example where Sam is right and one where Sam is wrong. Explain when it works.
+ 맞는 예: 4와 9의 최소공배수는 36 // An example that works, such as 4 and 9 with LCM 36
+ 틀리는 예: 8과 12의 곱은 96이지만 최소공배수는 24 // An example that fails, such as 8 and 12: the product is 96 but the LCM is 24
+ 공약수가 1뿐일 때(서로소)만 맞다고 분명히 말한다 // States clearly that it works only when the numbers share no factor except 1
@g1u2
R 어느 겨울 오타와에서 닷새 동안 정오에 잰 기온은 −12, −5, 3, −8, 2 (°C) 였습니다. // One winter in Ottawa, the noon temperatures on five days were −12, −5, 3, −8 and 2 (°C).
?A 다섯 기온의 평균과, 가장 높은 기온과 가장 낮은 기온의 차를 구하세요. // Find the mean of the five temperatures and the difference between the highest and the lowest.
+ 합 = −12 − 5 + 3 − 8 + 2 = −20 // Sum = −12 − 5 + 3 − 8 + 2 = −20
+ 평균 = −20 ÷ 5 = −4 (°C) // Mean = −20 ÷ 5 = −4 (°C)
+ 차 = 3 − (−12) = 15 (°C) // Difference = 3 − (−12) = 15 (°C)
?T 여섯째 날까지의 평균은 −3°C 였습니다. 여섯째 날의 기온을 구하고, 답이 그럴듯한지 확인하세요. // The mean for six days was −3°C. Find the temperature on the sixth day and check that it is reasonable.
+ 여섯 날의 합 = −3 × 6 = −18 // Total for six days = −3 × 6 = −18
+ 여섯째 날 = −18 − (−20) = 2 (°C) // Sixth day = −18 − (−20) = 2 (°C)
+ 평균이 올라갔으니 −4보다 높아야 한다는 것과 맞춰 본다 // Checks that the new value is above −4, because the mean went up
?C 리나는 −5 − (−8) = −13 이라고 썼습니다. 수직선이나 기온 이야기를 써서 무엇이 잘못되었는지 설명하세요. // Rina wrote −5 − (−8) = −13. Use a number line or a temperature story to explain the mistake.
+ 음수를 빼면 반대쪽, 곧 오른쪽으로 간다고 설명한다 // Explains that subtracting a negative moves the other way, to the right
+ 바른 값 −5 + 8 = 3 // Gives the correct value −5 + 8 = 3
+ 수직선이나 이야기가 식과 맞는다 // The number line or story matches the calculation
@g1u3
R 이쑤시개로 정사각형을 한 줄로 이어 만듭니다. 1개, 2개, 3개를 만들려면 이쑤시개가 4개, 7개, 10개 필요합니다. // Squares are built in a row with toothpicks. 1, 2 and 3 squares need 4, 7 and 10 toothpicks.
?A 정사각형 n개에 필요한 이쑤시개의 수를 식으로 쓰고, 20개를 만들 때의 수를 구하세요. // Write an expression for the toothpicks needed for n squares. Then find the number for 20 squares.
+ 하나 늘 때마다 3개씩 늘어난다 // Each new square adds 3
+ 3n + 1
+ 3 × 20 + 1 = 61 (개) // 3 × 20 + 1 = 61
?T 미아는 4 + 3(n − 1), 리오는 2n + (n + 1) 이라고 썼습니다. 두 식이 모두 맞는지 밝히고, 이쑤시개 100개로 정사각형을 몇 개까지 만들 수 있는지 구하세요. // Mia wrote 4 + 3(n − 1) and Leo wrote 2n + (n + 1). Decide whether both are right. Then find how many squares 100 toothpicks can make.
+ 4 + 3(n − 1) = 4 + 3n − 3 = 3n + 1
+ 2n + (n + 1) = 3n + 1 이므로 둘 다 맞다 // 2n + (n + 1) = 3n + 1, so both are right
+ 3n + 1 = 100 에서 n = 33 // 3n + 1 = 100 gives n = 33
?C 리오의 식에서 2n 과 n + 1 이 그림의 어느 부분을 세는지, 말이나 그림으로 설명하세요. // Use words or a sketch to explain which part of the picture 2n counts and which part n + 1 counts in Leo’s expression.
+ 2n 은 위와 아래의 가로 막대 // 2n counts the horizontal toothpicks, top and bottom
+ n + 1 은 세로 막대로, 정사각형보다 하나 많다 // n + 1 counts the vertical ones, one more than the number of squares
@g1u4
R 두 체육관이 있습니다. A는 가입비 30달러에 한 달 15달러, B는 가입비 없이 한 달 25달러입니다. // There are two gyms. Gym A has a $30 sign-up fee and costs $15 a month. Gym B has no fee and costs $25 a month.
?A 몇 달을 다니면 두 곳의 비용이 같아지는지 방정식을 세워 구하세요. // Write and solve an equation to find when the two gyms cost the same.
+ m달 뒤의 비용이 같다: 30 + 15m = 25m // Equal cost after m months: 30 + 15m = 25m
+ 10m = 30, m = 3
+ 확인: 30 + 45 = 75, 25 × 3 = 75 // Check: 30 + 45 = 75 and 25 × 3 = 75
?T 3달째에 두 곳과 비용이 같아지는 새 요금제 C를 직접 만드세요. 가입비는 0달러도 30달러도 아니어야 합니다. 맞는지 보이세요. // Create your own Plan C that costs the same as both gyms at 3 months. Its sign-up fee must not be $0 or $30. Show that it works.
+ 3달 비용이 75달러여야 함을 쓴다 // Uses the fact that 3 months must cost $75
+ 예: 가입비 45달러, 한 달 10달러 // For example, a $45 fee and $10 a month
+ 확인: 45 + 10 × 3 = 75 // Check: 45 + 10 × 3 = 75
?C 여섯 달을 다닐 친구에게 어느 체육관을 권할지 이유와 함께 글로 쓰세요. // A friend plans to go for six months. Write your advice about which gym to choose, with reasons.
+ A는 30 + 15 × 6 = 120달러, B는 25 × 6 = 150달러 // A costs 30 + 15 × 6 = 120 dollars and B costs 25 × 6 = 150 dollars
+ A가 30달러 싸다고 결론을 분명히 쓴다 // Concludes clearly that A is $30 cheaper
+ 3달보다 짧으면 B가 낫다고 덧붙인다 // Adds that B is better for less than 3 months
@g1u5
R 빈 물탱크를 채웁니다. 물은 고르게 나오고, 4분 뒤에 12 L가 찼습니다. 탱크의 들이는 60 L입니다. // An empty tank is being filled at a steady rate. After 4 minutes it holds 12 L. The tank holds 60 L in all.
?A x분 뒤의 물의 양 y L를 식으로 쓰고, 탱크가 가득 차는 데 걸리는 시간을 구하세요. // Write an equation for the amount y L after x minutes. Find how long the tank takes to fill.
+ 1분에 12 ÷ 4 = 3 (L) // Rate = 12 ÷ 4 = 3 (L per minute)
+ y = 3x
+ 60 = 3x, x = 20 (분) // 60 = 3x, x = 20 (minutes)
?T 이번에는 1분에 r L씩 넣어 60 L 탱크를 t분에 채웁니다. r과 t 사이의 식을 쓰고, r이 3에서 6으로 바뀌면 t가 어떻게 되는지 구하세요. // Now water enters at r L per minute and fills the 60 L tank in t minutes. Write a relation between r and t. Find what happens to t when r changes from 3 to 6.
+ rt = 60 또는 t = {60|r} // rt = 60, or t = {60|r}
+ r = 3 이면 t = 20, r = 6 이면 t = 10 // r = 3 gives t = 20 and r = 6 gives t = 10
+ 빠르기가 2배면 시간은 반이 된다 // Doubling the rate halves the time
?C y = 3x 의 그래프와 rt = 60 의 그래프가 어떻게 다른지, 두 가지 이상 비교해 설명하세요. // Compare the graph of y = 3x with the graph of rt = 60. Describe at least two differences.
+ 하나는 원점을 지나는 직선, 하나는 휘어진 곡선 // One is a straight line through the origin and the other is a curve
+ 하나는 늘어나고 하나는 줄어든다 // One rises while the other falls
+ 곡선은 두 축에 닿지 않는다 // The curve never touches the axes
@g1u6
R 평행한 두 거리를 큰길 하나가 비스듬히 가로지릅니다. 엇각 두 개의 크기가 (3x + 10)° 와 (5x − 30)° 입니다. // An avenue crosses two parallel streets at a slant. Two alternate angles measure (3x + 10)° and (5x − 30)°.
?A x와 그 엇각의 크기를 구하세요. // Find x and the size of the alternate angles.
+ 엇각은 같다: 3x + 10 = 5x − 30 // Alternate angles are equal: 3x + 10 = 5x − 30
+ 2x = 40, x = 20
+ 각은 3 × 20 + 10 = 70 (°) // Each angle is 3 × 20 + 10 = 70 (°)
?T 두 평행한 거리 사이에서 오솔길이 한 번 꺾입니다. 오솔길은 거리와 35°, 50°로 만나고, 꺾인 점은 두 각이 벌어진 쪽에 있습니다. 꺾인 곳의 각을 구하고, 어떤 보조선을 그었는지 밝히세요. // Between the two parallel streets a path bends once. It meets the streets at 35° and 50°, and the bend points away from the two angles, like an arrowhead. Find the angle at the bend and say what extra line you drew.
+ 꺾인 점을 지나 두 거리에 평행한 선을 긋는다 // Draws a line through the bend parallel to the streets
+ 엇각으로 각이 35°와 50°로 나뉜다 // Alternate angles split the bend into 35° and 50°
+ 35 + 50 = 85 (°)
?C 다니엘은 “엇각은 언제나 같다”고 합니다. 이 말을 고치고, 고쳐야 하는 까닭을 그림이나 예로 설명하세요. // Daniel says, “Alternate angles are always equal.” Correct the statement and use a sketch or an example to explain why it needs correcting.
+ “두 직선이 평행할 때” 라는 조건을 붙인다 // Adds the condition “when the two lines are parallel”
+ 평행하지 않은 두 직선에서 엇각이 다른 예를 보인다 // Shows two lines that are not parallel, with different alternate angles
@g1u7
R 강의 너비를 건너지 않고 재려고 합니다. 건너편 물가의 나무 B 바로 맞은편 A에 섭니다. 강가를 따라 A에서 C까지 10 m, 다시 D까지 10 m 갑니다. D에서 강을 등지고 직각으로 걸어, C와 B가 한 줄로 보이는 점 E에서 멈춥니다. // You want the width of a river without crossing it. You stand at A, straight across from a tree B on the far bank. You walk 10 m along the bank to C, and 10 m more to D. At D you turn at a right angle, away from the river, and walk until C and B line up. You stop at E.
?A D에서 E까지 18 m였습니다. 강의 너비 AB는 얼마이고, 어떤 두 삼각형을 비교했나요? // The distance from D to E is 18 m. How wide is the river (AB), and which two triangles did you compare?
+ △ABC와 △DEC를 비교한다 // Compares △ABC and △DEC
+ 두 삼각형은 합동이므로 AB = DE // The triangles are congruent, so AB = DE
+ AB = 18 (m)
?T 두 삼각형이 합동임을 증명하세요. 같은 변과 각을 짚고, 합동 조건의 이름을 쓰세요. // Prove that the two triangles are congruent. Name the equal sides and angles and the condition you use.
+ AC = DC = 10 (m)
+ ∠A = ∠D = 90° 이고 ∠ACB = ∠DCE (맞꼭지각) // ∠A = ∠D = 90°, and ∠ACB = ∠DCE (opposite angles)
+ 한 변과 양 끝 각이 같으므로 ASA 합동 // One side and the angles at its ends are equal, so ASA
?C 안나는 “세 각이 모두 같으면 두 삼각형은 합동”이라고 합니다. 맞는지 판단하고 반례나 까닭을 설명하세요. // Anna says, “If all three angles match, the triangles are congruent.” Decide whether this is true. Explain with a reason or a counterexample.
+ 틀렸다고 분명히 말한다 // States clearly that it is false
+ 크기가 다른 두 정삼각형 같은 반례를 든다 // Gives a counterexample, such as two equilateral triangles of different sizes
+ 모양만 같고 크기는 다를 수 있다(닮음) // Explains that only the shape must match, not the size (similar triangles)
@g1u8
R 피자 가게에서 지름 30 cm 피자는 12달러, 지름 40 cm 피자는 20달러입니다. // A pizza shop sells a pizza 30 cm across for $12 and one 40 cm across for $20.
?A 두 피자의 넓이를 π를 써서 나타내세요. // Find the area of each pizza in terms of π.
+ 반지름은 15 cm와 20 cm // The radii are 15 cm and 20 cm
+ π × 15^2 = 225π (cm²)
+ π × 20^2 = 400π (cm²)
?T 어느 피자가 더 이득인가요? 또 작은 피자가 큰 피자와 똑같이 이득이 되려면 값이 얼마여야 하나요? // Which pizza is the better value? What price would make the small pizza equally good value?
+ 1달러에 225π ÷ 12 = 18.75π (cm²) 와 400π ÷ 20 = 20π (cm²) // Per dollar: 225π ÷ 12 = 18.75π (cm²) and 400π ÷ 20 = 20π (cm²)
+ 큰 피자가 더 이득이다 // The large pizza is the better value
+ 작은 피자는 225 ÷ 20 = 11.25 (달러) // The small one should cost 225 ÷ 20 = 11.25 (dollars)
?C 어떤 손님이 “지름이 2배면 피자도 2배”라고 합니다. 맞는지 설명하고 그림이나 계산으로 보이세요. // A customer says, “Twice the diameter means twice the pizza.” Explain whether this is right. Show it with a sketch or a calculation.
+ 틀렸다: 넓이는 4배가 된다 // It is wrong: the area is 4 times as large
+ 예: 반지름 10이면 100π, 20이면 400π // Example: radius 10 gives 100π and radius 20 gives 400π
+ 반지름이 가로와 세로, 두 방향으로 2배가 됨을 말한다 // Says that the size doubles in two directions
@g1u9
R 주스 캔은 반지름 3 cm, 높이 10 cm인 원기둥입니다. // A juice can is a cylinder with radius 3 cm and height 10 cm.
?A 캔의 부피와 겉넓이를 π를 써서 구하세요. // Find the volume and the surface area of the can in terms of π.
+ V = π × 3^2 × 10 = 90π (cm³)
+ S = 2 × π × 3^2 + 2π × 3 × 10
+ S = 18π + 60π = 78π (cm²)
?T 부피는 같고 반지름은 5 cm인 새 캔을 설계하세요. 높이를 구하고, 어느 캔에 금속이 더 적게 드는지 정하세요. // Design a new can with the same volume but a radius of 5 cm. Find its height and decide which can uses less metal.
+ 25πh = 90π, h = 3.6 (cm)
+ S = 2 × 25π + 2π × 5 × 3.6 = 50π + 36π = 86π (cm²)
+ 78π < 86π 이므로 처음 캔이 금속을 적게 쓴다 // 78π < 86π, so the first can uses less metal
?C 밑면과 높이가 같은 원뿔 모양 컵으로 이 캔을 채우려면 몇 번 부어야 하는지, 동생에게 말하듯 설명하세요. // A cone-shaped cup has the same base and height as the can. Explain to a younger student how many cupfuls fill the can.
+ 원뿔의 부피는 원기둥의 {1|3} // The cone holds {1|3} of the cylinder
+ 그래서 3번 부어야 한다 // So it takes 3 cupfuls
+ 물이나 모래를 붓는 예처럼 쉬운 말로 설명한다 // Uses simple words, such as pouring water or sand
@g1u10
R 작은 회사에 다섯 명이 일합니다. 연봉은 40, 42, 45, 48, 125 (천 달러) 입니다. // Five people work at a small company. Their salaries are 40, 42, 45, 48 and 125 (thousand dollars).
?A 연봉의 평균과 중앙값을 구하세요. // Find the mean and the median salary.
+ 합 = 40 + 42 + 45 + 48 + 125 = 300 // Sum = 40 + 42 + 45 + 48 + 125 = 300
+ 평균 = 300 ÷ 5 = 60 (천 달러) // Mean = 300 ÷ 5 = 60 (thousand dollars)
+ 중앙값 = 45 (천 달러) // Median = 45 (thousand dollars)
?T 여섯째 직원이 들어온 뒤 평균이 58이 되었습니다. 새 직원의 연봉과 새 중앙값을 구하세요. // After a sixth person is hired, the mean becomes 58. Find the new person’s salary and the new median.
+ 여섯 명의 합 = 58 × 6 = 348 // Total for six = 58 × 6 = 348
+ 새 직원 = 348 − 300 = 48 (천 달러) // New salary = 348 − 300 = 48 (thousand dollars)
+ 중앙값 = (45 + 48) ÷ 2 = 46.5 (천 달러) // Median = (45 + 48) ÷ 2 = 46.5 (thousand dollars)
?C 구인 광고에 “평균 연봉 6만 달러”라고 썼습니다. 이 광고가 거짓은 아니어도 왜 오해를 부르는지, 어떤 값을 쓰는 것이 좋을지 설명하세요. // The job ad says, “Average salary $60 000.” Explain why this can mislead people even though it is not false, and what value would be better.
+ 125 하나가 평균을 크게 끌어올린다 // One value, 125, pulls the mean up
+ 다섯 명 중 네 명은 60보다 적게 받는다 // Four of the five people earn less than 60
+ 중앙값 45가 보통 직원을 더 잘 나타낸다 // The median, 45, describes a typical worker better
@g2u1
R 소수에는 끝나는 것(유한소수)과 되풀이되는 것(순환소수)이 있습니다. // Some decimals end (terminating) and some repeat.
?A 0.363636… 을 기약분수로 나타내세요. // Write 0.363636… as a fraction in lowest terms.
+ x = 0.3636…, 100x = 36.3636…
+ 99x = 36
+ x = {36|99} = {4|11}
?T {1|n} 에서 n이 2부터 12까지일 때, 끝나는 소수가 되는 n을 모두 찾으세요. 나누어 보지 않고 아는 규칙을 쓰세요. // For {1|n} with n from 2 to 12, find every n that gives a terminating decimal. State a rule that works without dividing.
+ n을 소인수분해해서 살핀다 // Looks at the prime factors of n
+ 소인수가 2와 5뿐이면 끝난다 // It terminates when the only prime factors are 2 and 5
+ n = 2, 4, 5, 8, 10
?C 0.999… 와 1은 같은 수일까요? 친구를 설득할 수 있게 설명하세요. // Is 0.999… equal to 1? Write an explanation that would convince a friend.
+ 같다고 분명히 말한다 // States clearly that they are equal
+ 까닭을 하나 든다: x = 0.999…, 9x = 9 또는 {1|3} = 0.333… 의 3배 // Gives a reason: x = 0.999… leads to 9x = 9, or 3 times {1|3} = 0.333…
+ “…” 이 끝없이 이어진다는 뜻임을 말한다 // Says that “…” means the 9s never end
@g2u2
R 두께 0.1 mm인 종이를 반으로 접고 또 접습니다. 접을 때마다 두께가 2배가 됩니다. // A sheet of paper 0.1 mm thick is folded in half again and again. Each fold doubles the thickness.
?A 10번 접었을 때의 두께를 거듭제곱으로 쓰고, mm로 구하세요. // Write the thickness after 10 folds using a power, then find it in mm.
+ 0.1 × 2^10 (mm)
+ 2^10 = 1024
+ 0.1 × 1024 = 102.4 (mm)
?T 15번 접은 두께는 10번 접은 두께의 몇 배인가요? 또 두께가 1 m를 처음 넘는 것은 몇 번 접었을 때인가요? // How many times as thick is it after 15 folds as after 10 folds? After how many folds is it first thicker than 1 m?
+ 2^15 ÷ 2^10 = 2^5 = 32 (배) // 2^15 ÷ 2^10 = 2^5 = 32 (times)
+ 1 m = 1000 mm 이므로 2^n > 10000 이어야 한다 // 1 m = 1000 mm, so 2^n > 10000 is needed
+ 2^13 = 8192, 2^14 = 16384 이므로 14번 // 2^13 = 8192 and 2^14 = 16384, so 14 folds
?C 한 학생이 2^3 × 2^4 = 4^7 이라고 썼습니다. 무엇을 잘못 생각했는지, 곱을 풀어 써서 설명하세요. // A student wrote 2^3 × 2^4 = 4^7. Write out the multiplication to explain the mistake.
+ 2가 3개와 4개, 모두 7개 곱해진다 // There are 3 twos and 4 twos, 7 twos in all
+ 밑은 그대로 2이고 지수만 더한다 // The base stays 2 and only the exponents are added
+ 바른 답 2^7 = 128 // Correct answer 2^7 = 128
@g2u3
R 버스를 타는 방법이 셋 있습니다. ① 한 번에 4달러 ② 할인 카드 20달러에 한 번 탈 때마다 3달러 ③ 한 달 무제한 120달러. // There are three ways to pay for the bus. ① $4 a ride ② a $20 discount card plus $3 a ride ③ $120 for unlimited rides in a month.
?A 한 달에 몇 번 넘게 타야 ③이 ①보다 싼지 부등식으로 구하세요. // Use an inequality to find how many rides a month make ③ cheaper than ①.
+ 4x > 120
+ x > 30
+ 31번부터 ③이 싸다 // ③ is cheaper from 31 rides
?T ②가 셋 가운데 가장 싼 것은 한 달에 몇 번 탈 때인가요? // For which numbers of rides is ② the cheapest of the three?
+ ②가 ①보다 싸다: 20 + 3x < 4x, x > 20 // ② beats ①: 20 + 3x < 4x, so x > 20
+ ②가 ③보다 싸다: 20 + 3x < 120, x < 33.3… // ② beats ③: 20 + 3x < 120, so x < 33.3…
+ 21번부터 33번까지 // From 21 to 33 rides
?C 한 학생이 −2x > 6 을 풀어 x > −3 이라고 했습니다. 수를 넣어 보며 왜 틀렸는지 설명하세요. // A student solved −2x > 6 and got x > −3. Explain why this is wrong by testing numbers.
+ x = 0 을 넣으면 0 > 6 이 되어 거짓이다 // Testing x = 0 gives 0 > 6, which is false
+ 음수로 나누면 부등호의 방향이 바뀐다 // Dividing by a negative number reverses the sign
+ 바른 답 x < −3 // Correct answer x < −3
@g2u4
R 축제 입장권은 어른 12달러, 어린이 8달러입니다. 모두 200장이 팔렸고 1960달러를 받았습니다. // Festival tickets cost $12 for adults and $8 for children. 200 tickets were sold for $1960 in all.
?A 어른 표와 어린이 표가 각각 몇 장 팔렸는지 연립방정식으로 구하세요. // Use a system of equations to find how many of each ticket were sold.
+ x + y = 200,  12x + 8y = 1960
+ 4x = 1960 − 8 × 200 = 360, x = 90
+ y = 110: 어른 90장, 어린이 110장 // y = 110: 90 adult and 110 child tickets
?T 다음 날 담당자가 “200장을 팔아 2001달러를 받았다”고 적었습니다. 풀지 않고도 이 기록이 틀렸음을 보이세요. // The next day the treasurer wrote, “200 tickets, $2001.” Show that this record must be wrong without solving a system.
+ 두 값 12와 8이 모두 4의 배수 // Both prices, 12 and 8, are multiples of 4
+ 그래서 받은 돈도 언제나 4의 배수이다 // So the total is always a multiple of 4
+ 2001은 4의 배수가 아니다 // 2001 is not a multiple of 4
?C 연립방정식의 해는 그래프에서 무엇을 뜻하나요? 해가 하나일 때와 없을 때를 그래프로 비교해 설명하세요. // What does the solution of a linear system mean on a graph? Compare a system with one solution and a system with none.
+ 해는 두 직선이 만나는 점이다 // The solution is the point where the two lines meet
+ 만나는 점이 하나면 해가 하나 // Lines that cross once give one solution
+ 기울기가 같고 y절편이 다르면 평행해서 해가 없다 // Equal slopes with different y-intercepts give parallel lines and no solution
@g2u5
R 높이 24 cm인 초가 2시간에 3 cm씩 고르게 줄어듭니다. // A candle 24 cm tall burns down steadily, losing 3 cm every 2 hours.
?A t시간 뒤의 높이 h cm를 식으로 쓰고, 초가 다 타는 데 걸리는 시간을 구하세요. // Write an equation for the height h cm after t hours. Find how long the candle lasts.
+ 변화율 = −3 ÷ 2 = −1.5 (cm/시간) // Rate of change = −3 ÷ 2 = −1.5 (cm per hour)
+ h = −1.5t + 24
+ 0 = −1.5t + 24, t = 16 (시간) // 0 = −1.5t + 24, t = 16 (hours)
?T 높이 18 cm인 다른 초는 한 시간에 0.9 cm씩 줄어듭니다. 함께 불을 붙이면 언제, 어떤 높이에서 두 초의 높이가 같아지나요? // Another candle is 18 cm tall and loses 0.9 cm each hour. Both are lit together. When are they the same height, and what is that height?
+ −1.5t + 24 = −0.9t + 18
+ 0.6t = 6, t = 10 (시간) // 0.6t = 6, t = 10 (hours)
+ h = −1.5 × 10 + 24 = 9 (cm)
?C 첫째 초의 식에서 기울기와 h절편이 무엇을 뜻하는지, 또 t = 20 을 넣으면 왜 안 되는지 설명하세요. // In the equation for the first candle, explain what the slope and the h-intercept mean, and why t = 20 makes no sense.
+ 기울기 −1.5는 한 시간에 1.5 cm씩 줄어든다는 뜻 // The slope −1.5 means it loses 1.5 cm every hour
+ h절편 24는 처음 높이 // The h-intercept 24 is the starting height
+ 초는 16시간이면 다 타고, 높이는 음수가 될 수 없다 // The candle is gone after 16 hours, and a height cannot be negative
@g2u6
R 사각형 ABCD의 꼭짓점은 A(0, 0), B(5, 0), C(8, 4), D(3, 4) 입니다. // Quadrilateral ABCD has vertices A(0, 0), B(5, 0), C(8, 4) and D(3, 4).
~ gr; -1,9,-1,5; G0,0,5,0; G5,0,8,4; G8,4,3,4; G3,4,0,0; p0,0,A; p5,0,B; p8,4,C; p3,4,D
?A 두 대각선 AC와 BD의 중점을 구하고, ABCD가 평행사변형임을 밝히세요. // Find the midpoints of the diagonals AC and BD, and show that ABCD is a parallelogram.
+ AC의 중점 = (4, 2) // Midpoint of AC = (4, 2)
+ BD의 중점 = (4, 2) // Midpoint of BD = (4, 2)
+ 대각선이 서로를 이등분하므로 평행사변형 // The diagonals bisect each other, so it is a parallelogram
?T ABCD는 마름모인가요, 직사각형인가요, 정사각형인가요? 변과 대각선의 길이를 써서 판단하세요. // Is ABCD a rhombus, a rectangle or a square? Use the lengths of the sides and diagonals to decide.
+ AB = 5, AD^2 = 3^2 + 4^2 = 25 이므로 AD = 5: 마름모 // AB = 5 and AD^2 = 3^2 + 4^2 = 25, so AD = 5: a rhombus
+ AC^2 = 8^2 + 4^2 = 80, BD^2 = 2^2 + 4^2 = 20
+ 대각선의 길이가 다르므로 직사각형도 정사각형도 아니다 // The diagonals differ, so it is not a rectangle or a square
?C 한 학생이 “대각선이 서로 수직이면 언제나 마름모”라고 합니다. 맞는지 판단하고 설명하세요. // A student says, “If the diagonals are perpendicular, it is always a rhombus.” Decide whether this is true and explain.
+ 틀렸다고 말한다 // States that it is false
+ 연 모양처럼 대각선이 수직이지만 마름모가 아닌 예를 든다 // Gives a kite as an example with perpendicular diagonals that is not a rhombus
+ 대각선이 서로를 이등분한다는 조건도 있어야 한다 // Adds that the diagonals must also bisect each other
@g2u7
R 깃대에 올라가지 않고 높이를 재려고 합니다. 맑은 날, 키 1.6 m인 학생의 그림자는 2 m, 깃대의 그림자는 15 m입니다. // You want the height of a flagpole without climbing it. On a sunny day a student 1.6 m tall has a 2 m shadow, and the pole has a 15 m shadow.
?A 닮은 삼각형을 써서 깃대의 높이를 구하세요. // Use similar triangles to find the height of the pole.
+ 햇빛의 각이 같아 두 직각삼각형이 닮았다 // The sun’s angle is the same, so the two right triangles are similar
+ {h|1.6} = {15|2}
+ h = 1.6 × 7.5 = 12 (m)
?T 흐린 날에는 그림자가 없습니다. 바닥에 놓은 거울로 깃대의 높이를 재는 방법을 만들고, 눈높이 1.5 m, 나와 거울 사이 2 m, 거울과 깃대 사이 16 m일 때 계산하세요. // On a cloudy day there is no shadow. Design a method that uses a mirror on the ground. Try it with eye height 1.5 m, 2 m from you to the mirror and 16 m from the mirror to the pole.
+ 거울에서 빛이 들어오고 나가는 각이 같아 닮은 삼각형이 된다 // Light leaves the mirror at the angle it arrives, which makes similar triangles
+ {h|1.5} = {16|2}
+ h = 1.5 × 8 = 12 (m)
?C 한 학생이 “닮음비가 1 : 2이면 넓이의 비도 1 : 2”라고 합니다. 그림과 함께 바르게 고쳐 설명하세요. // A student says, “If the sides are in the ratio 1 : 2, so are the areas.” Correct this and explain with a sketch.
+ 넓이의 비는 1 : 4 // The areas are in the ratio 1 : 4
+ 큰 삼각형 안에 작은 삼각형 4개가 들어가는 그림을 그린다 // Draws 4 small triangles filling the large one
+ 밑변과 높이가 모두 2배가 되기 때문이다 // Explains that both base and height double
@g2u8
R 휠체어 경사로를 만듭니다. 높이는 0.6 m이고, 규칙은 “높이 1에 바닥 길이는 적어도 12”입니다. // A wheelchair ramp rises 0.6 m. The rule is “at least 12 along the ground for every 1 of height.”
?A 바닥 길이는 적어도 몇 m여야 하고, 그때 경사로의 길이는 약 몇 m인가요? (√(52.2) ≈ 7.22) // What is the least ground length, and about how long is the ramp surface then? (√(52.2) ≈ 7.22)
+ 바닥 = 0.6 × 12 = 7.2 (m) // Ground = 0.6 × 12 = 7.2 (m)
+ c^2 = 0.6^2 + 7.2^2 = 0.36 + 51.84 = 52.2
+ c ≈ 7.22 (m)
?T 경사로에 쓸 13 cm 막대를 안쪽이 3 cm × 4 cm × 12 cm인 상자에 넣을 수 있나요? 과정을 보이세요. // Can a straight 13 cm rod for the ramp fit inside a box that measures 3 cm by 4 cm by 12 cm inside? Show your reasoning.
+ 바닥의 대각선 = √(3^2 + 4^2) = 5 (cm) // Diagonal of the base = √(3^2 + 4^2) = 5 (cm)
+ 상자의 대각선 = √(5^2 + 12^2) = 13 (cm) // Diagonal of the box = √(5^2 + 12^2) = 13 (cm)
+ 비스듬히 넣으면 꼭 맞게 들어간다 // It just fits from corner to opposite corner
?C 목수가 변이 5, 6, 8인 삼각형이 직각삼각형이라고 합니다. 맞는지 확인하고, 이 삼각형의 가장 큰 각에 대해 무엇을 말할 수 있는지 설명하세요. // A carpenter says a triangle with sides 5, 6 and 8 has a right angle. Check this, and explain what you can say about its largest angle.
+ 5^2 + 6^2 = 61, 8^2 = 64
+ 두 값이 달라 직각삼각형이 아니다 // The values differ, so it is not a right triangle
+ 64가 61보다 크므로 가장 큰 각은 90°보다 크다 // 64 is more than 61, so the largest angle is more than 90°
@g2u9
R 학교 축제에서 주사위 두 개를 던지는 놀이를 엽니다. 두 눈의 합이 7이면 손님이 이깁니다. // At a school fair you run a game with two dice. A player wins when the sum is 7.
?A 손님이 이길 확률을 구하세요. 180번 하면 몇 번쯤 이길까요? // Find the probability of winning. About how many wins would you expect in 180 games?
+ 모든 경우 6 × 6 = 36, 합이 7인 경우 6 // 6 × 6 = 36 outcomes, 6 of them with sum 7
+ {6|36} = {1|6}
+ 180 × {1|6} = 30 (번) // 180 × {1|6} = 30 (wins)
?T 주사위 두 개로 이길 확률이 정확히 {1|2} 인 공정한 놀이를 새로 만들고, 공정함을 보이세요. // Design a new game with two dice in which the player wins with probability exactly {1|2}. Show that it is fair.
+ 이기는 조건을 분명히 쓴다. 예: 두 눈의 합이 짝수 // States a clear rule, for example “the sum is even”
+ 그 경우의 수를 센다: 18가지 // Counts the outcomes: 18
+ {18|36} = {1|2}
?C 동전을 던져 뒷면이 다섯 번 이어서 나왔습니다. 친구는 “이제 앞면이 나올 차례”라고 합니다. 이 생각을 설명하고 고쳐 주세요. // A coin lands tails five times in a row. Your friend says, “Heads is due now.” Explain what is wrong with this idea.
+ 동전은 앞의 결과를 기억하지 않는다 // The coin does not remember earlier results
+ 다음에도 앞면의 확률은 {1|2} // The probability of heads is still {1|2}
+ “독립” 이라는 말을 바르게 쓴다 // Uses the word “independent” correctly
@g3u1
R 정사각형 텃밭의 넓이는 50 m² 입니다. // A square garden has area 50 m².
?A 한 변의 길이를 간단한 꼴로 쓰고, 둘레를 구하세요. // Write the side length in simplest form and find the perimeter.
+ 한 변 = √(50) = 5√(2) (m) // Side = √(50) = 5√(2) (m)
+ 둘레 = 4 × 5√(2) = 20√(2) (m) // Perimeter = 4 × 5√(2) = 20√(2) (m)
+ 약 28.3 m // About 28.3 m
?T A4 같은 종이는 긴 변을 반으로 접어도 모양이 그대로(닮음)입니다. 짧은 변을 1, 긴 변을 r이라 하고 r을 구하세요. // Paper such as A4 keeps its shape when the long side is folded in half (the halves are similar to the whole). Let the short side be 1 and the long side r. Find r.
+ 접은 종이의 두 변은 {r|2} 와 1 // The folded sheet has sides {r|2} and 1
+ {r|1} = {1|r ÷ 2} 에서 r^2 = 2 // {r|1} = {1|r ÷ 2}, so r^2 = 2
+ r은 양수이므로 r = √(2) // r is positive, so r = √(2)
?C 한 학생이 √(9 + 16) = √(9) + √(16) 이라고 썼습니다. 두 값을 비교하고, 직각삼각형을 써서 왜 다른지 설명하세요. // A student wrote √(9 + 16) = √(9) + √(16). Compare the two values and use a right triangle to explain why they differ.
+ √(25) = 5 이고 3 + 4 = 7 // √(25) = 5 but 3 + 4 = 7
+ 변이 3, 4인 직각삼각형의 빗변은 5 // The hypotenuse of a triangle with legs 3 and 4 is 5
+ 곧장 가는 길이 두 변을 따라가는 길보다 짧다 // The direct path is shorter than going along both legs
@g3u2
R 직사각형 공원의 가로는 (x + 8) m, 세로는 (x + 2) m입니다. // A rectangular park is (x + 8) m long and (x + 2) m wide.
?A 넓이를 전개해서 쓰고, x = 10 일 때의 넓이를 두 가지 꼴로 확인하세요. // Expand the area. Then check its value at x = 10 with both forms.
+ (x + 8)(x + 2) = x^2 + 10x + 16
+ x = 10: 18 × 12 = 216 (m²)
+ x = 10: 100 + 100 + 16 = 216 (m²)
?T x^2 + kx + 12 가 정수를 써서 인수분해되는 양의 정수 k를 모두 찾으세요. 빠진 것이 없다고 어떻게 아나요? // Find every positive integer k for which x^2 + kx + 12 factors over the integers. How do you know you have them all?
+ 곱이 12인 두 양의 정수를 찾는다 // Looks for pairs of positive integers with product 12
+ 1과 12, 2와 6, 3과 4뿐이다 // The only pairs are 1 and 12, 2 and 6, 3 and 4
+ k = 13, 8, 7
?C 계산기 없이 51 × 49 를 빨리 셈하는 방법을 설명하고, 왜 되는지 식으로 보이세요. // Explain a quick way to work out 51 × 49 without a calculator, and show with algebra why it works.
+ (50 + 1)(50 − 1) 로 본다 // Sees it as (50 + 1)(50 − 1)
+ (a + b)(a − b) = a^2 − b^2 을 쓴다 // Uses (a + b)(a − b) = a^2 − b^2
+ 2500 − 1 = 2499
@g3u3
R 가로 10 m, 세로 6 m인 텃밭을 너비가 x m로 고른 길이 둘러싸고 있습니다. 텃밭과 길을 합한 넓이는 96 m² 입니다. // A 10 m by 6 m garden is surrounded by a path of even width x m. The garden and path together cover 96 m².
?A 이차방정식을 세워 길의 너비를 구하세요. // Write and solve a quadratic equation to find the width of the path.
+ (10 + 2x)(6 + 2x) = 96
+ 4x^2 + 32x − 36 = 0, x^2 + 8x − 9 = 0
+ (x + 9)(x − 1) = 0, x = 1 (m)
?T x^2 + 8x + k = 0 의 근이 두 개, 한 개, 없을 때의 k의 범위를 각각 구하세요. // For which values of k does x^2 + 8x + k = 0 have two real roots, one root and no real roots?
+ b^2 − 4ac = 64 − 4k 를 살핀다 // Looks at b^2 − 4ac = 64 − 4k
+ k < 16 이면 두 개, k = 16 이면 한 개 // Two roots when k < 16, one when k = 16
+ k > 16 이면 없다 // None when k > 16
?C 한 학생이 x^2 = 4x 의 양쪽을 x로 나누어 x = 4 라고 답했습니다. 무엇을 놓쳤는지 설명하고, 놓치지 않는 방법을 쓰세요. // A student divided both sides of x^2 = 4x by x and answered x = 4. Explain what is lost and give a method that does not lose it.
+ x = 0 도 근이다 // x = 0 is also a root
+ x가 0일 수 있어서 x로 나누면 안 된다 // You cannot divide by x because x may be 0
+ x(x − 4) = 0 으로 인수분해한다 // Factor instead: x(x − 4) = 0
@g3u4
R 포물선 모양의 다리 밑 터널은 바닥의 너비가 16 m, 가운데 높이가 8 m입니다. 바닥의 가운데를 원점으로 놓습니다. // A tunnel under a bridge has the shape of a parabola. It is 16 m wide at the ground and 8 m high in the middle. Put the origin at the middle of the ground.
?A 터널의 식을 y = ax^2 + 8 꼴로 구하세요. // Find the equation of the tunnel in the form y = ax^2 + 8.
+ (8, 0)을 지난다 // It passes through (8, 0)
+ 0 = 64a + 8, a = −{1|8}
+ y = −{1|8}x^2 + 8
?T 너비 8 m, 높이 5.5 m인 트럭이 한가운데로 지나갈 수 있나요? 너비가 10 m인 짐은 높이가 몇 m까지 되나요? // Can a truck 8 m wide and 5.5 m high drive through the middle? What is the greatest height for a load 10 m wide?
+ x = 4: −{16|8} + 8 = 6 (m)
+ 6 > 5.5 이므로 지나갈 수 있다 // 6 > 5.5, so it fits
+ x = 5: −{25|8} + 8 = 4.875 (m)
?C 이차함수는 y = a(x − p)^2 + q 로도, y = a(x − r)(x − s) 로도 씁니다. 두 꼴이 각각 무엇을 바로 보여 주는지, 언제 어느 쪽이 편한지 설명하세요. // A quadratic can be written as y = a(x − p)^2 + q or as y = a(x − r)(x − s). Explain what each form shows at a glance and when each is more useful.
+ 첫째 꼴은 꼭짓점 (p, q)와 최댓값·최솟값 // The first shows the vertex (p, q) and the maximum or minimum
+ 둘째 꼴은 x절편 r과 s // The second shows the x-intercepts r and s
+ 쓰임에 맞는 예를 든다 // Gives a fitting use for each, such as greatest height or landing point
@g3u5
R 의사당 근처 평평한 땅에서 드론을 봅니다. 드론 바로 아래에서 30 m 떨어진 곳에서 올려다본 각은 40°입니다. (tan 40° ≈ 0.84) // You watch a drone over flat ground. From 30 m away from the point below it, the angle of elevation is 40°. (tan 40° ≈ 0.84)
?A 드론의 높이를 구하세요. // Find the height of the drone.
+ tan 40° = {h|30}
+ h = 30 × 0.84
+ h ≈ 25.2 (m)
?T 다른 드론은 바로 아래 점을 재기 어렵습니다. 한 줄에 있는 두 곳에서 잰 각은 45°와 30°이고, 두 곳은 20 m 떨어져 있습니다. 높이를 구하는 계획을 세우고 구하세요. (√(3) ≈ 1.73) // For another drone you cannot reach the point below it. From two points 20 m apart in a line, the angles are 45° and 30°. Make a plan and find the height. (√(3) ≈ 1.73)
+ 가까운 곳까지의 거리를 x라 하면 tan 45° = 1 이므로 h = x // Let x be the distance from the nearer point: tan 45° = 1, so h = x
+ tan 30° = {h|h + 20} 이므로 h√(3) = h + 20 // tan 30° = {h|h + 20}, so h√(3) = h + 20
+ h = 20 ÷ (√(3) − 1) ≈ 27.4 (m)
?C 한 학생이 “각이 2배면 사인값도 2배”라고 합니다. 30°와 60°로 확인하고, 왜 그런지 그림으로 설명하세요. (sin 60° ≈ 0.87) // A student says, “Double the angle and you double the sine.” Test this with 30° and 60°, and explain with a sketch. (sin 60° ≈ 0.87)
+ sin 30° = 0.5 의 2배는 1이지만 sin 60° ≈ 0.87 // Twice sin 30° = 0.5 is 1, but sin 60° ≈ 0.87
+ 사인은 빗변과 높이의 비이지 각에 비례하지 않는다 // Sine is a ratio of height to hypotenuse and is not proportional to the angle
+ 빗변이 같은 두 직각삼각형을 그려 높이를 비교한다 // Draws two right triangles with equal hypotenuses and compares heights
@g3u6
R 원 모양 광장의 중심은 O, 반지름은 10 m입니다. 가장자리에 조명 A와 B가 있고 ∠AOB = 100° 입니다. // A circular plaza has centre O and radius 10 m. Lights A and B are on its edge, with ∠AOB = 100°.
?A 긴 쪽 호 위의 점 C와 짧은 쪽 호 위의 점 D에서 본 ∠ACB와 ∠ADB를 구하세요. // C is on the longer arc AB and D is on the shorter arc. Find ∠ACB and ∠ADB.
+ ∠ACB = 100° ÷ 2 = 50°
+ ACBD는 원에 내접하므로 마주 보는 각의 합이 180° // ACBD is cyclic, so opposite angles add to 180°
+ ∠ADB = 180° − 50° = 130°
?T 광장에 길이 12 m와 16 m인 평행한 산책로(현)를 만듭니다. 두 산책로 사이의 거리로 가능한 값을 모두 구하세요. // Two parallel paths (chords) 12 m and 16 m long cross the plaza. Find every possible distance between them.
+ 중심까지의 거리: √(10^2 − 6^2) = 8, √(10^2 − 8^2) = 6 // Distances from the centre: √(10^2 − 6^2) = 8 and √(10^2 − 8^2) = 6
+ 중심의 양쪽에 있으면 8 + 6 = 14 (m) // On opposite sides of the centre: 8 + 6 = 14 (m)
+ 같은 쪽에 있으면 8 − 6 = 2 (m) // On the same side: 8 − 6 = 2 (m)
?C 지름의 양 끝과 원 위의 다른 점을 이으면 왜 언제나 직각이 생기는지 설명하세요. // Explain why joining the ends of a diameter to any other point on the circle always gives a right angle.
+ 지름의 중심각은 180° // The central angle of a diameter is 180°
+ 원주각은 중심각의 반이다 // An inscribed angle is half the central angle
+ 180° ÷ 2 = 90°
@g3u7
R 농구 선수 두 명의 다섯 경기 점수입니다. 민: 8, 10, 12, 14, 16   루: 11, 12, 12, 12, 13 // Here are two basketball players’ points in five games. Min: 8, 10, 12, 14, 16   Lou: 11, 12, 12, 12, 13
?A 두 선수의 평균과 분산을 구하세요. // Find the mean and variance for each player.
+ 두 선수 모두 평균 60 ÷ 5 = 12 // Both means are 60 ÷ 5 = 12
+ 민: (16 + 4 + 0 + 4 + 16) ÷ 5 = 8 // Min: (16 + 4 + 0 + 4 + 16) ÷ 5 = 8
+ 루: (1 + 0 + 0 + 0 + 1) ÷ 5 = 0.4 // Lou: (1 + 0 + 0 + 0 + 1) ÷ 5 = 0.4
?T 민의 점수를 모두 3씩 올린 뒤 2배로 바꾸면 평균과 분산은 얼마가 되나요? 다시 다 계산하지 않고 구하세요. // Every score of Min’s goes up by 3 and is then doubled. Find the new mean and variance without starting over.
+ 평균 = (12 + 3) × 2 = 30 // Mean = (12 + 3) × 2 = 30
+ 더하기는 분산을 바꾸지 않는다 // Adding does not change the variance
+ 2배로 하면 분산은 4배: 8 × 4 = 32 // Doubling makes the variance 4 times as large: 8 × 4 = 32
?C 마지막 경기에서 이기려면 한 선수가 15점 넘게 넣어야 합니다. 누구를 내보낼지 자료를 근거로 설득하는 글을 쓰세요. // To win the last game, one player must score more than 15. Write a convincing argument, based on the data, for which player to send in.
+ 평균은 같다고 말한다 // Notes that the means are equal
+ 분산으로 두 선수의 고른 정도를 비교한다 // Uses the variance to compare how steady they are
+ 결론이 뚜렷하다. 예: 16점을 넣은 적이 있는 민 // Reaches a clear choice, for example Min, who has scored 16
@g3u7 SCATTER
A 자료 3, 5, 6, 8, 9, 11, 12, 15, 20 의 중앙값, 제1사분위수, 제3사분위수, 사분위수 범위를 구하세요. // For the data 3, 5, 6, 8, 9, 11, 12, 15, 20, find the median, Q1, Q3 and the interquartile range.
+ 중앙값은 다섯째 값 9 // The median is the 5th value, 9
+ Q1 = (5 + 6) ÷ 2 = 5.5
+ Q3 = (12 + 15) ÷ 2 = 13.5
+ 사분위수 범위 = 13.5 − 5.5 = 8 // Interquartile range = 13.5 − 5.5 = 8
A 다음은 하루 운동 시간(분)과 심박수입니다: (10, 80), (20, 77), (30, 73), (40, 70). 관계를 말로 설명하고, 운동 시간이 50분일 때의 심박수를 어림하세요. // Here are daily exercise times (minutes) and resting heart rates: (10, 80), (20, 77), (30, 73), (40, 70). Describe the relationship, then estimate the heart rate for 50 minutes.
+ 운동 시간이 길수록 심박수가 낮다(음의 관계) // More exercise goes with a lower heart rate (a negative relationship)
+ 10분마다 3이나 4쯤 줄어든다 // It drops by about 3 or 4 for every 10 minutes
+ 약 66 또는 67 // About 66 or 67
T 자료 A: 4, 6, 8, 10, 12, 자료 B: 1, 5, 8, 11, 15 입니다. 두 자료의 중앙값과 범위를 비교하고, A의 수 두 개를 바꾸어 중앙값은 8 그대로, 범위는 B와 같게 만드세요. // Data set A is 4, 6, 8, 10, 12 and data set B is 1, 5, 8, 11, 15. Compare their medians and ranges. Then replace two numbers in A so that the median stays 8 and the range matches B.
+ 두 중앙값은 모두 8 // Both medians are 8
+ 범위는 12 − 4 = 8 과 15 − 1 = 14 // The ranges are 12 − 4 = 8 and 15 − 1 = 14
+ B의 값이 더 흩어져 있다 // The values in B are more spread out
+ 예: 4와 12를 2와 16으로 바꾸면 범위 16 − 2 = 14, 중앙값 8 // Example: change 4 and 12 to 2 and 16. The range is 16 − 2 = 14 and the median is 8
R 여섯 학생의 공부 시간(시간)과 시험 점수입니다: (1, 52), (2, 58), (3, 61), (4, 70), (5, 74), (6, 81) // Six students’ study times (hours) and test marks are: (1, 52), (2, 58), (3, 61), (4, 70), (5, 74), (6, 81)
~ gr; 0,8,40,100; p1,52; p2,58; p3,61; p4,70; p5,74; p6,81
?A 산점도의 모양을 설명하고, 첫째 점과 마지막 점을 잇는 직선의 기울기를 구하세요. // Describe the pattern in the scatter plot, and find the slope of the line through the first and last points.
+ 왼쪽에서 오른쪽으로 올라가는 양의 관계 // A positive relationship: the points rise from left to right
+ 기울기 = {81 − 52|6 − 1} // Slope = {81 − 52|6 − 1}
+ 29 ÷ 5 = 5.8 (점/시간) // 29 ÷ 5 = 5.8 (marks per hour)
?T 이 직선으로 4.5시간 공부한 학생의 점수를 어림하고, 12시간 공부한 학생에게는 왜 쓰면 안 되는지 보이세요. // Use this line to estimate the mark for 4.5 hours of study. Then show why it should not be used for 12 hours.
+ 1시간의 52점에서 3.5시간 더: 52 + 5.8 × 3.5 = 72.3 // From 52 at 1 hour, 3.5 hours more: 52 + 5.8 × 3.5 = 72.3
+ 12시간이면 52 + 5.8 × 11 = 115.8 // At 12 hours it gives 52 + 5.8 × 11 = 115.8
+ 100점을 넘고 자료의 범위 밖이라 믿을 수 없다 // That is over 100 and far outside the data, so it cannot be trusted
?C 신문에 “공부 시간이 점수를 올린다는 것이 증명되었다”고 났습니다. 이 자료만으로 그렇게 말할 수 있는지 설명하세요. // A newspaper says, “Study time is proven to raise marks.” Explain whether these data alone support that claim.
+ 관계가 있다고 해서 원인이라고 할 수는 없다 // A relationship does not prove a cause
+ 수업 태도 같은 다른 까닭을 하나 든다 // Names another possible reason, such as interest in the subject
+ 여섯 명뿐이라 자료가 적다 // Notes that six students is a small sample
@h2u2 ACUTE
A 예각삼각형 ABC에서 b = 7 cm, c = 9 cm, ∠A = 60° 입니다. a를 소수 첫째 자리까지 구하세요. (√(67) ≈ 8.2) // In acute triangle ABC, b = 7 cm, c = 9 cm and ∠A = 60°. Find a to one decimal place. (√(67) ≈ 8.2)
+ 두 변과 끼인각을 아니까 코사인법칙을 쓴다 // Two sides and the angle between them: use the cosine law
+ a^2 = 7^2 + 9^2 − 2 × 7 × 9 × 0.5
+ a^2 = 130 − 63 = 67, a ≈ 8.2 (cm)
A 예각삼각형 ABC에서 ∠A = 48°, ∠B = 65°, a = 12 cm 입니다. b를 구하세요. (sin 48° ≈ 0.743, sin 65° ≈ 0.906) // In acute triangle ABC, ∠A = 48°, ∠B = 65° and a = 12 cm. Find b. (sin 48° ≈ 0.743, sin 65° ≈ 0.906)
+ 각과 마주 보는 변을 아니까 사인법칙을 쓴다 // An angle and its opposite side are known: use the sine law
+ {b|sin 65°} = {12|sin 48°}
+ b = 12 × 0.906 ÷ 0.743 ≈ 14.6 (cm)
T 예각삼각형 ABC에서 a = 7, b = 5, c = 8 입니다. ∠A를 구하고, 넓이를 구하세요. (sin 60° ≈ 0.866) // In acute triangle ABC, a = 7, b = 5 and c = 8. Find ∠A, then find the area. (sin 60° ≈ 0.866)
+ cos A = {5^2 + 8^2 − 7^2|2 × 5 × 8}
+ cos A = {40|80} = 0.5, ∠A = 60°
+ b를 빗변으로 하는 높이 = 5 × 0.866 = 4.33 // Height with b as hypotenuse = 5 × 0.866 = 4.33
+ 넓이 = 8 × 4.33 ÷ 2 ≈ 17.3 // Area = 8 × 4.33 ÷ 2 ≈ 17.3
C 한 학생이 예각삼각형에서 두 변 7, 9와 끼인각 60°를 알 때 사인법칙부터 쓰려고 합니다. 왜 막히는지, 무엇을 써야 하는지 설명하세요. // In an acute triangle a student knows two sides, 7 and 9, and the 60° angle between them. The student starts with the sine law. Explain why this gets stuck and what to use instead.
+ 사인법칙에는 각과 그 각을 마주 보는 변의 짝이 필요하다 // The sine law needs an angle with its opposite side
+ 60°를 마주 보는 변을 아직 모른다 // The side opposite 60° is not known
+ 코사인법칙으로 그 변을 먼저 구한다: a^2 = 67 // Use the cosine law to find that side first: a^2 = 67
R 호수를 돌아가는 산책로가 삼각형 ABC를 이룹니다. AB = 500 m, AC = 800 m, ∠A = 60° 입니다. // Trails around a lake form triangle ABC. AB = 500 m, AC = 800 m and ∠A = 60°.
?A 호수를 가로지르는 거리 BC를 구하세요. // Find the distance BC across the lake.
+ BC^2 = 500^2 + 800^2 − 2 × 500 × 800 × 0.5
+ BC^2 = 890000 − 400000 = 490000
+ BC = 700 (m)
?T 다리를 놓으면 B에서 A를 거쳐 C로 가는 것보다 얼마나 줄어드나요? 초속 1.25 m로 걸으면 몇 분을 아끼나요? // How much shorter is a bridge from B to C than walking from B through A to C? How many minutes does it save at 1.25 m per second?
+ 돌아가는 길 = 500 + 800 = 1300 (m) // Way around = 500 + 800 = 1300 (m)
+ 1300 − 700 = 600 (m)
+ 600 ÷ 1.25 = 480 (초), 곧 8분 // 600 ÷ 1.25 = 480 (seconds), which is 8 minutes
?C 삼각형을 풀 때 피타고라스 정리, 사인법칙, 코사인법칙 가운데 무엇을 쓸지 어떻게 정하는지, 친구에게 안내문을 써 주세요. // Write a short guide for a friend: how do you decide between the Pythagorean theorem, the sine law and the cosine law?
+ 직각삼각형이면 피타고라스 정리나 삼각비 // Right triangle: the Pythagorean theorem or the basic ratios
+ 각과 마주 보는 변의 짝을 알면 사인법칙 // A known angle with its opposite side: the sine law
+ 두 변과 끼인각, 또는 세 변을 알면 코사인법칙 // Two sides and the angle between, or three sides: the cosine law
@g1u2 INT7
R 엘리베이터가 지상 0층에서 떠나 +7층, −10층, +4층, −3층만큼 차례로 움직였습니다. // An elevator starts at floor 0 and moves +7, −10, +4 and then −3 floors.
?A 마지막에 몇 층에 있는지와, 가장 높이 있던 층과 가장 낮게 있던 층의 차를 구하세요. // Find the final floor, and the difference between the highest and lowest floors it reached.
+ 멈춘 층은 차례로 7, −3, 1, −2 // The stops are 7, −3, 1 and −2
+ 마지막은 −2층 // It ends at floor −2
+ 7 − (−3) = 10 (층) // 7 − (−3) = 10 floors
?T 네 번의 움직임을 한 번씩 모두 쓰되 순서는 바꿀 수 있습니다. 0층 아래로 한 번도 내려가지 않게 할 수 있을까요? 조사하고 까닭을 쓰세요. // You may change the order of the four moves but must use each once. Can the elevator avoid going below floor 0? Investigate and give a reason.
+ 순서를 두 가지 이상 바꾸어 해 본다 // Tries at least two different orders
+ 네 수의 합은 순서와 관계없이 7 − 10 + 4 − 3 = −2 // The sum is 7 − 10 + 4 − 3 = −2 in any order
+ 마지막은 언제나 −2층이므로 할 수 없다 // It always ends at floor −2, so it cannot
?C 리나는 −5 − (−8) = −13 이라고 썼습니다. 수직선이나 엘리베이터 이야기를 써서 무엇이 잘못되었는지 설명하세요. // Rina wrote −5 − (−8) = −13. Use a number line or an elevator story to explain the mistake.
+ 음수를 빼는 것은 양수를 더하는 것과 같다고 설명한다 // Explains that subtracting a negative is the same as adding a positive
+ 바른 값 −5 + 8 = 3 // Gives the correct value −5 + 8 = 3
+ 수직선이나 이야기가 식과 맞는다 // The number line or story matches the calculation
@g1u5 RATIO
R 사과 주스 4컵과 물 6컵을 섞어 음료를 만듭니다. // A drink is made with 4 cups of apple juice and 6 cups of water.
?A 주스를 10컵 쓰려면 물은 몇 컵이 필요한가요? 음료는 모두 몇 컵이 되나요? // How many cups of water are needed with 10 cups of juice? How many cups of drink does that make?
+ 주스 1컵에 물 6 ÷ 4 = 1.5 (컵) // For 1 cup of juice: 6 ÷ 4 = 1.5 cups of water
+ 10 × 1.5 = 15 (컵) // 10 × 1.5 = 15 cups
+ 10 + 15 = 25 (컵) // 10 + 15 = 25 cups
?T 다른 음료는 주스 5컵에 물 8컵입니다. 어느 음료의 맛이 더 진한지 정하고, 모두 40컵이 되도록 진한 음료를 만드는 방법을 쓰세요. // Another drink uses 5 cups of juice and 8 cups of water. Decide which tastes stronger. Then plan 40 cups of the stronger drink.
+ 주스 1컵에 물이 1.5컵과 8 ÷ 5 = 1.6컵 // Water per cup of juice: 1.5 cups and 8 ÷ 5 = 1.6 cups
+ 물이 적은 첫째 음료가 더 진하다 // The first has less water, so it is stronger
+ 10컵의 4배이므로 주스 16컵, 물 24컵 // 40 is 4 batches of 10, so 16 cups of juice and 24 of water
?C 한 학생이 “주스와 물을 2컵씩 더 넣으면 맛이 같다”고 합니다. 비례 관계를 써서 맞는지 설명하세요. // A student says, “Adding 2 cups of each keeps the taste the same.” Use proportional thinking to explain whether this is right.
+ 틀렸다: 6컵과 8컵이면 주스 1컵에 물이 약 1.33컵 // It is wrong: 6 and 8 cups give about 1.33 cups of water per cup of juice
+ 같은 맛이 되려면 같은 수를 더하지 말고 곱해야 한다 // To keep the taste, multiply both amounts instead of adding the same amount
+ 표나 그래프로 보인다. 원점을 지나는 직선 위의 점이 같은 맛이다 // Shows a table or graph: equal taste means points on one line through the origin
@g1u8 CIRCLE
A 지름이 60 cm인 자전거 바퀴가 있습니다. 한 바퀴 구를 때 가는 거리와, 471 m를 갈 때 몇 바퀴 구르는지 구하세요. (π ≈ 3.14) // A bicycle wheel has diameter 60 cm. Find how far it rolls in one turn, and how many turns it makes in 471 m. (π ≈ 3.14)
+ C = πd = 3.14 × 60 = 188.4 (cm)
+ 471 m = 47100 cm
+ 47100 ÷ 188.4 = 250 (바퀴) // 47100 ÷ 188.4 = 250 turns
C 끈으로 둥근 물건의 둘레를 재서 π의 값을 어림하려고 합니다. 방법을 차례대로 쓰고, 큰 접시와 작은 컵에서 왜 비슷한 값이 나오는지 설명하세요. // You want to estimate π by measuring round objects with string. Write the steps. Explain why a large plate and a small cup give similar values.
+ 둘레와 지름을 재서 둘레 ÷ 지름을 구한다 // Measures the circumference and the diameter, then divides C ÷ d
+ 모든 원에서 둘레는 지름의 약 3.14배이다 // In every circle the circumference is about 3.14 times the diameter
+ 재는 오차 때문에 값이 조금 다를 수 있다고 쓴다 // Notes that measuring errors make the values differ slightly
@g1u9 PRISM
R 물통은 가로 30 cm, 세로 20 cm, 높이 25 cm인 직육면체입니다. // A water container is a rectangular prism 30 cm long, 20 cm wide and 25 cm high.
?A 물통의 부피와 들이(L), 뚜껑까지 합한 겉넓이를 구하세요. // Find its volume, its capacity in litres and its surface area including the lid.
+ V = 30 × 20 × 25 = 15000 (cm³)
+ 15000 ÷ 1000 = 15 (L)
+ S = 2 × (600 + 750 + 500) = 3700 (cm²)
?T 반지름 5 cm, 높이 10 cm인 컵으로 물을 채웁니다. 컵을 가득 채워 몇 번 부어야 하나요? 두 배 높은 컵이면 어떻게 되나요? (π ≈ 3.14) // You fill it with a cylindrical cup of radius 5 cm and height 10 cm. How many full cups are needed? What if the cup were twice as high? (π ≈ 3.14)
+ 컵 = 3.14 × 25 × 10 = 785 (cm³) // Cup = 3.14 × 25 × 10 = 785 (cm³)
+ 15000 ÷ 785 ≈ 19.1 이므로 20번 // 15000 ÷ 785 ≈ 19.1, so 20 cups
+ 두 배 높으면 부피도 2배, 9.55번이므로 10번 // Twice the height doubles the volume: 9.55, so 10 cups
?C 각기둥과 원기둥은 모양이 다른데 왜 부피를 모두 “밑넓이 × 높이”로 구할 수 있는지 그림으로 설명하세요. // Prisms and cylinders look different. Use a sketch to explain why “area of base × height” works for both.
+ 밑면과 똑같은 얇은 층을 쌓은 것으로 본다 // Pictures each solid as a stack of thin layers that match the base
+ 모든 층의 넓이가 같다 // Every layer has the same area
+ 원기둥의 밑면은 원이므로 밑넓이가 πr^2 이다 // For a cylinder the base is a circle, so its area is πr^2
@g3u1 SURD
T 한 변이 √(48) m인 정사각형 모양의 방에 한 변이 √(3) m인 정사각형 깔개를 깝니다. 한 줄에 몇 장이 들어가는지, 모두 몇 장이 필요한지 근호로 구하고, 넓이로 확인하세요. // A square room has sides of √(48) m. It is covered with square mats with sides of √(3) m. Use radicals to find how many mats fit in a row and in all. Check with areas.
+ √(48) = 4√(3)
+ 한 줄에 4√(3) ÷ √(3) = 4 (장) // In a row: 4√(3) ÷ √(3) = 4 mats
+ 모두 4 × 4 = 16 (장) // In all: 4 × 4 = 16 mats
+ 확인: 48 ÷ 3 = 16 // Check: 48 ÷ 3 = 16
@h1u6 SETS
T 60명 가운데 영어를 듣는 학생은 35명, 프랑스어는 28명, 과학은 30명입니다. 영어와 프랑스어는 15명, 프랑스어와 과학은 12명, 영어와 과학은 16명이고 셋 다 듣는 학생은 8명입니다. 아무것도 듣지 않는 학생과 꼭 한 과목만 듣는 학생의 수를 구하세요. // Of 60 students, 35 take English, 28 French and 30 science. English and French: 15; French and science: 12; English and science: 16; all three: 8. How many take none, and how many take exactly one?
+ 적어도 하나: 35 + 28 + 30 − 15 − 12 − 16 + 8 = 58 // At least one: 35 + 28 + 30 − 15 − 12 − 16 + 8 = 58
+ 아무것도 듣지 않음: 60 − 58 = 2 (명) // None: 60 − 58 = 2 students
+ 꼭 두 과목: 7 + 4 + 8 = 19 // Exactly two: 7 + 4 + 8 = 19
+ 꼭 한 과목: 58 − 19 − 8 = 31 (명) // Exactly one: 58 − 19 − 8 = 31 students
@h2u2 RADIAN
R 항구의 물 깊이는 d = 5 + 2 sin ({π|6}t) (m) 로 나타냅니다. t는 자정부터 잰 시간입니다. // The depth of water in a harbour is d = 5 + 2 sin ({π|6}t) metres, where t is the number of hours after midnight.
?A 가장 깊을 때와 가장 얕을 때의 깊이, 그리고 주기를 구하세요. // Find the greatest and least depths and the period.
+ 최대 5 + 2 = 7 (m), 최소 5 − 2 = 3 (m) // Greatest 5 + 2 = 7 (m), least 5 − 2 = 3 (m)
+ 주기 = 2π ÷ {π|6} // Period = 2π ÷ {π|6}
+ 12 (시간) // 12 (hours)
?T 배는 깊이가 6 m 이상이어야 들어올 수 있습니다. 자정부터 정오까지 언제 들어올 수 있나요? // A ship needs a depth of at least 6 m. When can it enter between midnight and noon?
+ sin ({π|6}t) ≥ {1|2}
+ {π|6} ≤ {π|6}t ≤ {5π|6}
+ 1 ≤ t ≤ 5, 오전 1시부터 5시까지 // 1 ≤ t ≤ 5, from 1 a.m. to 5 a.m.
?C 각을 도 대신 라디안으로 재면 무엇이 편한지, 라디안의 뜻과 함께 설명하세요. // Explain what a radian is and give an advantage of using radians instead of degrees.
+ 1라디안은 호의 길이가 반지름과 같을 때의 중심각 // One radian is the central angle whose arc equals the radius
+ 한 바퀴는 360° = 2π 라디안 // One full turn is 360° = 2π radians
+ 좋은 점을 든다. 예: 호의 길이가 간단히 l = rθ // Gives an advantage, such as the simple arc length l = rθ
`);
