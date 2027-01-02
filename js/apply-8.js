/* AP Precalculus 응용 카드 (pc1~pc5). 형식은 apply-lib.js 첫머리 */
(function (G) {
  const W = G.MS.applyText;

  W.pc1 = `
# 롤러코스터 설계도 읽기 // Reading a roller coaster plan
@ gr; -0.8,6.6,-6,38; J0,6|P1,-9,24,0; p2,20; p4,16; p3,18; x2; x3; x4; x6; y20 :: h(x) = x^3 − 9x^2 + 24x (가로 1칸 10 m, 세로 m) // h(x) = x^3 − 9x^2 + 24x (1 unit across is 10 m, height in m)
k 1,2
~ 롤러코스터 레일의 높이가 h(x) = x^3 − 9x^2 + 24x (m)예요. x는 출발한 곳에서 옆으로 잰 거리이고 1칸이 10 m예요. (0 ≤ x ≤ 6) // A roller coaster rail has height h(x) = x^3 − 9x^2 + 24x (m), where x is the distance across, 1 unit being 10 m (0 ≤ x ≤ 6).
? 0에서 2까지와 2에서 4까지의 평균변화율을 각각 구하고, 그 뜻을 말하세요. // Find the average rates of change from 0 to 2 and from 2 to 4, and say what they mean.
- 양 끝의 높이를 구한다 // Find the heights at the ends
- 높이의 변화를 x의 변화로 나눈다 // Divide the change in height by the change in x
> h(0) = 0, h(2) = 20, h(4) = 16
> {20 − 0|2 − 0} = 10 :: 1칸에 평균 10 m씩 올라간다 // Climbs 10 m per unit on average
> {16 − 20|4 − 2} = −2 :: 1칸에 평균 2 m씩 내려간다 // Drops 2 m per unit on average
^ 0에서 4까지는 {16|4} = 4. 두 평균 10과 −2의 한가운데예요. // From 0 to 4 it is {16|4} = 4, midway between 10 and −2.
? 4에서 6까지의 평균변화율은 얼마일까요? // What is the average rate from 4 to 6?
> h(6) = 216 − 324 + 144 = 36
> {36 − 16|2} = 10
? 길이 1인 구간의 평균변화율을 차례로 구하고, 레일이 휘는 방향이 바뀌는 곳을 찾으세요. // Find the average rates on intervals of length 1, and locate where the rail changes the way it bends.
> 16, 4, −2, −2, 4, 16 :: h = 0, 16, 20, 18, 16, 20, 36
> x = 3 까지 줄다가 그 뒤로 는다 → 변곡점 x = 3 || falling until x = 3, then rising → inflection at x = 3
! 평균변화율이 음수이면 오목한 곳이다 :: 오목·볼록은 변화율이 늘고 있는지 줄고 있는지로 정한다 // A negative average rate means it bends down :: Bending depends on whether the rates are rising or falling
* 변화율은 오르내림을, 변화율의 변화는 휘는 방향을 알려 준다. // The rate tells up or down; how the rate changes tells the bend.
---
: 롤러코스터를 만드는 사람은 높이의 식만 보고도 어디가 신나는지 알아요. 우리도 읽어 볼까요? // A coaster designer can see the thrills in a formula. Shall we learn to read it too?
$ h(0) = 0,   h(2) = 20,   h(4) = 16 :: 먼저 몇 곳의 높이를 재요. 올라갔다가 조금 내려오네요. // First, a few heights. Up, then down a little.
$ {20|2} = 10,    {−4|2} = −2 :: 처음에는 한 칸에 10미터씩 올라가고, 다음에는 2미터씩 내려와요. // First it climbs 10 metres per unit, then drops 2 per unit.
? 그럼 레일은 언제 산처럼 휘고, 언제 골짜기처럼 휠까요? // And when does it bend like a hill, when like a valley?
$ 16, 4, −2, −2, 4, 16 :: 한 칸씩 변화율을 적어 봐요. 줄어들다가, 멈췄다가, 다시 늘어나요. // Write the rate for each unit: shrinking, pausing, growing.
: 변화율이 줄어드는 동안은 산 모양, 늘어나는 동안은 골짜기 모양이에요. // While the rates shrink it is a hill; while they grow it is a valley.
$ x = 3 :: 그 사이, 3에서 휘는 방향이 바뀌어요. 변곡점이죠. 타는 사람은 여기서 몸이 붕 뜨던 느낌이 눌리는 느낌으로 바뀌어요! // In between, at 3, the bend flips: the inflection point. Riders feel floating turn into being pushed down!
: 식 하나에 산과 골짜기, 짜릿한 순간까지 모두 들어 있네요. // One formula holds the hills, the valleys and the thrill.
# 뚜껑 없는 상자 만들기 // An open box from a sheet
@ gr; -1.2,7.2,-30,86; P4,-40,96,0; p0,0; p4,0; p6,0; x4; x6; y60 :: V(x) = x(12 − 2x)(8 − 2x). 실제 상자는 0 < x < 4 에서만 // V(x) = x(12 − 2x)(8 − 2x). Real boxes exist only for 0 < x < 4
k 3,4
~ 가로 12 cm, 세로 8 cm인 종이의 네 귀에서 한 변이 x cm인 정사각형을 잘라내고 접어 상자를 만들어요. // Squares of side x cm are cut from the corners of a 12 cm by 8 cm sheet, which is folded into an open box.
? 부피 V(x)를 식으로 쓰고, 그래프가 x축과 만나는 점들이 실제로 무엇을 뜻하는지 말하세요. // Write the volume V(x), and say what each x-intercept means for the box.
- 밑면의 가로와 세로는 2x씩 줄어든다 // The base loses 2x each way
- 영점마다 상자의 모습을 상상한다 // Picture the box at each zero
> V(x) = x(12 − 2x)(8 − 2x)
> x = 0: 높이가 0 || x = 0: no height
> x = 4: 세로가 0 || x = 4: no width
> x = 6: 가로가 0 (이미 만들 수 없다) || x = 6: no length (already impossible)
^ V(1) = 60, V(2) = 64, V(3) = 36. 0과 4 사이에서만 상자가 돼요. // V(1) = 60, V(2) = 64, V(3) = 36: a box only between 0 and 4.
? x가 아주 커지면 V(x)는 어떻게 될까요? 실제 상자에도 해당될까요? // What happens to V(x) as x grows very large? Does it apply to the box?
> 4x^3 − 40x^2 + 96x → ∞ :: 최고차항 4x^3 이 정한다 // The leading term 4x^3 decides
> 0 < x < 4 를 벗어나 해당되지 않는다 || no: outside 0 < x < 4
? y = (x − 1)^2 (x − 5) 모양의 길이 땅(x축)과 만나는 두 곳에서 어떻게 다를까요? // A path y = (x − 1)^2 (x − 5) meets the ground (x-axis) at two places. How do they differ?
> x = 1 (중복도 2): 닿고 되돌아온다 || x = 1 (multiplicity 2): touches and turns back
> x = 5 (중복도 1): 뚫고 지나간다 || x = 5 (multiplicity 1): crosses
! V(7) = 7 × (−2) × (−6) = 84 이니 큰 상자이다 :: 가로와 세로가 음수인 상자는 없다. 뜻이 있는 범위를 먼저 정한다 // V(7) = 7 × (−2) × (−6) = 84, a big box :: No box has negative sides. Fix the meaningful domain first
* 영점의 뜻과 식이 통하는 범위를 함께 말한다. // Say what the zeros mean and where the model makes sense.
---
: 종이 한 장의 네 귀를 잘라 접으면 상자가 돼요. 얼마나 잘라야 가장 많이 담길까요? // Cut the corners from a sheet, fold, and you have a box. How big should the cuts be?
$ x(12 − 2x)(8 − 2x) :: 높이는 자른 길이 x, 밑면은 양쪽에서 잘리니까 2x씩 짧아져요. // The height is the cut x, and the base loses 2x each way.
? x가 0이면 어떤 상자일까요? 4이면요? // What box is it when x is 0? When x is 4?
: 0이면 그냥 종이, 4이면 세로가 다 잘려서 바닥이 없어요. 둘 다 부피가 0이죠. // At 0 it is just paper. At 4 the width is all cut away. Both have no volume.
$ x = 0,   4,   6 :: 그래프가 축을 지나는 세 곳에 이렇게 이야기가 있어요. 6은 식에는 있지만 종이로는 만들 수 없죠. // Each crossing has a story. 6 is in the formula, but not in real paper.
$ V(1) = 60,   V(2) = 64,   V(3) = 36 :: 가장 큰 곳은 1과 2 사이. 약 1.6센티미터에서 67.6이에요. // The largest is between 1 and 2: about 67.6 at 1.6 centimetres.
: 식은 어디서나 계산이 되지만, 세상은 그렇지 않아요. 어디까지 진짜인지 꼭 함께 쓰세요. // A formula works everywhere, but the world does not. Always state where it is real.
: 이렇게 뜻이 있는 범위를 정하는 것이 AP 시험에서도 꼭 묻는 능력이에요. // Choosing a meaningful domain is a skill the AP exam loves to test.
# 커피를 몇 잔 팔아야 할까? // How many cups before it pays?
@ gr; -6,125,-1.6,17; J4.2,120|H60,0,3; Y3; p20,6; p60,4; x20; x60; y3; y6 :: 한 잔에 드는 평균 비용 A(x) = {3x + 60|x} (달러). 점선은 3달러 // Average cost per cup A(x) = {3x + 60|x} in dollars. The dashed line is $3
k 5,4
~ 축제에서 커피를 팔아요. 기계를 빌리는 데 60달러, 한 잔마다 재료비 3달러가 들어요. x잔을 만들 때 한 잔에 드는 평균 비용은 A(x) = {3x + 60|x} (달러)예요. // You sell coffee at a festival. Renting the machine costs $60 and each cup $3. The average cost per cup for x cups is A(x) = {3x + 60|x} dollars.
? 한 잔에 5달러를 받을 때 손해를 보지 않으려면 몇 잔을 팔아야 할까요? 아주 많이 만들면 한 잔의 비용은 얼마에 가까워질까요? // At $5 a cup, how many must you sell to break even? What does the cost per cup approach for huge numbers?
- A(x) = 5 를 푼다 // Solve A(x) = 5
- 수평점근선을 찾는다 // Find the horizontal asymptote
> 3x + 60 = 5x → x = 30 :: 30잔 // 30 cups
> A(x) = 3 + {60|x} → 3 :: 수평점근선 y = 3 // Horizontal asymptote y = 3
^ A(20) = 6, A(60) = 4, A(600) = 3.1
? 수직점근선 x = 0 은 어떤 뜻일까요? // What does the vertical asymptote x = 0 mean here?
> A(1) = 63 :: 몇 잔 안 만들면 한 잔의 비용이 아주 비싸진다 // With only a few cups, each one is hugely expensive
? r(x) = {x^2 − 9|x^2 − 5x + 6} 의 그래프에서 구멍과 점근선을 모두 찾으세요. // Find the hole and all asymptotes of r(x) = {x^2 − 9|x^2 − 5x + 6}.
> {(x − 3)(x + 3)|(x − 3)(x − 2)} = {x + 3|x − 2} (x ≠ 3)
> 구멍 (3, 6) || hole (3, 6) :: 약분되는 인수 // The factor that cancels
> 점근선 x = 2, y = 1 || asymptotes x = 2, y = 1
! 분모가 0이면 언제나 점근선이다 :: 약분되면 구멍이다 // A zero denominator always gives an asymptote :: If the factor cancels, it is a hole
* 수평점근선은 "아주 오래, 아주 많이"의 답이다. // A horizontal asymptote answers "in the long run".
---
: 축제에서 커피 가게를 열었어요. 한 잔에 5달러면 남는 장사일까요? // You open a coffee stand. Is $5 a cup a good deal?
$ {3x + 60|x} :: 기계를 빌린 60달러를 잔마다 나누어 짊어져요. 그래서 x로 나누죠. // The 60 dollar rent is shared among the cups, so divide by x.
? 딱 한 잔만 만들면 그 커피는 얼마짜리일까요? // If you make just one cup, what does it cost?
$ A(1) = 63 :: 63달러! 세상에서 가장 비싼 커피네요. x가 0에 가까워지면 끝없이 비싸져요. // 63 dollars! Near 0 the cost shoots up without limit.
$ 3x + 60 = 5x   →   x = 30 :: 30잔을 팔면 딱 본전. 31잔째부터 돈을 벌어요. // At 30 cups you break even. From the 31st, you earn.
$ 3 + {60|x} → 3 :: 많이 만들수록 빌린 값이 잘게 나뉘어 3달러에 가까워져요. 하지만 3달러보다 싸질 수는 없어요. // The more you make, the thinner the rent is spread. But it never gets below 3 dollars.
: 큰 공장의 물건이 싼 까닭이 바로 이거예요. 고정된 비용을 수백만 개로 나누니까요. // That is why big factories are cheap: a fixed cost shared by millions.
: 점근선은 그냥 점선이 아니라, 넘을 수 없는 한계라는 이야기를 담고 있답니다. // An asymptote is not just a dashed line. It tells of a limit you cannot pass.
`;

  W.pc2 = `
# 시급이 오르는 두 가지 약속 // Two promises about a raise
@ tb; 해//year,0,5,10/A ($),20,25,30/B ($),20,24.33,29.60 :: A는 해마다 1달러씩, B는 해마다 4%씩 오른다 // A adds $1 each year, B adds 4% each year
k 1
~ 시급 20달러로 일을 시작해요. A 회사는 해마다 1달러씩, B 회사는 해마다 4%씩 올려 준대요. // A job starts at $20 an hour. Company A adds $1 a year. Company B adds 4% a year.
? n년 뒤의 시급을 각각 식으로 쓰고, 10년 뒤와 20년 뒤에 어느 쪽이 많은지 비교하세요. (1.04^10 ≈ 1.480, 1.04^20 ≈ 2.191) // Write each wage after n years, and compare them after 10 and 20 years. (1.04^10 ≈ 1.480, 1.04^20 ≈ 2.191)
- 해마다 더하는지 곱하는지 본다 // See whether each year adds or multiplies
- 같은 수를 더하면 일차, 같은 수를 곱하면 지수 모형 // Adding the same: linear. Multiplying by the same: exponential
> A(n) = 20 + n, B(n) = 20 × 1.04^n
> n = 10: A = 30, B ≈ 29.60 :: A가 많다 // A is ahead
> n = 20: A = 40, B ≈ 43.82 :: B가 앞선다 // B has overtaken
^ 1년째에는 21과 20.8. B는 천천히 시작해 뒤에서 앞질러요. // In year 1: 21 against 20.8. B starts slowly and overtakes later.
? 표의 y값이 6, 12, 24, 48 (x = 0, 1, 2, 3)일 때 알맞은 모형은 무엇일까요? // The y-values are 6, 12, 24, 48 at x = 0, 1, 2, 3. Which model fits?
> 비가 늘 2 → y = 6 × 2^x || the ratio is always 2 → y = 6 × 2^x
? 지수 모형이 f(2) = 12, f(5) = 96 을 지나요. f(x)를 구하세요. // An exponential model has f(2) = 12 and f(5) = 96. Find f(x).
> r^3 = {96|12} = 8 → r = 2
> f(x) = 12 × 2^(x − 2) = 3 × 2^x
! 해마다 4%이니 10년이면 40% 오른다 :: 오른 값에서 또 4%가 오른다. 약 48% 오른다 // 4% a year is 40% in 10 years :: Each 4% is of the raised wage: about 48%
* 차가 일정하면 일차, 비가 일정하면 지수. // Constant difference: linear. Constant ratio: exponential.
---
: 두 회사에서 일하자는 제안을 받았어요. 시작은 똑같이 20달러. 어디가 좋을까요? // Two job offers, both starting at 20 dollars an hour. Which is better?
$ +1,  +1,  +1    vs    × 1.04,  × 1.04 :: 하나는 더하고, 하나는 곱해요. 이 차이가 전부예요. // One adds, the other multiplies. That is the whole difference.
? 첫해에는 누가 더 많이 줄까요? // Who pays more after the first year?
$ 21   vs   20.80 :: 더하는 회사가 이겨요. 20센트 차이죠. // The adding company, by 20 cents.
$ n = 10:   30   vs   29.60 :: 10년이 지나도 아직 앞서지만 차이가 줄었어요. // After 10 years it is still ahead, but barely.
$ n = 20:   40   vs   43.82 :: 20년 뒤에는 역전! 곱하기는 처음에는 느려도 반드시 앞지릅니다. // After 20 years, overtaken! Multiplying is slow at first but always wins.
: 그러니 짧게 일할 거면 더하기, 오래 일할 거면 곱하기. 답은 얼마나 오래인지에 달렸어요. // A short job: take the adding. A long one: take the multiplying. It depends on how long.
: 표를 받으면 먼저 빼 보고, 그다음 나눠 보세요. 일정한 쪽이 모형을 알려 줘요. // Given a table, first subtract, then divide. Whichever stays constant names the model.
# 지진의 크기를 로그로 // Logs for earthquakes
@ tb; M,4,5,6,7/E,1,31.6,1000,31623 :: 규모가 1 커지면 에너지는 약 31.6배 // Each step in magnitude is about 31.6 times the energy
k 2,3
~ 지진의 규모 M과 에너지 E(줄)는 log E = 4.8 + 1.5M 의 관계가 있어요. // The magnitude M of an earthquake and its energy E (joules) satisfy log E = 4.8 + 1.5M.
? 규모 7인 지진의 에너지는 규모 5인 지진의 몇 배일까요? // How many times the energy of a magnitude 5 earthquake has a magnitude 7?
- 두 식을 빼서 log 의 차를 구한다 // Subtract the two equations
- 로그의 차는 비의 로그이다 // A difference of logs is the log of a ratio
> log E₇ − log E₅ = 1.5 × 2 = 3
> {E₇|E₅} = 10^3 = 1000 :: 1000배 // 1000 times
^ 1.5를 곱한 다음 10의 거듭제곱: 규모 1 차이는 10^1.5 ≈ 31.6배 // One step is 10^1.5 ≈ 31.6 times
? E를 세미로그 그래프(세로축이 log E)에 그리면 어떤 모양일까요? // What does E look like on a semi-log plot (log E on the vertical axis)?
> 기울기 1.5, 절편 4.8인 직선 || a line with slope 1.5 and intercept 4.8 :: 지수함수는 세미로그 종이에서 곧아진다 // Exponentials become straight on semi-log paper
? 세균 수의 세미로그 그래프가 log y = 0.3x + 2 인 직선이에요. y를 x의 식으로 쓰고 뜻을 말하세요. // On a semi-log plot the number of bacteria follows log y = 0.3x + 2. Write y in terms of x and interpret it.
> y = 10^2 × (10^0.3)^x ≈ 100 × 2^x
> 처음 100마리, 한 시간마다 약 2배 || 100 at first, doubling about every hour
! 규모 7은 5의 1.4배쯤 세다 :: 규모는 로그이다. 1이 커질 때마다 에너지를 곱한다 // Magnitude 7 is about 1.4 times as strong as 5 :: Magnitude is a log. Each step multiplies the energy
* 로그 눈금에서 더하기는 실제로는 곱하기다. // Adding on a log scale is multiplying in real life.
---
: 규모 5의 지진과 규모 7의 지진. 숫자는 2밖에 차이가 안 나는데 왜 7은 도시를 무너뜨릴까요? // Magnitude 5 and magnitude 7: only 2 apart. Why does a 7 flatten a city?
$ log E = 4.8 + 1.5M :: 규모는 에너지에 로그를 씌운 수예요. 너무 큰 수를 작게 줄여 쓴 거죠. // Magnitude is the log of energy, shrinking huge numbers to small ones.
? 규모가 2 커지면 로그 E는 얼마나 커질까요? // When the magnitude goes up 2, how much does log E go up?
$ 1.5 × 2 = 3 :: 3만큼이요. 그런데 로그가 3 커졌다는 건 진짜 에너지가 10의 세제곱배라는 뜻이에요. // By 3. But 3 more in the log means 10 cubed times in real energy.
$ 10^3 = 1000 :: 천 배! 숫자 2의 차이 뒤에 천 배가 숨어 있었어요. // A thousand times! That was hiding behind the 2.
$ log y = 0.3x + 2 :: 과학자는 빠르게 느는 것을 로그 종이에 그려요. 그러면 하늘로 치솟던 곡선이 얌전한 직선이 되거든요. // Scientists plot fast growth on log paper, where the wild curve becomes a calm straight line.
: 직선이면 지수적으로 늘고 있다는 뜻. 기울기는 얼마나 빨리 느는지를 말해 줘요. // A straight line there means exponential growth, and its slope says how fast.
: 소리의 데시벨도, 산성도 pH도 로그예요. 숫자가 조금 달라도 실제로는 크게 다르답니다. // Decibels and pH are logs too. A small change in the number is a big change in reality.
# 어떤 모형이 가장 잘 맞을까? // Which model fits best?
@ gr; -0.5,5.6,-3,3; p1,1.5; p2,-1; p3,-2; p4,-1; p5,1.5; y2; y-2; x5 :: 직선으로 맞춘 뒤의 잔차. 골짜기 모양이 남아 있다 // Residuals after fitting a line: a valley shape is left over
k 4,5
~ 자동차가 멈추기까지의 거리를 속력을 바꿔 가며 다섯 번 재었어요. 직선 모형을 맞추고 잔차(실제 − 예측)를 그렸더니 그림처럼 나왔어요. // Stopping distances were measured at five speeds. A line was fitted, and its residuals (actual − predicted) look like the picture.
? 직선 모형은 알맞을까요? 잔차를 보고 판단하고, 더 나은 모형을 제안하세요. // Is a line appropriate? Judge by the residuals and suggest a better model.
- 잔차의 부호를 왼쪽부터 적는다 // List the signs of the residuals from the left
- 무늬가 있는지 본다 // Look for a pattern
> +, −, −, −, + → U자 무늬 || +, −, −, −, + → a U-shaped pattern
> 직선은 알맞지 않다 || a line is not appropriate :: 좋은 모형의 잔차는 무늬 없이 흩어진다 // Good residuals scatter with no pattern
> 이차함수 모형이 낫다 || a quadratic model is better :: 멈추는 거리는 속력의 제곱에 가깝게 늘어난다 // Stopping distance grows roughly with speed squared
^ 양 끝에서는 실제가 더 크고 가운데에서는 작으니, 자료가 위로 휘어 있어요. // Actual values are higher at both ends and lower in the middle, so the data curve upwards.
? 실제 거리가 48 m, 모형의 예측이 45 m일 때 잔차는 얼마이고 무슨 뜻일까요? // The actual distance is 48 m and the prediction 45 m. What is the residual and what does it mean?
> 48 − 45 = 3 (m) :: 모형이 3 m 작게 예측했다 // The model is 3 m too low
? 놀이기구의 높이가 0초에 1 m, 10초에 가장 높은 21 m, 20초에 다시 1 m로 되풀이돼요. 알맞은 모형을 만드세요. // A ride is at 1 m at 0 s, at its top of 21 m at 10 s, and back at 1 m at 20 s, repeating. Build a model.
> 가운데 11, 진폭 10, 주기 20 || middle 11, amplitude 10, period 20
> h = 11 − 10 cos {πt|10}
! 잔차의 합이 0에 가까우니 좋은 모형이다 :: 합이 아니라 무늬를 본다. 무늬가 남으면 놓친 것이 있다 // The residuals add to about 0, so it is good :: Look at the pattern, not the sum. A pattern means something was missed
* 잔차에 무늬가 없으면 모형이 자료의 이야기를 다 들은 것이다. // No pattern in the residuals: the model has heard everything the data had to say.
---
: 자동차가 두 배로 빠르면 멈추는 거리도 두 배일까요? 자료에 직선을 대어 봤어요. // Twice the speed, twice the distance to stop? We laid a line over the data.
$ 1.5,  −1,  −2,  −1,  1.5 :: 실제 값에서 예측한 값을 뺀 것이 잔차예요. 직선이 놓친 나머지죠. // Actual minus predicted is the residual: what the line missed.
? 이 숫자들에서 무늬가 보이나요? // Do you see a pattern?
: 양 끝은 플러스, 가운데는 마이너스. 골짜기 모양이에요! 직선이 못 본 휘어짐이 남아 있는 거예요. // Plus at the ends, minus in the middle. A valley! The bend that the line could not see is still there.
: 좋은 모형이라면 잔차가 아무렇게나 흩어져야 해요. 비가 땅에 떨어진 자국처럼요. // With a good model they scatter at random, like raindrops on the ground.
$ d ≈ kv^2 :: 그래서 이차함수로 바꿔요. 속력이 두 배면 멈추는 거리는 네 배쯤이 되죠. // So use a quadratic. Double the speed, about four times the distance.
: 운전할 때 꼭 기억할 이야기예요. 조금만 빨라져도 훨씬 늦게 멈춘답니다. // Remember this when you drive: a little faster means much longer to stop.
: 모형을 고르는 순서는 이래요. 그려 보고, 맞춰 보고, 잔차를 보고, 다시 고치기. // The order is: plot, fit, check the residuals, and improve.
`;

  W.pc3 = `
# 휠체어 경사로의 각도 // The angle of a wheelchair ramp
@ rt; 12; 1; ? :: 높이 1에 가로 12인 경사로 // A ramp that rises 1 for every 12 across
k 1,3
~ 온타리오의 휠체어 경사로는 높이 1 m마다 가로로 적어도 12 m가 되어야 안전해요. // A safe wheelchair ramp in Ontario runs at least 12 m across for every 1 m of height.
? 가장 가파른 경사로는 땅과 몇 도를 이룰까요? // What angle does the steepest allowed ramp make with the ground?
- 탄젠트 값을 구한다 // Find the tangent
- 역탄젠트로 각을 구한다 // Use the inverse tangent
> tan θ = {1|12}
> θ = arctan {1|12} ≈ 4.8° :: arctan의 값은 −90°와 90° 사이 // arctan gives values between −90° and 90°
^ tan 4.8° ≈ 0.084 ≈ {1|12}
? 이 경사로의 sin θ를 계산기 없이 정확히 구하세요. // Find sin θ for this ramp exactly, without a calculator.
> 빗변 √(1 + 144) = √(145) || hypotenuse √(1 + 144) = √(145)
> sin(arctan {1|12}) = {1|√(145)} :: 직각삼각형을 그린다 // Draw the right triangle
? arccos(cos {5π|3}) 의 값은 얼마일까요? // What is arccos(cos {5π|3})?
> cos {5π|3} = {1|2}
> {π|3} :: arccos의 값은 0과 π 사이에만 있다 // arccos gives only values from 0 to π
! arctan {1|12} = {1|tan 1/12} :: arctan은 거꾸로 묻는 함수이지 역수가 아니다 // arctan {1|12} = {1|tan 1/12} :: arctan asks the reverse question. It is not a reciprocal
* 비를 알 때 각을 묻는 함수가 역삼각함수다. // Inverse trig functions turn a ratio back into an angle.
---
: 휠체어 경사로는 너무 가파르면 위험해요. 규칙은 높이 1에 가로 12. 몇 도쯤 될까요? // A ramp that is too steep is dangerous. The rule is 1 up for 12 across. What angle is that?
? 여러분은 몇 도라고 짐작하나요? 10도? 15도? // What is your guess? 10 degrees? 15?
$ tan θ = {1|12} :: 높이를 가로로 나눈 것이 탄젠트예요. 비는 알고 각은 모르죠. // Height over run is the tangent. We know the ratio, not the angle.
$ θ = arctan {1|12} ≈ 4.8° :: 거꾸로 묻는 함수, 아크탄젠트에게 물어보면 5도도 안 돼요! // Ask the function that works backwards, arctangent: not even 5 degrees!
: 작아 보여도 휠체어를 미는 사람에게는 꽤 힘든 비탈이에요. // It looks small, but it is hard work for someone pushing a chair.
$ sin(arctan {1|12}) = {1|√(145)} :: 합성은 무섭지 않아요. 높이 1, 가로 12인 삼각형을 그리면 빗변이 바로 나와요. // Compositions are not scary. Draw the triangle with 1 and 12 and the hypotenuse appears.
$ arccos(cos {5π|3}) = {π|3} :: 하지만 조심하세요. 역함수는 정해진 구간의 각만 대답해요. 3분의 5파이를 넣어도 3분의 파이가 나오죠. // Careful, though. The inverse answers only from a fixed range, so 5 pi over 3 comes back as pi over 3.
: 같은 비를 가진 각은 무수히 많아서, 대표 하나를 뽑기로 약속한 거예요. // Endless angles share a ratio, so we agreed on one representative.
# 움직이는 등대 불빛 // The sweeping lighthouse beam
@ rt; 50; 86.6; 100; 60° :: 등대는 해안에서 50 m. 불빛이 60° 돌았을 때 // The lighthouse is 50 m from the shore; the beam has turned 60°
k 2,3
~ 해안에서 50 m 떨어진 등대의 불빛이 돌고 있어요. 가장 가까운 곳에서 θ만큼 돌았을 때 등대에서 해안까지 불빛의 길이를 L이라고 해요. // A lighthouse beam turns 50 m from a straight shore. Let L be the length of the beam to the shore when it has turned θ from the nearest point.
? L을 θ의 식으로 나타내고, θ = 60° 일 때의 길이를 구하세요. // Write L in terms of θ, and find it for θ = 60°.
- 50은 직각삼각형에서 θ에 붙은 변이다 // The 50 is the side next to θ
- 코사인으로 식을 세우고 L로 푼다 // Write a cosine equation and solve for L
> cos θ = {50|L} → L = 50 sec θ
> 50 sec 60° = 50 × 2 = 100 (m)
^ 해안을 따라간 거리는 50 tan 60° ≈ 86.6, 50^2 + 86.6^2 ≈ 100^2 // Along the shore it is 50 tan 60° ≈ 86.6, and 50^2 + 86.6^2 ≈ 100^2
? θ가 90°에 가까워지면 L은 어떻게 될까요? 그래프로는 어떻게 보일까요? // What happens to L as θ nears 90°? How does it look on the graph?
> cos θ → 0 이므로 L → ∞ || cos θ → 0, so L → ∞
> 수직점근선 θ = {π|2} || a vertical asymptote at θ = {π|2} :: 불빛이 해안과 나란해져 닿지 않는다 // The beam becomes parallel to the shore
? tan θ = 3 이고 θ가 제1사분면의 각일 때 sec θ를 구하세요. // If tan θ = 3 with θ in the first quadrant, find sec θ.
> sec^2 θ = 1 + tan^2 θ = 10 → √(10)
! sec θ = {1|sin θ} :: sec은 cos의 역수, csc가 sin의 역수이다 // sec θ = {1|sin θ} :: sec is the reciprocal of cos; csc goes with sin
* 코사인이 분모에 오면 sec으로 쓰고, 0이 되는 곳에 점근선을 세운다. // A cosine in the denominator is a sec, with asymptotes where it is 0.
---
: 밤바다의 등대 불빛이 해안을 훑고 지나가요. 멀어질수록 휙 하고 빨라지는 걸 본 적 있나요? // A lighthouse beam sweeps the shore. Have you noticed it race away in the distance?
? 등대에서 해안까지 불빛의 길이는 각에 따라 어떻게 변할까요? // How does the length of the beam depend on the angle?
$ cos θ = {50|L} :: 가장 가까운 거리 50이 각에 붙은 변, 불빛 L이 빗변이에요. // The nearest distance, 50, is beside the angle and the beam is the hypotenuse.
$ L = {50|cos θ} = 50 sec θ :: 엘에 대해 풀면 코사인이 분모로 가요. 이런 일이 하도 많아서 시컨트라는 이름을 붙였죠. // Solve for L and cosine goes below. It happens so often that it has its own name, secant.
$ 60°:  100,    80°:  288,    89°:  2865 :: 60도에서 100미터, 80도에서 288미터, 89도에서는 거의 3킬로미터! // 100 metres at 60 degrees, 288 at 80, and nearly 3 kilometres at 89!
: 90도가 되면 불빛이 해안과 나란해져서 영영 닿지 않아요. 그래프에서는 점근선이죠. // At 90 the beam is parallel to the shore and never lands: an asymptote on the graph.
$ 1 + tan^2 θ = sec^2 θ :: 해안을 따라간 거리와 불빛의 길이도 피타고라스로 이어져 있어요. // The distance along the shore and the beam are tied by Pythagoras.
: 시컨트를 외우려 하지 말고, 분모에 간 코사인이라고 생각하세요. // Do not memorize secant. Think of it as a cosine gone downstairs.
# 두 소리가 만나면 // When two sounds meet
@ gr; -0.6,7,-2.7,2.8; J0,6.6|S2,1,0,1.0472; Y1; p0,1.732; y1; y2; x6.28; p1.571,1; p5.76,1 :: 합쳐진 소리 y = sin x + √(3) cos x = 2 sin (x + {π|3}) // The combined sound y = sin x + √(3) cos x = 2 sin (x + {π|3})
k 4,5
~ 두 스피커에서 sin x 와 √(3) cos x 의 소리가 함께 나와요. // Two speakers play sin x and √(3) cos x together.
? 합쳐진 소리를 하나의 사인으로 나타내고 가장 큰 세기를 구하세요. // Write the combined sound as a single sine and find its greatest strength.
- √(a^2 + b^2) 으로 묶는다 // Take out √(a^2 + b^2)
- 덧셈정리를 거꾸로 쓴다 // Run the sum formula backwards
> 2({1|2} sin x + {√(3)|2} cos x) :: √(1 + 3) = 2 로 묶는다 // Take out √(1 + 3) = 2
> = 2(sin x cos {π|3} + cos x sin {π|3}) = 2 sin (x + {π|3})
> 최댓값 2 || greatest value 2
^ x = 0: √(3) = 2 sin {π|3}
? 0 ≤ x < 2π 에서 소리의 세기가 1이 되는 x를 모두 구하세요. // Find every x in 0 ≤ x < 2π where the sound equals 1.
> sin (x + {π|3}) = {1|2}
> x + {π|3} = {5π|6}, {13π|6} :: {π|3} 부터 한 바퀴 안에서 찾는다 // Search one turn starting at {π|3}
> x = {π|2}, {11π|6}
? cos 2x = sin x (0 ≤ x < 2π)를 푸세요. // Solve cos 2x = sin x (0 ≤ x < 2π).
> 1 − 2 sin^2 x = sin x → (2 sin x − 1)(sin x + 1) = 0 :: 배각공식 // Double angle
> x = {π|6}, {5π|6}, {3π|2}
! 두 소리의 최댓값을 더한 1 + √(3)이 최댓값이다 :: 두 소리가 가장 커지는 때가 다르다 // The greatest is 1 + √(3), the sum of the two :: They peak at different moments
* a sin x + b cos x 의 최댓값은 √(a^2 + b^2). // The greatest value of a sin x + b cos x is √(a^2 + b^2).
---
: 두 스피커에서 서로 다른 소리가 나오면, 합쳐진 소리는 얼마나 클까요? // Two speakers play different waves. How loud is the mixture?
? 하나는 가장 클 때 1, 하나는 1.73. 더하면 2.73일까요? // One peaks at 1, the other at 1.73. Is it 2.73 together?
: 아니에요. 한쪽이 꼭대기일 때 다른 쪽은 바닥 쪽에 있거든요. 같은 때에 꼭대기가 아니에요. // No. When one is at its peak the other is not. They do not peak together.
$ √(1^2 + 3) = 2 :: 비밀의 수는 2. 피타고라스처럼 제곱해서 더하고 루트를 씌워요. // The secret number is 2: square, add, take the root, like Pythagoras.
$ 2(sin x cos {π|3} + cos x sin {π|3}) :: 2로 묶고 나면 덧셈정리의 모양이 나타나요. // Take out the 2 and the sum formula appears.
$ 2 sin (x + {π|3}) :: 놀랍게도 합쳐진 소리도 그냥 하나의 사인이에요. 조금 일찍 시작할 뿐이죠! // Amazingly, the mixture is a single sine that just starts a little early!
: 이제 방정식도 쉬워요. 사인이 하나뿐이니까요. 구간도 함께 밀어 주는 것만 잊지 마세요. // Now equations are easy, with only one sine. Just remember to shift the interval too.
: 소음을 지우는 헤드폰은 이 원리로 반대쪽 파도를 만들어 소리를 0으로 만든답니다. // Noise-cancelling headphones use this to make an opposite wave and bring the sound to 0.
`;

  W.pc4 = `
# 레이더에 나타난 배 // A ship on the radar
@ polar; 2; 0; 1; 5; 10; 53.13 :: 레이더 화면. 배는 중심에서 10 km, 각 53.1° // The radar screen: a ship 10 km out at 53.1°
k 1,2
~ 레이더는 배의 위치를 거리와 각으로 알려 줘요. 화면에 (10, 53.1°)라고 나왔어요. 단위는 km이고 sin 53.1° ≈ 0.8, cos 53.1° ≈ 0.6 이에요. // A radar gives positions as a distance and an angle. It shows a ship at (10, 53.1°), in km. Use sin 53.1° ≈ 0.8 and cos 53.1° ≈ 0.6.
? 배는 레이더에서 동쪽으로 몇 km, 북쪽으로 몇 km 떨어진 곳에 있을까요? // How far east and how far north of the radar is the ship?
- 직각삼각형을 그린다 // Draw the right triangle
- x = r cos θ, y = r sin θ 를 쓴다 // Use x = r cos θ and y = r sin θ
> x = 10 × 0.6 = 6 (km)
> y = 10 × 0.8 = 8 (km)
^ 6^2 + 8^2 = 100 = 10^2
? 다른 배는 서쪽으로 4 km, 북쪽으로 4 km에 있어요. 레이더에는 어떻게 나올까요? // Another ship is 4 km west and 4 km north. What will the radar show?
> r = √(16 + 16) = 4√(2)
> θ = 135° :: 제2사분면. arctan(−1) = −45° 에 180°를 더한다 // Second quadrant: add 180° to arctan(−1) = −45°
? (4, 30°)와 같은 위치를 r이 음수인 극좌표로 나타내세요. // Name the point (4, 30°) with a negative r.
> (−4, 210°) :: 210°를 보고 뒤로 4만큼 간다 // Face 210° and step back 4
! 서쪽 4, 북쪽 4의 각은 arctan(−1) = −45° 이다 :: 계산기는 오른쪽 반만 안다. 어느 사분면인지 그림으로 확인한다 // The angle for 4 west, 4 north is −45° :: The calculator knows only the right half. Check the quadrant
* 극좌표는 "저쪽으로 얼마나"라고 말하는 방법이다. // Polar coordinates say "that way, this far".
---
: 저기 봐! 하고 손가락으로 가리킬 때, 우리는 방향과 거리로 말해요. 레이더도 똑같아요. // When you point and say look over there, you use a direction and a distance. So does radar.
$ (10,  53.1°) :: 중심에서 10킬로미터, 동쪽에서 53.1도 돌아간 방향. // 10 kilometres out, turned 53.1 degrees from east.
? 지도에 표시하려면 동쪽으로 몇, 북쪽으로 몇이 필요해요. 어떻게 바꿀까요? // A map needs east and north. How do we convert?
$ x = 10 cos 53.1° = 6,    y = 10 sin 53.1° = 8 :: 코사인이 옆으로, 사인이 위로. 6킬로미터와 8킬로미터! // Cosine goes across, sine goes up: 6 and 8 kilometres!
$ (−4, 4)   →   (4√(2),  135°) :: 거꾸로 바꿀 때가 위험해요. 계산기는 마이너스 45도라고 말하지만, 배는 북서쪽에 있죠. 반대 방향이에요! // Going back is risky. The calculator says minus 45 degrees, but the ship is north-west: the opposite way!
: 그러니 꼭 그림을 그려서 어느 쪽인지 확인하세요. // So always sketch it and check the direction.
$ (4, 30°) = (4, 390°) = (−4, 210°) :: 재미있게도 한 곳의 이름이 여러 개예요. 한 바퀴 더 돌아도, 뒤돌아서 뒤로 걸어도 같은 곳이죠. // Funny enough, one place has many names. Turn once more, or turn around and walk backwards.
: 이름은 많아도 배는 한 척. 이것이 극좌표의 재미랍니다. // Many names, one ship. That is the fun of polar coordinates.
# 꽃잎 무늬 그리기 // Drawing a petal pattern
@ polar; 0; 3; 2 :: 장미 곡선 r = 3 cos 2θ // The rose r = 3 cos 2θ
k 4,3
~ 그림 그리는 로봇이 중심에서 거리 r을 바꾸며 돌아요. r = 3 cos 2θ 로 정했더니 꽃이 나왔어요. // A drawing robot turns while changing its distance r from the centre. With r = 3 cos 2θ it draws a flower.
? 꽃잎은 몇 장이고, 꽃잎의 끝은 어느 방향에 있을까요? // How many petals are there, and in which directions do they point?
- cos nθ 에서 n이 짝수이면 꽃잎은 2n장 // For cos nθ with n even there are 2n petals
- |r|이 가장 큰 각을 찾는다 // Find the angles where |r| is greatest
> n = 2 → 2 × 2 = 4 :: 4장 // 4 petals
> cos 2θ = ±1 → θ = 0°, 90°, 180°, 270°
> 길이는 모두 3 || each has length 3
^ θ = 45° 에서 r = 0. 꽃잎 사이로 중심을 지나요. // At θ = 45°, r = 0: it passes the centre between petals.
? 꽃잎이 5장이고 길이가 2인 꽃을 그리려면 어떤 식을 넣어야 할까요? // Which formula draws a flower with 5 petals of length 2?
> r = 2 cos 5θ :: n이 홀수이면 꽃잎은 n장 // For odd n there are n petals
? r = 4 cos θ 는 어떤 도형일까요? 직교좌표의 식으로 바꿔 확인하세요. // What shape is r = 4 cos θ? Convert it to x and y to check.
> r^2 = 4r cos θ → x^2 + y^2 = 4x
> (x − 2)^2 + y^2 = 4 :: 중심 (2, 0), 반지름 2인 원 // A circle with centre (2, 0) and radius 2
! r = 3 cos 2θ 의 꽃잎은 2장이다 :: 짝수이면 r이 음수일 때 새 꽃잎이 생겨 4장이 된다 // r = 3 cos 2θ has 2 petals :: For even n, negative r makes new petals: 4
* 장미의 꽃잎: n이 홀수이면 n장, 짝수이면 2n장. // Rose petals: n if n is odd, 2n if n is even.
---
: 짧은 식 하나로 꽃을 그릴 수 있다면 믿을 수 있나요? // Would you believe one short formula can draw a flower?
$ r = 3 cos 2θ :: 팔 길이를 늘였다 줄였다 하면서 빙글빙글 돌아요. // The arm grows and shrinks as the robot turns.
$ 0°: 3,    45°: 0,    90°: −3 :: 처음에는 3만큼 뻗었다가, 45도에서 0으로 줄고, 90도에서는 마이너스 3이 돼요. // It starts at 3, shrinks to 0 at 45 degrees, and becomes minus 3 at 90.
? 거리가 마이너스라니, 로봇은 어디에 점을 찍을까요? // A negative distance? Where does the robot draw?
: 90도를 보면서 뒤로 가요! 그래서 아래쪽에 꽃잎이 생기죠. // It faces 90 degrees and steps backwards, so the petal appears below!
$ n = 2 → 4,    n = 5 → 5 :: 짝수일 때는 이 뒷걸음 덕분에 꽃잎이 두 배, 홀수일 때는 뒷걸음이 앞에서 그린 꽃잎과 겹쳐요. // With even n the backward steps double the petals. With odd n they land on petals already drawn.
$ r = 4 cos θ   →   x^2 + y^2 = 4x :: 그럼 1이면요? 꽃잎 한 장, 그건 바로 동그란 원이에요. // And with n equal to 1? One petal, a perfect circle.
: 숫자만 바꿔서 여러분만의 꽃을 그려 보세요. 수학이 물감이 됩니다. // Change the numbers and draw your own flower. Mathematics is your paint.
# 가까워지고 있을까, 멀어지고 있을까? // Coming closer or moving away?
@ polar; 1; 2; 1 :: 안쪽 고리가 있는 리마송 r = 1 + 2 cos θ // The limaçon with an inner loop, r = 1 + 2 cos θ
k 5,4
~ 청소 로봇이 충전기(극)를 중심으로 r = 1 + 2 cos θ (m)를 따라 움직여요. // A cleaning robot moves around its charger, the pole, along r = 1 + 2 cos θ (m).
? θ가 0에서 {π|2} 로 커질 때 로봇은 충전기에 가까워질까요? 평균변화율을 구하세요. // As θ goes from 0 to {π|2}, is the robot getting closer? Find the average rate of change.
- 양 끝의 r을 구한다 // Find r at both ends
- r의 변화를 θ의 변화로 나눈다 // Divide the change in r by the change in θ
> r(0) = 3, r({π|2}) = 1
> {1 − 3|π/2} = −{4|π} ≈ −1.27 :: 1라디안에 평균 1.27 m씩 가까워진다 // Closer by about 1.27 m per radian
^ 이 구간에서 r은 양수이고 줄어드니 정말로 가까워져요. // Here r is positive and falling, so it really is coming closer.
? 로봇이 충전기에 닿는 각을 0 ≤ θ < 2π 에서 모두 구하세요. // At which angles in 0 ≤ θ < 2π does it reach the charger?
> cos θ = −{1|2} → θ = {2π|3}, {4π|3}
? θ가 {2π|3} 에서 π로 커질 때 r은 줄어드는데, 로봇은 멀어질까요 가까워질까요? // From θ = {2π|3} to π, r decreases. Is the robot getting closer or farther?
> r은 0에서 −1로 || r goes from 0 to −1
> |r|은 0에서 1로 커진다 → 멀어진다 || the distance grows from 0 to 1 → farther :: 이때 안쪽 고리를 그린다 // This draws the inner loop
! r이 줄어들면 늘 가까워진다 :: 거리는 |r|이다. r이 음수이면서 줄면 멀어진다 // Decreasing r always means closer :: The distance is |r|. If r is negative and falling, it moves away
* r의 부호와 변화를 함께 본다. // Watch both the sign of r and how it changes.
---
: 청소 로봇이 충전기 둘레를 묘한 모양으로 돌아요. 지금 충전기로 돌아오는 걸까요, 떠나는 걸까요? // A cleaning robot loops around its charger in an odd shape. Is it coming back or leaving?
$ r = 1 + 2 cos θ :: 극방정식에서 r은 충전기에서의 거리예요. 거의 그래요. // In a polar equation, r is the distance from the charger. Almost.
$ 0: 3   →   {π|2}: 1 :: 처음에는 3미터, 직각만큼 돌았을 때는 1미터. 가까워지고 있네요. // 3 metres at first, 1 after a right angle. It is coming closer.
$ {1 − 3|π/2} ≈ −1.27 :: 1라디안 돌 때마다 평균 1.27미터씩이에요. // About 1.27 metres for each radian turned.
? 그런데 r이 0을 지나 마이너스가 되면 어떻게 될까요? // But what if r passes 0 and goes negative?
$ {2π|3}: 0   →   π: −1 :: r은 여전히 줄어들지만 거리는 0에서 1로 늘어나요. 뒷걸음으로 멀어지는 중이에요! // r is still falling, but the distance grows from 0 to 1. It is backing away!
: 그래서 안쪽에 작은 고리가 하나 더 생겨요. 그림에서 찾아보세요. // That draws the little inner loop. Can you find it in the picture?
: AP 시험에서 가장 헷갈리는 곳이니 기억하세요. r의 부호와 늘고 줄음을 둘 다 본다! // This is the trickiest point on the AP exam: check the sign of r and its change, both!
`;

  W.pc5 = `
# 드론에게 길 알려 주기 // Giving a drone its route
@ gr; -0.8,9,-0.8,6.6; =; G1,1,7,5; p1,1,A; p7,5,B; p2.5,2; x7; y5 :: A(1, 1)에서 B(7, 5)까지 4초 동안 // From A(1, 1) to B(7, 5) in 4 seconds
k 3,2
~ 드론이 A(1, 1)에서 B(7, 5)까지 4초 동안 똑같은 빠르기로 곧게 날아가요. 단위는 m예요. // A drone flies straight from A(1, 1) to B(7, 5) in 4 seconds at a steady speed. Units are metres.
? t초 뒤의 위치 (x(t), y(t))를 쓰고, 1초 뒤의 위치를 구하세요. // Write its position (x(t), y(t)) after t seconds, and find it after 1 second.
- 가로와 세로의 1초당 변화를 구한다 // Find the change per second across and up
- 시작한 점에 더한다 // Add to the starting point
> {7 − 1|4} = 1.5, {5 − 1|4} = 1
> x(t) = 1 + 1.5t, y(t) = 1 + t (0 ≤ t ≤ 4)
> t = 1: (2.5, 2)
^ t = 4: (7, 5), B에 도착해요. // t = 4: (7, 5), at B.
? 드론의 속력은 1초에 몇 m일까요? // What is the drone's speed, in m per second?
> √(1.5^2 + 1^2) = √(3.25) ≈ 1.80 (m/s)
? 같은 길을 B에서 A로 2초 만에 돌아오는 식을 쓰세요. // Write the return trip from B to A in 2 seconds.
> x = 7 − 3t, y = 5 − 2t (0 ≤ t ≤ 2) :: 같은 길이라도 방향과 빠르기가 다르면 식이 다르다 // Same path, but a new direction and speed mean a new formula
! y = {2|3}x + {1|3} 이면 충분하다 :: 길만 알려 줄 뿐 언제 어디에 있는지는 모른다 // y = {2|3}x + {1|3} is enough :: It gives the path but not when the drone is where
* 매개변수함수는 길과 시간표를 함께 준다. // A parametric function gives the path and the timetable together.
---
: 드론에게 저기까지 날아가라고 말하고 싶어요. 어떤 말로 알려 주면 될까요? // You want a drone to fly over there. What language does it understand?
? 직선의 식 하나만 보내면 드론은 무엇을 모를까요? // If you send only the equation of the line, what will it not know?
: 언제 어디에 있어야 하는지를 몰라요. 그래서 시간 t를 넣은 식이 필요해요. // Where to be and when. So we need formulas with time t.
$ x:  1 → 7,    y:  1 → 5,    4 s :: 가로로 6미터, 세로로 4미터를 4초에 가요. // 6 metres across and 4 up, in 4 seconds.
$ x = 1 + 1.5t,    y = 1 + t :: 1초에 가는 만큼씩 시작점에 더하면 끝! // Add each second's share to the start, and that is it!
$ t = 1:  (2.5, 2) :: 1초 뒤에는 2.5, 2에 있어요. 정확한 시간표죠. // After 1 second it is at 2.5, 2. A precise timetable.
$ x = 7 − 3t,    y = 5 − 2t :: 돌아올 때는 같은 길이라도 식이 달라요. 빠르기도 두 배거든요. // Coming back, the path is the same but the formula is not: it is twice as fast.
: 만화영화의 모든 움직임도 이렇게 만들어요. 가로 하나, 세로 하나, 그리고 시간. // Every movement in animation is made this way: one formula across, one up, and time.
# 대관람차 위의 나 // Riding the Ferris wheel
@ gr; -14,14,-1.5,23; =; O0,12,10,10; G0,12,8.66,17; p0,2; p8.66,17; y2; y12; y22 :: 중심 (0, 12), 반지름 10 m. 아래에서 타서 40초에 한 바퀴 // Centre (0, 12), radius 10 m. You board at the bottom; one turn takes 40 s
k 4,2,1
~ 대관람차는 중심의 높이가 12 m, 반지름이 10 m이고 40초에 한 바퀴를 시계 반대 방향으로 돌아요. t = 0 일 때 가장 아래에서 타요. // A Ferris wheel has its centre 12 m up and a radius of 10 m, and turns counterclockwise once every 40 seconds. You board at the bottom at t = 0.
? t초 뒤의 위치를 매개변수함수로 쓰고, 20초 뒤의 위치를 구하세요. // Write your position after t seconds, and find it after 20 seconds.
- 1초에 도는 각을 구한다 // Find the angle per second
- 맨 아래에서 시작하게 만든다 // Make it start at the bottom
> {2π|40} = {π|20} :: 1초에 {π|20} 라디안 // {π|20} radians per second
> x = 10 sin {πt|20}, y = 12 − 10 cos {πt|20}
> t = 20: (0, 22) :: 맨 위 // The top
^ t = 0: (0, 2), t = 10: (10, 12). 아래에서 시작해 오른쪽으로 올라가요. // t = 0: (0, 2) and t = 10: (10, 12): up on the right side.
? 높이가 17 m보다 높은 시간은 한 바퀴에 몇 초일까요? // For how many seconds of each turn are you above 17 m?
> 12 − 10 cos {πt|20} = 17 → cos {πt|20} = −{1|2}
> {πt|20} = {2π|3}, {4π|3} → t = {40|3}, {80|3}
> {40|3} ≈ 13.3 (초) || {40|3} ≈ 13.3 (s)
? 타원 모양 트랙 {x^2|100} + {y^2|36} = 1 을 도는 장난감 기차의 위치를 매개변수함수로 쓰세요. // Write a parametric function for a toy train on the elliptical track {x^2|100} + {y^2|36} = 1.
> x = 10 cos t, y = 6 sin t :: cos^2 t + sin^2 t = 1 이므로 식이 맞는다 // It works because cos^2 t + sin^2 t = 1
! x = 10 cos {πt|20}, y = 12 + 10 sin {πt|20} :: 이 식은 오른쪽 끝에서 시작한다. 맨 아래에서 시작하도록 고친다 // x = 10 cos {πt|20}, y = 12 + 10 sin {πt|20} :: This starts at the right-hand side. Adjust it to start at the bottom
* 원운동 = 중심 + 반지름 × (cos, sin). 시작점과 방향을 맞춘다. // Circular motion = centre + radius × (cos, sin). Match the start and direction.
---
: 대관람차를 탔어요. 20초 뒤에 나는 어디쯤 있을까요? // You are on a Ferris wheel. Where will you be in 20 seconds?
$ (0, 12),   r = 10 :: 중심의 높이는 12미터, 팔의 길이는 10미터예요. // The centre is 12 metres up and the arm is 10 metres long.
$ {2π|40} = {π|20} :: 한 바퀴 2파이를 40초로 나누면 1초에 도는 각이에요. // Divide a full turn by 40 seconds to get the turn each second.
? 보통의 원은 오른쪽 끝에서 시작해요. 우리는 어디서 탔죠? // The usual circle starts at the far right. Where did we get on?
$ x = 10 sin {πt|20},   y = 12 − 10 cos {πt|20} :: 맨 아래예요! 그래서 t가 0일 때 높이가 2가 되도록, 코사인을 빼 줘요. // At the bottom! So subtract the cosine to make the height 2 at time 0.
$ t = 10: (10, 12),    t = 20: (0, 22) :: 확인해 봐요. 10초 뒤 오른쪽 옆, 20초 뒤 맨 꼭대기. 딱 반 바퀴네요. // Check: at 10 seconds on the right, at 20 at the very top. Exactly half a turn.
: 식이 맞는지 의심스러우면 쉬운 시각 몇 개를 넣어 보세요. 0초, 4분의 1바퀴, 반 바퀴. // If you doubt a formula, test easy moments: the start, a quarter turn, half a turn.
: 롤러코스터의 고리도, 달의 움직임도 이 사인과 코사인 짝으로 만들어요. // Roller coaster loops and the moon's motion are built from the same sine and cosine pair.
# 분수대의 물줄기 // The arc of a fountain
@ gr; -0.8,5.2,-0.8,5.2; =; J0,4|P-1,4,0; p2,4,(2, 4); x4; y4 :: 옆에서 본 물줄기. 가장 높은 곳은 (2, 4) // The arc from the side. Its top is (2, 4)
k 5,2
~ 분수대에서 물방울이 x = 2t, y = 8t − 4t^2 (m)를 따라 날아가요. t는 초예요. // A drop from a fountain flies along x = 2t, y = 8t − 4t^2 (m), with t in seconds.
? t를 없애 물줄기 모양의 식을 구하고, 어디에 떨어지는지 구하세요. // Remove t to find the shape of the arc, and find where the drop lands.
- 쉬운 식을 t로 푼다 // Solve the easier equation for t
- 다른 식에 넣는다 // Put it into the other
> t = {x|2}
> y = 8 × {x|2} − 4 × {x^2|4} = 4x − x^2 :: 포물선 // A parabola
> y = 0 → x = 4 (m) :: 실제 물줄기는 0 ≤ x ≤ 4 // The real arc is 0 ≤ x ≤ 4
^ t = 1: (2, 4), 식에 넣으면 4 × 2 − 4 = 4 // t = 1: (2, 4), and 4 × 2 − 4 = 4
? 물방울이 가장 높은 때와 높이를 구하세요. // When is the drop highest, and how high?
> y = −4(t − 1)^2 + 4 → t = 1, 4 m || y = −4(t − 1)^2 + 4 → t = 1, 4 m
? x = 3 cos t, y = 3 sin t (0 ≤ t ≤ π)에서 t를 없애고, 움직인 길을 정확히 말하세요. // Remove t from x = 3 cos t, y = 3 sin t (0 ≤ t ≤ π) and describe the path exactly.
> x^2 + y^2 = 9 :: 제곱해서 더한다 // Square and add
> y ≥ 0 인 위쪽 반원, (3, 0)에서 (−3, 0)으로 || the upper half-circle, from (3, 0) to (−3, 0)
! t를 없앤 식이 곧 움직인 길 전체이다 :: t의 범위만큼만 지나간다. 범위도 옮겨 적는다 // The equation without t is the whole path :: Only part is travelled. Carry the range over too
* t를 없애면 길이 보이고, t를 남기면 움직임이 보인다. // Remove t to see the path; keep t to see the motion.
---
: 공원의 분수에서 물방울이 예쁜 곡선을 그려요. 이 곡선의 이름은 무엇일까요? // Drops from a park fountain draw a pretty curve. What is it called?
$ x = 2t,    y = 8t − 4t^2 :: 옆으로는 늘 같은 빠르기, 위로는 중력 때문에 점점 느려져요. // Sideways it moves steadily. Upwards gravity slows it.
? 시간을 잊고 모양만 보고 싶다면 어떻게 할까요? // What if we want only the shape, not the time?
$ t = {x|2} :: t를 쫓아내요! 쉬운 식에서 t를 구해서 // Throw t out! Find it from the easier equation
$ y = 4x − x^2 :: 다른 식에 넣으면, 짠! 포물선이에요. // and put it in the other. Ta-da, a parabola!
$ 0 ≤ x ≤ 4 :: 포물선은 땅속까지 끝없이 이어지지만 물방울은 4미터에서 땅에 닿아 멈춰요. 그래서 범위를 꼭 써요. // The parabola runs on underground, but the drop stops at 4 metres. So always write the range.
: 매개변수 식은 영화, t를 없앤 식은 사진이에요. 사진에는 언제인지가 없죠. // The parametric form is a film; without t it is a photo. A photo does not say when.
: 어느 쪽이 필요한지는 물음이 정해 줘요. 어디로? 아니면 언제? // The question decides which you need. Where? Or when?
`;
})(typeof window !== 'undefined' ? window : globalThis);
