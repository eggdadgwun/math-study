/* 고2 응용 카드. 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.h2u1 = `
# 세균이 천 배가 되는 데 걸리는 시간 // How long until there are 1000 times as many?
@ gr; -1.5,13,-150,1900; E1.2599,0,100; p3,200; p6,400; p9,800; x3; x6; x9; y200; y400; y800 :: 가로는 시간, 세로는 세균 수. 3시간마다 2배 // Across: hours. Up: bacteria. They double every 3 hours
k 6,2,1
~ 도시락에 세균 100마리가 있어요. 따뜻한 곳에 두면 3시간마다 2배가 돼요. 100000마리가 넘으면 배탈이 나요. (log 2 = 0.3010) // A lunch box holds 100 bacteria. In a warm place they double every 3 hours. Above 100000 it makes you ill. (log 2 = 0.3010)
? 몇 시간 뒤에 100000마리가 될까요? // After how many hours are there 100000?
- t시간 뒤의 수를 지수로 쓴다 // Write the number after t hours as a power
- 양변에 상용로그를 취한다 // Take common logs of both sides
> N = 100 × 2^(t/3) :: t시간 동안 {t|3} 번 2배가 된다 // It doubles {t|3} times in t hours
> 2^(t/3) = 1000
> {t|3} log 2 = 3 :: log 1000 = 3
> t = {9|0.3010} ≈ 29.9 :: 약 30시간 // About 30 hours
^ 2^10 = 1024 ≈ 1000 이니 10번 2배, 곧 30시간 // 2^10 = 1024 ≈ 1000, so 10 doublings, 30 hours
? 카페인은 5시간마다 몸속에 남은 양이 절반이 돼요. 200 mg을 마시면 15시간 뒤에 몇 mg이 남을까요? // Caffeine in the body halves every 5 hours. After drinking 200 mg, how much is left 15 hours later?
> 200 × ({1|2})^(15/5) = 200 × {1|8} = 25 (mg)
? 피아노는 반음 올라갈 때마다 진동수가 똑같은 배수로 커지고, 12번 올라가면 2배가 돼요. 440 Hz인 '라'에서 반음 3개를 올린 음의 진동수는 얼마일까요? // On a piano each semitone multiplies the frequency by the same number, and 12 of them double it. What is the frequency 3 semitones above A, 440 Hz?
> r^12 = 2 → r = 2^(1/12) :: 12제곱근 // The 12th root of 2
> 440 × 2^(3/12) = 440 × 2^(1/4) ≈ 523 (Hz) :: 높은 '도' // The C above
! 3시간에 2배이니 30시간이면 20배 :: 더하는 것이 아니라 곱해진다. 2^10 배이다 // Doubling in 3 h means 20 times in 30 h :: It multiplies, not adds: 2^10 times
* 지수에 있는 미지수는 로그로 꺼낸다. // To free an unknown from an exponent, take logs.
---
: 여름날 도시락을 가방에 넣어 두면 왜 위험할까요? 세균은 더하기가 아니라 곱하기로 늘어나거든요. // Why is a lunch box risky on a hot day? Because bacteria grow by multiplying, not adding.
$ 100 → 200 → 400 → 800 :: 3시간마다 두 배. 처음에는 별거 아닌 것 같죠? // Doubling every 3 hours. It does not look like much at first, does it?
$ N = 100 × 2^(t/3) :: t시간 동안 두 배가 되는 횟수는 t 나누기 3번이에요. // In t hours it doubles t over 3 times.
? 1000배가 되려면 2를 몇 번 곱해야 할까요? 지수에 있는 t를 어떻게 꺼낼까요? // How many doublings make 1000 times? How do we get t out of the exponent?
$ {t|3} × 0.3010 = 3 :: 로그를 취하면 지수가 앞으로 내려와요. 로그는 지수를 꺼내는 집게예요! // Take logs and the exponent drops to the front. A log is a pair of tongs for exponents!
$ t ≈ 29.9 :: 약 30시간. 2를 열 번 곱하면 1024니까 어림셈으로도 맞네요. // About 30 hours. Ten doublings make 1024, so the rough check agrees.
: 처음 15시간 동안은 겨우 32배인데, 다음 15시간 동안 다시 32배. 그래서 갑자기 위험해져요. // In the first 15 hours it is 32 times, and in the next 15 another 32 times. That is why danger comes suddenly.
: 카페인이 줄어드는 것도, 피아노의 음도 똑같이 곱하기의 세계예요. 냉장고에 넣는 것, 잊지 마세요! // Caffeine fading and piano notes live in the same multiplying world. And do not forget the fridge!
# 규모 7은 규모 5보다 얼마나 셀까? // How much stronger is magnitude 7 than 5?
@ tb; 규모//magnitude,5,6,7/에너지//energy,1배//1×,32배//32×,1000배//1000× :: 규모가 1 커질 때마다 약 32배 // Each extra 1 means about 32 times the energy
k 2,3
~ 지진의 규모 M과 에너지 E(줄) 사이에는 log E = 4.8 + 1.5M 이라는 관계가 있어요. // The magnitude M of an earthquake and its energy E in joules satisfy log E = 4.8 + 1.5M.
? 규모 7인 지진의 에너지는 규모 5인 지진의 몇 배일까요? // How many times the energy of a magnitude 5 quake has one of magnitude 7?
- 두 식을 쓰고 뺀다 // Write both equations and subtract
- 로그의 뺄셈을 나눗셈으로 바꾼다 // Turn the difference of logs into a quotient
> log E₇ − log E₅ = 1.5 × (7 − 5) = 3 :: 4.8은 지워진다 // 4.8 cancels
> log {E₇|E₅} = 3 :: 로그의 차는 몫의 로그 // A difference of logs is the log of the quotient
> {E₇|E₅} = 10^3 = 1000 :: 1000배 // 1000 times
^ 규모가 1 커지면 10^1.5 ≈ 31.6배, 두 번이면 1000배 // One step is 10^1.5 ≈ 31.6 times, two steps 1000 times
? 산성도는 pH = −log [H] 예요. pH 2인 레몬즙은 pH 5인 커피보다 수소 이온 농도 [H]가 몇 배일까요? // Acidity is pH = −log [H]. How many times the hydrogen ion concentration [H] of coffee (pH 5) has lemon juice (pH 2)?
> 10^(−2) ÷ 10^(−5) = 10^3 = 1000
? 소리의 크기는 10 log {I|I₀} 데시벨이에요. 똑같은 스피커를 하나에서 두 개로 늘리면 몇 데시벨 커질까요? (log 2 = 0.3010) // Loudness is 10 log {I|I₀} decibels. How many decibels do you gain by going from one speaker to two identical ones? (log 2 = 0.3010)
> 10 log {2I|I₀} − 10 log {I|I₀} = 10 log 2 :: 세기 I가 2배 // The intensity I doubles
> ≈ 3 :: 약 3데시벨만 커진다 // Only about 3 decibels
! 7 − 5 = 2 이므로 2배 세다 :: 규모는 로그이다. 차가 2이면 10^3 배이다 // 7 − 5 = 2, so twice as strong :: Magnitude is a log. A difference of 2 means 10^3 times
* 로그 눈금에서 더하기는 실제로는 곱하기이다. // On a log scale, adding means multiplying.
---
: 뉴스에서 규모 5와 규모 7이라고 하면 비슷해 보여요. 하지만 하나는 찻잔이 흔들리는 정도, 하나는 도시가 무너지는 정도예요. // Magnitude 5 and 7 sound alike in the news. But one rattles cups and the other can flatten a city.
$ log E = 4.8 + 1.5M :: 에너지에 로그를 씌운 것이 규모와 직선 관계예요. // The log of the energy is a straight line in the magnitude.
? 두 지진을 비교하려면 두 식을 더할까요, 뺄까요? // To compare two quakes, do we add or subtract the equations?
$ log E₇ − log E₅ = 1.5 × 2 = 3 :: 빼면 4.8이 사라지고 3만 남아요. // Subtract. The 4.8 disappears and only 3 is left.
$ log {E₇|E₅} = 3 :: 로그의 뺄셈은 나눗셈이죠. 몇 배인지가 바로 나타났어요. // Subtracting logs means dividing, and "how many times" is exactly what we want.
$ 10^3 = 1000 :: 로그가 3이면 10의 세제곱, 천 배! 규모 2 차이가 이렇게 커요. // A log of 3 means 10 cubed: a thousand times! That is what 2 steps of magnitude mean.
: 왜 이런 눈금을 쓸까요? 작은 지진과 큰 지진은 에너지가 수조 배나 달라서, 그냥 쓰면 숫자가 너무 길어지거든요. // Why use such a scale? Small and large quakes differ by trillions of times. The plain numbers would be too long.
: 레몬의 신맛도 소리의 크기도 모두 로그 눈금이에요. 숫자가 조금만 달라도 속지 마세요! // Sourness and loudness use log scales too. Do not be fooled by a small difference in the numbers!
# 종이를 접어 달까지 // Folding paper to the moon
@ tb; 번//folds,0,10,20,42/두께//height,0.1 mm,10 cm,105 m,달//moon :: 한 번 접을 때마다 두께가 2배 // The thickness doubles with every fold
k 6,3,4
~ 두께가 0.1 mm인 종이를 반으로 접고 또 접어요. 달까지의 거리는 약 3.8 × 10^11 mm예요. (log 2 = 0.3010, log 3.8 = 0.58) // A sheet 0.1 mm thick is folded in half again and again. The moon is about 3.8 × 10^11 mm away. (log 2 = 0.3010, log 3.8 = 0.58)
? 끝없이 접을 수 있다면 몇 번 접어야 두께가 달까지 닿을까요? // If you could keep folding, how many folds would reach the moon?
- n번 접은 두께를 식으로 쓴다 // Write the thickness after n folds
- 부등식에 상용로그를 취한다 // Take logs in the inequality
> 0.1 × 2^n ≥ 3.8 × 10^11
> 2^n ≥ 3.8 × 10^12
> 0.3010n ≥ 12 + 0.58 = 12.58 :: 밑이 10 > 1 이므로 부등호의 방향은 그대로 // The base 10 > 1 keeps the direction
> n ≥ 41.8 → 42 :: 42번 // 42 folds
^ 2^42 ≈ 4.4 × 10^12, 두께는 약 44만 km // 2^42 ≈ 4.4 × 10^12, about 440000 km
? 2^100 은 몇 자리 수일까요? // How many digits has 2^100?
> 100 × 0.3010 = 30.10 :: 10^30 보다 크고 10^31 보다 작다 // Between 10^30 and 10^31
> 31 :: 31자리 // 31 digits
? 해마다 5%씩 이자가 붙는 통장의 돈이 2배가 넘으려면 몇 년이 걸릴까요? (log 1.05 = 0.0212) // Savings earn 5% a year. How many years until the money has more than doubled? (log 1.05 = 0.0212)
> 1.05^n > 2 → n > {log 2|log 1.05} :: 밑 변환 공식으로 log_1.05 2 와 같다 // The same as log_1.05 2 by change of base
> ≈ 14.2 → 15 :: 15년 // 15 years
! 42번 접으면 두께는 42 × 2배이다 :: 접을 때마다 2배이므로 2^42 배이다 // 42 folds make it 42 × 2 times as thick :: It doubles each time: 2^42 times
* 아주 큰 수의 크기는 로그로 잰다. // Measure enormous numbers with logs.
---
: 종이 한 장을 접어서 달까지 간다? 농담 같지만 수학은 가능하다고 말해요. 몇 번이면 될까요? // Reach the moon by folding paper? It sounds like a joke, but the mathematics says yes. How many folds?
? 천 번? 만 번? 한번 짐작해 보세요. // A thousand? A million? Take a guess.
$ 0.1 → 0.2 → 0.4 → … :: 접을 때마다 두 배. 10번이면 10센티미터, 20번이면 벌써 아파트 35층 높이예요. // It doubles each time. After 10 folds, 10 centimetres. After 20, a 35-storey building.
$ 0.1 × 2^n ≥ 3.8 × 10^11 :: 달까지의 거리를 밀리미터로 쓰면 이런 부등식이 돼요. // With the distance to the moon in millimetres, we get this inequality.
$ 0.3010n ≥ 12.58 :: 로그를 취하면 어마어마한 수가 12.58로 얌전해져요. // Take logs and the monstrous number becomes a tame 12.58.
$ n ≥ 41.8 :: 나누면 41.8. 그래서 42번이면 충분해요! // Divide: 41.8. So 42 folds are enough!
: 진짜로는 일고여덟 번만 접어도 손으로는 더 못 접어요. 두께가 두 배씩 늘어나니까요. 직접 해 보세요! // In real life you can hardly fold more than seven or eight times, because it thickens so fast. Try it!
$ n > {log 2|log 1.05} :: 돈이 불어나는 것도 같은 식이에요. 5퍼센트씩이면 15년에 두 배가 넘죠. // Money grows by the same formula. At 5 percent it more than doubles in 15 years.
`;

  W.h2u2 = `
# 대관람차에서 본 높이 // Height on a Ferris wheel
@ gr; -1,13,-7,52; C-20,0.5236,25; Y35; x4; x8; x12; y5; y35; y45 :: 가로는 시간(분), 세로는 높이(m) // Across: minutes. Up: height (m)
k 5,1
~ 대관람차의 반지름은 20 m, 중심의 높이는 25 m예요. 한 바퀴 도는 데 12분이 걸리고, 가장 낮은 곳에서 타요. // A Ferris wheel has radius 20 m and its centre is 25 m high. One turn takes 12 minutes, and you get on at the bottom.
? t분 뒤의 높이를 식으로 쓰고, 4분 뒤의 높이를 구하세요. // Write the height after t minutes, and find it after 4 minutes.
- 1분에 도는 각을 라디안으로 구한다 // Find the angle per minute in radians
- 가장 낮은 곳에서 시작하므로 −cos을 쓴다 // Starting at the bottom, use −cos
> 2π ÷ 12 = {π|6} :: 1분에 도는 각 // The angle turned each minute
> h = 25 − 20 cos {πt|6} :: 중심 − 반지름 × cos // Centre − radius × cos
> t = 4: cos {2π|3} = −{1|2}
> h = 25 + 10 = 35 (m)
^ t = 0 이면 5 m, t = 6 이면 45 m // At t = 0 it is 5 m, at t = 6 it is 45 m
? 어떤 항구의 물 깊이는 자정부터 t시간 뒤에 (3 sin {πt|6} + 5) m예요. 가장 깊은 때의 깊이와 처음으로 가장 깊어지는 시각은 언제일까요? // The water in a harbour is (3 sin {πt|6} + 5) m deep t hours after midnight. How deep does it get, and when does that first happen?
> 3 + 5 = 8 (m) :: sin의 최댓값은 1 // The greatest value of sin is 1
> {πt|6} = {π|2} → t = 3 :: 새벽 3시 // 3 a.m.
? 한 바퀴 도는 동안 높이가 35 m보다 높은 시간은 몇 분일까요? // During one turn, for how many minutes are you higher than 35 m?
> cos {πt|6} < −{1|2} :: 25 − 20 cos {πt|6} > 35
> {2π|3} < {πt|6} < {4π|3} → 4 < t < 8 :: 4분 동안 // For 4 minutes
! h = 25 + 20 sin {πt|6} :: t = 0 일 때 25 m가 된다. 가장 낮은 곳에서 탔으니 5 m여야 한다 // h = 25 + 20 sin {πt|6} :: That starts at 25 m. You get on at the bottom, 5 m
* 가운데 높이, 흔들리는 폭, 주기, 출발점. 넷이면 식이 완성된다. // Middle, swing, period, start: four facts give the formula.
---
: 대관람차를 타면 천천히 올라가다가, 옆에서는 빨리 올라가고, 꼭대기에서는 다시 천천히 움직여요. 이 움직임을 식으로 쓸 수 있을까요? // On a Ferris wheel you rise slowly, then quickly at the side, then slowly at the top. Can a formula describe that?
$ 25 ± 20 :: 중심의 높이가 25, 반지름이 20. 그러니 5미터에서 45미터 사이를 오르내려요. // The centre is at 25 and the radius is 20, so you move between 5 and 45 metres.
$ 2π ÷ 12 = {π|6} :: 12분에 한 바퀴, 2파이. 1분에는 6분의 파이만큼 돌아요. // One turn, 2 pi, in 12 minutes. So pi over 6 each minute.
? 사인을 쓸까요, 코사인을 쓸까요? 탈 때 어디에 있었는지 생각해 보세요. // Sine or cosine? Think about where you get on.
$ −cos 0 = −1 :: 가장 낮은 곳에서 출발하죠. 코사인은 1에서 시작하니까, 앞에 마이너스를 붙이면 가장 낮은 곳에서 시작해요. // You start at the bottom. Cosine starts at 1, so put a minus in front and it starts at the lowest point.
$ h = 25 − 20 cos {πt|6} :: 이렇게 완성! 0을 넣으면 정말 5미터가 나와요. // There it is! Put in 0 and you really get 5 metres.
$ 25 − 20 × (−{1|2}) = 35 :: 4분 뒤에는 3분의 2파이, 코사인은 마이너스 2분의 1. 그래서 35미터예요. // After 4 minutes the angle is 2 pi over 3, cosine minus a half. So 35 metres.
: 밀물과 썰물, 낮의 길이, 심장 박동. 되풀이되는 것은 모두 이 식으로 그릴 수 있어요. // Tides, daylight, heartbeats: anything that repeats can be drawn with this formula.
# 호수를 가로지르는 거리 // The distance across a lake
@ tri; ; 60°; ; 8; ?; 5 :: 호숫가의 두 점까지의 거리와 그 사이의 각 // Distances to two points on the shore, and the angle between them
k 6
~ 호수 양쪽의 두 점 A, B는 직접 잴 수 없어요. 한 점 C에서 재니 CA = 5 km, CB = 8 km, 그 사이의 각은 60°였어요. // You cannot measure straight across a lake from A to B. From a point C, CA = 5 km, CB = 8 km and the angle between them is 60°.
? A에서 B까지의 거리는 몇 km일까요? // How far is it from A to B?
- 두 변과 끼인각을 알면 코사인법칙 // Two sides and the angle between: cosine law
- 제곱근을 구한다 // Take the square root
> AB^2 = 5^2 + 8^2 − 2 × 5 × 8 × cos 60°
> = 25 + 64 − 40 = 49 :: cos 60° = {1|2}
> AB = 7 (km)
^ 두 변의 차 3과 합 13 사이에 있어요. // It lies between 8 − 5 = 3 and 8 + 5 = 13.
? 바닷가의 두 관측소 A, B는 100 m 떨어져 있어요. 배 C를 본 각이 ∠A = 45°, ∠B = 75°일 때 BC는 약 몇 m일까요? // Two lookouts A and B are 100 m apart. They see a boat C with ∠A = 45° and ∠B = 75°. About how long is BC?
> ∠C = 60°
> {BC|sin 45°} = {100|sin 60°} :: 한 변과 두 각이면 사인법칙 // One side and two angles: sine law
> BC = 100 × {√(2)|√(3)} ≈ 81.6 (m)
? 세 변이 3 m, 5 m, 7 m인 삼각형 모양 화단에서 가장 큰 각은 몇 도일까요? // A triangular flower bed has sides 3 m, 5 m and 7 m. What is its largest angle?
> cos θ = {9 + 25 − 49|2 × 3 × 5} = −{1|2} :: 가장 긴 변 7의 대각 // The angle facing the longest side, 7
> θ = 120° :: 음수이므로 둔각 // Negative, so obtuse
! AB^2 = 5^2 + 8^2 = 89 :: 직각이 아니므로 2ab cos C를 빼야 한다 // AB^2 = 5^2 + 8^2 = 89 :: It is not a right angle, so subtract 2ab cos C
* 두 변과 끼인각, 세 변은 코사인법칙. 두 각이 있으면 사인법칙. // Two sides with the angle between, or three sides: cosine law. Two angles: sine law.
---
: 호수 위에 다리를 놓으려고 해요. 길이를 알아야 하는데, 물 위에 줄자를 띄울 수는 없죠. // We plan a bridge over a lake. We need its length, but a tape measure will not float.
$ 5, 8, 60° :: 땅 위의 한 점에서 양쪽까지의 거리와 그 사이의 각은 잴 수 있어요. // From one point on land we can measure both distances and the angle between them.
? 직각이라면 피타고라스 정리를 쓸 텐데, 지금은 60도예요. 어떻게 하죠? // If it were a right angle we would use Pythagoras. But it is 60 degrees. What now?
$ c^2 = a^2 + b^2 − 2ab cos C :: 피타고라스 정리를 고쳐 쓴 것이 코사인법칙이에요. 각이 직각에서 벗어난 만큼 빼 주는 거죠. // The cosine law is Pythagoras with a correction for not being a right angle.
$ 25 + 64 − 40 = 49 :: 60도의 코사인은 2분의 1. 빼 줄 값은 40이에요. // The cosine of 60 is one half, so the correction is 40.
$ 7 :: 49의 제곱근은 7. 다리의 길이는 7킬로미터! // The root of 49 is 7. The bridge must be 7 kilometres!
$ cos 90° = 0 :: 각이 90도라면 코사인이 0이 되어 피타고라스 정리로 돌아와요. 신기하죠? // At 90 degrees cosine is 0 and it turns back into Pythagoras. Neat, isn't it?
: 한 변과 두 각을 알 때는 사인법칙이 더 편해요. 무엇을 아는지 먼저 적고 법칙을 고르세요. // With one side and two angles, the sine law is easier. List what you know, then choose the law.
# 막대 그림자로 지구 둘레 재기 // Measuring the Earth with a shadow
@ erato :: 햇빛은 나란하다. 두 도시의 거리는 호의 길이 (각은 보이도록 크게 그림) // Sunbeams are parallel. The distance is an arc (the angle is drawn larger so you can see it)
k 2,1
~ 2200년쯤 전, 에라토스테네스는 한 도시에서 해가 바로 머리 위에 있는 시각에 800 km 북쪽 도시에서는 막대와 햇빛이 7.2°를 이루는 것을 알았어요. // About 2200 years ago Eratosthenes learned that when the sun was directly overhead in one city, a stick in a city 800 km north made 7.2° with the sunbeams.
? 지구의 둘레와 반지름은 약 몇 km일까요? // What are the circumference and radius of the Earth?
- 햇빛이 나란하므로 엇각으로 중심각을 찾는다 // Sunbeams are parallel, so alternate angles give the central angle
- 호의 길이는 중심각에 비례한다 // Arc length is proportional to the angle
> 중심각 7.2° || central angle 7.2° :: 엇각 // Alternate angles
> 360 ÷ 7.2 = 50 :: 한 바퀴는 50배 // A full turn is 50 times as much
> 800 × 50 = 40000 (km)
> r = {40000|2π} ≈ 6370 (km)
^ 라디안으로: 7.2° = {π|25}, r = 800 ÷ {π|25} ≈ 6370 // In radians: 7.2° = {π|25}, so r = 800 ÷ {π|25} ≈ 6370
? 반지름 15 cm인 피자를 8조각으로 나눈 한 조각의 호의 길이와 넓이를 라디안으로 구하세요. // A pizza of radius 15 cm is cut into 8. Use radians to find the arc length and area of a slice.
> θ = {2π|8} = {π|4}
> l = 15 × {π|4} ≈ 11.8 (cm), S = {1|2} × 15^2 × {π|4} ≈ 88.4 (cm^2)
? 길이 20 cm인 철사로 부채꼴을 만들 때 가장 넓은 넓이와 그때의 중심각은 얼마일까요? // A 20 cm wire is bent into a sector. What is the largest area, and the angle then?
> l = 20 − 2r :: 반지름이 두 개 들어간다 // Two radii are part of the wire
> S = {1|2}r(20 − 2r) = −(r − 5)^2 + 25 :: r = 5 일 때 25 cm^2 // 25 cm^2 when r = 5
> θ = {l|r} = {10|5} = 2 :: 2라디안 // 2 radians
! l = rθ 에 7.2를 넣는다 :: θ는 라디안이어야 한다. 7.2° = {π|25} // Put 7.2 into l = rθ :: θ must be in radians: 7.2° = {π|25}
* l = rθ 와 S = {1|2}r^2 θ 는 라디안에서만 맞는다. // l = rθ and S = {1|2}r^2 θ work only in radians.
---
: 비행기도 인공위성도 없던 시절에 지구의 크기를 잰 사람이 있어요. 도구는 막대 하나와 그림자뿐이었죠. // Long before planes and satellites, someone measured the Earth with only a stick and its shadow.
: 한 도시에서는 정오에 햇빛이 우물 바닥까지 비쳤어요. 해가 바로 머리 위에 있었던 거예요. // In one city, the noon sun shone straight down to the bottom of a well.
$ 7.2° :: 같은 시각 800킬로미터 떨어진 도시에서는 막대에 그림자가 생겼고, 각은 7.2도였어요. // At that moment, 800 kilometres away, a stick did cast a shadow, at 7.2 degrees.
? 이 각과 똑같은 각이 지구 안에도 있어요. 어디일까요? // The same angle is hiding inside the Earth. Where?
: 지구의 중심이에요! 햇빛은 나란하니까 막대의 각과 중심각은 엇각으로 같아요. // At the centre! Sunbeams are parallel, so the two are alternate angles.
$ 360 ÷ 7.2 = 50 :: 한 바퀴 360도는 7.2도의 50배. 그러니 지구 둘레도 800킬로미터의 50배예요. // A full circle is 50 times 7.2 degrees, so the circumference is 50 times 800 kilometres.
$ 40000 km :: 4만 킬로미터! 지금 인공위성으로 잰 값과 거의 똑같아요. // Forty thousand kilometres! Almost exactly what satellites measure today.
$ r = l ÷ θ = 800 ÷ {π|25} ≈ 6370 :: 라디안을 쓰면 반지름도 한 번에 나와요. 호의 길이를 각으로 나누기만 하면 되니까요. // With radians the radius comes in one step: divide the arc by the angle.
`;

  W.h2u3 = `
# 공연장의 좌석은 모두 몇 개? // How many seats in the theatre?
@ ce; 20,24,28,32,…,116 :: 뒤로 갈수록 한 줄에 4석씩 늘어난다 // Each row has 4 more seats than the one before
k 2,1,4
~ 공연장의 첫 줄에는 좌석이 20개, 뒤로 한 줄 갈 때마다 4개씩 늘어나고 모두 25줄이에요. // The first row of a theatre has 20 seats, each row behind it has 4 more, and there are 25 rows.
? 마지막 줄의 좌석 수와 전체 좌석 수를 구하세요. // How many seats are in the last row, and how many in all?
- 등차수열의 일반항으로 마지막 줄을 구한다 // Use the nth term of an arithmetic sequence
- 첫 줄과 마지막 줄을 짝 지어 더한다 // Pair the first and last rows to add
> a₂₅ = 20 + 24 × 4 = 116 :: 4를 더하는 횟수는 24번 // 4 is added 24 times
> S₂₅ = {25(20 + 116)|2} = 1700
^ 한가운데 13번째 줄은 68석, 68 × 25 = 1700 // The middle, 13th row has 68 seats, and 68 × 25 = 1700
? 같은 규칙으로 좌석을 놓을 때 1000석이 넘으려면 적어도 몇 줄이 필요할까요? // With the same pattern, how many rows are needed for more than 1000 seats?
> S_n = {n(40 + 4(n − 1))|2} = 2n^2 + 18n
> n = 18: 972, n = 19: 1064 :: 19줄 // 19 rows
? n일 동안 모은 돈이 모두 (n^2 + 2n) 달러예요. 10일째에 모은 돈은 얼마일까요? // The total saved in n days is n^2 + 2n dollars. How much was saved on day 10?
> S₁₀ − S₉ = 120 − 99 = 21 :: 그날까지의 합 − 전날까지의 합 // Total to that day − total to the day before
! 마지막 줄은 20 + 25 × 4 = 120석 :: 첫 줄에는 더하지 않았으므로 24번만 더한다 // The last row is 20 + 25 × 4 = 120 :: Nothing is added for the first row, so add only 24 times
* 일정하게 늘면 (처음 + 끝) × 개수 ÷ 2. // With steady growth: (first + last) × how many ÷ 2.
---
: 콘서트를 여는데 표를 몇 장 팔 수 있을까요? 좌석을 하나하나 셀 필요는 없어요. // You are putting on a concert. How many tickets can you sell? No need to count each seat.
$ 20, 24, 28, … :: 한 줄 뒤로 갈 때마다 4석씩 늘어나는 등차수열이에요. // Each row adds 4: an arithmetic sequence.
? 25번째 줄까지 가려면 4를 몇 번 더해야 할까요? // To reach row 25, how many times do we add 4?
$ 20 + 24 × 4 = 116 :: 25번이 아니라 24번! 첫 줄은 이미 20석으로 시작했으니까요. // Not 25 but 24, because the first row already starts at 20.
$ 20 + 116 = 136,    24 + 112 = 136 :: 첫 줄과 끝줄을 더하면 136. 둘째 줄과 끝에서 둘째 줄을 더해도 136이에요. // First plus last is 136. Second plus second-last is 136 too.
$ {25 × 136|2} = 1700 :: 그래서 136에 줄 수를 곱하고 반으로 나누면 1700석! // So multiply 136 by the rows and halve it: 1700 seats!
$ S₁₀ − S₉ = 21 :: 합만 알고 있다면 거꾸로 빼면 돼요. 10일까지의 합에서 9일까지의 합을 빼면 10일째 하루치죠. // If you know only totals, subtract. The total to day 10 minus the total to day 9 is day 10 itself.
: 천재 가우스가 어릴 때 1부터 100까지 더한 방법이 바로 이거예요. 짝을 지으면 덧셈이 곱셈이 됩니다. // This is how young Gauss added 1 to 100. Pair things up, and adding becomes multiplying.
# 다달이 저금하면 1년 뒤에는? // Saving every month for a year
@ tb; 넣은 달//month,1,2,…,12/배//times,1.01^12,1.01^11,…,1.01 :: 넣은 돈이 1년 뒤에 몇 배가 되는지. 먼저 넣을수록 많이 불어난다 // How many times each deposit has grown after a year. Earlier ones grow more
k 3,5
~ 매달 초에 100달러씩 저금해요. 이자는 한 달에 1%씩 복리로 붙어요. (1.01^12 ≈ 1.1268) // You save $100 at the start of every month, with compound interest of 1% a month. (1.01^12 ≈ 1.1268)
? 12번 저금하면 1년 뒤에 모두 얼마가 될까요? // After 12 deposits, how much is there at the end of the year?
- 돈마다 이자가 붙는 달 수를 센다 // Count the months each deposit earns interest
- 등비수열의 합으로 더한다 // Add them as a geometric series
> 첫 달 100 × 1.01^12, 마지막 달 100 × 1.01 || first 100 × 1.01^12, last 100 × 1.01
> S = {101(1.01^12 − 1)|1.01 − 1} :: 거꾸로 보면 첫째항 101, 공비 1.01, 12개 // Read backwards: first term 101, ratio 1.01, 12 terms
> = {101 × 0.1268|0.01} ≈ 1281 :: 약 1281달러 // About $1281
^ 넣은 돈은 1200달러, 이자가 약 81달러 // You put in $1200, so about $81 is interest
? 소문을 한 사람이 3명에게, 그 3명이 각각 새로운 3명에게 전해요. 6번 전하면 소문을 아는 사람은 처음 사람까지 모두 몇 명일까요? // One person tells 3 people, each of whom tells 3 new people, and so on. After 6 rounds how many know, counting the first?
> 1 + 3 + 3^2 + … + 3^6 = {3^7 − 1|3 − 1} = 1093 :: 항은 7개 // 7 terms
? 날마다 같은 시각에 약 100 mg을 먹고, 다음 날까지 40%가 몸에 남아요. 5번째 약을 먹은 직후 몸속의 약은 몇 mg일까요? // You take 100 mg of medicine daily, and 40% remains by the next day. How much is in the body just after the 5th dose?
> 100(1 + 0.4 + 0.4^2 + 0.4^3 + 0.4^4)
> = {100(1 − 0.4^5)|1 − 0.4} ≈ 165 (mg)
! 1200 × 1.01^12 :: 모든 돈에 12달치 이자가 붙는 것은 아니다 // 1200 × 1.01^12 :: Not every deposit earns 12 months of interest
* 언제 넣었는지에 따라 따로 불리고, 등비수열로 더한다. // Grow each deposit by its own time, then add a geometric series.
---
: 한 달에 100달러씩 1년을 모으면 1200달러. 그런데 은행에 넣으면 조금 더 많아져요. 얼마나 더 많아질까요? // 100 dollars a month for a year is 1200. In the bank it becomes a little more. How much more?
? 1월에 넣은 돈과 12월에 넣은 돈은 똑같이 불어날까요? // Do the January and December deposits grow equally?
$ 100 × 1.01^12,    100 × 1.01 :: 아니죠. 1월의 돈은 열두 달 동안 일하고, 12월의 돈은 한 달만 일해요. // No. January's money works for twelve months, December's for just one.
$ 101,  101 × 1.01,  …,  101 × 1.01^11 :: 12월부터 거꾸로 늘어놓으면 첫째항 101, 공비 1.01인 등비수열이에요. // Line them up backwards from December: first term 101, ratio 1.01.
$ S = {a(r^n − 1)|r − 1} :: 등비수열의 합 공식을 쓰면 12번 더하지 않아도 돼요. // The sum formula saves us adding twelve numbers.
$ {101 × 0.1268|0.01} ≈ 1281 :: 약 1281달러. 가만히 있었는데 81달러가 생겼네요! // About 1281 dollars. 81 dollars for doing nothing!
: 약도 똑같아요. 어제 먹은 약의 일부가 남은 위에 오늘 약이 더해지죠. 그래서 의사는 이 합을 계산해서 양을 정해요. // Medicine works the same way. Today's dose lands on what is left of yesterday's, so doctors use this very sum.
: 빨리 시작할수록 먼저 넣은 돈이 더 오래 일해요. 저금은 일찍 시작하는 사람이 이긴답니다. // The sooner you start, the longer your first dollars work. Early savers win.
# 귤을 쌓은 피라미드 // A pyramid of oranges
@ layers; 1; 2; 3; 4 :: 위에서부터 1개, 4개, 9개, 16개 // From the top: 1, 4, 9, 16
k 5,6
~ 과일 가게에서 귤을 정사각뿔 모양으로 쌓았어요. 맨 위는 1개, 그 아래는 2 × 2개, 그 아래는 3 × 3개, 이렇게 10층이에요. // A shop stacks oranges in a square pyramid: 1 on top, then 2 × 2, then 3 × 3, down to 10 layers.
? 귤은 모두 몇 개일까요? // How many oranges are there?
- 위에서 k번째 층의 개수를 쓴다 // Write the number in the kth layer
- 시그마 공식으로 더한다 // Add with the sigma formula
> a_k = k^2
> Σ (k=1 → 10) k^2 = {10 × 11 × 21|6} :: {n(n + 1)(2n + 1)|6}
> = 385
^ 4층까지만 해 보면 {4 × 5 × 9|6} = 30 = 1 + 4 + 9 + 16 // For 4 layers: {4 × 5 × 9|6} = 30 = 1 + 4 + 9 + 16
? 정삼각형 모양으로 1개, 3개, 6개, 10개, …씩 쌓아 10층을 만들면 모두 몇 개일까요? // Stacked in triangles of 1, 3, 6, 10, …, how many oranges make 10 layers?
> a_k = {k(k + 1)|2} :: 1 + 2 + … + k
> {1|2}(385 + 55) = 220 :: Σk^2 = 385, Σk = 55
? 주스 한 병에서 첫날 {1|1 × 2}, 둘째 날 {1|2 × 3}, 셋째 날 {1|3 × 4} 만큼 마셔요. 9일 동안 마신 양은 전체의 얼마일까요? // From one bottle you drink {1|1 × 2} on day 1, {1|2 × 3} on day 2, {1|3 × 4} on day 3, and so on. How much is gone after 9 days?
> {1|k(k + 1)} = {1|k} − {1|k + 1} :: 두 분수의 차로 나눈다 // Split into a difference
> 1 − {1|10} = {9|10} :: 가운데가 모두 지워진다 // Everything in the middle cancels
! Σk^2 = (Σk)^2 = 55^2 :: 제곱의 합과 합의 제곱은 다르다. 385와 3025 // Σk^2 = (Σk)^2 = 55^2 :: A sum of squares is not the square of a sum: 385, not 3025
* 한 층의 식을 만들고, 시그마로 모두 더한다. // Find a formula for one layer, then add with sigma.
---
: 시장에 가면 귤을 예쁜 피라미드로 쌓아 놓죠? 무너뜨리지 않고 몇 개인지 알아맞혀 봐요. // Markets stack oranges in neat pyramids. Let's count them without knocking it over.
$ 1, 4, 9, 16, … :: 맨 위는 하나, 다음은 2 곱하기 2, 그다음은 3 곱하기 3. 제곱수가 차례로 나와요. // One on top, then 2 by 2, then 3 by 3: the square numbers.
? 열 층이면 1의 제곱부터 10의 제곱까지 더해야 해요. 하나하나 더할까요? // With ten layers we must add the squares from 1 to 10. One by one?
$ Σ (k=1 → n) k^2 = {n(n + 1)(2n + 1)|6} :: 공식이 있어요! 시그마는 차례로 넣어서 모두 더하라는 명령이에요. // There is a formula! Sigma is an order: put in each number and add them all.
$ {10 × 11 × 21|6} = 385 :: 10을 넣으면 385개. // Put in 10 and get 385.
$ n = 1: 1,    n = k → n = k + 1 :: 이 공식이 정말 모든 n에서 맞을까요? 첫째가 맞고, 하나가 맞으면 다음도 맞는다는 걸 보이면 돼요. 도미노처럼요. // Is it true for every n? Show the first one works, and that each one pushes over the next, like dominoes.
$ {k(k + 1)(2k + 1)|6} + (k + 1)^2 = {(k + 1)(k + 2)(2k + 3)|6} :: k층까지의 합에 다음 층을 더하면 정말 k 더하기 1을 넣은 공식이 돼요. 이것이 수학적 귀납법! // Add the next layer to the sum of k layers and you get the formula with k plus 1. That is induction!
: 385개를 세는 데 10초도 안 걸렸네요. 가게 주인보다 빨랐어요! // Under ten seconds to count 385 oranges. Faster than the shopkeeper!
`;

  W.h2u4 = `
# 1초 차이로 달라지는 주차 요금 // One second changes the parking fee
@ gr; -0.4,3.4,-1.2,8.6; J0,1|P0,3; J1,2|P0,5; J2,3|P0,7; o0,3; p1,3; o1,5; p2,5; o2,7; p3,7; x1; x2; x3; y3; y5; y7 :: 가로는 시간, 세로는 요금(달러) // Across: hours. Up: fee ($)
k 2,6,1
~ 주차 요금은 1시간까지 3달러이고, 그 뒤로는 1시간이 시작될 때마다 2달러씩 더 내요. 꼭 2시간이면 5달러예요. // Parking costs $3 for up to 1 hour, then $2 more for each hour that begins. Exactly 2 hours costs $5.
? 요금 f(t)는 t = 2 에서 연속일까요? 좌극한과 우극한으로 설명하세요. // Is the fee f(t) continuous at t = 2? Explain with one-sided limits.
- 2에 왼쪽에서, 오른쪽에서 다가갈 때의 값을 읽는다 // Read the value approaching 2 from each side
- 두 극한과 f(2)를 비교한다 // Compare both limits with f(2)
> lim (t→2−) f(t) = 5 :: 1시간 59분 59초 // 1 h 59 min 59 s
> lim (t→2+) f(t) = 7 :: 2시간 1초 // 2 h and 1 s
> 5 ≠ 7 → 극한이 없다, 불연속 || 5 ≠ 7 → no limit, not continuous :: 그래프가 뛴다 // The graph jumps
^ t = 1.5 근처에서는 양쪽 모두 5라서 연속이에요. // Near t = 1.5 both sides give 5, so it is continuous there.
? 0 < t < 3 에서 요금이 불연속인 시각은 언제일까요? // For 0 < t < 3, at which times is the fee not continuous?
> t = 1, 2 :: 한 시간이 끝나고 다음이 시작되는 순간 // When one hour ends and the next begins
? 전기 요금이 x < 1 일 때 x^2, x ≥ 1 일 때 ax + 2 예요. x = 1 에서 갑자기 뛰지 않게 하려면 a는 얼마여야 할까요? // A charge is x^2 for x < 1 and ax + 2 for x ≥ 1. Which a avoids a jump at x = 1?
> 1 = a + 2 :: 좌극한 = 우극한 = f(1) // Left limit = right limit = f(1)
> a = −1
! f(2) = 5 이고 왼쪽 극한도 5이니 연속이다 :: 오른쪽 극한 7도 같아야 한다 // f(2) = 5 matches the left limit, so it is continuous :: The right limit, 7, must match too
* 연속은 왼쪽, 오른쪽, 그 점의 값이 모두 같은 것. // Continuous means left, right and the value itself all agree.
---
: 주차장에 헐레벌떡 뛰어 돌아왔는데 딱 1초 늦어서 2달러를 더 낸 적 있나요? 수학에서는 그걸 불연속이라고 해요. // Ever run back to the car park and been one second late, paying 2 dollars more? Mathematics calls that a discontinuity.
$ 0~1: 3,    1~2: 5,    2~3: 7 :: 요금의 그래프는 계단 모양이에요. // The graph of the fee is a staircase.
? 2시간이 되기 직전, 1시간 59분 59초의 요금은 얼마일까요? // Just before 2 hours, what is the fee?
$ lim (t→2−) f(t) = 5 :: 5달러. 왼쪽에서 다가가는 좌극한이에요. // 5 dollars. That is the limit from the left.
$ lim (t→2+) f(t) = 7 :: 2시간에서 1초만 지나도 7달러. 오른쪽에서 다가가는 우극한이죠. // One second after 2 hours, 7 dollars. That is the limit from the right.
$ 5 ≠ 7 :: 두 값이 다르니까 극한이 없고, 그래프는 끊어져요. 연필을 떼야만 그릴 수 있죠. // They differ, so there is no limit and the graph breaks. You must lift your pencil.
$ 1 = a + 2 :: 거꾸로, 요금이 갑자기 뛰지 않게 만들 수도 있어요. 두 식이 이어지는 곳에서 값을 똑같이 맞추면 됩니다. // We can also design a fee with no jump: make both formulas agree where they meet.
: 연속인지 알아보는 세 가지 질문. 왼쪽은? 오른쪽은? 그 점은? 셋이 같으면 연속! // Three questions: from the left? from the right? at the point? If all three agree, it is continuous!
# 떨어지는 공의 바로 그 순간의 속력 // The speed at one exact instant
@ tb; h,1,0.1,0.01,0.001/{20h + 5h^2|h},25,20.5,20.05,20.005 :: 시간 간격 h를 줄이면 평균 속력이 20에 다가간다 // Shrink the interval h and the average speed heads to 20
k 3,5,1
~ 떨어뜨린 공은 t초 동안 약 5t^2 m 떨어져요. 떨어뜨린 지 꼭 2초가 되는 순간의 속력을 알고 싶어요. // A dropped ball falls about 5t^2 m in t seconds. We want its speed exactly 2 seconds after release.
? 2초에서 (2 + h)초까지의 평균 속력을 구하고, h → 0 일 때의 극한을 구하세요. // Find the average speed from 2 to 2 + h seconds, and its limit as h → 0.
- 움직인 거리 ÷ 걸린 시간 // Distance ÷ time
- 0/0 꼴이므로 h를 약분한 다음 0을 넣는다 // It is 0/0, so cancel h first, then put 0
> {5(2 + h)^2 − 5 × 2^2|h}
> = {20h + 5h^2|h} :: 20이 지워진다 // The 20 cancels
> = 20 + 5h → 20 (m/s) :: h ≠ 0 이므로 약분할 수 있다 // h ≠ 0, so we may cancel
^ 표의 값 25, 20.5, 20.05, 20.005도 20으로 다가가요. // The table values 25, 20.5, 20.05, 20.005 head to 20 too.
? lim (x→0) {√(x + 4) − 2|x} 의 값은 얼마일까요? // What is lim (x→0) {√(x + 4) − 2|x}?
> {x + 4 − 4|x(√(x + 4) + 2)} = {1|√(x + 4) + 2} :: 분자와 분모에 √(x + 4) + 2를 곱한다 // Multiply top and bottom by √(x + 4) + 2
> {1|4}
? lim (x→2) {x^2 + ax + b|x − 2} = 5 일 때 a, b를 구하세요. // Find a and b if lim (x→2) {x^2 + ax + b|x − 2} = 5.
> 4 + 2a + b = 0 → b = −2a − 4 :: 분모가 0으로 가므로 분자도 0으로 가야 한다 // The bottom goes to 0, so the top must too
> {(x − 2)(x + a + 2)|x − 2} → a + 4 = 5
> a = 1, b = −6
! h에 0을 넣으면 {0|0} = 0 :: 0/0은 값이 아니다. 약분한 뒤에 넣는다 // Put h = 0 to get {0|0} = 0 :: 0/0 is not a value. Cancel first
* 0/0은 "약분할 것이 숨어 있다"는 신호이다. // 0/0 is a signal that something can be cancelled.
---
: 속력 카메라는 바로 그 순간의 속력을 찍어요. 그런데 순간에는 시간이 흐르지 않는데, 어떻게 속력을 잴까요? // A speed camera catches your speed at one instant. But no time passes in an instant. So how can there be a speed?
? 거리를 시간으로 나누면 속력이죠. 순간이라면 0 나누기 0. 이걸 어떻게 해야 할까요? // Speed is distance over time. At an instant that is 0 over 0. What do we do?
$ h = 1  →  25 :: 순간 대신 아주 짧은 시간을 써 봐요. 1초 동안의 평균은 초속 25미터. // Use a short time instead. Over 1 second the average is 25 metres per second.
$ 20.5,   20.05,   20.005 :: 시간을 10분의 1로 줄일 때마다 값이 점점 20에 다가가요. // Cut the time to a tenth each time, and the values close in on 20.
$ {20h + 5h^2|h} = 20 + 5h :: 식으로 하면 더 분명해요. h는 0에 가까워질 뿐 0이 아니니까 약분할 수 있죠. // Algebra makes it clear. h gets close to 0 but is not 0, so we may cancel.
$ lim (h→0) (20 + 5h) = 20 :: 이제 h를 0으로 보내면 딱 20. 이것이 순간의 속력이에요! // Now let h go to 0, and it is exactly 20. That is the speed at that instant!
: 0 나누기 0이 나오면 겁먹지 마세요. 0으로 가는 같은 것이 위아래에 숨어 있다는 뜻이에요. // Do not be scared of 0 over 0. It means the same vanishing factor hides on top and bottom.
: 뉴턴이 바로 이 생각으로 미분을 만들었어요. 다음 단원의 문이 지금 열린 거예요. // Newton built calculus from this very idea. The door to the next unit has just opened.
# 어제와 같은 시각, 같은 곳 // Same place, same time as yesterday
@ gr; -1,13.5,-0.12,1.2; J0,12|P-0.0011574,0.0208333,0,0; J0,12|P0.0069444,-0.1666667,1; p4.83,0.355; x12; y1 :: 가로는 출발하고 지난 시간, 세로는 높이. 올라가는 곡선은 토요일, 내려가는 곡선은 일요일 // Across: hours after 6 a.m. Up: height. The rising curve is Saturday, the falling one Sunday
k 6,4
~ 등산객이 토요일 아침 6시에 산 아래를 출발해 저녁 6시에 꼭대기에 닿았어요. 일요일에는 아침 6시에 꼭대기를 출발해 같은 길로 저녁 6시에 산 아래에 닿았어요. 속력은 마음대로 바꾸었어요. // A hiker leaves the foot of a mountain at 6 a.m. on Saturday and reaches the top at 6 p.m. On Sunday they leave the top at 6 a.m. and reach the foot by the same path at 6 p.m. Their speed varied freely.
? 이틀 모두 똑같은 시각에 지나간 곳이 반드시 있을까요? // Must there be a place they passed at the same time on both days?
- 두 날의 높이의 차를 함수로 만든다 // Make a function of the difference in height
- 양 끝의 부호를 본다 // Look at the signs at the two ends
- 연속이면 사잇값 정리를 쓴다 // Continuous: use the intermediate value theorem
> d(t) = (토요일 높이) − (일요일 높이) || d(t) = (Saturday height) − (Sunday height) :: 두 높이가 연속이므로 d(t)도 연속 // Both heights are continuous, so d(t) is too
> d(0) < 0, d(12) > 0 :: 처음에는 아래에 있고 끝에는 위에 있다 // Below at first, above at the end
> d(c) = 0 인 c가 0과 12 사이에 있다 || d(c) = 0 for some c between 0 and 12 :: 반드시 있다 // Yes, there must be
^ 두 사람이 같은 날 위아래에서 출발했다고 생각하면 길에서 꼭 만나요. // Imagine two hikers on one day, one from each end. They must meet.
? 방정식 x^3 + x − 3 = 0 이 1과 2 사이에 근을 가짐을 보이세요. // Show that x^3 + x − 3 = 0 has a root between 1 and 2.
> f(1) = −1 < 0, f(2) = 7 > 0 :: 다항함수는 연속이므로 사이에 근이 있다 // A polynomial is continuous, so there is a root between
? 물 100 L가 든 통에 1 L에 소금 20 g이 든 소금물을 1분에 5 L씩 넣어요. t분 뒤의 농도(g/L)는 오래 지나면 얼마에 가까워질까요? // A tank holds 100 L of water. Salt water with 20 g per litre flows in at 5 L a minute. What does the concentration (g/L) approach after a long time?
> {100t|100 + 5t} :: 소금 20 × 5t, 물 100 + 5t // Salt 20 × 5t, volume 100 + 5t
> t로 나누면 {100|100/t + 5} → 20 || divide by t: {100|100/t + 5} → 20 :: 넣는 소금물의 농도와 같다 // The concentration of what flows in
! 속력이 제멋대로이니 알 수 없다 :: 어디인지는 몰라도, 있다는 것은 연속성만으로 안다 // The speeds are random, so we cannot know :: We cannot say where, but continuity guarantees that it exists
* 이어진 것이 음수에서 양수로 가려면 0을 지나야 한다. // To go from negative to positive without a jump, you must pass zero.
---
: 유명한 수수께끼예요. 토요일에 산을 올라가고, 일요일에 같은 길로 내려왔어요. 이틀 모두 똑같은 시각에 지나간 곳이 있을까요? // A famous riddle. Up the mountain on Saturday, down the same path on Sunday. Is there a spot passed at the same time on both days?
? 쉬기도 하고 뛰기도 했어요. 그래도 꼭 있을까요? // They rested, they ran. Must there still be one?
: 상상해 봐요. 토요일의 나와 일요일의 내가 같은 날에 걷는다면? 한 명은 아래에서, 한 명은 위에서 출발해요. // Imagine Saturday's hiker and Sunday's hiker walking on the same day, one from the bottom, one from the top.
: 길은 하나뿐이니 어디선가 반드시 마주치겠죠? 마주친 곳이 바로 답이에요! // There is only one path, so they must meet somewhere. That is the spot!
$ d(0) < 0,    d(12) > 0 :: 수학으로 쓰면 이래요. 두 높이의 차이가 처음에는 음수, 마지막에는 양수. // In mathematics: the difference in height starts negative and ends positive.
$ d(c) = 0 :: 사람은 순간 이동을 못 하니까 차이는 끊어지지 않고 변해요. 그러면 반드시 0을 지나야 하죠. 사잇값 정리입니다. // People cannot teleport, so the difference changes without a jump. It has to pass 0. That is the intermediate value theorem.
$ f(1) = −1,    f(2) = 7 :: 풀기 어려운 방정식도 이렇게 해요. 부호가 바뀌면 그 사이에 근이 숨어 있어요. // It works for equations you cannot solve. If the sign changes, a root hides in between.
: 어디 있는지는 몰라도 분명히 있다고 말할 수 있는 것. 수학의 멋진 점이에요. // To know for sure that something exists without knowing where: that is one of the beauties of mathematics.
`;

  W.h2u5 = `
# 가장 많이 담는 상자 // The box that holds the most
@ gr; -0.6,6.8,-22,150; J0,6|P4,-48,144,0; p2,128; x2; x6; y128 :: 가로는 잘라 낸 길이 x(cm), 세로는 부피 V(cm^3) // Across: cut x (cm). Up: volume V (cm^3)
k 5,2
~ 한 변이 12 cm인 정사각형 종이의 네 귀퉁이에서 한 변이 x cm인 정사각형을 잘라 내고 접어 뚜껑 없는 상자를 만들어요. // Cut a square of side x cm from each corner of a 12 cm square sheet and fold up an open box.
? 부피가 가장 크게 되는 x와 그때의 부피를 구하세요. // Find the x that gives the largest volume, and that volume.
- 부피를 x의 함수로 쓰고 x의 범위를 정한다 // Write the volume as a function of x with its range
- 미분해서 0이 되는 곳을 찾는다 // Differentiate and find where it is 0
- 증가에서 감소로 바뀌는지 확인한다 // Check that it goes from rising to falling
> V = x(12 − 2x)^2 = 4x^3 − 48x^2 + 144x :: 0 < x < 6
> V′ = 12x^2 − 96x + 144 = 12(x − 2)(x − 6)
> x = 2 :: +에서 −로 바뀐다. x = 6은 범위 밖 // The sign goes from + to −. x = 6 is outside the range
> V = 2 × 8^2 = 128 (cm^3)
^ x = 1: 100, x = 3: 108. 둘 다 128보다 작아요. // x = 1 gives 100 and x = 3 gives 108, both less than 128.
? 물건을 x백 개 만들 때 이익이 (−x^3 + 6x^2 + 15x − 10)만 원이에요. 몇 개를 만들 때 이익이 가장 클까요? // Making x hundred items brings a profit of −x^3 + 6x^2 + 15x − 10. How many items give the greatest profit?
> −3x^2 + 12x + 15 = −3(x − 5)(x + 1) = 0
> x = 5 → 90 :: 500개. −125 + 150 + 75 − 10 = 90 // 500 items. −125 + 150 + 75 − 10 = 90
? 곡선 y = 12 − x^2 과 x축으로 둘러싸인 부분에 한 변이 x축 위에 있는 직사각형을 넣어요. 가장 넓은 넓이는 얼마일까요? // A rectangle with one side on the x-axis fits under y = 12 − x^2. What is its largest area?
> S = 2x(12 − x^2) = 24x − 2x^3 :: 가로 2x // Width 2x
> 24 − 6x^2 = 0 → x = 2 → S = 32
! V′ = 0 의 해 x = 2, 6 이 모두 답이다 :: x = 6 이면 밑면이 사라져 부피가 0이다 // Both x = 2 and x = 6 are answers :: At x = 6 there is no base left and the volume is 0
* 가장 큰 곳에서는 기울기가 0이다. 범위와 부호까지 확인한다. // At the peak the slope is 0. Then check the range and the signs.
---
: 종이 한 장으로 팝콘 상자를 접어요. 귀퉁이를 조금 자르면 납작하고, 많이 자르면 길쭉해져요. 팝콘이 가장 많이 들어가는 건 언제일까요? // Fold a popcorn box from one sheet. Cut little and it is flat, cut a lot and it is thin. When does it hold the most?
$ x = 1: 100,    x = 3: 108 :: 1센티미터를 자르면 100, 3센티미터를 자르면 108. 그 사이 어딘가에 최고가 있겠죠? // Cut 1 centimetre: 100. Cut 3: 108. The best must be somewhere nearby.
$ V = 4x^3 − 48x^2 + 144x :: 부피를 x의 함수로 써요. x는 0과 6 사이여야 상자가 돼요. // Write the volume as a function of x. It must be between 0 and 6 to make a box.
? 그래프의 꼭대기에서 접선의 기울기는 얼마일까요? // At the top of the graph, what is the slope of the tangent?
$ V′ = 12(x − 2)(x − 6) = 0 :: 0이죠! 그래서 미분해서 0이 되는 곳을 찾아요. 2와 6이 나왔네요. // It is 0! So find where the derivative is 0: at 2 and 6.
$ x = 6  →  V = 0 :: 6은 종이를 반이나 잘라 버려서 바닥이 사라져요. 그러니 답은 2. // At 6 you cut everything away and no base remains. So the answer is 2.
$ 2 × 8 × 8 = 128 :: 가장 큰 부피는 128이에요. 하나하나 해 보지 않고도 최고를 찾았어요! // The largest volume is 128. We found the best without trying them all!
: 재료는 똑같은데 결과는 달라요. 가장 좋은 것을 찾아 주는 도구, 그것이 미분이에요. // The same paper, different results. The derivative is a tool for finding the best.
# 절벽에서 던진 공 // A ball thrown from a cliff
@ gr; -0.6,5.8,-8,54; J0,5|P-5,20,25; p2,45; p5,0; x2; x5; y25; y45 :: 가로는 시간(초), 세로는 높이(m) // Across: seconds. Up: height (m)
k 6,5
~ 높이 25 m인 절벽에서 공을 위로 던졌어요. t초 뒤의 높이는 h = −5t^2 + 20t + 25 (m)예요. // A ball is thrown up from a 25 m cliff. Its height after t seconds is h = −5t^2 + 20t + 25 (m).
? 공이 가장 높이 올라간 높이와, 땅에 닿는 순간의 속도를 구하세요. // Find the greatest height, and the velocity when it hits the ground.
- 위치를 미분하면 속도이다 // Velocity is the derivative of position
- 가장 높은 곳에서 속도는 0이다 // At the top the velocity is 0
- 땅에 닿는 시각은 h = 0 으로 구한다 // It lands when h = 0
> v = h′ = −10t + 20
> v = 0 → t = 2, h = −20 + 40 + 25 = 45 (m)
> −5(t − 5)(t + 1) = 0 → t = 5 :: 시간은 양수 // Time is positive
> v(5) = −50 + 20 = −30 (m/s) :: 음수는 아래로 움직인다는 뜻 // Negative means moving down
^ 가속도는 v′ = −10으로 늘 일정해요. 중력이에요. // The acceleration v′ = −10 is constant. That is gravity.
? 브레이크를 밟은 뒤 t초 동안 기차가 (30t − 1.5t^2) m 움직여요. 멈출 때까지 몇 초가 걸리고 몇 m를 갈까요? // After braking, a train travels (30t − 1.5t^2) m in t seconds. How long does it take to stop, and how far does it go?
> 30 − 3t = 0 → t = 10 :: 멈추면 속도가 0 // Stopped means velocity 0
> 300 − 150 = 150 (m)
? 수직선 위를 움직이는 점의 위치가 s = t^3 − 6t^2 + 9t 예요. 0초에서 4초까지 실제로 움직인 거리는 얼마일까요? // A point on a line is at s = t^3 − 6t^2 + 9t. How far does it actually travel from 0 to 4 seconds?
> v = 3(t − 1)(t − 3) :: 1초와 3초에 방향을 바꾼다 // It turns around at 1 s and 3 s
> 0 → 4 → 0 → 4 :: s(0), s(1), s(3), s(4)
> 4 + 4 + 4 = 12
! 땅에 닿으면 속도는 0이다 :: 닿는 순간까지 가장 빠르게 떨어진다. 속도가 0인 곳은 꼭대기이다 // At the ground the velocity is 0 :: It is fastest just as it lands. Velocity is 0 at the top
* 위치를 미분하면 속도, 속도를 미분하면 가속도. // Differentiate position for velocity, and velocity for acceleration.
---
: 절벽 위에서 공을 하늘로 힘껏 던져요. 공은 어디까지 올라가고, 얼마나 빠르게 떨어질까요? // Throw a ball up from a cliff. How high does it go, and how fast does it land?
$ h = −5t^2 + 20t + 25 :: 높이의 식이에요. 25는 절벽의 높이, 20은 던진 속도랍니다. // This is the height. 25 is the cliff and 20 is the speed of the throw.
$ v = −10t + 20 :: 미분하면 속도가 돼요. 1초마다 10씩 줄어드네요. 중력이 붙잡아 당기는 거예요. // Differentiate to get velocity. It drops by 10 every second: gravity is pulling.
? 가장 높은 곳에서 공의 속도는 얼마일까요? // What is the velocity at the very top?
$ v = 0  →  t = 2,  h = 45 :: 0이에요! 올라가다가 내려가려면 잠깐 멈춰야 하죠. 2초 뒤, 높이 45미터예요. // Zero! To turn around it must stop for a moment. After 2 seconds, at 45 metres.
$ h = 0  →  t = 5 :: 땅에 닿는 건 높이가 0이 될 때, 5초 뒤. // It lands when the height is 0, after 5 seconds.
$ v(5) = −30 :: 그 순간의 속도는 마이너스 30. 아래로 초속 30미터, 시속 100킬로미터가 넘어요! // The velocity then is minus 30: 30 metres per second downwards, over 100 kilometres per hour!
: 부호는 방향, 크기는 빠르기. 이 둘을 나누어 보면 움직임을 읽을 수 있어요. // The sign tells direction, the size tells speed. Read both and you can read motion.
# 덜컹거리지 않는 도로 잇기 // Joining roads without a bump
@ gr; -3,6,-1.5,5; J-3,2|P0.25,0,0; J2,6|P1,-1; p2,1; x2; y1 :: 곡선 도로와 직선 도로가 x = 2 에서 만난다 // A curved road meets a straight road at x = 2
k 3,4
~ 곡선 도로 y = {1|4}x^2 (x ≤ 2) 뒤에 직선 도로 y = ax + b (x > 2)를 이어 붙여요. 끊어져도 안 되고, 꺾여서 덜컹거려도 안 돼요. // A curved road y = {1|4}x^2 (x ≤ 2) continues as a straight road y = ax + b (x > 2). There must be no gap and no sudden bend.
? a와 b의 값을 구하세요. // Find a and b.
- 끊어지지 않으려면 x = 2 에서 값이 같다 // No gap: equal values at x = 2
- 꺾이지 않으려면 x = 2 에서 기울기가 같다 // No bend: equal slopes at x = 2
> y′ = {1|2}x → x = 2 에서 1 || y′ = {1|2}x → 1 at x = 2 :: 곡선의 기울기 // Slope of the curve
> a = 1 :: 미분가능 // Differentiable
> {1|4} × 4 = 2a + b → b = −1 :: 연속 // Continuous
> y = x − 1
^ 이 직선은 점 (2, 1)에서 곡선에 그은 접선이에요. // This line is the tangent to the curve at (2, 1).
? 도로 y = x^2 을 달리던 차가 점 (1, 1)에서 미끄러져 접선을 따라 곧장 나아가요. x = 3 인 곳에 있는 담장의 어느 높이에 부딪칠까요? // A car on the road y = x^2 skids at (1, 1) and goes straight along the tangent. At what y does it hit a wall at x = 3?
> y′ = 2x → 2, y = 2x − 1 :: 점 (1, 1)에서의 접선 // The tangent at (1, 1)
> x = 3 → y = 5
? 점 (0, −4)에 있는 사람이 곡선 y = x^2 모양의 언덕에 레이저를 스치게 비춰요. 스치는 점은 어디일까요? // From (0, −4) a laser just grazes the curve y = x^2. Where does it touch?
> y = 2p(x − p) + p^2 = 2px − p^2 :: 접점을 (p, p^2)으로 놓는다 // Let the point be (p, p^2)
> −4 = −p^2 → p = ±2 :: (0, −4)를 지난다 // It passes through (0, −4)
> (2, 4), (−2, 4)
! 값이 같으면 매끄럽다 :: 값이 같으면 이어질 뿐이다. 기울기까지 같아야 매끄럽다 // Equal values make it smooth :: That only closes the gap. The slopes must match too
* 이어지려면 값이, 매끄러우려면 기울기까지 같아야 한다. // To connect, match the values. To be smooth, match the slopes too.
---
: 차를 타고 가다가 도로 이음매에서 덜컹한 적 있죠? 도로를 만드는 사람은 미분을 써서 그걸 막아요. // Ever felt a bump where two roads join? Road builders prevent it with derivatives.
$ y = {1|4}x^2   |   y = ax + b :: 왼쪽은 곡선 도로, 오른쪽은 직선 도로. x가 2인 곳에서 이어요. // A curve on the left, a straight road on the right, joined at x equal to 2.
? 덜컹거리지 않으려면 무엇이 같아야 할까요? 두 가지가 있어요. // For a smooth ride, what must match? There are two things.
$ {1|4} × 2^2 = 1 :: 첫째, 높이예요. 다르면 낭떠러지가 생기겠죠. 이것이 연속. // First, the height. Otherwise there is a cliff. That is continuity.
$ y′ = {1|2}x  →  1 :: 둘째, 기울기. 기울기가 갑자기 바뀌면 꺾인 곳에서 튀어 올라요. 이것이 미분가능. // Second, the slope. A sudden change throws you up. That is differentiability.
$ a = 1,   b = −1 :: 기울기가 같으니 a는 1, 높이가 같으니 b는 마이너스 1. 완벽하게 이어졌어요! // Matching slopes gives a as 1, matching heights gives b as minus 1. A perfect join!
$ y = x − 1 :: 알고 보니 이 직선은 곡선의 접선이네요. 매끄럽게 잇는다는 건 접선으로 나간다는 뜻이에요. // The line turns out to be the tangent. Joining smoothly means leaving along the tangent.
: 롤러코스터도, 미끄럼틀도, 휴대폰의 둥근 모서리도 이렇게 설계한답니다. // Roller coasters, slides and the rounded corners of phones are designed this way.
`;

  W.h2u6 = `
# 구부러진 땅의 넓이 // The area of a curved plot
@ gr; -3,4,-1,6; D-1,2|P1,2|P1,0,0; P1,0,0; P1,2; p-1,1; p2,4; x-1; x2 :: 곧은 길 y = x + 2 와 강 y = x^2 사이의 땅 // Land between a straight road y = x + 2 and a river y = x^2
k 5,2
~ 지도에서 강은 곡선 y = x^2, 도로는 직선 y = x + 2 예요. 지도의 1칸은 실제로 10 m예요. // On a map a river follows y = x^2 and a road follows y = x + 2. One unit on the map is 10 m.
? 강과 도로로 둘러싸인 땅의 실제 넓이는 몇 m^2 일까요? // What is the real area, in m^2, of the land between the river and the road?
- 만나는 점의 x좌표를 구한다 // Find where they meet
- (위 − 아래)를 적분한다 // Integrate (top − bottom)
- 1칸이 10 m이면 넓이 1은 100 m^2 이다 // If 1 unit is 10 m, area 1 is 100 m^2
> x^2 = x + 2 → x = −1, 2
> ∫[−1, 2] (x + 2 − x^2) dx :: 직선이 위에 있다 // The line is on top
> = [{x^2|2} + 2x − {x^3|3}] (−1 → 2) = {10|3} − (−{7|6}) = {9|2}
> 4.5 × 100 = 450 (m^2)
^ 넓이 공식: {(2 − (−1))^3|6} = {27|6} = {9|2} // By the shortcut: {(2 − (−1))^3|6} = {27|6} = {9|2}
? 곡선 y = x^2 − 4x 와 x축으로 둘러싸인 부분의 넓이는 얼마일까요? // What is the area between y = x^2 − 4x and the x-axis?
> −∫[0, 4] (x^2 − 4x) dx = −({64|3} − 32) = {32|3} :: x축 아래에 있으므로 부호를 바꾼다 // It lies below the axis, so change the sign
? 곡선 y = x^2 과 직선 y = 4 로 둘러싸인 넓이는, 그 안의 세 점 (−2, 4), (2, 4), (0, 0)을 이은 삼각형의 넓이의 몇 배일까요? // How many times the area of the triangle (−2, 4), (2, 4), (0, 0) is the region between y = x^2 and y = 4?
> ∫[−2, 2] (4 − x^2) dx = 16 − {16|3} = {32|3}
> 삼각형: {1|2} × 4 × 4 = 8 || triangle: {1|2} × 4 × 4 = 8
> {32|3} ÷ 8 = {4|3} :: 아르키메데스가 찾은 비율 // The ratio Archimedes discovered
! ∫[−1, 2] x^2 dx = 3 이 땅의 넓이이다 :: 이것은 강 아래쪽의 넓이이다. 도로에서 강을 빼야 한다 // The area is ∫[−1, 2] x^2 dx = 3 :: That is the area under the river. Subtract it from the road
* 넓이 = 위에서 아래를 뺀 것을 적분한다. // Area = integral of top minus bottom.
---
: 땅을 사려는데 한쪽은 곧은 도로, 한쪽은 구부러진 강이에요. 삼각형도 직사각형도 아닌 이 땅의 넓이를 어떻게 구할까요? // You want to buy land with a straight road on one side and a curving river on the other. How do we find its area?
$ x^2 = x + 2  →  x = −1, 2 :: 먼저 땅의 양 끝, 강과 도로가 만나는 곳을 찾아요. // First find the two ends, where the river meets the road.
? 땅을 아주 가는 세로 띠로 자르면, 띠 하나의 길이는 얼마일까요? // Slice the land into thin vertical strips. How tall is one strip?
$ (x + 2) − x^2 :: 위에 있는 도로에서 아래에 있는 강을 뺀 만큼이에요. // The road on top minus the river below.
$ ∫[−1, 2] (x + 2 − x^2) dx :: 이 띠를 왼쪽 끝부터 오른쪽 끝까지 모두 더하라는 기호가 적분이에요. // The integral says: add up all the strips from left to right.
$ {10|3} + {7|6} = {9|2} :: 계산하면 4.5칸. // It comes to 4.5 squares.
$ 4.5 × 100 = 450 :: 한 칸이 10미터니까 넓이는 100제곱미터씩. 모두 450제곱미터예요. 10을 곱하면 안 돼요! // One unit is 10 metres, so each square is 100 square metres: 450 in all. Do not multiply by just 10!
: 뉴턴보다 1900년이나 먼저 아르키메데스는 삼각형을 끝없이 채워서 이런 넓이를 구했어요. 정말 놀랍죠? // Nineteen centuries before Newton, Archimedes found such areas by filling them with triangles. Amazing!
# 왔다 갔다 한 드론 // A drone that went back and forth
@ gr; -0.5,4.6,-1.8,3.8; F0,4|1,-4,3; J0,4|P1,-4,3; x1; x3; x4; y3 :: 가로는 시간, 세로는 속도. x축 아래에서는 뒤로 움직인다 // Across: time. Up: velocity. Below the axis it moves backwards
k 6,2
~ 직선 위를 나는 드론의 t초 때의 속도는 v = t^2 − 4t + 3 (m/s)예요. // A drone flies along a line with velocity v = t^2 − 4t + 3 (m/s) at time t seconds.
? 0초에서 4초까지 위치의 변화와 실제로 움직인 거리를 각각 구하세요. // From 0 to 4 seconds, find the change in position and the total distance travelled.
- 위치의 변화는 속도를 그대로 적분한다 // For the change in position, integrate the velocity
- 거리는 속도의 절댓값을 적분한다 // For distance, integrate its absolute value
> ∫[0, 4] (t^2 − 4t + 3) dt = {64|3} − 32 + 12 = {4|3} :: 위치의 변화 // Change in position
> v = 0 → t = 1, 3 :: 방향을 바꾸는 때 // When it turns around
> {4|3}, −{4|3}, {4|3} :: 0~1초, 1~3초, 3~4초 // 0–1 s, 1–3 s, 3–4 s
> {4|3} + {4|3} + {4|3} = 4 (m) :: 움직인 거리 // Distance travelled
^ 거리는 언제나 위치 변화의 크기보다 크거나 같아요. // Distance is never less than the size of the change in position.
? 차가 출발해서 t초 때의 속도가 3t (m/s)예요. 10초 동안 간 거리는 얼마일까요? // A car starts from rest with velocity 3t (m/s). How far does it go in 10 seconds?
> ∫[0, 10] 3t dt = {3|2} × 100 = 150 (m)
? 물이 10 L 들어 있는 통에 t분 때 1분에 (12 − 2t) L의 빠르기로 물이 들어와요. 물이 들어오기를 멈출 때 통에는 몇 L가 있을까요? // A tank holds 10 L. Water enters at (12 − 2t) L per minute at time t. How much is in it when the flow stops?
> 12 − 2t = 0 → t = 6
> 10 + ∫[0, 6] (12 − 2t) dt = 10 + 72 − 36 = 46 (L) :: 처음 양을 더한다 // Add the starting amount
! 움직인 거리는 {4|3} m이다 :: 뒤로 간 만큼이 지워진 값이다. 방향이 바뀌는 곳에서 나누어 더한다 // The distance is {4|3} m :: The backwards part cancelled. Split where it turns and add the sizes
* 속도를 적분하면 위치의 변화, 속력을 적분하면 거리. // Integrate velocity for displacement, speed for distance.
---
: 드론이 앞으로 날다가 뒤로 돌아왔다가 다시 앞으로 가요. 결국 얼마나 멀어졌는지, 배터리는 얼마나 썼는지 궁금해요. // A drone flies forward, back, then forward again. How far away did it end up, and how much battery did it use?
? 이 두 질문은 같은 질문일까요? // Are those the same question?
: 아니에요! 멀어진 정도는 처음과 끝의 위치만 보고, 배터리는 오간 거리를 모두 세요. // No! The first compares only start and end. The battery counts every metre flown.
$ ∫[0, 4] v dt = {4|3} :: 속도를 그대로 적분하면 뒤로 간 것은 빼게 돼요. 위치의 변화는 3분의 4미터. // Integrate the velocity and backward motion is subtracted. The position changed by four thirds of a metre.
$ v = (t − 1)(t − 3) :: 속도가 0이 되는 1초와 3초에 방향을 바꿔요. 그 사이에서는 그래프가 축 아래에 있죠. // It turns at 1 and 3 seconds, where the velocity is 0. In between, the graph is below the axis.
$ {4|3},  {4|3},  {4|3} :: 세 구간을 따로 적분해서 크기만 모으면 모두 똑같이 3분의 4네요. // Integrate the three parts separately. Each has size four thirds.
$ {4|3} × 3 = 4 :: 그래서 실제로 난 거리는 4미터. 세 배나 많이 날았어요! // So it really flew 4 metres, three times as much!
: 운동장을 한 바퀴 돌면 위치의 변화는 0이지만 땀은 났잖아요? 거리와 위치의 변화는 이렇게 달라요. // Run once around a track and your change in position is 0, but you are still sweating! That is the difference.
# 터널에서 파내는 흙 // Digging out a tunnel
@ gr; -4.5,4.5,-1.5,11; F-3,3|-1,0,9; J-3,3|P-1,0,9; x-3; x3; y9 :: 폭 6 m, 높이 9 m인 터널의 단면 // Cross-section of a tunnel 6 m wide and 9 m high
k 4,2,1
~ 터널의 단면은 곡선 y = 9 − x^2 과 땅(x축)으로 둘러싸인 모양이에요. 터널의 길이는 100 m예요. (단위 m) // A tunnel's cross-section is bounded by y = 9 − x^2 and the ground (the x-axis). It is 100 m long. Units are m.
? 터널을 뚫을 때 파내야 하는 흙은 몇 m^3 일까요? // How many m^3 of earth must be dug out?
- 단면의 넓이를 적분으로 구한다 // Integrate to find the cross-section
- 좌우 대칭이므로 절반만 구해 2배 한다 // It is symmetric, so find half and double
> ∫[−3, 3] (9 − x^2) dx = 2∫[0, 3] (9 − x^2) dx :: 우함수 // An even function
> = 2(27 − 9) = 36 (m^2)
> 36 × 100 = 3600 (m^3)
^ 폭 6, 높이 9인 직사각형 54의 {2|3} 가 36이에요. // It is {2|3} of the 6 by 9 rectangle, 54.
? ∫[−2, 2] (x^3 + 3x^2 − 5x + 1) dx 를 빠르게 구하세요. // Find ∫[−2, 2] (x^3 + 3x^2 − 5x + 1) dx quickly.
> 2∫[0, 2] (3x^2 + 1) dx = 2(8 + 2) = 20 :: 홀수 차수의 항은 0이 된다 // Odd powers give 0
? 언덕길의 기울기가 어디서나 2x + 1 이고 점 (1, 5)를 지나요. 언덕을 나타내는 식은 무엇일까요? // A hill has slope 2x + 1 everywhere and passes through (1, 5). What is its equation?
> y = ∫ (2x + 1) dx = x^2 + x + C
> 5 = 1 + 1 + C → C = 3 :: y = x^2 + x + 3
! 폭 × 높이 = 54 m^2 이다 :: 위가 둥글어서 직사각형보다 작다. {2|3} 인 36 m^2 이다 // Width × height = 54 m^2 :: The top is curved, so it is smaller: {2|3} of that, 36 m^2
* 대칭이면 절반만 적분해서 2배, 홀수 차수는 0. // If symmetric, integrate half and double. Odd powers give 0.
---
: 산을 뚫어 터널을 만들어요. 흙을 실어 나를 트럭을 몇 대나 불러야 할까요? 그러려면 파낼 흙의 부피를 알아야 해요. // We are digging a tunnel. How many trucks do we need? First we must know how much earth comes out.
: 터널은 어디를 잘라도 단면이 같으니까, 단면의 넓이에 길이를 곱하면 부피예요. // Every cross-section is the same, so volume is the area times the length.
$ y = 9 − x^2 :: 천장은 가운데 높이가 9미터인 포물선이에요. // The ceiling is a parabola, 9 metres high in the middle.
? 마이너스 3부터 3까지 적분해야 하는데, 음수를 넣기가 번거롭죠? 더 쉬운 방법이 없을까요? // We must integrate from minus 3 to 3. Negative numbers are annoying. Is there an easier way?
$ 2∫[0, 3] (9 − x^2) dx :: 그림이 좌우 대칭이에요. 오른쪽 절반만 구해서 두 배 하면 끝! // The picture is symmetric. Find the right half and double it!
$ 2(27 − 9) = 36 :: 단면은 36제곱미터. // The cross-section is 36 square metres.
$ 36 × 100 = 3600 :: 길이 100미터를 곱하면 3600세제곱미터. 트럭 한 대에 10씩 실으면 360번 날라야 해요! // Times 100 metres is 3600 cubic metres. At 10 per truck, that is 360 trips!
: 반대로 홀수 차수의 항은 왼쪽과 오른쪽이 서로 지워져서 0이 돼요. 계산하기 전에 대칭인지 꼭 살펴보세요. // Odd powers do the opposite: left and right cancel to 0. Always look for symmetry before you calculate.
`;
})(typeof window !== 'undefined' ? window : globalThis);
