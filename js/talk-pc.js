/* AP Precalculus 핵심 정리 음성 설명 대본 */
(function (G) {
  const W = G.MS.talkText = G.MS.talkText || {};
  W.pc1 = `
# 평균변화율
: 3시간 동안 150킬로미터를 달렸다면 평균 시속 50이에요. 중간에 빨랐는지 느렸는지는 몰라도 전체로 보면 그렇다는 말이죠. // Drive 150 kilometres in three hours and you average fifty an hour, whatever happened in between.
$ {f(b) − f(a)|b − a} :: 함수도 똑같아요. 변한 양을 간 거리로 나눕니다. 두 점을 이은 직선의 기울기예요. // Functions are the same: change in output over change in input, the slope of the line joining two points.
$ f(x) = x^2 + 1,  [0, 3]:   f(0) = 1,   f(3) = 10 :: 0에서 3까지 볼까요? 양 끝의 높이는 1과 10. // From zero to three, the end heights are one and ten.
$ {10 − 1|3 − 0} = 3 :: 9를 3으로 나누면 3이에요. 1만큼 갈 때마다 평균 3씩 올라간 거죠. // Nine over three is three: on average, up three for each step.
? 그럼 이 구간에서 언제나 3씩 올라갔을까요? // So did it always rise by three?
$ f(1) − f(0) = 1,    f(3) − f(2) = 5 :: 아니에요. 처음에는 1, 마지막에는 5 올라갔어요. 평균은 전체를 고르게 편 값입니다. // No. It rose by one at first and by five at the end. The average smooths it out.
$ [1, 3]:   {10 − 2|2} = 4 :: 구간이 바뀌면 값도 바뀌어요. 그래서 어느 구간인지 꼭 함께 말해야 합니다. // A different interval gives a different value, so always say which interval.
$ {f(a) − f(b)|b − a} ✗ :: 빼는 순서는 위아래가 같아야 해요. 위는 뒤에서 앞을, 아래는 앞에서 뒤를 빼면 부호가 반대가 됩니다. // Subtract in the same order top and bottom, or the sign flips.
$ −2 °C/h :: 음수가 나오면 줄어들고 있다는 뜻이고, 단위는 출력 단위 나누기 입력 단위예요. 한 시간에 2도씩 내려간다처럼 말로 풀 수 있어야 합니다. // A negative means decreasing. The units are output per input, such as degrees per hour. Be able to say it in words.
: 직선이면 어느 구간에서나 같고, 그 값이 바로 기울기예요. // For a straight line it is the same everywhere: the slope.
: 변한 양 나누기 간 거리. // Change over distance.
# 변화율의 변화
: 자동차가 달리는 것과 점점 빨라지는 것은 다르죠. 이번에는 값이 아니라 변화율이 어떻게 변하는지를 봅니다. // Driving and speeding up are different things. Now we look at how the rate itself changes.
$ y:   1, 3, 7, 13 :: x를 1씩 늘렸을 때의 값이에요. // Outputs as x goes up by one.
$ 차이:   2, 4, 6 || differences:   2, 4, 6 :: 이웃끼리 빼 보면 2, 4, 6. 늘어나는 폭이 점점 커지고 있네요. // The differences are two, four, six: the growth is growing.
$ 차이의 차이:   2, 2 || second differences:   2, 2 :: 한 번 더 빼면 2, 2로 일정합니다. 차이의 차이가 일정하면 이차함수예요. // Subtract again: two, two. Constant second differences mean a quadratic.
? 왜 이차함수는 두 번째 차이가 일정할까요? // Why is that so for quadratics?
$ (x + 1)^2 − x^2 = 2x + 1 :: 한 번 빼면 차수가 하나 내려가 일차가 되고, 또 빼면 상수가 되기 때문이에요. // Each subtraction lowers the degree by one: quadratic to linear to constant.
$ 2a × (간격)^2 = 2   →   a = 1 || 2a × (step)^2 = 2   →   a = 1 :: 두 번째 차이는 2a 곱하기 간격의 제곱. 간격이 1이면 a는 1입니다. // The second difference is two a times the step squared, so here a is one.
$ y = x^2 + x + 1 ✓ :: 식은 x 제곱 더하기 x 더하기 1. 0, 1, 2, 3을 넣으면 1, 3, 7, 13이 맞아요. // The formula is x squared plus x plus one, which gives exactly those values.
$ ↗ 커짐: ∪      ↘ 작아짐: ∩ || ↗ increasing: ∪      ↘ decreasing: ∩ :: 변화율이 커지면 그릇처럼, 작아지면 언덕처럼 휘어요. // If the rate increases, it bends like a bowl; if it decreases, like a hill.
: 조심하세요. 언덕 모양이라고 함수가 줄어드는 것은 아니에요. 5, 9, 12, 14처럼 계속 늘지만 느는 폭이 줄면 언덕 쪽으로 휩니다. // Careful: a hill bend does not mean the function falls. Five, nine, twelve, fourteen keeps rising, but by less each time.
: x의 간격이 똑같은지 먼저 확인하세요. 간격이 다르면 차이를 비교할 수 없습니다. // First check that x goes up in equal steps, or the differences mean nothing.
: 변화율이 커지면 그릇, 작아지면 언덕, 차이의 차이가 일정하면 이차. // Rate rising, bowl; rate falling, hill; constant second differences, quadratic.
# 근의 중복도
: 공이 바닥에 닿을 때 뚫고 지나갈 수도 있고 튀어 오를 수도 있죠. 그래프도 x축에서 두 가지로 행동합니다. // A ball may break through the floor or bounce. Graphs do the same at the x-axis.
$ y = (x + 1)(x − 2)^2 :: 근은 빼기 1과 2. 그런데 x 빼기 2는 두 번 곱해져 있어요. 이 횟수를 중복도라고 합니다. // The zeros are negative one and two, and x minus two appears twice. That count is the multiplicity.
$ x = 1.9:  (−0.1)^2 > 0,     x = 2.1:  (0.1)^2 > 0 :: 2의 바로 왼쪽과 오른쪽을 보세요. 제곱이라 양쪽 모두 양수. 부호가 바뀌지 않으니 튕겨요. // Just left and right of two, the square is positive on both sides. No sign change, so it bounces.
$ x = −1:   부호 바뀜 || x = −1:   sign changes :: 빼기 1에서는 한 번만 곱해져 있으니 부호가 바뀌고 통과합니다. // At negative one it appears once, so the sign changes and it passes through.
? 세 번 곱해지면 어떻게 될까요? // What about three times?
$ y = (x − 1)^3 :: 홀수라 통과하지만, 1 근처에서 잠깐 납작하게 누웠다가 지나가요. 횟수가 많을수록 더 납작합니다. // Odd, so it passes through, but it flattens out for a moment first. The higher the count, the flatter.
$ 홀수: 통과      짝수: 튕김 || odd: through      even: bounce :: 그래서 홀수는 통과, 짝수는 튕김이에요. // So odd goes through and even bounces.
$ 1 + 2 = 3 :: 중복도를 모두 더하면 차수예요. 이 함수는 3차입니다. 그래프를 보고 차수를 짐작할 수도 있죠. // Multiplicities add to the degree, three here. You can estimate the degree from a graph.
$ (x + 1)(x − 2)^2 ≥ 0   →   x ≥ −1 :: 부등식을 풀 때 특히 좋아요. 2에서는 부호가 그대로니, 빼기 1 이상이면 모두 0 이상입니다. // It is great for inequalities: the sign does not change at two, so everything from negative one up works.
$ x^2 + 1 :: 실근이 없는 인수도 있어요. 그래프는 x축과 만나지 않지만 차수에는 들어갑니다. // Some factors have no real zeros. They never touch the axis but still count in the degree.
: 홀수 번 겹치면 통과, 짝수 번 겹치면 튕김. // Odd multiplicity crosses, even multiplicity bounces.
# 양 끝의 모습
: 비행기에서 산을 내려다보면 작은 바위는 안 보이고 큰 모양만 보여요. 그래프도 아주 멀리서 보면 가장 센 항 하나만 보입니다. // From a plane you see only a mountain's overall shape, not its rocks. From far away, a graph shows only its strongest term.
$ y = −2x^4 + 5x :: x가 100이면 앞은 2억쯤, 뒤는 500이에요. 뒤는 없는 것이나 마찬가지죠. // At a hundred, the first part is two hundred million and the second just five hundred. It hardly matters.
$ y ≈ −2x^4 :: 그래서 양 끝은 빼기 2x의 네제곱과 똑같이 움직입니다. // So the ends behave like negative two x to the fourth.
$ lim (x→∞) y = −∞,    lim (x→−∞) y = −∞ :: 네제곱은 어느 쪽이든 양수, 앞이 음수라 양쪽 모두 아래로 내려가요. // A fourth power is positive on both sides, and the coefficient is negative, so both ends fall.
? 차수가 홀수면 어떻게 될까요? // And if the degree is odd?
$ y = x^3:   ↙ ↗      y = −x^3:   ↖ ↘ :: 왼쪽에서는 음수, 오른쪽에서는 양수라 양 끝이 서로 반대로 갑니다. // It is negative on the left and positive on the right, so the ends go opposite ways.
: 그러니 볼 것은 두 가지뿐이에요. 차수가 짝수인지 홀수인지, 앞의 계수가 양수인지 음수인지. // So look at just two things: is the degree even or odd, and is the leading coefficient positive or negative?
$ y = 3 − x + 2x^5 :: 순서가 섞여 있으면 조심하세요. 맨 앞에 있는 3이 아니라 차수가 가장 높은 2x의 다섯제곱을 봐야 합니다. // If terms are out of order, do not take the first one written. Find the highest power.
$ y = (x + 1)(x − 2)^2   →   x × x^2 = x^3 :: 인수로 되어 있으면 각 괄호의 가장 센 항만 곱해 보면 돼요. // In factored form, multiply the strongest term from each bracket.
: AP에서는 극한 기호로 쓰라고 해요. x가 무한대로 갈 때, 음의 무한대로 갈 때, 두 줄을 모두 쓰세요. // AP wants limit notation. Write both lines, for infinity and for negative infinity.
: 멀리서는 최고차항만 보인다, 차수의 홀짝과 부호. // From afar only the leading term shows: its parity and its sign.
# 구멍과 점근선
: 분수로 된 함수는 분모가 0이 되는 곳에서 말썽을 부려요. 그런데 말썽이 두 종류입니다. 벽이 서거나, 구멍 하나만 뚫리거나. // Fractional functions misbehave where the bottom is zero, in two ways: a wall, or just a tiny hole.
$ y = {(x − 1)(x + 2)|x − 1} = x + 2   (x ≠ 1) :: 위아래에 똑같은 x 빼기 1이 있으면 지워져요. 남는 것은 직선입니다. // The same factor above and below cancels, leaving a line.
$ (1, 3) :: 하지만 처음 식에서 1은 넣을 수 없었으니, 직선에서 1 콤마 3 한 점만 뚫려 있어요. 이것이 구멍. 높이는 약분한 식에 넣어 구합니다. // But one was never allowed, so the line has a hole at one comma three. Find its height from the simplified form.
$ y = {x + 2|x − 1}   →   x = 1 :: 지워지지 않고 분모에만 남으면 벽, 세로 점근선이에요. 1에 가까워질수록 끝없이 치솟습니다. // If it stays only in the bottom, there is a wall: a vertical asymptote, where the graph shoots off.
? 0분의 0이 나오면 무조건 구멍일까요? // Is zero over zero always a hole?
$ {x − 1|(x − 1)^2} = {1|x − 1}   →   x = 1 :: 아니에요. 분모에 더 많이 있으면 지우고도 남아서 벽이 됩니다. 끝까지 약분하고 보세요. // No. If the bottom has more copies, one survives and makes a wall. Simplify fully first.
$ {3x + 1|x − 2} → 3,     {x + 1|x^2 + 1} → 0 :: 가로 점근선은 양 끝의 이야기예요. 차수가 같으면 계수의 비, 분모가 높으면 0. // Horizontal asymptotes concern the ends: equal degrees, the ratio of coefficients; larger bottom, zero.
$ {x^2 + 1|x} = x + {1|x}   →   y = x :: 분자의 차수가 딱 1 크면 나눠 보세요. 나머지는 사라지고 몫인 직선, 비스듬한 점근선에 가까워집니다. // If the top is exactly one degree higher, divide. The remainder fades and the graph hugs the quotient, a slant asymptote.
: 가로나 비스듬한 점근선은 가운데에서 그래프가 넘어가도 괜찮아요. 하지만 세로 점근선은 절대 지나갈 수 없습니다. // A graph may cross a horizontal or slant asymptote in the middle, but never a vertical one.
: 인수분해, 약분, 분모 확인, 양 끝 확인. 이 순서로 하면 그림이 완성돼요. // Factor, cancel, check the bottom, check the ends: then you can sketch it.
: 약분되면 구멍, 분모에 남으면 벽, 몫이 비스듬한 점근선. // Cancelled, a hole; left below, a wall; the quotient, a slant asymptote.`;
  W.pc2 = `
# 더하기 모형과 곱하기 모형
: 매주 5천 원씩 받는 용돈과, 매주 두 배가 되는 용돈. 처음에는 비슷해 보여도 몇 달 뒤에는 상상도 못 할 차이가 나요. // Five dollars more each week, or double each week? They start alike, but months later the gap is unbelievable.
$ 4,  7,  10,  13 :: x가 1씩 늘 때 값이 이렇다면, 이웃끼리 빼 보세요. 언제나 3이에요. // Subtract neighbours: always three.
$ y = 4 + 3x :: 같은 수가 더해지면 일차함수. 처음 값 4에 3을 x번 더했죠. // Adding the same amount is linear: start at four and add three, x times.
$ 3,  6,  12,  24 :: 이번에는 빼면 3, 6, 12로 달라요. 그럼 나눠 볼까요? 언제나 2입니다. // Here differences vary, but dividing gives two every time.
$ y = 3 × 2^x :: 같은 수가 곱해지면 지수함수예요. 처음 값 3에 2를 x번 곱했습니다. // Multiplying by the same amount is exponential: three, times two, x times.
? 100에서 매년 10퍼센트씩 줄어드는 것은 어느 쪽일까요? // Losing ten percent each year from a hundred: which kind?
$ 100, 90, 81, 72.9   →   y = 100 × 0.9^x :: 퍼센트로 변하면 언제나 곱하기예요. 10, 9, 8.1로 줄어드는 양이 달라지죠. 0.1이 아니라 남는 0.9를 곱합니다. // Percent change always multiplies. The losses are ten, nine, 8.1. Multiply by what remains, 0.9, not 0.1.
$ x: 0, 2, 4     y: 5, 20, 80   →   r^2 = 4   →   r = 2 :: x의 간격이 2면 조심하세요. 두 칸에 4배니 한 칸에는 2배입니다. // If x goes up by twos, four times per two steps means twice per step.
$ y = a + dx,    y = a × r^x :: 등차수열과 등비수열을 이어지게 만든 것이 바로 이 두 함수예요. // These are arithmetic and geometric sequences made continuous.
: 둘이 경주하면 누가 이길까요? 1보다 큰 수를 곱하는 지수함수는 처음에 뒤처져도 결국 어떤 일차함수든 앞지릅니다. // In a race, an exponential with factor above one may lag at first but eventually beats every line.
: 빼서 일정하면 일차, 나눠서 일정하면 지수. // Constant differences, linear; constant ratios, exponential.
# 로그 모형
: 소리가 10배 세지면 우리 귀에는 한 단계 커진 것으로 들려요. 100배면 두 단계. 곱하기가 더하기로 바뀌는 것, 이것이 로그입니다. // Ten times the sound energy feels one step louder; a hundred times, two steps. Multiplying turns into adding: that is a logarithm.
$ y = 3 + 2 log_2 x :: 이 함수에서 x를 두 배로 해 볼까요? // Double x in this function.
$ log_2 (2x) = log_2 x + 1 :: 로그 안에서 곱해진 2는 밖에서 더하기 1이 되죠. // The two inside becomes plus one outside.
$ 2 × 1 = 2 :: 앞에 2가 곱해져 있으니 y는 언제나 2만큼 늘어요. x가 1에서 2가 되든, 100에서 200이 되든 똑같습니다. // With the two in front, y rises by two, whether x goes from one to two or a hundred to two hundred.
? 표를 보고 로그 모형인지 어떻게 알까요? // How can you spot a log model from a table?
$ x: 1, 3, 9, 27     y: 5, 7, 9, 11 :: x가 3배씩 되는데 y는 2씩 더해져요. x는 곱하기, y는 더하기면 로그입니다. // X triples while y adds two. X multiplies and y adds: a log.
$ y = 5 + 2 log_3 x :: x가 1일 때 5, 3배마다 2니 식은 이렇게 됩니다. // Five at x equal to one, plus two for each tripling.
: 지수함수와 정확히 반대예요. 지수는 x가 더해질 때 y가 곱해지고, 로그는 x가 곱해질 때 y가 더해집니다. 서로 거울이죠. // The exact mirror of exponentials, where x adds and y multiplies.
$ pH,   dB,   지진 규모 || pH,   dB,   earthquake magnitude :: 산성도, 소리, 지진의 규모가 모두 로그예요. 규모 7은 규모 5보다 2 큰 것이 아니라 흔들림이 100배입니다. // Acidity, sound and earthquakes use logs. Magnitude seven shakes a hundred times as much as five, not a little more.
$ ln x:   0, 2.3, 4.6, 6.9   (x = 1, 10, 100, 1000) :: 로그는 끝없이 커지지만 갈수록 아주 느려져요. 멈추는 것은 아니니 가로 점근선은 없습니다. // Logs grow forever but ever more slowly. They never stop, so there is no horizontal asymptote.
$ x > 0 :: 그리고 x는 꼭 양수여야 해요. // And x must be positive.
: x에 곱하면 y에 더해지는 거울. // Multiply x, add to y: the mirror.
# 세미로그 그래프
: 1, 10, 100, 1000, 만을 보통 종이에 그리면 앞의 것들은 바닥에 붙어 안 보여요. 세로 눈금을 0승, 1승, 2승으로 바꾸면 모두 잘 보입니다. // Plot one, ten, a hundred, a thousand on ordinary paper and the small ones vanish at the bottom. Mark the vertical axis by powers instead and all are visible.
$ 1, 10, 100, 1000   →   0, 1, 2, 3 :: 세로에 y 대신 로그 y를 적는 거예요. 한 칸 올라갈 때마다 10배입니다. // Plot log y instead of y. Each step up is ten times more.
$ y = ab^x   →   log y = log a + x log b :: 지수함수에 로그를 씌우면 곱이 더하기로, 지수가 앞으로 나와요. // Take logs of an exponential: the product becomes a sum and the exponent comes forward.
? 이 식을 x에 대해 보면 어떤 모양일까요? // As a function of x, what shape is it?
: 직선이에요! 기울기는 로그 b, 세로축과 만나는 곳은 로그 a. 그래서 세미로그 종이에서 직선이면 지수함수라고 바로 알 수 있습니다. // A line, with slope log b and intercept log a. So a straight line on semi-log paper means exponential.
$ log y = 2 + 0.3x :: 거꾸로 직선에서 원래 함수를 찾아 봐요. // Now go back from the line.
$ y = 10^(2 + 0.3x) = 10^2 × (10^(0.3))^x ≈ 100 × 2^x :: 10의 거듭제곱으로 풀면 100 곱하기 약 2의 x제곱이에요. // Raise ten to both sides: about a hundred times two to the x.
$ y = 2 + 0.3^x ✗ :: 2와 0.3을 그대로 쓰면 안 돼요. 로그의 세계에서 나온 수니까 10의 거듭제곱으로 돌려놓아야 합니다. // Do not use two and 0.3 directly. They live in the log world, so convert them back.
$ {log 80 − log 10|3} = {log 8|3} = log 2 :: 두 점에서 기울기를 구할 때도 y가 아니라 로그 y로 빼야 해요. // For the slope from two points, subtract log y values, not y values.
: 가로 눈금은 그대로라는 것도 기억하세요. 반쪽만 로그라서 세미로그입니다. 일차함수를 여기에 그리면 오히려 휘어요. // The horizontal axis stays ordinary; only half is logarithmic, hence "semi". A linear function looks curved here.
: 전염병이나 주식처럼 몇 배씩 변하는 자료를 볼 때 뉴스에서도 자주 쓰입니다. // News charts of epidemics or stocks often use it.
: 세로 눈금을 로그로 바꾸면 지수함수가 직선. // Log scale on the vertical axis turns exponentials into lines.
# 잔차
: 양궁에서 화살이 과녁 위로 갔는지 아래로 갔는지 봐야 다음에 고칠 수 있죠. 모형이 얼마나 빗나갔는지 보는 것이 잔차예요. // An archer checks whether the arrow went high or low. A residual shows how far a model missed.
$ 잔차 = 실제 값 − 예상 값 || residual = actual − predicted :: 언제나 실제에서 예상을 빼요. 순서를 외우세요. // Always actual minus predicted.
$ y = 2x + 1,  (5, 9):   9 − 11 = −2 :: 모형은 11이라고 했는데 실제는 9. 잔차는 빼기 2예요. // The model said eleven and the truth was nine: negative two.
? 잔차가 음수면 모형이 너무 크게 예상한 걸까요, 작게 예상한 걸까요? // A negative residual: did the model guess too high or too low?
: 너무 크게 예상한 거예요. 점이 직선 아래에 있습니다. 부호를 거꾸로 말하는 실수가 많으니 그림을 떠올리세요. // Too high. The point lies below the line. Picture it, since many people reverse this.
$ + − + + − − + − :: 잔차를 그려서 0 둘레에 아무렇게나 흩어져 있으면 좋은 모형이에요. 남은 것은 우연뿐이라는 뜻이니까요. // If residuals scatter randomly around zero, the model is good: only chance is left.
$ + + − − − − + + :: 그런데 U자처럼 무늬가 보이면 모형이 놓친 것이 있다는 신호입니다. 직선 대신 곡선이 맞을지도 몰라요. // But a pattern like a U says the model missed something. Perhaps a curve fits better.
: 잔차가 작아도 무늬가 있으면 다른 모형을 찾아보고, 조금 커도 무늬가 없으면 종류는 잘 고른 거예요. // Small residuals with a pattern suggest another model. Larger ones with no pattern mean the type is right.
$ r ≈ 1 :: 상관계수가 1에 가깝다고 안심하지 마세요. 휘어진 자료도 1에 가깝게 나올 수 있으니 잔차 그림을 꼭 봐야 합니다. // Do not relax because the correlation is near one. Curved data can give that too, so check the residual plot.
: 그리고 자료가 있던 범위를 벗어나서 예상하는 것은 위험해요. 열 살까지의 키로 서른 살의 키를 예상하면 거인이 되겠죠. // Predicting outside the data's range is risky. Heights up to age ten would predict giants at thirty.
: 실제 빼기 예상, 무늬가 없어야 좋은 모형. // Actual minus predicted, and no pattern means a good model.
# 모형 만들기
: 진짜 세상의 문제는 "이 함수를 쓰세요"라고 말해 주지 않아요. 상황을 보고 어울리는 함수를 고르는 것이 진짜 수학입니다. // Real problems never say which function to use. Choosing one from the situation is real mathematics.
: 변하는 모습을 보세요. 같은 양씩이면 일차, 같은 배수면 지수, 올라갔다 내려오면 이차, 되풀이되면 삼각함수예요. // Watch how it changes: equal amounts, linear; equal factors, exponential; up then down, quadratic; repeating, trigonometric.
$ y = ab^x:   (0, 3)   →   a = 3 :: 지수 모형이 0 콤마 3과 2 콤마 48을 지난대요. 0을 넣으면 a는 바로 3이에요. // An exponential passes zero comma three and two comma forty-eight. Zero gives a at once: three.
$ 48 = 3b^2   →   b^2 = 16   →   b = 4 :: 2와 48을 넣으면 b 제곱이 16. 밑은 양수니 4입니다. // Then b squared is sixteen, and since a base is positive, four.
? 티켓 값을 올리면 관객이 줄어요. 매출은 언제 가장 클까요? // Raise the ticket price and fewer people come. When is revenue largest?
$ 매출 = x(N − kx) || revenue = x(N − kx) :: 값 x에 관객 수를 곱해요. 값이 오르면 관객이 일정하게 준다고 하면 이차함수가 됩니다. // Price times audience. If the audience falls steadily, it is quadratic.
$ x = 0,  {N|k}   →   x = {N|2k} :: 매출이 0이 되는 곳은 공짜일 때와 아무도 안 올 때. 가장 큰 곳은 그 한가운데예요. // Revenue is zero when it is free and when nobody comes. The peak is midway.
$ x(200 − 4x):   x = 25,   2500 :: 관객이 200 빼기 4x명이면 값 25에서 최대 2500입니다. // With two hundred minus four x people, the best price is twenty-five, giving 2500.
$ 0 ≤ x ≤ 50 :: 뜻이 통하는 범위도 꼭 정하세요. 값이 50을 넘으면 관객이 음수가 되니 말이 안 돼요. // State the sensible range. Above fifty the audience would be negative.
: 단위도 맞춰야 해요. 시간과 분이 섞이면 식이 맞아도 답이 틀립니다. 그리고 어떤 가정을 했는지 말로 적어 두세요. // Match units; mixing hours and minutes ruins a correct formula. And write down your assumptions.
: 변하는 모습으로 종류를, 아는 점으로 수를, 뜻으로 범위를 정한다. // Type from the pattern, numbers from the points, range from the meaning.`;
  W.pc3 = `
# 역삼각함수의 구간
: "사인이 2분의 1인 각은?" 하고 물으면 30도도, 150도도, 390도도 답이에요. 끝없이 많죠. 그런데 함수라면 답이 하나여야 합니다. // "Which angle has sine one half?" Thirty degrees, 150, 390, and endlessly more. But a function must give one answer.
: 그래서 사람들이 약속했어요. 답을 고르는 구역을 정해 두자고요. // So people agreed on a zone to choose from.
$ −{π|2} ≤ arcsin x ≤ {π|2} :: 아크사인은 빼기 90도부터 90도까지, 오른쪽 반이에요. 이 안에서는 사인이 모든 값을 딱 한 번씩 가집니다. // Arcsine: from negative 90 to 90, the right half. There, sine takes each value exactly once.
$ arcsin {1|2} = {π|6} :: 그래서 30도, 6분의 파이 하나예요. 150도는 구역 밖이라 답이 아닙니다. // So just pi over six. One hundred fifty is outside the zone.
$ 0 ≤ arccos x ≤ π :: 아크코사인은 0도부터 180도, 위쪽 반이에요. // Arccosine: zero to 180, the upper half.
? 왜 아크코사인은 구역이 다를까요? // Why a different zone for arccosine?
: 오른쪽 반에서는 코사인이 모두 양수라 음수 값을 만들 수 없고, 같은 값이 두 번 나오니까요. 위쪽 반이라야 1부터 빼기 1까지 한 번씩 지나갑니다. // On the right half cosine is never negative and repeats. On the upper half it runs from one to negative one, once.
$ arccos (−{1|2}) = {2π|3} :: 음수를 넣으면 왼쪽 위의 각, 120도가 나와요. // A negative input gives an upper left angle, 120 degrees.
$ −{π|2} < arctan x < {π|2} :: 아크탄젠트도 오른쪽 반인데, 양 끝은 들어가지 않아요. 똑바로 선 각에는 탄젠트가 없으니까요. // Arctangent also uses the right half, without the ends, since a vertical angle has no tangent.
$ sin⁻¹ x ≠ {1|sin x} :: 표기도 조심하세요. 사인의 빼기 1승처럼 쓰는 것은 되돌린다는 뜻이지 역수가 아닙니다. // Watch the notation: the small negative one means undo, not reciprocal.
$ arcsin (sin {5π|6}) = {π|6} :: 되돌리면 늘 처음 각이 나올 것 같지만, 150도는 구역 밖이라 30도로 바뀌어 나와요. // Undoing does not always return the original: 150 degrees comes back as thirty.
: 아크사인과 아크탄젠트는 오른쪽 반, 아크코사인은 위쪽 반. // Arcsine and arctangent on the right, arccosine on top.
# 역수로 만든 세 함수
: 시속 60킬로미터를 뒤집으면 1킬로미터에 1분이죠. 같은 사실을 거꾸로 말한 거예요. 삼각함수도 뒤집어 만든 이름이 세 개 있습니다. // Sixty kilometres an hour, flipped, is one minute per kilometre: the same fact, upside down. Three trig functions are made this way.
$ csc θ = {1|sin θ},    sec θ = {1|cos θ},    cot θ = {1|tan θ} :: 코시컨트는 사인을, 시컨트는 코사인을, 코탄젠트는 탄젠트를 뒤집은 거예요. // Cosecant flips sine, secant flips cosine, and cotangent flips tangent.
: 이름이 헷갈리죠? 영어로 co가 짝마다 하나씩만 붙는다고 기억하세요. 코시컨트는 co가 없는 사인과, 시컨트는 co가 있는 코사인과 짝입니다. // Confusing names? Each pair has exactly one "co": cosecant with sine, secant with cosine.
$ sec {π|3} = {1|1/2} = 2 :: 코사인 60도가 2분의 1이니 시컨트는 2예요. // Cosine sixty is one half, so secant is two.
? 시컨트 90도는 얼마일까요? // What is secant 90?
$ cos {π|2} = 0   →   ✗ :: 코사인이 0이라 정할 수 없어요. 그래서 그 자리에 세로 점근선이 섭니다. // Cosine is zero there, so it is undefined, and a vertical asymptote stands.
$ |sec θ| ≥ 1 :: 코사인이 빼기 1과 1 사이니, 뒤집으면 크기가 1 이상이에요. 시컨트가 0.5라는 답은 있을 수 없습니다. // Cosine lies between negative one and one, so secant has size at least one. It can never be 0.5.
$ sin^2 θ + cos^2 θ = 1   →   tan^2 θ + 1 = sec^2 θ :: 가장 유명한 식을 코사인 제곱으로 나누면 이 식이 나와요. 따로 외우지 않아도 됩니다. // Divide the famous identity by cosine squared and this appears. No need to memorize.
$ 1 + cot^2 θ = csc^2 θ :: 사인 제곱으로 나누면 또 하나. // Divide by sine squared for another.
$ tan θ = {3|4},  III   →   sec^2 θ = {25|16}   →   sec θ = −{5|4} :: 써 볼까요. 탄젠트가 4분의 3이고 제3사분면이면, 시컨트는 코사인처럼 음수라 빼기 4분의 5예요. 부호는 사분면을 보고 정합니다. // Tangent three fourths in the third quadrant: secant is negative like cosine, so negative five fourths. The quadrant decides the sign.
$ sec θ ≠ cos⁻¹ θ :: 시컨트는 뒤집은 것, 아크코사인은 되돌린 것. 전혀 다른 함수예요. // Secant is a flip; arccosine is an undo. Completely different.
: 코시컨트는 사인, 시컨트는 코사인, 코탄젠트는 탄젠트를 뒤집은 것. // Cosecant, secant and cotangent flip sine, cosine and tangent.
# 합성은 직각삼각형으로
: 사인 아크코사인 13분의 5. 주문 같죠? 하지만 말로 풀면 간단해요. "코사인이 13분의 5인 각의 사인은?" // Sine of arccosine of five thirteenths. It sounds like a spell, but it only asks: what is the sine of the angle whose cosine is five thirteenths?
$ θ = arccos {5|13}   →   cos θ = {5|13} :: 안쪽은 언제나 각이에요. 세타라고 이름을 붙입니다. // The inside is always an angle. Call it theta.
$ 5,  13   →   √(169 − 25) = 12 :: 직각삼각형을 그려요. 밑변 5, 빗변 13이면 높이는 12. // Draw a right triangle: adjacent five, hypotenuse thirteen, so opposite twelve.
$ sin θ = {12|13} :: 사인은 13분의 12. 각이 몇 도인지는 끝까지 몰라도 돼요. // Sine is twelve thirteenths. We never needed the angle itself.
? 안에 숫자 대신 x가 있으면 어떻게 할까요? // What if there is an x inside?
$ θ = arcsin x   →   sin θ = {x|1} :: 똑같아요. x를 1분의 x라고 보고 높이 x, 빗변 1인 삼각형을 그립니다. // The same. Think x over one: opposite x, hypotenuse one.
$ cos (arcsin x) = √(1 − x^2) :: 밑변은 루트 1 빼기 x 제곱, 그래서 코사인도 이것이에요. // The adjacent side is the root of one minus x squared, and so is the cosine.
: 부호는 걱정 없을까요? 아크사인의 각은 오른쪽 반에 있고 거기서 코사인은 0 이상이니 언제나 양수가 맞습니다. // And the sign? Arcsine's angles lie on the right half, where cosine is never negative, so positive is right.
$ sin (arccos (−{3|5})) = {4|5} :: 음수가 들어와도 크기는 삼각형으로 구하고, 부호는 구역을 보고 정해요. 아크코사인은 위쪽 반이라 사인이 양수입니다. // With a negative input, get the size from the triangle and the sign from the zone. Arccosine is in the upper half, where sine is positive.
$ tan (arcsin x) = {x|√(1 − x^2)} :: 같은 삼각형에서 탄젠트도 읽을 수 있죠. // The same triangle gives the tangent too.
$ cos (arcsin x) = x ✗ :: 바깥과 안쪽의 이름이 다른데 그냥 지워 버리면 안 돼요. 사인과 아크사인처럼 짝일 때만 지워집니다. // Do not just cancel different names. Only true partners, sine and arcsine, undo each other.
: 안쪽을 각으로 놓고 삼각형을 그려 읽는다. // Name the inside as an angle, draw the triangle, and read.
# 덧셈정리와 배각
: 사인 75도는 표에 없어요. 하지만 75는 45 더하기 30이죠. 아는 각 두 개로 새로운 각을 만드는 레시피가 덧셈정리입니다. // Sine 75 is not in our table. But 75 is 45 plus 30. The sum formulas are recipes for making new angles from known ones.
? 그냥 사인 45도와 사인 30도를 더하면 안 될까요? // Why not just add sine 45 and sine 30?
$ 0.71 + 0.5 = 1.21 > 1 ✗ :: 1.21이 나와요. 사인은 1을 넘을 수 없으니 틀렸다는 것을 바로 알 수 있죠. // That gives 1.21, but sine never exceeds one. Clearly wrong.
$ sin(A + B) = sin A cos B + cos A sin B :: 사인은 사인과 코사인을 섞어서 더해요. 부호는 그대로. // Sine mixes: sine cosine plus cosine sine, and keeps the sign.
$ cos(A + B) = cos A cos B − sin A sin B :: 코사인은 끼리끼리 곱하고, 부호가 반대로 바뀝니다. // Cosine keeps its own kind together, and the sign flips.
$ sin 75° = {√(2)|2} × {√(3)|2} + {√(2)|2} × {1|2} = {√(6) + √(2)|4} :: 45도와 30도를 넣으면 4분의 루트 6 더하기 루트 2. 0.966쯤이에요. // With 45 and 30: root six plus root two, over four, about 0.966.
$ sin 2θ = 2 sin θ cos θ :: 두 각을 같게 하면 배각 공식이 공짜로 나옵니다. // Make the angles equal and the double angle formula comes free.
$ cos 2θ = cos^2 θ − sin^2 θ = 1 − 2 sin^2 θ = 2 cos^2 θ − 1 :: 코사인은 모양이 세 가지예요. 문제에 사인이 있으면 가운데 것, 코사인이 있으면 마지막 것을 고르세요. // Cosine has three forms. Pick the one that matches the sine or cosine in your problem.
$ sin θ = {3|5}, θ: I   →   sin 2θ = 2 × {3|5} × {4|5} = {24|25} :: 사인이 5분의 3인 예각이면 코사인은 5분의 4, 사인 2세타는 25분의 24입니다. 2를 곱해 5분의 6이라고 하면 1을 넘어 버려요. // With sine three fifths, sine two theta is twenty-four over twenty-five. Just doubling would give more than one.
$ cos(A − B) = cos A cos B + sin A sin B :: 빼기일 때는 B에 빼기를 넣으면 돼요. 사인만 부호가 바뀝니다. // For differences, put in negative B. Only the sine changes sign.
: 사인은 섞어 더하고, 코사인은 끼리끼리 빼고, 같은 각이면 배각. // Sine mixes and adds, cosine pairs and subtracts, equal angles double.
# 삼각방정식
: 대관람차를 타면 같은 높이를 한 바퀴에 두 번 지나요. 올라갈 때 한 번, 내려올 때 한 번. 그래서 삼각방정식의 답도 대개 두 개입니다. // On a Ferris wheel you pass each height twice per turn, going up and coming down. So trig equations usually have two answers per turn.
$ cos x = {1|2}   →   x = {π|3} :: 코사인이 2분의 1인 첫 번째 각은 60도. // The first angle with cosine one half is sixty degrees.
? 다른 하나는 어디일까요? // Where is the other?
$ 2π − {π|3} = {5π|3} :: 코사인은 가로 위치라서 위아래로 뒤집어도 같아요. 그래서 300도, 3분의 5파이입니다. // Cosine is horizontal position, the same above and below. So 300 degrees.
$ sin x = {1|2}   →   {π|6},   π − {π|6} = {5π|6} :: 사인은 높이니까 좌우로 뒤집어요. 파이에서 뺍니다. 둘을 섞어 쓰지 마세요. // Sine is height, so reflect left and right: subtract from pi. Do not mix the two.
$ x = {π|3} + 2nπ,   {5π|3} + 2nπ :: 범위가 없으면 몇 바퀴 돌아도 되니 2파이의 정수배를 더해 줍니다. 탄젠트는 파이마다예요. // With no range given, add whole turns, two pi n. For tangent, pi n.
$ 2 sin^2 x − sin x − 1 = 0   →   (2 sin x + 1)(sin x − 1) = 0 :: 제곱이 있으면 사인을 한 글자로 보고 인수분해해요. // With squares, treat sine as one letter and factor.
$ sin x = −{1|2},  1   →   {7π|6}, {11π|6}, {π|2} :: 사인이 빼기 2분의 1인 각 두 개와 1인 각 하나, 모두 세 개입니다. // Two angles for negative one half and one for one: three in all.
$ sin x cos x = sin x   →   sin x(cos x − 1) = 0 :: 양쪽을 사인으로 나누면 사인이 0인 답이 사라져요. 옮겨서 묶으세요. // Dividing by sine loses the answers where sine is zero. Move and factor instead.
$ sin 2x = {1|2},  0 ≤ x < 2π   →   0 ≤ 2x < 4π   →   4 :: 안이 2x면 두 바퀴를 도니 답이 네 개예요. 범위도 두 배로 넓혀서 찾은 다음 2로 나눕니다. // With two x inside, it goes around twice, so four answers. Double the range, solve, then halve.
$ sin x > {1|2}   →   {π|6} < x < {5π|6} :: 부등식은 두 답 사이에서 어디가 높은지 보면 됩니다. // For inequalities, see where the wave is higher between the two answers.
: 한 바퀴 안의 답을 모두 찾고, 범위가 없으면 주기를 더한다. // Find all answers in one turn, and add periods if no range is given.`;
  W.pc4 = `
# 극좌표
: 레이더 화면을 떠올려 보세요. 가운데에서 바늘이 돌며 "이 방향, 이만큼 먼 곳"이라고 점을 찍죠. 이것이 극좌표예요. // Picture a radar screen: a needle sweeps around the centre and marks "this direction, this far". That is polar coordinates.
$ (r, θ) :: r은 거리, 세타는 방향. 먼저 방향을 보고, 그쪽으로 r만큼 걸어가면 됩니다. // R is distance, theta is direction. Turn first, then walk r.
$ (4, {π|6}):   x = 4 cos {π|6} = 2√(3),   y = 4 sin {π|6} = 2 :: 거리 4, 30도 방향이면 가로는 2루트 3, 세로는 2예요. 빗변이 4인 직각삼각형이죠. // Distance four at thirty degrees: across two root three, up two. A right triangle with hypotenuse four.
$ x = r cos θ,   y = r sin θ :: 그래서 이 두 식이 극좌표를 보통 좌표로 바꿔 줍니다. // So these two convert polar to rectangular.
$ (2, {π|2}):   (0, 2) :: 90도 방향으로 2면 똑바로 위. 0 콤마 2예요. 계산 없이 그림만으로도 보이죠. // Two units at ninety degrees is straight up: zero comma two. You can see it without calculating.
? 거꾸로 빼기 3 콤마 3은 어떻게 바꿀까요? // Going back, what about negative three comma three?
$ r = √(9 + 9) = 3√(2) :: 거리는 피타고라스로 3루트 2. // The distance is three root two.
$ tan θ = −1,   II   →   θ = {3π|4} :: 탄젠트는 빼기 1인데, 점이 왼쪽 위에 있으니 135도예요. 계산기는 빼기 45도라고 하지만 거기는 오른쪽 아래입니다. // Tangent is negative one, and the point is upper left, so 135 degrees. The calculator says negative 45, but that is lower right.
: 그러니 각을 구하기 전에 점을 꼭 찍어 보세요. // So always plot the point before choosing the angle.
$ z = x + yi = r(cos θ + i sin θ) :: 복소수도 평면 위의 점이라 극좌표로 쓸 수 있어요. 실수부분이 가로, 허수부분이 세로입니다. // Complex numbers are points too, so they have polar forms: real part across, imaginary part up.
$ r^2 = x^2 + y^2 :: 식을 통째로 바꿀 때는 이 관계가 가장 쓸모 있어요. 양쪽에 r을 곱해 r 제곱을 만드는 요령을 기억하세요. // To convert whole equations, this is the most useful. Multiplying by r to make r squared is a good trick.
: 방향을 보고 거리만큼 걷는다. // Face the direction and walk the distance.
# 이름이 여러 개인 점
: 보통 좌표에서는 한 점의 이름이 딱 하나예요. 그런데 극좌표에서는 끝없이 많습니다. 별명이 많은 친구 같죠. // In rectangular coordinates each point has one name. In polar, it has endlessly many, like a friend with lots of nicknames.
$ (3, {π|4}) = (3, {π|4} + 2π) = (3, {9π|4}) :: 한 바퀴 더 돌고 나서 걸어도 같은 곳에 도착해요. // Turn once more before walking and you arrive at the same place.
? r이 음수면 어디로 갈까요? // What does a negative r mean?
: 그 방향을 보고 서서 뒤로 걷는 거예요. 앞이 아니라 뒷걸음질입니다. // Face that direction and walk backwards.
$ (−3, {5π|4}) :: 225도, 왼쪽 아래를 보고 서서 뒤로 3걸음. 그러면 오른쪽 위에 도착하죠. // Face 225 degrees, lower left, and back up three steps. You end up at the upper right.
$ (3, {π|4}) = (−3, {π|4} + π) = (−3, {5π|4}) :: 그래서 45도로 3걸음과 같은 점이에요. 반 바퀴 돌고 r의 부호를 바꾸면 됩니다. // That is the same as three steps at 45. Add half a turn and flip r's sign.
$ (−3, {π|4}) ≠ (3, {π|4}) :: 부호만 바꾸고 각을 그대로 두면 정반대의 점이 돼요. 둘을 함께 바꿔야 합니다. // Flip only the sign and you land opposite. Change both together.
$ (−2, {π|3}) = (2, {4π|3}) :: 거꾸로 r을 양수로 고치라고 하면 역시 파이를 더하면 됩니다. // To make r positive, again add pi.
$ (0, θ) :: 원점은 r이 0이면 방향이 무엇이든 상관없어요. 걷지 않으니까요. // At the origin r is zero, so any angle works: you do not walk at all.
: 이것 때문에 곡선이 만나는 점을 찾을 때 식만 풀면 놓치는 점이 생겨요. 이름이 다르게 적혀 있었을 뿐이니 꼭 그림을 함께 보세요. // Because of this, solving equations can miss intersection points that wear different names. Always look at the graph as well.
: 한 바퀴 더 돌거나, 뒤돌아 거꾸로 걸으면 같은 점. // One more turn, or turn around and walk backwards: the same point.
# 원과 직선
: 보통 좌표에서 원의 식은 길었죠. 극좌표에서는 놀랄 만큼 짧아져요. 원점을 가운데로 도는 것이라면 거리만 말하면 되니까요. // A circle's equation used to be long. In polar form it is tiny: around the origin, just state the distance.
$ r = 3 :: 방향이 무엇이든 거리가 3. 반지름 3인 원이에요. // Whatever the direction, the distance is three: a circle.
$ θ = {π|3} :: 거리가 무엇이든 방향이 60도. 원점을 지나는 직선입니다. r이 음수도 되니 양쪽으로 뻗어요. // Whatever the distance, the direction is sixty degrees: a line through the origin, both ways, since r may be negative.
? r은 4 코사인 세타는 어떤 모양일까요? // What is r equals four cosine theta?
$ θ = 0: 4,    {π|3}: 2,    {π|2}: 0 :: 오른쪽을 볼 때 가장 멀고, 위로 돌수록 가까워져서 90도에서 원점에 닿아요. // Farthest when facing right, closer as you turn, and at the origin by ninety degrees.
$ r^2 = 4r cos θ   →   x^2 + y^2 = 4x :: 양쪽에 r을 곱하면 보통 좌표로 바꿀 수 있어요. // Multiply by r and it converts.
$ (x − 2)^2 + y^2 = 4 :: 정리하면 중심 2 콤마 0, 반지름 2인 원. 지름이 4입니다. 중심을 4 콤마 0이라고 하지 않도록 조심하세요. // Tidy up: centre two comma zero, radius two. Four is the diameter, not the centre.
$ r = 2a cos θ :  (a, 0),      r = 2a sin θ :  (0, a) :: 코사인이면 가로축 위에, 사인이면 세로축 위에 중심이 있어요. 모두 원점을 지나갑니다. // Cosine puts the centre on the horizontal axis, sine on the vertical. All pass through the origin.
$ r = {3|cos θ}   →   r cos θ = 3   →   x = 3 :: 코사인이 분모에 있으면 곱해 보세요. x는 3, 세로 직선이에요. // With cosine below, multiply across: x equals three, a vertical line.
$ 0 ≤ θ ≤ π :: 그리고 코사인 원은 파이만 돌아도 한 바퀴가 완성돼요. 나머지 반은 r이 음수라 같은 원을 다시 그립니다. // The cosine circle is complete after just pi. After that r is negative, and it retraces.
: 거리가 일정하면 원, 방향이 일정하면 직선, 코사인이 붙으면 원점을 지나는 원. // Constant distance, circle; constant direction, line; with cosine, a circle through the origin.
# 장미와 리마송
: 극좌표의 가장 아름다운 순간이에요. 짧은 식 하나가 꽃과 하트를 그려 냅니다. // The prettiest part of polar coordinates: short formulas that draw flowers and hearts.
$ r = 3 cos 2θ :: 세타가 한 바퀴 도는 동안 코사인 2세타는 두 번 물결쳐요. 물결 하나하나가 꽃잎이 됩니다. // While theta goes once around, cosine two theta waves twice, and the waves become petals.
$ n: 홀수 → n장,    n: 짝수 → 2n장 || n: odd → n petals,    n: even → 2n petals :: 꽃잎의 수는 n이 홀수면 n장, 짝수면 두 배. 그래서 이 장미는 네 장이에요. // Odd n gives n petals, even n gives twice as many. So this rose has four.
? 왜 홀수일 때는 두 배가 되지 않을까요? // Why not double for odd n?
: r이 음수일 때 그려지는 꽃잎이, 홀수면 이미 있는 꽃잎 위에 딱 겹치고, 짝수면 빈자리에 새로 피기 때문이에요. // When r is negative, petals are drawn too. For odd n they land exactly on existing ones; for even n they fill the gaps.
$ |a| = 3 :: 앞의 수는 꽃잎의 길이예요. 꽃잎의 수가 아닙니다. // The number in front is the petal's length, not the count.
$ r = 2 + 2 cos θ :: 이번에는 리마송. 두 수가 같으면 원점에서 뾰족하게 만나는 하트 모양, 심장형이에요. // Now limaçons. With equal numbers it is a heart that comes to a point at the origin: a cardioid.
$ r = 1 + 2 cos θ :: 뒤의 수가 더 크면 r이 잠깐 음수가 되어 안쪽에 작은 고리가 생깁니다. // If the second is larger, r is briefly negative and a small inner loop forms.
$ r = 3 + 2 cos θ :: 앞의 수가 더 크면 고리 없이 살짝 눌린 달걀 모양이에요. // If the first is larger, there is no loop, just a slightly dented egg.
: 그릴 때는 0도, 90도, 180도, 270도의 r을 먼저 찍고, r이 0이 되는 각을 찾으세요. 다섯 점이면 모양이 보입니다. // To sketch, plot r at the four main directions and find where it is zero. A handful of points shows the shape.
$ cos: 좌우      sin: 위아래 || cos: left–right      sin: up–down :: 코사인이면 가로로, 사인이면 세로로 서요. // Cosine lies along the horizontal; sine stands upright.
: n이 홀수면 n장, 짝수면 2n장, 두 수가 같으면 하트. // Odd n, n petals; even n, two n; equal numbers, a heart.
# 극함수의 변화율
: 보통 그래프에서 증가는 위로 올라간다는 뜻이었죠. 극좌표에서는 r이 커지는지, 그래서 원점에서 멀어지는지를 봅니다. // On ordinary graphs, increasing means going up. In polar graphs, ask whether r grows and the point moves away from the origin.
$ r = 3 + 2 sin θ,   0 ≤ θ ≤ {π|2} :: 사인이 0에서 1로 커지니 r은 3에서 5로 커져요. 원점에서 멀어집니다. // Sine rises from zero to one, so r grows from three to five: moving away.
$ {5 − 3|π/2 − 0} = {4|π} :: 평균변화율은 2를 2분의 파이로 나눈 것, 파이분의 4예요. 1라디안 돌 때마다 평균 1.27만큼 멀어지는 거죠. // The average rate is two over half pi, four over pi: about 1.27 farther per radian.
? r이 작아지면 언제나 원점에 가까워질까요? // If r decreases, does the point always get closer?
$ r:   −1 → −3 :: 아니에요. 빼기 1에서 빼기 3으로 작아지면, 거리는 1에서 3으로 멀어집니다. 거리는 r의 절댓값이니까요. // No. From negative one to negative three, the distance goes from one to three. Distance is the absolute value of r.
$ r > 0, ↗ :  멀어짐      r < 0, ↘ :  멀어짐 || r > 0, ↗ :  away      r < 0, ↘ :  away :: 그래서 r과 변화율의 부호가 같으면 멀어지고, 다르면 가까워져요. AP 서술형에서 꼭 묻는 내용입니다. // So the same signs mean moving away and different signs mean closer. AP free-response loves this.
: 이유를 쓸 때는 두 가지를 모두 말하세요. "r이 양수이고 증가하므로 원점에서 멀어진다." // In your reason, state both: "r is positive and increasing, so the point moves away."
$ r(θ) ≈ r(α) + 변화율 × (θ − α) || r(θ) ≈ r(α) + rate × (θ − α) :: 평균변화율로 중간의 값을 어림할 수도 있어요. 직선의 식을 쓰듯이요. // The average rate also estimates values in between, just like a line.
$ r ≈ 3 + {4|π} × {π|4} = 4 :: 4분의 파이에서는 3에 파이분의 4 곱하기 4분의 파이, 1을 더해서 약 4. 진짜는 4.41이에요. // At pi over four, three plus one is about four. The true value is 4.41.
$ r′: + → −   :  가장 먼 점 || r′: + → −   :  farthest point :: 양수인 r이 커지다가 작아지기 시작하는 곳이 가장 먼 점입니다. // Where a positive r stops growing and starts to shrink is the farthest point.
: 부호가 같으면 멀어지고, 다르면 가까워진다. // Same signs, away; different signs, closer.`;
  W.pc5 = `
# 매개변수함수
: 드론을 조종하면 조종기의 막대 하나는 좌우를, 다른 하나는 위아래를 움직여요. 시간에 따라 두 막대를 따로 움직이면 멋진 곡선이 그려집니다. // On a drone controller one stick moves left and right, the other up and down. Move each over time and beautiful curves appear.
$ x = f(t),   y = g(t) :: 가로는 f가, 세로는 g가 맡아요. t는 시각입니다. // F handles across and g handles up. T is the time.
$ x = t + 2,  y = 3t:   (2, 0), (3, 3), (4, 6) :: t에 0, 1, 2를 넣으면 세 자리가 나와요. 표를 만들 때는 t, x, y 세 줄로 적으세요. // At zero, one and two we get three positions. Make a table with rows for t, x and y.
? 그래프에 t는 어디에 보일까요? // Where is t on the graph?
: 보이지 않아요. 평면에는 x와 y만 있으니까요. 그래서 점 옆에 t의 값을 적고, 움직이는 방향을 화살표로 표시해 줍니다. // It is invisible, since the plane shows only x and y. So label the points with t and draw arrows for the direction.
$ x = t^2,  y = t:   (4, −2), (1, −1), (0, 0), (1, 1), (4, 2) :: 옆으로 누운 포물선도 그릴 수 있어요. x 하나에 y가 둘이라 보통 함수로는 못 쓰던 모양입니다. // We can even draw a sideways parabola, which no ordinary function could give.
$ 0 ≤ t ≤ 3 :: t의 범위가 있으면 곡선의 일부만 그려져요. 시작점과 끝점을 꼭 표시하세요. // A range for t gives only part of the curve. Mark where it starts and ends.
$ (3, 3)   →   t = 1 :: 거꾸로 "언제 이 점을 지나는가"를 물으면, x로 t를 구하고 y에도 맞는지 확인해야 합니다. // Asked when it passes a point, find t from x and check that it fits y too.
$ x = t + 2 = 5  →  t = 3,   y = 9 ≠ 6 :: 5 콤마 6이라면 x에서 t는 3인데 y는 9예요. 맞지 않으니 이 점은 지나지 않습니다. // For five comma six, x gives three but then y is nine. So it never passes there.
: 두 드론의 길이 만난다고 부딪히는 것은 아니에요. 같은 시각에 같은 자리에 있어야 부딪히죠. // Two drones' paths may cross without a crash. They must be at the same place at the same time.
: 시각을 넣으면 자리가 나온다, x와 y를 따로. // Put in the time, get the place, x and y separately.
# 움직임 읽기
: 롤러코스터가 지금 올라가고 있는지, 오른쪽으로 가고 있는지. 두 가지를 따로 물으면 어떤 움직임이든 읽을 수 있어요. // Is the roller coaster going up? Is it going right? Ask these separately and you can read any motion.
$ x ↗ : →      x ↘ : ← :: x가 커지면 오른쪽, 작아지면 왼쪽. // X growing means right; shrinking means left.
$ y ↗ : ↑      y ↘ : ↓ :: y가 커지면 위, 작아지면 아래입니다. // Y growing means up; shrinking means down.
$ x = 5 − t,  y = t^2,  t > 0:   ← ↑ :: 여기서 x는 줄고 y는 늘어요. 그러니 왼쪽 위로 가고 있습니다. // Here x shrinks and y grows: moving up and to the left.
? 그런데 그래프의 모양만 보면 어느 쪽으로 갔는지 알 수 있을까요? // Can you tell the direction from the shape of the curve alone?
: 없어요. 발자국 길은 보여도 화살표가 없으면 어느 쪽으로 걸었는지 모르죠. 반드시 t가 커질 때를 봐야 합니다. // No. A trail without arrows does not show which way you walked. You must watch what happens as t grows.
$ {Δy|Δt} ÷ {Δx|Δt} = {Δy|Δx} :: 기울기는 세로의 평균변화율을 가로의 평균변화율로 나눠요. 시간이 약분됩니다. // For the slope, divide the vertical rate by the horizontal rate. Time cancels.
$ t: 1 → 3:   Δx = −2,   Δy = 8   →   −4 :: 1초부터 3초까지 x는 2 줄고 y는 8 늘었으니 기울기는 빼기 4예요. // From one to three, x falls two and y rises eight: slope negative four.
$ x = t^2 − 4t:   t = 2 :: 방향이 바뀌는 순간은 x나 y가 늘다가 줄기 시작하는 곳. 이 x는 이차함수라 꼭짓점인 2초에 왼쪽에서 오른쪽으로 돌아섭니다. // It turns where x or y switches between growing and shrinking. This x is a quadratic, turning at its vertex, t equal to two.
$ −4 ≤ x :: x의 가장 작은 값은 빼기 4. 그래프가 가장 왼쪽으로 간 자리예요. 가로로 얼마나, 세로로 얼마나 가는지 따로 구하면 그래프가 들어갈 상자를 알 수 있습니다. // The least x is negative four, the leftmost point. Finding the range of each gives the box that holds the graph.
$ y = 0 :: x축과 만나는 순간은 y가 0일 때, y축과 만나는 순간은 x가 0일 때. t를 구해 자리로 바꿉니다. // It meets the x-axis when y is zero and the y-axis when x is zero. Solve for t, then find the place.
: 따로 읽고 합친다. // Read each one, then combine.
# 선분
: 게임 캐릭터를 A에서 B로 옮길 때 컴퓨터는 어떻게 할까요? 진행률 0퍼센트에서 100퍼센트까지 조금씩 옮깁니다. t가 바로 그 진행률이에요. // How does a game move a character from A to B? It goes from zero to a hundred percent bit by bit. T is that progress.
$ x = x₁ + (x₂ − x₁)t :: 출발한 곳에, 가야 할 거리의 t만큼을 더해요. y도 똑같습니다. // Start, plus the fraction t of the distance to go. The same for y.
$ (0, 5) → (6, 1):   x = 6t,   y = 5 − 4t,   0 ≤ t ≤ 1 :: 해 볼까요. x는 0에서 6으로 6만큼, y는 5에서 1로 빼기 4만큼 가야 하죠. // X must go six, and y must go negative four.
$ t = 0: (0, 5) ✓     t = 1: (6, 1) ✓ :: 0과 1을 넣어 양 끝이 맞는지 꼭 확인하세요. 금방 끝나는 최고의 검산입니다. // Put in zero and one to check both ends. It is the quickest and best check.
? 절반만큼 갔을 때는 어디일까요? // Where are you halfway?
$ t = {1|2}:   (3, 3) :: 3 콤마 3, 바로 중점이에요. 3분의 1을 넣으면 1 대 2로 나누는 점이 되고요. // Three comma three: the midpoint. A third gives the point dividing it one to two.
$ B → A:   x = 6 − 6t,   y = 1 + 4t :: 거꾸로 가고 싶으면 출발과 도착을 바꿔요. 같은 선분이라도 방향이 다르면 식이 다릅니다. // To go backwards, swap start and end. Same segment, different formula.
$ 0 ≤ t ≤ 1 :: 범위를 안 쓰면 선분이 아니라 끝없는 직선이 돼요. 꼭 적으세요. // Without the range it is an endless line. Always write it.
$ x = x₂ + (x₂ − x₁)t ✗ :: 도착점을 앞에 쓰는 실수가 많습니다. 0퍼센트에서는 출발점에 있어야 하죠. // A common mistake puts the end point first. At zero percent you must be at the start.
$ 0 ≤ t ≤ 5:   x = {6t|5} :: 5초 동안 가게 하려면 t 자리에 5분의 t를 넣으면 돼요. 진행률이 5초에 1이 됩니다. // To take five seconds, use t over five, so that progress reaches one at five.
: 출발 더하기 t 곱하기, 도착 빼기 출발. // Start plus t times end minus start.
# 원과 타원
: 회전목마를 위에서 내려다보면 원을 그리죠. 가로 위치와 세로 위치를 따로 적으면 하나는 코사인, 하나는 사인이 됩니다. // Seen from above, a merry-go-round draws a circle. Track across and up separately: one is cosine, the other sine.
$ x = r cos t,   y = r sin t :: 원점을 도는 반지름 r인 원이에요. t는 돌아간 각입니다. // A circle of radius r around the origin, with t as the angle.
$ x^2 + y^2 = r^2(cos^2 t + sin^2 t) = r^2 ✓ :: 제곱해서 더하면 정말 원의 식이 나오죠. // Square and add and the circle's equation appears.
$ x = 2 + 4 cos t,   y = 3 + 4 sin t :: 중심이 2 콤마 3이면 그만큼 더해 줘요. 반지름은 4. // For centre two comma three, just add it. The radius is four.
? 앞에 곱한 수가 서로 다르면 어떤 모양이 될까요? // What if the two multipliers differ?
$ x = 5 cos t,  y = 3 sin t   →   {x^2|25} + {y^2|9} = 1 :: 가로로 5, 세로로 3까지 가니 납작한 원, 타원이에요. // It reaches five across and three up: a flattened circle, an ellipse.
$ x = 5 sin t,   y = 3 cos t :: 사인과 코사인을 바꾸면 같은 타원인데, 맨 위에서 출발해 시계 방향으로 돕니다. // Swap sine and cosine: the same ellipse, but starting at the top and going clockwise.
$ x = r cos 2t:   0 ≤ t ≤ π :: 안에 2가 있으면 두 배 빨리 돌아 파이만에 한 바퀴가 끝나요. // With a two inside it goes twice as fast, finishing a lap by pi.
$ x = 10 cos({2π|60}t),   y = 12 + 10 sin({2π|60}t) :: 60초에 한 바퀴 도는 대관람차라면 60분의 2파이를 곱하고, 중심의 높이 12를 더합니다. // For a Ferris wheel turning once in sixty seconds, use two pi over sixty and add the centre's height.
$ x = {a|cos t},   y = b tan t   →   {x^2|a^2} − {y^2|b^2} = 1 :: 쌍곡선은 시컨트와 탄젠트로 그려요. 시컨트 제곱 빼기 탄젠트 제곱이 1이기 때문이죠. // Hyperbolas use secant and tangent, because secant squared minus tangent squared is one.
: 어디에서 출발해 어느 쪽으로 도는지는 t에 0과 2분의 파이를 넣어 보면 바로 알 수 있어요. // To see where it starts and which way it turns, put in zero and pi over two.
: 가로는 코사인, 세로는 사인, 앞의 수가 다르면 타원. // Cosine across, sine up, and different multipliers make an ellipse.
# t 없애기
: 영화에서 시간을 지우고 필름을 한 장에 겹쳐 놓으면 지나간 길만 남아요. t를 없애는 것은 움직임을 길로 바꾸는 일입니다. // Overlay all the frames of a film and only the path remains. Removing t turns motion into a path.
$ x = t + 4,   y = 2t − 1 :: 쉬운 쪽에서 t를 구해요. t는 x 빼기 4. // Solve the easier one for t: x minus four.
$ y = 2(x − 4) − 1 = 2x − 9 :: 다른 식에 넣으면 직선이 나옵니다. 괄호를 꼭 쓰세요. // Substitute with brackets: a line.
? 코사인과 사인이면 t를 어떻게 풀까요? // With cosine and sine, how do we solve for t?
$ x = 3 cos t,  y = 2 sin t   →   cos t = {x|3},  sin t = {y|2} :: t를 직접 구하지 않아요. 코사인과 사인을 따로 두고, // We do not. Isolate the cosine and the sine.
$ {x^2|9} + {y^2|4} = 1 :: 제곱해서 더하면 1이라는 사실을 씁니다. 타원이네요. // Then use the fact that their squares add to one: an ellipse.
$ x = e^t,  y = e^(2t)   →   y = x^2,   x > 0 :: 지수면 2t제곱이 t제곱의 제곱인 것을 이용해요. 그런데 e의 t제곱은 언제나 양수라 오른쪽 절반만입니다. // For exponentials, the second is the square of the first. But e to the t is always positive, so only the right half.
: 이것이 가장 중요한 함정이에요. 식은 같아도 지나간 길은 일부일 수 있으니 x의 범위를 꼭 함께 적으세요. // This is the big trap: the equation may describe more than the path. Always write the range of x.
$ x = sin t,  y = sin^2 t   →   y = x^2,   −1 ≤ x ≤ 1 :: 이건 포물선의 작은 토막 위를 영원히 왔다 갔다 하는 움직임이에요. // This one swings back and forth forever on a short piece of the parabola.
$ y = x^2   →   x = t,   y = t^2 :: 거꾸로 보통 함수를 매개변수로 바꾸는 것은 아주 쉬워요. x를 t라고 부르기만 하면 됩니다. // Going the other way is easy: just call x by the name t.
$ x = t^2,  y = t^3   →   t = {y|x}   →   y^2 = x^3 :: 풀기 까다로우면 두 식을 나누거나 거듭제곱해서 맞춰 보세요. // If solving is awkward, try dividing the two or raising them to matching powers.
: t를 풀어 넣거나 제곱해 더하고, 범위를 꼭 적는다. // Substitute for t, or square and add, and always write the range.`;
})(typeof window !== 'undefined' ? window : globalThis);
