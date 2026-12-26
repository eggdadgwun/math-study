/* AP Precalculus와 AP Statistics 공식의 유도 과정과 기원 이야기. 형식은 story-1.js 와 같음 */
(function (G) {
  const W = G.MS.whyText = G.MS.whyText || {};
  W.pc1 = `
# 평균변화율 {f(b) − f(a)|b − a} // Average rate {f(b) − f(a)|b − a}
@ con:0
> 두 점 (a, f(a)), (b, f(b)) || two points (a, f(a)), (b, f(b)) :: 곡선 위에서 출발점과 도착점을 고른다 // Pick a start and an end on the curve
> 가로로 간 거리 = b − a || distance across = b − a :: 두 점의 x좌표의 차 // Difference of the x-values
> 높이가 변한 양 = f(b) − f(a) || change in height = f(b) − f(a) :: 두 점의 y좌표의 차, 빼는 순서는 똑같이 // Difference of the y-values, in the same order
> 1만큼 갈 때의 변화 = (높이의 변화) ÷ (가로 거리) || change per 1 across = (change in height) ÷ (distance across) :: 고르게 나눈다 // Share it out evenly
> = {f(b) − f(a)|b − a} :: 두 점을 잇는 직선의 기울기와 같다 // The slope of the line joining the two points
& 세상에서 가장 빠른 사람의 비밀 // The secret of the fastest human
* 2009년 베를린, 우사인 볼트가 100 m를 9.58초에 달렸어요. 100 ÷ 9.58 을 하면 1초에 약 10.4 m. 이것이 평균변화율이에요. // Berlin, 2009: Usain Bolt ran 100 m in 9.58 seconds. 100 ÷ 9.58 is about 10.4 m each second: an average rate of change.
* 그런데 볼트는 한 번도 "딱 10.4"로만 달리지 않았어요! 출발할 때는 훨씬 느렸고, 60 m를 지날 무렵에는 1초에 12 m가 넘었거든요. // Yet Bolt did not run at a steady 10.4! The start was far slower, and somewhere past 60 m the speed was over 12 m each second.
* 평균은 울퉁불퉁한 이야기를 숫자 하나로 줄인 것이에요. 구간을 점점 짧게 잘라 순간의 빠르기를 알아낸 것이 바로 미분이랍니다. // An average squeezes a bumpy story into one number. Cut the stretch shorter and shorter to find the speed of an instant, and you have the derivative.
# 이차함수는 차이의 차이가 일정하다 // Quadratics have constant second differences
@ key:1
> f(x) = ax^2 + mx + c :: 어떤 이차함수든 이 모양 // Any quadratic looks like this
> f(x + h) = a(x + h)^2 + m(x + h) + c :: x 자리에 x + h // Put x + h for x
> = ax^2 + 2ahx + ah^2 + mx + mh + c :: 모두 펼친다 // Expand it all
> f(x + h) − f(x) = 2ahx + ah^2 + mh :: 빼면 ax², mx, c가 사라진다. 이것이 첫 차이 // Subtract: ax², mx and c vanish. This is the first difference
> 다음 차이 = 2ah(x + h) + ah^2 + mh || next difference = 2ah(x + h) + ah^2 + mh :: 한 칸 옆이니 x 자리에 x + h // One step along: x + h for x
> = 2ahx + 2ah^2 + ah^2 + mh :: 펼친다 // Expand
> 차이의 차이 = 2ah^2 || second difference = 2ah^2 :: 둘을 빼면 x가 사라져 언제나 일정! // Subtract and x is gone: always the same!
& 증기로 계산할 수 있다면! // If only steam could calculate!
* 1821년, 찰스 배비지는 친구와 함께 사람이 손으로 만든 수표를 검사하다가 틀린 곳이 너무 많아 소리쳤대요. "이 계산을 증기 기관이 해 주면 얼마나 좋을까!" // In 1821 Charles Babbage and a friend were checking tables worked out by hand, and found so many errors that Babbage cried out, wishing the sums had been done by steam!
* 배비지가 떠올린 기계의 비밀이 바로 "차이의 차이"예요. 곱셈은 어렵지만, 차이가 일정하면 톱니바퀴가 더하기만 해도 표가 줄줄 나오거든요. 그래서 이름도 "차분 기관"! // The machine’s secret was the difference of differences. Multiplying is hard for gears, but with constant differences, adding alone rolls out the table. So it was the Difference Engine!
* 배비지는 끝내 완성하지 못했어요. 그런데 1991년 런던 과학박물관이 남은 설계도대로 만들어 보니… 정말로 정확하게 움직였답니다! // Babbage never finished it. But in 1991 the Science Museum in London built one from the old plans, and it worked perfectly!
# 짝수면 튕기고 홀수면 지나간다 // Even bounces, odd crosses
@ key:2
> f(x) = (x − a)^n × g(x), g(a) ≠ 0 :: a가 n번 겹친 근 // a is a root repeated n times
> a 근처에서 g(x)의 부호는 그대로 || near a the sign of g(x) stays the same :: 그래서 (x − a)ⁿ 의 부호만 보면 된다 // So only the sign of (x − a)ⁿ matters
> a의 오른쪽: x − a > 0 → (x − a)^n > 0 || right of a: x − a > 0 → (x − a)^n > 0 :: 양수는 몇 번 곱해도 양수 // Positives multiply to a positive
> a의 왼쪽: x − a < 0 || left of a: x − a < 0 :: a보다 작은 수에서 a를 뺐다 // Less than a, minus a
> 짝수 n: (x − a)^n > 0 || even n: (x − a)^n > 0 :: 음수를 짝수 번 곱하면 양수. 양쪽이 같은 쪽이라 튕긴다 // An even power of a negative is positive: same side, so it bounces
> 홀수 n: (x − a)^n < 0 || odd n: (x − a)^n < 0 :: 부호가 바뀐다. 반대쪽으로 지나간다 // The sign changes, so it crosses
& 일부러 빼놓은 수학자 // The author who left things out on purpose
* 1637년 데카르트는 《기하학》이라는 책에서 "a가 근이면 식은 (x − a)로 나누어떨어진다"고 썼어요. 근과 인수가 짝꿍이라는 것을 보여 준 거예요. // In 1637 Descartes wrote in La Géométrie that if a is a root, the polynomial divides exactly by (x − a): roots and factors are partners.
* 그런데 이 책은 어렵기로 유명했어요. 설명을 군데군데 빼먹었거든요. 게다가 책의 마지막 문장이 걸작! // The book was famously hard, because explanations were missing here and there. And its last sentence is a gem!
* "후세 사람들이 내가 설명한 것뿐 아니라 일부러 빼놓은 것에도 고마워하기를. 스스로 발견하는 기쁨을 남겨 두었으니!" 우리는 한 줄도 안 빼고 적었지만, 발견의 기쁨은 여러분 것이에요. // It hopes that later readers will be grateful not only for what is explained but also for what was left out on purpose, to leave them the joy of discovery! We skipped no lines, but the joy is still yours.
# 양 끝은 최고차항이 정한다 // The leading term decides the ends
@ key:3
> f(x) = ax^3 + bx^2 + cx + d :: 삼차함수로 해 보자 // Try it with a cubic
> = x^3 × a + x^3 × {b|x} + x^3 × {c|x^2} + x^3 × {d|x^3} :: 모든 항을 x³ 곱하기 꼴로 쓴다 // Write every term as x³ times something
> = x^3(a + {b|x} + {c|x^2} + {d|x^3}) :: x³ 으로 묶는다 // Factor out x³
> x → ±∞ : {b|x}, {c|x^2}, {d|x^3} → 0 :: 정해진 수를 엄청 큰 수로 나누면 0에 가깝다 // A fixed number over something huge is almost 0
> 괄호 안 → a || the bracket → a :: a만 남는다 // Only a is left
> f(x) ≈ ax^3 :: 그래서 양 끝은 ax³ 이 정한다 // So ax³ decides both ends
& 아홉 살이 이름 지은 수 // The number named by a nine-year-old
* 미국의 수학자 캐스너는 1 뒤에 0이 100개 붙은 수를 뭐라고 부를지 고민했어요. 그래서 아홉 살 조카 밀턴에게 물었죠. "구골(googol)!" // The American mathematician Kasner wondered what to call a 1 with 100 zeros. Nine-year-old nephew Milton was asked. “A googol!”
* 구골은 우주에 있는 원자의 수로 짐작되는 것보다도 커요! 하지만 x = 1구골이면 x²은 거기에 구골을 한 번 더 곱한 수. x는 x² 옆에서 먼지만도 못해요. // It is larger than the estimated number of atoms in the visible universe! Yet for x = one googol, x² is a googol times bigger still. Beside x², x is less than dust.
* 그래서 그래프의 먼 끝에서는 가장 높은 차수만 보여요. 참, 검색 회사 구글의 이름도 이 "구골"에서 왔답니다. // So far out on a graph only the highest power shows. And yes, the name Google comes from this googol.
# 비스듬한 점근선 // Slant asymptotes
@ key:4
> {x^2 + 1|x} = {x^2|x} + {1|x} :: 분자의 항을 하나씩 나눈다 // Divide each term on top
> = x + {1|x} :: x²을 x로 나누면 x. 몫이 x, 나머지가 1 // x² over x is x: quotient x, remainder 1
> (곡선) − (직선 y = x) = {1|x} || (curve) − (line y = x) = {1|x} :: 둘 사이의 틈 // The gap between them
> x → ±∞ : {1|x} → 0 :: 큰 수로 나누니 틈이 사라진다 // Dividing by huge numbers closes the gap
> 곡선이 y = x 에 끝없이 다가간다 || the curve gets ever closer to y = x :: 이런 직선이 비스듬한 점근선 // Such a line is a slant asymptote
& 사라진 여덟째 책 // The missing eighth book
* 약 2200년 전 아폴로니오스는 《원뿔곡선론》 여덟 권을 썼어요. "점근선"이라는 말도 여기서 쓴 그리스 말, "함께 만나지 않는"에서 왔지요. // About 2200 years ago Apollonius wrote eight books of Conics. The word asymptote comes from the Greek used there: “not falling together”.
* 그런데 세월이 흘러 그리스어로는 네 권만 남았어요. 다음 세 권은 아랍 학자들이 옮겨 적은 덕분에 살아남았고, 여덟째 권은 영영 사라졌답니다. // Over time only four survived in Greek. The next three were saved by scholars who had put them into Arabic, and the eighth was lost for ever.
* 혜성으로 유명한 핼리는 이 책이 너무 궁금해서 아랍어까지 배웠어요! 그러고는 남은 실마리로 여덟째 권을 되살려 1710년에 펴냈지요. 진짜에 끝없이 다가가려는 마음이 꼭 점근선 같지 않나요? // Halley, of comet fame, was so curious that he learned Arabic! Then, from the clues left, came a reconstruction of book eight, printed in 1710. Always getting closer to the real thing: is that not like an asymptote?`;

  W.pc2 = `
# 세미로그 그래프에서 지수함수는 직선 // Exponentials are straight on semi-log plots
@ con:1
> y = a × b^x :: 지수함수에서 시작 // Start from an exponential
> log y = log (a × b^x) :: 양쪽에 log // Take logs of both sides
> log y = log a + log b^x :: 곱의 로그는 로그의 합 // The log of a product is a sum of logs
> log y = log a + x log b :: 지수는 앞으로 나온다 // The power comes out in front
> Y = log y 로 놓는다 || let Y = log y :: 세로축의 눈금을 로그로 바꾼 것 // This is what the log scale does
> Y = (log b)x + log a :: 일차함수! 기울기 log b, 절편 log a // Linear! Slope log b, intercept log a
& 점 몇 개로 미래를 본 사람 // Seeing the future in a few dots
* 1965년 고든 무어는 잡지에 실을 글을 쓰고 있었어요. 칩 하나에 들어가는 부품의 수를 해마다 점으로 찍었는데, 세로 눈금을 로그로 했더니 점들이 거의 직선이 되는 거예요! // In 1965 Gordon Moore was writing a magazine article. Plotting the number of parts on a chip each year with a log scale, the few dots fell almost on a straight line!
* 무어는 자를 대고 선을 쭉 늘였어요. "10년 뒤에는 칩 하나에 6만 5천 개가 들어가겠군." 그때는 겨우 60개쯤이었는데 말이에요. 모두 놀랐지만 정말 비슷하게 되었죠. // Moore extended the line: in ten years, 65,000 parts on a chip! At the time it was only about 60. People were amazed, but it came close to true.
* 나중에 "2년마다 2배"로 고친 이 규칙이 "무어의 법칙"이에요. 곧은 선 하나가 여러분의 휴대폰까지 이어진 셈이랍니다. // Later adjusted to doubling every two years, it became Moore’s law. One straight line led all the way to the phone in your pocket.
# 비율이 일정하면 지수함수 // Constant ratio means exponential
@ key:0
> y₀ = a :: 처음 값 // The starting value
> y₁ = a × r :: 한 번 곱한다 // Multiply once
> y₂ = a × r × r = a × r^2 :: 두 번 // Twice
> y₃ = a × r^2 × r = a × r^3 :: 세 번. 지수는 곱한 횟수 // Three times: the power counts the steps
> yₙ = a × r^n :: n번 // n times
> {yₙ₊₁|yₙ} = {a × r^(n + 1)|a × r^n} :: 거꾸로 이웃한 두 값을 나누어 확인 // Check back by dividing neighbours
> = r^(n + 1 − n) = r :: a는 약분되고 지수는 뺀다. 언제나 r! // a cancels and powers subtract: always r!
& 토끼가 삼킨 대륙 // The continent eaten by rabbits
* 1859년 오스트레일리아의 농장 주인 토머스 오스틴이 영국에서 토끼 스무 마리 남짓을 들여왔어요. "몇 마리 풀어놓는다고 무슨 일이 있겠어? 사냥하기 좋겠지!" // In 1859 the landowner Thomas Austin brought a couple of dozen rabbits from England to Australia. What harm could a few do? They would be good for hunting!
* 토끼들은 해마다 같은 비율로 불어났어요. 처음에는 별일 없어 보였지만, 곱하기는 무섭죠. 수십 년 뒤에는 수억 마리를 넘어 풀밭을 먹어 치웠어요. // They multiplied by about the same factor every year. At first nobody noticed, but multiplying is fierce: some decades later there were hundreds of millions and more, eating the land bare.
* 사람들은 3000 km가 넘는 토끼 울타리까지 세웠답니다. "더하기로 늘까, 곱하기로 늘까?" 이 질문이 왜 중요한지 토끼가 가르쳐 주었어요. // People even built rabbit fences over 3000 km long. Does it grow by adding or by multiplying? The rabbits taught us why it matters.
# 로그 모형: x가 c배면 y는 k만큼 // Log model: x times c, y plus k
@ key:1
> f(x) = a + b log x :: 로그 모형 // The log model
> f(cx) = a + b log (cx) :: x 자리에 cx // Put cx for x
> = a + b(log c + log x) :: 곱의 로그는 합 // The log of a product is a sum
> = a + b log x + b log c :: 괄호를 푼다 // Open the bracket
> f(cx) = f(x) + b log c :: 앞의 두 항이 바로 f(x) // The first two terms are f(x)
> k = b log c :: 늘어난 양에 x가 없다. 어디서든 똑같이! // No x in the increase: the same everywhere!
& 거실에 지진계를 둔 사람 // A seismograph in the living room
* 1930년대 캘리포니아의 리히터는 고민이 있었어요. 지진계의 바늘이 어떤 날은 살짝, 어떤 날은 백만 배나 크게 흔들려 한 장의 그래프에 담을 수가 없었거든요. // In 1930s California Richter had a problem. The needle of the seismograph moved a little one day and a million times more another. It would not fit on one graph.
* 그래서 흔들림이 10배가 될 때마다 1을 더하는 자를 만들었어요. 별을 좋아해서, 별의 밝기 등급을 뜻하는 말 "매그니튜드"를 빌려 왔고요. // So came a ruler that adds 1 whenever the shaking is 10 times as great. Fond of astronomy, Richter borrowed the word “magnitude” from the brightness of stars.
* 리히터는 지진을 어찌나 좋아했는지 집 거실에도 지진계를 두었대요! 손님이 쿵쿵 걸으면 그것도 기록되었을까요? // Richter loved earthquakes so much that a seismograph stood in the living room at home! Did it record the footsteps of guests?
# 매출이 가장 큰 곳 // Where revenue is largest
@ key:4
> 매출 = 값 × 팔린 수 || revenue = price × number sold :: 뜻 그대로 // Just the meaning
> 값 x → 팔린 수 N − kx || price x → number sold N − kx :: 1만큼 비싸질 때마다 k개씩 덜 팔린다 // Each extra 1 loses k sales
> R = x(N − kx) :: 곱한다 // Multiply
> x(N − kx) = 0 → x = 0, x = {N|k} :: 매출이 0인 두 값: 공짜이거나, 너무 비싸거나 // Two prices earn nothing: free, or far too dear
> R = −kx^2 + Nx :: 펼치면 아래로 벌어진 포물선 // Expanded: a parabola opening down
> x = (0 + {N|k}) ÷ 2 = {N|2k} :: 좌우 대칭이니 꼭대기는 한가운데 // By symmetry the top is halfway
& 아무도 읽지 않은 책 // The book nobody read
* 1838년 프랑스의 쿠르노는 이상한 책을 냈어요. 광천수 샘을 가진 사람이 물값을 얼마로 해야 돈을 가장 많이 벌까? 그것을 함수와 미분으로 푼 거예요! // In 1838 Cournot of France published an odd book. If you own a spring of mineral water, what price earns the most? It was answered with functions and derivatives!
* 그때 경제학 책에는 글만 가득했어요. 사람들은 수식을 보고 도망갔고, 책은 거의 팔리지 않았답니다. 가장 잘 팔리는 값을 연구한 책인데 말이에요! // Economics books then had only words. Readers fled from the formulas, and it hardly sold. A book about the best price to sell at!
* 하지만 수십 년 뒤 사람들은 깨달았어요. 쿠르노가 수요 함수를 처음으로 제대로 쓴 사람이라는 것을요. 지금은 경제학의 고전이에요. // Decades later people realised that Cournot was a pioneer of the demand function. Today the book is a classic of economics.`;

  W.pc3 = `
# 왜 구간을 정할까 // Why fix a range
@ con:0
> sin {π|6} = {1|2},  sin {5π|6} = {1|2} :: 같은 값을 가진 각이 둘 // Two angles with one value
> sin ({π|6} + 2πn) = {1|2} :: 한 바퀴씩 돌면 끝없이 많다 // Go round again and there are endlessly many
> 거꾸로 "sin이 {1|2} 인 각은?" → 답이 여럿 || backwards, “whose sine is {1|2}?” → many answers :: 함수는 답이 하나라야 한다 // A function must give one answer
> −{π|2} ≤ θ ≤ {π|2} :: 이 안에서 sin은 −1에서 1까지 올라가기만 한다. 한 번씩! // Here sine only climbs from −1 to 1: each value once!
> arcsin {1|2} = {π|6} :: 그래서 답이 하나 // So there is one answer
> arccos: 0 ≤ θ ≤ π :: cos은 여기서 1에서 −1까지 내려가기만 한다 // Cosine only falls from 1 to −1 here
> arctan: −{π|2} < θ < {π|2} :: tan은 여기서 올라가기만 한다. 양 끝은 값이 없어 뺀다 // Tangent only climbs here; the ends have no value
& 이로 끈을 문 항해사 // The navigator with a string between the teeth
* 옛날 인도양의 아랍 뱃사람들은 "카말"이라는 신기한 도구를 썼어요. 작은 나무판에 매듭지은 끈을 단 것뿐이에요. // Arab sailors of the Indian Ocean once used a curious tool called a kamal: just a small wooden board with a knotted string.
* 끈의 매듭을 이로 물고 판을 앞으로 뻗어, 판의 아래쪽은 수평선에, 위쪽은 북극성에 맞춰요. 판의 높이와 끈의 길이를 알면 별이 떠 있는 각이 정해지죠. 비를 알고 각을 찾기, 바로 arctan이에요! // Bite a knot, stretch out the board, line up its bottom with the horizon and its top with the North Star. Board height and string length fix the angle of the star. From a ratio to an angle: that is arctan!
* 항구마다 매듭 하나! 별이 그 매듭의 각에 오면 "집과 같은 위도에 왔다"는 뜻이라, 그대로 옆으로 가면 되었어요. 매듭 하나에 답이 하나, 그래서 길을 잃지 않았답니다. // One knot for each port! When the star matched the knot, you were at the latitude of home and simply sailed along it. One knot, one answer, and nobody got lost.
# cos (arcsin x) = √(1 − x²) // cos (arcsin x) = √(1 − x²)
@ key:2
> θ = arcsin x → sin θ = x :: 안쪽을 각으로 놓고 거꾸로 쓴다 // Name the inside as an angle and turn it round
> sin θ = {x|1} → 높이 x, 빗변 1 || sin θ = {x|1} → height x, hypotenuse 1 :: sin = 높이 ÷ 빗변인 직각삼각형을 그린다 // Draw the right triangle: sin = height ÷ hypotenuse
> (밑변)^2 + x^2 = 1^2 || (base)^2 + x^2 = 1^2 :: 피타고라스 정리 // Pythagoras
> 밑변 = √(1 − x^2) || base = √(1 − x^2) :: x²을 옮기고 √ // Move x² and take the root
> cos θ = {√(1 − x^2)|1} = √(1 − x^2) :: cos = 밑변 ÷ 빗변 // cos = base ÷ hypotenuse
> x < 0 이어도 cos θ ≥ 0 || even for x < 0, cos θ ≥ 0 :: θ가 −{π|2} 와 {π|2} 사이라 + 만 쓴다 // θ is between −{π|2} and {π|2}, so take only +
& 산의 양쪽에서 판 터널 // A tunnel dug from both ends
* 약 2500년 전 그리스의 사모스섬. 산 너머 샘물을 마을로 가져오려고 에우팔리노스는 산에 1 km가 넘는 터널을 뚫기로 했어요. 그것도 양쪽에서 한꺼번에! // On the Greek island of Samos some 2500 years ago, Eupalinos set out to bring spring water through a mountain, by a tunnel over 1 km long, dug from both ends at once!
* 나침반도 없던 시절인데 두 팀은 산속에서 정말로 만났어요. 어떻게 방향을 알았는지는 아직도 수수께끼예요. // There was no compass, and yet the two teams really met inside the mountain. How they found the direction is still a puzzle.
* 나중에 헤론은 산 둘레를 직각으로 꺾어 재어 커다란 직각삼각형을 만들면 된다고 설명했어요. 두 변을 알면 산속을 보지 않아도 나머지가 나온다! 우리가 방금 한 일과 똑같죠. // Later Heron explained one way: measure around the mountain in right-angled steps to make a big right triangle. Know two sides and the rest follows without looking inside: just what we did.
# 1 + tan² θ = sec² θ // 1 + tan² θ = sec² θ
@ key:1
> sin^2 θ + cos^2 θ = 1 :: 반지름 1인 원의 피타고라스 // Pythagoras in a unit circle
> {sin^2 θ|cos^2 θ} + {cos^2 θ|cos^2 θ} = {1|cos^2 θ} :: 모든 항을 cos² θ 로 나눈다 (0이 아닐 때) // Divide every term by cos² θ, when it is not 0
> {sin^2 θ|cos^2 θ} = tan^2 θ :: tan = sin ÷ cos
> {cos^2 θ|cos^2 θ} = 1 :: 같은 것끼리 나누면 1 // Anything over itself is 1
> {1|cos^2 θ} = sec^2 θ :: sec = 1 ÷ cos
> tan^2 θ + 1 = sec^2 θ :: 모은다 // Put them together
& 지도 속에 숨어 있던 적분 // An integral hidden in a map
* 메르카토르의 세계지도에서는 그린란드가 엄청나게 커 보여요. 위도 θ에서 가로가 sec θ 배로 늘어나니, 모양을 지키려고 세로도 똑같이 늘였거든요. // On Mercator’s map Greenland looks enormous. At latitude θ the width is stretched sec θ times, so the height is stretched just as much to keep shapes right.
* 1599년 영국의 라이트는 sec 값을 아주 잘게 더하고 더해 지도의 눈금표를 만들었어요. 그때는 적분이라는 말도 없었죠. // In 1599 Edward Wright of England made the table for the map by adding up secants in tiny steps. The word integral did not even exist.
* 약 50년 뒤 본드라는 선생님이 이 표를 다른 표와 견주다 깜짝 놀랐어요. log tan 표와 딱 맞았거든요! 왜 그런지 증명하는 데 20년이 넘게 더 걸렸답니다. 우연히 표 두 장을 나란히 놓은 덕분이에요. // About 50 years later a teacher named Bond compared it with another table and gasped: it matched the table of log tan! Proving why took over 20 more years. All from laying two tables side by side.
# sin(A + B) 의 덧셈정리 // The sum formula for sin(A + B)
@ key:3
> 삼각형을 높이 h로 둘로 나눈다 || split a triangle by its height h :: 꼭지각이 A와 B로 나뉜다 (변은 p, q) // The top angle splits into A and B, with sides p and q
> cos A = {h|p},  cos B = {h|q} :: 두 직각삼각형에서 빗변은 p와 q // The hypotenuses are p and q
> h = p cos A = q cos B :: 곱해서 정리 // Multiply out
> 밑변의 두 조각 = p sin A, q sin B || two parts of the base = p sin A, q sin B :: sin = 맞은편 ÷ 빗변 // sin = opposite ÷ hypotenuse
> 전체 넓이 = {1|2}pq sin(A + B) || whole area = {1|2}pq sin(A + B) :: 두 변과 끼인각의 넓이 공식 // The area formula with two sides and the angle between
> = {1|2}(p sin A)h + {1|2}(q sin B)h :: 두 직각삼각형의 넓이의 합 // The sum of the two right triangles
> = {1|2}(p sin A)(q cos B) + {1|2}(q sin B)(p cos A) :: 앞의 h는 q cos B, 뒤의 h는 p cos A 로 바꾼다 // Use h = q cos B first, then h = p cos A
> sin(A + B) = sin A cos B + cos A sin B :: 모두 {1|2}pq 로 나눈다 // Divide everything by {1|2}pq
& "가장 위대한 책" // “The Greatest”
* 약 1900년 전 알렉산드리아의 프톨레마이오스는 별의 자리를 계산하려고 거대한 표를 만들었어요. 반 도씩 180도까지, 원에서 각마다 현의 길이를 모두 적은 표예요. // About 1900 years ago Ptolemy of Alexandria made a huge table to compute the positions of the stars: the length of the chord for every half degree up to 180.
* 하나하나 재었을까요? 아니에요! 아는 각 두 개를 더해 새 각의 값을 만드는 규칙을 썼어요. 오늘의 덧셈정리와 같은 뜻이죠. 레고처럼 척척! // Were they all measured? No! A rule built each new angle from two known ones, with the same meaning as today’s formula. Like snapping bricks together!
* 이 책은 1000년 넘게 천문학의 교과서였어요. 아랍 학자들은 "가장 위대한 것"이라는 뜻을 담아 불렀고, 그래서 지금도 이름이 《알마게스트》랍니다. // For over 1000 years it was the textbook of astronomy. Arab scholars knew it by a name meaning “the greatest”, and so it is still called the Almagest.
# 배각 공식 // Double angle formulas
> sin(A + B) = sin A cos B + cos A sin B :: 덧셈정리에서 시작 // Start from the sum formula
> A = B = θ → sin 2θ = sin θ cos θ + cos θ sin θ :: 같은 각 둘을 더한다 // Add an angle to itself
> sin 2θ = 2 sin θ cos θ :: 똑같은 것이 둘 // Two of the same
> cos(A + B) = cos A cos B − sin A sin B :: cos의 덧셈정리 // The sum formula for cosine
> cos 2θ = cos^2 θ − sin^2 θ :: 역시 A = B = θ // Again A = B = θ
> = (1 − sin^2 θ) − sin^2 θ :: cos² θ = 1 − sin² θ 로 바꾼다 // Replace cos² θ by 1 − sin² θ
> cos 2θ = 1 − 2 sin^2 θ :: 정리 // Tidy
& 포환은 왜 45도로 던지지 않을까? // Why not throw the shot at 45°?
* 공기가 없다면 땅에서 던진 공이 날아가는 거리는 sin 2θ 에 비례해요. 2θ = 90° 일 때 가장 크니까 답은 45도! 교과서는 여기서 끝나요. // Without air, a ball thrown from the ground travels a distance proportional to sin 2θ. That is largest when 2θ = 90°, so the answer is 45°! The textbook stops here.
* 그런데 올림픽 포환던지기 선수들을 재어 보면 대개 35~40도쯤으로 던져요. 틀린 걸까요? 아니에요! 포환은 땅이 아니라 어깨 위에서 출발하고, 사람은 낮은 각도로 밀 때 힘을 더 잘 내거든요. // But measure Olympic shot-putters and they release at about 35 to 40°. Are they wrong? No! The shot starts above the shoulder, not at the ground, and people push harder at a lower angle.
* 멀리뛰기는 더 낮아서 20도쯤이에요. 공식은 "조건이 맞을 때"의 답이에요. 조건이 달라지면 다시 계산하는 사람이 금메달감! // Long jumpers go lower still, about 20°. A formula answers for its own conditions. When they change, whoever calculates again deserves the gold!
# sin x = k 의 두 해 // The two solutions of sin x = k
@ con:1
> sin x = k → 원에서 높이가 k인 점 || sin x = k → points on the circle at height k :: sin은 단위원의 y좌표 // Sine is the y-value on the unit circle
> 가로줄 y = k 는 원과 두 번 만난다 || the line y = k meets the circle twice :: −1 < k < 1 일 때 // When −1 < k < 1
> 한 점의 각 = α || angle of one point = α :: 계산기가 주는 arcsin k // The arcsin k from a calculator
> 다른 점의 각 = π − α || angle of the other = π − α :: y축에 비춘 점. 왼쪽에서 α만큼 모자란다 // Its mirror in the y-axis, α short of half a turn
> sin(π − α) = sin α = k :: 높이가 같은지 확인 // Check: same height
> x = α + 2πn, π − α + 2πn :: 한 바퀴 돌 때마다 되풀이 (n은 정수) // It repeats every turn, n an integer
& 놋쇠 바퀴로 바다를 예언하다 // Foretelling the sea with brass wheels
* 바닷물은 하루에 보통 두 번 차올라요. 배가 언제 항구에 들어갈 수 있을까? 이건 "물높이 = k 인 시각은?"이라는 삼각방정식이에요. // The sea usually rises twice a day. When can a ship enter the harbour? That is a trig equation: at what times does the height equal k?
* 1870년대 켈빈은 바퀴와 도르래로 여러 개의 cos을 한꺼번에 더하는 기계를 만들었어요. 손잡이를 돌리면 펜이 한 해의 물높이를 쓱쓱 그려 냈죠! // In the 1870s Kelvin built a machine of wheels and pulleys that added many cosines at once. Turn the handle and a pen drew a year of tides!
* 1944년 노르망디 상륙작전 때도 이런 기계가 바빴어요. 물이 낮아 장애물이 보이면서도 해 뜰 무렵인 날을 찾아야 했거든요. 답이 여러 개인 방정식에서 딱 맞는 하나를 고른 거예요. // Such machines were busy before the Normandy landings of 1944. The tide had to be low enough to show the obstacles, and near dawn too. From an equation with many solutions, they had to pick just the right one.`;

  W.pc4 = `
# 극좌표와 직교좌표 바꾸기 // Changing polar and rectangular
@ con:0
> 원점에서 r만큼, 각 θ 쪽 || distance r from the origin, towards θ :: 점에서 x축으로 수직선을 내려 직각삼각형을 만든다 // Drop a perpendicular to the x-axis for a right triangle
> cos θ = {x|r},  sin θ = {y|r} :: 밑변 x, 높이 y, 빗변 r // Base x, height y, hypotenuse r
> x = r cos θ,  y = r sin θ :: 양쪽에 r을 곱한다 // Multiply both sides by r
> x^2 + y^2 = r^2 cos^2 θ + r^2 sin^2 θ :: 거꾸로: 제곱해서 더한다 // Going back: square and add
> = r^2(cos^2 θ + sin^2 θ) = r^2 × 1 = r^2 :: r²으로 묶으면 괄호가 1 // Factor r²: the bracket is 1
> {y|x} = {r sin θ|r cos θ} = tan θ :: 나누면 r이 약분된다 (x ≠ 0) // Divide and r cancels, x ≠ 0
& 춤으로 길을 알려 주는 꿀벌 // The bee that dances the way
* 꽃밭을 찾은 꿀벌은 집에 돌아와 엉덩이를 흔들며 춤을 춰요. 그냥 신난 걸까요? 오스트리아의 과학자 폰 프리슈는 오랫동안 벌을 지켜보다 놀라운 비밀을 알아냈어요. // A honeybee that finds flowers comes home and waggles in a dance. Just happy? The Austrian scientist von Frisch watched bees for years and found an amazing secret.
* 춤의 방향은 "해에서 몇 도 옆으로", 엉덩이를 흔드는 시간은 "얼마나 멀리"! 벌은 (r, θ)를 춤추고 있었던 거예요. 다른 벌들은 그걸 보고 꽃밭을 찾아가요. // The direction of the dance says how many degrees from the sun, and the length of the waggle says how far! The bee was dancing (r, θ), and the others fly off to the flowers.
* 폰 프리슈는 1973년에 노벨상을 받았어요. 사람이 극좌표를 쓰기 훨씬 전부터 벌들은 알고 있었던 셈이죠. 붕붕! // Von Frisch won a Nobel Prize in 1973. Bees, it seems, knew polar coordinates long before people did. Buzz!
# (r, θ) = (−r, θ + π) // (r, θ) = (−r, θ + π)
@ key:1
> cos(θ + π) = −cos θ,  sin(θ + π) = −sin θ :: 반 바퀴 돌면 정반대 점 // Half a turn gives the opposite point
> x = (−r) cos(θ + π) :: (−r, θ + π)의 x좌표 // The x-value of (−r, θ + π)
> = (−r)(−cos θ) = r cos θ :: 음수 곱하기 음수는 양수. 처음 x와 같다 // Negative times negative: the same x as before
> y = (−r) sin(θ + π) = (−r)(−sin θ) = r sin θ :: y도 같다 // The same y too
> 두 이름이 같은 점 || two names, one point :: 뒤로 돌아서 뒷걸음질한 것 // Turn round and walk backwards
& 곰은 무슨 색일까? // What colour is the bear?
* 유명한 수수께끼! "한 탐험가가 남쪽으로 1 km, 동쪽으로 1 km, 북쪽으로 1 km 걸었더니 처음 자리로 돌아왔다. 그때 곰을 만났다. 곰은 무슨 색일까?" // A famous riddle! An explorer walks 1 km south, 1 km east and 1 km north and is back at the start. There stands a bear. What colour is it?
* 답은 흰색! 그런 일이 생기는 곳은 북극점이니까 북극곰이죠. 북극점에서는 어느 쪽을 봐도 모두 남쪽이에요. // White! The place is the North Pole, so it is a polar bear. At the pole every way you look is south.
* 극좌표의 원점도 북극점과 같아요. r = 0 이면 θ가 무엇이든 같은 점! 극(pole)이라는 이름도 똑같죠. 한 곳에 주소가 여러 개일 수 있다는 것, 이제 이상하지 않지요? // The origin in polar coordinates is just like that: with r = 0 any θ gives the same point! It is even called the pole. One place with many addresses is not so odd after all.
# r = 2a cos θ 는 원 // r = 2a cos θ is a circle
@ key:2
> r = 2a cos θ :: 여기서 시작 // Start here
> r × r = 2a × r cos θ :: 양쪽에 r을 곱한다. x가 나타나게 하려고 // Multiply both sides by r, to make x appear
> x^2 + y^2 = 2ax :: r² = x² + y², r cos θ = x
> x^2 − 2ax + y^2 = 0 :: 2ax를 옮긴다 // Move 2ax
> x^2 − 2ax + a^2 + y^2 = a^2 :: 양쪽에 a²을 더해 완전제곱식을 만든다 // Add a² to both sides to complete the square
> (x − a)^2 + y^2 = a^2 :: 중심 (a, 0), 반지름 ∣a∣ 인 원! // A circle with centre (a, 0) and radius ∣a∣!
& 깨진 접시의 비밀 // The secret of the broken plate
* 땅속에서 옛날 접시의 조각이 나왔어요. 원래 얼마나 큰 접시였을까요? 테두리만 조금 남아 있어도 알 수 있답니다. // A piece of an ancient plate comes out of the ground. How big was the whole plate? Even a bit of the rim can tell.
* 둥근 뚜껑으로 해 보세요. 종이의 직각 모서리를 테두리에 대면, 종이의 두 변이 테두리와 만나는 두 점을 이은 선이 바로 지름이에요! 다른 곳에서 한 번 더 하면 두 지름이 만나는 곳이 중심. // Try it with a round lid. Put the square corner of a sheet of paper on the rim. The two points where its sides cross the rim are joined by a diameter! Do it again elsewhere, and the two diameters cross at the centre.
* 지름을 보는 각은 언제나 직각이라는 탈레스의 정리 덕분이에요. 그래서 지름 2a를 빗변으로 하는 직각삼각형에서 r = 2a cos θ 가 한눈에 보인답니다. // It works by Thales’ theorem: a diameter is always seen at a right angle. So in the right triangle with hypotenuse 2a you can simply see r = 2a cos θ.
# 꽃잎은 왜 n장 또는 2n장일까 // Why n or 2n petals
@ con:1
> r = sin nθ 는 r = 0 에서 다음 r = 0 까지 꽃잎 하나 || r = sin nθ makes one petal between two zeros :: 원점에서 나갔다가 원점으로 돌아온다 // Out from the origin and back
> nθ가 π만큼 갈 때마다 하나 → θ는 {π|n} || one for each π of nθ → {π|n} of θ :: sin은 π마다 0이 된다 // Sine is 0 every π
> 한 바퀴 2π ÷ {π|n} = 2n 번 || a full turn 2π ÷ {π|n} = 2n times :: 그러니 꽃잎은 2n번 그려진다 // So petals are drawn 2n times
> sin n(θ + π) = sin(nθ + nπ) :: 반 바퀴 뒤에는 어떻게 될까? // What happens half a turn later?
> n이 홀수: = −sin nθ || n odd: = −sin nθ :: π를 홀수 번 더하면 부호가 바뀐다 // An odd number of π flips the sign
> (−r, θ + π) = (r, θ) → 같은 자리에 또 그린다: n장 || (−r, θ + π) = (r, θ) → drawn again in the same place: n petals :: 2n번이 둘씩 겹친다 // The 2n overlap in pairs
> n이 짝수: = sin nθ → 반대쪽 새 자리: 2n장 || n even: = sin nθ → a new place opposite: 2n petals :: 겹치지 않는다 // No overlap
& 백작 부인에게 바친 수학 꽃다발 // A bouquet of equations for a countess
* 1720년대 이탈리아의 수도사이자 수학자 그란디는 식으로 꽃을 그렸어요. 숫자 n만 바꾸면 꽃잎이 셋, 여덟, 다섯… 척척 피어났죠. // In the 1720s Guido Grandi, an Italian monk and mathematician, drew flowers with formulas. Change the number n and up come three petals, eight, five….
* 그란디는 이 꽃들에 "장미"라는 이름을 붙이고, 1728년에 《기하학의 꽃》이라는 책을 만들어 과학을 사랑한 클렐리아 보로메오 백작 부인에게 바쳤어요. // Grandi named them roses, and in 1728 dedicated a book of “geometric flowers” to Countess Clelia Borromeo, a lover of science.
* 공 위에 그린 곡선에는 아예 "클렐리아"라는 이름을 붙였답니다. 시들지 않는 꽃다발이라니, 멋진 선물이지요? // Curves of this kind drawn on a sphere were even named “clelias”. A bouquet that never fades: what a present!`;

  W.pc5 = `
# 선분의 식 // The rule for a segment
@ key:2
> 출발 (x₁, y₁), 도착 (x₂, y₂) || start (x₁, y₁), end (x₂, y₂) :: 시간 t는 0에서 1까지 // Time t runs from 0 to 1
> 가야 할 길 = (x₂ − x₁, y₂ − y₁) || the trip = (x₂ − x₁, y₂ − y₁) :: 도착 − 출발 // End − start
> t만큼 간 길 = t × (x₂ − x₁, y₂ − y₁) || travelled by t = t × (x₂ − x₁, y₂ − y₁) :: t = {1|2} 이면 절반 // At t = {1|2} you have done half
> 지금 자리 = 출발 + 간 길 || place now = start + travelled :: 출발점에서 더한다 // Add it to the start
> x = x₁ + (x₂ − x₁)t,  y = y₁ + (y₂ − y₁)t :: 가로와 세로를 따로 쓴다 // Write across and up separately
> t = 0 → (x₁, y₁),  t = 1 → (x₁ + x₂ − x₁, y₁ + y₂ − y₁) = (x₂, y₂) :: 양 끝을 확인 // Check both ends
& 자동차 회사의 비밀 곡선 // The secret curve of the car makers
* 1950년대 끝 무렵, 프랑스의 자동차 회사 시트로엥에 드 카스텔조라는 수학자가 들어왔어요. 매끈한 차의 곡선을 숫자로 적는 것이 일이었죠. // At the end of the 1950s a mathematician named de Casteljau joined the French car maker Citroën. The job: put the smooth curves of cars into numbers.
* 비법은 간단했어요. 선분 위를 t만큼 가는 점을 만들고, 그 점들을 다시 선분으로 이어 또 t만큼! 되풀이하면 부드러운 곡선이 나와요. 회사는 이 비법을 꼭꼭 숨겼어요. // The trick was simple. Take points that have gone t of the way along segments, join them, and go t of the way again! Repeat, and out comes a smooth curve. The company kept it secret.
* 그사이 경쟁 회사 르노의 베지에가 같은 곡선을 따로 찾아 발표했고, 그래서 이름이 "베지에 곡선"이 되었어요. 지금 여러분이 읽는 글자의 둥근 모양도 이런 곡선이랍니다! // Meanwhile Bézier at the rival Renault found the same curves independently and published them, so they are called Bézier curves. The round shapes of the letters you are reading are made of such curves!
# 원의 식 // The rule for a circle
@ con:1
> (cos t, sin t) :: 중심이 원점, 반지름이 1인 원 위의 점 // A point on the unit circle
> (r cos t, r sin t) :: 가로세로를 r배로 키우면 반지름이 r // Stretch both ways by r: radius r
> x = h + r cos t,  y = k + r sin t :: 중심을 (h, k)로 옮긴다 // Move the centre to (h, k)
> x − h = r cos t,  y − k = r sin t :: 이제 t를 없애 확인하자 // Now remove t to check
> (x − h)^2 + (y − k)^2 = r^2 cos^2 t + r^2 sin^2 t :: 제곱해서 더한다 // Square and add
> = r^2(cos^2 t + sin^2 t) = r^2 :: 우리가 아는 원의 방정식! // The circle equation we know!
& 바퀴 위의 바퀴 // Wheels upon wheels
* 하늘의 행성은 이상하게 움직여요. 앞으로 가다가 어느 날 슬그머니 뒤로 갔다가, 다시 앞으로! 옛 그리스 사람들은 고개를 갸웃했죠. // Planets move oddly across the sky: forward, then one day they slip backwards, then forward again! The ancient Greeks were puzzled.
* 그래서 "도는 원 위에서 또 도는 작은 원"을 생각해 냈어요. 원의 식 두 개를 더한 셈이에요. 놀이공원의 빙글빙글 도는 찻잔을 떠올려 보세요. 찻잔에 탄 친구는 가끔 뒤로 가는 것처럼 보이죠! // So they imagined a small circle turning on a bigger turning circle: two circle rules added together. Think of the spinning teacups at a fair. A friend in a cup sometimes seems to go backwards!
* 이 생각은 1000년 넘게 쓰였어요. 사실 뒤로 가는 듯 보이는 까닭은 우리도 도는 지구를 타고 있기 때문이었죠. 지구 자신이 찻잔이었던 거예요! // It was used for over 1000 years. The real reason for the backward steps is that we ride on a moving Earth. We were in a teacup ourselves!
# 타원의 식 // The rule for an ellipse
@ key:3
> (cos t, sin t) :: 반지름이 1인 원 // The unit circle
> x = a cos t,  y = b sin t :: 가로로 a배, 세로로 b배 늘인다 // Stretch by a across and b up
> {x|a} = cos t :: 첫 식을 a로 나눈다 // Divide the first by a
> {y|b} = sin t :: 둘째 식을 b로 나눈다 // Divide the second by b
> {x^2|a^2} + {y^2|b^2} = cos^2 t + sin^2 t :: 제곱해서 더한다 // Square and add
> {x^2|a^2} + {y^2|b^2} = 1 :: 타원의 방정식 // The ellipse equation
& 약속을 지킨 혜성 // The comet that kept its promise
* 옛날 사람들은 혜성을 불길한 징조라며 무서워했어요. 언제 올지 아무도 몰랐거든요. 그런데 핼리는 1531년, 1607년, 1682년의 혜성이 너무 닮았다는 것을 눈치챘어요. // People once feared comets as bad omens, for nobody knew when they would come. But Halley noticed that the comets of 1531, 1607 and 1682 were strangely alike.
* "셋이 아니라 하나다! 길쭉한 타원을 돌아 1758년쯤 다시 온다!" 하지만 핼리는 1742년에 세상을 떠나 그날을 볼 수 없었어요. // Not three but one! It runs round a long ellipse and will be back around 1758! But Halley died in 1742 and could not see the day.
* 1758년 크리스마스 밤, 별을 사랑한 독일의 농부 팔리치가 하늘에서 그 혜성을 찾아냈어요! 약속을 지킨 혜성은 "핼리 혜성"이 되었고, 다음에는 2061년에 온답니다. 그때 몇 살이 될지 계산해 볼까요? // On Christmas night 1758 Palitzsch, a German farmer who loved the stars, spotted it! It became Halley’s Comet, and it is next due in 2061. How old will you be?
# 던진 공은 포물선 // A thrown ball follows a parabola
@ key:4
> 옆: 빠르기 v로 일정 → x = vt || sideways: steady speed v → x = vt :: 옆으로 미는 힘이 없다 // Nothing pushes it sideways
> 아래: 떨어진 거리 = {1|2}gt^2 || down: distance fallen = {1|2}gt^2 :: 그냥 떨어뜨린 공과 똑같다 // Just like a dropped ball
> y = H − {1|2}gt^2 :: 처음 높이 H에서 뺀다 // Take it from the starting height H
> t = {x|v} :: 첫 식을 t로 푼다 // Solve the first for t
> y = H − {1|2}g × {x^2|v^2} :: t 자리에 넣고 제곱한다 // Put it in for t and square
> y = H − {gx^2|2v^2} :: x의 이차식 = 포물선! // Quadratic in x: a parabola!
& 갇힌 몸이 쓴 마지막 책 // The last book of a prisoner
* 총알을 수평으로 쏘면서 똑같은 높이에서 다른 총알을 툭 떨어뜨리면 어느 것이 먼저 땅에 닿을까요? 공기가 없고 땅이 평평하면, 놀랍게도 동시에! // Fire a bullet level and drop another from the same height. Which lands first? Without air, over flat ground, amazingly both together!
* 갈릴레오가 이 비밀을 풀었어요. 옆으로 가는 일과 아래로 떨어지는 일은 서로 참견하지 않는다! 지구가 돈다고 말한 벌로 집에 갇혀 지내던 노인이었지요. // Galileo solved it: going sideways and falling do not interfere with each other! By then an old man, he was shut up at home as punishment for saying that the Earth moves.
* 이탈리아에서는 책을 낼 수 없어서 원고를 몰래 네덜란드로 보냈고, 1638년에 책이 나왔어요. 하지만 그때 갈릴레오는 이미 앞을 볼 수 없었답니다. 그 책이 오늘의 물리학을 열었어요. // He could not publish in Italy, so the manuscript was sent out to Holland and printed in 1638. By then Galileo was blind. That book opened the way to modern physics.`;

  W.st1 = `
# 비례 층화추출의 사람 수 // Sizes in a proportional stratified sample
@ key:1
> 뽑는 비율 = {n|N} || sampling fraction = {n|N} :: 전체 N명 가운데 n명 // n out of all N
> A층의 사람 수 = N₁ → 뽑는 수 = N₁ × {n|N} || size of stratum A = N₁ → take N₁ × {n|N} :: 모든 층에 같은 비율을 쓴다 // Use the same fraction in every stratum
> B층은 N₂ × {n|N}, C층은 N₃ × {n|N} || B: N₂ × {n|N}, C: N₃ × {n|N} :: 다른 층도 똑같이 // The others likewise
> 합 = (N₁ + N₂ + N₃) × {n|N} || total = (N₁ + N₂ + N₃) × {n|N} :: 같은 비율로 묶는다 // Factor out the fraction
> = N × {n|N} = n :: 층을 모두 더하면 전체 N. 딱 n명이 된다 // The strata add to N, so we get exactly n
& 200만 명을 이긴 5만 명 // 50,000 beat two million
* 1936년 미국 대통령 선거를 앞두고 한 유명한 잡지가 답장을 200만 통도 넘게 받았어요. "랜던이 이긴다!" 그런데 젊은 갤럽은 겨우 5만 명쯤을 조사하고 말했죠. "아니요, 루스벨트입니다." // Before the US election of 1936 a famous magazine collected over two million replies and said: Landon will win! Young George Gallup asked only about 50,000 and said: no, Roosevelt.
* 결과는 루스벨트의 어마어마한 승리! 잡지는 전화번호부와 자동차 명단에서 이름을 골랐는데, 그때 전화와 차는 여유 있는 사람들의 것이었거든요. 답장을 보낸 사람도 일부뿐이었고요. // Roosevelt won by a landslide! The magazine had picked names from phone books and car lists, in days when these belonged to the better-off. And only some of them had replied.
* 잡지는 얼마 뒤 문을 닫았어요. 갤럽은 여러 무리의 사람을 골고루 담으려고 애썼지요. 많이 묻는 것보다 골고루 묻는 것이 이긴 날이에요. // The magazine closed not long after. Gallup had tried to include every kind of person. That day, asking evenly beat asking a lot.
# 왜 무작위로 배정할까 // Why assign at random
@ con:1
> 두 집단의 차이 = 처리의 효과 + 원래 있던 차이 + 우연 || difference = effect + earlier differences + chance :: 결과가 다른 까닭은 세 가지 // Three reasons results differ
> 무작위 배정: 누구나 어느 집단에든 갈 확률이 같다 || random assignment: everyone is equally likely to go to either group :: 동전이나 제비로 정한다 // Decided by coin or lot
> 나이, 건강, 습관이 고르게 섞인다 || age, health and habits mix evenly :: 우리가 모르는 것까지 // Even things we do not know about
> 원래 있던 차이 ≈ 0 || earlier differences ≈ 0 :: 평균하면 치우침이 없다 // On average no bias
> 우연의 크기는 p-값으로 잰다 || measure chance with a p-value :: 우연만으로 이만큼 벌어질 수 있을까? // Could chance alone make this gap?
> 우연으로 설명이 안 되면 → 처리의 효과 || not explained by chance → the effect :: 남은 까닭은 하나 // Only one reason is left
& 레몬이 구한 뱃사람들 // Sailors saved by lemons
* 1747년 영국 군함의 의사 린드는 괴혈병에 걸린 선원 12명을 두 명씩 여섯 짝으로 나눴어요. 사과술, 식초, 바닷물… 짝마다 다른 것을 먹였죠. // In 1747 James Lind, surgeon on a British warship, split 12 sailors with scurvy into six pairs. Each pair got something different: cider, vinegar, sea water….
* 오렌지와 레몬을 먹은 두 사람은 엿새 만에 벌떡 일어났어요! 역사에 남은 "비교 실험"이에요. 다만 린드는 비슷한 사람을 직접 골라 나눴답니다. // The two who ate oranges and lemons were soon up on their feet! It is one of history’s great comparisons. But Lind chose the men to be alike by judgement.
* 약 200년 뒤인 1940년대 영국에서는 결핵 약을 시험할 때 누가 약을 먹을지 무작위로 정해 봉투에 숨겨 두었어요. 의사의 마음도 끼어들 수 없게요! 오늘날 새 약은 거의 이렇게 시험해요. // About 200 years later, in a 1940s British trial of a tuberculosis drug, who got it was set at random and hidden in envelopes, so not even a doctor’s wishes could interfere! New drugs are mostly tested this way today.`;

  W.st2 = `
# p̂의 평균과 표준편차 // Mean and standard deviation of p̂
@ con:0
> X = "그렇다"의 수 → X ~ B(n, p) || X = number of yes → X ~ B(n, p) :: n명이 저마다 확률 p로 "그렇다": 이항분포 // Each of n says yes with chance p: binomial
> E(X) = np,  V(X) = np(1 − p) :: 이항분포의 평균과 분산 // Mean and variance of a binomial
> p̂ = {X|n} :: 비율은 n으로 나눈 것 // The proportion divides by n
> E(p̂) = {np|n} = p :: 평균도 n으로 나눈다. 치우치지 않았다! // The mean divides by n: no bias!
> V(p̂) = {np(1 − p)|n^2} :: 분산은 n의 제곱으로 나눈다 // The variance divides by n squared
> = {p(1 − p)|n} :: n 하나를 약분 // Cancel one n
> σ(p̂) = √({p(1 − p)|n}) :: 표준편차는 분산의 √ // The standard deviation is the root
& 나라 사람을 세지 않고 세는 법 // Counting a nation without counting it
* 1802년 프랑스에는 사람이 몇 명이나 살았을까요? 모두 세려면 어마어마한 일! 수학자 라플라스는 꾀를 냈어요. // How many people lived in France in 1802? Counting everybody would be a giant task! The mathematician Laplace had an idea.
* 나라 곳곳의 마을 몇십 곳에서만 사람 수와 아기 수를 세게 했더니, 아기 1명에 사람이 28명쯤이었어요. 나라 전체에서 태어난 아기 수는 기록으로 알고 있었으니 28을 곱하면 끝! // People and babies were counted only in some dozens of districts. There were about 28 people for each yearly birth. The number of births in all France was on record, so multiply by 28!
* 약 2800만 명이라는 답이 나왔어요. 더 멋진 것은 라플라스가 "이 답이 얼마나 틀릴 수 있는지"까지 계산했다는 점이에요. 오늘 만든 σ(p̂)이 바로 그 일을 해요. // The answer was about 28 million. Better still, Laplace also worked out how wrong it might be. That is just the job of today’s σ(p̂).
# 95% 신뢰구간 // The 95% interval
@ con:1
> Z = {p̂ − p|SE} ~ N(0, 1) :: p̂에서 평균 p를 빼고 표준오차 SE로 나눈다 // Take the mean p from p̂ and divide by the standard error SE
> P(−1.96 ≤ {p̂ − p|SE} ≤ 1.96) = 0.95 :: 정규분포의 가운데 95% // The middle 95% of the normal curve
> −1.96 SE ≤ p̂ − p ≤ 1.96 SE :: 모두 SE를 곱한다 // Multiply through by SE
> −p̂ − 1.96 SE ≤ −p ≤ −p̂ + 1.96 SE :: 모두 p̂을 뺀다 // Subtract p̂ throughout
> p̂ + 1.96 SE ≥ p ≥ p̂ − 1.96 SE :: −1을 곱하면 부등호가 뒤집힌다 // Times −1: the signs turn round
> p̂ − 1.96 SE ≤ p ≤ p̂ + 1.96 SE :: 작은 쪽부터 다시 쓴다 // Write it from the small end
& 번호판으로 전차를 센 수학자들 // Counting tanks from their numbers
* 제2차 세계대전 때 연합군은 독일이 전차를 한 달에 몇 대 만드는지 알고 싶었어요. 정보원들은 약 1400대라고 했죠. 무시무시한 숫자! // In World War II the Allies wanted to know how many tanks Germany built each month. Intelligence reports said about 1400. Terrifying!
* 통계학자들은 부서진 전차의 부품에 찍힌 일련번호를 봤어요. 60번이 가장 크고 다섯 대를 봤다면, 전체는 60보다 조금 더 크겠죠? 이렇게 표본에서 전체를 짐작해 "약 246대"라고 했어요. // Statisticians looked at serial numbers on captured tanks. If you have seen five and the largest is number 60, the total is probably a bit over 60, right? Judging the whole from the sample, they said about 246.
* 전쟁이 끝나고 독일의 기록을 열어 보니… 245대! 표본 몇 개와 좋은 수학이 소문을 이겼어요. 얼마나 믿을 수 있는지까지 말해 주는 것이 신뢰구간이랍니다. // After the war the German records were opened: 245! A small sample and good mathematics beat the rumours. A confidence interval goes one better and says how far to trust the answer.
# 필요한 표본의 크기 // Sample size needed
@ key:4
> z × √({p̂(1 − p̂)|n}) ≤ E :: 오차한계가 E 이하가 되게 하자 // We want a margin of at most E
> z^2 × {p̂(1 − p̂)|n} ≤ E^2 :: 양쪽이 양수이니 제곱해도 된다. √가 사라진다 // Both are positive, so square: the root goes
> z^2 × p̂(1 − p̂) ≤ n × E^2 :: 양쪽에 n을 곱한다 // Multiply both sides by n
> n ≥ {z^2|E^2} × p̂(1 − p̂) = ({z|E})^2 × p̂(1 − p̂) :: E²으로 나눈다 // Divide by E²
> p̂(1 − p̂) = 0.25 − (p̂ − 0.5)^2 ≤ 0.25 :: p̂을 모르면 가장 큰 값을 쓴다. p̂ = 0.5 // With p̂ unknown use the largest: p̂ = 0.5
> n ≥ ({z|E})^2 × 0.25 :: 언제나 충분한 n // Always enough
& 틀린 신문을 든 대통령 // The president with the wrong newspaper
* 1948년 미국 대통령 선거 다음 날, 환하게 웃는 사진 한 장이 찍혔어요. 트루먼이 신문을 번쩍 들었는데 큰 글씨로 "듀이가 트루먼을 이겼다!" 그런데 이긴 사람은 트루먼이었어요! // Just after the US election of 1948 a famous photo was taken. A beaming Truman holds up a newspaper with the huge headline “Dewey Defeats Truman”. But the winner was Truman!
* 여론조사도 모두 틀렸어요. 1936년의 영웅 갤럽까지도요. 조사를 너무 일찍 끝냈고, 조사원이 말을 걸기 쉬운 사람을 골랐기 때문이에요. // The polls had all been wrong too, even Gallup, the hero of 1936. They stopped asking too early, and interviewers chose whom to talk to.
* n을 아무리 잘 계산해도 뽑는 방법이 치우치면 소용없어요. 이 식은 "무작위로 뽑았을 때"라는 약속 위에 서 있답니다. 그 뒤 여론조사는 무작위 추출로 바뀌어 갔어요. // The best n is no use if the choosing is one-sided. The formula rests on a promise: the sample is random. After that, polls moved towards random sampling.`;

  W.st3 = `
# z 통계량 // The z statistic
@ key:1
> H₀: p = p₀ 이 참이라고 놓는다 || assume H₀: p = p₀ is true :: 무죄라고 보고 시작 // Begin with “innocent”
> p̂의 평균 = p₀ || mean of p̂ = p₀ :: E(p̂) = p 에 p₀를 넣는다 // Put p₀ in E(p̂) = p
> p̂의 표준편차 = √({p₀(1 − p₀)|n}) || sd of p̂ = √({p₀(1 − p₀)|n}) :: 여기에도 p₀. H₀를 믿고 있으니까 // p₀ here too, since we are trusting H₀
> z = (p̂ − 평균) ÷ 표준편차 || z = (p̂ − mean) ÷ sd :: 표준화: 표준편차 몇 개만큼 떨어졌나 // Standardize: how many sds away?
> z = {p̂ − p₀|√(p₀(1 − p₀) ÷ n)} :: 넣으면 완성 // Put them in: done
& 82년 내내 남자아이가 더 많았다 // Eighty-two years of more boys
* 1710년, 앤 여왕의 의사 아버스넛은 런던의 세례 기록을 들여다보다 눈이 동그래졌어요. 82년 동안 한 해도 빠짐없이 남자아이가 더 많았던 거예요! // In 1710 John Arbuthnot, doctor to Queen Anne, studied London’s christening records and stared: in 82 years there had been more boys every single year!
* "남녀가 똑같이 태어난다면 이건 동전을 던져 82번 내리 앞면이 나온 것과 같다." 그 확률은 {1|2}을 82번 곱한 수, 거의 0이죠. // If boys and girls were equally likely, that would be like 82 heads in a row. The chance is {1|2} multiplied 82 times: practically 0.
* 그러니 "똑같다"는 가정이 틀렸다! 이것을 역사상 첫 가설검정으로 꼽는 사람이 많아요. 실제로 지금도 여자아이 100명에 남자아이가 105명쯤 태어난답니다. // So the assumption of “equal” must be wrong! Many call this the first hypothesis test in history. Even today about 105 boys are born for every 100 girls.
# 합동표본비율 // The pooled proportion
@ key:4
> H₀: p₁ = p₂ = p :: 두 집단의 비율이 같다고 놓는다 // Suppose both groups share one p
> 그러면 두 표본은 한 모집단에서 나온 셈 || then both samples come from one population :: 합쳐도 된다 // So we may pool them
> p̂ = {x₁ + x₂|n₁ + n₂} :: "그렇다"의 수를 더해 전체 사람 수로 나눈다 // All the yes answers over all the people
> V(p̂₁) = {p(1 − p)|n₁},  V(p̂₂) = {p(1 − p)|n₂} :: 표본비율의 분산 // Variance of each proportion
> V(p̂₁ − p̂₂) = {p(1 − p)|n₁} + {p(1 − p)|n₂} :: 서로 독립이면 빼도 분산은 더한다 // Independent: variances add even when subtracting
> = p(1 − p)(1/n₁ + 1/n₂) :: 같은 것으로 묶는다 // Factor out the common part
> SE = √(p̂(1 − p̂)(1/n₁ + 1/n₂)) :: 모르는 p에 p̂을 넣고 √ // Put p̂ for the unknown p and take the root
> z = {p̂₁ − p̂₂|SE} :: H₀에서 차이의 평균은 0이니 그대로 나눈다 // The mean difference is 0 under H₀, so just divide
& 태양에도 특허를 낼 수 있나요? // Could you patent the sun?
* 1950년대 여름이면 부모들은 떨었어요. 소아마비 때문에 수영장과 극장이 문을 닫기도 했죠. 소크가 백신을 만들었지만 정말 효과가 있을까요? // In the summers of the early 1950s parents were afraid: polio could even close pools and cinemas. Salk had made a vaccine, but did it really work?
* 1954년 100만 명이 넘는 어린이가 시험에 참여했어요. 그중 많은 어린이는 백신 20만 명쯤, 소금물 주사 20만 명쯤으로 무작위로 나뉘었고, 의사도 누가 무엇을 맞았는지 몰랐어요. 병에 걸린 비율은 소금물 쪽이 두 배도 넘었답니다! // In 1954 over a million children took part. In one large part about 200,000 got the vaccine and about 200,000 a salt-water shot, at random, and not even the doctors knew which. The rate of polio was more than twice as high with salt water!
* 온 나라에 종이 울렸어요. 누가 특허를 갖느냐고 묻자 소크는 "특허는 없습니다. 태양에 특허를 낼 수 있나요?"라고 답했지요. 두 비율을 비교하는 이 검정이 수많은 아이를 지켰어요. // Church bells rang across the country. Asked who owned the patent, Salk answered that there was none: could you patent the sun? Comparing two proportions protected countless children.
# 검정력은 왜 1 − β 일까 // Why power is 1 − β
@ con:1
> 실제로 H₀가 거짓일 때를 생각한다 || think of the case when H₀ is really false :: 찾아낼 것이 정말 있는 세계 // A world where there is something to find
> 판단은 "기각" 아니면 "기각하지 못함" || we either reject or fail to reject :: 둘 중 꼭 하나 // Exactly one of the two
> P(기각) + P(기각하지 못함) = 1 || P(reject) + P(fail to reject) = 1 :: 모든 경우의 확률의 합 // All the chances add to 1
> P(기각하지 못함) = β || P(fail to reject) = β :: 놓쳤다: 제2종 오류 // A miss: Type II error
> P(기각) = 1 − β || P(reject) = 1 − β :: 옮긴다. 제대로 찾아낼 확률 = 검정력 // Rearrange: the chance of finding it, the power
& 양치기 소년의 두 가지 오류 // The two errors of the boy who cried wolf
* 이솝 이야기의 양치기 소년은 심심해서 "늑대다!" 하고 외쳤어요. 마을 사람들이 달려왔지만 늑대는 없었죠. H₀ "늑대가 없다"를 잘못 버렸으니 제1종 오류! // Aesop’s shepherd boy was bored and shouted “Wolf!” The villagers came running, but there was none. They wrongly rejected H₀, “no wolf”: a Type I error!
* 몇 번 속은 사람들은 진짜 늑대가 왔을 때 꼼짝도 하지 않았어요. 이번에는 틀린 H₀를 버리지 못했으니 제2종 오류. 양들은 큰일 났죠! // Fooled a few times, they did not stir when a real wolf came. Now they failed to reject a false H₀: a Type II error, and bad news for the sheep!
* 순서까지 1종, 2종이라 외우기 딱 좋아요. 그럼 검정력은? 진짜 늑대가 왔을 때 마을이 알아차릴 확률이에요. // Even the order is Type I, then Type II, so it is easy to remember. And power? The chance that the village notices when a real wolf comes.`;

  W.st4 = `
# 기대도수 // Expected counts
@ con:0
> P(행) = {행의 합|전체} || P(row) = {row total|total} :: 아무나 뽑을 때 그 줄에 있을 확률 // The chance that a random person is in that row
> P(열) = {열의 합|전체} || P(column) = {column total|total} :: 그 열에 있을 확률 // And in that column
> P(행이면서 열) = P(행) × P(열) || P(row and column) = P(row) × P(column) :: H₀: 관계가 없다(독립) → 곱한다 // H₀: no link, independent → multiply
> E = 전체 × P(행) × P(열) || E = total × P(row) × P(column) :: 확률에 전체를 곱하면 사람 수 // Times the total gives a count
> = 전체 × {행의 합|전체} × {열의 합|전체} || = total × {row total|total} × {column total|total} :: 넣는다 // Put them in
> E = {(행의 합) × (열의 합)|전체} || E = {(row total) × (column total)|total} :: 전체 하나를 약분 // Cancel one total
& 주사위를 26306번 던진 사람 // The one who threw dice 26,306 times
* 1894년 영국의 생물학자 웰던은 편지에 놀라운 결과를 적었어요. 주사위 12개를 한꺼번에 던지고, 또 던지고… 모두 26306번! 주사위로 치면 30만 번이 넘어요. // In 1894 the English biologist Weldon reported an astonishing job: throwing 12 dice together, again and again, 26,306 times! That is over 300,000 single dice.
* 공정한 주사위라면 5와 6이 나온 비율은 {1|3}이어야 해요. 그런데 아주 조금 더 많이 나왔어요. 우연일까요? // With fair dice 5 or 6 should come up {1|3} of the time. It came up just a tiny bit more. Was that luck?
* 칼 피어슨은 1900년 카이제곱 검정을 발표하며 이 자료를 보기로 썼어요. 결론은 "우연이라기엔 너무 드물다!" 눈을 파낸 구멍 때문에 6쪽이 가벼웠던 것 같대요. // When Karl Pearson published the chi-square test in 1900, this was one of the examples. The verdict: too rare for luck! Perhaps the holes dug for the pips made the 6 side lighter.
# 자유도 (행 − 1)(열 − 1) // Degrees of freedom (r − 1)(c − 1)
@ key:3
> 표의 칸은 모두 (행) × (열) 개 || the table has (rows) × (columns) cells :: 합은 이미 정해져 있다 // The totals are fixed already
> 한 줄에서 마지막 칸은 저절로 정해진다 || the last cell of a row is forced :: 가로 합 − 나머지 // Row total minus the rest
> 줄마다 자유로운 칸은 (열 − 1) 개 || each row has (columns − 1) free cells :: 마지막 열은 고를 수 없다 // The last column cannot be chosen
> 한 열에서도 마지막 칸은 저절로 정해진다 || the last cell of a column is forced :: 세로 합 − 나머지 // Column total minus the rest
> 자유로운 줄은 (행 − 1) 개 || only (rows − 1) rows are free :: 마지막 줄은 고를 수 없다 // The last row cannot be chosen
> 자유도 = (행 − 1)(열 − 1) || df = (rows − 1)(columns − 1) :: 곱하면 마음대로 채울 수 있는 칸의 수 // Multiply: the cells we can fill freely
& 돈키호테라고 놀림받은 젊은이 // Called a Don Quixote
* 카이제곱을 만든 칼 피어슨은 그때 통계학의 왕이었어요. 그런데 1922년 젊은 피셔가 말했죠. "선생님, 자유도를 잘못 세셨습니다. 2 × 2 표는 3이 아니라 1이에요." // Karl Pearson, inventor of chi-square, was the king of statistics. Then in 1922 young Ronald Fisher said: the degrees of freedom are counted wrongly. A 2 × 2 table has 1, not 3.
* 피어슨은 화가 나서 피셔를 풍차에 덤비는 돈키호테에 빗댔어요. 하지만 피셔는 물러서지 않았답니다. // Pearson was furious and compared Fisher to Don Quixote charging at windmills. But Fisher did not back down.
* 몇 해 뒤 피셔는 실제로 만들어 본 2 × 2 표를 만 개도 넘게 모아 평균을 냈어요. 카이제곱의 평균은 자유도와 같아야 하는데, 결과는 거의 딱 1! 아무리 유명한 사람과 맞서도 증거가 이겨요. // A few years later Fisher averaged results from over ten thousand 2 × 2 tables. The mean of chi-square should equal the degrees of freedom, and it came out almost exactly 1! Evidence wins, however famous your opponent.
# 왜 E로 나눌까 // Why divide by E
@ key:2
> 어긋난 양 = O − E || gap = O − E :: 그냥 더하면 +와 −가 지워져 0이 된다 // Simply added, + and − cancel to 0
> (O − E)^2 :: 제곱하면 모두 0 이상 // Squared, none is negative
> 10명 예상에서 5명 차이: {25|10} = 2.5 || off by 5 when expecting 10: {25|10} = 2.5 :: 절반이나 어긋났다 // Off by half
> 1000명 예상에서 5명 차이: {25|1000} = 0.025 || off by 5 when expecting 1000: {25|1000} = 0.025 :: 거의 맞았다 // Almost right
> 그래서 E로 나누어 견준다: {(O − E)^2|E} || so compare with E: {(O − E)^2|E} :: 똑같은 5명도 뜻이 다르다 // The same 5 means different things
> χ^2 = Σ {(O − E)^2|E} :: 모든 칸의 점수를 더한다 // Add the scores of all cells
& 말 뒷발에 숨은 규칙 // The pattern in the horses’ kicks
* 1898년 보르트키에비치는 이상한 자료를 모았어요. 프로이센 기병대에서 해마다 말에게 차여 목숨을 잃은 군인의 수! 어떤 해에는 0명, 어떤 해에는 3명, 4명이었죠. // In 1898 Bortkiewicz gathered strange data: soldiers of the Prussian cavalry killed each year by horse kicks! Some years 0, other years 3 or 4.
* 사람들은 "4명이나! 그 부대에 문제가 있군!" 했을지 몰라요. 그런데 "완전히 우연일 때 나올 수"를 계산해 나란히 놓으니, 진짜 자료와 놀랄 만큼 똑같았어요. // Four! People might say something is wrong with that unit. But set beside the numbers expected from pure chance, the real data matched amazingly well.
* 관측 O와 기대 E를 나란히 놓고 "이 차이가 큰가?"를 묻는 것. 그 답을 숫자 하나로 만든 것이 카이제곱이에요. 가끔 큰 수가 나오는 것도 우연의 솜씨랍니다. // Put observed O next to expected E and ask: is the gap large? Chi-square turns the answer into one number. An occasional big value can be the work of chance as well.`;

  W.st5 = `
# t 통계량 // The t statistic
@ con:0
> x̄의 평균 = μ₀,  표준편차 = {σ|√(n)} || mean of x̄ = μ₀,  sd = {σ|√(n)} :: H₀: μ = μ₀ 가 참일 때 표본평균의 분포 // How sample means behave if H₀: μ = μ₀ is true
> z = {x̄ − μ₀|σ ÷ √(n)} :: 표준화. σ를 알면 정규분포 // Standardize; with σ known it is normal
> σ는 모집단을 다 알아야 안다 || σ needs the whole population :: 보통은 모른다 // Usually unknown
> t = {x̄ − μ₀|s ÷ √(n)} :: σ 대신 표본에서 구한 s // Use s from the sample instead
> s는 표본마다 달라진다 || s changes from sample to sample :: 분모까지 흔들린다! // Now the bottom wobbles too!
> s가 작게 나온 표본은 t가 아주 커진다 → 꼬리가 두껍다 || when s is small, t is huge → fatter tails :: 그래서 정규분포 대신 t-분포 // So use the t-distribution, not the normal
& 카드 3000장을 섞은 "학생" // “Student” and 3000 shuffled cards
* 맥주 회사 기네스에서 일한 고셋은 궁금했어요. 자료가 네 개뿐이면 평균은 얼마나 믿을 수 있을까? 식을 찾았지만 확인하고 싶었죠. // Gosset, who worked at the Guinness brewery, wondered: with only four values, how far can you trust a mean? There was a formula, but it needed checking.
* 그래서 영국 경찰이 잰 사람 3000명의 키와 손가락 길이를 카드 3000장에 옮겨 적었어요. 카드를 잘 섞어 4장씩 750묶음! 묶음마다 계산해 보니 식과 잘 맞았어요. 컴퓨터가 없던 시절의 컴퓨터 실험이죠. // So the heights and finger lengths of 3000 people, measured by the British police, were copied onto 3000 cards. Shuffled and dealt in fours: 750 samples! Worked out one by one, they fitted the formula well. A computer simulation before computers!
* 회사가 직원 이름으로 발표하는 것을 막아서, 1908년 논문의 지은이는 그냥 "학생(Student)"이에요. 그래서 지금도 "스튜던트의 t"라고 부른답니다. // The company did not let staff publish under their names, so the author of the 1908 paper is simply “Student”. We still call it Student’s t.
# 두 표본의 표준오차 // Standard error for two samples
@ key:5
> V(x̄₁) = {σ₁^2|n₁},  V(x̄₂) = {σ₂^2|n₂} :: 표본평균의 분산 = 분산 ÷ n // Variance of a mean = variance ÷ n
> V(x̄₁ − x̄₂) = V(x̄₁) + (−1)^2 × V(x̄₂) :: 서로 독립일 때. 앞의 수 −1은 제곱되어 나온다 // For independent samples; the factor −1 comes out squared
> = V(x̄₁) + V(x̄₂) :: (−1)² = 1 이라 빼도 더해진다! // (−1)² = 1, so subtracting still adds!
> = {σ₁^2|n₁} + {σ₂^2|n₂} :: 넣는다 // Put them in
> SE = √({s₁^2|n₁} + {s₂^2|n₂}) :: 모르는 σ 대신 s를 쓰고 √ // Use s for the unknown σ and take the root
& 우유 실험을 망친 친절한 마음 // The kindness that spoiled the milk test
* 1930년 스코틀랜드에서 어마어마한 실험을 했어요. 초등학생 2만 명! 만 명은 날마다 학교에서 우유를 마시고, 만 명은 마시지 않았죠. 우유를 마시면 더 잘 자랄까요? // In 1930 Scotland ran an enormous experiment with 20,000 schoolchildren. 10,000 drank milk at school every day and 10,000 did not. Does milk make you grow?
* 그런데 몇몇 선생님이 두 집단을 "고르게" 하려고 아이들을 바꿀 수 있었어요. 마음 착한 선생님들은 야위고 가난한 아이에게 우유를 주고 싶었죠. 그 바람에 처음부터 두 집단이 달라져 버렸어요! // But teachers were allowed to swap children to “balance” the groups. Kind teachers wanted the thin, poor children to have the milk, so the groups were different from the start!
* "학생" 고셋은 이 점을 콕 집으며 말했어요. 쌍둥이 50쌍만 잘 나누어 비교해도 2만 명보다 나을 거라고요! 식이 맞으려면 두 표본을 공정하게 나누는 것이 먼저랍니다. // Gosset, our “Student”, pointed this out and said that a careful comparison of just 50 pairs of identical twins would have been better than 20,000 children! Before the formula comes a fair split.
# 왜 n − 1 일까 // Why n − 1
@ key:1
> (x₁ − x̄) + (x₂ − x̄) + … + (xₙ − x̄) :: 편차를 모두 더해 보자 // Add up all the deviations
> = (x₁ + x₂ + … + xₙ) − nx̄ :: x̄가 n번 빠진다 // x̄ is taken away n times
> = nx̄ − nx̄ = 0 :: 자료의 합 = 개수 × 평균 // Sum of data = count × mean
> n − 1 개를 알면 마지막 편차가 정해진다 || knowing n − 1 of them fixes the last :: 합이 0이 되어야 하니까 // Because the sum must be 0
> x̄는 자료에 가장 가까운 수라 Σ(x − x̄)^2 ≤ Σ(x − μ)^2 || x̄ hugs the data, so Σ(x − x̄)^2 ≤ Σ(x − μ)^2 :: 진짜 평균 μ 대신 x̄를 쓰면 흩어짐이 작게 나온다 // Using x̄ for the true mean μ makes the spread look too small
> 평균적으로 Σ(x − x̄)^2 = (n − 1)σ^2 || on average Σ(x − x̄)^2 = (n − 1)σ^2 :: nσ² 에서 x̄의 흔들림 n × {σ²|n} = σ² 만큼 빠진다 // nσ² loses the wobble of x̄, n × {σ²|n} = σ²
> s^2 = {Σ(x − x̄)^2|n − 1} :: 그래서 n − 1 로 나누면 딱 맞는다 // So dividing by n − 1 is just right
& 0.8초 때문에 쫓겨난 조수 // Dismissed over 0.8 seconds
* 1796년 그리니치 천문대의 조수 키네브룩은 일자리를 잃었어요. 별이 선을 지나는 시각을 대장보다 0.8초쯤 늦게 적었기 때문이에요. "게으르군!" // In 1796 Kinnebrook, an assistant at Greenwich Observatory, was dismissed for noting the moment a star crossed a line about 0.8 seconds later than the chief. Careless!
* 20년쯤 뒤 독일의 천문학자 베셀이 이 이야기를 읽고 갸우뚱했어요. 다른 뛰어난 천문학자들과 견주어 보니, 누구나 저마다 조금씩 늘 다르게 적는 거예요! 조수의 잘못이 아니었어요. // Some 20 years later the German astronomer Bessel read of it and wondered. Compared with other fine observers, everyone turned out to have a steady little difference! It was not the assistant’s fault.
* 재는 일에는 늘 흔들림이 있고, 그 크기를 바르게 어림하려면 n이 아니라 n − 1로 나눠야 해요. 그래서 이것을 "베셀 보정"이라고 불러요. // Every measurement wobbles, and to judge the size of the wobble rightly you divide by n − 1, not n. So it is called Bessel’s correction.`;

  W.st6 = `
# 왜 (x̄, ȳ)를 지날까 // Why the line passes through (x̄, ȳ)
@ key:2
> Σ(y − a − bx)^2 을 가장 작게 || make Σ(y − a − bx)^2 smallest :: 잔차의 제곱의 합 // The sum of squared residuals
> b를 정해 두고 a만 움직인다 || hold b still and move only a :: a의 이차식이라 꼭짓점에서 가장 작다 // A quadratic in a, smallest at its vertex
> −2Σ(y − a − bx) = 0 :: a로 미분해서 0. 속의 −a를 미분한 −1이 곱해진다 // Differentiate in a: the −a inside gives a factor −1
> Σ(y − a − bx) = 0 :: −2로 나눈다. 잔차의 합은 0! // Divide by −2: residuals add to 0!
> Σy − na − bΣx = 0 :: 나누어 더한다. a는 n번 // Split the sum; a appears n times
> nȳ − na − bnx̄ = 0 :: Σy = nȳ, Σx = nx̄
> ȳ = a + bx̄ :: n으로 나누고 옮긴다. (x̄, ȳ)가 직선 위에 있다! // Divide by n and rearrange: (x̄, ȳ) is on the line!
& 1미터에 숨은 비밀 // The secret inside the metre
* 1792년 프랑스의 들랑브르와 메생은 지구를 재러 떠났어요. 북극에서 적도까지의 천만분의 일을 "1미터"로 정하기로 했거든요. 전쟁 속에서 간첩으로 몰리기까지 하며 약 7년이 걸렸죠. // In 1792 Delambre and Méchain set out to measure the Earth. A ten-millionth of the way from the North Pole to the equator was to be “one metre”. It took about seven years, in wartime, even being taken for spies.
* 그런데 메생에게는 말 못 할 고민이 있었어요. 바르셀로나에서 잰 값끼리 아주 조금 맞지 않았던 거예요. 메생은 부끄러워하며 숨겼고, 평생 괴로워했답니다. // But Méchain had a secret worry. The measurements made in Barcelona disagreed very slightly. Ashamed, Méchain hid it and suffered for life.
* 1805년 르장드르는 바로 이 지구 자료에도 최소제곱법을 써 보였어요. "서로 안 맞는 것은 잘못이 아니라 당연한 흔들림! 제곱의 합이 가장 작은 값을 고르자." 메생이 이 방법을 알았더라면 얼마나 좋았을까요? // In 1805 Legendre showed least squares at work on those very Earth measurements. Disagreement is no disgrace but natural wobble: choose the value with the least sum of squares! If only Méchain had known.
# 기울기 b = r × {s_y|s_x} // Slope b = r × {s_y|s_x}
@ con:0
> X = {x − x̄|s_x},  Y = {y − ȳ|s_y} :: 두 변수를 표준화한다. 평균의 점이 원점으로 // Standardize both: the point of means moves to the origin
> ΣX^2 = {Σ(x − x̄)^2|s_x^2} = n − 1 :: s² = Σ(x − x̄)² ÷ (n − 1) 이므로 // Because s² = Σ(x − x̄)² ÷ (n − 1)
> ΣY^2 = n − 1,  ΣXY = (n − 1)r :: Y도 같고, 뒤의 것은 r의 뜻 // The same for Y; the last is the definition of r
> 직선은 원점을 지난다: Y = mX || the line passes the origin: Y = mX :: 평균의 점을 지나므로 // It passes the point of means
> Σ(Y − mX)^2 = ΣY^2 − 2mΣXY + m^2 ΣX^2 :: 제곱을 펼친다 // Expand the square
> = (n − 1)(1 − 2mr + m^2) :: 위의 값을 넣고 묶는다 // Put in the values and factor
> = (n − 1)((m − r)^2 + 1 − r^2) :: 완전제곱식으로 // Complete the square
> m = r 일 때 가장 작다 || smallest at m = r :: (m − r)² 이 0 // (m − r)² is 0
> {ŷ − ȳ|s_y} = r × {x − x̄|s_x} :: 원래 글자로 되돌린다 // Back to the original letters
> ŷ − ȳ = r × {s_y|s_x} × (x − x̄) → b = r × {s_y|s_x} :: s_y 를 곱한다. x 앞의 수가 기울기 // Multiply by s_y: the number before x is the slope
& 혼내면 잘하고 칭찬하면 못한다? // Scolding works and praise does not?
* 비행 교관이 심리학자 카너먼에게 말했어요. "멋지게 착륙한 조종사를 칭찬하면 다음에는 꼭 못합니다. 형편없는 조종사를 혼내면 다음에는 잘하고요. 그러니 칭찬은 나빠요!" // A flight instructor told the psychologist Kahneman: praise a trainee for a fine landing and the next is worse. Scold a bad one and the next is better. So praise is bad!
* 카너먼은 번쩍 깨달았어요. 유난히 멋진 착륙에는 운도 들어 있어요. 다음번에는 칭찬을 받든 말든 평소 실력으로 돌아갈 뿐이죠. 아주 못한 다음도 마찬가지! // Kahneman saw the light. An unusually fine landing includes some luck. Next time it drifts back to normal, praised or not. The same after an awful one!
* 이것이 "평균으로의 회귀"예요. r이 1보다 작으면 예상은 늘 평균 쪽으로 끌려와요. 그러니 칭찬은 마음껏 해도 된답니다! // This is regression to the mean. With r below 1 the prediction is always pulled towards the average. So go on, praise all you like!
# r² 의 뜻 // The meaning of r²
@ key:4
> 직선이 없을 때: 모두 평균 ȳ로 예상 || without a line: predict the mean ȳ for all :: 표준화하면 Y = 0 으로 예상하는 것 // Standardized, that is predicting Y = 0
> 처음 흔들림 = ΣY^2 = n − 1 || variation at the start = ΣY^2 = n − 1 :: 이것을 100%로 본다 // Call this 100%
> 직선을 쓰면: Σ(Y − rX)^2 = (n − 1)(1 − 2r × r + r^2) || with the line: Σ(Y − rX)^2 = (n − 1)(1 − 2r × r + r^2) :: 기울기의 유도에서 m = r // Put m = r in the slope derivation
> = (n − 1)(1 − r^2) :: 정리: 직선을 쓰고도 남은 흔들림 // Tidy: the variation still left
> 남은 비율 = {(n − 1)(1 − r^2)|n − 1} = 1 − r^2 || share left = {(n − 1)(1 − r^2)|n − 1} = 1 − r^2 :: 처음 것으로 나눈다 // Divide by the start
> 설명된 비율 = 1 − (1 − r^2) = r^2 || share explained = 1 − (1 − r^2) = r^2 :: 전체에서 남은 것을 뺀다 // Take what is left from the whole
& 황새가 아기를 데려온다? // Do storks bring babies?
* 유럽에는 황새가 아기를 물어다 준다는 옛이야기가 있어요. 2000년에 영국의 매슈스가 장난스럽게 진짜 자료를 모아 봤어요. 유럽 17개 나라의 황새 수와 태어난 아기 수! // An old European tale says that storks bring babies. In 2000 Robert Matthews playfully collected real data: storks and births in 17 European countries!
* 결과는 r = 0.62. 우연이라기엔 꽤 드문 값이에요. r²은 약 0.38이니 "황새가 아기 수의 변화를 38% 설명한다"고 할 수 있겠네요?! // The result: r = 0.62, quite unlikely to be luck. r² is about 0.38, so storks “explain” 38% of the variation in births?!
* 물론 진짜 까닭은 따로 있을 거예요. 나라가 크면 황새도 많고 아기도 많으니까요! r²의 "설명한다"는 예상에 도움이 된다는 뜻이지, 까닭이라는 뜻이 아니랍니다. // There is surely another reason: a big country has more storks and more babies! In r², “explain” means it helps to predict, not that it is the cause.`;
})(typeof window !== 'undefined' ? window : globalThis);
