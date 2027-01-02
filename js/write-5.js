/* 서술형 연습 10문제 (고2) */
(typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT = ((typeof window !== 'undefined' ? window : globalThis).WRITE_TEXT || []).concat(`
@h2u1
= 지수의 확장 // Extending exponents
A a^(1/2) + a^(−1/2) = 3일 때 a + a^(−1)과 a^2 + a^(−2)의 값을 구하세요. (a > 0) // If a^(1/2) + a^(−1/2) = 3 and a > 0, find a + a^(−1) and a^2 + a^(−2).
+ 양변을 제곱: a + 2 + a^(−1) = 9 // Square both sides: a + 2 + a^(−1) = 9
+ a + a^(−1) = 7
+ 다시 제곱: a^2 + 2 + a^(−2) = 49 // Square again: a^2 + 2 + a^(−2) = 49
+ a^2 + a^(−2) = 47
= 로그의 계산 // Working with logs
A log 2 = a, log 3 = b라 할 때 log 72와 log_6 12를 a, b로 나타내세요. // Let log 2 = a and log 3 = b. Write log 72 and log_6 12 in terms of a and b.
+ 72 = 2^3 × 3^2이므로 log 72 = 3a + 2b // 72 = 2^3 × 3^2, so log 72 = 3a + 2b
+ log_6 12 = {log 12|log 6}
+ log 12 = 2a + b, log 6 = a + b
+ {2a + b|a + b}
= 로그는 왜 곱셈을 덧셈으로 바꿀까 // Why logs turn products into sums
C log_a xy = log_a x + log_a y가 되는 까닭을 지수법칙으로 설명하고, log (x + y) = log x + log y가 틀렸음을 예로 보이세요. // Use an exponent law to explain why log_a xy = log_a x + log_a y, and give an example showing that log (x + y) = log x + log y is false.
+ log_a x = m, log_a y = n이면 x = a^m, y = a^n // Let log_a x = m and log_a y = n, so x = a^m and y = a^n
+ xy = a^m × a^n = a^(m + n)
+ 로그의 뜻에서 log_a xy = m + n // By the meaning of a log, log_a xy = m + n
+ x = y = 1이면 log 2와 0으로 다름 // With x = y = 1 the sides are log 2 and 0
= 지수부등식 // An exponential inequality
A 부등식 ({1|3})^(2x − 1) ≥ ({1|3})^(x + 4)을 풀고, 밑이 3이었다면 해가 어떻게 달라지는지 쓰세요. // Solve ({1|3})^(2x − 1) ≥ ({1|3})^(x + 4). How would the solution change if the base were 3?
+ 밑이 1보다 작으면 감소함수라 부등호가 뒤집힘 // With a base below 1 the function decreases, so the inequality flips
+ 2x − 1 ≤ x + 4
+ x ≤ 5
+ 밑이 3이면 2x − 1 ≥ x + 4에서 x ≥ 5 // With base 3: 2x − 1 ≥ x + 4, so x ≥ 5
= 로그로 자릿수 구하기 // Counting digits with logs
T log 2 = 0.3010, log 3 = 0.4771로 계산하여 6^40이 몇 자리 수인지, 맨 앞자리 숫자가 무엇인지 구하세요. // Using log 2 = 0.3010 and log 3 = 0.4771, find how many digits 6^40 has and what its first digit is.
+ log 6 = 0.3010 + 0.4771 = 0.7781
+ 40 × 0.7781 = 31.124
+ 10^31 ≤ 6^40 < 10^32이므로 32자리 // 10^31 ≤ 6^40 < 10^32, so it has 32 digits
+ log 1 = 0 < 0.124 < 0.3010 = log 2
+ 맨 앞자리는 1 // The first digit is 1
= 두 그래프의 관계 // Two related graphs
C y = 2^x과 y = log_2 x의 그래프가 직선 y = x에 대칭인 까닭을 점 (3, 8)을 예로 설명하고, 정의역과 치역을 비교하세요. // Use the point (3, 8) to explain why y = 2^x and y = log_2 x are mirror images in y = x. Compare their domains and ranges.
~ gr; -3,8,-3,8; =; E2; L2; P1,0; p0,1; p1,0; p2,4; p4,2
+ 2^3 = 8은 log_2 8 = 3과 같은 말 // 2^3 = 8 says the same as log_2 8 = 3
+ (3, 8)이 앞의 그래프에, (8, 3)이 뒤의 그래프에 있음 // (3, 8) is on the first graph and (8, 3) on the second
+ 좌표를 바꾼 점은 y = x에 대칭 // Swapping coordinates reflects a point in y = x
+ y = 2^x: 모든 실수와 y > 0, y = log_2 x: x > 0과 모든 실수 // y = 2^x: all reals and y > 0; y = log_2 x: x > 0 and all reals
= 지진의 크기 // Earthquake magnitude
A 지진의 규모 M과 에너지 E 사이에는 log E = 11.8 + 1.5M의 관계가 있습니다. 규모 7인 지진의 에너지는 규모 5인 지진의 몇 배일까요? 에너지가 100배이면 규모는 얼마나 클까요? // Earthquake magnitude M and energy E satisfy log E = 11.8 + 1.5M. How many times the energy of a magnitude 5 earthquake is that of a magnitude 7? How much larger is the magnitude if the energy is 100 times as great?
+ log {E₇|E₅} = 1.5 × (7 − 5) = 3
+ 10^3 = 1000배 // 10^3 = 1000 times
+ log 100 = 2 = 1.5d
+ d = {4|3}, 규모가 약 1.3 큼 // d = {4|3}, so the magnitude is about 1.3 larger
= 로그방정식의 함정 // A trap in a log equation
T log_3 (x − 2) + log_3 (x + 4) = 3을 풀고, 로그를 합치면서 어떤 조건을 잃기 쉬운지 설명하세요. // Solve log_3 (x − 2) + log_3 (x + 4) = 3. Which condition is easily lost when the logs are combined?
+ 진수 조건: x − 2 > 0, x + 4 > 0에서 x > 2 // Each log needs a positive input: x − 2 > 0 and x + 4 > 0, so x > 2
+ (x − 2)(x + 4) = 27
+ x^2 + 2x − 35 = (x + 7)(x − 5) = 0
+ x = 5, x = −7은 버림 // x = 5; reject x = −7
+ x = −7이면 두 인수가 모두 음수라 곱만 양수가 됨 // At x = −7 both factors are negative, so only their product is positive
= 식어 가는 차 // Cooling tea
R 방 온도 20°C에서 차의 온도는 t분 뒤 T = 20 + 70 × ({1|2})^(t/10) (°C)입니다. // In a 20°C room, the temperature of tea after t minutes is T = 20 + 70 × ({1|2})^(t/10) (°C).
~ gr; -2,45,-8,100; J0,43|E0.933,20,70; Y20; x10; x20; y20
?A 처음 온도, 10분 뒤, 30분 뒤의 온도를 구하세요. // Find the temperature at the start, after 10 minutes and after 30 minutes.
+ t = 0: 20 + 70 = 90°C
+ t = 10: 20 + 35 = 55°C
+ t = 30: 20 + 70 × {1|8} = 28.75°C
?T 차는 60°C일 때 마시기 좋습니다. 몇 분 기다려야 할까요? log 2 = 0.301, log 7 = 0.845로 계산하세요. // Tea is best at 60°C. How long should you wait? Use log 2 = 0.301 and log 7 = 0.845.
+ 70 × ({1|2})^(t/10) = 40
+ 2^(t/10) = {7|4}
+ {t|10} × log 2 = log 7 − 2 log 2 = 0.845 − 0.602 = 0.243
+ t = 10 × 0.243 ÷ 0.301 ≈ 8.1분 // t = 10 × 0.243 ÷ 0.301 ≈ 8.1 minutes
?C 온도가 “10분마다 반이 된다”는 말이 왜 틀렸는지, 무엇이 반이 되는지 설명하세요. // Explain why it is wrong to say “the temperature halves every 10 minutes”, and what actually halves.
+ 90°C에서 10분 뒤 45°C가 아니라 55°C // After 10 minutes it is 55°C, not 45°C
+ 반이 되는 것은 방 온도와의 차이 70, 35, 17.5, … // The difference from room temperature halves: 70, 35, 17.5, …
+ 그래서 온도는 20°C에 가까워질 뿐 그 아래로 내려가지 않음 // So the temperature approaches 20°C and never goes below it
= 두 저축 방법 // Two ways to save
R 1000달러를 해마다 5% 복리로 맡기는 방법과, 해마다 70달러씩 똑같이 더해 주는 방법이 있습니다. // You can invest $1000 at 5% a year compounded, or in a plan that adds a flat $70 every year.
?A n년 뒤의 금액을 각각 식으로 쓰고 10년 뒤를 비교하세요. 1.05^10 ≈ 1.629 // Write each amount after n years and compare them after 10 years. 1.05^10 ≈ 1.629
+ 복리 1000 × 1.05^n // Compound: 1000 × 1.05^n
+ 일정하게 더함 1000 + 70n // Flat: 1000 + 70n
+ 10년 뒤 1629달러와 1700달러, 둘째가 많음 // After 10 years: $1629 and $1700, so the flat plan is ahead
?T 복리가 두 배가 되는 데 걸리는 해를 로그로 구하고, 그때 다른 방법과 비교하세요. log 2 = 0.3010, log 1.05 = 0.0212 // Use logs to find when the compound investment doubles, and compare the plans then. log 2 = 0.3010, log 1.05 = 0.0212
+ 1.05^n = 2에서 n = {log 2|log 1.05} // 1.05^n = 2 gives n = {log 2|log 1.05}
+ 0.3010 ÷ 0.0212 ≈ 14.2년 // 0.3010 ÷ 0.0212 ≈ 14.2 years
+ 다른 방법은 1000 + 70 × 14.2 = 1994달러 // The flat plan has 1000 + 70 × 14.2 = 1994 dollars
+ 거의 같아지고 그 뒤로는 복리가 앞섬 // They are almost equal, and compound growth leads from then on
?C 처음에는 뒤지던 복리가 결국 앞서는 까닭을 그래프의 모양으로 설명하세요. // Use the shapes of the graphs to explain why compound growth starts behind but always wins in the end.
+ 일정하게 더하면 직선, 기울기가 늘 70 // The flat plan is a straight line with constant slope 70
+ 복리는 해마다 늘어나는 양 자체가 커짐 // With compounding, the yearly increase itself grows
+ 처음 해는 50달러뿐이지만 나중에는 70달러를 넘어 점점 가팔라짐 // It adds only $50 in the first year, but later more than $70, getting ever steeper
@h2u2
= 호도법과 부채꼴 // Radians and sectors
A 반지름 6 cm, 중심각 {2π|3}인 부채꼴의 호의 길이, 넓이, 둘레를 구하고, 중심각을 도(°)로 나타내세요. // A sector has radius 6 cm and central angle {2π|3}. Find its arc length, area and perimeter, and write the angle in degrees.
~ sec; 120; 6; {2π|3}
+ 호의 길이 6 × {2π|3} = 4π cm // Arc: 6 × {2π|3} = 4π cm
+ 넓이 {1|2} × 6^2 × {2π|3} = 12π cm² // Area: {1|2} × 6^2 × {2π|3} = 12π cm²
+ 둘레 (12 + 4π) cm // Perimeter: (12 + 4π) cm
+ {2π|3} → 120°
= 한 값에서 다른 값으로 // From one ratio to the others
A θ가 제2사분면의 각이고 sin θ = {5|13}일 때 cos θ와 tan θ를 구하고, sin(π − θ)와 cos(π + θ)도 구하세요. // θ is in Quadrant II and sin θ = {5|13}. Find cos θ and tan θ, then sin(π − θ) and cos(π + θ).
+ cos^2 θ = 1 − {25|169} = {144|169}
+ 제2사분면에서 cos θ < 0이므로 cos θ = −{12|13} // cos θ < 0 in Quadrant II, so cos θ = −{12|13}
+ tan θ = −{5|12}
+ sin(π − θ) = {5|13}, cos(π + θ) = {12|13}
= 라디안을 쓰는 까닭 // Why use radians?
C 1라디안이 무엇인지 그림으로 설명하고, 호의 길이 공식이 라디안을 쓸 때 l = rθ로 간단해지는 까닭을 말하세요. // Describe what 1 radian is, and explain why the arc-length formula becomes simply l = rθ in radians.
~ sec; 57.3; r; 1 rad; r
+ 호의 길이가 반지름과 같을 때의 중심각이 1라디안 // 1 radian is the central angle whose arc is as long as the radius
+ 원의 크기와 상관없이 약 57.3° // It is about 57.3° whatever the size of the circle
+ 각이 θ라디안이면 호는 반지름의 θ배 // An angle of θ radians has an arc θ times the radius
+ 도를 쓰면 {π|180}을 늘 곱해야 함 // In degrees you must always multiply by {π|180}
= 그래프에서 식 찾기 // Finding the equation of a wave
A y = a sin bx + c의 최댓값이 7, 최솟값이 1, 주기가 {2π|3}입니다. a > 0, b > 0일 때 a, b, c를 구하고 x = {π|6}일 때 값을 구하세요. // y = a sin bx + c has maximum 7, minimum 1 and period {2π|3}. With a > 0 and b > 0, find a, b and c, and the value at x = {π|6}.
~ gr; -0.3,4.5,-0.5,8; S3,3,4; Y7; Y1; y7; y1
+ a = {7 − 1|2} = 3
+ c = {7 + 1|2} = 4
+ {2π|b} = {2π|3}에서 b = 3 // {2π|b} = {2π|3} gives b = 3
+ 3 sin {π|2} + 4 = 7
= 삼각형이 두 개 // Two possible triangles
T △ABC에서 a = 6, b = 6√(3), A = 30°입니다. 사인법칙으로 B를 구하면 왜 답이 둘인지 설명하고, 두 경우의 C와 넓이를 구하세요. // In △ABC, a = 6, b = 6√(3) and A = 30°. Use the sine law to find B, explain why there are two answers, and find C and the area in each case.
+ sin B = {b sin A|a} = {√(3)|2}
+ B = 60° 또는 120°, 둘 다 A와 더해 180°보다 작음 // B = 60° or 120°; both leave room for C
+ B = 60°: C = 90°, 넓이 {1|2} × 6 × 6√(3) = 18√(3) // B = 60°: C = 90°, area {1|2} × 6 × 6√(3) = 18√(3)
+ B = 120°: C = 30°, 넓이 {1|2} × 6 × 6√(3) × {1|2} = 9√(3) // B = 120°: C = 30°, area {1|2} × 6 × 6√(3) × {1|2} = 9√(3)
= 사인법칙과 코사인법칙 고르기 // Sine law or cosine law?
C 삼각형에서 무엇을 알 때 사인법칙을, 무엇을 알 때 코사인법칙을 먼저 쓰는지 정리하고, 직각삼각형에서 코사인법칙이 어떤 식이 되는지 설명하세요. // Summarize which known parts of a triangle call for the sine law and which for the cosine law first. What does the cosine law become in a right triangle?
+ 마주 보는 한 쌍(각과 변)을 알면 사인법칙 // A known angle with its opposite side: sine law
+ 두 변과 끼인각, 또는 세 변을 알면 코사인법칙 // Two sides and the angle between them, or three sides: cosine law
+ C = 90°이면 cos C = 0 // If C = 90°, cos C = 0
+ c^2 = a^2 + b^2, 피타고라스 정리 // c^2 = a^2 + b^2, the Pythagorean theorem
= 세 도시의 삼각형 // A triangle of three towns
A 도시 A에서 B까지 70 km, A에서 C까지 80 km이고 ∠BAC = 60°입니다. BC의 거리를 구하고, 세 도시로 이루어진 삼각형의 넓이와 외접원의 반지름을 구하세요. // Town B is 70 km from A, town C is 80 km from A, and ∠BAC = 60°. Find BC, the area of the triangle, and the radius of its circumscribed circle.
~ tri; 60°; ; ; ?; 80; 70
+ BC^2 = 70^2 + 80^2 − 2 × 70 × 80 × {1|2} = 5700
+ BC = 10√(57) ≈ 75.5 km
+ 넓이 {1|2} × 70 × 80 × {√(3)|2} = 1400√(3) km² // Area: {1|2} × 70 × 80 × {√(3)|2} = 1400√(3) km²
+ 2R = {BC|sin 60°}에서 R = 10√(19) ≈ 43.6 km // 2R = {BC|sin 60°} gives R = 10√(19) ≈ 43.6 km
= 삼각함수의 최댓값 // Greatest value of a trig expression
T 0 ≤ x < 2π에서 y = cos^2 x + 2 sin x의 최댓값과 최솟값, 그때의 x를 구하세요. // For 0 ≤ x < 2π, find the greatest and least values of y = cos^2 x + 2 sin x and where they occur.
+ y = 1 − sin^2 x + 2 sin x
+ sin x = t로 놓으면 y = −(t − 1)^2 + 2, −1 ≤ t ≤ 1 // Let sin x = t: y = −(t − 1)^2 + 2 with −1 ≤ t ≤ 1
+ t = 1에서 최댓값 2, x = {π|2} // Greatest value 2 at t = 1, x = {π|2}
+ t = −1에서 최솟값 −2, x = {3π|2} // Least value −2 at t = −1, x = {3π|2}
= 물레방아 // A water wheel
R 물레방아의 반지름은 3 m, 중심은 수면에서 2 m 위에 있고 12초에 한 바퀴 돕니다. 한 물통이 t = 0에 중심과 같은 높이에서 올라가기 시작합니다. // A water wheel has radius 3 m, its centre is 2 m above the water, and it turns once every 12 s. At t = 0 a bucket is level with the centre and rising.
~ gr; -0.5,13,-1.6,5.6; S3,0.5236,2; Y2; x12; y2
?A 물통의 높이 h(t)를 식으로 쓰고 t = 1, t = 3일 때 높이를 구하세요. // Write the height h(t) of the bucket above the water and find it at t = 1 and t = 3.
+ 진폭 3, 가운데 높이 2, 주기 12 // Amplitude 3, middle height 2, period 12
+ h(t) = 3 sin({π|6}t) + 2
+ h(1) = 3.5 m, h(3) = 5 m
?T 물통이 한 바퀴 도는 동안 물속에 있는 시간을 소수 첫째 자리까지 구하세요. sin 0.730 ≈ {2|3} (라디안) // For how long in each turn is the bucket under water, to one decimal place? sin 0.730 ≈ {2|3} (radians)
+ h < 0: sin({π|6}t) < −{2|3}
+ {π|6}t가 π + 0.730과 2π − 0.730 사이 // {π|6}t lies between π + 0.730 and 2π − 0.730
+ 각의 크기 π − 1.460 ≈ 1.682 // The angle covered is π − 1.460 ≈ 1.682
+ 1.682 × {6|π} ≈ 3.2초 // 1.682 × {6|π} ≈ 3.2 s
?C 수면이 1 m 올라가면 식과 물속에 있는 시간이 어떻게 달라지는지 설명하세요. // Explain how the formula and the time under water change if the water rises 1 m.
+ 중심이 수면에서 1 m 위: h = 3 sin({π|6}t) + 1 // The centre is now 1 m above the water: h = 3 sin({π|6}t) + 1
+ 진폭과 주기는 그대로 // The amplitude and period do not change
+ 그래프가 아래로 내려가 h < 0인 부분이 길어지므로 물속에 더 오래 있음 // The graph shifts down, so h < 0 lasts longer and the bucket stays under water longer
= 배의 항로 // The course of a ship
R 배가 항구 P를 떠나 동쪽으로 20 km 간 뒤(Q), 왼쪽으로 60° 돌아 12 km를 더 갔습니다(R). // A ship leaves port P and sails 20 km east to Q. It then turns left through 60° and sails 12 km to R.
~ gr; -1,29,-2,13; =; !; G0,0,20,0; G20,0,26,10.392; G0,0,26,10.392; p0,0,P; p20,0,Q; p26,10.392,R
?A ∠PQR과 PR의 거리를 구하세요. // Find ∠PQR and the distance PR.
+ ∠PQR = 180° − 60° = 120°
+ PR^2 = 400 + 144 − 2 × 20 × 12 × (−{1|2}) = 784
+ PR = 28 km
?T R에서 P로 곧장 돌아가려면 어느 방향으로 가야 하는지, PR과 PQ가 이루는 각을 구하세요. sin 21.8° ≈ 0.371 // Find the angle between PR and PQ, which tells you the course straight back to P. sin 21.8° ≈ 0.371
+ 사인법칙 {12|sin P} = {28|sin 120°} // Sine law: {12|sin P} = {28|sin 120°}
+ sin P = {12 × 0.866|28} ≈ 0.371
+ P ≈ 21.8°
+ 서쪽에서 남쪽으로 약 21.8° // Sail about 21.8° south of west
?C sin P ≈ 0.371을 만족하는 각은 158.2°도 있습니다. 왜 이 답은 버려야 하는지 설명하세요. // The angle 158.2° also satisfies sin P ≈ 0.371. Explain why it must be rejected.
+ ∠Q가 이미 120° // ∠Q is already 120°
+ 120 + 158.2는 180을 넘어 삼각형이 될 수 없음 // 120 + 158.2 is more than 180, so no triangle is possible
+ 둔각이 하나 있으면 나머지 두 각은 모두 예각 // A triangle with one obtuse angle has two acute ones
@h2u3
= 등차수열 // An arithmetic sequence
A 등차수열의 제4항이 17, 제10항이 41입니다. 첫째항과 공차, 일반항을 구하고, 처음으로 100을 넘는 항이 몇째 항인지 구하세요. // In an arithmetic sequence the 4th term is 17 and the 10th is 41. Find the first term, common difference and general term, and the first term greater than 100.
+ 6d = 41 − 17 = 24, d = 4
+ a = 17 − 3 × 4 = 5
+ aₙ = 4n + 1
+ 4n + 1 > 100에서 n > 24.75, 제25항 // 4n + 1 > 100 gives n > 24.75, so the 25th term
= 극장의 좌석 // Theatre seats
A 극장의 첫 줄에는 18석이 있고 뒤로 한 줄 갈 때마다 3석씩 늘어납니다. 24줄일 때 마지막 줄의 좌석 수와 전체 좌석 수를 구하세요. // A theatre has 18 seats in the first row and 3 more in each row behind. With 24 rows, find the seats in the last row and in the whole theatre.
+ a₂₄ = 18 + 23 × 3 = 87
+ S₂₄ = {24 × (18 + 87)|2}
+ 12 × 105 = 1260석 // 12 × 105 = 1260 seats
= 합을 뒤집어 더하기 // Adding a sum backwards
C 등차수열의 합이 {n(a + l)|2}인 까닭을 3 + 7 + 11 + 15 + 19를 써서 설명하세요. // Use 3 + 7 + 11 + 15 + 19 to explain why the sum of an arithmetic series is {n(a + l)|2}.
+ 거꾸로 쓴 19 + 15 + 11 + 7 + 3을 아래에 놓고 더함 // Write it backwards, 19 + 15 + 11 + 7 + 3, underneath and add
+ 위아래의 합이 모두 22 = 3 + 19로 같음 // Every pair adds to 22 = 3 + 19
+ 앞으로 4 커지면 뒤로 4 작아지기 때문 // One row rises by 4 as the other falls by 4
+ 22가 5개이면 합의 두 배이므로 {5 × 22|2} = 55 // Five 22s make twice the sum, so {5 × 22|2} = 55
= 시그마 계산 // Evaluating a sigma
A ∑ (k^2 − 3k + 2)를 k = 1부터 10까지 더한 값을 구하세요. // Find the sum of k^2 − 3k + 2 from k = 1 to 10.
+ ∑k^2 = {10 × 11 × 21|6} = 385
+ ∑k = {10 × 11|2} = 55
+ 2를 10번 더하면 20 // Adding 2 ten times gives 20
+ 385 − 3 × 55 + 20 = 240
= 저절로 지워지는 합 // A telescoping sum
T {1|1 × 2} + {1|2 × 3} + {1|3 × 4} + … + {1|n(n + 1)}을 구하고, 합이 0.99보다 커지는 가장 작은 n을 구하세요. // Find {1|1 × 2} + {1|2 × 3} + {1|3 × 4} + … + {1|n(n + 1)}, then the least n for which the sum exceeds 0.99.
+ {1|k(k + 1)} = {1|k} − {1|k + 1}
+ 이웃한 항이 지워져 1 − {1|n + 1} // Neighbouring terms cancel, leaving 1 − {1|n + 1}
+ 1 − {1|n + 1} > 0.99에서 n + 1 > 100 // 1 − {1|n + 1} > 0.99 gives n + 1 > 100
+ n = 100
= 수학적 귀납법의 두 단계 // The two steps of induction
C 수학적 귀납법이 왜 모든 자연수에 대한 증명이 되는지 도미노로 설명하고, 첫 단계를 빠뜨리면 무엇이 잘못되는지 예를 들어 말하세요. // Use dominoes to explain why induction proves a statement for every natural number. Give an example of what goes wrong if the first step is left out.
+ n = 1일 때 참: 첫 도미노가 넘어짐 // True for n = 1: the first domino falls
+ n = k이면 n = k + 1도 참: 하나가 넘어지면 다음도 넘어짐 // If true for k then true for k + 1: each domino knocks over the next
+ 그래서 1, 2, 3, …이 차례로 모두 참 // So 1, 2, 3, … are true in turn
+ 예: “n = n + 1”은 k에서 k + 1로는 이어지지만 처음부터 거짓 // Example: “n = n + 1” passes from k to k + 1 but is never true to begin with
= 등비수열과 감가 // A shrinking value
A 1800달러짜리 노트북의 값은 해마다 {2|3}가 됩니다. 4년 뒤의 값을 구하고, 100달러보다 싸지는 것은 몇 년 뒤인지 구하세요. // A laptop bought for $1800 keeps {2|3} of its value each year. Find its value after 4 years, and after how many years it is worth less than $100.
+ n년 뒤 1800 × ({2|3})^n // After n years: 1800 × ({2|3})^n
+ 1800 × {16|81} ≈ 355.56달러 // 1800 × {16|81} ≈ 355.56 dollars
+ 7년 뒤 약 105.35달러 // After 7 years about $105.35
+ 8년 뒤 약 70.23달러이므로 8년 // After 8 years about $70.23, so 8 years
= 등차이면서 등비 // Arithmetic and geometric
T 세 수 4, x, y는 이 차례로 등차수열이고, x, y, 49는 이 차례로 등비수열입니다. x, y를 모두 구하세요. // The numbers 4, x, y are arithmetic in that order, and x, y, 49 are geometric in that order. Find every possible x and y.
+ 2x = 4 + y, y = 2x − 4
+ y^2 = 49x
+ (2x − 4)^2 = 49x에서 4x^2 − 65x + 16 = 0 // (2x − 4)^2 = 49x gives 4x^2 − 65x + 16 = 0
+ (4x − 1)(x − 16) = 0
+ x = 16, y = 28 또는 x = {1|4}, y = −{7|2} // x = 16, y = 28 or x = {1|4}, y = −{7|2}
= 퍼지는 소식 // Spreading news
R 첫날 한 사람이 소식을 3명에게 알리고, 새로 들은 사람은 다음 날 저마다 새로운 3명에게 알립니다. // On day 1 one person tells 3 others. Each person who has just heard tells 3 new people the next day.
?A n일째에 새로 듣는 사람 수를 식으로 쓰고, 5일째와 5일 동안 들은 사람의 합을 구하세요. // Write the number of people who hear on day n. Find the number on day 5 and the total over 5 days.
+ n일째 3^n명 // Day n: 3^n people
+ 5일째 3^5 = 243명 // Day 5: 3^5 = 243
+ 합 {3 × (3^5 − 1)|3 − 1} = 363명 // Total: {3 × (3^5 − 1)|3 − 1} = 363
?T 인구 100만 명의 도시 모두가 소식을 듣는 것은 며칠째일까요? 처음 알린 사람도 셉니다. // In a city of 1 million, on what day has everyone heard, counting the first person?
+ 처음 사람까지 1 + 3 + 9 + … + 3^n = {3^(n + 1) − 1|2} // Including the first person: 1 + 3 + 9 + … + 3^n = {3^(n + 1) − 1|2}
+ 3^(n + 1) ≥ 2000001
+ 3^13 = 1594323, 3^14 = 4782969
+ n + 1 = 14, 13일째 // n + 1 = 14, so day 13
?C 실제로는 소식이 이 식보다 느리게 퍼지는 까닭을 두 가지 설명하세요. // Give two reasons why real news spreads more slowly than this formula.
+ 이미 들은 사람에게 다시 알리게 됨 // People tell others who have already heard
+ 도시의 사람 수에 한계가 있어 새로운 사람이 모자람 // The city runs out of new people
+ 등비수열은 처음 며칠에만 맞는 모형 // The geometric model fits only the first few days
= 계단 쌓기 // Building steps
R 벽돌로 계단을 쌓습니다. 1단은 벽돌 1개, 2단 계단은 1 + 3개, 3단 계단은 1 + 3 + 5개를 씁니다. // Steps are built from bricks. One step uses 1 brick, two steps use 1 + 3 and three steps use 1 + 3 + 5.
~ gr; 0,5,0,3; =; !; b0,0,1,1; b1,0,2,1; b2,0,3,1; b3,0,4,1; b4,0,5,1; b1,1,2,2; b2,1,3,2; b3,1,4,2; b2,2,3,3
?A n단 계단에서 맨 아래 줄의 벽돌 수와 전체 벽돌 수를 구하세요. // Find the number of bricks in the bottom row and in the whole staircase with n steps.
+ 맨 아래 줄 2n − 1 // Bottom row: 2n − 1
+ 합 {n(1 + 2n − 1)|2} // Sum: {n(1 + 2n − 1)|2}
+ n^2
?T 벽돌 500개로 쌓을 수 있는 가장 높은 계단은 몇 단이고 몇 개가 남을까요? 남은 벽돌로는 부족한 다음 줄에 몇 개가 더 필요할까요? // With 500 bricks, how many steps can you build, and how many bricks are left? How many more are needed for the next row?
+ n^2 ≤ 500에서 n = 22 // n^2 ≤ 500 gives n = 22
+ 22^2 = 484, 16개 남음 // 22^2 = 484, leaving 16
+ 다음 줄 2 × 23 − 1 = 45개 // The next row needs 2 × 23 − 1 = 45
+ 45 − 16 = 29개 더 // 45 − 16 = 29 more
?C 1 + 3 + 5 + … + (2n − 1) = n^2인 까닭을 정사각형 그림으로 설명하세요. // Use squares to explain why 1 + 3 + 5 + … + (2n − 1) = n^2.
+ 한 변이 k인 정사각형에 ㄱ자 모양으로 한 줄을 두르면 한 변이 k + 1 // Wrapping an L-shaped strip around a k-by-k square makes a (k + 1)-by-(k + 1) square
+ 두른 개수는 2k + 1, 다음 홀수 // The strip has 2k + 1 pieces, the next odd number
+ 1부터 홀수를 n개 더하면 한 변이 n인 정사각형 // Adding the first n odd numbers builds an n-by-n square
@h2u4
= 0/0 꼴의 극한 // Limits of the form 0/0
A 다음 극한값을 구하세요.  ① lim (x→3) {x^2 − x − 6|x^2 − 9}  ② lim (x→0) {√(x + 4) − 2|x} // Evaluate.  ① lim (x→3) {x^2 − x − 6|x^2 − 9}  ② lim (x→0) {√(x + 4) − 2|x}
+ ① {(x − 3)(x + 2)|(x − 3)(x + 3)}
+ {3 + 2|3 + 3} = {5|6}
+ ② 분자와 분모에 √(x + 4) + 2를 곱해 {x|x(√(x + 4) + 2)} // ② Multiply by √(x + 4) + 2 to get {x|x(√(x + 4) + 2)}
+ {1|2 + 2} = {1|4}
= 그래프에서 극한 읽기 // Reading limits from a formula
A f(x)는 x < 2일 때 x + 1, x = 2일 때 5, x > 2일 때 7 − 2x입니다. x = 2에서 좌극한, 우극한, 함숫값을 비교하고 연속인지 판단하세요. // f(x) is x + 1 for x < 2, 5 at x = 2, and 7 − 2x for x > 2. Compare the left limit, right limit and value at x = 2, and decide whether f is continuous there.
~ gr; -1,4,-1,6; J-1,2|P1,1; J2,4|P-2,7; o2,3; p2,5; x2; y3; y5
+ 좌극한 2 + 1 = 3 // Left limit: 2 + 1 = 3
+ 우극한 7 − 4 = 3 // Right limit: 7 − 4 = 3
+ 극한은 3이지만 f(2) = 5 // The limit is 3 but f(2) = 5
+ 같지 않으므로 연속이 아님 // They differ, so f is not continuous at 2
= 극한과 함숫값 // Limit versus value
C lim (x→a) f(x)와 f(a)가 다른 것임을 구멍이 있는 그래프로 설명하고, 연속의 세 조건을 쓰세요. // Use a graph with a hole to explain how lim (x→a) f(x) differs from f(a), and state the three conditions for continuity.
+ 극한은 x가 a에 가까워질 때 f(x)가 다가가는 값, x = a는 보지 않음 // A limit is where f(x) heads as x approaches a; it ignores x = a itself
+ 구멍에서는 극한은 있지만 함숫값이 없거나 다를 수 있음 // At a hole the limit exists, but the value may be missing or different
+ f(a)가 있음, 극한이 있음 // f(a) exists, and the limit exists
+ 두 값이 같음 // The two are equal
= 무한대로 갈 때 // As x grows without bound
A 다음을 구하세요.  ① lim (x→∞) {5x^2 − 2x|2x^2 + 7}  ② lim (x→∞) {4x + 1|x^2 − 3}  ③ lim (x→∞) (√(x^2 + 6x) − x) // Evaluate.  ① lim (x→∞) {5x^2 − 2x|2x^2 + 7}  ② lim (x→∞) {4x + 1|x^2 − 3}  ③ lim (x→∞) (√(x^2 + 6x) − x)
+ ① x^2으로 나누면 {5|2} // ① Divide by x^2: {5|2}
+ ② 분모의 차수가 높으므로 0 // ② The denominator has higher degree, so 0
+ ③ {6x|√(x^2 + 6x) + x}
+ x로 나누면 {6|1 + 1} = 3 // Divide by x: {6|1 + 1} = 3
= 미정계수 // Unknown constants
T 다항함수 f(x)가 lim (x→∞) {f(x)|x^2} = 2, lim (x→1) {f(x)|x − 1} = 6을 만족합니다. f(x)를 구하고 lim (x→−2) {f(x)|x + 2}를 구하세요. // A polynomial f satisfies lim (x→∞) {f(x)|x^2} = 2 and lim (x→1) {f(x)|x − 1} = 6. Find f(x), then lim (x→−2) {f(x)|x + 2}.
+ 첫 조건에서 f(x)는 x^2의 계수가 2인 이차식 // The first condition makes f quadratic with leading coefficient 2
+ 둘째 조건에서 f(1) = 0이므로 f(x) = 2(x − 1)(x + k) // The second needs f(1) = 0, so f(x) = 2(x − 1)(x + k)
+ 2(1 + k) = 6에서 k = 2 // 2(1 + k) = 6 gives k = 2
+ f(x) = 2(x − 1)(x + 2)
+ 2 × (−2 − 1) = −6
= 사잇값 정리 // The intermediate value theorem
C 방정식 x^3 + x − 5 = 0이 1과 2 사이에서 적어도 하나의 실근을 갖는 까닭을 설명하고, 이 정리에 연속이라는 조건이 왜 필요한지 예를 들어 말하세요. // Explain why x^3 + x − 5 = 0 has at least one real solution between 1 and 2, and give an example to show why the theorem needs continuity.
+ f(1) = −3 < 0, f(2) = 5 > 0
+ 다항함수는 연속이므로 중간에 0을 지나야 함 // A polynomial is continuous, so it must pass through 0
+ 끊어진 함수는 0을 건너뛸 수 있음 // A function with a break can jump over 0
+ 예: {1|x}은 −1에서 음수, 1에서 양수이지만 0이 되지 않음 // Example: {1|x} is negative at −1 and positive at 1 but never 0
= 연속이 되게 하기 // Making a function continuous
A f(x)가 x ≠ 2일 때 {x^2 + ax − 6|x − 2}, x = 2일 때 b입니다. x = 2에서 연속이 되도록 a, b를 구하세요. // f(x) equals {x^2 + ax − 6|x − 2} for x ≠ 2 and b at x = 2. Find a and b so that f is continuous at x = 2.
+ 극한이 있으려면 분자도 0: 4 + 2a − 6 = 0 // For the limit to exist the numerator must be 0: 4 + 2a − 6 = 0
+ a = 1
+ x^2 + x − 6 = (x − 2)(x + 3)
+ b = 2 + 3 = 5
= 사이에 끼인 극한 // Squeezed between two functions
T 모든 x에 대해 4x − 4 ≤ f(x) ≤ x^2이 성립합니다. lim (x→2) f(x)를 구하고, lim (x→2) {f(x) − 4|x − 2}도 구하세요. // For every x, 4x − 4 ≤ f(x) ≤ x^2. Find lim (x→2) f(x), then lim (x→2) {f(x) − 4|x − 2}.
~ gr; -1,4,-4,12; P1,0,0; P4,-4; p2,4; x2; y4
+ 양쪽의 극한이 모두 4이므로 lim f(x) = 4 // Both sides approach 4, so lim f(x) = 4
+ 4x − 8 ≤ f(x) − 4 ≤ x^2 − 4
+ x > 2이면 4 ≤ {f(x) − 4|x − 2} ≤ x + 2 // For x > 2: 4 ≤ {f(x) − 4|x − 2} ≤ x + 2
+ x < 2이면 부등호가 뒤집혀 x + 2 ≤ {f(x) − 4|x − 2} ≤ 4 // For x < 2 the signs flip: x + 2 ≤ {f(x) − 4|x − 2} ≤ 4
+ 두 쪽 모두 4로 가므로 극한은 4 // Both sides approach 4, so the limit is 4
= 주차 요금 // Parking fees
R 주차 요금은 처음 1시간까지 4달러이고, 그 뒤로 1시간이 시작될 때마다 3달러씩 더합니다. 하루 최대는 16달러입니다. // Parking costs $4 for up to the first hour and $3 more for each further hour or part of an hour, to a daily maximum of $16.
~ gr; -0.4,6,-2,18; G0,4,1,4; G1,7,2,7; G2,10,3,10; G3,13,4,13; G4,16,5.8,16; x1; x2; x3; x4; y4; y16
?A 요금 C(t)의 t = 2에서 좌극한과 우극한을 구하세요. // Find the left and right limits of the fee C(t) at t = 2.
+ 1 < t ≤ 2이면 4 + 3 = 7 // For 1 < t ≤ 2: 4 + 3 = 7
+ 2 < t ≤ 3이면 4 + 6 = 10 // For 2 < t ≤ 3: 4 + 6 = 10
+ 좌극한 7, 우극한 10, 극한은 없음 // Left limit 7, right limit 10, so no limit
?T 0 < t < 24에서 C(t)가 연속이 아닌 t를 모두 찾고, 최대 요금이 없다면 불연속인 곳이 몇 군데인지 구하세요. // Find every t in 0 < t < 24 where C is not continuous. How many would there be without the daily maximum?
+ 4 + 3 × 4 = 16이므로 4시간을 넘으면 최대 // 4 + 3 × 4 = 16, so the maximum applies after 4 hours
+ t = 1, 2, 3, 4에서 불연속 // Not continuous at t = 1, 2, 3, 4
+ 그 뒤로는 16으로 일정해 연속 // After that it stays at 16, so it is continuous
+ 최대가 없으면 t = 1, 2, …, 23의 23군데 // Without the maximum: t = 1, 2, …, 23, which is 23 places
?C 손님의 불만을 줄이려고 요금을 연속함수로 바꾸려 합니다. 방법을 하나 제안하고 왜 연속인지 설명하세요. // To avoid complaints, the owner wants a continuous fee. Suggest one and explain why it is continuous.
+ 예: 분마다 요금을 매겨 시간에 비례하게 함 // For example, charge in proportion to the time
+ C(t) = 4t (4시간까지), 그 뒤 16 // C(t) = 4t up to 4 hours, then 16
+ t = 4에서 4 × 4 = 16으로 이어져 뛰는 곳이 없음 // At t = 4, 4 × 4 = 16, so the pieces join with no jump
= 순간의 빠르기 // Speed at an instant
R 공이 떨어진 거리는 t초 뒤 s(t) = 5t^2 (m)입니다. // A falling ball has dropped s(t) = 5t^2 metres after t seconds.
?A 2초부터 2.1초까지, 2초부터 2.01초까지의 평균 속력을 구하세요. // Find the average speed from 2 s to 2.1 s and from 2 s to 2.01 s.
+ s(2) = 20, s(2.1) = 22.05, s(2.01) = 20.2005
+ 2.05 ÷ 0.1 = 20.5 m/s
+ 0.2005 ÷ 0.01 = 20.05 m/s
?T 2초일 때의 속력을 극한으로 정확히 구하고, 속력이 35 m/s가 되는 때를 구하세요. // Use a limit to find the exact speed at 2 s, and find when the speed is 35 m/s.
+ lim (h→0) {5(2 + h)^2 − 20|h}
+ {20h + 5h^2|h} = 20 + 5h → 20 m/s
+ t초일 때 lim (h→0) (10t + 5h) = 10t // At time t: lim (h→0) (10t + 5h) = 10t
+ 10t = 35에서 t = 3.5초 // 10t = 35 gives t = 3.5 s
?C h에 바로 0을 넣지 않고 극한을 쓰는 까닭을 설명하세요. // Explain why we use a limit instead of simply putting h = 0.
+ h = 0이면 {0|0}이 되어 계산할 수 없음 // At h = 0 the expression is {0|0}, which has no value
+ 0초 동안 간 거리는 0이라 속력을 정할 수 없음 // In 0 seconds the ball moves 0 m, which gives no speed
+ h를 0에 가까이 보내면 평균 속력이 한 값에 다가감 // As h approaches 0, the average speeds settle on one value
@h2u5
= 정의로 미분하기 // Differentiating from the definition
A f(x) = x^2 − 4x의 도함수를 극한의 정의로 구하고, 접선의 기울기가 6인 점을 찾으세요. // Use the limit definition to find the derivative of f(x) = x^2 − 4x, then find the point where the tangent has slope 6.
+ {(x + h)^2 − 4(x + h) − x^2 + 4x|h}
+ {2xh + h^2 − 4h|h} = 2x + h − 4
+ h → 0이면 f′(x) = 2x − 4 // As h → 0, f′(x) = 2x − 4
+ 2x − 4 = 6에서 x = 5, 점 (5, 5) // 2x − 4 = 6 gives x = 5: the point (5, 5)
= 곡선 밖의 점에서 그은 접선 // Tangents from an outside point
A 점 (1, −3)에서 곡선 y = x^2에 그은 두 접선의 식을 구하세요. // Find the two tangents to y = x^2 that pass through (1, −3).
~ gr; -3,5,-5,10; P1,0,0; P6,-9; P-2,-1; p1,-3; p3,9; p-1,1
+ 접점을 (a, a^2)이라 하면 y = 2ax − a^2 // At the point (a, a^2) the tangent is y = 2ax − a^2
+ −3 = 2a − a^2
+ a^2 − 2a − 3 = 0, a = 3 또는 −1 // a^2 − 2a − 3 = 0, so a = 3 or −1
+ y = 6x − 9, y = −2x − 1
= f′(x) = 0이면 극값일까 // Does f′(x) = 0 mean an extreme value?
C “f′(a) = 0이면 x = a에서 극값을 갖는다.”가 틀렸음을 y = x^3으로 보이고, 극값인지 판단하는 바른 방법을 설명하세요. // Use y = x^3 to show that “if f′(a) = 0 then f has an extreme value at a” is false. Explain how to decide correctly.
~ gr; -2,2,-5,5; P1,0,0,0; p0,0
+ y′ = 3x^2이고 x = 0에서 0 // y′ = 3x^2 is 0 at x = 0
+ 0의 왼쪽과 오른쪽에서 모두 양수라 계속 증가함 // It is positive on both sides, so the graph keeps rising
+ f′의 부호가 바뀌어야 극값 // An extreme value needs f′ to change sign
+ 양에서 음이면 극대, 음에서 양이면 극소 // Positive to negative is a maximum, negative to positive a minimum
= 구간에서의 최댓값 // Greatest and least on an interval
A f(x) = x^3 − 3x^2 − 9x + 4의 [−2, 4]에서의 최댓값과 최솟값을 구하세요. // Find the greatest and least values of f(x) = x^3 − 3x^2 − 9x + 4 on [−2, 4].
+ f′(x) = 3(x + 1)(x − 3)
+ f(−1) = 9, f(3) = −23
+ f(−2) = 2, f(4) = −16
+ 최댓값 9 (x = −1), 최솟값 −23 (x = 3) // Greatest 9 at x = −1, least −23 at x = 3
= 근의 개수 // How many solutions?
T 방정식 x^3 − 12x + k = 0이 서로 다른 세 실근을 갖는 k의 범위를 그래프로 구하고, 양의 근이 꼭 하나뿐이며 세 실근을 갖는 k의 범위도 구하세요. // Use a graph to find the values of k for which x^3 − 12x + k = 0 has three different real solutions. For which of these k is exactly one solution positive?
~ gr; -4.6,4.6,-22,22; P1,0,-12,0
+ x^3 − 12x = −k로 보고 y = x^3 − 12x와 y = −k의 교점을 셈 // Count where y = x^3 − 12x meets y = −k
+ 3x^2 − 12 = 0에서 극댓값 16 (x = −2), 극솟값 −16 (x = 2) // 3x^2 − 12 = 0 gives a maximum 16 at x = −2 and a minimum −16 at x = 2
+ −16 < −k < 16이므로 −16 < k < 16 // −16 < −k < 16, so −16 < k < 16
+ 양의 근이 하나이려면 −k ≥ 0, 곧 −16 < k ≤ 0 // Exactly one positive solution needs −k ≥ 0, that is −16 < k ≤ 0
= 미분가능과 연속 // Differentiable and continuous
C y = ∣x∣가 x = 0에서 연속이지만 미분가능하지 않은 까닭을 좌우의 기울기로 설명하고, 미분가능하면 연속인 까닭도 간단히 말하세요. // Use the slopes on each side to explain why y = ∣x∣ is continuous but not differentiable at x = 0. Briefly say why a differentiable function must be continuous.
~ gr; -3,3,-1,3; A1; p0,0
+ x → 0일 때 ∣x∣ → 0 = f(0)이므로 연속 // ∣x∣ → 0 = f(0) as x → 0, so it is continuous
+ 왼쪽 기울기 −1, 오른쪽 기울기 1로 다름 // The slope is −1 on the left and 1 on the right
+ 뾰족한 점에서는 접선이 하나로 정해지지 않음 // A corner has no single tangent
+ 미분가능하려면 f(a + h) − f(a)가 h와 함께 0으로 가야 하므로 연속 // For the derivative to exist, f(a + h) − f(a) must go to 0 with h, which is continuity
= 수직선 위의 움직임 // Motion on a line
A 점 P의 위치는 t초 뒤 x = t^3 − 6t^2 + 9t (m)입니다. 방향을 바꾸는 때와 위치, 가속도가 0인 때의 속도를 구하세요. // Point P is at x = t^3 − 6t^2 + 9t metres after t seconds. Find when and where it changes direction, and its velocity when the acceleration is 0.
+ v = 3t^2 − 12t + 9 = 3(t − 1)(t − 3)
+ t = 1에서 x = 4 m, t = 3에서 x = 0 m // At t = 1, x = 4 m; at t = 3, x = 0 m
+ a = 6t − 12 = 0에서 t = 2 // a = 6t − 12 = 0 gives t = 2
+ v = 12 − 24 + 9 = −3 m/s
= 원기둥 깡통 // Designing a can
T 겉넓이가 54π cm²인 뚜껑 있는 원기둥 가운데 부피가 가장 큰 것의 반지름, 높이, 부피를 구하고, 반지름과 높이의 관계를 말하세요. // Of all closed cylinders with surface area 54π cm², find the radius, height and volume of the one with the greatest volume. How are its radius and height related?
~ so; cyl; r; h
+ 2πr^2 + 2πrh = 54π에서 h = {27 − r^2|r} // 2πr^2 + 2πrh = 54π gives h = {27 − r^2|r}
+ V = πr^2 h = π(27r − r^3)
+ V′ = π(27 − 3r^2) = 0에서 r = 3 // V′ = π(27 − 3r^2) = 0 gives r = 3
+ r = 3 앞뒤로 V′이 양에서 음으로 바뀌므로 최대 // V′ changes from positive to negative at r = 3, so this is a maximum
+ h = 6 cm, V = 54π cm³, 높이가 반지름의 2배 // h = 6 cm and V = 54π cm³; the height is twice the radius
= 상점의 이익 // A shop’s profit
R 하루에 x개를 만들 때의 비용은 C(x) = x^3 − 6x^2 + 15x (달러)이고, 하나에 15달러를 받고 모두 팝니다. // Making x items a day costs C(x) = x^3 − 6x^2 + 15x dollars, and every item is sold for $15.
~ gr; -0.6,6.5,-12,100; P1,-6,15,0; P15,0; t3.2,66,15x; t4.3,30,C(x); p6,90
?A 이익 P(x)를 구하고, 이익이 가장 큰 x와 그때의 이익을 구하세요. // Find the profit P(x), and the x that makes it greatest, with that profit.
+ P(x) = 15x − C(x) = −x^3 + 6x^2
+ P′(x) = −3x(x − 4)
+ x = 4에서 최대, P(4) = 32달러 // Greatest at x = 4, with P(4) = 32 dollars
?T 정부가 하나마다 9달러의 세금을 매기면 이익이 가장 큰 x와 이익은 어떻게 될까요? // If a tax of $9 per item is added, what x gives the greatest profit, and what is the profit?
+ Q(x) = −x^3 + 6x^2 − 9x
+ Q′(x) = −3(x − 1)(x − 3)
+ Q(3) = −27 + 54 − 27 = 0
+ 가장 잘해도 이익이 0달러, x = 3 또는 만들지 않음 // At best the profit is $0, at x = 3 or by making nothing
?C 이익이 가장 클 때 하나를 더 만드는 비용 C′(x)가 판매가와 같은 까닭을 설명하세요. // Explain why, at the greatest profit, the cost of making one more, C′(x), equals the selling price.
+ P′(x) = 15 − C′(x) = 0이면 C′(x) = 15 // P′(x) = 15 − C′(x) = 0 means C′(x) = 15
+ C′(x) < 15이면 하나 더 만들수록 이익이 늘어남 // If C′(x) < 15, making one more adds profit
+ C′(x) > 15이면 더 만들수록 손해이므로 같아지는 곳에서 멈춤 // If C′(x) > 15, one more loses money, so stop where they are equal
= 물통에 차는 물 // Filling a tank
R 물통의 물의 양은 t분 뒤 V(t) = −t^3 + 9t^2 (L)입니다. (0 ≤ t ≤ 6) // The water in a tank after t minutes is V(t) = −t^3 + 9t^2 litres for 0 ≤ t ≤ 6.
?A t = 2일 때 물이 들어가는 빠르기와, 처음 6분 동안의 평균 빠르기를 구하세요. // Find the rate at which water enters at t = 2, and the average rate over the first 6 minutes.
+ V′(t) = −3t^2 + 18t
+ V′(2) = −12 + 36 = 24 L/min
+ V(6) ÷ 6 = 108 ÷ 6 = 18 L/min
?T 물이 가장 빠르게 들어가는 때와 그 빠르기를 구하고, 빠르기가 평균과 같아지는 때를 모두 구하세요. // Find when water enters fastest and that rate. Find every time when the rate equals the average.
+ V′(t) = −3(t − 3)^2 + 27
+ t = 3분에 27 L/min으로 가장 빠름 // Fastest at t = 3 min, 27 L/min
+ −3t^2 + 18t = 18에서 t^2 − 6t + 6 = 0 // −3t^2 + 18t = 18 gives t^2 − 6t + 6 = 0
+ t = 3 ± √(3), 약 1.3분과 4.7분 // t = 3 ± √(3), about 1.3 and 4.7 minutes
?C 6분을 넘으면 이 식을 쓸 수 없는 까닭을 V′(t)의 부호로 설명하세요. // Use the sign of V′(t) to explain why the formula cannot be used after 6 minutes.
+ V′(6) = 0이고 t > 6이면 V′(t) < 0 // V′(6) = 0, and V′(t) < 0 for t > 6
+ 물을 붓고 있는데 양이 줄어든다는 뜻이 됨 // That would mean the water decreases while it is being poured in
+ 그래서 0 ≤ t ≤ 6에서만 맞음 // So it fits only 0 ≤ t ≤ 6
@h2u6
= 부정적분과 초기 조건 // Finding a function from its slope
A f′(x) = 6x^2 − 4x + 3이고 f(1) = 5일 때 f(x)를 구하고 f(−1)을 구하세요. // Given f′(x) = 6x^2 − 4x + 3 and f(1) = 5, find f(x) and f(−1).
+ f(x) = 2x^3 − 2x^2 + 3x + C
+ 2 − 2 + 3 + C = 5에서 C = 2 // 2 − 2 + 3 + C = 5 gives C = 2
+ f(x) = 2x^3 − 2x^2 + 3x + 2
+ f(−1) = −2 − 2 − 3 + 2 = −5
= 우함수와 기함수 // Even and odd functions
A ∫[−2, 2] (x^5 − 3x^3 + 6x^2 + x − 1) dx를 대칭을 써서 구하세요. // Use symmetry to evaluate ∫[−2, 2] (x^5 − 3x^3 + 6x^2 + x − 1) dx.
+ 홀수 차수의 항은 −2에서 2까지 적분하면 0 // Odd powers integrate to 0 from −2 to 2
+ 2∫[0, 2] (6x^2 − 1) dx
+ 2(16 − 2) = 28
= 넓이와 정적분 // Area and the definite integral
C ∫[0, 4] (x − 2) dx = 0인데 그래프와 x축 사이의 넓이는 0이 아닙니다. 까닭을 설명하고 넓이를 구하세요. // ∫[0, 4] (x − 2) dx = 0, but the area between the graph and the x-axis is not 0. Explain why, and find the area.
~ gr; -0.6,5,-3,3; D0,2|P1,-2; D2,4|P1,-2; P1,-2; x2; x4
+ x축 아래의 부분은 음수로 더해짐 // Parts below the x-axis are counted as negative
+ 0에서 2까지 −2, 2에서 4까지 2가 지워짐 // The −2 from 0 to 2 cancels the 2 from 2 to 4
+ 넓이는 부호를 바꾸어 더해야 함 // For area, the negative part must change sign
+ 2 + 2 = 4
= 두 곡선 사이의 넓이 // Area between two curves
A y = x^2 − 4x + 5와 y = −x^2 + 2x + 5로 둘러싸인 넓이를 구하세요. // Find the area enclosed by y = x^2 − 4x + 5 and y = −x^2 + 2x + 5.
~ gr; -1,4,-1,8; D0,3|P-1,2,5|P1,-4,5; P1,-4,5; P-1,2,5; p0,5; p3,2
+ x^2 − 4x + 5 = −x^2 + 2x + 5에서 2x(x − 3) = 0 // x^2 − 4x + 5 = −x^2 + 2x + 5 gives 2x(x − 3) = 0
+ 0과 3 사이에서 둘째 곡선이 위 // Between 0 and 3 the second curve is on top
+ ∫[0, 3] (−2x^2 + 6x) dx
+ −18 + 27 = 9
= 정적분으로 정의된 함수 // A function defined by an integral
T ∫[1, x] f(t) dt = x^3 + ax^2 − 5x + 2가 모든 x에 대해 성립할 때 a와 f(x)를 구하고, f(x)의 최솟값을 구하세요. // The equation ∫[1, x] f(t) dt = x^3 + ax^2 − 5x + 2 holds for every x. Find a and f(x), and the least value of f(x).
+ x = 1을 넣으면 왼쪽은 0: 1 + a − 5 + 2 = 0 // At x = 1 the left side is 0: 1 + a − 5 + 2 = 0
+ a = 2
+ 양변을 미분하면 f(x) = 3x^2 + 4x − 5 // Differentiate both sides: f(x) = 3x^2 + 4x − 5
+ 3(x + {2|3})^2 − {19|3}, 최솟값 −{19|3} // 3(x + {2|3})^2 − {19|3}, so the least value is −{19|3}
= 미분과 적분의 관계 // Derivatives and integrals undo each other
C 넓이 함수 S(x) = ∫[a, x] f(t) dt를 미분하면 f(x)가 되는 까닭을, x가 조금 늘 때 생기는 얇은 띠로 설명하세요. // Use the thin strip added when x increases a little to explain why the derivative of S(x) = ∫[a, x] f(t) dt is f(x).
+ x가 h만큼 늘면 넓이는 폭 h인 얇은 띠만큼 늘어남 // When x grows by h, the area grows by a thin strip of width h
+ 띠의 높이는 거의 f(x)이므로 S(x + h) − S(x) ≈ f(x) × h // The strip is about f(x) high, so S(x + h) − S(x) ≈ f(x) × h
+ h로 나누면 거의 f(x) // Dividing by h gives about f(x)
+ h → 0이면 정확히 f(x), 곧 S′(x) = f(x) // As h → 0 this becomes exact: S′(x) = f(x)
= 속도와 거리 // Velocity and distance
A 자동차가 v(t) = 12t − 3t^2 (m/s)으로 움직이다가 멈춥니다. 멈추는 때와 그때까지 간 거리를 구하고, 가장 빠른 때의 속도를 구하세요. // A car moves with v(t) = 12t − 3t^2 (m/s) until it stops. Find when it stops, how far it travels, and its greatest speed.
+ 3t(4 − t) = 0에서 t = 4초 // 3t(4 − t) = 0 gives t = 4 s
+ ∫[0, 4] (12t − 3t^2) dt = 96 − 64 = 32 m
+ v′(t) = 12 − 6t = 0에서 t = 2 // v′(t) = 12 − 6t = 0 gives t = 2
+ v(2) = 12 m/s
= 넓이를 이등분하기 // Halving an area
T 포물선 y = 6x − x^2과 x축으로 둘러싸인 넓이를 직선 y = mx가 이등분할 때, 6 − m의 값을 세제곱근으로 나타내세요. // The line y = mx halves the area between y = 6x − x^2 and the x-axis. Write 6 − m as a cube root.
~ gr; -1,7,-1,10; P-1,6,0; P1.238,0; p0,0; p6,0; p4.762,5.895; x6
+ 전체 넓이 ∫[0, 6] (6x − x^2) dx = 108 − 72 = 36 // Whole area: ∫[0, 6] (6x − x^2) dx = 108 − 72 = 36
+ 직선과 곡선은 x = 0과 x = 6 − m에서 만남 // The line meets the curve at x = 0 and x = 6 − m
+ 둘 사이의 넓이 {(6 − m)^3|6} // The area between them is {(6 − m)^3|6}
+ {(6 − m)^3|6} = 18에서 (6 − m)^3 = 108 // {(6 − m)^3|6} = 18 gives (6 − m)^3 = 108
+ 6 − m = ³√(108), 약 4.76 // 6 − m = ³√(108), about 4.76
= 아치문의 넓이 // Area of an archway
R 아치문은 폭 6 m, 가운데 높이 4.5 m인 포물선 모양입니다. // An archway is a parabola 6 m wide and 4.5 m high in the middle.
~ gr; -4,4,-0.8,5.2; J-3,3|P-0.5,0,4.5; p-3,0; p3,0; p0,4.5; x-3; x3; y4.5
?A 바닥의 가운데를 원점으로 하여 식을 구하고, 문의 넓이를 구하세요. // With the origin at the middle of the ground, find the equation of the arch and its area.
+ y = −{1|2}x^2 + 4.5
+ 2∫[0, 3] (−{1|2}x^2 + 4.5) dx
+ 2(−4.5 + 13.5) = 18 m²
?T 문 안에 높이 2.5 m인 직사각형 유리문을 가장 넓게 달고 나머지는 벽돌로 채웁니다. 벽돌로 채울 넓이를 구하세요. // The widest possible rectangular glass door 2.5 m high is fitted in the arch, and the rest is bricked in. Find the area of brick.
+ 2.5 = −{1|2}x^2 + 4.5에서 x = ±2 // 2.5 = −{1|2}x^2 + 4.5 gives x = ±2
+ 유리문은 폭 4 m, 높이 2.5 m // The door is 4 m wide and 2.5 m high
+ 4 × 2.5 = 10 m²
+ 18 − 10 = 8 m²
?C 아치의 넓이가 폭 × 높이의 {2|3}임을 확인하고, 직사각형을 잘게 나누어 더하는 방법과 적분이 어떻게 이어지는지 설명하세요. // Check that the arch has {2|3} of the area of the width-by-height rectangle, and explain how adding thin rectangles leads to the integral.
+ 6 × 4.5 = 27이고 {2|3} × 27 = 18 // 6 × 4.5 = 27, and {2|3} × 27 = 18
+ 폭을 잘게 나누어 높이 × 폭을 모두 더하면 넓이의 어림값 // Splitting the width into thin strips and adding height × width estimates the area
+ 나누는 수를 끝없이 늘린 극한이 정적분 // The limit as the strips become infinitely thin is the definite integral
= 두 달리기 선수 // Two runners
R 두 사람이 같은 곳에서 동시에 출발합니다. 속도는 A가 v = 2t, B가 v = 6 − {1|2}t (m/s)입니다. (0 ≤ t ≤ 8) // Two runners start together. Their velocities are v = 2t for A and v = 6 − {1|2}t for B (m/s), for 0 ≤ t ≤ 8.
~ gr; -0.6,8.6,-1.5,17; G0,0,8,16; G0,6,8,2; t6,13.4,A; t7,4.4,B; p2.4,4.8; x2; x4; x6; x8; y6
?A 4초 동안 두 사람이 간 거리를 구하세요. // Find how far each runner goes in 4 s.
+ A: ∫[0, 4] 2t dt = 16 m
+ B: ∫[0, 4] (6 − {1|2}t) dt = 24 − 4 = 20 m
+ B가 4 m 앞섬 // B is 4 m ahead
?T A가 B를 따라잡는 때를 구하고, 그전에 두 사람이 가장 멀리 떨어진 때와 거리를 구하세요. // Find when A catches B. Before that, when are they farthest apart, and by how much?
+ t^2 = 6t − {1|4}t^2에서 {5|4}t^2 = 6t // t^2 = 6t − {1|4}t^2 gives {5|4}t^2 = 6t
+ t = 4.8초 // t = 4.8 s
+ 속도가 같아지는 2t = 6 − {1|2}t에서 t = 2.4초에 가장 멂 // They are farthest apart when 2t = 6 − {1|2}t, at t = 2.4 s
+ 6 × 2.4 − {5|4} × 2.4^2 = 7.2 m
?C 두 속도 그래프가 만나는 순간과 따라잡는 순간이 다른 까닭을 넓이로 설명하세요. // Use areas to explain why the moment the velocity graphs cross is not the moment A catches B.
+ 그래프가 만나는 때는 빠르기가 같을 뿐 // When the graphs cross, only their speeds are equal
+ 간 거리는 그래프 아래의 넓이 // Distance is the area under each graph
+ 앞에서 뒤진 넓이만큼 뒤에서 A가 더 벌어야 따라잡음 // A must gain back afterwards the area it lost before
`);
